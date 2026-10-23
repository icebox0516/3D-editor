// T015.2 萱草双卡橙红花/绿覆盖量化（本地 node，零依赖——coverage-iris.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+ **橙红
// 花轴口径换装**：hemerocallis 花色 **R 通道主导**〔flowerOrange #e07b2d r−g 101/
// r−b 179 / throatGold #f2b544 r−g 61 / eyePatch #7d3317 r−g 74——FRPS「桔红色」
// 主锚谱系〕⇒ 信号窗 = **r−b≥30 ∧ r−g≥30 双轴**（绿支同款双轴结构对偶；iris 蓝紫
// 轴 bl−r≥30 ∧ bl>g 的 R 轴镜像）。判据（default/foliage 两模式各跑一次，净花读数
// = default 橙红轴 − foliage 橙红轴〔双帧差分——高光/天光混结构性人口的最终护栏，
// iris/nerium 同款〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏（空帧上部 300 行中位色，
//     变像素三通道距离 < 30 且 bl≥g 判天空剔除——iris 教训沿用；橙红花 r>g>b 谱位
//     与天空分立，护栏零误剔）；
//   · **橙红花轴信号窗 = r−b≥30 且 r−g≥30**：
//     —— flowerOrange (224,123,45) r−g 101/r−b 179 ✓〔FRPS「花桔红色」主锚——漏斗
//     花被主面〕+ eyePatch (125,51,23) r−g 74 ✓〔∧形眼斑深端〕+ throatGold
//     (242,181,68) r−g 61 ✓〔金黄喉色层〕——花被三层主谱入窗；
//     —— **AA 护栏记档**：flowerOrange × leaf ≥50% 混 (156,142,60) r−g 14 → 余项
//     （AA 边带损失记档——净读数下界口径，iris violet×叶同款）；
//     —— **白/奶油端伪影护栏**：styleCream #f5e7ce (245,231,206) r−g 14 < 30 不入
//     橙红轴（落余项——蕊柱奶油色亚像素 + 高光/天光混结构性人口）；filamentPale
//     #ead3ac (234,211,172) r−g 23 < 30 → 余项 ✓〔花丝淡色点缀亚像素〕；
//     antherPurple #32212e (50,33,46) r−g 17 → 余项 ✓〔暗紫药点亚像素〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–015.1）：leaf #58a24c
//     〔g−r 74 亮绿主锚〕/ scape #5e9552 〔g−r 55〕/ bract #6bae5b 〔g−r 67〕/
//     crownFoliage #65ba57 〔g−r 86 最亮绿端〕——**丛带绿覆盖主读数**（草本体量
//     主体 = fan 叶丛；crownBlossom #8c9340 g−r 7 双轴不入绿支——远读混相行仅
//     canopy 代理消费，近景帧不落位，记档）；
//   · branch = 余项（葶管透现 + 深荫/影 + 蕊柱奶油/花丝/药点 + 纯白高光伪影信息位）
//     + 行带剖面（60px 行带橙红轴占比剖面——帧底状态栏文字污染护栏：文字混入集中
//     于底带、花人口应分布于葶阵带〔syringa/nerium/iris 行带分离机制同款〕）。
// 起步带记档（Step 4/主代理裁定输入——herb 族无先验观花带〔015.1 记档族带归族门
// 重定〕；本工具主读数 = 丛带绿覆盖 greenPct + 双帧橙红轴净差，与山茶红轴 / cercis
// 紫红轴 2.8% / 紫丁香净紫轴 2.4pp / iris 净蓝紫轴同数量级对照预期〔42 花位 6 开 +
// 蕾串 on ~1.08m 高葶阵 @M8 7m 观距——朵径 ~10.5cm @3m ≈ 65-70px 的物理读向，
// M8 7m 下朵径 ≈ 28px 远读统计混相位〕）；green 无硬带（信息读数）；foliage 橙红轴
// 残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-hemerocallis.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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

