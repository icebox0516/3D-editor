// T014.13 族门承接 A3 观花覆盖带重测·分析件（本地 node，零依赖）：**014.12
// coverage-nerium.mjs 结构件逐字派生**（PNG 解码 / 差分掩膜 d≥10 / 分母护栏
// （蓝主导双判 bl−r>20 且 bl≥g 剔天保叶）/ 三分结构（绿支双轴 g>r+8∧g>bl+8 →
// 信号窗 → 余项）/ 60px 行带剖面——帧底状态栏文字污染护栏）+ **信号窗按资产锚色
// 换装**（014.10R 修复后五资产——历史红轴读数为压扁形态所读，重测归族门 A3）：
//   · hibiscus 紫粉轴 =（r−g≥20 ∨ bl−r≥8）∧ mean>110 —— flowerLilac #c9b7dd
//     （bl−r 20 ✓）/ flowerPink #f0c4cd（r−g 44 ✓）/ flowerRose #ab5f92（r−g 76 ✓）/
//     crownBlossom #c9bdd1（bl−r 8 ✓）四锚入窗；叶 #3a6344（g−r 41）落绿支、
//     天蓝落分母护栏、flowerWhite #f5f2ec（r−g 3 ∧ bl−r<8）白端伪影不入窗 ✓；
//   · rosa 红粉轴 = r−g≥20 ∧ mean>60 ∧ bl>0.8·g —— flowerRed #c03040（r−g 144/
//     bl·g 1.33）/ flowerPink #efa8b8（71/1.10）/ flowerPurple #93487b（75/1.71）/
//     crownBlossom #a05855（72/0.97）四锚入窗；粉端 bl·g 护栏剔黄稀端；flowerWhite
//     #f6f3ee（r−g 3）白端伪影不入窗 ✓；
//   · rhododendron 红轴 = r−g≥30 —— flowerRed #d0342a（156）/ flowerDark #9c1f2e
//     （125）/ flowerRose #c75b78（108）/ crownBlossom #a45748（77）四锚入窗；
//   · camellia 暗红轴 = r−g≥25 —— flowerRed #c0262c（154）/ flowerRose #c4526e
//     （114）/ flowerPink #e8a4b4（68）/ crownBlossom #8f4a44（69）四锚入窗
//     （低对比暗红端 M14 判读协议数据点 A1 联动）；
//   · gardenia 白轴（白花三重护栏口径）= 高亮低饱双阈 mean≥185 ∧ spread≤75
//     （spread = max−min RGB）—— flowerWhite #f6f3ea（mean 241/spread 12）/
//     flowerCream #e8d6a0（202/72）两锚入窗；crownBlossom #74925e 绿主导（g−r 30）
//     落绿支——白花疏布绿冠混相端不冒充花 ✓；双帧差分为最终护栏（白高光结构性
//     人口经 foliage 侧减除——A5 净差口径承接）。
// 通用护栏（nerium 工具既有）：双帧净差（default − foliage）为真花读数；行带剖面
// 分离（花人口应分布于冠带非帧底文字带）；白端伪影不入花读数。
// 用法：node coverage-gate-retest.mjs <sp> <empty.png> <default.png> <foliage.png> > retest-<sp>.json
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

