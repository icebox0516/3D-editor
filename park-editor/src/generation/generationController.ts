import * as THREE from 'three';
import type {
  GenerateFailure,
  GenerateRequest,
  GenerateSuccess,
  OwnerRef,
} from '../domain/generation';
import type { AssetInstance, ParkPath, ParkProject, Region } from '../domain/project';
import type { ArtifactCache } from './artifactCache';
import type { TaskLedger } from './taskLedger';
import type { SceneReconciler } from '../runtime/sceneReconciler';
import type { GenerationState } from '../state/editorStore';
import { DEFAULT_CHUNK_CELL_SIZE, buildChunkGrid, type Chunk, type ChunkSourceInput } from '../instancing/chunkGrid';
import type { GeneratedArtifact } from '../domain/generation';
import { isRegionBuildable } from './regionCatalog';
import { partitionRoadNetworks, roadNetworkOwnerId } from './roadNetwork';

/** 资产设计源 → 实例矩阵的唯一投影公式（画面与导出共用）。 */
export function composeAssetMatrix(asset: AssetInstance): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(asset.position[0], asset.position[1], asset.position[2]),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), asset.rotationY),
    new THREE.Vector3(asset.scale, asset.scale, asset.scale),
  );
}

/**
 * 设计源修订到局部生成结果的编排（计划 Task 5 Step 4；Task 6/7/8/9 扩展 path-network）。
 *
 * 每个生成 owner 维护单调 sourceRevision 与「当前画面对应的源快照」：
 * - 区域（region）只有类别与预设齐全（regionCatalog 已注册的类别——Task 4
 *   起为花坛/草地/水面，渐进点亮）才发 Worker；
 * - 道路按连通关系划分为独立连通网络（Task 9，2026-11-20 裁定，替换单一
 *   `path-network:main` 全网重算）：每分量一个 owner
 *   `{kind:'path-network',id:'road:<成员 ID 排序连接>'}`（确定性推导，N018），
 *   请求只携带本分量成员；道路修改只重算受影响网络，不连通网络互不影响；
 *   合并/分离/删除后不再存在的旧分量 Owner 即时清理（在途任务作废防迟到
 *   写回——N022「过期丢弃」；缓存与场景 Group 回收）；
 * - 围墙（Task 7）逐条独立 owner `{kind:'path-network',id:'wall:<pathId>'}`：
 *   wall 类别路径不参与路网，任一墙的节点/参数变化只重算该墙；墙删除时
 *   作废在途任务并回收该 owner 的缓存与 Group；
 * - 独立资产每个实例一个 owner `{kind:'asset',id}`：形态键（assetId/preset/seed）
 *   变化才重发 Worker；位置/旋转/缩放由设计源在主线程投影为场景矩阵与缓存
 *   实例矩阵（`syncAssetTransforms`），不调用 Worker（Task 7）；
 * - 类别/预设清空、对象删除或道路集合为空时，作废在途任务并移除该 owner 的
 *   缓存与 Group；
 * - 源在任务在途期间又变化（含撤销）时，先以哨兵任务作废旧任务，再按需重发；
 * - 结果返回时核对 owner、taskId、sourceRevision（`ledger.isLatest`），
 *   过期结果直接忽略且不改错误状态；失败保留旧 Group 与缓存；
 * - 失败后源又回到已显示源（典型为撤销）时，failed 状态恢复为画面对应
 *   的 ready——错误提示不残留。
 */

export type GenerationTransport =
  (request: GenerateRequest) => Promise<GenerateSuccess | GenerateFailure>;

export interface GenerationLogEntry {
  taskId: string;
  owner: OwnerRef;
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
  feedbackMs: number;
  message?: string;
}

export interface GenerationControllerOptions {
  ledger: TaskLedger;
  cache: ArtifactCache;
  reconciler: SceneReconciler;
  transport: GenerationTransport;
  setState(owner: OwnerRef, state: GenerationState): void;
  clearState(owner: OwnerRef): void;
  onMeasured?(entry: GenerationLogEntry): void;
}

