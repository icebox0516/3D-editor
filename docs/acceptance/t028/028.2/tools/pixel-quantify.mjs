// T028.2 Step 3b 本地像素量化（spine §4「结论以本地像素量化为准」）：
//   ① 窗棂数仲裁：identity-az90-long.png 长面玻璃带竖暗条扫描（几何预期：长面 1 棂 2 格——
//      VLM 读 2 棂 3 格待仲裁；faceInnerL 1.8 / mullionMaxSpacing 1.1 → ceil=2 格 1 棂）
//   ② 色卡双段判别：cards-pair-az90.png 左（default 银白）右（police）——右亭下段蓝族像素均值
//      vs 左亭下段银白族；右亭上段白 vs 下段蓝（上白下蓝双段量化）
//   ③ 板变框玻不变：card-default.png vs card-police.png 同机位逐像素差分——变化像素（板面）
//      /不变化像素（框/玻/底架/背景）分布 + 变化像素均色与 swatch 差值同向验证
//   ④ UI 帧 L/R 色序仲裁：ui-place-two-cards.png 蓝族像素左右半分布（VLM 已判左蓝右银——像素复核）
//   ⑤ 有人值守亭内人簇：duty-inside-az90.png 深藏青人像簇在亭体 bbox 内存在（duty-inside-az35 VLM 仲裁帧）
//   ⑥ 三段高度带比：identity-az90-long.png 亭体 bbox 行扫描——墙裙带/玻璃带/上楣檐顶带行占比
//      （设计：0.95+0.09 底 : 1.05 : 0.55+0.25 = 1.04 : 1.05 : 0.80 ≈ 36% : 37.5% : 28.6%）
//   ⑦ 基线跨会话可复现：baseline.png vs _step2/frames/booth-default-mid.png（同参数独立会话）
//      ——全帧亮度均值/银白族占比/均色对比
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const STEP2 = 'docs/acceptance/t028/028.2/_step2/frames';
const out = {};

const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;

// 视口区（排除 UI：工具栏 y<130 / 右侧面板 x>1640 / 左侧面板 x<310 / 底栏 y>1005）
const VX0 = 310, VX1 = 1640, VY0 = 130, VY1 = 1005;

// ── ① 窗棂数仲裁（长面玻璃带行扫描：暗竖条 = 棂/角柱）──
{
  const img = decodePng(readFileSync(`${FRAMES}/identity-az90-long.png`));
  const W = img.width, H = img.height;
  // 亭体 bbox：银白/白族亮像素（围护板）+ 深色底架，在视口内找「亮带聚集区」：
  // 用行亮度剖面（每行亮像素占比）定位亭体行带，再在其玻璃带行（墙裙带之上）扫竖暗条
  const rowBright = [];
  for (let y = VY0; y < VY1; y++) {
    let n = 0;
    for (let x = VX0; x < VX1; x += 2) {
      const [r, g, b] = img.get(x, y);
      if (lum(r, g, b) > 150) n++;
    }
    rowBright.push({ y, n });
  }
  // 亭体行带 = 亮像素占比高且连续的区段（天空也亮——取中轴区列 700–1200 减天空干扰：
  // 亭体大致居中；天空在上部且更亮更蓝。改用「非天空亮像素」：b>r+20 视为天空）
  const rowNonSky = [];
  for (let y = VY0; y < VY1; y++) {
    let n = 0;
    for (let x = 700; x < 1250; x += 2) {
      const [r, g, b] = img.get(x, y);
      if (lum(r, g, b) > 150 && !(b > r + 20 && b > 160)) n++;
    }
    rowNonSky.push({ y, n });
  }
  const maxN = Math.max(...rowNonSky.map((r) => r.n));
  const ys = rowNonSky.filter((r) => r.n > maxN * 0.45).map((r) => r.y);
  const yTop = Math.min(...ys), yBot = Math.max(...ys);
  const hBooth = yBot - yTop;
  // 设计三段行占比（墙裙含底架 1.04 / 玻璃 1.05 / 上楣+檐 0.80 / 总 2.89 ≈ 高 2.8+檐线）
  const ySill = yTop + Math.round(hBooth * (1.04 / 2.89));
  const yBandTop = yTop + Math.round(hBooth * ((1.04 + 1.05) / 2.89));
  // 玻璃带中線行扫竖暗条（棂/柱 = 暗竖条）
  const scanRow = Math.round((ySill + yBandTop) / 2);
  const runs = [];
  let prev = -1, runStart = 0;
  for (let x = 500; x < 1450; x += 1) {
    const [r, g, b] = img.get(x, scanRow);
    const bin = lum(r, g, b) < 110 ? 1 : 0; // 暗条（棂/柱/玻璃暗腔内的框）
    if (prev >= 0 && bin !== prev) { runs.push({ bin: prev, w: x - runStart }); runStart = x; }
    prev = bin;
  }
  if (prev >= 0) runs.push({ bin: prev, w: 1450 - runStart });
  const darkRuns = runs.filter((r) => r.bin === 1 && r.w >= 3);
  const lightRuns = runs.filter((r) => r.bin === 0 && r.w >= 20); // 玻璃亮段（透光/反光）
  out.mullionScan = {
    boothRowBand: [yTop, yBot], hBooth, sillY: ySill, bandTopY: yBandTop, scanRow,
    darkRuns: darkRuns.map((r) => r.w),
    glassLightRuns: lightRuns.map((r) => r.w),
    darkRunCount: darkRuns.length,
    note: '暗条 = 角柱×2 + 窗棂；几何预期长面 1 棂 2 格 → 中部暗条 1 条 + 两侧角柱 2 条',
  };
  // ⑥ 三段行带量化：玻璃带行（sill..bandTop）与上楣行（bandTop..yBot）亮暗对比
  const bandMean = (y0, y1) => {
    let s = 0, n = 0;
    for (let y = y0; y < y1; y += 2) for (let x = 700; x < 1250; x += 4) {
      const [r, g, b] = img.get(x, y); s += lum(r, g, b); n++;
    }
    return n ? +(s / n).toFixed(1) : null;
  };
  out.bandLum = {
    skirtBand: bandMean(yTop, ySill),
    glassBand: bandMean(ySill, yBandTop),
    headerBand: bandMean(yBandTop, yBot),
    note: '空亭暗腔读向：玻璃带应显著暗于墙裙/上楣实面（半透见内腔）',
  };
}