// ── 五资产信号窗配置（锚色均从各 {sp}ShapeProfile.ts 冻结表提取——头注自检值）──
const hexToRgb = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
const CONFIGS = {
  hibiscus: {
    distance: 14, axisName: '紫粉轴',
    window: (r, g, bl, mean) => (r - g >= 20 || bl - r >= 8) && mean > 110,
    split: (r, g, bl) => (r - g >= 20 ? 'roseEnd' : 'lilacEnd'), // 玫红端 flowerRose/Pink ∥ 淡紫端 flowerLilac/crownBlossom
    anchors: {
      leaf: { hex: '#3a6344', rgb: hexToRgb(0x3a6344), expect: 'green' },
      flowerWhite: { hex: '#f5f2ec', rgb: hexToRgb(0xf5f2ec), expect: 'branch' },
      flowerPink: { hex: '#f0c4cd', rgb: hexToRgb(0xf0c4cd), expect: 'axis' },
      flowerLilac: { hex: '#c9b7dd', rgb: hexToRgb(0xc9b7dd), expect: 'axis' },
      flowerRose: { hex: '#ab5f92', rgb: hexToRgb(0xab5f92), expect: 'axis' },
      crownBlossom: { hex: '#c9bdd1', rgb: hexToRgb(0xc9bdd1), expect: 'axis' },
    },
  },
  rosa: {
    distance: 8, axisName: '红粉轴',
    window: (r, g, bl, mean) => r - g >= 20 && mean > 60 && bl > 0.8 * g,
    split: (r, g, bl) => (r - g >= 30 ? 'deepEnd' : 'pinkEnd'), // 深红主端 ∥ 粉端（nerium 双端同构）
    anchors: {
      leaf: { hex: '#2f5a37', rgb: hexToRgb(0x2f5a37), expect: 'green' },
      crownFoliage: { hex: '#40704a', rgb: hexToRgb(0x40704a), expect: 'green' },
      flowerRed: { hex: '#c03040', rgb: hexToRgb(0xc03040), expect: 'axis' },
      flowerPink: { hex: '#efa8b8', rgb: hexToRgb(0xefa8b8), expect: 'axis' },
      flowerPurple: { hex: '#93487b', rgb: hexToRgb(0x93487b), expect: 'axis' },
      flowerWhite: { hex: '#f6f3ee', rgb: hexToRgb(0xf6f3ee), expect: 'branch' },
      crownBlossom: { hex: '#a05855', rgb: hexToRgb(0xa05855), expect: 'axis' },
    },
  },
  rhododendron: {
    distance: 8, axisName: '红轴',
    window: (r, g, bl, mean) => r - g >= 30,
    split: null,
    anchors: {
      leaf: { hex: '#335c46', rgb: hexToRgb(0x335c46), expect: 'green' },
      crownFoliage: { hex: '#417050', rgb: hexToRgb(0x417050), expect: 'green' },
      flowerRed: { hex: '#d0342a', rgb: hexToRgb(0xd0342a), expect: 'axis' },
      flowerDark: { hex: '#9c1f2e', rgb: hexToRgb(0x9c1f2e), expect: 'axis' },
      flowerRose: { hex: '#c75b78', rgb: hexToRgb(0xc75b78), expect: 'axis' },
      crownBlossom: { hex: '#a45748', rgb: hexToRgb(0xa45748), expect: 'axis' },
    },
  },
  camellia: {
    distance: 14, axisName: '暗红轴',
    window: (r, g, bl, mean) => r - g >= 25,
    split: null,
    anchors: {
      leaf: { hex: '#27523d', rgb: hexToRgb(0x27523d), expect: 'green' },
      flowerRed: { hex: '#c0262c', rgb: hexToRgb(0xc0262c), expect: 'axis' },
      flowerRose: { hex: '#c4526e', rgb: hexToRgb(0xc4526e), expect: 'axis' },
      flowerPink: { hex: '#e8a4b4', rgb: hexToRgb(0xe8a4b4), expect: 'axis' },
      flowerWhite: { hex: '#f5eef0', rgb: hexToRgb(0xf5eef0), expect: 'branch' },
      crownBlossom: { hex: '#8f4a44', rgb: hexToRgb(0x8f4a44), expect: 'axis' },
    },
  },
  gardenia: {
    distance: 7, axisName: '白轴',
    window: (r, g, bl, mean) => mean >= 185 && Math.max(r, g, bl) - Math.min(r, g, bl) <= 75,
    split: (r, g, bl) => ((r + g + bl) / 3 >= 220 ? 'whiteEnd' : 'creamEnd'), // 纯白端 ∥ 乳黄转色端
    anchors: {
      leaf: { hex: '#41723a', rgb: hexToRgb(0x41723a), expect: 'green' },
      flowerWhite: { hex: '#f6f3ea', rgb: hexToRgb(0xf6f3ea), expect: 'axis' },
      flowerCream: { hex: '#e8d6a0', rgb: hexToRgb(0xe8d6a0), expect: 'axis' },
      crownBlossom: { hex: '#74925e', rgb: hexToRgb(0x74925e), expect: 'green' },
    },
  },
};

// 分类函数（与 nerium 三分结构同构：分母护栏 → 绿支双轴 → 信号窗 → 余项）
function classify(r, g, bl, cfg) {
  if (bl - r > 20 && bl >= g) return 'sky';
  if (g > r + 8 && g > bl + 8) return 'green';
  const mean = (r + g + bl) / 3;
  if (cfg.window(r, g, bl, mean)) return 'axis';
  return 'branch';
}

