// T014.3 珊瑚树双卡绿/白覆盖量化（本地 node，零依赖——014.2 coverage-pittosporum.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/绿支判据逐字〕+ **白系双轴三分判据合流**〔013.1
// crownband-white 亮支+蓝移支 ∥ 013.4 mume 教训：白/黄白小卡 × 绿天混色勿单轴绿剔——
// 无剔除三分结构〕）。**无冠带窗**：珊瑚树全冠贴地密生〔minY ≡ 0 + 近地面密生地板
// 0.58——无乔木清干段〕，干柱区经差分掩膜天然排除背景后以 branch 保守位计——全帧
// 差分即冠带语义（euonymus/pittosporum 灌木族同款）。
// 判据（default/blossom 两模式）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏分卡：default = bl−r>20 仅蓝支剔除
//     （绿冠 g−r 合法主导——族先例修正同位）；blossom = bl−g>10 天混支护栏（白系花色
//     近中性暖向，蓝天 G≥B 结构性轴外——013.8 blossom 护栏同位）；
//   · **blossom 主对账 = whitePct**（M25 白覆盖——裁定 B 配比对账准绳：花序卡结构份额
//     0.483–0.55 的像素投影读数）：white = **亮支（r>165 && g>150 && bl>150——
//     flowerWhite #f6f4ec (246,244,236) 全通道过阈 ✓ / flowerCream #efe7c6 (239,231,198)
//     全通道过阈 ✓〕∪ 蓝移支（bl−r>24 && mean>100——阴面花蓝移 + 花缘天混亮族，013.1
//     crownband-white 逐字）**；先绿判据（g>r+8 && g>bl+8 双轴——天混 bl≥g 不进绿）再
//     white 三分（mume 无剔除三分结构——白系勿单轴绿剔教训）；
//   · default 主读数 = greenPct（常绿深绿宽幅密丛主导读向——「上面深绿色有光泽」四源）
//     + greenMean 方向一致性判读输入（vs 叶锚 #2e5e40 (46,94,64)〔g−r=48 族内最深绿端〕）；
//   · branch = 枝干透现 + 深荫/边混不可分类保守位；selfBoxPct = 差分包围盒实体度。
// 起步带记档（**两候选带并记——Step 4/主代理裁定输入，越带报回不自行调带**）：
//   白系带 [0.75, 0.90]（花木族满壳型——覆冠句「completely covering the plant」先验，
//   裁定 B 起步带）/ 白点层带 [0.30, 0.55]（osmanthus 点簇层口径候选——花叶同放混布的
//   稀端先例）；green 无硬带（信息读数）。
// 用法：node coverage-viburnum.mjs <empty.png> <mounted.png> <default|blossom> > <out.json>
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
if (mode !== 'default' && mode !== 'blossom') throw new Error(`未知模式: ${mode}（default|blossom）`);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, white = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let wr = 0, wg = 0, wb = 0, wluma = 0; // white 均值
let whiteBright = 0, whiteBlueShift = 0;
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏分卡（default 蓝支 / blossom 天混支——白系近中性暖向，G≥B 轴自防）
    if (mode === 'default' && bl - r > 20) { shadows++; continue; }
    if (mode === 'blossom' && bl - g > 10) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    // 三分（无剔除——mume 教训白系勿单轴绿剔）：先绿（双轴 g>r+8 && g>bl+8——天混 bl≥g 不进绿）
    if (g > r + 8 && g > bl + 8) {
      green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 白系双轴（crownband-white 逐字）：亮支 ∪ 蓝移支（互斥计数取首中支）
    if (r > 165 && g > 150 && bl > 150) { white++; whiteBright++; wr += r; wg += g; wb += bl; wluma += mean; continue; }
    if (bl - r > 24 && mean > 100) { white++; whiteBlueShift++; wr += r; wg += g; wb += bl; wluma += mean; continue; }
    branch++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  whitePct: Number(((white / t) * 100).toFixed(1)),
  whiteBranches: { brightPct: Number(((whiteBright / t) * 100).toFixed(1)), blueShiftPct: Number(((whiteBlueShift / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  whiteMean: white > 0 ? {
    rgb: [Number((wr / white).toFixed(1)), Number((wg / white).toFixed(1)), Number((wb / white).toFixed(1))],
    rMinusG: Number((wr / white - wg / white).toFixed(1)),
    luma: Number((wluma / white).toFixed(1)),
  } : null,
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  anchors: { // VIBURNUM_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入）
    leaf: { hex: '#2e5e40', rgb: [46, 94, 64], gMinusR: 48 },
    flowerWhite: { hex: '#f6f4ec', rgb: [246, 244, 236], rMinusG: 2 },
    flowerCream: { hex: '#efe7c6', rgb: [239, 231, 198], rMinusG: 8 },
    crownBlossom: { hex: '#6a8b74', rgb: [106, 139, 116] },
  },
  bands: { whiteFullShell: [0.75, 0.9], whiteDotLayer: [0.3, 0.55] }, // 两候选带并记——裁定 B 输入，越带报回不自行调带
}, null, 2));
