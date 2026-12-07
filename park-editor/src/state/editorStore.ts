import { create } from 'zustand';
import { applyCommand, coalesceCommands, type FieldPatch, type SemanticCommand } from '../domain/commands';
import type { OwnerRef } from '../domain/generation';
import {
  cameraFitsSite, computeSiteCameraPose, createDefaultProject, REFERENCE_DEFAULT_OPACITY, type AssetInstance,
  type CameraPose, type ParkPath,
  type ParkProject, type PathCategory, type ReferenceImage, type Region, type RegionCategory, type Vec2, type Vec3Tuple,
} from '../domain/project';
import { isGroundPreset } from '../domain/groundPreset';
import { ASSET_CATALOG, morphSeedOf } from '../assets/catalog';
import type { ProceduralAssetId } from '../assets/types';
import type { RecoveryRecord } from '../persistence/recoveryDb';
import {
  DEFAULT_ROAD_PRESET, isRoadPreset, roadPresetOf,
} from '../generation/roadPresets';
import { DEFAULT_WALL_PRESET, isWallPreset, wallPresetOf } from '../generation/wallPath';
import { DEFAULT_HEDGE_PRESET, isHedgePreset, hedgePresetOf } from '../generation/hedgePath';
import {
  buildEdgeReusePreview, type EdgeOffsetSide, type EdgeReuseSettings,
} from '../generation/edgeReuse';
import {
  buildTransformCommand, type TransformDelta, type TransformTarget,
} from '../runtime/transformGizmo';
import { hashString } from '../runtime/drawingController';
import {
  detachOwnerOf, detachSourceNameOf, enumerateDetachAssets,
  type DetachInstanceSource, type DetachTarget,
} from '../generation/detachAssets';

/**
 * 工具集（计划 Task 2 Step 3）：删除「平移」工具——导航改由中键/滚轮手势承担；
 * move/rotate/scale 由 TransformControls gizmo 承担（W/E/R 进入，Q 回选择）。
 */
export type ToolId =
  | 'select' | 'draw-region' | 'draw-path'
  | 'place-asset' | 'move' | 'rotate' | 'scale';

/** 资产变换补丁：只提交变化字段，before 由当前设计源捕获（Task 7）。 */
export interface AssetTransformPatch {
  position?: Vec3Tuple;
  rotationY?: number;
  scale?: number;
}

/** 底图变换补丁（Task 8）：position 为 [x, z] 世界坐标，只提交变化字段。 */
export interface ReferenceImagePatch {
  position?: [number, number];
  rotation?: number;
  scale?: number;
  opacity?: number;
  visible?: boolean;
  locked?: boolean;
}

/** 数值输入/手势的等比缩放范围（计划 Task 7：clamp 0.1–10）。 */
export const ASSET_SCALE_MIN = 0.1;
export const ASSET_SCALE_MAX = 10;
/**
 * 语义选择（计划 Task 1 底图选择正式化）：在既有三 kind 上扩展 `reference-image`，
 * 沿用既有 ReferenceImage 项目数据、不新增业务对象；id 固定为场景树底图节点 id。
 */
export interface Selection {
  kind: 'region' | 'path' | 'asset' | 'reference-image';
  id: string;
}
export interface DraftOutline { points: Vec2[]; errors: string[] }
/**
 * 边线转路径预览态（计划 Task 10）：区域轮廓边链→偏移/开口的实时预览参数。
 * 与 draft 同语义——工作区瞬态：不进撤销栈、reset 清空、预览期间不改设计源；
 * 确认（confirmEdgeReuse）才以一条命令建路径快照（闭合边界→闭合路径／局部
 * 边→开放路径），源区域不变、无隐式同步。
 */
export interface EdgeReuseDraft {
  regionId: string;
  /** 入口按钮决定的默认类别（围墙/绿篱）；路径类别可后续切换。 */
  category: 'wall' | 'hedge';
  startEdge: number | null;
  endEdge: number | null;
  side: EdgeOffsetSide;
  distance: number;
  openingAt: number;
  openingWidth: number;
}
/** 生成瞬态（非项目数据、不进撤销栈）：owner key → 最新生成状态。 */
export interface GenerationState {
  status: 'pending' | 'ready' | 'failed';
  message?: string;
  elapsedMs?: number;
}
/**
 * 三区停靠布局状态（计划 Task 1）：右栏上场景树/下上下文各自可折叠，
 * 底部资产库可折叠成窄条；折叠态是用户工作区偏好，不随选择/项目切换重置。
 */
