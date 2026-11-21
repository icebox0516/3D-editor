import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  createDefaultProject, type ParkPath, type Vec2,
} from '../../src/domain/project';
import { MATERIAL_ROLES, MATERIAL_ROLE_NAMES, type SingleGeometryArtifact } from '../../src/domain/generation';
import {
  DEFAULT_WALL_PRESET,
  IRON_FENCE_PICKET_SIZE,
  IRON_FENCE_POST_TOP_EXTENSION,
  IRON_FENCE_RAIL_SIZE,
  SOLID_WALL_BASE_HEIGHT,
  SOLID_WALL_BASE_OUTSET,
  SOLID_WALL_CAP_HEIGHT,
  WALL_PRESETS,
  WALL_PRESET_CATALOG,
  buildWallArtifacts,
  isWallPreset,
  planWallPosts,
  wallPresetOf,
} from '../../src/generation/wallPath';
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
 * 计划 Task 7 定向 unit：围墙两预设（实体围墙＋铁艺围栏）。
 * - 实体围墙＝基础＋连续墙身＋压顶；铁艺围栏＝按柱距立柱＋重复栏板模块；
 * - 两者沿折线路径连续构造（分段间无缝隙/悬空、端头封边、转角连接自然）；
 * - 高度/厚度/柱距可调且端柱对齐；不参与路网；seed 确定；撤销/重做。
 */

function wallFixture(
  id: string, points: Vec2[], overrides: Partial<ParkPath> = {},
): ParkPath {
  return {
    id, kind: 'path', points, category: 'wall', preset: 'solid-wall',
    params: { width: 0.24, height: 2.2 }, seed: 11, layerId: 'layer-paths', ...overrides,
  };
}

function ironFixture(
  id: string, points: Vec2[], overrides: Partial<ParkPath> = {},
): ParkPath {
  return {
    id, kind: 'path', points, category: 'wall', preset: 'iron-fence',
    params: { width: 0.09, height: 1.6, postSpacing: 2.5 }, seed: 12, layerId: 'layer-paths',
    ...overrides,
  };
}

const solidArtifactOf = (path: ParkPath): SingleGeometryArtifact => {
  const artifacts = buildWallArtifacts(path);
  expect(artifacts).toHaveLength(1);
  return artifacts[0] as SingleGeometryArtifact;
};

const positionsOf = (artifact: SingleGeometryArtifact) =>
  artifact.geometry.attributes.position!.array as Float32Array;

const normalsOf = (artifact: SingleGeometryArtifact) =>
  artifact.geometry.attributes.normal!.array as Float32Array;

/** 顶点谓词计数：位置与可选法线同时满足。 */
function countVertices(
  artifact: SingleGeometryArtifact,
  predicate: (x: number, y: number, z: number, nx: number, ny: number, nz: number) => boolean,
): number {
  const positions = positionsOf(artifact);
  const normals = normalsOf(artifact);
  let count = 0;
  for (let i = 0; i < positions.length; i += 3) {
    if (predicate(
      positions[i]!, positions[i + 1]!, positions[i + 2]!,
      normals[i]!, normals[i + 1]!, normals[i + 2]!,
    )) count += 1;
  }
  return count;
}