// 单帧分析（nerium 主循环同构 + 行带集中度摘要）
function analyze(emptyImg, mountedImg, cfg) {
  const a = emptyImg, b = mountedImg;
  if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');
  let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
  let tree = 0, shadows = 0, green = 0, axis = 0, branch = 0;
  let gr = 0, gg = 0, gb = 0, gluma = 0;
  let ar = 0, ag2 = 0, ab = 0, aluma = 0;
  const splitCount = {};
  const bands = [];
  for (let y = 0; y < a.height; y++) {
    const band = Math.floor(y / 60);
    for (let x = 0; x < a.width; x++) {
      const i = (y * a.width + x) * 3;
      const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
      if (d < 10) continue;
      const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
      const mean = (r + g + bl) / 3;
      if (bl - r > 20 && bl >= g) { shadows++; continue; }
      tree++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      bands[band] ??= { diff: 0, green: 0, axis: 0, other: 0 };
      bands[band].diff++;
      if (g > r + 8 && g > bl + 8) {
        green++;
        bands[band].green++;
        gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
        continue;
      }
      if (cfg.window(r, g, bl, mean)) {
        axis++;
        bands[band].axis++;
        ar += r; ag2 += g; ab += bl; aluma += mean;
        if (cfg.split) { const k = cfg.split(r, g, bl); splitCount[k] = (splitCount[k] || 0) + 1; }
        continue;
      }
      branch++;
      bands[band].other++;
    }
  }
  const t = Math.max(1, tree);
  const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
  const bandProfile = bands
    .map((bd, i) => bd ? {
      rows: `${i * 60}-${i * 60 + 59}`,
      diff: bd.diff,
      greenPct: bd.diff ? Number((100 * bd.green / bd.diff).toFixed(0)) : null,
      axisPct: bd.diff ? Number((100 * bd.axis / bd.diff).toFixed(0)) : null,
      axisPx: bd.axis,
      otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
    } : null)
    .filter(Boolean);
  // 行带集中度：轴像素最大行带占比 + 所在带（帧底文字污染护栏——花人口应居冠带）
  let maxBand = null;
  for (const bp of bandProfile) if (!maxBand || bp.axisPx > maxBand.axisPx) maxBand = bp;
  return {
    frame: `${a.width}x${a.height}`,
    diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
    axisPct: Number(((axis / t) * 100).toFixed(1)),
    axisPx: axis,
    axisSplit: cfg.split
      ? Object.fromEntries(Object.entries(splitCount).map(([k, v]) => [k, Number(((v / t) * 100).toFixed(1))]))
      : null,
    greenPct: Number(((green / t) * 100).toFixed(1)),
    branchPct: Number(((branch / t) * 100).toFixed(1)),
    greenMean: green > 0 ? {
      rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
      gMinusR: Number((gg / green - gr / green).toFixed(1)),
      luma: Number((gluma / green).toFixed(1)),
    } : null,
    axisMean: axis > 0 ? {
      rgb: [Number((ar / axis).toFixed(1)), Number((ag2 / axis).toFixed(1)), Number((ab / axis).toFixed(1))],
      rMinusG: Number((ar / axis - ag2 / axis).toFixed(1)),
      luma: Number((aluma / axis).toFixed(1)),
    } : null,
    bandProfile,
    bandConcentration: maxBand ? { maxBandSharePct: axis > 0 ? Number((100 * maxBand.axisPx / axis).toFixed(1)) : 0, maxBandRows: maxBand.rows } : null,
  };
}

// 锚色自检（机器验证窗设计：expect 分支 vs classify 实际分支）
function anchorCheck(cfg) {
  return Object.fromEntries(Object.entries(cfg.anchors).map(([name, a]) => {
    const [r, g, bl] = a.rgb;
    return [name, { hex: a.hex, rgb: [r, g, bl], classified: classify(r, g, bl, cfg), expect: a.expect, pass: classify(r, g, bl, cfg) === a.expect }];
  }));
}

const [sp, emptyFile, defaultFile, foliageFile] = process.argv.slice(2);
const cfg = CONFIGS[sp];
if (!cfg) throw new Error(`未知资产: ${sp}（hibiscus|rosa|rhododendron|camellia|gardenia）`);
const emptyImg = decodePng(readFileSync(emptyFile));

const def = analyze(emptyImg, decodePng(readFileSync(defaultFile)), cfg);
const fol = analyze(emptyImg, decodePng(readFileSync(foliageFile)), cfg);

console.log(JSON.stringify({
  asset: sp,
  axisName: cfg.axisName,
  distance: cfg.distance,
  frame: def.frame,
  default: def,
  foliage: fol,
  net: { // 双帧净差（default − foliage）= 真花读数（通用护栏最终项）
    axisPctDeltaPp: Number((def.axisPct - fol.axisPct).toFixed(1)),
    axisPx: def.axisPx - fol.axisPx,
    greenPctDeltaPp: Number((def.greenPct - fol.greenPct).toFixed(1)),
  },
  anchorCheck: anchorCheck(cfg),
  bands: null, // 014.7 观花覆盖带 [0.25,0.55] 判失效——族门 014.13 A3 以五资产净差读数重定带
  // （本输出 = 重定带输入；落带外只记档上报不硬回调——nerium 工具同款纪律句）
}, null, 2));
