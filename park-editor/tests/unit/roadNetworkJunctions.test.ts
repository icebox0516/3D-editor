import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import * as ClipperLib from 'clipper-lib';
import type { ParkPath, ParkProject, Vec2 } from '../../src/domain/project';
import { createDefaultProject } from '../../src/domain/project';
import {
  ROAD_SNAP_DISTANCE,
  attributeRoadSurfaces,
  buildRoadNetwork,
  detectRoadJunctions,
  generateRoadNetwork,
  partitionRoadNetworks,
  roadNetworkOwnerId,
  roadNetworkIdOfPath,
} from '../../src/generation/roadNetwork';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import type {
  GenerateFailure,
  GenerateRequest,
  GenerateSuccess,
} from '../../src/domain/generation';
import type { GenerationState } from '../../src/state/editorStore';

/**
 * 计划 Task 9（2026-11-20 两轮裁定逐字生效）：
 * - junction kind 扩 'cross' | 'tee' | 'corner' | 'end'，检测容差参数化（吸附距离）；
 * - 道路按连通关系划分为独立连通网络：OwnerRef 沿 kind:'path-network'、分量 ID 由
 *   成员道路 ID 排序确定性推导（保存/重开/重生成恒等，N018）；
 * - 修改/删除/连接关系变化只重算受影响网络（隔离断言三条）；
 * - 旧分量 Owner 清理：缓存与场景几何清除、在途任务即时失效防迟到结果写回
 *   已消亡 Owner（N022「过期丢弃」）；
 * - 各 kind 路缘与人行道重算不叠面。
 */

function roadFixture(id: string, points: Vec2[], overrides: Partial<ParkPath> = {}): ParkPath {
  return {
    id, kind: 'path', points, category: 'road', preset: 'permeable-paver',
    params: { width: 2 }, seed: 1, layerId: 'layer-paths', ...overrides,
  };
}

const SCALE_SQUARED = 1_000_000; // CLIPPER_SCALE=1000 的平方（整数轮廓 → m²）。

