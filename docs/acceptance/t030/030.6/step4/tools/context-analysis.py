# T030.6 Step 4 语境横照读向量化 + 跨资产比例 + coverage + 视口裁剪帧
# （030.5 context-analysis.py 派生——双卡成员恢复双卡段；地被片植主位 + 镶边窄带次位换段；
#   跨资产 M6 主量位〔0.49m/1.88m 两小体量 @6m 可量〕+ M12 留档——掩膜行阈值法）
# 用法：python -I context-analysis.py   （cwd = repo root）
import json, os
from PIL import Image

ROOT = r'docs/acceptance/t030/030.6'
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

# ── 1) coverage 单帧口径（M3 视口内：greenPct + 植物像素均值 RGB；双卡成员——030.4 同法）────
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
    'view': '1292x712 viewport',
    'plantPx': plant,
    'greenPct': round(100 * green / ((X1 - X0) * (Y1 - Y0)), 1),
    'plantPctOfViewport': round(100 * plant / ((X1 - X0) * (Y1 - Y0)), 1),
    'meanRGB': [round(sr / plant), round(sg / plant), round(sb / plant)] if plant else [0, 0, 0],
}

# ── 2) 丛体行带（绿+秆掩膜 中心带 x700-1250——030.3 界法沿袭；地被矮丛 = 矮宽圆丘带）────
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

# ── 3) 跨资产同机位比例（M6 主量位 + M12 留档）─────────────────────────────────────
#    双轨：M6 主量位 = 绿+秆掩膜行阈值（丛体掩膜——影不入绿/秆色系，闭合检验主位）；
#    M12 留档 = diff 掩膜行阈值（030.5 同法——含丛影带注记，量级对照非闭合检验位：
#    实测 diff 带被丛影拉宽〔ventricosa 391px vs 丛体 ~120px 级〕，影带读向注记）
heights = {}
xa_mask = {
    'fortunei-6m': ('4-xasset-fortunei-6m.png', 0.4866, 8),
    'ventricosa-6m': ('4-xasset-ventricosa-6m.png', 1.8828, 12),
    'multiplex-6m': ('4-xasset-multiplex-6m.png', 6.3528, 30),
}
for name, (fp, env, thr) in xa_mask.items():
    im, ip, _ = load(os.path.join(F, fp))
    rows3 = []
    for y in range(Y0, Y1):
        c = 0
        for x in range(X0, X1, 2):
            px = ip[x, y]
            if greenish(px) or culmish(px):
                c += 1
        rows3.append((y, c))
    band_rows = [y for y, c in rows3 if c >= thr]
    if band_rows:
        heights[name] = {'bandY': [min(band_rows), max(band_rows)], 'pxH': max(band_rows) - min(band_rows),
                         'clipped': min(band_rows) <= Y0 or max(band_rows) >= Y1 - 1, 'envelope': env,
                         'thr': thr, 'method': 'green+culm mask'}
xa_diff = {
    'fortunei-12m': ('4-xasset-fortunei-12m.png', 4),
    'ventricosa-12m': ('4-xasset-ventricosa-12m.png', 10),
    'multiplex-12m': ('4-xasset-multiplex-12m.png', 40),
    'nigra-12m': ('4-xasset-nigra-12m.png', 40),
}
env12 = {'fortunei-12m': 0.4866, 'ventricosa-12m': 1.8828, 'multiplex-12m': 6.3528, 'nigra-12m': 6.7762}
for name, (fp, thr) in xa_diff.items():
    im, ip, _ = load(os.path.join(F, fp))
    ie, iep, _ = load(os.path.join(F, '4-empty-12m.png'))
    rows3 = []
    for y in range(Y0, Y1):
        c = 0
        for x in range(X0, X1, 2):
            if ip[x, y] != iep[x, y]:
                c += 1
        rows3.append((y, c))
    band_rows = [y for y, c in rows3 if c >= thr]
    if band_rows:
        heights[name] = {'bandY': [min(band_rows), max(band_rows)], 'pxH': max(band_rows) - min(band_rows),
                         'clipped': min(band_rows) <= Y0 or max(band_rows) >= Y1 - 1, 'envelope': env12[name],
                         'thr': thr, 'method': 'diff mask (incl. shadow band)'}
result['crossAsset'] = heights

# ── 4) 地被片植行带（视口限界在场差分行带 + 填充比——三机位）─────────────────────────
g_res = {}
for az in ['az35', 'az90', 'az0']:
    ib, ibp, _ = load(os.path.join(F, f'4-groundcover-8m-{az}.png'))
    ieb, iebp, _ = load(os.path.join(F, f'4-groundcover-empty-{az}.png'))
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
    g_res[az] = {'diffPxViewport': n, 'bbox': [minx, miny, maxx, maxy], 'fillPct': fill,
                 'peakRowY': peakY, 'peakRowPx': peak,
                 'viewportPct': round(100 * n / ((X1 - X0) * (Y1 - Y0)), 1)}
result['groundcover'] = g_res

# ── 5) 镶边窄带行带（az0 正面 + az35 俯瞰）────────────────────────────────────────
ed_res = {}
for az in ['az0', 'az35']:
    ib, ibp, _ = load(os.path.join(F, f'4-edging-6m-{az}.png'))
    ieb, iebp, _ = load(os.path.join(F, f'4-edging-empty-{az}.png'))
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
    ed_res[az] = {'diffPxViewport': n, 'bbox': [minx, miny, maxx, maxy], 'fillPct': fill,
                  'peakRowY': peakY, 'peakRowPx': peak,
                  'viewportPct': round(100 * n / ((X1 - X0) * (Y1 - Y0)), 1)}
result['edging'] = ed_res

# ── 6) crops（判读员视口裁剪帧——UI 面板干扰剔除）────────────────────────────────────
crops = {
    'crop-baseline.png': ('4-baseline-retake.png', (X0, Y0, X1, Y1)),
    'crop-near-1p5-default.png': ('4-near-1p5-default.png', (X0, Y0, X1, Y1)),
    'crop-near-1p5-striped.png': ('4-near-1p5-striped.png', (X0, Y0, X1, Y1)),
    'crop-cards-7m.png': ('4-cards-7m.png', (X0, Y0, X1, Y1)),
    'crop-levels-az90.png': ('4-levels-10m-az90.png', (X0, Y0, X1, Y1)),
    'crop-scale-6m-az90.png': ('4-scale-6m-az90.png', (X0, Y0, X1, Y1)),
    'crop-groundcover-az35.png': ('4-groundcover-8m-az35.png', (X0, Y0, X1, Y1)),
    'crop-groundcover-az0.png': ('4-groundcover-8m-az0.png', (X0, Y0, X1, Y1)),
    'crop-edging-az0.png': ('4-edging-6m-az0.png', (X0, Y0, X1, Y1)),
    'crop-xasset-fortunei-6m.png': ('4-xasset-fortunei-6m.png', (X0, Y0, X1, Y1)),
    'crop-xasset-ventricosa-6m.png': ('4-xasset-ventricosa-6m.png', (X0, Y0, X1, Y1)),
}
for out, (fp, box) in crops.items():
    Image.open(os.path.join(F, fp)).convert('RGB').crop(box).save(os.path.join(CROPS, out))
result['crops'] = sorted(crops.keys())

with open(os.path.join(OUT, 'context-analysis.json'), 'w', encoding='utf-8') as f:
    json.dump(result, f, indent=1)
print(json.dumps(result, indent=1)[:5000])
