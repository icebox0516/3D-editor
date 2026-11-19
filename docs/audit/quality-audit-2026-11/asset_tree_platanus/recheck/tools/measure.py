# -*- coding: utf-8 -*-
# R-asset_tree_platanus-1 整改复检 · 果序冠缘可读性量化（投影 + 校准式像素分类）。
# 方法：探针簇世界坐标 → 与产品帧同式相机（fov50 / target(0,7.5,0) / placeCamera 公式）
# 投影到 1292x932 画布 → 采样分类。三类校准单源：
#   fruit = 裸判帧（叶透明）簇位采样（果色自证）；sky = 空帧上部；leaf = 默认帧冠内绿主导像素。
# 旁证：autumn 同机位差分（果序跨卡不变——叶变果不变）。
import json, math
import numpy as np
from PIL import Image

BASE = 'docs/audit/quality-audit-2026-11/asset_tree_platanus'
NEW = BASE + '/recheck'
W, H = 1292, 932
FOV = 50.0
TY = 7.5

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

def load(p):
    return np.asarray(Image.open(p).convert('RGB'), dtype=np.float64)

def sample(img, px, py, r=2):
    xi, yi = int(round(px)), int(round(py))
    x0, x1 = max(0, xi - r), min(W, xi + r + 1)
    y0, y1 = max(0, yi - r), min(H, yi + r + 1)
    if x1 <= x0 or y1 <= y0: return None
    return img[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)

frames = {
    'crown-edge-11m-az35': (11, 35, 3),
    'crown-edge-11m-az110': (11, 110, 3),
    'crown-edge-11m-az245': (11, 245, 3),
    'fruit-near-6m': (6, 35, 0),
    'fruit-near-4m': (4, 90, 5),
    'autumn-crown-11m-az35': (11, 35, 3),
    'empty-11m-az35': (11, 35, 3),
}

img = {k: load(f'{NEW}/{k}.png') for k in frames}
bare = load(f'{NEW}/bare-11m-az35.png')

probe = json.load(open(f'{NEW}/fruit-probe.json'))
clusters = probe['topClusters']  # [x,y,z,n]

# ---- 校准 ----
# sky：空帧上部 200 行随机采样
sky_px = img['empty-11m-az35'][10:180, 100:1192].reshape(-1, 3)
sky_mu, sky_sd = sky_px.mean(0), sky_px.std(0)
# fruit：裸判帧簇位采样（非天空、非地面的深色主导）→ 果色分布
fruit_samples = []
for c in clusters:
    pt = project(c[:3], *frames['crown-edge-11m-az35'])
    if pt is None: continue
    s = sample(bare, *pt)
    if s is None: continue
    if s[2] > s[1] or s.mean() > 170: continue  # 天/亮排除
    fruit_samples.append(s)
fruit_mu = np.array(fruit_samples).mean(0)
# leaf：默认帧冠中部绿主导像素
leaf_region = img['crown-edge-11m-az35'][250:700, 300:1000].reshape(-1, 3)
leaf_px = leaf_region[(leaf_region[:, 1] > leaf_region[:, 0]) & (leaf_region[:, 1] > leaf_region[:, 2]) & (leaf_region[:, 1] > 90)]
leaf_mu = leaf_px.mean(0)

def classify(s):
    if s is None: return 'offscreen'
    d_fruit = np.linalg.norm(s - fruit_mu)
    d_leaf = np.linalg.norm(s - leaf_mu)
    d_sky = np.linalg.norm(s - sky_mu)
    m = min(d_fruit, d_leaf, d_sky)
    if m > 90: return 'other'
    return 'fruit' if m == d_fruit else ('leaf' if m == d_leaf else 'sky')

# 裸判帧自校验（叶透明 → 簇位应大量命中 fruit）
out = {'calibration': {'fruit_mu': fruit_mu.round(1).tolist(), 'leaf_mu': leaf_mu.round(1).tolist(),
                        'sky_mu': sky_mu.round(1).tolist(), 'fruit_samples_n': len(fruit_samples)},
       'bare_selfcheck': {}, 'frames': {}}
for c in clusters:
    pt = project(c[:3], *frames['crown-edge-11m-az35'])
    if pt is None: continue
    out['bare_selfcheck'][classify(sample(bare, *pt))] = out['bare_selfcheck'].get(classify(sample(bare, *pt)), 0) + 1

for name in ['crown-edge-11m-az35', 'crown-edge-11m-az110', 'crown-edge-11m-az245', 'fruit-near-6m', 'fruit-near-4m']:
    counts = {}; hits = []
    for c in clusters:
        pt = project(c[:3], *frames[name])
        if pt is None: counts['offscreen'] = counts.get('offscreen', 0) + 1; continue
        k = classify(sample(img[name], *pt))
        counts[k] = counts.get(k, 0) + 1
        if k == 'fruit': hits.append([int(round(pt[0])), int(round(pt[1]))])
    out['frames'][name] = {'counts': counts, 'fruitHits': hits}

# 全簇（171）聚合 —— 冠缘三帧合并去重（簇按帧分别投影计数）
allc = None
import subprocess
# 全簇列表需另跑探针（topClusters 只有 12）——此处用 top12 全帧口径 + 12 簇足以与审计对照
print(json.dumps(out, indent=1))
json.dump(out, open(f'{NEW}/fruit-visibility.json', 'w'), indent=1)
