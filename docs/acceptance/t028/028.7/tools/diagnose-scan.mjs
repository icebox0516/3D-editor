// 诊断：① holeRow 648 行 luma 剖面（洞缘阈值适配）；② crossSession 252 差异像素 x 分桶分布。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const D = 'docs/acceptance/t028/028.7';
const lum = (f, x, y) => { const [r, g, b] = f.get(x, y); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const f = load(`${D}/frames/identity-front-az90.png`);
function load(p) { return decodePng(readFileSync(p)); }

// ① 行剖面采样
const prof = [];
for (let x = 420; x <= 1480; x += 8) prof.push(`${x}:${lum(f, x, 648).toFixed(0)}`);
// ② 洞候选行剖面（多行取看洞结构稳定性）
const prof620 = [];
for (let x = 420; x <= 1480; x += 8) prof620.push(`${x}:${lum(f, x, 620).toFixed(0)}`);

// crossSession 差异像素分布
const a = load(`${D}/frames/baseline.png`);
const b = load(`${D}/_step2/frames/wall-mid.png`);
const UI = (x, y) => y < 130 || y > 1000 || x < 310 || x > 1640 || (x > 1340 && y > 820);
const buckets = {};
const pts = [];
for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
  const pa = a.get(x, y), pb = b.get(x, y);
  if (pa[0] !== pb[0] || pa[1] !== pb[1] || pa[2] !== pb[2]) {
    if (!UI(x, y)) { pts.push([x, y, pa, pb]); const k = Math.floor(x / 100) * 100; buckets[k] = (buckets[k] || 0) + 1; }
  }
}
const out = {
  row648: prof.join(' '),
  row620: prof620.join(' '),
  crossBuckets: buckets,
  crossSamples: pts.slice(0, 40).map(([x, y, pa, pb]) => ({ x, y, a: pa.join(','), b: pb.join(''), dl: (pb[0] - pa[0]) })),
};
writeFileSync(`${D}/tools/diagnose-scan.result.json`, JSON.stringify(out, null, 2));
console.log(JSON.stringify({ crossBuckets: buckets, sampleCount: pts.length }, null, 2));
