// T014.8 M14 基线帧实体度仲裁（one-off——2026-10-14 恢复轮）：VLM 对 M14 远帧读向
// 「稀疏多细枝无花」与近帧判读矛盾（014.6 VLM 小目标漏检先例同款风险），本地像素
// 全分辨率仲裁 = 判读纪律终局依据。对 coverage bbox 区（含余量）逐像素：
//   · diff ≥ 10（同 coverage-camellia.mjs 双帧差分口径）→ 变更像素；
//   · 分类：绿支（g>r+8 && g>bl+8）/ 红轴（r−g≥30 && mean>80——花+嫩紫褐枝端并集，
//     coverage 同口径）/ 亮白支（luma≥200 且 |r−g|<30）/ 余项（枝干/深荫/阴影混）；
//   · 行带剖面：每 60px 行带的 diff 像素数与绿占比——区分植株剪影带与地面阴影带
//     （阴影带 = 余项主导且绿/红近零）。
// 用法：node arb-baseline-density.mjs <empty.png> <baseline.png>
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

const [emptyFile, mountedFile] = process.argv.slice(2);
const a = decodePng(readFileSync(emptyFile));
const b = decodePng(readFileSync(mountedFile));
const X0 = 700, X1 = 1100, Y0 = 300, Y1 = 1080; // coverage bbox (750,355)-(1038,1073) + 余量
let diff = 0, green = 0, red = 0, white = 0, other = 0;
const bands = [];
for (let y = Y0; y < Y1; y++) {
  const band = Math.floor((y - Y0) / 60);
  bands[band] ??= { diff: 0, green: 0, red: 0, white: 0, other: 0 };
  for (let x = X0; x < X1; x++) {
    const i = (y * a.width + x) * 3;
    const d = Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]);
    if (d < 10) continue;
    const r = b.data[i], g = b.data[i + 1], bl = b.data[i + 2];
    const mean = (r + g + bl) / 3;
    diff++; bands[band].diff++;
    if (g > r + 8 && g > bl + 8) { green++; bands[band].green++; }
    else if (r - g >= 30 && mean > 80) { red++; bands[band].red++; }
    else if (mean >= 200 && Math.abs(r - g) < 30) { white++; bands[band].white++; }
    else { other++; bands[band].other++; }
  }
}
const pct = (n) => (100 * n / diff).toFixed(1);
console.log(JSON.stringify({
  region: [X0, Y0, X1, Y1], diffPixels: diff,
  green: `${pct(green)}%`, redAxis: `${pct(red)}%`, brightWhite: `${pct(white)}%`, other: `${pct(other)}%`,
  bandProfile: bands.map((bd, i) => ({
    rows: `${Y0 + i * 60}-${Y0 + i * 60 + 59}`,
    diff: bd.diff, greenPct: bd.diff ? (100 * bd.green / bd.diff).toFixed(0) : '-', redPct: bd.diff ? (100 * bd.red / bd.diff).toFixed(0) : '-',
    whitePct: bd.diff ? (100 * bd.white / bd.diff).toFixed(0) : '-', otherPct: bd.diff ? (100 * bd.other / bd.diff).toFixed(0) : '-',
  })),
}, null, 1));
