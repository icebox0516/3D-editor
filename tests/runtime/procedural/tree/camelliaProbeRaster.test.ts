// 一次性 M14 z-buffer 光栅探针（3c 恢复轮取证——用后即删）：把组 1 全部卡三角形
// 按主相机（fov50 aspect16:9 az35 el8 dist14 target(0,1.35,0)）光栅进冠区盒
// （x700-1100 / y250-560 @1920×1080），z-test 遮挡感知——输出「几何可覆盖像素」
// 上限（不透明口径，不含 SDF alpha 折减）vs 实测 mask 1543px 的对照。
import { mulberry32 } from '../../../../src/core/random';
import { morphSeedOf } from '../../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from '../../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';

const r = buildCamelliaGeometry(mulberry32(morphSeedOf('asset_shrub_camellia', 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
const g = r.geometry;
const pos = g.getAttribute('position');
const idx = g.getIndex();

// 相机基（右/上/前）
const az = (35 * Math.PI) / 180, el = (8 * Math.PI) / 180, dist = 14;
const eye = [dist * Math.cos(el) * Math.cos(az), 1.35 + dist * Math.sin(el), dist * Math.cos(el) * Math.sin(az)];
// 单位前向（目标 (0,1.35,0) − eye 归一）
const fl = Math.hypot(-eye[0], 1.35 - eye[1], -eye[2]);
const F = [-eye[0] / fl, (1.35 - eye[1]) / fl, -eye[2] / fl];
const R = [F[2], 0, -F[0]]; // 水平右向（叉 F×up, up=(0,1,0) → (F.z,0,-F.x) 归一）
const rl = Math.hypot(R[0], R[2]); R[0] /= rl; R[2] /= rl;
const U = [F[1] * R[2] - F[2] * R[1], F[2] * R[0] - F[0] * R[2], F[0] * R[1] - F[1] * R[0]]; // F×R = up
const tanH = Math.tan((50 / 2) * (Math.PI / 180));
const W = 1920, H = 1080;

const BOX = { x0: 700, x1: 1100, y0: 250, y1: 560 };
const bw = BOX.x1 - BOX.x0, bh = BOX.y1 - BOX.y0;
const zbuf = new Float32Array(bw * bh).fill(Infinity);
const cover = new Uint8Array(bw * bh);

const project = (i: number): { x: number; y: number; z: number } => {
  const px = pos.getX(i) - eye[0], py = pos.getY(i) - eye[1], pz = pos.getZ(i) - eye[2];
  const z = px * F[0] + py * F[1] + pz * F[2];
  const xc = px * R[0] + pz * R[2];
  const yc = px * U[0] + py * U[1] + pz * U[2];
  const f = H / 2 / tanH / z; // px/单位（透视除）
  return { x: W / 2 + xc * f, y: H / 2 - yc * f, z };
};

const group1 = g.groups[1]!;
for (let t = group1.start; t < group1.start + group1.count; t += 3) {
  const i0 = idx ? idx.getX(t) : t;
  const i1 = idx ? idx.getX(t + 1) : t + 1;
  const i2 = idx ? idx.getX(t + 2) : t + 2;
  const a = project(i0), b = project(i1), c = project(i2);
  if (a.z <= 0.1 || b.z <= 0.1 || c.z <= 0.1) continue;
  // 包围盒光栅
  const minX = Math.max(0, Math.floor(Math.min(a.x, b.x, c.x)) - BOX.x0);
  const maxX = Math.min(bw - 1, Math.ceil(Math.max(a.x, b.x, c.x)) - BOX.x0);
  const minY = Math.max(0, Math.floor(Math.min(a.y, b.y, c.y)) - BOX.y0);
  const maxY = Math.min(bh - 1, Math.ceil(Math.max(a.y, b.y, c.y)) - BOX.y0);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      // 重心坐标内测
      const p0x = b.y - c.y, p0y = c.x - b.x, p1x = c.y - a.y, p1y = a.x - c.x;
      const px = x + BOX.x0 - a.x, py = y + BOX.y0 - a.y;
      const d = p0x * p1y - p0y * p1x;
      if (d === 0) continue;
      const l0 = (p0x * py - p0y * px) / d, l1 = (p1x * py - p1y * px) / d, l2 = 1 - l0 - l1;
      if (l0 < -0.02 || l1 < -0.02 || l2 < -0.02) continue;
      const z = l0 * a.z + l1 * b.z + l2 * c.z;
      const k = y * bw + x;
      if (z < zbuf[k]!) { zbuf[k] = z; cover[k] = 1; }
    }
  }
}
let n = 0;
for (const v of cover) if (v) n++;
console.log('光栅覆盖（冠区盒 400×310 = 124000px，不透明口径）:', n, `px = 盒 ${(n / (bw * bh) * 100).toFixed(1)}%`);
console.log('对照：实测 diff mask 冠区 ≈1543px；SDF 55% 折减后几何口径 ≈', Math.round(n * 0.55));
