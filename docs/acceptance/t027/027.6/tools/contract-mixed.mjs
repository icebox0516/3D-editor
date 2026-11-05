// T027.6 Step 4 补充探针：混槽 12 实例精确取景态 dc/tri 对账（verify-main 批 H mixed12
// 未取景存在视锥歧义——本探针 Home 全景对焦后采样）+ 空场景基线 + seeds 212–223 槽分布。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const empty = await evalJs(`(async () => {
    await window.__tree3aPerf.clear();
    await new Promise((r) => setTimeout(r, 400));
    const st = window.__tree3aPerf.stats();
    return { dc: st.drawCalls, tri: st.triangles };
  })()`);

  const slots = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const dist = [];
    for (let s = 212; s < 224; s++) dist.push(mod.shapeSlotOf(s, 6));
    return dist;
  })()`);

  // 混槽 12 实例（seeds 212–223）+ Home 全景取景 → 全桶提交
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_rockery', count: 12, seedBase: 212, spacing: 8.0, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 30, azimuthDeg: 35, elevationDeg: 30 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await evalJs(`(() => { document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true })); return 'home'; })()`);
  await sleep(1400);
  const mixed = await evalJs(`window.__tree3aPerf.stats()`);
  // 同参 6 实例对照（Contact Sheet 同参——桶数不随实例翻倍）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_rockery', count: 6, seedBase: 212, spacing: 8.0, jitter: false })})`);
  await sleep(1000);
  const six = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  return {
    empty,
    slotsSeeds212to223: slots,
    mixed12: { dc: mixed.drawCalls, tri: mixed.triangles, obj: mixed.objects },
    six: { dc: six.drawCalls, tri: six.triangles, obj: six.objects },
  };
};
