// T027.1 预备批：金丝雀（主 canvas ≈ 主视口）+ 槽路由 seed 扫描（shapeSlotOf 经页面内
// import 实测——零复现误差）+ garden_rock 放置链验证（place→stats→clear）。
// 扫描目标：
//   ① 每槽最小路由 seed（1..300，逐槽单放身份帧用）
//   ② Contact Sheet seedBase：seedBase..+5 六连续 seed 恰为 0-5 置换（六槽同场横照）
//   ③ 三卡同槽 seedBase：s/s+1/s+2 同路由槽 0（default/ochre/moss 三卡同几何横照）
//   ④ 组景 seedBase：shapeSlotOf(s+0)=0 主景石、shapeSlotOf(s+2)=2 腰石、
//      shapeSlotOf(s+4)=5 点石（assetIds round-robin 位置 0/2/4 落石——1/3/5 落树/人/草）
//   ⑤ 组景人参照位 i=6 任意（person 不路由槽）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(3500);

  const canary = await evalJs(`(() => {
    const canvases = [...document.querySelectorAll('canvas')];
    const c = canvases[0];
    return {
      canvasCount: canvases.length,
      first: c ? { cw: c.clientWidth, ch: c.clientHeight } : null,
      all: canvases.map((x) => ({ cw: x.clientWidth, ch: x.clientHeight })),
      iw: innerWidth, ih: innerHeight,
    };
  })()`);

  const scans = await evalJs(`(async () => {
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const SIZE = 6;
    const slotOf = (s) => sf.shapeSlotOf(s, SIZE);
    // ① 每槽最小 seed
    const firstSeed = {};
    for (let s = 1; s <= 300; s++) {
      const sl = slotOf(s);
      if (!(sl in firstSeed)) firstSeed[sl] = s;
    }
    // ② 六连续置换
    let sheetBase = null;
    for (let s = 1; s <= 5000 && sheetBase === null; s++) {
      const seen = new Set();
      for (let i = 0; i < 6; i++) seen.add(slotOf(s + i));
      if (seen.size === 6) sheetBase = s;
    }
    // ③ 同槽 ×3（槽 0）
    let cardsBase = null;
    for (let s = 1; s <= 20000 && cardsBase === null; s++) {
      if (slotOf(s) === 0 && slotOf(s + 1) === 0 && slotOf(s + 2) === 0) cardsBase = s;
    }
    // ④ 组景（位 0→槽0、位 2→槽2、位 4→槽5）
    let groupBase = null;
    for (let s = 1; s <= 20000 && groupBase === null; s++) {
      if (slotOf(s) === 0 && slotOf(s + 2) === 2 && slotOf(s + 4) === 5) groupBase = s;
    }
    const morphSeeds = [];
    for (let slot = 0; slot < 6; slot++) morphSeeds.push(sf.morphSeedOf('asset_garden_rock', slot));
    return { firstSeed, sheetBase, cardsBase, groupBase, morphSeeds };
  })()`);

  // 放置链验证：槽 0 单放 → stats → clear
  const placeProbe = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({
    assetId: 'asset_garden_rock', count: 1, seedBase: scans.firstSeed[0] ?? 1, spacing: 4, jitter: false,
  })})`);
  await sleep(1200);
  const statsProbe = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  return { canary, scans, placeProbe, statsProbe };
};
