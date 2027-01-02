"""Makes tests/fixtures-geostatistics.json: answers from PyKrige and GSTools, to check the Geostatistics Guide's sums (field.js) against.
Run it by hand, and only when the sums change: pip install pykrige gstools, then python3 tests/make-geostatistics.py"""
import json, pathlib
import numpy as np, gstools as gs
from pykrige.ok import OrdinaryKriging
from pykrige.uk import UniversalKriging

rng = np.random.default_rng(5); n = 24
x, y = rng.uniform(0, 1000, n).round(1), rng.uniform(0, 1000, n).round(1)
v = (20 + 0.01 * x + 4 * np.sin(x / 200) + 3 * np.cos(y / 260) + rng.normal(0, 1, n)).round(2)
tx, ty = np.array([500.0, 120.0, 940.0, 333.0]), np.array([500.0, 880.0, 60.0, 710.0]); out = {"samples": [[float(a), float(b), float(c)] for a, b, c in zip(x, y, v)], "targets": [[float(a), float(b)] for a, b in zip(tx, ty)], "cases": []}
# PyKrige's exponential and gaussian: 1 - exp(-3h/r), and 1 - exp(-(h / (4r/7))^2), so the gaussian's range is changed to match
for shape, name, factor in [("spherical", "spherical", 1), ("exponential", "exponential", 1), ("gaussian", "gaussian", 7 / 4 / np.sqrt(3))]:
    for nugget in (0.5, 2.0):
        par = {"psill": 9.0, "range": 420.0 * factor, "nugget": nugget}
        ok = OrdinaryKriging(x, y, v, variogram_model=name, variogram_parameters=par); z, s = ok.execute("points", tx, ty); out["cases"].append({"way": "ordinary", "shape": shape, "nugget": nugget, "sill": 9, "range": 420, "values": list(map(float, z)), "variances": list(map(float, s))})
        uk = UniversalKriging(x, y, v, variogram_model=name, variogram_parameters=par, drift_terms=["regional_linear"]); z, s = uk.execute("points", tx, ty); out["cases"].append({"way": "trend", "shape": shape, "nugget": nugget, "sill": 9, "range": 420, "values": list(map(float, z)), "variances": list(map(float, s))})
# Longer one way, and simple kriging, from GSTools. Its angle is counterclockwise from east, and a bearing of 30 is 60 from east
model = gs.Spherical(dim=2, var=9, len_scale=[500, 200], nugget=1, angles=np.radians(60))
for way, k in [("turned", gs.krige.Ordinary(model, [x, y], v)), ("simple", gs.krige.Simple(model, [x, y], v, mean=22))]:
    z, s = k([tx, ty]); out["cases"].append({"way": way, "shape": "spherical", "nugget": 1, "sill": 9, "range": 500, "across": 200, "turn": 30, "mean": 22, "values": list(map(float, z)), "variances": list(map(float, s))})
edges = np.arange(50, 800, 100.0); far, gamma, count = gs.vario_estimate([x, y], v, edges, return_counts=True); out["bins"] = {"lag": 100, "gamma": list(map(float, gamma)), "count": list(map(int, count))}
pathlib.Path(__file__).with_name("fixtures-geostatistics.json").write_text(json.dumps(out)); print("done")
