// 地面预设取值单源（零依赖叶子 groundPreset.ts）：本文件是设计源，只取类型。
import type { GroundPreset } from './groundPreset';

export type Vec2 = { x: number; y: number };
export type Vec3Tuple = [number, number, number];
export type RegionCategory = 'grass' | 'flowerbed' | 'water' | 'plaza' | 'parking';
export type PathCategory = 'road' | 'wall' | 'hedge';

export interface Region {
  id: string; kind: 'region'; name: string; outline: Vec2[];
  category: RegionCategory | null; preset: string | null;
  /**
   * 区域参数：density/height 为花坛（阶段 1 既有）；undulation＝草地起伏幅度
   * （m，2–5cm 带，缺省取预设默认）；depth＝水面下沉深度（m，缺省 0.35）；
   * rowSpacing/columnSpacing＝规则花坛（formal-bed）行距/列距（m，Task 5，
   * 缺省各 0.5）；parking 族＝停车场布局参数（Task 11：角度 0/45/60/90 度、
   * 单双排 1/2、主排列方向 0/90 度、边距/车位宽/车位深/通道宽 m，缺省取
   * PARKING_PARAM_DEFAULTS）。可选字段向后兼容（旧项目无这些字段照常打开，
   * 生成器按预设缺省）。
   */
  params: {
    density: number;
    height: number;
    undulation?: number;
    depth?: number;
    rowSpacing?: number;
    columnSpacing?: number;
    parkingAngle?: number;
    parkingRows?: number;
    parkingDirection?: number;
    parkingMargin?: number;
    stallWidth?: number;
    stallDepth?: number;
    aisleWidth?: number;
  };
  seed: number; layerId: string;
  /**
   * 资产层已整体脱离（计划 Task 12，spec §4.7）：该区域当前派生资产实例已全部
   * 转为独立资产（进入 `assets`）——后续预设/参数修改只重算表面构造（土壤/
   * 边缘等），不再生成散布资产；撤销脱离即移除标记恢复派生态。持久字段：
   * 随项目保存/重开，保证重开后不重复生成已脱离的派生资产。
   */
  assetsDetached?: boolean;
}
export interface ParkPath {
  id: string; kind: 'path'; points: Vec2[]; category: PathCategory;
  /**
   * 路径参数：width＝道路宽度 / 围墙厚度 / 绿篱厚度（m，语义随类别——围墙
   * 与 formal-hedge 绿篱沿法向的构造厚度、organic-band 绿篱的双行带宽度）；
   * height＝围墙/绿篱高度（m，Task 7/8，缺省取预设配方；organic-band 为
   * 株高目标）；postSpacing＝铁艺围栏柱距（m，Task 7，缺省取预设配方）；
   * density＝绿篱密度（Task 8：formal-hedge 叶卡面密度倍率／organic-band
   * 线性密度株/m，缺省取预设配方）。可选字段向后兼容（旧项目照常打开，
   * 生成器按预设缺省）。
   */
  preset: string;
  params: { width: number; height?: number; postSpacing?: number; density?: number };
  seed: number; layerId: string;
  /**
   * 资产层已整体脱离（计划 Task 12，spec §4.7，语义同 Region.assetsDetached）：
   * 仅对带散布资产层的路径（organic-band 绿篱）有意义；脱离后该路径不再生成
   * 散布实例，构造表面（若有）仍随设计源重算。
   */
  assetsDetached?: boolean;
}
export interface AssetInstance {
  id: string; kind: 'asset'; assetId: string; name: string; preset: string; seed: number; layerId: string;
  position: Vec3Tuple; rotationY: number; scale: number;
}
export interface CameraPose { position: Vec3Tuple; target: Vec3Tuple }
export interface ReferenceImage {
  dataUrl: string; name: string; aspectRatio: number; position: [number, number];
  rotation: number; scale: number; opacity: number; visible: boolean; locked: boolean;
}
/** 参考底图初始透明度（导入与“复位底图”共用，计划 Task 8）。 */
export const REFERENCE_DEFAULT_OPACITY = 0.55;
/**
 * 参考底图图层 id 单源（Task 13 收敛）：图层声明（createDefaultProject）、
 * 场景树底图节点（sceneTree）与快照图层过滤（snapshotBuilder）一律引用本常量，
 * 禁止各模块私有字面量。
 */
