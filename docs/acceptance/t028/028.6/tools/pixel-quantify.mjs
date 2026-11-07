// T028.6 Step 3b 批 5：像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 基线三统计（lum/greyPct/greyMean）+ 批内复拍逐位差 + 跨会话（vs _step2/
//    bridge-mid.png 同参数 az35/el10/d14+freezeTime25）逐位差——UI 掩码分离
//    （顶栏 y<130/底栏 y>1000/侧板/小地图——028.3–028.5 口径视口区零差）
// ② 未知卡回退像素承证（contract-single-default vs -unknown-card 同机位帧）
// ③ 色卡差分（baseline default vs _step2/bridge-marble.png 同参数）：差分像素
//    bbox + 差分均色方向（汉白玉更亮：dR>0/dG>0/dB>0 同向——全石两组同变整桥
//    换石材色卡链，D44 #1 单一材质资产退化态）
// ④ 拱洞轮廓扫描（identity-az90-side 拱洞区：起拱线间洞底宽 + 拱腹顶洞高 →
//    矢跨比像素读数 vs 构造账目 8.0/2.2 = 3.64——拱曲线读向像素承证）
// ⑤ 望柱节奏（identity-az90-side 近侧栏杆带柱头暗谷计数——柱位沿桥面线均布）
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.6';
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
const mid2 = load(`${D}/_step2/frames/bridge-mid.png`);
out.baselineStats = { baseline: stats(bl), retake: stats(rt), step2mid: stats(mid2) };
out.retakeDiff = frameDiff(bl, rt);
out.crossSessionDiff = frameDiff(bl, mid2);
const sd = load(`${D}/frames/contract-single-default.png`);
const su = load(`${D}/frames/contract-single-unknown-card.png`);
out.unknownCardDiff = frameDiff(sd, su);

// ── ③ 色卡差分（default vs marble 同参数帧——整桥换石材）──
const mb = load(`${D}/_step2/frames/bridge-marble.png`);
out.cardDiff = frameDiff(bl, mb);

// ── ④ 拱洞轮廓扫描（az90-side：拱洞 = 桥身中部低亮度洞区——天空/背景亮带。
//    垂直剖面 x = 洞中线附近：找洞区上下边界（亮-暗-亮过渡）；
//    水平剖面 y = 起拱线上方近处：找洞区左右边界 → 洞宽 px。矢跨比 = 宽/高 px 比）──
{
  const f = load(`${D}/frames/identity-az90-side.png`);
  // 桥在画面中部：先粗扫一行找桥体范围（石色非天空非地面）。行 y 取桥中段
  // 探测：从 y300–700 每 20 行采一行，lum 剖面找「亮洞带」（洞区 = 背景天/地亮色）
  const isBright = (v) => v > 150;
  // 水平剖面集合：找洞区（连续亮带且两侧为石色）最宽的行 → 洞中线的 y
  const rows = [];
  for (let y = 300; y <= 700; y += 10) {
    let run = 0, best = 0, bestEnd = 0;
    for (let x = 400; x <= 1500; x++) {
      if (isBright(lum(f, x, y))) { run++; if (run > best) { best = run; bestEnd = x; } }
      else run = 0;
    }
    rows.push({ y, brightRun: best, xStart: bestEnd - best + 1, xEnd: bestEnd });
  }
  // 洞高：过洞中线 x（取最宽行的中点）做垂直剖面，数连续亮段（洞上下石体边界）
  const widest = rows.reduce((a, b) => (b.brightRun > a.brightRun ? b : a), rows[0]);
  const cx = Math.round((widest.xStart + widest.xEnd) / 2);
  const vProf = [];
  for (let y = 200; y <= 900; y++) vProf.push({ y, v: lum(f, cx, y) });
  // 找包含 widest.y 的连续亮段（洞）边界
  let top = null, bot = null;
  let i = vProf.findIndex((p) => p.y === widest.y);
  for (let j = i; j >= 0; j--) if (!isBright(vProf[j].v)) { top = vProf[j + 1]?.y ?? null; break; }
  for (let j = i; j < vProf.length; j++) if (!isBright(vProf[j].v)) { bot = vProf[j - 1]?.y ?? null; break; }
  out.archScan = {
    widestRow: widest,
    holeCenterX: cx,
    holeTopY: top, holeBottomY: bot,
    holeWidthPx: widest.brightRun,
    holeHeightPx: top != null && bot != null ? bot - top + 1 : null,
    ratioWH: top != null && bot != null ? +(widest.brightRun / (bot - top + 1)).toFixed(2) : null,
    accountRatio: '构造账目 span/rise = 8.0/2.2 = 3.64（矢跨比 1/3.64 ∈ #8 陡拱带 1/2–1/4 主消费带）',
  };
}

// ── ⑤ 望柱节奏（az90-side 近侧栏杆带柱头暗谷——柱头帽/柱身与栏板明暗差）──
{
  const f = load(`${D}/frames/identity-az90-side.png`);
  const bandScan = (y0, xLo, xHi) => {
    const prof = [];
    for (let x = xLo; x <= xHi; x += 2) {
      let s = 0, c = 0;
      for (let y = y0; y < y0 + 16; y += 4) { s += lum(f, x, y); c++; }
      prof.push({ x, v: s / c });
    }
    const mean = prof.reduce((s, p) => s + p.v, 0) / prof.length;
    const valleys = [];
    let i = 0;
    while (i < prof.length) {
      if (prof[i].v < mean - 18) {
        let j = i, minIdx = i;
        while (j < prof.length && prof[j].v < mean - 18) { if (prof[j].v < prof[minIdx].v) minIdx = j; j++; }
        valleys.push({ x: prof[minIdx].x, v: +prof[minIdx].v.toFixed(1), w: (j - i) * 2 });
        i = j;
      } else i++;
    }
    return { mean: +mean.toFixed(1), valleys };
  };
  const rows = {};
  for (const y0 of [250, 280, 310]) rows[`y${y0}`] = bandScan(y0, 500, 1450);
  out.postScan = {
    rows: Object.fromEntries(Object.entries(rows).map(([k, r]) => [k, { mean: r.mean, valleys: r.valleys.map((v) => `${v.x}(${v.v},w${v.w})`) }])),
    note: '近侧栏杆带柱位暗谷（设计每侧 7 柱：桥头 ±4.375/±3.15/±1.45/0——段距 1.23–1.80 非等距〔踏面吸附〕，非等距校验不适用，柱位存在性承证）',
  };
}

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ baselineStats: out.baselineStats, retakeDiff: out.retakeDiff, crossSessionDiff: { diffPixels: out.crossSessionDiff.diffPixels, diffViewport: out.crossSessionDiff.diffViewport, bboxViewport: out.crossSessionDiff.bboxViewport }, unknownCardDiff: { diffViewport: out.unknownCardDiff.diffViewport }, cardDiff: { diffPixels: out.cardDiff.diffPixels, diffViewport: out.cardDiff.diffViewport, bboxViewport: out.cardDiff.bboxViewport, meanDeltaViewport: out.cardDiff.meanDeltaViewport }, archScan: out.archScan, postScanValleys: Object.fromEntries(Object.entries(out.postScan.rows).map(([k, r]) => [k, r.valleys])) }, null, 2));
