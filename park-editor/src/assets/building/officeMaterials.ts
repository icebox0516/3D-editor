/**
 * officeMaterials —— 中国大城市写字楼 4 资产（新区原创批）材质工厂。
 *
 * 三轮设计基准（2026-12-04 移植定稿）：主代理在 building-probe 探针页上做的
 * 运行时 shader 原型（temp/office-lookdev-patch.js，已定稿——本文件是它的
 * 产品化移植，GLSL 各段逐字保留，见下文「与原型的差异」清单）；前两轮的
 * 15_glass_curtain_wall.glsl 逐条转译账目沿用并更新到原型实现。
 * 参考配方出处：gokayfem/glsl-studies · shader-construction-lib-15-glass-curtain-wall
 * （https://github.com/gokayfem/glsl-studies/blob/main/credit.md#shader-construction-lib-15-glass-curtain-wall
 * ；蓝调时刻玻璃幕墙；本文件按其配方转译为昼间程序化环境，未逐字复制）。转译账目：
 *      :70  seed=rnd(cell)          → ofHash21 整数位域哈希（WebGL1/2 通用，
 *                                      plaza shader 同型先例）
 *      :72  bow=sin(TAU*uvp)*.014   → 逐板倾斜 uTiltAmp（0.07 rad 档）+
 *            +.006*(seed-.5)          逐板 seed 抖动——哈希抽签 ±amp/2，远距
 *                                      （面板屏幕 <10px）detailFade 淡出
 *      :73  reflect(ray, n+orient*  → 世界空间反射轴 tU/tV（竖直面 tV=(0,1,0)，
 *            bow.x+vec3(0,bow.y,0))   水平面正交基），配方同构
 *      :74/:30-36 exterior(r)       → ofEnv 远近两层城市剪影 + 窗格（GLSL 的
 *                                      街对面楼体两层反射——天空渐变（天顶
 *                                      uEnvZenith → 地平 uEnvHorizon）+ 双层
 *                                      剪影楼体（带窗格抽签）+ 地面 + 地平雾
 *                                      霭带；场景无 PMREM envMap，反射必须
 *                                      在 shader 内算——任务书面记档）
 *      :79  inside=暗室底           → uInterior 室内底（自顶降下的遮帘
 *                                      uBlindColor × 逐格抽签）+ 点亮吊顶灯
 *                                      带（uLitColor 高斯带）
 *      :80  warm*exp(-sq((y-.78)/   → 点亮格灯带 exp(-((tz-0.78)/0.12)^2
 *            .021))                    （0.021 是该场景全屏尺度像素级条纹，
 *                                      米制格内 0.12 带宽读向档，记档偏差）
 *      :82  fresnel=.35+.48*pow(1- → Schlick：F = uF0 + (1−uF0)(1−cosθ)^5
 *            |dot(n,ray)|,2.)          （F0 由 uF0 逐卡定档——0.34–0.40）
 *      :83  mix(inside, reflection  → 反射着色向量 (.86,.96,1) → uCoatTint
 *            *vec3(.86,.96,1.), ...)   镀膜色（逐卡 sRGB hex）
 *      :84  uvp.y<.19 层间带        → 玻璃衬底层间带（与视窗同反射、F 权重
 *                                      × uBackingReflect）或不透明板材
 *                                      （uSpandrelAlbedo 受光 + 8% 弱反光），
 *                                      uSpandrelGlass 二选一
 *      :85  w=max(.52*fwidth(p),    → w = grad × mix(1.0, 0.3, smoothstep(5,12,
 *            vec2(.0003))             minPx))（grad = max(fwidth(uvM), 1e-6)，
 *                                     均匀控制流内先算、分支内不取导数——未定义
 *                                     行为规避）：线宽系数近景 1.0、随屏幕足迹
 *                                     平滑降到 0.3，与原式的 .52 固定系数不同，
 *                                     且无原式的 .0003 米制下限（下限由 grad 的
 *                                     1e-6 数值保护替代）
 *      :86-87 sealant .048/.055     → uSealHalf 密封胶缝（外圈）+ transom
 *      :88-93 bar .033/.037 金属    → uCapHalf 金属饰面（内圈）+ 视窗上沿横
 *            横竖梃 + lip 高光          梃 + 转角收边 uCorner（线处粗糙 0.35）
 *      :94  abs(p.x)<.045 转角      → uCorner 0.3m 收边带（按 |到棱距离| =
 *            缝                       halfU−|u| 判；half 来自 uHalfA/uHalfB）
 *      :95-96 coping 压顶高光带     → 不转译为 shader（压顶是实体几何件，
 *                                      走 solid 伴材金属档）
 *
 * 辐射标定（三轮根因修复——首轮玻璃白板的根因是：场景是曝光 5 的后处理
 * ACES，材质里把 sRGB→线性值直接当辐射用，经 ACES 后整体过曝白化）：
 *      显示域线性色必须经 ofToScene 反解成场景辐射再进 totalEmissiveRadiance
 *      （逐通道闭式解 + 两轮正向乘性修正，按本管线曝光）；材质内色调映射管线
 *      （缩略图——renderer.toneMapping 开、TONE_MAPPING define 在场）经
 *      toneMappingExposure 读曝光，探针/编辑器主链（后处理 ACES、渲染器色调
 *      映射关）走 uExposure = OFFICE_DISPLAY_EXPOSURE（= runtime/projectColor
 *      的 PROJECT_TONE_MAPPING_EXPOSURE 单源值 5——assets 层禁止 import
 *      runtime，常量在此复制，单测 import 两边断言相等）。
 *      已知近似（五轮 E7 实测记档）：ofToScene 对高亮度近白暖色往返有残差、
 *      出图偏白——点亮格实测（曝光 5，park-editor/docs/acceptance/
 *      office-buildings/tools/building-probe-r5-aces.mjs）：default
 *      0xffe2b0 往返 B +24.7 级（G +10.7）、dusk 0xffd08a 往返 B +44.4 级
 *      （G +22.1），R 均打满 255；中亮度暖色几乎精确（dusk 大堂暖光肩部
 *      ≈127/104/73 残差 ≤0.4 级），超量程合成色（大堂峰值线性 >1）由 0.995
 *      目标钳制主导。残差来自两轮逐通道乘性修正的收敛不足（R 饱和的高亮
 *      暖色上收敛很慢；目标色本身在 ACES 可达色域内——3×3 数值解往返残差
 *      为 0）：default 点亮格 B 残差 2 轮 +24.7 → 8 轮 +7.8 → 16 轮 +0.7
 *      级，dusk 点亮格 2 轮 +44.4 → 8 轮 +30.3 → 32 轮 +18.2 级。轮数定
 *      为 2 是每像素成本取舍（ofToScene 每像素多次调用）；lookdev 按实际
 *      出图定档——点亮格实际读向比调色板偏白，属既定观感，不追求调色板
 *      逐色精确。
 *
 * 逐板倾斜马赛克 + 逐板日光闪烁：玻璃区 metalness=1、反照率=镀膜 F0、粗糙度
 * uGlassRough（0.06），光照法线换成逐板扰动后的世界法线（normal_fragment_begin
 * 后覆写）——three 的 GGX 直接镜面给出真实日光方向的逐板闪烁，程序化环境
 * ofEnv(R) × 镀膜色 × Schlick F 进自发光（反射像独立于场景光——GLSL 即直接
 * 输出最终色）。
 *
 * 与原型的差异（产品化适配，逐项记档）：
 *      (a) 原型的 uDetail 按档降位已移除（四轮 A2——动机：查看器按「块到相机
 *          距离」切档（instancedPool DEFAULT_LEVEL_ENTER_DISTANCES 35/80 m，
 *          降档滞后 ×1.2 → 约 42/96 m），low 档占远景绝大多数画面，uDetail=0
 *          会在 mid→low 切档瞬间丢竖梃/遮帘/逐板马赛克，画面跳变；shader 内
 *          已有按屏幕足迹的连续淡出（varFade/detailFade、框料线宽连续展宽
 *          抗锯齿——淡出中覆盖率上升，锐线过渡为平均读向），分格细节全部交给
 *          它们——三档视觉连续）；uniform 声明与
 *          装配位一并删除，其余 GLSL 逐字不变。
 *      (b) 雨棚从幕墙组挪进 solid 金属组（构建器侧改动）——solid 片元分区为
 *          「水平面（|nObj.y| ≥ 0.5，含朝下的水平面）且 vOfPos.y ≥
 *          uRoofMinY−0.01 → 屋面砖格；其余 = 全部竖直面 + 低于最低屋面高的
 *          水平面（雨棚顶）→ 金属；高于最低屋面高的水平小面（桅杆帽等）落
 *          屋面分支（不足一个砖格，读向为单色屋面砖）」；幕墙片元删除 soffit
 *          逻辑（水平面一律按玻璃处理）；
 *      (c) 屋面砖格加强（v5-overviewB 屋面太素）：逐格明暗 0.84+0.32×hash、
 *          缝宽 0.03 m（半宽 0.015）缝处 ×0.6、6 m 低频斑驳 ±0.08；
 *      (d) 参数表 ENV/COMMON/CARDS/PODIUM 转带类型常量；uniform 全表挂
 *          userData（幕墙 OFFICE_FACADE_USER_DATA_KEY / solid
 *          OFFICE_SOLID_USER_DATA_KEY）；
 *      (e) 大堂门框不进 shader，走几何（构建器侧 B1–B4）；
 *      (f) solid 金属件（雨棚/压顶/翼板/桅杆）的环境反射取「无窗格平均」读向
 *          ofEnvCore(R, 0)：薄壁金属件上锐窗格成排点阵似噪点，按刷纹金属化开
 *          （剪影只剩墙面/平均窗色，方位向楼体色差与天空渐变保留）；ref 逐窗格
 *          0/1 抽签在 winDetail=0 时取 0.5（该哈希是逐窗格而非逐楼的——平均
 *          即取中值）。
 *      (g) 玻璃反射仍走锐窗格 ofEnv，入口按屏幕足迹抗锯齿（四轮 A1 定稿）：
 *          剪影窗格行距（R.y 每单位 64 行）或列距（近层剪影 30 楼/弧度 × 每楼
 *          5–8 窗 ≈ 195 列/弧度取中值）屏幕上不足约 2px 时退平均读向（远景 /
 *          掠射面不闪烁，近景逐像素与原型一致）；fwidth 在均匀控制流内取
 *          （ofEnv 只在 FACADE_MAIN 顶层块内调用；ofEnvCore 无导数指令，可在
 *          分支内调用——翼板画法 (h) 即在 if 分支内调用 ofEnvCore）。
 *      (h) 竖纹塔 low 档翼板画在立面（四轮 A3）：几何翼板 84 盒 ×12 = 1008
 *          三角形只有 mid/high 装得下，low 档（查看器 ≥96 m 远景）改由幕墙
 *          shader 按同一节距画翼板条带（反射式与 SOLID_MAIN 金属档同式、光照
 *          法线取未倾斜值），与几何翼板观感一致；节距/半宽常量
 *          OFFICE_RIBBED_TOWER_FIN_PAINT 在本文件定档——本文件禁止 import
 *          几何模块（材质源码随查看器 ZIP raw 闭包导出，几何模块不在闭包内，
 *          viewerZip「raw 传递 import 可解析」用例会破），按
 *          OFFICE_DISPLAY_EXPOSURE 先例「复制 + 单测互证」（单测 import 两侧
 *          断言相等，tests/unit/buildingAssets.test.ts）。
 *
 * Vertex 注入兼容 InstancedMesh（sceneReconciler 的 plant role 渲染路径）：
 * 对象空间立面坐标直接取 position/normal attribute（分格在对象空间定义，
 * 实例刚体变换下格线随动）；世界位置/法线按 USE_INSTANCING 乘 instanceMatrix
 * （three worldpos_vertex 写法手写；均匀缩放实例下法线 mat3 近似可接受
 * ——任务书面，本批为均匀体量盒、实例只平移/绕 Y 旋转）。
 *
 * 组成：每资产 2–3 材质 = 幕墙玻璃主材（同一工厂不同 uniforms 档）+ solid
 * 伴材（屋面砖格/金属双分区 shader）。不在工厂内注册 materialClock
 * （materialRegistry 统一注册，先例同型）；dispose() 幂等（重复调用不抛）。
 */
