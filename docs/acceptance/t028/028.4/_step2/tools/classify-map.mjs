// T028.4 粗粒度色块图：每 40px 块均 rgb → 分类字符图（S 天空 / T 瓦面 / W 木构 /
// G 地面 / . 其他），输出坐标网格——瓦面窗口的确定性定位（不依赖 VLM）。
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
const block = 40;
const cols = Math.floor(img.w / block), rows = Math.floor(img.h / block);
const lines = [];
for (let by = 0; by < rows; by++) {
  let line = String(by * block).padStart(4) + ' ';
  for (let bx = 0; bx < cols; bx++) {
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = by * block; y < by * block + block; y += 4) {
      for (let x = bx * block; x < bx * block + block; x += 4) {
        const i = (y * img.w + x) * img.bpp;
        r += img.data[i]; g += img.data[i + 1]; b += img.data[i + 2]; n++;
      }
    }
    r /= n; g /= n; b /= n;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    let ch = '.';
    if (b > r + 12 && lum > 150) ch = 'S'; // 天空亮蓝
    else if (b > r + 6 && lum <= 150) ch = 'T'; // 瓦面（青灰暗蓝）
    else if (r > b + 12 && r > 70 && r < 190) ch = 'W'; // 木构（棕红）
    else if (lum >= 150) ch = 's'; // 亮非天空
    else ch = 'G'; // 地面/暗部
    line += ch;
  }
  lines.push(line);
}
console.log(['file', process.argv[2], 'block', block].join(' '));
console.log('     ' + Array.from({ length: cols }, (_, i) => (i % 5 === 0 ? '|' : ' ')).join(''));
for (const l of lines) console.log(l);
console.log('     ' + Array.from({ length: cols }, (_, i) => (i % 5 === 0 ? String(i * block).padStart(4, 1).slice(0, 4) : '    ')).join(''));
