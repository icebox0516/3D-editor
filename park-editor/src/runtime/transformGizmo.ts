import * as THREE from 'three';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import type { FieldPatch, SemanticCommand } from '../domain/commands';
import type { AssetInstance, ParkProject, Vec2 } from '../domain/project';
import { composeAssetMatrix } from '../generation/generationController';
import { ASSET_SCALE_MAX, ASSET_SCALE_MIN } from '../state/editorStore';
import type { Selection, ToolId } from '../state/editorStore';
import { enableOverlayPicking, markViewportOverlay } from './viewportOverlay';

/** 资产设计源 → 实例矩阵（与生成链投影同一公式）。 */
function instanceMatrixOf(asset: AssetInstance): Float32Array {
  const instances = new Float32Array(16);
  composeAssetMatrix(asset).toArray(instances);
  return instances;
}

/**
 * 变换提交（计划 Task 2 Step 1/4）：gizmo 一次拖拽在 mouseUp 提交一条整体变换命令。
 *
 * 数据面约束：
 * - 区域/路径只接受整体移动/绕锚点旋转/等比缩放——缩放 delta 只有单一 `factor`
 *   （非等比在类型面不可表达），gizmo 运行时再以 {@link normalizeProxyScale}
 *   把任何非等比代理缩放规整回等比（统一模式双保险）；
 * - 旋转/缩放锚点＝对象包围盒底面中心（区域/路径＝轮廓包围盒中心、y=0）；
 * - 独立资产直接变换：position/rotationY/scale 三变换齐备，scale clamp 0.1–10；
 * - 参考底图 `locked=true` 时命令不可达（gizmo 不挂接之外的数据面兜底）；
 * - delta 为增量语义；同一手势（coalesceKey）的连续提交经既有 coalesceCommands 合并。
 */

export type TransformMode = 'translate' | 'rotate' | 'scale';

export type TransformTarget =
  | { kind: 'region'; id: string }
  | { kind: 'path'; id: string }
  | { kind: 'asset'; id: string }
  | { kind: 'reference-image' };

/** 世界系增量：offset 平移 / angleY 绕世界 Y 的旋转角 / factor 等比因子。 */
export interface TranslateDelta { type: 'translate'; offset: [number, number, number] }
export interface RotateDelta { type: 'rotate'; angleY: number; anchor: [number, number, number] }
/** 等比缩放：只有单一 factor，无逐轴字段（区域/路径非等比不可达）。 */
export interface ScaleDelta { type: 'scale'; factor: number; anchor: [number, number, number] }
export type TransformDelta = TranslateDelta | RotateDelta | ScaleDelta;

/** 区域/路径等比缩放因子护栏：避免退化轮廓（面积归零/爆表）。 */
const OUTLINE_SCALE_MIN = 0.01;
const OUTLINE_SCALE_MAX = 1000;

const TRANSFORM_LABELS = {
  region: { translate: '移动区域', rotate: '旋转区域', scale: '缩放区域' },
  path: { translate: '移动道路', rotate: '旋转道路', scale: '缩放道路' },
  asset: { translate: '移动资产', rotate: '旋转资产', scale: '缩放资产' },
  'reference-image': { translate: '移动底图', rotate: '旋转底图', scale: '缩放底图' },
} as const;

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

function validOffset(offset: [number, number, number]): boolean {
  return offset.every(isFiniteNumber);
}

/** gizmo 统一模式：把代理缩放规整回等比（x 分量；非正/非有限回退 1）。 */
export function normalizeProxyScale(scale: THREE.Vector3): THREE.Vector3 {
  const uniform = isFiniteNumber(scale.x) && scale.x > 1e-6 ? scale.x : 1;
  return scale.set(uniform, uniform, uniform);
}

