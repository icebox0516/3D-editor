// T015.8 金鸡菊双卡净黄花轴量化（本地 node，零依赖——coverage-miscanthus.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+
// **净黄花轴首例口径（herb 黄花色轴首例——族内第八位花色轴/第七种信号窗型）**：
// 金鸡菊花色 = **头状双域卡双端色**（flowerGold #f5c211 (245,194,17) 金黄舌片主档
// 0.75 开态人口 + discBronze #a8751c (168,117,28) 深金-青铜盘心层——蕾态 budGreen
// #6ebe52 0.25 人口绿苞球端；色层路由非几何二态〕⇒ 信号窗 = **黄端双正窗**：
//   · **黄端双正窗 r−g ≥ 25 ∧ g−b ≥ 80**（黄 = R>G>B 阶梯双差——**族内第七种
//     信号窗型**：vs iris B 主导 / hem R 主导 / oph 果 B 主导 / hosta·zeph 白亮
//     饱双阈 / hyl 冷粉双正 / misc 银白高亮低饱 + 暖灰粉双窗后黄端首例）：
//     flowerGold (245,194,17) r−g 51 / g−b 177 ✓ 直配裕量 + discBronze
//     (168,117,28) r−g 51 / g−b 89 ✓ 同窗内深端（盘心深金层归花信号的一部分
//     ——盘心黄主档 + 深色层并载的窗口内双端）；**双向物理排除护栏**：day 天空
//     B 主导（bl−r > 20 ∧ bl ≥ g——B 通道主导与黄窗 G>B 阶梯互斥）+ 绿叶 r−g
//     负值（leaf (92,158,68) r−g −66——双正窗与绿轴互斥）+ skyRef 空帧采样兜底；
//   · **窗口内二分读向（盘心深色层——S2 双问「盘心深于舌片」验证位）**：金窗
//     内 luma ≥ 160 = 舌片子窗（flowerGold luma ≈194 明金端）/ luma < 160 =
//     盘心子窗（discBronze luma ≈122 深端）分别计数与均值——盘心深于舌片的
//     双色读向量化位；
//   · 判据（default/foliage 两模式各跑一次，**净黄花轴 = default 金窗 − foliage
//     金窗**〔双帧差分——花层仅 default 存在：差分天然消天空/高光结构性人口的
//     最终护栏，族先例同款〕）；
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏兜底（空帧上部 300 行
//     中位色，变像素三通道距离 < 30 且 bl≥g 判天空剔除）+ 蓝主导双判（bl−r>20
//     且 bl≥g——day 天空 bl 主导 r 次之〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同族先例）：leaf #5c9e44
//     〔g−r 66 **第九绿中绿均衡端**〕/ stem #4f8a3c 〔g−r 59 葶绿〕——
//     **开展叶丛绿覆盖主读数**（体量主体 = fan 披针-匙形长柄叶丛 30 卡带）；
//   · branch = 余项（深荫/影 + 葶管暗面 + AA 边带 + 高光伪影信息位）+ 行带剖面
//     （60px 行带金轴占比剖面——**花层 ⊂ 植株上段行带读向**：花位 = 葶顶
//     0.78-0.95×h ⇒ 金黄花轴人口应集中于植株 bbox 上段行带，中下段行带零金轴
//     （fan 叶丛层）——细葶多头高出株型「叶丛为体、金黄为冠」读向的行带验证
//     ——高出花层几何真值〔min 葶顶/max 叶尖 = 1.46-2.92 全槽〕；帧底状态栏
//     文字污染护栏同族先例底带口径〔差分掩膜天然剔静止 UI〕〕。
// 起步带记档（Step 4/主代理裁定输入——净黄花轴族内首例口径；本工具主读数 =
// 双帧金轴净差 + goldRayMean/goldDiscMean 活体读数，数量级对照预期：10 头 ×
// Ø4-6cm on ~0.53m 丛 @M3 3m——高出花层顶置盖度主导端读向〔crownBlossom
// 金黄花冠键远读承载的近读实证位〕；slot-0 蕾-开人口实测 budCards = 2/10
// 〔budFraction 0.25〕；near-1m 帧单头花径 ≈90-130px 全形可辨；green 无硬带
// （信息读数）；foliage 金轴残值无硬带（高光结构性读数——净差减数项〕。
// **014.10R 白短波吸收修活体判定位**：3b「不适用」预判交付——高饱和黄端结构
// 性免疫（iris/hem 先例沿承）：goldMean b−r 深负（期望 −228 量级——活体暖端
// 确认位；若 r−g 崩塌或 b−r 翻正显著则校准轮改写，misc 时序）。
// 用法：node coverage-coreopsis.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
let tree = 0, shadows = 0, green = 0, gold = 0, goldRay = 0, goldDisc = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let vr = 0, vg = 0, vb = 0, vluma = 0; // gold 舌片子窗（明金端）均值
let dr = 0, dg = 0, db = 0, dluma = 0; // gold 盘心子窗（深金端）均值
const bands = []; // 行带剖面（60px——花层 ⊂ 植株上段读向 + 帧底护栏）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * bl;
    // 分母护栏（蓝主导双判 + skyRef 空帧采样参照双承重——day 天空 bl 主导：
    // 黄窗 G>B 阶梯 ∧ r−g ≥ 25 双正物理排除天空，skyDist < 30 且 bl≥g 兜底帧间天光微变）
    if ((bl - r > 20 && bl >= g) || (bl >= g && skyDist(r, g, bl) < 30)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, gold: 0, goldRay: 0, goldDisc: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再金窗〔黄端双正——窗口内 luma 二分舌片/盘心读向〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += luma;
      continue;
    }
    // 黄端双正窗（族内第七种信号窗型——R>G>B 阶梯双差；flowerGold r−g 51/g−b 177
    // + discBronze r−g 51/g−b 89 双端同窗；窗口内 luma ≥ 160 舌片明金端 / < 160 盘心深端）
    if (r - g >= 25 && g - bl >= 80) {
      gold++;
      bands[band].gold++;
      if (luma >= 160) {
        goldRay++;
        bands[band].goldRay++;
        vr += r; vg += g; vb += bl; vluma += luma;
      } else {
        goldDisc++;
        bands[band].goldDisc++;
        dr += r; dg += g; db += bl; dluma += luma;
      }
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
    goldPct: bd.diff ? Number((100 * bd.gold / bd.diff).toFixed(0)) : null,
    goldPx: bd.gold,
    goldRayPx: bd.goldRay,
    goldDiscPx: bd.goldDisc,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  // 净黄花轴（主读数 = default 金窗 − foliage 金窗的双帧差分——花层仅 default；
  // 窗口内二分：舌片明金端 / 盘心深端——盘心深于舌片 S2 双问读向的量化位）
  goldAxisPct: Number(((gold / t) * 100).toFixed(1)),
  goldAxisPx: gold,
  goldRayPct: Number(((goldRay / t) * 100).toFixed(1)),
  goldRayPx: goldRay,
  goldDiscPct: Number(((goldDisc / t) * 100).toFixed(1)),
  goldDiscPx: goldDisc,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  // **舌片明金端活体读数**（flowerGold #f5c211 r−g 51 ∧ g−b 177 高饱和金黄端的像素
  // 收敛位——净黄花轴主读数端；014.10R 白短波吸收修活体判定位：bMinusR 深负
  // 〔期望 −228 量级〕⇒ 3b「不适用」预判活体确认）
  goldRayMean: goldRay > 0 ? {
    rgb: [Number((vr / goldRay).toFixed(1)), Number((vg / goldRay).toFixed(1)), Number((vb / goldRay).toFixed(1))],
    rMinusG: Number((vr / goldRay - vg / goldRay).toFixed(1)),
    gMinusB: Number((vg / goldRay - vb / goldRay).toFixed(1)),
    bMinusR: Number((vb / goldRay - vr / goldRay).toFixed(1)),
    luma: Number((vluma / goldRay).toFixed(1)),
  } : null,
  // **盘心深端活体读数**（discBronze #a8751c r−g 51 ∧ g−b 89 黄窗内深端 luma ≈122
  // ——盘心深于舌片的双色读向量化位；S2 双问「盘心深于舌片」承证）
  goldDiscMean: goldDisc > 0 ? {
    rgb: [Number((dr / goldDisc).toFixed(1)), Number((dg / goldDisc).toFixed(1)), Number((db / goldDisc).toFixed(1))],
    rMinusG: Number((dr / goldDisc - dg / goldDisc).toFixed(1)),
    gMinusB: Number((dg / goldDisc - db / goldDisc).toFixed(1)),
    bMinusR: Number((db / goldDisc - dr / goldDisc).toFixed(1)),
    luma: Number((dluma / goldDisc).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // COREOPSIS_PRESET_COLOR_ANCHORS（profile 冻结表 7 键——方向一致性判读
    // 输入；落支：flowerGold→黄窗舌片子窗 ✓〔r−g 51/g−b 177/luma ≈194〕/
    // discBronze→黄窗盘心子窗 ✓〔r−g 51/g−b 89/luma ≈122 深端〕/ budGreen→绿支
    // ✓〔g−r 80 亮一档同绿相——蕾态绿苞球读向〕/ leaf·stem→绿支 ✓〔g−r 66/59〕/
    // crownBlossom→黄窗舌片子窗带内 ✓〔(184,180,37) r−g 4/g−b 143——金黄 × 中绿
    // 混相端：r−g 4 < 25 **不入黄窗**〔近端帧盖度混相读向——远读承载色非近帧窗内
    // 人口，M25 远帧验证位〕〕/ crownFoliage→绿支 ✓〔g−r 71〕）
    leaf: { hex: '#5c9e44', rgb: [92, 158, 68], gMinusR: 66, note: '第九绿中绿均衡端' },
    stem: { hex: '#4f8a3c', rgb: [79, 138, 60], gMinusR: 59, note: '葶绿（default 单卡消费位——scapeClosesAtAlt 标准型管面 foliage 恒 0）' },
    budGreen: { hex: '#6ebe52', rgb: [110, 190, 82], gMinusR: 80, note: '蕾态绿苞球端（posHash < 0.25 人口——绿支读向端）' },
    flowerGold: { hex: '#f5c211', rgb: [245, 194, 17], rMinusG: 51, gMinusB: 177, luma: 194, note: '金黄舌片主锚（0.75 开态人口——黄窗舌片子窗主锚）' },
    discBronze: { hex: '#a8751c', rgb: [168, 117, 28], rMinusG: 51, gMinusB: 89, luma: 122, note: '盘心深金-青铜层（黄窗内深端——盘心深于舌片 S2 双问读向）' },
    crownBlossom: { hex: '#b8b425', rgb: [184, 180, 37], rMinusG: 4, gMinusB: 143, note: '金黄花层 × 中绿叶丛远距混相冠色行（r−g 4 < 25 不入黄窗——远读承载色非近帧窗内人口）' },
    crownFoliage: { hex: '#74bb4e', rgb: [116, 187, 78], gMinusR: 71 },
  },
  bands: null, // 净黄花轴族内首例口径（黄端双正窗 r−g ≥ 25 ∧ g−b ≥ 80——族内第七种
  // 信号窗型·黄端首例；vs iris B 主导/hem R 主导/oph 果 B 主导/hosta·zeph 白亮饱
  // 双阈/hyl 冷粉双正/misc 银白双窗后）；本读数 = 双帧金轴净差（default 窗 −
  // foliage 窗）+ goldRayMean/goldDiscMean 活体读数；**花层 ⊂ 植株上段行带读向**：
  // 金轴行带人口应集中于植株 bbox 上段〔花位 = 葶顶 0.78-0.95×h + 花卡上抬〕，
  // 中下段行带零金轴（fan 叶丛层）——细葶多头高出株型「叶丛为体、金黄为冠」
  // 读向的行带验证（高出花层几何真值 1.46-2.92× 全槽）
}, null, 2));
