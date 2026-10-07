// T014.5 木槿双卡花/绿覆盖量化（本地 node，零依赖——014.4 coverage-nandina.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **淡紫粉花支口径改写**〔观花
// 资产主读数位——013 族 lagerstroemia 紫系口径承接 + 亮支白端并集〕）。**无冠带窗**
// ：木槿密丛整丛连续叶幕剪影（vs nandina 二段裸茎带）——全帧差分即冠带语义（灌木
// 族同款）。判据（default/foliage 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式：bl−r>20 蓝支剔除（绿冠
//     g−r 主导 / 花冠紫粉混相均合法——蓝天 B>R 结构性轴外）；
//   · **default 主读数 = flowerPct（淡紫粉花支——并集两判**：
//     ①紫轴双判据 |r−g|≤18 且 bl−r≥+6 且 mean>100〔lagerstroemia 紫系口径——
//     crownBlossom #c9bdd1 (201,189,209) |r−g|12/bl−r 8/mean 200 ✓ + flowerLilac
//     #c9b7dd (201,183,221) |r−g|18/bl−r 20 ✓；蓝紫轴在花系淡紫端、绿系叶端
//     g−r 41 远轴外〕②亮支白端 mean>120 非绿非天〔flowerWhite #f5f2ec (245,242,236)
//     mean 241 / flowerPink #f0c4cd mean 214 / flowerRose #ab5f92 mean 137 / 蕊柱
//     column #ead9a6 mean 206——瓣场亮粉白统计主端；非绿 = 绿支先分（三分序同
//     nandina 先绿先例——绿花互斥区 g−r∈(8,18] 归绿保守）、非天 = 护栏轴外并集
//     再证；瓣基 flowerEye #b0326a (176,50,106) mean 111 两判均不进 → branch 余项
//     记档（朵级心部深洋红小面积）〕——**盛花「花叶同放」混相的像素投影读数**）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——mume 白系教训双轴勿单轴绿剔的对偶位
//     ；天混 bl≥g 不进绿）；vs 叶锚 #3a6344 (58,99,68)〔g−r 41 深绿主锚——同绿对
//     教训锁第五值〕方向一致性判读输入 greenMean；
//   · branch = 余项（枝干透现 + 深荫/边混 + 瓣基深洋红端不可分类保守位）；
//     selfBoxPct = 差分包围盒实体度。
//   · **foliage 帧 = 绿支基线**（花路由结构性关闭——flowerPct 应近零〔双卡差分对账
//     ：default 花卡 197 = foliage 伴生叶 1:1 置换守恒的像素侧对读〕；两卡同骨架
//     同机位 M14 差分即花人口净差读向）。
// 起步带记档（Step 4/主代理裁定输入，越带报回不自行调带）：default 花支覆盖带
//   [0.25, 0.55]（花叶同放中档混布——cerasifera 型邻带：乔木侧盛花满树混相带先例
//   的灌木侧中档位；观花资产 default 即身份卡〔裁定 2〕远读混相 crownBlossom 端）；
//   green 无硬带（信息读数）；foliage flower 无硬带（应近零的结构性读数）。
// 用法：node coverage-hibiscus.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, flower = 0, flowerPurple = 0, flowerBright = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let fr = 0, fg = 0, fb = 0, fluma = 0; // flower 均值
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（两卡同式——蓝支剔除：绿冠/花冠紫粉混相两主相均 g 主或紫粉轴，蓝天 B>R 轴外）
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
    // 花支 = 紫轴双判据（|r−g|≤18 且 bl−r≥+6 且 mean>100）∪ 亮支白端（mean>120——
    // 此处已非绿〔绿先分〕且非天〔护栏轴外〕）
    const purple = Math.abs(r - g) <= 18 && bl - r >= 6 && mean > 100;
    const bright = mean > 120;
    if (purple || bright) {
      flower++;
      if (purple) flowerPurple++; else flowerBright++;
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
  flowerSplit: { purpleAxis: Number(((flowerPurple / t) * 100).toFixed(1)), brightWhite: Number(((flowerBright / t) * 100).toFixed(1)) },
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
  anchors: { // HIBISCUS_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：crownBlossom/flowerLilac→紫轴 ✓ / flowerWhite/flowerPink/flowerRose/
    // column→亮支白端 ✓（蕊柱奶油黄非绿非天归亮支记档）/ flowerEye mean 111 两判
    // 均不进→branch 余项（朵级心部深洋红小面积记档）/ leaf→绿支 ✓）
    leaf: { hex: '#3a6344', rgb: [58, 99, 68], gMinusR: 41 },
    flowerWhite: { hex: '#f5f2ec', rgb: [245, 242, 236], mean: 241.0 },
    flowerPink: { hex: '#f0c4cd', rgb: [240, 196, 205], mean: 213.7 },
    flowerLilac: { hex: '#c9b7dd', rgb: [201, 183, 221], absRMinusG: 18, blMinusR: 20 },
    flowerRose: { hex: '#ab5f92', rgb: [171, 95, 146], mean: 137.3 },
    flowerEye: { hex: '#b0326a', rgb: [176, 50, 106], mean: 110.7 },
    column: { hex: '#ead9a6', rgb: [234, 217, 166], mean: 205.7 },
    crownBlossom: { hex: '#c9bdd1', rgb: [201, 189, 209], absRMinusG: 12, blMinusR: 8, mean: 199.7 },
  },
  bands: { defaultFlower: [0.25, 0.55] }, // 花叶同放中档混布起步带（cerasifera 型邻带）——Step 4 判读输入，越带报回不自行调带
}, null, 2));
