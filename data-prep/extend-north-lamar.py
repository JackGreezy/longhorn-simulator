"""Extend the current campus map west to include North Lamar's eastern frontage."""

import argparse
from importlib import import_module
import json
from pathlib import Path

from PIL import Image
from shapely import transform
from shapely.geometry import Polygon, shape

survey = import_module('extend-west-campus')
OLD = survey.NEW
NEW = (-1360, OLD[1], OLD[2], OLD[3])

# Addresses follow the City's Caswell Lofts plan, City address points and Travis parcels.
FRONTAGE = {
    124503: ('Caswell Lofts Southwest Building', '#8f7468', '#c5c6bd'),
    224328: ('2101 North Lamar East Building', '#ad967b', '#76554a'),
    257608: ('2201 North Lamar Boulevard', '#8b8377', '#7c7e7b'),
    354290: ('Caswell Lofts Northwest Building', '#8c766e', '#c8c8bf'),
    392791: ('2003 North Lamar Boulevard', '#9b988b', '#afb1aa'),
    421894: ('2001 North Lamar Boulevard', '#ded5bc', '#aeb5a6'),
    425517: ('2101 North Lamar West Building', '#a99175', '#78554a'),
    444724: ('Caswell Lofts Southeast Building', '#8d7569', '#c8c7bb'),
}
# Asphalt outlines traced against the January 2025 aerial.
PARKING = [
    [(-1314.0, 30.3), (-1300.0, 30.9), (-1299.5, 26.5), (-1286.1, 26.1),
     (-1285.5, 37.9), (-1308.8, 37.8), (-1313.7, 35.1)],
    [(-1305.1, 81.9), (-1289.8, 81.4), (-1288.4, 77.0), (-1274.3, 78.3),
     (-1269.7, 94.6), (-1288.0, 98.3), (-1299.5, 94.5)],
    [(-1293.0, 107.9), (-1279.5, 105.4), (-1262.1, 122.9), (-1266.0, 132.9),
     (-1283.0, 129.0), (-1289.9, 118.6)],
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('original', 'sources', 'output'):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    rows = json.loads((args.original / 'campus.json').read_text())
    rows[0], ground = survey.terrain(rows[0], args.sources, OLD, NEW)
    nodes, ways = survey.read_osm(args.sources, ('osm.xml',))
    city = json.loads((args.sources / 'austin-footprints.json').read_text())['features']
    footprints = [f for f in city if f['properties']['OBJECTID'] in FRONTAGE]
    features = survey.expand(rows, footprints, nodes, ways, ground, rows[0][1], OLD, NEW)
    buildings = [r for r in features if r[0] == 'b']
    for f in footprints:
        name, wall, roof = FRONTAGE[f['properties']['OBJECTID']]
        poly = transform(shape(f['geometry']), survey.local, interleaved=False)
        candidates = [r for r in buildings if survey.building_polygon(r).intersection(poly).area > poly.area * .85]
        if len(candidates) != 1:
            raise ValueError(f'Expected one added footprint for {name}')
        row = candidates[0]
        row[1], row[10] = name, wall
        row.extend([None, roof])
    for ring in PARKING:
        if not Polygon(ring).is_valid:
            raise ValueError('Invalid parking lot polygon')
        features.append(['g2', survey.flat(ring)])
    rows.extend(features)
    (args.output / 'campus.json').write_text('[\n'+',\n'.join(json.dumps(r, separators=(',', ':'), ensure_ascii=False) for r in rows)+'\n]\n')
    survey.cover(rows, args.original/'mask.webp', args.original/'tone.jpg', args.output, OLD, NEW)
    strip_width = OLD[0] - NEW[0]
    original = Image.open(args.original/'mask-preview.webp').convert('RGB')
    preview = Image.new('RGB', (original.width + strip_width//2, original.height))
    mask = Image.open(args.output/'mask.webp')
    strip = mask.crop((0, 0, strip_width*2, mask.height))
    preview.paste(strip.resize((strip_width//2, original.height), Image.Resampling.BILINEAR))
    preview.paste(original, (strip_width//2, 0))
    preview.save(args.output/'mask-preview.webp', lossless=True)


if __name__ == '__main__':
    main()