export type LayoutPanelId = 'sceneTreeCollapsed' | 'contextCollapsed' | 'assetLibraryCollapsed';
export interface LayoutState {
  sceneTreeCollapsed: boolean;
  contextCollapsed: boolean;
  assetLibraryCollapsed: boolean;
}
interface UiState { layout: LayoutState; pure3d: boolean }
/** 文件操作结果（Task 9）：保存/打开的成功或失败消息，状态栏可见。 */
export interface FileStatus { kind: 'info' | 'error'; text: string }
/** 启动发现的恢复点（Task 10）：非空时渲染恢复对话框，用户必须选择恢复或忽略。 */
export type RecoveryPrompt = RecoveryRecord;
interface EditorState {
  project: ParkProject; revision: number; selection: Selection | null; tool: ToolId;
  placingAssetId: ProceduralAssetId | null;
  /** 放置携带的预设（计划 Task 2 Step 5）：来自资产卡所选预设，落点写入实例。 */
  placingAssetPreset: string | null;
  /**
   * 绘制携带的路径类别＋预设（计划 Task 6/T7）：draw-path 完成时按当前类别＋
   * 预设落新路径（道路＝默认宽度；围墙＝默认厚度/高度/柱距）。工作区偏好
   * 语义，不进撤销栈、reset 不重置；类别切换带出该类别默认预设。
   */
  drawingPathCategory: PathCategory;
  drawingPathPreset: string;
  cursor: Vec2 | null; draft: DraftOutline | null; edgeReuse: EdgeReuseDraft | null;
  generation: Record<string, GenerationState>;
  fileStatus: FileStatus | null; saveBusy: boolean;
  recoveryPrompt: RecoveryPrompt | null;
  ui: UiState; undoStack: SemanticCommand[]; redoStack: SemanticCommand[];
  reset(project: ParkProject): void; execute(command: SemanticCommand): void;
  renameProject(name: string): void; toggleGrid(): void; undo(): void; redo(): void;
  setSiteDimension(dimension: 'width' | 'depth', value: number): void;
  setSunAngle(angle: 'sunAzimuth' | 'sunElevation', value: number): void;
  setGridSize(size: number): void;
  setGroundPreset(preset: string): void;
  toggleLayer(layerId: string): void;
  recordCameraGesture(before: CameraPose, after: CameraPose): void;
  setTool(tool: ToolId): void; togglePanel(key: 'pure3d'): void; toggleLayoutPanel(id: LayoutPanelId): void;
  beginPlaceAsset(assetId: ProceduralAssetId, preset?: string): void;
  placeAsset(assetId: ProceduralAssetId, position: Vec3Tuple, rotationY?: number): void;
  updateAssetTransform(assetId: string, transform: AssetTransformPatch, options?: {
    label?: string; coalesceKey?: string;
  }): void;
  /** gizmo 变换提交（计划 Task 2）：一次拖拽一条命令，gestureId 即手势合并键。 */
  commitTransform(target: TransformTarget, delta: TransformDelta, gestureId: string): void;
  deleteSelection(): void;
  setSelection(selection: Selection | null): void;
  setCursor(position: Vec2 | null): void;
  setDraft(draft: DraftOutline | null): void;
  setRegionCategory(regionId: string, category: RegionCategory | null): void;
  setRegionPreset(regionId: string, preset: string | null): void;
  /** 区域参数键（Task 4 扩；Task 5 扩 formal-bed 行距/列距；Task 11 扩停车布局参数）。 */
  setRegionParam(
    regionId: string,
    key: 'density' | 'height' | 'undulation' | 'depth' | 'rowSpacing' | 'columnSpacing'
      | 'parkingAngle' | 'parkingRows' | 'parkingDirection' | 'parkingMargin'
      | 'stallWidth' | 'stallDepth' | 'aisleWidth',
    value: number,
  ): void;
  setPathParam(
    pathId: string,
    key: 'width' | 'height' | 'postSpacing' | 'density',
    value: number,
  ): void;
  /**
   * 设置路径预设（计划 Task 6 道路／Task 7 围墙／Task 8 绿篱）：预设＝完整
   * 配方——单命令同改 preset 与配方默认参数（道路＝宽度；围墙＝厚度/高度/
   * 柱距；绿篱＝厚度/高度/密度，撤销/重做一次全覆盖）；未知或相同预设不产生
   * 命令。
   */
  setPathPreset(pathId: string, preset: string): void;
  /** 绘制携带类别切换（带出该类别默认预设；非路径类别忽略；不进撤销栈）。 */
  setDrawingPathCategory(category: string): void;
  /** 绘制携带预设切换（道路/围墙目录内 id 生效；未知 id 忽略；不进撤销栈）。 */
  setDrawingPathPreset(preset: string): void;
  /**
   * 边线转路径（计划 Task 10）：begin/update/pick 只写预览态（不进撤销栈）；
   * 确认＝一条命令建独立路径快照（多段一次可撤销）；取消清态无命令。
   */
  beginEdgeReuse(regionId: string, category: 'wall' | 'hedge'): void;
  updateEdgeReuse(patch: Partial<Omit<EdgeReuseDraft, 'regionId' | 'category'>>): void;
  /** 点选边：首点定起点、次点定终点、再次点选重启链。 */
  pickEdgeReuseEdge(edgeIndex: number): void;
  confirmEdgeReuse(): void;
  cancelEdgeReuse(): void;
  /**
   * 设置路径类别（计划 Task 10「类别由用户后续选择」）：单命令同改类别＋该
   * 类别默认预设＋配方默认参数（与绘制完成/预设切换同构；相同类别不产命令）。
   */
  setPathCategory(pathId: string, category: PathCategory): void;
  /** 导入参考底图：一条命令同时写 referenceImage 与参考图层 visible（Task 8）。 */
  importReferenceImage(reference: ReferenceImage): void;
  /** 底图变换经 update-reference-image 补丁命令，手势/输入可按 coalesceKey 合并。 */
  updateReferenceImage(patch: ReferenceImagePatch, options?: {
    label?: string; coalesceKey?: string;
  }): void;
  /** 复位底图：同一条命令写回初值，保留 dataUrl/name/aspectRatio/visible/locked。 */
  resetReferenceImage(): void;
  setGenerationState(owner: OwnerRef, state: GenerationState): void;
  clearGenerationState(owner: OwnerRef): void;
  setRecoveryPrompt(prompt: RecoveryPrompt | null): void;
  detachAssetLayer(target: DetachTarget, cache: DetachInstanceSource): void;
}

