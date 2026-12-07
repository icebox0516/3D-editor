// 临时（收尾删除）：缩略图 stats——不透明像素的逐通道均值/标准差、近白占比、色度（max−min），
// 口径同 tests/e2e/office-buildings.spec.ts 的 __officeLab.stats。用法：node temp/office-thumb-stats.mjs <png> ...
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let o = 8; let w = 0; let h = 0; let ct = 0;
  const idat = [];
  while (o < buf.length) {
    const len = buf.readUInt32BE(o);
    const t = buf.toString('ascii', o + 4, o + 8);
    const d = buf.subarray(o + 8, o + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); ct = d[9]; }
    else if (t === 'IDAT') idat.push(d);
    else if (t === 'IEND') break;
    o += 12 + len;
  }
  const bpp = ct === 6 ? 4 : ct === 2 ? 3 : ct === 0 ? 1 : 0;
  if (!bpp) throw new Error(`unsupported PNG color type ${ct}`);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = w * bpp;
  const px = Buffer.alloc(h * stride);
  let pos = 0;
  for (let y = 0; y < h; y++) {
    const f = raw[pos]; pos++;
    const rs = y * stride;
    for (let x = 0; x < stride; x++) {
      const l = x >= bpp ? px[rs + x - bpp] : 0;
      const u = y > 0 ? px[rs - stride + x] : 0;
      const ul = y > 0 && x >= bpp ? px[rs - stride + x - bpp] : 0;
      const v = raw[pos + x];
      let r;
      if (f === 0) r = v; else if (f === 1) r = v + l; else if (f === 2) r = v + u;
      else if (f === 3) r = v + ((l + u) >> 1);
      else { const p = l + u - ul; const pa = Math.abs(p - l); const pb = Math.abs(p - u); const pc = Math.abs(p - ul); r = v + (pa <= pb && pa <= pc ? l : pb <= pc ? u : ul); }
      px[rs + x] = r & 0xff;
    }
    pos += stride;
  }
  return { w, h, px, stride, bpp, ct };
}

for (const file of process.argv.slice(2)) {
  const img = decodePng(readFileSync(file));
  const sums = [0, 0, 0]; const squares = [0, 0, 0];
  let opaque = 0; let nearWhite = 0; let chromaSum = 0; let chromaMax = 0; let minLum = 255; let maxLum = 0;
  const hist = new Array(8).fill(0);
  for (let i = 0; i < img.px.length; i += img.bpp) {
    const a = img.bpp === 4 ? img.px[i + 3] : 255;
    if (a === 0) continue;
    opaque++;
    const c = [img.px[i], img.px[i + 1], img.px[i + 2]];
    for (let k = 0; k < 3; k++) { sums[k] += c[k]; squares[k] += c[k] * c[k]; }
    if (c[0] > 245 && c[1] > 245 && c[2] > 245) nearWhite++;
    const chroma = Math.max(...c) - Math.min(...c);
    chromaSum += chroma; if (chroma > chromaMax) chromaMax = chroma;
    const lum = Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]);
    if (lum < minLum) minLum = lum; if (lum > maxLum) maxLum = lum;
    hist[lum >> 5]++;
  }
  const mean = sums.map((s) => opaque ? s / opaque : 0);
  const std = squares.map((s, k) => opaque ? Math.sqrt(Math.max(0, s / opaque - mean[k] ** 2)) : 0);
  const name = file.split(/[\\/]/).pop();
  console.log(`${name.padEnd(28)} ${img.w}x${img.h} ct=${img.ct} opaque=${opaque}/${img.w * img.h} (${(opaque / (img.w * img.h) * 100).toFixed(1)}%)`);
  console.log(`  mean=RGB(${mean.map((v) => v.toFixed(1)).join(', ')})  std=(${std.map((v) => v.toFixed(1)).join(', ')})  B-R=${(mean[2] - mean[0]).toFixed(1)}  chroma mean/max=${(chromaSum / Math.max(opaque, 1)).toFixed(1)}/${chromaMax}  nearWhite=${(nearWhite / Math.max(opaque, 1) * 100).toFixed(1)}%  lum ${minLum}..${maxLum}`);
  console.log(`  lum hist (32/bucket): ${hist.map((v) => (v / Math.max(opaque, 1) * 100).toFixed(0) + '%').join(' ')}`);
}
