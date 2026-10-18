// T014.10R Step 4 crownBlossom 远读复验（gardenia M8 7/35/8——014.10 遗留观察项③：
// 白花远读承载位因缺陷维持未验证，修复后复验）。语义 = 014.5 hibiscus / 014.7 rosa /
// 014.9 cercis crownBlossom 先例的远近分层：朵级判读归近帧，产品视距远读花身份由
// crownBlossom 冠色行承载——gardenia 白花键 = 「白雾 × 深绿叶幕混相」：
//   · 锚（GARDENIA_PRESET_COLOR_ANCHORS）：crownBlossom #74925e (116,146,94) mean 118.7
//     g−r 30（白雾提亮混相端）↔ crownFoliage #5c7f4b (92,127,75) mean 98 g−r 35
//     （纯叶冠）——远读可辨 = default 冠区混相绿较 foliage 同位**提亮 + g−r 回落**
//     （方向 crownFoliage→crownBlossom），叠加冠区白轴像素（可见花朵核 + AA 混亮族）。
//   · 冠区 = 植株 bbox 上 2/3（default 帧差分掩膜定 bbox——蓝主导护栏同 coverage
//     口径 bl−r>20 ∧ bl≥g 剔；foliage 帧同位同窗对照）。
//   · 白轴信号窗 = coverage-gardenia.mjs 位 9 白花口径逐字（mean≥185 ∧ spread≤75）。
// 输出：冠窗几何 + default/foliage 各侧白轴 px 与均值 + 混相绿均值（rgb/g−r/mean）+
//   净白差（default−foliage）+ 混相位移（greenMean lift + g−r shift）+ 全 bbox 侧读（对账）。
// 用法：node step4-crowndiff.mjs <empty.png> <default.png> <foliage.png>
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

const [emptyFile, defaultFile, foliageFile] = process.argv.slice(2);
const e = decodePng(readFileSync(emptyFile));
const d = decodePng(readFileSync(defaultFile));
const f = decodePng(readFileSync(foliageFile));
if (e.width !== d.width || d.width !== f.width) throw new Error('frame size mismatch');

// default 帧差分掩膜定植株 bbox（coverage 同式：d≥10 + 蓝主导护栏）
let minX = e.width, minY = e.height, maxX = 0, maxY = 0;
for (let y = 0; y < e.height; y++) {
  for (let x = 0; x < e.width; x++) {
    const i = (y * e.width + x) * 3;
    const r = d.data[i], g = d.data[i + 1], bl = d.data[i + 2];
    if (bl - r > 20 && bl >= g) continue;
    const dd = Math.abs(e.data[i] - r) + Math.abs(e.data[i + 1] - g) + Math.abs(e.data[i + 2] - bl);
    if (dd < 10) continue;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
}
if (maxX <= minX) throw new Error('no plant bbox');
const bboxH = maxY - minY + 1;
const crownMaxY = minY + Math.round(bboxH * 2 / 3) - 1; // 冠区 = bbox 上 2/3（含起始行）

function readRegion(frame, y0, y1) {
  let tree = 0, white = 0, green = 0;
  let wr = 0, wg = 0, wb = 0;
  let gr = 0, gg = 0, gb = 0;
  let ar = 0, ag = 0, ab = 0; // 混相全像素均值
  for (let y = y0; y <= y1; y++) {
    for (let x = minX; x <= maxX; x++) {
      const i = (y * frame.width + x) * 3;
      const r = frame.data[i], g = frame.data[i + 1], bl = frame.data[i + 2];
      if (bl - r > 20 && bl >= g) continue; // 蓝主导护栏（两帧同式）
      const dd = Math.abs(e.data[i] - r) + Math.abs(e.data[i + 1] - g) + Math.abs(e.data[i + 2] - bl);
      if (dd < 10) continue; // 空场差分：仅本帧材料像素
      tree++; ar += r; ag += g; ab += bl;
      const mean = (r + g + bl) / 3;
      const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
      if (mean >= 185 && spread <= 75) { white++; wr += r; wg += g; wb += bl; continue; } // 白轴信号窗（位 9 口径逐字）
      if (g > r + 8 && g > bl + 8) { green++; gr += r; gg += g; gb += bl; }
    }
  }
  const mean3 = (r, g, b, n) => n > 0 ? { rgb: [Number((r / n).toFixed(1)), Number((g / n).toFixed(1)), Number((b / n).toFixed(1))], mean: Number(((r + g + b) / (3 * n)).toFixed(1)), gMinusR: Number(((g - r) / n).toFixed(1)) } : null;
  return {
    materialPx: tree,
    whitePx: white,
    whitePct: Number((100 * white / Math.max(1, tree)).toFixed(2)),
    whiteMean: mean3(wr, wg, wb, white),
    greenPx: green,
    greenMean: mean3(gr, gg, gb, green),
    mixMean: mean3(ar, ag, ab, tree), // 冠区材料全像素混相均值（白雾混相读向主输入）
  };
}

const crownDefault = readRegion(d, minY, crownMaxY);
const crownFoliage = readRegion(f, minY, crownMaxY);
const fullDefault = readRegion(d, minY, maxY);
const fullFoliage = readRegion(f, minY, maxY);

console.log(JSON.stringify({
  frame: `${e.width}x${e.height}`,
  crownWindow: { bbox: { minX, minY, maxX, maxY }, crownMaxYInclusive: crownMaxY, rowsBands: `rows ${minY}-${crownMaxY} (上2/3) ∥ ${crownMaxY + 1}-${maxY} (下1/3)`, xRange: `${minX}-${maxX}` },
  crown: {
    default: crownDefault,
    foliage: crownFoliage,
    netWhiteDiff: crownDefault.whitePx - crownFoliage.whitePx,
    mixLift: crownDefault.mixMean && crownFoliage ? {
      dMinusFRgb: crownDefault.mixMean.rgb.map((v, i) => Number((v - crownFoliage.mixMean.rgb[i]).toFixed(1))),
      dMinusFMean: Number((crownDefault.mixMean.mean - crownFoliage.mixMean.mean).toFixed(1)),
      gMinusRShift: Number((crownDefault.mixMean.gMinusR - crownFoliage.mixMean.gMinusR).toFixed(1)),
    } : null,
  },
  fullBbox: { default: fullDefault, foliage: fullFoliage, netWhiteDiff: fullDefault.whitePx - fullFoliage.whitePx },
  anchors: {
    crownBlossom: { rgb: [116, 146, 94], mean: 118.7, gMinusR: 30 },
    crownFoliage: { rgb: [92, 127, 75], mean: 98, gMinusR: 35 },
    anchorDelta: { mean: 20.7, gMinusR: -5 }, // crownFoliage→crownBlossom 远读混相位移方向锚
  },
}, null, 1));
