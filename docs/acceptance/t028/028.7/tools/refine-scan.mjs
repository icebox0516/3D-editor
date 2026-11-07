// T028.7 refine-scan：漏窗几何像素精扫（自适应——洞内背景上亮下暗双态）。
// ① 全行方差扫描（x720–1190 洞带内）找棂条结构行（std 高 = 明暗交替）
// ② 结构行上自适应峰/谷计数（背景亮→棂条暗谷；背景暗→棂条亮峰）——设计 5 条
// ③ 洞缘检测（行剖面梯度最大转折）+ 洞高（竖直剖面）→ 宽/高比（正方形判定）
// ④ crossSession 3 孤立差异点坐标/色值核账。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.7';
const load = (p) => decodePng(readFileSync(p));
const lum = (f, x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const out = {};

// ── ① 洞带行方差扫描 ──
const f = load(`${D}/frames/identity-front-az90.png`);
const rows = [];
for (let y = 380; y <= 780; y += 2) {
  const vs = [];
  for (let x = 720; x <= 1190; x += 2) vs.push(lum(f, x, y));
  const m = vs.reduce((s, v) => s + v, 0) / vs.length;
  const std = Math.sqrt(vs.reduce((s, v) => s + (v - m) ** 2, 0) / vs.length);
  rows.push({ y, mean: +m.toFixed(1), std: +std.toFixed(2) });
}
// 结构行 = std > 10（棂条明暗交替）；分连续带
const structRows = rows.filter((r) => r.std > 10);
out.structRows = { count: structRows.length, range: structRows.length ? [structRows[0].y, structRows[structRows.length - 1].y] : null, rows: structRows.filter((_, i) => i % 4 === 0).map((r) => `y${r.y}(m${r.mean},s${r.std})`) };

// ── ② 结构行自适应峰谷计数 ──
const countBars = (y) => {
  const seg = [];
  for (let x = 700; x <= 1210; x++) seg.push({ x, v: lum(f, x, y) });
  const m = seg.reduce((s, p) => s + p.v, 0) / seg.length;
  // 棂条 = 与背景反向的连续带；阈值 ±14
  const th = 14;
  const bands = [];
  let i = 0;
  while (i < seg.length) {
    const dev = seg[i].v - m;
    if (Math.abs(dev) > th && Math.sign(dev) === Math.sign(seg[i].v - m)) {
      // 起一带
      const sign = Math.sign(dev);
      let j = i, peak = i;
      while (j < seg.length && Math.sign(seg[j].v - m) === sign && Math.abs(seg[j].v - m) > th * 0.6) {
        if (Math.abs(seg[j].v - m) > Math.abs(seg[peak].v - m)) peak = j;
        j++;
      }
      bands.push({ x: seg[peak].x, dev: +(seg[peak].v - m).toFixed(1), sign: sign > 0 ? 'bright' : 'dark', w: j - i });
      i = j;
    } else i++;
  }
  return { y, mean: +m.toFixed(1), bands: bands.filter((b) => b.w >= 4), bandCount: bands.filter((b) => b.w >= 4).length };
};
const barCounts = [];
if (structRows.length) {
  const step = Math.max(2, Math.floor(structRows.length / 10));
  for (let i = 0; i < structRows.length; i += step) barCounts.push(countBars(structRows[i].y));
}
out.barScan = { note: '结构行棂条带计数（设计 5 条直棂——背景亮行读 dark 带 / 背景暗行读 bright 带）', rows: barCounts };

// ── ③ 洞缘与洞高 ──
// 洞缘：取结构带中心行，行剖面 400–1500 的最大梯度转折（|Δlum| 最大的两点）
const gradEdges = (y) => {
  let bestL = null, bestR = null;
  for (let x = 400; x < 1240; x++) {
    const g = Math.abs(lum(f, x + 6, y) - lum(f, x - 6, y));
    if (!bestL || g > bestL.g) bestL = { x, g: +g.toFixed(0) };
  }
  for (let x = 1240; x > 700; x--) {
    const g = Math.abs(lum(f, x + 6, y) - lum(f, x - 6, y));
    if (!bestR || g > bestR.g) bestR = { x, g: +g.toFixed(0) };
  }
  return { left: bestL, right: bestR };
};
if (structRows.length) {
  const midY = structRows[Math.floor(structRows.length / 2)].y;
  const e = gradEdges(midY);
  const cx = Math.round((e.left.x + e.right.x) / 2);
  // 洞高：过 cx 竖直剖面，找结构带（非白墙平坦区）的上下界——白墙 219/220 平坦，洞内有明暗变化
  const vprof = [];
  for (let y = 300; y <= 850; y++) vprof.push({ y, v: lum(f, cx, y) });
  // 局部 std 窗口 9：窗口 std > 8 = 洞内结构/框缘带；白墙/天空/地面平坦带 std 低
  const wstd = vprof.map((p, i) => {
    if (i < 4 || i > vprof.length - 5) return { y: p.y, s: 0 };
    const ws = vprof.slice(i - 4, i + 5).map((q) => q.v);
    const m = ws.reduce((s, v) => s + v, 0) / ws.length;
    return { y: p.y, s: +Math.sqrt(ws.reduce((s, v) => s + (v - m) ** 2, 0) / ws.length).toFixed(1) };
  });
  const act = wstd.filter((p) => p.s > 6);
  out.holeGeom = {
    midY, leftEdge: e.left, rightEdge: e.right, centerX: cx,
    holeWidthPx: e.right.x - e.left.x,
    structBandY: act.length ? [act[0].y, act[act.length - 1].y] : null,
    structBandH: act.length ? act[act.length - 1].y - act[0].y : null,
    account: '洞宽 = 最大梯度转折对间距（框条缘/洞缘复合——正视 az90 无透视压缩）；结构带高 = 竖直剖面活动带（含框条 0.96 外缘 ≈ 洞 0.80 + 2×框 0.08）',
  };
}

// ── ④ 3 孤立差异点核账 ──
{
  const a = load(`${D}/frames/baseline.png`);
  const b = load(`${D}/_step2/frames/wall-mid.png`);
  const UI = (x, y) => y < 130 || y > 1000 || x < 310 || x > 1640 || (x > 1340 && y > 820);
  const iso = [];
  for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
    const pa = a.get(x, y), pb = b.get(x, y);
    if (pa[0] !== pb[0] || pa[1] !== pb[1] || pa[2] !== pb[2]) {
      if (!UI(x, y) && x < 1600) iso.push({ x, y, a: pa.join(','), b: pb.join(',') });
    }
  }
  out.crossIsolated = { count: iso.length, pts: iso };
}

writeFileSync(`${D}/tools/refine-scan.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ structRowCount: out.structRows.count, structRange: out.structRows.range, barScanRows: out.barScan.rows.map((r) => `y${r.y}: ${r.bandCount}带 ${r.bands.map((b) => `${b.sign}x${b.x}w${b.w}`).join('/')}`), holeGeom: out.holeGeom, crossIsolated: out.crossIsolated.count }, null, 2));
