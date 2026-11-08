// T028.9 族门 件⑤：泛化 perf 驱动面循环（8 入口 × 数量档 place 产品路径）
// dc/tri vs 档位（dc 恒定断言 + tri 线性断言）+ fps（vsync-off 严格口径 sampleFrames 3000ms
// 预热 30 帧）+ 资源契约（10 循环 place/clear 恒定）+ Shadow A/B（同场景 castShadow 切换帧时差）
// + console 双 dump（批首收集器中途 dump 一次 + 批末再读）。
import { writeFileSync } from 'node:fs';

const EIGHT = ['asset_pergola', 'asset_guard_booth', 'asset_power_cabinet', 'asset_garden_pavilion',
  'asset_pergola_corridor', 'asset_garden_bridge', 'asset_garden_wall', 'asset_entrance_gate'];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const c1 = await evalJs(`(() => {
    window.__t02809Console4 = [];
    const push = (level) => (...a) => window.__t02809Console4.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b4-on';
  })()`);
  const results = { tiers: [], eightScene: null, cycles10: [], shadowAB: null, env: {} };
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const settle = async () => {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await pressHome();
    await sleep(900);
  };
  const placeN = async (assetId, count, spacing) => {
    const r = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId, count, seedBase: 1, spacing, jitter: false })})`);
    await settle();
    return r;
  };

  // 0. 环境基线（clear 后真基线——028.4 O-9 教训：不取 place(count:0) 预编译态）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: EIGHT[0], count: 1 })})`).catch(() => {});
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(900);
  const base = await evalJs(`window.__tree3aPerf.stats()`);
  results.env.baseline = { dc: base.drawCalls, tri: base.triangles, geo: base.geometries, prog: base.programs, tex: base.textures };

  // 1. 8 资产 × 档位（1/20/100）：dc/tri 全档；fps 取 100 档（负载位）
  for (const id of EIGHT) {
    const spacing = id === 'asset_pergola_corridor' ? 20 : 12;
    const row = { id, tiers: [] };
    for (const count of [1, 20, 100]) {
      await placeN(id, count, spacing);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      row.tiers.push({ count, dc: st.drawCalls, tri: st.triangles, obj: st.objects });
    }
    const fps = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
    row.fpsAt100 = { fps: +fps.fps.toFixed(1), mean: +fps.mean.toFixed(2), p95: +fps.p95.toFixed(2), max: +fps.max.toFixed(2), frames: fps.frames };
    results.tiers.push(row);
  }

  // console 中途 dump（双 dump 第一读）
  results.consoleMidDump = await evalJs(`window.__t02809Console4`);

  // 2. 八件同场混景 tri 对账（每件一件）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false })})`);
  await settle();
  const eight = await evalJs(`window.__tree3aPerf.stats()`);
  results.eightScene = { dc: eight.drawCalls, tri: eight.triangles, obj: eight.objects };

  // 3. 资源契约：10 循环 place(20)/clear 几何/程序/纹理逐轮恒定（门架档）
  for (let i = 0; i < 10; i++) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_entrance_gate', count: 20, seedBase: 1, spacing: 12, jitter: false })})`);
    await sleep(350);
    const a = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(350);
    const b = await evalJs(`window.__tree3aPerf.stats()`);
    results.cycles10.push({ i, placed: { geo: a.geometries, tex: a.textures, prog: a.programs, tri: a.triangles }, cleared: { geo: b.geometries, tex: b.textures, prog: b.programs, tri: b.triangles } });
  }

  // 4. Shadow A/B：连廊 100（tri 最重的建筑件）castShadow OFF ↔ ON 同场景帧时差
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_pergola_corridor', count: 100, seedBase: 1, spacing: 20, jitter: false })})`);
  await settle();
  await evalJs(`window.__tree3aPerf.setSunShadow(false)`);
  await sleep(400);
  const off = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
  await evalJs(`window.__tree3aPerf.setSunShadow(true)`);
  await sleep(400);
  const on = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
  results.shadowAB = {
    asset: 'asset_pergola_corridor', count: 100,
    off: { mean: +off.mean.toFixed(2), p95: +off.p95.toFixed(2), fps: +off.fps.toFixed(1) },
    on: { mean: +on.mean.toFixed(2), p95: +on.p95.toFixed(2), fps: +on.fps.toFixed(1) },
    deltaMeanMs: +(on.mean - off.mean).toFixed(2),
  };

  // 5. clear 回基线
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(900);
  const after = await evalJs(`window.__tree3aPerf.stats()`);
  results.env.afterClear = { dc: after.drawCalls, tri: after.triangles, obj: after.objects, geo: after.geometries, prog: after.programs };

  results.consoleEndDump = await evalJs(`window.__t02809Console4`);
  results.collectorInit = c1;
  writeFileSync('docs/acceptance/t028/028.9/tools/batch4-perf.result.json', JSON.stringify(results, null, 2));
  return {
    env: results.env,
    tiers: results.tiers.map((r) => `${r.id}: ` + r.tiers.map((t) => `n${t.count}[dc ${t.dc}/tri ${t.tri}]`).join(' ') + ` fps100 ${r.fpsAt100.fps}`),
    eight: results.eightScene,
    cycles10Stable: (() => {
      const g = new Set(results.cycles10.map((c) => c.placed.geo)), p = new Set(results.cycles10.map((c) => c.placed.prog)), t = new Set(results.cycles10.map((c) => c.placed.tex));
      return { geoSet: [...g], progSet: [...p], texSet: [...t] };
    })(),
    shadowAB: results.shadowAB,
    consoleMid: (results.consoleMidDump || []).length, consoleEnd: (results.consoleEndDump || []).length,
  };
};
