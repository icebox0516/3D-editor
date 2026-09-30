// T012.5 族门 Step 2 预算与 LOD 复核探针：
// ①预算全表运行时验证——4 树 slot-0 三档 build 实数（position.count/3）vs meta.triangleCount
//   （High 逐位一致复证）+ lod-spec §5.2 conifer 行带核（Mid 6000–10000 / Low 1500–3000）
// ②canopy 表示抽查——每树 place 1 棵 + 过渡带外双距 distribution 桶读出（P4 规则：
//   mid/canopy 桶真实出现、无 dual-submit 过渡态取证污染）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0125log = [];
      const push = (kind) => (...args) => window.__t0125log.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'), console.warn = push('warn');
      window.__t0125restore = () => { console.error = origError; console.warn = origWarn; return window.__t0125log; };
    })()
  `, { awaitPromise: false });

  // ── ① 预算全表运行时验证（slot-0 三档实数）────────────────────
  const budget = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const species = ['cedrus', 'metasequoia', 'juniperus', 'bungeana'];
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      const out = {};
      for (const sp of species) {
        const geoMod = await import('/src/runtime/procedural/tree/' + sp + '/' + sp + 'Geometry.ts');
        const assetMod = await import('/src/runtime/procedural/assets/asset_tree_' + sp + '.asset.ts');
        const seed = morphSeedOf('asset_tree_' + sp, 0);
        const levels = {};
        for (const lv of ['high', 'mid', 'low']) {
          const { geometry } = geoMod['build' + cap(sp) + 'Geometry'](mulberry32(seed), undefined, lv);
          levels[lv] = geometry.attributes.position.count / 3;
          geometry.dispose();
        }
        out[sp] = { meta: assetMod.meta.triangleCount, seed, ...levels, metaEqHigh: assetMod.meta.triangleCount === levels.high };
      }
      return out;
    })()
  `);

  // ── ② canopy 表示抽查（每树 1 棵，d250/d450 distribution 桶）──────────
  const canopy = {};
  for (const sp of ['cedrus', 'metasequoia', 'juniperus', 'bungeana']) {
    await evalJs(`window.__tree3aPerf.place({ count: 1, assetId: 'asset_tree_${sp}' })`);
    await sleep(500);
    canopy[sp] = {};
    for (const d of [250, 450]) {
      await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(600);
      canopy[sp][d] = await evalJs('window.__tree3aPerf.distribution()');
    }
    await evalJs('window.__tree3aPerf.clear()');
  }

  const log = await evalJs('window.__t0125restore()');
  return { budget, canopy, consoleNoise: log };
};
