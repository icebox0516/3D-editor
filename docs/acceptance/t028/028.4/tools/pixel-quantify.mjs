// T028.4 Step 3b 批 5：像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 基线三统计（lum/greyPct/greyMean）+ 批内复拍逐位差 + 跨会话（vs _step2/pavilion-mid.png
//    同参数 az35/el10/d9+freezeTime25）逐位差——UI 掩码分离（顶栏 y<130/底栏 y>1000/
//    侧板/小地图——028.3 口径视口区零差）
// ② 未知卡回退像素承证（contract-single-default vs -unknown-card 同机位帧）
// ③ 瓦面窗数值色网格自定位 + 均色 vs swatch #667079
// ④ 屋面凹曲轮廓（4 帧上缘轮廓左右半弦残差——dev>0 中段在弦下方 = 凹〔檐缓顶陡〕）
// ⑤ 翼角起翘檐口线（低仰角帧暗带下缘 = 檐口：角端 vs 中段高差 + 左右对称性）
// ⑥ 坐凳带近距承证（identity-near-az35 行剖面）
// 亮度锚（本帧实测）：天空 lum≈169–174 / 瓦面≈138 灰蓝[128,139,154] / 柱隙亮带≈193 → th=155。
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.4';
const load = (p) => decodePng(readFileSync(p));
const lum = (f, x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const rgb = (f, x, y) => f.get(x, y);
const UI = (x, y) => y < 130 || y > 1000 || x < 310 || x > 1640 || (x > 1340 && y > 820);
const out = {};

const stats = (f) => {
  let sum = 0, grey = 0, r0 = 0, g0 = 0, b0 = 0, n = 0;
  for (let y = 0; y < f.height; y += 2) for (let x = 0; x < f.width; x += 2) {
    const [r, g, b] = rgb(f, x, y);
    sum += 0.2126 * r + 0.7152 * g + 0.0722 * b; n++;
    if (Math.abs(r - g) < 12 && Math.abs(g - b) < 14 && Math.abs(r - b) < 20) { grey++; r0 += r; g0 += g; b0 += b; }
  }
  return { lum: +(sum / n).toFixed(3), greyPct: +(100 * grey / n).toFixed(3), greyMean: [+(r0 / grey).toFixed(1), +(g0 / grey).toFixed(1), +(b0 / grey).toFixed(1)], sampled: n };
};

const frameDiff = (a, b) => {
  if (a.width !== b.width || a.height !== b.height) return { sizeMismatch: true };
  let diff = 0, diffViewport = 0;
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const pa = a.get(x, y), pb = b.get(x, y);
    if (pa[0] !== pb[0] || pa[1] !== pb[1] || pa[2] !== pb[2]) { diff++; if (!UI(x, y)) diffViewport++; }
  }
  return { diffPixels: diff, diffViewport, total: a.width * a.height };
};

// ── ①② 基线统计与逐位差 ──
const bl = load(`${D}/frames/baseline.png`);
const rt = load(`${D}/frames/baseline-retake.png`);
const mid2 = load(`${D}/_step2/frames/pavilion-mid.png`);
out.baselineStats = { baseline: stats(bl), retake: stats(rt), step2mid: stats(mid2) };
out.retakeDiff = frameDiff(bl, rt);
out.crossSessionDiff = frameDiff(bl, mid2);
const sd = load(`${D}/frames/contract-single-default.png`);
const su = load(`${D}/frames/contract-single-unknown-card.png`);
out.unknownCardDiff = frameDiff(sd, su);

