// T026.5 人车族门 件⑤ 泛化 perf 驱动面循环（spine §5 七件套之五——产品放置路径）：
// 015.10 gate-perf.mjs 同法派生——差异：8 入口（vehicle 域 5 + people 域 3）× 档位
// 1/10/50/100/500；spacing 双轨记档（车辆 6m = truck 全长 ~5.5m+裕度防交叠下限；
// 人物 2.5m = 人肩宽 0.45 展幅 × ~5.5 防交叠带——015.10 spacing 3 草本同法按族体量定档）。
// 预算四线（docs/procedural-assets/representation-runtime.md §九 / 024.5 先例）：
// dc ≤2000 / tri ≤12M / p95 ≤10ms / shadow ≤15% 帧时——vsync 钳制环境以预算账 +
// 同会话相对比较承重（先跑空基线帧判定钳制态）。
// 资源契约三入口（sedan=汽车族代表 / worker=人物族代表 / bicycle=自行车 family 代表）：
// place→clear 10 循环 geometries/textures/programs 逐位 stable + clear 后 objects=0。
// Shadow A/B：件④ 混植主场景同款 26 对象 round-robin（任务书「任一混植场景」）。
// console 双 dump：批前（canary/env/baseline 后）/ 批后（全动作后）各一次全零。
// 环境要求：dev server localhost:5272 + CDP 9339；stdout 纯 JSON、进度走 stderr。
import { writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT_DIR = ROOT + '/docs/acceptance/t026/026.5';
const PORT = 'http://localhost:5272';

const VEHICLES = ['asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_bicycle'];
const PEOPLE = ['asset_people_standing', 'asset_people_walking', 'asset_people_worker'];
const MIXED = [
  'asset_people_standing', 'asset_people_worker',
  'asset_people_standing', 'asset_people_worker',
  'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_bicycle',
  'asset_tree_camphor', 'asset_streetlamp', 'asset_parkbench', 'asset_bike_rack',
];

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`
    (function () {
      window.__t02605plog = [];
      const push = (kind) => (...args) => window.__t02605plog.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t02605prestore = () => window.__t02605plog;
    })()
  `, { awaitPromise: false });

  const run = (expression) => evalJs(expression);
  const progress = (msg) => console.error('[perf] ' + msg);
  const log = {};
  const persist = (stage) => {
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(OUT_DIR + '/gate-perf-raw.json', JSON.stringify({ ...log, stage }, null, 2));
  };

  // ── rAF 健康门（共享浏览器多 tab 环境——015.10 同款墙钟有界检查）──────────────────
  const RAF_HEALTH_JS = `(async () => {
    for (let attempt = 0; attempt < 30; attempt++) {
      const ok = await new Promise((resolve) => {
        let n = 0, last = 0, acc = 0;
        const esc = setTimeout(() => resolve(false), 3000);
        const step = (t) => {
          if (last) { acc += t - last; n++; }
          last = t;
          if (n >= 10) { clearTimeout(esc); resolve(acc / n <= 50); return; }
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
      if (ok) return { ok: true, attempt };
      await new Promise(r => setTimeout(r, 5000));
    }
    return { ok: false, gaveUp: true };
  })()`;
  const healthGate = async (where) => {
    const h = await run(RAF_HEALTH_JS);
    if (!h.ok) throw new Error('[perf] rAF health gate failed at ' + where + ' (tab hidden/throttled 150s) — re-run when browser idle');
    if (h.attempt > 0) progress('rAF health gate ' + where + ': passed after ' + h.attempt + ' wait cycles');
    return h;
  };

  for (let i = 0; i < 60 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  if ((await evalJs(`typeof window.__tree3aPerf`)) !== 'object') throw new Error('__tree3aPerf not ready after 30s');

  log.canary = await run(`(() => {
    const c = document.querySelector('canvas');
    const vw = window.innerWidth, vh = window.innerHeight;
    return { cw: c.clientWidth, ch: c.clientHeight, viewport: [vw, vh], dpr: window.devicePixelRatio, dominant: (c.clientWidth * c.clientHeight) / (vw * vh) };
  })()`);
  log.env = await run(`(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      viewport: [window.innerWidth, window.innerHeight],
      dpr: window.devicePixelRatio,
    };
  })()`);
  progress('canary+env done: ' + JSON.stringify(log.env.gpu));

  // 空基线（vsync 钳制态判定源）
  await healthGate('baseline');
  log.baseline = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.clear();
    await new Promise(r => setTimeout(r, 500));
    const s = await p.sampleFrames(3000);
    return { sample: s, stats: p.stats() };
  })()`);
  log.vsyncClamped = log.baseline.sample.fps < 100; // ~55-60fps 级 = 钳制 → 预算账承重
  progress('baseline fps ' + log.baseline.sample.fps.toFixed(1) + (log.vsyncClamped ? ' (CLAMPED — budget-account weight)' : ' (unclamped — fps resolvable)'));

  // console dump ①（批前——canary/env/baseline 后全零）
  log.consoleBefore = await evalJs('window.__t02605plog');
  persist('before-sweep');

  // ── 8 入口 × 5 档（幂等 place；车辆 spacing 6 / 人物 spacing 2.5）────────────────
  const tiers = [1, 10, 50, 100, 500];
  log.tierRationale = '车辆 spacing 6m（truck 全长 ~5.5m + 裕度防交叠下限）/ 人物 spacing 2.5m（人展幅 ~0.45m 防交叠带）；档位 1/10/50/100/500（任务书口径；500 辆 23×22 网格 ≈132m ⊂ shadow camera ±160 视锥 D29.1；500 人 23 格 ≈55m）';
  log.perAsset = [];
  for (const assetId of [...VEHICLES, ...PEOPLE]) {
    const spacing = VEHICLES.includes(assetId) ? 6 : 2.5;
    const rows = [];
    for (const count of tiers) {
      await healthGate(assetId + '@' + count);
      const r = await run(`(async () => {
        const p = window.__tree3aPerf;
        p.place({ count: ${count}, seedBase: 1, spacing: ${spacing}, jitter: true, assetId: '${assetId}' });
        p.view({});
        await new Promise(r => setTimeout(r, 1200));
        const s = await p.sampleFrames(${count >= 50 ? 4000 : 2500});
        return { count: ${count}, sample: s, stats: p.stats() };
      })()`);
      rows.push(r);
    }
    log.perAsset.push({ assetId, spacing, tiers: rows });
    progress(assetId + ' done (fps@1/10/50/100/500: ' + rows.map((t) => t.sample.fps.toFixed(0)).join('/') + ')');
    persist('sweep:' + assetId);
  }

  // ── 预算四线对账（本批实测口径——最重档 = 全资产全档峰值）─────────────────────────
  const allTiers = log.perAsset.flatMap((a) => a.tiers.map((t) => ({ assetId: a.assetId, ...t })));
  const peak = {
    maxDrawCalls: Math.max(...allTiers.map((t) => t.stats.drawCalls)),
    maxTriangles: Math.max(...allTiers.map((t) => t.stats.triangles)),
    maxP95: Math.max(...allTiers.map((t) => t.sample.p95)),
    minFps: Math.min(...allTiers.map((t) => t.sample.fps)),
  };
  log.budgetCheck = {
    lines: { drawCall: 2000, triangles: 12e6, p95Ms: 10, shadowCostPct: 15 },
    peak,
    drawCallPass: peak.maxDrawCalls <= 2000,
    trianglesPass: peak.maxTriangles <= 12e6,
    p95Pass: peak.maxP95 <= 10,
    note: 'p95 帐以同会话空基线均值为下限参照（vsync 钳制时 p95≈钳制帧时——绝对值判读失效，预算账 dc/tri + 相对比较承重）',
  };
  persist('budget-check');

  // ── 资源契约三入口（sedan / worker / bicycle——三 family 各一代表）────────────────
  log.resourceContract = {};
  for (const assetId of ['asset_sedan', 'asset_people_worker', 'asset_bicycle']) {
    await healthGate('contract:' + assetId);
    log.resourceContract[assetId] = await run(`(async () => {
      const p = window.__tree3aPerf;
      const spacing = ${JSON.stringify(VEHICLES.includes(assetId) ? 6 : 2.5)};
      const marks = [];
      for (let i = 0; i < 10; i++) {
        p.place({ count: 10, seedBase: 1, spacing, jitter: true, assetId: '${assetId}' });
        await new Promise(r => setTimeout(r, 350));
        const mid = p.stats();
        p.clear();
        await new Promise(r => setTimeout(r, 250));
        marks.push({ drawCalls: mid.drawCalls, geometries: mid.geometries, textures: mid.textures, programs: mid.programs, objects: mid.objects });
      }
      await new Promise(r => setTimeout(r, 800));
      const afterClear = p.stats();
      const first = marks[0], last = marks[marks.length - 1];
      const allStable = marks.every((m) => JSON.stringify([m.geometries, m.textures, m.programs, m.objects]) === JSON.stringify([first.geometries, first.textures, first.programs, first.objects]));
      return { afterClearObjects: afterClear.objects, cycles10: { first, last, allCyclesStable: allStable } };
    })()`);
    progress('contract ' + assetId + ' done: stable=' + log.resourceContract[assetId].cycles10.allCyclesStable);
    persist('contract:' + assetId);
  }

  // ── Shadow A/B（件④ 混植主场景同款 26 对象 round-robin——任务书「任一混植场景」）──
  await healthGate('shadowAB');
  log.shadowAB = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.place(${JSON.stringify({ assetIds: MIXED, count: 26, spacing: 5, jitter: false, seedBase: 1 })});
    p.view({ distance: 30, azimuthDeg: 35, elevationDeg: 12 });
    await new Promise(r => setTimeout(r, 1200));
    p.setSunShadow(false);
    await new Promise(r => setTimeout(r, 1500));
    const off = await p.sampleFrames(4000);
    p.setSunShadow(true);
    await new Promise(r => setTimeout(r, 1500));
    const on = await p.sampleFrames(4000);
    const st = p.stats();
    p.clear();
    return { sunShadowOff: off, sunShadowOn: on, stats: st, costPctByFps: +(100 * (1 - (off.fps > 0 ? 0 : 0) - on.fps / off.fps)).toFixed(1), costPctByMean: +(100 * (on.mean - off.mean) / on.mean).toFixed(1) };
  })()`);
  log.shadowAB.verdict = { noDeterioration: log.shadowAB.sunShadowOn.fps >= log.shadowAB.sunShadowOff.fps * 0.85, costPctByMean: log.shadowAB.costPctByMean };
  progress('shadow A/B done: off ' + log.shadowAB.sunShadowOff.fps.toFixed(0) + ' vs on ' + log.shadowAB.sunShadowOn.fps.toFixed(0) + ' (cost ' + log.shadowAB.costPctByMean + '% by mean)');

  await run(`window.__tree3aPerf.clear()`);
  // console dump ②（批后——全动作后全零）
  log.consoleAfter = await evalJs('window.__t02605plog');
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/console-error.perf.txt', log.consoleAfter.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleAfter.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(OUT_DIR + '/console-warn.perf.txt', log.consoleAfter.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleAfter.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  persist('done');
  return {
    canary: log.canary, env: log.env.gpu, baselineFps: +log.baseline.sample.fps.toFixed(1), vsyncClamped: log.vsyncClamped,
    peak: log.budgetCheck.peak, budget: { dc: log.budgetCheck.drawCallPass, tri: log.budgetCheck.trianglesPass, p95: log.budgetCheck.p95Pass },
    contract: Object.fromEntries(Object.entries(log.resourceContract).map(([k, v]) => [k, v.cycles10.allCyclesStable])),
    shadowAB: { off: +log.shadowAB.sunShadowOff.fps.toFixed(1), on: +log.shadowAB.sunShadowOn.fps.toFixed(1), costPctByMean: log.shadowAB.costPctByMean, noDeterioration: log.shadowAB.verdict.noDeterioration },
    consoleBeforeCount: log.consoleBefore.length, consoleAfterCount: log.consoleAfter.length,
  };
};