interface InflightTask {
  taskId: string;
  sourceRevision: number;
  json: string;
  sentAt: number;
}

interface Track {
  sourceRevision: number;
  inflight: InflightTask | null;
  /** 当前场景 Group 对应的生成输入快照；null 表示该 owner 尚未有已应用结果。 */
  displayedJson: string | null;
  /** store 当前是否停留在 failed：源撤销回 displayedJson 时据此恢复 ready。 */
  failed: boolean;
}

type RequestBuilder = (taskId: string, sourceRevision: number) => GenerateRequest;

/** 道路分量 owner 前缀（Task 9）：连通分量逐网络独立 owner，id = `road:<成员 ID 排序连接>`。 */
const ROAD_OWNER_ID_PREFIX = 'road:';
/** 围墙 owner 前缀（Task 7）：wall 类别路径逐条独立 owner，id = `wall:<pathId>`。 */
const WALL_OWNER_ID_PREFIX = 'wall:';
/** 绿篱 owner 前缀（Task 8）：hedge 类别路径逐条独立 owner，id = `hedge:<pathId>`。 */
const HEDGE_OWNER_ID_PREFIX = 'hedge:';
/** 围墙 owner（Task 7 起 per-path；Task 13 快照构建前自检复用同一 id 单源回查设计源）。 */
export const wallOwnerOf = (pathId: string): OwnerRef => ({ kind: 'path-network', id: `${WALL_OWNER_ID_PREFIX}${pathId}` });
/** 绿篱 owner（Task 8 起 per-path；Task 12 脱离枚举复用同一 id 约定）。 */
export const hedgeOwnerOf = (pathId: string): OwnerRef => ({ kind: 'path-network', id: `${HEDGE_OWNER_ID_PREFIX}${pathId}` });
const roadTrackKeyPrefix = `path-network:${ROAD_OWNER_ID_PREFIX}`;
const wallTrackKeyPrefix = `path-network:${WALL_OWNER_ID_PREFIX}`;
const hedgeTrackKeyPrefix = `path-network:${HEDGE_OWNER_ID_PREFIX}`;
const ownerKey = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

export class GenerationController {
  private readonly tracks = new Map<string, Track>();
  private readonly log: GenerationLogEntry[] = [];
  private readonly options: GenerationControllerOptions;
  private latestProject: ParkProject | null = null;
  private disposed = false;

  constructor(options: GenerationControllerOptions) {
    this.options = options;
  }

  /** 项目每次修订后调用：按 owner diff 出需要作废/重算的生成单元。 */
  reconcileProject(project: ParkProject): void {
    if (this.disposed) return;
    this.latestProject = project;
    const seen = new Set<string>();
    for (const region of project.regions) {
      seen.add(region.id);
      this.reconcileRegion(region);
    }
    this.reconcilePathNetwork(project.paths);
    this.reconcileWallPaths(project.paths);
    this.reconcileHedgePaths(project.paths);
    for (const asset of project.assets) {
      seen.add(asset.id);
      this.reconcileAsset(asset);
    }
    // 已删除的区域/资产：作废在途任务并回收缓存/Group（path-network 三类——道路
    // 分量/围墙/绿篱——各自的 reconcile 内做消亡清理，不走这里的对象级清理）。
    for (const [key, track] of this.tracks) {
      if (!key.startsWith('region:') && !key.startsWith('asset:')) continue;
      const prefix = key.startsWith('region:') ? 'region:' : 'asset:';
      const objectId = key.slice(prefix.length);
      if (seen.has(objectId)) continue;
      const owner: OwnerRef = { kind: prefix === 'region:' ? 'region' : 'asset', id: objectId };
      this.voidInflight(owner, track);
      if (track.displayedJson !== null) {
        this.options.cache.remove(owner);
        this.options.reconciler.remove(owner);
        track.displayedJson = null;
      }
      this.options.clearState(owner);
      this.tracks.delete(key);
    }
    this.syncAssetTransforms();
  }

