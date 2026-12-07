import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  createDefaultProject, type ParkPath, type Vec2,
} from '../../src/domain/project';
import {
  MATERIAL_ROLES, MATERIAL_ROLE_NAMES, type GeneratedArtifact, type SingleGeometryArtifact,
} from '../../src/domain/generation';
import {
  DEFAULT_HEDGE_PRESET,
  HEDGE_ORGANIC_ASSET_HEIGHT,
  HEDGE_ORGANIC_ASSET_ID,
  HEDGE_PRESETS,
  HEDGE_PRESET_CATALOG,
  buildHedgeArtifacts,
  hedgePresetOf,
  isHedgePreset,
  planOrganicBandPlacements,
} from '../../src/generation/hedgePath';
import { buildRoadNetwork, generateRoadNetwork } from '../../src/generation/roadNetwork';
import { buildSnapshot } from '../../src/snapshot/snapshotBuilder';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { useEditorStore } from '../../src/state/editorStore';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import type { GenerateRequest, GenerateSuccess } from '../../src/domain/generation';
import type { GenerationState } from '../../src/state/editorStore';

/**
 * 计划 Task 8 定向 unit（T8b 实现段）：绿篱两预设。
 * - formal-hedge＝沿路径连续修剪绿篱体（包络高度×厚度带噪声、表面叶卡壳层
 *   非光面、端头收边、role hedge）；organic-band＝沿路散布冬青卫矛实例
 *   （双行错位＋密度、走分块实例池 scatter 标记）；
 * - 实例数随长度与密度线性、落地无悬空、高度/厚度/密度可调；
 * - 两预设切换原位重算（同 owner 重发）；不参与路网；seed 确定；撤销/重做。
 */

function hedgeFixture(
  id: string, points: Vec2[], overrides: Partial<ParkPath> = {},
): ParkPath {
  return {
    id, kind: 'path', points, category: 'hedge', preset: 'formal-hedge',
    params: { width: 0.5, height: 0.9, density: 1 }, seed: 21, layerId: 'layer-paths',
    ...overrides,
  };
}

function bandFixture(
  id: string, points: Vec2[], overrides: Partial<ParkPath> = {},
): ParkPath {
  return {
    id, kind: 'path', points, category: 'hedge', preset: 'organic-band',
    params: { width: 0.8, height: 1.1, density: 1.2 }, seed: 22, layerId: 'layer-paths',
    ...overrides,
  };
}

const straight = [{ x: -10, y: 0 }, { x: 10, y: 0 }];

const formalArtifactOf = (path: ParkPath): SingleGeometryArtifact => {
  const artifacts = buildHedgeArtifacts(path);
  expect(artifacts).toHaveLength(1);
  expect(artifacts[0]!.geometry).toBeDefined();
  return artifacts[0] as SingleGeometryArtifact;
};

const bandArtifactsOf = (path: ParkPath): GeneratedArtifact[] => {
  const artifacts = buildHedgeArtifacts(path);
  expect(artifacts.length).toBeGreaterThan(0);
  for (const artifact of artifacts) {
    expect(artifact.geometry).toBeUndefined();
    expect(artifact.lods).toBeDefined();
  }
  return artifacts;
};

/** 实例表矩阵解包（列主序 4×4 → {position, scale}）。 */
function unpackInstances(artifacts: ReadonlyArray<GeneratedArtifact>): Array<{
  position: THREE.Vector3; scale: number;
}> {
  const result: Array<{ position: THREE.Vector3; scale: number }> = [];
  for (const artifact of artifacts) {
    const instances = artifact.instances!;
    for (let offset = 0; offset + 16 <= instances.length; offset += 16) {
      const matrix = new THREE.Matrix4().fromArray(instances, offset);
      const position = new THREE.Vector3();
      const quaternion = new THREE.Quaternion();
      const scaleVector = new THREE.Vector3();
      matrix.decompose(position, quaternion, scaleVector);
      result.push({ position, scale: (scaleVector.x + scaleVector.z) / 2 });
    }
  }
  return result;
}

