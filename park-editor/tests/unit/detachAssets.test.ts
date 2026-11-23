import { beforeEach, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  enumerateDetachAssets,
  type DetachInstanceSource,
} from '../../src/generation/detachAssets';
import { useEditorStore } from '../../src/state/editorStore';
import {
  createDefaultProject,
  type AssetInstance,
  type ParkProject,
  type Region,
} from '../../src/domain/project';
import type { GeneratedArtifact, GenerateRequest, GenerateSuccess, OwnerRef } from '../../src/domain/generation';
import { generateFlowerbed } from '../../src/generation/flowerbed';
import { buildAssetLods } from '../../src/assets/geometryRegistry';
import { ASSET_CATALOG, resolveAssetLevels } from '../../src/assets/catalog';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import { parseProject, serializeProject } from '../../src/persistence/projectFile';
import { buildSnapshot } from '../../src/snapshot/snapshotBuilder';

/**
 * Task 12 定向 unit：派生资产整体脱离（detach-asset-layer 语义命令、会话撤销
 * 映射、快照保留）。语义依据 spec §4.7 与 2026-11-20 两轮裁定：
 * - 仅整体脱离；实例身份只存在于脱离命令边界（稳定序枚举＋稳定独立 ID）；
 * - 撤销＝删除独立资产恢复派生态（源已变化按源当前状态恢复、不回滚源）；
 * - 重做复用原独立 ID 不重新分配；
 * - 映射只存在会话撤销/重做中；保存只存独立资产与脱离标记，重开不恢复撤销历史；
 * - 执行后 owner 后续修改只重算表面构造，不再生成散布资产。
 */

function flowerbedRegion(overrides: Partial<Region> = {}): Region {
  return {
    id: 'region-1',
    kind: 'region',
    name: '入口花坛',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'flowerbed',
    preset: 'natural-mixed',
    params: { density: 1, height: 0.18 },
    seed: 12345,
    layerId: 'layer-regions',
    ...overrides,
  };
}

const regionOwner: OwnerRef = { kind: 'region', id: 'region-1' };

function flowerbedSuccess(region: Region, sourceRevision = 1): GenerateSuccess {
  return {
    type: 'result',
    taskId: `task-${sourceRevision}`,
    owner: { kind: 'region', id: region.id },
    sourceRevision,
    artifacts: generateFlowerbed(region),
    elapsedMs: 5,
  };
}

/** 散布实例总数（脱离枚举的期望规模）。 */
function scatterInstanceCount(artifacts: readonly GeneratedArtifact[]): number {
  return artifacts.reduce(
    (total, artifact) => (artifact.scatter === true && artifact.instances
      ? total + artifact.instances.length / 16
      : total),
    0,
  );
}

const identityMatrix = Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

