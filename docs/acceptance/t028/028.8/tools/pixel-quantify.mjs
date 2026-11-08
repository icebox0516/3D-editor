// T028.8 Step 3b 像素量化（裁定通道——spine §4「结论以本地像素量化为准」）
// ① 基线三统计（lum/greyPct/greyMean）+ 批内复拍逐位差 + 跨会话（vs _step2/
//    frames/gate-mid.png 同参数 az35/el10/d14+freezeTime25）逐位差——UI 掩码分离
// ② 未知卡回退像素承证（contract-single-default vs -unknown-card 同机位帧）
// ③ 色卡差分（baseline default vs _step2/gate-grey.png 同参数）：差分像素
//    bbox + 差分均色方向（深灰更暗：Δ<0 同向——柱楣变硷边不变色卡链 D44 #1
//    第八例：0 组涂装随卡变 / 1 组硷边 + 2 组牌位跨卡恒定）
// ④ 门架几何像素扫描（identity-front-az90 正视帧 el6）：门洞净宽/净高像素比
//    （设计 8.0/4.0 = 2.0，el6 俯角竖向压缩 ~cos6° 预期 ~2.01）+ 牌位色带垂直
//    位置仲裁（VLM front 帧「中部偏下」vs near 帧「上部」——设计 4.7/5.0 = 94%
//    楣段上部带）+ 牌位带宽/门洞净宽（设计 50%）+ 柱础带高/总高（设计 5%）
//    + 楣端出挑（柱外缘外 0.15m = 楣全长 0.155 比例）
// ⑤ 涂装大面平坦带复核（柱身/楣面行去趋势残差——条纹疑点否决通道）
// 用法：node pixel-quantify.mjs（纯本地；PNG 解码复用 028.1/tools/_png.mjs）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.8';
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
const mid2 = load(`${D}/_step2/frames/gate-mid.png`);
out.baselineStats = { baseline: stats(bl), retake: stats(rt), step2mid: stats(mid2) };
out.retakeDiff = frameDiff(bl, rt);
out.crossSessionDiff = frameDiff(bl, mid2);
const sd = load(`${D}/frames/contract-single-default.png`);
const su = load(`${D}/frames/contract-single-unknown-card.png`);
out.unknownCardDiff = frameDiff(sd, su);
const gk = load(`${D}/_step2/frames/gate-grey.png`);
out.cardDiff = frameDiff(bl, gk);

