import * as THREE from 'three';
import {
  CITY_AO_INNER,
  CITY_AO_OUTER,
  CITY_AO_WIDTH,
  CITY_BASE_DARK,
  CITY_BASE_DARK_HEIGHT,
  CITY_BUILDING_SHADE,
  CITY_COARSE_BAND_AMPLITUDE,
  CITY_COARSE_BAND_FLOORS,
  CITY_CURB_STONE_COLOR,
  CITY_CURB_STONE_TOP_COLOR,
  CITY_CURB_STONE_WIDTH,
  CITY_DEFAULT_SITE,
  CITY_GLASS_COLOR,
  CITY_GLASS_GRAZING,
  CITY_GLASS_REFLECT,
  CITY_GLASS_ROUGHNESS,
  CITY_GLASS_SKY_COLOR,
  CITY_KIND_MACHINE,
  CITY_LOW_FLOOR_HEIGHT,
  CITY_LOW_MULLION_PITCH,
  CITY_LOW_ROOF_COLOR,
  CITY_LOW_STRIP_WINDOW,
  CITY_LOW_WALL_COLORS,
  CITY_METALNESS,
  CITY_MID_BALCONY,
  CITY_MID_FLOOR_HEIGHT,
  CITY_MID_SILL,
  CITY_MID_WALL_COLORS,
  CITY_MID_WINDOW,
  CITY_MID_WINDOW_PITCH,
  CITY_PARAPET_HEIGHT,
  CITY_PARAPET_TINT,
  CITY_PAVING_ROUGHNESS,
  CITY_PLINTH_HEIGHT,
  CITY_PLINTH_TINT,
  CITY_PODIUM_COLOR,
  CITY_PODIUM_HEIGHT,
  CITY_ROOF_BAND_AMPLITUDE,
  CITY_ROOF_BAND_PITCH,
  CITY_ROOF_COLOR,
  CITY_SHADE_CELL,
  CITY_SHADE_GLSL,
  CITY_SHADE_SUN_MIN,
  CITY_SHADE_TEXTURE_WIDTH,
  CITY_SLAB_LINE_HEIGHT,
  CITY_SLAB_LINE_TINT,
  CITY_SIDEWALK_COLOR,
  CITY_SIDEWALK_INNER_COLOR,
  CITY_SIDEWALK_INNER_DROP,
  CITY_SIDEWALK_INNER_INSET,
  CITY_SIDEWALK_JOINT,
  CITY_SIDEWALK_JOINT_FADE,
  CITY_SIDEWALK_RISE,
  CITY_SIDEWALK_SLAB,
  CITY_SIDEWALK_WIDTH,
  CITY_TOWER_CURTAIN_CELL,
  CITY_TOWER_GLASS_COLOR,
  CITY_TOWER_GLASS_SKY_COLOR,
  CITY_TOWER_MULLION,
  CITY_TOWER_SPANDREL,
  CITY_TOWER_WALL_COLORS,
  CITY_TREE_COLORS,
  CITY_WALL_GRAIN,
  CITY_WALL_GRAIN_CELL,
  CITY_WALL_JOINT_TINT,
  CITY_WALL_JOINT_WIDTH,
  CITY_WALL_ROUGHNESS,
  CITY_WINDOW_FADE,
  applySunShade,
  buildCityShadeIndex,
  cityMetrics,
  planCityBuildings,
  planCityTrees,
  roundedRectPoint,
  type CityBox,
  type CityMetrics,
  type CityShadeIndex,
  type CitySite,
  type CitySun,
  type CityTree,
} from './projectCityLayout';

/**
 * 城市街区环境（项目底座）：场地草坪外一圈抬高的场地人行道板，再外是布点表里的楼宇与其楼脚的暗边环。
 *
 * 人行道板——顶面高出环路 0.15 m；外沿 0.3 m 是路缘石（立面对着环路，顶面外沿一道浅色倒角），内沿斜着
 * 垫进草坪下面；板 2×2 m、路缘石每 1 m 一道缝，缝按相机距离淡出。
 * - 几何：外沿是圆角矩形（场地半宽半深各加板宽，圆角半径不超过场地半短边的一半），直段每 3 m 一个点、
 *   圆弧每 15° 一个点；内沿取过这些点的射线与场地矩形的交点。顶面自外沿向内分三带（路缘石、两行板），
 *   带边落在路缘线的等距线上，着色器里按 aOuter 分的界正好压在顶点上；
 * - 属性：aPart（0 顶面 / 1 路缘石立面 / 2 内侧立面）、aOuter（到路缘线的距离）、aAlong（沿路缘线的
 *   米数，按周长配成整数块板，接缝两侧的板缝对得上）；
 * - 材质：MeshStandardMaterial 经 onBeforeCompile 按属性逐片元画反照率；既接收也投影。
 *
 * 楼宇——布点表的每个盒体写成 4 面墙＋1 面顶（无底），墙自 y＝0 起到盒顶；MeshStandardMaterial 经
 * onBeforeCompile 按属性逐片元画窗格、女儿墙、勒脚、层线与竖向拼缝、墙面细颗粒、玻璃的反光、逐楼明暗与屋面，
 * 窗格与反光在远处换成粗条带；不投影不接收。
 * 楼脚暗边环——除机房外每个盒体脚下一圈平环，顶点色乘在已画好的地面上（正片叠底）；不投影不接收。
 *
 * 行道树——布点表 planCityTrees 的每棵树是一个实例：离场地中心近的是全档（5 棱柱的树干＋80 面的树冠），远的是
 * 简档（20 面的树冠），各一张 InstancedMesh（几何不变，随场地变的是实例——setSite 时整张换）。颜色＝顶点色 ×
 * 实例色；不投影不接收，树影由外围地形画在地上，楼落在树上的影子经楼宇投影接进来。
 *
 * 楼宇投影——楼宇不进阴影 pass（阴影相机只盖场地周围），投影改在片元里解析求交：按太阳方向把每个楼盒登记
 * 进一张空间索引（布点表 buildCityShadeIndex），交成两张浮点纹理；CITY_SHADE_GLSL 的 sunShade(世界点) 逐片元
 * 求交，接在 <lights_fragment_begin> 里只压平行光的直射阳光（探针给的天空光不压）。楼宇、人行道板两处材质接它；
 * 索引、纹理与 uniform 归本模块（shade），借给外围地形与场地草坪的地面材质。太阳方向（setSun）或场地变了
 * 才重建索引，逐帧不再算。
 *
 * 两段着色器的文本都是常量；随场地变的只有几何与投影索引的两张纹理。group 里的各张网格随场地原位换
 * 几何；stats 按 group 当前的内容数。画面逐帧确定。
 *
 * 运行时只依赖 three 与城市布点表 projectCityLayout（布点、板宽、板缝、立面尺寸、淡出距离、各色的统一取值与
 * 楼宇投影的索引、GLSL）。
 */

export interface ProjectCityOptions {
  /** 场地尺寸（米）；非法时按城市布点表的默认场地算。 */
  site: CitySite;
}

/** group 里现有可见网格的绘制次数与三角形数（按内容数，Node 里也数得出）。 */
export interface ProjectCityStats {
  drawCalls: number;
  triangles: number;
}

/** 直射阳光遮挡（借给外围地形与场地草坪的地面材质）：一段定义 sunShade(世界点) 的 GLSL 与它的 uniform。 */
export interface CityShade {
  glsl: string;
  uniforms: Record<string, THREE.IUniform>;
}

export interface ProjectCity {
  /** 调用方加入场景。 */
  group: THREE.Group;
  /**
   * 场地尺寸变化：随场地变的网格原位换几何（人行道板贴着新的场地边界，楼宇按新场地重新布点），行道树换成新场地的
   * 实例；尺寸没变或非法时不换。
   */
  setSite(site: CitySite): void;
  /** 指向太阳的单位方向（世界坐标）：变了才重建投影索引；没调用过时索引为空（哪里都不被遮）。 */
  setSun(sun: CitySun): void;
  /** 只释放自有的几何与材质，并把 group 从父节点摘掉。 */
  dispose(): void;
  readonly stats: ProjectCityStats;
  /** 楼宇投影的 GLSL 与 uniform（纹理归本模块，随 setSun／setSite 换内容）。 */
  readonly shade: CityShade;
}

/** group 里的一张自有网格；带 rebuild 的随场地变，setSite 时原位换成它给的几何。 */
interface CityPart {
  mesh: THREE.Mesh;
  material: THREE.Material;
  rebuild?: (city: CityMetrics) => THREE.BufferGeometry;
  /** 实例网格（行道树）：几何不变，随场地变的是实例——setSite 时在 rebuild 之后调，把 mesh 换成新的实例网格。 */
  refill?: (site: CitySite) => void;
}

// ——— 人行道板 ———
/** aPart：顶面 / 路缘石立面 / 内侧立面。 */
const PART_TOP = 0;
const PART_CURB_FACE = 1;
const PART_INNER_FACE = 2;

/** 路缘线上直段每 3 m 一个点（等分，间距不超过 3 m）。 */
const SIDEWALK_STATION_SPACING = 3;
/** 路缘线四个角上的圆弧每 15° 一个点。 */
const SIDEWALK_ARC_STEPS = 6;
/** 路缘石顶面外沿一道倒角的宽（方案只给了色）：3 cm。 */
const CURB_BEVEL_WIDTH = 0.03;
/** 缝内压暗（线性）：板缝与路缘石缝同值。 */
const JOINT_TINT = 0.7;
/** 逐板明暗 ±4%、细颗粒 ±3%（格距 GRAIN_CELL）；两处各取一个整数格点哈希。 */
const SLAB_SHADE = 0.04;
const GRAIN_SHADE = 0.03;
const GRAIN_CELL = 0.05;
const SLAB_SEED = 0x2c1b3c6d;
const GRAIN_SEED = 0x9e3779b9;

/** sRGB 十六进制色 → GLSL 的 vec3 线性反照率（经 THREE.Color 转到线性工作色域）。 */
const glslColor = (hex: string): string => {
  const color = new THREE.Color(hex);
  return `vec3(${color.r.toFixed(6)}, ${color.g.toFixed(6)}, ${color.b.toFixed(6)})`;
};

