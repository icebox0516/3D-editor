/**
 * 道路四预设配方（计划 Task 6）。
 *
 * 预设＝该类别下的完整配方（产品规格 §4.4）：步行/车行两等级 × 透水砖/混凝土/
 * 沥青材质，各含默认宽度、路面材质表面 id、路缘与人行道配方：
 *
 * | id                  | 等级      | 默认宽 | 路缘宽 | 人行道           |
 * |---------------------|-----------|--------|--------|------------------|
 * | permeable-paver     | 步行·默认 | 2 m    | 0.08   | —（本体即步行面） |
 * | concrete-pedestrian | 步行      | 2 m    | 0.08   | —                |
 * | asphalt-vehicle     | 车行      | 6 m    | 0.15   | 双侧 1.5 m       |
 * | concrete-vehicle    | 车行      | 6 m    | 0.15   | 双侧 1.5 m       |
 *
 * 路面材质经 artifact 的 `role:'paving' + preset=surfacePreset` 路由到
 * materialRegistry 的 `ROAD_PAVING_PARAMS`（材质视觉配方单源在材质注册表，
 * 与广场四预设同构；本文件只持生成侧配方，两表 id 由测试交叉锁定）。
 *
 * 路口铺装归属规则（计划 Task 6 记档）：**车行＞步行，同级取先建道路**
 * （`paths` 数组序＝创建序）。不同预设路面相交时，重叠区铺装归优先级最高的
 * 道路——`roadPrecedenceOf` 给出全序（等级先行、创建序次之），roadNetwork
 * 按该序做「高优先级先占、低优先级扣除」的分层并集（无叠面无漏面）。
 */

/** 道路等级：车行在路口归属中高于步行。 */
export type RoadTier = 'pedestrian' | 'vehicle';

export type RoadPresetId =
  | 'permeable-paver'
  | 'concrete-pedestrian'
  | 'asphalt-vehicle'
  | 'concrete-vehicle';

/** 路缘配方：沿并集路缘带的石宽（m）。 */
export interface RoadCurbRecipe {
  width: number;
}

/** 人行道配方：双侧等宽步行面（m）＋材质表面 id；步行预设不设（本体即步行面）。 */
export interface RoadSidewalkRecipe {
  width: number;
  surfacePreset: string;
}

export interface RoadPresetRecipe {
  id: RoadPresetId;
  /** UI 展示名（ContextPanel 下拉）。 */
  label: string;
  tier: RoadTier;
  /** 默认宽度（m）：绘制与预设切换均取该值。 */
  defaultWidth: number;
  /** 路面材质表面 id（materialRegistry ROAD_PAVING_PARAMS 的键）。 */
  surfacePreset: string;
  curb: RoadCurbRecipe;
  sidewalk: RoadSidewalkRecipe | null;
}

/** 车行道路两侧人行道的材质表面 id（materialRegistry ROAD_PAVING_PARAMS 键）。 */
export const ROAD_SIDEWALK_SURFACE = 'road-sidewalk';

/** 道路预设目录（绘制/属性面下拉顺序；首项为默认预设）。 */
export const ROAD_PRESET_CATALOG: readonly RoadPresetRecipe[] = [
  {
    id: 'permeable-paver', label: '透水砖步行', tier: 'pedestrian', defaultWidth: 2,
    surfacePreset: 'permeable-paver', curb: { width: 0.08 }, sidewalk: null,
  },
  {
    id: 'concrete-pedestrian', label: '混凝土步行', tier: 'pedestrian', defaultWidth: 2,
    surfacePreset: 'concrete-pedestrian', curb: { width: 0.08 }, sidewalk: null,
  },
  {
    id: 'asphalt-vehicle', label: '沥青车行', tier: 'vehicle', defaultWidth: 6,
    surfacePreset: 'asphalt-vehicle', curb: { width: 0.15 },
    sidewalk: { width: 1.5, surfacePreset: ROAD_SIDEWALK_SURFACE },
  },
  {
    id: 'concrete-vehicle', label: '混凝土车行', tier: 'vehicle', defaultWidth: 6,
    surfacePreset: 'concrete-vehicle', curb: { width: 0.15 },
    sidewalk: { width: 1.5, surfacePreset: ROAD_SIDEWALK_SURFACE },
  },
];

/** 按目录派生的 id→配方表。 */
export const ROAD_PRESETS: Record<RoadPresetId, RoadPresetRecipe> = Object.fromEntries(
  ROAD_PRESET_CATALOG.map((preset) => [preset.id, preset]),
) as Record<RoadPresetId, RoadPresetRecipe>;

/** 默认预设（绘制入口缺省；阶段 1 既有路径即该预设）。 */
export const DEFAULT_ROAD_PRESET: RoadPresetId = 'permeable-paver';

export function isRoadPreset(value: string): value is RoadPresetId {
  return value in ROAD_PRESETS;
}

/** 解析预设配方；未知预设显式报错（Worker 失败保留旧画面）。 */
export function roadPresetOf(preset: string): RoadPresetRecipe {
  const recipe = ROAD_PRESETS[preset as RoadPresetId];
  if (!recipe) throw new Error(`未知道路预设：${preset}`);
  return recipe;
}

/** 等级序（路口归属：车行 0 ＞ 步行 1）。 */
export function roadTierRank(tier: RoadTier): number {
  return tier === 'vehicle' ? 0 : 1;
}

/**
 * 路口归属全序键：等级先行（车行＞步行）、创建序次之（同级取先建道路）。
 * 数值越小优先级越高；roadNetwork 按 `paths` 数组序＝创建序消费。
 */
export function roadPrecedenceOf(tier: RoadTier, creationIndex: number): number {
  return roadTierRank(tier) * 1e6 + creationIndex;
}
