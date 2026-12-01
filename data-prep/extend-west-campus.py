"""Extend the original map without resampling its existing buildings or terrain.

Input directory contains the City footprint GeoJSON, OSM map XML and 3DEP TIFFs
documented in west-campus-expansion.md. Pass an original build directory and a
separate output directory. The map bounds in 00-head.js must match NEW.
"""
import argparse
import base64
from io import BytesIO
import json
import math
from pathlib import Path
from xml.etree import ElementTree as ET

import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, map_coordinates
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely import transform
from shapely.ops import unary_union
from shapely.strtree import STRtree

LAT, LON = 30.28610, -97.73940
KX, KZ = 111320 * math.cos(math.radians(LAT)), 110850
OLD = (-1190, -690, 1250, 1580)
NEW = (-1270, -1400, 1250, 1580)
X0, Z0, X1, Z1 = NEW
OLD_AREA = box(*OLD)
WORLD = box(*NEW)
NEW_AREA = WORLD.difference(OLD_AREA)
# The extension follows the existing footprint seam with a short overlap for roads.
EXTENSIONS = NEW_AREA.buffer(20).intersection(WORLD)
WEST_CAMPUS = Polygon([(-1222,285),(-1222,-407),(-1120,-563),(-1085,-600),(-798,-670),(-737,-736),(-732,-787),(-770,-868),(-879,-1065),(-917,-1179),(-906,-1263),(-875,-1339),(-771,-1276),(-327,-1033),(-300,-953),(-266,-879),(-180,-694),(-186,-480),(-213,-176),(-244,255),(-249,485),(-700,335),(-970,250),(-1012,240)])
ROAD_WIDTHS = {
    'trunk': 14, 'primary': 13, 'secondary': 12, 'tertiary': 10,
    'residential': 8, 'unclassified': 8, 'service': 4.5, 'living_street': 7,
    'footway': 2.6, 'path': 2, 'pedestrian': 7, 'cycleway': 2.6, 'steps': 3,
}


def local(lon, lat):
    return (lon - LON) * KX, (LAT - lat) * KZ


def flat(coords):
    return [round(v, 1) for pt in coords for v in pt[:2]]


def parts(geometry, kind):
    if geometry.is_empty:
        return
    if geometry.geom_type == kind:
        yield geometry
    else:
        for item in getattr(geometry, 'geoms', ()):
            yield from parts(item, kind)


def tags(item):
    return {t.get('k'): t.get('v') for t in item.findall('tag')}


def read_osm(path, filenames=('osm.xml', 'osm-west.xml')):
    nodes, ways = {}, {}
    for filename in filenames:
        for item in ET.parse(path / filename).getroot():
            if item.tag == 'node':
                nodes[int(item.get('id'))] = (
                    local(float(item.get('lon')), float(item.get('lat'))), tags(item)
                )
            elif item.tag == 'way':
                ways[int(item.get('id'))] = (
                    [int(n.get('ref')) for n in item.findall('nd')], tags(item)
                )
    return nodes, ways


def terrain(row, sources, old_bounds=OLD, new_bounds=NEW):
    x0, z0, x1, z1 = new_bounds
    _, step, ow, oh, encoded = row[:5]
    old = np.array(Image.open(BytesIO(base64.b64decode(encoded))), dtype=np.float32)
    old = (old[:, :, 0] * 256 + old[:, :, 1]) / 50
    xs, zs = np.meshgrid(np.arange(x0, x1 + 1, step), np.arange(z0, z1 + 1, step))
    xx, zz = (xs - old_bounds[0]) // step, (zs - old_bounds[1]) // step
    extended = old[zz.clip(0, oh - 1), xx.clip(0, ow - 1)]
    inside = (xx >= 0) & (zz >= 0)
    for name, mask in (
        ('north', zs < old_bounds[1]),
        ('west', (xs < old_bounds[0]) & (zs >= old_bounds[1])),
    ):
        if not np.any(mask):
            continue
        img = Image.open(sources / (name + '.tif'))
        sx, sy, _ = img.tag_v2[33550]
        _, _, _, lon, lat, _ = img.tag_v2[33922]
        elev = np.asarray(img)
        ix = ((xs / KX + LON - lon) / sx - .5).astype(np.float32)
        iz = ((lat - LAT + zs / KZ) / sy - .5).astype(np.float32)
        valid = (ix > 0) & (iz > 0) & (ix < img.width - 1) & (iz < img.height - 1)
        samples = map_coordinates(elev, [iz, ix], order=1, mode='nearest')
        valid &= np.isfinite(samples) & (samples > 80) & (samples < 300)
        seam = (zs - old_bounds[1]) if name == 'north' else (xs - old_bounds[0])
        calibrate = inside & valid & (seam >= 0) & (seam <= 55)
        if not np.any(calibrate):
            raise ValueError('Missing terrain overlap for ' + name)
        offset = float(np.median((samples - extended)[calibrate]))
        weight = np.minimum(1, np.maximum(0, -seam / 36))
        # Hold the exact original samples and taper to the new elevation datum.
        apply = mask & valid
        extended[apply] += ((samples - offset - extended) * weight)[apply]
        print(name, 'elevation cells', int(apply.sum()), 'datum offset', round(offset, 2))
    encoded = (extended.clip(0, 1000) * 50).round().astype(np.uint16)
    raster = BytesIO()
    terrain = Image.fromarray(np.stack((encoded >> 8, encoded & 255, encoded * 0), axis=-1).astype('uint8'))
    terrain.save(raster, format='WEBP', lossless=True, method=5)
    return ['h', step, encoded.shape[1], encoded.shape[0], base64.b64encode(raster.getvalue()).decode(), 'webp'], extended


