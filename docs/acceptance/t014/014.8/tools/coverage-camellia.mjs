// T014.8 山茶双卡花/绿覆盖量化（本地 node，零依赖——014.7 coverage-rhododendron.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **红主读向花支口径承接——014.7
// 带失效裁定后口径：主读数 = 红支（redAxis），白端伪影不入花读数**〔白端为影灰/冠隙
// 残余——014.7 复核 rosa 白端近中性灰的裁定；山茶白稀端 1.5% 统计端的亮支并入
// flowerSplit.brightWhite 仅作信息读数〕）。**无冠带窗**：山茶密丛整丛连续叶幕剪影
// （同 hibiscus/rosa/rhododendron）——全帧差分即冠带语义（灌木族同款）。判据
// （default/foliage 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式（T014.7 物种适配双判：
//     bl−r>20 且 bl≥g 蓝主导剔除——山茶叶 #27523d (39,82,61) bl−r 22 越单判阈但
//     bl<g 不触发双判——叶保留/天仍剔）；
//   · **default 主读数 = flowerSplit.redAxis（红支双判据 r−g≥30 且 mean>80——
//     「山茶」红主名锚：flowerRed #c0262c (192,38,44) r−g 154/mean 91.3 ✓ +
//     crownBlossom #8f4a44 (143,74,68) r−g 69/mean 95 ✓ + flowerRose #c4526e
//     (196,82,110) r−g 114/mean 129.3 ✓ + flowerPink #e8a4b4 (232,164,180)
//     r−g 68/mean 192 ✓ + stamen #d9a441 (217,164,65) r−g 53/mean 148.7 ✓——蕊黄
//     端落红轴（蕊环连杯 12 药点读向记档）〕——**盛花「疏花大朵」红主读向的像素
//     投影读数**；**保守并集记档**：嫩紫褐枝端 twig #6b4844 (107,72,68) r−g 35/
//     mean 82.3 落红轴（皮两段谱嫩端——中距不可分，近帧朵级判读位分离——
//     rhododendron rosa 同位口径）；**白稀端保守位**：flowerWhite #f5eef0
//     (245,238,240) r−g 7 < 30 → 亮支白端（统计谱 1.5% 稀端——信息读数非主读数）
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.7；天混 bl≥g 不进绿）；
//     vs 叶锚 #27523d (39,82,61)〔g−r 43 深绿主锚〕方向一致性判读输入 greenMean；
//   · branch = 余项（枝干透现〔oldStem #5d5248 r−g 11 不落红轴〕+ 深荫/边混）；
//     selfBoxPct = 差分包围盒实体度。
//   · **foliage 帧 = 绿支基线 + 嫩紫褐端残留读数**（花路由结构性关闭——红支残值
//     = 皮两段谱嫩紫褐端固有人口〔结构性——非花路由泄漏〕；两卡同骨架同机位 M14
//     差分 = 花人口净差读向）。
// 起步带记档（Step 4/主代理裁定输入——**无先验带**：014.7 主代理裁定观花覆盖带
// [0.25,0.55] 判失效（rosa 白端伪影）——归族门 014.13 以 hibiscus/rosa/杜鹃真红值
// 重定带；本工具主读数 = 红支，与 rhododendron 红支 2.3% / rosa 真红 4.7% 同数量级
// 对照〔朵级真比例花卡在 M14 观距的物理天花板内自洽判读〕）；green 无硬带（信息
// 读数）；foliage 红支无硬带（嫩紫褐端残留的结构性读数）。
// 用法：node coverage-camellia.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
    // 分母护栏（两卡同式——蓝主导双判，T014.7 物种适配沿用：真蓝天恒 bl≥g、叶绿恒 g>bl）
    if (bl - r > 20 && bl >= g) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（先绿〔双轴〕再花〔红轴主读 + 亮支白端信息位——014.7 带失效裁定口径〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 花支 = 红轴双判据（r−g≥30 且 mean>80——「山茶」红主名锚主读数）∪ 亮支白端（mean>120
    // ——白稀统计端 1.5% 的信息位，不入主读数）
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
  anchors: { // CAMELLIA_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerRed/crownBlossom/flowerRose/flowerPink/stamen→红轴 ✓（蕊黄端 r−g 53
    // 落红轴——蕊环连杯 12 药点读向记档）/ flowerWhite→亮支白端 ✓（统计谱 1.5% 稀端
    // ——信息位非主读数）/ leaf→绿支 ✓；保守并集记档：twig 嫩紫褐端 r−g 35 落红轴
    // （皮两段谱嫩端——中距不可分，近帧朵级判读位分离——rhododendron/rosa 同位口径）
    // ；oldStem r−g 11→branch 余项
    leaf: { hex: '#27523d', rgb: [39, 82, 61], gMinusR: 43 },
    flowerRed: { hex: '#c0262c', rgb: [192, 38, 44], rMinusG: 154, mean: 91.3 },
    flowerRose: { hex: '#c4526e', rgb: [196, 82, 110], rMinusG: 114, mean: 129.3 },
    flowerPink: { hex: '#e8a4b4', rgb: [232, 164, 180], rMinusG: 68, mean: 192 },
    flowerWhite: { hex: '#f5eef0', rgb: [245, 238, 240], rMinusG: 7, mean: 241 },
    stamen: { hex: '#d9a441', rgb: [217, 164, 65], rMinusG: 53, mean: 148.7 },
    crownBlossom: { hex: '#8f4a44', rgb: [143, 74, 68], rMinusG: 69, mean: 95 },
    crownFoliage: { hex: '#3a5f4c', rgb: [58, 95, 76], gMinusR: 37 },
    twig: { hex: '#6b4844', rgb: [107, 72, 68], rMinusG: 35, mean: 82.3 },
    oldStem: { hex: '#5d5248', rgb: [93, 82, 72], rMinusG: 11, mean: 82.3 },
  },
  bands: null, // 014.7 主代理裁定：观花覆盖带 [0.25,0.55] 判失效（rosa 白端伪影）——归族门
  // 014.13 以 hibiscus/rosa/杜鹃真红值重定带；本读数 = 红支主读数，与 rhododendron
  // 红支 2.3% / rosa 真红 4.7% 同数量级对照（Step 4 判读输入——落带外只记档上报不硬回调）
}, null, 2));
