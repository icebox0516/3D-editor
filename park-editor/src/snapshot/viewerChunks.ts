import * as THREE from 'three';
import { PROCEDURAL_LEVEL_ORDER, type ProceduralLevel } from '../assets/types';
import { createArtifactMaterials, type ArtifactMaterials } from '../assets/materialRegistry';
// 材质角色单源（Task 4）：ZIP 闭包内经零依赖叶子消费（materialRegistry 同源注释）。
import { MATERIAL_ROLES } from '../domain/materialRole';

/**
 * 快照 v2 分块 LOD 运行时（Task 3 Step 7）：消费查看器快照携带的分块实例表，
 * 按同一策略（manifest `lodStrategy`，builder 写自编辑器 InstancedPool 常量）
 * 组块、距离切档（带滞后）与块级 frustum＋距离裁剪——语义与编辑器
 * `InstancedPool` 逐位对齐（`tests/unit/snapshot.test.ts` 以同距离序列做逐步
 * 等价锁定）。距离裁剪的实际半径还带一道随相机的保底（{@link VIEWER_CAMERA_CULL_FLOOR_FACTOR}，
 * 与编辑器实例池同值同算式；manifest 不变）。切档只换 geometry/material：mesh 对象、实例矩阵与块数据不动
 * （实例业务 ID 稳定）；裁剪只改可见性，不影响数据。
 *
 * 本模块会被原样打进查看器 ZIP（viewerZip RAW_SOURCES），故只允许依赖 three
 * 与 `src/assets`（ZIP 内既有闭包）；禁止 import 编辑器 domain/instancing 模块。
 */

/** 快照 v2 分块实例源输入（模板加载器从 manifest 二进制重建）。 */
export interface ViewerChunkSource {
  /** 实例源 id（`plant:assetId:preset:seed`——多档＝单实例源）。 */
  sourceId: string;
  assetId: string;
  preset: string;
  /** 实含档位几何表（快照只记实含档；缺档不冒充）。 */
  geometries: Partial<Record<ProceduralLevel, THREE.BufferGeometry>>;
  /** 本块实例矩阵切片（4×4 列主序连排，每实例 16 个 float）。 */
  matrices: Float32Array;
}

/** 快照 v2 空间块（manifest ChunkEntry 的运行时形态）。 */
export interface ViewerChunk {
  id: string;
  center: readonly [number, number, number];
  radius: number;
  sources: ViewerChunkSource[];
}

/** 查看器切档/裁剪策略（manifest lodStrategy；值与编辑器 InstancedPool 常量一致）。 */
export interface ViewerChunkStrategy {
  levelEnterDistances: Partial<Record<ProceduralLevel, number>>;
  hysteresisFactor: number;
  cullDistance: number;
}

/**
 * 随相机的裁剪保底系数（查看器侧）：与编辑器 InstancedPool 的 CAMERA_CULL_FLOOR_FACTOR 同值、同一算式——
 * 实际生效的裁剪半径＝max(manifest cullDistance, 相机到场地中心（世界原点）的距离 × 本系数)。本模块随导出包
 * 进查看器、不得 import 编辑器 instancing 模块，系数在这里另写一份，单测锁两侧同值。理由见编辑器侧注释
 * （500×500 默认机位 1.3×613≈797 m < 1886 m，默认画面不变；旧工程 53 m 机位 1.3×53≈69 m < 400 m；相机很远时
 * 保证场地远角不被裁）。
 */
export const VIEWER_CAMERA_CULL_FLOOR_FACTOR = 1.3;

/** 查看器分块运行时的构造选项（不进 manifest：开关在代码里，manifest 格式不变）。 */
export interface ViewerChunkOptions {
  /**
   * 随相机的裁剪保底：缺省开——查看器是本运行时唯一的消费方，模板构造处只传 manifest 策略。传 false 关闭＝
   * 只按 manifest 的 cullDistance 裁剪（与引入保底之前逐位相同）。
   */
  cameraCullFloor?: boolean;
}

export interface ViewerChunkStats {
  chunks: number;
  instancedMeshes: number;
  /** 数据侧实例总数（与裁剪/切档无关）。 */
  instances: number;
  visibleChunks: number;
  frustumCulledChunks: number;
  distanceCulledChunks: number;
  /** 各当前档位的 chunk 数（含被裁剪块）。 */
  levelHistogram: Record<ProceduralLevel, number>;
  sharedGeometries: number;
  sharedMaterialBundles: number;
}

/**
 * 档位回退（与编辑器 InstancedPool.resolveRenderLevel 同一规则）：可用档中
 * 质量不低于目标档的最近者；目标档高于全部可用档时取可用档中质量最高档
 * （缺档就近向较高质量档回退不报错）。
 */
