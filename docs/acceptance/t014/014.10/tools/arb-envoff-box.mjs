// T014.10 修复轮 3 env-off 仲裁：以页坐标为中心的矩形窗读取（截图页坐标系）
// ——hug 正对帧中心窗分类（warm/cool/green/black/sky/other + 全窗均值 + 白轴窗）。
// 用法：node arb-envoff-box.mjs <png> <centerX> <centerY> <halfSize>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 3);
  const prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < width; x++) {
      out[(y * width + x) * 3] = cur[x * bpp];
      out[(y * width + x) * 3 + 1] = cur[x * bpp + 1];
      out[(y * width + x) * 3 + 2] = cur[x * bpp + 2];
    }
    prev.set(cur);
  }
  return { width, height, data: out };
}

const [file, cx, cy, half] = process.argv.slice(2);
const img = decodePng(readFileSync(file));
const x0 = Math.max(0, +cx - +half), x1 = Math.min(img.width, +cx + +half);
const y0 = Math.max(0, +cy - +half), y1 = Math.min(img.height, +cy + +half);
const cls = { black: { n: 0, r: 0, g: 0, b: 0 }, warm: { n: 0, r: 0, g: 0, b: 0 }, cool: { n: 0, r: 0, g: 0, b: 0 }, green: { n: 0, r: 0, g: 0, b: 0 }, sky: { n: 0, r: 0, g: 0, b: 0 }, other: { n: 0, r: 0, g: 0, b: 0 } };
let white = 0, wr = 0, wg = 0, wb = 0, tr = 0, tg = 0, tb = 0, n = 0;
for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
  const i = (y * img.width + x) * 3;
  const r = img.data[i], g = img.data[i + 1], b = img.data[i + 2];
  const mean = (r + g + b) / 3;
  tr += r; tg += g; tb += b; n++;
  let k;
  if (b - r > 20 && b >= g && mean >= 100) k = 'sky';
  else if (mean < 30) k = 'black';
  else if (g > r + 8 && g > b + 8) k = 'green';
  else if (r - b >= 8) k = 'warm';
  else if (b - r >= 8) k = 'cool';
  else k = 'other';
  cls[k].n++; cls[k].r += r; cls[k].g += g; cls[k].b += b;
  if (mean >= 185 && Math.max(r, g, b) - Math.min(r, g, b) <= 75) { white++; wr += r; wg += g; wb += b; }
}
const m3 = (c) => (c.n ? [Math.round(c.r / c.n), Math.round(c.g / c.n), Math.round(c.b / c.n)] : null);
console.log(JSON.stringify({
  frame: file.split(/[\\/]/).pop(), box: `${x0},${y0}-${x1},${y1}`,
  boxMean: n ? [Math.round(tr / n), Math.round(tg / n), Math.round(tb / n)] : null,
  classes: Object.fromEntries(Object.entries(cls).map(([k, c]) => [k, { n: c.n, mean: m3(c) }])),
  whiteWindow: { n: white, mean: white ? [Math.round(wr / white), Math.round(wg / white), Math.round(wb / white)] : null },
}, null, 1));
