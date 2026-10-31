// 暖色像素扫描（尾灯判读辅助）：diff 掩码内 r 领先像素（含暗红）的空间分布，排除 HUD 区。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8); const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break; pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4; const raw = inflateSync(Buffer.concat(idat)); const stride = width * bpp; const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) { const f = raw[y * (stride + 1)]; const rs = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) { const i = rs + x; const a = x >= bpp ? out[y * stride + x - bpp] : 0; const b = y > 0 ? out[(y - 1) * stride + x] : 0; const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0; let v = raw[i];
      if (f === 1) v = (v + a) & 0xff; else if (f === 2) v = (v + b) & 0xff; else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff; }
      out[y * stride + x] = v; } }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}
const [placedPath, basePath] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath)); const base = decodePng(readFileSync(basePath));
const pts = [];
for (let y = 150; y <= 920; y += 2) for (let x = 400; x <= 1380; x += 2) {
  const p1 = img.get(x, y), p2 = base.get(x, y);
  if (!(Math.abs(p1[0] - p2[0]) > 20 || Math.abs(p1[1] - p2[1]) > 20 || Math.abs(p1[2] - p2[2]) > 20)) continue;
  const [r, g, b] = p1;
  if (r > 45 && r - g > 14 && r - b > 18) pts.push([x, y, r, g, b]);
}
console.log(placedPath, 'warm px:', pts.length);
const T = 60; const tiles = new Map();
for (const [x, y] of pts) { const k = `${(x / T) | 0},${(y / T) | 0}`; tiles.set(k, (tiles.get(k) || 0) + 1); }
console.log([...tiles.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([k, n]) => `(${k.split(',').map((v) => v * T).join(',')})=${n}`).join(' '));
console.log('samples:', pts.sort((a, b) => (b[0] - b[2]) - (a[0] - a[2])).slice(0, 8).map((p) => `(${p[0]},${p[1]})rgb(${p[2]},${p[3]},${p[4]})`).join(' '));