describe('enumerateDetachAssets：实例表稳定序枚举', () => {
  it('按缓存实例表顺序逐株枚举：层与独立资产一致、名称带来源、seed/assetId/preset 保留', () => {
    const region = flowerbedRegion();
    const success = flowerbedSuccess(region);
    const assets = enumerateDetachAssets(success, region.name);

    expect(assets).toHaveLength(scatterInstanceCount(success.artifacts));
    // 稳定序：前 N1 株来自第一个散布 artifact 的矩阵顺序（逐位对应）。
    const firstScatter = success.artifacts.find((artifact) => artifact.scatter === true)!;
    const firstCount = firstScatter.instances!.length / 16;
    for (const asset of assets.slice(0, firstCount)) {
      expect(asset.kind).toBe('asset');
      expect(asset.assetId).toBe(firstScatter.assetId);
      expect(asset.preset).toBe(firstScatter.preset);
      expect(asset.seed).toBe(firstScatter.seed);
      expect(asset.layerId).toBe('layer-assets');
      expect(asset.name).toContain(region.name);
    }
    // 独立 ID 全局唯一。
    expect(new Set(assets.map((asset) => asset.id)).size).toBe(assets.length);
  });

  it('世界变换逐位保留：位置/Y 旋转/等比缩放由实例矩阵分解，几何身份（assetId/preset/seed）重建同 artifact', () => {
    const rotation = Math.PI / 3;
    const scale = 1.07;
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(2.5, 0.18, -1.25),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotation),
      new THREE.Vector3(scale, scale, scale),
    );
    const success: GenerateSuccess = {
      type: 'result',
      taskId: 'task-1',
      owner: regionOwner,
      sourceRevision: 1,
      artifacts: [
        {
          id: 'plant:asset_herb_miscanthus:default:12345',
          role: 'plant',
          assetId: 'asset_herb_miscanthus',
          preset: 'default',
          seed: 12345,
          lods: generateFlowerbed(flowerbedRegion()).at(-1)!.lods,
          instances: new Float32Array(matrix.elements),
          scatter: true,
        },
      ],
      elapsedMs: 5,
    };
    const [asset] = enumerateDetachAssets(success, '入口花坛');
    expect(asset).toBeDefined();
    expect(asset!.name).toContain('芒草');
    expect(asset!.name).toContain('入口花坛');
    expect(asset!.position[0]).toBeCloseTo(2.5, 5);
    expect(asset!.position[1]).toBeCloseTo(0.18, 5);
    expect(asset!.position[2]).toBeCloseTo(-1.25, 5);
    expect(asset!.rotationY).toBeCloseTo(rotation, 5);
    expect(asset!.scale).toBeCloseTo(scale, 5);
    // 形态身份保留：脱离后作为独立资产重建的 artifact 与散布源同 id（同 assetId/preset/seed）。
    const rebuilt = buildAssetLods(
      { assetId: asset!.assetId, preset: asset!.preset, seed: asset!.seed },
      Object.keys(success.artifacts[0]!.lods!) as never,
    );
    expect(rebuilt.id).toBe(success.artifacts[0]!.id);
  });

  it('空实例表（无散布产物）返回空数组：脱离命令无对象', () => {
    const region = flowerbedRegion();
    const success = flowerbedSuccess(region);
    const surfaceOnly: GenerateSuccess = {
      ...success,
      artifacts: success.artifacts.filter((artifact) => artifact.scatter !== true),
    };
    expect(enumerateDetachAssets(surfaceOnly, region.name)).toEqual([]);
    expect(enumerateDetachAssets(undefined, region.name)).toEqual([]);
  });
});

describe('detachAssetLayer：语义命令与会话撤销映射', () => {
  beforeEach(() => {
    const project = createDefaultProject('detach-store-test');
    project.regions = [flowerbedRegion()];
    useEditorStore.getState().reset(project);
  });

  function cacheWith(success: GenerateSuccess | undefined): DetachInstanceSource {
    return { get: (owner) => (owner.kind === 'region' && owner.id === 'region-1' ? success : undefined) };
  }

  it('脱离＝单命令置标记并按稳定序追加独立资产；撤销一条命令删除全部并恢复派生态', () => {
    const success = flowerbedSuccess(flowerbedRegion());
    const expected = scatterInstanceCount(success.artifacts);
    expect(expected).toBeGreaterThan(0);

    useEditorStore.getState().detachAssetLayer({ kind: 'region', id: 'region-1' }, cacheWith(success));
    const state = useEditorStore.getState();
    expect(state.undoStack).toHaveLength(1);
    expect(state.undoStack[0]!.label).toBe('脱离资产层');
    expect(state.project.regions[0]!.assetsDetached).toBe(true);
    expect(state.project.assets).toHaveLength(expected);

    const detachedIds = state.project.assets.map((asset) => asset.id);
    state.undo();
    const undone = useEditorStore.getState().project;
    expect(undone.assets).toHaveLength(0);
    expect(undone.regions[0]!.assetsDetached).toBeUndefined();

    // 重做复用原独立 ID（不重新分配）。
    useEditorStore.getState().redo();
    const redone = useEditorStore.getState().project;
    expect(redone.assets.map((asset) => asset.id)).toEqual(detachedIds);
    expect(redone.regions[0]!.assetsDetached).toBe(true);
  });

  it('撤销脱离不回滚源：脱离前的参数编辑保持原值，派生态按源当前状态恢复', () => {
    useEditorStore.getState().setRegionParam('region-1', 'density', 2);
    useEditorStore.getState().detachAssetLayer(
      { kind: 'region', id: 'region-1' },
      cacheWith(flowerbedSuccess({ ...flowerbedRegion(), params: { density: 2, height: 0.18 } })),
    );
    useEditorStore.getState().undo();
    const project = useEditorStore.getState().project;
    expect(project.regions[0]!.params.density).toBe(2);
    expect(project.regions[0]!.assetsDetached).toBeUndefined();
    expect(project.assets).toHaveLength(0);
    expect(useEditorStore.getState().undoStack.map((command) => command.label)).toEqual(['调整区域参数']);
  });

  it('空实例表/已脱离重复触发不产生命令', () => {
    const store = useEditorStore.getState();
    store.detachAssetLayer({ kind: 'region', id: 'region-1' }, cacheWith(undefined));
    expect(useEditorStore.getState().undoStack).toHaveLength(0);

    const success = flowerbedSuccess(flowerbedRegion());
    store.detachAssetLayer({ kind: 'region', id: 'region-1' }, cacheWith(success));
    expect(useEditorStore.getState().undoStack).toHaveLength(1);
    store.detachAssetLayer({ kind: 'region', id: 'region-1' }, cacheWith(success));
    expect(useEditorStore.getState().undoStack).toHaveLength(1);
    expect(useEditorStore.getState().project.assets).toHaveLength(scatterInstanceCount(success.artifacts));
  });

  it('绿篱路径脱离：标记落路径对象，撤销一并恢复', () => {
    const project = useEditorStore.getState().project;
    project.paths = [{
      id: 'hedge-1',
      kind: 'path',
      points: [{ x: 0, y: 0 }, { x: 10, y: 0 }],
      category: 'hedge',
      preset: 'organic-band',
      params: { width: 1.2, height: 0.8, density: 3 },
      seed: 99,
      layerId: 'layer-paths',
    }];
    useEditorStore.setState({ project });
    // 有机绿篱带散布实例表（合成两株）。
    const matrix = identityMatrix.slice();
    const success: GenerateSuccess = {
      type: 'result',
      taskId: 'task-1',
      owner: { kind: 'path-network', id: 'hedge:hedge-1' },
      sourceRevision: 1,
      artifacts: [{
        id: 'plant:asset_shrub_illicium:any:7',
        role: 'plant',
        assetId: 'asset_shrub_illicium',
        preset: 'default',
        seed: 7,
        lods: generateFlowerbed(flowerbedRegion()).at(-1)!.lods,
        instances: new Float32Array([...matrix, ...matrix]),
        scatter: true,
      }],
      elapsedMs: 3,
    };
    useEditorStore.getState().detachAssetLayer({ kind: 'path', id: 'hedge-1' }, {
      get: (owner) => (owner.kind === 'path-network' && owner.id === 'hedge:hedge-1' ? success : undefined),
    });
    const detached = useEditorStore.getState().project;
    expect(detached.paths[0]!.assetsDetached).toBe(true);
    expect(detached.assets).toHaveLength(2);
    useEditorStore.getState().undo();
    const undone = useEditorStore.getState().project;
    expect(undone.paths[0]!.assetsDetached).toBeUndefined();
    expect(undone.assets).toHaveLength(0);
  });
});