// ── 瓦面色网格定位（isTile：#667079 光照灰蓝域）──
const isTile = (r, g, b) => r >= 70 && r <= 150 && g >= 85 && g <= 160 && b >= 105 && b <= 175 && (b - r) >= 12 && (b - r) <= 70 && Math.abs(g - (r + b) / 2) <= 20;
const locateTile = (f) => {
  const boxes = [];
  for (let by = 130; by + 40 <= 1000; by += 20) for (let bx = 310; bx + 40 <= 1640; bx += 20) {
    let hit = 0;
    for (let y = by; y < by + 40; y += 2) for (let x = bx; x < bx + 40; x += 2) { const [r, g, b] = rgb(f, x, y); if (isTile(r, g, b)) hit++; }
    if (hit / 400 > 0.5) boxes.push({ bx, by });
  }
  if (!boxes.length) return null;
  let x0 = 9999, y0 = 9999, x1 = 0, y1 = 0;
  for (const b of boxes) { x0 = Math.min(x0, b.bx); y0 = Math.min(y0, b.by); x1 = Math.max(x1, b.bx + 40); y1 = Math.max(y1, b.by + 40); }
  return { x0, y0, x1, y1, blocks: boxes.length };
};

// ── ③ baseline 瓦面窗均色 ──
{
  const loc = locateTile(bl);
  if (loc) {
    let r0 = 0, g0 = 0, b0 = 0, n = 0, tileN = 0, tr = 0, tg = 0, tb = 0;
    for (let y = loc.y0; y < loc.y1; y++) for (let x = loc.x0; x < loc.x1; x++) {
      const [r, g, b] = rgb(bl, x, y);
      r0 += r; g0 += g; b0 += b; n++;
      if (isTile(r, g, b)) { tileN++; tr += r; tg += g; tb += b; }
    }
    out.roofTileWindow = { bbox: [loc.x0, loc.y0, loc.x1, loc.y1], blocks: loc.blocks, n, tileFrac: +(tileN / n).toFixed(3), mean: [+(r0 / n).toFixed(1), +(g0 / n).toFixed(1), +(b0 / n).toFixed(1)], tileMean: [+(tr / tileN).toFixed(1), +(tg / tileN).toFixed(1), +(tb / tileN).toFixed(1)], swatchRef: [102, 112, 121] };
  } else out.roofTileWindow = { error: 'tile-not-located' };
}

