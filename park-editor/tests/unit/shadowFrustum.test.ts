import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { shadowFrustumFor } from '../../src/runtime/projectBase';

/**
 * 太阳阴影相机定档（projectBase.ts 的 shadowFrustumFor）：
 * - 120×90 的四个返回值与旧常量逐位相同（旧尺寸阴影一分不变）；
 * - 各场地 × 各太阳方向下，场地长方体（高 40 m）的 8 个角点全部落在正交阴影视锥内
 *   （默认场地放大到 500×500 后四角不漏出阴影，角上资产照常投影）；
 * - 反证：旧定档（half = max(w,d)×0.62+12、灯距 90、far 260）在 500×500、42°/135° 下
 *   至少一个角点在视锥外——证明上面的覆盖测试真能抓住缺口。
 *
 * 灯的定位几何以库 three-atmosphere 的 SunDirectionalLight 实现（SunDirectionalLight.ts:65-70）为准：
 * update() 把灯放在 target.position（本工程为原点）+ normalize(世界系太阳方向) × distance。
 * 世界系太阳方向的取法与 projectBase.update 同式：setFromSphericalCoords(1, 90°−仰角, 方位角)。
 */

/** 太阳方向（世界系单位向量）：与 projectBase.ts 的 update 同一公式。 */
function sunDirection(elevationDeg: number, azimuthDeg: number): THREE.Vector3 {
  return new THREE.Vector3().setFromSphericalCoords(
    1,
    THREE.MathUtils.degToRad(90 - elevationDeg),
    THREE.MathUtils.degToRad(azimuthDeg),
  );
}

/** 场地长方体（高 40 m）的 8 个角点。 */
function siteCorners(site: { width: number; depth: number }): THREE.Vector3[] {
  const corners: THREE.Vector3[] = [];
  for (const x of [-site.width / 2, site.width / 2]) {
    for (const y of [0, 40]) {
      for (const z of [-site.depth / 2, site.depth / 2]) {
        corners.push(new THREE.Vector3(x, y, z));
      }
    }
  }
  return corners;
}

/** 按给定的视锥参数把正交相机放在「太阳方向 × 灯距」处看向原点，返回角点的相机系坐标。 */
function cornerViewCoordinates(
  site: { width: number; depth: number },
  elevationDeg: number,
  azimuthDeg: number,
  frustum: { half: number; distance: number; near: number; far: number },
): THREE.Vector3[] {
  const camera = new THREE.OrthographicCamera(
    -frustum.half, frustum.half, frustum.half, -frustum.half, frustum.near, frustum.far,
  );
  // 灯位＝target（原点）＋世界系太阳方向 × 灯距（SunDirectionalLight.update 的定位式）。
  camera.position.copy(sunDirection(elevationDeg, azimuthDeg)).multiplyScalar(frustum.distance);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld(true);
  return siteCorners(site).map((corner) => corner.applyMatrix4(camera.matrixWorldInverse));
}

describe('shadowFrustumFor', () => {
  it('120×90 的返回值与旧常量逐位相同（half 86.4、灯距 90、near 1、far 260）', () => {
    const frustum = shadowFrustumFor({ width: 120, depth: 90 });
    expect(frustum.half).toBe(86.4); // 120×0.62+12 === 86.4（位同，node 实测）
    expect(frustum.distance).toBe(90);
    expect(frustum.near).toBe(1);
    expect(frustum.far).toBe(260);
  });

  it('500×500 的返回值罩住含 40 m 高的包围球（升级裁决的定档值）', () => {
    const frustum = shadowFrustumFor({ width: 500, depth: 500 });
    // R = 0.5×√(500²+500²+40²) ≈ 354.1186
    expect(frustum.half).toBeCloseTo(356.1186, 3); // max(322, R+2)
    expect(frustum.distance).toBeCloseTo(366.1186, 3); // max(90, R+12)
    expect(frustum.near).toBe(1);
    expect(frustum.far).toBeCloseTo(732.2372, 3); // max(260, distance+R+12)
  });

  describe('场地长方体的 8 个角点全部落在阴影视锥内', () => {
    // 浮点余量：定档本身对包围球留了 ≥2 m，断言只放浮点噪声量级。
    const EPSILON = 1e-6;
    const sites = [
      { width: 500, depth: 500 },
      { width: 1000, depth: 1000 },
      { width: 500, depth: 50 },
      { width: 120, depth: 90 },
    ];
    const elevations = [15, 42, 60];
    const azimuths = [0, 90, 135, 225, 270];

    for (const site of sites) {
      it(`场地 ${site.width}×${site.depth}，仰角 ${elevations.join('/')}° × 方位角 ${azimuths.join('/')}° 共 ${elevations.length * azimuths.length} 组`, () => {
        const frustum = shadowFrustumFor(site);
        for (const elevation of elevations) {
          for (const azimuth of azimuths) {
            const view = cornerViewCoordinates(site, elevation, azimuth, frustum);
            for (const [index, point] of view.entries()) {
              const corner = siteCorners(site)[index];
              expect(
                Math.abs(point.x) <= frustum.half + EPSILON
                && Math.abs(point.y) <= frustum.half + EPSILON
                && -frustum.far - EPSILON <= point.z
                && point.z <= -frustum.near + EPSILON,
                `角点 (${corner.x},${corner.y},${corner.z}) 在仰角 ${elevation}°/方位角 ${azimuth}° 的相机系 `
                + `(${point.x.toFixed(3)},${point.y.toFixed(3)},${point.z.toFixed(3)}) 落在视锥外 `
                + `（half ${frustum.half.toFixed(2)}，near ${frustum.near}，far ${frustum.far.toFixed(2)}）`,
              ).toBe(true);
            }
          }
        }
      });
    }
  });

  it('反证：旧定档在 500×500、仰角 42°/方位角 135° 下至少一个角点落在视锥外', () => {
    // 修复前的定档：half = max(w,d)×0.62+12、灯距 90、near 1、far 260（projectBase 旧 :181-183、:264）。
    const site = { width: 500, depth: 500 };
    const legacy = { half: 500 * 0.62 + 12, distance: 90, near: 1, far: 260 };
    const view = cornerViewCoordinates(site, 42, 135, legacy);
    const outside = view
      .map((point, index) => ({ point, corner: siteCorners(site)[index] }))
      .filter(({ point }) => Math.abs(point.x) > legacy.half || Math.abs(point.y) > legacy.half
        || point.z < -legacy.far || point.z > -legacy.near);
    // 失败时消息里列出漏出的角点，方便对照评审员复算的三角区。
    expect(outside.length,
      `旧定档应有角点漏出视锥（否则覆盖测试抓不住缺口），漏出：${outside.map(({ corner, point }) => `角点 (${corner.x},${corner.y},${corner.z}) → 相机系 (${point.x.toFixed(2)},${point.y.toFixed(2)},${point.z.toFixed(2)})`).join('；')}`,
    ).toBeGreaterThanOrEqual(1);
  });
});
