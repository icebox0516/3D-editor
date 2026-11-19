import { Plane, Vector3, type Object3D, type Raycaster } from 'three';
import type { Selection } from '../state/editorStore';

function isSelectionOwner(value: unknown): value is Selection {
  if (typeof value !== 'object' || value === null) return false;
  const kind = (value as { kind?: unknown }).kind;
  const id = (value as { id?: unknown }).id;
  return (kind === 'region' || kind === 'path' || kind === 'asset') && typeof id === 'string';
}

/**
 * 沿 parent 链解析 `object.userData.owner`，把派生实例（如花坛里的单株植物）
 * 归属到其所属设计对象；没有 owner 标记的对象返回 null。
 */
export function resolveSelection(object: Object3D | null): Selection | null {
  let cursor: Object3D | null = object;
  while (cursor) {
    const owner = cursor.userData?.owner;
    if (isSelectionOwner(owner)) return owner;
    cursor = cursor.parent;
  }
  return null;
}

/** 地面基准面：空地草坪 y=0（projectBase 地面在同一高度）。 */
const GROUND_PLANE = new Plane(new Vector3(0, 1, 0), 0);

/**
 * 支撑面拾取（计划 Task 7）：射线只接受地面（y=0 基准面）与
 * `userData.supportSurface === true` 的土壤/铺装**顶面**（朝上面），
 * 排除底图、路缘、植物和树冠；在全部有效候选中取最高的构造面锚点。
 * 没有任何有效命中时返回 null。
 */
export function pickSupportSurface(raycaster: Raycaster, roots: Object3D[]): Vector3 | null {
  let best: Vector3 | null = null;
  for (const root of roots) {
    for (const hit of raycaster.intersectObject(root, true)) {
      if (hit.object.userData?.supportSurface !== true) continue;
      if (!hit.face || hit.face.normal.y < 0.5) continue; // 只取朝上顶面。
      if (!best || hit.point.y > best.y) best = hit.point.clone();
    }
  }
  const groundPoint = new Vector3();
  if (raycaster.ray.intersectPlane(GROUND_PLANE, groundPoint)
    && (!best || groundPoint.y > best.y)) {
    best = groundPoint.clone();
  }
  return best;
}
