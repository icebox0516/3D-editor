# T030.3 Step 4 补充分析 v3（视口限界 x308-1600 + 绿掩膜包络曲线 + 竹篱逐行带形态）
# 用法：python -I clump-hedge-analysis3.py
import json, os
from PIL import Image

ROOT = r'D:\3D-editor\docs\acceptance\t030\030.3'
F = os.path.join(ROOT, 'step4', 'frames')
OUT = os.path.join(ROOT, 'step4', 'tools', 'clump-hedge-analysis3.json')
X0, X1 = 308, 1600  # 主视口列界（canary 实测）
result = {}

def load(p, x0=X0, x1=X1):
    im = Image.open(os.path.join(F, p)).convert('RGB')
    return im, im.load(), im.size, x0, x1

def greenish(px):
    r, g, bl = px[:3]
    return g > r + 8 and g > bl + 8

def culmish(px):
    # 秆色（绿-黄绿暗调，非纯绿）：绿黄系且不过暗（排深影）非天空
    r, g, bl = px[:3]
    if r > 200 and g > 200 and bl > 200: return False   # 亮 UI/高光
    b_, g_, r_ = bl > 180 and bl > g, g > r - 4, r < 150
    return (g >= r - 4 and g > bl) and not (bl > g and bl > 120)

def band_profile(mask, w, x0, x1, y_top, y_bot, step=32):
    prof = {}
    for y0 in range(y_top, y_bot + 1, step):
        y1 = min(y_bot, y0 + step - 1)
        n = 0; wmin = None; wmax = None
        for y in range(y0, y1 + 1):
            for x in range(x0, x1):
                if mask[y][x]:
                    n += 1
                    wmin = x if wmin is None or x < wmin else wmin
                    wmax = x if wmax is None or x > wmax else wmax
        if n:
            prof[f'y{y0}-{y1}'] = {'px': n, 'span': [wmin, wmax], 'width': wmax - wmin + 1}
    return prof

# ── 1) 丛构式 v3：绿+秆掩膜（排影排 UI）行宽包络 ──────────────
im, ip, (w, h), x0, x1 = load('4-baseline-retake.png')
mask = [[False] * w for _ in range(h)]
for y in range(h):
    for x in range(x0, x1):
        mask[y][x] = greenish(ip[x, y]) or culmish(ip[x, y])
ys = [y for y in range(h) if any(mask[y][x] for x in range(x0, x1))]
top, bot = min(ys), max(ys)
prof = band_profile(mask, w, x0, x1, top, bot)
widths = [v['width'] for v in prof.values()]
result['clumpBody'] = {
    'greenPlusCulmBand': [top, bot], 'heightPx': bot - top,
    'rowProfile': prof,
    'maxWidth': max(widths), 'maxRowAt': max(prof, key=lambda k: prof[k]['width']),
    'bottomRowWidth': prof[sorted(prof)[0]]['width'] if prof else None,
    'topRowWidth': prof[sorted(prof)[-1]]['width'] if prof else None,
}
print('clumpBody:', json.dumps(result['clumpBody'], ensure_ascii=False))

# ── 2) 尺度 v3：视口限界绿掩膜 ────────────────────────────────
im, ip, (w, h), x0, x1 = load('4-scale-20m-az90.png')
gys = [y for y in range(h) for x in range(x0, x1, 2) if greenish(ip[x, y])]
gxs = [x for y in range(h) for x in range(x0, x1, 2) if greenish(ip[x, y])]
if gys:
    gy0, gy1 = min(gys), max(gys)
    grid_px_per_m = 151.5 / 5
    result['scale'] = {
        'greenMaskY': [gy0, gy1], 'heightPx': gy1 - gy0,
        'greenMaskX': [min(gxs), max(gxs)],
        'impliedHeightM': round((gy1 - gy0) / grid_px_per_m, 2),
        'impliedWidthM': round((max(gxs) - min(gxs)) / grid_px_per_m, 2),
    }
    print('scale:', json.dumps(result['scale'], ensure_ascii=False))

# ── 3) 竹篱形态曲线（同机位 diff 掩膜逐 64px 行带） ─────────────
def diff_mask(mounted, empty, thresh=10):
    a, ap, (w, h) = load(mounted); b, bp, _, _ = load(empty)
    m = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(x0, x1):
            pa, pb = ap[x, y], bp[x, y]
            if abs(pa[0]-pb[0]) + abs(pa[1]-pb[1]) + abs(pa[2]-pb[2]) > thresh:
                m[y][x] = True
    return m

for tag, mounted, empty in [('az90', '4-hedge-12m-az90.png', '4-hedge-empty-az90.png'),
                            ('az0', '4-hedge-12m-az0.png', '4-hedge-empty-az0.png')]:
    m = diff_mask(mounted, empty)
    prof = {}
    for y0 in range(66, 1074, 64):
        n = sum(1 for y in range(y0, min(y0 + 64, 1074)) for x in range(x0, x1) if m[y][x])
        prof[f'y{y0}'] = n
    result[f'hedgeRows-{tag}'] = prof
    print(f'hedgeRows-{tag}:', json.dumps(prof, ensure_ascii=False))

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print('written:', OUT)
