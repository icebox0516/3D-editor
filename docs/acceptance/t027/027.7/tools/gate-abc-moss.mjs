// T027.7 族门 件③ _moss 苔覆位五数据点横照 v3（覆位语境链族级收口——任务书
// family-specific① 苔覆位部分）。
// 【v1→v3 记档】v1/v2 失效根因已定位：place({preset}) 后渲染侧 moss 桶装配存在
// 竞态（画面恒 default——五轮诊断 _diag2–6：重载绕开亦失效、600ms–6s 稳定、
// 非时序非缓存）；**修复 = place 后按 027.1 visual-batch 同款 pressHome**（Home
// 全景键 focusAll 保方向重对焦距——触发渲染侧重装配；_diag6 决定性验证：加
// Home 后单卡 moss 苔绿 4198px 逐位复现）。027.1–027.6 所有 moss 帧均含 Home
// 链故从未触发。桶装配竞态本体报主代理裁定位（本工具只取证不修 src）。
// 五数据点（各成员已验方向不重跑——族级只做同框读数记录 + 像素量化）：
//   garden_rock/moss 下部带 ∥ field_rock/moss 上部带 ∥ deadwood/decayed 上面
//   梯度带 ∥ stepping_stone/moss 踩踏排除带（顶视径向）∥ rockery/moss 石缝
//   富集带（垂直剖面非单调）。
// 量化（本地像素工具——视觉模型仅导航）：同 seed 同机位 default/card 双帧差分：
//   ① 掩码 |ΔRGB|>40（苔覆变化像素——背景自动零差剔除）② 苔绿性验证（掩码处
//   (G−R)+(G−B)/2 均值）③ 垂直 10 段剖面 ④ stepping 顶视径向 6 段剖面（中央
//   排除）⑤ 方向读数自动初判（主代理终审）。
// 环境要求：dev server localhost:5274 + CDP 9340。
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { cropCanvas, composeGrid, writePng, decodePng } from './gate-abc-png.mjs';

const ROOT = process.cwd().replace(/\\/g, '/').replace(/\/docs\/acceptance\/t027\/027.7\/tools$/, '');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const FRAME_DIR = OUT + '/frames/_moss';

const POINTS = [
  { key: 'garden_rock', id: 'asset_garden_rock', slot: 0, card: 'moss', dist: 5, el: 12, az: 35, datum: '下部带', expect: 'vertical-down' },
  { key: 'field_rock', id: 'asset_field_rock', slot: 2, card: 'moss', dist: 2.2, el: 12, az: 35, datum: '上部带', expect: 'vertical-up' },
  { key: 'deadwood', id: 'asset_deadwood', slot: 0, card: 'decayed', dist: 3.2, el: 12, az: 90, datum: '上面梯度带', expect: 'gradient' },
  { key: 'stepping_stone', id: 'asset_stepping_stone', slot: 0, card: 'moss', dist: 2.5, el: 62, az: 25, datum: '踩踏排除带', expect: 'radial-exclusion' },
  { key: 'rockery', id: 'asset_rockery', slot: 0, card: 'moss', dist: 7, el: 20, az: 35, datum: '石缝富集带', expect: 'seam-multipeak' },
];

