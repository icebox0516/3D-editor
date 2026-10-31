// 卡链逐卡采样（取证辅助）：diff 掩码 → 12px 粗网格连通域 → 每域 bbox + 亮部主色簇 + 色族判定。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos); const type = buf.toString('ascii', pos + 4, pos + 8); const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data); else if (type === 'IEND') break; pos += 12 + len;
  }
  const bpp = colorType === 2 ? 3 : 4; const raw = inflateSync(Buffer.concat(idat)); const stride = width * bpp; const out = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) { const f = raw[y * (stride + 1)]; const rs = y * (stride + 1) + 1;
    for (let x = 0; x < stride; x++) { const i = rs + x; const a = x >= bpp ? out[y * stride + x - bpp] : 0; const b = y > 0 ? out[(y - 1) * stride + x] : 0; const c = y > 0 && x >= bpp ? out[(y - 1) * stride + x - bpp] : 0; let v = raw[i];
      if (f === 1) v = (v + a) & 0xff; else if (f === 2) v = (v + b) & 0xff; else if (f === 3) v = (v + ((a + b) >> 1)) & 0xff;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff; }
      out[y * stride + x] = v; } }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}
const [placedPath, basePath, x0s, y0s, x1s, y1s, minPxStr] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath)); const base = decodePng(readFileSync(basePath));
const [X0, Y0, X1, Y1, MINPX] = [+x0s, +y0s, +x1s, +y1s, +(minPxStr || 300)];
const C = 12;
const gw = Math.ceil((X1 - X0 + 1) / C), gh = Math.ceil((Y1 - Y0 + 1) / C);
const grid = new Uint8Array(gw * gh);
for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
  let n = 0;
  for (let y = 0; y < C; y += 2) for (let x = 0; x < C; x += 2) {
    const px = X0 + gx * C + x, py = Y0 + gy * C + y;
    const p1 = img.get(px, py), p2 = base.get(px, py);
    if (Math.abs(p1[0] - p2[0]) > 25 || Math.abs(p1[1] - p2[1]) > 25 || Math.abs(p1[2] - p2[2]) > 25) n++;
  }
  grid[gy * gw + gx] = n >= 3 ? 1 : 0;
}
const seen = new Uint8Array(gw * gh); const comps = [];
for (let i = 0; i < grid.length; i++) {
  if (!grid[i] || seen[i]) continue;
  const stack = [i]; seen[i] = 1; const cells = [];
  while (stack.length) {
    const j = stack.pop(); cells.push(j);
    const gx = j % gw, gy = (j / gw) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = gx + dx, ny = gy + dy;
      if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
      const k = ny * gw + nx;
      if (grid[k] && !seen[k]) { seen[k] = 1; stack.push(k); }
    }
  }
  if (cells.length * 36 < MINPX) continue;
  let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
  for (const j of cells) { const gx = j % gw, gy = (j / gw) | 0; x0 = Math.min(x0, gx); x1 = Math.max(x1, gx); y0 = Math.min(y0, gy); y1 = Math.max(y1, gy); }
  // 亮部主色：掩码内亮度前 40% 像素的均值 + 众数簇
  const brights = [];
  for (const j of cells) { const gx = j % gw, gy = (j / gw) | 0;
    for (let y = 0; y < C; y += 2) for (let x = 0; x < C; x += 2) {
      const px = X0 + gx * C + x, py = Y0 + gy * C + y;
      const p1 = img.get(px, py), p2 = base.get(px, py);
      if (Math.abs(p1[0] - p2[0]) > 25 || Math.abs(p1[1] - p2[1]) > 25 || Math.abs(p1[2] - p2[2]) > 25) brights.push(p1);
    } }
  brights.sort((a, b) => (0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]) - (0.299 * b[0] + 0.587 * b[1] + 0.114 * b[2]));
  const top = brights.slice(Math.floor(brights.length * 0.6));
  const avg = top.reduce((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]).map((v) => Math.round(v / top.length));
  const dark = brights.slice(0, Math.floor(brights.length * 0.2));
  const avgD = dark.reduce((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]).map((v) => Math.round(v / dark.length));
  comps.push({ cx: (x0 + x1) / 2 * C + X0, cy: (y0 + y1) / 2 * C + Y0, bbox: [x0 * C + X0, y0 * C + Y0, x1 * C + X0, y1 * C + Y0], px: cells.length * 36, avg, avgD });
}
comps.sort((a, b) => b.px - a.px);
for (const c of comps.slice(0, 8)) {
  const [r, g, b] = c.avg;
  console.log(`bbox=(${c.bbox.join(',')}) px=${c.px} center=(${Math.round(c.cx)},${Math.round(c.cy)}) brightAvg=rgb(${r},${g},${b}) darkAvg=rgb(${c.avgD.join(',')})`);
}
