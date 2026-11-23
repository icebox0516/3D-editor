import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../../src/domain/generation';
import type { Region, Vec2 } from '../../src/domain/project';
import { pointInPolygon } from '../../src/domain/polygon';
import {
  buildPlazaRegion,
  PLAZA_CURB_BASE_Y,
  PLAZA_CURB_TOP_Y,
  PLAZA_CURB_WIDTH,
  PLAZA_SURFACE_Y,
} from '../../src/generation/plazaRegion';
import {
  ROAD_CURB_BASE_Y,
  ROAD_CURB_TOP_Y,
  ROAD_SURFACE_Y,
} from '../../src/generation/roadNetwork';
import {
  FORMAL_BORDER_HEIGHT,
  FORMAL_COLUMN_SPACING_DEFAULT,
  FORMAL_EDGE_BAND_OF,
  FORMAL_HEMEROCALLIS_CLEARANCE,
  FORMAL_OPHIOPOGON_CLEARANCE,
  FORMAL_ROW_SPACING_DEFAULT,
  generateFlowerbed,
} from '../../src/generation/flowerbed';
import {
  createArtifactMaterials,
  PLAZA_PAVING_PARAMS,
} from '../../src/assets/materialRegistry';
import { availableLevelsOf, ASSET_CATALOG } from '../../src/assets/catalog';
import { generatableRegionCategories } from '../../src/generation/regionCatalog';

function plazaFixture(overrides: Partial<Region> = {}): Region {
  return {
    id: 'plaza-1',
    kind: 'region',
    name: '广场',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'plaza',
    preset: 'concrete',
    params: { density: 1, height: 0.18 },
    seed: 4242,
    layerId: 'layer-regions',
    ...overrides,
  };
}

function formalFixture(overrides: Partial<Region> = {}): Region {
  return {
    id: 'formal-1',
    kind: 'region',
    name: '规则花坛',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'flowerbed',
    preset: 'formal-bed',
    params: { density: 1, height: 0.18 },
    seed: 909,
    layerId: 'layer-regions',
    ...overrides,
  };
}

