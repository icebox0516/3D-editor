// T027.3 Step 4 补拍批 3：粒径谱 / 人踝近景再拉近（Home 落距 = sphereR×1.4 会回拉——
// 紧网格 1.2/1.0 + wheel 前推双保险，确保槽 5（0.071m）屏占比 > 1.67% 全入画）。
const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock', P = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02703ConsoleF3 = [];
    const push = (level) => (...a) => window.__t02703ConsoleF3.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-f3-on';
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
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(settle);
    if (postHome) { await postHome(); await sleep(800); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { dc: st.drawCalls, tri: st.triangles, obj: st.objects, culled: dist.instances.culled, high: dist.instances.high, file };
  };

  const results = [];
  // 粒径谱：紧网格 1.2 + wheel −3 前推——期望 6 全可见（tri 2×2668+14 = 5350）
  results.push(await shot(
    { assetId: F, count: 6, seedBase: 212, spacing: 1.2, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 3 },
    'size-spectrum-6slots.png', () => wheel(-3)));
  // 人锚近景：紧网格 1.0 + dist 2.2——期望 4 全可见
  results.push(await shot(
    { assetIds: [P, F, F, F], count: 4, seedBase: 9, spacing: 1.0, jitter: true },
    { azimuthDeg: 60, elevationDeg: 15, distance: 2.2 },
    'scale-human-ankle.png'));

  const consoleF3 = await evalJs('window.__t02703ConsoleF3');
  return { results, consoleF3 };
};
