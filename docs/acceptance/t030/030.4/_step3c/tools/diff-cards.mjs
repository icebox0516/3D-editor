// T030.4 Step 3c 双帧差分仲裁（default ∥ powder 同 seed 同机位——双卡几何恒等 F5
// ⇒ 差分 = 纯秆色层信号；powder 幼相白粉净差的像素级仲裁位）：
// 统计差分像素（d ≥ 10）总量 / 均值色差向量（ΔRGB 方向 = 混龄绿秆 → 白粉幼秆应亮端抬升
// 且白粉低饱和保持（g−r 趋 0））/ bbox 分布（应全落秆区——叶幕零差）。
// 用法：node diff-cards.mjs <default.png> <powder.png>
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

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
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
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
  return { width, height, data: out };
}

const [fileA, fileB] = process.argv.slice(2);
const a = decodePng(readFileSync(fileA));
const b = decodePng(readFileSync(fileB));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let diff = 0, dR = 0, dG = 0, dB = 0;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
// 叶幕区差分（差分像素落在帧上半 = 叶幕高度带的——应趋零；秆区 = 全高）
let upper = 0, lower = 0;
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    diff++;
    dR += b.data[i] - a.data[i];
    dG += b.data[i + 1] - a.data[i + 1];
    dB += b.data[i + 2] - a.data[i + 2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (y < a.height / 2) upper++; else lower++;
  }
}
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  diffPx: diff,
  meanDeltaRGB: diff > 0 ? [
    Number((dR / diff).toFixed(1)),
    Number((dG / diff).toFixed(1)),
    Number((dB / diff).toFixed(1)),
  ] : null,
  bbox: diff > 0 ? { minX, minY, maxX, maxY } : null,
  upperHalfPx: upper,
  lowerHalfPx: lower,
}, null, 2));