import * as THREE from 'three';
import type { ProceduralLevel } from '../types';
import {
  parseOfficeBandBlockPreset,
  parseOfficeGlassTowerPreset,
  parseOfficePodiumComplexPreset,
  parseOfficeRibbedTowerPreset,
  type OfficeBandBlockPresetId,
  type OfficeGlassTowerPresetId,
  type OfficePodiumComplexPresetId,
  type OfficeRibbedTowerPresetId,
} from './officePresets';

/** 材质束（与 materialRegistry.ArtifactMaterials 的 materials/dispose 两面同构）。 */
export interface OfficeMaterialBundle {
  materials: THREE.Material[];
  dispose(): void;
}

/** 幕墙 facade 材质 uniforms 在 userData 的挂载键（测试/取证消费面）。 */
export const OFFICE_FACADE_USER_DATA_KEY = 'officeFacade';

/** solid 伴材 uniforms 在 userData 的挂载键（三轮 d——测试/取证消费面）。 */
export const OFFICE_SOLID_USER_DATA_KEY = 'officeSolid';

/**
 * 显示基线曝光（assets 层复制——单源在 src/runtime/projectColor.ts 的
 * PROJECT_TONE_MAPPING_EXPOSURE = 5，assets 禁止 import runtime，由
 * tests/unit/buildingAssets.test.ts import 两边断言相等）。
 */
export const OFFICE_DISPLAY_EXPOSURE = 5;

// ── 共享 vertex 注入：对象空间分格坐标 + 世界空间位置/法线（原型逐字）──
const VERT_COMMON = `#include <common>
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;
const VERT_BEGIN = `#include <begin_vertex>
vOfPos = position;
vOfNormal = normal;
vec4 ofLocal = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  ofLocal = instanceMatrix * ofLocal;
  vOfWorldNormal = mat3(modelMatrix) * (mat3(instanceMatrix) * normal);
#else
  vOfWorldNormal = mat3(modelMatrix) * normal;
