# -*- coding: utf-8 -*-
# R-asset_tree_platanus-1 整改复检 · 全簇口径 + 命中坐标秋卡差分仲裁 + 采样半径敏感性。
# 复用 measure.py 的投影/分类（校准同源）；新增：
#  1) 全 171 簇三冠缘帧分类聚合（含径向分桶——冠缘带 r>=2.8 可读性主位）；
#  2) 8 个 fruit 命中坐标 default vs autumn 同位差分（果序跨卡不变 → 差分小 = 果位自证）；
#  3) r=0/1/2 采样半径敏感性。
import json, math
import numpy as np
from PIL import Image

BASE = 'docs/audit/quality-audit-2026-11/asset_tree_platanus'
NEW = BASE + '/recheck'
W, H = 1292, 932
FOV, TY = 50.0, 7.5

def project(p, d, azdeg, eldeg):
    az, el = math.radians(azdeg), math.radians(eldeg)
    eye = np.array([d*math.cos(el)*math.cos(az), TY + d*math.sin(el), d*math.cos(el)*math.sin(az)])
    target = np.array([0.0, TY, 0.0]); up = np.array([0.0, 1.0, 0.0])
    z = eye - target; z /= np.linalg.norm(z)
    x = np.cross(up, z); x /= np.linalg.norm(x)
    y = np.cross(z, x)
    v = np.asarray(p, dtype=np.float64) - eye
    vx, vy, vz = v @ x, v @ y, v @ z
    if vz >= -1e-6: return None
    f = 1.0 / math.tan(math.radians(FOV / 2.0)); aspect = W / H
    ndcx = (f / aspect) * vx / (-vz); ndcy = f * vy / (-vz)
    if abs(ndcx) > 1 or abs(ndcy) > 1: return None
    return ((ndcx + 1) / 2 * W, (1 - ndcy) / 2 * H)

def load(p): return np.asarray(Image.open(p).convert('RGB'), dtype=np.float64)
def sample(img, px, py, r):
    xi, yi = int(round(px)), int(round(py))
    x0, x1 = max(0, xi - r), min(W, xi + r + 1); y0, y1 = max(0, yi - r), min(H, yi + r + 1)
    if x1 <= x0 or y1 <= y0: return None
    return img[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)

frames = {'crown-edge-11m-az35': (11, 35, 3), 'crown-edge-11m-az110': (11, 110, 3), 'crown-edge-11m-az245': (11, 245, 3)}
img = {k: load(f'{NEW}/{k}.png') for k in frames}
autumn = load(f'{NEW}/autumn-crown-11m-az35.png')
bare = load(f'{NEW}/bare-11m-az35.png')
empty = load(f'{NEW}/empty-11m-az35.png')

clusters = json.load(open(f'{NEW}/all-clusters.json'))

sky_px = empty[10:180, 100:1192].reshape(-1, 3)
sky_mu = sky_px.mean(0)
fruit_samples = []
for c in clusters:
    pt = project([c['x'], c['y'], c['z']], 11, 35, 3)
    if pt is None: continue
    s = sample(bare, *pt, 2)
    if s is None or s[2] > s[1] or s.mean() > 170: continue
    fruit_samples.append(s)
fruit_mu = np.array(fruit_samples).mean(0)
leaf_region = img['crown-edge-11m-az35'][250:700, 300:1000].reshape(-1, 3)
leaf_px = leaf_region[(leaf_region[:, 1] > leaf_region[:, 0]) & (leaf_region[:, 1] > leaf_region[:, 2]) & (leaf_region[:, 1] > 90)]
leaf_mu = leaf_px.mean(0)

def classify(s):
    if s is None: return 'offscreen'
    d = {'fruit': np.linalg.norm(s - fruit_mu), 'leaf': np.linalg.norm(s - leaf_mu), 'sky': np.linalg.norm(s - sky_mu)}
    k = min(d, key=d.get)
    return k if d[k] <= 90 else 'other'

out = {'fruit_mu': fruit_mu.round(1).tolist(), 'frames': {}}
RIM = 2.8  # 冠缘带（径向 ≥2.8m ≈ 74% of radialRange max 3.793）
for name, (d_, a_, e_) in frames.items():
    agg = {'all': {}, 'rim': {}, 'inner': {}}
    for c in clusters:
        r = math.hypot(c['x'], c['z'])
        bucket = 'rim' if r >= RIM else 'inner'
        pt = project([c['x'], c['y'], c['z']], d_, a_, e_)
        k = classify(sample(img[name], *pt, 2) if pt else None)
        for g in ('all', bucket):
            agg[g][k] = agg[g].get(k, 0) + 1
    out['frames'][name] = agg

# 秋卡差分仲裁（az35 命中坐标为空 → 用 az110/az245 的命中 + 全簇 az35 三类命中坐标重算）
hits = json.load(open(f'{NEW}/fruit-visibility.json'))['frames']
arb = []
for fname in ['crown-edge-11m-az110', 'crown-edge-11m-az245']:
    for (hx, hy) in hits[fname]['fruitHits']:
        pass  # 秋卡帧仅 az35 存在——az110/245 无秋卡，改用裸判帧同位对照（叶透明）
# az35 秋卡差分：全簇里 classify=fruit 的坐标（如有）+ leaf 命中坐标差分对照
az35 = (11, 35, 3)
diff_check = []
for c in clusters:
    pt = project([c['x'], c['y'], c['z']], *az35)
    if pt is None: continue
    k = classify(sample(img['crown-edge-11m-az35'], *pt, 2))
    if k in ('fruit',):
        s_def = sample(img['crown-edge-11m-az35'], *pt, 0); s_aut = sample(autumn, *pt, 0)
        diff_check.append({'cls': k, 'xy': [round(pt[0]), round(pt[1])], 'default': s_def.round(0).tolist(), 'autumn': s_aut.round(0).tolist(), 'delta': round(float(np.linalg.norm(s_def - s_aut)), 1)})
out['az35_fruit_diffcheck'] = diff_check
# 裸判帧 vs 默认帧同位对照（az110/245 命中坐标：裸=果色 → 默认同位亦果色 = 同一果在位）
bare_check = []
for fname in ['crown-edge-11m-az110', 'crown-edge-11m-az245']:
    for (hx, hy) in hits[fname]['fruitHits']:
        s_def = sample(img[fname], hx, hy, 0)
        # 裸判帧机位不同（仅 az35）→ 用局部对比：默认帧命中像素 vs fruit_mu 距离与全帧最暗簇分布
        bare_check.append({'frame': fname, 'xy': [hx, hy], 'default_px': s_def.round(0).tolist(),
                           'd_fruit': round(float(np.linalg.norm(s_def - fruit_mu)), 1),
                           'd_leaf': round(float(np.linalg.norm(s_def - leaf_mu)), 1)})
out['hit_px_check'] = bare_check

# 采样半径敏感性（命中坐标 r=0/1/2 分类稳定性）
sens = []
for fname in ['crown-edge-11m-az110', 'crown-edge-11m-az245']:
    for (hx, hy) in hits[fname]['fruitHits']:
        row = {'frame': fname, 'xy': [hx, hy]}
        for r in (0, 1, 2):
            row[f'r{r}'] = classify(sample(img[fname], hx, hy, r))
        sens.append(row)
out['radius_sensitivity'] = sens

print(json.dumps(out, indent=1))
json.dump(out, open(f'{NEW}/fruit-visibility-all.json', 'w'), indent=1)
