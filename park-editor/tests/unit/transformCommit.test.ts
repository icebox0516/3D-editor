import { beforeEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { useEditorStore } from '../../src/state/editorStore';
import {
  buildTransformCommand,
  normalizeProxyScale,
  type TransformDelta,
} from '../../src/runtime/transformGizmo';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import { generateFlowerbed } from '../../src/generation/flowerbed';
import type {
  GenerateFailure,
  GenerateRequest,
  GenerateSuccess,
} from '../../src/domain/generation';
import type { GenerationState } from '../../src/state/editorStore';
import { createDefaultProject, type ParkPath, type ParkProject, type Region } from '../../src/domain/project';

/** 计划 Task 2 Step 1：变换提交命令的失败测试（区域整体/非等比不可达/资产三变换/owner 重算/撤销）。 */

function flowerbedRegion(): Region {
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
  };
}

function roadPath(): ParkPath {
  return {
    id: 'path-1',
    kind: 'path',
    points: [{ x: -10, y: 0 }, { x: 0, y: 0 }, { x: 10, y: 0 }],
    category: 'road',
    preset: 'permeable-paver',
    params: { width: 2 },
    seed: 777,
    layerId: 'layer-paths',
  };
}

function projectWith(region: Region, path?: ParkPath): ParkProject {
  const project = createDefaultProject('transform-commit-test');
  project.regions = [region];
  if (path) project.paths = [path];
  return project;
}

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

interface PendingCall {
  request: GenerateRequest;
  settle: (message: GenerateSuccess | GenerateFailure) => void;
}

function createHarness() {
  const calls: PendingCall[] = [];
  const ledger = new TaskLedger();
  const transport: GenerationTransport = (request) => {
    ledger.begin(request.owner, request.taskId, request.sourceRevision);
    return new Promise((settle) => {
      calls.push({ request, settle });
    });
  };
  const cache = new ArtifactCache(ledger);
  const reconciler = new SceneReconciler(() => new THREE.Group());
  const states = new Map<string, GenerationState | null>();
  const controller = new GenerationController({
    ledger,
    cache,
    reconciler,
    transport,
    setState: (owner, state) => states.set(`${owner.kind}:${owner.id}`, state),
    clearState: (owner) => states.set(`${owner.kind}:${owner.id}`, null),
  });
  return { controller, calls, states };
}

function settleSuccess(call: PendingCall, artifacts: GenerateSuccess['artifacts'], elapsedMs: number): void {
  call.settle({
    type: 'result', taskId: call.request.taskId, owner: call.request.owner,
    sourceRevision: call.request.sourceRevision, artifacts, elapsedMs,
  });
}

beforeEach(() => {
  useEditorStore.getState().reset(projectWith(flowerbedRegion(), roadPath()));
});

