// T014.10R Step 3b-1 瓣内纯区读数（step3a-summary 同口径）：18cm hug 帧中心
// 600×600 裁剪——白轴窗（mean≥185 ∧ spread≤75——coverage-gardenia.mjs 白花主轴
// 同阈）计数 + 均值 + b−r；亮带（mean≥150 ∧ spread≤75）warm/cool 支分类
// （warm r−bl≥−4 / cool bl−r≥5——arb-cards-diff.mjs 同阈）。
// 判读输入：目标 b−r 从 step3a 的 +38.4 收敛到 ≤ +15 方向（白锚 r−b +12 方向带），
// 白轴窗 mean 不降出窗（≥185）。
// 用法：node step3b1-purezone.mjs <hug-frame.png>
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

const [file] = process.argv.slice(2);
const img = decodePng(readFileSync(file));
const S = 600;
const x0 = Math.floor(img.width / 2 - S / 2), y0 = Math.floor(img.height / 2 - S / 2);
let wwN = 0, wwR = 0, wwG = 0, wwB = 0;
let bzN = 0, bzR = 0, bzG = 0, bzB = 0, warm = 0, cool = 0;
for (let y = y0; y < y0 + S; y++) {
  for (let x = x0; x < x0 + S; x++) {
    const i = (y * img.width + x) * 3;
    const r = img.data[i], g = img.data[i + 1], b = img.data[i + 2];
    const mean = (r + g + b) / 3;
    const spread = Math.max(r, g, b) - Math.min(r, g, b);
    if (mean >= 185 && spread <= 75) { wwN++; wwR += r; wwG += g; wwB += b; }
    if (mean >= 150 && spread <= 75) {
      bzN++; bzR += r; bzG += g; bzB += b;
      if (r - b >= -4) warm++;
      else if (b - r >= 5) cool++;
    }
  }
}
const m3 = (n, r, g, b) => n ? [Number((r / n).toFixed(1)), Number((g / n).toFixed(1)), Number((b / n).toFixed(1))] : null;
const wwMean = m3(wwN, wwR, wwG, wwB);
const bzMean = m3(bzN, bzR, bzG, bzB);
console.log(JSON.stringify({
  frame: file.split(/[\\/]/).pop(),
  centerCrop: `${S}x${S}@(${x0},${y0})`,
  whiteWindow: { n: wwN, mean: wwMean, meanLuma: wwN ? Number(((wwR + wwG + wwB) / (3 * wwN)).toFixed(1)) : null, bMinusR: wwMean ? Number((wwMean[2] - wwMean[0]).toFixed(1)) : null },
  brightZone: { n: bzN, mean: bzMean, bMinusR: bzMean ? Number((bzMean[2] - bzMean[0]).toFixed(1)) : null, warm, cool },
  step3a_ref: { whiteWindow: { n: 169464, mean: [192, 208, 230], meanLuma: 210, bMinusR: 38.4 }, warm: 0, cool: '全量' },
}, null, 1));
