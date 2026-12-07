// 临时（收尾删除）：截图取样框内暖色占比（判据与 tests/e2e/office-buildings.spec.ts 的 warmRatio 相同：
// r > 150 且 r − b > 24 且 r ≥ g）。用法：node temp/office-warm.mjs <png> name:x0,y0,x1,y1 ...
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
const [file, ...specs] = process.argv.slice(2);
const buf = readFileSync(file);
let o = 8, w = 0, h = 0, ct = 0; const idat = [];
while (o < buf.length) { const len = buf.readUInt32BE(o); const t = buf.toString('ascii', o + 4, o + 8); const d = buf.subarray(o + 8, o + 8 + len);
  if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; } else if (t === 'IDAT') idat.push(d); else if (t === 'IEND') break; o += 12 + len; }
const bpp = ct === 6 ? 4 : 3; const raw = inflateSync(Buffer.concat(idat)); const stride = w * bpp; const px = Buffer.alloc(h * stride); let pos = 0;
for (let y = 0; y < h; y++) { const f = raw[pos++]; const rs = y * stride; for (let x = 0; x < stride; x++) { const l = x >= bpp ? px[rs + x - bpp] : 0; const u = y > 0 ? px[rs - stride + x] : 0; const ul = y > 0 && x >= bpp ? px[rs - stride + x - bpp] : 0; const v = raw[pos + x]; let r;
  if (f === 0) r = v; else if (f === 1) r = v + l; else if (f === 2) r = v + u; else if (f === 3) r = v + ((l + u) >> 1); else { const p = l + u - ul; const pa = Math.abs(p - l); const pb = Math.abs(p - u); const pc = Math.abs(p - ul); r = v + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); } px[rs + x] = r & 0xff; } pos += stride; }
for (const spec of specs) {
  const [name, box] = spec.split(':'); const [x0, y0, x1, y1] = box.split(',').map(Number);
  let n = 0; let warm = 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const i = y * stride + x * bpp; const r = px[i]; const g = px[i + 1]; const b = px[i + 2];
    n++; if (r > 150 && r - b > 24 && r >= g) warm++;
  }
  console.log(`${name.padEnd(12)} warm=${warm}/${n} ratio=${(warm / n).toFixed(4)} box ${box}`);
}