  /**
   * 打开项目后的全量重建（Task 9）：作废全部在途任务、清空 ArtifactCache 与
   * 已渲染内容，再按当前生成器重算——打开的旧项目必须用最新算法重新生成，
   * 不复用画面/缓存中对应旧源的结果（即使源 JSON 恰好相同）。
   */
  rebuildAll(project: ParkProject): void {
    if (this.disposed) return;
    for (const [key, track] of this.tracks) {
      const owner = ownerFromKey(key);
      this.voidInflight(owner, track);
      this.options.cache.remove(owner);
      this.options.reconciler.remove(owner);
      this.options.clearState(owner);
    }
    this.tracks.clear();
    this.options.cache.clear();
    this.reconcileProject(project);
  }

  /** Worker 结果唯一入口：核对 ledger 后才接受；过期结果忽略且不改错误状态。 */
  applyGeneratedResult(message: GenerateSuccess | GenerateFailure): void {
    if (this.disposed) return;
    const owner = message.owner;
    const track = this.tracks.get(ownerKey(owner));
    const inflight = track?.inflight ?? null;
    const sentAt = inflight?.sentAt ?? performance.now();
    if (!this.options.ledger.isLatest(message)) {
      this.record({
        taskId: message.taskId, owner, sourceRevision: message.sourceRevision,
        status: 'ignored', elapsedMs: elapsedOf(message), feedbackMs: performance.now() - sentAt,
      });
      return;
    }
    if (message.type === 'error') {
      if (track && inflight?.taskId === message.taskId) track.inflight = null;
      if (track) track.failed = true;
      this.options.setState(owner, { status: 'failed', message: message.message });
      this.record({
        taskId: message.taskId, owner, sourceRevision: message.sourceRevision,
        status: 'failed', elapsedMs: 0, feedbackMs: performance.now() - sentAt,
        message: message.message,
      });
      return;
    }
    // Task 12 脱离后散布剔除：设计源已置脱离标记的 owner，结果入口剔除散布
    // artifact（缓存/画面/快照同源只留表面构造）；散布此时以独立资产 owner
    // 单独生成。标记随源 JSON 变化触发重算，撤销脱离即整体恢复派生散布。
    const accepted = this.stripDetachedScatter(message);
    this.options.cache.accept(accepted);
    // Task 3 Step 4 分块接线：散布产物（scatter 实例表）由控制器组块，渲染经
    // InstancedPool；独立资产/表面构造类 artifact 仍逐个 Mesh。块大小初始
    // cell 8m（冒烟后按数据定档并记档依据）。
    const chunks = buildChunksOf(accepted.artifacts);
    this.options.reconciler.apply(owner, accepted.artifacts, chunks);
    if (track) {
      if (inflight?.taskId === message.taskId) track.inflight = null;
      if (inflight) track.displayedJson = inflight.json;
      track.failed = false;
    }
    if (owner.kind === 'asset') this.syncAssetTransforms();
    this.options.setState(owner, { status: 'ready', elapsedMs: message.elapsedMs });
    this.record({
      taskId: message.taskId, owner, sourceRevision: message.sourceRevision,
      status: 'ready', elapsedMs: message.elapsedMs, feedbackMs: performance.now() - sentAt,
    });
  }

  /** 诊断用：已完成/被忽略任务的实测记录拷贝。 */
  generationLog(): GenerationLogEntry[] {
    return this.log.map((entry) => ({ ...entry }));
  }

  /**
   * 脱离后散布剔除（计划 Task 12）：owner 对应设计源（区域/绿篱路径）已置
   * `assetsDetached` 时，成功结果在进缓存/画面前剔除全部 scatter artifact——
   * Worker 构造不变，剔除只在主线程结果入口。以 latestProject（每次修订同步
   * 刷新）为判据：标记翻转在请求提交前已生效，在途旧结果经 ledger 过期丢弃。
   */
  private stripDetachedScatter(message: GenerateSuccess): GenerateSuccess {
    const project = this.latestProject;
    if (!project) return message;
    const detached = ownerKindOfDetached(project, message.owner);
    if (!detached) return message;
    const artifacts = message.artifacts.filter((artifact) => artifact.scatter !== true);
    return artifacts.length === message.artifacts.length ? message : { ...message, artifacts };
  }

