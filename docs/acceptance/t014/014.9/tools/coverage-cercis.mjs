// T014.9 紫荆双卡花/绿覆盖量化（本地 node，零依赖——014.8 coverage-camellia.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **紫红花轴主读向花支口径承接
// ——014.7 带失效裁定后口径：主读数 = 紫红轴（redAxis），白端伪影不入花读数**
// 〔任务书 Acceptance 既定——014.9:56；brightWhite 支为信息读数〕）。**无冠带窗**：
// 紫荆多干扇形开张丛整丛剪影（同 hibiscus/rosa/rhododendron/camellia）——全帧
// 差分即冠带语义（灌木族同款）。判据（default/foliage 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式（蓝主导双判 bl−r>20 且
//     bl≥g 剔除——紫荆叶 #40703a (64,112,58) bl−r −6 不触发，叶保留/天仍剔）；
//   · **default 主读数 = flowerSplit.redAxis（紫红轴双判据 r−g≥30 且 mean>80——
//     「紫荆」紫红主锚：flowerPurpleRed #b03a63 (176,58,99) r−g 118/mean 111 ✓ +
//     flowerMagenta #c2528f (194,82,143) r−g 112/mean 139.7 ✓ + flowerPink
//     #e3a8c8 (227,168,200) r−g 59/mean 198.3 ✓ + crownBlossom #9c5a72
//     (156,90,114) r−g 66/mean 120 ✓——三端点谱 + 远读混相端全落紫红轴；**无白端
//     谱锚**〔f. alba 域外——裁定 9；brightWhite 支在紫荆主要承载灰白老干人口
//     〔oldStem #8b8578 mean 130.7 > 120 亮支——**裸枝相结构性人口非白花伪影**，
//     先花后叶下灰白老干为干生花背景幕的合法可见面——记档〕〕——**裸枝满花
//     「紫红花雾」主读向的像素投影读数**；**保守并集记档**：嫩红褐枝端 twig
//     #7d4030 (125,64,48) r−g 61/mean 79 处红轴阈下沿（锚值差 1——受光后中距
//     像素可越阈落红轴：皮两段谱嫩端，中距不可分，近帧判读位分离——camellia/
//     rhododendron/rosa 同位口径）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.8）；vs 叶锚
//     #40703a (64,112,58)〔g−r 48 族内最高 G 端亮绿主锚〕方向一致性判读输入
//     greenMean；default 帧 = 近零残叶（先花后叶裸枝相——减载型读向）；
//   · branch = 余项（枝干透现 + 深荫/边混——紫荆 oldStem r−g 6 mean 130.7 落
//     亮支不落余项，嫩端 twig 阈沿两栖）；selfBoxPct = 差分包围盒实体度
//     〔裸枝透空相实体度天然低于密丛——V 形开张丛读向〕。
//   · **foliage 帧 = 绿支基线 + 嫩红褐端残留读数**（花路由结构性关闭——红支残值
//     = 皮两段谱嫩红褐端固有人口〔结构性——非花路由泄漏〕；两卡同骨架同机位
//     M14 档差分 = 花人口净差读向）。
// 起步带记档（Step 4/主代理裁定输入——**无先验带**：014.7 主代理裁定观花覆盖带
// [0.25,0.55] 判失效（rosa 白端伪影）——归族门 014.13 以真红值重定带；本工具主读数
// = 紫红轴，与 rhododendron 红支 2.3% / rosa 真红 4.7% / camellia 红支（帧底
// 分离前 3.1%）同数量级对照〔束级统计花卡在 M14 观距的物理天花板内自洽判读〕）；
// green 无硬带（信息读数）；foliage 红支无硬带（嫩端残留的结构性读数）。
// 用法：node coverage-cercis.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
    // 分母护栏（两卡同式——蓝主导双判：真蓝天恒 bl≥g、叶绿恒 g>bl）
    if (bl - r > 20 && bl >= g) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（先绿〔双轴〕再花〔紫红轴主读 + 亮支信息位——014.7 带失效裁定口径〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 花支 = 紫红轴双判据（r−g≥30 且 mean>80——「紫荆」紫红主锚主读数）∪ 亮支（mean>120
    // ——紫荆无白花谱锚〔f. alba 域外〕，亮支主要承载灰白老干人口〔裸枝相结构性〕
    // ——信息位，不入主读数）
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
  anchors: { // CERCIS_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerPurpleRed/flowerMagenta/flowerPink/crownBlossom→紫红轴 ✓（三端点谱
    // + 远读混相端全落）/ leaf + crownFoliage→绿支 ✓；**亮支结构性记档**：oldStem
    // #8b8578 mean 130.7 → 亮支（灰白老干裸枝相合法人口——非白花伪影，主读数不受
    // 影响）；保守并集记档：twig 嫩红褐端 r−g 61/mean 79 处红轴阈下沿（受光后可越阈
    // ——皮两段谱嫩端，近帧判读位分离，camellia/rhododendron/rosa 同位口径）
    leaf: { hex: '#40703a', rgb: [64, 112, 58], gMinusR: 48 },
    flowerPurpleRed: { hex: '#b03a63', rgb: [176, 58, 99], rMinusG: 118, mean: 111 },
    flowerMagenta: { hex: '#c2528f', rgb: [194, 82, 143], rMinusG: 112, mean: 139.7 },
    flowerPink: { hex: '#e3a8c8', rgb: [227, 168, 200], rMinusG: 59, mean: 198.3 },
    crownBlossom: { hex: '#9c5a72', rgb: [156, 90, 114], rMinusG: 66, mean: 120 },
    crownFoliage: { hex: '#517548', rgb: [81, 117, 72], gMinusR: 36 },
    twig: { hex: '#7d4030', rgb: [125, 64, 48], rMinusG: 61, mean: 79 },
    oldStem: { hex: '#8b8578', rgb: [139, 133, 120], rMinusG: 6, mean: 130.7 },
  },
  bands: null, // 014.7 主代理裁定：观花覆盖带 [0.25,0.55] 判失效（rosa 白端伪影）——归族门
  // 014.13 以真红值重定带；本读数 = 紫红轴主读数，与 rhododendron 红支 2.3% / rosa
  // 真红 4.7% 同数量级对照（Step 4 判读输入——落带外只记档上报不硬回调）
}, null, 2));
