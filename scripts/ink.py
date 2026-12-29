"""Makes the water colour pieces: torn edges, blots and paper grain. Everything is computed, nothing is copied.
Run: python scripts/ink.py      (numpy, scipy, pillow)"""
import numpy as np, os
from PIL import Image
from scipy import ndimage as nd
os.makedirs('public/ink', exist_ok=True)
st = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def noise(h, w, f, rng, oct=6, gain=.5, wrap=True):  # cloudy noise that joins at the left and right side
    o = np.zeros((h, w), np.float32); amp = 1; tot = 0; y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    for _ in range(oct):
        nx = max(2, int(round(f))); ny = max(2, int(round(f * h / w)) + 2); g = rng.random((ny + 3, nx)).astype(np.float32); o += amp * nd.map_coordinates(g, [y / h * ny + 1, x / w * nx], order=3, mode='grid-wrap'); tot += amp; amp *= gain; f *= 2.03
    return o / tot
def warp(a, u, v, k): h, w = a.shape; y, x = np.mgrid[0:h, 0:w].astype(np.float32); return nd.map_coordinates(a, [np.clip(y + (v - .5) * k, 0, h - 1), x + (u - .5) * k], order=1, mode='grid-wrap')
def dots(shape, rng, n, where, rmax):  # small drops thrown off the brush
    h, w = shape; m = np.zeros(shape, np.float32); y, x = np.mgrid[-40:41, -40:41]; k = 0
    while k < n:
        cx, cy = rng.integers(45, w - 45), rng.integers(45, h - 45)
        if rng.random() > where[cy, cx]: continue
        r = rmax * rng.random() ** 3.2 + 1.1; a = 1 + .25 * rng.random(); t = rng.random() * 3.14; d = np.hypot((x * np.cos(t) + y * np.sin(t)) * a, (y * np.cos(t) - x * np.sin(t)) / a) + .6 * np.sin(3 * np.arctan2(y, x) + t); m[cy - 40:cy + 41, cx - 40:cx + 41] = np.maximum(m[cy - 40:cy + 41, cx - 40:cx + 41], np.clip(r - d + .5, 0, 1)); k += 1
    return m
def edge(seed, h=520, w=2400):  # white where the paper covers the photo; the photo is above
    rng = np.random.default_rng(seed); base = noise(h, w, 3, rng, 2) - .5; mid = noise(h, w, 9, rng, 3) - .5; fine = noise(h, w, 38, rng, 5, .62) - .5; u, v = noise(h, w, 14, rng, 5), noise(h, w, 14, rng, 5); y = np.mgrid[0:h, 0:w][0] / h
    f = y - .50 + base * .62 + mid * .40 + fine * .28; f = f + st(y, .84, 1) * .5 - st(1 - y, .86, 1) * .5; f = warp(f.astype(np.float32), u, v, 62); paper = st(f, -.006, .012)
    lab, n = nd.label(paper < .5); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); size[0] = 1e9; paper = np.where((size < 900)[lab], np.maximum(paper, .0), paper)
    out = nd.distance_transform_edt(paper > .5); d = dots((h, w), rng, 130, np.exp(-out / 46) * (out > 6), 9); wet = 1 - paper; wet = np.maximum(wet, d)
    inside = nd.distance_transform_edt(wet > .5); rim = np.exp(-inside / 3.2) * (wet > .4); body = .30 + .55 * noise(h, w, 20, rng, 6, .6) + .25 * (noise(h, w, 5, rng, 3) - .5); fade = st(y, .0, .42); pig = np.clip(body * fade + rim * .5 * st(y, .02, .3), 0, 1) * wet
    Image.fromarray(np.dstack([np.full((h, w, 3), 255, np.uint8), ((1 - wet) * 255).astype(np.uint8)]), 'RGBA').save(f'public/ink/edge-{seed}.webp', quality=60, alpha_quality=80, method=5)
    Image.fromarray(np.dstack([np.full((h, w, 3), 0, np.uint8), (pig * 255).astype(np.uint8)]), 'RGBA').save(f'public/ink/wash-{seed}.webp', quality=50, alpha_quality=72, method=5)
def blot(seed, h=700, w=900, name=None):  # a loose patch of paint, used as a mask for photos
    rng = np.random.default_rng(seed); y, x = np.mgrid[-1:1:h * 1j, -1:1:w * 1j].astype(np.float32); f = 1 - (np.abs(x) ** 2.5 + np.abs(y) ** 2.5) ** .4; f = f - .20 + (noise(h, w, 4, rng, 3) - .5) * .42 + (noise(h, w, 13, rng, 5, .6) - .5) * .42; f = warp(f.astype(np.float32), noise(h, w, 9, rng, 5), noise(h, w, 9, rng, 5), 60)
    gx = nd.gaussian_filter(rng.random((h, w)), (1.2, 26)); gx = (gx - gx.min()) / np.ptp(gx); m = st(f + (gx - .5) * .10, .0, .055); m = m * st(1 - np.maximum(np.abs(x), np.abs(y)), .005, .05); lab, n = nd.label(m > .4); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); size[0] = 0; m = m * nd.binary_dilation((lab == size.argmax()), iterations=3)
    out = nd.distance_transform_edt(m < .5); m = np.maximum(m, dots((h, w), rng, 46, np.exp(-out / 26) * (out > 5), 7)); Image.fromarray(np.dstack([np.zeros((h, w, 3), np.uint8), (np.clip(m, 0, 1) * 255).astype(np.uint8)]), 'RGBA').save(f'public/ink/blot-{seed}.webp', quality=40, alpha_quality=76, method=5)
for s in (1, 2, 3): edge(s)
for s in range(1, 7): blot(s)
rng = np.random.default_rng(9); g = rng.normal(0, 1, (256, 256)); g = nd.gaussian_filter(g, .7, mode='wrap'); g = (g - g.min()) / np.ptp(g); Image.fromarray((g * 255).astype(np.uint8)).save('public/ink/grain.webp', quality=50)