def building_polygon(row):
    rings = [list(zip(r[::2], r[1::2])) for r in row[7]]
    return Polygon(rings[0], rings[1:]).buffer(0)


def expand(rows, footprints, nodes, ways, ground, step, old_bounds=OLD, new_bounds=NEW):
    x0, z0, _, _ = new_bounds
    world = box(*new_bounds)
    old_area = box(*old_bounds)
    new_area = world.difference(old_area)
    extensions = new_area.buffer(20).intersection(world)
    previous = [building_polygon(r) for r in rows if r[0] == 'b']
    tree = STRtree(previous)
    osm_buildings, osm_tags = [], []
    for ids, tag in ways.values():
        if ids[0] == ids[-1] and 'building' in tag and len(ids) > 3:
            poly = Polygon([nodes[n][0] for n in ids]).buffer(0)
            if poly.area:
                osm_buildings.append(poly)
                osm_tags.append(tag)
    osm_tree = STRtree(osm_buildings)
    added = []
    for f in sorted(footprints, key=lambda f: f['properties']['OBJECTID']):
        for poly in parts(transform(shape(f['geometry']), local, interleaved=False).buffer(0), 'Polygon'):
            if poly.area < 14 or not extensions.covers(poly.centroid):
                continue
            if any(poly.intersection(previous[i]).area > poly.area * .4 for i in tree.query(poly)):
                continue
            x, z = poly.representative_point().coords[0]
            mid = float(ground[round((z - z0) / step), round((x - x0) / step)])
            props = f['properties']
            height = props.get('MAX_HEIGHT')
            label, type_ = '', ''
            candidates = [(poly.intersection(osm_buildings[i]).area, int(i)) for i in osm_tree.query(poly)]
            if candidates:
                overlap, idx = max(candidates)
                if overlap > poly.area * .35:
                    t = osm_tags[idx]
                    label = t.get('name', '')
                    type_ = t.get('building', '')
            if props['OBJECTID'] == 698307:  # Star Stop 74, state listing names the tenant.
                label = 'Chevron'
            # Skip mapped open canopies. Their roofs are represented separately.
            if type_ == 'roof':
                continue
            h = min(175, max(2.5, height * .3048)) if height and height > 0 else (5 if poly.area < 300 else 9)
            poly = poly.simplify(.28, preserve_topology=True)
            rings = [flat(poly.exterior.coords[:-1]), *[flat(r.coords[:-1]) for r in poly.interiors]]
            kind = 'l' if poly.area > 650 else 'u'
            added.append(['b', label, '', round(mid - 1.5, 1), round(mid, 1), round(mid + h, 1),
                          kind, rings, [], [], '#cbc3b2', 'austin-2023'])
    road_area = new_area.buffer(8).intersection(world)
    for ids, t in ways.values():
        hw = t.get('highway')
        if hw not in ROAD_WIDTHS or t.get('tunnel') == 'yes' or t.get('area') == 'yes':
            continue
        if len(ids) < 2:
            continue
        road = LineString([nodes[n][0] for n in ids])
        cls = 'r'
        if hw in ('footway', 'path', 'cycleway'):
            cls = 'x' if t.get('footway') == 'crossing' else 'f'
        elif hw in ('pedestrian', 'steps'):
            cls = 'p' if hw == 'pedestrian' else 's'
        name = t.get('name', '')
        width = 17 if name == 'Guadalupe Street' else ROAD_WIDTHS[hw]
        for line in parts(road.intersection(road_area), 'LineString'):
            if line.length > 2:
                added.append(['r', cls, width, flat(line.simplify(.18).coords),
                              name if cls in ('r', 'p') else '', int(t.get('bridge','no') != 'no')])
    old_points = {}
    for row in rows:
        if row[0] == 'r' and row[2] < 14:
            for x, z in zip(row[3][::2], row[3][1::2]):
                p = Point(x, z)
                if new_area.distance(p) < 23:
                    old_points[x, z] = p
    if old_points:
        keys = list(old_points)
        seam = STRtree(list(old_points.values()))
        linked = set()
        for row in list(added):
            if row[0] != 'r' or row[2] >= 14:
                continue
            for x, z in zip(row[3][::2], row[3][1::2]):
                p = Point(x,z)
                if new_area.distance(p) > 9 or old_area.distance(p) > 8:
                    continue
                i = seam.nearest(p)
                ox, oz = keys[i]
                d = math.hypot(x-ox,z-oz)
                if .2 < d < 13 and (x,z,ox,oz) not in linked:
                    join = LineString([(x,z),(ox,oz)])
                    if any(previous[j].intersection(join).length > .5 for j in tree.query(join)):
                        continue
                    linked.add((x,z,ox,oz))
                    added.append(['r','f',2.4,[x,z,ox,oz],'',0])
    old_pois = {(r[3], round(r[1]), round(r[2])) for r in rows if r[0] == 'po'}
    def poi(x, z, tag):
        name = tag.get('name') or tag.get('brand')
        kind = tag.get('shop') or tag.get('amenity')
        if not name or not kind or not extensions.covers(Point(x,z)):
            return
        if any(n == name and math.hypot(x-ox,z-oz) < 14 for n,ox,oz in old_pois):
            return
        old_pois.add((name, round(x), round(z)))
        added.append(['po',round(x, 1),round(z, 1),name,kind,''])
    for (x,z), tag in nodes.values():
        poi(x,z,tag)
        if tag.get('natural') == 'tree' and new_area.covers(Point(x,z)):
            added.append(['t',round(x,1),round(z,1),8,2.8,0])
    for ids, tag in ways.values():
        if len(ids) < 4 or ids[0] != ids[-1]:
            continue
        poly = Polygon([nodes[n][0] for n in ids]).buffer(0)
        for p in parts(poly, 'Polygon'):
            q = p.representative_point()
            poi(q.x,q.y,tag)
            if ((tag.get('amenity') == 'parking' or tag.get('leisure') in ('park','garden'))
                    and new_area.covers(q)):
                added.append(['g2' if tag.get('amenity') == 'parking' else 'g',flat(p.exterior.coords[:-1])])
    return added