  dispose(): void {
    this.disposed = true;
  }

  private reconcileRegion(region: Region): void {
    const owner: OwnerRef = { kind: 'region', id: region.id };
    // Task 4 注册表派发（撤除花坛专用分支）：类别已注册 builder 且预设齐全才
    // 提交 Worker；未注册类别（广场/停车场等）停在无生成的中性轮廓。
    const supported = isRegionBuildable(region.category) && region.preset !== null;
    this.syncTrack(owner, supported, JSON.stringify(region), (taskId, sourceRevision) => ({
      taskId, owner, sourceRevision, operation: 'region', region,
    }));
  }

  /**
   * 道路按连通分量逐网络派发（Task 9，2026-11-20 裁定，替换单一全网 owner）：
   * 分量划分沿用 roadNetwork 的交点检测与吸附容差；每分量一个确定性 owner
   * （成员 ID 排序推导，N018），请求只携带本分量成员——修改某网络内道路只
   * 重算该网络，不连通网络互不影响。分量合并/分离/道路删除后，不再存在的
   * 旧分量 Owner 即时清理：在途任务作废（迟到结果按 N022「过期丢弃」忽略，
   * 不写回已消亡 Owner）、缓存与场景 Group 回收、状态清除。
   */
  private reconcilePathNetwork(paths: ReadonlyArray<ParkPath>): void {
    const activeKeys = new Set<string>();
    for (const component of partitionRoadNetworks(paths)) {
      const owner: OwnerRef = {
        kind: 'path-network',
        id: roadNetworkOwnerId(component.map((path) => path.id)),
      };
      activeKeys.add(ownerKey(owner));
      this.syncTrack(owner, true, JSON.stringify(component), (taskId, sourceRevision) => ({
        taskId, owner, sourceRevision, operation: 'road-network', paths: component,
      }));
    }
    for (const [key, track] of this.tracks) {
      if (!key.startsWith(roadTrackKeyPrefix) || activeKeys.has(key)) continue;
      const owner: OwnerRef = { kind: 'path-network', id: key.slice('path-network:'.length) };
      this.voidInflight(owner, track);
      if (track.displayedJson !== null) {
        this.options.cache.remove(owner);
        this.options.reconciler.remove(owner);
        track.displayedJson = null;
      }
      this.options.clearState(owner);
      this.tracks.delete(key);
    }
  }

  /**
   * 围墙逐条独立 owner（Task 7）：wall 类别路径不参与路网——每条墙的
   * 点位/参数变化只重算该墙；墙删除时作废在途并回收缓存与 Group
   * （道路主网络常驻，不走删除清理）。
   */
  private reconcileWallPaths(paths: ReadonlyArray<ParkPath>): void {
    this.reconcilePerPathOwners(
      paths, 'wall', wallTrackKeyPrefix, wallOwnerOf,
      (taskId, sourceRevision, owner, path) => ({
        taskId, owner, sourceRevision, operation: 'wall-path', path,
      }),
    );
  }

  /**
   * 绿篱逐条独立 owner（Task 8）：hedge 类别路径不参与路网——每条绿篱的
   * 点位/参数/预设变化只重算该绿篱（两预设切换＝同 owner 原位重算）；
   * 绿篱删除时作废在途并回收缓存与 Group。
   */
  private reconcileHedgePaths(paths: ReadonlyArray<ParkPath>): void {
    this.reconcilePerPathOwners(
      paths, 'hedge', hedgeTrackKeyPrefix, hedgeOwnerOf,
      (taskId, sourceRevision, owner, path) => ({
        taskId, owner, sourceRevision, operation: 'hedge-path', path,
      }),
    );
  }

