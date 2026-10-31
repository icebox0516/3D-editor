// T026.4 旋转/操作批 console 取证（任务书 §四「静态批 + 旋转/操作批两轮 dump」轮 2）：
// 单车三卡混排（default/blue/white）→ 全方位环绕 az 0→90→180→270→35 + 仰角 4/28 两档 +
// 距离 4/15/40 三档 + Home/freezeTime/unfreeze/clear 操作链——判据 = 全程零 error 零 warning
//（spine §4 判读纪律「console 零错误零警告（通用，含旋转检视）」）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02604OrbitConsole = [];
    const push = (level) => (...a) => window.__t02604OrbitConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const placed = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_bicycle', count: 3, presets: ['default', 'blue', 'white'], spacing: 2.2, jitter: false, seedBase: 11 })`,
  );
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  const orbit = [];
  for (const v of [
    { distance: 15, azimuthDeg: 0, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 45, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 90, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 135, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 180, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 225, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 270, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 315, elevationDeg: 12 },
    { distance: 15, azimuthDeg: 90, elevationDeg: 4 },
    { distance: 15, azimuthDeg: 90, elevationDeg: 28 },
    { distance: 4, azimuthDeg: 90, elevationDeg: 8 },
    { distance: 40, azimuthDeg: 90, elevationDeg: 8 },
  ]) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(v)})`);
    await sleep(650);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    orbit.push({ v, triangles: st.triangles, drawCalls: st.drawCalls });
  }
  // Home 收视 + 解冻/复冻 + 清场（操作面覆盖）
  await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
  await sleep(800);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await sleep(400);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(400);
  const cleared = await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(400);
  const statsAfterClear = await evalJs(`window.__tree3aPerf.stats()`);

  const consoleLog = await evalJs('window.__t02604OrbitConsole');
  return { placed, orbitCycles: orbit.length, orbitSample: [orbit[0], orbit[7], orbit[10], orbit[11]], cleared, statsAfterClear, consoleLog };
};
