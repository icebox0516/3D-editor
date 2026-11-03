// T027.5 主代理终审独立复核 v3（完整 PNG 滤波重建 + 内方/外环二分——与 _judge.mjs 径向三带实现独立）
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decode(buf) {
  let pos = 8, w = 0, h = 0, ct = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const d = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    else if (type === 'IDAT') idat.push(d);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = ct === 2 ? 3 : 4, stride = w * bpp;
  const out = new Uint8Array(w * h * bpp);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    const row = y * stride, prev = (y - 1) * stride, src = y * (stride + 1) + 1;
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? out[row + i - bpp] : 0;
      const b = y > 0 ? out[prev + i] : 0;
      const c = i >= bpp && y > 0 ? out[prev + i - bpp] : 0;
      let v = raw[src + i];
      if (f === 1) v += a; else if (f === 2) v += b;
      else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      out[row + i] = v & 0xff;
    }
  }
  const px = (x, y) => { const i = (y * w + x) * bpp; return [out[i], out[i + 1], out[i + 2]]; };
  return { w, h, px };
}
function stats(file, bx, by, bw, bh) {
  const { px } = decode(readFileSync(file));
  const x0 = bx, y0 = by, x1 = bx + bw, y1 = by + bh;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const ix = (x1 - x0) * 0.30, iy = (y1 - y0) * 0.30;
  let inN = 0, inM = 0, outN = 0, outM = 0;
  for (let y = y0 + 3; y < y1 - 3; y++) for (let x = x0 + 3; x < x1 - 3; x++) {
    const [r, g, b] = px(x, y);
    const moss = g - b >= 6;
    if (Math.abs(x - cx) < ix && Math.abs(y - cy) < iy) { inN++; if (moss) inM++; }
    else { outN++; if (moss) outM++; }
  }
  return { innerPct: (100 * inM / inN).toFixed(1), outerPct: (100 * outM / outN).toFixed(1) };
}
const dir = 'docs/acceptance/t027/027.5/frames/step4/';
for (const [name, bx, by, bw, bh, mf, df] of [
  ['slot0', 812, 372, 284, 334, 'moss-exclusion-slot0-top.png', 'default-exclusion-slot0-top.png'],
  ['slot5', 866, 452, 178, 166, 'moss-exclusion-slot5-top.png', 'default-exclusion-slot5-top.png'],
]) {
  console.log(name, 'moss   ', JSON.stringify(stats(dir + mf, bx, by, bw, bh)));
  console.log(name, 'default', JSON.stringify(stats(dir + df, bx, by, bw, bh)));
}