// ── ④ 门架几何像素扫描（identity-front-az90：正对门面 az90/el6/d14→Home 落距）──
{
  const f = load(`${D}/frames/identity-front-az90.png`);
  // 结构：上部楣板亮带（涂装银白）内嵌深色收边顶带 + 深色牌位带；楣下两柱亮带夹开放
  // 门洞（洞内 = 地面/远景中亮）；柱底深色柱础带。竖直中轴 x=cx 剖面扫描分层。
  // 先定位门架水平范围：行扫描找左右柱亮带（涂装 >150 亮）在楣下行。
  // 楣底行定位：找上部「亮带→开放区」大转折。
  const W = f.width;
  // 1) 中轴 x：门架左右对称 → 取柱亮带外缘中点。用行 y=600（柱身带）扫亮带。
  const rowScan = (y, lo, hi) => {
    const runs = [];
    let inRun = false, x0 = 0;
    for (let x = lo; x <= hi; x++) {
      const v = lum(f, x, y);
      if (v > 150 && !inRun) { inRun = true; x0 = x; }
      else if (v <= 150 && inRun) { inRun = false; runs.push([x0, x - 1]); }
    }
    if (inRun) runs.push([x0, hi]);
    return runs;
  };
  const pillarRuns = rowScan(620, 300, 1650).filter((r) => r[1] - r[0] > 25); // 柱亮带 ≥25px
  const leftPillar = pillarRuns[0], rightPillar = pillarRuns[pillarRuns.length - 1];
  const cx = Math.round((leftPillar[0] + rightPillar[1]) / 2);
  // 2) 竖直剖面 at cx±若干：楣段亮带 / 收边深带 / 牌位深带 / 开放洞带 / 柱础深带
  //    （cx 落开放洞中心——牌位带正下方；柱础带在柱底不在 cx。改用双剖面：cx（洞中）
  //    与柱中心 x（柱身全高剖面））
  const colProf = (x) => {
    const prof = [];
    for (let y = 100; y <= 1000; y++) prof.push({ y, v: lum(f, x, y) });
    return prof;
  };
  const findBand = (prof, cond) => {
    const bands = [];
    let inB = false, y0 = 0;
    for (let i = 0; i < prof.length; i++) {
      const ok = cond(prof[i].v);
      if (ok && !inB) { inB = true; y0 = prof[i].y; }
      else if (!ok && inB) { inB = false; bands.push([y0, prof[i].y - 1]); }
    }
    if (inB) bands.push([y0, prof[prof.length - 1].y]);
    return bands.filter((b) => b[1] - b[0] >= 2);
  };
  // 洞中剖面（cx）：楣亮带 → 收边深带(顶) → 楣亮 → 牌位深带 → 楣亮 → 开放洞（地面/天）
  const holeProf = colProf(cx);
  const darkBands = findBand(holeProf, (v) => v < 130); // 深色带（收边/牌位/洞深地面可另辨）
  const brightBands = findBand(holeProf, (v) => v > 165); // 涂装亮带
  // 3) 门洞净宽：柱内缘。柱亮带内缘 = leftPillar[1] / rightPillar[0]（近轴对称侧）
  //    更稳：y=620 两柱亮带各自内缘
  const clearWidthPx = rightPillar[0] - leftPillar[1];
  // 4) 门洞净高：楣底（楣亮带下缘）→ 地面带。洞内地面亮带顶从 holeProf 找：
  //    楣亮带（最下亮带 ≥8px）下缘 = 楣底；地面 = 洞内下部（y 大）亮度回升带顶。
  const lintelBright = brightBands.filter((b) => b[1] - b[0] >= 6);
  const lintelBottomY = lintelBright.length ? lintelBright[lintelBright.length - 1][1] : null;
  // 洞内地面回升：从楣底向下找 v>150 的首个 ≥6px 连续带（地面受光）
  const groundBands = [];
  {
    let inB = false, y0 = 0, cnt = 0;
    for (let y = (lintelBottomY ?? 700) + 2; y <= 990; y++) {
      const v = lum(f, cx, y);
      if (v > 150) { if (!inB) { inB = true; y0 = y; } cnt++; }
      else if (inB) { if (cnt >= 6) groundBands.push([y0, y - 1]); inB = false; cnt = 0; }
    }
    if (inB && cnt >= 6) groundBands.push([y0, 990]);
  }
  const groundTopY = groundBands.length ? groundBands[0][0] : null;
  // 5) 柱础带：柱中心剖面。柱中心 x = 左右柱亮带中点
  const lcx = Math.round((leftPillar[0] + leftPillar[1]) / 2);
  const rcx = Math.round((rightPillar[0] + rightPillar[1]) / 2);
  const lcol = colProf(lcx);
  // 柱身亮带（下部）：柱剖面最下的长亮带 = 柱身；其下深带 = 柱础
  const lBright = findBand(lcol, (v) => v > 165).filter((b) => b[1] - b[0] >= 20);
  const shaftBotY = lBright.length ? lBright[lBright.length - 1][1] : null;
  const plinthBands = shaftBotY != null ? findBand(lcol.filter((p) => p.y > shaftBotY), (v) => v < 130) : [];
  // 6) 牌位带：楣段内深带（排除收边——收边在楣亮带上缘之上，牌位在楣段中部）
  //    楣亮带（holeProf 最上长亮带）区间内的深带 = 牌位
  const lintelBand = lintelBright.length ? lintelBright[0] : null;
  const signageBands = lintelBand ? darkBands.filter((b) => b[0] > lintelBand[0] && b[1] < lintelBand[1] + 3 && b[1] - b[0] >= 6) : [];
  // 7) 牌位带宽（水平）：过牌位带中心行扫描深带
  const signW = signageBands.length
    ? (() => {
        const y = Math.round((signageBands[0][0] + signageBands[0][1]) / 2);
        const runs2 = [];
        let inB = false, x0 = 0;
        for (let x = 300; x <= 1650; x++) {
          const v = lum(f, x, y);
          if (v < 130 && !inB) { inB = true; x0 = x; }
          else if (v >= 130 && inB) { inB = false; runs2.push([x0, x - 1]); }
        }
        if (inB) runs2.push([x0, 1650]);
        return { y, runs: runs2.filter((r) => r[1] - r[0] >= 10) };
      })()
    : null;
  // 8) 楣全长（楣亮带水平延展 at 楣中行）与柱外缘（出挑读向）
  const lintelSpan = (() => {
    const y = lintelBand ? Math.round((lintelBand[0] + lintelBand[1]) / 2) : 400;
    const runs3 = rowScan(y, 300, 1650).filter((r) => r[1] - r[0] > 100);
    return { y, runs: runs3 };
  })();
  // 9) 总高（柱剖面柱础底 → 收边顶带顶）
  const capTrimBand = darkBands.length ? darkBands[0] : null; // holeProf 最上深带 = 收边
  out.gateScan = {
    pillarRuns: pillarRuns.map((r) => `x${r[0]}-${r[1]}`),
    cx, lcx, rcx,
    clearWidthPx,
    lintelBrightBands: lintelBright.map((b) => `y${b[0]}-${b[1]}`),
    lintelBottomY, groundTopY,
    clearHeightPx: lintelBottomY != null && groundTopY != null ? groundTopY - lintelBottomY : null,
    ratioWoverH: lintelBottomY != null && groundTopY != null && clearWidthPx ? +(clearWidthPx / (groundTopY - lintelBottomY)).toFixed(3) : null,
    darkBandsHole: darkBands.map((b) => `y${b[0]}-${b[1]}`),
    lintelBand: lintelBand ? `y${lintelBand[0]}-${lintelBand[1]}` : null,
    signageBands: signageBands.map((b) => `y${b[0]}-${b[1]}`),
    signWidthRuns: signW,
    lintelSpan,
    shaftBotY_left: shaftBotY,
    plinthBands_left: plinthBands.map((b) => `y${b[0]}-${b[1]}`),
    capTrimBand: capTrimBand ? `y${capTrimBand[0]}-${capTrimBand[1]}` : null,
    account: '设计账目：净宽 8.0/净高 4.0 = 2.0（el6 竖压 cos6°≈0.995 → 预期 W/H px ≈2.01）；牌位带中心 4.7/总高 5.0 = 94%（楣段上部带）；牌宽 4.0/净宽 8.0 = 50%；柱础 0.25/5.0 = 5%；楣全长 9.7 vs 柱外缘跨 9.4（出挑外 0.15×2）',
  };

  // ── ⑤ 涂装大面平坦带复核：柱身亮带行去趋势残差（条纹疑点否决通道）──
  const flatScan = [];
  if (shaftBotY != null) {
    const y0 = Math.max(200, shaftBotY - 260), y1 = shaftBotY - 20;
    for (let y = y0; y <= y1; y += 40) {
      const xs2 = [], vs = [];
      for (let x = leftPillar[0] + 8; x <= leftPillar[1] - 8; x++) { xs2.push(x); vs.push(lum(f, x, y)); }
      const n = xs2.length;
      if (n < 30) continue;
      const mx = xs2.reduce((s, v) => s + v, 0) / n, mv = vs.reduce((s, v) => s + v, 0) / n;
      let sxy = 0, sxx = 0;
      for (let i = 0; i < n; i++) { sxy += (xs2[i] - mx) * (vs[i] - mv); sxx += (xs2[i] - mx) ** 2; }
      const slope = sxy / sxx, icept = mv - slope * mx;
      const resid = vs.map((v, i) => v - (slope * xs2[i] + icept));
      const rm = resid.reduce((s, v) => s + v, 0) / n;
      const std = Math.sqrt(resid.reduce((s, v) => s + (v - rm) ** 2, 0) / n);
      let cross = 0;
      for (let i = 1; i < n; i++) if ((resid[i - 1] < 0) !== (resid[i] < 0)) cross++;
      flatScan.push({ y, n, detrendStd: +std.toFixed(2), crossings: cross, rangeLum: [Math.min(...vs).toFixed(0), Math.max(...vs).toFixed(0)] });
    }
  }
  out.flatBandScan = {
    rows: flatScan,
    note: '柱身涂装亮带行去趋势残差（周期条纹应表现为 crossings 高 + std 高；光照平滑渐变 = 低 crossings）——paint-matte-fade 橘纹为亚像素级，行级应近平坦',
  };
}

writeFileSync(`${D}/tools/pixel-quantify.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  baselineStats: out.baselineStats,
  retakeDiff: out.retakeDiff,
  crossSessionDiff: { diffPixels: out.crossSessionDiff.diffPixels, diffViewport: out.crossSessionDiff.diffViewport, bboxViewport: out.crossSessionDiff.bboxViewport },
  unknownCardDiff: { diffViewport: out.unknownCardDiff.diffViewport },
  cardDiff: { diffPixels: out.cardDiff.diffPixels, diffViewport: out.cardDiff.diffViewport, bboxViewport: out.cardDiff.bboxViewport, meanDeltaViewport: out.cardDiff.meanDeltaViewport },
  gateScan: out.gateScan,
  flatBandScan: out.flatBandScan,
}, null, 2));
