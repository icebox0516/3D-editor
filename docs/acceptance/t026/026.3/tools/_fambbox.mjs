// 色族 bbox（取证辅助）：diff 掩码内各色族像素的包围盒 + 计数 → 卡链逐卡存在性与位置。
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
const fams = {
  red: (r, g, b) => r > 80 && r - g > 35 && r - b > 35,
  blue: (r, g, b) => b > 70 && b - r > 25 && b - g > 15,
  green: (r, g, b) => g > 80 && g - r > 20 && g - b > 12,
  yellow: (r, g, b) => r > 150 && g > 120 && b < 130 && r - b > 55 && g - b > 35,
  black: (r, g, b) => r < 55 && g < 55 && b < 55,
  white: (r, g, b) => r > 195 && g > 205 && b > 215 && b - r < 50 && r - b < 25,
};
const boxes = {}; for (const k of Object.keys(fams)) boxes[k] = null;
for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) {
  const p1 = img.get(x, y), p2 = base.get(x, y);
  if (!(Math.abs(p1[0] - p2[0]) > 25 || Math.abs(p1[1] - p2[1]) > 25 || Math.abs(p1[2] - p2[2]) > 25)) continue;
  for (const [k, ok] of Object.entries(fams)) {
    if (ok(p1[0], p1[1], p1[2])) {
      const b = (boxes[k] ||= { n: 0, x0: 1e9, y0: 1e9, x1: -1, y1: -1 });
      b.n++; if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y;
    }
  }
}
console.log(placedPath);
for (const [k, b] of Object.entries(boxes)) {
  if (!b || b.n < 120) console.log(`  ${k}: n=${b ? b.n : 0} (below threshold)`);
  else console.log(`  ${k}: n=${b.n} bbox=(${b.x0},${b.y0})-(${b.x1},${b.y1}) ${b.x1 - b.x0 + 1}x${b.y1 - b.y0 + 1}`);
}
