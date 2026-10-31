// 色族统计（取证辅助）：diff 掩码内按色族计数（白/黑/灰/银/红/蓝/绿/黄/米）。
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
const [placedPath, basePath, x0s, y0s, x1s, y1s] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath)); const base = decodePng(readFileSync(basePath));
const [X0, Y0, X1, Y1] = [+x0s, +y0s, +x1s, +y1s];
const fam = { white: 0, silver: 0, gray: 0, black: 0, red: 0, blue: 0, green: 0, yellow: 0, beige: 0, other: 0 };
let n = 0;
for (let y = Y0; y <= Y1; y += 2) for (let x = X0; x <= X1; x += 2) {
  const p1 = img.get(x, y), p2 = base.get(x, y);
  if (!(Math.abs(p1[0] - p2[0]) > 25 || Math.abs(p1[1] - p2[1]) > 25 || Math.abs(p1[2] - p2[2]) > 25)) continue;
  n++;
  const [r, g, b] = p1; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const sat = mx - mn; const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (r > 80 && r - g > 35 && r - b > 35) fam.red++;
  else if (b > 70 && b - r > 25 && b - g > 15) fam.blue++;
  else if (g > 80 && g - r > 20 && g - b > 12) fam.green++;
  else if (r > 150 && g > 120 && b < 120 && r - b > 60 && g - b > 40) fam.yellow++;
  else if (r > 130 && g > 105 && r - b > 30 && Math.abs(r - g) < 45 && b < 150) fam.beige++;
  else if (lum < 55) fam.black++;
  else if (lum > 205 && sat < 28) fam.white++;
  else if (lum > 165 && sat < 30) fam.silver++;
  else if (sat < 30) fam.gray++;
  else fam.other++;
}
console.log(placedPath, 'mask px:', n, Object.entries(fam).map(([k, v]) => `${k}:${v}(${(v / n * 100).toFixed(1)}%)`).join(' '));
