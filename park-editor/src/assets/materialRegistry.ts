import * as THREE from 'three';
import type { ProceduralAssetId, ProceduralLevel } from './types';
import { buildMiscanthusMaterials } from './legacy/tree/miscanthus/miscanthusMaterials';
import { buildZephyranthesMaterials } from './legacy/tree/zephyranthes/zephyranthesMaterials';
import {
  createCamphorBarkMaterial,
  createCamphorLeafDepthMaterial,
  createCamphorLeafMaterial,
} from './legacy/tree/camphor/camphorMaterials';
import { createMosoMaterials } from './legacy/tree/moso/mosoMaterials';
import { MOSO_SLOT0_PROFILE } from './legacy/tree/moso/mosoShapeProfile';
import type { MosoCardPresetId } from './legacy/tree/moso/mosoShapeProfile';
import { createNigraMaterials } from './legacy/tree/nigra/nigraMaterials';
import { NIGRA_SLOT0_PROFILE } from './legacy/tree/nigra/nigraShapeProfile';
import type { NigraCardPresetId } from './legacy/tree/nigra/nigraShapeProfile';
import { createMultiplexMaterials } from './legacy/tree/multiplex/multiplexMaterials';
import { MULTIPLEX_SLOT0_PROFILE } from './legacy/tree/multiplex/multiplexShapeProfile';
import type { MultiplexCardPresetId } from './legacy/tree/multiplex/multiplexShapeProfile';
import { createPropinquaMaterials } from './legacy/tree/propinqua/propinquaMaterials';
import { PROPINQUA_SLOT0_PROFILE } from './legacy/tree/propinqua/propinquaShapeProfile';
import type { PropinquaCardPresetId } from './legacy/tree/propinqua/propinquaShapeProfile';
import { createVentricosaMaterials } from './legacy/tree/ventricosa/ventricosaMaterials';
import { VENTRICOSA_SLOT0_PROFILE } from './legacy/tree/ventricosa/ventricosaShapeProfile';
import type { VentricosaCardPresetId } from './legacy/tree/ventricosa/ventricosaShapeProfile';
import { createFortuneiMaterials } from './legacy/tree/fortunei/fortuneiMaterials';
import { FORTUNEI_SLOT0_PROFILE } from './legacy/tree/fortunei/fortuneiShapeProfile';
import type { FortuneiCardPresetId } from './legacy/tree/fortunei/fortuneiShapeProfile';
import { createTree3aBarkMaterial, createTree3aLeafDepthMaterial, createTree3aLeafMaterial } from './legacy/tree/tree3a/tree3aMaterials';
import { createBischofiaBarkMaterial, createBischofiaLeafDepthMaterial, createBischofiaLeafMaterial } from './legacy/tree/bischofia/bischofiaMaterials';
import { createBungeanaBarkMaterial, createBungeanaNeedleDepthMaterial, createBungeanaNeedleMaterial } from './legacy/tree/bungeana/bungeanaMaterials';
import { createCedrusBarkMaterial, createCedrusNeedleDepthMaterial, createCedrusNeedleMaterial } from './legacy/tree/cedrus/cedrusMaterials';
import { createCeltisBarkMaterial, createCeltisLeafDepthMaterial, createCeltisLeafMaterial } from './legacy/tree/celtis/celtisMaterials';
import { createCerasiferaBarkMaterial, createCerasiferaCanopyDepthMaterial, createCerasiferaCanopyMaterial } from './legacy/tree/cerasifera/cerasiferaMaterials';
import { createFraxinusBarkMaterial, createFraxinusLeafDepthMaterial, createFraxinusLeafMaterial } from './legacy/tree/fraxinus/fraxinusMaterials';
import { createGinkgoBarkMaterial, createGinkgoLeafDepthMaterial, createGinkgoLeafMaterial } from './legacy/tree/ginkgo/ginkgoMaterials';
import { createJuniperusBarkMaterial, createJuniperusNeedleDepthMaterial, createJuniperusNeedleMaterial } from './legacy/tree/juniperus/juniperusMaterials';
import { createKaizukaBarkMaterial, createKaizukaNeedleDepthMaterial, createKaizukaNeedleMaterial } from './legacy/tree/kaizuka/kaizukaMaterials';
import { createKoelreuteriaBarkMaterial, createKoelreuteriaLeafDepthMaterial, createKoelreuteriaLeafMaterial } from './legacy/tree/koelreuteria/koelreuteriaMaterials';
import { createLagerstroemiaBarkMaterial, createLagerstroemiaCanopyDepthMaterial, createLagerstroemiaCanopyMaterial } from './legacy/tree/lagerstroemia/lagerstroemiaMaterials';
import { createLigustrumBarkMaterial, createLigustrumLeafDepthMaterial, createLigustrumLeafMaterial } from './legacy/tree/ligustrum/ligustrumMaterials';
import { createMetasequoiaBarkMaterial, createMetasequoiaNeedleDepthMaterial, createMetasequoiaNeedleMaterial } from './legacy/tree/metasequoia/metasequoiaMaterials';
import { createMicromalusBarkMaterial, createMicromalusCanopyDepthMaterial, createMicromalusCanopyMaterial } from './legacy/tree/micromalus/micromalusMaterials';
import { createMumeBarkMaterial, createMumeCanopyDepthMaterial, createMumeCanopyMaterial } from './legacy/tree/mume/mumeMaterials';
import { createOsmanthusBarkMaterial, createOsmanthusCanopyDepthMaterial, createOsmanthusCanopyMaterial } from './legacy/tree/osmanthus/osmanthusMaterials';
import { createPersicaBarkMaterial, createPersicaCanopyDepthMaterial, createPersicaCanopyMaterial } from './legacy/tree/persica/persicaMaterials';
import { createPlatanusBarkMaterial, createPlatanusLeafDepthMaterial, createPlatanusLeafMaterial } from './legacy/tree/platanus/platanusMaterials';
import { createSalixBarkMaterial, createSalixLeafDepthMaterial, createSalixLeafMaterial } from './legacy/tree/salix/salixMaterials';
import { createSophoraBarkMaterial, createSophoraLeafDepthMaterial, createSophoraLeafMaterial } from './legacy/tree/sophora/sophoraMaterials';
import { createSpectabilisBarkMaterial, createSpectabilisCanopyDepthMaterial, createSpectabilisCanopyMaterial } from './legacy/tree/spectabilis/spectabilisMaterials';
import { build as buildTreeStump } from './legacy/tree/stump/asset_tree_stump.asset';
import { buildCamelliaMaterials } from './legacy/tree/camellia/camelliaMaterials';
import { buildCercisMaterials } from './legacy/tree/cercis/cercisMaterials';
import { buildEuonymusMaterials } from './legacy/tree/euonymus/euonymusMaterials';
import { buildGardeniaMaterials } from './legacy/tree/gardenia/gardeniaMaterials';
import { buildHibiscusMaterials } from './legacy/tree/hibiscus/hibiscusMaterials';
import { buildNandinaMaterials } from './legacy/tree/nandina/nandinaMaterials';
import { buildNeriumMaterials } from './legacy/tree/nerium/neriumMaterials';
import { buildPittosporumMaterials } from './legacy/tree/pittosporum/pittosporumMaterials';
import { buildRhododendronMaterials } from './legacy/tree/rhododendron/rhododendronMaterials';
import { buildRosaMaterials } from './legacy/tree/rosa/rosaMaterials';
import { buildSyringaMaterials } from './legacy/tree/syringa/syringaMaterials';
import { buildViburnumMaterials } from './legacy/tree/viburnum/viburnumMaterials';
// ── 草本地被 7 资产（薄适配第四批）：三件套 { scape; canopy; canopyDepth }
// （miscanthus/zephyranthes 同构）；preset 经 herbPreset 校验归一后透传，
// level 三档透传——旧区 buildXMaterials(level, preset) 冻结签名零偏离。
import { buildIrisMaterials } from './legacy/tree/iris/irisMaterials';
import { buildHemerocallisMaterials } from './legacy/tree/hemerocallis/hemerocallisMaterials';
import { buildOphiopogonMaterials } from './legacy/tree/ophiopogon/ophiopogonMaterials';
import { buildHostaMaterials } from './legacy/tree/hosta/hostaMaterials';
import { buildHylotelephiumMaterials } from './legacy/tree/hylotelephium/hylotelephiumMaterials';
import { buildCoreopsisMaterials } from './legacy/tree/coreopsis/coreopsisMaterials';
import { buildCosmosMaterials } from './legacy/tree/cosmos/cosmosMaterials';
// ── 花境园景 4 资产（薄适配第五批）：旧区单件材质随 build 一体产出（树桩批
// 同型——主线程调旧 build 取 material，geometry 即弃）；组序与几何 groups 对位
// bridge [桥身, 栏杆] / pavilion [瓦面, 木构, 宝顶] / wall [墙面, 横带]，rock
// 单值材质无分组；无深度材质（旧区 InstanceSource.depthMaterial 未声明）。
import { build as buildGardenBridge } from './legacy/garden/asset_garden_bridge.asset';
import { build as buildGardenPavilion } from './legacy/garden/asset_garden_pavilion.asset';
import { build as buildGardenRock } from './legacy/garden/asset_garden_rock.asset';
import { build as buildGardenWall } from './legacy/garden/asset_garden_wall.asset';
// ── 车辆 5 资产（薄适配第六批）：旧区单件材质随 build 一体产出（花境园景批
// 同型——主线程调旧 build 取 material，geometry 即弃）；组序与几何 groups 对位
// sedan/suv/truck 8 组、shuttle 9 组、bicycle 5 组（显式材质分区）；无深度材质
// （旧区 InstanceSource.depthMaterial 未声明——单件小物走标准深度）。
import { build as buildSedan } from './legacy/vehicle/asset_sedan.asset';
import { build as buildSuv } from './legacy/vehicle/asset_suv.asset';
import { build as buildTruck } from './legacy/vehicle/asset_truck.asset';
import { build as buildShuttle } from './legacy/vehicle/asset_shuttle.asset';
import { build as buildBicycle } from './legacy/vehicle/asset_bicycle.asset';
// ── 人物 3 资产（人物车辆批人物半批）：旧区单件材质随 build 一体产出（车辆
// 五件同型——主线程调旧 build 取 material，geometry 即弃）；组序与几何 groups
// 对位 standing/walking casual 5 组、worker 6 组（反光条第 5 层——共享
// people/ 生成器分层表）；无深度材质（旧区 InstanceSource.depthMaterial 未声明）。
import { build as buildPeopleStanding } from './legacy/people/asset_people_standing.asset';
import { build as buildPeopleWalking } from './legacy/people/asset_people_walking.asset';
import { build as buildPeopleWorker } from './legacy/people/asset_people_worker.asset';
// ── 设施市政 18 资产（薄适配第七批）：旧区单件材质随 build 一体产出（车辆/
// 人物批同型——主线程调旧 build 取 material，geometry 即弃）；组序与几何 groups
// 对位（mergePartsByMaterial 压缩组段资产 + mergeGeometries(parts, true) 逐部件
// 分组资产；manhole/pedestrian_barrier 单值材质 = 几何侧归一后的单一全区间
// 组）；无深度材质（旧区 InstanceSource.depthMaterial 未声明——单件小物走
// 标准深度）。15 件旧 build() 零形参（level/preset 无消费面照旧不传）；三件
// build(params?) 透传 level/preset（路灯两档同配方 / 伞·锥色卡随卡变）。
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
// ── 中国大城市写字楼 4 资产（新区原创批，2026-12-03）：材质组序对位几何
// groups——glass_tower/ribbed/band 2 组（幕墙玻璃 shader + solid 伴材）、
// podium_complex 3 组（塔身玻璃 + 裙楼石材玻璃带 + solid）；preset 卡位域经
// officePresets 单源 parser 校验（undefined 归一 default、未知卡显式报错，
// bambooPreset 同型）；level 三档透传（四轮 LOD 连续性：竖纹塔 low 档 facade
// 以 uFinPaint 把翼板画在立面，其余资产三档同材质；分格细节由 shader 按屏幕
// 足迹淡出）。
import {
  createOfficeBandBlockMaterials,
  createOfficeGlassTowerMaterials,
  createOfficePodiumComplexMaterials,
  createOfficeRibbedTowerMaterials,
} from './building/officeMaterials';
import {
  parseOfficeBandBlockPreset,
  parseOfficeGlassTowerPreset,
  parseOfficePodiumComplexPreset,
  parseOfficeRibbedTowerPreset,
} from './building/officePresets';
import { createTriadicaBarkMaterial, createTriadicaLeafDepthMaterial, createTriadicaLeafMaterial } from './legacy/tree/triadica/triadicaMaterials';
import { createYedoensisBarkMaterial, createYedoensisCanopyDepthMaterial, createYedoensisCanopyMaterial } from './legacy/tree/yedoensis/yedoensisMaterials';
import { createZelkovaBarkMaterial, createZelkovaLeafDepthMaterial, createZelkovaLeafMaterial } from './legacy/tree/zelkova/zelkovaMaterials';
import { materialClock } from './materialClock';
import { hashString } from './legacy/core/random';
import { morphSeedOf } from './legacy/shapeFamily';
// 材质角色单源（Task 4，2026-11-20 裁定）：本文件会被原样打入查看器导出 ZIP，
// 故从 ZIP 闭包可携带的零依赖叶子模块消费（domain/generation.ts re-export 同一
// 定义，见 src/domain/materialRole.ts 头注）。
import { MATERIAL_ROLES, type MaterialRole } from '../domain/materialRole';