#endif
vOfWorldPos = (modelMatrix * ofLocal).xyz;`;

// ── 共享片元函数：哈希 / 程序化昼间环境 / 显示色→场景辐射（原型逐字；差异 (f)
//    环境函数加 winDetail 形参）──
const FRAG_FUNCS = `
float ofHash21(vec2 id) {
  uvec2 p = uvec2(ivec2(id));
  uint v = p.x * 1597334677u ^ p.y * 3812015801u ^ 1013904223u;
  v = (v ^ (v >> 16u)) * 2246822519u;
  return float(v ^ (v >> 13u)) * (1.0 / 4294967296.0);
}
float ofHash11(float p) {
  vec3 p3 = fract(vec3(p) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// 程序化昼间环境（世界方向 R）：天空渐变 + 远近两层城市剪影（带窗格）+ 地面 + 地平雾霭带。
// winDetail = 剪影窗格权重：1 = 锐窗格（玻璃反射）；0 = 窗格取平均读向（金属件按
// 刷纹金属读向——四轮打磨：雨棚/压顶/翼板等薄壁金属件上锐窗格成排点阵似噪点）。
// 平均覆盖率账目：x 向占空 = 过渡带 0.09×0.5×2 + 平顶 0.62 = 0.71，y 向 = 0.10×0.5
// ×2 + 0.40 = 0.50 → 精确平均 0.355；取 0.42 为 lookdev 实测调档值（比精确平均
// 略偏窗色、远景剪影更沉——记档偏差，主代理 lookdev 对照定档）。
vec3 ofEnvCore(vec3 R, float winDetail) {
  float y = R.y;
  vec3 col = mix(uEnvHorizon, uEnvZenith, pow(clamp(y, 0.0, 1.0), uEnvZenithPow));
  float az = atan(R.z, R.x);
  for (int k = 1; k >= 0; k--) {
    float fk = float(k);
    float fcol = az * (30.0 - 11.0 * fk) + 5.7 * fk;
    float id = floor(fcol);
    float h = ofHash11(id * 1.31 + 7.7 * fk);
    float roof = -(0.03 + 0.11 * h) * (1.0 + 1.5 * fk);
    if (y < roof) {
      vec2 facade = vec2(fract(fcol) * (5.0 + floor(h * 4.0)), y * 64.0);
      vec2 cell = fract(facade);
      float win = smoothstep(0.10, 0.19, cell.x) * (1.0 - smoothstep(0.81, 0.90, cell.x))
                * smoothstep(0.20, 0.30, cell.y) * (1.0 - smoothstep(0.70, 0.80, cell.y));
      win = mix(0.42, win, winDetail);
      vec3 wall = mix(uEnvWallA, uEnvWallB, ofHash11(id * 3.7 + 0.5 * fk));
      float ref = step(0.5, ofHash11(id * 9.1 + floor(facade.x) * 0.37 + floor(facade.y) * 0.11));
      ref = mix(0.5, ref, winDetail);
      vec3 winCol = mix(uEnvWindow, mix(uEnvHorizon, uEnvZenith, 0.35), ref);
      col = mix(mix(wall, winCol, win), uEnvHorizon, mix(0.18, 0.5, fk));
    }
  }
  col = mix(col, uEnvGround, smoothstep(-0.28, -0.62, y));
  col = mix(col, uEnvHorizon, 0.55 * exp(-abs(y) * 22.0));
  return col;
}
// 玻璃反射入口：剪影窗格按屏幕足迹抗锯齿——行距（R.y 每单位 64 行）或列距
// （近层剪影 30 楼/弧度 × 每楼 5–8 窗 = 150–240 列/弧度，取中值 195）屏幕上
// 不足约 2px 时退平均读向（远景 / 掠射面不闪烁；近景与原型一致）。fwidth 处于
// 均匀控制流（ofEnv 只在 FACADE_MAIN 顶层块内调用；无导数的 ofEnvCore 可进分支）。
// 已知近似（五轮记档）：az = atan(R.z, R.x) 在 ±π 切变处 fwidth(az) ≈ 2π，跨
// 切变的 1–2 列像素 colPx 归零、winDetail 退 0（平均读向）——环境柱面参数化
// 固有、原型同式，视觉影响可忽略。
vec3 ofEnv(vec3 R) {
  float rowPx = 1.0 / max(64.0 * fwidth(R.y), 1e-6);
  float az = atan(R.z, R.x);
  float colPx = 1.0 / max(195.0 * fwidth(az), 1e-6);
  return ofEnvCore(R, smoothstep(0.75, 2.0, min(rowPx, colPx)));
}
vec3 ofFit(vec3 v) {
  return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
}
vec3 ofFitInv(vec3 y) {
  const float a = 0.0245786;
  const float b = 0.983729;
  const float c = 0.432951;
  const float d = 0.238081;
  vec3 A = max(1.0 - y * b, vec3(1e-4));
  vec3 yc = y * c - a;
  return max((yc + sqrt(max(yc * yc + 4.0 * A * y * d, 0.0))) / (2.0 * A), 0.0);
}
const mat3 OF_ACES_IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
const mat3 OF_ACES_OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
// 显示线性色 → 场景辐射：按本管线曝光反解 ACES（逐通道闭式解 + 两轮正向乘性修正）。
vec3 ofToScene(vec3 d) {
#ifdef TONE_MAPPING
  float ofExposure = toneMappingExposure;
#else
  float ofExposure = uExposure;
#endif
  vec3 target = clamp(d, 0.0, 0.995);
  vec3 r = ofFitInv(target) * (0.6 / ofExposure);
  for (int i = 0; i < 2; i++) {
    vec3 f = clamp(OF_ACES_OUT * ofFit(OF_ACES_IN * r * (ofExposure / 0.6)), 0.0, 1.0);
    r *= clamp((target + 1e-4) / (f + 1e-4), 0.25, 4.0);
  }
  return r;
}`;

const ENV_UNIFORMS = `
uniform vec3 uEnvZenith;
uniform vec3 uEnvHorizon;
uniform vec3 uEnvWallA;
uniform vec3 uEnvWallB;
uniform vec3 uEnvWindow;
uniform vec3 uEnvGround;
uniform float uEnvZenithPow;
uniform float uExposure;`;

// ── 幕墙材质片元（原型逐字；差异 (b)：删 soffit 段——雨棚归 solid 组；四轮
//    差异 (a)：uDetail 删除——分格细节交给屏幕足迹淡出；(h)：翼板画立面六
//    uniforms，仅竖纹塔 low 档 uFinPaint=1）──
const FACADE_UNIFORMS = `
uniform vec2 uPanel;
uniform float uGlassLo;
uniform float uGlassHi;
uniform float uLobbyHeight;
uniform float uF0;
uniform vec3 uCoatTint;
uniform vec3 uInterior;
uniform vec3 uBlindColor;
uniform float uBlindRate;
uniform vec3 uLitColor;
uniform float uLitRate;
uniform float uLitBoost;
uniform vec3 uBacking;
uniform float uSpandrelGlass;
uniform vec3 uSpandrelAlbedo;
uniform float uSpandrelRough;
uniform vec3 uSealColor;
uniform vec3 uCapColor;
uniform vec2 uSealHalf;
uniform vec2 uCapHalf;
uniform float uCorner;
uniform float uHalfA;
uniform float uHalfB;
uniform float uTiltAmp;
uniform float uPanelVar;
uniform float uLobbyGlow;
uniform float uLobbyF;
uniform float uBackingReflect;
uniform float uGlassRough;
uniform float uFinPaint;
uniform vec3 uFinSolid;
uniform float uFinSpecRough;
uniform float uFinEnvRough;
uniform float uFinPitch;
uniform float uFinHalfWidth;
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;

const FACADE_MAIN = `#include <color_fragment>
vec3 ofEmiss = vec3(0.0);
vec3 ofNormalW = vec3(0.0, 1.0, 0.0);
float ofRough = -1.0;
float ofMetal = -1.0;
{
  vec3 nObj = vOfNormal;
  float horizontal = step(0.5, abs(nObj.y));
  float vert = 1.0 - horizontal;
  vec2 uvM = mix(
    mix(vec2(vOfPos.x, vOfPos.y), vec2(vOfPos.z, vOfPos.y), step(0.5, abs(nObj.x))),
    vOfPos.xz, horizontal);
  vec2 grad = max(fwidth(uvM), vec2(1e-6));
  float minPx = min(uPanel.x / grad.x, uPanel.y / grad.y);
  vec2 cellUv = uvM / uPanel;
  vec2 cellIdx = floor(cellUv);
  vec2 uvp = fract(cellUv);
  float seed = ofHash21(cellIdx);
  float seed2 = ofHash21(cellIdx + 71.0);
  float yFloor = mod(uvM.y, uPanel.y);
  // 区带（屏幕导数抗锯齿）：视窗 / 层间带 / 大堂。
  float lo = smoothstep(uGlassLo - grad.y, uGlassLo + grad.y, yFloor);
  float hi = smoothstep(uGlassHi - grad.y, uGlassHi + grad.y, yFloor);
  float inGlass = lo * (1.0 - hi) * vert;
  float hasLobby = step(0.5, uLobbyHeight);
  float lobby = vert * hasLobby * (1.0 - smoothstep(uLobbyHeight - grad.y, uLobbyHeight + grad.y, uvM.y));
  inGlass = max(inGlass, lobby);
  float tz = clamp((yFloor - uGlassLo) / max(uGlassHi - uGlassLo, 1e-3), 0.0, 1.0);
  float varFade = smoothstep(2.0, 6.0, minPx);
  // ── 室内：暗底（近窗顶吊顶略亮）+ 遮帘（自顶降下）+ 点亮吊顶灯带 ──
  vec3 interiorBase = uInterior * (0.75 + 0.6 * smoothstep(0.55, 0.95, tz));
  float lit = step(seed, uLitRate);
  float litBand = exp(-pow((tz - 0.78) / 0.12, 2.0));
  float blindOn = step(seed2, uBlindRate) * (1.0 - lit);
  float blindDepth = mix(0.12, 0.85, fract(seed2 * 13.7));
  float blind = blindOn * step(tz, 1.0 - blindDepth);
  vec3 interiorVar = mix(interiorBase, uBlindColor, blind);
  interiorVar = mix(interiorVar, uLitColor * uLitBoost * (0.3 + 0.7 * litBand), lit * (1.0 - blind));
  vec3 interior = mix(interiorBase, interiorVar, varFade);
  // 大堂：通高玻璃——更暗的进深 + 吊顶暖光带。
  float lobbyCeil = exp(-pow((uvM.y - (uLobbyHeight - 0.8)) / 0.45, 2.0));
  vec3 lobbyIn = uInterior * 0.3 + vec3(0.012, 0.008, 0.005) + uLitColor * uLobbyGlow * (0.12 + 0.88 * lobbyCeil);
  interior = mix(interior, lobbyIn, lobby);
  // 水平面一律按玻璃处理（三轮差异 (b)：雨棚已挪进 solid 组——原型 soffit
  // 分支删除，幕墙组内不再有朝下水平面档）。
  // ── 反射：逐板倾斜（远距淡出）→ 程序化环境 × 镀膜色 × Fresnel ──
  vec3 N = normalize(vOfWorldNormal);
  vec3 V = normalize(cameraPosition - vOfWorldPos);
  vec3 tU;
  vec3 tV;
  if (horizontal > 0.5) {
    tU = vec3(1.0, 0.0, 0.0);
    tV = vec3(0.0, 0.0, 1.0);
  } else {
    tU = normalize(cross(vec3(0.0, 1.0, 0.0), N));
    tV = vec3(0.0, 1.0, 0.0);
  }
  float detailFade = smoothstep(4.0, 10.0, minPx);
  vec2 tilt = (vec2(seed, seed2) - 0.5) * uTiltAmp * detailFade * (1.0 - lobby);
  vec3 Np = normalize(N + tU * tilt.x + tV * tilt.y);
  vec3 R = reflect(-V, Np);
  float cosT = clamp(dot(Np, V), 0.0, 1.0);
  float F = uF0 + (1.0 - uF0) * pow(1.0 - cosT, 5.0);
  vec3 refl = ofEnv(R) * uCoatTint * (1.0 + (seed - 0.5) * uPanelVar * detailFade);
  float Fl = mix(F, uLobbyF, lobby);
  vec3 glassCol = mix(interior, refl, Fl);
  // ── 层间带：玻璃衬底（反射式，与视窗同反射）或不透明板材（受光 + 弱反光）──
  vec3 spandGlass = mix(uBacking, refl * uBackingReflect, F);
  // 权重：视窗玻璃 / 玻璃层间带 / 不透明板材（雨棚已归 solid——无 soffit 权重）。
  float wGlass = inGlass;
  float wSG = (1.0 - inGlass) * uSpandrelGlass;
  float wSM = (1.0 - inGlass) * (1.0 - uSpandrelGlass);
  vec3 selfCol = glassCol * wGlass + spandGlass * wSG + refl * 0.08 * wSM;
  vec3 litAlbedo = mix(uCoatTint * uF0, uSpandrelAlbedo, wSM);
  float litMetal = 1.0 - wSM;
  float rough = mix(uGlassRough, uSpandrelRough, wSM);
  // ── 框料缝：密封胶缝（外）+ 金属饰面（内）+ 视窗上沿横梃 + 转角收边 ──
  // （四轮 A2：原 uDetail > 0.5 守卫删除——线宽 w 随屏幕足迹的连续展宽（淡出
  // 中覆盖率上升，锐线过渡为平均读向）本身就是连续淡出，无条件执行。）
  vec2 edgeM = min(uvp, 1.0 - uvp) * uPanel;
  vec2 w = grad * mix(1.0, 0.3, smoothstep(5.0, 12.0, minPx));
  vec2 sealHalf = uSealHalf + lobby * 0.03;
  vec2 capHalf = uCapHalf + lobby * 0.03;
  vec2 seal = 1.0 - smoothstep(sealHalf - w, sealHalf + w, edgeM);
  vec2 cap = 1.0 - smoothstep(capHalf - w, capHalf + w, edgeM);
  float sealM = max(seal.x, seal.y);
  float capM = max(cap.x, cap.y);
  float transom = (1.0 - smoothstep(capHalf.y - w.y, capHalf.y + w.y, abs(yFloor - uGlassLo))) * vert * (1.0 - lobby);
  capM = max(capM, transom);
  float halfSpan = mix(uHalfA, uHalfB, step(0.5, abs(nObj.x)));
  float trim = 1.0 - smoothstep(uCorner - w.x, uCorner + w.x, halfSpan - abs(uvM.x));
  trim *= vert * step(0.001, uCorner);
  float lineM = max(max(sealM, capM), trim);
  vec3 lineCol = mix(mix(uSealColor, uCapColor, capM), uCapColor, trim);
  selfCol = mix(selfCol, lineCol, lineM);
  litAlbedo = mix(litAlbedo, lineCol, lineM);
  litMetal = mix(litMetal, 1.0, lineM);
  rough = mix(rough, 0.35, lineM);
  // 竖向翼板画在立面（竖纹塔 low 档，四轮 A3——几何翼板 1008 三角形只装
  // mid/high）：位置 = 构建器 evenPositions（中心在 ±(k+0.5)×节距），大堂段
  // 断开；反射式与 SOLID_MAIN 金属档同式（未倾斜法线 N 的反射；ofEnvCore
  // 无导数指令，可在本分支内调用）。
  float fin = 0.0;
  if (uFinPaint > 0.5) {
    float finD = abs(fract(uvM.x / uFinPitch) - 0.5) * uFinPitch;
    float finW = grad.x;
    fin = (1.0 - smoothstep(uFinHalfWidth - finW, uFinHalfWidth + finW, finD)) * vert * step(uLobbyHeight, uvM.y);
    vec3 finR = reflect(-V, N);
    vec3 finHemi = mix(uEnvGround, mix(uEnvHorizon, uEnvZenith, 0.4), clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
    vec3 finRad = mix(ofEnvCore(finR, 0.0), finHemi, uFinEnvRough);
    selfCol = mix(selfCol, finRad * uFinSolid, fin);
    litAlbedo = mix(litAlbedo, uFinSolid, fin);
    litMetal = mix(litMetal, 1.0, fin);
    rough = mix(rough, uFinSpecRough, fin);
  }
  ofEmiss = ofToScene(selfCol);
  diffuseColor.rgb = litAlbedo;
  ofRough = rough;
  ofMetal = litMetal;
  // 翼板条带处光照法线取未倾斜值（画出来的翼板不参与逐板日光闪烁）。
  ofNormalW = mix(Np, N, fin);
}`;

const FACADE_TAIL = [`
#include <roughnessmap_fragment>
if (ofRough >= 0.0) roughnessFactor = ofRough;`, `
#include <metalnessmap_fragment>
if (ofMetal >= 0.0) metalnessFactor = ofMetal;`, `
#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(ofNormalW, 0.0)).xyz);`, `
#include <emissivemap_fragment>
totalEmissiveRadiance += ofEmiss;`];

// ── solid 伴材片元：屋面砖格（|nObj.y| ≥ 0.5 的水平面且不低于最低屋面高——
//    含桅杆帽等高处水平小面）或金属（全部竖直面 + 低于最低屋面高的水平面 =
//    雨棚顶——三轮差异 (b) 分区）──
const SOLID_UNIFORMS = `
uniform vec3 uSolidF0;
uniform float uSolidSpecRough;
uniform float uSolidEnvRough;
uniform vec3 uRoofAlbedo;
uniform float uRoofCell;
uniform float uRoofMinY;
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;

const SOLID_MAIN = `#include <color_fragment>
vec3 ofEmiss = vec3(0.0);
float ofRough = -1.0;
float ofMetal = -1.0;
{
  vec3 nObj = vOfNormal;
  float horizontal = step(0.5, abs(nObj.y));
  // 三轮差异 (b)：屋面砖格 = 水平面（|nObj.y| ≥ 0.5，含朝下）且不低于本资产
  // 最低屋面板顶面；其余 = 全部竖直面 + 低于最低屋面高的水平面（雨棚顶）=
  // 金属；高于最低屋面高的水平小面（桅杆帽等）落屋面分支（不足一个砖格，
  // 读向为单色屋面砖）。
  float roof = horizontal * step(uRoofMinY - 0.01, vOfPos.y);
  // 导数须在均匀控制流内取（FACADE_MAIN 的 grad 同例）：屋面砖格缝宽抗锯齿的
  // 梯度先于分支求值。
  vec2 g = max(fwidth(vOfPos.xz), vec2(1e-6));
  if (roof > 0.5) {
    vec2 p = vOfPos.xz;
    vec2 cell = floor(p / uRoofCell);
    vec2 f = fract(p / uRoofCell);
    vec2 dj = min(f, 1.0 - f) * uRoofCell;
    // 三轮差异 (c)：缝宽 0.03 m（半宽 0.015）、缝处 ×0.6、逐格明暗加强、
    // 6 m 低频斑驳（v5-overviewB 屋面太素）。
    float jx = 1.0 - smoothstep(0.015 - g.x, 0.015 + g.x, dj.x);
    float jy = 1.0 - smoothstep(0.015 - g.y, 0.015 + g.y, dj.y);
    float joint = max(jx, jy);
    float shade = 0.84 + 0.32 * ofHash21(cell);
    float mottle = 1.0 + (ofHash21(floor(p / 6.0) + 0.5) - 0.5) * 0.16;
    diffuseColor.rgb = uRoofAlbedo * shade * mottle * (1.0 - 0.4 * joint);
    ofRough = 0.85;
    ofMetal = 0.0;
  } else {
    vec3 N = normalize(vOfWorldNormal);
    vec3 V = normalize(cameraPosition - vOfWorldPos);
    vec3 R = reflect(-V, N);
    vec3 hemi = mix(uEnvGround, mix(uEnvHorizon, uEnvZenith, 0.4), clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
    // 四轮打磨：金属件取「无窗格」环境读向（剪影楼体只剩墙面/平均窗色——刷纹金属）。
    vec3 rad = mix(ofEnvCore(R, 0.0), hemi, uSolidEnvRough);
    ofEmiss = ofToScene(rad * uSolidF0);
    diffuseColor.rgb = uSolidF0;
    ofRough = uSolidSpecRough;
    ofMetal = 1.0;
  }
}`;

// ── 默认设计参数（全部显示域 sRGB；调参改这里——原型参数表转带类型常量）──

/** 程序化昼间环境（ofEnv 取色——显示域 sRGB hex / 无量纲指数）。 */
const ENV = {
  /** 天顶色。 */
  zenith: 0x3a6fc4,
  /** 地平色（远景剪影混色基）。 */
  horizon: 0xb9cbe0,
  /** 近层剪影墙面色 A。 */
  wallA: 0x8f9bab,
  /** 近层剪影墙面色 B。 */
  wallB: 0xb4bdc8,
  /** 剪影窗格暗玻璃色。 */
  window: 0x4f5f73,
  /** 地面反射色。 */
  ground: 0x7d7f7a,
  /** 天空渐变指数（pow(clamp(R.y))）。 */
  zenithPow: 0.55,
} as const;

/** 全卡共享默认值（显示域 sRGB hex / 米 / 无量纲——卡表只覆盖要改的字段）。 */
const COMMON = {
  /** 显示基线曝光（= OFFICE_DISPLAY_EXPOSURE，单源见文件头辐射标定段）。 */
  exposure: OFFICE_DISPLAY_EXPOSURE,
  /** 密封胶缝半宽 [竖, 横]（米）。 */
  sealHalf: [0.045, 0.05],
  /** 金属饰面半宽 [竖, 横]（米）。 */
  capHalf: [0.026, 0.03],
  /** 密封胶缝色。 */
  seal: 0x14171a,
  /** 金属饰面色（框料/横梃）。 */
  cap: 0x2b3036,
  /** 逐板倾斜幅值（rad 上限——哈希抽签 ±amp/2）。 */
  tiltAmp: 0.07,
  /** 逐板反射明度抖动（±panelVar/2）。 */
  panelVar: 0.2,
  /** 大堂吊顶暖光增益。 */
  lobbyGlow: 0.6,
  /** 大堂段 Fresnel 权重（通高玻璃压低反射）。 */
  lobbyF: 0.12,
  /** 玻璃衬底层间带的反射保留率。 */
  backingReflect: 0.82,
  /** 玻璃区 GGX 粗糙度（逐板日光闪烁的展宽）。 */
  glassRough: 0.06,
  /** 室内遮帘色。 */
  blind: 0xa8a49c,
  /** 遮帘格率。 */
  blindRate: 0.3,
  /** 点亮格灯色。 */
  lit: 0xffe2b0,
  /** 点亮格率。 */
  litRate: 0.05,
  /** 点亮格亮度倍率。 */
  litBoost: 1.0,
  /** 室内暗底色。 */
  interior: 0x2a3138,
  /** 玻璃镀膜 Schlick F0。 */
  f0: 0.40,
  /** 层间带形态开关：1 = 玻璃衬底（反射式）/ 0 = 不透明板材。 */
  spandrelGlass: 1,
  /** 玻璃衬底层间带底色（不透明板材卡的板材色缺省也用它）。 */
  backing: 0x15181c,
  /** 屋面砖格基色。 */
  roof: 0x9a9a96,
  /** 屋面砖格 cell（米）。 */
  roofCell: 1.2,
  /** 金属件 GGX 粗糙度。 */
  solidSpecRough: 0.45,
  /** 金属件环境反射混入 hemi 的比率（粗糙金属柔化）。 */
  solidEnvRough: 0.5,
} as const;

/** 单卡覆盖（缺省字段回落 COMMON——原型 Object.assign({}, COMMON, card) 同构）。 */
interface OfficeCardOverride {
  /** 镀膜反射色（全卡必填）。 */
  coat: number;
  /** 金属件 F0（solid 材质反照率——全卡必填）。 */
  solid: number;
  /** 玻璃 Schlick F0。 */
  f0?: number;
  /** 金属饰面色。 */
  cap?: number;
  /** 密封胶缝色。 */
  seal?: number;
  /** 层间带底色。 */
  backing?: number;
  /** 遮帘色。 */
  blind?: number;
  /** 遮帘格率。 */
  blindRate?: number;
  /** 点亮格灯色。 */
  lit?: number;
  /** 点亮格率。 */
  litRate?: number;
  /** 点亮格亮度倍率。 */
  litBoost?: number;
  /** 大堂吊顶暖光增益。 */
  lobbyGlow?: number;
  /** 大堂段 Fresnel 权重。 */
  lobbyF?: number;
  /** 层间带形态：1 = 玻璃衬底 / 0 = 不透明板材。 */
  spandrelGlass?: number;
  /** 不透明板材色（缺省回落 backing）。 */
  spandrelAlbedo?: number;
}

/**
 * 逐卡覆盖表（键 = 'asset_<资产>:<卡>'；coat = 镀膜反射色；solid = 金属件
 * F0；spandrelAlbedo = 不透明层间带反照率——原型 CARDS 表原样）。
 */
const CARDS: Record<string, OfficeCardOverride> = {
  'asset_office_glass_tower:default': { coat: 0xe6eef8, solid: 0x565b62 },
  'asset_office_glass_tower:smoke': { coat: 0xb2b6bc, f0: 0.34, cap: 0x1c1f22, backing: 0x101215, blind: 0x8c8a86, solid: 0x4a4e54 },
  'asset_office_glass_tower:dusk': { coat: 0xdce6f2, solid: 0x565b62, litRate: 0.55, litBoost: 2.2, lit: 0xffd08a, blindRate: 0.12, lobbyGlow: 1.6, lobbyF: 0.22 },
  'asset_office_ribbed_tower:default': { coat: 0xeef2f6, cap: 0xb9c0c7, seal: 0x3a3f45, solid: 0xd4d8dc },
  'asset_office_ribbed_tower:champagne': { coat: 0xe4ecf2, cap: 0xc9b07a, seal: 0x3d3628, solid: 0xd3b274 },
  'asset_office_band_block:default': { coat: 0xdfe8ee, spandrelGlass: 0, spandrelAlbedo: 0xb9b2a6, cap: 0x8d9297, seal: 0x3a3e42, solid: 0x8d8a84, litRate: 0.06 },
  'asset_office_band_block:white': { coat: 0xe4edf2, spandrelGlass: 0, spandrelAlbedo: 0xe2e2dd, cap: 0xa9aeb2, seal: 0x55595d, solid: 0xb5b3ad, litRate: 0.06 },
  'asset_office_podium_complex:default': { coat: 0xe6eef8, solid: 0x55595e, litRate: 0.06 },
  'asset_office_podium_complex:grey': { coat: 0xd2d8dd, f0: 0.37, cap: 0x2a2d31, backing: 0x202327, solid: 0x4c5055, litRate: 0.06 },
};

/** 裙楼综合体裙楼段（1 号材质）覆盖：石材层间带 + 玻璃带（原型 PODIUM 表原样；叠加在卡值上）。 */
const PODIUM: Record<OfficePodiumComplexPresetId, Omit<OfficeCardOverride, 'coat' | 'solid'>> = {
  default: { spandrelGlass: 0, spandrelAlbedo: 0xd2c2a2, cap: 0x5c5148, seal: 0x3a332c, blindRate: 0.2, litRate: 0.08 },
  grey: { spandrelGlass: 0, spandrelAlbedo: 0xa8aeb3, cap: 0x60666c, seal: 0x3a3e42, blindRate: 0.2, litRate: 0.08 },
};

/** 分格几何档（米）——同一 facade 工厂的 mode 差异全在 uniforms。 */
const FACADE_PANELS = {
  /** 单元式：板宽 1.5 × 层高 4.2，玻璃可见段 2.7 + 层间带 1.5（带在层底部）。 */
  unitized: { panel: [1.5, 4.2] as const, glassLo: 1.5, glassHi: 4.2 },
  /** 横带式：窗台 0.9 + 玻璃带 2.1（4.05 层周期），带内竖分格 1.2。 */
  band: { panel: [1.2, 4.05] as const, glassLo: 0.9, glassHi: 3.0 },
  /** 裙楼：5.0 层周期，玻璃带 [2.2, 4.2)，余为石材层间带。 */
  podium: { panel: [1.5, 5.0] as const, glassLo: 2.2, glassHi: 4.2 },
} as const;

/** 幕墙立面分区档（分格 + 大堂段 + 立面半宽——X/Z 向；podium 塔身/裙楼双档）。 */
interface OfficeFacadeZone {
  /** 立面样式描述名（五轮 A2 起不再参与程序缓存键——键只按幕墙/solid 变体收敛，见 FACADE_PROGRAM_CACHE_KEY）。 */
  style: string;
  panel: readonly [number, number];
  glassLo: number;
  glassHi: number;
  /** 大堂段高度（0 = 无大堂段）。 */
  lobbyHeight: number;
  /** X/Z 向立面半宽（转角收边到棱距离用）。 */
  halfA: number;
  halfB: number;
  /** 翼板画立面标识（四轮 A3，仅竖纹塔）：low 档 uFinPaint=1，其余组合 0。 */
  finPaint?: boolean;
}

/**
 * 竖纹塔 low 档翼板画法常量（四轮 A3）：画在立面的翼板条带节距/半宽，与
 * officeRibbedTower.OFFICE_RIBBED_TOWER_FIN 同值。本文件禁止 import 几何模块
 * （材质源码随查看器 ZIP raw 闭包导出、几何模块不在闭包内——viewerZip
 * 「raw 传递 import 可解析」用例会破），按 OFFICE_DISPLAY_EXPOSURE 先例
 * 「复制 + 单测互证」。实际节距 = 立面长 / round(长/spacing)：±Z 面 36/24、
 * ±X 面 (28−1)/18 均恰为 1.5；翼板中心在 ±(k+0.5)×节距（shader 侧
 * fract(uvM.x/pitch) = 0.5 网格与 evenPositions 同构）。
 */
export const OFFICE_RIBBED_TOWER_FIN_PAINT = { pitch: 1.5, halfWidth: 0.225 } as const;

/** solid 材质的 uRoofMinY（每资产 = 最低屋面板顶面高——构建器 roof slab 顶）。 */
const ROOF_MIN_Y = {
  glassTower: 98.65,
  ribbedTower: 105.25,
  bandBlock: 45.25,
  podiumComplex: 20.25,
} as const;

// ── uniform 装配（原型 install() 的装配表——全表挂 userData）──

type OfficeUniforms = Record<string, { value: unknown }>;

/** 单卡 + 裙楼覆盖合成后的消费值（全部已回落 COMMON 缺省）。 */
interface OfficeResolvedCard {
  coat: number;
  solid: number;
  f0: number;
  cap: number;
  seal: number;
  backing: number;
  blind: number;
  blindRate: number;
  lit: number;
  litRate: number;
  litBoost: number;
  lobbyGlow: number;
  lobbyF: number;
  spandrelGlass: number;
  spandrelAlbedo: number;
}

function resolveCard(card: OfficeCardOverride): OfficeResolvedCard {
  return {
    coat: card.coat,
    solid: card.solid,
    f0: card.f0 ?? COMMON.f0,
    cap: card.cap ?? COMMON.cap,
    seal: card.seal ?? COMMON.seal,
    backing: card.backing ?? COMMON.backing,
    blind: card.blind ?? COMMON.blind,
    blindRate: card.blindRate ?? COMMON.blindRate,
    lit: card.lit ?? COMMON.lit,
    litRate: card.litRate ?? COMMON.litRate,
    litBoost: card.litBoost ?? COMMON.litBoost,
    lobbyGlow: card.lobbyGlow ?? COMMON.lobbyGlow,
    lobbyF: card.lobbyF ?? COMMON.lobbyF,
    spandrelGlass: card.spandrelGlass ?? COMMON.spandrelGlass,
    // 板材色缺省回落 backing（原型 uSpandrelAlbedo 装配式原样）。
    spandrelAlbedo: card.spandrelAlbedo ?? card.backing ?? COMMON.backing,
  };
}

function cardOf(assetId: string, preset: string): OfficeCardOverride {
  const key = `${assetId}:${preset}`;
  const card = CARDS[key];
  if (!card) throw new Error(`officeMaterials 缺卡表条目：${key}`);
  return card;
}


/** 程序化昼间环境 uniforms（两类材质共享同引用集合的复制——每材质独立实例）。 */
function buildEnvUniforms(): OfficeUniforms {
  return {
    uEnvZenith: { value: new THREE.Color(ENV.zenith) },
    uEnvHorizon: { value: new THREE.Color(ENV.horizon) },
    uEnvWallA: { value: new THREE.Color(ENV.wallA) },
    uEnvWallB: { value: new THREE.Color(ENV.wallB) },
    uEnvWindow: { value: new THREE.Color(ENV.window) },
    uEnvGround: { value: new THREE.Color(ENV.ground) },
    uEnvZenithPow: { value: ENV.zenithPow },
    uExposure: { value: COMMON.exposure },
  };
}

/** 幕墙材质全表 uniforms（分区档 + 卡值 + 环境；四轮 A3：竖纹塔 low 档翼板画立面）。 */
function buildFacadeUniforms(
  zone: OfficeFacadeZone,
  resolved: OfficeResolvedCard,
  level: ProceduralLevel,
): OfficeUniforms {
  // 翼板画在立面只作用竖纹塔 low 档（几何翼板 1008 三角形只装 mid/high——查看器
  // ≥96 m 远景由 shader 条带接管）；其余全部 style×preset×level 组合 uFinPaint=0。
  const finPaint = (zone.finPaint ?? false) && level === 'low';
  return {
    ...buildEnvUniforms(),
    uPanel: { value: new THREE.Vector2(zone.panel[0], zone.panel[1]) },
    uGlassLo: { value: zone.glassLo },
    uGlassHi: { value: zone.glassHi },
    uLobbyHeight: { value: zone.lobbyHeight },
    uHalfA: { value: zone.halfA },
    uHalfB: { value: zone.halfB },
    uF0: { value: resolved.f0 },
    uCoatTint: { value: new THREE.Color(resolved.coat) },
    uInterior: { value: new THREE.Color(COMMON.interior) },
    uBlindColor: { value: new THREE.Color(resolved.blind) },
    uBlindRate: { value: resolved.blindRate },
    uLitColor: { value: new THREE.Color(resolved.lit) },
    uLitRate: { value: resolved.litRate },
    uLitBoost: { value: resolved.litBoost },
    uBacking: { value: new THREE.Color(resolved.backing) },
    uSpandrelGlass: { value: resolved.spandrelGlass },
    uSpandrelAlbedo: { value: new THREE.Color(resolved.spandrelAlbedo) },
    uSpandrelRough: { value: 0.5 },
    uSealColor: { value: new THREE.Color(resolved.seal) },
    uCapColor: { value: new THREE.Color(resolved.cap) },
    uSealHalf: { value: new THREE.Vector2(COMMON.sealHalf[0], COMMON.sealHalf[1]) },
    uCapHalf: { value: new THREE.Vector2(COMMON.capHalf[0], COMMON.capHalf[1]) },
    uCorner: { value: 0.3 },
    uTiltAmp: { value: COMMON.tiltAmp },
    uPanelVar: { value: COMMON.panelVar },
    uLobbyGlow: { value: resolved.lobbyGlow },
    uLobbyF: { value: resolved.lobbyF },
    uBackingReflect: { value: COMMON.backingReflect },
    uGlassRough: { value: COMMON.glassRough },
    // 翼板画立面（四轮 A3）：金属读向档随卡 solid 色 / solid 共享粗糙度（与
    // SOLID_MAIN 金属件同一读向），节距/半宽装配自 FIN_PAINT 常量（单测与
    // officeRibbedTower.OFFICE_RIBBED_TOWER_FIN 互证）。
    uFinPaint: { value: finPaint ? 1 : 0 },
    uFinSolid: { value: new THREE.Color(resolved.solid) },
    uFinSpecRough: { value: COMMON.solidSpecRough },
    uFinEnvRough: { value: COMMON.solidEnvRough },
    uFinPitch: { value: OFFICE_RIBBED_TOWER_FIN_PAINT.pitch },
    uFinHalfWidth: { value: OFFICE_RIBBED_TOWER_FIN_PAINT.halfWidth },
  };
}

/** solid 材质全表 uniforms（金属件 + 屋面砖格 + 环境）。 */
function buildSolidUniforms(resolved: OfficeResolvedCard, roofMinY: number): OfficeUniforms {
  return {
    ...buildEnvUniforms(),
    uSolidF0: { value: new THREE.Color(resolved.solid) },
    uSolidSpecRough: { value: COMMON.solidSpecRough },
    uSolidEnvRough: { value: COMMON.solidEnvRough },
    uRoofAlbedo: { value: new THREE.Color(COMMON.roof) },
    uRoofCell: { value: COMMON.roofCell },
    uRoofMinY: { value: roofMinY },
  };
}

/**
 * onBeforeCompile 注入（原型 patch() 同型：uniforms 同引用进 shader、vertex
 * 两段 + fragment 四段替换；solid 不替换 normal_fragment_begin——无 ofNormalW，
 * 只幕墙材质扰动光照法线）。
 */
function injectOfficeShader(
  material: THREE.MeshStandardMaterial,
  uniforms: OfficeUniforms,
  isFacade: boolean,
): void {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', VERT_COMMON);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', VERT_BEGIN);
    const uniformsBlock = isFacade ? FACADE_UNIFORMS : SOLID_UNIFORMS;
    const main = isFacade ? FACADE_MAIN : SOLID_MAIN;
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <common>',
      `#include <common>\n${uniformsBlock}\n${ENV_UNIFORMS}\n${FRAG_FUNCS}`,
    );
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', main);
    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', FACADE_TAIL[0]);
    shader.fragmentShader = shader.fragmentShader.replace('#include <metalnessmap_fragment>', FACADE_TAIL[1]);
    if (isFacade) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', FACADE_TAIL[2]);
    }
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', FACADE_TAIL[3]);
  };
}

