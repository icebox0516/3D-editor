// T028.9 诊断④：runtime LOD 剔除假设验证——配电柜 n100 于 d30/d50/d80/d120/d160 机位
// + 对照景墙 n100（更大件）于 d80/d160。若「近距恢复/远距全剔/大小件阈值差」成立
// ⇒ 设计内距离剔除（Runtime LOD 剔除接线），非池缺陷；perf 档位测量机位须按网格 extent 收距。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = [];
  const probe = async (label, assetId, count, spacing, distance) => {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId, count, seedBase: 1, spacing, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16, distance })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(600);
    await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
    await sleep(1500);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    out.push({ label, dc: st.drawCalls, tri: st.triangles, high: dist.instances.high, culled: dist.instances.culled });
  };
  for (const d of [30, 50, 80, 120, 160]) await probe(`cabinet-n100-d${d}`, 'asset_power_cabinet', 100, 12, d);
  await probe('wall-n100-d80', 'asset_garden_wall', 100, 12, 80);
  await probe('wall-n100-d160', 'asset_garden_wall', 100, 12, 160);
  await probe('wall-n100-d240', 'asset_garden_wall', 100, 12, 240);
  await probe('booth-n100-d160', 'asset_guard_booth', 100, 12, 160);
  await evalJs(`window.__tree3aPerf.clear()`);
  return out.map((r) => `${r.label}: dc=${r.dc} tri=${r.tri} high=${r.high} culled=${r.culled}`);
};
