# T034 资产质量审计 · asset_trashbin 像素量化判读（VLM 仅导航，结论以本量化为准——判读纪律沿 precedents/bamboo.md）
# 输入：shoot.mjs 落盘的 10 帧（972×752 主视口裁剪）
# 输出：pixel-analysis.json + 对照裁剪帧（README 引用）
# 度量面：
#   A. 注入贡献差分（06 注入 vs 07 剥离，同机位同几何同点位）：差分像素占比/均值/通道主导 + 分桶（桶身/盖）统计
#   B. 漆斑驳（paint-bin-shell fbm）：桶身绿掩膜内 24px 块均值明度标准差（低频斑块度）06 vs 07 对照
#   C. 竖划痕（smoothstep(0.66,0.9) 露亮金属）：桶身列向明度残差峰检测（列基线=滑动中位）02/03 两方位
#   D. v 缘接触暗带：桶身掩膜上/下 12% 带与中带明度差（02/03）
#   E. 翻盖感（前缘微抬 5°）：04 帧翻盖板近缘侧 vs 远缘侧贴邻暗缝像素占比（抬起的近缘下可见暗腔缝）
#   F. 车削环纹（metal-lathe-lid）：05 帧盖沿侧壁行向明度剖面谱峰计数（环纹行数/平均行距）
import json
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent.parent


def load(name):
    return np.asarray(Image.open(HERE / f"{name}.png").convert("RGB"), dtype=np.float64)


def lum(img):
    return 0.2126 * img[..., 0] + 0.7152 * img[..., 1] + 0.0722 * img[..., 2]


def green_mask(img):
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    return (g > r + 6) & (g > b + 6) & (g > 40) & (g < 220)


def bbox_of(mask):
    ys, xs = np.where(mask)
    if len(ys) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())


out = {}

# ── A. 注入差分 06 vs 07（同机位同几何同点位；唯一差异 = onBeforeCompile 注入）──
a6, a7 = load("06-ab-injected"), load("07-ab-plain")
diff = np.abs(a6 - a7)
diff_max = diff.max(axis=2)
changed = diff_max > 8  # 显著差异像素（8/255 门槛，抗 PNG 无损但抗锯齿微小抖动）
total = diff_max.size
ys, xs = np.where(changed)
out["ab_diff"] = {
    "changedPct": round(100 * changed.sum() / total, 2),
    "meanAbsDeltaOnChanged": round(float(diff_max[changed].mean()), 2) if changed.any() else 0,
    "changedBBox": [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())] if changed.any() else None,
    "perChannelMeanAbs": {c: round(float(diff[..., i].mean()), 3) for c, i in zip("rgb", range(3))},
    "frame": "972x752 viewport clip",
}
# 桶身绿域内差分（斑驳+划痕主承重面）
gm6 = green_mask(a6)
out["ab_diff"]["greenRegionChangedPct"] = round(100 * changed[gm6].sum() / max(gm6.sum(), 1), 2)
out["ab_diff"]["greenRegionPixels"] = int(gm6.sum())

# ── B. 漆斑驳：桶身绿掩膜 24px 块均值明度标准差（06 注入 vs 07 剥离；02 为实拍桶身）──
def mottle(img, mask, block=24):
    L = lum(img)
    h, w = L.shape
    vals = []
    for y in range(0, h - block, block):
        for x in range(0, w - block, block):
            m = mask[y : y + block, x : x + block]
            if m.sum() > block * block * 0.6:  # 块内 predominantly 桶身绿
                vals.append(L[y : y + block, x : x + block][m].mean())
    v = np.array(vals)
    return {"blocks": int(v.size), "blockMeanStd": round(float(v.std()), 2), "blockMeanP5": round(float(np.percentile(v, 5)), 1), "blockMeanP95": round(float(np.percentile(v, 95)), 1)}

out["mottle"] = {
    "ab_injected_06": mottle(a6, green_mask(a6)),
    "ab_plain_07": mottle(a7, green_mask(a7)),
    "shell_close_02": mottle(load("02-shell-close-a"), green_mask(load("02-shell-close-a"))),
    "shell_close_03": mottle(load("03-shell-close-b"), green_mask(load("03-shell-close-b"))),
}