# Independently verified additions within the original map.
INFILL_NAMES = {484133: 'Legacy on Rio', 569519: 'Villas on 26th'}
AERIAL_MATCHED = {89319, 733549, 724686, 527644}
WITHHOLD = {588941, 571275, 568345}  # Former Goodall Wooten site and open fuel canopies.


def infill_existing(rows, footprints):
    hrow = next(r for r in rows if r[0] == 'h')
    _, step, _, _, encoded = hrow[:5]
    img = np.array(Image.open(BytesIO(base64.b64decode(encoded))), dtype=np.float32)
    elevation = (img[:, :, 0] * 256 + img[:, :, 1]) / 50
    buildings = [r for r in rows if r[0] == 'b']
    known = [building_polygon(r) for r in buildings]
    tree = STRtree(known)
    result, replace = [], set()
    for feature in footprints:
        f = feature['properties']
        fid = f['OBJECTID']
        if fid in WITHHOLD:
            continue
        for poly in parts(transform(shape(feature['geometry']),local,interleaved=False).buffer(0), 'Polygon'):
            if poly.area < 14 or not WEST_CAMPUS.covers(poly.centroid) or not OLD_AREA.covers(poly.centroid):
                continue
            if fid not in INFILL_NAMES and poly.area > 400:
                continue
            hit = [(int(i), poly.intersection(known[i])) for i in tree.query(poly)]
            intersection = unary_union([area for _, area in hit if not area.is_empty]).area if hit else 0
            if fid == 484133 and .15 < intersection / poly.area < .4:
                # The overlapping unnamed fragments are the earlier model of this property.
                replace.update(id(buildings[i]) for i, area in hit if not buildings[i][1]
                               and area.area > .8 * known[i].area)
                if any(area.area > 2 and id(buildings[i]) not in replace for i, area in hit):
                    replace.difference_update(id(buildings[i]) for i, _ in hit)
                    continue
            elif fid in AERIAL_MATCHED and intersection / poly.area < .4:
                retire = {i for i, area in hit if fid == 89319 and not buildings[i][1]
                          and area.area > .7 * known[i].area}
                replace.update(id(buildings[i]) for i in retire)
                keep = [area for i,area in hit if i not in retire and area.area > .03]
                if keep:
                    poly = max(parts(poly.difference(unary_union(keep)), 'Polygon'), key=lambda p:p.area)
            elif intersection > min(5, poly.area * .1):
                continue
            x,z = poly.representative_point().coords[0]
            mid = float(elevation[round((z-Z0)/step),round((x-X0)/step)])
            feet = f.get('MAX_HEIGHT') or 13
            height = max(2.4, min(40, feet * .3048))
            poly = poly.simplify(.28, preserve_topology=True)
            rings = [flat(poly.exterior.coords[:-1]), *[flat(r.coords[:-1]) for r in poly.interiors]]
            result.append(['b', INFILL_NAMES.get(fid,''), '', round(mid-1.3,1), round(mid,1), round(mid+height,1),
                           'l' if poly.area > 650 else 'u', rings, [], [], '#cbc3b2', 'austin-2023'])
    print('Infill buildings',len(result),'replaced old fragments',len(replace))
    return [r for r in rows if id(r) not in replace] + result


