// conifer 族级预算与表示探针（012.5 族门手法泛化——成员参数化）：
// ① 预算全表运行时验证——每成员 slot-0 三档 build 实数（position.count/3）vs meta.triangleCount
//   （High 逐位一致复证）；带核判据归工程基线 budgetRow（docs/procedural-assets/baselines/conifer-engineering-baseline.json）
// ② canopy 表示抽查——每成员 place 1 棵 + 过渡带外双距（d250/d450）distribution 桶读出
//   （P4 规则：mid/canopy 桶真实出现、无 dual-submit 过渡态取证污染；机位按包围球体量校验）
// 用法：node cdp.mjs conifer-budget.mjs [--extra asset_tree_kaizuka]
import { parseMembers, speciesOf } from './conifer-members.mjs';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  const members = parseMembers(process.argv.slice(3));
  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__coniferLogB = [];
      const push = (kind) => (...args) => window.__coniferLogB.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'), console.warn = push('warn');
      window.__coniferLogBRestore = () => { console.error = origError; console.warn = origWarn; return window.__coniferLogB; };
    })()
  `, { awaitPromise: false });

  // ── ① 预算全表（slot-0 三档实数 + 工程基线对账）────────────────────
  const budget = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const species = ${JSON.stringify(members.map((m) => speciesOf(m.id)))};
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      const baseline = await import('/docs/procedural-assets/baselines/conifer-engineering-baseline.json');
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
        const known = baseline.triBands[sp];
        out[sp] = {
          meta: assetMod.meta.triangleCount, seed, ...levels,
          metaEqHigh: assetMod.meta.triangleCount === levels.high,
          baselineSlot0: known ? known.slot0 : null,
          baselineMatch: known
            ? (known.slot0.high === levels.high && known.slot0.mid === levels.mid && known.slot0.low === levels.low)
            : 'no-baseline-entry (new member — record via conifer-baseline.mjs)',
        };
      }
      return { budgetRow: baseline.budgetRow, members: out };
    })()
  `);

  // ── ② canopy 表示抽查（每成员 1 棵，d250/d450 distribution 桶）──────────
  const canopy = {};
  for (const m of members) {
    await evalJs(`window.__tree3aPerf.place({ count: 1, assetId: '${m.id}' })`);
    await sleep(500);
    canopy[speciesOf(m.id)] = {};
    for (const d of [250, 450]) {
      await evalJs(`window.__tree3aPerf.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(600);
      canopy[speciesOf(m.id)][d] = await evalJs('window.__tree3aPerf.distribution()');
    }
    await evalJs('window.__tree3aPerf.clear()');
  }

  const consoleNoise = await evalJs('window.__coniferLogBRestore()');
  return { budget, canopy, consoleNoise };
};
