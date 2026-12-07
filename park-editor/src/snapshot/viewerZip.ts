import { zipSync, type Zippable } from 'fflate';
import type { OwnerRef } from '../domain/generation';
import type { ParkProject } from '../domain/project';
import { isRegionBuildable } from '../generation/regionCatalog';
import { partitionRoadNetworks, roadNetworkOwnerId } from '../generation/roadNetwork';
import { captureInitialCamera, getEditorRuntime, type SnapshotCacheSource } from '../runtime/editorRuntime';
import { recoveryService } from '../persistence/recoveryService';
import { useEditorStore } from '../state/editorStore';
import { buildSnapshot } from './snapshotBuilder';

/**
 * fflate ZIP 源码项目导出（计划 Task 12）：
 * - 模板源码（viewer-template/）经 `import.meta.glob(..., { query: '?raw' })`
 *   构建期内联收集，过滤 node_modules/、dist/、public/ 与测试产物后放 ZIP 根目录；
 * - 实际材质与底座 raw source 用显式 import 清单打包到与工程相同的相对路径
 *   （缺任一项构建即失败）——查看器模板 `src/` 代码从 `./assets/...`、
 *   `./runtime/...` 引用它们；
 * - 快照统一放 `public/snapshot/`（manifest + geometries/ + instances/）；
 * - 顺序固定：captureInitialCamera → await recoveryService.flush →
 *   assertExportReady → 从接受后的最新 store/cache 调 buildSnapshot。
 */

