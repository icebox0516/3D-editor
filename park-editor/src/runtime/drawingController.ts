import * as THREE from 'three';
import type { SemanticCommand } from '../domain/commands';
import type { ParkPath, ParkProject, Region, Vec2, Vec3Tuple } from '../domain/project';
import { validatePolygon } from '../domain/polygon';
import type { DraftOutline, Selection, ToolId } from '../state/editorStore';
import type { ProceduralAssetId } from '../assets/types';
import { composeAssetMatrix } from '../generation/generationController';
import { pickSupportSurface, resolveSelection } from './selection';
import { disposeObject3D } from './threeResources';

/** FNV-1a 字符串哈希，用于由稳定业务 ID 派生确定性 seed。 */
export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export interface DrawingStoreApi {
  getState(): {
    project: ParkProject;
    tool: ToolId;
    placingAssetId: ProceduralAssetId | null;
    selection: Selection | null;
    draft: DraftOutline | null;
    execute(command: SemanticCommand): void;
    setSelection(selection: Selection | null): void;
    setCursor(position: Vec2 | null): void;
    setDraft(draft: DraftOutline | null): void;
    placeAsset(assetId: ProceduralAssetId, position: Vec3Tuple, rotationY?: number): void;
    updateAssetTransform(assetId: string, transform: {
      position?: Vec3Tuple; rotationY?: number; scale?: number;
    }, options?: { label?: string; coalesceKey?: string }): void;
    updateReferenceImage(patch: {
      position?: [number, number]; rotation?: number; scale?: number;
      opacity?: number; visible?: boolean; locked?: boolean;
    }, options?: { label?: string; coalesceKey?: string }): void;
  };
}

/** 资产手势所需的最小 reconciler 面（由 Viewport 注入真实实例）。 */
export interface AssetGeometryLookup {
  getOwnerGroup(owner: { kind: 'asset'; id: string }): THREE.Group | undefined;
  updateInstances(owner: { kind: 'asset'; id: string }, instances: Float32Array): void;
}

export interface DrawingControllerOptions {
  camera: THREE.Camera;
  element: HTMLCanvasElement;
  layerGroup: THREE.Group;
  /** 道路中性折线/手柄所在图层（layer-paths）。 */
  pathLayer: THREE.Group;
  /** 资产放置预览与选中拾取所在图层（layer-assets）。 */
  assetLayer: THREE.Group;
  /** 已生成资产 Group 查询与实例矩阵预览（Task 7 手势）。 */
  assets: AssetGeometryLookup;
  store: DrawingStoreApi;
}

interface RegionVisual {
  group: THREE.Group;
  fill: THREE.Mesh<THREE.ShapeGeometry, THREE.MeshBasicMaterial>;
  outline: THREE.LineLoop<THREE.BufferGeometry, THREE.LineBasicMaterial>;
}

interface PathVisual {
  group: THREE.Group;
  line: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>;
}

interface VertexDragState {
  kind: 'region' | 'path';
  id: string;
  index: number;
  vertexIndex: number;
  before: Vec2;
}

interface PressState {
  clientX: number;
  clientY: number;
  moved: boolean;
}

/** 资产变换手势状态：W 移动 / E 旋转 / R 等比缩放（Task 7）。 */
interface AssetGestureState {
  assetId: string;
  mode: 'move' | 'rotate' | 'scale';
  before: { position: Vec3Tuple; rotationY: number; scale: number };
  /** 世界锚点（手势起点，世界坐标）。 */
  anchor: THREE.Vector3;
  /** rotate：抓取时指针绕锚点的方位角。 */
  grabAngle: number;
  /** scale：抓取时指针到锚点的水平距离。 */
  grabDistance: number;
}

const FILL_Y = 0.05;
const OUTLINE_Y = 0.07;
const HANDLE_Y = 0.1;
/** 道路中性折线/手柄高度：高于路面（0.06）避免被生成路面遮住。 */
const PATH_LINE_Y = 0.07;
const PATH_HANDLE_Y = 0.1;
const NEUTRAL_LINE = 0xb9c8be;
const NEUTRAL_FILL = 0x9db2a4;
const SELECTED_LINE = 0xe4f2e6;
const SELECTED_FILL = 0xaad2b0;
const DRAFT_LINE = 0xeef5ef;
const HANDLE_COLOR = 0xf4c95d;
const CLICK_SLOP_PX = 4;
const DUPLICATE_EPSILON = 1e-6;
/** 放置预览每次 R 旋转 15°（计划 Task 7）。 */
const PREVIEW_ROTATE_STEP = Math.PI / 12;
/** 变换手势抓取半径（米，世界水平距离；选中资产锚点附近即可开始拖动）。 */
const ASSET_GRAB_RADIUS = 2.5;
/** 手势缩放下限（与数值输入共用 0.1 下限，只允许正数）。 */
const ASSET_GESTURE_SCALE_MIN = 0.1;
/** 预览环半径（米）：树干锚点附近的放置指示。 */
const PREVIEW_RING_RADIUS = 0.9;

