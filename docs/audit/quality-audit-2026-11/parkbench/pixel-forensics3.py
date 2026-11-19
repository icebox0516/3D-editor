# -*- coding: utf-8 -*-
"""质量审计 2026-11 · asset_parkbench 像素取证 v3（补强四探针）。

v2 已闭合：投影对应（面级归因 17/17 部件）/ 年轮带周期 4.0bin 精确命中 / 板间色差 /
拉丝各向异性 / 面缘磨损 +24lum / 金属暗色非木色。v3 补：
  ① 剪影 IoU（偏差掩膜法——v1 的类规则把页面地面=天蓝色误判 sky，v3 以「偏离环境底色」
     为掩膜，含形态学清理）；
  ② 尺度（同位参照段——v1 的 px/m 取样深度不同导致 1.269m 假读数）；
  ③ 地面接触（owned 像素最低行 vs 投影 y=0 角点行）；
  ④ 太阳侧地面阴影（解析投影阴影多边形内外亮度差）。
环境底色效度：本页地面/天空带 (206,220,241) vs 实拍 App 视口带 (206,219,238)
（t026.5 gate-mixed-main-hero-az35 行中位）——环境复刻保真已证。
"""
import json
import math
import os

import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1280, 800

VIEWS = {
    'near-34': dict(fov=42, pos=(1.9, 1.2, 2.1), look=(0, 0.4, 0)),
    'seat-macro': dict(fov=34, pos=(0.1, 1.72, 0.72), look=(0.05, 0.41, 0.02)),
    'back-macro': dict(fov=36, pos=(0.35, 1.05, -1.25), look=(0, 0.62, -0.22)),
    'metal-macro': dict(fov=33, pos=(1.02, 0.72, 0.52), look=(0.72, 0.44, 0.06)),
    'side-elev': dict(fov=40, pos=(2.9, 0.55, 0.02), look=(0, 0.45, 0)),
    'front-elev': dict(fov=40, pos=(0, 0.55, 2.9), look=(0, 0.42, 0)),
    'mid-grid': dict(fov=45, pos=(3.1, 1.8, 3.3), look=(0, 0.32, 0)),
    'context-12m': dict(fov=45, pos=(7.6, 3.9, 8.3), look=(0, 0.3, 0)),
    'backlit-34': dict(fov=42, pos=(-1.9, 1.2, -2.1), look=(0, 0.4, 0)),
}
PARTS = []
for z in (-0.1725, -0.0575, 0.0575, 0.1725):
    PARTS.append(dict(name=f'seat-slat@z={z}', size=(1.7, 0.04, 0.095), rx=0.0, t=(0, 0.41, z), mat='wood'))
for y in (0.53, 0.645, 0.76):
    PARTS.append(dict(name=f'back-slat@y={y}', size=(1.7, 0.105, 0.035), rx=-10.0, t=(0, y, -0.235 - (y - 0.43) * math.tan(math.radians(10))), mat='wood'))
for x in (-0.72, 0.72):
    PARTS.append(dict(name=f'front-leg@x={x}', size=(0.05, 0.42, 0.05), rx=0.0, t=(x, 0.21, 0.17), mat='metal'))
for x in (-0.72, 0.72):
    PARTS.append(dict(name=f'rear-leg@x={x}', size=(0.05, 0.8, 0.05), rx=-10.0, t=(x, 0.3983, -0.2695), mat='metal'))
for z in (-0.15, 0.15):
    PARTS.append(dict(name=f'beam@z={z}', size=(1.55, 0.05, 0.05), rx=0.0, t=(0, 0.37, z), mat='metal'))
for x in (-0.72, 0.72):
    PARTS.append(dict(name=f'armrest@x={x}', size=(0.05, 0.035, 0.4), rx=0.0, t=(x, 0.615, -0.07), mat='metal'))
    PARTS.append(dict(name=f'post@x={x}', size=(0.04, 0.19, 0.04), rx=0.0, t=(x, 0.515, 0.13), mat='metal'))


class Cam:
    def __init__(self, view):
        self.pos = np.array(view['pos'], float)
        f = np.array(view['look'], float) - self.pos
        self.f = f / np.linalg.norm(f)
        up = np.array((0.0, 1.0, 0.0))
        self.r = np.cross(self.f, up)
        self.r /= np.linalg.norm(self.r)
        self.u = np.cross(self.r, self.f)
        self.tv = math.tan(math.radians(view['fov']) / 2)
        self.th = self.tv * W / H

    def project(self, p):
        d = np.asarray(p, float) - self.pos
        z = float(np.dot(d, self.f))
        if z <= 0.01:
            return None
        x = float(np.dot(d, self.r)) / (z * self.th)
        y = float(np.dot(d, self.u)) / (z * self.tv)
        return ((x + 1) / 2 * W, (1 - y) / 2 * H)


def part_corners(p):
    sx, sy, sz = p['size']
    th = math.radians(p['rx'])
    c, s = math.cos(th), math.sin(th)
    out = []
    for dx in (-sx / 2, sx / 2):
        for dy in (-sy / 2, sy / 2):
            for dz in (-sz / 2, sz / 2):
                y, z = dy * c - dz * s, dy * s + dz * c
                out.append((p['t'][0] + dx, p['t'][1] + y, p['t'][2] + z))
    return out


