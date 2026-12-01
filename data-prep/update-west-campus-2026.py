"""Apply verified construction updates to the expanded West Campus map."""
import argparse
import base64
from importlib import import_module
from io import BytesIO
from math import dist
import json
from pathlib import Path
from statistics import median

from PIL import Image
from shapely.affinity import affine_transform
from shapely.geometry import Point, Polygon, box
from shapely.ops import orient

survey = import_module("extend-west-campus")

# 2710 Nueces, digitized from the Austin January 2025 orthophoto.
# The adjacent Nueces Corner condos are a separate footprint.
SINCLAIR = [
    (-386.1, -789.6), (-367.8, -789.1), (-369.1, -762.8),
    (-327.5, -760.0), (-328.9, -715.5), (-389.0, -718.8),
]

# City record 1329323. The January 2025 orthophoto separates the western
# pool deck from the upper roof and confirms the central opening.
NINE_OUTLINE = [
    (-924.8, -579.7), (-920.5, -579.4), (-922.5, -552.7), (-924.0, -552.9),
    (-924.3, -549.3), (-936.0, -550.3), (-935.5, -557.1), (-937.8, -557.3),
    (-938.1, -552.9), (-940.2, -553.5), (-941.9, -549.8), (-946.0, -550.1),
    (-945.0, -547.5), (-941.0, -547.2), (-941.9, -534.1), (-946.0, -534.5),
    (-946.2, -531.4), (-942.5, -531.1), (-943.5, -514.8), (-967.0, -517.0),
    (-966.7, -521.3), (-969.3, -521.5), (-969.7, -517.3), (-982.7, -518.2),
    (-982.3, -522.5), (-983.5, -522.6), (-983.9, -518.4), (-990.7, -518.9),
    (-990.6, -520.3), (-1002.1, -520.2), (-1000.9, -539.4), (-995.0, -539.0),
    (-995.1, -534.9), (-993.2, -534.8), (-992.6, -538.8), (-988.2, -540.8),
    (-987.8, -547.1), (-984.3, -546.8), (-983.9, -549.3), (-987.4, -549.6),
    (-986.8, -565.8), (-992.3, -565.6), (-975.1, -569.3), (-974.6, -575.6),
    (-961.9, -574.6), (-962.2, -570.5), (-960.8, -570.4), (-960.5, -574.2),
    (-948.8, -573.4), (-947.9, -568.8), (-946.5, -568.7), (-946.2, -572.8),
    (-933.1, -571.7), (-932.3, -567.6), (-931.8, -574.2)
]
NINE_COURTYARD = [
    (-963.6, -559.9), (-966.2, -560.1), (-966.6, -555.9), (-970.3, -554.7),
    (-970.5, -552.4), (-974.3, -552.8), (-971.2, -551.4), (-970.5, -548.1),
    (-972.1, -541.5), (-975.3, -540.7), (-971.3, -540.3), (-971.5, -538.0),
    (-967.9, -536.5), (-968.3, -532.1), (-966.1, -531.9), (-965.7, -536.5),
    (-963.4, -535.9), (-961.7, -539.5), (-957.5, -539.1), (-960.8, -540.7),
    (-961.5, -543.7), (-960.0, -550.5), (-956.7, -550.2), (-956.6, -551.4),
    (-960.8, -551.8), (-960.4, -554.2), (-964.0, -555.7)
]

def correct_nine_footprint(records):
    matches = [row for row in records if row[:2] == ["b", "The Nine at West Campus"]]
    courtyard = Polygon(NINE_OUTLINE, [NINE_COURTYARD])
    avia = Polygon(AVIA)
    if len(matches) != 1 or not courtyard.is_valid or courtyard.intersects(avia):
        raise ValueError("Expected a valid outline and an open passage beside Avia")
    row = matches[0]
    corrected = orient(courtyard, sign=1)
    row[7] = [survey.flat(ring.coords[:-1]) for ring in (corrected.exterior, *corrected.interiors)]
    row[11] = "austin-2025-ortho"


# City planimetric record 726333 and above-podium outline digitized from
# the January 2025 orthophoto. The height follows the documented 17 stories.
STANDARD_PODIUM = [
    (-568.2, -117.6), (-570.0, -97.3), (-567.4, -97.0), (-568.0, -89.3),
    (-572.3, -89.7), (-573.8, -72.0), (-579.7, -72.5), (-580.3, -66.0),
    (-661.1, -72.8), (-656.7, -125.0),
]
STANDARD_TOWER = [
    (-580.0, -97.4), (-570.6, -97.2), (-570.7, -96.7), (-569.0, -96.5),
    (-569.9, -92.4), (-573.7, -92.9), (-574.1, -77.6), (-580.6, -77.9),
    (-581.4, -71.6), (-658.9, -78.0), (-656.7, -106.9), (-642.0, -104.3),
    (-642.6, -91.0), (-624.9, -89.6), (-624.0, -101.6), (-627.4, -102.9),
    (-627.1, -110.7), (-614.9, -109.6), (-615.4, -102.6), (-607.4, -102.1),
    (-608.1, -89.1), (-589.6, -86.9), (-588.9, -100.7), (-579.7, -100.0),
]


def correct_standard_footprint(records):
    podium, tower = [orient(Polygon(points), sign=1) for points in (STANDARD_PODIUM, STANDARD_TOWER)]
    if not (podium.is_valid and tower.is_valid and podium.covers(tower)):
        raise ValueError("Invalid podium or tower for The Standard")
    matches = [row for row in records if row[:2] == ["b", "The Standard"]]
    if len(matches) != 1:
        raise ValueError("Expected one footprint for The Standard")
    row = matches[0]
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [[row[5], 95.5, [[survey.flat(tower.exterior.coords[:-1])]]]]
    row[11] = "austin-2025-ortho"


# City footprint records 512858 and 696525 share a single garage podium.
# Tower breaks are digitized from Austin's January 2025 orthophoto.
UNION_PODIUM = [(-339.3, 255.3), (-303.4, 258.3), (-312.6, 364.1), (-348.4, 361.0)]
UNION_TOWER = [
    (-335.2, 263.8), (-324.8, 264.8), (-325.0, 267.0), (-317.0, 268.0),
    (-319.8, 302.8), (-308.7, 304.7), (-313.2, 357.0), (-330.3, 355.7),
    (-327.2, 317.2), (-338.5, 316.2),
]


def correct_union_on_san_antonio(records):
    podium, tower = [orient(Polygon(outline), sign=1) for outline in (UNION_PODIUM, UNION_TOWER)]
    # The north wing is capped one floor higher than the south wing.
    north = tower.intersection(Polygon([(-350, 250), (-313, 250), (-317, 318), (-350, 315)]))
    matches = [row for row in records if row[:2] == ["b", "Union on San Antonio"]]
    if len(matches) != 1 or not podium.covers(tower) or not north.is_valid or north.geom_type != "Polygon":
        raise ValueError("Invalid Union on San Antonio footprint or roof tiers")
    row = matches[0]
    row[5] = 50.8
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [
        [50.8, 122.4, [[survey.flat(tower.exterior.coords[:-1])]]],
        [122.4, 125.6, [[survey.flat(orient(north, sign=1).exterior.coords[:-1])]]],
    ]
    row[11] = "austin-2025-ortho"


    # Give route snapping nodes beside the frontage and its entrance.
    start, end = (-352.7, 368.6), (-345.3, 285.4)
    for path in records:
        if path[:3] != ["r", "f", 2.6] or path[3][-6:] != [*start, *end, -342.5, 253.6]:
            continue
        points = []
        for z in (350, 332, 314, 298):
            x = start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1])
            points.extend((round(x, 1), z))
        path[3][-4:-4] = points
        break


# City survey 465688 and 567586, checked against the January 2025 aerial.
SAG_OUTLINE = [
    [
        (-288.1, -329.4), (-288.6, -323.9), (-281.3, -323.3), (-282.0, -315.6),
        (-283.6, -315.8), (-288.9, -254.0), (-287.1, -253.8), (-287.5, -248.9),
        (-289.2, -249.1), (-289.3, -247.9), (-295.0, -248.4), (-295.4, -242.8),
        (-337.6, -246.4), (-337.1, -251.9), (-342.6, -252.3), (-336.2, -327.9),
        (-330.8, -327.4), (-330.3, -333.0),
    ],
]
CROIX_OUTLINE = [
    [
        (-542.0, -338.4), (-542.8, -326.4), (-547.4, -326.7), (-547.5, -324.1),
        (-548.3, -324.2), (-548.7, -317.7), (-549.5, -317.7), (-549.7, -314.3),
        (-542.9, -313.8), (-542.7, -315.8), (-539.1, -315.6), (-539.1, -316.8),
        (-530.7, -316.2), (-530.8, -314.9), (-524.8, -314.5), (-524.8, -315.7),
        (-522.4, -315.6), (-522.2, -318.2), (-533.2, -318.9), (-533.0, -322.5),
        (-534.4, -322.6), (-533.8, -331.1), (-532.1, -331.0), (-531.9, -334.5),
        (-517.4, -333.6), (-517.9, -326.9), (-519.5, -327.0), (-519.7, -324.8),
        (-518.1, -324.7), (-518.7, -315.2), (-516.2, -315.1), (-516.3, -313.7),
        (-512.9, -313.4), (-513.9, -298.5), (-603.0, -305.4), (-603.8, -294.7),
        (-605.4, -294.8), (-606.4, -282.5), (-607.6, -282.6), (-609.0, -263.7),
        (-607.7, -263.6), (-608.7, -251.3), (-606.9, -251.2), (-607.8, -242.1),
        (-647.1, -244.7), (-645.9, -254.2), (-647.2, -254.3), (-646.4, -266.6),
        (-644.7, -266.5), (-643.5, -285.4), (-644.8, -285.5), (-644.0, -297.8),
        (-642.5, -297.7), (-641.9, -306.5), (-611.8, -304.6), (-611.4, -310.8),
        (-605.9, -310.4), (-605.4, -318.5), (-600.8, -318.2), (-600.2, -327.4),
        (-602.7, -327.6), (-602.6, -330.0), (-603.4, -330.1), (-603.3, -332.2),
        (-604.1, -332.3), (-603.4, -343.3), (-594.4, -342.7), (-594.3, -343.9),
        (-582.1, -343.1), (-582.2, -341.6), (-563.2, -340.3), (-563.1, -341.5),
        (-550.9, -340.7), (-550.9, -339.2),
    ],
    [
        (-555.4, -316.8), (-555.3, -318.3), (-555.8, -318.3), (-555.2, -325.6),
        (-554.8, -325.6), (-554.7, -327.0), (-562.1, -327.7), (-562.3, -325.5),
        (-565.0, -325.7), (-565.3, -319.5), (-562.6, -319.3), (-562.7, -317.4),
    ],
    [
        (-566.3, -326.0), (-566.8, -326.0), (-566.7, -328.0), (-580.0, -328.6),
        (-580.6, -318.3), (-567.4, -317.7), (-567.3, -319.8), (-566.6, -319.7),
    ],
    [
        (-582.7, -327.3), (-594.2, -328.5), (-594.9, -319.8), (-587.5, -319.2),
        (-587.4, -321.0), (-583.2, -320.8),
    ],
    [
        (-619.3, -294.6), (-629.4, -295.3), (-629.9, -287.5), (-627.9, -287.4),
        (-628.1, -283.3), (-621.8, -282.9), (-621.6, -286.9), (-619.7, -286.7),
    ],
    [
        (-620.5, -280.6), (-630.9, -281.4), (-631.6, -269.6), (-621.5, -268.7),
    ],
    [
        (-623.1, -266.3), (-629.8, -266.7), (-630.0, -263.0), (-631.8, -263.1),
        (-632.4, -255.4), (-622.1, -254.7), (-621.6, -262.3), (-623.4, -262.4),
    ],
]


def correct_central_campus_footprints(records):
    for name, at, rings in [
        ("San Antonio Garage", (-313, -287), SAG_OUTLINE),
        ("Croix Condominiums", (-634, -281), CROIX_OUTLINE),
    ]:
        candidates = [
            row for row in records
            if row[0] == "b" and row[1] in ("", name)
            and survey.building_polygon(row).covers(Point(*at))
        ]
        polygon = Polygon(rings[0], rings[1:])
        if len(candidates) != 1 or not polygon.is_valid:
            raise ValueError(f"Expected a single valid footprint for {name}")
        row = candidates[0]
        row[1] = name
        row[7] = [survey.flat(ring) for ring in rings]
        row[11] = "austin-2025-ortho"


def name_quarters_complex(records):
    # The city groups these volumes under 626512. Keep independent heights
    # and the documented access gaps between the garage and retail wings.
    for name, at in (
        ("The Quarters Garage", (-600, -45)),
        ("The Quarters Rio Grande", (-540, -90)),
        ("The Quarters Leasing Center", (-535, -28)),
        ("The Quarters West 22½", (-629, -24)),
    ):
        candidates = [
            row for row in records if row[0] == "b" and row[1] in ("", name)
            and survey.building_polygon(row).covers(Point(*at))
        ]
        if len(candidates) != 1:
            raise ValueError(f"Expected a single footprint for {name}")
        candidates[0][1] = name


    # Add route snap points on the mapped west sidewalk between crosswalks.
    start, end = (-531.8, -12.3), (-523.1, -118.8)
    for path in records:
        if path[:3] != ["r", "f", 2.6] or path[3][-4:] != [*start, *end]:
            continue
        points = []
        for z in (-26, -40, -49, -62, -79, -98, -110):
            x = start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1])
            points.extend((round(x, 1), z))
        path[3][-2:-2] = points
        break


# City outline 525341 and the residential bars visible in the 2025 aerial.
NUECES_2400_PODIUM = [
    (-356.1, -303.9), (-412.3, -309.0), (-419.3, -228.1), (-420.7, -228.2),
    (-421.4, -220.3), (-416.3, -219.8), (-417.0, -211.9), (-418.1, -212.0),
    (-418.4, -208.5), (-414.9, -208.1), (-414.7, -209.8), (-369.8, -205.8),
    (-369.1, -214.5), (-364.4, -214.0), (-358.2, -282.2), (-359.0, -282.3),
    (-358.4, -288.2), (-358.0, -288.2),
]
NUECES_2400_TOWER = [
    (-407.8, -304.2), (-359.1, -299.8), (-361.1, -276.8), (-397.1, -280.0),
    (-398.9, -262.0), (-363.0, -258.9), (-366.8, -215.9), (-370.4, -216.3),
    (-371.1, -208.6), (-414.0, -212.3), (-412.5, -231.3), (-376.0, -228.0),
    (-374.6, -244.3), (-412.5, -247.8),
]
NUECES_2400_CAP = [
    (-411.5, -256.6), (-409.7, -277.4), (-402.9, -276.8), (-404.5, -258.5),
    (-375.7, -255.7), (-376.5, -248.2), (-411.9, -251.4),
]


def correct_2400_nueces(records):
    podium, tower, cap = [
        orient(Polygon(ring), sign=1)
        for ring in (NUECES_2400_PODIUM, NUECES_2400_TOWER, NUECES_2400_CAP)
    ]
    matches = [row for row in records if row[:2] == ["b", "2400 Nueces"]]
    if (len(matches) != 1 or not all(polygon.is_valid for polygon in (podium, tower, cap))
            or not podium.covers(tower) or not tower.covers(cap)):
        raise ValueError("Expected valid podium, residential bars and top floor at 2400 Nueces")
    row = matches[0]
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [
        [56.7, 85.9, [[survey.flat(tower.exterior.coords[:-1])]]],
        [85.9, 92.0, [[survey.flat(cap.exterior.coords[:-1])]]],
    ]
    row[11] = "austin-2025-ortho"


# City outline 596823 includes the first-floor court opening. The top
# floor is inset and wraps the rounded Nueces and West 26th corner.
RAMBLER_BLOCK = [
    (-349.0, -397.9), (-341.7, -485.9), (-397.5, -490.5), (-403.3, -419.7),
    (-401.9, -419.6), (-402.1, -417.4), (-397.3, -417.0), (-397.4, -416.3),
    (-379.9, -414.9), (-381.1, -400.6),
]
RAMBLER_COURT = [
    (-379.0, -426.1), (-376.8, -452.1), (-377.3, -452.2), (-376.7, -459.6),
    (-367.2, -458.8), (-370.0, -425.3),
]
RAMBLER_CROWN = [
    (-351.1, -403.9), (-344.7, -479.6), (-345.0, -481.5), (-345.8, -482.9),
    (-347.5, -484.0), (-349.5, -484.4), (-395.5, -488.3), (-400.6, -421.1),
    (-377.8, -419.2), (-379.0, -406.3),
]


def correct_rambler(records):
    block = orient(Polygon(RAMBLER_BLOCK, [RAMBLER_COURT]), sign=1)
    crown = orient(Polygon(RAMBLER_CROWN, [RAMBLER_COURT]), sign=1)
    matches = [row for row in records if row[:2] == ["b", "Rambler"]]
    if len(matches) != 1 or not (block.is_valid and crown.is_valid and block.covers(crown)):
        raise ValueError("Expected a valid Rambler exterior and open first-floor court")
    row = matches[0]
    row[5] = 63.3
    row[7] = [survey.flat(ring.coords[:-1]) for ring in (block.exterior, *block.interiors)]
    row[8] = [[63.3, 67.4, [[survey.flat(ring.coords[:-1]) for ring in (crown.exterior, *crown.interiors)]]]]
    row[11] = "austin-2025-ortho"
    if not any(row[:1] == ["po"] and row[3] == "Daydreamer Coffee" for row in records):
        records.append(["po", -340.0, -479.0, "Daydreamer Coffee", "cafe", ""])


    # Preserve existing sidewalk geometry while giving the planner entrance nodes.
    sidewalk_segments = {
        ((-408.0, -379.2), (-398.3, -493.5)): (-423, -441, -456, -468, -482),
        ((-340.8, -488.1), (-348.1, -397.4)): (-479, -466, -448, -430, -414),
    }
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        updated = [points[0]]
        for start, end in zip(points, points[1:]):
            for z in sidewalk_segments.get((start, end), ()):
                x = start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1])
                updated.append((round(x, 1), z))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


# Survey 470235 supplies the podium. The architect's aerial locates the
# recessed sixth-floor court between the two full-height residential wings.
UNION_24_PODIUM = [(-524.2, -138.0), (-519.6, -193.3), (-599.4, -199.9), (-604.0, -144.6)]


def correct_union_on_24th(records):
    # Local east/south axes follow the building edges.
    def outline(points):
        return Polygon([(-598.2 + u * .9966 - v * .0825, -198.0 + u * .0825 + v * .9966)
                        for u, v in points])

    podium = orient(Polygon(UNION_24_PODIUM), sign=1)
    north_and_bar = [
        (1.0, 5.0), (20.4, 5.0), (20.4, 15.4), (55.8, 15.4),
        (55.8, 5.0), (77.1, 5.0),
    ]
    tower = orient(outline(north_and_bar + [
        (77.1, 51.8), (52.5, 51.8), (52.5, 33.0), (22.6, 33.0),
        (22.6, 51.8), (1.0, 51.8),
    ]), sign=1)
    crown = orient(outline(north_and_bar + [(77.1, 33.0), (1.0, 33.0)]), sign=1)
    matches = [row for row in records if row[:2] == ["b", "Union on 24th"]]
    if (len(matches) != 1 or not all(polygon.is_valid for polygon in (podium, tower, crown))
            or not podium.covers(tower) or not tower.buffer(.001).covers(crown)):
        raise ValueError("Expected valid Union on 24th podium and elevated decks")
    row = matches[0]
    row[5] = 59.6
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [
        [59.6, 133.1, [[survey.flat(tower.exterior.coords[:-1])]]],
        [133.1, 137.9, [[survey.flat(crown.exterior.coords[:-1])]]],
    ]
    row[11] = "austin-2025-ortho"


    # The long existing sidewalk needs nodes at the lobby and coffee shop.
    start, end = (-584.5, -203.2), (-517.9, -197.0)
    for path in records:
        if path[:3] != ["r", "f", 2.6] or path[3][-6:] != [*start, *end, -514.7, -196.7]:
            continue
        points = []
        for x in (-566.0, -546.0, -530.2):
            z = start[1] + (end[1] - start[1]) * (x - start[0]) / (end[0] - start[0])
            points.extend((x, round(z, 1)))
        path[3][-4:-4] = points
        break


def correct_castilian(records):
    # City survey 657418 locates the podium. The tower and mechanical
    # enclosure follow the existing LiDAR elevations and visible roof breaks.
    podium = orient(Polygon([(-303.6, -175.8), (-266.7, -172.9),
                            (-273.5, -94.8), (-310.3, -98.0)]), sign=1)
    tower = orient(Polygon([(-292.9, -173.6), (-279.0, -172.5),
                           (-285.7, -96.1), (-299.9, -97.3)]), sign=1)
    upper = orient(Polygon([(-295.1, -144.1), (-284.2, -143.2),
                           (-285.7, -123.4), (-297.0, -124.4)]), sign=1)
    matches = [row for row in records if row[:2] == ["b", "The Castilian"]]
    if len(matches) != 1 or not podium.covers(tower) or not tower.covers(upper):
        raise ValueError("Expected a Castilian podium with two nested roof levels")
    row = matches[0]
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [
        [61.6, 93.4, [[survey.flat(tower.exterior.coords[:-1])]]],
        [93.4, 98.6, [[survey.flat(upper.exterior.coords[:-1])]]],
    ]
    row[11] = "austin-2025-ortho"


def correct_mark_austin(records):
    # City 615176 gives the street walls and courtyard. The property's
    # floor plans locate the upper setbacks and show parking beneath the court.
    outer = [
        (-683.5, -206.7), (-683.6, -205.1), (-685.7, -205.3),
        (-687.8, -179.2), (-686.5, -179.1), (-686.6, -177.9),
        (-688.0, -178.0), (-688.9, -167.5), (-687.4, -167.4),
        (-687.5, -165.6), (-688.8, -165.7), (-690.1, -151.5),
        (-607.2, -144.6), (-606.3, -158.2), (-609.1, -158.4),
        (-608.2, -168.8), (-609.4, -168.9), (-607.1, -197.5),
        (-609.1, -197.7), (-608.8, -200.7),
    ]
    courtyard = [
        (-654.8, -185.6), (-625.7, -183.9), (-626.9, -170.0),
        (-671.1, -173.8), (-669.9, -187.6), (-654.8, -186.3),
    ]
    podium = Polygon(outer)
    tower = Polygon(outer, [courtyard])

    def clip(poly, setback):
        # Floor plan axes anchored to the two W 23rd corners and northwest wall.
        mapped = [(-690.1 + (x - 15) * .07516 - (y - 767) * .00694,
                   -151.5 + (x - 15) * .00626 + (y - 767) * .08010)
                  for x, y in setback]
        return poly.intersection(Polygon(mapped)).simplify(.09, preserve_topology=True)

    # The north bar steps down at levels 10 and 12 before opening entirely.
    level_10 = clip(tower, [(-40, 184), (1170, 184), (1170, 790), (-40, 790)])
    level_12 = clip(level_10, [(-40, 205), (397, 205), (397, 321), (670, 321),
                              (670, 205), (1170, 205), (1170, 790), (-40, 790)])
    level_14 = clip(level_12, [(-40, 218), (239, 218), (239, 500), (833, 500),
                              (833, 218), (1170, 218), (1170, 790), (-40, 790)])
    level_16 = clip(level_14, [(-40, 312), (1170, 312), (1170, 790), (-40, 790)])
    # The pool occupies the southeast of level 17. The west wing and the
    # resident lounge retain a roof above it.
    level_17 = clip(level_16, [(-40, 314), (240, 314), (240, 496), (602, 496),
                              (602, 790), (-40, 790)])
    row = next(row for row in records if row[:2] == ["b", "The Mark Austin"])
    row[5] = 52.0
    row[7] = [survey.flat(orient(podium).exterior.coords[:-1])]
    row[8] = []
    levels = [52.0, 69.8, 75.8, 81.8, 87.8, 90.8, 94.0]
    for i, geometry in enumerate((tower, level_10, level_12, level_14, level_16, level_17)):
        if not geometry.is_valid or geometry.area < 500:
            raise ValueError("Invalid tower floor plan for The Mark Austin")
        rings = []
        for polygon in survey.parts(geometry, "Polygon"):
            polygon = orient(polygon)
            rings.append([survey.flat(ring.coords[:-1]) for ring in
                          (polygon.exterior, *polygon.interiors)])
        row[8].append([levels[i], levels[i + 1], rings])
    row[11] = "austin-2025-ortho"

    start, end = (-809.0, -159.1), (-575.4, -137.4)
    for path in records:
        if path[:3] == ["r", "f", 2.6] and path[3] == [*start, *end]:
            stops = [(x, round(start[1] + (end[1]-start[1]) *
                              (x-start[0]) / (end[0]-start[0]), 1))
                     for x in (-688.0, -651.0, -614.0)]
            path[3] = [*start, *(v for point in stops for v in point), *end]
            break

    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        start, end = (-308.7, -158.8), (-312.3, -98.1)
        for i, pair in enumerate(zip(points, points[1:]), 1):
            if pair != (start, end):
                continue
            points[i:i] = [
                (round(start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1]), 1), z)
                for z in (-146.0, -134.0, -121.5, -108.0)
            ]
            path[3] = survey.flat(points)
            break


def correct_san_antonio_and_nueces_houses(records):
    kd = next(row for row in records if row[:2] == ["b", "Kappa Delta"])
    outline = orient(Polygon([(-393.9, -181.7), (-364.8, -179.3), (-367.5, -147.0),
                              (-396.6, -149.7), (-395.2, -166.5), (-398.4, -166.7),
                              (-397.9, -172.9), (-395.6, -172.7), (-395.3, -175.0),
                              (-394.5, -175.0)]), sign=1)
    upper = orient(Polygon([(-393.9, -181.7), (-364.8, -179.3), (-366.0, -165.5),
                            (-382.0, -166.8), (-383.5, -148.6), (-396.6, -149.7),
                            (-395.2, -166.5), (-398.4, -166.7), (-397.9, -172.9),
                            (-395.6, -172.7), (-395.3, -175.0), (-394.5, -175.0)]), sign=1)
    if not (outline.is_valid and upper.is_valid and outline.buffer(.045).covers(upper)):
        raise ValueError("Kappa Delta's upper roof must fit the surveyed walls")
    kd[7] = [survey.flat(outline.exterior.coords[:-1])]
    kd[8] = [[43.0, 46.6, [[survey.flat(upper.exterior.coords[:-1])]]]]
    kd[11] = "austin-2025-ortho"

    # The old prism spans the sloping main roof. The renderer rasterizes
    # that roof from measured eaves instead of leaving an invisible box.
    pi_phi = next(row for row in records if row[:2] == ["b", "Pi Beta Phi"])
    pi_phi[8] = []

    # The walk graph otherwise skips this part of the shared San Antonio sidewalk.
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        for i, (start, end) in enumerate(zip(points, points[1:]), 1):
            if (start, end) != ((-330.8, -54.3), (-327.9, -95.9)):
                continue
            points[i:i] = [
                (round(start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1]), 1), z)
                for z in (-70.0, -79.0, -86.0)
            ]
            path[3] = survey.flat(points)
            break

    # The east sidewalk is visible between the 24th and 23rd crossing
    # nodes in the City aerial. Include a stop at the chapter-house walk.
    nueces_sidewalk = ["r", "f", 2.6, [
        -404.0, -186.2, -405.5, -169.5, -407.5, -148.0,
        -410.5, -114.5, -413.3, -83.3, -415.2, -62.4,
    ], ""]
    if nueces_sidewalk not in records:
        records.append(nueces_sidewalk)


def correct_west_25th_houses(records):
    # 501829 includes the small rounded north bay. 549218 terminates
    # at the back wing and leaves the pool court open.
    updates = {
        "Alpha Chi Omega": [
            (-400.2, -335.3), (-401.4, -319.9), (-400.4, -319.8), (-400.8, -313.6),
            (-388, -311.6), (-388.3, -307.5), (-368.0, -306.1), (-367.7, -310.9),
            (-361.5, -310.5), (-360.1, -330.3), (-364.7, -330.6), (-364.6, -332.3),
            (-375.5, -333.1), (-375.6, -331.6), (-379.9, -331.8), (-380.0, -330.8),
            (-382.2, -330.9), (-382.1, -332.0), (-382.5, -332.9), (-383.4, -333.3),
            (-384.3, -333.1), (-385.0, -332.6), (-385.2, -331.1),
            (-387.5, -331.2), (-387.3, -334.2),
        ],
        "Delta Gamma": [
            (-479.3, -342.0), (-443.4, -339.0), (-444.4, -327.8), (-447.0, -328.0),
            (-447.4, -324.0), (-448.4, -324.0), (-449.3, -313.3), (-468.0, -315.0),
            (-470.3, -289.5), (-481.8, -290.6), (-480.3, -307.4), (-482.9, -307.7),
            (-482.1, -316.7), (-480.7, -316.6), (-480.1, -322.7), (-481.9, -322.8),
            (-481.6, -326.0), (-479.8, -325.9),
        ],
    }
    for name, points in updates.items():
        outline = orient(Polygon(points), sign=1)
        if not outline.is_valid:
            raise ValueError(f"Invalid surveyed exterior for {name}")
        row = next(row for row in records if row[:2] == ["b", name])
        row[7] = [survey.flat(outline.exterior.coords[:-1])]
        row[11] = "austin-2025-ortho"
        row.extend([None] * (14 - len(row)))
        if name == "Delta Gamma":
            terrace = Polygon([(-469.5, -334.5), (-445.3, -332.3), (-447.0, -324.5),
                               (-470.2, -326.5)])
            terrace = orient(terrace.intersection(outline), sign=1)
            row[5] = 49.2
            row[8] = [[49.2, 52.9, [[survey.flat(terrace.exterior.coords[:-1])]]]]
            row[13] = "#b4b0af"
        else:
            row[13] = "#827a6f"

    stops = {
        ((-365.7, -198.6), (-353.0, -336.7)): (-309.0, -315.5, -324.0),
        ((-486.1, -345.6), (-492.2, -283.2)): (-331.0, -316.2, -308.7, -300.0),
    }
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        updated = points[:1]
        for start, end in zip(points, points[1:]):
            for z in stops.get((start, end), ()):
                x = start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1])
                updated.append((round(x, 1), z))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


def add_guadalupe_retail_sidewalk_nodes(records):
    # Subdivide the existing west sidewalk so Routes can stop near each storefront.
    entrances = {
        ((-222.9, -164.3), (-222.0, -150.5)): (-159.0,),
        ((-222.0, -150.5), (-231.3, -38.8)): (
            -148.0, -142.0, -136.0, -124.0, -109.0, -95.0, -87.0,
            -80.0, -73.0, -63.0, -53.0,
        ),
    }
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        updated = points[:1]
        for start, end in zip(points, points[1:]):
            for z in entrances.get((start, end), ()):
                x = start[0] + (end[0] - start[0]) * (z - start[1]) / (end[1] - start[1])
                updated.append((round(x, 1), z))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


# City survey 533878 and visible roof breaks in the January 2025 aerial.
SCHOOL_OUTLINE = [
    (-262.0, 295.4), (-263.0, 295.3), (-260.1, 265.0), (-261.4, 264.9),
    (-261.2, 262.9), (-298.4, 259.4), (-301.4, 291.9), (-281.1, 293.8),
    (-282.8, 312.1), (-263.7, 313.9),
]
SCHOOL_MAIN = [
    (-262.0, 295.4), (-263.0, 295.3), (-260.1, 265.0), (-261.4, 264.9),
    (-261.2, 262.9), (-298.4, 259.4), (-301.4, 291.9), (-281.1, 293.8),
]
SCHOOL_DECK = [
    (-265.5, 292.7), (-263.0, 267.4), (-294.9, 264.4), (-297.0, 290.1),
]


def correct_saint_austin_school(records):
    outlines = [orient(Polygon(points), sign=1) for points in (SCHOOL_OUTLINE, SCHOOL_MAIN, SCHOOL_DECK)]
    podium, main, deck = outlines
    if not (all(outline.is_valid for outline in outlines) and podium.covers(main)
            and main.covers(deck)):
        raise ValueError("Invalid Saint Austin Catholic School outline or roof tier")
    matches = [row for row in records if row[:2] == ["b", "Saint Austin Catholic School"]]
    if len(matches) != 1:
        raise ValueError("Expected one footprint for Saint Austin Catholic School")
    row = matches[0]
    row[5] = 42.9
    row[7] = [survey.flat(podium.exterior.coords[:-1])]
    row[8] = [
        [42.9, 46.8, [[survey.flat(main.exterior.coords[:-1])]]],
        [46.8, 50.7, [[survey.flat(deck.exterior.coords[:-1])]]],
    ]
    row[11] = "austin-2025-ortho"