export interface ArtifactMaterialDescriptor {
  id: string;
  role: MaterialRole;
  assetId?: ProceduralAssetId;
  preset?: string;
  level?: ProceduralLevel;
}

export interface ArtifactMaterials {
  materials: THREE.Material[];
  depthMaterial?: THREE.Material;
  dispose(): void;
}

function herbPreset(preset: string | undefined): 'default' | 'foliage' {
  if (preset === undefined || preset === 'default') return 'default';
  if (preset === 'foliage') return 'foliage';
  throw new Error(`Unsupported plant material preset: ${preset}`);
}

function camphorPreset(preset: string | undefined): 'default' {
  if (preset === undefined || preset === 'default') return 'default';
  throw new Error(`Unsupported camphor material preset: ${preset}`);
}

/**
 * 竹族材质侧 preset 校验（卡位域与 geometryRegistry.bambooPresetParser 同源
 * 逐条一致）：undefined 归一 default；未知卡位显式报错。竹族材质工厂签名
 * createXMaterials(profile, level, preset) 的 profile 形参在六个物种三件套
 * 工厂内均为 `_profile` 未消费（全部取模块级 SLOT0 常量——旧区源码事实），
 * 故此处传各物种 SLOT0_PROFILE 与旧区 build() 逐位等价。
 */
function bambooPreset<T extends string>(preset: string | undefined, species: string, allowed: readonly T[]): T {
  const value = preset ?? 'default';
  if ((allowed as readonly string[]).includes(value)) return value as T;
  throw new Error(`Unsupported ${species} material preset: ${preset}`);
}

/**
 * 灌木批材质侧 preset 校验（卡位域与 geometryRegistry 灌木 parser 及 catalog
 * 条目 presets 清单同源逐条一致）：undefined 归一 default；未知卡位显式报错。
 * 灌木材质工厂签名 buildXMaterials(level, preset?) 的 preset 形参为宽容
 * string（旧区源码事实——工厂读侧未知/缺省回退 default），此处先按卡位域
 * 校验再透传，与旧区 build() 直传 params.preset 的行为一致。
 */
function shrubPreset<T extends string>(preset: string | undefined, species: string, allowed: readonly T[]): T {
  const value = preset ?? 'default';
  if ((allowed as readonly string[]).includes(value)) return value as T;
  throw new Error(`Unsupported ${species} material preset: ${preset}`);
}

interface SolidNoiseOptions {
  baseColor: [number, number, number];
  colorNoise: number;
  roughness: number;
  roughnessNoise: number;
  bumpScale: number;
  repeat: number;
  side?: THREE.Side;
}

/** seed 驱动的 64×64 噪波 MeshStandardMaterial：颜色/粗糙度/凹凸共享同一确定性噪声场。 */
function createSolidNoiseMaterial(seed: number, options: SolidNoiseOptions): {
  material: THREE.MeshStandardMaterial;
  dispose(): void;
} {
  const size = 64;
  const colorData = new Uint8Array(size * size * 4);
  const rawData = new Uint8Array(size * size * 4);
  let state = seed >>> 0;
  for (let i = 0; i < size * size; i += 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const n = (state / 4294967296 - 0.5) * 2;
    const [r, g, b] = options.baseColor;
    colorData[i * 4] = THREE.MathUtils.clamp(r + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 1] = THREE.MathUtils.clamp(g + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 2] = THREE.MathUtils.clamp(b + n * options.colorNoise, 0, 255);
    colorData[i * 4 + 3] = 255;
    // 粗糙度/凹凸纹理读 green 通道，写入同一噪声值。
    const roughness = THREE.MathUtils.clamp(
      (options.roughness + n * options.roughnessNoise) * 255, 0, 255,
    );
    rawData[i * 4 + 1] = roughness;
    rawData[i * 4 + 3] = 255;
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const dataTexture = new THREE.DataTexture(rawData, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, dataTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(options.repeat, options.repeat);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  dataTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    roughnessMap: dataTexture,
    bumpMap: dataTexture,
    bumpScale: options.bumpScale,
    roughness: 1,
    side: options.side ?? THREE.FrontSide,
  });
  return {
    material,
    dispose: () => {
      colorTexture.dispose();
      dataTexture.dispose();
      material.dispose();
    },
  };
}

function createSoilMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const seed = hashString(descriptor.id);
  const top = createSolidNoiseMaterial(seed, {
    baseColor: [74, 58, 42], colorNoise: 16, roughness: 0.94, roughnessNoise: 0.05,
    bumpScale: 0.02, repeat: 2,
  });
  // 侧面稍暗（土体背光面），与顶面共享噪声族但取独立流。
  const side = createSolidNoiseMaterial(seed ^ 0x9e3779b9, {
    baseColor: [58, 45, 33], colorNoise: 14, roughness: 0.96, roughnessNoise: 0.05,
    bumpScale: 0.015, repeat: 2, side: THREE.DoubleSide,
  });
  const materials: THREE.Material[] = [top.material, side.material];
  return {
    materials,
    dispose: () => {
      top.dispose();
      side.dispose();
    },
  };
}

/**
 * 花坛边缘材质两分支（Task 5 formal-bed）：`formal-bed`＝硬质石缘（规则花坛
 * 硬质收边——阶段 1 遗留「0.08m 不可辨」两方案截图对比后定档＝加高方案
 * 〔flowerbed.FORMAL_BORDER_HEIGHT 0.12→0.20〕，石色保持中灰原调：加对比
 * 方案（浅花岗岩）在明亮草地背景外侧被稀释，加高方案四面连续可辨且不依赖
 * 相邻色语境，对比记档见 docs/acceptance/stage2/task-5b.md）；缺省/
 * `natural-mixed`＝土缘（自然混植的土体收边，与种植土同族暗棕）。
 */
function createBorderMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  if (descriptor.preset === 'formal-bed') {
    const granite = createSolidNoiseMaterial(hashString(descriptor.id), {
      baseColor: [138, 134, 126], colorNoise: 20, roughness: 0.86, roughnessNoise: 0.08,
      bumpScale: 0.008, repeat: 0.5,
    });
    return { materials: [granite.material], dispose: granite.dispose };
  }
  const earth = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [104, 84, 58], colorNoise: 14, roughness: 0.95, roughnessNoise: 0.06,
    bumpScale: 0.02, repeat: 0.8,
  });
  return { materials: [earth.material], dispose: earth.dispose };
}

/** 透水砖纹理周期：0.4m = 两行 200×100 砖错缝铺设（UV 以世界米为单位）。 */
const PAVER_TEXTURE_PERIOD_M = 0.4;

/**
 * 程序生成的透水砖纹理（色图 + 高度图）：256×256 代表 0.4m×0.4m 区域，
 * 每 0.1m 一行砖、相邻行错缝半块，砖缝 8mm 深色进纹理。
 * ShapeGeometry 的 UV 即世界米坐标，repeat = 1/周期 换算成每米砖数。
 */
function createPavingMaterials(): ArtifactMaterials {
  const size = 256;
  const periodPx = size; // 一张纹理 = 一个 0.4m 周期。
  const brickHeightPx = periodPx / 4; // 每行 0.1m。
  const brickLengthPx = periodPx / 2; // 每块 0.2m。
  const gapPx = Math.max(2, Math.round(periodPx * (0.008 / PAVER_TEXTURE_PERIOD_M))); // 8mm 缝。
  const colorData = new Uint8Array(size * size * 4);
  const heightData = new Uint8Array(size * size * 4);
  let state = 0x5f3a_71c4;
  const noiseAt = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296 - 0.5;
  };
  for (let y = 0; y < size; y += 1) {
    const row = Math.floor(y / brickHeightPx);
    const rowStart = row * brickHeightPx;
    const yInBrick = y - rowStart;
    const inGapRow = yInBrick < gapPx || yInBrick >= brickHeightPx;
    // 相邻行错缝半块。
    const offset = row % 2 === 0 ? 0 : brickLengthPx / 2;
    for (let x = 0; x < size; x += 1) {
      const shifted = (x + offset) % brickLengthPx;
      const inGap = inGapRow || shifted < gapPx;
      const noise = noiseAt() * 10;
      const index = (y * size + x) * 4;
      if (inGap) {
        // 砖缝：深灰 + 高度低。
        colorData[index] = 62 + noise * 0.4;
        colorData[index + 1] = 60 + noise * 0.4;
        colorData[index + 2] = 57 + noise * 0.4;
        heightData[index + 1] = 40;
      } else {
        // 砖面：暖灰红透水砖 + 逐像素噪波。
        colorData[index] = 186 + noise;
        colorData[index + 1] = 172 + noise;
        colorData[index + 2] = 155 + noise;
        heightData[index + 1] = 235 + noise * 0.5;
      }
      colorData[index + 3] = 255;
      heightData[index + 3] = 255;
    }
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const heightTexture = new THREE.DataTexture(heightData, size, size, THREE.RGBAFormat);
  const repeat = 1 / PAVER_TEXTURE_PERIOD_M;
  for (const texture of [colorTexture, heightTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeat, repeat);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  heightTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    bumpMap: heightTexture,
    bumpScale: 0.012,
    roughness: 0.92,
  });
  return {
    materials: [material],
    dispose: () => {
      colorTexture.dispose();
      heightTexture.dispose();
      material.dispose();
    },
  };
}

function createCurbMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const concrete = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [168, 164, 155], colorNoise: 14, roughness: 0.88, roughnessNoise: 0.06,
    bumpScale: 0.006, repeat: 0.8,
  });
  return {
    materials: [concrete.material],
    dispose: concrete.dispose,
  };
}

// ── 广场铺装四预设（Task 5）：格线入 shader、UV 按世界坐标 ──────────────────
// 铺装面几何自带世界米 UV（ShapeGeometry），分格/砖缝/表面轻微变化在片元
// shader 内程序化绘制（计划 Task 5 Step 3「铺装分格用几何＋材质双承载」）。
// 道路铺装（preset 缺省）保持阶段 1 DataTexture 透水砖路径，不走本分支。

/** 广场铺装预设 id（与 editorStore REGION_PRESET_CATALOG plaza 预设一致）。 */
export type PlazaPresetId = 'concrete' | 'permeable-brick' | 'stone' | 'asphalt';

/** 单一分格参数（长度均米；stagger＝隔行错缝比例，0＝齐缝、0.5＝半格错缝）。 */
export interface PlazaPavingParams {
  /** 分格宽（列向，世界 X）。 */
  cellX: number;
  /** 分格高（行向，世界 Y）。 */
  cellY: number;
  /** 缝宽（m）。 */
  joint: number;
  /** 隔行错缝比例（0 | 0.5）。 */
  stagger: 0 | 0.5;
  /** 基色（sRGB 0–255）。 */
  baseColor: [number, number, number];
  /** 逐格明度差幅度（轻微表面变化①，0–1）。 */
  cellTint: number;
  /** 细噪波幅度（轻微表面变化②，0–1）。 */
  fineNoise: number;
  roughness: number;
  /** 无格（沥青）：只保留细噪波，不画缝。 */
  gridless: boolean;
}

/** 四预设分格参数单源（Task 5）：混凝土大格 / 透水砖小格错缝 / 石材错缝 / 沥青无格。 */
export const PLAZA_PAVING_PARAMS: Record<PlazaPresetId, PlazaPavingParams> = {
  // 混凝土大格：3m 分格（大板伸缩缝），无错缝，冷灰基色。
  concrete: {
    cellX: 3, cellY: 3, joint: 0.012, stagger: 0,
    baseColor: [158, 156, 150], cellTint: 0.05, fineNoise: 0.04,
    roughness: 0.9, gridless: false,
  },
  // 透水砖小格：200×100 标准砖、隔行半砖错缝、8mm 砖缝，暖灰红（与道路铺装同族）。
  'permeable-brick': {
    cellX: 0.2, cellY: 0.1, joint: 0.008, stagger: 0.5,
    baseColor: [182, 168, 150], cellTint: 0.08, fineNoise: 0.05,
    roughness: 0.92, gridless: false,
  },
  // 石材错缝：600×300 板、隔行半板错缝、10mm 板缝，冷灰花岗岩。
  stone: {
    cellX: 0.6, cellY: 0.3, joint: 0.01, stagger: 0.5,
    baseColor: [148, 144, 136], cellTint: 0.1, fineNoise: 0.05,
    roughness: 0.82, gridless: false,
  },
  // 沥青无格：不画缝，深灰细粒噪波（骨料斑点）。
  asphalt: {
    cellX: 1, cellY: 1, joint: 0, stagger: 0,
    baseColor: [74, 74, 76], cellTint: 0, fineNoise: 0.1,
    roughness: 0.96, gridless: true,
  },
};

