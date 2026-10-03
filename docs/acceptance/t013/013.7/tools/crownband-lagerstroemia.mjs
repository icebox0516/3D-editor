// T013.7 紫薇双卡冠带量化（本地 node，零依赖——013.6 crownband-micromalus.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/冠带窗分卡逐字〕+ **紫红系双轴判据扩展**〔本任务
// 关键差异——Step 1 裁定 4 + 任务书 M25 口径：blossom 卡 = **紫红系双轴口径** =
// 主轴（|r−g| ≤ 18 低正红绿差 × bl−r ≥ +6 蓝优势 × mean > 100）∪ 深蕾支兜底
// （同双轴低亮端 mean ≥ 40——蕾 mauve #b5a3cf (181,163,207) 端近色域包含：暗面/荫
// 档蕾像素主轴 mean 阈不过的兜底；**族内首个蓝通道主导花色判据——蓝优势轴防绿蓝天
// 误剔〔013.4 双轴纪律 + 013.5 成对纪律合流〕**；**带与口径成对标定纪律**——
// LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND [0.60, 0.80] 起步带〔profile 单源——人口
// 0.55 花外缘层 + 成叶透现的结构性预期：低于 micromalus 粉系 [0.70,0.90] 一档；Step 4
// 重标路径同 013.6——实测越带报回数值与像素构成，不自行调带〕〕；
// 花色域按 lagerstroemiaShapeProfile 色锚提取（LAGERSTROEMIA_PRESET_COLOR_ANCHORS
// ——profile 单源）：petalEdge 开瓣缘浅 #e1deeb (225,222,235)〔R−G=3, B−R=+10〕/
// petalCore 开瓣心深 #c8bedc (200,190,220)〔R−G=10, B−R=+20——心深缘浅内端〕/ bud
// 蕾深 mauve #b5a3cf (181,163,207)〔R−G=18, B−R=+26——双轴上界端〕/ leaf 成叶中绿
// #55924d (85,146,77)〔g−r=61，B−R=−8 蓝轴负〕/ bark 皮基 #908d86 (144,141,134)
// 〔R−G=3, B−R=−10〕/ crownBlossom 远距混相 #cbbfd4 (203,191,212)〔R−G=12,
// B−R=+9〕——花色全族 |R−G|≤18 × B−R≥+6 双轴内，叶/皮全族双轴外（结构性互斥）。
// 口径（Spec 消费摘要 + Step 1 裁定 4 起步带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；**blossom 模式天混支护栏**（bl−r>24 且
//     |r−g|>18 剔除——纯天/天混像素远离紫端低 |R−G| 轴：族内首例花色即蓝向，013.6
//     「蓝移支计花」不适用〔粉花蓝移 = 阴面花，紫花蓝移 = 天〕——蓝优势判据自防天
//     混 + 护栏双保险）；default 模式 = bl−r>20 仅蓝支剔除（绿冠叶 g−r 合法主导
//     ——persica/mume/spectabilis/micromalus 修正同位）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 2.8 投影屏行 + 2px 余量；px/m
//     标定 = 013.4 mume 同机位实测 45.73〔M25 距离同 25m 同视口〕）：**双卡同窗 ≤ 582**
//     （冠卡基 1.957m〔default 卡组 Y 域实测——双卡骨架共享、blossom 2.013 同窗取大〕
//     → 540 + (2.8−1.957)×45.73 ≈ 578.5 + 2 → 582 上取整）——「花覆盖/绿覆盖」=
//     冠带语义，干柱不入带分母；窗界 ±5px 敏感性 <1pp（mume/013.6 同位实测记档先例）；
//   · blossom 主对账 = flowerPct ∈ [0.60, 0.80]（起步带——**实测越带报回不自行调带**）；
//     flower = 紫红系双轴全支（主轴 ∪ 深蕾支——互斥计数取首中支），green = 成叶中绿
//     读数位〔0.40 配比的信息读数——非硬带〕，branch = 枝干透现 + 深荫/边混不可分类
//     保守位〔灰褐皮基 R−G=3 双轴负 → 归 branch〕；
//   · default 主读数 = greenPct（满冠绿叶主导读向——spectabilis 96.0 / micromalus
//     97.5 同类信息读数，无硬带）；**记档：皮基 #908d86（B−R=−10）双轴负不入花支
//     ——第 4 语言冷灰域与紫端花色在蓝轴上结构性分离（vs 013.6 粉系皮基走亮支边缘）**；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（blossom 模式，紫红系双轴——本工具新面）：先绿亮支（g>r+8 && g>bl+8——成叶
//     中绿；天混像素 bl≥g 不进绿）→ **flower = 主轴（|r−g|≤18 && bl−r≥+6 &&
//     mean>100）∪ 深蕾支（|r−g|≤18 && bl−r≥+6 && mean≥40——mauve 端近色域低亮
//     兜底）** → 其余 = branch。
// 判据（default 模式）：green = 亮支（g>r+8 && g>bl+8——成叶中绿满冠）；flower 判据
//       沿 blossom 逐字保留（信息读数 ≈0——绿叶相无花）；其余 = branch。
// 用法：node crownband-lagerstroemia.mjs <empty.png> <mounted.png> <default|blossom>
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

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：冠卡基 1.957m @ 视心 2.8 → 540+0.843×45.73 ≈ 578.5+2 ≈ 582 上取整——default/blossom 同窗取大者）
const CROWN_BAND_MAX_Y = 582;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, flower = 0, green = 0, branch = 0;
// 紫红系双轴分解计数（报回像素构成分析用——Step 4 主代理裁定输入）
let flowerMain = 0, flowerBudDeep = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    const rg = Math.abs(r - g);
    // 分母护栏分卡：blossom 天混支护栏（蓝优势强且远离紫端低 |R−G| 轴的纯天/天混像素——
    // 族内首例蓝向花色：013.6 蓝移支计花不适用，紫端判据自防天混 + 护栏双保险）；
    // default 仅蓝支（绿冠 g−r 合法主导）
    if (mode === 'default' && bl - r > 20) { shadows++; continue; }
    if (mode === 'blossom' && bl - r > 24 && rg > 18) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字双轴——成叶中绿/天混 bl≥g 不进绿）
    // 紫红系双轴（Step 1 裁定 4——花色全族 |R−G|≤18 × B−R≥+6 双轴内，叶/皮全族双轴外）：
    // 主轴（mean>100）∪ 深蕾支兜底（mean≥40 低亮端——蕾 mauve #b5a3cf 端近色域包含；互斥计数取首中支）
    const dualAxis = rg <= 18 && bl - r >= 6;
    if (dualAxis && mean > 100) { flower++; flowerMain++; continue; }
    if (dualAxis && mean >= 40) { flower++; flowerBudDeep++; continue; }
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
  flowerBranches: { mainPct: Number(((flowerMain / t) * 100).toFixed(1)), budDeepPct: Number(((flowerBudDeep / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  band: [0.6, 0.8],
}, null, 2));
