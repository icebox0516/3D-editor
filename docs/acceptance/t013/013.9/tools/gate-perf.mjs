// T013.9 族门 ⑤ 泛化 perf 驱动面循环（spine §5 / D46 七件套之五——产品放置路径）：
// 8 花木成员 + 夏栎基线对照（同会话同源——绝对值随环境漂移，相对比较承重）× 档位
// 1/20/100/500/1000；帧采样 5000ms。资源契约三条（mume 最大面数 31124 / yedoensis
// 双卡几何分源首例 / osmanthus 远近分层冠色）+ Shadow A/B（mume 1000 棵）。
// spacing：1–500 档 12（花木体量带同阔叶域）；1000 档 10（32×32 ⊂ shadow camera）。
// 环境要求：dev server localhost:5173 + CDP 9333。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0139logp = [];
      const push = (kind) => (...args) => window.__t0139logp.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t0139restorep = () => { console.error = origError; console.warn = origWarn; return window.__t0139logp; };
    })()
  `, { awaitPromise: false });

  const run = (expression) => evalJs(expression);
  const log = {};

  // ── 句柄就位等待（headless 下 bootstrap 慢于导航等待——金丝雀前置）──
  for (let i = 0; i < 60 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  if ((await evalJs(`typeof window.__tree3aPerf`)) !== 'object') throw new Error('__tree3aPerf not ready after 30s');

  log.env = await run(`(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      viewport: [window.innerWidth, window.innerHeight],
      dpr: window.devicePixelRatio,
    };
  })()`);

  // 基线（空场景）
  log.baseline = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.clear();
    await new Promise(r => setTimeout(r, 500));
    const s = await p.sampleFrames(3000);
    return { sample: s, stats: p.stats() };
  })()`);

  // ── 9 资产 × 5 档（幂等 place：每档自动清上批）──
  const assets = [
    'asset_tree_3a',
    'asset_tree_yedoensis', 'asset_tree_cerasifera', 'asset_tree_persica', 'asset_tree_mume',
    'asset_tree_spectabilis', 'asset_tree_micromalus', 'asset_tree_lagerstroemia', 'asset_tree_osmanthus',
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
    console.log(`[perf] ${assetId} done`);
  }

  // ── 资源契约三条（3 代表成员）──
  log.resourceContract = {};
  for (const assetId of ['asset_tree_mume', 'asset_tree_yedoensis', 'asset_tree_osmanthus']) {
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
    console.log(`[contract] ${assetId} done`);
  }

  // ── Shadow A/B（代表 mume 1000 棵——族内最大面数）──
  log.shadowAB = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.place({ count: 1000, seedBase: 1, spacing: 10, jitter: true, assetId: 'asset_tree_mume' });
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

  await run(`window.__tree3aPerf.clear()`);
  log.consoleNoise = await evalJs('window.__t0139restorep()');
  return log;
};
