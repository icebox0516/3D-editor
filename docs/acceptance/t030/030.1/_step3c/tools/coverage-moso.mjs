// T030.1 毛竹冠带绿覆盖量化（本地 node，零依赖——coverage-miscanthus.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/skyRef 空帧采样护栏/三分结构/行带剖面逐字〕+
// **竹族冠带绿覆盖口径（briefing Step 3c 义务——密度/可见性异常在 3c 即暴露）**：
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leafUpper #3e6f45〔g−r 49〕
//     / leafLower #7fa570〔g−r 38〕/ culmYoung #55854d〔g−r 48〕/ culmOld #7d9a55
//     〔g−r 29〕/ crown #5f7f56〔g−r 32〕——**毛竹全材质面（秆 + 叶簇卡）皆绿支**
//     ⇒ greenPct = 冠带绿覆盖主读数（裸秆带竖线列 + 枝盘披垂层全入绿支——
//     「下裸秆上冠带」二段式株型的整体绿覆盖，非冠带专属窗）；
//   · **冠带行带剖面**（60px 行带——冠带 ⊂ 植株上段读向验证：枝下高比域
//     0.36–0.46 ⇒ 枝盘叶簇主带 ≈ 植株上段 ~0.54–0.64×h 行带，下段裸秆带
//     绿覆盖 = 秆色竖线（稀疏列——行带 greenPct 低但非零）；M25 帧
//     slot-0 丛高 ≈ 617px @1080p（13.67m / (2×25×tan(fov/2)) 口径近似），
//     冠带起始行带 ≈ 下段 0.41×h ≈ 第 4-5 行带）；
//   · **白粉亮端窗**（powder 卡判读位：culmPowder #aebfaa (174,191,170)
//     luma ≈186 / spread 21——高亮低饱双阈 luma ≥ 165 ∧ spread ≤ 40 沿承
//     hosta/zeph/misc 银白窗；default 幼端微白 0.16 幅弱档〔近零窗人口〕；
//     **净白粉差 = powder 窗 − default 窗**〔双帧差分——双卡几何恒等 F5 ⇒
//     差分 = 纯色层信号的结构性保证〕〕；
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏 + 蓝主导双判同族先例；
//   · branch = 余项（深荫/影 + 秆背光暗面 + AA 边带 + 高光伪影信息位）。
// 用法：node coverage-moso.mjs <empty.png> <mounted.png> <default|powder> > <out.json>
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
if (mode !== 'default' && mode !== 'powder') throw new Error(`未知模式: ${mode}（default|powder）`);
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
let tree = 0, shadows = 0, green = 0, powderWin = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg = 0, vb = 0, vluma = 0, vspread = 0; // powder 窗均值
const bands = []; // 行带剖面（60px——冠带 ⊂ 植株上段读向 + 帧底护栏）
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
    bands[band] ??= { diff: 0, green: 0, powder: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴——毛竹全材质面皆绿〕再白粉亮端〔高亮低饱双阈〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      continue;
    }
    // 白粉亮端窗（hosta/zeph/misc 银白窗先例沿承——culmPowder #aebfaa luma ≈186/spread 21；
    // powder 卡主窗 / default 幼端微白 0.16 幅弱档近零人口）
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (luma >= 165 && spread <= 40) {
      powderWin++;
      bands[band].powder++;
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
    powderPct: bd.diff ? Number((100 * bd.powder / bd.diff).toFixed(0)) : null,
    powderPx: bd.powder,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  // 冠带绿覆盖主读数（毛竹全材质面皆绿支——裸秆竖线列 + 枝盘披垂层整体绿覆盖）
  greenPct: Number(((green / t) * 100).toFixed(1)),
  greenPx: green,
  powderWinPct: Number(((powderWin / t) * 100).toFixed(1)),
  powderWinPx: powderWin,
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // 白粉亮端活体读数（culmPowder #aebfaa 的像素收敛位——净白粉差 = powder 窗 − default 窗）
  powderMean: powderWin > 0 ? {
    rgb: [Number((vr / powderWin).toFixed(1)), Number((vg / powderWin).toFixed(1)), Number((vb / powderWin).toFixed(1))],
    luma: Number((vluma / powderWin).toFixed(1)),
    spread: Number((vspread / powderWin).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // MOSO_PRESET_COLOR_ANCHORS（profile 冻结表 7 键——方向一致性判读输入；
    // 落支：culmYoung/Old·leafUpper/Lower·crown → 绿支 ✓〔g−r 48/29/49/38/32 全双轴〕/
    // culmPowder → 白粉亮端窗 ✓〔luma ≈186/spread 21〕/ crownPowder #9db398 绿支带内
    // 〔g−r 22 ∧ g−bl 27——混龄端与白粉端的双卡远读差经净白粉差承载〕）
    leafUpper: { hex: '#3e6f45', rgb: [62, 111, 69], gMinusR: 49, note: '叶上面深绿（近轴面）' },
    leafLower: { hex: '#7fa570', rgb: [127, 165, 112], gMinusR: 38, note: '叶下面淡绿（离轴面）' },
    culmYoung: { hex: '#55854d', rgb: [85, 133, 77], gMinusR: 48, note: '幼秆绿（龄相 lerp 幼端 = 秆材质构造色/trunkColor 同源）' },
    culmOld: { hex: '#7d9a55', rgb: [125, 154, 85], gMinusR: 29, note: '老秆绿黄（龄相 lerp 老端）' },
    culmPowder: { hex: '#aebfaa', rgb: [174, 191, 170], luma: 186, spread: 21, note: '新竹白粉灰绿（powder 卡主锚——白粉亮端窗）' },
    crown: { hex: '#5f7f56', rgb: [95, 127, 86], gMinusR: 32, note: '混龄远读冠色（default 卡远距混相——CROWN_PRESETS default 行）' },
    crownPowder: { hex: '#9db398', rgb: [157, 179, 152], gMinusR: 22, note: '新竹白粉远读冠色（powder 卡——CROWN_PRESETS powder 行）' },
  },
  bands: null, // 冠带绿覆盖口径（绿支主读数 + 白粉亮端窗 + 行带剖面——冠带 ⊂ 植株上段
  // 读向：枝下高比 0.36–0.46 ⇒ 叶簇主带 ≈ 上段 0.54–0.64×h 行带 greenPct 高、下段裸秆
  // 带行带 = 秆色竖线稀疏列（greenPct 低但非零）——二段式株型的行带验证）
}, null, 2));
