/**
 * app/bootstrap —— 组合根：装配各层依赖、注入 Port 实现，产出 EditorFacade。
 *
 * 数据流（阶段一闭环）：
 *   createEditor(canvas, opts)
 *     ├─ EventBus（注入或新建）
 *     ├─ SceneManager / SelectionManager                    scene  ── 唯一数据源 + 选中集
 *     ├─ AssetRegistry   ← opts.assets（manifest 清单）
 *     │  StylePresetRegistry ← runtime/styles 插件 meta eager 收割（T6.2：构建函数留
 *     │  runtime 构建路由，注册表纯数据）
 *     │  ToolRegistry / CommandRegistry（基础命令工厂 + T2.4 增补 2 条 + region 三件套）
 *     ├─ HistoryManager({sceneManager, selection, eventBus}) editor ── 一切可见修改经 Command 入栈
 *     ├─ Renderer(canvas, deps)（浏览器）                     runtime ── 订阅 object:* 事件单向映射到 three
 *     │    → viewport / cameraController / preview / gizmo 四个 Port 实现，注入工具
 *     无头（canvas=null）：opts.ports 或 no-op Port（测试 / 服务端）
 *     ├─ ToolManager(ctx) ← SelectTool(框选) / TransformTool(gizmo) / PlacementTool / 七形状绘制
 *     ├─ 默认场景：环境预设「白天」+ 十一图层（T6.7：十类语义图层 + 模型层）
 *     └─ InputController（浏览器）：DOM 事件 → PointerEventInfo/KeyboardEventInfo → ToolManager；
 *        Ctrl+Z/Y、Delete、Ctrl+C/V/D、F/Home、ESC、W/E/R（放置激活时 R 归 PlacementTool）
 *
 *   openScene(data)  ── SceneManager.clear() → addLayer×N → addObject×N（事件驱动 Renderer 重建）
 *                     → applyEnvironment（v2 反序列化已 fail-fast 校验对象类型，无旧类型兜底）
 *   saveScene()      ── { version '2.0', id, name, environment, layers, objects } → SceneSerializer.serialize
 *
 * 边界：app 层可导入一切（分层 DAG 顶端）；three 仅经 runtime 间接使用；
 *      归层（resolveLayerFor）与批量导入（importElements）在此层实现——metadata.layerName → 图层名，
 *      否则按类型默认表（现仅 model；region 走语义注册表路径）；对象入场景一律经
 *      CreateObjectCommand（BatchCommand 合并一条历史）；
 *      订阅联动：object:removed → 选中集同步清除（T4.1 B2，dispose 成对退订）。
 */
import { EventBus } from '../core/events/EventBus';
import { createId } from '../core/id';
import type { ID, Transform, Vec3 } from '../core/types';
import { deepClone } from '../core/utils';
import type { AssetDescriptor, ModelAsset, ModelObject, ProceduralAssetMeta } from '../domain/assets';
import { MODEL_BASE_HEIGHT, MODEL_LAYER_NAME, applyAssetVariants } from '../domain/assets';
import { SEMANTIC_DEFINITIONS } from '../domain/regions';
import type { RegionObject } from '../domain/regions';
import type { Layer } from '../scene/Layer';
import type { SceneData, SceneEnvironment, SceneGrid } from '../scene/SceneData';
import { coerceSceneGrid, isDiagnosticRenderMode } from '../scene/SceneData';
import { SceneManager } from '../scene/SceneManager';
import type { SceneObject } from '../scene/SceneObject';
import { SelectionManager } from '../scene/SelectionManager';
import {
  AssetRegistry,
  CommandRegistry,
  StylePresetRegistry,
  ToolRegistry,
} from '../registries';
import type { EditorFacade } from '../editor/EditorFacade';
import {
  BatchCommand,
  ChangeLayerCommand,
  ChangePropertyCommand,
  ChangePresetCommand,
  ChangeSemanticCommand,
  ChangeShapeCommand,
  CreateObjectCommand,
  DeleteObjectCommand,
  MergeRoadCommand,
  SplitRoadCommand,
  TransformCommand,
  UpdateLayerCommand,
  UpdateObjectCommand,
} from '../editor/commands';
import type { Command } from '../editor/commands';
import { HistoryManager } from '../editor/history/HistoryManager';
import { createModelObjectAt } from '../editor/factories/modelFactory';
import type { CameraPort, FootprintGhostPort, MeasurePort, PreviewPort, ViewportPort } from '../editor/services/ports';
import type { RectPickPort } from '../editor/services/ports';
import { MeasureSession } from '../editor/services/measure';
import { createObjectSnapConfig } from '../editor/services/objectSnapConfig';
import type { ObjectSnapConfig } from '../editor/services/objectSnapConfig';
import { PlacementTool, RoadSplitTool, SelectTool, ToolManager, TransformTool, VertexEditTool } from '../editor/tools';
import { MeasureTool } from '../editor/tools/measure';
import type { ToolContext } from '../editor/tools';
import { VERTEX_EDIT_TOOL_ID } from '../editor/tools';
import type { VertexSnapSession } from '../editor/tools';
import { DrawToolBase } from '../editor/tools/draw/DrawToolBase';
import {
  DrawCircleTool,
  DrawEllipseTool,
  DrawFreehandTool,
  DrawLineTool,
  DrawPointTool,
  DrawPolygonTool,
  DrawRectangleTool,
} from '../editor/tools/draw';
import type { DrawGridConfig } from '../editor/tools/draw';
import { createDrawGridConfig } from '../editor/tools/draw';
import { createVertexSnapPipeline } from '../editor/tools/vertexSnapPipeline';
import { createSnapTiersConfig } from '../editor/services/snapTiersConfig';
import type { SnapTiersConfig } from '../editor/services/snapTiersConfig';
import { Renderer } from '../runtime/Renderer';
import { EditingPinHub } from '../runtime/services/EditingPinHub';
import { emptyLodDistribution } from '../runtime/lodDistribution';
import type { LodDistribution } from '../runtime/lodDistribution';
import type { SkyAtmosphereParams } from '../runtime/environment/skyCore';
import type { PmremStats } from '../runtime/environment/pmremEnvironment';
import type { SkyTuningParams, SkyTuningPort } from '../runtime/environment/skyTuning';
import type { ScatterParams } from '../domain/scatter';
import { collectPresetPluginMetas } from '../runtime/styles/routes';
import { collectProceduralAssetMetas } from '../runtime/procedural/routes';
import { createTree3aHandle } from '../runtime/procedural/tree/tree3a/tree3aStage';
import type { Tree3aHandle } from '../runtime/procedural/tree/tree3a/tree3aStage';
import { createCeltisHandle } from '../runtime/procedural/tree/celtis/celtisStage';
import type { CeltisHandle } from '../runtime/procedural/tree/celtis/celtisStage';
import { createCamphorHandle } from '../runtime/procedural/tree/camphor/camphorStage';
import type { CamphorHandle } from '../runtime/procedural/tree/camphor/camphorStage';
import { createZelkovaHandle } from '../runtime/procedural/tree/zelkova/zelkovaStage';
import type { ZelkovaHandle } from '../runtime/procedural/tree/zelkova/zelkovaStage';
import { createGinkgoHandle } from '../runtime/procedural/tree/ginkgo/ginkgoStage';
import type { GinkgoHandle } from '../runtime/procedural/tree/ginkgo/ginkgoStage';
import { createPlatanusHandle } from '../runtime/procedural/tree/platanus/platanusStage';
import type { PlatanusHandle } from '../runtime/procedural/tree/platanus/platanusStage';
import { createKoelreuteriaHandle } from '../runtime/procedural/tree/koelreuteria/koelreuteriaStage';
import type { KoelreuteriaHandle } from '../runtime/procedural/tree/koelreuteria/koelreuteriaStage';
import { createTriadicaHandle } from '../runtime/procedural/tree/triadica/triadicaStage';
import type { TriadicaHandle } from '../runtime/procedural/tree/triadica/triadicaStage';
import { createBischofiaHandle } from '../runtime/procedural/tree/bischofia/bischofiaStage';
import type { BischofiaHandle } from '../runtime/procedural/tree/bischofia/bischofiaStage';
import { createSophoraHandle } from '../runtime/procedural/tree/sophora/sophoraStage';
import type { SophoraHandle } from '../runtime/procedural/tree/sophora/sophoraStage';
import { createFraxinusHandle } from '../runtime/procedural/tree/fraxinus/fraxinusStage';
import type { FraxinusHandle } from '../runtime/procedural/tree/fraxinus/fraxinusStage';
import { createLigustrumHandle } from '../runtime/procedural/tree/ligustrum/ligustrumStage';
import type { LigustrumHandle } from '../runtime/procedural/tree/ligustrum/ligustrumStage';
import { createSalixHandle } from '../runtime/procedural/tree/salix/salixStage';
import type { SalixHandle } from '../runtime/procedural/tree/salix/salixStage';
import { createCedrusHandle } from '../runtime/procedural/tree/cedrus/cedrusStage';
import type { CedrusHandle } from '../runtime/procedural/tree/cedrus/cedrusStage';
import { createMetasequoiaHandle } from '../runtime/procedural/tree/metasequoia/metasequoiaStage';
import type { MetasequoiaHandle } from '../runtime/procedural/tree/metasequoia/metasequoiaStage';
import { createJuniperusHandle } from '../runtime/procedural/tree/juniperus/juniperusStage';
import type { JuniperusHandle } from '../runtime/procedural/tree/juniperus/juniperusStage';
import { createBungeanaHandle } from '../runtime/procedural/tree/bungeana/bungeanaStage';
import type { BungeanaHandle } from '../runtime/procedural/tree/bungeana/bungeanaStage';
import { createKaizukaHandle } from '../runtime/procedural/tree/kaizuka/kaizukaStage';
import type { KaizukaHandle } from '../runtime/procedural/tree/kaizuka/kaizukaStage';
import { createYedoensisHandle } from '../runtime/procedural/tree/yedoensis/yedoensisStage';
import type { YedoensisHandle } from '../runtime/procedural/tree/yedoensis/yedoensisStage';
import { createCerasiferaHandle } from '../runtime/procedural/tree/cerasifera/cerasiferaStage';
import type { CerasiferaHandle } from '../runtime/procedural/tree/cerasifera/cerasiferaStage';
import { createPersicaHandle } from '../runtime/procedural/tree/persica/persicaStage';
import type { PersicaHandle } from '../runtime/procedural/tree/persica/persicaStage';
import { createMumeHandle } from '../runtime/procedural/tree/mume/mumeStage';
import type { MumeHandle } from '../runtime/procedural/tree/mume/mumeStage';
import { createSpectabilisHandle } from '../runtime/procedural/tree/spectabilis/spectabilisStage';
import type { SpectabilisHandle } from '../runtime/procedural/tree/spectabilis/spectabilisStage';
// T013.6 西府海棠 DEV 出图面（花木族第六成员·苹果属第二例——spectabilis 同构参数面首消费）
import { createMicromalusHandle } from '../runtime/procedural/tree/micromalus/micromalusStage';
import type { MicromalusHandle } from '../runtime/procedural/tree/micromalus/micromalusStage';
// T013.7 紫薇 DEV 出图面（花木族第七成员——千屈菜科首例 + 夏花轴首例 + 圆锥序卡第四式）
import { createLagerstroemiaHandle } from '../runtime/procedural/tree/lagerstroemia/lagerstroemiaStage';
import type { LagerstroemiaHandle } from '../runtime/procedural/tree/lagerstroemia/lagerstroemiaStage';
// T013.8 桂花 DEV 出图面（花木族第八成员·§3 原批末位——木犀科首例 + 秋花轴首例 +
// 常绿花木首例 + 腋生簇布局语言第四式 + 香花身份视觉代理）
import { createOsmanthusHandle } from '../runtime/procedural/tree/osmanthus/osmanthusStage';
import type { OsmanthusHandle } from '../runtime/procedural/tree/osmanthus/osmanthusStage';
// T014.1 冬青卫矛 DEV 出图面（灌木族首成员——shrub family 首例：多干丛生 + 近地面
// 密生 + 修剪双形消费语义；双包络四卡 default/clipped/aurea/albo——首个四卡 Stage）
import { createEuonymusHandle } from '../runtime/procedural/tree/euonymus/euonymusStage';
import type { EuonymusHandle } from '../runtime/procedural/tree/euonymus/euonymusStage';
import { createPittosporumHandle } from '../runtime/procedural/tree/pittosporum/pittosporumStage';
import type { PittosporumHandle } from '../runtime/procedural/tree/pittosporum/pittosporumStage';
// T014.3 珊瑚树 DEV 出图面（灌木族第三成员——shrub family 第三例：多干丛生 +
// 近地面密生 + 大体量宽幅首例 + 荚蒾属首例；双卡 default/blossom——blossom =
// L4 满门圆锥序 + 裸枝内浓外稀 presetSplitsGeometry 结构级分源）
import { createViburnumHandle } from '../runtime/procedural/tree/viburnum/viburnumStage';
import type { ViburnumHandle } from '../runtime/procedural/tree/viburnum/viburnumStage';
// T014.4 DEV 出图面：南天竹（灌木族第四成员·shrub family 第四例：cane 型疏朗丛
// + 复叶整叶卡族内首例 + 果卡线开线首例〔autumn 顶生果序卡新增人口〕+ 观叶季相
// 键控；双卡 default/autumn——presetSplitsGeometry 结构级分源）
import { createNandinaHandle } from '../runtime/procedural/tree/nandina/nandinaStage';
import type { NandinaHandle } from '../runtime/procedural/tree/nandina/nandinaStage';
// T014.5 DEV 出图面：木槿（灌木族第五成员·shrub family 第五例：族内观花子域首例
// 〔朵级腋生花卡——5–8cm 族内最大花档真比例直绘〕+ 落叶灌木首例 + 夏花轴灌木首例
// + 菱形裂叶新叶形；双卡 default/foliage——presetSplitsGeometry 结构级分源）
import { createHibiscusHandle } from '../runtime/procedural/tree/hibiscus/hibiscusStage';
import type { HibiscusHandle } from '../runtime/procedural/tree/hibiscus/hibiscusStage';
// T014.6 DEV 出图面：月季（灌木族第六成员·shrub family 第六例：族内观花子域第二例
// 〔朵级半重瓣花卡——4–5cm 真比例第二例〕+ 蔷薇科灌木首例 + 连续花期轴语义第二式
// 「月月红」+ 奇数羽状复叶族内第二例；双卡 default/foliage 卡序反转第二例
// ——presetSplitsGeometry 结构级分源）
import { createRosaHandle } from '../runtime/procedural/tree/rosa/rosaStage';
import type { RosaHandle } from '../runtime/procedural/tree/rosa/rosaStage';
import { clearStyleNotifier, setStyleNotifier } from '../runtime/styles/engine';
import type { StyleNotice } from '../runtime/styles/engine';
import { SceneSerializer } from '../io/SceneSerializer';
import { loadManifest as loadManifestData, registerManifestAssets } from '../io/AssetManifest';
import { EditorActionsCore } from './editorActionsCore';
import { InputController } from './input';

// ── 场景默认值 ──────────────────────────────────────────────

/**
 * 默认图层清单：十类语义图层（T6.7 翻转）+ 模型层（顺序即 order）。
 * 语义层名派生自 domain/regions/semanticDefinitions 的 defaultLayerName 字段（单一
 * 真相源——语义归层/大纲分组/默认场景共用一套名字，派生一致性由测试锁定）；模型层
 * 名锚定 domain/assets.MODEL_LAYER_NAME（模型对象非语义类型，资产库模式默认归属）。
 */