describe('junction kind 检测（Task 9）', () => {
  it('T 字：端点恰好落于另一路径段内 → 唯一 junction 归类 tee（近距不误判多 kind）', () => {
    const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const stem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: 0 }]);
    const junctions = detectRoadJunctions([trunk, stem]);
    expect(junctions).toEqual([{ x: 0, y: 0, kind: 'tee', pathIds: ['p1', 'p2'] }]);
  });

  it('T 字容差：端点距段内 0.3m（< 吸附距离 0.5）→ 仍归类 tee，交点取垂足', () => {
    const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const stem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
    const junctions = detectRoadJunctions([trunk, stem]);
    expect(junctions).toEqual([{ x: 0, y: 0, kind: 'tee', pathIds: ['p1', 'p2'] }]);
  });

  it('超出吸附距离（0.7m）→ 两路无 junction', () => {
    const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const stem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.7 }]);
    expect(detectRoadJunctions([trunk, stem])).toEqual([]);
  });

  it('检测容差参数化：同一 0.3m 间距在 snap=0.25 下不再成 junction', () => {
    const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const stem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
    expect(detectRoadJunctions([trunk, stem], 0.25)).toEqual([]);
    expect(detectRoadJunctions([trunk, stem], 0.5)).toHaveLength(1);
  });

  it('拐角：端点接端点成折角 → corner（精确共享端点与 0.28m 容差两态）', () => {
    const a = roadFixture('p1', [{ x: 0, y: 0 }, { x: 10, y: 0 }]);
    const b = roadFixture('p2', [{ x: 0, y: 0 }, { x: 0, y: 10 }]);
    expect(detectRoadJunctions([a, b])).toEqual([{ x: 0, y: 0, kind: 'corner', pathIds: ['p1', 'p2'] }]);

    const near = roadFixture('p3', [{ x: 0.2, y: 0.2 }, { x: 0.2, y: 10 }]);
    const kinds = detectRoadJunctions([a, near]).map((junction) => junction.kind);
    expect(kinds).toEqual(['corner']);
  });

  it('端点对接：共线顺接（方向连续）→ end；折角端点接端点 → corner', () => {
    const left = roadFixture('p1', [{ x: -10, y: 0 }, { x: 0, y: 0 }]);
    const right = roadFixture('p2', [{ x: 0, y: 0 }, { x: 10, y: 0 }]);
    expect(detectRoadJunctions([left, right])).toEqual([{ x: 0, y: 0, kind: 'end', pathIds: ['p1', 'p2'] }]);

    // 容差内平移顺接（0.3m 错位）仍是 end，交点取两端点中点。
    const shifted = roadFixture('p3', [{ x: 0.3, y: 0 }, { x: 10, y: 0 }]);
    const junctions = detectRoadJunctions([left, shifted]);
    expect(junctions).toEqual([{ x: 0.15, y: 0, kind: 'end', pathIds: ['p1', 'p3'] }]);
  });

  it('十字：内部穿越仍归类 cross（阶段 1 行为保持）', () => {
    const horizontal = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const vertical = roadFixture('p2', [{ x: 0, y: -10 }, { x: 0, y: 10 }]);
    expect(detectRoadJunctions([horizontal, vertical]))
      .toEqual([{ x: 0, y: 0, kind: 'cross', pathIds: ['p1', 'p2'] }]);
  });

  it('穿越点落在端点容差内（0.3m）按端点语义归 tee', () => {
    const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
    const stub = roadFixture('p2', [{ x: 0, y: 0.3 }, { x: 0, y: 10 }]);
    const junctions = detectRoadJunctions([trunk, stub]);
    expect(junctions).toHaveLength(1);
    expect(junctions[0]!.kind).toBe('tee');
  });

  it('buildRoadNetwork 集成：四 kind 经全量入口透出', () => {
    expect(buildRoadNetwork([
      roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]),
      roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.2 }]),
    ]).junctions[0]!.kind).toBe('tee');
    expect(buildRoadNetwork([
      roadFixture('p1', [{ x: 0, y: 0 }, { x: 10, y: 0 }]),
      roadFixture('p2', [{ x: 0, y: 0 }, { x: 0, y: 10 }]),
    ]).junctions[0]!.kind).toBe('corner');
    expect(buildRoadNetwork([
      roadFixture('p1', [{ x: -10, y: 0 }, { x: 0, y: 0 }]),
      roadFixture('p2', [{ x: 0, y: 0 }, { x: 10, y: 0 }]),
    ]).junctions[0]!.kind).toBe('end');
    expect(buildRoadNetwork([
      roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]),
      roadFixture('p2', [{ x: 0, y: -10 }, { x: 0, y: 10 }]),
    ]).junctions[0]!.kind).toBe('cross');
  });
});

