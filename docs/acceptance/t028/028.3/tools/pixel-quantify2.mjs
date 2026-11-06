// T028.3 Step 3b 像素量化二轮：
//   ① 人锚比例像素裁定（VLM 两帧目测分歧 0.22–0.33 vs 0.42–0.56——spine §4 以像素为准）：
//      scale-two-people.png 三掩码 bbox（柜灰族/工人荧光绿上衣/行人深蓝上衣），
//      h人/h柜 应 ≈ 1.68/1.96 = 0.857（±透视修正带 0.78–0.93）
//   ② az90-door「镜面感」材质仲裁：门面中央条带高光像素簇统计——镜面高光 = 小而亮的
//      聚集簇（lum>240）；哑光渐变 = 无簇、平滑明暗过渡
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const F = 'docs/acceptance/t028/028.3/frames';
const out = {};
const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const inVp = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

// ── ① 人锚比例（三掩码 bbox 高度比）──
{
  const img = decodePng(readFileSync(`${F}/scale-two-people.png`));
  const W = img.width, H = img.height;
  const boxes = { cabinet: null, greenShirt: null, blueShirt: null };
  for (let y = 130; y < 1005; y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const [r, g, b] = img.get(x, y);
    const put = (k) => {
      const bx = boxes[k] ?? (boxes[k] = { x0: 1e9, x1: -1, y0: 1e9, y1: -1, n: 0 });
      bx.x0 = Math.min(bx.x0, x); bx.x1 = Math.max(bx.x1, x);
      bx.y0 = Math.min(bx.y0, y); bx.y1 = Math.max(bx.y1, y); bx.n++;
    };
    // 柜：电气灰族（近中性、中高亮）
    if (Math.abs(r - g) <= 8 && Math.abs(g - b) <= 8 && lum(r, g, b) > 130 && lum(r, g, b) < 225) put('cabinet');
    // 工人荧光绿上衣：g 显著主导
    if (g > r + 25 && g > b + 35 && g > 110) put('greenShirt');
    // 行人深蓝上衣：b 主导且偏暗
    if (b > r + 20 && b >= g + 8 && lum(r, g, b) < 120 && b > 45) put('blueShirt');
  }
  const hgt = (bx) => (bx && bx.n > 40 ? bx.y1 - bx.y0 : null);
  const cab = hgt(boxes.cabinet), green = hgt(boxes.greenShirt), blue = hgt(boxes.blueShirt);
  // 人物掩码只覆盖上衣（头顶到脚的全高需扩展：以掩码列为中心向上/向下扫描至背景断）
  const personFullHeight = (bx) => {
    if (!bx || bx.n < 40) return null;
    const cx = Math.round((bx.x0 + bx.x1) / 2);
    let top = bx.y0, bottom = bx.y1;
    // 向上扫：头顶（皮肤/头发暗色或任何非天空非灰地像素）
    for (let y = bx.y0; y > 130; y--) {
      const [r, g, b] = img.get(cx, y);
      const l = lum(r, g, b);
      const isSky = b > r + 8 && b > g + 8 && l > 170;
      if (isSky) break;
      top = y;
    }
    // 向下扫：脚底（到地面绿灰族）
    for (let y = bx.y1; y < 1005; y++) {
      const [r, g, b] = img.get(cx, y);
      const isGround = Math.abs(g - r) <= 18 && g >= b && lum(r, g, b) > 95 && g > 80;
      const dark = lum(r, g, b) < 60;
      if (isGround && !dark) { bottom = y - 1; break; }
      bottom = y;
    }
    return { shirtBox: [bx.x0, bx.y0, bx.x1, bx.y1], full: [top, bottom], h: bottom - top };
  };
  const greenFull = personFullHeight(boxes.greenShirt);
  const blueFull = personFullHeight(boxes.blueShirt);
  out.humanAnchor = {
    cabinetBox: boxes.cabinet ? [boxes.cabinet.x0, boxes.cabinet.y0, boxes.cabinet.x1, boxes.cabinet.y1] : null,
    cabinetPx: boxes.cabinet?.n ?? 0, cabinetH: cab,
    greenShirt: greenFull, blueShirt: blueFull,
    ratioGreen: greenFull?.h && cab ? +(greenFull.h / cab).toFixed(3) : null,
    ratioBlue: blueFull?.h && cab ? +(blueFull.h / cab).toFixed(3) : null,
    expected: 1.68 / 1.96,
    band: [0.78, 0.93],
  };
}

// ── ② 门面高光仲裁（az90-door：镜面高光簇 vs 平滑渐变）──
{
  const img = decodePng(readFileSync(`${F}/identity-az90-door.png`));
  const W = img.width, H = img.height;
  // 门面灰族像素集合（排除警示黄/白牌/百叶深色/基座）——取电气灰族最大连通带的行带
  let greyMinY = 1e9, greyMaxY = -1, minX = 1e9, maxX = -1, n = 0;
  for (let y = 130; y < 1005; y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const [r, g, b] = img.get(x, y);
    if (Math.abs(r - g) <= 9 && Math.abs(g - b) <= 9 && lum(r, g, b) > 110 && lum(r, g, b) < 235) {
      greyMinY = Math.min(greyMinY, y); greyMaxY = Math.max(greyMaxY, y);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); n++;
    }
  }
  // 门面板面 = 灰族 bbox 中央区（避开百叶/警示）
  const cy = Math.round((greyMinY + greyMaxY) / 2);
  let hi = 0, hiClusterMax = 0, run = 0, total = 0, sl = 0;
  const lums = [];
  for (let x = minX + 4; x < maxX - 4; x++) {
    const [r, g, b] = img.get(x, cy);
    const l = lum(r, g, b);
    lums.push(Math.round(l)); sl += l; total++;
    if (l > 238) { hi++; run++; hiClusterMax = Math.max(hiClusterMax, run); } else run = 0;
  }
  // 平滑度：相邻像素亮度差绝对值的中位数（镜面高光有陡边；哑光渐变平滑）
  let sd = 0;
  for (let i = 1; i < lums.length; i++) sd += Math.abs(lums[i] - lums[i - 1]);
  out.doorGloss = {
    scanRow: cy, samples: total, meanLum: +(sl / total).toFixed(1),
    hiPixels: hi, hiPct: +(100 * hi / total).toFixed(2),
    maxHiRun: hiClusterMax,
    meanAdjacentDelta: +(sd / Math.max(1, lums.length - 1)).toFixed(2),
    profile: lums.filter((_, i) => i % 8 === 0),
    verdict: hi === 0 ? 'NO-SPEC-HIGHLIGHT (matte gradient)' : hiPct => hiPct < 1 ? 'MINOR' : 'SPECULAR-LIKE',
  };
  out.doorGloss.verdict = out.doorGloss.hiPixels === 0 ? 'NO-SPEC-HIGHLIGHT (matte gradient)'
    : (out.doorGloss.hiPct < 1 && out.doorGloss.maxHiRun < 6 ? 'NEGLIGIBLE-HIGHLIGHT' : 'SPECULAR-LIKE');
}

writeFileSync('docs/acceptance/t028/028.3/tools/pixel-quantify2.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
