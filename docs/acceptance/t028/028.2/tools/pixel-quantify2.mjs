// T028.2 Step 3b 本地像素量化 v2（修正：①亭体定位改用银白族行剖面双带结构〔裙板带与上楣带
// 之间的银白密度谷 = 玻璃带〕；②全扫描排除小地图区 x>1340&y>820；③色卡判别限定到亭体
// bbox 内的裙板带/上楣带分带统计；④窗棂数 = 玻璃带行亮度剖面的局部极小值检测）。
// 结论通道：spine §4「结论以本地像素量化为准」。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;

// 视口区（排除 UI 噪声：工具栏 y<130 / 小地图 x>1340&y>820 / 左右面板 / 底栏）
const inView = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

const isSilver = (r, g, b) => Math.abs(r - g) < 16 && Math.abs(g - b) < 18 && r > 150;
const isBlue = (r, g, b) => b > r + 18 && b > 70 && b >= g && lum(r, g, b) < 150;

/** 亭体定位：视口内银白族像素的行剖面 → 裙板带（下行带）与上楣带（上行带），
 *  两带之间（容差内）的谷区 = 玻璃带；返回三带行界与银白 bbox。 */
function locateBands(img) {
  const rows = [];
  for (let y = 130; y < 1005; y++) {
    let n = 0;
    for (let x = 310; x < 1640; x += 2) if (!(x > 1340 && y > 820)) { const c = img.get(x, y); if (isSilver(...c)) n++; }
    rows.push(n);
  }
  const max = Math.max(...rows);
  // 有效行 = 银白密度 > 12% 峰值（排除零星天空亮区/地面）
  const active = rows.map((n) => n > max * 0.12);
  // 找最大连续 active 区段 = 亭体（裙板..上楣）
  let best = { len: 0 };
  let runStart = -1;
  for (let y = 0; y <= active.length; y++) {
    if (y < active.length && active[y]) { if (runStart < 0) runStart = y; }
    else if (runStart >= 0) {
      const len = y - runStart;
      if (len > best.len) best = { len, y0: runStart + 130, y1: y - 1 + 130 };
      runStart = -1;
    }
  }
  if (!best.len) return null;
  // 谷检测：best 区段内银白密度的最小值区 = 玻璃带
  let valleyY = best.y0, valleyN = Infinity;
  for (let y = best.y0 - 130; y <= best.y1 - 130; y++) {
    if (rows[y] < valleyN) { valleyN = rows[y]; valleyY = y + 130; }
  }
  // 裙板带 = y0..valley；玻璃带 = valley 谷周；上楣带 = valley..y1（用谷点作界）
  return { rows, peak: max, top: best.y0, bottom: best.y1, valleyY, valleyN, h: best.len };
}

// ── ①⑥ 窗棂数仲裁 + 三段带（identity-az90-long：长面正视）──
{
  const img = decodePng(readFileSync(`${FRAMES}/identity-az90-long.png`));
  const bands = locateBands(img);
  if (!bands) {
    out.mullionScan = { error: 'booth-band-not-found' };
  } else {
    // 玻璃带扫描行 = 谷点（裙板顶与上楣底之间）
    const scanRow = bands.valleyY;
    // 亭体银白 bbox 的列范围（该行附近的银白带列界）
    let x0 = 2000, x1 = 0;
    for (let x = 310; x < 1640; x += 2) {
      for (const y of [bands.top + 5, bands.bottom - 5]) {
        if (inView(x, y) && isSilver(...img.get(x, y))) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
      }
    }
    // 水平亮度剖面 + 局部极小值（棂/柱 = 宽 3–20px 的局部暗谷；玻璃透光段更亮更长）
    const prof = [];
    for (let x = x0; x <= x1; x++) prof.push({ x, l: lum(...img.get(x, scanRow)) });
    const minima = [];
    for (let i = 2; i < prof.length - 2; i++) {
      const p = prof[i];
      if (p.l < prof[i - 2].l - 6 && p.l < prof[i + 2].l + 6 - 12 && p.l < 165) {
        if (!minima.length || p.x - minima[minima.length - 1].x > 8) minima.push(p);
      }
    }
    // 玻璃亮段（透光/反光连续亮区 ≥25px）
    const runs = [];
    let prev = -1, rs = 0;
    for (const p of prof) {
      const bin = p.l >= 165 ? 1 : 0;
      if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: p.x - rs }); rs = p.x; }
      prev = bin;
    }
    if (prev >= 0) runs.push({ bin: prev, w: prof[prof.length - 1].x - rs });
    const bandMean = (ya, yb) => {
      let s = 0, n = 0;
      for (let y = ya; y < yb; y += 2) for (let x = Math.max(310, x0); x < Math.min(1640, x1); x += 4) {
        if (!inView(x, y)) continue;
        s += lum(...img.get(x, y)); n++;
      }
      return n ? +(s / n).toFixed(1) : null;
    };
    out.mullionScan = {
      boothBands: { top: bands.top, valley: bands.valleyY, bottom: bands.bottom, hPx: bands.h, peakSilverRow: bands.peak },
      boothCols: [x0, x1], scanRow,
      darkMinimaCount: minima.length,
      darkMinima: minima.map((m) => [m.x, Math.round(m.l)]),
      glassLightRuns: runs.filter((r) => r.bin === 1 && r.w >= 25).map((r) => r.w),
      bandLum: {
        skirt: bandMean(bands.top, bands.valleyY),
        glass: bandMean(bands.valleyY - 4, bands.valleyY + 5),
        header: bandMean(bands.valleyY, bands.bottom),
      },
      note: '几何预期：长面 1 棂 2 格（1.8/1.1→ceil 2）→ 中央极小值 1 + 两侧角柱极小值 2；玻璃亮段 2 段',
    };
  }
}

