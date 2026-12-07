import * as THREE from 'three';
import type { GeneratedArtifact, OwnerRef } from '../domain/generation';
import { renderGeometryOf } from '../domain/generation';
import { geometryDataToBuffer } from '../assets/geometryData';
import { createArtifactMaterials, type ArtifactMaterials } from '../assets/materialRegistry';
import { CAMERA_CULL_FLOOR_FACTOR, InstancedPool } from '../instancing/instancedPool';
import type { Chunk } from '../instancing/chunkGrid';

/**
 * 按 owner 局部更新生成内容：每个 owner 一个 Group（挂在其所属图层，由
 * `resolveParent` 决定——region→layer-regions、path-network→layer-paths），
 * `apply` 先在旧画面之外构建全部新对象（构建失败保留旧画面），成功后原子
 * 替换并释放旧 geometry、material、texture 与实例缓冲。soil/paving/grass
 * 顶面 Mesh 标记 `userData.supportSurface` 供后续资产落面使用；独立资产 plant
 * artifact 仍逐个 InstancedMesh。
 *
 * Task 3 Step 4 分块接线：散布产物（scatter 实例表，由 generationController
 * 组块）经 {@link InstancedPool} 渲染——块级 frustum＋距离裁剪与 LOD 距离
 * 切换带滞后（`frameUpdate` 每帧驱动，挂视口 onFrame）；块组挂 owner Group
 * 内随图层显隐。
 */

interface OwnedObject {
  object: THREE.Mesh | THREE.InstancedMesh;
  bundle: ArtifactMaterials;
}

interface OwnerEntry {
  group: THREE.Group;
  items: OwnedObject[];
}

/** owner kind → 所属图层 Group 的解析器（生成内容随图层显隐）。 */
export type OwnerParentResolver = (owner: OwnerRef) => THREE.Object3D;

const ownerKey = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

function buildArtifactObject(artifact: GeneratedArtifact): OwnedObject {
  // Task 3 LOD 契约：多档 artifact 几何只经 lods 承载——渲染取最高实含档
  // （缺档就近向较高质量档回退不报错），材质描述符 level＝实际渲染档；
  // 单几何 artifact（表面/构造类）无档位标量。分块距离切档归 instancing 层。
  const render = renderGeometryOf(artifact);
  if (!render) throw new Error(`artifact ${artifact.id} 既无 geometry 也无 lods 档位`);
  const geometry = geometryDataToBuffer(render.geometry);
  const bundle = createArtifactMaterials({
    id: artifact.id,
    role: artifact.role,
    assetId: artifact.assetId,
    preset: artifact.preset,
    level: render.level,
  });
  if (artifact.role === 'plant') {
    const instances = artifact.instances ?? new Float32Array(0);
    const count = instances.length / 16;
    const mesh = new THREE.InstancedMesh(geometry, bundle.materials, Math.max(count, 1));
    mesh.instanceMatrix = new THREE.InstancedBufferAttribute(instances, 16);
    mesh.count = count;
    mesh.castShadow = true;
    if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
    // 实例分布远大于单株几何包络，禁用视锥剔除避免整组误裁。
    mesh.frustumCulled = false;
    return { object: mesh, bundle };
  }
  // 单材质且几何无材质组时直接传材质本体：three 对「材质数组」按组逐段绘制，
  // 无组＝零绘制（Task 4 水面实测定档）；盆体/草皮等自带全区间组不受影响。
  const surfaceMaterial = bundle.materials.length === 1 && geometry.groups.length === 0
    ? bundle.materials[0]
    : bundle.materials;
  const mesh = new THREE.Mesh(geometry, surfaceMaterial);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  // 带 alpha 裁切卡的构造体（Task 8 绿篱叶卡）：深度材质按卡形状裁切阴影。
  if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
  // 草皮（Task 4）与土壤/铺装同为落面支撑；半透明水面（Task 4）不投阴影
  // （盆体已投），避免水面以不透明剪影把盆底整片压暗。
  if (artifact.role === 'soil' || artifact.role === 'paving' || artifact.role === 'grass') {
    mesh.userData.supportSurface = true;
  }
  if (artifact.role === 'water') {
    mesh.castShadow = false;
  }
  return { object: mesh, bundle };
}

function disposeOwnedObject(item: OwnedObject): void {
  const object = item.object;
  if ((object as THREE.InstancedMesh).isInstancedMesh) {
    (object as THREE.InstancedMesh).dispose();
  }
  object.geometry.dispose();
  item.bundle.dispose();
}

export class SceneReconciler {
  private readonly entries = new Map<string, OwnerEntry>();
  private readonly resolveParent: OwnerParentResolver;
  /**
   * 分块实例池（Task 3）：散布产物块级裁剪与 LOD 切档；按 owner 局部替换。编辑器实例池打开随相机的裁剪保底
   * （`CAMERA_CULL_FLOOR_FACTOR`）：改小场地时机位不换、或从默认机位拉远时，场地里的植物不再被整片裁掉。
   */
  private readonly pool = new InstancedPool({ cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR });
  private disposed = false;