const generationKey = (owner: OwnerRef) => `${owner.kind}:${owner.id}`;

export interface RegionPresetOption { id: string; label: string }
export interface RegionCategoryOption {
  id: RegionCategory; label: string; defaultPreset: string; presets: RegionPresetOption[];
}

/** 类别＋预设目录：类别定义构造底线，预设是该类别下的完整配方（产品规格 §4.4）。 */
export const REGION_PRESET_CATALOG: RegionCategoryOption[] = [
  {
    id: 'grass', label: '草地', defaultPreset: 'maintained-lawn',
    presets: [{ id: 'maintained-lawn', label: '养护草坪' }, { id: 'natural-meadow', label: '自然草地' }],
  },
  {
    id: 'flowerbed', label: '花坛', defaultPreset: 'natural-mixed',
    presets: [{ id: 'natural-mixed', label: '自然混植' }, { id: 'formal-bed', label: '规则花坛' }],
  },
  {
    id: 'water', label: '水面', defaultPreset: 'natural-shoreline',
    presets: [{ id: 'natural-shoreline', label: '自然驳岸' }, { id: 'hard-shoreline', label: '硬质驳岸' }],
  },
  {
    id: 'plaza', label: '广场', defaultPreset: 'concrete',
    presets: [
      { id: 'concrete', label: '混凝土' }, { id: 'permeable-brick', label: '透水砖' },
      { id: 'stone', label: '石材' }, { id: 'asphalt', label: '沥青' },
    ],
  },
  {
    id: 'parking', label: '停车场', defaultPreset: 'asphalt-marked',
    presets: [{ id: 'asphalt-marked', label: '沥青划线' }, { id: 'paving-only', label: '仅铺装' }],
  },
];

function findRegion(project: ParkProject, regionId: string): { index: number; region: Region } | null {
  const index = project.regions.findIndex((region) => region.id === regionId);
  if (index < 0) return null;
  return { index, region: project.regions[index]! };
}

function findPath(project: ParkProject, pathId: string): { index: number; path: ParkPath } | null {
  const index = project.paths.findIndex((path) => path.id === pathId);
  if (index < 0) return null;
  return { index, path: project.paths[index]! };
}

function findAsset(project: ParkProject, assetId: string): { index: number; asset: AssetInstance } | null {
  const index = project.assets.findIndex((asset) => asset.id === assetId);
  if (index < 0) return null;
  return { index, asset: project.assets[index]! };
}

