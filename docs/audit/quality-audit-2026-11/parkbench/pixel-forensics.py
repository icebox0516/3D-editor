# -*- coding: utf-8 -*-
"""质量审计 2026-11 · asset_parkbench 像素取证（VLM 通道断连的量化承证轨）。

背景：analyze_image 视觉通道本会话断连（002.5 同型，公开 URL 探针亦 400）——按
030.4 O-10 先例走「构造账 + 解析投影 + 像素量化」三轨承证。

方法：
  1) 用 verify-page.mjs 的机位表（pos/lookAt/fov，W=1280 H=800）在 Python 侧精确
     复算针孔投影（与 three 一致：right = f×up 系）。
  2) 用 parkbench.asset.ts 的 17 个 Box（尺寸/rotX/translate 逐行摘录，见 PARTS）
     生成各部件 8 角点世界坐标 → 屏幕凸包。
  3) 像素分类（色相规则：木=暖褐 r>g>b 且 r-b≥25；金属=低饱和暗色；地面=亮暖灰；
     天空=蓝；网格=蓝灰），逐部件核「投影位置上是否出现预期材质」——身份/材质的
     像素级对应（projection correspondence），比 VLM 形容词可溯源。
  4) 材质细部量化：板条间色差 / 坐板横纹周期（fract(v*9) 年轮带）/ 金属面缘磨损
     亮带 / 地面接触（无悬浮）/ 太阳侧阴影 / 逆光对比。
  5) 002.5 可比口径：色桶数 + 饱和占比（对 07/12 原帧同法复算）。

输出：audit-pixels.json + 3 张凸包标注帧（*_annot.png）。
"""
import json
import math
import os

import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1280, 800

# ── 机位表（verify-page.mjs VIEWS 逐位）────────────────────────────────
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

# ── 部件表（parkbench.asset.ts build() 逐行：size, rotX_deg, translate, 材质类）──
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


def part_corners(p):
    sx, sy, sz = p['size']
    th = math.radians(p['rx'])
    c, s = math.cos(th), math.sin(th)
    out = []
    for dx in (-sx / 2, sx / 2):
        for dy in (-sy / 2, sy / 2):
            for dz in (-sz / 2, sz / 2):
                y, z = dy * c - dz * s, dy * s + dz * c  # three rotateX
                out.append((p['t'][0] + dx, p['t'][1] + y, p['t'][2] + z))
    return out


class Cam:
    def __init__(self, view):
        self.pos = np.array(view['pos'], float)
        look = np.array(view['look'], float)
        f = look - self.pos
        self.f = f / np.linalg.norm(f)
        up = np.array((0.0, 1.0, 0.0))
        self.r = np.cross(self.f, up)
        self.r /= np.linalg.norm(self.r)
        self.u = np.cross(self.r, self.f)
        self.tv = math.tan(math.radians(view['fov']) / 2)
        self.th = self.tv * (W / H)

    def project(self, p):
        d = np.array(p, float) - self.pos
        z = float(np.dot(d, self.f))
        if z <= 0.01:
            return None
        x = float(np.dot(d, self.r)) / (z * self.th)
        y = float(np.dot(d, self.u)) / (z * self.tv)
        return ((x + 1) / 2 * W, (1 - y) / 2 * H)


def hull(points):
    pts = sorted(set((round(x, 2), round(y, 2)) for x, y in points if x is not None))
    if len(pts) < 3:
        return pts
    def cross(o, a, b):
        return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
    lower = []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    upper = []
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]


def hull_mask(poly, shrink=0):
    img = Image.new('L', (W, H), 0)
    if len(poly) >= 3:
        ImageDraw.Draw(img).polygon(poly, fill=255)
    a = np.array(img) > 0
    if shrink > 0:
        # 简单腐蚀：按 shrink 圈收缩（距离变换近似——迭代形态学）
        from PIL import ImageFilter
        for _ in range(shrink):
            img = img.filter(ImageFilter.MinFilter(3))
        a = np.array(img) > 0
    return a


def classify(rgb):
    r, g, b = rgb[..., 0].astype(int), rgb[..., 1].astype(int), rgb[..., 2].astype(int)
    lum = (r * 299 + g * 587 + b * 114) // 1000
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    cls = np.full(r.shape, 'other', dtype=object)
    cls[(b - r >= 8) & (b >= 110)] = 'sky'
    cls[(cls == 'other') & (r >= g - 6) & (g >= b - 6) & (lum >= 150)] = 'ground'
    cls[(cls == 'other') & (b > r + 10) & (lum < 150)] = 'grid'
    cls[(cls == 'other') & (r > g) & (g > b) & (r - b >= 25)] = 'wood'
    cls[(cls == 'other') & (sat <= 32) & (lum < 115)] = 'metal'
    return cls, lum, sat


