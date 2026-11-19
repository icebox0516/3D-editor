# 补充度量（第一轮 analyze.py 的修正面）：
#  D2. v 缘接触暗带 —— 用 A/B 行向差分剖面（06-07 同几何同机位，行向 |Δ| 峰值即注入效应行位）
#  E2. 翻盖前缘抬升 —— 近缘/远缘贴邻暗缝「厚度」（连续暗行数）差 + 前后缘行位差
#  F2. 车削环纹 —— 严格盖域（帧中幅暗灰圆形连通域）行剖面谱峰，行暗占比>60% 才计入
import json
from pathlib import Path
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent.parent
def load(n): return np.asarray(Image.open(HERE / f"{n}.png").convert("RGB"), dtype=np.float64)
def lum(img): return 0.2126*img[...,0]+0.7152*img[...,1]+0.0722*img[...,2]

out = {}

# D2: A/B 行向差分剖面（绿域内）——注入的接触暗带应使桶身顶/底边行 |Δ| 抬升
a6, a7 = load("06-ab-injected"), load("07-ab-plain")
gm = (a6[...,1] > a6[...,0]+6) & (a6[...,1] > a6[...,2]+6) & (a6[...,1] > 40) & (a6[...,1] < 220)
ys, xs = np.where(gm)
y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
d = np.abs(a6 - a7).max(axis=2)
prof = []
for y in range(y0, y1+1):
    m = gm[y, :]
    prof.append(float(d[y, :][m].mean()) if m.sum() > 10 else 0.0)
prof = np.array(prof)
H = len(prof)
bands = {
    "binGreenRows": [int(y0), int(y1)],
    "top15pctMeanDelta": round(float(prof[: int(H*0.15)].mean()), 2),
    "mid40pctMeanDelta": round(float(prof[int(H*0.3): int(H*0.7)].mean()), 2),
    "bottom15pctMeanDelta": round(float(prof[int(-H*0.15):].mean()), 2),
    "profile": [round(float(v),1) for v in prof],
}
out["ab_rowdiff_profile"] = bands

# E2: 翻盖近/远缘暗缝厚度（04 帧）
img4 = load("04-inlet-close"); L4 = lum(img4); r,g,b = img4[...,0], img4[...,1], img4[...,2]
flap = (g > 90) & (g > r+10) & (g > b+10) & (r > 60)
flap[int(img4.shape[0]*0.55):, :] = False
ys, xs = np.where(flap)
fx0, fy0, fx1, fy1 = xs.min(), ys.min(), xs.max(), ys.max()
dark = (L4 < 70) & (r < 80) & (g < 90)
def dark_run_below(y_start, x0, x1, max_run=40):
    run = 0
    for dy in range(1, max_run):
        y = y_start + dy
        if y >= img4.shape[0]: break
        seg = dark[y, x0:x1+1]
        if seg.mean() < 0.5: break
        run += 1
    return run
def dark_run_above(y_start, x0, x1, max_run=40):
    run = 0
    for dy in range(1, max_run):
        y = y_start - dy
        if y < 0: break
        seg = dark[y, x0:x1+1]
        if seg.mean() < 0.5: break
        run += 1
    return run
# 只取板中段 60% 宽（避开板左右端头以外的背景）
mx0, mx1 = int(fx0 + (fx1-fx0)*0.2), int(fx0 + (fx1-fx0)*0.8)
out["flap_edge2"] = {
    "flapBBox": [int(fx0), int(fy0), int(fx1), int(fy1)],
    "nearEdgeDarkRunPx": dark_run_below(fy1, mx0, mx1),
    "farEdgeDarkRunPx": dark_run_above(fy0, mx0, mx1),
}

# F2: 严格盖域车削环纹（05 帧：中央 1/3 幅 × 上 60% 幅内的暗灰连通带）
img5 = load("05-lid-close"); L5 = lum(img5); r5,g5,b5 = img5[...,0], img5[...,1], img5[...,2]
h5, w5 = L5.shape
cx0, cx1 = int(w5*0.36), int(w5*0.64)
cy0, cy1 = int(h5*0.10), int(h5*0.60)
lid = (L5 < 130) & (np.abs(r5-g5) < 25) & (np.abs(g5-b5) < 25)
band_lid = lid[cy0:cy1, cx0:cx1]
prof_rows = []
for yy in range(band_lid.shape[0]):
    row = band_lid[yy, :]
    prof_rows.append((float(L5[cy0+yy, cx0:cx1][row].mean()) if row.sum() > (cx1-cx0)*0.5 else None))
valid = [(i, v) for i, v in enumerate(prof_rows) if v is not None]
vals = np.array([v for _, v in valid])
if len(vals) > 20:
    base = np.array([np.median(vals[max(0,i-7):i+8]) for i in range(len(vals))])
    resid = vals - base
    peaks = []
    i = 0
    while i < len(resid):
        if resid[i] > 2.0:
            j = i
            while j+1 < len(resid) and resid[j+1] > 0.8: j += 1
            peaks.append((i, j)); i = j+1
        else: i += 1
    centers = np.array([(p[0]+p[1])/2 for p in peaks])
    sp = np.diff(centers) if len(centers) > 1 else np.array([])
    out["lathe_rings2"] = {
        "validRows": int(len(vals)),
        "ringLineCount": len(peaks),
        "meanSpacingPx": round(float(sp.mean()),1) if sp.size else None,
        "spacingStdPx": round(float(sp.std()),1) if sp.size else None,
        "residMax": round(float(resid.max()),1),
    }
(HERE/"pixel-analysis2.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")
print(json.dumps({k: (v if k != "ab_rowdiff_profile" else {kk: vv for kk, vv in v.items() if kk != "profile"}) for k, v in out.items()}, indent=1, ensure_ascii=False))