describe('围墙预设目录（计划 Task 7）', () => {
  it('两预设齐全：实体围墙（默认）＋铁艺围栏，默认高度/厚度/柱距完整且语义正确', () => {
    expect(WALL_PRESET_CATALOG.map((preset) => preset.id)).toEqual(['solid-wall', 'iron-fence']);
    expect(WALL_PRESET_CATALOG.map((preset) => preset.label)).toEqual(['实体围墙', '铁艺围栏']);
    expect(DEFAULT_WALL_PRESET).toBe('solid-wall');
    const solid = WALL_PRESETS['solid-wall'];
    const iron = WALL_PRESETS['iron-fence'];
    // 实体围墙：园墙尺度（高 2–3m、砖墙厚度级）；无柱距语义。
    expect(solid.defaultHeight).toBeGreaterThanOrEqual(2);
    expect(solid.defaultHeight).toBeLessThanOrEqual(3);
    expect(solid.defaultThickness).toBeGreaterThanOrEqual(0.2);
    expect(solid.defaultThickness).toBeLessThanOrEqual(0.3);
    expect(solid.defaultPostSpacing).toBeNull();
    // 铁艺围栏：栏杆尺度（低实体墙、细断面）＋柱距配方。
    expect(iron.defaultHeight).toBeGreaterThan(1);
    expect(iron.defaultHeight).toBeLessThan(solid.defaultHeight);
    expect(iron.defaultThickness).toBeLessThan(solid.defaultThickness);
    expect(iron.defaultPostSpacing).not.toBeNull();
    expect(iron.defaultPostSpacing!).toBeGreaterThanOrEqual(2);
    expect(iron.defaultPostSpacing!).toBeLessThanOrEqual(3);
  });

  it('预设解析：未知/他类预设显式拒绝（道路、广场 id 不是围墙预设）', () => {
    expect(isWallPreset('solid-wall')).toBe(true);
    expect(isWallPreset('iron-fence')).toBe(true);
    expect(isWallPreset('permeable-paver')).toBe(false);
    expect(isWallPreset('concrete')).toBe(false);
    expect(wallPresetOf('iron-fence').label).toBe('铁艺围栏');
    expect(() => wallPresetOf('gravel')).toThrow(/未知围墙预设/);
  });
});

