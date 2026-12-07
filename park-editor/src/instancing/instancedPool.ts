import * as THREE from 'three';
import type { GeometryData, OwnerRef } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import { siteScale } from '../domain/project';
import { PROCEDURAL_LEVEL_ORDER, type ProceduralLevel } from '../assets/types';
import type { Chunk } from './chunkGrid';
import { geometryDataToBuffer } from '../assets/geometryData';
import { createArtifactMaterials, type ArtifactMaterials } from '../assets/materialRegistry';

/**
 * 分块实例池（计划 Task 3，N024/N025）：消费 {@link Chunk} 表，块内每实例源
 * 恰一组 InstancedMesh（源几何按档共享、材质按 (assetId,preset,level) 共享），
 * 块级 frustum＋距离裁剪与 LOD 距离切换带滞后（进入阈值 d1、退出阈值
 * 1.2×d1）。切档只换 geometry/material——实例矩阵与块数据不动（实例业务 ID
 * 稳定）；裁剪只改可见性，不影响数据。同步按 owner 局部替换（N024 局部重算）。
 */

/** 初始 LOD 切换距离（Task 3 Step 4）：35m/80m——冒烟后按数据定档并记档依据。 */
export const DEFAULT_LEVEL_ENTER_DISTANCES: Readonly<
  Partial<Record<ProceduralLevel, number>>
> = { high: 35, mid: 80 };
/** 初始滞后系数：退出阈值＝进入阈值×1.2（带内保持当前档，防边界抖动）。 */
export const DEFAULT_HYSTERESIS_FACTOR = 1.2;
/** 初始块级距离裁剪半径（米）：超出隐藏整块；编辑器/基准场景（对角 ~150m）不受影响。 */
export const DEFAULT_CULL_DISTANCE = 400;

/**
 * 块级距离裁剪半径按场地尺寸联动（纯函数）：DEFAULT_CULL_DISTANCE × max(1, siteScale(site))。
 *
 * 400 m 是按对角线 150 m 的场地（120×90）定的：默认机位离原点约 128 m、到场地最远角约 202.6 m，
 * 余量近 2 倍。场地变大时机位按 siteScale（对角线÷150）等比后退，相机到场地各点的距离跟着
 * 同一个倍率放大，裁剪半径也就按它放大——机位退多远，能画多远。相机位置是 (80k, 27k, 99k)、
 * 长 130.1k，场地角点离原点不超过对角线之半 75k，所以任意形状的场地，默认机位到最远角都不超过
 * 205.1k，小于 400k（余量 ≥ 1.96 倍）。500×500（k≈4.714）得约 1885.6 m，最远角约 960.8 m。
 *
 * 取 max(1, k)：只放大、不缩小——对角线不超过 150 m 的场地仍是 400 m，旧工程、基准配方与
 * 既有验收不变。放在 instancing 模块：它缩放的是本模块的裁剪基数，编辑器实例池与快照
 * `lodStrategy.cullDistance`（snapshotBuilder）都从这一个函数取值；反向让领域层 import 本模块
 * 会把 three 带进零依赖的 domain/project。LOD 切档阈值 35／80 不在本函数内（另议）。
 */
export function siteCullDistance(site: { width: number; depth: number }): number {
  return DEFAULT_CULL_DISTANCE * Math.max(1, siteScale(site));
}