/** 幕墙材质基座（shader 全量覆写 diffuse/rough/metal/emissive——基座近中性）。 */
function createOfficeFacadeMaterial(
  uniforms: OfficeUniforms,
  cacheKey: string,
): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  material.userData[OFFICE_FACADE_USER_DATA_KEY] = uniforms;
  injectOfficeShader(material, uniforms, true);
  material.customProgramCacheKey = () => cacheKey;
  return material;
}

/** solid 伴材基座（屋面砖格/金属双分区 shader 全量覆写——基座近中性）。 */
function createOfficeSolidMaterial(
  uniforms: OfficeUniforms,
  cacheKey: string,
): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
  material.userData[OFFICE_SOLID_USER_DATA_KEY] = uniforms;
  injectOfficeShader(material, uniforms, false);
  material.customProgramCacheKey = () => cacheKey;
  return material;
}

/** 束装配参数：资产 id（CARDS 键前段）+ 立面分区档序列 + solid 样式名（仅描述——缓存键不编码它，见 SOLID_PROGRAM_CACHE_KEY）+ 屋面高度 + 裙楼覆盖位。 */
interface OfficeBundleParams {
  level: ProceduralLevel;
  preset: string;
  /** 资产 id（CARDS 键 = `${assetId}:${preset}`）。 */
  assetId: string;
  facades: readonly OfficeFacadeZone[];
  /** 裙楼覆盖作用的 facade 下标（缺省无——podium 综合体传 1）。 */
  podiumFacadeIndex?: number;
  /** solid 样式描述名（五轮 A2 起不再参与程序缓存键）。 */
  solidStyle: string;
  roofMinY: number;
}

