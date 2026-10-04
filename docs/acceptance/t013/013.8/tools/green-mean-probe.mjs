// T013.8 Step 4 主代理仲裁探针：同协议绿像素均值对比（013.8 桂花 default baseline vs
// 013.7 紫薇 default baseline——同 M25 机位 / day 预设 / freezeTime 基线协议；疑点 =
// GLM 判读「叶色偏亮偏黄绿」在对照组同款复现 → 协议级读向偏置假说，本探针以本地像素
// 封口：绿支判据同 crownband-osmanthus.mjs default 模式 g>r+8 && g>bl+8，统计冠带
// bbox 内绿支均值 RGB / g−r / 亮度，与叶锚（osmanthus #38683a vs lagerstroemia
// #55924d——锚值本身桂花更深）方向一致性为判据；非带判据，无阈值。
// 用法：node green-mean-probe.mjs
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

const targets = [
  { label: '013.8 osmanthus default M25', file: 'docs/acceptance/t013/013.8/baseline.png', bbox: { x0: 838, y0: 470, x1: 1047, y1: 594 } },
  { label: '013.7 lagerstroemia default M25（对照）', file: 'docs/acceptance/t013/013.7/baseline.png', bbox: { x0: 872, y0: 483, x1: 1011, y1: 582 } },
];
for (const t of targets) {
  const img = decodePng(readFileSync(t.file));
  let n = 0, sr = 0, sg = 0, sb = 0, luma = 0;
  for (let y = t.bbox.y0; y <= t.bbox.y1; y++) for (let x = t.bbox.x0; x <= t.bbox.x1; x++) {
    const i = (y * img.width + x) * 3;
    const r = img.px[i], g = img.px[i + 1], b = img.px[i + 2];
    if (g > r + 8 && g > b + 8) { n++; sr += r; sg += g; sb += b; luma += 0.299 * r + 0.587 * g + 0.114 * b; }
  }
  console.log(`${t.label}: greenPixels=${n} meanRGB=(${(sr / n).toFixed(1)}, ${(sg / n).toFixed(1)}, ${(sb / n).toFixed(1)}) g−r=${(sg / n - sr / n).toFixed(1)} luma=${(luma / n).toFixed(1)}`);
}
