import * as THREE from 'three';
import type { SemanticCommand } from '../domain/commands';
import type { ParkPath, ParkProject, Region, Vec2, Vec3Tuple } from '../domain/project';
import { validatePolygon } from '../domain/polygon';
import type { DraftOutline, EdgeReuseDraft, Selection, ToolId } from '../state/editorStore';
import type { ProceduralAssetId } from '../assets/types';
import { roadPresetOf } from '../generation/roadPresets';
import { wallPresetOf } from '../generation/wallPath';
import { hedgePresetOf } from '../generation/hedgePath';
import {
  buildEdgeReusePreview, nearestOutlineEdge, resolveEdgeChainForPreview,
} from '../generation/edgeReuse';
import { pickSupportSurface, resolveSelection } from './selection';
import { disposeObject3D } from './threeResources';
import { enableOverlayPicking, markViewportOverlay, overlayColor } from './viewportOverlay';
import type { OutlinePreviewHost } from './transformGizmo';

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
    /** 绘制携带的道路预设（计划 Task 6）：draw-path 完成时写入新路径。 */
    drawingPathPreset: string;
    /** 绘制携带的路径类别（计划 Task 7）：wall 分流围墙落径，其余按道路完成。 */
    drawingPathCategory: 'road' | 'wall' | 'hedge';
    selection: Selection | null;
    draft: DraftOutline | null;
    /** 边线转路径预览态（计划 Task 10）：激活期间画布点选＝边拾取。 */
    edgeReuse: EdgeReuseDraft | null;
    execute(command: SemanticCommand): void;
    setSelection(selection: Selection | null): void;
    setTool(tool: ToolId): void;
    setCursor(position: Vec2 | null): void;
    setDraft(draft: DraftOutline | null): void;
    /** 边拾取结果写回预览态（首点起点/次点终点/再次重启）。 */
    pickEdgeReuseEdge(edgeIndex: number): void;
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

const FILL_Y = 0.05;
const OUTLINE_Y = 0.07;
const HANDLE_Y = 0.1;
/** 道路中性折线/手柄高度：高于路面（0.06）避免被生成路面遮住。 */
const PATH_LINE_Y = 0.07;
const PATH_HANDLE_Y = 0.1;
/**
 * 边线转路径预览（计划 Task 10）：链高亮线与偏移/开口预览线分层高度（高于
 * 道路中性折线，低于顶点手柄覆盖层）；预览色沿用顶点手柄琥珀对比色。边拾取
 * 容差 1m（点边中点容差内命中、远距不误拾）。
 */
const EDGE_REUSE_CHAIN_Y = 0.09;
const EDGE_REUSE_PREVIEW_Y = 0.11;
const EDGE_REUSE_PREVIEW_COLOR = 0xffb020;
const EDGE_PICK_TOLERANCE = 1.0;
/**
 * 配色（2026-11-26 裁定「阻塞项 1」）：这里写的仍是对照渲染器色调映射（ACES × 0.62）
 * 编写的场景色，括号里是它在屏幕上的样子；本控制器画的一切都是界面叠加物，不进色调
 * 映射，所以取用时经 overlayColor 换算成屏幕上不变的显示色（见 viewportOverlay.ts）。
 */
const NEUTRAL_LINE = 0xb9c8be;
const NEUTRAL_FILL = 0x9db2a4;
const SELECTED_LINE = 0xe4f2e6;
const SELECTED_FILL = 0xaad2b0;
const DRAFT_LINE = 0xeef5ef;
const NEUTRAL_LINE_COLOR = overlayColor(NEUTRAL_LINE);
const NEUTRAL_FILL_COLOR = overlayColor(NEUTRAL_FILL);
const SELECTED_LINE_COLOR = overlayColor(SELECTED_LINE);
const SELECTED_FILL_COLOR = overlayColor(SELECTED_FILL);
/**
 * 顶点手柄定档（计划 Task 2 Step 6，阶段 1 遗留③）：0.45×0.09 暗黄薄块在
 * 花坛土面（params.height≈0.18）与路面下被遮且对比弱——调大平面尺寸与厚度、
 * 换高饱和琥珀对比色，并关深度测试＋提渲染序（overlay 语义：手柄不被任何
 * 生成内容遮挡）。取证对比见 docs/acceptance/stage2/task-2b-handles-*.png。
 */
