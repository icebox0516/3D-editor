// T028.4 Step 2 瓦垄像素量化探针 v5（俯视帧·屋面局部几何重排）：az 0 el 80 下
// 屋面 ≈ 以画面中心为心的 ~740px 方块——四坡面各占一象限三角形：
//   +Z 面居上象限（瓦垄竖直走向 → 行向扫描交叉条纹）；−Z 面居下；±X 面居左右
//   （瓦垄水平走向 → 列向扫描交叉条纹）；搭接缝沿坡向（±Z 面竖直 / ±X 面水平）
//   → 缝周期取正交向扫描；垂脊 = 四条对角线（t ≤ 470 屋面内采样）。
// 纯 Node。用法：node pixel-probe-top.mjs <png> [cx cy] [span]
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
  const bpp = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  let p = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[p++];
    const row = raw.subarray(p, p + stride); p += stride;
    const prev = y > 0 ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? cur[x - bpp] : 0, b = prev ? prev[x] : 0, c = x >= bpp && prev ? prev[x - bpp] : 0;
      let v = row[x];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const pa = Math.abs(b - c), pb = Math.abs(a - c), pc = Math.abs(a + b - 2 * c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      cur[x] = v & 0xff;
    }
  }
  return { width, height, bpp, data: out };
}

const [file, CX, CY, SPAN] = process.argv.slice(2);
const img = decodePng(readFileSync(file));
const cx = Number(CX ?? Math.round(img.width / 2));
const cy = Number(CY ?? Math.round(img.height / 2));
const span = Number(SPAN ?? 340); // 屋面半宽估计（~740px 方块 → 340 安全内缩）
const lum = (x, y) => {
  const i = (Math.round(y) * img.width + Math.round(x)) * img.bpp;
  return 0.2126 * img.data[i] + 0.7152 * img.data[i + 1] + 0.0722 * img.data[i + 2];
};

function bestLag(xs, minLag, maxLag) {
  const n = xs.length;
  const mean = xs.reduce((a, v) => a + v, 0) / n;
  const c = xs.map((v) => v - mean);
  let best = { lag: 0, r: 0 };
  for (let lag = minLag; lag <= Math.min(maxLag, Math.floor(n / 3)); lag++) {
    let num = 0, d1 = 0, d2 = 0;
    for (let i = 0; i + lag < n; i++) { num += c[i] * c[i + lag]; d1 += c[i] ** 2; d2 += c[i + lag] ** 2; }
    const r = num / (Math.sqrt(d1 * d2) + 1e-9);
    if (r > best.r) best = { lag, r: +r.toFixed(2) };
  }
  return best;
}
const modOf = (xs) => {
  const mean = xs.reduce((a, v) => a + v, 0) / xs.length;
  const sm = xs.map((_, i) => (xs[Math.max(0, i - 1)] + xs[i] + xs[Math.min(xs.length - 1, i + 1)]) / 3);
  return +((Math.max(...sm) - Math.min(...sm)) / (mean + 1e-9)).toFixed(3);
};

const lineScan = ({ dir, at, from, to, step = 4, minLag = 10, maxLag = 70 }) => {
  const out = [];
  for (let a = at.from; a <= at.to; a += step) {
    const xs = [];
    for (let s = from; s <= to; s++) {
      const x = dir === 'row' ? s : a;
      const y = dir === 'row' ? a : s;
      if (x >= 0 && x < img.width && y >= 0 && y < img.height) xs.push(lum(x, y));
    }
    if (xs.length < (to - from) * 0.6) continue;
    const ac = bestLag(xs, minLag, maxLag);
    out.push({ at: a, lag: ac.lag, r: ac.r, mod: modOf(xs), mean: +(xs.reduce((s, v) => s + v, 0) / xs.length).toFixed(0) });
  }
  return out;
};