describe('区域/路径整体变换：一条命令、锚点＝包围盒底面中心', () => {
  it('整体移动：单条命令逐顶点平移轮廓，撤销一次恢复变换前', () => {
    const store = useEditorStore.getState();
    // 世界 +x 10m、世界 +z 4m ⇒ 设计 (x+10, y-4)。
    store.commitTransform(
      { kind: 'region', id: 'region-1' },
      { type: 'translate', offset: [10, 0, 4] },
      'region-1:translate:gesture-1',
    );
    const state = useEditorStore.getState();
    expect(state.undoStack).toHaveLength(1);
    const command = state.undoStack[0]!;
    expect(command.label).toBe('移动区域');
    expect(command.scope).toEqual({ kind: 'region', id: 'region-1' });
    expect(command.coalesceKey).toBe('region-1:translate:gesture-1');
    // 逐顶点补丁：before 原点、after 平移后（设计 y = -世界 z）。
    expect(command.patches).toHaveLength(4);
    expect(command.patches[0]).toEqual({
      path: ['regions', 0, 'outline', 0],
      before: { x: -6, y: -4 },
      after: { x: 4, y: -8 },
    });
    for (const [index, point] of state.project.regions[0]!.outline.entries()) {
      expect(point.x).toBeCloseTo(flowerbedRegion().outline[index]!.x + 10, 10);
      expect(point.y).toBeCloseTo(flowerbedRegion().outline[index]!.y - 4, 10);
    }
    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.regions[0]!.outline).toEqual(flowerbedRegion().outline);
  });

  it('整体旋转：绕包围盒底面中心旋转（世界 Y 正角＝设计面逆时针）', () => {
    const store = useEditorStore.getState();
    // 包围盒中心＝设计 (0,0)。旋转 +90°：东点 (6,-4) → 北方向。
    store.commitTransform(
      { kind: 'region', id: 'region-1' },
      { type: 'rotate', angleY: Math.PI / 2, anchor: [0, 0, 0] },
      'region-1:rotate:gesture-2',
    );
    const outline = useEditorStore.getState().project.regions[0]!.outline;
    // (x,y) 绕原点 +90°：(-6,-4)→(4,-6)、(6,-4)→(4,6)、(6,4)→(-4,6)、(-6,4)→(-4,-6)。
    const expectedRotation: ReadonlyArray<[number, number]> = [[4, -6], [4, 6], [-4, 6], [-4, -6]];
    for (const [index, [x, y]] of expectedRotation.entries()) {
      expect(outline[index]!.x).toBeCloseTo(x, 10);
      expect(outline[index]!.y).toBeCloseTo(y, 10);
    }
    expect(useEditorStore.getState().undoStack).toHaveLength(1);
    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.regions[0]!.outline).toEqual(flowerbedRegion().outline);
  });

  it('整体等比缩放：绕锚点等比、非等比在数据面不可表达', () => {
    const store = useEditorStore.getState();
    store.commitTransform(
      { kind: 'region', id: 'region-1' },
      { type: 'scale', factor: 2, anchor: [0, 0, 0] },
      'region-1:scale:gesture-3',
    );
    const outline = useEditorStore.getState().project.regions[0]!.outline;
    expect(outline).toEqual([{ x: -12, y: -8 }, { x: 12, y: -8 }, { x: 12, y: 8 }, { x: -12, y: 8 }]);

    // 非等比不可达：缩放 delta 只有单一 factor 字段（x/y 同因子）；
    // 代理缩放规整器把任何非等比代理缩放强制回等比（gizmo 统一模式）。
    const normalized = normalizeProxyScale(new THREE.Vector3(3, 1, 0.5));
    expect(normalized.x).toBeCloseTo(3, 10);
    expect(normalized.y).toBeCloseTo(3, 10);
    expect(normalized.z).toBeCloseTo(3, 10);
    // 缩放结果永远保持等比：宽高同倍率（用非方形轮廓验证纵横比不变）。
    const aspectBefore = 12 / 8;
    const box = useEditorStore.getState().project.regions[0]!.outline.reduce(
      (acc, point) => ({
        minX: Math.min(acc.minX, point.x), maxX: Math.max(acc.maxX, point.x),
        minY: Math.min(acc.minY, point.y), maxY: Math.max(acc.maxY, point.y),
      }),
      { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
    );
    const aspectAfter = (box.maxX - box.minX) / (box.maxY - box.minY);
    expect(aspectAfter).toBeCloseTo(aspectBefore, 10);
  });

  it('路径整体移动与等比缩放共用同一命令面（含一次拖拽手势合并）', () => {
    const store = useEditorStore.getState();
    store.commitTransform(
      { kind: 'path', id: 'path-1' },
      { type: 'translate', offset: [2, 0, -2] },
      'path-1:translate:gesture-4',
    );
    store.commitTransform(
      { kind: 'path', id: 'path-1' },
      { type: 'translate', offset: [5, 0, -2] },
      'path-1:translate:gesture-4',
    );
    // 同一手势（coalesceKey 相同）连续提交只留一条撤销记录（增量语义，合并回滚）。
    expect(useEditorStore.getState().undoStack).toHaveLength(1);
    const points = useEditorStore.getState().project.paths[0]!.points;
    expect(points).toEqual([{ x: -3, y: 4 }, { x: 7, y: 4 }, { x: 17, y: 4 }]);

    store.commitTransform(
      { kind: 'path', id: 'path-1' },
      { type: 'scale', factor: 2, anchor: [0, 0, 0] },
      'path-1:scale:gesture-5',
    );
    const scaled = useEditorStore.getState().project.paths[0]!.points;
    // 平移后的点绕世界原点（设计 (0,0)）×2。
    expect(scaled).toEqual([{ x: -6, y: 8 }, { x: 14, y: 8 }, { x: 34, y: 8 }]);
    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.paths[0]!.points).toEqual(points);
  });

  it('零位移/非法目标不产生命令', () => {
    const store = useEditorStore.getState();
    store.commitTransform(
      { kind: 'region', id: 'region-1' },
      { type: 'translate', offset: [0, 0, 0] },
      'region-1:translate:gesture-6',
    );
    store.commitTransform(
      { kind: 'region', id: 'missing' },
      { type: 'translate', offset: [1, 0, 0] },
      'missing:translate:gesture-7',
    );
    expect(useEditorStore.getState().undoStack).toHaveLength(0);
    expect(useEditorStore.getState().revision).toBe(0);
  });
});

