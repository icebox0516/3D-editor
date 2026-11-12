# T030.4 Step 4 语境横照读向量化 + 跨资产比例 + 双卡色层差分 + 视口裁剪帧
# （030.3 clump-hedge-analysis3.py 派生——竹篱逐行带形态法换竹径列植/园区背景密植带双主位；
#   新增：① 跨资产同机位像素高比例〔030.3 O-6 比例法〕② 双卡色层差分 JSON〔030.3
#   diff-cards-step4.json 形状 + 通道 delta〕③ 视口限界在场差分（排 UI 区）④ 视口裁剪
#   判读帧 crops + retake-vs-3c / retake-vs-powder 差分图）
# 用法：python -I context-analysis.py   （cwd = repo root）
import json, os
from PIL import Image

ROOT = r'docs/acceptance/t030/030.4'
F = os.path.join(ROOT, 'step4', 'frames')
F3C = os.path.join(ROOT, '_step3c', 'frames')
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
    # 秆色（绿-黄绿暗调，非纯绿）：绿黄系且不过暗（排深影）非天空（030.3 同款）
    r, g, bl = px[:3]
    if r > 200 and g > 200 and bl > 200: return False
    return (g >= r - 4 and g > bl) and not (bl > g and bl > 120)

# ── 1) 双卡色层差分（default retake vs powder 同机位——「秆变叶不变」纯色层净信号）────
a, ap, (w, h) = load(os.path.join(F, '4-baseline-retake.png'))
b, bp, _ = load(os.path.join(F, '4-baseline-powder.png'))
n = 0; minx = miny = 10**9; maxx = maxy = -1
dr = dg = db = dl = 0; upper = lower = 0
for y in range(h):
    for x in range(w):
        pa, pb = ap[x, y], bp[x, y]
        if pa != pb:
            n += 1
            dr += pb[0]-pa[0]; dg += pb[1]-pa[1]; db += pb[2]-pa[2]
            dl += (0.299*pb[0]+0.587*pb[1]+0.114*pb[2]) - (0.299*pa[0]+0.587*pa[1]+0.114*pa[2])
            minx = min(minx, x); maxx = max(maxx, x); miny = min(miny, y); maxy = max(maxy, y)
            (upper, lower) = (upper+1, lower) if y < 540 else (upper, lower+1)
result['diffCards'] = {
    'frame': f'{w}x{h}',
    'diffPx': n,
    'meanDeltaRGB': [round(dr/n, 1), round(dg/n, 1), round(db/n, 1)],
    'meanDeltaLuma': round(dl/n, 2),
    'bbox': {'minX': minx, 'minY': miny, 'maxX': maxx, 'maxY': maxy},
    'upperHalfPx': upper, 'lowerHalfPx': lower,
}
print('diffCards:', json.dumps(result['diffCards'], ensure_ascii=False))

# ── 2) 丛构式行带剖面（baseline-retake 绿+秆掩膜——散生二段式〔下裸秆带上冠带〕读向；
#      中心带 CX0-CX1 = 排轴指示器〔绿轴 @x320-408〕与缩小地图〔绿内容 @x1388-1588〕
#      叠加污染——两者均落在主视口 x 区间内，绿掩膜须限中心带）────
CX0, CX1 = 700, 1250
im, ip, (w, h) = load(os.path.join(F, '4-baseline-retake.png'))
mask = [[False]*w for _ in range(h)]
for y in range(Y0, Y1):
    for x in range(CX0, CX1):
        mask[y][x] = greenish(ip[x, y]) or culmish(ip[x, y])
ys = [y for y in range(Y0, Y1) if any(mask[y][x] for x in range(CX0, CX1))]
top, bot = min(ys), max(ys)
prof = {}
for y0 in range(top, bot+1, 32):
    y1 = min(bot, y0+31)
    cnt = 0; wmin = None; wmax = None
    for y in range(y0, y1+1):
        for x in range(X0, X1):
            if mask[y][x]:
                cnt += 1
                wmin = x if wmin is None or x < wmin else wmin
                wmax = x if wmax is None or x > wmax else wmax
    if cnt:
        prof[f'y{y0}-{y1}'] = {'px': cnt, 'span': [wmin, wmax], 'width': wmax-wmin+1}
result['clumpBody'] = {
    'greenPlusCulmBand': [top, bot], 'heightPx': bot-top,
    'rowProfile': prof,
    'maxWidth': max(v['width'] for v in prof.values()),
    'bottomRowWidth': prof[sorted(prof)[0]]['width'] if prof else None,
    'topRowWidth': prof[sorted(prof)[-1]]['width'] if prof else None,
}
print('clumpBody:', json.dumps({k: v for k, v in result['clumpBody'].items() if k != 'rowProfile'}, ensure_ascii=False))

# ── 3) 跨资产同机位像素高比例（O-6 比例法——M12 同参 12/35/8+day+freeze 逐丛单挂）────
def clump_height_px(path):
    # 中心带掩膜（CX0-CX1——排轴指示器/缩小地图 UI 绿污染；丛体居中恒落带内）
    im, ip, (w, h) = load(path)
    ys = [y for y in range(Y0, Y1) for x in range(CX0, CX1, 2) if greenish(ip[x, y]) or culmish(ip[x, y])]
    return (min(ys), max(ys), max(ys)-min(ys)) if ys else None

xa = {}
for tag, path in [('propinqua', os.path.join(F, '4-baseline-retake.png')),
                  ('nigra', os.path.join(F, '4-xasset-nigra-12m.png')),
                  ('multiplex', os.path.join(F, '4-xasset-multiplex-12m.png'))]:
    r = clump_height_px(path)
    xa[tag] = {'band': [r[0], r[1]], 'heightPx': r[2]}