// 模板源文件（构建期内联为字符串；键形如 '../../viewer-template/<path>'）。
const templateSources = import.meta.glob('../../viewer-template/**/*', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// 实际材质与底座 raw source：显式 import 清单，路径与 ZIP 内目录一一对应。
// 注意：materialRegistry 传递依赖 legacy/core/random（hashString），必须同清单打包。
// Task 4：materialRegistry 消费材质角色单源 domain/materialRole（零依赖叶子，
// 不携带设计源 domain/project——ZIP 闭包禁入设计源的边界不变）。
import materialRegistrySource from '../assets/materialRegistry.ts?raw';
// 写字楼 4 资产（新区原创批，2026-12-03）：materialRegistry 新消费的 building/
// 材质工厂与色卡域单源（officePresets 零依赖叶子）——materialRegistry 的相对
// import 必须同清单打包（本文件头「缺任一项构建即失败」边界）。
import officeMaterialsSource from '../assets/building/officeMaterials.ts?raw';
import officePresetsSource from '../assets/building/officePresets.ts?raw';
import domainMaterialRoleSource from '../domain/materialRole.ts?raw';
import materialClockSource from '../assets/materialClock.ts?raw';
import assetsTypesSource from '../assets/types.ts?raw';
import legacyRandomSource from '../assets/legacy/core/random.ts?raw';
import facilityGlslSource from '../assets/legacy/materials/facilityGlsl.ts?raw';
import treeFadeDitherSource from '../assets/legacy/tree/treeFadeDither.ts?raw';
import herbShapeProfileSource from '../assets/legacy/tree/herb/herbShapeProfile.ts?raw';
import miscanthusMaterialsSource from '../assets/legacy/tree/miscanthus/miscanthusMaterials.ts?raw';
import miscanthusShapeProfileSource from '../assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts?raw';
import miscanthusMaterialDomainsSource from '../assets/legacy/tree/miscanthus/materialDomains.ts?raw';
import zephyranthesMaterialsSource from '../assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts?raw';
import zephyranthesShapeProfileSource from '../assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts?raw';
import zephyranthesMaterialDomainsSource from '../assets/legacy/tree/zephyranthes/materialDomains.ts?raw';
import camphorMaterialsSource from '../assets/legacy/tree/camphor/camphorMaterials.ts?raw';
import bambooShapeProfileSource from '../assets/legacy/tree/bamboo/bambooShapeProfile.ts?raw';
import mosoMaterialsSource from '../assets/legacy/tree/moso/mosoMaterials.ts?raw';
import mosoShapeProfileSource from '../assets/legacy/tree/moso/mosoShapeProfile.ts?raw';
import nigraMaterialsSource from '../assets/legacy/tree/nigra/nigraMaterials.ts?raw';
import nigraShapeProfileSource from '../assets/legacy/tree/nigra/nigraShapeProfile.ts?raw';
import multiplexMaterialsSource from '../assets/legacy/tree/multiplex/multiplexMaterials.ts?raw';
import multiplexShapeProfileSource from '../assets/legacy/tree/multiplex/multiplexShapeProfile.ts?raw';
import propinquaMaterialsSource from '../assets/legacy/tree/propinqua/propinquaMaterials.ts?raw';
import propinquaShapeProfileSource from '../assets/legacy/tree/propinqua/propinquaShapeProfile.ts?raw';
import ventricosaMaterialsSource from '../assets/legacy/tree/ventricosa/ventricosaMaterials.ts?raw';
import ventricosaShapeProfileSource from '../assets/legacy/tree/ventricosa/ventricosaShapeProfile.ts?raw';
import fortuneiMaterialsSource from '../assets/legacy/tree/fortunei/fortuneiMaterials.ts?raw';
import fortuneiShapeProfileSource from '../assets/legacy/tree/fortunei/fortuneiShapeProfile.ts?raw';
// 乔木批 26 资产（第二批迁移）：25 树种 Materials/ShapeProfile + 家族契约
// broadleaf/conifer + 树桩单体（facilityMaterials 底材与 shapeFamily 谱位路由）。
import shapeFamilySource from '../assets/legacy/shapeFamily.ts?raw';
import facilityMaterialsSource from '../assets/legacy/materials/facilityMaterials.ts?raw';
import broadleafShapeProfileSource from '../assets/legacy/tree/broadleaf/broadleafShapeProfile.ts?raw';
import coniferShapeProfileSource from '../assets/legacy/tree/conifer/coniferShapeProfile.ts?raw';
import treeStumpAssetSource from '../assets/legacy/tree/stump/asset_tree_stump.asset.ts?raw';
import tree3aMaterialsSource from '../assets/legacy/tree/tree3a/tree3aMaterials.ts?raw';
import tree3aShapeProfileSource from '../assets/legacy/tree/tree3a/tree3aShapeProfile.ts?raw';
import bischofiaMaterialsSource from '../assets/legacy/tree/bischofia/bischofiaMaterials.ts?raw';
import bischofiaShapeProfileSource from '../assets/legacy/tree/bischofia/bischofiaShapeProfile.ts?raw';
import bungeanaMaterialsSource from '../assets/legacy/tree/bungeana/bungeanaMaterials.ts?raw';
import bungeanaShapeProfileSource from '../assets/legacy/tree/bungeana/bungeanaShapeProfile.ts?raw';
import cedrusMaterialsSource from '../assets/legacy/tree/cedrus/cedrusMaterials.ts?raw';
import cedrusShapeProfileSource from '../assets/legacy/tree/cedrus/cedrusShapeProfile.ts?raw';
import celtisMaterialsSource from '../assets/legacy/tree/celtis/celtisMaterials.ts?raw';
import celtisShapeProfileSource from '../assets/legacy/tree/celtis/celtisShapeProfile.ts?raw';
import cerasiferaMaterialsSource from '../assets/legacy/tree/cerasifera/cerasiferaMaterials.ts?raw';
import cerasiferaShapeProfileSource from '../assets/legacy/tree/cerasifera/cerasiferaShapeProfile.ts?raw';
import fraxinusMaterialsSource from '../assets/legacy/tree/fraxinus/fraxinusMaterials.ts?raw';
import fraxinusShapeProfileSource from '../assets/legacy/tree/fraxinus/fraxinusShapeProfile.ts?raw';
import ginkgoMaterialsSource from '../assets/legacy/tree/ginkgo/ginkgoMaterials.ts?raw';
import ginkgoShapeProfileSource from '../assets/legacy/tree/ginkgo/ginkgoShapeProfile.ts?raw';
import juniperusMaterialsSource from '../assets/legacy/tree/juniperus/juniperusMaterials.ts?raw';
import juniperusShapeProfileSource from '../assets/legacy/tree/juniperus/juniperusShapeProfile.ts?raw';
import kaizukaMaterialsSource from '../assets/legacy/tree/kaizuka/kaizukaMaterials.ts?raw';
import kaizukaShapeProfileSource from '../assets/legacy/tree/kaizuka/kaizukaShapeProfile.ts?raw';
import koelreuteriaMaterialsSource from '../assets/legacy/tree/koelreuteria/koelreuteriaMaterials.ts?raw';
import koelreuteriaShapeProfileSource from '../assets/legacy/tree/koelreuteria/koelreuteriaShapeProfile.ts?raw';
import lagerstroemiaMaterialsSource from '../assets/legacy/tree/lagerstroemia/lagerstroemiaMaterials.ts?raw';
import lagerstroemiaShapeProfileSource from '../assets/legacy/tree/lagerstroemia/lagerstroemiaShapeProfile.ts?raw';
import ligustrumMaterialsSource from '../assets/legacy/tree/ligustrum/ligustrumMaterials.ts?raw';
import ligustrumShapeProfileSource from '../assets/legacy/tree/ligustrum/ligustrumShapeProfile.ts?raw';
import metasequoiaMaterialsSource from '../assets/legacy/tree/metasequoia/metasequoiaMaterials.ts?raw';
import metasequoiaShapeProfileSource from '../assets/legacy/tree/metasequoia/metasequoiaShapeProfile.ts?raw';
import micromalusMaterialsSource from '../assets/legacy/tree/micromalus/micromalusMaterials.ts?raw';
import micromalusShapeProfileSource from '../assets/legacy/tree/micromalus/micromalusShapeProfile.ts?raw';
import mumeMaterialsSource from '../assets/legacy/tree/mume/mumeMaterials.ts?raw';
import mumeShapeProfileSource from '../assets/legacy/tree/mume/mumeShapeProfile.ts?raw';
import osmanthusMaterialsSource from '../assets/legacy/tree/osmanthus/osmanthusMaterials.ts?raw';
import osmanthusShapeProfileSource from '../assets/legacy/tree/osmanthus/osmanthusShapeProfile.ts?raw';
import persicaMaterialsSource from '../assets/legacy/tree/persica/persicaMaterials.ts?raw';
import persicaShapeProfileSource from '../assets/legacy/tree/persica/persicaShapeProfile.ts?raw';
import platanusMaterialsSource from '../assets/legacy/tree/platanus/platanusMaterials.ts?raw';
import platanusShapeProfileSource from '../assets/legacy/tree/platanus/platanusShapeProfile.ts?raw';
import salixMaterialsSource from '../assets/legacy/tree/salix/salixMaterials.ts?raw';
import salixShapeProfileSource from '../assets/legacy/tree/salix/salixShapeProfile.ts?raw';
import sophoraMaterialsSource from '../assets/legacy/tree/sophora/sophoraMaterials.ts?raw';
import sophoraShapeProfileSource from '../assets/legacy/tree/sophora/sophoraShapeProfile.ts?raw';
import spectabilisMaterialsSource from '../assets/legacy/tree/spectabilis/spectabilisMaterials.ts?raw';
import spectabilisShapeProfileSource from '../assets/legacy/tree/spectabilis/spectabilisShapeProfile.ts?raw';
import triadicaMaterialsSource from '../assets/legacy/tree/triadica/triadicaMaterials.ts?raw';
import triadicaShapeProfileSource from '../assets/legacy/tree/triadica/triadicaShapeProfile.ts?raw';
import yedoensisMaterialsSource from '../assets/legacy/tree/yedoensis/yedoensisMaterials.ts?raw';
import yedoensisShapeProfileSource from '../assets/legacy/tree/yedoensis/yedoensisShapeProfile.ts?raw';
import zelkovaMaterialsSource from '../assets/legacy/tree/zelkova/zelkovaMaterials.ts?raw';
import zelkovaShapeProfileSource from '../assets/legacy/tree/zelkova/zelkovaShapeProfile.ts?raw';
// 灌木批 12 资产（第三批迁移）：Materials/ShapeProfile + 灌木家族契约
// shrub/shrubShapeProfile + shared 四件（几何发射共享件——灌木材质 import 几何侧
// 冻结卡宽常量，故 11 物种 Geometry 亦须打包；euonymus 材质零几何 import，其
// Geometry 不在闭包内不打包——Task 8a 起其冻结卡域常量单源 materialDomains.ts
// 进材质闭包，随批增列）。
import shrubShapeProfileSource from '../assets/legacy/tree/shrub/shrubShapeProfile.ts?raw';
import sharedTreeGeometryMathSource from '../assets/legacy/tree/shared/treeGeometryMath.ts?raw';
import sharedBarkEmitSource from '../assets/legacy/tree/shared/barkEmit.ts?raw';
import sharedBarkReliefSource from '../assets/legacy/tree/shared/barkRelief.ts?raw';
import sharedCardEmitSource from '../assets/legacy/tree/shared/cardEmit.ts?raw';
import camelliaMaterialsSource from '../assets/legacy/tree/camellia/camelliaMaterials.ts?raw';
import camelliaShapeProfileSource from '../assets/legacy/tree/camellia/camelliaShapeProfile.ts?raw';
import camelliaGeometrySource from '../assets/legacy/tree/camellia/camelliaGeometry.ts?raw';
import cercisMaterialsSource from '../assets/legacy/tree/cercis/cercisMaterials.ts?raw';
import cercisShapeProfileSource from '../assets/legacy/tree/cercis/cercisShapeProfile.ts?raw';
import cercisGeometrySource from '../assets/legacy/tree/cercis/cercisGeometry.ts?raw';
import euonymusMaterialsSource from '../assets/legacy/tree/euonymus/euonymusMaterials.ts?raw';
import euonymusShapeProfileSource from '../assets/legacy/tree/euonymus/euonymusShapeProfile.ts?raw';
// Task 8a 迁移第四文件：冬青卫矛冻结卡域常量单源下沉 materialDomains.ts
// （皮组域基经 fmt 注入 GLSL——材质闭包改经该文件解析）。
import euonymusMaterialDomainsSource from '../assets/legacy/tree/euonymus/materialDomains.ts?raw';
import gardeniaMaterialsSource from '../assets/legacy/tree/gardenia/gardeniaMaterials.ts?raw';
import gardeniaShapeProfileSource from '../assets/legacy/tree/gardenia/gardeniaShapeProfile.ts?raw';
import gardeniaGeometrySource from '../assets/legacy/tree/gardenia/gardeniaGeometry.ts?raw';
import hibiscusMaterialsSource from '../assets/legacy/tree/hibiscus/hibiscusMaterials.ts?raw';
import hibiscusShapeProfileSource from '../assets/legacy/tree/hibiscus/hibiscusShapeProfile.ts?raw';
import hibiscusGeometrySource from '../assets/legacy/tree/hibiscus/hibiscusGeometry.ts?raw';
import nandinaMaterialsSource from '../assets/legacy/tree/nandina/nandinaMaterials.ts?raw';
import nandinaShapeProfileSource from '../assets/legacy/tree/nandina/nandinaShapeProfile.ts?raw';
import nandinaGeometrySource from '../assets/legacy/tree/nandina/nandinaGeometry.ts?raw';
import neriumMaterialsSource from '../assets/legacy/tree/nerium/neriumMaterials.ts?raw';
import neriumShapeProfileSource from '../assets/legacy/tree/nerium/neriumShapeProfile.ts?raw';
import neriumGeometrySource from '../assets/legacy/tree/nerium/neriumGeometry.ts?raw';
import pittosporumMaterialsSource from '../assets/legacy/tree/pittosporum/pittosporumMaterials.ts?raw';
import pittosporumShapeProfileSource from '../assets/legacy/tree/pittosporum/pittosporumShapeProfile.ts?raw';
import pittosporumGeometrySource from '../assets/legacy/tree/pittosporum/pittosporumGeometry.ts?raw';
import rhododendronMaterialsSource from '../assets/legacy/tree/rhododendron/rhododendronMaterials.ts?raw';
import rhododendronShapeProfileSource from '../assets/legacy/tree/rhododendron/rhododendronShapeProfile.ts?raw';
import rhododendronGeometrySource from '../assets/legacy/tree/rhododendron/rhododendronGeometry.ts?raw';
import rosaMaterialsSource from '../assets/legacy/tree/rosa/rosaMaterials.ts?raw';
import rosaShapeProfileSource from '../assets/legacy/tree/rosa/rosaShapeProfile.ts?raw';
import rosaGeometrySource from '../assets/legacy/tree/rosa/rosaGeometry.ts?raw';
import syringaMaterialsSource from '../assets/legacy/tree/syringa/syringaMaterials.ts?raw';
import syringaShapeProfileSource from '../assets/legacy/tree/syringa/syringaShapeProfile.ts?raw';
import syringaGeometrySource from '../assets/legacy/tree/syringa/syringaGeometry.ts?raw';
import viburnumMaterialsSource from '../assets/legacy/tree/viburnum/viburnumMaterials.ts?raw';
import viburnumShapeProfileSource from '../assets/legacy/tree/viburnum/viburnumShapeProfile.ts?raw';
import viburnumGeometrySource from '../assets/legacy/tree/viburnum/viburnumGeometry.ts?raw';
// 草本地被批 7 资产（第四批迁移）：Materials/ShapeProfile + Geometry——七物种
// 材质均 import 几何侧冻结 v 域/卡宽常量，Geometry 全部在闭包内（同灌木批）。
// Task 5a 迁移第四文件：萱草/麦冬冻结卡域常量单源下沉 materialDomains.ts
// （miscanthus/zephyranthes 阶段 1 同型），两属材质改经该文件消费——
// materialDomains 随批增列；两属 Geometry 沿批次四既有清单保留（2026-11-19
// 主代理裁定的成文例外，非本任务回收面）。
import irisMaterialsSource from '../assets/legacy/tree/iris/irisMaterials.ts?raw';
import irisShapeProfileSource from '../assets/legacy/tree/iris/irisShapeProfile.ts?raw';
import irisGeometrySource from '../assets/legacy/tree/iris/irisGeometry.ts?raw';
import hemerocallisMaterialsSource from '../assets/legacy/tree/hemerocallis/hemerocallisMaterials.ts?raw';
import hemerocallisShapeProfileSource from '../assets/legacy/tree/hemerocallis/hemerocallisShapeProfile.ts?raw';
import hemerocallisGeometrySource from '../assets/legacy/tree/hemerocallis/hemerocallisGeometry.ts?raw';
import hemerocallisMaterialDomainsSource from '../assets/legacy/tree/hemerocallis/materialDomains.ts?raw';
import ophiopogonMaterialsSource from '../assets/legacy/tree/ophiopogon/ophiopogonMaterials.ts?raw';
import ophiopogonShapeProfileSource from '../assets/legacy/tree/ophiopogon/ophiopogonShapeProfile.ts?raw';
import ophiopogonGeometrySource from '../assets/legacy/tree/ophiopogon/ophiopogonGeometry.ts?raw';
import ophiopogonMaterialDomainsSource from '../assets/legacy/tree/ophiopogon/materialDomains.ts?raw';
import hostaMaterialsSource from '../assets/legacy/tree/hosta/hostaMaterials.ts?raw';
import hostaShapeProfileSource from '../assets/legacy/tree/hosta/hostaShapeProfile.ts?raw';
import hostaGeometrySource from '../assets/legacy/tree/hosta/hostaGeometry.ts?raw';
import hylotelephiumMaterialsSource from '../assets/legacy/tree/hylotelephium/hylotelephiumMaterials.ts?raw';
import hylotelephiumShapeProfileSource from '../assets/legacy/tree/hylotelephium/hylotelephiumShapeProfile.ts?raw';
import hylotelephiumGeometrySource from '../assets/legacy/tree/hylotelephium/hylotelephiumGeometry.ts?raw';
import coreopsisMaterialsSource from '../assets/legacy/tree/coreopsis/coreopsisMaterials.ts?raw';
import coreopsisShapeProfileSource from '../assets/legacy/tree/coreopsis/coreopsisShapeProfile.ts?raw';
import coreopsisGeometrySource from '../assets/legacy/tree/coreopsis/coreopsisGeometry.ts?raw';
import cosmosMaterialsSource from '../assets/legacy/tree/cosmos/cosmosMaterials.ts?raw';
import cosmosShapeProfileSource from '../assets/legacy/tree/cosmos/cosmosShapeProfile.ts?raw';
import cosmosGeometrySource from '../assets/legacy/tree/cosmos/cosmosGeometry.ts?raw';
// 花境园景批 4 资产（第五批迁移）：单件资产入口（材质随 build 一体产出——
// 树桩批同型在材质闭包内）+ 建筑件契约 pergolaShapeProfile（四件 type-only
// import——ZIP 源码工程重编译需要，随批打包；纯接口零运行时值）。
import gardenBridgeAssetSource from '../assets/legacy/garden/asset_garden_bridge.asset.ts?raw';
import gardenPavilionAssetSource from '../assets/legacy/garden/asset_garden_pavilion.asset.ts?raw';
import gardenRockAssetSource from '../assets/legacy/garden/asset_garden_rock.asset.ts?raw';
import gardenWallAssetSource from '../assets/legacy/garden/asset_garden_wall.asset.ts?raw';
import pergolaShapeProfileSource from '../assets/legacy/architecture/pergolaShapeProfile.ts?raw';
// 车辆批 5 资产（第六批迁移）：单件资产入口在材质闭包内（园景批同型）+
// 车辆域共享件 vehicleLoft（几何纯函数——资产入口 import 消费）与
// vehicleShapeProfile（四资产 type-only import 的解析面——纯接口零运行时值）。
import sedanAssetSource from '../assets/legacy/vehicle/asset_sedan.asset.ts?raw';
import suvAssetSource from '../assets/legacy/vehicle/asset_suv.asset.ts?raw';
import truckAssetSource from '../assets/legacy/vehicle/asset_truck.asset.ts?raw';
import shuttleAssetSource from '../assets/legacy/vehicle/asset_shuttle.asset.ts?raw';
import bicycleAssetSource from '../assets/legacy/vehicle/asset_bicycle.asset.ts?raw';
import vehicleLoftSource from '../assets/legacy/vehicle/vehicleLoft.ts?raw';
import vehicleShapeProfileSource from '../assets/legacy/vehicle/vehicleShapeProfile.ts?raw';
// 人物批 3 资产（人物车辆批人物半批）：单件资产入口在材质闭包内（车辆批同型）
// + people/ 共享生成器五件（peopleConfigs/peopleBodyGeometry/peopleMaterials
// 为入口直接 import；peopleSkeleton 为 peopleBodyGeometry import、
// peopleShapeProfile 为三者 type-only import 的解析面——纯契约零运行时值）。
import peopleStandingAssetSource from '../assets/legacy/people/asset_people_standing.asset.ts?raw';
import peopleWalkingAssetSource from '../assets/legacy/people/asset_people_walking.asset.ts?raw';
import peopleWorkerAssetSource from '../assets/legacy/people/asset_people_worker.asset.ts?raw';
import peopleConfigsSource from '../assets/legacy/people/peopleConfigs.ts?raw';
import peopleBodyGeometrySource from '../assets/legacy/people/peopleBodyGeometry.ts?raw';
import peopleMaterialsSource from '../assets/legacy/people/peopleMaterials.ts?raw';
import peopleSkeletonSource from '../assets/legacy/people/peopleSkeleton.ts?raw';
import peopleShapeProfileSource from '../assets/legacy/people/peopleShapeProfile.ts?raw';
// 设施市政批 18 资产（第七批迁移）：单件资产入口在材质闭包内（车辆/人物批
// 同型）+ 设施域共享件 mergePartsByMaterial（14 资产入口 import 的部件合并
// 工具）；facilityMaterials/facilityGlsl 阶段 1 已随草本批入清单（本批复用，
// 底材与 GLSL 配方单源不重复打包）。
import bikeRackAssetSource from '../assets/legacy/facility/asset_bike_rack.asset.ts?raw';
import bollardAssetSource from '../assets/legacy/facility/asset_bollard.asset.ts?raw';
import cctvCameraAssetSource from '../assets/legacy/facility/asset_cctv_camera.asset.ts?raw';
import evChargerAssetSource from '../assets/legacy/facility/asset_ev_charger.asset.ts?raw';
import leisureTableAssetSource from '../assets/legacy/facility/asset_leisure_table.asset.ts?raw';
import manholeAssetSource from '../assets/legacy/facility/asset_manhole.asset.ts?raw';
import parasolAssetSource from '../assets/legacy/facility/asset_parasol.asset.ts?raw';
import pedestrianBarrierAssetSource from '../assets/legacy/facility/asset_pedestrian_barrier.asset.ts?raw';
import planterAssetSource from '../assets/legacy/facility/asset_planter.asset.ts?raw';
import roadBarrierAssetSource from '../assets/legacy/facility/asset_road_barrier.asset.ts?raw';
import speedbumpAssetSource from '../assets/legacy/facility/asset_speedbump.asset.ts?raw';
import trafficconeAssetSource from '../assets/legacy/facility/asset_trafficcone.asset.ts?raw';
import wheelstopAssetSource from '../assets/legacy/facility/asset_wheelstop.asset.ts?raw';
import hydrantAssetSource from '../assets/legacy/facility/hydrant.asset.ts?raw';
import parkbenchAssetSource from '../assets/legacy/facility/parkbench.asset.ts?raw';
import signpostAssetSource from '../assets/legacy/facility/signpost.asset.ts?raw';
import streetlampAssetSource from '../assets/legacy/facility/streetlamp.asset.ts?raw';
import trashbinAssetSource from '../assets/legacy/facility/trashbin.asset.ts?raw';
import facilityMergePartsSource from '../assets/legacy/facility/mergePartsByMaterial.ts?raw';
// 项目底座内部模块：颜色换算 ← 纹理集 ← 地面材质 ← groundPaving（场地铺装小样）／projectTerrain ←
// projectBase；projectBase 另取 atmosphereProfile 的常量，并直接 import 大气库与地理库的类（模板依赖里有）。
// 城市街区：city ← cityLayout（布点表的常量，零 import），projectTerrain 的铺装也取 cityLayout 的常量。
// 缺任一项查看器工程即无法构建。projectBase（取校验函数与类型）与模板 snapshotLoader（取校验函数）另取
// 地面预设单源 domain/groundPreset（零依赖叶子，与 materialRole 同例，不携带设计源）。
import projectColorSource from '../runtime/projectColor.ts?raw';
import groundTexturesSource from '../runtime/groundTextures.ts?raw';
import groundMaterialSource from '../runtime/groundMaterial.ts?raw';
import groundPavingSource from '../runtime/groundPaving.ts?raw';
import projectCityLayoutSource from '../runtime/projectCityLayout.ts?raw';
import projectCitySource from '../runtime/projectCity.ts?raw';
import projectTerrainSource from '../runtime/projectTerrain.ts?raw';
import projectBaseSource from '../runtime/projectBase.ts?raw';
import domainGroundPresetSource from '../domain/groundPreset.ts?raw';
import threeResourcesSource from '../runtime/threeResources.ts?raw';
// 项目大气（天空、云、空气透视、远场收敛、色调映射）：形态规则（零 import）← 数据文件地址 ← 渲染模块，
// 只依赖 three、四个渲染库与闭包内的兄弟模块。数据文件不在 ZIP 里：查看器工程 npm ci 之后由自己的
// Vite 别名从包里取。
import atmosphereProfileSource from '../runtime/atmosphereProfile.ts?raw';
import atmosphereAssetsSource from '../runtime/atmosphereAssets.ts?raw';
import projectAtmosphereSource from '../runtime/projectAtmosphere.ts?raw';
// Task 3 Step 7：快照 v2 分块 LOD 运行时（查看器按同一策略组块、切档与裁剪）。
// 仅依赖 three 与 src/assets（ZIP 内既有闭包），不 import 编辑器 domain/instancing。
import viewerChunksSource from './viewerChunks.ts?raw';

const RAW_SOURCES: Record<string, string> = {
  'src/assets/materialRegistry.ts': materialRegistrySource,
  'src/assets/building/officeMaterials.ts': officeMaterialsSource,
  'src/assets/building/officePresets.ts': officePresetsSource,
  'src/domain/materialRole.ts': domainMaterialRoleSource,
  'src/assets/materialClock.ts': materialClockSource,
  'src/assets/types.ts': assetsTypesSource,
  'src/assets/legacy/core/random.ts': legacyRandomSource,
  'src/assets/legacy/materials/facilityGlsl.ts': facilityGlslSource,
  'src/assets/legacy/tree/treeFadeDither.ts': treeFadeDitherSource,
  'src/assets/legacy/tree/herb/herbShapeProfile.ts': herbShapeProfileSource,
  'src/assets/legacy/tree/miscanthus/miscanthusMaterials.ts': miscanthusMaterialsSource,
  'src/assets/legacy/tree/miscanthus/miscanthusShapeProfile.ts': miscanthusShapeProfileSource,
  'src/assets/legacy/tree/miscanthus/materialDomains.ts': miscanthusMaterialDomainsSource,
  'src/assets/legacy/tree/zephyranthes/zephyranthesMaterials.ts': zephyranthesMaterialsSource,
  'src/assets/legacy/tree/zephyranthes/zephyranthesShapeProfile.ts': zephyranthesShapeProfileSource,
  'src/assets/legacy/tree/zephyranthes/materialDomains.ts': zephyranthesMaterialDomainsSource,
  'src/assets/legacy/tree/camphor/camphorMaterials.ts': camphorMaterialsSource,
  'src/assets/legacy/tree/bamboo/bambooShapeProfile.ts': bambooShapeProfileSource,
  'src/assets/legacy/tree/moso/mosoMaterials.ts': mosoMaterialsSource,
  'src/assets/legacy/tree/moso/mosoShapeProfile.ts': mosoShapeProfileSource,
  'src/assets/legacy/tree/nigra/nigraMaterials.ts': nigraMaterialsSource,
  'src/assets/legacy/tree/nigra/nigraShapeProfile.ts': nigraShapeProfileSource,
  'src/assets/legacy/tree/multiplex/multiplexMaterials.ts': multiplexMaterialsSource,
  'src/assets/legacy/tree/multiplex/multiplexShapeProfile.ts': multiplexShapeProfileSource,
  'src/assets/legacy/tree/propinqua/propinquaMaterials.ts': propinquaMaterialsSource,
  'src/assets/legacy/tree/propinqua/propinquaShapeProfile.ts': propinquaShapeProfileSource,
  'src/assets/legacy/tree/ventricosa/ventricosaMaterials.ts': ventricosaMaterialsSource,
  'src/assets/legacy/tree/ventricosa/ventricosaShapeProfile.ts': ventricosaShapeProfileSource,
  'src/assets/legacy/tree/fortunei/fortuneiMaterials.ts': fortuneiMaterialsSource,
  'src/assets/legacy/tree/fortunei/fortuneiShapeProfile.ts': fortuneiShapeProfileSource,
  'src/assets/legacy/shapeFamily.ts': shapeFamilySource,
  'src/assets/legacy/materials/facilityMaterials.ts': facilityMaterialsSource,
  'src/assets/legacy/tree/broadleaf/broadleafShapeProfile.ts': broadleafShapeProfileSource,
  'src/assets/legacy/tree/conifer/coniferShapeProfile.ts': coniferShapeProfileSource,
  'src/assets/legacy/tree/stump/asset_tree_stump.asset.ts': treeStumpAssetSource,
  'src/assets/legacy/tree/tree3a/tree3aMaterials.ts': tree3aMaterialsSource,
  'src/assets/legacy/tree/tree3a/tree3aShapeProfile.ts': tree3aShapeProfileSource,
  'src/assets/legacy/tree/bischofia/bischofiaMaterials.ts': bischofiaMaterialsSource,
  'src/assets/legacy/tree/bischofia/bischofiaShapeProfile.ts': bischofiaShapeProfileSource,
  'src/assets/legacy/tree/bungeana/bungeanaMaterials.ts': bungeanaMaterialsSource,
  'src/assets/legacy/tree/bungeana/bungeanaShapeProfile.ts': bungeanaShapeProfileSource,
  'src/assets/legacy/tree/cedrus/cedrusMaterials.ts': cedrusMaterialsSource,
  'src/assets/legacy/tree/cedrus/cedrusShapeProfile.ts': cedrusShapeProfileSource,
  'src/assets/legacy/tree/celtis/celtisMaterials.ts': celtisMaterialsSource,
  'src/assets/legacy/tree/celtis/celtisShapeProfile.ts': celtisShapeProfileSource,
  'src/assets/legacy/tree/cerasifera/cerasiferaMaterials.ts': cerasiferaMaterialsSource,
  'src/assets/legacy/tree/cerasifera/cerasiferaShapeProfile.ts': cerasiferaShapeProfileSource,
  'src/assets/legacy/tree/fraxinus/fraxinusMaterials.ts': fraxinusMaterialsSource,
  'src/assets/legacy/tree/fraxinus/fraxinusShapeProfile.ts': fraxinusShapeProfileSource,
  'src/assets/legacy/tree/ginkgo/ginkgoMaterials.ts': ginkgoMaterialsSource,
  'src/assets/legacy/tree/ginkgo/ginkgoShapeProfile.ts': ginkgoShapeProfileSource,
  'src/assets/legacy/tree/juniperus/juniperusMaterials.ts': juniperusMaterialsSource,
  'src/assets/legacy/tree/juniperus/juniperusShapeProfile.ts': juniperusShapeProfileSource,
  'src/assets/legacy/tree/kaizuka/kaizukaMaterials.ts': kaizukaMaterialsSource,
  'src/assets/legacy/tree/kaizuka/kaizukaShapeProfile.ts': kaizukaShapeProfileSource,
  'src/assets/legacy/tree/koelreuteria/koelreuteriaMaterials.ts': koelreuteriaMaterialsSource,
  'src/assets/legacy/tree/koelreuteria/koelreuteriaShapeProfile.ts': koelreuteriaShapeProfileSource,
  'src/assets/legacy/tree/lagerstroemia/lagerstroemiaMaterials.ts': lagerstroemiaMaterialsSource,
  'src/assets/legacy/tree/lagerstroemia/lagerstroemiaShapeProfile.ts': lagerstroemiaShapeProfileSource,
  'src/assets/legacy/tree/ligustrum/ligustrumMaterials.ts': ligustrumMaterialsSource,
  'src/assets/legacy/tree/ligustrum/ligustrumShapeProfile.ts': ligustrumShapeProfileSource,
  'src/assets/legacy/tree/metasequoia/metasequoiaMaterials.ts': metasequoiaMaterialsSource,
  'src/assets/legacy/tree/metasequoia/metasequoiaShapeProfile.ts': metasequoiaShapeProfileSource,
  'src/assets/legacy/tree/micromalus/micromalusMaterials.ts': micromalusMaterialsSource,
  'src/assets/legacy/tree/micromalus/micromalusShapeProfile.ts': micromalusShapeProfileSource,
  'src/assets/legacy/tree/mume/mumeMaterials.ts': mumeMaterialsSource,
  'src/assets/legacy/tree/mume/mumeShapeProfile.ts': mumeShapeProfileSource,
  'src/assets/legacy/tree/osmanthus/osmanthusMaterials.ts': osmanthusMaterialsSource,
  'src/assets/legacy/tree/osmanthus/osmanthusShapeProfile.ts': osmanthusShapeProfileSource,
  'src/assets/legacy/tree/persica/persicaMaterials.ts': persicaMaterialsSource,
  'src/assets/legacy/tree/persica/persicaShapeProfile.ts': persicaShapeProfileSource,
  'src/assets/legacy/tree/platanus/platanusMaterials.ts': platanusMaterialsSource,
  'src/assets/legacy/tree/platanus/platanusShapeProfile.ts': platanusShapeProfileSource,
  'src/assets/legacy/tree/salix/salixMaterials.ts': salixMaterialsSource,
  'src/assets/legacy/tree/salix/salixShapeProfile.ts': salixShapeProfileSource,
  'src/assets/legacy/tree/sophora/sophoraMaterials.ts': sophoraMaterialsSource,
  'src/assets/legacy/tree/sophora/sophoraShapeProfile.ts': sophoraShapeProfileSource,
  'src/assets/legacy/tree/spectabilis/spectabilisMaterials.ts': spectabilisMaterialsSource,
  'src/assets/legacy/tree/spectabilis/spectabilisShapeProfile.ts': spectabilisShapeProfileSource,
  'src/assets/legacy/tree/triadica/triadicaMaterials.ts': triadicaMaterialsSource,
  'src/assets/legacy/tree/triadica/triadicaShapeProfile.ts': triadicaShapeProfileSource,
  'src/assets/legacy/tree/yedoensis/yedoensisMaterials.ts': yedoensisMaterialsSource,
  'src/assets/legacy/tree/yedoensis/yedoensisShapeProfile.ts': yedoensisShapeProfileSource,
  'src/assets/legacy/tree/zelkova/zelkovaMaterials.ts': zelkovaMaterialsSource,
  'src/assets/legacy/tree/zelkova/zelkovaShapeProfile.ts': zelkovaShapeProfileSource,
  // 灌木批 12 资产（第三批迁移）：闭包同上注——euonymus Geometry 不在闭包内。
  'src/assets/legacy/tree/shrub/shrubShapeProfile.ts': shrubShapeProfileSource,
  'src/assets/legacy/tree/shared/treeGeometryMath.ts': sharedTreeGeometryMathSource,
  'src/assets/legacy/tree/shared/barkEmit.ts': sharedBarkEmitSource,
  'src/assets/legacy/tree/shared/barkRelief.ts': sharedBarkReliefSource,
  'src/assets/legacy/tree/shared/cardEmit.ts': sharedCardEmitSource,
  'src/assets/legacy/tree/camellia/camelliaMaterials.ts': camelliaMaterialsSource,
  'src/assets/legacy/tree/camellia/camelliaShapeProfile.ts': camelliaShapeProfileSource,
  'src/assets/legacy/tree/camellia/camelliaGeometry.ts': camelliaGeometrySource,
  'src/assets/legacy/tree/cercis/cercisMaterials.ts': cercisMaterialsSource,
  'src/assets/legacy/tree/cercis/cercisShapeProfile.ts': cercisShapeProfileSource,
  'src/assets/legacy/tree/cercis/cercisGeometry.ts': cercisGeometrySource,
  'src/assets/legacy/tree/euonymus/euonymusMaterials.ts': euonymusMaterialsSource,
  'src/assets/legacy/tree/euonymus/euonymusShapeProfile.ts': euonymusShapeProfileSource,
  'src/assets/legacy/tree/euonymus/materialDomains.ts': euonymusMaterialDomainsSource,
  'src/assets/legacy/tree/gardenia/gardeniaMaterials.ts': gardeniaMaterialsSource,
  'src/assets/legacy/tree/gardenia/gardeniaShapeProfile.ts': gardeniaShapeProfileSource,
  'src/assets/legacy/tree/gardenia/gardeniaGeometry.ts': gardeniaGeometrySource,
  'src/assets/legacy/tree/hibiscus/hibiscusMaterials.ts': hibiscusMaterialsSource,
  'src/assets/legacy/tree/hibiscus/hibiscusShapeProfile.ts': hibiscusShapeProfileSource,
  'src/assets/legacy/tree/hibiscus/hibiscusGeometry.ts': hibiscusGeometrySource,
  'src/assets/legacy/tree/nandina/nandinaMaterials.ts': nandinaMaterialsSource,
  'src/assets/legacy/tree/nandina/nandinaShapeProfile.ts': nandinaShapeProfileSource,
  'src/assets/legacy/tree/nandina/nandinaGeometry.ts': nandinaGeometrySource,
  'src/assets/legacy/tree/nerium/neriumMaterials.ts': neriumMaterialsSource,
  'src/assets/legacy/tree/nerium/neriumShapeProfile.ts': neriumShapeProfileSource,
  'src/assets/legacy/tree/nerium/neriumGeometry.ts': neriumGeometrySource,
  'src/assets/legacy/tree/pittosporum/pittosporumMaterials.ts': pittosporumMaterialsSource,
  'src/assets/legacy/tree/pittosporum/pittosporumShapeProfile.ts': pittosporumShapeProfileSource,
  'src/assets/legacy/tree/pittosporum/pittosporumGeometry.ts': pittosporumGeometrySource,
  'src/assets/legacy/tree/rhododendron/rhododendronMaterials.ts': rhododendronMaterialsSource,
  'src/assets/legacy/tree/rhododendron/rhododendronShapeProfile.ts': rhododendronShapeProfileSource,
  'src/assets/legacy/tree/rhododendron/rhododendronGeometry.ts': rhododendronGeometrySource,
  'src/assets/legacy/tree/rosa/rosaMaterials.ts': rosaMaterialsSource,
  'src/assets/legacy/tree/rosa/rosaShapeProfile.ts': rosaShapeProfileSource,
  'src/assets/legacy/tree/rosa/rosaGeometry.ts': rosaGeometrySource,
  'src/assets/legacy/tree/syringa/syringaMaterials.ts': syringaMaterialsSource,
  'src/assets/legacy/tree/syringa/syringaShapeProfile.ts': syringaShapeProfileSource,
  'src/assets/legacy/tree/syringa/syringaGeometry.ts': syringaGeometrySource,
  'src/assets/legacy/tree/viburnum/viburnumMaterials.ts': viburnumMaterialsSource,
  'src/assets/legacy/tree/viburnum/viburnumShapeProfile.ts': viburnumShapeProfileSource,
  'src/assets/legacy/tree/viburnum/viburnumGeometry.ts': viburnumGeometrySource,
  // 草本地被批 7 资产（第四批迁移）：Materials/ShapeProfile——七物种材质均
  // import 几何侧冻结 v 域/卡宽常量（旧区「几何单源、材质消费禁双写」纪律），
  // 故 Geometry 全部在闭包内须打包（灌木批同款例外通道）。Task 5a：萱草/麦冬
  // 常量单源下沉 materialDomains.ts（阶段 1 同型增列），材质改经该文件消费；
  // 两属 Geometry 沿既有清单保留（成文例外裁定面，非本任务回收面）。
  'src/assets/legacy/tree/iris/irisMaterials.ts': irisMaterialsSource,
  'src/assets/legacy/tree/iris/irisShapeProfile.ts': irisShapeProfileSource,
  'src/assets/legacy/tree/iris/irisGeometry.ts': irisGeometrySource,
  'src/assets/legacy/tree/hemerocallis/hemerocallisMaterials.ts': hemerocallisMaterialsSource,
  'src/assets/legacy/tree/hemerocallis/hemerocallisShapeProfile.ts': hemerocallisShapeProfileSource,
  'src/assets/legacy/tree/hemerocallis/hemerocallisGeometry.ts': hemerocallisGeometrySource,
  'src/assets/legacy/tree/hemerocallis/materialDomains.ts': hemerocallisMaterialDomainsSource,
  'src/assets/legacy/tree/ophiopogon/ophiopogonMaterials.ts': ophiopogonMaterialsSource,
  'src/assets/legacy/tree/ophiopogon/ophiopogonShapeProfile.ts': ophiopogonShapeProfileSource,
  'src/assets/legacy/tree/ophiopogon/ophiopogonGeometry.ts': ophiopogonGeometrySource,
  'src/assets/legacy/tree/ophiopogon/materialDomains.ts': ophiopogonMaterialDomainsSource,
  'src/assets/legacy/tree/hosta/hostaMaterials.ts': hostaMaterialsSource,
  'src/assets/legacy/tree/hosta/hostaShapeProfile.ts': hostaShapeProfileSource,
  'src/assets/legacy/tree/hosta/hostaGeometry.ts': hostaGeometrySource,
  'src/assets/legacy/tree/hylotelephium/hylotelephiumMaterials.ts': hylotelephiumMaterialsSource,
  'src/assets/legacy/tree/hylotelephium/hylotelephiumShapeProfile.ts': hylotelephiumShapeProfileSource,
  'src/assets/legacy/tree/hylotelephium/hylotelephiumGeometry.ts': hylotelephiumGeometrySource,
  'src/assets/legacy/tree/coreopsis/coreopsisMaterials.ts': coreopsisMaterialsSource,
  'src/assets/legacy/tree/coreopsis/coreopsisShapeProfile.ts': coreopsisShapeProfileSource,
  'src/assets/legacy/tree/coreopsis/coreopsisGeometry.ts': coreopsisGeometrySource,
  'src/assets/legacy/tree/cosmos/cosmosMaterials.ts': cosmosMaterialsSource,
  'src/assets/legacy/tree/cosmos/cosmosShapeProfile.ts': cosmosShapeProfileSource,
  'src/assets/legacy/tree/cosmos/cosmosGeometry.ts': cosmosGeometrySource,
  // 花境园景批 4 资产（第五批迁移）：单件资产入口在材质闭包内（树桩批同型）
  // + 建筑件契约 pergolaShapeProfile（四件 type-only import 的解析面——
  // 纯接口零运行时值，Vite 构建期擦除，ZIP 源码工程重编译需要）。
  'src/assets/legacy/garden/asset_garden_bridge.asset.ts': gardenBridgeAssetSource,
  'src/assets/legacy/garden/asset_garden_pavilion.asset.ts': gardenPavilionAssetSource,
  'src/assets/legacy/garden/asset_garden_rock.asset.ts': gardenRockAssetSource,
  'src/assets/legacy/garden/asset_garden_wall.asset.ts': gardenWallAssetSource,
  'src/assets/legacy/architecture/pergolaShapeProfile.ts': pergolaShapeProfileSource,
  // 车辆批 5 资产（第六批迁移）：单件资产入口在材质闭包内（园景批同型）；
  // vehicleLoft/vehicleShapeProfile 为资产入口的直接 import 依赖（值 + 类型）。
  'src/assets/legacy/vehicle/asset_sedan.asset.ts': sedanAssetSource,
  'src/assets/legacy/vehicle/asset_suv.asset.ts': suvAssetSource,
  'src/assets/legacy/vehicle/asset_truck.asset.ts': truckAssetSource,
  'src/assets/legacy/vehicle/asset_shuttle.asset.ts': shuttleAssetSource,
  'src/assets/legacy/vehicle/asset_bicycle.asset.ts': bicycleAssetSource,
  'src/assets/legacy/vehicle/vehicleLoft.ts': vehicleLoftSource,
  'src/assets/legacy/vehicle/vehicleShapeProfile.ts': vehicleShapeProfileSource,
  // 人物批 3 资产（人物车辆批人物半批）：单件资产入口在材质闭包内（车辆批
  // 同型）；people/ 共享生成器五件为入口与材质工厂的直接/传递 import 依赖。
  'src/assets/legacy/people/asset_people_standing.asset.ts': peopleStandingAssetSource,
  'src/assets/legacy/people/asset_people_walking.asset.ts': peopleWalkingAssetSource,
  'src/assets/legacy/people/asset_people_worker.asset.ts': peopleWorkerAssetSource,
  'src/assets/legacy/people/peopleConfigs.ts': peopleConfigsSource,
  'src/assets/legacy/people/peopleBodyGeometry.ts': peopleBodyGeometrySource,
  'src/assets/legacy/people/peopleMaterials.ts': peopleMaterialsSource,
  'src/assets/legacy/people/peopleSkeleton.ts': peopleSkeletonSource,
  'src/assets/legacy/people/peopleShapeProfile.ts': peopleShapeProfileSource,
  // 设施市政批 18 资产（第七批迁移，车辆/人物批同型）：单件资产入口 + 共享件
  // mergePartsByMaterial（facilityMaterials/facilityGlsl 阶段 1 已在清单）。
  'src/assets/legacy/facility/asset_bike_rack.asset.ts': bikeRackAssetSource,
  'src/assets/legacy/facility/asset_bollard.asset.ts': bollardAssetSource,
  'src/assets/legacy/facility/asset_cctv_camera.asset.ts': cctvCameraAssetSource,
  'src/assets/legacy/facility/asset_ev_charger.asset.ts': evChargerAssetSource,
  'src/assets/legacy/facility/asset_leisure_table.asset.ts': leisureTableAssetSource,
  'src/assets/legacy/facility/asset_manhole.asset.ts': manholeAssetSource,
  'src/assets/legacy/facility/asset_parasol.asset.ts': parasolAssetSource,
  'src/assets/legacy/facility/asset_pedestrian_barrier.asset.ts': pedestrianBarrierAssetSource,
  'src/assets/legacy/facility/asset_planter.asset.ts': planterAssetSource,
  'src/assets/legacy/facility/asset_road_barrier.asset.ts': roadBarrierAssetSource,
  'src/assets/legacy/facility/asset_speedbump.asset.ts': speedbumpAssetSource,
  'src/assets/legacy/facility/asset_trafficcone.asset.ts': trafficconeAssetSource,
  'src/assets/legacy/facility/asset_wheelstop.asset.ts': wheelstopAssetSource,
  'src/assets/legacy/facility/hydrant.asset.ts': hydrantAssetSource,
  'src/assets/legacy/facility/parkbench.asset.ts': parkbenchAssetSource,
  'src/assets/legacy/facility/signpost.asset.ts': signpostAssetSource,
  'src/assets/legacy/facility/streetlamp.asset.ts': streetlampAssetSource,
  'src/assets/legacy/facility/trashbin.asset.ts': trashbinAssetSource,
  'src/assets/legacy/facility/mergePartsByMaterial.ts': facilityMergePartsSource,
  'src/runtime/projectColor.ts': projectColorSource,
  'src/runtime/groundTextures.ts': groundTexturesSource,
  'src/runtime/groundMaterial.ts': groundMaterialSource,
  'src/runtime/groundPaving.ts': groundPavingSource,
  'src/runtime/projectCityLayout.ts': projectCityLayoutSource,
  'src/runtime/projectCity.ts': projectCitySource,
  'src/runtime/projectTerrain.ts': projectTerrainSource,
  'src/runtime/projectBase.ts': projectBaseSource,
  'src/domain/groundPreset.ts': domainGroundPresetSource,
  'src/runtime/threeResources.ts': threeResourcesSource,
  'src/runtime/atmosphereProfile.ts': atmosphereProfileSource,
  'src/runtime/atmosphereAssets.ts': atmosphereAssetsSource,
  'src/runtime/projectAtmosphere.ts': projectAtmosphereSource,
  'src/snapshot/viewerChunks.ts': viewerChunksSource,
};

/** 模板必需文件：缺失即说明模板目录被破坏，导出必须失败而不是生成坏工程。 */
const REQUIRED_TEMPLATE_FILES = [
  'package.json',
  'package-lock.json',
  'index.html',
  'vite.config.ts',
  'tsconfig.json',
  'src/main.ts',
  'src/viewer.ts',
  'src/snapshotLoader.ts',
];

/** glob 条目过滤：排除 node_modules/、dist/、public/ 与测试产物目录。 */
const EXCLUDED_SEGMENTS = new Set(['node_modules', 'dist', 'test-results', 'coverage', '__snapshots__', '.cache']);

function templateZipPath(globKey: string): string | null {
  const match = globKey.match(/^(?:\.\.\/)+viewer-template\/(.+)$/);
  if (!match) return null;
  const relative = match[1]!;
  const segments = relative.split('/');
  if (segments.some((segment) => EXCLUDED_SEGMENTS.has(segment))) return null;
  return relative;
}

/** 导出暂停原因聚合（具体 owner 与原因，计划 Task 12 Step 2）。 */
export function assertExportReady(project: ParkProject, cache: SnapshotCacheSource): void {
  const generation = useEditorStore.getState().generation;
  const problems: string[] = [];

  for (const [key, state] of Object.entries(generation)) {
    if (state.status === 'pending') problems.push(`${key} 正在生成`);
    else if (state.status === 'failed') {
      problems.push(`${key} 生成失败${state.message ? `：${state.message}` : ''}`);
    }
  }

  // stale：项目对象当前应有生成结果但缓存缺失（画面对应旧源）。
  // 区域侧按注册表判定（Task 4 撤花坛专用分支）：已注册类别且预设齐全才
  // 期待生成结果，未注册类别本就无生成、不构成导出阻塞。
  const expectedOwners: OwnerRef[] = [
    ...project.regions
      .filter((region) => isRegionBuildable(region.category) && region.preset !== null)
      .map((region) => ({ kind: 'region' as const, id: region.id })),
    // 道路按连通分量逐网络期待生成结果（Task 9）：owner id＝成员 ID 排序确定性推导。
    ...partitionRoadNetworks(project.paths)
      .map((component) => ({
        kind: 'path-network' as const,
        id: roadNetworkOwnerId(component.map((path) => path.id)),
      })),
    ...project.assets.map((asset) => ({ kind: 'asset' as const, id: asset.id })),
  ];
  for (const owner of expectedOwners) {
    if (!cache.get(owner)) {
      problems.push(`${owner.kind}:${owner.id} 画面已过期（尚无生成结果）`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`导出暂停：${problems.join('；')}`);
  }
}

/** 导出下载名：`${项目名}-viewer.zip`，清理各平台非法文件名字符。 */
export function viewerZipFileName(projectName: string): string {
  const stem = projectName.replace(/[\\/:*?"<>|]/g, '_').trim() || '未命名园区';
  return `${stem}-viewer.zip`;
}

/**
 * 构建独立查看器 ZIP 源码项目。顺序固定：
 * captureInitialCamera（把当前视口固化进设计源，manifest 初始相机即导出时视口）
 * → await recoveryService.flush（pending 恢复点立即落盘）
 * → assertExportReady（pending/failed/stale 生成即抛错，不产生 ZIP）
 * → 从接受后的最新 store 调 buildSnapshot。
 */
export async function buildViewerZip(project: ParkProject, cache: SnapshotCacheSource): Promise<Uint8Array> {
  captureInitialCamera();
  await recoveryService.flush();
  assertExportReady(project, cache);

  // captureInitialCamera 可能刚提交 set-camera 命令：store 中已是最新项目，
  // 一律以 store 为准（与传入引用相同时两者本就是同一对象——Task 13 删除
  // 恒等冗余三元，等价性由既有 viewerZip 测试守卫）。
  const snapshot = buildSnapshot(useEditorStore.getState().project, cache);

  const encoder = new TextEncoder();
  const files: Record<string, Uint8Array> = {};

  for (const [globKey, source] of Object.entries(templateSources)) {
    const zipPath = templateZipPath(globKey);
    if (zipPath !== null) files[zipPath] = encoder.encode(source);
  }
  for (const required of REQUIRED_TEMPLATE_FILES) {
    if (!files[required]) throw new Error(`查看器模板缺少必需文件：viewer-template/${required}`);
  }
  for (const [zipPath, source] of Object.entries(RAW_SOURCES)) {
    files[zipPath] = encoder.encode(source);
  }

  files['public/snapshot/manifest.json'] = encoder.encode(snapshot.manifest);
  for (const [name, data] of Object.entries(snapshot.files)) {
    files[`public/snapshot/${name}`] = data;
  }

  // 每条记录固定 mtime：逐字节确定导出（见 FIXED_ZIP_MTIME 注释）。
  const fixedEntries: Zippable = {};
  for (const [name, data] of Object.entries(files)) {
    fixedEntries[name] = [data, { level: 6, mtime: FIXED_ZIP_MTIME }];
  }
  return zipSync(fixedEntries);
}

/** 导出 ZIP 内全部记录的固定 mtime（DOS 纪元 1980-01-01T00:00:00Z）。
 *  fflate 默认把每条记录的时间写为 Date.now()（DOS 2 秒粒度），两次导出跨时间界
 *  即「长度相等、字节不同」——固定时间戳保证同一输入逐字节确定（Task 13 回归）。 */
const FIXED_ZIP_MTIME = new Date(Date.UTC(1980, 0, 1, 0, 0, 0));

/** UI 辅助：读取当前运行时缓存（Viewport 挂载时注册）。 */
export function currentExportCache(): SnapshotCacheSource | null {
  return getEditorRuntime()?.cache ?? null;
}
