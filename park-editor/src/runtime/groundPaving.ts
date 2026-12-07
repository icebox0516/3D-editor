import { Color } from 'three';
import type { GroundPave } from './groundMaterial';
import type { SitePavingPreset } from '../domain/groundPreset';

/**
 * 场地铺装小样（「默认场地、机位与铺装」改造第 7 包）：混凝土大板、花岗岩小方砖、透水砖、沥青四种，
 * 共用下面一段 GLSL、一个程序——预设只经 `uSitePaving` 一个 uniform 选，换预设不必重编译。
 * 接进地面材质的 pave 钩子（见 groundMaterial.ts），画在场地地面那张网格的片元里：零新增绘制、
 * 零新增三角形。图案按片元的世界 xz 取，不转角、不占 UV，地面几何不随预设变。
 *
 * 本模块被原样打入查看器 ZIP 闭包：运行时只依赖 three 的 Color（构造期把 sRGB 色值转成线性字面量，
 * 着色器里只有常量）。
 */

/** `uSitePaving` 的取值：四种铺装在 GROUND_PRESETS 里的先后（草坪不在内）。 */
const PAVING_INDEX: Record<SitePavingPreset, number> = {
  'concrete-slab': 0,
  'granite-paver': 1,
  'permeable-brick': 2,
  asphalt: 3,
};

// 基色（方案「统一取值」里的 sRGB 色值；Color 构造时转到线性工作色域）。
// 混凝土大板原取方案的 #9e9a92，小样里整片场地发白，第 8 包设为默认时压暗：先按主会话给的 #8a867f，量得 default
// 机位下场地内仍比紧邻的街区地面亮 9–12 级（目标是不超过 8 级），再压到 #73706a。
// 第 1 轮审图量得 default 机位下板面 (145,147,165) 偏蓝紫：两盏灯（日光色、天空光）照在朝上的面上，蓝通道
// 约是红通道的 1.6 倍——街区地面 (169,171,187)、沥青 (95,102,128) 同样偏蓝，与距离无关。灯光是标定好的不动，
// 把基色配暖去抵：#78725c 在 default 机位下屏上 (146,146,146)（截图实测，改前 (145,147,165)），亮度没怎么动
// （default 近角 148→146、fixed-low 近处 149→149），仍比紧邻的街区地面暗。
const CONCRETE = new Color(0x78725c);
const GRANITE = new Color(0x8e9093);
/** 花岗岩逐砖色偏的两端：冷灰、暖灰。 */
const GRANITE_COLD = new Color(0x8a8c90);
const GRANITE_WARM = new Color(0x94918c);
const BRICK = new Color(0x9a8b7d);
const ASPHALT = new Color(0x55575a);

/** 线性色 → GLSL 的 vec3 字面量。 */
const glslVec3 = (color: Color): string =>
  `vec3(${color.r.toFixed(6)}, ${color.g.toFixed(6)}, ${color.b.toFixed(6)})`;

/** 起伏幅度 ±a 写成乘式里的系数 2a：取样值减 0.5 后乘它，得 1 ± a。 */
const gain = (amplitude: number): string => (2 * amplitude).toFixed(2);

/** 噪声图白噪通道铺到「一个纹素＝pitch 米」时的周期（米）：噪声图 256² 纹素。 */
const texelPeriod = (pitch: number): string => (256 * pitch).toFixed(3);

