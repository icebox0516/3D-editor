// T028.9 诊断③：配电柜缺席阈值细定位（n55/60/64/70/75/80）+ console 收集 + LOD 分布对照。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__diagConsole = [];
    const push = (level) => (...a) => window.__diagConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'on';
  })()`);
  const out = [];
  const probe = async (n) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_power_cabinet', count: n, seedBase: 1, spacing: 12, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
    await sleep(1100);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    out.push({ n, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, dist });
  };
  for (const n of [55, 60, 64, 70, 75, 80]) await probe(n);
  // 回落验证：n80 失败后 n30 是否恢复
  await probe(30);
  const shot = 'docs/acceptance/t028/028.9/frames/diag-cabinet-n70.png';
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_power_cabinet', count: 70, seedBase: 1, spacing: 12, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(1500);
  await screenshot(shot);
  const stF = await evalJs(`window.__tree3aPerf.stats()`);
  const console_ = await evalJs(`window.__diagConsole`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { rows: out.map((r) => `n${r.n}: dc=${r.dc} tri=${r.tri} obj=${r.obj} dist=${JSON.stringify(r.dist)}`), frameCheck: { dc: stF.drawCalls, tri: stF.triangles }, consoleEntries: console_ };
};
