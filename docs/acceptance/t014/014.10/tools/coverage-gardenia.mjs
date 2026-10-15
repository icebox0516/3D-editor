// T014.10 栀子双卡白花/绿覆盖量化（本地 node，零依赖——coverage-cercis.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **白花主轴口径换装——观花子域白花
// 首例的读数方案（任务书位 9 裁定：default ∥ foliage 双帧白轴差分＋高亮低饱双阈
// 信号窗＋AA/高光/阴影/帧底护栏〔行带剖面分离〕；白为信号非伪影——与 014.7 带失效
// 裁定的红轴主读数（rosa/cercis）相反侧）**）。判据（default/foliage 两模式各跑一次，
// 净花读数 = default 白轴 − foliage 白轴〔双帧差分〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式（蓝主导双判 bl−r>20 且
//     bl≥g 剔除——栀子叶 #41723a (65,114,58) bl−r −7 不触发，叶保留/天仍剔；
//     天空为静态背景本就被差分掩膜排除，蓝护栏兜底近地平线雾白端）；
//   · **白轴信号窗 = 高亮低饱双阈（mean ≥ 185 且 spread ≤ 75）**：
//     —— flowerWhite #f6f3ea (246,243,234) mean 241/spread 12 ✓〔主锚〕+
//     bud #ecebe0 (236,235,224) mean 231.7/spread 12 ✓ + flowerCream
//     #e8d6a0 (232,214,160) mean 202/spread 72 ✓〔乳黄转色端——spread 上限 75
//     带 3 点余量纳入〕；
//     —— **AA 护栏**：花×暗背景 50% 混 (≈138,141,134) mean 137.7 < 185 阈下剔除；
//     花×绿叶 ≥70% 混 (mean ≥ 190) 入窗为「白主导像素」合法读向；
//     —— **高光护栏**：革质叶面镜面高光 (≈200,215,195 类) 落窗 = 双帧差分剔除的
//     结构性人口〔foliage 帧白轴残值即此——同骨架同灯光可抵消〕；
//     —— **阴影护栏**：影/深荫像素 mean < 185 阈下自动落余项；
//     —— **帧底护栏**：行带剖面（60px 行带白轴占比剖面）——帧底混入集中于底带、
//     花人口应分布于冠带〔camellia 行带分离机制同款〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.9）；vs 叶锚
//     #41723a (65,114,58)〔g−r 49 亮绿主锚——「上面亮绿」FRPS 直句端〕方向一致性
//     判读输入 greenMean；default 帧 = 盛花满冠绿叶幕（常绿花叶同放——非 cercis
//     减载型，绿支为主量）；
//   · branch = 余项（枝干透现 + 深荫/影 + 萼深绿端混——calyx #3a5a33 g−r 32 其实
//     多落绿支；oldStem #7e7b74 mean 121.7 落余项）。
// 起步带记档（Step 4/主代理裁定输入——**无先验带**：014.7 观花覆盖带 [0.25,0.55]
// 判失效（rosa 白端伪影）归族门 014.13 重定；本工具主读数 = 双帧白轴净差，与
// cercis 紫红轴 2.8% / rhododendron 2.3% / rosa 真红 4.7% 同数量级对照预期
// 〔朵级 14 花疏布 @M8 观距的物理天花板内自洽判读〕）；green 无硬带（信息读数）；
// foliage 白轴残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-gardenia.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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

const [emptyFile, mountedFile, mode = 'default'] = process.argv.slice(2);
if (mode !== 'default' && mode !== 'foliage') throw new Error(`未知模式: ${mode}（default|foliage）`);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, white = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let wr = 0, wg = 0, wb = 0, wluma = 0; // white 均值
const bands = []; // 行带剖面（60px——帧底护栏：白轴应分布于冠带非底带）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（两卡同式——蓝主导双判：真蓝天恒 bl≥g、叶绿恒 g>bl）
    if (bl - r > 20 && bl >= g) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, white: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再白〔高亮低饱双阈信号窗〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 白轴信号窗：mean ≥ 185（高亮——AA 暗混/阴影阈下剔除）且 spread ≤ 75（低饱
    // ——绿主导混边剔除；乳黄转色端 spread 72 纳入）
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (mean >= 185 && spread <= 75) {
      white++;
      bands[band].white++;
      wr += r; wg += g; wb += bl; wluma += mean;
      continue;
    }
    branch++;
    bands[band].other++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
// 行带剖面裁剪：只保留与植株 bbox 相交的带（差分像素 > 0）
const bandProfile = bands
  .map((bd, i) => bd ? {
    rows: `${i * 60}-${i * 60 + 59}`,
    diff: bd.diff,
    greenPct: bd.diff ? Number((100 * bd.green / bd.diff).toFixed(0)) : null,
    whitePct: bd.diff ? Number((100 * bd.white / bd.diff).toFixed(0)) : null,
    whitePx: bd.white,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  whiteAxisPct: Number(((white / t) * 100).toFixed(1)),
  whiteAxisPx: white,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  greenPx: green,
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  whiteMean: white > 0 ? {
    rgb: [Number((wr / white).toFixed(1)), Number((wg / white).toFixed(1)), Number((wb / white).toFixed(1))],
    spread: Number((Math.max(wr / white, wg / white, wb / white) - Math.min(wr / white, wg / white, wb / white)).toFixed(1)),
    luma: Number((wluma / white).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // GARDENIA_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerWhite/flowerCream/bud→白轴窗 ✓（高亮低饱双阈内）/ leaf + calyx +
    // twig + crownBlossom + crownFoliage→绿支 ✓〔 twig g−r 33 绿支〕/
    // oldStem #7e7b74 mean 121.7→余项〔灰端老干〕/ stigma #d9b23f mean 152.7 spread
    // 154→余项〔黄柱头端 @2m 朵级信息位，不入白轴覆盖读数〕
    leaf: { hex: '#41723a', rgb: [65, 114, 58], gMinusR: 49 },
    flowerWhite: { hex: '#f6f3ea', rgb: [246, 243, 234], mean: 241, spread: 12 },
    flowerCream: { hex: '#e8d6a0', rgb: [232, 214, 160], mean: 202, spread: 72 },
    bud: { hex: '#ecebe0', rgb: [236, 235, 224], mean: 231.7, spread: 12 },
    calyx: { hex: '#3a5a33', rgb: [58, 90, 51], gMinusR: 32 },
    stigma: { hex: '#d9b23f', rgb: [217, 178, 63], mean: 152.7, spread: 154 },
    crownBlossom: { hex: '#74925e', rgb: [116, 146, 94], gMinusR: 30 },
    crownFoliage: { hex: '#5c7f4b', rgb: [92, 127, 75], gMinusR: 35 },
    twig: { hex: '#4d6e46', rgb: [77, 110, 70], gMinusR: 33 },
    oldStem: { hex: '#7e7b74', rgb: [126, 123, 116], mean: 121.7 },
  },
  bands: null, // 014.7 观花覆盖带 [0.25,0.55] 判失效（rosa 白端伪影）——归族门 014.13
  // 以净差值重定带；本读数 = 双帧白轴净差（default 白轴 − foliage 白轴），与 cercis
  // 紫红轴 2.8% / rhododendron 2.3% / rosa 真红 4.7% 同数量级对照（Step 4 判读输入
  // ——落带外只记档上报不硬回调）
}, null, 2));
