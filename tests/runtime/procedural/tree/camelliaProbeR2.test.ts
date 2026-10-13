// 一次性第二轮定量探针（3a 修复轮 R2——用后即删）：①簇均卡数族内对照
// （rhododendron vs camellia——K 与存活簇均）②总叶面积账（卡面和 / 视线投影 /
// LLC 层数读数）③花位 y/q 分布 ④花面法线 vs M14 与 3m 近帧视线的夹角分布。
import { describe, it } from 'vitest';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';
import { buildRhododendronGeometry } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';

function leafCardStats(name: string, geo: import('three').BufferGeometry, stats: { leafCards: number; clusters: unknown[]; crownCenterY: number; crownHalfHeight: number; crownRadius: number }) {
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  const idx = geo.getIndex();
  const g1 = geo.groups[1]!;
  let areaSum = 0;
  let count = 0;
  for (let t = g1.start; t < g1.start + g1.count; t += 3) {
    const i0 = idx ? idx.getX(t) : t;
    const i1 = idx ? idx.getX(t + 1) : t + 1;
    const i2 = idx ? idx.getX(t + 2) : t + 2;
    if (uv.getY(i0) >= 3.0) continue; // 只算叶卡
    const ax = pos.getX(i1) - pos.getX(i0), ay = pos.getY(i1) - pos.getY(i0), az = pos.getZ(i1) - pos.getZ(i0);
    const bx = pos.getX(i2) - pos.getX(i0), by = pos.getY(i2) - pos.getY(i0), bz = pos.getZ(i2) - pos.getZ(i0);
    areaSum += Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx) / 2;
    count++;
  }
  geo.computeBoundingBox();
  const b = geo.boundingBox!;
  const w = Math.max(b.max.x - b.min.x, b.max.z - b.min.z);
  const h = b.max.y - b.min.y;
  const sideProj = w * h * 0.785; // 椭圆近似视线投影
  console.log(`== ${name} ==`);
  console.log(`leafCards ${stats.leafCards} / clusters ${stats.clusters.length} = 簇均 ${(stats.leafCards / stats.clusters.length).toFixed(2)} 卡/簇`);
  console.log(`叶卡面和 ${(areaSum).toFixed(2)} m²（tri ${count}）｜冠 w×h ${w.toFixed(2)}×${h.toFixed(2)} 侧投影 ≈ ${sideProj.toFixed(2)} m²｜LLC ≈ ${(areaSum / sideProj).toFixed(2)} 层`);
  return { areaSum, sideProj, w, h };
}

function flowerStats(geo: import('three').BufferGeometry) {
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  const idx = geo.getIndex();
  const g1 = geo.groups[1]!;
  const nrm = geo.getAttribute('normal');
  const flowers: { r: number; h: number; ny: number; area: number }[] = [];
  for (let t = g1.start; t < g1.start + g1.count; t += 3) {
    const i0 = idx ? idx.getX(t) : t;
    if (uv.getY(i0) < 3.0) continue;
    const i1 = idx ? idx.getX(t + 1) : t + 1;
    const i2 = idx ? idx.getX(t + 2) : t + 2;
    const cx = (pos.getX(i0) + pos.getX(i1) + pos.getX(i2)) / 3;
    const cy = (pos.getY(i0) + pos.getY(i1) + pos.getY(i2)) / 3;
    const cz = (pos.getZ(i0) + pos.getZ(i1) + pos.getZ(i2)) / 3;
    const ax = pos.getX(i1) - pos.getX(i0), ay = pos.getY(i1) - pos.getY(i0), az = pos.getZ(i1) - pos.getZ(i0);
    const bx = pos.getX(i2) - pos.getX(i0), by = pos.getY(i2) - pos.getY(i0), bz = pos.getZ(i2) - pos.getZ(i0);
    flowers.push({
      r: Math.hypot(cx, cz), h: cy, ny: nrm.getY(i0),
      area: Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx),
    });
  }
  const hs = flowers.map((f) => f.h).sort((u, v) => u - v);
  const nyDeg = flowers.map((f) => (Math.asin(Math.max(-1, Math.min(1, f.ny))) * 180) / Math.PI).sort((u, v) => u - v);
  // M14 视线（az35 el8 dist14 target y1.35）与 3m 近帧（el8 dist3）——朝向相机的花：法线水平分量与视线反向对齐 + 法线仰角
  console.log(`花 ${flowers.length} 朵｜y p10/50/90: ${hs[Math.floor(hs.length * 0.1)]!.toFixed(2)}/${hs[Math.floor(hs.length * 0.5)]!.toFixed(2)}/${hs[Math.floor(hs.length * 0.9)]!.toFixed(2)}（株高带归一 p50 ${((hs[Math.floor(hs.length * 0.5)]! - 0) / 2.5).toFixed(2)}）`);
  console.log(`花面法线仰角 p10/50/90: ${nyDeg[Math.floor(nyDeg.length * 0.1)]!.toFixed(1)}/${nyDeg[Math.floor(nyDeg.length * 0.5)]!.toFixed(1)}/${nyDeg[Math.floor(nyDeg.length * 0.9)]!.toFixed(1)}°（平视 el8 视线下投影因子 = cos(仰角−8°)）`);
}

describe('probe R2 (第二轮定量)', () => {
  it('簇均卡数族内对照 + 面积账 + 花位/法线', () => {
    const rho = buildRhododendronGeometry(mulberry32(morphSeedOf('asset_shrub_rhododendron', 0)), RHODODENDRON_SHAPE_PROFILES[0]!, 'high', 'default');
    leafCardStats('rhododendron（对照）', rho.geometry, rho.stats);
    rho.geometry.dispose();
    const cam = buildCamelliaGeometry(mulberry32(morphSeedOf('asset_shrub_camellia', 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
    leafCardStats('camellia（当前 R1 后）', cam.geometry, cam.stats);
    flowerStats(cam.geometry);
    cam.geometry.dispose();
  });
  it('rho K 值对照（clusterLeavesL3/L4）', () => {
    const p = RHODODENDRON_SHAPE_PROFILES[0]!;
    console.log('rho clusterLeavesL3/L4:', (p as unknown as { clusterLeavesL3: number; clusterLeavesL4: number }).clusterLeavesL3, '/', (p as unknown as { clusterLeavesL3: number; clusterLeavesL4: number }).clusterLeavesL4);
    const c = CAMELLIA_SHAPE_PROFILES[0]!;
    console.log('camellia clusterLeavesL3/L4:', c.clusterLeavesL3, '/', c.clusterLeavesL4);
  });
});
