# T030.3 Step 4 丛构式/竹篱带/网格尺度 本地像素分析（VLM 通道不可用的像素承证面——
# 判读纪律：结论以本地像素量化为准）
#   · 丛构式（4-baseline-retake vs 4-empty-ref 同机位）：丛体掩膜 → 逐行宽度包络
#     （伞形上宽下窄轮廓 = 底部窄/最大宽比）+ 绿像素沿 y 分布（满秆枝叶通体绿）；
#   · 竹篱带（4-hedge-12m-az90/az0 vs 4-hedge-empty-ref）：带体掩膜 → 横向连续性
#     （近连续竖向遮挡体）+ 下密上疏（行密度沿 y 递减）+ 带高像素域；
#   · 网格尺度（4-scale-20m-az90）：地面区等距竖线检测 → 5m 网格单元像素间距
#     → 丛高像素/网格单元 = 秆高米数（构造账仲裁位）。
# 用法：python -I clump-hedge-analysis.py
import json, os
from PIL import Image

ROOT = r'D:\3D-editor\docs\acceptance\t030\030.3'
F = os.path.join(ROOT, 'step4', 'frames')
OUT = os.path.join(ROOT, 'step4', 'tools', 'clump-hedge-analysis.json')
result = {}

def diff_mask(mounted, empty, thresh=10):
    a = Image.open(os.path.join(F, mounted)).convert('RGB'); ap = a.load()
    b = Image.open(os.path.join(F, empty)).convert('RGB'); bp = b.load()
    w, h = a.size
    mask = [[False] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            pa, pb = ap[x, y], bp[x, y]
            if abs(pa[0]-pb[0]) + abs(pa[1]-pb[1]) + abs(pa[2]-pb[2]) > thresh:
                mask[y][x] = True
    return a, b, mask, w, h

def greenish(px):
    r, g, bl = px[:3]
    return g > r + 8 and g > bl + 8

# ── 1) 丛构式（单丛 M12 帧） ─────────────────────────────────
a, b, mask, w, h = diff_mask('4-baseline-retake.png', '4-empty-ref.png')
rows = {}
for y in range(h):
    xs = [x for x in range(w) if mask[y][x]]
    if len(xs) >= 3:
        rows[y] = (min(xs), max(xs), len(xs))
ys = sorted(rows)
top, bot = min(ys), max(ys)
widths = {y: rows[y][1] - rows[y][0] for y in ys}
maxw_y = max(widths, key=widths.get)
# 底部带（丛足上 10% 高度）与最大宽行
bottom_band = [y for y in ys if y >= bot - (bot - top) * 0.12]
bottom_w = max(widths[y] for y in bottom_band)
maxw = widths[maxw_y]
# 绿分布（掩膜内绿像素按 64px 行带）
gbands = {}
for y in range(top, bot + 1):
    band = y // 64
    tot = g_ = 0
    for x in range(w):
        if mask[y][x]:
            tot += 1
            if greenish(a.load()[x, y] if False else (a.load()[x, y])): g_ += 1
    if tot:
        d = gbands.setdefault(band, [0, 0]); d[0] += g_; d[1] += tot
green_profile = {f'y{k*64}-{k*64+63}': round(v[0] / v[1] * 100, 1) for k, v in sorted(gbands.items())}
result['clump'] = {
    'top': top, 'bottom': bot, 'heightPx': bot - top,
    'widthEnvelope': {'bottomBandWidth': bottom_w, 'maxWidth': maxw, 'maxWidthRow': maxw_y,
                      'bottomToMaxRatio': round(bottom_w / maxw, 3)},
    'greenProfilePctByBand': green_profile,
}
print('clump:', json.dumps(result['clump'], ensure_ascii=False))

# ── 2) 竹篱带（az90 侧向 + az0 沿轴） ────────────────────────
for tag, mounted in [('az90', '4-hedge-12m-az90.png'), ('az0', '4-hedge-12m-az0.png')]:
    a, b, mask, w, h = diff_mask(mounted, '4-hedge-empty-ref.png')
    rows = {}
    for y in range(h):
        xs = [x for x in range(w) if mask[y][x]]
        if len(xs) >= 3:
            rows[y] = (min(xs), max(xs), len(xs))
    ys = sorted(rows)
    if not ys:
        result[f'hedge-{tag}'] = {'error': 'empty mask'}; continue
    top, bot = min(ys), max(ys)
    # 带体主区（去底部阴影带：掩码最宽 20% 行以下可能含影）——按行密度聚类：
    # 主带 = 行覆盖率（len/width）≥ 15% 的连续区
    cover = {y: rows[y][2] / (rows[y][1] - rows[y][0] + 1) for y in ys}
    main_ys = [y for y in ys if cover[y] >= 0.15]
    mtop, mbot = min(main_ys), max(main_ys)
    # 横向连续性（近连续竖向遮挡体）：主带中段每行的横向覆盖率（占整行视口宽）
    mid = mtop + (mbot - mtop) // 2
    midrows = [y for y in range(max(mtop, mid - 40), min(mbot, mid + 40))]
    hspan = {}
    for y in midrows:
        xs = [x for x in range(w) if mask[y][x]]
        hspan[y] = (min(xs), max(xs), len(xs))
    cont = sum(v[2] for v in hspan.values()) / (len(hspan) * w) if hspan else 0
    # 下密上疏：行掩膜像素按主带四分位
    q = (mbot - mtop) / 4 or 1
    quart = {}
    for name, lo, hi in [('Q1-top', mtop, mtop + q), ('Q2', mtop + q, mtop + 2 * q), ('Q3', mtop + 2 * q, mbot - q), ('Q4-bottom', mbot - q, mbot + 1)]:
        px = sum(sum(1 for x in range(w) if mask[y][x]) for y in range(int(lo), int(hi)))
        quart[name] = px
    result[f'hedge-{tag}'] = {
        'maskTop': top, 'maskBottom': bot, 'mainBandTop': mtop, 'mainBandBottom': mbot,
        'mainBandHeightPx': mbot - mtop,
        'midBandViewportCoverPct': round(cont * 100, 1),
        'densityQuartilesPx': quart,
        'bottomOverTopDensity': round(quart['Q4-bottom'] / quart['Q1-top'], 2) if quart['Q1-top'] else None,
    }
    print(f'hedge-{tag}:', json.dumps(result[f'hedge-{tag}'], ensure_ascii=False))

# ── 3) 网格尺度（scale-20m-az90 地面区等距竖线） ─────────────
im = Image.open(os.path.join(F, '4-scale-20m-az90.png')).convert('RGB'); ip = im.load()
w, h = im.size
# 地面网格线检测：地面亮线上像素（亮于邻域的竖向结构）。简化法：取 y∈[820..1040] 条带，
# 每列统计「亮线像素」数（与同行均值比显著亮的），列峰 = 网格线候选
def gridline_cols(y0, y1):
    colscore = {}
    for y in range(y0, y1):
        row = [ip[x, y] for x in range(308, 1600)]
        avg = sum(sum(p) / 3 for p in row) / len(row)
        for x in range(308 + 1, 1600 - 1):
            p = sum(ip[x, y]) / 3
            l = sum(ip[x - 1, y]) / 3; r = sum(ip[x + 1, y]) / 3
            if p > avg + 28 and p >= l and p >= r:
                colscore[x] = colscore.get(x, 0) + 1
    return sorted((x for x, c in colscore.items() if c >= (y1 - y0) * 0.5))
cols = gridline_cols(820, 1040)
spacings = [b2 - a2 for a2, b2 in zip(cols, cols[1:])]
med = sorted(spacings)[len(spacings) // 2] if spacings else None
result['grid'] = {'detectedCols': cols, 'spacings': spacings, 'medianSpacingPx': med}
print('grid:', json.dumps(result['grid'], ensure_ascii=False))

with open(OUT, 'w', encoding='utf-8') as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print('written:', OUT)