// skyRef 采样（空帧上部 300 行中位色——三通道各取中位；数据驱动天空护栏参照）
const skyRows = Math.min(300, a.height);
const sr = [], sg = [], sb = [];
for (let y = 0; y < skyRows; y++) {
  for (let x = 0; x < a.width; x += 7) { // 列抽样（中位数稳定即可）
    const i = (y * a.width + x) * 3;
    sr.push(a.data[i]); sg.push(a.data[i + 1]); sb.push(a.data[i + 2]);
  }
}
sr.sort((p, q) => p - q); sg.sort((p, q) => p - q); sb.sort((p, q) => p - q);
const skyRef = [sr[sr.length >> 1], sg[sg.length >> 1], sb[sb.length >> 1]];
const skyDist = (r, g, bl) => Math.abs(r - skyRef[0]) + Math.abs(g - skyRef[1]) + Math.abs(bl - skyRef[2]);

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, orange = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let orr = 0, og = 0, ob = 0, oluma = 0; // orange 均值
const bands = []; // 行带剖面（60px——帧底护栏：橙红轴应分布于葶阵带非底带）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（iris 换装沿用：空帧 skyRef 采样参照——变像素近天空谱位且 bl≥g 剔除；
    // 橙红花〔r>g>b 谱位〕与天空分立零误剔）
    if (bl >= g && skyDist(r, g, bl) < 30) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, orange: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再橙红〔r−b≥30 且 r−g≥30——花被三层主谱 + AA 边带〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 橙红花轴信号窗：flowerOrange/eyePatch/throatGold 三锚（r−g 101/74/61 全入窗）
    const orangeHit = r - bl >= 30 && r - g >= 30;
    if (orangeHit) {
      orange++;
      bands[band].orange++;
      orr += r; og += g; ob += bl; oluma += mean;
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
    orangePct: bd.diff ? Number((100 * bd.orange / bd.diff).toFixed(0)) : null,
    orangePx: bd.orange,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  orangeAxisPct: Number(((orange / t) * 100).toFixed(1)),
  orangeAxisPx: orange,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  orangeMean: orange > 0 ? {
    rgb: [Number((orr / orange).toFixed(1)), Number((og / orange).toFixed(1)), Number((ob / orange).toFixed(1))],
    rMinusG: Number((orr / orange - og / orange).toFixed(1)),
    rMinusB: Number((orr / orange - ob / orange).toFixed(1)),
    luma: Number((oluma / orange).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // HEMEROCALLIS_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerOrange/eyePatch/throatGold→橙红轴 ✓（r−g 101/74/61）/ leaf·scape·
    // bract·crownFoliage→绿支 ✓（g−r 74/55/67/86）/ styleCream·filamentPale→余项 ✓
    // 〔r−g 14/23 蕊柱奶油/花丝亚像素〕/ antherPurple→余项 ✓〔r−g 17 暗紫药点〕/
    // crownBlossom→余项 ✓〔g−r 7 双轴不入绿支——canopy 代理远读行近景帧不落位记档〕
    leaf: { hex: '#58a24c', rgb: [88, 162, 76], gMinusR: 74 },
    scape: { hex: '#5e9552', rgb: [94, 149, 82], gMinusR: 55 },
    bract: { hex: '#6bae5b', rgb: [107, 174, 91], gMinusR: 67 },
    flowerOrange: { hex: '#e07b2d', rgb: [224, 123, 45], rMinusG: 101, rMinusB: 179, mean: 130.7 },
    eyePatch: { hex: '#7d3317', rgb: [125, 51, 23], rMinusG: 74, rMinusB: 102, mean: 66.3 },
    throatGold: { hex: '#f2b544', rgb: [242, 181, 68], rMinusG: 61, rMinusB: 174, mean: 163.7 },
    antherPurple: { hex: '#32212e', rgb: [50, 33, 46], rMinusG: 17, mean: 43.0 },
    filamentPale: { hex: '#ead3ac', rgb: [234, 211, 172], rMinusG: 23, mean: 205.7 },
    styleCream: { hex: '#f5e7ce', rgb: [245, 231, 206], rMinusG: 14, mean: 227.3 },
    crownBlossom: { hex: '#8c9340', rgb: [140, 147, 64], gMinusR: 7 },
    crownFoliage: { hex: '#65ba57', rgb: [101, 186, 87], gMinusR: 85 },
  },
  bands: null, // herb 族无先验观花带（015.1 记档归族门重定）；本读数 = 丛带绿覆盖
  // greenPct + 双帧橙红轴净差（default 橙红轴 − foliage 橙红轴），与山茶红轴 /
  // cercis 紫红轴 2.8% / 紫丁香净紫轴 2.4pp / iris 净蓝紫轴同数量级对照（Step 4
  // 判读输入——落带外只记档上报不硬回调）
}, null, 2));
