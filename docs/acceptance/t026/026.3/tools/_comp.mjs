// T026.3 组件分割（取证辅助）：diff 掩码 → 列聚类组件（列间隙 ≥gap 分割）→ 每组件 bbox/质心/主色。
// 用途：Contact Sheet / 尺度横照逐车 bbox + px/m 标定（网格 spacing 已知）。
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';

function decodePng(buf) {
  let pos = 8, width = 0, height = 0, colorType = 0, idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') { width = data.readUInt32BE(0); height = data.readUInt32BE(4); colorType = data[9]; }
    else if (type === 'IDAT') idat.push(data);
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
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}

const [placedPath, basePath, x0s, y0s, x1s, y1s, gapStr] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath));
const base = decodePng(readFileSync(basePath));
const [X0, Y0, X1, Y1] = [+x0s, +y0s, +x1s, +y1s];
const GAP = +(gapStr || 25);
const mask = [];
for (let y = Y0; y <= Y1; y++) {
  const row = [];
  for (let x = X0; x <= X1; x++) {
    const p1 = img.get(x, y), p2 = base.get(x, y);
    row.push(Math.abs(p1[0] - p2[0]) > 18 || Math.abs(p1[1] - p2[1]) > 18 || Math.abs(p1[2] - p2[2]) > 18);
  }
  mask.push(row);
}
// 列占用
const colOcc = new Array(X1 - X0 + 1).fill(0);
mask.forEach((row, yi) => row.forEach((v, xi) => { if (v) colOcc[xi]++; }));
// 列间隙分割
const segs = [];
let cur = null;
colOcc.forEach((n, xi) => {
  if (n >= 2) { if (!cur) cur = { from: xi }; cur.to = xi; } 
  if (cur && (n < 2) && (xi - cur.to >= GAP)) { segs.push(cur); cur = null; }
});
if (cur) segs.push(cur);
console.log(`components (${segs.length}):`);
for (const s of segs) {
  let minY = 1e9, maxY = -1, fg = 0, sr = 0, sg = 0, sb = 0;
  const rowAny = new Array(Y1 - Y0 + 1).fill(0);
  for (let yi = 0; yi < mask.length; yi++) for (let xi = s.from; xi <= s.to; xi++) {
    if (mask[yi][xi]) {
      fg++; rowAny[yi]++;
      if (yi + Y0 < minY) minY = yi + Y0;
      if (yi + Y0 > maxY) maxY = yi + Y0;
      const [r, g, b] = img.get(xi + X0, yi + Y0);
      sr += r; sg += g; sb += b;
    }
  }
  const stableRows = rowAny.map((n, yi) => (n >= 3 ? yi + Y0 : -1)).filter((v) => v >= 0);
  console.log(
    ` cols ${s.from + X0}-${s.to + X0} (${s.to - s.from + 1}px)` +
    ` rows ${minY}-${maxY} (stable ${stableRows[0]}-${stableRows[stableRows.length - 1]} = ${stableRows[stableRows.length - 1] - stableRows[0] + 1}px)` +
    ` fg=${fg} avg=rgb(${Math.round(sr / fg)},${Math.round(sg / fg)},${Math.round(sb / fg)})`,
  );
}
