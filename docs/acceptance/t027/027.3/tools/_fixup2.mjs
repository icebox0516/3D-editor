// T027.3 Step 4 补拍批 2：超远剔除（canopyToCulled m=60 ↔ 屏占比 ≤1.67%）适应位——
// 小粒径槽（3/4/5：0.07–0.13m）中距被设计性剔除（_statsprobe 实证 instances.culled），
// 本批全部小槽承证帧改近距（屏占比 >1.67%），并补同槽三卡 trio / 同槽对合批 dc / 大槽 9 枚精算。
const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock', G = 'asset_garden_rock', S = 'asset_tree_stump', P = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02703ConsoleF2 = [];
    const push = (level) => (...a) => window.__t02703ConsoleF2.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-f2-on';
  })()`);

  // 页内搜索：同槽三连（三卡 trio 用）/ 9 连全大槽 {0,1,2}（×N 精算用）/ 3 连全小槽 {3,4,5}（及踝帧用）
  const search = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const s = (x) => mod.shapeSlotOf(x, 6);
    let trioSame = null, nineBig = null, threeSmall = null;
    for (let b = 1; b < 300000; b++) {
      if (!trioSame && s(b) === s(b + 1) && s(b + 1) === s(b + 2)) trioSame = { base: b, slots: [s(b), s(b + 1), s(b + 2)] };
      if (!nineBig) { let ok = true; for (let i = 0; i < 9; i++) if (s(b + i) > 2) { ok = false; break; } if (ok) nineBig = { base: b, slots: Array.from({ length: 9 }, (_, i) => s(b + i)) }; }
      // 人锚帧窗口：[person 任意槽, small, small, small]——seedBase=b 时 i1..i3 = b+1..b+3
      if (!threeSmall) { let ok = true; for (let i = 1; i <= 3; i++) if (s(b + i) < 3) { ok = false; break; } if (ok) threeSmall = { base: b, slots: Array.from({ length: 4 }, (_, i) => s(b + i)) }; }
      if (trioSame && nineBig && threeSmall) break;
    }
    return { trioSame, nineBig, threeSmall };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const shot = async (placeOpts, viewOpts, file, postHome = null, settle = 2600) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(settle);
    if (postHome) { await postHome(); await sleep(700); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, culled: dist.instances.culled, high: dist.instances.high, file };
  };

  const results = [];
  // ① 粒径谱 / 6 槽基线（近距 dist 4——槽 5 屏占比 1.9% > 1.67% 全入画；期望 tri 2×2668+14=5350）
  results.push(await shot(
    { assetId: F, count: 6, seedBase: 212, spacing: 1.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 4 },
    'size-spectrum-6slots.png'));

  // ② 同槽三卡 trio（同槽同 seed 谱位 × 3 卡——最强 A/B/C 同参照；dist 3）
  if (search.trioSame) {
    const b = search.trioSame.base;
    results.push(await shot(
      { assetId: F, count: 3, seedBase: b, presets: ['default', 'ochre', 'moss'], spacing: 1.8, jitter: false },
      { azimuthDeg: 70, elevationDeg: 35, distance: 3.5 },
      'cards3-trio.png'));
  }

  // ③ 同槽对合批 dc（seedBase 8 = 槽 0 连续对——2 实例 1 桶：期望 dc 5 恒、tri 2×1000+14=2014）
  results.push(await shot(
    { assetId: F, count: 2, seedBase: 8, spacing: 1.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 45, distance: 5 },
    'batch-same-slot-pair.png'));

  // ④ 大槽 9 枚精算（9 连全 {0,1,2} 槽：10m 无剔除——期望 dc/tri 全量精确）
  if (search.nineBig) {
    const b = search.nineBig.base;
    results.push(await shot(
      { assetId: F, count: 9, seedBase: b, spacing: 2.4, jitter: false },
      { azimuthDeg: 35, elevationDeg: 50, distance: 10 },
      'tri-batch-9-bigslots.png'));
  }

  // ⑤ 人锚近景（人 + 3 小槽野石——及踝/及膝读向；dist 2.8 小槽屏占比 ~3%）
  if (search.threeSmall) {
    const b = search.threeSmall.base;
    results.push(await shot(
      { assetIds: [P, F, F, F], count: 4, seedBase: b, spacing: 1.2, jitter: true },
      { azimuthDeg: 60, elevationDeg: 15, distance: 2.8 },
      'scale-human-ankle.png'));
  }
  // 人锚全景重拍（dist 5——槽 3 临界/小槽仍可能剔除：以人 vs 漂石 vs 置石 vs 树桩比例为主读向）
  results.push(await shot(
    { assetIds: [F, G, F, S, F, P, F, G, S, F, G, F], count: 12, seedBase: 200, spacing: 2.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 25, distance: 5 },
    'scale-human-anchor.png'));

  const consoleF2 = await evalJs('window.__t02703ConsoleF2');
  return { search, results, consoleF2 };
};