describe('绿篱预设目录（计划 Task 8）', () => {
  it('两预设齐全：连续修剪绿篱（默认）＋有机绿篱带，默认高度/厚度/密度完整且语义正确', () => {
    expect(HEDGE_PRESET_CATALOG.map((preset) => preset.id)).toEqual(['formal-hedge', 'organic-band']);
    expect(HEDGE_PRESET_CATALOG.map((preset) => preset.label)).toEqual(['连续修剪绿篱', '有机绿篱带']);
    expect(DEFAULT_HEDGE_PRESET).toBe('formal-hedge');
    const formal = HEDGE_PRESETS['formal-hedge'];
    const band = HEDGE_PRESETS['organic-band'];
    // 修剪绿篱＝中篱尺度（0.5–1.2m）＋绿篱体厚度（0.3–0.8m）。
    expect(formal.defaultHeight).toBeGreaterThanOrEqual(0.5);
    expect(formal.defaultHeight).toBeLessThanOrEqual(1.2);
    expect(formal.defaultThickness).toBeGreaterThanOrEqual(0.3);
    expect(formal.defaultThickness).toBeLessThanOrEqual(0.8);
    expect(formal.defaultDensity).toBeGreaterThan(0);
    // 有机绿篱带＝冬青卫矛株高（≈1.1m）＋双行带宽度＋线性密度（株/m）。
    expect(band.defaultHeight).toBeGreaterThanOrEqual(0.8);
    expect(band.defaultHeight).toBeLessThanOrEqual(1.6);
    expect(band.defaultThickness).toBeGreaterThanOrEqual(0.5);
    expect(band.defaultThickness).toBeLessThanOrEqual(1.5);
    expect(band.defaultDensity).toBeGreaterThan(0.5);
    expect(band.defaultDensity).toBeLessThanOrEqual(3);
  });

  it('预设解析：未知/他类预设显式拒绝（道路、围墙 id 不是绿篱预设）', () => {
    expect(isHedgePreset('formal-hedge')).toBe(true);
    expect(isHedgePreset('organic-band')).toBe(true);
    expect(isHedgePreset('solid-wall')).toBe(false);
    expect(isHedgePreset('permeable-paver')).toBe(false);
    expect(hedgePresetOf('organic-band').label).toBe('有机绿篱带');
    expect(() => hedgePresetOf('iron-fence')).toThrow(/未知绿篱预设/);
  });
});

describe('MATERIAL_ROLES 扩 hedge（单源，2026-11-20 裁定）', () => {
  it("MATERIAL_ROLES.hedge === 'hedge' 且进入 MATERIAL_ROLE_NAMES（manifest 校验器同源放行）", () => {
    expect(MATERIAL_ROLES.hedge).toBe('hedge');
    expect(MATERIAL_ROLE_NAMES).toContain('hedge');
  });

  // 现建一件修剪绿篱和一段有机绿篱：机器安静时 1.4 秒，别的会话在跑重活时会超过 Vitest 默认的 5 秒；只放时限，断言不变。
  it('formal-hedge artifact 只以 MATERIAL_ROLES.hedge 为角色（生成器无本地角色字面量）', () => {
    const formal = formalArtifactOf(hedgeFixture('h1', straight));
    expect(formal.role).toBe(MATERIAL_ROLES.hedge);
    expect(formal.preset).toBe('formal-hedge');
    // organic-band 实例 artifact 沿用 plant role（实例源单源语义）。
    for (const artifact of bandArtifactsOf(bandFixture('h2', straight))) {
      expect(artifact.role).toBe(MATERIAL_ROLES.plant);
      expect(artifact.assetId).toBe(HEDGE_ORGANIC_ASSET_ID);
      expect(artifact.scatter).toBe(true);
    }
  }, 30_000);

  it('materialRegistry 消费新 role：hedge 材质可创建（内膛＋叶卡两组、深度材质在位）', () => {
    const bundle = createArtifactMaterials({
      id: 'hedge:formal-hedge', role: MATERIAL_ROLES.hedge, preset: 'formal-hedge',
    });
    try {
      expect(bundle.materials).toHaveLength(2);
      expect(bundle.materials[0]).toBeInstanceOf(THREE.MeshStandardMaterial);
      // 叶卡材质＝alpha 裁切卡材质（非光面叶卡壳层的渲染载体）。
      const cards = bundle.materials[1] as THREE.MeshStandardMaterial;
      expect(cards.alphaTest).toBeGreaterThan(0);
      expect(cards.side).toBe(THREE.DoubleSide);
      expect(bundle.depthMaterial).toBeDefined();
    } finally {
      bundle.dispose();
    }
  });
});