// ── ② 色卡双段判别（cards-pair：左 default / 右 police）──
{
  const img = decodePng(readFileSync(`${FRAMES}/cards-pair-az90.png`));
  const W = img.width, H = img.height;
  const half = Math.floor((VX0 + VX1) / 2);
  // 蓝族（police 裙板 #2b4a75 → b>r 且中暗）与银白族（#c9ced4 高亮近中性）
  const stats = { leftBlue: 0, leftSilver: 0, rightBlue: 0, rightSilver: 0,
    leftBlueC: [0, 0, 0], rightBlueC: [0, 0, 0], leftSilverC: [0, 0, 0], rightSilverC: [0, 0, 0] };
  for (let y = VY0; y < VY1; y += 2) for (let x = VX0; x < VX1; x += 2) {
    const [r, g, b] = img.get(x, y);
    const side = x < half ? 'left' : 'right';
    const isBlue = b > r + 18 && b > 70 && lum(r, g, b) < 150 && b >= g;
    const isSilver = Math.abs(r - g) < 14 && Math.abs(g - b) < 16 && r > 150 && lum(r, g, b) > 140;
    if (isBlue) { stats[side + 'Blue']++; const c = stats[side + 'BlueC']; c[0] += r; c[1] += g; c[2] += b; }
    if (isSilver) { stats[side + 'Silver']++; const c = stats[side + 'SilverC']; c[0] += r; c[1] += g; c[2] += b; }
  }
  const mean = (c, n) => (n ? [Math.round(c[0] / n), Math.round(c[1] / n), Math.round(c[2] / n)] : null);
  out.colorCards = {
    leftBlueN: stats.leftBlue, leftSilverN: stats.leftSilver,
    rightBlueN: stats.rightBlue, rightSilverN: stats.rightSilver,
    leftBlueMean: mean(stats.leftBlueC, stats.leftBlue),
    rightBlueMean: mean(stats.rightBlueC, stats.rightBlue),
    leftSilverMean: mean(stats.leftSilverC, stats.leftSilver),
    rightSilverMean: mean(stats.rightSilverC, stats.rightSilver),
    verdict: stats.rightBlue > stats.leftBlue * 3 && stats.leftSilver + stats.rightSilver > 500
      ? 'right=police(蓝族集中) / left=default(银白) ✓' : 'INCONCLUSIVE',
  };
}