/**
 * 生成控制器（脱离后散布剔除）：Worker 结果不变，主线程按设计源脱离标记在
 * 结果入口剔除散布 artifact——缓存与画面只留表面构造，快照/导出同源。
 */
function createAutoHarness() {
  const ledger = new TaskLedger();
  const cache = new ArtifactCache(ledger);
  const reconciler = new SceneReconciler(() => new THREE.Group());
  const requests: GenerateRequest[] = [];
  const transport: GenerationTransport = (request) => {
    ledger.begin(request.owner, request.taskId, request.sourceRevision);
    requests.push(request);
    const artifacts = artifactsFor(request);
    return Promise.resolve({
      type: 'result',
      taskId: request.taskId,
      owner: request.owner,
      sourceRevision: request.sourceRevision,
      artifacts,
      elapsedMs: 2,
    } satisfies GenerateSuccess);
  };
  const controller = new GenerationController({
    ledger,
    cache,
    reconciler,
    transport,
    setState: () => {},
    clearState: () => {},
  });
  return { controller, cache, reconciler, requests };
}

/** 与 Worker 同构的假生成：region→花坛；asset→独立资产单位矩阵实例。 */
function artifactsFor(request: GenerateRequest): GeneratedArtifact[] {
  if (request.operation === 'region') return generateFlowerbed(request.region);
  if (request.operation === 'asset') {
    const entry = ASSET_CATALOG.find((candidate) => candidate.id === request.asset.assetId)!;
    return [{
      ...buildAssetLods(
        { assetId: request.asset.assetId, preset: request.asset.preset, seed: request.asset.seed },
        resolveAssetLevels(entry, request.levels),
      ),
      instances: new Float32Array(identityMatrix),
    }];
  }
  return [];
}

const flushAll = async (): Promise<void> => {
  for (let i = 0; i < 4; i += 1) await new Promise((resolve) => setTimeout(resolve, 0));
};

function projectWith(region: Region, assets: AssetInstance[] = []): ParkProject {
  const project = createDefaultProject('detach-controller-test');
  project.regions = [region];
  project.assets = assets;
  return project;
}

