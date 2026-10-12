// T014.7 杜鹃双卡花/绿覆盖量化（本地 node，零依赖——014.6 coverage-rosa.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **鲜红主读向花支口径承接**
// 〔观花资产主读数位——杜鹃鲜红/深红/玫红/粉白稀四端点谱 + 蕊环药色端；rosa 红主
// 读向口径的春花同型第三例〕）。**无冠带窗**：杜鹃密丛整丛连续叶幕剪影（同
// hibiscus/rosa）——全帧差分即冠带语义（灌木族同款）。判据（default/foliage 两
// 模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式：bl−r>20 蓝支剔除（绿冠
//     g−r 主导 / 花冠红粉混相均合法——蓝天 B>R 结构性轴外）；
//   · **default 主读数 = flowerPct（鲜红主读向花支——并集两判**：
//     ①红轴双判据 r−g≥30 且 mean>80〔「映山红」鲜红主读向名锚——flowerRed
//     #d0342a (208,52,42) r−g 156/mean 101 ✓ + crownBlossom #a45748 (164,87,72)
//     r−g 77/mean 108 ✓ + flowerRose #c75b78 (199,91,120) r−g 108/mean 137 ✓ +
//     stamen #a06a4e (160,106,78) r−g 54/mean 115 ✓〕②亮支白端 mean>120 非绿非天
//     〔flowerBlush #f2dee3 (242,222,227) mean 230——粉白稀端统计端〕；
//     **保守并集记档**：嫩枝棕褐毛端 twig #7a5138 (122,81,56) r−g 41/mean 86 落
//     红轴——皮两段谱嫩端（棕褐毛）的像素投影并入红支（观花读向的同向族内色
//     ——分离需近帧朵级判读，中距覆盖读数保守并集记档——rosa 同位口径）；
//     **深红端保守位记档**：flowerDark #9c1f2e (156,31,46) r−g 125 但 mean 77.7
//     < 80 → 落 branch 余项（深红端阴面保守位——rosa「阴面深红瓣 mean<80」同位
//     判）〕——**盛花「花叶同放」混相的像素投影读数**）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5/014.6；天混 bl≥g 不进绿）；
//     vs 叶锚 #335c46 (51,92,70)〔g−r 41 暗绿主锚——同绿对教训锁第七值〕方向
//     一致性判读输入 greenMean；
//   · branch = 余项（枝干透现〔oldStem #857a58 r−g 11 不落红轴〕+ 深荫/边混 +
//     深红端 mean<80 保守位）；
//     selfBoxPct = 差分包围盒实体度。
//   · **foliage 帧 = 绿支基线 + 嫩枝棕褐端残留读数**（花路由结构性关闭——
//     flowerPct ≠ hibiscus 式近零：皮两段谱嫩棕褐端为枝干固有人口〔结构性——非花
//     路由泄漏〕；两卡同骨架同机位 M8 差分 = 花人口净差读向）。
// 起步带记档（Step 4/主代理裁定输入，越带报回不自行调带——**落带外只记档上报不硬
// 回调**）：default 花支覆盖带 [0.25, 0.55]（观花先例带 hibiscus/rosa 同带——
// 014.5/014.6 承接；杜鹃盛花满丛花被覆统计态的远读混相 crownBlossom 端〔裁定 2〕
// ）；green 无硬带（信息读数）；foliage flower 无硬带（嫩枝棕褐端残留的结构性
// 读数）。
// 用法：node coverage-rhododendron.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? cur[i - bpp] : 0;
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
let tree = 0, shadows = 0, green = 0, flower = 0, flowerRed = 0, flowerBright = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let fr = 0, fg = 0, fb = 0, fluma = 0; // flower 均值
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（两卡同式——蓝支剔除【T014.7 物种适配：加 bl≥g 蓝主导条件】：
    // 014.6 rosa 式单判 bl−r>20 在本资产吞叶——杜鹃暗青绿叶 #335c46 经 day 灯光渲染
    // 色 bl−r≈29〔如 (70,110,99)〕越原阈（rosa 叶 (47,90,55) bl−r=8 不触发——跨
    // 物种色相失配）；真蓝天恒 bl≥g、叶绿恒 g>bl，加蓝主导条件后叶保留/天仍剔）
    if (bl - r > 20 && bl >= g) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（先绿〔双轴——天混 bl≥g 不进绿〕再花〔并集两判——绿花互斥区归绿保守〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 花支 = 红轴双判据（r−g≥30 且 mean>80——鲜红主读向名锚）∪ 亮支白端（mean>120——
    // 此处已非绿〔绿先分〕且非天〔护栏轴外〕）
    const red = r - g >= 30 && mean > 80;
    const bright = mean > 120;
    if (red || bright) {
      flower++;
      if (red) flowerRed++; else flowerBright++;
      fr += r; fg += g; fb += bl; fluma += mean;
      continue;
    }
    branch++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  flowerPct: Number(((flower / t) * 100).toFixed(1)),
  flowerSplit: { redAxis: Number(((flowerRed / t) * 100).toFixed(1)), brightWhite: Number(((flowerBright / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  flowerMean: flower > 0 ? {
    rgb: [Number((fr / flower).toFixed(1)), Number((fg / flower).toFixed(1)), Number((fb / flower).toFixed(1))],
    rMinusG: Number((fr / flower - fg / flower).toFixed(1)),
    blMinusR: Number((fb / flower - fr / flower).toFixed(1)),
    luma: Number((fluma / flower).toFixed(1)),
  } : null,
  anchors: { // RHODODENDRON_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerRed/crownBlossom/flowerRose/stamen→红轴 ✓ / flowerBlush→亮支白端 ✓
    // （蕊环药色端 r−g 54 落红轴——朵级蕊环 10 药点读向记档）/ leaf→绿支 ✓；
    // 保守并集记档：twig 棕褐毛端落红轴（皮两段谱嫩端——中距不可分，近帧朵级判读位
    // 分离）；flowerDark r−g 125 但 mean 77.7 < 80→branch 余项（深红端阴面保守位）
    // + oldStem r−g 11→branch 余项
    leaf: { hex: '#335c46', rgb: [51, 92, 70], gMinusR: 41 },
    flowerRed: { hex: '#d0342a', rgb: [208, 52, 42], rMinusG: 156, mean: 100.7 },
    flowerDark: { hex: '#9c1f2e', rgb: [156, 31, 46], rMinusG: 125, mean: 77.7 },
    flowerRose: { hex: '#c75b78', rgb: [199, 91, 120], rMinusG: 108, mean: 136.7 },
    flowerBlush: { hex: '#f2dee3', rgb: [242, 222, 227], mean: 230.3 },
    stamen: { hex: '#a06a4e', rgb: [160, 106, 78], rMinusG: 54, mean: 114.7 },
    crownBlossom: { hex: '#a45748', rgb: [164, 87, 72], rMinusG: 77, mean: 107.7 },
    crownFoliage: { hex: '#417050', rgb: [65, 112, 80], gMinusR: 47 },
    twig: { hex: '#7a5138', rgb: [122, 81, 56], rMinusG: 41, mean: 86.3 },
    oldStem: { hex: '#857a58', rgb: [133, 122, 88], rMinusG: 11, mean: 114.3 },
  },
  bands: { defaultFlower: [0.25, 0.55] }, // 观花先例带（014.5 hibiscus / 014.6 rosa 同带承接）——Step 4 判读输入，落带外只记档上报不硬回调
}, null, 2));
