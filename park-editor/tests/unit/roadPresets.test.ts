import { describe, expect, it } from 'vitest';
import * as ClipperLib from 'clipper-lib';
import * as THREE from 'three';
import { createDefaultProject, type ParkPath, type Vec2 } from '../../src/domain/project';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import {
  attributeRoadSurfaces,
  CLIPPER_SCALE,
  generateRoadNetwork,
  ROAD_CURB_TOP_Y,
  ROAD_SURFACE_Y,
  ROAD_SIDEWALK_TOP_Y,
} from '../../src/generation/roadNetwork';
import {
  DEFAULT_ROAD_PRESET,
  ROAD_PRESETS,
  ROAD_PRESET_CATALOG,
  ROAD_SIDEWALK_SURFACE,
  isRoadPreset,
  roadPresetOf,
} from '../../src/generation/roadPresets';
import {
  createArtifactMaterials,
  PLAZA_PAVING_PARAMS,
  ROAD_PAVING_PARAMS,
} from '../../src/assets/materialRegistry';
import { useEditorStore } from '../../src/state/editorStore';

function roadFixture(
  id: string, points: Vec2[], overrides: Partial<ParkPath> = {},
): ParkPath {
  return {
    id, kind: 'path', points, category: 'road', preset: 'permeable-paver',
    params: { width: 2 }, seed: 1, layerId: 'layer-paths', ...overrides,
  };
}

const SCALE_SQUARED = CLIPPER_SCALE * CLIPPER_SCALE;

