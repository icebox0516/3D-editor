// 一次性花卡三角形面积探针（3c 取证——用后即删）
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';

const r = buildCamelliaGeometry(mulberry32(morphSeedOf('asset_shrub_camellia', 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
const g = r.geometry;
const pos = g.getAttribute('position');
const uv = g.getAttribute('uv');
const group1 = g.groups[1]!;
const idx = g.getIndex();
let flowerTris = 0, leafTris = 0;
let flowerAreaSum = 0, leafAreaSum = 0;
let zeroAreaFlowers = 0;
const sampleBad = [];
for (let t = group1.start; t < group1.start + group1.count; t += 3) {
  const i0 = idx ? idx.getX(t) : t;
  const i1 = idx ? idx.getX(t + 1) : t + 1;
  const i2 = idx ? idx.getX(t + 2) : t + 2;
  const v0 = uv.getY(i0);
  const area = Math.abs(
    ((pos.getX(i1) - pos.getX(i0)) * (pos.getY(i2) - pos.getY(i0)) - (pos.getX(i2) - pos.getX(i0)) * (pos.getY(i1) - pos.getY(i0))) / 2,
  ) + Math.abs(
    ((pos.getZ(i1) - pos.getZ(i0)) * (pos.getX(i2) - pos.getX(i0)) - (pos.getZ(i2) - pos.getZ(i0)) * (pos.getX(i1) - pos.getX(i0))) / 2,
  ) + Math.abs(
    ((pos.getY(i1) - pos.getY(i0)) * (pos.getZ(i2) - pos.getZ(i0)) - (pos.getY(i2) - pos.getY(i0)) * (pos.getZ(i1) - pos.getZ(i0))) / 2,
  );
  if (v0 >= 3.0) {
    flowerTris++;
    flowerAreaSum += area;
    if (area < 1e-8) {
      zeroAreaFlowers++;
      if (sampleBad.length < 3) {
        sampleBad.push([
          [pos.getX(i0), pos.getY(i0), pos.getZ(i0)],
          [pos.getX(i1), pos.getY(i1), pos.getZ(i1)],
          [pos.getX(i2), pos.getY(i2), pos.getZ(i2)],
          [uv.getX(i0), uv.getY(i0)],
        ]);
      }
    }
  } else {
    leafTris++;
    leafAreaSum += area;
  }
}
console.log('flower tris:', flowerTris, '(=74 cards ×2 =', 148, ') zero-area:', zeroAreaFlowers, 'avg projected area:', (flowerAreaSum / Math.max(1, flowerTris)).toFixed(6));
console.log('leaf tris:', leafTris, 'avg projected area:', (leafAreaSum / Math.max(1, leafTris)).toFixed(6));
if (sampleBad.length) console.log('bad samples:', JSON.stringify(sampleBad));
// 非 zero-area 的花卡顶点范数检查（NaN 探测）
let nan = 0;
for (let t = group1.start; t < group1.start + group1.count; t += 3) {
  const i0 = idx ? idx.getX(t) : t;
  if (uv.getY(i0) >= 3.0) {
    for (const i of [i0]) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) nan++;
    }
  }
}
console.log('non-finite flower verts:', nan);
