// T015.6 八宝双卡冷粉覆盖轴量化（本地 node，零依赖——coverage-zephyranthes.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+
// **净粉轴首例口径（herb 粉花首例——族内第六位花色轴）**：hylotelephium 花色
// **冷粉近白端**〔flowerPink #e9dce4 (233,220,228)——r−g +13 ∧ b−g +8 **R/B 双
// 微高于 G 的弱双正信号**（P3 双问 + D38 终审双问三问一致的 lavender-white 冷端
// ——志书「白或粉」谱的冷粉读向）；蕾端 budTint #caa2b8 (202,162,184) r−g 40 ∧
// b−g 22——蕾-开双色梯度全谱入窗〕⇒ 信号窗 = **弱双正粉窗 r−g ≥ 8 ∧ b−g ≥ 5**
// 〔**族内第五种信号窗型**：iris B 主导窗 / hem R 主导窗 / oph 果 B 主导窗 /
// hosta·zeph 白高亮低饱双阈窗后的「R/B 双高于 G」冷粉窗——冷粉近白的物理弱
// 信号（r−g 仅 +13）阈值取低档 5/4——**warm 修后活体标定**：修前初测 8/8 未收花点（活体 r−g 负值翻冷），warm 修一轮后花点亮面活体谱 r−g +7.2 / b−g +9.9（luma≥200 组 54px 实测——flowerPink +13/+8 邻域）⇒ 阈值下调 5/4 覆盖活体双正谱〕。判据（default/foliage 两模式各跑一次，
// **净粉轴 = default 粉轴 − foliage 粉轴**〔双帧差分——花点层仅 default 存在：
// 差分天然消天空/高光结构性人口的最终护栏，族先例同款〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏兜底（空帧上部 300 行中位
//     色，变像素三通道距离 < 30 且 bl≥g 判天空剔除）+ 蓝主导双判（bl−r>20 且
//     bl≥g——day 天空 bl 主导 r 次之：天空像素 r−g 恒负被粉窗天然排除〔r≥g+8
//     物理不成立〕，skyRef 兜底帧间天光微变——015.5 同款双承重）；
//   · **冷粉信号窗 = r−g ≥ 8 ∧ b−g ≥ 5**：
//     —— flowerPink (233,220,228) r−g 13 / b−g 8 ✓〔平顶密簇花点统计卡主面〕；
//     —— budTint (202,162,184) r−g 40 / b−g 22 ✓〔蕾微紫晕深端——蕾-开人口
//       0.30 全谱入窗〕；
//     —— antherPurple (116,74,134) r−g 42 / b−g 60 ✓〔紫药点层归花读数——花心
//       暗点统计层与冷粉主面同窗（herb 花色轴统计读向）〕；
//     —— AA 边带：粉×蓝绿茎叶混端 r−g 下行出窗 → 余项（净读数下界口径）；
//   · **白短波吸收修不适用记档（014.10R——非白花卡第三例）**：冷粉 albedo 染色
//     （r−g +13 / b−g +8 双正）结构性免疫 day IBL 冷白缺陷——iris/hem 不适用
//     记档判例沿承（gardenia→hosta→zeph 白花三例链的粉端对位）；pinkMean
//     rMinusG/bMinusG 活体读数位 = 冷粉读向的像素验证（应保持双正小值谱）；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leaf #7fa38d
//     〔g−r 36 **族内首个 B 通道抬升叶绿端·第六绿蓝绿蜡被**——g>bl +22 双轴仍
//     入绿支〕/ stem #6a9a64 〔g−r 48 茎绿〕——**茎生体密叶柱绿覆盖主读数**
//     （体量主体 = 茎生叶 48 卡密柱带全高段）；
//   · branch = 余项（深荫/影 + 茎管暗面 + AA 边带 + 高光伪影信息位）+ 行带剖面
//     （60px 行带粉轴占比剖面——**冷粉序冠层行带 ⊂ 植株上段读向**：花位 = 茎顶
//     序冠 0.92-1.00×h 几何真值 ⇒ 粉轴人口应集中于植株 bbox **上段行带**，中下
//     段行带零粉轴（茎生叶带）——茎生体「茎叶为体、粉序为冠」读向的行带验证；
//     帧底状态栏文字污染护栏同族先例底带口径）。
// 起步带记档（Step 4/主代理裁定输入——净粉轴族内首例口径；本工具主读数 = 双帧
// 粉轴净差 + pinkMean 双正活体读数，数量级对照预期：4 序 × 序径 7-11cm 平顶密簇
// @M3 3m on ~0.37m 竖丛——顶段序冠盖度 ~20-30% 读向〔crownBlossom 冷粉键远读承载
// 的近读实证位〕；near-1m 帧花点 ≈30px 弱可辨序级主读向 + 紫药点层读位；
// green 无硬带（信息读数）；foliage 粉轴残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-hylotelephium.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, pink = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let pr = 0, pg = 0, pb = 0, pluma = 0; // pink 均值
const bands = []; // 行带剖面（60px——冷粉序冠层 ⊂ 植株上段读向 + 帧底护栏）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（蓝主导双判 + skyRef 空帧采样参照双承重——day 天空 bl 主导：
    // 粉窗 r≥g+8 物理排除天空〔天空 r<g〕，skyDist < 30 且 bl≥g 兜底帧间天光微变）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, pink: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再粉〔弱双正信号窗——净粉轴首例口径〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 冷粉信号窗：r−g ≥ 5（暖轴微正——天空/叶绿 r≤g 物理排除）且 b−g ≥ 4（冷轴
    // 微正——冷粉 lavender 端读向；紫药点层 r−g 42/b−g 60 同窗归花读数）
    if (r - g >= 5 && bl - g >= 4) {
      pink++;
      bands[band].pink++;
      pr += r; pg += g; pb += bl; pluma += mean;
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
    pinkPct: bd.diff ? Number((100 * bd.pink / bd.diff).toFixed(0)) : null,
    pinkPx: bd.pink,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  pinkAxisPct: Number(((pink / t) * 100).toFixed(1)),
  pinkAxisPx: pink,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // **冷粉读向活体读数**（白短波修不适用第三例——冷粉 albedo 染色结构性免疫）：
  // pinkMean.rMinusG/bMinusG 应保持双正小值谱（flowerPink r−g +13 / b−g +8 锚的
  // 活体收敛位）——R/B 双高于 G 的 lavender 冷端像素验证（P3 双问 + 终审双问
  // 三问一致读向的像素证据位；暖粉/紫红端〔spectabile 域外〕读向即偏移报警位）
  pinkMean: pink > 0 ? {
    rgb: [Number((pr / pink).toFixed(1)), Number((pg / pink).toFixed(1)), Number((pb / pink).toFixed(1))],
    rMinusG: Number((pr / pink - pg / pink).toFixed(1)),
    bMinusG: Number((pb / pink - pg / pink).toFixed(1)),
    luma: Number((pluma / pink).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // HYLOTELEPHIUM_PRESET_COLOR_ANCHORS（profile 冻结表 7 键——方向一致性
    // 判读输入；落支：flowerPink/budTint/antherPurple→粉窗 ✓（r−g 13/40/42 ∧
    // b−g 8/22/60 双正全谱入窗）/ leaf·stem→绿支 ✓（g−r 36/48——**B 抬升蓝绿
    // 蜡被第六绿 g>bl +22 双轴仍入绿支**）/ crownBlossom·crownFoliage→绿支边缘 ✓
    // （g−r 33/49 混相行近景帧冠色代理不落位，diff 帧内茎叶绿混相端辅助落绿支记档）
    leaf: { hex: '#7fa38d', rgb: [127, 163, 141], gMinusR: 36, bLiftNote: '族内首个 B 通道抬升叶绿端·第六绿蓝绿蜡被' },
    stem: { hex: '#6a9a64', rgb: [106, 154, 100], gMinusR: 48 },
    flowerPink: { hex: '#e9dce4', rgb: [233, 220, 228], rMinusG: 13, bMinusG: 8, note: '冷粉近白主面（弱双正窗主锚）' },
    budTint: { hex: '#caa2b8', rgb: [202, 162, 184], rMinusG: 40, bMinusG: 22, note: '蕾微紫晕深端（蕾-开 0.30 人口谱）' },
    antherPurple: { hex: '#744a86', rgb: [116, 74, 134], rMinusG: 42, bMinusG: 60, note: '紫药点层（花心暗点统计层——同窗归花读数）' },
    crownBlossom: { hex: '#a3b6ab', rgb: [163, 182, 171], gMinusR: 19, note: '冷粉序点 × 蓝绿茎叶远距混相冠色行' },
    crownFoliage: { hex: '#8eb79e', rgb: [142, 183, 158], gMinusR: 41 },
  },
  bands: null, // 净粉轴族内首例口径（iris B 主导/hem R 主导/oph 果 B 主导/hosta·zeph
  // 白亮饱双阈后第五种信号窗型）；本读数 = 双帧粉轴净差（default 粉轴 − foliage
  // 粉轴）+ pinkMean 双正活体读数；**冷粉序冠层行带 ⊂ 植株上段读向**：粉轴行带
  // 人口应集中于植株 bbox 上段〔花位 = 茎顶序冠 0.92-1.00×h 几何真值〕，中下段
  // 行带零粉轴（茎生叶带）——茎生体「茎叶为体、粉序为冠」读向的行带验证
}, null, 2));
