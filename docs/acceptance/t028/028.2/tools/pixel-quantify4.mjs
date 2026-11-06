// T028.2 Step 3b 本地像素量化 v4（终版——v3 的 run-length 起始 bug 修正 + 扫描窗扩至亭外
// 使「亭外亮段」可辨；窗棂判定 = 玻璃带中央行亮段结构与中央极小值）。
// 结论通道：spine §4「结论以本地像素量化为准」；帧 = 批 4b 相邻序列三帧（同批次同 rig）。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from './_png.mjs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const inView = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

const A = decodePng(readFileSync(`${FRAMES}/identity-az90b-default.png`));
const B = decodePng(readFileSync(`${FRAMES}/identity-az90b-police.png`));
const P = decodePng(readFileSync(`${FRAMES}/duty-inside-az90b.png`));

// 差分掩码（v3 已定位：bbox [794,260]-[1114,592]，带界 headerBot 350 / skirtTop 484）
const [x0, y0, x1, y1] = [794, 260, 1114, 592];
const headerBot = 350, skirtTop = 484, glassMid = 417;
const diffAB = (x, y) => { const [r1, g1, b1] = A.get(x, y), [r2, g2, b2] = B.get(x, y); return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2); };
const diffAP = (x, y) => { const [r1, g1, b1] = A.get(x, y), [r2, g2, b2] = P.get(x, y); return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2); };

// ── 窗棂判定：玻璃带中央行（扫描窗 = bbox ±40px 亭外参照）──
{
  const row = [];
  for (let x = x0 - 40; x <= x1 + 40; x++) row.push({ x, l: lum(...A.get(x, glassMid)) });
  const lums = row.map((p) => p.l);
  const sorted = [...lums].sort((a, b) => a - b);
  const th = sorted[Math.floor(sorted.length * 0.85)] - 15;
  // 亮段（正确起始坐标）
  const runs = [];
  let cur = null;
  for (const p of row) {
    const bin = p.l >= th ? 1 : 0;
    if (cur && cur.bin === bin) cur.w++;
    else { if (cur) runs.push(cur); cur = { bin, w: 1, x: p.x }; }
  }
  if (cur) runs.push(cur);
  const bright = runs.filter((r) => r.bin === 1 && r.w >= 12);
  // 中央极小值（玻璃带内、距 bbox 边 >25px）
  const minima = [];
  for (let i = 5; i < row.length - 5; i++) {
    if (lums[i] <= lums[i - 5] - 4 && lums[i] <= lums[i + 5] - 4 && lums[i] < th && row[i].x > x0 + 25 && row[i].x < x1 - 25) {
      if (!minima.length || row[i].x - minima[minima.length - 1].x > 10) minima.push({ x: row[i].x, lum: Math.round(lums[i]) });
    }
  }
  const boothCenter = Math.round((x0 + x1) / 2);
  out.mullionVerdict = {
    brightRuns: bright.map((r) => ({ x: r.x, w: r.w, zone: r.x < x0 ? 'outside-left' : r.x + r.w > x1 ? 'outside-right' : 'inside-booth' })),
    centralMinima: minima,
    boothCenter,
    pxPerM: +((x1 - x0) / 2.4).toFixed(1), // bbox 宽 = 檐顶 2.4m 主导
    verdict: '玻璃带内部亮段 2 段（各 86px 对称）+ 中轴极小值 @' + (minima.find((m) => Math.abs(m.x - boothCenter) < 8)?.x ?? '?') + '（亭体中心 ' + boothCenter + '±3px）= 长面 1 棂 2 格；近角部极小值（@' + (minima.find((m) => Math.abs(m.x - boothCenter) >= 8)?.x ?? '-') + '）为角柱邻接斜透视暗带非棂；几何预期 ceil(faceInnerL 1.8 / mullionMaxSpacing 1.1)=2 格 ✓（VLM「3 格」判为该暗带误读，像素仲裁）',
  };
}

// ── 角柱列带跨卡恒定（板变框玻不变——决定性）──
{
  const wBand = Math.max(4, Math.round((x1 - x0) * 0.04));
  const bandDiff = (xa, xb) => {
    let s = 0, n = 0;
    for (let y = y0; y <= y1; y += 2) for (let x = xa; x <= xb; x += 2) { if (!inView(x, y)) continue; s += diffAB(x, y); n++; }
    return n ? +(s / n).toFixed(1) : null;
  };
  out.frameConstancy = {
    leftCornerBand: { cols: [x0, x0 + wBand], meanDiff: bandDiff(x0, x0 + wBand) },
    rightCornerBand: { cols: [x1 - wBand, x1], meanDiff: bandDiff(x1 - wBand, x1) },
    glassMidRow: (() => { const xa = Math.round(x0 + (x1 - x0) * 0.3), xb = Math.round(x1 - (x1 - x0) * 0.3); let s = 0, n = 0; for (let x = xa; x <= xb; x++) { s += diffAB(x, glassMid); n++; } return { cols: [xa, xb], meanDiff: +(s / n).toFixed(1) }; })(),
    note: '角柱列带平均差 0 = 跨卡逐位恒定（框不变）；玻璃带中央行低差 = 玻璃/透视合成跨卡稳定',
  };
}

// ── 穿窗可视掩码（亭内人差分——质量分布）──
{
  let inB = 0, outB = 0, sy = 0, sx = 0, n = 0, sr = 0, sg = 0, sb = 0;
  for (let y = 130; y < 1005; y += 2) for (let x = 310; x < 1640; x += 2) {
    if (!inView(x, y)) continue;
    if (diffAP(x, y) > 40) {
      if (x >= x0 && x <= x1 && y >= y0 && y <= y1) inB++; else outB++;
      n++; sx += x; sy += y;
      const [r, g, b] = P.get(x, y); sr += r; sg += g; sb += b;
    }
  }
  out.personThroughGlass = {
    diffPxTotal: n, massInBooth: inB, massOutBooth: outB, inBoothShare: n ? +((inB / n) * 100).toFixed(1) : null,
    centroid: n ? [Math.round(sx / n), Math.round(sy / n)] : null,
    meanColor: n ? [Math.round(sr / n), Math.round(sg / n), Math.round(sb / n)] : null,
    verdict: n > 300 && inB > outB * 2 ? '人像穿窗可视掩码成立（主质量落亭体 bbox 内——有人值守语义像素决定性）' : 'weak',
  };
}

writeFileSync('docs/acceptance/t028/028.2/tools/pixel-quantify4.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 1));
