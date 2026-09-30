// T012.5 族级验收门性能主测量（vsync 关闭口径——SOP §4 全流程 × 5 资产）
// 4 conifer 成员 + 夏栎基线对照（同会话同源——011.13 偏离记档：绝对值随环境漂移，
// 同会话相对比较承重）× 档位 1/20/100/500/1000；帧采样 5000ms + 30 帧预热（driver 内置）。
// 资源契约五条（3 代表：cedrus 最大 High 37042 / bungeana 皮果双帧域材质面最复杂 /
// metasequoia 双卡资产）；Shadow A/B（cedrus 1000 棵）。
// spacing：1–500 档 12（conifer 体量带——白皮松冠幅 ~10m 最大）；1000 档 10
//（32×32=320m 见方 ⊂ shadow camera ±160m——011.13 同构，性能口径轻微交叠保守方向）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5193');
  await setViewport(1920, 1080);
  await evalJs('window.__tree3a && window.__tree3a.unmount()');

  const run = (expression) => evalJs(expression);
  const log = {};

  log.env = await run(`(() => {
    const gl = document.createElement('canvas').getContext('webgl2');
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      gpu: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      disjointTimerAvailable: !!gl.getExtension('EXT_disjoint_timer_query_webgl2'),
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

  // ── 5 资产 × 5 档（幂等 place：每档自动清上批）──
  const assets = [
    'asset_tree_3a',
    'asset_tree_cedrus', 'asset_tree_metasequoia', 'asset_tree_juniperus', 'asset_tree_bungeana',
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

  // ── 资源契约五条（3 代表成员）──
  log.resourceContract = {};
  for (const assetId of ['asset_tree_cedrus', 'asset_tree_metasequoia', 'asset_tree_bungeana']) {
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

  // ── Shadow A/B（代表 cedrus 1000 棵）──
  log.shadowAB = await run(`(async () => {
    const p = window.__tree3aPerf;
    p.place({ count: 1000, seedBase: 1, spacing: 10, jitter: true, assetId: 'asset_tree_cedrus' });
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
  return log;
};
