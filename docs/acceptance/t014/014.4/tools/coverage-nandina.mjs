// T014.4 南天竹双卡绿/红紫覆盖量化（本地 node，零依赖——014.3 coverage-viburnum.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构逐字〕+ **红紫复合口径改写**〔013 族
// persica/lagerstroemia 色带口径先例——r 主导双轴红支 + 高饱和红点层 + 伴生绿保留
// 三分：红叶+红果同窗复合读数，非单支红剔〕）。**无冠带窗**：南天竹上部叶冠 +
// 下部裸茎二段剪影——干柱区经差分掩膜天然排除背景后以 branch 保守位计——全帧
// 差分即冠带语义（euonymus/pittosporum/viburnum 灌木族同款）。
// 判据（default/autumn 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式：bl−r>20 蓝支剔除（绿冠
//     g−r 主导 / 红冠 r−bl 主导均合法——蓝天 B>R 结构性轴外）；
//   · **default 主读数 = greenPct**（常绿深绿疏朗丛主导读向——「上面深绿色」FRPS
//     主锚；疏朗丛口径 = 双轴绿判据 g>r+8 && g>bl+8〔mume 白系教训双轴勿单轴绿剔的
//     对偶位——天混 bl≥g 不进绿〕）+ greenMean 方向一致性判读输入（vs 叶锚 #2c5a4c
//     (44,90,76)〔g−r 46 深绿 + b−r 32 蓝绿 undertone〕）；
//   · **autumn 主对账 = redPct（红紫复合覆盖——r 主导双轴 r>g+8 && r>bl+8**：红叶键控
//     场〔mix leaf↔autumn 的红紫端〕+ 红果序卡同窗复合口径；P3「约半树红橙铜调」
//     的像素投影读数）+ **redDotPct（红点层——r>150 && r−g>70 高饱和鲜果端**：果
//     序卡红浆果统计谱主端 fruit #c22a2e (194,42,46) r−g 152 ✓ vs 键控红叶 #8e3040
//     (142,48,64) r−g 94 的鲜果带分层；朵/果级亚像素零承诺——序级红点簇层可见性
//     证据读数，osmanthus 白点层纪律对位）+ greenPct（伴生绿叶保留读数——满叶
//     语义零减载的对账面）；
//   · branch = 枝干透现（cane 裸茎带 + 深荫/边混不可分类保守位）；selfBoxPct = 差分
//     包围盒实体度。
// 起步带记档（Step 4/主代理裁定输入，越带报回不自行调带）：autumn 红紫复合带
//   [0.30, 0.60]（P3 约半树典型档的像素域——键控卡级 50% 红占比 × 卡面积投影带；
//   「not dependable」变幅张力记档不承重）；green 无硬带（信息读数——疏朗丛
//   canopyDensity 0.86 × 大卡 10×+ 面积等效的密度读数）；redDot 无硬带（信息读数）。
// 用法：node coverage-nandina.mjs <empty.png> <mounted.png> <default|autumn> > <out.json>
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
if (mode !== 'default' && mode !== 'autumn') throw new Error(`未知模式: ${mode}（default|autumn）`);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, red = 0, redDot = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let rr = 0, rg = 0, rb = 0, rluma = 0; // red 均值
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（两卡同式——蓝支剔除：绿冠/红冠两主相均 r 主或 g 主，蓝天 B>R 轴外）
    if (bl - r > 20) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（013 族色带口径派生——双轴判据勿单轴剔）：
    // 先绿（双轴——天混 bl≥g 不进绿）再红紫（r 主导双轴——红叶键控 + 红果同窗复合）
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    if (r > g + 8 && r > bl + 8) {
      red++;
      rr += r; rg += g; rb += bl; rluma += mean;
      if (r > 150 && r - g > 70) redDot++; // 红点层（高饱和鲜果端——序级红点簇层可见性证据）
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
  greenPct: Number(((green / t) * 100).toFixed(1)),
  redPct: Number(((red / t) * 100).toFixed(1)),
  redDotPct: Number(((redDot / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  redMean: red > 0 ? {
    rgb: [Number((rr / red).toFixed(1)), Number((rg / red).toFixed(1)), Number((rb / red).toFixed(1))],
    rMinusG: Number((rr / red - rg / red).toFixed(1)),
    luma: Number((rluma / red).toFixed(1)),
  } : null,
  anchors: { // NANDINA_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入）
    leaf: { hex: '#2c5a4c', rgb: [44, 90, 76], gMinusR: 46 },
    autumn: { hex: '#8e3040', rgb: [142, 48, 64], rMinusG: 94 },
    fruit: { hex: '#c22a2e', rgb: [194, 42, 46], rMinusG: 152 },
    crownAutumn: { hex: '#7b3a41', rgb: [123, 58, 65] },
  },
  bands: { autumnComposite: [0.3, 0.6] }, // P3 约半树典型档像素域候选带——Step 4 判读输入，越带报回不自行调带
}, null, 2));