export const SITE_PAVING_GLSL = /* glsl */ `
uniform int uSitePaving;

// 铺装程度：场地的地面整幅是所选的铺装（草坪预设不走这段——另有一份草坪材质）。
float paveWeight() {
  return 1.0;
}

// 缝：以格线为中心、总宽 2×jointHalf，返回 0–1 的缝深。fw＝该向一个像素跨过的米数，pitch＝该向的单元边长（米），
// hold＝缝比像素窄时缝深随覆盖比例衰减的指数（1＝按比例变淡，越小越把缝深保持住）。
// · 缝比像素宽：宽度准确的方波，缝深 1。
// · 缝比像素窄：画成一条一个像素宽的线，中心深度按覆盖比例的 hold 次方走，不按比例变淡——3 cm 的缝在 60 m 外
//   就不到一个像素，按比例淡出去缝就没了（改前按相机距离 80–300 m 淡出，默认机位离场地 280 m 起，一条缝都没有）。
//   混凝土大板取 0.12（第 2 轮审图：0.3 时默认机位近角一块板只有 6×3 像素、覆盖比例 0.03–0.06，缝深只剩
//   0.33–0.42，压暗 10 级上下，埋在逐板明暗里一条缝都看不出；0.12 是 0.66–0.74，配缝内 ×0.60 压暗 26–29 级）。
//   小单元的两种照旧 0.3——花岗岩 0.6 m、透水砖 0.3 m 的单元到十来个像素时缝已比像素宽，指数只在过渡带起作用。
// · 单元在这个方向上密于 3.5 像素起淡、2 像素淡尽：再密下去缝连成片，整片地面被压暗、读成细纹。
float siteJoint(float toLine, float jointHalf, float fw, float pitch, float hold) {
  float line = 1.0 - smoothstep(max(jointHalf - 0.5 * fw, 0.0), max(jointHalf + 0.5 * fw, fw), toLine);
  float depth = pow(min(1.0, 2.0 * jointHalf / fw), hold);
  float density = 1.0 - smoothstep(1.0 / 3.5, 0.5, fw / pitch);
  return line * depth * density;
}

// 逐单元随机量：噪声图 A 通道（白噪）在「格下标 mod 256」处的纹素（0 级，不过滤）——同一单元内处处同值、
// 相邻单元互不相关；同一单元的第二个随机量另取一个错位纹素。
float siteCellRandom(ivec2 cell, ivec2 offset) {
  return texelFetch(uGroundNoise, (cell + offset) & ivec2(255), 0).a;
}

// 起伏倍率：取样值（0–1）减 0.5 后乘系数（＝2×幅度），得 1 ± 幅度。
float siteRise(float value, float coefficient) {
  return 1.0 + coefficient * (value - 0.5);
}

vec4 paveSurface() {
  vec2 xz = vGroundWorldPosition.xz;
  vec2 fw = fwidth(xz);
  vec3 color = vec3(0.0);
  float roughness = 1.0;
  // 四个分支只看 uniform uSitePaving：整幅地面走同一条路。
  if (uSitePaving == 3) {
    // 沥青：无单元、无缝。骨料颗粒 2 cm、±10%（颗粒经 mip 自带足迹淡出）；中尺度（噪声图 .r，周期 25 m）
    // ±5%、大尺度（.b，周期 180 m）±6%。
    color = ${glslVec3(ASPHALT)}
      * siteRise(texture2D(uGroundNoise, xz / ${texelPeriod(0.02)}).a, ${gain(0.10)})
      * siteRise(texture2D(uGroundNoise, xz / 25.0).r, ${gain(0.05)})
      * siteRise(texture2D(uGroundNoise, xz / 180.0).b, ${gain(0.06)});
    roughness = 0.92;
  } else {
    // 有单元的三种。cell2＝单元格坐标（xz / 单元边长）：透水砖 0.3×0.15 m 顺砖，奇数行沿 x 错半砖；toLine＝到
    // 最近一条格线的距离（米）；缝＝两轴各一条取大。
    // 逐单元随机量分两路：单元够大时取纹素（单元内处处同值）；一个像素在最密的那一向跨过单元短边 1/3 起（单元不到
    // 3 个像素）换成同一张噪声图按「一个纹素＝一个单元」的双线性＋mip 取样（一个像素跨过几个单元，贴图过滤替着
    // 求平均），1/2 起（2 个像素）全走后者。改前只有前一路、足迹一到就整段门控，默认机位离场地 280 m 起逐板明暗
    // 等于没有。
    // keep＝逐单元明暗的保留量：按两向足迹的几何平均值算，一个像素跨过单元短边的 0.3 起淡、到 0.8 回到平均值——
    // 远处一个像素跨过好几个单元，逐单元明暗成了椒盐噪点。缝同受 keep 门控：板与板的差别都没了，缝也不该还在。
    bool brick = uSitePaving == 2;
    vec2 unit = brick ? vec2(0.3, 0.15) : vec2(uSitePaving == 1 ? 0.6 : 3.0);
    vec2 cell2 = xz / unit;
    float randomSmooth = texture2D(uGroundNoise, cell2 / 256.0).a;
    if (brick) cell2.x += 0.5 * mod(floor(cell2.y), 2.0);
    vec2 within = fract(cell2);
    vec2 toLine = min(within, 1.0 - within) * unit;
    float jointHalf = uSitePaving == 0 ? 0.015 : (brick ? 0.003 : 0.004);
    float side = min(unit.x, unit.y);
    float random = mix(siteCellRandom(ivec2(floor(cell2)), ivec2(0)), randomSmooth,
      smoothstep(1.0 / 3.0, 0.5, max(fw.x, fw.y) / side));
    float keep = 1.0 - smoothstep(0.3, 0.8, sqrt(fw.x * fw.y) / side);
    float hold = uSitePaving == 0 ? 0.12 : 0.3;
    float joint = keep * max(siteJoint(toLine.x, jointHalf, fw.x, unit.x, hold),
      siteJoint(toLine.y, jointHalf, fw.y, unit.y, hold));
    if (uSitePaving == 0) {
      // 混凝土大板：板 3×3 m 正放，缝宽 3 cm、缝内 ×0.60（原 ×0.70，与缝深指数一起调，见 siteJoint）；逐板明暗
      // ±30%（±11% 在 default 机位下板面明度标准差只有 2–3 级看不出板，第 1 轮提到 ±20%；第 2 轮审图量得近角板面
      // 亮度的四分位差仍只有中位的 7.5%，色调映射与 sRGB 编码把 ±20% 的反照率差压到屏上约 ±5%）；细颗粒 6 cm、±6%；
      // 斑驳（噪声图 .g，周期 16 m，4 m 起五个尺度）±4%，与逐板明暗同乘、同受 keep 门控；中尺度（.r，周期 30 m）
      // ±8%、大尺度（.b，周期 180 m）±7%——远半边逐板明暗淡尽后靠它们，不成一片素面。
      color = ${glslVec3(CONCRETE)}
        * mix(1.0, siteRise(random, ${gain(0.30)}) * siteRise(texture2D(uGroundNoise, xz / 16.0).g, ${gain(0.04)}), keep)
        * siteRise(texture2D(uGroundNoise, xz / ${texelPeriod(0.06)}).a, ${gain(0.06)})
        * siteRise(texture2D(uGroundNoise, xz / 30.0).r, ${gain(0.08)})
        * siteRise(texture2D(uGroundNoise, xz / 180.0).b, ${gain(0.07)})
        * mix(1.0, 0.60, joint);
      roughness = 0.86;
    } else if (uSitePaving == 1) {
      // 花岗岩小方砖：0.6×0.6 m 正放，缝宽 8 mm、缝内 ×0.75；逐砖明暗 ±10%，另按第二个随机量在冷灰、暖灰之间
      // 取色偏（写成相对基色的倍率——两色的中点折回基色，砖的平均色仍是基色）；斑点 12 mm、±14%；
      // 中尺度（.r，周期 30 m）±3%、大尺度（.b，周期 180 m）±4%。
      vec3 tint = mix(${glslVec3(GRANITE_COLD)}, ${glslVec3(GRANITE_WARM)},
        siteCellRandom(ivec2(floor(cell2)), ivec2(97, 61)))
        / ${glslVec3(GRANITE_COLD.clone().add(GRANITE_WARM).multiplyScalar(0.5))};
      color = ${glslVec3(GRANITE)}
        * mix(1.0, siteRise(random, ${gain(0.10)}), keep)
        * mix(vec3(1.0), tint, keep)
        * siteRise(texture2D(uGroundNoise, xz / ${texelPeriod(0.012)}).a, ${gain(0.14)})
        * siteRise(texture2D(uGroundNoise, xz / 30.0).r, ${gain(0.03)})
        * siteRise(texture2D(uGroundNoise, xz / 180.0).b, ${gain(0.04)})
        * mix(1.0, 0.75, joint);
      roughness = 0.62;
    } else {
      // 透水砖：0.3×0.15 m 顺砖，缝宽 6 mm、缝内 ×0.80；逐砖明暗 ±9%；颗粒 2 cm、±10%；
      // 中尺度（.r，周期 30 m）±3%、大尺度（.b，周期 180 m）±4%。
      color = ${glslVec3(BRICK)}
        * mix(1.0, siteRise(random, ${gain(0.09)}), keep)
        * siteRise(texture2D(uGroundNoise, xz / ${texelPeriod(0.02)}).a, ${gain(0.10)})
        * siteRise(texture2D(uGroundNoise, xz / 30.0).r, ${gain(0.03)})
        * siteRise(texture2D(uGroundNoise, xz / 180.0).b, ${gain(0.04)})
        * mix(1.0, 0.80, joint);
      roughness = 0.95;
    }
  }
  return vec4(color, roughness);
}
`;

/**
 * 某种场地铺装的 pave 钩子：四种共用 SITE_PAVING_GLSL，只有 `uSitePaving` 的值不同。
 */
export function createSitePaving(preset: SitePavingPreset): GroundPave {
  return { glsl: SITE_PAVING_GLSL, uniforms: { uSitePaving: { value: PAVING_INDEX[preset] } } };
}
