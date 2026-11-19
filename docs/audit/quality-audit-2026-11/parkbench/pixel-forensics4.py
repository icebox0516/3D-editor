# -*- coding: utf-8 -*-
"""质量审计 2026-11 · asset_parkbench 像素取证 v4（末轮：窗口化剪影 IoU + 直接阴影测）。

v3 结论：接触 delta 0px ✓ / 同位尺度 1.716m vs 1.7 ✓；但全帧偏差掩膜被长椅阴影与
网格线扩散污染（IoU 失真）、阴影探针的 dev>14 过滤把可见阴影自身剔除（delta=1 为
过滤自锁假读数）。v4 修正：
  ① 剪影 IoU 限窗 = 预测 owner 并集外扩 ~28px（边界对应性的局部度量——全帧掩膜
     天然含阴影/网格，非长椅边界信息）；
  ② 阴影直测：太阳侧(+x+z)/背太阳侧(-x-z) 对称地面采样带中位亮度（无 dev 过滤，
     owner 像素剔除 + 1m 网格线列剔除）。
"""
import json
import math
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1280, 800
sys.path.insert(0, HERE)
import importlib.util

spec = importlib.util.spec_from_file_location('pf2', os.path.join(HERE, 'pixel-forensics2.py'))
pf2 = importlib.util.module_from_spec(spec)
sys.modules['pf2'] = pf2
spec.loader.exec_module(pf2)
Cam, PARTS, rasterize_owner = pf2.Cam, pf2.PARTS, pf2.rasterize_owner

VIEWS = pf2.VIEWS


def main():
    order = list(VIEWS)
    out = {}
    for name in order:
        cam = Cam(VIEWS[name])
        img = np.array(Image.open(os.path.join(HERE, f'{order.index(name) + 1:02d}-{name}.png')).convert('RGB')).astype(int)
        owner, _ = rasterize_owner(cam, PARTS)
        lum = (img[..., 0] * 299 + img[..., 1] * 587 + img[..., 2] * 114) // 1000
        pred = owner[..., 0] >= 0

        bg = np.array([206, 220, 241])
        dev = np.abs(img - bg).max(axis=2)
        sil = dev > 14

        win = ndi.binary_dilation(pred, iterations=28)
        p, s = pred & win, sil & win
        iou = float((p & s).sum() / max((p | s).sum(), 1))
        # 边界中心偏移（两掩膜质心差）
        def centroid(m):
            ys, xs = np.where(m)
            return (xs.mean(), ys.mean()) if len(xs) else (None, None)
        cxp, cyp = centroid(p)
        cxs, cys = centroid(s)
        rep = dict(windowed_silhouette_iou=round(iou, 4),
                   centroid_delta_px=[round(float(cxs - cxp), 1), round(float(cys - cyp), 1)] if cxp is not None and cxs is not None else None)

        if name == 'mid-grid':
            def band(samples):
                vals = []
                for (gx, gz) in samples:
                    pt = cam.project((gx, 0, gz))
                    if pt is None or not (0 <= pt[0] < W and 0 <= pt[1] < H):
                        continue
                    py, px = int(pt[1]), int(pt[0])
                    if owner[py, px, 0] >= 0:
                        continue
                    vals.append(int(lum[py, px]))
                return vals
            # 背太阳侧带（阴影落向 -x-z；长椅 1.7 宽 0.58 深，阴影长 ~0.68m）
            anti = [(x, z) for x in np.linspace(-1.9, -0.75, 8) for z in np.linspace(-1.5, -0.5, 6)]
            sunside = [(x, z) for x in np.linspace(0.75, 1.9, 8) for z in np.linspace(0.5, 1.5, 6)]
            a, s2 = band(anti), band(sunside)
            rep['shadow_direct'] = dict(antisun=dict(n=len(a), med=int(np.median(a)) if a else None, p10=int(np.percentile(a, 10)) if a else None),
                                        sunside=dict(n=len(s2), med=int(np.median(s2)) if s2 else None, p10=int(np.percentile(s2, 10)) if s2 else None),
                                        delta_med=int(np.median(s2) - np.median(a)) if a and s2 else None,
                                        darker_px_antisun=int(sum(1 for v in a if v < 200)))
        out[name] = rep
        print(name, json.dumps(rep, ensure_ascii=False))

    with open(os.path.join(HERE, 'audit-pixels4.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)


if __name__ == '__main__':
    main()
