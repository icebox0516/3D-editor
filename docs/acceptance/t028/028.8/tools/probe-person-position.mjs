// T028.8 probe-person-position：终审推翻项①补拍终版帧（scale-person-in-gate-az90.png，
// place spacing 0.5：门架 x=−0.25/人 x=+0.25）人像落位的可复现像素验证——把会话内
// ad-hoc 探针固化落盘（009.7 tools/ 复现惯例）。算法链（与 identity-front-az90 同构图）：
//   ① 收边深带（长条 ≥400px）→ 门架中心 cx / 水平比例 sH（收边全长 9.76m 锚）
//   ② 柱内面（front 帧同口径探针带：左 ~729 / 右 ~1178）
//   ③ 人像中性簇（开口区 b−r<12 且 lum<235——天空蓝 b−r≈35 与中性人像分色）
//   ④ 对账：place 账目预测 = cx + (0.25−(−0.25))×sH = cx + 0.5×sH；头 y ≈ 地面 − 1.68×sV
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.8';
const f = decodePng(readFileSync(`${D}/frames/scale-person-in-gate-az90.png`));
const lum = (x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const neutral = (x, y) => { const [r, , b] = f.get(x, y); return b - r < 12 && lum(x, y) < 235; };

// ── ① 收边深带 ──
const darkRunsRow = (y, th, minW) => {
  const runs = []; let inB = false, x0 = 0;
  for (let x = 300; x <= 1650; x++) {
    const v = lum(x, y);
    if (v < th) { if (!inB) { inB = true; x0 = x; } }
    else if (inB) { inB = false; if (x - x0 >= minW) runs.push([x0, x - 1]); }
  }
  return runs;
};
const capRows = [];
for (let y = 100; y <= 500; y++) {
  const r = darkRunsRow(y, 115, 400);
  if (r.length >= 1) capRows.push({ y, run: r[0] });
}
const cap = capRows[Math.floor(capRows.length / 2)];
const cx = (cap.run[0] + cap.run[1]) / 2;
const sH = (cap.run[1] - cap.run[0] + 1) / 9.76;

// ── ② 柱内面（y530 亮度阶——洞内/柱外地面 ~220 vs 柱面 ~197-204；右柱内侧影带属洞底投影）──
const rowV = (x) => lum(x, 530);
const lOuter = (() => { for (let x = Math.round(cx) - 330; x <= Math.round(cx) - 150; x++) if (rowV(x) < 214 && rowV(x + 4) < 214) return x; return null; })();
const lInner = (() => { for (let x = lOuter + 20; x <= cx; x++) if (rowV(x) >= 214 && rowV(x + 6) >= 214) { let a = x; while (a > lOuter && rowV(a - 1) >= 205 && rowV(a - 1) < 214) a--; return Math.round((a + x - 1) / 2); } return null; })();
const rOuter = (() => { for (let x = Math.round(cx) + 330; x >= Math.round(cx) + 150; x--) if (rowV(x) >= 214 && rowV(x - 4) >= 214) return x; return null; })();
const rInner = (() => { for (let x = Math.round(cx) + 150; x <= rOuter - 10; x++) if (rowV(x) < 214 && rowV(x + 4) < 214) { let a = x; while (a > Math.round(cx) + 150 && rowV(a - 1) >= 205 && rowV(a - 1) < 214) a--; return Math.round((a + x - 1) / 2); } return null; })();

// ── ③ 人像中性簇（开口区 cx±240 × y460-680）──
const cols = {};
for (let y = 460; y <= 680; y++) for (let x = Math.round(cx - 240); x <= Math.round(cx + 240); x++) if (neutral(x, y)) cols[x] = (cols[x] || 0) + 1;
const xs = Object.keys(cols).map(Number).sort((a, b) => a - b);
const cl = []; let inC = false, x0 = 0;
for (let i = 0; i < xs.length; i++) {
  if (!inC) { inC = true; x0 = xs[i]; }
  if (i === xs.length - 1 || xs[i + 1] - xs[i] > 8) { cl.push([x0, xs[i]]); inC = false; }
}
const person = cl.length ? cl.sort((a, b) => (cols[b[1]] || 0) - (cols[a[1]] || 0))[0] : null;
let personY = null;
if (person) {
  let ymin = 999, ymax = 0;
  for (let y = 460; y <= 680; y++) { let hit = false; for (let x = person[0]; x <= person[1]; x++) if (neutral(x, y)) { hit = true; break; } if (hit) { ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); } }
  personY = [ymin, ymax];
}

// ── ④ 对账 ──
const personCenter = person ? (person[0] + person[1]) / 2 : null;
const predictedX = cx + 0.5 * sH; // 人 (+0.25) − 门架 (−0.25) = 0.5m 相对偏移
const out = {
  frame: 'scale-person-in-gate-az90.png',
  capTrim: { y: cap.y, x: `${cap.run[0]}-${cap.run[1]}`, spanPx: cap.run[1] - cap.run[0] + 1, rows: capRows.length },
  gateCenter: cx, sH: +sH.toFixed(2),
  pillarInnerFaces: { left: lInner, right: rInner, note: 'y530 亮度阶（与 front 帧同口径探针带）' },
  personCluster: person ? { x: `${person[0]}-${person[1]}`, center: personCenter, y: `${personY[0]}-${personY[1]}` } : null,
  reconcile: {
    predictedPersonX: +predictedX.toFixed(1),
    measuredPersonX: personCenter,
    deltaPx: personCenter != null ? +(personCenter - predictedX).toFixed(1) : null,
    insideOpening: person != null && lInner != null && rInner != null ? person[0] > lInner && person[1] < rInner : null,
    marginsPx: person != null && lInner != null && rInner != null ? { left: person[0] - lInner, right: rInner - person[1] } : null,
  },
  design: 'place spacing 0.5 → 门架 x=−0.25 / 人 x=+0.25（bootstrap.ts:806-808 网格居中公式）；人中心预测 = 门架中心 + 0.5m×sH；人在门洞内判据 = 中性簇整体落于柱内面之间',
};
writeFileSync(`${D}/tools/probe-person-position.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