export const DEFAULT_LAYER_NAMES: readonly string[] = [
  ...SEMANTIC_DEFINITIONS.map((def) => def.defaultLayerName),
  MODEL_LAYER_NAME,
];

/** 环境预设表（需求 §场景与基础环境：白天/傍晚/夜景/科技；id 与 runtime 预设键一致） */
export const ENVIRONMENT_PRESETS: readonly { id: string; label: string }[] = [
  { id: 'day', label: '白天' },
  { id: 'dusk', label: '傍晚' },
  { id: 'night', label: '夜景' },
  { id: 'tech', label: '科技' },
];
export const DEFAULT_ENVIRONMENT_PRESET = 'day';

// 对象类型 → 默认归属图层名（T6.7：旧「按要素类型的默认图层名表」已删，收口于此）：
// - region 对象归层不走本表——语义对象赋类型自动迁入语义默认图层，已由
//   ChangeSemanticCommand（① 类型切换路径）与 DrawToolBase（绘制完成路径）按语义
//   注册表 defaultLayerName 按名解析，单一真相源 = domain/regions/semanticDefinitions；
// - model 对象归层查「模型」层（domain/assets.MODEL_LAYER_NAME）。

/** 新建场景数据：version 2.0 + 默认环境 + 十一图层（十语义 + 模型） */
export function createDefaultSceneData(name = '未命名场景'): SceneData {
  return {
    version: '2.0',
    id: createId('scene'),
    name,
    environment: { preset: DEFAULT_ENVIRONMENT_PRESET },
    layers: DEFAULT_LAYER_NAMES.map((layerName, order) => ({
      id: createId('layer'),
      name: layerName,
      visible: true,
      locked: false,
      opacity: 1,
      order,
      objectIds: [],
    })),
    objects: [],
  };
}

// ── 归层 ────────────────────────────────────────────────────

/** 按类型默认图层名查当前场景中的图层 id（无对应图层返回 null）；现仅 model 有表项 */
export function defaultLayerIdFor(scene: SceneManager, type: string): ID | null {
  const name = type === 'model' ? MODEL_LAYER_NAME : undefined;
  if (!name) return null;
  return scene.getLayers().find((l) => l.name === name)?.id ?? null;
}

/**
 * 决定对象归属图层：已有合法 layerId 保持 → metadata.layerName 命中图层名 →
 * 类型默认图层表 → null。
 */
export function resolveLayerFor(scene: SceneManager, obj: SceneObject): ID | null {
  if (obj.layerId !== null && scene.getLayer(obj.layerId)) return obj.layerId;
  const named = obj.metadata?.layerName;
  if (typeof named === 'string' && named !== '') {
    const hit = scene.getLayers().find((l) => l.name === named);
    if (hit) return hit.id;
  }
  return defaultLayerIdFor(scene, obj.type);
}

/**
 * 把一组对象（导入产物 RegionObject 或手绘对象）归层后经命令入场景：单个走
 * CreateObjectCommand，多个经 BatchCommand 合并为一条历史（一次撤销整批）。空数组返回 false。
 */
export function importElements(facade: EditorFacade, elements: readonly SceneObject[]): boolean {
  if (elements.length === 0) return false;
  const commands: Command[] = elements.map(
    (el) => new CreateObjectCommand({ ...el, layerId: resolveLayerFor(facade.scene, el) }),
  );
  return facade.history.execute(commands.length === 1 ? commands[0] : new BatchCommand(commands));
}

// ── 资产清单 ────────────────────────────────────────────────

/** 注册资产清单（幂等：已注册 id 跳过）；返回新增数量 */
export function registerAssets(facade: EditorFacade, assets: readonly ModelAsset[]): number {
  return registerManifestAssets(facade.registries.assets, assets);
}

/** 相对 assets 根路径 → 可加载 URL（已是绝对/协议 URL 原样保留） */
function resolveAssetUrl(base: string, path: string): string {
  return /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('/') ? path : `${base}${path}`;
}

/**
 * 读取 manifest.json（浏览器 fetch）→ io.loadManifest 校验归一 → 解析相对路径。
 * file 与 thumbnail 均为「相对 assets 根」路径（CONTRACTS.md 勘误 2026-09-09），
 * 统一在此（组合根）解析为可加载 URL 后注入 AssetRegistry / 面板；
 * runtime AssetLoader 不感知路径拼接。
 */
export async function loadManifest(url = 'assets/manifest.json'): Promise<ModelAsset[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`加载资产清单失败：${url}（HTTP ${response.status}）`);
  const raw: unknown = await response.json();
  const { assets } = loadManifestData(raw);
  const base = url.slice(0, url.lastIndexOf('/') + 1);
  return assets.map((asset) => ({
    ...asset,
    file: resolveAssetUrl(base, asset.file),
    thumbnail: asset.thumbnail !== undefined ? resolveAssetUrl(base, asset.thumbnail) : undefined,
  }));
}

// ── 组合根 ──────────────────────────────────────────────────

/** Port 实现集合（runtime 提供或测试注入） */
export interface EditorPorts {
  viewport: ViewportPort;
  camera: CameraPort;
  preview: PreviewPort;
  /** 测量覆盖层（T10.1：runtime MeasureOverlay 结构化实现；无头 no-op） */
  measure: MeasurePort;
}

/**
 * 组合根门面句柄：契约 EditorFacade 之上的装配期扩展（不进 CONTRACTS.md——
 * 环境预设与相机 Port 是 T2.4 组合根接线出口：UI 面板经 App 层使用，
 * 环境「只改 SceneData.environment 并 emit scene:changed、不入历史」按任务书语义）。
 * T3.3 增补（主代理裁定 2026-09-09）：网格配置走环境通道 + 绘制吸附步长共享对象——
 * getGrid/setGrid 读写 environment.grid（随场景保存），并同步 drawGrid（三绘制工具共享）。
 */
export interface EditorHandle extends EditorFacade {
  /** 相机 Port（场景树定位 / App 层聚焦接线出口） */
  readonly camera: CameraPort;
  /** 绘制网格吸附共享配置（三绘制工具读取；setGrid 更新其 spacing，菜单吸附开关更新 snapEnabled；
   *  T7.6 起 gizmo translate 网格吸附同源消费——tool.snap 同时管辖绘制与 gizmo） */
  readonly drawGrid: DrawGridConfig;
  /**
   * 对象吸附共享配置（T7.6 组合根超集增补，沿 drawGrid 先例）：gizmo translate
   * 边/面对齐开关与容差；设置面板「吸附」组读写同一对象即时生效（会话级偏好不入历史）。
   */
  readonly objectSnap: ObjectSnapConfig;
  /**
   * 吸附分级共享配置（T8.1 组合根超集增补，沿 objectSnap 先例）：总开关（Context
   * Toolbar 吸附钮 / 菜单 tool.snap 同源路由——off 压下全部吸附分项不写分项记忆）+
   * 角度分项/步长 + 高度分项；gizmo 与顶点编辑吸附管线同源消费。会话级偏好不入历史。
   */
  readonly snapTiers: SnapTiersConfig;
  /**
   * 足迹幽灵预览 Port（T7.6 组合根超集增补，沿 camera 先例）：对齐弹层 hover /
   * 阵列 popover 实时参数的目标位置足迹框；runtime PreviewManager 实现，无头为 no-op。
   */
  readonly footprintGhost: FootprintGhostPort;
  /**
   * 测量会话（T10.1 组合根超集增补，沿 camera/drawGrid 先例）：四测量工具共享的
   * 会话态存储——切工具不清空，模式退出/清除全部才清（契约 §A）；T10.2 UI 入口
   * （ContextToolbar 清除全部/删除上一条）经此调用。不入场景 JSON、不入历史。
   */
  readonly measure: MeasureSession;
  /** 编辑动作共享核心（剪贴板/删除/全选；InputController 与 createEditorActions 同实例） */
  readonly actions: EditorActionsCore;
  /** 当前环境（深拷贝） */
  getEnvironment(): SceneEnvironment;
  /** 切换环境预设：改数据 + 发 scene:changed(source='setEnvironment') + 通知 Renderer；不入历史 */
  setEnvironment(env: SceneEnvironment): void;
  /** 当前网格配置：environment.grid 经 coerceSceneGrid 归一；键缺省回退吸附步长缺省值 */
  getGrid(): SceneGrid;
  /** 设置网格：写入 environment.grid（视口渲染 + 场景保存）并同步绘制吸附步长；不入历史 */
  setGrid(grid: SceneGrid): void;
  /**
   * 视口地面投影（拖放落点解析，T5.5）：clientXY（视口 CSS 像素）→ y=0 地面世界坐标；
   * 射线背向地面（如拖到地平线外）返回 null。委托组合根内 viewport Port。
   * 增补注记（2026-09-10，T5.5 主代理预授权）：EditorHandle 组合根门面超集增补
   * （同 T2.4 getEnvironment/setEnvironment 先例），非 EditorFacade 契约变更。
   */
  groundPoint(x: number, y: number): Vec3 | null;
  /**
   * 视口射线拾取（T5.8 右键菜单命中判定）：clientXY（视口 CSS 像素）→ 命中业务对象 id；
   * 无命中返回 null。委托组合根内 viewport Port。沿 groundPoint 先例（组合根门面超集，
   * 非 EditorFacade 契约变更）。无头形态恒 null。
   */
  pickObject(x: number, y: number): ID | null;
  /**
   * 视口运行指标（T5.7 HUD/状态栏 1Hz 轮询；零契约——沿 getGrid 先例的组合根超集）：
   * fps = 1s 滑动窗口帧率；triangles/drawCalls = 最近一帧 renderer.info.render 快照。
   * 无头形态（无 Renderer）返回零值。
   */
  getViewportStats(): { fps: number; triangles: number; drawCalls: number };
  /** 当前场景名（T5.7 HUD 左上芯片；openScene/装配 sceneName 选项时更新） */
  getSceneName(): string;
  /**
   * 小地图显示开关（T7.7，需求 §12.4）：workspaceStore.minimapVisible（随
   * t3d-editor.workspace 快照持久化）→ runtime MinimapRenderer.setVisible。
   * 沿 getGrid 先例的组合根超集，非 EditorFacade 契约变更；无头形态（无 Renderer）no-op。
   */
  setMinimapVisible(visible: boolean): void;
}

export interface CreateEditorOptions {
  /** 事件总线（UI store 桥接需同一实例；缺省新建） */
  eventBus?: EventBus;
  /** Port 注入（测试/无头）；缺省：canvas 非空由 Renderer 提供，否则 no-op */
  ports?: Partial<EditorPorts>;
  /** 启动即注册的资产清单（浏览器端通常在 loadManifest 后经 registerAssets 追加） */
  assets?: readonly ModelAsset[];
  /** 初始环境（缺省预设「白天」） */
  environment?: SceneEnvironment;
  /** 场景名（缺省「未命名场景」） */
  sceneName?: string;
  /** 是否接线 DOM 输入（缺省：canvas 非空即接线） */
  input?: boolean;
  /**
   * 右键点按（无拖拽）→ 上下文菜单请求（T5.8；client CSS 像素坐标 = 抬起点）。
   * 透传 InputController（classifyRightButton tap 分类）；App 装配时做命中判定并打开菜单。
   */
  onContextMenuRequest?: (x: number, y: number) => void;
}

/** 无头 no-op Port（未注入且无 Renderer 时使用：工具可激活，拾取/投影恒 null；机位恒 perspective） */
const NOOP_PORTS: EditorPorts = {
  viewport: { pickObject: () => null, groundPoint: () => null, surfacePoint: () => null },
  camera: {
    getMode: () => 'perspective',
    setMode() {},
    setOrthoLock() {},
    focusObjects() {},
    focusAll() {},
  },
  preview: { showGhost() {}, updateGhost() {}, hideGhost() {}, updateDrawPreview() {}, clear() {} },
  measure: { updateDraft() {}, updateMeasurements() {}, clear() {} },
};

/** 无头足迹幽灵 no-op（T7.6：无 Renderer 时对齐/阵列预览安全无操作） */
const NOOP_FOOTPRINT_GHOST: FootprintGhostPort = {
  showFootprints() {},
  clearFootprints() {},
};

// ── T003.2 DEV 散布冒烟面（003.3 真集成后移除）──────────────

/** 散布冒烟调用参数（透传覆盖；缺省画 120×90m 单资产 asset_trashbin） */
export interface ScatterSmokeOptions {
  /** 源 id（缺省 'smoke-scatter'；同 id 重复调用 = 全量重建） */
  id?: string;
  /** 撒点参数（缺省冒烟缺省值：120×90m 矩形 + density 0.05 + trashbin + 固定 seed） */
  params?: ScatterParams;
  /** 实例世界 y（缺省 0） */
  baseY?: number;
}

/** DEV-only 散布冒烟句柄（window.__scatterSmoke；类型在 app 层，three 经 runtime 间接） */
export interface ScatterSmokeHandle {
  scatter(opts?: ScatterSmokeOptions): void;
  /** 摘除源（无参 = 摘除本钩子 scatter 过的全部源） */
  clear(id?: string): void;
  /** 运行态：drawCalls/triangles 取 renderer.getViewportStats（上一完整帧），块统计取散布管线，
   *  lod = LOD 分布双口径（T006.4 D27.9：各档实例数 + 各档桶数，两链聚合） */
  stats(): {
    drawCalls: number;
    triangles: number;
    totalChunks: number;
    visibleChunks: number;
    instances: number;
    lod: {
      instances: Record<string, number>;
      buckets: Record<string, number>;
    };
  };
}

/**
 * T018 环境取证探针（window.__envProbe；DEV-only，装配见 createEditor 末段）。
 * 018.0 legacy 改前基线与 018.1/018.5 新旧对比 / 三一致取证的**共用注入面**——新旧两侧
 * 同款注入保证对比对称：scene/camera/controls/WebGLRenderer 结构引用（GLB/金属参照物
 * 运行时注入、自定义固定机位、太阳灯遍历）+ setPreset 走组合根 facade 同一产品路径
 * （UI 下拉等价）+ info() = renderer.info 原始账目快照。只读取证工具，零环境渲染逻辑
 * （three 经 runtime 间接——结构类型口径同 Tree3aPerfDeps）。
 */
export interface EnvProbeHandle {
  /** 渲染场景（参照物注入 add / 灯位遍历 traverse 取证） */
  scene: {
    add(obj: unknown): unknown;
    traverse(callback: (node: unknown) => void): void;
  };
  /** 主相机（自定义固定机位写入；fov 只读参考用于取景换算） */
  camera: {
    position: { set(x: number, y: number, z: number): unknown };
    fov: number;
    updateProjectionMatrix(): void;
  };
  /** 轨道控制（机位 target 对齐 + update 生效） */
  controls: {
    target: { set(x: number, y: number, z: number): unknown };
    update(): unknown;
  };
  /** 原始 WebGLRenderer（renderer.info 账目读取——info() 的数据源） */
  webgl: {
    info: {
      render: { calls: number; triangles: number; points: number; lines: number; frame: number };
      memory: { geometries: number; textures: number };
      programs: unknown[] | null;
    };
  };
  /** 切环境预设（组合根 facade.setEnvironment 同一产品路径——环境状态/scene:changed 事件全走正道）；
   *  renderMode 可选 = 诊断模式取证通道（ViewportHUD 同款键，整组替换语义同 setPreset） */
  setPreset(preset: string, opts?: { renderMode?: string }): void;
  /** renderer.info 快照（render 计数 / memory 计数 / programs 数——跨版本字段口径差异最小面） */
  info(): {
    render: { calls: number; triangles: number; points: number; lines: number; frame: number };
    memory: { geometries: number; textures: number };
    programs: number;
  };
}

