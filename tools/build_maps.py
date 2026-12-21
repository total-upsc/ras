"""Builds src/content/geo/maps.generated.ts from Natural Earth / district GeoJSON.

    python tools/build_maps.py "<folder with the geojson files>"

The folder needs:
    rajasthan_districts_old.geojson            (32 old districts, property "name")
    india_states.geojson                       (property "name")
    _raw/ne_10m_rivers_lake_centerlines.geojson

Output is plain SVG path data, so the app ships no map library and no GeoJSON.
Coordinates are projected with an equirectangular projection scaled by
cos(mid-latitude), then simplified (Douglas-Peucker) and rounded to 1 decimal.
"""
import json
import math
import os
import sys

SRC = sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\ankit\OneDrive\Desktop\RAS Notes\_assets\maps"
OUT = os.path.join(os.path.dirname(__file__), "..", "src", "content", "geo", "maps.generated.ts")


def load(name):
    with open(os.path.join(SRC, name), encoding="utf-8") as f:
        return json.load(f)["features"]


def rings(geom):
    if geom["type"] == "Polygon":
        return geom["coordinates"]
    if geom["type"] == "MultiPolygon":
        return [r for poly in geom["coordinates"] for r in poly]
    if geom["type"] == "LineString":
        return [geom["coordinates"]]
    if geom["type"] == "MultiLineString":
        return geom["coordinates"]
    return []


def dp(pts, tol):
    """Douglas-Peucker simplification (closed rings are split in two first)."""
    if len(pts) > 3 and pts[0] == pts[-1]:
        mid = len(pts) // 2
        return dp(pts[: mid + 1], tol)[:-1] + dp(pts[mid:], tol)
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-12
    best, idx = -1.0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]
        d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / norm
        if d > best:
            best, idx = d, i
    if best <= tol:
        return [pts[0], pts[-1]]
    return dp(pts[: idx + 1], tol)[:-1] + dp(pts[idx:], tol)


class Frame:
    """lon/lat box -> SVG box of the given width."""

    def __init__(self, lon0, lon1, lat0, lat1, width):
        self.lon0, self.lat1 = lon0, lat1
        self.k = math.cos(math.radians((lat0 + lat1) / 2))
        self.s = width / ((lon1 - lon0) * self.k)
        self.w = width
        self.h = (lat1 - lat0) * self.s
        self.box = (lon0, lon1, lat0, lat1)

    def xy(self, lon, lat):
        return ((lon - self.lon0) * self.k * self.s, (self.lat1 - lat) * self.s)

    def path(self, ring_list, tol, closed=True, min_pts=3):
        out = []
        for r in ring_list:
            pts = [self.xy(*p[:2]) for p in r]
            pts = dp(pts, tol)
            if len(pts) < (min_pts if closed else 2):
                continue
            seg = "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + ("Z" if closed else "")
            out.append(seg)
        return "".join(out)

    def inside(self, ring_list, pad=1.0):
        lon0, lon1, lat0, lat1 = self.box
        return any(lon0 - pad < p[0] < lon1 + pad and lat0 - pad < p[1] < lat1 + pad for r in ring_list for p in r)


def centroid(ring_list):
    ring = max(ring_list, key=len)
    a = cx = cy = 0.0
    for (x0, y0), (x1, y1) in zip(ring, ring[1:] + ring[:1]):
        c = x0 * y1 - x1 * y0
        a += c
        cx += (x0 + x1) * c
        cy += (y0 + y1) * c
    a *= 0.5
    return (cx / (6 * a), cy / (6 * a)) if a else ring[0]


def ts(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"))


def main():
    # ---- Rajasthan (old 32 districts) ------------------------------------
    raj = Frame(69.3, 78.4, 23.0, 30.3, 600)
    districts = []
    for f in load("rajasthan_districts_old.geojson"):
        rs = [[p[:2] for p in r] for r in rings(f["geometry"])]
        lon, lat = centroid(rs)
        x, y = raj.xy(lon, lat)
        districts.append({"name": f["properties"]["name"], "d": raj.path(rs, 0.8), "cx": round(x, 1), "cy": round(y, 1)})
    districts.sort(key=lambda d: d["name"])

    # ---- India (states + rivers) -----------------------------------------
    ind = Frame(66.0, 92.0, 6.0, 37.5, 600)
    states = []
    for f in load("india_states.geojson"):
        rs = [[p[:2] for p in r] for r in rings(f["geometry"])]
        states.append({"name": f["properties"]["name"], "d": ind.path(rs, 1.2)})
    keep = {"Indus": "Indus", "Sutlej": "Sutlej", "Beas": "Beas", "Ravi": "Ravi", "Yamuna": "Yamuna",
            "Ganges": "Ganga", "Chambal": "Chambal", "Banas": "Banas", "Mahi": "Mahi", "Narmada": "Narmada"}
    rivers = {}
    for f in load(os.path.join("_raw", "ne_10m_rivers_lake_centerlines.geojson")):
        n = f["properties"].get("name")
        if n not in keep:
            continue
        rs = [[p[:2] for p in r] for r in rings(f["geometry"])]
        if not ind.inside(rs, 0):
            continue
        rivers.setdefault(keep[n], []).append(ind.path(rs, 0.8, closed=False))
    rivers = {k: "".join(v) for k, v in sorted(rivers.items())}

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write("// GENERATED by tools/build_maps.py - do not edit by hand.\n")
        f.write("import type { MapFrame } from \"./types\";\n\n")
        for name, fr in (("RAJ_FRAME", raj), ("INDIA_FRAME", ind)):
            frame = {"lon0": fr.box[0], "lon1": fr.box[1], "lat0": fr.box[2], "lat1": fr.box[3],
                     "k": round(fr.k, 6), "scale": round(fr.s, 6), "width": fr.w, "height": round(fr.h, 1)}
            f.write(f"export const {name}: MapFrame = {ts(frame)};\n")
        f.write(f"\nexport const RAJ_DISTRICTS = {ts(districts)} as const;\n")
        f.write(f"\nexport const INDIA_STATES = {ts(states)} as const;\n")
        f.write(f"\nexport const INDIA_RIVERS: Record<string, string> = {ts(rivers)};\n")
    print("wrote", OUT, os.path.getsize(OUT) // 1024, "KB")


if __name__ == "__main__":
    main()
