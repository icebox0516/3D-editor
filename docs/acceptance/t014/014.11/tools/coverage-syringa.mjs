// T014.11 紫丁香双卡紫花/绿覆盖量化（本地 node，零依赖——coverage-cercis.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **紫花轴口径换装——观花子域紫花
// 色谱位首例的读数方案（任务书 Acceptance 既定：红轴白端伪影护栏链 + 紫红花雾
// crownBlossom 远读——cercis 紫红轴先例对位 + gardenia 双帧差分/行带剖面护栏承接〕
// ）。判据（default/foliage 两模式各跑一次，净花读数 = default 紫轴 − foliage
// 紫轴〔双帧差分〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式（蓝主导双判 bl−r>20 且
//     bl≥g 剔除——紫丁香叶 #2e5947 (46,89,71) bl−r −25 不触发，叶保留/天仍剔；
//     天空为静态背景本就被差分掩膜排除，蓝护栏兜底近地平线雾白端）；
//   · **紫轴信号窗 = 双端谱窗（开淡紫端蓝紫主导双判 bl−r≥5 且 bl>g ∪ 蕾深紫红
//     端 r−g≥25 且 bl−g≥25 且 mean>60）**：
//     —— 开淡紫主锚 flowerLilac #b9a3c4 (185,163,196) bl−r +11/bl>g ✓〔四源紫主锚
//     ——FRPS「花冠紫色」/ FOC "lilac" / NC "lilac-purple" / Bean's "pale lilac"〕+
//     末花淡褪端 flowerFade #e2dde9 (226,221,233) bl−r +7/bl>g ✓〔三时点色变链
//     末端〕+ 远读混相端 crownBlossom #6d7a7f (109,122,127) bl−r +18/bl>g ✓
//     〔**族内首蓝紫主导冠色行**——紫花雾远读〕；
//     —— 蕾深紫红端 bud #7d3863 (125,56,99) r−g 69/bl−g 43/mean 93.3 ✓〔蕾深开浅
//     对比显著的蕾端谱——hab1/bud 双问；紫红相非纯红：bl 通道显著高于 g〕；
//     —— **AA 护栏**：淡紫花 × 暗背景 50% 混 (≈92,81,98) bl−r +6 ≥ 5 仍在窗（AA
//     边带像素合法紫轴读向——低幅边带）；花 × 绿叶 ≥70% 混随主谱入窗；
//     —— **白端伪影护栏**（014.7 rosa 教训链）：纯白/灰白高亮（无蓝倾向——bl−r
//     < 5）不入紫轴（落余项信息位）；末花淡褪近白端带紫余韵 bl−r +7 与纯白伪影
//     分立——**双帧差分为最终护栏**（foliage 帧紫轴残值 = 高光/天光混结构性人口
//     ，净差 = 真花人口）；
//     —— **红轴伪影护栏**：皮两段谱嫩绿端 twig #5f7049 g 主导落绿支、老灰褐端
//     oldStem #898274 r−g 7 < 25 落余项——皮不污染紫轴/红端不入主读数；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.10）；vs 叶锚
//     #2e5947 (46,89,71)〔g−r 43 深绿主锚——「上面深绿色」FRPS + bluish-green 尾〕
//     方向一致性判读输入 greenMean；default 帧 = 盛花满冠深绿叶幕（花叶同放
//     ——绿支为主量）；
//   · branch = 余项（枝干透现 + 深荫/影 + 纯白高光伪影信息位——oldStem #898274
//     mean 127.7 落余项〔灰褐老干〕）+ 行带剖面（60px 行带紫轴占比剖面——帧底
//     混入集中于底带、花人口应分布于冠带〔gardenia 行带分离机制同款〕）。
// 起步带记档（Step 4/主代理裁定输入——**无先验带**：014.7 观花覆盖带 [0.25,0.55]
// 判失效（rosa 白端伪影）归族门 014.13 重定；本工具主读数 = 双帧紫轴净差，与
// cercis 紫红轴 2.8% / rhododendron 2.3% / rosa 真红 4.7% / gardenia 白轴同数量级
// 对照预期〔序级统计卡 18–31 序/株 @M14 观距的物理天花板内自洽判读〕）；
// green 无硬带（信息读数）；foliage 紫轴残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-syringa.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, purple = 0, purpleLilac = 0, purpleBud = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let pr = 0, pg = 0, pb = 0, pluma = 0; // purple 均值
const bands = []; // 行带剖面（60px——帧底护栏：紫轴应分布于冠带非底带）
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
    bands[band] ??= { diff: 0, green: 0, purple: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再紫〔双端谱窗——红轴白端伪影护栏链〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 紫轴信号窗 = 开淡紫端（bl−r≥5 且 bl>g——蓝紫主导：lilac/fade/crownBlossom）
    // ∪ 蕾深紫红端（r−g≥25 且 bl−g≥25 且 mean>60——紫红相 bl 通道显著高于 g）
    const lilacSide = bl - r >= 5 && bl > g;
    const budSide = r - g >= 25 && bl - g >= 25 && mean > 60;
    if (lilacSide || budSide) {
      purple++;
      if (lilacSide) purpleLilac++; else purpleBud++;
      bands[band].purple++;
      pr += r; pg += g; pb += bl; pluma += mean;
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
    purplePct: bd.diff ? Number((100 * bd.purple / bd.diff).toFixed(0)) : null,
    purplePx: bd.purple,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  purpleAxisPct: Number(((purple / t) * 100).toFixed(1)),
  purpleAxisPx: purple,
  purpleSplit: { lilacSide: Number(((purpleLilac / t) * 100).toFixed(1)), budSide: Number(((purpleBud / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  purpleMean: purple > 0 ? {
    rgb: [Number((pr / purple).toFixed(1)), Number((pg / purple).toFixed(1)), Number((pb / purple).toFixed(1))],
    blMinusR: Number((pb / purple - pr / purple).toFixed(1)),
    luma: Number((pluma / purple).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // SYRINGA_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerLilac/flowerFade/crownBlossom→紫轴开淡紫端 ✓（bl−r≥5 且 bl>g）/
    // bud→紫轴蕾端 ✓（r−g 69/bl−g 43/mean 93.3）/ leaf + crownLeaf + twig→绿支 ✓
    // 〔twig g−r 17 绿支〕/ oldStem #898274 mean 127.7→余项〔灰褐老干〕
    leaf: { hex: '#2e5947', rgb: [46, 89, 71], gMinusR: 43 },
    flowerLilac: { hex: '#b9a3c4', rgb: [185, 163, 196], blMinusR: 11, mean: 181.3 },
    flowerFade: { hex: '#e2dde9', rgb: [226, 221, 233], blMinusR: 7, mean: 226.7 },
    bud: { hex: '#7d3863', rgb: [125, 56, 99], rMinusG: 69, blMinusG: 43, mean: 93.3 },
    crownBlossom: { hex: '#6d7a7f', rgb: [109, 122, 127], blMinusR: 18, mean: 119.3 },
    crownLeaf: { hex: '#3c765f', rgb: [60, 118, 95], gMinusR: 58 },
    twig: { hex: '#5f7049', rgb: [95, 112, 73], gMinusR: 17 },
    oldStem: { hex: '#898274', rgb: [137, 130, 116], mean: 127.7 },
  },
  bands: null, // 014.7 观花覆盖带 [0.25,0.55] 判失效（rosa 白端伪影）——归族门 014.13
  // 以净差值重定带；本读数 = 双帧紫轴净差（default 紫轴 − foliage 紫轴），与 cercis
  // 紫红轴 2.8% / rhododendron 2.3% / rosa 真红 4.7% 同数量级对照（Step 4 判读输入
  // ——落带外只记档上报不硬回调）
}, null, 2));