describe('MATERIAL_ROLES 扩 wall（单源，2026-11-20 裁定）', () => {
  it("MATERIAL_ROLES.wall === 'wall' 且进入 MATERIAL_ROLE_NAMES（manifest 校验器同源放行）", () => {
    expect(MATERIAL_ROLES.wall).toBe('wall');
    expect(MATERIAL_ROLE_NAMES).toContain('wall');
  });

  it('围墙 artifact 只以 MATERIAL_ROLES.wall 为角色（生成器无本地角色字面量）', () => {
    const solid = solidArtifactOf(wallFixture('w1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]));
    expect(solid.role).toBe(MATERIAL_ROLES.wall);
    const iron = solidArtifactOf(ironFixture('w2', [{ x: -10, y: 0 }, { x: 10, y: 0 }]));
    expect(iron.role).toBe(MATERIAL_ROLES.wall);
    expect(solid.preset).toBe('solid-wall');
    expect(iron.preset).toBe('iron-fence');
  });

  it('materialRegistry 消费新 role：两预设各一材质可创建、视觉互异（查看器 ZIP 同源）', () => {
    const bundles = (['solid-wall', 'iron-fence'] as const).map((preset) =>
      createArtifactMaterials({ id: `wall:${preset}`, role: MATERIAL_ROLES.wall, preset }));
    try {
      for (const bundle of bundles) {
        expect(bundle.materials).toHaveLength(1);
        expect(bundle.materials[0]).toBeInstanceOf(THREE.MeshStandardMaterial);
      }
      const masonry = bundles[0]!.materials[0] as THREE.MeshStandardMaterial;
      const iron = bundles[1]!.materials[0] as THREE.MeshStandardMaterial;
      // 视觉载体＝程序噪声贴图（颜色在 map 内），互异以金属度区分（铁艺漆面）。
      expect(masonry.map).toBeDefined();
      expect(iron.map).toBeDefined();
      expect(iron.metalness).toBeGreaterThan(masonry.metalness);
    } finally {
      for (const bundle of bundles) bundle.dispose();
    }
  });
});

describe('实体围墙（基础＋连续墙身＋压顶）', () => {
  const straight = [{ x: -10, y: 0 }, { x: 10, y: 0 }];
  const halfBaseWidth = 0.24 / 2 + SOLID_WALL_BASE_OUTSET;

  it('直线成相：单 artifact，落地（minY=0）、墙高＝参数、基础外扩最宽、端头封边法线在位', () => {
    const artifact = solidArtifactOf(wallFixture('w-solid', straight));
    expect(artifact.id).toBe('wall');
    const { bounds } = artifact.geometry;
    expect(bounds.min[1]).toBeCloseTo(0, 6);
    expect(bounds.max[1]).toBeCloseTo(2.2, 6);
    // 端头封边＝端面不外扩：x 严格到两端点；基础外扩使横向宽 = 厚度 + 2×外扩。
    expect(bounds.min[0]).toBeCloseTo(-10, 6);
    expect(bounds.max[0]).toBeCloseTo(10, 6);
    expect(bounds.max[2] - bounds.min[2]).toBeCloseTo(0.24 + 2 * SOLID_WALL_BASE_OUTSET, 4);
    // 端头封边：起点/终点端面法线 ±切向（沿 +x 路径 → ±(1,0,0)）。
    expect(countVertices(artifact, (_x, _y, _z, nx) => nx < -0.99)).toBeGreaterThan(0);
    expect(countVertices(artifact, (_x, _y, _z, nx) => nx > 0.99)).toBeGreaterThan(0);
    // 压顶：顶面朝上法线的顶点恰在墙高处。
    expect(countVertices(artifact, (_x, y, _z, _ny, ny) => ny > 0.99 && Math.abs(y - 2.2) < 1e-6))
      .toBeGreaterThan(0);
  });

  it('多段折线连续：分段间无缝隙（包围盒覆盖全线）、无悬空（全部顶点 y ≥ 0 且底部顶点在位）', () => {
    const polyline = [{ x: -8, y: -4 }, { x: -2, y: 2 }, { x: 4, y: -2 }, { x: 9, y: 3 }];
    const artifact = solidArtifactOf(wallFixture('w-bend', polyline));
    const positions = positionsOf(artifact);
    for (let i = 1; i < positions.length; i += 3) {
      expect(positions[i]!).toBeGreaterThanOrEqual(-1e-6);
    }
    // 连续＝每段都被墙身覆盖：沿 x/z 的包围盒不小于折线自身范围。
    const xs = polyline.map((point) => point.x);
    const ys = polyline.map((point) => point.y);
    const { bounds } = artifact.geometry;
    expect(bounds.min[0]).toBeLessThanOrEqual(Math.min(...xs) + 1e-6);
    expect(bounds.max[0]).toBeGreaterThanOrEqual(Math.max(...xs) - 1e-6);
    expect(bounds.min[2]).toBeLessThanOrEqual(-Math.max(...ys) + 1e-6);
    expect(bounds.max[2]).toBeGreaterThanOrEqual(-Math.min(...ys) - 1e-6);
    // 底部顶点在位：基础底边 y=0 有顶点（非悬空檐口）。
    expect(countVertices(artifact, (_x, y, _z) => Math.abs(y) < 1e-6)).toBeGreaterThan(0);
  });

  it('L 形转角连接自然：外角 miter 闭合（角点外推至基础半宽），内角不缺口', () => {
    const lShape = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }];
    const artifact = solidArtifactOf(wallFixture('w-corner', lShape));
    const { bounds } = artifact.geometry;
    // 90° 转角外角顶点 = 角点 + 半宽（miter 顶点 √2×w 沿对角 = w 每轴）：
    // 外角朝 (+x, −y) 设计向 → 世界 (+x, +z)。
    expect(bounds.max[0]).toBeCloseTo(10 + halfBaseWidth, 3);
    expect(bounds.max[2]).toBeCloseTo(halfBaseWidth, 3);
    // 第二段纵贯完整（无缺口）：端头封边平接终点，z 到 −10；起点端封边平接 x=0。
    expect(bounds.min[2]).toBeCloseTo(-10, 3);
    expect(bounds.min[0]).toBeCloseTo(0, 3);
  });

  it('高度/厚度可调：height 1.2 → 墙高 1.2；width 0.4 → 横向宽 0.4＋2×外扩', () => {
    const lower = solidArtifactOf(wallFixture('w-h', straight, {
      params: { width: 0.24, height: 1.2 },
    }));
    expect(lower.geometry.bounds.max[1]).toBeCloseTo(1.2, 6);
    const thicker = solidArtifactOf(wallFixture('w-t', straight, {
      params: { width: 0.4, height: 2.2 },
    }));
    expect(thicker.geometry.bounds.max[2] - thicker.geometry.bounds.min[2])
      .toBeCloseTo(0.4 + 2 * SOLID_WALL_BASE_OUTSET, 4);
  });

  it('三段构造在位：基础高 SOLID_WALL_BASE_HEIGHT、压顶 SOLID_WALL_CAP_HEIGHT（顶面下侧台阶顶点）', () => {
    const artifact = solidArtifactOf(wallFixture('w-parts', straight));
    // 压顶侧面上缘 = 墙高、下缘 = 墙高 − 压顶高：存在 y = 墙高 − 压顶高 的顶点。
    expect(countVertices(
      artifact, (_x, y, _z) => Math.abs(y - (2.2 - SOLID_WALL_CAP_HEIGHT)) < 1e-6,
    )).toBeGreaterThan(0);
    // 基础顶（台阶）：存在 y = 基础高 的顶点。
    expect(countVertices(
      artifact, (_x, y, _z) => Math.abs(y - SOLID_WALL_BASE_HEIGHT) < 1e-6,
    )).toBeGreaterThan(0);
    expect(SOLID_WALL_BASE_OUTSET).toBeGreaterThan(0);
  });

  it('seed 确定：同输入两次生成逐位一致（位置/法线/索引）', () => {
    const path = wallFixture('w-dup', [{ x: -5, y: 0 }, { x: 3, y: 2 }, { x: 8, y: -1 }]);
    const first = solidArtifactOf(path);
    const second = solidArtifactOf(path);
    expect([...positionsOf(second)]).toEqual([...positionsOf(first)]);
    expect([...normalsOf(second)]).toEqual([...normalsOf(first)]);
    expect([...second.geometry.index!]).toEqual([...first.geometry.index!]);
  });
});

