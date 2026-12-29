"""Turns open map data into small flat shapes for the map. Run: python scripts/geo.py <folder with adm1.json, land.json, rivers.json>
Divisions: geoBoundaries (CC0). Land and rivers: Natural Earth (public domain)."""
import json, sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = sys.argv[1]; K = np.cos(np.radians(23.7)); P = lambda lon, lat: ((lon - 88) * K * 100, (26.7 - lat) * 100)
def simp(p, e):
    p = np.asarray(p, float)
    if len(p) < 3: return p
    a, b = p[0], p[-1]; v = b - a; n = np.hypot(*v); d = np.abs(v[0] * (p[:, 1] - a[1]) - v[1] * (p[:, 0] - a[0])) / n if n > 1e-9 else np.hypot(*(p - a).T); i = d.argmax(); return np.vstack([simp(p[:i + 1], e)[:-1], simp(p[i:], e)]) if d[i] > e else np.array([a, b])
ring = lambda r, e: (lambda p: np.vstack([simp(p[:len(p) // 2 + 1], e)[:-1], simp(p[len(p) // 2:], e)]))(np.array([P(*c[:2]) for c in r]))
area = lambda p: abs(np.dot(p[:, 0], np.roll(p[:, 1], 1)) - np.dot(p[:, 1], np.roll(p[:, 0], 1))) / 2
R = lambda p: [[round(float(x), 1), round(float(y), 1)] for x, y in p]
nice = {'Chittagong': 'Chattogram', 'Rajshani': 'Rajshahi', 'Barisal': 'Barishal'}; out = {'divs': [], 'rivers': [], 'dots': []}
for f in json.load(open(D + '/adm1.json'))['features']:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]; rs = sorted([ring(p[0], .55) for p in polys], key=area, reverse=True); rs = [r for i, r in enumerate(rs) if i == 0 or area(r) > 5]; big = rs[0]
    out['divs'].append({'name': nice.get(f['properties']['shapeName'], f['properties']['shapeName']), 'at': R([big[:-1].mean(0)])[0], 'rings': [R(r[:-1]) for r in rs]})
ox, oy, W, H, s = -90, -40, 640, 780, 2; to = lambda p: [((x - ox) * s, (y - oy) * s) for x, y in p]
land = Image.new('L', (W * s, H * s)); dl = ImageDraw.Draw(land); bd = Image.new('L', (W * s, H * s)); db = ImageDraw.Draw(bd)
for f in json.load(open(D + '/land.json'))['features']:
    g = f['geometry']
    for poly in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]):
        c = np.array([q[:2] for q in poly[0]]); 
        if c[:, 0].max() < 86 or c[:, 0].min() > 95 or c[:, 1].max() < 18 or c[:, 1].min() > 28: continue
        dl.polygon(to([P(*q) for q in c]), fill=255); [dl.polygon(to([P(*q[:2]) for q in h]), fill=0) for h in poly[1:]]
for v in out['divs']: [(db.polygon(to(r), fill=255), dl.polygon(to(r), fill=255)) for r in v['rings']]
L = np.asarray(land) > 0; B = np.asarray(bd) > 0; dB = nd.distance_transform_edt(~B) / s; dL = nd.distance_transform_edt(~L) / s; j = 0; y = oy + 4
while y < oy + H - 6:
    x = ox + 4 + (3.6 if j % 2 else 0)
    while x < ox + W - 6:
        a, b = int((y - oy) * s), int((x - ox) * s)
        if dL[a, b] > 3.2 and dB[a, b] < 62 + 9 * np.sin(x / 17) + 7 * np.sin(y / 11): out['dots'].append([round(x, 1), round(y, 1)])
        x += 7.2
    y += 6.24; j += 1
for f in json.load(open(D + '/rivers.json'))['features']:
    g = f['geometry']; n = f['properties'].get('name_en') or f['properties'].get('name') or ''
    if not g: continue
    for l in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
        c = np.array([q[:2] for q in l]); 
        if c[:, 0].max() < 88 or c[:, 0].min() > 92.8 or c[:, 1].max() < 21 or c[:, 1].min() > 26.8: continue
        p = np.array([P(*q) for q in c]); t = np.vstack([np.linspace(p[i], p[i + 1], max(2, int(np.hypot(*(p[i + 1] - p[i])) / 1.5)))[:-1] for i in range(len(p) - 1)]); ok = [0 <= (y - oy) * s < H * s and 0 <= (x - ox) * s < W * s and dB[int((y - oy) * s), int((x - ox) * s)] < 1.5 for x, y in t]; cur = []
        for q, k in list(zip(t, ok)) + [(None, False)]:
            if k: cur.append(q)
            elif len(cur) > 12: out['rivers'].append({'n': n, 'p': R(simp(np.array(cur), .5))}); cur = []
            else: cur = []
json.dump(out, open('lib/geo.json', 'w'), separators=(',', ':')); print([(d['name'], len(d['rings']), sum(map(len, d['rings']))) for d in out['divs']], len(out['dots']), [(r['n'], len(r['p'])) for r in out['rivers']])
