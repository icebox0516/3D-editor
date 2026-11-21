import type { GenerateFailure, GenerateRequest, GenerateSuccess } from '../domain/generation';
import type { AssetInstance } from '../domain/project';
import { ASSET_CATALOG, resolveAssetLevels } from '../assets/catalog';
import { buildAssetLods } from '../assets/geometryRegistry';
import type { ProceduralLevel } from '../assets/types';
import { buildRegionArtifacts } from './regionCatalog';
import { generateRoadNetwork } from './roadNetwork';
import { buildWallArtifacts } from './wallPath';
import { buildHedgeArtifacts } from './hedgePath';
import { collectTransferables } from './workerClient';

const workerScope = self as unknown as {
  onmessage: ((event: MessageEvent<GenerateRequest>) => void) | null;
  postMessage(message: GenerateSuccess, transfer?: ArrayBuffer[]): void;
  postMessage(message: GenerateFailure): void;
};

function failureOf(request: GenerateRequest, message: string): GenerateFailure {
  return {
    type: 'error',
    taskId: request.taskId,
    owner: request.owner,
    sourceRevision: request.sourceRevision,
    message,
  };
}

/**
 * 独立资产几何（Task 7 / Task 3 LOD 契约）：Worker 只按注册表规则构建形态几何
 * 并附带单位实例矩阵；位置/旋转/缩放由主线程设计源投影（不重算、不进 Worker），
 * 避免画面与导出分叉。多档 LOD＝单 Artifact：所请求各档（levels 缺省＝全三档，
 * 按资产声明档回退去重）汇入同一 lods 档位表，单次执行全部返回。
 */
function generateAssetArtifacts(asset: AssetInstance, levels?: ProceduralLevel[]) {
  const entry = ASSET_CATALOG.find((candidate) => candidate.id === asset.assetId);
  if (!entry) throw new Error(`未知资产：${asset.assetId}`);
  if (!entry.presets.some((preset) => preset === asset.preset)) {
    throw new Error(`资产 ${asset.assetId} 不支持预设 ${asset.preset}`);
  }
  const artifact = buildAssetLods({
    assetId: entry.id,
    preset: asset.preset,
    seed: asset.seed,
  }, resolveAssetLevels(entry, levels));
  return [{ ...artifact, instances: new Float32Array(IDENTITY_MATRIX) }];
}

/** 4×4 列主序单位矩阵。 */
const IDENTITY_MATRIX = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] as const;

workerScope.onmessage = (event) => {
  const request = event.data;
  const operation = request.operation;
  const started = performance.now();
  try {
    if (request.operation === 'region') {
      // Task 4 注册表派发：类别→builder 路由交给 regionCatalog（花坛/草地/水面
      // 已注册；未注册类别在主线程守卫处已被拦截，不会到达这里）。
      const artifacts = buildRegionArtifacts(request.region);
      const success: GenerateSuccess = {
        type: 'result',
        taskId: request.taskId,
        owner: request.owner,
        sourceRevision: request.sourceRevision,
        artifacts,
        elapsedMs: performance.now() - started,
      };
      workerScope.postMessage(success, collectTransferables(artifacts));
      return;
    }
    if (request.operation === 'road-network') {
      const artifacts = generateRoadNetwork(request.paths);
      const success: GenerateSuccess = {
        type: 'result',
        taskId: request.taskId,
        owner: request.owner,
        sourceRevision: request.sourceRevision,
        artifacts,
        elapsedMs: performance.now() - started,
      };
      workerScope.postMessage(success, collectTransferables(artifacts));
      return;
    }
    if (request.operation === 'wall-path') {
      // Task 7 围墙：wall 类别路径逐条独立生成（不参与路网——路网请求只带
      // road 类别路径）；两预设按配方构造连续几何。
      const artifacts = buildWallArtifacts(request.path);
      const success: GenerateSuccess = {
        type: 'result',
        taskId: request.taskId,
        owner: request.owner,
        sourceRevision: request.sourceRevision,
        artifacts,
        elapsedMs: performance.now() - started,
      };
      workerScope.postMessage(success, collectTransferables(artifacts));
      return;
    }
    if (request.operation === 'hedge-path') {
      // Task 8 绿篱：hedge 类别路径逐条独立生成（不参与路网）；formal-hedge＝
      // 连续修剪绿篱体，organic-band＝冬青卫矛实例表（scatter 分块消费）。
      const artifacts = buildHedgeArtifacts(request.path);
      const success: GenerateSuccess = {
        type: 'result',
        taskId: request.taskId,
        owner: request.owner,
        sourceRevision: request.sourceRevision,
        artifacts,
        elapsedMs: performance.now() - started,
      };
      workerScope.postMessage(success, collectTransferables(artifacts));
      return;
    }
    if (request.operation === 'asset') {
      const artifacts = generateAssetArtifacts(request.asset, request.levels);
      const success: GenerateSuccess = {
        type: 'result',
        taskId: request.taskId,
        owner: request.owner,
        sourceRevision: request.sourceRevision,
        artifacts,
        elapsedMs: performance.now() - started,
      };
      workerScope.postMessage(success, collectTransferables(artifacts));
      return;
    }
    workerScope.postMessage(failureOf(
      request,
      `Generation operation "${operation}" is not implemented`,
    ));
  } catch (cause) {
    workerScope.postMessage(failureOf(
      request,
      cause instanceof Error ? cause.message : String(cause),
    ));
  }
};
