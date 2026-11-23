import { expect, describe, it } from 'vitest';
import * as ClipperLib from 'clipper-lib';
import type { ParkPath, Vec2 } from '../../src/domain/project';
import {
  buildRoadNetwork,
  CLIPPER_SCALE,
  generateRoadNetwork,
  offsetCenterline,
  unionRoadRibbons,
} from '../../src/generation/roadNetwork';

const SCALE_SQUARED = CLIPPER_SCALE * CLIPPER_SCALE;

function roadFixture(id: string, points: Vec2[], overrides: Partial<ParkPath> = {}): ParkPath {
  return {
    id, kind: 'path', points, category: 'road', preset: 'permeable-paver',
    params: { width: 2 }, seed: 1, layerId: 'layer-paths', ...overrides,
  };
}

const pathArea = (path: ClipperLib.Path): number => Math.abs(ClipperLib.Clipper.Area(path)) / SCALE_SQUARED;

describe('offsetCenterline', () => {
  it('把 20m 中心线偏移为 2m 宽平头闭合带，面积精确 40m²', () => {
    const ribbons = offsetCenterline([{ x: -10, y: 0 }, { x: 10, y: 0 }], 2);
    expect(ribbons).toHaveLength(1);
    expect(ribbons[0]!.length).toBeGreaterThanOrEqual(4);
    expect(pathArea(ribbons[0]!)).toBeCloseTo(40, 6);
  });

  it('只用整数坐标：所有顶点都是 SCALE 缩放后的整数', () => {
    const ribbons = offsetCenterline([{ x: -1.25, y: 0 }, { x: 2.5, y: 1 }], 2);
    for (const point of ribbons[0] ?? []) {
      expect(Number.isInteger(point.X)).toBe(true);
      expect(Number.isInteger(point.Y)).toBe(true);
    }
  });
});

describe('unionRoadRibbons', () => {
  it('十字两条带并集为单一轮廓，重叠区只算一次（40+40−2×2=76m²）', () => {
    const ribbons = [
      offsetCenterline([{ x: -10, y: 0 }, { x: 10, y: 0 }], 2),
      offsetCenterline([{ x: 0, y: -10 }, { x: 0, y: 10 }], 2),
    ];
    const tree = unionRoadRibbons(ribbons);
    const contours: ClipperLib.Path[] = [];
    for (let node = tree.GetFirst(); node; node = node.GetNext()) contours.push(node.Contour());
    // 十字并集：单一外轮廓（等价于矩形四角各切掉一个 1×1 直角 → 8×(2×2)+4×(1×1)+... 面积 76）。
    expect(contours).toHaveLength(1);
    expect(pathArea(contours[0]!)).toBeCloseTo(76, 6);
  });

  it('分离的两条路并集得到两个外轮廓', () => {
    const ribbons = [
      offsetCenterline([{ x: -10, y: 0 }, { x: 10, y: 0 }], 2),
      offsetCenterline([{ x: -10, y: 8 }, { x: 10, y: 8 }], 2),
    ];
    const tree = unionRoadRibbons(ribbons);
    const contours: ClipperLib.Path[] = [];
    for (let node = tree.GetFirst(); node; node = node.GetNext()) contours.push(node.Contour());
    expect(contours).toHaveLength(2);
    expect(contours.reduce((sum, contour) => sum + pathArea(contour), 0)).toBeCloseTo(80, 6);
  });
});

