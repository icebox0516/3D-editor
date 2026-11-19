import type { AssetPresetId, ProceduralAssetId, ProceduralLevel } from './types';
import { morphSeedOf } from './legacy/shapeFamily';

export { morphSeedOf };

/**
 * 资产类别 id：开放字符串，取旧资产 meta 的 category（UI 分组键；旧区值域 =
 * plant / building / facility / nature / character / vehicle / dev，与旧区
 * taxonomy.category 归类契约正交）。开放形态与资产 id 同理——承接后续 91 个
 * 资产迁移时不逐类别扩展联合。
 */
export type AssetCategoryId = string;

export interface AssetCatalogEntry {
  id: ProceduralAssetId;
  label: string;
  /** 类别（资产库 UI 分组键）：值取旧资产 meta 的 category。 */
  category: AssetCategoryId;
  presets: readonly AssetPresetId[];
  level: ProceduralLevel;
}

export const ASSET_CATALOG: readonly AssetCatalogEntry[] = [
  // category 回填自旧区 meta（src/runtime/procedural/assets/asset_*.asset.ts，
  // 香樟/芒草/葱莲/竹族六资产均为 category: 'plant'）。
  { id: 'asset_tree_camphor', label: '香樟', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_herb_miscanthus', label: '芒草', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  { id: 'asset_herb_zephyranthes', label: '葱莲', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  // 竹族六资产（T030.1–T030.6，按族内立项顺序）：label/presets 逐条回填自旧区
  // meta（asset_bamboo_*.asset.ts），零裁剪；本批 catalog 声明面统一 level 'high'。
  { id: 'asset_bamboo_moso', label: '毛竹', category: 'plant', presets: ['default', 'powder'], level: 'high' },
  { id: 'asset_bamboo_nigra', label: '紫竹', category: 'plant', presets: ['default', 'mature'], level: 'high' },
  { id: 'asset_bamboo_multiplex', label: '孝顺竹', category: 'plant', presets: ['default', 'alphonse'], level: 'high' },
  { id: 'asset_bamboo_propinqua', label: '早园竹', category: 'plant', presets: ['default', 'powder'], level: 'high' },
  { id: 'asset_bamboo_ventricosa', label: '佛肚竹', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_bamboo_fortunei', label: '菲白竹', category: 'plant', presets: ['default', 'striped'], level: 'high' },
];

/** 资产库分组（产品规格 §5.5 最小分组）：一组一个类别。 */
export interface AssetCatalogGroup {
  category: AssetCategoryId;
  entries: readonly AssetCatalogEntry[];
}

/**
 * 按类别聚组：组间按类别在目录中的首次出现顺序排列，组内保持目录顺序
 * （与旧区资产浏览器一致，不引入额外排序规则）。
 */
export function groupAssetCatalog(catalog: readonly AssetCatalogEntry[] = ASSET_CATALOG): AssetCatalogGroup[] {
  const byCategory = new Map<AssetCategoryId, AssetCatalogEntry[]>();
  for (const entry of catalog) {
    const bucket = byCategory.get(entry.category);
    if (bucket) bucket.push(entry);
    else byCategory.set(entry.category, [entry]);
  }
  return [...byCategory].map(([category, entries]) => ({ category, entries }));
}