describe('铁艺围栏（按柱距立柱＋重复栏板模块）', () => {
  const straight = [{ x: -10, y: 0 }, { x: 10, y: 0 }];

  it('planWallPosts 端柱对齐：柱距均分（20m/2.5m → 9 柱整距；21m/2.5m → 9 柱就近均分）', () => {
    expect(planWallPosts(20, 2.5)).toEqual([0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20]);
    const odd = planWallPosts(21, 2.5);
    expect(odd).toHaveLength(9);
    expect(odd[0]).toBe(0);
    expect(odd[8]).toBeCloseTo(21, 10);
    const gaps = odd.slice(1).map((value, index) => value - odd[index]!);
    expect(new Set(gaps.map((gap) => gap.toFixed(6))).size).toBe(1);
    expect(gaps[0]).toBeGreaterThan(2.5 * 0.5);
    expect(gaps[0]).toBeLessThan(2.5 * 1.5);
  });

  it('直线成相：立柱顶＝栏板高＋柱头加高、落地、柱断面宽＝厚度、柱位顶点在位', () => {
    const artifact = solidArtifactOf(ironFixture('w-iron', straight));
    expect(artifact.id).toBe('wall');
    const { bounds } = artifact.geometry;
    expect(bounds.min[1]).toBeCloseTo(0, 6);
    expect(bounds.max[1]).toBeCloseTo(1.6 + IRON_FENCE_POST_TOP_EXTENSION, 6);
    expect(bounds.max[2] - bounds.min[2]).toBeCloseTo(0.09, 4);
    // 端柱对齐＝柱心严格落两端点：柱体方断面半宽 0.045 外探（bounds ±10.045）。
    expect(bounds.min[0]).toBeCloseTo(-10 - 0.045, 3);
    expect(bounds.max[0]).toBeCloseTo(10 + 0.045, 3);
    // 端柱与中柱在位：柱位（-10/-5/0/5/10）处存在柱头顶点（y ≈ 柱高；
    // 柱顶盖四角在柱位 ±厚度/2 内）。
    for (const postX of [-10, -5, 0, 5, 10]) {
      expect(countVertices(
        artifact,
        (x, y) => Math.abs(x - postX) <= 0.045 + 1e-6
          && Math.abs(y - (1.6 + IRON_FENCE_POST_TOP_EXTENSION)) < 1e-4,
      )).toBeGreaterThan(0);
    }
  });

  it('重复栏板模块：柱间竖条在每跨中点在位，上梁面在柱间连续（射线命中梁顶）', () => {
    const artifact = solidArtifactOf(ironFixture('w-panel', straight));
    const topRailBottom = 1.6 - IRON_FENCE_RAIL_SIZE;
    // 跨 [0,2.5]/[5,7.5] 的跨中竖条（弧长均布含跨中）：竖条顶角点在上梁下缘高度。
    for (const picketX of [1.25, 6.25]) {
      expect(countVertices(
        artifact,
        (x, y) => Math.abs(x - picketX) <= IRON_FENCE_PICKET_SIZE && Math.abs(y - topRailBottom) < 1e-4,
      )).toBeGreaterThan(0);
    }
    // 上梁顶面在柱间连续：柱位之间（非顶点处）自上而下射线命中梁顶 y≈栏高
    //（梁面横跨柱间，无缺口悬空）。
    const probe = new THREE.BufferGeometry();
    probe.setAttribute('position', new THREE.BufferAttribute(positionsOf(artifact), 3));
    probe.setIndex(new THREE.BufferAttribute(artifact.geometry.index!, 1));
    const raycaster = new THREE.Raycaster();
    raycaster.set(new THREE.Vector3(1.25, 10, 0), new THREE.Vector3(0, -1, 0));
    const hits = raycaster.intersectObject(new THREE.Mesh(probe, new THREE.MeshBasicMaterial()), false);
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0]!.point.y).toBeCloseTo(1.6, 4);
  });

  it('L 形转角：柱按弧长布置、栏板沿折线跟随（角点落在跨内：梁在角点站位折弯）', () => {
    const lShape = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }];
    const artifact = solidArtifactOf(ironFixture('w-iron-l', lShape, {
      params: { width: 0.09, height: 1.6, postSpacing: 3 },
    }));
    // 20m/3m → 7 跨；弧长 10（角点）非柱位 → 角点落在跨内：梁顶带在角点站位折弯。
    expect(planWallPosts(20, 3)[4]).toBeCloseTo(20 * 4 / 7, 10);
    expect(countVertices(
      artifact,
      (x, y, z) => Math.hypot(x - 10, z) < 0.2 && y > 1.6 - IRON_FENCE_RAIL_SIZE - 1e-6 && y <= 1.6 + 1e-6,
    )).toBeGreaterThan(0);
  });

  it('柱距可调：postSpacing 4 → 20m 均分 5 跨（端柱对齐），高度/厚度随参数', () => {
    expect(planWallPosts(20, 4)).toEqual([0, 4, 8, 12, 16, 20]);
    const artifact = solidArtifactOf(ironFixture('w-spacing', straight, {
      params: { width: 0.09, height: 1.6, postSpacing: 4 },
    }));
    // 柱位＝路径起点(−10)＋弧长偏移：−10/−6/−2/2/6/10。
    for (const postX of [-10, -6, -2, 2, 6, 10]) {
      expect(countVertices(
        artifact,
        (x, y) => Math.abs(x - postX) <= 0.045 + 1e-6
          && Math.abs(y - (1.6 + IRON_FENCE_POST_TOP_EXTENSION)) < 1e-4,
      )).toBeGreaterThan(0);
    }
  });

  it('seed 确定：同输入两次生成逐位一致', () => {
    const path = ironFixture('w-iron-dup', [{ x: -6, y: 0 }, { x: 2, y: 3 }, { x: 7, y: -2 }]);
    const first = solidArtifactOf(path);
    const second = solidArtifactOf(path);
    expect([...positionsOf(second)]).toEqual([...positionsOf(first)]);
    expect([...second.geometry.index!]).toEqual([...first.geometry.index!]);
  });
});

