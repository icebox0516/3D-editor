// T013.3 碧桃双卡冠带量化（本地 node，零依赖——013.2 crownband-cerasifera.mjs 族先例
// 手法派生 + **淡红带判据扩展**〔花色谱第三系：default 淡红重瓣满壳相的主对账判据
// ——cerasifera 紫红式的暖红系改写；绿判据沿 t0122 逐字 + 荫档绿扩展〕）；PNG
// 解码/差分掩膜与族先例同构（013.2 修正口径承接：空场同机位差分 + 蓝簇剔除 + 冠带窗）。
// 3c 两轮修正记档：①首轮 cerasifera 双剔除直用——本资产花壳为稀疏小卡冠（M25 下
// 卡缘/透缝天空混色像素 bl−r 20–40 亮族 5.0k > 材料 3.1k，蓝剔把大半花缘误剔
// 〔pink 71.6% 假值出带〕→ default 模式蓝剔限暗族 + 蓝移亮支救援归花（013.1 阴面花
// 蓝移支的淡红版：bl−r>20 && mean>100 && r−g≥−10——粉边混色保暖 vs 雾地 r−g=−14
// 可分）；②绿支剔除保留（default 树体全暖系 g−r>8 仍剔）。敏感性：救援支边界
// r−g≥−10 对雾地 −14 留 4 档余量、mean>100 对暗枝 (mean<100) 不误收——记档 README。
// 口径（Spec 消费摘要 + profile 工程设定带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；**shadowBg 剔除分卡**：default 模式 = 暗蓝支
//     bl−r>20 && mean≤100 || 绿支 g−r>8（雾地/阴影暗族——蓝移亮族归花救援支见判据；
//     013.2 双剔除的稀疏花壳修正）；foliage 模式 = bl−r>20 **仅蓝支**（绿冠叶 g−r
//     合法主导——g−r>8 会误剔整冠，day 预设地面/雾地蓝灰系 bl−r≥32 单支已足剔除，
//     013.2 blossom 绿叶全进 shadowBgExcluded 的教训修正）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 3.2 投影屏行 + 2px 余量）：
//     default ≤ 624（冠基 1.41m → 屏行 ≈622）/ foliage ≤ 631（冠基 1.26m → ≈629）
//     ——「淡红带/绿覆盖」= 冠带语义，干柱不入带分母；窗界 ±5px 敏感性 <1pp 记档
//     README（013.2 同位口径）；
//   · default 主对账 = pinkPct ∈ PERSICA_M25_PINK_COVERAGE_BAND [0.75, 0.90]；
//   · foliage 主读数 = greenPct（满冠绿叶主导读向——profile 无绿带常量，沿 013.1
//     foliage 信息读数先例，不设硬带；branch/shade 为次级读数归 Step 4 判读）；
//   · branchPct = 枝干透现 + 深荫/边混不可分类（保守位，先例同位）；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（default 模式）：pink = 亮暖支（mean>165 && r≥g——阳面淡红花/亮混边）∪ 暖红支
//       r−g≥6（基色 #f0ccd8 r−g 36 + 蕾深粉 #e8a4c0 r−g 68 + 中心深化 #dc8fb4 r−g 77
//       + 背光暖粉白透射 + 暗荫花全档同序；暗红褐皮基 r−g 25 同暖红族不可分——皮面
//       归 pink 记档〔cerasifera 皮面归紫同位〕）∪ **蓝移亮支**（bl−r>20 && mean>100
//       && r−g≥−10——花缘天空混色像素归花〔013.1 阴面花蓝移支的淡红版：稀疏花壳
//       卡缘亚像素混合 bl−r 20–40 亮族，保暖下限 r−g≥−10 与雾地 −14 分离〕）；其余
//       = branch（干柱荫侧中性灰 + 深荫/边缘）。
// 判据（foliage 模式）：green = 亮支（g>r+8 && g>bl+8——t0122 逐字）∪ 荫档绿支
//       （g>r && g>bl && mean≥40——深荫叶去饱和后仍绿主导；013.1 亮支单判漏计荫冠
//       的补支）；其余 = branch（枝皮暖系 + 深荫不可分类）。pink 判据沿 default 逐字
//       保留（实证 ≈0——绿叶相无花）。
// 用法：node crownband-persica.mjs <empty.png> <mounted.png> <default|foliage>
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

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：default 1.41m → ≈622 取 624 / foliage 1.26m → ≈629 取 631）
const CROWN_BAND_MAX_Y = mode === 'default' ? 624 : 631;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, pink = 0, green = 0, branch = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    // shadowBg 分卡剔除：default 暗蓝支 + 绿支（蓝移亮族归花救援——见判据）；foliage 仅蓝支（绿冠 g−r 合法——013.2 教训修正）
    const mean0 = (r + g + bl) / 3;
    if ((mode === 'default' ? bl - r > 20 && mean0 <= 100 : bl - r > 20) || (mode === 'default' && g - r > 8)) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x; // bbox 覆盖全部材料像素（含绿——先例绿≈0 未暴露的序修正）
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字）
    const mean = mean0;
    const warmBright = mean > 165 && r >= g;
    if (mode === 'default') {
      // default：淡红满壳——亮暖支 ∪ 暖红支 r−g≥6 ∪ 蓝移亮支（花缘天混救援——013.1 蓝移支淡红版）
      if (warmBright || r - g >= 6 || (bl - r > 20 && mean > 100 && r - g >= -10)) pink++;
      else branch++;
    } else {
      // foliage：绿满冠——荫档绿支（深荫叶仍绿主导）补 t0122 亮支；其余 branch（枝皮暖系 + 深荫不可分类）
      if (g > r && g > bl && mean >= 40) green++;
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
  pinkPct: Number(((pink / t) * 100).toFixed(1)),
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
}, null, 2));