// 程序缓存键（五轮 A2）：注入后的 GLSL 只有「幕墙 / solid」两种逐字不同的变体
// （injectOfficeShader 的唯一分支是 isFacade——style/preset/level 的差异全部在
// uniforms 值里，不进 shader 源码），键按变体收敛为两枚。依据（three r187 源码，
// 已核对）：renderer 对每个材质各调一次 material.onBeforeCompile，并把合并后的
// parameters.uniforms 存为该材质自己的 materialProperties.uniforms；
// WebGLPrograms.acquireProgram 按 cacheKey 跨材质共享 GL 程序。故共享程序的前提
// 只有一条：注入后的 GLSL 逐字相同（uniform 值随材质各带，不参与键）——该前提由
// tests/unit/buildingAssets.test.ts 的 GLSL 等价守卫对每个 style×preset×level
// 组合逐字钉住；守卫若失败，键必须恰好编码那个差异，不多不少（停下复核）。
const FACADE_PROGRAM_CACHE_KEY = 'office-facade';
const SOLID_PROGRAM_CACHE_KEY = 'office-solid';

/** 每资产材质束（幕墙序列 + solid 伴材；dispose 幂等）。 */
function createOfficeBundle(params: OfficeBundleParams): OfficeMaterialBundle {
  const raw = cardOf(params.assetId, params.preset);
  const solidUniforms = buildSolidUniforms(resolveCard(raw), params.roofMinY);
  const solid = createOfficeSolidMaterial(
    solidUniforms,
    SOLID_PROGRAM_CACHE_KEY,
  );
  const facades = params.facades.map((zone, index) => {
    const card = index === params.podiumFacadeIndex
      ? { ...raw, ...PODIUM[params.preset as OfficePodiumComplexPresetId] }
      : raw;
    return createOfficeFacadeMaterial(
      buildFacadeUniforms(zone, resolveCard(card), params.level),
      FACADE_PROGRAM_CACHE_KEY,
    );
  });
  const materials = [...facades, solid];
  let disposed = false;
  return {
    materials,
    dispose: () => {
      if (disposed) return;
      disposed = true;
      for (const material of materials) material.dispose();
    },
  };
}

