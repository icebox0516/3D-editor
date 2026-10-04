// T013.8 桂花双卡冠带量化（本地 node，零依赖——013.7 crownband-lagerstroemia.mjs
// 结构件直接派生〔PNG 解码/差分掩膜/冠带窗分卡逐字〕+ **淡黄系双轴亮支判据扩展**
// 〔本任务关键差异——Step 1 裁定 4 + 任务书 M25 口径：blossom 卡 = **淡黄系双轴亮支
// 口径** = 主轴（r≥g≥b 黄序 × r−g ≥ 3 非灰 × 亮支 mean>100）∪ 低亮支兜底（同双轴
// 低亮端 mean ≥ 40——荫档花簇像素主轴亮阈不过的兜底；**族内首个黄端花色判据——双轴
// 首轴 r≥g≥b 自防绿冠误剔〔绿冠 g>r 结构性落在轴外〕+ 次轴 G≥B 自防天空混入〔蓝天
// b>g 结构性落在轴外——013.4 双轴纪律 + 013.5 成对纪律合流，vs 白系/粉系单轴口径的
// 绿误剔位〕**；**带与口径成对标定纪律**——OSMANTHUS_M25_FLOWER_COVERAGE_BAND
// [0.30, 0.55] 起步带〔profile 单源——人口 0.45 小卡 + 成叶透现的结构性预期：低于
// cerasifera [0.40,0.60] 一档、低于 lagerstroemia 外缘层 [0.60,0.80] 两档；Step 4
// 重标路径同 013.6/013.7——实测越带报回数值与像素构成，不自行调带〕〕；
// 花色域按 osmanthusShapeProfile 色锚提取（OSMANTHUS_PRESET_COLOR_ANCHORS
// ——profile 单源）：flower 开花黄白端 #e6e1b4 (230,225,180)〔R−G=5, G−B=45 黄序
// 双轴内〕/ flowerGold 开花金黄端 #e1b464 (225,180,100)〔R−G=45, G−B=80——朵级
// hash 连续域深端〕/ leaf 常绿深绿 #38683a (56,104,58)〔g−r=48 绿序——双轴外
// （结构性互斥：绿冠基底的防误剔设计）〕/ bark 皮基 #8d8a85 (141,138,133)〔R−G=3
// 贴灰端 + G−B=5 微弱——**灰褐皮基贴双轴边界：R−G≥3 阈 + 亮支 mean>100 联合防灰
// 剔（灰褐三通道近等 r−g<3 结构性落在轴外；中亮灰皮 mean 过亮支但 R−G<3 不进），
// 干柱区主要经冠带窗分卡排除**〕/ crownLeaf 远距冠深绿 #496b4b (73,107,75)〔g−r=34
// 绿序双轴外〕/ crownBlossom 绿冠白点混相 #889975 (136,153,117)〔**g>r 绿序——远距
// 混相端整体落轴外：远冠混相 = 近景点层统计承载的判读分工记档（近景逐朵黄白端
// 双轴内 + 深绿冠轴外 = 点层可分辨前提）**〕。
// 口径（Spec 消费摘要 + Step 1 裁定 4 起步带）：
//   · rawDiff = 差分掩膜像素（d ≥ 10）；**blossom 模式天混支护栏**（bl−g>10 剔除
//     ——蓝天/天混像素 G≥B 轴自防 + 护栏双保险）；default 模式 = bl−r>20 仅蓝支剔除
//     （绿冠叶 g−r 合法主导——族先例修正同位）；
//   · **冠带窗分卡**（slot-0 冠基 M25/az35/el8/视心 3.4 投影屏行 + 2px 余量；px/m
//     标定 = 013.4 mume 同机位实测 45.73〔M25 距离同 25m 同视口〕）：**双卡同窗 ≤ 604**
//     （冠卡基 2.053m〔双卡 Y 域实测同值——双卡骨架共享 + 布置球共域〕→ 540 +
//     (3.4−2.053)×45.73 ≈ 601.6 + 2 → 604 上取整）——「花覆盖/绿覆盖」= 冠带语义，
//     干柱不入带分母；窗界 ±5px 敏感性 <1pp（mume/013.6/013.7 同位实测记档先例）；
//   · blossom 主对账 = flowerPct ∈ [0.30, 0.55]（起步带——**实测越带报回不自行调带**）；
//     flower = 淡黄系双轴亮支全支（主轴 ∪ 低亮支——互斥计数取首中支），green = 常绿
//     成叶深绿读数位〔0.50 配比的信息读数——非硬带〕，branch = 枝干透现 + 深荫/边混
//     不可分类保守位；
//   · default 主读数 = greenPct（常绿满冠深绿主导读向——lagerstroemia default 94.0
//     同类信息读数，无硬带；**常绿身份卡：秋冬亦绿冠——香花视觉代理的绿基底读向，
//     裁定 10 验收位②**）；
//   · treeSelfBoxPct = 冠带材料 / 冠带包围盒（次级读数：冠实体度/针孔率）。
// 判据（blossom 模式，淡黄系双轴亮支——本工具新面）：先绿亮支（g>r+8 && g>bl+8——
//     常绿成叶深绿；天混像素 bl≥g 不进绿）→ **flower = 主轴（r≥g && g≥bl && r−g≥3 &&
//     mean>100）∪ 低亮支（r≥g && g≥bl && r−g≥3 && mean≥40——荫档花簇低亮兜底）**
//     → 其余 = branch。
// 判据（default 模式）：green = 亮支（g>r+8 && g>bl+8——常绿成叶深绿满冠）；flower 判据
//       沿 blossom 逐字保留（信息读数 ≈0——常绿满冠相无花）；其余 = branch。
// 用法：node crownband-osmanthus.mjs <empty.png> <mounted.png> <default|blossom>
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

