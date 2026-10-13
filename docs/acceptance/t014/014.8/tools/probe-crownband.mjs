// 一次性冠区限域诊断（3c 恢复轮——用后即删）：coverage 全帧掩膜被地面阴影污染
// （branch y p50≈1066/帧高 1080——阴影为中性灰不落天护栏）；本探针按 y 带直方图
// 分离「冠区带」与「地面带」，在冠区内重算绿填充 / 红轴花像素（default vs
// foliage 差分 = 花净贡献）。用法：node probe-crownband.mjs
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
const dir = 'D:/3D-editor/docs/acceptance/t014/014.8/';
const a = decode(readFileSync(`${dir}empty.png`));
function maskOf(file) {
  const b = decode(readFileSync(`${dir}${file}`));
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
  return rows;
}
for (const file of ['baseline.png', 'baseline-foliage.png']) {
  const rows = maskOf(file);
  // y 带直方图（60px 带）
  console.log(`== ${file} y 带直方图（带高 60：mask/green/red/bright）==`);
  for (let y0 = 300; y0 < 1080; y0 += 60) {
    let m = 0, g = 0, r = 0, br = 0;
    for (const row of rows) if (row.y >= y0 && row.y < y0 + 60) { m += row.mask; g += row.green; r += row.red; br += row.bright; }
    if (m > 0) console.log(`y ${y0}-${y0 + 60}: mask ${m} green ${g} red ${r} bright ${br}`);
  }
  // 冠区带 = 绿像素主体带（自顶向下首个 mask>0 行到绿像素 95 分位行——地面带绿
  // 为阴影边缘混色，主体绿在冠区）
  const greenRows = rows.filter((row) => row.green > 0).map((row) => row.y).sort((u, v) => u - v);
  const p95 = greenRows[Math.floor(greenRows.length * 0.95)];
  let minX = 1e9, maxX = -1, mask = 0, green = 0, red = 0, bright = 0;
  for (const row of rows) if (row.y <= p95) {
    mask += row.mask; green += row.green; red += row.red; bright += row.bright;
    if (row.minX >= 0 && row.minX < minX) minX = row.minX;
    if (row.maxX > maxX) maxX = row.maxX;
  }
  const box = (maxX - minX + 1) * (p95 + 1 - rows[0].y);
  console.log(`冠区带（y 0-${p95}）：mask ${mask} / 盒 ${box} = 填充 ${((mask / box) * 100).toFixed(1)}%｜绿 ${green}（${((green / Math.max(1, mask)) * 100).toFixed(1)}% 掩膜 / ${((green / box) * 100).toFixed(1)}% 盒）｜红轴 ${red}｜亮 ${bright}`);
  console.log(`冠区盒宽 ${maxX - minX + 1}px @帧 ${a.width}（14m 距 2.25m 冠幅预期 ≈${Math.round(2.25 / (2 * 14 * Math.tan((50 / 2) * Math.PI / 180)) * a.width)}px @50° vfov）`);
}