export const REFERENCE_LAYER_ID = 'layer-reference';
export interface ParkProject {
  format: 'park-project'; version: 1; id: string; name: string; units: 'm';
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  grid: { visible: boolean; size: number };
  ground: { preset: GroundPreset; seed: number };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  regions: Region[]; paths: ParkPath[]; assets: AssetInstance[];
  camera: CameraPose; referenceImage: ReferenceImage | null;
}

/** 新项目的默认场地（米）：500×500。视口运行时接管前的初值也从这里取，两处不各写字面量。 */
export const DEFAULT_SITE: Readonly<{ width: number; depth: number }> = { width: 500, depth: 500 };

/**
 * 新项目的默认地面预设：混凝土大板（第 8 包）。视口运行时接管前的初值也从这里取，两处不各写字面量；
 * 取值表与中文名在 groundPreset.ts。
 */
export const DEFAULT_GROUND_PRESET = 'concrete-slab';

/** 视口相机的竖直视场角（度）。 */
export const CAMERA_FOV_DEGREES = 45;
/** 「装得下」判定用的画幅（宽÷高）：固定取横屏 16:9，不随当前窗口比例变。 */
export const CAMERA_FIT_ASPECT = 16 / 9;

/** 场地尺寸非法（非有限或 ≤0）时该向的回退值：宽 120、深 90。 */
const CAMERA_FALLBACK_SITE = { width: 120, depth: 90 };

const dot = (a: Vec3Tuple, b: Vec3Tuple): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3Tuple, b: Vec3Tuple): Vec3Tuple => [
  a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0],
];

/** 机位与默认网格尺寸计算用的场地尺寸：非有限或 ≤0 的那一向按 120／90 回退。 */
function cameraSite(site: { width: number; depth: number }): { width: number; depth: number } {
  return {
    width: Number.isFinite(site.width) && site.width > 0 ? site.width : CAMERA_FALLBACK_SITE.width,
    depth: Number.isFinite(site.depth) && site.depth > 0 ? site.depth : CAMERA_FALLBACK_SITE.depth,
  };
}

/**
 * 场地倍率（纯函数）：k＝场地对角线÷150，宽或深非有限、≤0 时该向按 120／90。120×90 的对角线正是
 * 150，k＝1。默认机位（{@link computeSiteCameraPose}）与块级距离裁剪半径
 * （instancing/instancedPool 的 siteCullDistance）共用这一个倍率：机位随对角线等比后退，相机到
 * 场地各点的距离跟着 k 走，裁剪半径也按同一个 k 放大——机位退多远，就保证能画多远。
 */
export function siteScale(site: { width: number; depth: number }): number {
  const { width, depth } = cameraSite(site);
  return Math.hypot(width, depth) / 150;
}

/**
 * 默认机位按场地尺寸算（纯函数，不依赖渲染器）：新项目的初始相机（createDefaultProject）与
 * 视口运行时的初值共用它——各写一份字面量时，首帧与 store 接管后的机位会不一致。
 *
 * 取值：k＝场地对角线÷150，位置 (80k, 27k, 99k)、目标 (0, 9k, 0)；宽或深非有限、≤0 时该向按
 * 120／90。120×90 时 k＝1：从场地一角望向中心，离地约 27 m、水平距离约 128 m，俯角约 8°——
 * 地平线落在画面上三分之一处，天空、远山、外围的林与草甸、整块场地、近处地面自上而下各占
 * 其位；场地约占画面宽度的三分之二。场地变大时机位随对角线等比后退，取景不变。原先的
 * (32, 28, 32) 俯角 41°，画面里只有场地、没有地平线，读起来像悬在虚空里的一小块地。
 */
export function computeSiteCameraPose(site: { width: number; depth: number }): CameraPose {
  // 倍率取 siteScale（与块级距离裁剪半径同一个单源）。
  const k = siteScale(site);
  return { position: [80 * k, 27 * k, 99 * k], target: [0, 9 * k, 0] };
}

