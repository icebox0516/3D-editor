/** 帧互异性快检（baseline vs 各帧——d≥10 像素计数非零即互异；030.5 帧清单口径） */
import { readFileSync, readdirSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0; const idat = [];
  while (pos < buf.length) { const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8); const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; } else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break; pos += 12 + len; }
  const raw = inflateSync(Buffer.concat(idat)); const bpp = colorType === 6 ? 4 : 3; const stride = width * bpp;
  const out = Buffer.alloc(width * height * 3); const prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) { const filter = raw[y * (stride + 1)]; const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)); const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) { const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0; let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      cur[i] = v & 0xff; }
    for (let x = 0; x < width; x++) { out[(y * width + x) * 3] = cur[x * bpp]; out[(y * width + x) * 3 + 1] = cur[x * bpp + 1]; out[(y * width + x) * 3 + 2] = cur[x * bpp + 2]; }
    prev.set(cur); }
  return { width, height, data: out };
}
const base = decodePng(readFileSync('frames/3c-baseline-default.png'));
for (const f of readdirSync('frames').sort()) {
  if (f === '3c-baseline-default.png') continue;
  const b = decodePng(readFileSync(`frames/${f}`));
  let diff = 0;
  for (let i = 0; i < base.data.length; i += 3) {
    const d = Math.abs(base.data[i] - b.data[i]) + Math.abs(base.data[i + 1] - b.data[i + 1]) + Math.abs(base.data[i + 2] - b.data[i + 2]);
    if (d >= 10) diff++;
  }
  console.log(`${f}: diffPx=${diff}`);
}
