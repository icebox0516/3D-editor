# -*- coding: utf-8 -*-
# R-asset_tree_platanus-1 整改复检 · 最终判据（三轨）：
# 轨A 秋卡差分（产品帧，新旧两侧同法——果序跨卡不变，叶变）：readable = 空帧@位=天空
#   ∧ 默认帧@位=暗物 ∧ |默认−秋卡|≤20（预设不变者=果/枝梢；天空门控排除枝干主体）。
# 轨B 裸页前后物判定（仅新会话 az35/110/245——叶帧≈裸帧同位 ⇒ 前物=果非叶卡）。
# 轨C 视觉裁剪仲裁坐标导出（供 analyze_image 亲判）。
import json, math
import numpy as np
from PIL import Image

BASE = 'docs/audit/quality-audit-2026-11/asset_tree_platanus'
NEW = BASE + '/recheck'
W, H = 1292, 932
FOV, TY = 50.0, 7.5
OFF_X, OFF_Y = 308, 66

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

def s3(img, px, py, r=1):
    xi, yi = int(round(px)), int(round(py))
    x0, x1 = max(0, xi - r), min(W, xi + r + 1); y0, y1 = max(0, yi - r), min(H, yi + r + 1)
    if x1 <= x0 or y1 <= y0: return None
    return img[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)

def is_sky(s): return s is not None and s[2] > s[1] and s[2] > s[0] and s.mean() > 150
def is_dark(s, sky): return s is not None and float(np.linalg.norm(s - sky)) > 60 and s.mean() < sky.mean() - 40
def sky_ref(img):
    band = img[5:120, 200:1100].reshape(-1, 3)
    band = band[(band[:, 2] > band[:, 1]) & (band[:, 2] > band[:, 0])]
    return band.mean(axis=0)

def load_new(name): return np.asarray(Image.open(f'{NEW}/{name}.png').convert('RGB'), dtype=np.float64)
def load_old(name):
    full = np.asarray(Image.open(f'{BASE}/{name}.png').convert('RGB'), dtype=np.float64)
    return full[OFF_Y:OFF_Y + H, OFF_X:OFF_X + W]

old_clusters = json.load(open(f'{BASE}/tools/fruit-probe.json'))['topClusters']
new_top12 = json.load(open(f'{NEW}/fruit-probe.json'))['topClusters']
all_clusters = [{'x': c['x'], 'y': c['y'], 'z': c['z']} for c in json.load(open(f'{NEW}/all-clusters.json'))]

frames = {'crown-edge-11m-az35': (11, 35, 3), 'crown-edge-11m-az110': (11, 110, 3), 'crown-edge-11m-az245': (11, 245, 3)}

# ── 轨A：秋卡差分（az35 新旧两侧）──
def trackA(clusters, loader, tag):
    default = loader('crown-edge-11m-az35'); autumn = loader('autumn-crown-11m-az35'); empty = loader('empty-11m-az35')
    sky = sky_ref(default)
    out = []
    for c in clusters:
        p = [c['x'], c['y'], c['z']] if 'x' in c else c[:3]
        pt = project(p, 11, 35, 3)
        if pt is None: continue
        s_e, s_d, s_a = s3(empty, *pt), s3(default, *pt), s3(autumn, *pt)
        if is_sky(s_e) and is_dark(s_d, sky) and float(np.linalg.norm(s_d - s_a)) <= 20:
            rad = math.hypot(p[0], p[2])
            out.append({'xy': [round(pt[0]), round(pt[1])], 'radial': round(rad, 2), 'y': round(p[1], 2), 'dDefaultAutumn': round(float(np.linalg.norm(s_d - s_a)), 1)})
    return out

resA = {'OLD_top12': trackA(old_clusters, load_old, 'old'), 'NEW_top12': trackA(new_top12, load_new, 'new'),
        'NEW_all171': trackA(all_clusters, load_new, 'newall')}

# ── 轨B：裸页前后物（新会话三方位；leafy≈bare ⇒ 前物=果）──
resB = {}
for name, (d_, a_, e_) in frames.items():
    leafy = load_new(name.replace('crown-edge', 'bare').replace('-11m-', '-11m-') + '-leaf')
    bare = load_new(name.replace('crown-edge', 'bare') + '-bare')
    out = []
    for c in all_clusters:
        pt = project([c['x'], c['y'], c['z']], d_, a_, e_)
        if pt is None: continue
        s_l, s_b = s3(leafy, *pt), s3(bare, *pt)
        if s_l is None or s_b is None: continue
        if float(np.linalg.norm(s_l - s_b)) <= 25:
            out.append({'xy': [round(pt[0]), round(pt[1])], 'radial': round(math.hypot(c['x'], c['z']), 2)})
    resB[name] = {'frontmost_is_fruit_n': len(out), 'items': out}

# ── 轨C：仲裁裁剪坐标（az35 新旧各取轨A 命中 + 冠缘带整体条带）──
crops = {'NEW_az35_hits': [h['xy'] for h in resA['NEW_all171']][:12], 'OLD_az35_hits': [h['xy'] for h in resA['OLD_top12']][:12]}

summary = {
  'trackA_autumn': {k: {'n': len(v), 'items': v} for k, v in resA.items()},
  'trackB_frontmost': {k: v['frontmost_is_fruit_n'] for k, v in resB.items()},
  'trackB_detail': resB,
  'crops': crops,
}
print(json.dumps({'A': {k: len(v) for k, v in resA.items()}, 'B': {k: v['frontmost_is_fruit_n'] for k, v in resB.items()}}, indent=1))
json.dump(summary, open(f'{NEW}/readability-final.json', 'w'), indent=1)
