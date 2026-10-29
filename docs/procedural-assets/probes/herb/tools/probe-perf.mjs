// T015.10 地被/草本族族门 ⑤ 泛化 perf 驱动面循环（spine §5 / D46 七件套之五——
// 产品放置路径；T014.13 gate-perf.mjs 派生，差异仅资产清单换 9 个 asset_herb_*
// 〔全族恰 [default, foliage] 双卡——place 不传 preset 即默认卡不落盘〕）：
// 9 草本成员 × 档位 50/200/500/1000/2000（**herb 体量定档记档**：0.15–1.8m 小体量
// 族 vs 灌木 spacing 12——spacing 3 = miscanthus 最大丛宽 1.58m 防交叠下限；
// 2000 棵 45×45 ≈ 132m ⊂ 太阳 shadow camera ±160 视锥（D29.1 冻结）；地被成毯
// 密植谱位上探一档至 2000——014.13 先例 1000 上按族体量外扩）；帧采样 5000ms。
// 资源契约三条（代表成员——谱位按探针① 实数定档：hemerocallis = 族内 High 最大
// 面 1470 / miscanthus = 体量最大端 1.2-1.8m 双层株型 + Low 管降档构型 /
// hylotelephium = scapeClosesAtAlt=false 管保留例外行双卡代表）+ Shadow A/B
// （hemerocallis 1000 棵——最大面成员 ∥ D4 阴影偏移观感首提成员）。
// 环境钳制应对沿 T013.9/014.13 既例：空基线判定 vsync 钳制态——若被钳（rAF
// ~55fps 级）则 fps 分辨力不可用，预算账（dc ≤2000 / tri ≤12M）+ 同会话相对
// 比较承重，如实记档。产物即时落盘（perf-raw.json / perf-run.log / console 双
// dump txt）；stdout 纯 JSON、进度走 stderr。
// 环境要求：dev server localhost:5173 + CDP 9333。
import { writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT_DIR = ROOT + '/docs/procedural-assets/probes/herb/out';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510logp = [];
      const push = (kind) => (...args) => window.__t01510logp.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t01510restorep = () => { console.error = origError; console.warn = origWarn; return window.__t01510logp; };
    })()
  `, { awaitPromise: false });

  const run = (expression) => evalJs(expression);
  const progress = (msg) => console.error('[perf] ' + msg);
  const log = {};
  const persist = (stage) => {
    mkdirSync(OUT_DIR, { recursive: true });
    writeFileSync(OUT_DIR + '/perf-raw.json', JSON.stringify({ ...log, stage }, null, 2));
  };

  // ── rAF 健康门（共享浏览器多 tab 环境：兄弟探针开新 tab 会把本 tab 挤到
  //    后台 → rAF 挂起/节流 → sampleFrames 无墙钟截窗会永久挂起。采样前先做
  //    墙钟有界健康检查（≥10 帧 @ ≤3000ms 墙钟且均值 dt ≤ 50ms ≈ ≥20fps），
  //    不健康则轮询等待至多 150s，仍不健康抛错重跑——防止假数据/死挂）──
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

  // ── 句柄就位等待（headless 下 bootstrap 慢于导航等待——金丝雀前置）──
  for (let i = 0; i < 60 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  if ((await evalJs(`typeof window.__tree3aPerf`)) !== 'object') throw new Error('__tree3aPerf not ready after 30s');

  // 金丝雀：主视口 canvas 尺寸 ≈ 视口（错绑小地图即弃用——threejs-debugging 纪律）
  log.canary = await run(`(() => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.width, h: c.height, client: [c.clientWidth, c.clientHeight],
    })).sort((a, b) => (b.w * b.h) - (a.w * a.h));
    const main = canvases[0] || null;
    return {
      viewport: [vw, vh], dpr: window.devicePixelRatio,
      canvases,
      mainCanvasAreaPct: main ? +(main.w * main.h / (vw * vh) * 100).toFixed(1) : 0,
      mainCanvasIsDominant: main ? (main.w * main.h >= 0.6 * vw * vh) : false,
    };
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

  // 基线（空场景——vsync 钳制状态判定源：~55fps 级 = fps 分辨力不可用，预算账承重）
  await healthGate('baseline');
  log.baseline = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.clear();
    await new Promise(r => setTimeout(r, 500));
    const s = await p.sampleFrames(3000);
    return { sample: s, stats: p.stats() };
  })()`);
  progress('baseline fps ' + log.baseline.sample.fps.toFixed(1));
  persist('baseline');

  // ── 9 资产 × 5 档（幂等 place：每档自动清上批）──
  const assets = [
    'asset_herb_iris', 'asset_herb_hemerocallis', 'asset_herb_ophiopogon', 'asset_herb_hosta',
    'asset_herb_zephyranthes', 'asset_herb_hylotelephium', 'asset_herb_miscanthus',
    'asset_herb_coreopsis', 'asset_herb_cosmos',
  ];
  const tiers = [
    { count: 50, spacing: 3 },
    { count: 200, spacing: 3 },
    { count: 500, spacing: 3 },
    { count: 1000, spacing: 3 },
    { count: 2000, spacing: 3 },
  ];
  log.tierRationale = 'herb 体量定档（0.15-1.8m / 丛宽 0.2-1.6m）：spacing 3 = miscanthus 最大丛宽 1.58m 防交叠下限；档位 50/200/500/1000/2000 = 014.13 稀疏-高密谱按族体量外扩一档（2000 棵 45×45 ≈ 132m ⊂ shadow camera ±160 视锥 D29.1）';
  log.perAsset = [];
  for (const assetId of assets) {
    const rows = [];
    for (const tier of tiers) {
      await healthGate(assetId + '@' + tier.count);
      const r = await run(`(async () => {
        const p = window.__tree3aPerf;
        p.place({ count: ${tier.count}, seedBase: 1, spacing: ${tier.spacing}, jitter: true, assetId: '${assetId}' });
        p.view({});
        await new Promise(r => setTimeout(r, 1200));
        const s = await p.sampleFrames(5000);
        return { count: ${tier.count}, sample: s, stats: p.stats() };
      })()`);
      rows.push(r);
    }
    log.perAsset.push({ assetId, tiers: rows });
    progress(assetId + ' done (fps@tiers: ' + rows.map((t) => t.sample.fps.toFixed(0)).join('/') + ')');
    persist('sweep:' + assetId);
  }

  // ── 资源契约三条（代表成员——沿 T013.9/014.13 代表选法，谱位按探针① 实数定档：
  //    hemerocallis = 族内 High 最大面 1470 / miscanthus = 体量最大端双层株型 +
  //    Low 管降档构型 / hylotelephium = scapeClosesAtAlt=false 管保留例外行）──
  log.resourceContract = {};
  for (const assetId of ['asset_herb_hemerocallis', 'asset_herb_miscanthus', 'asset_herb_hylotelephium']) {
    await healthGate('contract:' + assetId);
    log.resourceContract[assetId] = await run(`(async () => {
      const p = window.__tree3aPerf;
      const draws = [];
      for (const count of [200, 1000, 2000]) {
        p.place({ count, seedBase: 1, spacing: 3, jitter: true, assetId: '${assetId}' });
        p.view({});
        await new Promise(r => setTimeout(r, 1000));
        draws.push({ count, drawCalls: p.stats().drawCalls, geometries: p.stats().geometries });
      }
      const cleared = p.clear();
      await new Promise(r => setTimeout(r, 800));
      const afterClear = p.stats();
      const marks = [];
      for (let i = 0; i < 10; i++) {
        p.place({ count: 100, seedBase: 1, spacing: 3, jitter: true, assetId: '${assetId}' });
        await new Promise(r => setTimeout(r, 350));
        const mid = p.stats();
        p.clear();
        await new Promise(r => setTimeout(r, 250));
        marks.push({ drawCalls: mid.drawCalls, geometries: mid.geometries, textures: mid.textures, programs: mid.programs, objects: mid.objects });
      }
      const first = marks[0], last = marks[marks.length - 1];
      const allStable = marks.every((m) => JSON.stringify([m.geometries, m.textures, m.programs, m.objects]) === JSON.stringify([first.geometries, first.textures, first.programs, first.objects]));
      return { draws, cleared, afterClearObjects: afterClear.objects, cycles10: { first, last, allCyclesStable: allStable, stable: JSON.stringify([first.geometries, first.textures, first.programs]) === JSON.stringify([last.geometries, last.textures, last.programs]) } };
    })()`);
    progress('contract ' + assetId + ' done');
    persist('contract:' + assetId);
  }

  // ── Shadow A/B（hemerocallis 1000 棵——族内 High 最大面 1470 + D4 阴影偏移观感首提成员）──
  await healthGate('shadowAB');
  log.shadowAB = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.place({ count: 1000, seedBase: 1, spacing: 3, jitter: true, assetId: 'asset_herb_hemerocallis' });
    p.view({});
    await new Promise(r => setTimeout(r, 1200));
    p.setSunShadow(false);
    await new Promise(r => setTimeout(r, 1500));
    const off = await p.sampleFrames(4000);
    p.setSunShadow(true);
    await new Promise(r => setTimeout(r, 1500));
    const on = await p.sampleFrames(4000);
    p.clear();
    return { sunShadowOff: off, sunShadowOn: on, stats: p.stats() };
  })()`);
  progress('shadow A/B done: off ' + log.shadowAB.sunShadowOff.fps.toFixed(0) + ' vs on ' + log.shadowAB.sunShadowOn.fps.toFixed(0));

  await run(`window.__tree3aPerf.clear()`);
  log.consoleNoise = await evalJs('window.__t01510restorep()');
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/console-error.perf.txt', log.consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(OUT_DIR + '/console-warn.perf.txt', log.consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  persist('done');
  return log;
};