/** 广场铺装 uniforms（材质 userData.plazaPattern 同引用，编译期注入 shader）。 */
interface PlazaPatternUniforms {
  uCellSize: { value: THREE.Vector2 };
  uJoint: { value: number };
  uStagger: { value: number };
  uGridOn: { value: number };
  uBaseColor: { value: THREE.Color };
  uJointColor: { value: THREE.Color };
  uCellTint: { value: number };
  uFineNoise: { value: number };
  uSeed: { value: number };
}

/**
 * 广场铺装 shader 材质（Task 5）：`vUv`＝世界米（几何 UV 即设计坐标），分格/
 * 砖缝/逐格明度差/细噪波全部在片元 shader 绘制；`USE_UV` define 强制开启
 * vUv varying（无贴图时 three 默认不编 UV）。程序缓存键按预设互异。
 */
function createPlazaPavingMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const preset = (descriptor.preset ?? 'concrete') as PlazaPresetId;
  const params = PLAZA_PAVING_PARAMS[preset] ?? PLAZA_PAVING_PARAMS.concrete;
  return createPatternPavingMaterials(descriptor, params, 'plaza-paving', 'plazaPattern');
}

// ── 道路铺装表面（Task 6）：四预设路面＋车行双侧人行道，同一分格 shader ───────
// 道路几何 UV 同为世界米（ShapeGeometry）；表面 id 与 generation/roadPresets
// 的 surfacePreset/sidewalk.surfacePreset 逐字一致（单测交叉锁定；广场预设
// id 域与道路 id 域不相交——路由按成员判定，互不抢占）。

/** 道路铺装表面 id（透水砖步行/混凝土步行/沥青车行/混凝土车行/人行道）。 */
export type RoadSurfaceId =
  | 'permeable-paver'
  | 'concrete-pedestrian'
  | 'asphalt-vehicle'
  | 'concrete-vehicle'
  | 'road-sidewalk';

/** 道路表面分格参数单源（Task 6）：与广场共用 PlazaPavingParams 形状。 */
export const ROAD_PAVING_PARAMS: Record<RoadSurfaceId, PlazaPavingParams> = {
  // 透水砖步行：200×100 标准砖隔行半砖错缝、8mm 缝——与阶段 1 透水砖同族暖灰红。
  'permeable-paver': {
    cellX: 0.2, cellY: 0.1, joint: 0.008, stagger: 0.5,
    baseColor: [186, 172, 155], cellTint: 0.08, fineNoise: 0.05,
    roughness: 0.92, gridless: false,
  },
  // 混凝土步行：1.5m 分格（人行板伸缩缝）、无错缝、偏亮冷灰（轻量铺装读向）。
  'concrete-pedestrian': {
    cellX: 1.5, cellY: 1.5, joint: 0.01, stagger: 0,
    baseColor: [170, 167, 159], cellTint: 0.05, fineNoise: 0.04,
    roughness: 0.9, gridless: false,
  },
  // 沥青车行：无格深灰细粒（骨料斑点），高粗糙度。
  'asphalt-vehicle': {
    cellX: 1, cellY: 1, joint: 0, stagger: 0,
    baseColor: [72, 72, 74], cellTint: 0, fineNoise: 0.12,
    roughness: 0.96, gridless: true,
  },
  // 混凝土车行：3m 大格伸缩缝、无错缝、较步行版更深的中灰（重载铺装读向）。
  'concrete-vehicle': {
    cellX: 3, cellY: 3, joint: 0.012, stagger: 0,
    baseColor: [150, 148, 142], cellTint: 0.06, fineNoise: 0.05,
    roughness: 0.9, gridless: false,
  },
  // 车行双侧人行道：300×150 小板隔行半板错缝、浅冷灰（与路面明显区分）。
  'road-sidewalk': {
    cellX: 0.3, cellY: 0.15, joint: 0.01, stagger: 0.5,
    baseColor: [178, 174, 164], cellTint: 0.07, fineNoise: 0.04,
    roughness: 0.9, gridless: false,
  },
};

/** 道路铺装 shader 材质（Task 6）：广场同款分格 builder，uniforms 挂 roadPattern。 */
function createRoadPavingMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const surface = (descriptor.preset ?? 'permeable-paver') as RoadSurfaceId;
  const params = ROAD_PAVING_PARAMS[surface] ?? ROAD_PAVING_PARAMS['permeable-paver'];
  return createPatternPavingMaterials(descriptor, params, `road-paving`, 'roadPattern');
}

// ── 停车场表面与标线（Task 11） ─────────────────────────────────────────────

/** 停车场铺装预设 id（与 editorStore REGION_PRESET_CATALOG parking 预设一致）。 */
export type ParkingPresetId = 'asphalt-marked' | 'paving-only';

/**
 * 停车场铺装分格参数单源（Task 11）：沥青划线＝车行沥青同族深灰无格；
 * 仅铺装＝素铺装（无标线读向下略提亮的中性面）。
 */
export const PARKING_PAVING_PARAMS: Record<ParkingPresetId, PlazaPavingParams> = {
  'asphalt-marked': {
    cellX: 1, cellY: 1, joint: 0, stagger: 0,
    baseColor: [72, 72, 74], cellTint: 0, fineNoise: 0.12,
    roughness: 0.96, gridless: true,
  },
  'paving-only': {
    cellX: 1, cellY: 1, joint: 0, stagger: 0,
    baseColor: [88, 88, 90], cellTint: 0, fineNoise: 0.1,
    roughness: 0.95, gridless: true,
  },
};

/** 停车场铺装 shader 材质：分格共用 builder，uniforms 挂 parkingPattern。 */
function createParkingPavingMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const preset = (descriptor.preset ?? 'asphalt-marked') as ParkingPresetId;
  const params = PARKING_PAVING_PARAMS[preset] ?? PARKING_PAVING_PARAMS['asphalt-marked'];
  return createPatternPavingMaterials(descriptor, params, 'parking-paving', 'parkingPattern');
}

/**
 * 停车标线材质（Task 11，role 单源扩 parkingMark）：白色路漆细条——近白基色
 * ＋轻微噪波（磨损读向），比路面略光滑（漆面）。标线噪声由几何侧 seed 扰动
 * 承载（线长 ±2cm），材质侧仅 hashString(descriptor.id) 恒定颗粒。
 */
function createParkingMarkMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const paint = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [236, 236, 230], colorNoise: 6, roughness: 0.66, roughnessNoise: 0.04,
    bumpScale: 0.002, repeat: 1.6,
  });
  return {
    materials: [paint.material],
    dispose: paint.dispose,
  };
}

/** 分格铺装 shader 共用 builder（广场/道路两表面族，Task 6 起共用）。 */
function createPatternPavingMaterials(
  descriptor: ArtifactMaterialDescriptor,
  params: PlazaPavingParams,
  cacheKeyPrefix: string,
  userDataKey: string,
): ArtifactMaterials {
  // 基色按本注册表既定 sRGB 约定消费（重门评审处置①）：DataTexture 路径靠
  // texture.colorSpace=SRGBColorSpace 采样转换，本 shader 路径无贴图——经
  // Color.setRGB(…, SRGBColorSpace) 显式 sRGB→linear（数值构造器直写线性
  // 分量不转换，直用会系统性偏亮失真）。
  const baseColor = new THREE.Color().setRGB(
    params.baseColor[0]! / 255,
    params.baseColor[1]! / 255,
    params.baseColor[2]! / 255,
    THREE.SRGBColorSpace,
  );
  // 缝色＝基色线性值压暗（阴影缝读向）。
  const jointColor = baseColor.clone().multiplyScalar(0.5);
  const uniforms: PlazaPatternUniforms = {
    uCellSize: { value: new THREE.Vector2(params.cellX, params.cellY) },
    uJoint: { value: params.joint },
    uStagger: { value: params.stagger },
    uGridOn: { value: params.gridless ? 0 : 1 },
    uBaseColor: { value: baseColor },
    uJointColor: { value: jointColor },
    uCellTint: { value: params.cellTint },
    uFineNoise: { value: params.fineNoise },
    uSeed: { value: (hashString(descriptor.id) % 1000) / 10 },
  };
  const material = new THREE.MeshStandardMaterial({ roughness: params.roughness, metalness: 0 });
  material.defines = { USE_UV: '' };
  material.userData[userDataKey] = uniforms;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>
      // ── 广场铺装分格 uniforms（Task 5：格线入 shader，UV＝世界坐标）──
      uniform vec2 uCellSize;
      uniform float uJoint;
      uniform float uStagger;
      uniform float uGridOn;
      uniform vec3 uBaseColor;
      uniform vec3 uJointColor;
      uniform float uCellTint;
      uniform float uFineNoise;
      uniform float uSeed;`,
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      {
        vec3 plazaCol = uBaseColor;
        if (uGridOn > 0.5) {
          float row = floor(vUv.y / uCellSize.y);
          float shift = uStagger * mod(row, 2.0) * uCellSize.x;
          vec2 cellUv = vec2(vUv.x + shift, vUv.y) / uCellSize;
          vec2 cellIdx = floor(cellUv);
          vec2 inCell = fract(cellUv);
          // 到最近格边的距离（米）＋屏幕导数抗锯齿。
          vec2 edgeMeters = min(inCell, 1.0 - inCell) * uCellSize;
          float edgeDist = min(edgeMeters.x, edgeMeters.y);
          float aa = fwidth(edgeDist) * 1.5 + 1e-5;
          float joint = 1.0 - smoothstep(uJoint * 0.5, uJoint * 0.5 + aa, edgeDist);
          // 逐格明度差（轻微表面变化①）：格索引哈希。
          float cellHash = fract(sin(dot(cellIdx + uSeed, vec2(12.9898, 78.233))) * 43758.5453);
          plazaCol *= 1.0 + (cellHash - 0.5) * uCellTint;
          plazaCol = mix(plazaCol, uJointColor, joint);
        }
        // 细噪波（轻微表面变化②）：高频格点哈希（沥青骨料斑点/表面风化）。
        float fineH = fract(sin(dot(floor(vUv * 24.0), vec2(127.1, 311.7)) + uSeed) * 43758.5453);
        plazaCol *= 1.0 + (fineH - 0.5) * uFineNoise;
        diffuseColor.rgb *= plazaCol;
      }`,
    );
  };
  material.customProgramCacheKey = () => `${cacheKeyPrefix}:${descriptor.preset ?? 'default'}`;
  return {
    materials: [material],
    dispose: () => material.dispose(),
  };
}

