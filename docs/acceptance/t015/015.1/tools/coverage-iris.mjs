// T015.1 鸢尾双卡蓝紫花/绿覆盖量化（本地 node，零依赖——coverage-nerium.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面逐字〕+ **蓝紫花轴口径换装**：
// iris 花色 **B 通道主导**〔flowerViolet #8679c4 bl−r 62 / flowerDeep #564a8c bl−r 54
// / styleBlue #a9b4d9 bl−r 48——族内首个 B 主导花色轴〕⇒ **先例硬编码天空护栏
// （bl−r>20 且 bl≥g）会误剔蓝紫花像素**——护栏换装 = **空帧天空采样参照**（取空帧
// 上部 300 行中位色 skyRef，变像素与 skyRef 三通道距离 < 30 且 bl≥g 判天空剔除——
// 数据驱动自适应，蓝紫花〔距离远：flowerViolet vs 天空谱位分立〕保留）。判据
// （default/foliage 两模式各跑一次，净花读数 = default 蓝紫轴 − foliage 蓝紫轴
// 〔双帧差分——高光/天光混结构性人口的最终护栏，nerium 同款〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏如上；
//   · **蓝紫花轴信号窗 = bl−r≥30 且 bl>g**：
//     —— flowerViolet (134,121,196) bl−r 62/bl−g 75 ✓〔FRPS「花蓝紫色」主锚——垂瓣
//     主面/旗瓣谱〕+ flowerDeep (86,74,140) bl−r 54 ✓〔同花深浅双谱深端〕+ styleBlue
//     (169,180,217) bl−r 48/bl−g 37 ✓〔花柱瓣化淡蓝第三层〕——三层花被全谱入窗；
//     —— **AA 护栏记档**：violet × 叶 ≥50% 混 (128,138,134) bl−r 6 → 余项（AA 边带
//     损失记档——净读数下界口径）；violet × 天空混仍 bl 主导入窗（近 skyRef 端已被
//     采样护栏先剔）；
//     —— **白端伪影护栏**：crestWhite #f4f1ea (244,241,234) bl−r −10 < 30 不入蓝紫轴
//     （落余项——白鸡冠冠饰线 + 高光/天光混结构性人口；014.7 rosa 白端教训链承接）
//     ；antherYellow #e8c63c bl−r −172 → 余项 ✓〔黄药点亚像素弱表达不入花轴〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.12）：leaf #7a9a48
//     〔g−r 32 黄绿主锚〕/ scape #6e9450 〔g−r 38〕/ bract #83a455 〔g−r 33〕/
//     **crownBlossom #798579 (121,133,121) g−r 12/g−bl 12 双轴恰入绿支**〔蓝紫花点 ×
//     黄绿叶扇 RGB 近衡混相的远读落位——「herb canopy 语义读丛簇绿」的像素侧印证〕
//     / crownFoliage #8baf54 〔g−r 36 最亮黄绿端〕——**丛带绿覆盖主读数**（草本体量
//     主体 = fan 叶扇）；
//   · branch = 余项（葶管透现 + 深荫/影 + 白冠饰/黄药点 + 纯白高光伪影信息位）
//     + 行带剖面（60px 行带蓝紫轴占比剖面——帧底状态栏文字污染护栏：文字混入集中
//     于底带、花人口应分布于丛带〔syringa/nerium 行带分离机制同款〕）。
// 起步带记档（Step 4/主代理裁定输入——herb 族首例**无先验带**：观花覆盖带历史带
// [0.25,0.55] 已判失效归族门重定〔014.12 记档〕；本工具主读数 = 丛带绿覆盖 greenPct
// + 双帧蓝紫轴净差，与山茶红轴 / cercis 紫红轴 2.8% / 紫丁香净紫轴 2.4pp 同数量级
// 对照预期〔18 朵 × 10cm on 0.39m 丛簇 @M3 3m 观距——朵径 10cm ≈ 65–70px/朵的
// 物理读向〕）；green 无硬带（信息读数）；foliage 蓝紫轴残值无硬带（高光结构性
// 读数——净差减数项）。
// 用法：node coverage-iris.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, violet = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg2 = 0, vb = 0, vluma = 0; // violet 均值
const bands = []; // 行带剖面（60px——帧底护栏：蓝紫轴应分布于丛带非底带）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（iris 换装：空帧 skyRef 采样参照——变像素近天空谱位且 bl≥g 剔除；
    // 蓝紫花〔bl−r≥30 谱距 skyRef 通常 > 30 距离〕保留）
    if (bl >= g && skyDist(r, g, bl) < 30) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, violet: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再蓝紫〔bl−r≥30 且 bl>g——三层花被全谱 + AA 边带〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 蓝紫花轴信号窗：flowerViolet/flowerDeep/styleBlue 三锚（bl−r 62/54/48 全入窗）
    const violetHit = bl - r >= 30 && bl > g;
    if (violetHit) {
      violet++;
      bands[band].violet++;
      vr += r; vg2 += g; vb += bl; vluma += mean;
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
    violetPct: bd.diff ? Number((100 * bd.violet / bd.diff).toFixed(0)) : null,
    violetPx: bd.violet,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  violetAxisPct: Number(((violet / t) * 100).toFixed(1)),
  violetAxisPx: violet,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  violetMean: violet > 0 ? {
    rgb: [Number((vr / violet).toFixed(1)), Number((vg2 / violet).toFixed(1)), Number((vb / violet).toFixed(1))],
    blMinusR: Number((vb / violet - vr / violet).toFixed(1)),
    luma: Number((vluma / violet).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // IRIS_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerViolet/flowerDeep/styleBlue→蓝紫轴 ✓（bl−r 62/54/48）/ leaf·scape·
    // bract·crownFoliage→绿支 ✓（g−r 32/38/33/36）/ crownBlossom→绿支 ✓〔g−r 12 双轴
    // 恰入——RGB 近衡混相远读落位丛簇绿〕/ crestWhite→余项 ✓〔bl−r −10 白端伪影
    // 护栏〕/ antherYellow→余项 ✓〔黄药点亚像素〕
    leaf: { hex: '#7a9a48', rgb: [122, 154, 72], gMinusR: 32 },
    scape: { hex: '#6e9450', rgb: [110, 148, 80], gMinusR: 38 },
    bract: { hex: '#83a455', rgb: [131, 164, 85], gMinusR: 33 },
    flowerViolet: { hex: '#8679c4', rgb: [134, 121, 196], blMinusR: 62, mean: 150.3 },
    flowerDeep: { hex: '#564a8c', rgb: [86, 74, 140], blMinusR: 54, mean: 100.0 },
    styleBlue: { hex: '#a9b4d9', rgb: [169, 180, 217], blMinusR: 48, mean: 188.7 },
    crestWhite: { hex: '#f4f1ea', rgb: [244, 241, 234], blMinusR: -10, mean: 239.7 },
    antherYellow: { hex: '#e8c63c', rgb: [232, 198, 60], blMinusR: -172, mean: 163.3 },
    crownBlossom: { hex: '#798579', rgb: [121, 133, 121], gMinusR: 12 },
    crownFoliage: { hex: '#8baf54', rgb: [139, 175, 84], gMinusR: 36 },
  },
  bands: null, // herb 族首例无先验带（014.7 观花覆盖带 [0.25,0.55] 已判失效归族门
  // 014.13 重定——herb 带归族门 T015.x 后续裁定）；本读数 = 丛带绿覆盖 greenPct +
  // 双帧蓝紫轴净差（default 蓝紫轴 − foliage 蓝紫轴），与山茶红轴 / cercis 紫红轴
  // 2.8% / 紫丁香净紫轴 2.4pp 同数量级对照（Step 4 判读输入——落带外只记档上报
  // 不硬回调）
}, null, 2));
