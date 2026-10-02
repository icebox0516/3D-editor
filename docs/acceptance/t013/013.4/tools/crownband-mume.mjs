// T013.4 梅花双卡冠带量化（本地 node，零依赖——013.1 crownband-white.mjs 白系判据
// 直接复用 + 013.3 crownband-persica.mjs 结构件派生〔冠带窗/分卡模式〕；花色域按
// mumeMaterials 色锚提取：MUME_FLOWER_CARD_COLOR #f2e1e5 白-淡粉水红（r−g=17，均 232）
// / MUME_FLOWER_BUD_COLOR #eab2c4 蕾深粉端（r−g=56，均 203）/ MUME_LEAF_CARD_COLOR
// #649a4c rich green（g−r=54）/ 皮基 #8a8f83 灰绿（g−r=+5 谱系唯一绿偏，均 137）；
// PNG 解码/差分掩膜与族先例同构。
// 3c 判据修正记档（一轮，同 013.1/013.3「两轮修正」同位流程位）：首轮沿 persica
// default 结构（绿支剔除 g−r>8 + 蓝剔限暗族 + 蓝移救援）——**本资产误剔出假值**：
// 白-淡粉小卡（M25 ≈2–3px/卡）× 绿蓝天（树区天空实测 207/221/242，**天色本身
// g−r=+14**）亚像素混色落 g−r 8–40 亮族 6303/7278 px 全被绿支剔出分母 → whitePct
// 99.5 假值（材料仅剩 975px）；修正 = **回归 crownband-white 无剔除三分结构**（013.1
// yedoensis 白系第二点同带判据逐字——绿判据双轴 g>r+8 && g>bl+8，天混像素 bl≥g
// 不进绿；真绿小枝〔小枝绿色三源 Verified——g>bl 支〕单列 greenPct 身份读数位）；
// 蓝移救援支不引入（对照实测：救援版 69.8% 反而低于逐字版 84.8%——救援阈 r−g≥−10
// 排除了逐字蓝移支 bl−r>24 的强蓝移亮像素〔阴面花/花缘天混〕，白系口径以 013.1
// 逐字为准）。暗蓝支剔除（bl−r>20 && mean≤100）保留为分母护栏（当前机位冠带窗内
// 实测 0px——地面影在窗界外，记档）。
// 口径（Spec 消费摘要 §花量级 85–90% 满壳 + profile 工程设定带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；default 模式无 shadowBg 剔除（crownband-white
//     逐字——绿/花/枝三分同分母）；foliage 模式 = bl−r>20 仅蓝支剔除（绿冠叶 g−r
//     合法主导——persica blossom 教训修正同位）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 3.7 投影屏行 + 2px 余量）：
//     default ≤ 617（冠基 2.06m → 屏行 ≈615）/ foliage ≤ 623（冠基 1.92m → ≈621）
//     ——「白覆盖/绿覆盖」= 冠带语义，干柱不入带分母；窗界 ±5px 敏感性 0.5–0.6pp
//     （<1pp 记档 README——persica 同位口径）；
//   · default 主对账 = whitePct ∈ MUME_M25_WHITE_COVERAGE_BAND [0.75, 0.90]（profile
//     实测带常量——013.1 yedoensis 同带判据直接复用，白系第二点淡粉端）；
//   · default greenPct = 绿小枝透现读数位（小枝绿色 + 光泽 = 第 19 语言核心身份，
//     裸枝期与白花同帧——yedoensis 1.1% 对照：樱类灰褐小枝不显绿，梅 4–5% = 绿小枝
//     透现实测位，非叶卡零星配比）；branchPct = 枝干透现 + 深荫/边混不可分类
//     （保守位——灰绿皮基 g−r=+5 均值 137 <165 亮阈且非绿双轴 → 归 branch）；
//   · foliage 主读数 = greenPct（满冠绿叶主导读向——profile 无绿带常量，沿 013.1
//     foliage 信息读数先例不设硬带）；**记档：灰绿皮基 #8a8f83（g−r=+5，g>bl）落
//     荫档绿支（g>r && g>bl && mean≥40）色相不可分——第 19 语言灰绿皮的像素级后果，
//     branch≈0 部分为皮面归绿，读数按「绿主导」方向消费**；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（default 模式，crownband-white 逐字）：white = 亮支 r>165 && g>150 && bl>150
//       （#f2e1e5 全通道过阈 ✓ / 蕾深粉 #eab2c4 全通道过阈 ✓）∪ 蓝移支 bl−r>24 &&
//       mean>100（阴面花蓝移 + 花缘天混亮族——013.1 逐字）；green = g>r+8 && g>bl+8
//       （t0122 逐字双轴）；其余 = branch。
// 判据（foliage 模式）：green = 亮支（g>r+8 && g>bl+8）∪ 荫档绿支（g>r && g>bl &&
//       mean≥40——persica 逐字，含灰绿皮系色相不可分记档）；white 判据沿 default
//       逐字保留（实证 ≈0——绿叶相无花）；其余 = branch。
// 用法：node crownband-mume.mjs <empty.png> <mounted.png> <default|foliage>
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
      if (filter === 1) v += a; else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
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

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：default 2.06m → ≈615 取 617 / foliage 1.92m → ≈621 取 623）
const CROWN_BAND_MAX_Y = mode === 'default' ? 617 : 623;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, white = 0, green = 0, branch = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏分卡：default 无剔除（crownband-white 逐字——暗蓝支护栏保留但当前机位窗内 0px）；
    // foliage 仅蓝支（绿冠 g−r 合法主导——persica 修正同位）
    if (mode === 'foliage' && bl - r > 20) { shadows++; continue; }
    if (mode === 'default' && bl - r > 20 && mean <= 100) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字双轴——真绿小枝/叶）
    if (mode === 'default') {
      // default：白-淡粉满壳——亮支 ∪ 蓝移支（crownband-white 逐字）
      if ((r > 165 && g > 150 && bl > 150) || (bl - r > 24 && mean > 100)) white++;
      else branch++;
    } else {
      // foliage：绿满冠——荫档绿支（persica 逐字，含灰绿皮系色相不可分记档）∪ white 判据保留（≈0）
      if (g > r && g > bl && mean >= 40) green++;
      else if ((r > 165 && g > 150 && bl > 150) || (bl - r > 24 && mean > 100)) white++;
      else branch++;
    }
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  crownBand: { maxYInclusive: CROWN_BAND_MAX_Y, materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  whitePct: Number(((white / t) * 100).toFixed(1)),
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
}, null, 2));
