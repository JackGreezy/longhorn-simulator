"""Measure roof colors from the January 2025 Austin orthophoto.

The package stores a single RGB color per measured footprint. The image is a
source for roof color only. Wall textures and roof geometry are independent.
"""
import argparse
from importlib import import_module
import json
from pathlib import Path

import numpy as np
from PIL import Image
from shapely import contains_xy
from shapely.geometry import Polygon

survey = import_module("extend-west-campus")


def sample_roof(polygon, image, bounds):
    if not polygon.is_valid or polygon.area < 10:
        return None
    core = polygon.buffer(-min(2, polygon.area ** 0.5 * 0.12))
    if core.is_empty:
        return None
    height, width, _ = image.shape
    west, north, east, south = bounds
    sx, sz = (east - west) / width, (south - north) / height
    x0, z0, x1, z1 = core.bounds
    ix0, iz0 = max(0, int((x0 - west) / sx)), max(0, int((z0 - north) / sz))
    ix1, iz1 = min(width, int((x1 - west) / sx) + 1), min(height, int((z1 - north) / sz) + 1)
    if ix1 <= ix0 or iz1 <= iz0:
        return None
    x = west + (np.arange(ix0, ix1) + 0.5) * sx
    z = north + (np.arange(iz0, iz1) + 0.5) * sz
    pixels = image[iz0:iz1, ix0:ix1][contains_xy(core, x[None, :], z[:, None])]
    if len(pixels) < 16:
        return None
    red, green, blue = pixels.T.astype(int)
    foliage = (green > red * 1.06) & (green > blue * 1.12)
    shadow = pixels.mean(axis=1) < 44
    usable = pixels[~(foliage | shadow)]
    if len(usable) < max(16, len(pixels) * 0.60):
        return None
    rgb = np.median(usable, axis=0).astype(int)
    return "#" + "".join(f"{c:02x}" for c in rgb)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("campus", type=Path)
    parser.add_argument("image", type=Path)
    parser.add_argument("metadata", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    metadata = json.loads(args.metadata.read_text())
    extent = metadata["extent"]
    west, north = survey.local(extent["xmin"], extent["ymax"])
    east, south = survey.local(extent["xmax"], extent["ymin"])
    with Image.open(args.image) as source:
        if source.size != (metadata["width"], metadata["height"]):
            raise ValueError("Image dimensions do not match export metadata")
        image = np.asarray(source.convert("RGB"))
    records = json.loads(args.campus.read_text())
    covered = measured = 0
    for row in records:
        if row[0] != "b" or row[2]:
            continue
        shell, *holes = [list(zip(ring[::2], ring[1::2])) for ring in row[7]]
        polygon = Polygon(shell, holes)
        if not survey.WEST_CAMPUS.covers(polygon.representative_point()):
            continue
        covered += 1
        color = sample_roof(polygon, image, (west, north, east, south))
        if color:
            row.extend([None] * max(0, 14 - len(row)))
            row[13] = color
            measured += 1
    args.output.write_text(json.dumps(records, separators=(",", ":")))
    print(f"Measured roof colors for {measured} of {covered} West Campus models")


if __name__ == "__main__":
    main()
