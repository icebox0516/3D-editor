// 精扫：① arch-through el2 帧 cx 剖面洞高 + y575 行洞宽（拱洞轮廓像素读向——
// 绝对比透视标定不足不承重，量级承证）；② az90-side y440-470 栏板带望柱暗谷。
import { readFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';
const lum = (f, x, y) => { const [r, g, b] = f.get(x, y); return 0.2126*r + 0.7152*g + 0.0722*b; };
const out = {};

// ① arch-through 拱洞轮廓
{
  const f = decodePng(readFileSync('docs/acceptance/t028/028.6/frames/identity-arch-through-az90.png'));
  // 列剖面 cx = 860..1060 每 50px 取一列，找暗(石)-亮(洞)-暗(石) 边界
  const cols = {};
  for (const cx of [860, 910, 960, 1010, 1060]) {
    let top = null, bot = null;
    for (let y = 500; y <= 660; y++) {
      const v = lum(f, cx, y);
      if (top === null && v > 190) { top = y; }
      if (top !== null && v < 170) { bot = y - 1; break; }
    }
    cols[`cx${cx}`] = { holeTop: top, holeBottom: bot === null ? null : bot, heightPx: top !== null && bot !== null ? bot - top + 1 : null };
  }
  // 行剖面 y = 545..605 每 15 行，找左右洞边（亮段两端）
  const rows = {};
  for (const y of [545, 560, 575, 590, 605]) {
    let lo = null, hi = null;
    for (let x = 600; x <= 1350; x++) {
      const v = lum(f, x, y);
      if (v > 190) { if (lo === null) lo = x; hi = x; }
    }
    // 连续性过滤：中央最大亮段（去桥外天空）——用暗石带边界：从中心向外找第一个暗(>30px 宽)带
    let run = 0, mid = Math.round((lo + hi) / 2);
    // 从 mid 向两侧扩展亮段
    let ml = mid, mr = mid;
    while (ml > 600 && lum(f, ml - 1, y) > 175) ml--;
    while (mr < 1350 && lum(f, mr + 1, y) > 175) mr++;
    rows[`y${y}`] = { brightLo: lo, brightHi: hi, midSpan: [ml, mr], widthPx: mr - ml + 1 };
  }
  out.archHole = { cols, rows };
}

// ② az90-side 望柱暗谷（栏板带 y440–470）
{
  const f = decodePng(readFileSync('docs/acceptance/t028/028.6/frames/identity-az90-side.png'));
  const scan = (y0) => {
    const prof = [];
    for (let x = 620; x <= 1330; x += 2) {
      let s = 0, c = 0;
      for (let y = y0; y < y0 + 24; y += 4) { s += lum(f, x, y); c++; }
      prof.push({ x, v: s / c });
    }
    const mean = prof.reduce((s, p) => s + p.v, 0) / prof.length;
    const valleys = [];
    let i = 0;
    while (i < prof.length) {
      if (prof[i].v < mean - 25) {
        let j = i, minIdx = i;
        while (j < prof.length && prof[j].v < mean - 25) { if (prof[j].v < prof[minIdx].v) minIdx = j; j++; }
        valleys.push({ x: prof[minIdx].x, v: +prof[minIdx].v.toFixed(1), w: (j - i) * 2 });
        i = j;
      } else i++;
    }
    return { mean: +mean.toFixed(1), valleys: valleys.map((v) => `${v.x}(${v.v},w${v.w})`) };
  };
  out.panelBandScan = { y440: scan(440), y460: scan(460) };
}
console.log(JSON.stringify(out, null, 2));
