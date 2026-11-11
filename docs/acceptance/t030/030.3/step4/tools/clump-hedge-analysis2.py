# T030.3 Step 4 补充分析 v2（同机位空参照修正 + 丛体本体口径 + 尺度换算）
#   · 竹篱带：4-hedge-12m-az90/az0 vs 4-hedge-empty-az90/az0（同机位——v1 的 az45 机位
#     错位差已修正）；带体 = 资产纯在场差分；
#   · 丛构式：单丛 M12 帧 diff 掩膜限制本体区 y≤700（排地面影带）——伞形轮廓 =
#     行宽包络底部/最大比 + 绿沿 y 全高分布（满秆枝叶）；
#   · 尺度：scale-20m-az90 绿掩膜高度 ÷ 网格线间距 151.5px × 5m（网格检测 v1 已得）。
# 用法：python -I clump-hedge-analysis2.py
import json, os
from PIL import Image

ROOT = r'D:\3D-editor\docs\acceptance\t030\030.3'
F = os.path.join(ROOT, 'step4', 'frames')
OUT = os.path.join(ROOT, 'step4', 'tools', 'clump-hedge-analysis2.json')
result = {}

def load(p):
    im = Image.open(os.path.join(F, p)).convert('RGB')
    return im, im.load(), im.size

def diff_mask(mounted, empty, thresh=10):
    a, ap, size = load(mounted)
    b, bp, _ = load(empty)
    w, h = size
    mask = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            pa, pb = ap[x, y], bp[x, y]
            if abs(pa[0]-pb[0]) + abs(pa[1]-pb[1]) + abs(pa[2]-pb[2]) > thresh:
                mask[y][x] = True
    return a, ap, mask, w, h

def greenish(px):
    r, g, bl = px[:3]
    return g > r + 8 and g > bl + 8

# ── 1) 竹篱带 v2（同机位） ────────────────────────────────────
for tag, mounted, empty in [('az90', '4-hedge-12m-az90.png', '4-hedge-empty-az90.png'),
                            ('az0', '4-hedge-12m-az0.png', '4-hedge-empty-az0.png')]:
    a, ap, mask, w, h = diff_mask(mounted, empty)
    rows = {}
    for y in range(h):
        xs = [x for x in range(w) if mask[y][x]]
        if len(xs) >= 3:
            rows[y] = (min(xs), max(xs), len(xs))
    ys = sorted(rows)
    top, bot = min(ys), max(ys)
    cover = {y: rows[y][2] / (rows[y][1] - rows[y][0] + 1) for y in ys}
    main_ys = [y for y in ys if cover[y] >= 0.15]
    mtop, mbot = min(main_ys), max(main_ys)
    mid = mtop + (mbot - mtop) // 2
    midrows = range(max(mtop, mid - 40), min(mbot, mid + 40))
    span = [(min((x for x in range(w) if mask[y][x]), default=0),
             max((x for x in range(w) if mask[y][x]), default=0)) for y in midrows]
    minx = min(s[0] for s in span); maxx = max(s[1] for s in span)
    fill = sum(sum(1 for x in range(w) if mask[y][x]) for y in midrows) / (len(span) * (maxx - minx + 1))
    q = (mbot - mtop) / 4 or 1
    quart = {}
    for name, lo, hi in [('Q1-top', mtop, mtop + q), ('Q2', mtop + q, mtop + 2 * q),
                         ('Q3', mtop + 2 * q, mbot - q), ('Q4-bottom', mbot - q, mbot + 1)]:
        quart[name] = sum(sum(1 for x in range(w) if mask[y][x]) for y in range(int(lo), int(hi)))
    result[f'hedge-{tag}'] = {
        'diffPx': sum(sum(1 for x in range(w) if mask[y][x]) for y in range(h)),
        'mainBand': [mtop, mbot], 'mainBandHeightPx': mbot - mtop,
        'bandHSpanPx': [minx, maxx],
        'midBandFillPctWithinSpan': round(fill * 100, 1),
        'densityQuartilesPx': quart,
        'bottomOverTopDensity': round(quart['Q4-bottom'] / quart['Q1-top'], 2) if quart['Q1-top'] else None,
    }
    print(f'hedge-{tag}:', json.dumps(result[f'hedge-{tag}'], ensure_ascii=False))

# ── 2) 丛构式 v2（本体区 y≤700 排影带） ──────────────────────
a, ap, mask, w, h = diff_mask('4-baseline-retake.png', '4-empty-ref.png')
LIM = 700
rows = {}
for y in range(0, LIM):
    xs = [x for x in range(w) if mask[y][x]]
    if len(xs) >= 3:
        rows[y] = (min(xs), max(xs), len(xs))
ys = sorted(rows)
top, bot = min(ys), max(ys)
widths = {y: rows[y][1] - rows[y][0] for y in ys}
# 伞形轮廓：三段宽（底 15% / 中 / 顶 15%）——底部窄顶宽 = 伞形
span = bot - top
seg = {}
for name, lo, hi in [('bottom15', bot - span * 0.15, bot + 1), ('mid', top + span * 0.4, top + span * 0.6),
                     ('top15', top, top + span * 0.15 + 1)]:
    seg[name] = max((widths[y] for y in ys if lo <= y <= hi), default=0)
gbands = {}
for y in range(top, bot + 1):
    band = y // 64
    tot = g_ = 0
    for x in range(w):
        if mask[y][x]:
            tot += 1
            if greenish(ap[x, y]): g_ += 1
    if tot:
        d = gbands.setdefault(band, [0, 0]); d[0] += g_; d[1] += tot
green_profile = {f'y{k*64}-{k*64+63}': round(v[0] / v[1] * 100, 1) for k, v in sorted(gbands.items())}
result['clump'] = {
    'bodyBand': [top, bot], 'bodyHeightPx': bot - top,
    'widthSegPx': seg,
    'topOverBottomWidth': round(seg['top15'] / seg['bottom15'], 2) if seg['bottom15'] else None,
    'greenProfilePctByBand': green_profile,
}
print('clump:', json.dumps(result['clump'], ensure_ascii=False))

# ── 3) 尺度（scale-20m-az90：绿掩膜高 ÷ 网格 151.5px × 5m） ──
im, ip, (w, h) = load('4-scale-20m-az90.png')
pts = [(x, y) for y in range(h) for x in range(0, w, 2) if greenish(ip[x, y])]
if pts:
    xs = [p[0] for p in pts]; ys2 = [p[1] for p in pts]
    gy0, gy1 = min(ys2), max(ys2)
    # 网格线间距 151.5px = 5m（v1 检测：列对 [318,325]/[477,484]/[635,642]/[794,801]/[952]）
    grid_px_per_m = 151.5 / 5
    culm_h_m = (gy1 - gy0) / grid_px_per_m
    # 底部参照：网格线最低检测行（y1040 检测带）——绿掩膜底 = 丛足附近（满秆枝叶）
    result['scale'] = {
        'greenMaskY': [gy0, gy1], 'greenMaskHeightPx': gy1 - gy0,
        'greenMaskX': [min(xs), max(xs)],
        'gridPxPer5m': 151.5,
        'impliedCulmHeightM': round(culm_h_m, 2),
        'impliedCrownWidthM': round((max(xs) - min(xs)) / grid_px_per_m, 2),
    }
    print('scale:', json.dumps(result['scale'], ensure_ascii=False))

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print('written:', OUT)