/** 接在顶点着色器 <common> 之后：三个属性与交给片元的 varying。 */
const SIDEWALK_VERTEX_GLSL = /* glsl */ `
attribute float aPart;
attribute float aOuter;
attribute float aAlong;
varying float vSidewalkPart;
varying float vSidewalkOuter;
varying float vSidewalkAlong;
varying vec3 vSidewalkWorld;
`;

/** 接在顶点着色器 <begin_vertex> 之后：属性原样交给片元，另给片元世界坐标（量相机距离）。 */
const SIDEWALK_VERTEX_MAIN_GLSL = /* glsl */ `
vSidewalkPart = aPart;
vSidewalkOuter = aOuter;
vSidewalkAlong = aAlong;
vSidewalkWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
`;

/**
 * 人行道板的反照率，接在片元着色器 <common> 之后、在 <color_fragment> 之后写进 diffuseColor。依赖 three
 * 提供的 cameraPosition。三种面在同一三角形内恒等，所以不分支，也不在分支里取导数。
 */
const SIDEWALK_FRAGMENT_GLSL = /* glsl */ `
varying float vSidewalkPart;
varying float vSidewalkOuter;
varying float vSidewalkAlong;
varying vec3 vSidewalkWorld;

const vec3 CITY_SIDEWALK = ${glslColor(CITY_SIDEWALK_COLOR)};
const vec3 CITY_CURB_STONE = ${glslColor(CITY_CURB_STONE_COLOR)};
const vec3 CITY_CURB_STONE_TOP = ${glslColor(CITY_CURB_STONE_TOP_COLOR)};
const vec3 CITY_SIDEWALK_INNER = ${glslColor(CITY_SIDEWALK_INNER_COLOR)};

const float CITY_CURB_STONE_WIDTH = ${CITY_CURB_STONE_WIDTH.toFixed(2)};
const float CITY_SIDEWALK_SLAB = ${CITY_SIDEWALK_SLAB.toFixed(1)};
const float CITY_SIDEWALK_JOINT_HALF = ${(CITY_SIDEWALK_JOINT / 2).toFixed(4)};
const vec2 CITY_SIDEWALK_JOINT_FADE = vec2(${CITY_SIDEWALK_JOINT_FADE[0].toFixed(1)}, ${CITY_SIDEWALK_JOINT_FADE[1].toFixed(1)});
const float SIDEWALK_JOINT_TINT = ${JOINT_TINT.toFixed(2)};
const float SIDEWALK_CURB_BEVEL = ${CURB_BEVEL_WIDTH.toFixed(3)};
const float SIDEWALK_SLAB_SHADE = ${(2 * SLAB_SHADE).toFixed(2)};
const float SIDEWALK_GRAIN_SHADE = ${(2 * GRAIN_SHADE).toFixed(2)};
const float SIDEWALK_GRAIN_CELL = ${GRAIN_CELL.toFixed(2)};
const uint SIDEWALK_SLAB_SEED = 0x${SLAB_SEED.toString(16)}u;
const uint SIDEWALK_GRAIN_SEED = 0x${GRAIN_SEED.toString(16)}u;

// 整数格点 → [0, 1)：同 projectTerrain 的 cityHash（两次乘法散列＋三步移位混合），只取哈希的高 24 位当
// 浮点——这个整数与除以 2²⁴ 在浮点里都精确，结果不随显卡的舍入差末位。
float sidewalkHash(ivec2 cell, uint seed) {
  uint hash = uint(cell.x) * 0x27d4eb2du ^ uint(cell.y) * 0x165667b1u ^ seed;
  hash = (hash ^ (hash >> 15u)) * 0x85ebca6bu;
  hash = (hash ^ (hash >> 13u)) * 0xc2b2ae35u;
  return float((hash ^ (hash >> 16u)) >> 8) / 16777216.0;
}

// 细缝：coordinate 以 period 为周期，缝在周期的整数倍处、半宽 CITY_SIDEWALK_JOINT_HALF。offset 是离缝中心
// 带符号的距离，过缝连续；fw 取 coordinate 本身的像素足迹（不取 |offset| 的：它在缝中心折成 V 形，那里
// 足迹塌成 0）。足迹超过缝宽后缝随之变淡。
float sidewalkJoint(float coordinate, float period, float fw) {
  float offset = (fract(coordinate / period + 0.5) - 0.5) * period;
  return 1.0 - smoothstep(CITY_SIDEWALK_JOINT_HALF - fw, CITY_SIDEWALK_JOINT_HALF + fw, abs(offset));
}

// 反照率：顶面是路缘石带（aOuter < 路缘石宽，每 1 m 一道缝）加外沿一道倒角，其余是 2×2 m 的板（缝 0.03、
// 色乘 0.70、逐板 ±4%、细颗粒 ±3%）；路缘石立面同石色与石缝；内侧立面纯色。缝在相机 60–200 m 间淡出。
vec3 sidewalkAlbedo() {
  float part = vSidewalkPart;
  float outer = vSidewalkOuter;
  float along = vSidewalkAlong;
  float outerFw = fwidth(outer);
  float alongFw = fwidth(along);
  float fade = 1.0 - smoothstep(CITY_SIDEWALK_JOINT_FADE.x, CITY_SIDEWALK_JOINT_FADE.y, distance(cameraPosition, vSidewalkWorld));

  float slabJoint = max(sidewalkJoint(along, CITY_SIDEWALK_SLAB, alongFw),
    sidewalkJoint(outer - CITY_CURB_STONE_WIDTH, CITY_SIDEWALK_SLAB, outerFw)) * fade;
  float slabShade = 1.0 + SIDEWALK_SLAB_SHADE * (sidewalkHash(
    ivec2(floor(along / CITY_SIDEWALK_SLAB), floor((outer - CITY_CURB_STONE_WIDTH) / CITY_SIDEWALK_SLAB)), SIDEWALK_SLAB_SEED) - 0.5);
  // 细颗粒一格不足一两个像素时淡出：不淡会在远处闪成噪点（逐格的哈希没有 mip）。
  float grainKeep = 1.0 - smoothstep(0.5 * SIDEWALK_GRAIN_CELL, SIDEWALK_GRAIN_CELL, max(alongFw, outerFw));
  float grainShade = 1.0 + SIDEWALK_GRAIN_SHADE * grainKeep * (sidewalkHash(
    ivec2(floor(along / SIDEWALK_GRAIN_CELL), floor(outer / SIDEWALK_GRAIN_CELL)), SIDEWALK_GRAIN_SEED) - 0.5);
  vec3 slab = CITY_SIDEWALK * (slabShade * grainShade);
  slab = mix(slab, slab * SIDEWALK_JOINT_TINT, slabJoint);

  vec3 stone = mix(CITY_CURB_STONE, CITY_CURB_STONE * SIDEWALK_JOINT_TINT,
    sidewalkJoint(along, 1.0, alongFw) * fade);
  vec3 top = mix(slab, stone, 1.0 - smoothstep(CITY_CURB_STONE_WIDTH - outerFw, CITY_CURB_STONE_WIDTH + outerFw, outer));
  top = mix(top, CITY_CURB_STONE_TOP, 1.0 - smoothstep(SIDEWALK_CURB_BEVEL - outerFw, SIDEWALK_CURB_BEVEL + outerFw, outer));

  float topFace = 1.0 - step(0.5, part);
  float curbFace = step(0.5, part) * (1.0 - step(1.5, part));
  float innerFace = step(1.5, part);
  return top * topFace + stone * curbFace + CITY_SIDEWALK_INNER * innerFace;
}
`;

/**
 * 把楼宇投影接进一张材质的片元着色器：CITY_SHADE_GLSL 接在 <common> 之后（uniform 并入 shader），再把
 * <lights_fragment_begin> 换成「平行光的光色乘 (1 − 份额)」的那一段。positionExpression 是交给 sunShade 的
 * 世界坐标表达式——墙与屋面沿法线抬 5 cm，射线不从自己的盒体里出发（否则整面受光墙都会被判成自遮）。
 */
