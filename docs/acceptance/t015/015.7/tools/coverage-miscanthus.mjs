// T015.7 芒草双卡净穗轴量化（本地 node，零依赖——coverage-hylotelephium.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+
// **净穗轴首例口径（herb 银白穗色轴首例——族内第七位花色轴）**：芒草穗色 = **双色
// 人口门混生谱**（newSpikeFraction 0.35 posHash——转色中期同刻丛内混生：粉紫新穗
// 端 spikeCopper #c59a92 (197,154,146) 0.35 人口 + 银白成熟端 spikeSilvery
// #d8d5cc (216,213,204) 0.65 人口——色层路由非几何二态〕⇒ 信号窗 = **双窗分别
// 量化**（穗面卡三层色的两端归并：awnBrown #99795b (153,121,91) 膝曲芒丝棕端
// × 0.30 弱强度归粉紫暖窗——穗读数口径记档〕：
//   · **银白端高亮低饱双阈窗**（hosta/zeph 白窗先例沿承）：luma ≥ 165 ∧
//     spread（max−min）≤ 40——spikeSilvery (216,213,204) luma ≈211 / spread 12 ✓
//     〔绢丝暖中性——非净白非冷灰；混相灰绿 crownBlossom (171,187,155) spread 32
//     luma ≈178 带内 ✓（银白 × 灰绿远距混相端的覆盖读向）；天空 bl 主导 spread 大
//     且被 skyRef/蓝主导双判排除〕；
//   · **粉紫端弱双正窗**（hyl 净粉窗 r−g/b−g 双正的暖端近邻——spikeCopper B−G
//     为负 ⇒ 双正轴翻转至暖灰粉序 **r−g ≥ 12 ∧ g−b ≥ 4**）：spikeCopper
//     (197,154,146) r−g 43 / g−b 8 ✓〔红铜-粉紫端：R 主导 + G>B 弱正——柱头紫褐色
//     微观源的统计端〕；awnBrown (153,121,91) r−g 32 / g−b 30 同窗 ✓〔芒丝棕端
//     点——穗面卡三层色的暖端归并〕；叶绿/秆绿 g>r 物理排除、银白端 r−g +3 < 12
//     物理排除〔双窗互斥结构性保证〕；
//   · 判据（default/foliage 两模式各跑一次，**净穗轴 = default 穗轴 − foliage 穗轴**
//     〔双帧差分——穗层仅 default 存在：差分天然消天空/高光结构性人口的最终护栏，
//     族先例同款〕；双窗分别报差分值）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏兜底（空帧上部 300 行中位
//     色，变像素三通道距离 < 30 且 bl≥g 判天空剔除）+ 蓝主导双判（bl−r>20 且
//     bl≥g——day 天空 bl 主导 r 次之〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leaf #8aa878
//     〔g−r 30 **第八绿中绿-灰绿带粉霜端**〕/ stem #7f9668 〔g−r 23 秆绿〕——
//     **喷泉密丛绿覆盖主读数**（体量主体 = fan 叶丛 96 卡密丛带）；
//   · branch = 余项（深荫/影 + 秆管暗面 + AA 边带 + 高光伪影信息位）+ 行带剖面
//     （60px 行带穗轴占比剖面——**穗冠层行带 ⊂ 植株上段读向**：穗位 = 秆顶
//     0.92-1.00×h ⇒ 穗轴人口应集中于植株 bbox 上段行带，中下段行带零穗轴
//     （叶丛层）——禾草双层株型「叶丛为体、银白为冠」读向的行带验证；帧底
//     状态栏文字污染护栏同族先例底带口径〕。
// 起步带记档（Step 4/主代理裁定输入——净穗轴族内首例口径；本工具主读数 = 双帧
// 穗轴双窗净差 + silveryMean/copperMean 活体读数，数量级对照预期：6 序 × 15-40cm
// 大型穗面 @M8 8m on ~1.57m 大丛——顶段穗冠盖度 ~0.4 读向〔crownBlossom 银白
// 穗冠键远读承载的近读实证位〕；slot-0 双色人口实测 2/6 粉紫 + 4/6 银白
// 〔newSpikeCards = 2——0.35 人口〕；near-2m 帧穗大序 ≈139-174px 全形可辨；
// green 无硬带（信息读数）；foliage 穗轴残值无硬带（高光结构性读数——净差减
// 数项〕。**白短波吸收修活体判定位**：3b「不适用」预判交付——若 silveryMean
// r−g 显著负值翻冷（< −5）则校准轮改写预判为适用（coverage 银白窗活体读数
// 位 = 判定证据〕。
// 用法：node coverage-miscanthus.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
  for (let x = 0; x < a.width; x += 7) {
    const i = (y * a.width + x) * 3;
    sr.push(a.data[i]); sg.push(a.data[i + 1]); sb.push(a.data[i + 2]);
  }
}
sr.sort((p, q) => p - q); sg.sort((p, q) => p - q); sb.sort((p, q) => p - q);
const skyRef = [sr[sr.length >> 1], sg[sg.length >> 1], sb[sb.length >> 1]];
const skyDist = (r, g, bl) => Math.abs(r - skyRef[0]) + Math.abs(g - skyRef[1]) + Math.abs(bl - skyRef[2]);

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, silvery = 0, copper = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg = 0, vb = 0, vluma = 0, vspread = 0; // silvery（银白端）均值
let cr = 0, cg = 0, cb = 0, cluma = 0; // copper（粉紫端）均值
const bands = []; // 行带剖面（60px——穗冠层 ⊂ 植株上段读向 + 帧底护栏）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    const luma = 0.299 * r + 0.587 * g + 0.114 * bl;
    // 分母护栏（蓝主导双判 + skyRef 空帧采样参照双承重——day 天空 bl 主导：
    // 银白窗低饱双阈/粉紫窗 r≥g 物理排除天空，skyDist < 30 且 bl≥g 兜底帧间天光微变）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, silvery: 0, copper: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再穗轴双窗〔银白高亮低饱双阈 → 粉紫弱双正序——互斥结构性
    // 保证：spikeSilvery r−g +3 < 12 不入粉紫窗〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      continue;
    }
    // 银白端高亮低饱双阈窗（hosta/zeph 白窗先例沿承——绢丝暖中性端）
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (luma >= 165 && spread <= 40) {
      silvery++;
      bands[band].silvery++;
      vr += r; vg += g; vb += bl; vluma += luma; vspread += spread;
      continue;
    }
    // 粉紫端弱双正窗（暖灰粉序 r−g ≥ 12 ∧ g−b ≥ 4——hyl 净粉窗 r−g/b−g 的暖端近邻；
    // awnBrown 芒丝棕端点 r−g 32/g−b 30 同窗归穗读数）
    if (r - g >= 12 && g - bl >= 4) {
      copper++;
      bands[band].copper++;
      cr += r; cg += g; cb += bl; cluma += mean;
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
    silveryPct: bd.diff ? Number((100 * bd.silvery / bd.diff).toFixed(0)) : null,
    silveryPx: bd.silvery,
    copperPct: bd.diff ? Number((100 * bd.copper / bd.diff).toFixed(0)) : null,
    copperPx: bd.copper,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  // 净穗轴双窗（主读数 = default 窗 − foliage 窗的双帧差分——穗层仅 default；
  // 双窗分别量化：银白端 0.65 人口主档 + 粉紫端 0.35 新穗端）
  silveryAxisPct: Number(((silvery / t) * 100).toFixed(1)),
  silveryAxisPx: silvery,
  copperAxisPct: Number(((copper / t) * 100).toFixed(1)),
  copperAxisPx: copper,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // **银白端活体读数**（spikeSilvery #d8d5cc luma ≈211 / spread 12 绢丝暖中性的像素
  // 收敛位 + 白短波吸收修活体判定位：rMinusG 显著负值翻冷〔< −5〕⇒ 校准轮改写 3b
  // 「不适用」预判为适用）
  silveryMean: silvery > 0 ? {
    rgb: [Number((vr / silvery).toFixed(1)), Number((vg / silvery).toFixed(1)), Number((vb / silvery).toFixed(1))],
    rMinusG: Number((vr / silvery - vg / silvery).toFixed(1)),
    bMinusG: Number((vb / silvery - vg / silvery).toFixed(1)),
    luma: Number((vluma / silvery).toFixed(1)),
    spread: Number((vspread / silvery).toFixed(1)),
  } : null,
  // **粉紫端活体读数**（spikeCopper #c59a92 r−g 43 / g−b 8 红铜-粉紫暖灰粉序的
  // 像素收敛位——柱头紫褐色微观源的统计端；awnBrown 芒丝棕端归并读向）
  copperMean: copper > 0 ? {
    rgb: [Number((cr / copper).toFixed(1)), Number((cg / copper).toFixed(1)), Number((cb / copper).toFixed(1))],
    rMinusG: Number((cr / copper - cg / copper).toFixed(1)),
    gMinusB: Number((cg / copper - cb / copper).toFixed(1)),
    luma: Number((cluma / copper).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // MISCANTHUS_PRESET_COLOR_ANCHORS（profile 冻结表 7 键——方向一致性判读
    // 输入；落支：spikeSilvery→银白窗 ✓〔luma 211 / spread 12〕/ spikeCopper·awnBrown
    // →粉紫窗 ✓〔r−g 43/32 ∧ g−b 8/30 双正序〕/ leaf·stem→绿支 ✓〔g−r 30/23〕/
    // crownBlossom→银白窗带内 ✓〔spread 32 luma 178——银白 × 灰绿混相端〕/
    // crownFoliage→绿支 ✓〔g−r 31〕）
    leaf: { hex: '#8aa878', rgb: [138, 168, 120], gMinusR: 30, note: '第八绿中绿-灰绿带粉霜端' },
    stem: { hex: '#7f9668', rgb: [127, 150, 104], gMinusR: 23, note: '秆绿（default 单卡消费位——scapeClosesAtAlt 标准型管面 foliage 恒 0）' },
    spikeSilvery: { hex: '#d8d5cc', rgb: [216, 213, 204], luma: 211, spread: 12, note: '银白成熟端主档（0.65 人口——银白窗主锚）' },
    spikeCopper: { hex: '#c59a92', rgb: [197, 154, 146], rMinusG: 43, gMinusB: 8, note: '粉紫新穗端（0.35 人口——暖灰粉序弱双正窗主锚）' },
    awnBrown: { hex: '#99795b', rgb: [153, 121, 91], rMinusG: 32, gMinusB: 30, note: '膝曲芒丝棕端点（× 0.30 弱强度——粉紫窗归并穗读数）' },
    crownBlossom: { hex: '#abbb9b', rgb: [171, 187, 155], luma: 178, spread: 32, note: '银白穗冠 × 灰绿叶丛远距混相冠色行（银白窗带内覆盖读向）' },
    crownFoliage: { hex: '#9fbe8c', rgb: [159, 190, 140], gMinusR: 31 },
  },
  bands: null, // 净穗轴族内首例口径（银白端双阈 + 粉紫端暖灰粉序弱双正的双窗分别
  // 量化——vs iris B 主导/hem R 主导/oph 果 B 主导/hosta·zeph 白亮饱双阈/hyl 冷粉
  // 双正后第六种信号窗型·**首个双窗型**）；本读数 = 双帧穗轴双窗净差（default 窗 −
  // foliage 窗）+ silveryMean/copperMean 活体读数；**穗冠层行带 ⊂ 植株上段读向**：
  // 穗轴行带人口应集中于植株 bbox 上段〔穗位 = 秆顶 0.92-1.00×h + 穗面卡上探〕，
  // 中下段行带零穗轴（fan 叶丛层）——禾草双层株型「叶丛为体、银白为冠」读向的行带验证
}, null, 2));
