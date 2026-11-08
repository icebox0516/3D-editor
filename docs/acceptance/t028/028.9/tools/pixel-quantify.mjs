// T028.9 族门像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 族级基线三统计（八件同场 baseline-family）+ 批内复拍逐位差（确定性）
// ② A1 跨会话通道：baseline-gate-session（门架单件 az35/el10/d14）vs
//    028.8/frames/baseline.png 同参数——右缘天空带差异定位（第七数据点终证）
// ③ Contact Sheet 双问辅助：八件同场帧与 028.8 diff-eight-kinds（八件同场）同口径
//    场景存在性对照（非逐位——布局参数不同，仅统计同源量级参考）
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const D = 'docs/acceptance/t028/028.9';
const D88 = 'docs/acceptance/t028/028.8';
const load = (p) => decodePng(readFileSync(p));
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
  // 差异像素 x 直方图（右缘带定位）
  const xHist = {};
  for (const x of xs) xHist[x] = (xHist[x] || 0) + 1;
  return { diffPixels: diff, diffViewport, total: a.width * a.height, bboxViewport: bbox, meanDeltaViewport: meanDelta, xHistBuckets: Object.entries(xHist).sort((p, q) => q[1] - p[1]).slice(0, 8) };
};

// ① 族级基线（八件同场 az35/el16/d62 focusAll 落距）三统计 + 批内复拍差
const bf = load(`${D}/frames/baseline-family.png`);
const br = load(`${D}/frames/baseline-family-retake.png`);
out.familyBaselineStats = { baseline: stats(bf), retake: stats(br) };
out.retakeDiff = frameDiff(bf, br);

// ② A1 跨会话：门架单件同参数（本会话 Chrome 151 CDP 9368 vs 028.8 会话 9366 同版）
const gs = load(`${D}/frames/baseline-gate-session.png`);
const g88 = load(`${D88}/frames/baseline.png`);
out.gateSessionStats = { current: stats(gs), prior0288: stats(g88) };
out.crossSessionGateDiff = frameDiff(gs, g88);

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  familyBaselineStats: out.familyBaselineStats,
  retakeDiff: { diffPixels: out.retakeDiff.diffPixels, diffViewport: out.retakeDiff.diffViewport, bboxViewport: out.retakeDiff.bboxViewport },
  gateSessionStats: out.gateSessionStats,
  crossSessionGateDiff: { diffPixels: out.crossSessionGateDiff.diffPixels, diffViewport: out.crossSessionGateDiff.diffViewport, bboxViewport: out.crossSessionGateDiff.bboxViewport, xHistBuckets: out.crossSessionGateDiff.xHistBuckets, meanDeltaViewport: out.crossSessionGateDiff.meanDeltaViewport },
}, null, 2));
