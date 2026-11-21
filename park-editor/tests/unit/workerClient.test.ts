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

/**
 * generation.worker 模块在首次 import 时捕获 self 并挂 onmessage——模块缓存后
 * 后续 stub 不再生效，故全部 Worker 直调测试共享同一 scope 对象、惰性加载一次。
 */
const workerScope: {
  onmessage: ((event: MessageEvent<GenerateRequest>) => void) | null;
  postMessage: ReturnType<typeof vi.fn>;
} = { onmessage: null, postMessage: vi.fn() };

async function loadWorkerOnce(): Promise<typeof workerScope> {
  if (workerScope.onmessage === null) {
    vi.stubGlobal('self', workerScope);
    await import('../../src/generation/generation.worker');
  }
  workerScope.postMessage.mockClear();
  return workerScope;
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

  it('收集并去重全部几何和实例 transferable buffer（单几何与 lods 各档）', () => {
    const shared = new ArrayBuffer(16);
    const index = new Uint32Array([0, 1, 2]);
    const instances = new Float32Array([1, 2, 3, 4]);
    const single: GeneratedArtifact = {
      id: 'soil-1', role: 'soil',
      geometry: {
        attributes: {
          position: { array: new Float32Array(shared), itemSize: 3 },
          normal: { array: new Float32Array(shared), itemSize: 3 },
        },
        index: index,
        groups: [], bounds: { min: [0, 0, 0], max: [1, 1, 1] },
      },
    };
    const highBuffer = new Float32Array([1, 2, 3]).buffer;
    const lowIndex = new Uint32Array([0, 1]);
    const leveled: GeneratedArtifact = {
      id: 'plant-1', role: 'plant', instances,
      lods: {
        high: {
          attributes: { position: { array: new Float32Array(highBuffer), itemSize: 3 } },
          index: lowIndex,
          groups: [], bounds: { min: [0, 0, 0], max: [1, 1, 1] },
        },
        low: {
          attributes: { position: { array: new Float32Array(highBuffer), itemSize: 3 } },
          groups: [], bounds: { min: [0, 0, 0], max: [1, 1, 1] },
        },
      },
    };
    expect(collectTransferables([single, leveled])).toEqual(
      [shared, index.buffer, highBuffer, lowIndex.buffer, instances.buffer],
    );
  });

  it('Worker 为 asset 操作按缺省 levels 返回多档 lods 单 artifact，并对未知资产返回明确失败', async () => {
    const scope = await loadWorkerOnce();
    scope.onmessage?.({ data: request } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(success.taskId).toBe(request.taskId);
    expect(success.owner).toEqual(request.owner);
    // 多档 LOD＝单 Artifact：档位几何表 lods 寻址，无单一 geometry / level 标量。
    expect(success.artifacts).toHaveLength(1);
    const artifact = success.artifacts[0]!;
    expect(artifact.id).toBe(`plant:asset_tree_camphor:default:${request.asset.seed}`);
    expect(artifact.geometry).toBeUndefined();
    expect('level' in artifact).toBe(false);
    expect(Object.keys(artifact.lods ?? {}).sort()).toEqual(['high', 'low', 'mid']);
    expect(Array.from(artifact.instances!)).toEqual([
      1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
    ]);
    // 同一构建器按 level 参数：三档几何互异，密度随档位下降（香樟 20782/3882/330 皮）。
    const lods = artifact.lods!;
    expect(lods.high!.attributes.position.array).not.toEqual(lods.mid!.attributes.position.array);
    expect(lods.mid!.attributes.position.array).not.toEqual(lods.low!.attributes.position.array);
    expect(lods.high!.attributes.position.array.length)
      .toBeGreaterThan(lods.mid!.attributes.position.array.length);
    expect(lods.mid!.attributes.position.array.length)
      .toBeGreaterThan(lods.low!.attributes.position.array.length);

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

  it('Worker asset 操作显式部分档请求只返回所请求档', async () => {
    const scope = await loadWorkerOnce();
    scope.onmessage?.({ data: { ...request, levels: ['low'] } as GenerateRequest } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(Object.keys(success.artifacts[0]?.lods ?? {})).toEqual(['low']);
    expect(success.artifacts[0]?.id).toBe(`plant:asset_tree_camphor:default:${request.asset.seed}`);
  });

  it('Worker asset 操作对单档声明资产缺省请求按声明档回退去重，不报错', async () => {
    const scope = await loadWorkerOnce();
    const bamboo: GenerateRequest = {
      ...request,
      asset: { ...request.asset, assetId: 'asset_bamboo_moso', name: '毛竹' },
    };
    scope.onmessage?.({ data: bamboo } as MessageEvent<GenerateRequest>);
    const success = scope.postMessage.mock.calls[0]![0] as GenerateSuccess;
    expect(success.type).toBe('result');
    expect(Object.keys(success.artifacts[0]?.lods ?? {})).toEqual(['high']);
  });
});
