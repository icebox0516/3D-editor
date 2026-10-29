// B5 像素佐证：misc 单株净差 mask → 行带分离（穗层亮银白带 vs 叶层绿带）+ 出高换算
import { readFileSync } from 'node:fs';
import { readPng } from './pnglite.mjs';
const DIR = 'docs/acceptance/t015/015.10';
const RECT = { x: 308, y: 66, w: 1292, h: 932 };
const fg = readPng(readFileSync(`${DIR}/misc-dual-layer.png`));
const em = readPng(readFileSync(`${DIR}/frames/misc-dual-empty.png`));
const { width: W, data } = fg; const C = fg.channels;
// 逐行统计：mask 像素数 / 银白亮像素（穗）/ 绿像素（叶）
const rows = [];
for (let y = RECT.y; y < RECT.y + RECT.h; y++) {
  let mask = 0, silver = 0, green = 0;
  for (let x = RECT.x; x < RECT.x + RECT.w; x++) {
    const i = (y * W + x) * C;
    const dr = data[i] - em.data[i], dg = data[i + 1] - em.data[i + 1], db = data[i + 2] - em.data[i + 2];
    if (Math.sqrt(dr * dr + dg * dg + db * db) <= 34) continue;
    mask++;
    const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = mx === 0 ? 0 : (mx - mn) / mx;
    if (s < 0.22 && mx >= 0.45) silver++;
    else if (g > r && g > b && s >= 0.15) green++;
  }
  if (mask >= 3) rows.push({ y, mask, silver, green });
}
// 汇总：mask 行带范围、银白带（silver 为主）范围、绿带范围
const yTop = rows[0]?.y, yBot = rows[rows.length - 1]?.y;
const silverRows = rows.filter((r) => r.silver >= Math.max(4, r.mask * 0.25)).map((r) => r.y);
const greenRows = rows.filter((r) => r.green >= Math.max(4, r.mask * 0.3)).map((r) => r.y);
const sum = { maskPx: rows.reduce((a, r) => a + r.mask, 0), silverPx: rows.reduce((a, r) => a + r.silver, 0), greenPx: rows.reduce((a, r) => a + r.green, 0) };
console.log(JSON.stringify({
  plantPxHeight: yBot - yTop, rows: rows.length,
  silverBand: silverRows.length ? [silverRows[0], silverRows[silverRows.length - 1]] : null,
  greenBand: greenRows.length ? [greenRows[0], greenRows[greenRows.length - 1]] : null,
  silverBandPx: silverRows.length, greenBandPx: greenRows.length, sum,
}, null, 1));
