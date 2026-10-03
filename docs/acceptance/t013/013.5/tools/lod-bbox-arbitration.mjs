// T013.5 Step 4 仲裁探针：levels.png 三档（high 左/mid 中/low 右）树体 bbox 与材料
// 像素对比——判读「低档体量膨大」孤证 vs 3c 预验「轮廓体量连续」冲突的像素终判
// （spine：结论冲突以像素为准；PNG 解码与差分掩膜与 crownband-spectabilis.mjs 同构）。
// 用法：node lod-bbox-arbitration.mjs <empty.png> <levels.png>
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
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0;
      const b = prev[i];
      const c = i >= bpp ? prev[i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    prev.set(cur);
  }
  return { width, height, px: out };
}

const [, , emptyPath, levelsPath] = process.argv;
const A = decodePng(readFileSync(emptyPath));
const B = decodePng(readFileSync(levelsPath));
const { width: W, height: H } = A;

// 差分掩膜（d ≥ 10 与族工具同构）→ 按 x 列投影分组三棵树
const colHits = new Array(W).fill(0);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 3;
    const d = Math.abs(A.px[i] - B.px[i]) + Math.abs(A.px[i + 1] - B.px[i + 1]) + Math.abs(A.px[i + 2] - B.px[i + 2]);
    if (d >= 10) colHits[x]++;
  }
}
// 列投影分段（连续非零段 = 一棵树；容 12px 间隙）
const groups = [];
let start = -1, gap = 0;
for (let x = 0; x <= W; x++) {
  const on = x < W && colHits[x] > 3;
  if (on && start < 0) start = x;
  if (!on && start >= 0) {
    gap++;
    if (gap > 12) { groups.push([start, x - gap]); start = -1; gap = 0; }
  } else if (on) gap = 0;
}
if (start >= 0) groups.push([start, W - 1]);

const names = ['high(左)', 'mid(中)', 'low(右)'];
const result = [];
groups.forEach(([x0, x1], idx) => {
  let minY = H, maxY = -1, count = 0;
  for (let y = 0; y < H; y++) {
    for (let x = x0; x <= x1; x++) {
      const i = (y * W + x) * 3;
      const d = Math.abs(A.px[i] - B.px[i]) + Math.abs(A.px[i + 1] - B.px[i + 1]) + Math.abs(A.px[i + 2] - B.px[i + 2]);
      if (d >= 10) { count++; if (y < minY) minY = y; if (y > maxY) maxY = y; }
    }
  }
  result.push({ name: names[idx] ?? `group${idx}`, xRange: [x0, x1], wPx: x1 - x0 + 1, hPx: maxY - minY + 1, minY, maxY, materialPx: count });
});

const base = result[0];
result.forEach((r) => {
  r.wRatioVsHigh = +(r.wPx / base.wPx).toFixed(3);
  r.hRatioVsHigh = +(r.hPx / base.hPx).toFixed(3);
  r.matRatioVsHigh = +(r.materialPx / base.materialPx).toFixed(3);
});
console.log(JSON.stringify(result, null, 2));
