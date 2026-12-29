"""Splits a photo in two layers, so that a place name can stand behind the trees, the deer or the temple:
  <key>-front-*.webp  what is near, with a clear background
  <key>-back-*.webp   the photo with that part painted over, so nothing shows twice when the layers move apart
Run: python scripts/layers.py <raw folder> <depth folder> [key ...]     (numpy, scipy, pillow)
The depth pictures come from Depth Anything V2 small (Apache 2.0)."""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
RAW, DEP = sys.argv[1:3]; only = sys.argv[3:]
W = 2400
st = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
box = lambda x, r: nd.uniform_filter(x, (2 * r + 1,) * 2 + ((0,) if x.ndim == 3 else ()), mode='nearest')
def guided(I, p, r, e):  # follows the edges of the grey picture I
    mi, mp = box(I, r), box(p, r); a = (box(I * p, r) - mi * mp) / (box(I * I, r) - mi * mi + e); b = mp - a * mi; return box(a, r) * I + box(b, r)
def skydiff(a, top):  # how far every pixel is from a smooth sky, fitted on the rows above `top`
    h, w, _ = a.shape; y, x = np.mgrid[0:h, 0:w].astype(np.float32); y /= h; x /= w; B = np.stack([np.ones_like(x), x, y, x * y, x * x, y * y, y ** 3, x * y * y, x * x * y, y ** 4, x * y ** 3], -1); s = (y < top) & (np.arange(w)[None] % 9 == 0) & (np.arange(h)[:, None] % 5 == 0); d = 0
    for lim in (90, 55, 34, 34): C, *_r = np.linalg.lstsq(B[s], a[s], rcond=None); r = np.abs(a - B @ C).sum(2); s = (y < top) & (np.arange(w)[None] % 9 == 0) & (np.arange(h)[:, None] % 5 == 0) & (r < lim)
    return r
