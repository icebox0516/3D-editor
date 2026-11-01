// T027.2 预备批：金丝雀（主 canvas ≈ 主视口）+ seed 路由扫描（shapeSlotOf 页面内实测）
// + 浏览器内几何探针（import 资产模块 build canonical bbox——零复现误差，027.1 同源）
// + 树桩放置链验证（place→stats→clear）。
// 扫描目标：
//   ① 每槽最小路由 seed（1..300）
//   ② Contact Sheet seedBase：六连续 seed 恰为 0-5 置换
//   ③ 双卡同槽 pair：槽 0 ×2 连续（A/B 差分用）+ 槽 3 ×2 连续（并排横照用——高桩苔覆带长读向）
//   ④ 组景 seedBase：位 1→槽 0（坐凳桩）/ 位 3→槽 3（中桩心腐 decayed）/ 位 5→槽 5（萌蘖桩）
//      （assetIds round-robin 位 0 景观石 / 2 乔木 / 4 麦冬 / 6 人）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5291');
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
    const firstSeed = {};
    for (let s = 1; s <= 300; s++) {
      const sl = slotOf(s);
      if (!(sl in firstSeed)) firstSeed[sl] = s;
    }
    let sheetBase = null;
    for (let s = 1; s <= 5000 && sheetBase === null; s++) {
      const seen = new Set();
      for (let i = 0; i < 6; i++) seen.add(slotOf(s + i));
      if (seen.size === 6) sheetBase = s;
    }
    let pairSlot0 = null;
    for (let s = 1; s <= 20000 && pairSlot0 === null; s++) {
      if (slotOf(s) === 0 && slotOf(s + 1) === 0) pairSlot0 = s;
    }
    let pairSlot3 = null;
    for (let s = 1; s <= 20000 && pairSlot3 === null; s++) {
      if (slotOf(s) === 3 && slotOf(s + 1) === 3) pairSlot3 = s;
    }
    let groupBase = null;
    for (let s = 1; s <= 50000 && groupBase === null; s++) {
      if (slotOf(s + 1) === 0 && slotOf(s + 3) === 3 && slotOf(s + 5) === 5) groupBase = s;
    }
    const morphSeeds = [];
    for (let slot = 0; slot < 6; slot++) morphSeeds.push(sf.morphSeedOf('asset_tree_stump', slot));
    return { firstSeed, sheetBase, pairSlot0, pairSlot3, groupBase, morphSeeds };
  })()`);

  // 几何探针：6 槽 canonical build → bbox / tri / 材质组（埋深与体量域对账）
  const geom = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_tree_stump.asset.ts');
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const out = [];
    for (let slot = 0; slot < 6; slot++) {
      const src = mod.build({ seed: sf.morphSeedOf('asset_tree_stump', slot) });
      const g = src.geometry;
      g.computeBoundingBox();
      const bb = g.boundingBox;
      out.push({
        slot,
        maxY: +bb.max.y.toFixed(4), minY: +bb.min.y.toFixed(4),
        sizeX: +(bb.max.x - bb.min.x).toFixed(4), sizeZ: +(bb.max.z - bb.min.z).toFixed(4),
        tri: g.index.count / 3,
        groups: (g.groups || []).map((gr) => ({ start: gr.start / 3, count: gr.count / 3, mat: gr.materialIndex })),
        mats: src.material.length,
      });
      g.dispose(); src.material.forEach((m) => m.dispose());
    }
    // 双卡同 seed 同槽几何恒等对账（preset 不进几何——presetSplits 不声明）
    const s0 = sf.morphSeedOf('asset_tree_stump', 0);
    const a = mod.build({ seed: s0, preset: 'default' }).geometry;
    const b = mod.build({ seed: s0, preset: 'decayed' }).geometry;
    const pa = a.getAttribute('position'), pb = b.getAttribute('position');
    let identical = pa.count === pb.count;
    for (let i = 0; i < pa.count && identical; i++) {
      if (pa.getX(i) !== pb.getX(i) || pa.getY(i) !== pb.getY(i) || pa.getZ(i) !== pb.getZ(i)) identical = false;
    }
    a.dispose(); b.dispose();
    // 未知卡回落 default 对账（色值）
    const matUnknown = mod.build({ seed: s0, preset: 'bogus-card' }).material[0];
    const matDefault = mod.build({ seed: s0 }).material[0];
    const fallback = matUnknown.color.getHex() === matDefault.color.getHex();
    matUnknown.dispose(); matDefault.dispose();
    return { slots: out, dualCardGeoIdentical: identical, unknownCardFallsBack: fallback };
  })()`);

  // 放置链验证：槽 0 单放 → stats → clear
  const placeProbe = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({
    assetId: 'asset_tree_stump', count: 1, seedBase: scans.firstSeed[0] ?? 1, spacing: 4, jitter: false,
  })})`);
  await sleep(1200);
  const statsProbe = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  return { canary, scans, geom, placeProbe, statsProbe };
};