// ── ④⑤ 轮廓与檐口 ──
const chord = (arr) => {
  const n = arr.length;
  const yA = arr[0].y, yB = arr[n - 1].y;
  const res = arr.map((p, i) => { const t = i / (n - 1); return { t: +t.toFixed(3), dev: +(p.y - (yA + (yB - yA) * t)).toFixed(2) }; });
  const mid = res.filter((r) => r.t > 0.3 && r.t < 0.7);
  const ends = res.filter((r) => r.t < 0.12 || r.t > 0.88);
  const mean = (a) => +(a.reduce((s, r) => s + r.dev, 0) / a.length).toFixed(2);
  return { n, midDevMean: mean(mid), endsDevMean: mean(ends), midAllPositive: mid.every((r) => r.dev > 0), midMaxDev: +Math.max(...mid.map((r) => r.dev)).toFixed(1) };
};
out.roofCurve = {};
out.eaveLine = {};
for (const [k, file] of Object.entries({
  baseline: `${D}/frames/baseline.png`,
  backlit: `${D}/frames/identity-az215-backlit.png`,
  az90low: `${D}/frames/roof-silhouette-az90-low.png`,
  az0low: `${D}/frames/roof-silhouette-az0-low.png`,
})) {
  const f = load(file);
  const loc = locateTile(f);
  if (!loc) { out.roofCurve[k] = { error: 'tile-not-located' }; continue; }
  const xL = Math.max(310, loc.x0 - 30), xR = Math.min(1640, loc.x1 + 30);
  const yScan0 = 155;
  const pts = [];
  for (let x = xL; x <= xR; x += 2) {
    let run = 0, yEdge = -1;
    for (let y = yScan0; y < loc.y1 + 120; y++) {
      if (lum(f, x, y) < 155) { run++; if (run >= 6) { yEdge = y - 5; break; } } else run = 0;
    }
    if (yEdge > yScan0 + 2) pts.push({ x, y: yEdge }); // 过滤起点即暗列（扫描窗截断）
  }
  const smooth = pts.length ? pts.map((p, i) => {
    const w = pts.slice(Math.max(0, i - 2), i + 3);
    return { x: p.x, y: w.reduce((s, q) => s + q.y, 0) / w.length };
  }) : [];
  if (!smooth.length) { out.roofCurve[k] = { tileBBox: [loc.x0, loc.y0, loc.x1, loc.y1], nPts: 0, note: 'no-contour-points' }; continue; }
  let topIdx = 0;
  smooth.forEach((p, i) => { if (p.y < smooth[topIdx].y) topIdx = i; });
  const left = smooth.slice(0, topIdx + 1);
  const right = smooth.slice(topIdx);
  out.roofCurve[k] = {
    tileBBox: [loc.x0, loc.y0, loc.x1, loc.y1], nPts: pts.length,
    apex: [smooth[topIdx].x, +smooth[topIdx].y.toFixed(1)], apexIdxRatio: +(topIdx / Math.max(1, smooth.length - 1)).toFixed(2),
    leftChord: left.length > 30 ? chord(left) : 'insufficient',
    rightChord: right.length > 30 ? chord(right) : 'insufficient',
  };
  if (k === 'az90low' || k === 'az0low') {
    const eave = [];
    const yEave0 = Math.max(200, loc.y0 - 100); // 自适应起点：避开顶部 UI 暗线（155 固定起点会截获 UI 带破坏檐口检测）
    for (let x = xL; x <= xR; x += 2) {
      let darkStart = -1, run = 0, runL = 0, yBot = -1;
      for (let y = yEave0; y < 1040; y++) {
        if (lum(f, x, y) < 155) { run++; runL = 0; if (run >= 6 && darkStart < 0) darkStart = y - 5; }
        else { if (darkStart >= 0) { runL++; if (runL >= 8) { yBot = y - runL + 1; break; } } run = 0; }
      }
      if (yBot > 0) eave.push({ x, yBot });
    }
    if (eave.length > 40) {
      const n = eave.length, span = eave[n - 1].x - eave[0].x, x0 = eave[0].x;
      const mean = (a) => +(a.reduce((s, p) => s + p.yBot, 0) / a.length).toFixed(1);
      const mid = eave.filter((p) => p.x > x0 + 0.38 * span && p.x < x0 + 0.62 * span);
      const cL = eave.filter((p) => p.x < x0 + 0.10 * span);
      const cR = eave.filter((p) => p.x > x0 + 0.90 * span);
      out.eaveLine[k] = { n, midMeanY: mean(mid), liftPixL: cL.length ? +(mean(mid) - mean(cL)).toFixed(1) : null, liftPixR: cR.length ? +(mean(mid) - mean(cR)).toFixed(1) : null, cornerNL: cL.length, cornerNR: cR.length, spanPx: span };
    } else out.eaveLine[k] = { n: eave.length, note: 'insufficient' };
  }
}

// ── ⑥ 坐凳带近距承证（identity-near-az35 中央柱列带行剖面：0.45 坐凳 + 0.23 凳下枋 = 低带双层暗带）──
{
  const f = load(`${D}/frames/identity-near-az35.png`);
  const prof = [];
  for (let y = 380; y < 760; y += 4) {
    let s = 0, n = 0;
    for (let x = 860; x < 1060; x += 4) { s += lum(f, x, y); n++; }
    prof.push({ y, lum: +(s / n).toFixed(1) });
  }
  out.benchProfile = prof;
}

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  retakeDiff: out.retakeDiff, crossSessionDiff: out.crossSessionDiff, unknownCardDiff: out.unknownCardDiff,
  roofTile: out.roofTileWindow.mean ?? out.roofTileWindow,
  roofCurve: Object.fromEntries(Object.entries(out.roofCurve).map(([k, v]) => [k, {
    n: v.nPts, apexRatio: v.apexIdxRatio,
    L: v.leftChord ? (typeof v.leftChord === 'string' ? v.leftChord : { mid: v.leftChord.midDevMean, pos: v.leftChord.midAllPositive }) : null,
    R: v.rightChord ? (typeof v.rightChord === 'string' ? v.rightChord : { mid: v.rightChord.midDevMean, pos: v.rightChord.midAllPositive }) : null,
  }])),
  eaveLine: out.eaveLine,
}, null, 2));
