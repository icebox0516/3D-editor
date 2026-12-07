// 临时（收尾删除）：截图局部裁切 + 最近邻放大（主代理目视复核用，纯 Node 无依赖）。
// 用法（cwd = park-editor）：node temp/office-crop.mjs <png> <scale> <outPrefix> name:x0,y0,x1,y1 [name:x0,y0,x1,y1 ...]
// 输出 <outPrefix>-<name>.png
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';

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
  return { w, h, px, stride, bpp };
}

const CRC_TABLE = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}
function encodePng(w, h, rgb) {
  const stride = w * 3;
  const raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (stride + 1)] = 0; rgb.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

const [file, scaleArg, outPrefix, ...specs] = process.argv.slice(2);
const scale = Number(scaleArg);
const img = decodePng(readFileSync(file));
for (const spec of specs) {
  const bar = spec.indexOf(':');
  const name = spec.slice(0, bar);
  const [x0, y0, x1, y1] = spec.slice(bar + 1).split(',').map(Number);
  const cw = x1 - x0; const ch = y1 - y0;
  const out = Buffer.alloc(cw * scale * ch * scale * 3);
  for (let y = 0; y < ch * scale; y++) {
    const sy = y0 + Math.floor(y / scale);
    for (let x = 0; x < cw * scale; x++) {
      const sx = x0 + Math.floor(x / scale);
      const si = sy * img.stride + sx * img.bpp;
      const di = (y * cw * scale + x) * 3;
      out[di] = img.px[si]; out[di + 1] = img.px[si + 1]; out[di + 2] = img.px[si + 2];
    }
  }
  const target = `${outPrefix}-${name}.png`;
  writeFileSync(target, encodePng(cw * scale, ch * scale, out));
  console.log('crop ->', target);
}