describe('连通分量划分与分量 ID（Task 9）', () => {
  const trunk = roadFixture('path-a1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
  const stem = roadFixture('path-a2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
  const isolated = roadFixture('path-b1', [{ x: -10, y: 30 }, { x: 10, y: 30 }]);

  it('相交道路归同一分量、不相交道路各自独立', () => {
    const components = partitionRoadNetworks([trunk, stem, isolated]);
    expect(components.map((component) => component.map((path) => path.id)))
      .toEqual([['path-a1', 'path-a2'], ['path-b1']]);
  });

  it('分量 ID 由成员道路 ID 排序确定性推导，与输入顺序无关（N018 恒等）', () => {
    expect(roadNetworkOwnerId(['path-b2', 'path-a1', 'path-b1', 'path-a2']))
      .toBe(roadNetworkOwnerId(['path-a1', 'path-a2', 'path-b1', 'path-b2']));
    expect(roadNetworkOwnerId(['path-a1', 'path-a2'])).toBe('road:path-a1+path-a2');
    const forward = partitionRoadNetworks([trunk, stem]).map((c) => roadNetworkOwnerId(c.map((p) => p.id)));
    const backward = partitionRoadNetworks([stem, trunk]).map((c) => roadNetworkOwnerId(c.map((p) => p.id)));
    expect(forward).toEqual(backward);
  });

  it('分量子内成员保持项目序（创建序＝路口归属全序依据）', () => {
    const components = partitionRoadNetworks([stem, trunk]);
    expect(components[0]!.map((path) => path.id)).toEqual(['path-a2', 'path-a1']);
  });

  it('容差参数化连通判定：snap=0.25 时 0.3m 间距不再连通', () => {
    expect(partitionRoadNetworks([trunk, stem], 0.25)).toHaveLength(2);
    expect(partitionRoadNetworks([trunk, stem], ROAD_SNAP_DISTANCE)).toHaveLength(1);
  });

  it('非 road 类别路径不参与划分', () => {
    const wall = roadFixture('w1', [{ x: 0, y: -10 }, { x: 0, y: 10 }], { category: 'wall', preset: 'solid-wall' });
    expect(partitionRoadNetworks([trunk, wall])).toHaveLength(1);
  });

  it('roadNetworkIdOfPath 定位某条道路所属分量 ID', () => {
    expect(roadNetworkIdOfPath([trunk, stem, isolated], 'path-a2')).toBe('road:path-a1+path-a2');
    expect(roadNetworkIdOfPath([trunk, stem, isolated], 'path-b1')).toBe('road:path-b1');
    expect(roadNetworkIdOfPath([trunk], 'missing')).toBeNull();
  });
});

/** 控制器编排测试用可控 transport 与状态记录（真件 ledger/cache/reconciler）。 */
function createControllerHarness() {
  const calls: Array<{
    request: GenerateRequest;
    settle: (message: GenerateSuccess | GenerateFailure) => void;
  }> = [];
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
  return { controller, calls, states, cache, reconciler };
}

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

function projectWithPaths(paths: ParkPath[]): ParkProject {
  const project = createDefaultProject('task-9-junctions');
  project.paths = paths;
  return project;
}

function settleSuccess(
  call: { request: GenerateRequest; settle: (message: GenerateSuccess | GenerateFailure) => void },
  artifacts: GenerateSuccess['artifacts'],
): void {
  call.settle({
    type: 'result', taskId: call.request.taskId, owner: call.request.owner,
    sourceRevision: call.request.sourceRevision, artifacts, elapsedMs: 5,
  });
}

describe('generationController 连通分量 owner 派发与隔离（Task 9）', () => {
  const trunkA = roadFixture('path-a1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
  const stemA = roadFixture('path-a2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
  const trunkB = roadFixture('path-b1', [{ x: -10, y: 30 }, { x: 10, y: 30 }]);
  const stemB = roadFixture('path-b2', [{ x: 0, y: 38 }, { x: 0, y: 30.3 }]);
  const networkAKey = 'path-network:road:path-a1+path-a2';
  const networkBKey = 'path-network:road:path-b1+path-b2';

  function twoNetworkProject(): ParkProject {
    return projectWithPaths([trunkA, stemA, trunkB, stemB]);
  }

  it('两个独立网络各自派发：请求只携带本分量成员，owner id＝分量确定性 ID', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    expect(harness.calls).toHaveLength(2);
    const owners = harness.calls.map((call) => `${call.request.owner.kind}:${call.request.owner.id}`);
    expect(owners).toEqual([networkAKey, networkBKey]);
    for (const call of harness.calls) {
      if (call.request.operation === 'road-network') {
        expect(call.request.paths.map((path) => path.id).sort())
          .toEqual(call.request.owner.id.replace('road:', '').split('+'));
      } else {
        throw new Error(`预期 road-network 操作，得到 ${call.request.operation}`);
      }
    }
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();
    expect(harness.states.get(networkAKey)?.status).toBe('ready');
    expect(harness.states.get(networkBKey)?.status).toBe('ready');
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`).sort())
      .toEqual([networkAKey, networkBKey]);
  });

  it('隔离①：修改某网络内道路只重算该网络，其它网络 artifact 零重生成', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();
    const groupB = harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-b1+path-b2' });
    const groupBChildren = groupB ? groupB.children.map((child) => child.uuid) : [];
    expect(groupBChildren.length).toBeGreaterThan(0);
    const cacheB = harness.cache.get({ kind: 'path-network', id: 'road:path-b1+path-b2' });

    // 拖动网络 A 内道路端点（-10 → -12，tee 连接保持）：只有网络 A 重算。
    harness.controller.reconcileProject(projectWithPaths([
      { ...trunkA, points: [{ x: -12, y: 0 }, { x: 10, y: 0 }] },
      stemA, trunkB, stemB,
    ]));
    expect(harness.calls).toHaveLength(3);
    expect(`${harness.calls[2]!.request.owner.kind}:${harness.calls[2]!.request.owner.id}`).toBe(networkAKey);
    settleSuccess(harness.calls[2]!, []);
    await flush();

    // 网络 B 零重生成：无新请求、缓存条目对象未变、场景 Group 子对象未重建。
    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-b1+path-b2' })).toBe(cacheB);
    const groupBAfter = harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-b1+path-b2' });
    expect(groupBAfter!.children.map((child) => child.uuid)).toEqual(groupBChildren);
    expect(harness.states.get(networkBKey)?.status).toBe('ready');
  });

  it('隔离②：两个互不连通网络互不影响（编辑 B 不触发 A）', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();
    const cacheA = harness.cache.get({ kind: 'path-network', id: 'road:path-a1+path-a2' });

    harness.controller.reconcileProject(projectWithPaths([
      trunkA, stemA, { ...trunkB, params: { width: 3 } }, stemB,
    ]));
    expect(harness.calls).toHaveLength(3);
    expect(`${harness.calls[2]!.request.owner.kind}:${harness.calls[2]!.request.owner.id}`).toBe(networkBKey);
    settleSuccess(harness.calls[2]!, []);
    await flush();
    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBe(cacheA);
  });

  it('隔离③a：新增道路连通两网络 → 合并为新分量 ID，旧分量缓存与场景几何清除', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeDefined();

    // 桥接道路：端点 (0,0) 落于 A 干线段内、端点 (0,30) 落于 B 干线段内（tee×2）。
    const bridge = roadFixture('path-m', [{ x: 0, y: 0 }, { x: 0, y: 30 }]);
    harness.controller.reconcileProject(projectWithPaths([trunkA, stemA, trunkB, stemB, bridge]));
    const mergedKey = 'path-network:road:path-a1+path-a2+path-b1+path-b2+path-m';
    expect(harness.calls).toHaveLength(3);
    expect(`${harness.calls[2]!.request.owner.kind}:${harness.calls[2]!.request.owner.id}`).toBe(mergedKey);
    settleSuccess(harness.calls[2]!, generateRoadNetwork([trunkA, stemA, trunkB, stemB, bridge]));
    await flush();

    // 旧分量 Owner 清理：缓存、场景几何、状态全部清除。
    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-b1+path-b2' })).toBeUndefined();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-b1+path-b2' })).toBeUndefined();
    expect(harness.states.get(networkAKey)).toBeNull();
    expect(harness.states.get(networkBKey)).toBeNull();
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`))
      .toEqual([mergedKey]);
    expect(harness.states.get(mergedKey)?.status).toBe('ready');
  });

  it('隔离③b：删除成员道路 → 分量分离、分量 ID 更新、旧 Owner 缓存与场景清除', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();

    harness.controller.reconcileProject(projectWithPaths([trunkA, trunkB, stemB]));
    expect(harness.calls).toHaveLength(3);
    expect(`${harness.calls[2]!.request.owner.kind}:${harness.calls[2]!.request.owner.id}`)
      .toBe('path-network:road:path-a1');
    settleSuccess(harness.calls[2]!, generateRoadNetwork([trunkA]));
    await flush();

    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.states.get(networkAKey)).toBeNull();
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`).sort())
      .toEqual(['path-network:road:path-a1', networkBKey]);
  });

  it('旧 Owner 在途任务即时失效：迟到结果不写回已消亡 Owner（N022 过期丢弃）', async () => {
    const harness = createControllerHarness();
    harness.controller.reconcileProject(twoNetworkProject());
    // 网络 A 任务留在途（未 settle），网络 B 正常完成。
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();

    // 分离网络 A：旧 Owner 在途任务被即时作废，新分量派发新任务。
    harness.controller.reconcileProject(projectWithPaths([trunkA, trunkB, stemB]));
    expect(harness.calls).toHaveLength(3);
    const lateCall = harness.calls[0]!;
    expect(`${lateCall.request.owner.kind}:${lateCall.request.owner.id}`).toBe(networkAKey);
    settleSuccess(harness.calls[2]!, generateRoadNetwork([trunkA]));
    await flush();

    // 迟到结果返回：记录 ignored，不写缓存、不上屏。
    settleSuccess(lateCall, generateRoadNetwork([trunkA, stemA]));
    await flush();
    const lateLog = harness.controller.generationLog()
      .filter((entry) => entry.taskId === lateCall.request.taskId);
    expect(lateLog.map((entry) => entry.status)).toEqual(['ignored']);
    expect(harness.cache.get({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.reconciler.getOwnerGroup({ kind: 'path-network', id: 'road:path-a1+path-a2' })).toBeUndefined();
    expect(harness.states.get(networkAKey)).toBeNull();
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`).sort())
      .toEqual(['path-network:road:path-a1', networkBKey]);
  });

  it('重开/重生成恒等：rebuildAll 后 owner 集合与分量 ID 不变（N018）', async () => {
    const harness = createControllerHarness();
    const project = twoNetworkProject();
    harness.controller.reconcileProject(project);
    settleSuccess(harness.calls[0]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[1]!, generateRoadNetwork([trunkB, stemB]));
    await flush();

    harness.controller.rebuildAll(project);
    expect(harness.calls).toHaveLength(4);
    expect(harness.calls.slice(2).map((call) => `${call.request.owner.kind}:${call.request.owner.id}`))
      .toEqual([networkAKey, networkBKey]);
    settleSuccess(harness.calls[2]!, generateRoadNetwork([trunkA, stemA]));
    settleSuccess(harness.calls[3]!, generateRoadNetwork([trunkB, stemB]));
    await flush();
    expect(harness.cache.entries().map((entry) => `${entry.owner.kind}:${entry.owner.id}`).sort())
      .toEqual([networkAKey, networkBKey]);
  });
});

