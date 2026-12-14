# Vectorise the Envisor lockup: split into dark-blue / light-blue layers, trace each with potrace.
import sys, json, numpy as np, potrace
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(float)
nw = a.sum(2) < 700
ys, xs = np.where(nw)
pad = 6
x0, x1, y0, y1 = xs.min() - pad, xs.max() + pad, ys.min() - pad, ys.max() + pad
a = a[y0:y1, x0:x1]
# upscale x3 for smoother curves
S = 3
img = Image.fromarray(a.astype(np.uint8)).resize(((x1 - x0) * S, (y1 - y0) * S), Image.LANCZOS)
a = np.asarray(img).astype(float)
from PIL import ImageFilter
from scipy import ndimage as ndi
# denoise JPEG: median per channel
a = np.stack([ndi.median_filter(a[..., c], size=3) for c in range(3)], -1)
R = a[..., 0]
dist_dark = np.sqrt(((a - [0, 72, 170]) ** 2).sum(2))
dist_light = np.sqrt(((a - [88, 172, 228]) ** 2).sum(2))
core_dark = dist_dark < 45
core_dark = ndi.binary_opening(core_dark, iterations=1)
near_dark = ndi.distance_transform_edt(~core_dark) <= 3.0 * S
core_light = ndi.binary_opening((dist_light < 45) & ~near_dark, iterations=1)
core = np.where(core_dark, 0, np.where(core_light, 1, -1))
# nearest core label for every pixel
_, (iy, ix) = ndi.distance_transform_edt(core < 0, return_indices=True)
near = core[iy, ix]
# 50 % coverage edge per ink, judged on the red channel (white 255, light 88, dark 0)
cov_dark = (255 - R) / 255.
cov_light = np.clip((255 - R) / (255 - 88), 0, 1)
blur = lambda m: np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8 * S / 3))) / 255.
dark_m = blur(((near == 0) & (cov_dark > 0.5)).astype(float)) > 0.5
light_m = blur(((near == 1) & (cov_light > 0.5)).astype(float)) > 0.5
lab = np.where(dark_m, 0, np.where(light_m, 1, 2))
Image.fromarray(np.choose(lab, [np.uint8(0), np.uint8(128), np.uint8(255)]).astype(np.uint8)).save(out.replace('.json', '_labels.png'))
H, W = lab.shape
# split column between mark and wordmark: first empty column band after the mark
colfill = (lab != 2).sum(0)
gap = None
for x in range(int(W * 0.25), int(W * 0.6)):
    if colfill[x:x + 12 * S].max() == 0: gap = x; break
def trace(mask):
    bm = potrace.Bitmap(~mask)  # potracer treats False as ink
    pl = bm.trace(turdsize=8 * S, alphamax=1.0, opticurve=True, opttolerance=0.2)
    parts = []
    for c in pl:
        p = 'M%.1f %.1f' % (c.start_point.x / S, c.start_point.y / S)
        for seg in c.segments:
            if seg.is_corner:
                p += 'L%.1f %.1f L%.1f %.1f' % (seg.c.x / S, seg.c.y / S, seg.end_point.x / S, seg.end_point.y / S)
            else:
                p += 'C%.1f %.1f %.1f %.1f %.1f %.1f' % (seg.c1.x / S, seg.c1.y / S, seg.c2.x / S, seg.c2.y / S, seg.end_point.x / S, seg.end_point.y / S)
        parts.append(p + 'Z')
    return ''.join(parts)
res = {'w': int(x1 - x0), 'h': int(y1 - y0), 'split': float(gap / S) if gap else None}
for k, idx in (('dark', 0), ('light', 1)):
    m = lab == idx
    mk, tx = m.copy(), m.copy()
    mk[:, gap:] = False; tx[:, :gap] = False
    res['mark_' + k] = trace(mk); res['text_' + k] = trace(tx)
json.dump(res, open(out, 'w'))
print({k: (len(v) if isinstance(v, str) else v) for k, v in res.items()})
