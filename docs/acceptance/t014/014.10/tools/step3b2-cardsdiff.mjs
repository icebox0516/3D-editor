// T014.10R Step 3b-2 四资产卡间差分花轴读数（arb-cards-diff.mjs 的多资产色轴扩展）：
// 同机位同骨架同灯光下 default ∥ foliage 双帧逐像素差分（差分像素 = 花卡位及伴生
// 置换位的屏幕投影），按 default 帧颜色落支：
//   · warmWhite（gardenia 白瓣读向——arb-cards-diff 原口径：mean ≥ 150 ∧ spread ≤ 75 ∧ r−bl ≥ −4）
//   · red（rosa/rhododendron/camellia 红主读向：r ≥ g+20 ∧ r ≥ bl+20）
//   · purple（rosa 紫端/hibiscus 淡紫粉读向：r−g ≥ 12 ∧ bl−g ≥ 8）
//   · coolWhite / green / other（结构性读向）
// 输出：差分总量 + 各支计数与均值 + 60px 行带剖面 + 花支垂直跨度（花卡投影带内
// 空间聚类判据——camellia 014.8「红轴 16k px 地面贴面伪影」对照：真花支应限于
// 植株投影带内成带分布）。
// 用法：node step3b2-cardsdiff.mjs <default.png> <foliage.png> [label]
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

const [defaultFile, foliageFile, label = ''] = process.argv.slice(2);
const a = decodePng(readFileSync(defaultFile));
const b = decodePng(readFileSync(foliageFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

const acc = { warm: 0, red: 0, purple: 0, cool: 0, green: 0, other: 0 };
const mean = { warm: [0, 0, 0], red: [0, 0, 0], purple: [0, 0, 0] };
const bands = [];
const spanY = { warm: [a.height, 0], red: [a.height, 0], purple: [a.height, 0] };
let diff = 0;
let minY = a.height, maxY = 0;
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    diff++;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, warm: 0, red: 0, purple: 0, cool: 0, green: 0, other: 0 };
    bands[band].diff++;
    const r = a.data[i], g = a.data[i + 1], bl = a.data[i + 2];
    const m = (r + g + bl) / 3;
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    const track = (key) => { acc[key]++; bands[band][key]++; const s = spanY[key]; if (y < s[0]) s[0] = y; if (y > s[1]) s[1] = y; mean[key][0] += r; mean[key][1] += g; mean[key][2] += bl; };
    if (g > r + 8 && g > bl + 8) { acc.green++; bands[band].green++; continue; }
    if (r >= g + 20 && r >= bl + 20) { track('red'); continue; }
    if (r - g >= 12 && bl - g >= 8) { track('purple'); continue; }
    if (m >= 150 && spread <= 75) {
      if (r - bl >= -4) track('warm');
      else { acc.cool++; bands[band].cool++; }
      continue;
    }
    acc.other++; bands[band].other++;
  }
}
const pct = (n) => Number((100 * n / Math.max(1, diff)).toFixed(1));
const meanOf = (k) => acc[k] > 0 ? mean[k].map((v) => Number((v / acc[k]).toFixed(1))) : null;
console.log(JSON.stringify({
  label, frame: `${a.width}x${a.height}`,
  diffPixels: diff,
  bboxY: { minY, maxY },
  split: {
    warmWhite: { px: acc.warm, pct: pct(acc.warm), meanRgb: meanOf('warm'), spanY: acc.warm ? spanY.warm : null },
    red: { px: acc.red, pct: pct(acc.red), meanRgb: meanOf('red'), spanY: acc.red ? spanY.red : null },
    purple: { px: acc.purple, pct: pct(acc.purple), meanRgb: meanOf('purple'), spanY: acc.purple ? spanY.purple : null },
    coolWhite: { px: acc.cool, pct: pct(acc.cool) },
    green: { px: acc.green, pct: pct(acc.green) },
    other: { px: acc.other, pct: pct(acc.other) },
  },
  bandProfile: bands.map((bd, i) => bd && bd.diff > 0 ? {
    rows: `${i * 60}-${i * 60 + 59}`, diff: bd.diff,
    warm: bd.warm, red: bd.red, purple: bd.purple, cool: bd.cool, green: bd.green, other: bd.other,
  } : null).filter(Boolean),
}, null, 1));
