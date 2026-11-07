// T028.4 数值色网格：每 120px 块均 rgb 十六进制——瓦面/天空/木构的数值判读定位。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, w = 0, h = 0, ct = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = ct === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const out = Buffer.alloc(h * stride);
  let p = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[p++];
    const rw = raw.subarray(p, p + stride); p += stride;
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev ? prev[x] : 0, c = x >= bpp && prev ? prev[x - bpp] : 0;
      let v = rw[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
  }
  return { w, h, bpp, data: out };
}

const img = decodePng(readFileSync(process.argv[2]));
const block = Number(process.argv[3] ?? 120);
const hx = (v) => Math.round(v).toString(16).padStart(2, '0');
console.log('file', process.argv[2], 'block', block);
for (let y = Math.floor(block / 2); y < img.h; y += block) {
  const cells = [];
  for (let x = Math.floor(block / 2); x < img.w; x += block) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let dy = -block / 2; dy < block / 2; dy += 4) {
      for (let dx = -block / 2; dx < block / 2; dx += 4) {
        const px = Math.round(x + dx), py = Math.round(y + dy);
        if (px < 0 || px >= img.w || py < 0 || py >= img.h) continue;
        const i = (py * img.w + px) * img.bpp;
        r += img.data[i]; g += img.data[i + 1]; b += img.data[i + 2]; n++;
      }
    }
    if (n) cells.push(hx(r / n) + hx(g / n) + hx(b / n));
  }
  console.log(String(y).padStart(4), cells.join(' '));
}
