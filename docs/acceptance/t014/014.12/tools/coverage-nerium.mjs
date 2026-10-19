// T014.12 夹竹桃双卡红粉花/绿覆盖量化（本地 node，零依赖——coverage-syringa.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面逐字〕+ **红粉花轴口径换装
// ——山茶红轴先例口径（任务书 Acceptance 既定：红轴主读数 + 红轴白端伪影护栏链
// + default ∥ foliage 双帧净差 + 行带剖面分离法〔帧底状态栏文字污染护栏——
// syringa 行带机制承接；山茶/紫丁香后红粉双主首例〕〕）。判据（default/foliage
// 两模式各跑一次，净花读数 = default 红轴 − foliage 红轴〔双帧差分〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；分母护栏两卡同式（蓝主导双判 bl−r>20 且
//     bl≥g 剔除——夹竹桃叶 #295b39 (41,91,57) bl−r 16 不触发，叶保留/天仍剔）；
//   · **红粉花轴信号窗 = 双端谱窗（深红主端 ∥ 粉端）**：
//     —— 深红主端（r−g≥30 且 mean>60）：flowerRed #b23255 (178,50,85) r−g 128/
//     mean 104.3 ✓〔FRPS「深红色」主锚 + 63:149「花红色」池句主读向〕+ 副花冠
//     喉部深端 throat #93254f (147,37,79) r−g 110/mean 87.7 ✓〔SDF 域 5 尖齿环带
//     弱表达位〕+ 远读混相端 crownBlossom #966a6f (150,106,111) r−g 44/mean 122.3
//     ✓〔红粉花簇群 × 深绿叶幕远距混相——花雾远读主位〕；
//     —— 粉端（r−g≥20 且 r>g 且 bl>0.8·g 且 mean>110）：flowerPink #eba7bb
//     (235,167,187) r−g 68/bl·g 1.12/mean 196.3 ✓〔FRPS「或粉红色」双主端〕；
//     bl>0.8·g 护栏剔黄稀端（flowerYellow #e6d193 bl·g 0.70——黄稀统计端不入
//     红粉轴，落余项信息位）；
//     —— **AA 护栏**：深红 × 暗叶 ≥50% 混 (≈110,71,71) r−g 39 ≥ 30 仍在窗（AA
//     边带像素合法红轴读向——低幅边带）；粉 × 背景 ≥50% 混 (≈171,127,143) r−g 44/
//     bl·g 1.13 入粉端；
//     —— **白端伪影护栏**（014.7 rosa 教训链——山茶/syringa 承接）：flowerWhite
//     #f7f4f2 (247,244,242) r−g 3 < 20 不入红粉轴（落余项信息位——白稀统计端
//     ≈谱尾 + 高光/天光混结构性人口）；**双帧差分为最终护栏**（foliage 帧红粉轴
//     残值 = 高光/皮枝结构性人口，净差 = 真花人口）；
//     —— **皮两段护栏**：嫩端绿灰 twig #7a8a6e (122,138,110) g−r 16 落绿支 ∥
//     老端灰绿 oldStem #8a9484 (138,148,132) g−r 10 落绿支（**两段弱色差谱均 g
//     主导——皮不污染红粉轴**，vs 山茶嫩紫褐端 r−g 35 落红轴的保守并集记档差分
//     ——nerium 嫩端绿灰谱位更净）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 014.5–014.11）；vs 叶锚
//     #295b39 (41,91,57)〔g−r 50 深绿主锚——「叶面深绿」FRPS〕方向一致性判读
//     输入 greenMean；default 帧 = 盛花常绿深绿叶幕（花叶同放——绿支为主量）；
//   · branch = 余项（枝干透现 + 深荫/影 + 白稀/黄稀统计端 + 纯白高光伪影信息位
//     ——crownFoliage #377b4d g−r 68 落绿支）+ 行带剖面（60px 行带红粉轴占比剖面
//     ——帧底状态栏文字污染护栏：文字混入集中于底带、花人口应分布于冠带〔syringa
//     行带分离机制同款〕）。
// 起步带记档（Step 4/主代理裁定输入——**无先验带**：014.7 观花覆盖带 [0.25,0.55]
// 判失效归族门 014.13 重定；本工具主读数 = 双帧红粉轴净差，与山茶红轴 / cercis
// 紫红轴 2.8% / 紫丁香净紫轴 2.4pp（29px）同数量级对照预期〔朵级集生花卡 165–250
// 朵/株 @M14 观距的物理天花板内自洽判读——朵径 3–3.8cm ≈1.5–2px/朵〕）；green
// 无硬带（信息读数）；foliage 红粉轴残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-nerium.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, redpink = 0, redDeep = 0, pinkSide = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let rr = 0, rg2 = 0, rb = 0, rluma = 0; // redpink 均值
const bands = []; // 行带剖面（60px——帧底护栏：红粉轴应分布于冠带非底带）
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
    bands[band] ??= { diff: 0, green: 0, redpink: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再红粉〔双端谱窗——红轴白端伪影护栏链〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 红粉花轴信号窗 = 深红主端（r−g≥30 且 mean>60——flowerRed/throat/crownBlossom
    // 三锚 + AA 暗混边带）∪ 粉端（r−g≥20 且 r>g 且 bl>0.8·g 且 mean>110——
    // flowerPink；bl·g 护栏剔黄稀端）
    const deepSide = r - g >= 30 && mean > 60;
    const pinkSideHit = r - g >= 20 && r > g && bl > 0.8 * g && mean > 110;
    if (deepSide || pinkSideHit) {
      redpink++;
      if (deepSide) redDeep++; else pinkSide++;
      bands[band].redpink++;
      rr += r; rg2 += g; rb += bl; rluma += mean;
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
    redpinkPct: bd.diff ? Number((100 * bd.redpink / bd.diff).toFixed(0)) : null,
    redpinkPx: bd.redpink,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  redpinkAxisPct: Number(((redpink / t) * 100).toFixed(1)),
  redpinkAxisPx: redpink,
  redpinkSplit: { deepSide: Number(((redDeep / t) * 100).toFixed(1)), pinkSide: Number(((pinkSide / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  redpinkMean: redpink > 0 ? {
    rgb: [Number((rr / redpink).toFixed(1)), Number((rg2 / redpink).toFixed(1)), Number((rb / redpink).toFixed(1))],
    rMinusG: Number((rr / redpink - rg2 / redpink).toFixed(1)),
    luma: Number((rluma / redpink).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // NERIUM_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：flowerRed/throat/crownBlossom→红粉轴深红端 ✓（r−g 128/110/44）/ flowerPink
    // →红粉轴粉端 ✓（r−g 68·bl·g 1.12）/ leaf→绿支 ✓（g−r 50）/ crownFoliage→绿支 ✓
    // 〔g−r 68〕/ twig·oldStem→绿支 ✓〔g 主导两段——皮不污染红粉轴，vs 山茶嫩紫褐
    // 端保守并集的谱位差分〕/ flowerWhite→余项 ✓〔r−g 3 白端伪影护栏〕/ flowerYellow
    // →余项 ✓〔bl·g 0.70 黄稀端护栏〕
    leaf: { hex: '#295b39', rgb: [41, 91, 57], gMinusR: 50 },
    flowerRed: { hex: '#b23255', rgb: [178, 50, 85], rMinusG: 128, mean: 104.3 },
    flowerPink: { hex: '#eba7bb', rgb: [235, 167, 187], rMinusG: 68, blPerG: 1.12, mean: 196.3 },
    flowerWhite: { hex: '#f7f4f2', rgb: [247, 244, 242], rMinusG: 3, mean: 244.3 },
    flowerYellow: { hex: '#e6d193', rgb: [230, 209, 147], rMinusG: 21, blPerG: 0.7, mean: 195.3 },
    throat: { hex: '#93254f', rgb: [147, 37, 79], rMinusG: 110, mean: 87.7 },
    crownBlossom: { hex: '#966a6f', rgb: [150, 106, 111], rMinusG: 44, mean: 122.3 },
    crownFoliage: { hex: '#377b4d', rgb: [55, 123, 77], gMinusR: 68 },
    twig: { hex: '#7a8a6e', rgb: [122, 138, 110], gMinusR: 16 },
    oldStem: { hex: '#8a9484', rgb: [138, 148, 132], gMinusR: 10 },
  },
  bands: null, // 014.7 观花覆盖带 [0.25,0.55] 判失效（rosa 白端伪影）——归族门 014.13
  // 以净差值重定带；本读数 = 双帧红粉轴净差（default 红粉轴 − foliage 红粉轴），与山茶
  // 红轴 / cercis 紫红轴 2.8% / 紫丁香净紫轴 2.4pp 同数量级对照（Step 4 判读输入
  // ——落带外只记档上报不硬回调）
}, null, 2));
