// 临时像素佐证 2：混植帧 − 空场帧净差 + 视口画布域限定 → 色轴净像素
import { readFileSync } from 'node:fs';
import { readPng } from './pnglite.mjs';
const DIR = 'docs/acceptance/t015/015.10';
const RECT = { x: 308, y: 66, w: 1292, h: 932 }; // 主视口画布域（DOM 实测）
function rgb2hsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d > 0) {
    if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return [h, mx === 0 ? 0 : d / mx, mx];
}
const AXES = {
  orange: (h, s, v) => h >= 15 && h < 45 && s >= 0.35 && v >= 0.25,
  blueviolet: (h, s, v) => h >= 230 && h < 300 && s >= 0.25 && v >= 0.2,
  whiteFlower: (h, s, v) => s < 0.18 && v >= 0.8,
  pink: (h, s, v) => h >= 300 && h < 350 && s >= 0.22 && v >= 0.25,
  yellow: (h, s, v) => h >= 45 && h < 68 && s >= 0.4 && v >= 0.35,
  silvery: (h, s, v) => h >= 60 && h < 200 && s < 0.2 && v >= 0.45 && v < 0.8,
};
const out = {};
for (const d of [12, 24]) {
  const fg = readPng(readFileSync(`${DIR}/mixed-planting-${d}m.png`));
  const em = readPng(readFileSync(`${DIR}/frames/_tmp-empty-${d}m.png`));
  const { width: W, data } = fg; const C = fg.channels;
  const counts = Object.fromEntries(Object.keys(AXES).map((k) => [k, 0]));
  let diffPx = 0;
  for (let y = RECT.y; y < RECT.y + RECT.h; y += 2) for (let x = RECT.x; x < RECT.x + RECT.w; x += 2) {
    const i = (y * W + x) * C;
    const dr = data[i] - em.data[i], dg = data[i + 1] - em.data[i + 1], db = data[i + 2] - em.data[i + 2];
    if (Math.sqrt(dr * dr + dg * dg + db * db) <= 34) continue; // 非植物像素（同 015.10 contact-pixels 阈值）
    diffPx += 4;
    const [h, s, v] = rgb2hsv(data[i], data[i + 1], data[i + 2]);
    for (const [k, fn] of Object.entries(AXES)) if (fn(h, s, v)) counts[k] += 4;
  }
  out[d] = { diffPx, ...counts };
}
console.log(JSON.stringify(out, null, 1));
