// R-asset_bamboo_ventricosa 取证探针：B6-F1 canopy 远档 y 比 +37.3% 定位
// （基线 spanRatio.ventricosa.y = [0.999755, 1.372816]——flattened 24 值的外沿；
// 与 scripts/bamboo-baseline.mjs flattenRatios 同口径：y 比 = 档 bbox 高 / High bbox 高）
// 另测：canopy/High 包围球半径 r（LOD 度量 m = (d/r)·tan(fov/2) 的 r 口径）与
// 代表性消费距换算（m=16 canopy 入界 / m=6 high↔mid 界，fov 50°）。
import { createServer } from 'vite';

const server = await createServer({ root: process.cwd(), server: { middlewareMode: true }, logLevel: 'error' });
try {
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const assetMod = await server.ssrLoadModule('/src/runtime/procedural/assets/asset_bamboo_ventricosa.asset.ts');
  const geoMod = await server.ssrLoadModule('/src/runtime/procedural/tree/ventricosa/ventricosaGeometry.ts');
  const profileMod = await server.ssrLoadModule('/src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile.ts');
  const randomMod = await server.ssrLoadModule('/src/core/random.ts');
  const { morphSeedOf } = domainMod;
  const { build } = assetMod;
  const { buildVentricosaCanopyGeometry } = geoMod;
  const { VENTRICOSA_SHAPE_PROFILES } = profileMod;
  const { mulberry32 } = randomMod;

  const rows = [];
  for (let slot = 0; slot < 8; slot++) {
    const seed = morphSeedOf('asset_bamboo_ventricosa', slot);
    const hBbox = {};
    for (const level of ['high', 'mid', 'low']) {
      const { geometry } = build({ seed, level });
      geometry.computeBoundingBox();
      hBbox[level] = geometry.boundingBox.max.y - geometry.boundingBox.min.y;
      geometry.dispose();
    }
    const profile = VENTRICOSA_SHAPE_PROFILES[Math.min(slot, VENTRICOSA_SHAPE_PROFILES.length - 1)];
    const { geometry: canGeo } = buildVentricosaCanopyGeometry(mulberry32(seed), profile);
    canGeo.computeBoundingBox();
    canGeo.computeBoundingSphere();
    const canH = canGeo.boundingBox.max.y - canGeo.boundingBox.min.y;
    // 代表管组顶（组 0）与壳卡组（组 1）分别极值——+37% 来源定位（壳卡 or 管顶）
    const pos = canGeo.getAttribute('position');
    const g0 = canGeo.groups[0];
    const g1 = canGeo.groups[1];
    let g0MaxY = -Infinity, g0MinY = Infinity, g1MaxY = -Infinity, g1MinY = Infinity;
    for (let i = g0.start; i < g0.start + g0.count; i++) { const y = pos.getY(i); if (y > g0MaxY) g0MaxY = y; if (y < g0MinY) g0MinY = y; }
    for (let i = g1.start; i < g1.start + g1.count; i++) { const y = pos.getY(i); if (y > g1MaxY) g1MaxY = y; if (y < g1MinY) g1MinY = y; }
    // High 档包围球（LOD r 口径——High 源几何为选档输入）
    const { geometry: highGeo } = build({ seed, level: 'high' });
    highGeo.computeBoundingSphere();
    const rHigh = highGeo.boundingSphere.radius;
    highGeo.dispose();
    canGeo.dispose();

    rows.push({
      slot,
      highY: +hBbox.high.toFixed(4),
      yMid: +(hBbox.mid / hBbox.high).toFixed(6),
      yLow: +(hBbox.low / hBbox.high).toFixed(6),
      yCanopy: +(canH / hBbox.high).toFixed(6),
      canopyY: +canH.toFixed(4),
      canopyTubeMaxY: +g0MaxY.toFixed(4),
      canopyShellMaxY: +g1MaxY.toFixed(4),
      canopyShellMinY: +g1MinY.toFixed(4),
      rHigh: +rHigh.toFixed(4),
    });
  }
  console.log(JSON.stringify(rows, null, 1));

  // 消费距换算（fov 50°，tan25° = 0.4663）：canopy 入界 m=16 ⇒ d = 16·r/tan(fov/2)
  const worst = rows.reduce((m, r) => (r.yCanopy > m.yCanopy ? r : m), rows[0]);
  const tan25 = Math.tan((50 / 2) * Math.PI / 180);
  console.log('worstSlot', worst.slot, 'yCanopy', worst.yCanopy, 'rHigh', worst.rHigh);
  console.log('canopyEntryDistance_m16 =', +(16 * worst.rHigh / tan25).toFixed(1), 'm');
  console.log('highMidBoundary_m6    =', +(6 * worst.rHigh / tan25).toFixed(1), 'm');
  console.log('midDistance_m30       =', +(30 * worst.rHigh / tan25).toFixed(1), 'm');
} finally {
  await server.close();
}