const HANDLE_COLOR = 0xffb020;
const HANDLE_SIZE_XZ = 0.62;
const HANDLE_SIZE_Y = 0.14;
const HANDLE_RENDER_ORDER = 10;
const CLICK_SLOP_PX = 4;
const DUPLICATE_EPSILON = 1e-6;
/** 放置预览每次 R 旋转 15°（计划 Task 7）。 */
const PREVIEW_ROTATE_STEP = Math.PI / 12;
/** 预览环半径（米）：树干锚点附近的放置指示。 */
const PREVIEW_RING_RADIUS = 0.9;
/** 支撑面高度探测射线起点高度（米）。 */
const SUPPORT_PROBE_ORIGIN_Y = 500;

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

export class DrawingController implements OutlinePreviewHost {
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
  private readonly edgeReuseGroup = new THREE.Group();
  private readonly assetPreviewGroup = new THREE.Group();
  private readonly assetPreviewRing: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly assetPreviewArrow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly rubberLine: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>;
  private dragState: VertexDragState | null = null;
  private pressState: PressState | null = null;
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
    // 本控制器画的都是界面叠加物（three 的 1 号图层，见 viewportOverlay.ts）；拾取手柄、
    // 点选中性轮廓要测得到它们，射线得放开这一层——世界物体的候选集合不变。
    enableOverlayPicking(this.raycaster);