/**
 * T018.4 DEV 调参面（window.__sky；DEV-only，装配见 createEditor 末段——__envProbe
 * 装配/卸载同构前例）。018.5 终调工作台：Sky 四大气参数 / Cloud 四参数（**接口无
 * cloudSpeed 键**——静态云语义锁定 D29.11，结构断言防暴露动态云入口）/ 太阳角三一致 /
 * IBL 强度（刷新路径）/ 显示侧旋钮实时调 + rebake() 强制重烘；PMREM debounce 合并
 * 连续调参（D29 Q6）。实现全在 runtime（environment/skyTuning——组合根只装配结构
 * 代理，three 经 runtime 间接）；**会话态工具**：不进产品状态流 / SceneData / undo-redo
 * （预设切换整组重建即重置调参——预期语义）。
 */
export interface SkyDevHandle {
  /** 当前环境模式（live 读——预设切换/事务降级后如实报；端口 null ⇔ legacy） */
  readonly mode: 'sky' | 'legacy';
  /** 当前参数只读快照（atmosphere 八参 + 太阳角 + displayIntensity + iblIntensity + preset 名）；legacy 模式 null */
  params(): SkyTuningParams | null;
  /** PMREM counter 只读快照（owned/live/baked/retired——epic 验收第 4 条口径）；legacy 模式 null */
  pmremStats(): PmremStats | null;
  /** 大气/云参数分量写入（八键白名单；双实例即时同步 + debounced 重烘） */
  patchAtmosphere(patch: Partial<SkyAtmosphereParams>): void;
  /** 太阳角三一致写入（SkyCore 双实例 sunPosition + 太阳灯位 + debounced 重烘） */
  setSunAngles(elevationDeg: number, azimuthDeg: number): void;
  /** IBL 强度写入（直写 + 借道 debounced 重烘刷新材质 uniform——three 0.186 已知限制） */
  setIblIntensity(value: number): void;
  /** 显示强度写入（display-only 单侧即时生效零重烘 D29.13；非法值 RangeError 透传） */
  setDisplayIntensity(value: number): void;
  /** 强制立即重烘（flush 语义——018.5 终调工具） */
  rebake(): void;
}

/**
 * __sky DEV 守卫句柄工厂（无头可测：端口经参数注入，装配/卸载守卫归 createEditor）。
 * 端口访问经 getter 函数 live 取（renderer.skyTuning 随 applyEnvironment 重建 /
 * clearEnvironment 置空——预设切换与事务降级后 mode 读数如实切换）；legacy 模式
 * （端口 null）读口径返回 null、**写入口显式抛错**（单一开关不变式 D29.5——静默吞错
 * 会让控制台拿到「看似生效实则未写」的旋钮）。
 */
export function createSkyDevHandle(getTuning: () => SkyTuningPort | null): SkyDevHandle {
  const requirePort = (): SkyTuningPort => {
    const port = getTuning();
    if (port === null) {
      throw new Error(
        '[__sky] legacy/fallback 环境无 DEV 调参端口（单一开关不变式 D29.5）——切预设后重试（每次切换重新尝试新路径）',
      );
    }
    return port;
  };
  return {
    get mode(): 'sky' | 'legacy' {
      return getTuning() !== null ? 'sky' : 'legacy';
    },
    params: () => getTuning()?.params() ?? null,
    pmremStats: () => getTuning()?.pmremStats() ?? null,
    patchAtmosphere: (patch) => requirePort().patchAtmosphere(patch),
    setSunAngles: (elevationDeg, azimuthDeg) => requirePort().setSunAngles(elevationDeg, azimuthDeg),
    setIblIntensity: (value) => requirePort().setIblIntensity(value),
    setDisplayIntensity: (value) => requirePort().setDisplayIntensity(value),
    rebake: () => requirePort().rebake(),
  };
}

declare global {
  interface Window {
    __scatterSmoke?: ScatterSmokeHandle;
    __envProbe?: EnvProbeHandle;
    __sky?: SkyDevHandle;
    __tree3a?: Tree3aHandle;
    __celtis?: CeltisHandle;
    __camphor?: CamphorHandle;
    __zelkova?: ZelkovaHandle;
    __ginkgo?: GinkgoHandle;
    __platanus?: PlatanusHandle;
    __koelreuteria?: KoelreuteriaHandle;
    __triadica?: TriadicaHandle;
    __bischofia?: BischofiaHandle;
    __sophora?: SophoraHandle;
    __fraxinus?: FraxinusHandle;
    __ligustrum?: LigustrumHandle;
    __salix?: SalixHandle;
    __cedrus?: CedrusHandle;
    __metasequoia?: MetasequoiaHandle;
    __juniperus?: JuniperusHandle;
    __bungeana?: BungeanaHandle;
    __kaizuka?: KaizukaHandle;
    __yedoensis?: YedoensisHandle;
    __cerasifera?: CerasiferaHandle;
    __persica?: PersicaHandle;
    __mume?: MumeHandle;
    __spectabilis?: SpectabilisHandle;
    __micromalus?: MicromalusHandle;
    __lagerstroemia?: LagerstroemiaHandle;
    __osmanthus?: OsmanthusHandle;
    __euonymus?: EuonymusHandle;
    __pittosporum?: PittosporumHandle;
    __viburnum?: ViburnumHandle;
    __nandina?: NandinaHandle;
    __hibiscus?: HibiscusHandle;
    __rosa?: RosaHandle;
    __tree3aPerf?: Tree3aPerfHandle;
  }
}

/** 冒烟缺省撒点参数：120×90m @ 原点、density 0.05（≈540 实例）、trashbin 单资产、固定 seed */
function defaultSmokeScatterParams(): ScatterParams {
  return {
    polygon: [
      { x: -60, y: -45 },
      { x: 60, y: -45 },
      { x: 60, y: 45 },
      { x: -60, y: 45 },
    ],
    densityPerM2: 0.05,
    assets: [{ assetId: 'asset_trashbin', weight: 1 }],
    seed: 20260916,
    scaleRange: { min: 0.85, max: 1.15 },
  };
}

// ── T009.7 性能验收 DEV 驱动面（window.__tree3aPerf）─────────

/**
 * T009.7 性能验收驱动面 —— 经**产品放置路径**批量放置/清除夏栎 + 性能采样句柄。
 *
 * 口径：句柄只给数据与驱动，阈值/环境（2080 Ti / 1920×1080 / DPR=1 / Shadow 开…）归
 * 任务书 009.7。place 走真实命令管线（CreateObjectCommand×N → BatchCommand →
 * HistoryManager → SceneSync → InstancedAssetPool），渲染侧自然实例化——性能验收
 * 「走池而非 DEV 舞台」的前提；clear 同经 DeleteObjectCommand 批，一次 undo 可回退。
 * 幂等语义（本文件裁定并记档）：再次 place 前自动 clear 自己上次的对象——验收循环
 * place(1)→sample→place(20)→sample→… 无需手动 clear，场景棵数恒等于最近一次 count。
 * 确定性：count/seedBase/spacing/jitter 同参 → 对象 seed 与 transform 逐位一致
 * （id 除外——createId 每次新掷）；seed = seedBase + i 经槽路由自然铺开 8 形态槽。
 * T011.13 泛化：place 增 assetId 可选参数（族级验收门 12 阔叶树种共用本驱动面），
 * 缺省夏栎逐位不变（009.7 复现脚本兼容性保持）；未注册 id 抛错带资产名——验收循环防错。
 * T021.8 扩展 A（Phase C 依赖——13 乔木混植验收档）：place 增 assetIds 可选参数
 * （round-robin 混植，语义见 Tree3aPerfPlaceOptions.assetIds 注）；缺省路径逐位不变。
 * T021.8 扩展 B（Phase C 依赖——§十四 representation distribution 逐梯队取证）：
 * 句柄增 distribution() 即时快照（直接委托 Renderer.getLodDistribution() 完整
 * LodDistribution——instances/buckets 双口径 + transitionInstances/transitionTargets/
 * shadowCasterInstances + transition.dualSubmitBuckets）；不并入 stats() 的裁定记档：
 * stats 是「上一完整帧」语义（renderer.info），distribution 是即时快照（两链逐对象
 * 现算）——语义不同不混型；无渲染依赖时返回空计数（沿 stats() 零值先例）。
 * T024.3 扩展（色卡取证依赖——13 树 × 全卡 Contact Sheet）：place 增 preset 可选参数
 * （批量对象统一携带色卡 id，经 createModelObjectAt 省略规则落盘——默认卡不落盘，
 * 缺省路径逐位不变；沿 T011.13 assetId 泛化同款 DEV-only 可选尾参先例）。
 * T024.5 扩展（验收门取证依赖——跨会话/跨构建逐位像素对比 + 混卡包络实测）：
 * ① place 增 presets 可选参数（round-robin 多卡逐枚落盘，语义见 Tree3aPerfPlaceOptions.presets
 *   注——与 assetId/assetIds 正交组合；与 preset 互斥，显式冲突硬失败沿 T021.8 同款防错）；
 * ② 句柄增 freezeTime(seconds?)/unfreezeTime()（确定性风相位定位：带参 = 先 seekTo 后
 *   freeze——冻结态下所有下游 uTime 恒为定位值，依赖 TimeUniformService.seekTo（T024.5
 *   新增）；无参 = 仅 freeze 沿既有冻结语义；unfreeze 不回补冻结期时长）。time 依赖可选
 *   （结构类型，组合根注入 Renderer.uTime 实件），无头缺省 no-op。
 * 缺省调用路径逐位不变（presets/time 均为可选，未传即旧路）。
 */

/** place 参数（批量确定性放置） */
export interface Tree3aPerfPlaceOptions {
  /** 资产 id（T011.13 泛化：缺省 'asset_tree_3a'——缺省调用行为逐位不变；按注册表 id
   *  查找，未注册/非程序化 id 抛错带资产名——族级验收循环防错；seed/spacing/jitter 语义
   *  对各阔叶树同契约——seed = seedBase + i 经槽路由自然铺开形态槽） */
  assetId?: string;
  /** 混植树种 id 列表（T021.8 扩展 A——13 乔木混植验收档）：对象 i 的资产 =
   *  assetIds[i % assetIds.length]（round-robin 确定性——同参两次放置资产序列逐位
   *  一致；同网格混排防同种扎堆）。与 assetId 互斥（同时给出抛错——显式冲突按硬
   *  失败处理，沿「拼错 id 硬失败」防错哲学；静默取后者会掩盖脚本 bug）；空数组
   *  同理抛错；逐 id 校验注册与 kind（未注册/非程序化抛错带 id——全列表先验证后
   *  放置，失败零半批）。不传 = 单资产路径逐位不变。seed 语义不变（seedBase + i
   *  经各资产槽路由自然铺开） */
  assetIds?: string[];
  /** 棵数（缺省 100；验收档 1/20/100/500/1000） */
  count?: number;
  /** seed 基（缺省 1；对象 i 的 seed = seedBase + i） */
  seedBase?: number;
  /** 网格间距（米，缺省 11——展开冠幅 ≈8.9m 防交叠，沿 tree3aStage slots 间距口径；
   *  1000 棵 32×32 ≈341m 见方**居中于原点**，任务书口径下不出太阳 shadow camera 覆盖域） */
  spacing?: number;
  /** 变体抖动（缺省 true：以对象 seed 经 domain applyAssetVariants 确定性采样；false 纯网格恒等姿态） */
  jitter?: boolean;
  /** 色卡 id（T024.3 扩展：批量对象统一携带的 preset——写入 asset.preset 走池分桶换材质
   *  基调，024.1 全链产品路径；消费先例 = 024.3 Contact Sheet「13 树 × 全卡」统一基线帧）。
   *  缺省不传 = 默认卡不落盘（缺省调用行为逐位不变）；'default' 经 createModelObjectAt
   *  省略规则同样不落盘；未知 id 不在此校验——读侧 Renderer 声明面归一 default（系统级
   *  宽容语义；DEV 驱动不做第二套校验，校验双写会漂移） */
  preset?: string;
  /** 多卡 round-robin（T024.5 扩展——混卡包络实测）：对象 i 的 preset =
   *  presets[i % presets.length]（与 assetIds 同构的确定性轮转——同参两次放置卡序列
   *  逐位一致；与 assetId/assetIds 正交组合，单资产 × 多卡亦合法）。与 preset 互斥
   *  （同时给出抛错——显式冲突按硬失败处理，沿 T021.8 assetId/assetIds 同款防错哲学：
   *  静默取后者会掩盖脚本 bug）；空数组同理抛错。成员不做注册校验（沿单卡 preset 既有
   *  语义：'default' 经 createModelObjectAt 省略规则不落盘；未知 id 读侧归一 default——
   *  DEV 驱动不做第二套校验）。不传 = 单卡/无卡路径逐位不变 */
  presets?: string[];
}

/** view 参数（球坐标固定机位；公式沿 tree3aStage.placeCamera 口径，实现复写在组合根侧不改舞台） */
export interface Tree3aPerfViewOptions {
  /** 距离（米；缺省按当前网格 extent 自适应：max((cols−1),(rows−1))×spacing + 冠幅 9，未 place 回退 25） */
  distance?: number;
  /** 方位角（度，缺省 35） */
  azimuthDeg?: number;
  /** 仰角（度，缺省 16；水平为 0） */
  elevationDeg?: number;
}

/** rAF 帧间隔统计（毫秒口径；fps = 1000/mean，百分位 nearest-rank） */
export interface Tree3aPerfFrameStats {
  fps: number;
  mean: number;
  p50: number;
  p95: number;
  max: number;
  /** 采样帧数（不含预热） */
  frames: number;
}

/** stats() 形状：renderer.info（render / memory / programs）+ 本句柄存活对象数 */
export interface Tree3aPerfStats {
  /** 上一完整帧 draw call 数（renderer.info.render.calls，经 Renderer.getViewportStats） */
  drawCalls: number;
  /** 上一完整帧三角数（renderer.info.render.triangles） */
  triangles: number;
  /** 几何计数（renderer.info.memory.geometries——**个数而非字节**，资源契约对账口径） */
  geometries: number;
  /** 纹理计数（renderer.info.memory.textures——个数而非字节） */
  textures: number;
  /** 着色程序数（renderer.info.programs.length） */
  programs: number;
  /** 场景内本句柄放置且仍存活的对象数（撤销后归零、重做复活再计入） */
  objects: number;
}