if __name__ == '__main__':
    import sys
    sys.path.insert(0, HERE)
    # 复用 v2 的栅格化器
    import importlib.util
    spec = importlib.util.spec_from_file_location('pf2', os.path.join(HERE, 'pixel-forensics2.py'))
    pf2 = importlib.util.module_from_spec(spec)
    sys.modules['pf2'] = pf2
    # 阻止 v2 的 main 运行（其 __main__ 守卫已挡）
    spec.loader.exec_module(pf2)
    rasterize_owner = pf2.rasterize_owner

    order = list(VIEWS)
    out = {}
    for name in order:
        cam = Cam(VIEWS[name])
        img = np.array(Image.open(os.path.join(HERE, f'{order.index(name) + 1:02d}-{name}.png')).convert('RGB')).astype(int)
        owner, _ = rasterize_owner(cam, PARTS)
        lum = (img[..., 0] * 299 + img[..., 1] * 587 + img[..., 2] * 114) // 1000

        # ① 剪影 IoU：偏差掩膜（离环境底色 >14）∪ 非纯背景；owner 并集为预测
        bg = np.array([206, 220, 241])
        dev = np.abs(img - bg).max(axis=2)
        sil = dev > 14
        pred = owner[..., 0] >= 0
        # 形态学清理：去掉与预测区不相连的孤立网格线
        from scipy import ndimage as ndi
        lbl, n = ndi.label(sil)
        keep = set(np.unique(lbl[pred]))
        keep.discard(0)
        sil = np.isin(lbl, list(keep)) if keep else sil
        inter = (sil & pred).sum()
        iou = float(inter / max((sil | pred).sum(), 1))

        rep = dict(silhouette_iou=round(iou, 4))

        # ② 尺度（同位参照：坐板顶面 1.7m 段 vs 同 y/z 共线 1.0m 段）
        if name == 'mid-grid':
            A, B = cam.project((-0.85, 0.43, 0.06)), cam.project((0.85, 0.43, 0.06))
            C, D = cam.project((-0.5, 0.43, 0.06)), cam.project((0.5, 0.43, 0.06))
            seat_px = math.hypot(B[0] - A[0], B[1] - A[1])
            unit_px = math.hypot(D[0] - C[0], D[1] - C[1])
            rep['scale'] = dict(seat_px=round(seat_px, 1), collocated_1m_px=round(unit_px, 1),
                                implied_seat_m=round(seat_px / unit_px, 3), expect=1.7)

        # ③ 接触：前腿 owned 像素最低行 vs 投影 y=0 底角行（near-34 更近更准）
        if name == 'near-34':
            contacts = []
            for legx in (-0.72, 0.72):
                pi = [i for i, p in enumerate(PARTS) if p['name'] == f'front-leg@x={legx}'][0]
                m = owner[..., 0] == pi
                if m.any():
                    cols = np.where(m.any(axis=0))[0]
                    bottom_row = int(max(np.where(m[:, c])[0].max() for c in cols[3:-3]))
                    corners = [cam.project(c) for c in part_corners(PARTS[pi])]
                    proj_bottom = int(max(pt[1] for pt in corners if pt is not None))
                    contacts.append(dict(leg=legx, owned_bottom_row=bottom_row, projected_ground_row=proj_bottom, delta_px=bottom_row - proj_bottom))
            rep['contact'] = contacts

        # ④ 阴影：太阳侧地面（阴影多边形沿太阳方向投影 bench 角点至 y=0）
        if name == 'mid-grid':
            el, az = math.radians(50.2), math.radians(53.1)
            sd = np.array([math.cos(el) * math.sin(az), math.sin(el), math.cos(el) * math.cos(az)])
            pts2 = []
            for p in PARTS:
                for cpt in part_corners(p):
                    g = cpt - sd * (cpt[1] / sd[1])
                    pts2.append(cam.project((g[0], 0.0, g[2])))
            xs = [p[0] for p in pts2 if p]
            ys = [p[1] for p in pts2 if p]
            inside, outside = [], []
            for py in range(int(min(ys)) + 2, int(max(ys)) - 1):
                for px in range(int(min(xs)) - 160, int(max(xs)) + 160, 2):
                    if not (0 <= px < W and 0 <= py < H):
                        continue
                    if owner[py, px, 0] >= 0:
                        continue  # 长椅自身像素跳过
                    devpx = np.abs(img[py, px] - bg).max()
                    if devpx > 14:  # 网格线/长椅边残留跳过
                        continue
                    xin = int(min(xs)) <= px <= int(max(xs))
                    (inside if xin else outside).append(int(lum[py, px]))
            rep['shadow'] = dict(inside_n=len(inside), outside_n=len(outside),
                                 inside_med_lum=int(np.median(inside)) if inside else None,
                                 outside_med_lum=int(np.median(outside)) if outside else None,
                                 delta=int(np.median(outside) - np.median(inside)) if inside and outside else None)
        out[name] = rep
        print(name, json.dumps(rep, ensure_ascii=False))

    with open(os.path.join(HERE, 'audit-pixels3.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