export const useEditorStore = create<EditorState>()((set) => ({
  project: createDefaultProject(), revision: 0, selection: null, tool: 'select',
  placingAssetId: null, placingAssetPreset: null,
  drawingPathCategory: 'road',
  drawingPathPreset: DEFAULT_ROAD_PRESET,
  cursor: null, draft: null, edgeReuse: null,
  generation: {}, fileStatus: null, saveBusy: false, recoveryPrompt: null,
  ui: { layout: { sceneTreeCollapsed: false, contextCollapsed: false, assetLibraryCollapsed: false }, pure3d: false },
  undoStack: [], redoStack: [],
  reset: (project) => set((state) => ({
    project, revision: 0, selection: null, tool: 'select', placingAssetId: null,
    placingAssetPreset: null,
    cursor: null, draft: null, edgeReuse: null,
    generation: {},
    undoStack: [], redoStack: [],
    // 停靠折叠态是工作区偏好（计划 Task 1）：打开/新建项目保持用户折叠态。
    ui: state.ui,
  })),
  execute: (command) => set((state) => {
    const previous = state.undoStack.at(-1);
    const merged = previous && coalesceCommands(previous, command);
    return {
      project: applyCommand(state.project, command, 'redo'), revision: state.revision + 1,
      undoStack: merged ? [...state.undoStack.slice(0, -1), merged] : [...state.undoStack, command], redoStack: [],
    };
  }),
  renameProject: (name) => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '修改项目名称', scope: { kind: 'project' }, coalesceKey: 'project:name',
    patches: [{ path: ['name'], before: useEditorStore.getState().project.name, after: name }],
  }),
  toggleGrid: () => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '切换网格', scope: { kind: 'project' },
    patches: [{ path: ['grid', 'visible'], before: useEditorStore.getState().project.grid.visible,
      after: !useEditorStore.getState().project.grid.visible }],
  }),
  setSiteDimension: (dimension, value) => {
    const project = useEditorStore.getState().project;
    const nextSite = { ...project.site, [dimension]: value };
    const patches: FieldPatch[] = [{
      path: ['site', dimension], before: project.site[dimension], after: value,
    }];
    // 机位只在「原来装得下、改完装不下」时才随新尺寸换（用户已凑近看局部时机位不动）；尺寸非法
    // （输入到一半）时不算装不装，只打尺寸补丁。
    const validSize = Number.isFinite(nextSite.width) && nextSite.width > 0
      && Number.isFinite(nextSite.depth) && nextSite.depth > 0;
    if (validSize && cameraFitsSite(project.camera, project.site)
      && !cameraFitsSite(project.camera, nextSite)) {
      patches.push({ path: ['camera'], before: project.camera, after: computeSiteCameraPose(nextSite) });
    }
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '调整场地尺寸', scope: { kind: 'project' },
      coalesceKey: `project:site.${dimension}`, patches,
    });
  },
  setSunAngle: (angle, value) => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '调整太阳角度', scope: { kind: 'project' },
    coalesceKey: `project:environment.${angle}`,
    patches: [{ path: ['environment', angle], before: useEditorStore.getState().project.environment[angle], after: value }],
  }),
  setGridSize: (size) => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '调整网格尺寸', scope: { kind: 'project' }, coalesceKey: 'project:grid.size',
    patches: [{ path: ['grid', 'size'], before: useEditorStore.getState().project.grid.size, after: size }],
  }),
  setGroundPreset: (preset) => {
    // 不是地面预设的取值直接忽略：不建命令，revision 与撤销栈都不动。
    if (!isGroundPreset(preset)) return;
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '切换地面', scope: { kind: 'project' },
      patches: [{ path: ['ground', 'preset'], before: useEditorStore.getState().project.ground.preset, after: preset }],
    });
  },
  toggleLayer: (layerId) => {
    const project = useEditorStore.getState().project;
    const index = project.layers.findIndex((layer) => layer.id === layerId);
    if (index < 0) return;
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '切换图层', scope: { kind: 'project' },
      patches: [{ path: ['layers', index, 'visible'], before: project.layers[index]!.visible,
        after: !project.layers[index]!.visible }],
    });
  },
  recordCameraGesture: (before, after) => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '设置相机', scope: { kind: 'project' },
    patches: [{ path: ['camera'], before, after }],
  }),
  undo: () => set((state) => {
    const command = state.undoStack.at(-1); if (!command) return state;
    return { project: applyCommand(state.project, command, 'undo'), revision: state.revision + 1,
      undoStack: state.undoStack.slice(0, -1), redoStack: [...state.redoStack, command] };
  }),
  redo: () => set((state) => {
    const command = state.redoStack.at(-1); if (!command) return state;
    return { project: applyCommand(state.project, command, 'redo'), revision: state.revision + 1,
      undoStack: [...state.undoStack, command], redoStack: state.redoStack.slice(0, -1) };
  }),
  setTool: (tool) => set((state) => ({
    tool,
    // 离开放置工具即清空放置目标（重新选择资产时再进入）。
    placingAssetId: tool === 'place-asset' ? state.placingAssetId : null,
    placingAssetPreset: tool === 'place-asset' ? state.placingAssetPreset : null,
  })),
  togglePanel: (key) => set((state) => ({ ui: { ...state.ui, [key]: !state.ui[key] } })),
  toggleLayoutPanel: (id) => set((state) => ({
    ui: { ...state.ui, layout: { ...state.ui.layout, [id]: !state.ui.layout[id] } },
  })),
  /** 从资产卡选择资产进入放置模式（携带卡上所选预设；库保持展开）。 */
  beginPlaceAsset: (assetId, preset) => {
    const entry = ASSET_CATALOG.find((candidate) => candidate.id === assetId);
    set({
      placingAssetId: assetId,
      placingAssetPreset: preset ?? entry?.presets[0] ?? 'default',
      tool: 'place-asset',
    });
  },
  /** 单击放置：seed 取同种既有资产数量 % 8（删除后允许复用形态槽）；preset 取放置携带预设。 */
  placeAsset: (assetId, position, rotationY = 0) => {
    const { project, execute, placingAssetPreset } = useEditorStore.getState();
    const entry = ASSET_CATALOG.find((candidate) => candidate.id === assetId);
    if (!entry) return;
    const slot = project.assets.filter((asset) => asset.assetId === assetId).length % 8;
    const asset: AssetInstance = {
      id: crypto.randomUUID(), kind: 'asset', assetId,
      name: entry.label, layerId: 'layer-assets', preset: placingAssetPreset ?? entry.presets[0] ?? 'default',
      seed: morphSeedOf(assetId, slot),
      position: [position[0], position[1], position[2]], rotationY, scale: 1,
    };
    execute({
      id: crypto.randomUUID(), label: `放置${entry.label}`, scope: { kind: 'asset', id: asset.id },
      patches: [{ path: ['assets', project.assets.length], before: undefined, after: asset }],
    });
    useEditorStore.setState({ selection: { kind: 'asset', id: asset.id } });
  },
  /** 资产变换：before 取当前设计源，scale clamp 到 0.1–10；手势结束写单条命令。 */
  updateAssetTransform: (assetId, transform, options) => {
    const { project, execute } = useEditorStore.getState();
    const found = findAsset(project, assetId);
    if (!found) return;
    const { index, asset } = found;
    const patches: FieldPatch[] = [];
    if (transform.position
      && (transform.position[0] !== asset.position[0]
        || transform.position[1] !== asset.position[1]
        || transform.position[2] !== asset.position[2])) {
      patches.push({
        path: ['assets', index, 'position'] as const,
        before: asset.position, after: transform.position,
      });
    }
    if (transform.rotationY !== undefined && transform.rotationY !== asset.rotationY) {
      patches.push({
        path: ['assets', index, 'rotationY'] as const,
        before: asset.rotationY, after: transform.rotationY,
      });
    }
    if (transform.scale !== undefined) {
      const clamped = Math.min(ASSET_SCALE_MAX, Math.max(ASSET_SCALE_MIN, transform.scale));
      if (clamped !== asset.scale) {
        patches.push({
          path: ['assets', index, 'scale'] as const,
          before: asset.scale, after: clamped,
        });
      }
    }
    if (patches.length === 0) return;
    execute({
      id: crypto.randomUUID(),
      label: options?.label ?? '调整资产变换',
      scope: { kind: 'asset', id: assetId },
      coalesceKey: options?.coalesceKey,
      patches,
    });
  },
  /** gizmo 变换提交：命令构建在纯函数 buildTransformCommand，非法/零位移不进撤销栈。 */
  commitTransform: (target, delta, gestureId) => {
    const { project, execute } = useEditorStore.getState();
    const command = buildTransformCommand(project, target, delta, gestureId);
    if (command) execute(command);
  },
  /** 删除当前选中对象：before 对象、after undefined 的单补丁命令并清空选择。
   * 参考底图不提供删除出口（2026-11-20 用户裁定延后记档），Delete 对其无操作。 */
  deleteSelection: () => {
    const { project, selection, execute } = useEditorStore.getState();
    if (!selection) return;
    if (selection.kind === 'reference-image') return;
    if (selection.kind === 'region') {
      const found = findRegion(project, selection.id);
      if (!found) return;
      execute({
        id: crypto.randomUUID(), label: '删除区域', scope: { kind: 'region', id: selection.id },
        patches: [{ path: ['regions', found.index], before: found.region, after: undefined }],
      });
    } else if (selection.kind === 'path') {
      const found = findPath(project, selection.id);
      if (!found) return;
      execute({
        id: crypto.randomUUID(), label: '删除道路', scope: { kind: 'path', id: selection.id },
        patches: [{ path: ['paths', found.index], before: found.path, after: undefined }],
      });
    } else {
      const found = findAsset(project, selection.id);
      if (!found) return;
      execute({
        id: crypto.randomUUID(), label: '删除资产', scope: { kind: 'asset', id: selection.id },
        patches: [{ path: ['assets', found.index], before: found.asset, after: undefined }],
      });
    }
    useEditorStore.setState({ selection: null });
  },
  setSelection: (selection) => set({ selection }),
  setCursor: (position) => set({ cursor: position }),
  setDraft: (draft) => set({ draft }),
  setRegionCategory: (regionId, category) => {
    const { project } = useEditorStore.getState();
    const found = findRegion(project, regionId);
    if (!found) return;
    const option = category ? REGION_PRESET_CATALOG.find((entry) => entry.id === category) : undefined;
    const preset = option ? option.defaultPreset : null;
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '设置区域类别', scope: { kind: 'region', id: regionId },
      patches: [
        { path: ['regions', found.index, 'category'], before: found.region.category, after: category },
        { path: ['regions', found.index, 'preset'], before: found.region.preset, after: preset },
      ],
    });
  },
  setRegionPreset: (regionId, preset) => {
    const { project } = useEditorStore.getState();
    const found = findRegion(project, regionId);
    if (!found || preset === found.region.preset) return;
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '设置区域预设', scope: { kind: 'region', id: regionId },
      patches: [{ path: ['regions', found.index, 'preset'], before: found.region.preset, after: preset }],
    });
  },
  setRegionParam: (regionId, key, value) => {
    const { project } = useEditorStore.getState();
    const found = findRegion(project, regionId);
    if (!found) return;
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '调整区域参数', scope: { kind: 'region', id: regionId },
      coalesceKey: `region:${regionId}:params.${key}`,
      patches: [{ path: ['regions', found.index, 'params', key], before: found.region.params[key], after: value }],
    });
  },
  setPathParam: (pathId, key, value) => {
    const { project } = useEditorStore.getState();
    const found = findPath(project, pathId);
    if (!found || found.path.params[key] === value) return;
    const label = found.path.category === 'wall'
      ? key === 'width' ? '调整围墙厚度' : key === 'height' ? '调整围墙高度' : '调整围墙柱距'
      : found.path.category === 'hedge'
        ? key === 'width' ? '调整绿篱厚度' : key === 'height' ? '调整绿篱高度' : '调整绿篱密度'
        : '调整道路宽度';
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label, scope: { kind: 'path', id: pathId },
      coalesceKey: `path:${pathId}:params.${key}`,
      patches: [{ path: ['paths', found.index, 'params', key], before: found.path.params[key], after: value }],
    });
  },
  setPathPreset: (pathId, preset) => {
    const { project } = useEditorStore.getState();
    const found = findPath(project, pathId);
    if (!found || found.path.preset === preset) return;
    if (found.path.category === 'wall' && isWallPreset(preset)) {
      // 围墙预设＝完整配方（Task 7）：单命令同改预设＋厚度/高度/柱距默认。
      const recipe = wallPresetOf(preset);
      useEditorStore.getState().execute({
        id: crypto.randomUUID(), label: '设置围墙预设', scope: { kind: 'path', id: pathId },
        patches: [
          { path: ['paths', found.index, 'preset'], before: found.path.preset, after: preset },
          { path: ['paths', found.index, 'params', 'width'],
            before: found.path.params.width, after: recipe.defaultThickness },
          { path: ['paths', found.index, 'params', 'height'],
            before: found.path.params.height, after: recipe.defaultHeight },
          { path: ['paths', found.index, 'params', 'postSpacing'],
            before: found.path.params.postSpacing,
            after: recipe.defaultPostSpacing ?? found.path.params.postSpacing },
        ],
      });
      return;
    }
    if (found.path.category === 'hedge' && isHedgePreset(preset)) {
      // 绿篱预设＝完整配方（Task 8）：单命令同改预设＋厚度/高度/密度默认
      //（两预设切换＝同 owner 原位重算，撤销/重做一次覆盖）。
      const recipe = hedgePresetOf(preset);
      useEditorStore.getState().execute({
        id: crypto.randomUUID(), label: '设置绿篱预设', scope: { kind: 'path', id: pathId },
        patches: [
          { path: ['paths', found.index, 'preset'], before: found.path.preset, after: preset },
          { path: ['paths', found.index, 'params', 'width'],
            before: found.path.params.width, after: recipe.defaultThickness },
          { path: ['paths', found.index, 'params', 'height'],
            before: found.path.params.height, after: recipe.defaultHeight },
          { path: ['paths', found.index, 'params', 'density'],
            before: found.path.params.density, after: recipe.defaultDensity },
        ],
      });
      return;
    }
    if (found.path.category !== 'road' || !isRoadPreset(preset)) return;
    const recipe = roadPresetOf(preset);
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '设置道路预设', scope: { kind: 'path', id: pathId },
      patches: [
        { path: ['paths', found.index, 'preset'], before: found.path.preset, after: preset },
        { path: ['paths', found.index, 'params', 'width'],
          before: found.path.params.width, after: recipe.defaultWidth },
      ],
    });
  },
  setDrawingPathCategory: (category) => {
    if (category !== 'road' && category !== 'wall' && category !== 'hedge') return;
    set({
      drawingPathCategory: category,
      drawingPathPreset: category === 'road'
        ? DEFAULT_ROAD_PRESET
        : category === 'wall' ? DEFAULT_WALL_PRESET : DEFAULT_HEDGE_PRESET,
    });
  },
  setDrawingPathPreset: (preset) => {
    if (isRoadPreset(preset) || isWallPreset(preset) || isHedgePreset(preset)) {
      set({ drawingPathPreset: preset });
    }
  },
  /** 边线转路径预览开始：入口按钮携带默认类别（围墙/绿篱），缺省全外环＋零偏移。 */
  beginEdgeReuse: (regionId, category) => set({
    edgeReuse: {
      regionId, category, startEdge: null, endEdge: null,
      side: 'inner', distance: 0, openingAt: 0.5, openingWidth: 0,
    },
  }),
  /** 预览参数合并（滑杆/侧别实时预览）：只写工作区态，不进撤销栈。 */
  updateEdgeReuse: (patch) => set((state) => (
    state.edgeReuse ? { edgeReuse: { ...state.edgeReuse, ...patch } } : state
  )),
  pickEdgeReuseEdge: (edgeIndex) => set((state) => {
    const current = state.edgeReuse;
    if (!current) return state;
    // 首点定起点；起点已定且无终点＝定终点；已完整＝重启新链。
    if (current.startEdge === null || current.endEdge !== null) {
      return { edgeReuse: { ...current, startEdge: edgeIndex, endEdge: null } };
    }
    return { edgeReuse: { ...current, endEdge: edgeIndex } };
  }),
  /**
   * 确认建路径快照：纯函数推导（链→偏移→开口）出 N 段，一条命令批量 append
   * （一次撤销全撤）；全外环无开口＝闭合路径（首点复写末尾），其余＝开放路径。
   * 类别/预设取入口类别默认配方；seed 由新 id 派生（与绘制同构）。
   */
  confirmEdgeReuse: () => {
    const { project, edgeReuse, execute } = useEditorStore.getState();
    if (!edgeReuse) return;
    const found = findRegion(project, edgeReuse.regionId);
    if (!found) {
      set({ edgeReuse: null });
      return;
    }
    const settings: EdgeReuseSettings = {
      startEdge: edgeReuse.startEdge, endEdge: edgeReuse.endEdge,
      side: edgeReuse.side, distance: edgeReuse.distance,
      openingAt: edgeReuse.openingAt, openingWidth: edgeReuse.openingWidth,
    };
    const preview = buildEdgeReusePreview(found.region.outline, settings);
    if (preview.segments.length === 0) return;
    const closed = preview.closed && preview.segments.length === 1;
    const paths: ParkPath[] = preview.segments.map((segment, index) => {
      const id = crypto.randomUUID();
      const points = index === 0 && closed
        ? [...segment, { ...segment[0]! }]
        : segment;
      if (edgeReuse.category === 'hedge') {
        const recipe = hedgePresetOf(DEFAULT_HEDGE_PRESET);
        return {
          id, kind: 'path', points, category: 'hedge', preset: recipe.id,
          params: {
            width: recipe.defaultThickness, height: recipe.defaultHeight,
            density: recipe.defaultDensity,
          },
          seed: hashString(id), layerId: 'layer-paths',
        } satisfies ParkPath;
      }
      const recipe = wallPresetOf(DEFAULT_WALL_PRESET);
      return {
        id, kind: 'path', points, category: 'wall', preset: recipe.id,
        params: {
          width: recipe.defaultThickness, height: recipe.defaultHeight,
          ...(recipe.defaultPostSpacing !== null && { postSpacing: recipe.defaultPostSpacing }),
        },
        seed: hashString(id), layerId: 'layer-paths',
      } satisfies ParkPath;
    });
    execute({
      id: crypto.randomUUID(),
      label: edgeReuse.category === 'hedge' ? '边线转绿篱路径' : '边线转围墙路径',
      scope: { kind: 'path', id: paths[0]!.id },
      patches: paths.map((path, index) => ({
        path: ['paths', project.paths.length + index] as const,
        before: undefined,
        after: path,
      })),
    });
    set({ edgeReuse: null, selection: { kind: 'path', id: paths[0]!.id } });
  },
  cancelEdgeReuse: () => set({ edgeReuse: null }),
  setPathCategory: (pathId, category) => {
    const { project } = useEditorStore.getState();
    const found = findPath(project, pathId);
    if (!found || found.path.category === category) return;
    const { index, path } = found;
    let preset: string;
    let params: ParkPath['params'];
    if (category === 'wall') {
      const recipe = wallPresetOf(DEFAULT_WALL_PRESET);
      preset = recipe.id;
      params = {
        width: recipe.defaultThickness, height: recipe.defaultHeight,
        ...(recipe.defaultPostSpacing !== null && { postSpacing: recipe.defaultPostSpacing }),
      };
    } else if (category === 'hedge') {
      const recipe = hedgePresetOf(DEFAULT_HEDGE_PRESET);
      preset = recipe.id;
      params = {
        width: recipe.defaultThickness, height: recipe.defaultHeight,
        density: recipe.defaultDensity,
      };
    } else {
      const recipe = roadPresetOf(DEFAULT_ROAD_PRESET);
      preset = recipe.id;
      params = { width: recipe.defaultWidth };
    }
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '设置路径类别', scope: { kind: 'path', id: pathId },
      patches: [
        { path: ['paths', index, 'category'], before: path.category, after: category },
        { path: ['paths', index, 'preset'], before: path.preset, after: preset },
        { path: ['paths', index, 'params'], before: path.params, after: params },
      ],
    });
  },
  importReferenceImage: (reference) => {
    const { project, execute } = useEditorStore.getState();
    const layerIndex = project.layers.findIndex((layer) => layer.id === 'layer-reference');
    // 同一条 import-reference-image 命令写 referenceImage 并点亮默认隐藏的参考图层，
    // 一次撤销即可恢复导入前状态（含图层可见性）。
    const patches: FieldPatch[] = [
      { path: ['referenceImage'], before: project.referenceImage, after: reference },
    ];
    if (layerIndex >= 0 && !project.layers[layerIndex]!.visible) {
      patches.push({
        path: ['layers', layerIndex, 'visible'], before: false, after: true,
      });
    }
    execute({
      id: crypto.randomUUID(), label: '导入参考底图', scope: { kind: 'project' }, patches,
    });
  },
  updateReferenceImage: (patch, options) => {
    const { project, execute } = useEditorStore.getState();
    const reference = project.referenceImage;
    if (!reference) return;
    const patches: FieldPatch[] = [];
    if (patch.position
      && (patch.position[0] !== reference.position[0] || patch.position[1] !== reference.position[1])) {
      patches.push({
        path: ['referenceImage', 'position'], before: reference.position, after: patch.position,
      });
    }
    if (patch.rotation !== undefined && patch.rotation !== reference.rotation) {
      patches.push({
        path: ['referenceImage', 'rotation'], before: reference.rotation, after: patch.rotation,
      });
    }
    if (patch.scale !== undefined && patch.scale !== reference.scale) {
      patches.push({ path: ['referenceImage', 'scale'], before: reference.scale, after: patch.scale });
    }
    if (patch.opacity !== undefined && patch.opacity !== reference.opacity) {
      patches.push({
        path: ['referenceImage', 'opacity'], before: reference.opacity, after: patch.opacity,
      });
    }
    if (patch.visible !== undefined && patch.visible !== reference.visible) {
      patches.push({ path: ['referenceImage', 'visible'], before: reference.visible, after: patch.visible });
    }
    if (patch.locked !== undefined && patch.locked !== reference.locked) {
      patches.push({ path: ['referenceImage', 'locked'], before: reference.locked, after: patch.locked });
    }
    if (patches.length === 0) return;
    execute({
      id: crypto.randomUUID(),
      label: options?.label ?? '调整参考底图',
      scope: { kind: 'project' },
      coalesceKey: options?.coalesceKey,
      patches,
    });
  },
  resetReferenceImage: () => {
    const { project, execute } = useEditorStore.getState();
    const reference = project.referenceImage;
    if (!reference) return;
    const patches: FieldPatch[] = [];
    if (reference.position[0] !== 0 || reference.position[1] !== 0) {
      patches.push({ path: ['referenceImage', 'position'], before: reference.position, after: [0, 0] });
    }
    if (reference.rotation !== 0) {
      patches.push({ path: ['referenceImage', 'rotation'], before: reference.rotation, after: 0 });
    }
    if (reference.scale !== 1) {
      patches.push({ path: ['referenceImage', 'scale'], before: reference.scale, after: 1 });
    }
    if (reference.opacity !== REFERENCE_DEFAULT_OPACITY) {
      patches.push({
        path: ['referenceImage', 'opacity'], before: reference.opacity, after: REFERENCE_DEFAULT_OPACITY,
      });
    }
    if (patches.length === 0) return;
    execute({ id: crypto.randomUUID(), label: '复位底图', scope: { kind: 'project' }, patches });
  },
  setGenerationState: (owner, state) => set((current) => ({
    generation: { ...current.generation, [generationKey(owner)]: state },
  })),
  clearGenerationState: (owner) => set((current) => {
    if (!(generationKey(owner) in current.generation)) return current;
    const generation = { ...current.generation };
    delete generation[generationKey(owner)];
    return { generation };
  }),
  setRecoveryPrompt: (prompt) => set({ recoveryPrompt: prompt }),
  /**
   * 脱离资产层（计划 Task 12，spec §4.7）：单命令「置设计源脱离标记＋按稳定
   * 序追加全部独立资产」。撤销＝一条命令删除这些独立资产、恢复派生态（源在
   * 脱离后已重生成时，派生按源当前状态重算，不回滚源——补丁只碰标记与
   * assets）；重做复用原独立 ID（补丁 after 承载原对象，不重新分配）。映射
   * 只存在会话撤销栈（N014）：保存只存独立资产与脱离标记，不存命令历史。
   * 空实例表/已脱离/目标无派生资产层时不产生命令。
   */
  detachAssetLayer: (target, cache) => {
    const { project, execute } = useEditorStore.getState();
    const owner = detachOwnerOf(project, target);
    if (!owner) return;
    const sourceName = detachSourceNameOf(project, target);
    if (!sourceName) return;
    if (target.kind === 'region') {
      const found = findRegion(project, target.id);
      if (!found || found.region.assetsDetached) return;
      const assets = enumerateDetachAssets(cache.get(owner), sourceName);
      if (assets.length === 0) return;
      const patches: FieldPatch[] = [
        { path: ['regions', found.index, 'assetsDetached'], before: found.region.assetsDetached, after: true },
        ...assets.map((asset, offset) => ({
          path: ['assets', project.assets.length + offset] as const,
          before: undefined,
          after: asset,
        })),
      ];
      execute({
        id: crypto.randomUUID(), label: '脱离资产层', scope: { kind: 'region', id: target.id }, patches,
      });
      return;
    }
    const found = findPath(project, target.id);
    if (!found || found.path.assetsDetached) return;
    const assets = enumerateDetachAssets(cache.get(owner), sourceName);
    if (assets.length === 0) return;
    const patches: FieldPatch[] = [
      { path: ['paths', found.index, 'assetsDetached'], before: found.path.assetsDetached, after: true },
      ...assets.map((asset, offset) => ({
        path: ['assets', project.assets.length + offset] as const,
        before: undefined,
        after: asset,
      })),
    ];
    execute({
      id: crypto.randomUUID(), label: '脱离资产层', scope: { kind: 'path', id: target.id }, patches,
    });
  },
}));