// 冠带窗分卡（slot-0 冠基 M25 投影屏行 + 2px：冠卡基 2.053m @ 视心 3.4 → 540+1.347×45.73 ≈ 601.6+2 ≈ 604 上取整——default/blossom 同窗同值〔双卡 Y 域恒等〕）
const CROWN_BAND_MAX_Y = 604;
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, flower = 0, green = 0, branch = 0;
// 淡黄系双轴分解计数（报回像素构成分析用——Step 4 主代理裁定输入）
let flowerMain = 0, flowerDim = 0;
for (let y = 0; y < Math.min(a.height, CROWN_BAND_MAX_Y + 1); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    // 分母护栏分卡：blossom 天混支护栏（蓝天 G≥B 轴自防 + bl−g>10 剔除双保险——
    // 黄序花色即暖向，013.7 蓝优势判据的镜像位）；default 仅蓝支（绿冠 g−r 合法主导）
    if (mode === 'default' && bl - r > 20) { shadows++; continue; }
    if (mode === 'blossom' && bl - g > 10) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) { green++; continue; } // 亮绿支（t0122 逐字双轴——常绿成叶深绿；天混 bl≥g 不进绿）
    // 淡黄系双轴亮支（Step 1 裁定 4——花色全族黄序 r≥g≥b × r−g≥3 非灰；叶绿序/皮贴灰/天蓝序全族双轴外）：
    // 主轴（mean>100 亮支）∪ 低亮支兜底（mean≥40 荫档花簇——互斥计数取首中支）
    const dualAxis = r >= g && g >= bl && r - g >= 3;
    if (dualAxis && mean > 100) { flower++; flowerMain++; continue; }
    if (dualAxis && mean >= 40) { flower++; flowerDim++; continue; }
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
  flowerBranches: { mainPct: Number(((flowerMain / t) * 100).toFixed(1)), dimPct: Number(((flowerDim / t) * 100).toFixed(1)) },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  band: [0.3, 0.55],
}, null, 2));