/**
 * 判一个机位是否把整块场地装在画面里（纯函数）：按 CAMERA_FOV_DEGREES、CAMERA_FIT_ASPECT 建相机
 * ——以「位置→目标」为视线、(0,1,0) 为上方向（视线与上方向平行时取 (1,0,0) 当右方向），场地
 * 四角 (±宽/2, 0, ±深/2) 的投影都在 [−1, 1] 内即装得下。改场地尺寸时据此决定机位跟不跟着换。
 */
export function cameraFitsSite(pose: CameraPose, site: { width: number; depth: number }): boolean {
  const { width, depth } = cameraSite(site);
  const [px, py, pz] = pose.position;
  const [tx, ty, tz] = pose.target;
  const sight: Vec3Tuple = [tx - px, ty - py, tz - pz];
  const sightLength = Math.hypot(sight[0], sight[1], sight[2]);
  // 没有视线（位置与目标重合）或机位分量非有限时，谈不上装得下。
  if (!(sightLength > 0) || !Number.isFinite(sightLength)) return false;
  const forward: Vec3Tuple = [sight[0] / sightLength, sight[1] / sightLength, sight[2] / sightLength];
  // 右方向＝视线×(0,1,0)＝(−fz, 0, fx)；视线与上方向平行（叉积为零）时取 (1,0,0)。
  const rightLength = Math.hypot(forward[2], forward[0]);
  const right: Vec3Tuple = rightLength > 0
    ? [-forward[2] / rightLength, 0, forward[0] / rightLength]
    : [1, 0, 0];
  const up = cross(right, forward);
  const tanHalfFov = Math.tan(((CAMERA_FOV_DEGREES / 2) * Math.PI) / 180);
  for (const x of [-width / 2, width / 2]) {
    for (const z of [-depth / 2, depth / 2]) {
      const corner: Vec3Tuple = [x - px, -py, z - pz];
      const viewDepth = dot(corner, forward);
      // 角点落在相机后面（或正在相机上）时投影无意义，按装不下算。
      if (!(viewDepth > 0)) return false;
      if (Math.abs(dot(corner, right) / viewDepth) > tanHalfFov * CAMERA_FIT_ASPECT) return false;
      if (Math.abs(dot(corner, up) / viewDepth) > tanHalfFov) return false;
    }
  }
  return true;
}

/** 参考网格默认尺寸的候选档（米），从小到大。 */
const DEFAULT_GRID_SIZES = [1, 2, 5, 10, 20, 25, 50, 100];

/**
 * 新项目的默认参考网格尺寸（纯函数）：候选档里不超过「场地对角线÷30」的最大一档，即把对角线
 * 分成 30 格时的格宽，只取小、不取大；尺寸非法时按 120／90 算。120×90 得 5（24×18 格，与原先
 * 写死的 5 相同）；500×500 得 20（25×25 格）；500×100 得 10（50×10 格）。它只管新工程的初值：
 * 网格尺寸是用户可调的设置，改场地尺寸时不跟着变。
 */
export function defaultGridSize(site: { width: number; depth: number }): number {
  const { width, depth } = cameraSite(site);
  const limit = Math.hypot(width, depth) / 30;
  return DEFAULT_GRID_SIZES.reduce((size, step) => (step <= limit ? step : size));
}

export function createDefaultProject(id: string = crypto.randomUUID()): ParkProject {
  // 拷一份：工程里的 site 是可变对象，不与 DEFAULT_SITE 共用引用。
  const site = { ...DEFAULT_SITE };
  return {
    format: 'park-project', version: 1, id, name: '未命名园区', units: 'm',
    site,
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    grid: { visible: true, size: defaultGridSize(site) }, ground: { preset: DEFAULT_GROUND_PRESET, seed: 1001 },
    layers: [
      { id: 'layer-ground', name: '地面', visible: true },
      { id: 'layer-regions', name: '区域', visible: true },
      { id: 'layer-paths', name: '道路', visible: true },
      { id: 'layer-assets', name: '资产', visible: true },
      { id: REFERENCE_LAYER_ID, name: '参考底图', visible: false },
    ],
    regions: [], paths: [], assets: [],
    camera: computeSiteCameraPose(site), referenceImage: null,
  };
}
