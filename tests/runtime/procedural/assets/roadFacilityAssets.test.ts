/**
 * tests/runtime/procedural/assets/roadFacilityAssets.test.ts —— 道路交通设施七件特有契约测试（T034.10 / B10-F4）。
 *
 * 背景：批 A/B/C 历史形态为共享 facilityAssets.test.ts 通用表行 + 后续专件
 * （trafficconePreset / streetlampLevels）按新增行为补测——七件资产特有契约
 * （组段账 / 竖杆排布 / 手工构面绕序 / 环带让位角）无专锁，回归仅靠面数上限
 * 快照间接覆盖（B10-F4）。本文件按各件头注「面数账目（实测，T025.1/T025.3
 * 探针）」工程记录与实现常量补专锁；通用面（meta 契约 / 无共享 / 贴地 / 面数
 * ≤3000 上限 / 注册冒烟）归 facilityAssets.test.ts，不复制。
 *
 * 覆盖（期望值零发明——全部取自各资产模块头注与实现常量，基元面数账经
 * three r0.186 探针逐位核验）：
 * - asset_road_barrier：mergePartsByMaterial 组段账（82 部件 → 3 组段：白漆
 *   0–77 / 反光块 78–79 / 铸铁底座 80–81，索引 count 账 [4824, 72, 72]）+
 *   竖杆排布（24 根 × 间距 0.115 段内对称——按部件输入序顶点偏移逐杆锚）+
 *   面数账 1656 / 包围盒 h 1.10 · w 3.12；
 * - asset_speedbump：手工构面绕序（全部索引三角的几何法线（叉积）与顶点法线
 *   恒外向一致）+ 段式组账（4 组索引 count [75, 54, 54, 75] = 25+18+18+25 面
 *   ——仅两端封口、段间接口不封的头注记档②结构化）+ minY 精确 0（弦端钳 0）；
 * - asset_wheelstop：手工构面绕序同口径 + 本体 6 面法线账（底/顶/前后坡/两端，
 *   distinct 法线恰 6 种）+ 两分层组账与面数 24 / maxY = 0.108（含反光条）；
 * - asset_manhole：顶环带 8 孔位让位（y=框缘顶且法线朝上的顶点恰 112 = 8 段 ×
 *   Ring 14 顶点；极角距最近浇筑孔位角 k·45° ≥ asin(0.013/0.4075) − 容差——
 *   浇筑凹孔让位分段契约）+ 面数账 1224 + maxY = 框缘顶 0.015（真凹孔不凸出）；
 * - asset_bollard：分层序账（12 组段 materialIndex 0–11 逐部件、材质数组 12 槽
 *   = 深灰 9 + 灰白 2 + 荧光黄 1 三实例分层表）+ 反光带组段 y ∈ [0.56, 0.59]
 *   （3cm 宽 · 柱上部锚）+ 面数账 474；
 * - asset_pedestrian_barrier：横杆 3 道（x=±0.98 端截面顶点 y 全落 0.14/0.58/
 *   1.02 三杆心 ±0.0165 带内——横杆式非密竖杆结构锁）+ 面数账 216 / 包围盒
 *   w 2.05（基座板外凸 25mm×2）· h 1.10；
 * - asset_signpost：四分层组账（materialIndex [0,1,2,3]）+ 牌面/指路带组段
 *   z > 0（正面朝 +Z）+ 面数账 84 / 总高 2.04 · 牌面宽 0.6。
 * 边界：build 产物登记 built 由 afterEach 统一 dispose（同 facilityAssets 口径，
 *      不跨测试泄漏 GPU 资源）；绕序断言对弯折面（弧面弦近似）取严格 > 0——
 *      解析法线与弦面几何法线夹角 ≤ 半段心角（speedbump 8 分段 ≈ 3.6°）远离 90°。
 */
import { afterEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import type { ProceduralBuild } from '../../../../src/runtime/procedural/types';
import { build as buildBollard } from '../../../../src/runtime/procedural/assets/asset_bollard.asset';
import { build as buildPedestrianBarrier } from '../../../../src/runtime/procedural/assets/asset_pedestrian_barrier.asset';
import { build as buildRoadBarrier } from '../../../../src/runtime/procedural/assets/asset_road_barrier.asset';
import { build as buildSpeedbump } from '../../../../src/runtime/procedural/assets/asset_speedbump.asset';
import { build as buildWheelstop } from '../../../../src/runtime/procedural/assets/asset_wheelstop.asset';
import { build as buildManhole } from '../../../../src/runtime/procedural/assets/asset_manhole.asset';
import { build as buildSignpost } from '../../../../src/runtime/procedural/assets/signpost.asset';

const built: InstanceSource[] = [];

/** 跟踪式构建：产物登记进 built，afterEach 统一 dispose 兜底 */
function buildTracked(build: ProceduralBuild): InstanceSource {
  const source = build();
  built.push(source);
  return source;
}

afterEach(() => {
  for (const source of built.splice(0)) {
    source.geometry.dispose();
    for (const material of Array.isArray(source.material) ? source.material : [source.material]) material.dispose();
  }
});

/** 索引三角面数 */
function triangleCount(geometry: THREE.BufferGeometry): number {
  return geometry.getIndex()!.count / 3;
}

/** material 统一为数组形态（InstanceSource 联合类型收窄——facilityAssets 同口径） */
function materialsOf(source: InstanceSource): THREE.Material[] {
  return Array.isArray(source.material) ? source.material : [source.material];
}

/** 手工构面绕序锁：每个索引三角的几何法线（B−A × C−A）与三顶点法线均值点积 > 0
 *（外向一致——绕序反转/法线错位即红；弧面弦近似夹角远离 90°，严格 > 0 安全） */
function expectOutwardWinding(label: string, geometry: THREE.BufferGeometry): void {
  const pos = geometry.getAttribute('position');
  const nrm = geometry.getAttribute('normal');
  const idx = geometry.getIndex()!;
  let worst = Number.POSITIVE_INFINITY;
  for (let t = 0; t < idx.count; t += 3) {
    const a = idx.getX(t);
    const b = idx.getX(t + 1);
    const c = idx.getX(t + 2);
    const ax = pos.getX(a);
    const ay = pos.getY(a);
    const az = pos.getZ(a);
    const e1x = pos.getX(b) - ax;
    const e1y = pos.getY(b) - ay;
    const e1z = pos.getZ(b) - az;
    const e2x = pos.getX(c) - ax;
    const e2y = pos.getY(c) - ay;
    const e2z = pos.getZ(c) - az;
    const gx = e1y * e2z - e1z * e2y;
    const gy = e1z * e2x - e1x * e2z;
    const gz = e1x * e2y - e1y * e2x;
    const nx = nrm.getX(a) + nrm.getX(b) + nrm.getX(c);
    const ny = nrm.getY(a) + nrm.getY(b) + nrm.getY(c);
    const nz = nrm.getZ(a) + nrm.getZ(b) + nrm.getZ(c);
    worst = Math.min(worst, gx * nx + gy * ny + gz * nz);
  }
  expect(worst, `${label} 绕序与法线应外向一致（最小点积）`).toBeGreaterThan(0);
}

/** 组段索引引用的顶点集合（去重）——按 group.start/count 圈定部件顶点域 */
function groupVertexIndices(geometry: THREE.BufferGeometry, groupIndex: number): number[] {
  const group = geometry.groups[groupIndex]!;
  const idx = geometry.getIndex()!;
  const seen = new Set<number>();
  const out: number[] = [];
  for (let i = group.start; i < group.start + group.count; i++) {
    const vi = idx.getX(i);
    if (!seen.has(vi)) {
      seen.add(vi);
      out.push(vi);
    }
  }
  return out;
}

describe('道路隔离栏（road_barrier）：组段账 + 竖杆排布', () => {
  it('组段账：82 部件压缩为 3 组段（白漆/反光/铸铁），索引 count [4824, 72, 72] 连续覆盖', () => {
    const source = buildTracked(buildRoadBarrier);
    const { geometry } = source;
    const material = materialsOf(source);
    expect(Array.isArray(source.material)).toBe(true);
    expect(material).toHaveLength(3); // 白漆 / 橙红反光 / 铸铁黑 三实例
    expect(new Set(material).size).toBe(3);
    expect(geometry.groups.map((g) => g.materialIndex)).toEqual([0, 1, 2]);
    expect(geometry.groups.map((g) => g.count)).toEqual([4824, 72, 72]); // 白漆 1608 面 / 反光 24 / 底座 24
    let expectedStart = 0;
    for (const group of geometry.groups) {
      expect(group.start).toBe(expectedStart); // 组段首尾相接连续覆盖
      expectedStart += group.count;
    }
    expect(expectedStart).toBe(geometry.getIndex()!.count);
  });

  it('竖杆排布：24 根 × 间距 0.115 段内对称（部件输入序顶点偏移逐杆 x 锚 ±r）', () => {
    const { geometry } = buildTracked(buildRoadBarrier);
    const pos = geometry.getAttribute('position');
    // 顶点序 = parts 输入序（头注契约）：前 6 部件 Box（立柱×2+顶帽×2+横梁×2）各 24 顶点，
    // 之后每杆组件 = 杆 14 + U 弯头 torus 30 + 回尾 14 = 58 顶点（three 基元顶点数探针核验）
    const VERTS_BOX = 24;
    const ROD_VERTS = 14;
    const ROD_CYCLE = 14 + 30 + 14;
    // 总顶点 = 前 6 部件 Box + 24 杆组件 + 反光块×2 + 底座×2（尾段 4 Box）＝ 头注 1632
    expect(pos.count).toBe(6 * VERTS_BOX + 24 * ROD_CYCLE + 4 * VERTS_BOX);
    for (let i = 0; i < 24; i++) {
      const offset = 6 * VERTS_BOX + i * ROD_CYCLE;
      const rodX = (i - (24 - 1) / 2) * 0.115; // 段内对称杆心
      for (let v = 0; v < ROD_VERTS; v++) {
        expect(Math.abs(pos.getX(offset + v) - rodX), `竖杆 ${i} 顶点 ${v} 应落杆心 ±r`).toBeLessThanOrEqual(0.008 + 1e-6);
      }
    }
  });

  it('面数账 1656 + 包围盒 h 1.10 / w 3.12（头注工程记录精确锁）', () => {
    const { geometry } = buildTracked(buildRoadBarrier);
    expect(triangleCount(geometry)).toBe(1656);
    geometry.computeBoundingBox();
    expect(geometry.boundingBox!.max.y).toBeCloseTo(1.1, 5); // GA/T 1567 中央档总高
    expect(geometry.boundingBox!.max.x - geometry.boundingBox!.min.x).toBeCloseTo(3.12, 5); // 底座外缘段长向
  });
});

describe('减速带（speedbump）：手工构面绕序 + 段式组账', () => {
  it('手工构面绕序：全部索引三角几何法线与顶点法线恒外向一致', () => {
    expectOutwardWinding('speedbump', buildTracked(buildSpeedbump).geometry);
  });

  it('段式组账：4 组 count [75, 54, 54, 75]——仅两端封口、段间接口不封（25/18/18/25 面）', () => {
    const source = buildTracked(buildSpeedbump);
    const { geometry } = source;
    const material = materialsOf(source);
    expect(Array.isArray(source.material)).toBe(true);
    expect(material).toHaveLength(4); // [yellow, black, yellow, black]
    expect(material[0]).toBe(material[2]); // 黄段共享实例
    expect(material[1]).toBe(material[3]); // 黑段共享实例
    expect(geometry.groups.map((g) => g.materialIndex)).toEqual([0, 1, 2, 3]);
    expect(geometry.groups.map((g) => g.count)).toEqual([75, 54, 54, 75]);
    expect(triangleCount(geometry)).toBe(86); // 头注面数账
  });

  it('minY 精确 0（弦端钳 0 贴地语义——非容差近似）', () => {
    const { geometry } = buildTracked(buildSpeedbump);
    const pos = geometry.getAttribute('position');
    let minY = Number.POSITIVE_INFINITY;
    for (let i = 0; i < pos.count; i++) minY = Math.min(minY, pos.getY(i));
    expect(minY).toBe(0);
  });
});

describe('停车挡车器（wheelstop）：手工构面绕序 + 本体 6 面法线账', () => {
  it('手工构面绕序：全部索引三角几何法线与顶点法线恒外向一致', () => {
    expectOutwardWinding('wheelstop', buildTracked(buildWheelstop).geometry);
  });

  it('本体 6 面法线账：梯形棱柱 distinct 法线恰 6 种（底/顶/前后坡/两端）', () => {
    const { geometry } = buildTracked(buildWheelstop);
    const nrm = geometry.getAttribute('normal');
    const keys = new Set<string>();
    for (const vi of groupVertexIndices(geometry, 0)) {
      keys.add(`${nrm.getX(vi).toFixed(6)},${nrm.getY(vi).toFixed(6)},${nrm.getZ(vi).toFixed(6)}`);
    }
    expect(keys.size).toBe(6);
  });

  it('组账与面数账：2 分层（本体/反光条）24 面、maxY = 0.108（含反光条总高）', () => {
    const source = buildTracked(buildWheelstop);
    const { geometry } = source;
    expect(materialsOf(source)).toHaveLength(2);
    expect(geometry.groups.map((g) => g.materialIndex)).toEqual([0, 1]);
    expect(triangleCount(geometry)).toBe(24); // 头注面数账
    geometry.computeBoundingBox();
    expect(geometry.boundingBox!.max.y).toBeCloseTo(0.108, 5); // 反光条顶（meta 舍入 0.11）
  });
});

describe('井盖（manhole）：环带 8 孔位让位角 + 单值形态', () => {
  it('顶环带让位：恰 112 顶点（8 段 × Ring 14），极角距最近浇筑孔位角 k·45° ≥ asin(0.013/0.4075) − 容差', () => {
    const { geometry } = buildTracked(buildManhole);
    const pos = geometry.getAttribute('position');
    const nrm = geometry.getAttribute('normal');
    const drainDelta = Math.asin(0.013 / 0.4075); // 孔口角半径（切向闭合让位角）
    const angles: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      if (Math.abs(pos.getY(i) - 0.015) > 1e-6) continue; // 框缘顶高度
      if (nrm.getY(i) < 0.99) continue; // 朝上法线 = 顶环带（框壁/内筒法线朝水平向排除）
      angles.push(Math.atan2(pos.getZ(i), pos.getX(i)));
    }
    expect(angles).toHaveLength(112); // 8 段 × RingGeometry(…, 6, 1) 14 顶点
    const holeStep = Math.PI / 4; // 浇筑孔位 8 个 @ 45° 均布
    for (const phi of angles) {
      const r = ((phi % holeStep) + holeStep) % holeStep;
      const dist = Math.min(r, holeStep - r); // 距最近孔位角的角距
      expect(dist, `环带顶点极角 ${phi} 应让位浇筑孔口`).toBeGreaterThanOrEqual(drainDelta - 1e-3);
    }
  });

  it('单值形态 + 面数账 1224 + maxY = 框缘顶 0.015（真凹孔不凸出）', () => {
    const source = buildTracked(buildManhole);
    expect(Array.isArray(source.material)).toBe(false); // 整件单配方单值形态
    expect(source.geometry.groups).toHaveLength(0);
    expect(triangleCount(source.geometry)).toBe(1224); // 头注面数账
    source.geometry.computeBoundingBox();
    expect(source.geometry.boundingBox!.max.y).toBeCloseTo(0.015, 6);
  });
});