def correct_saint_austin_church(records):
    matches = [row for row in records if row[:2] == ["b", "Saint Austin Catholic Church"]]
    tower = orient(Polygon([(-267.0, 319.9), (-270.3, 319.7), (-270.7, 323.7), (-267.5, 324.0)]), sign=1)
    if len(matches) != 1 or not survey.building_polygon(matches[0]).covers(tower):
        raise ValueError("Expected the historic bell tower within the church footprint")
    row = matches[0]
    row[5] = 42.0
    row[8] = [[42.0, 56.5, [[survey.flat(tower.exterior.coords[:-1])]]]]


# City footprint 715290, simplified to 0.26 m. The older mapped outline
# omitted part of the roof on both sides of the narrow apartment building.
AVIA = [
    (-901.4, -578.2), (-904.0, -548.5), (-921.7, -549.9), (-919.1, -578.3),
    (-919.4, -578.4), (-918.6, -588.5), (-912.7, -588.0), (-912.9, -584.8),
    (-909.2, -584.5), (-909.7, -578.9),
]

# City planimetric records 726379 and 716833, checked against the 2025 aerial.
# At 2501 Leon, the original wall outline is retained on the west. The
# surveyed roof and the aerial locate the omitted east wing.
SURVEYED_OUTLINES = [
    # City 526012 and 677248. The January 2025 aerial shows both houses
    # occupying these outlines on the south side of Shoal Cliff Court.
    ("Dabney-Horne House", (-646.1, -604.1), "austin-2025-ortho", [
        (-642.5, -611.8), (-646.1, -612.0), (-646.2, -611.1),
        (-653.3, -611.6), (-653.5, -607.8), (-654.4, -607.9),
        (-654.7, -603.0), (-654.1, -603.0), (-654.5, -595.4),
        (-650.1, -595.1), (-649.8, -598.7), (-640.5, -598.2),
        (-638.8, -597.7), (-638.1, -597.7), (-636.6, -599.4),
        (-636.5, -601.1), (-637.4, -601.7), (-637.1, -609.8),
        (-642.6, -610.1),
    ]),
    ("Clyde and Henrietta Littlefield House", (-664.2, -606.2), "austin-2025-ortho", [
        (-661.1, -614.1), (-666.5, -614.3), (-666.6, -612.7),
        (-671.3, -613.0), (-671.9, -601.8), (-665.7, -601.4),
        (-665.9, -598.0), (-658.0, -597.6), (-657.2, -612.0),
        (-661.2, -612.3),
    ]),
    ("Sigma Alpha Mu", (-913.0, -408.0), "austin-2025-ortho",
     [(-893.6, -418.4), (-894.0, -414.0), (-891.0, -413.8), (-891.8, -403.3),
      (-895.3, -403.6), (-895.6, -402.1), (-911.1, -403.3), (-911.8, -395.5),
      (-928.5, -396.9), (-928.1, -401.3), (-930.7, -401.6), (-930.3, -406.4),
      (-927.6, -406.2), (-926.3, -421.0)]),
    ("Oak Tree Apartments", (-881.8, -400.5), "austin-2023",
     [(-873.1, -416.6), (-887.5, -417.7), (-889.3, -393.1), (-876.3, -392.3),
      (-875.3, -405.9), (-873.9, -405.8)]),
    ("1009 W 25½ Street", (-865.4, -411.1), "austin-2023",
     [(-858.0, -415.9), (-869.5, -416.9), (-870.3, -407.9), (-858.8, -406.9)]),
    # City record 597014. The January 2025 aerial shows the omitted north wing.
    ("Roppolo's Pizzeria", (-205.4, -543.0), "austin-2023",
     [(-192.6, -555.7), (-202.0, -556.5), (-202.1, -555.1),
      (-207.2, -555.6), (-208.6, -555.3), (-209.8, -541.4),
      (-212.4, -541.6), (-212.7, -537.7), (-202.0, -536.8),
      (-201.7, -540.0), (-198.4, -539.7), (-197.6, -548.9),
      (-193.2, -548.5)]),
    # City planimetric record 567275, checked against the January 2025 orthophoto.
    ("Montgomery House", (-359, -682), "austin-2023",
     [
      (-371.8, -700.2), (-369.2, -700.1), (-369.0, -703.7), (-367.3, -703.6),
      (-366.7, -714.0), (-388.1, -714.9), (-393.7, -659.2), (-370.7, -657.4),
      (-370.0, -668.7), (-376.9, -669.2), (-376.6, -674.1), (-369.2, -673.7),
      (-369.0, -677.6), (-367.6, -677.5), (-367.7, -676.0), (-364.6, -674.7),
      (-356.8, -674.7), (-355.8, -676.2), (-356.0, -672.2), (-348.9, -671.8),
      (-349.2, -667.2), (-355.7, -667.6), (-356.4, -655.6), (-335.4, -653.9),
      (-333.8, -680.2), (-336.4, -680.3), (-336.2, -683.2), (-332.9, -683.1),
      (-332.1, -709.9), (-351.1, -712.8), (-351.7, -702.5), (-348.2, -697.3),
      (-353.1, -696.1), (-353.5, -689.1), (-357.1, -689.3), (-356.9, -693.7),
      (-364.4, -694.2), (-364.7, -689.5), (-367.8, -689.7), (-367.4, -697.2),
      (-370.9, -697.4)
     ]),
    # City planimetric record 734784, checked against the January 2025 orthophoto.
    ("Cameron House", (-444, -699), "austin-2023",
     [
      (-401.7, -673.4), (-397.8, -711.2), (-408.6, -712.2), (-408.7, -710.7),
      (-415.1, -710.9), (-422.8, -711.7), (-422.6, -713.5), (-426.5, -713.9),
      (-430.8, -712.4), (-441.3, -713.2), (-444.9, -714.3), (-444.8, -715.7),
      (-455.3, -716.6), (-457.5, -704.1), (-456.1, -704.0), (-458.3, -678.1),
      (-437.0, -676.3), (-436.0, -688.3), (-442.6, -688.9), (-442.2, -694.0),
      (-435.3, -693.4), (-435.1, -695.4), (-430.5, -692.9), (-422.9, -693.0),
      (-422.8, -694.3), (-421.6, -692.3), (-414.3, -691.6), (-414.7, -686.2),
      (-421.6, -686.8), (-422.6, -675.2)
     ]),
]


def correct_surveyed_outlines(records):
    for name, anchor, source, points in SURVEYED_OUTLINES:
        marker = Point(anchor)
        outline = orient(Polygon(points), sign=1)
        matches = [
            row for row in records
            if row[0] == "b" and not row[2] and row[1] in ("", name)
            and not row[8] and not row[9]
            and survey.building_polygon(row).covers(marker)
            and survey.building_polygon(row).intersection(outline).area
            > min(outline.area, survey.building_polygon(row).area) * .6
        ]
        if len(matches) != 1 or not outline.is_valid:
            raise ValueError(f"Could not match the surveyed footprint for {name}")
        row = matches[0]
        row[1] = name
        row[7] = [survey.flat(outline.exterior.coords[:-1])]
        row[11] = source


def connect_shoal_cliff(records):
    # The former road geometry ended a quarter-metre short of the through
    # street without a shared graph node. Join the two at the actual turn.
    for path in records:
        if path[:5] == ["r", "r", 8, [-629.4, -620.3, -672.2, -623.0], "Shoal Cliff Court"]:
            path[3] = [-629.1, -620.3, -643.0, -621.2, -664.0, -622.5, -672.2, -623.0]
        if path[:5] == ["r", "r", 8, [-632.4, -580.5, -606.2, -900.8, -593.9, -1044.2],
                       "San Pedro Street"]:
            path[3][2:2] = [-629.1, -620.3]


def correct_west_24th_storefronts(records):
    # City 530248 and 715770, checked against the January 2025 aerial.
    outlines = {
        "Arab Cowboy": [
            (-719.5, -191.4), (-718.1, -213.5), (-732.2, -214.4),
            (-733.3, -195.9), (-731.0, -195.8), (-731.2, -192.2),
        ],
        "Cain & Abel's": [
            (-757.5, -190.2), (-757.0, -200.5), (-757.7, -200.5),
            (-760.2, -212.6), (-765.3, -212.9), (-769.6, -201.6),
            (-772.4, -201.8), (-773.0, -190.4), (-765.0, -189.9),
            (-764.9, -190.5),
        ],
    }
    for name, points in outlines.items():
        row = next(row for row in records if row[:2] == ["b", name])
        outer = orient(Polygon(points))
        row[7] = [survey.flat(outer.exterior.coords[:-1])]
        row[11] = "austin-2025-ortho"
        if name == "Arab Cowboy":
            # A narrow inset approximates the ridge of the dark hip roof.
            row[5] = 45.8
            ridge = [-725.1, -207.4, -725.6, -197.8, -726.1, -197.8, -725.6, -207.4]
            row[9] = [[45.8, 2.4, row[7], [[ridge]]]]
            row.extend([None] * (14 - len(row)))
            row[13] = "#514e55"
    stops = {((-804.2, -221.7), (-738.8, -216.2)): -763.4,
             ((-735.6, -216.0), (-678.8, -211.2)): -725.0}
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        updated = points[:1]
        for start, end in zip(points, points[1:]):
            x = stops.get((start, end))
            if x is not None:
                z = start[1] + (end[1] - start[1]) * (x - start[0]) / (end[0] - start[0])
                updated.append((x, round(z, 1)))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


def correct_victory_lap_neighbors(records):
    # City 732368 and 551002. The venue plan independently identifies
    # the diner in the northwest corner and the separate building to its east.
    buildings = [
        ("The Diner at Victory Lap", "The Diner at Victory Lap", (-335, -234), [
            (-321.1, -233.9), (-320.6, -240.4), (-329.2, -241.1), (-329.1, -242.5),
            (-334.1, -242.8), (-334.2, -241.4), (-335.4, -241.5), (-336.2, -242.6),
            (-337.5, -243.1), (-338.6, -242.8), (-339.3, -242.2), (-339.7, -241.1),
            (-339.5, -240.1), (-340.7, -240.2), (-341.1, -234.1), (-338.8, -233.9),
            (-340.1, -232.9), (-337.9, -230.2), (-336.2, -231.8), (-336.5, -227.9),
            (-327.3, -227.3), (-327.0, -231.3), (-325.1, -231.2), (-324.9, -234.1),
        ]),
        ("Rossmann Repair Group", "", (-305.4, -231.3), [
            (-293.6, -239.6), (-315.8, -241.4), (-317.3, -222.9), (-295.1, -221.1),
        ]),
    ]
    for name, previous, anchor, points in buildings:
        marker = Point(anchor)
        row = next(row for row in records if row[0] == "b" and row[1] in (name, previous)
                   and survey.building_polygon(row).covers(marker))
        outline = orient(Polygon(points))
        if not outline.is_valid:
            raise ValueError(f"Invalid surveyed footprint for {name}")
        row[1] = name
        row[7] = [survey.flat(outline.exterior.coords[:-1])]
        row[11] = "austin-2025-ortho"

    # Preserve the sidewalks and add route nodes at the lot's west and east approaches.
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        updated = points[:1]
        for start, end in zip(points, points[1:]):
            if (start, end) == ((-350.8, -196.9), (-346.7, -243.7)):
                for z in (-210.7, -229.7):
                    x = start[0] + (end[0]-start[0])*(z-start[1])/(end[1]-start[1])
                    updated.append((round(x, 1), z))
            if (start, end) == ((-288.8, -239.0), (-292.9, -190.2)):
                z = -231.0
                x = start[0] + (end[0]-start[0])*(z-start[1])/(end[1]-start[1])
                updated.append((round(x, 1), z))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


def correct_block_on_25th(records):
    # City 591083 and 506160. Roof openings checked in the 2025 orthophoto.
    east = [
        (-550.1, -369), (-547.7, -396.8), (-557.4, -397.5), (-557, -403.1),
        (-572.4, -404.2), (-572.5, -403.1), (-583, -403.5), (-582.8, -405.1),
        (-592.1, -405.8), (-592.2, -404.1), (-598.9, -404.6), (-598.8, -406.2),
        (-608, -406.9), (-608.1, -405.6), (-615.3, -404.9), (-618.4, -407.7),
        (-627.6, -408.3), (-627.8, -406.1), (-630.7, -406.3), (-630.5, -408.4),
        (-638.5, -408.3), (-639, -401), (-636.2, -400.8), (-637.8, -377.6),
        (-634.3, -377.4), (-634.4, -375.2), (-625.4, -374.6), (-625.3, -375.4),
        (-609.8, -374.3), (-601.7, -372.9), (-601.6, -373.7), (-586.7, -372.7),
        (-586.8, -371.7), (-582.6, -371.4), (-582.5, -372.3), (-566.7, -370.3),
        (-566.6, -371.5), (-562.7, -371.2), (-562.8, -369.9), (-558.9, -369.6),
        (-558.8, -370.5),
    ]
    west = [
        (-645.4,-429.7),(-646.2,-429.8),(-646.1,-431.1),(-678.3,-433.4),
        (-678.4,-432.6),(-681.5,-432.8),(-682.3,-421.4),(-683,-418.1),
        (-683.7,-418.1),(-684.1,-413.6),(-683.5,-413.5),(-684.4,-407.8),
        (-683.9,-407.8),(-684.4,-400.8),(-683.8,-400.8),(-684.1,-397.7),
        (-684.8,-397.7),(-686,-379.8),(-675.5,-379.1),(-675.7,-376.9),
        (-671.2,-376.6),(-671,-379.9),(-661.4,-379.2),(-661.6,-377.2),
        (-647,-375.7),(-646.7,-379.7),(-647.7,-379.8),(-646.9,-392.3),
        (-646,-392.2),(-645.4,-401.5),(-646.3,-401.5),(-646.1,-405.2),
        (-645.2,-405.2),(-644.9,-409.3),(-646,-409.4),(-645,-423.3),(-645.8,-423.4),
    ]
    court = [
        (-663.5,-415.3),(-656.9,-414.5),(-658.4,-393.1),(-666.2,-393.6),
        (-666.5,-390),(-668.9,-390.1),(-668.4,-395.8),(-669.4,-395.9),
        (-669.2,-398.2),(-666.9,-398.1),(-666.3,-405.1),(-666.9,-405.2),
        (-665.9,-413.4),(-667.6,-413.5),(-667.5,-415.1),(-667,-415.1),
        (-666.8,-417),(-663.4,-416.8),
    ]
    west_roof = orient(Polygon(west, [court]))
    west_upper = west_roof.intersection(Polygon([
        (-683,-437),(-641,-432),(-644,-391),(-660,-392),(-667,-395),
        (-673,-395.5),(-674.5,-376),(-690,-377),
    ]))
    east_roof = orient(Polygon(east))
    east_tower = orient(Polygon([(-556.9,-373.0),(-562.4,-373.4),
                                (-562.0,-378.7),(-556.5,-378.3)]))
    west_tower = orient(Polygon([(-675.0,-380.4),(-680.7,-380.9),
                                (-680.2,-387.6),(-674.5,-387.1)]))

    def tier(low, high, poly):
        surfaces = []
        for part in survey.parts(poly, "Polygon"):
            part = orient(part)
            surfaces.append([survey.flat(ring.coords[:-1]) for ring in
                             (part.exterior, *part.interiors)])
        return [low, high, surfaces]

    for name, base, roof, known, levels in [
        ("Block on 25th East", 58.7, east_roof, "#928e87",
         [tier(58.7, 66.1, east_tower)]),
        ("Block on 25th West", 45.7, west_roof, "#8e8a82",
         [tier(45.7, 58.9, west_roof), tier(58.9, 61.6, west_upper),
          tier(58.9, 65.1, west_tower)]),
    ]:
        row = next(row for row in records if row[:2] == ["b", name])
        row[5] = base
        row[7] = [survey.flat(roof.exterior.coords[:-1])]
        row[8] = levels
        row[11] = "austin-2025-ortho"
        row.extend([None] * (14-len(row)))
        row[13] = known

    stops = {
        ((-639.5,-373.9),(-546.9,-367.8)): [(-615.0,-372.3),(-592.0,-370.8),(-571.8,-369.4)],
        # The West sidewalk jogs toward the curb at the projecting entry.
        ((-649.4,-374.5),(-688.3,-376.9)): [(-665.0,-374.4),(-678.4,-375.1)],
    }
    for path in records:
        if path[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(path[3][::2], path[3][1::2]))
        # Collapse any previously generated stops so the correction is repeatable.
        existing = {p for group in stops.values() for p in group} | {(-665.0,-375.5),(-678.4,-376.3)}
        points = [p for p in points if p not in existing]
        updated = points[:1]
        for start, end in zip(points, points[1:]):
            updated.extend(stops.get((start, end), ()))
            updated.append(end)
        if updated != points:
            path[3] = survey.flat(updated)


def identify_block_properties(records):
    # City footprints 528301, 526457, 533726 and 1329314.
    sites = [
        ("Block on 23rd", (-704, -119)),
        ("Block on Pearl North", (-698, 4)),
        ("Block on Pearl South", (-699, 56)),
        ("Block on Leon", (-950, -486)),
    ]
    for name, location in sites:
        point = Point(*location)
        row = next(row for row in records
                   if row[0] == "b" and survey.building_polygon(row).covers(point))
        row[1] = name
        if name != "Block on Leon":
            continue
        # The January 2025 aerial shows a rectangular open well above the podium.
        # Keep the surveyed roof elevation. The courtyard floor height is estimated.
        court = [(-986.6,-492),(-982.7,-495),(-965.3,-494),
                 (-965.2,-477.2),(-986.9,-475.6)]
        podium = 39.0
        upper = [row[7][0], survey.flat(court)]
        roof = row[8][0][1] if row[8] else row[5]
        row[5] = podium
        row[8] = [[podium, roof, [upper]]]


def identify_lone_star_lofts(records):
    # City footprint 1329260 already matches the C-shaped roof in the 2025 aerial.
    anchor = Point(-987, -355)
    building = next(row for row in records
                    if row[0] == "b" and survey.building_polygon(row).covers(anchor))
    building[1] = "Lone Star Lofts"


def split_san_gabriel_condos(records):
    # City 621958 joins two abutting buildings. The seam is visible in the
    # 2025 aerial. Retain the common outline and split it at that seam.
    names = ("Texan Tower", "Galileo at 25th")
    if not all(any(row[:2] == ["b", name] for row in records) for name in names):
        anchor = Point(-764, -420)
        original = next(row for row in records
                        if row[0] == "b" and survey.building_polygon(row).covers(anchor))
        outline = survey.building_polygon(original)
        north = Polygon([(-820,-490),(-720,-490),(-720,-417.1),(-820,-424.2)])
        texan = outline.intersection(north)
        galileo = outline.difference(north)

        def rings(poly):
            poly = orient(poly)
            return [survey.flat(ring.coords[:-1]) for ring in (poly.exterior, *poly.interiors)]

        def tier(low, high, part, footprint):
            return [low, high, [rings(p) for p in survey.parts(part.intersection(footprint), "Polygon")
                               if p.area > 1]]

        texan_turret = Polygon([(-781.4,-456),(-776.3,-455.6),(-776.7,-449.5),
                               (-782,-449.9),(-783.5,-452.9)])
        galileo_west = Polygon([(-787,-422),(-769.8,-420.5),(-774,-380),(-787,-382)])
        galileo_east = Polygon([(-757,-413.7),(-746.3,-413),(-748,-386.5),(-759,-388)])
        for name, footprint, tiers, color in (
            (names[0], texan, [tier(62.7, 65.7, texan_turret, texan)], "#80776c"),
            (names[1], galileo, [tier(62.7, 65.7, galileo_west, galileo),
                                 tier(62.7, 65.7, galileo_east, galileo)], "#aaa8a3"),
        ):
            row = original[:]
            row[1], row[7], row[8], row[11], row[13] = name, rings(footprint), tiers, "austin-2025-ortho", color
            records.append(row)
        records.remove(original)

    sidewalk = ["r", "f", 2.2, [-790.6,-383.6,-789.9,-399.4,-789.3,-414.2,
                                -787.9,-433.5,-787,-447.2,-786.1,-461.2], ""]
    if sidewalk not in records:
        records.append(sidewalk)


def correct_regents_west_26(records):
    # City 734667. Keep the surveyed street walls and retrace the open well
    # inside the roof from the January 2025 orthophoto.
    name = "Regents West at 26th"
    row = next(row for row in records if row[0] == "b"
               and survey.building_polygon(row).covers(Point(-676.9, -558.2)))
    court = [(-688.2,-560.1),(-659.7,-560.5),(-659.6,-558.4),(-658.9,-557.5),
             (-659.6,-549.6),(-665,-549.7),(-665.2,-551.4),(-674.4,-551.8),
             (-676.1,-550.1),(-681.3,-550.8),(-681.8,-549.9),(-688.4,-550.7)]
    corner = [(-648.3,-535.9),(-642.2,-535.5),(-642.5,-530.3),(-648.7,-530.9)]
    row[1] = name
    row[8] = [
        [47.0, 66.4, [[row[7][0], survey.flat(court)]]],
        [66.4, 69.2, [[survey.flat(corner)]]],
    ]
    row[11] = "austin-2025-ortho"

    sidewalk = ["r", "f", 2.2, [-641.4,-526.8,-639.4,-528.7,-638.4,-535.1,
                                -637.5,-545,-636.5,-559,-635.7,-568.2], ""]
    if sidewalk not in records:
        records.append(sidewalk)


def correct_centennial(records):
    # City 611499. The roof shadows cover parts of both courtyards in the old
    # lidar outline. Trace the openings against the January 2025 aerial.
    row = next(row for row in records if row[0] == "b"
               and survey.building_polygon(row).covers(Point(-300, -436)))
    outer = row[7][0]
    north = [(-305.4,-459.9),(-299,-460.1),(-296.8,-458.1),(-291.1,-458.1),
             (-291.3,-448.1),(-295.2,-448.3),(-296,-446.3),(-306.6,-447.6),
             (-306.4,-456.5),(-305.5,-456.5)]
    south = [(-307.4,-438.9),(-299.1,-438.3),(-297.4,-440.8),(-291.9,-440.5),
             (-292.2,-416.3),(-301.6,-417.2),(-303,-415.4),(-308.9,-416.9),
             (-308.3,-426.2),(-307.6,-428.8)]
    row[1] = "Centennial Condominiums"
    row[5], row[7] = 42.2, [outer]
    row[8] = [[42.2, 51.65, [[outer, survey.flat(north), survey.flat(south)]]]]
    row[11] = "austin-2025-ortho"

    existing = [-268.5,-481.1,-325.0,-486.4]
    for path in records:
        if path[:4] == ["r", "f", 2.6, existing]:
            path[3] = [-268.5,-481.1,-284,-482.6,-295.5,-483.6,-307,-484.7,-325.0,-486.4]
            break


def correct_coop_garage(records):
    # City footprint 549828. Roof stair cores and access aisle from the aerial.
    row = next(row for row in records if row[:2] == ["b", "University Co-op Parking Garage"])
    row[8] = [
        [54.9, 57.7, [[[-348.9,-37.0,-339.0,-36.2,-339.9,-26.5,-349.8,-27.3]]]],
        [54.9, 56.8, [[[-362.6,4.4,-354.1,5.1,-354.6,12.6,-363.1,12.0]]]],
    ]
    row[11] = "austin-2025-ortho"
    row.extend([None] * (15-len(row)))
    # Route to the San Antonio sidewalk, near the 2214 address at the north end.
    row[14] = [-332.6, -29.4]

    for path in records:
        if path[:4] == ["r", "f", 2.6, [-331.5,-42.2,-341.5,77.4,-343.8,106.1]]:
            path[3] = [-331.5,-42.2,-332.6,-29.4,-334.2,-10,-335.9,10.6,
                       -337.2,25.7,-341.5,77.4,-343.8,106.1]
            break


def correct_walter_webb_hall(records):
    row = next(row for row in records if row[:2] == ["b", "Walter Webb Hall"])
    row[2] = "WWH"
    row.extend([None] * (15-len(row)))
    row[14] = [-224.8, -337.5]
    # Remove repeated LiDAR vertices before the upper tier is triangulated.
    for _, _, polygons in row[8]:
        for rings in polygons:
            for index, ring in enumerate(rings):
                pairs = zip(ring[::2], ring[1::2])
                rings[index] = survey.flat(list(dict.fromkeys(pairs)))
    sidewalk = [-266.0,-342.0,-210.3,-335.9]
    for path in records:
        if path[:4] == ["r", "f", 2.6, sidewalk]:
            path[3] = [-266.0,-342.0,-224.8,-337.5,-210.3,-335.9]
            break


def correct_guadalupe_2500_storefronts(records):
    # Interpolate the public sidewalk along the east-facing storefronts.
    # Preserve the original end nodes and the West 25th crossing.
    doors = {
        "iVape ATX Austin": (-206.0, -371.05),
        "Eclectic Eyewear": (-205.55, -376.72),
        "iClips": (-205.15, -382.1),
        "Chase": (-204.54, -389.4),
        "Jenn's Copy & Binding": (-203.65, -403.4),
        "Snag": (-203.0, -411.25),
        "2530 Guadalupe Street": (-201.25, -420.4),
    }
    for row in records:
        if row[:2] == ["b", "1972 Pub"] and survey.building_polygon(row).covers(Point(-213.9, -421.3)):
            row[1] = "2530 Guadalupe Street"
        if row[0] != "b" or row[1] not in doors:
            continue
        x, z = doors[row[1]]
        if survey.building_polygon(row).distance(Point(x, z)) > 5:
            continue
        row.extend([None] * (15-len(row)))
        row[14] = [x, z]

    # The KUT drone view shows a low roof above the front signs and
    # a higher volume set back behind the two shops.
    upper = {
        "Jenn's Copy & Binding": [(-216.8,-399.12),(-229.1,-400.3),(-228.6,-406.9),(-216.3,-405.81)],
        "Snag": [(-228.6,-406.9),(-227.8,-415.1),(-215.5,-414.04),(-216.3,-405.81)],
    }
    for row in records:
        if row[0] == "b" and row[1] in upper:
            row[5] = 45.9
            row[8] = [[45.9, 48.6, [[survey.flat(upper[row[1]])]]]]

    original = [-198.3,-473.7,-196.6,-472.1,-200.8,-426.1,-204.0,-395.4,
                -208.0,-347.3,-208.4,-339.0,-210.3,-335.9]
    for row in records:
        if row[:4] == ["r", "f", 2.6, original]:
            points = list(zip(original[::2], original[1::2])) + list(doors.values())
            row[3] = [value for point in sorted(points, key=lambda point: point[1]) for value in point]
            break


# City planimetric record 528179. The lower street face and two roof levels
# follow the city's orthophoto and the hotel operator's exterior photos.
OTIS_OUTLINE = [
    (-345.7,361.2),(-327.1,362.8),(-327.2,363.4),(-312.7,364.7),
    (-317.8,425.1),(-315.8,425.9),(-319.4,445.5),(-354.7,435.3),
    (-353.4,418.4),(-350.6,418.6),
]
OTIS_CROWN = [(-349.8,427.4),(-320.1,435.9),(-320.6,439.6),(-350.1,431.2)]


def correct_otis_hotel(records):

    row = next(row for row in records if row[:2] == ["b", "The Otis Hotel, Autograph Collection"])
    outline = orient(Polygon(OTIS_OUTLINE), sign=1)
    north = orient(outline.intersection(box(-360,350,-310,392.7)), sign=1)
    south = orient(outline.intersection(box(-360,392.7,-310,450)), sign=1)
    ring = lambda p: survey.flat(p.exterior.coords[:-1])
    row[5], row[7] = 35.2, [ring(outline)]
    row[8] = [[35.2,59.7,[[ring(north)]]], [35.2,62.5,[[ring(south)]]],
              [62.5,67.3,[[survey.flat(OTIS_CROWN)]]]]
    row[11], row[13] = "austin-2025-ortho", "#c5c3b6"
    row.extend([None] * (15-len(row)))
    row[14] = [-356.5, 411.9]

    for poi in records:
        if poi[:4] == ["po", -326.8, 442.2, "Burger Bar"]:
            poi[1:3] = [-326.8, 445.5]
            break

    # San Antonio sidewalk connects both hotel arrivals to the MLK corner.
    for path in records:
        if path[:4] == ["r", "f", 2.6, [-358.6,436,-352.7,368.6,-351,350,-349.4,332,
                                         -347.8,314,-346.4,298,-345.3,285.4,-342.5,253.6]]:
            path[3][2:2] = [-356.5,411.9,-354.5,389.2]
            break


# City record 625082 includes the outlines of both open upper courts.
TRADITION_OUTLINE = [
    (-502.6,299.2),(-509.5,298.7),(-509.2,294.9),(-538.4,292.5),
    (-539.7,307.7),(-540.5,307.6),(-545.8,372.7),(-509.5,384.6),
    (-503.5,313.8),(-504.6,313.7),(-504.4,311.3),(-503.3,311.4),
]
TRADITION_COURTS = [
    [(-513.4,312.4),(-514.7,328.4),(-524.8,327.6),(-523.5,311.5)],
    [(-515.5,337.1),(-517.7,362),(-527.05,358.95),(-525.2,336.3)],
]


def correct_tradition_on_rio(records):
    row = next(row for row in records if row[0] == "b" and row[1] in {"Pointe on Rio", "Tradition on Rio"})
    row[1] = "Tradition on Rio"
    for poi in records:
        if poi[:4] == ["po", -524.2, 339.1, "Pointe on Rio"]:
            poi[3] = "Tradition on Rio"
            break

    outline = orient(Polygon(TRADITION_OUTLINE), sign=1)
    upper = orient(Polygon(TRADITION_OUTLINE, TRADITION_COURTS), sign=1)
    row[5], row[7] = 36.4, [survey.flat(outline.exterior.coords[:-1])]
    rings = [survey.flat(ring.coords[:-1]) for ring in [upper.exterior,*upper.interiors]]
    row[8] = [[36.4,52.1,[rings]]]
    row[11] = "austin-2025-ortho"
    row.extend([None] * (15-len(row)))
    row[14] = [-547.6,367.2]
    for p in records:
        if p[:4] == ["r", "f", 2.6, [-548,372,-535.7,237.3]]:
            p[3][2:2] = [-547.6,367.2]
            break


# City planimetric record 548590. The open roof court is digitized from the
# higher-resolution January 2025 orthophoto.
NINE_RIO_OUTLINE = [
    (-548.2,168.9),(-577.8,166.2),(-577.9,167.4),(-589.7,166.4),
    (-590,170),(-591.1,169.9),(-590.8,166.4),(-600,165.6),
    (-600.5,171.5),(-601.5,171.4),(-604.5,204.9),(-603.3,205.5),
    (-597.8,205.9),(-598.7,215.2),(-552.5,219),
]
NINE_RIO_COURT = [(-582.25,185.7),(-568.45,186.95),(-569.4,199.25),(-583.2,198.1)]
NINE_RIO_OVERRUN = [(-576.4,180.25),(-571.8,180.65),(-572.25,185.15),(-576.8,184.72)]


def correct_nine_at_rio(records):
    row = next(row for row in records if row[:2] == ["b", "The Nine at Rio"])
    lower = orient(Polygon(NINE_RIO_OUTLINE), sign=1)
    upper = orient(Polygon(NINE_RIO_OUTLINE, [NINE_RIO_COURT]), sign=1)
    row[5], row[7] = 44.1, [survey.flat(lower.exterior.coords[:-1])]
    row[8] = [
        [44.1,59.4,[[survey.flat(r.coords[:-1]) for r in (upper.exterior,*upper.interiors)]]],
        [59.4,61.3,[[survey.flat(NINE_RIO_OVERRUN)]]],
    ]
    row[11] = "austin-2025-ortho"
    row.extend([None] * (15-len(row)))
    row[14] = [-549.7,206.2]
    for path in records:
        if path[:4] == ["r", "f", 2.6, [-542,104,-547.6,168,-550.5,220.3]]:
            path[3][4:4] = [-549.7,206.2]
            break


# City record 613461 and the open court / terrace edges visible in the aerial.
VILLAS_NUECES_OUTLINE = [
    (-380.7,23.1),(-385.7,22.6),(-385.6,21.7),(-403.1,20.2),(-417.5,20.2),
    (-418,26),(-419,25.9),(-420.4,42.3),(-421.15,42.25),(-421.75,49.2),
    (-420.6,49.3),(-422.5,71.4),(-404.6,72.9),(-404.8,75.2),
    (-403.7,75.3),(-405.6,98.5),(-387.3,100.1),
]
VILLAS_NUECES_UPPER = [
    (-381.3,23.0),(-403.3,20.9),(-417.2,20.5),(-419.6,69.9),
    (-404.9,71.2),(-405.9,92.9),(-387.9,94.4),
]
VILLAS_NUECES_COURT = [
    (-411.4,42.8),(-407.1,43),(-406.9,40.2),(-403.1,40.5),
    (-404,52.2),(-407.8,51.9),(-407.6,49.7),(-411.8,49.3),
]
VILLAS_NUECES_SIDEWALK = [-415.5,-48.7,-418.4,-8,-421.4,24.2,-424.4,47.5,
                         -426.45,71.9,-427.4,98.5]


