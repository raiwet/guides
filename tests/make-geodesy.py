"""Makes docs/utm-geodesy/assets/js/canada.js: how high the geoid is, and how far NAD27 is from NAD83, across Canada.

From Natural Resources Canada's CGG2013a geoid and NTv2 grid (Open Government Licence - Canada), as GeoTIFFs from
github.com/OSGeo/PROJ-data (ca_nrc). Needs pyproj and numpy. Run it as: python3 make-geodesy.py <folder with the two .tif files>
It prints how far off the small tables are from the full ones.
"""
import random, sys
from pathlib import Path
import numpy as np
from pyproj import Transformer

FOLDER = Path(sys.argv[1]).resolve()
GEOID = Transformer.from_pipeline(f"+proj=pipeline +step +proj=unitconvert +xy_in=deg +xy_out=rad +step +inv +proj=vgridshift +grids={FOLDER}/ca_nrc_CGG2013an83.tif +step +proj=unitconvert +xy_in=rad +xy_out=deg")
SHIFT = Transformer.from_pipeline(f"+proj=pipeline +step +proj=unitconvert +xy_in=deg +xy_out=rad +step +proj=hgridshift +grids={FOLDER}/ca_nrc_ntv2_0.tif +step +proj=unitconvert +xy_in=rad +xy_out=deg")
SOUTH, NORTH, WEST, EAST = 41, 84, -142, -48

def geoid(lat, lon):
    z = GEOID.transform(lon, lat, 0)[2]
    return z if np.isfinite(z) else None  # below the ellipsoid, so below zero, nearly everywhere in Canada
def shift(lat, lon):  # arc-seconds, north and east
    x, y = SHIFT.transform(lon, lat)
    return ((y - lat) * 3600, (x - lon) * 3600) if np.isfinite(x) else (None, None)

def table(pick, times, step):
    rows = []
    for lat in range(SOUTH, NORTH + 1, step):
        rows.append([(lambda v: "" if v is None else str(round(v * times)))(pick(lat, lon)) for lon in range(WEST, EAST + 1, step)])
    return rows
packed = lambda rows: ";".join(",".join(row) for row in rows)
step = 1
heights = table(geoid, 10, step); north = table(lambda a, b: shift(a, b)[0], 100, step); east = table(lambda a, b: shift(a, b)[1], 100, step)

def at(rows, times, lat, lon):
    r, c = (lat - SOUTH) / step, (lon - WEST) / step; i, j = int(r), int(c); a, b = r - i, c - j
    corners = [rows[i][j], rows[i][j + 1], rows[i + 1][j], rows[i + 1][j + 1]]
    if "" in corners: return None
    p, q, s, t = (int(v) / times for v in corners)
    return (p * (1 - b) + q * b) * (1 - a) + (s * (1 - b) + t * b) * a

random.seed(1)
for name, box in {"Saskatchewan": (49, 60, -110, -101.5), "Southern Canada": (43, 60, -135, -55), "The north": (60, 80, -140, -65)}.items():
    off, moved = [], []
    for _ in range(3000):
        lat, lon = random.uniform(*box[:2]), random.uniform(*box[2:])
        full, small = geoid(lat, lon), at(heights, 10, lat, lon)
        if full is not None and small is not None: off.append(abs(full - small))
        (n, e), a, b = shift(lat, lon), at(north, 100, lat, lon), at(east, 100, lat, lon)
        if n is not None and a is not None and b is not None: moved.append(np.hypot((n - a) * 30.9, (e - b) * 30.9 * np.cos(np.radians(lat))))
    print(name, "geoid", np.percentile(off, [50, 95, 100]).round(2), "NAD27", np.percentile(moved, [50, 95, 100]).round(2))

Path("../docs/utm-geodesy/assets/js/canada.js").write_text(f"""// The geoid and NAD27 across Canada, every degree. Made by tests/make-geodesy.py from Natural Resources Canada's CGG2013a and NTv2
// grids: don't edit it by hand. Contains information licensed under the Open Government Licence - Canada.
// Rows go north from south, and values go east from west. GEOID is tenths of a metre above the NAD83 ellipsoid. NORTH and EAST are
// what to add to NAD27 to get NAD83, in hundredths of a second of latitude and longitude. Empty is off the grid.
const Canada = {{
	south: {SOUTH}, west: {WEST},
	GEOID: '{packed(heights)}',
	NORTH: '{packed(north)}',
	EAST: '{packed(east)}',
}};
""", encoding="utf8")
