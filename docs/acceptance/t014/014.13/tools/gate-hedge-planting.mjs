// T014.13 族门 ④ 伴生·绿篱/色块应用场景横照（族特有 D2——epic Acceptance 节）：
// **gate-mixed-planting.mjs 同组装机制派生**（__tree3aPerf.place 产品放置路径——
// preset/presets 尾参携带色卡）；三场景：
//   · hedge-clipped-row：euonymus clipped ×5（绿篱球排读向——D2 主场景：修剪球排）
//   · hedge-viburnum-row：viburnum default ×5（绿篱屏/绿墙读向——B3 高绿篱墙
//     包络契约位联动取证：现状包络下绿墙读向可达性证据）
//   · colorbed-mix：euonymus default + nandina autumn + hibiscus default 交错 ×5
//     （色块混植读向——presets 与 assetIds 同长 round-robin 同模配对：对象 i 的
//     asset = assetIds[i%3]、preset = presets[i%3] → (euc,default)(nan,autumn)
//     (hib,default) 循环 ×5 = 15 株）
// 落位机制记档：place 为方形网格（columns=ceil(√count)）——count 5 = 3×2 交错双行
//（3 列 × 2 行 z 向 ±s/2——真实绿篱双行交错种植式），非单排；机位沿行轴近正面
//（az 80 / el 6——双行视觉叠合读「一排」）记档不隐瞒。colorbed count 15 = 4×4 缺一。
// 间距：euonymus clipped 冠 ~1.13m → 2.4m（球间隙读向）；viburnum 冠 4.34m → 5m
//（绿墙连续读向）；colorbed 1.1–2.7m 混冠 → 3.5m（色块分簇读向）。
// 单距 ~12m（可辨 + 成排读向——任务书口径）+ freezeTime + 双 console dump。
// 环境要求：dev server localhost:5173 + CDP 9333。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01413logh = [];
      const push = (kind) => (...args) => window.__t01413logh.push(kind + ':' + args.map(String).join(' '));
      const origError = console.error, origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
      window.__t01413restoreh = () => { console.error = origError; console.warn = origWarn; return window.__t01413logh; };
    })()
  `, { awaitPromise: false });

  const scenes = [
    {
      name: 'hedge-clipped-row',
      place: `window.__tree3aPerf.place({ count: 5, assetId: 'asset_shrub_euonymus', preset: 'clipped', spacing: 2.4 })`,
      view: 'window.__tree3aPerf.view({ distance: 12, azimuthDeg: 80, elevationDeg: 6 })',
    },
    {
      name: 'hedge-viburnum-row',
      place: `window.__tree3aPerf.place({ count: 5, assetId: 'asset_shrub_viburnum', spacing: 5 })`,
      view: 'window.__tree3aPerf.view({ distance: 12, azimuthDeg: 80, elevationDeg: 6 })',
    },
    {
      name: 'colorbed-mix',
      place: `window.__tree3aPerf.place({
        count: 15,
        assetIds: ['asset_shrub_euonymus', 'asset_shrub_nandina', 'asset_shrub_hibiscus'],
        presets: ['default', 'autumn', 'default'],
        spacing: 3.5
      })`,
      view: 'window.__tree3aPerf.view({ distance: 12, azimuthDeg: 35, elevationDeg: 14 })',
    },
  ];

  const stats = {};
  for (const sc of scenes) {
    await evalJs(sc.place);
    await sleep(900);
    await evalJs('window.__tree3aPerf.freezeTime(3.5)');
    await evalJs(sc.view);
    await sleep(900);
    await screenshot(`docs/acceptance/t014/014.13/${sc.name}.png`);
    stats[sc.name] = await evalJs('window.__tree3aPerf.stats()');
    await evalJs('window.__tree3aPerf.clear()');
    await sleep(300);
  }

  const log = await evalJs('window.__t01413restoreh()');
  return { stats, consoleNoise: log };
};
