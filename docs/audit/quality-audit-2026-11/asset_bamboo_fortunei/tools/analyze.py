# -*- coding: utf-8 -*-
# T034 质量审计 · asset_bamboo_fortunei B6-F1 像素量化（030.6 pixel-quantify.py 同法派生）。
# 输入口径：solo-{high,canopy}/empty 同机位成对帧（m16/m30/m60）→ 对 empty 差分
# 提取丛剪影（|ΔRGB| 任通道 > 10 的像素 = 前景），量剪影 bbox 高/宽 + 剪影高差；
# field canopy/high/empty（m20）同法整片量化；pair 帧左右半幅分别提取。
# 运行：python -I analyze.py（产物 analyze-result.json）
import json
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parent
TH = 10  # 前景差分阈值（8bit RGB 任通道）


def load(name):
    for cand in OUT.glob(f"??-{name}.png"):
        return np.asarray(Image.open(cand).convert("RGB"), dtype=np.int16)
    return np.asarray(Image.open(OUT / f"{name}.png").convert("RGB"), dtype=np.int16)


def silhouette(a, b):
    """对 empty 参照 b 的差分前景掩膜 → (mask, bbox rows/cols)"""
    diff = np.abs(a - b).max(axis=2)
    mask = diff > TH
    if not mask.any():
        return mask, None
    rows = np.where(mask.any(axis=1))[0]
    cols = np.where(mask.any(axis=0))[0]
    return mask, (int(rows[0]), int(rows[-1]), int(cols[0]), int(cols[-1])), int(mask.sum())


result = {"threshold": TH, "solo": {}, "field": {}, "pair": {}}

for m in ("m16", "m30", "m60"):
    empty = load(f"empty-{m}")
    entry = {}
    for rep in ("high", "canopy"):
        mask, bbox, px = silhouette(load(f"solo-{rep}-{m}"), empty)
        entry[rep] = {"bbox": bbox, "px": px,
                      "h": (bbox[1] - bbox[0] + 1) if bbox else 0,
                      "w": (bbox[3] - bbox[2] + 1) if bbox else 0}
    if entry["high"]["h"] and entry["canopy"]["h"]:
        entry["deltaH"] = entry["canopy"]["h"] - entry["high"]["h"]
        entry["pixelYRatio"] = round(entry["canopy"]["h"] / entry["high"]["h"], 4)
        entry["topExceedPx"] = entry["high"]["bbox"][0] - entry["canopy"]["bbox"][0]  # canopy 顶比 high 顶高出（行号更小=更高）
        entry["bottomDropPx"] = entry["canopy"]["bbox"][1] - entry["high"]["bbox"][1]
        entry["widthDeltaPx"] = entry["canopy"]["w"] - entry["high"]["w"]
    result["solo"][m] = entry

# field（m20 参照 empty-m20 同机位）
emptyf = load("field-empty-m20")
for rep in ("canopy", "high"):
    mask, bbox, px = silhouette(load(f"field-{rep}-m20"), emptyf)
    result["field"][rep] = {"bbox": bbox, "px": px,
                            "h": (bbox[1] - bbox[0] + 1) if bbox else 0,
                            "w": (bbox[3] - bbox[2] + 1) if bbox else 0}

# pair 帧：左右半幅分别剪影（left=high @ x=-2, right=canopy @ x=+2）
for m in ("m16", "m30", "m60"):
    pair = load(f"pair-{m}")
    entry = {}
    for side, lo, hi in (("leftHigh", 0, 640), ("rightCanopy", 640, 1280)):
        half = pair[:, lo:hi]
        # 差分对象：网格/地面同在 → 用绿色主导掩膜（叶幕绿：G 明显高于 R/B）
        g = half[:, :, 1].astype(np.int16)
        r = half[:, :, 0].astype(np.int16)
        b = half[:, :, 2].astype(np.int16)
        mask = (g > r + 12) & (g > b + 8) & (g > 60)
        if not mask.any():
            entry[side] = None
            continue
        rows = np.where(mask.any(axis=1))[0]
        cols = np.where(mask.any(axis=0))[0]
        entry[side] = {"top": int(rows[0]), "bottom": int(rows[-1]),
                       "h": int(rows[-1] - rows[0] + 1), "w": int(cols[-1] - cols[0] + 1),
                       "px": int(mask.sum())}
    if entry.get("leftHigh") and entry.get("rightCanopy"):
        entry["deltaH"] = entry["rightCanopy"]["h"] - entry["leftHigh"]["h"]
        entry["pixelYRatio"] = round(entry["rightCanopy"]["h"] / entry["leftHigh"]["h"], 4)
    result["pair"][m] = entry

(OUT / "analyze-result.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
print(json.dumps(result, ensure_ascii=False, indent=1))
