// T028.2 Step 3b 本地像素量化 v3（差分定位决定性仲裁）：
//   A. az90 同机位 default vs police 差分 → 板面变化掩码：亭体 bbox + 玻璃带行域（变化密度谷）
//      + 裙板带双段色（default 银白 vs police 蓝）+ 上楣带（default 银白 vs police 白）+
//      玻璃带中央行窗棂局部极小值计数（几何预期长面 1 棂 2 格）+ 玻璃亮段数（= 格数）
//      + 角柱列恒定（bbox 左右边缘列跨卡逐位不变——框不变）
//   B. az90 同机位 空亭 vs 亭内人 差分 → 人像透过玻璃可见掩码（穿窗可视 = 有人值守语义像素决定性）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const inView = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

// ── A. 板变框玻不变差分（az90 长面正视）──
{
  const A = decodePng(readFileSync(`${FRAMES}/identity-az90b-default.png`)); // default
  const B = decodePng(readFileSync(`${FRAMES}/identity-az90b-police.png`)); // police
  const d = (img, x, y) => { const [r, g, b] = img.get(x, y); return Math.abs(r - g) + Math.abs(g - b) + Math.abs(r - b), [r, g, b]; };
  const diffAt = (x, y) => {
    const [r1, g1, b1] = A.get(x, y), [r2, g2, b2] = B.get(x, y);
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
  };
  // 亭体 bbox（变化像素包围盒，步长 2）
  let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1, changed = 0, total = 0;
  const mask = [];
  for (let y = 130; y < 1005; y += 2) {
    const row = [];
    for (let x = 310; x < 1640; x += 2) {
      if (!inView(x, y)) { row.push(false); continue; }
      total++;
      const dv = diffAt(x, y);
      const m = dv > 45;
      row.push(m);
      if (m) { changed++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    }
    mask.push(row);
  }
  // 行变化密度剖面（在 bbox 列范围内）→ 玻璃带 = 变化密度谷（裙板/上楣 = 高变化带）
  const cols0 = Math.floor((x0 - 310) / 2), cols1 = Math.floor((x1 - 310) / 2);
  const rowDensity = [];
  for (let mi = 0; mi < mask.length; mi++) {
    let n = 0;
    for (let c = cols0; c <= cols1; c++) if (mask[mi][c]) n++;
    rowDensity.push({ y: 130 + mi * 2, n, frac: n / Math.max(1, cols1 - cols0 + 1) });
  }
  const inBoothRows = rowDensity.filter((r) => r.y >= y0 && r.y <= y1);
  const peak = Math.max(...inBoothRows.map((r) => r.frac));
  // 裙板带 = 底部连续高变化带；上楣带 = 顶部连续高变化带；玻璃带 = 中段低变化带
  const hi = (r) => r.frac > peak * 0.35;
  let skirtTop = null, headerBot = null;
  // 自底向上找裙板带顶
  for (let i = inBoothRows.length - 1; i >= 0; i--) { if (hi(inBoothRows[i])) skirtTop = inBoothRows[i].y; else if (skirtTop !== null) break; }
  // 自顶向下找上楣带底
  for (let i = 0; i < inBoothRows.length; i++) { if (hi(inBoothRows[i])) headerBot = inBoothRows[i].y; else if (headerBot !== null) break; }
  const glassMid = skirtTop !== null && headerBot !== null ? Math.round((skirtTop + headerBot) / 2) : Math.round((y0 + y1) / 2);

  // 分带均色（default/police 各自）
  const bandMean = (img, ya, yb) => {
    let sr = 0, sg = 0, sb = 0, n = 0;
    for (let y = ya; y <= yb; y += 2) for (let x = x0; x <= x1; x += 2) {
      if (!inView(x, y)) continue;
      const [r, g, b] = img.get(x, y); sr += r; sg += g; sb += b; n++;
    }
    return n ? [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)] : null;
  };
  const skirtD = bandMean(A, skirtTop ?? y0, y1), skirtP = bandMean(B, skirtTop ?? y0, y1);
  const headD = bandMean(A, y0, headerBot ?? y1), headP = bandMean(B, y0, headerBot ?? y1);

  // 玻璃带中央行剖面 → 窗棂局部极小值 + 玻璃亮段
  const prof = [];
  for (let x = x0; x <= x1; x++) prof.push({ x, l: lum(...A.get(x, glassMid)) });
  const minima = [];
  for (let i = 3; i < prof.length - 3; i++) {
    const p = prof[i];
    if (p.l < prof[i - 3].l - 5 && p.l < prof[i + 3].l - 5 && p.l < 175) {
      if (!minima.length || p.x - minima[minima.length - 1].x > 10) minima.push({ x: p.x, l: Math.round(p.l) });
    }
  }
  const runs = [];
  let prev = -1, rs = 0;
  for (const p of prof) {
    const bin = p.l >= 175 ? 1 : 0;
    if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: p.x - rs }); rs = p.x; }
    prev = bin;
  }
  if (prev >= 0) runs.push({ bin: prev, w: prof[prof.length - 1].x - rs });

  // 角柱列恒定：bbox 左右各 4% 宽列带在玻璃带行域内跨卡逐位差
  const colBandDiff = (xa, xb) => {
    let s = 0, n = 0;
    for (let y = headerBot ?? y0; y <= skirtTop ?? y1; y += 2) for (let x = xa; x <= xb; x += 2) {
      if (!inView(x, y)) continue;
      s += diffAt(x, y); n++;
    }
    return n ? +(s / n).toFixed(1) : null;
  };
  const wBand = Math.max(4, Math.round((x1 - x0) * 0.04));
  out.panelDiffAz90 = {
    bbox: [x0, y0, x1, y1], changedPx: changed, changedPct: +((changed / total) * 100).toFixed(2),
    bandRows: { headerBottom: headerBot, skirtTop: skirtTop, glassMid },
    skirtMean: { default: skirtD, police: skirtP },
    headerMean: { default: headD, police: headP },
    skirtBlueDirection: skirtP && skirtD ? { dR: skirtP[0] - skirtD[0], dG: skirtP[1] - skirtD[1], dB: skirtP[2] - skirtD[2],
      note: 'police 裙板应显著偏蓝：dB−dR > 0 且 dR 大负值（银白→警察蓝）' } : null,
    headerDirection: headP && headD ? { dR: headP[0] - headD[0], dG: headP[1] - headD[1], dB: headP[2] - headD[2],
      note: 'police 上楣白 #e8eaec vs default 银白 #c9ced4：应近中性微升（白更亮）' } : null,
    glassRowMinima: { count: minima.length, items: minima, note: '几何预期 3 = 两侧角柱 2 + 中央棂 1（长面 1 棂 2 格）' },
    glassLightRuns: runs.filter((r) => r.bin === 1 && r.w >= 20).map((r) => r.w),
    cornerColDiffMean: { left: colBandDiff(x0, x0 + wBand), right: colBandDiff(x1 - wBand, x1),
      note: '角柱列带跨卡平均差 ≈ 0 = 框不变（板变框玻不变）' },
  };
}