describe('formal-hedge 连续修剪绿篱体', () => {
  it('直线成相：单 artifact、落地（minY=0）、高度＝参数（噪声带内）、厚度＝参数（噪声带内）', () => {
    const artifact = formalArtifactOf(hedgeFixture('h-formal', straight));
    expect(artifact.id).toBe('hedge');
    const { bounds } = artifact.geometry;
    expect(bounds.min[1]).toBeCloseTo(0, 6);
    // 包络带噪声：修剪包络体在高度 ±4% 带内起伏＋叶卡壳层出挑（卡条＝宽
    // 0.04–0.06×长宽比 1.5–2.2 的叶对列长条，顶面卡条限高 8cm——叶片伸出
    // 剪切面的自然读向，上限 ≈ h×1.04+0.08）。
    expect(bounds.max[1]).toBeGreaterThan(0.9 * 0.95);
    expect(bounds.max[1]).toBeLessThan(0.9 * 1.05 + 0.1);
    // 端头不外扩：x 严格到两端点（叶卡 stand-off 只朝法向/上方）。
    expect(bounds.min[0]).toBeGreaterThanOrEqual(-10 - 1e-6);
    expect(bounds.max[0]).toBeLessThanOrEqual(10 + 1e-6);
    // 厚度＝参数 ±8% 噪声带内（含叶卡 stand-off 余量）。
    const thickness = bounds.max[2] - bounds.min[2];
    expect(thickness).toBeGreaterThan(0.5 * 0.92);
    expect(thickness).toBeLessThan(0.5 * 1.08 + 0.1);
  });

  it('包络连续：多段折线全线覆盖、无悬空（全部顶点 y ≥ 0）、底部顶点在位', () => {
    const polyline = [{ x: -8, y: -4 }, { x: -2, y: 2 }, { x: 4, y: -2 }, { x: 9, y: 3 }];
    const artifact = formalArtifactOf(hedgeFixture('h-bend', polyline));
    const positions = artifact.geometry.attributes.position!.array as Float32Array;
    for (let i = 1; i < positions.length; i += 3) {
      expect(positions[i]!).toBeGreaterThanOrEqual(-1e-6);
    }
    const xs = polyline.map((point) => point.x);
    const ys = polyline.map((point) => point.y);
    const { bounds } = artifact.geometry;
    expect(bounds.min[0]).toBeLessThanOrEqual(Math.min(...xs) + 1e-6);
    expect(bounds.max[0]).toBeGreaterThanOrEqual(Math.max(...xs) - 1e-6);
    expect(bounds.min[2]).toBeLessThanOrEqual(-Math.max(...ys) + 1e-6);
    expect(bounds.max[2]).toBeGreaterThanOrEqual(-Math.min(...ys) - 1e-6);
    let grounded = 0;
    for (let i = 1; i < positions.length; i += 3) {
      if (Math.abs(positions[i]!) < 1e-6) grounded += 1;
    }
    expect(grounded).toBeGreaterThan(0);
  });

  it('端头收边：两端面法线 ±切向在位（沿 +x 路径 → ±(1,0,0)）', () => {
    const artifact = formalArtifactOf(hedgeFixture('h-cap', straight));
    const positions = artifact.geometry.attributes.position!.array as Float32Array;
    const normals = artifact.geometry.attributes.normal!.array as Float32Array;
    let negativeFacing = 0;
    let positiveFacing = 0;
    for (let i = 0; i < positions.length; i += 3) {
      if (normals[i]! < -0.99) negativeFacing += 1;
      if (normals[i]! > 0.99) positiveFacing += 1;
    }
    expect(negativeFacing).toBeGreaterThan(0);
    expect(positiveFacing).toBeGreaterThan(0);
  });

  it('L 形转角封闭：miter 外角顶点外推至半厚带内、两段完整（无缺口）', () => {
    const lShape = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }];
    const artifact = formalArtifactOf(hedgeFixture('h-corner', lShape));
    const { bounds } = artifact.geometry;
    const halfNoise = 0.5 / 2 * 1.08;
    expect(bounds.max[0]).toBeGreaterThan(10 + 0.5 / 2 - 0.05);
    expect(bounds.max[0]).toBeLessThan(10 + halfNoise * 1.5 + 0.15);
    expect(bounds.max[2]).toBeGreaterThan(0.5 / 2 - 0.05);
    expect(bounds.min[2]).toBeLessThan(-10 + 0.05);
    expect(bounds.min[0]).toBeGreaterThanOrEqual(0 - 0.02);
  });

  it('高度/厚度可调：height 0.6 → 顶面 0.6 带内；width 0.9 → 厚度 0.9 带内', () => {
    const lower = formalArtifactOf(hedgeFixture('h-low', straight, {
      params: { width: 0.5, height: 0.6, density: 1 },
    }));
    expect(lower.geometry.bounds.max[1]).toBeGreaterThan(0.6 * 0.95);
    expect(lower.geometry.bounds.max[1]).toBeLessThan(0.6 * 1.05 + 0.1);
    const thicker = formalArtifactOf(hedgeFixture('h-thick', straight, {
      params: { width: 0.9, height: 0.9, density: 1 },
    }));
    const thickness = thicker.geometry.bounds.max[2] - thicker.geometry.bounds.min[2];
    expect(thickness).toBeGreaterThan(0.9 * 0.92);
    expect(thickness).toBeLessThan(0.9 * 1.08 + 0.1);
  });

  it('表面叶卡壳层非光面：两组（内膛＋叶卡）、卡组三角形在位且随密度线性放大', () => {
    const artifact = formalArtifactOf(hedgeFixture('h-cards', straight));
    expect(artifact.geometry.groups).toHaveLength(2);
    expect(artifact.geometry.groups.map((group) => group.materialIndex)).toEqual([0, 1]);
    const cardCount = artifact.geometry.groups[1]!.count / 6;
    expect(cardCount).toBeGreaterThan(20 * 10); // 20m 绿篱至少数百张叶卡
    // 属性契约：叶卡 uv v ∈ 叶卡域 [0, 5.95]、aLeafRand/aBend 在位（卡材质消费）。
    expect(artifact.geometry.attributes.aLeafRand).toBeDefined();
    expect(artifact.geometry.attributes.aBend).toBeDefined();
    const uv = artifact.geometry.attributes.uv!.array as Float32Array;
    const cardStart = artifact.geometry.groups[1]!.start * 2;
    for (let i = cardStart; i < uv.length; i += 2) {
      expect(uv[i + 1]!).toBeGreaterThanOrEqual(0);
      expect(uv[i + 1]!).toBeLessThan(6);
    }
    // 密度参数＝叶卡密度：density 2 → 卡数 ≈ 2×（1.6–2.4 带内）。
    const dense = formalArtifactOf(hedgeFixture('h-cards-dense', straight, {
      params: { width: 0.5, height: 0.9, density: 2 },
    }));
    const denseCount = dense.geometry.groups[1]!.count / 6;
    expect(denseCount / cardCount).toBeGreaterThan(1.6);
    expect(denseCount / cardCount).toBeLessThan(2.4);
  });

  it('seed 确定：同输入两次生成逐位一致（位置/法线/索引）', () => {
    const path = hedgeFixture('h-dup', [{ x: -5, y: 0 }, { x: 3, y: 2 }, { x: 8, y: -1 }]);
    const first = formalArtifactOf(path);
    const second = formalArtifactOf(path);
    const positionsOf = (artifact: SingleGeometryArtifact) =>
      artifact.geometry.attributes.position!.array as Float32Array;
    expect([...positionsOf(second)]).toEqual([...positionsOf(first)]);
    expect([...(second.geometry.attributes.normal!.array as Float32Array)])
      .toEqual([...(first.geometry.attributes.normal!.array as Float32Array)]);
    expect(second.geometry.bounds).toEqual(first.geometry.bounds);
  });

  it('非法输入显式失败：非 hedge 类别、点数不足、非法参数（Worker 失败保留旧画面语义）', () => {
    expect(() => buildHedgeArtifacts(hedgeFixture('h-short', [{ x: 0, y: 0 }]))).toThrow();
    const road = { ...hedgeFixture('h-cat', straight), category: 'road' as const };
    expect(() => buildHedgeArtifacts(road)).toThrow();
    expect(() => buildHedgeArtifacts({
      ...hedgeFixture('h-unknown', straight), preset: 'iron-fence',
    })).toThrow(/未知绿篱预设/);
    expect(() => buildHedgeArtifacts(hedgeFixture('h-bad-param', straight, {
      params: { width: 0, height: 0.9, density: 1 },
    }))).toThrow();
  });
});