describe('围墙不参与路网', () => {
  it('wall 类别路径被路网生成忽略：不产出路面/路缘，交点检测为空', () => {
    const wall = wallFixture('w-only', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    expect(generateRoadNetwork([wall])).toEqual([]);
    const network = buildRoadNetwork([wall]);
    expect(network.area).toBe(0);
    expect(network.junctions).toEqual([]);
  });

  it('非法输入显式失败：非 wall 类别或点数不足（Worker 失败保留旧画面语义）', () => {
    expect(() => buildWallArtifacts(wallFixture('w-short', [{ x: 0, y: 0 }]))).toThrow();
    const road = { ...wallFixture('w-cat', [{ x: 0, y: 0 }, { x: 5, y: 0 }]), category: 'road' as const };
    expect(() => buildWallArtifacts(road)).toThrow();
    expect(() => buildWallArtifacts({
      ...wallFixture('w-unknown', [{ x: 0, y: 0 }, { x: 5, y: 0 }]), preset: 'gravel',
    })).toThrow(/未知围墙预设/);
  });
});

describe('撤销/重做与绘制携带（editorStore）', () => {
  function resetStoreWith(paths: ParkPath[]): void {
    useEditorStore.getState().reset(createDefaultProject());
    for (const path of paths) {
      const index = useEditorStore.getState().project.paths.length;
      useEditorStore.getState().execute({
        id: crypto.randomUUID(), label: '绘制围墙', scope: { kind: 'path', id: path.id },
        patches: [{ path: ['paths', index], before: undefined, after: path }],
      });
    }
    useEditorStore.setState({ undoStack: [], redoStack: [], revision: 0 });
  }

  it('setPathParam 高度/柱距：命令进栈，撤销/重做恢复', () => {
    resetStoreWith([wallFixture('store-wall', [{ x: -5, y: 0 }, { x: 5, y: 0 }])]);
    const store = useEditorStore.getState();
    store.setPathParam('store-wall', 'height', 1.5);
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(1.5, 10);
    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(2.2, 10);
    useEditorStore.getState().redo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.params.height).toBeCloseTo(1.5, 10);
  });

  it('setPathPreset 围墙预设切换：单命令同改预设＋配方默认（厚度/高度/柱距），撤销一次全覆盖', () => {
    resetStoreWith([wallFixture('store-wall', [{ x: -5, y: 0 }, { x: 5, y: 0 }])]);
    useEditorStore.getState().setPathPreset('store-wall', 'iron-fence');
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('iron-fence');
    expect(path.params.width).toBeCloseTo(WALL_PRESETS['iron-fence'].defaultThickness, 10);
    expect(path.params.height).toBeCloseTo(WALL_PRESETS['iron-fence'].defaultHeight, 10);
    expect(path.params.postSpacing).toBeCloseTo(WALL_PRESETS['iron-fence'].defaultPostSpacing!, 10);

    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('solid-wall');
    expect(path.params.width).toBeCloseTo(0.24, 10);
    expect(path.params.height).toBeCloseTo(2.2, 10);
    expect(path.params.postSpacing).toBeUndefined();

    useEditorStore.getState().redo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('iron-fence');
    expect(path.params.postSpacing).toBeCloseTo(WALL_PRESETS['iron-fence'].defaultPostSpacing!, 10);
  });

  it('绘制携带类别＋预设：围墙缺省、围墙预设可切、他类 id 拒绝', () => {
    useEditorStore.getState().reset(createDefaultProject());
    const store = useEditorStore.getState();
    expect(store.drawingPathCategory).toBe('road');
    expect(store.drawingPathPreset).toBe('permeable-paver');
    store.setDrawingPathCategory('wall');
    let current = useEditorStore.getState();
    expect(current.drawingPathCategory).toBe('wall');
    expect(current.drawingPathPreset).toBe(DEFAULT_WALL_PRESET);
    current.setDrawingPathPreset('iron-fence');
    expect(useEditorStore.getState().drawingPathPreset).toBe('iron-fence');
    useEditorStore.getState().setDrawingPathPreset('gravel');
    expect(useEditorStore.getState().drawingPathPreset).toBe('iron-fence');
    useEditorStore.getState().setDrawingPathCategory('road');
    current = useEditorStore.getState();
    expect(current.drawingPathCategory).toBe('road');
    expect(current.drawingPathPreset).toBe('permeable-paver');
    // 工作区偏好不进撤销栈。
    expect(useEditorStore.getState().undoStack).toHaveLength(0);
  });
});