// ── B. 穿窗可视差分（空亭 vs 亭内人，同机位）──
{
  const A = decodePng(readFileSync(`${FRAMES}/identity-az90b-default.png`)); // 空亭
  const B = decodePng(readFileSync(`${FRAMES}/duty-inside-az90b.png`)); // 亭内人
  const diffAt = (x, y) => {
    const [r1, g1, b1] = A.get(x, y), [r2, g2, b2] = B.get(x, y);
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
  };
  let n = 0, sx = 0, sy = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (let y = 130; y < 1005; y += 2) for (let x = 310; x < 1640; x += 2) {
    if (!inView(x, y)) continue;
    if (diffAt(x, y) > 40) { n++; sx += x; sy += y; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  // 人像均色（B 帧在差分像素上）
  let sr = 0, sg = 0, sb = 0, cn = 0;
  for (let y = 130; y < 1005; y += 2) for (let x = 310; x < 1640; x += 2) {
    if (!inView(x, y)) continue;
    if (diffAt(x, y) > 40) { const [r, g, b] = B.get(x, y); sr += r; sg += g; sb += b; cn++; }
  }
  out.personThroughGlass = {
    diffPx: n, bbox: n ? [x0, y0, x1, y1] : null,
    centroid: n ? [Math.round(sx / n), Math.round(sy / n)] : null,
    meanColor: cn ? [Math.round(sr / cn), Math.round(sg / cn), Math.round(sb / cn)] : null,
    note: '差分像素 = 人像经半透玻璃可见的投影；人像簇落在亭体中部（az90 rig bbox 约 x746–1190〔v3 A 节〕）',
    verdict: n > 300 ? '人像穿窗可视掩码成立（有人值守语义像素决定性）' : n > 80 ? '弱掩码' : 'not-found',
  };
}

writeFileSync('docs/acceptance/t028/028.2/tools/pixel-quantify3.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
