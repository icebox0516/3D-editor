// T028.1 Step 3b 本地像素量化（spine §4「结论以本地像素量化为准」）：
//   ① 色卡判别：cards-pair-az90.png 左右两架木面 RGB 均值差（default #8a5a3a vs carbonized #5e3a28）
//   ② 格栅透空比：identity-slats-zenith.png 格栅带行扫描——暗带（木条）/亮带（透空）计数与宽度比
//   ③ 人可通行像素比：scale-passage-stand-az35.png 人高:梁底高像素比 vs 1.68/2.5 = 0.672
//   ④ 螺栓帧暗色小体检测：probe-bolt-node-a.png 梁侧金属灰小连通域
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.1/frames';
const out = {};

const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;

// ── ① 色卡判别 ──
{
  const img = decodePng(readFileSync(`${FRAMES}/cards-pair-az90.png`));
  const W = img.width, H = img.height;
  const stats = { left: { n: 0, r: 0, g: 0, b: 0 }, right: { n: 0, r: 0, g: 0, b: 0 } };
  for (let y = 120; y < H - 120; y++) for (let x = 0; x < W; x++) {
    const [r, g, b] = img.get(x, y);
    if (!(r > 60 && r < 210 && r >= g && g > b && r - b > 25 && g - b > 8)) continue; // 棕木色族
    if (r - g < 8) continue; // 排除灰
    const side = x < W / 2 ? 'left' : 'right';
    const s = stats[side]; s.n++; s.r += r; s.g += g; s.b += b;
  }
  for (const side of ['left', 'right']) {
    const s = stats[side];
    if (s.n > 0) { s.r = Math.round(s.r / s.n); s.g = Math.round(s.g / s.n); s.b = Math.round(s.b / s.n); }
  }
  const dR = stats.left.r - stats.right.r, dG = stats.left.g - stats.right.g, dB = stats.left.b - stats.right.b;
  out.colorCards = {
    leftMean: stats.left, rightMean: stats.right,
    delta: { dR, dG, dB },
    deltaMag: Math.round(Math.hypot(dR, dG, dB)),
    verdict: stats.left.r > stats.right.r + 10 ? 'left-lighter-redbrown / right-darker-carbonized' : 'INCONCLUSIVE',
  };
}

// ── ② 格栅透空比（自适应找格栅带行：明暗交替频率最高的行）──
{
  const img = decodePng(readFileSync(`${FRAMES}/identity-slats-zenith.png`));
  const W = img.width, H = img.height;
  let best = { y: 0, transitions: 0 };
  for (let y = 100; y < H - 100; y += 3) {
    let tr = 0, prev = -1;
    for (let x = 0; x < W; x += 1) {
      const [r, g, b] = img.get(x, y);
      const l = lum(r, g, b);
      const bin = l < 120 ? 1 : 0; // 暗带（木条）
      if (prev >= 0 && bin !== prev) tr++;
      prev = bin;
    }
    if (tr > best.transitions) best = { y, transitions: tr };
  }
  // 在 best 行测暗带/亮带宽度
  const y = best.y;
  const runs = [];
  let prev = -1, runStart = 0;
  for (let x = 200; x < W - 200; x += 1) {
    const [r, g, b] = img.get(x, y);
    const bin = lum(r, g, b) < 120 ? 1 : 0;
    if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: x - runStart }); runStart = x; }
    prev = bin;
  }
  if (prev >= 0) runs.push({ bin: prev, w: W - 200 - runStart });
  const darkRuns = runs.filter((r) => r.bin === 1 && r.w >= 2);
  const lightRuns = runs.filter((r) => r.bin === 0 && r.w >= 2);
  const darkW = darkRuns.reduce((a, r) => a + r.w, 0);
  const lightW = lightRuns.reduce((a, r) => a + r.w, 0);
  out.slatBand = {
    scanRow: y, transitions: best.transitions,
    darkRunCount: darkRuns.length, lightRunCount: lightRuns.length,
    darkRunWidths: darkRuns.map((r) => r.w), lightRunWidths: lightRuns.map((r) => r.w).slice(0, 24),
    meanDarkW: darkRuns.length ? +(darkW / darkRuns.length).toFixed(1) : null,
    meanLightW: lightRuns.length ? +(lightW / lightRuns.length).toFixed(1) : null,
    openRatio: darkW + lightW > 0 ? +(lightW / (darkW + lightW)).toFixed(3) : null,
    gapToSlatRatio: darkRuns.length && lightRuns.length
      ? +((lightW / lightRuns.length) / (darkW / darkRuns.length)).toFixed(2) : null,
  };
}

