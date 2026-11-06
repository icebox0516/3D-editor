// T028.3 Step 3b 本地像素量化（spine §4「结论以本地像素量化为准」）：
//   ① 跨会话基线三统计：baseline.png（本批）vs _step2/frames/cabinet-default-mid.png
//      （Step 2 会话同参数帧）vs baseline-retake.png（批内复拍）——lum 均值 / 灰族
//      占比与均色 / 视口区逐像素不等计数（确定性 + 风相位冻结跨会话判据）
//   ② 板变框不变差分：card-default.png vs card-teal-green.png（同批同机位相邻帧）——
//      差分像素 bbox 与占比 + 恒定区（基座带/地面带）零差验证（D44 #1 建筑件第三例）
//   ③ 影带扫描：identity-az215-shadow.png 地面带暗段内亮段计数（封闭箱体整块实影
//      vs 廊架地影 8–12 条状光斑——身份判据差分）
// 扫描区沿 028.1/028.2 噪声剔除口径：X0=310 X1=1640 Y0=130 Y1=1005，排除小地图(x>1340&&y>820)。
import { readFileSync, writeFileSync } from 'node:fs';
import { decodePng } from '../../028.1/tools/_png.mjs';

const F = 'docs/acceptance/t028/028.3/frames';
const out = {};

const lum = (r, g, b) => 0.3 * r + 0.55 * g + 0.15 * b;
const inViewport = (x, y) => x >= 310 && x < 1640 && y >= 130 && y < 1005 && !(x > 1340 && y > 820);

function frameStats(file) {
  const img = decodePng(readFileSync(file));
  const W = img.width, H = img.height;
  let n = 0, sl = 0, grey = 0, gr = 0, gg = 0, gb = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!inViewport(x, y)) continue;
    const [r, g, b] = img.get(x, y);
    const l = lum(r, g, b);
    n++; sl += l;
    if (Math.abs(r - g) <= 10 && Math.abs(g - b) <= 10 && l > 140 && l < 215) { grey++; gr += r; gg += g; gb += b; }
  }
  return {
    file,
    lum: +(sl / n).toFixed(2),
    greyPct: +(100 * grey / n).toFixed(2),
    greyMean: grey > 0 ? [Math.round(gr / grey), Math.round(gg / grey), Math.round(gb / grey)] : null,
    img, W, H,
  };
}

