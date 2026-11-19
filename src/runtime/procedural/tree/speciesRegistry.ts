/**
 * runtime/procedural/tree/speciesRegistry —— 乔木/灌木物种单源注册表（T032 阶段三，D49 #5）。
 *
 * 职责：跨切注册数据的**单一来源**——新物种 = 物种自有文件 + *.asset.ts 自描述 + 本表一行，
 *      不再逐个触碰 broadleafCanopyProxy / broadleafCanopyMaterials / bootstrap DEV 块 /
 *      各测试锁表（014.6 前基线：每资产 15+ 文件触点）。消费面（全部派生，本表零反向依赖）：
 *      - broadleafCanopyProxy：CANOPY_SPECIES ← row.canopy（profiles + 档位参数化 build +
 *        trunkVertical）；assetId 清单序 = 本表声明序（BROADLEAF_CANOPY_ASSET_IDS 锚）；
 *      - broadleafCanopyMaterials：BROADLEAF_CANOPY_MATERIAL_SPECIES ← row.canopyMaterial、
 *        BROADLEAF_CANOPY_CROWN_PRESETS ← row.crownPresets（两表与几何面接入表同序的既有
 *        断言由同源派生结构性成立）；
 *      - bootstrap：DEV 出图面表驱动装配（window.__<species> ← row.stage 工厂；dispose
 *        identity-check 成对拆除——StrictMode 双挂载语义逐项保持）；
 *      - 测试锁表：taxonomy / 色卡 / canopy 链 / proxy / materials 五锁表从本表消费
 *        （family / presets / materials 参照工厂 / flutterTier / variationForm /
 *        lowCardCoverage——判别力裁决见各测试文件头）。
 * 行数据三大块（canopy / canopyMaterial / crownPresets）自原三表逐字迁入（T032 阶段三
 *      2026-10-08——数值与注释零改写，迁移动机与锁面裁决见 tasks/032 与 D49）；资产 meta
 *      发现机制（routes.ts glob 收割 *.asset.ts）不在本表——本表 assetId 与 meta.id 的
 *      一致性由 assetTaxonomy / treeCanopyChain 双向对账锁。
 * 边界：THREE 合法区（src/runtime）；本表只承载数据与工厂引用，不实现几何/材质/舞台
 *      逻辑；物种语义测试仍归各资产测试文件。
 */
import type * as THREE from 'three';
import type { BroadleafShapeProfile } from './broadleaf/broadleafShapeProfile';
import type { BroadleafClusterStatsRecord } from './broadleaf/broadleafClusterField';
import type { ProceduralLevel } from '../../../domain/assets';
import type { ProceduralBuild } from '../types';

import { buildBischofiaGeometry } from './bischofia/bischofiaGeometry';
import { BISCHOFIA_SHAPE_PROFILES } from './bischofia/bischofiaShapeProfile';
import { buildCamphorGeometry } from './camphor/camphorGeometry';
import { CAMPHOR_SHAPE_PROFILES } from './camphor/camphorShapeProfile';
import { buildCedrusGeometry } from './cedrus/cedrusGeometry';
import { CEDRUS_SHAPE_PROFILES } from './cedrus/cedrusShapeProfile';
import type { ConiferShapeProfile } from './conifer/coniferShapeProfile';
import { buildMetasequoiaGeometry } from './metasequoia/metasequoiaGeometry';
import { METASEQUOIA_SHAPE_PROFILES } from './metasequoia/metasequoiaShapeProfile';
import { buildJuniperusGeometry } from './juniperus/juniperusGeometry';
import { JUNIPERUS_SHAPE_PROFILES } from './juniperus/juniperusShapeProfile';
import { buildBungeanaGeometry } from './bungeana/bungeanaGeometry';
import { BUNGEANA_SHAPE_PROFILES } from './bungeana/bungeanaShapeProfile';
import { buildKaizukaGeometry } from './kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES } from './kaizuka/kaizukaShapeProfile';
import { buildCeltisGeometry } from './celtis/celtisGeometry';
import { CELTIS_SHAPE_PROFILES } from './celtis/celtisShapeProfile';
import { buildFraxinusGeometry } from './fraxinus/fraxinusGeometry';
import { FRAXINUS_SHAPE_PROFILES } from './fraxinus/fraxinusShapeProfile';
import { buildGinkgoGeometry } from './ginkgo/ginkgoGeometry';
import { GINKGO_SHAPE_PROFILES } from './ginkgo/ginkgoShapeProfile';
import { buildKoelreuteriaGeometry } from './koelreuteria/koelreuteriaGeometry';
import { KOELREUTERIA_SHAPE_PROFILES } from './koelreuteria/koelreuteriaShapeProfile';
import { buildLigustrumGeometry } from './ligustrum/ligustrumGeometry';
import { LIGUSTRUM_SHAPE_PROFILES } from './ligustrum/ligustrumShapeProfile';
import { buildPlatanusGeometry } from './platanus/platanusGeometry';
import { PLATANUS_SHAPE_PROFILES } from './platanus/platanusShapeProfile';
import { buildSalixGeometry } from './salix/salixGeometry';
import { SALIX_SHAPE_PROFILES } from './salix/salixShapeProfile';
import { buildSophoraGeometry } from './sophora/sophoraGeometry';
import { SOPHORA_SHAPE_PROFILES } from './sophora/sophoraShapeProfile';
import { buildTree3aGeometry } from './tree3a/tree3aGeometry';
import { TREE3A_SHAPE_PROFILES } from './tree3a/tree3aShapeProfile';
import { buildTriadicaGeometry } from './triadica/triadicaGeometry';
import { TRIADICA_SHAPE_PROFILES } from './triadica/triadicaShapeProfile';
import { buildZelkovaGeometry } from './zelkova/zelkovaGeometry';
import { ZELKOVA_SHAPE_PROFILES } from './zelkova/zelkovaShapeProfile';
import { buildYedoensisGeometry } from './yedoensis/yedoensisGeometry';
import { YEDOENSIS_SHAPE_PROFILES } from './yedoensis/yedoensisShapeProfile';
import { buildCerasiferaGeometry } from './cerasifera/cerasiferaGeometry';
import { CERASIFERA_SHAPE_PROFILES } from './cerasifera/cerasiferaShapeProfile';
import { buildPersicaGeometry } from './persica/persicaGeometry';
import { PERSICA_SHAPE_PROFILES } from './persica/persicaShapeProfile';
import { buildMumeGeometry } from './mume/mumeGeometry';
import { MUME_SHAPE_PROFILES } from './mume/mumeShapeProfile';
import type { MumeShapeProfile } from './mume/mumeShapeProfile';
import { buildSpectabilisGeometry } from './spectabilis/spectabilisGeometry';
import { SPECTABILIS_SHAPE_PROFILES } from './spectabilis/spectabilisShapeProfile';
import type { SpectabilisShapeProfile } from './spectabilis/spectabilisShapeProfile';
import { buildMicromalusGeometry } from './micromalus/micromalusGeometry';
import { MICROMALUS_SHAPE_PROFILES } from './micromalus/micromalusShapeProfile';
import type { MicromalusShapeProfile } from './micromalus/micromalusShapeProfile';
import { buildLagerstroemiaGeometry } from './lagerstroemia/lagerstroemiaGeometry';
import { LAGERSTROEMIA_SHAPE_PROFILES } from './lagerstroemia/lagerstroemiaShapeProfile';
import type { LagerstroemiaShapeProfile } from './lagerstroemia/lagerstroemiaShapeProfile';
import { buildOsmanthusGeometry } from './osmanthus/osmanthusGeometry';
import { OSMANTHUS_SHAPE_PROFILES } from './osmanthus/osmanthusShapeProfile';
import type { OsmanthusShapeProfile } from './osmanthus/osmanthusShapeProfile';
import { buildEuonymusGeometry } from './euonymus/euonymusGeometry';
import { EUONYMUS_SHAPE_PROFILES } from './euonymus/euonymusShapeProfile';
import { buildPittosporumGeometry } from './pittosporum/pittosporumGeometry';
import { PITTOPORUM_SHAPE_PROFILES } from './pittosporum/pittosporumShapeProfile';
import { buildViburnumGeometry } from './viburnum/viburnumGeometry';
import { VIBURNUM_SHAPE_PROFILES } from './viburnum/viburnumShapeProfile';
import { buildNandinaGeometry } from './nandina/nandinaGeometry';
import { NANDINA_SHAPE_PROFILES } from './nandina/nandinaShapeProfile';
import { buildHibiscusGeometry } from './hibiscus/hibiscusGeometry';
import { HIBISCUS_SHAPE_PROFILES } from './hibiscus/hibiscusShapeProfile';
import { buildRosaGeometry } from './rosa/rosaGeometry';
import { ROSA_SHAPE_PROFILES } from './rosa/rosaShapeProfile';
import { buildRhododendronGeometry } from './rhododendron/rhododendronGeometry';
import { RHODODENDRON_SHAPE_PROFILES } from './rhododendron/rhododendronShapeProfile';
import { buildCamelliaGeometry } from './camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES, CAMELLIA_PRESET_COLOR_ANCHORS } from './camellia/camelliaShapeProfile';
import { buildCercisGeometry } from './cercis/cercisGeometry';
import { CERCIS_SHAPE_PROFILES, CERCIS_PRESET_COLOR_ANCHORS } from './cercis/cercisShapeProfile';
import { buildGardeniaGeometry } from './gardenia/gardeniaGeometry';
import { GARDENIA_SHAPE_PROFILES, GARDENIA_PRESET_COLOR_ANCHORS } from './gardenia/gardeniaShapeProfile';
import { buildSyringaGeometry } from './syringa/syringaGeometry';
import { SYRINGA_SHAPE_PROFILES, SYRINGA_PRESET_COLOR_ANCHORS } from './syringa/syringaShapeProfile';
import { buildNeriumGeometry } from './nerium/neriumGeometry';
import { NERIUM_SHAPE_PROFILES, NERIUM_PRESET_COLOR_ANCHORS } from './nerium/neriumShapeProfile';
import type { ShrubShapeProfile } from './shrub/shrubShapeProfile';
import { buildIrisGeometry } from './iris/irisGeometry';
import { IRIS_SHAPE_PROFILES, IRIS_PRESET_COLOR_ANCHORS } from './iris/irisShapeProfile';
import { buildHemerocallisGeometry } from './hemerocallis/hemerocallisGeometry';
import { HEMEROCALLIS_SHAPE_PROFILES, HEMEROCALLIS_PRESET_COLOR_ANCHORS } from './hemerocallis/hemerocallisShapeProfile';
import { buildOphiopogonGeometry } from './ophiopogon/ophiopogonGeometry';
import { OPHIOPOGON_SHAPE_PROFILES, OPHIOPOGON_PRESET_COLOR_ANCHORS } from './ophiopogon/ophiopogonShapeProfile';
import { buildHostaGeometry } from './hosta/hostaGeometry';
import { HOSTA_SHAPE_PROFILES, HOSTA_PRESET_COLOR_ANCHORS } from './hosta/hostaShapeProfile';
import { buildZephyranthesGeometry } from './zephyranthes/zephyranthesGeometry';
import { ZEPHYRANTHES_SHAPE_PROFILES, ZEPHYRANTHES_PRESET_COLOR_ANCHORS } from './zephyranthes/zephyranthesShapeProfile';
import { buildHylotelephiumGeometry } from './hylotelephium/hylotelephiumGeometry';
import { HYLOTELEPHIUM_SHAPE_PROFILES, HYLOTELEPHIUM_PRESET_COLOR_ANCHORS } from './hylotelephium/hylotelephiumShapeProfile';
import { buildMiscanthusGeometry } from './miscanthus/miscanthusGeometry';
import { MISCANTHUS_SHAPE_PROFILES, MISCANTHUS_PRESET_COLOR_ANCHORS } from './miscanthus/miscanthusShapeProfile';
import { buildCoreopsisGeometry } from './coreopsis/coreopsisGeometry';
import { COREOPSIS_SHAPE_PROFILES, COREOPSIS_PRESET_COLOR_ANCHORS } from './coreopsis/coreopsisShapeProfile';
// T015.9 波斯菊（草本族第九成员——同科第二成员 coreopsis 行后表尾）
import { buildCosmosGeometry } from './cosmos/cosmosGeometry';
import { COSMOS_SHAPE_PROFILES, COSMOS_PRESET_COLOR_ANCHORS } from './cosmos/cosmosShapeProfile';
import type { HerbShapeProfile } from './herb/herbShapeProfile';
// T030.1 毛竹（竹族首成员——bamboo family 首例值，cosmos 行后表尾；**独立 canopy
// 通道首例**——buildMosoCanopyGeometry 工厂经行字段 independentCanopy 接线，
// canopy 簇场收割面不适用〔无 stats.clusters——竹族丛内合并预算关键位，裁定 5/6〕）
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { buildMosoCanopyGeometry } from './moso/mosoGeometry';
import { MOSO_SHAPE_PROFILES, MOSO_PRESET_COLOR_ANCHORS } from './moso/mosoShapeProfile';
import type { MosoCardPresetId } from './moso/mosoShapeProfile';
import { buildNigraCanopyGeometry } from './nigra/nigraGeometry';
import { NIGRA_SHAPE_PROFILES, NIGRA_PRESET_COLOR_ANCHORS } from './nigra/nigraShapeProfile';
import type { NigraCardPresetId } from './nigra/nigraShapeProfile';
import { buildMultiplexCanopyGeometry } from './multiplex/multiplexGeometry';
import { MULTIPLEX_SHAPE_PROFILES, MULTIPLEX_PRESET_COLOR_ANCHORS } from './multiplex/multiplexShapeProfile';
import type { MultiplexCardPresetId } from './multiplex/multiplexShapeProfile';
import { buildPropinquaCanopyGeometry } from './propinqua/propinquaGeometry';
import { PROPINQUA_SHAPE_PROFILES, PROPINQUA_PRESET_COLOR_ANCHORS } from './propinqua/propinquaShapeProfile';
import type { PropinquaCardPresetId } from './propinqua/propinquaShapeProfile';
import { buildVentricosaCanopyGeometry } from './ventricosa/ventricosaGeometry';
import { VENTRICOSA_SHAPE_PROFILES, VENTRICOSA_PRESET_COLOR_ANCHORS } from './ventricosa/ventricosaShapeProfile';
import type { VentricosaCardPresetId } from './ventricosa/ventricosaShapeProfile';
import { buildFortuneiCanopyGeometry } from './fortunei/fortuneiGeometry';
import { FORTUNEI_SHAPE_PROFILES, FORTUNEI_PRESET_COLOR_ANCHORS } from './fortunei/fortuneiShapeProfile';
import type { FortuneiCardPresetId } from './fortunei/fortuneiShapeProfile';
import type { BambooShapeProfile } from './bamboo/bambooShapeProfile';
import { MUME_PRESET_COLOR_ANCHORS } from '../assets/asset_tree_mume.asset';
import { SPECTABILIS_PRESET_COLOR_ANCHORS } from '../assets/asset_tree_spectabilis.asset';
import { MICROMALUS_PRESET_COLOR_ANCHORS } from './micromalus/micromalusShapeProfile';
import { LAGERSTROEMIA_PRESET_COLOR_ANCHORS } from './lagerstroemia/lagerstroemiaShapeProfile';
import { OSMANTHUS_PRESET_COLOR_ANCHORS } from './osmanthus/osmanthusShapeProfile';
import { EUONYMUS_PRESET_COLOR_ANCHORS } from './euonymus/euonymusMaterials';
import { PITTOPORUM_PRESET_COLOR_ANCHORS } from './pittosporum/pittosporumMaterials';
import { PITTOPORUM_CROWN_BLOSSOM_COLOR } from '../assets/asset_shrub_pittosporum.asset';
import { VIBURNUM_PRESET_COLOR_ANCHORS } from './viburnum/viburnumShapeProfile';
import { NANDINA_PRESET_COLOR_ANCHORS } from './nandina/nandinaShapeProfile';
import { HIBISCUS_PRESET_COLOR_ANCHORS } from './hibiscus/hibiscusShapeProfile';
import { ROSA_PRESET_COLOR_ANCHORS } from './rosa/rosaShapeProfile';
import { RHODODENDRON_PRESET_COLOR_ANCHORS } from './rhododendron/rhododendronShapeProfile';
import { createTree3aHandle } from './tree3a/tree3aStage';
import { createCamphorHandle } from './camphor/camphorStage';
import { createCeltisHandle } from './celtis/celtisStage';
import { createZelkovaHandle } from './zelkova/zelkovaStage';
import { createGinkgoHandle } from './ginkgo/ginkgoStage';
import { createBischofiaHandle } from './bischofia/bischofiaStage';
import { createFraxinusHandle } from './fraxinus/fraxinusStage';
import { createKoelreuteriaHandle } from './koelreuteria/koelreuteriaStage';
import { createLigustrumHandle } from './ligustrum/ligustrumStage';
import { createPlatanusHandle } from './platanus/platanusStage';
import { createSalixHandle } from './salix/salixStage';
import { createSophoraHandle } from './sophora/sophoraStage';
import { createTriadicaHandle } from './triadica/triadicaStage';
import { createCedrusHandle } from './cedrus/cedrusStage';
import { createMetasequoiaHandle } from './metasequoia/metasequoiaStage';
import { createJuniperusHandle } from './juniperus/juniperusStage';
import { createBungeanaHandle } from './bungeana/bungeanaStage';
import { createKaizukaHandle } from './kaizuka/kaizukaStage';
import { createYedoensisHandle } from './yedoensis/yedoensisStage';
import { createCerasiferaHandle } from './cerasifera/cerasiferaStage';
import { createPersicaHandle } from './persica/persicaStage';
import { createMumeHandle } from './mume/mumeStage';
import { createSpectabilisHandle } from './spectabilis/spectabilisStage';
import { createMicromalusHandle } from './micromalus/micromalusStage';
import { createLagerstroemiaHandle } from './lagerstroemia/lagerstroemiaStage';
import { createOsmanthusHandle } from './osmanthus/osmanthusStage';
import { createEuonymusHandle } from './euonymus/euonymusStage';
import { createPittosporumHandle } from './pittosporum/pittosporumStage';
import { createViburnumHandle } from './viburnum/viburnumStage';
import { createNandinaHandle } from './nandina/nandinaStage';
import { createHibiscusHandle } from './hibiscus/hibiscusStage';
import { createRosaHandle } from './rosa/rosaStage';
import { createRhododendronHandle } from './rhododendron/rhododendronStage';
import { createCamelliaHandle } from './camellia/camelliaStage';
import { createCercisHandle } from './cercis/cercisStage';
import { createGardeniaHandle } from './gardenia/gardeniaStage';
import { createSyringaHandle } from './syringa/syringaStage';
import { createNeriumHandle } from './nerium/neriumStage';
import { createIrisHandle } from './iris/irisStage';
import { createHemerocallisHandle } from './hemerocallis/hemerocallisStage';
import { createOphiopogonHandle } from './ophiopogon/ophiopogonStage';
import { createHostaHandle } from './hosta/hostaStage';
import { createZephyranthesHandle } from './zephyranthes/zephyranthesStage';
import { createHylotelephiumHandle } from './hylotelephium/hylotelephiumStage';
import { createMiscanthusHandle } from './miscanthus/miscanthusStage';
import { createCoreopsisHandle } from './coreopsis/coreopsisStage';
import { createCosmosHandle } from './cosmos/cosmosStage';
import { createMosoHandle } from './moso/mosoStage';
import { createNigraHandle } from './nigra/nigraStage';
import { createMultiplexHandle } from './multiplex/multiplexStage';
import { createPropinquaHandle } from './propinqua/propinquaStage';
import { createVentricosaHandle } from './ventricosa/ventricosaStage';
import { createFortuneiHandle } from './fortunei/fortuneiStage';
import { createTree3aLeafMaterial, createTree3aBarkMaterial } from './tree3a/tree3aMaterials';
import { createCamphorLeafMaterial, createCamphorBarkMaterial } from './camphor/camphorMaterials';
import { createCeltisLeafMaterial, createCeltisBarkMaterial } from './celtis/celtisMaterials';
import { createZelkovaLeafMaterial, createZelkovaBarkMaterial } from './zelkova/zelkovaMaterials';
import { createGinkgoLeafMaterial, createGinkgoBarkMaterial } from './ginkgo/ginkgoMaterials';
import { createBischofiaLeafMaterial, createBischofiaBarkMaterial } from './bischofia/bischofiaMaterials';
import { createFraxinusLeafMaterial, createFraxinusBarkMaterial } from './fraxinus/fraxinusMaterials';
import { createKoelreuteriaLeafMaterial, createKoelreuteriaBarkMaterial } from './koelreuteria/koelreuteriaMaterials';
import { createLigustrumLeafMaterial, createLigustrumBarkMaterial } from './ligustrum/ligustrumMaterials';
import { createPlatanusLeafMaterial, createPlatanusBarkMaterial } from './platanus/platanusMaterials';
import { createSalixLeafMaterial, createSalixBarkMaterial } from './salix/salixMaterials';
import { createSophoraLeafMaterial, createSophoraBarkMaterial } from './sophora/sophoraMaterials';
import { createTriadicaLeafMaterial, createTriadicaBarkMaterial } from './triadica/triadicaMaterials';
import { createCedrusNeedleMaterial, createCedrusBarkMaterial } from './cedrus/cedrusMaterials';
import { createMetasequoiaNeedleMaterial, createMetasequoiaBarkMaterial } from './metasequoia/metasequoiaMaterials';
import { createJuniperusNeedleMaterial, createJuniperusBarkMaterial } from './juniperus/juniperusMaterials';
import { createBungeanaNeedleMaterial, createBungeanaBarkMaterial } from './bungeana/bungeanaMaterials';
import { createKaizukaNeedleMaterial, createKaizukaBarkMaterial } from './kaizuka/kaizukaMaterials';
import { createYedoensisCanopyMaterial, createYedoensisBarkMaterial } from './yedoensis/yedoensisMaterials';
import { createCerasiferaCanopyMaterial, createCerasiferaBarkMaterial } from './cerasifera/cerasiferaMaterials';
import { createPersicaCanopyMaterial, createPersicaBarkMaterial } from './persica/persicaMaterials';
import { createMumeCanopyMaterial, createMumeBarkMaterial } from './mume/mumeMaterials';
import { createSpectabilisCanopyMaterial, createSpectabilisBarkMaterial } from './spectabilis/spectabilisMaterials';
import { createMicromalusCanopyMaterial, createMicromalusBarkMaterial } from './micromalus/micromalusMaterials';
import { createLagerstroemiaCanopyMaterial, createLagerstroemiaBarkMaterial } from './lagerstroemia/lagerstroemiaMaterials';
import { createOsmanthusCanopyMaterial, createOsmanthusBarkMaterial } from './osmanthus/osmanthusMaterials';
import { createEuonymusCanopyMaterial, createEuonymusBarkMaterial } from './euonymus/euonymusMaterials';
import { createPittosporumCanopyMaterial, createPittosporumBarkMaterial } from './pittosporum/pittosporumMaterials';
import { createViburnumCanopyMaterial, createViburnumBarkMaterial } from './viburnum/viburnumMaterials';
import { createNandinaCanopyMaterial, createNandinaBarkMaterial } from './nandina/nandinaMaterials';
import { createHibiscusCanopyMaterial, createHibiscusBarkMaterial } from './hibiscus/hibiscusMaterials';
import { createRosaCanopyMaterial, createRosaBarkMaterial } from './rosa/rosaMaterials';
import { createRhododendronCanopyMaterial, createRhododendronBarkMaterial } from './rhododendron/rhododendronMaterials';
import { createCamelliaCanopyMaterial, createCamelliaBarkMaterial } from './camellia/camelliaMaterials';
import { createCercisCanopyMaterial, createCercisBarkMaterial } from './cercis/cercisMaterials';
import { createGardeniaCanopyMaterial, createGardeniaBarkMaterial } from './gardenia/gardeniaMaterials';
import { createSyringaCanopyMaterial, createSyringaBarkMaterial } from './syringa/syringaMaterials';
import { createNeriumCanopyMaterial, createNeriumBarkMaterial } from './nerium/neriumMaterials';
import { createIrisCanopyMaterial, createIrisScapeMaterial } from './iris/irisMaterials';
import { createHemerocallisCanopyMaterial, createHemerocallisScapeMaterial } from './hemerocallis/hemerocallisMaterials';
import { createOphiopogonCanopyMaterial, createOphiopogonScapeMaterial } from './ophiopogon/ophiopogonMaterials';
import { createHostaCanopyMaterial, createHostaScapeMaterial } from './hosta/hostaMaterials';
import { createZephyranthesCanopyMaterial, createZephyranthesScapeMaterial } from './zephyranthes/zephyranthesMaterials';
import { createHylotelephiumCanopyMaterial, createHylotelephiumScapeMaterial } from './hylotelephium/hylotelephiumMaterials';
import { createMiscanthusCanopyMaterial, createMiscanthusScapeMaterial } from './miscanthus/miscanthusMaterials';
import { createCoreopsisCanopyMaterial, createCoreopsisScapeMaterial } from './coreopsis/coreopsisMaterials';
import { createCosmosCanopyMaterial, createCosmosScapeMaterial } from './cosmos/cosmosMaterials';
import { createMosoCulmMaterial, createMosoLeafCardMaterial, createMosoMaterials } from './moso/mosoMaterials';
import { createNigraCulmMaterial, createNigraLeafCardMaterial, createNigraMaterials } from './nigra/nigraMaterials';
import { createMultiplexCulmMaterial, createMultiplexLeafCardMaterial, createMultiplexMaterials } from './multiplex/multiplexMaterials';
import { createPropinquaCulmMaterial, createPropinquaLeafCardMaterial, createPropinquaMaterials } from './propinqua/propinquaMaterials';
import { createVentricosaCulmMaterial, createVentricosaLeafCardMaterial, createVentricosaMaterials } from './ventricosa/ventricosaMaterials';
import { createFortuneiCulmMaterial, createFortuneiLeafCardMaterial, createFortuneiMaterials } from './fortunei/fortuneiMaterials';

// ── 行类型（canopyMaterial 三接口自 broadleafCanopyMaterials 迁入——消费面经 re-export 兼容）──

/** 风动参数（与该树种高中低档叶材质同公式同常数——逐数对账锁定） */
export interface BroadleafCanopyWindSpec {
  /** 整树缓摆高度归一尺度（1/树种锚高） */
  heightScale: number;
  /** 整树相位 hash：fract(sin(aSeed·K + C)·43758.5453) */
  swayPhaseK: number;
  swayPhaseC: number;
  /** 缓摆幅度（米） / 频率（rad/s） */
  swayAmplitude: number;
  swayFrequency: number;
  /** 快颤相位 hash：fract(sin((aSeed+aLeafRand)·K + C)·43758.5453) */
  flutterPhaseK: number;
  flutterPhaseC: number;
  /** 快颤幅度（米）/ 频率基值与跨度（rad/s） */
  flutterAmplitude: number;
  flutterFrequencyBase: number;
  flutterFrequencySpan: number;
}

/** aLeafRand 逐卡变奏参数（色相 / 明度 / 透光——同该树种叶材质公式同常数） */
export interface BroadleafCanopyVariationSpec {
  hueCold: readonly [number, number, number];
  hueWarm: readonly [number, number, number];
  hueK: number;
  hueC: number;
  lumaBase: number;
  lumaSpan: number;
  lumaK: number;
  lumaC: number;
  transBase: number;
  transSpan: number;
  transK: number;
  transC: number;
  /** 背光透射色（同该树种叶材质） */
  transColor: readonly [number, number, number];
  /** 透射峰值系数（同该树种叶材质） */
  transPeak: number;
}

/** 单树种 canopy 材质参数（几何面契约：树种级冠色不进几何属性） */
export interface BroadleafCanopySpeciesMaterialSpec {
  wind: BroadleafCanopyWindSpec;
  /** 树种级冠色（= 该树种叶材质构造色） */
  crownColor: number;
  /** 干柱色（= 该树种皮材质构造色——远景剪影读向） */
  trunkColor: number;
  variation: BroadleafCanopyVariationSpec;
}

/** 冠色卡覆写行（assetId → preset id → 行） */
export interface BroadleafCanopyCrownPreset {
  /** 冠卡基调色（= 该卡叶材质构造色——远近同源一致） */
  crownColor: number;
  /** 透射色覆写（可选；进 GLSL 字面量——填充即 card 键随卡分叉 = +1 program 显式选择） */
  transColor?: readonly [number, number, number];
  /** 透射峰值覆写（可选；进 GLSL 字面量——填充即 card 键随卡分叉） */
  transPeak?: number;
}

/** 树种 Low 档构建结果的结构消费面（各树种 XxxGeometryResult 结构兼容——只消费 geometry + 簇表） */
export interface SpeciesLowBuildResult {
  geometry: THREE.BufferGeometry;
  stats: { clusters: BroadleafClusterStatsRecord[] };
}

/** 取景依赖（结构类型——与各物种 XxxStageDeps 同构；bootstrap 注入 renderer 实件，测试可注桩） */
export interface SpeciesStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = 该资产 build；测试注桩 fake build） */
  build?: ProceduralBuild;
}

/** 单源表行：新物种接入 = 加一行（含物种身份注释），禁每物种远景/注册算法 */
export interface SpeciesRow {
  /** 资产 id（须与 *.asset.ts meta.id 一致——taxonomy/treeCanopyChain 双向对账锁） */
  readonly assetId: string;
  /** 形态族（taxonomy family——与 meta.taxonomy.family 对账锁） */
  readonly family: 'broadleaf' | 'conifer' | 'shrub' | 'herb' | 'bamboo';
  /** meta 色卡 id 序（与 meta.presets 逐 id 全等——assetColorPresets 整表锁） */
  readonly presets: readonly string[];
  /** canopy 链接入（← broadleafCanopyProxy CANOPY_SPECIES 行） */
  readonly canopy: {
    /** 8 槽 profile 表（conifer/shrub 行经 as 结构通道——profileForSeed 只索引不消费字段） */
    readonly profiles: readonly BroadleafShapeProfile[];
    /** 档位参数化构建（proxy 消费 'low'——收割簇场；测试参照消费 'mid'/'high'） */
    readonly build: (rng: () => number, profile: BroadleafShapeProfile, level: ProceduralLevel) => SpeciesLowBuildResult;
    /** 干柱轴竖直位（shrub 多干丛 groundShift 账目不变量的结构性保证） */
    readonly trunkVertical?: boolean;
    /** 测试锁位：Low 壳卡发射是否覆盖全簇表（'subset' = 隔簇抽取/花面壳——aLeafRand 对账走簇场散列重建分支） */
    readonly lowCardCoverage: 'all-clusters' | 'subset';
  };
  /**
   * **独立 canopy 表示源工厂（可选——非 BroadleafCanopyProxy 簇场通道物种的声明位，
   *  T030.1 毛竹首例）**：canopy 内容由物种私有工厂直出（毛竹 = buildMosoCanopy
   *  Geometry 秆线管 + 整丛叶幕壳 180 恒值——竹族丛内合并预算关键位〔裁定 5/6〕；
   *  簇场收割面结构性不适用：无 stats.clusters + 远档身份 = 5 秆线剪影非单干柱 +
   *  通用壳卡）。声明本位的行**不进 proxy 簇场接入表**（CANOPY_SPECIES 派生跳过
   *  ⇒ BROADLEAF_CANOPY_ASSET_IDS / BROADLEAF_CANOPY_MATERIAL_ASSET_IDS 不含
   *  本行——canopy 材质经物种工厂自带非 broadleafCanopyMaterials）；canopy 源请求
   *  路由至本工厂（CanopySourceCache 分流消费——registry 单源数据驱动，禁每物种
   *  Runtime 算法）。morphSeed = 槽路由完成后的形态种子（消费方传 morphSeedOf
   *  (assetId, slot)——工厂内部自做 morphSeed→profile 路由，与各资产 build 同口径）；
   *  preset = 已归一色卡 id（几何恒等的色层路由归物种工厂——毛竹双卡 culm 材质
   *  随卡分叉 / geometry 与深度跨卡共享〔D44 #3 同构〕）。
   */
  readonly independentCanopy?: (morphSeed: number, preset: string | undefined) => InstanceSource;
  /** canopy 材质参数（← broadleafCanopyMaterials 物种表行） */
  readonly canopyMaterial: BroadleafCanopySpeciesMaterialSpec;
  /** 种子级冠色覆写（← BROADLEAF_CANOPY_CROWN_PRESETS 行；无行物种省略——物种表 default 兜底） */
  readonly crownPresets?: Readonly<Record<string, Readonly<BroadleafCanopyCrownPreset>>>;
  /** DEV 出图面：window 句柄工厂（window 键 = `__<表键>`——API 面逐物种保持） */
  readonly stage: (deps: SpeciesStageDeps) => { dispose(): void };
  /** drift-lock 参照工厂（← materials 测试 SPECIES_LEAF/BARK 表；冠卡/皮卡对账消费） */
  readonly materials: {
    readonly leaf: () => THREE.MeshStandardMaterial;
    readonly bark: () => THREE.MeshStandardMaterial;
  };
  /** 测试锁位：快颤两档 mix 形态取档（字面量形态物种省略 = 0——windOf tier 缺省） */
  readonly flutterTier?: 0 | 1;
  /** 测试锁位：species 叶变奏形态（'sdf-node' = 逐 SDF 节点 hash——generic hueOf/luma 形态不匹配，独立 it 对账） */
  readonly variationForm: 'vleafrand' | 'sdf-node';
}

// ── 单源物种表（声明序 = 既有 CANOPY_SPECIES 序——BROADLEAF_CANOPY_ASSET_IDS / 材质表
//    同序断言 / treeCanopyChain TREES 序的既有锚；行内注释自原三表逐字迁入）──────────
export const SPECIES_REGISTRY = {
  tree3a: {
    assetId: 'asset_tree_3a',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: TREE3A_SHAPE_PROFILES, build: (rng, p, level) => buildTree3aGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.1333, swayPhaseK: 78.233, swayPhaseC: 1.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 51.171, flutterPhaseC: 4.7, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
      crownColor: 0x4e7c33,
      trunkColor: 0x5c534a,
      variation: { hueCold: [0.88, 1.0, 1.1], hueWarm: [1.1, 1.03, 0.82], hueK: 5.391, hueC: 0.23, lumaBase: 0.9, lumaSpan: 0.2, lumaK: 3.117, lumaC: 0.61, transBase: 0.45, transSpan: 0.55, transK: 7.717, transC: 0.44, transColor: [0.62, 0.94, 0.34], transPeak: 0.65 },

    },
    crownPresets: {
      autumn: {
        // 秋·黄褐（russet）冠卡（Spec §5「秋季叶色：转黄褐色后脱落」Verified [3]（Forestry
        // England）+ §6「秋黄褐（季节联动）」Verified [3][6] + form-b 老树秋色整树照 [6]
        // 沉稳暗端读向）——与 tree3aMaterials TREE3A_LEAF_PRESETS.autumn 基调**同源同值**
        //（#99792b：hue ≈42.5° 黄褐、R−G 32 入褐向、G−B 78、亮度 ≈121.7 暗于 platanus
        // 秋黄褐 #a88a44 一档——推导见该表注释）。
        crownColor: 0x99792b,
      },

    },
    stage: createTree3aHandle,
    materials: { leaf: createTree3aLeafMaterial, bark: createTree3aBarkMaterial },
    variationForm: 'vleafrand',
  },
  camphor: {
    assetId: 'asset_tree_camphor',
    family: 'broadleaf',
    presets: ['default'],
    canopy: {
      profiles: CAMPHOR_SHAPE_PROFILES, build: (rng, p, level) => buildCamphorGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.125, swayPhaseK: 79.193, swayPhaseC: 2.61, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 49.337, flutterPhaseC: 3.9, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
      crownColor: 0x33612e,
      trunkColor: 0x6e6352,
      variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.06, 1.03, 0.9], hueK: 4.723, hueC: 0.31, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.511, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.37, transColor: [0.46, 0.84, 0.36], transPeak: 0.22 },

    },
    stage: createCamphorHandle,
    materials: { leaf: createCamphorLeafMaterial, bark: createCamphorBarkMaterial },
    variationForm: 'vleafrand',
  },
  celtis: {
    assetId: 'asset_tree_celtis',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: CELTIS_SHAPE_PROFILES, build: (rng, p, level) => buildCeltisGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.1333, swayPhaseK: 78.233, swayPhaseC: 1.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 51.171, flutterPhaseC: 4.7, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
      crownColor: 0x5a8340,
      trunkColor: 0x7a746a,
      variation: { hueCold: [0.92, 1.0, 1.06], hueWarm: [1.1, 1.04, 0.84], hueK: 5.391, hueC: 0.23, lumaBase: 0.9, lumaSpan: 0.2, lumaK: 3.117, lumaC: 0.61, transBase: 0.55, transSpan: 0.45, transK: 7.717, transC: 0.44, transColor: [0.58, 0.9, 0.38], transPeak: 0.3 },

    },
    crownPresets: {
      autumn: {
        // 秋·黄冠卡（Spec §6「秋黄至橙色（OSU "yellow leaf fall color" + 温州秋色照片
        // 黄橙棕）后脱落」Verified [5][6]——黄主相读向，橙端不入基色）——与 celtisMaterials
        // CELTIS_LEAF_PRESETS.autumn 基调**同源同值**（#b89c38：hue ≈46.9° 黄主相、R−G 28
        // 不入橙红、G−B 100、亮度 ≈153 亮于 platanus 黄褐、深于 sophora 秋金 #c4a83a 一档
        // ——推导见该表注释）。
        crownColor: 0xb89c38,
      },

    },
    stage: createCeltisHandle,
    materials: { leaf: createCeltisLeafMaterial, bark: createCeltisBarkMaterial },
    variationForm: 'vleafrand',
  },
  zelkova: {
    assetId: 'asset_tree_zelkova',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: ZELKOVA_SHAPE_PROFILES, build: (rng, p, level) => buildZelkovaGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.125, swayPhaseK: 77.669, swayPhaseC: 1.94, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 53.419, flutterPhaseC: 2.8, flutterAmplitude: 0.008, flutterFrequencyBase: 16, flutterFrequencySpan: 9 },
      crownColor: 0x3e6c2c,
      trunkColor: 0x787c72,
      variation: { hueCold: [0.93, 1.0, 1.05], hueWarm: [1.07, 1.03, 0.91], hueK: 6.147, hueC: 0.17, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.213, lumaC: 0.42, transBase: 0.55, transSpan: 0.45, transK: 9.133, transC: 0.29, transColor: [0.6, 0.92, 0.34], transPeak: 0.4 },

    },
    crownPresets: {
      autumn: {
        // 秋·橙-铜橙冠卡（Spec §6「秋色联动：OSU 秋色变幅宽——黄、黄/橙铜、橙、红、红紫 +
        // 11 月双样木主体橙-橙红 60–70% + 色系以橙-铜橙-红为主，非朴树的黄-橙」Verified
        // [7][8]——主相橙-铜橙读向）——与 zelkovaMaterials ZELKOVA_LEAF_PRESETS.autumn 基调
        // **同源同值**（#c4804a：hue ≈26.6° 橙-铜橙、R−G 68 强橙向、G−B 54、亮度 ≈142——
        // 推导见该表注释；变幅宽/残绿不可表达记档同源）。
        crownColor: 0xc4804a,
      },

    },
    stage: createZelkovaHandle,
    materials: { leaf: createZelkovaLeafMaterial, bark: createZelkovaBarkMaterial },
    variationForm: 'vleafrand',
  },
  ginkgo: {
    assetId: 'asset_tree_ginkgo',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: GINKGO_SHAPE_PROFILES, build: (rng, p, level) => buildGinkgoGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.125, swayPhaseK: 82.537, swayPhaseC: 3.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 58.219, flutterPhaseC: 5.1, flutterAmplitude: 0.013, flutterFrequencyBase: 10, flutterFrequencySpan: 7 },
      crownColor: 0x8ab45d,
      trunkColor: 0x6b665c,
      variation: { hueCold: [0.94, 1.0, 1.03], hueWarm: [1.08, 1.05, 0.88], hueK: 5.871, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.917, lumaC: 0.37, transBase: 0.55, transSpan: 0.45, transK: 8.913, transC: 0.33, transColor: [0.66, 0.95, 0.38], transPeak: 0.34 },

    },
    crownPresets: {
      autumn: {
        // 秋·金黄冠卡（Spec §6 五源交叉：FRPS「秋季落叶前变为黄色」/ FOC "bright yellow" /
        // Wikipedia "deep saffron yellow" / OSU "bright yellow to gold" / NC "golden yellow" +
        // fall 样木「≈90%+ 纯金黄、<10% 残绿、无橙红混入」[1][2][4][5][6][7]）——与
        // ginkgoMaterials GINKGO_LEAF_PRESETS.autumn 基调**同源同值**（#d4b737：hue ≈48.9°
        // 金黄、R−G 29 不入橙红、亮度 > 夏相——推导见该表注释）：远景冠色块与近景叶基调
        // 一致是档间身份一致的色面；远景不随卡会破所见即所得（秋银杏拉远变绿）。
        crownColor: 0xd4b737,
      },

    },
    stage: createGinkgoHandle,
    materials: { leaf: createGinkgoLeafMaterial, bark: createGinkgoBarkMaterial },
    variationForm: 'vleafrand',
  },
  bischofia: {
    assetId: 'asset_tree_bischofia',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: BISCHOFIA_SHAPE_PROFILES, build: (rng, p, level) => buildBischofiaGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.1011, swayPhaseK: 88.217, swayPhaseC: 6.8, swayAmplitude: 0.04, swayFrequency: 1.15, flutterPhaseK: 65.443, flutterPhaseC: 8.9, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
      crownColor: 0x517c35,
      trunkColor: 0x675a4b,
      variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.55, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.57, transColor: [0.55, 0.89, 0.34], transPeak: 0.31 },

    },
    crownPresets: {
      autumn: {
        // 秋·红-红橙冠卡（Spec @1.1 增量节主相读向裁决：红相（红-红橙）为园艺/期刊主流
        // 峰值读向——[8]《浙江农林大学学报》2014 表 4「红」+ 时序窗口「11月中旬-12月上旬」
        // + [9] 百度百科园艺「秋叶转红，艳丽夺目」+ [10] 浦东发布「转变为红色」+ [11] 江苏网
        // 「红橙明艳」四源 Verified + iNat [12] autumn-c/c2 杭州 12-07 双帧红相直证；
        // 1.0 照片「黄主导」重定位为 11 月中旬变色中段过渡态不作卡基调）——与
        // bischofiaMaterials BISCHOFIA_LEAF_PRESETS.autumn 基调**同源同值**（#c57551：
        // hue ≈18.6° 红橙端、R−G 80、G−B 36、亮度 ≈136.8 中亮；与乌桕猩红 #c65e3e 三轴
        // 分离〔hue/R−G/亮度〕——推导见该表注释；个体差异/内膛滞绿/黄绿过渡不可表达
        // 记档同源）。
        crownColor: 0xc57551,
      },

    },
    stage: createBischofiaHandle,
    materials: { leaf: createBischofiaLeafMaterial, bark: createBischofiaBarkMaterial },
    variationForm: 'vleafrand',
  },
  fraxinus: {
    assetId: 'asset_tree_fraxinus',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: FRAXINUS_SHAPE_PROFILES, build: (rng, p, level) => buildFraxinusGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.09526, swayPhaseK: 93.847, swayPhaseC: 5.7, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 70.913, flutterPhaseC: 6.4, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
      crownColor: 0x548840,
      trunkColor: 0x7a746b,
      variation: { hueCold: [0.95, 1.0, 1.02], hueWarm: [1.05, 1.04, 0.94], hueK: 7.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.619, lumaC: 0.57, transBase: 0.55, transSpan: 0.45, transK: 7.913, transC: 0.63, transColor: [0.54, 0.9, 0.36], transPeak: 0.318 },

    },
    crownPresets: {
      autumn: {
        // 秋·金黄冠卡（Spec 1.1 增量节：百度百科「秋叶金黄」定性 [13] + autumn-b 张家口
        // 金黄 hue 40–60° 直证 [15] + form-b/c 韩国早秋黄化 [12]——主相金黄 45–55°、
        // 中饱和中-中亮；盛末褐黄 25–45° 末端不入主相记档）——与 fraxinusMaterials
        // FRAXINUS_LEAF_PRESETS.autumn 基调**同源同值**（#c8af3c：hue ≈49.3° 金黄、
        // R−G 25 不入橙、G−B 115、亮度 ≈169.4 亮半档于 sophora 秋金 #c4a83a——推导见
        // 该表注释）。
        crownColor: 0xc8af3c,
      },

    },
    stage: createFraxinusHandle,
    materials: { leaf: createFraxinusLeafMaterial, bark: createFraxinusBarkMaterial },
    variationForm: 'vleafrand',
  },
  koelreuteria: {
    assetId: 'asset_tree_koelreuteria',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: KOELREUTERIA_SHAPE_PROFILES, build: (rng, p, level) => buildKoelreuteriaGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.1015, swayPhaseK: 84.913, swayPhaseC: 5.3, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 61.157, flutterPhaseC: 7.8, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
      crownColor: 0x527d37,
      trunkColor: 0x90928a,
      variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.55, 0.9, 0.35], transPeak: 0.32 },

    },
    crownPresets: {
      autumn: {
        // 秋·金黄冠卡（NC "almost transparent yellow in fall" / "clear, golden yellow" [9] +
        // wiki "green turns yellow in fall" [8]——亮端读向、更亮更淡于银杏）——与
        // koelreuteriaMaterials KOE_LEAF_PRESETS.autumn 基调**同源同值**（#d0bc46：
        // hue ≈51.3° 淡金黄、R−G 20 不入橙、亮度 ≈181 亮于银杏 #d4b737——推导见该表注释）。
        crownColor: 0xd0bc46,
      },

    },
    stage: createKoelreuteriaHandle,
    materials: { leaf: createKoelreuteriaLeafMaterial, bark: createKoelreuteriaBarkMaterial },
    variationForm: 'vleafrand',
  },
  ligustrum: {
    assetId: 'asset_tree_ligustrum',
    family: 'broadleaf',
    presets: ['default'],
    canopy: {
      profiles: LIGUSTRUM_SHAPE_PROFILES, build: (rng, p, level) => buildLigustrumGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.11896, swayPhaseK: 96.441, swayPhaseC: 4.8, swayAmplitude: 0.044, swayFrequency: 1.15, flutterPhaseK: 73.521, flutterPhaseC: 5.6, flutterAmplitude: 0.011, flutterFrequencyBase: 12, flutterFrequencySpan: 7 },
      crownColor: 0x31592c,
      trunkColor: 0x7b776f,
      variation: { hueCold: [0.94, 1.0, 1.05], hueWarm: [1.06, 1.03, 0.9], hueK: 6.723, hueC: 0.27, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.911, lumaC: 0.55, transBase: 0.55, transSpan: 0.45, transK: 8.917, transC: 0.43, transColor: [0.47, 0.83, 0.35], transPeak: 0.21 },

    },
    stage: createLigustrumHandle,
    materials: { leaf: createLigustrumLeafMaterial, bark: createLigustrumBarkMaterial },
    variationForm: 'vleafrand',
  },
  platanus: {
    assetId: 'asset_tree_platanus',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: PLATANUS_SHAPE_PROFILES, build: (rng, p, level) => buildPlatanusGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.0833, swayPhaseK: 81.273, swayPhaseC: 4.15, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 57.431, flutterPhaseC: 6.2, flutterAmplitude: 0.015, flutterFrequencyBase: 8, flutterFrequencySpan: 6 },
      crownColor: 0x527e39,
      trunkColor: 0x787e6f,
      variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.07, 1.04, 0.9], hueK: 6.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.883, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.56, 0.9, 0.36], transPeak: 0.28 },

    },
    crownPresets: {
      autumn: {
        // 秋·黄褐冠卡（NC "Fall color yellow-brown" Verified [7] + form-c 黄褐秋末相第三眼
        // 判读——Spec §6 终审记档 6 补强；观感平庸黄褐读向）——与 platanusMaterials
        // PLATANUS_LEAF_PRESETS.autumn 基调**同源同值**（#a88a44：hue ≈42° 黄褐、R−G 30
        // 入褐向、G−B 70 中弱黄向、亮度 ≈139 暗于银杏秋金——推导见该表注释）。
        crownColor: 0xa88a44,
      },

    },
    stage: createPlatanusHandle,
    materials: { leaf: createPlatanusLeafMaterial, bark: createPlatanusBarkMaterial },
    variationForm: 'vleafrand',
  },
  salix: {
    assetId: 'asset_tree_salix',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: SALIX_SHAPE_PROFILES, build: (rng, p, level) => buildSalixGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.10172, swayPhaseK: 98.127, swayPhaseC: 5.2, swayAmplitude: 0.052, swayFrequency: 0.92, flutterPhaseK: 76.317, flutterPhaseC: 6.1, flutterAmplitude: 0.009, flutterFrequencyBase: 17, flutterFrequencySpan: 9 },
      crownColor: 0x47782d,
      trunkColor: 0x56534d,
      variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.08, 1.05, 0.9], hueK: 6.913, hueC: 0.21, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.117, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 8.517, transC: 0.39, transColor: [0.62, 0.93, 0.33], transPeak: 0.44 },

    },
    crownPresets: {
      autumn: {
        // 秋·黄绿冠卡（Spec 1.1 增量节：NC "greenish-yellow or sometimes golden yellow"
        // [7] 主相黄绿——"sometimes golden yellow" 弱频度无照片直证不采 + 长江三点
        // 11 月末 95%+ 绿零星黄绿 75–85° [9]——弱秋色晚相变体记档）——与 salixMaterials
        // SALIX_LEAF_PRESETS.autumn 基调**同源同值**（#789632：hue ≈78.0° 黄绿、R<G
        // 绿向主导、G−B 100、亮度 ≈129.6 亮于夏相——推导见该表注释）。
        crownColor: 0x789632,
      },

    },
    stage: createSalixHandle,
    materials: { leaf: createSalixLeafMaterial, bark: createSalixBarkMaterial },
    variationForm: 'vleafrand',
  },
  sophora: {
    assetId: 'asset_tree_sophora',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: SOPHORA_SHAPE_PROFILES, build: (rng, p, level) => buildSophoraGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.0967, swayPhaseK: 91.523, swayPhaseC: 4.9, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 68.137, flutterPhaseC: 7.3, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
      crownColor: 0x568a3e,
      trunkColor: 0x6d675d,
      variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.56, 0.92, 0.38], transPeak: 0.325 },

    },
    crownPresets: {
      autumn: {
        // 秋·金黄冠卡（NC "fall color Gold/Yellow, short-lived" Verified [4]——单源权威，
        // 024.2 立项裁定建卡；Gold 深于栾一档）——与 sophoraMaterials SOPHORA_LEAF_PRESETS.
        // autumn 基调**同源同值**（#c4a83a：hue ≈47.8° 金黄、R−G 28、G−B 110、亮度 ≈164
        // 深于栾 #d0bc46——推导见该表注释）。
        crownColor: 0xc4a83a,
      },

    },
    stage: createSophoraHandle,
    materials: { leaf: createSophoraLeafMaterial, bark: createSophoraBarkMaterial },
    variationForm: 'vleafrand',
  },
  triadica: {
    assetId: 'asset_tree_triadica',
    family: 'broadleaf',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: TRIADICA_SHAPE_PROFILES, build: (rng, p, level) => buildTriadicaGeometry(rng, p, level) ,
      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      wind: { heightScale: 0.1053, swayPhaseK: 86.531, swayPhaseC: 3.4, swayAmplitude: 0.044, swayFrequency: 1.15, flutterPhaseK: 63.917, flutterPhaseC: 5.1, flutterAmplitude: 0.012, flutterFrequencyBase: 11, flutterFrequencySpan: 7 },
      crownColor: 0x507c34,
      trunkColor: 0x6f6a62,
      variation: { hueCold: [0.94, 1.0, 1.05], hueWarm: [1.07, 1.04, 0.9], hueK: 6.317, hueC: 0.37, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.117, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.55, 0.91, 0.34], transPeak: 0.33 },

    },
    crownPresets: {
      autumn: {
        // 秋·绯红冠卡（NC "turn an attractive bright red in the fall" + 色域 Red/Burgundy
        // Verified [5] + wiki "bright yellows, oranges, purples and reds" [6] + autumn-a
        // 红族 ~55–60% 主导色占比 Inferred [7]——多色并存/垂直分带不可表达记档）——与
        // triadicaMaterials TRIADICA_LEAF_PRESETS.autumn 基调**同源同值**（#c65e3e：
        // hue ≈14.1° 猩红-红橙、R−G 104 强红向、亮度 ≈121——推导见该表注释）。
        crownColor: 0xc65e3e,
      },

    },
    stage: createTriadicaHandle,
    materials: { leaf: createTriadicaLeafMaterial, bark: createTriadicaBarkMaterial },
    variationForm: 'vleafrand',
  },
    // conifer 首例行（T012.1 Step 3c——数据驱动接入，算法体零改动）：CEDRUS_SHAPE_PROFILES
    // 为 ConiferShapeProfile（针叶族契约，D37.2），profiles 字段的 BroadleafShapeProfile 类型
    // 在本表 = proxy 槽位路由的结构通道（profileForSeed 只索引不消费字段）；双重 cast 为
    // 类型面适配（族契约不相交），运行时传出的 profile 引用即 CEDRUS_SHAPE_PROFILES[slot]
    // 原件，直喂 buildCedrusGeometry Low 档（stats.clusters 已按 BroadleafClusterRecord 扁平
    // 形态兼容产出，Low 壳卡底边在簇心 / Y 域取全簇表——harvest 派生假设逐项成立）
  cedrus: {
    assetId: 'asset_tree_cedrus',
    family: 'conifer',
    presets: ['default'],
    canopy: {
      profiles: CEDRUS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildCedrusGeometry(rng, p as unknown as ConiferShapeProfile, level),

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // conifer 首例行（T012.1 Step 3c——逐数转录 cedrusMaterials CEDRUS_WIND / CEDRUS_NEEDLE_
      // HEAD / TRANSLUCENCY，drift-lock 见 broadleafCanopyMaterials.test）：风动三成分 → proxy
      // 两槽的远距退化映射——sway 槽 = 成分① 整层低频慢摆（0.35Hz=2.1991 rad/s × 幅 0.025m，
      // 语义同源逐数转录）；flutter 槽 = 成分② 层缘垂帘/针簇高频颤（2.4Hz=15.0796 × 幅 0.05，
      // 常频率——span 0 = cedrus 快颤无相位调频项，canopy 公式 0 系数退化逐位一致）；成分③
      // 顶梢摆幅（0.9Hz × 0.09m，上 1/4 渐尖区门控）= 近景身份读向（cedrusMaterials「顶梢专路
      // 下垂点头——近景身份读向」），§六远景不保留面——记档不入槽（proxy H² 顶部权重已集中
      // 冠顶运动）。相位 hash 103.719/4.2 与 81.447/6.8、高度锚 1/16.5=0.06061 逐数同源；
      // sway 相位-高度耦合系数（近景 1.2 vs proxy 固定 1.4）= proxy 公式结构性简化记档。
      // 冠色 0x6b8273 = 针叶构造色 sun/shade 严格中点（三处同源之一，default 覆写行同值）。
      wind: { heightScale: 0.06061, swayPhaseK: 103.719, swayPhaseC: 4.2, swayAmplitude: 0.025, swayFrequency: 2.1991, flutterPhaseK: 81.447, flutterPhaseC: 6.8, flutterAmplitude: 0.05, flutterFrequencyBase: 15.0796, flutterFrequencySpan: 0 },
      crownColor: 0x6b8273,
      trunkColor: 0x555049,
      variation: { hueCold: [0.95, 1.0, 1.02], hueWarm: [1.05, 1.03, 0.92], hueK: 5.913, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.719, lumaC: 0.57, transBase: 0.55, transSpan: 0.45, transK: 9.117, transC: 0.47, transColor: [0.6, 0.92, 0.46], transPeak: 0.38 },

    },
    crownPresets: {
      default: {
        // 雪松 default 冠卡（T012.1 Step 3a 先锁色，Step 3c 物种表行已回填——drift-lock
        // 测试随之覆盖 cedrus；default 覆写值 = 物种表 crownColor 同值 0x6b8273，命中与
        // 未命中行为逐位一致）：常绿 default 单卡终态：FRPS「终年常绿」+ NC evergreen 无
        // 秋色字段〔阴性〕+ 冬季三点照片直证，全年叶色稳定无季相卡）。冠色 = 灰绿-蓝绿
        // 中调（Spec §5 叶色身份）**三处同源**之一（cedrusMaterials 针叶构造色 sun
        // 0x9db3a6 / shade 0x39503f 严格中点 ↔ meta presets swatch #6b8273 ↔ 本行——
        // 合并阶段自工程初值 0x6b8a72 ΔG 8 回写，T024 swatch = 叶构造色同源纪律）。
        crownColor: 0x6b8273,
      },

    },
    stage: createCedrusHandle,
    materials: { leaf: createCedrusNeedleMaterial, bark: createCedrusBarkMaterial },
    variationForm: 'vleafrand',
  },
    // conifer 转正例行（T012.2 Step 3c——数据驱动接入同 cedrus 先例，算法体零改动）：
    // METASEQUOIA_SHAPE_PROFILES 为 ConiferShapeProfile（族契约定稿例——本任务转正），
    // 双重 cast 语义同上（profileForSeed 只路由不消费）；运行时传出 profile 引用即
    // METASEQUOIA_SHAPE_PROFILES[slot] 原件直喂 buildMetasequoiaGeometry Low 档
    //（stats.clusters 同 BroadleafClusterRecord 扁平形态产出 { level, attach*, c*, radius,
    // dir* }——harvest 派生假设逐项成立；Low 壳卡为隔簇抽取单卡〔stride 3——簇位量级
    // 2500+ 的预算适配〕，canopy 卡直接派生全簇表不受其影响）
  metasequoia: {
    assetId: 'asset_tree_metasequoia',
    family: 'conifer',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: METASEQUOIA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildMetasequoiaGeometry(rng, p as unknown as ConiferShapeProfile, level),

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // conifer 转正例行（T012.2 Step 3c——逐数转录 metasequoiaMaterials METASEQUOIA_WIND /
      // NEEDLE_HEAD / TRANSLUCENCY，drift-lock 见 broadleafCanopyMaterials.test）：风动**两成分
      // → 两槽直录**（vs cedrus 三成分退化映射——水杉无顶梢成分〔windLeader* 零占位，leader
      // 通直无点头——族内可选·雪松消费位〕，无需退化记档）：sway 槽 = 成分① 整冠低频小幅摆
      //（windTierFrequency 0.32Hz = 2.0106 rad/s × windTierAmplitude 0.018m——密尖塔冠 + 通直
      // 骨干）；flutter 槽 = 成分② 末级羽枝高频细颤主成分（windFringeFrequency 2.6Hz =
      // 16.3363 rad/s——family 快颤链 9–23 内带 × windFringeAmplitude 0.055m，常频率——span 0
      // = 水杉快颤无相位调频项，canopy 公式 0 系数退化逐位一致〔与 cedrus 同型〕）。相位 hash
      // 107.317/5.7 与 84.931/7.9（与先例相位流去相关）、高度锚 1/20 = 0.05（GLSL 注入
      // 0.05000 五位小数口径 = METASEQUOIA_TREE_HEIGHT_NOMINAL slot-0 totalHeight 同源）
      // 逐数同源；sway 相位-高度耦合系数（近景 1.2 vs proxy 固定 1.4）= proxy 公式结构性简化
      // 记档（与 cedrus 同位）。冠色 0x8ab65a = 羽卡构造色 default 行（= needleColorSun——
      // 阳端锚定，三处同源之一：meta swatch ↔ 羽卡构造色 ↔ CROWN_PRESETS default 行）；皮色
      // 0x7a5138 = 皮构造色（红褐-桂皮棕 barkBaseColor）。
      wind: { heightScale: 0.05, swayPhaseK: 107.317, swayPhaseC: 5.7, swayAmplitude: 0.018, swayFrequency: 2.0106, flutterPhaseK: 84.931, flutterPhaseC: 7.9, flutterAmplitude: 0.055, flutterFrequencyBase: 16.3363, flutterFrequencySpan: 0 },
      crownColor: 0x8ab65a,
      trunkColor: 0x7a5138,
      variation: { hueCold: [0.97, 1.0, 1.02], hueWarm: [1.04, 1.03, 0.94], hueK: 5.917, hueC: 0.27, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.613, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 9.317, transC: 0.43, transColor: [0.72, 0.94, 0.38], transPeak: 0.46 },

    },
    crownPresets: {
      default: {
        // 水杉 default 冠卡（T012.2 Step 3a 先锁色——沿 cedrus inert 锚先例；**物种表行
        // 随 metasequoiaMaterials 合并阶段落地回填**，drift-lock 测试随之覆盖）：主语境
        // 9 月末**亮黄绿**（Spec §5.2 s04 Pisa 2024-09-30 Observed 实证 + FoC
        // "yellowish green" Verified——default 卡时点锚）。冠色 0x8ab65a = **三处同源**
        // 之一（meta presets swatch #8ab65a ↔ metasequoiaMaterials 羽卡构造色中心〔3b
        // 对齐，冻结接口〕↔ 本行——swatch = needleColorSun 同值亮黄绿端中心，T024 纪律）。
        crownColor: 0x8ab65a,
      },
      autumn: {
        // 水杉 autumn 冠卡（落叶杉类秋相——012.2 待裁决位 4 + Spec §5.2 四源：FoC
        // "turning orange or red" / MoBot "red-bronze" / NC "brownish copper" / Wiki
        // "foxy reddish brown" 措辞中值偏红褐 + s10 10-26 锈橙/琥珀约半 Observed〔峰值
        // 转色中、顶部先染、冠仍满〕）。冠色 0xa55d2c = 锈橙 0xc07632 × 红褐 0x8b4526
        // 中值（hue ≈22° 锈橙红褐、暗于 zelkova 橙铜 / triadica 绯红的秋末深调）——与
        // metasequoiaMaterials autumn 卡基调**同源同值**（远景冠色块与近景羽卡基调一致
        // = 档间身份一致的色面；远景不随卡会破所见即所得）。
        crownColor: 0xa55d2c,
      },

    },
    stage: createMetasequoiaHandle,
    materials: { leaf: createMetasequoiaNeedleMaterial, bark: createMetasequoiaBarkMaterial },
    variationForm: 'vleafrand',
  },
    // conifer 第三例行（T012.3 Step 3c——数据驱动接入同两先例，算法体零改动）：
    // JUNIPERUS_SHAPE_PROFILES 为 ConiferShapeProfile（契约定稿 80 位增量消费例），双重
    // cast 语义同上（profileForSeed 只路由不消费）；运行时传出 profile 引用即
    // JUNIPERUS_SHAPE_PROFILES[slot] 原件直喂 buildJuniperusGeometry Low 档（stats.clusters
    // 同 BroadleafClusterRecord 扁平形态产出 { level, attach*, c*, radius, dir* }——harvest
    // 派生假设逐项成立；Low 壳卡为隔簇抽取单卡〔stride 5——绳簇位量级 5000+ 的预算适配，
    // vs 水杉 stride 3 的 2500+〕，canopy 卡直接派生全簇表不受其影响；浆果卡入皮组
    // 〔组 0〕不进簇场——canopy 无果同口径〔果串 Low 本就不发射果的族内同判〕）
  juniperus: {
    assetId: 'asset_tree_juniperus',
    family: 'conifer',
    presets: ['default'],
    canopy: {
      profiles: JUNIPERUS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildJuniperusGeometry(rng, p as unknown as ConiferShapeProfile, level),

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // conifer 第三例行（T012.3 Step 3c——逐数转录 juniperusMaterials JUNIPERUS_WIND /
      // NEEDLE_HEAD / TRANSLUCENCY，drift-lock 见 broadleafCanopyMaterials.test）：风动
      // **两成分直录两槽**（同 metasequoia——圆柏无顶梢成分〔windLeader* 零占位，主干
      // 通直无点头第三例〕，无需退化记档）：sway 槽 = 成分① 整冠低频小幅摆**主成分**
      //（windTierFrequency 0.30Hz = 1.8850 rad/s × windTierAmplitude 0.022m——密实圆柱/
      // 卵圆质量冠读向）；flutter 槽 = 成分② 末级鳞枝细幅微颤（windFringeFrequency
      // 1.9Hz = 11.9381 rad/s——family 快颤链 9–23 内带 × windFringeAmplitude 0.018m，
      // 幅度频率均低于水杉羽状〔硬质密质读向〕，常频率——span 0 = 圆柏快颤无相位调频项，
      // canopy 公式 0 系数退化逐位一致〔与 cedrus/metasequoia 同型〕）。相位 hash
      // 111.413/6.3 与 88.523/8.4（与先例相位流去相关）、高度锚 1/8 = 0.125（GLSL 注入
      // 0.12500 五位小数口径 = JUNIPERUS_TREE_HEIGHT_NOMINAL slot-0 totalHeight 8 同源
      //——6–10m 级锚同步轮）逐数同源；sway 相位-高度耦合系数（近景 1.2 vs proxy 固定
      // 1.4）= proxy 公式结构性简化记档（与两先例同位）。冠色 0x4a5d47 = 绳卡构造色
      // needleColorSun 0x64785e / needleColorShade 0x2f4230 **严格中点**（cedrus 常绿
      // 构造中点式——三处同源之一：meta presets swatch #4a5d47 ↔ juniperusMaterials
      // 绳卡构造色 ↔ CROWN_PRESETS default 行；覆写值 = 物种表同值，default 命中与未
      // 命中行为逐位一致）；皮色 0x595955 = 皮构造色（barkBaseColor 深灰——FRPS「树皮
      // 深灰色，纵裂，成条片开裂」第 16 语言基调）。
      wind: { heightScale: 0.125, swayPhaseK: 111.413, swayPhaseC: 6.3, swayAmplitude: 0.022, swayFrequency: 1.885, flutterPhaseK: 88.523, flutterPhaseC: 8.4, flutterAmplitude: 0.018, flutterFrequencyBase: 11.9381, flutterFrequencySpan: 0 },
      crownColor: 0x4a5d47,
      trunkColor: 0x595955,
      variation: { hueCold: [0.96, 1.0, 1.03], hueWarm: [1.04, 1.03, 0.94], hueK: 5.913, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.719, lumaC: 0.57, transBase: 0.55, transSpan: 0.45, transK: 9.117, transC: 0.47, transColor: [0.42, 0.7, 0.48], transPeak: 0.28 },

    },
    crownPresets: {
      default: {
        // 圆柏 default 冠卡（T012.3 Step 3a 先锁色——沿 cedrus 常绿单卡 inert 锚先例；
        // **物种表行随 3c 合并阶段落地回填**〔沿 cedrus/metasequoia 接线先例〕，
        // drift-lock 测试随之覆盖）：常绿 default 单卡终态（012.3 待裁决位 4——常绿
        // 无季相证据不建卡：FRPS/FoC/NC 三源无秋色语句〔阴性〕+「deep green」全年稳定
        // 〔NC Verified〕）。冠色 0x4a5d47 = **深绿-暗绿带灰蓝霜调**（Spec §5.1
        // Verified+Observed——「密实无层冠体 + 深绿-蓝绿灰色调」远景第一读向）=
        // needleColorSun 0x64785e / needleColorShade 0x2f4230 **严格中点**（cedrus
        // 常绿构造中点式——阳灰绿亮/荫深绿暗受光 ramp 的中距积分读向）——**三处同源**
        // 之一（meta presets swatch #4a5d47 ↔ juniperusMaterials 绳卡构造色 0x4a5d47
        // 〔3b 已同值交付〕↔ 本行，T024 纪律）。
        crownColor: 0x4a5d47,
      },

    },
    stage: createJuniperusHandle,
    materials: { leaf: createJuniperusNeedleMaterial, bark: createJuniperusBarkMaterial },
    variationForm: 'vleafrand',
  },
    // conifer 第四例行（T012.4 Step 3c——数据驱动接入同三先例，算法体零改动）：
    // BUNGEANA_SHAPE_PROFILES 为 ConiferShapeProfile（契约定稿 80 位增量消费第四例），
    // 双重 cast 语义同上（profileForSeed 只路由不消费）；运行时传出 profile 引用即
    // BUNGEANA_SHAPE_PROFILES[slot] 原件直喂 buildBungeanaGeometry Low 档（stats.
    // clusters 同 BroadleafClusterRecord 扁平形态产出 { level, attach*, c*, radius,
    // dir* }——harvest 派生假设逐项成立；Low 壳卡为隔簇抽取单卡〔stride 5——束簇位
    // 量级 5000+ 的预算适配，与 juniperus 同值；束卡 = 卡单元 2 tri〕，canopy 卡直接
    // 派生全簇表不受其影响；果卡入皮组〔组 0〕不进簇场——canopy 无果同口径〔Mid/
    // Low 果省略的族内同判，近景点彩级非身份信号〕；开张卵圆/伞形平顶冠 = 柱/卵
    // 参数化外推零改动——待裁决位 3「预期零改动」成立，无公共能力变化）
  bungeana: {
    assetId: 'asset_tree_bungeana',
    family: 'conifer',
    presets: ['default'],
    canopy: {
      profiles: BUNGEANA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildBungeanaGeometry(rng, p as unknown as ConiferShapeProfile, level),

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // conifer 第四例行（T012.4 Step 3c——逐数转录 bungeanaMaterials BUNGEANA_WIND /
      // needleHead / NEEDLE_TRANSLUCENCY，drift-lock 见 broadleafCanopyMaterials.test）：
      // 风动**两成分直录两槽**（同 metasequoia/juniperus——白皮松无顶梢成分〔windLeader*
      // 零占位，主干直立刚硬无点头第三例〕，无需退化记档）：sway 槽 = 成分① 整冠低频
      // 慢摆（windTierFrequency 0.30Hz = 1.8850 rad/s × windTierAmplitude 0.02m——细长
      // 斜展枝整冠质量体读向）；flutter 槽 = 成分② 末级枝/束高频小幅颤
      //（windFringeFrequency 2.4Hz = 15.0796 rad/s——family 快颤链 9–23 内带 ×
      // windFringeAmplitude 0.014m，**频 > 圆柏鳞枝 1.9Hz / 幅 < 其 0.018——硬针束
      // 惯量小读向**，常频率——span 0 = 白皮松快颤无相位调频项，canopy 公式 0 系数
      // 退化逐位一致〔与三先例同型〕）。相位 hash 95.137/5.7 与 72.311/7.9（与先例
      // 相位流去相关）、高度锚 1/11.5 = 0.08696（GLSL 注入 0.08696 五位小数口径 =
      // BUNGEANA_TREE_HEIGHT_NOMINAL slot-0 totalHeight 11.5 同源——锚同步轮 11–12m
      // 域）逐数同源；sway 相位-高度耦合系数（近景 1.2 vs proxy 固定 1.4）= proxy
      // 公式结构性简化记档（与三先例同位）。冠色 0x606d47 = 束卡构造色 needleColorSun
      // 0x77864f / needleColorShade 0x49543e **严格中点**（cedrus/juniperus 常绿构造
      // 中点式第三例——三处同源之一：meta presets swatch #606d47 ↔ bungeanaMaterials
      // 束卡构造色 ↔ CROWN_PRESETS default 行；覆写值 = 物种表同值，default 命中与
      // 未命中行为逐位一致）；皮色 0x6f675c = 皮构造色（barkBaseColor 灰褐——第 17
      // 语言白基调多色斑驳的次要色带基面，远景剪影白干读向归光照非基色）。
      wind: { heightScale: 0.08696, swayPhaseK: 95.137, swayPhaseC: 5.7, swayAmplitude: 0.02, swayFrequency: 1.885, flutterPhaseK: 72.311, flutterPhaseC: 7.9, flutterAmplitude: 0.014, flutterFrequencyBase: 15.0796, flutterFrequencySpan: 0 },
      crownColor: 0x606d47,
      trunkColor: 0x6f675c,
      variation: { hueCold: [0.96, 1.0, 1.03], hueWarm: [1.05, 1.04, 0.93], hueK: 5.913, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.719, lumaC: 0.57, transBase: 0.55, transSpan: 0.45, transK: 9.117, transC: 0.47, transColor: [0.54, 0.82, 0.42], transPeak: 0.42 },

    },
    crownPresets: {
      default: {
        // 白皮松 default 冠卡（T012.4 Step 3a 先锁色——沿 cedrus/juniperus 常绿单卡
        // inert 锚先例；**物种表行已随 3c 合并阶段回填**〔沿 cedrus/metasequoia/
        // juniperus 接线先例〕，drift-lock 测试随之覆盖）：常绿 default 单卡终态
        //（012.4 待裁决位 4——常绿无季相证据不建卡：FRPS/FoC/NC 三源无秋色语句
        // 〔阴性〕+ 深绿-中绿带黄绿/灰绿全年稳定〔NC Verified + 照片 Observed〕）。
        // 冠色 0x606d47 = **深绿-中绿带黄绿调**（Spec §5.2——「疏散半透光冠体 +
        // 黄绿-灰绿域」远景第一读向）= needleColorSun 0x77864f / needleColorShade
        // 0x49543e **严格中点**（cedrus/juniperus 常绿构造中点式第三例——阳黄绿亮/
        // 阴灰绿暗受光 ramp 的中距积分读向）——**三处同源**之一（meta presets
        // swatch #606d47 ↔ bungeanaMaterials 束卡构造色 0x606d47〔3b 已同值交付——
        // 对账一致〕↔ 本行，T024 纪律）。
        crownColor: 0x606d47,
      },

    },
    stage: createBungeanaHandle,
    materials: { leaf: createBungeanaNeedleMaterial, bark: createBungeanaBarkMaterial },
    variationForm: 'vleafrand',
  },
    // conifer 第五例行（T012.6 Step 3c——轻轨试点首例，数据驱动接入同四先例，算法体零改动）：
    // KAIZUKA_SHAPE_PROFILES 为 ConiferShapeProfile（契约定稿 80 位增量消费第五例），双重
    // cast 语义同上（profileForSeed 只路由不消费）；运行时传出 profile 引用即
    // KAIZUKA_SHAPE_PROFILES[slot] 原件直喂 buildKaizukaGeometry Low 档（stats.clusters
    // 同 BroadleafClusterRecord 扁平形态产出 { level, attach*, c*, radius, dir* }——harvest
    // 派生假设逐项成立；Low 壳卡为隔簇抽取单卡〔stride 5——绳簇位量级 5000+ 的预算适配，
    // 与 juniperus/bungeana 同值〕，canopy 卡直接派生全簇表不受其影响；浆果卡入皮组
    // 〔组 0〕不进簇场——canopy 无果同口径〔Low 浆果省略的族内同判，Mid 全量近景身份
    // 信号〕；狭柱冠 0.22–0.35 ⊆ 圆柏柱型 canopy 参数域——012.6 待裁决位 4「预期零
    // 改动」成立，无公共能力变化）
  kaizuka: {
    assetId: 'asset_tree_kaizuka',
    family: 'conifer',
    presets: ['default'],
    canopy: {
      profiles: KAIZUKA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildKaizukaGeometry(rng, p as unknown as ConiferShapeProfile, level),

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // conifer 第五例行（T012.6 Step 3c——轻轨试点首例，逐数转录 kaizukaMaterials KZK_WIND /
      // kzkHue·kzkLuma / KZK_NEEDLE_TRANSLUCENCY，drift-lock 见 broadleafCanopyMaterials.test）：
      // 风动**两成分直录两槽**（同 metasequoia/juniperus/bungeana——龙柏无顶梢成分
      //〔windLeader* 零占位第四例，全柱带密实冠无独立顶梢摆证据〕，无需退化记档）：
      // sway 槽 = 成分① 整冠低频小幅摆**主成分**（windTierFrequency 0.32Hz = 2.0106 rad/s ×
      // windTierAmplitude 0.02m——密实连续柱冠质量体读向）；flutter 槽 = 成分② 末级鳞叶枝
      // 细幅微颤（windFringeFrequency 2.0Hz = 12.5664 rad/s——family 快颤链 9–23 内带 ×
      // windFringeAmplitude 0.016m，频率介于圆柏鳞枝 1.9Hz 与白皮松硬针束 2.4Hz 之间、
      // 幅低于圆柏 0.018——密质硬质读向，常频率——span 0 = 龙柏快颤无相位调频项，canopy
      // 公式 0 系数退化逐位一致〔与四先例同型〕）。相位 hash 113.219/5.8 与 85.729/7.6
      //（与先例相位流去相关）、高度锚 1/7.5 = 0.13333（GLSL 注入 0.13333 五位小数口径 =
      // #8 同源 KAIZUKA_WIND_ANCHOR_HEIGHT = KAIZUKA_ANCHOR_SCALE.windAnchorHeight =
      // slot-0 totalHeight 7.5 本源——锚同步轮 6–9m 级）逐数同源；sway 相位-高度耦合系数
      //（近景 1.2 vs proxy 固定 1.4）= proxy 公式结构性简化记档（与四先例同位）。冠色
      // 0x406d46 = 绳卡构造色 needleColorSun 0x548a58 / needleColorShade 0x2b5034 **严格
      // 中点**（cedrus/juniperus/bungeana 常绿构造中点式第四例——三处同源之一：meta
      // presets swatch #406d46 ↔ kaizukaMaterials 绳卡构造色 ↔ CROWN_PRESETS default 行；
      // 覆写值 = 物种表同值，default 命中与未命中行为逐位一致）；皮色 0x595955 = 皮
      // 构造色（barkBaseColor 深灰——第 16 语言种级同型直承〔同种 *J. chinensis*〕）；
      // 透射 0.26 × 鲜绿透光色 (0.48, 0.74, 0.44)（密实柱冠低幅——圆柏 0.28 带内微收）。
      wind: { heightScale: 0.13333, swayPhaseK: 113.219, swayPhaseC: 5.8, swayAmplitude: 0.02, swayFrequency: 2.0106, flutterPhaseK: 85.729, flutterPhaseC: 7.6, flutterAmplitude: 0.016, flutterFrequencyBase: 12.5664, flutterFrequencySpan: 0 },
      crownColor: 0x406d46,
      trunkColor: 0x595955,
      variation: { hueCold: [0.97, 1.0, 1.02], hueWarm: [1.04, 1.03, 0.95], hueK: 6.113, hueC: 0.19, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.127, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 9.317, transC: 0.43, transColor: [0.48, 0.74, 0.44], transPeak: 0.26 },

    },
    crownPresets: {
      default: {
        // 龙柏 default 冠卡（T012.6 Step 3a 先锁色——沿 cedrus/juniperus/bungeana
        // 常绿单卡 inert 锚先例；**物种表行已随 3c 合并阶段回填**〔沿 cedrus/metasequoia/
        // juniperus/bungeana 接线先例〕，drift-lock 测试随之覆盖）：常绿 default 单卡终态
        //（012.6 待裁决位 7——常绿无季相证据不建卡：四源无秋色语句〔阴性〕+「四季常青」
        // [4] Verified；新梢淡黄绿→翠绿 = 域内变体非季相）。冠色 0x406d46 = **鲜绿/翠绿域**
        //（Spec §5.1 四源同向 Verified——「密实无层连续柱冠 + 鲜绿/翠绿色带」远景
        // 第一读向——vs 圆柏深绿蓝灰霜调 0x4a5d47：饱和绿主导、灰霜调弱，族内第
        // 5 色相数据点）= needleColorSun 0x548a58 / needleColorShade 0x2b5034
        // **严格中点**（cedrus/juniperus/bungeana 常绿构造中点式第四例——阳鲜绿亮/
        // 荫深绿暗受光 ramp 的中距积分读向）——**三处同源**之一（meta presets
        // swatch #406d46 ↔ kaizukaMaterials 绳卡构造色 0x406d46〔3b 已同值交付〕
        // ↔ 本行，T024 纪律）。
        crownColor: 0x406d46,
      },

    },
    stage: createKaizukaHandle,
    materials: { leaf: createKaizukaNeedleMaterial, bark: createKaizukaBarkMaterial },
    variationForm: 'vleafrand',
  },
    // 花木族首例行（T013.1 Step 3c——阔叶家族第十四实例，数据驱动接入同 13 阔叶先例，
    // 算法体零改动、无 cast）：YEDOENSIS_SHAPE_PROFILES 即 BroadleafShapeProfile（Family
    // 判定 broadleaf——Step 1 裁定：伞形开张杯状冠 ⊂ 阔叶参数域）；preset 固定 'default'
    // ——簇位表 rng 恒等不随卡（骨架/簇位生成不读 preset），canopy 收割面（簇表/
    // groundShift/干基半径）与卡无关；default = 散布链恒定卡相（provideSource 不携 preset
    // → 冠色 undefined → 物种表 default 花相白——任务书待裁决位 4 契约缺口记档的非阻塞面）
  yedoensis: {
    assetId: 'asset_tree_yedoensis',
    family: 'broadleaf',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: YEDOENSIS_SHAPE_PROFILES,
      build: (rng, p, level) => buildYedoensisGeometry(rng, p, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族首例行（T013.1 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿 metasequoia「3a/3b 先锁色、物种表行 3c 落地回填」
      // 先例）：**快颤两档取花档**——yedoensis 材质快颤经 uv.y 域路由两档（花簇卡高频低幅
      // 0.0045 / 17+10·phase vs 叶卡 0.007 / 12+6·phase），canopy 卡无 uv.y 两档路由、单式
      // 取 default 卡相（花壳冠）花档常数转录（叶档差 ≤2.5mm / ≤5 rad/s 在 canopy 观距
      // 不可辨——记档取舍；drift-lock 提取器 yedoensis 分支同槽位）；缓摆/相位逐数直录
      // YED_WIND（hash 101.317/6.1 + 75.431/8.2 与先例相位流去相关；高度锚 0.1080 =
      // 1/9.2584 实测锚定——3c 实测同步回调，本行随材质现值 drift-lock）。冠色
      // 0xf0e8ec = **default 卡（花期花壳）构造色**
      // YEDOENSIS_FLOWER_CARD_COLOR——本资产 default ≠ 绿叶（花木族卡相语义），物种表值 =
      // undefined-preset（散布恒 default 卡）兜底位 = 花相白（vs 族内「= 叶材质构造色」
      // 惯例的偏离记档：花先叶开放，default 即花期相）；皮色 0x88867f = 第 18 皮语言灰–
      // 灰褐基（createYedoensisBarkMaterial 构造色）；variation = 叶域转录（yedLHue/
      // yedLLuma/yedTransVar/透射首匹配叶域——花域绝对赋值无变奏式，变奏面唯一来源）。

        wind: { heightScale: 0.1080, swayPhaseK: 101.317, swayPhaseC: 6.1, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 75.431, flutterPhaseC: 8.2, flutterAmplitude: 0.0045, flutterFrequencyBase: 17, flutterFrequencySpan: 10 },
        crownColor: 0xf0e8ec,
        trunkColor: 0x88867f,
        variation: { hueCold: [0.95, 1.0, 1.04], hueWarm: [1.06, 1.04, 0.9], hueK: 6.713, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.317, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 7.813, transC: 0.51, transColor: [0.62, 0.94, 0.36], transPeak: 0.33 },

    },
    crownPresets: {
      default: {
        // 东京樱花 default 冠卡（T013.1 Step 3b——**花木族首成员：双卡 = 卡相季语义非
        // 色相变体**，default = 花期满树繁花相）：冠色 0xf0e8ec **白粉晕**（Spec §5.1
        // 花色锚——「白主调–淡粉端，不入纯粉/深粉」三源 Verified + 照片双问「白带极
        // 淡粉晕、蕾淡粉」；hue ≈330°、饱和 ≈11%、亮度 ≈232——远冠 = 白粉晕花壳
        // 色块 vs 阔叶 13 员绿冠谱独有）。**三处同源**之一（yedoensisMaterials
        // YEDOENSIS_FLOWER_CARD_COLOR 0xf0e8ec〔3b 已同值交付〕↔ 本行 ↔ meta
        // presets swatch〔3a——合并对账项〕，T024 纪律）；**物种表行（风动/变奏/
        // 干柱色转录）随 3c 合并阶段回填**——沿 metasequoia「3a 先锁色、物种表行
        // 落地回填」先例。
        crownColor: 0xf0e8ec,
      },
      foliage: {
        // 东京樱花 foliage 冠卡（花后绿叶相——花先叶开放的镜像卡：花期即身份季
        // default = 散布主用例〔散布链恒 default 契约缺口归族门〕，foliage = 花后
        // 观感卡）：冠色 0x6fa24a **亮绿**（Spec §5.3 花后新叶「绿色域亮绿带」+
        // NC "Bright green leaves" Verified——亮度链：银杏 #8ab45d > **东京樱花**
        // > 国槐 #568a3e）。与 yedoensisMaterials YEDOENSIS_LEAF_CARD_COLOR
        // **同源同值**（叶卡基色 ↔ 本行 ↔ meta swatch〔3a〕——三处同源之二）。
        crownColor: 0x6fa24a,
      },

    },
    stage: createYedoensisHandle,
    materials: { leaf: createYedoensisCanopyMaterial, bark: createYedoensisBarkMaterial },
    flutterTier: 0,
    variationForm: 'vleafrand',
  },
    // 花木族第二例行（T013.2 Step 3c——阔叶家族第十五实例·彩叶 identity 首例，数据驱动
    // 接入同 yedoensis 先例，算法体零改动、无 cast）：CERASIFERA_SHAPE_PROFILES 即
    // BroadleafShapeProfile（Family 判定 broadleaf——013.1 裁定同构：圆头-卵圆冠 ⊂
    // 阔叶参数域 + 花卡 = 资产侧语言位）；preset 固定 'default'——簇位表 rng 恒等不随卡
    //（76514 双卡恒等——骨架/簇位生成不读 preset），canopy 收割面（簇表/groundShift/
    // 干基半径）与卡无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色
    // undefined → 物种表 default 紫叶相——yedoensis 花相白兜底的镜像记档）
  cerasifera: {
    assetId: 'asset_tree_cerasifera',
    family: 'broadleaf',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: CERASIFERA_SHAPE_PROFILES,
      build: (rng, p, level) => buildCerasiferaGeometry(rng, p, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第二例行（T013.2 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿 yedoensis「3b 先锁色、物种表行 3c 落地回填」先例）：
      // **快颤两档取叶档——yedoensis 取花档的镜像**（default 卡相 = 紫叶满冠〔叶卡近满
      // 布〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相叶档常数转录——花档差
      // ≤2.5mm / ≤6 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器 cerasifera
      // 分支取 mix 第二参数）。缓摆/相位逐数直录 CER_WIND（hash 97.433/5.3 + 71.277/7.6
      // 与先例相位流去相关；高度锚 0.16667 = 1/6.0 预定锚——**3c 探针实测 slot-0
      // 6.0135/6.0617 偏差 ≤1% 材质零动**，本行随材质现值 drift-lock；摆幅 0.034 /
      // 频率 1.25 = 小树短杠杆缩档）。冠色 0x6f2637 = **default 卡（长季紫叶满冠）构造色
      // CERASIFERA_LEAF_CARD_COLOR——canopy 第三色相首例**（白粉花相/亮绿叶相后首个
      // 紫红叶相；undefined-preset〔散布恒 default 卡〕兜底位 = 紫叶相——yedoensis 花相
      // 白兜底的镜像记档）；皮色 0x77645e = 第 18 皮语言同系变体红褐-暗灰基
      //（createCerasiferaBarkMaterial 构造色）；variation = 叶域转录（default 卡叶头
      // cerLHue/cerLLuma/cerTransVar/透射——花域无变奏式，变奏面唯一来源；hue 冷暖
      // 位次与紫叶谱位语义倒置记档：第一参数 = 铜红端 / 第二参数 = 深紫端，按 canopy
      // mix 位次逐数转录同式同值；透射 0.34 家族链顶 × 红紫光晕色 (0.95, 0.28, 0.44)
      // ——CER_DEFAULT_TRANSLUCENCY 叶域，「highly translucent」双问上取）。

        wind: { heightScale: 0.16667, swayPhaseK: 97.433, swayPhaseC: 5.3, swayAmplitude: 0.034, swayFrequency: 1.25, flutterPhaseK: 71.277, flutterPhaseC: 7.6, flutterAmplitude: 0.0065, flutterFrequencyBase: 13, flutterFrequencySpan: 6 },
        crownColor: 0x6f2637,
        trunkColor: 0x77645e,
        variation: { hueCold: [1.09, 0.95, 0.85], hueWarm: [0.9, 0.95, 1.15], hueK: 6.513, hueC: 0.29, lumaBase: 0.88, lumaSpan: 0.18, lumaK: 4.517, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.57, transColor: [0.95, 0.28, 0.44], transPeak: 0.34 },

    },
    crownPresets: {
      default: {
        // 紫叶李 default 冠卡（T013.2 Step 3b 先锁色 + Step 3c 物种表行回填收口——
        // **双卡 = 卡相季语义非色相变体，yedoensis 镜像**：default = 长季紫叶满冠相，
        // 散布主用例）：冠色 0x6f2637 **claret 紫红**（Spec §5.1 Bean's 叶色三段序列
        // 中段成叶主锚 + 照片双问紫红-青铜带〔上面深紫红〕；hue ≈346°、R−G = 73、
        // 亮度 ≈62——**canopy 第三色相首例**：白粉花相 yedoensis-default / 亮绿叶相
        // yedoensis-foliage 后库内首个紫红叶相冠色块）。**三处同源**之一
        //（cerasiferaMaterials CERASIFERA_LEAF_CARD_COLOR 0x6f2637〔3b 已同值交付〕
        // ↔ 本行 ↔ meta presets swatch〔3a〕，T024 纪律）；覆写值 = 物种表 crownColor
        // 同值，default 命中与未命中行为逐位一致——沿 yedoensis 先例。
        crownColor: 0x6f2637,
      },
      blossom: {
        // 紫叶李 blossom 冠卡（花季花叶同放混布相——双卡第二卡：花单生粉白 + 嫩叶宝石红
        // 同框，Spec §5.2 花叶比 50–60:40–50 双问承重带；远景冠色块取花相主调）：冠色
        // 0xf3dfe6 **粉白（偏粉端）**（Spec §5.2 开瓣白-淡粉晕主调 atropurpurea 系——
        // R−G = 20 偏粉 vs yedoensis #f0e8ec R−G = 8 白主调，分征记档）。与
        // cerasiferaMaterials CERASIFERA_FLOWER_CARD_COLOR **同源同值**（花卡基色 ↔
        // 本行 ↔ meta swatch〔3a〕——三处同源之二；远景所见即所得 drift-lock——远冠
        // 粉白花相 vs 近景 blossom 卡同调）。
        crownColor: 0xf3dfe6,
      },

    },
    stage: createCerasiferaHandle,
    materials: { leaf: createCerasiferaCanopyMaterial, bark: createCerasiferaBarkMaterial },
    flutterTier: 1,
    variationForm: 'vleafrand',
  },
    // 花木族第三例行（T013.3 Step 3c——阔叶家族第十六实例·重瓣花语言首例，数据驱动
    // 接入同两花木族先例，算法体零改动、无 cast）：PERSICA_SHAPE_PROFILES 即
    // BroadleafShapeProfile（Family 判定 broadleaf——013.1 裁定同构：平展圆头开张冠 ⊂
    // 阔叶参数域 + 重瓣花卡 = 资产侧语言位）；preset 固定 'default'——簇位表 rng 恒等
    // 不随卡（76564 双卡恒等——骨架/簇位生成不读 preset），canopy 收割面（簇表/
    // groundShift/干基半径）与卡无关；default = 散布链恒定卡相（provideSource 不携
    // preset → 冠色 undefined → 物种表 default 淡红花相——yedoensis 花相白兜底的同型
    // 第二例，冠色行落 broadleafCanopyMaterials）
  persica: {
    assetId: 'asset_tree_persica',
    family: 'broadleaf',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: PERSICA_SHAPE_PROFILES,
      build: (rng, p, level) => buildPersicaGeometry(rng, p, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第三例行（T013.3 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿 yedoensis/cerasifera「3b 先锁色、物种表行 3c 落地
      // 回填」先例）：**快颤两档取花档——yedoensis 同型**（default 卡相 = 花期淡红重瓣
      // 满壳〔花卡近满布〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相花档常数转录
      // 〔贴枝短梗高频低幅 0.003 / 21+10·phase vs 叶档 0.006 / 14+6·phase——叶档差
      // ≤3mm / ≤7 rad/s 在 canopy 观距不可辨——记档取舍〕；drift-lock 提取器 persica
      // 分支取 mix 第一参数）。缓摆/相位逐数直录 PER_WIND（hash 89.731/4.9 + 67.913/6.8
      // 与先例相位流去相关；高度锚 0.20387 = 1/4.9052 实测锚（default 卡——**3c 探针
      // 实测 4.9052/4.9850 偏差 −10.8%/−9.4% → 校准护栏一轮 3b 材质侧同步回调收口，
      // 本行随材质现值 drift-lock 重锁**；摆幅 0.031 / 频率 1.35 绝对量不随锚联动）。冠色
      // 0xf0ccd8 = **default 卡（花期淡红重瓣满壳）构造色 PERSICA_FLOWER_CARD_COLOR
      // 〔profile 色锚单源〕——花色谱第三系·淡红花相冠色行第二例**（白粉花相
      // yedoensis-default / 粉白花相 cerasifera-blossom 后的淡红主调；undefined-preset
      // 〔散布恒 default 卡〕兜底位 = 淡红花相——yedoensis 花相白兜底的同型第二例）；
      // 皮色 0x6b524c = 第 18 皮语言第三变体暗红褐基（createPersicaBarkMaterial 构造色
      // ——谱系最暗端）；variation = 叶域转录（perLHue/perLLuma/perTransVar/透射——
      // 花域绝对赋值无变奏式，变奏面唯一来源，yedoensis 同判）；透射 0.325 家族值域链
      // 中带 × 绿黄透光色 (0.55, 0.88, 0.38)——PER_CANOPY_TRANSLUCENCY 叶域分支
      // （花域 0.17 暖粉白为卡内弱透层不入 canopy 单式）。

        wind: { heightScale: 0.20387, swayPhaseK: 89.731, swayPhaseC: 4.9, swayAmplitude: 0.031, swayFrequency: 1.35, flutterPhaseK: 67.913, flutterPhaseC: 6.8, flutterAmplitude: 0.003, flutterFrequencyBase: 21, flutterFrequencySpan: 10 },
        crownColor: 0xf0ccd8,
        trunkColor: 0x6b524c,
        variation: { hueCold: [0.96, 1.01, 1.05], hueWarm: [1.07, 1.04, 0.88], hueK: 6.513, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.517, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.61, transColor: [0.55, 0.88, 0.38], transPeak: 0.325 },

    },
    crownPresets: {
      default: {
        // 碧桃 default 冠卡（T013.3 Step 3b 先锁色 + Step 3c 物种表行回填收口——
        // **先花后叶满壳型第二例〔yedoensis 型直接复制〕：default = 花期淡红重瓣满壳相**，
        // 散布主用例）：冠色 0xf0ccd8 **淡红**（FRPS f. duplex「花重瓣，淡红色」主锚
        // + 双问淡粉-玫瑰粉带中值——**花色谱第三系身份锚**：R−G = 36，谱系色域链
        // 第三点 yedoensis 白主调 8 → cerasifera 粉白 20 → **persica 淡红 36**——白粉
        // 花相 yedoensis-default / 粉白花相 cerasifera-blossom 后库内首个淡红主调花相
        // 冠色块）。**三处同源**之一（persicaShapeProfile 色锚
        // PERSICA_FLOWER_CARD_COLOR 0xf0ccd8〔profile 单一数据源——3b import 消费〕↔
        // 本行 ↔ meta presets swatch〔3a〕，T024 纪律）；覆写值 = 物种表 crownColor
        // 同值，default 命中与未命中行为逐位一致——沿 yedoensis/cerasifera 先例。
        crownColor: 0xf0ccd8,
      },
      foliage: {
        // 碧桃 foliage 冠卡（花后绿叶相——先花后叶的镜像卡：花期即身份季 default =
        // 散布主用例〔散布链恒 default 契约缺口归族门〕，foliage = 花后观感卡）：冠色
        // 0x5f9247 **标准绿**（NC State "Green" 词集——花后正常绿叶相，无 bright 限定词
        // vs yedoensis "Bright green" #6fa24a；亮度链：国槐 #568a3e < **碧桃** < 东京樱花
        // #6fa24a——中带偏深端）。与 persicaMaterials PERSICA_LEAF_CARD_COLOR
        // **同源同值**（叶卡基色 ↔ 本行 ↔ meta presets swatch〔3a〕——三处同源之二；meta
        // presets swatch '#6fa24a' = 3a 工程起步值与 3b 定档 0x5f9247 的对账差异为资产
        // 模块头已知记档项，归主代理裁定轮）。
        crownColor: 0x5f9247,
      },

    },
    stage: createPersicaHandle,
    materials: { leaf: createPersicaCanopyMaterial, bark: createPersicaBarkMaterial },
    flutterTier: 0,
    variationForm: 'vleafrand',
  },
    // 花木族第四例行（T013.4 Step 3c——阔叶家族第十七实例·白系回环第二点，数据驱动
    // 接入同三花木族先例，算法体零改动、无 cast）：MUME_SHAPE_PROFILES 即
    // BroadleafShapeProfile（Family 判定 broadleaf——013.1 裁定同构：圆头-椭圆开张冠 ⊂
    // 阔叶参数域 + 单生朵卡/zigzag 枝姿 = 资产侧语言位）；preset 固定 'default'——簇位表
    // rng 恒等不随卡（69690 双卡恒等——骨架/簇位生成不读 preset），canopy 收割面（簇表/
    // groundShift/干基半径）与卡无关；default = 散布链恒定卡相（provideSource 不携
    // preset → 冠色 undefined → 物种表 default 白-淡粉花相——yedoensis/persica 花相
    // 兜底的同型第三例，冠色行落 broadleafCanopyMaterials）；build 形参经 as 收窄到
    // MumeShapeProfile（本资产逐槽 heightDomain 字段——类型面适配同 conifer 行先例；
    // profileForSeed 只索引不消费字段，本行发出者恒为 MUME_SHAPE_PROFILES[slot] 原件，
    // 运行时无 widening）
  mume: {
    assetId: 'asset_tree_mume',
    family: 'broadleaf',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: MUME_SHAPE_PROFILES,
      build: (rng, p, level) => buildMumeGeometry(rng, p as MumeShapeProfile, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第四例行（T013.4 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿 yedoensis/cerasifera/persica「3b 先锁色、物种表行
      // 3c 落地回填」先例）：**快颤两档取花档——yedoensis/persica 同型第三例**（default
      // 卡相 = 花期白-淡粉单瓣满壳〔花卡近满布 0.95〕，canopy 卡无 uv.y 两档路由、单式取
      // default 卡相花档常数转录〔贴节高频低幅颤最小档 0.002 / 23+10·phase vs 叶档
      // 0.0055 / 14+6·phase——近无梗 1–3mm 颤幅最小档读向；叶档差 ≤3.5mm / ≤9 rad/s 在
      // canopy 观距不可辨——记档取舍；drift-lock 提取器 mume 分支取 mix 第一参数〕）。
      // 缓摆/相位逐数直录 MUM_WIND（hash 103.729/5.7 + 79.641/7.2 与十七先例相位流去
      // 相关；高度锚 0.18182 = 1/5.5 预定锚——**3c 探针实测 slot-0 5.4798/5.4530 偏差
      // −0.37%/−0.85% ⊂ ±2% 一次锚准带，零校准轮**〔persica 校准先例教训吸收：3b 预定锚
      // 无需回调〕，本行随材质现值 drift-lock；摆幅 0.035 / 频率 1.28 为绝对物理量不随
      // 锚联动）。冠色 = **default 卡（花期白-淡粉单瓣满壳）构造色 MUME_FLOWER_CARD_COLOR
      // 0xf2e1e5〔三处同源之一——经 MUME_PRESET_COLOR_ANCHORS.flower import 消费，白系
      // 回环第二点：R−G = 17 白系淡粉端，谱系链 8〔yedoensis 白〕→ 17〔mume 白-淡粉水红〕
      // → 20〔cerasifera 粉白〕→ 36〔persica 淡红〕——同色域花型谱系分化承担互斥〕；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 花相白-淡粉〔yedoensis/persica 花相
      // 兜底同型第三例〕；皮色 0x8a8f83 = **第 19 皮语言灰绿平滑带**基色
      // （createMumeBarkMaterial 构造色——G−R = +5 谱系唯一绿偏 + 亮度 140 最亮端）；
      // variation = 叶域转录（mumLHue/mumLLuma/mumTransVar/透射——花域绝对赋值无变奏式，
      // 变奏面唯一来源，三先例同判）；透射 0.31 家族值域链下沿 +0.01 档 × 绿黄透光色
      // (0.56, 0.87, 0.38)——MUM_CANOPY_TRANSLUCENCY 叶域分支（花域 0.15 暖白粉弱透层
      // 不入 canopy 单式）。

        wind: { heightScale: 0.18182, swayPhaseK: 103.729, swayPhaseC: 5.7, swayAmplitude: 0.035, swayFrequency: 1.28, flutterPhaseK: 79.641, flutterPhaseC: 7.2, flutterAmplitude: 0.002, flutterFrequencyBase: 23, flutterFrequencySpan: 10 },
        crownColor: MUME_PRESET_COLOR_ANCHORS.flower,
        trunkColor: 0x8a8f83,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.613, hueC: 0.27, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.513, transC: 0.59, transColor: [0.56, 0.87, 0.38], transPeak: 0.31 },

    },
    crownPresets: {
      default: {
        // 梅花 default 冠卡（T013.4 Step 3b 先锁色 + Step 3c 物种表行回填收口——
        // **先花后叶满壳型第三例〔yedoensis 型直接复制第三例〕：default = 花期白-淡粉
        // 单瓣满壳裸枝相**，散布主用例）：冠色 = MUME_PRESET_COLOR_ANCHORS.flower
        // **0xf2e1e5 白-淡粉水红（白系回环第二点——R−G = 17 谱系链记档：yedoensis
        // 白主调 8 → mume 17 → cerasifera 粉白 20 → persica 淡红 36；同色域花型谱系
        // 分化承担互斥——vs yedoensis 团簇缺刻花型，mume 单生圆瓣平开碟形）**。
        // **三处同源**之一（mumeMaterials MUME_FLOWER_CARD_COLOR 0xf2e1e5〔3b 已交付〕
        // ↔ 本行〔经资产侧 MUME_PRESET_COLOR_ANCHORS import 消费——禁手写字面量〕↔
        // meta presets swatch〔3a import 同源〕，T024 纪律）；覆写值 = 物种表 crownColor
        // 同值，default 命中与未命中行为逐位一致——沿 yedoensis/cerasifera/persica 先例。
        crownColor: MUME_PRESET_COLOR_ANCHORS.flower,
      },
      foliage: {
        // 梅花 foliage 冠卡（花后绿叶相——先花后叶的镜像卡：花期即身份季 default =
        // 散布主用例〔散布链恒 default 契约缺口归族门〕，foliage = 花后观感卡）：冠色 =
        // MUME_PRESET_COLOR_ANCHORS.leaf **0x649a4c rich green 中值**（Spec「灰绿色」
        // 〔FRPS 志书锚〕vs "rich green above"〔NC State 园艺营养枝端〕两源张力取中值
        // 记档；亮度链：国槐 #568a3e < 碧桃 #5f9247 < **mume** < 东京樱花 #6fa24a <
        // 银杏 #8ab45d——碧桃与东京樱花之间的中值带）。与 mumeMaterials
        // MUME_LEAF_CARD_COLOR **同源同值**（叶卡基色 ↔ 本行 ↔ meta presets swatch
        // 〔3a〕——三处同源之二；远景所见即所得 drift-lock——yedoensis/cerasifera/
        // persica 双卡先例同法）。
        crownColor: MUME_PRESET_COLOR_ANCHORS.leaf,
      },

    },
    stage: createMumeHandle,
    materials: { leaf: createMumeCanopyMaterial, bark: createMumeBarkMaterial },
    flutterTier: 0,
    variationForm: 'vleafrand',
  },
    // 花木族第五例行（T013.5 Step 3c——阔叶家族第十八实例·苹果属首例，数据驱动接入同
    // 四花木族先例，算法体零改动、无 cast 面）：SPECTABILIS_SHAPE_PROFILES 为
    // SpectabilisShapeProfile（BroadleafShapeProfile + 资产侧逐槽 heightDomain 体量域
    // ——mume 机制复制第二例），profiles 字段的结构通道同 mume 行；preset 固定
    // 'default'——簇位表 rng 恒等不随卡（77728 双卡恒等——骨架/簇位生成不读 preset，
    // preset 只进消费后卡角色映射），canopy 收割面（簇表/groundShift/干基半径）与卡
    // 无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined →
    // 物种表 default 绿叶相——cerasifera 紫叶兜底的镜像第二例，花相白粉经 blossom
    // 覆写行表达，冠色行落 broadleafCanopyMaterials）；build 形参经 as 收窄到
    // SpectabilisShapeProfile（本资产逐槽 heightDomain 字段——类型面适配同 mume 行
    // 先例；profileForSeed 只索引不消费字段，本行发出者恒为
    // SPECTABILIS_SHAPE_PROFILES[slot] 原件，运行时无 widening）
  spectabilis: {
    assetId: 'asset_tree_spectabilis',
    family: 'broadleaf',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: SPECTABILIS_SHAPE_PROFILES,
      build: (rng, p, level) => buildSpectabilisGeometry(rng, p as SpectabilisShapeProfile, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第五例行（T013.5 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿 yedoensis/cerasifera/persica/mume「3b 先锁色、物种
      // 表行 3c 落地回填」先例）：**快颤两档取叶档——cerasifera 镜像第二例**（default 卡相
      // = 长季绿叶满冠〔叶卡 only 无地板〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相
      // 叶档常数转录〔花簇卡长梗斜展快颤 0.0055 / 21+10·phase vs 叶卡 0.005 / 14+6·phase
      // ——花档差 ≤0.5mm / ≤7 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // spectabilis 分支取 mix 第二参数〕）。缓摆/相位逐数直录 SPC_WIND（hash 107.213/6.4 +
      // 85.933/8.8 与十八先例相位流去相关；高度锚 0.16667 = 1/6.0 预定锚——**3c 探针实测
      // slot-0 5.9015/6.0860 偏差 −1.6%/+1.4% ⊂ ±2% 一次锚准带，零校准轮**〔mume 零校准
      // 先例同款〕，本行随材质现值 drift-lock；摆幅 0.035 / 频率 1.22 为绝对物理量不随锚
      // 联动）。冠色 = **default 卡（长季绿叶满冠）构造色 SPECTABILIS_LEAF_CARD_COLOR
      // 0x6aa14d〔三处同源之一——经 SPECTABILIS_PRESET_COLOR_ANCHORS.leaf import 消费，
      // 嫩绿 rich green 带：blossom 幼叶与 default 成叶共用域；亮度链 mume #649a4c <
      // spectabilis < 东京樱花 #6fa24a〕；undefined-preset〔散布恒 default 卡〕兜底位 =
      // 绿叶相——cerasifera 紫叶兜底的镜像第二例（花木族 default=绿叶语义的第二个成员），
      // 花相白粉经 blossom 覆写行表达**；皮色 0x8d8a85 = **第 19 皮语言同系变体灰褐平滑
      // 带去绿偏**基色（createSpectabilisBarkMaterial 构造色——R−G = 3 微暖灰去绿偏〔vs
      // mume G−R = +5 谱系唯一绿偏〕/ 亮度 138 第 19 带内中间位；经 ANCHORS.bark import
      // 消费）；variation = 叶域转录（spcLHue/spcLLuma/spcTransVar/透射——花域绝对赋值
      // 无变奏式，变奏面唯一来源，四先例同判）；透射 0.325 家族值域链中带 × 绿黄透光色
      // (0.58, 0.89, 0.38)——SPC_DEFAULT_TRANSLUCENCY 叶域分支（blossom 花域同值——
      // 卡间透射不随卡分叉）。

        wind: { heightScale: 0.16667, swayPhaseK: 107.213, swayPhaseC: 6.4, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 85.933, flutterPhaseC: 8.8, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
        crownColor: SPECTABILIS_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: SPECTABILIS_PRESET_COLOR_ANCHORS.bark,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.313, hueC: 0.31, lumaBase: 0.9, lumaSpan: 0.14, lumaK: 4.217, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.58, 0.89, 0.38], transPeak: 0.325 },

    },
    crownPresets: {
      default: {
        // 海棠花 default 冠卡（T013.5 Step 3b 先锁色 + Step 3c 物种表行回填收口——
        // **花叶同放双卡 cerasifera 型第二例：default = 长季绿叶满冠相**，散布主用例）：
        // 冠色 = SPECTABILIS_PRESET_COLOR_ANCHORS.leaf **0x6aa14d 嫩绿 rich green 带**
        // （Spec 成叶色文字缺口中绿工程档 + 照片 bright green 读向；新叶红褐否定性直承
        // ——blossom 幼叶与 default 成叶共用色域无键控；亮度链 mume #649a4c <
        // **spectabilis** < 东京樱花 #6fa24a）。**三处同源**之一（spectabilisMaterials
        // SPECTABILIS_LEAF_CARD_COLOR 0x6aa14d〔3b 已同值交付〕↔ 本行〔经资产侧
        // SPECTABILIS_PRESET_COLOR_ANCHORS import 消费——禁手写字面量〕↔ meta presets
        // swatch〔3a import 同源〕，T024 纪律）；覆写值 = 物种表 crownColor 同值，
        // default 命中与未命中行为逐位一致——沿 yedoensis/cerasifera/persica/mume 先例
        //（**本资产物种表值 = default 绿叶卡构造色**——花叶同放型 default=绿叶语义，
        // cerasifera 紫叶兜底的镜像第二例；undefined-preset 兜底位 = 绿叶相）。
        crownColor: SPECTABILIS_PRESET_COLOR_ANCHORS.leaf,
      },
      blossom: {
        // 海棠花 blossom 冠卡（花季花叶同放混布相——双卡第二卡：顶生伞房聚簇白花 +
        // 幼叶嫩绿同框，混布配比花 0.60 / 幼叶 0.35 / 裸枝 0.05——花季身份卡）：冠色 =
        // SPECTABILIS_PRESET_COLOR_ANCHORS.flower **0xf4eaed 开白主锚（白系近白端
        // 第二点——R−G = 10，谱系链 yedoensis 白 8 → spectabilis 10 → mume 17 →
        // cerasifera 粉白 20 → persica 淡红 36；蕾深粉 0xe7abc0 → 开白双色时相族内
        // 独有，远景冠色块取花相主调）**。与 spectabilisMaterials
        // SPECTABILIS_FLOWER_CARD_COLOR **同源同值**（花卡基色 ↔ 本行 ↔ meta presets
        // swatch〔3a〕——三处同源之二；远景所见即所得 drift-lock——远冠白粉花相 vs
        // 近景 blossom 卡同调，cerasifera blossom 白粉行的白系近端推进点）。
        crownColor: SPECTABILIS_PRESET_COLOR_ANCHORS.flower,
      },

    },
    stage: createSpectabilisHandle,
    materials: { leaf: createSpectabilisCanopyMaterial, bark: createSpectabilisBarkMaterial },
    flutterTier: 1,
    variationForm: 'vleafrand',
  },
    // 花木族第六例行（T013.6 Step 3c——阔叶家族第十九实例·苹果属第二例〔spectabilis 同构
    // 参数面首消费〕，数据驱动接入同五花木族先例，算法体零改动、无 cast 面）：
    // MICROMALUS_SHAPE_PROFILES 为 MicromalusShapeProfile（BroadleafShapeProfile + 资产侧
    // 逐槽 heightDomain 体量域——mume/spectabilis 机制链第三例〔窄冠直立族内最窄端
    // w/h 0.710–0.893〕），profiles 字段的结构通道同 mume/spectabilis 行；preset 固定
    // 'default'——簇位表 rng 恒等不随卡（76718 双卡恒等——骨架/簇位生成不读 preset，
    // preset 只进消费后卡角色映射），canopy 收割面（簇表/groundShift/干基半径）与卡
    // 无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined →
    // 物种表 default 绿叶相——cerasifera 紫叶兜底的镜像第三例，花相粉花经 blossom
    // 覆写行表达，冠色行落 broadleafCanopyMaterials）；build 形参经 as 收窄到
    // MicromalusShapeProfile（本资产逐槽 heightDomain 字段——类型面适配同 mume/
    // spectabilis 行先例；profileForSeed 只索引不消费字段，本行发出者恒为
    // MICROMALUS_SHAPE_PROFILES[slot] 原件，运行时无 widening）
  micromalus: {
    assetId: 'asset_tree_micromalus',
    family: 'broadleaf',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: MICROMALUS_SHAPE_PROFILES,
      build: (rng, p, level) => buildMicromalusGeometry(rng, p as MicromalusShapeProfile, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第六例行（T013.6 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿五先例「3b 先锁色、物种表行 3c 落地回填」时序）：
      // **快颤两档取叶档——cerasifera 镜像第三例**（default 卡相 = 长季绿叶满冠〔叶卡 only
      // 无地板——default = 绿叶满冠零花卡〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相
      // 叶档常数转录〔花簇卡长梗斜展快颤 0.0055 / 21+10·phase vs 叶卡 0.005 / 14+6·phase
      // ——花档差 ≤0.5mm / ≤7 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // micromalus 分支取 mix 第二参数〕）。缓摆/相位逐数直录 MCM_WIND（hash 109.417/5.9 +
      // 88.271/7.3 与二十先例相位流去相关；高度锚 0.26316 = 1/3.8 预定锚——**3c 探针实测
      // slot-0 3.7271/3.8596 偏差 −1.9%/+1.6% ⊂ ±2% 一次锚准带，零校准轮**〔mume/
      // spectabilis 零校准先例同款〕，本行随材质现值 drift-lock；摆幅 0.035 / 频率 1.22 为
      // 绝对物理量不随锚联动）。冠色 = **default 卡（长季绿叶满冠）构造色
      // MICROMALUS_LEAF_CARD_COLOR 0x6aa14d〔三处同源之一——经
      // MICROMALUS_PRESET_COLOR_ANCHORS.leaf import 消费，嫩绿 rich green 带 spectabilis
      // 工程沿用同值——blossom 幼叶与 default 成叶共用域；**与 spectabilis 行冠色同值 =
      // 苹果属第二例绿叶同值沿用的已知同值对（中距色块横向可辨判据对该同属同绿对让位形态
      // 比可辨——归主代理裁定记档）**〕；undefined-preset〔散布恒 default 卡〕兜底位 =
      // 绿叶相——cerasifera 紫叶兜底的镜像第三例（花木族 default=绿叶语义的第三个成员），
      // 花相粉花经 blossom 覆写行表达**；皮色 0x8d8a85 = **第 19 语言 spectabilis 变体直接
      // 复制灰褐平滑带同值**基色（createMicromalusBarkMaterial 构造色——R−G = 3 微暖灰
      // 去绿偏与 spectabilis 同值〔vs mume G−R = +5 谱系唯一绿偏〕；经 ANCHORS.bark import
      // 消费）；variation = 叶域转录（mcmLHue/mcmLLuma/mcmTransVar/透射——spectabilis 同值
      // 直承：花域绝对赋值无变奏式，变奏面唯一来源，五先例同判）；透射 0.325 家族值域链
      // 中带 × 绿黄透光色 (0.58, 0.89, 0.38)——MCM_DEFAULT_TRANSLUCENCY 叶域分支
      // （blossom 花域同值——卡间透射不随卡分叉）。

        wind: { heightScale: 0.26316, swayPhaseK: 109.417, swayPhaseC: 5.9, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 88.271, flutterPhaseC: 7.3, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
        crownColor: MICROMALUS_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: MICROMALUS_PRESET_COLOR_ANCHORS.bark,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.313, hueC: 0.31, lumaBase: 0.9, lumaSpan: 0.14, lumaK: 4.217, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.58, 0.89, 0.38], transPeak: 0.325 },

    },
    crownPresets: {
      default: {
        // 西府海棠 default 冠卡（T013.6 Step 3b 先锁色 + Step 3c 物种表行回填收口——
        // **花叶同放双卡 cerasifera 型第三例：default = 长季绿叶满冠相**，散布主用例）：
        // 冠色 = MICROMALUS_PRESET_COLOR_ANCHORS.leaf **0x6aa14d 嫩绿 rich green 带
        // （spectabilis 工程沿用同值——blossom 幼叶与 default 成叶共用色域无键控，新叶
        // 微红褐弱倾向 Inferred 不承重；亮度链 mume #649a4c < spectabilis =
        // micromalus < 东京樱花 #6fa24a）**。**三处同源**之一（micromalusMaterials
        // MICROMALUS_LEAF_CARD_COLOR 0x6aa14d〔3b 已同值交付〕↔ 本行〔经 profile 侧
        // MICROMALUS_PRESET_COLOR_ANCHORS import 消费——禁手写字面量；单源在 profile 的
        // 第三种 DAG〕↔ meta presets swatch〔asset 表 hexOf 派生〕，T024 纪律）；覆写值
        // = 物种表 crownColor 同值，default 命中与未命中行为逐位一致——沿 yedoensis/
        // cerasifera/persica/mume/spectabilis 先例（**本资产物种表值 = default 绿叶卡
        // 构造色——花叶同放型 default=绿叶语义，cerasifera 紫叶兜底的镜像第三例；
        // undefined-preset 兜底位 = 绿叶相**）。
        crownColor: MICROMALUS_PRESET_COLOR_ANCHORS.leaf,
      },
      blossom: {
        // 西府海棠 blossom 冠卡（花季花叶同放混布相——双卡第二卡：顶生伞形聚簇 4–7 朵
        // 粉花 + 幼叶嫩绿同框，混布配比花簇卡 0.62 / 幼叶卡 0.33 / 裸枝 0.05——花季身份
        // 卡）：冠色 = MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom **0xe1d2d2 远距混相
        // 偏粉端工程定档（粉系主花色首例——R−G = 15：远距混相 10–15 带偏粉端〔照片远距
        // (215,205,205)–(225,210,210) 读向〕；谱系链 yedoensis 白 8 → spectabilis 10 →
        // mume 17 → micromalus 混相粉 15 → cerasifera 粉白 20 → persica 淡红 36；**非
        // 近景开瓣锚 #eecdda〔R−G 33〕——远景冠色块取远距混相主调非朵级近色，Step 1
        // 裁定 3 三端锚的远距端**）**。与 micromalusMaterials 远景读向记档同源（经
        // profile 侧 ANCHORS.crownBlossom import 消费——禁手写字面量；**crownBlossom 锚
        // 即为本行设**——冻结接口①「CROWN_PRESETS blossom 行用」位；远景所见即所得
        // drift-lock——远冠粉花相 vs 近景 blossom 卡同调，粉系首例）。
        crownColor: MICROMALUS_PRESET_COLOR_ANCHORS.crownBlossom,
      },

    },
    stage: createMicromalusHandle,
    materials: { leaf: createMicromalusCanopyMaterial, bark: createMicromalusBarkMaterial },
    flutterTier: 1,
    variationForm: 'vleafrand',
  },
    // 花木族第七例行（T013.7 Step 3c——阔叶家族第二十实例·千屈菜科首例〔族内首个非蔷薇科
    // 成员〕+ 夏花轴首例〔6–9 月〕+ 圆锥序卡花型谱系第四式 + 六瓣皱波首变，数据驱动接入
    // 同六花木族先例，算法体零改动、无 cast 面）：LAGERSTROEMIA_SHAPE_PROFILES 为
    // LagerstroemiaShapeProfile（BroadleafShapeProfile + 资产侧逐槽 heightDomain 体量域
    // ——mume/spectabilis/micromalus 机制链第四例〔≤7m 生产锚域宽的槽内展开：slot-4
    // ≈3.67 / slot-5 ≈4.96，卵圆-圆头 w/h 0.85–1.05〕），profiles 字段的结构通道同
    // mume/spectabilis/micromalus 行；preset 固定 'default'——簇位表 rng 恒等不随卡
    // （77138 真流双卡恒等——骨架/簇位生成不读 preset，preset 只进消费后卡角色映射），
    // canopy 收割面（簇表/groundShift/干基半径）与卡无关；default = 散布链恒定卡相
    // （provideSource 不携 preset → 冠色 undefined → 物种表 default 绿叶相——cerasifera
    // 紫叶兜底的镜像第四例，花相紫红经 blossom 覆写行表达，冠色行落
    // broadleafCanopyMaterials）；build 形参经 as 收窄到 LagerstroemiaShapeProfile
    // （本资产逐槽 heightDomain 字段——类型面适配同先例行；profileForSeed 只索引不
    // 消费字段，本行发出者恒为 LAGERSTROEMIA_SHAPE_PROFILES[slot] 原件，运行时无
    // widening）
  lagerstroemia: {
    assetId: 'asset_tree_lagerstroemia',
    family: 'broadleaf',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: LAGERSTROEMIA_SHAPE_PROFILES,
      build: (rng, p, level) => buildLagerstroemiaGeometry(rng, p as LagerstroemiaShapeProfile, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第七例行（T013.7 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿六先例「3b 先锁色、物种表行 3c 落地回填」时序）：
      // **快颤两档取叶档——cerasifera 镜像第四例**（default 卡相 = 长季绿叶满冠〔叶卡 only
      // 无地板——default = 绿叶满冠零花卡，任务书 Step 1 裁定 1「远景 canopy 快颤两档取
      // 叶档」〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相叶档常数转录〔花序卡快颤
      // 中档 0.005 / 16+8·phase vs 叶卡 0.005 / 14+6·phase——幅值两档同 5mm 序轴硬无放大、
      // 频率差 ≤2 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器 lagerstroemia
      // 分支取 mix 第二参数〕）。缓摆/相位逐数直录 LGR_WIND（hash 115.917/6.7 +
      // 86.711/8.1 与二十一先例相位流去相关；高度锚 0.23810 = 1/4.2 预定锚——**3c 探针实测
      // slot-0 4.183/4.241 偏差 −0.4%/+1.0% ⊂ ±2% 一次锚准带，零校准轮**〔micromalus/
      // mume/spectabilis 零校准先例同款〕，本行随材质现值 drift-lock；摆幅 0.035 / 频率
      // 1.22 为绝对物理量不随锚联动）。冠色 = **default 卡（长季绿叶满冠）构造色
      // LAGERSTROEMIA_LEAF_CARD_COLOR 0x55924d〔三处同源之一——经
      // LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf import 消费，成叶中绿工程档【三志书成叶色
      // 文字缺口定档——避开既有 24 树种冠色值全仓零碰撞】；blossom 成叶与 default 成叶
      // 共用域——夏花无幼叶相零键控〕；undefined-preset〔散布恒 default 卡〕兜底位 =
      // 绿叶相——cerasifera 紫叶兜底的镜像第四例（花木族 default=绿叶语义的第四个成员），
      // 花相紫红经 blossom 覆写行表达**；皮色 0x908d86 = **第 4 语言同系变体冷灰域基色**
      // （createLagerstroemiaBarkMaterial 构造色——FRPS「树皮平滑，灰色或灰褐色」+ Bean's
      // "grey and smooth" 冷灰〔R−G = 3 与 zelkova/micromalus 同 |R−G| 档、B 通道最高
      // 微冷偏——vs zelkova 橙锈暖域；经 ANCHORS.bark import 消费〕）；variation = 叶域
      // 转录（lgrLHue/lgrLLuma/lgrTransVar/透射——常量自 LGR_LEAF_HEAD/
      // LGR_DEFAULT_TRANSLUCENCY 直录：hueK 5.831/hueC 0.37/luma 0.91+0.13×(3.917+0.53)
      // /trans 0.55+0.45×(7.413+0.49)：花域绝对赋值无变奏式，变奏面唯一来源，六先例同判）；
      // 透射 0.32 家族中带 × 绿黄透光色 (0.55, 0.9, 0.35)——LGR_DEFAULT_TRANSLUCENCY
      // 叶域分支（blossom 花域 0.12 弱档独表——**卡间透射首次随卡分叉记档：紫瓣厚实
      // 皱缩散射 vs 成叶纸质 0.32，canopy 单式取 default 叶档**）。

        wind: { heightScale: 0.23810, swayPhaseK: 115.917, swayPhaseC: 6.7, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 86.711, flutterPhaseC: 8.1, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
        crownColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bark,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 5.831, hueC: 0.37, lumaBase: 0.91, lumaSpan: 0.13, lumaK: 3.917, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.55, 0.9, 0.35], transPeak: 0.32 },

    },
    crownPresets: {
      default: {
        // 紫薇 default 冠卡（T013.7 Step 3c——**花叶同放双卡 cerasifera 型第四例：default
        // = 长季绿叶满冠相**，散布主用例）：冠色 = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf
        // **0x55924d 成叶中绿【工程档】（三志书成叶色文字缺口〔Spec §5.2 Unknown〕中绿
        // 定档——避开全部既有 24 树种冠色值，全仓零碰撞核验；G−R = 61 标准绿——vs
        // spectabilis/micromalus 0x6aa14d 同绿对教训，紫薇绿档独立取值）**；blossom 成叶
        // 与 default 共用域（夏花无幼叶相——零键控）。**三处同源**之一
        // （lagerstroemiaMaterials LAGERSTROEMIA_LEAF_CARD_COLOR 0x55924d〔3b 已同值
        // 交付〕↔ 本行〔经 profile 侧 LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 消费
        // ——禁手写字面量；单源在 profile 的第三种 DAG 直接复制〕↔ meta presets swatch
        // 〔asset 表 hexOf 派生〕，T024 纪律）；覆写值 = 物种表 crownColor 同值，
        // default 命中与未命中行为逐位一致——沿族先例（**本资产物种表值 = default 绿叶卡
        // 构造色——花叶同放型 default=绿叶语义，cerasifera 紫叶兜底的镜像第四例；
        // undefined-preset 兜底位 = 绿叶相**）。
        crownColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf,
      },
      blossom: {
        // 紫薇 blossom 冠卡（夏季花叶同放混布相——双卡第二卡：顶生圆锥序紫红花外缘层
        // 0.55 + 成叶冠内透现 0.40 + 裸枝 0.05，夏花身份卡）：冠色 =
        // LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom **0xcbbfd4 远距混相紫粉端
        // （**谱系链第八点紫端首例——族内首个蓝通道主导花色：B−R = +9 紫端特征轴**
        // 〔任务书裁定 4：紫红-玫紫端主调 + 开瓣缘浅 #e1deeb / 心深 #c8bedc / 蕾 mauve
        // #b5a3cf 三端锚的远距混相端；非近景开瓣锚——远景冠色块取远距混相主调非朵级
        // 近色〕）**。与 lagerstroemiaMaterials 远景读向记档同源（经 profile 侧
        // ANCHORS.crownBlossom import 消费——禁手写字面量；**crownBlossom 锚即为本行
        // 设**——冻结接口①「CROWN_PRESETS blossom 行用」位；远景所见即所得
        // drift-lock——远冠紫花相 vs 近景 blossom 卡同调，紫端首例）。
        crownColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom,
      },

    },
    stage: createLagerstroemiaHandle,
    materials: { leaf: createLagerstroemiaCanopyMaterial, bark: createLagerstroemiaBarkMaterial },
    flutterTier: 1,
    variationForm: 'vleafrand',
  },
    // 花木族第八例行（T013.8 Step 3c——阔叶家族第二十一实例·§3 原批末位〔木犀科首例
    // 〔族内第三科〕+ 秋花轴首例 + 常绿花木首例 + 腋生簇布局语言第四式 + 香花身份视觉
    // 代理〕，数据驱动接入同七花木族先例，算法体零改动、无 cast 面）：
    // OSMANTHUS_SHAPE_PROFILES 为 OsmanthusShapeProfile（BroadleafShapeProfile + 资产侧
    // 逐槽 heightDomain 体量域——mume/spectabilis/micromalus/lagerstroemia 机制链第五例
    // 〔3–5(–10)m 生产锚域宽的槽内展开：slot-4 ≈4.07 / slot-5 ≈6.23，圆头-浓密 w/h
    // 0.902–1.035〕），profiles 字段的结构通道同先例行；preset 固定 'default'——簇位表
    // rng 恒等不随卡（66966 真流双卡六组合恒等——骨架/簇位生成不读 preset，preset 只进
    // 消费后卡角色映射），canopy 收割面（簇表/groundShift/干基半径）与卡无关；default =
    // 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined → 物种表 default 常绿
    // 深绿相——cerasifera 紫叶兜底的镜像第五例，花相黄白经 blossom 覆写行表达，冠色行
    // 落 broadleafCanopyMaterials）；build 形参经 as 收窄到 OsmanthusShapeProfile
    // （本资产逐槽 heightDomain 字段——类型面适配同先例行；profileForSeed 只索引不
    // 消费字段，本行发出者恒为 OSMANTHUS_SHAPE_PROFILES[slot] 原件，运行时无 widening）
  osmanthus: {
    assetId: 'asset_tree_osmanthus',
    family: 'broadleaf',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: OSMANTHUS_SHAPE_PROFILES,
      build: (rng, p, level) => buildOsmanthusGeometry(rng, p as OsmanthusShapeProfile, level, 'default'),

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 花木族第八例行（T013.8 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行、本行
      // 收口风动/变奏/干柱色转录；沿七先例「3b 先锁色、物种表行 3c 落地回填」时序）：
      // **快颤两档取叶档——cerasifera 镜像第五例**（default 卡相 = 常绿深绿满冠〔叶卡
      // only 无地板——default = 常绿满冠零花卡，任务书 Step 1 裁定 1「远景 canopy 快颤
      // 两档取叶档」〕，canopy 卡无 uv.y 两档路由、单式取 default 卡相叶档常数转录
      // 〔花簇卡快颤档 mm 级细弱簇高频低幅 0.0035 / 19+10·phase vs 叶卡常档 0.005 /
      // 14+6·phase——花档差 ≤1.5mm 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // osmanthus 分支取 mix 第二参数〕）。缓摆/相位逐数直录 OSM_WIND（hash 111.317/6.9
      // + 84.229/8.3 与二十二先例相位流去相关；高度锚 0.2 = 1/5.0 预定锚——**3c 探针实测
      // slot-0 5.0275/5.0275 双卡同高恒等偏差 +0.5% ⊂ ±2% 一次锚准带，零校准轮**〔mume/
      // spectabilis/micromalus/lagerstroemia 零校准先例链第五例——校准轮 1 域上抬对锚
      // 收口：heightDomain [5.03, 0.36] × 涌现系数 0.965〕，本行随材质现值 drift-lock；
      // 摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动）。冠色 = **远距冠层深绿
      // OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf 0x496b4b〔**远近分层首例记档**：物种表
      // / CROWN_PRESETS default 行 = leaf 直锚 0x38683a 的**距离混亮工程定档**（≈ +10%
      // 天光混相 0.9×leaf + 0.1×白——远冠与近景叶域的观距分层，vs 先例 25 树种近远共用
      // 同一构造色；近景 leaf 记账位经 ANCHORS.leaf import 消费、本表消费 crownLeaf——
      // 三处同源 = osmanthusMaterials OSMANTHUS_CROWN_LEAF_COLOR ↔ meta swatch 派生 ↔
      // 本表，T024 纪律〕；undefined-preset〔散布恒 default 卡〕兜底位 = 常绿深绿相
      // ——cerasifera 紫叶兜底的镜像第五例（花木族 default=绿叶语义的第五个成员，
      // **常绿身份 = 秋冬亦绿冠——香花视觉代理的绿基底〔裁定 10 验收位②〕**），
      // 花相黄白经 blossom 覆写行表达**；皮色 0x8d8a85 = **第 19 语言同系变体灰褐平滑
      // 带跨属第三例**基色（createOsmanthusBarkMaterial 构造色——spectabilis 变体 →
      // micromalus → 桂花跨属〔木犀科〕，同域同值沿用；FRPS「树皮灰褐色」唯一种级
      // 直句 + NC State Smooth 单源——弱证据不立第 20 新号；经 ANCHORS.bark import
      // 消费）；variation = 叶域转录（OSM_LEAF_HEAD osmLHue/osmLLuma + OSM_DEFAULT_
      // TRANSLUCENCY osmTransVar/透射——常量直录：hueK 5.831/hueC 0.37/luma 0.91+
      // 0.10×(3.917+0.53)/trans 0.55+0.45×(7.413+0.49)：花域绝对赋值无变奏式，变奏面
      // 唯一来源，七先例同判）；透射 0.215 革质中低档 × 深绿透光色 (0.50, 0.86, 0.32)
      // ——OSM_DEFAULT_TRANSLUCENCY 叶域分支（常绿革质深绿：ligustrum 0.21 < osmanthus
      // 0.215 < camphor 0.22 带内中低档；blossom 花域 0.10 弱档暖白独表——卡间透射随卡
      // 分叉第二例〔vs lagerstroemia 首例〕，canopy 单式取 default 叶档）。

        wind: { heightScale: 0.2, swayPhaseK: 111.317, swayPhaseC: 6.9, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 84.229, flutterPhaseC: 8.3, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
        crownColor: OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf,
        trunkColor: OSMANTHUS_PRESET_COLOR_ANCHORS.bark,
        variation: { hueCold: [0.96, 1.0, 1.04], hueWarm: [1.05, 1.03, 0.92], hueK: 5.831, hueC: 0.37, lumaBase: 0.91, lumaSpan: 0.1, lumaK: 3.917, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.5, 0.86, 0.32], transPeak: 0.215 },

    },
    crownPresets: {
      default: {
        // 桂花 default 冠卡（T013.8 Step 3c——**花叶同放双卡 cerasifera 型第五例：
        // default = 长季常绿深绿满冠相**，散布主用例）：冠色 =
        // OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf **0x496b4b 远距冠层深绿〔**远近分层
        // 首例**——leaf 直锚 0x38683a（三源直锚 lustrous/glossy dark green——族内成叶色
        // 罕见有直句锚）的距离混亮工程定档 ≈ +10% 天光混相；**常绿身份 = 秋冬亦绿冠
        // ——族内前七成员 default 均落叶长季相的本资产新面；常绿深绿浓密冠 = 香花视觉
        // 代理的绿基底〔裁定 10 验收位②〕**；全仓冠色零碰撞核验〕**。**三处同源**
        // 之一（osmanthusMaterials OSMANTHUS_CROWN_LEAF_COLOR 0x496b4b〔3b 已同值交付〕
        // ↔ 本行〔经 profile 侧 OSMANTHUS_PRESET_COLOR_ANCHORS import 消费——禁手写
        // 字面量；单源在 profile 的第三种 DAG 直接复制〕↔ meta presets swatch〔asset
        // 表 hexOf 派生〕，T024 纪律）；覆写值 = 物种表 crownColor 同值，default 命中
        // 与未命中行为逐位一致——沿族先例（**本资产物种表值 = 远距定档 crownLeaf——
        // 花叶同放型 default=绿叶语义第五例，cerasifera 紫叶兜底的镜像第五例；
        // undefined-preset 兜底位 = 常绿深绿相**）。
        crownColor: OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf,
      },
      blossom: {
        // 桂花 blossom 冠卡（秋季花叶同放混布相——双卡第二卡：满冠腋生花簇卡 0.45 +
        // 成叶卡 0.50 + 裸枝 0.05，秋花身份卡〔**香花视觉代理主读向**：绿冠面白-淡黄
        // 点簇层 = 香味的空间代理——满冠腋生白点簇层 on 深绿冠，裁定 10〕）：冠色 =
        // OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom **0x889975 绿冠白点混相端
        // （**谱系链第九点淡黄-金黄系首例——族内首黄端：白/粉/紫三带外新带，R≥G≥B
        // 双轴亮支〔M25 口径 = 淡黄系双轴判据——防误剔轴设计〕**；深绿冠 crownLeaf ×
        // 腋生黄白点簇层 flower ≈ 60:40 混相工程定档〔0.6×(73,107,75) + 0.4×(230,
        // 225,180) 算术——对齐 M25 覆盖带 [0.30,0.55] 中值 0.42 的白点层占比；照片
        // 远距「绿冠面白点层」读向；**非近景朵色两端锚 flower #e6e1b4 / flowerGold
        // #e1b464——远景冠色块取远距混相主调非朵级近色，三端锚分工**〕）**。与
        // osmanthusMaterials 远景读向记档同源（经 profile 侧 ANCHORS.crownBlossom
        // import 消费——禁手写字面量；**crownBlossom 锚即为本行设**——冻结接口①
        // 「CROWN_PRESETS blossom 行用」位；远景所见即所得 drift-lock——远冠黄白点层
        // 混相 vs 近景 blossom 卡同调，淡黄-金黄系首例）。
        crownColor: OSMANTHUS_PRESET_COLOR_ANCHORS.crownBlossom,
      },

    },
    stage: createOsmanthusHandle,
    materials: { leaf: createOsmanthusCanopyMaterial, bark: createOsmanthusBarkMaterial },
    flutterTier: 1,
    variationForm: 'vleafrand',
  },
    // 灌木族首例行（T014.1 Step 3a——**shrub family 首例：低矮多干丛入 canopy 链**，
    // 数据驱动接入同 26 先例，算法体零改动、无 cast 面〔类型面同 conifer/花木族
    // heightDomain 行先例〕）：EUONYMUS_SHAPE_PROFILES 为 ShrubShapeProfile（灌木
    // 家族契约草案 D37.2——本行 = 第一真实消费者），profiles 字段的结构通道 = proxy
    // 槽位路由（profileForSeed 只索引不消费字段）；运行时传出 profile 引用即
    // EUONYMUS_SHAPE_PROFILES[slot] 原件直喂 buildEuonymusGeometry Low 档；preset
    // 固定 'default'——簇位表 rng 恒等不随包络（骨架/簇位生成不读 preset，53902 双
    // 包络六组合恒等），canopy 收割面（簇表/groundShift/干基半径）与包络无关；
    // clipped = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined →
    // CROWN_PRESETS default 深绿行兜底——远距修剪球/自然圆丛同为深绿圆丘剪影）；
    // 多干丛的干基半径采样（树皮组贴地带最大水平半径）= 基盘多干群联合半径——
    // 低矮圆丘的干柱剪影语义自然成立
  euonymus: {
    assetId: 'asset_shrub_euonymus',
    family: 'shrub',
    presets: ['default', 'clipped', 'aurea', 'albo'],
    canopy: {
      profiles: EUONYMUS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildEuonymusGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // **干柱轴竖直位（T014.1 修复轮 2026-10-05）**：多干丛质心偏移下倾斜轴使干基环
      // 下沉 ~2cm（trunkBaseRadius × sin(tilt)）→ 整树 minY 平移抬升冠卡 → 破坏
      // 「冠卡帧 = cy + groundShift」账目不变量（密度修复后簇表 442 位的同 XZ 邻簇
      // Y 最近消解随之错配）；竖直轴结构性消除下沉——干基环 Y=0 恒成立，26 乔木行为
      // 逐位不变
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族首例行（T014.1 Step 3c 物种表回填——3a 先锁 CROWN_PRESETS 冠色行（3c 合并
      // 对账收口：3b 锚 #356844 胜出）、本行收口风动/变奏/干柱色转录；沿 metasequoia/
      // osmanthus「3a/3b 先锁色、物种表行 3c 落地回填」先例）：**快颤两档经逐卡相位
      // hash 分档（euoTier = step(0.46, fract(aLeafRand·7.31+0.17))——46% 高频低幅对 0.0032 /
      // 17+8·phase ∥ 54% 中频中幅对 0.0046 / 12+5·phase，default 卡内两档并存——vs 花木
      // 族 uv.y 域卡型路由的档位语义差分）**；canopy 卡 aLeafRand = 簇心散列簇级共享（非
      // High 叶卡逐卡相位域）不承两档分档、单式取**多数
      // 档（54% 中频中幅）**常数转录（cerasifera 取叶档镜像的多数域同型判据；另一档差
      // ≤1.4mm / ≤8 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器 euonymus
      // 分支取 mix 第二参数）。缓摆/相位逐数直录 EUO_WIND（hash 117.419/6.3 + 92.317/7.7
      // 与二十三先例相位流去相关；高度锚 0.90909 = 1/1.10 **预定锚直读**——profile slot-0
      // heightDomain [1.04, 0.12] 域中值 1.10 的锚同步轮口径〔**3c 探针实测 slot-0
      // 1.127/1.060 双包络偏差 +2.5%/−3.6% ⊂ ±10% 宽带、微越 ±2% 一次锚准带——灌木族
      // 小体量涌现带记档，越带报回主代理不自行调带**〕，本行随材质现值 drift-lock；
      // 摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动——**灌木缩档**：低矮丛生根域短杠杆，
      // 摆幅 vs 乔木 0.035–0.045 档减半、频率小体量微快）。冠色 = **default 卡（常绿深绿
      // 满丛）构造色 EUONYMUS_PRESET_COLOR_ANCHORS.leaf 0x356844**〔三处同源之一——经
      // 材质侧 ANCHORS.leaf import 消费，禁手写字面量；3c 合并对账裁定值（3b 锚胜出），
      // 全仓冠色零碰撞（vs 物种表 26 行 + 覆写表全部色值——最近邻 osmanthus crownLeaf
      // 0x496b4b 三轴分立）〕；undefined-preset〔散布恒 default 卡〕兜底位 = 常绿深绿圆丘
      // 相——**灌木首例（osmanthus 远近分层首例的反向：本资产近远共用 leaf 直锚无分层，
      // 任务书裁定冠色 = 锚表 leaf）**；皮色 0x8a8478 = **枝龄域老干端基色**
      // （EUONYMUS_PRESET_COLOR_ANCHORS.oldStem——FOC "branches gray-green to gray-brown"
      // 种级直句；**皮语言不立号首例**：远景剪影项「灰绿褐干柱」经枝龄分置的 v≥6.5 端
      // 取值，谱系 Unknown 不立号记档归 3b）；variation = 叶域转录（euoLeafVar/
      // EUO_TRANSLUCENCY 常量直录：hue (0.96,1.00,1.05)↔(1.05,1.03,0.92) K 6.713 C 0.23 /
      // luma **中心阻尼式 0.98+(fract−0.5)·0.10 → 单边式分布恒等换算 base = 0.98−0.05 =
      // 0.93** span 0.10 K 4.317 C 0.47 / trans 0.55+0.45×(7.913+0.53)——**随机源结构性
      // 简化记档**：species 变奏走逐对 SDF 节点 hash（euoLh），canopy 卡无 SDF 节点域、
      // 随机源换 vLeafRand 逐卡（同 conifer sway 耦合系数 1.2→1.4 简化位——分布族恒等）；
      // default 卡 varK = 1.0（clipped ×0.5 均化不进 canopy 单式——canopy 无卡内均化语义）；
      // 透射 0.205 革质蜡亮弱端 × 深绿透光色 (0.48, 0.84, 0.33)——EUO_TRANSLUCENCY 四卡
      // 同体（变体缘带透射差异不承重）。

        wind: { heightScale: 0.90909, swayPhaseK: 117.419, swayPhaseC: 6.3, swayAmplitude: 0.020, swayFrequency: 1.35, flutterPhaseK: 92.317, flutterPhaseC: 7.7, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: EUONYMUS_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.713, hueC: 0.23, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.317, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 7.913, transC: 0.53, transColor: [0.48, 0.84, 0.33], transPeak: 0.205 },

    },
    crownPresets: {
      // 灌木族首两行（T014.1 Step 3a 先锁色 + **3c 合并对账收口 2026-10-04**——3a 先锁色
      // #3d6b45 与 3b 锚 leaf #356844 分叉，主代理裁定 **3b 锚胜出**：本两行改 import
      // EUONYMUS_PRESET_COLOR_ANCHORS 单源消费〔osmanthus 行 OSMANTHUS_PRESET_COLOR_
      // ANCHORS.crownLeaf 同款接线〕，色值零双写；#356844 vs 物种表既有 26 行冠色零碰撞
      // 复核结论见本文件 import 注）。**shrub family 首例入冠色表 + 几何态卡入表首例**：
      // default 自然圆丛 ∥ clipped 修剪几何球 = 结构级双卡〔presetSplitsGeometry〕，
      // 两卡冠色同值深绿——修剪不改叶色，远距同为深绿圆丘/球剪影；aurea/albo 材质级
      // 变体不建行〔500 面级 canopy 观距变体边带不可辨——未命中行 = 物种表 default
      // 兜底〕；物种表行（风动/变奏/干柱色转录 + drift-lock）随本 Step 3c 回填（见
      // BROADLEAF_CANOPY_MATERIAL_SPECIES 表尾行）。本两行 = **三处同源**之一
      // （euonymusMaterials EUONYMUS_PRESET_COLOR_ANCHORS.leaf/clippedLeaf ↔ 本行 ↔
      // meta presets swatch〔asset 表 import 同源〕，T024 纪律）。冠色 = **深绿蜡亮
      // #356844**（Spec §5.1 四源——FRPS「叶革质，有光泽」/ Bean's "dark polished
      // green" / NC State "Waxy, lustrous, dark green"：常绿深绿圆丘/绿篱剪影 =
      // 远距第一读向；vs 阔叶 21 员绿冠谱：深于 osmanthus crownLeaf #496b4b 一档、
      // 蓝灰向弱于 juniperus #4a5d47——全仓冠色零碰撞核验）

        default: {
          crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.leaf,
        },
        clipped: {
          crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf, // = leaf 同值（剪切注记：表面处理差异非色差——独立键 = 四卡 swatch 对账位）
        },

    },
    stage: createEuonymusHandle,
    materials: { leaf: createEuonymusCanopyMaterial, bark: createEuonymusBarkMaterial },
    flutterTier: 1,
    variationForm: 'sdf-node',
  },
    // 灌木族第二例行（T014.2 Step 3c——**shrub family 第二例：观花常绿灌木入 canopy
    // 链**，数据驱动接入同 euonymus 先例，算法体零改动、无 cast 面〔类型面同
    // euonymus 行——ShrubShapeProfile 定稿态的结构通道〕）：PITTOPORUM_SHAPE_PROFILES
    // 为 ShrubShapeProfile（014.2 契约转正例——51/51 全消费定稿态增量消费），profiles
    // 字段的结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；运行时传出
    // profile 引用即 PITTOPORUM_SHAPE_PROFILES[slot] 原件直喂 buildPittosporumGeometry
    // Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡源（42425 双卡六组合恒等
    // ——骨架/簇位生成不读 preset，preset 只进消费后映射），canopy 收割面（簇表/
    // groundShift/干基半径）与卡源无关；default = 散布链恒定卡相（provideSource 不携
    // preset → 冠色 undefined → CROWN_PRESETS default 深绿行兜底——花相白雾经
    // blossom 覆写行表达）；**簇场散列重建分支沿 euonymus 法**（Low = 隔 2 簇壳卡
    // 〔壳卡 = 叶轮盘域簇心代表卡——blossom Low 与 default 逐位恒等记档几何模块头〕
    // ——stride 壳卡配对序判据不适用，euonymus 同位分支）+ **groundShift 账目沿
    // 干柱轴竖直位**（多干丛质心偏移的下沉不变量消解——euonymus 修复轮结构性修复
    // 的第二消费例，倾斜轴下沉路径不复现）；多干丛的干基半径采样（树皮组贴地带
    // 最大水平半径）= 基盘多干群联合半径——1.5m 级圆丘的干柱剪影语义自然成立
  pittosporum: {
    assetId: 'asset_shrub_pittosporum',
    family: 'shrub',
    presets: ['default', 'blossom', 'variegata'],
    canopy: {
      profiles: PITTOPORUM_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildPittosporumGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款——多干丛 groundShift 账目不变量的结构性
      // 保证；27 乔木 + euonymus 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第二例行（T014.2 Step 3c 物种表回填——3b 先锁 CROWN_PRESETS 冠色行〔材质
      // 锚表单源〕、本行收口风动/变奏/干柱色转录；沿 euonymus「3b 先锁色、物种表行 3c
      // 落地回填」先例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关语法
      // 第二消费者——花木族首例后灌木族首例：花簇卡高频低幅 0.0030 / 17+8·phase ∥
      // 叶轮盘卡中频中幅 0.0046 / 12+5·phase），canopy 卡无 uv.y 域路由、单式取
      // **多数档（叶轮盘——default 全轮盘卡 + blossom 伴生叶 1361/1946 ≈70% 卡位）**
      // 常数转录（mix 第一参数——cerasifera 取叶档镜像的多数域同型判据；另一档差
      // ≤1.6mm / ≤8 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // pittosporum 分支取 mix 第一参数）。缓摆/相位逐数直录 PIT_WIND（hash
      // 111.317/5.1 + 88.419/9.2 与先例相位流去相关；高度锚 0.66667 = 1/1.50
      // **预定锚直读**——profile slot-0 heightDomain [1.42, 0.16] 域中值 1.50 的锚
      // 同步轮口径〔3a 探针实测 slot-0 1.488/1.436 双卡偏差 −0.8%/−4.3%——default
      // ⊂ ±2% 一次锚准带、双卡合读 ⊂ ±10% 宽带，euonymus 灌木小体量涌现带同款
      // 记档〕，本行随材质现值 drift-lock；摆幅 0.020 / 频率 1.35 为绝对物理量不随
      // 锚联动——**灌木缩档**第二例：与 euonymus 同值〔低矮丛生根域短杠杆 + 小体量
      // 微快，族级缩档带第二数据点〕）。冠色 = **default 卡（常绿深绿满丛）构造色
      // PITTOPORUM_PRESET_COLOR_ANCHORS.leaf 0x31623e**〔三处同源之一——经材质侧
      // ANCHORS.leaf import 消费，禁手写字面量；深绿光亮四源「上面深绿色，发亮」
      // ——osmanthus #38683a 深绿谱位对位独立取值（同绿对教训）；**全仓冠色零碰撞
      // 复核 2026-10-05：vs 物种表 27 行 + 覆写表全部色值——最近邻 euonymus leaf
      // 0x356844 (53,104,68) / osmanthus crownLeaf 0x496b4b (73,107,75) 三轴均分立
      // (Δ30/18/19 · Δ10/15/12)，无同值行**〕；undefined-preset〔散布恒 default 卡〕
      // 兜底位 = 常绿深绿圆丘相——**近远共用 leaf 直锚无分层（euonymus 同判——vs
      // osmanthus 远近分层首例的反向）**；皮色 0x7a7264 = **枝龄域老干端基色**
      // （PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem——老干谱系 Unknown 的 Spec 弱证据
      // 裁定句承接；**皮语言不立号第二例**：远景剪影项「灰褐干柱」经枝龄分置的
      // v≥6.5 端取值，euonymus oldStem 0x8a8478 同位差分独立取值）；variation =
      // 叶域转录（PIT_LEAF_VAR/PIT_TRANSLUCENCY_LEAF 常量直录：hue (0.96,1.00,
      // 1.05)↔(1.05,1.03,0.92) K 6.317 C 0.31 / luma **中心阻尼式 0.98+(fract−0.5)
      // ·0.10 → 单边式分布恒等换算 base = 0.98−0.05 = 0.93** span 0.10 K 4.531
      // C 0.47 / trans 0.55+0.45×(8.113+0.47)——**随机源结构性简化记档**：species
      // 变奏走逐叶 SDF 节点 hash（pitLh），canopy 卡无 SDF 节点域、随机源换
      // vLeafRand 逐卡〔euonymus 同位简化——分布族恒等〕；透射 0.21 革质叶弱端 ×
      // 深绿透光色 (0.47, 0.83, 0.33)——PIT_TRANSLUCENCY_LEAF（值域链：euonymus
      // 0.205 < **pittosporum = ligustrum** 0.21 < osmanthus 0.215——革质厚叶带
      // 独立值；花域零透射差分不进 canopy 单式）。

        wind: { heightScale: 0.66667, swayPhaseK: 111.317, swayPhaseC: 5.1, swayAmplitude: 0.020, swayFrequency: 1.35, flutterPhaseK: 88.419, flutterPhaseC: 9.2, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.317, hueC: 0.31, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.531, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 8.113, transC: 0.47, transColor: [0.47, 0.83, 0.33], transPeak: 0.21 },

    },
    crownPresets: {
      // 灌木族第二键（T014.2 Step 3c——**双卡 default+blossom 两行〔灌木族首例花相
      // 覆写行——观花常绿灌木的远景所见即所得〕+ 材质级变体不建行**；**色值经
      // PITTOPORUM_PRESET_COLOR_ANCHORS / PITTOPORUM_CROWN_BLOSSOM_COLOR import 消费
      // ——三处同源之三，禁手写字面量；单源在材质侧〔euonymus 同型 DAG〕+ blossom
      // 远读混相派生锚〔asset 入口锚表算术单源导出——osmanthus crownBlossom「锚即为
      // 本行设」同型的派生位〕**）：default = ANCHORS.leaf **0x31623e 深绿光亮**
      // （Spec §5 四源「上面深绿色，发亮」——常绿深绿圆丘/绿篱剪影 = 远距第一读向；
      // **近远共用 leaf 直锚无分层——euonymus 同判**；全仓冠色零碰撞——最近邻
      // euonymus 0x356844 / osmanthus crownLeaf 0x496b4b 三轴分立记档见物种表行注）/
      // blossom = PITTOPORUM_CROWN_BLOSSOM_COLOR **0x537a57 绿冠泛白花雾**（**灌木族
      // 首例花相远读混相——谱系链白系带灌木首点**：深绿冠 leaf × 顶生白簇点层
      // 〔白 #f5f2e8 ↔ 乳黄 #e8dcae 同簇转色两端中点 ≈ #efe7cb〕按 82:18 混相——花簇
      // 卡面积占比 ≈16–20% 的远读定档；**非近景朵色两端锚** flowerWhite/flowerCream
      // 〔朵级近色归 3b SDF 域——远冠混相 vs 近景朵级双端各表，三端锚分工纪律，
      // osmanthus/micromalus 同法〕）；variegata 不建行（**材质级变体 500 面级 canopy
      // 观距变体边带不可辨——未命中行 = 物种表 default 兜底**，euonymus aurea/albo
      // 同判）；无 autumn 行（常绿 + 果不建模〔灌木族果卡线候选第三数据点归族门〕
      // ——非季相卡位）

        default: {
          crownColor: PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
        },
        blossom: {
          crownColor: PITTOPORUM_CROWN_BLOSSOM_COLOR,
        },

    },
    stage: createPittosporumHandle,
    materials: { leaf: createPittosporumCanopyMaterial, bark: createPittosporumBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第三例行（T014.3 Step 3c——**shrub family 第三例：大体量宽幅常绿丛入
    // canopy 链**，数据驱动接入同 euonymus/pittosporum 两先例，算法体零改动、无
    // cast 面〔类型面同 pittosporum 行——ShrubShapeProfile 定稿态纯消费第三例的
    // 结构通道〕）：VIBURNUM_SHAPE_PROFILES 为 ShrubShapeProfile（014.3 契约
    // 定稿后首个纯消费成员——51/51 第三例验证），profiles 字段的结构通道 = proxy
    // 槽位路由（profileForSeed 只索引不消费字段）；运行时传出 profile 引用即
    // VIBURNUM_SHAPE_PROFILES[slot] 原件直喂 buildViburnumGeometry Low 档；preset
    // 固定 'default'——簇位表 rng 恒等不随卡（28439 双卡六组合恒等——骨架/簇位
    // 生成不读 preset，preset 只进消费后映射），canopy 收割面（簇表/groundShift/
    // 干基半径）与卡源无关；default = 散布链恒定卡相（provideSource 不携 preset
    // → 冠色 undefined → CROWN_PRESETS default 深绿行兜底——花相覆冠白花经
    // blossom 覆写行表达〔3c 双行接线，pittosporum 先例第二例〕）；**簇场散列重建
    // 分支沿 euonymus/pittosporum 法**（Low = 逐保留簇混布壳〔default 全叶壳——
    // stride 壳卡配对序判据不适用，euonymus 同位分支〕）+ **groundShift 账目沿
    // 干柱轴竖直位**（多干丛质心偏移的下沉不变量消解——第三消费例）；多干丛的
    // 干基半径采样（树皮组贴地带最大水平半径）= 基盘多干群联合半径——3–6m 级
    // 大体量宽丛的干柱剪影语义自然成立
  viburnum: {
    assetId: 'asset_shrub_viburnum',
    family: 'shrub',
    presets: ['default', 'blossom'],
    canopy: {
      profiles: VIBURNUM_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildViburnumGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第三消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus/pittosporum 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 灌木族第三例行（T014.3 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源〕、
      // 本行收口风动/变奏/干柱色转录；沿 euonymus/pittosporum「3b 先锁色、物种表行
      // 3c 落地回填」先例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关
      // 语法第三消费者——pittosporum 同型：花序卡高频低幅 0.0032 / 17+8·phase ∥
      // 对列叶卡中频中幅 0.0046 / 12+5·phase——大叶革质硬叶与 euonymus 叶档同值），
      // canopy 卡无 uv.y 域路由、单式取**多数档（对列叶卡——default 全对列叶卡 +
      // blossom 成叶 786/1533 ≈51% 卡位）**常数转录（mix 第一参数——pittosporum
      // 同参数位；另一档差 ≤1.4mm / ≤8 rad/s 在 canopy 观距不可辨——记档取舍；
      // drift-lock 提取器 viburnum 分支取 mix 第一参数）。缓摆/相位逐数直录 VIB_WIND
      // （hash 117.317/5.9 + 93.113/8.3 与先例相位流去相关；高度锚 0.22222 = 1/4.5
      // **预定锚直读**——profile slot-0 heightDomain [4.25, 0.5] 域中值 4.5 的锚同步
      // 轮口径〔3a 探针实测 slot-0 4.627/4.56 双卡偏差 +2.8%/+1.3%——default 微越
      // ±2% 一次锚准带、双卡合读 ⊂ ±10% 宽带，euonymus/pittosporum 灌木涌现带同款
      // 记档〕，本行随材质现值 drift-lock；摆幅 0.030 / 频率 1.26 为绝对物理量不随
      // 锚联动——**大体量灌木档**：灌木缩档 0.020 < viburnum 0.030 < 乔木 0.035–
      // 0.045——3–6m 丛高长杠杆的族内谱系独立值档）。冠色 = **default 卡（常绿深绿
      // 宽幅密丛）构造色 VIBURNUM_PRESET_COLOR_ANCHORS.leaf 0x2e5e40**〔三处同源
      // 之一——经 profile 侧 ANCHORS.leaf import 消费，禁手写字面量；「上面深绿色
      // 有光泽」四源——(46,94,64) G−R = 48 族内最深绿端；**全仓冠色零碰撞复核
      // 2026-10-06：vs 物种表 28 行 + 覆写表全部色值——最近邻 ligustrum 0x31592c
      // (49,89,44) / pittosporum leaf 0x31623e (49,98,62) / euonymus leaf 0x356844
      // (53,104,68) 三轴均分立，无同值行〕；undefined-preset〔散布恒 default 卡〕
      // 兜底位 = 常绿深绿宽幅密丛相——**近远共用 leaf 直锚无分层（euonymus/
      // pittosporum 同判——vs osmanthus 远近分层首例的反向）**；皮色 0x83786c =
      // **枝龄域老干端基色**（VIBURNUM_PRESET_COLOR_ANCHORS.oldStem——FOC「Bark
      // gray-brownish」+ FRPS 灰褐皮孔 + 柳州灰褐三源；**皮语言不立号第三例**：
      // 远景剪影项「灰褐干柱」经枝龄分置的 v≥6.5 端取值，euonymus 0x8a8478 /
      // pittosporum 0x7a7264 同位差分独立取值）；variation = 叶域转录（VIB_LEAF_VAR/
      // VIB_TRANSLUCENCY_LEAF 常量直录：hue (0.96,1.00,1.05)↔(1.05,1.03,0.92) K
      // 6.517 C 0.29 / luma **中心阻尼式 0.98+(fract−0.5)·0.10 → 单边式分布恒等
      // 换算 base = 0.98−0.05 = 0.93** span 0.10 K 4.417 C 0.43 / trans 0.55+
      // 0.45×(8.317+0.41)——**随机源结构性简化记档**：species 变奏走逐对 SDF 节点
      // hash（vibLh），canopy 卡无 SDF 节点域、随机源换 vLeafRand 逐卡〔euonymus/
      // pittosporum 同位简化——分布族恒等〕；透射 0.208 厚革质弱端 × 深绿透光色
      // (0.48, 0.84, 0.33)——VIB_TRANSLUCENCY_LEAF（值域链：euonymus 0.205 <
      // **viburnum 0.208** < ligustrum = pittosporum 0.21 < osmanthus 0.215——
      // awabuki thickly leathery 厚革质覆被弱透端独立值；花域零透射差分不进 canopy
      // 单式）。

        wind: { heightScale: 0.22222, swayPhaseK: 117.317, swayPhaseC: 5.9, swayAmplitude: 0.03, swayFrequency: 1.26, flutterPhaseK: 93.113, flutterPhaseC: 8.3, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: VIBURNUM_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.517, hueC: 0.29, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.417, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.41, transColor: [0.48, 0.84, 0.33], transPeak: 0.208 },

    },
    crownPresets: {
      // 灌木族第三键（T014.3 Step 3c——**双卡 default+blossom 两行〔灌木族第二例花相
      // 覆写行——大体量宽幅常绿丛的远景所见即所得〕；**色值经 VIBURNUM_PRESET_COLOR_
      // ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔纯数据文件
      // ——micromalus/lagerstroemia/osmanthus 第三种 DAG 直接复制，**灌木族首例的
      // profile 单源位**：014.3 Step 2 起 preset 色锚冻结表落 profile；blossom 远读
      // 混相锚 crownBlossom 冻结表直供——无需 asset 入口派生导出〔vs pittosporum
      // PITTOPORUM_CROWN_BLOSSOM_COLOR 的 asset 派生位——冻结表前移的 DAG 演进记档〕〕**）：
      // default = ANCHORS.leaf **0x2e5e40 深绿光泽**（Spec §5.1 四源「上面深绿色有光泽」
      // ——(46,94,64) G−R = 48 族内最深绿端——常绿深绿宽幅密丛/绿墙绿屏剪影 = 远距第一
      // 读向；**近远共用 leaf 直锚无分层——euonymus/pittosporum 同判**；全仓冠色零碰撞
      // ——最近邻 ligustrum/pittosporum/euonymus 三轴分立记档见物种表行注）/ blossom =
      // ANCHORS.crownBlossom **0x6a8b74 覆冠白花远读混相**（**「completely covering
      // the plant」覆冠直句 [6] 的高花盖度端**：深绿冠 leaf × 覆冠白花层 flowerWhite
      // ≈ 70:30 派生锚——vs pittosporum 82:18 照片远距 18.3% 覆盖实测带的更稀端；
      // **非近景朵色两端锚** flowerWhite #f6f4ec / flowerCream #efe7c6〔朵级白→黄白
      // 同簇转色归 3b SDF 域——远冠混相 vs 近景朵级双端各表，三端锚分工，osmanthus/
      // pittosporum 同法〕；crownBlossom 锚即为本行设〔profile Step 2 冻结表设位〕；
      // **3c 像素量化对账收口（2026-10-06）**：M25 白覆盖实测 41.4%（白系双轴三分口径
      // ——亮支 15.3 + 蓝移支 26.0）∈ **白点层带 [0.30,0.55]**〔osmanthus 常绿花叶同放
      // 同构口径——结构性同类先例带；满壳白系带 [0.75,0.90] 属落叶先花后叶型不适用〕
      // ——裁定 B：花卡配比 0.48–0.55 记档为结构读数不强回调，实测记档归 Step 4 判读
      // ，冠变干不变）；
      // 无 clipped 行（裁定 5 不建——盒形包络新契约位记档归族门）/ 无变体行
      // （'Variegatum' 查证不成立）/ 无 autumn 行（常绿 + 果不建模——非季相卡位）

        default: {
          crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.leaf,
        },
        blossom: {
          crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.crownBlossom,
        },

    },
    stage: createViburnumHandle,
    materials: { leaf: createViburnumCanopyMaterial, bark: createViburnumBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第四例行（T014.4 Step 3c——**shrub family 第四例：M8 小体量 cane 疏朗丛入
    // canopy 链**，数据驱动接入同 euonymus/pittosporum/viburnum 三先例，算法体零改动、
    // 无 cast 面〔类型面同 viburnum 行——ShrubShapeProfile 定稿态纯消费第二例的
    // 结构通道〕）：NANDINA_SHAPE_PROFILES 为 ShrubShapeProfile，profiles 字段的
    // 结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；运行时传出
    // profile 引用即 NANDINA_SHAPE_PROFILES[slot] 原件直喂 buildNandinaGeometry Low
    // 档；preset 固定 'default'——簇位表 rng 恒等不随卡（4356 双卡六组合恒等——
    // 骨架/簇位生成不读 preset，preset 只进消费后映射），canopy 收割面（簇表/
    // groundShift/干基半径）与卡源无关；default = 散布链恒定卡相（provideSource 不携
    // preset → 冠色 undefined → CROWN_PRESETS default 深绿行兜底——秋冬红叶红果同窗
    // 经 autumn 覆写行表达〔3c 双行接线，**族内首例 autumn id 冠色行**〕）；簇场
    // 散列重建分支沿 euonymus/pittosporum/viburnum 法（Low = 逐保留簇壳卡〔两卡同
    // default——stride 壳卡配对序判据不适用，euonymus 同位分支〕）+ groundShift 账目
    // 沿干柱轴竖直位（多干丛质心偏移的下沉不变量消解——第四消费例）；多干丛的
    // 干基半径采样（树皮组贴地带最大水平半径）= 基盘多干群联合半径——1–2m 级
    // 小体量疏朗丛的干柱剪影语义自然成立
  nandina: {
    assetId: 'asset_shrub_nandina',
    family: 'shrub',
    presets: ['default', 'autumn'],
    canopy: {
      profiles: NANDINA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildNandinaGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第四消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus/pittosporum/viburnum 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'all-clusters',
    },
    canopyMaterial: {
      // 灌木族第四例行（T014.4 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源〕、
      // 本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种表行 3c 落地回填」先例第四
      // 例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关语法第四消费者
      // ——pittosporum/viburnum 同型：复叶大卡低频大幅 0.0075 / 9+5·phase ∥ 果序卡
      // 顶梢慢摆 0.0046 / 6+4·phase——大平展卡惯量 vs 浆果质量集中），canopy 卡无
      // uv.y 域路由、单式取**多数档（复叶卡——default 全复叶 + autumn 复叶 75/79 ≈
      // 95% 卡位）**常数转录（mix 第一参数——pittosporum/viburnum 同参数位；另一档
      // 差 ≤2.9mm / ≤8 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // nandina 分支取 mix 第一参数）。缓摆/相位逐数直录 NAN_WIND（hash 119.713/4.7
      // + 94.317/6.9 与先例相位流去相关；高度锚 0.71429 = 1/1.40 **预定锚直读**——
      // profile slot-0 heightDomain [1.32, 0.16] 域中值 1.40 的锚同步轮口径〔3c 探针
      // 实测 slot-0 1.335 双卡同值偏差 −4.6% ⊂ ±10% 宽带，euonymus/pittosporum/
      // viburnum 灌木涌现带同款记档〕，本行随材质现值 drift-lock；摆幅 0.020 /
      // 频率 1.35 为绝对物理量不随锚联动——**小体量灌木档**：euonymus = pittosporum
      // 0.020 < nandina 同档 0.020 < viburnum 0.030 < 乔木 0.035–0.045——1–2m 丛高
      // 短杠杆的族内谱系小体量端）。冠色 = **default 卡（常绿深绿疏朗丛）构造色
      // NANDINA_PRESET_COLOR_ANCHORS.leaf 0x2c5a4c**〔三处同源之一——经 profile 侧
      // ANCHORS.leaf import 消费，禁手写字面量；「上面深绿色」FRPS 主锚——(44,90,76)
      // G−R = 46 深绿 + B−R = 32 蓝绿 undertone 保守内置〔NC State bluish-green 张力
      // 端分置〕；全仓冠色零碰撞复核 2026-10-06：vs 物种表 29 行 + 覆写表全部色值
      // ——最近邻 viburnum 0x2e5e40 (46,94,64)〔G/B 双轴分立〕/ euonymus 0x356844
      // (53,104,68) / pittosporum 0x31623e (49,98,62)，无同值行〕；undefined-preset
      // 〔散布恒 default 卡〕兜底位 = 常绿深绿疏朗丛相——近远共用 leaf 直锚无分层
      // （euonymus/pittosporum/viburnum 同判）；皮色 0x8c8a84 = **枝龄域老干端基色**
      // （NANDINA_PRESET_COLOR_ANCHORS.oldStem——FRPS「老后呈灰色」直读 + 光滑无毛；
      // **皮语言不立号第四例**：远景剪影项「灰干柱」经枝龄分置的 v≥6.5 端取值，
      // euonymus 0x8a8478 / pittosporum 0x7a7264 / viburnum 0x83786c 同位差分独立取值
      // ——志书「灰色」直读的中性灰端）；variation = 叶域转录（NAN_LEAF_VAR/
      // NAN_TRANSLUCENCY_LEAF 常量直录：hue (0.95,1.00,1.07)↔(1.05,1.03,0.92) K
      // 6.517 C 0.29 / luma **中心阻尼式 0.98+(fract−0.5)·0.10 → 单边式分布恒等
      // 换算 base = 0.93** span 0.10 K 4.417 C 0.43 / trans 0.55+0.45×(8.317+0.41)
      // ——**随机源结构性简化记档**：species 变奏走逐小叶 SDF 节点 hash（nanLh），
      // canopy 卡无 SDF 节点域、随机源换 vLeafRand 逐卡〔euonymus/pittosporum/
      // viburnum 同位简化——分布族恒等〕；透射 **0.24 薄革质独立值** × 深绿透光色
      // (0.50, 0.86, 0.34)——NAN_TRANSLUCENCY_LEAF（值域链：euonymus 0.205 <
      // viburnum 0.208 < ligustrum = pittosporum 0.21 < osmanthus 0.215 <
      // **nandina 0.24**——「薄革质/weakly leathery」介于革质厚叶带与纸质间的独立值
      // ；果域零透射差分不进 canopy 单式）。

        wind: { heightScale: 0.71429, swayPhaseK: 119.713, swayPhaseC: 4.7, swayAmplitude: 0.02, swayFrequency: 1.35, flutterPhaseK: 94.317, flutterPhaseC: 6.9, flutterAmplitude: 0.0075, flutterFrequencyBase: 9, flutterFrequencySpan: 5 },
        crownColor: NANDINA_PRESET_COLOR_ANCHORS.leaf,
        trunkColor: NANDINA_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.07], hueWarm: [1.05, 1.03, 0.92], hueK: 6.517, hueC: 0.29, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.417, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.41, transColor: [0.5, 0.86, 0.34], transPeak: 0.24 },

    },
    crownPresets: {
      // 灌木族第四键（T014.4 Step 3c——**双卡 default+autumn 两行〔族内首例 autumn id
      // 冠色行——观叶季相覆写，T024 域承接 + 果卡线开线首例的冠色面〕；**色值经
      // NANDINA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源
      // 在 profile〔纯数据文件——viburnum 灌木首例 DAG 第二例〕**）：
      // default = ANCHORS.leaf **0x2c5a4c 深绿**（「上面深绿色」FRPS 主锚志书级 +
      // bluish-green 张力端分置〔蓝绿调 undertone 归 3b 键控〕——(44,90,76) G−R = 46
      // ——常绿深绿疏朗丛/石景配植造型剪影 = 远距第一读向；近远共用 leaf 直锚无分层
      // ——euonymus/pittosporum/viburnum 同判；全仓冠色零碰撞——最近邻
      // viburnum/euonymus/pittosporum 三轴分立记档见物种表行注）/ autumn =
      // ANCHORS.crownAutumn **0x7b3a41 红叶红果同窗远读混相**（= autumn×0.65 +
      // leaf×0.25 + fruit×0.10 **65:25:10 派生锚**——P3「约半树红橙铜调叶冠 + 红果
      // 同窗」的远读混相〔红叶主导 + 绿叶保留 + 红果点彩〕；**crownAutumn 锚即为
      // 本行设**〔profile Step 2 冻结表设位——「3c coverage 实测归收尾」注的兑现位〕
      // ；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡内容〕；
      // 3c 像素量化对账读数归 Step 4 判读〔红紫覆盖复合口径——红支 r 主导 + 红点层
      // 工具〕）；无 clipped 行（裁定 6 不建——本种消费形制无修剪几何语义）/ 无变体行
      // （'Nana'/'Fire Power' 不育矮型组与原种身份反向——记档归族门变体线）。

        default: {
          crownColor: NANDINA_PRESET_COLOR_ANCHORS.leaf,
        },
        autumn: {
          crownColor: NANDINA_PRESET_COLOR_ANCHORS.crownAutumn,
        },

    },
    stage: createNandinaHandle,
    materials: { leaf: createNandinaCanopyMaterial, bark: createNandinaBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第五例行（T014.5 Step 3c——**shrub family 第五例：观花落叶密丛入
    // canopy 链**，数据驱动接入同 euonymus/pittosporum/viburnum/nandina 四先例，
    // 算法体零改动、无 cast 面〔类型面同 nandina 行——ShrubShapeProfile 定稿态
    // 纯消费第三例的结构通道〕）：HIBISCUS_SHAPE_PROFILES 为 ShrubShapeProfile，
    // profiles 字段的结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；
    // 运行时传出 profile 引用即 HIBISCUS_SHAPE_PROFILES[slot] 原件直喂
    // buildHibiscusGeometry Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡
    // （36948 双卡六组合恒等——骨架/簇位/卡候选生成不读 preset，preset 只进消费后
    // 映射），canopy 收割面（簇表/groundShift/干基半径）与卡源无关；default =
    // 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined → CROWN_PRESETS
    // default 淡紫粉紫花色冠混相 crownBlossom 兜底——**观花资产远读身份位：花卡
    // @canopy 观距亚像素，花色冠混相经冠色行承载**〔无花绿叶态经 foliage 覆写行
    // 表达——3c 双行接线第五例〕）；**簇场散列重建分支沿 euonymus 法**（Low =
    // 逐保留簇壳卡〔default 含花面壳卡人口——stride 壳卡配对序判据不适用，
    // euonymus 同位分支〕）+ groundShift 账目沿干柱轴竖直位（多干丛质心偏移的
    // 下沉不变量消解——第五消费例）；多干丛的干基半径采样（树皮组贴地带最大水平
    // 半径）= 基盘多干群联合半径——2.4–4m 级密丛的干柱剪影语义自然成立
  hibiscus: {
    assetId: 'asset_shrub_hibiscus',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: HIBISCUS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildHibiscusGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第五消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus/pittosporum/viburnum/nandina 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第五例行（T014.5 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源〕、
      // 本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种表行 3c 落地回填」先例第五
      // 例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关语法第五消费者
      // ——pittosporum/viburnum/nandina 同型：花卡高频低幅 0.0030/17+8〔纸质轻瓣
      // ——yedoensis 花卡先例语义 + aBend 契约实值〕∥ 叶卡中频中幅 0.0046/12+5
      // 〔菱形薄叶硬枝——euonymus tier 语义同值〕），canopy 卡无 uv.y 域路由、单式
      // 取**多数档（叶卡——default 叶 2573/2770 ≈93% 卡位）**常数转录（mix 第一
      // 参数——pittosporum/viburnum/nandina 同参数位；另一档差 ≤1.6mm/≤8 rad/s 在
      // canopy 观距不可辨——记档取舍；drift-lock 提取器 hibiscus 分支取 mix 第一
      // 参数）。缓摆/相位逐数直录 HIB_WIND（hash 113.917/6.3 + 91.713/7.7 与先例
      // 相位流去相关；高度锚 0.38462 = 1/2.6 **2.6m 本地单源直读**——任务书裁定 7
      // slot-0 锚〔合并对账项③：profile 未落地材质侧本地常量；3a 探针实测 slot-0
      // 2.668 双卡同值偏差 +2.6% ⊂ ±10% 宽带，越 ±2% 锚准带归校准轮回调〕，本行随
      // 材质现值 drift-lock；摆幅 0.024 / 频率 1.31 为绝对物理量不随锚联动——
      // **中大灌木档**：小体量 0.020〔euonymus/pittosporum/nandina 1.3–1.5m〕<
      // **hibiscus 0.024** < 大体量 viburnum 0.030〔4.5m〕< 乔木 0.035–0.045——
      // 2.4–4m 丛高中杠杆的族内谱系独立值档）。冠色 = **default 卡（盛花绿叶同放
      // 满丛）远距混相 HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom 0xc9bdd1**〔三处
      // 同源之一——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；
      // 淡紫粉花 × 浓绿叶远距混相端 (201,189,209) B−R = +8 紫端——**观花资产物种表
      // 值 = default 花相混色〔yedoensis 花相白兜底的同型第五例〕：花卡 @canopy
      // 观距亚像素，花色冠混相远读身份位经冠色行承载**；全仓冠色零碰撞复核
      // 2026-10-07：vs 物种表 30 行 + 覆写表全部色值——最近邻 lagerstroemia
      // crownBlossom 0xcbbfd4 (203,191,212)〔谱系链第八点紫端邻位——R/G/B 三轴
      // 2/2/3 分位差分立，无同值行〕；undefined-preset〔散布恒 default 卡〕兜底位
      // = 盛花淡紫粉紫混相相——**无花绿叶态经 foliage 覆写行 leaf 0x3a6344 表达
      // 〔远近所见即所得〕**；皮色 0x83756a = **枝龄域老干端基色**（HIBISCUS_
      // PRESET_COLOR_ANCHORS.oldStem——**Spec Unknown 端工程设定记档**；**皮语言
      // 不立号第五例**：远景剪影项「灰褐干柱」经枝龄分置的 v≥6.42 端取值，
      // euonymus 0x8a8478 / pittosporum 0x7a7264 / viburnum 0x83786c / nandina
      // 0x8c8a84 同位差分独立取值）；variation = 叶域转录（HIB_LEAF_VAR/
      // HIB_TRANSLUCENCY_LEAF 常量直录：hue (0.95,1.00,1.05)↔(1.06,1.04,0.90) K
      // 6.517 C 0.33 / luma **单边式直录 0.92+0.14·fract**（vs 前四例中心阻尼式
      // ——species 侧 hibLuma 本就是单边式，无分布恒等换算）/ trans 0.55+0.45×
      // (7.717+0.37)——**随机源结构性简化记档**：species 变奏走逐叶 SDF 节点 hash
      // （hibLh），canopy 卡无 SDF 节点域、随机源换 vLeafRand 逐卡〔四先例同位简化
      // ——分布族恒等〕；透射 **0.33 纸质叶带上沿** × 绿黄透光色 (0.52, 0.87,
      // 0.36)——HIB_TRANSLUCENCY_LEAF（值域链：euonymus 0.205 < viburnum 0.208 <
      // ligustrum = pittosporum 0.21 < osmanthus 0.215 < nandina 0.24 <
      // **hibiscus 0.33**——「纸质」瓣质同谱位上探；花域 0.19 纸质瓣透差分不进
      // canopy 单式）。

        wind: { heightScale: 0.38462, swayPhaseK: 113.917, swayPhaseC: 6.3, swayAmplitude: 0.024, swayFrequency: 1.31, flutterPhaseK: 91.713, flutterPhaseC: 7.7, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: HIBISCUS_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.317, lumaC: 0.41, transBase: 0.55, transSpan: 0.45, transK: 7.717, transC: 0.37, transColor: [0.52, 0.87, 0.36], transPeak: 0.33 },

    },
    crownPresets: {
      // 灌木族第五键（T014.5 Step 3c——**双卡 default+foliage 两行〔'foliage' id 域
      // 灌木首例语义位——yedoensis/persica/mume 乔木三例后第四消费者；无 autumn 行
      // （落叶灌木——裸枝冬态与黄叶秋相均非身份级色征，任务书裁定 6 记档归族门季相
      // 线）/ 无 clipped / 无变体行〕；**色值经 HIBISCUS_PRESET_COLOR_ANCHORS import
      // 消费——三处同源之三，禁手写字面量；单源在 profile〔nandina DAG 直接复制
      // 第三例〕**）：default = ANCHORS.crownBlossom **0xc9bdd1 淡紫粉花 × 浓绿叶
      // 远距混相**（(201,189,209) B−R = +8 紫端——花色谱淡紫/淡紫粉紫主位的远读
      // 混相统计态；**观花资产远读身份位**：朵级腋生花卡 @canopy 观距亚像素 ⇒ 花色
      // 冠混相经本行承载〔default 命中 = 物种表 crownColor 同值——yedoensis 花相
      // 兜底同型第五例〕；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry
      // 只分卡内容〕；3c 像素量化对账读数归 Step 4 判读〔淡紫粉覆盖复合口径——紫
      // 支 B 主导 + 花点层工具〕）/ foliage = ANCHORS.leaf **0x3a6344 盛夏浓绿**
      // （无花绿叶态——花后/非盛花读向的绿叶冠；叶色两卡同源〔材质叶域 GLSL 逐字
      // 同源〕，远近所见即所得）。

        default: {
          crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.leaf,
        },

    },
    stage: createHibiscusHandle,
    materials: { leaf: createHibiscusCanopyMaterial, bark: createHibiscusBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第六例行（T014.6 Step 3c——**shrub family 第六例：观花落叶密丛入
    // canopy 链**，数据驱动接入同 euonymus/pittosporum/viburnum/nandina/hibiscus
    // 五先例，算法体零改动、无 cast 面〔类型面同 hibiscus 行——ShrubShapeProfile
    // 定稿态纯消费第四例的结构通道〕）：ROSA_SHAPE_PROFILES 为 ShrubShapeProfile，
    // profiles 字段的结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；
    // 运行时传出 profile 引用即 ROSA_SHAPE_PROFILES[slot] 原件直喂
    // buildRosaGeometry Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡
    // （24198 双卡六组合恒等——骨架/簇位/卡候选生成不读 preset，preset 只进消费
    // 后映射），canopy 收割面（簇表/groundShift/干基半径）与卡源无关；default =
    // 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined → CROWN_PRESETS
    // default 红粉花色冠混相 crownBlossom 兜底——**观花资产远读身份位：花卡
    // @canopy 观距亚像素，花色冠混相经冠色行承载**〔无花绿叶态经 foliage 覆写行
    // crownFoliage 表达——3c 双行接线第六例，本资产新增键〕）；**簇场散列重建
    // 分支沿 euonymus 法**（Low = 逐保留簇复叶壳卡〔default 含花面壳卡人口
    // ——stride 壳卡配对序判据不适用，euonymus/hibiscus 同位分支〕）+
    // groundShift 账目沿干柱轴竖直位（多干丛质心偏移的下沉不变量消解——第六
    // 消费例）；多干丛的干基半径采样（树皮组贴地带最大水平半径）= 基盘多干群
    // 联合半径——1–2m 级密丛的干柱剪影语义自然成立
  rosa: {
    assetId: 'asset_shrub_rosa',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: ROSA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildRosaGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第六消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus/pittosporum/viburnum/nandina/hibiscus 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第六例行（T014.6 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源〕、
      // 本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种表行 3c 落地回填」先例第六
      // 例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关语法第六消费者
      // ——pittosporum/viburnum/nandina/hibiscus 同型：花卡高频低幅 0.0030/17+8
      // 〔纸质轻瓣——yedoensis/hibiscus 花卡先例语义 + aBend 契约实值〕∥ 复叶卡
      // 中频中幅 0.0052/11+5〔0.05–0.11m 复叶中卡惯量——nandina 大平展卡下、
      // euonymus 小叶卡上的中卡档〕），canopy 卡无 uv.y 域路由、单式取**多数档
      // （复叶卡——default 复叶 1326/1515 ≈88% 卡位）**常数转录（mix 第一参数
      // ——pittosporum/viburnum/nandina/hibiscus 同参数位；另一档差 ≤2.2mm/≤9
      // rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器 rosa 分支取 mix
      // 第一参数）。缓摆/相位逐数直录 ROS_WIND（hash 117.313/5.9 + 89.517/8.3 与
      // 先例相位流去相关；高度锚 0.66667 = 1/1.5 **1.5m 本地单源直读**——任务书
      // 裁定 7 slot-0 锚〔合并对账项③：profile heightDomain 域中值 ≈1.52 偏差
      // 1.3% < 2% 容差锚维持〕，本行随材质现值 drift-lock；摆幅 0.021 / 频率
      // 1.33 为绝对物理量不随锚联动——**中小灌木档**：小体量 0.020〔euonymus/
      // pittosporum/nandina 1.3–1.5m 同段〕< rosa 0.021 < 中大 hibiscus 0.024
      // 〔2.6m〕< 大体量 viburnum 0.030〔4.5m〕——1–2m 丛高中杠杆的族内谱系
      // 独立值档）。冠色 = **default 卡（连续盛花绿叶同放满丛）远距混相
      // ROSA_PRESET_COLOR_ANCHORS.crownBlossom 0xa05855**〔三处同源之一——经
      // profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；红主读向
      // 花 × 暗绿叶远距混相端 (160,88,85)——R 通道主相红调〔「月月红」名锚红主
      // 读向的远读统计混相主位〕——**观花资产物种表值 = default 花相混色
      // 〔yedoensis 花相兜底/hibiscus 混相分层同型第六例〕：花卡 @canopy 观距
      // 亚像素，花色冠混相远读身份位经冠色行承载**；全仓冠色零碰撞复核
      // 2026-10-02：vs 物种表 31 行 + 覆写表全部色值——最近邻 nandina autumn
      // crownAutumn 0x7b3a41 (123,58,65)〔R/G/B 三轴 37/30/20 分位差分立，无同值
      // 行〕；undefined-preset〔散布恒 default 卡〕兜底位 = 连续盛花红粉混相
      // ——**无花绿叶态经 foliage 覆写行 crownFoliage 0x40704a 表达〔本资产新增
      // 键——hibiscus 单 crownBlossom + leaf 直锚的卡序反转第二例扩展：观花资产
      // 无花态冠色 = 远距读向端非近景记账位〕**；皮色 0x7d6a5e = **枝龄域老干端
      // 基色**（ROSA_PRESET_COLOR_ANCHORS.oldStem——NC State 褐端直读；**皮语言
      // 不立号第六例**：远景剪影项「褐干柱」经枝龄三段分置的 v≥6.42 端取值，
      // euonymus/pittosporum/viburnum/nandina/hibiscus 同位差分独立取值——三段
      // 谱红紫嫩端族内首例归 3b 近景位）；variation = 叶域转录（ROS_LEAF_VAR/
      // ROS_TRANSLUCENCY 叶域分支直录：hue (0.95,1.00,1.04)↔(1.06,1.04,0.91)
      // K 6.517 C 0.37 / luma **单边式直录 0.93+0.13·fract**（hibiscus 单边式
      // 第二例）/ trans 0.55+0.45×(7.917+0.37)——**随机源结构性简化记档**：
      // species 变奏走逐叶 SDF 节点 hash（rosLh），canopy 卡无 SDF 节点域、随机源
      // 换 vLeafRand 逐卡〔五先例同位简化——分布族恒等〕；透射 **0.27 草本半
      // 光泽独立值**（值域链：nandina 薄革质 0.24 < **rosa 0.27** < hibiscus 纸质
      // 0.33——「常带光泽」草本叶介于革质与纸质间）× 绿黄透光色 (0.50, 0.86,
      // 0.34)——花域 0.19 纸质瓣透差分不进 canopy 单式（hibiscus 同判取舍）。

        wind: { heightScale: 0.66667, swayPhaseK: 117.313, swayPhaseC: 5.9, swayAmplitude: 0.021, swayFrequency: 1.33, flutterPhaseK: 89.517, flutterPhaseC: 8.3, flutterAmplitude: 0.0052, flutterFrequencyBase: 11, flutterFrequencySpan: 5 },
        crownColor: ROSA_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: ROSA_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.04], hueWarm: [1.06, 1.04, 0.91], hueK: 6.517, hueC: 0.37, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.517, lumaC: 0.37, transBase: 0.55, transSpan: 0.45, transK: 7.917, transC: 0.37, transColor: [0.5, 0.86, 0.34], transPeak: 0.27 },

    },
    crownPresets: {
      // 灌木族第六键（T014.6 Step 3c——**双卡 default+foliage 两行〔卡序反转第二例
      // ——观花子域族内惯例成立判定，任务书裁定 2；无 autumn 行（落叶灌木——裸枝
      // 冬态非身份级色征，裁定 8 记档归族门季相线）/ 无 clipped / 无变体行（现代
      // 月季品种群 + 三变种谱归族门变体线——裁定 6）〕；**色值经
      // ROSA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；单源
      // 在 profile〔nandina/hibiscus DAG 直接复制第四例〕**）：default =
      // ANCHORS.crownBlossom **0xa05855 红主读向花 × 暗绿叶远距混相**（(160,88,85)
      // ——R 通道主相红调〔「月月红」名锚红主读向 + FRPS 红首列的远读统计混相
      // 主位〕；**观花资产远读身份位**：朵级半重瓣花卡 @canopy 观距亚像素 ⇒ 花色
      // 冠混相经本行承载〔default 命中 = 物种表 crownColor 同值——yedoensis 花相
      // 兜底/hibiscus 混相分层同型第六例〕；**冠变干不变**：两卡干/骨架/皮相同渲
      // 〔presetSplitsGeometry 只分卡内容〕；3c 像素量化对账读数归 Step 4 判读
      // 〔红粉覆盖复合口径——红支 R 主导四端点谱 + 花点层工具，对照观花先例带
      // [0.25,0.55]——落带外只记档上报不硬回调〕）/ foliage = ANCHORS.
      // crownFoliage **0x40704a 绿叶丛**（无花绿叶态——花后/非盛花读向的绿叶冠；
      // **本资产新增键**：叶绿锚 leaf 0x2f5a37 的远距提亮派生端 (64,112,74)
      // ——观花资产无花态冠色 = 远距读向端非近景记账位〔hibiscus 单 crownBlossom
      // + leaf 直锚的卡序反转第二例扩展——双键双行需求〕；叶色两卡同源〔材质
      // 叶域 GLSL 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: ROSA_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: ROSA_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createRosaHandle,
    materials: { leaf: createRosaCanopyMaterial, bark: createRosaBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第七例行（T014.7 Step 3c——**shrub family 第七例：观花半常绿密丛入
    // canopy 链**，数据驱动接入同 euonymus/pittosporum/viburnum/nandina/hibiscus/
    // rosa 六先例，算法体零改动、无 cast 面〔类型面同 rosa 行——ShrubShapeProfile
    // 定稿态纯消费第五例的结构通道〕）：RHODODENDRON_SHAPE_PROFILES 为
    // ShrubShapeProfile，profiles 字段的结构通道 = proxy 槽位路由（profileForSeed
    // 只索引不消费字段）；运行时传出 profile 引用即 RHODODENDRON_SHAPE_PROFILES
    // [slot] 原件直喂 buildRhododendronGeometry Low 档；preset 固定 'default'——
    // 簇位表 rng 恒等不随卡（六组合真流实测——骨架/簇位/卡候选生成不读 preset，
    // preset 只进消费后映射），canopy 收割面（簇表/groundShift/干基半径）与卡源
    // 无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined
    // → CROWN_PRESETS default 鲜红花色冠混相 crownBlossom 兜底——**观花资产远读
    // 身份位：花卡 @canopy 观距亚像素，花色冠混相经冠色行承载**〔无花绿叶态经
    // foliage 覆写行 crownFoliage 表达——3c 双行接线第七例，本资产新增键〕）；
    // **簇场散列重建分支沿 euonymus 法**（Low = 逐保留簇单叶壳卡〔default 含花面
    // 壳卡人口——stride 壳卡配对序判据不适用，euonymus/hibiscus/rosa 同位分支〕
    // ）+ groundShift 账目沿干柱轴竖直位（多干丛质心偏移的下沉不变量消解——第七
    // 消费例）；多干丛的干基半径采样（树皮组贴地带最大水平半径）= 基盘多干群
    // 联合半径——1–2.5m 级密丛的干柱剪影语义自然成立
  rhododendron: {
    assetId: 'asset_shrub_rhododendron',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: RHODODENDRON_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildRhododendronGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第七消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus/pittosporum/viburnum/nandina/
      // hibiscus/rosa 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第七例行（T014.7 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源〕、
      // 本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种表行 3c 落地回填」先例第
      // 七例）：**快颤两档经 uv.y 3.0 域卡种路由**（spectabilis 域开关语法第七消费者
      // ——pittosporum/viburnum/nandina/hibiscus/rosa 同型：花卡高频低幅 0.0030/
      // 17+8〔纸质漏斗瓣——hibiscus/rosa 花卡先例语义 + aBend 契约实值〕∥ 单叶卡
      // 中频中幅 0.0046/12+5〔0.03–0.05m 互生单叶小卡惯量——euonymus 小叶卡同档〕
      // ），canopy 卡无 uv.y 域路由、单式取**多数档（单叶卡——default 单叶 2072/
      // 2284 ≈91% 卡位〔校准轮后——q≥0.72 花路由扩容〕）**常数转录（mix 第一参数——rosa 同参数位；另一档差
      // ≤1.6mm/≤9 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // rhododendron 分支取 mix 第一参数）。缓摆/相位逐数直录 RHO_WIND（hash
      // 117.373/6.7 与 91.119/7.9 与先例相位流去相关；高度锚 0.66667 = 1/1.5
      // **1.5m 本地单源直读**——任务书裁定 8 slot-0 锚〔合并对账项③：profile
      // heightDomain 域中值 1.50 = 涌现 1.4880 偏差 0.8% < 2% 容差锚维持〕，本行
      // 随材质现值 drift-lock；摆幅 0.021 / 频率 1.33 为绝对物理量不随锚联动——
      // **1.5m 中小灌木档**：rosa 同档同值〔细枝密丛「分枝多而纤细」不开新值——
      // 小体量 0.020 < 0.021 < 中大 hibiscus 0.024 谱系位复用〕）。冠色 = **default
      // 卡（盛花满丛花被覆）远距混相 RHODODENDRON_PRESET_COLOR_ANCHORS.
      // crownBlossom 0xa45748**〔三处同源之一——经 profile 侧 ANCHORS.
      // crownBlossom import 消费，禁手写字面量；鲜红花被覆 × 暗绿叶远距混相端
      // (164,87,72)——R 通道主相暖红调〔「映山红」名锚鲜红主读向 + FOC "bright
      // to dark red" 主的远读统计混相主位〕——**观花资产物种表值 = default 花相
      // 混色〔yedoensis 花相兜底/hibiscus 混相分层同型第七例〕：花卡 @canopy
      // 观距亚像素，花色冠混相远读身份位经冠色行承载**；undefined-preset〔散布
      // 恒 default 卡〕兜底位 = 盛花鲜红混相——**无花绿叶态经 foliage 覆写行
      // crownFoliage 0x417050 表达〔本资产新增键——rosa crownFoliage 同构第三例：
      // 观花资产无花态冠色 = 远距读向端非近景记账位〕**；皮色 0x857a58 = **枝龄
      // 域老干端基色**（RHODODENDRON_PRESET_COLOR_ANCHORS.oldStem——「老枝灰黄色」
      // Single-source 直读；**皮语言不立号第七例**：远景剪影项「灰黄干柱」经枝龄
      // 两段分置的 v≥6.0 端取值，euonymus/pittosporum/viburnum/nandina/hibiscus/
      // rosa 同位差分独立取值——两段谱无中段〔vs rosa 三段〕归 3b 近景位〕；
      // variation = 叶域转录（RHO_LEAF_VAR/RHO_TRANSLUCENCY 叶域分支直录：hue
      // (0.95,1.00,1.05)↔(1.06,1.04,0.91) K 6.517 C 0.37 / luma **单边式直录
      // 0.93+0.13·fract**（rosa 单边式第三例）/ trans 0.55+0.45×(7.917+0.37)
      // ——**随机源结构性简化记档**：species 变奏走逐叶 SDF 节点 hash（rhoLh），
      // canopy 卡无 SDF 节点域、随机源换 vLeafRand 逐卡〔六先例同位简化——分布族
      // 恒等〕；透射 **0.24 糙伏毛哑光端**（值域链：nandina 薄革质 0.24 = **本例
      // 0.24** < rosa 草本半光泽 0.27 < hibiscus 纸质 0.33——「两面糙伏毛」哑光
      // 上抬与革质并列暗端）× 绿黄透光色 (0.50, 0.85, 0.35)——花域透差不进 canopy
      // 单式（rosa 同判取舍）。

        wind: { heightScale: 0.66667, swayPhaseK: 117.373, swayPhaseC: 6.7, swayAmplitude: 0.021, swayFrequency: 1.33, flutterPhaseK: 91.119, flutterPhaseC: 7.9, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: RHODODENDRON_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.91], hueK: 6.517, hueC: 0.37, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.517, lumaC: 0.37, transBase: 0.55, transSpan: 0.45, transK: 7.917, transC: 0.37, transColor: [0.5, 0.85, 0.35], transPeak: 0.24 },

    },
    crownPresets: {
      // 灌木族第七键（T014.7 Step 3c——**双卡 default+foliage 两行〔卡序反转惯例
      // 第三例——两例即惯例后首个纯消费验证，任务书裁定 2；无 autumn 行（半常绿
      // ——裸枝冬态非身份级色征，裁定 7 记档归族门季相线）/ 无 clipped / 无变体
      // 行（var. mesembrinum + azalea 品种群归族门变体线——裁定 9）〕；**色值经
      // RHODODENDRON_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写
      // 字面量；单源在 profile〔nandina/hibiscus/rosa DAG 直接复制第五例〕**）：
      // default = ANCHORS.crownBlossom **0xa45748 鲜红花被覆 × 暗绿叶远距混相**
      // （(164,87,72)——R 通道主相暖红调〔「映山红」名锚鲜红主读向 + FOC "bright
      // to dark red" 主的远读统计混相主位〕；**观花资产远读身份位**：顶生簇朵级
      // 漏斗花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种
      // 表 crownColor 同值——yedoensis 花相兜底/hibiscus 混相分层同型第七例〕；
      // **冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡内容〕；
      // 3c 像素量化对账读数归 Step 4 判读〔鲜红覆盖复合口径——红支 R 主导四端点
      // 谱 + 花点层工具，对照观花先例带 [0.25,0.55]——落带外只记档上报不硬回调〕
      // ）/ foliage = ANCHORS.crownFoliage **0x417050 绿叶丛**（无花绿叶态——花后
      // /非盛花读向的绿叶冠；**本资产新增键**：叶绿锚 leaf 0x335c46 的远距提亮
      // 派生端 (65,112,80)——观花资产无花态冠色 = 远距读向端非近景记账位〔rosa
      // crownFoliage 同构第三例——双键双行需求〕；叶色两卡同源〔材质叶域 GLSL
      // 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: RHODODENDRON_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createRhododendronHandle,
    materials: { leaf: createRhododendronCanopyMaterial, bark: createRhododendronBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第八例行（T014.8 Step 3c——**shrub family 第八例：观花常绿密圆冠大花丛入
    // canopy 链**，数据驱动接入同 euonymus…rhododendron 七先例，算法体零改动、无
    // cast 面〔类型面同 rhododendron 行——ShrubShapeProfile 定稿态纯消费第六例的
    // 结构通道〕）：CAMELLIA_SHAPE_PROFILES 为 ShrubShapeProfile，profiles 字段的
    // 结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；运行时传出
    // profile 引用即 CAMELLIA_SHAPE_PROFILES[slot] 原件直喂 buildCamelliaGeometry
    // Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡（93917 六组合真流实测——R2 修复轮重锁
    // ——骨架/簇位/卡候选生成不读 preset，preset 只进消费后映射），canopy 收割面
    // （簇表/groundShift/干基半径）与卡源无关；default = 散布链恒定卡相（provideSource
    // 不携 preset → 冠色 undefined → CROWN_PRESETS default 红主花色冠混相 crownBlossom
    // 兜底——**观花资产远读身份位：花卡 @canopy 观距亚像素，花色冠混相经冠色行
    // 承载**〔无花绿叶态经 foliage 覆写行 crownFoliage 表达——3c 双行接线第八例〕
    // ）；**簇场散列重建分支沿 euonymus 法**（Low = 逐保留簇单叶壳卡〔default 含
    // 花面壳卡人口——stride 壳卡配对序判据不适用，euonymus/hibiscus/rosa/
    // rhododendron 同位分支〕）+ groundShift 账目沿干柱轴竖直位（多干丛质心偏移
    // 的下沉不变量消解——第八消费例）；多干丛的干基半径采样（树皮组贴地带最大
    // 水平半径）= 基盘多干群联合半径——1.5–4.0m 级密圆冠常绿丛的干柱剪影语义
    // 自然成立
  camellia: {
    assetId: 'asset_shrub_camellia',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: CAMELLIA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildCamelliaGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第八消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus…rhododendron 七灌木行行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第八例行（T014.8 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源
      // ——色锚冻结表第四例〕、本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第八例）：**快颤两档经 uv.y 3.0 域卡种路由**
      // （spectabilis 域开关语法第八消费者——pittosporum…rhododendron 同型，但**档
      // 位语义族内首变：花卡低频高幅**〔8cm 大花惯量 9–14 rad/s × ≤5.8mm——
      // hibiscus/rosa/杜鹃花卡高频低幅 ≤3.0mm 纸质瓣谱系的首破：花幅 > 叶幅族内
      // 首例〕∥ 单叶卡中频中幅 0.0050/11+5〔0.03–0.05m 互生单叶中大卡惯量档
      // ——rosa 复叶中卡同档幅微收〕），canopy 卡无 uv.y 域路由、单式取**多数档
      // （单叶卡——default 单叶 4197/4300 ≈97.6% 卡位〔R2 修复轮重锁〕）**常数转录（mix 第一参数
      // ——rhododendron 同参数位；另一档差 ≤0.8mm/≤2 rad/s 在 canopy 观距不可辨
      // ——记档取舍；drift-lock 提取器 camellia 走泛化 \w+ 分支〔camIsFlower 命中
      // 〕）。缓摆/相位逐数直录 CAM_WIND（hash 117.397/7.3 与 91.327/8.7 与先例
      // 相位流去相关；高度锚 0.4 = 1/2.5 **本地单源直读**——profile slot-0
      // heightDomain [2.4, 0.2] 域中值 2.5 的锚同步轮口径〔**3a 密度修复轮重锁：
      // slot-0 涌现 2.543 双卡同值偏差 +1.7% ⊂ ±2% 锚准带——修复前 +7.7% 越带
      // 偏差随结构重排自收敛，校准轮材质侧回调位〔CAM_WIND position.y 行 +
      // CAM_LEAF_SHADE 冠基行 + 皮基部暗化带〕解除零回调，本行 drift-lock 维持**〕；摆幅 0.024 / 频率
      // 1.33 为绝对物理量不随锚联动——**中大灌木档**：hibiscus 2.6m 同值〔rosa
      // 1.5m 档 0.021 < 0.024 < viburnum 4.5m 档 0.030——2.5m 丛高中杠杆的族内
      // 谱系同值段〕）。冠色 = **default 卡（盛花疏花大朵红主）远距混相
      // CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom 0x8f4a44**〔三处同源之一——
      // 经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；红大花疏布
      // 外冠 × 深绿叶远距混相端 (143,74,68)——R 通道主相暖红调〔「山茶」红名锚
      // FRPS「红色」+ iPlant「大多数为红色或淡红色」主读向 + FOC "rose or white"
      // 种级域红端 + NC State "white to all shades of pink and red" 全谱的四端点
      // 统计谱红主 45% 的远读混相主位〕——**观花资产物种表值 = default 花相混色
      // 〔yedoensis 花相兜底/hibiscus 混相分层同型第八例〕：花卡 @canopy 观距
      // 亚像素，花色冠混相远读身份位经冠色行承载**；全仓冠色零碰撞复核
      // 2026-10-13：vs 物种表 33 行 + 覆写表全部色值——最近邻 rosa crownBlossom
      // 0xa05855 (160,88,85)〔ΔR/G/B 17/14/17 分立〕/ rhododendron crownBlossom
      // 0xa45748 (164,87,72)〔Δ21/13/4 分立〕/ nandina crownAutumn 0x7b3a41
      // (123,58,65)〔Δ20/16/3 分立〕，无同值行〕；undefined-preset〔散布恒
      // default 卡〕兜底位 = 盛花红主混相——**无花绿叶态经 foliage 覆写行
      // crownFoliage 0x3a5f4c 表达〔rosa/rhododendron crownFoliage 同构链——观花
      // 资产无花态冠色 = 远距读向端非近景记账位〕**；皮色 0x5d5248 = **枝龄域
      // 老干端基色**（CAMELLIA_PRESET_COLOR_ANCHORS.oldStem——FOC "young branches
      // grayish brown" + NC State "dark brown, blackish lenticels" 双源；**皮语言
      // 不立号第九例**：远景剪影项「灰褐干柱」经枝龄两段分置的 v≥6.0 端取值——
      // 两段弱色差〔嫩紫褐 #6b4844 ↔ 老灰褐——段间饱和度差小〕+ 黑色皮孔点弱
      // 表达 High only 归 3b 近景位〕；variation = 叶域转录（camLh 域——**hue
      // 中心阻尼式 ∥ luma 单边式直录的混合形态第四例**〔hibiscus/rosa/
      // rhododendron 同型：camLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等
      // 换算〕/ trans vLeafRand 单边式直录——**随机源结构性简化记档**：species
      // 变奏走逐叶 SDF 节点 hash（camLh），canopy 卡无 SDF 节点域、随机源换
      // vLeafRand 逐卡〔七先例同位简化——分布族恒等〕）；透射 **0.18 厚革质最低
      // 透端** × 深绿透光色 (0.48, 0.82, 0.33)——CAM_TRANSLUCENCY 叶域分支（值域
      // 链：**camellia 0.18** < euonymus 0.205 < viburnum 0.208 < ligustrum =
      // pittosporum 0.21 < osmanthus 0.215 < nandina 0.24 < rosa 0.27 < hibiscus
      // 0.33——「革质」厚叶光亮低透端〔Spec 透射谱系下探记档〕；花域 0.22 厚瓣
      // 透暖红白差分不进 canopy 单式）。

        wind: { heightScale: 0.4, swayPhaseK: 117.397, swayPhaseC: 7.3, swayAmplitude: 0.024, swayFrequency: 1.33, flutterPhaseK: 91.327, flutterPhaseC: 8.7, flutterAmplitude: 0.005, flutterFrequencyBase: 11, flutterFrequencySpan: 5 },
        crownColor: CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: CAMELLIA_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.91], hueK: 6.113, hueC: 0.43, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.317, lumaC: 0.29, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.48, 0.82, 0.33], transPeak: 0.18 },

    },
    crownPresets: {
      // 灌木族第八键（T014.8 Step 3c——**双卡 default+foliage 两行〔卡序惯例纯消费
      // 第二例；无 autumn 行（常绿——无季相色征，裁定 7 记档归族门季相线）/ 无
      // clipped（消费形制 = 公园/林地自然密圆冠——绿篱修剪态归散布线）/ 无变体行
      // （var. japonica/var. rusticana + 品种群 26,000+ 归族门变体线——裁定 9〕〕
      // ；**色值经 CAMELLIA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，
      // 禁手写字面量；单源在 profile〔nandina…rhododendron DAG 直接复制第六例
      // ——色锚冻结表第四例〕**）：default = ANCHORS.crownBlossom **0x8f4a44 红大
      // 花疏布外冠 × 深绿叶远距混相**（(143,74,68)——R 通道主相暖红调〔「山茶」
      // 红名锚 + 四端点统计谱红主 45% 的远读统计混相主位〕；**观花资产远读身份位
      // **：贴枝朵级大花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default
      // 命中 = 物种表 crownColor 同值——yedoensis 花相兜底/hibiscus 混相分层同型
      // 第八例〕；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只
      // 分卡内容〕；3c 像素量化对账读数归 Step 4 判读〔**红支口径——白端伪影不
      // 入花读数**〔014.7 带失效裁定〕〕）/ foliage = ANCHORS.crownFoliage
      // **0x3a5f4c 绿叶丛**（无花绿叶态——非盛花读向的绿叶冠；**本资产新增键**
      // ：叶绿锚 leaf #27523d 的远距提亮派生端 (58,95,76)——观花资产无花态冠色 =
      // 远距读向端非近景记账位〔rosa/rhododendron crownFoliage 同构链第三、四
      // 例后又一例——双键双行需求〕；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，
      // 远近所见即所得）。

        default: {
          crownColor: CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: CAMELLIA_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createCamelliaHandle,
    materials: { leaf: createCamelliaCanopyMaterial, bark: createCamelliaBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  cercis: {
    assetId: 'asset_shrub_cercis',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: CERCIS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildCercisGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第九消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus…camellia 八灌木行行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第九例行（T014.9 Step 3c 物种表回填——3b 先锁色〔profile 锚表单源
      // ——色锚冻结表第五例〕、本行收口风动/变奏/干柱色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第九例）：**快颤两档经 uv.y 3.0 域卡种路由**
      // （spectabilis 域开关语法第九消费者——pittosporum…camellia 同型：**干生
      // 束卡高频低幅 0.0030/17+8**〔束级小花簇轻质——rosa/hibiscus/杜鹃花卡族
      // 惯例同值段〕∥ 单叶大卡中频中幅 0.0062/10+5〔0.055–0.095m 纸质大卡
      // 惯量档——camellia 革质中大卡 0.0050 与 nandina 大平展 0.0075 折衷〕），
      // canopy 卡无 uv.y 域路由、单式取**多数档 = 干生束卡档**（default 卡位 束卡
      // 511×2 = 1022 ∥ 残叶 281×2 = 562 → 束卡 ≈64.5% 多数〔3a 探针 2026-10-14〕
      // + 观花资产远读花雾承重位——**shrub 族内首例 canopy 单式取花卡档**〔跨族
      // yedoensis/persica/mume 花档先例链——观花 default 承重位同判；camellia
      // 大花低频高幅反向首例后族内第二变〕：mix 第二参数 0.0030/17+8 转录
      // 〔flutterTier 1——drift-lock 提取器取档位〕；另一档差 ≤3.2mm/≤7 rad/s
      // 在 canopy 观距不可辨——记档取舍；drift-lock 提取器 cercis 走泛化 \w+
      // 分支〔cerIsFlower 命中〕）。缓摆/相位逐数直录 CER_WIND（hash 119.713/6.8
      // 与 93.419/7.9 与先例相位流去相关；高度锚 **0.3125 = 1/3.2 本地单源直读**
      // ——profile slot-0 heightDomain [3.1, 0.2] 域中值 3.2 的锚同步轮口径〔
      // **3c Stage 探针实测：slot-0 涌现 3.3194 双卡同值偏差 +3.7% 越 ±2% 锚准带
      // ——归校准轮**（材质侧回调位 = CER_WIND position.y 行 + CER_LEAF_SHADE
      // 冠基行 + 皮基部暗化带；本行 drift-lock 维持锚口径直录——涌现偏差与锚分账
      // 记档归 Step 4 判读输入）〕；摆幅 0.026 / 频率 1.29 为绝对物理量不随锚联动
      // ——**3.2m 中大灌木上段档**：camellia/hibiscus 0.024 < 0.026 < viburnum
      // 0.030〔3.2m 体量插值档——族内摆幅谱系位〕）。冠色 = **default 卡（裸枝
      // 满花紫红花雾）远距混相 CERCIS_PRESET_COLOR_ANCHORS.crownBlossom
      // 0x9c5a72**〔三处同源之一——经 profile 侧 ANCHORS.crownBlossom import
      // 消费，禁手写字面量；紫红花雾 × 灰白裸枝的远距混相端 (156,90,114)——
      // R>B>G 紫红主相暖调〔「紫红色」FRPS 主锚 + FOC "purplish red" 主序端 +
      // 三端点统计谱紫红 0.45/玫紫 0.37/粉 0.18 主导——**无白端**〔f. alba 域外
      // 记档——裁定 9〕的远读统计混相主位；花被覆枝干面 30–50% hab1 读向——
      // **先花后叶裸枝相**：default 远读 = 花雾 × 灰白皮混相〔vs 盛花×绿叶混相
      // 的族先例谱——减载型双卡的冠色语义〕〕——**观花资产物种表值 = default
      // 花相混色〔yedoensis 花相兜底/hibiscus 混相分层同型第九例〕：干生束卡
      // @canopy 观距亚像素，花色冠混相远读身份位经冠色行承载**；全仓冠色零碰撞
      // 复核 2026-10-14：vs 物种表 34 行 + 覆写表全部色值——最近邻 rosa
      // crownBlossom 0xa05855 (160,88,85)〔ΔR/G/B 4/2/29 分立〕/ camellia
      // crownBlossom 0x8f4a44 (143,74,68)〔Δ13/16/46 分立〕/ rhododendron
      // crownBlossom 0xa45748 (164,87,72)〔Δ8/3/42 分立〕，无同值行〕；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 裸枝紫红花雾混相——**无花
      // 绿叶态经 foliage 覆写行 crownFoliage 0x517548 表达〔rosa/rhododendron/
      // camellia crownFoliage 同构链——观花资产无花态冠色 = 远距读向端非近景
      // 记账位〕**；皮色 0x8b8578 = **枝龄域老干端基色**
      // （CERCIS_PRESET_COLOR_ANCHORS.oldStem——"Bark and branchlets grayish
      // white" FOC＝「树皮和小枝灰白色」FRPS 双源；**皮语言不立号第十例维持**
      // ：远景剪影项「灰白干柱」经枝龄两段分置的 v≥6.0 端取值——两段强对比档
      // 第九式〔老灰白-灰褐亮端 ↔ 当年生红褐-暗红褐暗端——段间 R−G 差 61→17，
      // vs camellia 35→11 弱色差档对比更强：干生花近景载体，老干皮面即花束
      // 背景幕〕+ 皮孔细点微亮端 High only 归 3b 近景位〕；variation = 叶域转录
      // （cerLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第五例**
      // 〔camellia 链沿承：cerLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等
      // 换算〕/ trans vLeafRand 单边式直录——**随机源结构性简化记档**：species
      // 变奏走逐叶 SDF 节点 hash（cerLh），canopy 卡无 SDF 节点域、随机源换
      // vLeafRand 逐卡〔八先例同位简化——分布族恒等〕）；透射 **0.26 纸质高透
      // 端** × 绿黄透光色 (0.48, 0.82, 0.33)——CER_TRANSLUCENCY 叶域分支（值域
      // 链：杜鹃 0.24 < **本例 0.26** < rosa 0.27——「纸质高透」沿族谱上探端；
      // 束卡花域 0.20 纸质瓣透不进 canopy 单式〔rosa/杜鹃/camellia 同判取舍〕）。

        wind: { heightScale: 0.3125, swayPhaseK: 119.713, swayPhaseC: 6.8, swayAmplitude: 0.026, swayFrequency: 1.29, flutterPhaseK: 93.419, flutterPhaseC: 7.9, flutterAmplitude: 0.003, flutterFrequencyBase: 17, flutterFrequencySpan: 8 },
        crownColor: CERCIS_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: CERCIS_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.91], hueK: 6.113, hueC: 0.43, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.317, lumaC: 0.29, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.48, 0.82, 0.33], transPeak: 0.26 },

    },
    crownPresets: {
      // 灌木族第九键（T014.9 Step 3c——**双卡 default+foliage 两行〔卡序惯例纯消费
      // 第三例；无 autumn 行（落叶——裸枝冬态非身份级色征，裁定 7 记档归族门季相
      // 线）/ 无 clipped（消费形制 = 庭园/绿地自然丛——绿篱修剪态归散布线，裁定 8
      // ）/ 无变体行（f. alba/f. pubescens + 品种群归族门变体线——裁定 9）〕〕
      // ；**色值经 CERCIS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，
      // 禁手写字面量；单源在 profile〔nandina…camellia DAG 直接复制第五例
      // ——色锚冻结表第五例〕**）：default = ANCHORS.crownBlossom **0x9c5a72
      // 紫红花雾 × 灰白裸枝远距混相**（(156,90,114)——R>B>G 紫红主相暖调〔
      // 「紫红色」FRPS 主锚 + 三端点统计谱紫红 0.45 主导的远读统计混相主位〕；
      // **观花资产远读身份位**：干生束卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行
      // 承载〔default 命中 = 物种表 crownColor 同值——yedoensis 花相兜底/hibiscus
      // 混相分层同型第九例〕；**冠变干不变**：两卡干/骨架/皮相同渲
      // 〔presetSplitsGeometry 只分卡内容——减载型：default 卡面结构性少于
      // foliage 全叶载〕；3c 像素量化对账读数归 Step 4 判读〔**紫红花轴口径——
      // 白端伪影不入花读数**〔014.7 带失效裁定延伸，任务书 Acceptance 既定〕〕
      // ）/ foliage = ANCHORS.crownFoliage **0x517548 绿叶丛**（无花绿叶态——
      // 非盛花读向的绿叶冠；**本资产新增键**：叶绿锚 leaf #40703a 的远距提亮
      // 派生端 (81,117,72)——观花资产无花态冠色 = 远距读向端非近景记账位
      // 〔rosa/rhododendron/camellia crownFoliage 同构链第四、五例后又一例
      // ——双键双行需求〕；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，远近所见
      // 即所得）。

        default: {
          crownColor: CERCIS_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: CERCIS_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createCercisHandle,
    materials: { leaf: createCercisCanopyMaterial, bark: createCercisBarkMaterial },
    flutterTier: 1,
    variationForm: 'sdf-node',
  },
    // 灌木族第十例行（T014.10 Step 3c——**shrub family 第十例：观花常绿密圆冠
    // 小灌木白花疏布丛入 canopy 链**，数据驱动接入同 euonymus…cercis 九先例，算法
    // 体零改动、无 cast 面〔类型面同 cercis 行——ShrubShapeProfile 定稿态纯消费
    // 第八例的结构通道〕）：GARDENIA_SHAPE_PROFILES 为 ShrubShapeProfile，
    // profiles 字段的结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；
    // 运行时传出 profile 引用即 GARDENIA_SHAPE_PROFILES[slot] 原件直喂
    // buildGardeniaGeometry Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡
    // （**36405** 六组合真流实测——骨架/簇位/对列叶位/花位候选生成不读 preset，
    // preset 只进消费后映射），canopy 收割面（簇表/groundShift/干基半径）与卡源
    // 无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined
    // → CROWN_PRESETS default 白花疏布混相 crownBlossom 兜底——**观花资产远读
    // 身份位：朵级花卡 @canopy 观距亚像素，花色冠混相经冠色行承载〔白花键首例
    // 登账——观花子域白花首例的冠色行人口〕；无花绿叶态经 foliage 覆写行
    // crownFoliage 表达——3c 双行接线第九例〕）；**簇场散列重建分支沿 euonymus
    // 法**（Low = 逐保留簇对列叶壳卡〔default 含花面壳卡人口——stride 壳卡配对
    // 序判据不适用，euonymus/hibiscus/rosa/rhododendron/camellia/cercis 同位
    // 分支〕）+ groundShift 账目沿干柱轴竖直位（多干丛质心偏移的下沉不变量消解
    // ——第十消费例）；多干丛的干基半径采样（树皮组贴地带最大水平半径）= 基盘
    // 多干群联合半径——0.6–2m 级常绿密圆冠小丛的干柱剪影语义自然成立
  gardenia: {
    assetId: 'asset_shrub_gardenia',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: GARDENIA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildGardeniaGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第十消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus…cercis 九灌木行行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第十例行（T014.10 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表第五例续例〕、本行收口风动/变奏/干柱色转录；沿「3b
      // 先锁色、物种表行 3c 落地回填」先例第十例）：**快颤两档经 uv.y 3.0 域卡种
      // 路由**（spectabilis 域开关语法第十消费者——pittosporum…cercis 同型：
      // **对列叶卡中频中幅 0.0046/12+5**〔0.04–0.08m 对列革质中大卡惯量档
      // ——euonymus/viburnum tier 同值〕∥ 花卡低中频中幅 0.0040/10+5〔5–8cm
      // 蜡质厚瓣中位插档——族内快颤谱第三档：纸质 17–25 × ≤3.0 < 本例 10–15 ×
      // ≤4.0 < 山茶厚革 9–14 × ≤5.8；花幅 < 叶幅不开山茶上探例〕），canopy 卡
      // 无 uv.y 域路由、单式取**多数档 = 对列叶卡档**（default 卡位 对列叶 1891
      // ×2 vs 花 14×2 → 叶卡 ≈99%〔**mix 第一参数——rosa/rhododendron/camellia
      // 同参数位**；shrub 族内 cercis 花卡档首例后回叶卡档多数位；另一档差
      // ≤0.6mm/≤2 rad/s 在 canopy 观距不可辨——记档取舍；drift-lock 提取器
      // gardenia 走泛化 \w+ 分支〔gardIsFlower 命中〕）。缓摆/相位逐数直录
      // GARD_WIND（hash 117.383/5.9 与 91.511/6.9 与先例相位流去相关；高度锚
      // **0.76923 = 1/1.30 本地单源直读**——profile slot-0 heightDomain [1.23,
      // 0.14] 域中值 1.30 的锚同步轮口径〔**3c Stage 探针实测：slot-0 涌现
      // 1.3257 双卡同值偏差 +2.0% 恰在 ±2% 锚准带上沿——容差内维持**〔asset
      // 入口合并对账项〕；越带归校准轮——材质侧回调位 = GARD_WIND position.y
      // 行 + GARD_LEAF_SHADE 冠基行 + 皮基部暗化带，本行 drift-lock 维持锚口径
      // 直录〕；摆幅 0.021 / 频率 1.33 为绝对物理量不随锚联动——**1.3m M8 小
      // 灌木档**：rosa 1.5m 档同值不开新值〔小体量 0.020 < 0.021 < 中大 0.024
      // 值域链带内直取〕）。冠色 = **default 卡（盛花白花疏布）远距混相
      // GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom 0x74925e**〔三处同源之一
      // ——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；白花
      // 疏布 × 亮绿叶幕的远距混相端 (116,146,94)——G 主相高明度绿端〔白点提亮
      // ——疏布低密度下混相仍绿主相、明度高于 foliage 行〕；**观花资产物种表值
      // = default 花相混色〔yedoensis 花相兜底/hibiscus 混相分层同型第十例〕：
      // 枝顶单生朵级花卡 @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载
      // 〔**白花键首例登账**——观花子域白花首例的冠色行人口；白×深绿高对比端
      // ——山茶 M14 暗红低对比衰减限制不适用本资产色对位端〕**；全仓冠色零碰撞
      // 复核 2026-10-15：vs 物种表 35 行全部色值——最近邻 cedrus 0x6b8273
      // (107,130,115)〔ΔR/G/B 9/16/21 三轴分立〕/ 苹果属同绿对 0x6aa14d
      // (106,161,77)〔Δ10/15/17 三轴分立〕/ ginkgo 0x8ab45d〔Δ22/34/1 三轴
      // 分立〕，无同值行〕；undefined-preset〔散布恒 default 卡〕兜底位 = 盛花
      // 白花疏布混相——**无花绿叶态经 foliage 覆写行 crownFoliage 0x5c7f4b 表达
      // 〔rosa/rhododendron/camellia/cercis crownFoliage 同构链第五例后又一例
      // ——观花资产无花态冠色 = 远距读向端非近景记账位〕**；皮色 0x7e7b74 =
      // **枝龄域老干端基色**（GARDENIA_PRESET_COLOR_ANCHORS.oldStem——「枝
      // 圆柱形，灰色」FRPS ＝ "becoming gray to grayish white" FOC 双志书；
      // **皮语言不立号第十例维持**：远景剪影项「灰干柱」经枝龄两段分置的 v≥6.0
      // 端取值——两段谱第十式〔嫩绿端 ↔ 老灰-灰白端，**两段无中段**——嫩端绿
      // 非红紫不触发 rosa 三段谱；皮孔 Unknown 零表达 + 微四棱 absence〔terete
      // 圆柱直句〕归 3b 近景位〕；variation = 叶域转录（gardLh 域——**hue 中心
      // 阻尼式 ∥ luma 单边式直录的混合形态第六例**〔camellia/cercis 链沿承：
      // gardLuma 本就是 0.93 + 0.13·fract 单边式，无分布恒等换算〕/ trans
      // vLeafRand 单边式直录——**随机源结构性简化记档**：species 变奏走逐对
      // SDF 节点 hash（gardLh），canopy 卡无 SDF 节点域、随机源换 vLeafRand
      // 逐卡〔九先例同位简化——分布族恒等〕）；透射 **0.19 革质低透端** × 绿黄
      // 透光色 (0.48, 0.82, 0.33)——GARD_TRANSLUCENCY 叶域分支（值域链：山茶
      // 0.18 < **本例 0.19** < euonymus 0.205——「革质」沿族谱低透带；花域
      // 0.20 蜡质白瓣透暖白 (1.00,0.96,0.88) 不进 canopy 单式〔rosa/杜鹃/
      // camellia/cercis 同判取舍〕）。

        wind: { heightScale: 0.76923, swayPhaseK: 117.383, swayPhaseC: 5.9, swayAmplitude: 0.021, swayFrequency: 1.33, flutterPhaseK: 91.511, flutterPhaseC: 6.9, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: GARDENIA_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.91], hueK: 6.113, hueC: 0.43, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.317, lumaC: 0.29, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.48, 0.82, 0.33], transPeak: 0.19 },

    },
    crownPresets: {
      // 灌木族第十键（T014.10 Step 3c——**双卡 default+foliage 两行〔卡序惯例第六例
      // ——常绿花叶同放满冠相，无 cercis 式裸枝相位减载；无 autumn 行（常绿——无
      // 季相色征，裁定 7 记档归族门季相线——族内第六次）/ 无 clipped（消费形制 =
      // 江南庭园/野生自然密圆冠——绿篱修剪态归散布线）/ 无变体行（重瓣白蟾
      // var. fortuneana / 斑叶 / 矮生栽培群 + 山栀/水栀商品两型归族门变体线
      // ——裁定 1/9〕〕；**色值经 GARDENIA_PRESET_COLOR_ANCHORS import 消费
      // ——三处同源之三，禁手写字面量；单源在 profile〔色锚冻结表第五例续例
      // 〕**）：default = ANCHORS.crownBlossom **0x74925e 白花疏布 × 亮绿叶幕
      // 远距混相**（(116,146,94)——G 主相高明度绿端〔白点提亮——疏布低密度下
      // 混相仍绿主相、明度高于 foliage 行；FRPS「花冠白色或乳黄色」白端主锚 +
      // NC State "white to cream and age to yellow" 转色直句的白主谱远读统计
      // 混相主位〕；**观花资产远读身份位**：枝顶单生朵级花卡 @canopy 观距亚
      // 像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种表 crownColor 同值
      // ——yedoensis 花相兜底/hibiscus 混相分层同型第十例；**白花键首例登账**
      // 〕；**冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡
      // 内容——置换守恒型：两卡总面同值 6990〕；3c 像素量化对账读数归 Step 4
      // 判读〔**观花覆盖读数白花主轴口径**——default ∥ foliage 双帧白轴差分 +
      // 高亮低饱双阈信号窗 + 行带剖面分离护栏，任务书 Acceptance 既定〕）/
      // foliage = ANCHORS.crownFoliage **0x5c7f4b 绿叶丛**（无花绿叶态——花后
      // /非盛花读向的绿叶冠；**本资产新增键**：叶绿锚 leaf #41723a 的远距提亮
      // 派生端 (92,127,75)——观花资产无花态冠色 = 远距读向端非近景记账位
      // 〔rosa/rhododendron/camellia/cercis crownFoliage 同构链第五例后又一例
      // ——双键双行需求〕；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，远近所见
      // 即所得）。

        default: {
          crownColor: GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: GARDENIA_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createGardeniaHandle,
    materials: { leaf: createGardeniaCanopyMaterial, bark: createGardeniaBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
    // 灌木族第十一例行（T014.11 Step 3c——**shrub family 第十一例：观花落叶开展
    // 圆丛紫花序丛入 canopy 链**，数据驱动接入同 euonymus…gardenia 十先例，算法
    // 体零改动、无 cast 面〔类型面同 gardenia 行——ShrubShapeProfile 定稿态纯消费
    // 第九例的结构通道〕）：SYRINGA_SHAPE_PROFILES 为 ShrubShapeProfile，
    // profiles 字段的结构通道 = proxy 槽位路由（profileForSeed 只索引不消费字段）；
    // 运行时传出 profile 引用即 SYRINGA_SHAPE_PROFILES[slot] 原件直喂
    // buildSyringaGeometry Low 档；preset 固定 'default'——簇位表 rng 恒等不随卡
    // （**40665** 六组合真流实测——骨架/簇位/对列叶位/序位候选生成不读 preset，
    // preset 只进消费后映射），canopy 收割面（簇表/groundShift/干基半径）与卡源
    // 无关；default = 散布链恒定卡相（provideSource 不携 preset → 冠色 undefined
    // → CROWN_PRESETS default 紫花雾混相 crownBlossom 兜底——**观花资产远读
    // 身份位：圆锥序统计卡 @canopy 观距亚像素，花色冠混相经冠色行承载〔紫花键
    // 首例登账——族内首蓝紫主导冠色行的人口；B−R = +18 ≥ +6 蓝紫主导——lgr
    // 跨族紫端先例对位〕；无花绿叶态经 foliage 覆写行 crownLeaf 表达——3c 双行
    // 接线第十例〕）；**簇场散列重建分支沿 euonymus 法**（Low = 逐保留簇对列叶
    // 壳卡〔default 含序面壳卡人口——stride 壳卡配对序判据不适用，euonymus…
    // gardenia 同位分支〕）+ groundShift 账目沿干柱轴竖直位（多干丛质心偏移的
    // 下沉不变量消解——第十一消费例）；多干丛的干基半径采样（树皮组贴地带最大
    // 水平半径）= 基盘多干群联合半径——2–4m 级落叶开展圆丛的干柱剪影语义自然成立
  syringa: {
    assetId: 'asset_shrub_syringa',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: SYRINGA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildSyringaGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第十一消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus…gardenia 十灌木行行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第十一例行（T014.11 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/干柱色转录；沿「3b 先锁色、
      // 物种表行 3c 落地回填」先例第十一例）：**快颤两档经 uv.y 3.0 域卡种路由**
      // （spectabilis 域开关语法第十一消费者——pittosporum…gardenia 同型：
      // **对列叶卡中频中幅 0.0046/12+5**〔0.08–0.16m 对列宽卵中大卡惯量档
      // ——euonymus/viburnum/gardenia tier 同值〕∥ 花序卡低中频中幅 0.0040/10+5
      // 〔10–25cm 大序质量惯性档——gardenia 花卡档同值沿用〕），canopy 卡无
      // uv.y 域路由、单式取**多数档 = 对列叶卡档**（default 卡位 对列叶 2780×2
      // vs 序卡 25×2 → 叶卡 ≈99%〔**mix 第一参数——rosa/rhododendron/camellia/
      // gardenia 同参数位〕；另一档差 ≤0.6mm/≤2 rad/s 在 canopy 观距不可辨
      // ——记档取舍；drift-lock 提取器 syringa 走泛化 \w+ 分支〔syrIsFlower
      // 命中〕）。缓摆/相位逐数直录 SYR_WIND（hash 117.341/5.9 与 92.617/7.7
      // 与先例相位流去相关；高度锚 **0.35714 = 1/2.80 本地单源直读**——profile
      // slot-0 heightDomain [2.65,0.3] 域中值 2.80 的锚同步轮口径〔**3c Stage
      // 探针实测：slot-0 涌现 2.814 双卡同值偏差 +0.5% ⊂ ±2% 锚准带——容差内
      // 维持**〔asset 入口合并对账项〕〕；摆幅 0.024 / 频率 1.30 为绝对物理量
      // 不随锚联动——**2.8m M14 中大灌木档**：灌木缩档 0.020–0.021 < 山茶
      // 0.022 < **本例 0.024** = 大体量 0.030 链位〔值域链带内直取——M14 中大
      // 档第四例观花〕）。冠色 = **default 卡（盛花紫花序）远距混相
      // SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom 0x6d7a7f**〔三处同源之一
      // ——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；紫
      // 花序群 × 深绿叶幕的远距混相端 (109,122,127)——**B 通道主导 B−R = +18
      // ≥ +6 族内首蓝紫主导冠色行**〔**紫花键首例登账**——观花子域紫花色谱位
      // 首例的冠色行人口；lgr 跨族紫端先例对位〕；**观花资产物种表值 = default
      // 花相混色**〔yedoensis 花相兜底/hibiscus 混相分层同型第十一例〕：圆锥序
      // 统计卡 @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载〕；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 盛花紫花雾混相——**无花
      // 绿叶态经 foliage 覆写行 crownLeaf 0x3c765f 表达〔rosa/rhododendron/
      // camellia/cercis/gardenia crownFoliage 同构链第六例后又一例——观花资产
      // 无花态冠色 = 远距读向端非近景记账位；gardenia crownFoliage ↔ 本例
      // crownLeaf 键名差分 = profile 冻结表命名位（gardenia 新增键先例时
      // crownFoliage 命名，本例沿 camellia crownLeaf 键名系——语义同位〕**；皮色 0x898274 = **枝龄域老干端基色**
      // （SYRINGA_PRESET_COLOR_ANCHORS.oldStem——「树皮灰褐色或灰色」FRPS；
      // **皮语言不立号第十一例维持**：远景剪影项「灰褐老干」经枝龄两段分置的
      // 老 0 端取值——两段谱第十一式〔当年生绿-绿褐嫩端 ↔ 老灰褐-灰白端，两段
      // 无中段——嫩端绿非红紫不触发 rosa 三段谱〕；皮孔 Unknown→Verified 志书
      // 正句但近景亚像素档 = 身份记档不建模归 3b 近景位〕；variation = 叶域
      // 转录（syrLh 域——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第七例**
      // 〔camellia/cercis/gardenia 链沿承：species 侧 syrLuma 本就是 0.94 +
      // 0.16·fract 单边式，无分布恒等换算〕/ trans vLeafRand 单边式直录——
      // **随机源结构性简化记档**：species 变奏走逐对 SDF 节点 hash（syrLh），
      // canopy 卡无 SDF 节点域、随机源换 vLeafRand 逐卡〔十先例同位简化——分布
      // 族恒等〕）；透射 **0.192 革质-厚纸质低透端** × 深绿透光色 (0.44,0.78,
      // 0.34)——SYR_TRANSLUCENCY 叶域分支（值域链：gardenia 0.19 < **本例
      // 0.192** < euonymus 0.205——「革质或厚纸质」FRPS 低透带独立值；花域
      // 零透射〔淡紫瓣中高反射——viburnum 花域同判〕不进 canopy 单式）。

        wind: { heightScale: 0.35714, swayPhaseK: 117.341, swayPhaseC: 5.9, swayAmplitude: 0.024, swayFrequency: 1.3, flutterPhaseK: 92.617, flutterPhaseC: 7.7, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: SYRINGA_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.07, 1.05, 0.9], hueK: 6.113, hueC: 0.43, lumaBase: 0.94, lumaSpan: 0.16, lumaK: 4.317, lumaC: 0.29, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.44, 0.78, 0.34], transPeak: 0.192 },

    },
    crownPresets: {
      // 灌木族第十一键（T014.11 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 第七例——春 4–5 月身份季盛花花叶同放满冠相，无 cercis 式裸枝相位减载；
      // 无 autumn 行（落叶 + 秋色红叶双源直句〔NC State "only lilac with any
      // appreciable autumn color" + Bean's "turn red"〕记档归族门季相线候选
      // ——裁定 8〕/ 无 clipped（消费形制 = 北方庭园自然开展圆丛——绿篱修剪态
      // 归散布线）/ 无变体行（白丁香 var. alba 花色全域翻转非参数位——域外
      // 记档归族门变体线，裁定 5；朝鲜丁香/欧丁香近缘域界域外〕〕；**色值经
      // SYRINGA_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量
      // ；单源在 profile〔色锚冻结表续例——gardenia 后 profile 单源 DAG〕**）：
      // default = ANCHORS.crownBlossom **0x6d7a7f 紫花序群 × 深绿叶幕远距混相**
      // （(109,122,127)——**B 通道主导 B−R = +18 族内首蓝紫主导冠色行**〔紫花
      // 键首例登账——观花子域紫花色谱位首例的人口；FRPS「花冠紫色」+ FOC
      // "lilac" + NC State "lilac-purple" + Bean's "pale lilac" 四源紫主锚的
      // 远读统计混相主位——枝上段 15–30 大序密布 55:45 派生锚〕；**观花资产
      // 远读身份位**：圆锥序统计卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载
      // 〔default 命中 = 物种表 crownColor 同值——yedoensis 花相兜底/hibiscus
      // 混相分层同型第十一例〕；**冠变干不变**：两卡干/骨架/皮相同渲
      // 〔presetSplitsGeometry 只分卡内容——置换守恒型：两卡总面同值 8862〕；
      // 3c 像素量化对账读数见 Step 3c 预验〔**观花覆盖读数紫花轴口径**——
      // default ∥ foliage 双帧紫轴差分 + 红轴白端伪影护栏链，任务书
      // Acceptance 既定——cercis 紫红轴先例对位〕）/ foliage = ANCHORS.
      // crownLeaf **0x3c765f 绿叶丛**（无花绿叶态——花后/非盛花读向的绿叶冠；
      // **本资产新增键**：叶绿锚 leaf #2e5947 的远距提亮派生端 (60,118,95)
      // ——观花资产无花态冠色 = 远距读向端非近景记账位〔rosa/rhododendron/
      // camellia/cercis/gardenia crownFoliage 同构链第六例后又一例——双键
      // 双行需求；键名沿 camellia crownLeaf 系〕；叶色两卡同源〔材质叶域
      // GLSL 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: SYRINGA_PRESET_COLOR_ANCHORS.crownLeaf,
        },

    },
    stage: createSyringaHandle,
    materials: { leaf: createSyringaCanopyMaterial, bark: createSyringaBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  nerium: {
    assetId: 'asset_shrub_nerium',
    family: 'shrub',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: NERIUM_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildNeriumGeometry(rng, p as unknown as ShrubShapeProfile, level, 'default'),
      // 干柱轴竖直位（euonymus 修复轮同款第十二消费例——多干丛 groundShift 账目
      // 不变量的结构性保证；27 乔木 + euonymus…syringa 十一灌木行行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // 灌木族第十二例行（T014.12 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/干柱色转录；沿「3b 先锁色、
      // 物种表行 3c 落地回填」先例第十二例）：**快颤两档经 uv.y 3.0 域卡种路由**
      // （spectabilis 域开关语法第十二消费者——pittosporum…syringa 同型：
      // **轮生叶卡中频中幅 0.0046/12+5**〔0.22–0.45m 轮生长条中卡惯量档
      // ——euonymus/viburnum/gardenia/syringa tier 同值〕∥ 花卡高频低幅
      // 0.0030/17+8〔3–3.8cm 纸质漏斗单朵细梗轻惯量档——rosa/杜鹃/hibiscus
      // 纸质漏斗瓣档；**频率档差 12–17 vs 17–25——单朵轻梗高频读向**（vs
      // syringa 大序质量惯性低频——朵级 vs 序级的档位差分）〕），canopy 卡无
      // uv.y 域路由、单式取**多数档 = 轮生叶卡档**（default 卡位 轮生叶 2032×2
      // vs 花卡 217×2 → 叶卡 ≈90%〔**mix 第一参数——rosa/rhododendron/camellia/
      // gardenia/syringa 同参数位**；另一档差 ≤1.6mm/≤8 rad/s 在 canopy 观距
      // 不可辨——记档取舍；drift-lock 提取器 nerium 走泛化 \w+ 分支〔nerIsFlower
      // 命中〕）。缓摆/相位逐数直录 NER_WIND（hash 117.409/5.9 与 92.283/7.1
      // 与先例相位流去相关；高度锚 **0.35714 = 1/2.80 本地单源直读**——profile
      // slot-0 heightDomain [2.65,0.3] 域中值 2.80 的锚同步轮口径〔**3c Stage
      // 探针实测：slot-0 涌现 2.750 双卡同值偏差 −1.8% ⊂ ±2% 锚准带——容差内
      // 维持**〔asset 入口合并对账项〕〕；摆幅 0.024 / 频率 1.30 为绝对物理量
      // 不随锚联动——**2.8m M14 中大灌木档**：灌木缩档 0.020–0.021 < 山茶
      // 0.022 < **本例 0.024 = syringa 同值**（大体量 0.030 链位——M14 中大
      // 档第五例观花））。冠色 = **default 卡（盛花红粉花簇）远距混相
      // NERIUM_PRESET_COLOR_ANCHORS.crownBlossom 0x966a6f**〔三处同源之一
      // ——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；红粉
      // 花簇群 × 深绿叶幕的远距混相端 (150,106,111)——**R−G = 44 红主相远读
      // + B−G = +5 玫微尾**〔**rosa #a05855 红单主对位——本资产深红粉双主取
      // 混相值**：双主混相 vs 红单主的谱位差分；FRPS「深红色或粉红色」双主
      // 读向 30:35:35 派生锚〕；**观花资产物种表值 = default 花相混色**
      // 〔yedoensis 花相兜底/hibiscus 混相分层同型第十二例〕：朵级集生花卡
      // 3–3.8cm @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载〕；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 盛花红粉花雾混相——
      // **无花绿叶态经 foliage 覆写行 crownFoliage 0x377b4d 表达〔rosa/
      // rhododendron/camellia/gardenia crownFoliage 同构链——观花资产无花
      // 态冠色 = 远距读向端非近景记账位；本资产键名 crownFoliage〔rosa 系
      // ——vs syringa crownLeaf camellia 系的键名差分 = profile 冻结表命名位〕〕
      // ；皮色 0x8a9484 = **枝龄域老干端基色**（NERIUM_PRESET_COLOR_ANCHORS.
      // oldStem——「枝条灰绿色」FRPS；**皮语言不立号第十二例维持**：远景剪影项
      // 「灰绿老干」经枝龄两段分置的老 0 端取值——两段弱色差谱第十二式〔嫩绿灰
      // ↔ 老灰绿，弱色差无中段——色差弱于 rosa 三段谱属两段弱式记档〕；皮孔
      // Unknown 志书零句记档不阻塞〕；variation = 叶域转录（nerLh 域——**hue
      // 中心阻尼式 ∥ luma 单边式直录的混合形态第八例**（camellia/cercis/
      // gardenia/syringa 链沿承：species 侧 nerLuma 本就是 0.93 + 0.14·fract
      // 单边式，无分布恒等换算）/ trans vLeafRand 单边式直录——**随机源结构性
      // 简化记档**：species 变奏走逐节 SDF 节点 hash（nerLh），canopy 卡无
      // SDF 节点域、随机源换 vLeafRand 逐卡〔十一先例同位简化——分布族恒等〕）
      // ；透射 **0.185 革质低透端** × 深绿透光色 (0.45,0.80,0.32)——
      // NER_TRANSLUCENCY 叶域分支（值域链：camellia 0.18 < **本例 0.185** <
      // syringa 0.192——「革质」FOC/NC State 低透带独立值；花卡域零透射〔红粉
      // 瓣致密——vUv.y < 3.0 域门控〕不进 canopy 单式）。

        wind: { heightScale: 0.35714, swayPhaseK: 117.409, swayPhaseC: 5.9, swayAmplitude: 0.024, swayFrequency: 1.3, flutterPhaseK: 92.283, flutterPhaseC: 7.1, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
        crownColor: NERIUM_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: NERIUM_PRESET_COLOR_ANCHORS.oldStem,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.91], hueK: 6.113, hueC: 0.43, lumaBase: 0.93, lumaSpan: 0.14, lumaK: 4.317, lumaC: 0.29, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.45, 0.8, 0.32], transPeak: 0.185 },

    },
    crownPresets: {
      // 灌木族第十二键（T014.12 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 第八例——夏秋盛「花期几乎全年，夏秋为最盛」常绿花叶同放满冠相，连续花轴
      // 株级统计态（rosa 连续式第二例）；无 autumn 行（常绿 + 花身份资产键控无族内
      // 先例——syringa 位 8 同判〕/ 无 clipped（消费形制 = 南方公园/风景区/道路旁
      // 自然栽培丛——绿篱修剪态归散布线）/ 无变体行（重瓣品种群〔FOC「重瓣仅栽培
      // 形式」〕+ 白花 cv. Paihua 花色全域翻转——域外记档归族门变体线，裁定 5〕〕
      // ；**色值经 NERIUM_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写
      // 字面量；单源在 profile〔色锚冻结表续例——syringa 后 profile 单源 DAG〕**）：
      // default = ANCHORS.crownBlossom **0x966a6f 红粉花簇群 × 深绿叶幕远距混相**
      // （(150,106,111)——**R−G = 44 红主相远读 + B−G = +5 玫微尾**〔**红粉双主
      // 混相冠色行**——rosa #a05855 红单主对位、双主混相谱位差分；FRPS「深红色
      // 或粉红色」＝63:149「花红色」主读向 + FOC "purplish red, pink" 端点谱的
      // 远读统计混相主位——flowerRed ×0.30 + flowerPink ×0.35 + leaf ×0.35 派生
      // 锚（连续盛花满冠被覆——花盖度高位）〕；**观花资产远读身份位**：朵级集生
      // 花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种表
      // crownColor 同值——yedoensis 花相兜底/hibiscus 混相分层同型第十二例〕；
      // **冠变干不变**：两卡干/骨架/皮相同渲〔presetSplitsGeometry 只分卡内容
      // ——置换守恒型：两卡总面同值 7750〕；3c 像素量化对账读数见 Step 3c 预验
      // 〔**观花覆盖读数红粉花轴口径**——default ∥ foliage 双帧红轴差分 + 红轴
      // 白端伪影护栏链，任务书 Acceptance 既定——山茶红轴先例对位〕）/ foliage
      // = ANCHORS.crownFoliage **0x377b4d 绿叶丛**（无花绿叶态——花后/非盛花读向
      // 的绿叶冠；**本资产新增键**：叶绿锚 leaf #295b39 的远距提亮派生端
      // (55,123,77)——观花资产无花态冠色 = 远距读向端非近景记账位〔rosa/
      // rhododendron/camellia/gardenia crownFoliage 同构链——双键双行需求；
      // 键名沿 rosa crownFoliage 系〕；叶色两卡同源〔材质叶域 GLSL 逐字同源〕
      // ，远近所见即所得）。

        default: {
          crownColor: NERIUM_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: NERIUM_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createNeriumHandle,
    materials: { leaf: createNeriumCanopyMaterial, bark: createNeriumBarkMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  iris: {
    assetId: 'asset_herb_iris',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: IRIS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildIrisGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第十三消费例——近等高直立葶的 groundShift 账目
      // 不变量结构性保证；38 行为逐位不变）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // **herb family 首例行（T015.1 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第十三例）**：**快颤三档经 uv.y 3.0/7.0 卡种域路由**
      // （spectabilis 域开关语法第十三消费者 + **草本三档首例**：**fan 叶卡大摆幅
      // 0.026/7+4**〔薄叶草本铰接摆——aBend 高值域契约实值〕∥ 葶系统卡挺直微摆
      // 0.010/6+3 ∥ 花卡高频低幅 0.0045/13+6），canopy 单式取**多数档 = fan 叶卡档**
      // （default 卡位 fan 叶卡面 70 ⊂ 卡面 142 ≈ 49% 多数位〔mix 第一参数——nerium
      // 叶档先例续例〕；**快颤取档裁定 = 叶档〔fan 叶卡〕非花档**：①herb canopy 语义
      // 读丛簇绿——远景代理卡 = 丛簇剪影体量主体 fan 叶扇（0.4m 等径丛簇的 fan 即结构
      // ，观花资产散布恒 default 但远景代理读绿）②花点远读经 crownBlossom 色行承载
      // （色不进风动——蓝紫花点 × 黄绿叶扇混相远读归冠色行非风动档；vs yedoensis 花档
      // = 花期花壳满冠花卡主导的体量位差分——iris fan 叶仍多数位）③另两档差
      // ≤21.5mm/≤6 rad/s 基频在 canopy 观距亚像素不可辨——记档取舍（nerium 同款）〕）
      // 。缓摆/相位逐数直录 IRI_WIND（hash 103.719/4.7 与 71.843/6.3 与先例相位流去
      // 相关；高度锚 **2.5641 = 1/0.39 本地单源直读**——profile slot-0 heightDomain
      // [0.35,0.08] 域中值 0.39 的锚同步轮口径〔**3c Stage 探针实测：slot-0 default
      // 涌现 0.4458 = 葶顶+花位上探整株包络——体量主体 fan ≈0.35–0.4 域涌现侧，
      // 锚维持「域中值」口径记档**——草本葶顶上探属域上段包络非锚漂移，偏差不触发
      // 2% 校准回调记档；asset 入口合并对账项〕〕；摆幅 0.020 / 频率 1.60 为绝对
      // 物理量不随锚联动——**草本档**：绝对值随体量缩〔vs 灌木 0.024/2.8m〕而相对
      // 摆幅 5.1% 显著放大〔vs 灌木 0.86%〕=「草薄叶无木质刚度」+ 频率草本轻质量
      // 高频档〔vs 灌木 1.30〕）。冠色 = **default 卡（盛花蓝紫花簇）远距混相
      // IRIS_PRESET_COLOR_ANCHORS.crownBlossom 0x798579**〔三处同源之一——经
      // profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；蓝紫花点 ×
      // 黄绿叶扇远距混相端 (121,133,121)——**RGB 近衡的蓝紫-黄绿混相远读**
      // 〔flowerViolet ×0.32 + flowerDeep ×0.13 + leaf ×0.55 派生锚——18 朵 ×
      // 10cm 花径 on 0.39m 丛簇的花盖度高位读向〕；**观花资产物种表值 = default
      // 花相混色**〔yedoensis 花相兜底/nerium 混相分层同型第十三例〕：朵级三层
      // 花被大花卡 @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载——
      // **族内蓝紫花冠色行的人口（蓝紫键登账承载行——键级计数对账 3c 实数回填）**〕
      // ；undefined-preset〔散布恒 default 卡〕兜底位 = 盛花蓝紫花点混相——**无花
      // 纯叶态经 foliage 覆写行 crownFoliage 0x8baf54 表达〔rosa/nerium 系
      // crownFoliage 同构链——观花资产无花态冠色 = 远距读向端非近景记账位；键名沿
      // rosa crownFoliage 系（nerium 同判）〕〕；皮语言组不设（草本无皮——器官
      // 账目判定）⇒ trunkColor = **葶管色 IRIS_PRESET_COLOR_ANCHORS.scape
      // 0x6e9450**（葶绿单色「花茎光滑」——canopy 干柱列的草本位 = 葶竖线剪影，
      // species 皮参照工厂 = createIrisScapeMaterial 构造色同源对账；无枝龄门控
      // 〔葶单轴无老化段〕）；variation = 叶域转录（iriLh 域——SDF 域内逐卡 hash =
      // fract(vLeafRand·7.31)——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态
      // 第九例**（camellia…nerium 链沿承）/ trans vLeafRand 单边式直录——随机源
      // 结构性简化记档同款：canopy 卡换 vLeafRand 逐卡〔十三先例同位简化〕）；
      // 透射 **0.30 草质薄叶高透端** × 黄绿透光色 (0.62,0.88,0.28)——IRI_
      // TRANSLUCENCY fan 叶域分支（**三域三值首例**：花域 0.12 蓝紫微透 ∥ 葶系统
      // 卡 0.26 草质 ∥ fan 叶域 0.30 高透——canopy 单式取 fan 叶域值；值域链：
      // camellia 0.18 < nerium 0.185 < syringa 0.192 < **本例 0.30** 首破 0.2 档
      // ——「草质薄叶」FOC/NC State 高透带草本首值）。

        wind: { heightScale: 2.5641, swayPhaseK: 103.719, swayPhaseC: 4.7, swayAmplitude: 0.02, swayFrequency: 1.6, flutterPhaseK: 71.843, flutterPhaseC: 6.3, flutterAmplitude: 0.026, flutterFrequencyBase: 7, flutterFrequencySpan: 4 },
        crownColor: IRIS_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: IRIS_PRESET_COLOR_ANCHORS.scape,
        variation: { hueCold: [0.96, 1.0, 1.04], hueWarm: [1.06, 1.03, 0.92], hueK: 5.317, hueC: 0.37, lumaBase: 0.94, lumaSpan: 0.12, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 7.731, transC: 0.41, transColor: [0.62, 0.88, 0.28], transPeak: 0.3 },

    },
    crownPresets: {
      // herb family 首键（T015.1 Step 3c——**双卡 default+foliage 两行〔卡序惯例跨族
      // 第七例——春花 4–5 月盛花统计态；无 autumn 行（常绿宿存 + 花身份资产键控无
      // 先例——nerium 位同判〕/ 无 clipped（草本无修剪几何语义）/ 无变体行（白花
      // f. alba 花色全域翻转——承载机制否决记档归族门变体线，syringa var. alba
      // 同型判例）〕；**色值经 IRIS_PRESET_COLOR_ANCHORS import 消费——三处同源
      // 之三，禁手写字面量；单源在 profile〔色锚冻结表续例——nerium 后 profile
      // 单源 DAG〕**）：default = ANCHORS.crownBlossom **0x798579 蓝紫花点 ×
      // 黄绿叶扇远距混相**（(121,133,121)——**RGB 近衡的蓝紫-黄绿混相远读**
      // 〔flowerViolet ×0.32 + flowerDeep ×0.13 + leaf ×0.55 派生锚；FRPS「花蓝
      // 紫色」主读向 + 同花深浅双谱的远读统计混相主位——盛花窗株级统计态（18 朵
      // × 10cm on 0.39m 丛簇——花盖度高位）〕；**观花资产远读身份位**：朵级三层
      // 花被大花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种
      // 表 crownColor 同值——yedoensis 花相兜底/nerium 混相分层同型第十三例〕；
      // **族内蓝紫花冠色行首人口（蓝紫键登账）——vs syringa 紫花 #6d7a7f 蓝灰雾
      // 端 / lagerstroemia 紫粉 #cbbfd4 粉端的蓝紫谱位差分**；**冠变管不变**：
      // 两卡 fan 叶/骨架相同渲〔presetSplitsGeometry 只关葶系统——总面互异型：
      // default 502 ∥ foliage 70〕）/ foliage = ANCHORS.crownFoliage
      // **0x8baf54 黄绿丛**（无花纯叶态——营养株/花后读向的常绿叶扇丛；**族内
      // 既有冠色绿全列最亮黄绿端**：叶黄绿锚 leaf #7a9a48 的远距提亮派生端
      // (139,175,84)——G−R 36 绿主相 + R−B 55 黄绿尾；**同绿对教训锁：≠ rosa
      // #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050 / ≠ gardenia
      // #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f / ≠ osmanthus #496b4b
      // / ≠ nerium #377b4d 逐位**〔既有冠色绿全列核验——最亮黄绿端〕；叶色两卡
      // 同源〔材质叶域 GLSL 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: IRIS_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: IRIS_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createIrisHandle,
    materials: { leaf: createIrisCanopyMaterial, bark: createIrisScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  hemerocallis: {
    assetId: 'asset_herb_hemerocallis',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: HEMEROCALLIS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildHemerocallisGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第十四消费例——iris 后草本第二例：高出直立
      // 葶阵的 groundShift 账目不变量结构性保证；fan 场簇表跨档/跨卡恒等）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // **herb family 第二例行（T015.2 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第十四例）**：**快颤三档经 uv.y 3.0/7.0 卡种域路由**
      // （spectabilis 域开关语法第十四消费者 + **草本三档第二例**：**fan 叶卡大摆幅
      // 0.042/6+4**〔长线形薄叶铰接摆——0.47–1.0m 长叶大摆幅档，aBend 高值域契约
      // 实值〕∥ 苞片卡挺直微摆 0.005/5+3 ∥ 花卡高频低幅 0.007/11+5），canopy 单式
      // 取**多数档 = fan 叶卡档**（default 卡位 fan 叶卡面 63 ⊂ 卡面 135 ≈ 47% 多数
      // 位〔mix 第一参数——nerium 叶档先例续例〕；**快颤取档裁定 = 叶档〔fan 叶卡〕
      // 非花档——iris 同判第二例**：①herb canopy 语义读丛簇绿——远景代理卡 = 叶丛
      // 剪影体量主体 fan 叶丛〔高出葶阵竖线远读亚像素归并冠色混相——nandina 二段
      // 剪影同型结构性记档〕②花点远读经 crownBlossom 色行承载（色不进风动——
      // 橙红花点 × 亮绿叶丛混相远读归冠色行非风动档）③另两档差 ≤35mm/≤6 rad/s
      // 基频在 canopy 观距亚像素不可辨——记档取舍（nerium/iris 同款）〕）。
      // 缓摆/相位逐数直录 HEM_WIND（hash 97.417/3.9 与 63.281/5.8 与先例相位流去
      // 相关；高度锚 **0.93023 = 1/1.075 本地单源直读**——profile slot-0
      // heightDomain [1.00, 0.15] 域中值 1.075 的锚同步轮口径〔**3c Stage 探针实测
      // ：slot-0 default 涌现 1.1531 = 葶顶+分枝+花位上探整株包络——体量主体
      // fan 丛 ≈0.44–0.57 域涌现侧，锚维持「域中值」口径记档〔iris +14.3% 同判
      // ——葶阵包络上探属域上段包络非锚漂移，偏差 +7.3% 不触发 2% 校准回调的
      // 「体量主体带」例外记档〕〕；摆幅 0.060 / 频率 1.35 为绝对物理量不随锚
      // 联动——**大体量草本档**：绝对值随体量升〔vs iris 0.020/1.60 小丛〕而相对
      // 摆幅 5.6%〔0.060/1.075〕与 iris 5.1% 同带 =「草薄叶无木质刚度」+ 频率
      // 大体量轻质量微降档〔vs iris 1.60——萱草体量大一档〕）。冠色 = **default
      // 卡（盛花橙红高葶）远距混相 HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom
      // 0x8c9340**〔三处同源之一——经 profile 侧 ANCHORS.crownBlossom import 消费
      // ，禁手写字面量；橙红花点 × 亮绿叶丛远距混相端 (140,147,64)——42 花位 6 开
      // + 蕾串 on ~1.08m 高葶阵丛簇的花盖度读向；**观花资产物种表值 = default 花相
      // 混色**〔yedoensis 花相兜底/nerium 混相分层同型第十四例〕：朵级漏斗花卡
      // @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载——**族内橙红花
      // 冠色行的人口（橙红键登账承载行——键级计数对账 3c 实数回填）**：vs rosa
      // #a05855 红单主 / nerium #966a6f 红粉双主的橙谱位差分（R−G 7 橙主相 + G−B 83
      // 黄绿尾——RGB 近衡橙-绿混相）；undefined-preset〔散布恒 default 卡〕兜底位
      // = 盛花橙红花点混相——**无花纯叶态经 foliage 覆写行 crownFoliage 0x65ba57
      // 表达〔rosa/nerium/iris 系 crownFoliage 同构链——观花资产无花态冠色 = 远距
      // 读向端非近景记账位；键名沿 rosa crownFoliage 系〕〕；皮语言组不设（草本
      // 无皮——器官账目判定）⇒ trunkColor = **葶管色 HEMEROCALLIS_PRESET_COLOR
      // _ANCHORS.scape 0x5e9552**（葶绿单色「直立中空光滑」——canopy 干柱列的
      // 草本位 = 葶竖线剪影，species 皮参照工厂 = createHemerocallisScapeMaterial
      // 构造色同源对账；无枝龄门控〔葶单轴无老化段——iris 同判第二例〕）；
      // variation = 叶域转录（hemLh 域——SDF 域内逐卡 hash = fract(vLeafRand·
      // 7.31)——**hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十例**（camellia…
      // nerium/iris 链沿承）/ trans vLeafRand 单边式直录——随机源结构性简化记档
      // 同款：canopy 卡换 vLeafRand 逐卡〔十四先例同位简化〕）；透射 **0.30 草质
      // 薄叶高透端** × 亮绿透光色 (0.62, 0.90, 0.26)——HEM_TRANSLUCENCY fan 叶域
      // 分支（**三域三值第二例**：花域 0.12 橙红微透 ∥ 苞片卡 0.24 草质 ∥ fan
      // 叶域 0.30 高透——canopy 单式取 fan 叶域值〔多数位，iris 同判第二例〕；
      // 值域链：syringa 0.192 < iris 0.30 = **本例 0.30**——「草质薄叶」高透带
      // 草本第二例〔长线形薄叶同判〕）。

        wind: { heightScale: 0.93023, swayPhaseK: 97.417, swayPhaseC: 3.9, swayAmplitude: 0.06, swayFrequency: 1.35, flutterPhaseK: 63.281, flutterPhaseC: 5.8, flutterAmplitude: 0.042, flutterFrequencyBase: 6, flutterFrequencySpan: 4 },
        crownColor: HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: HEMEROCALLIS_PRESET_COLOR_ANCHORS.scape,
        variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.03, 1.02, 0.97], hueK: 5.317, hueC: 0.37, lumaBase: 0.94, lumaSpan: 0.12, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.137, transC: 0.53, transColor: [0.62, 0.9, 0.26], transPeak: 0.3 },

    },
    crownPresets: {
      // herb family 第二键（T015.2 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 跨族第八例——初夏 6-8 月盛花统计态；无 autumn 行（落叶型冬季枯相无键不建
      // ——花身份资产键控无先例 + FOC usually deciduous 记档 Constraints）〕/ 无
      // clipped（草本无修剪几何语义）/ 无变体行（kwanso 重瓣承载机制否决——
      // syringa var. alba → iris f. alba → hemerocallis var. kwanso 判例第三例
      // 复制，域外记档归族门变体线；var. disticha/var. aurantiaca 谱内浮动不建卡
      // ；H. citrina 独立种域外〕；**色值经 HEMEROCALLIS_PRESET_COLOR_ANCHORS
      // import 消费——三处同源之三，禁手写字面量；单源在 profile〔色锚冻结表
      // 续例〕**）：default = ANCHORS.crownBlossom **0x8c9340 橙红花点 × 亮绿
      // 叶丛远距混相**（(140,147,64)——**RGB 近衡的橙红-亮绿混相远读**〔FRPS
      // 「桔红色」主读向 + 42 花位 6 开 + 蕾串 on ~1.08m 高葶阵的远读统计混相
      // 主位——盛花窗株级统计态；**观花资产远读身份位**：朵级漏斗花卡 @canopy
      // 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种表 crownColor 同值
      // ——yedoensis 花相兜底/nerium 混相分层同型第十四例〕；**族内橙红花冠色行
      // 首人口（橙红键登账）——vs rosa #a05855 红单主 / nerium #966a6f 红粉双主
      // 的橙谱位差分**；**冠变管不变**：两卡 fan 叶/骨架相同渲〔presetSplits
      // Geometry 只关葶系统——总面互异型：default 1470 ∥ foliage 126〕）/
      // foliage = ANCHORS.crownFoliage **0x65ba57 亮绿丛**（无花纯叶态——营养株
      // /花后生长季读向的亮绿叶丛；**族内既有冠色绿全列最亮绿端**：叶亮绿锚
      // leaf #58a24c 的远距提亮派生端 (101,186,87)——G−R 85 绿主相；**同绿对
      // 教训锁：≠ rosa #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050
      // / ≠ gardenia #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f /
      // ≠ osmanthus #496b4b / ≠ nerium #377b4d / ≠ iris #8baf54 逐位**〔既有
      // 冠色绿全列核验——最亮绿端，vs iris 最亮黄绿端的绿谱位差分〕；叶色两卡
      // 同源〔材质叶域 GLSL 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createHemerocallisHandle,
    materials: { leaf: createHemerocallisCanopyMaterial, bark: createHemerocallisScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  ophiopogon: {
    assetId: 'asset_herb_ophiopogon',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: OPHIOPOGON_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildOphiopogonGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第十五消费例——iris/hemerocallis 后草本第三例：
      // 低出直立短葶的 groundShift 账目不变量结构性保证；fan 场簇表跨档/跨卡恒等）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // **herb family 第三例行（T015.3 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第十五例）**：**快颤两卡种档经 uv.y 阈值 3.0 卡种域路由**
      // （裁定 9 归并——苞片/果卡同微摆档：**fan 细线叶卡大摆幅 0.012/9+5**〔细线薄
      // 叶铰接摆——**频率带 9-14 rad/s 高于 iris 7-11**：细长比 100-300 族内最大的
      // 最高敏感候选〕∥ 苞片·果卡微摆 0.003/6+3〔贴葶小件随动〕），canopy 单式取
      // **多数档 = fan 叶卡档**（default 卡位 fan 叶卡面 80 ⊂ 卡面 140 ≈ 57% 多数位
      // 〔mix 第一参数——nerium 叶档先例续例〕；**快颤取档裁定 = 叶档〔fan 叶卡〕非
      // 果档——iris/hem 同判第三例**：①herb canopy 语义读丛簇绿密丛毯——远景代理卡
      // = 密丛剪影体量主体 fan 叶丛〔葶果层藏叶下亚像素归并冠色混相——nandina 二段
      // 剪影同型结构性记档〕②果点远读经 crownBlossom 色行承载（色不进风动——钴蓝
      // 果点 × 深绿密丛混相远读归冠色行非风动档）③另档差 ≤9mm/≤3 rad/s 基频在
      // canopy 观距亚像素不可辨——记档取舍（nerium/iris/hem 同款）〕）。
      // 缓摆/相位逐数直录 OPH_WIND（hash 111.317/2.6 与 57.431/4.9 与先例相位流去
      // 相关；高度锚 **4.44444 = 1/0.225 本地单源直读**——profile slot-0
      // heightDomain [0.15, 0.15] 域中值 0.225 的锚同步轮口径〔**3c Stage 探针实测
      // ：slot-0 default 涌现 0.2769 = 叶顶近直立上探整株包络——体量主体 fan 密丛
      // ≈0-0.28m 全带，锚维持「域中值」口径记档**——偏差 +23.1% > 2% 为叶尖 1.12-
      // 1.22×h 近直立上探〔stats.totalHeight 域涌现 0.2307 的包络上探端非锚漂移〕，
      // iris +14.3% / hem +7.3% 同判谱系第三点——**回报记档归主代理裁定**（回调位 =
      // OPH_WIND position.y 行 + OPH_LEAF_SHADE 丛冠基行——3b 模块头既档）〕〕；
      // 摆幅 0.014 / 频率 1.75 为绝对物理量不随锚联动——**体量最小端草本档**：绝对
      // 值随体量缩〔vs iris 0.020/0.39m、hem 0.060/1.075m〕而**相对摆幅 6.2%**
      // 〔0.014/0.225——iris 5.1% / hem 5.6% 基准上探：细长比族内最大 100-300 的
      // 最高敏感候选〕+ 频率体量最小端轻质量高频档〔1.75 vs iris 1.60 / hem 1.35
      // ——体量越小频率越高〕）。冠色 = **default 卡（盛果钴蓝密丛）远距混相
      // OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom 0x2e5342**〔三处同源之一——
      // 经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；钴蓝果点 ×
      // 深绿密丛远距混相端 (46,83,66)——40 果位 × 7.5mm on ~0.23m 密丛的果盖度低位
      // 读向〔果藏叶下可见度 ~5-10%——G−R 37 深绿主相的暗钴蓝调〕；**观果资产物种
      // 表值 = default 果相混色**〔yedoensis 花相兜底/nerium 混相分层同型第十五例
      // ——观花→观果反转首例的果相位〕：果盘统计卡 @canopy 观距亚像素 ⇒ 果色冠
      // 混相远读身份位经冠色行承载——**族内真钴蓝冠色行首人口（蓝键登账承载行
      // ——键级计数对账 3c 实数回填）：vs iris #798579 蓝紫混相 / lagerstroemia
      // #cbbfd4 紫粉的**真钴蓝 B 主导**谱位差分〔fruit 0x3d63cd B−R 144 高饱和源〕
      // **〕；undefined-preset〔散布恒 default 卡〕兜底位 = 盛果钴蓝密丛混相——
      // **无果纯叶态经 foliage 覆写行 crownFoliage 0x428046 表达〔rosa/nerium/
      // iris/hem 系 crownFoliage 同构链——观果资产无果态冠色 = 远距读向端非近景
      // 记账位〕〕；皮语言组不设（草本无皮——器官账目判定）⇒ trunkColor = **葶管色
      // OPHIOPOGON_PRESET_COLOR_ANCHORS.scape 0x284a2d**（葶深绿单色〔葶无色直句
      // FRPS/FOC——草本绿葶 Inferred 工程档〕——canopy 干柱列的草本位 = 低出葶
      // 竖线剪影，species 皮参照工厂 = createOphiopogonScapeMaterial 构造色同源
      // 对账；无枝龄门控〔当季单轴无老化段——iris/hem 同判第三例〕）；variation =
      // 叶域转录（ophLh 域——SDF 域内逐卡 hash = fract(vLeafRand·5.317)——**hue
      // 中心阻尼式 ∥ luma 单边式直录的混合形态第十一例**（camellia…nerium/iris/
      // hem 链沿承）+ **深绿域收窄摆幅**〔hue 暖端 (1.02,1.02,0.98) vs hem (1.03,
      // 1.02,0.97) / luma 0.92+0.10 vs hem 0.94+0.12——深绿荫生端禁黄绿 + 暗端
      // 下探的收窄档记档裁量〕）/ trans vLeafRand 单边式直录——随机源结构性简化
      // 记档同款：canopy 卡换 vLeafRand 逐卡〔十五先例同位简化〕）；透射 **0.28
      // 草质薄叶透·深绿荫生端微收** × 深绿透光色 (0.50, 0.82, 0.32)——
      // OPH_TRANSLUCENCY fan 叶域分支（**域分档 v 路由：fan 叶域 0.28 ∥ 葶系统卡
      // 0.24 ∥ 果域 0.10 浆果汁液微透**——canopy 单式取 fan 叶域值〔多数位，iris/
      // hem 同判第三例〕；值域链：nandina 0.24 < iris 0.30 = hem 0.30 < **本例
      // 0.28 深绿荫生端微收**——密丛毯读向裁量记档〔深绿叶色素更浓〕）。

        wind: { heightScale: 4.44444, swayPhaseK: 111.317, swayPhaseC: 2.6, swayAmplitude: 0.014, swayFrequency: 1.75, flutterPhaseK: 57.431, flutterPhaseC: 4.9, flutterAmplitude: 0.012, flutterFrequencyBase: 9, flutterFrequencySpan: 5 },
        crownColor: OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: OPHIOPOGON_PRESET_COLOR_ANCHORS.scape,
        variation: { hueCold: [0.96, 1.0, 1.04], hueWarm: [1.02, 1.02, 0.98], hueK: 5.317, hueC: 0.37, lumaBase: 0.92, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 8.913, transC: 0.41, transColor: [0.5, 0.82, 0.32], transPeak: 0.28 },

    },
    crownPresets: {
      // herb family 第三键（T015.3 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 跨族第九例——果期 8-9 月盛果统计态；无 autumn 行（常绿 + 果身份资产键控
      // 无先例——iris 位同判；跨年果窗宿存侧证记档归 profile 裁定 6〕/ 无 clipped
      // （草本无修剪几何语义）/ 无变体行（'Nana' 矮型/彩叶品种/山麦冬属域外记档
      // 归族门变体线——syringa var. alba → iris f. alba → hemerocallis var.
      // kwanso → ophiopogon 'Nana' 判例链第四例〕；**色值经
      // OPHIOPOGON_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；
      // 单源在 profile〔色锚冻结表续例〕**）：default = ANCHORS.crownBlossom
      // **0x2e5342 盛果钴蓝密丛远距混相**（(46,83,66)——G−R 37 深绿主相的**暗钴蓝
      // 调混相读**〔40 果位 × 7.5mm 藏叶下 on ~0.23m 密丛的果盖度低位端 ~5-10%
      // ——蓝果点 × 深绿密丛远距统计混相主位；盛果窗株级统计态；**观果资产远读
      // 身份位**：果盘统计卡 @canopy 观距亚像素 ⇒ 果色冠混相经本行承载〔default
      // 命中 = 物种表 crownColor 同值——yedoensis 花相兜底/nerium 混相分层同型
      // 第十五例〕；**族内真钴蓝冠色行首人口（蓝键登账）——vs iris #798579 蓝紫
      // 混相 / lagerstroemia #cbbfd4 紫粉的真钴蓝 B 主导谱位差分**；**冠变管不
      // 变**：两卡 fan 叶/骨架相同渲〔presetSplitsGeometry 只关葶系统——总面
      // 互异型：default 400 ∥ foliage 160〕）/ foliage = ANCHORS.crownFoliage
      // **0x428046 深绿毯**（无果纯叶态——营养株/幼丛/非果期常绿叶毯读向〔**常绿
      // 卡全年有效**——vs 萱草冬枯〕；**族内既有冠色绿全列最暗绿深端之一**
      // (66,128,70)：G−R 62 深绿主相——叶深绿锚 leaf #2c5132 的远距提亮派生端；
      // **同绿对教训锁：≠ rosa #40704a / ≠ camellia #3a5f4c / ≠ rhododendron
      // #417050 / ≠ gardenia #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f /
      // ≠ osmanthus #496b4b / ≠ nerium #377b4d / ≠ iris #8baf54 / ≠
      // hemerocallis #65ba57 逐位**〔既有冠色绿全列核验——深绿荫生远读最暗端，
      // vs hemerocallis 最亮绿端的绿谱位差分〕；叶色两卡同源〔材质叶域 GLSL
      // 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: OPHIOPOGON_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createOphiopogonHandle,
    materials: { leaf: createOphiopogonCanopyMaterial, bark: createOphiopogonScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  hosta: {
    assetId: 'asset_herb_hosta',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: HOSTA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildHostaGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第十六消费例——iris/hemerocallis/ophiopogon 后
      // 草本第四例：高出直立葶阵的 groundShift 账目不变量结构性保证；fan 场簇表跨档/跨卡恒等）
      trunkVertical: true,

      lowCardCoverage: 'subset',
    },
    canopyMaterial: {
      // **herb family 第四例行（T015.4 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第十六例）**：**快颤三档经 uv.y 3.0/7.0 卡种域路由**
      // （spectabilis 域开关语法第十五消费者 + **草本三档第三例**：**fan 宽卵大卡
      // 大摆幅 0.048/5+5**〔长柄大卡铰接摆——**摆幅上限高于先例**〔vs hem 0.042——
      // 大而薄心形叶 = 族内受风面积最大候选的幅值上探；频率带低于 hem 6+4——大宽
      // 叶惯量 heavier 端，aBend 高值域契约实值〕∥ 葶系统卡〔茎生叶+外苞共域〕挺直
      // 微摆 0.005/5+3 ∥ 花卡微摆 0.006/8+5〔长管花 + 0.8m 葶端弹性——葶端花头
      // 微颤读向〕），canopy 单式取 **fan 叶卡档**（default 卡位 fan 叶卡 16 ⊂ 卡面
      // 106——**面积主导位**〔16 真比例宽卵大卡 0.33-0.65m 面积 ≫ 40 小苞 + 40 花
      // 的卡数多数——nerium 叶档先例的面积主载续例；**快颤取档裁定 = 叶档〔fan 叶
      // 卡〕非花档——iris/hem/oph 同判第四例**：①herb canopy 语义读丛簇绿——远景
      // 代理卡 = 宽叶丛剪影体量主体 fan 叶丛〔高出葶阵白花层竖线远读亚像素归并冠色
      // 混相——nandina/hem 二段剪影同型结构性记档〕②白花层远读经 crownBlossom 色行
      // 承载（色不进风动——白花 × 亮绿宽叶丛混相远读归冠色行非风动档）③另两档差
      // ≤42mm/≤5 rad/s 基频在 canopy 观距亚像素不可辨——记档取舍（nerium/iris/hem/
      // oph 同款）〕）。缓摆/相位逐数直录 HOS_WIND（hash 89.527/3.3 与 71.349/5.6
      // 与先例相位流去相关；高度锚 **1.69492 = 1/0.59 本地单源直读**——profile
      // slot-0 heightDomain [0.50, 0.18] 域中值 0.59 的锚同步轮口径〔**3c Stage 探针
      // 实测：slot-0 default 涌现实测——高出型葶顶包络〔葶 0.85-1.00×h 恒为最高构件
      // + 上部花位外斜平展〕，体量主体 fan 宽卵叶丛 ≈0.31-0.48 域涌现侧，锚维持
      // 「域中值」口径记档——iris +14.3% / hem +7.3% / oph +23.1% 同判谱系第四点
      // 〔葶阵包络上探属域上段包络非锚漂移，偏差不触 2% 校准回调的「体量主体带」
      // 例外记档；3b 模块头既档回调位 = HOS_WIND position.y 行 + HOS_LEAF_SHADE
      // 丛冠基行〕〕；摆幅 0.034 / 频率 1.55 为绝对物理量不随锚联动——**宽叶中丛
      // 草本档**：绝对值随体量升〔vs oph 0.014/1.75 / iris 0.020/1.60 小丛〕而相对
      // 摆幅 **5.8%**〔0.034/0.59——iris 5.1% / hem 5.6% / oph 6.2% 谱带内上探：
      // 宽叶面积主导的受风放大〕+ 频率中体量轻质量高频档〔oph 1.75 / iris 1.60 /
      // hem 1.35 的 0.59m 档插值〕〕）。冠色 = **default 卡（夜开盛花白花高出层）
      // 远距混相 HOSTA_PRESET_COLOR_ANCHORS.crownBlossom 0xbdd28a**〔三处同源之一
      // ——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；白花 ×
      // 亮绿宽叶丛远距混相端 (189,210,138)——40 花位 20 开白花 on 高出葶阵〔葶
      // 0.85-1.00×h 高出层独占包络上半〕+ 亮绿宽叶基座的花盖度高位读向；**观花资产
      // 物种表值 = default 花相混色**〔yedoensis 花相兜底/nerium 混相分层同型第十六
      // 例〕：朵级长管骤扩钟花卡 @canopy 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行
      // 承载——**crownBlossom 白花键第二例**〔gardenia 014.10 首例后首个消费者——
      // herb 族白花首例的登账承载行；键级计数对账 3c 实数回填〕：暗背景林下白花
      // 高出层 = 远中距最强识别特征〔Spec §7〕——灰绿白混相远读（亮度主导信号窗
      // ——gardenia 白花读向三重护栏同判跨族承接）；undefined-preset〔散布恒
      // default 卡〕兜底位 = 夜开盛花白花层混相——**无花纯叶态经 foliage 覆写行
      // crownFoliage 0xadd158 表达〔rosa/nerium/iris/hem/oph 系 crownFoliage 同构
      // 链——观花资产无花态冠色 = 远距读向端非近景记账位〕〕；皮语言组不设（草本
      // 无皮——器官账目判定）⇒ trunkColor = **葶管色 HOSTA_PRESET_COLOR_ANCHORS.
      // scape 0x6e983e**（葶绿单色〔葶无色直句 FRPS/FOC——照片 thin upright green
      // stalks 双读 Inferred 工程档〕——canopy 干柱列的草本位 = 高出葶竖线剪影，
      // species 皮参照工厂 = createHostaScapeMaterial 构造色同源对账；无枝龄门控
      // 〔当季单轴无老化段——iris/hem/oph 同判第四例〕）；variation = 叶域转录
      // （hosLh 域——SDF 域内逐卡 hash = fract(hosLh·5.317)——**hue 中心阻尼式 ∥
      // luma 单边式直录的混合形态第十二例**（camellia…nerium/iris/hem/oph 链沿承）
      // + **莱姆绿域限幅**〔暖端 (1.03,1.01,0.97) R−B 上探 ≤+6% vs hem +6% / iris
      // +14%——基色 R−B = 77 族内最黄尾，变奏禁再外推黄端的 lime-green 直读域内
      // 限幅记档裁量〕）/ trans vLeafRand 单边式直录——随机源结构性简化记档同款：
      // canopy 卡换 vLeafRand 逐卡〔十六先例同位简化〕）；透射 **0.32 大而薄心形
      // 叶最高透端** × 莱姆绿透光色 (0.72, 0.92, 0.24)——HOS_TRANSLUCENCY fan 叶域
      // 分支（**域分档 v 路由三域三值第三例**：fan 叶域 0.32 最高透 ∥ 葶系统卡
      // 0.24 草质 ∥ 花域 0.16 蜡质薄瓣微透——canopy 单式取 fan 叶域值〔面积主导位
      // ，iris/hem/oph 同判第四例〕；值域链：syringa 0.192 < nandina 0.24 < oph
      // 0.28 < iris 0.30 = hem 0.30 < **本例 0.32**——族内最大叶面积的薄叶高透
      // 读向）。

        wind: { heightScale: 1.69492, swayPhaseK: 89.527, swayPhaseC: 3.3, swayAmplitude: 0.034, swayFrequency: 1.55, flutterPhaseK: 71.349, flutterPhaseC: 5.6, flutterAmplitude: 0.048, flutterFrequencyBase: 5, flutterFrequencySpan: 5 },
        crownColor: HOSTA_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: HOSTA_PRESET_COLOR_ANCHORS.scape,
        variation: { hueCold: [0.96, 1, 1.04], hueWarm: [1.03, 1.01, 0.97], hueK: 5.317, hueC: 0.37, lumaBase: 0.94, lumaSpan: 0.12, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.137, transC: 0.53, transColor: [0.72, 0.92, 0.24], transPeak: 0.32 },

    },
    crownPresets: {
      // herb family 第四键（T015.4 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 跨族第十一例·herb 第四例——秋花窗 8-10 月夜开盛花统计态（族内最晚——
      // August Lily 互证）；无 autumn 行（落叶宿根冬季枯相无键不建——花身份资产键
      // 控无先例 + FOC usually deciduous 记档 Constraints，hem 同判第二例〕/ 无
      // clipped（草本无修剪几何语义）/ 无变体行（品种系谱数千 cultivars 蓝灰/黄叶/
      // 花叶/皱叶/矮型 + 'Aphrodite' 重瓣与近缘种紫萼组域外记档归族门变体线——
      // syringa var. alba → iris f. alba → hemerocallis var. kwanso → ophiopogon
      // 'Nana' 判例链第五例〕；**色值经 HOSTA_PRESET_COLOR_ANCHORS import 消费——
      // 三处同源之三，禁手写字面量；单源在 profile〔色锚冻结表续例——观花白系
      // 资产裁减 6 键组织〕**）：default = ANCHORS.crownBlossom **0xbdd28a 夜开
      // 盛花白花高出层远距混相**（(189,210,138)——**灰绿白混相远读**〔flowerWhite
      // #f7f6f2 ×0.36 + leaf #9dbe50 ×0.64 派生——40 花位 20 开白花 on 高出葶阵
      // 〔高出层独占包络上半〕+ 亮绿宽叶基座的花盖度高位读向；盛花窗株级统计态；
      // **观花资产远读身份位**：朵级花卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行
      // 承载〔default 命中 = 物种表 crownColor 同值——yedoensis 花相兜底/nerium
      // 混相分层同型第十六例〕；**crownBlossom 白花键第二例**〔gardenia 首例后
      // 首个消费者——herb 族白花首例〕；**冠变管不变**：两卡 fan 叶/骨架相同渲
      // 〔presetSplitsGeometry 只关葶系统——总面互异型：default 462 ∥ foliage
      // 32〕）/ foliage = ANCHORS.crownFoliage **0xadd158 纯叶亮绿宽叶丛**（无花
      // 纯叶态——营养株/幼丛/花后生长季读向〔**落叶宿根非全年有效**——冬季枯相
      // Constraints 记档，vs 鸢尾/麦冬常绿〕；**族内既有冠色绿全列最亮最黄双端**
      // (173,209,88)：G−R 36 绿主相 + R−B 85 族内最黄尾 + luma ≈184 族内最亮
      // 冠色——叶莱姆绿锚 leaf #9dbe50 的远距提亮派生端；**同绿对教训锁：≠ rosa
      // #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050 / ≠ gardenia
      // #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f / ≠ osmanthus #496b4b /
      // ≠ nerium #377b4d / ≠ iris #8baf54 / ≠ hemerocallis #65ba57 / ≠
      // ophiopogon #428046 逐位**〔既有冠色绿全列核验——最亮最黄双端，vs iris
      // 最亮黄绿端 / hemerocallis 最亮绿端 / ophiopogon 最暗深端的绿谱位差分〕
      // ；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，远近所见即所得）。

        default: {
          crownColor: HOSTA_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: HOSTA_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createHostaHandle,
    materials: { leaf: createHostaCanopyMaterial, bark: createHostaScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  zephyranthes: {
    assetId: 'asset_herb_zephyranthes',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: ZEPHYRANTHES_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildZephyranthesGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第十七消费例——iris/hemerocallis/ophiopogon/
      // hosta 后草本第五例：近等高直立葶阵的 groundShift 账目不变量结构性保证；
      // fan 场簇表跨档/跨卡恒等——canopy proxy harvest 消费面）
      trunkVertical: true,
      // Low 卡覆盖 = subset（hosta 'subset' 同判：Low = per fan 交叉双竖壳卡 10 +
      // 花面壳全量 6——**褐红总苞不烘焙**〔蕾鞘绿件归葶区近读，hem/hosta 大苞同判〕
      // + 簇内卡不烘焙 ⇒ 非全集；细线叶小丛判定记档：fan 壳卡按 hx 基宽幅
      // 〔oph 差分④同判——fan 真实水平外沿 × 1.4 + 正交位径向外沿吞并〕承载密丛
      // 毯剪影 + 花面壳保全白花层观花身份远读——管 full 站点 144 三档恒）
      lowCardCoverage: 'subset',

    },
    canopyMaterial: {
      // **herb family 第五例行（T015.5 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第十七例）**：**快颤三档经 uv.y 3.0/7.0
      // 卡种域路由**（spectabilis 域开关语法第十六消费者 + **草本三档第四例**：
      // **fan 肉质细线叶卡摆幅下探档 0.008/9+4**〔25 张肉质细线叶铰接摆——
      // 幅值 ≤8mm **vs oph ≤12mm 下探**〔肉质 fleshy 厚叶刚度较高——裁定 1
      // 记档定档兑现：厚叶惯量摆幅收窄〕+ 频率带 9-13〔vs oph 9-14 微收〕+
      // aBend 高值域契约实值〔3a 冻结〕〕∥ 总苞卡微摆 0.003/6+3〔贴葶蕾鞘
      // 小件随动——oph 苞片·果卡归并微摆档同档〕∥ 花卡微摆 0.004/7+4〔星状
      // 碟形单花轻件 + 近等高纤细葶端弹性——比 hosta 长管花 ≤6mm 轻〕），canopy
      // 单式取 **fan 叶卡档**（default 卡位 fan 叶卡 25 ⊂ 卡面 37 **多数档**——
      // **快颤取档裁定 = 叶档〔fan 叶卡〕非花档——iris/hem/oph/hosta 同判第五例**：
      // ①herb canopy 语义读丛簇绿——远景代理卡 = 密丛毯剪影体量主体 fan 叶丛
      // 〔白花层远读亚像素归并冠色混相——nandina/hem 二段剪影同型结构性记档〕
      // ②白花层远读经 crownBlossom 色行承载（色不进风动）③另两档差 ≤5mm/
      // ≤3 rad/s 基频在 canopy 观距亚像素不可辨——记档取舍〕）。缓摆/相位逐数
      // 直录 ZEP_WIND（hash 103.719/3.7 与 61.827/5.2 与先例相位流去相关；
      // 高度锚 **4.44444 = 1/0.225 本地单源直读**——profile slot-0
      // heightDomain [0.15, 0.15] 域中值 0.225 的锚同步轮口径〔**3c Stage
      // 探针实测：slot-0 default 涌现 0.2244——近等高带葶顶与拱折叶顶共构
      // 包络，偏差 −0.3% ⊂ 2% 带内不触发校准回调**〔hosta −0.5% 后谱系第二点
      // 带内——域中值锚贴合记档；回调位 = ZEP_WIND position.y 行 + ZEPH_
      // CANOPY_SHADE 丛冠基行〕〕；摆幅 **0.011** / 频率 **1.8** 为绝对物理量
      // 不随锚联动——**体量最小端草本档**：绝对值随体量缩〔vs oph 0.014/1.75 /
      // iris 0.020/1.60 / hosta 0.034/1.55 / hem 0.060/1.35〕而相对摆幅
      // **4.9%**〔0.011/0.225——**族内最低端第一例**：oph 6.2% / iris 5.1% /
      // hem 5.6% / hosta 5.8% 的肉质 fleshy 厚叶刚度下探〕+ 频率体量最小端
      // 轻质量自然频率上探〔oph 1.75 / iris 1.60 / hosta 1.55 / hem 1.35 谱系
      // 最高端〕〕）。冠色 = **default 卡（盛花白花葶点阵）远距混相
      // ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom 0x79c187**〔三处同源
      // 之一——经 profile 侧 ANCHORS.crownBlossom import 消费，禁手写字面量；
      // 白花点阵 × 亮绿丝丛远距混相端 (121,193,135)——6 花位 × 开幅 4.5cm on
      // ~0.22m 等径丛的顶视盖度 ~20-25% 读向〔白花点阵 = 远读身份主锚 Spec §7
      // 「路缘白点绿带」——flowerWhite #f3f5f6 ×0.30 + leaf #45ab58 ×0.70 派生〕
      // ；**观花资产物种表值 = default 花相混色**〔yedoensis 花相兜底/nerium
      // 混相分层同型第十七例〕：朵级星状碟形花卡 @canopy 观距亚像素 ⇒ 花色冠
      // 混相远读身份位经冠色行承载——**crownBlossom 白花键第三例**〔gardenia
      // 014.10 首例 → hosta herb 首例后第二个消费者——键级计数对账 3c 实数
      // 回填〕：路缘白点绿带 = 远中距最强识别特征〔Spec §7〕——微负鲜绿白混相
      // 远读（gardenia 白花读向三重护栏 + hosta 后 herb 第二例跨族承接）；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 盛花白花点阵混相——
      // **无花纯叶态经 foliage 覆写行 crownFoliage 0x63c47c 表达**〔rosa/
      // nerium/iris/hem/oph/hosta 系 crownFoliage 同构链——观花资产无花态冠色
      // = 远距读向端非近景记账位〕〕；皮语言组不设（草本无皮——器官账目判定）
      // ⇒ trunkColor = **葶管色 ZEPHYRANTHES_PRESET_COLOR_ANCHORS.scape
      // 0x2f7a44**（葶绿单色〔葶无色直句 FRPS/FOC——纤细中空定性 Inferred 工程
      // 档〕——canopy 干柱列的草本位 = 近等高葶竖线剪影，species 皮参照工厂 =
      // createZephyranthesScapeMaterial 构造色同源对账；无枝龄门控〔当季单轴
      // 无老化段——iris/hem/oph/hosta 同判第五例〕）；variation = 叶域转录
      // （hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十三例〔camellia…nerium/
      // iris/hem/oph/hosta 链沿承〕+ **亮绿域钳绿轴禁黄绿外推**〔暖端
      // (1.03,1.01,0.97)→(1.02,1.01,0.98) R−B 上探 ≤+4% vs hem +6% / iris
      // +14%——基色 G−R = 102 族内绿通道主导最强，变奏禁再外推黄端的亮绿域内
      // 限幅记档裁量：族内最黄尾已归 hosta〕）/ trans vLeafRand 单边式直录——
      // 随机源结构性简化记档同款（canopy 卡换 vLeafRand 逐卡〔十七先例同位
      // 简化〕）；透射 **0.26 肉质厚叶透** × 亮绿透光色 (0.56, 0.88, 0.30)——
      // 域分档 v 路由三域三值第四例（fan 叶域 0.26 肉质厚叶 ∥ 总苞 0.24 膜质
      // 草透 ∥ 花域 0.18 白瓣微透——canopy 单式取 fan 叶域值〔面积主导位，
      // iris/hem/oph/hosta 同判第五例〕；值域链：camellia 0.18 < nerium 0.185
      // < syringa 0.192 < nandina 0.24 < **本例 0.26** < oph 0.28 < iris 0.30
      // = hem 0.30 < hosta 0.32——fleshy 厚壁组织散射的厚叶微降档读向）。

        wind: { heightScale: 4.44444, swayPhaseK: 103.719, swayPhaseC: 3.7, swayAmplitude: 0.011, swayFrequency: 1.8, flutterPhaseK: 61.827, flutterPhaseC: 5.2, flutterAmplitude: 0.008, flutterFrequencyBase: 9, flutterFrequencySpan: 4 },
        crownColor: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom,
        trunkColor: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.scape,
        variation: { hueCold: [0.96, 1, 1.04], hueWarm: [1.02, 1.01, 0.98], hueK: 5.317, hueC: 0.37, lumaBase: 0.94, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.713, transC: 0.63, transColor: [0.56, 0.88, 0.3], transPeak: 0.26 },

    },
    crownPresets: {
      // herb family 第五键（T015.5 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 跨族第十二例·herb 第五例——秋花轴 8-10 月盛花统计态（与玉簪同窗秋花第二点
      // ——iNat 7-10 月盛花帧密集互证）〕；无 autumn 行（半常绿 + 花身份资产键控
      // 无先例——iris 位同判；暖地带常绿跨年宿存侧证记档归 profile 裁定 6〕/ 无
      // clipped（草本无修剪几何语义）/ 无变体行（韭莲粉花端〔vs 葱莲白花四判据
      // 种界区分锚〕+ 属内品种系谱粉/黄/重瓣域域外记档归族门变体线——syringa
      // var. alba → iris f. alba → hemerocallis var. kwanso → ophiopogon
      // 'Nana' → hosta cultivars 判例链第六例——「风雨兰」商品混称域防混入〕；
      // **色值经 ZEPHYRANTHES_PRESET_COLOR_ANCHORS import 消费——三处同源之
      // 三，禁手写字面量；单源在 profile〔色锚冻结表续例——观花白系资产 8 键
      // 组织〕**）：default = ANCHORS.crownBlossom **0x79c187 盛花白花葶点阵
      // 远距混相**（(121,193,135)——**白花点阵 × 亮绿丝丛混相远读**〔flowerWhite
      // #f3f5f6 ×0.30 + leaf #45ab58 ×0.70 派生——6 花位 × 开幅 4.5cm on
      // ~0.22m 等径丛的顶视盖度 ~20-25% 读向；白花点阵 = 远读身份主锚 Spec §7
      // 「路缘白点绿带」〕；盛花窗株级统计态；**观花资产远读身份位**：朵级花卡
      // @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 = 物种表
      // crownColor 同值——yedoensis 花相兜底/nerium 混相分层同型第十七例〕；
      // **crownBlossom 白花键第三例**〔gardenia 首例 → hosta herb 首例后第二个
      // 消费者〕；**冠变管不变**：两卡 fan 叶/骨架相同渲〔presetSplitsGeometry
      // 只关葶系统——总面互异型：default 218 ∥ foliage 50〕）/ foliage =
      // ANCHORS.crownFoliage **0x63c47c 纯叶亮绿丝丛毯**（无花纯叶态——营养株/
      // 幼丛/非花期叶毯读向〔**半常绿——foliage 行全年有效**：Zones 7-10 暖地
      // 带常绿，vs hosta 落叶冬季非有效；冷地起球域外记档〕；**族内既有冠色绿
      // 全列绿通道主导最强端** (99,196,124)：G−R = 97 绿主相 + R−B = −25 微负
      // 鲜绿——叶亮绿锚 leaf #45ab58 的远距提亮派生端；**同绿对教训锁：≠ rosa
      // #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050 / ≠ gardenia
      // #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f / ≠ osmanthus #496b4b
      // / ≠ nerium #377b4d / ≠ iris #8baf54 / ≠ hemerocallis #65ba57 / ≠
      // ophiopogon #428046 / ≠ hosta #add158 逐位**〔既有冠色绿全列核验——族内
      // 绿通道主导鲜亮端第五绿，vs hosta 最黄亮 / hemerocallis 最亮绿 /
      // ophiopogon 最暗深端的绿谱位差分〕；叶色两卡同源〔材质叶域 GLSL 逐字
      // 同源〕，远近所见即所得）。

        default: {
          crownColor: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownBlossom,
        },
        foliage: {
          crownColor: ZEPHYRANTHES_PRESET_COLOR_ANCHORS.crownFoliage,
        },

    },
    stage: createZephyranthesHandle,
    materials: { leaf: createZephyranthesCanopyMaterial, bark: createZephyranthesScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  hylotelephium: {
    assetId: 'asset_herb_hylotelephium',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: HYLOTELEPHIUM_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildHylotelephiumGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 茎管轴竖直位（nerium 干柱轴同款第十八消费例——iris/hemerocallis/ophiopogon/
      // hosta/zephyranthes 后草本第六例：**茎生体粗茎例外语义**——4 茎直立近铅垂
      // 〔零 rng 茎位 + rank 梯度基盘散布〕的 groundShift 账目不变量结构性保证；
      // **scapeClosesAtAlt 例外行族首例**：茎管 = 茎生体株型骨架非花器可关——
      // 管面两卡恒 200 ≠ 先例 foliage 空管组（管组恒在 ⇒ canopy 干柱列两卡同渲）；
      // 茎场簇表跨档/跨卡恒等——canopy proxy harvest 消费面〔簇 = 茎生体全柱：
      // 茎+茎生叶+序冠的竖柱包络，含序冠带——茎顶即包络顶的簇场连续读向〕
      trunkVertical: true,
      // Low 卡覆盖 = subset（hosta/zephyranthes 'subset' 同判：Low = per 茎交叉双竖
      // 茎叶柱壳 8 + 花点壳化 32〔k%5<1 真实花点位姿子集——非平顶序面壳卡，单壳卡
      // 水平面侧视归零的差分否决〕+ 管 full 站点 200 三档恒〕+ 簇内茎生叶卡不烘焙
      // ⇒ 非全集；茎生体密叶柱剪影 = 柱壳卡按茎叶柱水平外沿承载 + 花点壳保全冷粉
      // 序冠观花身份远读——观花资产 Low 双卡几何互异草本第六例〔花点壳差〕）
      lowCardCoverage: 'subset',

    },
    canopyMaterial: {
      // **herb family 第六例行（T015.6 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源——色锚冻结表续例〕、本行收口风动/变奏/茎管色转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第十八例）**：**快颤两档经 uv.y 7.0 卡种
      // 域路由**（spectabilis 域开关语法第十七消费者 + **草本两档第二例**〔oph
      // 两卡种档后首例单阈值两档——fan 缺位无第三卡种〕：**茎生叶肉质厚叶卡
      // 摆幅下探档 0.006/7+4**〔48 张肉质长圆厚叶铰接摆——幅值 ≤6mm **zeph
      // ≤8mm 的厚叶再下探**〔宽厚肉质叶惯性大铰接摆幅收窄——景天科 succulent
      // 科级多肉刚度记档〕+ 频率带 7-11〔厚叶质量增大频带下移——iris 剑叶档
      // 同带，vs zeph 细叶 9-13〕；aBend 卡基 0 → 尖权重契约实值〔3a 冻结〕〕∥
      // **花点统计卡微摆 0.004/6+9**〔序面小件随动——贴顶密簇点阵的低频微摆
      // 〔6-9 rad/s——oph 苞·果归并档同带〕〕），canopy 单式取 **茎生叶卡档**
      // （default 卡位茎生叶卡 48 ⊂ 卡面 208 **多数档**——**快颤取档裁定 =
      // 叶档非花档第六例**：①herb canopy 语义读丛簇绿/灰绿——远景代理卡 =
      // 密叶柱竖剪影体量主体茎生叶带〔冷粉序冠层远读亚像素归并冠色混相
      // ——nandina/hem 二段剪影同型结构性记档〕②冷粉花层远读经 crownBlossom
      // 色行承载（色不进风动）③另档差 ≤2mm/≤4 rad/s 基频在 canopy 观距亚
      // 像素不可辨——记档取舍〕）。缓摆/相位逐数直录 HYL_WIND（hash 107.317/
      // 4.1 与 59.831/5.7 与先例相位流去相关；高度锚 **2.0 = 1/0.50 本地单源
      // 直读**——profile slot-0 heightDomain [0.30, 0.40] 域中值直读〔茎高即
      // 整株高的直读端〕；**3c Stage 探针实测：slot-0 default 涌现 0.3715——
      // 偏差 −25.7% 越出 2% 带记档上报**〔域 span 0.40 族内最宽 ⇒ 域中值锚
      // 与 slot-0 个体涌现的域内下沿张力放大——五先例域 span ≤0.15 锚贴合
      // ⊂2% 的带外首例；锚语义 = 8 槽全典型带代表锚非单槽锚；**不改代码不
      // 回调——3b 模块头既档「偏差 >2% 归校准轮」裁定权在主代理**，回调位 =
      // HYL_WIND position.y 行 + HYL_CANOPY_SHADE 丛冠基行〕；摆幅 **0.022** /
      // 频率 **1.7** 为绝对物理量不随锚联动——**体量中端草本档**：绝对值随
      // 体量升〔vs zeph 0.011/0.225、iris 0.020/0.39、hosta 0.034/0.59〕而
      // 相对摆幅 **4.4%**〔0.022/0.50——**族内最低端续探第一例**：zeph 4.9%
      // 〔肉质 fleshy 细叶〕→ 本例 4.4%〔肉质厚叶 + cm 级粗茎双刚度〕；oph
      // 6.2% / iris 5.1% / hem 5.6% / hosta 5.8% 谱带下探〕+ 频率体量中端轻
      // 质量与刚度平衡档〔hosta 1.55 与 zeph 1.8 之间〕；**整丛缓摆归属 =
      // canopy/scape 共用 wind core 的 h² 顶权**〔fan 空缺无独立缓摆层——
      // 茎顶序冠与茎生叶上段同权、茎基近零的粗茎低柔度语义〕〕）。冠色 =
      // **default 卡（盛花冷粉平顶密簇序冠）远距混相 HYLOTELEPHIUM_PRESET_
      // COLOR_ANCHORS.crownBlossom 0xa3b6ab**〔三处同源之一——经 profile 侧
      // ANCHORS.crownBlossom import 消费，禁手写字面量；冷粉序冠 × 灰绿茎叶
      // 体远距混相端 (163,182,171)——flowerPink 0xe9dce4 ×0.34 + leaf
      // 0x7fa38d ×0.66 派生：4 序 × Ø 7-11cm 大序级 on 30-70cm 茎生体的
      // 顶视序冠盖度 ~1/5-1/3 读向；**观花资产物种表值 = default 花相混色**
      // 〔yedoensis 花相兜底/nerium 混相分层同型第十八例〕：花点统计卡 @canopy
      // 观距亚像素 ⇒ 花色冠混相远读身份位经冠色行承载——**crownBlossom 冷粉
      // 花键 herb 观花消费第五例 + 粉谱位 herb 首例**（gardenia/hosta/zeph 白
      // 系后首个非白花色冠键——iris 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝后粉端第
      // 六位色轴）；undefined-preset〔散布恒 default 卡〕兜底位 = 盛花冷粉
      // 序冠混相——**无花纯叶态经 foliage 覆写行 crownFoliage 0x8eb79e 表达**
      // 〔rosa/nerium/iris—zeph 系 crownFoliage 同构链——观花资产无花态冠色
      // = 远距读向端非近景记账位；**落叶宿根非全年有效**——冬枯 Constraints
      // 记档，hem/hosta 同判第三例〕〕；皮语言组不设（草本无皮——器官账目
      // 判定）⇒ trunkColor = **茎管色 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.stem
      // 0x6a9a64**（粗壮肉质光滑绿茎〔光滑无毛无棱近缘参照 + 照片——Stem
      // Green NC State + P1/P3 绿茎〕——canopy 干柱列的草本位 = 4 茎竖线
      // 剪影，species 皮参照工厂 = createHylotelephiumScapeMaterial 构造色
      // 同源对账；**族内首个 foliage 恒消费葶管色键**——scapeClosesAtAlt
      // 例外行：管面两卡恒 200 ⇒ foliage 恒渲；无枝龄门控〔当季单轴无老化
      // 段——iris—zeph 同判第六例〕）；variation = 叶域转录（hue 中心阻尼式
      // ∥ luma 单边式直录的混合形态第十四例〔camellia…zephyranthes 链沿承〕
      // + **灰绿蜡被域钳绿轴禁黄绿外推**〔暖端 (1.01,1.01,0.99) R−B 上探
      // ≤+2% vs zeph +4% / hem +6% / iris +14%——基色 R−B = −14 族内首个
      // B 通道抬升叶绿端，变奏禁再外推黄绿端的灰绿域内限幅最严档记档裁量：
      // 族内最黄尾已归 hosta/iris〕）/ trans vLeafRand 单边式直录——随机源
      // 结构性简化记档同款（canopy 卡换 vLeafRand 逐卡〔十八先例同位简化〕）
      // ；透射 **0.22 肉质厚叶低透** × 蓝绿透光色 (0.50, 0.82, 0.38)——域
      // 分档 v 路由三域三值第五例（茎生叶域 0.22 景天科多肉厚壁 ∥ 花点域
      // 0.16 花瓣薄组织微透 ∥ 茎管 0.20 归 scape 材质独立注入〔茎生体变体
      // 首例透射含管〕——canopy 单式取茎生叶域值〔多数位，iris—zeph 同判
      // 第六例〕；值域链：camellia 0.18 < nerium 0.185 < syringa 0.192 <
      // **本例 0.22 多肉厚壁散射** < nandina 0.24 < zeph 0.26 < oph 0.28
      // < iris 0.30 = hem 0.30 < hosta 0.32——厚于草质薄叶、薄于革质的
      // 科级多肉档记档〕）。

      wind: { heightScale: 2.0, swayPhaseK: 107.317, swayPhaseC: 4.1, swayAmplitude: 0.022, swayFrequency: 1.7, flutterPhaseK: 59.831, flutterPhaseC: 5.7, flutterAmplitude: 0.006, flutterFrequencyBase: 7, flutterFrequencySpan: 4 },
      crownColor: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom,
      trunkColor: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.stem,
      variation: { hueCold: [0.97, 1, 1.05], hueWarm: [1.01, 1.01, 0.99], hueK: 5.317, hueC: 0.37, lumaBase: 0.94, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.713, transC: 0.63, transColor: [0.5, 0.82, 0.38], transPeak: 0.22 },

    },
    crownPresets: {
      // herb family 第六键（T015.6 Step 3c——**双卡 default+foliage 两行〔卡序惯例
      // 跨族第十三例·herb 第六例——秋花轴 8-10 月盛花统计态（与玉簪/葱兰同窗秋花
      // 三成员带）〕；无 autumn 行（落叶宿根冬季枯相无键不建 + 花身份资产键控无
      // 先例——hosta 同判第三例〕/ 无 clipped（草本无修剪几何语义）/ 无变体行
      // （'Autumn Joy'/'Herbstfreude' 等两系 17 品种谱 + 近缘紫红端〔spectabile
      // 雄蕊伸出 6-8mm + telephium 欧洲高型〕域外记档归族门变体线——syringa
      // var. alba → iris f. alba → hemerocallis var. kwanso → ophiopogon
      // 'Nana' → hosta cultivars → zephyranthes 韭莲粉花端判例链第七例——「八宝
      // 景天/景天」商品混称域防混入〕；**色值经 HYLOTELEPHIUM_PRESET_COLOR_
      // ANCHORS import 消费——三处同源之三，禁手写字面量；单源在 profile〔色锚
      // 冻结表续例——观花冷粉系资产 7 键组织〕**）：default = ANCHORS.crown
      // Blossom **0xa3b6ab 盛花冷粉平顶密簇序冠远距混相**（(163,182,171)——
      // **冷粉序冠 × 灰绿茎叶体混相远读**〔flowerPink 0xe9dce4 ×0.34 + leaf
      // 0x7fa38d ×0.66 派生：4 序 × Ø 7-11cm 大序级 on 30-70cm 茎生体的顶视
      // 序冠盖度 ~1/5-1/3 读向〕；盛花窗株级统计态；**观花资产远读身份位**：
      // 花点统计卡 @canopy 观距亚像素 ⇒ 花色冠混相经本行承载〔default 命中 =
      // 物种表 crownColor 同值——yedoensis 花相兜底/nerium 混相分层同型第十
      // 八例〕；**crownBlossom 冷粉花键 herb 第五例 + 粉谱位 herb 首例**；
      // **冠变管不变**：两卡茎管/茎生叶相同渲〔presetSplitsGeometry 只关花序
      // 层——总面互异型：default 616 ∥ foliage 296；管面两卡恒 200 例外行〕）/
      // foliage = ANCHORS.crownFoliage **0x8eb79e 纯茎叶蓝绿密叶茎生丛**（无花
      // 纯叶态——成熟营养相同高茎叶丛读向〔**落叶宿根——foliage 行非全年
      // 有效**：Deciduous 参照 + 冬枯 Constraints 记档，vs 鸢尾/麦冬常绿、
      // 葱兰半常绿；花序层关闭型例外行——茎管保留〕；(142,183,158)——叶蓝绿
      // 灰绿蜡被锚 leaf 0x7fa38d 的远距提亮派生端；**族内首个 B 通道抬升冠色
      // 绿端**：R−B = −16 灰绿相 + G−R = 41 低饱和——vs zeph #63c47c G−R 97
      // 绿通道主导最强端的灰绿谱位差分（第六绿远读端）；**同绿对教训锁：≠
      // rosa #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050 / ≠
      // gardenia #5c7f4b / ≠ cercis #517548 / ≠ syringa #3c765f / ≠
      // osmanthus #496b4b / ≠ nerium #377b4d / ≠ iris #8baf54 / ≠
      // hemerocallis #65ba57 / ≠ ophiopogon #428046 / ≠ hosta #add158 / ≠
      // zephyranthes #63c47c 逐位**〔既有冠色绿全列核验——族内灰绿低饱和端
      // 的 B 抬升谱位首例〕；叶色两卡同源〔材质茎生叶域 GLSL 逐字同源〕，
      // 远近所见即所得）。

      default: {
        crownColor: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownBlossom,
      },
      foliage: {
        crownColor: HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.crownFoliage,
      },

    },
    stage: createHylotelephiumHandle,
    materials: { leaf: createHylotelephiumCanopyMaterial, bark: createHylotelephiumScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  miscanthus: {
    assetId: 'asset_herb_miscanthus',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: MISCANTHUS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildMiscanthusGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 秆管轴竖直位（nerium 干柱轴同款第十九消费例——iris/hemerocallis/ophiopogon/
      // hosta/zephyranthes/hylotelephium 后草本第七例：**6 粗秆直立近铅垂**〔零 rng
      // 秆位——rank 错位 fan 绑定 + ladder 丛心区梯度确定性发射〕的 groundShift 账目
      // 不变量结构性保证；**scapeClosesAtAlt = true 标准型**：管面 default 单卡
      // 300 ∥ foliage 恒 0（生殖秆 = 花器承体可关——vs hyl 例外行管面两卡恒 200
      // 的茎生体骨架差分：芒草 fan 密丛即株型本体，秆穗 = 生殖高出层）；茎场簇表
      // 跨档/跨卡恒等——canopy proxy harvest 消费面〔**双层株型簇表**：fan 场
      // 8 行 level 0 叶丛层 + 秆顶穗冠 6 行 level 1 高出冠层——BroadleafCluster
      // StatsRecord 同构，银白穗冠远读身份的 canopy 承载位〕
      trunkVertical: true,
      // Low 卡覆盖 = subset（hosta/zephyranthes/hylotelephium 'subset' 同判：Low =
      // fan 壳 8×2×2 = 16〔真实 fan 位姿隔簇抽取子集〕+ 穗面壳全量 6〔真实穗面
      // 卡位姿全量零重派生——序级银白色块远读承载观花资产判例〕+ 管降档 144〔族
      // 内首例 band 上界地板驱动的降档必选——full 300 + 壳 44 = 344 越上界 300〕
      // ⇒ 非全集；观穗资产 Low 双卡几何互异草本第七例〔穗面壳差——foliage = fan
      // 壳 only 32〕）
      lowCardCoverage: 'subset',

    },
    canopyMaterial: {
      // **herb family 第七例行（T015.7 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源——色锚冻结表续例〕、本行收口风动/变奏/秆管色转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第十九例）**：**快颤两档经 uv.y 7.0 卡种
      // 域路由**（spectabilis 域开关语法第十八消费者 + **草本两档第三例**〔oph
      // 两卡种档后 hyl 单阈值两档第二例——本例 fan 叶 ∥ 穗面卡两档 + 秆管域
      // aBend ≡ 0 恒静的三路由首例〕：**fan 长带状禾草柔叶摆幅族内最高端
      // 0.070/5+3**〔96 张 40-75cm 长带柔叶铰接摆——幅值 ≤70mm〔iris ≤26/
      // hem ≤42/hosta ≤48 后上探候选带中值定档——**禾草柔叶高摆幅端**〕+ 频率
      // 带 5-8 rad/s〔长叶慢摆——质量大频带下移，vs hem 6-10/zeph 9-13〕；aBend
      // 卡基 0 → 尖权重契约实值〔3a 冻结〕〕∥ **穗面卡穗头摇曳档 0.006/9+5**
      // 〔秆顶随动语义——微幅高频晃动 ≤6mm〔观赏草风动核心观感「穗头摇曳」；
      // 整丛缓摆 h² 顶权承载秆顶位移〔秆顶 0.92-1.00×h ⇒ 顶权近满〕+ 本档
      // 高频微晃共构〕；**秆管域 aBend 恒 0 恒静**〔粗秆低柔度——hyl 同判沿承
      // ：Ø 5.3-7.9mm 实心粗秆的弹性摆动由整丛缓摆承载〕），canopy 单式取
      // **fan 叶卡档**（default 卡位 fan 叶卡 96 ⊂ 卡面 102 **多数档**——
      // **快颤取档裁定 = 叶档非花档第七例**：①herb canopy 语义读丛簇绿——
      // 远景代理卡 = 喷泉密丛体量主体 fan 叶带〔银白穗冠层远读亚像素归并冠色
      // 混相——nandina/hem 二段剪影同型结构性记档〕②穗冠银白远读经 crown
      // Blossom 色行承载（色不进风动）③另档差 ≤6mm/≤4+ rad/s 基频在 canopy
      // 观距亚像素不可辨——记档取舍〕）。缓摆/相位逐数直录 MISC_WIND（hash
      // 113.729/4.3 与 67.417/5.2 与先例相位流去相关；高度锚 **0.66667 =
      // 1/1.50 本地单源直读**——profile slot-0 heightDomain [1.20, 0.60] 域
      // 中值直读〔族内最大端新高锚〕；**3a 探针实测：slot-0 default 涌现
      // 1.573——偏差 +4.9% 越出 2% 带记档上报**〔域 span 0.60 全带最宽 ⇒ 域
      // 中值锚与 slot-0 涌现的域内上沿张力——oph +23.1%/hyl −25.7% 域中值
      // 维持判例链谱系第三点；锚语义 = 8 槽全典型带代表锚非单槽锚；**不改
      // 代码不回调——3b 模块头既档「偏差 >2% 归校准轮」裁定权在主代理**，
      // 回调位 = MISC_WIND position.y 行 + MISC_CANOPY_SHADE 丛冠基行〕；
      // 摆幅 **0.092** / 频率 **1.25** 为绝对物理量不随锚联动——**体量最大端
      // 草本档**：绝对值随体量升〔vs hyl 0.022/1.7、hosta 0.034/0.59、iris
      // 0.020/0.39〕而相对摆幅 **6.13%**〔0.092/1.50——**族内最高端续探**：
      // oph 6.2% / hosta 5.8% / hem 5.6% / iris 5.1% / zeph 4.9% / hyl 4.4%
      // 后禾草柔叶高摆幅端〕+ 频率体量最大端轻质量长叶慢摆低档〔1.2-1.6Hz
      // 带下段——1.5m 大丛质量档；vs iris 1.60 小丛 / hem 1.35 中体量〕）。
      // 冠色 = **default 卡（盛穗银白穗冠）远距混相 MISCANTHUS_PRESET_COLOR_
      // ANCHORS.crownBlossom 0xabbb9b**〔三处同源之一——经 profile 侧 ANCHORS.
      // crownBlossom import 消费，禁手写字面量；银白穗冠 × 灰绿叶丛混相端
      // (171,187,155)——spikeSilvery ×0.42 + leaf ×0.58 派生：6 序 × 15-40cm
      // 大型穗面 on 1.2-1.8m 大丛的顶视穗冠盖度 ~0.4 读向〔高出秆穗层 = 独立
      // 冠层——双层株型的冠色侧〕；**观穗资产物种表值 = default 花相混色**
      // 〔yedoensis 花相兜底/nerium 混相分层同型第十九例〕：穗面卡 @canopy
      // 观距梳齿/点阵亚像素归并 ⇒ 银白穗冠远读身份位经冠色行承载——**
      // crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例**（iris
      // 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝 ∥ hyl 冷粉后银白端第七位色轴）；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 盛穗银白穗冠混相——**
      // 无花纯叶态经 foliage 覆写行 crownFoliage 0x9fbe8c 表达**〔rosa/nerium/
      // iris—hyl 系 crownFoliage 同构链——观花资产无花态冠色 = 远距读向端非
      // 近景记账位；**落叶宿根非全年有效**——冬态保留 Constraints 记档，hem/
      // hosta/hyl 同判第四例后第五例〕〕；皮语言组不设（草本无皮——器官账目
      // 判定）⇒ trunkColor = **秆管色 MISCANTHUS_PRESET_COLOR_ANCHORS.stem
      // 0x7f9668**（粗秆绿微灰光滑〔志书秆色缺位照片读向 Inferred 弱档〕
      // ——canopy 干柱列的草本位 = 6 秆高出竖线剪影，species 皮参照工厂 =
      // createMiscanthusScapeMaterial 构造色同源对账；**default 单卡消费位**
      // 〔scapeClosesAtAlt 标准型：管面 foliage 恒 0 ⇒ default 单卡渲——vs
      // hyl stem 键 foliage 恒消费例外行的反对位记档；无枝龄门控〔当季单轴
      // 无老化段——iris—hyl 同判第七例〕〕）；variation = 叶域转录（hue 中心
      // 阻尼式 ∥ luma 单边式直录的混合形态第十五例〔camellia…hylotelephium
      // 链沿承〕+ **中绿-灰绿带粉霜域钳绿轴禁黄绿外推**〔暖端 (1.01,1.01,
      // 0.98) R 抬升 ≤ +3% vs hosta +85/iris +50——族内最黄尾已归 hosta/
      // iris 的域内限幅记档〕；**穗面卡色域双端钳**〔粉紫端禁漂红紫饱和 +
      // 银白端禁漂冷灰——穗面色变奏纯 luma ±7% 单边式零 hue 载波，3b
      // MISC_PLUME_COLOR 记档〕）/ trans vLeafRand 单边式直录——随机源结构
      // 性简化记档同款（canopy 卡换 vLeafRand 逐卡〔十九先例同位简化〕）；
      // 透射 **0.29 禾草叶中透** × 灰绿透光色 (0.60, 0.88, 0.34)——域分档
      // v 路由三域三值第六例（穗面卡域 **0.36 丝毛高透族内新高** ∥ fan 叶
      // 域 0.29 中透 ∥ 秆管 0.12 低透归 scape 材质独立注入〔透射三域管域
      // 第二例——hyl 0.20 首例后〕——canopy 单式取 fan 叶域值〔多数位，
      // iris—hyl 同判第七例〕；值域链：camellia 0.18 < nerium 0.185 <
      // syringa 0.192 < hyl 茎生叶 0.22 < nandina 0.24 < zeph 0.26 <
      // **本例 0.29 草质薄叶** < oph 0.28 ≈ iris 0.30 = hem 0.30 <
      // hosta 0.32 < 穗面 0.36 新高——细长薄叶草质带记档〕）。

      wind: { heightScale: 0.66667, swayPhaseK: 113.729, swayPhaseC: 4.3, swayAmplitude: 0.092, swayFrequency: 1.25, flutterPhaseK: 67.417, flutterPhaseC: 5.2, flutterAmplitude: 0.07, flutterFrequencyBase: 5, flutterFrequencySpan: 3 },
      crownColor: MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom,
      trunkColor: MISCANTHUS_PRESET_COLOR_ANCHORS.stem,
      variation: { hueCold: [0.98, 1, 1.04], hueWarm: [1.01, 1, 0.98], hueK: 5.317, hueC: 0.37, lumaBase: 0.95, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.713, transC: 0.63, transColor: [0.6, 0.88, 0.34], transPeak: 0.29 },

    },
    crownPresets: {
      // herb family 第七键（T015.7 Step 3c——**双卡 default+foliage 两行〔卡序反转
      // 惯例跨族第十四例·herb 第七例——秋穗轴 8-10 月盛穗统计态（与玉簪/葱兰/
      // 八宝同窗秋花窗四成员带）〕；无 autumn 行（落叶宿根冬季枯相无键不建 +
      // 花身份资产键控无先例——hosta/hyl 同判谱 + **无 winter 行**〔冬态保留
      // 语义——观赏草宿存枯株冬趣 + 早春 cut back 双 .edu 直句：冬相 = 全株
      // 枯黄宿存非消失，无键记档 Constraints 归族门变体线〕〕/ 无 clipped（草本
      // 无修剪几何语义）/ 无变体行（'Gracillimus'/'Morning Light'/'Zebrinus'/
      // 'Silberfeder' 品种域斑叶/矮型/迟穗谱域外记档归族门变体线——syringa
      // var. alba → iris f. alba → … → hylotelephium 判例链第八例——「芒草/
      // 芭茅」混称域防混入〕；**色值经 MISCANTHUS_PRESET_COLOR_ANCHORS
      // import 消费——三处同源之三，禁手写字面量；单源在 profile〔色锚冻结
      // 表续例——观穗银白系资产 7 键组织：穗双色双端键 + 芒丝色层键 + 秆键
      // 的增层位〕**）：default = ANCHORS.crownBlossom **0xabbb9b 盛穗银白
      // 穗冠 × 灰绿叶丛远距混相**（(171,187,155)——spikeSilvery 0xd8d5cc ×
      // 0.42 + leaf 0x8aa878 ×0.58 派生：6 序 × 15-40cm 大型穗面 on 1.2-
      // 1.8m 大丛的顶视穗冠盖度 ~0.4 读向〔高出秆穗层 = 独立冠层——双层
      // 株型的冠色侧〕；盛穗窗株级统计态——转色中期混生谱〔银白 0.65/粉紫
      // 0.35 posHash 人口〕的远读归并；**观穗资产远读身份位**：穗面卡 @canopy
      // 观距梳齿/点阵亚像素 ⇒ 银白穗冠混相经本行承载〔default 命中 = 物种表
      // crownColor 同值——yedoensis 花相兜底/nerium 混相分层同型第十九例〕；
      // **crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例**；
      // **冠变管也变的标准型**：两卡 fan 叶相同渲〔presetSplitsGeometry 关
      // 葶系统整体——管/穗层随关：总面互异型 default 504 ∥ foliage 192；
      // 管面 default 300 ∥ foliage 0——vs hyl「冠变管不变」例外行的标准型
      // 回归第七例〕）/ foliage = ANCHORS.crownFoliage **0x9fbe8c 纯叶弓垂
      // 喷泉密丛**（无花纯叶态——营养株/花后-早春相读向〔**落叶宿根——
      // foliage 行非全年有效**：冬态保留 Constraints 记档，vs 鸢尾/麦冬常绿
      // 、葱兰半常绿——hem/hosta/hyl 同判后第四例〕；(159,190,140)——叶中
      // 绿-灰绿锚 leaf 0x8aa878 的远距提亮派生端；**族内中绿-灰绿低饱和带
      // 粉霜端**：R−B = +19 微黄尾 + G−R = 31 低饱和 + luma ≈175 中高亮；
      // **同绿对教训锁逐位核验**：≠ iris 0x8baf54 / ≠ hemerocallis 0x65ba57
      // / ≠ ophiopogon 0x428046 / ≠ hosta 0xadd158 / ≠ zephyranthes
      // 0x63c47c / ≠ hylotelephium 0x8eb79e（R−B=−16 蓝绿冷端——本锚 +19
      // 暖侧符号差分）逐位〔既有冠色绿全列核验〕；叶色两卡同源〔材质 fan
      // 叶域 GLSL 逐字同源〕，远近所见即所得）。

      default: {
        crownColor: MISCANTHUS_PRESET_COLOR_ANCHORS.crownBlossom,
      },
      foliage: {
        crownColor: MISCANTHUS_PRESET_COLOR_ANCHORS.crownFoliage,
      },

    },
    stage: createMiscanthusHandle,
    materials: { leaf: createMiscanthusCanopyMaterial, bark: createMiscanthusScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  coreopsis: {
    assetId: 'asset_herb_coreopsis',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: COREOPSIS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildCoreopsisGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 葶管轴竖直位（nerium 干柱轴同款第二十消费例——iris/hemerocallis/ophiopogon/
      // hosta/zephyranthes/hylotelephium/miscanthus 后草本第八例：**10 细葶直立近
      // 铅垂**〔零 rng 葶位——rank 错位 fan 绑定 + 两档 ladder 梯度确定性发射 +
      // 3° 外倾确定性〕的 groundShift 账目不变量结构性保证；**scapeClosesAtAlt
      // = true 标准型连续第二例**：管面 default 320 ∥ foliage 恒 0（花茎 =
      // 花器承体可关——金鸡菊 fan 基生叶丛即株型本体，葶花层 = 生殖高出层；
      // vs hyl 例外行管面两卡恒 200 的茎生体骨架差分）；茎场簇表跨档/跨卡恒等
      // ——canopy proxy harvest 消费面〔**细葶多头双层簇表**：fan 场 5 行
      // level 0 叶丛层 + 葶顶金黄花冠 10 行 level 1 高出冠层——BroadleafCluster
      // StatsRecord 同构，金黄花冠远读身份的 canopy 承载位〕
      trunkVertical: true,
      // Low 卡覆盖 = subset（hosta/zephyranthes/hylotelephium/miscanthus 'subset'
      // 同判：Low = fan 壳 5×2×2 = 10〔真实 fan 位姿隔簇抽取子集〕+ 金黄花面壳
      // 全量 10〔真实头状花卡位姿全量零重派生——金黄花层远读承载观花资产判例〕
      // + 管降档 160〔band 上界地板驱动的降档必选——full 320 + 壳 40 = 360 越
      // 上界 300；misc 先例同型第二例〕⇒ 非全集；观花资产 Low 双卡几何互异
      // 草本第八例〔花面壳差——foliage = fan 壳 only 10〕）
      lowCardCoverage: 'subset',

    },
    canopyMaterial: {
      // **herb family 第八例行（T015.8 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源——色锚冻结表续例〕、本行收口风动/变奏/葶管色转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第二十例）**：**卡级快颤三档经 uv.y
      // 3.0/7.0 卡种域路由**（spectabilis 域开关语法第十九消费者 + **草本三档
      // 第五例**〔iris 三档首例后 hosta/zeph 三档 + 本例 fan 叶 ∥ 茎生叶 ∥ 花头
      // 三卡种 + 葶管域 aBend ≡ 0 恒静的四路由——misc 三路由后第二例的茎生叶
      // 补位版〕：**fan 披针长柄叶中端档 0.026/6+4**〔30 张 5-12cm 披针-匙形
      // 长柄叶铰接摆——幅值 ≤26mm〔briefing ≤20-30mm 候选带中值——iris ≤26
      // 同值不同叶形记档〕+ 频率带 6-10 rad/s〔中端档——iris 7-11 邻带〕；aBend
      // 卡基 0 → 尖权重契约实值〔3a 冻结〕〕∥ **茎生叶贴葶微摆档 0.005/5+3**
      // 〔无柄线形小叶贴葶随动——hosta 葶系统卡档沿承补位记档〕∥ **花头细葶
      // 大花头档 0.009/8+13-8**〔Ø2-3mm 细葶 × 4-6cm 单头高出层的花头摇曳
      // ——**misc 穗头 ≤6mm 档的更柔端 ≤9mm**〔briefing ≤8-10mm 候选带取
      // 9mm——细茎大花头观赏动感核心读向〕；葶顶随动语义：整丛缓摆 h² 顶权
      // 〔葶顶 0.78-0.95×h 顶权高位〕+ 本档高频摇曳共构〕；**葶管域 aBend 恒 0
      // 恒静**〔细葶弹性摆动由整丛缓摆承载——misc 同判沿承〕），canopy 单式取
      // **fan 叶卡档**（default 卡位 fan 叶卡 30 ⊂ 卡面 60 **卡数对半——多数
      // 档裁定沿族判例第七例**：①herb canopy 语义读丛簇绿——远景代理卡 = 开展
      // 叶丛体量主体 fan 叶带〔金黄花冠层远读亚像素归并冠色混相——crown
      // Blossom 色行承载——nandina/hem/misc 同型结构性记档〕②金黄花冠远读经
      // crownBlossom 色行承载（色不进风动）③另档差 ≤17mm/≤4+ rad/s 基频在
      // canopy 观距亚像素不可辨——记档取舍〕）。缓摆/相位逐数直录 COR_WIND
      // （hash 97.413/3.9 与 61.237/5.8 与先例相位流去相关；高度锚 **1.81818
      // = 1/0.55 本地单源直读**——profile slot-0 heightDomain [0.48, 0.14span]
      // 域中值直读〔中端带锚〕；**3a 探针实测：slot-0 default 涌现 0.532——
      // 偏差 −3.3% 越出 2% 带记档上报**〔域 span 0.14 中带 ⇒ 域中值与 slot-0
      // 涌现的带内下沿张力——oph +23.1%/hyl −25.7%/misc +4.9% 域中值维持判例
      // 链后第四点；锚语义 = 8 槽全典型带代表锚非单槽锚；**不改代码不回调
      // ——3b 模块头既档「偏差 >2% 归校准轮」裁定权在主代理**，回调位 =
      // COR_WIND position.y 行 + COR_CANOPY_SHADE 丛冠基行〕；摆幅 **0.028** /
      // 频率 **1.6** 为绝对物理量不随锚联动——**中体量草本 0.55m 档**：相对
      // 摆幅 **5.1%**〔0.028/0.55——briefing ~5% 候选带：zeph 4.9% / iris 5.1%
      // / hem 5.6% / hosta 5.8% / oph 6.2% / misc 6.1% 谱中位带——与 iris 同值
      // 不同体量记档〕+ 频率 1.6〔0.55m 中体量插值档——hosta 1.55@0.59 /
      // hyl 1.7@0.50 之间；与 iris 1.60 同值记档〕）。
      // 冠色 = **default 卡（盛花金黄花层）远距混相 COREOPSIS_PRESET_COLOR_
      // ANCHORS.crownBlossom 0xb8b425**〔三处同源之一——经 profile 侧 ANCHORS.
      // crownBlossom import 消费，禁手写字面量；金黄花层 × 中绿叶丛混相端
      // (184,180,37)——flowerGold 0xf5c211 ×0.60 + leaf 0x5c9e44 ×0.40 派生：
      // 10 头 × Ø4-6cm on 0.40-0.70m 丛的高出花层顶置受光〔高出比 ~2×——远读
      // 金黄盖度主导端 0.60 权重：S1/S3「盛花金黄满丛」读向的感知主导端〕；
      // **观花资产物种表值 = default 花相混色**〔yedoensis 花相兜底/nerium 混相
      // 分层同型第二十例〕：头状花卡 @canopy 观距瓣形/点阵亚像素归并 ⇒ 金黄
      // 花冠远读身份位经冠色行承载——**crownBlossom 金黄花冠键 herb 首例登账
      // + 黄花谱位 herb 首例第八位色轴**（iris 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝 ∥
      // hyl 冷粉 ∥ misc 银白穗后黄端首人口）；undefined-preset〔散布恒 default
      // 卡〕兜底位 = 盛花金黄花层混相——**无花纯叶态经 foliage 覆写行 crown
      // Foliage 0x74bb4e 表达**〔rosa/nerium/iris—misc 系 crownFoliage 同构链
      // ——观花资产无花态冠色 = 远距读向端非近景记账位；**落叶宿根非全年有效**
      // ——冬枯相 Constraints 记档，hem/hosta/hyl/misc 同判第五例〕〕；皮语言
      // 组不设（草本无皮——器官账目判定第八例）⇒ trunkColor = **葶管色
      // COREOPSIS_PRESET_COLOR_ANCHORS.stem 0x4f8a3c**（细葶绿光滑〔"Smooth
      // round green stems" NCS 直句 + FRPS 直立绿茎〕——canopy 干柱列的草本位
      // = 10 细葶高出竖线剪影，species 皮参照工厂 = createCoreopsisScape
      // Material 构造色同源对账；**default 单卡消费位**〔scapeClosesAtAlt
      // 标准型：管面 foliage 恒 0 ⇒ default 单卡渲——misc 同判；无枝龄门控
      // 〔当季单轴无老化段——iris—misc 同判第八例〕〕）；variation = 叶域转录
      // （hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十六例〔camellia…
      // miscanthus 链沿承〕+ **中绿均衡域钳绿轴禁黄绿外推**〔暖端 (1.01,
      // 1.00, 0.98) R 抬升 ≤ +3%——基色 R−B = +24 微暖尾，族内最黄尾已归
      // hosta/iris 的域内限幅记档；misc 同值钳〕）/ trans vLeafRand 单边式
      // 直录——随机源结构性简化记档同款（canopy 卡换 vLeafRand 逐卡〔二十
      // 先例同位简化〕）；透射 **0.26 草叶中透** × 中绿透光色 (0.62, 0.88,
      // 0.30)——域分档 v 路由第七例（花卡域 **0.23 舌片薄平中透**〔hyl 花瓣
      // 0.16 与 zeph 叶 0.26 之间的舌片薄组织带 + 盘心/蕾态实心 0.10 双调制〕
      // ∥ 叶域〔fan + 茎生同叶组织〕0.26 中透 ∥ 茎管 0.12 低透归 scape 材质
      // 独立注入〔透射三域管域第三例——hyl 0.20 / misc 0.12 后同值续例〕
      // ——canopy 单式取叶域值〔面积/卡数主导位，iris—misc 同判第八例〕；
      // 值域链：camellia 0.18 < … < nandina 0.24 < **本例 0.26 = zeph 0.26
      // 同值薄草叶带** < oph 0.28 < misc 0.29 < iris 0.30 = hem 0.30 < hosta
      // 0.32 < misc 穗面 0.36〕）。

      wind: { heightScale: 1.81818, swayPhaseK: 97.413, swayPhaseC: 3.9, swayAmplitude: 0.028, swayFrequency: 1.6, flutterPhaseK: 61.237, flutterPhaseC: 5.8, flutterAmplitude: 0.026, flutterFrequencyBase: 6, flutterFrequencySpan: 4 },
      crownColor: COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom,
      trunkColor: COREOPSIS_PRESET_COLOR_ANCHORS.stem,
      variation: { hueCold: [0.98, 1, 1.04], hueWarm: [1.01, 1, 0.98], hueK: 5.317, hueC: 0.37, lumaBase: 0.95, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.713, transC: 0.63, transColor: [0.62, 0.88, 0.3], transPeak: 0.26 },

    },
    crownPresets: {
      // herb family 第八键（T015.8 Step 3c——**双卡 default+foliage 两行〔卡序反转
      // 惯例跨族第十六例·herb 第八例——夏花轴 5-7 月盛花统计态（初夏主窗 herb
      // 第八位——iris 4-5 春轴与 hem 6-8 之间起跑）〕；无 autumn 行（落叶宿根
      // 冬季枯相无键不建——hosta/hyl/misc 同判谱 + **无 winter 行**〔冬枯相
      // Constraints 记档归族门变体线——deadheading 消费态背书残头少见 + 自播
      // aggressive 散布语义归族门/T003 线〕〕/ 无 clipped（草本无修剪几何语义
      //）/ 无变体行（'Sunburst'/'Sunfire' 重瓣系 + grandiflora 杂交谱 +
      // 'Moonbeam' verticillata 系品种域域外记档归族门变体线——syringa var.
      // alba → iris f. alba → … → miscanthus 判例链第九例——「金鸡菊」泛称域
      // 防混入〕；**色值经 COREOPSIS_PRESET_COLOR_ANCHORS import 消费——三处
      // 同源之三，禁手写字面量；单源在 profile〔色锚冻结表续例——黄花资产
      // 7 键组织：花色双端键〔flowerGold 舌轮 + discBronze 盘心〕+ 蕾绿键
      // + 冠双行的增层位〕**）：default = ANCHORS.crownBlossom **0xb8b425 盛花
      // 金黄花层 × 中绿叶丛远距混相**（(184,180,37)——flowerGold 0xf5c211
      // ×0.60 + leaf 0x5c9e44 ×0.40 派生：10 头 × Ø4-6cm on 0.40-0.70m 丛的
      // 高出花层顶置受光〔高出比 ~2× S1 双问直证带——远读金黄盖度主导端
      // 0.60 权重：S1/S3「盛花金黄满丛」读向的感知主导端〕；盛花窗株级统计
      // 态——蕾-开 posHash 人口〔0.25 绿苞球 / 0.75 金黄舌轮〕的远读归并；
      // **观花资产远读身份位**：头状花卡 @canopy 观距瓣形/点阵亚像素 ⇒ 金黄
      // 花冠混相经本行承载〔default 命中 = 物种表 crownColor 同值——
      // yedoensis 花相兜底/nerium 混相分层同型第二十例〕；**crownBlossom
      // 金黄花冠键 herb 首例登账 + 黄花谱位 herb 首例第八位**；**冠变管也变
      // 的标准型连续第二例**：两卡 fan 叶相同渲〔presetSplitsGeometry 关葶
      // 系统整体——管/花层随关：总面互异型 default 440 ∥ foliage 60；管面
      // default 320 ∥ foliage 0——vs hyl「冠变管不变」例外行的标准型回归
      // 连续第二例〕）/ foliage = ANCHORS.crownFoliage **0x74bb4e 纯叶开展
      // 中绿丛**（无花纯叶态——营养株/花后-早春相读向〔**落叶宿根——foliage
      // 行非全年有效**：冬枯相 Constraints 记档，vs 鸢尾/麦冬常绿、葱兰半
      // 常绿——hem/hosta/hyl/misc 同判第五例〕；(116,187,78)——叶中绿锚
      // leaf 0x5c9e44 的远距提亮派生端；**族内中高饱和中亮中绿端**：G−R 71
      // 中高饱和 + R−B 38 黄绿尾 + luma ≈166 中高亮；**同绿对教训锁逐位
      // 核验**：≠ iris 0x8baf54 / ≠ hemerocallis 0x65ba57 / ≠ ophiopogon
      // 0x428046 / ≠ hosta 0xadd158 / ≠ zephyranthes 0x63c47c / ≠
      // hylotelephium 0x8eb79e / ≠ miscanthus 0x9fbe8c 逐位〔既有冠色绿
      // 全列核验——中高饱和中亮带的 G−R 71 谱位（zeph 97 与 hem 85 之间）〕
      // ；叶色两卡同源〔材质 fan 叶域 GLSL 逐字同源〕，远近所见即所得）。

      default: {
        crownColor: COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom,
      },
      foliage: {
        crownColor: COREOPSIS_PRESET_COLOR_ANCHORS.crownFoliage,
      },

    },
    stage: createCoreopsisHandle,
    materials: { leaf: createCoreopsisCanopyMaterial, bark: createCoreopsisScapeMaterial },
    flutterTier: 0,
    variationForm: 'sdf-node',
  },
  cosmos: {
    assetId: 'asset_herb_cosmos',
    family: 'herb',
    presets: ['default', 'foliage'],
    canopy: {
      profiles: COSMOS_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: (rng, p, level) => buildCosmosGeometry(rng, p as unknown as HerbShapeProfile, level, 'default'),
      // 主茎轴竖直位（nerium 干柱轴同款第二十一消费例——iris/hemerocallis/ophiopogon/
      // hosta/zephyranthes/hylotelephium/miscanthus/coreopsis 后草本第九例：**4 主茎
      // 自直根冠基盘圆域直立近铅垂**〔零 rng 茎位——rank 均布 + ladder 四档梯度 +
      // clumpAsymmetry × posHash 散布确定性发射，hyl 同构第二例——一年生直根多茎
      // 从基机制〕的 groundShift 账目不变量结构性保证；**scapeClosesAtAlt = false
      // 例外行第二例**（hyl 首例后）：茎管 = 茎生体骨架非花器不可关 ⇒ 主茎管两卡
      // 恒 160 ≠ 0 + **双层管语义**——分枝生殖管随花序层关（default 64 → Low 0 /
      // foliage 恒 0）〔vs hyl 单层茎管 vs coreopsis 花茎全可关标准型的谱位差分〕；
      // 茎场簇表跨档/跨卡恒等——canopy proxy harvest 消费面〔**茎生体双层簇表**：
      // 茎生叶柱 4 行 level 0 叶幕层 + 头状花冠 8 行 level 1 高出粉白花层——
      // BroadleafClusterStatsRecord 同构，**花冠主导端**（8 行 > 4 行——misc
      // 双层簇表后第三例）的 canopy 承载位〕
      trunkVertical: true,
      // Low 卡覆盖 = subset（hosta/zephyranthes/hylotelephium/miscanthus/coreopsis
      // 'subset' 同判——**判定记档**：cosmos Low = 主茎 full 站点 160〔band 地板判定
      // 制——隔站 2 ⇒ 96 + 壳 32 = 128 < 130 族带下界违约否决 + 4 主茎竖线骨架剪影
      // 连续双否决，zeph/oph/hyl full 保位同判第四例〕+ **分枝管不发射**〔hem 侧枝管
      // Low 不发射先例〕+ per 茎交叉双竖茎叶柱壳 4×2×2 = 8 卡〔per 茎 2 壳 ⊂ 12 茎
      // 生叶位的子集——柱壳体量剪影〕+ **粉白花面壳全量 8**〔真实头状花卡位姿全量
      // 零重派生——粉白花层远读身份轴，观花资产判例〕⇒ **非全集**（茎生叶 48 位未
      // 全覆盖——总面互异型 Low 双卡 192 ∥ 176）——herb 'subset' 第九例；aLeafRand
      // 对账走簇场散列重建分支（lowCardCoverage 锁位）
      lowCardCoverage: 'subset',

    },
    canopyMaterial: {
      // **herb family 第九例行（T015.9 Step 3c 物种表回填——3b 先锁色〔profile 锚表
      // 单源——色锚冻结表续例〕、本行收口风动/变奏/茎管色转录；沿「3b 先锁色、物种
      // 表行 3c 落地回填」先例第二十一例）**：**卡级快颤两档经 uv.y 阈值 7.0 卡种域
      // 路由**（spectabilis 域开关语法第二十消费者 + **草本两档第四例**〔hyl 单阈值
      // 两档 / misc 三路由后茎生体第二例——cosIsHead 域开关：**茎生叶梳齿卡大羽裂
      // 叶铰接摆档 0.012/6+5**〔6-11cm 大羽裂叶铰接摆 ≤12mm——briefing ≤10-15mm
      // 候选带中值；hyl 茎生叶 ≤6mm 的大叶上探端 + 丝裂轻质高响应；aBend 卡基 0 →
      // 尖权重契约实值〕∥ **花头高茎大花头档 0.013/7+5**〔Ø3.6-5.5mm 细茎 × 1m 级
      // 茎 × 4-5.5cm 头的花头摇曳 ≤13mm——misc 穗头 ≤6 / coreopsis ≤9 后 **1m 长茎
      // 弹性上探档**；茎顶/分枝端头随动语义：整丛缓摆 h² 顶权〔茎顶 0.90-0.96×h
      // 顶权高位〕+ 本档高频摇曳共构〕；**茎管域 aBend ≡ 0 恒静**〔细茎弹性摆动由
      // 整丛缓摆承载——misc/coreopsis 同判沿承〕），canopy 单式取 **default 卡位花头
      // 0.013/7+5 主导档**（cosmosMaterials 模块头「COS_WIND 十常数清单」⑦⑧ 明示
      // 转录源——**快颤取档裁定 = 花头档第二例**〔yedoensis/persica/mume 花木族花档
      // 后草本首例：①herb canopy 语义读丛簇花海——波斯菊消费主面 = 盛花粉白花层
      // 高出（epic「粉白秋花」选型承重 + NCS mass/meadow 花海直句），远景代理卡 =
      // 高出花冠带体量主体〔misc/coreopsis 取 fan 叶档的观花端差分〕②粉白花冠远读
      // 已由 crownBlossom 色行承载（色不进风动）③另档差 ≤1mm/≤1+ rad/s 基频在
      // canopy 观距亚像素不可辨——记档取舍〕——flutterTier 1 取 mix 第二参数）。
      // 缓摆/相位逐数直录 COS_WIND（hash 89.317/4.1 与 73.529/6.3 与先例相位流
      // 去相关；高度锚 **1.14286 = 1/0.875 本地单源直读**——profile slot-0
      // heightDomain [0.80, 0.15] 域中值直读〔大体量端第二位锚〕；**3a 探针实测：
      // slot-0 default 涌现 0.93——偏差 +6.3% 越出 2% 带记档上报**〔域 span 0.15
      // 中带 ⇒ 域中值与 slot-0 涌现的带内上沿张力——oph +23.1%/hyl −25.7%/misc
      // +4.9%/coreopsis −3.3% 域中值维持判例链后第五点；锚语义 = 8 槽全典型带
      // 代表锚非单槽锚；**不改代码不回调——3b 模块头既档「偏差 >2% 归校准轮」
      // 裁定权在主代理**，回调位 = COS_WIND position.y 行 + COS_CANOPY_SHADE 丛冠
      // 基行〕；摆幅 **0.044** / 频率 **1.4** 为绝对物理量不随锚联动——**大体量
      // 草本 0.875m 档**：相对摆幅 **5.0%**〔0.044/0.875——briefing ~5% 候选带：
      // zeph 4.9% / iris 5.1% / coreopsis 5.1% / hem 5.6% / hosta 5.8% / oph 6.2%
      // / misc 6.1% 谱中位带〕+ 频率 **1.4**〔0.875m 大体量端插值档——coreopsis
      // 1.6@0.55 与 misc 1.25@1.50 之间〕）。
      // 冠色 = **default 卡（盛花粉白花层）远距混相 COSMOS_PRESET_COLOR_ANCHORS.
      // crownBlossom 0xaa7e82**〔三处同源之一——经 profile 侧 ANCHORS.crownBlossom
      // import 消费，禁手写字面量；粉紫白 population 花层 × 灰绿丝裂茎叶混相端
      // (170,126,130)——三调加权花色〔rayPurple×0.30 + rayPink×0.50 + rayWhite×
      // 0.20〕× 0.65 + leaf×0.35 派生〔profile 单源算式〕：8 头 × Ø4-5.5cm on
      // 0.70-1.05m 多茎的花层高出细裸茎上方受光〔S4 远读「粉色浮层」直证——高出
      // 花层主导远读端 0.65 权重〕；**观花资产物种表值 = default 花相混色**
      // 〔yedoensis 花相兜底/nerium 混相分层同型第二十一例〕：头状花卡 @canopy
      // 观距瓣形/点阵亚像素 ⇒ 粉白花冠远读身份位经冠色行承载——**crownBlossom
      // 粉谱位 herb 第二例**〔hyl 冷粉 0xa3b6ab R−G −19 绿主导后的饱和玫红端
      // ——符号翻转差分〕+ 粉白 population 色轴第九位（iris 蓝紫 ∥ hem 橙红 ∥
      // oph 果钴蓝 ∥ hyl 冷粉 ∥ misc 银白穗 ∥ coreopsis 金黄后第九人口）；
      // undefined-preset〔散布恒 default 卡〕兜底位 = 盛花粉白花层混相——**无花
      // 纯叶态经 foliage 覆写行 crownFoliage 0x8fb985 表达**〔rosa/nerium/iris—
      // coreopsis 系 crownFoliage 同构链——观花资产无花态冠色 = 远距读向端非近景
      // 记账位；**一年生——foliage 行非全年有效**：Annual 霜杀 + 冬季空档
      // Constraints 记档——落叶宿根带外新谱位第九点，hem/hosta/hyl/misc/coreopsis
      // 同判第六例〕〕；皮语言组不设（草本无皮——器官账目判定第九例）⇒ trunkColor
      // = **茎管色 COSMOS_PRESET_COLOR_ANCHORS.stem 0x5f8f52**（中绿微深光滑细茎
      // 〔"Stems … green or red/burgundy, smooth" NCS → 绿主档，红端 population
      // 记档不承重〕——canopy 干柱列的草本位 = 4 主茎高出竖线剪影，species 皮参照
      // 工厂 = createCosmosScapeMaterial 构造色同源对账；**两卡恒消费位**〔例外行
      // 第二例：管组两卡恒在 ⇒ foliage 同件渲——vs coreopsis default 单卡消费位
      // 的反对位记档〕；无枝龄门控〔当季单轴无老化段——iris—coreopsis 同判第九例〕〕
      // ）；variation = 叶域转录（hue 中心阻尼式 ∥ luma 单边式直录的混合形态第十
      // 七例〔camellia…coreopsis 链沿承〕+ **中绿丝裂灰绿混相域钳绿轴禁黄绿外推**
      // 〔暖端 (1.01,1.00,0.98) R 抬升 ≤ +3%——基色 R−B = +14 微暖尾，族内最黄尾
      // 已归 hosta/iris 的域内限幅记档；misc/coreopsis 同值钳〕）/ trans vLeafRand
      // 单边式直录——随机源结构性简化记档同款（canopy 卡换 vLeafRand 逐卡〔二十一
      // 先例同位简化〕）；透射 **0.32 丝裂高透** × 中绿透光色 (0.62, 0.88, 0.30)
      // ——域分档 v 路由第八例（花卡域 **0.22 舌片薄平中透**〔白粉透光色 (1.00,
      // 0.93, 0.95)——薄平展舌片逆光白粉透 + 盘心/蕾态实心 0.10 双调制〕∥ 茎生
      // 羽裂叶域 0.32 丝裂高透〔透空蕾丝逆光发亮读向——misc 穗面 0.36 族内高位
      // 同量级带下段：透空 alpha + 逆光蕾丝发亮；briefing 0.30+ 候选带〕∥ 茎管
      // 0.12 低透归 scape 材质独立注入〔透射三域管域第四例——hyl 0.20 / misc
      // 0.12 / coreopsis 0.12 后同值续例〕——canopy 单式取茎生叶域值 = 面积/卡数
      // 主导位〔茎生叶卡 48 ⊂ 卡面 56 绝对多数——iris—coreopsis 沿承第九例〕，
      // 双分支中按叶透峰值 0.32 择支）。

      wind: { heightScale: 1.14286, swayPhaseK: 89.317, swayPhaseC: 4.1, swayAmplitude: 0.044, swayFrequency: 1.4, flutterPhaseK: 73.529, flutterPhaseC: 6.3, flutterAmplitude: 0.013, flutterFrequencyBase: 7, flutterFrequencySpan: 5 },
      crownColor: COSMOS_PRESET_COLOR_ANCHORS.crownBlossom,
      trunkColor: COSMOS_PRESET_COLOR_ANCHORS.stem,
      variation: { hueCold: [0.98, 1, 1.04], hueWarm: [1.01, 1, 0.98], hueK: 5.317, hueC: 0.37, lumaBase: 0.95, lumaSpan: 0.1, lumaK: 7.113, lumaC: 0.19, transBase: 0.55, transSpan: 0.45, transK: 9.713, transC: 0.63, transColor: [0.62, 0.88, 0.3], transPeak: 0.32 },

    },
    crownPresets: {
      // herb family 第九键（T015.9——**双卡 default+foliage 两行〔卡序反转惯例跨族
      // 第十七例·herb 第九例——秋花轴 6-8 夏主窗 + 秋延至霜 9-11 的盛花统计态
      // （epic「粉白秋花」选型语义承重段——秋延段为承重段 C7 记档）〕；无 autumn
      // 行（**一年生冬枯——落叶宿根带外新谱位第九点**：Annual 霜杀无宿根 + 冬季
      // 空档 Constraints 记档，hosta/hyl/misc/coreopsis 同判谱〕/ 无 winter 行〔冬
      // 枯空档归族门变体线〕/ 无 clipped（草本无修剪几何语义）/ 无变体行
      // （'Sensation'/'Purity'/'Seashells'/'Sonata'/'Versailles' 等 14 系品种域
      // 域外记档归族门变体线——syringa var. alba → iris f. alba → … → miscanthus
      // 判例链第十例——「波斯菊/格桑花」混称域防混入；'Purity' 白花纯系与
      // population 白端的重叠语义记档：品种白系域外、种内变幅白端在档〕；**色值
      // 经 COSMOS_PRESET_COLOR_ANCHORS import 消费——三处同源之三，禁手写字面量；
      // 单源在 profile〔色锚冻结表续例——粉白 population 资产 9 键组织：舌轮三调
      // population 色〔深紫红/玫红/白——misc 双色门两键的扩展三键〕+ 叶/茎/蕾三
      // 器官绿 + 盘心黄亮 + 冠双行的增层位〕**）：default = ANCHORS.crownBlossom
      // **0xaa7e82 盛花粉白花层 × 灰绿丝裂茎叶远距混相**（(170,126,130)——三调
      // 加权花色〔rayPurple 0x8e3568 ×0.30 + rayPink 0xdc5f8a ×0.50 + rayWhite
      // 0xf3ecef ×0.20 = (201,111,148)〕× 0.65 + leaf 0x709a62 ×0.35 派生：8 头
      // × Ø4-5.5cm on 0.70-1.05m 多茎的花层高出细裸茎上方受光〔S4 远读「粉色
      // 浮层」直证——高出花层主导远读端 0.65 权重，非严格面积比〕；盛花窗株级
      // 统计态——蕾-开 + 三调 posHash 人口〔0.25 绿苞球 / 0.75 开态三调混生谱〕
      // 的远读归并；**观花资产远读身份位**：头状花卡 @canopy 观距瓣形/点阵亚像素
      // ⇒ 粉白花冠混相经本行承载〔default 命中 = 物种表 crownColor 同值——
      // yedoensis 花相兜底/nerium 混相分层同型第二十一例〕；**crownBlossom 粉谱位
      // herb 第二例**〔hyl 冷粉 0xa3b6ab R−G −19 绿主导后的饱和玫红端——R−G +44
      // ∧ R−B +40 粉主导符号翻转差分〕+ 粉白 population 色轴第九位；**冠变管半变
      // 例外行第二例**：两卡茎生叶相同渲〔presetSplitsGeometry 关花序层——花卡随
      // 关；**主茎骨架管 160 恒不随卡 + 分枝生殖管 64 随花序层关**（双层管语义
      // ——vs coreopsis「冠变管也变标准型」vs hyl「冠变管不变单层」的中间型〕：
      // 总面互异型 default 336 ∥ foliage 256；管面 default 224 ∥ foliage 160〕）/
      // foliage = ANCHORS.crownFoliage **0x8fb985 纯茎叶丝裂灰绿营养丛**（无花
      // 纯叶态——一年生营养株相读向〔**一年生——foliage 行非全年有效**：Annual
      // 霜杀 + 冬季空档 Constraints 记档——落叶宿根带外新谱位第九点，vs 鸢尾/
      // 麦冬常绿、葱兰半常绿——hem/hosta/hyl/misc/coreopsis 同判第六例〕；
      // (143,185,133)——叶第十绿丝裂灰绿混相端 leaf 0x709a62 的远距提亮派生端；
      // **族内中亮中低饱和丝裂灰绿端**：R−B = +10 微暖尾 + G−R = 42 + luma ≈166
      // 中高亮；**同绿对教训锁逐位核验**：≠ iris 0x8baf54 / ≠ hemerocallis
      // 0x65ba57 / ≠ ophiopogon 0x428046 / ≠ hosta 0xadd158 / ≠ zephyranthes
      // 0x63c47c / ≠ hylotelephium 0x8eb79e（R−B=−16 蓝绿冷端——本锚 +10 暖侧
      // 符号差分）/ ≠ miscanthus 0x9fbe8c（19/31/175——本锚 10/42/166 三轴微差
      // 互异）/ ≠ coreopsis 0x74bb4e（38/71——双轴差分）逐位〔既有冠色绿全列
      // 核验〕；叶色两卡同源〔材质茎生叶域 GLSL 逐字同源〕，远近所见即所得）。

      default: {
        crownColor: COSMOS_PRESET_COLOR_ANCHORS.crownBlossom,
      },
      foliage: {
        crownColor: COSMOS_PRESET_COLOR_ANCHORS.crownFoliage,
      },

    },
    stage: createCosmosHandle,
    materials: { leaf: createCosmosCanopyMaterial, bark: createCosmosScapeMaterial },
    flutterTier: 1,
    variationForm: 'sdf-node',
  },
  // ── T030.1 毛竹（bamboo family 首例值——竹族首成员 + 竹形态轴首证；cosmos 后表尾）──
  moso: {
    assetId: 'asset_bamboo_moso',
    family: 'bamboo',
    presets: ['default', 'powder'],
    canopy: {
      profiles: MOSO_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；毛竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildMosoCanopyGeometry 秆线管 + 整丛叶幕壳 180 恒值〕）
        throw new Error('asset_bamboo_moso canopy = 独立工厂通道（independentCanopy——buildMosoCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——锁位
      // 声明沿 herb 'subset' 先例；独立通道下为登记面数据非 proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道首例（T030.1 Step 3c 接线——asset 模块头「Runtime 通道接线
    // 归 3c/合并轮」的落位）**：canopy 表示源 = buildMosoCanopyGeometry 独立工厂
    // （秆线管 4×4×2×5 = 160 + 整丛叶幕壳双卡 2×2×5 = 20 → **180 恒值** ⊂ ≤600
    // 竹族行〔裁定 6 丛内合并预算关键位〕；同一 rng 消费流 3635/丛——与三构建档
    // 恒等 + 档间轮廓体量连续）+ createMosoMaterials(profile, 'canopy', preset)
    // （level 宽型收 'canopy' → low 最近配方——材质工厂 F5 冻结签名；**双卡色层
    // 路由**：culm 随卡分叉〔default 微白 ∥ powder 强档〕/ canopy 叶面跨卡恒等 /
    // canopyDepth 不随卡分叉 ⇒ CanopySourceCache 跨卡共享 geometry/深度单份
    // 〔D44 #3 同构——几何函数零 preset 参 F5 的结构性保证〕）。morphSeed→profile
    // 路由与 asset build 内 profileForSeed 同口径（O(8) 纯查表，非槽种子回落
    // slot-0）；未知卡宽防御回退 default（Renderer 侧 declaredPresetOf 归一在上游）
    independentCanopy: (morphSeed, preset) => {
      let profile: BambooShapeProfile = MOSO_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < MOSO_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_moso', slot)) {
          profile = MOSO_SHAPE_PROFILES[Math.min(slot, MOSO_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: MosoCardPresetId = preset === 'powder' ? 'powder' : 'default';
      const { geometry } = buildMosoCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createMosoMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 首例行（T030.1 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 MOSO_PRESET_COLOR_ANCHORS 七键〕+ 本行登记面转录；沿「3b 先锁色、
      // 物种表行 3c 落地回填」先例第二十例〕**。**毛竹 canopy 表示 = 独立工厂通道**
      // （上行 independentCanopy——本表数据 = 物种登记面非 proxy 编译源〔
      // BROADLEAF_CANOPY_MATERIAL_SPECIES 派生跳过独立通道行〕）：风动 = **两尺度
      // 二分（裁定 9）**——秆级低频大挠度悬臂（幅 0.085m 顶 × 1.95 rad/s〔0.31Hz〕
      // × aBend 烘焙模态 × mosGate 梢段响应集中门控 + 沿秆相位滞后 0.14 rad/m 悬臂
      // 弹性波 + 秆间空间波）∥ 叶簇高频细颤（≤5mm × 19+6 rad/s per-card hash 变奏
      // ——MOSO_WIND 常数逐数转录；**h² 缓摆公式不适用竹秆**〔悬臂模态/门控归
      // moso 材质 GLSL——结构差异记档，sway 槽记悬臂幅/频对〕）；**树高锚 12.5m
      // 同源**（heightScale 0.08 = 1/MOSO_TREE_HEIGHT——MOSO_SLOT0 heightDomain
      // [11, 3] 域中值直读；3c 实测 slot-0 包络 13.6701 / 主秆弧高 13.8023 偏差
      // +9.4% / +10.4% 越出 2% 带——锚同步轮记档上报，
      // 裁定权在主代理〔miscanthus +4.9% 谱系续点；锚语义 = 8 槽全典型带代表锚〕）。
      // 冠色 = **default 卡混龄远读冠色 ANCHORS.crown 0x5f7f56**（青绿秆基调 ×
      // 深浅叶两面 × 龄相绿→绿黄混置的远距混相〔Spec §7 Inferred 判读〕——meta
      // swatch ↔ CROWN_PRESETS default 行 ↔ 本表三处同源）；干柱色 = 秆材质构造色
      // ANCHORS.culmYoung 0x55854d（createMosoCulmMaterial 底参同源——per-culm
      // 龄相 lerp 幼端记账位）。variation = 叶卡变奏转录（MOSO_LEAF_VAR/
      // TRANSLUCENCY 逐数：**sdf-node 形态**——hue/luma 源 = SDF 最近叶归属 hash
      // 〔mosLh〕+ vMosoJit 非 vLeafRand 直调，K/C 位记 sin 相位常数〔6.28318/
      // 4.71 环相 ↔ 4.19/3.7 luma 相；transVar 7.7/2.3——形式差异记档非编译源〕；
      // 透射 0.30 草质带（值域链 nandina 0.24 < … < **moso 0.30** = iris = hem
      // 0.30 < hosta 0.32——薄披针纸质叶背光透亮）× 黄绿透光色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 0.08, swayPhaseK: 103.717, swayPhaseC: 5.1, swayAmplitude: 0.085, swayFrequency: 1.95, flutterPhaseK: 93.713, flutterPhaseC: 3.7, flutterAmplitude: 0.005, flutterFrequencyBase: 19, flutterFrequencySpan: 6 },
      crownColor: MOSO_PRESET_COLOR_ANCHORS.crown,
      trunkColor: MOSO_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.3 },
    },
    crownPresets: {
      // bamboo family 首键（T030.1 Step 3c——**双卡 default+powder 两行**〔观秆
      // 色卡双行需求——iris 双行同构〕；**色值经 MOSO_PRESET_COLOR_ANCHORS import
      // 消费——三处同源**（meta swatch ↔ 本表 ↔ profile 冻结表七键），禁手写字面量〕；
      // 无 autumn/winter（常绿竹四季常青 Spec §5——键控无先例不触发）。**独立
      // canopy 通道记档**：两行 = 远读冠色登记面（BROADLEAF_CANOPY_CROWN_PRESETS
      // 表行 + coverage 判读锚）；远景实渲色 = moso 材质独立通道（
      // createMosoMaterials 'canopy' → low 最近配方——culm 色层随卡路由），非
      // broadleafCanopyMaterials 编译源。default = ANCHORS.crown **0x5f7f56 混龄
      // 远读冠色**（(95,127,86) RGB 近衡绿灰远读——青绿秆基调 × 深浅叶两面 ×
      // 龄相绿→绿黄混置）/ powder = ANCHORS.crownPowder **0x9db398 新竹白粉远读
      // 端**（(157,179,152) culmPowder 主导的亮灰绿——观秆变体卡远距读向端）。
      default: {
        crownColor: MOSO_PRESET_COLOR_ANCHORS.crown,
      },
      powder: {
        crownColor: MOSO_PRESET_COLOR_ANCHORS.crownPowder,
      },
    },
    stage: createMosoHandle,
    materials: { leaf: createMosoLeafCardMaterial, bark: createMosoCulmMaterial },
    variationForm: 'sdf-node',
  },
  // ── T030.2 紫竹（bamboo family 第二例——竹族第二成员·观秆色卡谱系首位承证；
  //    moso 后表尾第二行，independentCanopy 通道第二例）──
  nigra: {
    assetId: 'asset_bamboo_nigra',
    family: 'bamboo',
    presets: ['default', 'mature'],
    canopy: {
      profiles: NIGRA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；紫竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildNigraCanopyGeometry 秆线管 + 整丛叶幕壳 396 恒值〕——moso 首例同构）
        throw new Error('asset_bamboo_nigra canopy = 独立工厂通道（independentCanopy——buildNigraCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——moso
      // 首例同值；独立通道下为登记面数据非 proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道第二例（T030.2 Step 3c 接线——任务书位 5 裁定沿 moso
    // 先例复用）**：canopy 表示源 = buildNigraCanopyGeometry 独立工厂（秆线管
    // radial 4 × 4 段 × 2 = 32/秆 + 整丛叶幕壳交叉双竖壳卡 2 × 2 = 4/秆 × 11 秆
    // → **396 恒值** = 352 + 44 ⊆ ≤600 竹族行〔密集小丛 11 秆定档规避位 4 预警
    // 15–20 秆外推 480–640 撞带——Step 3a 探针实测 + 3c 探针复核与基线 nigra 行
    // 逐位〕；同一 rng 消费流 4829/丛——与三构建档恒等 + 档间轮廓体量连续）+
    // createNigraMaterials(profile, 'canopy', preset)（level 宽型收 'canopy' →
    // low 最近配方——材质工厂 F5 冻结签名；**双卡色层路由**：culm 随卡分叉
    // 〔default 常态混龄直读 ∥ mature ageT 重映射紫黑主导——零几何差分〕/
    // canopy 叶面跨卡恒等 / canopyDepth 不随卡分叉 ⇒ CanopySourceCache 跨卡
    // 共享 geometry/深度单份〔D44 #3 同构——几何函数零 preset 参 F5 的结构性
    // 保证〕）。morphSeed→profile 路由与 asset build 内 profileForSeed 同口径
    // （O(8) 纯查表，非槽种子回落 slot-0）；未知卡宽防御回退 default（Renderer
    // 侧 declaredPresetOf 归一在上游）——CanopySourceCache 分流消费零每物种
    // Runtime 算法（registry 单源数据驱动）
    independentCanopy: (morphSeed, preset) => {
      let profile: BambooShapeProfile = NIGRA_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < NIGRA_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_nigra', slot)) {
          profile = NIGRA_SHAPE_PROFILES[Math.min(slot, NIGRA_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: NigraCardPresetId = preset === 'mature' ? 'mature' : 'default';
      const { geometry } = buildNigraCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createNigraMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 第二例行（T030.2 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 NIGRA_PRESET_COLOR_ANCHORS 八键〕+ 本行登记面转录；沿「3b 先锁
      // 色、物种表行 3c 落地回填」先例第二十一例〕**。**紫竹 canopy 表示 = 独立
      // 工厂通道**（上行 independentCanopy——本表数据 = 物种登记面非 proxy 编译
      // 源〔BROADLEAF_CANOPY_MATERIAL_SPECIES 派生跳过独立通道行〕）：风动 =
      // **两尺度二分（位 7——沿承 moso 裁定 9 + 密丛相位谱适配）**——秆级低频
      // 大挠度悬臂（幅 0.085m 顶 × 1.95 rad/s〔0.31Hz〕语义值不外推〔幅度域无
      // 专项来源——秆细偏柔读向由几何 tipDroop 静态弯垂带上移承载〕× aBend 烘焙
      // 模态 × 梢段响应集中门控 + **沿秆相位滞后 0.29167 rad/m**〔= 0.14 × 12.5/
      // 6.0 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波〕+ **密丛空间波波长
      // ~4.2m**〔x 1.24 / z 0.82——密集小丛秆距 0.35–0.45m / 丛径 1.6m 适配，
      // vs moso 7.5m 对秆距 1.5–2m：波长收保丛内秆间相位互异可读〕）∥ 叶簇
      // 高频细颤（≤5mm × 19+6 rad/s per-card hash 变奏——NIGRA_WIND 常数逐数
      // 转录；**h² 缓摆公式不适用竹秆**〔悬臂模态/门控归 nigra 材质 GLSL——
      // moso 结构差异记档同承，sway 槽记悬臂幅/频对〕）；**树高锚 6.0m 同源**
      // （heightScale 0.16667 = 1/NIGRA_TREE_HEIGHT——NIGRA_SLOT0 heightDomain
      // [5.0, 2.0] 域中值直读；**3c 实测 slot-0 包络 6.7762 / 主秆弧高 6.8882
      // 偏差 +12.9% / +14.8% 越出 2% 带——锚同步轮记档上报**〔moso +9.4%/+10.4%
      // 谱系续点第二例；锚语义 = 8 槽全典型带代表锚非单槽锚；裁定权在主代理，
      // 回调位 = NIGRA_WIND_H_SCALE 派生行 + NIGRA_BRANCH_MID 冠带门行，记档归
      // Step 4 判读输入〕）。冠色 = **default 卡混龄远读冠色 ANCHORS.crown
      // 0x53754c**（翠绿叶幕主导 × 绿/转色/紫黑三色秆线混置调暗〔Spec §7 远景
      // 「秆色深暗线列节奏 + 翠绿叶幕二段对比」Inferred〕——meta swatch ↔
      // CROWN_PRESETS default 行 ↔ 本表三处同源）；干柱色 = 秆材质构造色
      // ANCHORS.culmYoung 0x6b774c（createNigraCulmMaterial 底参同源——S1–S4
      // 龄相谱分段插值幼端记账位）。variation = 叶卡变奏转录（NIGRA_LEAF_VAR/
      // TRANSLUCENCY 逐数：**sdf-node 形态**——hue/luma 源 = SDF 最近叶归属
      // hash〔nigLh〕+ vNigraJit 非 vLeafRand 直调，K/C 位记 sin 相位常数
      // 〔6.28318/4.71 环相 ↔ 4.19/3.7 luma 相；transVar 7.7/2.3——与 moso
      // 逐位同值谱位，形式差异记档非编译源〕；透射 0.30 草质带同值档〔值域链
      // nandina 0.24 < … < moso = iris = hem = **nigra 0.30** < hosta 0.32——
      // 薄披针纸质叶背光透亮「质薄」Verified〕× 黄绿透光色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 0.16667, swayPhaseK: 107.317, swayPhaseC: 6.3, swayAmplitude: 0.085, swayFrequency: 1.95, flutterPhaseK: 89.717, flutterPhaseC: 5.3, flutterAmplitude: 0.005, flutterFrequencyBase: 19, flutterFrequencySpan: 6 },
      crownColor: NIGRA_PRESET_COLOR_ANCHORS.crown,
      trunkColor: NIGRA_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.3 },
    },
    crownPresets: {
      // bamboo family 第二键（T030.2 Step 3c——**双卡 default+mature 两行**〔观秆
      // 色卡双行需求——moso crown/crownPowder 双行同构〕；**色值经
      // NIGRA_PRESET_COLOR_ANCHORS import 消费——三处同源**（meta swatch ↔
      // 本表 ↔ profile 冻结表八键），禁手写字面量〕；无 autumn/winter（常绿竹
      // 四季常青 Spec §5——键控无先例不触发）。**独立 canopy 通道记档**：两行
      // = 远读冠色登记面（BROADLEAF_CANOPY_CROWN_PRESETS 表行 + coverage 判读
      // 锚）；远景实渲色 = nigra 材质独立通道（createNigraMaterials 'canopy' →
      // low 最近配方——culm 色层随卡路由），非 broadleafCanopyMaterials 编译
      // 源。default = ANCHORS.crown **0x53754c 混龄远读冠色**（(83,117,76)
      // 翠绿叶幕主导 + 绿/转色/紫黑三色秆线混置调暗）/ mature = ANCHORS.
      // crownMature **0x465048 成熟紫黑远读端**（(70,80,72) 紫黑秆主导深调 +
      // 叶绿顶盖混合的深灰紫绿——观秆变体卡远距读向端；**卡方向差异记档**：
      // moso powder 幼相特化 ∥ nigra mature 成熟相特化——物种观秆价值位差异）。
      default: {
        crownColor: NIGRA_PRESET_COLOR_ANCHORS.crown,
      },
      mature: {
        crownColor: NIGRA_PRESET_COLOR_ANCHORS.crownMature,
      },
    },
    stage: createNigraHandle,
    materials: { leaf: createNigraLeafCardMaterial, bark: createNigraCulmMaterial },
    variationForm: 'sdf-node',
  },
  // ── T030.3 孝顺竹（bamboo family 第三例——竹族第三成员·丛生式首证 + 竹篱
  //    消费场景承证位；nigra 后表尾第三行，independentCanopy 通道第三例 +
  //    丛剪影合并首例）──
  multiplex: {
    assetId: 'asset_bamboo_multiplex',
    family: 'bamboo',
    presets: ['default', 'alphonse'],
    canopy: {
      profiles: MULTIPLEX_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；孝顺竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildMultiplexCanopyGeometry 丛剪影合并 328 恒值〕——moso/nigra 同构第三例）
        throw new Error('asset_bamboo_multiplex canopy = 独立工厂通道（independentCanopy——buildMultiplexCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——moso/
      // nigra 同值第三例；独立通道下为登记面数据非 proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道第三例（T030.3 Step 3c 接线——任务书位 4 裁定沿 moso/
    // nigra 先例复用 + precedents/bamboo.md「后续丛生竹/地被竹复用本通道」明文
    // 的丛生竹首兑现）**：canopy 表示源 = buildMultiplexCanopyGeometry 独立工厂
    // （**丛剪影合并首例**——位 3 裁定②主位：外缘 8 代表管〔11 秆按距丛心降序
    // 稳定取前 8 + 最高秆强制在位——剪影外沿；radial 4 × 4 段 = 32 tri/管〕× 8
    // = 256 + 伞形整丛叶幕壳〔2 带 × 9 方位 × 交叉双竖壳卡 = 36 卡 × 2 tri〕= 72
    // → **328 恒值** ⊆ ≤600 竹族行〔成年丛 40–100 秆逐秆外推秆线管 40×32 =
    // 1280 ≫600 由丛剪影合并构型规避——vs nigra 逐秆 36/秆 ×11 = 396 的合并
    // 构型位 3 预警正主位；Step 3a 探针实测 + 3c 探针复核与基线 multiplex 行
    // 逐位；同一 rng 消费流 4433/丛——与三构建档恒等 + 档间轮廓体量连续〕）+
    // createMultiplexMaterials(profile, 'canopy', preset)（level 宽型收 'canopy'
    // → low 最近配方——材质工厂 F5 冻结签名；**双卡色层路由**：culm 随卡分叉
    // 〔default 原变种绿秆弱龄相直读 ∥ alphonse 品种条纹轴向图案——零几何差分〕
    // / canopy 叶面跨卡恒等 / canopyDepth 不随卡分叉 ⇒ CanopySourceCache 跨卡
    // 共享 geometry/深度单份〔D44 #3 同构——几何函数零 preset 参 F5 的结构性
    // 保证〕）。morphSeed→profile 路由与 asset build 内 profileForSeed 同口径
    // （O(8) 纯查表，非槽种子回落 slot-0）；未知卡宽防御回退 default（Renderer
    // 侧 declaredPresetOf 归一在上游）——CanopySourceCache 分流消费零每物种
    // Runtime 算法（registry 单源数据驱动——moso/nigra 第三例同构）
    independentCanopy: (morphSeed, preset) => {
      let profile: BambooShapeProfile = MULTIPLEX_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < MULTIPLEX_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_multiplex', slot)) {
          profile = MULTIPLEX_SHAPE_PROFILES[Math.min(slot, MULTIPLEX_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: MultiplexCardPresetId = preset === 'alphonse' ? 'alphonse' : 'default';
      const { geometry } = buildMultiplexCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createMultiplexMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 第三例行（T030.3 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 MULTIPLEX_PRESET_COLOR_ANCHORS 十键〕+ 本行登记面转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第二十二例〕**。**孝顺竹 canopy 表示 =
      // 独立工厂通道**（上行 independentCanopy——本表数据 = 物种登记面非 proxy
      // 编译源〔BROADLEAF_CANOPY_MATERIAL_SPECIES 派生跳过独立通道行〕）：风动
      // = **两尺度二分（位 6——沿承 moso 裁定 9 + 满秆门控适配）**——秆级低频
      // 大挠度悬臂（幅 0.085m 顶 × 1.95 rad/s〔0.31Hz〕语义值不外推〔幅度无源
      // 沿 moso Unknown 处置——秆径族内最细偏柔读向由几何 tipDroop 静态弯垂带
      // 承载〕× aBend 烘焙模态 × **梢段门控 smoothstep(0.0, 0.72) multiplex
      // 适配**〔满秆枝叶风载沿全秆分布 → 下段保留响应 vs nigra (0.05, 0.85)〕
      // + **沿秆相位滞后 0.31818 rad/m**〔= 0.14 × 12.5/5.5 归一秆高——全秆
      // 滞后恒量 1.75 rad 悬臂弹性波〕+ **密丛空间波波长 ~3.3m**〔x 1.60 /
      // z 1.06——抱团密丛 clumpRadius 0.45 秆距 ~0.27m 适配，丛径 0.9m 内秆间
      // 互异可读〕）∥ 叶簇高频细颤（≤5mm × 19+6 rad/s per-card hash 变奏
      // ——MULTIPLEX_WIND 常数逐数转录；**h² 缓摆公式不适用竹秆**〔悬臂模态/
      // 门控归 multiplex 材质 GLSL——moso 结构差异记档同承第三例，sway 槽记
      // 悬臂幅/频对〕）；**树高锚 5.5m 同源**（heightScale 0.18182 = 1/
      // MULTIPLEX_TREE_HEIGHT——MULTIPLEX_SLOT0 heightDomain [4.5, 2.0] 域中值
      // 直读；**3c 实测 slot-0 包络 6.3528 偏差 +15.5% 越出 2% 带——锚同步轮
      // 记档上报**〔moso +9.4%/+10.4% / nigra +12.9%/+14.8% 谱系续点第三例
      // ——弯垂弧长-垂直高差读向的族内系统性偏差；锚语义 = 8 槽全典型带代表
      // 锚非单槽锚；裁定权在主代理，回调位 = MULTIPLEX_WIND_H_SCALE 派生行 +
      // MULTIPLEX_BRANCH_MID 冠带门行，记档归 Step 4 判读输入〕）。冠色 =
      // **default 卡混龄远读冠色 ANCHORS.crown 0x4d7a4d**（密叶幕绿主导 × 绿
      // 秆线 + 深浅龄相微差调暗〔Spec §7 远景「密丛竖线列节奏 + 伞形叶幕团块
      // 连续带状绿量」Verified〕——meta swatch ↔ CROWN_PRESETS default 行 ↔
      // 本表三处同源）；干柱色 = 秆材质构造色 ANCHORS.culmYoung 0x4f7a58
      // （createMultiplexCulmMaterial 底参同源——弱龄相谱 lerp 幼端记账位
      // 〔观秆识别轴族内最弱端，身份承重在丛构式轴〕）。variation = 叶卡变奏
      // 转录（MULTIPLEX_LEAF_VAR/TRANSLUCENCY 逐数：**sdf-node 形态**——hue/
      // luma 源 = SDF 最近叶归属 hash〔mulLh〕+ vMultiplexJit 非 vLeafRand
      // 直调，K/C 位记 sin 相位常数〔6.28318/4.71 环相 ↔ 4.19/3.7 luma 相；
      // transVar 7.7/2.3——与 moso/nigra 逐位同值谱位，形式差异记档非编译源〕
      // ；透射 **0.28 柔毛遮光档**〔「下表面粉绿密被短柔毛」Verified——柔毛
      // 遮光读向较竹族 0.30 草质带微下浮一档；值域链 nandina 0.24 < zeph 0.26
      // < oph = multiplex 0.28 < moso = iris = hem = nigra 0.30〕× 黄绿透光
      // 色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 0.18182, swayPhaseK: 109.317, swayPhaseC: 7.1, swayAmplitude: 0.085, swayFrequency: 1.95, flutterPhaseK: 91.417, flutterPhaseC: 4.9, flutterAmplitude: 0.005, flutterFrequencyBase: 19, flutterFrequencySpan: 6 },
      crownColor: MULTIPLEX_PRESET_COLOR_ANCHORS.crown,
      trunkColor: MULTIPLEX_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.28 },
    },
    crownPresets: {
      // bamboo family 第三键（T030.3 Step 3c——**双卡 default+alphonse 两行**
      // 〔观秆品种卡双行需求——moso crown/crownPowder / nigra crown/crownMature
      // 双行同构〕；**色值经 MULTIPLEX_PRESET_COLOR_ANCHORS import 消费——三处
      // 同源**（meta swatch ↔ 本表 ↔ profile 冻结表十键），禁手写字面量〕；无
      // autumn/winter（常绿竹四季常青 Spec §5——键控无先例不触发，三成员同判
      // 第三例）。**独立 canopy 通道记档**：两行 = 远读冠色登记面
      // （BROADLEAF_CANOPY_CROWN_PRESETS 表行 + coverage 判读锚）；远景实渲色
      // = multiplex 材质独立通道（createMultiplexMaterials 'canopy' → low
      // 最近配方——culm 色层随卡路由），非 broadleafCanopyMaterials 编译源。
      // default = ANCHORS.crown **0x4d7a4d 混龄远读冠色**（(77,122,77) 密叶幕
      // 绿主导 + 绿秆线 + 深浅龄相微差调暗）/ alphonse = ANCHORS.crownAlphonse
      // **0x8a9a5e 花秆黄绿远读端**（(138,154,94) 黄底秆线 + 绿叶幕混合的黄绿
      // 远读调——观秆品种卡远距读向端；**卡方向差异记档**：moso powder 幼相
      // 特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相〔跨基因型
      // ——条纹全龄稳定非龄相〕三卡谱位）。
      default: {
        crownColor: MULTIPLEX_PRESET_COLOR_ANCHORS.crown,
      },
      alphonse: {
        crownColor: MULTIPLEX_PRESET_COLOR_ANCHORS.crownAlphonse,
      },
    },
    stage: createMultiplexHandle,
    materials: { leaf: createMultiplexLeafCardMaterial, bark: createMultiplexCulmMaterial },
    variationForm: 'sdf-node',
  },
  // ── T030.4 早园竹（bamboo family 第四例——竹族第四成员·散生式第三例中位谱位
  //    承证 + 竹径/园区背景消费语境承证位；multiplex 后表尾第四行，
  //    independentCanopy 通道第四例——逐秆秆线管主位 nigra 同构）──
  propinqua: {
    assetId: 'asset_bamboo_propinqua',
    family: 'bamboo',
    presets: ['default', 'powder'],
    canopy: {
      profiles: PROPINQUA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；早园竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildPropinquaCanopyGeometry 逐秆秆线管 + 整丛叶幕壳 396 恒值〕
        // ——moso/nigra/multiplex 同构第四例）
        throw new Error('asset_bamboo_propinqua canopy = 独立工厂通道（independentCanopy——buildPropinquaCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——moso/
      // nigra/multiplex 同值第四例；独立通道下为登记面数据非 proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道第四例（T030.4 Step 3c 接线——任务书位 4 裁定沿 moso/nigra
    // 复用：**逐秆秆线管主位（nigra 同构——散生式）**：工程秆数 ≈11 散布读向逐秆
    // 可辨〔秆距 ≈0.59m 级散布非抱团——中密散生丛〕→ canopy 表示源 =
    // buildPropinquaCanopyGeometry 独立工厂（秆线管 5 站 4 段 × radial 4 = 32/秆 +
    // 整丛叶幕壳交叉双竖壳卡 2×2 = 4/秆 × 11 秆 → **396 恒值** = 352 + 44 ⊆ ≤600
    // 竹族行〔nigra 恒 396 同构命中——Step 1 位 3 初账逐位；DB11 成林 16–36 秆外推
    // 512–1152 撞带由丛秆数工程定档 11 规避；Step 3a 探针实测 + 3c 探针复核与基线
    // propinqua 行逐位；丛剪影合并（multiplex 构型）为出带适配预案位非主位——位 4〕
    // + 同一 rng 消费流 4565/丛——与三构建档恒等 + 档间轮廓体量连续）+
    // createPropinquaMaterials(profile, 'canopy', preset)（level 宽型收 'canopy' →
    // low 最近配方——材质工厂 F5 冻结签名；**双卡色层路由**：culm 随卡分叉
    // 〔default 常态混龄三调直读 ∥ powder ageT 重映射幼龄主导——零几何差分〕/
    // canopy 叶面跨卡恒等 / canopyDepth 不随卡分叉 ⇒ CanopySourceCache 跨卡
    // 共享 geometry/深度单份〔D44 #3 同构——几何函数零 preset 参 F5 的结构性
    // 保证〕）。morphSeed→profile 路由与 asset build 内 profileForSeed 同口径
    // （O(8) 纯查表，非槽种子回落 slot-0）；未知卡宽防御回退 default（Renderer
    // 侧 declaredPresetOf 归一在上游）——CanopySourceCache 分流消费零每物种
    // Runtime 算法（registry 单源数据驱动——moso/nigra/multiplex 第四例同构）
    independentCanopy: (morphSeed, preset) => {
      let profile: BambooShapeProfile = PROPINQUA_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < PROPINQUA_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_propinqua', slot)) {
          profile = PROPINQUA_SHAPE_PROFILES[Math.min(slot, PROPINQUA_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: PropinquaCardPresetId = preset === 'powder' ? 'powder' : 'default';
      const { geometry } = buildPropinquaCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createPropinquaMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 第四例行（T030.4 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 PROPINQUA_PRESET_COLOR_ANCHORS 八键〕+ 本行登记面转录；沿「3b 先
      // 锁色、物种表行 3c 落地回填」先例第二十三例〕**。**早园竹 canopy 表示 =
      // 独立工厂通道**（上行 independentCanopy——本表数据 = 物种登记面非 proxy 编译
      // 源〔BROADLEAF_CANOPY_MATERIAL_SPECIES 派生跳过独立通道行〕）：风动 =
      // **两尺度二分（位 6——沿承 moso 裁定 9 + 中密散生丛适配）**——秆级低频
      // 大挠度悬臂（幅 0.085m 顶 × 1.95 rad/s〔0.31Hz〕语义值不外推〔幅度无源沿
      // moso Unknown 处置——秆径 2–4cm 偏柔读向由几何 tipDroop 静态弯垂带
      // 0.44–0.62 承载〕× aBend 烘焙模态 × 梢段响应集中门控 smoothstep(0.05, 0.85)
      // 〔散生同型 nigra——上段权重集中，vs multiplex 满秆门控 0.72〕+ **沿秆相位
      // 滞后 0.25 rad/m**〔= 0.14 × 12.5/7.0 归一秆高——全秆滞后恒量 1.75 rad
      // 悬臂弹性波〕+ **中密空间波波长 ~5.0m**〔x 1.05 / z 0.69——中密散生丛
      // 秆距 ≈0.59m / 丛径 2.2m 适配，族前例 7.5m ↔ 4.2m 波长带之间插值——丛内
      // 秆间相位互异可读〕）∥ 叶簇高频细颤（≤5mm × 19+6 rad/s per-card hash 变奏
      // ——PROPINQUA_WIND 常数逐数转录；**h² 缓摆公式不适用竹秆**〔悬臂模态/
      // 门控归 propinqua 材质 GLSL——moso 结构差异记档同承第四例，sway 槽记
      // 悬臂幅/频对〕）；**树高锚 7.0m 同源**（heightScale 0.14286 = 1/
      // PROPINQUA_TREE_HEIGHT——PROPINQUA_SLOT0 heightDomain [6.0, 2.0] 域中值
      // 直读；**3c 实测 slot-0 包络 7.9258 / 主秆弧高 7.9959 偏差 +13.2% / +14.2%
      // 越出 2% 带——锚同步轮记档上报**〔moso +9.4%/+10.4% / nigra +12.9%/+14.8%
      // / multiplex +15.5% 谱系续点第四例——弯垂弧长-垂直高差读向的族内系统性
      // 偏差；锚语义 = 8 槽全典型带代表锚非单槽锚；裁定权在主代理，回调位 =
      // PROPINQUA_WIND_H_SCALE 派生行 + PROPINQUA_BRANCH_MID 冠带门行，记档归
      // Step 4 判读输入〕）。冠色 = **default 卡混龄远读冠色 ANCHORS.crown
      // 0x557d4e**（翠绿叶幕主导 × 绿秆线 + 幼秆白粉调亮 + 老秆黄绿调混置〔Spec
      // §7 远景「散布竖线列高密屏相 + 弱龄相混调」Inferred〕——meta swatch ↔
      // CROWN_PRESETS default 行 ↔ 本表三处同源）；干柱色 = 秆材质构造色
      // ANCHORS.culmYoung 0x5f8c55（createPropinquaCulmMaterial 底参同源——弱
      // 龄相谱两端 lerp 幼端记账位）。variation = 叶卡变奏转录（PROPINQUA_LEAF_
      // VAR/TRANSLUCENCY 逐数：**sdf-node 形态**——hue/luma 源 = SDF 最近叶归属
      // hash〔ppqLh〕+ vPropinquaJit 非 vLeafRand 直调，K/C 位记 sin 相位常数
      // 〔6.28318/4.71 环相 ↔ 4.19/3.7 luma 相；transVar 7.7/2.3——与 moso/
      // nigra/multiplex 逐位同值谱位，形式差异记档非编译源〕；透射 **0.30 草质
      // 带同值档**〔竹族叶位同值链 moso = nigra = propinqua 0.30——披针叶背光
      // 透亮；vs multiplex 0.28 柔毛遮光档〕× 黄绿透光色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 0.14286, swayPhaseK: 111.217, swayPhaseC: 7.9, swayAmplitude: 0.085, swayFrequency: 1.95, flutterPhaseK: 95.417, flutterPhaseC: 4.1, flutterAmplitude: 0.005, flutterFrequencyBase: 19, flutterFrequencySpan: 6 },
      crownColor: PROPINQUA_PRESET_COLOR_ANCHORS.crown,
      trunkColor: PROPINQUA_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.3 },
    },
    crownPresets: {
      // bamboo family 第四键（T030.4 Step 3c——**双卡 default+powder 两行**〔观秆
      // 幼相特化卡双行需求——moso crown/crownPowder 双行同型的 powder 键第二例〕；
      // **色值经 PROPINQUA_PRESET_COLOR_ANCHORS import 消费——三处同源**（meta
      // swatch ↔ 本表 ↔ profile 冻结表八键），禁手写字面量〕；无 autumn/winter
      // （常绿竹四季常青 Spec §5——键控无先例不触发，四成员同判第四例）。
      // **独立 canopy 通道记档**：两行 = 远读冠色登记面（BROADLEAF_CANOPY_CROWN_
      // PRESETS 表行 + coverage 判读锚）；远景实渲色 = propinqua 材质独立通道
      // （createPropinquaMaterials 'canopy' → low 最近配方——culm 色层随卡路由）
      // ，非 broadleafCanopyMaterials 编译源。default = ANCHORS.crown **0x557d4e
      // 混龄远读冠色**（(85,125,78) 翠绿叶幕主导 + 绿秆线 + 白粉调亮 + 黄绿调
      // 混置）/ powder = ANCHORS.crownPowder **0x96ab8d 幼相白粉远读端**
      // （(150,171,141) 白粉幼秆主导的粉绿远读调 + 叶绿顶盖混合——观秆变体卡
      // 远距读向端；**卡方向记档（四卡谱位）**：moso powder 幼相特化 ∥ nigra
      // mature 成熟相特化 ∥ multiplex alphonse 品种相 ∥ **propinqua powder 幼相
      // 特化第二例**〔单特征弱档——强度低于 moso，位 2 ③〕）。
      default: {
        crownColor: PROPINQUA_PRESET_COLOR_ANCHORS.crown,
      },
      powder: {
        crownColor: PROPINQUA_PRESET_COLOR_ANCHORS.crownPowder,
      },
    },
    stage: createPropinquaHandle,
    materials: { leaf: createPropinquaLeafCardMaterial, bark: createPropinquaCulmMaterial },
    variationForm: 'sdf-node',
  },
  // ── T030.5 佛肚竹（bamboo family 第五例——竹族第五成员·丛生式第二例 + 畸形
  //    节间秆几何差分主位 + 点缀特写/盆景消费语境承证位；propinqua 后表尾第五行，
  //    independentCanopy 通道第五例——丛剪影合并 multiplex 同构第二例）──
  ventricosa: {
    assetId: 'asset_bamboo_ventricosa',
    family: 'bamboo',
    // 单卡成员（族内首例，Step 1 位 3：第二卡不建——两态差几何级被 F5 结构性
    // 排除 + 龄相/品种级色层证据均不成立〔幼秆无粉 = 缺失位非特化相 / 老秆色
    // 分歧撤承重 / cv. Nana 并入 / 金丝商品名域外〕——multiplex「不建单卡亦
    // 不阻塞」先例承位；卡谱系维持 powder/mature/alphonse 三谱位）
    presets: ['default'],
    canopy: {
      profiles: VENTRICOSA_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；佛肚竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildVentricosaCanopyGeometry 丛剪影合并 296 恒值〕——moso/nigra/
        // multiplex/propinqua 同构第五例）
        throw new Error('asset_bamboo_ventricosa canopy = 独立工厂通道（independentCanopy——buildVentricosaCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——moso/
      // nigra/multiplex/propinqua 同值第五例；独立通道下为登记面数据非 proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道第五例（T030.5 Step 3c 接线——任务书位 6 裁定沿四前例
    // 复用 + 丛剪影合并主位 multiplex 同构第二例〔丛生式抱团密丛远档身份 = 外缘
    // 代表管丛剪影非逐秆——vs nigra/propinqua 逐秆散布位〕）**：canopy 表示源 =
    // buildVentricosaCanopyGeometry 独立工厂（**丛剪影合并**：外缘 7 代表管
    // 〔min(8, culmCount 7) 全量 + 伞形外倾扇开剪影外沿；radial 4 × 4 段 = 32
    // tri/管〕× 7 = 224 + 伞形整丛叶幕壳〔2 带 × 9 方位 × 交叉双竖壳卡 = 36 卡
    // × 2 tri〕= 72 → **296 恒值** ⊆ ≤600 竹族行〔multiplex 328 的 7 秆变体
    // ——Step 3a 探针实测 + 基线 ventricosa 行 canopyChannel 逐位；同一 rng
    // 消费流 4459/丛——与三构建档恒等 + 档间轮廓体量连续〕）+
    // createVentricosaMaterials(profile, 'canopy', preset)（level 宽型收 'canopy'
    // → low 最近配方——材质工厂 F5 冻结签名；**单卡 default 唯一**——无跨卡
    // 色层分叉位，geometry/深度跨卡结构性单份〔D44 #3 同构〕）。
    // morphSeed→profile 路由与 asset build 内 profileForSeed 同口径（O(8)
    // 纯查表，非槽种子回落 slot-0）；未知卡宽防御回退 default（Renderer 侧
    // declaredPresetOf 归一在上游）——CanopySourceCache 分流消费零每物种
    // Runtime 算法（registry 单源数据驱动——四前例第五例同构）
    independentCanopy: (morphSeed, _preset) => {
      let profile: BambooShapeProfile = VENTRICOSA_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < VENTRICOSA_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_ventricosa', slot)) {
          profile = VENTRICOSA_SHAPE_PROFILES[Math.min(slot, VENTRICOSA_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: VentricosaCardPresetId = 'default'; // 单卡唯一（位 3——未知卡宽防御恒 default）
      const { geometry } = buildVentricosaCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createVentricosaMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 第五例行（T030.5 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 VENTRICOSA_PRESET_COLOR_ANCHORS 七键——族内最少键数：无粉成员
      // 无白粉键 + 单卡无双冠行〕+ 本行登记面转录；沿「3b 先锁色、物种表行 3c
      // 落地回填」先例第二十四例〕**。**佛肚竹 canopy 表示 = 独立工厂通道**（上行
      // independentCanopy——本表数据 = 物种登记面非 proxy 编译源〔BROADLEAF_
      // CANOPY_MATERIAL_SPECIES 派生跳过独立通道行〕）：风动 = **两尺度二分
      // （位 8——沿承 moso 裁定 9 + 抱团密丛满秆门控适配 multiplex 同型）**——
      // 秆级低频大挠度悬臂（幅 0.085m 顶 × 1.95 rad/s〔0.31Hz〕语义值不外推
      // 〔幅度无源沿 moso Unknown 处置——1.6m 级相对摆幅 5.3% 谱系最端，回调位
      // 归主代理裁定窗〕× aBend 烘焙模态 × 满秆门控 smoothstep(0.0, 0.72)
      // 〔丛生式满秆枝叶风载沿全秆分布 → 下段保留响应——multiplex 同型 vs
      // 散生式 (0.05,0.85)〕× **两态刚度衰减 vntStiff = 1 − 0.75×畸形段窗**
      // 〔位 8 两态响应域差异：畸形矮秆直立矮缩挠度可忽略 ↔ 上段正常秆悬臂满
      // 响应——3b GLSL 直乘实现，本表登记面记档〕+ **沿秆相位滞后 1.09375
      // rad/m**〔= 0.14 × 12.5/1.6 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性
      // 波〕+ **抱团空间波波长 ~3.5m**〔x 1.82 / z 1.21——clumpRadius 0.35
      // 丛径 0.7m 适配，multiplex 3.3m 先例对丛径 0.9m 的比例外推——丛内秆间
      // 相位互异可读〕）∥ 叶簇高频细颤（≤5mm × 19+6 rad/s per-card hash 变奏
      // ——VENTRICOSA_WIND 常数逐数转录；**h² 缓摆公式不适用竹秆**〔悬臂模态/
      // 门控归 ventricosa 材质 GLSL——moso 结构差异记档同承第五例，sway 槽记
      // 悬臂幅/频对〕）；**树高锚 1.6m 同源**（heightScale 0.625 = 1/
      // VENTRICOSA_TREE_HEIGHT——VENTRICOSA_SLOT0 heightDomain [1.2, 0.8] 域
      // 中值直读；**3c 实测 slot-0 包络 1.8828 / 主秆弧高同 1.8828 偏差 +17.7%
      // 越出 2% 带——锚同步轮记档上报**〔moso +9.4%/+10.4% / nigra +12.9%/
      // +14.8% / multiplex +15.5% / propinqua +13.2%/+14.2% 谱系续点第五例
      // 且偏差最大端——弯垂弧长-垂直高差读向的族内系统性偏差在矮化定域〔体量
      // 压缩 × 冠幅比放大〕下进一步放大；锚语义 = 8 槽全典型带代表锚非单槽锚；
      // 裁定权在主代理，回调位 = VENTRICOSA_WIND_H_SCALE 派生行 +
      // VENTRICOSA_BRANCH_MID 冠带门行，记档归 Step 4 判读输入〕）。冠色 =
      // **default 卡混龄远读冠色 ANCHORS.crown 0x4a7a4c**（翠绿叶幕主导 +
      // 深绿秆线 + 畸形段橄榄调〔meta swatch ↔ CROWN_PRESETS default 行 ↔
      // 本表三处同源——**族内首例单冠色行**，位 3〕）；干柱色 = 秆材质构造色
      // ANCHORS.culmYoung 0x3f6b4f（createVentricosaCulmMaterial 底参同源
      // ——弱-中龄相谱 lerp 幼端记账位〔幼秆深绿无粉族内唯一无粉位——无白粉
      // 键〕）。variation = 叶卡变奏转录（VENTRICOSA_LEAF_VAR/TRANSLUCENCY
      // 逐数：**sdf-node 形态**——hue/luma 源 = SDF 最近叶归属 hash〔vntLh〕
      // + vVentricosaJit 非 vLeafRand 直调，K/C 位记 sin 相位常数〔6.28318/
      // 4.71 环相 ↔ 4.19/3.7 luma 相；transVar 7.7/2.3——与四前成员逐位同值
      // 谱位，形式差异记档非编译源〕；透射 **0.30 草质带同值档**〔竹族叶位
      // 同值链 moso = nigra = propinqua = ventricosa 0.30——线状披针叶背光
      // 透亮读向；vs multiplex 0.28 柔毛遮光档〕× 黄绿透光色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 0.625, swayPhaseK: 113.317, swayPhaseC: 6.7, swayAmplitude: 0.085, swayFrequency: 1.95, flutterPhaseK: 113.317, flutterPhaseC: 6.7, flutterAmplitude: 0.005, flutterFrequencyBase: 19, flutterFrequencySpan: 6 },
      crownColor: VENTRICOSA_PRESET_COLOR_ANCHORS.crown,
      trunkColor: VENTRICOSA_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.3 },
    },
    crownPresets: {
      // bamboo family 第五键（T030.5 Step 3c——**单卡单行，族内首例**〔位 3：
      // 第二卡不建——两态差几何级结构性排除 + 色层证据均不成立；四前成员双冠
      // 行的默认缺省态〕；**色值经 VENTRICOSA_PRESET_COLOR_ANCHORS import 消费
      // ——三处同源**（meta swatch ↔ 本表 ↔ profile 冻结表七键），禁手写字面量〕
      // ；无 autumn/winter（常绿竹四季常青 Spec §5——键控无先例不触发，五成员
      // 同判第五例）。**独立 canopy 通道记档**：单行 = 远读冠色登记面
      // （BROADLEAF_CANOPY_CROWN_PRESETS 表行 + coverage 判读锚）；远景实渲色
      // = ventricosa 材质独立通道（createVentricosaMaterials 'canopy' → low
      // 最近配方——单卡无色层路由），非 broadleafCanopyMaterials 编译源。
      // default = ANCHORS.crown **0x4a7a4c 混龄远读冠色**（(74,122,76) 翠绿
      // 叶幕主导 + 深绿秆线 + 畸形段橄榄调混置——盆景/点缀特写近景主消费档
      // 的远读端记档）。
      default: {
        crownColor: VENTRICOSA_PRESET_COLOR_ANCHORS.crown,
      },
    },
    stage: createVentricosaHandle,
    materials: { leaf: createVentricosaLeafCardMaterial, bark: createVentricosaCulmMaterial },
    variationForm: 'sdf-node',
  },
  // ── T030.6 菲白竹（bamboo family 第六例——竹族第六成员·**地被竹域界首证**〔草本
  //    尺度档体量域族内唯一常态 dm 级 + T015 草本域互引导航记档〕+ **观叶条纹差分
  //    主位族内首例叶面材质差分身份位** + **复轴混生式位族内首例三式集齐** + 地被
  //    片植/林下覆盖/镶边消费语境承证位；ventricosa 后表尾第六行，independentCanopy
  //    通道第六例——丛剪影合并 multiplex 同构第三例）──
  fortunei: {
    assetId: 'asset_bamboo_fortunei',
    family: 'bamboo',
    // 双卡成员（Step 1 位 2/位 3 裁定：观叶条纹差分主位的卡承载——default 常态混龄
    // 白纹地被相 ∥ striped 条纹强化相〔新叶/上段条纹增强重映射——部分叶近半白 §4
    // 承证；**龄相特化第四型记档候选**：powder 幼相〔moso/propinqua〕∥ mature 成熟
    // 相〔nigra〕∥ alphonse 品种相〔multiplex〕∥ 条纹强化相〔本种〕——龄相档差非
    // 品种差，对位 powder 型同型第三例；ventricosa 单卡后回归双卡行〕；两卡 = 色层
    // 路由零几何差分〔F5 几何函数零 preset 参 + dualCard 几何恒等断言〕；菲黄竹
    // 黄端+季相转绿种级域外 §6 不入卡谱——条纹黄端为谱内变体键 leafStripeYellow
    // 经 per-leaf hash 统计混入非独立卡）
    presets: ['default', 'striped'],
    canopy: {
      profiles: FORTUNEI_SHAPE_PROFILES as unknown as BroadleafShapeProfile[],
      build: () => {
        // 独立 canopy 通道守卫（结构性不可达：CANOPY_SPECIES 派生跳过 independentCanopy
        // 行——本行无簇场收割面；菲白竹 canopy 表示 = independentCanopy 工厂直出
        // 〔buildFortuneiCanopyGeometry 丛剪影合并 328 恒值〕——moso/nigra/multiplex/
        // propinqua/ventricosa 同构第六例）
        throw new Error('asset_bamboo_fortunei canopy = 独立工厂通道（independentCanopy——buildFortuneiCanopyGeometry），非 BroadleafCanopyProxy 簇场收割面');
      },
      // Low 梢团卡 = High 存活卡顶层 8 位同位姿再发射（隔簇抽取子集语义——moso/
      // nigra/multiplex/propinqua/ventricosa 同值第六例；独立通道下为登记面数据非
      // proxy 测试锁消费位）
      lowCardCoverage: 'subset',
    },
    // **独立 canopy 通道第六例（T030.6 Step 3c 接线——任务书位 6 裁定沿五前例复用 +
    // 丛剪影合并主位 multiplex/ventricosa 同构第三例〔地被矮丛远档身份 = 整丛圆丘
    // 剪影非逐秆线——叶幕完全遮蔽秆 §3 照片双问 + 片植地毯化远读 §9；vs nigra/
    // propinqua 逐秆散布位〕）**：canopy 表示源 = buildFortuneiCanopyGeometry 独立
    // 工厂（**丛剪影合并**：外缘 8 代表管〔min(8, culmCount 11)〕× radial 4 × 4 段
    // = 32 tri/管 × 8 = 256 + 圆丘整丛叶幕壳〔2 带 × 9 方位 × 交叉双竖壳卡 = 36 卡
    // × 2 tri〕= 72 → **328 恒值** ⊆ ≤600 竹族行〔**multiplex 328 同值同构——11 秆
    // 丛口径**；圆丘壳带改写：宽高比上限 2.30 + 壳余量 0.06m 草本档绝对尺度锚——
    // 矮丛宽/高比 ~3 的圆丘剪影适配；Step 3a 探针实测 + 基线 fortunei 行
    // canopyChannel 逐位；同一 rng 消费流 1529/丛——与三构建档恒等 + 档间轮廓体量
    // 连续〕）+ createFortuneiMaterials(profile, 'canopy', preset)（level 宽型收
    // 'canopy' → low 最近配方——材质工厂 F5 冻结签名；**双卡色层路由**：canopy 叶面
    // 条纹载波随卡分叉〔default 白纹统计混调偏绿端 ∥ striped 条纹增强重映射偏白端〕/
    // culm 弱谱秆色跨卡近同〔退化条痕弱变〕/ canopyDepth 不随卡分叉 ⇒ CanopySourceCache
    // 跨卡共享 geometry/深度单份〔D44 #3 同构——几何函数零 preset 参 F5 的结构性
    // 保证〕）。morphSeed→profile 路由与 asset build 内 profileForSeed 同口径（O(8)
    // 纯查表，非槽种子回落 slot-0）；未知卡宽防御回退 default（Renderer 侧
    // declaredPresetOf 归一在上游）——CanopySourceCache 分流消费零每物种 Runtime
    // 算法（registry 单源数据驱动——五前例第六例同构）
    independentCanopy: (morphSeed, preset) => {
      let profile: BambooShapeProfile = FORTUNEI_SHAPE_PROFILES[0]!;
      for (let slot = 0; slot < FORTUNEI_SHAPE_PROFILES.length; slot++) {
        if (morphSeed === morphSeedOf('asset_bamboo_fortunei', slot)) {
          profile = FORTUNEI_SHAPE_PROFILES[Math.min(slot, FORTUNEI_SHAPE_PROFILES.length - 1)]!;
          break;
        }
      }
      const cardPreset: FortuneiCardPresetId = preset === 'striped' ? 'striped' : 'default';
      const { geometry } = buildFortuneiCanopyGeometry(mulberry32(morphSeed), profile);
      const { culm, canopy, canopyDepth } = createFortuneiMaterials(profile, 'canopy', cardPreset);
      return { geometry, material: [culm, canopy], customDepthMaterial: canopyDepth };
    },
    canopyMaterial: {
      // **bamboo family 第六例行（T030.6 Step 3c 物种表回填——3b 先锁色〔profile
      // 锚表单源 FORTUNEI_PRESET_COLOR_ANCHORS 八键双卡成员——秆龄相两端两键〔弱谱〕
      // + 叶色三键〔绿底/叶背密毛灰绿/条纹白端主调〕+ **条纹黄端变体一键族内首例
      // 观叶条纹键对**〕+ 本行登记面转录；沿「3b 先锁色、物种表行 3c 落地回填」先例
      // 第二十五例〕**。**菲白竹 canopy 表示 = 独立工厂通道**（上行 independentCanopy
      // ——本表数据 = 物种登记面非 proxy 编译源〔BROADLEAF_CANOPY_MATERIAL_SPECIES
      // 派生跳过独立通道行〕）：风动 = **两尺度二分 + 矮化域再平衡（位 8——沿承
      // moso 裁定 9 + 密集圆丘满秆门控 multiplex/ventricosa 同型）**——秆级低频
      // 大挠度悬臂（幅 **0.03825m** 顶 × 1.95 rad/s〔0.31Hz〕语义值不外推〔= 沿族
      // 0.085m × **矮化弱化系数 0.45**——1–2mm 细秆 dm 级悬臂大挠度尺度弱化，位 8
      // 再平衡工程系数，回调位归主代理裁定窗；0.4m 级体量下相对摆幅 9.6% **谱系
      // 放大端记档归族门复核**〕× aBend 烘焙模态 × 满秆门控 smoothstep(0.0, 0.72)
      // 〔密集圆丘满秆枝叶风载沿全秆分布 → 下段保留响应——multiplex/ventricosa
      // 同型 vs 散生式 (0.05,0.85)〕+ **沿秆相位滞后 4.375 rad/m**〔= 0.14 ×
      // 12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波〕+ **圆丘空间波波长
      // ~3.5m**〔x 1.82 / z 1.21——clumpRadius 0.35 丛径 0.7m 适配，ventricosa
      // 同丛径同值——丛内秆间相位互异可读〕）∥ 叶簇高频细颤（**≤7mm 增强档**
      // 〔族先例 5mm ×1.4——4–7 叶/小枝族内最多位细颤主位读向，位 8 再平衡〕×
      // 21+6 rad/s per-card hash 变奏——FORTUNEI_WIND 常数逐数转录；**h² 缓摆公式
      // 不适用竹秆**〔悬臂模态/门控归 fortunei 材质 GLSL——moso 结构差异记档同承
      // 第六例，sway 槽记悬臂幅/频对〕）；**树高锚 0.40m 同源**（heightScale 2.5
      // = 1/FORTUNEI_TREE_HEIGHT——FORTUNEI_SLOT0 heightDomain [0.30, 0.20] 域
      // 中值直读——**族内最小锚第六数据点**；**3c 实测 slot-0 包络 0.4866 / 主秆
      // 弧高 0.4680 偏差 +21.7% / +17.0% 越出 2% 带——锚同步轮记档上报**〔moso
      // +9.4/+10.4 / nigra +12.9/+14.8 / multiplex +15.5 / propinqua +13.2/+14.2
      // / ventricosa +17.7/+17.7 谱系续点第六例且包络端**新最大端**——弯垂弧长-
      // 垂直高差 + 卡外伸越秆读向的族内系统性偏差在草本尺度档定域〔体量再压缩 ×
      // 展幅比最大 4.9〕下再放大；锚语义 = 8 槽全典型带代表锚非单槽锚；裁定权在
      // 主代理，回调位 = FORTUNEI_WIND_H_SCALE 派生行 + FORTUNEI_BRANCH_MID 冠带
      // 门行，记档归 Step 4 判读输入〕）。冠色 = **default 卡混龄远读冠色
      // ANCHORS.crown 0x5f8a55**（绿底叶幕 + 白条纹统计混调偏绿端〔整丛观感白
      // ≈30–40% §4 Inferred〕——meta swatch ↔ CROWN_PRESETS default 行 ↔ 本表
      // 三处同源）；干柱色 = 秆材质构造色 ANCHORS.culmYoung 0x6f8f5a
      // （createFortuneiCulmMaterial 底参同源——弱谱龄相谱两端 lerp 幼端记账位
      // 〔秆被叶幕完全遮蔽 §3——非观秆位〕）。variation = 叶卡变奏转录
      // （FORTUNEI_LEAF_VAR/TRANSLUCENCY 逐数：**sdf-node 形态**——hue/luma 源 =
      // SDF 最近叶归属 hash〔ftnLh〕+ vFortuneiJit 非 vLeafRand 直调，K/C 位记
      // sin 相位常数〔6.28318/4.71 环相 ↔ 4.19/3.7 luma 相；transVar 7.7/2.3
      // ——与五前成员逐位同值谱位，形式差异记档非编译源〕；透射 **0.30 草质带
      // 同值档**〔竹族叶位同值链 moso = nigra = propinqua = ventricosa =
      // fortunei 0.30——披针叶背光透亮读向；**条纹为反射色层不进透射域**〕×
      // 黄绿透光色 (0.46, 0.84, 0.32)。
      wind: { heightScale: 2.5, swayPhaseK: 117.113, swayPhaseC: 7.3, swayAmplitude: 0.03825, swayFrequency: 1.95, flutterPhaseK: 99.317, flutterPhaseC: 5.9, flutterAmplitude: 0.007, flutterFrequencyBase: 21, flutterFrequencySpan: 6 },
      crownColor: FORTUNEI_PRESET_COLOR_ANCHORS.crown,
      trunkColor: FORTUNEI_PRESET_COLOR_ANCHORS.culmYoung,
      variation: { hueCold: [0.96, 1.02, 1], hueWarm: [1.06, 1, 0.92], hueK: 6.28318, hueC: 4.71, lumaBase: 0.96, lumaSpan: 0.08, lumaK: 4.19, lumaC: 3.7, transBase: 0.6, transSpan: 0.4, transK: 7.7, transC: 2.3, transColor: [0.46, 0.84, 0.32], transPeak: 0.3 },
    },
    crownPresets: {
      // bamboo family 第六键（T030.6 Step 3c——**双卡 default+striped 两行**〔观叶
      // 条纹差分主位的双行需求——**族内首例观叶条纹冠色行**；ventricosa 单卡单行
      // 后回归双行〕；**色值经 FORTUNEI_PRESET_COLOR_ANCHORS import 消费——三处
      // 同源**（meta swatch ↔ 本表 ↔ profile 冻结表八键），禁手写字面量〕；无
      // autumn/winter（常绿竹四季常青 Spec §5——键控无先例不触发，六成员同判
      // 第六例）。**独立 canopy 通道记档**：两行 = 远读冠色登记面
      // （BROADLEAF_CANOPY_CROWN_PRESETS 表行 + coverage 判读锚）；远景实渲色 =
      // fortunei 材质独立通道（createFortuneiMaterials 'canopy' → low 最近配方，
      // canopy 叶面条纹载波随卡路由——叶变秆弱变），非 broadleafCanopyMaterials
      // 编译源。default = ANCHORS.crown **0x5f8a55 混龄远读冠色**（(95,138,85)
      // 绿底叶幕主导 + 白条纹统计混调偏绿端——地被片植地毯化远读的偏绿端记档）/
      // striped = ANCHORS.crownStriped **0x8fae7f 条纹强化远读端**（(143,174,127)
      // 条纹增强重映射后白比例上抬的花叶混调偏白端——部分叶近半白 §4 的远距读向
      // 端；**卡方向记档（龄相特化第四型候选）**：powder 幼相〔moso/propinqua〕∥
      // mature 成熟相〔nigra〕∥ alphonse 品种相〔multiplex〕∥ **fortunei 条纹
      // 强化相**〔本种——对位 powder 型同型第三例〕）。
      default: {
        crownColor: FORTUNEI_PRESET_COLOR_ANCHORS.crown,
      },
      striped: {
        crownColor: FORTUNEI_PRESET_COLOR_ANCHORS.crownStriped,
      },
    },
    stage: createFortuneiHandle,
    materials: { leaf: createFortuneiLeafCardMaterial, bark: createFortuneiCulmMaterial },
    variationForm: 'sdf-node',
  },
} as const satisfies Record<string, SpeciesRow>;

/** 物种表键（= window 句柄名段：`__<键>`） */
export type SpeciesName = keyof typeof SPECIES_REGISTRY;

/** canopy 可用树种 assetId 清单（顺序 = 表声明序——BROADLEAF_CANOPY_ASSET_IDS 同源） */
export const SPECIES_ASSET_IDS: readonly string[] = Object.values(SPECIES_REGISTRY).map((row) => row.assetId);

// ── window 句柄类型面（自 bootstrap declare global 迁入——逐键保类型，表驱动派生）────
/** 每物种 window 槽：`__<species>` → 该物种 Stage Handle 全量类型（mapped 自表声明） */
type SpeciesStageWindowSlots = {
  [K in SpeciesName as `__${K & string}`]?: ReturnType<(typeof SPECIES_REGISTRY)[K]['stage']>;
};

declare global {
  interface Window extends SpeciesStageWindowSlots {}
}

