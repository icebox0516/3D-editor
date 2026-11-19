# -*- coding: utf-8 -*-
# R-asset_tree_platanus-1 整改复检 · 会话内自洽口径的果序天空位可读性。
# 判据（两侧同法、各自会话内环境一致，规避跨会话云/光照漂移）：
#   readable(cluster, frame) = 空帧@投影位=天空 ∧ 叶帧@投影位=暗物（距天空>60 且平均亮度<天空-40）
#   —— 背景为天空时暗点必为实物（果/枝梢）；投影位绑定几何果簇（±少量对齐误差由 r=1 采样吸收）。
# 旧侧输入 = 原审计 tools/fruit-probe.json top-12 簇 + 原审计 empty/crown-edge 帧（同会话）；
# 新侧输入 = recheck/fruit-probe.json + all-clusters.json + recheck 帧（本会话）。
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

frames = {'crown-edge-11m-az35': (11, 35, 3), 'crown-edge-11m-az110': (11, 110, 3), 'crown-edge-11m-az245': (11, 245, 3),
          'fruit-near-6m': (6, 35, 0), 'fruit-near-4m': (4, 90, 5)}

old_clusters = json.load(open(f'{BASE}/tools/fruit-probe.json'))['topClusters']
new_top12 = json.load(open(f'{NEW}/fruit-probe.json'))['topClusters']
all_clusters = [{'x': c['x'], 'y': c['y'], 'z': c['z'], 'n': c['n']} for c in json.load(open(f'{NEW}/all-clusters.json'))]

def run(clusters, leafy_loader, empty_loader, frames, tag):
    out = {}
    for name, (d_, a_, e_) in frames.items():
        leafy = leafy_loader(name)
        empty = empty_loader('empty-11m-az35' if 'crown-edge' in name else 'empty-11m-az35')
        sky = sky_ref(leafy)
        readable, considered = [], 0
        for c in clusters:
            pt = project([c['x'], c['y'], c['z']] if 'x' in c else c[:3], d_, a_, e_)
            if pt is None: continue
            considered += 1
            s_e, s_l = s3(empty, *pt), s3(leafy, *pt)
            if is_sky(s_e) and is_dark(s_l, sky):
                r3 = c.get('r') if isinstance(c, dict) else None
                rad = math.hypot((c['x'] if 'x' in c else c[0]), (c['z'] if 'z' in c else c[2]))
                readable.append({'xy': [round(pt[0]), round(pt[1])], 'radial': round(rad, 2), 'y': round(c['y'] if 'x' in c else c[1], 2)})
        out[name] = {'considered': considered, 'readable_n': len(readable), 'readable': readable}
    return out

res = {
  'OLD_session_top12': run(old_clusters, load_old, load_old, frames, 'old'),
  'NEW_session_top12': run(new_top12, load_new, load_new, frames, 'new12'),
  'NEW_session_all171': run(all_clusters, load_new, load_new, frames, 'newall'),
}
print(json.dumps({k: {f: {'considered': v['considered'], 'readable_n': v['readable_n']} for f, v in r.items()} for k, r in res.items()}, indent=1))
json.dump(res, open(f'{NEW}/readability-skygated.json', 'w'), indent=1)
# 明细打印 top12 两侧
for side in ('OLD_session_top12', 'NEW_session_top12'):
    print(side)
    for f, v in res[side].items():
        print(' ', f, v['readable'])
