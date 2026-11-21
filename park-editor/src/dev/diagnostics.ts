import type * as THREE from 'three';
import type { GenerateFailure, GenerateRequest } from '../domain/generation';
import type { ArtifactCache } from '../generation/artifactCache';
import type { GenerationController, GenerationLogEntry, GenerationTransport } from '../generation/generationController';
import type { SceneReconciler } from '../runtime/sceneReconciler';
import type { WorkerClient } from '../generation/workerClient';

/**
 * DEV-only 生成诊断（计划 Task 5 Step 4）：
 * - `failNextGeneration()`：让下一次生成在 ledger 已 begin 后异步返回同
 *   owner/taskId/sourceRevision 的 `GenerateFailure('开发故障注入')`，随后自动恢复；
 * - `generationLog()`：每轮实测 elapsedMs（Worker）与 feedbackMs（提交→画面应用）；
 * - `ownerSnapshot()`/`cacheKeys()`：失败保留断言用的场景/缓存指纹。
 *
 * 本模块只由 `Viewport` 在 `import.meta.env.DEV` 下动态安装，生产构建不引用。
 */

export interface SceneSnapshot {
  groupUuid: string;
  children: Array<{
    uuid: string;
    type: string;
    geometryUuid: string;
    /** 几何包围盒（Task 4）：确定性生成下同源逐位一致——内容比较不依赖重建即变的 uuid。 */
    bounds: [number, number, number, number, number, number] | null;
    instanceMatrix: number[];
    supportSurface: boolean;
  }>;
}

interface ParkDevDiagnostics {
  failNextGeneration(): void;
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
  /** renderer.info.memory 快照（Task 13 资源释放测量）。 */
  rendererInfo(): { geometries: number; textures: number };
  /** 当前在途（pending）生成任务数（Task 13 诊断）。 */
  pendingTaskCount(): number;
}

declare global {
  interface Window {
    __parkDev?: ParkDevDiagnostics;
  }
}

export interface FailureInjection {
  transport: GenerationTransport;
  armFailure(): void;
}

/** 包装 WorkerClient：armed 时下一次请求走 ledger.begin 后异步注入失败。 */
export function wrapFailureInjection(client: WorkerClient): FailureInjection {
  let armed = false;
  const transport: GenerationTransport = (request: GenerateRequest) => {
    if (!armed) return client.generate(request);
    armed = false;
    client.ledger.begin(request.owner, request.taskId, request.sourceRevision);
    const failure: GenerateFailure = {
      type: 'error',
      taskId: request.taskId,
      owner: request.owner,
      sourceRevision: request.sourceRevision,
      message: '开发故障注入',
    };
    return new Promise((resolve) => {
      setTimeout(() => resolve(failure), 0);
    });
  };
  return { transport, armFailure: () => { armed = true; } };
}

function snapshotGroup(group: THREE.Group | undefined): SceneSnapshot | null {
  if (!group) return null;
  // Task 3 分块接线：散布植物嵌在 chunk 组内——指纹按可渲染叶对象（Mesh/
  // InstancedMesh）收集，容器组本身不进指纹（顺序＝深度优先，确定性）。
  const leaves: THREE.Object3D[] = [];
  group.traverse((object) => {
    if ((object as THREE.Mesh).isMesh) leaves.push(object);
  });
  return {
    groupUuid: group.uuid,
    children: leaves.map((child) => {
      const mesh = child as THREE.Mesh;
      const instanced = mesh as THREE.InstancedMesh;
      const box = mesh.geometry?.boundingBox;
      return {
        uuid: child.uuid,
        type: child.type,
        geometryUuid: mesh.geometry?.uuid ?? '',
        bounds: box
          ? [box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z]
          : null,
        instanceMatrix: instanced.isInstancedMesh
          ? Array.from(instanced.instanceMatrix.array as ArrayLike<number>)
          : [],
        supportSurface: child.userData.supportSurface === true,
      };
    }),
  };
}

export interface GenerationDiagnosticsOptions {
  controller: GenerationController;
  cache: ArtifactCache;
  reconciler: SceneReconciler;
  armFailure(): void;
  /** renderer.info.memory 快照来源（viewportRuntime 的 renderer）。 */
  rendererInfo(): { geometries: number; textures: number };
  /** 当前在途生成任务数（store generation 瞬态统计）。 */
  pendingTaskCount(): number;
}

/** 安装 `window.__parkDev`（仅 DEV；重复安装覆盖旧实例）。 */
export function installGenerationDiagnostics(options: GenerationDiagnosticsOptions): void {
  window.__parkDev = {
    failNextGeneration: () => options.armFailure(),
    generationLog: () => options.controller.generationLog(),
    ownerSnapshot: (ownerKey) => {
      const separator = ownerKey.indexOf(':');
      const kind = ownerKey.slice(0, separator);
      const id = ownerKey.slice(separator + 1);
      if (kind !== 'region' && kind !== 'path-network' && kind !== 'asset') return null;
      return snapshotGroup(options.reconciler.getOwnerGroup({ kind, id }));
    },
    cacheKeys: () => options.cache.entries()
      .map((entry) => `${entry.owner.kind}:${entry.owner.id}`)
      .sort(),
    rendererInfo: () => options.rendererInfo(),
    pendingTaskCount: () => options.pendingTaskCount(),
  };
}
