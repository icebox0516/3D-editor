# T034 B9 批整改复检 · 像素量化（R-asset_hydrant-2 磨损幅度 +30% 验证——VLM 仅导航，结论以本量化为准）
# 输入：recheck-shoot.mjs 新帧（recheck/）+ 原审计帧（上级目录 2026-11-16 整改前）
# 输出：pixel-recheck.json（stdout 摘要）
# 度量面：
#   A. A/B 注入差分幅度（新 r06 vs r07；同口径重算旧 06 vs 07 基线）：差分像素数/占比/最大单通道 |Δ|/幅度分位 + y 行带分布
#   B. 基线帧跨整改回归（r01 vs 旧 01；r03 vs 旧 03）：差分应集中磨损区、无其他面漂移
#   C. ev_charger e02 面板占比粗对账（B9-F3 记档 47.9%——面板黑区 vs 柜体正面像素比）
import json
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent.parent
OLD = HERE.parent


def load(p):
    return np.asarray(Image.open(p).convert('RGB'), dtype=np.int16)


def diff_stats(a_path, b_path, thresh=8):
    a, b = load(a_path), load(b_path)
    d = np.abs(a - b).max(axis=2)
    mask = d > thresh
    n = int(mask.sum())
    h, w = d.shape
    out = {
        'frames': f'{Path(a_path).name} vs {Path(b_path).name}',
        'diffPixels': n,
        'pctOfFrame': round(n / (h * w) * 100, 4),
        'maxAmp': int(d.max()) if n else 0,
    }
    if n:
        amps = d[mask]
        out['ampP50'] = int(np.percentile(amps, 50))
        out['ampP90'] = int(np.percentile(amps, 90))
        ys = np.where(mask.any(axis=1))[0]
        rows = np.where(mask.sum(axis=1) > 2)[0]
        out['rowBand'] = [int(rows.min()), int(rows.max())]
        # 差分像素行直方图主带（≥5% 差分像素的连续行簇）
        hist = mask.sum(axis=1)
        bands, s, run = [], None, 0
        for y, c in enumerate(hist):
            if c >= 3:
                if s is None:
                    s = y
                run += c
            else:
                if s is not None:
                    bands.append({'rows': [int(s), int(y - 1)], 'px': int(run)})
                    s, run = None, 0
        if s is not None:
            bands.append({'rows': [int(s), int(len(hist) - 1)], 'px': int(run)})
        out['rowBands'] = [b for b in bands if b['px'] >= n * 0.02]
        xs = np.where(mask.any(axis=0))[0]
        out['colBand'] = [int(xs.min()), int(xs.max())]
    return out


def panel_ratio(e02_path):
    im = load(e02_path)
    h, w, _ = im.shape
    lum = im.mean(axis=2)
    sat = im.max(axis=2) - im.min(axis=2)
    # 柜体正面白钣金：高亮度低饱和；面板黑：低亮度低饱和
    white = (lum > 150) & (sat < 40)
    dark = (lum < 90) & (sat < 45)
    ys_w, xs_w = np.where(white)
    ys_d, xs_d = np.where(dark)
    if not len(xs_w) or not len(xs_d):
        return {'frames': Path(e02_path).name, 'ok': False}
    cab = {'x0': int(xs_w.min()), 'x1': int(xs_w.max()), 'y0': int(ys_w.min()), 'y1': int(ys_w.max())}
    # 面板黑区取画面中部（近景面板占中幅）——黑缆/枪也在下部，用白区 bbox 内的黑区
    inner_dark = np.zeros_like(dark)
    inner_dark[cab['y0']:cab['y1'] + 1, cab['x0']:cab['x1'] + 1] = dark[cab['y0']:cab['y1'] + 1, cab['x0']:cab['x1'] + 1]
    lab = np.zeros(inner_dark.shape, dtype=np.int32)
    cur = 0
    from collections import deque
    for yy in range(inner_dark.shape[0]):
        for xx in range(inner_dark.shape[1]):
            if inner_dark[yy, xx] and lab[yy, xx] == 0:
                cur += 1
                q = deque([(yy, xx)])
                lab[yy, xx] = cur
                while q:
                    cy, cx = q.popleft()
                    for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                        if 0 <= ny < inner_dark.shape[0] and 0 <= nx < inner_dark.shape[1] and inner_dark[ny, nx] and lab[ny, nx] == 0:
                            lab[ny, nx] = cur
                            q.append((ny, nx))
    sizes = [(int((lab == i).sum()), i) for i in range(1, cur + 1)]
    sizes.sort(reverse=True)
    if not sizes:
        return {'frames': Path(e02_path).name, 'ok': False}
    _, pi = sizes[0]
    ys_p, xs_p = np.where(lab == pi)
    panel = {'x0': int(xs_p.min()), 'x1': int(xs_p.max()), 'y0': int(ys_p.min()), 'y1': int(ys_p.max()), 'px': int((lab == pi).sum())}
    cab_w = cab['x1'] - cab['x0'] + 1
    cab_h = cab['y1'] - cab['y0'] + 1
    pan_w = panel['x1'] - panel['x0'] + 1
    pan_h = panel['y1'] - panel['y0'] + 1
    return {
        'frames': Path(e02_path).name, 'ok': True, 'cabinetBBox': cab, 'panelBBox': panel,
        'widthRatio': round(pan_w / cab_w, 4), 'heightRatio': round(pan_h / cab_h, 4),
        'areaRatio': round(pan_w * pan_h / (cab_w * cab_h), 4),
    }


res = {
    'A_abDiff': {
        'new_r06_vs_r07': diff_stats(HERE / 'r06-ab-injected.png', HERE / 'r07-ab-plain.png'),
        'old_06_vs_07': diff_stats(OLD / '06-ab-injected.png', OLD / '07-ab-plain.png'),
        'r06_vs_old06_cross': diff_stats(HERE / 'r06-ab-injected.png', OLD / '06-ab-injected.png'),
    },
    'B_baselineRegression': {
        'r01_vs_old01': diff_stats(HERE / 'r01-baseline-3m.png', OLD / '01-baseline-3m.png'),
        'r03_vs_old03': diff_stats(HERE / 'r03-body-close-b.png', OLD / '03-body-close-b.png'),
        'r02_vs_old02': diff_stats(HERE / 'r02-body-close-a.png', OLD / '02-body-close-a.png'),
        'r08_vs_old08': diff_stats(HERE / 'r08-ab-pair.png', OLD / '08-ab-pair.png'),
    },
    'C_ev_panel': panel_ratio(Path(HERE.parent.parent / 'asset_ev_charger' / 'recheck' / 'e02-panel-close.png')),
}
print(json.dumps(res, indent=2, ensure_ascii=False))
(HERE / 'pixel-recheck.json').write_text(json.dumps(res, indent=2, ensure_ascii=False), encoding='utf-8')
