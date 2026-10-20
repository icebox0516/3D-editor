// T014.13 族门 ⑤ 泛化 perf 驱动面循环（spine §5 / D46 七件套之五——产品放置路径；
// T013.9 gate-perf.mjs 派生，差异仅资产清单换 12 个 asset_shrub_*〔双卡位资产
// default 卡——place 不传 preset 即默认卡不落盘〕）：
// 12 灌木成员 × 档位 1/20/100/500/1000；帧采样 5000ms。资源契约三条（代表成员
// ——探针① 实测谱位定档：camellia 族内最大面 13172 + euonymus 多卡分源首例 +
// nandina 双卡分源+果序卡构型代表）+ Shadow A/B（camellia 1000 棵——最大面成员）。
// spacing：1–500 档 12；1000 档 10（32×32 ⊂ shadow camera）——沿 T013.9 同构。
// 环境钳制应对沿 T013.9 既例：vsync-off flags 启动 Chrome，若空基线被钳（rAF
// ~55fps 级）则 fps 分辨力不可用——预算账（dc ≤2000 / tri ≤12M）+ 同会话相对
// 比较承重，如实记档。
// 环境要求：dev server localhost:5173 + CDP 9333。进度日志走 stderr（stdout 纯 JSON）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01413logp = [];
      const push = (kind) => (...args) => window.__t01413logp.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t01413restorep = () => { console.error = origError; console.warn = origWarn; return window.__t01413logp; };
    })()
  `, { awaitPromise: false });

  const run = (expression) => evalJs(expression);
  const progress = (msg) => console.error('[perf] ' + msg);
  const log = {};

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

  // 基线（空场景——vsync 钳制状态判定源：~55fps 级 = fps 分辨力不可用，预算账承重）
  log.baseline = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.clear();
    await new Promise(r => setTimeout(r, 500));
    const s = await p.sampleFrames(3000);
    return { sample: s, stats: p.stats() };
  })()`);

  // ── 12 资产 × 5 档（幂等 place：每档自动清上批）──
  const assets = [
    'asset_shrub_euonymus', 'asset_shrub_pittosporum', 'asset_shrub_viburnum', 'asset_shrub_nandina',
    'asset_shrub_hibiscus', 'asset_shrub_rosa', 'asset_shrub_rhododendron', 'asset_shrub_camellia',
    'asset_shrub_cercis', 'asset_shrub_gardenia', 'asset_shrub_syringa', 'asset_shrub_nerium',
  ];
  const tiers = [
    { count: 1, spacing: 12 },
    { count: 20, spacing: 12 },
    { count: 100, spacing: 12 },
    { count: 500, spacing: 12 },
    { count: 1000, spacing: 10 },
  ];
  log.perAsset = [];
  for (const assetId of assets) {
    const rows = [];
    for (const tier of tiers) {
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
    progress(assetId + ' done');
  }

  // ── 资源契约三条（代表成员——沿 T013.9 mume/yedoensis/osmanthus 代表选法，
  //    谱位按探针① 实数定档：camellia = 族内 High 最大面 13172 / euonymus =
  //    四卡 presetSplitsGeometry 分源首例 / nandina = 双卡分源 + 果序卡构型代表）──
  log.resourceContract = {};
  for (const assetId of ['asset_shrub_camellia', 'asset_shrub_euonymus', 'asset_shrub_nandina']) {
    log.resourceContract[assetId] = await run(`(async () => {
      const p = window.__tree3aPerf;
      const draws = [];
      for (const count of [20, 500, 1000]) {
        p.place({ count, seedBase: 1, spacing: 10, jitter: true, assetId: '${assetId}' });
        p.view({});
        await new Promise(r => setTimeout(r, 1000));
        draws.push({ count, drawCalls: p.stats().drawCalls, geometries: p.stats().geometries });
      }
      const cleared = p.clear();
      await new Promise(r => setTimeout(r, 800));
      const afterClear = p.stats();
      const marks = [];
      for (let i = 0; i < 10; i++) {
        p.place({ count: 100, seedBase: 1, spacing: 12, jitter: true, assetId: '${assetId}' });
        await new Promise(r => setTimeout(r, 350));
        const mid = p.stats();
        p.clear();
        await new Promise(r => setTimeout(r, 250));
        marks.push({ drawCalls: mid.drawCalls, geometries: mid.geometries, textures: mid.textures, programs: mid.programs, objects: mid.objects });
      }
      const first = marks[0], last = marks[marks.length - 1];
      return { draws, cleared, afterClearObjects: afterClear.objects, cycles10: { first, last, stable: JSON.stringify([first.geometries, first.textures, first.programs]) === JSON.stringify([last.geometries, last.textures, last.programs]) } };
    })()`);
    progress('contract ' + assetId + ' done');
  }

  // ── Shadow A/B（代表 camellia 1000 棵——族内 High 档实测最大面 13172 成员）──
  log.shadowAB = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.place({ count: 1000, seedBase: 1, spacing: 10, jitter: true, assetId: 'asset_shrub_camellia' });
    p.view({});
    await new Promise(r => setTimeout(r, 1200));
    p.setSunShadow(false);
    await new Promise(r => setTimeout(r, 1500));
    const off = await p.sampleFrames(4000);
    p.setSunShadow(true);
    await new Promise(r => setTimeout(r, 1500));
    const on = await p.sampleFrames(4000);
    p.clear();
    return { sunShadowOff: off, sunShadowOn: on };
  })()`);
  progress('shadow A/B done');

  await run(`window.__tree3aPerf.clear()`);
  log.consoleNoise = await evalJs('window.__t01413restorep()');
  return log;
};