describe('organic-band 有机绿篱带（冬青卫矛实例轨道）', () => {
  it('planOrganicBandPlacements：总数＝round(长度×密度)（下限 2）、双行错位（行间半相位）', () => {
    const placements = planOrganicBandPlacements(20, 1.2);
    expect(placements).toHaveLength(24);
    expect(placements.filter((entry) => entry.row === 0)).toHaveLength(12);
    expect(placements.filter((entry) => entry.row === 1)).toHaveLength(12);
    for (const entry of placements) {
      expect(entry.s).toBeGreaterThan(0);
      expect(entry.s).toBeLessThanOrEqual(20); // 行 1 末株恰落端点（端部闭合）
    }
    // 错位：各行内等距，行 1 相位落后行 0 半个行距（最近邻跨行距离 ≈ 半距）。
    const row0 = placements.filter((entry) => entry.row === 0).map((entry) => entry.s).sort((a, b) => a - b);
    const row1 = placements.filter((entry) => entry.row === 1).map((entry) => entry.s).sort((a, b) => a - b);
    const gaps = (values: number[]) => values.slice(1).map((value, index) => value - values[index]!);
    for (const gap of [...gaps(row0), ...gaps(row1)]) {
      expect(gap).toBeCloseTo(20 / 12, 5);
    }
    expect(row1[0]! - row0[0]!).toBeCloseTo((20 / 12) / 2, 5);
    // 线性：长度减半 → 总数减半；密度加倍 → 总数加倍。
    expect(planOrganicBandPlacements(10, 1.2)).toHaveLength(12);
    expect(planOrganicBandPlacements(20, 2.4)).toHaveLength(48);
    // 零长度/零密度＝空。
    expect(planOrganicBandPlacements(0, 1)).toEqual([]);
    expect(planOrganicBandPlacements(20, 0)).toEqual([]);
  });

  it('实例 artifact：三档 lods（catalog 声明全档）、单位实例矩阵 16 floats、scatter 标记', () => {
    const artifacts = bandArtifactsOf(bandFixture('h-band', straight));
    for (const artifact of artifacts) {
      expect(Object.keys(artifact.lods!).sort()).toEqual(['high', 'low', 'mid']);
      expect(artifact.instances!.length % 16).toBe(0);
      expect(artifact.preset).toBe('default');
    }
    const total = unpackInstances(artifacts);
    expect(total).toHaveLength(24); // 20m × 1.2 株/m
  });

  it('实例数随长度与密度线性：10m/1.2 → 12；20m/2.4 → 48', () => {
    const shorter = unpackInstances(bandArtifactsOf(bandFixture('h-band-short', [
      { x: -5, y: 0 }, { x: 5, y: 0 }],
    { params: { width: 0.8, height: 1.1, density: 1.2 } })));
    expect(shorter).toHaveLength(12);
    const denser = unpackInstances(bandArtifactsOf(bandFixture('h-band-dense', straight, {
      params: { width: 0.8, height: 1.1, density: 2.4 },
    })));
    expect(denser).toHaveLength(48);
  });

  it('双行错位落位：横向偏移聚成 ±厚度/2 两簇、行 1 沿向相位落后行 0 半距', () => {
    const instances = unpackInstances(bandArtifactsOf(bandFixture('h-band-rows', straight)));
    // 沿 +x 路径：横向＝世界 z；两簇中心 ≈ ∓0.4（设计 ±y → 世界 ∓z，符号不设断言）。
    const offsets = instances.map((entry) => entry.position.z).sort((a, b) => a - b);
    const negative = offsets.filter((value) => value < 0);
    const positive = offsets.filter((value) => value >= 0);
    expect(negative.length).toBe(12);
    expect(positive.length).toBe(12);
    const mean = (values: number[]) => values.reduce((sum, value) => sum + value, 0) / values.length;
    expect(Math.abs(mean(negative) + 0.4)).toBeLessThan(0.12);
    expect(Math.abs(mean(positive) - 0.4)).toBeLessThan(0.12);
    // 错位：按 x 排序后两行交错（相邻 x 差 ≈ 半行距 ≈ 0.83m 带内）。
    const sortedX = instances.map((entry) => entry.position.x).sort((a, b) => a - b);
    const adjacent = sortedX.slice(1).map((value, index) => value - sortedX[index]!);
    const rowSpacing = 20 / 12;
    for (const gap of adjacent) {
      expect(gap).toBeGreaterThan(rowSpacing / 2 - 0.2);
      expect(gap).toBeLessThan(rowSpacing / 2 + 0.2);
    }
  });

  it('落地无悬空＋高度参数＝株高目标：实例 y 恒 0、uniform 缩放 ≈ height/1.1', () => {
    const instances = unpackInstances(bandArtifactsOf(bandFixture('h-ground', straight, {
      params: { width: 0.8, height: 1.1, density: 1.2 },
    })));
    for (const entry of instances) {
      expect(entry.position.y).toBeCloseTo(0, 10);
    }
    const taller = unpackInstances(bandArtifactsOf(bandFixture('h-tall', straight, {
      params: { width: 0.8, height: 1.65, density: 1.2 },
    })));
    const expectedScale = 1.65 / HEDGE_ORGANIC_ASSET_HEIGHT;
    for (const entry of taller) {
      // 株间轻微缩放抖动带（0.9–1.1×目标）。
      expect(entry.scale).toBeGreaterThan(expectedScale * 0.88);
      expect(entry.scale).toBeLessThan(expectedScale * 1.12);
    }
  });

  it('seed 确定：同输入两次生成实例矩阵逐位一致', () => {
    const path = bandFixture('h-band-dup', [{ x: -6, y: 0 }, { x: 2, y: 3 }, { x: 7, y: -2 }]);
    const first = bandArtifactsOf(path);
    const second = bandArtifactsOf(path);
    expect(first).toHaveLength(second.length);
    for (let i = 0; i < first.length; i += 1) {
      expect([...second[i]!.instances!]).toEqual([...first[i]!.instances!]);
      expect(second[i]!.id).toBe(first[i]!.id);
    }
  });
});

