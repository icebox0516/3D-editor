import * as THREE from 'three';
import { acquireGroundNoiseTexture, type LawnTextureSet } from './groundTextures';
import { createGroundMaterial, type GroundShade } from './groundMaterial';
import {
  CITY_ASPHALT_COLOR,
  CITY_ASPHALT_NOISE,
  CITY_ASPHALT_ROUGHNESS,
  CITY_BLOCK_COLOR,
  CITY_BLOCK_MAP_HALF,
  CITY_BLOCK_MAP_SIZE,
  CITY_BLOCK_PATH,
  CITY_BLOCK_PARKING_RATIO,
  CITY_BLOCK_PARKING_SETBACK,
  CITY_BLOCK_PLAZA_RATIO,
  CITY_BLOCK_SLAB,
  CITY_BLOCK_SLAB_JOINT,
  CITY_BLOCK_VERGE,
  CITY_BLOCK_YARD_DEPTH,
  CITY_CURB_LINE_COLOR,
  CITY_CURB_RADIUS,
  CITY_DASH_OFF,
  CITY_DASH_ON,
  CITY_JOINT_FADE,
  CITY_LAWN_COLORS,
  CITY_LOW_DEPTH,
  CITY_LOW_DEPTH_RATIO,
  CITY_MARKING_COLOR,
  CITY_MARKING_FADE,
  CITY_MARKING_ROUGHNESS,
  CITY_MARKING_WIDTH,
  CITY_MID_STRIP,
  CITY_MOUNTAIN_RISE,
  CITY_PARKING_AISLE,
  CITY_PARKING_COLOR,
  CITY_PARKING_LINE_COLOR,
  CITY_PARKING_STALL,
  CITY_PARKING_STALL_DEPTH,
  CITY_PAVE_NOISE,
  CITY_PAVING_ROUGHNESS,
  CITY_RING_BAND_TINT,
  CITY_RING_CENTER,
  CITY_RING_INNER,
  CITY_RING_LINE_INNER,
  CITY_RING_LINE_OUTER,
  CITY_RING_WIDTH,
  CITY_SLAB_SHADE,
  CITY_STREET_CURB_LINE_WIDTH,
  CITY_STREET_PITCH,
  CITY_STREET_SIDEWALK_COLOR,
  CITY_STREET_SIDEWALK_WIDTH,
  CITY_STREET_WIDTH,
  CITY_TREE_COLORS,
  CITY_TREE_FADE,
  CITY_TREE_FAR,
  CITY_TREE_JITTER,
  CITY_TREE_PITCH,
  CITY_TREE_RADIUS,
  CITY_TREE_SEED,
  CITY_WARM_PAVING_COLOR,
  CITY_WARM_PAVING_RATIO,
  CITY_WARM_SLAB,
  cityMetrics,
  planCityBlockMap,
  type CityMetrics,
} from './projectCityLayout';

/**
 * 场地外围地形（项目底座）：从场地矩形边界向外铺开到 20 km 的一圈平地与远山——园区坐在一片
 * 城市街区的中央，再往外是郊野与远山，而不是悬在虚空中的一块草坪。
 *
 * - 几何：同心「圆角矩形」环带，轮廓取到场地矩形的等距线。内缘压边垫在场地草坪下面
 *   （两块网格重叠而不是共边——共边处 MSAA 会漏出星星点点的天空）；环距近密远疏，
 *   共约 2.5 万三角形、1 个 draw call；
 * - 高度：一切距离都自场地中心量起，各半径取自 cityMetrics（随场地尺寸变）。城市半径之外
 *   600 m（buildFar）内恒为 y=0——街道、街区与楼都落在平地上，场地也不像坐在台子上；
 *   再往外，郊野缓坡（十几米）与远山（一百多米到三百米）各经一个四次包络升起——内缘处
 *   高度与坡度同时为零。噪声在 CPU 上算、固定 seed，与草坪 seed 无关：地形属于环境，不该随
 *   「换一块草地」而变；
 * - 着色：底色是场地草坪的皮（近处同贴图细节，远处是 mip 平均色）乘上郊野的灰绿；远林与
 *   远山上的成片林地按「到场地中心的距离＋高度」在着色器里画，带冠层质感。全部逐片元取自
 *   环境噪声图（三个尺度、各自旋转采样，不重复、不受网格分辨率限制）；
 * - 城市地面：场地矩形以外的地面不按草坪画——经地面材质的 pave 钩子逐片元画出环路、格网街道与
 *   街侧人行道带、街区地面（混凝土大板，两成街区换暖色小板），自城市半径 R 起 1000 m 内淡回郊野。
 *   街垂距、格网原点与各色都取自城市布点表的统一取值；标线与细线按像素足迹抗锯齿、按相机距离
 *   淡出。街区以硬质为主：四周一圈硬质小路以内贴着两条长边是路侧绿化带（草坪＋行道树），低层街区七成在
 *   楼排两侧铺着画了车位线的停车场（其余留一条略暗的货场），多层街区两排楼之间是草坪庭院——其余都是大板地面。草坪的色斑是解析值
 *   噪声（按像素足迹淡出，远处没有格子）；树的树影画在地上，近处的树冠由 projectCity 的立体树去画，远处画在
 *   地上。街区类型取自布点表的街区类型表（一张小纹理，随场地换）；
 * - 楼宇投影：给了 shade（projectCity 的投影索引）时，地面材质在 <lights_fragment_begin> 里按解析求交的
 *   份额压掉直射阳光——街区地面、街道与人行道带上都落着楼的影子，影子里的天光照旧。
 * - 下垫面：地面图层隐藏时露出场地矩形下 y=−2 m 的底板与裙边，洞里不透出天空。
 *
 * 雾霭不在这里做：地形的材质与场地草坪同一套，远处的空气透视与并入天际由大气模块按像素
 * 深度统一施加（见 projectAtmosphere.ts）。
 *
 * 画面逐帧确定：没有任何随时间变化的量。
 *
 * 本模块被原样打入查看器 ZIP 闭包：运行时只依赖 three、groundMaterial / groundTextures 与
 * 城市布点表 projectCityLayout（各半径与过渡带的统一取值、街区类型表）。
 */

export interface ProjectTerrainOptions {
  /**
   * 场地草坪的皮：贴图集与宏观噪声图随地面 seed 取，外围地形以它为底——郊野与远林的目标色都按
   * 「目标色 ÷ 草坪平均色」换成倍率，乘在它上面。均为借用引用，释放归调用方。
   */
  textures: LawnTextureSet;
  noise: THREE.Texture;
  site: { width: number; depth: number };
  /** 楼宇投影（借用 projectCity 的 shade：GLSL 与 uniform，纹理归它释放）；不给时地面不落楼的影子。 */
  shade?: GroundShade;
}

export interface ProjectTerrain {
  /** 调用方加入场景。 */
  group: THREE.Group;
  /**
   * 场地尺寸变化：按新的城市半径重算平地带、郊野缓坡、远山与远林的起止，重建外围地形几何与
   * 下垫面（场地边长范围约 10–500 m）；城市地面的格网原点、场地半宽半深与铺装淡出的起止随之换。
   */
  setSite(site: { width: number; depth: number }): void;
  /** 草坪换皮（地面 seed 变化）：贴图集与宏观噪声图换成同一块草坪的，郊野与远林的倍率随之换算。 */
  setTextures(textures: LawnTextureSet, noise: THREE.Texture): void;
  /** 场地地面图层可见性：false 时露出场地矩形内的下垫面（否则洞里会透出下方的天空）。 */
  setGroundVisible(visible: boolean): void;
  /** 只释放自有的几何、材质与纹理。 */
  dispose(): void;
}

// ——— 与场地地面逐值相同的两个常量 ———
// 任一处改动须同步另一处：对不上时边界两侧的贴图相位或法线强度不一致，会读出一条缝。
/** 草坪贴图平铺周期（m）：同 groundTextures 的 LAWN_TILE_METERS。 */
const LAWN_TILE_METERS = 1.25;
/** 草坪切线法线强度：同 projectBase 的 LAWN_NORMAL_SCALE。 */
const LAWN_NORMAL_SCALE = 0.55;

/** 场地尺寸非法（零长 / 负 / NaN）时的退回值（产品默认场地）——不让整幅地形算成 NaN。 */
const DEFAULT_SITE = { width: 120, depth: 90 };

// ——— 尺寸（m）———
/**
 * 外缘到场地边界的距离。地形尽头并入天际靠大气的远场收敛（距相机 9–19 km 间淡进同一视线
 * 方向的天空，见 projectAtmosphere.ts 的 FAR_FADE_RANGE）：外缘铺到 20 km，相机在场地一带时
 * 外缘落在收敛终点（距相机 19 km）之外。
 */
const TERRAIN_EXTENT = 20_000;

// ——— 网格 ———
/** 每环顶点数（4 的倍数：四个象限对称）。 */
const RING_SEGMENTS = 192;
/**
 * 环距三段等比（相邻环距之比为常数）的步数。三角形数＝2×RING_SEGMENTS×总步数≈2.5 万。
 * 天际线的平滑度主要受限于「沿视线方向」的采样，即环距——同样的三角形预算，与其每环
 * 256 点、48 步，不如每环 192 点、65 步（远处环距减半，而弧距本就远小于环距）。
 */
const NEAR_STEPS = 10;
const MID_STEPS = 48;
const FAR_STEPS = 7;
/** 近段终点（m）：其内环距很小；地形高度的城市带另有自己的外沿（cityMetrics 的 buildFar）。 */
const NEAR_EXTENT = 60;
/** 中段终点（m）：此后环距放大到公里量级。 */
const MID_EXTENT = 6_000;

// ——— 内缘压边（m）———
/**
 * 最内一环不落在场地边界上，而是内缩 RIM_INSET、下沉 RIM_DROP，垫在场地草坪下面。两块网格
 * 若共用一条边，MSAA 的采样点偶尔会被两侧的三角形同时判为「不在内」，那个采样点就露出
 * 天空——边界上星星点点的亮点。压边后两块网格是重叠而不是共边，没有缝。下沉 2 cm：近中
 * 距离草坪稳定赢深度测试；远处深度分辨率不够时谁赢都一样——压边只有 0.1 m 宽，远处不足
 * 一个像素。
 */
const RIM_INSET = 0.1;
const RIM_DROP = 0.02;

// ——— 高度（m）———
/**
 * 郊野缓坡：城市带（cityMetrics 的 buildFar，到场地中心的距离）外经 CITY_HILL_RISE 升到满幅，
 * 幅度约 ±ROLLING_AMPLITUDE × (1＋ROLLING_GROWTH) / 2（场的标准差约 0.4），接上远山的山脚。
 * 波长 150 m–1.2 km 四个倍频程，每个倍频程按网格采样间距淡出（见 bandLimitedFbm）。
 */
const ROLLING_AMPLITUDE = 13;
const ROLLING_GROWTH = 1.2;
const ROLLING_WAVELENGTH = 1200;
const ROLLING_OCTAVES = 4;
/** 域扭曲：采样坐标先被一张更低频的噪声场推拉——丘脊被揉弯，读不出噪声的走向。 */
const ROLLING_WARP = 80;
const ROLLING_WARP_WAVELENGTH = 480;
/**
 * 远山：自 cityMetrics 的 mountainFlat（R＋800）起、CITY_MOUNTAIN_RISE 内升到满幅的山体（高处
 * 150–300 m，山脚附近几十到一百多米）——离地 30 m 平视，山脊高出地平线约 1–3°。
 */
