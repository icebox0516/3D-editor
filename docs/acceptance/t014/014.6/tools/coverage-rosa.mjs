// T014.6 月季双卡花/绿覆盖量化（本地 node，零依赖——014.5 coverage-hibiscus.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **红主读向花支口径改写**〔观花
// 资产主读数位——月季红/粉/白稀/紫四端点谱 + 蕊黄；014.5 紫轴口径的红轴对偶位〕）。
// **无冠带窗**：月季密丛整丛连续叶幕剪影（同木槿）——全帧差分即冠带语义（灌木族
// 同款）。判据（default/foliage 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式：bl−r>20 蓝支剔除（绿冠
//     g−r 主导 / 花冠红粉混相均合法——蓝天 B>R 结构性轴外）；
//   · **default 主读数 = flowerPct（红主读向花支——并集两判**：
//     ①红轴双判据 r−g≥30 且 mean>80〔「月月红」红主读向名锚——flowerRed #c03040
//     (192,48,64) r−g 144/mean 101 ✓ + crownBlossom #a05855 (160,88,85) r−g 72/
//     mean 111 ✓ + flowerPurple #93487b (147,72,123) r−g 75/mean 114 ✓〔紫端 r>g
//     落红轴——谱系红紫调非蓝紫调〕+ flowerPink #efa8b8 (239,168,184) r−g 71 ✓ +
//     蕊黄 stamen #e6c34d (230,195,77) r−g 35/mean 167 ✓〕②亮支白端 mean>120
//     非绿非天〔flowerWhite #f6f3ee (246,243,238) mean 242——白稀端统计主端〕；
//     **保守并集记档**：嫩枝红紫端 twig #8f4f5b (143,79,91) r−g 64/mean 104 与
//     新叶红紫端 newLeaf #83414e (131,65,78) r−g 66/mean 91 均落红轴——皮三段谱
//     红紫嫩端（族内首例）与新叶键控 15% 端的像素投影并入红支（观花读向的同向
//     族内色——分离需近帧朵级判读，中距覆盖读数保守并集记档）〕——**盛花「花叶
//     同放」混相的像素投影读数**）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5；天混 bl≥g 不进绿）；
//     vs 叶锚 #2f5a37 (47,90,55)〔g−r 43 深绿主锚——同绿对教训锁第六值〕方向
//     一致性判读输入 greenMean；
//   · branch = 余项（枝干透现〔oldStem #7d6a5e r−g 19 不落红轴〕+ 深荫/边混 +
//     阴面深红瓣 mean<80 保守位）；
//     selfBoxPct = 差分包围盒实体度。
//   · **foliage 帧 = 绿支基线 + 新叶/嫩枝红紫端残留读数**（花路由结构性关闭——
//     flowerPct ≠ hibiscus 式近零：新叶键控 + 皮三段红紫嫩端为叶卡/枝干固有人口
//     〔结构性——非花路由泄漏〕；两卡同骨架同机位 M8 差分 = 花人口净差读向）。
// 起步带记档（Step 4/主代理裁定输入，越带报回不自行调带——**落带外只记档上报不硬
// 回调**）：default 花支覆盖带 [0.25, 0.55]（观花先例带 hibiscus 花支同带——014.5
// 承接；月季连续盛花满丛统计态的远读混相 crownBlossom 端〔裁定 2〕）；green 无硬带
// （信息读数）；foliage flower 无硬带（新叶/嫩枝红紫端残留的结构性读数）。
// 用法：node coverage-rosa.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
    // 分母护栏（两卡同式——蓝支剔除：绿冠/花冠红粉混相两主相均 g 主或红粉轴，蓝天 B>R 轴外）
    if (bl - r > 20) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（先绿〔双轴——天混 bl≥g 不进绿〕再花〔并集两判——绿花互斥区归绿保守〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 花支 = 红轴双判据（r−g≥30 且 mean>80——红主读向名锚）∪ 亮支白端（mean>120——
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
  anchors: { // ROSA_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerRed/crownBlossom/flowerPurple/flowerPink/stamen→红轴 ✓ /
    // flowerWhite→亮支白端 ✓（蕊黄 r−g 35 落红轴——瓣场蕊心残存黄读向记档）/
    // leaf→绿支 ✓；保守并集记档：twig/newLeaf 红紫端落红轴（皮三段嫩端 + 新叶
    // 键控端——中距不可分，近帧朵级判读位分离）；oldStem r−g 19→branch 余项）
    leaf: { hex: '#2f5a37', rgb: [47, 90, 55], gMinusR: 43 },
    flowerRed: { hex: '#c03040', rgb: [192, 48, 64], rMinusG: 144, mean: 101.3 },
    flowerPink: { hex: '#efa8b8', rgb: [239, 168, 184], rMinusG: 71, mean: 197.0 },
    flowerWhite: { hex: '#f6f3ee', rgb: [246, 243, 238], mean: 242.3 },
    flowerPurple: { hex: '#93487b', rgb: [147, 72, 123], rMinusG: 75, mean: 114.0 },
    stamen: { hex: '#e6c34d', rgb: [230, 195, 77], rMinusG: 35, mean: 167.3 },
    crownBlossom: { hex: '#a05855', rgb: [160, 88, 85], rMinusG: 72, mean: 111.0 },
    crownFoliage: { hex: '#40704a', rgb: [64, 112, 74], gMinusR: 48 },
    twig: { hex: '#8f4f5b', rgb: [143, 79, 91], rMinusG: 64, mean: 104.3 },
    newLeaf: { hex: '#83414e', rgb: [131, 65, 78], rMinusG: 66, mean: 91.3 },
    oldStem: { hex: '#7d6a5e', rgb: [125, 106, 94], rMinusG: 19, mean: 108.3 },
  },
  bands: { defaultFlower: [0.25, 0.55] }, // 观花先例带（014.5 hibiscus 花支同带承接）——Step 4 判读输入，落带外只记档上报不硬回调
}, null, 2));