describe('防撞柱（bollard）：分层序账 + 反光带锚', () => {
  it('分层序账：12 组段逐部件 materialIndex 0–11，材质 12 槽 = 深灰 9 + 灰白 2 + 荧光黄 1 三实例', () => {
    const source = buildTracked(buildBollard);
    const { geometry } = source;
    const material = materialsOf(source);
    expect(material).toHaveLength(12);
    expect(geometry.groups.map((g) => g.materialIndex)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    const distinct = new Set(material);
    expect(distinct.size).toBe(3); // dark / grey / reflective
    const dark = material[0]!;
    expect(material.slice(0, 5).every((m) => m === dark)).toBe(true); // 0–4 法兰+螺栓
    expect(material.slice(8).every((m) => m === dark)).toBe(true); // 8–11 槽口条
    expect(material[5]).toBe(material[6]); // 5–6 柱体+弧顶帽（灰白）
    expect(material[7]).not.toBe(dark); // 7 反光带独立实例
  });

  it('反光带组段 y ∈ [0.56, 0.59]（3cm 宽 · 柱上部锚）+ 面数账 474', () => {
    const { geometry } = buildTracked(buildBollard);
    const pos = geometry.getAttribute('position');
    let minY = Number.POSITIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    for (const vi of groupVertexIndices(geometry, 7)) {
      minY = Math.min(minY, pos.getY(vi));
      maxY = Math.max(maxY, pos.getY(vi));
    }
    expect(minY).toBeCloseTo(0.56, 6); // 套筒 y 0.56–0.59（沪 3cm 反光膜上部环贴）
    expect(maxY).toBeCloseTo(0.59, 6);
    expect(triangleCount(geometry)).toBe(474); // 头注面数账
  });
});

describe('人行护栏段（pedestrian_barrier）：横杆 3 道结构锁', () => {
  it('横杆 3 道：x=±0.98 端截面顶点 y 全落 0.14/0.58/1.02 杆心 ±0.0165 带内（横杆式非密竖杆）', () => {
    const { geometry } = buildTracked(buildPedestrianBarrier);
    const pos = geometry.getAttribute('position');
    const railCenters = [0.14, 0.58, 1.02]; // 下/中/上横杆心（头注）
    let railVerts = 0;
    for (let i = 0; i < pos.count; i++) {
      if (Math.abs(Math.abs(pos.getX(i)) - 0.98) > 1e-3) continue; // 杆端截面（立柱/基座板顶点 x 偏离 0.98）
      railVerts++;
      const y = pos.getY(i);
      const nearest = Math.min(...railCenters.map((cy) => Math.abs(y - cy)));
      expect(nearest, `横杆顶点 y=${y} 应落三杆心带内`).toBeLessThanOrEqual(0.0165); // Ø32 → r 0.016 + 容差
    }
    expect(railVerts).toBeGreaterThan(0);
  });

  it('面数账 216 + 包围盒 w 2.05（基座板外凸 25mm×2）/ h 1.10（GB 50688 净高锚档）', () => {
    const { geometry } = buildTracked(buildPedestrianBarrier);
    expect(triangleCount(geometry)).toBe(216); // 头注面数账
    geometry.computeBoundingBox();
    expect(geometry.boundingBox!.max.x - geometry.boundingBox!.min.x).toBeCloseTo(2.05, 5);
    expect(geometry.boundingBox!.max.y).toBeCloseTo(1.1, 5);
  });
});

describe('标识牌（signpost）：四分层组账 + 牌面朝向', () => {
  it('四分层组账：materialIndex [0,1,2,3]（基座/立柱/牌面/指路带）+ 面数账 84', () => {
    const source = buildTracked(buildSignpost);
    const { geometry } = source;
    const material = materialsOf(source);
    expect(material).toHaveLength(4);
    expect(new Set(material).size).toBe(4); // 四分层各一实例
    expect(geometry.groups.map((g) => g.materialIndex)).toEqual([0, 1, 2, 3]);
    expect(triangleCount(geometry)).toBe(84); // 头注面数账
  });

  it('牌面/指路带组段 z > 0（正面朝 +Z）+ 总高 2.04 / 牌面宽 0.6', () => {
    const { geometry } = buildTracked(buildSignpost);
    const pos = geometry.getAttribute('position');
    for (const groupIndex of [2, 3]) {
      for (const vi of groupVertexIndices(geometry, groupIndex)) {
        expect(pos.getZ(vi), `组段 ${groupIndex} 顶点 z 应全正（正面朝 +Z）`).toBeGreaterThan(0);
      }
    }
    geometry.computeBoundingBox();
    expect(geometry.boundingBox!.max.y).toBeCloseTo(2.04, 5);
    expect(geometry.boundingBox!.max.x - geometry.boundingBox!.min.x).toBeCloseTo(0.6, 5);
  });
});
