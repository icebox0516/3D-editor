// T028.5 Step 3b 批 5：像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 基线三统计（lum/greyPct/greyMean）+ 批内复拍逐位差 + 跨会话（vs _step2/
//    corridor-mid.png 同参数 az35/el10/d18+freezeTime25）逐位差——UI 掩码分离
//    （顶栏 y<130/底栏 y>1000/侧板/小地图——028.3/028.4 口径视口区零差）
// ② 未知卡回退像素承证（contract-single-default vs -unknown-card 同机位帧）
// ③ 色卡差分（baseline default vs _step2/corridor-carbonized.png 同参数）：差分像素
//    bbox + 差分均色方向（碳化更深：dR<0/dG<0/dB<0 同向——木变栓不变色卡链）
// ④ 柱列可数（az90-side 近排柱暗带计数 + 间距均匀性——多开间连续身份面像素承证；
//    VLM 通道 400 帧的像素替代位）
// ⑤ 格栅漏光地影条带（ground-shadow-az35 地面影区行剖面暗带计数 + 间距 std——
//    028.1 第一身份面判据沿承）
// ⑥ 人-凳高度剖面（scale-in-near-az100：坐凳带低带 vs 人——近场坐憩语境）
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.5';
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
  const xs = [], ys = [];
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const pa = a.get(x, y), pb = b.get(x, y);
    if (pa[0] !== pb[0] || pa[1] !== pb[1] || pa[2] !== pb[2]) { diff++; if (!UI(x, y)) { diffViewport++; xs.push(x); ys.push(y); } }
  }
  let bbox = null, meanDelta = null;
  if (xs.length) {
    bbox = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    let dr = 0, dg = 0, db = 0;
    for (let i = 0; i < xs.length; i++) {
      const pa = a.get(xs[i], ys[i]), pb = b.get(xs[i], ys[i]);
      dr += pb[0] - pa[0]; dg += pb[1] - pa[1]; db += pb[2] - pa[2];
    }
    meanDelta = [+(dr / xs.length).toFixed(1), +(dg / xs.length).toFixed(1), +(db / xs.length).toFixed(1)];
  }
  return { diffPixels: diff, diffViewport, total: a.width * a.height, bboxViewport: bbox, meanDeltaViewport: meanDelta };
};

// ── ①② 基线统计与逐位差 ──
const bl = load(`${D}/frames/baseline.png`);
const rt = load(`${D}/frames/baseline-retake.png`);
const mid2 = load(`${D}/_step2/frames/corridor-mid.png`);
out.baselineStats = { baseline: stats(bl), retake: stats(rt), step2mid: stats(mid2) };
out.retakeDiff = frameDiff(bl, rt);
out.crossSessionDiff = frameDiff(bl, mid2);
const sd = load(`${D}/frames/contract-single-default.png`);
const su = load(`${D}/frames/contract-single-unknown-card.png`);
out.unknownCardDiff = frameDiff(sd, su);

// ── ③ 色卡差分（default vs carbonized 同参数帧）──
const cz = load(`${D}/_step2/frames/corridor-carbonized.png`);
out.cardDiff = frameDiff(bl, cz);

// ── ④ 柱列可数（az90-side 近排柱——多开间连续身份面像素承证；检测窗经
//    /tmp 诊断定标：柱中段 y475-550 深谷带 + 第 5 柱 y850 柱脚暗带）──
{
  const f = load(`${D}/frames/identity-az90-side.png`);
  const valleyScan = (y0, xLo, xHi, threshold) => {
    const prof = [];
    for (let x = xLo; x <= xHi; x += 2) {
      let s = 0, c = 0;
      for (let y = y0; y < y0 + 20; y += 5) { s += lum(f, x, y); c++; }
      prof.push({ x, v: s / c });
    }
    const mean = prof.reduce((s, p) => s + p.v, 0) / prof.length;
    const valleys = [];
    let i = 0;
    while (i < prof.length) {
      if (prof[i].v < mean - threshold) {
        let j = i, minIdx = i;
        while (j < prof.length && prof[j].v < mean - threshold) { if (prof[j].v < prof[minIdx].v) minIdx = j; j++; }
        valleys.push({ x: prof[minIdx].x, v: +prof[minIdx].v.toFixed(1), w: (j - i) * 2 });
        i = j;
      } else i++;
    }
    return { mean: +mean.toFixed(1), valleys };
  };
  const rows = {};
  for (const y0 of [475, 500, 525, 550]) rows[`y${y0}`] = valleyScan(y0, 700, 1580, 40);
  // 主柱位聚类（跨行一致的深谷 w>=4）：柱 = 各行 valley 中 x 相近（±12）者
  const colXs = [];
  for (const r of Object.values(rows)) for (const v of r.valleys) {
    if (v.w < 4) continue;
    if (!colXs.some((c) => Math.abs(c.x - v.x) < 12)) colXs.push({ x: v.x });
  }
  colXs.sort((a, b) => a.x - b.x);
  // 相邻等距校验
  const xs = colXs.map((c) => c.x);
  const gaps = [];
  for (let i = 1; i < xs.length; i++) gaps.push(xs[i] - xs[i - 1]);
  const near = gaps.filter((g) => g > 80 && g < 220);
  const gm = near.length ? near.reduce((a, b) => a + b, 0) / near.length : 0;
  const gs = near.length ? Math.sqrt(near.reduce((s, g) => s + (g - gm) ** 2, 0) / near.length) : 0;
  // 第 5 柱（柱脚暗带 y850——右端柱脚近地面暗块）
  const foot = valleyScan(845, 1300, 1580, 30);
  out.az90ColumnScan = {
    rows: Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, { mean: r.mean, valleys: r.valleys.map((v) => `${v.x}(${v.v},w${v.w})`) }])),
    mergedColumnXs: xs, nearGaps: near, gapMean: +gm.toFixed(1), gapStd: +gs.toFixed(2),
    footScanY845: foot.valleys.map((v) => `${v.x}(${v.v},w${v.w})`),
    note: '近排主柱 y475-550 深谷（lum~90-100 vs 带均值~200）+ 第 5 柱柱脚暗带 y845——设计每排 5 柱 @4.0m',
  };
}