function quantify(mossImg, baseImg, rect, expect) {
  const m = cropCanvas(mossImg, rect);
  const b = cropCanvas(baseImg, rect);
  const W = m.w, H = m.h;
  let maskCount = 0, greenSum = 0;
  const vBins = new Array(10).fill(0);
  const maskIdx = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const [mr, mg, mb] = m.get(x, y);
    const [br, bg, bb] = b.get(x, y);
    const d = Math.sqrt((mr - br) ** 2 + (mg - bg) ** 2 + (mb - bb) ** 2);
    if (d > 40) {
      maskCount++;
      greenSum += ((mg - mr) + (mg - mb)) / 2;
      vBins[Math.min(9, Math.floor((y / H) * 10))]++;
      maskIdx.push([x, y]);
    }
  }
  let cx = 0, cy = 0, rMax = 0;
  if (maskCount > 0) { for (const [x, y] of maskIdx) { cx += x; cy += y; } cx /= maskCount; cy /= maskCount; for (const [x, y] of maskIdx) rMax = Math.max(rMax, Math.hypot(x - cx, y - cy)); }
  const rBins = new Array(6).fill(0);
  for (const [x, y] of maskIdx) {
    const rn = rMax > 0 ? Math.hypot(x - cx, y - cy) / rMax : 0;
    rBins[Math.min(5, Math.floor(rn * 6))]++;
  }
  const nz = vBins.map((v) => +(maskCount > 0 ? v / maskCount : 0).toFixed(4));
  const rz = rBins.map((v) => +(maskCount > 0 ? v / maskCount : 0).toFixed(4));
  const topHalf = +nz.slice(0, 5).reduce((a, c) => a + c, 0).toFixed(4);
  const botHalf = +nz.slice(5).reduce((a, c) => a + c, 0).toFixed(4);
  let autoReading;
  if (expect === 'radial-exclusion') {
    const inner = rz.slice(0, 2).reduce((a, c) => a + c, 0), outer = rz.slice(3).reduce((a, c) => a + c, 0);
    autoReading = inner < outer * 0.7 ? `radial-exclusion-ok（内圈 ${inner.toFixed(3)} < 外圈×0.7 ${(outer * 0.7).toFixed(3)}——踏面中央排除/边缘富集）` : `radial-exclusion-WEAK（内 ${inner.toFixed(3)} vs 外 ${outer.toFixed(3)}）`;
  } else if (expect === 'vertical-down') {
    autoReading = botHalf > topHalf * 1.3 ? `vertical-down-ok（下半 ${botHalf.toFixed(3)} > 上半×1.3 ${(topHalf * 1.3).toFixed(3)}）` : `vertical-down-WEAK（下 ${botHalf.toFixed(3)} vs 上 ${topHalf.toFixed(3)}）`;
  } else if (expect === 'vertical-up') {
    autoReading = topHalf > botHalf * 1.3 ? `vertical-up-ok（上半 ${topHalf.toFixed(3)} > 下半×1.3 ${(botHalf * 1.3).toFixed(3)}）` : `vertical-up-WEAK（上 ${topHalf.toFixed(3)} vs 下 ${botHalf.toFixed(3)}）`;
  } else if (expect === 'gradient') {
    let mono = true;
    for (let i = 1; i < 10; i++) if (nz[i] > nz[i - 1] + 0.03) { mono = false; break; }
    autoReading = mono ? 'gradient-ok（剖面自上而下单调衰减——上面富集 → 底面近零）' : 'gradient-WEAK（剖面非单调——az90 混合读向主代理终审）';
  } else {
    let peaks = 0;
    for (let i = 1; i < 9; i++) if (nz[i] > nz[i - 1] && nz[i] > nz[i + 1] && nz[i] > 0.08) peaks++;
    autoReading = peaks >= 2 ? `seam-multipeak-ok（垂直剖面局部峰×${peaks}——缝网络非单带）` : `seam-multipeak-WEAK（峰×${peaks}——缝位富集主代理终审）`;
  }
  return { maskRatio: +(maskCount / (W * H)).toFixed(5), mossGreenness: +(maskCount > 0 ? greenSum / maskCount : 0).toFixed(2), verticalProfile: nz, radialProfile: rz, topHalf, bottomHalf: botHalf, autoReading };
}

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await sleep(1000);
  }

  await evalJs(`(() => {
    window.__t0277MossLog = [];
    const push = (k) => (...a) => window.__t0277MossLog.push(k + ':' + a.map(String).join(' '));
    window.__t0277MossOrigE = console.error; window.__t0277MossOrigW = console.warn;
    console.error = push('error'); console.warn = push('warn');
  })()`, { awaitPromise: false });

  const canary = await evalJs(`(() => {
    const main = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * b.clientHeight)[0];
    const r = main.getBoundingClientRect();
    return { client: [main.clientWidth, main.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const seedMap = await evalJs(`
    (async () => {
      const sf = await import('/src/domain/assets/shapeFamily.ts');
      const pts = ${JSON.stringify(POINTS.map((p) => ({ key: p.key, slot: p.slot })))};
      const out = {};
      for (const p of pts) {
        let base = null;
        for (let b = 1; b < 20000; b++) {
          if (sf.shapeSlotOf(b, 6) === p.slot) { base = b; break; }
        }
        out[p.key] = base;
      }
      return out;
    })()
  `);

  mkdirSync(FRAME_DIR, { recursive: true });
  const results = [];
  for (const p of POINTS) {
    await evalJs(`window.__tree3aPerf.view({ distance: ${p.dist}, azimuthDeg: ${p.az}, elevationDeg: ${p.el} })`);
    await evalJs('window.__tree3aPerf.freezeTime(25)');
    await sleep(600);
    // default 基帧（place → Home 修复链）
    const placedB = await evalJs(`window.__tree3aPerf.place({ assetId: '${p.id}', count: 1, seedBase: ${seedMap[p.key]}, jitter: false })`);
    await sleep(1500);
    await pressHome();
    await sleep(1200);
    const baseFile = `${FRAME_DIR}/base-${p.key}.png`;
    await screenshot(baseFile);
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(400);
    // 卡帧（同 seed 同机位——place(preset) → Home 修复链）
    const placedM = await evalJs(`window.__tree3aPerf.place({ assetId: '${p.id}', count: 1, seedBase: ${seedMap[p.key]}, preset: '${p.card}', jitter: false })`);
    await sleep(1500);
    await pressHome();
    await sleep(1200);
    const mossFile = `${FRAME_DIR}/moss-${p.key}.png`;
    await screenshot(mossFile);
    const st = await evalJs('window.__tree3aPerf.stats()');
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(300);

    const q = quantify(decodePng(readFileSync(mossFile)), decodePng(readFileSync(baseFile)), canary.rect, p.expect);
    results.push({ ...p, seedBase: seedMap[p.key], placedDefault: placedB, placedCard: placedM, stats: st, files: { card: mossFile.replace(OUT + '/', ''), base: baseFile.replace(OUT + '/', '') }, quant: q });
  }

  const consoleLog = await evalJs('(function(){ console.error = window.__t0277MossOrigE; console.warn = window.__t0277MossOrigW; return window.__t0277MossLog })()');

  const cellOf = (key, w = 620) => {
    const img = decodePng(readFileSync(`${FRAME_DIR}/moss-${key}.png`));
    const c = cropCanvas(img, canary.rect);
    const h = Math.round(w * c.h / c.w);
    const rgb = Buffer.alloc(w * h * 3);
    for (let y = 0; y < h; y++) {
      const sy = Math.min(c.h - 1, Math.round(y * c.h / h));
      for (let x = 0; x < w; x++) {
        const sx = Math.min(c.w - 1, Math.round(x * c.w / w));
        const [r, g, b] = c.get(sx, sy);
        const i = (y * w + x) * 3;
        rgb[i] = r; rgb[i + 1] = g; rgb[i + 2] = b;
      }
    }
    return { w, h, get: (x, y) => [rgb[(y * w + x) * 3], rgb[(y * w + x) * 3 + 1], rgb[(y * w + x) * 3 + 2]] };
  };
  writePng(`${FRAME_DIR}/moss-5points-sheet.png`, composeGrid(POINTS.map((p) => cellOf(p.key)), 3));

  const result = {
    canary,
    method: '双帧差分（同 seed 同机位 default/card）+ pressHome 修复链（v1/v2 竞态记档见工具头注释）；掩码 |ΔRGB|>40 + 垂直 10 段/径向 6 段剖面',
    points: results,
    sheet: 'frames/_moss/moss-5points-sheet.png',
    consoleLog,
  };
  writeFileSync(OUT + '/gate-abc-moss.result.json', JSON.stringify(result, null, 2));
  return {
    canary,
    points: results.map((r) => ({ key: r.key, datum: r.datum, card: r.card, seedBase: r.seedBase, maskRatio: r.quant.maskRatio, greenness: r.quant.mossGreenness, topHalf: r.quant.topHalf, bottomHalf: r.quant.bottomHalf, radial: r.quant.radialProfile, reading: r.quant.autoReading })),
    consoleLog,
  };
};
