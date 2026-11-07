// T028.4 Step 2 瓦垄条纹像素量化探针 v3：VLM 定位屋面坡面 bbox → bbox 内逐行
// 自相关（lag 8–120）+ 明度调制幅度 → 垄距 px/条纹数/对比度；bbox 内列向亮度
// 剖面扫搭接缝行与垂脊暗带。纯 Node（zlib inflate + unfilter）。
// 用法：node pixel-probe.mjs <png> <x0> <y0> <x1> <y1>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8;
  let width = 0, height = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      colorType = data[9];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  let p = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[p++];
    const row = raw.subarray(p, p + stride); p += stride;
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0;
      const b = prev ? prev[x] : 0;
      const c = x >= bpp && prev ? prev[x - bpp] : 0;
      let v = row[x];
      if (filter === 1) v += a; else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
  }
  return { width, height, bpp, data: out };
}

const [file, X0, Y0, X1, Y1] = process.argv.slice(2);
const [x0, y0, x1, y1] = [Number(X0), Number(Y0), Number(X1), Number(Y1)];
const img = decodePng(readFileSync(file));
const rgb = (x, y) => {
  const i = (y * img.width + x) * img.bpp;
  return [img.data[i], img.data[i + 1], img.data[i + 2]];
};
const lumOf = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

// ── 逐行自相关（bbox 内）────────────────────────────────────────────
const rows = [];
for (let y = y0; y <= y1; y++) {
  const xs = [];
  for (let x = x0; x <= x1; x++) xs.push(lumOf(rgb(x, y)));
  const n = xs.length;
  const mean = xs.reduce((a, v) => a + v, 0) / n;
  const c = xs.map((v) => v - mean);
  let best = { lag: 0, r: 0 };
  for (let lag = 8; lag <= Math.min(120, Math.floor(n / 3)); lag++) {
    let num = 0, d1 = 0, d2 = 0;
    for (let x = 0; x + lag < n; x++) { num += c[x] * c[x + lag]; d1 += c[x] ** 2; d2 += c[x + lag] ** 2; }
    const r = num / (Math.sqrt(d1 * d2) + 1e-9);
    if (r > best.r) best = { lag, r: +r.toFixed(2) };
  }
  const sm = xs.map((_, i) => (xs[Math.max(0, i - 1)] + xs[i] + xs[Math.min(n - 1, i + 1)]) / 3);
  rows.push({ y, meanLum: +mean.toFixed(0), lag: best.lag, r: best.r, mod: +((Math.max(...sm) - Math.min(...sm)) / (mean + 1e-9)).toFixed(3) });
}
const strong = rows.filter((r) => r.r >= 0.35);
const lagHist = {};
for (const r of strong) lagHist[r.lag] = (lagHist[r.lag] ?? 0) + 1;
const top = Object.entries(lagHist).sort((a, b) => b[1] - a[1])[0] ?? ['0', 0];
const good = strong.filter((r) => Math.abs(r.lag - Number(top[0])) <= 1);
const w = x1 - x0 + 1;

// ── 列向亮度剖面（bbox 中列带 ±12px）→ 搭接缝行周期 ────────────────────
const colX = Math.floor((x0 + x1) / 2);
const colProf = [];
for (let y = y0; y <= y1; y++) {
  let s = 0, k = 0;
  for (let x = colX - 12; x <= colX + 12; x++) { s += lumOf(rgb(x, y)); k++; }
  colProf.push(+ (s / k).toFixed(1));
}
// 垂直自相关（列剖面，lag 6–140）
let seam = { lag: 0, r: 0 };
{
  const n = colProf.length;
  const mean = colProf.reduce((a, v) => a + v, 0) / n;
  const c = colProf.map((v) => v - mean);
  for (let lag = 6; lag <= Math.min(140, Math.floor(n / 3)); lag++) {
    let num = 0, d1 = 0, d2 = 0;
    for (let i = 0; i + lag < n; i++) { num += c[i] * c[i + lag]; d1 += c[i] ** 2; d2 += c[i + lag] ** 2; }
    const r = num / (Math.sqrt(d1 * d2) + 1e-9);
    if (r > seam.r) seam = { lag, r: +r.toFixed(2) };
  }
}

// ── 垂脊暗带：bbox 左右两端 12px vs 中心 1/3 均亮（行均）────────────────
const band = (bx0, bx1) => {
  let s = 0, k = 0;
  for (let y = y0; y <= y1; y++) for (let x = bx0; x < bx1; x++) { s += lumOf(rgb(x, y)); k++; }
  return +(s / Math.max(k, 1)).toFixed(1);
};
const third = Math.floor(w / 3);
const leftLum = band(x0, x0 + 12), midLum = band(x0 + third, x1 - third), rightLum = band(x1 - 12, x1);

console.log(JSON.stringify({
  file, bbox: [x0, y0, x1, y1],
  rowsTotal: rows.length, periodicRows: good.length,
  stripePitchPx: Number(top[0]),
  stripesAcrossBox: +(w / Number(top[0])).toFixed(1),
  rowR: good.length ? [Math.min(...good.map((r) => r.r)), Math.max(...good.map((r) => r.r))] : [],
  modulationAvg: good.length ? +(good.reduce((a, r) => a + r.mod, 0) / good.length).toFixed(3) : null,
  modulationRange: good.length ? [+Math.min(...good.map((r) => r.mod)).toFixed(3), +Math.max(...good.map((r) => r.mod)).toFixed(3)] : null,
  meanLumRange: good.length ? [Math.min(...good.map((r) => r.meanLum)), Math.max(...good.map((r) => r.meanLum))] : null,
  verticalPeriodicity: seam,
  hipBand: { leftEdge: leftLum, mid: midLum, rightEdge: rightLum, leftRatio: +(leftLum / midLum).toFixed(3), rightRatio: +(rightLum / midLum).toFixed(3) },
}, null, 2));