# ── C. 竖划痕：桶身列向明度残差峰（02/03 + 06 注入对照 07 剥离）──
def scratches(img, thresh_col=4.0, min_cols=2, row_thresh=6.0):
    L = lum(img)
    gm = green_mask(img)
    # 限定桶身主体中央带（近景帧桶身占中幅；排除地面/盖）
    h, w = L.shape
    cols = []
    for x in range(w):
        m = gm[:, x]
        if m.sum() > 60:  # 该列桶身绿足够长（桶身竖带）
            cols.append((x, float(L[:, x][m].mean())))
    if len(cols) < 40:
        return {"error": "桶身竖带不足"}
    xs = np.array([c[0] for c in cols])
    cm = np.array([c[1] for c in cols])
    # 列基线 = 滑动中位（窗 41 列）——压掉低频光照/斑驳，保留高频亮线
    base = np.array([np.median(cm[max(0, i - 20) : i + 21]) for i in range(len(cm))])
    resid = cm - base
    streaks = []
    i = 0
    while i < len(xs):
        if resid[i] > thresh_col:
            j = i
            while j + 1 < len(xs) and xs[j + 1] == xs[j] + 1 and resid[j + 1] > thresh_col * 0.5:
                j += 1
            if j - i + 1 >= min_cols:
                streaks.append({"xRange": [int(xs[i]), int(xs[j])], "width": int(xs[j] - xs[i] + 1), "amp": round(float(resid[i : j + 1].max()), 1)})
            i = j + 1
        else:
            i += 1
    # 竖向连续性：每条划痕列内，行亮度超过该行中位+row_thresh 的绿像素占比
    cont = []
    for s in streaks:
        runs = []
        for x in range(s["xRange"][0], s["xRange"][1] + 1):
            m = gm[:, x]
            if m.sum() == 0:
                continue
            colL = L[:, x]
            rowmed = np.median(colL[m])
            runs.append(float((colL[m] > rowmed + row_thresh).mean()))
        if runs:
            cont.append(round(float(np.mean(runs)), 2))
    for s, c in zip(streaks, cont):
        s["verticalContinuity"] = c
    return {"columnsSampled": int(len(xs)), "streakCount": len(streaks), "streaks": streaks[:12]}

out["scratches"] = {
    "shell_close_02": scratches(load("02-shell-close-a")),
    "shell_close_03": scratches(load("03-shell-close-b")),
    "ab_injected_06": scratches(a6),
    "ab_plain_07": scratches(a7),
}

# ── D. v 缘接触暗带：桶身掩膜上/下 12% 带与中带明度（02/03）──
def rim_bands(img):
    L = lum(img)
    gm = green_mask(img)
    ys, xs = np.where(gm)
    y0, y1 = ys.min(), ys.max()
    H = y1 - y0
    bands = {}
    for name, (ya, yb) in {"top12": (y0, y0 + int(H * 0.12)), "mid": (y0 + int(H * 0.35), y0 + int(H * 0.65)), "bottom12": (y1 - int(H * 0.12), y1)}.items():
        m = gm[ya:yb, :]
        bands[name] = round(float(L[ya:yb, :][m].mean()), 1) if m.sum() else None
    bands["topVsMidDelta"] = round(bands["top12"] - bands["mid"], 1) if bands["top12"] and bands["mid"] else None
    bands["bottomVsMidDelta"] = round(bands["bottom12"] - bands["mid"], 1) if bands["bottom12"] and bands["mid"] else None
    return bands

out["rim_bands"] = {"shell_close_02": rim_bands(load("02-shell-close-a")), "shell_close_03": rim_bands(load("03-shell-close-b"))}