const toWorld = (point: Vec2, y: number) => new THREE.Vector3(point.x, y, -point.y);
const toDesign = (world: THREE.Vector3): Vec2 => ({ x: world.x, y: -world.z });

function isEditingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable);
}

function samePoint(a: Vec2, b: Vec2): boolean {
  return Math.abs(a.x - b.x) < DUPLICATE_EPSILON && Math.abs(a.y - b.y) < DUPLICATE_EPSILON;
}

/** 双击结束会重复最后一个点：完成草稿前去掉末尾重复点。 */
function dropTrailingDuplicate(points: ReadonlyArray<Vec2>): Vec2[] {
  if (points.length >= 2 && samePoint(points[points.length - 2]!, points[points.length - 1]!)) {
    return points.slice(0, -1);
  }
  return [...points];
}

function buildFillGeometry(outline: ReadonlyArray<Vec2>): THREE.ShapeGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  return new THREE.ShapeGeometry(shape);
}

function buildOutlineGeometry(outline: ReadonlyArray<Vec2>, y: number): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(
    outline.flatMap((point) => [point.x, y, -point.y]),
    3,
  ));
  return geometry;
}

export class DrawingController {
  private readonly camera: THREE.Camera;
  private readonly element: HTMLCanvasElement;
  private readonly layerGroup: THREE.Group;
  private readonly pathLayer: THREE.Group;
  private readonly assetLayer: THREE.Group;
  private readonly assets: AssetGeometryLookup;
  private readonly store: DrawingStoreApi;
  private readonly raycaster = new THREE.Raycaster();
  private readonly groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly regionVisuals = new Map<string, RegionVisual>();
  private readonly pathVisuals = new Map<string, PathVisual>();
  private readonly handleGroup = new THREE.Group();
  private readonly draftGroup = new THREE.Group();
  private readonly pathHandleGroup = new THREE.Group();
  private readonly assetPreviewGroup = new THREE.Group();
  private readonly assetPreviewRing: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly assetPreviewArrow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly rubberLine: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private dragState: VertexDragState | null = null;
  private pressState: PressState | null = null;
  private assetGesture: AssetGestureState | null = null;
  private previewRotation = 0;
  private disposed = false;

