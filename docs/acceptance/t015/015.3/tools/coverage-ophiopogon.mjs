// T015.3 麦冬双卡净蓝果轴/绿覆盖量化（本地 node，零依赖——coverage-hemerocallis.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/三分结构/行带剖面/skyRef 空帧采样护栏逐字〕+
// **净蓝果轴口径换装**：ophiopogon 果色 **B 通道主导**〔fruit #3d63cd 钴蓝-金属蓝
// b−r 144 / b−g 106——"opalescent or metallic blue" NC State + Quick ID "cobalt
// blue" + 「成熟后常呈暗蓝色」FRPS 五源主锚〕⇒ 信号窗 = **b−r≥30 且 b−g≥30 双轴**
//（绿支同款双轴结构对偶；hemerocallis 橙红轴 r−b≥30 ∧ r−g≥30 的 B 轴镜像）。
// 判据（default/foliage 两模式各跑一次，**净蓝果轴 = default 蓝轴 − foliage 蓝轴**
// 〔双帧差分——果层仅 default 存在：差分天然消天空/高光结构性人口的最终护栏，
// iris/hemerocallis/nerium 同款〕）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；skyRef 采样护栏（空帧上部 300 行中位色，
//     变像素三通道距离 < 30 且 bl≥g 判天空剔除——**iris 蓝紫轴教训沿用第二例**：
//     day 天空同 B 主导，蓝果轴与天空同谱位——护栏为本轴主承重位；净读数 =
//     差分帧内蓝轴〔default−foliage 双帧各减同一空帧〕，天空人口在差分掩膜内
//     本自相消，护栏再兜底帧间天光微变）；
//   · **蓝果信号窗 = b−r≥30 且 b−g≥30**：
//     —— fruit (61,99,205) b−r 144 / b−g 106 ✓〔钴蓝主锚——果盘统计卡主面〕
//     + High 光泽色层盘心亮 1.06 → (65,105,217) b−r 152 ✓ / 同果深浅双谱 luma
//     0.86-1.10 全程入窗（钴蓝域内 luma 双谱不破双轴下界）；
//     —— **AA 护栏记档**：fruit × 深绿叶 ≥50% 混 (53,90,128) b−r 75 / b−g 38
//     仍入窗；≤50% 混端 (46,86,98) b−g 12 → 余项（AA 边带损失记档——净读数
//     下界口径，iris violet×叶同款）；
//     —— **绿端伪影护栏**：leaf #2c5132 b−r −6 / scape #284a2d b−r −5 / bract
//     #467c4b b−r −5 全不入蓝轴（深绿密丛三绿锚——g−r 34-54 主相）→ 绿支 ✓；
//     crownBlossom #2e5342 b−r 20 < 30 → 余项 ✓〔远读混相行仅 canopy 代理消费，
//     近景帧不落位，记档〕；
//   · greenPct = 绿支（g>r+8 && g>bl+8 双轴——同 015.1/015.2）：leaf #2c5132
//     〔g−r 37 深绿-墨绿主锚〕/ scape #284a2d 〔g−r 34〕/ bract #467c4b 〔g−r 54〕
//     ——**密丛毯绿覆盖主读数**（草本体量主体 = fan 细线叶密丛 80 卡；深绿荫生
//     域——族内叶绿谱最深端第三绿）；
//   · branch = 余项（深荫/影 + 葶管透现 + AA 边带 + 纯白高光伪影信息位）+ 行带
//     剖面（60px 行带蓝轴占比剖面——**果藏叶下下行带约束读向**：果层低垂不高于
//     叶面〔几何真值：果位 = 葶顶段 − 下垂侧 + 俯垂 60°，果位 y 恒低于叶丛顶〕，
//     蓝轴人口应分布于丛带中下部、不现高于叶尖的上行带〔读向记档——Step 4 判读
//     输入〕；帧底状态栏文字污染护栏同 hemerocallis 底带口径）。
// 起步带记档（Step 4/主代理裁定输入——herb 族观果带无先验〔nandina 红果轴 014.4
// 先例的蓝轴对位〕；本工具主读数 = 密丛毯绿覆盖 greenPct + 双帧净蓝果轴差，
// 数量级对照预期：40 果位 × 7.5mm 藏叶下 on ~0.23m 密丛 @M3 3m——果盖度低位端
// ~5-10% 的净蓝点统计混相〔远读身份主承载 = crownBlossom 冠色行 #2e5342——净蓝
// 轴为近读果层实证位〕；near-1m 帧果级 ≈15px 可辨为 Step 4 判读位〕；green 无硬带
//（信息读数）；foliage 蓝轴残值无硬带（高光结构性读数——净差减数项）。
// 用法：node coverage-ophiopogon.mjs <empty.png> <mounted.png> <default|foliage> > <out.json>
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
  for (let x = 0; x < a.width; x += 7) { // 列抽样（中位数稳定即可）
    const i = (y * a.width + x) * 3;
    sr.push(a.data[i]); sg.push(a.data[i + 1]); sb.push(a.data[i + 2]);
  }
}
sr.sort((p, q) => p - q); sg.sort((p, q) => p - q); sb.sort((p, q) => p - q);
const skyRef = [sr[sr.length >> 1], sg[sg.length >> 1], sb[sb.length >> 1]];
const skyDist = (r, g, bl) => Math.abs(r - skyRef[0]) + Math.abs(g - skyRef[1]) + Math.abs(bl - skyRef[2]);

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, blue = 0, branch = 0;
let gr = 0, gg = 0, gb = 0, gluma = 0; // green 均值
let br = 0, bg = 0, bb = 0, bluma = 0; // blue 均值
const bands = []; // 行带剖面（60px——帧底护栏 + 果藏叶下下行带读向）
for (let y = 0; y < a.height; y++) {
  const band = Math.floor(y / 60);
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏（iris 蓝紫轴教训第二例：空帧 skyRef 采样参照——变像素近天空谱位且
    // bl≥g 剔除；**蓝果与 day 天空同 B 主导谱位**——护栏为本轴主承重位，差分帧内
    // 天空人口自相消后护栏兜底帧间天光微变）
    if (bl >= g && skyDist(r, g, bl) < 30) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    bands[band] ??= { diff: 0, green: 0, blue: 0, other: 0 };
    bands[band].diff++;
    // 三分（先绿〔双轴〕再蓝果〔b−r≥30 且 b−g≥30——果盘统计卡主谱 + AA 边带〕余项 branch）：
    if (g > r + 8 && g > bl + 8) {
      green++;
      bands[band].green++;
      gr += r; gg += g; gb += bl; gluma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    // 蓝果信号窗：fruit 钴蓝主锚（b−r 144 / b−g 106 全入窗）+ 双谱 luma 带
    const blueHit = bl - r >= 30 && bl - g >= 30;
    if (blueHit) {
      blue++;
      bands[band].blue++;
      br += r; bg += g; bb += bl; bluma += mean;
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
    bluePct: bd.diff ? Number((100 * bd.blue / bd.diff).toFixed(0)) : null,
    bluePx: bd.blue,
    otherPct: bd.diff ? Number((100 * bd.other / bd.diff).toFixed(0)) : null,
  } : null)
  .filter(Boolean);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  diffMask: { materialPixels: tree, skyExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  skyRef,
  blueAxisPct: Number(((blue / t) * 100).toFixed(1)),
  blueAxisPx: blue,
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((gr / green).toFixed(1)), Number((gg / green).toFixed(1)), Number((gb / green).toFixed(1))],
    gMinusR: Number((gg / green - gr / green).toFixed(1)),
    luma: Number((gluma / green).toFixed(1)),
  } : null,
  blueMean: blue > 0 ? {
    rgb: [Number((br / blue).toFixed(1)), Number((bg / blue).toFixed(1)), Number((bb / blue).toFixed(1))],
    bMinusR: Number((bb / blue - br / blue).toFixed(1)),
    bMinusG: Number((bb / blue - bg / blue).toFixed(1)),
    luma: Number((bluma / blue).toFixed(1)),
  } : null,
  bandProfile,
  anchors: { // OPHIOPOGON_PRESET_COLOR_ANCHORS（profile 冻结表——方向一致性判读输入；
    // 落支：fruit→蓝轴 ✓（b−r 144 / b−g 106）/ leaf·scape·bract→绿支 ✓（g−r 37/34/54
    // 深绿荫生三绿锚）/ crownBlossom·crownFoliage→绿支 ✓（g−r 37/62——远读混相行
    // 近景帧冠色代理不落位，diff 帧内丛毯绿混相端辅助落绿支记档）
    leaf: { hex: '#2c5132', rgb: [44, 81, 50], gMinusR: 37 },
    scape: { hex: '#284a2d', rgb: [40, 74, 45], gMinusR: 34 },
    bract: { hex: '#467c4b', rgb: [70, 124, 75], gMinusR: 54 },
    fruit: { hex: '#3d63cd', rgb: [61, 99, 205], bMinusR: 144, bMinusG: 106, mean: 121.7 },
    crownBlossom: { hex: '#2e5342', rgb: [46, 83, 66], gMinusR: 37 },
    crownFoliage: { hex: '#428046', rgb: [66, 128, 70], gMinusR: 62 },
  },
  bands: null, // herb 族观果带无先验（nandina 红果轴 014.4 的蓝轴对位——归族门观果带重定）；
  // 本读数 = 密丛毯绿覆盖 greenPct + 双帧净蓝果轴差（default 蓝轴 − foliage 蓝轴），
  // 与 iris 净蓝紫轴 1837 px / 萱草净橙红轴 253 px 同数量级对照（Step 4 判读输入——
  // 落带外只记档上报不硬回调）；**果藏叶下下行带约束读向**：蓝轴行带人口应集中于
  // 丛带中下部〔果位下垂侧 + 俯垂 60° 几何真值〕，不现高于叶尖的上行带
}, null, 2));
