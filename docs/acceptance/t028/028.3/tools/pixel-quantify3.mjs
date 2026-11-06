// T028.3 Step 3b 像素量化三轮：
//   ① UI 放置帧 L/R 复核（ui-place-two-cards.png VLM 通道 400——028.2 O-5 先例像素替代）：
//      青绿族像素（g>b+12 && g>r+4）左/右半分布——放置顺序 A teal-green@x900（屏左）/ B default@x1100
//   ② 人锚掩码 v2（收紧：深藏青 #2a3548 + 连通块过滤 + 中央竖带约束）
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const F = 'docs/acceptance/t028/028.3/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const inVp = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

// ── ① UI 帧 L/R ──
{
  const img = decodePng(readFileSync(`${F}/ui-place-two-cards.png`));
  const W = img.width, H = img.height;
  let left = 0, right = 0, lx0 = 1e9, lx1 = -1, ly0 = 1e9, ly1 = -1;
  let greyLeft = 0, greyRight = 0;
  for (let y = 130; y < 1005; y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const [r, g, b] = img.get(x, y);
    if (g > b + 12 && g > r + 4) {
      if (x < 960) left++; else right++;
      lx0 = Math.min(lx0, x); lx1 = Math.max(lx1, x); ly0 = Math.min(ly0, y); ly1 = Math.max(ly1, y);
    }
    if (Math.abs(r - g) <= 8 && Math.abs(g - b) <= 8 && lum(r, g, b) > 140 && lum(r, g, b) < 225) {
      if (x < 960) greyLeft++; else greyRight++;
    }
  }
  out.uiLR = {
    tealLeft: left, tealRight: right,
    tealBBox: left + right > 50 ? [lx0, ly0, lx1, ly1] : null,
    tealSide: left > right * 3 ? 'LEFT' : right > left * 3 ? 'RIGHT' : 'MIXED',
    greyLeft, greyRight,
    verdict: left > right * 3 ? 'TEAL-ON-LEFT (matches place order A@x900)' : 'UNEXPECTED',
  };
}

// ── ② 人锚掩码 v2（scale-two-people.png：深藏青连通块 + 竖向连通灰板）──
{
  const img = decodePng(readFileSync(`${F}/scale-two-people.png`));
  const W = img.width, H = img.height;
  // 深藏青掩码（紧）#2a3548 族：暗、b 微主导
  const navy = [];
  for (let y = 130; y < 1005; y += 1) for (let x = 310; x < 1640; x += 1) {
    if (x > 1340 && y > 820) continue;
    const [r, g, b] = img.get(x, y);
    if (lum(r, g, b) < 80 && b > r && b >= g && b - r >= 8 && b < 110) navy.push([x, y]);
  }
  // 列直方图：深藏青主要列带（人的列）
  const colHist = new Map();
  for (const [x] of navy) colHist.set(x, (colHist.get(x) ?? 0) + 1);
  const cols = [...colHist.entries()].filter(([, n]) => n > 3).map(([x]) => x).sort((a, b) => a - b);
  // 列聚类（连续列段）
  const bands = [];
  let band = null;
  for (const x of cols) {
    if (band && x - band.x1 <= 6) band.x1 = x;
    else { if (band) bands.push(band); band = { x0: x, x1: x }; }
  }
  if (band) bands.push(band);
  // 深藏青主带（人）
  const personBand = bands.sort((a, b) => (b.x1 - b.x0) - (a.x1 - a.x0))[0] ?? null;
  let personBox = null;
  if (personBand) {
    let y0 = 1e9, y1 = -1, n = 0;
    for (const [x, y] of navy) if (x >= personBand.x0 && x <= personBand.x1) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); n++; }
    personBox = { x0: personBand.x0, x1: personBand.x1, y0, y1, n };
  }
  // 警示黄掩码（柜的 x 带定位）
  let yx0 = 1e9, yx1 = -1, yy0 = 1e9, yy1 = -1, yn = 0;
  for (let y = 130; y < 1005; y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const [r, g, b] = img.get(x, y);
    if (r > 195 && g > 145 && b < 95 && r - b > 110) { yx0 = Math.min(yx0, x); yx1 = Math.max(yx1, x); yy0 = Math.min(yy0, y); yy1 = Math.max(yy1, y); yn++; }
  }
  // 柜体竖直跨度：以黄三角 x 带中心列，向上扫至天空、向下扫至地面断
  let cabBox = null;
  if (yn > 8) {
    const cx = Math.round((yx0 + yx1) / 2);
    let top = yy0, bottom = yy1;
    for (let y = yy0; y > 130; y--) {
      const [r, g, b] = img.get(cx, y);
      const isSky = b > r + 6 && b > g + 6 && lum(r, g, b) > 150;
      if (isSky) break; top = y;
    }
    for (let y = yy1; y < 1005; y++) {
      const [r, g, b] = img.get(cx, y);
      // 地面：灰绿族且明显比柜体暗/或绿色主导
      const isGround = (g > r + 6 && g > b + 2 && lum(r, g, b) > 60) || (Math.abs(r - g) < 14 && Math.abs(g - b) < 14 && lum(r, g, b) < 105);
      if (isGround) { bottom = y - 1; break; }
      bottom = y;
    }
    cabBox = { cx, top, bottom, h: bottom - top + 1 };
  }
  out.humanAnchorV2 = {
    navyPx: navy.length, navyBands: bands.map((b) => [b.x0, b.x1]),
    personBox, yellowSign: { x: [yx0, yx1], y: [yy0, yy1], n: yn }, cabBox,
    ratio: personBox && cabBox ? +((personBox.y1 - personBox.y0) / cabBox.h).toFixed(3) : null,
    note: 'personBox 为深藏青掩码盒（含上衣+裤，可能不含头部肤色）；cabBox 为黄三角列全高扫（檐板顶到基座底）。两者列带不同深（±1.1m @d6 az55）——比值含 ~4% 透视差。',
  };
}

writeFileSync('docs/acceptance/t028/028.3/tools/pixel-quantify3.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