/** 设计面 2D 包围盒中心（区域/路径的旋转/缩放锚点，世界 y=0）。 */
export function outlineAnchorWorld(points: ReadonlyArray<Vec2>): THREE.Vector3 {
  const box = points.reduce(
    (acc, point) => ({
      minX: Math.min(acc.minX, point.x), maxX: Math.max(acc.maxX, point.x),
      minY: Math.min(acc.minY, point.y), maxY: Math.max(acc.maxY, point.y),
    }),
    { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
  );
  return new THREE.Vector3((box.minX + box.maxX) / 2, 0, -(box.minY + box.maxY) / 2);
}

function transformOutline(
  points: ReadonlyArray<Vec2>,
  delta: TransformDelta,
): Vec2[] | null {
  if (points.length === 0) return null;
  if (delta.type === 'translate') {
    // 世界 offset (dx, dy, dz) ⇒ 设计 (dx, -dz)；轮廓是平面数据，dy 不进设计源。
    const dx = delta.offset[0];
    const dy = -delta.offset[2];
    return points.map((point) => ({ x: point.x + dx, y: point.y + dy }));
  }
  const anchorX = delta.anchor[0];
  const anchorY = -delta.anchor[2];
  if (delta.type === 'rotate') {
    const cos = Math.cos(delta.angleY);
    const sin = Math.sin(delta.angleY);
    return points.map((point) => {
      const dx = point.x - anchorX;
      const dy = point.y - anchorY;
      return { x: anchorX + dx * cos - dy * sin, y: anchorY + dx * sin + dy * cos };
    });
  }
  const factor = Math.min(OUTLINE_SCALE_MAX, Math.max(OUTLINE_SCALE_MIN, delta.factor));
  return points.map((point) => ({
    x: anchorX + (point.x - anchorX) * factor,
    y: anchorY + (point.y - anchorY) * factor,
  }));
}

/**
 * 纯命令构建：由当前项目、目标与增量产出一条语义命令；目标缺失、数值非法、
 * 底图锁定或零位移时返回 null（不产生撤销记录）。
 */
export function buildTransformCommand(
  project: ParkProject,
  target: TransformTarget,
  delta: TransformDelta,
  gestureId: string,
): SemanticCommand | null {
  if (!delta || !gestureId) return null;
  if (delta.type === 'translate' && !validOffset(delta.offset)) return null;
  if (delta.type === 'rotate' && !isFiniteNumber(delta.angleY)) return null;
  if (delta.type === 'scale' && !(isFiniteNumber(delta.factor) && delta.factor > 0)) return null;

  const mode = delta.type;
  const labels = TRANSFORM_LABELS[target.kind];
  const patches: FieldPatch[] = [];

  if (target.kind === 'region' || target.kind === 'path') {
    const index = target.kind === 'region'
      ? project.regions.findIndex((entry) => entry.id === target.id)
      : project.paths.findIndex((entry) => entry.id === target.id);
    if (index < 0) return null;
    const source = target.kind === 'region'
      ? project.regions[index]!.outline
      : project.paths[index]!.points;
    const next = transformOutline(source, delta);
    if (!next) return null;
    const field = target.kind === 'region' ? 'outline' : 'points';
    let changed = false;
    for (const [vertex, before] of source.entries()) {
      const after = next[vertex]!;
      if (before.x === after.x && before.y === after.y) continue;
      changed = true;
      patches.push({
        path: [target.kind === 'region' ? 'regions' : 'paths', index, field, vertex],
        before,
        after,
      });
    }
    if (!changed) return null;
    return {
      id: crypto.randomUUID(), label: labels[mode], coalesceKey: gestureId,
      scope: { kind: target.kind, id: target.id }, patches,
    };
  }

  if (target.kind === 'asset') {
    const index = project.assets.findIndex((entry) => entry.id === target.id);
    if (index < 0) return null;
    const asset = project.assets[index]!;
    if (delta.type === 'translate') {
      const after: [number, number, number] = [
        asset.position[0] + delta.offset[0],
        asset.position[1] + delta.offset[1],
        asset.position[2] + delta.offset[2],
      ];
      if (after.every((value, axis) => value === asset.position[axis])) return null;
      patches.push({ path: ['assets', index, 'position'], before: asset.position, after });
    } else if (delta.type === 'rotate') {
      const after = asset.rotationY + delta.angleY;
      if (after === asset.rotationY) return null;
      patches.push({ path: ['assets', index, 'rotationY'], before: asset.rotationY, after });
    } else {
      const after = Math.min(ASSET_SCALE_MAX, Math.max(ASSET_SCALE_MIN, asset.scale * delta.factor));
      if (after === asset.scale) return null;
      patches.push({ path: ['assets', index, 'scale'], before: asset.scale, after });
    }
    return {
      id: crypto.randomUUID(), label: labels[mode], coalesceKey: gestureId,
      scope: { kind: 'asset', id: target.id }, patches,
    };
  }

  // 参考底图：locked 时底图手势（拖动/缩放/旋转）全部禁用（计划 Task 2 Step 3）。
  const reference = project.referenceImage;
  if (!reference || reference.locked) return null;
  if (delta.type === 'translate') {
    const after: [number, number] = [
      reference.position[0] + delta.offset[0],
      reference.position[1] + delta.offset[2],
    ];
    if (after[0] === reference.position[0] && after[1] === reference.position[1]) return null;
    patches.push({ path: ['referenceImage', 'position'], before: reference.position, after });
  } else if (delta.type === 'rotate') {
    const after = reference.rotation + delta.angleY;
    if (after === reference.rotation) return null;
    patches.push({ path: ['referenceImage', 'rotation'], before: reference.rotation, after });
  } else {
    const after = reference.scale * delta.factor;
    if (after === reference.scale || !(isFiniteNumber(after) && after > 0)) return null;
    patches.push({ path: ['referenceImage', 'scale'], before: reference.scale, after });
  }
  return {
    id: crypto.randomUUID(), label: labels[mode], coalesceKey: gestureId,
    scope: { kind: 'project' }, patches,
  };
}

/** gizmo 需要的最小 store 面（由 Viewport 注入真实 zustand store）。 */
export interface TransformGizmoStoreApi {
  getState(): {
    project: ParkProject;
    selection: Selection | null;
    tool: ToolId;
    commitTransform(target: TransformTarget, delta: TransformDelta, gestureId: string): void;
  };
}

/** 区域/路径中性轮廓的拖拽实时预览（由 DrawingController 实现）。 */
export interface OutlinePreviewHost {
  applyOutlinePreview(kind: 'region' | 'path', id: string, matrix: THREE.Matrix4): void;
  resetOutlinePreview(kind: 'region' | 'path', id: string): void;
}

export interface TransformGizmoOptions {
  camera: THREE.Camera;
  element: HTMLCanvasElement;
  scene: THREE.Scene;
  store: TransformGizmoStoreApi;
  /** gizmo 拖拽期间禁用相机导航（中键/滚轮），松手恢复。 */
  setNavigationEnabled(enabled: boolean): void;
  /** 区域/路径拖拽实时预览宿主。 */
  preview: OutlinePreviewHost;
  /** 资产拖拽实时预览：直接写已渲染 InstancedMesh 实例矩阵（设计源在手势结束提交）。 */
  previewAssetInstances(id: string, instances: Float32Array): void;
  /** 资产平移落点支撑面高度（世界 y）；缺省保持原高。 */
  resolveSupportHeight?(x: number, z: number): number | null;
}

interface GestureState {
  target: TransformTarget;
  gestureId: string;
  startPosition: THREE.Vector3;
  startQuaternion: THREE.Quaternion;
  startScale: THREE.Vector3;
  anchor: THREE.Vector3;
}

const yawOf = (quaternion: THREE.Quaternion): number =>
  new THREE.Euler().setFromQuaternion(quaternion, 'YXZ').y;

const TOOL_MODES: Partial<Record<ToolId, TransformMode>> = {
  move: 'translate', rotate: 'rotate', scale: 'scale',
};

/**
 * Q/W/E/R 变换 gizmo 接线（计划 Task 2 Step 4）：
 * W/E/R 切换 translate/rotate/scale，Q 回选择（detach）；
 * 独立资产直接变换已渲染 Group；区域/路径/底图作用于代理 Object3D，
 * mouseUp 提交整体变换命令（松手重算、一次拖拽一条撤销）。
 */
export class TransformGizmo {
  private readonly controls: TransformControls;
  private readonly options: TransformGizmoOptions;
  private readonly proxy = new THREE.Object3D();
  private activeTarget: TransformTarget | null = null;
  private gesture: GestureState | null = null;
  private disposed = false;

  constructor(options: TransformGizmoOptions) {
    this.options = options;
    this.proxy.name = 'transform-gizmo-proxy';
    // TransformControls 要求挂接对象在场景图内（每帧沿 parent 链更新世界矩阵）。
    options.scene.add(this.proxy);
    this.controls = new TransformControls(options.camera, options.element);
    // gizmo（关深度测试的无光照显示色）是界面叠加物：放到 1 号图层，在世界画面之后画；
    // 它自带的拾取射线默认只测 0 号图层，不放开就点不到手柄。材质本来就不做色调映射，颜色不换算。
    markViewportOverlay(this.controls.getHelper());
    enableOverlayPicking(this.controls.getRaycaster());
    this.controls.detach();
    options.scene.add(this.controls.getHelper());
    this.controls.addEventListener('mouseDown', this.onGestureStart);
    this.controls.addEventListener('objectChange', this.onObjectChange);
    this.controls.addEventListener('mouseUp', this.onGestureCommit);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.controls.removeEventListener('mouseDown', this.onGestureStart);
    this.controls.removeEventListener('objectChange', this.onObjectChange);
    this.controls.removeEventListener('mouseUp', this.onGestureCommit);
    this.controls.detach();
    this.controls.dispose();
    this.controls.getHelper().removeFromParent();
    this.proxy.removeFromParent();
  }

  /** 按当前 tool/selection/project 同步挂接状态（拖拽中跳过，提交后由订阅再入）。 */
  sync(): void {
    if (this.disposed || this.gesture) return;
    const { selection, tool, project } = this.options.store.getState();
    const mode = TOOL_MODES[tool] ?? null;
    if (!mode || !selection) {
      this.detachActive();
      return;
    }
    if (selection.kind === 'reference-image') {
      if (!project.referenceImage || project.referenceImage.locked) {
        this.detachActive();
        return;
      }
      this.attachProxy(
        { kind: 'reference-image' },
        new THREE.Vector3(project.referenceImage.position[0], 0, project.referenceImage.position[1]),
        mode,
      );
      return;
    }
    if (selection.kind === 'region' || selection.kind === 'path') {
      if (selection.kind === 'region') {
        const region = project.regions.find((entry) => entry.id === selection.id);
        if (!region) {
          this.detachActive();
          return;
        }
        this.attachProxy({ kind: 'region', id: selection.id }, outlineAnchorWorld(region.outline), mode);
      } else {
        const path = project.paths.find((entry) => entry.id === selection.id);
        if (!path) {
          this.detachActive();
          return;
        }
        this.attachProxy({ kind: 'path', id: selection.id }, outlineAnchorWorld(path.points), mode);
      }
      return;
    }
    const asset = this.options.store.getState().project.assets.find((entry) => entry.id === selection.id);
    if (!asset) {
      this.detachActive();
      return;
    }
    // 资产实例矩阵是绝对矩阵（画面/导出同源），渲染 Group 停在原点——gizmo 也走
    // 代理：代理锚在资产设计位置，拖拽实时预览直接改写实例矩阵（等价「直接变换」）。
    this.attachProxy(
      { kind: 'asset', id: selection.id },
      new THREE.Vector3(asset.position[0], asset.position[1], asset.position[2]),
      mode,
    );
  }

  /** e2e/诊断：gizmo 挂接态与当前模式手柄的世界→屏幕取点。 */
  describeForTests(): {
    active: boolean;
    mode: TransformMode | null;
    target: TransformTarget | null;
    /** 手柄世界尺度（与 TransformControls 源同式 factor·size/4）。 */
    unit: number;
    handles: Array<{ name: string; clientX: number; clientY: number }>;
  } {
    const mode = this.gesture ? TOOL_MODES[this.options.store.getState().tool] ?? null : this.currentMode();
    const attached = this.controls.object !== undefined;
    if (!attached || !mode) {
      return { active: false, mode: null, target: this.activeTarget, unit: 0, handles: [] };
    }
    const object = this.controls.object!;
    const center = object.getWorldPosition(new THREE.Vector3());
    const camera = this.options.camera as THREE.PerspectiveCamera;
    const distance = center.distanceTo(camera.position);
    // 与 TransformControls 源同式：factor·size/4 即手柄世界尺度。
    const zoomScale = camera.isPerspectiveCamera
      ? Math.min(1.9 * Math.tan(Math.PI * camera.fov / 360) / camera.zoom, 7)
      : 1;
    const unit = distance * zoomScale * this.controls.size / 4;
    const points: Array<{ name: string; world: THREE.Vector3 }> = [];
    if (mode === 'rotate') {
      // Y 旋转环取环上东点（半径 0.5·unit）。
      points.push({ name: 'Y', world: center.clone().add(new THREE.Vector3(0.5 * unit, 0, 0)) });
    } else {
      points.push({ name: 'X', world: center.clone().add(new THREE.Vector3(0.25 * unit, 0, 0)) });
      points.push({ name: 'Z', world: center.clone().add(new THREE.Vector3(0, 0, 0.25 * unit)) });
      if (mode === 'translate') {
        points.push({ name: 'XZ', world: center.clone().add(new THREE.Vector3(0.3 * unit, 0, 0.3 * unit)) });
      } else {
        points.push({ name: 'XYZ', world: center });
      }
    }
    const bounds = this.options.element.getBoundingClientRect();
    const handles = points.flatMap(({ name, world }) => {
      const projected = world.clone().project(camera);
      if (projected.z < -1 || projected.z > 1) return [];
      return [{
        name,
        clientX: bounds.left + (projected.x * 0.5 + 0.5) * bounds.width,
        clientY: bounds.top + (-projected.y * 0.5 + 0.5) * bounds.height,
      }];
    });
    return { active: true, mode, target: this.activeTarget, unit, handles };
  }

  private currentMode(): TransformMode | null {
    if (!this.activeTarget) return null;
    return TOOL_MODES[this.options.store.getState().tool] ?? null;
  }

  private detachActive(): void {
    if (!this.activeTarget) {
      this.controls.detach();
      return;
    }
    if (this.activeTarget.kind === 'region' || this.activeTarget.kind === 'path') {
      this.options.preview.resetOutlinePreview(this.activeTarget.kind, this.activeTarget.id);
    }
    this.activeTarget = null;
    this.controls.detach();
  }

  private attachProxy(target: TransformTarget, anchor: THREE.Vector3, mode: TransformMode): void {
    this.activeTarget = target;
    if (this.controls.object !== this.proxy) {
      this.controls.attach(this.proxy);
    }
    this.controls.setMode(mode);
    this.proxy.position.copy(anchor);
    this.proxy.quaternion.identity();
    this.proxy.scale.set(1, 1, 1);
    this.applyAxisConstraints(mode);
  }

  /** 统一手势约束：平移限定设计面（XZ）；旋转只留世界 Y 环；缩放中心等比可达。 */
  private applyAxisConstraints(mode: TransformMode): void {
    if (mode === 'translate') {
      this.controls.showX = true;
      this.controls.showY = false;
      this.controls.showZ = true;
      this.controls.showXY = false;
      this.controls.showYZ = false;
      this.controls.showXZ = true;
    } else if (mode === 'rotate') {
      this.controls.showX = false;
      this.controls.showY = true;
      this.controls.showZ = false;
    } else {
      this.controls.showX = true;
      this.controls.showY = true;
      this.controls.showZ = true;
      this.controls.showXY = true;
      this.controls.showYZ = true;
      this.controls.showXZ = false;
    }
  }

  private readonly onGestureStart = (): void => {
    if (this.disposed || !this.activeTarget || !this.controls.object) return;
    this.gesture = {
      target: this.activeTarget,
      gestureId: `${this.activeTarget.kind}:${'id' in this.activeTarget ? this.activeTarget.id : 'root'}`
        + `:${this.controls.mode}:${crypto.randomUUID()}`,
      startPosition: this.proxy.position.clone(),
      startQuaternion: this.proxy.quaternion.clone(),
      startScale: this.proxy.scale.clone(),
      anchor: this.proxy.position.clone(),
    };
    this.options.setNavigationEnabled(false);
  };

  private readonly onObjectChange = (): void => {
    if (this.disposed || !this.gesture || !this.controls.object) return;
    // gizmo 统一模式：任何非等比代理缩放立即规整回等比（区域/路径/资产共用）。
    if (this.controls.mode === 'scale') normalizeProxyScale(this.proxy.scale);
    const target = this.gesture.target;
    if (target.kind === 'region' || target.kind === 'path') {
      this.proxy.updateMatrix();
      const preview = this.proxy.matrix.clone()
        .multiply(new THREE.Matrix4().makeTranslation(
          -this.gesture.anchor.x, -this.gesture.anchor.y, -this.gesture.anchor.z,
        ));
      this.options.preview.applyOutlinePreview(target.kind, target.id, preview);
      return;
    }
    if (target.kind === 'asset') this.previewAssetDrag(target.id);
  };

  /** 资产拖拽实时预览：设计源＋代理增量投影为实例矩阵直接写渲染 InstancedMesh。 */
  private previewAssetDrag(assetId: string): void {
    const asset = this.options.store.getState().project.assets.find((entry) => entry.id === assetId);
    if (!asset || !this.gesture) return;
    const preview = this.buildDelta(this.gesture, this.proxy);
    if (!preview) return;
    const next = preview.type === 'translate'
      ? { ...asset, position: [
        asset.position[0] + preview.offset[0],
        asset.position[1] + preview.offset[1],
        asset.position[2] + preview.offset[2],
      ] as [number, number, number] }
      : preview.type === 'rotate'
        ? { ...asset, rotationY: asset.rotationY + preview.angleY }
        : { ...asset, scale: asset.scale * preview.factor };
    this.options.previewAssetInstances(assetId, instanceMatrixOf(next));
  }

  private readonly onGestureCommit = (): void => {
    const gesture = this.gesture;
    this.gesture = null;
    if (this.disposed || !gesture) return;
    this.options.setNavigationEnabled(true);
    const delta = this.buildDelta(gesture, this.proxy);
    const target = gesture.target;
    // 代理复位；区域/路径中性轮廓预览复位（提交后几何由设计源重建）。
    this.proxy.position.copy(gesture.anchor);
    this.proxy.quaternion.identity();
    this.proxy.scale.set(1, 1, 1);
    if (target.kind === 'region' || target.kind === 'path') {
      this.options.preview.resetOutlinePreview(target.kind, target.id);
    }
    if (delta) {
      this.options.store.getState().commitTransform(target, delta, gesture.gestureId);
    } else if (target.kind === 'asset') {
      // 零位移手势：实例矩阵预览复位回设计源。
      const asset = this.options.store.getState().project.assets.find((entry) => entry.id === target.id);
      if (asset) this.options.previewAssetInstances(target.id, instanceMatrixOf(asset));
    }
  };

  private buildDelta(gesture: GestureState, object: THREE.Object3D): TransformDelta | null {
    if (this.controls.mode === 'translate') {
      const offset = object.position.clone().sub(gesture.startPosition);
      if (offset.lengthSq() === 0) return null;
      if (gesture.target.kind === 'asset' && this.options.resolveSupportHeight) {
        // 平移落点吸附支撑面（土壤/路面/地面顶面）：与放置语义一致。
        const support = this.options.resolveSupportHeight(object.position.x, object.position.z);
        if (support !== null) offset.y += support - gesture.startPosition.y;
      }
      return { type: 'translate', offset: [offset.x, offset.y, offset.z] };
    }
    if (this.controls.mode === 'rotate') {
      const angleY = yawOf(object.quaternion) - yawOf(gesture.startQuaternion);
      if (angleY === 0) return null;
      return { type: 'rotate', angleY, anchor: [gesture.anchor.x, gesture.anchor.y, gesture.anchor.z] };
    }
    const startUniform = gesture.startScale.x > 1e-6 ? gesture.startScale.x : 1;
    const factor = object.scale.x / startUniform;
    if (!Number.isFinite(factor) || factor === 1) return null;
    return { type: 'scale', factor, anchor: [gesture.anchor.x, gesture.anchor.y, gesture.anchor.z] };
  }
}
