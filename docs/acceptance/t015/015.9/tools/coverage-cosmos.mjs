// T015.9 波斯菊双卡净粉白花轴量化（本地 node，零依赖——coverage-coreopsis.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/skyRef 空帧采样护栏/行带剖面逐字〕+
// **粉白 population 三调首例口径（三窗并存——Step 1 裁定 4：misc 双窗先例同构
// 扩展三窗）**：波斯菊花色 = **头状双域卡三调 population**（rayPurple #8e3568
// (142,53,104) 深紫红 0.30 + rayPink #dc5f8a (220,95,138) 玫红主档 0.50 + rayWhite
// #f3ecef (243,236,239) 白端 0.20 posHash 三调门 + 蕾态 budGreen #82b56e 0.25
// 前置——色层路由非几何二态 + 盘心 discGold #f0c53c (240,197,60) 黄亮层〕⇒ 信号窗
// = **三窗并存**：
//   · **粉紫窗 r−g ≥ 25 ∧ b−g ≥ 20 双正**（玫红/紫红端 = R∧B 双高于 G 的品红族
//     签名——**hyl 冷粉弱双正 +5/+8 的饱和升级版**：rayPurple r−g 89/b−g 51 深端
//     ∧ rayPink r−g 125/b−g 43 主档双端直配裕量；**双向物理排除护栏**：day 天空
//     B 主导但 r−g 负〔(90,147,211) r−g −57——粉窗 r−g ≥ 25 与天空互斥〕+ 绿叶
//     r−g 负 ∧ b−g 负双负〔leaf (112,154,98) r−g −42/b−g −56——互斥〕+ 暖地/
//     黄盘 b−g 负〔金族 G>B 阶梯与品红族 B>G 阶梯互斥〕三向排除）；
//   · **白窗 luma ≥ 200 ∧ chroma ≤ 30 高亮低饱双阈**（hosta/zeph 白窗链承接——
//     rayWhite (243,236,239) luma 237.6/chroma 7 直配裕量；**014.10R 白短波吸收修
//     活体判定位**：白窗 mean b−r 未翻冷〔≈0 带内〕⇒ 修生效确认——'+warm' 交付即
//     注入〔白端 population 第五消费者〕；饱和玫红/紫红端结构性免疫绕过）；
//   · **黄盘心子窗 r−g ≥ 25 ∧ g−b ≥ 80**（discGold (240,197,60) r−g 43/g−b 137
//     ——coreopsis 黄端窗近邻的**子窗可分性判定**：远读混相占比小，@M8/@1m 可
//     分离 or 结构性污染不可分离记档归族门探针〔coreopsis 盘心子窗不可分离先例
//     对位——地面暖色经差分掩膜入窗的污染读向〕）；
//   · 判据（default/foliage 两模式各跑一次，**净粉白花轴 = default 三窗 − foliage
//     三窗**〔双帧差分——花层仅 default 存在：差分天然消天空/高光结构性人口的
//     最终护栏，族先例同款〕）；
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏兜底（空帧上部 300 行中位
//     色，变像素三通道距离 < 30 且 bl≥g 判天空剔除）+ 蓝主导双判（bl−r>20 且
//     bl≥g——day 天空 bl 主导 r 次之〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leaf #709a62〔g−r 42
//     **第十绿丝裂灰绿混相端**〕/ stem #5f8f52〔g−r 48 主茎+分枝管绿〕/ budGreen
//     #82b56e〔g−r 51 蕾态绿苞球〕——多茎羽裂茎叶柱绿覆盖主读数（体量主体 =
//     4 主茎 × 对生羽裂茎生叶 48 卡柱 + 上部裸花区）；
//   · branch = 余项（深荫/影 + 茎管暗面 + AA 边带 + 高光伪影信息位）+ 行带剖面
//     （60px 行带三窗轴占比剖面——**花层 ⊂ 植株上段行带读向**：花位 = 茎顶 +
//     分枝端头 ≈0.945×茎高伞房状近齐顶 ⇒ 粉/白/金轴人口应集中于植株 bbox 上段
//     行带，中下段行带零三窗轴〔茎叶柱层〕——「茎叶为体、粉白为冠」读向的行带
//     验证；帧底状态栏文字污染护栏同族先例底带口径〔差分掩膜天然剔静止 UI〕〕；
//   · **帧占位/株高读数**：plantSpanPct = 分类植物像素〔绿∪粉∪白∪金〕竖向跨度
//     /帧高（M8 帧主体占位 ⊂ 7-21% 先例带判定——预期 ≈13%〔0.93 @8m fovY50°〕）
//     + heightEstM = plantSpanPx × 2·d·tan(fovY/2)/帧高（fovY 50° Renderer.ts:245
//     ——**树高锚偏差判读材料**：slot-0 涌现 0.93 vs 材质锚 0.875〔+6.3% 越 2% 带〕
//     对照域带 [0.70,1.05] 的「域中值维持/回调」建议证据；minY/maxY 贴帧缘时
//     clipped 标记——近帧 1m 植物满帧不取 heightEst）。
// 起步带记档（Step 4/主代理裁定输入——净粉白三调首例口径；本工具主读数 =
// 双帧三窗净差 + pinkMean/whiteMean/goldMean 活体读数，数量级对照预期：8 头 ×
// Ø4-5.5cm on ~0.93m 多茎丛 @M8 8m〔高出粉白花层远读「粉色浮层」S4 直证位〕+
// @1m 近帧大花端 90-130px/头；slot-0 蕾-开人口实测 budCards 2/8〔budFraction
// 0.25〕；green 无硬带（信息读数）；foliage 三窗残值无硬带（高光/地面结构性
// 读数——净差减数项〕。
// 用法：node coverage-cosmos.mjs <empty.png> <mounted.png> <default|foliage> [distM] > <out.json>
//   distM 缺省 8（M8 基线帧）；近帧 1m 跑传 1（heightEst 标记 clipped 不采信）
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

