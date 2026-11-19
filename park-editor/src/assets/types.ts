export type ProceduralLevel = 'high' | 'mid' | 'low';
export type ProceduralAssetId =
  | 'asset_tree_camphor'
  | 'asset_herb_miscanthus'
  | 'asset_herb_zephyranthes';
export type HerbAssetId = Exclude<ProceduralAssetId, 'asset_tree_camphor'>;
export type HerbPresetId = 'default' | 'foliage';

export interface AssetGeometryRequest {
  assetId: ProceduralAssetId;
  preset: string;
  level: ProceduralLevel;
  seed: number;
}