def luminance_profile_along_width(img_arr, poly_row_slice, x0, x1):
    return img_arr[poly_row_slice, x0:x1].mean(axis=(0, 2)) if img_arr.ndim == 3 else None


def main():
    out = {'frames': {}, 'comparable_0025': {}}
    frames = {}
    order = list(VIEWS)  # 截图编号 = 机位表插入序（cdp-audit.mjs 采集序一致）
    for name in order:
        fp = os.path.join(HERE, f"{order.index(name) + 1:02d}-{name}.png")
        frames[name] = dict(path=fp, img=np.array(Image.open(fp).convert('RGB')))

    for name in order:
        view = VIEWS[name]
        cam = Cam(view)
        img = frames[name]['img']
        cls, lum, sat = classify(img)
        proj = {}
        for p in PARTS:
            pts = [cam.project(c) for c in part_corners(p)]
            vis = [pt for pt in pts if pt is not None]
            poly = hull(vis)
            proj[p['name']] = dict(poly=poly, pts=pts, mat=p['mat'])

        # ① 投影验证：全部件凸包并集 vs 实拍非背景掩膜 bbox + IoU
        union = np.zeros((H, W), bool)
        for v in proj.values():
            union |= hull_mask(v['poly'])
        bench_actual = (cls == 'wood') | (cls == 'metal')
        ys, xs = np.where(union)
        ub = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())] if len(xs) else None
        ys2, xs2 = np.where(bench_actual)
        ab = [int(xs2.min()), int(ys2.min()), int(xs2.max()), int(ys2.max())] if len(xs2) else None
        inter = (union & bench_actual).sum()
        iou = float(inter / ((union | bench_actual).sum())) if (union | bench_actual).sum() else 0.0

        # ② 逐部件材质对应：凸包（腐蚀 2px）内非背景像素的主类 + 中位色
        parts_report = []
        for p in PARTS:
            m = hull_mask(proj[p['name']]['poly'], shrink=2)
            n = int(m.sum())
            if n < 30:
                parts_report.append(dict(part=p['name'], mat=p['mat'], px=n, verdict='too-small'))
                continue
            sub_cls = cls[m]
            sub_lum = lum[m]
            nonbg = ~np.isin(sub_cls, ['sky', 'ground', 'grid', 'other'])
            counts = {k: int((sub_cls == k).sum()) for k in ('wood', 'metal', 'other')}
            med = np.median(img[m][nonbg], axis=0).astype(int).tolist() if nonbg.sum() > 10 else np.median(img[m], axis=0).astype(int).tolist()
            dominant = max(counts, key=counts.get)
            parts_report.append(dict(
                part=p['name'], mat=p['mat'], px=n,
                cls_counts=counts,
                dominant=dominant,
                match=bool(dominant == p['mat']),
                median_rgb_nonbg=med,
                median_lum=int(np.median(sub_lum)),
            ))
        match_parts = sum(1 for r in parts_report if r.get('match'))
        judged = sum(1 for r in parts_report if 'match' in r)

        # ③ 木纹横带周期（seat-macro：坐板上表面横穿板宽的亮度剖面 → 主周期像素）
        ring = None
        if name == 'seat-macro':
            slat = proj['seat-slat@z=0.0575']['poly']
            if len(slat) >= 3:
                xs_p = [p[0] for p in slat]
                x0, x1 = int(min(xs_p)) + 3, int(max(xs_p)) - 3
                row_mid = int(np.mean([p[1] for p in slat]))
                band = img[max(0, row_mid - 6):row_mid + 6, x0:x1]
                prof = band.mean(axis=(0, 2))
                prof = prof - prof.mean()
                ac = np.correlate(prof, prof, 'full')[len(prof) - 1:]
                ac /= ac[0] if ac[0] else 1
                peak = int(np.argmax(ac[8:])) + 8 if len(ac) > 16 else None
                ring = dict(band_px=int(x1 - x0), profile_amp=float(prof.std()), autocorr_first_peak_px=peak,
                            peaks_in_profile=int(((prof[1:-1] > 0) & (prof[1:-1] > prof[:-2]) & (prof[1:-1] > prof[2:])).sum()))

        # ④ 金属面缘磨损（metal-macro：前腿+X 凸包内，缘距分箱亮度——缘亮芯暗即磨损带）
        wear = None
        if name == 'metal-macro':
            mp = hull_mask(proj['front-leg@x=0.72']['poly'])
            if mp.sum() > 50:
                from scipy import ndimage as ndi  # noqa: F401（缺 scipy 时退化为分箱跳过）
                try:
                    dist = ndi.distance_transform_edt(mp)
                    med = np.median(lum[mp])
                    near_edge = mp & (dist <= 6)
                    core = mp & (dist >= 14)
                    wear = dict(
                        edge_px=int(near_edge.sum()), core_px=int(core.sum()),
                        edge_med_lum=int(np.median(lum[near_edge])) if near_edge.sum() else None,
                        core_med_lum=int(np.median(lum[core])) if core.sum() else None,
                        hull_med_lum=int(med),
                    )
                except Exception as e:  # pragma: no cover
                    wear = dict(error=str(e))

        # ⑤ 地面接触（mid-grid：前腿底角投影行 vs 实拍金属/木掩膜最大行差）
        contact = None
        if name == 'mid-grid':
            pts = proj['front-leg@x=0.72']['pts']
            bottom = max(pt[1] for pt in pts if pt is not None)
            bench_ys = np.where(bench_actual.any(axis=1))[0]
            contact = dict(leg_bottom_px=int(bottom), bench_mask_max_row=int(bench_ys.max()) if len(bench_ys) else None,
                           gap_px=int(bench_ys.max() - bottom) if len(bench_ys) else None)

        # ⑥ 尺度（mid-grid：投影 px/m vs 实拍凸包宽高比）
        scale = None
        if name == 'mid-grid':
            p0 = cam.project((0, 0, 0))
            p1 = cam.project((1, 0, 0))
            p2 = cam.project((0, 0, 1))
            px_per_m_x = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
            px_per_m_z = math.hypot(p2[0] - p0[0], p2[1] - p0[1])
            uw = ub[2] - ub[0]
            scale = dict(px_per_m_ground_x=round(px_per_m_x, 2), px_per_m_ground_z=round(px_per_m_z, 2),
                         union_bbox_w_px=int(uw), bench_len_m=1.7)

        out['frames'][name] = dict(
            path=frames[name]['path'],
            union_bbox=ub, actual_bench_bbox=ab, proj_iou=round(iou, 4),
            parts=dict(matched=match_parts, judged=judged, report=parts_report),
            ring=ring, wear=wear, contact=contact, scale=scale,
            cls_share={k: round(float((cls == k).mean()), 4) for k in ('wood', 'metal', 'sky', 'ground', 'grid', 'other')},
        )

    # ⑦ 002.5 可比口径（色桶/饱和占比）——含 t002 原帧 07/12 同法复算
    def bucket_stats(fp):
        im = np.array(Image.open(fp).convert('RGB'))
        q = (im // 16).astype(int)
        flat = q[..., 0] * 256 + q[..., 1] * 16 + q[..., 2]
        buckets = int(np.unique(flat).size)
        mx = im.max(axis=2).astype(int)
        mn = im.min(axis=2).astype(int)
        sat_share = round(float(((mx - mn) >= 30).mean()), 4)
        return dict(color_buckets=buckets, sat_share=sat_share, size=im.shape[:2])

    for fp, key in [
        (os.path.join(HERE, '01-near-34.png'), 'this-01-near-34'),
        (os.path.join(HERE, '02-seat-macro.png'), 'this-02-seat-macro'),
        (os.path.join(HERE, '04-metal-macro.png'), 'this-04-metal-macro'),
        (r'D:\3D-editor\docs\acceptance\t002\07-closeup-bench.png', 't002-07-closeup-bench'),
        (r'D:\3D-editor\docs\acceptance\t002\12-variant-row-closeup.png', 't002-12-variant-row-closeup'),
    ]:
        if os.path.exists(fp):
            out['comparable_0025'][key] = bucket_stats(fp)

    with open(os.path.join(HERE, 'audit-pixels.json'), 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)

    # 标注帧（凸包描边：木=红 金属=青）
    for name, color_map in [('near-34', None), ('seat-macro', None), ('metal-macro', None)]:
        fp = frames[name]['path']
        im = Image.open(fp).convert('RGB')
        dr = ImageDraw.Draw(im)
        cam = Cam(VIEWS[name])
        for p in PARTS:
            poly = hull([cam.project(c) for c in part_corners(p)])
            if len(poly) >= 3:
                dr.line(poly + [poly[0]], fill=(255, 64, 64) if p['mat'] == 'wood' else (0, 220, 220), width=1)
        im.save(os.path.join(HERE, f"{name}_annot.png"))

    # 摘要打印
    for name, r in out['frames'].items():
        print(f"[{name}] IoU={r['proj_iou']} parts={r['parts']['matched']}/{r['parts']['judged']} "
              f"cls={r['cls_share']}" + (f" ring={r['ring']}" if r['ring'] else '') + (f" wear={r['wear']}" if r['wear'] else '')
              + (f" contact={r['contact']}" if r['contact'] else '') + (f" scale={r['scale']}" if r['scale'] else ''))
    print('comparable:', json.dumps(out['comparable_0025'], ensure_ascii=False))


if __name__ == '__main__':
    main()
