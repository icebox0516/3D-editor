// T015.10 A1 像素量测：ortho-levels-<m>.png vs ortho-empty-<m>.png 差分 → 列直方图
// 三簇分段（high 左 / mid 中 / low 右）→ 逐簇像素 bbox w/h + mid/high·lowH·lowW 比率
// （与几何同源实数交叉验证——herb-engineering-baseline.json spanRatio 带对比记档）。
// 帧底 UI 状态条带（~y1065-1072 mount/empty 文字差）以 y<1050 裁除。
// 输出 ortho-levels.json（几何实数 + 像素实数 + 带判定合并表）。
import { readFileSync, writeFileSync } from 'node:fs';
import { readPng } from './pnglite.mjs';

const DIR = 'docs/procedural-assets/probes/herb/out';
const members = ['iris', 'hemerocallis', 'ophiopogon', 'hosta', 'zephyranthes', 'hylotelephium', 'miscanthus', 'coreopsis', 'cosmos'];
// baseline spanRatio 成员带 + familyEnvelope（docs/procedural-assets/baselines/herb-engineering-baseline.json——锁值快照）
const BAND = {
  iris: { mid: [0.8, 1.001], lowH: [1.0, 1.11], lowW: [0.98, 1.55] },
  hemerocallis: { mid: [0.93, 1.01], lowH: [1.01, 1.13], lowW: [1.02, 1.6] },
  ophiopogon: { mid: [0.83, 1.001], lowH: [1.05, 1.11], lowW: [1.1, 1.22] },
  hosta: { mid: [0.66, 1.001], lowH: [0.94, 1.19], lowW: [0.99, 1.52] },
  zephyranthes: { mid: [0.94, 1.001], lowH: [1.03, 1.1], lowW: [0.99, 1.26] },
  hylotelephium: { mid: [0.88, 1.001], lowH: [0.99, 1.001], lowW: [1.03, 1.2] },
  miscanthus: { mid: [0.81, 1.001], lowH: [1.0, 1.32], lowW: [1.0, 1.33] },
  coreopsis: { mid: [0.84, 1.0], lowH: [1.01, 1.51], lowW: [1.03, 1.39] },
  cosmos: { mid: [0.98, 1.001], lowH: [0.98, 1.05], lowW: [0.99, 1.25] },
};
const ENVELOPE = { mid: [0.66, 1.01], lowH: [0.95, 1.51], lowW: [0.98, 1.6] };

const framesLog = JSON.parse(readFileSync(`${DIR}/ortho-levels-frames-log.json`, 'utf-8'));
const geo = framesLog.geometry;
const inBand = (v, [lo, hi]) => v >= lo - 1e-9 && v <= hi + 1e-9;

const out = { method: '几何同源实数（页面动态 import 直读）+ 像素实数（az90/el0 正交等效帧差分三簇分段）双源；带 = herb-engineering-baseline.json spanRatio', members: {} };

