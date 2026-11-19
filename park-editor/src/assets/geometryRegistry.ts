import type { BufferGeometry } from 'three';
import type { GeneratedArtifact } from '../domain/generation';
import { mulberry32 } from './legacy/core/random';
import { morphSeedOf } from './legacy/shapeFamily';
import { buildCamphorGeometry } from './legacy/tree/camphor/camphorGeometry';
import { CAMPHOR_SHAPE_PROFILES } from './legacy/tree/camphor/camphorShapeProfile';
import { buildMiscanthusGeometry } from './legacy/tree/miscanthus/miscanthusGeometry';
import { MISCANTHUS_SHAPE_PROFILES } from './legacy/tree/miscanthus/miscanthusShapeProfile';
import { buildZephyranthesGeometry } from './legacy/tree/zephyranthes/zephyranthesGeometry';
import { ZEPHYRANTHES_SHAPE_PROFILES } from './legacy/tree/zephyranthes/zephyranthesShapeProfile';
import type { BroadleafShapeProfile } from './legacy/tree/broadleaf/broadleafShapeProfile';
import type { HerbShapeProfile } from './legacy/tree/herb/herbShapeProfile';
import { bufferGeometryToData } from './geometryData';
import type { AssetGeometryRequest, ProceduralLevel } from './types';

/**
 * 物种窄化的几何定义：每个资产自带自己的 profile 数组与工厂闭包，注册表边界
 * 之外不存在「联合类型工厂」直调路径（Task 7 纪律：definition 用统一 wrapper
 * 调 `buildCamphorGeometry(rng, profile, level)` 等，随机消费顺序与旧区一致）。
 */
interface SpeciesGeometryDefinition<Profile> {
  profiles: readonly Profile[];
  build(
    rng: () => number,
    profile: Profile,
    level: ProceduralLevel,
    preset: string,
  ): { geometry: BufferGeometry };
}

/** 类型擦除后的注册表条目：build 闭包内部保持各物种自己的 profile 窄化。 */
interface GeometryDefinition {
  profiles: readonly object[];
  build(
    rng: () => number,
    profile: object,
    level: ProceduralLevel,
    preset: string,
  ): { geometry: BufferGeometry };
}

function defineGeometry<Profile extends object>(
  definition: SpeciesGeometryDefinition<Profile>,
): GeometryDefinition {
  return {
    profiles: definition.profiles,
    build: (rng, profile, level, preset) =>
      definition.build(rng, profile as Profile, level, preset),
  };
}

function parseHerbPreset(preset: string): 'default' | 'foliage' {
  if (preset === 'default' || preset === 'foliage') return preset;
  throw new Error(`Unsupported herb preset: ${preset}`);
}

function parseCamphorPreset(preset: string): 'default' {
  if (preset === 'default') return 'default';
  throw new Error(`Unsupported camphor preset: ${preset}`);
}

function profileForSeed<Profile>(
  assetId: AssetGeometryRequest['assetId'],
  profiles: readonly Profile[],
  seed: number,
): Profile {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(assetId, slot)) return profiles[slot]!;
  }
  return profiles[0]!;
}

function buildWithDefinition(
  request: AssetGeometryRequest,
  definition: GeometryDefinition,
): GeneratedArtifact {
  const profile = profileForSeed(request.assetId, definition.profiles, request.seed);
  const built = definition.build(mulberry32(request.seed), profile, request.level, request.preset);
  built.geometry.computeBoundingBox();
  return {
    id: `plant:${request.assetId}:${request.preset}:${request.level}:${request.seed}`,
    role: 'plant',
    assetId: request.assetId,
    preset: request.preset,
    level: request.level,
    geometry: bufferGeometryToData(built.geometry),
  };
}

/**
 * 几何定义注册表。资产 id 为开放字符串（承接后续 91 个资产），封闭联合时代的
 * 编译期穷尽检查由两侧守卫接替：本表与 ASSET_CATALOG 的覆盖一致性归
 * tests/unit/assetCatalog.test.ts；运行期未知 id 由 buildAssetGeometry 显式报错。
 */
const geometryDefinitions: Record<AssetGeometryRequest['assetId'], GeometryDefinition> = {
  asset_tree_camphor: defineGeometry<BroadleafShapeProfile>({
    profiles: CAMPHOR_SHAPE_PROFILES,
    // 阶段 1 香樟固定 default/high；preset 先校验再进入几何工厂。
    build: (rng, profile, level, preset) => {
      parseCamphorPreset(preset);
      return { geometry: buildCamphorGeometry(rng, profile, level).geometry };
    },
  }),
  asset_herb_miscanthus: defineGeometry<HerbShapeProfile>({
    profiles: MISCANTHUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildMiscanthusGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_zephyranthes: defineGeometry<HerbShapeProfile>({
    profiles: ZEPHYRANTHES_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildZephyranthesGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
};

/** catalog 一致性校验入口（开放 id 形态）：几何定义注册表是否覆盖该资产 id。 */
export function hasGeometryDefinition(assetId: string): boolean {
  return Object.hasOwn(geometryDefinitions, assetId);
}

export function buildAssetGeometry(request: AssetGeometryRequest): GeneratedArtifact {
  const definition = geometryDefinitions[request.assetId];
  if (!definition) throw new Error(`Unsupported asset id: ${request.assetId}`);
  return buildWithDefinition(request, definition);
}