/**
 * 随相机的裁剪保底系数（可选项，默认关闭；编辑器实例池与查看器分块运行时打开）：打开后每帧实际生效的裁剪半径
 * ＝ max(场地半径, 相机到场地中心（世界原点）的距离 × 本系数)。
 *
 * 场地半径只认场地、不看机位，两种情况会误裁：（a）改小场地时机位不换（editorStore.setSiteDimension：装得下就
 * 不动），半径跟着场地缩回——500×500 改成 120×90、机位停在离原点 613 m 处时半径回到 400 m，离相机 560–666 m
 * 的场地中心花坛整片消失；（b）从默认机位拉远——拉到约 3 倍（离原点 1840 m）时场地远角离相机约 2186 m，超出
 * 1886 m 的场地半径。
 *
 * 系数取 1.3 的理由：500×500 默认机位离原点约 613 m，1.3×613≈797 m，小于场地半径 1886 m——默认画面不受影响；
 * 旧工程的机位 (32, 28, 32) 离原点约 53 m，1.3×53≈69 m，小于 400——旧工程也不受影响。相机很远时它保证场地远角
 * 不被裁：记机位到原点的距离为 d、场地对角线之半为 h，最远角离相机不超过 d＋h；对角线 ≥150 m 的场地半径
 * 400k＝5.33h，d ≤ 4.33h 时场地半径盖得住，d ≥ 3.33h 时 1.3d ≥ d＋h 盖得住——两段首尾相接，任意机位下场地
 * 最远角都不会被裁（对角线 <150 m 的场地半径恒 400，同理）。基准页用不带选项的实例池，冻结条件不变。
 */
export const CAMERA_CULL_FLOOR_FACTOR = 1.3;

export interface InstancedPoolOptions {
  /** 各档进入阈值（相机到块包围球最近点距离，米）；未配置的档不作为切换候选。 */
  levelEnterDistances?: Partial<Record<ProceduralLevel, number>>;
  /** 滞后系数（退出阈值＝进入阈值×系数）。 */
  hysteresisFactor?: number;
  /** 块级距离裁剪半径（米）。 */
  cullDistance?: number;
  /**
   * 随相机的裁剪保底（默认关闭）：给定后每帧实际生效的裁剪半径＝max(cullDistance, 相机到世界原点的距离 × 本系数)，
   * 取值与理由见 {@link CAMERA_CULL_FLOOR_FACTOR}。非有限或 ≤0 的值按关闭处理。
   */
  cameraCullFloorFactor?: number;
}

export interface InstancedPoolStats {
  owners: number;
  chunks: number;
  instancedMeshes: number;
  /** 数据侧实例总数（与裁剪/切档无关）。 */
  instances: number;
  visibleChunks: number;
  frustumCulledChunks: number;
  distanceCulledChunks: number;
  /** 各当前档位的 chunk 数（含被裁剪块）。 */
  levelHistogram: Record<ProceduralLevel, number>;
  /** 存活共享几何数（按 (sourceId,level) 键）。 */
  sharedGeometries: number;
  /** 存活共享材质束数（按 (assetId,preset,level) 键，N025）。 */
  sharedMaterialBundles: number;
}

/**
 * 档位回退（2026-11-20 裁定「缺档就近向较高质量档回退不报错」）：可用档中
 * 质量不低于目标档的最近者；目标档高于全部可用档时取可用档中质量最高档。
 */
export function resolveRenderLevel(
  available: readonly ProceduralLevel[],
  target: ProceduralLevel,
): ProceduralLevel | undefined {
  const targetQuality = PROCEDURAL_LEVEL_ORDER.indexOf(target);
  // 就近＝满足「质量不低于目标档」的候选中最后一个（最接近目标档的可用高档）。
  let chosen: ProceduralLevel | undefined;
  for (const level of PROCEDURAL_LEVEL_ORDER) {
    if (available.includes(level) && PROCEDURAL_LEVEL_ORDER.indexOf(level) <= targetQuality) {
      chosen = level;
    }
  }
  // 目标档高于全部可用档：取可用档中质量最高档（缺档回退不报错）。
  return chosen ?? PROCEDURAL_LEVEL_ORDER.find((level) => available.includes(level));
}

interface GeometryEntry {
  geometry: THREE.BufferGeometry;
  owners: Set<string>;
}

interface MaterialEntry {
  bundle: ArtifactMaterials;
  owners: Set<string>;
}

interface ChunkSourceRuntime {
  mesh: THREE.InstancedMesh;
  lods: Partial<Record<ProceduralLevel, GeometryData>>;
  available: ProceduralLevel[];
  renderedLevel: ProceduralLevel;
}