export function resolveViewerLevel(
  available: readonly ProceduralLevel[],
  target: ProceduralLevel,
): ProceduralLevel | undefined {
  const targetQuality = PROCEDURAL_LEVEL_ORDER.indexOf(target);
  let chosen: ProceduralLevel | undefined;
  for (const level of PROCEDURAL_LEVEL_ORDER) {
    if (available.includes(level) && PROCEDURAL_LEVEL_ORDER.indexOf(level) <= targetQuality) {
      chosen = level;
    }
  }
  return chosen ?? PROCEDURAL_LEVEL_ORDER.find((level) => available.includes(level));
}

interface SourceRuntime {
  mesh: THREE.InstancedMesh;
  /** 源几何表（切档时按档取用；同 (sourceId,level) 实例经 geometryFor 全局共享）。 */
  geometries: Partial<Record<ProceduralLevel, THREE.BufferGeometry>>;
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
  sources: SourceRuntime[];
}

/**
 * 查看器分块 LOD 运行时。`add(chunk, parent)` 把一块挂入图层组（每实例源恰一组
 * InstancedMesh；几何按 (sourceId,level) 共享、材质按 (assetId,preset,level) 共享
 * 〔N025〕）；`update(camera)` 每帧执行块级裁剪与切档；`dispose()` 全量释放。
 * 距离裁剪按 manifest 的 cullDistance 与随相机的保底（{@link VIEWER_CAMERA_CULL_FLOOR_FACTOR}）取大，
 * 与编辑器实例池同一算式。
 */
export class ViewerChunkRuntime {
  private readonly levelEnterDistances: Partial<Record<ProceduralLevel, number>>;
  private readonly hysteresisFactor: number;
  private readonly cullDistance: number;
  /** 随相机的裁剪保底系数（米／米）；null＝关闭。 */
  private readonly cameraCullFloorFactor: number | null;
  /** 最近一次 {@link update} 实际生效的裁剪半径（米）：保底关闭时恒等于 {@link cullDistance}。 */
  private effectiveCull: number;
  private readonly chunks = new Map<string, ChunkRuntime>();
  private readonly geometries = new Map<string, THREE.BufferGeometry>();
  private readonly materials = new Map<string, ArtifactMaterials>();
  private disposed = false;

  private readonly frustum = new THREE.Frustum();
  private readonly viewProjection = new THREE.Matrix4();
  private readonly cameraPosition = new THREE.Vector3();

  constructor(strategy: ViewerChunkStrategy, options: ViewerChunkOptions = {}) {
    this.levelEnterDistances = { ...strategy.levelEnterDistances };
    this.hysteresisFactor = strategy.hysteresisFactor;
    this.cullDistance = strategy.cullDistance;
    this.cameraCullFloorFactor = options.cameraCullFloor === false ? null : VIEWER_CAMERA_CULL_FLOOR_FACTOR;
    this.effectiveCull = this.cullDistance;
  }

  /** 诊断/测试：最近一次 `update` 实际生效的裁剪半径（米；还没 update 过＝manifest 的 cullDistance）。 */
  get effectiveCullDistance(): number {
    return this.effectiveCull;
  }

  /** 挂载一块（同 id 重复添加先释放旧块再建新）。 */
  add(chunk: ViewerChunk, parent: THREE.Object3D): void {
    if (this.disposed) return;
    this.removeChunk(chunk.id);
    const group = new THREE.Group();
    group.name = `chunk:${chunk.id}`;
    const sources: SourceRuntime[] = [];
    // 初始档取最高质量档（首次 update 前的缺省；随即被距离状态机校正）。
    const initialLevel: ProceduralLevel = 'high';
    for (const source of chunk.sources) {
      const available = PROCEDURAL_LEVEL_ORDER.filter((level) => source.geometries[level] !== undefined);
      const renderedLevel = resolveViewerLevel(available, initialLevel);
      if (!renderedLevel) {
        throw new Error(`查看器分块 ${chunk.id} 实例源 ${source.sourceId} 无任何可用档位`);
      }
      const mesh = new THREE.InstancedMesh(
        this.geometryFor(source.sourceId, renderedLevel, source.geometries[renderedLevel]!),
        this.materialsFor(source.assetId, source.preset, renderedLevel).materials,
        source.matrices.length / 16,
      );
      mesh.instanceMatrix = new THREE.InstancedBufferAttribute(source.matrices, 16);
      mesh.count = source.matrices.length / 16;
      mesh.castShadow = true;
      // 裁剪在块级（chunk group.visible）；单 mesh 视锥剔除禁用防整组误裁。
      mesh.frustumCulled = false;
      const bundle = this.materials.get(`${source.assetId}|${source.preset}|${renderedLevel}`)!;
      if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
      mesh.name = source.sourceId;
      mesh.userData = {
        chunkId: chunk.id,
        sourceId: source.sourceId,
        assetId: source.assetId,
        preset: source.preset,
        level: renderedLevel,
      };
      group.add(mesh);
      sources.push({ mesh, geometries: source.geometries, available, renderedLevel });
    }
    parent.add(group);
    this.chunks.set(chunk.id, {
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
    });
  }