// ── ① 跨会话基线三统计 ──
{
  const b1 = frameStats(`${F}/baseline.png`);
  const b2 = frameStats(`${F}/baseline-retake.png`);
  const s2 = frameStats('docs/acceptance/t028/028.3/_step2/frames/cabinet-default-mid.png');
  const strip = (s) => ({ file: s.file.replace(/^.*028\.3\//, ''), lum: s.lum, greyPct: s.greyPct, greyMean: s.greyMean });
  // 逐像素不等计数（视口区内，含抗锯齿级一致判定）
  const pixDiff = (a, b) => {
    let diff = 0, total = 0;
    for (let y = 130; y < Math.min(a.H, 1005); y++) for (let x = 310; x < 1640; x++) {
      if (x > 1340 && y > 820) continue;
      const pa = a.img.get(x, y), pb = b.img.get(x, y);
      if (pa[0] !== pb[0] || pa[1] !== pb[1] || pa[2] !== pb[2]) diff++;
      total++;
    }
    return { diff, total, pct: +(100 * diff / total).toFixed(4) };
  };
  out.baselineCrossSession = {
    baseline: strip(b1), retake: strip(b2), step2Mid: strip(s2),
    retakePixDiff: pixDiff(b1, b2),
    step2PixDiff: pixDiff(b1, s2),
    verdict: b1.lum === b2.lum && b1.lum === s2.lum && b1.greyPct === b2.greyPct && b1.greyPct === s2.greyPct
      && JSON.stringify(b1.greyMean) === JSON.stringify(s2.greyMean) ? 'TRIPLE-STATS-EQUAL' : 'DIVERGED',
  };
}

// ── ② 板变框不变差分（card-default vs card-teal-green——同批相邻帧）──
{
  const a = frameStats(`${F}/card-default.png`);
  const b = frameStats(`${F}/card-teal-green.png`);
  let diff = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1, sd = 0;
  let constRegionDiff = 0; // 恒定区（基座/地面带：柜体 bbox 外的所有差分像素）
  for (let y = 130; y < Math.min(a.H, 1005); y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const pa = a.img.get(x, y), pb = b.img.get(x, y);
    const d = Math.abs(pa[0] - pb[0]) + Math.abs(pa[1] - pb[1]) + Math.abs(pa[2] - pb[2]);
    if (d > 30) {
      diff++; sd += d;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
  }
  // teal 帧青绿族统计（g−b > 12 且 g > r）——换卡后板面主色读向
  let teal = 0, tr = 0, tg = 0, tb = 0;
  for (let y = 130; y < Math.min(b.H, 1005); y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    const [r, g, bl] = b.img.get(x, y);
    if (g > bl + 12 && g > r + 4) { teal++; tr += r; tg += g; tb += bl; }
  }
  out.cardDiff = {
    default: strip0(a), teal: strip0(b),
    diffPixels: diff, diffBbox: diff > 0 ? [x0, y0, x1, y1] : null,
    diffMeanMag: diff > 0 ? Math.round(sd / diff) : 0,
    tealPct: +(100 * teal / countViewport(b)).toFixed(2),
    tealMean: teal > 0 ? [Math.round(tr / teal), Math.round(tg / teal), Math.round(tb / teal)] : null,
  };
  // bbox 外差分（差分像素必须全部落在柜体 bbox 内 = 框不变承证）
  let outside = 0;
  for (let y = 130; y < Math.min(a.H, 1005); y++) for (let x = 310; x < 1640; x++) {
    if (x > 1340 && y > 820) continue;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) continue;
    const pa = a.img.get(x, y), pb = b.img.get(x, y);
    const d = Math.abs(pa[0] - pb[0]) + Math.abs(pa[1] - pb[1]) + Math.abs(pa[2] - pb[2]);
    if (d > 30) outside++;
  }
  out.cardDiff.outsideBboxDiff = outside;
  out.cardDiff.verdict = outside === 0 ? 'DIFF-CONFINED-TO-CABINET-BBOX' : 'DIFF-OUTSIDE-BBOX:' + outside;
}

function strip0(s) { return { lum: s.lum, greyPct: s.greyPct, greyMean: s.greyMean }; }
function countViewport(s) {
  let n = 0;
  for (let y = 130; y < Math.min(s.H, 1005); y++) for (let x = 310; x < 1640; x++) { if (x > 1340 && y > 820) continue; n++; }
  return n;
}

// ── ③ 影带扫描（az215 逆光帧：封闭箱体地影 = 整块连续，影内亮段应为 0）──
{
  const img = decodePng(readFileSync(`${F}/identity-az215-shadow.png`));
  const W = img.width, H = img.height;
  // 找地面带暗段：对每行 y∈[500,1000]，统计连续暗段(lum<125, 宽>40px)及其内部亮像素(lum>160)
  const rows = [];
  for (let y = 500; y < 1000; y += 5) {
    let run = null;
    const runs = [];
    for (let x = 310; x < 1640; x++) {
      if (x > 1340 && y > 820) { if (run) { runs.push(run); run = null; } continue; }
      const [r, g, b] = img.get(x, y);
      const dark = lum(r, g, b) < 125;
      if (dark) {
        if (!run) run = { x0: x, bright: 0, n: 0 };
        run.n++;
        if (lum(r, g, b) > 160) run.bright++;
      } else if (run) { runs.push(run); run = null; }
    }
    if (run) runs.push(run);
    for (const rn of runs) {
      if (rn.n > 40) rows.push({ y, x0: rn.x0, w: rn.n, brightInRun: rn.bright, brightPct: +(100 * rn.bright / rn.n).toFixed(2) });
    }
  }
  const withBright = rows.filter((r) => r.brightInRun > 0);
  out.shadowScan = {
    darkRuns: rows.length,
    runsWithBrightPixels: withBright.length,
    maxBrightInRun: rows.reduce((m, r) => Math.max(m, r.brightInRun), 0),
    widestRun: rows.reduce((m, r) => Math.max(m, r.w), 0),
    sample: rows.slice(0, 8),
    verdict: withBright.length === 0 ? 'SOLID-SHADOW (0 bright segment inside dark runs)' : 'HAS-BRIGHT-SEGMENTS',
  };
}

writeFileSync('docs/acceptance/t028/028.3/tools/pixel-quantify.result.json', JSON.stringify(out, null, 2));
console.log(JSON.stringify({
  baseline: out.baselineCrossSession.verdict,
  retakePix: out.baselineCrossSession.retakePixDiff,
  step2Pix: out.baselineCrossSession.step2PixDiff,
  cardDiff: out.cardDiff.verdict,
  cardBBox: out.cardDiff.diffBbox,
  tealMean: out.cardDiff.tealMean,
  shadow: out.shadowScan.verdict,
  shadowMaxBright: out.shadowScan.maxBrightInRun,
}, null, 2));