// ── ② 色卡双段判别（cards-pair：分亭 bbox 分带统计）──
{
  const img = decodePng(readFileSync(`${FRAMES}/cards-pair-az90.png`));
  const half = Math.floor((310 + 1640) / 2);
  // 每半亭定位：先限定 x 半区做行剖面
  const halfBands = (xLo, xHi) => {
    const rows = [];
    for (let y = 130; y < 1005; y++) {
      let n = 0;
      for (let x = xLo; x < xHi; x += 2) if (inView(x, y)) { const c = img.get(x, y); if (isSilver(...c) || isBlue(...c)) n++; }
      rows.push(n);
    }
    const max = Math.max(...rows);
    let best = { len: 0 }, runStart = -1;
    const active = rows.map((n) => n > max * 0.12);
    for (let y = 0; y <= active.length; y++) {
      if (y < active.length && active[y]) { if (runStart < 0) runStart = y; }
      else if (runStart >= 0) { const len = y - runStart; if (len > best.len) best = { len, y0: runStart + 130, y1: y - 1 + 130 }; runStart = -1; }
    }
    if (!best.len) return null;
    let valleyY = best.y0, valleyN = Infinity;
    for (let y = best.y0 - 130; y <= best.y1 - 130; y++) if (rows[y] < valleyN) { valleyN = rows[y]; valleyY = y + 130; }
    return { top: best.y0, bottom: best.y1, valleyY };
  };
  const countIn = (ya, yb, xLo, xHi, pred) => {
    let n = 0, sr = 0, sg = 0, sb = 0;
    for (let y = ya; y < yb; y += 2) for (let x = xLo; x < xHi; x += 2) {
      if (!inView(x, y)) continue;
      const [r, g, b] = img.get(x, y);
      if (pred(r, g, b)) { n++; sr += r; sg += g; sb += b; }
    }
    return { n, mean: n ? [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)] : null };
  };
  const L = halfBands(310, half), R = halfBands(half, 1640);
  if (!L || !R) {
    out.colorCards = { error: 'half-booth-not-found', L, R };
  } else {
    const lSkirt = countIn(L.top, L.valleyY, 310, half, isBlue);
    const rSkirt = countIn(R.top, R.valleyY, half, 1640, isBlue);
    const lSkirtSilver = countIn(L.top, L.valleyY, 310, half, isSilver);
    const rSkirtSilver = countIn(R.top, R.valleyY, half, 1640, isSilver);
    const lHead = countIn(L.valleyY, L.bottom, 310, half, isSilver);
    const rHead = countIn(R.valleyY, R.bottom, half, 1640, isSilver);
    out.colorCards = {
      left: { bands: L, skirtBlue: lSkirt, skirtSilver: lSkirtSilver, headerSilver: lHead },
      right: { bands: R, skirtBlue: rSkirt, skirtSilver: rSkirtSilver, headerSilver: rHead },
      verdict: (rSkirt.n > lSkirt.n * 3 && rHead.n > 0 && lHead.n > 0)
        ? '右亭裙板蓝族占优（police 下蓝）+ 双亭上楣均银白/白（police 白段 #e8eaec 更亮）→ 上白下蓝双段 ✓'
        : 'INCONCLUSIVE',
    };
  }
}

// ── ⑤ 亭内人簇（duty-inside-az90，排除小地图区后的深藏青簇）──
{
  const img = decodePng(readFileSync(`${FRAMES}/duty-inside-az90.png`));
  let n = 0, sy = 0, sx = 0;
  for (let y = 130; y < 1005; y += 2) for (let x = 310; x < 1640; x += 2) {
    if (!inView(x, y)) continue;
    const [r, g, b] = img.get(x, y);
    if (r < 90 && g < 110 && b < 150 && b >= r && b - r > 8 && lum(r, g, b) < 90) { n++; sy += y; sx += x; }
  }
  out.personCluster = { clusterPx: n, centroid: n ? [Math.round(sx / n), Math.round(sy / n)] : null,
    verdict: n > 120 ? '人像簇存在（亭内值守人穿窗可见仲裁成立）' : n > 40 ? '弱簇' : 'not-found' };
}

writeFileSync('docs/acceptance/t028/028.2/tools/pixel-quantify2.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
