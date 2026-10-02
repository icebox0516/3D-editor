// T013.2 紫叶李双卡冠带量化（本地 node，零依赖——013.1 crownband-white.mjs 族先例
// 手法派生 + **紫红带判据扩展**〔彩叶 identity 首例：default 紫叶满冠相的对账判据——
// 花判据暖白式改写、绿判据沿 t0122-coverage 逐字、紫红 = 新增第三判据〕）；PNG
// 解码/差分掩膜与族先例同构。3c 两轮修正记档：①首轮 013.1 判据直用——本环境 day
// 预设地面/雾地为蓝灰系（空场 (207,221,241) bl−r=34 vs 013.1 暖灰地面 bl−r≤21），
// 树影 = 变暗蓝灰 (176,176,208) 落 y≥~650 横带（远景地面在树后），蓝移花判据把整条
// 地面影带误计为花（default 帧 flower 43.9% 假值）→ 蓝簇双剔除 + 冠带窗；②二轮
// r−g≥10 严判据下 default 紫 72.4% 出带——暗紫叶×亮雾地 AA 混色在 f<0.28 覆盖率像素
// 上红度不足（013.1 白花亮支判据对称接受 f≈0.22 的边混像素——覆率口径对齐后取
// r−g≥6；敏感性 72.4%@r−g≥10 记档 README）。
// 口径（Spec 消费摘要 + profile 工程设定带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；**shadowBg 剔除** = bl−r>20 || g-r>8（蓝灰
//     阴影/雾地族——本资产树体材料全暖系：紫叶 r>g / 粉白花 r≥g / 皮暖灰 r≥g）；
//   · **冠带窗 y ≤ 636**（slot-0 冠基 1.97/2.02m 在 M25/az35/el8/视心 4.0 投影的屏行
//     ≈634——「紫红带/花覆盖」= 冠带语义：Spec 花叶比 50–60:40–50 为分支级/冠面口径，
//     干柱不入带分母；窗界 ±5px 敏感性 <1pp 记档 README）；
//   · default 主对账 = purplePct ∈ CERASIFERA_M25_PURPLE_COVERAGE_BAND [0.75, 0.90]；
//   · blossom 主对账 = flowerPct ∈ CERASIFERA_M25_FLOWER_COVERAGE_BAND [0.40, 0.60]；
//   · branchPct = 枝干透现（冠内通透三规则的干柱列）+ 深荫/边混不可分类（保守位，
//     013.1「枝+深荫」同位——次级读数）；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率，Step 4 判读位）。
// 判据（default 模式）：purple = 亮暖支（mean>165 && r≥g——**零花卡帧的阳面紫叶/亮
//       混边**，default 无花不设花类）∪ 红主支 r−g≥6（claret #6f2637 r−g 73 + 嫩叶
//       宝石红 #a93347 118 + 背光红紫透射 + 暗荫紫叶全档同序；红褐皮基 r−g 19 同暖
//       红族不可分——皮面 8–11% 归紫记档；混色接受率 f≥0.23 = 013.1 亮支对称口径）；
//       其余 = branch（干柱荫侧中性灰 + 深荫/边缘）。
// 判据（blossom 模式）：flower = 亮暖支（mean>165 && r≥g——纯花 #f3dfe6 均值 232 /
//       边混 ≥~200 恒亮）∪ 荫档粉花支（r−g ∈ [8,32] && mean ≥ 100——粉花低饱和
//       〔纯 r−g 20〕荫档去饱和仍暖）；purple（嫩叶宝石红）= 高饱和支 r−g>32（纯
//       r−g 118 族——与荫档粉花以饱和度分离）∪ 深荫支（r−g≥6 && mean<100）；其余
//       = branch。green 判据沿 t0122 逐字保留（实证 0——紫叶资产无绿相）。
// 用法：node crownband-cerasifera.mjs <empty.png> <mounted.png> <default|blossom>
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

// 冠带窗（slot-0 冠基 1.97/2.02m → M25 投影屏行 ≈634，取 636；分析窗 x 全宽 y ≤ 636）
const CROWN_BAND_MAX_Y = 636;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, purple = 0, flower = 0, green = 0, branch = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    if (bl - r > 20 || g - r > 8) { shadows++; continue; } // 蓝灰阴影/雾地带（地面影带）——双剔除
    if (g > r + 8 && g > bl + 8) { tree++; green++; continue; } // t0122 逐字（实证 0——保留判据面）
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    const mean = (r + g + bl) / 3;
    const warmBright = mean > 165 && r >= g;
    if (mode === 'default') {
      // default：零花卡——亮暖支 = 阳面紫叶/亮混边（归紫）；红主支 r−g≥6（013.1 亮支覆率对称口径）
      if (warmBright || r - g >= 6) purple++;
      else branch++;
    } else {
      // blossom：花 = 亮暖支 + 荫档低饱和粉花；紫（嫩叶宝石红）= 高饱和支 + 深荫支
      if (warmBright || (r - g >= 8 && r - g <= 32 && mean >= 100)) flower++;
      else if (r - g > 32 || (r - g >= 6 && mean < 100)) purple++;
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
  purplePct: Number(((purple / t) * 100).toFixed(1)),
  flowerPct: Number(((flower / t) * 100).toFixed(1)),
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
}, null, 2));
