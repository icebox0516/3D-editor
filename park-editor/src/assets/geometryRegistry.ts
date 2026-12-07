import type { BufferGeometry } from 'three';
import type { GeneratedArtifact, GeometryData, SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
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
import { buildTree3aGeometry } from './legacy/tree/tree3a/tree3aGeometry';
import { TREE3A_SHAPE_PROFILES } from './legacy/tree/tree3a/tree3aShapeProfile';
import { buildBischofiaGeometry } from './legacy/tree/bischofia/bischofiaGeometry';
import { BISCHOFIA_SHAPE_PROFILES } from './legacy/tree/bischofia/bischofiaShapeProfile';
import { buildBungeanaGeometry } from './legacy/tree/bungeana/bungeanaGeometry';
import { BUNGEANA_SHAPE_PROFILES } from './legacy/tree/bungeana/bungeanaShapeProfile';
import { buildCedrusGeometry } from './legacy/tree/cedrus/cedrusGeometry';
import { CEDRUS_SHAPE_PROFILES } from './legacy/tree/cedrus/cedrusShapeProfile';
import { buildCeltisGeometry } from './legacy/tree/celtis/celtisGeometry';
import { CELTIS_SHAPE_PROFILES } from './legacy/tree/celtis/celtisShapeProfile';
import { buildCerasiferaGeometry } from './legacy/tree/cerasifera/cerasiferaGeometry';
import { CERASIFERA_SHAPE_PROFILES } from './legacy/tree/cerasifera/cerasiferaShapeProfile';
import type { CerasiferaPresetId } from './legacy/tree/cerasifera/cerasiferaShapeProfile';
import { buildFraxinusGeometry } from './legacy/tree/fraxinus/fraxinusGeometry';
import { FRAXINUS_SHAPE_PROFILES } from './legacy/tree/fraxinus/fraxinusShapeProfile';
import { buildGinkgoGeometry } from './legacy/tree/ginkgo/ginkgoGeometry';
import { GINKGO_SHAPE_PROFILES } from './legacy/tree/ginkgo/ginkgoShapeProfile';
import { buildJuniperusGeometry } from './legacy/tree/juniperus/juniperusGeometry';
import { JUNIPERUS_SHAPE_PROFILES } from './legacy/tree/juniperus/juniperusShapeProfile';
import { buildKaizukaGeometry } from './legacy/tree/kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES } from './legacy/tree/kaizuka/kaizukaShapeProfile';
import { buildKoelreuteriaGeometry } from './legacy/tree/koelreuteria/koelreuteriaGeometry';
import { KOELREUTERIA_SHAPE_PROFILES } from './legacy/tree/koelreuteria/koelreuteriaShapeProfile';
import { buildLagerstroemiaGeometry } from './legacy/tree/lagerstroemia/lagerstroemiaGeometry';
import { LAGERSTROEMIA_SHAPE_PROFILES } from './legacy/tree/lagerstroemia/lagerstroemiaShapeProfile';
import type { LagerstroemiaShapeProfile, LagerstroemiaPresetId } from './legacy/tree/lagerstroemia/lagerstroemiaShapeProfile';
import { buildLigustrumGeometry } from './legacy/tree/ligustrum/ligustrumGeometry';
import { LIGUSTRUM_SHAPE_PROFILES } from './legacy/tree/ligustrum/ligustrumShapeProfile';
import { buildMetasequoiaGeometry } from './legacy/tree/metasequoia/metasequoiaGeometry';
import { METASEQUOIA_SHAPE_PROFILES } from './legacy/tree/metasequoia/metasequoiaShapeProfile';
import { buildMicromalusGeometry } from './legacy/tree/micromalus/micromalusGeometry';
import { MICROMALUS_SHAPE_PROFILES } from './legacy/tree/micromalus/micromalusShapeProfile';
import type { MicromalusShapeProfile, MicromalusPresetId } from './legacy/tree/micromalus/micromalusShapeProfile';
import { buildMumeGeometry } from './legacy/tree/mume/mumeGeometry';
import { MUME_SHAPE_PROFILES } from './legacy/tree/mume/mumeShapeProfile';
import type { MumeShapeProfile, MumePresetId } from './legacy/tree/mume/mumeShapeProfile';
import { buildOsmanthusGeometry } from './legacy/tree/osmanthus/osmanthusGeometry';
import { OSMANTHUS_SHAPE_PROFILES } from './legacy/tree/osmanthus/osmanthusShapeProfile';
import type { OsmanthusShapeProfile, OsmanthusPresetId } from './legacy/tree/osmanthus/osmanthusShapeProfile';
import { buildPersicaGeometry } from './legacy/tree/persica/persicaGeometry';
import { PERSICA_SHAPE_PROFILES } from './legacy/tree/persica/persicaShapeProfile';
import type { PersicaPresetId } from './legacy/tree/persica/persicaShapeProfile';
import { buildPlatanusGeometry } from './legacy/tree/platanus/platanusGeometry';
import { PLATANUS_SHAPE_PROFILES } from './legacy/tree/platanus/platanusShapeProfile';
import { buildSalixGeometry } from './legacy/tree/salix/salixGeometry';
import { SALIX_SHAPE_PROFILES } from './legacy/tree/salix/salixShapeProfile';
import { buildSophoraGeometry } from './legacy/tree/sophora/sophoraGeometry';
import { SOPHORA_SHAPE_PROFILES } from './legacy/tree/sophora/sophoraShapeProfile';
import { buildSpectabilisGeometry } from './legacy/tree/spectabilis/spectabilisGeometry';
import { SPECTABILIS_SHAPE_PROFILES } from './legacy/tree/spectabilis/spectabilisShapeProfile';
import type { SpectabilisShapeProfile, SpectabilisPresetId } from './legacy/tree/spectabilis/spectabilisShapeProfile';
import { build as buildTreeStump } from './legacy/tree/stump/asset_tree_stump.asset';
import { buildTriadicaGeometry } from './legacy/tree/triadica/triadicaGeometry';
import { TRIADICA_SHAPE_PROFILES } from './legacy/tree/triadica/triadicaShapeProfile';
import { buildYedoensisGeometry } from './legacy/tree/yedoensis/yedoensisGeometry';
import { YEDOENSIS_SHAPE_PROFILES } from './legacy/tree/yedoensis/yedoensisShapeProfile';
import type { YedoensisPresetId } from './legacy/tree/yedoensis/yedoensisShapeProfile';
import { buildZelkovaGeometry } from './legacy/tree/zelkova/zelkovaGeometry';
import { ZELKOVA_SHAPE_PROFILES } from './legacy/tree/zelkova/zelkovaShapeProfile';
import type { ConiferShapeProfile } from './legacy/tree/conifer/coniferShapeProfile';
// ── 灌木 12 资产（薄适配第三批）：几何工厂签名 buildX(rng, profile, level, preset)
// 四参全消费（花/果/修剪卡是几何结构差异——卡内容分源），preset 校验后透传工厂；
// level 三构建档全透传（catalog 声明面 high，工厂能力 = 旧区 levels 全量）。
import type { ShrubShapeProfile } from './legacy/tree/shrub/shrubShapeProfile';
import { buildCamelliaGeometry } from './legacy/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from './legacy/tree/camellia/camelliaShapeProfile';
import type { CamelliaCardPresetId } from './legacy/tree/camellia/camelliaShapeProfile';
import { buildCercisGeometry } from './legacy/tree/cercis/cercisGeometry';
import { CERCIS_SHAPE_PROFILES } from './legacy/tree/cercis/cercisShapeProfile';
import type { CercisCardPresetId } from './legacy/tree/cercis/cercisShapeProfile';
import { buildEuonymusGeometry } from './legacy/tree/euonymus/euonymusGeometry';
import { EUONYMUS_SHAPE_PROFILES } from './legacy/tree/euonymus/euonymusShapeProfile';
import type { EuonymusEnvelopePresetId } from './legacy/tree/euonymus/euonymusShapeProfile';
import { buildGardeniaGeometry } from './legacy/tree/gardenia/gardeniaGeometry';
import { GARDENIA_SHAPE_PROFILES } from './legacy/tree/gardenia/gardeniaShapeProfile';
import type { GardeniaCardPresetId } from './legacy/tree/gardenia/gardeniaShapeProfile';
import { buildHibiscusGeometry } from './legacy/tree/hibiscus/hibiscusGeometry';
import { HIBISCUS_SHAPE_PROFILES } from './legacy/tree/hibiscus/hibiscusShapeProfile';
import type { HibiscusCardPresetId } from './legacy/tree/hibiscus/hibiscusShapeProfile';
import { buildNandinaGeometry } from './legacy/tree/nandina/nandinaGeometry';
import { NANDINA_SHAPE_PROFILES } from './legacy/tree/nandina/nandinaShapeProfile';
import type { NandinaCardPresetId } from './legacy/tree/nandina/nandinaShapeProfile';
import { buildNeriumGeometry } from './legacy/tree/nerium/neriumGeometry';
import { NERIUM_SHAPE_PROFILES } from './legacy/tree/nerium/neriumShapeProfile';
import type { NeriumCardPresetId } from './legacy/tree/nerium/neriumShapeProfile';
import { buildPittosporumGeometry } from './legacy/tree/pittosporum/pittosporumGeometry';
import { PITTOPORUM_SHAPE_PROFILES } from './legacy/tree/pittosporum/pittosporumShapeProfile';
import type { PittosporumCardPresetId } from './legacy/tree/pittosporum/pittosporumShapeProfile';
import { buildRhododendronGeometry } from './legacy/tree/rhododendron/rhododendronGeometry';
import { RHODODENDRON_SHAPE_PROFILES } from './legacy/tree/rhododendron/rhododendronShapeProfile';
import type { RhododendronCardPresetId } from './legacy/tree/rhododendron/rhododendronShapeProfile';
import { buildRosaGeometry } from './legacy/tree/rosa/rosaGeometry';
import { ROSA_SHAPE_PROFILES } from './legacy/tree/rosa/rosaShapeProfile';
import type { RosaCardPresetId } from './legacy/tree/rosa/rosaShapeProfile';
import { buildSyringaGeometry } from './legacy/tree/syringa/syringaGeometry';
import { SYRINGA_SHAPE_PROFILES } from './legacy/tree/syringa/syringaShapeProfile';
import type { SyringaCardPresetId } from './legacy/tree/syringa/syringaShapeProfile';
import { buildViburnumGeometry } from './legacy/tree/viburnum/viburnumGeometry';
import { VIBURNUM_SHAPE_PROFILES } from './legacy/tree/viburnum/viburnumShapeProfile';
import type { ViburnumCardPresetId } from './legacy/tree/viburnum/viburnumShapeProfile';
// ── 草本地被 7 资产（薄适配第四批）：几何工厂四参全消费——preset 校验后透传
// （双卡葶系统开关是几何结构差异，旧区 presetSplitsGeometry: true 卡内容分源）；
// level 三构建档全透传（catalog 声明面 mid，工厂能力 = 旧区 levels 全量）。
// 物种卡位域全部 'default' | 'foliage'（旧区 meta presets 逐条一致）——与阶段 1
// parseHerbPreset 同域复用，返回联合与各物种 CardPresetId 逐位同构。
import { buildCoreopsisGeometry } from './legacy/tree/coreopsis/coreopsisGeometry';
import { COREOPSIS_SHAPE_PROFILES } from './legacy/tree/coreopsis/coreopsisShapeProfile';
import { buildCosmosGeometry } from './legacy/tree/cosmos/cosmosGeometry';
import { COSMOS_SHAPE_PROFILES } from './legacy/tree/cosmos/cosmosShapeProfile';
import { buildHemerocallisGeometry } from './legacy/tree/hemerocallis/hemerocallisGeometry';
import { HEMEROCALLIS_SHAPE_PROFILES } from './legacy/tree/hemerocallis/hemerocallisShapeProfile';
import { buildHostaGeometry } from './legacy/tree/hosta/hostaGeometry';
import { HOSTA_SHAPE_PROFILES } from './legacy/tree/hosta/hostaShapeProfile';
import { buildHylotelephiumGeometry } from './legacy/tree/hylotelephium/hylotelephiumGeometry';
import { HYLOTELEPHIUM_SHAPE_PROFILES } from './legacy/tree/hylotelephium/hylotelephiumShapeProfile';
import { buildIrisGeometry } from './legacy/tree/iris/irisGeometry';
import { IRIS_SHAPE_PROFILES } from './legacy/tree/iris/irisShapeProfile';
import { buildOphiopogonGeometry } from './legacy/tree/ophiopogon/ophiopogonGeometry';
import { OPHIOPOGON_SHAPE_PROFILES } from './legacy/tree/ophiopogon/ophiopogonShapeProfile';
// ── 花境园景 4 资产（薄适配第五批）：旧区单件入口 build(params) →
// InstanceSource 整体复制（树桩批同型——build 内几何+材质一体产出，Worker 侧
// 取 .geometry）；preset 校验后透传（卡位域 = 旧区 meta presets 逐条一致）；
// level 旧区单档忽略（参数照传，行为 = 旧区——透传不烧死单档）；seed 第五参
// 透传（garden_rock 6 槽形态族消费原始 morphSeed，其余三件静态直构不消费）。
import { build as buildGardenBridge } from './legacy/garden/asset_garden_bridge.asset';
import { build as buildGardenPavilion } from './legacy/garden/asset_garden_pavilion.asset';
import { build as buildGardenRock } from './legacy/garden/asset_garden_rock.asset';
import { build as buildGardenWall } from './legacy/garden/asset_garden_wall.asset';
// ── 车辆 5 资产（薄适配第六批）：旧区单件入口 build(params) → InstanceSource
// 整体复制（花境园景批同型——build 内几何+材质一体产出，Worker 侧取 .geometry）；
// preset 校验后透传（五件均色卡资产：几何跨卡恒等，车漆随卡变）；level 旧区
// 单档忽略（参数照传，行为 = 旧区——透传不烧死单档）；seed 第五参透传（车辆
// 「静态停放姿态确定性直构」不消费 seed——任意 seed 同几何）。
import { build as buildSedan } from './legacy/vehicle/asset_sedan.asset';
import { build as buildSuv } from './legacy/vehicle/asset_suv.asset';
import { build as buildTruck } from './legacy/vehicle/asset_truck.asset';
import { build as buildShuttle } from './legacy/vehicle/asset_shuttle.asset';
import { build as buildBicycle } from './legacy/vehicle/asset_bicycle.asset';
// ── 人物 3 资产（人物车辆批人物半批）：同车辆五件的单件入口形态——旧区
// build(params) → InstanceSource 整体复制（Worker 侧取 .geometry；几何与材质
// 共享 people/ 生成器产出）；preset 校验后透传（三件均服装色卡资产：几何跨卡
// 恒等，衣变体不变）；level 旧区单档忽略（「build 忽略 seed/level 单槽单档
// 确定性直构」——参数照传，行为 = 旧区）；seed 透传不消费。
import { build as buildPeopleStanding } from './legacy/people/asset_people_standing.asset';
import { build as buildPeopleWalking } from './legacy/people/asset_people_walking.asset';
import { build as buildPeopleWorker } from './legacy/people/asset_people_worker.asset';
// ── 设施市政 18 资产（薄适配第七批，按旧区资产目录序）：旧区单件入口整体复制
// （车辆/人物批同型——build 内几何+材质一体产出，Worker 侧取 .geometry）。本批
// 两类入口形态：15 件 build() 零形参（静态直构——level/preset/seed 无消费面，
// 闭包不烧死、照旧不传，行为 = 旧区）；streetlamp/parasol/trafficcone 三件
// build(params?) 消费 level/preset（路灯两档径向分段 / 伞面·锥体色卡）——
// {seed, level, preset} 全量透传（注册表签名透传不烧死单档）。卡位域 =
// 旧区 meta presets 逐条一致：16 件显式无卡（D44 #2 合法态——本层只认隐式
// default 路径，与放置侧 entry.presets[0] ?? 'default' 兜底同值）、parasol
// 三卡、trafficcone 两卡。
import { build as buildBikeRack } from './legacy/facility/asset_bike_rack.asset';
import { build as buildBollard } from './legacy/facility/asset_bollard.asset';
import { build as buildCctvCamera } from './legacy/facility/asset_cctv_camera.asset';
import { build as buildEvCharger } from './legacy/facility/asset_ev_charger.asset';
import { build as buildLeisureTable } from './legacy/facility/asset_leisure_table.asset';
import { build as buildManhole } from './legacy/facility/asset_manhole.asset';
import { build as buildParasol } from './legacy/facility/asset_parasol.asset';
import { build as buildPedestrianBarrier } from './legacy/facility/asset_pedestrian_barrier.asset';
import { build as buildPlanter } from './legacy/facility/asset_planter.asset';
import { build as buildRoadBarrier } from './legacy/facility/asset_road_barrier.asset';
import { build as buildSpeedbump } from './legacy/facility/asset_speedbump.asset';
import { build as buildTrafficcone } from './legacy/facility/asset_trafficcone.asset';
import { build as buildWheelstop } from './legacy/facility/asset_wheelstop.asset';
import { build as buildHydrant } from './legacy/facility/hydrant.asset';
import { build as buildParkbench } from './legacy/facility/parkbench.asset';
import { build as buildSignpost } from './legacy/facility/signpost.asset';
import { build as buildStreetlamp } from './legacy/facility/streetlamp.asset';
import { build as buildTrashbin } from './legacy/facility/trashbin.asset';
// ── 中国大城市写字楼 4 资产（新区原创批，2026-12-03——src/assets/building/
// 非 legacy 迁移件）：多档资产同一构建器按 level 参数切档（四轮 LOD 连续性：
// 玻璃塔/板楼/裙楼综合体三档同几何——切档零跳变；竖纹塔 mid=high，low = 塔
// 身+冠圈+机盒+roof slab（省略桅杆 / 冷却塔 / 百叶等薄壁件）并由幕墙 shader
// 把翼板画在立面——切档仅有轻微可见变化（冻结时间同机位 low−high 通道均差
// 约 1–2 级）；几何注册表侧全档透传）；preset
// 只走材质分叉（几何
// 跨卡恒等，域校验在构建器内 officePresets 单源 parser——未知卡显式报错）；
// seed 不消费（静态直构——车辆/人物批「无 rng 消费」同型记档）；profiles
// 占位 [{}]（garden/facility 批先例）。
import { buildOfficeBandBlockGeometry } from './building/officeBandBlock';
import { buildOfficeGlassTowerGeometry } from './building/officeGlassTower';
import { buildOfficePodiumComplexGeometry } from './building/officePodiumComplex';
import { buildOfficeRibbedTowerGeometry } from './building/officeRibbedTower';
import { bufferGeometryToData } from './geometryData';
import type { AssetGeometryRequest, ProceduralLevel } from './types';

/**
 * 物种窄化的几何定义：每个资产自带自己的 profile 数组与工厂闭包，注册表边界
 * 之外不存在「联合类型工厂」直调路径（Task 7 纪律：definition 用统一 wrapper
 * 调 `buildCamphorGeometry(rng, profile, level)` 等，随机消费顺序与旧区一致）。
 * 第五参 seed 为原始 morphSeed 透传（乔木批引入——树桩单体旧 build 以 seed 而非
 * rng 派生形态；八槽物种闭包不消费该参，行为不变）。
 */
interface SpeciesGeometryDefinition<Profile> {
  profiles: readonly Profile[];
  build(
    rng: () => number,
    profile: Profile,
    level: ProceduralLevel,
    preset: string,
    seed: number,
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
    seed: number,
  ): { geometry: BufferGeometry };
}

function defineGeometry<Profile extends object>(
  definition: SpeciesGeometryDefinition<Profile>,
): GeometryDefinition {
  return {
    profiles: definition.profiles,
    build: (rng, profile, level, preset, seed) =>
      definition.build(rng, profile as Profile, level, preset, seed),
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
 * 物种 preset 校验器工厂（卡位域逐物种，与 catalog 条目的 presets 清单逐条一致）。
 * 竹族：moso/propinqua default+powder、nigra default+mature、multiplex
 * default+alphonse、ventricosa 仅 default、fortunei default+striped。竹族几何
 * 函数零 preset 参（旧区 F5：双卡 geometry 逐位恒等），preset 在几何侧只做校验、
 * 真正消费在材质工厂（materialRegistry 同域校验后透传）。乔木批同构复用：
 * 非花卡树几何零 preset 参（秋卡/单卡——材质侧消费），花卡树（cerasifera 等
 * 八资产）几何函数带 preset 参（花叶同放 = 几何侧花卡发射），校验后透传工厂。
 */
function speciesPresetParser<T extends string>(species: string, allowed: readonly T[]) {
  return (preset: string): T => {
    if ((allowed as readonly string[]).includes(preset)) return preset as T;
    throw new Error(`Unsupported ${species} preset: ${preset}`);
  };
}

const parseMosoPreset = speciesPresetParser<MosoCardPresetId>('moso', ['default', 'powder']);
const parseNigraPreset = speciesPresetParser<NigraCardPresetId>('nigra', ['default', 'mature']);
const parseMultiplexPreset = speciesPresetParser<MultiplexCardPresetId>('multiplex', ['default', 'alphonse']);
const parsePropinquaPreset = speciesPresetParser<PropinquaCardPresetId>('propinqua', ['default', 'powder']);
const parseVentricosaPreset = speciesPresetParser<VentricosaCardPresetId>('ventricosa', ['default']);
const parseFortuneiPreset = speciesPresetParser<FortuneiCardPresetId>('fortunei', ['default', 'striped']);
// 乔木批卡位域（catalog 声明面同源）：秋卡 12 物种 default+autumn、单卡 5 物种
// 仅 default、花卡 cerasifera/lagerstroemia/micromalus/osmanthus/spectabilis
// default+blossom、mume/persica/yedoensis default+foliage、树桩 default+decayed。
const autumnTreePreset = speciesPresetParser('tree', ['default', 'autumn']);
const parseCerasiferaPreset = speciesPresetParser<CerasiferaPresetId>('cerasifera', ['default', 'blossom']);
const parseLagerstroemiaPreset = speciesPresetParser<LagerstroemiaPresetId>('lagerstroemia', ['default', 'blossom']);
const parseMicromalusPreset = speciesPresetParser<MicromalusPresetId>('micromalus', ['default', 'blossom']);
const parseOsmanthusPreset = speciesPresetParser<OsmanthusPresetId>('osmanthus', ['default', 'blossom']);
const parseSpectabilisPreset = speciesPresetParser<SpectabilisPresetId>('spectabilis', ['default', 'blossom']);
const parseMumePreset = speciesPresetParser<MumePresetId>('mume', ['default', 'foliage']);
const parsePersicaPreset = speciesPresetParser<PersicaPresetId>('persica', ['default', 'foliage']);
const parseYedoensisPreset = speciesPresetParser<YedoensisPresetId>('yedoensis', ['default', 'foliage']);
const parseStumpPreset = speciesPresetParser('stump', ['default', 'decayed']);
const parseSingleCardTreePreset = speciesPresetParser('tree', ['default']);
// 灌木批卡位域（catalog 声明面同源）：几何工厂的 preset 形参类型即物种卡位域；
// euonymus/pittosporum 的材质级变体卡（aurea/albo/variegata）几何与 default
// 共享——校验按 catalog 全域，几何路由按旧区入口 build 的同一映射（材质级卡
// → 'default' 自然包络/圆丛），与旧区 asset_shrub_*.asset.ts 逐位一致。
const parseCamelliaPreset = speciesPresetParser<CamelliaCardPresetId>('camellia', ['default', 'foliage']);
const parseCercisPreset = speciesPresetParser<CercisCardPresetId>('cercis', ['default', 'foliage']);
const parseEuonymusPreset = speciesPresetParser('euonymus', ['default', 'clipped', 'aurea', 'albo']);
const parseGardeniaPreset = speciesPresetParser<GardeniaCardPresetId>('gardenia', ['default', 'foliage']);
const parseHibiscusPreset = speciesPresetParser<HibiscusCardPresetId>('hibiscus', ['default', 'foliage']);
const parseNandinaPreset = speciesPresetParser<NandinaCardPresetId>('nandina', ['default', 'autumn']);
const parseNeriumPreset = speciesPresetParser<NeriumCardPresetId>('nerium', ['default', 'foliage']);
const parsePittosporumPreset = speciesPresetParser('pittosporum', ['default', 'blossom', 'variegata']);
const parseRhododendronPreset = speciesPresetParser<RhododendronCardPresetId>('rhododendron', ['default', 'foliage']);
const parseRosaPreset = speciesPresetParser<RosaCardPresetId>('rosa', ['default', 'foliage']);
const parseSyringaPreset = speciesPresetParser<SyringaCardPresetId>('syringa', ['default', 'foliage']);
const parseViburnumPreset = speciesPresetParser<ViburnumCardPresetId>('viburnum', ['default', 'blossom']);
// 花境园景批卡位域（catalog 声明面同源，旧区 meta presets 逐条一致）：bridge
// default+marble-white / pavilion 仅 default / rock default+ochre+moss / wall
// default+sesame-grey——四件均色卡资产（色不进几何），几何侧校验后透传 build
// 内部底材路由。
const parseGardenBridgePreset = speciesPresetParser('garden bridge', ['default', 'marble-white']);
const parseGardenPavilionPreset = speciesPresetParser('garden pavilion', ['default']);
const parseGardenRockPreset = speciesPresetParser('garden rock', ['default', 'ochre', 'moss']);
const parseGardenWallPreset = speciesPresetParser('garden wall', ['default', 'sesame-grey']);
// 车辆批卡位域（catalog 声明面同源，旧区 meta presets 逐条一致）：五件均色卡
// 资产（车漆随卡变、几何跨卡恒等）——几何侧校验后透传 build 内部底材路由
// （旧区 build 防御面未知卡回退 default，本层先校验使未知卡显式报错）。
const parseSedanPreset = speciesPresetParser('sedan', ['default', 'black', 'gray', 'silver', 'red', 'blue']);
const parseSuvPreset = speciesPresetParser('suv', ['default', 'black', 'gray', 'silver', 'red', 'blue']);
const parseTruckPreset = speciesPresetParser('truck', ['default', 'blue', 'green']);
const parseShuttlePreset = speciesPresetParser('shuttle', ['default', 'green', 'yellow']);
const parseBicyclePreset = speciesPresetParser('bicycle', ['default', 'silver', 'gray', 'blue', 'green', 'white']);
// 人物批卡位域（catalog 声明面同源，旧区 meta presets 逐条一致）：三件均服装
// 色卡资产（衣变体不变——几何跨卡恒等）——standing/walking 共享便装六卡、
// worker 制服四卡；几何侧校验后透传 build 内部底色路由。
const parsePeopleStandingPreset = speciesPresetParser('people standing', ['default', 'black', 'white', 'gray', 'khaki', 'blue']);
const parsePeopleWalkingPreset = speciesPresetParser('people walking', ['default', 'black', 'white', 'gray', 'khaki', 'blue']);
const parsePeopleWorkerPreset = speciesPresetParser('people worker', ['default', 'sanitation', 'security', 'cleaner']);
// 设施市政批卡位域（catalog 声明面同源，旧区 meta presets 逐条一致）：16 件显式
// 无卡（D44 #2 合法态——presets: []，旧区 resolveDeclaredPreset 归一 undefined
// 走缺省路径；本层只认隐式 default，与放置侧 entry.presets[0] ?? 'default' 兜底
// 同值，乔木批单卡树 parseSingleCardTreePreset 共享先例同构）、parasol 三卡
// （伞面色卡：伞变骨不变）、trafficcone 两卡（锥体色卡：锥变环不变）——两件色卡
// 资产几何跨卡恒等，preset 只走 build 内部底材路由。
const parseFacilityNoCardPreset = speciesPresetParser('facility', ['default']);
const parseParasolPreset = speciesPresetParser('parasol', ['default', 'dark-green', 'wine-red']);
const parseTrafficconePreset = speciesPresetParser('trafficcone', ['default', 'yellow']);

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
): SingleGeometryArtifact {
  const profile = profileForSeed(request.assetId, definition.profiles, request.seed);
  const built = definition.build(mulberry32(request.seed), profile, request.level, request.preset, request.seed);
  built.geometry.computeBoundingBox();
  return {
    id: `plant:${request.assetId}:${request.preset}:${request.level}:${request.seed}`,
    role: MATERIAL_ROLES.plant,
    assetId: request.assetId,
    preset: request.preset,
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
  // ── 乔木 26 资产（薄适配第二批）：buildX(rng, profile, level) 零 preset 参的
  // 17 物种（秋卡 12 + 单卡 5——preset 仅材质侧色层路由，几何侧校验后丢弃，
  // 与竹族 F5 同构）；花卡 8 物种几何函数带 preset 参（花叶同放——花卡发射是
  // 几何结构差异，preset 校验后透传工厂）；level 三构建档全透传（catalog 声明
  // 面 high，工厂能力 = 旧区 levels 全量）。
  asset_tree_3a: defineGeometry<BroadleafShapeProfile>({
    profiles: TREE3A_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildTree3aGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_bischofia: defineGeometry<BroadleafShapeProfile>({
    profiles: BISCHOFIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildBischofiaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_bungeana: defineGeometry<ConiferShapeProfile>({
    profiles: BUNGEANA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseSingleCardTreePreset(preset);
      return { geometry: buildBungeanaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_cedrus: defineGeometry<ConiferShapeProfile>({
    profiles: CEDRUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseSingleCardTreePreset(preset);
      return { geometry: buildCedrusGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_celtis: defineGeometry<BroadleafShapeProfile>({
    profiles: CELTIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildCeltisGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_cerasifera: defineGeometry<BroadleafShapeProfile>({
    profiles: CERASIFERA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildCerasiferaGeometry(rng, profile, level, parseCerasiferaPreset(preset)).geometry,
    }),
  }),
  asset_tree_fraxinus: defineGeometry<BroadleafShapeProfile>({
    profiles: FRAXINUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildFraxinusGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_ginkgo: defineGeometry<BroadleafShapeProfile>({
    profiles: GINKGO_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildGinkgoGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_juniperus: defineGeometry<ConiferShapeProfile>({
    profiles: JUNIPERUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseSingleCardTreePreset(preset);
      return { geometry: buildJuniperusGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_kaizuka: defineGeometry<ConiferShapeProfile>({
    profiles: KAIZUKA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseSingleCardTreePreset(preset);
      return { geometry: buildKaizukaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_koelreuteria: defineGeometry<BroadleafShapeProfile>({
    profiles: KOELREUTERIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildKoelreuteriaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_lagerstroemia: defineGeometry<LagerstroemiaShapeProfile>({
    profiles: LAGERSTROEMIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildLagerstroemiaGeometry(rng, profile, level, parseLagerstroemiaPreset(preset)).geometry,
    }),
  }),
  asset_tree_ligustrum: defineGeometry<BroadleafShapeProfile>({
    profiles: LIGUSTRUM_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      parseSingleCardTreePreset(preset);
      return { geometry: buildLigustrumGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_metasequoia: defineGeometry<ConiferShapeProfile>({
    profiles: METASEQUOIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildMetasequoiaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_micromalus: defineGeometry<MicromalusShapeProfile>({
    profiles: MICROMALUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildMicromalusGeometry(rng, profile, level, parseMicromalusPreset(preset)).geometry,
    }),
  }),
  asset_tree_mume: defineGeometry<MumeShapeProfile>({
    profiles: MUME_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildMumeGeometry(rng, profile, level, parseMumePreset(preset)).geometry,
    }),
  }),
  asset_tree_osmanthus: defineGeometry<OsmanthusShapeProfile>({
    profiles: OSMANTHUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildOsmanthusGeometry(rng, profile, level, parseOsmanthusPreset(preset)).geometry,
    }),
  }),
  asset_tree_persica: defineGeometry<BroadleafShapeProfile>({
    profiles: PERSICA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildPersicaGeometry(rng, profile, level, parsePersicaPreset(preset)).geometry,
    }),
  }),
  asset_tree_platanus: defineGeometry<BroadleafShapeProfile>({
    profiles: PLATANUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildPlatanusGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_salix: defineGeometry<BroadleafShapeProfile>({
    profiles: SALIX_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildSalixGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_sophora: defineGeometry<BroadleafShapeProfile>({
    profiles: SOPHORA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildSophoraGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_spectabilis: defineGeometry<SpectabilisShapeProfile>({
    profiles: SPECTABILIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildSpectabilisGeometry(rng, profile, level, parseSpectabilisPreset(preset)).geometry,
    }),
  }),
  // 树桩（自然单件）：旧 build(params) 以原始 morphSeed 派生 6 槽谱位（内部
  // slotIndexOfSeed + deriveStumpMorph），不吃 profile/rng 形参——profiles 仅
  // 占位，seed 经注册表第五参透传；level 旧区单档忽略（参数照传，行为 = 旧区）。
  asset_tree_stump: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildTreeStump({ seed, level, preset: parseStumpPreset(preset) }).geometry,
    }),
  }),
  asset_tree_triadica: defineGeometry<BroadleafShapeProfile>({
    profiles: TRIADICA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildTriadicaGeometry(rng, profile, level).geometry };
    },
  }),
  asset_tree_yedoensis: defineGeometry<BroadleafShapeProfile>({
    profiles: YEDOENSIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildYedoensisGeometry(rng, profile, level, parseYedoensisPreset(preset)).geometry,
    }),
  }),
  asset_tree_zelkova: defineGeometry<BroadleafShapeProfile>({
    profiles: ZELKOVA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      autumnTreePreset(preset);
      return { geometry: buildZelkovaGeometry(rng, profile, level).geometry };
    },
  }),
  // ── 灌木 12 资产（薄适配第三批）：几何工厂四参全消费——preset 校验后透传
  // （花/果卡发射是几何结构差异，D19.2 presetSplitsGeometry 卡内容分源）；
  // euonymus/pittosporum 材质级变体卡（aurea/albo/variegata）几何路由回
  // 'default'，映射式与旧区 asset_shrub_*.asset.ts build 内逐位一致；
  // level 三构建档全透传（catalog 声明面 high，工厂能力 = 旧区 levels 全量）。
  asset_shrub_camellia: defineGeometry<ShrubShapeProfile>({
    profiles: CAMELLIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildCamelliaGeometry(rng, profile, level, parseCamelliaPreset(preset)).geometry,
    }),
  }),
  asset_shrub_cercis: defineGeometry<ShrubShapeProfile>({
    profiles: CERCIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildCercisGeometry(rng, profile, level, parseCercisPreset(preset)).geometry,
    }),
  }),
  asset_shrub_euonymus: defineGeometry<ShrubShapeProfile>({
    profiles: EUONYMUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      // 旧区入口路由：几何只分两包络（clipped 修剪球 ∥ 其余自然圆丛）。
      const envelope: EuonymusEnvelopePresetId = parseEuonymusPreset(preset) === 'clipped' ? 'clipped' : 'default';
      return { geometry: buildEuonymusGeometry(rng, profile, level, envelope).geometry };
    },
  }),
  asset_shrub_gardenia: defineGeometry<ShrubShapeProfile>({
    profiles: GARDENIA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildGardeniaGeometry(rng, profile, level, parseGardeniaPreset(preset)).geometry,
    }),
  }),
  asset_shrub_hibiscus: defineGeometry<ShrubShapeProfile>({
    profiles: HIBISCUS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildHibiscusGeometry(rng, profile, level, parseHibiscusPreset(preset)).geometry,
    }),
  }),
  asset_shrub_nandina: defineGeometry<ShrubShapeProfile>({
    profiles: NANDINA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildNandinaGeometry(rng, profile, level, parseNandinaPreset(preset)).geometry,
    }),
  }),
  asset_shrub_nerium: defineGeometry<ShrubShapeProfile>({
    profiles: NERIUM_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildNeriumGeometry(rng, profile, level, parseNeriumPreset(preset)).geometry,
    }),
  }),
  asset_shrub_pittosporum: defineGeometry<ShrubShapeProfile>({
    profiles: PITTOPORUM_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => {
      // 旧区入口路由：variegata 与 default 共享几何（材质级变体）。
      const card: PittosporumCardPresetId = parsePittosporumPreset(preset) === 'blossom' ? 'blossom' : 'default';
      return { geometry: buildPittosporumGeometry(rng, profile, level, card).geometry };
    },
  }),
  asset_shrub_rhododendron: defineGeometry<ShrubShapeProfile>({
    profiles: RHODODENDRON_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildRhododendronGeometry(rng, profile, level, parseRhododendronPreset(preset)).geometry,
    }),
  }),
  asset_shrub_rosa: defineGeometry<ShrubShapeProfile>({
    profiles: ROSA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildRosaGeometry(rng, profile, level, parseRosaPreset(preset)).geometry,
    }),
  }),
  asset_shrub_syringa: defineGeometry<ShrubShapeProfile>({
    profiles: SYRINGA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildSyringaGeometry(rng, profile, level, parseSyringaPreset(preset)).geometry,
    }),
  }),
  asset_shrub_viburnum: defineGeometry<ShrubShapeProfile>({
    profiles: VIBURNUM_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildViburnumGeometry(rng, profile, level, parseViburnumPreset(preset)).geometry,
    }),
  }),
  // ── 草本地被 7 资产（薄适配第四批，按旧区族内立项序 iris→…→cosmos——
  // 花境 catalog 侧同类先例 miscanthus〔第七成员〕/zephyranthes〔第五成员〕
  // 已列阶段 1）：几何工厂四参全消费
  // ——preset 经 parseHerbPreset 校验后透传（default/foliage 双卡 = 葶系统全链
  // 开/关的结构差异，旧区 presetSplitsGeometry: true）；level 三构建档全透传
  // （catalog 声明面 mid，工厂能力 = 旧区 levels 全量——miscanthus/zephyranthes
  // 阶段 1 先例同构）。
  asset_herb_iris: defineGeometry<HerbShapeProfile>({
    profiles: IRIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildIrisGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_hemerocallis: defineGeometry<HerbShapeProfile>({
    profiles: HEMEROCALLIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildHemerocallisGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_ophiopogon: defineGeometry<HerbShapeProfile>({
    profiles: OPHIOPOGON_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildOphiopogonGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_hosta: defineGeometry<HerbShapeProfile>({
    profiles: HOSTA_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildHostaGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_hylotelephium: defineGeometry<HerbShapeProfile>({
    profiles: HYLOTELEPHIUM_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildHylotelephiumGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_coreopsis: defineGeometry<HerbShapeProfile>({
    profiles: COREOPSIS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildCoreopsisGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  asset_herb_cosmos: defineGeometry<HerbShapeProfile>({
    profiles: COSMOS_SHAPE_PROFILES,
    build: (rng, profile, level, preset) => ({
      geometry: buildCosmosGeometry(rng, profile, level, parseHerbPreset(preset)).geometry,
    }),
  }),
  // ── 花境园景 4 资产（薄适配第五批，按旧区资产目录序）：旧区单件入口
  // build({seed, preset, level}) → InstanceSource 整体复制（树桩批同型——
  // profiles 仅占位，真实形态谱位由 build 内部派生）；preset 先按卡位域校验
  // 再透传（四件均色卡资产：几何跨卡恒等，材质随卡变）；level 旧区单档忽略、
  // 参数照传三档全透（树桩「单档缺省」同型）；seed 第五参透传——garden_rock
  // 6 槽形态族以原始 morphSeed 经 slotIndexOfSeed 派生谱位，其余三件静态
  // 直构不消费（「params.seed 不消费——静态构筑物确定性直构」）。
  asset_garden_bridge: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildGardenBridge({ seed, level, preset: parseGardenBridgePreset(preset) }).geometry,
    }),
  }),
  asset_garden_pavilion: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildGardenPavilion({ seed, level, preset: parseGardenPavilionPreset(preset) }).geometry,
    }),
  }),
  asset_garden_rock: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => {
      const built = buildGardenRock({ seed, level, preset: parseGardenRockPreset(preset) });
      // 旧区单值材质（非数组）语义 = 整石一材：Box 基元自带 6 面分组（槽 0）与
      // Ico 基元零分组（槽 1–5）在本区「材质数组 × groups.materialIndex」渲染
      // 契约下分别欠渲染（materialIndex 1–5 越界跳组）与零渲染（数组材质零分组
      // 不进渲染列表——three r187 WebGLRenderer projectObject）。适配层把惰性
      // 分组归一为单一全区间分组（materialIndex 0），渲染语义 = 旧区单材整石
      // （树桩/桥/亭/墙的显式材质分区分组不受影响——那些分组是资产语义面）。
      built.geometry.clearGroups();
      const drawCount = built.geometry.getIndex()?.count ?? built.geometry.getAttribute('position').count;
      built.geometry.addGroup(0, drawCount, 0);
      return { geometry: built.geometry };
    },
  }),
  asset_garden_wall: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildGardenWall({ seed, level, preset: parseGardenWallPreset(preset) }).geometry,
    }),
  }),
  // ── 车辆 5 资产（薄适配第六批，按旧区立项序 T026.1→T026.3→T026.4）：旧区
  // 单件入口 build({seed, preset, level}) → InstanceSource 整体复制（花境园景批
  // 同型——profiles 仅占位，车辆「无 rng 消费〔静态车体确定性直构〕」不掷骰）；
  // preset 先按卡位域校验再透传（五件均色卡资产：几何跨卡恒等，材质随卡变）；
  // level 旧区单档忽略、参数照传三档全透（「单档缺省」树桩/园景同型）；seed
  // 第五参透传——车辆 build 不消费 seed（「变体不进 build」停放姿态静态直构）。
  asset_sedan: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildSedan({ seed, level, preset: parseSedanPreset(preset) }).geometry,
    }),
  }),
  asset_suv: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildSuv({ seed, level, preset: parseSuvPreset(preset) }).geometry,
    }),
  }),
  asset_truck: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildTruck({ seed, level, preset: parseTruckPreset(preset) }).geometry,
    }),
  }),
  asset_shuttle: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildShuttle({ seed, level, preset: parseShuttlePreset(preset) }).geometry,
    }),
  }),
  asset_bicycle: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildBicycle({ seed, level, preset: parseBicyclePreset(preset) }).geometry,
    }),
  }),
  // ── 人物 3 资产（人物车辆批人物半批）：旧区单件入口 build({seed, preset,
  // level}) → InstanceSource 整体复制（车辆五件同型——profiles 仅占位，人物
  // 「单槽单档确定性直构」不掷骰不消费 seed）；preset 先按卡位域校验再透传
  // （三件均服装色卡资产：几何跨卡恒等，材质随卡变）；level 旧区单档忽略、
  // 参数照传三档全透（「build 忽略 seed/level」旧区源码事实）。
  asset_people_standing: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildPeopleStanding({ seed, level, preset: parsePeopleStandingPreset(preset) }).geometry,
    }),
  }),
  asset_people_walking: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildPeopleWalking({ seed, level, preset: parsePeopleWalkingPreset(preset) }).geometry,
    }),
  }),
  asset_people_worker: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildPeopleWorker({ seed, level, preset: parsePeopleWorkerPreset(preset) }).geometry,
    }),
  }),
  // ── 设施市政 18 资产（薄适配第七批，按旧区资产目录序）：15 件旧区 build()
  // 零形参（静态直构——preset 先按无卡域校验再丢弃，level/seed 无消费面照旧
  // 不传，行为 = 旧区）；streetlamp/parasol/trafficcone 三件 build(params?)
  // 消费 level/preset——{seed, level, preset} 全量透传（路灯两档径向分段是
  // level 真消费面；伞/锥色卡是 preset 真消费面——几何跨卡恒等）。manhole/
  // pedestrian_barrier 两件旧区单值材质 + 零分组——适配层归一单一全区间分组
  // （garden_rock 先例同型，渲染语义 = 旧区单材整件）。
  asset_bike_rack: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildBikeRack().geometry };
    },
  }),
  asset_bollard: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildBollard().geometry };
    },
  }),
  asset_cctv_camera: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildCctvCamera().geometry };
    },
  }),
  asset_ev_charger: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildEvCharger().geometry };
    },
  }),
  asset_leisure_table: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildLeisureTable().geometry };
    },
  }),
  asset_manhole: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      // 旧区单值材质（非数组）语义 = 整件一材：mergeGeometries(parts, false)
      // 零分组在本区「材质数组 × groups.materialIndex」渲染契约下零渲染（数组
      // 材质零分组不进渲染列表——three r187 WebGLRenderer projectObject）。
      // 适配层把惰性分组归一为单一全区间分组（materialIndex 0），渲染语义 =
      // 旧区单材整件（garden_rock 先例同型）。
      const built = buildManhole();
      built.geometry.clearGroups();
      const drawCount = built.geometry.getIndex()?.count ?? built.geometry.getAttribute('position').count;
      built.geometry.addGroup(0, drawCount, 0);
      return { geometry: built.geometry };
    },
  }),
  asset_parasol: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildParasol({ seed, level, preset: parseParasolPreset(preset) }).geometry,
    }),
  }),
  asset_pedestrian_barrier: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      // 旧区单值材质 + mergeGeometries(parts, false) 零分组——同 manhole 归一
      // 单一全区间分组（garden_rock 先例同型）。
      const built = buildPedestrianBarrier();
      built.geometry.clearGroups();
      const drawCount = built.geometry.getIndex()?.count ?? built.geometry.getAttribute('position').count;
      built.geometry.addGroup(0, drawCount, 0);
      return { geometry: built.geometry };
    },
  }),
  asset_planter: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildPlanter().geometry };
    },
  }),
  asset_road_barrier: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildRoadBarrier().geometry };
    },
  }),
  asset_speedbump: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildSpeedbump().geometry };
    },
  }),
  asset_trafficcone: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildTrafficcone({ seed, level, preset: parseTrafficconePreset(preset) }).geometry,
    }),
  }),
  asset_wheelstop: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildWheelstop().geometry };
    },
  }),
  asset_hydrant: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildHydrant().geometry };
    },
  }),
  asset_parkbench: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildParkbench().geometry };
    },
  }),
  asset_signpost: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildSignpost().geometry };
    },
  }),
  asset_streetlamp: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset, seed) => ({
      geometry: buildStreetlamp({ seed, level, preset: parseFacilityNoCardPreset(preset) }).geometry,
    }),
  }),
  asset_trashbin: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, _level, preset) => {
      parseFacilityNoCardPreset(preset);
      return { geometry: buildTrashbin().geometry };
    },
  }),
  // ── 中国大城市写字楼 4 资产（新区原创批，接线面与上批同型）：level 三档
  // 全透传（多档资产——分档内容见上方导入段注释）；preset 只校验域（几何
  // 跨卡恒等，卡值在 materialRegistry 侧消费）；seed 不消费照旧不传。
  asset_office_glass_tower: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset) => ({
      geometry: buildOfficeGlassTowerGeometry(level, preset),
    }),
  }),
  asset_office_ribbed_tower: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset) => ({
      geometry: buildOfficeRibbedTowerGeometry(level, preset),
    }),
  }),
  asset_office_band_block: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset) => ({
      geometry: buildOfficeBandBlockGeometry(level, preset),
    }),
  }),
  asset_office_podium_complex: defineGeometry<object>({
    profiles: [{}],
    build: (_rng, _profile, level, preset) => ({
      geometry: buildOfficePodiumComplexGeometry(level, preset),
    }),
  }),
};