def correct_villas_on_nueces(records):
    row = next(row for row in records if row[:2] == ["b", "Villas on Nueces"])
    base = orient(Polygon(VILLAS_NUECES_OUTLINE), sign=1)
    middle = orient(Polygon(VILLAS_NUECES_OUTLINE, [VILLAS_NUECES_COURT]), sign=1)
    upper = orient(Polygon(VILLAS_NUECES_UPPER, [VILLAS_NUECES_COURT]).intersection(middle), sign=1)

    def rings(poly):
        return [survey.flat(r.coords[:-1]) for r in (poly.exterior,*poly.interiors)]

    row[5], row[7] = 43.5, rings(base)
    row[8] = [
        [43.5,56.3,[rings(middle)]],
        [56.3,63.25,[rings(upper)]],
        [63.25,66.55,[[survey.flat([(-405.6,67.3),(-401.7,67.7),(-402.4,74.8),(-406.2,74.4)])]]],
    ]
    row[11] = "austin-2025-ortho"
    row.extend([None] * (15-len(row)))
    row[14] = [-424.4,47.5]
    sidewalk = ["r", "f", 2.6, VILLAS_NUECES_SIDEWALK, ""]
    if sidewalk not in records:
        records.append(sidewalk)


def separate_pearl_and_west_22nd(records):
    # The city survey and 2025 demolition-only plan show separate buildings
    # at 2200 Pearl and 904 W 22nd, with a narrow gap between the walls.
    block, = [row for row in records if row[:2] == ["b", "Block on Pearl South"]]
    pearl_outline = [
        (-690.29,35.30), (-692.57,35.13), (-692.47,33.80), (-710.56,32.42),
        (-710.58,32.70), (-716.69,32.24), (-716.76,33.15), (-722.81,32.68),
        (-723.76,45.12), (-719.71,45.43), (-719.78,46.28), (-715.32,46.62),
        (-715.22,45.36), (-711.66,45.63), (-711.47,43.16), (-709.17,43.33),
        (-709.95,53.61), (-714.70,53.25), (-714.53,50.93), (-722.22,50.34),
        (-722.85,58.58), (-725.08,58.41), (-726.12,72.10), (-717.81,72.74),
        (-717.73,71.74), (-707.58,72.51), (-707.64,73.25), (-701.09,73.75),
        (-701.04,73.15), (-693.22,73.75),
    ]
    block[7] = [survey.flat(orient(Polygon(pearl_outline)).exterior.coords[:-1])]
    block[11] = "austin-city-footprint"

    duplex_outline = [
        (-739.31,43.25), (-740.91,61.59), (-740.73,62.83), (-733.31,63.47),
        (-733.25,62.73), (-726.49,63.32), (-724.81,44.09), (-732.35,43.43),
        (-732.38,43.85),
    ]
    duplex = ["b", "904 West 22nd Street", "", 38.2, 40.0, 49.1, "u",
              [survey.flat(orient(Polygon(duplex_outline)).exterior.coords[:-1])],
              [], [], "#899084", "austin-city-footprint", None, "#625f5d", [-733.6,64.6]]
    prior = next((i for i,row in enumerate(records) if row[:2] == duplex[:2]), None)
    if prior is None:
        records.append(duplex)
    else:
        records[prior] = duplex

    for name, center, wall, roof, entry in [
        ("906 West 22nd Street", (-752.8,54.9), "#e4dfd0", "#55545a", [-752.1,65.2]),
        ("906 West 22nd Rear Building", (-748.5,34.6), "#ada49a", "#5f5d5c", None),
        ("908 West 22nd Rear Building", (-759.8,33.1), "#9e9a8d", "#65605d", None),
    ]:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13], building[14] = wall, roof, entry
    # Interpolate the junctions on the surveyed north sidewalk.
    junctions = [(-733.6,72.8), (-752.1,71.27)]
    for row in records:
        if row[:3] != ["r", "f", 2.6]:
            continue
        nodes = list(zip(row[3][::2],row[3][1::2]))
        if (-743.6,72) not in nodes or (-798.2,67.5) not in nodes:
            continue
        i = nodes.index((-743.6,72))
        if junctions[0] not in nodes:
            row[3][2*i:2*i] = junctions[0]
        if junctions[1] not in nodes:
            i = list(zip(row[3][::2],row[3][1::2])).index((-743.6,72))
            row[3][2*i+2:2*i+2] = junctions[1]
        break
    else:
        raise ValueError("Missing north sidewalk at West 22nd and Pearl")
    for node, entry in zip(junctions, [duplex[14], [-752.1,65.2]]):
        spur = ["r", "f", 1.5, list(node)+entry, ""]
        if spur not in records:
            records.append(spur)


def rebuild_west_22nd_apartments(records):
    # City footprints 698877 and 548348 share a jagged survey seam.
    # The January 2025 aerial shows distinct rooflines at 915 and 911.
    ruth = [
        (-806.53,83.44), (-814.76,82.80), (-814.72,82.30), (-822.72,81.68),
        (-822.75,82.01), (-827.23,81.66), (-828.75,101.11), (-824.51,101.44),
        (-824.39,99.90), (-820.60,100.20), (-820.73,101.84), (-817.13,102.12),
        (-817.56,107.70), (-808.54,108.40), (-807.01,108.46), (-805.26,86.13),
        (-806.73,86.01),
    ]
    avon = [
        (-795.02,83.79), (-806.53,83.44), (-806.73,86.01), (-805.26,86.13),
        (-807.01,108.46), (-808.54,108.40), (-808.80,111.65), (-787.87,113.30),
        (-787.53,108.97), (-788.75,108.87), (-790.24,106.66), (-790.06,104.39),
        (-787.89,102.42), (-787.05,102.48), (-786.73,98.38), (-787.85,98.29),
        (-789.54,96.03), (-789.27,92.57), (-787.12,90.82), (-786.18,90.89),
        (-785.68,84.53),
    ]
    for i, building in enumerate(records):
        if building[0] != "b":
            continue
        if building[1] in {"Ruth Schulze Co-op", "Avon at 22nd"}:
            continue
        shape = survey.building_polygon(building)
        if shape.covers(Point(-817,94)) and shape.covers(Point(-797,98)):
            del records[i]
            break

    sites = [
        ("Ruth Schulze Co-op", ruth, 53.7, "#adb49b", "#dddcd0", [-817,81.8]),
        ("Avon at 22nd", avon, 53.6, "#878c8c", "#d8d7ce", [-794,83.38]),
    ]
    for name, outline, top, wall, roof, entry in sites:
        if any(row[:2] == ["b",name] for row in records):
            continue
        records.append(["b", name, "", 35.5, 37.6, top, "l",
                        [survey.flat(orient(Polygon(outline)).exterior.coords[:-1])],
                        [], [], wall, "austin-city-footprint", None, roof, entry])

    for name, center, wall, roof, entry in [
        ("Savannah Condominiums", (-809.5,2.1), "#a1ad94", "#66625e", [-820.8,1.1]),
        ("Landmark Square Condominiums", (-597.0,55), "#ded6c5", "#985243", [-607.8,72.3]),
    ]:
        row, = [r for r in records if r[0] == "b" and survey.building_polygon(r).covers(Point(center))]
        row[1] = name
        row[8:10] = [[], []]
        row.extend([None]*(15-len(row)))
        row[10], row[13], row[14] = wall, roof, entry

    sidewalk_junctions = [
        ((-829.2,79.9), (-693.4,91.6), [(-817,80.95), (-794,82.93)]),
        ((-824.9,14.9), (-822.5,-21.2), [(-823.98,1.1)]),
        ((-606.2,83.7), (-677.4,77.5), [(-607.8,83.56)]),
    ]
    for a,b,points in sidewalk_junctions:
        for path in records:
            if path[:3] != ["r","f",2.6]:
                continue
            nodes=list(zip(path[3][::2],path[3][1::2]))
            if a not in nodes or b not in nodes:
                continue
            if all(point in nodes for point in points):
                break
            i,j=nodes.index(a),nodes.index(b)
            if j != i+1:
                raise ValueError(f"Unexpected west 22nd sidewalk at {a}")
            path[3][2*j:2*j] = [v for point in points for v in point]
            break
        else:
            raise ValueError(f"Missing sidewalk near {a}")
    for points, entries in zip((j[2] for j in sidewalk_junctions),
                               ([sites[0][5],sites[1][5]], [[-820.8,1.1]], [[-607.8,72.3]])):
        for node,entry in zip(points,entries):
            path=["r","f",1.55,list(node)+entry,""]
            if path not in records:
                records.append(path)


def connect_west_22nd_houses(records):
    houses = [
        ("Austin Folk House", (-415.1, 85.8), (-410.8, 100.0), "#806651",
         [-425.2, 98.7], [-385.4, 102.2]),
        ("Kenney–Lomax House", (-511.4, 120.6), (-510.6, 106.2), "#525054",
         [-525.2, 105.2], [-483.5, 108.1]),
        ("Burt House", (-513.4, 73.5), (-514.1, 91.2), "#5b5c60",
         [-482.3, 93.9], [-524.1, 90.4]),
    ]
    for name, center, entry, roof, a, b in houses:
        row, = [row for row in records if row[:3] in (["b", name, ""], ["b", "", ""])
                and survey.building_polygon(row).covers(Point(*center))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[13:15] = [roof, list(entry)]
        # Split the surveyed sidewalk in place so routing ends at the front approach.
        for path in records:
            if path[:2] != ["r", "f"]:
                continue
            points = path[3]
            for i in range(0, len(points)-2, 2):
                if points[i:i+4] == a+b:
                    points[i+2:i+2] = entry
                    break


def connect_white_springfield_house(records):
    name = "White–Springfield House"
    center = Point(-570.9, 118.2)
    row, = [row for row in records if row[:3] in (["b", name, ""], ["b", "", ""])
            and survey.building_polygon(row).covers(center)]
    row[1] = name
    row[10] = "#c0a780"
    row.extend([None] * (15-len(row)))
    junction = [-543.4, 119.9]
    entry = [-558.8, 120.0]
    row[13:15] = ["#9b4836", entry]
    for path in records:
        if path[:2] == ["r", "f"] and path[3][:4] == [-542.0, 104.0, -547.6, 168.0]:
            path[3][2:2] = junction
            break
    approach = ["r", "f", 1.65, junction + entry, ""]
    if approach not in records:
        records.append(approach)


def connect_historic_verandas(records):
    graham_junction = [-562.4, -567.0]
    houses = [
        ("Kuehne–Moore House", (-490.7, -100.3), "#81858b",
         [-510.7, -70.2, -508.2, -100.4], [-502.4, -100.5]),
        ("Beriah–Graham House", (-545.9, -567.1), "#5e5f62",
         graham_junction, [-556.4, -566.4]),
    ]
    for name, center, roof, approach, entry in houses:
        row, = [row for row in records if row[:3] in (["b", name, ""], ["b", "", ""])
                and survey.building_polygon(row).covers(Point(*center))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[13:15] = [roof, entry]
        link = ["r", "f", 1.7, approach + entry, ""]
        if link not in records:
            records.append(link)
    for path in records:
        if path[:2] == ["r", "f"] and path[3][-4:] == [-553.5, -674.8, -563.0, -560.7]:
            path[3][-2:-2] = graham_junction
            break
    # Join the surveyed Salado sidewalk stub to its existing street junction.
    salado_link = ["r", "f", 1.5, [-569.8, -559.2, -569.6, -561.5], ""]
    if salado_link not in records:
        records.append(salado_link)


def connect_west_26th_apartments(records):
    texan = next(row for row in records if row[:2] == ["b", "Texan26"])
    # The upper building wraps around a north-facing court.
    wings = orient(Polygon([
        (-871.1, -525.9), (-851.18, -524.75), (-852.55, -493.12),
        (-842.05, -492.39), (-840.42, -521.12), (-837.59, -520.92),
        (-837.5, -523.3), (-825.7, -522.6), (-827.9, -484.6),
        (-866.9, -486.9), (-873.3, -490.3),
    ]), sign=1)
    texan[5] = 43.45
    texan[8] = [[43.45, 60.5, [[survey.flat(wings.exterior.coords[:-1])]]]]
    stops = [
        (texan, [-873.9, -530.0], [-797.4, -523.8], [-835.3, -526.9]),
        (next(row for row in records if row[:2] == ["b", "Villas on 26th"]),
         [-629.1, -525.6], [-578.3, -521.6], [-596.35, -523.0]),
    ]
    for row, a, c, entry in stops:
        row.extend([None] * (15-len(row)))
        row[14] = entry
        for path in records:
            if path[:2] != ["r", "f"]:
                continue
            xy = path[3]
            for i in range(0, len(xy)-2, 2):
                if xy[i:i+4] == a+c:
                    xy[i+2:i+2] = entry
                    break


def connect_pearl_and_presbyterian(records):
    pearl = next(row for row in records if row[:2] == ["b", "21 Pearl West Campus"])
    # Austin footprint 713826 follows the west wing's narrow return around the drive.
    west = orient(Polygon([
        (-797.1, 149.4), (-800.2, 189.6), (-784.3, 190.7), (-783.9, 185.4),
        (-782.9, 173.4), (-785.8, 173.2), (-786.1, 176.5), (-791.0, 176.1),
        (-789.6, 158.0), (-791.4, 157.9), (-790.7, 149.9),
    ]), sign=1)
    existing = survey.building_polygon(pearl)
    if west.difference(existing).area > 1:
        shell = orient(existing.union(west).simplify(.07, preserve_topology=True), sign=1)
        pearl[7] = [survey.flat(r.coords[:-1]) for r in (shell.exterior, *shell.interiors)]
    main_tier = pearl[8][0][2][0][0]
    clean_tier = orient(Polygon(zip(main_tier[::2], main_tier[1::2])).simplify(.07), sign=1)
    pearl[8] = [
        [50.1, 56.55, [[survey.flat(clean_tier.exterior.coords[:-1])]]],
        [50.1, 53.8, [[survey.flat(west.exterior.coords[:-1])]]],
    ]
    places = [
        (pearl, [-772.1, 147.5],
         [-697.7, 154.7, -711.8, 152.6, -746.2, 149.4, -772.1, 147.5]),
        (next(row for row in records if row[:2] == ["b", "University Presbyterian Church"]),
         [-321.65, 104.55], [-331.1, 107.2, -327.7, 104.05, -321.65, 104.55]),
    ]
    for row, entrance, approach in places:
        row.extend([None] * (15-len(row)))
        row[14] = entrance
        path = ["r", "f", 2.0, approach, ""]
        if path not in records:
            records.append(path)


def connect_guadalupe_fuel_store(records):
    center = Point(-232.9, -513.9)
    store, = [row for row in records if row[:2] == ["b", "7-Eleven"]
              and survey.building_polygon(row).covers(center)]
    # City footprint 655200, separate from the open canopy in footprint 571275.
    store[7] = [[-225.39, -522.45, -226.83, -504.24, -240.37, -505.31, -238.93, -523.53]]
    store.extend([None] * (15-len(store)))
    entry = [-224.65, -513.15]
    store[14] = entry
    sidewalk = ["r", "f", 1.65, [-196.8, -499.1, -210.4, -499.9, -215.0, -501.1,
                                  -219.5, -508.8] + entry, ""]
    if sidewalk not in records:
        records.append(sidewalk)


def correct_mockingbird_saloon(records):
    center = Point(-205, -604)
    saloon, = [row for row in records if row[0] == "b"
               and survey.building_polygon(row).covers(center)]
    # Footprint 526874 includes the open patio canopy. The walkable canopy is
    # rendered separately so that only the enclosed building blocks movement.
    outline = [
        (-187.95, -609.87), (-209.49, -611.41), (-209.81, -606.89),
        (-213.33, -607.14), (-213.06, -610.96), (-223.81, -611.69),
        (-223.88, -609.89), (-220.3, -609.65), (-220.47, -606.7),
        (-213.51, -606.24), (-213.97, -599.7),
        (-210.63, -599.47), (-210.73, -598.04), (-188.9, -596.48),
    ]
    footprint = orient(Polygon(outline), sign=1)
    main_roof = footprint.intersection(Polygon([(-209.5, -613), (-185, -613), (-185, -594), (-210.7, -594)]))
    if not footprint.is_valid or not main_roof.is_valid or main_roof.geom_type != "Polygon":
        raise ValueError("Invalid Mockingbird Saloon footprint")
    saloon[1] = "Mockingbird Saloon"
    saloon[5] = 45.9
    saloon[7] = [survey.flat(footprint.exterior.coords[:-1])]
    saloon[8] = [[45.9, 47.6, [[survey.flat(orient(main_roof, sign=1).exterior.coords[:-1])]]]]
    saloon[10:14] = ["#8c7770", "austin-2023", None, "#c8c6bd"]
    saloon.extend([None] * (15-len(saloon)))
    entry = [-187.65, -599.75]
    saloon[14] = entry
    for path in records:
        if path[:3] == ["r", "f", 2.6] and [-186.6, -610.5, -188.6, -586.1] == path[3][4:8]:
            path[3][6:6] = entry
            break


def correct_taos_coop(records):
    center = Point(-200, -620)
    taos, = [row for row in records if row[0] == "b"
             and survey.building_polygon(row).covers(center)]
    # City footprint 610843, with upper setbacks from the July 2025 College
    # Houses floor plans and the roof levels reconciled to the lidar survey.
    footprint = orient(Polygon([
        (-185.81, -613.06), (-183.36, -641.46), (-195.34, -642.47),
        (-195.49, -640.73), (-200.86, -641.2), (-200.79, -641.99),
        (-210.68, -642.85), (-210.76, -641.92), (-217.83, -642.53),
        (-220.12, -615.72), (-216.57, -615.48), (-216.67, -613.53),
        (-212.57, -613.2), (-212.46, -615.22),
    ]), sign=1)

    def site(u, v):
        # u runs north from the saloon wall. v runs east toward Guadalupe.
        return -220.12 + 34.31*v + 2.37*u, -615.72 + 2.66*v - 28.48*u

    def tier(low, high, outline):
        clipped = footprint.intersection(Polygon([site(u, v) for u, v in outline]))
        if not clipped.is_valid or clipped.geom_type != "Polygon":
            raise ValueError("Invalid Taos Co-op upper floor")
        return [low, high, [[survey.flat(orient(clipped, sign=1).exterior.coords[:-1])]]]

    second = [(-.03,-.03), (1.05,-.03), (1.05,1.03), (.732,1.03),
              (.732,.416), (.606,.416), (.606,.22), (.476,.22),
              (.476,1.03), (-.03,1.03)]
    fourth = [(-.03,-.03), (1.05,-.03), (1.05,.506), (.79,.506),
              (.79,.22), (.736,.22), (.736,.416), (.606,.416),
              (.606,.22), (.476,.22), (.476,1.03), (-.03,1.03)]
    fifth = [(-.03,-.03), (1.05,-.03), (1.05,.22), (.79,.22),
             (.79,.416), (.606,.416), (.606,.22), (.476,.22),
             (.476,1.03), (-.03,1.03)]
    taos[1] = "Taos Co-op"
    taos[5] = 46.15
    taos[7] = [survey.flat(footprint.exterior.coords[:-1])]
    taos[8] = [tier(46.15,52.45,second), tier(52.45,55.55,fourth), tier(55.55,58.8,fifth)]
    taos[10:14] = ["#c1b299", "austin-2023", None, "#807f79"]
    taos.extend([None] * (15-len(taos)))
    entry = [-183.85, -625.0]
    taos[14] = entry
    for path in records:
        if path[:3] == ["r", "f", 2.6] and path[3][2:6] == [-182.2, -641.7, -186.6, -610.5]:
            path[3][4:4] = entry
            break


def correct_small_alley_buildings(records):
    # City footprints 718713 and 333666. January 2025 imagery confirms
    # both buildings still occupy these sites.
    for point, outline in [
        ((-739, -99), [
            (-731.39, -95.94), (-731.00, -101.61), (-739.55, -102.19),
            (-739.67, -100.28), (-744.85, -100.63), (-745.18, -95.38),
            (-745.39, -95.19), (-735.13, -94.49), (-735.01, -96.19),
        ]),
        ((-1175, -20.6), [
            (-1171.53, -23.34), (-1178.05, -23.79), (-1178.46, -17.8),
            (-1171.94, -17.35),
        ]),
    ]:
        marker = Point(*point)
        footprint = orient(Polygon(outline), sign=1)
        if not footprint.is_valid or not footprint.covers(marker):
            raise ValueError("Invalid city outbuilding footprint")
        building, = [row for row in records if row[:3] == ["b", "", ""]
                     and survey.building_polygon(row).covers(marker)]
        building[7] = [survey.flat(footprint.exterior.coords[:-1])]
        building[11] = "austin-2023"
        if point == (-1175, -20.6):
            building[6] = "outbuilding"

    # Separate metal-roofed structure west of 333666. Present in the January
    # 2025 and 2023 city aerials without a corresponding planimetric polygon.
    outline = [(-1191.6, -25.0), (-1181.8, -24.5), (-1182.1, -18.5), (-1191.9, -19.0)]
    footprint = orient(Polygon(outline), sign=1)
    existing = [row for row in records if row[0] == "b"
                and survey.building_polygon(row).covers(footprint.centroid)]
    if existing:
        if len(existing) != 1 or existing[0][6] != "metal-outbuilding":
            raise ValueError("Unexpected building on the metal-roofed alley structure")
    else:
        lo, grade = site_grade(records, outline)
        roof = round(grade + 3.05, 1)
        records.append(["b", "", "", lo, grade, roof, "metal-outbuilding",
                        [survey.flat(footprint.exterior.coords[:-1])], [], [],
                        "#b2aba0", "austin-2025-ortho", None, "#858687"])


def correct_guadalupe_in_n_out(records):
    burger, = [row for row in records if row[:2] == ["b", "In-N-Out Burger"]]
    # City footprint 462988 includes the roof over the drive-through. The
    # canopy is open below its fascia, so remove it from the collision shell.
    outline = [
        (-205.90,-689.12), (-225.82,-690.96), (-227.49,-672.93),
        (-215.49,-671.82), (-211.18,-671.64), (-207.54,-671.31),
    ]
    burger[6] = "ino-restaurant"
    burger[7] = [survey.flat(orient(Polygon(outline), sign=1).exterior.coords[:-1])]
    burger[10:14] = ["#e4e0d5", "austin-2023", None, "#c9c6c0"]
    burger.extend([None] * (15-len(burger)))
    entry = [-206.20, -677.2]
    burger[14] = entry
    sidewalk = ["r", "f", 2.0, [-189.1,-682.0, -195.9,-682.0, -201.5,-679.4] + entry, ""]
    if sidewalk not in records:
        records.append(sidewalk)


def detail_guadalupe_2712_to_2718(records):
    # The city survey already covers the three fixed buildings accurately.
    # Use the aerial for roof divisions and the west sidewalk for approaches.
    locations = [
        ("Halal Bros", (-216.8,-712.8), (-207.55,-711.15), (-200.5,-711.15), "#9fa2a0", "#53535a"),
        ("2714 Guadalupe", (-220.8,-731.8), (-212.15,-731.5), (-209.35,-731.5), "#424448", "#60605e"),
        ("2716 Guadalupe", (-228,-751.1), (-216.25,-749.55), (-215.1,-749.55), "#494847", "#72716f"),
    ]
    survey_rows = [row for row in records if row[0] == "b"]
    entries = []
    for name, center, entry, walk, wall, roof in locations:
        point = Point(*center)
        building, = [row for row in survey_rows if survey.building_polygon(row).covers(point)]
        building[1] = name
        building[6] = "guad-retail"
        building[10:14] = [wall, "austin-2023", None, roof]
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        entries.append((walk, entry))

    halal, hookah = (next(row for row in survey_rows if row[1] == name)
                     for name in ("Halal Bros", "2714 Guadalupe"))
    halal[5] = 45.72
    gable = survey.building_polygon(halal).intersection(Polygon([
        (-225.95,-719.10), (-208.70,-717.51), (-209.16,-712.2), (-226.27,-713.78),
    ]))
    if not gable.is_valid or gable.geom_type != "Polygon":
        raise ValueError("Invalid Halal Bros roof")
    halal[9] = [[46.04, 1.42, [survey.flat(orient(gable, sign=1).exterior.coords[:-1])],
                 [[[-223.6,-716.62,-210.43,-715.41,-210.44,-715.31,-223.61,-716.52]]]]]
    hookah[9] = [[49.22, 3.16, hookah[7],
        [[[-225.15,-732.72,-215.90,-731.68,-215.93,-731.55,-225.16,-732.59]]]]]
    upper = next(row for row in survey_rows if row[1] == "2716 Guadalupe")
    roof = survey.building_polygon(upper).intersection(Polygon([
        (-241.5,-765.5), (-222.7,-765.5), (-219.2,-747.6), (-241.5,-750.0),
    ]))
    if not roof.is_valid or roof.geom_type != "Polygon":
        raise ValueError("Invalid 2716 Guadalupe rooftop setback")
    upper[5] = 47.06
    upper[8] = [[47.06,49.3,[[survey.flat(orient(roof, sign=1).exterior.coords[:-1])]]]]
    for row in records:
        if row[:3] == ["r", "f", 2.6] and row[3][:6] == [-183.1,-655.2,-184.0,-665.6,-184.2,-668.0]:
            if row[3][-2:] == [-232.9,-785.8]:
                bend = list(zip(row[3][::2], row[3][1::2])).index((-193.1,-694.0))
                row[3][(bend + 1)*2:-2] = [v for walk, _ in entries for v in walk] + [-226.2,-768.9]
        if row[:3] == ["r", "f", 2.6] and row[3][:4] == [-189.1,-682.0,-193.1,-694.0]:
            if row[3][-4:] == [-193.1,-694.0,-232.9,-785.8]:
                row[3] = row[3][:-2]
    for walk, entry in entries:
        if walk == entry:
            continue
        path = ["r", "f", 1.65, [*walk, *entry], ""]
        if path not in records:
            records.append(path)
    court_path = ["r", "f", 1.75, [-226.2,-768.9, -228.2,-769.95], ""]
    if court_path not in records:
        records.append(court_path)
    places = [
        ["po", -215.7,-748.6, "Mile High Mo's", "restaurant", ""],
        ["po", -228.2,-769.95, "28th Street Food Court", "restaurant", ""],
    ]
    for place in places:
        existing = next((row for row in records if row[0] == "po" and row[3] == place[3]), None)
        if existing:
            existing[1:3] = place[1:3]
        else:
            records.append(place)


def detail_dirty_martins(records):
    front, = [row for row in records if row[:2] == ["b", "Dirty Martin's"]]
    entry = [-274.55, -873.65]
    front[5:7] = [45.6, "guad-retail"]
    front[10:15] = ["#e1e0d7", "austin-2023", None, "#827876", entry]

    north = Point(-285.1, -891.6)
    addition, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(north)]
    addition[1] = "Dirty Martin's north wing"
    addition[6] = "guad-retail"
    addition[10] = "#deddd5"

    for row in records:
        if row[:3] == ["r", "f", 2.6] and row[3][:2] == [-253.6,-832.8] and row[3][-2:] == [-288.1,-909.3]:
            row[3][2:-2] = [-271.67,-873.65, -273.65,-882.7, -280.9,-898.6,
                            -284.45,-906.2, -285.95,-909.28]
    approach = ["r", "f", 1.55, [-271.67,-873.65,*entry], "", 0]
    if approach not in records:
        records.append(approach)
    apron = ["a", [-296.2,-900.4, -287.0,-900.1, -275.8,-875.2,
                  -266.7,-858.0, -271.9,-846.0, -302.1,-853.8]]
    if apron not in records:
        records.append(apron)


def detail_nueces_28th_corner(records):
    sites = [
        ("Zeta Tau Alpha", (-277.4,-753.5), (-305.2,-751.9), (-294.36,-748.1), "#eeece3"),
        ("600 West 28th Street", (-349.8,-824.5), (-321.12,-818.25), (-324.15,-820.8), "#ced0c9"),
    ]
    for name, anchor, sidewalk_point, entry, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        path = ["r", "f", 1.7, [*sidewalk_point,*entry], "", 0]
        if path not in records:
            records.append(path)
        if name == "600 West 28th Street":
            building[5:7] = [46.75, "guad-retail"]
    sidewalk_data = [
        ((-301,-788.4), (-311.3,-682), (-305.2,-751.9)),
        ((-320.9,-811), (-311.6,-949.7), (-321.12,-818.25)),
    ]
    for start, end, point in sidewalk_data:
        row = next(row for row in records if row[:3] == ["r", "f", 2.6]
                   and tuple(row[3][:2]) == start and tuple(row[3][-2:]) == end)
        nodes = list(zip(row[3][::2], row[3][1::2]))
        if point not in nodes:
            nodes.append(point)
        row[3] = [v for node in sorted(nodes, key=lambda p: p[1], reverse=start[1]>end[1]) for v in node]


def detail_yugo_ruckus(records):
    sites = [
        ("Yugo Austin Rio", [(-465.69,-268.21),(-491.85,-270.44),(-496.70,-213.53),
                            (-469.81,-211.23),(-468.83,-222.83),(-469.55,-222.89)],
         (-497.6,-209.2), (-439.1,-204.1), (-481.8,-207.82), 63.4),
        ("Yugo Austin Nueces", [(-406.68,-380.42),(-402.21,-379.99),(-402.07,-381.50),
                               (-350.82,-376.61),(-348.99,-395.68),(-369.69,-397.67),
                               (-369.77,-396.85),(-404.78,-400.21)],
         (-348.1,-397.4), (-351.7,-350.6), (-348.87,-387.38), 63.1),
    ]
    for name, outline, start, end, entrance, roof in sites:
        building, = [row for row in records if row[:2] == ["b", name]]
        polygon = orient(Polygon(outline), sign=1)
        building[5] = roof
        building[7] = [survey.flat(polygon.exterior.coords[:-1])]
        building[11] = "austin-city-footprint"
        building.extend([None] * (15-len(building)))
        building[14] = list(entrance)
        for row in records:
            if row[:2] != ["r", "f"]:
                continue
            nodes = list(zip(row[3][::2], row[3][1::2]))
            for i, (a, b) in enumerate(zip(nodes, nodes[1:])):
                if (a, b) == (start, end):
                    row[3][2*i+2:2*i+2] = entrance
                    break
                if a == start and b == entrance and nodes[i+2:i+3] == [end]:
                    break
            else:
                continue
            break
        else:
            raise ValueError(f"Missing sidewalk beside {name}")


def detail_lower_west_campus_towers(records):
    # Mark Hart Architecture photographs and the 2025 aerial show an
    # east-facing recess over the podium. Preserve the surveyed outer walls.
    moon, = [row for row in records if row[:2] == ["b", "Moontower"]]
    podium = 53.2
    footprint = survey.building_polygon(moon)
    outline = Polygon([
        (-374.9,25.3),(-342.5,28),(-343.8,44.1),(-358.4,42.9),
        (-359.9,60.0),(-345.1,61.2),(-346.05,71.1),(-378.1,68.5),
    ]).intersection(footprint)
    assert outline.geom_type == "Polygon" and outline.is_valid
    roof = moon[8][-1][1] if moon[8] else moon[5]
    moon[5] = podium
    moon[8] = [[podium, roof, [[survey.flat(orient(outline).exterior.coords[:-1])]]]]


def connect_tower_entrances(records):
    sites = [
        ("Skyloft Austin", (-375.7,-45), (-415.5,-48.7), (-408.5,-48.05)),
        ("Torre Student Living", (-462.8,336.4), (-454.7,244.1), (-455.38,251.85)),
        ("Villas on Rio", (-535,222), (-527.7,105), (-530.61,151.6)),
        ("Rise at West Campus", (-438.6,58.2), (-435.2,12.9), (-437.51,43.65)),
        ("Moontower", (-337.2,25.7), (-341.5,77.4), (-340.12,60.8)),
        ("Inspire on 22nd", (-442.2,97.3), (-438.6,58.2), (-441.30,87.5)),
        ("21 Rio", (-535,222), (-530.61,151.6), (-533.94,205.0)),
    ]
    for name, start, end, entry in sites:
        building, = [row for row in records if row[:2] == ["b", name]]
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        for row in records:
            if row[:2] != ["r","f"]:
                continue
            nodes = list(zip(row[3][::2], row[3][1::2]))
            if start not in nodes or end not in nodes:
                continue
            i = nodes.index(start)
            j = nodes.index(end)
            if abs(i-j) == 1:
                row[3][2*max(i,j):2*max(i,j)] = entry
                break
            if entry in nodes[min(i,j)+1:max(i,j)]:
                break
        else:
            raise ValueError(f"Missing sidewalk beside {name}")


def connect_west_campus_civic_buildings(records):
    # Approach from Longview, San Antonio, and the MLK sidewalk respectively.
    sites = [
        ("Texas Finance Commission", [-1077.7, -566.9, -1057.0, -558.5,
                                      -1047.4, -569.0, -1033.1, -574.5]),
        ("Texas Hillel Foundation", [-341.5, 238.1, -339.8, 225.0,
                                      -338.0, 216.0, -337.1, 215.9]),
        ("KXAN Building (CW)", [-790.4, 297.1, -786.3, 293.5,
                                -781.0, 291.25, -775.4, 290.1]),
    ]
    for name, points in sites:
        building, = [row for row in records if row[:2] == ["b", name]]
        building.extend([None] * (15-len(building)))
        building[14] = points[-2:]
        approach = ["r", "f", 1.7, points, ""]
        if approach not in records:
            records.append(approach)


def detail_longview_and_cliff(records):
    sites = [
        ("2200 Longview Street", (-1146.0, 30.0), [-1145.3, 38.55], "west22-walk"),
        ("2202 Longview Street", (-1142.0, 11.0), [-1136.1, 12.7], "longview-south"),
        ("2306 Longview Street", (-1110.0, -137.0), [-1099.0, -136.8], "longview-north"),
        ("2308 Longview Street", (-1090.0, -155.3), [-1082.4, -156.9], "longview-north"),
        ("2311 Longview Street", (-1046.0, -163.0), [-1055.8, -162.5], "longview-road"),
        ("Patterson House", (-1211.0, 105.0), [-1203.2, 108.4], "cliff"),
        ("1911 Cliff Street", (-1143.0, 105.0), [-1148.0, 93.5], "cliff"),
        ("Cranfill House", (-1178.0, 155.0), [-1185.2, 145.8], "cliff"),
    ]
    for name, point, entry, _ in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(point))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = entry

    # Cliff Street follows the paved bend visible in the city's 2025 aerial.
    cross = [-1197.9, 40.99]
    road = ["r", "r", 7, cross + [-1196.7, 62, -1196.2, 92.8, -1195.2, 111,
            -1197.1, 125.7, -1195.7, 131, -1191.6, 135.6, -1188.6, 139.5], "Cliff Street"]
    for way in (
        road,
        ["r", "f", 1.75, [-1196.2, 92.8, -1184, 93.5, -1162, 92.5, -1148, 93.5], ""],
        ["r", "f", 1.55, [-1195.2, 111, -1203.2, 108.4], ""],
        ["r", "f", 1.65, [-1188.6, 139.5, -1185.2, 145.8], ""],
    ):
        if way not in records:
            records.append(way)

    west22, = [r for r in records if r[:3] == ["r", "r", 8] and r[4] == "West 22nd Street"
               and r[3][:2] == [-1158.1, 44.6] and r[3][-2:] == [-1252.7, 36.0]]
    if west22[3][2:4] != cross:
        west22[3][2:2] = cross

    edges = {
        "west22-walk": (["r", "f", 2.6], "", [-1137.6, 38.0], [-1214.5, 30.9]),
        "longview-south": (["r", "f", 2.6], "", [-1130.2, -52.5], [-1135.3, 38.2]),
        "longview-north": (["r", "f", 2.6], "", [-1126.1, -64.2], [-1069.2, -244.3]),
        "longview-road": (["r", "r", 8], "Longview Street", [-1121.9, -56.6], [-1061.4, -249.7]),
    }
    for _, _, entry, key in sites[:5]:
        match, label, first, last = edges[key]
        row, = [r for r in records if r[:3] == match and r[4] == label
                and r[3][:2] == first and r[3][-2:] == last]
        coords = row[3]
        points = list(zip(coords[::2], coords[1::2]))
        nearest_dist = float("inf")
        for i, ((ax, az), (bx, bz)) in enumerate(zip(points, points[1:])):
            dx, dz = bx-ax, bz-az
            if not (dx or dz):
                continue
            f = max(0, min(1, ((entry[0]-ax)*dx+(entry[1]-az)*dz)/(dx*dx+dz*dz)))
            candidate = [round(ax+f*dx, 2), round(az+f*dz, 2)]
            dist = Point(candidate).distance(Point(entry))
            if dist < nearest_dist:
                nearest_dist, index, junction = dist, i, candidate
        # Reuse the already inserted point when regenerating the map.
        existing = next((p for p in points if Point(p).distance(Point(junction)) < .03), None)
        if existing is None:
            coords[2*index+2:2*index+2] = junction
        else:
            junction = list(existing)
        path = ["r", "f", 1.55, junction + entry, ""]
        if path not in records:
            records.append(path)


