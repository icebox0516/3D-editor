import type { HerbPresetId, ProceduralAssetId, ProceduralLevel } from './types';
import { morphSeedOf } from './legacy/shapeFamily';

export { morphSeedOf };

export interface AssetCatalogEntry {
  id: ProceduralAssetId;
  label: string;
  presets: readonly HerbPresetId[];
  level: ProceduralLevel;
}

export const ASSET_CATALOG: readonly AssetCatalogEntry[] = [
  { id: 'asset_tree_camphor', label: '香樟', presets: ['default'], level: 'high' },
  { id: 'asset_herb_miscanthus', label: '芒草', presets: ['default', 'foliage'], level: 'mid' },
  { id: 'asset_herb_zephyranthes', label: '葱莲', presets: ['default', 'foliage'], level: 'mid' },
];
