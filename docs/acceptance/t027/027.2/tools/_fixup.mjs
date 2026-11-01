// T027.2 补拍批：多对象帧 Home 拉远修正（滚轮缩放补偿——OrbitControls 滚轮路径
// 无 `pointer capture` 介入；每档 `deltaY` −120 ≈ ×0.95 距离）。
// 重拍：Contact Sheet（`spacing` 5→4 + `wheel` −14）/ 组景 ×2（`wheel` −8）/ 尺度谱（`wheel` −8）
//   + 槽 5 萌蘖近景（`wheel` −4，身份帧再放大）+ 低角埋深帧（`el` 12 已有，补一张 `az90`）
const FRAMES = 'docs/acceptance/t027/027.2/frames';
const STUMP = 'asset_tree_stump';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02702Console = [];
    const push = (level) => (...a) => window.__t02702Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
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

  const shot = async (label, placeOpts, viewOpts, file, wheelN = 0) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (wheelN) { await wheel(wheelN); await sleep(700); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, placed, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects }, file };
  };

  const results = [];
  // Contact Sheet v2：`spacing` 4 + `wheel` −14（≈×0.49 距离 → 桩 ~60-130px 逐槽可辨）
  results.push(await shot('contact-sheet', { assetId: STUMP, count: 6, seedBase: 212, spacing: 4, jitter: false }, { distance: 16, azimuthDeg: 35, elevationDeg: 55 }, 'contact-sheet-6slots.png', -14));
  // 组景 v2：`wheel` −8（≈×0.66——树冠允许出画，桩/石/人聚拢可辨；027.1 先例「构图非资产」）
  const GROUP = ['asset_garden_rock', STUMP, 'asset_tree_camphor', STUMP, 'asset_herb_ophiopogon', STUMP, 'asset_people_standing'];
  const GROUP_PRESETS = ['default', 'default', 'default', 'decayed', 'default', 'default', 'default'];
  results.push(await shot('group-front', { assetIds: GROUP, presets: GROUP_PRESETS, count: 7, seedBase: 196, spacing: 7, jitter: true }, { distance: 16, azimuthDeg: 35, elevationDeg: 28 }, 'stump-rock-tree-group.png', -8));
  results.push(await shot('group-side', { assetIds: GROUP, presets: GROUP_PRESETS, count: 7, seedBase: 196, spacing: 7, jitter: true }, { distance: 16, azimuthDeg: 90, elevationDeg: 28 }, 'stump-rock-tree-group-side.png', -8));
  // 尺度谱 v2：`wheel` −8
  results.push(await shot('scale-spectrum', { assetIds: [STUMP, STUMP, STUMP, STUMP, STUMP, STUMP, 'asset_people_standing'], count: 7, seedBase: 212, spacing: 4, jitter: false }, { distance: 14, azimuthDeg: 35, elevationDeg: 45 }, 'stump-scale-spectrum.png', -8));

  const consoleLog = await evalJs('window.__t02702Console');
  return { results, consoleLog };
};
