# -*- coding: utf-8 -*-
# R-asset_tree_platanus-1 整改复检 · 同位差分 + 天空门控判别（免色类校定的直接证据）。
# 判据：某簇投影位——
#   readable_new（新增可读果位）: 空帧=天空 ∧ 旧帧=天空（原无物）∧ 新帧=暗物（L1 距天空>60 且亮度<天空-40）
#   gone_old（移除内位果）: 旧帧=暗物 ∧ 新帧=天空/叶
#   不变量验证：空帧新旧差分应≈0（跨会话管线对齐 sanity）
# 旧帧全页截图画布偏移 (308,66)（边缘相关定位）——裁剪对齐后与新版画布帧同坐标系。
import json, math
import numpy as np
from PIL import Image
from scipy import ndimage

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

def load_new(name): return np.asarray(Image.open(f'{NEW}/{name}.png').convert('RGB'), dtype=np.float64)
def load_old(name):
    full = np.asarray(Image.open(f'{BASE}/{name}.png').convert('RGB'), dtype=np.float64)
    return full[OFF_Y:OFF_Y + H, OFF_X:OFF_X + W]

def s3(img, px, py, r=1):
    xi, yi = int(round(px)), int(round(py))
    x0, x1 = max(0, xi - r), min(W, xi + r + 1); y0, y1 = max(0, yi - r), min(H, yi + r + 1)
    if x1 <= x0 or y1 <= y0: return None
    return img[y0:y1, x0:x1].reshape(-1, 3).mean(axis=0)

def is_sky(s): return s is not None and s[2] > s[1] and s[2] > s[0] and s.mean() > 150
def is_dark(s, sky): return s is not None and float(np.linalg.norm(s - sky)) > 60 and s.mean() < sky.mean() - 40

# sky 参考取本帧自身上部天空带（每帧光照一致，跨帧差异主要为内容）
def sky_ref(img):
    band = img[5:120, 200:1100].reshape(-1, 3)
    band = band[(band[:, 2] > band[:, 1]) & (band[:, 2] > band[:, 0])]
    return band.mean(axis=0)

frames = {'crown-edge-11m-az35': (11, 35, 3), 'crown-edge-11m-az110': (11, 110, 3), 'crown-edge-11m-az245': (11, 245, 3)}
clusters = json.load(open(f'{NEW}/all-clusters.json'))
old_probe = json.load(open(f'{BASE}/tools/fruit-probe.json'))
old_clusters = old_probe['topClusters']

out = {'sanity_empty_diff': None, 'frames': {}}

# sanity：空帧新旧差分（无风动画资产——应近零；记录量级）
e_new, e_old = load_new('empty-11m-az35'), load_old('empty-11m-az35')
d_empty = np.abs(e_new - e_old)
out['sanity_empty_diff'] = {'px_gt30': int((d_empty.sum(axis=2) > 30).sum()), 'meanL1': round(float(d_empty.mean()), 3)}

for name, (d_, a_, e_) in frames.items():
    new, old = load_new(name), load_old(name)
    empty = load_new('empty-11m-az35')
    sky = sky_ref(new)
    res = {'sky_mu': sky.round(1).tolist(), 'new_readable_fruit': [], 'old_clusters_state': {}, 'counts': {}}
    for c in clusters:
        pt = project([c['x'], c['y'], c['z']], d_, a_, e_)
        if pt is None: continue
        s_e, s_o, s_n = s3(empty, *pt), s3(old, *pt), s3(new, *pt)
        if is_sky(s_e) and is_sky(s_o) and is_dark(s_n, sky):
            res['new_readable_fruit'].append({'xy': [round(pt[0]), round(pt[1])], 'r': round(math.hypot(c['x'], c['z']), 2), 'y': round(c['y'], 2)})
    # 旧 top-12 簇在新帧的状态（移除/仍在）
    for c in old_clusters:
        pt = project(c[:3], d_, a_, e_)
        if pt is None: continue
        s_o, s_n = s3(old, *pt), s3(new, *pt)
        was = 'dark' if is_dark(s_o, sky) else ('sky' if is_sky(s_o) else 'leaf/other')
        now = 'dark' if is_dark(s_n, sky) else ('sky' if is_sky(s_n) else 'leaf/other')
        res['old_clusters_state'].setdefault(f'{was}->{now}', 0)
        res['old_clusters_state'][f'{was}->{now}'] += 1
    res['counts'] = {'new_readable_fruit_n': len(res['new_readable_fruit'])}
    out['frames'][name] = res

# 顶带暗点视觉证据坐标（az35 专查：全部天空门控位上旧=天空/新=暗 的坐标，不限簇投影——扫描式）
# 扫描：空帧=天空 ∧ 旧=天空 ∧ 新=暗 的连通域（≥3px ≤200px，圆形度粗筛）——新增暗物全图清单
scan_out = {}
for name, (d_, a_, e_) in frames.items():
    new, old, empty = load_new(name), load_old(name), load_new('empty-11m-az35')
    sky = sky_ref(new)
    m_sky_e = (empty[:, :, 2] > empty[:, :, 1]) & (empty[:, :, 2] > empty[:, :, 0]) & (empty.mean(axis=2) > 150)
    m_sky_o = (old[:, :, 2] > old[:, :, 1]) & (old[:, :, 2] > old[:, :, 0]) & (old.mean(axis=2) > 150)
    dark_n = (np.linalg.norm(new - sky, axis=2) > 60) & (new.mean(axis=2) < sky.mean() - 40)
    mask = m_sky_e & m_sky_o & dark_n
    lbl, n = ndimage.label(mask)
    blobs = []
    for i in range(1, n + 1):
        ys, xs = np.where(lbl == i)
        if 3 <= len(xs) <= 400:
            blobs.append({'xy': [int(xs.mean()), int(ys.mean())], 'px': int(len(xs)), 'size': [int(xs.max()-xs.min()+1), int(ys.max()-ys.min()+1)]})
    blobs.sort(key=lambda b: -b['px'])
    scan_out[name] = {'blob_n': len(blobs), 'total_px': int(mask.sum()), 'blobs_top': blobs[:15]}
out['scan_sky_gated_new_dark_blobs'] = scan_out

print(json.dumps(out, indent=1))
json.dump(out, open(f'{NEW}/readability-diff.json', 'w'), indent=1)
