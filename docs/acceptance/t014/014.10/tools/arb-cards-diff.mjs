// T014.10 栀子双卡差分花像素仲裁（one-off 取证工具）：同机位同骨架同灯光下
// default 卡（1891 叶 + 14 花）vs foliage 卡（1905 叶，1:1 置换守恒）逐像素差分
// ——差分像素 = 花卡位及其伴生置换位的屏幕投影；再按 default 帧颜色落支分类：
//   · warmWhite（花可见读向）：mean ≥ 150 且 spread ≤ 75 且 r−bl ≥ −4
//     〔flowerWhite (246,243,234) r−bl +12 / bud (236,235,224) +12 / cream
//     (232,214,160) +72 全落；半影受光花 (≈180,178,172) 也落——阈值较 coverage
//     主窗降 185→150 以捕捉冠内受荫花〕；
//   · coolWhite（结构性背景读向）：同窗但 bl−r ≥ 5——含蓝天/雾白天（差分成因 =
//     卡置换改变遮挡缘的天空可见性）；
//   · green / other：绿支（g>r+8 && g>bl+8）/ 余项。
// 输出：差分像素总量 + 各支计数与均值 + 行带剖面（60px）——花人口分布带读向。
// 用法：node arb-cards-diff.mjs <default.png> <foliage.png>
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

const [defaultFile, foliageFile] = process.argv.slice(2);
const a = decodePng(readFileSync(defaultFile)); // default（含花）
const b = decodePng(readFileSync(foliageFile)); // foliage（纯叶）
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let diff = 0, warm = 0, cool = 0, green = 0, other = 0;
let wr = 0, wg = 0, wb = 0;
const bands = [];
let minY = a.height, maxY = 0;
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    diff++;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, warm: 0, cool: 0, green: 0, other: 0 };
    bands[band].diff++;
    const r = a.data[i], g = a.data[i + 1], bl = a.data[i + 2];
    const mean = (r + g + bl) / 3;
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (g > r + 8 && g > bl + 8) { green++; bands[band].green++; continue; }
    if (mean >= 150 && spread <= 75) {
      if (r - bl >= -4) {
        warm++; bands[band].warm++;
        wr += r; wg += g; wb += bl;
      } else { cool++; bands[band].cool++; }
      continue;
    }
    other++; bands[band].other++;
  }
}
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  diffPixels: diff,
  bboxY: { minY, maxY },
  split: {
    warmWhite: { px: warm, pct: Number((100 * warm / Math.max(1, diff)).toFixed(1)), meanRgb: warm > 0 ? [Number((wr / warm).toFixed(1)), Number((wg / warm).toFixed(1)), Number((wb / warm).toFixed(1))] : null },
    coolWhite: { px: cool, pct: Number((100 * cool / Math.max(1, diff)).toFixed(1)) },
    green: { px: green, pct: Number((100 * green / Math.max(1, diff)).toFixed(1)) },
    other: { px: other, pct: Number((100 * other / Math.max(1, diff)).toFixed(1)) },
  },
  bandProfile: bands.map((bd, i) => bd && bd.diff > 0 ? {
    rows: `${i * 60}-${i * 60 + 59}`, diff: bd.diff,
    warm: bd.warm, cool: bd.cool, green: bd.green, other: bd.other,
  } : null).filter(Boolean),
}, null, 1));
