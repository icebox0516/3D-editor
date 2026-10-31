// 色族 50px 瓦片热图（取证辅助）：某色族在帧内的空间集中度 → 定位卡位。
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
const [placedPath, basePath, famName] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath)); const base = decodePng(readFileSync(basePath));
const FAMS = {
  red: (r, g, b) => r > 90 && r - g > 30 && r - b > 45,
  blue: (r, g, b) => b > 90 && b - r > 30 && b - g > 18,
  teal: (r, g, b) => g - r > 25 && b - r > 25 && Math.abs(g - b) < 45,
  yellow: (r, g, b) => r > 150 && g > 120 && r - b > 55 && g - b > 35,
  green: (r, g, b) => g - r > 22 && g - b > 14,
};
const ok = FAMS[famName];
const T = 50;
const tiles = new Map();
for (let y = 66; y <= 998; y += 2) for (let x = 308; x <= 1600; x += 2) {
  const p1 = img.get(x, y), p2 = base.get(x, y);
  if (!(Math.abs(p1[0] - p2[0]) > 25 || Math.abs(p1[1] - p2[1]) > 25 || Math.abs(p1[2] - p2[2]) > 25)) continue;
  if (ok(p1[0], p1[1], p1[2])) {
    const k = `${(x / T) | 0},${(y / T) | 0}`;
    tiles.set(k, (tiles.get(k) || 0) + 1);
  }
}
const sorted = [...tiles.entries()].sort((a, b) => b[1] - a[1]);
const total = sorted.reduce((s, [, n]) => s + n, 0);
console.log(`${placedPath} ${famName}: total=${total} (x2 采样), top tiles:`);
for (const [k, n] of sorted.slice(0, 12)) console.log(`  tile(${k.split(',').map((v) => v * T).join(',')}) n=${n}`);