  constructor(options: DrawingControllerOptions) {
    this.camera = options.camera;
    this.element = options.element;
    this.layerGroup = options.layerGroup;
    this.pathLayer = options.pathLayer;
    this.assetLayer = options.assetLayer;
    this.assets = options.assets;
    this.store = options.store;
    this.raycaster.params.Line = { threshold: 0.6 };

    this.handleGroup.name = 'region-handles';
    this.draftGroup.name = 'region-draft';
    this.layerGroup.add(this.handleGroup, this.draftGroup);
    this.pathHandleGroup.name = 'path-handles';
    this.pathLayer.add(this.pathHandleGroup);
    // 资产放置预览：支撑面上的环 + 朝向箭头（编辑器专用，不进 ArtifactCache/快照）。
    this.assetPreviewGroup.name = 'asset-placement-preview';
    this.assetPreviewGroup.visible = false;
    this.assetPreviewRing = new THREE.Mesh(
      new THREE.RingGeometry(PREVIEW_RING_RADIUS * 0.92, PREVIEW_RING_RADIUS, 48),
      new THREE.MeshBasicMaterial({ color: DRAFT_LINE, transparent: true, opacity: 0.75, side: THREE.DoubleSide }),
    );
    this.assetPreviewRing.rotation.x = -Math.PI / 2;
    this.assetPreviewArrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.5, 12),
      new THREE.MeshBasicMaterial({ color: HANDLE_COLOR }),
    );
    this.assetPreviewArrow.rotation.x = Math.PI / 2;
    this.assetPreviewArrow.position.set(PREVIEW_RING_RADIUS, 0.12, 0);
    const arrowPivot = new THREE.Group();
    arrowPivot.add(this.assetPreviewArrow);
    arrowPivot.name = 'asset-preview-heading';
    this.assetPreviewGroup.add(this.assetPreviewRing, arrowPivot);
    this.assetLayer.add(this.assetPreviewGroup);
    this.rubberLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: DRAFT_LINE, transparent: true, opacity: 0.55 }),
    );
    this.rubberLine.frustumCulled = false;
    this.rubberLine.visible = false;
    this.draftGroup.add(this.rubberLine);

    window.addEventListener('pointerdown', this.onPointerDown, { capture: true });
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerCancel);
    this.element.addEventListener('dblclick', this.onDoubleClick);
    window.addEventListener('keydown', this.onKeyDown);
    this.element.addEventListener('pointerleave', this.onPointerLeave);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('pointerdown', this.onPointerDown, { capture: true } as EventListenerOptions);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerCancel);
    this.element.removeEventListener('dblclick', this.onDoubleClick);
    window.removeEventListener('keydown', this.onKeyDown);
    this.element.removeEventListener('pointerleave', this.onPointerLeave);
    disposeObject3D(this.handleGroup);
    disposeObject3D(this.draftGroup);
    disposeObject3D(this.pathHandleGroup);
    disposeObject3D(this.assetPreviewGroup);
    this.handleGroup.clear();
    this.draftGroup.clear();
    this.pathHandleGroup.clear();
    this.assetPreviewGroup.clear();
    for (const visual of this.regionVisuals.values()) {
      this.layerGroup.remove(visual.group);
      disposeObject3D(visual.group);
    }
    this.regionVisuals.clear();
    for (const visual of this.pathVisuals.values()) {
      this.pathLayer.remove(visual.group);
      disposeObject3D(visual.group);
    }
    this.pathVisuals.clear();
  }

  /** 按 id 增量同步区域中性轮廓可视化。 */
  updateRegions(regions: ReadonlyArray<Region>): void {
    if (this.disposed) return;
    const selection = this.store.getState().selection;
    const selectedRegionId = selection?.kind === 'region' ? selection.id : null;
    const seen = new Set<string>();
    for (const region of regions) {
      seen.add(region.id);
      let visual = this.regionVisuals.get(region.id);
      if (!visual) {
        visual = this.createRegionVisual(region, region.id === selectedRegionId);
        this.regionVisuals.set(region.id, visual);
        this.layerGroup.add(visual.group);
      } else {
        this.refreshRegionVisual(visual, region, region.id === selectedRegionId);
      }
    }
    for (const [id, visual] of this.regionVisuals) {
      if (seen.has(id)) continue;
      this.layerGroup.remove(visual.group);
      disposeObject3D(visual.group);
      this.regionVisuals.delete(id);
    }
    this.syncHandles(regions, selectedRegionId);
  }

  /** 按 id 增量同步道路中性折线可视化。 */
  updatePaths(paths: ReadonlyArray<ParkPath>): void {
    if (this.disposed) return;
    const selection = this.store.getState().selection;
    const selectedPathId = selection?.kind === 'path' ? selection.id : null;
    const seen = new Set<string>();
    for (const path of paths) {
      seen.add(path.id);
      let visual = this.pathVisuals.get(path.id);
      if (!visual) {
        visual = this.createPathVisual(path, path.id === selectedPathId);
        this.pathVisuals.set(path.id, visual);
        this.pathLayer.add(visual.group);
      } else {
        this.refreshPathVisual(visual, path, path.id === selectedPathId);
      }
    }
    for (const [id, visual] of this.pathVisuals) {
      if (seen.has(id)) continue;
      this.pathLayer.remove(visual.group);
      disposeObject3D(visual.group);
      this.pathVisuals.delete(id);
    }
    this.syncPathHandles(paths, selectedPathId);
  }

  /** 同步选中态（高亮与顶点手柄）。 */
  setSelection(selection: Selection | null): void {
    if (this.disposed) return;
    const selectedRegionId = selection?.kind === 'region' ? selection.id : null;
    const selectedPathId = selection?.kind === 'path' ? selection.id : null;
    for (const [id, visual] of this.regionVisuals) {
      this.styleRegionVisual(visual, id === selectedRegionId);
    }
    for (const [id, visual] of this.pathVisuals) {
      this.stylePathVisual(visual, id === selectedPathId);
    }
    this.syncHandles(this.store.getState().project.regions, selectedRegionId);
    this.syncPathHandles(this.store.getState().project.paths, selectedPathId);
  }

  /** 工具切换同步：放置预览只在 place-asset 下可见。 */
  syncTool(tool: ToolId): void {
    if (this.disposed) return;
    // 描摹期间自动锁定底图（计划 Task 8）：绘制结束保持锁定，用户可手动解锁。
    if (tool === 'draw-region' || tool === 'draw-path') this.lockReferenceForTracing();
    if (tool !== 'place-asset') {
      this.assetPreviewGroup.visible = false;
      return;
    }
    this.previewRotation = 0;
    this.updatePreviewHeading();
    this.assetPreviewGroup.visible = this.assetPreviewGroup.children.length > 0;
  }

  /** 激活绘制工具时锁定底图，避免描摹被底图干扰；已锁定则不产生命令。 */
  private lockReferenceForTracing(): void {
    const { project, updateReferenceImage } = this.store.getState();
    if (project.referenceImage && !project.referenceImage.locked) {
      updateReferenceImage({ locked: true }, { label: '锁定底图' });
    }
  }

  /** F 聚焦：选中对象（区域/道路/资产）的世界包围盒。 */
  getSelectionBounds(selection: Selection | null): THREE.Box3 | null {
    if (!selection) return null;
    if (selection.kind === 'region') {
      const visual = this.regionVisuals.get(selection.id);
      return visual ? new THREE.Box3().expandByObject(visual.group) : null;
    }
    if (selection.kind === 'path') {
      const visual = this.pathVisuals.get(selection.id);
      return visual ? new THREE.Box3().expandByObject(visual.group) : null;
    }
    const group = this.assets.getOwnerGroup({ kind: 'asset', id: selection.id });
    if (!group) return null;
    // InstancedMesh.boundingBox 随实例矩阵缓存——变换后必须重算再取盒。
    group.traverse((child) => {
      const instanced = child as THREE.InstancedMesh;
      if (instanced.isInstancedMesh) instanced.computeBoundingBox();
    });
    return new THREE.Box3().expandByObject(group);
  }

  /** 支撑面射线：区域/道路生成面（soil/paving 顶面）+ 地面基准面。 */
  private supportPointFromEvent(event: PointerEvent | MouseEvent): THREE.Vector3 | null {
    this.setRaycasterFromEvent(event);
    return pickSupportSurface(this.raycaster, [this.layerGroup, this.pathLayer]);
  }

  private setRaycasterFromEvent(event: PointerEvent | MouseEvent): void {
    const bounds = this.element.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(pointer, this.camera);
  }

  /** 地面基准面（y=0）交点：旋转/缩放手势的角度与距离、抓取判定统一在此
   *  平面计算——与 groundToScreen/screenToGround 投影平面一致，消除高度视差。 */
  private groundPlanePointFromEvent(event: PointerEvent | MouseEvent): THREE.Vector3 | null {
    this.setRaycasterFromEvent(event);
    const hit = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) return null;
    return hit;
  }

  private updatePreviewHeading(): void {
    const heading = this.assetPreviewGroup.getObjectByName('asset-preview-heading');
    if (heading) heading.rotation.y = this.previewRotation;
  }

  private moveAssetPreview(point: THREE.Vector3): void {
    this.assetPreviewGroup.position.set(point.x, point.y + 0.02, point.z);
    this.assetPreviewGroup.visible = true;
  }

  /** 手势期间把变换直接写到已渲染 InstancedMesh（缓存/设计源在手势结束时提交）。 */
  private previewAssetTransform(gesture: AssetGestureState, transform: {
    position?: Vec3Tuple; rotationY?: number; scale?: number;
  }): void {
    const { project } = this.store.getState();
    const asset = project.assets.find((entry) => entry.id === gesture.assetId);
    if (!asset) return;
    const instances = new Float32Array(16);
    composeAssetMatrix({
      ...asset,
      position: transform.position ?? asset.position,
      rotationY: transform.rotationY ?? asset.rotationY,
      scale: transform.scale ?? asset.scale,
    }).toArray(instances);
    this.assets.updateInstances({ kind: 'asset', id: gesture.assetId }, instances);
  }

  private startAssetGesture(event: PointerEvent, mode: 'move' | 'rotate' | 'scale'): boolean {
    const { project, selection } = this.store.getState();
    if (selection?.kind !== 'asset') return false;
    const asset = project.assets.find((entry) => entry.id === selection.id);
    if (!asset) return false;
    const anchor = new THREE.Vector3(asset.position[0], asset.position[1], asset.position[2]);
    // 命中已渲染资产本身，或指针落在锚点附近的地面把手内，即可开始手势。
    const group = this.assets.getOwnerGroup({ kind: 'asset', id: asset.id });
    this.setRaycasterFromEvent(event);
    const meshHit = group ? this.raycaster.intersectObject(group, true).length > 0 : false;
    const planePoint = this.groundPlanePointFromEvent(event);
    const nearAnchor = planePoint !== null
      && Math.hypot(planePoint.x - anchor.x, planePoint.z - anchor.z) <= ASSET_GRAB_RADIUS;
    if (!meshHit && !nearAnchor) return false;
    this.assetGesture = {
      assetId: asset.id,
      mode,
      before: {
        position: [...asset.position] as Vec3Tuple,
        rotationY: asset.rotationY,
        scale: asset.scale,
      },
      anchor,
      grabAngle: this.angleAroundAnchor(event, anchor),
      grabDistance: this.distanceToAnchor(event, anchor),
    };
    return true;
  }

  /** 指针绕锚点的水平方位角 atan2(dz, dx)。 */
  private angleAroundAnchor(event: PointerEvent | MouseEvent, anchor: THREE.Vector3): number {
    const point = this.groundPlanePointFromEvent(event) ?? anchor;
    return Math.atan2(point.z - anchor.z, point.x - anchor.x);
  }

  private distanceToAnchor(event: PointerEvent | MouseEvent, anchor: THREE.Vector3): number {
    const point = this.groundPlanePointFromEvent(event) ?? anchor;
    return Math.hypot(point.x - anchor.x, point.z - anchor.z);
  }

  private updateAssetGesture(event: PointerEvent): void {
    const gesture = this.assetGesture;
    if (!gesture) return;
    if (gesture.mode === 'move') {
      const point = this.supportPointFromEvent(event);
      if (!point) return;
      this.previewAssetTransform(gesture, { position: [point.x, point.y, point.z] });
      return;
    }
    if (gesture.mode === 'rotate') {
      const angle = this.angleAroundAnchor(event, gesture.anchor);
      this.previewAssetTransform(gesture, {
        rotationY: gesture.before.rotationY + (angle - gesture.grabAngle),
      });
      return;
    }
    const distance = this.distanceToAnchor(event, gesture.anchor);
    if (distance <= 1e-4) return;
    const scale = Math.max(ASSET_GESTURE_SCALE_MIN, gesture.before.scale * distance / gesture.grabDistance);
    this.previewAssetTransform(gesture, { scale });
  }

  private commitAssetGesture(event: PointerEvent): void {
    const gesture = this.assetGesture;
    this.assetGesture = null;
    if (!gesture) return;
    const { updateAssetTransform } = this.store.getState();
    if (gesture.mode === 'move') {
      const point = this.supportPointFromEvent(event);
      if (!point) return;
      updateAssetTransform(gesture.assetId, {
        position: [point.x, point.y, point.z],
      }, { label: '移动资产' });
      return;
    }
    if (gesture.mode === 'rotate') {
      const angle = this.angleAroundAnchor(event, gesture.anchor);
      updateAssetTransform(gesture.assetId, {
        rotationY: gesture.before.rotationY + (angle - gesture.grabAngle),
      }, { label: '旋转资产' });
      return;
    }
    const distance = this.distanceToAnchor(event, gesture.anchor);
    if (distance <= 1e-4) return;
    updateAssetTransform(gesture.assetId, {
      scale: Math.max(ASSET_GESTURE_SCALE_MIN, gesture.before.scale * distance / gesture.grabDistance),
    }, { label: '缩放资产' });
  }

  /** 以 store 草稿为唯一事实同步草稿可视化（折线＋顶点＋橡皮筋）。 */
  syncDraft(draft: DraftOutline | null): void {
    if (this.disposed) return;
    for (const child of [...this.draftGroup.children]) {
      if (child === this.rubberLine) continue;
      this.draftGroup.remove(child);
      disposeObject3D(child);
    }
    this.rubberLine.visible = false;
    if (!draft || draft.points.length === 0) return;
    const line = new THREE.Line(
      buildOutlineGeometry(draft.points, OUTLINE_Y),
      new THREE.LineBasicMaterial({ color: DRAFT_LINE, transparent: true, opacity: 0.9 }),
    );
    line.frustumCulled = false;
    this.draftGroup.add(line);
    const dotGeometry = new THREE.BoxGeometry(0.32, 0.05, 0.32);
    const dotMaterial = new THREE.MeshBasicMaterial({ color: DRAFT_LINE });
    for (const point of draft.points) {
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);
      dot.position.copy(toWorld(point, HANDLE_Y));
      this.draftGroup.add(dot);
    }
    this.rubberLine.geometry.setFromPoints([
      toWorld(draft.points[draft.points.length - 1]!, OUTLINE_Y),
      toWorld(draft.points[draft.points.length - 1]!, OUTLINE_Y),
    ]);
    this.rubberLine.visible = true;
  }

  private createRegionVisual(region: Region, selected: boolean): RegionVisual {
    const group = new THREE.Group();
    group.name = `region-${region.id}`;
    group.userData.owner = { kind: 'region', id: region.id } satisfies Selection;
    const fill = new THREE.Mesh(
      buildFillGeometry(region.outline),
      new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }),
    );
    fill.rotation.x = -Math.PI / 2;
    fill.position.y = FILL_Y;
    const outline = new THREE.LineLoop(
      buildOutlineGeometry(region.outline, OUTLINE_Y),
      new THREE.LineBasicMaterial({ transparent: true }),
    );
    outline.frustumCulled = false;
    group.add(fill, outline);
    const visual: RegionVisual = { group, fill, outline };
    this.styleRegionVisual(visual, selected);
    return visual;
  }

  private refreshRegionVisual(visual: RegionVisual, region: Region, selected: boolean): void {
    visual.fill.geometry.dispose();
    visual.fill.geometry = buildFillGeometry(region.outline);
    visual.outline.geometry.dispose();
    visual.outline.geometry = buildOutlineGeometry(region.outline, OUTLINE_Y);
    this.styleRegionVisual(visual, selected);
  }

  private styleRegionVisual(visual: RegionVisual, selected: boolean): void {
    visual.fill.material.color.setHex(selected ? SELECTED_FILL : NEUTRAL_FILL);
    visual.fill.material.opacity = selected ? 0.16 : 0.08;
    visual.outline.material.color.setHex(selected ? SELECTED_LINE : NEUTRAL_LINE);
    visual.outline.material.opacity = selected ? 0.95 : 0.7;
  }

  private createPathVisual(path: ParkPath, selected: boolean): PathVisual {
    const group = new THREE.Group();
    group.name = `path-${path.id}`;
    group.userData.owner = { kind: 'path', id: path.id } satisfies Selection;
    const line = new THREE.Line(
      buildOutlineGeometry(path.points, PATH_LINE_Y),
      new THREE.LineBasicMaterial({ transparent: true }),
    );
    line.frustumCulled = false;
    group.add(line);
    const visual: PathVisual = { group, line };
    this.stylePathVisual(visual, selected);
    return visual;
  }

  private refreshPathVisual(visual: PathVisual, path: ParkPath, selected: boolean): void {
    visual.line.geometry.dispose();
    visual.line.geometry = buildOutlineGeometry(path.points, PATH_LINE_Y);
    this.stylePathVisual(visual, selected);
  }

  private stylePathVisual(visual: PathVisual, selected: boolean): void {
    visual.line.material.color.setHex(selected ? SELECTED_LINE : NEUTRAL_LINE);
    visual.line.material.opacity = selected ? 0.95 : 0.7;
  }

  private syncPathHandles(paths: ReadonlyArray<ParkPath>, selectedPathId: string | null): void {
    for (const child of [...this.pathHandleGroup.children]) {
      this.pathHandleGroup.remove(child);
      disposeObject3D(child);
    }
    if (!selectedPathId) return;
    const path = paths.find((entry) => entry.id === selectedPathId);
    if (!path) return;
    const geometry = new THREE.BoxGeometry(0.45, 0.09, 0.45);
    const material = new THREE.MeshBasicMaterial({ color: HANDLE_COLOR });
    path.points.forEach((point, vertexIndex) => {
      const handle = new THREE.Mesh(geometry, material);
      handle.position.copy(toWorld(point, PATH_HANDLE_Y));
      handle.userData.owner = { kind: 'path', id: path.id } satisfies Selection;
      handle.userData.vertexIndex = vertexIndex;
      this.pathHandleGroup.add(handle);
    });
  }

  private syncHandles(regions: ReadonlyArray<Region>, selectedRegionId: string | null): void {
    for (const child of [...this.handleGroup.children]) {
      this.handleGroup.remove(child);
      disposeObject3D(child);
    }
    if (!selectedRegionId) return;
    const region = regions.find((entry) => entry.id === selectedRegionId);
    if (!region) return;
    const geometry = new THREE.BoxGeometry(0.45, 0.09, 0.45);
    const material = new THREE.MeshBasicMaterial({ color: HANDLE_COLOR });
    region.outline.forEach((point, vertexIndex) => {
      const handle = new THREE.Mesh(geometry, material);
      handle.position.copy(toWorld(point, HANDLE_Y));
      handle.userData.owner = { kind: 'region', id: region.id } satisfies Selection;
      handle.userData.vertexIndex = vertexIndex;
      this.handleGroup.add(handle);
    });
  }

  private groundPointFromEvent(event: PointerEvent | MouseEvent): Vec2 | null {
    const bounds = this.element.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(pointer, this.camera);
    const hit = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.groundPlane, hit)) return null;
    return toDesign(hit);
  }

  private addDraftPoint(point: Vec2, tool: ToolId): void {
    const { draft, setDraft } = this.store.getState();
    const points = [...(draft?.points ?? []), point];
    // 道路草稿只要求 ≥2 个点，多边形有效性校验仅作用于区域轮廓。
    const errors = tool === 'draw-path' ? [] : validatePolygon(points);
    setDraft({ points, errors });
  }

  /** 双击或 Enter 完成：按当前工具分流到区域/道路草稿。 */
  private finishDraft(): void {
    if (this.store.getState().tool === 'draw-path') this.finishPathDraft();
    else this.finishRegionDraft();
  }

  /** 道路草稿：两个以上点生成默认 road/permeable-paver/2m 的 ParkPath。 */
  private finishPathDraft(): void {
    const { draft, setDraft, execute, project, setSelection } = this.store.getState();
    if (!draft) return;
    const points = dropTrailingDuplicate(draft.points);
    if (points.length < 2) {
      setDraft({ points, errors: [] });
      return;
    }
    const id = crypto.randomUUID();
    const path: ParkPath = {
      id, kind: 'path', points,
      category: 'road', preset: 'permeable-paver',
      params: { width: 2 }, seed: hashString(id), layerId: 'layer-paths',
    };
    execute({
      id: crypto.randomUUID(), label: '绘制道路', scope: { kind: 'path', id: path.id },
      patches: [{ path: ['paths', project.paths.length], before: undefined, after: path }],
    });
    setDraft(null);
    setSelection({ kind: 'path', id });
  }

  /** 区域草稿：无效草稿保留显示供修正，不创建设计对象。 */
  private finishRegionDraft(): void {
    const { draft, setDraft, execute, project, setSelection } = this.store.getState();
    if (!draft) return;
    const points = dropTrailingDuplicate(draft.points);
    const errors = validatePolygon(points);
    if (errors.length > 0) {
      setDraft({ points, errors });
      return;
    }
    const id = crypto.randomUUID();
    const region: Region = {
      id, kind: 'region', name: '未分类区域',
      layerId: 'layer-regions', category: null, preset: null,
      outline: points, params: { density: 1, height: 0.18 }, seed: hashString(id),
    };
    execute({
      id: crypto.randomUUID(), label: '绘制区域', scope: { kind: 'region', id: region.id },
      patches: [{ path: ['regions', project.regions.length], before: undefined, after: region }],
    });
    setDraft(null);
    setSelection({ kind: 'region', id });
  }

  private hitHandle(event: PointerEvent): VertexDragState | null {
    const bounds = this.element.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(pointer, this.camera);
    const hits = this.raycaster.intersectObjects(
      [...this.handleGroup.children, ...this.pathHandleGroup.children], false,
    );
    const hit = hits[0]?.object;
    if (!hit) return null;
    const owner = resolveSelection(hit);
    const vertexIndex = hit.userData.vertexIndex;
    if (typeof vertexIndex !== 'number') return null;
    const { project } = this.store.getState();
    if (owner?.kind === 'region') {
      const index = project.regions.findIndex((entry) => entry.id === owner.id);
      const before = project.regions[index]?.outline[vertexIndex];
      if (index < 0 || !before) return null;
      return { kind: 'region', id: owner.id, index, vertexIndex, before };
    }
    if (owner?.kind === 'path') {
      const index = project.paths.findIndex((entry) => entry.id === owner.id);
      const before = project.paths[index]?.points[vertexIndex];
      if (index < 0 || !before) return null;
      return { kind: 'path', id: owner.id, index, vertexIndex, before };
    }
    return null;
  }

  private startVertexDrag(event: PointerEvent): boolean {
    const handle = this.hitHandle(event);
    if (!handle) return false;
    this.dragState = handle;
    return true;
  }

  private previewVertexDrag(point: Vec2): void {
    const drag = this.dragState;
    if (!drag) return;
    if (drag.kind === 'region') {
      const region = this.store.getState().project.regions[drag.index];
      if (!region || region.id !== drag.id) return;
      const outline = region.outline.map((vertex, index) => (index === drag.vertexIndex ? point : vertex));
      const visual = this.regionVisuals.get(drag.id);
      if (visual) {
        visual.fill.geometry.dispose();
        visual.fill.geometry = buildFillGeometry(outline);
        visual.outline.geometry.dispose();
        visual.outline.geometry = buildOutlineGeometry(outline, OUTLINE_Y);
      }
      const handle = this.handleGroup.children.find((child) => child.userData.vertexIndex === drag.vertexIndex);
      if (handle) handle.position.copy(toWorld(point, HANDLE_Y));
      return;
    }
    const path = this.store.getState().project.paths[drag.index];
    if (!path || path.id !== drag.id) return;
    const points = path.points.map((vertex, index) => (index === drag.vertexIndex ? point : vertex));
    const visual = this.pathVisuals.get(drag.id);
    if (visual) {
      visual.line.geometry.dispose();
      visual.line.geometry = buildOutlineGeometry(points, PATH_LINE_Y);
    }
    const handle = this.pathHandleGroup.children.find((child) => child.userData.vertexIndex === drag.vertexIndex);
    if (handle) handle.position.copy(toWorld(point, PATH_HANDLE_Y));
  }

  private commitVertexDrag(point: Vec2): void {
    const drag = this.dragState;
    this.dragState = null;
    if (!drag || samePoint(drag.before, point)) return;
    const { execute } = this.store.getState();
    if (drag.kind === 'region') {
      execute({
        id: crypto.randomUUID(), label: '调整区域顶点',
        scope: { kind: 'region', id: drag.id },
        coalesceKey: `region:${drag.id}:outline`,
        patches: [{
          path: ['regions', drag.index, 'outline', drag.vertexIndex],
          before: drag.before,
          after: point,
        }],
      });
      return;
    }
    execute({
      id: crypto.randomUUID(), label: '调整道路顶点',
      scope: { kind: 'path', id: drag.id },
      coalesceKey: `path:${drag.id}:points`,
      patches: [{
        path: ['paths', drag.index, 'points', drag.vertexIndex],
        before: drag.before,
        after: point,
      }],
    });
  }

  private pickSelection(event: PointerEvent): void {
    this.setRaycasterFromEvent(event);
    const targets = [
      ...this.layerGroup.children.filter((child) => child !== this.draftGroup),
      ...this.pathLayer.children,
      ...this.assetLayer.children.filter((child) => child !== this.assetPreviewGroup),
    ];
    const hits = this.raycaster.intersectObjects(targets, true);
    // 生成路面等 path-network 派生对象不可选：取第一个能解析到设计对象的命中。
    // 底图平面（userData.referenceImage=true）明确排除，绝不因点选底图产生选择。
    let owner: Selection | null = null;
    for (const hit of hits) {
      if (hit.object.userData?.referenceImage === true) continue;
      owner = resolveSelection(hit.object);
      if (owner) break;
    }
    this.store.getState().setSelection(owner);
  }

  private readonly onPointerDown = (event: PointerEvent): void => {
    if (this.disposed || event.target !== this.element || event.button !== 0) return;
    const { tool, placingAssetId } = this.store.getState();
    if (tool === 'draw-region' || tool === 'draw-path') {
      const point = this.groundPointFromEvent(event);
      if (point) this.addDraftPoint(point, tool);
      return;
    }
    if (tool === 'place-asset') {
      // 单击放置：位置来自支撑射线，R 预览旋转随放置提交后复位。
      if (!placingAssetId) return;
      const point = this.supportPointFromEvent(event);
      if (!point) return;
      event.stopPropagation();
      this.store.getState().placeAsset(placingAssetId, [point.x, point.y, point.z], this.previewRotation);
      this.previewRotation = 0;
      this.updatePreviewHeading();
      return;
    }
    if (tool === 'move' || tool === 'rotate' || tool === 'scale') {
      if (this.startAssetGesture(event, tool)) {
        event.stopPropagation();
        return;
      }
      return;
    }
    if (tool !== 'select') return;
    if (this.startVertexDrag(event)) {
      event.stopPropagation();
      return;
    }
    this.pressState = { clientX: event.clientX, clientY: event.clientY, moved: false };
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (this.disposed) return;
    if (this.assetGesture) {
      this.updateAssetGesture(event);
      return;
    }
    if (this.dragState) {
      const point = this.groundPointFromEvent(event);
      if (point) this.previewVertexDrag(point);
      return;
    }
    if (this.pressState
      && (Math.abs(event.clientX - this.pressState.clientX) > CLICK_SLOP_PX
        || Math.abs(event.clientY - this.pressState.clientY) > CLICK_SLOP_PX)) {
      this.pressState.moved = true;
    }
    if (event.target !== this.element) return;
    const { tool } = this.store.getState();
    if (tool === 'place-asset') {
      const support = this.supportPointFromEvent(event);
      if (support) {
        this.moveAssetPreview(support);
        this.store.getState().setCursor({ x: support.x, y: -support.z });
      }
      return;
    }
    const point = this.groundPointFromEvent(event);
    if (point) this.store.getState().setCursor(point);
    const { draft } = this.store.getState();
    if (draft && draft.points.length > 0 && this.rubberLine.visible && point) {
      const positions = this.rubberLine.geometry.getAttribute('position');
      positions.setXYZ(1, point.x, OUTLINE_Y, -point.y);
      positions.needsUpdate = true;
    }
  };

  private readonly onPointerUp = (event: PointerEvent): void => {
    if (this.disposed) return;
    if (this.assetGesture) {
      this.commitAssetGesture(event);
      return;
    }
    if (this.dragState) {
      const point = this.groundPointFromEvent(event);
      if (point) this.commitVertexDrag(point);
      else this.dragState = null;
      return;
    }
    const press = this.pressState;
    this.pressState = null;
    if (!press || press.moved) return;
    if (event.target !== this.element) return;
    if (this.store.getState().tool !== 'select') return;
    this.pickSelection(event);
  };

  private readonly onPointerCancel = (): void => {
    this.dragState = null;
    this.pressState = null;
    this.assetGesture = null;
  };

  private readonly onPointerLeave = (): void => {
    if (this.disposed) return;
    this.store.getState().setCursor(null);
  };

  private readonly onDoubleClick = (): void => {
    const { tool } = this.store.getState();
    if (this.disposed || (tool !== 'draw-region' && tool !== 'draw-path')) return;
    this.finishDraft();
  };

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (this.disposed || event.defaultPrevented) return;
    // 放置预览中的 R 只旋转预览（每次 15°），不切换工具。
    if (event.key.toLowerCase() === 'r' && !isEditingTarget(event.target)) {
      const { tool } = this.store.getState();
      if (tool === 'place-asset') {
        event.preventDefault();
        this.previewRotation += PREVIEW_ROTATE_STEP;
        this.updatePreviewHeading();
        return;
      }
    }
    if (event.key !== 'Enter' || isEditingTarget(event.target)) return;
    const { draft } = this.store.getState();
    if (!draft) return;
    event.preventDefault();
    this.finishDraft();
  };
}
