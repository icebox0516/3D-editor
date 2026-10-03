// T013.5 Step 4 近帧像素仲裁（本地 node，零依赖）——对 near-cluster-4m.png 的 AI 判读
// 疑点三项做像素级复核：①蕾深粉 #e7abc0 是否存在（密度峰定位 + 定量计数）②花簇结构
// （右侧可辨区 2× 裁剪）③幼叶卡形态（绿色密度峰 4× 裁剪——叶形 SDF vs 硬边矩形）。
// 用法：node near-arbitration.mjs（读写同目录 ../..，帧固定 near-cluster-4m.png）
import { readFileSync, writeFileSync } from 'node:fs';
import { inflateSync, deflateSync } from 'node:zlib';

// —— PNG 解码（crownband-spectabilis.mjs 同构）——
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
  return { width, height, rgb: out };
}

// —— PNG 编码（colorType 2，filter 0）——
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit, truecolor
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0;
    rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

// —— 像素分类域（crownband 判据同源）——
const px = (img, x, y) => {
  const i = (y * img.width + x) * 3;
  return [img.rgb[i], img.rgb[i + 1], img.rgb[i + 2]];
};
const isBudPink = ([r, g, b]) => r > 175 && r - g >= 30 && r - g <= 95 && g < r - 20 && b > g - 20 && b < r && (r + g + b) / 3 > 120;
const isGreen = ([r, g, b]) => g > r + 8 && g > b + 8;

const img = decodePng(readFileSync('docs/acceptance/t013/013.5/near-cluster-4m.png'));
const { width: W, height: H } = img;

// ①蕾深粉定量 + 密度峰（64px 网格）
const CELL = 64;
const budCells = new Map();
let budTotal = 0, greenTotal = 0;
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const c = px(img, x, y);
  if (isBudPink(c)) { budTotal++; const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0); budCells.set(k, (budCells.get(k) || 0) + 1); }
  if (isGreen(c)) greenTotal++;
}
const peaks = [...budCells.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2)
  .map(([k, n]) => ({ cx: ((k % 1000) + 0.5) * CELL, cy: (((k / 1000) | 0) + 0.5) * CELL, n }));

// ②裁剪放大（nearest n×）——越界钳制
function cropZoom(name, cx, cy, w, h, scale) {
  const x0 = Math.max(0, Math.min(W - w, Math.round(cx - w / 2)));
  const y0 = Math.max(0, Math.min(H - h, Math.round(cy - h / 2)));
  const out = Buffer.alloc(w * scale * h * scale * 3);
  for (let y = 0; y < h * scale; y++) for (let x = 0; x < w * scale; x++) {
    const src = ((y0 + ((y / scale) | 0)) * W + x0 + ((x / scale) | 0)) * 3;
    const dst = (y * w * scale + x) * 3;
    out[dst] = img.rgb[src]; out[dst + 1] = img.rgb[src + 1]; out[dst + 2] = img.rgb[src + 2];
  }
  writeFileSync(`docs/acceptance/t013/013.5/arb-${name}.png`, encodePng(w * scale, h * scale, out));
  return { x0, y0 };
}

// A: 右侧花簇结构区 2×（AI 判读「右侧可辨聚簇」位）
const a = cropZoom('clusters-right-2x', 1400, 480, 760, 520, 2);
// B/C: 蕾粉密度峰 4×（存在性仲裁——峰位或帧中部兜底）
const b = peaks[0] ? cropZoom('bud-peak1-4x', peaks[0].cx, peaks[0].cy, 320, 240, 4) : null;
const c = peaks[1] ? cropZoom('bud-peak2-4x', peaks[1].cx, peaks[1].cy, 320, 240, 4) : null;
// D: 绿色密度峰 4×（叶卡形态仲裁）
const greenCells = new Map();
for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) {
  if (isGreen(px(img, x, y))) { const k = ((y / CELL) | 0) * 1000 + ((x / CELL) | 0); greenCells.set(k, (greenCells.get(k) || 0) + 1); }
}
const gp = [...greenCells.entries()].sort((a2, b2) => b2[1] - a2[1])[0];
const d = gp ? cropZoom('leaf-peak-4x', ((gp[0] % 1000) + 0.5) * CELL, (((gp[0] / 1000) | 0) + 0.5) * CELL, 320, 240, 4) : null;

console.log(JSON.stringify({
  frame: `${W}x${H}`,
  budPinkPixels: budTotal,
  budPinkPctOfFrame: +(budTotal / (W * H) * 100).toFixed(3),
  greenPixels: greenTotal,
  greenPctOfFrame: +(greenTotal / (W * H) * 100).toFixed(2),
  budPeaks: peaks,
  crops: { A: a, B: b, C: c, D: d },
}, null, 2));
