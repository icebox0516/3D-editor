// T013.5 海棠花双卡冠带量化（本地 node，零依赖——013.4 crownband-mume.mjs 白系判据
// 直接复用〔crownband-white 无剔除三分结构逐字——013.4 族级注意项「白系勿单轴绿剔」
// 承接〕+ 结构件派生〔冠带窗/分卡模式〕；花色域按 spectabilisMaterials 色锚提取：
// SPECTABILIS_FLOWER_CARD_COLOR #f4eaed 开白（r−g=10 白系近白端第二点，均 238）/
// SPECTABILIS_FLOWER_BUD_COLOR #e7abc0 蕾深粉端（r−g=60，均 198）/
// SPECTABILIS_LEAF_CARD_COLOR #6aa14d 嫩绿（g−r=55，均 115——blossom 幼叶与 default
// 成叶共用域）/ SPECTABILIS_BARK_COLOR #8d8a85 灰褐去绿偏（r−g=+3，均 137）；
// PNG 解码/差分掩膜与族先例同构。
// 口径（Spec 消费摘要 §花量级 + profile 工程带 SPECTABILIS_M25_FLOWER_COVERAGE_BAND
// [0.75, 0.90]——3c 实测 85.3 越初值带 [0.50,0.70] 后 2026-10-03 主代理裁定重标 = 族内
// 白系标准带（初值误把 cerasifera 退化口径 41.7 当基准；3b 补缺轮回调
// 卡密度终值〔枝列间距 0.45–0.51 + 团径 0.25–0.28 + 卡宽中值 0.23〕按当前终值实测）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；blossom 模式无 shadowBg 剔除（crownband-white
//     逐字——白/绿/枝三分同分母；**勿单轴绿剔**：白系小卡 × 绿蓝天〔天色 g−r 本身
//     >0〕亚像素混色会被单轴绿剔整片误剔——013.4 族级注意项逐字承接）；default 模式
//     = bl−r>20 仅蓝支剔除（绿冠叶 g−r 合法主导——persica/mume 修正同位）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 4.0 投影屏行 + 2px 余量；px/m
//     标定 = mume 同机位实测 45.73〔2.06m 冠基@3.7 视心 → 屏行 615〕）：default
//     ≤ 633（冠基 2.0148m → 540+1.985×45.73 ≈ 630.8+2）/ blossom ≤ 631（冠基
//     2.0637m → 540+1.936×45.73 ≈ 628.6+2）——「花覆盖/绿覆盖」= 冠带语义，干柱
//     不入带分母；窗界 ±5px 敏感性 <1pp（mume 同位实测 0.5–0.6pp 记档先例）；
//   · blossom 主对账 = whitePct ∈ SPECTABILIS_M25_FLOWER_COVERAGE_BAND [0.75, 0.90]
//     （profile 实测带常量；花叶同放混布相——white = 花簇卡〔开白 ∪ 蕾深粉〕读向，
//     green = 幼叶嫩绿读数位〔0.35 配比的信息读数——非硬带〕，branch = 枝干透现 +
//     深荫/边混不可分类保守位〔灰褐皮基 r−g=+3 非绿双轴非亮白 → 归 branch〕）；
//   · default 主读数 = greenPct（满冠绿叶主导读向——persica foliage 83.9% 同类信息
//     读数〔013.3 coverage-foliage.json 实证；任务书/初版引 cerasifera 83.9% 为归属
//     笔误——cerasifera 实读 blossom 花 41.7 / default 紫 78.2（013.2）〕，无硬带）；**记档：灰褐皮基 #8d8a85（r−g=+3，g<bl×、g−bl=5）
//     落荫档绿支（g>r && g>bl && mean≥40）边缘外——g>bl 不恒成立，皮面主要归
//     branch（vs mume 灰绿皮 g−r=+5 归绿的像素级后果差异——第 19 带内去绿偏变体）**；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（blossom 模式，crownband-white 逐字）：white = 亮支 r>165 && g>150 && bl>150
//       （#f4eaed 全通道过阈 ✓ / 蕾深粉 #e7abc0 全通道过阈 ✓）∪ 蓝移支 bl−r>24 &&
//       mean>100（阴面花蓝移 + 花缘天混亮族——013.1 逐字）；green = g>r+8 && g>bl+8
//       （t0122 逐字双轴——幼叶嫩绿；天混像素 bl≥g 不进绿）；其余 = branch。
// 判据（default 模式）：green = 亮支（g>r+8 && g>bl+8）∪ 荫档绿支（g>r && g>bl &&
//       mean≥40——persica/mume 逐字）；white 判据沿 blossom 逐字保留（实证 ≈0——
//       绿叶相无花）；其余 = branch。
// 用法：node crownband-spectabilis.mjs <empty.png> <mounted.png> <default|blossom>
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
if (mode !== 'default' && mode !== 'blossom') throw new Error(`未知模式: ${mode}（default|blossom）`);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：default 2.0148m → ≈631 取 633 / blossom 2.0637m → ≈629 取 631）
const CROWN_BAND_MAX_Y = mode === 'default' ? 633 : 631;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, white = 0, green = 0, branch = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏分卡：blossom 无剔除（crownband-white 逐字——暗蓝支护栏保留但当前机位窗内
    // 实测记档）；default 仅蓝支（绿冠 g−r 合法主导——persica/mume 修正同位）
    if (mode === 'default' && bl - r > 20) { shadows++; continue; }
    if (mode === 'blossom' && bl - r > 20 && mean <= 100) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字双轴——幼叶嫩绿/成叶）
    if (mode === 'blossom') {
      // blossom：花叶同放混布——亮支 ∪ 蓝移支（crownband-white 逐字；开白 #f4eaed 与蕾深粉 #e7abc0 全通道过阈）
      if ((r > 165 && g > 150 && bl > 150) || (bl - r > 24 && mean > 100)) white++;
      else branch++;
    } else {
      // default：绿满冠——荫档绿支（persica/mume 逐字）∪ white 判据保留（≈0——绿叶相无花）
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