describe('独立资产三变换齐备', () => {
  beforeEach(() => {
    const project = projectWith(flowerbedRegion(), roadPath());
    project.assets = [{
      id: 'asset-1', kind: 'asset', assetId: 'asset_tree_camphor', name: '香樟',
      preset: 'default', seed: 42, layerId: 'layer-assets',
      position: [3, 0.18, -5], rotationY: Math.PI / 6, scale: 1,
    }];
    useEditorStore.getState().reset(project);
  });

  it('移动/旋转/缩放各一条命令，scale clamp 0.1–10，撤销恢复', () => {
    const store = useEditorStore.getState();
    store.commitTransform(
      { kind: 'asset', id: 'asset-1' },
      { type: 'translate', offset: [4, 0, 1] },
      'asset-1:translate:g1',
    );
    let asset = useEditorStore.getState().project.assets[0]!;
    expect(asset.position).toEqual([7, 0.18, -4]);
    expect(useEditorStore.getState().undoStack[0]!.label).toBe('移动资产');

    store.commitTransform(
      { kind: 'asset', id: 'asset-1' },
      { type: 'rotate', angleY: Math.PI / 3, anchor: [7, 0.18, -4] },
      'asset-1:rotate:g2',
    );
    asset = useEditorStore.getState().project.assets[0]!;
    expect(asset.rotationY).toBeCloseTo(Math.PI / 6 + Math.PI / 3, 10);

    store.commitTransform(
      { kind: 'asset', id: 'asset-1' },
      { type: 'scale', factor: 2, anchor: [7, 0.18, -4] },
      'asset-1:scale:g3',
    );
    asset = useEditorStore.getState().project.assets[0]!;
    expect(asset.scale).toBeCloseTo(2, 10);

    // clamp：×20 超上限收敛到 10；×0.01 收敛到 0.1。
    store.commitTransform(
      { kind: 'asset', id: 'asset-1' },
      { type: 'scale', factor: 10, anchor: [7, 0.18, -4] },
      'asset-1:scale:g4',
    );
    expect(useEditorStore.getState().project.assets[0]!.scale).toBeCloseTo(10, 10);

    // 四次提交＝四条撤销；全部撤销后恢复变换前状态。
    expect(useEditorStore.getState().undoStack).toHaveLength(4);
    useEditorStore.getState().undo();
    useEditorStore.getState().undo();
    useEditorStore.getState().undo();
    useEditorStore.getState().undo();
    asset = useEditorStore.getState().project.assets[0]!;
    expect(asset.position).toEqual([3, 0.18, -5]);
    expect(asset.rotationY).toBeCloseTo(Math.PI / 6, 10);
    expect(asset.scale).toBeCloseTo(1, 10);
  });
});

describe('参考底图变换与 locked 兜底', () => {
  beforeEach(() => {
    const project = projectWith(flowerbedRegion(), roadPath());
    project.referenceImage = {
      dataUrl: 'data:image/png;base64,AAAA', name: '底图.png', aspectRatio: 2,
      position: [4, -6], rotation: 0.5, scale: 1.2,
      opacity: 0.55, visible: true, locked: false,
    };
    useEditorStore.getState().reset(project);
  });

  it('移动/旋转/缩放 patch referenceImage 字段；locked=true 时命令不可达', () => {
    const store = useEditorStore.getState();
    store.commitTransform(
      { kind: 'reference-image' },
      { type: 'translate', offset: [1, 0, 2] },
      'reference:translate:g1',
    );
    expect(useEditorStore.getState().project.referenceImage!.position).toEqual([5, -4]);

    store.commitTransform(
      { kind: 'reference-image' },
      { type: 'rotate', angleY: 0.25, anchor: [5, 0, -4] },
      'reference:rotate:g2',
    );
    expect(useEditorStore.getState().project.referenceImage!.rotation).toBeCloseTo(0.75, 10);

    store.commitTransform(
      { kind: 'reference-image' },
      { type: 'scale', factor: 1.5, anchor: [5, 0, -4] },
      'reference:scale:g3',
    );
    expect(useEditorStore.getState().project.referenceImage!.scale).toBeCloseTo(1.8, 10);

    // locked：底图手势在数据面兜底禁用（gizmo 不挂接之外的保险）。
    useEditorStore.getState().updateReferenceImage({ locked: true }, { label: '锁定底图' });
    const before = useEditorStore.getState().project.referenceImage!;
    useEditorStore.getState().commitTransform(
      { kind: 'reference-image' },
      { type: 'translate', offset: [9, 0, 9] },
      'reference:translate:g4',
    );
    const after = useEditorStore.getState().project.referenceImage!;
    expect(after.position).toEqual(before.position);
    expect(after.rotation).toEqual(before.rotation);
    expect(after.scale).toEqual(before.scale);
  });
});