def detail_san_gabriel_south(records):
    sites = [
        ("1906 San Gabriel Street", (-871.0, 205.0), [-862.9, 205.3], "south-west"),
        ("1907 San Gabriel Street", (-813.0, 217.0), [-833.5, 212.5], "south-east"),
        ("1908 San Gabriel Street", (-875.0, 190.3), [-859.8, 192.0], "south-west"),
        ("1909 San Gabriel Street", (-822.0, 196.0), [-828.4, 195.9], "south-east"),
        ("2101 San Gabriel Street", (-808.0, 119.0), [-814.8, 130.7], "west-21st"),
        ("Envoy Apartments West Campus", (-866.0, 103.1), [-852.8, 103.3], "south-west"),
        ("2200 San Gabriel Street", (-851.0, 37.0), [-858.2, 53.2], "north-west"),
        ("2200 San Gabriel West Building", (-867.2, 36.0), [-863.0, 53.1], "north-west"),
        ("Hurt House", (-851.0, -30.0), [-841.0, -30.9], "north-west"),
    ]
    alignments = {
        "south-west": (["r", "f", 2.6], "", [-860.7, 276.4], [-844.5, 76.0], 1),
        "south-east": (["r", "f", 2.6], "", [-846.8, 279.5], [-836.9, 164.5], 1),
        "north-west": (["r", "f", 2.6], "", [-827.5, -116.9], [-843.5, 66.0], 1),
        "west-21st": (["r", "r", 8], "West 21st Street", [-788.0, 142.6], [-842.0, 137.8], 0),
    }
    segments = {}
    for key, (match, label, first, last, axis) in alignments.items():
        record, = [r for r in records if r[:3] == match and r[4] == label
                   and r[3][:2] == first and r[3][-2:] == last]
        segments[key] = (record[3], axis)
    for name, center, entry, street in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = entry
        coords, axis = segments[street]
        vertices = list(zip(coords[::2], coords[1::2]))
        for i, (a, b) in enumerate(zip(vertices, vertices[1:])):
            if min(a[axis], b[axis]) <= entry[axis] <= max(a[axis], b[axis]):
                frac = (entry[axis]-a[axis])/(b[axis]-a[axis])
                junction = [round(u+frac*(v-u), 2) for u,v in zip(a,b)]
                if tuple(junction) not in vertices:
                    coords[2*i+2:2*i+2] = junction
                break
        else:
            raise ValueError(f"No pedestrian approach for {name}")
        approaches = [entry]
        if name.startswith("2200 San Gabriel"):
            common = [-846.5, 54.6]
            approaches.insert(0, common)
        path = ["r", "f", 1.6, junction + [v for pt in approaches for v in pt], ""]
        if path not in records:
            records.append(path)


def detail_graham_place(records):
    # Named surveyed buildings on both sides of the block between Pearl and Rio Grande.
    sites = [
        ("705 Graham Place", (-550.1, -420.9), [-548.3, -429.3]),
        ("707 Graham Place", (-563.7, -421.0), [-562.3, -430.5]),
        ("709 Graham Place", (-576.8, -418.9), [-577.5, -428.9]),
        ("711 Graham Place", (-590.4, -422.1), [-589.3, -430.5]),
        ("713 Graham Place", (-611.2, -423.0), [-609.2, -431.0]),
        ("715 Graham Place", (-632.5, -423.0), [-631.5, -433.0]),
        ("Graham Place Condominiums", (-590.0, -462.0), [-582.7, -452.5]),
        ("Sabinal Condominiums", (-619.0, -464.0), [-619.0, -450.7]),
    ]
    for name, center, entry in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = entry

    street, = [r for r in records if r[:3] == ["r", "r", 8] and r[4] == "Graham Place"
               and r[3][:2] == [-487.8, -429.2] and r[3][-2:] == [-639.2, -440.8]]
    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and r[3][:2] == [-632.1, -443.9] and r[3][-2:] == [-495.4, -435.1]]
    for segment, frontages in ((street, sites[:6]), (sidewalk, sites[6:])):
        x0, z0 = segment[3][:2]
        x1, z1 = segment[3][-2:]
        junctions = []
        for _, _, entrance in frontages:
            x = entrance[0]
            z = round(z0 + (z1-z0)*(x-x0)/(x1-x0), 2)
            junctions.append((x, z))
            path = ["r", "f", 1.6, [x, z, *entrance], ""]
            if path not in records:
                records.append(path)
        vertices = set(zip(segment[3][::2], segment[3][1::2]))
        if not all(p in vertices for p in junctions):
            assert len(segment[3]) == 4
            segment[3][2:2] = [value for point in sorted(junctions, reverse=x1<x0)
                              for value in point]


def detail_icc_cooperatives(records):
    # Existing sidewalk edges connect these frontages to the campus walking graph.
    sites = [
        ("House of Audre Lorde", (-394, -118), [-404.9, -116.3],
         [-404.0, -186.2], [-415.2, -62.4], [-407.5, -148.0], [-410.5, -114.5]),
        ("Helios Co-op", (-430.0, 298.4), [-436.6, 297.9],
         [-451.7, 404.8], [-438.9, 245.4], [-449.0, 369.6], [-438.9, 245.4]),
        ("Eden Co-op", (-572.0, 242.0), [-563.8, 241.3],
         [-553.2, 232.5], [-561.3, 367.1], [-553.4, 234.9], [-555.7, 268.1]),
        ("New Guild Cooperative", (-394.6, -77.4), [-397.1, -64.3],
         [-415.2, -62.4], [-320.9, -178.8], [-415.2, -62.4], [-374.2, -58.5]),
    ]
    for name, center, entry, first, last, start, end in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = entry

        sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                     and r[3][:2] == first and r[3][-2:] == last]
        axis = max(range(2), key=lambda i: abs(end[i]-start[i]))
        fraction = (entry[axis]-start[axis])/(end[axis]-start[axis])
        junction = [round(a+fraction*(b-a), 2) for a,b in zip(start, end)]
        coords = sidewalk[3]
        vertices = list(zip(coords[::2], coords[1::2]))
        if tuple(junction) not in vertices:
            start_index = vertices.index(tuple(start))
            assert vertices[start_index+1] == tuple(end)
            offset = (start_index+1)*2
            coords[offset:offset] = junction
        path = ["r", "f", 1.6, junction + entry, ""]
        if path not in records:
            records.append(path)


def detail_rio_grande_at_26th(records):
    sites = [
        ("Tejas Club", (-513.0, -539.8), [-512.1, -531.65]),
        ("Littlefield House Apartments", (-505.2, -563.5), [-492.5, -562.8]),
        ("House of Commons Co-op", (-501.0, -596.0), [-489.8, -596.7]),
    ]
    for name, center, entry in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = entry

    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and r[3][:2] == [-465.9, -803.0] and r[3][-2:] == [-567.0, -520.7]]
    for start, end, junctions in (
        ((-471.7, -717.7), (-488.9, -514.9),
         [[-481.96, -596.7], [-484.84, -562.8]]),
        ((-489.9, -514.9), (-567.0, -520.7), [[-512.1, -516.57]]),
    ):
        vertices = list(zip(sidewalk[3][::2], sidewalk[3][1::2]))
        if all(tuple(junction) in vertices for junction in junctions):
            continue
        start_index = vertices.index(start)
        assert vertices[start_index+1] == end
        offset = (start_index+1)*2
        sidewalk[3][offset:offset] = [value for point in junctions for value in point]

    for (_, _, entry), junction in zip(sites, (
        [-512.1, -516.57], [-484.84, -562.8], [-481.96, -596.7],
    )):
        approach = ["r", "f", 1.65, junction + entry, ""]
        if approach not in records:
            records.append(approach)


def detail_hotel_ella(records):
    for name, center in (
        ("Hotel Ella Guest Wing", (-606.0, 302.0)),
        ("Hotel Ella Ballroom", (-571.0, 319.0)),
    ):
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name

    house, = [r for r in records if r[:2] == ["b", "Goodall Wooten House"]]
    house.extend([None] * (15-len(house)))
    house[14] = [-590.4, 351.6]
    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and r[3][:2] == [-593.1, 359.8] and r[3][-2:] == [-564.4, 369.2]]
    junction = [-590.4, 360.68]
    if junction != sidewalk[3][2:4]:
        sidewalk[3][2:2] = junction
    path = ["r", "f", 1.65, junction + house[14], ""]
    if path not in records:
        records.append(path)


def detail_leon_and_west_26th(records):
    for name, center in (
        ("Stoneleigh Condominiums", (-904.2, -321.4)),
        ("West Ridge Condominiums", (-753.2, -562.5)),
        ("Alpha Delta Pi", (-505.0, -692.0)),
    ):
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        entry = {
            "Stoneleigh Condominiums": [-929.0, -320.0],
            "West Ridge Condominiums": [-752.2, -540.1],
        }.get(name)
        if entry:
            building.extend([None] * (15-len(building)))
            building[14] = entry

    # The covered entrance is on the Leon side, west of the rear drive.
    leon, = [r for r in records if r[:3] == ["r", "r", 8] and r[4] == "Leon Street"
             and r[3][:2] == [-953.5, -289.2] and r[3][-2:] == [-945.7, -381.7]]
    junction = [-950.9, -320.0]
    if junction != leon[3][2:4]:
        leon[3][2:2] = junction
    approach = ["r", "f", 1.8, junction + [-941.7, -320.8, -929.0, -320.0], ""]
    if approach not in records:
        records.append(approach)

    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                  and r[3][:2] == [-780.0, -535.8] and r[3][-2:] == [-641.4, -526.8]]
    node = [-752.2, -534.05]
    if node != sidewalk[3][2:4]:
        sidewalk[3][2:2] = node
    path = ["r", "f", 1.55, node + [-752.2, -540.1], ""]
    if path not in records:
        records.append(path)