/** window.__tree3aPerf 句柄（DEV-only；装配见 createEditor，工厂可无头注桩测试） */
export interface Tree3aPerfHandle {
  /** 批量放置（幂等：先自动 clear 上次的）；false = 资产缺失或命令批失败（场景不变）；
   *  显式传入的 assetId 未注册/非程序化时抛错带资产名（T011.13 验收循环防错） */
  place(opts?: Tree3aPerfPlaceOptions): boolean;
  /** 经真实命令移除本句柄放置的全部存活对象（不碰用户手放的）；false = 无可删对象 */
  clear(): boolean;
  /** 性能快照（形状见 Tree3aPerfStats；无头/未注入视口依赖时渲染字段为零值） */
  stats(): Tree3aPerfStats;
  /** 表示分布读出（T021.8 扩展 B——Phase C §十四逐梯队 representation distribution
   *  取证）：即时快照，直接委托 Renderer.getLodDistribution() 完整 LodDistribution
   *  （instances/buckets 双口径 + transitionInstances/transitionTargets/
   *  shadowCasterInstances + transition.dualSubmitBuckets）；独立方法而非并入 stats()
   *  的裁定见段首记档（「上一完整帧」vs 即时快照语义不同不混型）；无渲染依赖时
   *  返回空计数（沿 stats() 零值先例） */
  distribution(): LodDistribution;
  /** rAF 帧间隔采样（缺省 5000ms；先丢 30 帧预热再计窗——放置/切阴影后的材质与灯重编译等一次性成本不进统计） */
  sampleFrames(durationMs?: number): Promise<Tree3aPerfFrameStats>;
  /** 太阳 castShadow 切换（Shadow 成本 A/B 用；切换后的重编译属一次性，采样方自行 warmup） */
  setSunShadow(on: boolean): void;
  /** 固定机位取景（球坐标绕网格中心=原点，视心高 ≈3.6；无相机依赖时 no-op） */
  view(opts?: Tree3aPerfViewOptions): void;
  /** 风相位冻结（T024.5 验收门取证——确定性风相位）：带参 = 先 seekTo(seconds) 定位再
   *  freeze（幂等）——冻结态下所有下游 uTime 恒为定位值（跨会话/跨构建逐位像素对比
   *  前提）；无参 = 仅 freeze（沿 TimeUniformService 既有冻结语义）；无时钟依赖（无头）
   *  warn + no-op */
  freezeTime(seconds?: number): void;
  /** 解冻（T024.5）：恢复按时间戳累计，不回补冻结期间时长（沿 TimeUniformService.unfreeze
   *  语义）；无时钟依赖（无头）warn + no-op */
  unfreezeTime(): void;
  /** 终结：clear 自己的对象（经命令，幂等）；window 槽摘除归组合根 dispose */
  dispose(): void;
}

/** 句柄装配依赖（结构类型——浏览器注入 renderer 实件，测试注桩；无头可只给命令面） */
export interface Tree3aPerfDeps {
  /** 命令执行入口（HistoryManager 实件——产品放置路径） */
  history: { execute(command: Command): boolean };
  /** 场景只读面（对象存活对账 + 归「模型」默认层） */
  sceneManager: Pick<SceneManager, 'getObject' | 'getObjects' | 'getLayers'>;
  /** 资产注册表（按 id 查 meta：默认姿态 + variants 声明；缺省 asset_tree_3a，T011.13 起 place 可传任意注册 id） */
  assets: { get(id: ID): AssetDescriptor | undefined };
  /** 视口侧依赖（可选：stats 数据源 / 机位写入 / 太阳遍历；缺省即无头退化零值/no-op） */
  view?: {
    /** 渲染场景（setSunShadow 遍历 DirectionalLight；结构类型兼容 THREE.Scene.traverse——组合根不引入 three） */
    scene?: { traverse(callback: (node: { castShadow: boolean; isDirectionalLight?: boolean }) => void): void };
    camera?: { position: { set(x: number, y: number, z: number): unknown } };
    controls?: { target: { set(x: number, y: number, z: number): unknown }; update(): void };
    stats?: {
      getViewportStats(): { drawCalls: number; triangles: number };
      getResourceStats(): { geometries: number; textures: number; programs: number };
    };
    /** LOD 分布读出（T021.8 扩展 B——即时快照；Renderer.getLodDistribution 结构类型，
     *  组合根注入 renderer 实件；缺省无头退化空计数） */
    lod?: { getLodDistribution(): LodDistribution };
  };
  /** uTime 时钟控制（T024.5 扩展——结构类型，组合根注入 Renderer.uTime 实件；
   *  freezeTime/unfreezeTime 确定性风相位取证的定位/冻结面；缺省无头 no-op） */
  time?: { freeze(): void; unfreeze(): void; seekTo(seconds: number): void };
}

/** 目标资产 id（夏栎——T009 性能验收对象；T011.13 起为 place 的 assetId 缺省值） */
const TREE3A_PERF_ASSET_ID: ID = 'asset_tree_3a';
/** 缺省网格间距（米）：展开冠幅 ≈8.9m，11m 留 ≈2m 防交叠（沿 tree3aStage slots 间距口径） */
const TREE3A_PERF_SPACING = 11;
/** 冠幅估计（米）：view 自适应距离的 extent 余量（9 ≈ XZ 跨上限 8.9 上取整，009.3 实测口径） */
const TREE3A_PERF_CROWN = 9;
/** 取景视心高（米）：树半高口径（沿 tree3aStage.placeCamera 的 3.6） */
const TREE3A_PERF_TARGET_Y = 3.6;
/** 采样预热帧数（丢弃——一次性编译/上传成本不进统计窗） */
const TREE3A_PERF_WARMUP_FRAMES = 30;
/** 采样缺省时长（毫秒） */
const TREE3A_PERF_SAMPLE_MS = 5000;

/** 帧间隔统计（百分位 nearest-rank：升序第 ⌈p·n⌉ 位，1 基） */
function summarizeFrameDeltas(deltas: number[]): Tree3aPerfFrameStats {
  const sorted = [...deltas].sort((a, b) => a - b);
  const n = sorted.length;
  const mean = deltas.reduce((sum, dt) => sum + dt, 0) / n;
  const pick = (p: number): number => sorted[Math.min(Math.max(Math.ceil(p * n), 1), n) - 1]!;
  return { fps: 1000 / mean, mean, p50: pick(0.5), p95: pick(0.95), max: sorted[n - 1]!, frames: n };
}

