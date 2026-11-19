# T030.5 Step 4 语境横照读向量化 + 跨资产比例 + coverage + 视口裁剪帧
# （030.4 context-analysis.py 派生——单卡成员无双卡差分段〔位 3 记档〕；盆景丛林式主位换段；
#   跨资产 M4 口径——1.9m 级小丛 M12 像素过小）
# 用法：python -I context-analysis.py   （cwd = repo root）
import json, os
from PIL import Image

ROOT = r'docs/acceptance/t030/030.5'
F = os.path.join(ROOT, 'step4', 'frames')
OUT = os.path.join(ROOT, 'step4', 'tools')
CROPS = os.path.join(F, 'crops')
os.makedirs(CROPS, exist_ok=True)
X0, X1 = 308, 1600          # 主视口列界（canary 实测 1292 宽 @x308）
Y0, Y1 = 66, 778            # 主视口行界（1292×712）
result = {}

def load(p):
    im = Image.open(p).convert('RGB')
    return im, im.load(), im.size

def greenish(px):
    r, g, bl = px[:3]
    return g > r + 8 and g > bl + 8

def culmish(px):
    r, g, bl = px[:3]
    if r > 200 and g > 200 and bl > 200: return False
    return (g >= r - 4 and g > bl) and not (bl > g and bl > 120)

# ── 1) coverage 单帧口径（M4 视口内：greenPct + 植物像素均值 RGB；单卡成员——030.4 同法）────
a, ap, (w, h) = load(os.path.join(F, '4-baseline-retake.png'))
e, ep, _ = load(os.path.join(F, '4-empty-ref.png'))
green = plant = 0; sr = sg = sb = 0
for y in range(Y0, Y1):
    for x in range(X0, X1):
        if ap[x, y] != ep[x, y]:
            plant += 1
            r, g, bl = ap[x, y][:3]
            sr += r; sg += g; sb += bl
            if greenish(ap[x, y]): green += 1
result['coverage'] = {
    'view': '1280x712 viewport',
    'plantPx': plant,
    'greenPct': round(100 * green / ((X1 - X0) * (Y1 - Y0)), 1),
    'plantPctOfViewport': round(100 * plant / ((X1 - X0) * (Y1 - Y0)), 1),
    'meanRGB': [round(sr / plant), round(sg / plant), round(sb / plant)] if plant else [0, 0, 0],
}

# ── 2) 丛体行带（绿+秆掩膜 中心带 x700-1250——030.3 界法沿袭）────────────────────────
band = {}
ys = []
rows = [0] * (Y1 - Y0)
for y in range(Y0, Y1):
    for x in range(700, 1250):
        if greenish(ap[x, y]) or culmish(ap[x, y]):
            rows[y - Y0] += 1
nz = [i + Y0 for i, v in enumerate(rows) if v > 0]
if nz:
    widths = []
    for y in range(min(nz), max(nz) + 1, max(1, (max(nz) - min(nz)) // 24)):
        seg = sum(1 for x in range(700, 1250) if greenish(ap[x, y]) or culmish(ap[x, y]))
        widths.append((y, seg))
    band = {'bandY': [min(nz), max(nz)], 'bandH': max(nz) - min(nz),
            'widthProfile': widths}
result['clumpBand'] = band

# ── 3) 跨资产同机位比例（M4 同参逐丛单挂——O-6 比例法；掩膜 = 与各自 empty 参照差分）────
xa = {
    'ventricosa': ('4-baseline-retake.png', '4-empty-ref.png', 1.8828),
    'multiplex': ('4-xasset-multiplex-4m.png', '4-empty-ref.png', 6.3528),
    'nigra': ('4-xasset-nigra-4m.png', '4-empty-ref.png', 6.7762),
}
heights = {}
for name, (fp, fe, env) in xa.items():
    im, ip, _ = load(os.path.join(F, fp))
    ie, iep, _ = load(os.path.join(F, fe))
    ys2 = [y for y in range(Y0, Y1) for x in range(X0, X1, 2) if ip[x, y] != iep[x, y]]
    # 视口内行界（丛体可能超出视口——记录越界注记）
    if ys2:
        heights[name] = {'bandY': [min(ys2), max(ys2)], 'pxH': max(ys2) - min(ys2), 'clipped': min(ys2) <= Y0 or max(ys2) >= Y1 - 1, 'envelope': env}
result['crossAsset'] = heights

# ── 4) 盆景丛林式行带（视口限界在场差分行带 + 填充比）─────────────────────────────
b_res = {}
for az in ['az35', 'az90', 'az0']:
    ib, ibp, _ = load(os.path.join(F, f'4-bonsai-9m-{az}.png'))
    ieb, iebp, _ = load(os.path.join(F, f'4-bonsai-empty-{az}.png'))
    n = 0; minx = 10**9; maxx = -1; miny = 10**9; maxy = -1
    rows2 = [0] * (Y1 - Y0)
    for y in range(Y0, Y1):
        for x in range(X0, X1):
            if ibp[x, y] != iebp[x, y]:
                n += 1
                minx = min(minx, x); maxx = max(maxx, x); miny = min(miny, y); maxy = max(maxy, y)
                rows2[y - Y0] += 1
    fill = round(100 * n / ((maxx - minx + 1) * (maxy - miny + 1)), 1) if n else 0
    peak = max(rows2); peakY = Y0 + rows2.index(peak) if peak else None
    b_res[az] = {'diffPxViewport': n, 'bbox': [minx, miny, maxx, maxy], 'fillPct': fill,
                 'peakRowY': peakY, 'peakRowPx': peak,
                 'viewportPct': round(100 * n / ((X1 - X0) * (Y1 - Y0)), 1)}
result['bonsai'] = b_res

# ── 5) crops（判读员视口裁剪帧——UI 面板干扰剔除）────────────────────────────────
crops = {
    'crop-baseline.png': ('4-baseline-retake.png', (X0, Y0, X1, Y1)),
    'crop-near-2m.png': ('4-near-2m.png', (X0, Y0, X1, Y1)),
    'crop-levels.png': ('4-levels-11m.png', (X0, Y0, X1, Y1)),
    'crop-bonsai-az35.png': ('4-bonsai-9m-az35.png', (X0, Y0, X1, Y1)),
    'crop-xasset-multiplex.png': ('4-xasset-multiplex-4m.png', (X0, Y0, X1, Y1)),
    'crop-xasset-nigra.png': ('4-xasset-nigra-4m.png', (X0, Y0, X1, Y1)),
}
for out, (fp, box) in crops.items():
    Image.open(os.path.join(F, fp)).convert('RGB').crop(box).save(os.path.join(CROPS, out))
result['crops'] = sorted(crops.keys())

with open(os.path.join(OUT, 'context-analysis.json'), 'w', encoding='utf-8') as f:
    json.dump(result, f, indent=1)
print(json.dumps(result, indent=1)[:4000])
