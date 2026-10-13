// 一次性 branch 像素探针（3c 判读辅助——用后即删）
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decode(buf) {
  let pos = 8, w = 0, h = 0, ct = 0; const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
    else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat)); const bpp = ct === 6 ? 4 : 3; const stride = w * bpp;
  const out = Buffer.alloc(w * h * 3); const prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)]; const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0; let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < w; x++) {
      out[(y * w + x) * 3] = cur[x * bpp]; out[(y * w + x) * 3 + 1] = cur[x * bpp + 1]; out[(y * w + x) * 3 + 2] = cur[x * bpp + 2];
    }
    prev.set(cur);
  }
  return { width: w, height: h, data: out };
}
const dir = 'D:/3D-editor/docs/acceptance/t014/014.8/';
const a = decode(readFileSync(`${dir}empty.png`));
const b = decode(readFileSync(`${dir}baseline.png`));
let minX = 1e9, minY = 1e9, maxX = -1, maxY = -1; const pts = [];
for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
  const i = (y * a.width + x) * 3;
  const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
  if (d < 10) continue;
  const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2]; const mean = (r + g + bl) / 3;
  if (bl - r > 20 && bl >= g) continue;
  if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
  const isGreen = g > r + 8 && g > bl + 8; const isRed = r - g >= 30 && mean > 80; const isBright = mean > 120;
  if (!isGreen && !isRed && !isBright) pts.push([r, g, bl, x, y]);
}
console.log('bbox', minX, minY, maxX, maxY, 'branch n=', pts.length);
let sr = 0, sg = 0, sb = 0; for (const p of pts) { sr += p[0]; sg += p[1]; sb += p[2]; }
console.log('branch mean rgb', (sr / pts.length).toFixed(1), (sg / pts.length).toFixed(1), (sb / pts.length).toFixed(1));
const ys = pts.map((p) => p[4]).sort((u, v) => u - v);
console.log('branch y p10/p50/p90:', ys[Math.floor(ys.length * 0.1)], ys[Math.floor(ys.length * 0.5)], ys[Math.floor(ys.length * 0.9)], 'frame h', a.height);
// 绿支像素 y 分布（丛体带 vs 地面带）
const greens = [];
for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
  const i = (y * a.width + x) * 3;
  const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
  if (d < 10) continue;
  const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
  if (bl - r > 20 && bl >= g) continue;
  if (g > r + 8 && g > bl + 8) greens.push(y);
}
greens.sort((u, v) => u - v);
console.log('green y p10/p50/p90:', greens[Math.floor(greens.length * 0.1)], greens[Math.floor(greens.length * 0.5)], greens[Math.floor(greens.length * 0.9)]);