describe('buildRoadNetwork', () => {
  const horizontal = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
  const vertical = roadFixture('p2', [{ x: 0, y: -10 }, { x: 0, y: 10 }]);

  it('同高程十字路口：交点去重、面积 76、单一连续路面', () => {
    const result = buildRoadNetwork([horizontal, vertical]);
    expect(result.junctions).toEqual([{ x: 0, y: 0, kind: 'cross', pathIds: ['p1', 'p2'] }]);
    expect(Math.abs(result.area)).toBeCloseTo(76, 6); // 40 + 40 - 2*2
    expect(result.surfacePaths).toHaveLength(1);
  });

  it('surfaceShapes 与 surfacePaths 同源：十字并集只有一个外轮廓 shape', () => {
    const result = buildRoadNetwork([horizontal, vertical]);
    expect(result.surfaceShapes).toHaveLength(1);
    const shape = result.surfaceShapes[0]!;
    expect(shape.holes).toHaveLength(0);
    expect(shape.extractPoints(12).shape.length).toBeGreaterThanOrEqual(4);
  });

  it('确定性：同输入两次构建逐位一致', () => {
    const a = buildRoadNetwork([horizontal, vertical]);
    const b = buildRoadNetwork([horizontal, vertical]);
    expect(a.area).toBeCloseTo(b.area, 9);
    expect(a.junctions).toEqual(b.junctions);
    expect(a.surfacePaths).toEqual(b.surfacePaths);
  });

  it('共享端点的 L 形路口只记一个交点（Task 9 起归类 corner）', () => {
    const a = roadFixture('p1', [{ x: 0, y: 0 }, { x: 10, y: 0 }]);
    const b = roadFixture('p2', [{ x: 0, y: 0 }, { x: 0, y: 10 }]);
    const result = buildRoadNetwork([a, b]);
    expect(result.junctions).toEqual([{ x: 0, y: 0, kind: 'corner', pathIds: ['p1', 'p2'] }]);
    // 平头端不外伸：重叠只在共享端点的同一象限 1×1，并集 20 + 20 − 1 = 39。
    expect(Math.abs(result.area)).toBeCloseTo(39, 6);
  });

  it('折线路径按宽度偏移，三条路两两相交给出三个交点', () => {
    const a = roadFixture('p1', [{ x: -10, y: -6 }, { x: 10, y: 6 }]);
    const b = roadFixture('p2', [{ x: -10, y: 6 }, { x: 10, y: -6 }]);
    const c = roadFixture('p3', [{ x: 0, y: -10 }, { x: 0, y: 10 }]);
    const junctions = buildRoadNetwork([a, b, c]).junctions;
    expect(junctions).toHaveLength(3);
    for (const junction of junctions) expect(junction.kind).toBe('cross');
    const keys = junctions.map((junction) => `${junction.pathIds[0]}|${junction.pathIds[1]}`);
    expect(keys).toEqual(['p1|p2', 'p1|p3', 'p2|p3']);
  });

  it('不相交的两条路没有 junction，仍渲染两个路面', () => {
    const result = buildRoadNetwork([
      roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]),
      roadFixture('p2', [{ x: -10, y: 8 }, { x: 10, y: 8 }]),
    ]);
    expect(result.junctions).toEqual([]);
    expect(result.surfacePaths).toHaveLength(2);
    expect(result.surfaceShapes).toHaveLength(2);
  });

  it('非 road 类别的路径不参与道路网络', () => {
    const wall = roadFixture('p9', [{ x: 0, y: -10 }, { x: 0, y: 10 }], { category: 'hedge', preset: 'hedge-box' });
    const result = buildRoadNetwork([wall]);
    expect(result.surfacePaths).toHaveLength(0);
    expect(result.area).toBeCloseTo(0, 6);
    expect(result.junctions).toEqual([]);
  });
});

describe('generateRoadNetwork', () => {
  const horizontal = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
  const vertical = roadFixture('p2', [{ x: 0, y: -10 }, { x: 0, y: 10 }]);

  it('产出 paving 与 curb 两个 artifact：路面在 0.06、路缘顶面 0.16', () => {
    const artifacts = generateRoadNetwork([horizontal, vertical]);
    expect(artifacts.map((artifact) => artifact.role).sort()).toEqual(['curb', 'paving']);
    const paving = artifacts.find((artifact) => artifact.role === 'paving')!;
    const curb = artifacts.find((artifact) => artifact.role === 'curb')!;
    // 设计 (x,y) → 世界 (x, 0, -y)；平头端不外伸，十字路面包围 x∈[-10,10]、z∈[-10,10]。
    expect(paving.geometry.bounds.min[0]).toBeCloseTo(-10, 3);
    expect(paving.geometry.bounds.max[0]).toBeCloseTo(10, 3);
    expect(paving.geometry.bounds.min[2]).toBeCloseTo(-10, 3);
    expect(paving.geometry.bounds.max[2]).toBeCloseTo(10, 3);
    // 路面是 y=0.06 的单一连续面片。
    expect(paving.geometry.bounds.min[1]).toBeCloseTo(0.06, 6);
    expect(paving.geometry.bounds.max[1]).toBeCloseTo(0.06, 6);
    // 路缘沿并集边界，顶面 0.16，底部略低于路面避免缝隙。
    expect(curb.geometry.bounds.max[1]).toBeCloseTo(0.16, 6);
    expect(curb.geometry.bounds.min[1]).toBeLessThan(0.06);
    // UV 以世界米为单位：十字路面顶点 UV 覆盖 [-10,10]。
    const uv = paving.geometry.attributes.uv!;
    let minU = Infinity; let maxU = -Infinity;
    for (let i = 0; i < uv.array.length; i += 2) {
      minU = Math.min(minU, uv.array[i]!);
      maxU = Math.max(maxU, uv.array[i]!);
    }
    expect(minU).toBeCloseTo(-10, 3);
    expect(maxU).toBeCloseTo(10, 3);
  });

  it('确定性：同输入两次生成的可转移数据逐位一致', () => {
    const a = generateRoadNetwork([horizontal, vertical]);
    const b = generateRoadNetwork([horizontal, vertical]);
    expect(a).toEqual(b);
  });

  it('artifact id 与 owner 对应道路网络（path-network:main）', () => {
    const artifacts = generateRoadNetwork([horizontal]);
    for (const artifact of artifacts) expect(artifact.id.startsWith('road-network:')).toBe(true);
  });
});
