// T027.7 族门件⑤-a 泛化 perf 驱动面循环：6 入口 × 数量档矩阵（产品放置路径）。
// 逐入口 × count 档（散布件加 500）：place()（真实命令管线 → InstancedAssetPool 合桶）
// → view() 自适应全景 → 分布快照 + stats + sampleFrames——dc/tri vs 预算四线
// （DC ≤2000 / tri ≤12M 承重；fps/p95 记录不硬判——vsync 钳制，015.10/026.5 口径）。
// 附：重验轮 console 批（boot 后空闲 + 主视口金丝雀复核）。stdout 纯 JSON、进度走 stderr。
// 环境：dev server localhost:5275 + CDP 9341。
import { writeFileSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const PORT = 'http://localhost:5275';

// 六入口 × 档位与间距（间距 ≥ 最大槽包围盒展幅防穿插；500 档仅散布件三资产）
const MATRIX = [
  { assetId: 'asset_garden_rock', spacing: 3.0, counts: [1, 10, 50, 100, 200] },
  { assetId: 'asset_tree_stump', spacing: 1.2, counts: [1, 10, 50, 100, 200] },
  { assetId: 'asset_field_rock', spacing: 1.6, counts: [1, 10, 50, 100, 200, 500] },
  { assetId: 'asset_deadwood', spacing: 4.0, counts: [1, 10, 50, 100, 200, 500] },
  { assetId: 'asset_stepping_stone', spacing: 2.0, counts: [1, 10, 50, 100, 200, 500] },
  { assetId: 'asset_rockery', spacing: 6.0, counts: [1, 10, 50, 100, 200] },
];

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  const progress = (m) => console.error('[perf-loop] ' + m);
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t0277pConsole = [];
    const push = (l) => (...a) => window.__t0277pConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  if ((await evalJs(`typeof window.__tree3aPerf`)) !== 'object') throw new Error('__tree3aPerf not ready');

  // ── 金丝雀（与件④ capture 同源判据：主 canvas 主导 + webgl2）────────────────
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const r = c.getBoundingClientRect();
    return { rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
             viewport: [window.innerWidth, window.innerHeight],
             webgl2: !!document.createElement('canvas').getContext('webgl2') };
  })()`);
  if (canary.rect.w < 800 || canary.rect.h < 600) throw new Error('canary failed ' + JSON.stringify(canary));

  // 重验轮 console 批：boot 空闲 4s（batch=reverify-boot，与件④ capture 环境同 app 同 boot 面）
  await sleep(4000);
  const reverifyConsole = await evalJs('window.__t0277pConsole');

  // 空场景基线
  const empty = await evalJs(`window.__tree3aPerf.stats()`);
  progress('empty baseline dc=' + empty.drawCalls + ' tri=' + empty.triangles);

  // ── 矩阵主循环 ─────────────────────────────────────────────────────────────
  const rows = [];
  for (const m of MATRIX) {
    for (const count of m.counts) {
      const t0 = await evalJs('performance.now()');
      const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: m.assetId, count, seedBase: 1, spacing: m.spacing, jitter: true })})`);
      const placeMs = (await evalJs('performance.now()')) - t0;
      if (!placed) throw new Error('place failed ' + m.assetId + ' x' + count);
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16 })})`); // distance 缺省自适应网格 extent
      await sleep(count >= 200 ? 1500 : 900);
      const stats = await evalJs(`window.__tree3aPerf.stats()`);
      const dist = await evalJs(`window.__tree3aPerf.distribution()`);
      const frames = await evalJs(`window.__tree3aPerf.sampleFrames(2500)`);
      const visible = Object.entries(dist.instances).reduce((a, [k, v]) => k === 'culled' ? a : a + v, 0);
      rows.push({
        assetId: m.assetId, count, spacing: m.spacing, placeMs: Math.round(placeMs),
        dc: stats.drawCalls, tri: stats.triangles, objects: stats.objects,
        geometries: stats.geometries, textures: stats.textures, programs: stats.programs,
        instancesVisible: visible, instancesCulled: dist.instances.culled ?? 0,
        bucketsHigh: dist.buckets.high ?? 0, bucketsTotal: Object.values(dist.buckets).reduce((a, b) => a + b, 0),
        fps: +frames.fps.toFixed(1), p95: +frames.p95.toFixed(2), sampledFrames: frames.frames,
      });
      progress(m.assetId + ' x' + count + ' dc=' + stats.drawCalls + ' tri=' + stats.triangles + ' vis=' + visible + '/' + count + ' p95=' + frames.p95.toFixed(1) + 'ms');
    }
  }
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(600);
  const afterClear = await evalJs(`window.__tree3aPerf.stats()`);
  const consoleRaw = await evalJs('window.__t0277pConsole');

  const result = {
    batch: 'reverify-boot+perf-loop', port: PORT, canary,
    budget: { drawCallMax: 2000, triMax: 12000000 },
    empty: { dc: empty.drawCalls, tri: empty.triangles, geometries: empty.geometries },
    afterClear: { dc: afterClear.drawCalls, tri: afterClear.triangles, geometries: afterClear.geometries },
    rows,
    consoleRaw,
    reverifyConsole,
  };
  writeFileSync(OUT + '/gate-perf-loop.result.json', JSON.stringify(result, null, 2));
  return { cells: rows.length, peakDc: Math.max(...rows.map((r) => r.dc)), peakTri: Math.max(...rows.map((r) => r.tri)),
           console: { error: consoleRaw.filter((l) => l.startsWith('error:')).length, warn: consoleRaw.filter((l) => l.startsWith('warn:')).length } };
};
