// T013.1 观花白覆盖冠带量化（本地 node，零依赖——conifer-crownband.mjs 族先例手法
// 派生 + 观花白判据扩展〔库内首个观花资产：绿判据沿 t0122-coverage 逐字同式〕；
// PNG 解码/差分掩膜与族先例同构。3c 两轮修正记档：①空场帧必须与挂树帧同机位
// （先 mount→view→unmount 再拍空场——首版在 view 前拍空场，相机位移污染差分）；
// ②差分阈值 24→10 + 白判据加蓝移支（花白 vs 亮地平线天空 d 可低至 10-20；阴面花
// 偏蓝移 bl−r>24 与枝〔bl−r≈15-21〕可分——首轮 63.7% 漏计阴面花，修正后 87.9%）。
// 口径（Spec 消费摘要 §花量级读向的像素对应——三分账目同分母）：
//   · treeSilhouette = 差分掩膜像素（d ≥ 10——树体投影材料：花+叶+枝皮，天空透缝
//     不进任何分子分母）；
//   · flowerPct = 花像素 / treeSilhouette ——**主对账口径**（Spec「冠面 80–90% 花覆盖
//     / 绿叶 0–5% / 裸枝 10–15%」三分同分母读向 = 可见冠面材料的构成比；对账带 =
//     profile YEDOENSIS_M25_WHITE_COVERAGE_BAND [0.75, 0.90]）；
//   · greenPct / branchPct 同分母（枝 = 暗枝剪影 + 深荫不可分类像素）；
//   · treeSelfBoxPct = treeSilhouette / 树包围盒（次级读数：冠实体度/针孔率——冠缘
//     参差与簇间缝隙的观感指标，不进对账带，Step 4 判读位）。
// 判据：green = g>r+8 && g>bl+8（t0122 逐字）；flower = 亮支 r>165&&g>150&&bl>150
//       或 蓝移支 bl−r>24 && 均值>100（阴面花蓝移白 vs 枝 bl−r≤21 分离），均排除绿。
// 用法：node crownband-white.mjs <empty.png> <mounted.png>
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

const [emptyFile, mountedFile] = process.argv.slice(2);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

// 全帧差分三分账目（d ≥ 10 门控——树体投影材料；d<10 = 天空透缝/未变地面不进账）。
// 分析窗 y ≤ 1040：底边 UI 状态条（y≈1050-1080 全宽微差）不进账（3c 记档——首轮
// 全帧版被其污染包围盒 selfBoxPct 13.4% vs 窗口版 23.7%）。
let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, flower = 0, green = 0, branch = 0;
for (let y = 0; y < Math.min(a.height, 1040); y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    if (g > r + 8 && g > bl + 8) green++;
    else if ((r > 165 && g > 150 && bl > 150) || (bl - r > 24 && (r + g + bl) / 3 > 100)) flower++;
    else branch++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  treeSilhouette: { pixels: tree, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  flowerPct: Number(((flower / t) * 100).toFixed(1)),
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
}, null, 2));