    this.handleGroup.name = 'region-handles';
    this.draftGroup.name = 'region-draft';
    this.layerGroup.add(this.handleGroup, this.draftGroup);
    this.pathHandleGroup.name = 'path-handles';
    this.pathLayer.add(this.pathHandleGroup);
    // 边线转路径预览（计划 Task 10）：链高亮＋偏移/开口预览线（路径图层，
    // 编辑器专用，不进 ArtifactCache/快照——预览态不改设计源）。
    this.edgeReuseGroup.name = 'edge-reuse-preview';
    this.pathLayer.add(this.edgeReuseGroup);
    // 资产放置预览：支撑面上的环 + 朝向箭头（编辑器专用，不进 ArtifactCache/快照）。
    this.assetPreviewGroup.name = 'asset-placement-preview';
    this.assetPreviewGroup.visible = false;
    this.assetPreviewRing = new THREE.Mesh(
      new THREE.RingGeometry(PREVIEW_RING_RADIUS * 0.92, PREVIEW_RING_RADIUS, 48),
      new THREE.MeshBasicMaterial({ color: overlayColor(DRAFT_LINE), transparent: true, opacity: 0.75, side: THREE.DoubleSide }),
    );
    this.assetPreviewRing.rotation.x = -Math.PI / 2;
    this.assetPreviewArrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.16, 0.5, 12),
      new THREE.MeshBasicMaterial({ color: overlayColor(HANDLE_COLOR) }),
    );
    this.assetPreviewArrow.rotation.x = Math.PI / 2;
    this.assetPreviewArrow.position.set(PREVIEW_RING_RADIUS, 0.12, 0);
    const arrowPivot = new THREE.Group();
    arrowPivot.add(this.assetPreviewArrow);
    arrowPivot.name = 'asset-preview-heading';
    this.assetPreviewGroup.add(this.assetPreviewRing, arrowPivot);
    this.assetLayer.add(this.assetPreviewGroup);
    markViewportOverlay(this.assetPreviewGroup);
    this.rubberLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
      new THREE.LineBasicMaterial({ color: overlayColor(DRAFT_LINE), transparent: true, opacity: 0.55 }),
    );
    this.rubberLine.frustumCulled = false;
    this.rubberLine.visible = false;
    this.draftGroup.add(this.rubberLine);
    markViewportOverlay(this.rubberLine);

    window.addEventListener('pointerdown', this.onPointerDown, { capture: true });
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerCancel);
    this.element.addEventListener('dblclick', this.onDoubleClick);
    this.element.addEventListener('contextmenu', this.onContextMenu);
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
    this.element.removeEventListener('contextmenu', this.onContextMenu);
    window.removeEventListener('keydown', this.onKeyDown);
    this.element.removeEventListener('pointerleave', this.onPointerLeave);
    disposeObject3D(this.handleGroup);
    disposeObject3D(this.draftGroup);
    disposeObject3D(this.pathHandleGroup);
    disposeObject3D(this.assetPreviewGroup);
    disposeObject3D(this.edgeReuseGroup);
    this.handleGroup.clear();
    this.draftGroup.clear();
    this.pathHandleGroup.clear();
    this.assetPreviewGroup.clear();
    this.edgeReuseGroup.clear();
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
        // 区域可视化就位（与幻影手柄同一机理，见 syncHandles）：新建的 fill 绕 x 轴转 −90° 并抬高，世界矩阵要到
        // 下一次渲染才更新，在那之前它还是一块立在 z=0 平面里的竖面（设计 x→世界 x、设计 y→世界 y）。撤销／重做
        // 在同一个同步任务里重建可视化后、首帧渲染前点击画布，pickSelection 的射线会打到这块竖面而误选该区域
        // （只影响选择，不改数据）。加进场景后立刻连祖先链一起刷新，结果与下一帧渲染算出的逐位相同。
        // 轮廓线与路径可视化的几何本来就按世界坐标写、自身不带变换，单位阵就是它们的最终值，不在其列。
        visual.group.updateWorldMatrix(true, true);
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

  private updatePreviewHeading(): void {
    const heading = this.assetPreviewGroup.getObjectByName('asset-preview-heading');
    if (heading) heading.rotation.y = this.previewRotation;
  }

  private moveAssetPreview(point: THREE.Vector3): void {
    this.assetPreviewGroup.position.set(point.x, point.y + 0.02, point.z);
    this.assetPreviewGroup.visible = true;
  }

  /** gizmo 拖拽期间的区域/道路中性轮廓实时预览（计划 Task 2 Step 4）。 */
  applyOutlinePreview(kind: 'region' | 'path', id: string, matrix: THREE.Matrix4): void {
    const group = kind === 'region' ? this.regionVisuals.get(id)?.group : this.pathVisuals.get(id)?.group;
    if (!group) return;
    matrix.decompose(group.position, group.quaternion, group.scale);
  }

  resetOutlinePreview(kind: 'region' | 'path', id: string): void {
    const group = kind === 'region' ? this.regionVisuals.get(id)?.group : this.pathVisuals.get(id)?.group;
    if (!group) return;
    group.position.set(0, 0, 0);
    group.quaternion.identity();
    group.scale.set(1, 1, 1);
  }

  /** 世界 (x, z) 处的支撑面高度（土壤/路面/地面顶面）；gizmo 资产平移落点吸附用。 */
  supportHeightAt(x: number, z: number): number | null {
    this.raycaster.set(
      new THREE.Vector3(x, SUPPORT_PROBE_ORIGIN_Y, z),
      new THREE.Vector3(0, -1, 0),
    );
    const point = pickSupportSurface(this.raycaster, [this.layerGroup, this.pathLayer]);
    return point ? point.y : null;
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
      new THREE.LineBasicMaterial({ color: overlayColor(DRAFT_LINE), transparent: true, opacity: 0.9 }),
    );
    line.frustumCulled = false;
    this.draftGroup.add(line);
    const dotGeometry = new THREE.BoxGeometry(0.32, 0.05, 0.32);
    const dotMaterial = new THREE.MeshBasicMaterial({ color: overlayColor(DRAFT_LINE) });
    for (const point of draft.points) {
      const dot = new THREE.Mesh(dotGeometry, dotMaterial);
      dot.position.copy(toWorld(point, HANDLE_Y));
      this.draftGroup.add(dot);
    }
    markViewportOverlay(this.draftGroup);
    this.rubberLine.geometry.setFromPoints([
      toWorld(draft.points[draft.points.length - 1]!, OUTLINE_Y),
      toWorld(draft.points[draft.points.length - 1]!, OUTLINE_Y),
    ]);
    this.rubberLine.visible = true;
  }

  /**
   * 边线转路径预览同步（计划 Task 10）：以预览态＋当前区域轮廓为唯一输入重建
   * 预览线（链高亮＝亮色细线；偏移/开口结果＝琥珀线，开口断口由分段自然显
   * 现）。纯预览——不触碰设计源与 ArtifactCache。
   */
  syncEdgeReuse(draft: EdgeReuseDraft | null, regions: ReadonlyArray<Region>): void {
    if (this.disposed) return;
    for (const child of [...this.edgeReuseGroup.children]) {
      this.edgeReuseGroup.remove(child);
      disposeObject3D(child);
    }
    if (!draft) return;
    const region = regions.find((entry) => entry.id === draft.regionId);
    if (!region) return;
    const chain = resolveEdgeChainForPreview(region.outline, draft.startEdge, draft.endEdge);
    const chainLine = new THREE.Line(
      buildOutlineGeometry(chain.points, EDGE_REUSE_CHAIN_Y),
      new THREE.LineBasicMaterial({ color: overlayColor(DRAFT_LINE), transparent: true, opacity: 0.95 }),
    );
    chainLine.frustumCulled = false;
    this.edgeReuseGroup.add(chainLine);
    const preview = buildEdgeReusePreview(region.outline, {
      startEdge: draft.startEdge, endEdge: draft.endEdge, side: draft.side,
      distance: draft.distance, openingAt: draft.openingAt, openingWidth: draft.openingWidth,
    });
    preview.segments.forEach((segment, index) => {
      const closed = preview.closed && index === 0;
      const points = closed ? [...segment, segment[0]!] : segment;
      const line = new THREE.Line(
        buildOutlineGeometry(points, EDGE_REUSE_PREVIEW_Y),
        new THREE.LineBasicMaterial({ color: overlayColor(EDGE_REUSE_PREVIEW_COLOR), transparent: true, opacity: 0.95 }),
      );
      line.frustumCulled = false;
      this.edgeReuseGroup.add(line);
    });
    markViewportOverlay(this.edgeReuseGroup);
  }

  /**
   * 边拾取（计划 Task 10）：预览态激活＋选择工具下，画布左键全部由边拾取消费
   * （命中边写预览态；未命中维持原态——不起选择、不拖手柄）。返回是否已消费。
   */
  private consumeEdgeReusePick(event: PointerEvent): boolean {
    const { edgeReuse, tool, project } = this.store.getState();
    if (!edgeReuse || tool !== 'select') return false;
    const region = project.regions.find((entry) => entry.id === edgeReuse.regionId);
    if (!region) return false;
    const point = this.groundPointFromEvent(event);
    if (!point) return true;
    const edge = nearestOutlineEdge(region.outline, point, EDGE_PICK_TOLERANCE);
    if (edge !== null) this.store.getState().pickEdgeReuseEdge(edge);
    return true;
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
    // 中性轮廓是界面叠加物：拾取要测得到它（fill 带 owner），显示不进色调映射。
    markViewportOverlay(group);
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
    visual.fill.material.color.copy(selected ? SELECTED_FILL_COLOR : NEUTRAL_FILL_COLOR);
    visual.fill.material.opacity = selected ? 0.16 : 0.08;
    visual.outline.material.color.copy(selected ? SELECTED_LINE_COLOR : NEUTRAL_LINE_COLOR);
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
    markViewportOverlay(group);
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
    visual.line.material.color.copy(selected ? SELECTED_LINE_COLOR : NEUTRAL_LINE_COLOR);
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
    const geometry = new THREE.BoxGeometry(HANDLE_SIZE_XZ, HANDLE_SIZE_Y, HANDLE_SIZE_XZ);
    const material = new THREE.MeshBasicMaterial({ color: overlayColor(HANDLE_COLOR), depthTest: false });
    path.points.forEach((point, vertexIndex) => {
      const handle = new THREE.Mesh(geometry, material);
      handle.renderOrder = HANDLE_RENDER_ORDER;
      handle.position.copy(toWorld(point, PATH_HANDLE_Y));
      handle.userData.owner = { kind: 'path', id: path.id } satisfies Selection;
      handle.userData.vertexIndex = vertexIndex;
      this.pathHandleGroup.add(handle);
    });
    markViewportOverlay(this.pathHandleGroup);
    // 手柄是整组重建的：新手柄的 matrixWorld 要到下一次渲染才更新，在那之前还是单位阵（全在原点），
    // hitHandle／pickSelection 的射线会把点击判到「原点处的手柄」上并起手拖走顶点（幻影手柄）。
    // 重建后立刻连祖先链一起刷新，结果与下一帧渲染算出的逐位相同（区域手柄 syncHandles 同此）。
    this.pathHandleGroup.updateWorldMatrix(true, true);
  }

  private syncHandles(regions: ReadonlyArray<Region>, selectedRegionId: string | null): void {
    for (const child of [...this.handleGroup.children]) {
      this.handleGroup.remove(child);
      disposeObject3D(child);
    }
    if (!selectedRegionId) return;
    const region = regions.find((entry) => entry.id === selectedRegionId);
    if (!region) return;
    const geometry = new THREE.BoxGeometry(HANDLE_SIZE_XZ, HANDLE_SIZE_Y, HANDLE_SIZE_XZ);
    const material = new THREE.MeshBasicMaterial({ color: overlayColor(HANDLE_COLOR), depthTest: false });
    region.outline.forEach((point, vertexIndex) => {
      const handle = new THREE.Mesh(geometry, material);
      handle.renderOrder = HANDLE_RENDER_ORDER;
      handle.position.copy(toWorld(point, HANDLE_Y));
      handle.userData.owner = { kind: 'region', id: region.id } satisfies Selection;
      handle.userData.vertexIndex = vertexIndex;
      this.handleGroup.add(handle);
    });
    markViewportOverlay(this.handleGroup);
    // 幻影手柄修复，同 syncPathHandles：每条命令后 applyCommand 用 structuredClone 重建 project，
    // regions 身份一变 updateRegions 就到这里重建手柄；不等下一帧渲染就把世界矩阵刷新到位，
    // 渲染前点击画布不会再命中「原点处的手柄」。
    this.handleGroup.updateWorldMatrix(true, true);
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

  /**
   * 路径草稿：两个以上点按绘制携带类别生成 ParkPath（Task 6 道路／Task 7 围墙
   * ／Task 8 绿篱）——道路＝预设＋默认宽度；围墙＝预设＋默认厚度/高度/柱距
   * （铁艺柱距随配方）；绿篱＝预设＋默认厚度/高度/密度。
   */
  private finishPathDraft(): void {
    const {
      draft, setDraft, execute, project, setSelection, drawingPathPreset, drawingPathCategory,
    } = this.store.getState();
    if (!draft) return;
    const points = dropTrailingDuplicate(draft.points);
    if (points.length < 2) {
      setDraft({ points, errors: [] });
      return;
    }
    const id = crypto.randomUUID();
    let path: ParkPath;
    let label: string;
    if (drawingPathCategory === 'wall') {
      const recipe = wallPresetOf(drawingPathPreset);
      path = {
        id, kind: 'path', points,
        category: 'wall', preset: recipe.id,
        params: {
          width: recipe.defaultThickness,
          height: recipe.defaultHeight,
          ...(recipe.defaultPostSpacing !== null && { postSpacing: recipe.defaultPostSpacing }),
        },
        seed: hashString(id), layerId: 'layer-paths',
      };
      label = '绘制围墙';
    } else if (drawingPathCategory === 'hedge') {
      const recipe = hedgePresetOf(drawingPathPreset);
      path = {
        id, kind: 'path', points,
        category: 'hedge', preset: recipe.id,
        params: {
          width: recipe.defaultThickness,
          height: recipe.defaultHeight,
          density: recipe.defaultDensity,
        },
        seed: hashString(id), layerId: 'layer-paths',
      };
      label = '绘制绿篱';
    } else {
      const recipe = roadPresetOf(drawingPathPreset);
      path = {
        id, kind: 'path', points,
        category: 'road', preset: recipe.id,
        params: { width: recipe.defaultWidth }, seed: hashString(id), layerId: 'layer-paths',
      };
      label = '绘制道路';
    }
    execute({
      id: crypto.randomUUID(), label, scope: { kind: 'path', id: path.id },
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
    // 边线转路径预览态优先消费画布左键（边拾取；计划 Task 10）。
    if (this.consumeEdgeReusePick(event)) {
      event.stopPropagation();
      return;
    }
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
      // 变换 gizmo 自行消费指针事件（TransformControls），此处不拦截。
      return;
    }
    if (tool !== 'select') return;
    // Ctrl＋左键＝无中键平移兜底（计划 Task 2 Step 3）：不产生点击选择。
    if (event.ctrlKey || event.metaKey) return;
    if (this.startVertexDrag(event)) {
      event.stopPropagation();
      return;
    }
    this.pressState = { clientX: event.clientX, clientY: event.clientY, moved: false };
  };

  private readonly onPointerMove = (event: PointerEvent): void => {
    if (this.disposed) return;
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

  /**
   * pointercancel 回滚（计划 Task 13 项 1）：顶点拖动预览直接改写中性可视化
   * 几何与手柄位置，设计源在手势期间未提交。手势被系统打断（触控抢占、
   * Alt+Tab 等）时按设计源重建被拖对象的可视化与手柄——预览回滚到手势前，
   * 不残留「画面已动、设计源未提交」的半提交状态；迟到的 pointerup 因
   * dragState 已清空不会再提交任何命令。
   */
  private readonly onPointerCancel = (): void => {
    const drag = this.dragState;
    this.dragState = null;
    this.pressState = null;
    if (!drag) return;
    const { project, selection } = this.store.getState();
    if (drag.kind === 'region') {
      const region = project.regions.find((entry) => entry.id === drag.id);
      const visual = this.regionVisuals.get(drag.id);
      const selected = selection?.kind === 'region' && selection.id === drag.id;
      if (region && visual) this.refreshRegionVisual(visual, region, selected);
      this.syncHandles(project.regions, selected ? drag.id : null);
      return;
    }
    const path = project.paths.find((entry) => entry.id === drag.id);
    const visual = this.pathVisuals.get(drag.id);
    const selected = selection?.kind === 'path' && selection.id === drag.id;
    if (path && visual) this.refreshPathVisual(visual, path, selected);
    this.syncPathHandles(project.paths, selected ? drag.id : null);
  };

  /** 工具/绘制激活时右键取消回选择工具（计划 Task 2 Step 3）；视口不弹上下文菜单。 */
  private readonly onContextMenu = (event: MouseEvent): void => {
    event.preventDefault();
    if (this.disposed) return;
    const { tool, draft, setDraft, setTool } = this.store.getState();
    if (draft) setDraft(null);
    if (tool !== 'select') setTool('select');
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