/** 两组多边形的交集面积（无叠面断言：期望 ≈ 0）。 */
function intersectionArea(a: ClipperLib.Paths, b: ClipperLib.Paths): number {
  const clipper = new ClipperLib.Clipper();
  clipper.AddPaths(a, ClipperLib.PolyType.ptSubject, true);
  clipper.AddPaths(b, ClipperLib.PolyType.ptClip, true);
  const tree = new ClipperLib.PolyTree();
  clipper.Execute(ClipperLib.ClipType.ctIntersection, tree,
    ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  let area = 0;
  for (let node = tree.GetFirst(); node; node = node.GetNext()) {
    if (node.IsHole()) continue;
    area += Math.abs(ClipperLib.Clipper.Area(node.Contour()));
    for (const child of node.Childs()) {
      if (child.IsHole()) area -= Math.abs(ClipperLib.Clipper.Area(child.Contour()));
    }
  }
  return area / SCALE_SQUARED;
}

describe('ROAD_PRESETS 四预设配方（计划 Task 6）', () => {
  it('目录四预设齐全：透水砖步行默认／混凝土步行／沥青车行／混凝土车行，宽度 2/2/6/6', () => {
    expect(ROAD_PRESET_CATALOG.map((preset) => preset.id)).toEqual([
      'permeable-paver', 'concrete-pedestrian', 'asphalt-vehicle', 'concrete-vehicle',
    ]);
    expect(ROAD_PRESET_CATALOG.map((preset) => preset.tier)).toEqual([
      'pedestrian', 'pedestrian', 'vehicle', 'vehicle',
    ]);
    expect(ROAD_PRESET_CATALOG.map((preset) => preset.defaultWidth)).toEqual([2, 2, 6, 6]);
    expect(DEFAULT_ROAD_PRESET).toBe('permeable-paver');
    expect(ROAD_PRESET_CATALOG[0]!.label).toContain('透水砖');
    for (const preset of ROAD_PRESET_CATALOG) expect(preset.label.length).toBeGreaterThan(0);
  });

  it('各含路缘与人行道配方：步行不带人行道、车行双侧 1.5m；路缘宽车行＞步行（步行保持阶段 1 0.08）', () => {
    const permeable = ROAD_PRESETS['permeable-paver'];
    const concreteWalk = ROAD_PRESETS['concrete-pedestrian'];
    const asphalt = ROAD_PRESETS['asphalt-vehicle'];
    const concreteRoad = ROAD_PRESETS['concrete-vehicle'];
    expect(permeable.curb.width).toBeCloseTo(0.08, 10);
    expect(concreteWalk.curb.width).toBeCloseTo(0.08, 10);
    expect(asphalt.curb.width).toBeGreaterThan(permeable.curb.width);
    expect(concreteRoad.curb.width).toBeCloseTo(asphalt.curb.width, 10);
    expect(permeable.sidewalk).toBeNull();
    expect(concreteWalk.sidewalk).toBeNull();
    expect(asphalt.sidewalk).toEqual({ width: 1.5, surfacePreset: ROAD_SIDEWALK_SURFACE });
    expect(concreteRoad.sidewalk).toEqual({ width: 1.5, surfacePreset: ROAD_SIDEWALK_SURFACE });
  });

  it('预设解析：未知预设显式报错、已知预设归一', () => {
    expect(isRoadPreset('permeable-paver')).toBe(true);
    expect(isRoadPreset('concrete')).toBe(false); // 广场预设不是道路预设
    expect(roadPresetOf('asphalt-vehicle').tier).toBe('vehicle');
    expect(() => roadPresetOf('gravel')).toThrow(/未知道路预设/);
  });
});

describe('道路铺装材质路由（materialRegistry 单源消费）', () => {
  it('道路表面 id 与材质参数表一致：四路面＋人行道共 5 项，基色互异', () => {
    expect(Object.keys(ROAD_PAVING_PARAMS)).toEqual([
      'permeable-paver', 'concrete-pedestrian', 'asphalt-vehicle', 'concrete-vehicle',
      ROAD_SIDEWALK_SURFACE,
    ]);
    for (const preset of ROAD_PRESET_CATALOG) {
      expect(ROAD_PAVING_PARAMS[preset.id]).toBeDefined();
    }
    const bases = Object.values(ROAD_PAVING_PARAMS).map((params) => params.baseColor.join(','));
    expect(new Set(bases).size).toBe(5);
    // 广场四预设参数不受本任务影响。
    expect(Object.keys(PLAZA_PAVING_PARAMS)).toEqual([
      'concrete', 'permeable-brick', 'stone', 'asphalt',
    ]);
  });

  it('道路表面产出互异 shader 材质：程序缓存键互异、uniforms 与参数单源一致', () => {
    const bundles = new Map<string, ReturnType<typeof createArtifactMaterials>>();
    for (const surface of Object.keys(ROAD_PAVING_PARAMS)) {
      const bundle = createArtifactMaterials({ id: `road-network:paving:${surface}`, role: 'paving', preset: surface });
      bundles.set(surface, bundle);
      expect(bundle.materials).toHaveLength(1);
      const material = bundle.materials[0] as THREE.MeshStandardMaterial;
      expect(material.customProgramCacheKey()).not.toBe('');
      const pattern = material.userData.roadPattern as {
        uCellSize: { value: THREE.Vector2 };
        uJoint: { value: number };
        uGridOn: { value: number };
      };
      expect(pattern).toBeDefined();
      const params = ROAD_PAVING_PARAMS[surface as keyof typeof ROAD_PAVING_PARAMS];
      expect(pattern.uCellSize.value.x).toBeCloseTo(params.cellX, 10);
      expect(pattern.uCellSize.value.y).toBeCloseTo(params.cellY, 10);
      expect(pattern.uJoint.value).toBeCloseTo(params.joint, 10);
      expect(pattern.uGridOn.value).toBe(params.gridless ? 0 : 1);
    }
    const keys = [...bundles.values()].map((bundle) =>
      (bundle.materials[0] as THREE.MeshStandardMaterial).customProgramCacheKey());
    expect(new Set(keys).size).toBe(Object.keys(ROAD_PAVING_PARAMS).length);
    for (const bundle of bundles.values()) bundle.dispose();
  });

  it('道路铺装（无 preset）保持阶段 1 DataTexture 透水砖路径，不回归', () => {
    const legacy = createArtifactMaterials({ id: 'road-network:paving', role: 'paving' });
    const material = legacy.materials[0] as THREE.MeshStandardMaterial;
    expect(material.map).toBeDefined();
    expect(material.userData.roadPattern).toBeUndefined();
    legacy.dispose();
  });
});

describe('generateRoadNetwork 预设消费（材质/宽度/人行道）', () => {
  const straight = [{ x: -10, y: 0 }, { x: 10, y: 0 }];

  it('步行预设：单一透水砖路面＋路缘，宽度 2m，无独立人行道 artifact', () => {
    const artifacts = generateRoadNetwork([roadFixture('p1', straight)]);
    expect(artifacts.map((artifact) => artifact.id)).toEqual([
      'road-network:paving:permeable-paver', 'road-network:curb',
    ]);
    const paving = artifacts[0] as SingleGeometryArtifact;
    expect(paving.role).toBe('paving');
    expect(paving.preset).toBe('permeable-paver');
    expect(paving.geometry.bounds.min[1]).toBeCloseTo(ROAD_SURFACE_Y, 6);
    expect(paving.geometry.bounds.min[2]).toBeCloseTo(-1, 3);
    expect(paving.geometry.bounds.max[2]).toBeCloseTo(1, 3);
  });

  it('车行预设：沥青 6m 路面＋0.15m 路缘＋双侧 1.5m 人行道（顶面 0.13）', () => {
    const artifacts = generateRoadNetwork([
      roadFixture('p1', straight, { preset: 'asphalt-vehicle', params: { width: 6 } }),
    ]);
    expect(artifacts.map((artifact) => artifact.id)).toEqual([
      'road-network:paving:asphalt-vehicle', 'road-network:curb', 'road-network:sidewalk',
    ]);
    const paving = artifacts[0] as SingleGeometryArtifact;
    expect(paving.preset).toBe('asphalt-vehicle');
    expect(paving.geometry.bounds.min[2]).toBeCloseTo(-3, 3);
    expect(paving.geometry.bounds.max[2]).toBeCloseTo(3, 3);
    const curb = artifacts[1] as SingleGeometryArtifact;
    expect(curb.geometry.bounds.max[1]).toBeCloseTo(ROAD_CURB_TOP_Y, 6);
    // 车行路缘宽 0.15：并集边界 x=±10 外推 0.15，端头直角处 miter 至 0.15×√2。
    expect(curb.geometry.bounds.max[0]).toBeCloseTo(10 + 0.15 * Math.SQRT2, 2);
    const sidewalk = artifacts[2] as SingleGeometryArtifact;
    expect(sidewalk.role).toBe('paving');
    expect(sidewalk.preset).toBe(ROAD_SIDEWALK_SURFACE);
    expect(sidewalk.geometry.bounds.min[1]).toBeCloseTo(ROAD_SIDEWALK_TOP_Y, 6);
    expect(sidewalk.geometry.bounds.max[1]).toBeCloseTo(ROAD_SIDEWALK_TOP_Y, 6);
    // 人行道外沿＝路宽半幅 3＋路缘 0.15＋人行道 1.5；沿路方向包过端头。
    expect(sidewalk.geometry.bounds.max[2]).toBeCloseTo(4.65, 2);
    expect(sidewalk.geometry.bounds.max[0]).toBeCloseTo(11.65, 2);
    expect(ROAD_SIDEWALK_TOP_Y).toBeGreaterThan(ROAD_SURFACE_Y);
    expect(ROAD_SIDEWALK_TOP_Y).toBeLessThan(ROAD_CURB_TOP_Y);
  });

  it('混凝土步行预设成相且无独立人行道；同输入两次生成逐位一致', () => {
    const paths = [roadFixture('p1', straight, { preset: 'concrete-pedestrian' })];
    const artifacts = generateRoadNetwork(paths);
    expect(artifacts.map((artifact) => artifact.id)).toEqual([
      'road-network:paving:concrete-pedestrian', 'road-network:curb',
    ]);
    expect(generateRoadNetwork(paths)).toEqual(artifacts);
  });
});

describe('路口铺装归属规则（车行＞步行、同级取先建道路）', () => {
  const horizontalVehicle = roadFixture(
    'p-vehicle', [{ x: -10, y: 0 }, { x: 10, y: 0 }],
    { preset: 'asphalt-vehicle', params: { width: 6 } },
  );
  const verticalWalk = roadFixture(
    'p-walk', [{ x: 0, y: -10 }, { x: 0, y: 10 }], { preset: 'permeable-paver' },
  );

  it('混合等级相交：路口归车行（后建车行仍胜先建步行），层级面积和＝并集面积', () => {
    // 步行先建（数组在前），车行后建——等级高于创建序。
    const attribution = attributeRoadSurfaces([verticalWalk, horizontalVehicle]);
    expect(attribution.layers.map((layer) => layer.surfacePreset)).toEqual([
      'asphalt-vehicle', 'permeable-paver',
    ]);
    // 车行 20×6=120 全额；步行 20×2=40 减去被车行占据的 2×6=12 → 28。
    expect(attribution.layers[0]!.area).toBeCloseTo(120, 4);
    expect(attribution.layers[1]!.area).toBeCloseTo(28, 4);
    // 并集 120+40−12=148；层级面积和与并集恒等（无叠面/无漏面）。
    expect(attribution.unionArea).toBeCloseTo(148, 4);
    expect(attribution.layers.reduce((sum, layer) => sum + layer.area, 0))
      .toBeCloseTo(attribution.unionArea, 4);
  });

  it('同级相交取先建：先建透水砖全额 40、后建混凝土步行 36（40−2×2）', () => {
    const first = roadFixture('p-first', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const second = roadFixture(
      'p-second', [{ x: 0, y: -10 }, { x: 0, y: 10 }], { preset: 'concrete-pedestrian' },
    );
    const attribution = attributeRoadSurfaces([first, second]);
    expect(attribution.layers.map((layer) => layer.surfacePreset)).toEqual([
      'permeable-paver', 'concrete-pedestrian',
    ]);
    expect(attribution.layers[0]!.area).toBeCloseTo(40, 4);
    expect(attribution.layers[1]!.area).toBeCloseTo(36, 4);
    expect(attribution.unionArea).toBeCloseTo(76, 4);
  });

  it('无叠面：各层级多边形两两交集面积 ≈ 0；人行道带与全部路面并集无重叠（含穿行开口）', () => {
    const attribution = attributeRoadSurfaces([verticalWalk, horizontalVehicle]);
    for (let i = 0; i < attribution.layers.length; i += 1) {
      for (let j = i + 1; j < attribution.layers.length; j += 1) {
        expect(intersectionArea(attribution.layers[i]!.paths, attribution.layers[j]!.paths))
          .toBeCloseTo(0, 6);
      }
    }
    expect(attribution.sidewalk).not.toBeNull();
    expect(attribution.sidewalk!.area).toBeGreaterThan(0);
    expect(intersectionArea(attribution.sidewalk!.paths, attribution.unionPaths))
      .toBeCloseTo(0, 6);
    // 步行路穿过车行路两侧人行道带：开口处被扣除（否则与步行路面叠面）。
    const walkPaths = attribution.layers.find((layer) => layer.surfacePreset === 'permeable-paver')!;
    expect(intersectionArea(attribution.sidewalk!.paths, walkPaths.paths)).toBeCloseTo(0, 6);
  });

  it('纯步行网络不产生人行道；网络路缘取最高优先级预设（混合＝车行 0.15）', () => {
    const walkOnly = attributeRoadSurfaces([verticalWalk]);
    expect(walkOnly.sidewalk).toBeNull();
    expect(walkOnly.curbWidth).toBeCloseTo(0.08, 10);
    const mixed = attributeRoadSurfaces([verticalWalk, horizontalVehicle]);
    expect(mixed.curbWidth).toBeCloseTo(0.15, 10);
  });

  it('混合网络 artifact 集合：两条路面（各自 preset）＋路缘＋人行道', () => {
    const artifacts = generateRoadNetwork([verticalWalk, horizontalVehicle]);
    expect(artifacts.map((artifact) => artifact.id)).toEqual([
      'road-network:paving:asphalt-vehicle',
      'road-network:paving:permeable-paver',
      'road-network:curb',
      'road-network:sidewalk',
    ]);
    expect(artifacts.filter((artifact) => artifact.role === 'paving').map((a) => a.preset))
      .toEqual(['asphalt-vehicle', 'permeable-paver', ROAD_SIDEWALK_SURFACE]);
  });

  it('多段铺装层（步行层被路口切成两段）单材质全区间组：拾取射线不越界', () => {
    const artifacts = generateRoadNetwork([verticalWalk, horizontalVehicle]);
    // ShapeGeometry 逐 shape 生成 materialIndex 组——统一改写为全区间单组后，
    // 单材质消费面（材质数组长度 1）按组渲染/拾取不越界（Task 5 广场同型）。
    // 路缘保持阶段 1 无组形态（单材质直传本体）。
    for (const artifact of artifacts.filter((entry) => entry.role === 'paving')) {
      expect(artifact.geometry.groups).toHaveLength(1);
      expect(artifact.geometry.groups[0]!.materialIndex).toBe(0);
      expect(artifact.geometry.groups[0]!.start).toBe(0);
      expect(artifact.geometry.groups[0]!.count).toBe(artifact.geometry.index!.length);
    }
    const walk = artifacts.find(
      (artifact) => artifact.id === 'road-network:paving:permeable-paver',
    ) as SingleGeometryArtifact;
    const probeGeometry = new THREE.BufferGeometry();
    probeGeometry.setAttribute(
      'position', new THREE.BufferAttribute(walk.geometry.attributes.position!.array, 3),
    );
    probeGeometry.setIndex(new THREE.BufferAttribute(walk.geometry.index!, 1));
    probeGeometry.addGroup(0, walk.geometry.index!.length, 0);
    const mesh = new THREE.Mesh(probeGeometry, new THREE.MeshBasicMaterial());
    const raycaster = new THREE.Raycaster();
    raycaster.set(new THREE.Vector3(0, 10, -6), new THREE.Vector3(0, -1, 0));
    expect(() => raycaster.intersectObject(mesh, false)).not.toThrow();
  });
});

describe('预设切换、撤销/重做覆盖预设变更（editorStore）', () => {
  function seedPath(preset: string, width: number): ParkPath {
    return roadFixture('path-seed', [{ x: -5, y: 0 }, { x: 5, y: 0 }], {
      preset, params: { width },
    });
  }

  function resetStoreWith(paths: ParkPath[]): void {
    // 每例从全新默认项目起（reset 传当前项目会带上前例的脏状态）。
    useEditorStore.getState().reset(createDefaultProject());
    for (const path of paths) {
      const index = useEditorStore.getState().project.paths.length;
      useEditorStore.getState().execute({
        id: crypto.randomUUID(), label: '放置道路', scope: { kind: 'path', id: path.id },
        patches: [{ path: ['paths', index], before: undefined, after: path }],
      });
    }
    useEditorStore.setState({ undoStack: [], redoStack: [], revision: 0 });
  }

  it('setPathPreset 单命令同改预设与默认宽度；撤销恢复两者、重做再次应用', () => {
    resetStoreWith([seedPath('permeable-paver', 2)]);
    const store = useEditorStore.getState();
    store.setPathPreset('path-seed', 'asphalt-vehicle');
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('asphalt-vehicle');
    expect(path.params.width).toBeCloseTo(6, 10);

    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('permeable-paver');
    expect(path.params.width).toBeCloseTo(2, 10);

    useEditorStore.getState().redo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.preset).toBe('asphalt-vehicle');
    expect(path.params.width).toBeCloseTo(6, 10);
  });

  it('未知/相同预设不产生命令（撤销栈不变）', () => {
    resetStoreWith([seedPath('permeable-paver', 2)]);
    useEditorStore.getState().setPathPreset('path-seed', 'gravel');
    useEditorStore.getState().setPathPreset('path-seed', 'permeable-paver');
    expect(useEditorStore.getState().undoStack).toHaveLength(0);
  });

  it('绘制携带预设的缺省状态与切换（draw-path 武装态）', () => {
    const store = useEditorStore.getState();
    expect(store.drawingPathPreset).toBe('permeable-paver');
    store.setDrawingPathPreset('concrete-vehicle');
    expect(useEditorStore.getState().drawingPathPreset).toBe('concrete-vehicle');
    useEditorStore.getState().setDrawingPathPreset('gravel');
    expect(useEditorStore.getState().drawingPathPreset).toBe('concrete-vehicle');
  });
});