  /**
   * 线状类别逐条独立 owner 的通用同步（Task 7 围墙/Task 8 绿篱共用）：
   * 该类别每条路径一个 owner（前缀区分），源快照＝整条路径 JSON；已删除
   * 路径的 owner 作废在途并回收缓存/Group/状态。
   */
  private reconcilePerPathOwners(
    paths: ReadonlyArray<ParkPath>,
    category: 'wall' | 'hedge',
    trackKeyPrefix: string,
    ownerOf: (pathId: string) => OwnerRef,
    buildRequest: (taskId: string, sourceRevision: number, owner: OwnerRef, path: ParkPath) => GenerateRequest,
  ): void {
    const activeIds = new Set<string>();
    for (const path of paths) {
      if (path.category !== category || path.points.length < 2) continue;
      activeIds.add(path.id);
      const owner = ownerOf(path.id);
      this.syncTrack(owner, true, JSON.stringify(path), (taskId, sourceRevision) =>
        buildRequest(taskId, sourceRevision, owner, path));
    }
    for (const [key, track] of this.tracks) {
      if (!key.startsWith(trackKeyPrefix)) continue;
      const pathId = key.slice(trackKeyPrefix.length);
      if (activeIds.has(pathId)) continue;
      const owner = ownerOf(pathId);
      this.voidInflight(owner, track);
      if (track.displayedJson !== null) {
        this.options.cache.remove(owner);
        this.options.reconciler.remove(owner);
        track.displayedJson = null;
      }
      this.options.clearState(owner);
      this.tracks.delete(key);
    }
  }

  /**
   * 独立资产 owner：形态键（assetId/preset/seed）变化才重发 Worker；
   * 位置/旋转/缩放不进 Worker——由 {@link syncAssetTransforms} 在主线程
   * 把设计源投影为场景矩阵与缓存实例矩阵（画面与导出同源，Task 7）。
   */
  private reconcileAsset(asset: AssetInstance): void {
    const owner: OwnerRef = { kind: 'asset', id: asset.id };
    this.syncTrack(owner, true, JSON.stringify({
      assetId: asset.assetId, preset: asset.preset, seed: asset.seed,
    }), (taskId, sourceRevision) => ({
      taskId, owner, sourceRevision, operation: 'asset', asset,
    }));
  }

  /** 把每个已渲染资产的设计源变换同时写入场景矩阵与缓存实例矩阵（不调用 Worker）。 */
  private syncAssetTransforms(): void {
    const project = this.latestProject;
    if (!project) return;
    for (const asset of project.assets) {
      const owner: OwnerRef = { kind: 'asset', id: asset.id };
      const track = this.tracks.get(ownerKey(owner));
      if (!track || track.displayedJson === null) continue;
      const instances = new Float32Array(16);
      composeAssetMatrix(asset).toArray(instances);
      this.options.reconciler.updateInstances(owner, instances);
      const cached = this.options.cache.get(owner);
      if (!cached) continue;
      for (const artifact of cached.artifacts) {
        if (artifact.instances) this.options.cache.updateInstances(owner, artifact.id, instances);
      }
    }
  }

  /** 通用同步：支持性/输入快照/请求构造由各 owner 提供，diff 与作废逻辑共享。 */
  private syncTrack(
    owner: OwnerRef,
    supported: boolean,
    json: string,
    buildRequest: RequestBuilder,
  ): void {
    let track = this.tracks.get(ownerKey(owner));
    if (!track) {
      track = { sourceRevision: 0, inflight: null, displayedJson: null, failed: false };
      this.tracks.set(ownerKey(owner), track);
    }

    if (!supported) {
      const hadContent = track.inflight !== null || track.displayedJson !== null;
      this.voidInflight(owner, track);
      if (hadContent) {
        this.options.cache.remove(owner);
        this.options.reconciler.remove(owner);
        track.displayedJson = null;
      }
      this.options.clearState(owner);
      track.failed = false;
      return;
    }

    // 同源任务在途：等待结果，不重复提交；重断言 pending——打开项目 reset 会
    // 清空 generation 瞬态，随后订阅以同项目再次 reconcile 时补回「生成中…」
    //（计划 Task 2 Step 6：修复打开项目后瞬时缺状态遗留）。
    if (track.inflight && track.inflight.json === json) {
      this.options.setState(owner, { status: 'pending' });
      return;
    }
    // 源已变化：作废在途任务（含撤销回旧源——画面仍对应旧源时无需重算）。
    if (track.inflight) {
      this.voidInflight(owner, track);
      if (track.displayedJson === json) {
        this.restoreDisplayedState(owner, track);
        track.failed = false;
        return;
      }
    }
    if (track.displayedJson === json) {
      // 失败后源又回到已显示源（撤销）：failed 不得残留，恢复画面对应状态。
      if (track.failed) {
        this.restoreDisplayedState(owner, track);
        track.failed = false;
      }
      return;
    }

    const sourceRevision = track.sourceRevision + 1;
    const taskId = crypto.randomUUID();
    track.sourceRevision = sourceRevision;
    track.inflight = { taskId, sourceRevision, json, sentAt: performance.now() };
    this.options.setState(owner, { status: 'pending' });
    void this.options.transport(buildRequest(taskId, sourceRevision))
      .then((message) => this.applyGeneratedResult(message))
      .catch((cause: unknown) => {
        this.applyGeneratedResult({
          type: 'error', taskId, owner, sourceRevision,
          message: cause instanceof Error ? cause.message : String(cause),
        });
      });
  }