const MOUNTAIN_AMPLITUDE = 330;
const MOUNTAIN_WAVELENGTH = 8000;
const MOUNTAIN_OCTAVES = 4;
const MOUNTAIN_WARP = 900;
const MOUNTAIN_WARP_WAVELENGTH = 6000;
/** 山脚线：山脊场低于它截平（平地与山地之间不出洼地）。 */
const MOUNTAIN_FOOT = 0.3;
/** 山高的饱和尺度：高度＝幅度 × tanh((山脊场 − 山脚线) / 尺度)——峰顶是圆的，不是削平的台地。 */
const MOUNTAIN_SATURATION = 0.5;
/** 山势分区的波长：约 14 km 尺度上分出「有山」与「开阔」的地段——四周不是等高的一圈碗边。 */
const RANGE_WAVELENGTH = 14_000;

// ——— 地貌（逐片元；取自环境噪声图）———
/**
 * 环境噪声图的 seed：郊野的色调与远林布局由它决定，不随地面 seed 变——换一块草坪不该挪动
 * 四周的树林。各场在环境噪声图的不同通道、不同尺度、不同旋转角上取样，互不相关。
 */
const ENVIRONMENT_NOISE_SEED = 0x5bd1e995;
/** 布局取样：贴图周期（m）与旋转角——公里尺度的郊野色调 / 远林分区。 */
const LAYOUT_TILE = 11_000;
const LAYOUT_ANGLE = 0.41;
/** 中景取样：百米尺度的色调与远林边缘的细节。 */
const MID_TILE = 1_500;
const MID_ANGLE = 1.97;
/** 细节取样：一到几十米的斑驳、远林边缘的参差、冠层质感。 */
const FINE_TILE = 110;
const FINE_ANGLE = 2.63;

/** 林地线：林地场高于它即成林（场在林地处再叠加边缘参差后才比较）。 */
const WOOD_LINE = 0.25;
/** 林地场过渡到成林的宽度（阈值的半宽）。 */
const WOOD_LINE_HALF_WIDTH = 0.05;
/** 边缘参差：细节取样蓝通道（十几到五十米尺度）推拉林地边缘的阈值。 */
const WOOD_EDGE_RAGGEDNESS = 0.09;
// 远林只看离场地中心的距离与高度：自然林地自 woodNear（R＋400）起、到 woodFull（R＋3000）出齐。
// 这两个数由 cityMetrics 给、随场地尺寸变，经 uCityWoods 送进着色器——本文件没有对应的常量。
/** 山上成林：高度自 HILL_WOOD_FROM 到 HILL_WOOD_TO，林地场抬高 HILL_WOOD_BOOST。 */
const HILL_WOOD_FROM = 60;
const HILL_WOOD_TO = 220;
const HILL_WOOD_BOOST = 0.22;

/** 地貌目标色（sRGB）：郊野的浅灰绿 / 深灰绿 / 林冠。着色时按「目标色 ÷ 草坪平均色」换成倍率。 */
const COUNTRY_PALE_COLOR = '#8c9272';
const COUNTRY_DEEP_COLOR = '#6f7c58';
const CANOPY_COLOR = '#31572a';
/** 倍率上限：草坪平均色的蓝通道很低，除法容易被个别目标色放大。 */
const COLOR_RATIO_MAX = 8;

// ——— 城市地面（铺装钩子）———
// 环路、街道、人行道带、板的尺寸与各色都取自 projectCityLayout 的统一取值；下面是只归着色器用的几个数。
/** 街区地面的板缝压暗（缝内颜色 × 0.72）。 */
const PAVE_JOINT_TINT = 0.72;
/** 铺装明暗五层噪声与街区草坪两层的取样转角（rad），依次＝铺装三层、沥青两层、草坪两层：各层不同，也不同于郊野那三层。 */
const PAVE_NOISE_ANGLES = [1.13, 2.41, 0.67, 1.71, 2.95, 0.39, 2.08];
/** 格点哈希的 seed：街区换不换暖色铺装、逐板明暗各用一个，互不相干（写进 GLSL 的 uint 字面量）。 */
const PAVE_BLOCK_SEED = 0x68e31da4;
const PAVE_PLATE_SEED = 0xb5297a4d;
/**
 * 街区草坪的色斑（第 2 轮修图：改解析值噪声，不取环境噪声图）：主格距（m）、扭开取样坐标的两层噪声的格距
 * （m）与扭量（主格的单位）；取样转角沿用 PAVE_NOISE_ANGLES 的后两个。值噪声的 seed：主格、扭量两层、次一格
 * 依次用 seed 到 seed＋3。
 */
const PAVE_LAWN_CELL = 34;
const PAVE_LAWN_WARP_CELL = 95;
const PAVE_LAWN_WARP = 0.8;
const PAVE_LAWN_SEED = 0x94d049bb;
/** 低层街区货场的大板地面压暗（线性）。 */
const PAVE_YARD_TINT = 0.9;
/** 树影与树冠：冠的当量高度（冠半径的倍数，树影中心朝背光方向偏「它×冠半径×日光斜率」）、日光斜率（cot 高度角）的上限、树影压暗、树冠边缘压暗与朝阳一侧提亮。 */
const PAVE_TREE_HEIGHT = 1.1;
const PAVE_TREE_SLOPE_MAX = 2;
const PAVE_TREE_SHADOW = 0.34;
const PAVE_TREE_RIM = 0.22;
const PAVE_TREE_SUN = 0.16;
// 噪声层 [周期 m, 幅度]：铺装三层、沥青两层（通道在 GLSL 里指定）。
const [[PAVE_BROAD_PERIOD, PAVE_BROAD_GAIN], [PAVE_MID_PERIOD, PAVE_MID_GAIN],
  [PAVE_FINE_PERIOD, PAVE_FINE_GAIN]] = CITY_PAVE_NOISE;
const [[ASPHALT_FINE_PERIOD, ASPHALT_FINE_GAIN],
  [ASPHALT_BROAD_PERIOD, ASPHALT_BROAD_GAIN]] = CITY_ASPHALT_NOISE;

// ——— 下垫面 ———
/** 下垫面底板深度：水面盆地下沉最多 1.0 m，底板在其下再留 1 m。 */
const UNDERLAY_DEPTH = 2;
/** 下垫面色：压暗的土黄灰——与草坪明显可分（看得出地面图层已隐藏），又不抢眼。 */
const UNDERLAY_COLOR = '#7b7568';

// ——— 高度场噪声（CPU；地形自带，不读任何贴图）———
/** 高度场的固定 seed：各噪声场在此之上各取一个偏移，互不相关。 */
const TERRAIN_SEED = 0x5bd1e995;

/** 单纯形网格常量：2D 的 skewed / unskew 系数。 */
const SIMPLEX_SKEW = 0.36602540378443865;
const SIMPLEX_UNSKEW = 0.21132486540518713;
/** 8 个单位梯度（格点哈希取其一）。 */
const GRADIENT_X = [1, -1, 1, -1, 0.7071067811865476, -0.7071067811865476, 0, 0];
const GRADIENT_Y = [1, 1, -1, -1, 0.7071067811865476, -0.7071067811865476, 1, -1];

const smooth01 = (value: number): number => (value <= 0 ? 0 : value >= 1 ? 1 : value * value * (3 - 2 * value));