  constructor(parent: THREE.Object3D | OwnerParentResolver) {
    this.resolveParent = typeof parent === 'function' ? parent : () => parent;
  }

  /**
   * 原子替换该 owner 的生成内容；构建抛错时旧 Group 保持不动。散布产物
   * （scatter artifact）不进逐个渲染——由 `chunks`（控制器组块）经 InstancedPool
   * 建 InstancedMesh；scatter artifact 存在而 chunks 为空＝组块缺口，显式报错。
   */
  apply(owner: OwnerRef, artifacts: GeneratedArtifact[], chunks: readonly Chunk[] = []): void {
    if (this.disposed) return;
    const scatterCount = artifacts.filter((artifact) => artifact.scatter === true).length;
    if (scatterCount > 0 && chunks.length === 0) {
      throw new Error(`owner ${ownerKey(owner)} 有 ${scatterCount} 个散布 artifact 但未提供分块`);
    }
    const items: OwnedObject[] = [];
    try {
      for (const artifact of artifacts) {
        if (artifact.scatter === true) continue;
        items.push(buildArtifactObject(artifact));
      }
    } catch (cause) {
      for (const item of items) disposeOwnedObject(item);
      throw cause;
    }
    const key = ownerKey(owner);
    let entry = this.entries.get(key);
    if (!entry) {
      const group = new THREE.Group();
      group.name = `generated:${key}`;
      group.userData.owner = { kind: owner.kind, id: owner.id };
      this.resolveParent(owner).add(group);
      entry = { group, items: [] };
      this.entries.set(key, entry);
    }
    // 先同步分块池（自身原子：失败保留旧块），再替换逐个对象——两者都成功才换画面；
    // 池同步失败时新 items 尚未上屏，就地释放，旧画面（items 与池）保持不动。
    try {
      this.pool.sync(owner, chunks, entry.group);
    } catch (cause) {
      for (const item of items) disposeOwnedObject(item);
      throw cause;
    }
    for (const item of entry.items) {
      entry.group.remove(item.object);
      disposeOwnedObject(item);
    }
    for (const item of items) entry.group.add(item.object);
    entry.items = items;
  }

  /** 每帧驱动块级裁剪与 LOD 切档（挂视口渲染循环；只影响渲染不影响数据）。 */
  frameUpdate(camera: THREE.Camera): void {
    this.pool.update(camera);
  }

  /**
   * 改实例池的块级距离裁剪半径（只影响渲染）：Viewport 在挂载时与场地尺寸变化时按
   * `siteCullDistance(project.site)` 调用，与快照 `lodStrategy.cullDistance` 同一函数。池开着随相机的
   * 保底，实际生效的半径是这个值与「相机到原点距离 × CAMERA_CULL_FLOOR_FACTOR」的较大者。
   */
  setCullDistance(distance: number): void {
    this.pool.setCullDistance(distance);
  }

  /** 移除该 owner 的生成 Group 并释放资源（区域删除/回到中性轮廓）。 */
  remove(owner: OwnerRef): void {
    const entry = this.entries.get(ownerKey(owner));
    if (!entry) return;
    this.pool.remove(owner);
    entry.group.parent?.remove(entry.group);
    for (const item of entry.items) disposeOwnedObject(item);
    entry.group.clear();
    this.entries.delete(ownerKey(owner));
  }

  /**
   * 只替换该 owner 已渲染 InstancedMesh 的实例矩阵（Task 7 资产变换主线程投影）：
   * 不重建 geometry / material；长度不匹配（多实例植物分组）时忽略——该方法
   * 仅服务单实例资产 owner。
   */
  updateInstances(owner: OwnerRef, instances: Float32Array): void {
    const entry = this.entries.get(ownerKey(owner));
    if (!entry) return;
    for (const item of entry.items) {
      const instanced = item.object as THREE.InstancedMesh;
      if (!instanced.isInstancedMesh) continue;
      const array = instanced.instanceMatrix.array as Float32Array;
      if (array.length !== instances.length) continue;
      array.set(instances);
      instanced.instanceMatrix.needsUpdate = true;
    }
  }

  /** 供诊断/拾取读取该 owner 的生成 Group（不转移所有权）。 */
  getOwnerGroup(owner: OwnerRef): THREE.Group | undefined {
    return this.entries.get(ownerKey(owner))?.group;
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.pool.dispose();
    for (const entry of this.entries.values()) {
      entry.group.parent?.remove(entry.group);
      for (const item of entry.items) disposeOwnedObject(item);
      entry.group.clear();
    }
    this.entries.clear();
  }
}
