import type { GeneratedArtifact } from '../domain/generation';
import type { Region, RegionCategory } from '../domain/project';
import { generateFlowerbed } from './flowerbed';
import { buildGrassRegion } from './grassRegion';
import { buildParkingRegion } from './parkingLayout';
import { buildPlazaRegion } from './plazaRegion';
import { buildWaterRegion } from './waterRegion';

/**
 * 类别生成注册表（Task 4，2026-11-20 裁定「类别注册≠生成能力」）：
 *
 * - `registerRegionBuilder(category, builder)` 是唯一的类别→builder 绑定点；
 * - UI 可生成类别列表＝已注册 builder 派生（`generatableRegionCategories`），
 *   渐进点亮——五类已全量点亮（Task 4 花坛/草地/水面、Task 5 广场、
 *   Task 11 停车场）；未注册类别在 UI 不可见、不可触发无效生成；
 * - `REGION_PRESET_CATALOG` 目录数据保持全量五类不动（类别/预设有数据、
 *   只是尚未点亮）；
 * - 注册表内部保留中性轮廓守卫：`isRegionBuildable` 供 generationController
 *   判定「类别与预设齐全才提交 Worker」，未注册类别停在无生成的中性轮廓。
 */

/** 区域 builder：Worker 端纯函数（几何＋材质描述＋可选实例表）。 */
export type RegionBuilder = (region: Region, preset: string) => GeneratedArtifact[];

const builders = new Map<RegionCategory, RegionBuilder>();

/** 注册类别 builder：同类别重复注册以最后注册为准（测试/任务点亮的装配点）。 */
export function registerRegionBuilder(category: RegionCategory, builder: RegionBuilder): void {
  builders.set(category, builder);
}

/** 类别是否已具备生成能力（未注册或 preset 缺失＝中性轮廓，不生成）。 */
export function isRegionBuildable(category: RegionCategory | null): boolean {
  return category !== null && builders.has(category);
}

/** UI 可生成类别列表：由已注册 builder 派生（目录顺序由消费方按目录排序）。 */
export function generatableRegionCategories(): RegionCategory[] {
  return [...builders.keys()];
}

/**
 * Worker 侧注册表派发：类别与预设齐全才构建，否则显式报错（主线程守卫
 * 已拦截未注册类别，这里的报错覆盖直连调用与预设缺失的漏网路径）。
 */
export function buildRegionArtifacts(region: Region): GeneratedArtifact[] {
  const builder = region.category !== null ? builders.get(region.category) : undefined;
  if (!builder) {
    throw new Error(`区域类别尚未注册生成器（中性轮廓，不生成）：${String(region.category)}`);
  }
  if (region.preset === null) {
    throw new Error(`区域类别 ${String(region.category)} 缺少预设，不生成`);
  }
  return builder(region, region.preset);
}

// ── 渐进点亮（Task 4：花坛/草地/水面；Task 5：广场；Task 11：停车场）──
// 花坛生成器签名不感知 preset（natural-mixed/formal-bed 由生成器内部按
// region.preset 分派），经薄适配注册为统一 (region, preset) 形状。
registerRegionBuilder('flowerbed', (region) => generateFlowerbed(region));
registerRegionBuilder('grass', buildGrassRegion);
registerRegionBuilder('water', buildWaterRegion);
registerRegionBuilder('plaza', buildPlazaRegion);
registerRegionBuilder('parking', buildParkingRegion);
