// T014.1 冬青卫矛绿覆盖量化（本地 node，零依赖——013.8 crownband-osmanthus.mjs 结构件
// 直接派生〔PNG 解码/差分掩膜/绿支判据逐字〕+ green-mean-probe.mjs 绿支均值信息位合流；
// **无冠带窗**：冬青卫矛全冠贴地密生〔minY ≡ 0 + 近地面密生地板——无乔木清干段〕，
// 干柱区经差分掩膜天然排除背景后以 branch 保守位计——全帧差分即冠带语义）。
// 判据（default/clipped/canopy 三模式同式）：rawDiff = 差分掩膜像素（d ≥ 10）；
//   蓝支护栏 bl−r>20 剔除（013.8 default 模式逐字——绿冠 g−r 合法主导）；green = 亮绿支
//   （g>r+8 && g>bl+8——常绿深绿满丛主导读向）；其余 = branch（枝干透现 + 深荫/边混
//   不可分类保守位）。信息位：绿支均值 RGB / g−r / luma（green-mean-probe 同式——
//   vs 叶锚 #356844 (53,104,68)〔g−r=51〕的方向一致性判读输入）+ selfBoxPct（差分
//   包围盒实体度——圆丛 vs 几何球剪影密度读向辅助）。
// 量化值 = Step 4 主代理判读输入——**越带报回不自行调带**（本工具无硬带：灌木族首
// 例无族级覆盖带先例，起步带不预设，数值落 README 供族级口径候选定档）。
// 用法：node coverage-euonymus.mjs <empty.png> <mounted.png> <label> > <out.json>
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

const [emptyFile, mountedFile, label = 'default'] = process.argv.slice(2);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
if (a.width !== b.width || a.height !== b.height) throw new Error('frame size mismatch');

let minX = a.width, minY = a.height, maxX = 0, maxY = 0;
let tree = 0, shadows = 0, green = 0, branch = 0;
let sr = 0, sg = 0, sb = 0, luma = 0;
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    // 蓝支护栏（013.8 default 模式逐字——绿冠 g−r 合法主导，仅蓝优势剔除）
    if (bl - r > 20) { shadows++; continue; }
    tree++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (g > r + 8 && g > bl + 8) {
      green++;
      sr += r; sg += g; sb += bl; luma += 0.299 * r + 0.587 * g + 0.114 * bl;
      continue;
    }
    branch++;
  }
}
const t = Math.max(1, tree);
const box = Math.max(0, maxX - minX + 1) * Math.max(0, maxY - minY + 1);
console.log(JSON.stringify({
  frame: `${a.width}x${a.height}`,
  label,
  diffMask: { materialPixels: tree, shadowBgExcluded: shadows, bbox: box > 0 ? { minX, minY, maxX, maxY } : null, selfBoxPct: box > 0 ? Number(((tree / box) * 100).toFixed(1)) : 0 },
  greenPct: Number(((green / t) * 100).toFixed(1)),
  branchPct: Number(((branch / t) * 100).toFixed(1)),
  greenMean: green > 0 ? {
    rgb: [Number((sr / green).toFixed(1)), Number((sg / green).toFixed(1)), Number((sb / green).toFixed(1))],
    gMinusR: Number((sg / green - sr / green).toFixed(1)),
    luma: Number((luma / green).toFixed(1)),
  } : null,
  leafAnchor: { hex: '#356844', rgb: [53, 104, 68], gMinusR: 51 }, // EUONYMUS_PRESET_COLOR_ANCHORS.leaf（3c 合并对账裁定值——方向一致性判读输入）
}, null, 2));
