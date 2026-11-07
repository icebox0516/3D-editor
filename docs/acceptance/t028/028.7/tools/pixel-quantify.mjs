// T028.7 Step 3b 像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 基线三统计（lum/greyPct/greyMean）+ 批内复拍逐位差 + 跨会话（vs _step2/
//    frames/wall-mid.png 同参数 az35/el10/d7+freezeTime25）逐位差——UI 掩码分离
// ② 未知卡回退像素承证（contract-single-default vs -unknown-card 同机位帧）
// ③ 色卡差分（baseline default vs _step2/wall-grey.png 同参数）：差分像素
//    bbox + 差分均色方向（芝麻灰更暗：ΔR<0 同向——墙变带不变色卡链 D44 #1
//    第七例：0 组墙面随卡变 / 1 组横带跨卡恒定）
// ④ 漏窗几何像素扫描（identity-front-az90 正视帧）：洞口宽/高像素比（设计
//    0.80×0.80 正方形——el8 俯角竖向压缩 ~cos8° 预期 ~1.01，VLM「竖长方形」
//    读向仲裁）+ 直棂暗谷计数（设计 5 条，VLM 读 6/9–11 仲裁）
// ⑤ 白粉墙大面「斜向条纹」VLM 疑点复核（洞区外平坦白墙带行/列去趋势波动——
//    _step2 zoom-probe std=0.00 同型二次承证）
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.7';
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

// ── ①②③ 基线统计与逐位差 ──
const bl = load(`${D}/frames/baseline.png`);
const rt = load(`${D}/frames/baseline-retake.png`);
const mid2 = load(`${D}/_step2/frames/wall-mid.png`);
out.baselineStats = { baseline: stats(bl), retake: stats(rt), step2mid: stats(mid2) };
out.retakeDiff = frameDiff(bl, rt);
out.crossSessionDiff = frameDiff(bl, mid2);
const sd = load(`${D}/frames/contract-single-default.png`);
const su = load(`${D}/frames/contract-single-unknown-card.png`);
out.unknownCardDiff = frameDiff(sd, su);
const gk = load(`${D}/_step2/frames/wall-grey.png`);
out.cardDiff = frameDiff(bl, gk);