def detail_west_campus_offices(records):
    sites = [
        ("Park Terrace", (-1188.6, -367.2), "#605c59",
         [-1181.7, -391.1, -1175.9, -390.1, -1166.6, -388.5]),
        ("IC2 Institute", (-704.6, -965.6), "#767479",
         [-739.8, -974.3, -737.1, -963.2, -732.0, -955.0, -724.2, -955.8]),
    ]
    for name, center, roof, points in sites:
        building, = [r for r in records if r[0] == "b"
                     and survey.building_polygon(r).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[13], building[14] = roof, points[-2:]
        approach = ["r", "f", 1.65, points, ""]
        if approach not in records:
            records.append(approach)


def detail_south_campus_condos(records):
    # Court openings are drawn from the January 2025 orthophoto.
    sites = [
        ("Buena Vista Condominiums", (-385.0, 344.0),
         [(-388.2, 351.27), (-377.1, 352.08), (-377.4, 358.05), (-388.4, 357.23)],
         [-351.0, 350, -359.8, 349.6, -365.2, 349.7]),
        ("Hardin House", (-574.0, 16.0),
         [(-567.35, 17.26), (-553.24, 18.20), (-553.63, 25.03), (-567.76, 24.14)],
         [-532.9, 0.8, -537.3, 8.2, -540.24, 17.0]),
        ("Robbins Place Condominiums", (-988.0, 149.0), None,
         [-967.5, 171.7, -969.0, 162.4, -974.51, 157.08]),
        ("1904 Robbins Place", (-1004.0, 194.0), None,
         [-969.7, 188.1, -984.2, 194.4, -994.96, 194.9]),
    ]
    for name, sample, courtyard, approach in sites:
        target, = [row for row in records if row[0] == "b"
                   and survey.building_polygon(row).covers(Point(*sample))]
        target[1] = name
        target.extend([None] * (15-len(target)))
        target[14] = approach[-2:]
        if courtyard:
            outline = list(zip(target[7][0][::2], target[7][0][1::2]))
            polygon = orient(Polygon(outline, [courtyard]), sign=1)
            if not polygon.is_valid:
                raise ValueError(f"Invalid courtyard at {name}")
            target[7] = [survey.flat(ring.coords[:-1])
                         for ring in [polygon.exterior, *polygon.interiors]]
            target[9] = []
        path = ["r", "f", 1.52, approach, ""]
        if path not in records:
            records.append(path)


def connect_three_courtyard_properties(records):
    # The Overlook parking drive ends at a point midway along Poplar Street.
    for way in records:
        if way[:2] != ["r", "r"] or way[4] != "Poplar Street":
            continue
        pts = list(zip(way[3][::2], way[3][1::2]))
        for i, pair in enumerate(zip(pts, pts[1:])):
            if pair == ((-632.4, -580.5), (-713.9, -586.4)):
                pts.insert(i+1, (-686, -584.4))
                way[3] = survey.flat(pts)
                break

    sites = [
        ("College Houses Super Co-op", (-425, 332.6),
         [-449,369.6,-446.0,332.7,-442.3,332.7]),
        ("Vanderbilt Condominiums", (-799.3,41.5),
         [-798.2,67.5,-794.73,67.79,-794.9,60.0]),
        ("Overlook Condominiums", (-688.4,-629.3),
         [-686,-584.4,-684,-608.1,-684,-608.7]),
    ]
    for name, anchor, approach in sites:
        row, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(Point(*anchor))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[14] = approach[-2:]
        path = ["r", "f", 1.55, approach, ""]
        if path not in records:
            records.append(path)


def detail_salado_apartment_block(records):
    # Connect the three street-facing properties to the existing Salado sidewalk.
    # Little Salado's surveyed footprint sits farther back toward San Pedro.
    sidewalk = [-557, -781.9, -578.3, -521.6]
    x0, z0, x1, z1 = sidewalk
    sites = [
        ("Casa de Salado", (-614, -636), -639.2, [-575.2, -639.2]),
        ("Big Salado Apartments", (-586, -611), -611.3, [-570.9, -611.3]),
        ("Salado Place Condominiums", (-600, -572), -570.7, [-586.2, -570.7]),
        ("Little Salado Apartments", (-602, -593), None, [-614.1, -591.05]),
    ]
    points = [sidewalk[:2]]
    for name, sample, street_z, entry in sites:
        row, = [r for r in records if r[0] == "b"
                 and survey.building_polygon(r).covers(Point(*sample))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[14] = entry
        if street_z is None:
            approach = [-632.4, -580.5, -631.4, -592.4]
        else:
            curb = [round(x0+(x1-x0)*(street_z-z0)/(z1-z0), 2), street_z]
            points.append(curb)
            approach = curb
        path = ["r", "f", 1.56, approach+entry, ""]
        if path not in records:
            records.append(path)
    # The City's aerial shows a small tree in the open court.
    tree = ["t", -597.9, -645.1, 5.9, 3.1, 0]
    if tree not in records:
        records.append(tree)
    points.append(sidewalk[2:])
    for row in records:
        if row[:3] == ["r", "f", 2.6] and row[3] == sidewalk:
            row[3] = survey.flat(points)
            break


def connect_piazza_navona_and_tri_delta(records):
    sites = [
        ("Piazza Navona", (-607, -489),
         [-633.5, -510.3, -608.1, -508.55, -607.0, -505.0]),
        ("Delta Delta Delta", (-285, -627),
         [-313.2, -651.1, -285.0, -648.92, -285.0, -635.0]),
    ]
    for name, point, approach in sites:
        row, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(Point(*point))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[14] = approach[-2:]
        path = ["r", "f", 1.56, approach, ""]
        if path not in records:
            records.append(path)


def detail_ubc_and_park_place(records):
    sites = [
        ("University Baptist Church", (-274, 145),
         [-248.2, 145.1, -250.6, 145.1], "#baaa8b", "#876452"),
        ("University Baptist Education Building", (-309, 135),
         [-332.1, 120.8, -330.65, 132.4, -329.8, 143.9], "#ab896f", "#dbd8cb"),
        ("Park Place Apartments", (-920, -218),
         [-888.8, -228.3, -918.0, -230.3, -918.0, -227.0], "#9b6d5f", "#646769"),
    ]
    for name, sample, approach, wall, roof in sites:
        row, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(Point(*sample))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[10], row[13], row[14] = wall, roof, approach[-2:]
        row[9] = []
        outline = survey.building_polygon(row)
        if name == "University Baptist Church":
            row[5], row[8] = 44.8, []
        elif name == "University Baptist Education Building":
            wing = orient(outline.intersection(box(-332, 122, -289, 142.4)), sign=1)
            row[5] = 39.0
            row[8] = [[39.0, 44.6, [[survey.flat(wing.exterior.coords[:-1])]]]]
        else:
            row[8] = []
        path = ["r", "f", 1.55, approach, ""]
        if path not in records:
            records.append(path)


def detail_robbins_and_west_21st(records):
    # West 21st, the north porch off West 22nd, and Robbins Place.
    sites = [
        ("French House Co-op", (-645.6, 193.9),
         [-657.8, 212.3, -650.1, 212.4, -645.3, 205.9]),
        ("Twelve Oaks Condominiums", (-616.6, 182.6),
         [-609.7, 215.9, -619.4, 215.0, -619.4, 205.0]),
        ("1919 Robbins Place", (-931.5, 91.8),
         [-946.5, 69.2, -936.7, 70.1, -932.54, 74.0]),
        ("Boardwalk at Robbins, 1909", (-929.0, 170.9),
         [-957.4, 193.1, -955.0, 174.0, -947.5, 172.8]),
    ]
    for name, sample, approach in sites:
        building, = [row for row in records if row[0] == "b"
                      and survey.building_polygon(row).covers(Point(*sample))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = approach[-2:]
        path = ["r", "f", 1.56, approach, ""]
        if path not in records:
            records.append(path)


def detail_salado_frontages(records):
    addresses = {
        2607: (-548.93,-585.55), 2609: (-546.70,-600.95),
        2623: (-533.28,-715.75), 2704: (-579.77,-726.0),
        2708: (-569.1,-788.5),
        2800: (-580.10,-839.20), 2802: (-572.62,-855.50),
        2811: (-523.53,-929.65), 2813: (-521.03,-944.70),
        2815: (-519.39,-962.25), 2817: (-522.50,-984.80),
        2818: (-567.0,-984.1), 2819: (-520.53,-1002.50),
        2820: (-564.7,-999.5), 2822: (-564.80,-1016.65), 2823: (-516.0,-1056.6),
        2825: (-514.96,-1073.60), 2826: (-561.22,-1029.95),
        2827: (-512.58,-1086.30), 2828: (-561.45,-1058.65),
        2829: (-517.45,-1101.65), 2830: (-558.69,-1074.60),
        2832: (-559.61,-1088.15), 2834: (-554.08,-1103.35), 2836: (-558.4,-1118.8),
    }
    for address, anchor in addresses.items():
        row, = [row for row in records if row[0] == "b"
                and survey.building_polygon(row).covers(Point(anchor))]
        row[1] = f"{address} Salado Street"

    # Connect the discontinuous mapped ways along walkable curb and road edges.
    connectors = [
        ["r","f",1.6,[-549.2,-851.4,-547.9,-867.6,-539.9,-980.0],"",0],
        ["r","f",1.6,[-560.9,-861.0,-562.4,-841.5,-557.1,-832.8],"",0],
        ["r","f",1.6,[-553.8,-978.6,-546.8,-974.1,-539.9,-980.0],"",0],
        ["r","f",1.6,[-550.9,-827.9,-552.6,-817.3,-542.7,-808.9],"",0],
        ["r","f",1.6,[-559.0,-682.0,-553.43,-713.6,-550.67,-715.75],"",0],
    ]
    for path in connectors:
        if not any(way[:3] == path[:3] and way[3][:2] == path[3][:2]
                   and way[3][-2:] == path[3][-2:] for way in records):
            records.append(path)

    for way in records:
        if way[:2] != ["r","f"]:
            continue
        nodes = list(zip(way[3][::2], way[3][1::2]))
        for start, end, parity, stops in [
            ((-553.5,-674.8),(-562.4,-567.0),1,{2607:-585.55,2609:-600.95}),
            ((-542.7,-808.9),(-552.5,-694.4),1,{2623:-715.75}),
            ((-557.0,-781.9),(-565.1,-682.0),0,{2704:-726.0}),
            ((-560.9,-861.0),(-562.4,-841.5),0,{2800:-841.5}),
            ((-547.9,-867.6),(-539.9,-980.0),1,{2811:-929.65,2813:-944.70,2815:-962.25}),
            ((-551.8,-964.3),(-560.9,-861.0),0,{2802:-861.0}),
            ((-539.9,-980.0),(-535.3,-1034.7),1,{2817:-984.8,2819:-1002.50}),
            ((-548.7,-1035.8),(-553.8,-978.6),0,{2822:-1016.65,2826:-1029.95}),
            ((-534.4,-1046.1),(-527.4,-1136.7),1,{2825:-1073.6,2827:-1086.3,2829:-1101.65}),
            ((-540.0,-1143.4),(-547.7,-1047.2),0,{2828:-1058.65,2830:-1074.6,2832:-1088.15,2834:-1103.35}),
        ]:
            if start not in nodes or end not in nodes:
                continue
            i,j = nodes.index(start),nodes.index(end)
            if i > j:
                i,j = j,i
            additions = []
            for address,z in stops.items():
                if address % 2 != parity:
                    raise ValueError(f"Wrong sidewalk for {address} Salado Street")
                x = start[0]+(end[0]-start[0])*(z-start[1])/(end[1]-start[1])
                point = (round(x,2),z)
                if point not in nodes:
                    additions.append(point)
                home = next(row for row in records if row[:2] == ["b",f"{address} Salado Street"])
                home.extend([None] * (15-len(home)))
                home[14] = list(point)
            nodes[i+1:j] = sorted(nodes[i+1:j]+additions,key=lambda point:point[1],
                                  reverse=nodes[i][1]>nodes[j][1])
        way[3] = [coordinate for node in nodes for coordinate in node]


    for address, approach in [
        (2708, [-557,-781.9,-560.8,-780.3]),
        (2818, [-553.8,-978.6,-553.4,-983.90,-555.4,-984.75]),
        (2820, [-553.8,-978.6,-552.1,-998.65,-553.8,-998.65]),
        (2823, [-534.4,-1046.1,-533.58,-1056.7,-527.8,-1056.65]),
        (2836, [-543.21,-1103.35,-541.92,-1119.45,-547.8,-1118.25]),
    ]:
        home = next(row for row in records if row[:2] == ["b", f"{address} Salado Street"])
        home.extend([None] * (15-len(home)))
        if address == 2708:
            home[5] = min(home[5], round(home[4]+7.6, 1))
        home[14] = approach[-2:]
        path = ["r", "f", 1.50, approach, ""]
        if path not in records:
            records.append(path)

    carport, = [row for row in records if row[0] == "b"
                and survey.building_polygon(row).covers(Point(-573.5,-1123.2))]
    carport[1] = "2836 Salado Carport"


def add_icon_tower(records):
    # Base inside TCAD parcel 203500. Setbacks follow the City aerial and
    # Rhode Partners' completed-building photographs.
    base_ring = [(-381.9,98.3),(-346.6,101.3),(-344.3,75.7),(-379.7,72.7)]
    tower_ring = [(-381.1,95.9),(-351.8,98.4),(-349.9,76.3),(-379.1,73.8)]
    crown_ring = [(-379.1,93.4),(-356.7,95.2),(-353.6,91.8),(-352.8,80.2),
                  (-355.5,77.9),(-377.5,76.1),(-378.8,78.6)]
    base, grade = site_grade(records, base_ring)

    def ring(points):
        poly = orient(Polygon(points), sign=1)
        return survey.flat(poly.exterior.coords[:-1])

    podium, deck, crown = [round(grade+y,1) for y in (14.8,86.7,93.6)]
    arrival = [-342.5,89.9]
    building = ["b","Icon","",base,grade,podium,"l",[ring(base_ring)],
                [[podium,deck,[[ring(tower_ring)]]], [deck,crown,[[ring(crown_ring)]]]],
                [],"#e4e2da","austin-2025-ortho",None,"#c0bcb0",arrival]
    for i, row in enumerate(records):
        if row[0] == "b" and row[1] in ("Icon", "Intervarsity Christian Church"):
            records[i] = building
            break
    else:
        records.append(building)
    path = ["r","f",1.7,[-341.5,77.4,*arrival,-343.8,106.1],"",0]
    if path not in records:
        records.append(path)


def rebuild_west_22nd_survey_houses(records):
    # Keep the building footprints and attach the named street frontages to
    # the existing sidewalk on the correct side of each street.
    groups = [
        ((-942.6, 54.7), (-898.3, 58.6), [
            ("1008 West 22nd Street", (-918.7,39.6), "#5d5958", -918.7),
        ]),
        ((-958.5, 53.4), (-942.6, 54.7), [
            ("1012 West 22nd Street", (-948.4,36.9), "#5d5556", -948.4),
        ]),
        ((-1013.9, 48.8), (-989.7, 50.9), [
            ("1100 West 22nd Street", (-996.4,37.4), "#65676d", -996.4),
        ]),
        ((-1072.2, 43.3), (-1013.9, 48.8), [
            ("1102 West 22nd Street", (-1013.8,31.3), "#56524e", -1017.1),
        ]),
        ((-1061.8, 59.2), (-1014.1, 63.8), [
            ("1107 West 22nd Street", (-1042.0,68.9), "#615653", -1041.5),
        ]),
        ((-1016.6, -54.9), (-978.7, -51.9), [
            ("1100 West 22nd Half Street", (-985.7,-72.9), "#75634f", -986.7),
        ]),
        ((-1045.2, -57.3), (-1019, -54.2), [
            ("1106 West 22nd Half Street", (-1037.8,-69.7), "#655d54", -1037.8),
        ]),
        ((-1115.4, -50.2), (-977.9, -37.9), [
            ("1107 West 22nd Half Street", (-1040.9,-26.9), "#5b5653", -1041.1),
        ]),
        ((-1130.2, -51.5), (-1176.3, -55.0), [
            ("1201 West 22nd Half Street", (-1141.6,-35.1), "#828984", -1141.6),
            ("1203 West 22nd Half Street", (-1156.2,-35.7), "#646363", -1156.2),
        ]),
        ((-1128.4,-64.5), (-1178.6,-68.3), [
            ("1200 West 22nd Half Street", (-1130.2,-84.1), "#65656b", -1130.6),
            ("1202 West 22nd Half Street", (-1153,-84.0), "#626b74", -1153.0),
            ("1204 West 22nd Half Street", (-1166.5,-86.7), "#59606a", -1166.5),
        ]),
        ((-1178.6,-68.3), (-1223.1,-71.8), [
            ("1206 West 22nd Half Street", (-1184.9,-84.2), "#615e57", -1184.9),
        ]),
        ((-1176.3,-55.0), (-1225.1,-59.1), [
            ("1211 West 22nd Half Street", (-1214.5,-42.8), "#656764", -1214.5),
        ]),
        ((-1115.4,-50.2), (-1041.1,-43.55), [
            ("1115 West 22nd Half Street", (-1106.1,-28.6), "#464957", -1106.1),
            ("1113 West 22nd Half Street", (-1089.8,-30.8), "#494a50", -1090.0),
            ("1111 West 22nd Half Street", (-1074.1,-29.9), "#725951", -1074.1),
            ("1109 West 22nd Half Street", (-1058.0,-27.4), "#585855", -1058.0),
        ]),
        ((-1041.1,-43.55), (-977.9,-37.9), [
            ("1105 West 22nd Half Street", (-1023.7,-25.9), "#575d61", -1023.7),
            ("1101 West 22nd Half Street", (-990.0,-21.0), "#575857", -990.0),
        ]),
        ((-1115,-62.5), (-1045.2,-57.3), [
            ("1114 West 22nd Half Street", (-1090.4,-76.1), "#54524e", -1090.4),
        ]),
        ((-1019,-54.2), (-1016.6,-54.9), [
            ("1104 West 22nd Half Street", (-1018.6,-68.8), "#565759", -1018.6),
        ]),
        ((-789,-36.0), (-748,-31.8), [
            ("910 West 22nd Half Street", (-776.1,-50.3), "#5d595a", -776.1),
        ]),
    ]
    for start, end, sites in groups:
        ax, az = start
        bx, bz = end
        nodes = []
        for name, center, roof, x in sites:
            z = az + (bz - az) * (x - ax) / (bx - ax)
            node = (x, round(z, 2))
            nodes.append(node)
            row, = [row for row in records if row[0] == "b"
                    and survey.building_polygon(row).covers(Point(center))]
            row[1] = name
            row.extend([None] * (15-len(row)))
            row[13], row[14] = roof, list(node)
        for path in records:
            if path[:3] != ["r", "f", 2.6]:
                continue
            points = list(zip(path[3][::2], path[3][1::2]))
            if start not in points or end not in points:
                continue
            first, last = sorted((points.index(start), points.index(end)))
            if all(node in points[first+1:last] for node in nodes):
                break
            points[first+1:last] = sorted(set(points[first+1:last]+nodes),
                                          reverse=points[first][0] > points[last][0])
            path[3] = [coordinate for point in points for coordinate in point]
            break
        else:
            raise ValueError(f"Missing survey-house sidewalk at {start} to {end}")



    # The cottage is a separate City footprint with access from the rear alley.
    rear, = [row for row in records if row[0] == "b"
             and survey.building_polygon(row).covers(Point(-1093, -17))]
    rear[1] = "1113 West 22nd Half Street Cottage"
    rear.extend([None] * (15-len(rear)))
    rear[13], rear[14] = "#5a5555", [-1093.4, -3.37]
    lane, = [r for r in records if r[:3] == ["r", "r", 4.5]
             and r[3][:2] == [-913.6, 267.8] and r[3][-2:] == [-1253.1, -17.8]]
    points = list(zip(lane[3][::2], lane[3][1::2]))
    node = tuple(rear[14])
    if node not in points:
        points.insert(points.index((-981.9, 6.7))+1, node)
        lane[3] = [coordinate for point in points for coordinate in point]


def detail_david_and_west_22nd(records):
    david = {
        1900: (-1102.4,183.8), 1901: (-1046.3,206.2), 1902: (-1094.4,168),
        1904: (-1096.1,155.2), 1907: (-1052.1,159.6), 1909: (-1050.6,144.9),
        1910: (-1092,114), 1911: (-1044.7,128.8), 1912: (-1095.8,95.5),
        1916: (-1088.7,63.8),
    }
    west22 = {
        608: (-494.8,75.9), 704: (-580.6,66.2), 901: (-731.4,100.1),
        908: (-767.4,53.9), 909: (-772.9,97.7), 1004: (-885.4,43),
        1005: (-888.4,81.9), 1006: (-904.4,41.3), 1010: (-933,38.7),
        1104: (-1030.4,33.1), 1108: (-1062.1,21.4), 1114: (-1109.3,22.1),
        1202: (-1159,17.3), 1204: (-1176.6,18.6), 1210: (-1220.7,4.1),
    }
    david_west = {
        1900:(-1083.4,183.8),1902:(-1082.2,168),1904:(-1081.2,155.2),
        1910:(-1078.0,114),1912:(-1076.6,95.5),1916:(-1074.2,63.8),
    }
    david_east = {1901:(-1073.2,206.2),1907:(-1069.5,159.6),1909:(-1068.3,144.9),
                  1911:(-1067.0,128.8)}
    frontage_rows = [
        ("David Street", david, david_west | david_east),
        ("West 22nd Street", west22, {}),
    ]
    spans = [
        ((-514.1,91.2),(-482.3,93.9),(608,)),
        ((-606.2,83.7),(-540.5,89.1),(704,)),
        ((-829.2,79.9),(-693.4,91.6),(901,909)),
        ((-798.2,67.5),(-743.6,72),(908,)),
        ((-893,59),(-843.1,62.9),(1004,)),
        ((-898.1,73.9),(-844.7,78.5),(1005,)),
        ((-942.6,54.7),(-898.3,58.6),(1006,1010)),
        ((-1072.2,43.3),(-1013.9,48.8),(1104,1108)),
        ((-1124.9,39.3),(-1086,42),(1114,)),
        ((-1194.4,32.7),(-1155.4,35.7),(1202,1204)),
        ((-1214.5,30.9),(-1224,30.1),(1210,)),
    ]
    w22_stops = frontage_rows[1][2]
    paths = [
        [(-1079.1,207.5), *david_west.values(), (-1073.8,58.6)],
        [(-1079.1,207.5), *david_east.values(), (-1065.8,108.9)],
        # The mapped north sidewalk ends apart from the crossing near these houses.
        [(-1180.8,49.2),(-1180.0,36.3),(-1176.6,34.1)],
        [(-1155.4,35.7),(-1159,35.4),(-1176.6,34.1),(-1194.4,32.7),
         (-1214.5,30.9),(-1220.7,30.4)],
    ]
    for start,end,addresses in spans:
        for address in addresses:
            x = west22[address][0]
            z = start[1]+(end[1]-start[1])*(x-start[0])/(end[0]-start[0])
            w22_stops[address] = (x,round(z,1))
        paths.append([start,*sorted((w22_stops[address] for address in addresses),
                                    reverse=start[0]>end[0]),end])
    for street,addresses,stops in frontage_rows:
        for address,anchor in addresses.items():
            building, = [r for r in records if r[0]=="b" and survey.building_polygon(r).covers(Point(anchor))]
            building[1] = f"{address} {street}"
            building.extend([None]*(15-len(building)))
            building[14] = list(stops[address])
    for points in paths:
        way = ["r","f",1.7,survey.flat(points),"",0]
        if way not in records:
            records.append(way)


def detail_pedro_rio_and_west_29th(records):
    # January 2025 orthoimage: completed visible roof of the 2816 redevelopment.
    # Its southwest edge overlaps the 2019 outline slightly, as expected.
    new_roof = [(-639.6,-977.4),(-619.8,-978),(-614.5,-975.4),(-606.5,-975.4),
                (-606.1,-968.1),(-607.3,-962.4),(-613,-962.7),(-612.6,-967.7),
                (-620.6,-968.1),(-621,-967),(-639,-966.8),(-640.6,-970.3)]
    site_name = "2816 San Pedro Street"
    base, grade = site_grade(records,new_roof)
    polygon = orient(Polygon(new_roof), sign=1)
    new_building = ["b", site_name, "", base, grade, round(grade+7.9,1), "l",
                    [survey.flat(polygon.exterior.coords[:-1])], [], [], "#c9cbc8",
                    "austin-2025-ortho", None, "#9c9d98"]
    for index, row in enumerate(records):
        if row[:2] == ["b", site_name]:
            records[index] = new_building
            break
    else:
        records.append(new_building)

    # The 2025 aerial places the replacement Pearl building south of the archived roof.
    pearl_roof = [(-654.92, -973.33), (-645.25, -972.92), (-645.25, -972.25), (-643.25, -972.08), (-643.67, -963.0), (-655.08, -963.42)]
    pearl_base, pearl_grade = site_grade(records,pearl_roof)
    pearl_building = ["b", "2800 Pearl Street Apartments", "", pearl_base, pearl_grade, round(pearl_grade+6.35,2), "l",
                      [survey.flat(pearl_roof)], [], [], "#e0e4e4", "austin-2025-ortho",
                      None, "#d4d5ce", [-654.83, -947.58]]
    for index, row in enumerate(records):
        if row[:2] == pearl_building[:2]:
            records[index] = pearl_building
            break
    else:
        records.append(pearl_building)

    # Paired coordinates are the verified building center and the routed arrival.
    sites = {
        "801 West 29th Street": ((-557.5,-1138.7),(-554.5,-1151.3)),
        "805 West 29th Street": ((-575.2,-1147.6),(-574.1,-1161.9)),
        "807 West 29th Street": ((-594.5,-1158.9),(-593.1,-1172.1)),
        "809 West 29th Street": ((-613.7,-1169.7),(-611.3,-1181.9)),
        "905 West 29th Street": ((-665.9,-1198.4),(-661.7,-1209.3)),
        "2808 San Pedro Street": ((-632.4,-890.5),(-612.7,-890.5)),
        "2810 San Pedro Street": ((-622.2,-915.8),(-610.6,-915.8)),
        site_name: ((-623.0,-973.0),(-605.9,-969.1)),
        "2818 San Pedro Street": ((-618,-984.2),(-604.7,-984.2)),
        "Chi Omega": ((-432.3,-754.5),(-453.3,-755.7)),
        "2717 Rio Grande Street": ((-431.5,-788.7),(-450.4,-789.0)),
        "Sandpiper Apartments": ((-497.7,-911.8),(-456.5,-914.1)),
        "Ely Properties": ((-421.8,-921.3),(-439.9,-921.3)),
        "Westview Condominiums": ((-486.5,-883.5),(-459.0,-883.5)),
        "Alpha Epsilon Pi": ((-421.1,-874.0),(-443.6,-874.0)),
        "St. James Condominiums": ((-406.8,-903.3),(-441.3,-903.3)),
    }
    for name,(anchor,entry) in sites.items():
        building, = [r for r in records if r[0]=="b" and survey.building_polygon(r).covers(Point(anchor))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        if name == "805 West 29th Street":
            building[5] = 43.2
        if name == "2818 San Pedro Street":
            building[5] = 41.9

    west_rio = [(-464,-820.9),(-456.5,-914.1),(-446.9,-1027.4)]
    east_rio = [(-447.8,-820.7),(-439.9,-921.3),(-429.8,-1049.1)]
    for original in (west_rio, east_rio):
        old_sidewalk = ["r","f",1.7,survey.flat(original),"",0]
        if old_sidewalk in records:
            records.remove(old_sidewalk)
    paths = [
        [(-622.9,-1188.1),(-611.3,-1181.9),(-593.1,-1172.1),(-576.6,-1163.2),
         (-574.1,-1161.9),(-554.5,-1151.3),(-540,-1143.4)],
        [(-633.9,-1194.2),(-661.7,-1209.3),(-717,-1239.3)],
        [(-606.2,-900.8),(-612.7,-890.5),(-613.3,-900.8),(-610.6,-915.8),(-605.9,-969.1),
         (-604.7,-984.2),(-599.8,-1044.6),(-593.7,-1051)],
        [(-455.4,-731.2),(-453.3,-755.7),(-450.4,-789),(-449.5,-799.4)],
        [west_rio[0],(-459.0,-883.5),*west_rio[1:]],
        [east_rio[0],(-443.6,-874.0),(-441.3,-903.3),*east_rio[1:]],
    ]
    for points in paths:
        way = ["r","f",1.7,survey.flat(points),"",0]
        if way not in records:
            records.append(way)


def detail_san_pedro_apartments(records):
    sites = {
        "Treehouse Condominiums": ((-674.0,-667.55),(-630.1,-661.3)),
        "San Pedro Square Condominiums": ((-656.6,-735.0),(-625.2,-734.2)),
        "San Pedro Flats": ((-640.5,-774.8),(-620.2,-775.1)),
        "Westplace Condominiums": ((-586.1,-756.2),(-559.1,-756.2)),
        "San Pedro Oaks": ((-590.9,-787.6),(-593.3,-805.1)),
        "Austin Parks and Recreation Office": ((-796.9,-1014.0),(-796.8,-1043.1)),
    }
    for name, (anchor, entry) in sites.items():
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        # The street photos show the low two-story court, two residential
        # floors over parking, and a one-story office. The former shells
        # rose well above those elevations.
        roof = {"San Pedro Square Condominiums": 41.5,
                "Westplace Condominiums": 50.4,
                "Austin Parks and Recreation Office": 30.8}.get(name)
        if roof is not None:
            building[5] = roof

    # Insert Westplace into the existing walk along the west edge of Salado.
    start, end = (-557.0,-781.9), (-561.53,-726.0)
    westplace = sites["Westplace Condominiums"][1]
    for way in records:
        if way[:2] != ["r","f"] or len(way) != 6:
            continue
        nodes = list(zip(way[3][::2],way[3][1::2]))
        if start in nodes and end in nodes:
            if westplace not in nodes:
                nodes.insert(nodes.index(start)+1,westplace)
                way[3] = [coordinate for node in nodes for coordinate in node]
            break
    else:
        raise ValueError("Missing west Salado sidewalk")

    # Keep the three San Pedro arrivals on the street-side verge. At West
    # 28th and 28½ the links stop at the public approach before the courtyards.
    walks = [
        [(-629.1,-620.3),(-634.0,-623.7),sites["Treehouse Condominiums"][1],
         sites["San Pedro Square Condominiums"][1],sites["San Pedro Flats"][1],
         (-619.8,-780.5),(-618.1,-815.7),(-612.7,-822.3)],
        [(-612.7,-822.3),(-609.8,-816.9),(-593.8,-815.6),sites["San Pedro Oaks"][1]],
        [(-833.0,-1060.6),(-829.8,-1055.4),(-797.7,-1052.8),
         sites["Austin Parks and Recreation Office"][1]],
    ]
    for points in walks:
        way = ["r","f",1.6,survey.flat(points),"",0]
        if way not in records:
            records.append(way)


def detail_pearl_and_vintage(records):
    sites = {
        # Building center, existing sidewalk segment, new approach, photo-based roof elevation.
        "Noble 2500": ((-831.1,-407.55),None,(-804.1,-385.3),None),
        "Sigma Phi Epsilon": ((-729.8,-421.65),
                              ((-697.6,-458.6),(-703.3,-380.6)),(-699.2,-436.9),None),
        "Sigma Alpha Epsilon": ((-730.3,-326.25),
                                ((-710.4,-301.7),(-706.3,-349.2)),(-707.8,-331.7),49.5),
        "Sigma Alpha Epsilon Rear Wing": ((-759.2,-350.35),None,(-707.8,-331.7),49.5),
        "Texan Pearl": ((-661.5,-485.8),
                        ((-684.2,-447.6),(-678.3,-513.3)),(-681.0,-482.9),58.7),
        "Vintage West Campus": ((-743.2,-53.45),
                                 ((-789.0,-36.0),(-717.7,-29.8)),(-748.0,-31.8),None),
    }
    for name,(anchor,sidewalk,approach,roof) in sites.items():
        building, = [row for row in records if row[0]=="b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = list(approach)
        if roof is not None:
            building[5] = roof
        if not sidewalk:
            continue
        start,end = sidewalk
        for way in records:
            if way[:2]!=["r","f"]:
                continue
            nodes = list(zip(way[3][::2],way[3][1::2]))
            if start not in nodes or end not in nodes:
                continue
            if approach not in nodes:
                left,right = sorted((nodes.index(start), nodes.index(end)))
                if right-left!=1:
                    raise ValueError(f"Expected adjacent sidewalk nodes for {name}")
                nodes.insert(right,approach)
                way[3] = [coordinate for node in nodes for coordinate in node]
            break
        else:
            raise ValueError(f"Missing sidewalk for {name}")


def correct_small_building_outlines(records):
    # City planimetric edges checked against the January 2025 aerial. The
    # two flat roofs on David have a gap where the OSM polygon joined them.
    sites = [
        ("1917 David Street", [(-1046.7,85.05),(-1026.0,90.1)], (-1063.9,85.2), 8.6,
         "#6e6257", [(-1050.0,79.8),(-1030.4,81.3),(-1026.8,81.6),(-1027.2,86.4),
         (-1028.8,86.3),(-1029.2,91.4),(-1051.7,89.7),(-1051.4,85.9),(-1053.4,85.8),
         (-1053.1,81.6),(-1050.1,81.8)]),
        ("1906 David Street", [(-1097.6,138.2)], (-1080.1,140.6), 6.0, "#e0ddd5",
         [(-1105.1,136.7),(-1091.5,137.7),(-1092.0,144.8),(-1105.7,143.7)]),
        ("1908 David Street", [], (-1079.2,131.0), 6.0, "#dfdcd2",
         [(-1103.9,127.1),(-1088.2,128.4),(-1088.7,134.9),(-1104.4,133.6)]),
        ("1008 West 25th Street", [(-867.6,-394.3)], (-865.6,-379.9), 7.0, "#575458",
         [(-870.3,-401.0),(-859.9,-400.4),(-860.4,-391.2),(-870.8,-391.8)]),
        ("1205 West 22nd Street", [(-1174.0,62.55)], (-1175.0,49.7), 8.1, "#77766a",
         [(-1176.1,56.4),(-1171.6,56.7),(-1171.8,59.1),(-1171.4,59.1),
         (-1171.6,60.7),(-1168.5,61.0),(-1169.3,70.3),(-1172.0,70.1),(-1172.1,70.4),
         (-1181.1,69.6),(-1180.1,58.4),(-1176.3,58.7)]),
        ("", [(-789.73,-71.85)], None, None, "#55505a",
         [(-793.8,-76.6),(-782.4,-75.8),(-782.9,-67.5),(-788.3,-68.0),(-788.4,-67.1),
         (-789.6,-67.2),(-789.8,-63.4),(-794.4,-63.7),(-794.0,-69.5),(-794.3,-69.5)]),
    ]
    work = []
    for name,old_anchors,entry,height,roof_color,outline in sites:
        polygon = orient(Polygon(outline), sign=1)
        assert polygon.is_valid, name
        previous = [row for row in records if row[0]=="b" and row[1]==name
                    and survey.building_polygon(row).equals(polygon)]
        if previous:
            assert len(previous)==1, name
            continue
        for anchor in old_anchors:
            old, = [row for row in records if row[0]=="b" and not row[1] and not row[2]
                    and survey.building_polygon(row).covers(Point(anchor))]
            records.remove(old)
        base,grade = site_grade(records,outline)
        roof = round(grade+height,1) if height is not None else old[5]
        work.append(["b",name,"",base,grade,roof,"l",[survey.flat(polygon.exterior.coords[:-1])],
                     [],[],"#a9a7a0","austin-2025-ortho",None,roof_color,list(entry) if entry else None])
    records.extend(work)

    stops = [
        ((-1061.8,59.2),(-1065.8,108.9),[(-1063.9,85.2)]),
        ((-1081.2,155.2),(-1078.0,114.0),[(-1080.1,140.6),(-1079.2,131.0)]),
        ((-873.3,-380.3),(-804.8,-376.5),[(-865.6,-379.9)]),
        ((-1133.0,53.4),(-1180.8,49.2),[(-1175.0,49.7)]),
    ]
    for start,end,arrivals in stops:
        for row in records:
            if row[:2]!=["r","f"]:
                continue
            nodes = list(zip(row[3][::2],row[3][1::2]))
            if start in nodes and end in nodes:
                if not all(stop in nodes for stop in arrivals):
                    left,right = nodes.index(start),nodes.index(end)
                    assert abs(left-right)==1, (start,end)
                    nodes[max(left,right):max(left,right)] = arrivals if left<right else arrivals[::-1]
                    row[3] = [value for node in nodes for value in node]
                break
        else:
            raise ValueError(f"Missing sidewalk from {start} to {end}")


def detail_san_gabriel_and_leon(records):
    sites = [
        ("San Gabriel Square Apartments",(-890.0,-39.1),(-833.7,-54.0),None),
        ("Somerset Condominiums",(-840.1,-98.7),(-829.1,-96.7),None),
        ("West Campus Flats",(-884.7,120.1),(-847.8,120.8),None),
        ("2100 San Gabriel Street",(-879.65,160.85),(-850.9,160.9),43.5),
        ("Diplomat West Campus",(-816.5,175.5),(-838.9,178.2),None),
        ("Pi Kappa Alpha",(-992.6,-276.75),(-1005.7,-253.9),None),
        ("Kappa Alpha Order",(-899.7,-479.55),(-930.3,-494.8),None),
    ]
    for name,anchor,entry,roof in sites:
        building, = [r for r in records if r[0]=="b"
                     and survey.building_polygon(r).covers(Point(anchor))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        if roof is not None:
            building[5] = roof

    for start,end,stop in [
        ((-832.5,-69.5),(-836.6,-15.3),(-833.7,-54.0)),
        ((-827.5,-116.9),(-830.3,-80.2),(-829.1,-96.7)),
        ((-849.3,140.6),(-844.7,78.5),(-847.8,120.8)),
        ((-859.4,268.1),(-849.3,140.6),(-850.9,160.9)),
        ((-840.3,188.4),(-836.9,164.5),(-838.9,178.2)),
        ((-1028.6,-256.1),(-963.1,-249.9),(-1005.7,-253.9)),
    ]:
        for way in records:
            if way[:2]!=["r","f"]:
                continue
            nodes = list(zip(way[3][::2],way[3][1::2]))
            if start in nodes and end in nodes:
                if stop not in nodes:
                    left,right = sorted((nodes.index(start),nodes.index(end)))
                    assert right-left==1,(start,end)
                    nodes.insert(right,stop)
                    way[3] = [coord for node in nodes for coord in node]
                break
        else:
            raise ValueError(f"Missing sidewalk for approach {stop}")
    leon_walk = ["r","f",1.6,[-925.7,-530.7,-927.2,-520.3,-930.3,-494.8],"",0]
    if leon_walk not in records:
        records.append(leon_walk)


def detail_northwest_frontages(records):
    gabriel = {
        2825: (-724.3, -1029.8), 2826: (-759.6, -1073.2), 2828: (-761.4, -1089.4),
        2829: (-712.7, -1086.4), 2830: (-757.5, -1105.7), 2831: (-713.5, -1100.1),
        2832: (-755.7, -1119.2), 2834: (-754.0, -1134.4), 2835: (-710.6, -1129.6),
        2836: (-753.5, -1151.1), 2837: (-708.0, -1145.2), 2839: (-706.8, -1160.8),
        2840: (-761.1, -1179.4), 2841: (-699.1, -1172.4), 2844: (-746.8, -1209.8),
        2845: (-704.5, -1189.2),
    }
    shoal = {
        2827: (-808.3, -1092.3), 2829: (-797.7, -1107.0), 2831: (-796.8, -1121.7),
        2833: (-802.3, -1138.2), 2834: (-846.7, -1134.4), 2835: (-801.2, -1152.9),
        2838: (-843.0, -1165.4), 2839: (-795.5, -1183.6), 2841: (-795.4, -1198.3),
        2842: (-838.6, -1200.2), 2847: (-795.6, -1242.6), 2848: (-837.5, -1238.9),
    }
    sites = [
        ("San Gabriel Street", gabriel,
         [(-745.4, -974.3), (-738.4, -1053.9), (-722.8, -1249.9)]),
        ("Shoal Crest Avenue", shoal,
         [(-833.0, -1060.6), (-820.3, -1183.3), (-818.1, -1216.2),
          (-817.9, -1246.1), (-815.9, -1259.8)]),
    ]
    for street, addresses, centerline in sites:
        for side in (-1, 1):
            # Use the verge beside the eight-meter street. Each route shares
            # the exact intersection nodes already present in the road graph.
            edge = [(round(x + side*5.65, 2), z) for x, z in centerline]
            stops = []
            for address, anchor in addresses.items():
                x, z = anchor
                a, b = next((a, b) for a, b in zip(edge, edge[1:]) if a[1] >= z > b[1])
                sidewalk_x = round(a[0] + (b[0]-a[0]) * (z-a[1]) / (b[1]-a[1]), 1)
                if (x - sidewalk_x)*side <= 0:
                    continue
                building, = [row for row in records if row[0] == "b"
                             and survey.building_polygon(row).covers(Point(anchor))]
                building[1] = f"{address} {street}"
                if street == "Shoal Crest Avenue" and address == 2835:
                    # The aerial spot height includes the live oak over this low hip.
                    building[5] = 35.75
                building.extend([None] * (15-len(building)))
                building[14] = [sidewalk_x, z]
                stops.append((sidewalk_x, z))
            for a, b, c, d in zip(edge, edge[1:], centerline, centerline[1:]):
                segment = [c, a, *sorted((p for p in stops if a[1] > p[1] > b[1]),
                                         key=lambda p: -p[1]), b, d]
                path = ["r", "f", 1.6, survey.flat(segment), "", 0]
                if path not in records:
                    records.append(path)


def detail_pearl_frontages(records):
    addresses = {
        1906: (-731.65,253.4), 2105: (-672.67,163.15),
        2212: (-699.55,-57.35), 2514: (-713.86,-504.2),
        2810: (-665.28,-992.5), 2812: (-664.97,-1006.55),
        2814: (-664.68,-1021.3), 2824: (-660.36,-1034.1),
        2828: (-658.39,-1082.0), 2830: (-657.4,-1097.45),
        2831: (-619.1,-1095.05), 2832: (-660.57,-1111.4),
        2833: (-616.84,-1110.55), 2834: (-659.48,-1127.35),
        2836: (-652.93,-1143.0), 2837: (-613.08,-1139.9),
        2838: (-653.66,-1159.1), 2840: (-651.99,-1174.75),
        2842: (-645.34,-1186.3),
    }
    buildings = {}
    for address, anchor in addresses.items():
        row, = [row for row in records if row[0] == "b"
                and survey.building_polygon(row).covers(Point(anchor))]
        row[1] = "Opsis Co-op" if address == 1906 else f"{address} Pearl Street"
        buildings[address] = row

    # Walkway segments include the frontage along Pearl north of 28th, where the
    # existing roads and crossings lacked connections on one side of the street.
    connectors = [
        ["r","f",1.7,[-645.4,-1054.7,-648.5,-1045,-652.6,-982,-646.1,-979.6],"",0],
        ["r","f",1.7,[-633.7,-1053.7,-631.1,-1073.9,-624.1,-1148.3,-622.9,-1188.1],"",0],
        ["r","f",1.7,[-676.2,-16.5,-682.25,-29.8,-679.48,-57.35,-670.9,-68.6],"",0],
    ]
    for path in connectors:
        if not any(way[:3] == path[:3] and way[3][:2] == path[3][:2]
                   and way[3][-2:] == path[3][-2:] for way in records):
            records.append(path)

    segments = [
        ((-706.5,261.3),(-703.8,227.7),{1906:253.4}),
        ((-684.3,173.2),(-682.6,156.8),{2105:163.15}),
        ((-682.25,-29.8),(-679.48,-57.35),{2212:-57.35}),
        ((-692.5,-514.3),(-696.7,-468.6),{2514:-504.2}),
        ((-648.5,-1045),(-652.6,-982),{2810:-992.5,2812:-1006.55,2814:-1021.3,2824:-1034.1}),
        ((-643.9,-1069.9),(-642.5,-1100.5),{2828:-1082,2830:-1097.45}),
        ((-642.5,-1100.5),(-635.3,-1189.4),{2832:-1111.4,2834:-1127.35,2836:-1143,2838:-1159.1,2840:-1174.75,2842:-1186.3}),
        ((-631.1,-1073.9),(-624.1,-1148.3),{2831:-1095.05,2833:-1110.55,2837:-1139.9}),
    ]
    for start, end, stops in segments:
        for way in records:
            if way[:2] != ["r","f"]:
                continue
            nodes = list(zip(way[3][::2],way[3][1::2]))
            if start in nodes and end in nodes:
                break
        else:
            raise ValueError(f"Missing Pearl Street path from {start} to {end}")
        i,j = sorted((nodes.index(start),nodes.index(end)))
        additions = []
        for address,z in stops.items():
            x = start[0]+(end[0]-start[0])*(z-start[1])/(end[1]-start[1])
            point = (round(x,2),z)
            if point not in nodes:
                additions.append(point)
            home = buildings[address]
            home.extend([None] * (15-len(home)))
            home[14] = list(point)
        nodes[i+1:j] = sorted(nodes[i+1:j]+additions,key=lambda point:point[1],
                              reverse=nodes[i][1]>nodes[j][1])
        way[3] = [coordinate for node in nodes for coordinate in node]


def detail_pearl_and_rio_grande(records):
    sites = [
        ("HOFT Institute", (-734.78,-263.6), (-716.2,-228.5), (-713.9,-257.9), (-714.75,-247.0), "#a9a395"),
        ("Lenox Condominiums", (-777.1,-100.7), (-811,-139.3), (-731.7,-132.5), (-796.6,-138.07), "#adaa9e"),
        ("Alpha Epsilon Phi", (-525.05,-398.4), (-500.3,-364.7), (-496,-426.9), (-498.93,-384.52), "#e3d8bf"),
        ("Alpha Xi Delta", (-531.65,-455.7), (-495.4,-435.1), (-490.6,-500.1), (-494.12,-452.42), "#d1b78a"),
        ("Kappa Alpha Theta", (-673.22,-265.35), (-700.8,-227.1), (-695.5,-297.3), (-699.29,-247.10), "#dfb2a9"),
    ]
    for name, anchor, start, end, entry, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        sidewalk = next(row for row in records if row[:2] == ["r","f"]
                        and start in zip(row[3][::2],row[3][1::2])
                        and end in zip(row[3][::2],row[3][1::2]))
        if name == "Alpha Epsilon Phi":
            tile_wing = next((row for row in records if row[:2] == ["b",""]
                              and survey.building_polygon(row).covers(Point(-514,-419))), None)
            if tile_wing:
                merged = survey.building_polygon(building).union(survey.building_polygon(tile_wing))
                if merged.geom_type != "Polygon" or not merged.is_valid:
                    raise ValueError("Expected the tile wing to join the Alpha Epsilon Phi footprint")
                merged = orient(merged.simplify(.11, preserve_topology=True), sign=1)
                building[7] = [survey.flat(ring.coords[:-1]) for ring in (merged.exterior,*merged.interiors)]
                records.remove(tile_wing)

        if name == "Lenox Condominiums" and len(building[7]) == 1:
            court = Polygon([(-793.1,-113.72),(-784.22,-112.88),(-785.22,-98.9),(-795.05,-99.81)])
            outline = survey.building_polygon(building)
            if not outline.contains(court):
                raise ValueError("Lenox courtyard must sit inside its surveyed outline")
            building[7].append(survey.flat(orient(court, sign=-1).exterior.coords[:-1]))
        nodes = list(zip(sidewalk[3][::2],sidewalk[3][1::2]))
        if entry not in nodes:
            sidewalk[3][2*max(nodes.index(start),nodes.index(end)):
                       2*max(nodes.index(start),nodes.index(end))] = entry


def detail_pearl_and_san_gabriel(records):
    sites = [
        ("St. Thomas Condominiums", (-658.8,-334.4), (-662.6,-362.3), "#a6a591"),
        ("The Mansion", (-859.8,-196.1), (-821.0,-196.4), "#a36d55"),
        ("Pearl Street Co-op", (-718.0,220.0), (-703.4,221.6), "#e0ddd0"),
    ]
    for name, anchor, entrance, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entrance)

    for start, end, point in [
        ((-688.7,-364.6), (-647.8,-361.0), sites[0][2]),
        ((-818.7,-221.3), (-823.4,-170.4), sites[1][2]),
    ]:
        sidewalk = next(row for row in records if row[:2] == ["r","f"]
                        and start in zip(row[3][::2],row[3][1::2])
                        and end in zip(row[3][::2],row[3][1::2]))
        nodes = list(zip(sidewalk[3][::2],sidewalk[3][1::2]))
        if point not in nodes:
            sidewalk[3][2*nodes.index(end):2*nodes.index(end)] = point


def detail_hemphill_park(records):
    sites = [
        ("Chi Phi", (-127.47,-872.37), (-137.25,-874.50), "#d0c7af"),
        ("Kirby Hall School", (-101.20,-947.36), (-90.2,-931.45), "#99684e"),
    ]
    for name, anchor, entrance, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entrance)

    sidewalk = next(row for row in records if row[:3] == ["r","f",2.6]
                    and row[3][:2] == [-139.4,-937.8] and row[3][-2:] == [-76.8,-903.9])
    kirby_turn = [-97.7,-915.22]
    if sidewalk[3][2:4] != kirby_turn:
        sidewalk[3][2:2] = kirby_turn

    paths = [
        ["r","x",2.4,[-139.4,-937.8,-140.13,-924.36],"",0],
        ["r","f",2.1,[-140.13,-924.36,-145.45,-873.35],"",0],
        ["r","f",1.6,[-145.45,-873.35,*sites[0][2]],"",0],
        ["r","f",1.8,[*kirby_turn,-93.4,-923.75,*sites[1][2]],"",0],
    ]
    courtyard_trees = [
        ["t",-104.4,-925.9,8.6,3.2,0],
        ["t",-90.75,-922.75,10.6,4.15,0],
    ]
    records.extend(row for row in paths if row not in records)
    for tree in courtyard_trees:
        existing = next((row for row in records if row[:3] == tree[:3]), None)
        if existing is None:
            records.append(tree)
        else:
            existing[:] = tree


def detail_wedgewood_and_pendexter(records):
    sidewalk = next(row for row in records if row[:3] == ["r", "f", 2.6]
                    and row[3][:2] == [-320.9,-811] and row[3][-2:] == [-311.6,-949.7])
    sites = [
        ("Wedgewood Condominiums", (-350,-851.5), (-318.7,-844.2), (-325.8,-848.1), "#9f7057"),
        ("Zeta Psi", (-342.25,-878.4), (-316.4,-877.3), (-329.55,-880.4), "#dddcd0"),
    ]
    nodes = list(zip(sidewalk[3][::2], sidewalk[3][1::2]))
    for name, anchor, walk, entry, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        if walk not in nodes:
            nodes.append(walk)
        path = ["r", "f", 1.7, [*walk,*entry], "", 0]
        if path not in records:
            records.append(path)
    sidewalk[3] = [v for node in sorted(nodes, key=lambda p: -p[1]) for v in node]

    cottage, = [row for row in records if row[0] == "b"
                and survey.building_polygon(row).covers(Point(-355.3,-888.2))]
    cottage[1], cottage[10] = "Pendexter Cottage", "#d1d3c7"


def detail_upper_nueces(records):
    sidewalk = next(row for row in records if row[:3] == ["r", "f", 2.6]
                    and row[3][:2] == [-320.9,-811] and row[3][-2:] == [-311.6,-949.7])
    sites = [
        ("The Carrells Apartments", (-345.3,-914), (-314.1,-911.2), (-318.65,-911.2), "#d8d6cd"),
        ("Coventry Place", (-346.5,-929.8), (-312.9,-929.2), (-327.15,-926.4), "#81554a"),
    ]
    nodes = list(zip(sidewalk[3][::2], sidewalk[3][1::2]))
    nodes.extend(walk for _, _, walk, _, _ in sites if walk not in nodes)
    sidewalk[3] = [v for node in sorted(nodes, key=lambda p: -p[1]) for v in node]
    for name, anchor, walk, entry, color in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(anchor))]
        building[1], building[10] = name, color
        building.extend([None] * (15-len(building)))
        building[14] = list(entry)
        approach = ["r", "f", 1.7, [*walk,*entry], "", 0]
        if approach not in records:
            records.append(approach)


def detail_dos_rios(records):
    anchor = Point(-344.6,-953.8)
    building, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(anchor)]
    building[1] = "Dos Rios Condominiums"
    building[10] = "#d5cfc1"
    entry = [-319.4,-947.1]
    building.extend([None] * (15-len(building)))
    building[14] = entry
    approach = ["r", "f", 1.75, [-311.6,-949.7,-316.35,-948.8,*entry], "", 0]
    if approach not in records:
        records.append(approach)


def detail_guadalupe_2801(records):
    building, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(Point(-223.65,-849.8))]
    building[1], building[6] = "2801 Guadalupe Retail Center", "guad-retail"
    building[5], building[10] = 46.8, "#e4e1d8"
    building.extend([None] * (15-len(building)))
    building[13] = "#c7c5bd"
    entry = [-230.0,-839.5]
    building[14] = entry
    sidewalk = next(row for row in records if row[:3] == ["r", "f", 2.6]
                    and row[3][:2] == [-270.1,-913.8] and row[3][-2:] == [-172.1,-701.3])
    north = [-246.7,-859.0]
    if sidewalk[3][2:4] != north:
        sidewalk[3][2:2] = north
    approaches = [
        ["r", "f", 1.7, [-240.9,-845.4,-236.6,-842.45,*entry], "", 0],
        ["r", "f", 1.7, [*north,-240.9,-860.5,-237.3,-862.0], "", 0],
    ]
    for path in approaches:
        if path not in records:
            records.append(path)
    existing = next((row for row in records if row[0] == "po" and row[3] == "Torchy's Tacos"
                     and abs(row[2]+842.9)<1), None)
    if existing is not None:
        records.remove(existing)
    stores = [
        ["po", *entry, "Gyro Fusion", "restaurant", ""],
        ["po", -237.3,-862.0, "ATX1 Smoke & Vape", "tobacco", ""],
    ]
    for store in stores:
        if store not in records:
            records.append(store)


