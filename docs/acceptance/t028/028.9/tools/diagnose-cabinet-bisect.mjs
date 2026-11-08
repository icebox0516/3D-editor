// T028.9 诊断②：配电柜渲染缺席二分——count 阶（30/50/80/99/100）× spacing 阶（12/20）× 机位（d80/d120）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = [];
  const probe = async (label, placeOpts, viewOpts) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(500);
    await evalJs(`document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`);
    await sleep(1200);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    out.push({ label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects });
  };
  // count 阶（spacing 12, d80）
  for (const n of [30, 50, 80, 99, 100]) {
    await probe(`n${n}-s12-d80`, { assetId: 'asset_power_cabinet', count: n, seedBase: 1, spacing: 12, jitter: false },
      { azimuthDeg: 35, elevationDeg: 16, distance: 80 });
  }
  // n100 × spacing 20（更疏——布局变量）
  await probe('n100-s20-d80', { assetId: 'asset_power_cabinet', count: 100, seedBase: 1, spacing: 20, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 80 });
  // n100 × d120（更远机位——视锥变量）
  await probe('n100-s12-d120', { assetId: 'asset_power_cabinet', count: 100, seedBase: 1, spacing: 12, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 120 });
  // n100 × seedBase 999（seed 变量）
  await probe('n100-s12-d80-seed999', { assetId: 'asset_power_cabinet', count: 100, seedBase: 999, spacing: 12, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 80 });
  // 对照：岗亭 n100（5 groups 已证可渲）复跑一次同路径
  await probe('booth-n100-s12-d80', { assetId: 'asset_guard_booth', count: 100, seedBase: 1, spacing: 12, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 80 });
  await evalJs(`window.__tree3aPerf.clear()`);
  return out.map((r) => `${r.label}: placed=${r.placed} dc=${r.dc} tri=${r.tri} obj=${r.obj}`);
};