// ── 玻璃幕墙塔楼（asset_office_glass_tower）───────────────────────────────

/** 玻璃幕墙塔楼立面分区档（unitized 档 + 大堂 6.0）。 */
const GLASS_TOWER_ZONE: OfficeFacadeZone = {
  style: 'glass-tower',
  panel: FACADE_PANELS.unitized.panel,
  glassLo: FACADE_PANELS.unitized.glassLo,
  glassHi: FACADE_PANELS.unitized.glassHi,
  lobbyHeight: 6.0,
  halfA: 16,
  halfB: 15,
};

export function createOfficeGlassTowerMaterials(level: ProceduralLevel, preset?: string): OfficeMaterialBundle {
  const card: OfficeGlassTowerPresetId = parseOfficeGlassTowerPreset(preset);
  return createOfficeBundle({
    level, preset: card, assetId: 'asset_office_glass_tower',
    facades: [GLASS_TOWER_ZONE], solidStyle: 'glass-tower', roofMinY: ROOF_MIN_Y.glassTower,
  });
}

// ── 竖纹幕墙塔楼（asset_office_ribbed_tower）──────────────────────────────

const RIBBED_TOWER_ZONE: OfficeFacadeZone = {
  style: 'ribbed-tower',
  panel: FACADE_PANELS.unitized.panel,
  glassLo: FACADE_PANELS.unitized.glassLo,
  glassHi: FACADE_PANELS.unitized.glassHi,
  lobbyHeight: 6.0,
  halfA: 18,
  halfB: 14,
  finPaint: true,
};