def detail_guadalupe_2828(records):
    name = "2820–2828 Guadalupe"
    building, = [row for row in records if row[0] == "b"
                 and survey.building_polygon(row).covers(Point(-347,-984.2))]
    building[1], building[6] = name, "guad-2828-retail"
    building[5], building[10] = 48.8, "#e4e0d2"
    approach = [-354.9,-1003.3]
    building.extend([None] * (15-len(building)))
    building[14] = approach
    path = ["r", "f", 1.75, [-336.2,-1008.7,-344.3,-1004.6,*approach], "", 0]
    if path not in records:
        records.append(path)
    records[:] = [row for row in records if not (
        row[0] == "po" and -365 < row[1] < -321 and -1012 < row[2] < -965
        and row[3] in {"Ken's Donuts", "Subway", "AT&T", "JuiceLand", "Poke Bowl",
                       "1 Hour Film Lab", "Exploded Records"}
    )]
    records.extend([
        ["po", *approach, "JuiceLand", "cafe", ""],
        ["po", -345.9,-995.3, "Poke Bowl", "restaurant", ""],
        ["po", -351.5,-995.65, "1 Hour Film Lab", "photo", ""],
        ["po", *approach, "Exploded Records", "music", ""],
    ])


def remove_solid_shell_canopy(records):
    # City record 568345 is the open canopy at 2400 Rio Grande, not a building.
    # Skip old exports that modeled its surveyed roof as a solid volume.
    center = Point(-531.85, -218.6)
    return [
        row for row in records
        if not (
            row[:3] == ["b", "", ""]
            and row[11] == "austin-2023"
            and 51 <= survey.building_polygon(row).area <= 61
            and survey.building_polygon(row).covers(center)
        )
    ]


def correct_avia_footprint(records):
    avia = Polygon(AVIA)
    # The City's two footprints are separate. Retain the existing outline of
    # The Nine except for the old east edge encroaching on the passage.
    passage = avia.buffer(.9, join_style=2)
    for row in records:
        if row[:2] == ["b", "Avia Apartments"]:
            row[7] = [survey.flat(AVIA)]
            row[11] = "austin-2023"
        elif row[:2] == ["b", "The Nine at West Campus"]:
            outline = survey.building_polygon(row)
            if outline.intersection(passage).area < .2:
                continue
            corrected = outline.difference(passage)
            if corrected.geom_type != "Polygon" or corrected.area < outline.area * .98:
                raise ValueError("Unexpected footprint change beside Avia Apartments")
            corrected = orient(corrected, sign=1)
            row[7] = [survey.flat(r.coords[:-1]) for r in (corrected.exterior, *corrected.interiors)]


def name_gold_dollar_building(records):
    name = "Rev. Jacob Fontaine Gold Dollar Building"
    point = Point(-827.1, -259)
    matches = [
        row for row in records
        if row[0] == "b" and row[1] in ("", name) and row[11] == "austin-2023"
        and 150 <= survey.building_polygon(row).area <= 165
        and survey.building_polygon(row).covers(point)
    ]
    if len(matches) != 1:
        raise ValueError(f"Expected one footprint for {name}, found {len(matches)}")
    matches[0][1] = name


# Survey interior rings for City records 123035, 593615, 122402, and 125593. Aerial imagery
# confirms both are open courtyards. Keep the existing outer footprints.
AXIS_COURTYARD = [
    (-1031.7, -481.1), (-1029.8, -479.1), (-1030.2, -474.3),
    (-1032.1, -474.4), (-1033.4, -471.3), (-1037.1, -415.9),
    (-1041.0, -418.5), (-1055.1, -419.6), (-1055.2, -418.3),
    (-1057.6, -418.5), (-1058.9, -419.9), (-1058.5, -425.3),
    (-1056.4, -425.1), (-1055.1, -427.8), (-1051.6, -481.4),
    (-1036.6, -479.1), (-1036.5, -480.5),
]
WATERFORD_COURTYARD = [
    (-904.2, -272.8), (-927.5, -274.6), (-928.1, -266.5), (-904.9, -264.7),
]

PEASE_1300_COURTYARD = [
    (-1184.2, -308.2), (-1185.6, -291.7), (-1192.2, -292.3), (-1190.7, -308.7),
]

STAR_WEST_COURTYARD = [
    (-1119.3, -333.4), (-1120.2, -323.5), (-1145.5, -325.8), (-1144.6, -335.7),
]

# Interior rings from City footprints 622967 and 656537, checked against
# the January 2025 aerial. They open onto decks below the roof.
REGENTS_24_COURTYARD = [
    (-768.3, -260.5), (-768.5, -257.6), (-777.2, -258.3),
    (-775.3, -281.7), (-769.0, -281.2), (-770.7, -260.7),
]
HILLTOP_COURTYARD = [
    (-853.5, -276.5), (-853.7, -273.4), (-849.4, -273.1),
    (-850.1, -263.6), (-854.4, -263.9), (-854.6, -261.2),
    (-856.6, -261.3), (-856.5, -264.1), (-860.9, -264.4),
    (-860.3, -273.9), (-855.8, -273.6), (-855.6, -276.6),
]


def correct_addressed_footprints(records):
    sites = [
        ("26 West", (-395, -516), 3000, None),
        ("26 West Rio Grande Wing", (-451.7, -604.2), 2450, None),
        ("26 West Courtyard Wing", (-424.3, -597.5), 3300, None),
        ("26 West Parking Garage", (-379.4, -623.9), 4200, None),
        ("Orange Tree Condominiums", (-451.3, -427.2), 6800, None),
        ("Kappa Sigma", (-866, -571), 600, None),
        ("Zeta Beta Tau", (-530.2, -849.4), 1050, None),
        ("Camino Flats", (-588.33, -896), 2700, None),
        ("The Block on 28th", (-505.56, -787), 2200, None),
        ("West University Place Condominiums", (-627.1, -1231.3), 1000, None),
        ("The Block on Rio", (-422.7, -997.25), 2200, None),
        ("Gazebo Condominiums", (-390.93, -957.45), 670, None),
        ("Joseph's Corner", (-467.2, -1013.4), 500, None),
        ("Axis West Campus", (-1062, -446), 4000, AXIS_COURTYARD),
        ("24 Longview", (-1076, -303), 2400, None),
        ("Waterford Condominiums", (-922, -281), 1300, WATERFORD_COURTYARD),
        ("Shadow Hill Condominiums", (-1130, -305), 400, None),
        ("Star West Condominiums", (-1149, -327.1), 950, STAR_WEST_COURTYARD),
        ("Mesquite Condominiums", (-1133, -350), 275, None),
        ("Nob Hill", (-1112, -491), 1350, None),
        ("Winchester Condominiums", (-1133, -364), 850, None),
        ("Pease Parkside", (-1140, -290), 950, None),
        ("West 24th Street Apartments", (-1197, -300.5), 870, PEASE_1300_COURTYARD),
        ("Regents West at 24th", (-770, -266), 2200, REGENTS_24_COURTYARD),
        ("Villas at San Gabriel", (-861, -332), 3000, None),
        ("HillTop", (-845, -270), 2700, HILLTOP_COURTYARD),
        ("909 W 29th Street", (-688.3, -1210.4), 180, None),
        ("911 W 29th Street", (-708.7, -1221.7), 230, None),
        ("913 W 29th Street", (-744.3, -1244), 118, None),
        ("915 W 29th Street", (-761.6, -1247), 120, None),
        ("917 W 29th Street", (-782.8, -1264.9), 115, None),
        ("919 W 29th Street", (-796.9, -1268.9), 155, None),
    ]
    for name, anchor, minimum_area, courtyard in sites:
        point = Point(anchor)
        matches = [
            row for row in records
            if row[0] == "b" and row[1] in ("", name) and not row[2]
            and survey.building_polygon(row).area >= minimum_area
            and survey.building_polygon(row).covers(point)
        ]
        if len(matches) != 1:
            raise ValueError(f"Expected one footprint for {name}, found {len(matches)}")
        row = matches[0]
        row[1] = name
        if courtyard is None:
            continue
        corrected = Polygon(survey.building_polygon(row).exterior, [courtyard])
        if not corrected.is_valid:
            raise ValueError(f"Invalid courtyard for {name}")
        corrected = orient(corrected, sign=1)
        row[7] = [survey.flat(r.coords[:-1]) for r in (corrected.exterior, *corrected.interiors)]


# Audit ID: (former building, status, interior point, measured model area).
REMOVED_FOOTPRINTS = {
    714831: ("Former Summit Apartments west building, 1008 West 25½", "demolished", (-866.78, -463.10), 366.41),
    718850: ("Former Summit Apartments east building, 1008 West 25½", "demolished", (-849.65, -458.20), 310.87),
    465626: ("Former duplex at 2609 San Pedro", "demolished", (-612.2, -613.7), 127.52),
    503673: ("Former apartments at 1900 San Gabriel", "demolished", (-886.2, 246.1), 1207.12),
    485079: ("Former apartments at 1904 San Gabriel", "demolished", (-883.3, 219.9), 294.95),
    551764: ("Former residence at 506 West 22nd, now Icon", "redeveloped", (-373.4,92), 163.79),
    551397: ("Former accessory building at 2800 Pearl", "redeveloped", (-650.3, -975.1), 100.0),
    696982: ("Former residence at 2816 San Pedro", "redeveloped", (-631.0, -960.3), 257.23),
    1329639: ("Former office at 1103 W 24th", "demolished", (-996.7, -203.6), 1259),
    592281: ("Former house at 2821 Salado", "demolished", (-519.1, -1021.1), 179),
    732942: ("Former garage at 2821 Salado", "demolished", (-496.7, -1027.6), 33),
    715150: ("Former apartments at 2610 Hume Place", "redeveloped", (-240.95, -550.65), 329.7),
    652650: ("Former small rear roof at 2829 Salado Street", "demolished", (-502.74, -1102.34), 11.03),
    720468: ("Former rear roof at 2829 Salado", "demolished", (-506.6, -1095.5), 35.59),
    716217: ("Former accessory roof at 2406 Guadalupe", "demolished", (-264.8, -224.7), 32.43),
    697425: ("Tree strip east of Sterling House", "vegetation", (-607.3, 143.1), 132.47),
    327647: ("Former office at 1907 North Lamar", "demolished", (-1243.0, 183.5), 416.6),
    719569: ("Former cottage at 1915 Robbins Place", "relocated", (-933.2, 123.2), 178),
}


# Planimetric outlines for open courtyard features represented by courtyard geometry.
COURTYARD_FOOTPRINTS = {
    465293: ("Pearl Street Co-op pool terrace", "open-courtyard", (-760.84,218.49), 30.81),
    590892: ("Pearl Street Co-op courtyard shelter", "open-courtyard", (-768.54,216.75), 41.06),
}


# Footprint identified on the upper roof of the parent building.
ROOFTOP_FOOTPRINTS = {
    614101: ("Sparq on Rio north skylight", "rooftop-feature", (-486.8, -753.3), 9.64),
    676498: ("Sparq on Rio south skylight", "rooftop-feature", (-489.4, -721.3), 9.11),
    551548: ("Sparq on Rio rooftop glazing", "rooftop-feature", (-488.1, -737.2), 19.06),
}


def remove_obsolete_solids(records):
    targets = [
        (label, Point(point), area)
        for label, _, point, area in (REMOVED_FOOTPRINTS | COURTYARD_FOOTPRINTS | ROOFTOP_FOOTPRINTS).values()
    ]
    retained = []
    removed = set()
    for row in records:
        if row[0] == "b" and not row[1] and not row[2]:
            footprint = survey.building_polygon(row)
            match = next(
                (label for label, point, area in targets
                 if abs(footprint.area - area) <= area * .08 and footprint.covers(point)),
                None,
            )
            if match:
                if match in removed:
                    raise ValueError(f"More than one footprint matches {match}")
                removed.add(match)
                continue
        retained.append(row)
    for label in sorted(removed):
        print(f"Removed {label}")
    return retained


def site_grade(records, outline):
    _, spacing, width, _, raster = next(row[:5] for row in records if row[0] == "h")
    west = survey.X1 - (width - 1) * spacing
    heights = []
    with Image.open(BytesIO(base64.b64decode(raster))).convert("RGB") as image:
        for x, z in outline:
            px = round((x - west) / spacing)
            py = round((z - survey.Z0) / spacing)
            red, green, _ = image.getpixel((px, py))
            heights.append((red * 256 + green) / 50)
    return round(min(heights) - .6, 1), round(median(heights), 1)



def correct_historic_nueces_frontages(records):
    sites = [
        ("Nueces Mosque", (-476.4, 320.0), (-461.72, 324.09), (-464.9, 324.0),
         "#ded0a0", "#5a5c59"),
        ("Nueces Mosque, 1906 Nueces", (-482.6, 334.7), (-462.8, 336.4), (-466.9, 336.4),
         "#e3ce93", "#5b5d59"),
        ("Gerhard-Schoch House", (-443.4, -38.0), (-431.75, -36.62), (-435.35, -36.85),
         "#beaa86", "#64616a"),
    ]
    new_nodes = {
        ((-462.8, 336.4), (-455.38, 251.85)): (-461.72, 324.09),
        ((-435.2, 12.9), (-430.8, -50.2)): (-431.75, -36.62),
    }
    for (start, end), node in new_nodes.items():
        for row in records:
            if row[:2] != ["r", "f"]:
                continue
            nodes = list(zip(row[3][::2], row[3][1::2]))
            if start in nodes and end in nodes:
                i, j = nodes.index(start), nodes.index(end)
                if node not in nodes[min(i, j)+1:max(i, j)]:
                    if abs(i-j) != 1:
                        raise ValueError(f"Unexpected sidewalk subdivision at {node}")
                    row[3][2*max(i, j):2*max(i, j)] = node
                break
        else:
            raise ValueError(f"Missing Nueces sidewalk at {node}")
    for name, center, node, entry, wall, roof in sites:
        building, = [row for row in records if row[0] == "b"
                     and survey.building_polygon(row).covers(Point(center))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13], building[14] = wall, roof, list(entry)
        spur = ["r", "f", 1.45, list(node + entry), ""]
        if spur not in records:
            records.append(spur)


def detail_parkside_and_west_mlk_office(records):
    buildings = [
        ("Parkside Residences Unit 1", (-1245.2, 111.9), "#dedbd0", "#c2beb0"),
        ("Parkside Residences Unit 2", (-1243.1, 140.7), "#777771", "#b9b8ae"),
        ("Parkside Residences Unit 3", (-1231.8, 142.8), "#d5d2c7", "#c6c4b5"),
        ("Walters Southwest Offices", (-943, 240), "#d0d0ca", "#626364"),
    ]
    for name, anchor, wall, roof in buildings:
        row, = [r for r in records if r[0] == "b" and tuple(r[7][0][:2]) == anchor]
        row[1] = name
        row.extend([None] * (14-len(row)))
        row[10], row[13] = wall, roof
    office, = [r for r in records if r[:2] == ["b", "Walters Southwest Offices"]]
    entry = [-939.4, 242.0]
    office.extend([None] * (15-len(office)))
    office[14] = entry
    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and {-961.8, -914.7} <= set(r[3][::2])]
    node = [-940.7, 251.08]
    if node[0] not in sidewalk[3][::2]:
        i = sidewalk[3][::2].index(-961.8)
        j = sidewalk[3][::2].index(-914.7)
        sidewalk[3][2*max(i,j):2*max(i,j)] = node
    spur = ["r", "f", 1.40, node + entry, ""]
    if spur not in records:
        records.append(spur)
    # Only the east end of Old 19th is inside the terrain. The Lamar junction
    # is west of the map. Cliff Street is uphill without a connecting road here.
    street = ["r", "r", 6.6, [-1270, 155.1, -1258.1, 157.7, -1246.6, 161.2,
                            -1235.2, 164.6, -1225.6, 167.1, -1223.1, 166.4], "Old 19th Street"]
    if street not in records:
        records.append(street)


def detail_leon_rio_and_west_side_housing(records):
    sites = [
        ("Delta Delta Delta Parking Canopy", (-256.9, -577.5), "#989b97", "#b9bbb4",
         (-311.4, -581.43), ((-322.8, -589.3), (-323., -587.2), (-323., -587.2),
                            (-317.6, -586.55), (-311.4, -586.18))),
        ("1109 West 22nd Half Street Rear House", (-1052.6, -7.1), "#c99e97", "#565455",
         (-1056.6, -5.70), ((-1093.4, -3.37), (-1055.7, .04), (-1056.6, -.041))),
        ("1107 West 22nd Half Street Rear Building", (-1034.6, -14.2), "#b7ab99", "#605a5c",
         (-1039., -4.42), ((-1055.7, .04), (-981.9, 6.7), (-1039., 1.547))),
        ("1105 West 22nd Half Street Garage", (-1026., -10.8), "#a5a194", "#4f4c51",
         (-1030.7, -2.77), ((-1055.7, .04), (-981.9, 6.7), (-1030.7, 2.296))),
        ("1103 West 22½ Street Garage Apartment", (-1002.8, -9.6), "#adb5b0", "#aeb2b6",
         (-1008.4, -2.30), ((-1055.7, .04), (-981.9, 6.7), (-1008.4, 4.309))),
        ("1101 West 22nd Half Street Rear Building", (-991.3, 1.9), "#a9a49d", "#615c60",
         (-997.5, 2.13), ((-1055.7, .04), (-981.9, 6.7), (-997.5, 5.292))),
        ("1102 West 22nd Street Rear Building", (-1013.6, 17.4), "#898e8c", "#595552",
         (-1015.8, 6.90), ((-1055.7, .04), (-981.9, 6.7), (-1015.8, 3.641))),
        ("1010 West 22nd Street Alley Apartment", (-939.5, 22.9), "#c3c0ad", "#6b6867",
         (-930.4, 12.70), ((-981.9, 6.7), (-892.7, 15.3), (-930.4, 11.665))),
        ("1012 West 22nd Street Rear Building", (-941.9, 20.), "#b7b0a3", "#4b484e",
         (-945.3, 12.57), ((-981.9, 6.7), (-892.7, 15.3), (-945.3, 10.229))),
        ("2308 Longview Street Detached Garage", (-1102.2, -146.7), "#b3a995", "#625c57",
         (-1101.35, -148.95), ((-1076.53, -156.42), (-1082.4, -156.9), (-1082.4, -156.9),
                              (-1082.31, -149.59), (-1086.08, -148.62), (-1096.3, -149.4))),
        ("2202 Leon Street", (-988.5, 16.), "#426276", "#525557",
         (-987.22, 9.38), ((-983.3, 23.9), (-981.9, 6.7), (-982.23, 10.8), (-985.0, 10.4))),
        ("2202 Leon Street Garage Apartment", (-989.3, 18.6), "#426276", "#646567",
         (-988.99, 21.65), ((-983.3, 23.9), (-981.9, 6.7), (-983.09, 21.3))),
        ("2505 Seton Avenue", (-394.1, -401.7), "#7e8386", "#514e4c",
         (-397.8, -407.41), ((-408., -379.2), (-404.3, -423.), (-405.62, -407.4))),
        ("Low Design Office", (-497.6, -1097.7), "#a39985", "#c7c7ca",
         (-489.1, -1093.46), ((-485.4, -1110.2), (-496.3, -969.9), (-486.7, -1093.46))),
        ("University Presbyterian Garden Wing", (-281.8, 11.2), "#b08f6c", "#9c5d48",
         (-293.21, 21.8), ((-331.1, 107.2), (-318.2, -25.5), (-321.19, 5.25), (-314.25, 3.50),
                          (-314.25, 6.61), (-304.6, 8.15), (-298.35, 11.45), (-297.4, 19.9))),
        ("1902 David Street Rear House", (-1128.9, 170.3), "#a49e8f", "#5d6366",
         (-1113.68, 165.12), ((-1081.2, 155.2), (-1082.2, 168.), (-1081.78, 162.68),
                             (-1102.9, 162.62), (-1112.8, 162.42), (-1113.24, 161.26))),
        ("1902 David Street Parking Canopy", (-1103.8, 162.5), "#777870", "#80847b",
         (-1103.15, 165.38), None),
        ("French House Co-op Rear Building", (-635., 169.2), "#a5a49a", "#817c83",
         (-641.53, 173.04), None),
        ("1900 Pearl Street Rear Building", (-749.5, 308.4), "#a09483", "#635d5b",
         (-748.94, 300.83), None),
        ("702 West 22nd Street", (-563.7, 79), "#aea89b", "#544a4a",
         (-566.07, 79.74), ((-606.2, 83.7), (-540.5, 89.1), (-566.07, 87.00))),
        ("702 West 22nd Street Garage Apartment", (-560.8, 55.2), "#aaa295", "#5a5250",
         (-560.22, 58.77), None),
        ("2200 Rio Grande Street", (-548.1, 78.8), "#96624c", "#5c5957",
         (-546.11, 74.55), ((-537.1, 49.4), (-540.5, 89.1), (-539.25, 74.55))),
        ("2204 Rio Grande Street", (-544.8, 49.2), "#666975", "#605d57",
         (-539.24, 54.47), ((-537.1, 49.4), (-540.5, 89.1), (-537.53, 54.47))),
        ("1913 Cliff Street East Home", (-1139.1, 79.4), "#b1a394", "#d0cfc8",
         (-1138.67, 81.88), ((-1132.4, 87.6), (-1131.15, 75.2), (-1131.82, 81.88))),
        ("1913 Cliff Street West Home", (-1174.2, 76.2), "#a69b88", "#c0b9aa",
         (-1179.88, 84.68), ((-1196.7, 62), (-1196.2, 92.8), (-1196.33, 84.68))),
        ("Nueces Mosque Driveway Canopy", (-488.2, 307.1), "#7e7e7d", "#8b8b90",
         (-465.48, 311.42), ((-461.72, 324.09), (-455.38, 251.85), (-460.61, 311.42))),
        ("1201 West 22nd Street", (-1144.5, 55.6), "#647976", "#50534f",
         (-1145.59, 54.71), ((-1133., 53.4), (-1175., 49.7), (-1145.59, 52.29))),
        ("1203 West 22nd Street", (-1158.9, 57.7), "#707986", "#625f5a",
         (-1158.97, 56.87), ((-1133., 53.4), (-1175., 49.7), (-1158.97, 51.11))),
        ("1110 West 22½ Street", (-1060.6, -76.9), "#d3d4cc", "#505963",
         (-1067.81, -65.80), ((-1090.4, -60.67), (-1045.2, -57.3), (-1067.81, -58.98))),
        ("1110 West 22½ Street Rear Building", (-1056.3, -89.3), "#a9a79d", "#3c3a45",
         (-1067.38, -93.61), None),
        ("1103 West 22½ Street", (-1005.5, -32.6), "#aaa69c", "#535553",
         (-1003.32, -33.29), ((-1023.7, -41.99), (-990., -38.98), (-1003.32, -40.17))),
        ("Parker House Garage Apartment", (-553.6, -281), "#a99b8d", "#714843",
         (-559.10, -282.01), None),
        ("Gerhard-Schoch House Rear Building", (-467.5, -43), "#b3aa9a", "#585455",
         (-467.91, -37.5), None),
        ("Stockton Apartments", (-470, 361.5), "#a06d53", "#403e44",
         (-468.78, 367.90), ((-466.6, 387.2), (-462.8, 336.4), (-465.16, 367.90))),
        ("ICC Austin Office", (-383.3, -109.9), "#c2bcac", "#848389",
         (-370.73, -105.48), None),
        ("2833 San Gabriel Street", (-706.7, -1108.2), "#c4bcab", "#5e5d5f",
         (-719.4, -1115.46), ((-729.1, -1100.1), (-726.7, -1129.6), (-727.85, -1115.46))),
        ("West Campus Flats South Wing", (-859.9, 154.4), "#dcd0a4", "#746f61",
         (-859.05, 144.12), None),
        ("Sigma Alpha Epsilon Southwest Building", (-759.2, -336.8), "#c4bcaa", "#898686",
         (-758.65, -330.1), None),
        ("1906 San Gabriel Street Rear Building", (-893.6, 200.5), "#a29788", "#524441",
         (-892.97, 206.86), None),
        ("2210 Nueces Street Rear Building", (-468.8, -8.9), "#a5a095", "#56565a",
         (-468.85, -15.54), None),
        ("1913 Robbins Place Rear Building", (-908, 137), "#b3aca0", "#8b898b",
         (-907.58, 142.33), None),
        ("Boardwalk Townhomes Rear Building", (-886.1, -299.6), "#bcb08f", "#5b5453",
         (-879., -298.7), None),
        ("Boardwalk Townhomes", (-935.5, -296.5), "#c5b894", "#44404c",
         (-937.0, -302.7), ((-953.5, -289.2), (-950.9, -320), (-952.3, -303.4))),
        ("Rio Grande Condominiums", (-399.1, -930), "#aab0a1", "#424547",
         (-428.0, -936.1), ((-429.8, -1049.1), (-447.8, -820.7), (-438.7, -936.1))),
        ("1915 David Street", (-1037.1, 95.9), "#b2a999", "#5f5857",
         (-1057.1, 98.2), ((-1063.9, 85.2), (-1065.8, 108.9), (-1064.94, 98.2))),
        ("1915 David Street Guest House", (-1021.3, 109.2), "#aaa799", "#655c5b",
         (-1019.3, 104.1), ((-1024.7, 239.9), (-1011.77, 100.55), (-1012.10, 104.1))),
        ("1205 West 22½ Street", (-1169.9, -45.5), "#b5ad9c", "#595650",
         (-1172.6, -47.1), ((-1156.2, -53.47), (-1176.3, -55), (-1172.6, -54.72))),
        ("1207 West 22½ Street", (-1186.1, -45.9), "#bcbab0", "#65615b",
         (-1190, -47.8), ((-1176.3, -55), (-1214.5, -58.21), (-1190, -56.15))),
        ("1209 West 22½ Street", (-1199.1, -49.5), "#d3cfc2", "#555759",
         (-1202.6, -51.45), ((-1176.3, -55), (-1214.5, -58.21), (-1202.6, -57.21))),
        ("1903 David Street", (-1050, 195.6), "#c8c4ad", "#9c9897",
         (-1066.2, 191.85), ((-1073.2, 206.2), (-1069.5, 159.6), (-1072.06, 191.85))),
        ("1903 David Street Rear Building", (-1022.7, 192.5), "#b2ad9e", "#626167",
         (-1021.35, 196.9), None),
        ("1102 West 22½ Street Duplex", (-997.5, -78.6), "#b6b3a5", "#5f5a57",
         (-1001.5, -60.42), ((-1016.6, -54.9), (-986.7, -52.53), (-1001.5, -53.70))),
        ("1104 West 22½ Street Rear Building", (-1008.5, -93.6), "#a9a89c", "#403a42",
         (-1012.95, -94.95), None),
        ("912 West 22½ Street", (-785.6, -42.9), "#b7b1a0", "#424046",
         (-791.02, -41.9), ((-819.2, -38.2), (-789, -36), (-791.02, -36.15))),
        ("910 West 22½ Street Rear Building", (-765.5, -61.2), "#c7baa2", "#584f50",
         (-768.1, -60.26), None),
        ("1104 West MLK Boulevard", (-1019.1, 220.3), "#b8b4a5", "#625d55",
         (-1015.53, 226.61), ((-1020.6, 230.3), (-975.6, 239.7), (-1015.53, 231.36))),
    ]
    for name, anchor, wall, roof, entry, connection in sites:
        building, = [row for row in records if row[0] == "b"
                     and (tuple(row[7][0][:2]) == anchor or
                          (name == "Delta Delta Delta Parking Canopy" and row[1] == name))]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13], building[14] = wall, roof, list(entry)
        if name == "1902 David Street Parking Canopy":
            building[6] = "open-carport"
        if name == "Nueces Mosque Driveway Canopy":
            # The street photograph shows a roof over the drive beside the house.
            building[6] = "open-carport"
            building[5] = 34.85
        if name == "1201 West 22nd Street":
            # The matching street photo and final permit show two stories up to the gables.
            building[5] = 38.65
        if name == "ICC Austin Office":
            # The survey shows two full stories under the gable.
            building[5] = 44.0
        if name == "2202 Leon Street":
            building[5] = 43.90
        if name == "2202 Leon Street Garage Apartment":
            building[6] = "open-carport"
            building[5] = 43.75
        if name == "2505 Seton Avenue":
            building[5] = 49.95
        if name == "University Presbyterian Garden Wing":
            building[5] = 40.45
        if name == "Delta Delta Delta Parking Canopy":
            # Keep the four surveyed corners of City roof footprint 567758.
            building[7] = [[-256.09, -578.59, -256.51, -573.14, -318.83, -577.98, -318.40, -583.42]]
            building[6] = "open-carport"
            building[5] = 45.30
        if name == "1105 West 22nd Half Street Garage":
            building[5] = 39.20
        if name == "1102 West 22nd Street Rear Building":
            building[5] = 40.7
        if not connection:
            continue
        start, end, node, *bends = connection
        matches = []
        for way in records:
            if way[0] != "r":
                continue
            vertices = list(zip(way[3][::2], way[3][1::2]))
            if start in vertices and end in vertices:
                matches.append((way, vertices))
        if not matches:
            raise ValueError(f"No approach route for {name}")
        # Prefer the widest mapped walk or road when coincident lines share endpoints.
        way, vertices = max(matches, key=lambda match: match[0][2])
        if node not in vertices:
            first, last = sorted((vertices.index(start), vertices.index(end)))
            points = sorted([*vertices[first+1:last], node], key=lambda point: dist(vertices[first], point))
            way[3][2*first+2:2*last] = [value for point in points for value in point]
        spur = ["r", "f", 1.25, [v for point in (node, *bends, entry) for v in point], ""]
        if spur not in records:
            records.append(spur)

    # Keep the Nueces sidewalk inside the narrow gap between the office and the building across from it.
    for way in records:
        if way[:3] == ["r", "f", 2.6] and way[3][-4:] == [-369.8, -109.2, -374.2, -58.5]:
            way[3][-2:-2] = [-369.7, -105.48, -370, -92]
            break
    approaches = [
        ["r", "f", 1.25, [-369.7, -105.48, -370.73, -105.48], ""],
        ["r", "f", 1.25, [-849.3, 140.6, -853.2, 140.3, -859.05, 144.12], ""],
    ]
    for way in approaches:
        if way not in records:
            records.append(way)


