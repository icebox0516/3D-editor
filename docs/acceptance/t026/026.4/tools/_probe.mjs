// T026.3 本地像素探针（无依赖：Node zlib 解码 PNG → 降采样 ASCII 色块图 + 定点采样）。
// 用途：无头子代理无直接视觉通道时的「以像素为准」判读辅助——降采样混淆伪影纪律
//（014.13 A8）：ASCII 图仅定位，结论前必须回到原尺寸定点采样复核。
// 用法：node _probe.mjs <file.png> [--ascii] [--sample x,y[,x,y...]] [--region x0,y0,x1,y1]
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  if (buf.readUInt32BE(0) !== 0x89504e47) throw new Error('not png');
  let pos = 8, width = 0, height = 0, bitDepth = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9];
      if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) throw new Error(`unsupported png: depth=${bitDepth} color=${colorType}`);
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const f = raw[y * (stride + 1)];
    const rowStart = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) {
      const i = rowStart + x;
      // 预测子必须取「重建后」的前像素/上像素/左上像素（out），非滤波原始字节（raw）
      const a = x >= bpp ? out[y * stride + x - bpp] : 0;
      const b = y > 0 ? out[(y - 1) * stride + x] : 0;
      const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0;
      let v = raw[i];
      if (f === 1) v = (v + a) & 0xff;
      else if (f === 2) v = (v + b) & 0xff;
      else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff;
      }
      out[y * stride + x] = v;
    }
  }
  return { width, height, bpp, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

// 色板：字符 → 判读类（天/地/白/黑/灰/银/红/蓝/绿/黄/米/暗红/青绿…）
const PALETTE = [
  ['S', (r, g, b) => b > 150 && b > r + 20 && b > g + 5],            // 天蓝
  ['C', (r, g, b) => g > 100 && g > r + 15 && g > b + 25],           // 绿（树/绿卡）
  ['c', (r, g, b) => g > 90 && g > b + 10 && Math.abs(g - r) < 40 && b > 60 && g > r], // 青绿倾向
  ['Y', (r, g, b) => r > 150 && g > 120 && b < 110 && r > b + 60 && g > b + 30],       // 黄
  ['R', (r, g, b) => r > 100 && r > g + 45 && r > b + 45],           // 红
  ['r', (r, g, b) => r > 80 && r > g + 25 && r > b + 25],            // 暗红（尾灯）
  ['B', (r, g, b) => b > 90 && b > r + 30 && b > g + 20],            // 蓝
  ['W', (r, g, b) => r > 195 && g > 195 && b > 195],                 // 白
  ['w', (r, g, b) => r > 160 && g > 160 && b > 160],                 // 亮灰白
  ['K', (r, g, b) => r < 55 && g < 55 && b < 55],                    // 黑
  ['k', (r, g, b) => r < 105 && g < 105 && b < 105],                 // 暗灰
  ['g', (r, g, b) => Math.abs(r - g) < 26 && Math.abs(g - b) < 26 && r >= 105 && r <= 170], // 中灰
  ['M', (r, g, b) => r > 140 && g > 115 && b < 130 && r > b + 30 && g > b + 10 && r > g + 12], // 米/肤
  ['m', (r, g, b) => r > 120 && g > 95 && b < 125 && Math.abs(r - g) < 45],           // 米暗
  ['G', () => true],                                                  // 地面/其余（底色兜底）
];
const classify = (r, g, b) => { for (const [ch, ok] of PALETTE) if (ok(r, g, b)) return ch; return 'G'; };

const file = process.argv[2];
const img = decodePng(readFileSync(file));
const args = process.argv.slice(3);
const cropIdx = args.indexOf('--crop');
const crop = cropIdx >= 0 ? args[cropIdx + 1].split(',').map(Number) : [0, 0, img.width - 1, img.height - 1];
const asciiW = args.includes('--ascii') ? parseInt(args[args.indexOf('--w') + 1] || '150', 10) : 150;
if (args.includes('--ascii')) {
  const block = Math.max(1, Math.floor((crop[2] - crop[0] + 1) / asciiW));
  const w = Math.floor((crop[2] - crop[0] + 1) / block), h = Math.floor((crop[3] - crop[1] + 1) / block);
  const lines = [];
  for (let by = 0; by < h; by++) {
    let line = '';
    for (let bx = 0; bx < w; bx++) {
      const counts = {};
      for (let y = 0; y < block; y++) for (let x = 0; x < block; x++) {
        const px0 = crop[0] + bx * block + x, py0 = crop[1] + by * block + y;
        if (px0 > crop[2] || py0 > crop[3]) continue;
        const [r, g, b] = img.get(px0, py0);
        const ch = classify(r, g, b);
        counts[ch] = (counts[ch] || 0) + 1;
      }
      line += Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '.';
    }
    lines.push(String(crop[1] + by * block).padStart(4) + ' ' + line);
  }
  console.log(`file=${file} crop=[${crop}] ${img.width}x${img.height} block=${block} (1字符=${block}px)`);
  console.log(lines.join('\n'));
}
const sIdx = args.indexOf('--sample');
if (sIdx >= 0) {
  const pts = args[sIdx + 1].split(';').map((s) => s.split(',').map(Number));
  for (const [x, y] of pts) {
    const [r, g, b] = img.get(x, y);
    console.log(`sample (${x},${y}) = rgb(${r},${g},${b}) hex=${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')} cls=${classify(r, g, b)}`);
  }
}
const rIdx = args.indexOf('--region');
if (rIdx >= 0) {
  const [x0, y0, x1, y1] = args[rIdx + 1].split(',').map(Number);
  const counts = {};
  let n = 0, sr = 0, sg = 0, sb = 0;
  for (let y = y0; y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) {
    const [r, g, b] = img.get(x, y);
    sr += r; sg += g; sb += b; n++;
    const ch = classify(r, g, b);
    counts[ch] = (counts[ch] || 0) + 1;
  }
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([ch, c]) => `${ch}:${((c / n) * 100).toFixed(1)}%`).join(' ');
  console.log(`region [${x0},${y0}-${x1},${y1}] avg=rgb(${Math.round(sr / n)},${Math.round(sg / n)},${Math.round(sb / n)}) ${top}`);
}
// --scan x0,y0,x1,y1：矩形全扫暖色像素（S-1 复证口径）——两档判读：
//   strict = 原疑点口径（r-g>=6 && r>95）；beige = 米色向（r-b>=-15 && r>110 && g>b && r>=g-2）
const scIdx = args.indexOf('--scan');
if (scIdx >= 0) {
  const [x0, y0, x1, y1] = args[scIdx + 1].split(',').map(Number);
  let n = 0, strict = 0, beige = 0;
  const strictPx = [], beigePx = [];
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const [r, g, b] = img.get(x, y);
    n++;
    if (r - g >= 6 && r > 95) { strict++; if (strictPx.length < 16) strictPx.push(`(${x},${y})rgb(${r},${g},${b})`); }
    if (r - b >= -15 && r > 110 && g > b && r >= g - 2) { beige++; if (beigePx.length < 16) beigePx.push(`(${x},${y})rgb(${r},${g},${b})`); }
  }
  console.log(`scan [${x0},${y0}-${x1},${y1}] px=${n} strict=${strict} beige=${beige}`);
  if (strictPx.length) console.log('strict: ' + strictPx.join(' | '));
  if (beigePx.length) console.log('beige: ' + beigePx.join(' | '));
}
// --diff base.png：像素差分 → 前景掩码（|Δ|>thr 任通道）→ bbox + 行/列占用 + 掩码内色彩聚类
const dIdx = args.indexOf('--diff');
if (dIdx >= 0) {
  const base = decodePng(readFileSync(args[dIdx + 1]));
  const tIdx = args.indexOf('--thr');
  const thr = tIdx >= 0 ? parseInt(args[tIdx + 1], 10) : 18;
  let minX = 1e9, maxX = -1, minY = 1e9, maxY = -1, fg = 0;
  const rowOcc = new Array(img.height).fill(0), colOcc = new Array(img.width).fill(0);
  const clusters = new Map();
  const cx0 = crop[0], cy0 = crop[1], cx1 = crop[2], cy1 = crop[3];
  for (let y = cy0; y <= cy1; y++) for (let x = cx0; x <= cx1; x++) {
    const [r1, g1, b1] = img.get(x, y);
    const [r2, g2, b2] = base.get(x, y);
    if (Math.abs(r1 - r2) > thr || Math.abs(g1 - g2) > thr || Math.abs(b1 - b2) > thr) {
      fg++; rowOcc[y]++; colOcc[x]++;
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      const key = `${r1 >> 5},${g1 >> 5},${b1 >> 5}`; // 32 级粗簇
      const c = clusters.get(key) || { n: 0, r: 0, g: 0, b: 0 };
      c.n++; c.r += r1; c.g += g1; c.b += b1;
      clusters.set(key, c);
    }
  }
  if (fg === 0) { console.log('diff: no foreground'); } else {
    const W = maxX - minX + 1, H = maxY - minY + 1;
    // 稳定边界：占用 >=3px 的行/列
    const rows = [], cols = [];
    for (let y = minY; y <= maxY; y++) if (rowOcc[y] >= 3) rows.push(y);
    for (let x = minX; x <= maxX; x++) if (colOcc[x] >= 3) cols.push(x);
    const top = [...clusters.values()].sort((a, b) => b.n - a.n).slice(0, 10)
      .map((c) => `rgb(${Math.round(c.r / c.n)},${Math.round(c.g / c.n)},${Math.round(c.b / c.n)}) ${(c.n / fg * 100).toFixed(1)}%`);
    console.log(`diff bbox=(${minX},${minY})-(${maxX},${maxY}) ${W}x${H}px aspect=${(W / H).toFixed(2)} fg=${fg}`);
    console.log(`stable rows ${rows[0]}-${rows[rows.length - 1]} (${rows[rows.length - 1] - rows[0] + 1}px), stable cols ${cols[0]}-${cols[cols.length - 1]} (${cols[cols.length - 1] - cols[0] + 1}px)`);
    console.log('fg colors: ' + top.join(' | '));
  }
}