def fill(a, m):  # paints over m from the outside in, coarse to fine
    if a.shape[0] < 6: return np.where(m[..., None] > 0, (a * (1 - m[..., None])).sum((0, 1)) / max((1 - m).sum(), 1e-3), a)
    k = 1 - m; s = 2; h, w = (a.shape[0] // s) * s, (a.shape[1] // s) * s
    kk = k[:h, :w].reshape(h // s, s, w // s, s).mean((1, 3)); aa = (a * k[..., None])[:h, :w].reshape(h // s, s, w // s, s, 3).mean((1, 3)) / np.maximum(kk, 1e-4)[..., None]
    lo = fill(aa, (kk < .02).astype(np.float32)); up = np.asarray([np.asarray(Image.fromarray(lo[..., c].astype(np.float32)).resize((a.shape[1], a.shape[0]), Image.BICUBIC)) for c in range(3)]).transpose(1, 2, 0)
    return a * k[..., None] + up * m[..., None]
def sky(a, d, top=.2, lo=26, hi=62, floor=1.): 
    m = st(skydiff(a, top), lo, hi); h = m.shape[0]; solid = nd.binary_opening(m > .8, iterations=2); lab, n = nd.label(solid | (m > .5)); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); big = size > 6000; big[0] = False
    keep = nd.binary_dilation(big[lab], iterations=3); m = m * keep; y = np.arange(h)[:, None] / h; return np.maximum(m, st(y, floor, floor + .04))
def palms(a, d, floor):  # blue sky: compare the blue of every pixel with the usual blue of its row
    h, w, _ = a.shape; B = a[..., 2]; row = nd.gaussian_filter1d(np.percentile(B, 72, axis=1), 6)[:, None]; m = np.maximum(st(row - B, 26, 84), st((a[..., 1] - B) - np.median((a[..., 1] - B), axis=1)[:, None], 34, 80)); y = np.arange(h)[:, None] / h; keep = nd.gaussian_filter((nd.uniform_filter(m, 25) > .05).astype(np.float32), 3); return np.maximum(m * keep, st(y, floor, floor + .02))
def near(a, d, t=.03, r=90, roi=(0, 0, 1, 1), g=3, low=None, e=2e-4):  # things that stand out from the ground just around them
    h, w = d.shape; s = Image.fromarray((d * 255).astype(np.uint8)).resize((w // 8, h // 8)); bg = nd.percentile_filter(np.asarray(s).astype(np.float32) / 255, 18, size=2 * r // 8 + 1); bg = np.asarray(Image.fromarray(bg).resize((w, h), Image.BICUBIC))
    m = st(d - bg, t, t * 1.8); y, x = np.mgrid[0:h, 0:w]; m = m * ((x > roi[0] * w) & (x < roi[2] * w) & (y > roi[1] * h) & (y < roi[3] * h)); lab, n = nd.label(m > .4); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); big = size > 5000; big[0] = False; m = m * nd.binary_dilation(big[lab], iterations=2)
    m = guided(a.mean(2) / 255, m, g, e); m = st(m, .25, .8); 
    return m if low is None else np.maximum(m, st(y / h, *low))
def solid(a, d, lo, hi, roi, g=3, low=None, holes=20000):  # one clear thing in front, picked by how near it is
    h, w = d.shape; y, x = np.mgrid[0:h, 0:w]; m = st(d, lo, hi) * ((x > roi[0] * w) & (x < roi[2] * w) & (y > roi[1] * h) & (y < roi[3] * h)); lab, n = nd.label(m > .5); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); size[0] = 0; m = m * nd.binary_dilation((size > .12 * size.max())[lab], iterations=2)
    gap = nd.binary_fill_holes(m > .5) & (m <= .5); lab, n = nd.label(gap); size = nd.sum_labels(np.ones_like(lab), lab, range(n + 1)); size[0] = 1e9; m = np.maximum(m, nd.binary_dilation((size < holes)[lab], iterations=2).astype(np.float32)); m = st(guided(a.mean(2) / 255, m, g, 2e-4), .3, .8); return m if low is None else np.maximum(m, st(y / h, *low))
def outline(a, pts, view, g=2, wet=None):  # drawn by hand on a zoomed view (left, top, right, bottom, width in pixels), then fitted to the edges of the photo
    h, w = a.shape[:2]; l, t, r, b, vw = view; k = (r - l) * w / vw; k2 = 2; im = Image.new('L', (w * k2, h * k2)); ImageDraw.Draw(im).polygon([((l * w + x * k) * k2, (t * h + y * k) * k2) for x, y in pts], fill=255)
    m = np.asarray(im.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255; near_ = nd.gaussian_filter(m, 2.2); f = guided(a.mean(2) / 255, m, g + 2, 3e-4); m = np.where(np.abs(near_ - .5) < .48, st(f, .28, .78), m); m = m * (nd.gaussian_filter(m, 1.2) > .12)
    return m if wet is None else m * (1 - st(np.arange(h)[:, None] / h, *wet))
BOAT = [(118,60),(128,60),(150,76),(205,88),(265,120),(340,158),(410,195),(485,232),(560,285),(640,335),(700,380),(712,382),(742,364),(750,370),(722,398),(775,455),(830,466),(875,518),(895,540),(975,600),(1035,660),(1090,712),(1138,745),(1136,762),(1112,776),(1085,762),(1040,742),(960,716),(905,694),(865,680),(800,642),(770,640),(730,656),(717,648),(722,610),(640,575),(585,535),(570,555),(555,548),(575,520),(520,480),(455,432),(400,372),(345,325),(290,275),(235,205),(190,145),(150,92),(120,72)]
TIGER = [(48,620),(75,588),(110,545),(150,505),(170,485),(205,462),(235,440),(290,405),(345,372),(405,340),(470,312),(540,288),(600,262),(650,232),(690,200),(740,172),(800,152),(840,130),(870,112),(868,88),(880,72),(898,72),(912,84),(930,78),(945,88),(947,104),(980,118),(1010,135),(1018,165),(1042,185),(1062,212),(1050,226),(1030,235),(1024,250),(1000,254),(975,238),(940,244),(905,262),(870,278),(855,300),(845,345),(838,372),(880,382),(940,392),(990,408),(1040,425),(1064,432),(1052,444),(1040,452),(1020,468),(985,470),(940,462),(880,455),(820,458),(765,458),(745,480),(738,520),(728,570),(724,612),(682,612),(675,570),(665,530),(655,508),(620,525),(590,555),(540,588),(500,598),(440,594),(390,598),(340,606),(300,612),(262,620),(190,620),(178,580),(170,545),(150,555),(120,595),(105,618)]
def tree(a, d):
    h, w = d.shape; L = a.mean(2); bg = nd.gaussian_filter(nd.percentile_filter(np.asarray(Image.fromarray(L.astype(np.float32)).resize((w // 8, h // 8), Image.BOX)), 75, size=19), 3); bg = np.asarray(Image.fromarray(bg.astype(np.float32)).resize((w, h), Image.BICUBIC)); m = st(bg - L, 14, 44)
    zone = nd.binary_dilation(near(a, d, .07, 60, (.24, .44, .72, .84)) > .4, iterations=9); z = nd.gaussian_filter(zone.astype(np.float32), 6); y = np.arange(h)[:, None] / h; return np.maximum(m * z, st(y, .70, .93) * .96)
def cliffs(a, d): return st(guided(a.mean(2) / 255, st(d, .11, .2), 5, 3e-4), .2, .8)
def land(a, d): m = st(guided(a.mean(2) / 255, st(d, .012, .05), 5, 3e-4), .25, .8); return np.maximum(m, (nd.minimum_filter(m, 31) > .5).astype(np.float32))
def mist(a, d): h = d.shape[0]; y = np.arange(h)[:, None] / h; return np.maximum(st(guided(a.mean(2) / 255, st(d, .10, .19), 4, 2e-4), .12, .85), st(y, .40, .56))
J = {
 'inani': lambda a, d: palms(a, d, .645), 'moonboats': lambda a, d: sky(a, d, .66, 26, 70, .69), 'paharpur': lambda a, d: sky(a, d, .50, 30, 78, .54),
 'padma': lambda a, d: sky(a, d, .54, 60, 140, .565), 'ahsan': lambda a, d: sky(a, d, .06, 40, 100, .5), 'boatrace': lambda a, d: sky(a, d, .3, 40, 100, .66), 'bisnakandi': land, 'harvest': land, 'mustard': lambda a, d: sky(a, d, .22, 60, 130, .30), 'haorboat': land,
 'sajek': tree, 'deer': lambda a, d: solid(a, d, .30, .35, (.2, .30, .86, .80), 3, (.72, .80), 900), 'amiakhum': cliffs, 'teamist': mist,
 'tigress': lambda a, d: outline(a, TIGER, (.32, .28, .88, .72, 1150), 2, (.668, .684)), 'haor': lambda a, d: outline(a, BOAT, (.36, .32, .82, .80, 1150)),
}
for k, f in J.items():
    if only and k not in only: continue
    im = Image.open(f'{RAW}/{k}.jpg').convert('RGB')
    if k == 'amiakhum': im = im.crop((0, int(im.height * .16), im.width, int(im.height * .16) + int(im.width / 1.5)))
    if k == 'padma': im = im.crop((0, 0, im.width, int(im.height * .93)))
    w = min(W, im.width); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); a = np.asarray(im).astype(np.float32); h = a.shape[0]
    try:
        dm = Image.open(f'{DEP}/{k}-d.png')
        if k == 'amiakhum': dm = dm.crop((0, int(dm.height * .16), dm.width, int(dm.height * .16) + int(dm.width / 1.5)))
        d = np.asarray(dm.resize((w, h), Image.BICUBIC)).astype(np.float32) / 255
    except FileNotFoundError: d = None
    m = np.clip(f(a, d), 0, 1).astype(np.float32); m[m < .02] = 0; m[m > .98] = 1
    hole = (nd.maximum_filter(m, 25) > .04).astype(np.float32); back = fill(a, hole); soft = nd.gaussian_filter(hole, 5); back = back * soft[..., None] + a * (1 - soft[..., None])
    fg = np.clip(back + (a - back) / np.maximum(m, .15)[..., None], 0, 255); fg = np.where((m > .5)[..., None], a * .35 + fg * .65, fg); fg = np.where((m > .96)[..., None], a, fg)  # takes the old sky out of half clear edges
    F = Image.fromarray(np.dstack([fg, m * 255]).astype(np.uint8), 'RGBA'); B = Image.fromarray(np.clip(back, 0, 255).astype(np.uint8))
    for s in (1200, W):
        s = min(s, w); z = (s, round(h * s / w)); F.resize(z, Image.LANCZOS).save(f'public/photos/{k}-front-{s}.webp', quality=70, alpha_quality=82, method=4); B.resize(z, Image.LANCZOS).save(f'public/photos/{k}-back-{s}.webp', quality=68, method=4)
    t = Image.new('RGB', (900, round(900 * h / w)), (255, 40, 150)); t.paste(F.resize(t.size), mask=F.resize(t.size).split()[3]); pre = Image.new('RGB', (1804, t.height)); pre.paste(t); pre.paste(B.resize(t.size), (904, 0)); pre.save(f'{DEP}/{k}-pre.jpg', quality=82); print(k, w, h, round(float(m.mean()), 2), flush=True)