// ── ⑤ 格栅等距节奏（topview-az90 俯视帧格栅带 X 向剖面等距暗谷——诊断定标窗
//    y470-530；绝对周期受俯视混合面〔格栅+地面投影〕影响不承重，等距性承证）──
{
  const f = load(`${D}/frames/topview-az90.png`);
  const stripeScan = (y0) => {
    const prof = [];
    for (let x = 660; x <= 1620; x += 1) {
      let s = 0, c = 0;
      for (let y = y0; y < y0 + 8; y += 2) { s += lum(f, x, y); c++; }
      prof.push({ x, v: s / c });
    }
    const w = 12;
    const valleys = [];
    for (let i = w; i < prof.length - w; i++) {
      let ls = 0, rs = 0;
      for (let k = 1; k <= w; k++) { ls += prof[i - k].v; rs += prof[i + k].v; }
      const nb = (ls + rs) / (2 * w);
      if (prof[i].v < nb - 25 && prof[i].v <= prof[i - 1].v && prof[i].v <= prof[i + 1].v) {
        if (!valleys.length || prof[i].x - valleys[valleys.length - 1] > 5) valleys.push(prof[i].x);
      }
    }
    return valleys;
  };
  const rows = {};
  for (const y0 of [470, 500, 530]) {
    const vs = stripeScan(y0);
    const gaps = [];
    for (let i = 1; i < vs.length; i++) { const g = vs[i] - vs[i - 1]; if (g > 8 && g < 40) gaps.push(g); }
    const gm = gaps.length ? gaps.reduce((a, b) => a + b, 0) / gaps.length : 0;
    const gs = gaps.length ? Math.sqrt(gaps.reduce((s, g) => s + (g - gm) ** 2, 0) / gaps.length) : 0;
    rows[`y${y0}`] = { valleyCount: vs.length, xs: vs, gapCount: gaps.length, gapMean: +gm.toFixed(1), gapStd: +gs.toFixed(2) };
  }
  out.topviewLatticeStripes = { rows, note: '等距暗谷间距 ~15px std<1（俯视混合面周期换算不承重——间距带由 slatSpacing 0.4 ∈ #17 [0.2,0.45] 测试锁承证）' };
}

// ── ⑥ 人-凳高度剖面（scale-in-near-az100：坐凳低带暗带 vs 人像暗带——近场坐憩语境诊断输出）──
{
  const f = load(`${D}/frames/scale-in-near-az100.png`);
  const prof = [];
  for (let y = 300; y < 900; y += 5) {
    let s = 0, n = 0;
    for (let x = 850; x < 1100; x += 4) { s += lum(f, x, y); n++; }
    prof.push({ y, lum: +(s / n).toFixed(1) });
  }
  out.benchPersonProfile = prof;
}

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  baselineStats: out.baselineStats,
  retakeDiff: out.retakeDiff, crossSessionDiff: out.crossSessionDiff,
  unknownCardDiff: out.unknownCardDiff, cardDiff: out.cardDiff,
  az90ColumnScan: { mergedColumnXs: out.az90ColumnScan.mergedColumnXs, nearGaps: out.az90ColumnScan.nearGaps, gapMean: out.az90ColumnScan.gapMean, gapStd: out.az90ColumnScan.gapStd, footScanY845: out.az90ColumnScan.footScanY845 },
  topviewLatticeStripes: Object.fromEntries(Object.entries(out.topviewLatticeStripes.rows).map(([k, v]) => [k, { n: v.valleyCount, gapMean: v.gapMean, gapStd: v.gapStd }])),
}, null, 2));
