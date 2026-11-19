# -*- coding: utf-8 -*-
"""质量审计 2026-11 · asset_parkbench 像素取证 v2（面级解析深度渲染归因版）。

v1（pixel-forensics.py）已验证投影正确（macro 帧 IoU 0.81–0.97）但其部件材质判定
被「细薄部件凸包内背景渗色」污染（metal 腿凸包中位 = 木色——背景是坐板）。v2 改为
面级解析渲染归因：17 Box × 6 面 = 102 四边形，背面剔除 + 深度竞争逐像素归属
（面心距恒深近似——盒尺度 ≤1.7m，误差亚像素级），同帧插值面 uv——材质量化直接在
shader 的 uv 域上做（年轮 fract(v×9) 周期 / 拉丝各向异性 / 面缘磨损带）。
"""
import json
import math
import os

import numpy as np
from PIL import Image, ImageDraw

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

# 面：法向轴与 (u,v) 局部轴——±X 面 u=z,v=y；±Y 面 u=x,v=z；±Z 面 u=x,v=y
FACES = [('+x', (1, 0, 0)), ('-x', (-1, 0, 0)), ('+y', (0, 1, 0)), ('-y', (0, -1, 0)), ('+z', (0, 0, 1)), ('-z', (0, 0, -1))]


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


def part_faces(p):
    """返回 [{normal, center, corners_world(4, ccw-ish), uv_corners(4), depth_hint}]"""
    sx, sy, sz = p['size']
    th = math.radians(p['rx'])
    c, s = math.cos(th), math.sin(th)
    R = np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    out = []
    for axis, n in FACES:
        normal = R @ np.array(n, float)
        h = np.array(sx / 2, float), np.array(sy / 2), np.array(sz / 2)
        # 面四角：沿法向 ±h·axis，另两轴 ±h
        a1, a2 = ({'+x': (1, 2), '-x': (1, 2), '+y': (0, 2), '-y': (0, 2), '+z': (0, 1), '-z': (0, 1)}[axis])
        corners, uvs = [], []
        for su in (-1, 1):
            for sv in (-1, 1):
                loc = np.zeros(3)
                loc[{'x': 0, 'y': 1, 'z': 2}[axis[1]]] = (1 if axis[0] == '+' else -1) * h[{'x': 0, 'y': 1, 'z': 2}[axis[1]]]
                loc[a1] = su * h[a1]
                loc[a2] = sv * h[a2]
                world = np.array(p['t'], float) + R @ loc
                corners.append(world)
                uvs.append(((su + 1) / 2, (sv + 1) / 2))  # canonical face uv（0/1 角；符号向不承重）
        out.append(dict(axis=axis, normal=normal, corners=np.array(corners), uv=np.array(uvs)))
    return out


def rasterize_owner(cam, parts):
    """解析深度渲染：owner[py,px] = (part_idx, face_axis, u, v)；depth 恒面心距。"""
    owner = np.full((H, W, 4), -1.0)  # part, faceIdx, u, v
    depth = np.full((H, W), 1e9)
    for pi, p in enumerate(parts):
        for fi, face in enumerate(part_faces(p)):
            ctr = face['corners'].mean(axis=0)
            to_cam = cam.pos - ctr
            if float(np.dot(face['normal'], to_cam)) <= 0:
                continue  # 背面剔除
            d = float(np.linalg.norm(to_cam))
            pts = [cam.project(c) for c in face['corners']]
            if any(pt is None for pt in pts):
                continue
            poly = [(pt[0], pt[1]) for pt in pts]
            mask_img = Image.new('L', (W, H), 0)
            ImageDraw.Draw(mask_img).polygon(poly, fill=255)
            m = np.array(mask_img) > 0
            # 双三角形线性插值 uv
            P = np.array(pts)
            UV = face['uv']
            us = np.full((H, W), np.nan)
            vs = np.full((H, W), np.nan)
            for tri in ((0, 1, 2), (0, 2, 3)):
                A, B, C = P[tri[0]], P[tri[1]], P[tri[2]]
                denom = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1])
                if abs(denom) < 1e-9:
                    continue
                minx = max(0, int(np.floor(min(A[0], B[0], C[0]))))
                maxx = min(W - 1, int(np.ceil(max(A[0], B[0], C[0]))))
                miny = max(0, int(np.floor(min(A[1], B[1], C[1]))))
                maxy = min(H - 1, int(np.ceil(max(A[1], B[1], C[1]))))
                if maxx < minx or maxy < miny:
                    continue
                ys, xs = np.mgrid[miny:maxy + 1, minx:maxx + 1]
                w1 = ((B[1] - C[1]) * (xs + 0.5 - C[0]) + (C[0] - B[0]) * (ys + 0.5 - C[1])) / denom
                w2 = ((C[1] - A[1]) * (xs + 0.5 - C[0]) + (A[0] - C[0]) * (ys + 0.5 - C[1])) / denom
                w3 = 1 - w1 - w2
                inside = (w1 >= -0.02) & (w2 >= -0.02) & (w3 >= -0.02)
                if not inside.any():
                    continue
                uu = w1 * UV[tri[0]][0] + w2 * UV[tri[1]][0] + w3 * UV[tri[2]][0]
                vv = w1 * UV[tri[0]][1] + w2 * UV[tri[1]][1] + w3 * UV[tri[2]][1]
                sub = np.zeros_like(us)
                sub[miny:maxy + 1, minx:maxx + 1] = np.where(inside, uu, np.nan)
                us = np.where(np.isnan(us) & ~np.isnan(sub), sub, us)
                subv = np.zeros_like(vs)
                subv[miny:maxy + 1, minx:maxx + 1] = np.where(inside, vv, np.nan)
                vs = np.where(np.isnan(vs) & ~np.isnan(subv), subv, vs)
            upd = m & (d < depth) & ~np.isnan(us)
            if upd.any():
                depth[upd] = d
                owner[upd, 0] = pi
                owner[upd, 1] = fi
                owner[upd, 2] = us[upd]
                owner[upd, 3] = vs[upd]
    return owner, depth


