import type { AssetInstance, ParkPath, Region } from './project';

export type OwnerRef = { kind: 'region' | 'path-network' | 'asset'; id: string };
export type TypedArrayData = Float32Array | Uint16Array | Uint32Array;
export interface GeometryData {
  attributes: Record<string, { array: TypedArrayData; itemSize: number }>;
  index?: Uint32Array;
  groups: Array<{ start: number; count: number; materialIndex: number }>;
  bounds: { min: [number, number, number]; max: [number, number, number] };
}
export interface GeneratedArtifact {
  id: string;
  role: 'soil' | 'border' | 'paving' | 'curb' | 'plant';
  geometry: GeometryData;
  assetId?: 'asset_tree_camphor' | 'asset_herb_miscanthus' | 'asset_herb_zephyranthes';
  preset?: string;
  level?: 'high' | 'mid' | 'low';
  instances?: Float32Array;
}
interface RequestBase {
  taskId: string;
  owner: OwnerRef;
  sourceRevision: number;
}
export type GenerateRequest = RequestBase & (
  | { operation: 'flowerbed'; region: Region }
  | { operation: 'road-network'; paths: ParkPath[] }
  | { operation: 'asset'; asset: AssetInstance }
);
export interface GenerateSuccess extends RequestBase {
  type: 'result';
  artifacts: GeneratedArtifact[];
  elapsedMs: number;
}
export interface GenerateFailure extends RequestBase {
  type: 'error';
  message: string;
}