describe('绿篱不参与路网', () => {
  it('hedge 类别路径被路网生成忽略：不产出路面/路缘，交点检测为空', () => {
    const hedge = hedgeFixture('h-only', straight);
    expect(generateRoadNetwork([hedge])).toEqual([]);
    const network = buildRoadNetwork([hedge]);
    expect(network.area).toBe(0);
    expect(network.junctions).toEqual([]);
  });
});

describe('撤销/重做与绘制携带（editorStore）', () => {
  function resetStoreWith(paths: ParkPath[]): void {
    useEditorStore.getState().reset(createDefaultProject());
    for (const path of paths) {
      const index = useEditorStore.getState().project.paths.length;
      useEditorStore.getState().execute({
        id: crypto.randomUUID(), label: '绘制绿篱', scope: { kind: 'path', id: path.id },
        patches: [{ path: ['paths', index], before: undefined, after: path }],
      });
    }
    useEditorStore.setState({ undoStack: [], redoStack: [], revision: 0 });
  }

  it('setPathParam 高度/密度：命令进栈，撤销/重做恢复', () => {
    resetStoreWith([hedgeFixture('store-hedge', [{ x: -5, y: 0 }, { x: 5, y: 0 }])]);
    useEditorStore.getState().setPathParam('store-hedge', 'height', 0.6);
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(0.6, 10);
    useEditorStore.getState().setPathParam('store-hedge', 'density', 2);
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.density).toBeCloseTo(2, 10);
    useEditorStore.getState().undo();
    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(0.9, 10);
    expect(path.params.density).toBeCloseTo(1, 10);
    useEditorStore.getState().redo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(0.6, 10);
  });

  it('setPathPreset 绿篱预设切换：单命令同改预设＋配方默认（厚度/高度/密度），撤销一次全覆盖', () => {
    resetStoreWith([hedgeFixture('store-hedge-2', [{ x: -5, y: 0 }, { x: 5, y: 0 }])]);
    useEditorStore.getState().setPathPreset('store-hedge-2', 'organic-band');
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('organic-band');
    expect(path.params.width).toBeCloseTo(HEDGE_PRESETS['organic-band'].defaultThickness, 10);
    expect(path.params.height).toBeCloseTo(HEDGE_PRESETS['organic-band'].defaultHeight, 10);
    expect(path.params.density).toBeCloseTo(HEDGE_PRESETS['organic-band'].defaultDensity, 10);

    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('formal-hedge');
    expect(path.params.width).toBeCloseTo(0.5, 10);
    expect(path.params.height).toBeCloseTo(0.9, 10);
    expect(path.params.density).toBeCloseTo(1, 10);

    useEditorStore.getState().redo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('organic-band');
    expect(path.params.density).toBeCloseTo(HEDGE_PRESETS['organic-band'].defaultDensity, 10);
  });

  it('绘制携带类别＋预设：hedge 缺省 formal-hedge、绿篱预设可切、他类 id 拒绝', () => {
    useEditorStore.getState().reset(createDefaultProject());
    const store = useEditorStore.getState();
    expect(store.drawingPathCategory).toBe('road');
    store.setDrawingPathCategory('hedge');
    let current = useEditorStore.getState();
    expect(current.drawingPathCategory).toBe('hedge');
    expect(current.drawingPathPreset).toBe(DEFAULT_HEDGE_PRESET);
    current.setDrawingPathPreset('organic-band');
    expect(useEditorStore.getState().drawingPathPreset).toBe('organic-band');
    // 无效 id（任何目录都不存在）拒绝——跨目录合法 id（如围墙 iron-fence）
    // 沿 wall 先例可设（类别切换会带出该类别默认预设）。
    useEditorStore.getState().setDrawingPathPreset('gravel');
    expect(useEditorStore.getState().drawingPathPreset).toBe('organic-band');
    useEditorStore.getState().setDrawingPathCategory('road');
    current = useEditorStore.getState();
    expect(current.drawingPathCategory).toBe('road');
    expect(current.drawingPathPreset).toBe('permeable-paver');
    // 工作区偏好不进撤销栈。
    expect(useEditorStore.getState().undoStack).toHaveLength(0);
  });
});

