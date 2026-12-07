/**
 * officePresets —— 中国大城市写字楼 4 资产（新区原创批）的色卡域单源：
 *
 * 四资产的卡位域与 ASSET_CATALOG 条目 presets 清单逐条一致（跨注册表三处
 * 同源，tests/unit/buildingAssets.test.ts 锁）：几何跨卡恒等（卡值只在材质
 * 侧消费），几何构建器与材质工厂共用本模块 parser 做域校验——未知卡显式
 * throw（materialRegistry.bambooPreset 先例同型；geometryRegistry 的
 * speciesPresetParser 同构，不跨模块复用以保持注册表最小 diff）。
 * undefined 归一 'default'（读侧缺省路径与放置侧 entry.presets[0] 兜底同值）。
 *
 * 本模块零依赖（不 import three）——几何构建器与材质工厂都可直接消费。
 */

/** 玻璃幕墙塔楼卡位域：default 蓝灰玻璃 / smoke 深烟灰 / dusk 黄昏内透。 */
export type OfficeGlassTowerPresetId = 'default' | 'smoke' | 'dusk';

/** 竖纹幕墙塔楼卡位域：default 银灰玻璃+银铝翼板 / champagne 香槟金翼板。 */
export type OfficeRibbedTowerPresetId = 'default' | 'champagne';

/** 横带窗板楼卡位域：default 暖灰铝板+青灰玻璃 / white 浅白铝板。 */
export type OfficeBandBlockPresetId = 'default' | 'white';

/** 裙楼综合体卡位域：default 蓝灰玻璃+米黄石灰裙楼 / grey 冷灰全套。 */
export type OfficePodiumComplexPresetId = 'default' | 'grey';

function officeCardParser<T extends string>(asset: string, allowed: readonly T[]) {
  return (preset: string | undefined): T => {
    const value = preset ?? 'default';
    if ((allowed as readonly string[]).includes(value)) return value as T;
    throw new Error(`Unsupported ${asset} preset: ${preset}`);
  };
}

export const parseOfficeGlassTowerPreset = officeCardParser<OfficeGlassTowerPresetId>(
  'office glass tower', ['default', 'smoke', 'dusk'],
);

export const parseOfficeRibbedTowerPreset = officeCardParser<OfficeRibbedTowerPresetId>(
  'office ribbed tower', ['default', 'champagne'],
);

export const parseOfficeBandBlockPreset = officeCardParser<OfficeBandBlockPresetId>(
  'office band block', ['default', 'white'],
);

export const parseOfficePodiumComplexPreset = officeCardParser<OfficePodiumComplexPresetId>(
  'office podium complex', ['default', 'grey'],
);
