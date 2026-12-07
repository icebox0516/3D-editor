// 临时（收尾删除）：逐行均值剖面。用法：node temp/office-profile.mjs <png> x0 x1 y0 y1 [step]
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
const [file, X0, X1, Y0, Y1, S = '1'] = process.argv.slice(2);
const buf = readFileSync(file);
let o = 8, w = 0, h = 0, ct = 0; const idat = [];
while (o < buf.length) { const len = buf.readUInt32BE(o); const t = buf.toString('ascii', o + 4, o + 8); const d = buf.subarray(o + 8, o + 8 + len);
  if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; } else if (t === 'IDAT') idat.push(d); else if (t === 'IEND') break; o += 12 + len; }
const bpp = ct === 6 ? 4 : 3; const raw = inflateSync(Buffer.concat(idat)); const stride = w * bpp; const px = Buffer.alloc(h * stride); let pos = 0;
for (let y = 0; y < h; y++) { const f = raw[pos++]; const rs = y * stride; for (let x = 0; x < stride; x++) { const l = x >= bpp ? px[rs + x - bpp] : 0; const u = y > 0 ? px[rs - stride + x] : 0; const ul = y > 0 && x >= bpp ? px[rs - stride + x - bpp] : 0; const v = raw[pos + x]; let r;
  if (f === 0) r = v; else if (f === 1) r = v + l; else if (f === 2) r = v + u; else if (f === 3) r = v + ((l + u) >> 1); else { const p = l + u - ul; const pa = Math.abs(p - l); const pb = Math.abs(p - u); const pc = Math.abs(p - ul); r = v + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); } px[rs + x] = r & 0xff; } pos += stride; }
const x0 = +X0, x1 = +X1, y0 = +Y0, y1 = +Y1, step = +S;
for (let y = y0; y < y1; y += step) { let n = 0; const s = [0, 0, 0]; for (let x = x0; x < x1; x++) { const i = y * stride + x * bpp; s[0] += px[i]; s[1] += px[i + 1]; s[2] += px[i + 2]; n++; }
  console.log(String(y).padStart(4), s.map((v) => String(Math.round(v / n)).padStart(3)).join(' ')); }
