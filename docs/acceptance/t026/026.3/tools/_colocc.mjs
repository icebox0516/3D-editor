// 列占用导出 + 自相关周期检测（px/m 标定）：掩码列占用的一阶差分自相关主峰。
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
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v = (v + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 0xff; }
      out[y * stride + x] = v;
    }
  }
  return { width, height, get: (x, y) => [out[y * stride + x * bpp], out[y * stride + x * bpp + 1], out[y * stride + x * bpp + 2]] };
}
const [placedPath, basePath] = process.argv.slice(2);
const img = decodePng(readFileSync(placedPath));
const base = decodePng(readFileSync(basePath));
const X0 = 308, X1 = 1600, Y0 = 66, Y1 = 998;
const colOcc = [];
for (let x = X0; x <= X1; x += 2) {
  let n = 0;
  for (let y = Y0; y <= Y1; y += 2) {
    const p1 = img.get(x, y), p2 = base.get(x, y);
    if (Math.abs(p1[0] - p2[0]) > 18 || Math.abs(p1[1] - p2[1]) > 18 || Math.abs(p1[2] - p2[2]) > 18) n++;
  }
  colOcc.push(n);
}
// 平滑 + 一阶差分 + 自相关（lag 30-400）
const sm = colOcc.map((_, i) => {
  let s = 0, c = 0;
  for (let k = -3; k <= 3; k++) { const v = colOcc[i + k]; if (v !== undefined) { s += v; c++; } }
  return s / c;
});
const d = sm.slice(1).map((v, i) => v - sm[i]);
const mean = d.reduce((a, b) => a + b, 0) / d.length;
const dz = d.map((v) => v - mean);
const ac = [];
for (let lag = 20; lag <= 400; lag++) {
  let s = 0;
  for (let i = 0; i + lag < dz.length; i++) s += dz[i] * dz[i + lag];
  ac.push({ lag, r: s });
}
const best = ac.filter((a) => a.lag >= 40).sort((a, b) => b.r - a.r).slice(0, 6);
console.log('top autocorr lags (2px units):', best.map((b) => `${b.lag}(${b.lag * 2}px)`).join(' '));
console.log('colOcc non-zero span:', colOcc.findIndex((n) => n > 0) * 2 + X0, '-', (colOcc.length - 1 - colOcc.slice().reverse().findIndex((n) => n > 0)) * 2 + X0);
