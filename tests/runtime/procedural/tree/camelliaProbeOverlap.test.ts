// 一次性屏效对比探针（3a 修复轮——用后即删）：camellia M14 vs rhododendron M8
// 输出：投影面积和 / z 并集 / 重叠因子 / 分 y 带并集 / 每卡投影面积分位
import { describe, it } from 'vitest';
import * as THREE from 'three';
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';
import { buildRhododendronGeometry } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/rhododendron/rhododendronShapeProfile';

function raster(name: string, geo: THREE.BufferGeometry, dist: number, targetY: number): void {
  const pos = geo.getAttribute('position');
  const idx = geo.getIndex();
  const az = (35 * Math.PI) / 180, el = (8 * Math.PI) / 180;
  const eye = [dist * Math.cos(el) * Math.cos(az), targetY + dist * Math.sin(el), dist * Math.cos(el) * Math.sin(az)];
  const fl0 = Math.hypot(-eye[0], targetY - eye[1], -eye[2]);
  const F = [-eye[0] / fl0, (targetY - eye[1]) / fl0, -eye[2] / fl0];
  const R = [F[2], 0, -F[0]];
  const rl = Math.hypot(R[0], R[2]); R[0] /= rl; R[2] /= rl;
  const U = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]];
  const tanH = Math.tan((50 / 2) * (Math.PI / 180));
  const W = 1920, H = 1080;
  const project = (i: number): { x: number; y: number; z: number; wy: number } => {
    const px = pos.getX(i) - eye[0], py = pos.getY(i) - eye[1], pz = pos.getZ(i) - eye[2];
    const z = px * F[0] + py * F[1] + pz * F[2];
    const xc = px * R[0] + pz * R[2];
    const yc = px * U[0] + py * U[1] + pz * U[2];
    const f = H / 2 / tanH / z;
    return { x: W / 2 + xc * f, y: H / 2 - yc * f, z, wy: pos.getY(i) };
  };
  const group1 = geo.groups[1]!;
  const zbuf = new Float32Array(W * H).fill(Infinity);
  const cover = new Uint8Array(W * H);
  const coverBand = new Float32Array(W * H).fill(-1); // 每像素记录最前排卡的世界 y
  let areaSum = 0;
  const perCard: number[] = [];
  for (let t = group1.start; t < group1.start + group1.count; t += 3) {
    const i0 = idx ? idx.getX(t) : t;
    const i1 = idx ? idx.getX(t + 1) : t + 1;
    const i2 = idx ? idx.getX(t + 2) : t + 2;
    const a = project(i0), b = project(i1), c = project(i2);
    if (a.z <= 0.1 || b.z <= 0.1 || c.z <= 0.1) continue;
    // 卡面积（两三角同卡——只计一次：uv.v 相同才合并太绕；直接 sum/2 = 卡数口径）
    const e0 = [b.x - a.x, b.y - a.y], e1 = [c.x - a.x, c.y - a.y];
    const tri = Math.abs(e0[0]! * e1[1]! - e0[1]! * e1[0]!) / 2;
    areaSum += tri;
    perCard.push(tri * 2);
    const minX = Math.max(0, Math.floor(Math.min(a.x, b.x, c.x)));
    const maxX = Math.min(W - 1, Math.ceil(Math.max(a.x, b.x, c.x)));
    const minY = Math.max(0, Math.floor(Math.min(a.y, b.y, c.y)));
    const maxY = Math.min(H - 1, Math.ceil(Math.max(a.y, b.y, c.y)));
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const p0x = b.y - c.y, p0y = c.x - b.x, p1x = c.y - a.y, p1y = a.x - c.x;
        const px = x - a.x, py = y - a.y;
        const d = p0x * p1y - p0y * p1x;
        if (d === 0) continue;
        const l0 = (p0x * py - p0y * px) / d, l1 = (p1x * py - p1y * px) / d, l2 = 1 - l0 - l1;
        if (l0 < -0.02 || l1 < -0.02 || l2 < -0.02) continue;
        const z = l0 * a.z + l1 * b.z + l2 * c.z;
        const wy = l0 * a.wy + l1 * b.wy + l2 * c.wy;
        const k = y * W + x;
        if (z < zbuf[k]!) { zbuf[k] = z; cover[k] = 1; coverBand[k] = wy; }
      }
    }
  }
  let union = 0;
  const bands = [0, 0, 0, 0, 0, 0]; // 世界 y 0.5m 带（0–3m）
  for (let k = 0; k < cover.length; k++) {
    if (cover[k]) { union++; const b = Math.min(5, Math.max(0, Math.floor(coverBand[k]! / 0.5))); bands[b]!++; }
  }
  const srt = [...perCard].sort((u, v) => u - v);
  const p = (q: number) => (srt.length ? srt[Math.floor(srt.length * q)]! : 0).toFixed(1);
  console.log(`== ${name} ==`);
  console.log(`投影面积和 ${Math.round(areaSum)}px｜z 并集 ${union}px｜重叠因子 ${(areaSum / Math.max(1, union)).toFixed(1)}x｜卡数 ${perCard.length}`);
  console.log(`每卡投影面积 px p10/50/90: ${p(0.1)} / ${p(0.5)} / ${p(0.9)}（面贴 0.04×0.078 卡面值参考：@14m≈21.5 / @8m≈66）`);
  console.log(`并集世界 y 带（0.5m 桶 0–3m）: ${bands.join(',')}`);
}

describe('probe overlap', () => {
  it('camellia M14', () => {
    const r = buildCamelliaGeometry(mulberry32(morphSeedOf('asset_shrub_camellia', 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
    raster('camellia M14', r.geometry, 14, 1.35);
  });
  it('rhododendron M8', () => {
    const r = buildRhododendronGeometry(mulberry32(morphSeedOf('asset_shrub_rhododendron', 0)), RHODODENDRON_SHAPE_PROFILES[0]!, 'high', 'default');
    raster('rhododendron M8', r.geometry, 8, 0.72);
  });
});
