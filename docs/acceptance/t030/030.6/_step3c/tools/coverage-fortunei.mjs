// T030.6 菲白竹冠带绿覆盖量化（本地 node，零依赖——coverage-propinqua.mjs 结构件直接派生
// 〔PNG 解码/差分掩膜/skyRef 空帧采样护栏/三分结构/行带剖面逐字〕+ **竹族观叶条纹卡口径
// （fortunei 差异面——族内首例叶面材质差分身份位）**：
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：default 卡绿底叶幕 + 弱谱绿秆
//     全材质面皆绿〔leafGreen #4d7c46 g−r 47 / leafLower #8fae86 g−r 12·g−b 31 /
//     culmYoung #6f8f5a g−r 32 / culmOld #8a9a60 g−r 12 / crown #5f8a55 g−r 43——
//     绿秆全绿 moso/propinqua 同型〕⇒ default greenPct = 叶幕绿 + 绿秆线全株绿覆盖；
//     **条纹混色调入绿支记档**：白条纹为叶面反射色层——渲染像素 = leafGreen ↔
//     leafStripeWhite 混色（混色线 g−r 9–47 全落绿支内〔白端锚 #dfe8d8 g−r 9〕
//     ⇒ 条纹像素多入绿支、仅近纯白端入条纹窗——绿支读数 = 叶幕总量口径非纯绿口径；
//   · **条纹白亮窗**（观叶主位判读窗——leafStripeWhite #dfe8d8 (223,232,216)
//     luma ≈228 / g−r 9 / g−b 16 + 黄端变体 leafStripeYellow #cfd39a (207,211,154)
//     luma ≈202 / g−r 4）：亮端低饱和窗 luma ≥ 150 ∧ g ≥ r−6（灰绿白 g 微主或近衡）
//     ∧ |g−b| ≤ 60 ∧ **g−r < 32**〔vs propinqua 白粉窗 <8——白端锚 g−r 9 自身须落
//     窗内的口径放宽；纯绿底 #4d7c46 luma ≈106 被 luma 阈先收〕；**净条纹差 =
//     striped 窗 − default 窗**〔双帧差分——双卡几何恒等 F5 ⇒ 差分 = 纯色层信号的
//     结构性保证；striped = 新叶/上段条纹增强重映射〔部分叶近半白 §4〕⇒ 窗人口
//     显著上抬〕——主仲裁位 = diff-cards（下）；本窗为 coverage 单帧口径；
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏 + 蓝主导双判同族先例；
//   · branch = 余项（深荫/影 + AA 边带 + 高光伪影信息位）。
// 用法：node coverage-fortunei.mjs <empty.png> <mounted.png> <default|striped> > <out.json>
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
if (mode !== 'default' && mode !== 'striped') throw new Error(`未知模式: ${mode}（default|striped）`);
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
let tree = 0, shadows = 0, green = 0, stripeWin = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg = 0, vb = 0, vluma = 0, vgd = 0; // 条纹窗均值
const bands = []; // 行带剖面（60px——密集圆丘满秆叶幕的整丛竖读向 + 帧底护栏）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * bl;
    // 分母护栏（蓝主导双判 + skyRef 空帧采样参照双承重——day 天空 bl 主导）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, stripe: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴——叶幕 + 绿秆线全绿；条纹混色多入绿支〕再条纹白亮窗〔亮端低饱和
    // 观叶主位窗〕余项 branch：深荫/影落 branch——观叶条纹的混置读向信息位）
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      continue;
    }
    // 条纹白亮窗（striped 卡主窗 / default 条纹统计混调 + 亮叶高光段——
    // leafStripeWhite #dfe8d8 luma ≈228/g−r 9/g−b 16：亮端低饱和窗收敛灰绿白读向；
    // **g−r < 32 口径放宽记档**：白端锚 g−r 9 须落窗内〔vs propinqua 白粉窗 <8〕
    // ——纯绿底 #4d7c46 luma ≈106 被 luma 阈先收不入窗）
    if (luma >= 150 && g >= r - 6 && Math.abs(g - bl) <= 60 && g - r < 32) {
      stripeWin++;
      bands[band].stripe++;
      vr += r; vg += g; vb += bl; vluma += luma; vgd += g - r;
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
    greenPx: bd.green,
    stripePct: bd.diff ? Number((100 * bd.stripe / bd.diff).toFixed(0)) : null,
    stripePx: bd.stripe,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  green: {
    pct: Number((100 * green / t).toFixed(1)),
    mean: green > 0 ? [Number((gr / green).toFixed(0)), Number((gg / green).toFixed(0)), Number((gb / green).toFixed(0)), Number((gluma / green).toFixed(1))] : null,
  },
  stripeWin: {
    px: stripeWin,
    pct: Number((100 * stripeWin / t).toFixed(1)),
    mean: stripeWin > 0 ? [Number((vr / stripeWin).toFixed(0)), Number((vg / stripeWin).toFixed(0)), Number((vb / stripeWin).toFixed(0)), Number((vluma / stripeWin).toFixed(1)), Number((vgd / stripeWin).toFixed(1))] : null,
  },
  branchPct: Number((100 * branch / t).toFixed(1)),
  bandProfile,
}, null, 1));
