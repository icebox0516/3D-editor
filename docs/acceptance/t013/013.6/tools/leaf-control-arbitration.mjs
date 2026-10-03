// T013.6 Step 4 叶形对照组仲裁（013.5 对照组仲裁法）：micromalus near-foliage-5m
// 绿峰 4× 裁剪 vs spectabilis（已验收）013.5 near-foliage-5m 绿峰 4× 裁剪——同协议
// 同工具对照，判「矩形薄片」读向是否两帧同款（= 家族基线组合伪缺陷）或本资产独有。
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat));
  const bpp = colorType === 6 ? 4 : 3;
  const stride = width * bpp;
  const out = Buffer.alloc(width * height * 3);
  const prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < width; x++) {
      out[(y * width + x) * 3] = cur[x * bpp];
      out[(y * width + x) * 3 + 1] = cur[x * bpp + 1];
      out[(y * width + x) * 3 + 2] = cur[x * bpp + 2];
    }
    prev.set(cur);
  }
  return { width, height, rgb: out };
}
const CRC_TABLE = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return t; })();
function crc32(buf) { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type, data) { const out = Buffer.alloc(12 + data.length); out.writeUInt32BE(data.length, 0); out.write(type, 4, 'ascii'); data.copy(out, 8); out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length); return out; }
function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) { raw[y * (width * 3 + 1)] = 0; rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3); }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const isGreen = (r, g, b) => g > r + 8 && g > b + 8;

function run(inPath, outName) {
  const img = decodePng(readFileSync(inPath));
  const { width: W, height: H } = img;
  const CELL = 64;
  const cells = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    if (isGreen(img.rgb[i], img.rgb[i + 1], img.rgb[i + 2])) {
      const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0);
      cells.set(k, (cells.get(k) || 0) + 1);
    }
  }
  const [k0, n] = [...cells.entries()].sort((a, b) => b[1] - a[1])[0];
  const cx = ((k0 % 1000) + 0.5) * CELL, cy = (((k0 / 1000) | 0) + 0.5) * CELL;
  const w = 180, h = 120, scale = 4;
  const x0 = Math.max(0, Math.min(W - w, Math.round(cx - w / 2)));
  const y0 = Math.max(0, Math.min(H - h, Math.round(cy - h / 2)));
  const out = Buffer.alloc(w * scale * h * scale * 3);
  for (let y = 0; y < h * scale; y++) for (let x = 0; x < w * scale; x++) {
    const src = ((y0 + ((y / scale) | 0)) * W + x0 + ((x / scale) | 0)) * 3;
    const dst = (y * w * scale + x) * 3;
    out[dst] = img.rgb[src]; out[dst + 1] = img.rgb[src + 1]; out[dst + 2] = img.rgb[src + 2];
  }
  writeFileSync(`docs/acceptance/t013/013.6/${outName}`, encodePng(w * scale, h * scale, out));
  console.log(`${outName}: green peak (${cx},${cy}) n=${n} → src(${x0},${y0}) ${w}x${h} @4x  [src=${inPath}]`);
}

run('docs/acceptance/t013/013.6/near-foliage-5m.png', 'arb-leaf-micro-5m-4x.png');
run('docs/acceptance/t013/013.5/near-foliage-5m.png', 'arb-leaf-spectabilis-control-4x.png');