export function createOfficeRibbedTowerMaterials(level: ProceduralLevel, preset?: string): OfficeMaterialBundle {
  const card: OfficeRibbedTowerPresetId = parseOfficeRibbedTowerPreset(preset);
  return createOfficeBundle({
    level, preset: card, assetId: 'asset_office_ribbed_tower',
    facades: [RIBBED_TOWER_ZONE], solidStyle: 'ribbed-tower', roofMinY: ROOF_MIN_Y.ribbedTower,
  });
}

// ── 横带窗板楼（asset_office_band_block）──────────────────────────────────

const BAND_BLOCK_ZONE: OfficeFacadeZone = {
  style: 'band-block',
  panel: FACADE_PANELS.band.panel,
  glassLo: FACADE_PANELS.band.glassLo,
  glassHi: FACADE_PANELS.band.glassHi,
  lobbyHeight: 4.5,
  halfA: 27,
  halfB: 7.5,
};

export function createOfficeBandBlockMaterials(level: ProceduralLevel, preset?: string): OfficeMaterialBundle {
  const card: OfficeBandBlockPresetId = parseOfficeBandBlockPreset(preset);
  return createOfficeBundle({
    level, preset: card, assetId: 'asset_office_band_block',
    facades: [BAND_BLOCK_ZONE], solidStyle: 'band-block', roofMinY: ROOF_MIN_Y.bandBlock,
  });
}