/** catalog 一致性校验入口（开放 id 形态）：几何定义注册表是否覆盖该资产 id。 */
export function hasGeometryDefinition(assetId: string): boolean {
  return Object.hasOwn(geometryDefinitions, assetId);
}

/** 单档构建入口（缩略图/直测消费面）：返回类型收窄为单几何必有（非 lods 形态）。 */
export function buildAssetGeometry(request: AssetGeometryRequest): SingleGeometryArtifact {
  const definition = geometryDefinitions[request.assetId];
  if (!definition) throw new Error(`Unsupported asset id: ${request.assetId}`);
  return buildWithDefinition(request, definition);
}

/**
 * 多档 lods 构建（Task 3 LOD 契约，2026-11-20 裁定）：同一设计对象（同
 * assetId/preset/seed）的所请求各档几何汇入单 Artifact 的 `lods` 档位表——
 * 同一构建器按 level 参数逐档构建（随机消费顺序与旧区一致），artifact id
 * 不含档位（多档＝单 Artifact/单缓存条目/单实例源，不是多个独立资产）。
 * `levels` 只按传入顺序寻址记录，缺省不补齐、缺失不冒充。
 */
export function buildAssetLods(
  request: Omit<AssetGeometryRequest, 'level'>,
  levels: readonly ProceduralLevel[],
): GeneratedArtifact {
  const definition = geometryDefinitions[request.assetId];
  if (!definition) throw new Error(`Unsupported asset id: ${request.assetId}`);
  const lods: Partial<Record<ProceduralLevel, GeometryData>> = {};
  for (const level of levels) {
    lods[level] = buildWithDefinition({ ...request, level }, definition).geometry;
  }
  return {
    id: `plant:${request.assetId}:${request.preset}:${request.seed}`,
    role: MATERIAL_ROLES.plant,
    assetId: request.assetId,
    preset: request.preset,
    // 形态 seed 随 artifact 携带（Task 12 脱离枚举）：脱离为独立资产时保留
    // 同一形态身份（assetId/preset/seed ⇒ 同几何），不改变株形。
    seed: request.seed,
    lods,
  };
}
