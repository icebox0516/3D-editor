// T014.10R Step 3b-1 前置读数：envon/envoff hug 对帧逐像素分解直接/间接贡献
// （NoToneMapping 下 sRGB 解码 = 场景线性；差值 = IBL 间接贡献〔含间接镜面〕）。
// 选瓣像素：envon 帧 mean≥140 ∧ spread≤90 ∧ 非绿（花瓣纯带）。
// 用法：node step3b1-envsplit.mjs <envon.png> <envoff.png>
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
const toLin = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const toSrgb = (l) => { const v = l <= 0.0031308 ? l * 12.92 : 1.055 * Math.pow(l, 1 / 2.4) - 0.055; return Math.round(Math.max(0, Math.min(1, v)) * 255); };
const [onFile, offFile] = process.argv.slice(2);
const on = decodePng(readFileSync(onFile));
const off = decodePng(readFileSync(offFile));
let n = 0;
const sum = { onR: 0, onG: 0, onB: 0, offR: 0, offG: 0, offB: 0 };
for (let i = 0; i < on.width * on.height * 3; i += 3) {
  const r = on.data[i], g = on.data[i + 1], b = on.data[i + 2];
  const mean = (r + g + b) / 3;
  const spread = Math.max(r, g, b) - Math.min(r, g, b);
  if (mean < 140 || spread > 90) continue;
  if (g > r + 8 && g > b + 8) continue; // 排除绿
  n++;
  sum.onR += toLin(r); sum.onG += toLin(g); sum.onB += toLin(b);
  sum.offR += toLin(off.data[i]); sum.offG += toLin(off.data[i + 1]); sum.offB += toLin(off.data[i + 2]);
}
const avg = (k) => sum[k] / n;
const onL = [avg('onR'), avg('onG'), avg('onB')];
const offL = [avg('offR'), avg('offG'), avg('offB')];
const indL = onL.map((v, i) => v - offL[i]);
const out = {
  frame: onFile.split(/[\/]/).pop(), petalPx: n,
  envon_srgb_mean: onL.map((l) => toSrgb(l)),
  envoff_srgb_mean: offL.map((l) => toSrgb(l)),
  direct_linear: offL.map((v) => Number(v.toFixed(4))),
  indirect_linear: indL.map((v) => Number(v.toFixed(4))),
  indirect_share_of_channel: onL.map((l, i) => Number((indL[i] / l).toFixed(3))),
};
// 推演：b 通道间接衰减 att 后的显示值（r 不动 / r×1.05 补偿两案）
const project = (att, rComp) => {
  const r = offL[0] + indL[0] * rComp;
  const g = onL[1];
  const b = offL[2] + indL[2] * att;
  const srgb = [toSrgb(r), toSrgb(g), toSrgb(b)];
  return { srgb, bMinusR: srgb[2] - srgb[0], mean: Math.round((srgb[0] + srgb[1] + srgb[2]) / 3) };
};
out.projection = {};
for (const att of [0.75, 0.70, 0.65, 0.60, 0.55, 0.50, 0.45, 0.40]) {
  out.projection[`att${att}`] = { noRcomp: project(att, 1.0), rComp105: project(att, 1.05) };
}
console.log(JSON.stringify(out, null, 1));
