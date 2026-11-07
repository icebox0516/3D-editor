// T028.4 Step 2 瓦垄定量测量（去趋势法）：行亮度 − 31px 滑动均值 = 纯条纹纹波 →
// 自相关周期 + 纹波 std/mean（慢变明度场：阴影/渐变/宝顶暗区全部被剔除——
// 027.6「先量化场分布」纪律的对比度版）。附带沿坡向列扫描（搭接缝）。
// 用法：node stripe-measure.mjs <png> <x0> <y0> <x1> <y1>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, w = 0, h = 0, ct = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const t = buf.toString('ascii', pos + 4, pos + 8);
    const d = buf.subarray(pos + 8, pos + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    else if (t === 'IDAT') idat.push(d);
    else if (t === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  let p = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[p++];
    const rw = raw.subarray(p, p + stride); p += stride;
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev ? prev[x] : 0, c = x >= bpp && prev ? prev[x - bpp] : 0;
      let v = rw[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
  }
  return { w, h, bpp, data: out };
}

const [file, X0, Y0, X1, Y1] = process.argv.slice(2);
const [x0, y0, x1, y1] = [Number(X0), Number(Y0), Number(X1), Number(Y1)];
const img = decodePng(readFileSync(file));
const lum = (x, y) => {
  const i = (Math.round(y) * img.w + Math.round(x)) * img.bpp;
  return 0.2126 * img.data[i] + 0.7152 * img.data[i + 1] + 0.0722 * img.data[i + 2];
};

const detrend = (xs, win = 31) => {
  const n = xs.length;
  return xs.map((_, i) => {
    let s = 0, k = 0;
    for (let j = Math.max(0, i - win); j <= Math.min(n - 1, i + win); j++) { s += xs[j]; k++; }
    return xs[i] - s / k;
  });
};
const acf = (xs, minLag, maxLag) => {
  const n = xs.length;
  let d1 = 0;
  for (const v of xs) d1 += v * v;
  let best = { lag: 0, r: 0 };
  for (let lag = minLag; lag <= maxLag; lag++) {
    let num = 0, d2 = 0;
    for (let i = 0; i + lag < n; i++) { num += xs[i] * xs[i + lag]; d2 += xs[i + lag] ** 2; }
    const r = num / (Math.sqrt(d1 * d2) + 1e-9);
    if (r > best.r) best = { lag, r };
  }
  return best;
};

// 行扫描（瓦垄——沿檐向 u 周期）
const rows = [];
let stdSum = 0, meanSum = 0, n2 = 0;
for (let y = y0; y <= y1; y += 2) {
  const raw = [];
  for (let x = x0; x <= x1; x++) raw.push(lum(x, y));
  const mean = raw.reduce((a, v) => a + v, 0) / raw.length;
  if (mean < 80 || mean > 190) continue; // 瓦面亮度带（排天空/深影）
  meanSum += mean; n2++;
  const d = detrend(raw);
  stdSum += Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length);
  const ac = acf(d, 10, 45);
  rows.push({ y, lag: ac.lag, r: +ac.r.toFixed(2) });
}
const hist = {};
for (const r of rows) hist[r.lag] = (hist[r.lag] ?? 0) + 1;
const sorted = Object.entries(hist).sort((a, b) => b[1] - a[1]).slice(0, 5);
const topLag = Number(sorted[0][0]);
const good = rows.filter((r) => Math.abs(r.lag - topLag) <= 1);
const spanPx = x1 - x0 + 1;
const stdAvg = stdSum / Math.max(n2, 1);
const meanAvg = meanSum / Math.max(n2, 1);

// 列扫描（搭接缝——沿坡向 v 周期）
const colScan = {};
for (const x of [x0 + 40, Math.round((x0 + x1) / 2), x1 - 40]) {
  const ys = [];
  for (let y = y0; y <= y1; y++) ys.push(lum(x, y));
  const d = detrend(ys, 25);
  const ac = acf(d, 15, 70);
  colScan[`x${x}`] = { lag: ac.lag, r: +ac.r.toFixed(2), std: +Math.sqrt(d.reduce((a, v) => a + v * v, 0) / d.length).toFixed(2) };
}

console.log(JSON.stringify({
  file, bbox: [x0, y0, x1, y1],
  stripeScan: {
    rowsInLumBand: n2, periodicRowsAtTopLag: good.length,
    pitchPx: topLag, pitchHistogramTop5: sorted.map(([l, c]) => ({ lagPx: Number(l), rows: c })),
    rRange: good.length ? [Math.min(...good.map((g) => g.r)), Math.max(...good.map((g) => g.r))] : [],
    spanPx, stripesAcrossSpan: +(spanPx / topLag).toFixed(1),
    lumMean: +meanAvg.toFixed(1),
    rippleStd: +stdAvg.toFixed(2),
    rippleStdPctOfMean: +((stdAvg / meanAvg) * 100).toFixed(2),
    peakToPeakApproxPct: +((stdAvg / meanAvg) * 283).toFixed(1), // 正弦近似 ×2√2
  },
  slopeDirScan: colScan,
}, null, 1));