  /** 用哨兵任务覆盖 ledger，使该 owner 的在途结果 isLatest=false。 */
  private voidInflight(owner: OwnerRef, track: Track): void {
    if (!track.inflight) return;
    track.inflight = null;
    this.options.ledger.begin(owner, `void:${crypto.randomUUID()}`, track.sourceRevision + 1);
  }

  /** 作废后未重发时，把状态恢复为当前画面对应的状态（ready/清除）。 */
  private restoreDisplayedState(owner: OwnerRef, track: Track): void {
    if (track.displayedJson === null) {
      this.options.clearState(owner);
      return;
    }
    const cached = this.options.cache.get(owner);
    if (cached) this.options.setState(owner, { status: 'ready', elapsedMs: cached.elapsedMs });
    else this.options.clearState(owner);
  }

  private record(entry: GenerationLogEntry): void {
    this.log.push(entry);
  }
}

function elapsedOf(message: GenerateSuccess | GenerateFailure): number {
  return message.type === 'result' ? message.elapsedMs : 0;
}

/** 散布实例表组块（Task 3 Step 4）：scatter 标记的 plant artifact 进空间分块；空表＝不组块。 */
function buildChunksOf(artifacts: readonly GeneratedArtifact[]): Chunk[] {
  const scatter = artifacts.filter(
    (artifact): artifact is GeneratedArtifact & ChunkSourceInput =>
      artifact.scatter === true
      && artifact.assetId !== undefined
      && artifact.preset !== undefined
      && artifact.lods !== undefined
      && artifact.instances !== undefined,
  );
  return scatter.length > 0 ? buildChunkGrid(scatter, DEFAULT_CHUNK_CELL_SIZE) : [];
}

/** track key（`${kind}:${id}`）反解 owner；对象 id 为 UUID，不含冒号。 */
function ownerFromKey(key: string): OwnerRef {
  const separator = key.indexOf(':');
  const kind = key.slice(0, separator);
  const id = key.slice(separator + 1);
  if (kind === 'region') return { kind: 'region', id };
  if (kind === 'asset') return { kind: 'asset', id };
  return { kind: 'path-network', id };
}

/**
 * 该 owner 的设计源是否已置资产层脱离标记（计划 Task 12）：region→区域；
 * `hedge:<id>`→绿篱路径；其余 owner（asset/道路分量/围墙）无派生资产层。
 */
function ownerKindOfDetached(project: ParkProject, owner: OwnerRef): boolean {
  if (owner.kind === 'region') {
    return project.regions.find((region) => region.id === owner.id)?.assetsDetached === true;
  }
  if (owner.kind === 'path-network' && owner.id.startsWith(HEDGE_OWNER_ID_PREFIX)) {
    const pathId = owner.id.slice(HEDGE_OWNER_ID_PREFIX.length);
    return project.paths.find((path) => path.id === pathId)?.assetsDetached === true;
  }
  return false;
}