// ── ③ 人可通行像素比（深藏青人像 #2a3548 像素簇 vs 梁底/柱顶木色线）──
{
  const img = decodePng(readFileSync(`${FRAMES}/scale-passage-stand-az35.png`));
  const W = img.width, H = img.height;
  // 人像素：深藏青族（b>r 且暗）
  let px = [], xs = [];
  for (let y = 100; y < H - 60; y++) for (let x = 300; x < W - 300; x++) {
    const [r, g, b] = img.get(x, y);
    if (r < 90 && g < 110 && b < 150 && b >= r && b - r > 8 && lum(r, g, b) < 90) { px.push(y); xs.push(x); }
  }
  if (px.length < 40) {
    out.passageRatio = { error: 'person-cluster-not-found', clusterSize: px.length };
  } else {
    px.sort((a, b2) => a - b2); xs.sort((a, b2) => a - b2);
    const yTop = px[Math.floor(px.length * 0.02)], yBot = px[Math.floor(px.length * 0.98)];
    const xMed = xs[Math.floor(xs.length / 2)];
    const hPerson = yBot - yTop;
    // 在人簇中线 x 找其上方最近的木色（梁/格栅底缘）：自 yTop 向上找红棕族像素带
    let yBeam = null;
    for (let y = yTop - 1; y > 60; y--) {
      const [r, g, b] = img.get(xMed, y);
      if (r > 80 && r >= g && g > b && r - b > 25) { yBeam = y; break; }
    }
    // 人簇中线附近多列取梁底中位（抗噪）
    const beams = [];
    for (const dx of [-30, -20, -10, 0, 10, 20, 30]) {
      for (let y = yTop - 1; y > 60; y--) {
        const [r, g, b] = img.get(xMed + dx, y);
        if (r > 80 && r >= g && g > b && r - b > 25) { beams.push(y); break; }
      }
    }
    beams.sort((a, b2) => a - b2);
    const yBeamMed = beams.length ? beams[Math.floor(beams.length / 2)] : yBeam;
    // 地面 y = 人底 yBot（站地）；梁底高像素 = yBot - yBeamMed
    const hClear = yBot - yBeamMed;
    out.passageRatio = {
      personClusterPx: px.length, xMed, yTop, yBot, hPerson,
      yBeamMed, hClear,
      pixelRatio: hPerson && hClear ? +(hPerson / hClear).toFixed(3) : null,
      expectedRatio: +(1.68 / 2.5).toFixed(3),
      deviationPct: hPerson && hClear ? +(((hPerson / hClear) / (1.68 / 2.5) - 1) * 100).toFixed(1) : null,
      note: '透视/深度差容差 ±15% 内判读通过',
    };
  }
}

// ── ④ 螺栓帧金属灰小体检测（梁侧 0.4–0.7 中亮度灰族小连通域）──
{
  const img = decodePng(readFileSync(`${FRAMES}/probe-bolt-node-a.png`));
  const W = img.width, H = img.height;
  const cell = 2, X0 = 300, X1 = W - 300, Y0 = 100, Y1 = H - 100;
  const gw = Math.floor((X1 - X0) / cell), gh = Math.floor((Y1 - Y0) / cell);
  const grid = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    const [r, g, b] = img.get(X0 + gx * cell, Y0 + gy * cell);
    // 金属灰族：三通道接近（|r-g|<18 && |g-b|<18）且中亮度 90–200、非天非地
    grid[gy * gw + gx] = Math.abs(r - g) < 18 && Math.abs(g - b) < 18 && r > 90 && r < 200 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh); const blobs = [];
  for (let i = 0; i < grid.length; i++) {
    if (!grid[i] || seen[i]) continue;
    const stack = [i]; seen[i] = 1; let n = 0, x0 = gw, x1 = 0, y0 = gh, y1 = 0;
    while (stack.length) {
      const j = stack.pop(); const jx = j % gw, jy = (j / gw) | 0; n++;
      x0 = Math.min(x0, jx); x1 = Math.max(x1, jx); y0 = Math.min(y0, jy); y1 = Math.max(y1, jy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const kx = jx + dx, ky = jy + dy;
        if (kx < 0 || kx >= gw || ky < 0 || ky >= gh) continue;
        const k = ky * gw + kx;
        if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
      }
    }
    const w = (x1 - x0 + 1) * cell, h = (y1 - y0 + 1) * cell;
    if (w < 6 || w > 60 || h < 6 || h > 60) continue; // 螺栓头量级 10–30px
    const ar = w / h;
    if (ar < 0.5 || ar > 2.0) continue;
    blobs.push({ cx: X0 + (x0 + x1 + 1) / 2 * cell, cy: Y0 + (y0 + y1 + 1) / 2 * cell, w, h, area: n * cell * cell });
  }
  out.boltBlobs = { scanRegion: [X0, Y0, X1, Y1], blobCount: blobs.length, blobs: blobs.slice(0, 8) };
}

writeFileSync('docs/acceptance/t028/028.1/tools/pixel-quantify.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