def classify(rgb):
    r, g, b = rgb[..., 0].astype(int), rgb[..., 1].astype(int), rgb[..., 2].astype(int)
    lum = (r * 299 + g * 587 + b * 114) // 1000
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    cls = np.full(r.shape, 'other', dtype=object)
    cls[(b - r >= 8) & (b >= 110) & (lum >= 110)] = 'sky'
    cls[(cls == 'other') & (r >= g - 6) & (g >= b - 6) & (lum >= 150)] = 'ground'
    cls[(cls == 'other') & (b - r >= 12) & (lum < 150)] = 'grid'
    cls[(cls == 'other') & (r - b >= 25) & (r > g) & (lum >= 35)] = 'wood'
    cls[(cls == 'other') & (lum < 118) & (sat <= 36)] = 'metal'
    return cls, lum, sat


def grad_energy(arr, axis):
    d = np.diff(arr, axis=axis)
    return float(np.sqrt((d.astype(float) ** 2).mean()))


def main():
    out = {'frames': {}}
    order = list(VIEWS)
    frames = {n: np.array(Image.open(os.path.join(HERE, f'{order.index(n) + 1:02d}-{n}.png')).convert('RGB')) for n in order}

    cache = {}
    for name in order:
        cam = Cam(VIEWS[name])
        img = frames[name]
        cls, lum, sat = classify(img)
        owner, depth = rasterize_owner(cam, PARTS)
        cache[name] = (cam, owner, cls, lum, img)

        # ① 逐部件（可见像素 = owner==pi）中位色 + 类占比
        reports = []
        for pi, p in enumerate(PARTS):
            m = owner[..., 0] == pi
            n = int(m.sum())
            if n < 40:
                reports.append(dict(part=p['name'], mat=p['mat'], vis_px=n, verdict='offscreen/tiny'))
                continue
            med = np.median(img[m], axis=0).astype(int).tolist()
            reports.append(dict(part=p['name'], mat=p['mat'], vis_px=n,
                                median_rgb=med, median_lum=int(np.median(lum[m])),
                                cls_share={k: round(float((cls[m] == k).mean()), 3) for k in ('wood', 'metal', 'grid', 'other')}))

        # ② 坐板年轮横带（seat-macro，slat z=0.0575 顶面：uv v 轴 → 亮度剖面）
        ring = None
        if name == 'seat-macro':
            pi = [i for i, p in enumerate(PARTS) if p['name'] == 'seat-slat@z=0.0575'][0]
            m = (owner[..., 0] == pi) & (owner[..., 1] == 2)  # +y 顶面（FACES 序：+x,-x,+y,-y,+z,-z → idx 2）
            if m.sum() > 200:
                vv = owner[..., 3][m]
                ll = lum[m]
                bins = np.linspace(0, 1, 37)
                prof = [int(np.median(ll[(vv >= bins[i]) & (vv < bins[i + 1])])) if ((vv >= bins[i]) & (vv < bins[i + 1])).sum() > 5 else None for i in range(36)]
                valid = np.array([x for x in prof if x is not None], float)
                prof_v = valid - valid.mean()
                ac = np.correlate(prof_v, prof_v, 'full')[len(prof_v) - 1:]
                ac /= ac[0] if ac[0] else 1
                # v 域 9 周期 → bin 域峰 ≈ 36/9 = 4
                peak_bin = int(np.argmax(ac[2:])) + 2 if len(ac) > 4 else None
                ring = dict(v_bins=36, profile=[x for x in prof], amp_lum=float(valid.std()),
                            autocorr_peak_bin=peak_bin, expect_bin_period=36 / 9,
                            n_cycles_detected=int(((prof_v[1:-1] > 0) & (prof_v[1:-1] > prof_v[:-2]) & (prof_v[1:-1] > prof_v[2:])).sum()))

        # ③ 板间色差（seat-macro：4 坐板顶面各自中位色）
        slat_tint = None
        if name == 'seat-macro':
            meds = []
            for z in (-0.1725, -0.0575, 0.0575, 0.1725):
                pi = [i for i, p in enumerate(PARTS) if p['name'] == f'seat-slat@z={z}'][0]
                m = (owner[..., 0] == pi) & (owner[..., 1] == 2)
                meds.append(np.median(img[m], axis=0).astype(int).tolist() if m.sum() > 100 else None)
            if all(x is not None for x in meds):
                arr = np.array(meds, float)
                slat_tint = dict(median_rgbs=[x for x in meds], r_spread=float(arr[:, 0].ptp()), max_euclid=float(np.linalg.norm(arr.max(0) - arr.min(0))))

        # ④ 金属：拉丝各向异性 + 面缘磨损（metal-macro，前腿 +x 面 + 扶手侧面）
        metal_q = None
        if name == 'metal-macro':
            pi_leg = [i for i, p in enumerate(PARTS) if p['name'] == 'front-leg@x=0.72'][0]
            m = (owner[..., 0] == pi_leg) & (owner[..., 1] == 4)  # +z 面（正对相机的腿面）
            if m.sum() > 300:
                ys_, xs_ = np.where(m)
                patch = img[m].astype(float)
                lum_patch = (patch @ [0.299, 0.587, 0.114])
                # 面内 u/v 轴的屏幕方向梯度（以 owner uv 网格化后取行列梯度）
                uu = owner[..., 2][m]
                vv = owner[..., 3][m]
                order_v = np.argsort(vv)
                lum_by_v = lum_patch[order_v]
                v_grad = float(np.abs(np.diff(lum_by_v)).mean())
                order_u = np.argsort(uu)
                u_grad = float(np.abs(np.diff(lum_patch[order_u])).mean())
                # 磨损带：edgeDist(uv) 分箱亮度（+x 面与 +z 面合并）
                m2 = (owner[..., 0] == pi_leg) & np.isin(owner[..., 1], (0, 4))
                ed = np.minimum(np.minimum(owner[..., 2][m2], 1 - owner[..., 2][m2]), np.minimum(owner[..., 3][m2], 1 - owner[..., 3][m2]))
                lb = lum[m2]
                edge = lb[ed <= 0.06]
                core = lb[ed >= 0.25]
                metal_q = dict(
                    leg_px_face=int(m.sum()),
                    med_rgb_leg_face=np.median(img[m], axis=0).astype(int).tolist(),
                    brush_v_grad=v_grad, brush_u_grad=u_grad,
                    wear=dict(edge_px=int(edge.size), core_px=int(core.size),
                              edge_med_lum=int(np.median(edge)) if edge.size > 20 else None,
                              core_med_lum=int(np.median(core)) if core.size > 20 else None,
                              edge_p95_lum=int(np.percentile(edge, 95)) if edge.size > 20 else None),
                )

        # ⑤ 地面接触 + 阴影 + 尺度（mid-grid）
        ground_q = None
        if name == 'mid-grid':
            cam0 = cam
            # 接触：前腿 owned 像素最低行 vs 其下方 5 行是否天空（悬浮则见天空）
            pi_leg = [i for i, p in enumerate(PARTS) if p['name'] == 'front-leg@x=0.72'][0]
            m = owner[..., 0] == pi_leg
            if m.any():
                col = np.where(m.any(axis=0))[0]
                bottom_by_col = {int(c): int(np.where(m[:, c])[0].max()) for c in col}
                mid_c = int(np.median(list(bottom_by_col.keys())))
                rows_below = [int((cls[bottom_by_col[mid_c] + k, mid_c - 3:mid_c + 4] == 'sky').sum()) for k in range(1, 6) if bottom_by_col[mid_c] + k < H]
            # 尺度：前腿两脚连线投影 vs 地面 px/m
            p0 = cam0.project((-0.72, 0, 0.17))
            p1 = cam0.project((0.72, 0, 0.17))
            px_len = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
            q0 = cam0.project((0, 0.02, 0))
            q1 = cam0.project((1, 0.02, 0))
            px_per_m = math.hypot(q1[0] - q0[0], q1[1] - q0[1])
            # 阴影：太阳方向（day 预设 sunDirectionOf(50.2°,53.1°)）
            el, az = math.radians(50.2), math.radians(53.1)
            sd = np.array([math.cos(el) * math.sin(az), math.sin(el), math.cos(el) * math.cos(az)])
            foot = []
            for p in PARTS:
                for f in part_faces(p):
                    for cpt in f['corners']:
                        foot.append(cpt - sd * (cpt[1] / sd[1]))
            foot = np.array(foot)[:, [0, 2]]
            fpoly = [(0, 0)]  # 仅用范围
            xmin, xmax = foot[:, 0].min(), foot[:, 0].max()
            zmin, zmax = foot[:, 1].min(), foot[:, 1].max()
            inside_lum, outside_lum = [], []
            for gx in np.linspace(xmin - 0.6, xmax + 0.6, 90):
                for gz in np.linspace(zmin - 0.6, zmax + 0.6, 40):
                    pt = cam0.project((gx, 0.001, gz))
                    if pt is None or not (0 <= pt[0] < W and 0 <= pt[1] < H):
                        continue
                    c = cls[int(pt[1]), int(pt[0])]
                    if c not in ('ground',):
                        continue
                    if xmin <= gx <= xmax and zmin <= gz <= zmax:
                        inside_lum.append(int(lum[int(pt[1]), int(pt[0])]))
                    elif gx > xmax + 0.25 or gz > zmax + 0.25:
                        outside_lum.append(int(lum[int(pt[1]), int(pt[0])]))
            ground_q = dict(
                contact_sky_px_below_leg=rows_below,
                scale=dict(feet_px=round(px_len, 1), px_per_m=round(px_per_m, 1), implied_m=round(px_len / px_per_m, 3), expect_m=1.7),
                shadow=dict(inside_n=len(inside_lum), outside_n=len(outside_lum),
                            inside_med_lum=int(np.median(inside_lum)) if inside_lum else None,
                            outside_med_lum=int(np.median(outside_lum)) if outside_lum else None),
            )

        # ⑥ 逆光对比（backlit vs near 坐板亮度）
        bl = None
        if name == 'backlit-34':
            _, own_n, cls_n, lum_n, img_n = cache['near-34']
            pi_s = [i for i, p in enumerate(PARTS) if p['name'] == 'seat-slat@z=0.0575'][0]
            m_b = owner[..., 0] == pi_s
            m_n = own_n[..., 0] == pi_s
            bl = dict(seat_med_lum_sun=int(np.median(lum[m_b])) if m_b.any() else None,
                      seat_med_lum_backlit=int(np.median(lum_n[m_n])) if m_n.any() else None)

        out['frames'][name] = dict(parts=reports, ring=ring, slat_tint=slat_tint, metal_q=metal_q, ground_q=ground_q, backlit_vs_sun=bl)

    with open(os.path.join(HERE, 'audit-pixels2.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    for name in order:
        r = out['frames'][name]
        ok = sum(1 for x in r['parts'] if x['mat'] == 'wood' and x.get('median_rgb') and x['median_rgb'][0] - x['median_rgb'][2] >= 25)
        okm = sum(1 for x in r['parts'] if x['mat'] == 'metal' and x.get('median_rgb') and x.get('median_lum', 999) < 130)
        vis = sum(1 for x in r['parts'] if x.get('vis_px', 0) >= 40)
        print(f"[{name}] wood-warm {ok} metal-dark {okm} visible-parts {vis}/17")
        if r['ring']:
            print('   ring:', {k: r['ring'][k] for k in ('amp_lum', 'autocorr_peak_bin', 'expect_bin_period', 'n_cycles_detected')})
        if r['slat_tint']:
            print('   slat_tint:', r['slat_tint'])
        if r['metal_q']:
            print('   metal_q:', json.dumps(r['metal_q'], ensure_ascii=False))
        if r['ground_q']:
            print('   ground_q:', json.dumps(r['ground_q'], ensure_ascii=False))
        if r['backlit_vs_sun']:
            print('   backlit:', r['backlit_vs_sun'])


if __name__ == '__main__':
    main()