describe('GenerationController 脱离后散布剔除', () => {
  it('脱离标记置位后：重算只留表面构造（缓存/画面无散布），撤销标记后派生恢复', async () => {
    const harness = createAutoHarness();
    const region = flowerbedRegion();
    harness.controller.reconcileProject(projectWith(region));
    await flushAll();
    expect(harness.cache.get(regionOwner)!.artifacts.some((artifact) => artifact.scatter)).toBe(true);

    // 脱离：标记置位（同源其余字段不变）→ 源 JSON 变化触发重算，结果剔除散布。
    harness.controller.reconcileProject(projectWith({ ...region, assetsDetached: true }));
    await flushAll();
    const detachedEntry = harness.cache.get(regionOwner)!;
    expect(detachedEntry.artifacts.some((artifact) => artifact.scatter)).toBe(false);
    expect(detachedEntry.artifacts).toHaveLength(2); // 土壤＋边缘（表面构造保留）
    expect(harness.reconciler.getOwnerGroup(regionOwner)!.children.length).toBe(2);

    // 撤销脱离（标记移除）：按源当前状态整体重算，散布恢复。
    harness.controller.reconcileProject(projectWith(region));
    await flushAll();
    expect(harness.cache.get(regionOwner)!.artifacts.some((artifact) => artifact.scatter)).toBe(true);
  });

  it('脱离后改预设/参数：owner 只重算表面构造，散布不再生成', async () => {
    const harness = createAutoHarness();
    const region = flowerbedRegion();
    const detachedRegion = { ...region, assetsDetached: true };
    harness.controller.reconcileProject(projectWith(detachedRegion));
    await flushAll();
    const before = harness.requests.length;

    const edited = { ...detachedRegion, preset: 'formal-bed' as const, params: { density: 2, height: 0.18 } };
    harness.controller.reconcileProject(projectWith(edited));
    await flushAll();
    expect(harness.requests.length).toBe(before + 1);
    expect(harness.cache.get(regionOwner)!.artifacts.every((artifact) => artifact.scatter !== true)).toBe(true);
    expect(harness.cache.get(regionOwner)!.artifacts).toHaveLength(2);
  });

  it('重开（rebuildAll）：脱离区域只生成表面、独立资产逐个生成——不重复生成散布；快照携带独立资产', async () => {
    // 先经 store 脱离拿真实独立资产表，再走重开链路。
    const project = createDefaultProject('detach-reopen-test');
    project.regions = [flowerbedRegion()];
    useEditorStore.getState().reset(project);
    const success = flowerbedSuccess(flowerbedRegion());
    useEditorStore.getState().detachAssetLayer(
      { kind: 'region', id: 'region-1' },
      { get: (owner) => (owner.kind === 'region' && owner.id === 'region-1' ? success : undefined) },
    );
    const detachedProject = useEditorStore.getState().project;

    // N014：保存只存独立资产与脱离标记；重开（reset）不恢复撤销历史。
    const reopened = parseProject(serializeProject(detachedProject));
    expect(reopened.regions[0]!.assetsDetached).toBe(true);
    expect(reopened.assets).toHaveLength(detachedProject.assets.length);
    useEditorStore.getState().reset(reopened);
    useEditorStore.getState().undo();
    const afterUndo = useEditorStore.getState().project;
    expect(afterUndo.assets).toHaveLength(reopened.assets.length);
    expect(afterUndo.regions[0]!.assetsDetached).toBe(true);

    const harness = createAutoHarness();
    harness.controller.rebuildAll(reopened);
    await flushAll();
    const keys = harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`);
    // cache.entries() 按键排序（asset:* < region:*）：独立资产逐个进缓存＋区域一条。
    expect(keys).toEqual([
      ...reopened.assets.map((asset) => `asset:${asset.id}`).sort(),
      'region:region-1',
    ]);
    expect(harness.cache.get(regionOwner)!.artifacts.some((artifact) => artifact.scatter)).toBe(false);

    // 快照：区域只剩表面 batch，独立资产逐个进 batch，散布分块为零。
    const { manifest } = buildSnapshot(reopened, harness.cache);
    const parsed = JSON.parse(manifest) as {
      batches: Array<{ id: string }>;
      chunks: unknown[];
    };
    expect(parsed.chunks).toEqual([]);
    expect(parsed.batches.some((batch) => batch.id.startsWith('region:region-1/'))).toBe(true);
    const assetBatches = parsed.batches.filter((batch) => batch.id.startsWith('asset:'));
    expect(assetBatches).toHaveLength(reopened.assets.length);
  });
});
