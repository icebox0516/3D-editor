import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { GenerateRequest, GenerateSuccess, GeneratedArtifact } from '../../src/domain/generation';
import { collectTransferables, WorkerClient } from '../../src/generation/workerClient';

const request: GenerateRequest = {
  taskId: 'task-1',
  owner: { kind: 'asset', id: 'a1' },
  sourceRevision: 4,
  operation: 'asset',
  asset: {
    id: 'a1', kind: 'asset', assetId: 'asset_tree_camphor', name: '香樟', preset: 'default', seed: 1,
    layerId: 'layer-assets', position: [0, 0, 0], rotationY: 0, scale: 1,
  },
};
function successFor(source: GenerateRequest): GenerateSuccess {
  return {
    type: 'result', taskId: source.taskId, owner: source.owner, sourceRevision: source.sourceRevision,
    artifacts: [], elapsedMs: 2,
  };
}

class FakeWorker {
  static instances: FakeWorker[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  messages: unknown[] = [];
  terminated = false;
  url: URL;
  options?: WorkerOptions;

  constructor(url: URL, options?: WorkerOptions) {
    this.url = url;
    this.options = options;
    FakeWorker.instances.push(this);
  }
  postMessage(message: unknown): void { this.messages.push(message); }
  terminate(): void { this.terminated = true; }
  emit(message: GenerateSuccess): void { this.onmessage?.({ data: message } as MessageEvent); }
}

describe('WorkerClient', () => {
  beforeEach(() => {
    FakeWorker.instances = [];
    vi.stubGlobal('Worker', FakeWorker);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('登记最新任务并按 taskId resolve，不自动写缓存', async () => {
    const client = new WorkerClient();
    const worker = FakeWorker.instances[0]!;
    expect(worker.url.href).toContain('generation.worker');
    expect(worker.options).toEqual({ type: 'module' });

    const pending = client.generate(request);
    expect(client.ledger.isLatest(request)).toBe(true);
    expect(worker.messages).toEqual([request]);
    const success = successFor(request);
    worker.emit(success);
    await expect(pending).resolves.toBe(success);
    client.dispose();
  });

  it('dispose terminate Worker 并拒绝未完成任务', async () => {
    const client = new WorkerClient();
    const worker = FakeWorker.instances[0]!;
    const pending = client.generate(request);
    const rejection = expect(pending).rejects.toThrow('WorkerClient disposed');
    client.dispose();
    await rejection;
    expect(worker.terminated).toBe(true);
  });

  it('收集并去重全部几何和实例 transferable buffer', () => {
    const shared = new ArrayBuffer(16);
    const index = new Uint32Array([0, 1, 2]);
    const instances = new Float32Array([1, 2, 3, 4]);
    const artifact: GeneratedArtifact = {
      id: 'plant-1', role: 'plant', instances,
      geometry: {
        attributes: {
          position: { array: new Float32Array(shared), itemSize: 3 },
          normal: { array: new Float32Array(shared), itemSize: 3 },
        },
        index: index,
        groups: [], bounds: { min: [0, 0, 0], max: [1, 1, 1] },
      },
    };
    expect(collectTransferables([artifact])).toEqual([shared, index.buffer, instances.buffer]);
  });

  it('Worker 为 asset 操作构建几何（单位实例矩阵）并对未知资产返回明确失败', async () => {
    const scope: {
      onmessage: ((event: MessageEvent<GenerateRequest>) => void) | null;
      postMessage: ReturnType<typeof vi.fn>;
    } = { onmessage: null, postMessage: vi.fn() };
    vi.stubGlobal('self', scope);
    await import('../../src/generation/generation.worker');
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(success.taskId).toBe(request.taskId);
    expect(success.owner).toEqual(request.owner);
    // Task 7：asset 操作已接入——单个植物 artifact + 16 元素单位实例矩阵。
    expect(success.artifacts).toHaveLength(1);
    const artifact = success.artifacts[0]!;
    expect(artifact.id).toBe(`plant:asset_tree_camphor:default:high:${request.asset.seed}`);
    expect(Array.from(artifact.instances!)).toEqual([
      1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
    ]);

    scope.postMessage.mockClear();
    const unknownAsset: GenerateRequest = {
      ...request,
      asset: { ...request.asset, assetId: 'asset_unknown' },
    };
    scope.onmessage?.({ data: unknownAsset } as MessageEvent<GenerateRequest>);
    expect(scope.postMessage).toHaveBeenCalledWith({
      type: 'error', taskId: unknownAsset.taskId, owner: unknownAsset.owner,
      sourceRevision: unknownAsset.sourceRevision,
      message: '未知资产：asset_unknown',
    });
  });
});
