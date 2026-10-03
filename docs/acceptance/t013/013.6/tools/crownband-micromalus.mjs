// T013.6 西府海棠双卡冠带量化（本地 node，零依赖——013.5 crownband-spectabilis.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/冠带窗分卡逐字〕+ **粉系判据扩展**〔本任务关键差异
// ——Step 1 裁定 3：blossom 卡 = **复合花支口径** = crownband-white 亮支 ∪ 蓝移支 ∪
// **粉支（r−g≥15 && mean>100）**——开粉三端 RGB 全过亮支阈〔flower (238,205,218) /
// bud (230,160,185) / petalCore (250,248,246) 类〕+ 暗蕾/荫面粉支兜底；**带与口径成对
// 标定纪律**——MICROMALUS_M25_FLOWER_COVERAGE_BAND [0.70, 0.90]（Step 4 裁定重标终值——3c 实测 74.1 近缘越带结构性重标；013.5 越带
// 重标先例直接承接——3c 实测越带不自行调带，报回数值与像素构成，Step 4 主代理裁定〕〕；
// 花色域按 micromalusMaterials 色锚提取（MICROMALUS_PRESET_COLOR_ANCHORS——profile 单源）：
// flower #eecdda 开瓣瓣缘粉（r−g=33——谱系链第七点，均 220）/ bud #e6a0b9 蕾 carmine
// （r−g=70，均 192）/ petalCore #faf8f6 瓣心近白（r−g≈2，均 248——族内首个瓣内径向
// 双色内端）/ leaf #6aa14d 嫩绿（g−r=55，均 115——spectabilis 工程沿用同值）/ bark
// #8d8a85 灰褐（r−g=+3，均 137）/ crownBlossom #e1d2d2 远距混相偏粉端（r−g=15，均
// 215——R∈[15,33] 混相端点，粉支下界对齐）。
// 口径（Spec 消费摘要 §花量级 + Step 1 裁定 3 起步带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；blossom 模式暗蓝支护栏（bl−r>24 && mean≤100
//     剔除——crownband-white 逐字；无单轴绿剔〔013.4 族级注意项〕——粉系小卡 × 绿蓝天
//     亚像素混色保护）；default 模式 = bl−r>20 仅蓝支剔除（绿冠叶 g−r 合法主导——
//     persica/mume/spectabilis 修正同位）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 2.6 投影屏行 + 2px 余量；px/m
//     标定 = 013.4 mume 同机位实测 45.73〔M25 距离同 25m 同视口〕）：**双卡同窗 ≤ 600**
//     （冠基 1.337m〔default/blossom 卡组 Y 域实测同基——双卡骨架共享〕→
//     540 + (2.6−1.337)×45.73 ≈ 597.8 + 2）——「花覆盖/绿覆盖」= 冠带语义，干柱不入
//     带分母；窗界 ±5px 敏感性 <1pp（mume 同位实测 0.5–0.6pp 记档先例）；
//   · blossom 主对账 = flowerPct ∈ [0.70, 0.90]（Step 4 裁定重标终值——人口 0.62 花簇
//     卡起步、花量密集双源上修读向；**实测越带报回不自行调带**）；flower = 花读向全支
//     （亮支 ∪ 蓝移支 ∪ 粉支——复合花支口径），green = 幼叶嫩绿读数位〔0.33 配比的
//     信息读数——非硬带〕，branch = 枝干透现 + 深荫/边混不可分类保守位〔灰褐皮基
//     r−g=+3 非绿双轴非粉非亮白 → 归 branch〕；
//   · default 主读数 = greenPct（满冠绿叶主导读向——spectabilis 96.0 同类信息读数，
//     无硬带）；**记档：灰褐皮基 #8d8a85（r−g=+3，g<bl×、g−bl=5）落荫档绿支
//     （g>r && g>bl && mean≥40）边缘外——g>bl 不恒成立，皮面主要归 branch（spectabilis
//     同判——第 19 带内去绿偏变体）**；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（blossom 模式，复合花支——本工具新面）：先绿双轴（g>r+8 && g>bl+8——幼叶嫩绿；
//     天混像素 bl≥g 不进绿）→ **flower = 亮支（r>165 && g>150 && bl>150）∪ 蓝移支
//     （bl−r>24 && mean>100——阴面花蓝移 + 花缘天混亮族，013.1 逐字）∪ 粉支
//     （r−g≥15 && mean>100——暗蕾 carmine/荫面粉兜底；r−g 下界 = crownBlossom 远距混相
//     端 15 对齐）** → 其余 = branch。
// 判据（default 模式）：green = 亮支（g>r+8 && g>bl+8）∪ 荫档绿支（g>r && g>bl &&
//       mean≥40——persica/mume/spectabilis 逐字）；flower 判据沿 blossom 逐字保留
//       （信息读数 ≈0——绿叶相无花）；其余 = branch。
// 用法：node crownband-micromalus.mjs <empty.png> <mounted.png> <default|blossom>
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

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：双卡同基 1.337m → ≈597.8 取 600——default/blossom 同窗）
const CROWN_BAND_MAX_Y = 600;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, flower = 0, green = 0, branch = 0;
// 复合花支分解计数（报回像素构成分析用——Step 4 主代理裁定输入）
let flowerBright = 0, flowerBlueShift = 0, flowerPink = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏分卡：blossom 暗蓝支护栏（crownband-white 逐字）；default 仅蓝支（绿冠 g−r 合法主导）
    if (mode === 'default' && bl - r > 20) { shadows++; continue; }
    if (mode === 'blossom' && bl - r > 24 && mean <= 100) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字双轴——幼叶嫩绿/成叶）
    // 复合花支（Step 1 裁定 3——粉系判据扩展）：亮支 ∪ 蓝移支 ∪ 粉支（互斥计数取首中支）
    const bright = r > 165 && g > 150 && bl > 150;
    const blueShift = bl - r > 24 && mean > 100;
    const pink = r - g >= 15 && mean > 100;
    if (bright) { flower++; flowerBright++; continue; }
    if (blueShift) { flower++; flowerBlueShift++; continue; }
    if (pink) { flower++; flowerPink++; continue; }
    branch++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  mode,
  crownBand: { maxYInclusive: CROWN_BAND_MAX_Y, materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  flowerPct: Number(((flower / t) * 100).toFixed(1)),
  flowerBranches: { brightPct: Number(((flowerBright / t) * 100).toFixed(1)), blueShiftPct: Number(((flowerBlueShift / t) * 100).toFixed(1)), pinkPct: Number(((flowerPink / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  band: [0.7, 0.9],
}, null, 2));
