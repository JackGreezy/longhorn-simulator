"""Match City footprint and address layers to simulator buildings by polygon overlap."""
import argparse
from collections import Counter
import csv
from importlib import import_module
import json
from pathlib import Path
import re

EVIDENCE_TYPES = {'street-photo', 'partial-photo', 'storefront-photo', 'permit-elevation', 'aerial', 'address-only'}
# Include modeled storefronts just beyond the approximate survey boundary.
CORRIDOR_FOOTPRINTS = {
    219566: 'Old 19th corridor',
    421767: 'Old 19th corridor',
    733863: 'Guadalupe corridor',
    698307: 'Guadalupe corridor',
    466306: 'Guadalupe corridor',
    726118: 'West 29th corridor',
    485821: 'West 29th corridor',
    611739: 'West 29th corridor',
    699817: 'West 29th corridor',
    466933: 'Hemphill Park corridor',
    733660: 'Hemphill Park corridor',
    23476: 'North Lamar corridor',
    26394: 'North Lamar corridor',
    88516: 'North Lamar corridor',
    124503: 'North Lamar corridor',
    124831: 'North Lamar corridor',
    224328: 'North Lamar corridor',
    257608: 'North Lamar corridor',
    272305: 'North Lamar corridor',
    327345: 'North Lamar corridor',
    327647: 'North Lamar corridor',
    354290: 'North Lamar corridor',
    391546: 'North Lamar corridor',
    392791: 'North Lamar corridor',
    421348: 'North Lamar corridor',
    421655: 'North Lamar corridor',
    421894: 'North Lamar corridor',
    425517: 'North Lamar corridor',
    444724: 'North Lamar corridor',
}
# City footprints below 14 m² within the North Lamar, W 29th, Guadalupe, and MLK boundary.
SMALL_FOOTPRINTS = {
    215045, 328722, 331425, 447055, 464285, 486922, 501726, 502437,
    502503, 503929, 506233, 510794, 525177, 525984, 526661, 527892,
    528694, 529895, 531575, 547828, 548342, 552541, 567248, 587489,
    591622, 595105, 613451, 614093, 614101, 623749, 652023, 652650,
    653226, 675937, 676498, 681773, 683658, 696976, 704952, 714450,
    716122, 733337, 734015, 734739,
}

# The objects shifted or disappeared between the two City aerials.
MOVABLE_OBJECTS = {
    614093: "Former movable object at the 2718 Guadalupe food-truck court",
    714450: "Former movable object at the 2718 Guadalupe food-truck court",
}

SHARED_FOOTPRINTS = {568500: .08, 512707: .10, 591065: .10, 621958: .08, 502047: .03, 613672: .20, 734384: .12}  # Abutting buildings the City represents as one footprint.


def exterior_references():
    references = {}
    for filename in ('wc-exterior-references.md', 'west-campus-expansion.md'):
        path = Path(__file__).with_name(filename)
        for line in path.read_text().splitlines():
            if not line.startswith('|') or line.startswith('|---'):
                continue
            cells = [cell.strip() for cell in line.strip('|').split('|')]
            if len(cells) != 4 or not cells[3] or cells[3] == 'Footprint evidence':
                continue
            place, source, _, mappings = cells
            links = re.findall(r'\]\((https?://[^\s]+)\)', source)
            if not links:
                raise ValueError(f'Missing source link for {place} in {filename}')
            for mapping in mappings.split(','):
                footprint, evidence_type = mapping.strip().split(':')
                if evidence_type not in EVIDENCE_TYPES:
                    raise ValueError(f'Unknown exterior evidence type for {place}: {evidence_type}')
                entries = references.setdefault(int(footprint), [])
                if any(existing[1] == place for existing in entries):
                    raise ValueError(f'Duplicate exterior reference for {place} on {footprint}')
                entries.append((evidence_type, place, ' | '.join(links)))
    return references


parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('campus',type=Path)
parser.add_argument('city_data',type=Path)
parser.add_argument('output',type=Path)
args=parser.parse_args()
m=import_module('extend-west-campus')
updates=import_module('update-west-campus-2026')
removed=updates.REMOVED_FOOTPRINTS | updates.COURTYARD_FOOTPRINTS
from shapely.geometry import shape,Point
from shapely import transform
from shapely.ops import unary_union
from shapely.strtree import STRtree
site=m.WEST_CAMPUS
rows=[r for r in json.loads(args.campus.read_text()) if r[0]=='b']
shapes=[m.building_polygon(r) for r in rows]
tree=STRtree(shapes)
src=args.city_data
addresses=json.loads((src/'austin-addresses.json').read_text())['features']
adr_pts=[Point(*m.local(*a['geometry']['coordinates'])) for a in addresses]
adr=STRtree(adr_pts)
records=[]
references=exterior_references()
for f in json.loads((src/'austin-footprints.json').read_text())['features']:
 props=f['properties']
 footprint=props['OBJECTID']
 p=transform(shape(f['geometry']),m.local,interleaved=False).buffer(0)
 inside=site.covers(p.centroid)
 if footprint not in SMALL_FOOTPRINTS and (p.area<14 or not (inside or footprint in CORRIDOR_FOOTPRINTS)):continue
 x,z=p.centroid.coords[0]
 address=sorted(set(addresses[i]['properties']['FULL_STREET_NAME'] for i in adr.query(p.buffer(3),predicate='covers')))
 candidates=sorted(((p.intersection(shapes[i]).area/p.area,int(i)) for i in tree.query(p)),reverse=True)
 o=unary_union([p.intersection(shapes[i]) for a,i in candidates if a>0]).area/p.area
 roof_color=''
 if footprint in MOVABLE_OBJECTS:
  name,status=MOVABLE_OBJECTS[footprint],'movable-object'
 elif props['OBJECTID']==588941:
  name,status='Former Goodall Wooten dormitory','demolished'
 elif props['OBJECTID'] in (571275,568345):
  name,status=('7-Eleven canopy' if props['OBJECTID']==571275 else 'Shell canopy'),'fuel-canopy'
  if o>.05:
   raise ValueError(f'Open canopy overlaps a solid simulator footprint at {name}')
 elif footprint in updates.ROOFTOP_FOOTPRINTS:
  name,status,_,_=updates.ROOFTOP_FOOTPRINTS[footprint]
  if not any(fraction>=.95 and rows[i][1]=='Sparq on Rio' for fraction,i in candidates):
   raise ValueError(f'Rooftop feature does not lie above Sparq on Rio at {name}')
 elif props['OBJECTID'] in removed:
  name,status,_,_=removed[props['OBJECTID']]
  if o>.05 and status!='redeveloped':
   raise ValueError(f'Old surveyed footprint still overlaps the simulator at {name}')
 elif candidates and o>.4:
  _,i=candidates[0]
  row=rows[i]
  name,status=row[1],row[11]
  if candidates[0][0]<.4 or footprint in SHARED_FOOTPRINTS:
   status='multiple-footprints'
   threshold = SHARED_FOOTPRINTS.get(footprint, .08)
   name=' | '.join(dict.fromkeys(rows[j][1] for fraction,j in candidates if fraction>=threshold and rows[j][1]))
  elif len(row)>13:roof_color=row[13] or ''
 else:
  name,status='','unmatched'
 evidence=references.pop(footprint, [])
 coverage='retired' if status in ('demolished','relocated','vegetation','movable-object') else ' | '.join(entry[0] for entry in evidence) or 'unreviewed'
 records.append((footprint,round(x,1),round(z,1),round(p.area,1),' | '.join(address),name,status,round(o,3),roof_color,
                 'West Campus' if inside else CORRIDOR_FOOTPRINTS.get(footprint, 'West Campus street boundary'),coverage,
                 ' | '.join(entry[1] for entry in evidence),' | '.join(entry[2] for entry in evidence)))
if references:
 raise ValueError(f'Exterior references point to footprints outside the audit: {sorted(references)}')
records.sort(key=lambda x:(x[6]!='unmatched',-x[3],x[0]))
with args.output.open('w',newline='') as f:
 w=csv.writer(f)
 w.writerow(['city_footprint_id','x_m','z_m','area_m2','city_street_address','simulator_building_label',
             'footprint_source_or_status','area_overlap','aerial_roof_color','audit_area',
             'exterior_evidence','referenced_place','exterior_reference'])
 w.writerows(records)
print('footprints',len(records),'with address',sum(bool(r[4]) for r in records),'with aerial roof color',sum(bool(r[8]) for r in records),'source counts',Counter(r[6] for r in records))
print('exterior evidence',Counter(r[10] for r in records))

