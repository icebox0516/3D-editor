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
  ground: { preset: 'maintained-lawn'; seed: number };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  regions: Region[]; paths: ParkPath[]; assets: AssetInstance[];
  camera: CameraPose; referenceImage: ReferenceImage | null;
}

export function createDefaultProject(id: string = crypto.randomUUID()): ParkProject {
  return {
    format: 'park-project', version: 1, id, name: '未命名园区', units: 'm',
    site: { width: 120, depth: 90 },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    grid: { visible: true, size: 5 }, ground: { preset: 'maintained-lawn', seed: 1001 },
    layers: [
      { id: 'layer-ground', name: '地面', visible: true },
      { id: 'layer-regions', name: '区域', visible: true },
      { id: 'layer-paths', name: '道路', visible: true },
      { id: 'layer-assets', name: '资产', visible: true },
      { id: REFERENCE_LAYER_ID, name: '参考底图', visible: false },
    ],
    regions: [], paths: [], assets: [],
    camera: { position: [32, 28, 32], target: [0, 0, 0] }, referenceImage: null,
  };
}