ENV = {'propinqua': 7.9258, 'nigra': 6.7762, 'multiplex': 6.3528}  # 3c 探针包络账（各 Stage 头注）
xa['ratios'] = {
    'px_propinqua_over_nigra': round(xa['propinqua']['heightPx']/xa['nigra']['heightPx'], 4),
    'envelope_propinqua_over_nigra': round(ENV['propinqua']/ENV['nigra'], 4),
    'px_propinqua_over_multiplex': round(xa['propinqua']['heightPx']/xa['multiplex']['heightPx'], 4),
    'envelope_propinqua_over_multiplex': round(ENV['propinqua']/ENV['multiplex'], 4),
}
result['xassetRatio'] = xa
print('xassetRatio:', json.dumps(xa, ensure_ascii=False))

# ── 4) 语境横照行带剖面（视口限界在场差分掩膜 64px 行带 + 填充比——密度填充比型）────
def diff_mask_vp(mounted, empty, thresh=10):
    a, ap, (w, h) = load(mounted); b, bp, _ = load(empty)
    m = [[False]*w for _ in range(h)]
    for y in range(Y0, Y1):
        for x in range(X0, X1):
            pa, pb = ap[x, y], bp[x, y]
            if abs(pa[0]-pb[0])+abs(pa[1]-pb[1])+abs(pa[2]-pb[2]) > thresh:
                m[y][x] = True
    return m

for tag, mounted, empty in [
    ('path-az90', '4-path-14m-az90.png', '4-path-empty-az90.png'),
    ('path-az0', '4-path-14m-az0.png', '4-path-empty-az0.png'),
    ('path-az45', '4-path-14m-az45.png', '4-path-empty-az45.png'),
    ('grove-az90', '4-grove-14m-az90.png', '4-grove-empty-az90.png'),
    ('grove-az0', '4-grove-14m-az0.png', '4-grove-empty-az0.png'),
]:
    m = diff_mask_vp(os.path.join(F, mounted), os.path.join(F, empty))
    vp_px = sum(1 for y in range(Y0, Y1) for x in range(X0, X1) if m[y][x])
    xs = [x for y in range(Y0, Y1) for x in range(X0, X1) if m[y][x]]
    ys = [y for y in range(Y0, Y1) for x in range(X0, X1) if m[y][x]]
    bw = (max(xs)-min(xs)+1) if xs else 0; bh = (max(ys)-min(ys)+1) if ys else 0
    prof = {}
    for y0 in range(Y0, Y1, 64):
        cnt = sum(1 for y in range(y0, min(y0+64, Y1)) for x in range(X0, X1) if m[y][x])
        if cnt: prof[f'y{y0}'] = cnt
    result[f'ctx-{tag}'] = {
        'viewportDiffPx': vp_px,
        'viewportPct': round(100*vp_px/((X1-X0)*(Y1-Y0)), 1),
        'bbox': [min(xs), min(ys), max(xs), max(ys)] if xs else None,
        'bboxFillPct': round(100*vp_px/(bw*bh), 1) if bw else 0,
        'rowBands64': prof,
    }
    print(f'ctx-{tag}:', json.dumps(result[f'ctx-{tag}'], ensure_ascii=False)[:220])

# ── 5) retake-vs-3c 差分图（相位差归因素材——差异像素红叠加于 retake 视口裁剪底图）────
def diffmap(base_path, other_path, out_name, crop_name):
    im, ip, (w, h) = load(base_path)
    _, op, _ = load(other_path)
    crop = im.crop((X0, Y0, X1, Y1))
    cp = crop.load()
    n = 0
    for y in range(Y0, Y1):
        for x in range(X0, X1):
            if ip[x, y] != op[x, y]:
                cp[x-X0, y-Y0] = (255, 0, 0); n += 1
    crop.save(os.path.join(CROPS, crop_name))
    return n

n1 = diffmap(os.path.join(F, '4-baseline-retake.png'), os.path.join(F3C, '3c-baseline-default.png'),
             'x', '4-retake-vs-3c-diffmap.png')
n2 = diffmap(os.path.join(F, '4-baseline-retake.png'), os.path.join(F, '4-baseline-powder.png'),
             'x', '4-retake-vs-powder-diffmap.png')
result['diffmaps'] = {'retake-vs-3c-viewportDiffPx': n1, 'retake-vs-powder-viewportDiffPx': n2}
print('diffmaps:', json.dumps(result['diffmaps'], ensure_ascii=False))

# ── 6) 视口裁剪判读帧 crops（VLM 通道——全幅含 UI 面板干扰丛数误读 030.1 O-1 先例防误判）────
CROP_LIST = [
    '4-baseline-retake.png', '4-baseline-powder.png', '4-cards-10m.png',
    '4-near-6m-default.png', '4-near-6m-powder.png', '4-accent-8m.png',
    '4-path-14m-az90.png', '4-path-14m-az0.png', '4-path-14m-az45.png',
    '4-grove-14m-az90.png', '4-grove-14m-az0.png', '4-levels-16m.png',
    '4-scale-20m-az90.png', '4-xasset-nigra-12m.png', '4-xasset-multiplex-12m.png',
]
for name in CROP_LIST:
    im, _, _ = load(os.path.join(F, name))
    im.crop((X0, Y0, X1, Y1)).save(os.path.join(CROPS, name.replace('.png', '-crop.png')))
result['crops'] = [c.replace('.png', '-crop.png') for c in CROP_LIST] + \
                  ['4-retake-vs-3c-diffmap.png', '4-retake-vs-powder-diffmap.png']

with open(os.path.join(OUT, 'context-analysis.json'), 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print('written:', os.path.join(OUT, 'context-analysis.json'))
