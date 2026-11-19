# -*- coding: utf-8 -*-
# R-asset_bamboo_ventricosa 像素量化（B6-F1：canopy 远档 y 比 +37.3% 的可见性）
# 方法 = 家族先例「在场差分」：同相机有丛帧 vs 空参照帧的逐像素差 > 阈值 = 植物掩膜；
# 掩膜 bbox 高/宽 + 行分布 → 剪影高度比（ab 对）与并排左右带（pair 帧）。
# 另产视口裁剪 ×6 最近邻放大判读帧（crops/）。
import json
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..")
CROPS = os.path.join(OUT, "crops")
os.makedirs(CROPS, exist_ok=True)
THRESH = 24  # 通道差绝对阈值（静止相机 + 冻结姿态：差分仅来自丛体）


def load(name):
    return Image.open(os.path.join(OUT, name + ".png")).convert("RGB")


def mask_of(frame, empty):
    w, h = frame.size
    pf, pe = frame.load(), empty.load()
    cols_with = [0] * w
    rows_with = [0] * h
    n = 0
    top_row = [h] * w  # 每列最高植物像素（y 小 = 高）
    for y in range(h):
        for x in range(w):
            a, b = pf[x, y], pe[x, y]
            if abs(a[0] - b[0]) > THRESH or abs(a[1] - b[1]) > THRESH or abs(a[2] - b[2]) > THRESH:
                n += 1
                cols_with[x] += 1
                rows_with[y] += 1
                if y < top_row[x]:
                    top_row[x] = y
    xs = [x for x in range(w) if cols_with[x] > 0]
    ys = [y for y in range(h) if rows_with[y] > 0]
    return {
        "px": n,
        "bbox": [min(xs), min(ys), max(xs), max(ys)] if xs else None,
        "h": (max(ys) - min(ys) + 1) if ys else 0,
        "w": (max(xs) - min(xs) + 1) if xs else 0,
        "rows": rows_with,
        "top_row": top_row,
    }


def band_stats(mask, x0, x1):
    """列带 [x0,x1) 内植物行分布与剪影高（带内任一列有植物像素的行集）"""
    rows = mask["rows"]
    h = len(rows)
    rowset = [y for y in range(h) if any(mask["top_row"][x] < h for x in range(x0, x1))]
    # 更直接：带内每列 top → 最高点；行覆盖需重扫，退化为 bbox 口径（带内列全零时 None）
    tops = [mask["top_row"][x] for x in range(x0, x1) if mask["top_row"][x] < h]
    if not tops:
        return None
    return {"minTopY": min(tops), "cols": len(tops)}


result = {}

# ── A/B 对（单丛同相机）：剪影高度 px 与比值 ──
for dist in ("48m", "90m"):
    empty = load("empty-" + dist)
    hi = mask_of(load("ab-high-" + dist), empty)
    ca = mask_of(load("ab-canopy-" + dist), empty)
    result["ab-" + dist] = {
        "high": {"px": hi["px"], "bbox": hi["bbox"], "h_px": hi["h"], "w_px": hi["w"]},
        "canopy": {"px": ca["px"], "bbox": ca["bbox"], "h_px": ca["h"], "w_px": ca["w"]},
        "hRatio_px": round(ca["h"] / hi["h"], 4) if hi["h"] else None,
        "wRatio_px": round(ca["w"] / hi["w"], 4) if hi["w"] else None,
    }

# ── pair 帧左右带（High/Mid 左 = x<960 / Canopy 右 = x>=960）──
empty48 = load("empty-48m")
for name in ("pair-high-canopy-48m", "pair-mid-canopy-48m"):
    m = mask_of(load(name), empty48)
    left = band_stats(m, 0, 960)
    right = band_stats(m, 960, 1920)
    # 左右剪影高度：带内 top 最小值与掩膜底行之差（底行全局 = 地面接触带）
    ys = [y for y in range(1080) if m["rows"][y] > 0]
    base = max(ys) if ys else 0
    result[name] = {
        "px": m["px"],
        "left": {"topY": left["minTopY"], "h_px": base - left["minTopY"] + 1} if left else None,
        "right": {"topY": right["minTopY"], "h_px": base - right["minTopY"] + 1} if right else None,
    }
    if result[name]["left"] and result[name]["right"]:
        result[name]["rightOverLeft_hRatio"] = round(
            result[name]["right"]["h_px"] / result[name]["left"]["h_px"], 4)

# ── grove 帧：植物行带 + 丛顶分布（canopy vs mid 同场同相机）──
emptyg = load("grove-empty-57m")
for name in ("grove-canopy-57m", "grove-mid-57m"):
    m = mask_of(load(name), emptyg)
    ys = [y for y in range(1080) if m["rows"][y] > 0]
    result[name] = {
        "px": m["px"],
        "band": [min(ys), max(ys)] if ys else None,
        "bandH_px": (max(ys) - min(ys) + 1) if ys else 0,
        "rowPeak": max(m["rows"]) if m["rows"] else 0,
    }

# ── crops：判读用 ×6 放大（ab 对 + pair 帧）──
def crop_zoom(src_name, box, out_name, zoom=6):
    im = load(src_name).crop(box)
    im = im.resize((im.width * zoom, im.height * zoom), Image.NEAREST)
    im.save(os.path.join(CROPS, out_name + ".png"))

# ab 48m：丛心 x≈960（单丛在原点）；掩膜 bbox 定位
for dist, tag in (("48m", "48m"), ("90m", "90m")):
    hi = result["ab-" + dist]["high"]["bbox"]
    ca = result["ab-" + dist]["canopy"]["bbox"]
    if hi:
        x0, y0, x1, y1 = hi
        crop_zoom("ab-high-" + dist, (max(0, x0 - 30), max(0, y0 - 30), min(1920, x1 + 30), min(1080, y1 + 30)), "crop-ab-high-" + tag)
    if ca:
        x0, y0, x1, y1 = ca
        crop_zoom("ab-canopy-" + dist, (max(0, x0 - 30), max(0, y0 - 30), min(1920, x1 + 30), min(1080, y1 + 30)), "crop-ab-canopy-" + tag)
crop_zoom("pair-high-canopy-48m", (700, 380, 1220, 700), "crop-pair-high-canopy-48m")
crop_zoom("pair-mid-canopy-48m", (700, 380, 1220, 700), "crop-pair-mid-canopy-48m")
crop_zoom("grove-canopy-57m", (560, 300, 1360, 860), "crop-grove-canopy-57m", zoom=2)
crop_zoom("grove-mid-57m", (560, 300, 1360, 860), "crop-grove-mid-57m", zoom=2)

with open(os.path.join(OUT, "pixel-analysis.json"), "w", encoding="utf-8") as f:
    json.dump(result, f, ensure_ascii=False, indent=1)
print(json.dumps(result, ensure_ascii=False, indent=1))
