import * as THREE from 'three';
import type { GeneratedArtifact, GenerateSuccess, OwnerRef } from '../domain/generation';
import type { AssetInstance, ParkProject, PathCategory, Region } from '../domain/project';
import { ASSET_CATALOG } from '../assets/catalog';
import { hedgeOwnerOf } from './generationController';

/**
 * 派生资产整体脱离（计划 Task 12，spec §4.7；2026-11-20 两轮裁定）：
 * 仅整体脱离、不做逐株脱离、不为派生实例建持久身份体系——实例身份只存在于
 * 脱离命令边界：按该 owner 当前实例表稳定序枚举，脱离时为每个独立资产分配
 * 稳定独立 ID；「独立资产↔原派生实例」映射只存在当前编辑会话的撤销/重做
 * 命令中（撤销＝删除独立资产恢复派生态；重做复用原独立 ID，N014 不随保存）。
 */

/** 脱离命令消费的实例表来源（结构化兼容运行时桥的 SnapshotCacheSource）。 */
export interface DetachInstanceSource {
  get(owner: OwnerRef): GenerateSuccess | undefined;
}

/** 脱离目标：区域或路径设计对象（spec §4.7 的「区域或路径」）。 */
export type DetachTarget = { kind: 'region' | 'path'; id: string };

/** 脱离产物即普通独立资产：图层与用户直接放置的资产一致。 */
const DETACHED_ASSET_LAYER_ID = 'layer-assets';

/**
 * 脱离枚举谓词：散布实例表 artifact（与生成链 scatter 消费同一标记；身份字段
 * 齐备才可脱离——`seed` 是重建同形态几何的前提，缺失不冒充）。
 */
function isDetachSource(artifact: GeneratedArtifact): boolean {
  return artifact.scatter === true
    && artifact.assetId !== undefined
    && artifact.preset !== undefined
    && artifact.seed !== undefined
    && artifact.instances !== undefined;
}

/**
 * 按该 owner 当前实例表稳定序枚举派生实例 → 独立资产：
 * - 顺序＝缓存 artifacts 数组序 × 实例矩阵序（确定性生成下同源恒等）；
 * - 世界变换逐位保留（实例矩阵分解为 position/rotationY/等比 scale）；
 * - 形态身份保留（assetId/preset/seed 原样转独立资产——重建同几何）；
 * - 名称带来源（`<资产名>（脱离自<设计源名>）`）、图层与独立资产一致；
 * - 稳定独立 ID 在脱离时一次性分配（重做复用由命令补丁承载，不重新分配）。
 */
export function enumerateDetachAssets(
  success: GenerateSuccess | undefined,
  sourceName: string,
): AssetInstance[] {
  if (!success) return [];
  const assets: AssetInstance[] = [];
  const position = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scaleVector = new THREE.Vector3();
  for (const artifact of success.artifacts) {
    if (!isDetachSource(artifact)) continue;
    const label = ASSET_CATALOG.find((entry) => entry.id === artifact.assetId)?.label
      ?? artifact.assetId!;
    const name = `${label}（脱离自${sourceName}）`;
    const matrices = artifact.instances!;
    for (let offset = 0; offset + 16 <= matrices.length; offset += 16) {
      const matrix = new THREE.Matrix4();
      for (let element = 0; element < 16; element += 1) {
        matrix.elements[element] = matrices[offset + element]!;
      }
      matrix.decompose(position, quaternion, scaleVector);
      assets.push({
        id: crypto.randomUUID(),
        kind: 'asset',
        assetId: artifact.assetId!,
        name,
        preset: artifact.preset!,
        seed: artifact.seed!,
        layerId: DETACHED_ASSET_LAYER_ID,
        position: [position.x, position.y, position.z],
        rotationY: 2 * Math.atan2(quaternion.y, quaternion.w),
        scale: scaleVector.x,
      });
    }
  }
  return assets;
}

/** 散布派生资产的路径 owner：仅 organic-band 绿篱带散布资产（wall/road 无派生资产层）。 */
export function detachOwnerOfPath(path: { id: string; category: PathCategory }): OwnerRef | null {
  return path.category === 'hedge' ? hedgeOwnerOf(path.id) : null;
}

/** 路径类别显示名（与场景树路径节点同一命名口径：类别＋类别内序号）。 */
const PATH_CATEGORY_LABELS: Record<PathCategory, string> = { road: '道路', wall: '围墙', hedge: '绿篱' };

/** 脱离目标的显示名（名称带来源用）：区域用其名；路径按场景树同口径命名。 */
export function detachSourceNameOf(
  objects: { regions: readonly Region[]; paths: ReadonlyArray<{ id: string; category: PathCategory }> },
  target: DetachTarget,
): string | null {
  if (target.kind === 'region') {
    return objects.regions.find((region) => region.id === target.id)?.name ?? null;
  }
  const path = objects.paths.find((entry) => entry.id === target.id);
  if (!path) return null;
  const label = PATH_CATEGORY_LABELS[path.category];
  const ordinal = objects.paths.filter((entry) => entry.category === path.category)
    .findIndex((entry) => entry.id === target.id) + 1;
  return `${label} ${ordinal}`;
}

/** 设计源的脱离 owner（实例表来源）：region→区域 owner；path→绿篱 owner（无派生层为 null）。 */
export function detachOwnerOf(project: ParkProject, target: DetachTarget): OwnerRef | null {
  if (target.kind === 'region') {
    return project.regions.some((region) => region.id === target.id)
      ? { kind: 'region', id: target.id }
      : null;
  }
  const path = project.paths.find((entry) => entry.id === target.id);
  return path ? detachOwnerOfPath(path) : null;
}