describe('各 kind 路缘与人行道重算不叠面（Task 9，阶段 1 遗留①）', () => {
  const trunk = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }]);
  const stem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
  const cornerA = roadFixture('p1', [{ x: 0, y: 0 }, { x: 10, y: 0 }]);
  const cornerB = roadFixture('p2', [{ x: 0, y: 0 }, { x: 0, y: 10 }]);
  const endLeft = roadFixture('p1', [{ x: -10, y: 0 }, { x: 0, y: 0 }]);
  const endRight = roadFixture('p2', [{ x: 0, y: 0 }, { x: 10, y: 0 }]);

  /** 并集面积（整数坐标轮廓，NonZero）：外轮廓 − 直接孔洞；入参＝任意多组轮廓。 */
  function unionAreaOf(...pathSets: ClipperLib.Paths[]): number {
    const clipper = new ClipperLib.Clipper();
    for (const paths of pathSets) clipper.AddPaths(paths, ClipperLib.PolyType.ptSubject, true);
    const tree = new ClipperLib.PolyTree();
    const ok = clipper.Execute(ClipperLib.ClipType.ctUnion, tree,
      ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
    if (!ok) throw new Error('测试并集失败');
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

  it.each([
    // tee（容差 0.3 落点）：干线 40 + 支线 2×7.7 − 重叠 2×0.7 = 54。
    { label: 'tee', paths: [trunk, stem], expected: 54 },
    { label: 'corner', paths: [cornerA, cornerB], expected: 39 }, // 20 + 20 − 1×1
    { label: 'end', paths: [endLeft, endRight], expected: 40 }, // 20 + 20 平头顺接（贴合面不重叠）
  ])('$label：单一连续路面并集（面积解析值）且 paving 恰一层无叠面', ({ paths, expected }) => {
    const result = buildRoadNetwork(paths);
    expect(Math.abs(result.area)).toBeCloseTo(expected, 6);
    const attribution = attributeRoadSurfaces(paths);
    expect(attribution.layers).toHaveLength(1);
    const layerSum = attribution.layers.reduce((sum, layer) => sum + layer.area, 0);
    expect(layerSum).toBeCloseTo(attribution.unionArea, 6);
    const artifacts = generateRoadNetwork(paths);
    expect(artifacts.map((artifact) => artifact.role).sort()).toEqual(['curb', 'paving']);
  });

  it('车行×步行 tee：人行道带存在且与全部路面层互不叠面', () => {
    const vehicle = roadFixture('p1', [{ x: -10, y: 0 }, { x: 10, y: 0 }], {
      preset: 'asphalt-vehicle', params: { width: 6 },
    });
    const pedestrianStem = roadFixture('p2', [{ x: 0, y: -8 }, { x: 0, y: -0.3 }]);
    const attribution = attributeRoadSurfaces([vehicle, pedestrianStem]);
    expect(attribution.sidewalk).not.toBeNull();
    expect(attribution.layers.map((layer) => layer.surfacePreset).sort())
      .toEqual(['asphalt-vehicle', 'permeable-paver']);
    const layerPaths = attribution.layers.flatMap((layer) => layer.paths);
    const totalSeparate = attribution.layers.reduce((sum, layer) => sum + layer.area, 0)
      + attribution.sidewalk!.area;
    expect(unionAreaOf(layerPaths, attribution.sidewalk!.paths)).toBeCloseTo(totalSeparate, 6);
  });
});
