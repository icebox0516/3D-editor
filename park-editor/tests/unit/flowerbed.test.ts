import { describe, expect, it } from 'vitest';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../../src/domain/generation';
import type { Region, Vec2 } from '../../src/domain/project';
import { pointInPolygon } from '../../src/domain/polygon';
import { morphSeedOf } from '../../src/assets/legacy/shapeFamily';
import { ASSET_CATALOG, availableLevelsOf } from '../../src/assets/catalog';
import { generateFlowerbed } from '../../src/generation/flowerbed';

function flowerbedFixture(overrides: Partial<Region> = {}): Region {
  return {
    id: 'region-1',
    kind: 'region',
    name: '花坛',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'flowerbed',
    preset: 'natural-mixed',
    params: { density: 1, height: 0.18 },
    seed: 12345,
    layerId: 'layer-regions',
    ...overrides,
  };
}

const morphSeedSlots = (assetId: string) =>
  Array.from({ length: 8 }, (_, slot) => morphSeedOf(assetId, slot));

const matricesOf = (artifacts: GeneratedArtifact[], assetId: string): number[] =>
  artifacts
    .filter((artifact) => artifact.assetId === assetId)
    .flatMap((artifact) => Array.from(artifact.instances ?? []));

function distanceToEdge(point: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

/** 点到多边形边界的最短距离（散布「离边 ≥0.25m」断言用，与实现同式）。 */
function distanceToOutline(point: Vec2, outline: ReadonlyArray<Vec2>): number {
  let best = Infinity;
  for (let i = 0; i < outline.length; i += 1) {
    best = Math.min(best, distanceToEdge(point, outline[i]!, outline[(i + 1) % outline.length]!));
  }
  return best;
}

describe('generateFlowerbed', () => {
  it('同 region 两次生成逐位一致，换 seed 后芒草矩阵汇总变化', () => {
    const region = flowerbedFixture();
    const a = generateFlowerbed(region);
    const b = generateFlowerbed(region);
    expect(a).toEqual(b);

    const changed = generateFlowerbed({ ...region, seed: region.seed + 1 });
    expect(changed.find((x) => x.assetId === 'asset_herb_miscanthus')?.instances)
      .not.toEqual(a.find((x) => x.assetId === 'asset_herb_miscanthus')?.instances);
    expect(matricesOf(changed, 'asset_herb_miscanthus'))
      .not.toEqual(matricesOf(a, 'asset_herb_miscanthus'));
    expect(matricesOf(changed, 'asset_herb_zephyranthes'))
      .not.toEqual(matricesOf(a, 'asset_herb_zephyranthes'));
  });

  it('每株矩阵落点在轮廓内、Y 为土壤顶面高度，且平移/旋转/缩放齐全', () => {
    const region = flowerbedFixture();
    const a = generateFlowerbed(region);
    for (const artifact of a.filter((x) => x.role === 'plant')) {
      expect(artifact.instances).toBeDefined();
      const instances = artifact.instances!;
      expect(instances.length % 16).toBe(0);
      expect(instances.length / 16).toBeGreaterThanOrEqual(1);
      for (let i = 0; i < instances.length; i += 16) {
        expect(pointInPolygon(
          { x: instances[i + 12]!, y: -instances[i + 14]! },
          region.outline,
        )).toBe(true);
        expect(instances[i + 13]!).toBeCloseTo(region.params.height, 5);
        // 等比缩放 0.85–1.10：矩阵三轴基向量长度一致并落在带内。
        const axisLength = (offset: number) => Math.hypot(
          instances[i + offset]!,
          instances[i + offset + 1]!,
          instances[i + offset + 2]!,
        );
        const scaleX = axisLength(0);
        const scaleY = axisLength(4);
        const scaleZ = axisLength(8);
        expect(scaleX).toBeCloseTo(scaleY, 5);
        expect(scaleY).toBeCloseTo(scaleZ, 5);
        expect(scaleX).toBeGreaterThanOrEqual(0.85);
        expect(scaleX).toBeLessThanOrEqual(1.10);
      }
    }
  });

  it('按几何键分组：artifact ID 即 plant:asset:preset:seed（多档单 Artifact），seed 只取形态槽', () => {
    const region = flowerbedFixture();
    const a = generateFlowerbed(region);
    const plantArtifacts = a.filter((x) => x.role === 'plant');
    expect(plantArtifacts.length).toBeGreaterThanOrEqual(2);

    const ids = plantArtifacts.map((artifact) => artifact.id);
    expect(new Set(ids).size).toBe(ids.length);

    let miscanthusSeen = 0;
    let zephyranthesSeen = 0;
    for (const artifact of plantArtifacts) {
      expect(artifact.preset).toBe('default');
      // 多档实例类 artifact：几何只经 lods 承载（重门评审处置②：花坛请求物种
      // 声明全档——catalog 声明 high/mid/low 即三档实含，缺省声明物种为单档），
      // 无 level 标量；档位顺序＝质量序高→低（availableLevelsOf 单源）。
      expect(artifact.geometry).toBeUndefined();
      expect('level' in artifact).toBe(false);
      const entry = ASSET_CATALOG.find((candidate) => candidate.id === artifact.assetId)!;
      expect(Object.keys(artifact.lods ?? {})).toEqual([...availableLevelsOf(entry)]);
      const seed = Number(artifact.id.split(':').at(-1));
      const slots = morphSeedSlots(artifact.assetId!);
      expect(slots).toContain(seed);
      const total = Array.from(artifact.instances ?? []).length / 16;
      expect(total).toBeGreaterThanOrEqual(1);
      if (artifact.assetId === 'asset_herb_miscanthus') miscanthusSeen += total;
      if (artifact.assetId === 'asset_herb_zephyranthes') zephyranthesSeen += total;
    }
    // 面积 96m²、密度 1：芒草 max(1, floor(96*0.08))=7，葱莲 floor(96*0.9)=86。
    expect(miscanthusSeen).toBe(7);
    expect(zephyranthesSeen).toBe(86);
  });

  it('不同形态 seed 的 artifact 各自持有独立几何数据', () => {
    const region = flowerbedFixture();
    const a = generateFlowerbed(region);
    const plantArtifacts = a.filter((x) => x.role === 'plant');
    for (let i = 0; i < plantArtifacts.length; i += 1) {
      for (let j = i + 1; j < plantArtifacts.length; j += 1) {
        const left = plantArtifacts[i]!;
        const right = plantArtifacts[j]!;
        if (left.assetId !== right.assetId) continue;
        expect(left.lods!.mid!.attributes.position.array)
          .not.toEqual(right.lods!.mid!.attributes.position.array);
      }
    }
  });

  it('散布约束直接断言：每株离边 ≥0.25m，同物种株距 ≥0.7（芒草）/0.22（葱莲）', () => {
    const region = flowerbedFixture();
    const a = generateFlowerbed(region);
    const minSpacing: Record<string, number> = {
      'asset_herb_miscanthus': 0.7,
      'asset_herb_zephyranthes': 0.22,
    };
    const bySpecies = new Map<string, Vec2[]>();
    for (const artifact of a.filter((x) => x.role === 'plant')) {
      const points = bySpecies.get(artifact.assetId!) ?? [];
      bySpecies.set(artifact.assetId!, points);
      const instances = artifact.instances!;
      for (let i = 0; i < instances.length; i += 16) {
        const point: Vec2 = { x: instances[i + 12]!, y: -instances[i + 14]! };
        expect(distanceToOutline(point, region.outline)).toBeGreaterThanOrEqual(0.25 - 1e-9);
        points.push(point);
      }
    }
    for (const [assetId, points] of bySpecies) {
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          expect(
            Math.hypot(points[i]!.x - points[j]!.x, points[i]!.y - points[j]!.y),
            `${assetId} 株 ${i}–${j} 间距`,
          ).toBeGreaterThanOrEqual(minSpacing[assetId]! - 1e-9);
        }
      }
    }
  });

  it('土壤顶面位于 params.height、侧面从 0 到顶面且不渲染底面', () => {
    const height = 0.26;
    const region = flowerbedFixture({ params: { density: 1, height } });
    const a = generateFlowerbed(region);
    const soil = a.find((artifact) => artifact.role === 'soil') as SingleGeometryArtifact;
    expect(soil).toBeDefined();
    expect(soil.id).toBe('flowerbed:region-1:soil');
    const { min, max } = soil.geometry.bounds;
    expect(min[1]).toBeCloseTo(0, 5);
    expect(max[1]).toBeCloseTo(height, 5);
    // 顶面 group + 侧面 group 两个材质组。
    expect(soil.geometry.groups.map((group) => group.materialIndex)).toEqual([0, 1]);
    // 12×8 矩形：xz 包络与轮廓一致。
    expect(min[0]).toBeCloseTo(-6, 5);
    expect(max[0]).toBeCloseTo(6, 5);
    expect(min[2]).toBeCloseTo(-4, 5);
    expect(max[2]).toBeCloseTo(4, 5);
  });

  it('边缘（natural-mixed＝土缘）位于土壤顶面之上，宽 0.08、高 0.12', () => {
    const height = 0.18;
    const region = flowerbedFixture({ params: { density: 1, height } });
    const a = generateFlowerbed(region);
    const border = a.find((artifact) => artifact.role === 'border') as SingleGeometryArtifact;
    expect(border).toBeDefined();
    expect(border.id).toBe('flowerbed:region-1:border');
    // Task 5：natural-mixed 边缘 preset 随行（材质＝土缘分支）。
    expect(border.preset).toBe('natural-mixed');
    const { min, max } = border.geometry.bounds;
    expect(min[1]).toBeCloseTo(height, 5);
    expect(max[1]).toBeCloseTo(height + 0.12, 5);
    // 包络宽度 = 轮廓跨度 + 石块宽（每侧外扩半宽，含补角后近似 0.08）。
    expect(max[0] - min[0]).toBeGreaterThanOrEqual(12);
    expect(max[0] - min[0]).toBeLessThanOrEqual(12.2);
  });

  it('密度缩放株数：density 2 时芒草 15 株、葱莲 172 株', () => {
    const region = flowerbedFixture({ params: { density: 2, height: 0.18 } });
    const a = generateFlowerbed(region);
    expect(matricesOf(a, 'asset_herb_miscanthus').length / 16)
      .toBe(Math.max(1, Math.floor(96 * 0.08 * 2)));
    expect(matricesOf(a, 'asset_herb_zephyranthes').length / 16)
      .toBe(Math.floor(96 * 0.9 * 2));
  });
});
