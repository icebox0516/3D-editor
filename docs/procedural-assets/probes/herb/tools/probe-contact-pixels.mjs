// T015.10 族门 ③ 像素量测：18 帧（9 成员 × 双卡）与空场参照帧差分 → silhouette
// mask + bbox + 饱和植物像素色相谱（问一「身份互异」量化支撑 / 问二疑点单帧复核底数）。
// 输出 contact-pixels.json。
import { readFileSync, writeFileSync } from 'node:fs';
import { readPng, px } from './pnglite.mjs';

const DIR = 'docs/procedural-assets/probes/herb/out';
const members = ['iris', 'hemerocallis', 'ophiopogon', 'hosta', 'zephyranthes', 'hylotelephium', 'miscanthus', 'coreopsis', 'cosmos'];

function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d > 0) {
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  const s = mx === 0 ? 0 : d / mx;
  return [h, s, mx];
}

const out = { threshold: 34, frames: {} };
for (const m of members) {
  const empty = readPng(readFileSync(`${DIR}/frames/empty-${m}.png`));
  out.frames[m] = {};
  for (const card of ['default', 'foliage']) {
    const fg = readPng(readFileSync(`${DIR}/frames/contact-${m}-${card}.png`));
    const { width: W, height: H, channels: C } = fg;
    const step = 2; // 2px 采样（1920×1080 → 960×540 足够量测精度）
    let cnt = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
    const hueBins = new Array(12).fill(0); // 30°/bin
    let satCnt = 0, satSum = 0, valSum = 0, maskValSum = 0;
    const samples = [];
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        const i = (y * W + x) * C;
        const dr = fg.data[i] - empty.data[i], dg = fg.data[i + 1] - empty.data[i + 1], db = fg.data[i + 2] - empty.data[i + 2];
        const dd = Math.sqrt(dr * dr + dg * dg + db * db);
        if (dd > out.threshold) {
          cnt++;
          if (x < x0) x0 = x; if (x > x1) x1 = x;
          if (y < y0) y0 = y; if (y > y1) y1 = y;
          maskValSum += fg.data[i];
          const [h, s, v] = rgb2hsv(fg.data[i], fg.data[i + 1], fg.data[i + 2]);
          valSum += v;
          if (s >= 0.18 && v >= 0.12) {
            satCnt++; satSum += s;
            hueBins[Math.min(11, Math.floor(h / 30))]++;
            if (samples.length < 40000) samples.push([fg.data[i], fg.data[i + 1], fg.data[i + 2]]);
          }
        }
      }
    }
    const total = hueBins.reduce((a, b) => a + b, 0) || 1;
    const top = hueBins.map((v, i) => ({ bin: i, deg: `${i * 30}-${i * 30 + 30}`, pct: +(100 * v / total).toFixed(1) }))
      .filter((b) => b.pct >= 4).sort((a, b) => b.pct - a.pct);
    out.frames[m][card] = {
      maskPx: cnt * step * step,
      bbox: { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 },
      bboxAspect: +(((x1 - x0) / (y1 - y0)) || 0).toFixed(3),
      chromaticPctOfMask: +(100 * satCnt / (cnt || 1)).toFixed(1),
      meanSatOfChromatic: +(satSum / (satCnt || 1)).toFixed(3),
      meanValOfChromatic: +(valSum / (satCnt || 1)).toFixed(3),
      meanBrightnessOfMask: +(maskValSum / (cnt || 1)).toFixed(1),
      hueTop: top,
    };
  }
}
writeFileSync(`${DIR}/contact-pixels.json`, JSON.stringify(out, null, 1));
console.log('written', `${DIR}/contact-pixels.json`);
for (const m of members) {
  for (const card of ['default', 'foliage']) {
    const f = out.frames[m][card];
    console.log(m.padEnd(14), card.padEnd(8), 'bbox', f.bbox.w + 'x' + f.bbox.h, 'aspect', f.bboxAspect,
      'chrom%', f.chromaticPctOfMask, 'hueTop', f.hueTop.slice(0, 3).map((t) => t.deg + ':' + t.pct).join(' '));
  }
}