/** 句柄工厂：放置状态封闭于闭包（placedIds + 最近网格 extent），句柄间零共享 */
export function createTree3aPerfHandle(deps: Tree3aPerfDeps): Tree3aPerfHandle {
  /** 本句柄放置过的对象 id 集（clear/stats 对账——撤销/重做后按场景存活过滤，不追赶历史） */
  const placedIds = new Set<ID>();
  /** 最近一次 place 的网格实宽（view 缺省距离自适应；未 place 为 0 → 回退 25m） */
  let lastExtent = 0;

  /** 内部 clear：只删本句柄放置且仍在场景的对象（经命令批，一次 undo 可回退；幂等） */
  const clearPlaced = (): boolean => {
    const alive = [...placedIds].filter((id) => deps.sceneManager.getObject(id) !== undefined);
    if (alive.length === 0) {
      placedIds.clear();
      return false;
    }
    const ok = deps.history.execute(new BatchCommand(alive.map((id) => new DeleteObjectCommand(id))));
    if (ok) placedIds.clear();
    return ok;
  };

  return {
    place(opts = {}) {
      // T011.13 泛化：assetId 可选（缺省夏栎逐位不变）；对象创建/归层/变体全从各对象
      // 的 descriptor 派生（createModelObjectAt 以 meta.id 落 asset.assetId），下游零特判。
      // T021.8 扩展 A：assetIds 混植（round-robin）与 assetId 互斥——冲突/空数组按硬
      // 失败抛错（显式矛盾是脚本 bug，静默取后者会掩盖；沿「拼错 id 硬失败」防错
      // 哲学，语义记档见 Tree3aPerfPlaceOptions.assetIds 注）
      if (opts.assetIds !== undefined && opts.assetId !== undefined) {
        throw new Error('[tree3aPerf] assetId 与 assetIds 同时给出——参数冲突，place 拒绝（T021.8 混植防错）');
      }
      if (opts.assetIds !== undefined && opts.assetIds.length === 0) {
        throw new Error('[tree3aPerf] assetIds 为空数组——混植至少一个资产 id（T021.8 混植防错）');
      }
      // T024.5 扩展：presets 多卡轮转与单卡 preset 互斥（显式矛盾 = 脚本 bug——对象 i
      // 到底带哪张卡二义，静默取后者会掩盖；沿 T021.8 同款防错）；空数组同理硬失败。
      // 成员不做注册校验（'default'/未知 id 沿单卡 preset 既有语义——见接口注）
      if (opts.presets !== undefined && opts.preset !== undefined) {
        throw new Error('[tree3aPerf] preset 与 presets 同时给出——参数冲突，place 拒绝（T024.5 多卡防错）');
      }
      if (opts.presets !== undefined && opts.presets.length === 0) {
        throw new Error('[tree3aPerf] presets 为空数组——多卡至少一张色卡 id（T024.5 取证防错）');
      }
      const assetId = opts.assetId ?? TREE3A_PERF_ASSET_ID;
      // 参与本次放置的资产序列（单资产路径 = 缺省/显式单 id；混植 = assetIds 原序）
      const rotationIds: readonly ID[] = opts.assetIds ?? [assetId];
      // 逐 id 解析 meta（全列表先验证后放置——失败零半批）：显式传入的 id（assetId 或
      // assetIds 成员）未注册/非程序化 → 抛错带资产名（族级验收循环防错——拼错 id
      // 硬失败而非静默 no-op）；缺省路径（两者都未传）保持 009.7 行为不变（warn + no-op）
      const explicit = opts.assetId !== undefined || opts.assetIds !== undefined;
      const rotation: ProceduralAssetMeta[] = [];
      for (const id of rotationIds) {
        const descriptor = deps.assets.get(id);
        if (!descriptor || descriptor.kind !== 'procedural') {
          if (explicit) {
            throw new Error(`[tree3aPerf] 资产未注册或非程序化: ${id}——place 拒绝（T011.13 验收循环防错）`);
          }
          console.warn(`[tree3aPerf] 资产未注册或非程序化: ${id}——place no-op`);
          return false;
        }
        rotation.push(descriptor.asset);
      }
      const count = Math.max(1, Math.floor(opts.count ?? 100));
      const seedBase = Math.floor(opts.seedBase ?? 1);
      const spacing =
        typeof opts.spacing === 'number' && Number.isFinite(opts.spacing) && opts.spacing > 0
          ? opts.spacing
          : TREE3A_PERF_SPACING;
      const jitter = opts.jitter !== false; // 缺省 true
      const layerId = deps.sceneManager.getLayers().find((l) => l.name === MODEL_LAYER_NAME)?.id ?? null;

      // 幂等：先清自己上次的（验收循环 place→sample→place 不叠加，见段首记档）
      clearPlaced();

      // 方形网格（ceil(√count) 列）居中于原点；对象构建对齐 PlacementTool.place 惯例
      //（createModelObjectAt：name=资产名 / 归「模型」层 / seed 随对象落盘）。变体合成 =
      // PlacementTool.buildTransform 同款乘性/加性律（无随机区间/滚轮/R 键项）：
      // scale = defaultScale × scaleFactor、rotY = defaultRotation.y + rotationYOffset；
      // hue 不进 transform——渲染侧按 obj.asset.seed 复算 instanceColor（产品路径同源）
      const columns = Math.ceil(Math.sqrt(count));
      const rows = Math.ceil(count / columns);
      const objects: ModelObject[] = [];
      for (let i = 0; i < count; i++) {
        // T021.8 扩展 A：对象 i 的资产 = rotation[i % n]（round-robin 确定性——同参
        // 两次放置资产序列逐位一致；相邻网格单元 i 连续 → 相邻异种，同网格混排防扎堆；
        // 不传 assetIds 时 n=1 逐位同旧）。seed 语义不变：seed = seedBase + i，经各资产
        // 槽路由自然铺开形态槽
        const asset = rotation[i % rotation.length]!; // n ≥ 1（空数组已在入口抛错）
        const seed = seedBase + i;
        const variant = jitter ? applyAssetVariants(asset.variants, seed) : null;
        const scaleFactor = variant?.scaleFactor ?? 1;
        const rotationYOffset = variant?.rotationYOffset ?? 0;
        const transform: Transform = {
          position: {
            x: ((i % columns) - (columns - 1) / 2) * spacing,
            y: MODEL_BASE_HEIGHT, // 贴地抬升（groundPoint y=0 同款落点，T9.2）
            z: (Math.floor(i / columns) - (rows - 1) / 2) * spacing,
          },
          rotation: {
            x: asset.defaultRotation.x,
            y: asset.defaultRotation.y + rotationYOffset,
            z: asset.defaultRotation.z,
          },
          scale: {
            x: asset.defaultScale.x * scaleFactor,
            y: asset.defaultScale.y * scaleFactor,
            z: asset.defaultScale.z * scaleFactor,
          },
        };
        // T024.5 扩展：对象 i 的卡 = presets[i % n]（round-robin 确定性，与 assetIds
        // 同构；不传 presets 走单卡 preset（或无卡）——缺省路径逐位不变）。'default'/
        // 未知 id 直通透传，落盘省略/读侧归一由 createModelObjectAt 既有规则承担
        const preset = opts.presets !== undefined ? opts.presets[i % opts.presets.length]! : opts.preset;
        objects.push(createModelObjectAt({ asset, layerId, transform, seed, preset }));
      }
      const ok = deps.history.execute(new BatchCommand(objects.map((o) => new CreateObjectCommand(o))));
      if (!ok) return false;
      for (const o of objects) placedIds.add(o.id);
      lastExtent = Math.max((columns - 1) * spacing, (rows - 1) * spacing) + TREE3A_PERF_CROWN;
      return true;
    },
    clear: clearPlaced,
    stats() {
      const viewport = deps.view?.stats?.getViewportStats();
      const resources = deps.view?.stats?.getResourceStats();
      let objects = 0;
      for (const id of placedIds) if (deps.sceneManager.getObject(id) !== undefined) objects += 1;
      return {
        drawCalls: viewport?.drawCalls ?? 0,
        triangles: viewport?.triangles ?? 0,
        geometries: resources?.geometries ?? 0,
        textures: resources?.textures ?? 0,
        programs: resources?.programs ?? 0,
        objects,
      };
    },
    distribution() {
      // T021.8 扩展 B：即时快照直接透传（Renderer.getLodDistribution 本就返回深冻结
      // 只读拷贝——零防御零拷贝委托）；无渲染依赖时空计数（沿 stats() 零值先例）
      return deps.view?.lod?.getLodDistribution() ?? emptyLodDistribution();
    },
    sampleFrames(durationMs = TREE3A_PERF_SAMPLE_MS) {
      return new Promise<Tree3aPerfFrameStats>((resolve, reject) => {
        if (typeof requestAnimationFrame !== 'function') {
          reject(new Error('[tree3aPerf] 无 requestAnimationFrame（无头环境）——sampleFrames 不可用'));
          return;
        }
        // 连续渲染模式下 rAF 间隔即帧间隔：先丢 30 帧预热（放置/切阴影后的材质与灯重编译、
        // 几何上传等一次性成本不进统计窗），再按累计时长截窗收 delta（毫秒口径）
        const deltas: number[] = [];
        let last = 0;
        let warmed = 0;
        let elapsed = 0;
        const step = (t: number): void => {
          if (last !== 0) {
            const dt = t - last;
            if (warmed < TREE3A_PERF_WARMUP_FRAMES) warmed += 1;
            else {
              deltas.push(dt);
              elapsed += dt;
            }
          }
          last = t;
          if (deltas.length > 0 && elapsed >= durationMs) {
            resolve(summarizeFrameDeltas(deltas));
            return;
          }
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    },
    setSunShadow(on) {
      const scene = deps.view?.scene;
      if (!scene) {
        console.warn('[tree3aPerf] 无视口场景依赖（无头）——setSunShadow no-op');
        return;
      }
      // 遍历渲染场景切 DirectionalLight.castShadow（场景内唯一太阳在 envGroup；结构判别
      // isDirectionalLight，app 层不 import three——沿「three 经 runtime 间接」纪律）
      scene.traverse((node) => {
        if (node.isDirectionalLight === true) node.castShadow = on;
      });
    },
    view(opts = {}) {
      const view = deps.view;
      if (!view?.camera || !view.controls) {
        console.warn('[tree3aPerf] 无相机依赖（无头）——view no-op');
        return;
      }
      // 球坐标落位（公式沿 tree3aStage.placeCamera 口径）：目标 = 网格中心（网格居中于
      // 原点 → (0, 3.6, 0)，3.6 = 视心高≈树半高）；缺省 distance ≈ 网格实宽（沿 viewSlots
      // 「distance ≈ 实宽」换算口径）、方位 35°、俯角 16°
      const distance = opts.distance ?? Math.max(lastExtent, 25);
      const az = ((opts.azimuthDeg ?? 35) * Math.PI) / 180;
      const el = ((opts.elevationDeg ?? 16) * Math.PI) / 180;
      const cosEl = Math.cos(el);
      view.camera.position.set(
        distance * cosEl * Math.cos(az),
        TREE3A_PERF_TARGET_Y + distance * Math.sin(el),
        distance * cosEl * Math.sin(az),
      );
      view.controls.target.set(0, TREE3A_PERF_TARGET_Y, 0);
      view.controls.update();
    },
    // T024.5 扩展：确定性风相位取证（seekTo/freeze 转调注入时钟——无头无依赖 warn + no-op，
    // 沿 setSunShadow/view 同款退化先例；带参定位序 = 先 seekTo 后 freeze，幂等可重定位）
    freezeTime(seconds?: number) {
      const time = deps.time;
      if (!time) {
        console.warn('[tree3aPerf] 无时钟依赖（无头）——freezeTime no-op');
        return;
      }
      if (seconds !== undefined) time.seekTo(seconds);
      time.freeze();
    },
    unfreezeTime() {
      const time = deps.time;
      if (!time) {
        console.warn('[tree3aPerf] 无时钟依赖（无头）——unfreezeTime no-op');
        return;
      }
      time.unfreeze();
    },
    dispose() {
      clearPlaced(); // 经命令清自己的对象（幂等）；window 槽摘除归组合根 dispose
    },
  };
}

/** 装配编辑器：返回组合根门面句柄（EditorFacade 契约签名 + 环境/相机接线出口） */
export function createEditor(canvas: HTMLCanvasElement | null, opts: CreateEditorOptions = {}): EditorHandle {
  const eventBus = opts.eventBus ?? new EventBus();
  const sceneManager = new SceneManager(eventBus);
  const selection = new SelectionManager(eventBus);

  // ── 注册表 ──
  // T6.9：ElementRegistry/StyleRegistry 已随旧契约类型面删除（JsonImporter v2 零注册表
  // 依赖）；装配仅余资产/工具/命令/样式预设四个注册表。
  const assets = new AssetRegistry();
  // manifest 清单（GLB 文件资产）→ kind:'file' 描述符
  for (const asset of opts.assets ?? []) assets.register({ kind: 'file', asset });
  // ── 程序化资产（T002.1，D7/D17）──
  // eager 收割 *.asset.ts 插件 meta（runtime/procedural 经 import.meta.glob 扫描；app 可导入
  // 一切，注入方向合法）；与 GLB 同库混排。重复 id（含与 manifest 撞名）经 app:notify 告警
  // 跳过、不阻塞启动——与样式预设注册同一容错哲学；注册表级「重复即拒」契约由单测锁定。
  for (const proceduralMeta of collectProceduralAssetMetas()) {
    try {
      assets.register({ kind: 'procedural', asset: proceduralMeta });
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      eventBus.emit('app:notify', { message: `程序化资产注册失败已跳过：${reason}`, kind: 'warn' });
    }
  }
  const toolRegistry = new ToolRegistry();
  const commands = createCommandRegistry();

  // ── 样式预设注册表（阶段 6 T6.2 双轨注册之元数据轨）──
  // eager 收割插件文件 meta（runtime/styles 经 import.meta.glob 扫描；app 可导入一切，
  // 注入方向合法）；重复 id（插件文件缺陷）跳过并经 app:notify 告警，不阻塞启动。
  const presets = new StylePresetRegistry();
  for (const presetMeta of collectPresetPluginMetas()) {
    try {
      presets.register(presetMeta);
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      eventBus.emit('app:notify', { message: `样式预设注册失败已跳过：${reason}`, kind: 'warn' });
    }
  }
  // 引擎通知通道接线：降级兜底等 runtime 提示 → EventMap 'app:notify'（Toast，T6.5/T6.6 消费）。
  // 条件清除（dispose 时仅清自己的通道）保证多编辑器实例共存安全。
  const styleNotifier = (notice: StyleNotice): void => {
    eventBus.emit('app:notify', notice);
  };
  setStyleNotifier(styleNotifier);

  // ── 历史 ──
  const history = new HistoryManager({ sceneManager, selection, eventBus });

  // ── 编辑动作共享核心（T5.2）：快捷键接线与主菜单动作路由共用（剪贴板互通）──
  const actionsCore = new EditorActionsCore({ history, sceneManager, selection });

  // ── 初始场景数据（环境 + 图层）──
  const initial = createDefaultSceneData(opts.sceneName);
  if (opts.environment) initial.environment = deepClone(opts.environment);

  // ── Renderer（浏览器）→ Port 实现 ──
  // 共享网格吸附配置（绘制工具 / 顶点编辑吸附管线同源；UI GridSettings 经
  // EditorHandle 更新步长，T3.3）——先于 Renderer 创建：顶点编辑吸附管线引用它。
  const drawGrid = createDrawGridConfig();
  // 顶点编辑吸附会话开关（T6.8 G 网格 / T8.1 A 45° 锁定）+ 吸附分级共享配置（T8.1：
  // 总开关 + Ctrl 临时反转在管线内即时计算）。
  const vertexSnapSession: VertexSnapSession = { enabled: true, angleLock: false };
  const snapTiers = createSnapTiersConfig();
  // 顶点编辑吸附管线（T6.8 → T8.1）：editor 层工厂组装 draw/snap 纯函数
  // （Shift 正交 → A 45° → G 网格三段语义与 DrawToolBase.applyAids 完全一致，
  // 单一真相源；runtime 经注入消费——DAG 禁止 runtime→editor 导入）。
  const vertexSnap = createVertexSnapPipeline(vertexSnapSession, drawGrid, snapTiers);
  // 对象吸附共享配置（T7.6）：gizmo translate 边/面对齐开关与容差——组合根构造一份
  // 注入 Renderer → GizmoImpl 与 EditorHandle（设置面板「吸附」组读写同一对象即时生效）
  const objectSnap = createObjectSnapConfig();
  // ── 编辑态 pin 信号装配（T021.7，D41 §十二）────────────────────────────
  // 四类目标的并集每帧派生（零状态残留、零 Scene 数据改动）：
  //  1. selected：选中服务活源（也覆盖非 gizmo 变换路径——属性面板/键盘 nudge/阵列
  //     作用于选中集）；2. transforming ⊆ gizmo target（拖拽仅发生于 attach 集），
  //     经 gizmo 活源一并覆盖（renderer 创建后注册，见下方）；3. gizmo target：attach
  //     集；4. focusObjects 目标：经 RendererDeps.onFocusObjects → pinFocus 短窗口
  //     （「相机飞行期间」最小合规裁定——现状瞬时跳变，见 FOCUS_PIN_WINDOW_MS 注）。
  // Renderer 只见 getEditingPinIds 窄回调，不依赖任何具体编辑服务。
  const editingPins = new EditingPinHub();
  editingPins.addSource((into) => {
    for (const id of selection.getSelectedIds()) into.add(id);
  });
  const renderer = canvas
    ? new Renderer(canvas, { eventBus, sceneManager, assets, environment: initial.environment, vertexSnap, objectSnap, gridSnap: drawGrid, snapTiers, getEditingPinIds: () => editingPins.getIds(), onFocusObjects: (ids) => editingPins.pinFocus(ids) })
    : null;
  // gizmo target / transforming 信号（gizmo 实例在 Renderer 内部创建——构造后注册活源，
  // 闭包 live 读 attach 集；无头无 Renderer 时 getIds 不被调用，源为空转）
  if (renderer) {
    editingPins.addSource((into) => {
      for (const id of renderer.gizmo.getTargetIds()) into.add(id);
    });
  }
  // T006.3 LOD 总开关 URL 入口（最小面：?lod=0/off/false 关闭——渲染派生态，不进
  // Scene/Command/持久状态；无头/缺参缺省开）。回退对比与兜底的调试/验收通道。
  if (renderer && typeof window !== 'undefined') {
    const lodQuery = new URLSearchParams(window.location.search).get('lod');
    if (lodQuery === '0' || lodQuery === 'off' || lodQuery === 'false') {
      renderer.setLodEnabled(false);
    }
  }
  // 小地图导航接线（T7.7）：小地图拖拽/点击 → CameraController.panTargetTo
  //（保持距离姿态平移观察目标；CameraPort 契约零变更，组合根内直达实现端）
  renderer?.minimap.setNavigate((x, z) => renderer.cameraController.panTargetTo(x, z));
  // T003.2 DEV 冒烟面：window.__scatterSmoke（import.meta.env.DEV 守卫，生产构建零痕迹；
  // 无 Renderer（无头）不挂）。003.3 真集成（Feature/Style 驱动）前的临时验收出口——
  // dispose 只摘自己的实例（StrictMode 双挂载下先卸载者不得拆掉后挂载者的钩子）。
  let scatterSmoke: ScatterSmokeHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    const smokeIds = new Set<string>();
    scatterSmoke = {
      scatter(opts = {}) {
        const id = opts.id ?? 'smoke-scatter';
        smokeIds.add(id);
        renderer.scatter?.setSource(id, opts.params ?? defaultSmokeScatterParams(), opts.baseY ?? 0);
      },
      clear(id) {
        for (const target of id ? [id] : [...smokeIds]) renderer.scatter?.removeSource(target);
        if (!id) smokeIds.clear();
      },
      stats() {
        const chunks = renderer.scatter?.getStats() ?? { totalChunks: 0, visibleChunks: 0, instances: 0 };
        const view = renderer.getViewportStats();
        const lod = renderer.getLodDistribution();
        return {
          drawCalls: view.drawCalls,
          triangles: view.triangles,
          ...chunks,
          lod: { instances: { ...lod.instances }, buckets: { ...lod.buckets } },
        };
      },
    };
    window.__scatterSmoke = scatterSmoke;
  }
  // T008.2 DEV 出图面：window.__tree3a（slot-0 锚点树直挂渲染场景——独立 group 挂 scene
  // 兄弟组不参与拾取，沿散布 root D5 先例；转台/固定机位取景供 008.3 剪影自检与锚点取证。
  // T008.3 扩展：mountWindDemo 风动验收（aSeed 相位差异）+ freezeTime 锚点取证冻结风相位
  //（time 注入 Renderer.uTime——同一全局时钟，冻结即整树静止）。实现全在
  // runtime/procedural/tree/tree3a/tree3aStage——组合根只装配，dispose 只摘自己的实例）。
  let tree3a: Tree3aHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    tree3a = createTree3aHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__tree3a = tree3a;
  }
  // T011.1 DEV 出图面：window.__celtis（朴树 slot-0 锚点树直挂渲染场景——夏栎 __tree3a
  // 同构装配：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 /
  // mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成
  // 验证。实现全在 runtime/procedural/tree/celtis/celtisStage——组合根只装配，dispose
  // 只摘自己的实例）。
  let celtis: CeltisHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    celtis = createCeltisHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__celtis = celtis;
  }
  // T011.2 DEV 出图面：window.__camphor（香樟 slot-0 锚点树直挂渲染场景——夏栎 __tree3a /
  // 朴树 __celtis 同构装配：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 /
  // mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成
  // 验证。实现全在 runtime/procedural/tree/camphor/camphorStage——组合根只装配，dispose
  // 只摘自己的实例）。
  let camphor: CamphorHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    camphor = createCamphorHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__camphor = camphor;
  }
  // T011.3 DEV 出图面：window.__zelkova（榉树 slot-0 锚点树直挂渲染场景——夏栎 __tree3a /
  // 朴树 __celtis / 香樟 __camphor 同构装配：独立 group 挂 scene 兄弟组不参与拾取；
  // mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位
  // view 系供视觉取证与档位生成验证。实现全在 runtime/procedural/tree/zelkova/zelkovaStage
  // ——组合根只装配，dispose 只摘自己的实例）。
  let zelkova: ZelkovaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    zelkova = createZelkovaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__zelkova = zelkova;
  }
  // T011.4 DEV 出图面：window.__ginkgo（银杏 slot-0 锚点树直挂渲染场景——夏栎 __tree3a /
  // 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova 同构装配：独立 group 挂 scene 兄弟组
  // 不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime /
  // 固定机位 view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/ginkgo/ginkgoStage——组合根只装配，dispose 只摘自己的实例）。
  let ginkgo: GinkgoHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    ginkgo = createGinkgoHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__ginkgo = ginkgo;
  }
  // T011.5 DEV 出图面：window.__platanus（悬铃木 slot-0 锚点树直挂渲染场景——夏栎 __tree3a /
  // 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo 同构装配：独立 group 挂
  // scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 /
  // freezeTime / 固定机位 view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/platanus/platanusStage——组合根只装配，dispose 只摘自己的实例）。
  let platanus: PlatanusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    platanus = createPlatanusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__platanus = platanus;
  }
  // T011.6 DEV 出图面：window.__koelreuteria（栾树 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus 同构装配：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽
  // 批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与
  // 档位生成验证。实现全在
  // runtime/procedural/tree/koelreuteria/koelreuteriaStage——组合根只装配，dispose 只摘
  // 自己的实例）。
  let koelreuteria: KoelreuteriaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    koelreuteria = createKoelreuteriaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__koelreuteria = koelreuteria;
  }
  // T011.7 DEV 出图面：window.__triadica（乌桕 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria 同构装配：独立 group 挂 scene 兄弟组不参与拾取；
  // mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位
  // view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/triadica/triadicaStage——组合根只装配，dispose 只摘自己的
  // 实例）。
  let triadica: TriadicaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    triadica = createTriadicaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__triadica = triadica;
  }
  // T011.8 DEV 出图面：window.__bischofia（重阳木 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria / 乌桕 __triadica 同构装配：独立 group 挂 scene 兄弟
  // 组不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime /
  // 固定机位 view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/bischofia/bischofiaStage——组合根只装配，dispose 只摘自己的
  // 实例）。
  let bischofia: BischofiaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    bischofia = createBischofiaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__bischofia = bischofia;
  }
  // T011.9 DEV 出图面：window.__sophora（国槐 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria / 乌桕 __triadica / 重阳木 __bischofia 同构装配：
  // 独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档
  // 对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/sophora/sophoraStage——组合根只装配，dispose 只摘自己的
  // 实例）。
  let sophora: SophoraHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    sophora = createSophoraHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__sophora = sophora;
  }
  // T011.10 DEV 出图面：window.__fraxinus（白蜡 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria / 乌桕 __triadica / 重阳木 __bischofia / 国槐
  // __sophora 同构装配：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽
  // 批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与
  // 档位生成验证。实现全在 runtime/procedural/tree/fraxinus/fraxinusStage——组合根
  // 只装配，dispose 只摘自己的实例）。
  let fraxinus: FraxinusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    fraxinus = createFraxinusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__fraxinus = fraxinus;
  }
  // T011.11 DEV 出图面：window.__ligustrum（女贞 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria / 乌桕 __triadica / 重阳木 __bischofia / 国槐
  // __sophora / 白蜡 __fraxinus 同构装配：独立 group 挂 scene 兄弟组不参与拾取；
  // mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位
  // view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/ligustrum/ligustrumStage——组合根只装配，dispose 只摘自己
  // 的实例）。
  let ligustrum: LigustrumHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    ligustrum = createLigustrumHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__ligustrum = ligustrum;
  }
  // T011.12 DEV 出图面：window.__salix（垂柳 slot-0 锚点树直挂渲染场景——夏栎
  // __tree3a / 朴树 __celtis / 香樟 __camphor / 榉树 __zelkova / 银杏 __ginkgo / 悬铃木
  // __platanus / 栾树 __koelreuteria / 乌桕 __triadica / 重阳木 __bischofia / 国槐
  // __sophora / 白蜡 __fraxinus / 女贞 __ligustrum 同构装配：独立 group 挂 scene 兄弟组
  // 不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime /
  // 固定机位 view 系供视觉取证与档位生成验证。实现全在
  // runtime/procedural/tree/salix/salixStage——组合根只装配，dispose 只摘自己的实例）。
  let salix: SalixHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    salix = createSalixHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__salix = salix;
  }
  // T012.1 DEV 出图面：window.__cedrus（雪松 slot-0 锚点树直挂渲染场景——夏栎 __tree3a /
  // 朴树 __celtis / … / 垂柳 __salix 十三阔叶同构装配 + **conifer 首例**：独立 group 挂
  // scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 /
  // freezeTime / 固定机位 view 系供视觉取证与档位生成验证〔雪松 16m 级——视心 9.7 /
  // 网格 14m 实数版，见 cedrusStage 模块头「树高参考」〕。实现全在
  // runtime/procedural/tree/cedrus/cedrusStage——组合根只装配，dispose 只摘自己的实例）。
  let cedrus: CedrusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    cedrus = createCedrusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__cedrus = cedrus;
  }
  // T012.2 DEV 出图面：window.__metasequoia（水杉 slot-0 锚点树直挂渲染场景——雪松
  // __cedrus 同构装配〔conifer 转正例〕：独立 group 挂 scene 兄弟组不参与拾取；
  // mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位
  // view 系供视觉取证与档位生成验证〔水杉 20m 级——视心 13.9 / 网格 11m 实数版，见
  // metasequoiaStage 模块头「树高参考」〕。实现全在
  // runtime/procedural/tree/metasequoia/metasequoiaStage——组合根只装配，dispose 只摘
  // 自己的实例）。
  let metasequoia: MetasequoiaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    metasequoia = createMetasequoiaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__metasequoia = metasequoia;
  }
  // T012.3 DEV 出图面：window.__juniperus（圆柏 slot-0 锚点树直挂渲染场景——雪松/
  // 水杉 __cedrus/__metasequoia 同构装配〔conifer 第三例·鳞叶首例〕：独立 group 挂
  // scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 /
  // freezeTime / 固定机位 view 系供视觉取证与档位生成验证〔圆柏 8m 级——视心 4.5 /
  // 网格 11m 实数版，见 juniperusStage 模块头「树高参考」〕。实现全在
  // runtime/procedural/tree/juniperus/juniperusStage——组合根只装配，dispose 只摘
  // 自己的实例）。
  let juniperus: JuniperusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    juniperus = createJuniperusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__juniperus = juniperus;
  }
  // T012.4 DEV 出图面：window.__bungeana（白皮松 slot-0 锚点树直挂渲染场景——雪松/
  // 水杉/圆柏 __cedrus/__metasequoia/__juniperus 同构装配〔conifer 第四例·松属针束
  // 首例〕：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 /
  // mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成
  // 验证〔白皮松 11–12m 级——视心 7.5 / 网格 17m 实数版，见 bungeanaStage 模块头
  // 「树高参考」〕。实现全在 runtime/procedural/tree/bungeana/bungeanaStage——组合根
  // 只装配，dispose 只摘自己的实例）。
  let bungeana: BungeanaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    bungeana = createBungeanaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__bungeana = bungeana;
  }
  // T012.6 DEV 出图面：window.__kaizuka（龙柏 slot-0 锚点树直挂渲染场景——雪松/水杉/
  // 圆柏/白皮松 __cedrus/__metasequoia/__juniperus/__bungeana 同构装配〔conifer 第五例·
  // 轻轨试点首例〕：独立 group 挂 scene 兄弟组不参与拾取；mount/mountSlots 8 槽批量 /
  // mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成
  // 验证〔龙柏 6–9m 级——视心 4.5 / 网格 5m 实数版，见 kaizukaStage 模块头「树高参考」〕
  // 。实现全在 runtime/procedural/tree/kaizuka/kaizukaStage——组合根只装配，dispose 只
  // 摘自己的实例）。
  let kaizuka: KaizukaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    kaizuka = createKaizukaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__kaizuka = kaizuka;
  }
  // T013.1 DEV 出图面：window.__yedoensis（东京樱花 slot-0 锚点树直挂渲染场景——
  // 花木族首成员·花卡语言首证：独立 group 挂 scene 兄弟组不参与拾取；mount(preset)
  // 双卡单树〔几何随卡分源〕/ mountCards 双卡并排〔Step 4 双卡验收载体〕/ mountSlots
  // 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证
  // 与档位生成验证〔樱花 9.3m 级——视心 6.0 实数版，见 yedoensisStage 模块头「树高
  // 参考」〕。实现全在 runtime/procedural/tree/yedoensis/yedoensisStage——组合根只
  // 装配，dispose 只摘自己的实例）。
  let yedoensis: YedoensisHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    yedoensis = createYedoensisHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__yedoensis = yedoensis;
  }
  // T013.2 DEV 出图面：window.__cerasifera（紫叶李 slot-0 锚点树直挂渲染场景——花木族
  // 第二成员·彩叶 identity 首例 + 双卡镜像语义首例：独立 group 挂 scene 兄弟组不参与
  // 拾取；mount(preset) 双卡单树〔几何随卡分源——default 紫叶满冠 / blossom 花叶同放〕/
  // mountCards 双卡并排〔Step 4 双卡验收载体〕/ mountSlots 8 槽批量 / mountLevels 三档
  // 对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证〔紫叶李 6m
  // 级——视心 4.0 实数版，见 cerasiferaStage 模块头「树高参考」〕。实现全在
  // runtime/procedural/tree/cerasifera/cerasiferaStage——组合根只装配，dispose 只摘
  // 自己的实例）。
  let cerasifera: CerasiferaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    cerasifera = createCerasiferaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__cerasifera = cerasifera;
  }
  // T013.3 DEV 出图面：window.__persica（碧桃 slot-0 锚点树直挂渲染场景——花木族
  // 第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型第二例：独立 group
  // 挂 scene 兄弟组不参与拾取；mount(preset) 双卡单树〔几何随卡分源——default 花期
  // 淡红重瓣满壳 / foliage 花后绿叶〕/ mountCards 双卡并排〔Step 4 双卡验收载体〕/
  // mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系
  // 供视觉取证与档位生成验证〔碧桃 4.9m 级——视心 3.2 实数版，见 persicaStage 模块头
  // 「树高参考」〕。实现全在 runtime/procedural/tree/persica/persicaStage——组合根只
  // 装配，dispose 只摘自己的实例）。
  let persica: PersicaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    persica = createPersicaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__persica = persica;
  }
  // T013.4 DEV 出图面：window.__mume（梅花 slot-0 锚点树直挂渲染场景——花木族
  // 第四成员·白系回环第二点 + 单生朵卡布局第三式〔腋生节位列〕+ zigzag 强表达首例 +
  // 先花后叶满壳型第三例 + 树皮第 19 新语言〔灰绿平滑带〕：独立 group 挂 scene 兄弟组
  // 不参与拾取；mount(preset) 双卡单树〔几何随卡分源——default 花期白-淡粉单瓣满壳
  // 裸枝 / foliage 花后绿叶〕/ mountCards 双卡并排〔Step 4 双卡验收载体〕/ mountSlots
  // 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证
  // 与档位生成验证〔梅花 5.5m 级——视心 3.7 实数版，见 mumeStage 模块头「树高参考」〕
  // 。实现全在 runtime/procedural/tree/mume/mumeStage——组合根只装配，dispose 只摘
  // 自己的实例）。
  let mume: MumeHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    mume = createMumeHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__mume = mume;
  }
  // T013.5 DEV 出图面：window.__spectabilis（海棠花 slot-0 锚点树直挂渲染场景——花木族
  // 第五成员·苹果属首例 + 团簇卡方法复制第二消费者〔伞房聚簇 4–6 朵 + 长梗斜展疏松〕+
  // 花叶同放混布双卡（cerasifera 型第二例）+ 树皮第 19 语言同系变体〔灰褐平滑——去绿
  // 偏〕：独立 group 挂 scene 兄弟组不参与拾取；mount(preset) 双卡单树〔几何随卡分源
  // ——default 长季绿叶满冠 / blossom 花季花叶同放混布〕/ mountCards 双卡并排〔Step 4
  // 双卡验收载体〕/ mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime /
  // 固定机位 view 系供视觉取证与档位生成验证〔海棠花 ≈6.0m 级——视心 4.0 实数版，见
  // spectabilisStage 模块头「树高参考」〕。实现全在 runtime/procedural/tree/
  // spectabilis/spectabilisStage——组合根只装配，dispose 只摘自己的实例）。
  let spectabilis: SpectabilisHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    spectabilis = createSpectabilisHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__spectabilis = spectabilis;
  }
  // T013.6 DEV 出图面：window.__micromalus（西府海棠 slot-0 锚点树直挂渲染场景——花木族
  // 第六成员·苹果属第二例 + 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵 + 长梗斜展疏松〕+
  // 花叶同放混布双卡（cerasifera 型）第三例 + 蕾 carmine→开粉族内首个瓣内径向双色 + 树皮
  // 第 19 语言 spectabilis 变体直接复制〔灰褐平滑〕：独立 group 挂 scene 兄弟组不参与拾取；
  // mount(preset) 双卡单树〔几何随卡分源——default 长季绿叶满冠 / blossom 花季花叶同放
  // 混布〕/ mountCards 双卡并排〔Step 4 双卡验收载体〕/ mountSlots 8 槽批量 /
  // mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证
  // 〔西府海棠 ≈3.8m 级族内最矮端——视心 2.6 实数版，见 micromalusStage 模块头「树高
  // 参考」〕。实现全在 runtime/procedural/tree/micromalus/micromalusStage——组合根只
  // 装配，dispose 只摘自己的实例）。
  let micromalus: MicromalusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    micromalus = createMicromalusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__micromalus = micromalus;
  }
  // T013.7 DEV 出图面：window.__lagerstroemia（紫薇 slot-0 锚点树直挂渲染场景——花木族
  // 第七成员·千屈菜科首例〔族内首个非蔷薇科〕+ 夏花轴首例〔6–9 月〕+ 圆锥序卡花型谱系
  // 第四式〔序轴 7–20cm 多级密花〕+ 六瓣皱波首变〔瓣数 5→6 + 全瓣面皱缩 + 心深缘浅〕+
  // 花叶同放混布双卡（cerasifera 型）第四例 + 树皮第 4 语言同系变体冷灰域〔平滑 + 薄片
  // 剥落斑驳——不立第 20 新号〕：独立 group 挂 scene 兄弟组不参与拾取；mount(preset)
  // 双卡单树〔几何随卡分源——default 长季绿叶满冠 / blossom 夏季花叶同放混布〕/
  // mountCards 双卡并排〔Step 4 双卡验收载体〕/ mountSlots 8 槽批量 / mountLevels
  // 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证〔紫薇
  // ≈4.2m 级小乔木中体量端——视心 2.8 惯例档，见 lagerstroemiaStage 模块头「树高
  // 参考」〕。实现全在 runtime/procedural/tree/lagerstroemia/lagerstroemiaStage——
  // 组合根只装配，dispose 只摘自己的实例）。
  let lagerstroemia: LagerstroemiaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    lagerstroemia = createLagerstroemiaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__lagerstroemia = lagerstroemia;
  }
  // T013.8 DEV 出图面：window.__osmanthus（桂花 slot-0 锚点树直挂渲染场景——花木族
  // 第八成员·§3 原批末位：木犀科首例〔族内第三科——与库内女贞 ligustrum 同科异属〕+
  // 秋花轴首例〔花期 9–10 月六源〕+ 常绿花木首例〔前七成员全落叶——常绿 + 秋花 ⇒
  // 花期满冠成叶必然〕+ 腋生簇布局语言第四式〔叶腋位簇挂点侧——聚伞花序簇生叶腋〕+
  // 香花身份视觉代理〔fragrans 命名本义——视觉代理上移簇级/冠级记档：秋季满冠腋生
  // 白-淡黄点簇层 on 常绿深绿浓密冠〕：独立 group 挂 scene 兄弟组不参与拾取；
  // mount(preset) 双卡单树〔几何随卡分源——default 常绿深绿满冠长季主视觉〔常绿身份
  // 卡〕/ blossom 秋季花叶同放混布〕/ mountCards 双卡并排〔Step 4 双卡验收载体〕/
  // mountSlots 8 槽批量 / mountLevels 三档对照 / 风动 / freezeTime / 固定机位 view 系
  // 供视觉取证与档位生成验证〔桂花 ≈5.0m 级观花小乔木中高体量端——视心 3.4 惯例档，
  // 见 osmanthusStage 模块头「树高参考」〕。实现全在 runtime/procedural/tree/
  // osmanthus/osmanthusStage——组合根只装配，dispose 只摘自己的实例）。
  let osmanthus: OsmanthusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    osmanthus = createOsmanthusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__osmanthus = osmanthus;
  }
  // T014.1 DEV 出图面：window.__euonymus（冬青卫矛 slot-0 锚点丛直挂渲染场景——
  // 灌木族首成员·shrub family 首例：多干丛生 + 近地面密生 + 修剪双形消费语义
  // 〔default 自然圆丛 ∥ clipped 修剪几何球 = presetSplitsGeometry 结构级分源〕+
  // aurea/albo 材质级变体卡〔金边/银边——几何与 default 共享〕：独立 group 挂 scene
  // 兄弟组不参与拾取；mount(preset) 四卡单丛〔几何随包络分源〕/ mountCards 四卡并排
  // 〔Step 4 四卡验收载体——族内首个四卡 Stage〕/ mountSlots 8 槽批量 / mountLevels
  // 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证
  // 〔灌木 1.1m 级——**机位 M8 族级口径候选** + 视心 0.55 丛心中点，见 euonymusStage
  // 模块头「丛高参考」〕。实现全在 runtime/procedural/tree/euonymus/euonymusStage——
  // 组合根只装配，dispose 只摘自己的实例）。
  let euonymus: EuonymusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    euonymus = createEuonymusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__euonymus = euonymus;
  }
  // T014.2 DEV 出图面：window.__pittosporum（海桐 slot-0 锚点丛直挂渲染场景——
  // 灌木族第二成员·shrub family 第二例：多干丛生 + 近地面密生 + **灌木族首例观花
  // 常绿灌木**〔default 常绿深绿满丛 ∥ blossom 花位置换 + 伴生减载 = presetSplits
  // Geometry 结构级分源——白花簇远读 + 白→乳黄同簇转色双色场〕+ variegata 银边
  // 材质级变体卡〔'Variegatum' 双源——几何与 default 共享〕：独立 group 挂 scene
  // 兄弟组不参与拾取；mount(preset) 三卡单丛〔几何随卡分源〕/ mountCards 三卡并排
  // 〔Step 4 三卡验收载体——族内首个三卡 Stage〕/ mountSlots 8 槽批量 / mountLevels
  // 三档对照 / 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证
  // 〔灌木 1.5m 级——**机位 M8 族级口径第二例确认** + 视心 0.75 丛心中点，见
  // pittosporumStage 模块头「丛高参考」〕。实现全在 runtime/procedural/tree/
  // pittosporum/pittosporumStage——组合根只装配，dispose 只摘自己的实例）。
  let pittosporum: PittosporumHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    pittosporum = createPittosporumHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__pittosporum = pittosporum;
  }
  // T014.3 DEV 出图面：window.__viburnum（珊瑚树 slot-0 锚点丛直挂渲染场景——
  // 灌木族第三成员·shrub family 第三例：多干丛生 + 近地面密生 + **3–6m 大体量宽幅
  // 首例**〔族内最高 slot-0 锚〕+ 荚蒾属首例 + 对生大叶对列卡〔euonymus 同语言第二
  // 成员〕+ 圆锥序卡〔lagerstroemia 跨族第二消费者〕：独立 group 挂 scene 兄弟组
  // 不参与拾取；mount(preset) 双卡单丛〔几何随卡分源——default 常绿深绿宽幅密丛
  // 长季身份卡 / blossom 花季花叶同放混布（L4 满门圆锥序 + 裸枝内浓外稀）〕/
  // mountCards 双卡并排〔Step 4 双卡验收载体——同 seed 同骨架对照〕/ mountSlots
  // 8 槽批量 / mountLevels 三档对照（blossom Low = 逐簇混布壳）/ 风动 / freezeTime
  // / 固定机位 view 系供视觉取证与档位生成验证〔灌木 4.6m 级——**机位 M25 体量
  // 驱动双档分化首例**（裁定 8：族内 M8 单档 → M8/M25 双档）+ 视心 2.15 丛心中点
  // ，见 viburnumStage 模块头「丛高参考」〕。实现全在 runtime/procedural/tree/
  // viburnum/viburnumStage——组合根只装配，dispose 只摘自己的实例）。
  let viburnum: ViburnumHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    viburnum = createViburnumHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__viburnum = viburnum;
  }
  // T014.4 DEV 出图面：window.__nandina（南天竹 slot-0 锚点丛直挂渲染场景——
  // 灌木族第四成员·shrub family 第四例：cane 型疏朗丛〔「茎常丛生而少分枝」族内
  // 唯一志书级丛生直句——上部叶冠 + 下部裸茎二段剪影〕+ **复叶整叶卡族内首例**
  // （三回羽状 1 卡 = 1 整叶——koe 跨族先例承接）+ **果卡线开线首例**（autumn
  // 顶生拱垂果序卡新增人口——红叶+红果同窗）+ 观叶季相键控（绿→红紫域）：独立
  // group 挂 scene 兄弟组不参与拾取；mount(preset) 双卡单丛〔几何随卡分源〕/
  // mountCards 双卡并排〔Step 4 双卡验收载体——同 seed 同骨架对照〕/ mountSlots
  // 8 槽批量 / mountLevels 三档对照（Low 壳卡两卡同 default）/ 风动 / freezeTime
  // / 固定机位 view 系供视觉取证与档位生成验证〔灌木 1.34m 级——**机位 M8 回归
  // 第四例**（裁定 8：1–2m 体量 @8m ≈ euonymus 同档）+ 视心 0.85 上部叶冠带口径
  // （二段剪影——叶冠带均值 0.83 上取整），见 nandinaStage 模块头「丛高参考」〕。
  // 实现全在 runtime/procedural/tree/nandina/nandinaStage——组合根只装配，dispose
  // 只摘自己的实例）。
  let nandina: NandinaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    nandina = createNandinaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__nandina = nandina;
  }
  // T014.5 DEV 出图面：window.__hibiscus（木槿 slot-0 锚点丛直挂渲染场景——
  // 灌木族第五成员·shrub family 第五例：**族内观花子域首例**（朵级腋生花卡
  // 〔单生枝端叶腋间 FRPS——5–8cm 族内最大花档真比例直绘 + 花色谱白/淡粉红/
  // 淡紫/紫红四端点统计谱〕）+ **落叶灌木首例**（前四全常绿——无 autumn/winter
  // 卡：季相卡位归族门记档）+ **夏花轴灌木首例**（花期 7–10 月）+ 菱形 3 裂
  // 新叶形（互生单叶列卡——黄金角螺旋单侧序列）：独立 group 挂 scene 兄弟组
  // 不参与拾取；mount(preset) 双卡单丛〔几何随卡分源——default 盛花绿叶同放
  // 身份卡 / foliage 无花绿叶态〕/ mountCards 双卡并排〔Step 4 双卡验收载体
  // ——同 seed 同骨架对照〕/ mountSlots 8 槽批量 / mountLevels 三档对照
  // （**Low 双卡几何互异**——花面壳卡人口） / 风动 / freezeTime / 固定机位
  // view 系供视觉取证与档位生成验证〔灌木 2.6m 级——**机位 M14 族内新档**
  // （裁定 7：2.6m × 5.4 ≈ 14m 族视角比带 5.3–5.6× 的中大灌木中档首例）+
  // 视心 1.3 丛心中点口径（密丛整丛剪影——viburnum 同判），见 hibiscusStage
  // 模块头「丛高参考」〕。实现全在 runtime/procedural/tree/hibiscus/
  // hibiscusStage——组合根只装配，dispose 只摘自己的实例）。
  let hibiscus: HibiscusHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    hibiscus = createHibiscusHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__hibiscus = hibiscus;
  }
  // T014.6 DEV 出图面：window.__rosa（月季 slot-0 锚点丛直挂渲染场景——
  // 灌木族第六成员·shrub family 第六例：**族内观花子域第二例**（朵级半重瓣
  // 花卡〔花几朵集生枝梢 FRPS——4–5cm 真比例第二例 + 外轮 5 瓣 + 内轮错半
  // 相位半重瓣定档 + 红主读向/粉/白稀/紫端四端点统计谱 + 外向微俯谱〕）+
  // **蔷薇科灌木首例**（与 T013 花木族蔷薇科乔木跨族同科对位）+ **连续花期
  // 轴语义第二式**（「月月红」4–9 月六个月长窗连续盛花统计态 vs 木槿朝开暮
  // 落逐日更替）+ **奇数羽状复叶族内第二例**（一回 3–5 小叶粗档——互生复叶
  // 列卡 nandina 先例承接）：独立 group 挂 scene 兄弟组不参与拾取；
  // mount(preset) 双卡单丛〔几何随卡分源——default 连续盛花绿叶同放身份卡 /
  // foliage 无花绿叶态——**卡序反转第二例**〕/ mountCards 双卡并排〔Step 4
  // 双卡验收载体——同 seed 同骨架对照〕/ mountSlots 8 槽批量 / mountLevels
  // 三档对照（**Low 双卡几何互异**——花面壳卡人口，hibiscus 同判第二例）/
  // 风动 / freezeTime / 固定机位 view 系供视觉取证与档位生成验证〔灌木
  // 1.5m 级——**机位 M8 回归第五例**（裁定 7：1.5m × 5.4 ≈ 8m 与 euonymus
  // 同档）+ 视心 0.75 丛心中点口径（密丛整丛剪影——hibiscus 1.3 同判），
  // 见 rosaStage 模块头「丛高参考」〕。实现全在 runtime/procedural/tree/
  // rosa/rosaStage——组合根只装配，dispose 只摘自己的实例）。
  let rosa: RosaHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    rosa = createRosaHandle({
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      time: renderer.uTime,
    });
    window.__rosa = rosa;
  }
  // T009.7 性能验收 DEV 驱动面：window.__tree3aPerf（import.meta.env.DEV 守卫，生产零痕迹；
  // 无 Renderer（无头）不挂）。经产品放置路径（真实命令管线 → SceneSync → 实例化池）批量
  // 放置/清除夏栎 + 帧采样/资源计数/太阳阴影 A/B/固定机位——句柄只给数据，阈值/环境归
  // 任务书 009.7。dispose 只摘自己的对象与 window 槽（StrictMode 双挂载下先卸载者不得
  // 拆掉后挂载者的钩子）；无头测试经 createTree3aPerfHandle 工厂直接注桩。
  let tree3aPerf: Tree3aPerfHandle | null = null;
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    tree3aPerf = createTree3aPerfHandle({
      history,
      sceneManager,
      assets,
      time: renderer.uTime, // T024.5 扩展：确定性风相位取证（seekTo/freeze/unfreeze 结构类型命中）
      view: {
        scene: renderer.scene,
        camera: renderer.camera,
        controls: renderer.controls,
        stats: renderer,
        lod: renderer, // T021.8 扩展 B：distribution() 即时快照数据源（结构类型命中）
      },
    });
    window.__tree3aPerf = tree3aPerf;
  }
  // T018 环境取证探针：window.__envProbe（import.meta.env.DEV 守卫，生产零痕迹；无
  // Renderer 不挂）。018.0 legacy 改前基线与 018.1/018.5 取证共用——装配在 facade
  // 定义后（setPreset 接 facade.setEnvironment 产品路径，见 createEditor 末段）；
  // dispose 只摘自己的 window 槽（只读工具无自建资源）。
  let envProbe: EnvProbeHandle | null = null;
  // T018.4 DEV 调参面：window.__sky（装配见 createEditor 末段 envProbe 同构前例）。
  // 句柄零自建资源（端口实现全在 Renderer 环境链内）；dispose 只摘自己的 window 槽。
  let skyDev: SkyDevHandle | null = null;
  const ports: EditorPorts = {
    viewport: opts.ports?.viewport ?? renderer?.viewport ?? NOOP_PORTS.viewport,
    camera: opts.ports?.camera ?? renderer?.cameraController ?? NOOP_PORTS.camera,
    preview: opts.ports?.preview ?? renderer?.preview ?? NOOP_PORTS.preview,
    measure: opts.ports?.measure ?? renderer?.measureOverlay ?? NOOP_PORTS.measure,
  };

  // ── 测量会话域（T10.1）──
  // MeasureSession 单例（跨工具存活）+ measure:changed → 覆盖层提交层整组刷新订阅
  //（单一事件源：工具提交 / UI 清除全部 / 删除上一条同路；dispose 成对退订）。
  const measureSession = new MeasureSession(eventBus);
  const offMeasureSync = eventBus.on('measure:changed', () =>
    ports.measure.updateMeasurements(measureSession.list()),
  );

  // ── 工具 ──
  const toolContext: ToolContext = {
    sceneManager,
    selection,
    history,
    registries: { assets },
    viewport: ports.viewport,
    camera: ports.camera,
    preview: ports.preview,
    eventBus,
  };
  const tools = new ToolManager(toolContext);
  // SelectTool 注入框拟能力（RuntimeViewport 实现 pickInRect；无头/Fake 无此能力时为 null 退化）
  //   + 双击进入顶点编辑钩子（T6.8：双击 region → 激活 vertex-edit 携带目标；
  //     未注入时不响应）；TransformTool 注入 Gizmo（Renderer 提供 TransformControls 实现；
  //   无头为 null 桩）。
  const selectTool = new SelectTool(
    (renderer?.viewport as RectPickPort | undefined) ?? null,
    (objectId) => tools.activate(VERTEX_EDIT_TOOL_ID, { objectId }),
  );
  const transformTool = new TransformTool(renderer?.gizmo ?? null);
  // VertexEditTool 注入句柄层 Port（Renderer 提供；无头为 null 桩）与共享吸附会话开关
  const vertexEditTool = new VertexEditTool(renderer?.vertexEdit ?? null, vertexSnapSession);
  // 道路分割工具（T7.6 R4）：复用 T6.8 顶点句柄层 Port 显示节点（closed:false 会话）
  const roadSplitTool = new RoadSplitTool(renderer?.vertexEdit ?? null);
  const drawTools = [
    new DrawPolygonTool(drawGrid),
    new DrawRectangleTool(drawGrid),
    new DrawCircleTool(drawGrid),
    new DrawEllipseTool(drawGrid),
    new DrawFreehandTool(drawGrid),
    new DrawLineTool(drawGrid),
    new DrawPointTool(drawGrid),
  ];
  // 四测量工具（T10.1）：单实现类 + kind 参数，共享 MeasureSession 单例与网格吸附配置
  const measureTools = (['distance', 'height', 'area', 'angle'] as const).map(
    (kind) => new MeasureTool(kind, measureSession, ports.measure, drawGrid),
  );
  for (const tool of [selectTool, transformTool, vertexEditTool, roadSplitTool, new PlacementTool(), ...drawTools, ...measureTools]) {
    tools.register(tool);
    toolRegistry.register(tool);
  }
  // 顶点编辑「双击同一对象 / 面板再点」退出回选择（T6.8）：应用层策略接线，
  // 沿三步流 setExitToSelect 先例（工具层不持 ToolManager）。
  vertexEditTool.setExitToSelect(() => tools.activate(selectTool.id));
  // 道路分割完成后回选择（T7.6 R4，同一先例；工具自身随后 selectMany 两段）
  roadSplitTool.setExitToSelect(() => tools.activate(selectTool.id));
  // 三步流「完成即回选择工具」（T6.5）：六形状工具完成后经注入钩子回选择——工具层不持
  // ToolManager（契约 ToolContext 无此依赖），应用层策略在此接线；点工具保持连续放置
  // （DrawPointTool.exitsOnComplete=false），不注入亦不受影响。
  for (const tool of drawTools) {
    if (tool instanceof DrawToolBase) tool.setExitToSelect(() => tools.activate(selectTool.id));
  }

  // ── 浏览器接线：尺寸 / 渲染循环 / 输入 ──
  // StrictMode 双挂载安全（dev 下 createEditor(A) → dispose(A) → createEditor(B) 共用同一 canvas）：
  //  - 初始 resize 同步执行一次，但真正的纠错主力是 Renderer 渲染循环内的逐帧尺寸自检
  //    （布局未稳时 canvas 为默认 300×150，此时呈现的错误比例帧会在布局稳定后的下一帧被纠正；
  //    旧实现仅靠 ResizeObserver，一旦渲染通道异常就永久停在残影帧上）；
  //  - dispose 各步全部幂等，且不触碰共享 WebGL 上下文（Renderer.dispose 见注）。
  let resizeObserver: ResizeObserver | null = null;
  let input: InputController | null = null;
  if (canvas && renderer) {
    const resize = () => renderer.resize(canvas.clientWidth, canvas.clientHeight);
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    }
    resize();
    renderer.renderLoop();
    if (opts.input !== false) {
      input = new InputController({
        viewportElement: canvas,
        tools,
        history,
        sceneManager,
        selection,
        camera: ports.camera,
        actions: actionsCore,
        onContextMenuRequest: opts.onContextMenuRequest,
      });
      input.attach();
    }
  }

  // ── 场景状态（SceneManager 之外的场景级字段）──
  let sceneId = initial.id;
  let sceneName = initial.name;
  let environment: SceneEnvironment = initial.environment;
  for (const layer of initial.layers) sceneManager.addLayer(layer);

  // ── 组合根订阅联动（T4.1 B2）──
  // 对象消失（删除 / 撤销创建 / 裸 removeObject）→ 同步清选中：选中集残留消失 id 会让
  // 属性面板继续展示旧对象数据（T3.4 验收观察项）。逐事件处理，不做聚合；
  // 命令路径的 deselectIfSelected 与本订阅幂等叠加（remove 对已移除 id 无二次事件）。
  const unsubscribeSelectionSync = eventBus.on('object:removed', ({ objectId }) => {
    if (selection.isSelected(objectId)) selection.remove(objectId);
  });

  let disposed = false;

  const facade: EditorHandle = {
    scene: sceneManager,
    selection,
    history,
    tools,
    registries: { assets, tools: toolRegistry, commands, presets },
    camera: ports.camera,
    drawGrid,
    objectSnap,
    snapTiers,
    footprintGhost: renderer?.preview ?? NOOP_FOOTPRINT_GHOST,
    actions: actionsCore,
    measure: measureSession,

    getEnvironment(): SceneEnvironment {
      return deepClone(environment);
    },

    setEnvironment(env: SceneEnvironment): void {
      environment = deepClone(env);
      renderer?.applyEnvironment(environment); // 视觉生效：组合根接线（T2.4）
      eventBus.emit('scene:changed', { source: 'setEnvironment' }); // 不入历史（任务书语义）
    },

    getGrid(): SceneGrid {
      return coerceSceneGrid(environment.grid ?? { spacing: drawGrid.spacing });
    },

    setGrid(grid: SceneGrid): void {
      const next = coerceSceneGrid(grid);
      environment = { ...deepClone(environment), grid: next };
      drawGrid.spacing = next.spacing; // 绘制吸附步长即时同步（共享对象，工具下次落点生效）
      renderer?.applyEnvironment(environment); // 网格视觉重建
      eventBus.emit('scene:changed', { source: 'setGrid' }); // 不入历史（环境类配置）
    },

    groundPoint(x: number, y: number): Vec3 | null {
      return ports.viewport.groundPoint(x, y);
    },

    pickObject(x: number, y: number): ID | null {
      return ports.viewport.pickObject(x, y);
    },

    getViewportStats(): { fps: number; triangles: number; drawCalls: number } {
      return renderer?.getViewportStats() ?? { fps: 0, triangles: 0, drawCalls: 0 };
    },

    getSceneName(): string {
      return sceneName;
    },

    setMinimapVisible(visible: boolean): void {
      renderer?.minimap.setVisible(visible); // 无头形态：renderer 为 null，安全 no-op
    },

    openScene(data: SceneData): void {
      tools.deactivate();
      selection.clear();
      sceneManager.clear(); // scene:changed{clear} → Renderer resyncAll（清空视图）
      // v2 反序列化已 fail-fast 校验对象类型（region/model），无旧要素类型兜底（T6.9：
      // 版本门拒绝 v1 文件 + LEGACY_ELEMENT_TYPES 跳过兜底随之删除——死代码收口）。
      const objects = data.objects.map((o) => deepClone(o));
      const objectsById = new Map(objects.map((o) => [o.id, o] as const));
      for (const layer of data.layers) {
        const cloned: Layer = deepClone(layer);
        // 派生索引以文件顺序为基底，剔除不在场景或已改属的陈旧 id；缺失项由 addObject 补齐。
        // 图层列表原样保留（openScene 不改写 layers）。
        cloned.objectIds = cloned.objectIds.filter((id) => objectsById.get(id)?.layerId === cloned.id);
        sceneManager.addLayer(cloned);
      }
      for (const obj of objects) sceneManager.addObject(obj); // object:created → Renderer attach
      sceneId = data.id;
      sceneName = data.name;
      environment = deepClone(data.environment);
      drawGrid.spacing = coerceSceneGrid(data.environment.grid).spacing; // 打开场景同步吸附步长
      renderer?.applyEnvironment(environment);
      history.clear();
    },

    saveScene(): string {
      // 诊断档（clay/normals/islands）为会话级视口态，不入场景文件（T8.4「明确不做」#4）：
      // 保存时剥离 renderMode 键（置 undefined，JSON.stringify 自然丢弃；重新打开回退
      // shaded）；常规三态（shaded/wireframe/xray）照旧随场景往返。SceneSerializer 保持
      // 「environment 整体透传」语义不动——剥离只在组装出口做。
      const outgoing = deepClone(environment);
      if (isDiagnosticRenderMode(outgoing.renderMode)) outgoing.renderMode = undefined;
      const data: SceneData = {
        version: '2.0',
        id: sceneId,
        name: sceneName,
        environment: outgoing,
        layers: sceneManager.getLayers().map((l) => deepClone(l)),
        objects: sceneManager.getObjects().map((o) => deepClone(o)),
      };
      return new SceneSerializer().serialize(data);
    },

    dispose(): void {
      if (disposed) return;
      disposed = true;
      unsubscribeSelectionSync(); // 订阅成对退订（T4.1 B2）
      offMeasureSync(); // 测量提交层同步订阅成对退订（T10.1）
      clearStyleNotifier(styleNotifier); // 引擎通知通道成对清理（仅清自己的，T6.2）
      // T003.2 DEV 冒烟面成对拆除（仅摘自己的实例——双挂载下后挂载者的钩子不受影响）
      if (scatterSmoke && typeof window !== 'undefined' && window.__scatterSmoke === scatterSmoke) {
        delete window.__scatterSmoke;
      }
      // T008.2 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (tree3a && typeof window !== 'undefined' && window.__tree3a === tree3a) {
        tree3a.dispose();
        delete window.__tree3a;
      }
      // T011.1 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (celtis && typeof window !== 'undefined' && window.__celtis === celtis) {
        celtis.dispose();
        delete window.__celtis;
      }
      // T011.2 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (camphor && typeof window !== 'undefined' && window.__camphor === camphor) {
        camphor.dispose();
        delete window.__camphor;
      }
      // T011.3 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (zelkova && typeof window !== 'undefined' && window.__zelkova === zelkova) {
        zelkova.dispose();
        delete window.__zelkova;
      }
      // T011.4 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (ginkgo && typeof window !== 'undefined' && window.__ginkgo === ginkgo) {
        ginkgo.dispose();
        delete window.__ginkgo;
      }
      // T011.5 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (platanus && typeof window !== 'undefined' && window.__platanus === platanus) {
        platanus.dispose();
        delete window.__platanus;
      }
      // T011.6 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (koelreuteria && typeof window !== 'undefined' && window.__koelreuteria === koelreuteria) {
        koelreuteria.dispose();
        delete window.__koelreuteria;
      }
      // T011.7 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (triadica && typeof window !== 'undefined' && window.__triadica === triadica) {
        triadica.dispose();
        delete window.__triadica;
      }
      // T011.8 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (bischofia && typeof window !== 'undefined' && window.__bischofia === bischofia) {
        bischofia.dispose();
        delete window.__bischofia;
      }
      // T011.9 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (sophora && typeof window !== 'undefined' && window.__sophora === sophora) {
        sophora.dispose();
        delete window.__sophora;
      }
      // T011.10 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (fraxinus && typeof window !== 'undefined' && window.__fraxinus === fraxinus) {
        fraxinus.dispose();
        delete window.__fraxinus;
      }
      // T011.11 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (ligustrum && typeof window !== 'undefined' && window.__ligustrum === ligustrum) {
        ligustrum.dispose();
        delete window.__ligustrum;
      }
      // T011.12 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (salix && typeof window !== 'undefined' && window.__salix === salix) {
        salix.dispose();
        delete window.__salix;
      }
      // T012.1 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (cedrus && typeof window !== 'undefined' && window.__cedrus === cedrus) {
        cedrus.dispose();
        delete window.__cedrus;
      }
      // T012.2 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (metasequoia && typeof window !== 'undefined' && window.__metasequoia === metasequoia) {
        metasequoia.dispose();
        delete window.__metasequoia;
      }
      // T012.3 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (juniperus && typeof window !== 'undefined' && window.__juniperus === juniperus) {
        juniperus.dispose();
        delete window.__juniperus;
      }
      // T012.4 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (bungeana && typeof window !== 'undefined' && window.__bungeana === bungeana) {
        bungeana.dispose();
        delete window.__bungeana;
      }
      // T012.6 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (kaizuka && typeof window !== 'undefined' && window.__kaizuka === kaizuka) {
        kaizuka.dispose();
        delete window.__kaizuka;
      }
      // T013.1 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (yedoensis && typeof window !== 'undefined' && window.__yedoensis === yedoensis) {
        yedoensis.dispose();
        delete window.__yedoensis;
      }
      // T013.2 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (cerasifera && typeof window !== 'undefined' && window.__cerasifera === cerasifera) {
        cerasifera.dispose();
        delete window.__cerasifera;
      }
      // T013.3 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (persica && typeof window !== 'undefined' && window.__persica === persica) {
        persica.dispose();
        delete window.__persica;
      }
      // T013.4 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (mume && typeof window !== 'undefined' && window.__mume === mume) {
        mume.dispose();
        delete window.__mume;
      }
      // T013.5 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (spectabilis && typeof window !== 'undefined' && window.__spectabilis === spectabilis) {
        spectabilis.dispose();
        delete window.__spectabilis;
      }
      // T013.6 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (micromalus && typeof window !== 'undefined' && window.__micromalus === micromalus) {
        micromalus.dispose();
        delete window.__micromalus;
      }
      // T013.7 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (lagerstroemia && typeof window !== 'undefined' && window.__lagerstroemia === lagerstroemia) {
        lagerstroemia.dispose();
        delete window.__lagerstroemia;
      }
      // T013.8 DEV 出图面成对拆除（同上：仅摘自己的树与 window 槽）
      if (osmanthus && typeof window !== 'undefined' && window.__osmanthus === osmanthus) {
        osmanthus.dispose();
        delete window.__osmanthus;
      }
      // T014.1 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (euonymus && typeof window !== 'undefined' && window.__euonymus === euonymus) {
        euonymus.dispose();
        delete window.__euonymus;
      }
      // T014.2 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (pittosporum && typeof window !== 'undefined' && window.__pittosporum === pittosporum) {
        pittosporum.dispose();
        delete window.__pittosporum;
      }
      // T014.3 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (viburnum && typeof window !== 'undefined' && window.__viburnum === viburnum) {
        viburnum.dispose();
        delete window.__viburnum;
      }
      // T014.4 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (nandina && typeof window !== 'undefined' && window.__nandina === nandina) {
        nandina.dispose();
        delete window.__nandina;
      }
      // T014.5 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (hibiscus && typeof window !== 'undefined' && window.__hibiscus === hibiscus) {
        hibiscus.dispose();
        delete window.__hibiscus;
      }
      // T014.6 DEV 出图面成对拆除（同上：仅摘自己的丛与 window 槽）
      if (rosa && typeof window !== 'undefined' && window.__rosa === rosa) {
        rosa.dispose();
        delete window.__rosa;
      }
      // T009.7 性能验收驱动面成对拆除（clear 自己的对象——经命令；仅摘自己的 window 槽）
      if (tree3aPerf && typeof window !== 'undefined' && window.__tree3aPerf === tree3aPerf) {
        tree3aPerf.dispose();
        delete window.__tree3aPerf;
      }
      // T018 环境取证探针成对拆除（只读工具无自建资源；仅摘自己的 window 槽）
      if (envProbe && typeof window !== 'undefined' && window.__envProbe === envProbe) {
        delete window.__envProbe;
      }
      // T018.4 DEV 调参面成对拆除（句柄零自建资源——端口随 Renderer.clearEnvironment
      // 释放；仅摘自己的 window 槽——StrictMode 双挂载下先卸载者不拆后挂载者的钩子）
      if (skyDev && typeof window !== 'undefined' && window.__sky === skyDev) {
        delete window.__sky;
      }
      tools.deactivate();
      input?.dispose();
      resizeObserver?.disconnect();
      renderer?.dispose();
    },
  };

  // T018 环境取证探针装配（句柄声明见 DEV 驱面区；setPreset 接 facade.setEnvironment
  // 同一产品路径——UI 下拉等价，环境状态与 scene:changed 事件全走正道）。
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    envProbe = {
      scene: renderer.scene,
      camera: renderer.camera,
      controls: renderer.controls,
      webgl: renderer.renderer,
      setPreset: (preset, opts) =>
        facade.setEnvironment(opts?.renderMode === undefined ? { preset } : { preset, renderMode: opts.renderMode }),
      info: () => {
        const i = renderer.renderer.info;
        return {
          render: {
            calls: i.render.calls,
            triangles: i.render.triangles,
            points: i.render.points,
            lines: i.render.lines,
            frame: i.render.frame,
          },
          memory: { geometries: i.memory.geometries, textures: i.memory.textures },
          programs: i.programs?.length ?? 0,
        };
      },
    };
    window.__envProbe = envProbe;
  }

  // T018.4 DEV 调参面装配：window.__sky（import.meta.env.DEV 守卫，生产零痕迹；无
  // Renderer 不挂——__envProbe 同构前例）。经 renderer.skyTuning getter 结构代理
  // （实现全在 runtime/environment/skyTuning）；端口访问 live 取——预设切换/事务降级
  // 后 mode 如实报、legacy 写入口显式抛错（工厂内）。
  if (import.meta.env.DEV && renderer && typeof window !== 'undefined') {
    skyDev = createSkyDevHandle(() => renderer.skyTuning);
    window.__sky = skyDev;
  }

  return facade;
}

