// 临时：misc 各槽双层出高几何实数 v2（全顶点扫描——首顶点=卡根误样修正）
export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  return await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const geoMod = await import('/src/runtime/procedural/tree/miscanthus/miscanthusGeometry.ts');
      const profMod = await import('/src/runtime/procedural/tree/miscanthus/miscanthusShapeProfile.ts');
      const profiles = profMod.MISCANTHUS_SHAPE_PROFILES;
      const out = [];
      for (let slot = 0; slot < 8; slot++) {
        const seed = morphSeedOf('asset_herb_miscanthus', slot);
        const built = geoMod.buildMiscanthusGeometry(mulberry32(seed), profiles[Math.min(slot, profiles.length - 1)], 'high', 'default');
        const g = built.geometry;
        const pos = g.getAttribute('position'), uv = g.getAttribute('uv');
        const groups = g.groups;
        let leafTop = 0, plumeTop = 0, culmTop = 0;
        const cardStart = groups[1].start, cardEnd = groups[1].start + groups[1].count;
        // 卡组为非索引三角流（组 count = 顶点数——budget 同法 indexTriangles = groupSum）
        for (let i = cardStart; i < cardEnd; i++) {
          const v = uv.getY(i), y = pos.getY(i);
          if (v < 3) { if (y > leafTop) leafTop = y; }
          else if (v >= 6) { if (y > plumeTop) plumeTop = y; }
        }
        for (let i = groups[0].start; i < groups[0].start + groups[0].count; i += 3) {
          const y = pos.getY(i); if (y > culmTop) culmTop = y;
        }
        out.push({ slot, plantH: slot === 0 ? 1.573 : null, leafTop: +leafTop.toFixed(3), plumeTop: +plumeTop.toFixed(3), culmTop: +culmTop.toFixed(3), lift: +(plumeTop - leafTop).toFixed(3) });
        g.dispose();
      }
      return out;
    })()
  `);
};