describe('GenerationController hedge 编排（owner/清理/隔离/切换重算）', () => {
  const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

  function createHarness() {
    const requests: GenerateRequest[] = [];
    const pending: Array<(message: GenerateSuccess) => void> = [];
    const ledger = new TaskLedger();
    const transport: GenerationTransport = (request) => {
      ledger.begin(request.owner, request.taskId, request.sourceRevision);
      requests.push(request);
      return new Promise((settle) => pending.push(settle));
    };
    const cache = new ArtifactCache(ledger);
    const reconciler = new SceneReconciler(() => new THREE.Group());
    const states = new Map<string, GenerationState | null>();
    const controller = new GenerationController({
      ledger, cache, reconciler, transport,
      setState: (owner, state) => states.set(`${owner.kind}:${owner.id}`, state),
      clearState: (owner) => states.set(`${owner.kind}:${owner.id}`, null),
    });
    return {
      controller, requests, cache, reconciler,
      settle: (message: GenerateSuccess) => pending.shift()!(message),
      states,
    };
  }

  const hedge = hedgeFixture('hedge-a', [{ x: -8, y: 0 }, { x: 8, y: 0 }]);
  const hedgeOwnerKey = 'path-network:hedge:hedge-a';

  function projectWithPaths(paths: ParkPath[]) {
    const project = createDefaultProject('proj-hedge');
    project.paths = paths;
    return project;
  }

  it('hedge 类别 → 独立 owner path-network:hedge:<id> 请求 hedge-path；道路/围墙互不携带', async () => {
    const harness = createHarness();
    const road: ParkPath = {
      id: 'road-1', kind: 'path', points: [{ x: 0, y: -5 }, { x: 0, y: 5 }],
      category: 'road', preset: 'permeable-paver', params: { width: 2 },
      seed: 3, layerId: 'layer-paths',
    };
    harness.controller.reconcileProject(projectWithPaths([road, hedge]));
    expect(harness.requests.map((request) => request.operation)).toEqual(['road-network', 'hedge-path']);
    const hedgeRequest = harness.requests[1]!;
    expect(hedgeRequest.owner).toEqual({ kind: 'path-network', id: 'hedge:hedge-a' });
    expect(hedgeRequest.operation === 'hedge-path' && hedgeRequest.path.id).toBe('hedge-a');
    // 道路请求只携带 road 类别（绿篱不参与路网）。
    const roadRequest = harness.requests[0]!;
    expect(roadRequest.operation === 'road-network' && roadRequest.paths.map((entry) => entry.id))
      .toEqual(['road-1']);

    harness.settle({
      type: 'result', taskId: hedgeRequest.taskId, owner: hedgeRequest.owner,
      sourceRevision: hedgeRequest.sourceRevision, artifacts: buildHedgeArtifacts(hedge), elapsedMs: 4,
    });
    await flush();
    expect(harness.states.get(hedgeOwnerKey)?.status).toBe('ready');
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`))
      .toContain(hedgeOwnerKey);
    harness.controller.dispose();
  });

  it('organic-band 结果经分块实例池落地（chunk 组内 InstancedMesh）；预设切换同 owner 原位重算', async () => {
    const harness = createHarness();
    const band = bandFixture('hedge-band-a', [{ x: -8, y: 0 }, { x: 8, y: 0 }]);
    harness.controller.reconcileProject(projectWithPaths([band]));
    const request = harness.requests[0]!;
    expect(request.operation).toBe('hedge-path');
    harness.settle({
      type: 'result', taskId: request.taskId, owner: request.owner,
      sourceRevision: request.sourceRevision, artifacts: buildHedgeArtifacts(band), elapsedMs: 4,
    });
    await flush();
    const group = harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'hedge:hedge-band-a' });
    expect(group).toBeDefined();
    let instancedCount = 0;
    group!.traverse((object) => {
      if ((object as THREE.InstancedMesh).isInstancedMesh) instancedCount += 1;
    });
    expect(instancedCount).toBeGreaterThan(0);

    // 预设切换＝源变化：同 owner 重发（原位重算）。
    const switched = { ...band, preset: 'formal-hedge', params: { ...band.params, width: 0.5 } };
    harness.controller.reconcileProject(projectWithPaths([switched]));
    expect(harness.requests).toHaveLength(2);
    expect(harness.requests[1]!.owner).toEqual({ kind: 'path-network', id: 'hedge:hedge-band-a' });
    harness.controller.dispose();
  });

  it('参数变化只重算该绿篱；删除绿篱清理 owner（缓存与场景几何）', async () => {
    const harness = createHarness();
    harness.controller.reconcileProject(projectWithPaths([hedge]));
    const first = harness.requests[0]!;
    harness.settle({
      type: 'result', taskId: first.taskId, owner: first.owner,
      sourceRevision: first.sourceRevision, artifacts: buildHedgeArtifacts(hedge), elapsedMs: 4,
    });
    await flush();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'hedge:hedge-a' })).toBeDefined();

    const taller = { ...hedge, params: { ...hedge.params, height: 1.2 } };
    harness.controller.reconcileProject(projectWithPaths([taller]));
    expect(harness.requests).toHaveLength(2);
    expect(harness.requests[1]!.owner).toEqual({ kind: 'path-network', id: 'hedge:hedge-a' });

    harness.controller.reconcileProject(projectWithPaths([]));
    expect(harness.cache.entries()).toHaveLength(0);
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'hedge:hedge-a' })).toBeUndefined();
    expect(harness.states.get(hedgeOwnerKey)).toBeNull();
    harness.controller.dispose();
  });
});

describe('快照导出链（manifest v2 接受 hedge owner/role）', () => {
  it('buildSnapshot：hedge owner 的 batch/几何/材质进 manifest，role hedge 经单源校验放行', () => {
    const project = createDefaultProject('proj-hedge-export');
    const hedge = hedgeFixture('hedge-x', [{ x: 0, y: 0 }, { x: 6, y: 0 }]);
    project.paths = [hedge];
    const success: GenerateSuccess = {
      type: 'result', taskId: 'task-hedge', owner: { kind: 'path-network', id: 'hedge:hedge-x' },
      sourceRevision: 1, artifacts: buildHedgeArtifacts(hedge), elapsedMs: 3,
    };
    const snapshot = buildSnapshot(project, { entries: () => [success] });
    const manifest = JSON.parse(snapshot.manifest);
    expect(manifest.batches).toHaveLength(1);
    expect(manifest.batches[0].id).toBe('path-network:hedge:hedge-x/hedge');
    expect(manifest.batches[0].material.role).toBe('hedge');
    expect(manifest.batches[0].material.preset).toBe('formal-hedge');
    expect(Object.keys(snapshot.files).length).toBeGreaterThan(0);
  });
});
