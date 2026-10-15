// T014.10 亮团簇扫描（one-off 取证仲裁）：全帧扫描「亮且低饱」像素（可调窗），
// 连通域聚类（4 邻接）——输出前 N 大簇的 bbox / 面积 / 均值色。用途：定位朵级
// 白花在屏幕上的真实像素团（不依赖差分——直接找花）。
// 用法：node arb-bright-clusters.mjs <in.png> [meanMin=170] [spreadMax=80] [minPx=30] [topN=15]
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
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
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

const [inFile, meanMinArg = '170', spreadMaxArg = '80', minPxArg = '30', topNArg = '15'] = process.argv.slice(2);
const MEAN_MIN = Number(meanMinArg), SPREAD_MAX = Number(spreadMaxArg), MIN_PX = Number(minPxArg), TOP_N = Number(topNArg);
const img = decodePng(readFileSync(inFile));
const { width, height, data } = img;

const mask = new Uint8Array(width * height);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 3;
    const r = data[i], g = data[i + 1], bl = data[i + 2];
    const mean = (r + g + bl) / 3;
    const spread = Math.max(r, g, bl) - Math.min(r, g, bl);
    if (mean >= MEAN_MIN && spread <= SPREAD_MAX) mask[y * width + x] = 1;
  }
}
// 连通域（4 邻接，迭代栈）
const seen = new Uint8Array(width * height);
const clusters = [];
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const idx = y * width + x;
    if (!mask[idx] || seen[idx]) continue;
    const stack = [idx];
    seen[idx] = 1;
    let n = 0, sx = 0, sy = 0, sr = 0, sg = 0, sb = 0;
    let minX = x, maxX = x, minY = y, maxY = y;
    while (stack.length) {
      const p = stack.pop();
      const px = p % width, py = (p - px) / width;
      n++; sx += px; sy += py;
      const pi = p * 3;
      sr += data[pi]; sg += data[pi + 1]; sb += data[pi + 2];
      if (px < minX) minX = px; if (px > maxX) maxX = px;
      if (py < minY) minY = py; if (py > maxY) maxY = py;
      if (px > 0 && mask[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack.push(p - 1); }
      if (px < width - 1 && mask[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack.push(p + 1); }
      if (py > 0 && mask[p - width] && !seen[p - width]) { seen[p - width] = 1; stack.push(p - width); }
      if (py < height - 1 && mask[p + width] && !seen[p + width]) { seen[p + width] = 1; stack.push(p + width); }
    }
    if (n >= MIN_PX) clusters.push({ n, cx: Math.round(sx / n), cy: Math.round(sy / n), bbox: [minX, minY, maxX, maxY], rgb: [Number((sr / n).toFixed(0)), Number((sg / n).toFixed(0)), Number((sb / n).toFixed(0))] });
  }
}
clusters.sort((a, b) => b.n - a.n);
console.log(JSON.stringify({
  frame: `${width}x${height}`,
  window: { meanMin: MEAN_MIN, spreadMax: SPREAD_MAX, minPx: MIN_PX },
  totalClusters: clusters.length,
  top: clusters.slice(0, TOP_N),
}, null, 1));