/** 草地两预设的草纹配方（Task 4）：色基/草纹强度/粗糙度/纹理周期差异。 */
interface GrassPalette {
  baseColor: [number, number, number];
  bladeContrast: number;
  patchNoise: number;
  roughness: number;
  roughnessNoise: number;
  bumpScale: number;
  repeat: number;
}
const GRASS_PALETTES: Record<'maintained-lawn' | 'natural-meadow', GrassPalette> = {
  // 养护草坪：均匀深绿、细密草纹（高频周期）、低噪声。
  'maintained-lawn': {
    baseColor: [92, 128, 58], bladeContrast: 13, patchNoise: 9,
    roughness: 0.92, roughnessNoise: 0.05, bumpScale: 0.02, repeat: 2.2,
  },
  // 自然草地：黄绿混杂、粗草纹块斑（低频）、高粗糙度噪声。
  'natural-meadow': {
    baseColor: [117, 123, 63], bladeContrast: 24, patchNoise: 18,
    roughness: 0.96, roughnessNoise: 0.1, bumpScale: 0.035, repeat: 1.1,
  },
};

/**
 * 程序化草纹材质（Task 4）：色图＋粗糙度/凹凸图共用同一「草叶条带＋斑块」
 * 噪声场——条带沿纹理 V 向拉长（草叶读向），斑块低频混色；seed 由描述符 id
 * 派生（同 artifact 恒定）。
 */
function createGrassMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const palette = descriptor.preset === 'natural-meadow'
    ? GRASS_PALETTES['natural-meadow']
    : GRASS_PALETTES['maintained-lawn'];
  const size = 128;
  const colorData = new Uint8Array(size * size * 4);
  const rawData = new Uint8Array(size * size * 4);
  let state = hashString(descriptor.id) >>> 0;
  const noiseAt = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296 - 0.5;
  };
  // 草叶条带：列向（V）拉长的低频条带；斑块：低频场再混一层。
  const stripes: number[] = [];
  const patches: number[] = [];
  for (let column = 0; column < size; column += 1) stripes.push(noiseAt() * 2);
  for (let patchIndex = 0; patchIndex < 16; patchIndex += 1) patches.push(noiseAt() * 2);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const stripe = stripes[x % size]!;
      const patch = patches[(Math.floor(y / 32) * 4 + Math.floor(x / 32)) % 16]!;
      const fine = noiseAt();
      const value = stripe * 0.55 + patch * 0.3 + fine * 0.5;
      const [r, g, b] = palette.baseColor;
      const index = (y * size + x) * 4;
      colorData[index] = THREE.MathUtils.clamp(r + value * palette.bladeContrast, 0, 255);
      colorData[index + 1] = THREE.MathUtils.clamp(g + value * palette.bladeContrast * 1.1, 0, 255);
      colorData[index + 2] = THREE.MathUtils.clamp(b + value * palette.patchNoise * 0.5, 0, 255);
      colorData[index + 3] = 255;
      rawData[index + 1] = THREE.MathUtils.clamp(
        (palette.roughness + value * palette.roughnessNoise) * 255, 0, 255,
      );
      rawData[index + 3] = 255;
    }
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const dataTexture = new THREE.DataTexture(rawData, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, dataTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(palette.repeat, palette.repeat);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  dataTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    roughnessMap: dataTexture,
    bumpMap: dataTexture,
    bumpScale: palette.bumpScale,
    roughness: 1,
  });
  return {
    materials: [material],
    dispose: () => {
      colorTexture.dispose();
      dataTexture.dispose();
      material.dispose();
    },
  };
}

/**
 * 半透明水面材质（Task 4）：蓝绿水色＋低粗糙度镜面反射感；「轻微水波噪声」
 * ＝两组交叉正弦波＋细噪声生成的高度场驱动凹凸/粗糙度，纹理同源恒定。
 */
function createWaterMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const size = 128;
  const colorData = new Uint8Array(size * size * 4);
  const waveData = new Uint8Array(size * size * 4);
  let state = hashString(descriptor.id) >>> 0;
  const noiseAt = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296 - 0.5;
  };
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const wave = Math.sin((x / size) * Math.PI * 6) * 0.35
        + Math.sin((y / size) * Math.PI * 4 + 1.7) * 0.35
        + noiseAt() * 0.3;
      const index = (y * size + x) * 4;
      colorData[index] = THREE.MathUtils.clamp(46 + wave * 16, 0, 255);
      colorData[index + 1] = THREE.MathUtils.clamp(92 + wave * 18, 0, 255);
      colorData[index + 2] = THREE.MathUtils.clamp(112 + wave * 14, 0, 255);
      colorData[index + 3] = 255;
      waveData[index + 1] = THREE.MathUtils.clamp(150 + wave * 70, 0, 255);
      waveData[index + 3] = 255;
    }
  }
  const colorTexture = new THREE.DataTexture(colorData, size, size, THREE.RGBAFormat);
  const waveTexture = new THREE.DataTexture(waveData, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, waveTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(0.8, 0.8);
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  waveTexture.colorSpace = THREE.NoColorSpace;
  const material = new THREE.MeshStandardMaterial({
    map: colorTexture,
    roughnessMap: waveTexture,
    bumpMap: waveTexture,
    bumpScale: 0.025,
    roughness: 0.32,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  return {
    materials: [material],
    dispose: () => {
      colorTexture.dispose();
      waveTexture.dispose();
      material.dispose();
    },
  };
}

/**
 * 驳岸材质（Task 4）：自然驳岸＝含水土坡/砾石（暖褐、高粗糙度）；
 * 硬质驳岸＝石砌/混凝土直壁（冷灰、低噪声）。
 */
function createWaterShoreMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  if (descriptor.preset === 'hard-shoreline') {
    const stone = createSolidNoiseMaterial(hashString(descriptor.id), {
      baseColor: [150, 147, 140], colorNoise: 14, roughness: 0.88, roughnessNoise: 0.05,
      bumpScale: 0.008, repeat: 0.7,
    });
    return { materials: [stone.material], dispose: stone.dispose };
  }
  const earth = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [108, 94, 66], colorNoise: 18, roughness: 0.95, roughnessNoise: 0.06,
    bumpScale: 0.03, repeat: 1.6, side: THREE.DoubleSide,
  });
  return { materials: [earth.material], dispose: earth.dispose };
}

/**
 * 围墙材质（Task 7，role 单源扩 wall）：实体围墙＝砌体/抹灰墙面（暖灰、砖石
 * 粗糙度与凹凸噪声，seed 由描述符 id 派生恒定）；铁艺围栏＝深色金属漆面
 * （低噪声、低粗糙度＋金属度）。两 preset 视觉互异，供差分判读。
 */
function createWallMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  if (descriptor.preset === 'iron-fence') {
    const iron = createSolidNoiseMaterial(hashString(descriptor.id), {
      baseColor: [56, 60, 64], colorNoise: 6, roughness: 0.52, roughnessNoise: 0.03,
      bumpScale: 0.004, repeat: 0.5,
    });
    iron.material.metalness = 0.55;
    return { materials: [iron.material], dispose: iron.dispose };
  }
  const masonry = createSolidNoiseMaterial(hashString(descriptor.id), {
    baseColor: [156, 146, 130], colorNoise: 16, roughness: 0.92, roughnessNoise: 0.06,
    bumpScale: 0.022, repeat: 1.3,
  });
  return { materials: [masonry.material], dispose: masonry.dispose };
}

/**
 * 绿篱材质（Task 8，role 单源扩 hedge）：连续修剪绿篱体两材质组——组 0＝
 * 致密内膛填充（深绿暗基底，叶卡缝隙的背衬——「连续植物体」体量感来源）；
 * 组 1＝叶卡壳层＝复用冬青卫矛 clipped 卡材质（Task 8a 迁移资产同源——
 * uv 叶卡冻结域/aLeafRand/aBend 契约与 emitCardSpatial 发射面一致，修剪面
 * 更均匀的 clipped 变体承载「连续修剪」读向，非光面）；深度材质＝
 * canopyDepth（alpha 裁切卡阴影）。皮组 bark 不消费（绿篱体无裸干读向），
 * 即建即弃。
 */
function createHedgeMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  const bundle = buildEuonymusMaterials('high', 'clipped');
  bundle.bark.dispose();
  const interior = createSolidNoiseMaterial(hashString(descriptor.id) ^ 0x2f6a_91d3, {
    baseColor: [56, 88, 46], colorNoise: 10, roughness: 0.9, roughnessNoise: 0.06,
    bumpScale: 0.02, repeat: 2.2,
  });
  return {
    materials: [interior.material, bundle.canopy],
    depthMaterial: bundle.canopyDepth,
    dispose: () => {
      interior.dispose();
      bundle.canopy.dispose();
      bundle.canopyDepth.dispose();
    },
  };
}