def cover(rows, old_mask, old_tone, output, old_bounds=OLD, new_bounds=NEW):
    x0, z0, x1, z1 = new_bounds
    new_area = box(*new_bounds).difference(box(*old_bounds))
    pavement = []
    for r in rows:
        if r[0] == 'r' and r[1] == 'r' and len(r[3]) > 2:
            p = LineString(list(zip(r[3][::2], r[3][1::2]))).buffer(r[2] / 2)
        elif r[0] == 'g2':
            p = Polygon(list(zip(r[1][::2], r[1][1::2]))).buffer(0)
        else:
            continue
        if p.intersects(new_area):
            pavement.append(p)
    p = unary_union(pavement)
    result = Image.new('RGB', ((x1-x0)*2, (z1-z0)*2))
    for x,z,w,h in [(x0,z0,x1-x0,old_bounds[1]-z0), (x0,old_bounds[1],old_bounds[0]-x0,z1-old_bounds[1])]:
        if not w or not h:
            continue
        surface = Image.new('L',(w,h))
        draw = ImageDraw.Draw(surface)
        for polygon in parts(p.intersection(box(x,z,x+w,z+h)),'Polygon'):
            draw.polygon([(u-x,v-z) for u,v in polygon.exterior.coords],fill=255)
            for ring in polygon.interiors:
                draw.polygon([(u-x,v-z) for u,v in ring.coords],fill=0)
        a = np.asarray(surface) > 0
        dist = distance_transform_edt(a) - distance_transform_edt(~a)
        sd = (128+dist*39.7).clip(0,255).astype('uint8')
        layer = Image.fromarray(np.stack((255-sd,sd,sd*0),axis=-1))
        result.paste(layer.resize((w*2,h*2),Image.Resampling.BILINEAR),((x-x0)*2,(z-z0)*2))
    result.paste(Image.open(old_mask),((old_bounds[0]-x0)*2,(old_bounds[1]-z0)*2))
    result.save(output / 'mask.webp',lossless=True,method=1)
    tone = Image.new('L',((x1-x0)//2,(z1-z0)//2),132)
    tone.paste(Image.open(old_tone),((old_bounds[0]-x0)//2,(old_bounds[1]-z0)//2))
    tone.save(output/'tone.jpg',quality=92)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('original','sources','output'):
        parser.add_argument(name,type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    rows = json.loads((args.original / 'campus.json').read_text())
    rows[0], ground = terrain(rows[0],args.sources)
    nodes, ways = read_osm(args.sources)
    footprints = json.loads((args.sources/'austin-footprints.json').read_text())['features']
    added = expand(rows,footprints,nodes,ways,ground,rows[0][1])
    rows.extend(added)
    rows = infill_existing(rows, footprints)
    (args.output/'campus.json').write_text('[\n'+',\n'.join(json.dumps(r,separators=(',',':'),ensure_ascii=False) for r in rows)+'\n]\n')
    cover(rows,args.original/'mask.webp',args.original/'tone.jpg',args.output)
    from collections import Counter
    print('Added features',dict(Counter(r[0] for r in added)))


if __name__ == '__main__':
    main()
