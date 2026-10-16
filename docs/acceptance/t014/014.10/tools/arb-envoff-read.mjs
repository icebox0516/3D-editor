// T014.10 修复轮 3（park-shader-agent）env-off 范围仲裁读回：empty/mounted 双帧差分
// 掩膜（d≥10 + 蓝主导护栏——coverage-gardenia.mjs 同式）上做「明暗 + 色相」五分类，
// 判据 = 直射存在性（env-off 下植物像素的亮度来源只能是 DirectionalLight 直射/透射项）：
//   · black  mean < 30    —— 直射零贡献（IBL 关 ⇒ 无光可反射）
//   · warm   r−bl ≥ 8     —— 直射存在且暖相（白瓣暖锚 × 直射白光）
//   · cool   bl−r ≥ 8     —— 直射弱/零 + 残留冷相（天空背景透光/边缘混入）
//   · green  g>r+8∧g>bl+8 —— 叶绿受光（直射存在旁证——绿锚 × 直射）
//   · other  余项
// 附：白轴信号窗（mean≥185 ∧ spread≤75——coverage-gardenia.mjs 白花主轴同阈）计数
// 与各类均值，供跨帧（env-on ∥ env-off）同位对照。
// 用法：node arb-envoff-read.mjs <empty.png> <mounted.png> > <out.json>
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

const [emptyFile, mountedFile] = process.argv.slice(2);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

const cls = {
  sky: { n: 0, r: 0, g: 0, bl: 0 },
  black: { n: 0, r: 0, g: 0, bl: 0 },
  warm: { n: 0, r: 0, g: 0, bl: 0 },
  cool: { n: 0, r: 0, g: 0, bl: 0 },
  green: { n: 0, r: 0, g: 0, bl: 0 },
  other: { n: 0, r: 0, g: 0, bl: 0 },
};
let white = 0; // 白轴信号窗（mean≥185 ∧ spread≤75——白花主轴同阈）
let wr = 0, wg = 0, wbl = 0;
let diff = 0;

for (let i = 0; i < a.width * a.height * 3; i += 3) {
  const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
  if (d < 10) continue;
  const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
  const mean = (r + g + bl) / 3;
  if (bl - r > 20 && bl >= g) { cls.sky.n++; cls.sky.r += r; cls.sky.g += g; cls.sky.bl += bl; continue; }
  diff++;
  let k;
  if (mean < 30) k = 'black';
  else if (g > r + 8 && g > bl + 8) k = 'green';
  else if (r - bl >= 8) k = 'warm';
  else if (bl - r >= 8) k = 'cool';
  else k = 'other';
  cls[k].n++; cls[k].r += r; cls[k].g += g; cls[k].bl += bl;
  if (mean >= 185 && Math.max(r, g, bl) - Math.min(r, g, bl) <= 75) { white++; wr += r; wg += g; wbl += bl; }
}

const mean3 = (c) => (c.n ? [Math.round(c.r / c.n), Math.round(c.g / c.n), Math.round(c.bl / c.n)] : null);
const out = {
  frame: mountedFile.split(/[\\/]/).pop(),
  size: `${a.width}x${a.height}`,
  diffPx: diff,
  classes: Object.fromEntries(Object.entries(cls).map(([k, c]) => [k, { n: c.n, mean: mean3(c) }])),
  whiteWindow: { n: white, mean: white ? [Math.round(wr / white), Math.round(wg / white), Math.round(wbl / white)] : null },
};
console.log(JSON.stringify(out, null, 1));