interface ChunkRuntime {
  group: THREE.Group;
  sphere: THREE.Sphere;
  level: ProceduralLevel;
  visible: boolean;
  frustumCulled: boolean;
  distanceCulled: boolean;
  sources: ChunkSourceRuntime[];
}

interface OwnerRuntime {
  key: string;
  chunks: Map<string, ChunkRuntime>;
  parent: THREE.Object3D;
  geometryKeys: Set<string>;
  materialKeys: Set<string>;
}

const ownerKeyOf = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

/** track key（`${kind}:${id}`）反解 owner（对象 id 不含冒号）。 */
function parseOwnerKey(key: string): OwnerRef {
  const separator = key.indexOf(':');
  const kind = key.slice(0, separator);
  const id = key.slice(separator + 1);
  if (kind === 'region') return { kind: 'region', id };
  if (kind === 'asset') return { kind: 'asset', id };
  return { kind: 'path-network', id };
}

/**
 * 分块实例池。生命周期：`sync(owner, chunks, parent)` 局部替换该 owner 的块
 * （共享几何/材质按 owner 引用计数）；`update(camera)` 每帧执行块级裁剪与
 * 切档；`remove(owner)`/`dispose()` 释放（最后一个引用者释放共享资源）。
 */
export class InstancedPool {
  private readonly levelEnterDistances: Partial<Record<ProceduralLevel, number>>;
  private readonly hysteresisFactor: number;
  /** 块级距离裁剪半径（米）：构造时取缺省，场地尺寸变化时经 {@link setCullDistance} 改。 */
  private cullDistance: number;
  /** 随相机的裁剪保底系数（米／米）；null＝关闭（缺省）。 */
  private readonly cameraCullFloorFactor: number | null;
  /** 最近一次 {@link update} 实际生效的裁剪半径（米）：保底关闭时恒等于 {@link cullDistance}。 */
  private effectiveCull: number;
  private readonly owners = new Map<string, OwnerRuntime>();
  private readonly geometries = new Map<string, GeometryEntry>();
  private readonly materials = new Map<string, MaterialEntry>();
  private disposed = false;

  private readonly frustum = new THREE.Frustum();
  private readonly viewProjection = new THREE.Matrix4();
  private readonly cameraPosition = new THREE.Vector3();

  constructor(options: InstancedPoolOptions = {}) {
    this.levelEnterDistances = { ...DEFAULT_LEVEL_ENTER_DISTANCES, ...options.levelEnterDistances };
    this.hysteresisFactor = options.hysteresisFactor ?? DEFAULT_HYSTERESIS_FACTOR;
    this.cullDistance = options.cullDistance ?? DEFAULT_CULL_DISTANCE;
    const floorFactor = options.cameraCullFloorFactor;
    this.cameraCullFloorFactor = floorFactor !== undefined && Number.isFinite(floorFactor) && floorFactor > 0
      ? floorFactor
      : null;
    this.effectiveCull = this.cullDistance;
  }

  /** 局部替换该 owner 的块：先建新（共享资源引用计数只增不减），再释放旧独占键。 */
  sync(owner: OwnerRef, chunks: readonly Chunk[], parent: THREE.Object3D): void {
    if (this.disposed) return;
    const key = ownerKeyOf(owner);
    const previous = this.owners.get(key);
    // 先建新：块组挂 parent、共享资源按需取用（交集键不释放，避免误删再用）。
    const runtimeChunks = new Map<string, ChunkRuntime>();
    const geometryKeys = new Set<string>();
    const materialKeys = new Set<string>();
    try {
      for (const chunk of chunks) {
        runtimeChunks.set(
          chunk.id,
          this.buildChunk(key, chunk, parent, geometryKeys, materialKeys),
        );
      }
    } catch (cause) {
      // 构建失败：回收半成品，保持旧画面不动（沿 sceneReconciler 原子替换先例）。
      // 旧内容仍持有的键不得释放（keep＝旧键集），只回收本次新获取且旧内容不用的键。
      for (const chunk of runtimeChunks.values()) {
        chunk.group.parent?.remove(chunk.group);
        for (const source of chunk.sources) source.mesh.dispose();
      }
      this.releaseOwnerKeys(
        key,
        geometryKeys,
        previous?.geometryKeys ?? new Set(),
        materialKeys,
        previous?.materialKeys ?? new Set(),
      );
      throw cause;
    }
    // 后释放旧：只释放新内容不再引用的键（owner 引用计数归零才 dispose）。
    if (previous) {
      this.releaseOwnerKeys(
        key, previous.geometryKeys, geometryKeys, previous.materialKeys, materialKeys,
      );
      for (const chunk of previous.chunks.values()) {
        chunk.group.parent?.remove(chunk.group);
        for (const source of chunk.sources) source.mesh.dispose();
      }
    }
    this.owners.set(key, { key, chunks: runtimeChunks, parent, geometryKeys, materialKeys });
  }