def detail_west_22_cottages(records):
    """Retain the three measured buildings and trace the roof breaks inside them."""
    # Transverse cuts follow the building axes rather than the map grid.
    skew = .081
    to_aligned = [1, 0, -skew, 1, 0, -1090 * skew]
    from_aligned = [1, 0, skew, 1, 0, 1090 * skew]
    sites = [
        ("East Row", (-1072.4, 7.7), (-1078.63, 36.45), (13.6, 21.6, 29.1),
         ((37.0, 1.65), (35.3, 1.79), (36.4, 1.55), (35.3, 1.85))),
        ("West Row", (-1091., 6.2), (-1091.14, 32.1), (13.7, 21.7, 27.2),
         ((36.6, 1.73), (35.1, 1.73), (36.4, 1.58), (35.0, 1.94))),
        ("Courtyard Building", (-1081.5, 8.2), (-1086.04, 18.55), (),
         ((38.1, 1.99),)),
    ]
    for suffix, anchor, entry, cuts, profiles in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        outer = building[7][0]
        outline = Polygon(zip(outer[::2], outer[1::2]))
        aligned = affine_transform(outline, to_aligned)
        bands = (-100, *cuts, 100)
        tiles = []
        for low, high, (eave, rise) in zip(bands[:-1], bands[1:], profiles):
            clipped = aligned.intersection(box(-1120, low, -1050, high))
            pieces = list(clipped.geoms) if clipped.geom_type == 'MultiPolygon' else [clipped]
            for piece in pieces:
                if piece.area < .1:
                    continue
                ring = affine_transform(piece, from_aligned).exterior.coords
                tiles.append([eave, rise, [[round(v, 3) for point in list(ring)[:-1] for v in point]], []])
        building[1] = f"West Campus Cottages, West 22nd {suffix}"
        building[5] = round(max(eave + rise for eave, rise in profiles), 2)
        building[9] = tiles
        building.extend([None] * (15 - len(building)))
        building[10], building[13], building[14] = "#d6c8ab", "#796b60", list(entry)

    # Connect the central walk to the public sidewalk and rear alley.
    def insert_node(kind, width, start, end, x):
        road, = [row for row in records if row[:3] == ["r", kind, width]
                 and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
        z = round(start[1] + (end[1] - start[1]) * (x - start[0]) / (end[0] - start[0]), 3)
        node = (x, z)
        points = list(zip(road[3][::2], road[3][1::2]))
        if node not in points:
            first, last = sorted((points.index(start), points.index(end)))
            segment = sorted([*points[first + 1:last], node], key=lambda p: dist(points[first], p))
            road[3][2*first+2:2*last] = [v for p in segment for v in p]
        return node

    street = insert_node("f", 2.6, (-1124.9, 39.3), (-1086., 42.), -1090.1)
    alley = insert_node("r", 4.5, (-1055.7, .04), (-1093.4, -3.37), -1090.35)
    turn = (-1090.35, 23.1)
    southern_gate = (-1090.75, 35.3)
    paths = [
        (1.05, (street, southern_gate, (-1090.70, 28.8), turn, (-1091.25, 18.4),
                (-1090.49, 10.2), (-1089.90, 4.75), alley)),
        (1.05, (southern_gate, (-1086.7, 35.3), (-1083.15, 36.28), sites[0][2])),
        (.85, ((-1090.70, 28.8), sites[1][2])),
        (1.05, (turn, (-1088.25, 21.12), (-1086.15, 19.92), sites[2][2])),
    ]
    for width, points in paths:
        path = ["r", "f", width, [v for p in points for v in p], ""]
        if path not in records:
            records.append(path)


def detail_upper_west_campus_rear_housing(records):
    sites = [
        ("2846 San Gabriel Street", (-738.4, -1226.1), "#e0ddd1", "#b2b6b4",
         (-737.83, -1221.61), "f", 1.6, (-731.6, -1209.8), (-728.5, -1249.9), (-730.68, -1221.61), ()),
        ("2846 San Gabriel Street Garage Apartment", (-759.5, -1223.2), "#e0ded2", "#a5aaa7",
         (-768.05, -1227.20), "r", 4.5, (-770.9, -1276.3), (-788.7, -1057.5), (-774.89, -1227.20), ()),
        ("2834 Salado Street Rear Duplex", (-570.4, -1108), "#c6bda8", "#747780",
         (-568.30, -1102.12), "r", 4.5, (-591.3, -1050.7), (-580.6, -1172), (-586.54, -1104.62),
         ((-584.55, -1110.38), (-568.22, -1109.87))),
        ("2830 Salado Street Garage Apartment", (-577.8, -1069.1), "#b9b7aa", "#4b5059",
         (-586.15, -1074.87), "r", 4.5, (-591.3, -1050.7), (-580.6, -1172), (-589.17, -1074.87), ()),
        ("2832 San Gabriel Street Rear Building", (-770.1, -1123.7), "#b7b0a0", "#57554d",
         (-779.08, -1119.70), "r", 4.5, (-770.9, -1276.3), (-788.7, -1057.5), (-783.64, -1119.70), ()),
        ("2818 San Pedro Street Side Building", (-609.1, -997.7), "#b1aa99", "#55544f",
         (-608.94, -993.27), "f", 1.7, (-604.7, -984.2), (-600.2, -1039.2), (-603.96, -993.27), ()),
    ]
    # Rear buildings along the Pearl–San Gabriel and Shoal Crest–San Gabriel alleys.
    alleys = [
        ((-677.9, -1225.3), (-689.2, -1050.7), [
            ("2838 Pearl Street Garage Apartment", (-664.3, -1151.2), "#a7aca0", "#777c7b", (-676.04, -1155.82)),
            ("2836 Pearl Street Rear Building", (-671.6, -1136), "#a9a59b", "#5f6264", (-680.42, -1140.26)),
            ("2832 Pearl Street Rear Building", (-681.2, -1108.2), "#b6b3a8", "#737578", (-681.63, -1112.56)),
            ("905 West 29th Street Rear Building", (-665.8, -1180.1), "#bcbcb1", "#727874", (-674.2, -1184.35)),
            ("2845 San Gabriel Street Rear Building", (-682.1, -1188.4), "#ada493", "#62574e", (-681.91, -1185.46)),
            ("2839 San Gabriel Street Rear Building", (-685.3, -1162), "#aaa899", "#5a605e", (-685.01, -1158.84)),
            ("2837 San Gabriel Street Rear Building", (-686.7, -1145.7), "#b7ad9d", "#61645c", (-686.12, -1142.86)),
            ("2835 San Gabriel Street Rear Building", (-688.5, -1135.3), "#a7ab9e", "#656b61", (-687.99, -1130.91)),
        ]),
        ((-770.9, -1276.3), (-788.7, -1057.5), [
            ("2838 San Gabriel Street Rear Building", (-763.6, -1158.7), "#aaa297", "#636053", (-776.22, -1162.61)),
            ("2836 San Gabriel Street Rear Building", (-771.1, -1148.4), "#b1a18f", "#615a4e", (-777.12, -1152.75)),
            ("2842 San Gabriel Street Rear Building", (-767, -1187.8), "#b8aaa0", "#786757", (-773.88, -1192.52)),
            ("2843 Shoal Crest Avenue Rear Building", (-778.8, -1212.5), "#b4ae9d", "#63635b", (-778.24, -1208.3)),
            ("2845 Shoal Crest Avenue Rear Building", (-777, -1228.8), "#a7a293", "#635e55", (-776.63, -1224.17)),
            ("2841 Shoal Crest Avenue Rear Building", (-778.3, -1196.4), "#b5ada1", "#68675d", (-777.79, -1192.25)),
            ("2837 Shoal Crest Avenue Rear Building", (-786.9, -1164.7), "#b9b8ac", "#747977", (-781.75, -1160.1)),
        ]),
    ]
    # Connect the north mouth to the existing West 29th sidewalk.
    records.append(["r", "f", 1.6, [-676.7, -1231.2, -677.9, -1225.3], ""])
    for start, end, buildings in alleys:
        for name, anchor, wall, roof, entry in buildings:
            fraction = (entry[1] - start[1]) / (end[1] - start[1])
            node = (round(start[0] + (end[0] - start[0]) * fraction, 2), entry[1])
            sites.append((name, anchor, wall, roof, entry, "r", 4.5, start, end, node, ()))
    for name, anchor, wall, roof, entry, kind, width, start, end, node, bends in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13], building[14] = wall, roof, list(entry)
        walkway, = [row for row in records if row[:3] == ["r", kind, width]
                    and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
        vertices = list(zip(walkway[3][::2], walkway[3][1::2]))
        if node not in vertices:
            first, last = sorted((vertices.index(start), vertices.index(end)))
            points = sorted([*vertices[first+1:last], node], key=lambda point: dist(vertices[first], point))
            walkway[3][2*first+2:2*last] = [v for point in points for v in point]
        spur = ["r", "f", 1.20, [v for point in (node, *bends, entry) for v in point], ""]
        if spur not in records:
            records.append(spur)

    # The Shoal Crest alley bends around the corner of the small rear roof.
    start, end, _ = alleys[1]
    alley, = [row for row in records if row[:3] == ["r", "r", 4.5]
              and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
    vertices = list(zip(alley[3][::2], alley[3][1::2]))
    bend = (-777.03, -1188.3)
    if bend not in vertices:
        first = vertices.index(start)
        last = vertices.index(end)
        points = sorted([*vertices[first+1:last], bend], key=lambda point: point[1])
        alley[3][2*first+2:2*last] = [v for point in points for v in point]


def detail_parcel_matched_accessory_buildings(records):
    sites = [
        ("Alpha Delta Pi Salado Side Building", (-541.3, -707.1), "#b4ad9d", "#686569", (-546.5, -697.86)),
        ("French House Co-op Southwest Building", (-646.5, 176), "#a8a6a0", "#716c72", (-645.96, 179.8)),
        ("2831 Pearl Street Garage Apartment", (-590.9, -1094.9), "#b5ac9e", "#514d53", (-590.56, -1089.8)),
        ("1905 David Street Rear Building", (-1020.5, 173.3), "#aaa69f", "#7b7471", (-1029.54, 177.05)),
        ("2840 Shoal Crest Avenue Garage and Workshop", (-862.8, -1180.4), "#a8a597", "#55574f", (-863.79, -1177.3)),
        ("2304 Longview Street Rear Building", (-1127.5, -112.7), "#a2a397", "#57555c", (-1127.06, -108.75)),
        ("1907 Pearl Street Rear Building", (-658.3, 261.3), "#b5aea5", "#777578", (-657.91, 265.65)),
        ("2512 Pearl Street West Rear Building", (-727.5, -492.4), "#b4aba0", "#6f6b73", (-726.96, -488.2)),
        ("1909 David Street Rear Building", (-1021.1, 142.5), "#a5a096", "#5e5758", (-1029.59, 146.3)),
        ("2874 Shoal Crest Avenue Outbuilding", (-878.2, -1160.5), "#a9ab9f", "#9b9f9d", None),
        ("2311 Shoal Creek Boulevard Rear Building", (-1154.6, -134.3), "#a3a294", "#555851", (-1160.28, -136.16)),
        ("1202 West 22½ Street Rear Building", (-1143.3, -98.9), "#a2a297", "#555849", None),
        ("1903 David Street West Outbuilding", (-1024.9, 191.3), "#b1a698", "#66574e", None),
        ("2838 Shoal Crest Avenue Outbuilding", (-855.7, -1161.5), "#a6a194", "#595954", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)

    # The Alpha Delta Pi side building faces its Salado parking court.
    parking_walk = ["r", "f", 1.4, [-550.7, -694.2, -546.2, -695.0, -546.5, -697.86], ""]
    if parking_walk not in records:
        records.append(parking_walk)

    # Tie the 2831 Pearl garage drive into the alley shared with the Salado duplex.
    start, end = (-591.3, -1050.7), (-580.6, -1172)
    alley, = [row for row in records if row[:3] == ["r", "r", 4.5]
              and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
    points = list(zip(alley[3][::2], alley[3][1::2]))
    node = (-587.85, -1089.8)
    if node not in points:
        first, last = sorted((points.index(start), points.index(end)))
        revised = sorted([*points[first+1:last], node], key=lambda point: dist(points[first], point))
        alley[3][2*first+2:2*last] = [value for point in revised for value in point]
    garage_walk = ["r", "f", 1.2, [*node, -590.56, -1089.8], ""]
    if garage_walk not in records:
        records.append(garage_walk)


def detail_west_campus_small_roofs(records):
    sites = [
        ("Neill-Cochran Museum Storage Building", (-871, -171.4), "#b9af97", "#8b6150", (-875.6, -164.21)),
        ("Neill-Cochran Museum Slave Quarters", (-865.4, -163), "#ccc5b5", "#aca698", (-868.4, -162.56)),
        ("2823 Salado Street Rear Building", (-492.5, -1053.7), "#a6a298", "#626361", (-491.96, -1049.6)),
        ("2307 Shoal Creek Boulevard Rear Building", (-1189.7, -116.1), "#ae9b88", "#745c51", (-1188.23, -112.95)),
        ("2831 San Gabriel Street Rear Building", (-699.6, -1106.2), "#b09479", "#875b46", (-692.96, -1101.25)),
        ("2829 San Gabriel Street Rear Building", (-692.2, -1082.6), "#a7a195", "#635950", (-691.21, -1086.4)),
        ("2834 San Gabriel Street Rear Building", (-778.1, -1141.7), "#b4b4a7", "#60665f", (-779.19, -1138.35)),
        ("2830 San Gabriel Street Rear Building", (-770.2, -1103.1), "#b5b1a8", "#838481", (-778.44, -1100.6)),
        ("807 West 28½ Street Rear Building", (-619.2, -999.1), "#bdb5a1", "#8d8778", (-618.81, -995.75)),
        ("2813 Salado Street Rear Building", (-506.3, -951.4), "#a6a59d", "#585656", (-512.19, -947.5)),
        ("2820 Salado Street Rear Building", (-572.2, -990), "#ac9c89", "#645147", None),
        ("2826 San Gabriel Street Rear Building", (-778, -1081.4), "#9f9b91", "#676055", (-785.29, -1079.1)),
        ("2811 Salado Street Rear Building", (-498.6, -920.6), "#b5b9ad", "#828785", (-504.94, -923.7)),
        ("2825 Salado Street Outbuilding", (-493.4, -1065.4), "#a8a8a0", "#6e7377", None),
        ("2311 Shoal Creek Boulevard East Outbuilding", (-1131.5, -124.7), "#a29f94", "#686963", None),
        ("2829 Salado Street Outbuilding", (-505.2, -1099.3), "#a19e94", "#707b7e", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)



def detail_west_campus_midblock_outbuildings(records):
    sites = [
        ("1115 West 22½ Street Rear Building", (-1101.7, -14.9), "#b6ad9c", "#706b63", (-1106.5, -7.51)),
        ("Eden Co-op Rear Building", (-578.2, 251.2), "#b4aea1", "#64615c", (-577.66, 254.2)),
        ("1114 West 22nd Street Rear Building", (-1110.8, 5.8), "#b8b1a1", "#66615e", (-1106.35, -1.49)),
        ("1204 West 22nd Street Rear Building", (-1171.1, 1.1), "#beb9ad", "#a6a6a1", (-1170.16, -2.35)),
        ("2113 San Antonio Street Rear Building", (-320, 156.2), "#bcad95", "#a57b68", (-318.1, 165.24)),
        ("903 Shoal Cliff Court Rear Building", (-674.5, -595.8), "#b7a893", "#a39679", (-667.01, -592.25)),
        ("In-N-Out Burger Service Outbuilding", (-230.9, -703.8), "#c2bbb0", "#e3e1d7", None),
        ("1114 West 22½ Street Rear Building", (-1081.8, -100), "#a6a192", "#777973", (-1085.65, -94.01)),
        ("2201 Leon Street Rear Building", (-968.3, 9.6), "#aaa598", "#706963", (-962.41, 13.25)),
        ("2608 Rio Grande Street Rear Building", (-493, -576.1), "#c1b8a8", "#9b9a91", (-498.3, -578.26)),
        ("2808 San Pedro Street Rear Building", (-619.3, -886.9), "#a4a295", "#726b6a", (-618.71, -884.4)),
        ("2832 Shoal Crest Avenue Outbuilding", (-863.3, -1116.8), "#aa9e8e", "#7d6b63", None),
        ("2810 Salado Street Rear Building", (-576.8, -889.9), "#c2bfb5", "#b2b6b5", None),
        ("2834 Shoal Crest Avenue West Outbuilding", (-873.3, -1135), "#b0afa3", "#747b79", None),
        ("2834 Shoal Crest Avenue East Outbuilding", (-867.6, -1127.9), "#ada595", "#666964", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)



def detail_rancho_rio_court(records):
    # The former OSM outline enclosed the whole lot. City aerials show individual
    # mobile units around its perimeter, with open space under shade sails.
    former, = [row for row in records if row[:2] == ["b", "Rancho Rio Eatery"]]
    base, grade = former[3:5]
    trailers = [
        ([(-521.46, -497.87), (-522.71, -498.73), (-524.11, -497.96), (-524.24, -497.89), (-524.35, -494.55), (-524.44, -491.87), (-521.66, -491.78)], "#deddd1", "#dedfd8"),
        ([(-532.94, -493.91), (-535.94, -494.27), (-536.54, -489.34), (-533.54, -488.98)], "#c1c0b7", "#c8c8bf"),
        ([(-527.51, -488.04), (-533.26, -488.4), (-533.42, -485.83), (-527.66, -485.48)], "#a56b52", "#92928b"),
        ([(-520.1, -487.53), (-526.13, -487.96), (-526.32, -485.22), (-520.29, -484.79)], "#8e9f9a", "#aaa9a2"),
        ([(-512.08, -486.86), (-517.69, -487.11), (-517.8, -484.68), (-512.19, -484.43)], "#c1a28a", "#bab4a6"),
        ([(-504.65, -486.08), (-510.64, -486.35), (-510.75, -483.8), (-510.59, -483.79), (-504.76, -483.53)], "#dfd9cd", "#d7d8d3"),
        ([(-495.53, -485.38), (-502.33, -485.55), (-502.38, -483.27), (-502.39, -483.0), (-495.6, -482.83)], "#b5c5cb", "#dadfd9"),
        ([(-493.45, -489.84), (-494.2, -489.91), (-494.5, -486.79), (-494.01, -486.74), (-492.74, -486.62), (-492.43, -489.74)], "#b4ad95", "#ddd8c5"),
        ([(-492.95, -496.21), (-494.15, -496.31), (-494.54, -491.85), (-493.28, -491.74), (-492.45, -491.67), (-492.06, -496.13)], "#909d95", "#c9c8b7"),
        ([(-496.01, -498.65), (-495.96, -499.11), (-500.75, -499.62), (-500.81, -499.03), (-501.0, -497.3), (-499.95, -497.18), (-500.06, -496.11), (-498.29, -495.92), (-498.18, -496.93), (-496.22, -496.72)], "#b2aca0", "#c8c8bc"),
        ([(-504.6, -499.33), (-510.03, -500.05), (-510.07, -499.76), (-510.37, -497.53), (-502.57, -496.52), (-502.24, -499.02)], "#ddd4bd", "#dfded0"),
        ([(-511.76, -499.89), (-511.72, -500.39), (-516.98, -500.78), (-517.02, -500.31), (-517.11, -499.06), (-511.84, -498.68)], "#695f59", "#aba293"),
        ([(-517.55, -497.16), (-519.79, -497.35), (-520.14, -493.31), (-517.9, -493.11)], "#b7bfbe", "#b8c1bc"),
    ]
    # Put the directory arrival in the open court and join the west sidewalk.
    start, gate, end = (-490.6, -500.1), (-531.0, -503.04), (-559.2, -505.1)
    for road in records:
        if road[:3] != ["r", "f", 2.6]:
            continue
        points = list(zip(road[3][::2], road[3][1::2]))
        for i, (a, b) in enumerate(zip(points, points[1:])):
            if {a, b} == {start, end}:
                road[3][2*i+2:2*i+2] = list(gate)
                break
    visit = [-515.5, -490.3]
    records.append(["r", "f", 1.5, [*gate, -530.7, -497.5, -528.0, -491.4, *visit], ""])
    units = [
        ["b", "Rancho Rio Eatery", "", base, grade, grade+3.05, "rancho-rio-trailer",
         [[v for point in ring for v in point]], [], [], wall, "austin-2025-ortho", None, roof,
         visit if i == 0 else None]
        for i, (ring, wall, roof) in enumerate(trailers)
    ]
    records[records.index(former)] = units[0]
    records.extend(units[1:])


def detail_west_campus_courtyard_buildings(records):
    sites = [
        ("Zeta Beta Tau Southeast Court Building", (-495.1, -861.5), "#c4b9a3", "#bbc0c0", None),
        ("Zeta Beta Tau Northwest Court Building", (-514.1, -882.7), "#c7bba4", "#b1b9b0", None),
        ("1107 West 22nd Street Rear Building", (-1023.7, 63.8), "#b0a598", "#a1a1a0", (-1023.41, 67.5)),
        ("2101 Nueces Street Rear Building", (-397.6, 211.5), "#a7a295", "#555b60", (-397.21, 215.05)),
        ("San Gabriel Square South Outbuilding", (-892.1, -80.3), "#b3aea3", "#9c9b92", None),
        ("2847 Shoal Crest Avenue Outbuilding", (-775.6, -1233.8), "#bcb6ac", "#aaa9a2", None),
        ("2401 Pearl Street Rear Building", (-655.3, -302.2), "#b0a398", "#858886", (-652.25, -301.16)),
        ("2305 Nueces Street Rear Building", (-378.5, -93.7), "#b9b7ab", "#c9cbc4", (-376.31, -87.06)),
        ("605 West 28th Street Outbuilding", (-415.6, -787.3), "#b5b5a9", "#bbbdbe", None),
        ("408 West 21st Street Side Outbuilding", (-299.9, 214.1), "#c3c3b3", "#c4c4b8", None),
        ("407 West 27th Street Rear Building", (-249.5, -569.4), "#b6ad9b", "#8b918a", (-256.94, -568.3)),
        ("21st Street Co-op South Outbuilding", (-616.8, 262.3), "#aca093", "#737875", None),
        ("2206 Rio Grande Street East Outbuilding", (-607, 34.7), "#bdb5a8", "#b8c4c6", None),
        ("913 West 29th Street Outbuilding", (-743.8, -1235.4), "#b3b3a3", "#aeb7b5", None),
        ("501 West 24th Street Parking-Side Outbuilding", (-322.3, -177.8), "#b9b8ad", "#c6cbc5", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)


    records.append(["p", "pitch", "Zeta Beta Tau Basketball Court", [-512.92, -879.94, -502.91, -879.35, -503.42, -856.44, -514.28, -856.64], "basketball", "blue acrylic"])


def detail_remaining_parcel_outbuildings(records):
    sites = [
        ("2874 Shoal Crest Avenue North Outbuilding", (-884, -1196), "#ac9f91", "#635f58", (-884.16, -1192.55)),
        ("2218 Leon Street Rear Building", (-1020.5, -104.7), "#afaa9f", "#66665f", (-1019.61, -108.75)),
        ("1103 West 22½ Street Rear Outbuilding", (-1006.9, -32.9), "#b8b7a8", "#777773", None),
        ("1908 Cliff Street Outbuilding", (-1214.9, 97.8), "#b9b3a2", "#666966", None),
        ("2406 Guadalupe Street Parking-Side Outbuilding", (-256.5, -227.2), "#b2ae9e", "#6e6860", None),
        ("2837 Pearl Street South Outbuilding", (-600.7, -1134.4), "#b6b5aa", "#85908a", None),
        ("919 West 28½ Street Outbuilding", (-798.3, -1043.5), "#b6b3a8", "#696b64", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)

    canopy, = [row for row in records if row[0] == "b" and row[7][0][:2] == [-718, -496.9]]
    canopy[1] = "2512 Pearl Street Parking Canopy"
    canopy[5] = canopy[4] + 2.65
    canopy[6] = "open-carport"
    canopy[13] = "#a6a5a0"

    sparq, = [row for row in records if row[0] == "b" and row[7][0][:2] == [-472.4, -765.9]]
    sparq[1] = "Sparq on Rio"
    # The three small holes are frames on the roof. Keep the large pool courtyard.
    glazed_openings = {(-484.9, -754.5), (-486.1, -739.6), (-487.4, -722.4)}
    sparq[7] = [ring for ring in sparq[7] if tuple(ring[:2]) not in glazed_openings]


def detail_small_surveyed_outbuildings(records):
    # Surveyed small roofs confirmed against historical and recent imagery.
    sites = [
        ("2835 San Gabriel Street Outbuilding", [(-704.9, -1136.84), (-705.16, -1133.49), (-709.16, -1133.8), (-708.9, -1137.15)], 3.04, "#a9aa9f", "#a6a79e", "u"),
        ("Cabo Bob's Rear Service Building", [(-473.15, -1062.26), (-473.34, -1059.38), (-477.59, -1059.65), (-477.4, -1062.53)], 2.78, "#a99d89", "#8b795e", "u"),
        ("Montage Apartments Parking-side Outbuilding", [(-507.4, -937.95), (-507.58, -933.89), (-510.22, -934.0), (-510.05, -938.06)], 3.38, "#aaa298", "#747570", "u"),
        ("2607 Nueces Street Alley Outbuilding", [(-259.64, -600.38), (-259.75, -598.47), (-263.35, -598.67), (-263.24, -600.59)], 2.29, "#a99d8a", "#8d755a", "u"),
        ("2828 Pearl Street Alley Outbuilding", [(-668.58, -1077.09), (-668.77, -1074.47), (-671.94, -1074.69), (-671.76, -1077.31)], 5.19, "#aaa492", "#787068", "u"),
        ("2834 Pearl Street West Outbuilding", [(-675.84, -1123.9), (-675.94, -1121.47), (-679.54, -1121.62), (-679.44, -1124.05)], 4.00, "#b0a89b", "#adafa5", "u"),
        ("2834 Pearl Street East Outbuilding", [(-669.48, -1122.03), (-669.62, -1119.82), (-672.89, -1120.03), (-672.86, -1120.49), (-674.55, -1120.6), (-674.39, -1123.13), (-672.85, -1123.03), (-672.9, -1122.25)], 2.94, "#9a9687", "#6e7066", "u"),
        ("2305 Leon Street Rear Outbuilding", [(-902.39, -169.4), (-902.71, -166.87), (-905.81, -167.27), (-905.49, -169.79)], 2.62, "#a8a394", "#77746d", "u"),
        ("1914 Guadalupe Street Side Building", [(-292.42, 367.41), (-292.58, 369.84), (-294.96, 369.69), (-294.93, 369.23), (-295.74, 369.18), (-295.62, 367.22)], 2.82, "#9f9b91", "#72736d", "u"),
        ("501 West 24th Street Parking-side Outbuilding", [(-352.88, -180.62), (-353.0, -177.5), (-356.32, -177.63), (-356.2, -180.75)], 2.63, "#a59f92", "#666a65", "u"),
        ("2105 San Antonio Street Side Outbuilding", [(-297.51, 173.3), (-297.78, 176.37), (-300.19, 176.16), (-299.92, 173.08)], 2.70, "#aaa69a", "#83857d", "u"),
        ("2606 Guadalupe Street South Outbuilding", [(-217.62, -559.36), (-217.72, -557.75), (-220.82, -557.95), (-220.72, -559.56)], 2.49, "#aba496", "#89897d", "u"),
        ("2606 Guadalupe Street North Outbuilding", [(-218.11, -563.73), (-218.12, -563.62), (-217.55, -563.57), (-217.7, -561.31), (-220.84, -561.53), (-220.68, -563.91)], 3.33, "#a8a194", "#929389", "u"),
        ("2822 Salado Street West Outbuilding", [(-584.11, -1008.08), (-587.02, -1008.11), (-587.0, -1010.52), (-584.05, -1010.5), (-584.1, -1008.41)], 2.27, "#a4a092", "#807b70", "u"),
        ("2822 Salado Street East Outbuilding", [(-584.11, -1008.08), (-584.1, -1008.41), (-584.05, -1010.5), (-584.05, -1010.68), (-584.04, -1010.81), (-580.47, -1010.73), (-580.53, -1007.89), (-584.11, -1007.98)], 3.38, "#a9a397", "#71716a", "u"),
        ('2837 Pearl Street East Outbuilding', [(-589.06, -1137.62), (-589.49, -1133.65), (-592.64, -1134.0), (-592.2, -1137.96)], 3.65, "#aaa9a1", "#8b8d85", "u"),
        ('2831 San Gabriel Street Outbuilding', [(-695.62, -1094.93), (-695.69, -1092.32), (-700.36, -1092.44), (-700.29, -1095.05)], 3.26, "#a9a499", "#71756d", "u"),
        ('2812 Pearl Street Alley Outbuilding', [(-673.84, -998.93), (-674.1, -996.64), (-679.12, -997.26), (-678.84, -999.55)], 3.81, "#a49c8f", "#676b63", "u"),
        ('2300 San Antonio Street Side Outbuilding', [(-349.23, -121.84), (-349.37, -119.58), (-352.52, -119.78), (-352.38, -122.04)], 2.69, "#b1aea5", "#b5b6ac", "u"),
        ('807 West 29th Street Rear Outbuilding', [(-591.2, -1148.02), (-591.45, -1144.86), (-594.06, -1145.06), (-593.81, -1148.22)], 1.96, "#958e7c", "#76796c", "u"),
        ('2438 Guadalupe Street Parking Equipment', [(-214.02, -319.08), (-214.18, -316.65), (-217.24, -316.86), (-217.08, -319.29)], 2.25, "#b9a887", "#d2d1ca", "u"),
        ('Carrington’s Bluff Garden Pavilion', [(-1098.63, 209.88), (-1098.44, 211.25), (-1100.19, 212.6), (-1102.23, 211.76), (-1102.53, 209.58), (-1101.41, 208.71), (-1100.78, 208.22), (-1098.74, 209.06)], 4.52, "#aaa294", "#8c8e83", "open-pavilion"),
        ('1114 West 22½ Street Garden Pavilion', [(-1079.66, -90.96), (-1081.12, -91.4), (-1081.86, -92.73), (-1081.42, -94.2), (-1080.09, -94.93), (-1078.62, -94.5), (-1077.89, -93.16), (-1078.32, -91.7)], 4.68, "#b5afa0", "#737770", "open-pavilion"),
        ("1910 David Street Rear Outbuilding", [(-1112.99, 103.67), (-1115.09, 106.27), (-1117.17, 104.59), (-1115.08, 101.99)], 2.15, "#98968b", "#6b736c", "u"),
        ("2838 Shoal Crest Avenue West Garden Roof", [(-873.75, -1142.2), (-873.91, -1140.53), (-876.36, -1140.76), (-876.21, -1142.42)], 2.40, "#a39c89", "#797567", "u"),
        ("2815 Salado Street Rear Outbuilding", [(-509.46, -956.17), (-508.64, -956.13), (-508.74, -954.14), (-512.65, -954.35), (-512.54, -956.34)], 2.65, "#a69d8c", "#656862", "u"),
        ("2830 Shoal Crest Avenue Garden Outbuilding", [(-857.95, -1089.78), (-858.21, -1086.81), (-862.21, -1087.17), (-861.94, -1090.14)], 3.58, "#a8a293", "#6f746a", "u"),
        ("2609 Salado Street Parking-Side Outbuilding", [(-541.0, -610.34), (-539.4, -610.23), (-539.42, -609.95), (-539.61, -606.93), (-540.04, -606.96), (-542.04, -607.08), (-542.42, -607.11), (-542.22, -610.21), (-542.21, -610.33), (-542.2, -610.41)], 3.31, "#969587", "#77796e", "u"),
        ("2842 Shoal Crest Avenue Storage Outbuilding", [(-855.05, -1194.06), (-855.31, -1191.6), (-858.33, -1191.93), (-858.06, -1194.39)], 2.59, "#aaa293", "#84867b", "u"),
        ("2417 San Antonio Street Parking-Side Unit", [(-265.87, -254.65), (-268.1, -254.82), (-267.74, -259.59), (-265.51, -259.42)], 3.02, "#d2d0c4", "#e1e0d8", "u"),
        ("2834 San Gabriel Street Garden Outbuilding", [(-770.03, -1130.91), (-770.33, -1128.6), (-772.13, -1128.83), (-771.83, -1131.14)], 1.68, "#a19b88", "#797a6d", "u"),
    ]
    for name, outline, height, wall, roof, kind in sites:
        base, grade = site_grade(records, outline)
        ring = [coordinate for vertex in outline for coordinate in vertex]
        records.append(["b", name, "", base, grade, round(grade + height, 2), kind,
                        [ring], [], [], wall, "austin-city-footprint", None, roof])


def detail_north_lamar_frontages(records):
    # Match each original footprint by its first surveyed vertex.
    sites = [
        ("Pease Parkside at 1302 West 24th Street", (-1213.2, -334.1), "#c8c2b4", "#bfc1b8", None),
        ("1905 North Lamar Boulevard", (-1246.4, 205.4), "#c1bba6", "#cdd0c6", None),
        ("Caswell Lofts Northeast Building", (-1274.8, -56.2), "#8d756b", "#c3c6bd", None),
        ("Caswell Lofts Central Building", (-1262.1, -42.4), "#8e776d", "#c4c7bf", None),
        ("2201 North Lamar Rear Building", (-1273.4, 23), "#aeaba2", "#767975", None),
        ("1304 West 22nd Street", (-1257.3, 20.4), "#a9a699", "#625e58", (-1250.66, 21.14)),
        ("1215 West 22½ Street", (-1229.9, -47.7), "#b1a48e", "#756d5e", (-1234.11, -48.64)),
        ("2301 Shoal Creek Boulevard", (-1268.9, -98.1), "#a58b75", "#585b50", (-1260.49, -105.93)),
        ("Goff–Radkey House", (-1219.7, 52.3), "#bcb7a6", "#63635d", (-1226.45, 51.11)),
    ]
    by_anchor = {tuple(row[7][0][:2]): row for row in records if row[0] == "b"}
    for name, anchor, wall, roof, entry in sites:
        building = by_anchor[anchor]
        building[1] = name
        building.extend([None] * (15 - len(building)))
        building[10], building[13] = wall, roof
        if entry is not None:
            building[14] = list(entry)


def detail_historic_aerial_rear_roofs(records):
    sites = [
        ("2311 Longview Street Rear Building", (-1032, -152.8), "#a69c8c", "#82766b", (-1024.31, -155.75)),
        ("Rear Roof between 2828 and 2832 Salado Street", (-567.7, -1067.6), "#b1ab9e", "#626462", (-572.1, -1067.21)),
        ("2839 Shoal Crest Avenue Alley Outbuilding", (-779.3, -1174.7), "#aaa596", "#78756b", None),
        ("2831 Shoal Crest Avenue North Rear Building", (-785.6, -1127.9), "#b0a79a", "#77736a", (-785.16, -1124.05)),
        ("2831 Shoal Crest Avenue South Outbuilding", (-785.6, -1118.3), "#b6b6a9", "#a0aaa9", None),
        ("2833 Shoal Crest Avenue Rear Outbuilding", (-785, -1133.8), "#aca191", "#7b675c", None),
        ("2813 Salado Street Side Roof", (-510.9, -937.3), "#aca69a", "#adb1af", None),
        ("Hardin House West Outbuilding", (-637.9, 32.1), "#b2b3a8", "#9badaf", None),
        ("2833 Pearl Street Outbuilding", (-608.7, -1100.6), "#a39c8c", "#62594f", None),
        ("1208 West 22½ Street Detached Garage", (-1193.8, -88.2), "#aaa397", "#746961", (-1192.71, -93.15)),
        ("1206 West 22½ Street Detached Studio", (-1179, -90.5), "#b6ac9d", "#666762", (-1172.31, -93.75)),
        ("2313 Shoal Creek Boulevard Detached Garage", (-1134.5, -161.9), "#aca493", "#6b655e", (-1139.33, -167.39)),
        ("713 Graham Place Detached Garage", (-607.2, -416.9), "#aca598", "#666460", (-606.56, -415.25)),
        ("909 West 23rd Street Northwest Rear Building", (-769.8, -102.2), "#a9a59d", "#6c6f65", None),
        ("909 West 23rd Street North Outbuilding", (-761.2, -84.5), "#b1aba0", "#77756b", None),
        ("2313 Shoal Creek Boulevard East Outbuilding", (-1124.3, -166.9), "#a9a69d", "#727778", None),
        ("2837 Pearl Street North Outbuilding", (-613.7, -1149.5), "#afafa2", "#92948b", None),
        ("1211 West 22½ Street Rear Outbuilding", (-1212.9, -28.9), "#aaa497", "#795f50", None),
        ("2830 Shoal Crest Avenue Outbuilding", (-876, -1098.7), "#a3a49b", "#757a7d", None),
        ("French House Co-op West Roof Extension", (-650.3, 161.6), "#a8a59a", "#a6a7a0", None),
        ("2105 Pearl Street Rear Outbuilding", (-651.6, 164.8), "#a8a395", "#77756b", None),
        ("South Boundary Building near Longview Terrace", (-1109, -188.3), "#a5a29a", "#746d66", None),
    ]
    for name, anchor, wall, roof, entry in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13] = wall, roof
        if entry:
            building[14] = list(entry)


    canopy, = [row for row in records if row[0] == "b" and row[7][0][:2] == [-488.7, 308.9]]
    canopy[1] = "Nueces Mosque West Canopy"
    canopy[5] = 34.85
    canopy[6] = "open-carport"
    canopy[13] = "#8b8b90"


    carport, = [row for row in records if row[0] == "b" and row[7][0][:2] == [-1153.8, -146.3]]
    carport[1] = "2311 Shoal Creek Boulevard Parking Canopy"
    carport[6] = "open-carport"
    carport.extend([None] * (14-len(carport)))
    carport[13] = "#5e5c54"

    boundary, = [row for row in records if row[0] == "b" and row[1] == "South Boundary Building near Longview Terrace"]
    boundary[5] = 36.25
    boundary[7] = [[-1100.16, -188.34, -1100.58, -182.35, -1108.52, -182.92, -1108.09, -188.91]]
    boundary[11] = "austin-2023"


def detail_west22_robbins_compound(records):
    # The corner house was previously assigned the address of the brick triplex behind it.
    sites = [
        ("1101 West 22nd Street House", (-970.4, 84), "#e4dfca", "#68655e",
         (-976.43, 72.85), "f", 2.6, (-998.1, 64.8), (-959.4, 68.3), (-976.43, 66.76), ()),
        ("1101 West 22nd Street Triplex", (-1006.8, 70.5), "#949790", "#575956",
         (-1001.27, 70.40), "f", 2.6, (-1008.4, 64.2), (-998.1, 64.8), (-1001.27, 64.62), ()),
        ("1918 Robbins Place", (-972.6, 110.9), "#a78c69", "#54524d",
         (-971.27, 104.50), "f", 2.6, (-962.2, 102.3), (-959.4, 68.3), (-962.05, 100.48),
         ((-964.52, 104.50),)),
        ("Robbins Place Garage Row", (-999.2, 112), "#c7c2aa", "#596454",
         (-1007.15, 100.55), "r", 4.5, (-1024.7, 239.9), (-1007.8, 57.8), (-1011.77, 100.55), ()),
        ("1918 Robbins Place Garage Apartment", (-985.5, 90.2), "#d1cbb7", "#645f58",
         (-985.12, 93.00), "f", 2.6, (-962.2, 102.3), (-959.4, 68.3), (-961.08, 88.70),
         ((-978.16, 88.70),)),
    ]
    for name, anchor, wall, roof, entry, kind, width, start, end, node, bends in sites:
        building, = [row for row in records if row[0] == "b" and tuple(row[7][0][:2]) == anchor]
        building[1] = name
        building.extend([None] * (15-len(building)))
        building[10], building[13], building[14] = wall, roof, list(entry)
        sidewalk, = [row for row in records if row[:3] == ["r", kind, width]
                     and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
        vertices = list(zip(sidewalk[3][::2], sidewalk[3][1::2]))
        if node not in vertices:
            first, last = sorted((vertices.index(start), vertices.index(end)))
            points = sorted([*vertices[first+1:last], node], key=lambda point: dist(vertices[first], point))
            sidewalk[3][2*first+2:2*last] = [value for point in points for value in point]
        spur = ["r", "f", 1.2, [value for point in (node, *bends, entry) for value in point], ""]
        if spur not in records:
            records.append(spur)


def detail_parcel_matched_west_campus_houses(records):
    # Geometry anchors come from individual City outlines checked against the parcel and aerial.
    sites = [
        ("1914 David Street", (-1085.3, 86.3), "#b6aa91", "#858788",
         (-1081.48, 80.35), 1.7, (-1076.6, 95.5), (-1074.2, 63.8), (-1075.45, 80.35), ()),
        ("1914 David Street Garage Apartment", (-1121.3, 77.9), "#c1b7a5", "#77746a",
         (-1125.30, 75.20), 4.5, (-1132.4, 87.6), (-1129.1, 54.9), (-1131.15, 75.20), ()),
        ("1907 Cliff Street", (-1172.5, 115.7), "#c7bca4", "#717577",
         (-1185.52, 123.17), 7, (-1195.2, 111), (-1197.1, 125.7), (-1196.77, 123.17), ()),
        ("2305 Longview Street", (-1065, -104.7), "#dbd8c7", "#756b61",
         (-1074.28, -108.94), 2.6, (-1098.6, -107.7), (-1090.5, -124.6), (-1095.43, -114.31),
         ((-1084.90, -112.55),)),
        ("2305 Longview Street Rear House", (-1036.3, -113), "#d2ccbb", "#666461",
         (-1044.72, -108.27), 2.6, (-1098.6, -107.7), (-1090.5, -124.6), (-1092.96, -119.46),
         ((-1079.3, -120.6), (-1074.2, -119.75), (-1060.3, -117.3), (-1048.9, -116.85))),
        ("2309 Shoal Creek Boulevard", (-1174.9, -136.2), "#e5e3dc", "#5a605e",
         (-1180.76, -133.68), 8, (-1201.5, -142), (-1191.3, -148.4), (-1196.63, -145.06),
         ((-1188.14, -141.0),)),
        ("2313 Shoal Creek Boulevard", (-1139.4, -170), "#657468", "#62695f",
         (-1153.12, -173.23), 4.5, (-1169.2, -186.9), (-1125, -182.2), (-1151.81, -185.05),
         ((-1155.27, -179.1),)),
    ]
    for name, anchor, wall, roof, entry, width, start, end, node, bends in sites:
        house, = [row for row in records if row[0] == "b"
                  and (row[1] == name or (not row[1] and tuple(row[7][0][:2]) == anchor))]
        house[1] = name
        house.extend([None] * (15-len(house)))
        house[10], house[13], house[14] = wall, roof, list(entry)
        paths = [row for row in records if row[0] == "r" and row[1] in ("r", "f") and row[2] == width
                 and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
        if not paths:
            raise ValueError(f"No connecting street or sidewalk for {name}")
        for path in paths:
            vertices = list(zip(path[3][::2], path[3][1::2]))
            if node in vertices:
                continue
            first, last = vertices.index(start), vertices.index(end)
            if first > last:
                first, last = last, first
            ordered = sorted([*vertices[first+1:last], node], key=lambda point: dist(vertices[first], point))
            path[3][2*first+2:2*last] = [c for point in ordered for c in point]
        spur = ["r", "f", 1.2, [c for point in (node, *bends, entry) for c in point], ""]
        if spur not in records:
            records.append(spur)


def detail_surveyed_west_campus_houses_and_shops(records):
    # Each approach meets a surveyed street frontage and an existing public walk.
    sites = [
        ("1113 West 22nd Street", (-1112.6, 66.6), "#bdbdb0", "#74746d", (-1115.6, 58.58),
         (-1103.8, 56.4), (-1129.3, 53.8), (-1115.65, 55.19), 38.0),
        ("1208 West 22½ Street", (-1198.2, -86.9), "#e7e4d9", "#685f56", (-1205.0, -77.23),
         (-1182, -68.6), (-1223.1, -71.8), (-1205.53, -70.43), None),
        ("1900 Pearl Street", (-722.8, 288.9), "#9e7059", "#616059", (-730.85, 308.45),
         (-752.6, 309.6), (-712.1, 322.8), (-730.85, 316.69), None),
        ("2210 Nueces Street", (-449.2, -8.8), "#cab082", "#9c8f79", (-437.18, -13.68),
         (-435.2, 12.9), (-431.75, -36.62), (-433.34, -13.68), None),
        ("2512 Pearl Street", (-704.4, -490.5), "#cfc6ae", "#8a8981", (-702.72, -488.95),
         (-693.43, -504.2), (-696.7, -468.6), (-694.83, -488.95), None),
        ("2301 Rio Grande Street Building A", (-488.4, -89.1), "#c5b681", "#6a675c", (-497.1, -73.33),
         (-510.7, -70.2), (-473.1, -67.3), (-497.49, -69.18), None),
        ("2301 Rio Grande Street Building B", (-472.3, -76.5), "#d3ba7e", "#696664", (-478.05, -70.68),
         (-510.7, -70.2), (-473.1, -67.3), (-478.28, -67.70), None),
        ("915 West 24th Street Shops", (-777.4, -206.8), "#e4e2d6", "#83817d", (-788.85, -208.33),
         (-804.2, -221.7), (-763.4, -218.3), (-789.88, -220.51), None),
    ]
    for name, start, wall, roof, entry, _, _, node, corrected_top in sites:
        row, = [r for r in records if r[0] == "b"
                and (r[1] == name or (not r[1] and tuple(r[7][0][:2]) == start))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[10], row[13], row[14] = wall, roof, list(entry)
        if corrected_top is not None:
            row[5] = corrected_top
        path = ["r", "f", 1.20, list(node + entry), ""]
        if path not in records:
            records.append(path)

    segments = {}
    for _, _, _, _, _, start, end, node, _ in sites:
        segments.setdefault((start, end), []).append(node)
    for (start, end), nodes in segments.items():
        walk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and {start, end} <= set(zip(r[3][::2], r[3][1::2]))]
        vertices = list(zip(walk[3][::2], walk[3][1::2]))
        if all(node in vertices for node in nodes):
            continue
        first, last = vertices.index(start), vertices.index(end)
        before = vertices[first+1:last]
        ordered = sorted(set([*before, *nodes]), key=lambda p: dist(start, p))
        walk[3][2*first+2:2*last] = [c for point in ordered for c in point]


def detail_san_gabriel_pearl_and_villas(records):
    sites = [
        ("2110 San Gabriel Street", (-853, 83.4), "#b5bb90", "#635e55",
         (-844.7, 78.5), [(-848.20, 82.25), (-851.85, 87.05)]),
        ("1907 Pearl Street", (-671.2, 274.1), "#e9e3cf", "#55554d",
         (-691.53, 267.3), [(-690.9, 267.1)]),
        ("Villas on 24th", None, "#d8d8ce", "#4a7379",
         (-492.4, -194.37), [(-492.62, -193.08)]),
    ]
    for name, start, wall, roof, node, approach in sites:
        row, = [r for r in records if r[0] == "b"
                and (r[1] == name or (not r[1] and tuple(r[7][0][:2]) == start))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[10], row[13], row[14] = wall, roof, list(approach[-1])
        if name == "2110 San Gabriel Street":
            # One porch and roof model replaces the raw lidar step tier.
            row[5], row[8] = 46.6, []
        if name == "Villas on 24th":
            grade = row[4]
            tower = [(-496.2, -190.4), (-464.0, -187.6), (-466.7, -158.0), (-498.9, -160.8)]
            crown = [(-493.8, -187.8), (-465.4, -185.4), (-467.1, -164.8), (-495.5, -167.2)]
            row[5] = grade + 12.54
            row[8] = [
                [row[5], grade + 85.6, [[survey.flat(tower)]]],
                [grade + 85.6, grade + 94.1, [[survey.flat(crown)]]],
            ]
        path = ["r", "f", 1.2, [value for point in [node, *approach] for value in point], ""]
        if path not in records:
            records.append(path)

    for start, end, node in [
        ((-692.3, 277.6), (-691.0, 260.3), sites[1][4]),
        ((-498.9, -195.1), (-475.7, -192.5), sites[2][4]),
    ]:
        walk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and {start, end} <= set(zip(r[3][::2], r[3][1::2]))]
        vertices = list(zip(walk[3][::2], walk[3][1::2]))
        if node not in vertices:
            offset = 2*vertices.index(end)
            walk[3][offset:offset] = node


def detail_pizza_press_and_north_housing(records):
    sites = [
        ("The Pizza Press", (-245.4, -516.9), "#efede5", "#96928a",
         (-251.0, -494.72), [(-251.0, -502.6)]),
        ("2800 San Pedro Street Duplex", (-622.3, -827), "#b4c9cf", "#3a3c40",
         (-618.1, -815.7), [(-619.1, -823.1), (-622.8, -825.6)]),
        ("Rio Heights Condominiums", (-383.7, -922.9), "#dbdad2", "#848782",
         (-440.84, -909.2), [(-430.5, -912.0), (-416.5, -912.0), (-412.3, -914.8)]),
    ]
    for name, first, wall, roof, node, approach in sites:
        row, = [r for r in records if r[0] == "b"
                and (r[1] == name or (not r[1] and tuple(r[7][0][:2]) == first))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[10], row[11], row[13], row[14] = wall, "austin-2025-ortho", roof, list(approach[-1])
        path = ["r", "f", 1.25, [v for point in [node, *approach] for v in point], ""]
        if path not in records:
            records.append(path)

    for start, end, node, width in [
        ((-323.4, -500.1), (-246.7, -494.4), sites[0][4], 2.6),
        ((-441.3, -903.3), (-439.9, -921.3), sites[2][4], 1.7),
    ]:
        walk, = [r for r in records if r[:3] == ["r", "f", width]
                 and {start, end} <= set(zip(r[3][::2], r[3][1::2]))]
        vertices = list(zip(walk[3][::2], walk[3][1::2]))
        if node not in vertices:
            offset = 2*vertices.index(end)
            walk[3][offset:offset] = node


def detail_longview_and_mark_twain(records):
    # Approach spurs meet Longview Street or the lane behind West 22nd.
    sites = [
        ("2309 Longview Street Duplex", (-1041, -134.9), "#d9d5c8", "#6b625a",
         (-1073.2, -145), (-1070.9, -154.5), (-1073.2, -145),
         [(-1062, -143.95), (-1055.35, -143.42)]),
        ("2313 Longview Condominiums", (-1039, -187.8), "#bcb39c", "#55505a",
         (-1069.96, -163.91), (-1061.4, -249.7), (-1068.10, -182.55),
         [(-1056.3, -182.40), (-1045.15, -181.7)]),
        ("Mark Twain Condominiums", (-1037.2, 9.8), "#9e8b78", "#bcbab0",
         (-981.9, 6.7), (-1093.4, -3.37), (-1055.7, .04),
         [(-1056.3, 10.5), (-1053.53, 18.9)]),
    ]
    for name, first, wall, roof, start, end, node, approach in sites:
        row, = [r for r in records if r[0] == "b"
                and (r[1] == name or (not r[1] and tuple(r[7][0][:2]) == first))]
        row[1] = name
        row.extend([None] * (15-len(row)))
        row[10], row[11], row[13], row[14] = wall, "austin-2025-ortho", roof, list(approach[-1])
        road, = [r for r in records if r[:3] in (["r", "r", 8], ["r", "r", 4.5])
                 and {start, end} <= set(zip(r[3][::2], r[3][1::2]))]
        vertices = list(zip(road[3][::2], road[3][1::2]))
        if node not in vertices:
            if vertices.index(end) != vertices.index(start) + 1:
                raise ValueError(f"Unexpected route subdivision at {name}")
            offset = 2*vertices.index(end)
            road[3][offset:offset] = node
        path = ["r", "f", 1.5, [v for point in [node, *approach] for v in point], ""]
        if path not in records:
            records.append(path)


def detail_hole_in_the_wall(records):
    main_name, rear_name = "Hole in the Wall", "Calamity at Hole in the Wall"
    main = next((r for r in records if r[:2] == ["b", main_name]), None)
    if main is None:
        main, = [r for r in records if r[0] == "b" and not r[1]
                 and r[7][0][:2] == [-202.8, -442.2]]

    # City footprint edges with a shared boundary through the roof connector.
    dividing_wall = [(-227.8, -444.8), (-228.75, -434.2)]
    front_outline = [
        (-202.8, -442.2), (-203.9, -431.7), (-209.17, -432.23),
        (-209.26, -433.20), (-223.13, -434.43), dividing_wall[1], dividing_wall[0],
    ]
    rear_outline = [
        dividing_wall[0], (-233.06, -445.54), (-252.63, -447.63), (-253.20, -440.94),
        (-255.34, -441.09), (-255.76, -436.14), (-234.87, -434.37), dividing_wall[1],
    ]
    rear_entry = (-253.95, -443.10)
    rear = ["b", rear_name, "", 38.6, 40.8, 45.7, "u", [survey.flat(rear_outline)], [], [],
            "#8c6452", "austin-2025-ortho", None, "#bdbbb3", list(rear_entry)]
    main[1] = main_name
    main[7] = [survey.flat(front_outline)]
    main.extend([None] * (15-len(main)))
    main[10], main[11], main[14] = "#665744", "austin-2025-ortho", [-202.1, -437.25]
    records[:] = [r for r in records if r[:2] != ["b", rear_name]]
    records.append(rear)

    routes = [
        ((-253.7, -478.9), (-258.5, -425.3), (-256.91, -443.10), rear_entry),
        ((-196.6, -472.1), (-200.8, -426.1), (-199.78, -437.25), tuple(main[14])),
    ]
    for start, end, node, entry in routes:
        sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                     and {start, end} <= set(zip(r[3][::2], r[3][1::2]))]
        points = list(zip(sidewalk[3][::2], sidewalk[3][1::2]))
        if node not in points:
            if points.index(end) != points.index(start) + 1:
                raise ValueError("Unexpected sidewalk subdivision at Hole in the Wall")
            offset = points.index(end) * 2
            sidewalk[3][offset:offset] = node
        spur = ["r", "f", 1.3, list(node + entry), ""]
        if spur not in records:
            records.append(spur)


def detail_three_west_campus_apartments(records):
    # Each route meets the existing public sidewalk or driveway beside the building.
    sites = [
        ("Continental Flats", (-925.3, -115.4), (-932.0, -117.7), "#b6aa94", "#65615e",
         (-820.7, -118.9), (-967.1, -131.9), (-932.0, -128.78), "West 23rd Street"),
        ("Pearl at 22½ Condominiums", (-692.4, -43.5), (-701.4, -31.1), "#c3a381", "#69645f",
         (-717.7, -29.8), (-684.4, -27.3), (-701.4, -28.58), ""),
        ("San Gabriel West Condominiums", (-796, 226.6), (-815.3, 238.6), "#b6ad95", "#554b46",
         (-757.4, 246.7), (-850.9, 237.8), (-815.3, 241.19), ""),
    ]
    for name, first, entry, wall, roof, start, end, junction, street in sites:
        building, = [row for row in records if row[0] == "b" and
                     (row[1] == name or (not row[1] and tuple(row[7][0][:2]) == first))]
        building[1] = name
        building.extend([None] * (15 - len(building)))
        building[10], building[11], building[13], building[14] = wall, "austin-2025-ortho", roof, list(entry)

        route, = [row for row in records if row[0] == "r" and row[4] == street
                  and {start, end} <= set(zip(row[3][::2], row[3][1::2]))]
        vertices = list(zip(route[3][::2], route[3][1::2]))
        if junction not in vertices:
            if vertices.index(end) != vertices.index(start) + 1:
                raise ValueError(f"Unexpected route subdivision at {name}")
            offset = vertices.index(end) * 2
            route[3][offset:offset] = junction
        spur = ["r", "f", 1.5, list(junction + entry), ""]
        if spur not in records:
            records.append(spur)
        if name == "San Gabriel West Condominiums":
            # The alley crosses the mapped San Gabriel sidewalk at this node.
            sidewalk_node = (-842.6, 238.6)
            if sidewalk_node not in set(zip(route[3][::2], route[3][1::2])):
                offset = list(zip(route[3][::2], route[3][1::2])).index(end) * 2
                route[3][offset:offset] = sidewalk_node


def detail_the_chimneys(records):
    name = "The Chimneys"
    row, = [r for r in records if r[0] == "b" and
            (r[1] == name or (not r[1] and r[7][0][:2] == [-514.2, -334.5]))]
    entry = (-523.7, -350.0)
    row[1] = name
    row.extend([None] * (15 - len(row)))
    row[10], row[11], row[13], row[14] = "#b8ad98", "austin-2025-ortho", "#c8c6bc", list(entry)

    sidewalk, = [r for r in records if r[:3] == ["r", "f", 2.6]
                 and r[3][:2] == [-602, -357.5] and r[3][-2:] == [-501.6, -350.3]]
    junction = (-523.7, -352.27)
    if junction not in set(zip(sidewalk[3][::2], sidewalk[3][1::2])):
        sidewalk[3][-2:-2] = junction
    spur = ["r", "f", 1.3, list(junction + entry), ""]
    if spur not in records:
        records.append(spur)


def add_avalon_pointe(records):
    # Georeferenced from the parcel corners on the first-floor plan (SP-2022-0218C.SH).
    outline = [
        (-253.16, -562.69), (-247.82, -562.19), (-247.73, -563.13),
        (-240.78, -562.48), (-240.86, -561.61), (-232.45, -560.82),
        (-232.61, -559.05), (-231.12, -558.91), (-233.20, -536.40),
        (-237.78, -532.47), (-240.62, -529.81), (-240.95, -526.31),
        (-255.58, -527.68), (-255.24, -531.37), (-256.05, -531.45),
    ]
    name = "Avalon Pointe"
    base, grade = site_grade(records, outline)
    # Nine rows of residential windows are visible above the street-level base.
    roof = round(grade + 30.1, 2)
    entry = (-238.0, -531.1)
    row = ["b", name, "", base, grade, roof, "u", [survey.flat(outline)], [], [],
           "#dedbd0", "austin-site-plan-2025", None, "#8b8a7e", list(entry)]
    records[:] = [r for r in records if r[:2] != ["b", name]]
    records.append(row)
    # Tie the public Hume Place bend to the existing east-end pedestrian link.
    street, = [r for r in records if r[0] == "r" and r[4] == "Hume Place"]
    node = (-237.30, -530.30)
    junction = (-193.60, -529.70)
    vertices = set(zip(street[3][::2], street[3][1::2]))
    if node not in vertices or tuple(street[3][-2:]) != (-182.2, -528.7):
        raise ValueError("Missing Hume Place access segment")
    if junction not in vertices:
        street[3][-2:-2] = junction
    spur = ["r", "f", 1.35, list(node + entry), ""]
    if spur not in records:
        records.append(spur)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("campus", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    records = json.loads(args.campus.read_text())
    base, grade = site_grade(records, SINCLAIR)
    roof = round(grade + 21.5, 1)
    outline = [coordinate for point in SINCLAIR for coordinate in point]
    records = remove_solid_shell_canopy(remove_obsolete_solids(records))
    add_avalon_pointe(records)
    detail_the_chimneys(records)
    detail_three_west_campus_apartments(records)
    detail_hole_in_the_wall(records)
    detail_upper_west_campus_rear_housing(records)
    detail_parcel_matched_accessory_buildings(records)
    detail_west_campus_small_roofs(records)
    detail_west_campus_midblock_outbuildings(records)
    detail_rancho_rio_court(records)
    detail_west_campus_courtyard_buildings(records)
    detail_remaining_parcel_outbuildings(records)
    detail_historic_aerial_rear_roofs(records)
    detail_north_lamar_frontages(records)
    detail_small_surveyed_outbuildings(records)
    detail_leon_rio_and_west_side_housing(records)
    detail_west_22_cottages(records)
    detail_parkside_and_west_mlk_office(records)
    detail_west22_robbins_compound(records)
    detail_parcel_matched_west_campus_houses(records)
    detail_surveyed_west_campus_houses_and_shops(records)
    detail_san_gabriel_pearl_and_villas(records)
    detail_pizza_press_and_north_housing(records)
    detail_longview_and_mark_twain(records)
    correct_avia_footprint(records)
    correct_nine_footprint(records)
    correct_standard_footprint(records)
    correct_union_on_san_antonio(records)
    correct_central_campus_footprints(records)
    name_quarters_complex(records)
    correct_2400_nueces(records)
    correct_rambler(records)
    correct_union_on_24th(records)
    correct_castilian(records)
    correct_mark_austin(records)
    correct_san_antonio_and_nueces_houses(records)
    correct_west_25th_houses(records)
    add_guadalupe_retail_sidewalk_nodes(records)
    correct_saint_austin_school(records)
    correct_saint_austin_church(records)
    correct_surveyed_outlines(records)
    connect_shoal_cliff(records)
    correct_west_24th_storefronts(records)
    correct_victory_lap_neighbors(records)
    correct_block_on_25th(records)
    identify_block_properties(records)
    identify_lone_star_lofts(records)
    split_san_gabriel_condos(records)
    correct_regents_west_26(records)
    correct_centennial(records)
    correct_coop_garage(records)
    correct_walter_webb_hall(records)
    correct_guadalupe_2500_storefronts(records)
    correct_otis_hotel(records)
    correct_tradition_on_rio(records)
    correct_nine_at_rio(records)
    correct_villas_on_nueces(records)
    connect_west_22nd_houses(records)
    separate_pearl_and_west_22nd(records)
    rebuild_west_22nd_apartments(records)
    connect_white_springfield_house(records)
    connect_historic_verandas(records)
    connect_west_26th_apartments(records)
    connect_pearl_and_presbyterian(records)
    connect_guadalupe_fuel_store(records)
    correct_mockingbird_saloon(records)
    correct_taos_coop(records)
    correct_small_alley_buildings(records)
    correct_guadalupe_in_n_out(records)
    detail_guadalupe_2712_to_2718(records)
    detail_dirty_martins(records)
    detail_dos_rios(records)
    detail_upper_nueces(records)
    detail_wedgewood_and_pendexter(records)
    detail_nueces_28th_corner(records)
    detail_hemphill_park(records)
    detail_pearl_and_san_gabriel(records)
    detail_pearl_and_rio_grande(records)
    detail_salado_frontages(records)
    detail_pearl_frontages(records)
    detail_northwest_frontages(records)
    detail_pedro_rio_and_west_29th(records)
    detail_san_pedro_apartments(records)
    detail_pearl_and_vintage(records)
    correct_small_building_outlines(records)
    detail_san_gabriel_and_leon(records)
    detail_david_and_west_22nd(records)
    rebuild_west_22nd_survey_houses(records)
    add_icon_tower(records)
    detail_yugo_ruckus(records)
    detail_lower_west_campus_towers(records)
    connect_tower_entrances(records)
    correct_historic_nueces_frontages(records)
    connect_west_campus_civic_buildings(records)
    detail_west_campus_offices(records)
    detail_leon_and_west_26th(records)
    detail_hotel_ella(records)
    detail_rio_grande_at_26th(records)
    detail_icc_cooperatives(records)
    detail_graham_place(records)
    detail_san_gabriel_south(records)
    detail_longview_and_cliff(records)
    detail_south_campus_condos(records)
    detail_robbins_and_west_21st(records)
    detail_ubc_and_park_place(records)
    connect_piazza_navona_and_tri_delta(records)
    detail_salado_apartment_block(records)
    connect_three_courtyard_properties(records)
    detail_guadalupe_2801(records)
    detail_guadalupe_2828(records)
    correct_addressed_footprints(records)
    name_gold_dollar_building(records)
    records = [row for row in records if row[:2] != ["b", "The Sinclair"]]
    records.append(["b", "The Sinclair", "", base, grade, roof, "u",
                    [outline], [], [], "#c7bfb0", "austin-2025-ortho"])
    args.output.write_text(json.dumps(records, separators=(",", ":")))
    print(f"The Sinclair: grade {grade:g} m, roof {roof:g} m in simulator coordinates")


if __name__ == "__main__":
    main()