// ── ④ 漏窗几何扫描（identity-front-az90：正对墙面 az90/el8/d6）──
{
  const f = load(`${D}/frames/identity-front-az90.png`);
  // 定位：墙身白亮大面（lum 高）在中部；漏窗洞 = 中部「非白亮」带（洞内背景中亮 + 棂条暗谷）。
  // 行扫描 y 300–800 找含「暗谷 + 中亮洞」的行：洞行特征 = 行内存在 lum<160 的连续暗带（棂/洞深）且两侧为 >215 白墙。
  const rows = [];
  for (let y = 300; y <= 800; y += 4) {
    let dark = 0, bestDark = 0;
    for (let x = 500; x <= 1400; x++) {
      if (lum(f, x, y) < 165) { dark++; if (dark > bestDark) bestDark = dark; } else dark = 0;
    }
    rows.push({ y, bestDark });
  }
  // 洞中线行：dark 带最宽且稳定的区域（取 bestDark 最大的行附近中位）
  rows.sort((a, b) => b.bestDark - a.bestDark);
  const holeRow = rows[0].y;
  // 洞左右缘：过 holeRow 扫描——白墙(>210) ↔ 洞内(<205) 转折
  const edgeScan = (y) => {
    const prof = [];
    for (let x = 400; x <= 1500; x++) prof.push({ x, v: lum(f, x, y) });
    let left = null, right = null;
    for (let i = 5; i < prof.length - 5; i++) {
      const before = (prof[i - 4].v + prof[i - 3].v) / 2, after = (prof[i + 3].v + prof[i + 4].v) / 2;
      if (left === null && before > 212 && after < 205) left = prof[i].x;
      if (left !== null && right === null && before < 205 && after > 212) { right = prof[i].x; break; }
    }
    return { left, right };
  };
  const hEdges = edgeScan(holeRow);
  // 洞上下缘：过洞中线 x（左右缘中点）竖直扫描——白墙亮 ↔ 洞内非亮转折（上下框白亮条 ~0.08m 在洞外缘）
  const cx = Math.round((hEdges.left + hEdges.right) / 2);
  const vProf = [];
  for (let y = 200; y <= 900; y++) vProf.push({ y, v: lum(f, cx, y) });
  let top = null, bot = null;
  for (let i = 5; i < vProf.length - 5; i++) {
    const before = (vProf[i - 4].v + vProf[i - 3].v) / 2, after = (vProf[i + 3].v + vProf[i + 4].v) / 2;
    if (top === null && before > 212 && after < 205) top = vProf[i].y;
    if (top !== null && bot === null && before < 205 && after > 212) { bot = vProf[i].y; break; }
  }
  // 直棂暗谷计数：洞内段（left..right）lum < 洞背景均值 − 15 的连续暗带数
  const slats = (y) => {
    const seg = [];
    for (let x = hEdges.left + 2; x < hEdges.right - 2; x++) seg.push(lum(f, x, y));
    const mean = seg.reduce((s, v) => s + v, 0) / seg.length;
    const valleys = [];
    let i = 0;
    while (i < seg.length) {
      if (seg[i] < mean - 15) {
        let j = i, minIdx = i;
        while (j < seg.length && seg[j] < mean - 15) { if (seg[j] < seg[minIdx]) minIdx = j; j++; }
        valleys.push({ x: hEdges.left + 2 + minIdx, v: +seg[minIdx].toFixed(1), w: j - i });
        i = j;
      } else i++;
    }
    return { mean: +mean.toFixed(1), valleys };
  };
  out.windowScan = {
    holeRow,
    holeLeftX: hEdges.left, holeRightX: hEdges.right,
    holeWidthPx: hEdges.right != null && hEdges.left != null ? hEdges.right - hEdges.left : null,
    holeCenterX: cx, holeTopY: top, holeBottomY: bot,
    holeHeightPx: top != null && bot != null ? bot - top : null,
    ratioWH: top != null && bot != null && hEdges.left != null && hEdges.right != null
      ? +((hEdges.right - hEdges.left) / (bot - top)).toFixed(3) : null,
    account: '设计 windowSize 0.80 见方（正方形）——el8 俯角竖向压缩 ≈cos8° 预期宽/高 ≈1.01；直棂 5 条均布（0.80/5=0.16 中距）',
  };
  const slatRows = {};
  for (const dy of [-30, 0, 30]) {
    const y = holeRow + dy;
    if (y > 0 && y < f.height) slatRows[`y${y}`] = slats(y);
  }
  out.slatScan = {
    rows: Object.fromEntries(Object.entries(slatRows).map(([k, r]) => [k, { mean: r.mean, valleys: r.valleys.map((v) => `x${v.x}(v${v.v},w${v.w})`) }])),
    note: '洞内直棂暗谷计数（设计 5 条棂；VLM 目测 6/9–11 读向仲裁——028.6 O-1 目测不可靠同型）',
  };

  // ── ⑤ 白粉墙「斜纹」复核：洞区外平坦白墙带（左白墙带 holeLeft−250..holeLeft−40）
  //    行去趋势波动：减线性拟合后残差 std 与过零次数（周期条纹 → 多次过零 + 高 std）──
  const bandY0 = holeRow - 120, bandY1 = holeRow + 120;
  const flatScan = [];
  for (let y = bandY0; y <= bandY1; y += 30) {
    const x0 = Math.max(hEdges.left - 260, 350), x1 = Math.max(hEdges.left - 50, x0 + 60);
    const xs2 = [], vs = [];
    for (let x = x0; x <= x1; x++) { xs2.push(x); vs.push(lum(f, x, y)); }
    const n = xs2.length;
    const mx = xs2.reduce((s, v) => s + v, 0) / n, mv = vs.reduce((s, v) => s + v, 0) / n;
    let sxy = 0, sxx = 0;
    for (let i = 0; i < n; i++) { sxy += (xs2[i] - mx) * (vs[i] - mv); sxx += (xs2[i] - mx) ** 2; }
    const slope = sxy / sxx, icept = mv - slope * mx;
    const resid = vs.map((v, i) => v - (slope * xs2[i] + icept));
    const rm = resid.reduce((s, v) => s + v, 0) / n;
    const std = Math.sqrt(resid.reduce((s, v) => s + (v - rm) ** 2, 0) / n);
    let cross = 0;
    for (let i = 1; i < n; i++) if ((resid[i - 1] < 0) !== (resid[i] < 0)) cross++;
    flatScan.push({ y, x0, x1, detrendStd: +std.toFixed(2), crossings: cross, rangeLum: [Math.min(...vs).toFixed(0), Math.max(...vs).toFixed(0)] });
  }
  out.flatBandScan = {
    rows: flatScan,
    note: '洞外平坦白墙带行去趋势残差（_step2 zoom-probe std=0.00 同型二次承证——周期条纹应表现为 crossings 高 + std 高；照明平滑渐变 = 低 crossings）',
  };
}

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  baselineStats: out.baselineStats,
  retakeDiff: out.retakeDiff,
  crossSessionDiff: { diffPixels: out.crossSessionDiff.diffPixels, diffViewport: out.crossSessionDiff.diffViewport, bboxViewport: out.crossSessionDiff.bboxViewport },
  unknownCardDiff: { diffViewport: out.unknownCardDiff.diffViewport },
  cardDiff: { diffPixels: out.cardDiff.diffPixels, diffViewport: out.cardDiff.diffViewport, bboxViewport: out.cardDiff.bboxViewport, meanDeltaViewport: out.cardDiff.meanDeltaViewport },
  windowScan: out.windowScan,
  slatScan: out.slatScan,
  flatBandScan: out.flatBandScan,
}, null, 2));