  /** 每帧更新：块级 frustum＋距离裁剪、LOD 距离切换（带滞后，同编辑器策略）。 */
  update(camera: THREE.Camera): void {
    if (this.disposed) return;
    camera.updateMatrixWorld();
    this.cameraPosition.setFromMatrixPosition(camera.matrixWorld);
    // 实际生效的裁剪半径：manifest 半径与随相机的保底（相机到世界原点的距离 × 系数）取大。保底关闭时就是
    // cullDistance 本身——与引入保底之前逐位相同（同编辑器 InstancedPool.update）。
    this.effectiveCull = this.cameraCullFloorFactor === null
      ? this.cullDistance
      : Math.max(this.cullDistance, this.cameraCullFloorFactor * this.cameraPosition.length());
    this.viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.viewProjection);
    for (const chunk of this.chunks.values()) this.updateChunk(chunk);
  }

  /** 诊断/测试：当前块渲染档位（无该块返回 undefined）。 */
  levelOf(chunkId: string): ProceduralLevel | undefined {
    return this.chunks.get(chunkId)?.level;
  }

  stats(): ViewerChunkStats {
    const stats: ViewerChunkStats = {
      chunks: this.chunks.size,
      instancedMeshes: 0,
      instances: 0,
      visibleChunks: 0,
      frustumCulledChunks: 0,
      distanceCulledChunks: 0,
      levelHistogram: { high: 0, mid: 0, low: 0 },
      sharedGeometries: this.geometries.size,
      sharedMaterialBundles: this.materials.size,
    };
    for (const chunk of this.chunks.values()) {
      stats.levelHistogram[chunk.level] += 1;
      if (chunk.visible) stats.visibleChunks += 1;
      if (chunk.frustumCulled) stats.frustumCulledChunks += 1;
      if (chunk.distanceCulled) stats.distanceCulledChunks += 1;
      for (const source of chunk.sources) {
        stats.instancedMeshes += 1;
        stats.instances += source.mesh.count;
      }
    }
    return stats;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const chunkId of [...this.chunks.keys()]) this.removeChunk(chunkId);
    for (const geometry of this.geometries.values()) geometry.dispose();
    this.geometries.clear();
    for (const bundle of this.materials.values()) bundle.dispose();
    this.materials.clear();
  }

  // ── 内部 ─────────────────────────────────────────────────────────────────

  private removeChunk(chunkId: string): void {
    const chunk = this.chunks.get(chunkId);
    if (!chunk) return;
    chunk.group.parent?.remove(chunk.group);
    for (const source of chunk.sources) source.mesh.dispose();
    this.chunks.delete(chunkId);
  }

  private updateChunk(chunk: ChunkRuntime): void {
    const distance = Math.max(
      0,
      this.cameraPosition.distanceTo(chunk.sphere.center) - chunk.sphere.radius,
    );
    chunk.frustumCulled = !this.frustum.intersectsSphere(chunk.sphere);
    chunk.distanceCulled = distance > this.effectiveCull;
    chunk.visible = !chunk.frustumCulled && !chunk.distanceCulled;
    chunk.level = this.stepLevel(chunk.level, distance);
    for (const source of chunk.sources) {
      const resolved = resolveViewerLevel(source.available, chunk.level);
      if (!resolved || resolved === source.renderedLevel) continue;
      // 切档只换 geometry/material：mesh 对象与实例矩阵不动（业务 ID 稳定）。
      source.mesh.geometry = this.geometryFor(
        String(source.mesh.userData.sourceId),
        resolved,
        source.geometries[resolved]!,
      );
      const bundle = this.materialsFor(String(source.mesh.userData.assetId), String(source.mesh.userData.preset), resolved);
      source.mesh.material = bundle.materials;
      source.mesh.customDepthMaterial = bundle.depthMaterial;
      source.renderedLevel = resolved;
      source.mesh.userData.level = resolved;
    }
    chunk.group.visible = chunk.visible;
  }

  /** 就近向较高质量档切换（进入阈值内立即升档；退出需越过 滞后系数×进入阈值）。 */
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
    sourceId: string,
    level: ProceduralLevel,
    geometry: THREE.BufferGeometry,
  ): THREE.BufferGeometry {
    const key = `${sourceId}|${level}`;
    let shared = this.geometries.get(key);
    if (!shared) {
      shared = geometry;
      this.geometries.set(key, shared);
    }
    return shared;
  }

  private materialsFor(assetId: string, preset: string, level: ProceduralLevel): ArtifactMaterials {
    const key = `${assetId}|${preset}|${level}`;
    let bundle = this.materials.get(key);
    if (!bundle) {
      bundle = createArtifactMaterials({
        id: `${assetId}:${preset}`,
        role: MATERIAL_ROLES.plant,
        assetId,
        preset,
        level,
      });
      this.materials.set(key, bundle);
    }
    return bundle;
  }
}
