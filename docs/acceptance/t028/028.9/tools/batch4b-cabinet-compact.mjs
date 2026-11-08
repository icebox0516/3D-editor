// T028.9 件⑤ 补测：配电柜紧凑布局档位（spacing 4 → 网格 span 36m，focusAll 取景距下
// m ≈ 20 << 60 全 high）——批 4 cabinet n100 行为超远裁剪空景的替代测量。
// 记录 dc/tri/fps + distribution（验证零剔除）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02809Console4b = [];
    const push = (level) => (...a) => window.__t02809Console4b.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'on';
  })()`);
  const out = [];
  const probe = async (n) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_power_cabinet', count: n, seedBase: 1, spacing: 4, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance: 80 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
    await sleep(1500);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    const row = { n, dc: st.drawCalls, tri: st.triangles, obj: st.objects, high: dist.instances.high, culled: dist.instances.culled };
    if (n === 100) {
      const fps = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
      row.fps = { fps: +fps.fps.toFixed(1), mean: +fps.mean.toFixed(2), p95: +fps.p95.toFixed(2), frames: fps.frames };
    }
    out.push(row);
  };
  for (const n of [1, 20, 100]) await probe(n);
  const console_ = await evalJs(`window.__t02809Console4b`);
  await evalJs(`window.__tree3aPerf.clear()`);
  return { rows: out.map((r) => `n${r.n}: dc=${r.dc} tri=${r.tri} obj=${r.obj} high=${r.high} culled=${r.culled}` + (r.fps ? ` fps100=${r.fps.fps}` : '')), fps100: (out.find((r) => r.n === 100) || {}).fps, consoleCount: (console_ || []).length };
};
