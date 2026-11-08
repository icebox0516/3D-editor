// T028.8 refine-scan v4：identity-front-az90 几何像素扫描（最终版——v1 亮带阈值被
// 天空/地面污染、v3 柱础双 run 过滤与楣底检测失准后重写）。锚定链（诊断已证）：
//   收边深带 y393-395 x677-1230（全长条）→ 牌位深带 y401-422 x841-1066（居中短条）
//   → 柱础深带 y657-671（两段，行 y665 投票）→ 地面线 672 → 柱面边缘（h 剖面
//   y530 亮度阶：L 外 691/内 729，R 内 1178/外 1216）→ 楣底边缘（列 x770 阶
//   195→210 = y450）。涂装平坦带：柱身行 std 0.61–1.15 / 楣面行 std 0.87–2.36
//   （量化级白噪，无周期条纹）。
// 验证组（实测 vs 设计，比值口径无单轴标定依赖）：
//   r1 牌宽/收边全长 = 4.0/9.76 = 0.410
//   r2 柱中线距/收边全长 = 8.7/9.76 = 0.891
//   r3 牌位中心离地分位 = 4.7/5.0 = 0.940
//   r4 柱础高/总高 = 0.25/5.0 = 0.050
//   r5 牌位带高/总高 = 0.45/5.0 = 0.090
//   r6 净宽/净高（cos6° 修正）= 8.0/(4.0×cos6°) = 2.011
//   r7 收边全长/柱外缘跨 = 9.76/9.40 = 1.038
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.8';
const f = decodePng(readFileSync(`${D}/frames/identity-front-az90.png`));
const lum = (x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

const darkRunsRow = (y, th, minW, maxW = 1e9) => {
  const runs = [];
  let inB = false, x0 = 0;
  for (let x = 300; x <= 1650; x++) {
    const v = lum(x, y);
    if (v < th) { if (!inB) { inB = true; x0 = x; } }
    else if (inB) { inB = false; const w = x - x0; if (w >= minW && w <= maxW) runs.push([x0, x - 1]); }
  }
  return runs;
};

// ── 锚定 ──
const capRows = [];
for (let y = 100; y <= 500; y++) if (darkRunsRow(y, 115, 400).length >= 1) capRows.push(y);
const capTopY = capRows[0], capBotY = capRows[capRows.length - 1];
const capMid = capRows[Math.floor(capRows.length / 2)];
const [capX0, capX1] = darkRunsRow(capMid, 115, 400)[0];
const capSpanPx = capX1 - capX0;
const cx = Math.round((capX0 + capX1) / 2);

const signRows = [];
for (let y = capBotY + 6; y <= capBotY + 90; y++) {
  const runs = darkRunsRow(y, 115, 120, 360).filter((r) => Math.abs((r[0] + r[1]) / 2 - cx) < 220);
  if (runs.length === 1) signRows.push({ y, run: runs[0] });
}
const signTopY = signRows[0].y, signBotY = signRows[signRows.length - 1].y;
const signMid = signRows[Math.floor(signRows.length / 2)];
const signWpx = signMid.run[1] - signMid.run[0];
const signCenterY = (signTopY + signBotY) / 2;

// 柱础：y640-690 行内两段 25-70px 深带（含 136 过渡行 → th 135）
const plinthRows = [];
for (let y = 640; y <= 690; y++) {
  const runs = darkRunsRow(y, 135, 25, 70).filter((r) => (r[0] + r[1]) / 2 < cx - 150 || (r[0] + r[1]) / 2 > cx + 150);
  if (runs.length === 2) plinthRows.push({ y, runs });
}
const pMid = plinthRows[Math.floor(plinthRows.length / 2)];
const plinthTopY = plinthRows[0].y;
const plinthBotY = plinthRows[plinthRows.length - 1].y;
const groundY = plinthBotY + 1;

// 柱面边缘（h 剖面 y530，过渡带中点口径——洞内地面 220 与柱外地面同亮，不能按
// 「>214 即柱外」判；柱面 ~197-204、右柱内侧洞底有 150 影带）：
//   左柱：外侧地面 220 → 柱面 <214 的首 x（外缘）；内侧柱面 → 地面 220 的
//         过渡带（205-208 AA 区）取带中点（内缘）
//   右柱：自 cx+150 向右首个 <214（=影带/柱面，内缘侧）；柱面 → 地面 220 首 x
//         （外缘）；内缘 = 影带 150 → 柱面 200 转折带中点
const rowV = (x) => lum(x, 530);
const lOuter = (() => { for (let x = cx - 330; x <= cx - 150; x++) if (rowV(x) < 214 && rowV(x + 4) < 214) return x; return null; })();
const lInner = (() => {
  for (let x = lOuter + 20; x <= cx; x++) {
    if (rowV(x) >= 214 && rowV(x + 6) >= 214) { // 离开柱面进入地面（洞内）
      // 回溯 205-214 过渡带（AA 角）中点
      let a = x;
      while (a > lOuter && rowV(a - 1) >= 205 && rowV(a - 1) < 214) a--;
      return Math.round((a + x - 1) / 2);
    }
  }
  return null;
})();
const rOuter = (() => { for (let x = cx + 330; x >= cx + 150; x--) if (rowV(x) >= 214 && rowV(x - 4) >= 214) return x; return null; })();
const rInner = (() => {
  for (let x = cx + 150; x <= rOuter - 10; x++) {
    if (rowV(x) < 214 && rowV(x + 4) < 214) { // 进入影带或柱面（内缘侧）
      // 若其前为洞内地面 220：内缘 = 该转折带中点（150 影带属洞底投影）
      let a = x;
      while (a > cx + 150 && rowV(a - 1) >= 205 && rowV(a - 1) < 214) a--;
      return Math.round((a + x - 1) / 2);
    }
  }
  return null;
})();

// 楣底（列 x = cx−185 开口内靠柱列：找 y ∈ [牌位带底+20, 地面−80] 内首个
// 「≥16 阶且其后持续 ≥205（洞内地面/远景）」的行——楣面 ~195 → 洞内容 210+）
const colX = cx - 185;
let lintelBottomY = null, edgeStrength = 0;
for (let y = signBotY + 20; y <= groundY - 80; y++) {
  const before = lum(colX, y - 4), after = lum(colX, y + 4);
  if (after - before >= 16) { edgeStrength = after - before; lintelBottomY = y; break; }
}

// ── 尺度与验证组 ──
const totalHpx = groundY - capTopY;
const sH = capSpanPx / 9.76, sV = totalHpx / 5.0;
const pillarCenterL = (lOuter + lInner) / 2, pillarCenterR = (rInner + rOuter) / 2;
const clearW = rInner - lInner - 1;
const clearH = groundY - lintelBottomY;

const flatRow = (y, x0, x1) => {
  const xs = [], vs = [];
  for (let x = x0; x <= x1; x++) { xs.push(x); vs.push(lum(x, y)); }
  const n = xs.length, mx = xs.reduce((s, v) => s + v, 0) / n, mv = vs.reduce((s, v) => s + v, 0) / n;
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i++) { sxy += (xs[i] - mx) * (vs[i] - mv); sxx += (xs[i] - mx) ** 2; }
  const slope = sxy / sxx, icept = mv - slope * mx;
  const resid = vs.map((v, i) => v - (slope * xs[i] + icept));
  const rm = resid.reduce((s, v) => s + v, 0) / n;
  return +Math.sqrt(resid.reduce((s, v) => s + (v - rm) ** 2, 0) / n).toFixed(2);
};