/** 命令工厂注册（CommandRegistry.create(type, data) 分发）；v1 ChangeStyle/ChangeGeometry 已随旧要素体系退役（T6.7） */
function createCommandRegistry(): CommandRegistry {
  const registry = new CommandRegistry();
  registry.register('CreateObjectCommand', (d: { object: SceneObject }) => new CreateObjectCommand(d.object));
  registry.register('DeleteObjectCommand', (d: { objectId: ID }) => new DeleteObjectCommand(d.objectId));
  registry.register(
    'TransformCommand',
    (d: { objectId: ID; before: SceneObject['transform']; after: SceneObject['transform'] }) =>
      new TransformCommand(d.objectId, d.before, d.after),
  );
  registry.register(
    'ChangePropertyCommand',
    (d: { objectId: ID; patch: Record<string, unknown> }) => new ChangePropertyCommand(d.objectId, d.patch),
  );
  registry.register(
    'ChangeLayerCommand',
    (d: { objectId: ID; layerId: ID | null }) => new ChangeLayerCommand(d.objectId, d.layerId),
  );
  registry.register('BatchCommand', (d: { commands: Command[] }) => new BatchCommand(d.commands));
  registry.register(
    'UpdateObjectCommand',
    (d: { objectId: ID; patch: { name?: string; visible?: boolean; locked?: boolean } }) =>
      new UpdateObjectCommand(d.objectId, d.patch),
  );
  registry.register(
    'UpdateLayerCommand',
    (d: { layerId: ID; patch: { name?: string; visible?: boolean; locked?: boolean; opacity?: number; order?: number } }) =>
      new UpdateLayerCommand(d.layerId, d.patch),
  );
  // 阶段 6 region 三命令工厂（T6.1；过渡期与 v1 并存结束，v1 两条已删）
  registry.register(
    'ChangeShapeCommand',
    (d: { objectId: ID; shape: RegionObject['shape'] }) => new ChangeShapeCommand(d.objectId, d.shape),
  );
  registry.register(
    'ChangeSemanticCommand',
    (d: { objectId: ID; semantic: RegionObject['semantic'] }) => new ChangeSemanticCommand(d.objectId, d.semantic),
  );
  registry.register(
    'ChangePresetCommand',
    (d: { objectId: ID; style: RegionObject['style'] }) => new ChangePresetCommand(d.objectId, d.style),
  );
  // 道路几何两命令（T7.6 R4/R5：shape 级几何命令，单命令单历史）
  registry.register(
    'SplitRoadCommand',
    (d: { objectId: ID; splitIndex: number }) => new SplitRoadCommand(d.objectId, d.splitIndex),
  );
  registry.register(
    'MergeRoadCommand',
    (d: { firstId: ID; secondId: ID }) => new MergeRoadCommand(d.firstId, d.secondId),
  );
  return registry;
}
