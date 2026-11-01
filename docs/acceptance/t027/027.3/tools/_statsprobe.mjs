// T027.3 Step 4 tri/dc 口径探针：区分「Home 飞行尾帧」vs「稳态剔除」——多次采样 stats +
// distribution() 快照（shadowCasterInstances 口径）。三种配置：单实例 / 9 枚 / 18 枚。
const F = 'asset_field_rock';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const run = async (placeOpts, viewOpts) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(3000);
    const samples = [];
    for (let k = 0; k < 4; k++) {
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      samples.push({ dc: st.drawCalls, tri: st.triangles });
      await sleep(500);
    }
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { samples, dist };
  };

  const single = await run(
    { assetId: F, count: 1, seedBase: 6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 45, distance: 5 });
  const batch9 = await run(
    { assetId: F, count: 9, seedBase: 200, spacing: 2.2, jitter: false },
    { azimuthDeg: 35, elevationDeg: 50, distance: 10 });
  const sheet18 = await run(
    { assetId: F, count: 18, seedBase: 200, presets: ['default', 'ochre', 'moss'], spacing: 2.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 50, distance: 14 });

  return { single, batch9, sheet18 };
};
