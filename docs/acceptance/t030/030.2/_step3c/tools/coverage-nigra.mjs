// T030.2 紫竹冠带绿覆盖量化（本地 node，零依赖——coverage-moso.mjs 结构件直接派生
// 〔PNG 解码/差分掩膜/skyRef 空帧采样护栏/三分结构/行带剖面逐字〕+ **竹族观秆色卡
// 口径（紫竹差异面——秆色不全绿）**：
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leafUpper #46753f〔g−r 47〕
//     / leafLower #86a878〔g−r 34〕/ culmYoung #6b774c〔g−r 12 弱绿〕/ crown #53754c
//     〔g−r 34〕绿支 ✓——**vs 毛竹全材质面皆绿：紫竹秆色 S2–S4 非绿支**（S2 黄绿
//     #727152 g−r −1 / S3 棕褐 #615141 g−r −16 / S4 紫黑 #574f53 g−r −8）⇒ greenPct
//     = 叶幕绿覆盖 + 幼秆绿段〔「翠绿叶幕 × 三色秆线」的观秆双轴读向——非全株
//     绿覆盖，低于 moso 60.7% 为设计内〕；
//   · **紫黑秆暗端窗**（mature 卡判读位——替代 moso 白粉亮端窗的观秆窗）：culmOld
//     #574f53 (87,79,83) luma ≈82 / spread 8——低饱暗端双阈 luma ≤ 110 ∧ spread ≤ 30
//     （S3 棕褐 luma ≈82.3 / spread 32 边缘带外、受光灰紫亮部 (128,125,139) luma ≈127
//     带外——窗收敛在背光/暗部紫黑读向）；**净紫黑差 = mature 窗 − default 窗**
//     〔双帧差分——双卡几何恒等 F5 ⇒ 差分 = 纯色层信号的结构性保证；mature =
//     ageT 重映射紫黑主导 ⇒ 窗人口显著上抬〕；
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏 + 蓝主导双判同族先例；
//   · branch = 余项（S2/S3 转色秆 + 深荫/影 + AA 边带 + 高光伪影信息位）。
// 用法：node coverage-nigra.mjs <empty.png> <mounted.png> <default|mature> > <out.json>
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
if (mode !== 'default' && mode !== 'mature') throw new Error(`未知模式: ${mode}（default|mature）`);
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
let tree = 0, shadows = 0, green = 0, nigraWin = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg = 0, vb = 0, vluma = 0, vspread = 0; // 紫黑窗均值
const bands = []; // 行带剖面（60px——密丛二段式读向 + 帧底护栏）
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
    bands[band] ??= { diff: 0, green: 0, nigra: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴——叶幕 + 幼秆绿段〕再紫黑暗端窗〔低饱双阈〕余项 branch：
    // S2 黄绿/S3 棕褐转色秆落 branch——观秆三色秆线的混置读向信息位）
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      continue;
    }
    // 紫黑秆暗端窗（mature 卡主窗 / default 紫黑秆线段——culmOld #574f53 luma ≈82/spread 8；
    // 受光灰紫亮部 luma ≈127 带外：窗收敛在背光/暗部紫黑读向）
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (luma <= 110 && spread <= 30) {
      nigraWin++;
      bands[band].nigra++;
      vr += r; vg += g; vb += bl; vluma += luma; vspread += spread;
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
    nigraPct: bd.diff ? Number((100 * bd.nigra / bd.diff).toFixed(0)) : null,
    nigraPx: bd.nigra,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  // 叶幕绿覆盖主读数（紫竹秆色 S2–S4 非绿支——greenPct = 叶幕绿 + 幼秆绿段，
  // 低于 moso 全株绿覆盖为设计内——观秆双轴读向之一）
  greenPct: Number(((green / t) * 100).toFixed(1)),
  greenPx: green,
  nigraWinPct: Number(((nigraWin / t) * 100).toFixed(1)),
  nigraWinPx: nigraWin,
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // 紫黑秆暗端窗活体读数（culmOld #574f53 的像素收敛位——净紫黑差 = mature 窗 − default 窗）
  nigraMean: nigraWin > 0 ? {
    rgb: [Number((vr / nigraWin).toFixed(1)), Number((vg / nigraWin).toFixed(1)), Number((vb / nigraWin).toFixed(1))],
    luma: Number((vluma / nigraWin).toFixed(1)),
    spread: Number((vspread / nigraWin).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // NIGRA_PRESET_COLOR_ANCHORS（profile 冻结表 8 键——方向一致性判读输入；
    // 落支：leafUpper/Lower·crown·culmYoung → 绿支 ✓〔g−r 47/34/34/12〕/
    // culmStageS2/S3 → 非绿支〔g−r −1/−16——转色秆落 branch 信息位〕/
    // culmOld → 紫黑暗端窗 ✓〔luma ≈82/spread 8〕/ crownMature #465048 g−bl = 8
    // 边缘带外〔远读混相边缘锚——落 branch 如实记档非绿支判据边界〕）
    leafUpper: { hex: '#46753f', rgb: [70, 117, 63], gMinusR: 47, note: '叶上面翠绿（近轴面——「绿叶、紫竿」高对比并置的叶侧锚）' },
    leafLower: { hex: '#86a878', rgb: [134, 168, 120], gMinusR: 34, note: '叶下面淡绿（离轴面）' },
    culmYoung: { hex: '#6b774c', rgb: [107, 119, 76], gMinusR: 12, note: '幼秆绿（S1 龄相谱幼端 = 秆材质构造色/trunkColor 同源）' },
    culmStageS2: { hex: '#727152', rgb: [114, 113, 82], gMinusR: -1, note: '转色初期黄绿（S2——非绿支落 branch：点斑纹理归 3b SDF 内部）' },
    culmStageS3: { hex: '#615141', rgb: [97, 81, 65], gMinusR: -16, note: '转色密斑棕褐（S3——非绿支落 branch）' },
    culmOld: { hex: '#574f53', rgb: [87, 79, 83], luma: 82, spread: 8, note: '成熟紫黑（S4 老端锚 = mature 卡 ageT 重映射紫黑主导端——紫黑暗端窗）' },
    crown: { hex: '#53754c', rgb: [83, 117, 76], gMinusR: 34, note: '混龄远读冠色（default 卡——CROWN_PRESETS default 行）' },
    crownMature: { hex: '#465048', rgb: [70, 80, 72], gMinusR: 10, gMinusB: 8, note: '成熟紫黑远读冠色（mature 卡——CROWN_PRESETS mature 行；g−bl = 8 双阈边缘带外：远读混相边缘锚如实记档）' },
  },
  bands: null, // 密丛二段式口径（绿支主读数 + 紫黑暗端窗 + 行带剖面——冠带 ⊂ 植株上段
  // 读向：枝下高比 0.55–0.65 ⇒ 叶簇主带 ≈ 上段 0.35–0.45×h 行带 greenPct 高、下段
  // 裸秆带行带 = 三色秆色竖线稀疏列（greenPct 低非零 + nigra/other 秆色支）——
  // 密丛二段式株型的行带验证）
}, null, 2));