// ── 裙楼综合体（asset_office_podium_complex）──────────────────────────────

const PODIUM_TOWER_ZONE: OfficeFacadeZone = {
  style: 'podium-tower',
  panel: FACADE_PANELS.unitized.panel,
  glassLo: FACADE_PANELS.unitized.glassLo,
  glassHi: FACADE_PANELS.unitized.glassHi,
  lobbyHeight: 0,
  halfA: 13,
  halfB: 13,
};

const PODIUM_PODIUM_ZONE: OfficeFacadeZone = {
  style: 'podium-podium',
  panel: FACADE_PANELS.podium.panel,
  glassLo: FACADE_PANELS.podium.glassLo,
  glassHi: FACADE_PANELS.podium.glassHi,
  lobbyHeight: 0,
  halfA: 23,
  halfB: 17,
};

/** 裙楼综合体：3 材质 = [塔身玻璃, 裙楼石材玻璃带, solid]（对位几何组序）。 */
export function createOfficePodiumComplexMaterials(level: ProceduralLevel, preset?: string): OfficeMaterialBundle {
  const card: OfficePodiumComplexPresetId = parseOfficePodiumComplexPreset(preset);
  return createOfficeBundle({
    level, preset: card, assetId: 'asset_office_podium_complex',
    facades: [PODIUM_TOWER_ZONE, PODIUM_PODIUM_ZONE], podiumFacadeIndex: 1,
    solidStyle: 'podium-complex', roofMinY: ROOF_MIN_Y.podiumComplex,
  });
}