// ── ③ 板变框玻不变（同机位逐像素差分）──
{
  const a = decodePng(readFileSync(`${FRAMES}/card-default.png`));
  const b = decodePng(readFileSync(`${FRAMES}/card-police.png`));
  const W = a.width, H = a.height;
  let changed = 0, unchanged = 0, cx = 0, cy = 0, nCh = 0;
  let chR = 0, chG = 0, chB = 0;
  let x0 = W, x1 = 0, y0 = H, y1 = 0;
  const diffs = [];
  for (let y = VY0; y < VY1; y += 2) for (let x = VX0; x < VX1; x += 2) {
    const [r1, g1, b1] = a.get(x, y), [r2, g2, b2] = b.get(x, y);
    const d = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
    if (d > 45) {
      changed++; chR += r2; chG += g2; chB += b2;
      cx += x; cy += y; nCh++;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    } else unchanged++;
  }
  // bbox 内不变化像素 = 框/玻/底架在亭体范围内恒定的证据
  let unchangedInBox = 0, totalInBox = 0;
  for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) {
    const [r1, g1, b1] = a.get(x, y), [r2, g2, b2] = b.get(x, y);
    const d = Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2);
    totalInBox++;
    if (d <= 45) unchangedInBox++;
  }
  out.panelDiff = {
    changedPx: changed, unchangedPx: unchanged, changedPct: +((changed / (changed + unchanged)) * 100).toFixed(2),
    bbox: [x0, y0, x1, y1],
    changedMeanPolice: nCh ? [Math.round(chR / nCh), Math.round(chG / nCh), Math.round(chB / nCh)] : null,
    unchangedShareInBbox: totalInBox ? +((unchangedInBox / totalInBox) * 100).toFixed(1) : null,
    note: 'bbox 内不变化份额 = 框/玻/底架/背景在亭体范围内恒定；变化均值 ≈ 警务双段混合（下蓝上白）',
  };
}

// ── ④ UI 帧 L/R 色序仲裁 ──
{
  const img = decodePng(readFileSync(`${FRAMES}/ui-place-two-cards.png`));
  const half = Math.floor((VX0 + VX1) / 2);
  let leftBlue = 0, rightBlue = 0;
  for (let y = VY0; y < VY1; y += 2) for (let x = VX0; x < VX1; x += 2) {
    const [r, g, b] = img.get(x, y);
    if (b > r + 18 && b > 70 && lum(r, g, b) < 150 && b >= g) { if (x < half) leftBlue++; else rightBlue++; }
  }
  out.uiLR = { leftBlue, rightBlue, verdict: leftBlue > rightBlue * 3 ? 'left=police / right=default（与放置顺序 A 警务@x900 一致）' : rightBlue > leftBlue * 3 ? 'right=police / left=default' : 'INCONCLUSIVE' };
}

// ── ⑤ 亭内人簇存在性（duty-inside-az90 仲裁帧：深藏青人像簇）──
{
  const img = decodePng(readFileSync(`${FRAMES}/duty-inside-az90.png`));
  let n = 0, sy = 0, sx = 0;
  for (let y = VY0; y < VY1; y += 2) for (let x = VX0; x < VX1; x += 2) {
    const [r, g, b] = img.get(x, y);
    if (r < 90 && g < 110 && b < 150 && b >= r && b - r > 8 && lum(r, g, b) < 90) { n++; sy += y; sx += x; }
  }
  out.personCluster = { clusterPx: n, centroid: n ? [Math.round(sx / n), Math.round(sy / n)] : null,
    verdict: n > 120 ? '人像簇存在（亭内值守人可见——玻璃半透穿窗可视仲裁成立）' : n > 40 ? '弱簇（存在但小）' : 'not-found' };
}

// ── ⑦ 基线跨会话可复现 ──
{
  const stat = (img) => {
    let s = 0, n = 0, silver = 0, sr = 0, sg = 0, sb = 0, sn = 0;
    for (let y = VY0; y < VY1; y += 2) for (let x = VX0; x < VX1; x += 2) {
      const [r, g, b] = img.get(x, y);
      s += lum(r, g, b); n++;
      if (Math.abs(r - g) < 14 && Math.abs(g - b) < 16 && r > 140) { silver++; sr += r; sg += g; sb += b; sn++; }
    }
    return { lum: +(s / n).toFixed(1), silverPct: +((silver / n) * 100).toFixed(2),
      silverMean: sn ? [Math.round(sr / sn), Math.round(sg / sn), Math.round(sb / sn)] : null };
  };
  const A = stat(decodePng(readFileSync(`${FRAMES}/baseline.png`)));
  const B = stat(decodePng(readFileSync(`${STEP2}/booth-default-mid.png`)));
  out.baselineCrossSession = {
    thisSession: A, step2Session: B,
    lumDelta: +(A.lum - B.lum).toFixed(2),
    silverPctDelta: +(A.silverPct - B.silverPct).toFixed(2),
    note: '同参数（az35/el12/d7 + freezeTime25）独立会话/独立 Chrome 实例；统计量逐位/±1 色阶一致 = 确定性构建 + 风相位冻结跨会话成立',
  };
}

writeFileSync('docs/acceptance/t028/028.2/tools/pixel-quantify.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
