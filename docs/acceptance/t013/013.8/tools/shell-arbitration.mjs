// T013.8 Step 4 主代理仲裁探针②：shell-6m-el22 帧白点层像素仲裁（GLM 判读「零花簇
// 纯绿冠」vs M25 基线帧白点层 38.6% + 4m 近帧花簇可见——孤证多帧仲裁纪律，结论以
// 本地像素为准）。判据（与 crownband-osmanthus.mjs 亮支白点层同族）：全帧分四类——
// green（g>r+8 && g>bl+8）/ sky（bl≥g−5 && bl>r && mean>150——天空 G/B 主导亮支）/
// brightNonGreen（mean>120 && 非 green && 非 sky——白点层/亮枝/地面亮像素）/ other；
// 另报中心冠区（x 中心±420、y 200–760——shell 机位冠域近似窗）同分类占比，与
// near-flower-4m.png 同口径对照（花簇可见基准帧）。无阈值带——本探针只出仲裁数值。
// 用法：node shell-arbitration.mjs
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
  const ch = colorType === 6 ? 4 : 3;
  const stride = width * ch;
  const out = new Uint8Array(width * height * 3);
  let rp = 0, wp = 0, prev = new Uint8Array(stride);
  for (let y = 0; y < height; y++) {
    const f = raw[rp++];
    const line = raw.subarray(rp, rp + stride);
    const cur = new Uint8Array(stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? cur[x - ch] : 0, b = prev[x], c = x >= ch ? prev[x - ch] : 0;
      let v = line[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c); }
      cur[x] = v;
    }
    prev = cur; rp += stride;
    for (let x = 0; x < width; x++) { out[wp++] = cur[x * ch]; out[wp++] = cur[x * ch + 1]; out[wp++] = cur[x * ch + 2]; }
  }
  return { width, height, px: out };
}

function classify(img, region) {
  const c = { green: 0, sky: 0, bright: 0, other: 0, total: 0 };
  const brightMean = [];
  for (let y = region.y0; y <= region.y1; y++) for (let x = region.x0; x <= region.x1; x++) {
    const i = (y * img.width + x) * 3;
    const r = img.px[i], g = img.px[i + 1], b = img.px[i + 2];
    const mean = (r + g + b) / 3;
    c.total++;
    if (g > r + 8 && g > b + 8) c.green++;
    else if (b >= g - 5 && b > r && mean > 150) c.sky++;
    else if (mean > 120) { c.bright++; brightMean.push([r, g, b]); }
    else c.other++;
  }
  let mr = 0, mg = 0, mb = 0;
  for (const p of brightMean) { mr += p[0]; mg += p[1]; mb += p[2]; }
  const n = Math.max(1, brightMean.length);
  return { ...c, brightMeanRGB: `(${(mr / n).toFixed(0)},${(mg / n).toFixed(0)},${(mb / n).toFixed(0)})`, pct: { green: (100 * c.green / c.total).toFixed(1), sky: (100 * c.sky / c.total).toFixed(1), bright: (100 * c.bright / c.total).toFixed(1), other: (100 * c.other / c.total).toFixed(1) } };
}

const shell = decodePng(readFileSync('docs/acceptance/t013/013.8/shell-6m-el22.png'));
const near = decodePng(readFileSync('docs/acceptance/t013/013.8/near-flower-4m.png'));
const foliage = decodePng(readFileSync('docs/acceptance/t013/013.8/near-foliage-5m.png'));
const cx = (img) => Math.floor(img.width / 2);
console.log('shell-6m-el22（blossom）中心窗:', JSON.stringify(classify(shell, { x0: cx(shell) - 420, y0: 200, x1: cx(shell) + 420, y1: 760 }).pct), '亮支均值', classify(shell, { x0: cx(shell) - 420, y0: 200, x1: cx(shell) + 420, y1: 760 }).brightMeanRGB);
console.log('near-flower-4m（blossom 对照）中心窗:', JSON.stringify(classify(near, { x0: cx(near) - 420, y0: 200, x1: cx(near) + 420, y1: 760 }).pct));
console.log('near-foliage-5m（default 无花对照）中心窗:', JSON.stringify(classify(foliage, { x0: cx(foliage) - 420, y0: 200, x1: cx(foliage) + 420, y1: 760 }).pct));