/** 整数格点 → [0, 1)：同格点同值，逐帧确定。 */
function lattice(seed: number, x: number, y: number): number {
  let hash = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ seed;
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

/** 2D 单纯形梯度噪声，值域约 [−1, 1]：各向同性，低频倍频程不会读出方格走向。 */
function gradientNoise(x: number, y: number, seed: number): number {
  const skewed = (x + y) * SIMPLEX_SKEW;
  const cellX = Math.floor(x + skewed);
  const cellY = Math.floor(y + skewed);
  const unskewed = (cellX + cellY) * SIMPLEX_UNSKEW;
  const originX = x - cellX + unskewed;
  const originY = y - cellY + unskewed;
  const stepX = originX > originY ? 1 : 0;
  const middleX = originX - stepX + SIMPLEX_UNSKEW;
  const middleY = originY - (1 - stepX) + SIMPLEX_UNSKEW;
  const lastX = originX - 1 + 2 * SIMPLEX_UNSKEW;
  const lastY = originY - 1 + 2 * SIMPLEX_UNSKEW;
  let sum = 0;
  let falloff = 0.5 - originX * originX - originY * originY;
  if (falloff > 0) {
    const gradient = (lattice(seed, cellX, cellY) * 8) | 0;
    sum += falloff * falloff * falloff * falloff
      * (GRADIENT_X[gradient]! * originX + GRADIENT_Y[gradient]! * originY);
  }
  falloff = 0.5 - middleX * middleX - middleY * middleY;
  if (falloff > 0) {
    const gradient = (lattice(seed, cellX + stepX, cellY + 1 - stepX) * 8) | 0;
    sum += falloff * falloff * falloff * falloff
      * (GRADIENT_X[gradient]! * middleX + GRADIENT_Y[gradient]! * middleY);
  }
  falloff = 0.5 - lastX * lastX - lastY * lastY;
  if (falloff > 0) {
    const gradient = (lattice(seed, cellX + 1, cellY + 1) * 8) | 0;
    sum += falloff * falloff * falloff * falloff
      * (GRADIENT_X[gradient]! * lastX + GRADIENT_Y[gradient]! * lastY);
  }
  // 单位梯度下的上界为 √2，乘 70/√2 归一到约 ±1（实测标准差 0.46）。
  return 70 * sum;
}

/**
 * 带限 fBm：波长逐级减半，各倍频程按「本地点的采样间距」淡出——间距超过波长 1/6 起淡、
 * 到 1/3 淡尽，再按剩余权重做能量归一（场的方差与活跃倍频程数无关）。
 * 环向采样远细于径向（约 3 倍），径向欠采样会把短波折成沿环辐方向的沟脊：淡出线取在
 * 1/6（≥ 6 点/波长）才不显形；代价是远处只剩长波，所以各场的基波都取得比「近处想要的
 * 尺度」长得多。
 */
function bandLimitedFbm(
  x: number, y: number, wavelength: number, octaves: number, gain: number, spacing: number, seed: number,
): number {
  let sum = 0;
  let energy = 0;
  let amplitude = 1;
  for (let octave = 0; octave < octaves; octave += 1) {
    const sixth = wavelength / 6;
    const weight = 1 - smooth01((spacing - sixth) / sixth);
    if (weight > 0) {
      sum += gradientNoise(x / wavelength, y / wavelength, seed + octave) * amplitude * weight;
      energy += amplitude * amplitude * weight * weight;
    }
    wavelength /= 2;
    amplitude *= gain;
  }
  return energy > 0 ? sum / Math.sqrt(energy) : 0;
}

/** 域扭曲 fBm：采样坐标先被一张更低频的噪声场推拉，再取带限 fBm。 */
function warpedFbm(
  x: number, z: number, wavelength: number, octaves: number, warp: number, warpWavelength: number,
  spacing: number, seed: number,
): number {
  // 扭曲场本身也受采样间距限制：网格采不动它时推拉幅度同步收敛，不留逐顶点的抖动。
  const warpAmplitude = warp * (1 - smooth01((spacing - warpWavelength / 6) / (warpWavelength / 6)));
  const warpedX = x + warpAmplitude * gradientNoise(
    x / warpWavelength + 137.3, z / warpWavelength + 711.7, seed + 101,
  );
  const warpedZ = z + warpAmplitude * gradientNoise(
    x / warpWavelength + 541.9, z / warpWavelength + 93.1, seed + 202,
  );
  return bandLimitedFbm(warpedX, warpedZ, wavelength, octaves, 0.5, spacing, seed);
}

/** 四次升起包络：flat 以内恒 0，经 rise 到满幅 1。四次方＝内缘处高度与坡度同时为零。 */
function riseEnvelope(value: number, flat: number, rise: number): number {
  return value <= flat ? 0 : Math.min(((value - flat) / rise) ** 4, 1);
}

/** 地形采样结果（m）：height＝总高度；mountain＝其中远山场的高度。 */
interface TerrainSample {
  height: number;
  mountain: number;
}

/**
 * 地形高度场：郊野缓坡＋远山，两层各自受自己的四次包络约束，包络按离场地中心的距离 radius
 * 取（城市带 buildFar 以内恒为 0；各距离见 cityMetrics）。spacing＝本地点的网格采样间距
 * （环距与弧距的大者），决定各倍频程的淡出；rollingLevel＝郊野起伏场在场地中心的取值（按
 * 同一个 spacing 滤过）。
 */
function sampleTerrain(
  x: number, z: number, radius: number, spacing: number, rollingLevel: number, city: CityMetrics,
  out: TerrainSample,
): void {
  out.height = 0;
  out.mountain = 0;
  const rollingEnvelope = riseEnvelope(radius, city.buildFar, city.hillRise - city.buildFar);
  if (rollingEnvelope > 0) {
    // 减掉场地中心处的取值：郊野起伏以场地中心为零位，四周有高有低。城市带内包络为 0，
    // 这一项只决定郊野缓坡整体偏高还是偏低。远处的起伏幅度随 ROLLING_GROWTH 放大。
    const rolling = warpedFbm(x, z, ROLLING_WAVELENGTH, ROLLING_OCTAVES, ROLLING_WARP,
      ROLLING_WARP_WAVELENGTH, spacing, TERRAIN_SEED + 1_000) - rollingLevel;
    const growth = 1 + ROLLING_GROWTH * smooth01((radius - 400) / 2600);
    out.height = ROLLING_AMPLITUDE * growth * rollingEnvelope * rolling;
  }
  const mountainEnvelope = riseEnvelope(radius, city.mountainFlat, CITY_MOUNTAIN_RISE);
  if (mountainEnvelope > 0) {
    const ridge = warpedFbm(x, z, MOUNTAIN_WAVELENGTH, MOUNTAIN_OCTAVES, MOUNTAIN_WARP,
      MOUNTAIN_WARP_WAVELENGTH, spacing, TERRAIN_SEED + 2_000);
    // 山势分区：0.25（远处只剩低缓的丘，地平线开阔）–1.0（成片的山）。
    const range = 0.25 + 0.75 * smooth01(2.2 * gradientNoise(
      x / RANGE_WAVELENGTH + 19.3, z / RANGE_WAVELENGTH + 47.1, TERRAIN_SEED + 3_000,
    ) + 0.5);
    out.mountain = MOUNTAIN_AMPLITUDE * mountainEnvelope * range
      * Math.tanh(Math.max(ridge - MOUNTAIN_FOOT, 0) / MOUNTAIN_SATURATION);
    out.height += out.mountain;
  }
}

/** 郊野起伏场在场地中心的取值：按本环的采样间距滤过——短波淡出后中心值同步变化，否则中距离又留下偏置。 */
function rollingLevelAt(spacing: number): number {
  return warpedFbm(0, 0, ROLLING_WAVELENGTH, ROLLING_OCTAVES, ROLLING_WARP,
    ROLLING_WARP_WAVELENGTH, spacing, TERRAIN_SEED + 1_000);
}

const rotationArguments = (angle: number): string => `${Math.cos(angle).toFixed(6)}, ${Math.sin(angle).toFixed(6)}`;

/** sRGB 十六进制色 → GLSL 的 vec3 线性反照率（与 colorRatio 一样经 THREE.Color 转到线性工作色域）。 */
const glslColor = (hex: string): string => {
  const color = new THREE.Color(hex);
  return `vec3(${color.r.toFixed(6)}, ${color.g.toFixed(6)}, ${color.b.toFixed(6)})`;
};

/** 噪声幅度 ±a 写成乘式里的系数 2a：取样值减 0.5 后乘它，得 1 ± a。 */
const noiseGain = (amplitude: number): string => (2 * amplitude).toFixed(2);

/** 地表覆盖（逐片元反照率倍率）：接进地面材质的片元着色器。 */
const TERRAIN_COVER_GLSL = /* glsl */ `
uniform sampler2D uTerrainNoise;
uniform vec2 uCityWoods;
uniform vec3 uTerrainCountryPale;
uniform vec3 uTerrainCountryDeep;
uniform vec3 uTerrainCanopy;

const float TERRAIN_LAYOUT_TILE = ${LAYOUT_TILE.toFixed(1)};
const float TERRAIN_MID_TILE = ${MID_TILE.toFixed(1)};
const float TERRAIN_FINE_TILE = ${FINE_TILE.toFixed(1)};

vec2 terrainRotate(vec2 xz, float cosine, float sine) {
  return mat2(cosine, sine, -sine, cosine) * xz;
}

// 远林场：只看离场地中心的距离 radius 与高度 height。自然林地自 uCityWoods.x（woodNear）起渐多、
// 到 uCityWoods.y（woodFull）出齐；山上另加成林一项。
float terrainWoodField(float height, float radius, vec4 broad, vec4 mid) {
  float natural = smoothstep(uCityWoods.x, uCityWoods.y, radius);
  float hill = smoothstep(${HILL_WOOD_FROM.toFixed(1)}, ${HILL_WOOD_TO.toFixed(1)}, height);
  return ((broad.g * 2.0 - 1.0) + 0.4 * (mid.r * 2.0 - 1.0)) * natural
    + ${HILL_WOOD_BOOST.toFixed(3)} * hill;
}

// 地表覆盖：草坪的皮乘上郊野的灰绿，远林处换成林冠色。
vec3 groundCover() {
  vec2 xz = vGroundWorldPosition.xz;

  // 变量名注意：layout 在 GLSL 里是保留字，布局取样叫 broad。
  vec4 broad = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(LAYOUT_ANGLE)}) / TERRAIN_LAYOUT_TILE);
  vec4 mid = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(MID_ANGLE)}) / TERRAIN_MID_TILE);
  vec4 fine = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(FINE_ANGLE)}) / TERRAIN_FINE_TILE);

  // 远林：边缘被几十米尺度的噪声推得参差。
  float wood = terrainWoodField(vGroundWorldPosition.y, length(xz), broad, mid)
    + ${WOOD_EDGE_RAGGEDNESS.toFixed(3)} * (fine.b * 2.0 - 1.0);
  float canopy = smoothstep(${(WOOD_LINE - WOOD_LINE_HALF_WIDTH).toFixed(3)},
    ${(WOOD_LINE + WOOD_LINE_HALF_WIDTH).toFixed(3)}, wood);
  float tone = (broad.r * 2.0 - 1.0) + 0.55 * (mid.b * 2.0 - 1.0);

  // 郊野：偏黄的浅灰绿与偏深的灰绿按低频色调混合，叠一到几十米两级细斑驳。
  vec3 country = mix(uTerrainCountryPale, uTerrainCountryDeep, smoothstep(-0.35, 0.35, tone))
    * (0.92 + 0.16 * fine.r) * (0.95 + 0.10 * fine.g);
  // 林下与远处林地的冠层：树冠尺度的明暗（细节噪声在远处被 mip 平均成 0.5）。
  vec3 woodColor = uTerrainCanopy * (0.78 + 0.44 * fine.r) * (0.92 + 0.16 * (mid.b * 2.0 - 1.0));

  return mix(country, woodColor, canopy);
}
`;

/**
 * 城市地面（逐片元反照率与粗糙度）：接在地面材质的 pave 钩子上，只管场地矩形以外——环路、格网街道
 * （含切开中央带的横街）与街侧人行道带、街区地面，自城市半径 R 起 1000 m 内淡回郊野。街垂距同 cityStreetField。
 *
 * 依赖前面地表覆盖那段声明的 uTerrainNoise 与 terrainRotate（两段总是一起接在外围地形上），以及地面
 * 材质与 three 提供的 vGroundWorldPosition、cameraPosition。随场地变的量都走 uniform（setSite 时更新），
 * 这段文本是常量。没有逐像素循环；标线与细线按像素足迹抗锯齿、按相机距离淡出。
 */
const CITY_PAVE_GLSL = /* glsl */ `
// 格网：x / y＝格网原点（环路中心线的 |x| / |z|），z＝街距，w＝半街宽（车行道沿）。
uniform vec4 uCityLattice;
// 中央带：x / y＝该向中央带的子格数（1＝不切），z / w＝子格节距（子格净宽＋街宽）。
uniform vec4 uCityCentral;
// 环路：x＝内沿（离场地边界的距离），y＝人行道外沿的圆角半径，z＝中心线，w＝街侧人行道带宽。
uniform vec4 uCityRing;
// 铺装淡出的起止：城市半径 R、R＋1000。
uniform vec2 uCityFade;
// 场地半宽 / 半深。
uniform vec2 uCitySite;
// 街区类型表：纹素 (格下标＋16)＝(类型, 街区的三个随机量)；没有街区的格四个分量都是 −1。
uniform sampler2D uCityBlockMap;
// 指向太阳的方向（世界坐标）：定树影的朝向，也定树列取邻格的那一侧；与楼宇投影的 uCityShadeSun 是同一个 uniform。
uniform vec3 uCityPlotSun;

const vec3 CITY_ASPHALT = ${glslColor(CITY_ASPHALT_COLOR)};
const vec3 CITY_MARKING = ${glslColor(CITY_MARKING_COLOR)};
const vec3 CITY_BLOCK = ${glslColor(CITY_BLOCK_COLOR)};
const vec3 CITY_WARM_PAVING = ${glslColor(CITY_WARM_PAVING_COLOR)};
const vec3 CITY_STREET_SIDEWALK = ${glslColor(CITY_STREET_SIDEWALK_COLOR)};
const vec3 CITY_CURB_LINE = ${glslColor(CITY_CURB_LINE_COLOR)};
const vec3 CITY_LAWN = ${glslColor(CITY_LAWN_COLORS[0])};
const vec3 CITY_LAWN_PALE = ${glslColor(CITY_LAWN_COLORS[1])};
const vec3 CITY_PARKING = ${glslColor(CITY_PARKING_COLOR)};
const vec3 CITY_PARKING_LINE = ${glslColor(CITY_PARKING_LINE_COLOR)};
const vec3 CITY_TREE = ${glslColor(CITY_TREE_COLORS[0])};
const vec3 CITY_TREE_LIGHT = ${glslColor(CITY_TREE_COLORS[1])};

const uint CITY_TREE_SEED = ${CITY_TREE_SEED}u;
const float CITY_TREE_PITCH = ${CITY_TREE_PITCH.toFixed(1)};
const float CITY_TREE_JITTER_U = ${CITY_TREE_JITTER[0].toFixed(1)};
const float CITY_TREE_JITTER_V = ${CITY_TREE_JITTER[1].toFixed(1)};
const float CITY_TREE_RADIUS_MIN = ${CITY_TREE_RADIUS[0].toFixed(1)};
const float CITY_TREE_RADIUS_MAX = ${CITY_TREE_RADIUS[1].toFixed(1)};
const vec2 CITY_TREE_FADE = vec2(${CITY_TREE_FADE.toFixed(1)}, ${CITY_TREE_FAR.toFixed(1)});

const float CITY_RING_OUTER = ${(CITY_RING_INNER + CITY_RING_WIDTH).toFixed(1)};
const float CITY_RING_LINE_INNER = ${CITY_RING_LINE_INNER.toFixed(1)};
const float CITY_RING_LINE_OUTER = ${CITY_RING_LINE_OUTER.toFixed(1)};
const float CITY_WALK_OUTER = ${(CITY_STREET_WIDTH / 2 + CITY_STREET_SIDEWALK_WIDTH).toFixed(1)};
const float CITY_MARKING_HALF = ${(CITY_MARKING_WIDTH / 2).toFixed(4)};
const float CITY_CURB_LINE_CENTER = ${(CITY_STREET_WIDTH / 2 + CITY_STREET_CURB_LINE_WIDTH / 2).toFixed(4)};
const float CITY_CURB_LINE_HALF = ${(CITY_STREET_CURB_LINE_WIDTH / 2).toFixed(4)};
const float CITY_JOINT_HALF = ${(CITY_BLOCK_SLAB_JOINT / 2).toFixed(4)};
const float CITY_DASH_PERIOD = ${(CITY_DASH_ON + CITY_DASH_OFF).toFixed(1)};
const float CITY_DASH_LIT_HALF = ${(CITY_DASH_ON / (2 * (CITY_DASH_ON + CITY_DASH_OFF))).toFixed(2)};
const float CITY_ASPHALT_ROUGHNESS = ${CITY_ASPHALT_ROUGHNESS.toFixed(2)};
const float CITY_PAVING_ROUGHNESS = ${CITY_PAVING_ROUGHNESS.toFixed(2)};
const float CITY_MARKING_ROUGHNESS = ${CITY_MARKING_ROUGHNESS.toFixed(2)};

// 整数格点 → [0, 1)：本文件 CPU 侧 lattice 的逐位移植（两次乘法散列＋三步移位混合），同格点同值。
// 只取哈希的高 24 位去当浮点：这个整数与除以 2²⁴ 在浮点里都精确，结果不随显卡的舍入差末位。
float cityHash(ivec2 cell, uint seed) {
  uint hash = uint(cell.x) * 0x27d4eb2du ^ uint(cell.y) * 0x165667b1u ^ seed;
  hash = (hash ^ (hash >> 15u)) * 0x85ebca6bu;
  hash = (hash ^ (hash >> 13u)) * 0xc2b2ae35u;
  return float((hash ^ (hash >> 16u)) >> 8) / 16777216.0;
}

// 区间 [lo, hi] 的隶属度（0–1）：两沿各按像素足迹 fw 过渡。
float cityBand(float value, float lo, float hi, float fw) {
  return smoothstep(lo - fw, lo + fw, value) * (1.0 - smoothstep(hi - fw, hi + fw, value));
}

// 细线：离线中心 offset（米，带符号）、半宽 halfWidth；fw＝坐标的像素足迹。足迹超过线宽后线随之变淡。
float cityLine(float offset, float halfWidth, float fw) {
  return 1.0 - smoothstep(halfWidth - fw, halfWidth + fw, abs(offset));
}

// 中心虚线：亮 ${CITY_DASH_ON} 米、灭 ${CITY_DASH_OFF} 米；along＝沿路坐标（米）。亮段摆在周期正中，两端都不落在
// fract 的接缝上。
float cityDash(float along) {
  float offset = abs(fract(along / CITY_DASH_PERIOD) - 0.5);
  float fw = fwidth(offset);
  return 1.0 - smoothstep(CITY_DASH_LIT_HALF - fw, CITY_DASH_LIT_HALF + fw, offset);
}

// 离场地边界线的距离 edge（米，场地内为负）。直段上就是到场地矩形的距离；角部随人行道外沿的圆角走：
// 人行道外沿是半宽半深各加 uCityRing.x、圆角半径 uCityRing.y 的圆角矩形，内缩 uCityRing.x 后就是这里量
// 距离的轮廓。于是环路内沿（edge＝uCityRing.x）与人行道外沿重合；外沿（edge＝CITY_RING_OUTER）整个落在
// 布点表的 edge＝CITY_RING_OUTER 之内（角部最多收进 0.6 m），楼压不上环路。
float cityEdge(vec2 xz) {
  vec2 inset = uCitySite - vec2(uCityRing.y - uCityRing.x);
  return length(max(abs(xz) - inset, vec2(0.0))) - uCityRing.y + uCityRing.x;
}

// 到最近一条街中心线的垂距，带符号、未取绝对值，x / y 各对应法线沿该轴的街线。同 cityStreetField：
// t＝|c|−格网原点，k＝max(floor(t/街距＋0.5), 0)，垂距＝t−街距·k（k＝0 就是环路中心线）。中央带切开（子格数 ≥ 2）
// 且 |c| 小于格网原点的那一向改以 q＝c＋格网原点 量：垂距＝q−节距·floor(q/节距＋0.5)——k＝0 与 k＝子格数 就是
// 两侧环路中心线，中间的 k 是横街；没切开时原点以内只有 t（k＝0）。footprint 是垂距的像素足迹：换量法的那一向
// 在原点以内取 q 的足迹（q 是连续量；垂距在子格与子格之间跳变、在负侧环路中心线折成 V 形，取它自己的足迹会
// 窜高或塌成 0），其余照旧取垂距自己的。两种量法在环路中心线上都是 0。
void cityStreetOffset(vec2 xz, out vec2 offset, out vec2 footprint) {
  vec2 t = abs(xz) - uCityLattice.xy;
  vec2 k = max(floor(t / uCityLattice.z + 0.5), vec2(0.0));
  offset = t - uCityLattice.z * k;
  footprint = fwidth(offset);
  vec2 q = xz + uCityLattice.xy;
  // 切开（子格数 ≥ 2）且在原点以内（t ≤ 0）的那一向才换量法；子格数＝1 时 cut 恒为 0，与旧式逐位相同。
  vec2 cut = step(vec2(1.5), uCityCentral.xy) * step(t, vec2(0.0));
  offset = mix(offset, q - uCityCentral.zw * floor(q / uCityCentral.zw + 0.5), cut);
  footprint = mix(footprint, fwidth(q), cut);
}

// 街区所在格的下标（同 cityCellIndex）。原点以外（|c| ≥ 格网原点）：正侧自 1 起（第 k 圈是 k）、负侧是 −(k＋子格数)；
// 原点以内是中央带的子格 clamp(floor(q/节距), 0, 子格数−1)−(子格数−1)，即 −(子格数−1)…0。子格数＝1 时就是
// 旧式：中央带 0、两侧 ±k。
vec2 cityCell(vec2 xz) {
  vec2 t = abs(xz) - uCityLattice.xy;
  vec2 outside = step(vec2(0.0), t);
  vec2 outer = (floor(t / uCityLattice.z) + 1.0) * sign(xz);
  vec2 q = xz + uCityLattice.xy;
  vec2 central = clamp(floor(q / uCityCentral.zw), vec2(0.0), uCityCentral.xy - 1.0) - (uCityCentral.xy - 1.0);
  return mix(central, outer, outside);
}

// 铺装明暗三层（环境噪声图，各转一个角度取样）：.b 周期 ${PAVE_BROAD_PERIOD} m ±${(PAVE_BROAD_GAIN * 100).toFixed(0)}%、.r 周期
// ${PAVE_MID_PERIOD} m ±${(PAVE_MID_GAIN * 100).toFixed(0)}%、.a 周期 ${PAVE_FINE_PERIOD} m ±${(PAVE_FINE_GAIN * 100).toFixed(0)}%。
float cityPavingShade(vec2 xz) {
  float broad = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[0])}) / ${PAVE_BROAD_PERIOD.toFixed(1)}).b;
  float middle = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[1])}) / ${PAVE_MID_PERIOD.toFixed(1)}).r;
  float fine = texture2D(uTerrainNoise,
    terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[2])}) / ${PAVE_FINE_PERIOD.toFixed(1)}).a;
  return (1.0 + ${noiseGain(PAVE_BROAD_GAIN)} * (broad - 0.5)) * (1.0 + ${noiseGain(PAVE_MID_GAIN)} * (middle - 0.5))
    * (1.0 + ${noiseGain(PAVE_FINE_GAIN)} * (fine - 0.5));
}

// 街区框：格下标 cell（同 cityCell）所在街区的中心、半边长（世界 xz）与长边朝向（alongX＝1 长边沿 x），按格下标
// 反推。中央带的子格（下标 −(子格数−1)…0，第 j＝下标＋子格数−1 个）：中心＝−格网原点＋(j＋0.5)×节距、半长＝半节距
// 减半街宽；其余是常规街区——正侧下标 k＋1、负侧下标 −(k＋子格数) 都是第 k 圈，中心＝±(格网原点＋(k＋0.5)×街距)、
// 半长＝半街距减半街宽。子格数＝1 时就是旧式：中央带一整条（中心 0、半长＝格网原点−半街宽）、两侧 ±k。
void cityBlockFrame(vec2 cell, out vec2 center, out vec2 halfSize, out float alongX) {
  // 中央子格＝下标不大于 0、且大于 −子格数（负侧的常规格自 −子格数起）。
  vec2 central = step(cell, vec2(0.0)) * step(1.0 - uCityCentral.xy, cell);
  vec2 regular = 1.0 - central;
  // 常规街区的圈数：正侧＝下标−1，负侧＝−下标−子格数。
  vec2 ring = mix(-cell - uCityCentral.xy, cell - 1.0, step(0.5, cell));
  center = central * (-uCityLattice.xy + (cell + uCityCentral.xy - 0.5) * uCityCentral.zw)
    + regular * sign(cell) * (uCityLattice.xy + (ring + 0.5) * uCityLattice.z);
  halfSize = central * (0.5 * uCityCentral.zw - uCityLattice.w)
    + regular * (0.5 * uCityLattice.z - uCityLattice.w);
  alongX = step(halfSize.y, halfSize.x);
}

// 区间 [lo, hi] 的隶属度，按足迹 fw 抗锯齿（cityBand 的坐标版：value 可以是带符号的坐标）。
float citySpan(float value, float lo, float hi, float fw) {
  return smoothstep(lo - fw, lo + fw, value) * (1.0 - smoothstep(hi - fw, hi + fw, value));
}

// 值噪声（取值 0–1）：四个格点哈希按平滑权重双线性插值，position 以格计。街区草坪的色斑用它，不取环境噪声图——
// 那张图是方格上的 fBm，远处按 mip 取平均后只剩最粗的几层，草坪会排成规则的棋盘格。
float cityValueNoise(vec2 position, uint seed) {
  vec2 cell = floor(position);
  vec2 weight = position - cell;
  weight = weight * weight * (3.0 - 2.0 * weight);
  ivec2 corner = ivec2(cell);
  return mix(
    mix(cityHash(corner, seed), cityHash(corner + ivec2(1, 0), seed), weight.x),
    mix(cityHash(corner + ivec2(0, 1), seed), cityHash(corner + ivec2(1, 1), seed), weight.x),
    weight.y);
}

// 街区草坪：两色按两层值噪声连续混合（不做两截色的硬分——那会把噪声的方格读成一格一格的色块）；取样坐标先
// 转角、再被环境噪声图的两个通道扭开（打散方格）。每层按自己的像素足迹淡出：足迹超过五分之一格，这一层就回到
// 平均值——远处的草坪是均匀的两色中点，不再有格子。
vec3 cityLawn(vec2 xz) {
  vec2 warpSource = terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[6])}) / ${PAVE_LAWN_WARP_CELL.toFixed(1)};
  vec2 warp = vec2(texture2D(uTerrainNoise, warpSource + vec2(0.37, 0.11)).g,
    texture2D(uTerrainNoise, warpSource + vec2(0.71, 0.53)).b) - 0.5;
  vec2 spot = terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[5])}) / ${PAVE_LAWN_CELL.toFixed(1)}
    + warp * ${PAVE_LAWN_WARP.toFixed(1)};
  vec2 spotFw = fwidth(spot);
  float broadKeep = 1.0 - smoothstep(0.03, 0.2, max(spotFw.x, spotFw.y));
  float detailKeep = 1.0 - smoothstep(0.03, 0.2, 2.7 * max(spotFw.x, spotFw.y));
  float broad = (cityValueNoise(spot, ${PAVE_LAWN_SEED}u) - 0.5) * broadKeep;
  float fine = (cityValueNoise(spot * 2.7 + 13.7, ${PAVE_LAWN_SEED + 3}u) - 0.5) * detailKeep;
  return mix(CITY_LAWN, CITY_LAWN_PALE, clamp(0.5 + 0.7 * broad + 0.3 * fine, 0.0, 1.0));
}

// 一行树里的一棵。u 是片元沿长边的局部坐标；行号 side：0 / 1＝v 负 / 正一侧的绿化带（带的中线离小路内沿半个
// 带宽），2＝庭院中线。沿带每 CITY_TREE_PITCH m 一格，片元落在哪一格就取哪一棵（两端夹住），shift 再沿带挪
// shift 格（看邻树的树影用）；格内沿带抖动 ±CITY_TREE_JITTER_U m、横向 ±CITY_TREE_JITTER_V m。键与布点表
// planCityTrees 同式：行键＝格下标 z×4＋行号，序号键＝格下标 x×64＋序号；各随机量用 CITY_TREE_SEED 起的五个 seed。
void cityTreeAt(float u, float side, float along, float across, vec2 cell, float shift,
    out vec2 treeUv, out float radius, out float tint, out ivec2 key) {
  float count = max(floor((along - 2.0 * ${CITY_BLOCK_PATH.toFixed(1)}) / CITY_TREE_PITCH), 1.0);
  float index = clamp(floor((u + along / 2.0 - ${CITY_BLOCK_PATH.toFixed(1)}) / CITY_TREE_PITCH), 0.0, count - 1.0);
  index = clamp(index + shift, 0.0, count - 1.0);
  key = ivec2(int(cell.y) * 4 + int(side), int(cell.x) * 64 + int(index));
  float strip = side < 1.5 ? (side - 0.5) * 2.0 * (across / 2.0 - ${CITY_BLOCK_PATH.toFixed(1)} - ${CITY_BLOCK_VERGE.toFixed(1)} / 2.0) : 0.0;
  treeUv = vec2(
    -along / 2.0 + ${CITY_BLOCK_PATH.toFixed(1)} + (index + 0.5) * CITY_TREE_PITCH
      + (cityHash(key, CITY_TREE_SEED + 1u) - 0.5) * 2.0 * CITY_TREE_JITTER_U,
    strip + (cityHash(key, CITY_TREE_SEED + 2u) - 0.5) * 2.0 * CITY_TREE_JITTER_V);
  radius = mix(CITY_TREE_RADIUS_MIN, CITY_TREE_RADIUS_MAX, cityHash(key, CITY_TREE_SEED + 3u));
  tint = cityHash(key, CITY_TREE_SEED + 4u);
}

// 立体树的留存：与布点表逐棵同判——哈希不大于留存率（r ≤ CITY_TREE_FADE.x 为 1，到 .y 降到 0）才留。
float cityTreeKept(ivec2 key, float r) {
  return step(cityHash(key, CITY_TREE_SEED + 5u), 1.0 - smoothstep(CITY_TREE_FADE.x, CITY_TREE_FADE.y, r));
}

// 树影：地面上沿日光方向拉长的一块椭圆，中心朝背光方向偏「冠的当量高度 × 冠半径 × 日光斜率」（斜率＝cot 高度角，
// 封顶）。只压暗不换色；太阳在地平线下（方向为零）时不画；像素足迹超过冠半径后摊成淡影，再远就退出。
float cityTreeShadow(vec2 xz, vec2 treeXz, float radius, float footprint) {
  vec2 sunXz = uCityPlotSun.xz;
  float slope = min(length(sunXz) / max(uCityPlotSun.y, 1e-3), ${PAVE_TREE_SLOPE_MAX.toFixed(1)});
  vec2 toSun = sunXz / max(length(sunXz), 1e-3);
  vec2 delta = xz - treeXz + toSun * (${PAVE_TREE_HEIGHT.toFixed(1)} * radius * slope);
  float along = dot(delta, toSun);
  // 到影心的归一化距离：横向半轴＝冠半径，沿光半轴＝冠半径×sqrt(1＋斜率²)。日光在水平面上的投影为零时
  // toSun 与 along 都是零，它就是一个圆。
  float reach2 = (dot(delta, delta) - along * along / (1.0 + slope * slope)) / (radius * radius);
  float fw = footprint / radius;
  return (1.0 - smoothstep(1.0 - fw, 1.0 + fw, sqrt(max(reach2, 0.0))))
    * ${PAVE_TREE_SHADOW.toFixed(2)} * step(1e-3, uCityPlotSun.y) * (1.0 - smoothstep(1.0, 3.0, fw));
}

// 画在地上的树冠：边缘按像素足迹抗锯齿；中心亮、边缘暗（平面的冠从高处看也有个鼓起来的读法），朝阳一侧提亮。
// 明暗只按冠内的距离算（封顶 1）：足迹大时一个片元可以离冠心好几个冠半径远，不封顶边缘压暗会压成负的反照率
// （第二次截图里远处的树列因此成了一条条洋红与亮绿的色带）。足迹大于冠半径后，抗锯齿那道过渡带比冠本身宽得
// 多，覆盖率再按面积比收（整片的积分回到冠的面积），远处的树列不再摊成一条实心的暗带。
vec4 cityTreeCrown(vec2 xz, vec2 treeXz, float radius, float tint, float footprint) {
  vec2 delta = xz - treeXz;
  float lengthDelta = max(length(delta), 1e-3);
  float reach = lengthDelta / radius;
  float inside = min(reach, 1.0);
  float fw = footprint / radius;
  vec2 sunXz = uCityPlotSun.xz;
  float litSide = 0.5 + 0.5 * dot(delta / lengthDelta, sunXz / max(length(sunXz), 1e-3))
    * step(1e-3, uCityPlotSun.y);
  vec3 color = mix(CITY_TREE, CITY_TREE_LIGHT, tint)
    * (1.0 - ${PAVE_TREE_RIM.toFixed(2)} * inside * inside) * (1.0 + ${PAVE_TREE_SUN.toFixed(2)} * (litSide - 0.5));
  float cover = (1.0 - smoothstep(1.0 - fw, 1.0 + fw, reach)) * min(1.0, 3.0 / max(fw * fw, 1e-3));
  return vec4(color, cover);
}

// 街区地面：返回 rgb＝反照率、a＝粗糙度。hard 是同一块地的硬质铺装（混凝土大板或暖色铺装，已带板缝与明暗），
// paving 是它的明暗（停车场沿用）。街区以硬质为主，改动只有三处：贴着两条长边、小路以内的路侧绿化带；多层街区
// 两排楼之间（两排的硬质带到对面硬质带）的草坪庭院；低层街区七成在楼排两侧各铺一片停车场——自楼排硬质带的外沿
// 到绿化带前让 CITY_BLOCK_PARKING_SETBACK m，两排车位夹一条通道、周而复始，画车位线（其余低层街区在楼排两侧各留
// 一条略暗的货场）。整块硬质的街区（广场）只有硬质。树：绿化带与庭院中线各一行，每棵都在地上画树影；立体树留下的位置树冠由几何去画，其余（远处）画在
// 地上。楼下的部分被楼盖着，不必贴着楼的占地画。
vec4 cityBlockGround(vec2 xz, vec2 cell, vec4 hard, float paving, float markingFade) {
  vec4 info = texelFetch(uCityBlockMap,
    clamp(ivec2(cell) + ivec2(${CITY_BLOCK_MAP_HALF}), ivec2(0), ivec2(${CITY_BLOCK_MAP_SIZE - 1})), 0);
  float hasBlock = step(0.0, info.x);
  vec2 center;
  vec2 halfSize;
  float alongX;
  cityBlockFrame(cell, center, halfSize, alongX);
  vec2 local = xz - center;
  vec2 localFw = fwidth(local);
  float u = mix(local.y, local.x, alongX);
  float v = mix(local.x, local.y, alongX);
  float uFw = mix(localFw.y, localFw.x, alongX);
  float vFw = mix(localFw.x, localFw.y, alongX);
  float along = 2.0 * mix(halfSize.y, halfSize.x, alongX);
  float across = 2.0 * mix(halfSize.x, halfSize.y, alongX);
  float kind = info.x;
  // 有绿化的街区：布点表里枚举到的、且不是整块硬质的广场（a 分量不小于比例）。
  float planted = hasBlock * step(${CITY_BLOCK_PLAZA_RATIO.toFixed(2)}, info.w);
  float low = 1.0 - step(0.5, kind);
  float mid = step(0.5, kind) * (1.0 - step(1.5, kind));
  float inner = along / 2.0 - ${CITY_BLOCK_PATH.toFixed(1)};

  // 路侧绿化带（街区窄到放不下小路加两侧绿化带时没有）：|v| 自小路内沿（vergeRoom）到街区边线的那一条。
  float vergeRoom = across / 2.0 - ${CITY_BLOCK_PATH.toFixed(1)} - ${CITY_BLOCK_VERGE.toFixed(1)};
  float hasVerge = step(0.0, vergeRoom);
  float verge = planted * hasVerge * citySpan(abs(v), vergeRoom, across / 2.0, vFw)
    * citySpan(abs(u), 0.0, inner, uFw);
  // 多层街区的草坪庭院：自两排的硬质带到对面硬质带；两排之间连 2 m 都剩不下时没有。
  float courtRoom = min(across / 4.5, across / 2.0 - 13.0) - ${CITY_MID_STRIP.toFixed(1)};
  float hasCourt = step(2.0, courtRoom);
  float court = planted * mid * hasCourt * (1.0 - citySpan(abs(v), courtRoom, across, vFw))
    * citySpan(abs(u), 0.0, inner, uFw);
  float grass = max(verge, court);

  // 停车场（只低层街区有，g 分量不大于比例）：楼排两侧各一片；没有停车场的低层街区在楼排两侧各留一条货场
  // （宽 CITY_BLOCK_YARD_DEPTH m，大板地面压暗一成）。
  float lowDepth = min(clamp(${CITY_LOW_DEPTH_RATIO.toFixed(2)} * across, ${CITY_LOW_DEPTH[0].toFixed(1)}, ${CITY_LOW_DEPTH[1].toFixed(1)}),
    across - 10.0);
  float lotInner = lowDepth / 2.0 + 3.0;
  float lotOuter = across / 2.0 - ${CITY_BLOCK_PATH.toFixed(1)} - ${CITY_BLOCK_VERGE.toFixed(1)} - ${CITY_BLOCK_PARKING_SETBACK.toFixed(1)};
  float parked = step(info.y, ${CITY_BLOCK_PARKING_RATIO.toFixed(2)});
  float lotU = citySpan(abs(u), 0.0, inner - 2.0, uFw);
  float parking = planted * low * parked * citySpan(abs(v), lotInner, lotOuter, vFw) * lotU;
  float yard = planted * low * (1.0 - parked)
    * citySpan(abs(v), lotInner, lotInner + ${CITY_BLOCK_YARD_DEPTH.toFixed(1)}, vFw) * lotU;
  // 车位线：自停车场内沿起，每「车位深＋通道＋车位深」一轮，两排车位各画一道沿 u 每 ${CITY_PARKING_STALL} m 的线。
  float lotPeriod = 2.0 * ${CITY_PARKING_STALL_DEPTH.toFixed(1)} + ${CITY_PARKING_AISLE.toFixed(1)};
  float lotCell = max(abs(v) - lotInner, 0.0);
  lotCell -= lotPeriod * floor(lotCell / lotPeriod);
  float stallRows = min(1.0, citySpan(lotCell, 0.0, ${CITY_PARKING_STALL_DEPTH.toFixed(1)}, vFw)
    + citySpan(lotCell, ${CITY_PARKING_STALL_DEPTH.toFixed(1)} + ${CITY_PARKING_AISLE.toFixed(1)}, lotPeriod, vFw));
  float stall = (fract(u / ${CITY_PARKING_STALL.toFixed(1)} + 0.5) - 0.5) * ${CITY_PARKING_STALL.toFixed(1)};
  float stallLine = stallRows * cityLine(stall, ${(CITY_MARKING_WIDTH / 2).toFixed(4)}, uFw) * markingFade * parking;

  // 树：片元在 v 的哪一侧就找哪一侧绿化带的那棵，多层街区再找庭院中线的那棵。树影会沿带伸进邻格，所以每行多看
  // 一棵——沿带朝阳那一侧的邻树（影子朝背光方向落，落进本格的是它的）；横向没有邻树：两行隔着几十米。
  float footprint = max(fwidth(xz.x), fwidth(xz.y));
  float sunAlong = mix(uCityPlotSun.z, uCityPlotSun.x, alongX);
  float side = step(0.0, v);
  vec2 vergeUv;
  float vergeRadius;
  float vergeTint;
  ivec2 vergeKey;
  cityTreeAt(u, side, along, across, cell, 0.0, vergeUv, vergeRadius, vergeTint, vergeKey);
  vec2 courtUv;
  float courtRadius;
  float courtTint;
  ivec2 courtKey;
  cityTreeAt(u, 2.0, along, across, cell, 0.0, courtUv, courtRadius, courtTint, courtKey);
  vec2 vergeNextUv;
  float vergeNextRadius;
  float vergeNextTint;
  ivec2 vergeNextKey;
  cityTreeAt(u, side, along, across, cell, sign(sunAlong), vergeNextUv, vergeNextRadius, vergeNextTint, vergeNextKey);
  vec2 courtNextUv;
  float courtNextRadius;
  float courtNextTint;
  ivec2 courtNextKey;
  cityTreeAt(u, 2.0, along, across, cell, sign(sunAlong), courtNextUv, courtNextRadius, courtNextTint, courtNextKey);
  // 局部 uv → 世界 xz（长边沿 z 时两个分量对调）。
  vec2 vergeXz = center + mix(vec2(vergeUv.y, vergeUv.x), vergeUv, alongX);
  vec2 courtXz = center + mix(vec2(courtUv.y, courtUv.x), courtUv, alongX);
  vec2 vergeNextXz = center + mix(vec2(vergeNextUv.y, vergeNextUv.x), vergeNextUv, alongX);
  vec2 courtNextXz = center + mix(vec2(courtNextUv.y, courtNextUv.x), courtNextUv, alongX);
  float vergeLive = planted * hasVerge;
  float courtLive = planted * mid * hasCourt;
  // 立体树留下的位置（kept）只画树影，树冠由几何去画。
  float vergePaint = vergeLive * (1.0 - cityTreeKept(vergeKey, length(vergeXz)));
  float courtPaint = courtLive * (1.0 - cityTreeKept(courtKey, length(courtXz)));
  float treeShadow = max(
    max(cityTreeShadow(xz, vergeXz, vergeRadius, footprint), cityTreeShadow(xz, vergeNextXz, vergeNextRadius, footprint)) * vergeLive,
    max(cityTreeShadow(xz, courtXz, courtRadius, footprint), cityTreeShadow(xz, courtNextXz, courtNextRadius, footprint)) * courtLive);
  vec4 vergeCrown = cityTreeCrown(xz, vergeXz, vergeRadius, vergeTint, footprint);
  vec4 courtCrown = cityTreeCrown(xz, courtXz, courtRadius, courtTint, footprint);
  float vergeCover = vergeCrown.a * vergePaint;
  float courtCover = courtCrown.a * courtPaint;

  vec3 color = mix(hard.rgb, hard.rgb * ${PAVE_YARD_TINT.toFixed(2)}, yard);
  color = mix(color, CITY_PARKING * paving, parking);
  color = mix(color, CITY_PARKING_LINE, stallLine);
  color = mix(color, cityLawn(xz), grass);
  color *= 1.0 - treeShadow;
  color = mix(color, mix(vergeCrown.rgb, courtCrown.rgb, step(vergeCover, courtCover)), max(vergeCover, courtCover));
  return vec4(color, mix(hard.a, 0.96, max(grass, parking)));
}

// 铺装程度：场地矩形以外为 1（草坪归场地的地面图层），自城市半径 R 起 1000 m 内淡回郊野。
float paveWeight() {
  vec2 xz = vGroundWorldPosition.xz;
  float outside = step(0.0, max(abs(xz.x) - uCitySite.x, abs(xz.y) - uCitySite.y));
  return outside * (1.0 - smoothstep(uCityFade.x, uCityFade.y, length(xz)));
}

vec4 paveSurface() {
  vec2 xz = vGroundWorldPosition.xz;
  // 细线按相机距离淡出：标线 ${CITY_MARKING_FADE[0]}–${CITY_MARKING_FADE[1]} m，地面分缝 ${CITY_JOINT_FADE[0]}–${CITY_JOINT_FADE[1]} m。
  float cameraRange = distance(cameraPosition, vGroundWorldPosition);
  float markingFade = 1.0 - smoothstep(${CITY_MARKING_FADE[0].toFixed(1)}, ${CITY_MARKING_FADE[1].toFixed(1)}, cameraRange);
  float jointFade = 1.0 - smoothstep(${CITY_JOINT_FADE[0].toFixed(1)}, ${CITY_JOINT_FADE[1].toFixed(1)}, cameraRange);

  // 距离场与像素足迹。足迹一律取自带符号、随屏幕平滑变化的坐标，不取自带折角的距离：距离在线中心折成
  // V 形，那里的 fwidth 会塌成 0，抗锯齿就失效了。
  float edge = cityEdge(xz);
  float edgeFw = fwidth(edge);
  vec2 offset;
  vec2 axesFw;
  cityStreetOffset(xz, offset, axesFw);
  vec2 axes = abs(offset);
  // 离哪条街线近（alongZ＝1：法线沿 x 的那条更近，街沿 z 走）：车行道与人行道带的分界取两条线里近的
  // 那条。
  float alongZ = step(axes.x, axes.y);
  float street = mix(axes.y, axes.x, alongZ);
  float streetFw = mix(axesFw.y, axesFw.x, alongZ);

  // 沥青（环路车行道与街道同色）：.r 周期 ${ASPHALT_FINE_PERIOD} m ±${(ASPHALT_FINE_GAIN * 100).toFixed(0)}%、.g 周期
  // ${ASPHALT_BROAD_PERIOD} m ±${(ASPHALT_BROAD_GAIN * 100).toFixed(0)}%。
  vec3 asphalt = CITY_ASPHALT
    * (1.0 + ${noiseGain(ASPHALT_FINE_GAIN)} * (texture2D(uTerrainNoise,
      terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[3])}) / ${ASPHALT_FINE_PERIOD.toFixed(1)}).r - 0.5))
    * (1.0 + ${noiseGain(ASPHALT_BROAD_GAIN)} * (texture2D(uTerrainNoise,
      terrainRotate(xz, ${rotationArguments(PAVE_NOISE_ANGLES[4])}) / ${ASPHALT_BROAD_PERIOD.toFixed(1)}).g - 0.5));

  // 环路：两侧带压暗；中心虚线在 edge＝uCityRing.z，两条实线在 edge＝CITY_RING_LINE_INNER / OUTER。沿路坐标
  // 取离得近的那条边所平行的轴。
  vec2 beyond = max(abs(xz) - uCitySite, vec2(0.0));
  float ringAlong = mix(xz.x, xz.y, step(beyond.y, beyond.x));
  float sideBand = clamp(1.0 - smoothstep(CITY_RING_LINE_INNER - edgeFw, CITY_RING_LINE_INNER + edgeFw, edge)
    + smoothstep(CITY_RING_LINE_OUTER - edgeFw, CITY_RING_LINE_OUTER + edgeFw, edge), 0.0, 1.0);
  float ringMark = min(1.0, cityLine(edge - uCityRing.z, CITY_MARKING_HALF, edgeFw) * cityDash(ringAlong)
    + cityLine(edge - CITY_RING_LINE_INNER, CITY_MARKING_HALF, edgeFw)
    + cityLine(edge - CITY_RING_LINE_OUTER, CITY_MARKING_HALF, edgeFw)) * markingFade;
  vec4 ringSurface = vec4(mix(asphalt * mix(1.0, ${CITY_RING_BAND_TINT.toFixed(2)}, sideBand), CITY_MARKING, ringMark),
    mix(CITY_ASPHALT_ROUGHNESS, CITY_MARKING_ROUGHNESS, ringMark));

  // 街道（street＜半街宽）：沥青＋中心虚线，沿街坐标取另一轴。两条街线各算一次取大：十字路口里两向的
  // 虚线都穿过去。
  float streetMark = max(cityLine(offset.x, CITY_MARKING_HALF, axesFw.x) * cityDash(xz.y),
    cityLine(offset.y, CITY_MARKING_HALF, axesFw.y) * cityDash(xz.x)) * markingFade;
  vec4 streetSurface = vec4(mix(asphalt, CITY_MARKING, streetMark),
    mix(CITY_ASPHALT_ROUGHNESS, CITY_MARKING_ROUGHNESS, streetMark));

  // 街侧人行道带（半街宽 ≤ street＜CITY_WALK_OUTER）：贴着车行道一道 ${CITY_STREET_CURB_LINE_WIDTH} m 宽的路缘暗线。
  float paving = cityPavingShade(xz);
  float curb = max(cityLine(axes.x - CITY_CURB_LINE_CENTER, CITY_CURB_LINE_HALF, axesFw.x),
    cityLine(axes.y - CITY_CURB_LINE_CENTER, CITY_CURB_LINE_HALF, axesFw.y)) * markingFade;
  vec4 walkSurface = vec4(mix(CITY_STREET_SIDEWALK * paving, CITY_CURB_LINE, curb), CITY_PAVING_ROUGHNESS);

  // 街区地面：两成街区（按所在格下标哈希）换暖色铺装、板 ${CITY_WARM_SLAB}×${CITY_WARM_SLAB} m，其余混凝土大板
  // ${CITY_BLOCK_SLAB}×${CITY_BLOCK_SLAB} m；逐板明暗 ±${(CITY_SLAB_SHADE * 100).toFixed(0)}%（板格下标哈希）。板缝是世界坐标网格：两轴
  // 各自 fract，缝以格线为中心、宽 ${CITY_BLOCK_SLAB_JOINT} m。
  float warm = step(cityHash(ivec2(cityCell(xz)), ${PAVE_BLOCK_SEED}u), ${CITY_WARM_PAVING_RATIO.toFixed(2)});
  float slab = mix(${CITY_BLOCK_SLAB.toFixed(1)}, ${CITY_WARM_SLAB.toFixed(1)}, warm);
  vec2 grid = xz / slab;
  vec2 within = fract(grid);
  vec2 toLine = min(within, 1.0 - within) * slab;
  vec2 gridFw = fwidth(xz);
  // 像素足迹超过板宽的 1/5 起淡、到 1/2 回到平均值：远处一块板不到几个像素，逐板明暗成了椒盐噪点。
  float plateKeep = 1.0 - smoothstep(0.2, 0.5, max(gridFw.x, gridFw.y) / slab);
  float plateShade = mix(1.0, 1.0 + ${noiseGain(CITY_SLAB_SHADE)} * (cityHash(ivec2(floor(grid)), ${PAVE_PLATE_SEED}u) - 0.5), plateKeep);
  float jointMask = max(1.0 - smoothstep(CITY_JOINT_HALF - gridFw.x, CITY_JOINT_HALF + gridFw.x, toLine.x),
    1.0 - smoothstep(CITY_JOINT_HALF - gridFw.y, CITY_JOINT_HALF + gridFw.y, toLine.y)) * jointFade;
  vec3 plotColor = mix(CITY_BLOCK, CITY_WARM_PAVING, warm) * paving * plateShade;
  // 硬质的街区地面上再画绿化带、庭院、停车场与树。
  vec4 plotSurface = cityBlockGround(xz, cityCell(xz),
    vec4(mix(plotColor, plotColor * ${PAVE_JOINT_TINT.toFixed(2)}, jointMask), CITY_PAVING_ROUGHNESS), paving, markingFade);

  // 合成。环路压过一切（带内街垂距照样有值）；带外按街垂距分车行道、人行道带、街区地面，三者的隶属度
  // 相加恒为 1。
  float ring = cityBand(edge, uCityRing.x, CITY_RING_OUTER, edgeFw);
  float offRoad = smoothstep(uCityLattice.w - streetFw, uCityLattice.w + streetFw, street);
  float offWalk = smoothstep(CITY_WALK_OUTER - streetFw, CITY_WALK_OUTER + streetFw, street);
  vec4 beyondRing = streetSurface * (1.0 - offRoad) + walkSurface * offRoad * (1.0 - offWalk)
    + plotSurface * offRoad * offWalk;
  return mix(beyondRing, ringSurface, ring);
}
`;

/** 各环到场地边界的距离（内缘压边为负；末环＝TERRAIN_EXTENT）。 */
function ringRadii(): Float64Array {
  const radii: number[] = [-RIM_INSET];
  appendGeometric(radii, 0, NEAR_EXTENT, NEAR_STEPS);
  appendGeometric(radii, NEAR_EXTENT, MID_EXTENT, MID_STEPS);
  appendGeometric(radii, MID_EXTENT, TERRAIN_EXTENT, FAR_STEPS);
  return Float64Array.from(radii);
}

/** 自 from 到 to 追加 steps 个环距，相邻环距之比为常数。 */
function appendGeometric(radii: number[], from: number, to: number, steps: number): void {
  // 起点为 0 时等比无定义（0×g 仍为 0）：改取 ρ_i = a·(g^i − 1)，环距照样逐环等比增长。
  const ratio = from > 0 ? (to / from) ** (1 / steps) : 1.3;
  for (let step = 1; step <= steps; step += 1) {
    radii.push(from > 0 ? from * ratio ** step : (to * (ratio ** step - 1)) / (ratio ** steps - 1));
  }
}

/**
 * 各环共用的方位角（自 +x 轴向 +z 轴量起，自 0 起单调递增到不足 2π）。每个象限里，
 * [0, 场地对角线方位] 覆盖 |x| = 半宽 那条边的半边（长 halfDepth），其后覆盖 |z| = 半深 那条边
 * 的半边（长 halfWidth）：按「边长 ÷ 段数」两侧步长相近来分配段数，并保证场地的四个角都是
 * 顶点——内缘折线不切角。
 */
function ringAngles(halfWidth: number, halfDepth: number): Float64Array {
  const angles = new Float64Array(RING_SEGMENTS);
  const perQuadrant = RING_SEGMENTS / 4;
  const corner = Math.atan2(halfDepth, halfWidth);
  const edgeSteps = THREE.MathUtils.clamp(
    Math.round((perQuadrant * halfDepth) / (halfWidth + halfDepth)), 1, perQuadrant - 1,
  );
  const firstQuadrant = new Float64Array(perQuadrant + 1);
  for (let index = 0; index <= perQuadrant; index += 1) {
    firstQuadrant[index] = index <= edgeSteps
      ? (corner * index) / edgeSteps
      : corner + (Math.PI / 2 - corner) * ((index - edgeSteps) / (perQuadrant - edgeSteps));
  }
  for (let index = 0; index < perQuadrant; index += 1) {
    const mirrored = firstQuadrant[perQuadrant - index]!;
    angles[index] = firstQuadrant[index]!;
    angles[perQuadrant + index] = Math.PI - mirrored;
    angles[2 * perQuadrant + index] = Math.PI + firstQuadrant[index]!;
    angles[3 * perQuadrant + index] = 2 * Math.PI - mirrored;
  }
  return angles;
}

/**
 * 场地矩形向外 offset 米的等距线（圆角矩形：直边外移、四角为圆弧）与自原点出发、方位角
 * angle 的射线的交点，写入 out[index]（x）、out[index + 1]（z）。offset 为负时等距线内缩、
 * 四角倒圆——内缘压边就是这样一条落在场地矩形里面的轮廓。
 */
function contourPoint(
  angle: number, offset: number, halfWidth: number, halfDepth: number, out: Float64Array, index: number,
): void {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const alongX = Math.abs(cosine);
  const alongZ = Math.abs(sine);
  // 候选一：|x| = halfWidth + offset 的直边（直段只到 |z| ≤ halfDepth）；
  // 候选二：|z| = halfDepth + offset 的直边（直段只到 |x| ≤ halfWidth）。
  // 两者的直段在方位角上不重叠；都落不进直段，射线就打在角部圆弧上——解一元二次取外侧重根。
  const reachX = alongX > 0 ? (halfWidth + offset) / alongX : Infinity;
  const reachZ = alongZ > 0 ? (halfDepth + offset) / alongZ : Infinity;
  let x: number;
  let z: number;
  if (reachX * alongZ <= halfDepth) {
    x = Math.sign(cosine) * (halfWidth + offset);
    z = x * (sine / cosine);
  } else if (reachZ * alongX <= halfWidth) {
    z = Math.sign(sine) * (halfDepth + offset);
    x = z * (cosine / sine);
  } else {
    const projection = halfWidth * alongX + halfDepth * alongZ;
    const reach = projection + Math.sqrt(Math.max(
      projection * projection - (halfWidth * halfWidth + halfDepth * halfDepth - offset * offset), 0,
    ));
    x = reach * cosine;
    z = reach * sine;
  }
  out[index] = x;
  out[index + 1] = z;
}

interface TerrainMesh {
  geometry: THREE.BufferGeometry;
  /** 各环到场地边界的距离与各环共用的方位角（网格表面高度查询用）。 */
  radii: Float64Array;
  angles: Float64Array;
}

function buildTerrainMesh(width: number, depth: number, city: CityMetrics): TerrainMesh {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const radii = ringRadii();
  const angles = ringAngles(halfWidth, halfDepth);
  const ringCount = radii.length;
  const vertexCount = ringCount * RING_SEGMENTS;

  // 1) 平面位置。高度须按「本地点的采样间距」带限，要先落位。
  const planar = new Float64Array(vertexCount * 2);
  for (let ring = 0; ring < ringCount; ring += 1) {
    for (let segment = 0; segment < RING_SEGMENTS; segment += 1) {
      contourPoint(
        angles[segment]!, radii[ring]!, halfWidth, halfDepth, planar, (ring * RING_SEGMENTS + segment) * 2,
      );
    }
  }

  // 2) 逐顶点：高度、法线、UV。
  const positions = new Float32Array(vertexCount * 3);
  const normals = new Float32Array(vertexCount * 3);
  const uvs = new Float32Array(vertexCount * 2);
  const sample: TerrainSample = { height: 0, mountain: 0 };
  // 各环共用两个量：环距（取相邻两段的大者——顶点的分辨率由较粗的一段决定）与郊野起伏场
  // 在场地中心的取值。中心取值整环同一个：逐顶点取的话相邻顶点略有出入，高度场里会多出
  // 一层随顶点抖动的噪声。
  const ringSpacing = new Float64Array(ringCount);
  const ringLevels = new Float64Array(ringCount);
  for (let ring = 0; ring < ringCount; ring += 1) {
    const inner = ring > 0 ? radii[ring]! - radii[ring - 1]! : 0;
    const outer = ring < ringCount - 1 ? radii[ring + 1]! - radii[ring]! : 0;
    ringSpacing[ring] = Math.max(inner, outer);
    ringLevels[ring] = rollingLevelAt(ringSpacing[ring]!);
  }
  // 邻点取它自己离场地中心的距离：升起带里包络自身的坡度也进入法线。
  const heightAt = (x: number, z: number, ring: number, spacing: number): number => {
    sampleTerrain(x, z, Math.hypot(x, z), spacing, ringLevels[ring]!, city, sample);
    return sample.height;
  };
  for (let ring = 0; ring < ringCount; ring += 1) {
    const radial = ringSpacing[ring]!;
    for (let segment = 0; segment < RING_SEGMENTS; segment += 1) {
      const base = ring * RING_SEGMENTS + segment;
      const x = planar[base * 2]!;
      const z = planar[base * 2 + 1]!;
      positions[base * 3] = x;
      positions[base * 3 + 2] = z;
      // 与场地地面同式（PlaneGeometry 经 rotateX(−π/2)：v 沿 −z 增大）。
      uvs[base * 2] = (x + halfWidth) / LAWN_TILE_METERS;
      uvs[base * 2 + 1] = (halfDepth - z) / LAWN_TILE_METERS;
      if (Math.hypot(x, z) <= city.buildFar) {
        // 城市带（按离场地中心的距离，同一环上内外有别）：与场地草坪相同的高度（0，唯独内缘
        // 压边垫在草坪下面）与法线（朝上）。
        positions[base * 3 + 1] = ring === 0 ? -RIM_DROP : 0;
        normals[base * 3 + 1] = 1;
        continue;
      }
      const previous = (ring * RING_SEGMENTS + (segment + RING_SEGMENTS - 1) % RING_SEGMENTS) * 2;
      const next = (ring * RING_SEGMENTS + (segment + 1) % RING_SEGMENTS) * 2;
      const arc = Math.max(
        Math.hypot(x - planar[previous]!, z - planar[previous + 1]!),
        Math.hypot(x - planar[next]!, z - planar[next + 1]!),
      );
      const spacing = Math.max(radial, arc);
      positions[base * 3 + 1] = heightAt(x, z, ring, spacing);
      // 法线取高度场的中心差分：比逐面法线平滑——粗网格上明暗仍按真实坡面过渡。
      const epsilon = THREE.MathUtils.clamp(spacing / 4, 0.5, 100);
      const aheadX = heightAt(x + epsilon, z, ring, spacing);
      const behindX = heightAt(x - epsilon, z, ring, spacing);
      const aheadZ = heightAt(x, z + epsilon, ring, spacing);
      const behindZ = heightAt(x, z - epsilon, ring, spacing);
      const slopeX = (aheadX - behindX) / (2 * epsilon);
      const slopeZ = (aheadZ - behindZ) / (2 * epsilon);
      const inverseLength = 1 / Math.sqrt(slopeX * slopeX + slopeZ * slopeZ + 1);
      normals[base * 3] = -slopeX * inverseLength;
      normals[base * 3 + 1] = inverseLength;
      normals[base * 3 + 2] = -slopeZ * inverseLength;
    }
  }

  // 3) 索引：自上往下看逆时针绕序＝正面朝上；从地下看背面被剔除（材质保持 FrontSide）。
  const indices = new Uint16Array((ringCount - 1) * RING_SEGMENTS * 6);
  let cursor = 0;
  for (let ring = 0; ring < ringCount - 1; ring += 1) {
    for (let segment = 0; segment < RING_SEGMENTS; segment += 1) {
      const innerVertex = ring * RING_SEGMENTS + segment;
      const innerNext = ring * RING_SEGMENTS + (segment + 1) % RING_SEGMENTS;
      const outerVertex = innerVertex + RING_SEGMENTS;
      const outerNext = innerNext + RING_SEGMENTS;
      indices[cursor++] = innerVertex;
      indices[cursor++] = innerNext;
      indices[cursor++] = outerVertex;
      indices[cursor++] = innerNext;
      indices[cursor++] = outerNext;
      indices[cursor++] = outerVertex;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  return { geometry, radii, angles };
}

/**
 * 下垫面：场地矩形在 y = −UNDERLAY_DEPTH 的底板＋沿场地边界自 y=0 垂直向下的裙边（面朝
 * 场地内——自上往下看进洞时看到的是裙边内侧）。
 */
function buildUnderlayGeometry(width: number, depth: number): THREE.BufferGeometry {
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const floor = -UNDERLAY_DEPTH;
  // 场地矩形的四个角（沿边界依次相邻）与各边朝向场地内的法线。
  const corners: Array<[number, number, number]> = [
    [-halfWidth, 0, -halfDepth], [halfWidth, 0, -halfDepth],
    [halfWidth, 0, halfDepth], [-halfWidth, 0, halfDepth],
  ];
  const inward: Array<[number, number, number]> = [[0, 0, 1], [-1, 0, 0], [0, 0, -1], [1, 0, 0]];
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  /** 一个四边形面片：四角沿边依次给出，绕序按给定法线定正（FrontSide：只有正面被画出来）。 */
  const quad = (points: Array<[number, number, number]>, normal: [number, number, number]): void => {
    const base = positions.length / 3;
    for (const point of points) {
      positions.push(point[0], point[1], point[2]);
      normals.push(normal[0], normal[1], normal[2]);
    }
    const [[ax, ay, az], [bx, by, bz], [cx, cy, cz]] = points;
    const crossX = (by - ay) * (cz - az) - (bz - az) * (cy - ay);
    const crossY = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
    const crossZ = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
    const facing = crossX * normal[0] + crossY * normal[1] + crossZ * normal[2] >= 0;
    if (facing) indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    else indices.push(base, base + 2, base + 1, base, base + 3, base + 2);
  };
  quad([
    [-halfWidth, floor, -halfDepth], [halfWidth, floor, -halfDepth],
    [halfWidth, floor, halfDepth], [-halfWidth, floor, halfDepth],
  ], [0, 1, 0]);
  for (let edge = 0; edge < 4; edge += 1) {
    const from = corners[edge]!;
    const to = corners[(edge + 1) % 4]!;
    quad([from, to, [to[0], floor, to[2]], [from[0], floor, from[2]]], inward[edge]!);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}

/** 地貌目标色换成「相对草坪平均色」的倍率（线性）：远处贴图被 mip 平均成平均色，乘上倍率恰得目标色。 */
const colorRatio = (target: string, mean: THREE.Color): THREE.Color => {
  const color = new THREE.Color(target);
  return color.setRGB(
    Math.min(color.r / Math.max(mean.r, 1e-4), COLOR_RATIO_MAX),
    Math.min(color.g / Math.max(mean.g, 1e-4), COLOR_RATIO_MAX),
    Math.min(color.b / Math.max(mean.b, 1e-4), COLOR_RATIO_MAX),
  );
};

const isSiteSize = (site: { width: number; depth: number }): boolean =>
  Number.isFinite(site.width) && site.width > 0 && Number.isFinite(site.depth) && site.depth > 0;

export function createProjectTerrain(options: ProjectTerrainOptions): ProjectTerrain {
  const group = new THREE.Group();
  group.name = 'project-terrain';

  // 环境噪声图：地貌布局的取样源，固定 seed、按引用计数共享（释放见 dispose）。
  const environment = acquireGroundNoiseTexture(ENVIRONMENT_NOISE_SEED);

  // 郊野配色（相对草坪平均色的倍率）与远林渐多的起止：换皮时前者换算，改场地尺寸时后者重算，
  // 都只更新 uniform。
  const palette = {
    uTerrainCountryPale: { value: new THREE.Color() },
    uTerrainCountryDeep: { value: new THREE.Color() },
  };
  const canopyUniform = { value: new THREE.Color() };
  const woodsUniform = { value: new THREE.Vector2() };
  const coverUniforms: Record<string, THREE.IUniform> = {
    ...palette,
    uTerrainCanopy: canopyUniform,
    uTerrainNoise: { value: environment.texture },
    uCityWoods: woodsUniform,
  };
  const applyPalette = (mean: THREE.Color): void => {
    palette.uTerrainCountryPale.value.copy(colorRatio(COUNTRY_PALE_COLOR, mean));
    palette.uTerrainCountryDeep.value.copy(colorRatio(COUNTRY_DEEP_COLOR, mean));
    canopyUniform.value.copy(colorRatio(CANOPY_COLOR, mean));
  };
  // 城市地面的格网与过渡：都随场地尺寸变，改场地尺寸时只更新 uniform。
  // uCityRing＝(环路内沿, 人行道外沿的圆角半径, 环路中心线, 街侧人行道带宽)：只有圆角半径随场地变
  // （布点表给的 curbRadius，不超过场地半短边的一半）。
  const latticeUniform = { value: new THREE.Vector4() };
  // uCityCentral＝(x 向子格数, z 向子格数, x 向节距, z 向节距)：中央带切开与否、切几格、子格多大。
  const centralUniform = { value: new THREE.Vector4(1, 1, 0, 0) };
  const ringUniform = { value: new THREE.Vector4(CITY_RING_INNER, CITY_CURB_RADIUS, CITY_RING_CENTER, CITY_STREET_SIDEWALK_WIDTH) };
  const fadeUniform = { value: new THREE.Vector2() };
  const siteUniform = { value: new THREE.Vector2() };
  // 街区类型表：32×32 的一张浮点纹理，随场地换一张新的（旧的释放）。树影与树冠朝阳的一侧跟着楼宇投影的
  // 太阳方向走——与 shade 的 uCityShadeSun 共用同一个 uniform；没有 shade 时方向为零（不画树影）。
  const blockMapUniform: THREE.IUniform = { value: null };
  const buildBlockMap = (next: { width: number; depth: number }): THREE.DataTexture => {
    const texture = new THREE.DataTexture(
      planCityBlockMap(next), CITY_BLOCK_MAP_SIZE, CITY_BLOCK_MAP_SIZE, THREE.RGBAFormat, THREE.FloatType,
    );
    texture.needsUpdate = true;
    return texture;
  };
  const plotSunUniform = options.shade?.uniforms.uCityShadeSun ?? { value: new THREE.Vector3() };
  const paveUniforms: Record<string, THREE.IUniform> = {
    uCityLattice: latticeUniform,
    uCityCentral: centralUniform,
    uCityRing: ringUniform,
    uCityFade: fadeUniform,
    uCitySite: siteUniform,
    uCityBlockMap: blockMapUniform,
    uCityPlotSun: plotSunUniform,
  };
  const applyCity = (city: CityMetrics): void => {
    woodsUniform.value.set(city.woodNear, city.woodFull);
    latticeUniform.value.set(city.latticeX, city.latticeZ, CITY_STREET_PITCH, CITY_STREET_WIDTH / 2);
    centralUniform.value.set(city.centralCellsX, city.centralCellsZ, city.centralPitchX, city.centralPitchZ);
    ringUniform.value.y = city.curbRadius;
    fadeUniform.value.set(city.cityRadius, city.fadeEnd);
    siteUniform.value.set(city.halfWidth, city.halfDepth);
  };

  // 与场地地面同一套观感（同贴图、同宏观色斑、同法线强度），另加逐片元的地貌与场地外的城市地面；楼宇投影
  // 经地面材质的 shade 钩子压直射阳光（索引与 uniform 借自 projectCity）。
  const skin = createGroundMaterial({
    textures: options.textures,
    noise: options.noise,
    normalScale: LAWN_NORMAL_SCALE,
    macroTint: true,
    cover: { glsl: TERRAIN_COVER_GLSL, uniforms: coverUniforms },
    pave: { glsl: CITY_PAVE_GLSL, uniforms: paveUniforms },
    shade: options.shade,
  });
  const terrainMaterial = skin.material;
  // 双面：相机绕到地面以下时看到的是地面的底面（背面法线由 three 翻转，背光而暗）——
  // 单面时地形被整个剔除。场地草坪本来就是单面的，洞里照旧透出天空。
  terrainMaterial.side = THREE.DoubleSide;
  const underlayMaterial = new THREE.MeshStandardMaterial({ color: UNDERLAY_COLOR, roughness: 1, metalness: 0 });

  // 尺寸非法时退回默认场地：零长 / NaN 会让整幅地形算成 NaN（破面），画面须始终有定义。
  let site = isSiteSize(options.site)
    ? { width: options.site.width, depth: options.site.depth }
    : { ...DEFAULT_SITE };
  applyPalette(options.textures.meanColor);
  const city = cityMetrics(site);
  applyCity(city);
  blockMapUniform.value = buildBlockMap(site);

  let mesh = buildTerrainMesh(site.width, site.depth, city);
  const terrain = new THREE.Mesh(mesh.geometry, terrainMaterial);
  terrain.name = 'project-terrain-surface';
  // 只接收阴影：地形不投影——缓坡之间不会出现自阴影条纹，阴影 pass 也不多这一份几何。
  terrain.receiveShadow = true;
  const underlay = new THREE.Mesh(buildUnderlayGeometry(site.width, site.depth), underlayMaterial);
  underlay.name = 'project-terrain-underlay';
  underlay.receiveShadow = true;
  // 地面可见时下垫面藏在草坪下面：保持隐藏——省一次绘制，也不与草坪抢深度。
  underlay.visible = false;
  group.add(terrain, underlay);

  return {
    group,
    setSite: (next) => {
      if (!isSiteSize(next) || (next.width === site.width && next.depth === site.depth)) return;
      site = { width: next.width, depth: next.depth };
      // 城市半径随场地尺寸变：平地带、缓坡、远山的几何与远林的起止都按新值重算，城市地面的格网原点、
      // 中央带的切格、场地半宽半深与铺装淡出的起止换成新 uniform，街区类型表换成新场地的。
      const nextCity = cityMetrics(site);
      applyCity(nextCity);
      (blockMapUniform.value as THREE.Texture).dispose();
      blockMapUniform.value = buildBlockMap(site);
      terrain.geometry.dispose();
      mesh = buildTerrainMesh(site.width, site.depth, nextCity);
      terrain.geometry = mesh.geometry;
      underlay.geometry.dispose();
      underlay.geometry = buildUnderlayGeometry(site.width, site.depth);
    },
    setTextures: (textures, noise) => {
      skin.setSkin(textures, noise);
      applyPalette(textures.meanColor);
    },
    setGroundVisible: (visible) => {
      underlay.visible = !visible;
    },
    dispose: () => {
      terrain.geometry.dispose();
      underlay.geometry.dispose();
      terrainMaterial.dispose();
      underlayMaterial.dispose();
      (blockMapUniform.value as THREE.Texture).dispose();
      environment.release();
      group.clear();
    },
  };
}
