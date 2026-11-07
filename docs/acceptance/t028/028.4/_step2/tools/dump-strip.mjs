// T028.4 临时像素转储：水平/竖直条带亮度序列 + 象限色样（俯视帧判读用）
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
const lum = (x, y) => {
  const i = (Math.round(y) * img.w + Math.round(x)) * img.bpp;
  return Math.round(0.2126 * img.data[i] + 0.7152 * img.data[i + 1] + 0.0722 * img.data[i + 2]);
};
const rgb = (x, y) => {
  const i = (Math.round(y) * img.w + Math.round(x)) * img.bpp;
  return [img.data[i], img.data[i + 1], img.data[i + 2]].join(',');
};
const strip = (label, seq) => console.log(label, seq.map((v) => v.toString(16).padStart(2, '0')).join(' '));

strip('row y=300 x880-943 :', Array.from({ length: 64 }, (_, k) => lum(880 + k, 300)));
strip('row y=200 x800-863 :', Array.from({ length: 64 }, (_, k) => lum(800 + k, 200)));
strip('col x=960 y460-523 :', Array.from({ length: 64 }, (_, k) => lum(960, 460 + k)));
strip('col x=1150 y300-363:', Array.from({ length: 64 }, (_, k) => lum(1150, 300 + k)));
console.log('quads rgb  TL', rgb(700, 340), ' TR', rgb(1220, 340), ' BL', rgb(700, 740), ' BR', rgb(1220, 740), ' C', rgb(960, 540));
