import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import { siteCullDistance } from '../../src/instancing/instancedPool';
import { generateFlowerbed } from '../../src/generation/flowerbed';
import type {
  GenerateFailure,
  GenerateRequest,
  GenerateSuccess,
} from '../../src/domain/generation';
import type { GenerationState } from '../../src/state/editorStore';
import {
  computeSiteCameraPose, createDefaultProject, type AssetInstance, type ParkProject, type Region,
} from '../../src/domain/project';

function flowerbedRegion(overrides: Partial<Region> = {}): Region {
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

function projectWith(region: Region): ParkProject {
  const project = createDefaultProject('project-1');
  project.regions = [region];
  return project;
}

/** 排空控制器 promise 链的微任务（settle → applyGeneratedState 同步完成）。 */
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

interface PendingCall {
  request: GenerateRequest;
  settle: (message: GenerateSuccess | GenerateFailure) => void;
}

/** 真件编排（ledger/cache/reconciler/花坛产物）+ 可控 transport 与状态记录。 */
function createHarness() {
  const calls: PendingCall[] = [];
  const ledger = new TaskLedger();
  const transport: GenerationTransport = (request) => {
    // 生产装配里 ledger.begin 由 workerClient.generate 完成（发送前登记最新任务）。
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
  return { controller, calls, states, cache, reconciler };
}

function settleSuccess(call: PendingCall, artifacts: GenerateSuccess['artifacts'], elapsedMs: number): void {
  call.settle({
    type: 'result', taskId: call.request.taskId, owner: call.request.owner,
    sourceRevision: call.request.sourceRevision, artifacts, elapsedMs,
  });
}

function settleFailure(call: PendingCall, message: string): void {
  call.settle({
    type: 'error', taskId: call.request.taskId, owner: call.request.owner,
    sourceRevision: call.request.sourceRevision, message,
  });
}

describe('GenerationController 失败状态与源回退', () => {
  it('生成失败后源撤销回已显示源：状态恢复 ready 且不重复提交，画面缓存不动', async () => {
    const region = flowerbedRegion();
    const artifacts = generateFlowerbed(region);
    const harness = createHarness();

    // 首次生成成功：画面与缓存对应 region 源。
    harness.controller.reconcileProject(projectWith(region));
    expect(harness.calls.length).toBe(1);
    settleSuccess(harness.calls[0]!, artifacts, 5);
    await flush();
    const ownerKey = 'region:region-1';
    expect(harness.states.get(ownerKey)?.status).toBe('ready');

    // 换源失败：failed 状态、旧画面/缓存保留。
    harness.controller.reconcileProject(projectWith({ ...region, preset: 'formal-bed' }));
    expect(harness.calls.length).toBe(2);
    settleFailure(harness.calls[1]!, '开发故障注入');
    await flush();
    expect(harness.states.get(ownerKey)).toEqual({ status: 'failed', message: '开发故障注入' });
    expect(harness.cache.get({ kind: 'region', id: 'region-1' })?.elapsedMs).toBe(5);

    // 撤销回旧源（=== displayedJson）：不得残留 failed——恢复 ready（沿用缓存 elapsedMs），且不重发 Worker。
    harness.controller.reconcileProject(projectWith(region));
    expect(harness.calls.length).toBe(2);
    expect(harness.states.get(ownerKey)?.status).toBe('ready');
    expect((harness.states.get(ownerKey) as { elapsedMs?: number }).elapsedMs).toBe(5);
  });

  it('失败后再编辑到新源：正常重发并按新结果置 ready（既有路径回归锁）', async () => {
    const region = flowerbedRegion();
    const artifacts = generateFlowerbed(region);
    const harness = createHarness();

    harness.controller.reconcileProject(projectWith(region));
    settleSuccess(harness.calls[0]!, artifacts, 5);
    await flush();

    harness.controller.reconcileProject(projectWith({ ...region, preset: 'formal-bed' }));
    settleFailure(harness.calls[1]!, '开发故障注入');
    await flush();

    const denseRegion = { ...region, params: { density: 2, height: 0.18 } };
    harness.controller.reconcileProject(projectWith(denseRegion));
    expect(harness.calls.length).toBe(3);
    settleSuccess(harness.calls[2]!, generateFlowerbed(denseRegion), 7);
    await flush();
    expect(harness.states.get('region:region-1')?.status).toBe('ready');
    expect((harness.states.get('region:region-1') as { elapsedMs?: number }).elapsedMs).toBe(7);
  });
});

describe('打开项目瞬时缺状态修复（计划 Task 2 Step 6）', () => {
  it('同源任务在途时再次 reconcile：重断言 pending，打开项目 reset 清空 generation 后「生成中…」不缺失', async () => {
    const region = flowerbedRegion();
    const harness = createHarness();

    // 打开项目路径：rebuildAll 按新源派发任务并置 pending（结果未返回）。
    harness.controller.rebuildAll(projectWith(region));
    expect(harness.calls.length).toBe(1);
    expect(harness.states.get('region:region-1')?.status).toBe('pending');

    // store.reset(project) 会清空 generation 瞬态（阶段 1 遗留：打开项目瞬时无「生成中」）。
    harness.states.clear();

    // 随后 Viewport 订阅以同一项目再次 reconcileProject：同源在途不重发 Worker，
    // 但必须把被清空的 pending 状态补回来——生成期间状态栏持续可见「生成中…」。
    harness.controller.reconcileProject(projectWith(region));
    expect(harness.calls.length).toBe(1);
    expect(harness.states.get('region:region-1')?.status).toBe('pending');

    // 结果返回后照常 ready，无重复提交。
    settleSuccess(harness.calls[0]!, generateFlowerbed(region), 6);
    await flush();
    expect(harness.states.get('region:region-1')?.status).toBe('ready');
    expect(harness.calls.length).toBe(1);
  });
});

describe('花坛散布分块接线（Task 3 Step 4）', () => {
  it('散布实例表经控制器组块、经 InstancedPool 建 InstancedMesh；土壤/边缘仍逐个 Mesh；独立资产不进分块', async () => {
    // 花坛放在离原点约 606 m 处（设计 x 600–612）：下面的距离裁剪往返要它离原点够远，见那段注释。
    const region = flowerbedRegion({
      outline: [{ x: 600, y: -4 }, { x: 612, y: -4 }, { x: 612, y: 4 }, { x: 600, y: 4 }],
    });
    const artifacts = generateFlowerbed(region);
    const plantInstances = artifacts
      .filter((artifact) => artifact.role === 'plant')
      .reduce((sum, artifact) => sum + artifact.instances!.length / 16, 0);
    expect(plantInstances).toBeGreaterThan(0);
    const harness = createHarness();
    harness.controller.reconcileProject(projectWith(region));
    settleSuccess(harness.calls[0]!, artifacts, 5);
    await flush();

    const group = harness.reconciler.getOwnerGroup({ kind: 'region', id: 'region-1' });
    expect(group).toBeDefined();
    // soil/border 两个单几何 artifact 仍逐个 Mesh 直挂 owner Group。
    const directMeshes = group!.children
      .filter((child) => (child as THREE.Mesh).isMesh) as THREE.Mesh[];
    expect(directMeshes.length).toBe(2);
    // 植物实例全部走分块：InstancedMesh 只存在于 chunk 组内，块元数据齐全。
    const instanced: THREE.InstancedMesh[] = [];
    group!.traverse((object) => {
      if ((object as THREE.InstancedMesh).isInstancedMesh) {
        instanced.push(object as THREE.InstancedMesh);
      }
    });
    expect(instanced.length).toBeGreaterThan(0);
    for (const mesh of instanced) {
      expect(String(mesh.userData.chunkId)).toMatch(/^-?\d+:-?\d+$/);
      expect(String(mesh.userData.sourceId)).toMatch(/^plant:/);
    }
    // 实例无丢失无重复。
    expect(instanced.reduce((sum, mesh) => sum + mesh.count, 0)).toBe(plantInstances);

    // 块级裁剪经 frameUpdate：远离超距离裁剪整块隐藏（只影响渲染），回近恢复。编辑器实例池开着随相机的保底
    // （相机到原点距离 ×1.3）：机位在原点这一侧 600 m 外时保底 780 m 盖不住这块花坛（离相机约 843 m）；
    // 机位凑到花坛旁时保底很小，花坛在缺省 400 m 的场地半径之内，照常可见。
    const bedX = 606;
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 10_000);
    camera.position.set(0, 0, 600);
    camera.lookAt(bedX, 0, 0);
    harness.reconciler.frameUpdate(camera);
    for (const mesh of instanced) expect(mesh.parent!.visible).toBe(false);
    camera.position.set(bedX, 0, 30);
    camera.lookAt(bedX, 0, 0);
    harness.reconciler.frameUpdate(camera);
    for (const mesh of instanced) expect(mesh.parent!.visible).toBe(true);

    // 独立资产（单实例、无散布标记）不进分块：InstancedMesh 直挂 owner Group。
    const asset: AssetInstance = {
      id: 'asset-1', kind: 'asset', assetId: 'asset_herb_miscanthus', name: '芒草',
      preset: 'default', seed: 98765, layerId: 'layer-assets',
      position: [2, 0, 2], rotationY: 0, scale: 1,
    };
    const project = projectWith(region);
    project.assets = [asset];
    harness.controller.reconcileProject(project);
    expect(harness.calls.length).toBe(2);
    settleSuccess(harness.calls[1]!, [{
      id: 'plant:asset_herb_miscanthus:default:98765',
      role: 'plant',
      assetId: 'asset_herb_miscanthus',
      preset: 'default',
      lods: artifacts.find((artifact) => artifact.role === 'plant')!.lods,
      instances: new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
    }], 4);
    await flush();
    const assetGroup = harness.reconciler.getOwnerGroup({ kind: 'asset', id: 'asset-1' });
    const assetMeshes = assetGroup!.children
      .filter((child) => (child as THREE.InstancedMesh).isInstancedMesh) as THREE.InstancedMesh[];
    expect(assetMeshes.length).toBe(1);
    expect(assetMeshes[0]!.userData.chunkId).toBeUndefined();
    expect(assetMeshes[0]!.count).toBe(1);
  });

  // 默认机位按场地算之后，500×500 的机位到场地中心约 613 m；Viewport 在挂载与场地尺寸变化时
  // 经 reconciler.setCullDistance 按场地联动实例池的裁剪半径（与快照 lodStrategy.cullDistance 同一函数）。
  // 编辑器实例池另开着随相机的保底（1.3 × 相机到原点距离）：613 m 处的中心花坛靠保底可见——把 500×500 改成
  // 120×90、机位不换时场地半径缩回 400 m，正是这个处境；远侧花坛（离相机约 836–946 m）在保底之外，要等场地半径放大。
  // 两个花坛的生成结果都出块、再按机位裁剪两遍：机器安静时 1.1 秒，别的会话在跑重活时会超过 Vitest 默认的 5 秒；只放时限，断言不变。
  it('裁剪距离按场地联动：500×500 默认机位下 613 m 处的中心花坛靠随相机的保底出块，远侧花坛要等 setCullDistance；块不重建', async () => {
    const centre = flowerbedRegion();
    // 远侧花坛靠场地远角（设计 x −240…−160、y 160…240）。
    const far = flowerbedRegion({
      id: 'region-far', name: '远侧花坛', seed: 777,
      outline: [{ x: -240, y: 160 }, { x: -160, y: 160 }, { x: -160, y: 240 }, { x: -240, y: 240 }],
    });
    const project = createDefaultProject('project-1');
    project.regions = [centre, far];
    const harness = createHarness();
    harness.controller.reconcileProject(project);
    expect(harness.calls.length).toBe(2);
    for (const call of harness.calls) {
      settleSuccess(call, generateFlowerbed(call.request.owner.id === 'region-far' ? far : centre), 5);
    }
    await flush();
    const chunkGroupsOf = (id: string) => harness.reconciler.getOwnerGroup({ kind: 'region', id })!
      .children.filter((child) => child.name.startsWith('chunk:'));
    const centreChunks = chunkGroupsOf('region-1');
    const farChunks = chunkGroupsOf('region-far');
    expect(centreChunks.length).toBeGreaterThan(0);
    expect(farChunks.length).toBeGreaterThan(0);
    const chunkIds = [...centreChunks, ...farChunks].map((chunk) => chunk.uuid);

    const pose = computeSiteCameraPose({ width: 500, depth: 500 });
    // 机位到目标（场地中心上方）约 606 m，到原点约 613 m。
    expect(Math.hypot(pose.position[0] - pose.target[0], pose.position[1] - pose.target[1], pose.position[2] - pose.target[2]))
      .toBeCloseTo(606, 0);
    expect(Math.hypot(...pose.position)).toBeCloseTo(613.4, 0);
    const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 10_000);
    camera.position.fromArray(pose.position);
    camera.lookAt(0, 0, 0);
    // 池的半径还是缺省 400 m（Viewport 挂载时才按场地设成 1886）。保底 1.3×613≈797 m：中心花坛可见；
    // 远侧花坛离相机约 836–946 m，在保底之外，照裁。
    harness.reconciler.frameUpdate(camera);
    expect(centreChunks.every((chunk) => chunk.visible)).toBe(true);
    expect(farChunks.every((chunk) => chunk.visible)).toBe(false);

    harness.reconciler.setCullDistance(siteCullDistance({ width: 500, depth: 500 }));
    harness.reconciler.frameUpdate(camera);
    expect(centreChunks.every((chunk) => chunk.visible)).toBe(true);
    expect(farChunks.every((chunk) => chunk.visible)).toBe(true);
    // 只改阈值：块组是同一批对象，没有被重建。
    expect([...chunkGroupsOf('region-1'), ...chunkGroupsOf('region-far')].map((chunk) => chunk.uuid))
      .toEqual(chunkIds);
  }, 30_000);
});
