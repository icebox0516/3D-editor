// 对照探针（3a 修复轮——临时）：014.7 杜鹃 M8 基线帧的冠区绿填充（与 014.8 同口径）
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decode(buf) {
  let pos = 8, w = 0, h = 0, ct = 0; const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { w = data.readUInt32BE(0); h = data.readUInt32BE(4); ct = data[9]; }
    else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const raw = inflateSync(Buffer.concat(idat)); const bpp = ct === 6 ? 4 : 3; const stride = w * bpp;
  const out = Buffer.alloc(w * h * 3); const prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)]; const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const cur = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? cur[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0; let v = line[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1; else if (filter === 4) {
        const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[i] = v & 0xff;
    }
    for (let x = 0; x < w; x++) { out[(y * w + x) * 3] = cur[x * bpp]; out[(y * w + x) * 3 + 1] = cur[x * bpp + 1]; out[(y * w + x) * 3 + 2] = cur[x * bpp + 2]; }
    prev.set(cur);
  }
  return { width: w, height: h, data: out };
}
const dir = 'D:/3D-editor/docs/acceptance/t014/014.7/';
const a = decode(readFileSync(`${dir}empty.png`));
const b = decode(readFileSync(`${dir}baseline.png`));
const rows = [];
for (let y = 0; y < a.height; y++) {
  let mask = 0, green = 0, red = 0, bright = 0, minX = 1e9, maxX = -1;
  for (let x = 0; x < a.width; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2]; const mean = (r + g + bl) / 3;
    if (bl - r > 20 && bl >= g) continue;
    mask++;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (g > r + 8 && g > bl + 8) green++;
    else if (r - g >= 30 && mean > 80) red++;
    else if (mean > 120) bright++;
  }
  rows.push({ y, mask, green, red, bright, minX: minX === 1e9 ? -1 : minX, maxX });
}
const greenRows = rows.filter((row) => row.green > 0).map((row) => row.y).sort((u, v) => u - v);
const p95 = greenRows[Math.floor(greenRows.length * 0.95)];
let minX = 1e9, maxX = -1, mask = 0, green = 0, red = 0, bright = 0;
for (const row of rows) if (row.y <= p95) {
  mask += row.mask; green += row.green; red += row.red; bright += row.bright;
  if (row.minX >= 0 && row.minX < minX) minX = row.minX;
  if (row.maxX > maxX) maxX = row.maxX;
}
const box = (maxX - minX + 1) * (p95 + 1);
console.log(`rho M8 冠区带（y 0-${p95}）：mask ${mask} / 盒 ${box} = 填充 ${((mask / box) * 100).toFixed(1)}%｜绿 ${green}（${((green / Math.max(1, mask)) * 100).toFixed(1)}% 掩膜 / ${((green / box) * 100).toFixed(1)}% 盒）｜红轴 ${red}｜亮 ${bright}`);
console.log(`冠区盒宽 ${maxX - minX + 1}px @帧 ${a.width}`);
