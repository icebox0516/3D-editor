export type ProceduralLevel = 'high' | 'mid' | 'low';

/**
 * 程序化资产 id：开放字符串（承接后续 91 个资产迁移，不逐资产扩展封闭联合）。
 * id 域的单一真相源是 ASSET_CATALOG（catalog.ts）与几何定义注册表
 * （geometryRegistry.ts）；两者的一致性由运行时守卫（buildAssetGeometry /
 * createArtifactMaterials 对未知 id 显式报错）与 catalog 一致性测试
 * （tests/unit/assetCatalog.test.ts）共同保证，不依赖编译期穷尽检查。
 */
export type ProceduralAssetId = string;

/** 花坛散布可消费的草本资产 id（开放字符串；实际成员由花坛 SPECIES 固定清单约束）。 */
export type HerbAssetId = ProceduralAssetId;

/**
 * 资产预设 id：开放字符串。'default' / 'foliage' 为阶段 1 已消费字面量；
 * 每个资产实际支持的预设域由几何/材质工厂（parseHerbPreset 等）与
 * ASSET_CATALOG 条目的 presets 清单共同约束。
 */
export type AssetPresetId = string;

export interface AssetGeometryRequest {
  assetId: ProceduralAssetId;
  preset: string;
  level: ProceduralLevel;
  seed: number;
}
