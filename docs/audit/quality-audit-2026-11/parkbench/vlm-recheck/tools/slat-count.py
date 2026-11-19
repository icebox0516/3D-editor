# -*- coding: utf-8 -*-
# R-asset_parkbench 像素佐证（VLM 亲判轮自跑帧）：坐板 4 条 / 靠背 3 条的行带计数
# 06-front-elev（正立面——4 坐板条水平带）+ 03-back-macro（靠背——3 板条带）。
# 方法：暖木色掩膜（r>g>b 且 r-b>18）在竖直探针列带上做逐行覆盖 → 连通行带数。
from PIL import Image
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..")


def row_bands(img_path, x0, x1, y0, y1):
    im = Image.open(img_path).convert("RGB")
    px = im.load()
    rows = []
    for y in range(y0, y1):
        c = 0
        for x in range(x0, x1):
            r, g, b = px[x, y]
            if r > g > b and (r - b) > 18:
                c += 1
        rows.append(c)
    # 行属于「木带」= 探针带内木色像素占比 > 25%
    flagged = [c > 0.25 * (x1 - x0) for c in rows]
    bands = []
    start = None
    for i, f in enumerate(flagged):
        if f and start is None:
            start = i
        elif not f and start is not None:
            bands.append((y0 + start, y0 + i - 1))
            start = None
    if start is not None:
        bands.append((y0 + start, y0 + len(flagged) - 1))
    # 合并间隔 ≤2px 的带（AA 缝）
    merged = []
    for b in bands:
        if merged and b[0] - merged[-1][1] <= 2:
            merged[-1] = (merged[-1][0], b[1])
        else:
            merged.append(list(b) if False else b)
    return {"bands": merged, "count": len(merged), "rowsSampled": len(rows)}


# 06-front-elev：正立面坐板条带（探针取画面中部长椅区竖直带）
front = row_bands(os.path.join(OUT, "06-front-elev.png"), 560, 720, 300, 700)
# 03-back-macro：靠背板条带（探针取画面中部）
back = row_bands(os.path.join(OUT, "03-back-macro.png"), 560, 730, 250, 650)

out = {"front-elev_seat_slats": front, "back-macro_back_slats": back,
       "expect": {"seat": 4, "back": 3},
       "pass": front["count"] == 4 and back["count"] == 3}
with open(os.path.join(OUT, "recheck-pixels.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False, indent=1))