export function createArtifactMaterials(descriptor: ArtifactMaterialDescriptor): ArtifactMaterials {
  if (descriptor.role === 'soil') return createSoilMaterials(descriptor);
  if (descriptor.role === 'border') return createBorderMaterials(descriptor);
  // 广场铺装（Task 5）：preset 随行＝shader 分格四预设；道路铺装（Task 6）：
  // 表面 id 命中 ROAD_PAVING_PARAMS 走道路分格（含人行道）；停车场铺装
  // （Task 11）：preset 命中 PARKING_PAVING_PARAMS；preset 缺省保持阶段 1
  // DataTexture 透水砖路径。各族 id 域不相交，按成员判定互不抢占。
  if (descriptor.role === 'paving' && descriptor.preset !== undefined
    && descriptor.preset in ROAD_PAVING_PARAMS) {
    return createRoadPavingMaterials(descriptor);
  }
  if (descriptor.role === 'paving' && descriptor.preset !== undefined
    && descriptor.preset in PARKING_PAVING_PARAMS) {
    return createParkingPavingMaterials(descriptor);
  }
  if (descriptor.role === 'paving' && descriptor.preset !== undefined) {
    return createPlazaPavingMaterials(descriptor);
  }
  if (descriptor.role === 'paving') return createPavingMaterials();
  if (descriptor.role === 'curb') return createCurbMaterials(descriptor);
  if (descriptor.role === 'grass') return createGrassMaterials(descriptor);
  if (descriptor.role === 'water') return createWaterMaterials(descriptor);
  if (descriptor.role === 'waterShore') return createWaterShoreMaterials(descriptor);
  if (descriptor.role === 'wall') return createWallMaterials(descriptor);
  if (descriptor.role === 'hedge') return createHedgeMaterials(descriptor);
  if (descriptor.role === 'parkingMark') return createParkingMarkMaterials(descriptor);
  if (descriptor.role !== MATERIAL_ROLES.plant || !descriptor.assetId) {
    throw new Error(`Artifact material role is not implemented: ${descriptor.role}`);
  }

  const level = descriptor.level ?? 'high';
  const bundle = (() => {
    switch (descriptor.assetId) {
      case 'asset_herb_miscanthus': {
        const herb = buildMiscanthusMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_zephyranthes': {
        const herb = buildZephyranthesMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_tree_camphor': {
        // 阶段 1 香樟薄适配（Task 7）：主线程保留 bark、leaf、leafDepth 三个实际材质。
        camphorPreset(descriptor.preset);
        return {
          materials: [
            createCamphorBarkMaterial(level),
            createCamphorLeafMaterial(level),
          ] as THREE.Material[],
          depthMaterial: createCamphorLeafDepthMaterial(level),
        };
      }
      // ── 竹族六资产（T030.1–T030.6）薄适配：三件套 { culm; canopy;
      // canopyDepth }（组序 [秆, 卡] 对位——miscanthus { scape; canopy } 同构），
      // preset 色层路由透传工厂（双卡 geometry 恒等，材质侧分叉）。
      case 'asset_bamboo_moso': {
        const bamboo = createMosoMaterials(
          MOSO_SLOT0_PROFILE, level,
          bambooPreset<MosoCardPresetId>(descriptor.preset, 'moso', ['default', 'powder']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      case 'asset_bamboo_nigra': {
        const bamboo = createNigraMaterials(
          NIGRA_SLOT0_PROFILE, level,
          bambooPreset<NigraCardPresetId>(descriptor.preset, 'nigra', ['default', 'mature']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      case 'asset_bamboo_multiplex': {
        const bamboo = createMultiplexMaterials(
          MULTIPLEX_SLOT0_PROFILE, level,
          bambooPreset<MultiplexCardPresetId>(descriptor.preset, 'multiplex', ['default', 'alphonse']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      case 'asset_bamboo_propinqua': {
        const bamboo = createPropinquaMaterials(
          PROPINQUA_SLOT0_PROFILE, level,
          bambooPreset<PropinquaCardPresetId>(descriptor.preset, 'propinqua', ['default', 'powder']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      case 'asset_bamboo_ventricosa': {
        const bamboo = createVentricosaMaterials(
          VENTRICOSA_SLOT0_PROFILE, level,
          bambooPreset<VentricosaCardPresetId>(descriptor.preset, 'ventricosa', ['default']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      case 'asset_bamboo_fortunei': {
        const bamboo = createFortuneiMaterials(
          FORTUNEI_SLOT0_PROFILE, level,
          bambooPreset<FortuneiCardPresetId>(descriptor.preset, 'fortunei', ['default', 'striped']),
        );
        return { materials: [bamboo.culm, bamboo.canopy] as THREE.Material[], depthMaterial: bamboo.canopyDepth };
      }
      // ── 乔木 26 资产（薄适配第二批）：三件套组序 [皮, 叶|针|冠卡] 对位
      // （camphor 先例同构）；preset 透传旧工厂形参（旧区 build 直传 params.preset，
      // 工厂读侧未知/缺省宽容回退 default——皮/深度不随卡，与旧区「冠变干不变」
      // D44 #1 一致）；单卡 5 物种（bungeana/cedrus/juniperus/kaizuka/ligustrum）
      // 旧工厂零 preset 形参，照旧不传。
      case 'asset_tree_3a': {
        return {
          materials: [createTree3aBarkMaterial(level), createTree3aLeafMaterial(level, descriptor.preset)],
          depthMaterial: createTree3aLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_bischofia': {
        return {
          materials: [createBischofiaBarkMaterial(level), createBischofiaLeafMaterial(level, descriptor.preset)],
          depthMaterial: createBischofiaLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_bungeana': {
        return {
          materials: [createBungeanaBarkMaterial(level), createBungeanaNeedleMaterial(level)],
          depthMaterial: createBungeanaNeedleDepthMaterial(level),
        };
      }
      case 'asset_tree_cedrus': {
        return {
          materials: [createCedrusBarkMaterial(level), createCedrusNeedleMaterial(level)],
          depthMaterial: createCedrusNeedleDepthMaterial(level),
        };
      }
      case 'asset_tree_celtis': {
        return {
          materials: [createCeltisBarkMaterial(level), createCeltisLeafMaterial(level, descriptor.preset)],
          depthMaterial: createCeltisLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_cerasifera': {
        return {
          materials: [createCerasiferaBarkMaterial(level), createCerasiferaCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createCerasiferaCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_fraxinus': {
        return {
          materials: [createFraxinusBarkMaterial(level), createFraxinusLeafMaterial(level, descriptor.preset)],
          depthMaterial: createFraxinusLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_ginkgo': {
        return {
          materials: [createGinkgoBarkMaterial(level), createGinkgoLeafMaterial(level, descriptor.preset)],
          depthMaterial: createGinkgoLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_juniperus': {
        return {
          materials: [createJuniperusBarkMaterial(level), createJuniperusNeedleMaterial(level)],
          depthMaterial: createJuniperusNeedleDepthMaterial(level),
        };
      }
      case 'asset_tree_kaizuka': {
        return {
          materials: [createKaizukaBarkMaterial(level), createKaizukaNeedleMaterial(level)],
          depthMaterial: createKaizukaNeedleDepthMaterial(level),
        };
      }
      case 'asset_tree_koelreuteria': {
        return {
          materials: [createKoelreuteriaBarkMaterial(level), createKoelreuteriaLeafMaterial(level, descriptor.preset)],
          depthMaterial: createKoelreuteriaLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_lagerstroemia': {
        return {
          materials: [createLagerstroemiaBarkMaterial(level), createLagerstroemiaCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createLagerstroemiaCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_ligustrum': {
        return {
          materials: [createLigustrumBarkMaterial(level), createLigustrumLeafMaterial(level)],
          depthMaterial: createLigustrumLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_metasequoia': {
        return {
          materials: [createMetasequoiaBarkMaterial(level), createMetasequoiaNeedleMaterial(level, descriptor.preset)],
          depthMaterial: createMetasequoiaNeedleDepthMaterial(level),
        };
      }
      case 'asset_tree_micromalus': {
        return {
          materials: [createMicromalusBarkMaterial(level), createMicromalusCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createMicromalusCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_mume': {
        return {
          materials: [createMumeBarkMaterial(level), createMumeCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createMumeCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_osmanthus': {
        return {
          materials: [createOsmanthusBarkMaterial(level), createOsmanthusCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createOsmanthusCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_persica': {
        return {
          materials: [createPersicaBarkMaterial(level), createPersicaCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createPersicaCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_platanus': {
        return {
          materials: [createPlatanusBarkMaterial(level), createPlatanusLeafMaterial(level, descriptor.preset)],
          depthMaterial: createPlatanusLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_salix': {
        return {
          materials: [createSalixBarkMaterial(level), createSalixLeafMaterial(level, descriptor.preset)],
          depthMaterial: createSalixLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_sophora': {
        return {
          materials: [createSophoraBarkMaterial(level), createSophoraLeafMaterial(level, descriptor.preset)],
          depthMaterial: createSophoraLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_spectabilis': {
        return {
          materials: [createSpectabilisBarkMaterial(level), createSpectabilisCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createSpectabilisCanopyDepthMaterial(level),
        };
      }
      // 树桩（自然单件，组序 = [皮, 断面, (萌条)]）：材质件数随槽位 2/3 变（萌条组
      // 仅槽 5 存在），三件材质数值均与槽位无关（皮随卡/断面恒定/萌条恒定）。材质
      // 侧以槽 5 的 morphSeed 调旧 build 恒取三件——几何组数少的槽位按 groups 索引
      // 消费不越界（three.js 组渲染只按 materialIndex 取用）；无深度材质（旧区
      // InstanceSource.depthMaterial 未声明——单件小物走标准深度）。
      case 'asset_tree_stump': {
        const stump = buildTreeStump({
          seed: morphSeedOf('asset_tree_stump', 5),
          level,
          preset: descriptor.preset,
        });
        stump.geometry.dispose();
        const materials = Array.isArray(stump.material) ? stump.material : [stump.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_tree_triadica': {
        return {
          materials: [createTriadicaBarkMaterial(level), createTriadicaLeafMaterial(level, descriptor.preset)],
          depthMaterial: createTriadicaLeafDepthMaterial(level),
        };
      }
      case 'asset_tree_yedoensis': {
        return {
          materials: [createYedoensisBarkMaterial(level), createYedoensisCanopyMaterial(level, descriptor.preset)],
          depthMaterial: createYedoensisCanopyDepthMaterial(level),
        };
      }
      case 'asset_tree_zelkova': {
        return {
          materials: [createZelkovaBarkMaterial(level), createZelkovaLeafMaterial(level, descriptor.preset)],
          depthMaterial: createZelkovaLeafDepthMaterial(level),
        };
      }
      // ── 灌木 12 资产（薄适配第三批）：三件套 { bark; canopy; canopyDepth }
      // （组序 [皮, 冠卡] 对位——竹族 { culm; canopy } 同构）；preset 校验后
      // 透传工厂（花/果/修剪/变体卡 = 冠卡色域路由，皮/深度不随卡——旧区
      // 「冠变干不变」D44 同判）；level 三档透传。
      case 'asset_shrub_camellia': {
        const shrub = buildCamelliaMaterials(
          level,
          shrubPreset(descriptor.preset, 'camellia', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_cercis': {
        const shrub = buildCercisMaterials(
          level,
          shrubPreset(descriptor.preset, 'cercis', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_euonymus': {
        const shrub = buildEuonymusMaterials(
          level,
          shrubPreset(descriptor.preset, 'euonymus', ['default', 'clipped', 'aurea', 'albo']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_gardenia': {
        const shrub = buildGardeniaMaterials(
          level,
          shrubPreset(descriptor.preset, 'gardenia', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_hibiscus': {
        const shrub = buildHibiscusMaterials(
          level,
          shrubPreset(descriptor.preset, 'hibiscus', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_nandina': {
        const shrub = buildNandinaMaterials(
          level,
          shrubPreset(descriptor.preset, 'nandina', ['default', 'autumn']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_nerium': {
        const shrub = buildNeriumMaterials(
          level,
          shrubPreset(descriptor.preset, 'nerium', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_pittosporum': {
        const shrub = buildPittosporumMaterials(
          level,
          shrubPreset(descriptor.preset, 'pittosporum', ['default', 'blossom', 'variegata']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_rhododendron': {
        const shrub = buildRhododendronMaterials(
          level,
          shrubPreset(descriptor.preset, 'rhododendron', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_rosa': {
        const shrub = buildRosaMaterials(
          level,
          shrubPreset(descriptor.preset, 'rosa', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_syringa': {
        const shrub = buildSyringaMaterials(
          level,
          shrubPreset(descriptor.preset, 'syringa', ['default', 'foliage']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      case 'asset_shrub_viburnum': {
        const shrub = buildViburnumMaterials(
          level,
          shrubPreset(descriptor.preset, 'viburnum', ['default', 'blossom']),
        );
        return { materials: [shrub.bark, shrub.canopy] as THREE.Material[], depthMaterial: shrub.canopyDepth };
      }
      // ── 草本地被 7 资产（薄适配第四批，族内立项序）：三件套 { scape; canopy;
      // canopyDepth }（miscanthus/zephyranthes 阶段 1 先例同构）；preset 经
      // herbPreset 校验归一（双卡域 'default' | 'foliage' 与旧区 meta 逐条一致）
      // 后透传冠卡色域路由；scape/canopyDepth 不随卡（旧区「冠变管不变」）；
      // level 三档透传。
      case 'asset_herb_iris': {
        const herb = buildIrisMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_hemerocallis': {
        const herb = buildHemerocallisMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_ophiopogon': {
        const herb = buildOphiopogonMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_hosta': {
        const herb = buildHostaMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_hylotelephium': {
        const herb = buildHylotelephiumMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_coreopsis': {
        const herb = buildCoreopsisMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      case 'asset_herb_cosmos': {
        const herb = buildCosmosMaterials(level, herbPreset(descriptor.preset));
        return { materials: [herb.scape, herb.canopy] as THREE.Material[], depthMaterial: herb.canopyDepth };
      }
      // ── 花境园景 4 资产（薄适配第五批，树桩批同型）：preset 直传旧 build 内部
      // 防御归一（未知卡回退 default——与旧区 build() 直传 params.preset 行为
      // 一致）；level 旧区单档忽略、参数照传。garden_rock 材质 flatShading 随槽
      // 谱位（棱槽 true / 圆中槽 false）——材质侧以 slot-0 锚位种子取代表材质
      // （旧区缺省路径 = slot-0 锚点石同一块；单件材质按资产共享的架构位取主景
      // 石读向，几何侧槽位差异不受影响）。
      case 'asset_garden_bridge': {
        const bridge = buildGardenBridge({ level, preset: descriptor.preset });
        bridge.geometry.dispose();
        const materials = Array.isArray(bridge.material) ? bridge.material : [bridge.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_garden_pavilion': {
        const pavilion = buildGardenPavilion({ level, preset: descriptor.preset });
        pavilion.geometry.dispose();
        const materials = Array.isArray(pavilion.material) ? pavilion.material : [pavilion.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_garden_rock': {
        const rock = buildGardenRock({ seed: morphSeedOf('asset_garden_rock', 0), level, preset: descriptor.preset });
        rock.geometry.dispose();
        const materials = Array.isArray(rock.material) ? rock.material : [rock.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_garden_wall': {
        const wall = buildGardenWall({ level, preset: descriptor.preset });
        wall.geometry.dispose();
        const materials = Array.isArray(wall.material) ? wall.material : [wall.material];
        return { materials, depthMaterial: undefined };
      }
      // ── 车辆 5 资产（薄适配第六批，园景批同型）：preset 直传旧 build 内部
      // 防御归一（未知卡回退 default——与旧区 build() 直传 params.preset 行为
      // 一致；上层 catalog/请求侧已按卡位域约束）；level 旧区单档忽略、参数
      // 照传；seed 不传（车辆静态直构不消费——旧区缺省路径逐位一致）。
      case 'asset_sedan': {
        const sedan = buildSedan({ level, preset: descriptor.preset });
        sedan.geometry.dispose();
        const materials = Array.isArray(sedan.material) ? sedan.material : [sedan.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_suv': {
        const suv = buildSuv({ level, preset: descriptor.preset });
        suv.geometry.dispose();
        const materials = Array.isArray(suv.material) ? suv.material : [suv.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_truck': {
        const truck = buildTruck({ level, preset: descriptor.preset });
        truck.geometry.dispose();
        const materials = Array.isArray(truck.material) ? truck.material : [truck.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_shuttle': {
        const shuttle = buildShuttle({ level, preset: descriptor.preset });
        shuttle.geometry.dispose();
        const materials = Array.isArray(shuttle.material) ? shuttle.material : [shuttle.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_bicycle': {
        const bicycle = buildBicycle({ level, preset: descriptor.preset });
        bicycle.geometry.dispose();
        const materials = Array.isArray(bicycle.material) ? bicycle.material : [bicycle.material];
        return { materials, depthMaterial: undefined };
      }
      // ── 人物 3 资产（人物车辆批人物半批，车辆五件同型）：preset 直传旧 build
      // 内部防御归一（未知卡回退 default——与旧区 build() 直传 params.preset 行为
      // 一致；上层 catalog/请求侧已按卡位域约束）；level 旧区单档忽略、参数
      // 照传；seed 不传（人物「单槽单档确定性直构」不消费——旧区缺省路径
      // 逐位一致）。
      case 'asset_people_standing': {
        const standing = buildPeopleStanding({ level, preset: descriptor.preset });
        standing.geometry.dispose();
        const materials = Array.isArray(standing.material) ? standing.material : [standing.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_people_walking': {
        const walking = buildPeopleWalking({ level, preset: descriptor.preset });
        walking.geometry.dispose();
        const materials = Array.isArray(walking.material) ? walking.material : [walking.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_people_worker': {
        const worker = buildPeopleWorker({ level, preset: descriptor.preset });
        worker.geometry.dispose();
        const materials = Array.isArray(worker.material) ? worker.material : [worker.material];
        return { materials, depthMaterial: undefined };
      }
      // ── 设施市政 18 资产（薄适配第七批，车辆/人物批同型）：15 件旧 build()
      // 零形参静态直构（level/preset 无消费面——照旧不传，材质与旧区缺省路径
      // 逐位一致）；parasol/trafficcone/streetlamp 三件 preset 直传旧 build 内部
      // 防御归一（伞/锥未知卡回退默认卡、路灯不读 preset——与旧区 build() 直传
      // params.preset 行为一致；上层 catalog/几何侧已按卡位域约束）。
      case 'asset_bike_rack': {
        const bikeRack = buildBikeRack();
        bikeRack.geometry.dispose();
        const materials = Array.isArray(bikeRack.material) ? bikeRack.material : [bikeRack.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_bollard': {
        const bollard = buildBollard();
        bollard.geometry.dispose();
        const materials = Array.isArray(bollard.material) ? bollard.material : [bollard.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_cctv_camera': {
        const cctv = buildCctvCamera();
        cctv.geometry.dispose();
        const materials = Array.isArray(cctv.material) ? cctv.material : [cctv.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_ev_charger': {
        const charger = buildEvCharger();
        charger.geometry.dispose();
        const materials = Array.isArray(charger.material) ? charger.material : [charger.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_leisure_table': {
        const table = buildLeisureTable();
        table.geometry.dispose();
        const materials = Array.isArray(table.material) ? table.material : [table.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_manhole': {
        const manhole = buildManhole();
        manhole.geometry.dispose();
        const materials = Array.isArray(manhole.material) ? manhole.material : [manhole.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_parasol': {
        const parasol = buildParasol({ level, preset: descriptor.preset });
        parasol.geometry.dispose();
        const materials = Array.isArray(parasol.material) ? parasol.material : [parasol.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_pedestrian_barrier': {
        const barrier = buildPedestrianBarrier();
        barrier.geometry.dispose();
        const materials = Array.isArray(barrier.material) ? barrier.material : [barrier.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_planter': {
        const planter = buildPlanter();
        planter.geometry.dispose();
        const materials = Array.isArray(planter.material) ? planter.material : [planter.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_road_barrier': {
        const roadBarrier = buildRoadBarrier();
        roadBarrier.geometry.dispose();
        const materials = Array.isArray(roadBarrier.material) ? roadBarrier.material : [roadBarrier.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_speedbump': {
        const speedbump = buildSpeedbump();
        speedbump.geometry.dispose();
        const materials = Array.isArray(speedbump.material) ? speedbump.material : [speedbump.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_trafficcone': {
        const cone = buildTrafficcone({ level, preset: descriptor.preset });
        cone.geometry.dispose();
        const materials = Array.isArray(cone.material) ? cone.material : [cone.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_wheelstop': {
        const wheelstop = buildWheelstop();
        wheelstop.geometry.dispose();
        const materials = Array.isArray(wheelstop.material) ? wheelstop.material : [wheelstop.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_hydrant': {
        const hydrant = buildHydrant();
        hydrant.geometry.dispose();
        const materials = Array.isArray(hydrant.material) ? hydrant.material : [hydrant.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_parkbench': {
        const bench = buildParkbench();
        bench.geometry.dispose();
        const materials = Array.isArray(bench.material) ? bench.material : [bench.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_signpost': {
        const signpost = buildSignpost();
        signpost.geometry.dispose();
        const materials = Array.isArray(signpost.material) ? signpost.material : [signpost.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_streetlamp': {
        const lamp = buildStreetlamp({ level, preset: descriptor.preset });
        lamp.geometry.dispose();
        const materials = Array.isArray(lamp.material) ? lamp.material : [lamp.material];
        return { materials, depthMaterial: undefined };
      }
      case 'asset_trashbin': {
        const trashbin = buildTrashbin();
        trashbin.geometry.dispose();
        const materials = Array.isArray(trashbin.material) ? trashbin.material : [trashbin.material];
        return { materials, depthMaterial: undefined };
      }
      // ── 中国大城市写字楼 4 资产（新区原创批）：组序与几何 groups 逐位对位
      // （组 0 幕墙玻璃 shader / 组 1 裙楼 podium shader〔仅 podium〕/ 尾组
      // solid）；preset 经 officePresets parser 校验透传（几何跨卡恒等，材质
      // 随卡变）；level 三档透传（四轮 LOD 连续性——分档内容见上方导入段注释）；无深度材质
      // （体量建筑不透明——标准深度 pass 即可）。
      case 'asset_office_glass_tower': {
        const bundle = createOfficeGlassTowerMaterials(level, parseOfficeGlassTowerPreset(descriptor.preset));
        return { materials: bundle.materials, depthMaterial: undefined };
      }
      case 'asset_office_ribbed_tower': {
        const bundle = createOfficeRibbedTowerMaterials(level, parseOfficeRibbedTowerPreset(descriptor.preset));
        return { materials: bundle.materials, depthMaterial: undefined };
      }
      case 'asset_office_band_block': {
        const bundle = createOfficeBandBlockMaterials(level, parseOfficeBandBlockPreset(descriptor.preset));
        return { materials: bundle.materials, depthMaterial: undefined };
      }
      case 'asset_office_podium_complex': {
        const bundle = createOfficePodiumComplexMaterials(level, parseOfficePodiumComplexPreset(descriptor.preset));
        return { materials: bundle.materials, depthMaterial: undefined };
      }
    }
  })();
  // 资产 id 为开放字符串（承接后续 91 个资产）：未注册的植物 id 在此显式报错，
  // 不落入对 undefined 的隐式 TypeError。
  if (!bundle) throw new Error(`Unsupported plant asset id: ${descriptor.assetId}`);

  const materials: THREE.Material[] = bundle.materials;
  const depthMaterial: THREE.Material | undefined = bundle.depthMaterial;
  materialClock.register(...materials, depthMaterial);
  return {
    materials,
    depthMaterial,
    dispose: () => {
      materialClock.unregister(...materials, depthMaterial);
      for (const material of materials) material.dispose();
      depthMaterial?.dispose();
    },
  };
}
