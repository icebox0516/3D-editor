// conifer 族级密度量化（本地 node，零依赖——t0124-crownband 手法族级泛化；判据常数逐字保持勿改）
// 输入：同机位空场帧 + 挂树帧（conifer-baseline-shot.mjs 的 empty.png + <species>-baseline.png 成对输出）
// 口径说明（基线 densitySpectrum 双口径——#19 树冠投影带升级的采集工具）：
//   · crownBandGreenPct = 冠带框内绿像素 / 框面积 ——「固定窗」历史口径（分母含干/影/空隙，体量敏感：
//     小树天然稀释 [juniperus 8m = 22.8% 先例]、大树反向 [bungeana 11.5m = 45.2%]）
//   · greenSelfBoxPct = 绿像素 / 绿像素自包围盒 ——「树冠投影带」近似口径（分母 = 树冠实际投影区域，
//     消体量稀释；正式对账口径由对账任务书先声明——T031 待裁决位 2）
//   · upperHalfGreenPct = 上半冠分层读数（果/梢位诊断）
// 绿判据沿 t0122-coverage 逐字同式（g > r+8 && g > b+8）；差分掩膜阈值 24（t0122 mask 法同型）
// 用法：node conifer-crownband.mjs <empty.png> <mounted.png>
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

// ① 差分掩膜 → 树剪影 bbox（含影——固定窗分母的已知稀释源，见上口径说明）
let minX = a.width, minY = a.height, maxX = 0, maxY = 0, changed = 0;
for (let y = 0; y < a.height; y++) {
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d > 24) {
      changed++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
}

// ② 冠带框内绿像素 + 绿像素自包围盒（双分母）
let gMinX = a.width, gMinY = a.height, gMaxX = 0, gMaxY = 0, green = 0, bandGreen = 0;
for (let y = minY; y <= maxY; y++) {
  for (let x = minX; x <= maxX; x++) {
    const i = (y * a.width + x) * 3, r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    if (g > r + 8 && g > bl + 8) {
      green++; bandGreen++;
      if (x < gMinX) gMinX = x; if (x > gMaxX) gMaxX = x;
      if (y < gMinY) gMinY = y; if (y > gMaxY) gMaxY = y;
    }
  }
}
const band = Math.max(1, (maxX - minX + 1) * (maxY - minY + 1));
const greenBox = (gMaxX >= gMinX && gMaxY >= gMinY) ? (gMaxX - gMinX + 1) * (gMaxY - gMinY + 1) : 1;

// ③ 上半冠分层
const mid = (minY + maxY) / 2;
let upperGreen = 0, upperBand = 0;
for (let y = minY; y <= maxY; y++) {
  for (let x = minX; x <= maxX; x++) {
    const i = (y * a.width + x) * 3, r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    upperBand++;
    if (y < mid && g > r + 8 && g > bl + 8) upperGreen++;
  }
}

console.log(JSON.stringify({
  files: [emptyFile.split(/[\\/]/).pop(), mountedFile.split(/[\\/]/).pop()],
  treeMaskPx: changed,
  treeBbox: [minX, minY, maxX, maxY],
  bandPct: [+(100 * (maxX - minX + 1) / a.width).toFixed(1), +(100 * (maxY - minY + 1) / a.height).toFixed(1)],
  crownBandGreenPct: +(100 * bandGreen / band).toFixed(1),       // 固定窗口径（历史谱系可比）
  greenPx: green,
  greenSelfBoxPct: +(100 * green / greenBox).toFixed(1),         // 树冠投影带近似口径（#19 采集位）
  upperHalfGreenPct: +(100 * upperGreen / upperBand).toFixed(1),
}));
