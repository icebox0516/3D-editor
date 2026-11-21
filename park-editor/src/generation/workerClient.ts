import type {
  GeneratedArtifact,
  GenerateFailure,
  GenerateRequest,
  GenerateSuccess,
  GeometryData,
} from '../domain/generation';
import { TaskLedger } from './taskLedger';

export function collectTransferables(artifacts: GeneratedArtifact[]): ArrayBuffer[] {
  const buffers = new Set<ArrayBuffer>();
  for (const artifact of artifacts) {
    // 几何两形态互斥（Task 3 LOD 契约）：单 geometry 或 lods 档位表（逐档全收）。
    const geometries: readonly GeometryData[] = artifact.geometry !== undefined
      ? [artifact.geometry]
      : Object.values(artifact.lods ?? {}).filter((geometry): geometry is GeometryData => geometry !== undefined);
    for (const geometry of geometries) {
      for (const { array } of Object.values(geometry.attributes)) buffers.add(array.buffer as ArrayBuffer);
      if (geometry.index) buffers.add(geometry.index.buffer as ArrayBuffer);
    }
    if (artifact.instances) buffers.add(artifact.instances.buffer as ArrayBuffer);
  }
  return [...buffers];
}

interface PendingTask {
  resolve: (message: GenerateSuccess | GenerateFailure) => void;
  reject: (reason: unknown) => void;
}

export class WorkerClient {
  readonly ledger = new TaskLedger();
  private pending = new Map<string, PendingTask>();
  private worker: Worker;

  constructor(worker: Worker = new Worker(
    new URL('./generation.worker.ts', import.meta.url),
    { type: 'module' },
  )) {
    this.worker = worker;
    worker.onmessage = (event: MessageEvent<GenerateSuccess | GenerateFailure>) => {
      const entry = this.pending.get(event.data.taskId);
      if (!entry) return;
      this.pending.delete(event.data.taskId);
      entry.resolve(event.data);
    };
  }

  generate(request: GenerateRequest): Promise<GenerateSuccess | GenerateFailure> {
    this.ledger.begin(request.owner, request.taskId, request.sourceRevision);
    return new Promise((resolve, reject) => {
      this.pending.set(request.taskId, { resolve, reject });
      try {
        this.worker.postMessage(request);
      } catch (cause) {
        this.pending.delete(request.taskId);
        reject(cause);
      }
    });
  }

  dispose(): void {
    this.worker.terminate();
    for (const entry of this.pending.values()) entry.reject(new Error('WorkerClient disposed'));
    this.pending.clear();
  }
}

let sharedClient: WorkerClient | null = null;

/**
 * 进程级共享 WorkerClient：React StrictMode/重挂载下复用同一 Worker，
 * 避免「terminate 后立即重建同 URL worker」在部分环境下脚本加载挂起；
 * ledger 随单例共享，重挂载后的新任务自然作废旧任务。
 */
export function getWorkerClient(): WorkerClient {
  if (!sharedClient) sharedClient = new WorkerClient();
  return sharedClient;
}
