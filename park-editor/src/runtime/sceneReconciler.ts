import * as THREE from 'three';
import type { GeneratedArtifact, OwnerRef } from '../domain/generation';
import { geometryDataToBuffer } from '../assets/geometryData';
import { createArtifactMaterials, type ArtifactMaterials } from '../assets/materialRegistry';

/**
 * 按 owner 局部更新生成内容：每个 owner 一个 Group（挂在其所属图层，由
 * `resolveParent` 决定——region→layer-regions、path-network→layer-paths），
 * `apply` 先在旧画面之外构建全部新对象（构建失败保留旧画面），成功后原子
 * 替换并释放旧 geometry、material、texture 与实例缓冲。植物按实例矩阵渲染
 * 为 InstancedMesh，soil/paving 顶面 Mesh 标记 `userData.supportSurface`
 * 供后续资产落面使用。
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
  const geometry = geometryDataToBuffer(artifact.geometry);
  const bundle = createArtifactMaterials({
    id: artifact.id,
    role: artifact.role,
    assetId: artifact.assetId,
    preset: artifact.preset,
    level: artifact.level,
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
  const mesh = new THREE.Mesh(geometry, bundle.materials);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (artifact.role === 'soil' || artifact.role === 'paving') {
    mesh.userData.supportSurface = true;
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
  private disposed = false;

  constructor(parent: THREE.Object3D | OwnerParentResolver) {
    this.resolveParent = typeof parent === 'function' ? parent : () => parent;
  }

  /** 原子替换该 owner 的生成内容；构建抛错时旧 Group 保持不动。 */
  apply(owner: OwnerRef, artifacts: GeneratedArtifact[]): void {
    if (this.disposed) return;
    const items: OwnedObject[] = [];
    try {
      for (const artifact of artifacts) items.push(buildArtifactObject(artifact));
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
    for (const item of entry.items) {
      entry.group.remove(item.object);
      disposeOwnedObject(item);
    }
    for (const item of items) entry.group.add(item.object);
    entry.items = items;
  }

  /** 移除该 owner 的生成 Group 并释放资源（区域删除/回到中性轮廓）。 */
  remove(owner: OwnerRef): void {
    const entry = this.entries.get(ownerKey(owner));
    if (!entry) return;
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
    for (const entry of this.entries.values()) {
      entry.group.parent?.remove(entry.group);
      for (const item of entry.items) disposeOwnedObject(item);
      entry.group.clear();
    }
    this.entries.clear();
  }
}