describe('GenerationController wall 编排（owner/清理/隔离）', () => {  const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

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

  const wall = wallFixture('wall-a', [{ x: -8, y: 0 }, { x: 8, y: 0 }]);
  const wallOwnerKey = 'path-network:wall:wall-a';

  function projectWithPaths(paths: ParkPath[]) {
    const project = createDefaultProject('proj-wall');
    project.paths = paths;
    return project;
  }

  it('wall 类别 → 独立 owner path-network:wall:<id> 请求 wall-path；道路 owner 互不携带', async () => {
    const harness = createHarness();
    const road: ParkPath = {
      id: 'road-1', kind: 'path', points: [{ x: 0, y: -5 }, { x: 0, y: 5 }],
      category: 'road', preset: 'permeable-paver', params: { width: 2 },
      seed: 3, layerId: 'layer-paths',
    };
    harness.controller.reconcileProject(projectWithPaths([road, wall]));
    expect(harness.requests.map((request) => request.operation)).toEqual(['road-network', 'wall-path']);
    const wallRequest = harness.requests[1]!;
    expect(wallRequest.owner).toEqual({ kind: 'path-network', id: 'wall:wall-a' });
    expect(wallRequest.operation === 'wall-path' && wallRequest.path.id).toBe('wall-a');
    // 道路请求只携带 road 类别（wall 不参与路网）。
    const roadRequest = harness.requests[0]!;
    expect(roadRequest.operation === 'road-network' && roadRequest.paths.map((entry) => entry.id))
      .toEqual(['road-1']);

    harness.settle({
      type: 'result', taskId: wallRequest.taskId, owner: wallRequest.owner,
      sourceRevision: wallRequest.sourceRevision, artifacts: buildWallArtifacts(wall), elapsedMs: 4,
    });
    await flush();
    expect(harness.states.get(wallOwnerKey)?.status).toBe('ready');
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`))
      .toContain(wallOwnerKey);
    harness.controller.dispose();
  });

  it('围墙参数/顶点变化只重算该墙；删除围墙清理 owner（缓存与场景几何）', async () => {
    const harness = createHarness();
    harness.controller.reconcileProject(projectWithPaths([wall]));
    const first = harness.requests[0]!;
    harness.settle({
      type: 'result', taskId: first.taskId, owner: first.owner,
      sourceRevision: first.sourceRevision, artifacts: buildWallArtifacts(wall), elapsedMs: 4,
    });
    await flush();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'wall:wall-a' })).toBeDefined();

    // 顶点变化 → 同 owner 重发。
    const moved = { ...wall, points: [{ x: -8, y: 0 }, { x: 9, y: 1 }] };
    harness.controller.reconcileProject(projectWithPaths([moved]));
    expect(harness.requests).toHaveLength(2);
    expect(harness.requests[1]!.owner).toEqual({ kind: 'path-network', id: 'wall:wall-a' });

    // 删除围墙 → 作废在途、清理缓存与 Group。
    harness.controller.reconcileProject(projectWithPaths([]));
    expect(harness.cache.entries()).toHaveLength(0);
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'wall:wall-a' })).toBeUndefined();
    expect(harness.states.get(wallOwnerKey)).toBeNull();
    harness.controller.dispose();
  });
});

describe('快照导出链（manifest v2 接受 wall owner/role）', () => {
  it('buildSnapshot：wall owner 的 batch/几何/材质进 manifest，role wall 经单源校验放行', () => {
    const project = createDefaultProject('proj-wall-export');
    const wall = wallFixture('wall-x', [{ x: 0, y: 0 }, { x: 6, y: 0 }]);
    project.paths = [wall];
    const success: GenerateSuccess = {
      type: 'result', taskId: 'task-wall', owner: { kind: 'path-network', id: 'wall:wall-x' },
      sourceRevision: 1, artifacts: buildWallArtifacts(wall), elapsedMs: 3,
    };
    const snapshot = buildSnapshot(project, { entries: () => [success] });
    const manifest = JSON.parse(snapshot.manifest);
    expect(manifest.batches).toHaveLength(1);
    expect(manifest.batches[0].id).toBe('path-network:wall:wall-x/wall');
    expect(manifest.batches[0].material.role).toBe('wall');
    expect(manifest.batches[0].material.preset).toBe('solid-wall');
    expect(Object.keys(snapshot.files).length).toBeGreaterThan(0);
  });
});