# ── E. 翻盖感：04 帧翻盖板近缘（前缘抬起侧）贴邻暗缝 vs 远缘侧 ──
def flap_edge(name):
    img = load(name)
    h, w, _ = img.shape
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    # 翻盖板 = 亮绿薄板（比桶身绿更亮且偏黄绿）；近景俯视下位于画面中上部
    flap = (g > 90) & (g > r + 10) & (g > b + 10) & (r > 60)
    flap[int(h * 0.55) :, :] = False  # 只在上半幅找（桶身在下半）
    bb = bbox_of(flap)
    if bb is None:
        return {"error": "flap not found"}
    x0, y0, x1, y1 = bb
    dark = (lum(img) < 70) & (r < 80) & (g < 90)  # 近黑内衬暗腔
    band = max(3, (y1 - y0) // 8)
    below = dark[y1 + 2 : y1 + 2 + band, x0 : x1 + 1]  # 板下缘（图像下 = 靠相机近缘 = 前缘抬起侧）
    above = dark[max(0, y0 - 2 - band) : y0 - 2, x0 : x1 + 1]  # 板上缘（远缘 = 埋入凸顶侧）
    return {
        "flapBBox": [x0, y0, x1, y1],
        "flapSizePx": [int(x1 - x0), int(y1 - y0)],
        "nearEdgeDarkSeamPct": round(100 * below.mean(), 1) if below.size else None,
        "farEdgeDarkSeamPct": round(100 * above.mean(), 1) if above.size else None,
    }

out["flap_edge"] = flap_edge("04-inlet-close")

# ── F. 车削环纹：05 帧盖沿侧壁行向明度剖面谱峰 ──
def lathe_rings(name):
    img = load(name)
    L = lum(img)
    h, w = L.shape
    # 盖域 = 中低明度非绿非天空（画面中上部），取盖沿侧壁竖直带（盖的中央竖带）
    r, g, b = img[..., 0], img[..., 1], img[..., 2]
    lid = (L < 140) & (np.abs(r - g) < 30) & (np.abs(g - b) < 30)
    lid[int(h * 0.62) :, :] = False
    bb = bbox_of(lid)
    if bb is None:
        return {"error": "lid not found"}
    x0, y0, x1, y1 = bb
    cx = (x0 + x1) // 2
    band = L[max(y0, y0 + 5) : y1, max(0, cx - 24) : cx + 25]  # 中央竖带（侧壁+端面过带）
    prof = band.mean(axis=1)
    # 谱峰：行明度减滑动中位（窗 15）残差 > 2.5 的行簇
    base = np.array([np.median(prof[max(0, i - 7) : i + 8]) for i in range(len(prof))])
    resid = prof - base
    peaks = []
    i = 0
    while i < len(resid):
        if resid[i] > 2.5:
            j = i
            while j + 1 < len(resid) and resid[j + 1] > 1.2:
                j += 1
            if j - i + 1 >= 1:
                peaks.append((i, j))
            i = j + 1
        else:
            i += 1
    centers = [(p[0] + p[1]) / 2 for p in peaks]
    spacings = np.diff(centers) if len(centers) > 1 else np.array([])
    return {
        "lidBBox": [x0, y0, x1, y1],
        "profileRows": int(len(prof)),
        "brightRingLineCount": len(peaks),
        "meanSpacingPx": round(float(spacings.mean()), 1) if spacings.size else None,
        "spacingStdPx": round(float(spacings.std()), 1) if spacings.size else None,
    }

out["lathe_rings"] = lathe_rings("05-lid-close")

# ── 裁剪帧（README 引用）──
crops = {
    "crop-02-shell.png": ("02-shell-close-a.png", (0.18, 0.12, 0.85, 0.75)),
    "crop-03-shell-b.png": ("03-shell-close-b.png", (0.18, 0.12, 0.85, 0.75)),
    "crop-04-inlet.png": ("04-inlet-close.png", (0.25, 0.10, 0.80, 0.62)),
    "crop-05-lid.png": ("05-lid-close.png", (0.25, 0.10, 0.80, 0.65)),
    "crop-08-pair.png": ("08-ab-pair.png", (0.08, 0.08, 0.95, 0.92)),
}
for out_name, (src, (fx0, fy0, fx1, fy1)) in crops.items():
    im = Image.open(HERE / src)
    w, h = im.size
    im.crop((int(fx0 * w), int(fy0 * h), int(fx1 * w), int(fy1 * h))).save(HERE / out_name)

(HERE / "pixel-analysis.json").write_text(json.dumps(out, indent=2, ensure_ascii=False), encoding="utf-8")
print(json.dumps(out, indent=2, ensure_ascii=False))