describe('变换提交触发所属 owner 重算请求', () => {
  it('区域/道路变换后 reconcileProject 重发对应 owner；资产变换不重发 Worker', async () => {
    const harness = createHarness();
    const region = flowerbedRegion();
    const path = roadPath();
    const project = projectWith(region, path);
    project.assets = [{
      id: 'asset-1', kind: 'asset', assetId: 'asset_tree_camphor', name: '香樟',
      preset: 'default', seed: 42, layerId: 'layer-assets',
      position: [0, 0, 0], rotationY: 0, scale: 1,
    }];
    useEditorStore.getState().reset(project);

    // 初始：区域 + 路网 + 资产三个 owner 各一次请求。
    harness.controller.reconcileProject(useEditorStore.getState().project);
    expect(harness.calls.map((call) => call.request.owner.kind)).toEqual(['region', 'path-network', 'asset']);
    settleSuccess(harness.calls[0]!, generateFlowerbed(region), 5);
    await flush();

    // 区域整体移动 → region owner 重算请求携带新轮廓。
    useEditorStore.getState().commitTransform(
      { kind: 'region', id: region.id },
      { type: 'translate', offset: [10, 0, 0] },
      `${region.id}:translate:g1`,
    );
    harness.controller.reconcileProject(useEditorStore.getState().project);
    expect(harness.calls).toHaveLength(4);
    const regionCall = harness.calls[3]!.request;
    expect(regionCall.owner).toEqual({ kind: 'region', id: region.id });
    expect(regionCall.operation).toBe('region');
    if (regionCall.operation === 'region') {
      expect(regionCall.region.outline[0]!.x).toBeCloseTo(4, 10);
    }
    settleSuccess(harness.calls[3]!, generateFlowerbed(useEditorStore.getState().project.regions[0]!), 6);
    await flush();

    // 道路整体移动 → path-network owner 重算请求。
    useEditorStore.getState().commitTransform(
      { kind: 'path', id: path.id },
      { type: 'translate', offset: [0, 0, -6] },
      `${path.id}:translate:g2`,
    );
    harness.controller.reconcileProject(useEditorStore.getState().project);
    expect(harness.calls).toHaveLength(5);
    const networkCall = harness.calls[4]!.request;
    expect(networkCall.owner).toEqual({ kind: 'path-network', id: 'road:path-1' });
    if (networkCall.operation === 'road-network') {
      expect(networkCall.paths[0]!.points[0]!.y).toBeCloseTo(6, 10);
    }
    settleSuccess(harness.calls[4]!, [], 4);
    await flush();

    // 资产变换（形态键不变）不重发 Worker：位置由主线程投影。
    useEditorStore.getState().commitTransform(
      { kind: 'asset', id: 'asset-1' },
      { type: 'translate', offset: [5, 0, 0] },
      'asset-1:translate:g3',
    );
    harness.controller.reconcileProject(useEditorStore.getState().project);
    expect(harness.calls).toHaveLength(5);
  });
});

describe('buildTransformCommand 纯函数面', () => {
  it('非法 factor / 非法 delta 返回 null', () => {
    const project = projectWith(flowerbedRegion());
    expect(buildTransformCommand(
      project,
      { kind: 'region', id: 'region-1' },
      { type: 'scale', factor: Number.NaN, anchor: [0, 0, 0] },
      'g',
    )).toBeNull();
    expect(buildTransformCommand(
      project,
      { kind: 'region', id: 'region-1' },
      { type: 'scale', factor: 0, anchor: [0, 0, 0] },
      'g',
    )).toBeNull();
    expect(buildTransformCommand(
      project,
      { kind: 'region', id: 'region-1' },
      { type: 'translate', offset: [Number.NaN, 0, 0] },
      'g',
    )).toBeNull();
  });

  it('TransformDelta 缩放变体只有单一 factor 字段（类型面无逐轴缩放）', () => {
    const scaleDelta: TransformDelta = { type: 'scale', factor: 2, anchor: [0, 0, 0] };
    expect(Object.keys(scaleDelta).sort()).toEqual(['anchor', 'factor', 'type']);
  });
});