const [emptyFile, mountedFile, mode = 'default', distArg = '8'] = process.argv.slice(2);
if (mode !== 'default' && mode !== 'foliage') throw new Error(`未知模式: ${mode}（default|foliage）`);
const distM = Number(distArg);
const FOV_Y_DEG = 50; // 主视口 PerspectiveCamera fov（Renderer.ts:245）
// 主视口 canvas 页面矩形（agent-browser getBoundingClientRect 实测：1920×1080 页内
// 主画布 1292×712 @ (308,66)——**量化域 = 主视口画布**：帧底 DOM 状态栏〔页面行
// ≥1020，画布外〕的动态文字（FPS/面数读数）会进差分掩膜污染白/金窗——015.8
// 「帧底状态栏文字污染带」先例的画布域收口；dpr=1 页面 px = 画布 px 1:1）
const CANVAS = { x: 308, y: 66, w: 1292, h: 712 };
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
let pMinY = a.height, pMaxY = -1; // 分类植物像素（绿∪粉∪白∪金）竖向跨度——帧占位/株高读数
let tree = 0, shadows = 0, green = 0, pink = 0, white = 0, gold = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let pr = 0, pg = 0, pb = 0, pluma = 0; // 粉紫窗均值（紫红/玫红双正端）
let wr = 0, wg = 0, wb = 0, wluma = 0; // 白窗均值（白端 population——014.10R 判定位）
let dr = 0, dg = 0, db = 0, dluma = 0; // 黄盘心子窗均值
const bands = []; // 行带剖面（60px——花层 ⊂ 植株上段读向 + 帧底护栏）
for (let y = CANVAS.y; y < CANVAS.y + CANVAS.h; y++) {
  const band = Math.floor(y / 60);
  for (let x = CANVAS.x; x < CANVAS.x + CANVAS.w; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * bl;
    // 分母护栏（蓝主导双判 + skyRef 空帧采样参照双承重——day 天空 bl 主导：
    // 粉窗 r−g ≥ 25 ∧ 白窗 chroma ≤ 30 ∧ 高亮物理排除天空，skyDist < 30 且 bl≥g 兜底帧间天光微变）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, pink: 0, white: 0, gold: 0, other: 0 };
    bands[band].diff++;
    // 四分（先绿〔双轴〕再粉紫窗〔双正〕再白窗〔高亮低饱〕再黄盘心子窗〔黄端双正〕余项 branch）
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      if (y < pMinY) pMinY = y; if (y > pMaxY) pMaxY = y;
      continue;
    }
    // 粉紫窗（三调人口的紫红/玫红饱和端——品红族 R∧B 双高于 G 签名；hyl 弱双正的饱和升级版）
    if (r - g >= 25 && bl - g >= 20) {
      pink++;
      bands[band].pink++;
      pr += r; pg += g; pb += bl; pluma += luma;
      if (y < pMinY) pMinY = y; if (y > pMaxY) pMaxY = y;
      continue;
    }
    // 白窗（三调人口的白端——hosta/zeph 白窗链高亮低饱双阈；014.10R 白短波修活体判定位）
    const mx = Math.max(r, g, bl), mn = Math.min(r, g, bl);
    if (luma >= 200 && mx - mn <= 30) {
      white++;
      bands[band].white++;
      wr += r; wg += g; wb += bl; wluma += luma;
      if (y < pMinY) pMinY = y; if (y > pMaxY) pMaxY = y;
      continue;
    }
    // 黄盘心子窗（discGold 黄亮层——coreopsis 黄端窗近邻；可分性判定读向：地面暖色
    // 经差分掩膜入窗的结构性污染对位 coreopsis 先例）
    if (r - g >= 25 && g - bl >= 80) {
      gold++;
      bands[band].gold++;
      dr += r; dg += g; db += bl; dluma += luma;
      if (y < pMinY) pMinY = y; if (y > pMaxY) pMaxY = y;
      continue;
    }
    branch++;
    bands[band].other++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
const plantSpanPx = pMaxY >= pMinY && pMaxY >= 0 ? pMaxY - pMinY + 1 : 0;
const plantSpanPct = Number(((plantSpanPx / CANVAS.h) * 100).toFixed(1));
const clipped = pMinY <= CANVAS.y || pMaxY >= CANVAS.y + CANVAS.h - 1;
const heightEstM = clipped ? null : Number((plantSpanPx * 2 * distM * Math.tan((FOV_Y_DEG * Math.PI / 180) / 2) / CANVAS.h).toFixed(3));
// 行带剖面裁剪：只保留与植株 bbox 相交的带（差分像素 > 0）
const bandProfile = bands
  .map((bd, i) => bd ? {
    rows: `${i * 60}-${i * 60 + 59}`,
    diff: bd.diff,
    greenPct: bd.diff ? Number((100 * bd.green / bd.diff).toFixed(0)) : null,
    pinkPx: bd.pink,
    whitePx: bd.white,
    goldPx: bd.gold,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  distM,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  // 帧占位/株高读数（M8 帧主读——近帧 clipped/近剪面切顶不采信；pct 分母 = 主画布高
  // 712px〔非整页 1080——画布域收口〕，heightEstM = plantSpanPx × 2·d·tan(fovY/2)/712）
  plantSpan: { px: plantSpanPx, pct: plantSpanPct, canvasH: CANVAS.h, clipped, heightEstM, distM, fovYDeg: FOV_Y_DEG },
  // 三窗并存（Step 1 裁定 4——misc 双窗先例同构扩展三窗；净粉白花轴 = default 三窗 −
  // foliage 三窗的双帧差分——花层仅 default；主读数端逐窗像素量级）
  pinkAxisPct: Number(((pink / t) * 100).toFixed(1)),
  pinkAxisPx: pink,
  whiteAxisPct: Number(((white / t) * 100).toFixed(1)),
  whiteAxisPx: white,
  goldAxisPct: Number(((gold / t) * 100).toFixed(1)),
  goldAxisPx: gold,
  threeWindowPx: pink + white + gold,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // **粉紫窗活体读数**（rayPurple #8e3568 r−g 89 ∧ b−g 51 / rayPink #dc5f8a r−g 125 ∧
  // b−g 43 双正端的三调饱和人口收敛位——净粉白花轴主读数端）
  pinkMean: pink > 0 ? {
    rgb: [Number((pr / pink).toFixed(1)), Number((pg / pink).toFixed(1)), Number((pb / pink).toFixed(1))],
    rMinusG: Number((pr / pink - pg / pink).toFixed(1)),
    bMinusG: Number((pb / pink - pg / pink).toFixed(1)),
    bMinusR: Number((pb / pink - pr / pink).toFixed(1)),
    luma: Number((pluma / pink).toFixed(1)),
  } : null,
  // **白窗活体读数**（rayWhite #f3ecef luma 237.6/chroma 7 白端 population——
  // **014.10R 白短波吸收修活体判定位**：bMinusR 未翻冷〔≈0 带内〕⇒ '+warm' 交付即
  // 注入的修生效确认；显著翻正〔蓝正〕则校准轮回写记档）
  whiteMean: white > 0 ? {
    rgb: [Number((wr / white).toFixed(1)), Number((wg / white).toFixed(1)), Number((wb / white).toFixed(1))],
    bMinusR: Number((wb / white - wr / white).toFixed(1)),
    luma: Number((wluma / white).toFixed(1)),
  } : null,
  // **黄盘心子窗活体读数**（discGold #f0c53c r−g 43 ∧ g−b 137 黄亮层——子窗可分性
  // 判定读向：@M8/@1m 植株带内人口 or 地面暖带污染〔coreopsis 先例对位〕）
  goldMean: gold > 0 ? {
    rgb: [Number((dr / gold).toFixed(1)), Number((dg / gold).toFixed(1)), Number((db / gold).toFixed(1))],
    rMinusG: Number((dr / gold - dg / gold).toFixed(1)),
    gMinusB: Number((dg / gold - db / gold).toFixed(1)),
    luma: Number((dluma / gold).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // COSMOS_PRESET_COLOR_ANCHORS（profile 冻结表 9 键——方向一致性判读输入；
    // 落支：rayPurple·rayPink→粉紫窗 ✓〔r−g 89/125 ∧ b−g 51/43 双正双端〕/ rayWhite→
    // 白窗 ✓〔luma 237.6/chroma 7〕/ discGold→黄盘心子窗 ✓〔r−g 43/g−b 137〕/
    // budGreen·leaf·stem→绿支 ✓〔g−r 51/42/48〕/ crownBlossom (170,126,130)
    // r−g 44 ∧ b−g **4 < 20 不入粉窗**〔三调加权 × 叶灰绿远距混相端——远读承载色非
    // 近帧窗内人口，M25 远帧验证位〕/ crownFoliage→绿支 ✓〔g−r 42〕）
    leaf: { hex: '#709a62', rgb: [112, 154, 98], gMinusR: 42, note: '第十绿丝裂灰绿混相端（羽裂透空叶远读混相暗化效应）' },
    stem: { hex: '#5f8f52', rgb: [95, 143, 82], gMinusR: 48, note: '主茎+分枝管绿（foliage 恒消费管色键第二例——例外行主茎管保留）' },
    budGreen: { hex: '#82b56e', rgb: [130, 181, 110], gMinusR: 51, note: '蕾态绿苞球端（posHash < 0.25 人口——绿支读向端）' },
    rayPurple: { hex: '#8e3568', rgb: [142, 53, 104], rMinusG: 89, bMinusG: 51, luma: 82, note: '深紫红端（三调 0.30——粉紫窗深端主锚）' },
    rayPink: { hex: '#dc5f8a', rgb: [220, 95, 138], rMinusG: 125, bMinusG: 43, luma: 137, note: '玫红主档（三调 0.50——粉紫窗明端主锚）' },
    rayWhite: { hex: '#f3ecef', rgb: [243, 236, 239], luma: 237.6, chroma: 7, note: '白端（三调 0.20——白窗主锚；014.10R 白短波修适用候选端）' },
    discGold: { hex: '#f0c53c', rgb: [240, 197, 60], rMinusG: 43, gMinusB: 137, luma: 176, note: '盘心黄亮层（vs coreopsis discBronze 深金青铜——同科双色读向差分）' },
    crownBlossom: { hex: '#aa7e82', rgb: [170, 126, 130], rMinusG: 44, bMinusG: 4, note: '三调加权花色 × 灰绿叶混相远距冠色行（b−g 4 < 20 不入粉窗——远读承载色非近帧窗内人口）' },
    crownFoliage: { hex: '#8fb985', rgb: [143, 185, 133], gMinusR: 42 },
  },
  bands: null, // 净粉白三调首例口径（三窗并存：粉紫窗 r−g ≥ 25 ∧ b−g ≥ 20 双正 +
  // 白窗 luma ≥ 200 ∧ chroma ≤ 30 + 黄盘心子窗 r−g ≥ 25 ∧ g−b ≥ 80——vs iris B 主导/
  // hem R 主导/oph 果 B 主导/hosta·zeph 白亮饱双阈/hyl 冷粉双正/misc 银白双窗/
  // coreopsis 黄端双正后**三窗并存首例**）；本读数 = 双帧三窗净差（default 窗 −
  // foliage 窗）+ pinkMean/whiteMean/goldMean 活体读数；**花层 ⊂ 植株上段行带读向**：
  // 三窗轴行带人口应集中于植株 bbox 上段〔花位 = 茎顶 + 分枝端头 ≈0.945×茎高伞房
  // 状近齐顶〕，中下段行带零三窗轴（茎叶柱层）——「茎叶为体、粉白为冠」读向的
  // 行带验证
}, null, 2));