const summarize = (scans, label) => {
  const strong = scans.filter((s) => s.r >= 0.35);
  const hist = {};
  for (const s of strong) hist[s.lag] = (hist[s.lag] ?? 0) + 1;
  const top = Object.entries(hist).sort((a, b) => b[1] - a[1])[0] ?? ['0', 0];
  const good = strong.filter((s) => Math.abs(s.lag - Number(top[0])) <= 1);
  return {
    label, scanned: scans.length, periodic: good.length,
    pitchPx: Number(top[0]),
    r: good.length ? [Math.min(...good.map((s) => s.r)), Math.max(...good.map((s) => s.r))] : [],
    mod: good.length ? +(good.reduce((a, s) => a + s.mod, 0) / good.length).toFixed(3) : null,
    modRange: good.length ? [+Math.min(...good.map((s) => s.mod)).toFixed(3), +Math.max(...good.map((s) => s.mod)).toFixed(3)] : null,
    lum: good.length ? [Math.min(...good.map((s) => s.mean)), Math.max(...good.map((s) => s.mean))] : [],
  };
};

// +Z 面条纹（行扫描·上象限）／−Z 面条纹（行扫描·下象限）；±X 面条纹（列扫描）
const zTop = summarize(lineScan({ dir: 'row', at: { from: cy - span + 60, to: cy - 70 }, from: cx - span + 60, to: cx + span - 60 }), '+Z 面（上象限）行扫描·瓦垄');
const zBot = summarize(lineScan({ dir: 'row', at: { from: cy + 90, to: cy + span - 80 }, from: cx - span + 60, to: cx + span - 60 }), '−Z 面（下象限）行扫描·瓦垄');
const xR = summarize(lineScan({ dir: 'col', at: { from: cx + 90, to: cx + span - 60 }, from: cy - span + 60, to: cy + span - 60 }), '+X 面（右象限）列扫描·瓦垄');
const xL = summarize(lineScan({ dir: 'col', at: { from: cx - span + 60, to: cx - 90 }, from: cy - span + 60, to: cy + span - 60 }), '−X 面（左象限）列扫描·瓦垄');

// 搭接缝：+Z 面竖直向（列扫描上象限）/ +X 面水平向（行扫描右象限），lag 25–120
const seamZ = summarize(lineScan({ dir: 'col', at: { from: cx - span + 60, to: cx + span - 60 }, from: cy - span + 60, to: cy - 70, minLag: 25, maxLag: 120 }), '+Z 面列扫描·搭接缝');
const seamX = summarize(lineScan({ dir: 'row', at: { from: cy - span + 60, to: cy + span - 60 }, from: cx + 90, to: cx + span - 60, minLag: 25, maxLag: 120 }), '+X 面行扫描·搭接缝');

// 垂脊暗带：两条对角线（屋面内 t ≤ 460）脊线上 vs 垂直偏移 ±40px 均亮比
const hip = (() => {
  const res = [];
  for (const [dx, dy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    let on = 0, off = 0, n = 0;
    for (let t = 90; t <= 460; t += 10) {
      const px = cx + dx * t * Math.SQRT1_2, py = cy + dy * t * Math.SQRT1_2;
      const ox = -dx * Math.SQRT1_2, oy = -dy * Math.SQRT1_2; // 垂直于对角
      const onL = (lum(px + ox * 3, py + oy * 3) + lum(px - ox * 3, py - oy * 3)) / 2;
      const offL = (lum(px + ox * 40, py + oy * 40) + lum(px - ox * 40, py - oy * 40)) / 2;
      if (onL > 5 && offL > 5) { on += onL; off += offL; n++; }
    }
    if (n > 0) res.push({ diag: [dx, dy], onVsOff: +(on / (off + 1e-9)).toFixed(3), samples: n });
  }
  return res;
})();

console.log(JSON.stringify({ file, image: `${img.width}x${img.height}`, center: [cx, cy], span, faces: [zTop, zBot, xR, xL], seams: [seamZ, seamX], hip }, null, 2));