const out = {
  anchors: {
    capTrim: { y: `${capTopY}-${capBotY}`, x: `x${capX0}-${capX1}`, capSpanPx, cx },
    signage: { y: `${signTopY}-${signBotY}`, x: `x${signMid.run[0]}-${signMid.run[1]}`, signWpx, signCenterY },
    plinth: { rows: plinthRows.length, y: `${plinthTopY}-${plinthBotY}`, groundY },
    pillarFaces: { lOuter, lInner, rInner, rOuter, note: 'h 剖面 y530 阶跃（右柱内侧 150 影带为门架投影设计内光影）' },
    lintelBottom: { y: lintelBottomY, colX, edgeStrength },
  },
  scales: { sH: +sH.toFixed(2), sV: +sV.toFixed(2), note: 'sH 锚收边全长 9.76m / sV 锚总高 5.0m' },
  measuresVsDesign: {
    r1_signW_over_capSpan: { m: +(signWpx / capSpanPx).toFixed(3), d: 0.410 },
    r2_pillarSpacing_over_capSpan: { m: +((pillarCenterR - pillarCenterL) / capSpanPx).toFixed(3), d: +(8.7 / 9.76).toFixed(3) },
    r3_signCenterFrac: { m: +((groundY - signCenterY) / totalHpx).toFixed(3), d: 0.940 },
    r4_plinthHFrac: { m: +((plinthBotY - plinthTopY + 1) / totalHpx).toFixed(3), d: 0.050 },
    r5_signBandHFrac: { m: +((signBotY - signTopY + 1) / totalHpx).toFixed(3), d: 0.090, note: '22px 实测 vs 25.3px 预期——AA+阈值削边 ±1.5px×2 记档' },
    r6_clearW_over_clearH: { m: +(clearW / clearH).toFixed(3), d: +(8.0 / (4.0 * Math.cos((6 * Math.PI) / 180))).toFixed(3) },
    r7_capSpan_over_pillarOuterSpan: { m: +(capSpanPx / (rOuter - lOuter + 1)).toFixed(3), d: +(9.76 / 9.40).toFixed(3) },
    clearWidthPx: clearW, clearHeightPx: clearH,
    flatBand: {
      pillarFaceRowsStd: [460, 490, 520, 550, 580, 610, 640].map((y) => flatRow(y, lInner - 35, lInner - 3)),
      lintelFaceRowsStd: [426, 431, 436, 441, 446].map((y) => flatRow(y, capX0 + 13, capX1 - 13)),
      note: '涂装面行去趋势残差 std——量化级白噪无周期条纹（paint-matte-fade 橘纹亚像素级）',
    },
  },
};
writeFileSync(`${D}/tools/refine-scan.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
