// T026.3 高度谱测量（取证辅助）：单件测量对 → 掩码内「强像素」行剖面（亮>185 或 暗<95）
// → 车体顶/底行（排除地面阴影裙边——阴影带内无强像素）→ 四车像素高对比（同机位）。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) {
      const i = rowStart + x;
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0;
      let v = raw[i];
      if (f === 1) v = (v + a) & 0xff;
      else if (f === 2) v = (v + b) & 0xff;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      }
      out[y * stride + x] = v;
    }
  }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

const placedPath = process.argv[2];
const basePath = process.argv[3];
const img = decodePng(readFileSync(placedPath));
const base = decodePng(readFileSync(basePath));
const X0 = 308, Y0 = 66, X1 = 1600, Y1 = 998;
const rows = [];
for (let y = Y0; y <= Y1; y++) {
  let strong = 0, mask = 0;
  for (let x = X0; x <= X1; x += 2) {
    const p1 = img.get(x, y), p2 = base.get(x, y);
    const isMask = Math.abs(p1[0] - p2[0]) > 18 || Math.abs(p1[1] - p2[1]) > 18 || Math.abs(p1[2] - p2[2]) > 18;
    if (isMask) {
      mask++;
      const lum = 0.299 * p1[0] + 0.587 * p1[1] + 0.114 * p1[2];
      if (lum > 185 || lum < 95) strong++;
    }
  }
  if (mask > 0) rows.push({ y, mask, strong });
}
const strongRows = rows.filter((r) => r.strong >= 3);
const top = strongRows[0], bottom = strongRows[strongRows.length - 1];
// 连续性检查（顶部/底部各取剖面）
console.log(`${placedPath}: strong rows ${top.y}-${bottom.y} = ${bottom.y - top.y + 1}px (mask rows ${rows[0].y}-${rows[rows.length - 1].y})`);
// 逐 20px 行剖面（强像素数），用于判读车顶/玻璃带/车轮位置
const prof = strongRows.filter((_, i) => i % 10 === 0).map((r) => `${r.y}:${r.strong}`).join(' ');
console.log('profile(every10th strong row) ' + prof);
