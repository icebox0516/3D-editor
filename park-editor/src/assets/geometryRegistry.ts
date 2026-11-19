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
import type { BambooShapeProfile } from './legacy/tree/bamboo/bambooShapeProfile';
import { buildMosoGeometry } from './legacy/tree/moso/mosoGeometry';
import { MOSO_SHAPE_PROFILES } from './legacy/tree/moso/mosoShapeProfile';
import type { MosoCardPresetId } from './legacy/tree/moso/mosoShapeProfile';
import { buildNigraGeometry } from './legacy/tree/nigra/nigraGeometry';
import { NIGRA_SHAPE_PROFILES } from './legacy/tree/nigra/nigraShapeProfile';
import type { NigraCardPresetId } from './legacy/tree/nigra/nigraShapeProfile';
import { buildMultiplexGeometry } from './legacy/tree/multiplex/multiplexGeometry';
import { MULTIPLEX_SHAPE_PROFILES } from './legacy/tree/multiplex/multiplexShapeProfile';
import type { MultiplexCardPresetId } from './legacy/tree/multiplex/multiplexShapeProfile';
import { buildPropinquaGeometry } from './legacy/tree/propinqua/propinquaGeometry';
import { PROPINQUA_SHAPE_PROFILES } from './legacy/tree/propinqua/propinquaShapeProfile';
import type { PropinquaCardPresetId } from './legacy/tree/propinqua/propinquaShapeProfile';
import { buildVentricosaGeometry } from './legacy/tree/ventricosa/ventricosaGeometry';
import { VENTRICOSA_SHAPE_PROFILES } from './legacy/tree/ventricosa/ventricosaShapeProfile';
import type { VentricosaCardPresetId } from './legacy/tree/ventricosa/ventricosaShapeProfile';
import { buildFortuneiGeometry } from './legacy/tree/fortunei/fortuneiGeometry';
import { FORTUNEI_SHAPE_PROFILES } from './legacy/tree/fortunei/fortuneiShapeProfile';
import type { FortuneiCardPresetId } from './legacy/tree/fortunei/fortuneiShapeProfile';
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

/**
 * 竹族 preset 校验器工厂（卡位域逐物种：moso/propinqua default+powder、nigra
 * default+mature、multiplex default+alphonse、ventricosa 仅 default、fortunei
 * default+striped——与旧区 meta.presets 逐条一致）。竹族几何函数零 preset 参
 * （旧区 F5：双卡 geometry 逐位恒等），preset 在几何侧只做校验、真正消费在
 * 材质工厂（materialRegistry 同域校验后透传）。
 */
function bambooPresetParser<T extends string>(species: string, allowed: readonly T[]) {
  return (preset: string): T => {
    if ((allowed as readonly string[]).includes(preset)) return preset as T;
    throw new Error(`Unsupported ${species} preset: ${preset}`);
  };
}

const parseMosoPreset = bambooPresetParser<MosoCardPresetId>('moso', ['default', 'powder']);
const parseNigraPreset = bambooPresetParser<NigraCardPresetId>('nigra', ['default', 'mature']);
const parseMultiplexPreset = bambooPresetParser<MultiplexCardPresetId>('multiplex', ['default', 'alphonse']);
const parsePropinquaPreset = bambooPresetParser<PropinquaCardPresetId>('propinqua', ['default', 'powder']);
const parseVentricosaPreset = bambooPresetParser<VentricosaCardPresetId>('ventricosa', ['default']);
const parseFortuneiPreset = bambooPresetParser<FortuneiCardPresetId>('fortunei', ['default', 'striped']);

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
  // ── 竹族六资产（T030.1–T030.6）：buildX(rng, profile, level) 零 preset 参
  // （旧区 F5 双卡几何恒等），preset 先按物种卡位域校验再进入几何工厂；
  // level 三构建档全透传（catalog 声明面 high，工厂能力 = 旧区 levels 全量）。
  asset_bamboo_moso: defineGeometry<BambooShapeProfile>({
    profiles: MOSO_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseMosoPreset(preset);
      return { geometry: buildMosoGeometry(rng, profile, level).geometry };
    },
  }),
  asset_bamboo_nigra: defineGeometry<BambooShapeProfile>({
    profiles: NIGRA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseNigraPreset(preset);
      return { geometry: buildNigraGeometry(rng, profile, level).geometry };
    },
  }),
  asset_bamboo_multiplex: defineGeometry<BambooShapeProfile>({
    profiles: MULTIPLEX_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseMultiplexPreset(preset);
      return { geometry: buildMultiplexGeometry(rng, profile, level).geometry };
    },
  }),
  asset_bamboo_propinqua: defineGeometry<BambooShapeProfile>({
    profiles: PROPINQUA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parsePropinquaPreset(preset);
      return { geometry: buildPropinquaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_bamboo_ventricosa: defineGeometry<BambooShapeProfile>({
    profiles: VENTRICOSA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseVentricosaPreset(preset);
      return { geometry: buildVentricosaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_bamboo_fortunei: defineGeometry<BambooShapeProfile>({
    profiles: FORTUNEI_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseFortuneiPreset(preset);
      return { geometry: buildFortuneiGeometry(rng, profile, level).geometry };
    },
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