for (const m of members) {
  const fg = readPng(readFileSync(`${DIR}/frames/ortho-levels-${m}.png`));
  const empty = readPng(readFileSync(`${DIR}/frames/ortho-empty-${m}.png`));
  const { width: W, height: H, channels: C } = fg;
  const H_EFF = Math.min(H, 1050); // 帧底 UI 状态条带裁除
  const colMask = new Array(W).fill(0);
  const mask = new Uint8Array(W * H_EFF);
  for (let y = 0; y < H_EFF; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * C;
      const dr = fg.data[i] - empty.data[i], dg = fg.data[i + 1] - empty.data[i + 1], db = fg.data[i + 2] - empty.data[i + 2];
      if (Math.sqrt(dr * dr + dg * dg + db * db) > 30) { mask[y * W + x] = 1; colMask[x]++; }
    }
  }
  // 非零列段 → 近邻桥接（<20px 细茎/葶列小断口）→ 按最宽两缺口切三簇
  const runsRaw = [];
  let inRun = false;
  for (let x = 0; x < W; x++) {
    if (colMask[x] > 0 && !inRun) { runsRaw.push([x, x]); inRun = true; }
    else if (colMask[x] > 0 && inRun) runsRaw[runsRaw.length - 1][1] = x;
    else inRun = false;
  }
  const runs = [];
  for (const r of runsRaw) {
    if (runs.length && r[0] - runs[runs.length - 1][1] - 1 < 20) runs[runs.length - 1][1] = r[1];
    else runs.push([...r]);
  }
  if (runs.length < 3) throw new Error(`${m}: 列段簇 ${runs.length} < 3（分段失败）`);
  const gaps = [];
  for (let i = 1; i < runs.length; i++) gaps.push({ i, w: runs[i][0] - runs[i - 1][1] - 1 });
  gaps.sort((a, b) => b.w - a.w);
  const lo = Math.min(gaps[0].i, gaps[1].i), hi = Math.max(gaps[0].i, gaps[1].i);
  const bands = [
    [runs[0][0], runs[lo - 1][1]],
    [runs[lo][0], runs[hi - 1][1]],
    [runs[hi][0], runs[runs.length - 1][1]],
  ];
  const clusters = bands.map(([bx0, bx1], idx) => {
    let y0 = H_EFF, y1 = 0, cnt = 0;
    for (let y = 0; y < H_EFF; y++) for (let x = bx0; x <= bx1; x++) if (mask[y * W + x]) {
      cnt++;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
    return { level: ['high', 'mid', 'low'][idx], xRange: [bx0, bx1], wPx: bx1 - bx0 + 1, hPx: y1 - y0 + 1, maskPx: cnt };
  });
  const px = {
    clusters,
    midH: +(clusters[1].hPx / clusters[0].hPx).toFixed(3),
    lowH: +(clusters[2].hPx / clusters[0].hPx).toFixed(3),
    lowW: +(clusters[2].wPx / clusters[0].wPx).toFixed(3),
  };
  const g = geo[m];
  // 带口径 = baseline spanRatio：mid = span（max(xz)）比 ∥ y 比 同带（oph 基线注「mid xz ⊆ [0.837,0.952]」
  // 与 max 口径实测 0.948 对齐——逐轴值为辅助记档不作带判定）
  const spanOf = (lv) => Math.max(g.levels[lv].xExt, g.levels[lv].zExt);
  const geoRatios = {
    midSpan: +(spanOf('mid') / spanOf('high')).toFixed(3),
    midSpanX: g.span.midSpanX, midSpanZ: g.span.midSpanZ, midSpanY: g.span.midSpanY,
    lowH: g.span.lowH, lowW: g.span.lowW,
  };
  const geoChecks = {
    mid: inBand(geoRatios.midSpan, BAND[m].mid) && inBand(g.span.midSpanY, BAND[m].mid),
    lowH: inBand(g.span.lowH, BAND[m].lowH),
    lowW: inBand(g.span.lowW, BAND[m].lowW),
  };
  out.members[m] = {
    geometry: { levels: g.levels, ratios: geoRatios, band: BAND[m], inBand: geoChecks,
      envelopeIn: { mid: inBand(geoRatios.midSpan, ENVELOPE.mid) && inBand(g.span.midSpanY, ENVELOPE.mid), lowH: inBand(g.span.lowH, ENVELOPE.lowH), lowW: inBand(g.span.lowW, ENVELOPE.lowW) } },
    pixel: px,
    pxVsGeoDelta: {
      midH: +(px.midH - geoRatios.midSpanY).toFixed(3),
      lowH: +(px.lowH - geoRatios.lowH).toFixed(3),
      lowW: +(px.lowW - geoRatios.lowW).toFixed(3),
    },
  };
  console.log(m.padEnd(14),
    'geo mid', geoRatios.midSpanX + '/' + geoRatios.midSpanZ + '/' + geoRatios.midSpanY, 'lowH', geoRatios.lowH, 'lowW', geoRatios.lowW,
    '| px midH', px.midH, 'lowH', px.lowH, 'lowW', px.lowW,
    '| clusters', clusters.map((c) => `${c.level}:${c.wPx}x${c.hPx}`).join(' '),
    '| band', Object.entries(geoChecks).filter(([, v]) => !v).map(([k]) => k + ' OUT!').join(',') || 'all-in');
}
writeFileSync(`${DIR}/ortho-levels.json`, JSON.stringify(out, null, 1));
console.log('written', `${DIR}/ortho-levels.json`);