function distanceToEdge(point: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

function distanceToOutline(point: Vec2, outline: ReadonlyArray<Vec2>): number {
  let best = Infinity;
  for (let i = 0; i < outline.length; i += 1) {
    best = Math.min(best, distanceToEdge(point, outline[i]!, outline[(i + 1) % outline.length]!));
  }
  return best;
}

interface PlantPoint {
  assetId: string;
  x: number;
  y: number;
  scale: number;
}

/** 从实例矩阵汇总每株落点（设计坐标 x / y 与等比缩放）。 */
function plantPointsOf(artifacts: GeneratedArtifact[]): PlantPoint[] {
  const points: PlantPoint[] = [];
  for (const artifact of artifacts.filter((entry) => entry.role === 'plant')) {
    const instances = artifact.instances!;
    for (let i = 0; i < instances.length; i += 16) {
      const axisLength = Math.hypot(instances[i]!, instances[i + 1]!, instances[i + 2]!);
      points.push({
        assetId: artifact.assetId!,
        x: instances[i + 12]!,
        y: -instances[i + 14]!,
        scale: axisLength,
      });
    }
  }
  return points;
}

describe('buildPlazaRegion 广场四预设', () => {
  it('seed 恒定输出恒定；产出铺装＋收边两个 artifact 且 id/role/preset 稳定', () => {
    const region = plazaFixture();
    const a = buildPlazaRegion(region, 'concrete');
    const b = buildPlazaRegion(region, 'concrete');
    expect(a).toEqual(b);
    expect(a.map((artifact) => artifact.id)).toEqual(['plaza:plaza-1:paving', 'plaza:plaza-1:curb']);
    expect(a.map((artifact) => artifact.role)).toEqual(['paving', 'curb']);
    expect(a.every((artifact) => artifact.preset === 'concrete')).toBe(true);
    expect(a.every((artifact) => artifact.geometry !== undefined && artifact.lods === undefined)).toBe(true);
  });

  it('四预设齐全可生成；未知预设显式报错', () => {
    for (const preset of ['concrete', 'permeable-brick', 'stone', 'asphalt'] as const) {
      const artifacts = buildPlazaRegion(plazaFixture(), preset);
      expect(artifacts).toHaveLength(2);
      expect(artifacts.every((artifact) => artifact.preset === preset)).toBe(true);
    }
    expect(() => buildPlazaRegion(plazaFixture(), 'gravel' as string)).toThrow(/广场预设/);
  });

  it('铺装层：与道路路面同高、xz 包络与轮廓一致、UV＝世界米（世界坐标铺装分格输入）', () => {
    const [paving] = buildPlazaRegion(plazaFixture(), 'concrete') as [SingleGeometryArtifact];
    const { min, max } = paving.geometry.bounds;
    expect(min[1]).toBeCloseTo(PLAZA_SURFACE_Y, 5);
    expect(max[1]).toBeCloseTo(PLAZA_SURFACE_Y, 5);
    expect(min[0]).toBeCloseTo(-6, 5);
    expect(max[0]).toBeCloseTo(6, 5);
    expect(min[2]).toBeCloseTo(-4, 5);
    expect(max[2]).toBeCloseTo(4, 5);
    expect(PLAZA_SURFACE_Y).toBe(0.06);

    // UV＝设计坐标（世界米）：顶点 (x, z) ↔ uv (x, -z) 逐位对应（ShapeGeometry
    // 三角化后 rotateX(-π/2)——格线 shader 按世界坐标读 vUv）。
    const position = paving.geometry.attributes.position!;
    const uv = paving.geometry.attributes.uv!;
    expect(uv).toBeDefined();
    expect(position.array.length).toBe(uv.array.length / 2 * 3);
    for (let i = 0; i < position.array.length / 3; i += 1) {
      expect(uv.array[i * 2]!).toBeCloseTo(position.array[i * 3]!, 6);
      expect(uv.array[i * 2 + 1]!).toBeCloseTo(-position.array[i * 3 + 2]!, 6);
    }
    // 单材质面类几何统一补全区间组（材质数组按组渲染——无组＝零绘制）。
    expect(paving.geometry.groups.length).toBeGreaterThanOrEqual(1);
  });

  it('收边：沿轮廓的连续路缘石，顶面与道路路缘同高、宽 0.15，覆盖轮廓包络', () => {
    const [, curb] = buildPlazaRegion(plazaFixture(), 'stone') as [SingleGeometryArtifact, SingleGeometryArtifact];
    const { min, max } = curb.geometry.bounds;
    expect(min[1]).toBeCloseTo(PLAZA_CURB_BASE_Y, 5);
    expect(max[1]).toBeCloseTo(PLAZA_CURB_TOP_Y, 5);
    expect(PLAZA_CURB_TOP_Y).toBe(0.16);
    // 每侧外扩半宽（含补角）：包络宽度 = 轮廓跨度 + 石宽（近似）。
    expect(max[0] - min[0]).toBeGreaterThanOrEqual(12);
    expect(max[0] - min[0]).toBeLessThanOrEqual(12 + PLAZA_CURB_WIDTH + 0.05);
    expect(max[2] - min[2]).toBeGreaterThanOrEqual(8);
    expect(max[2] - min[2]).toBeLessThanOrEqual(8 + PLAZA_CURB_WIDTH + 0.05);
  });

  it('高度常量与道路单源恒等（重门评审处置③：接道路无台阶/路缘同高跨断言）', () => {
    expect(PLAZA_SURFACE_Y).toBe(ROAD_SURFACE_Y);
    expect(PLAZA_CURB_TOP_Y).toBe(ROAD_CURB_TOP_Y);
    expect(PLAZA_CURB_BASE_Y).toBe(ROAD_CURB_BASE_Y);
  });

  it('广场进入可生成类别列表（渐进点亮：T5 亮广场、T11 亮停车场——五类全量）', () => {
    expect(new Set(generatableRegionCategories()))
      .toEqual(new Set(['flowerbed', 'grass', 'water', 'plaza', 'parking']));
  });
});

describe('广场铺装材质（格线入 shader，UV 按世界坐标）', () => {
  it('四预设分格参数单源：混凝土大格 / 透水砖小格错缝 / 石材错缝 / 沥青无格', () => {
    expect(Object.keys(PLAZA_PAVING_PARAMS)).toEqual(
      ['concrete', 'permeable-brick', 'stone', 'asphalt'],
    );
    // 混凝土大格：3m 分格、无错缝。
    expect(PLAZA_PAVING_PARAMS.concrete.cellX).toBe(3);
    expect(PLAZA_PAVING_PARAMS.concrete.cellY).toBe(3);
    expect(PLAZA_PAVING_PARAMS.concrete.stagger).toBe(0);
    // 透水砖小格：0.2×0.1、隔行半砖错缝。
    expect(PLAZA_PAVING_PARAMS['permeable-brick'].cellX).toBeCloseTo(0.2, 10);
    expect(PLAZA_PAVING_PARAMS['permeable-brick'].cellY).toBeCloseTo(0.1, 10);
    expect(PLAZA_PAVING_PARAMS['permeable-brick'].stagger).toBe(0.5);
    // 石材错缝：板缝错缝排布。
    expect(PLAZA_PAVING_PARAMS.stone.stagger).toBe(0.5);
    // 沥青无格。
    expect(PLAZA_PAVING_PARAMS.asphalt.gridless).toBe(true);
    // 各预设基色互异（材质面差异）。
    const bases = Object.values(PLAZA_PAVING_PARAMS).map((params) => params.baseColor.join(','));
    expect(new Set(bases).size).toBe(4);
  });

  it('四预设产出互异 shader 材质：程序缓存键互异、分格 uniforms 与单源一致', () => {
    const bundles = new Map<string, ReturnType<typeof createArtifactMaterials>>();
    for (const preset of ['concrete', 'permeable-brick', 'stone', 'asphalt'] as const) {
      const bundle = createArtifactMaterials({ id: `plaza:p:paving`, role: 'paving', preset });
      bundles.set(preset, bundle);
      expect(bundle.materials).toHaveLength(1);
      const material = bundle.materials[0] as THREE.MeshStandardMaterial;
      expect(material.customProgramCacheKey()).not.toBe('');
      // 分格 uniforms 挂在 userData（onBeforeCompile 前即可读，编译期注入 shader.uniforms）。
      const pattern = material.userData.plazaPattern as {
        uCellSize: { value: THREE.Vector2 };
        uJoint: { value: number };
        uGridOn: { value: number };
      };
      expect(pattern).toBeDefined();
      const params = PLAZA_PAVING_PARAMS[preset];
      expect(pattern.uCellSize.value.x).toBeCloseTo(params.cellX, 10);
      expect(pattern.uCellSize.value.y).toBeCloseTo(params.cellY, 10);
      expect(pattern.uJoint.value).toBeCloseTo(params.joint, 10);
      expect(pattern.uGridOn.value).toBe(params.gridless ? 0 : 1);
    }
    const keys = [...bundles.values()].map((bundle) =>
      (bundle.materials[0] as THREE.MeshStandardMaterial).customProgramCacheKey());
    expect(new Set(keys).size).toBe(4);
    for (const bundle of bundles.values()) bundle.dispose();
  });

  it('道路铺装（无 preset）保持阶段 1 透水砖纹理路径，不回归', () => {
    const road = createArtifactMaterials({ id: 'road-network:main:paving', role: 'paving' });
    const material = road.materials[0] as THREE.MeshStandardMaterial;
    expect(material.map).toBeDefined();
    expect(material.userData.plazaPattern).toBeUndefined();
    road.dispose();
  });

  it('铺装基色按 sRGB 约定转 linear 消费（重门评审处置①：直写线性分量会系统性偏亮）', () => {
    for (const preset of ['concrete', 'permeable-brick', 'stone', 'asphalt'] as const) {
      const bundle = createArtifactMaterials({ id: 'plaza:p:paving', role: 'paving', preset });
      const material = bundle.materials[0] as THREE.MeshStandardMaterial;
      const pattern = material.userData.plazaPattern as { uBaseColor: { value: THREE.Color } };
      const srgbRed = PLAZA_PAVING_PARAMS[preset].baseColor[0] / 255;
      // sRGB→linear 在 (0,1) 内恒压暗（0.5 sRGB ≈ 0.214 linear）；未转换的
      // 数值直写（0.29 沥青）将以中灰渲染——本断言钉住转换确实发生。
      expect(pattern.uBaseColor.value.r).toBeGreaterThan(0);
      expect(pattern.uBaseColor.value.r).toBeLessThan(srgbRed);
      if (preset === 'asphalt') {
        // [74,74,76]：linear ≈ 0.0685（直写为 0.2902）。
        expect(pattern.uBaseColor.value.r).toBeGreaterThan(0.05);
        expect(pattern.uBaseColor.value.r).toBeLessThan(0.09);
      }
      bundle.dispose();
    }
  });
});

describe('generateFlowerbed formal-bed 规则行列种植', () => {
  it('seed 恒定输出恒定；换 seed 后实例矩阵变化（行列落点确定，株姿/形态随 seed）', () => {
    const region = formalFixture();
    const a = generateFlowerbed(region);
    const b = generateFlowerbed(region);
    expect(a).toEqual(b);
    const changed = generateFlowerbed({ ...region, seed: region.seed + 1 });
    const matricesOf = (artifacts: GeneratedArtifact[]): number[] =>
      artifacts
        .filter((artifact) => artifact.role === 'plant')
        .flatMap((artifact) => Array.from(artifact.instances ?? []));
    expect(matricesOf(changed)).not.toEqual(matricesOf(a));
  });

  it('产物结构：土壤＋硬质边缘＋萱草/麦冬实例（lods 三档、scatter 标记、default 卡）', () => {
    const a = generateFlowerbed(formalFixture());
    expect(a.some((artifact) => artifact.id === 'flowerbed:formal-1:soil')).toBe(true);
    const border = a.find((artifact) => artifact.id === 'flowerbed:formal-1:border') as SingleGeometryArtifact;
    expect(border).toBeDefined();
    expect(border.preset).toBe('formal-bed');
    const plants = a.filter((artifact) => artifact.role === 'plant');
    expect(plants.length).toBeGreaterThanOrEqual(2);
    const assetIds = new Set(plants.flatMap((artifact) => [artifact.assetId!]));
    expect(assetIds).toEqual(new Set(['asset_herb_hemerocallis', 'asset_herb_ophiopogon']));
    for (const artifact of plants) {
      expect(artifact.scatter).toBe(true);
      expect(artifact.preset).toBe('default');
      expect(artifact.geometry).toBeUndefined();
      const entry = ASSET_CATALOG.find((candidate) => candidate.id === artifact.assetId)!;
      expect(Object.keys(artifact.lods ?? {})).toEqual([...availableLevelsOf(entry)]);
      expect(artifact.lods!.high!.attributes.position.array.length).toBeGreaterThan(0);
    }
  });

  it('规则行列：中央行株距＝列距、行距＝行距参数；行距参数可调（0.8 → 行间距变化）', () => {
    const region = formalFixture();
    const points = plantPointsOf(generateFlowerbed(region));
    // 主体萱草：中央行（|y| 最小的一行）内相邻株距恒＝列距 0.5。
    const hemerocallis = points.filter((point) => point.assetId === 'asset_herb_hemerocallis');
    const ys = [...new Set(hemerocallis.map((point) => Math.round(point.y * 1e6) / 1e6))]
      .sort((left, right) => left - right);
    const middleRowY = ys.reduce((closest, y) => (Math.abs(y) < Math.abs(closest) ? y : closest), ys[0]!);
    const row = hemerocallis
      .filter((point) => Math.abs(point.y - middleRowY) < 1e-6)
      .map((point) => point.x)
      .sort((left, right) => left - right);
    expect(row.length).toBeGreaterThanOrEqual(8);
    for (let i = 1; i < row.length; i += 1) {
      expect(row[i]! - row[i - 1]!).toBeCloseTo(FORMAL_COLUMN_SPACING_DEFAULT, 5);
    }
    // 相邻行距恒＝0.5（取中央段无裁剪的行序列差分）。
    const diffs: number[] = [];
    for (let i = 1; i < ys.length; i += 1) diffs.push(ys[i]! - ys[i - 1]!);
    expect(Math.min(...diffs)).toBeCloseTo(FORMAL_ROW_SPACING_DEFAULT, 5);

    // 行距参数 0.8：最小行间距随之变大。
    const wider = formalFixture({ params: { density: 1, height: 0.18, rowSpacing: 0.8 } });
    const widerPoints = plantPointsOf(generateFlowerbed(wider))
      .filter((point) => point.assetId === 'asset_herb_hemerocallis');
    const widerYs = [...new Set(widerPoints.map((point) => Math.round(point.y * 1e6) / 1e6))]
      .sort((left, right) => left - right);
    const widerDiffs: number[] = [];
    for (let i = 1; i < widerYs.length; i += 1) widerDiffs.push(widerYs[i]! - widerYs[i - 1]!);
    expect(Math.min(...widerDiffs)).toBeCloseTo(0.8, 5);
  });

  it('萱草为主体、麦冬沿边行：边行全部落在镶边带内、主体全部在带外', () => {
    const region = formalFixture();
    const points = plantPointsOf(generateFlowerbed(region));
    const band = FORMAL_EDGE_BAND_OF(
      region.params.rowSpacing ?? FORMAL_ROW_SPACING_DEFAULT,
      region.params.columnSpacing ?? FORMAL_COLUMN_SPACING_DEFAULT,
    );
    const hemerocallis = points.filter((point) => point.assetId === 'asset_herb_hemerocallis');
    const ophiopogon = points.filter((point) => point.assetId === 'asset_herb_ophiopogon');
    // 萱草为主体（12×8 行列格中内域格远多于边行）。
    expect(hemerocallis.length).toBeGreaterThan(ophiopogon.length * 2);
    for (const point of ophiopogon) {
      expect(pointInPolygon(point, region.outline)).toBe(true);
      expect(distanceToOutline(point, region.outline)).toBeLessThanOrEqual(band + FORMAL_OPHIOPOGON_CLEARANCE + 1e-9);
      expect(distanceToOutline(point, region.outline)).toBeGreaterThanOrEqual(FORMAL_OPHIOPOGON_CLEARANCE - 1e-9);
    }
    for (const point of hemerocallis) {
      expect(pointInPolygon(point, region.outline)).toBe(true);
      expect(distanceToOutline(point, region.outline)).toBeGreaterThan(band);
    }
    // 麦冬镶边行确有产出（不空 ring）。
    expect(ophiopogon.length).toBeGreaterThan(0);
  });

  it('边界裁剪不出半截株：主体萱草全株落入轮廓（离边 ≥ 主体株冠半径）', () => {
    const region = formalFixture();
    const points = plantPointsOf(generateFlowerbed(region));
    for (const point of points) {
      const clearance = point.assetId === 'asset_herb_hemerocallis'
        ? FORMAL_HEMEROCALLIS_CLEARANCE
        : FORMAL_OPHIOPOGON_CLEARANCE;
      expect(distanceToOutline(point, region.outline)).toBeGreaterThanOrEqual(clearance - 1e-9);
      // 落点高度＝土壤顶面（矩阵平移 y）。
    }
    // 每株矩阵 y＝params.height（与 natural-mixed 同位落土面）。
    const artifacts = generateFlowerbed(region);
    for (const artifact of artifacts.filter((entry) => entry.role === 'plant')) {
      for (let i = 0; i < artifact.instances!.length; i += 16) {
        expect(artifact.instances![i + 13]!).toBeCloseTo(region.params.height, 5);
      }
    }
  });

  it('硬质边缘定档：石缘高出土面 FORMAL_BORDER_HEIGHT、宽 0.08；natural-mixed 保持土缘 0.12', () => {
    const formal = generateFlowerbed(formalFixture());
    const formalBorder = formal.find((artifact) => artifact.id === 'flowerbed:formal-1:border') as SingleGeometryArtifact;
    const { min, max } = formalBorder.geometry.bounds;
    expect(min[1]).toBeCloseTo(0.18, 5);
    expect(max[1]).toBeCloseTo(0.18 + FORMAL_BORDER_HEIGHT, 5);
    // 阶段 1 遗留「0.08m 不可辨」定档锁定（加高/加对比对比后定档——见 task-5b.md）。
    expect(FORMAL_BORDER_HEIGHT).toBeGreaterThan(0.12);

    const natural = generateFlowerbed(formalFixture({ preset: 'natural-mixed', id: 'region-1' }));
    const naturalBorder = natural.find((artifact) => artifact.id === 'flowerbed:region-1:border') as SingleGeometryArtifact;
    expect(naturalBorder.geometry.bounds.max[1]!).toBeCloseTo(0.18 + 0.12, 5);
  });

  it('边缘材质两分支：formal-bed＝硬质石缘、natural-mixed＝土缘（互异且与 formal 几何同源）', () => {
    const formal = createArtifactMaterials({ id: 'flowerbed:f:border', role: 'border', preset: 'formal-bed' });
    const natural = createArtifactMaterials({ id: 'flowerbed:f:border', role: 'border', preset: 'natural-mixed' });
    expect(formal.materials).toHaveLength(1);
    expect(natural.materials).toHaveLength(1);
    const formalMap = (formal.materials[0] as THREE.MeshStandardMaterial).map!;
    const naturalMap = (natural.materials[0] as THREE.MeshStandardMaterial).map!;
    expect(formalMap.uuid).not.toBe(naturalMap.uuid);
    formal.dispose();
    natural.dispose();
  });

  it('formal-bed 与 natural-mixed 散布形态互异：规则行列 vs 自然散布（同轮廓同 seed）', () => {
    const region = formalFixture();
    const formal = plantPointsOf(generateFlowerbed(region));
    const natural = plantPointsOf(generateFlowerbed({ ...region, preset: 'natural-mixed' }));
    expect(formal.length).toBeGreaterThan(0);
    expect(natural.length).toBeGreaterThan(0);
    // 物种构成互异：natural＝芒草/葱莲，formal＝萱草/麦冬。
    expect(new Set(formal.map((point) => point.assetId)))
      .toEqual(new Set(['asset_herb_hemerocallis', 'asset_herb_ophiopogon']));
    expect(new Set(natural.map((point) => point.assetId)))
      .toEqual(new Set(['asset_herb_miscanthus', 'asset_herb_zephyranthes']));
  });

  it('未知花坛预设显式报错', () => {
    expect(() => generateFlowerbed(formalFixture({ preset: 'wild' as string }))).toThrow(/花坛预设/);
  });
});