  /** 移除该 owner 的全部块并释放其独占共享资源。 */
  remove(owner: OwnerRef): void {
    const key = ownerKeyOf(owner);
    const previous = this.owners.get(key);
    if (!previous) return;
    this.releaseOwnerKeys(key, previous.geometryKeys, new Set(), previous.materialKeys, new Set());
    this.detachChunks(previous);
    this.owners.delete(key);
  }

  /**
   * 改块级距离裁剪半径（场地尺寸变化时经 {@link siteCullDistance} 联动）：只改阈值，不动块数据；
   * 非有限或非正的值忽略。下一次 `update` 起生效（按需渲染模式下调用方负责请求出帧）。开着随相机的
   * 保底（{@link InstancedPoolOptions.cameraCullFloorFactor}）时，实际生效的是它与保底的较大者。
   */
  setCullDistance(distance: number): void {
    if (!Number.isFinite(distance) || distance <= 0) return;
    this.cullDistance = distance;
  }

  /** 诊断/测试：最近一次 `update` 实际生效的裁剪半径（米；还没 update 过＝场地半径本身）。 */
  get effectiveCullDistance(): number {
    return this.effectiveCull;
  }

  /**
   * 每帧更新：块级 frustum＋距离裁剪、LOD 距离切换（带滞后）。只改可见性与
   * geometry/material 引用，实例矩阵与块数据不动。
   */
  update(camera: THREE.Camera): void {
    if (this.disposed) return;
    camera.updateMatrixWorld();
    this.cameraPosition.setFromMatrixPosition(camera.matrixWorld);
    // 实际生效的裁剪半径：场地半径与随相机的保底（相机到世界原点的距离 × 系数）取大。保底关闭时就是
    // cullDistance 本身——与引入保底之前逐位相同。
    this.effectiveCull = this.cameraCullFloorFactor === null
      ? this.cullDistance
      : Math.max(this.cullDistance, this.cameraCullFloorFactor * this.cameraPosition.length());
    this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.viewProjection);
    for (const owner of this.owners.values()) {
      for (const chunk of owner.chunks.values()) this.updateChunk(owner, chunk);
    }
  }

  /** 诊断/测试：该 owner 的全部块内 InstancedMesh（块序；不转移所有权）。 */
  meshesOf(owner: OwnerRef): THREE.InstancedMesh[] {
    const runtime = this.owners.get(ownerKeyOf(owner));
    if (!runtime) return [];
    return [...runtime.chunks.values()].flatMap((chunk) => chunk.sources.map((source) => source.mesh));
  }

  stats(): InstancedPoolStats {
    const stats: InstancedPoolStats = {
      owners: this.owners.size,
      chunks: 0,
      instancedMeshes: 0,
      instances: 0,
      visibleChunks: 0,
      frustumCulledChunks: 0,
      distanceCulledChunks: 0,
      levelHistogram: { high: 0, mid: 0, low: 0 },
      sharedGeometries: this.geometries.size,
      sharedMaterialBundles: this.materials.size,
    };
    for (const owner of this.owners.values()) {
      for (const chunk of owner.chunks.values()) {
        stats.chunks += 1;
        stats.levelHistogram[chunk.level] += 1;
        if (chunk.visible) stats.visibleChunks += 1;
        if (chunk.frustumCulled) stats.frustumCulledChunks += 1;
        if (chunk.distanceCulled) stats.distanceCulledChunks += 1;
        for (const source of chunk.sources) {
          stats.instancedMeshes += 1;
          stats.instances += source.mesh.count;
        }
      }
    }
    return stats;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const key of [...this.owners.keys()]) {
      this.remove(parseOwnerKey(key));
    }
  }

  // ── 内部 ─────────────────────────────────────────────────────────────────

  private detachChunks(owner: OwnerRuntime): void {
    for (const chunk of owner.chunks.values()) {
      chunk.group.parent?.remove(chunk.group);
      for (const source of chunk.sources) source.mesh.dispose();
    }
  }

  private buildChunk(
    ownerKey: string,
    chunk: Chunk,
    parent: THREE.Object3D,
    geometryKeys: Set<string>,
    materialKeys: Set<string>,
  ): ChunkRuntime {
    const group = new THREE.Group();
    group.name = `chunk:${ownerKey}:${chunk.id}`;
    group.userData.owner = parseOwnerKey(ownerKey);
    const sources: ChunkSourceRuntime[] = [];
    // 初始档取最高质量档（首次 update 前的缺省；随即被距离状态机校正）。
    const initialLevel: ProceduralLevel = 'high';
    for (const source of chunk.sources) {
      const available = PROCEDURAL_LEVEL_ORDER.filter((level) => source.lods[level] !== undefined);
      const renderedLevel = resolveRenderLevel(available, initialLevel);
      if (!renderedLevel) {
        throw new Error(`实例源 ${source.sourceId} 无任何可用档位，无法建 InstancedMesh`);
      }
      const bundle = this.materialsFor(
        ownerKey, source.assetId, source.preset, renderedLevel, materialKeys,
      );
      const mesh = new THREE.InstancedMesh(
        this.geometryFor(ownerKey, source.sourceId, renderedLevel, source.lods[renderedLevel]!, geometryKeys),
        bundle.materials,
        source.matrices.length / 16,
      );
      mesh.instanceMatrix = new THREE.InstancedBufferAttribute(source.matrices, 16);
      mesh.count = source.matrices.length / 16;
      mesh.castShadow = true;
      // 实例散布远大于单株几何包络：裁剪在块级（chunk group.visible），
      // 单 mesh 视锥剔除禁用防整组误裁（沿阶段 1 花坛渲染先例）。
      mesh.frustumCulled = false;
      if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
      mesh.name = source.sourceId;
      mesh.userData = {
        ownerKey,
        chunkId: chunk.id,
        sourceId: source.sourceId,
        assetId: source.assetId,
        preset: source.preset,
        level: renderedLevel,
      };
      group.add(mesh);
      sources.push({ mesh, lods: source.lods, available, renderedLevel });
    }
    parent.add(group);
    return {
      group,
      sphere: new THREE.Sphere(
        new THREE.Vector3(chunk.center[0], chunk.center[1], chunk.center[2]),
        chunk.radius,
      ),
      level: initialLevel,
      visible: true,
      frustumCulled: false,
      distanceCulled: false,
      sources,
    };
  }

  private updateChunk(owner: OwnerRuntime, chunk: ChunkRuntime): void {
    const distance = Math.max(
      0,
      this.cameraPosition.distanceTo(chunk.sphere.center) - chunk.sphere.radius,
    );
    chunk.frustumCulled = !this.frustum.intersectsSphere(chunk.sphere);
    chunk.distanceCulled = distance > this.effectiveCull;
    chunk.visible = !chunk.frustumCulled && !chunk.distanceCulled;
    chunk.level = this.stepLevel(chunk.level, distance);
    for (const source of chunk.sources) {
      const resolved = resolveRenderLevel(source.available, chunk.level);
      if (!resolved || resolved === source.renderedLevel) continue;
      // 切档只换 geometry/material：mesh 对象与实例矩阵不动（业务 ID 稳定）。
      source.mesh.geometry = this.geometryFor(
        owner.key,
        String(source.mesh.userData.sourceId),
        resolved,
        source.lods[resolved]!,
        owner.geometryKeys,
      );
      const bundle = this.materialsFor(
        owner.key,
        String(source.mesh.userData.assetId),
        String(source.mesh.userData.preset),
        resolved,
        owner.materialKeys,
      );
      source.mesh.material = bundle.materials;
      source.mesh.customDepthMaterial = bundle.depthMaterial;
      source.renderedLevel = resolved;
      source.mesh.userData.level = resolved;
    }
    chunk.group.visible = chunk.visible;
  }

  /** 就近向较高质量档切换（进入阈值内立即升档；退出需越过 1.2×进入阈值）。 */
  private stepLevel(current: ProceduralLevel, distance: number): ProceduralLevel {
    const candidate = this.candidateLevel(distance);
    const currentQuality = PROCEDURAL_LEVEL_ORDER.indexOf(current);
    const candidateQuality = PROCEDURAL_LEVEL_ORDER.indexOf(candidate);
    if (candidateQuality < currentQuality) return candidate;
    if (candidateQuality > currentQuality) {
      const enter = this.levelEnterDistances[current];
      if (enter !== undefined && distance > enter * this.hysteresisFactor) return candidate;
    }
    return current;
  }

  /** 纯距离规则（无状态）：取首个距离小于其进入阈值的最高质量档，全不满足取最低档。 */
  private candidateLevel(distance: number): ProceduralLevel {
    for (const level of PROCEDURAL_LEVEL_ORDER) {
      const enter = this.levelEnterDistances[level];
      if (enter !== undefined && distance < enter) return level;
    }
    return PROCEDURAL_LEVEL_ORDER[PROCEDURAL_LEVEL_ORDER.length - 1]!;
  }

  private geometryFor(
    ownerKey: string,
    sourceId: string,
    level: ProceduralLevel,
    data: GeometryData,
    trackedKeys: Set<string>,
  ): THREE.BufferGeometry {
    const key = `${sourceId}|${level}`;
    let entry = this.geometries.get(key);
    if (!entry) {
      entry = { geometry: geometryDataToBuffer(data), owners: new Set() };
      this.geometries.set(key, entry);
    }
    entry.owners.add(ownerKey);
    trackedKeys.add(key);
    return entry.geometry;
  }

  private materialsFor(
    ownerKey: string,
    assetId: string,
    preset: string,
    level: ProceduralLevel,
    trackedKeys: Set<string>,
  ): ArtifactMaterials {
    const key = `${assetId}|${preset}|${level}`;
    let entry = this.materials.get(key);
    if (!entry) {
      entry = {
        bundle: createArtifactMaterials({
          id: `${assetId}:${preset}`,
          role: MATERIAL_ROLES.plant,
          assetId,
          preset,
          level,
        }),
        owners: new Set(),
      };
      this.materials.set(key, entry);
    }
    entry.owners.add(ownerKey);
    trackedKeys.add(key);
    return entry.bundle;
  }

  /** 释放 owner 不再引用的共享键：引用计数归零才 dispose（跨 owner 共享保活）。 */
  private releaseOwnerKeys(
    ownerKey: string,
    oldGeometryKeys: ReadonlySet<string>,
    keepGeometryKeys: ReadonlySet<string>,
    oldMaterialKeys: ReadonlySet<string>,
    keepMaterialKeys: ReadonlySet<string>,
  ): void {
    for (const key of oldGeometryKeys) {
      if (keepGeometryKeys.has(key)) continue;
      const entry = this.geometries.get(key);
      if (!entry) continue;
      entry.owners.delete(ownerKey);
      if (entry.owners.size === 0) {
        entry.geometry.dispose();
        this.geometries.delete(key);
      }
    }
    for (const key of oldMaterialKeys) {
      if (keepMaterialKeys.has(key)) continue;
      const entry = this.materials.get(key);
      if (!entry) continue;
      entry.owners.delete(ownerKey);
      if (entry.owners.size === 0) {
        entry.bundle.dispose();
        this.materials.delete(key);
      }
    }
  }
}