const injectSunShade = (
  shader: { fragmentShader: string; uniforms: Record<string, THREE.IUniform> },
  shadeUniforms: Record<string, THREE.IUniform>,
  positionExpression: string,
): void => {
  Object.assign(shader.uniforms, shadeUniforms);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${CITY_SHADE_GLSL}`)
    .replace('#include <lights_fragment_begin>', applySunShade(
      '#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin, positionExpression,
    ));
};

/** 人行道板材质：白色标准材质，反照率全部来自上面那段（粗糙度取统一取值里人行道的 0.88）；另接楼宇投影。 */
function createSidewalkMaterial(shadeUniforms: Record<string, THREE.IUniform>): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: CITY_PAVING_ROUGHNESS, metalness: 0,
  });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${SIDEWALK_VERTEX_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${SIDEWALK_VERTEX_MAIN_GLSL}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${SIDEWALK_FRAGMENT_GLSL}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb = sidewalkAlbedo();');
    injectSunShade(shader, shadeUniforms, 'vSidewalkWorld');
  };
  // 注入使程序不同：着色器文本是常量，缓存键也写成常量（不拿函数源码当键）。
  material.customProgramCacheKey = () => 'park-city-sidewalk:2';
  return material;
}

// ——— 几何 ———
/** 路缘线：人行道板外沿的圆角矩形（米）。 */
interface CurbLine {
  halfWidth: number;
  halfDepth: number;
  radius: number;
}

/** 路缘线的一段：直边（起点与朝向）或圆弧（圆心与起始方向角，逆时针转过一个象限）。 */
type CurbPiece =
  | { arc: false; x: number; z: number; dx: number; dz: number; length: number }
  | { arc: true; x: number; z: number; angle: number };

/** 绕行表：九段与各自的起点弧长（第 9 项是周长）。 */
interface CurbFrame {
  pieces: CurbPiece[];
  starts: number[];
}

/**
 * 路缘线绕行一周的九段，自 (半宽, 0) 朝 +z 起、逆时针（俯视时 x 朝右、z 朝上）：直边与圆弧相间。圆角
 * 矩形＝「内缩 radius 的矩形」向外等距 radius 的轮廓，直边只到内缩矩形的角，其余是圆弧。
 */
function curbFrame(curb: CurbLine): CurbFrame {
  const innerX = curb.halfWidth - curb.radius;
  const innerZ = curb.halfDepth - curb.radius;
  const pieces: CurbPiece[] = [
    { arc: false, x: curb.halfWidth, z: 0, dx: 0, dz: 1, length: innerZ },
    { arc: true, x: innerX, z: innerZ, angle: 0 },
    { arc: false, x: innerX, z: curb.halfDepth, dx: -1, dz: 0, length: 2 * innerX },
    { arc: true, x: -innerX, z: innerZ, angle: Math.PI / 2 },
    { arc: false, x: -curb.halfWidth, z: innerZ, dx: 0, dz: -1, length: 2 * innerZ },
    { arc: true, x: -innerX, z: -innerZ, angle: Math.PI },
    { arc: false, x: -innerX, z: -curb.halfDepth, dx: 1, dz: 0, length: 2 * innerX },
    { arc: true, x: innerX, z: -innerZ, angle: Math.PI * 1.5 },
    { arc: false, x: curb.halfWidth, z: -innerZ, dx: 0, dz: 1, length: innerZ },
  ];
  const starts: number[] = [];
  let along = 0;
  for (const piece of pieces) {
    starts.push(along);
    along += piece.arc ? (Math.PI * curb.radius) / 2 : piece.length;
  }
  starts.push(along);
  return { pieces, starts };
}

/**
 * 路缘线上离 (x, z) 最近的一点：它到这点的距离（aOuter）、它的弧长（aAlong，按绕行顺序自 (半宽, 0) 量起）
 * 与线在它那里的外法线。最近点自内缩矩形的最近点沿法向量出去就是：量自直边落在直边上，量自矩形的角
 * 落在圆弧上。
 */
function curbNearest(x: number, z: number, curb: CurbLine, frame: CurbFrame) {
  const innerX = curb.halfWidth - curb.radius;
  const innerZ = curb.halfDepth - curb.radius;
  const alongX = Math.abs(x);
  const alongZ = Math.abs(z);
  // 角部：两个方向都到了内缩矩形的边。恰在矩形的角上时没有方向可量，落到下面按直边算。
  if (alongX >= innerX && alongZ >= innerZ && (alongX > innerX || alongZ > innerZ)) {
    const beyondX = alongX - innerX;
    const beyondZ = alongZ - innerZ;
    const reach = Math.hypot(beyondX, beyondZ);
    // 四个角按绕行顺序 (+,+) / (−,+) / (−,−) / (+,−)，依次是第 1 / 3 / 5 / 7 段。
    const corner = x >= 0 ? (z >= 0 ? 0 : 3) : (z >= 0 ? 1 : 2);
    // 自竖直边进弧的两个角 (+,+) / (−,−)，自进弧处量角 atan2(oz, ox)；另两个角自水平边进弧，量 atan2(ox, oz)。
    const turn = corner % 2 === 0 ? Math.atan2(beyondZ, beyondX) : Math.atan2(beyondX, beyondZ);
    return {
      distance: curb.radius - reach,
      along: frame.starts[1 + 2 * corner] + curb.radius * turn,
      normalX: (Math.sign(x) * beyondX) / reach,
      normalZ: (Math.sign(z) * beyondZ) / reach,
    };
  }
  // 竖直直边：±x 两条。落在内缩矩形里面时（小场地的角），离哪条边近算哪条。
  if (alongX >= innerX || (alongZ < innerZ && innerX - alongX <= innerZ - alongZ)) {
    return {
      distance: curb.halfWidth - alongX,
      along: frame.starts[x >= 0 ? (z >= 0 ? 0 : 8) : 4] + (x >= 0 ? (z >= 0 ? z : z + innerZ) : innerZ - z),
      normalX: Math.sign(x),
      normalZ: 0,
    };
  }
  // 水平直边：±z 两条。
  return {
    distance: curb.halfDepth - alongZ,
    along: frame.starts[z >= 0 ? 2 : 6] + (z >= 0 ? innerX - x : x + innerX),
    normalX: 0,
    normalZ: Math.sign(z),
  };
}

/** 路缘线上的一个取样点：位置、那里的外法线，与自场地中心过它的射线方向。 */
interface SidewalkStation {
  x: number;
  z: number;
  normalX: number;
  normalZ: number;
  rayX: number;
  rayZ: number;
}

/** 板上的一个顶点：位置与属性 aOuter / aAlong。 */
interface SidewalkPoint {
  x: number;
  y: number;
  z: number;
  outer: number;
  along: number;
}

type Normal = readonly [number, number, number];

/** 沿路缘线绕行取样：直段等分成不超过 3 m 的小段、每段起点一个；圆弧每 15° 一个。各段的终点是下一段的起点，不重复取。 */
function buildStations(curb: CurbLine, frame: CurbFrame): SidewalkStation[] {
  const stations: SidewalkStation[] = [];
  for (const piece of frame.pieces) {
    if (piece.arc) {
      for (let step = 0; step < SIDEWALK_ARC_STEPS; step++) {
        const angle = piece.angle + (step * Math.PI) / (2 * SIDEWALK_ARC_STEPS);
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        stations.push({
          x: piece.x + curb.radius * cosine, z: piece.z + curb.radius * sine,
          normalX: cosine, normalZ: sine, rayX: 0, rayZ: 0,
        });
      }
      continue;
    }
    const steps = Math.max(1, Math.ceil(piece.length / SIDEWALK_STATION_SPACING));
    for (let step = 0; step < steps; step++) {
      const reach = (piece.length * step) / steps;
      stations.push({
        x: piece.x + piece.dx * reach, z: piece.z + piece.dz * reach,
        // 逆时针绕行时外法线在朝向的右手侧。
        normalX: piece.dz, normalZ: -piece.dx, rayX: 0, rayZ: 0,
      });
    }
  }
  for (const station of stations) {
    const reach = Math.hypot(station.x, station.z);
    station.rayX = station.x / reach;
    station.rayZ = station.z / reach;
  }
  return stations;
}

/**
 * 场地人行道板：非索引、平直法线。外沿是路缘线（场地半宽半深各加板宽的圆角矩形），内沿取过外沿各点的
 * 射线与场地矩形的交点。顶面 y＝0.15，自外沿向内三带（路缘石 0.3、两行 2 m 的板），带边都在路缘线的
 * 等距线上；外侧路缘石立面自 y＝0.15 落到路面的 0；内侧立面自场地边界 y＝0.15 斜着落到内缩 0.1 m、
 * y＝−0.03，垫进草坪下面。
 */
function buildSidewalkGeometry(city: CityMetrics): THREE.BufferGeometry {
  const curb: CurbLine = {
    halfWidth: city.halfWidth + CITY_SIDEWALK_WIDTH,
    halfDepth: city.halfDepth + CITY_SIDEWALK_WIDTH,
    radius: city.curbRadius,
  };
  const frame = curbFrame(curb);
  const stations = buildStations(curb, frame);
  const count = stations.length;
  const perimeter = frame.starts[9];
  // 沿路缘线的米数按周长配成整数块板（伸缩不到 1%）：一周接缝两侧的板缝、路缘石缝与颗粒才对得上。
  const slabFit = (CITY_SIDEWALK_SLAB * Math.round(perimeter / CITY_SIDEWALK_SLAB)) / perimeter;
  const point = (x: number, y: number, z: number): SidewalkPoint => {
    const nearest = curbNearest(x, z, curb, frame);
    return { x, y, z, outer: nearest.distance, along: nearest.along * slabFit };
  };

  // 每个取样点六个点：外沿顶面、路缘石内沿、第一道横缝、场地边界（顶面内沿）、外沿底、边界底。
  const rings: SidewalkPoint[][] = [[], [], [], [], [], []];
  const curbNormals: Normal[] = [];
  const innerNormals: Normal[] = [];
  const scratch = new Float64Array(2);
  const rise = CITY_SIDEWALK_RISE + CITY_SIDEWALK_INNER_DROP;
  for (const station of stations) {
    const angle = Math.atan2(station.z, station.x);
    rings[0].push(point(station.x, CITY_SIDEWALK_RISE, station.z));
    rings[4].push(point(station.x, 0, station.z));
    for (const [index, inset] of [[1, CITY_CURB_STONE_WIDTH], [2, CITY_CURB_STONE_WIDTH + CITY_SIDEWALK_SLAB]] as const) {
      // 路缘线内缩 inset 的等距线还是圆角矩形（半径随之减，减到 0 就是直角）。
      roundedRectPoint(angle, curb.halfWidth - inset, curb.halfDepth - inset, curb.radius - inset, scratch, 0);
      rings[index].push(point(scratch[0], CITY_SIDEWALK_RISE, scratch[1]));
    }
    roundedRectPoint(angle, city.halfWidth, city.halfDepth, 0, scratch, 0);
    rings[3].push(point(scratch[0], CITY_SIDEWALK_RISE, scratch[1]));
    const reach = Math.hypot(scratch[0], scratch[1]);
    // 边界底点沿射线向场地内退 CITY_SIDEWALK_INNER_INSET。
    const tuck = 1 - CITY_SIDEWALK_INNER_INSET / reach;
    rings[5].push(point(scratch[0] * tuck, -CITY_SIDEWALK_INNER_DROP, scratch[1] * tuck));
    curbNormals.push([station.normalX, 0, station.normalZ]);
    // 内侧立面的法线朝场地内并朝上：与面内「沿射线向外退 0.1、向上升 rise」的方向垂直。
    const slope = Math.hypot(rise, CITY_SIDEWALK_INNER_INSET);
    innerNormals.push([
      (-rise * station.rayX) / slope, CITY_SIDEWALK_INNER_INSET / slope, (-rise * station.rayZ) / slope,
    ]);
  }

  // 每个取样点：顶面三带、路缘石立面、内侧立面各两个三角形，共 10 个、30 个顶点。
  const positions = new Float32Array(count * 30 * 3);
  const normals = new Float32Array(count * 30 * 3);
  const parts = new Float32Array(count * 30);
  const outers = new Float32Array(count * 30);
  const alongs = new Float32Array(count * 30);
  let cursor = 0;
  const vertex = (p: SidewalkPoint, normal: Normal, part: number): void => {
    positions[cursor * 3] = p.x;
    positions[cursor * 3 + 1] = p.y;
    positions[cursor * 3 + 2] = p.z;
    normals[cursor * 3] = normal[0];
    normals[cursor * 3 + 1] = normal[1];
    normals[cursor * 3 + 2] = normal[2];
    parts[cursor] = part;
    outers[cursor] = p.outer;
    alongs[cursor] = p.along;
    cursor += 1;
  };
  /** 四边形的四个角 a b c d 按逆时针（从法线那一侧看）给，切成 (a, b, c) 与 (a, c, d)。 */
  const quad = (
    a: SidewalkPoint, b: SidewalkPoint, c: SidewalkPoint, d: SidewalkPoint,
    na: Normal, nb: Normal, nc: Normal, nd: Normal, part: number,
  ): void => {
    vertex(a, na, part);
    vertex(b, nb, part);
    vertex(c, nc, part);
    vertex(a, na, part);
    vertex(c, nc, part);
    vertex(d, nd, part);
  };
  const UP: Normal = [0, 1, 0];
  for (let index = 0; index < count; index++) {
    const next = (index + 1) % count;
    // 收口的那一块跨过接缝：下一取样点是起点，它沿线的米数要加上整周（配板后的）。
    const wrap = next === 0 ? perimeter * slabFit : 0;
    const shifted = (p: SidewalkPoint): SidewalkPoint => (wrap ? { ...p, along: p.along + wrap } : p);
    // 顶面三带。绕行是逆时针，朝上的面要反着绕行的次序写角。
    for (let band = 0; band < 3; band++) {
      quad(rings[band][index], rings[band + 1][index], shifted(rings[band + 1][next]), shifted(rings[band][next]),
        UP, UP, UP, UP, PART_TOP);
    }
    // 路缘石立面：外法线取路缘线在该点的；内侧立面：朝场地内并朝上。
    quad(rings[0][index], shifted(rings[0][next]), shifted(rings[4][next]), rings[4][index],
      curbNormals[index], curbNormals[next], curbNormals[next], curbNormals[index], PART_CURB_FACE);
    quad(rings[3][index], rings[5][index], shifted(rings[5][next]), shifted(rings[3][next]),
      innerNormals[index], innerNormals[index], innerNormals[next], innerNormals[next], PART_INNER_FACE);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('aPart', new THREE.BufferAttribute(parts, 1));
  geometry.setAttribute('aOuter', new THREE.BufferAttribute(outers, 1));
  geometry.setAttribute('aAlong', new THREE.BufferAttribute(alongs, 1));
  return geometry;
}

// ——— 楼宇 ———
/** 暗边环画在盒底之上这一点点（米）：不与地面／裙房屋面同深度（另配 polygonOffset）。 */
const BUILDING_AO_LIFT = 0.03;
/** 种子量化到的格（1/4096）：量化后的数在浮点里精确，片元里插值不差末位，取整是稳的。 */
const BUILDING_SEED_STEPS = 4096;
/** 阳台带的压暗（方案只给了高）：比墙略暗，读作凹进的阳台。 */
const BUILDING_BALCONY_TINT = 0.9;
/** 取色与逐楼明暗、粗条带与屋面条带各取一个整数格点哈希。 */
const BUILDING_PICK_SEED = 0x85ebca6b;
const BUILDING_BAND_SEED = 0xc2b2ae35;
/** 玻璃逐格的反光份额、墙面细颗粒两个格点哈希 seed。 */
const BUILDING_PANE_SEED = 0x27d4eb2f;
const BUILDING_GRAIN_SEED = 0x165667b3;

/** 布点表按场地尺寸取：半宽半深乘回全宽全深（除 2 再乘 2 在浮点里精确）。 */
const planBuildings = (city: CityMetrics): CityBox[] =>
  planCityBuildings({ width: city.halfWidth * 2, depth: city.halfDepth * 2 });

/** 一组墙色逐个写成 GLSL 常量：NAME_0、NAME_1…… */
const glslColors = (name: string, colors: ReadonlyArray<string>): string =>
  colors.map((hex, index) => `const vec3 ${name}_${index} = ${glslColor(hex)};`).join('\n');

/** 接在顶点着色器 <common> 之后：两个属性与交给片元的 varying。 */
const BUILDINGS_VERTEX_GLSL = /* glsl */ `
attribute vec4 aFacade;
attribute vec4 aInfo;
varying vec4 vFacade;
varying vec4 vInfo;
varying vec3 vBuildingWorld;
varying vec3 vBuildingNormal;
varying float vFacadeUp;
`;

/** 接在顶点着色器 <begin_vertex> 之后：属性原样交给片元，另给世界坐标（量相机距离）、对象空间法线（投影求交的起点沿它抬高）与法线的竖直分量（认顶面）。 */
const BUILDINGS_VERTEX_MAIN_GLSL = /* glsl */ `
vFacade = aFacade;
vInfo = aInfo;
vBuildingWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
vBuildingNormal = objectNormal;
vFacadeUp = normal.y;
`;

/**
 * 楼宇的反照率，接在片元着色器 <common> 之后、在 <color_fragment> 之后写进 diffuseColor；玻璃占比
 * （buildingGlass）在 <roughnessmap_fragment> 之后把粗糙度换成玻璃的。依赖 three 提供的 cameraPosition。
 * 导数都在 buildingFacade 开头取完再进分支——同一条三角带内种类恒等，分支不发散。
 */
const BUILDINGS_FRAGMENT_GLSL = /* glsl */ `
varying vec4 vFacade;
varying vec4 vInfo;
varying vec3 vBuildingWorld;
varying vec3 vBuildingNormal;
varying float vFacadeUp;

${glslColors('CITY_LOW_WALL', CITY_LOW_WALL_COLORS)}
${glslColors('CITY_MID_WALL', CITY_MID_WALL_COLORS)}
${glslColors('CITY_TOWER_WALL', CITY_TOWER_WALL_COLORS)}
const vec3 CITY_PODIUM = ${glslColor(CITY_PODIUM_COLOR)};
const vec3 CITY_ROOF = ${glslColor(CITY_ROOF_COLOR)};
const vec3 CITY_LOW_ROOF = ${glslColor(CITY_LOW_ROOF_COLOR)};
const vec3 CITY_GLASS = ${glslColor(CITY_GLASS_COLOR)};
const vec3 CITY_TOWER_GLASS = ${glslColor(CITY_TOWER_GLASS_COLOR)};
const vec3 CITY_GLASS_SKY = ${glslColor(CITY_GLASS_SKY_COLOR)};
const vec3 CITY_TOWER_GLASS_SKY = ${glslColor(CITY_TOWER_GLASS_SKY_COLOR)};

const float CITY_MID_FLOOR = ${CITY_MID_FLOOR_HEIGHT.toFixed(2)};
const float CITY_MID_PITCH = ${CITY_MID_WINDOW_PITCH.toFixed(2)};
const float CITY_MID_WINDOW_WIDTH = ${CITY_MID_WINDOW[0].toFixed(2)};
const float CITY_MID_WINDOW_HEIGHT = ${CITY_MID_WINDOW[1].toFixed(2)};
const float CITY_MID_SILL = ${CITY_MID_SILL.toFixed(2)};
const float CITY_MID_BALCONY = ${CITY_MID_BALCONY.toFixed(2)};
const float CITY_TOWER_CELL = ${CITY_TOWER_CURTAIN_CELL[0].toFixed(2)};
const float CITY_TOWER_FLOOR = ${CITY_TOWER_CURTAIN_CELL[1].toFixed(2)};
const float CITY_MULLION = ${CITY_TOWER_MULLION.toFixed(2)};
const float CITY_TOWER_SPANDREL = ${CITY_TOWER_SPANDREL.toFixed(2)};
const float CITY_PODIUM_HEIGHT = ${CITY_PODIUM_HEIGHT.toFixed(1)};
const float CITY_LOW_FLOOR = ${CITY_LOW_FLOOR_HEIGHT.toFixed(2)};
const float CITY_LOW_WINDOW_LOW = ${CITY_LOW_STRIP_WINDOW[0].toFixed(2)};
const float CITY_LOW_WINDOW_HIGH = ${CITY_LOW_STRIP_WINDOW[1].toFixed(2)};
const float CITY_LOW_MULLION_PITCH = ${CITY_LOW_MULLION_PITCH.toFixed(2)};
const float CITY_PARAPET_HEIGHT = ${CITY_PARAPET_HEIGHT.toFixed(2)};
const float CITY_PARAPET_TINT = ${CITY_PARAPET_TINT.toFixed(2)};
const float CITY_PLINTH_HEIGHT = ${CITY_PLINTH_HEIGHT.toFixed(2)};
const float CITY_PLINTH_TINT = ${CITY_PLINTH_TINT.toFixed(2)};
const float CITY_BASE_DARK = ${CITY_BASE_DARK.toFixed(2)};
const float CITY_BASE_DARK_HEIGHT = ${CITY_BASE_DARK_HEIGHT.toFixed(2)};
const vec2 CITY_BUILDING_SHADE = vec2(${CITY_BUILDING_SHADE[0].toFixed(2)}, ${CITY_BUILDING_SHADE[1].toFixed(2)});
const vec2 CITY_WINDOW_FADE = vec2(${CITY_WINDOW_FADE[0].toFixed(1)}, ${CITY_WINDOW_FADE[1].toFixed(1)});
const float CITY_COARSE_BAND_FLOORS = ${CITY_COARSE_BAND_FLOORS.toFixed(1)};
const float CITY_COARSE_BAND_AMPLITUDE = ${CITY_COARSE_BAND_AMPLITUDE.toFixed(2)};
const float CITY_ROOF_BAND_PITCH = ${CITY_ROOF_BAND_PITCH.toFixed(1)};
const float CITY_ROOF_BAND_AMPLITUDE = ${CITY_ROOF_BAND_AMPLITUDE.toFixed(2)};
const float CITY_GLASS_ROUGHNESS = ${CITY_GLASS_ROUGHNESS.toFixed(2)};
const vec2 CITY_GLASS_REFLECT = vec2(${CITY_GLASS_REFLECT[0].toFixed(2)}, ${CITY_GLASS_REFLECT[1].toFixed(2)});
const float CITY_GLASS_GRAZING = ${CITY_GLASS_GRAZING.toFixed(2)};
const float CITY_SLAB_LINE_HEIGHT = ${CITY_SLAB_LINE_HEIGHT.toFixed(2)};
const float CITY_SLAB_LINE_TINT = ${CITY_SLAB_LINE_TINT.toFixed(2)};
const float CITY_WALL_JOINT_WIDTH = ${CITY_WALL_JOINT_WIDTH.toFixed(2)};
const float CITY_WALL_JOINT_TINT = ${CITY_WALL_JOINT_TINT.toFixed(2)};
const float CITY_WALL_GRAIN = ${CITY_WALL_GRAIN.toFixed(2)};
const float CITY_WALL_GRAIN_CELL = ${CITY_WALL_GRAIN_CELL.toFixed(2)};
const float BUILDING_BALCONY_TINT = ${BUILDING_BALCONY_TINT.toFixed(2)};
const float BUILDING_SEED_STEPS = ${BUILDING_SEED_STEPS.toFixed(1)};
const uint BUILDING_PICK_SEED = 0x${BUILDING_PICK_SEED.toString(16)}u;
const uint BUILDING_BAND_SEED = 0x${BUILDING_BAND_SEED.toString(16)}u;
const uint BUILDING_PANE_SEED = 0x${BUILDING_PANE_SEED.toString(16)}u;
const uint BUILDING_GRAIN_SEED = 0x${BUILDING_GRAIN_SEED.toString(16)}u;

// 整数格点 → [0, 1)：同 sidewalkHash，只取哈希的高 24 位当浮点（整数与除以 2²⁴ 在浮点里都精确）。
float buildingHash(ivec2 cell, uint seed) {
  uint hash = uint(cell.x) * 0x27d4eb2du ^ uint(cell.y) * 0x165667b1u ^ seed;
  hash = (hash ^ (hash >> 15u)) * 0x85ebca6bu;
  hash = (hash ^ (hash >> 13u)) * 0xc2b2ae35u;
  return float((hash ^ (hash >> 16u)) >> 8) / 16777216.0;
}

// 四选一：t 落在 [0, 1) / [1, 2) / [2, 3) / [3, 4) 里依次取 a / b / c / d。
vec3 buildingPick(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
  return t < 1.0 ? a : t < 2.0 ? b : t < 3.0 ? c : d;
}

// 周期带上的一段 [lo, hi]（周期 period）在像素里的覆盖率，按方框滤波：cell 是到所在那格起点的距离，
// fw 是 cell 的像素足迹。足迹比那一段宽时给的是准确的面积比（smoothstep 那种写法到远处会糊成半透明的
// 一片）；足迹超过一个周期时细带早已看不清，直接给面积比。
float citySpan(float cell, float lo, float hi, float period, float fw) {
  float reach = max(0.5 * fw, 1e-4);
  float cover = clamp(cell + reach, lo, hi) - clamp(cell - reach, lo, hi)
    + clamp(cell + reach, lo - period, hi - period) - clamp(cell - reach, lo - period, hi - period)
    + clamp(cell + reach, lo + period, hi + period) - clamp(cell - reach, lo + period, hi + period);
  return mix(min(cover / (2.0 * reach), 1.0), (hi - lo) / period, smoothstep(period, 2.0 * period, 2.0 * reach));
}

// 所在那一格里自格起点 / 自格中心的距离。
float cityCell(float coordinate, float period) {
  return coordinate - period * floor(coordinate / period);
}

float cityCentered(float coordinate, float period) {
  return (fract(coordinate / period + 0.5) - 0.5) * period;
}

// 带形窗的竖梃：每 CITY_LOW_MULLION_PITCH 一道、宽 CITY_MULLION，自墙中心排起。
float cityStripMullion(float center, float uFootprint) {
  return citySpan(cityCentered(center, CITY_LOW_MULLION_PITCH),
    -0.5 * CITY_MULLION, 0.5 * CITY_MULLION, CITY_LOW_MULLION_PITCH, uFootprint);
}

// 立面的窗格，按种类返回 (细格里玻璃的占比, 它的平均值, 层高, 阳台带的压暗)。center 是沿墙离墙中心的
// 距离，v 是离地高，两个足迹是它们各自的像素宽。格都从墙中心排起，两头对称。
// 写成「初值＋if / else if 链里赋值＋末尾一次 return」，不在分支里提前 return：几个提前 return 的形状
// 会让 D3D11 的 FXC 误报 X4000（cityWindows 可能未初始化），编辑器控制台每编一次出一条警告。
vec4 cityWindows(float kind, float center, float v, float uFootprint, float vFootprint) {
  // 机房：纯墙（也是初值——末尾那个分支不必再写）。
  vec4 windows = vec4(0.0, 0.0, CITY_LOW_FLOOR, 1.0);
  if (kind < 0.5) {
    // 低层：每层 4.5 高，带形窗离地 1.2–3.2，竖梃每 6 m。
    float strip = citySpan(cityCell(v, CITY_LOW_FLOOR), CITY_LOW_WINDOW_LOW, CITY_LOW_WINDOW_HIGH, CITY_LOW_FLOOR, vFootprint);
    float average = (CITY_LOW_WINDOW_HIGH - CITY_LOW_WINDOW_LOW) / CITY_LOW_FLOOR * (1.0 - CITY_MULLION / CITY_LOW_MULLION_PITCH);
    windows = vec4(strip * (1.0 - cityStripMullion(center, uFootprint)), average, CITY_LOW_FLOOR, 1.0);
  } else if (kind < 1.5) {
    // 多层：层高 3.0，窗距 3.6、窗 2.1×1.5、窗台 0.9（窗在格子里居中），每层底上 0.6 是阳台带。
    float cell = cityCell(v, CITY_MID_FLOOR);
    float along = citySpan(cityCell(center, CITY_MID_PITCH),
      0.5 * (CITY_MID_PITCH - CITY_MID_WINDOW_WIDTH), 0.5 * (CITY_MID_PITCH + CITY_MID_WINDOW_WIDTH), CITY_MID_PITCH, uFootprint);
    float up = citySpan(cell, CITY_MID_SILL, CITY_MID_SILL + CITY_MID_WINDOW_HEIGHT, CITY_MID_FLOOR, vFootprint);
    float balcony = citySpan(cell, 0.0, CITY_MID_BALCONY, CITY_MID_FLOOR, vFootprint);
    windows = vec4(along * up, CITY_MID_WINDOW_WIDTH / CITY_MID_PITCH * CITY_MID_WINDOW_HEIGHT / CITY_MID_FLOOR,
      CITY_MID_FLOOR, mix(1.0, BUILDING_BALCONY_TINT, balcony));
  } else if (kind < 2.5) {
    // 塔楼幕墙：格 1.5×3.3、竖梃 0.12，每层底上 0.9 是实体带。
    float mullion = citySpan(cityCentered(center, CITY_TOWER_CELL), -0.5 * CITY_MULLION, 0.5 * CITY_MULLION, CITY_TOWER_CELL, uFootprint);
    float spandrel = citySpan(cityCell(v, CITY_TOWER_FLOOR), 0.0, CITY_TOWER_SPANDREL, CITY_TOWER_FLOOR, vFootprint);
    windows = vec4((1.0 - mullion) * (1.0 - spandrel),
      (1.0 - CITY_MULLION / CITY_TOWER_CELL) * (1.0 - CITY_TOWER_SPANDREL / CITY_TOWER_FLOOR), CITY_TOWER_FLOOR, 1.0);
  } else if (kind < 3.5) {
    // 裙房：只有低层首层那一道带形窗（9 m 高里就这一道）。
    float strip = citySpan(v, CITY_LOW_WINDOW_LOW, CITY_LOW_WINDOW_HIGH, CITY_PODIUM_HEIGHT, vFootprint);
    float average = (CITY_LOW_WINDOW_HIGH - CITY_LOW_WINDOW_LOW) / CITY_PODIUM_HEIGHT * (1.0 - CITY_MULLION / CITY_LOW_MULLION_PITCH);
    windows = vec4(strip * (1.0 - cityStripMullion(center, uFootprint)), average, CITY_LOW_FLOOR, 1.0);
  }
  return windows;
}

// 逐条带抽的正负号（−1 到 1）：条带宽 pitch、自 0 排起，相邻两道在交界处按像素足迹渐变。
float cityBandSign(float coordinate, float pitch, float id, float footprint) {
  float index = floor(coordinate / pitch);
  float low = buildingHash(ivec2(int(index), int(id)), BUILDING_BAND_SEED);
  float high = buildingHash(ivec2(int(index) + 1, int(id)), BUILDING_BAND_SEED);
  float blend = smoothstep(pitch - max(footprint, 0.02), pitch, cityCell(coordinate, pitch));
  return 2.0 * mix(low, high, blend) - 1.0;
}

// 条带的像素足迹超过半道宽后退出：再画只是在闪。
float cityBandKeep(float pitch, float footprint) {
  return 1.0 - smoothstep(0.25 * pitch, 0.5 * pitch, footprint);
}

// 玻璃占比（细格与粗条带按相机距离掺完之后）：<roughnessmap_fragment> 之后拿它把粗糙度换成玻璃的。
float buildingGlass;

// 反照率。3、4 号盒体（裙房、机房）是纯墙；机房方案没给墙色，取屋面色，读作屋顶上的构筑物。
vec3 buildingFacade() {
  float kind = vInfo.x;
  float v = vFacade.y;
  float uFootprint = fwidth(vFacade.x) + 1e-4;
  float vFootprint = fwidth(v) + 1e-4;
  float roof = step(0.5, vFacadeUp);
  // 逐楼取色与明暗各抽一次。
  int id = int(floor(vInfo.y * BUILDING_SEED_STEPS + 0.5));
  float pick = buildingHash(ivec2(id, 0), BUILDING_PICK_SEED);
  float shade = mix(CITY_BUILDING_SHADE.x, CITY_BUILDING_SHADE.y, buildingHash(ivec2(id, 1), BUILDING_PICK_SEED));
  vec3 wall = kind < 0.5 ? buildingPick(pick * 4.0, CITY_LOW_WALL_0, CITY_LOW_WALL_1, CITY_LOW_WALL_2, CITY_LOW_WALL_3)
    : kind < 1.5 ? buildingPick(pick * 4.0, CITY_MID_WALL_0, CITY_MID_WALL_1, CITY_MID_WALL_2, CITY_MID_WALL_3)
    : kind < 2.5 ? buildingPick(pick * 2.0, CITY_TOWER_WALL_0, CITY_TOWER_WALL_1, CITY_TOWER_WALL_0, CITY_TOWER_WALL_1)
    : kind < 3.5 ? CITY_PODIUM : CITY_ROOF;
  vec3 glass = (kind > 1.5 && kind < 2.5) ? CITY_TOWER_GLASS : CITY_GLASS;

  // 女儿墙（顶上 0.6）与勒脚（底上 0.4）是实墙，没有窗：分别乘 0.85 / 0.80。
  float parapet = smoothstep(vFacade.w - CITY_PARAPET_HEIGHT - vFootprint, vFacade.w - CITY_PARAPET_HEIGHT + vFootprint, v);
  float plinth = 1.0 - smoothstep(CITY_PLINTH_HEIGHT - vFootprint, CITY_PLINTH_HEIGHT + vFootprint, v);
  float solid = max(parapet, plinth);
  float center = vFacade.x - 0.5 * vFacade.z;
  vec4 windows = cityWindows(kind, center, v, uFootprint, vFootprint);
  // 立面底部 0–3.5 m 压暗到 0.78：墙按离地高重算（顶点只有上下两行，属性线性插值出来的不是这条曲线，
  // 高楼会整面偏暗）；顶面取属性的 1。
  float dark = mix(CITY_BASE_DARK + (1.0 - CITY_BASE_DARK) * smoothstep(0.0, CITY_BASE_DARK_HEIGHT, v), vInfo.z, roof);
  // 墙面细节：每层楼板处一道 CITY_SLAB_LINE_HEIGHT m 的暗线（女儿墙与勒脚里不画，机房没有层）；竖向拼缝——低层与
  // 裙房沿竖梃、多层落在窗格交界（塔楼幕墙本来满墙都是竖梃）；半米一格的细颗粒，像素足迹超过四分之一格就退出。
  float panePitch = kind < 0.5 ? CITY_LOW_MULLION_PITCH : kind < 1.5 ? CITY_MID_PITCH : CITY_TOWER_CELL;
  float slabLine = citySpan(cityCell(v, windows.z), 0.0, CITY_SLAB_LINE_HEIGHT, windows.z, vFootprint)
    * (1.0 - solid) * (1.0 - step(3.5, kind));
  float jointed = (1.0 - step(1.5, kind)) + step(2.5, kind) * (1.0 - step(3.5, kind));
  float joint = citySpan(cityCentered(center, panePitch), -0.5 * CITY_WALL_JOINT_WIDTH, 0.5 * CITY_WALL_JOINT_WIDTH,
    panePitch, uFootprint) * jointed;
  float grainKeep = 1.0 - smoothstep(0.15, 0.4, max(uFootprint, vFootprint) / CITY_WALL_GRAIN_CELL);
  float grain = (buildingHash(ivec2(floor(vFacade.x / CITY_WALL_GRAIN_CELL), floor(v / CITY_WALL_GRAIN_CELL)),
    BUILDING_GRAIN_SEED) - 0.5) * 2.0 * CITY_WALL_GRAIN * grainKeep;
  vec3 wallColor = wall * (shade * dark * windows.w)
    * (1.0 - (1.0 - CITY_PARAPET_TINT) * parapet) * (1.0 - (1.0 - CITY_PLINTH_TINT) * plinth)
    * (1.0 - (1.0 - CITY_SLAB_LINE_TINT) * slabLine) * (1.0 - (1.0 - CITY_WALL_JOINT_TINT) * joint) * (1.0 + grain);

  // 细格在相机 600–1800 m 间换成粗条带：每 4 层一道，逐道 ±4%；玻璃的反光随之一并退出。
  vec3 viewOffset = cameraPosition - vBuildingWorld;
  float detail = 1.0 - smoothstep(CITY_WINDOW_FADE.x, CITY_WINDOW_FADE.y, length(viewOffset));
  // 玻璃的反光：材质里没有环境反射可借（金属度 0，法向入射只有 4%），改按格画——逐格抽一份「映着天」的份额
  // 掺进玻璃，视线越掠越强（掠射度的平方 × CITY_GLASS_GRAZING）。
  float grazing = 1.0 - abs(dot(normalize(vBuildingNormal), normalize(viewOffset)));
  float pane = buildingHash(ivec2(floor(center / panePitch), floor(v / windows.z)), BUILDING_PANE_SEED);
  float reflect = min(mix(CITY_GLASS_REFLECT.x, CITY_GLASS_REFLECT.y, pane) + CITY_GLASS_GRAZING * grazing * grazing, 0.85)
    * detail;
  vec3 glassSky = kind > 1.5 && kind < 2.5 ? CITY_TOWER_GLASS_SKY : CITY_GLASS_SKY;
  vec3 glassColor = mix(glass, glassSky, reflect) * (shade * dark);
  float open = (1.0 - solid) * mix(windows.y, windows.x, detail);
  float bandPitch = CITY_COARSE_BAND_FLOORS * windows.z;
  float band = cityBandSign(v, bandPitch, float(id), vFootprint) * cityBandKeep(bandPitch, vFootprint);
  buildingGlass = open * (1.0 - roof);
  vec3 facade = mix(wallColor, glassColor, open)
    * (1.0 + CITY_COARSE_BAND_AMPLITUDE * band * (1.0 - detail));

  // 屋面：低层沿长边每 12 m 一道 ±5% 条带（自盒体一端量），其余纯色；都带逐楼明暗。
  float alongX = step(vFacade.w, vFacade.z);
  float along = mix(vFacade.y, vFacade.x, alongX) + 0.5 * max(vFacade.z, vFacade.w);
  float roofBand = cityBandSign(along, CITY_ROOF_BAND_PITCH, float(id), mix(vFootprint, uFootprint, alongX))
    * cityBandKeep(CITY_ROOF_BAND_PITCH, mix(vFootprint, uFootprint, alongX));
  vec3 roofColor = mix(CITY_LOW_ROOF * (1.0 + CITY_ROOF_BAND_AMPLITUDE * (2.0 * roofBand - 1.0)), CITY_ROOF, step(0.5, kind))
    * (shade * vInfo.z);
  return mix(facade, roofColor, roof);
}
`;

/** 楼宇材质：白色标准材质（墙的粗糙度、金属度 0），反照率与玻璃的粗糙度全部来自上面那段；另接楼宇投影。 */
function createBuildingsMaterial(shadeUniforms: Record<string, THREE.IUniform>): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: CITY_WALL_ROUGHNESS, metalness: CITY_METALNESS,
  });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${BUILDINGS_VERTEX_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${BUILDINGS_VERTEX_MAIN_GLSL}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${BUILDINGS_FRAGMENT_GLSL}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb = buildingFacade();')
      .replace(
        '#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, CITY_GLASS_ROUGHNESS, buildingGlass);',
      );
    // 楼宇的网格不旋转不平移：对象空间的法线就是世界法线。
    injectSunShade(shader, shadeUniforms, 'vBuildingWorld + vBuildingNormal * 0.05');
  };
  // 注入使程序不同：着色器文本是常量，缓存键也写成常量（不拿函数源码当键）。
  material.customProgramCacheKey = () => 'park-city-buildings:3';
  return material;
}

/**
 * 楼脚暗边环材质：顶点色乘在已画好的地面上（正片叠底），不参与色调映射。three 的 MultiplyBlending 须配
 * premultipliedAlpha（不配时它报错并落回普通混合）；顶点色的 alpha 是 1，预乘不改色。场景里没有雾，也不接
 * （叠底材质混雾会把远处地面乘上雾色）。
 */
function createBuildingAoMaterial(): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, premultipliedAlpha: true, depthWrite: false, blending: THREE.MultiplyBlending,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, toneMapped: false, fog: false,
  });
}

/** 楼宇的一个角：位置与它的 aFacade 里的 u、v。 */
type BuildingCorner = readonly [number, number, number, number, number];

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

/**
 * 全部楼宇：非索引、平直法线，每个盒体 4 面墙＋1 面顶、10 个三角形（没有底）。墙自 y＝0 起到盒顶——
 * 塔楼与机房立在别的盒体上，伸进去的那段看不见，但 aFacade 的离地高与墙高因此都是自地面量的真实值。
 * 属性 aFacade 在墙上是 (沿墙距离 u、离地高 v、墙宽、墙高)，在顶面上换成 (自盒体中心的局部 x、z、占地的
 * w、d)；aInfo 是 (种类、种子、压暗、0)，压暗墙按离地高取 0.78–1、顶取 1。
 */
function buildBuildingsGeometry(city: CityMetrics): THREE.BufferGeometry {
  const boxes = planBuildings(city);
  const positions = new Float32Array(boxes.length * 30 * 3);
  const normals = new Float32Array(boxes.length * 30 * 3);
  const facades = new Float32Array(boxes.length * 30 * 4);
  const infos = new Float32Array(boxes.length * 30 * 4);
  let cursor = 0;
  /** 四边形的四个角 a b c d 按逆时针（从法线那一侧看）给，切成 (a, b, c) 与 (a, c, d)；每个角带自己的 u、v。 */
  const quad = (
    corners: readonly BuildingCorner[], normal: Normal, width: number, height: number,
    kind: number, seed: number, roof: boolean,
  ): void => {
    for (const index of [0, 1, 2, 0, 2, 3]) {
      const [x, y, z, u, v] = corners[index];
      positions[cursor * 3] = x;
      positions[cursor * 3 + 1] = y;
      positions[cursor * 3 + 2] = z;
      normals[cursor * 3] = normal[0];
      normals[cursor * 3 + 1] = normal[1];
      normals[cursor * 3 + 2] = normal[2];
      facades[cursor * 4] = u;
      facades[cursor * 4 + 1] = v;
      facades[cursor * 4 + 2] = width;
      facades[cursor * 4 + 3] = height;
      infos[cursor * 4] = kind;
      infos[cursor * 4 + 1] = seed;
      infos[cursor * 4 + 2] = roof ? 1 : CITY_BASE_DARK + (1 - CITY_BASE_DARK) * smoothstep(0, CITY_BASE_DARK_HEIGHT, v);
      cursor += 1;
    }
  };
  for (const box of boxes) {
    const x0 = box.x - box.w / 2;
    const x1 = box.x + box.w / 2;
    const z0 = box.z - box.d / 2;
    const z1 = box.z + box.d / 2;
    const top = box.y + box.h;
    const seed = Math.floor(box.seed * BUILDING_SEED_STEPS) / BUILDING_SEED_STEPS;
    const wallFace = (corners: readonly BuildingCorner[], normal: Normal, width: number): void =>
      quad(corners, normal, width, top, box.kind, seed, false);
    // 四面墙自 y＝0 起到盒顶；沿墙距离自这面墙的左端（从外面看）量起，离地高就是 y。
    wallFace([[x0, 0, z1, 0, 0], [x1, 0, z1, box.w, 0], [x1, top, z1, box.w, top], [x0, top, z1, 0, top]], [0, 0, 1], box.w);
    wallFace([[x1, 0, z0, 0, 0], [x0, 0, z0, box.w, 0], [x0, top, z0, box.w, top], [x1, top, z0, 0, top]], [0, 0, -1], box.w);
    wallFace([[x1, 0, z1, 0, 0], [x1, 0, z0, box.d, 0], [x1, top, z0, box.d, top], [x1, top, z1, 0, top]], [1, 0, 0], box.d);
    wallFace([[x0, 0, z0, 0, 0], [x0, 0, z1, box.d, 0], [x0, top, z1, box.d, top], [x0, top, z0, 0, top]], [-1, 0, 0], box.d);
    // 顶面。
    quad([
      [x0, top, z0, -box.w / 2, -box.d / 2], [x0, top, z1, -box.w / 2, box.d / 2],
      [x1, top, z1, box.w / 2, box.d / 2], [x1, top, z0, box.w / 2, -box.d / 2],
    ], [0, 1, 0], box.w, box.d, box.kind, seed, true);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('aFacade', new THREE.BufferAttribute(facades, 4));
  geometry.setAttribute('aInfo', new THREE.BufferAttribute(infos, 4));
  return geometry;
}

/**
 * 楼脚暗边环：除机房外每个盒体脚下一圈宽 1.5 m 的平环，画在盒底之上 0.03 m（落地的 0.03、塔楼 9.03）。
 * 四个梯形斜接着围一圈，内沿贴墙脚、外沿在四面各让出环宽；顶点色自墙脚 0.55 渐到外沿 1.0。
 */
function buildBuildingAoGeometry(city: CityMetrics): THREE.BufferGeometry {
  const boxes = planBuildings(city).filter((box) => box.kind !== CITY_KIND_MACHINE);
  const positions = new Float32Array(boxes.length * 24 * 3);
  const colors = new Float32Array(boxes.length * 24 * 3);
  let cursor = 0;
  for (const box of boxes) {
    const y = box.y + BUILDING_AO_LIFT;
    const halfW = box.w / 2;
    const halfD = box.d / 2;
    // 内沿四角，俯视逆时针；每个角连同它朝外的斜方向（四面各让出环宽，就是斜接着的外沿角）。
    const corners = [
      [box.x - halfW, box.z - halfD, -1, -1], [box.x + halfW, box.z - halfD, 1, -1],
      [box.x + halfW, box.z + halfD, 1, 1], [box.x - halfW, box.z + halfD, -1, 1],
    ] as const;
    for (let side = 0; side < 4; side++) {
      const a = corners[side];
      const b = corners[(side + 1) % 4];
      // (a, b, b′, a′)：a→b 逆时针绕行时朝上的面就是这个次序；a′、b′ 是各自的外沿角。
      for (const [point, tint] of [
        [a, CITY_AO_INNER], [b, CITY_AO_INNER],
        [[b[0] + b[2] * CITY_AO_WIDTH, b[1] + b[3] * CITY_AO_WIDTH], CITY_AO_OUTER],
        [a, CITY_AO_INNER],
        [[b[0] + b[2] * CITY_AO_WIDTH, b[1] + b[3] * CITY_AO_WIDTH], CITY_AO_OUTER],
        [[a[0] + a[2] * CITY_AO_WIDTH, a[1] + a[3] * CITY_AO_WIDTH], CITY_AO_OUTER],
      ] as const) {
        positions[cursor * 3] = point[0];
        positions[cursor * 3 + 1] = y;
        positions[cursor * 3 + 2] = point[1];
        colors[cursor * 3] = tint;
        colors[cursor * 3 + 1] = tint;
        colors[cursor * 3 + 2] = tint;
        cursor += 1;
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

// ——— 行道树 ———
/** 接在顶点与片元着色器 <common> 之后：交给片元（投影求交）的世界坐标。 */
const TREE_WORLD_GLSL = /* glsl */ `
varying vec3 vTreeWorld;
`;

/** 接在顶点着色器 <begin_vertex> 之后：树是实例网格，世界坐标要乘上实例矩阵。 */
const TREE_VERTEX_MAIN_GLSL = /* glsl */ `
vTreeWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
`;

/** 树干：TREE_TRUNK_SIDES 棱柱，底／顶半径（冠半径的单位），自略埋进地面的 y 起到伸进冠里的 y 止；树干色（sRGB）。 */
const TREE_TRUNK_SIDES = 5;
const TREE_TRUNK_BOTTOM = 0.075;
const TREE_TRUNK_TOP = 0.055;
const TREE_TRUNK_FROM = -0.08;
const TREE_TRUNK_TO = 1.15;
const TREE_TRUNK_COLOR = '#5c4b3c';
/** 树冠：二十面体竖向压到 TREE_CROWN_SQUASH、冠心离地 TREE_CROWN_CENTER（冠半径的单位）；各顶点沿法向按格点哈希推拉 ±TREE_CROWN_LOBES，轮廓参差。 */
const TREE_CROWN_SQUASH = 0.85;
const TREE_CROWN_CENTER = 1.6;
const TREE_CROWN_LOBES = 0.13;
/** 冠色的逐顶点起伏：自下而上从 ×(1 − TREE_CROWN_SHADE) 到 ×(1 ＋)，再叠白噪 ±TREE_CROWN_GRAIN。 */
const TREE_CROWN_SHADE = 0.2;
const TREE_CROWN_GRAIN = 0.07;
/** 行道树材质的粗糙度；顶点推拉与明暗的格点哈希 seed。 */
const TREE_ROUGHNESS = 0.95;
const TREE_VERTEX_SEED = 0x2545f491;

/**
 * 行道树材质：白色标准材质（粗糙、金属度 0），颜色＝顶点色 × 实例色（冠是明暗起伏、树干是树干色；实例色是这棵
 * 树的绿）；另接楼宇投影——树在楼的影子里时直射阳光同样被压掉。
 */
function createTreeMaterial(shadeUniforms: Record<string, THREE.IUniform>): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0xffffff, roughness: TREE_ROUGHNESS, metalness: CITY_METALNESS, vertexColors: true,
  });
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${TREE_WORLD_GLSL}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${TREE_VERTEX_MAIN_GLSL}`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${TREE_WORLD_GLSL}`);
    injectSunShade(shader, shadeUniforms, 'vTreeWorld');
  };
  material.customProgramCacheKey = () => 'park-city-trees:1';
  return material;
}

/** 整数格点 → [0, 1)：写法同 projectCityLayout 的 lattice，多异或一个 z。 */
function vertexHash(x: number, y: number, z: number): number {
  let hash = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ Math.imul(z, 0x9e3779b1) ^ TREE_VERTEX_SEED;
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

/**
 * 一棵树的几何（冠半径 1、原点在树根、竖直向上）：全档带树干、树冠细分成 80 面，简档只有 20 面的树冠。非索引，
 * 法线取面法线（平直着色）。顶点色：树冠是灰白的明暗起伏，树干是「树干色 ÷ 两色树冠的平均」——材质再乘上实例色
 * （这棵树的绿），冠取到该树的颜色，树干仍是树干色。
 */
function buildTreeGeometry(level: CityTree['level']): THREE.BufferGeometry {
  const crown = new THREE.IcosahedronGeometry(1, level === 0 ? 1 : 0);
  const crownPosition = crown.getAttribute('position') as THREE.BufferAttribute;
  const crownNormals = crown.getAttribute('normal') as THREE.BufferAttribute;
  const crownColors = new Float32Array(crownPosition.count * 3);
  const meanGreen = new THREE.Color(CITY_TREE_COLORS[0]).lerp(new THREE.Color(CITY_TREE_COLORS[1]), 0.5);
  const direction = new THREE.Vector3();
  for (let index = 0; index < crownPosition.count; index += 1) {
    direction.fromBufferAttribute(crownPosition, index);
    // 同一个方向的顶点各面各存一份：按方向取哈希，推拉后冠面不裂开。
    const keyX = Math.round(direction.x * 1e4);
    const keyY = Math.round(direction.y * 1e4);
    const keyZ = Math.round(direction.z * 1e4);
    const scale = 1 + TREE_CROWN_LOBES * (vertexHash(keyX, keyY, keyZ) - 0.5) * 2;
    const shade = 1 + TREE_CROWN_SHADE * direction.y
      + TREE_CROWN_GRAIN * (vertexHash(keyX, keyY + 7919, keyZ) - 0.5) * 2;
    for (let channel = 0; channel < 3; channel += 1) crownColors[index * 3 + channel] = shade;
    crownPosition.setXYZ(index, direction.x * scale,
      direction.y * scale * TREE_CROWN_SQUASH + TREE_CROWN_CENTER, direction.z * scale);
  }
  crown.computeVertexNormals();

  const trunkPositions: number[] = [];
  const trunkNormals: number[] = [];
  const trunkColors: number[] = [];
  if (level === 0) {
    const trunk = new THREE.Color(TREE_TRUNK_COLOR);
    const tint = [trunk.r / meanGreen.r, trunk.g / meanGreen.g, trunk.b / meanGreen.b];
    // 每条棱的底、顶两点。
    const edges: number[][] = [];
    for (let side = 0; side <= TREE_TRUNK_SIDES; side += 1) {
      const angle = (side / TREE_TRUNK_SIDES) * Math.PI * 2 + 0.3;
      edges.push(
        [Math.cos(angle) * TREE_TRUNK_BOTTOM, TREE_TRUNK_FROM, Math.sin(angle) * TREE_TRUNK_BOTTOM],
        [Math.cos(angle) * TREE_TRUNK_TOP, TREE_TRUNK_TO, Math.sin(angle) * TREE_TRUNK_TOP],
      );
    }
    // 法线取这一面的面法线（平直着色）：水平、指向这条棱与下一条棱的正中。
    const corner = (edge: number[], face: number): void => {
      const angle = ((face + 0.5) / TREE_TRUNK_SIDES) * Math.PI * 2 + 0.3;
      trunkPositions.push(edge[0]!, edge[1]!, edge[2]!);
      trunkNormals.push(Math.cos(angle), 0, Math.sin(angle));
      trunkColors.push(...tint);
    };
    for (let side = 0; side < TREE_TRUNK_SIDES; side += 1) {
      const bottom = edges[side * 2]!;
      const top = edges[side * 2 + 1]!;
      const nextBottom = edges[side * 2 + 2]!;
      const nextTop = edges[side * 2 + 3]!;
      // 两个三角形的绕序朝外。
      corner(bottom, side); corner(top, side); corner(nextBottom, side);
      corner(top, side); corner(nextTop, side); corner(nextBottom, side);
    }
  }

  const crownCount = crownPosition.count;
  const total = crownCount + trunkPositions.length / 3;
  const positions = new Float32Array(total * 3);
  const normals = new Float32Array(total * 3);
  const colors = new Float32Array(total * 3);
  positions.set(crownPosition.array as Float32Array);
  normals.set(crownNormals.array as Float32Array);
  colors.set(crownColors);
  positions.set(trunkPositions, crownCount * 3);
  normals.set(trunkNormals, crownCount * 3);
  colors.set(trunkColors, crownCount * 3);
  crown.dispose();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geometry;
}

// ——— 模块 ———
const isSiteSize = (site: CitySite): boolean =>
  Number.isFinite(site.width) && site.width > 0 && Number.isFinite(site.depth) && site.depth > 0;

/** 数 group 里可见网格的绘制次数与三角形数（索引几何按索引数，非索引按顶点数；实例网格每个实例各画一遍）。 */
function countStats(root: THREE.Object3D): ProjectCityStats {
  const stats: ProjectCityStats = { drawCalls: 0, triangles: 0 };
  root.traverseVisible((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    const geometry = mesh.geometry;
    const corners = geometry.index ? geometry.index.count : geometry.getAttribute('position')?.count ?? 0;
    const instances = (mesh as THREE.InstancedMesh).isInstancedMesh ? (mesh as THREE.InstancedMesh).count : 1;
    stats.drawCalls += 1;
    stats.triangles += Math.floor(corners / 3) * instances;
  });
  return stats;
}

export function createProjectCity(options: ProjectCityOptions): ProjectCity {
  const group = new THREE.Group();
  group.name = 'project-city';
  // 尺寸非法时退回默认场地（同外围地形）：画面须始终有定义。
  let site: CitySite = isSiteSize(options.site)
    ? { width: options.site.width, depth: options.site.depth }
    : { ...CITY_DEFAULT_SITE };

  // 楼宇投影：索引的两张浮点纹理（槽、楼盒）与四个 uniform。纹理随太阳方向、场地重建；uniform 对象借给楼宇、
  // 人行道板两处材质与外面（外围地形、场地草坪）的地面材质，换的只是 value。
  const clampSun = (value: number): number => (Math.abs(value) < CITY_SHADE_SUN_MIN ? CITY_SHADE_SUN_MIN : value);
  let sun: CitySun = { x: 0, y: 0, z: 0 };
  const shadeUniforms: Record<string, THREE.IUniform> = {
    uCityShadeSlots: { value: null as THREE.Texture | null },
    uCityShadeBoxes: { value: null as THREE.Texture | null },
    uCityShadeGrid: { value: new THREE.Vector4() },
    uCityShadeSun: { value: new THREE.Vector3() },
  };
  const shade: CityShade = { glsl: CITY_SHADE_GLSL, uniforms: shadeUniforms };
  /** 重建索引并换上两张新纹理（旧的释放）：three 的数据纹理换数据要新开一张才稳——原位改数据重传在真实 WebGL2 里报「no pixels」。 */
  const rebuildShade = (): void => {
    const index: CityShadeIndex = buildCityShadeIndex(site, sun);
    const slots = Math.max(1, Math.ceil(index.slots.length / CITY_SHADE_TEXTURE_WIDTH));
    const boxes = Math.max(1, Math.ceil((Math.max(index.boxCount, 1) * 2) / CITY_SHADE_TEXTURE_WIDTH));
    const pad = (data: Float32Array, rows: number, components: number): Float32Array => {
      const needed = CITY_SHADE_TEXTURE_WIDTH * rows * components;
      if (data.length >= needed) return data;
      const padded = new Float32Array(needed);
      padded.set(data);
      return padded;
    };
    (shadeUniforms.uCityShadeSlots.value as THREE.Texture | null)?.dispose();
    (shadeUniforms.uCityShadeBoxes.value as THREE.Texture | null)?.dispose();
    const slotTexture = new THREE.DataTexture(
      pad(index.slots, slots, 1), CITY_SHADE_TEXTURE_WIDTH, slots, THREE.RedFormat, THREE.FloatType,
    );
    const boxTexture = new THREE.DataTexture(
      pad(index.boxes, boxes, 4), CITY_SHADE_TEXTURE_WIDTH, boxes, THREE.RGBAFormat, THREE.FloatType,
    );
    slotTexture.needsUpdate = true;
    boxTexture.needsUpdate = true;
    shadeUniforms.uCityShadeSlots.value = slotTexture;
    shadeUniforms.uCityShadeBoxes.value = boxTexture;
    // 太阳在地平线以下：方向置零（着色器里恒判为不被遮）。
    shadeUniforms.uCityShadeSun.value.set(
      sun.y > 0 ? clampSun(sun.x) : 0, sun.y > 0 ? sun.y : 0, sun.y > 0 ? clampSun(sun.z) : 0,
    );
    shadeUniforms.uCityShadeGrid.value.set(0, 0, index.cells, CITY_SHADE_CELL);
  };
  rebuildShade();

  // 自有的网格都登记在册：setSite 原位换几何、stats 按内容数、dispose 只释放这些。
  const parts: CityPart[] = [];
  const addPart = (
    name: string, material: THREE.Material, rebuild: (city: CityMetrics) => THREE.BufferGeometry,
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(rebuild(cityMetrics(site)), material);
    mesh.name = name;
    group.add(mesh);
    parts.push({ mesh, material, rebuild });
    return mesh;
  };

  // 楼宇与楼脚暗边环：城市是背景，不进阴影 pass——既不投影也不接收（投影另在片元里解析求交）。
  addPart('project-city-buildings', createBuildingsMaterial(shadeUniforms), buildBuildingsGeometry);
  addPart('project-city-building-ao', createBuildingAoMaterial(), buildBuildingAoGeometry);

  // 人行道板：既接收也投影——高出草坪的板面在草坪上落一道影子，路缘石在环路上压出一道窄影。
  const sidewalk = addPart(
    'project-city-sidewalk', createSidewalkMaterial(shadeUniforms), buildSidewalkGeometry,
  );
  sidewalk.receiveShadow = true;
  sidewalk.castShadow = true;

  // 行道树：实例化——全档（带树干）与简档（只有树冠）各一张，几何不变，随场地变的是实例（setSite 时整张换）。
  // 城市是背景，树不进阴影 pass——既不投影也不接收（树影由外围地形画在地上）。
  const treeMaterial = createTreeMaterial(shadeUniforms);
  const treeGeometries: Record<CityTree['level'], THREE.BufferGeometry> = { 0: buildTreeGeometry(0), 1: buildTreeGeometry(1) };
  const treePalette = CITY_TREE_COLORS.map((hex) => new THREE.Color(hex));
  const treeMatrix = new THREE.Matrix4();
  const treePosition = new THREE.Vector3();
  const treeRotation = new THREE.Quaternion();
  const treeScale = new THREE.Vector3();
  const treeColor = new THREE.Color();
  const addTrees = (level: CityTree['level']): void => {
    const part: CityPart = { mesh: new THREE.Mesh(), material: treeMaterial };
    const refill = (next: CitySite): void => {
      part.mesh.removeFromParent();
      part.mesh.dispose();
      const trees = planCityTrees(next).filter((tree) => tree.level === level);
      const mesh = new THREE.InstancedMesh(treeGeometries[level], treeMaterial, Math.max(trees.length, 1));
      trees.forEach((tree, index) => {
        treeMatrix.compose(treePosition.set(tree.x, 0, tree.z), treeRotation, treeScale.setScalar(tree.radius));
        mesh.setMatrixAt(index, treeMatrix);
        mesh.setColorAt(index, treeColor.copy(treePalette[0]).lerp(treePalette[1]!, tree.tint));
      });
      mesh.count = trees.length;
      mesh.name = level === 0 ? 'project-city-trees' : 'project-city-trees-far';
      // 没有这一档的树就不画（视锥剔除按实例的包围球，不是几何的）。
      mesh.visible = trees.length > 0;
      mesh.computeBoundingSphere();
      part.mesh = mesh;
      group.add(mesh);
    };
    part.refill = refill;
    parts.push(part);
    refill(site);
  };
  addTrees(0);
  addTrees(1);

  return {
    group,
    shade,
    setSite: (next) => {
      if (!isSiteSize(next) || (next.width === site.width && next.depth === site.depth)) return;
      site = { width: next.width, depth: next.depth };
      const city = cityMetrics(site);
      for (const part of parts) {
        if (part.rebuild) {
          part.mesh.geometry.dispose();
          part.mesh.geometry = part.rebuild(city);
        }
        part.refill?.(site);
      }
      rebuildShade();
    },
    setSun: (next) => {
      if (next.x === sun.x && next.y === sun.y && next.z === sun.z) return;
      sun = { x: next.x, y: next.y, z: next.z };
      rebuildShade();
    },
    get stats() {
      return countStats(group);
    },
    dispose: () => {
      for (const part of parts) {
        part.mesh.geometry.dispose();
        part.material.dispose();
        // 实例网格的实例矩阵与实例色是它自有的缓冲。
        if ((part.mesh as THREE.InstancedMesh).isInstancedMesh) part.mesh.dispose();
      }
      parts.length = 0;
      // 索引的两张纹理归这里；借出去的 uniform 随材质一起不再被编译。
      (shadeUniforms.uCityShadeSlots.value as THREE.Texture | null)?.dispose();
      (shadeUniforms.uCityShadeBoxes.value as THREE.Texture | null)?.dispose();
      shadeUniforms.uCityShadeSlots.value = null;
      shadeUniforms.uCityShadeBoxes.value = null;
      group.removeFromParent();
      group.clear();
    },
  };
}
