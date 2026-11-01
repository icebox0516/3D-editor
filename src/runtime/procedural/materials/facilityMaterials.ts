/**
 * runtime/procedural/materials/facilityMaterials —— 设施资产 shader 级程序化材质（T002.4 阶段二；
 * T025.1 批 A 增补 rubber-mold 橡胶模压面——挡车器黑体/减速带黄黑段同配方不同底色；
 * T027.1 石材质语言首证增补 rock-grain / rock-moss——自然小物域首消费（景观石三卡）；
 * T027.2 树皮/断面木质语言增补 stump-bark / stump-bark-decayed / stump-face——自然小物
 * 域木本衍生残体首消费（树桩皮卡两配方 + 断面恒色共享配方）；
 * T027.3 河磨卵石光滑面增补 pebble-smooth / pebble-moss——野石散布语境首消费
 * （圆/次圆槽水磨面 + 野外阴湿语境上部苔被带；rock-grain 竖向侵蚀槽与河磨光滑
 * 读向矛盾 ⇒ 磨圆谱位分基面，见配方注释）；
 * T027.4 枯倒木增补 deadwood-bark-decayed——自然物域「直复用 + 新键」首例
 * （stump-bark / stump-face 跨资产直复用承证 + 倒木苔覆 u 域周向重力梯度带
 * 新键——覆位语境链第三数据点，见配方注释）。
 *
 * 技术路线：纯 onBeforeCompile 注入（L2）——MeshStandardMaterial 不换血，保留
 *   InstancedMesh 合批（instanceMatrix）、instanceColor 变体乘算（three r186 通路：
 *   fragment 侧 instancingColor → define USE_COLOR → <color_fragment> 的 diffuse × vColor）、
 *   内建 PBR 光照/阴影/雾/色调映射。零纹理资源（无 DataTexture/map），材质 dispose
 *   无遗留可释放物；零 uniform（配方常量烘进 GLSL），渲染循环零额外开销。
 *
 * 注入结构（静态确定性：同 uv 同输出，无时间动画）：
 *   - material.defines.USE_UV 打开 three 内建 vUv 通路（无贴图材质默认不带该 define）；
 *   - 片元 <common> 后追加公共噪声库（facilityGlsl.ts，单一来源）；
 *   - 片元 <map_fragment> 后注入配方主体：计算三个调制量——facColorMul(vec3) /
 *     facRoughDelta(float) / facMetalDelta(float)，只做明度/细节调制，随即乘回
 *     diffuseColor.rgb。注入点位于 <color_fragment> 之前且绝不触碰该 chunk——
 *     vColor 变体乘算链完整，木纹/磨损等细节被色相变体按分量叠加（乘法交换）；
 *   - 片元 <roughnessmap_fragment> / <metalnessmap_fragment> 后把 delta 加回并 clamp；
 *   - 需要区分端面/侧面的配方（旋压件）额外顶点注入物体空间法线 varying vFacNormal
 *     （<beginnormal_vertex> 后取 objectNormal，实例矩阵不影响物体空间属性）。
 *
 * 纹理域契约：部件默认几何展开——Box 每面 uv 0–1（pz 面 v=1 在几何上方），
 *   圆柱 u=环绕一周、v=高度（v=1 在顶端）。配方统一按「v = 长度/高度轴」设计
 *   条纹方向；已知取舍：横长盒件的 ±Y 面条纹方向随 u 轴旋转（如长椅纵梁顶面，
 *   视线不可达，不做轴向检测）。
 *
 * 性能：每配方主体 ≤ 6× hash21 等效成本（≈2 次 vnoise + 若干 hash，无循环/分支/
 *   纹理采样）；customProgramCacheKey 按配方区分（默认键 = onBeforeCompile.toString()
 *   无法区分不同闭包烘进的常量，不写会串 program）——同配方跨资产/跨材质共享
 *   同一 program（底材 color/roughness/metalness 差异走材质 uniform，不占 program）。
 *
 * 边界：工厂每次调用 new 全部材质（所有权随调用移交调用方，ProceduralSourceCache
 *   会 dispose，禁止模块级共享）；注入点缺失即抛错（onBeforeCompile 首次渲染前
 *   暴雷，不留静默失效）；不替换/删除任何原生 chunk（原句保留后追加）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from './facilityGlsl';

/** 设施材质配方：一次 onBeforeCompile 注入的完整描述 */
interface FacilityPattern {
  /** program 缓存键（同配方同键 ⇒ 多材质共享一个编译 program） */
  readonly key: string;
  /** 配方主体：写 facColorMul / facRoughDelta / facMetalDelta（引擎负责声明与回收） */
  readonly body: string;
  /** true = 顶点注入物体空间法线 varying vFacNormal（端面/侧面区分） */
  readonly objectNormal?: boolean;
}

/** 设施材质底材参数（阶段一参数化底材即接口，注入只在其上叠加细节） */
export interface FacilityBaseParams {
  color: THREE.ColorRepresentation;
  metalness: number;
  roughness: number;
}

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`facility 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 把配方注入 MeshStandardMaterial（defines + onBeforeCompile + program 缓存键） */
function injectFacilityPattern(material: THREE.MeshStandardMaterial, pattern: FacilityPattern): THREE.MeshStandardMaterial {
  material.defines = { USE_UV: '' }; // 无贴图材质默认无 USE_UV —— 程序化采样需显式打开 vUv 通路
  material.onBeforeCompile = (shader) => {
    const prefix = `// facility-pattern:${pattern.key}\n${pattern.objectNormal ? 'varying vec3 vFacNormal;\n' : ''}${FACILITY_GLSL_NOISE}`;
    shader.fragmentShader = replaceOnce(shader.fragmentShader, '#include <common>', `#include <common>\n${prefix}`);
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
// facility-pattern:${pattern.key} (luminance/detail modulation only; native color chunk untouched)
vec3 facColorMul = vec3(1.0);
float facRoughDelta = 0.0;
float facMetalDelta = 0.0;
{
${pattern.body}
}
diffuseColor.rgb *= facColorMul;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + facRoughDelta, 0.05, 1.0);`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <metalnessmap_fragment>',
      `#include <metalnessmap_fragment>
metalnessFactor = clamp(metalnessFactor + facMetalDelta, 0.0, 1.0);`,
    );
    if (pattern.objectNormal) {
      shader.vertexShader = replaceOnce(shader.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vFacNormal;');
      shader.vertexShader = replaceOnce(
        shader.vertexShader,
        '#include <beginnormal_vertex>',
        '#include <beginnormal_vertex>\nvFacNormal = objectNormal;',
      );
    }
  };
  material.customProgramCacheKey = () => `facility:${pattern.key}`; // 默认键无法区分闭包常量，必写防串 program
  return material;
}

// ── 配方（GLSL 域：vUv；物体法线配方另有 vFacNormal）──────────────

/** 木板条（长椅）：v 轴年轮环带（fbm 域扭曲）+ 沿 u 纤维细条 + 板间色差（板 uv 烘偏移错域） */
const PATTERN_WOOD: FacilityPattern = {
  key: 'wood-slats',
  body: /* glsl */ `
// growth rings across v (fbm-warped) + fiber streaks along u; per-slat tint via asset-baked uv shift
float facWoodWarp = facFbm2(vUv * vec2(2.1, 1.4)) * 1.4 + facVnoise(vec2(vUv.x * 2.4, 5.2)) * 1.1;
float facWoodRingTri = abs(fract(vUv.y * 9.0 + facWoodWarp) * 2.0 - 1.0);
float facWoodRing = 0.68 + 0.32 * facWoodRingTri * facWoodRingTri;
float facWoodFiber = facVnoise(vec2(vUv.x * 7.0, vUv.y * 96.0));
float facWoodTint = facVnoise(vUv * 0.8 + vec2(13.7, 4.1));
facColorMul = facWoodRing * (0.96 + 0.08 * facWoodFiber) * mix(vec3(0.90, 0.84, 0.78), vec3(1.10, 1.04, 0.94), facWoodTint);
facRoughDelta = (1.0 - facWoodRing) * 0.09 + (facWoodFiber - 0.5) * 0.07;`,
};

/** 杆件金属（路灯/标识牌）：沿长度（v）各向异性拉丝糙度条纹 + 微磨砂颗粒 */
const PATTERN_POLE_METAL: FacilityPattern = {
  key: 'metal-brush-pole',
  body: /* glsl */ `
// brushed metal: anisotropic roughness streaks along the length axis (v) + micro matte grain
float facBrushLine = facVnoise(vec2(vUv.x * 72.0, vUv.y * 2.2));
float facBrushMicro = facHash21(vUv * 613.0);
facColorMul = vec3(0.985 + 0.03 * (facBrushLine - 0.5) + 0.02 * (facBrushMicro - 0.5));
facRoughDelta = (facBrushLine - 0.5) * 0.16 + (facBrushMicro - 0.5) * 0.05;`,
};

/** 框架金属（长椅腿架）：拉丝 + 面缘窄带磨损（噪声破碎斑 → 微提亮降糙，棱线常被磨蹭） */
const PATTERN_FRAME_METAL_WORN: FacilityPattern = {
  key: 'metal-brush-worn',
  body: /* glsl */ `
// brushed frame metal + rubbed edges: uv-edge band gated by broken noise -> brighter, lower roughness
float facBrushLine = facVnoise(vec2(vUv.x * 72.0, vUv.y * 2.2));
float facBrushMicro = facHash21(vUv * 613.0);
float facWearEdgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
float facWear = (1.0 - smoothstep(0.015, 0.09, facWearEdgeDist)) * smoothstep(0.36, 0.74, facVnoise(vUv * vec2(23.0, 46.0)));
facColorMul = vec3(0.985 + 0.03 * (facBrushLine - 0.5) + 0.02 * (facBrushMicro - 0.5) + facWear * 0.14);
facRoughDelta = (facBrushLine - 0.5) * 0.14 + (facBrushMicro - 0.5) * 0.05 - facWear * 0.18;`,
};

/** 桶身金属漆（垃圾桶）：漆面斑驳 + 竖向使用划痕（露亮金属）+ v 缘接触暗带（竖棱/桶沿 AO 感） */
const PATTERN_BIN_SHELL: FacilityPattern = {
  key: 'paint-bin-shell',
  body: /* glsl */ `
// painted shell: mottled paint + vertical usage scratches (exposed bright metal) + contact dark band at v rims
float facPatch = facFbm2(vUv * vec2(3.2, 1.9));
float facScratch = smoothstep(0.66, 0.9, facVnoise(vec2(vUv.x * 46.0, vUv.y * 3.4)));
float facContact = (1.0 - smoothstep(0.0, 0.14, min(vUv.y, 1.0 - vUv.y))) * 0.2;
facColorMul = vec3((0.92 + 0.16 * facPatch + facScratch * 0.3) * (1.0 - facContact));
facRoughDelta = (facPatch - 0.5) * 0.16 - facScratch * 0.12 + facContact * 0.3;`,
};

/** 旋压盖件金属（垃圾桶盖）：侧面环向细纹；端面（|ny|≈1）径向同心环——车削纹理 */
const PATTERN_LID_LATHE: FacilityPattern = {
  key: 'metal-lathe-lid',
  objectNormal: true,
  body: /* glsl */ `
// lathe-turned lid: circumferential lines on the side; concentric rings on end caps (object-normal gated)
float facLatheSide = facVnoise(vec2(vUv.x * 2.6, vUv.y * 64.0));
float facLatheCap = facVnoise(vec2(length(vUv - 0.5) * 80.0, 3.7));
float facLathe = mix(facLatheSide, facLatheCap, step(0.8, abs(vFacNormal.y)));
float facLatheMicro = facHash21(vUv * 631.0);
facColorMul = vec3(0.99 + 0.06 * (facLathe - 0.5) + 0.02 * (facLatheMicro - 0.5));
facRoughDelta = (facLathe - 0.5) * 0.15 + (facLatheMicro - 0.5) * 0.05;`,
};

/** 细颗粒（灯壳塑料/投口翻盖板）：橘皮微起伏（中频）+ 白噪微点（高频） */
const PATTERN_FINE_SPECKLE: FacilityPattern = {
  key: 'grain-fine',
  body: /* glsl */ `
// fine grain: orange-peel micro relief (mid freq) + white-noise specks (high freq)
float facPeel = facVnoise(vUv * 90.0);
float facSpeck = facHash21(vUv * 640.0);
facColorMul = vec3(0.985 + 0.03 * (facPeel - 0.5) + 0.02 * (facSpeck - 0.5));
facRoughDelta = (facPeel - 0.5) * 0.1 + (facSpeck - 0.5) * 0.06;`,
};

/** 边缘磨损漆（消防栓红漆）：v 缘（凸筋端面/栓口端面）破碎磨损露暗金属底 + 漆面细颗粒 */
const PATTERN_EDGE_WORN_PAINT: FacilityPattern = {
  key: 'paint-edge-worn',
  body: /* glsl */ `
// painted hydrant: broken wear at v rims (bevel/outlet ends -> dark bare metal, higher metalness) + paint grain
float facPaintEdge = 1.0 - smoothstep(0.02, 0.16, min(vUv.y, 1.0 - vUv.y));
float facPaintWear = facPaintEdge * smoothstep(0.42, 0.72, facFbm2(vUv * vec2(5.0, 11.0)));
float facPaintGrain = facHash21(vUv * 580.0);
facColorMul = vec3((0.93 + 0.07 * facPaintGrain) * (1.0 - facPaintWear * 0.45));
facRoughDelta = (facPaintGrain - 0.5) * 0.07 - facPaintWear * 0.1;
facMetalDelta = facPaintWear * 0.28;`,
};

/** 铸铁（消防栓底座）：粗砂高频颗粒（调糙为主）+ 低频浇铸色斑 */
const PATTERN_CAST_IRON: FacilityPattern = {
  key: 'cast-iron',
  body: /* glsl */ `
// cast iron: coarse sand-grain specks (roughness driven) + low-freq casting mottle
float facSand = facHash21(vUv * 340.0);
float facMottle = facVnoise(vUv * vec2(4.0, 2.6));
facColorMul = vec3(0.9 + 0.1 * facMottle + 0.08 * (facSand - 0.5));
facRoughDelta = (facSand - 0.5) * 0.22 + (facMottle - 0.5) * 0.1;`,
};

/** 哑光褪色漆（标识牌面）：橘皮颗粒 + 极轻日晒褪色（v 向梯度 + 低频褪色斑） */
const PATTERN_MATTE_PAINT: FacilityPattern = {
  key: 'paint-matte-fade',
  body: /* glsl */ `
// matte paint: orange-peel grain + faint sun-fade gradient along v + low-freq fade patches
float facFade = (vUv.y - 0.5) * 0.07 + (facVnoise(vUv * vec2(2.8, 1.6)) - 0.5) * 0.05;
float facPeel = facVnoise(vUv * vec2(70.0, 40.0));
float facSpeck = facHash21(vUv * 590.0);
facColorMul = (1.0 + facFade) * vec3(0.97 + 0.03 * facPeel + 0.02 * (facSpeck - 0.5));
facRoughDelta = (facPeel - 0.5) * 0.08 + (facSpeck - 0.5) * 0.05;`,
};

/** 橡胶模压件（挡车器黑体/减速带黄黑段）：中低频模压色斑（胶料不匀的柔和明度斑块）+ 细颗粒哑光
 *  起伏（散布件远观为主——颗粒幅度收小，近观成立、远观不噪）；成本 4× hash21 等效（1× vnoise + 1× hash） */
const PATTERN_RUBBER_MOLD: FacilityPattern = {
  key: 'rubber-mold',
  body: /* glsl */ `
// molded rubber: soft mid/low-freq compound mottle (luminance patches) + fine matte grain (roughness-led, distance-stable)
float facRubberMottle = facVnoise(vUv * vec2(2.4, 1.5));
float facRubberGrain = facHash21(vUv * 520.0);
facColorMul = vec3(0.94 + 0.09 * facRubberMottle + 0.025 * (facRubberGrain - 0.5));
facRoughDelta = (facRubberGrain - 0.5) * 0.07 + (facRubberMottle - 0.5) * 0.05;`,
};

/** 石面粗面公共段（rock-grain / rock-moss 共用主体——单源定义避免两配方间复制漂移）：
 *  中低频矿物色斑 + 竖向侵蚀槽（沿 v 高度轴的风化水流痕——u 高频/v 低频各向异性）+
 *  粗颗粒哑光起伏（糙度主导）+ 基部土接壤微暗带（v 低端接地变暗——埋深语义的材质侧呼应）。
 *  u 缝容忍（u=方位角环绕单缝——bollard 柱体圆柱 u 缝同则）；零法线调制——棱槽棱面感
 *  由几何 flatShading 承担，配方可叠粗面不叠棱面（Spec §4 基面光泽：哑光—蜡状谱）。 */
const ROCK_SURFACE_GLSL = /* glsl */ `
// shared stone surface: mid/low-freq mineral mottle + vertical erosion runnels along v + coarse matte grain + soil-contact base darkening
float facRockMottle = facVnoise(vUv * vec2(3.6, 2.4));
float facRockStreak = facVnoise(vec2(vUv.x * 34.0, vUv.y * 2.4));
float facRockLine = smoothstep(0.30, 0.62, facRockStreak); // runnel(0)/ridge(1) vertical striping
float facRockGrain = facHash21(vUv * 460.0);
float facRockSoil = 1.0 - 0.07 * (1.0 - smoothstep(0.04, 0.30, vUv.y)); // darkening toward the buried base end
float facRockLum = (0.90 + 0.15 * facRockMottle - 0.08 * (1.0 - facRockLine)) * (0.985 + 0.03 * (facRockGrain - 0.5));
float facRockRgh = (facRockGrain - 0.5) * 0.14 + (facRockMottle - 0.5) * 0.12 - (facRockLine - 0.5) * 0.10;`;

/** 石材粗面（T027.1 景观石 default/ochre 卡——石材质语言首证）：哑光—蜡状谱粗面
 *  （Spec §4 基面光泽），中性明度/糙度乘子——干石任意底色可承载（底色差异走材质
 *  uniform 不占 program，rubber-mold 双色同键同则）。
 *  差异化位（vs 谱系既有 10 配方）：cast-iron = 各向同性粗砂白噪+浇铸斑（无方向性）；
 *  rubber-mold = 柔和胶料色斑（无条痕、颗粒幅度更小）；wood-slats = v 轴年轮环带
 *  （环状闭合条纹非竖向水流槽）——本配方 = 矿物斑 × 竖向侵蚀槽 × 粗颗粒三层的
 *  石面语言（方向性条痕 + 基部暗带为谱系新维度）。
 *  成本 7× hash21 等效（2× vnoise + 1× hash）。 */
const PATTERN_ROCK: FacilityPattern = {
  key: 'rock-grain',
  body: /* glsl */ `${ROCK_SURFACE_GLSL}
// stone: neutral luminance/roughness modulation only (base color carried by material uniform per card)
facColorMul = vec3(facRockLum * facRockSoil);
facRoughDelta = facRockRgh;`,
};

/** 苔面石（T027.1 景观石 moss 卡）：石面粗面 + 下部苔被混合——v 域破碎边缘苔被带
 *  （地平线 v = 埋深/总高 ∈ [0.15,0.35]，苔带覆盖露出段下部 1/3–1/2 → 固定过渡带
 *  [0.34,0.58] ± 噪声破碎 ±0.11；Spec §4 苔覆相「以石面下部为主、上部露石本色」）。
 *  moss 卡底色语义（Step 2 终态裁定）：底色 = #7b8760 苔绿基底不变（swatch 同源保持），
 *  下部苔被由底色直接承载（乘子≈1），上部由配方按 #7b8760→#67707a 的**线性工作色域**
 *  逐通道比 ×(0.685,0.669,1.664) 还原灰青石本色（sRGB 目标色经 EOTF 换算——直接用
 *  sRGB 域比值 (0.837,0.830,1.271) 会被线性域削弱一半、上部读作橄榄绿非灰青——首证
 *  实测修正）；乘法交换使底色/糙度仍走 uniform，苔绿↔石色混合域全部烘进 GLSL 常量
 *  （零 uniform 纪律不破）。
 *  糙度：苔被 +0.05（更哑光，回收处 clamp 1.0）、还原石 −0.05（对齐 default 卡 0.90）。
 *  成本 10× hash21 等效（3× vnoise + 1× hash，wood-slats 15× 档内）。 */
const PATTERN_ROCK_MOSS: FacilityPattern = {
  key: 'rock-moss',
  body: /* glsl */ `${ROCK_SURFACE_GLSL}
// moss coat: broken-edge lower band in v domain (per-instance horizon at v 0.15-0.35; band spans lower 1/3-1/2 of the exposed face)
float facMossEdge = facVnoise(vUv * vec2(5.5, 3.2));
float facMossBand = 1.0 - smoothstep(0.34, 0.58, vUv.y + (facMossEdge - 0.5) * 0.22);
vec3 facMossStone = vec3(0.685, 0.669, 1.664) * (facRockLum * facRockSoil); // upper: grey-cyan stone restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #67707a)
float facMossCoat = (0.90 + 0.13 * facMossEdge) * (0.985 + 0.03 * (facRockGrain - 0.5)); // lower: moss-green base kept + moss patchiness on the same grain
facColorMul = mix(facMossStone, vec3(facMossCoat), facMossBand);
facRoughDelta = mix(facRockRgh - 0.05, facRockRgh + 0.05 + (facMossEdge - 0.5) * 0.06, facMossBand);`,
};

/** 卵石水磨光滑面公共段（pebble-smooth / pebble-moss 共用主体——单源定义，ROCK_SURFACE_GLSL 同构）：
 *  中低频矿物色斑（各向同性）+ 细颗粒缎面微起伏 + 基部土接壤微暗带（埋深语义材质侧呼应，
 *  facRockSoil 同则——野石埋入比 v∈[1/6,1/3] 与置石埋深带同域）。
 *  **零方向性侵蚀槽**（T027.3 Step 2 裁决承重点）：rock-grain 的 u×34/v×2.4 竖向侵蚀槽
 *  是风化立石语言（雨水沿世界竖直向下侵蚀——v=全高归一恒沿重力向）；河磨卵石现实面 =
 *  水磨浑圆 >95%、大弧面包裹、哑光-缎光（Spec §3/§4 + [P1] 双问）——水中翻滚研磨 =
 *  各向同性磨蚀，方向性条痕与河磨光滑读向矛盾（大水冲石 0.8–1.2m 中距即占屏可辨）⇒
 *  圆/次圆谱位独立基面。磨圆光泽读向走底色/roughness 参数面（任务书裁决位 4），颗粒
 *  幅度较 rock-grain 收敛（缎面微蚀：lum 0.02/rough 0.10 vs 粗面 0.03/0.14）。
 *  矿物斑幅度 0.13（vs rock-grain 0.15）：河卵石同床随机混色无分选色区（Spec §5 +
 *  [P1]）——斑层保留承载混色读向、略收敛。u 缝容忍（u=方位角环绕单缝同则）。
 *  成本 4× hash21 等效（1× vnoise + 1× hash——rubber-mold 同档）。 */
const PEBBLE_SURFACE_GLSL = /* glsl */ `
// shared water-worn pebble surface: isotropic mineral mottle + fine satin grain + soil-contact base darkening (zero directional runnels)
float facPebMottle = facVnoise(vUv * vec2(3.2, 2.2));
float facPebGrain = facHash21(vUv * 540.0);
float facPebSoil = 1.0 - 0.07 * (1.0 - smoothstep(0.04, 0.30, vUv.y)); // darkening toward the buried base end
float facPebLum = (0.91 + 0.13 * facPebMottle) * (0.99 + 0.02 * (facPebGrain - 0.5));
float facPebRgh = (facPebGrain - 0.5) * 0.10 + (facPebMottle - 0.5) * 0.08;`;

/** 卵石水磨光滑面（T027.3 野石 default/ochre 卡·圆/次圆槽）：哑光-缎光水磨面
 *  （Spec §4 水磨光泽相干态档），中性明度/糙度乘子——干石任意底色承载（跨卡底色
 *  差异走材质 uniform 共享 program，rock-grain 同则）。
 *  差异化位（vs 谱系既有配方）：rock-grain = 竖向侵蚀槽 × 矿物斑 × 粗颗粒（方向性
 *  条痕）；cast-iron = 各向同性粗砂白噪（颗粒更粗、糙度主导幅度更大）；rubber-mold =
 *  柔和胶料色斑（无颗粒起伏差）——本配方 = 矿物斑 × 细颗粒缎面微起伏的**零方向槽**
 *  光滑面语言。成本 4× hash21 等效。 */
const PATTERN_PEBBLE_SMOOTH: FacilityPattern = {
  key: 'pebble-smooth',
  body: /* glsl */ `${PEBBLE_SURFACE_GLSL}
// water-worn pebble: neutral modulation only (satin-matte gloss reading carried by base roughness uniform; zero directional runnels vs rock-grain)
facColorMul = vec3(facPebLum * facPebSoil);
facRoughDelta = facPebRgh;`,
};

/** 野石苔面（T027.3 野石 moss 卡——全槽共享键）：水磨面 + **上部+侧面苔被带**——
 *  野外阴湿语境苔覆位（溪流石上部+侧面 ~70% 暴露面积，Spec §4 苔覆相 [P5] 快筛 +
 *  [GR§4] 阴湿渐覆整面承接），与 rock-moss 观赏置石语境**下部带**（土面接触阴面）
 *  镜像 ⇒ 独立配方键（覆位语境相反，直复用记档否决）。
 *  带位推导（烘 GLSL 常量）：野石埋入比 ∈ [1/6,1/3] → 暴露段 v ∈ [0.17,1]~[0.33,1]；
 *  苔覆 ~70% 暴露面积 → 带下缘 b = 1−0.7×(1−埋入比) ∈ [0.42,0.53] → 过渡带
 *  [0.42,0.60] ± 噪声破碎 0.11（rock-moss 带破碎同幅；~70% 为照片级快筛证据，
 *  覆率无可靠全域数值——带位工程带取中值带记档）。
 *  moss 卡底色语义（沿 027.1 rock-moss 终态裁定同构）：底色 = #7b8760 苔绿基底
 *  （swatch 同源保持），上部苔被由底色直接承载（乘子≈1），下部由配方按 #7b8760→
 *  #727d85（**野石 default 卡**——跨资产苔绿同源、还原目标各归本资产 default）
 *  的**线性工作色域**通道比 ×(0.850, 0.846, 2.005) 还原灰青石本色（027.1 首证
 *  实测修正同则——sRGB 直除弱化一半）；苔绿↔石色混合域全烘进 GLSL 常量（零
 *  uniform 纪律不破）。
 *  糙度：苔被 +0.05（回收处 clamp 1.0）、还原石 −0.05（对齐 default 卡 0.90）。
 *  基面统一水磨面（moss 卡全槽共享键）：主消费语境 = 野外阴湿溪流（圆-次圆石
 *  [P5]——露石下部 = 水下/近水光滑段 [P1]）；棱角槽次要消费位（P3 边石苔为
 *  阴面/下部少量泥苔——非本卡上部带语义）光滑基近距差异弱、中距不可辨（§8）。
 *  成本 7× hash21 等效（2× vnoise + 1× hash——rock-grain 同档）。 */
const PATTERN_PEBBLE_MOSS: FacilityPattern = {
  key: 'pebble-moss',
  body: /* glsl */ `${PEBBLE_SURFACE_GLSL}
// field moss coat: upper+side broken band in v domain (wild humid context ~70% of exposed area; mirror of rock-moss lower band)
float facMossEdge = facVnoise(vUv * vec2(5.5, 3.2));
float facMossBand = smoothstep(0.42, 0.60, vUv.y + (facMossEdge - 0.5) * 0.22);
vec3 facMossStone = vec3(0.850, 0.846, 2.005) * (facPebLum * facPebSoil); // lower: grey-cyan stone restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #727d85)
float facMossCoat = (0.90 + 0.13 * facMossEdge) * (0.99 + 0.02 * (facPebGrain - 0.5)); // upper: moss-green base kept + moss patchiness on the same grain
facColorMul = mix(facMossStone, vec3(facMossCoat), facMossBand);
facRoughDelta = mix(facPebRgh - 0.05, facPebRgh + 0.05 + (facMossEdge - 0.5) * 0.06, facMossBand);`,
};

/** 树桩皮面公共段（stump-bark / stump-bark-decayed 共用主体——单源定义，ROCK_SURFACE_GLSL 同构）：
 *  camphor 香樟纵裂规整皮（broadleaf 皮语言谱系第 3 语言——引用非复制，Spec §5 选型裁定
 *  首选；城市截干最常见树种实证）：竖向沟纹 = u 环向高频 × v 高度低频各向异性（沟暗脊亮，
 *  「纵裂规整」中距条理读向）+ 低频皮色明度斑 + 高频皮颗粒 + 基部土接壤微暗带（wall
 *  v=0 = 埋土端 minY=−B——rock 基部暗带同构）。
 *  沟纹密度 = 固定 u 频率 50（桩周长带 0.5–1.8m → 沟距 ≈1.0–3.6cm，径级两端均落
 *  camphor cm 级沟距读向内——径级缩放不建创建期 uniform，零 uniform 纪律，027.2 Step 2
 *  裁定记档）；u 缝容忍（u=θ 环绕单缝——bollard/rock 圆柱 u 缝同则）。
 *  出口：facBarkBase（无沟亮度基）/ facBarkGroove（沟脊乘子）分立——decayed 剥落斑内需
 *  去沟重建（露木面无皮沟），default 直接乘积消费。成本 7× hash21 等效（2× vnoise + 1× hash）。 */
const STUMP_BARK_SURFACE_GLSL = /* glsl */ `
// shared stump bark (camphor): regular vertical fissures (u-high/v-low anisotropic) + tone mottle + fine grain + soil-contact base band
float facBarkGrooveN = facVnoise(vec2(vUv.x * 50.0, vUv.y * 2.6));
float facBarkGroove = 0.78 + 0.22 * smoothstep(0.30, 0.72, facBarkGrooveN); // furrow(0.78)/ridge(1.0) striping
float facBarkMottle = facVnoise(vUv * vec2(2.4, 1.7));
float facBarkGrain = facHash21(vUv * 480.0);
float facBarkSoil = 1.0 - 0.08 * (1.0 - smoothstep(0.05, 0.32, vUv.y)); // darkening toward the buried base end
float facBarkBase = (0.93 + 0.10 * facBarkMottle) * facBarkSoil * (0.985 + 0.03 * (facBarkGrain - 0.5)); // groove-free luminance base
float facBarkRgh = (facBarkGroove - 0.89) * 0.35 + (facBarkMottle - 0.5) * 0.06;`;

/** 树桩皮·新鲜卡（T027.2 asset_tree_stump default）：完整 camphor 纵裂皮（P4 老干灰褐
 *  纵裂——新鲜/半新鲜相皮完整无剥落无苔）；底色/糙度 = BARK_PRESETS default 走材质
 *  uniform。成本 7×（rock-grain 同档）。 */
const PATTERN_STUMP_BARK: FacilityPattern = {
  key: 'stump-bark',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// fresh bark: full camphor fissure reading (card base color via material uniform)
facColorMul = vec3(facBarkBase * facBarkGroove);
facRoughDelta = facBarkRgh;`,
};

/** 树桩皮·腐朽卡（T027.2 asset_tree_stump decayed）：公共纵裂段 + 剥落谱 + 苔覆带。
 *  剥落谱（Spec §4 皮剥落相 P1/P3「大部分缺失露灰白风化木」）：中频噪声阈值斑，斑内
 *  沟脊乘子回归 1（露木面无皮沟）+ 冷调提亮（灰白风化木）。
 *  苔覆带（Spec §4 苔覆相 P3 侧面 40–60% + 需求面「wall v 中下部」）：v 域破碎边缘带
 *  [0.30,0.62]±0.13——地平线 v = B/(maxY+B) ∈ [0.07,0.17]，带体覆盖露出段中下部 ≈40–70%
 *  面积；带内按**线性工作色域**通道比 ×(2.078, 2.873, 1.664) 从皮底 #57524b 还原苔绿
 *  #7b8760（027.1 rock-moss 首证实测修正同则——sRGB 直除弱化一半，苔色与 rock-moss
 *  苔绿同源=同园区苔语义跨资产一致）；带内 mix 盖掉沟/剥落谱（苔覆盖语义）+ 苔糙 +0.05。
 *  方向与 rock-moss 镜像（rock = 苔绿底·带外还原石色；stump = 皮底·带内变苔绿——皮底
 *  是 preset/swatch 同源锚不可改向）⇒ 独立配方键。成本 13× hash21 等效（4× vnoise + 1× hash）。 */
const PATTERN_STUMP_BARK_DECAYED: FacilityPattern = {
  key: 'stump-bark-decayed',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// decayed: exfoliation patches (grooves flattened inside -> bare grey weathered wood, cool-brightened)
float facPeelN = facVnoise(vUv * vec2(4.4, 2.8));
float facPeel = smoothstep(0.48, 0.64, facPeelN);
vec3 facBarkCol = facBarkBase * mix(facBarkGroove, 1.0, facPeel) * mix(vec3(1.0), vec3(1.32, 1.36, 1.42), facPeel);
// moss coat: lower-wall broken band; linear-space channel ratio restores moss green from decayed bark base
float facMossEdgeN = facVnoise(vUv * vec2(5.0, 3.0));
float facMossBand = 1.0 - smoothstep(0.30, 0.62, vUv.y + (facMossEdgeN - 0.5) * 0.26);
vec3 facMossCol = vec3(2.078, 2.873, 1.664) * (0.92 + 0.10 * facMossEdgeN) * (0.985 + 0.03 * (facBarkGrain - 0.5));
facColorMul = mix(facBarkCol, facMossCol, facMossBand);
facRoughDelta = mix(facBarkRgh - facPeel * 0.04, facBarkRgh + 0.05 + (facMossEdgeN - 0.5) * 0.06, facMossBand);`,
};

/** 树桩顶断面（T027.2 asset_tree_stump 组 1——两卡共享键：断面恒色 #c8b892 不入卡，
 *  待裁决位 5 维持恒色，卡差异不占 program）：极坐标 uv（u=θ 环绕单缝、v=ρ 0=髓心
 *  → 1=rim）。同心年轮环带 = v 域 fract 交替 × fbm 扭曲（生长偏心非正圆——wood-slats
 *  环带机制承证重参数化，断面拓扑下环带读作同心环）+ 心材中心暗带（暖红褐偏移，v 低域
 *  单调剖面——P1/P3「中心深色/边缘环带色浅」断面第一身份读向；髓区微暗并入；全槽成立
 *  = 心材色深现实语义，心腐槽（1/3）漏斗自阴影叠上读作腐朽加深——几何/材质分工）+
 *  放射纤维（u 高频 × v 低频 = 极坐标下沿 ρ 拉长的放射细纹——径裂方向语义；幅度向心
 *  衰减防极坐标收缩噪爆，批 B 伞顶亚阈值先例同防）+ rim 边缘轻暗化（皮接壤带/风化缘
 *  ——需求面 3 可选项轻档采纳，增强 rim 区径裂读向）。
 *  成本 15× hash21 等效（fbm 6 + 3× vnoise——wood-slats 同档顶格）。 */
const PATTERN_STUMP_FACE: FacilityPattern = {
  key: 'stump-face',
  body: /* glsl */ `
// cut face (polar uv: u=theta, v=rho 0=pith -> 1=rim): concentric rings across v warped by fbm
// + dark heartwood core (pith merged, warm shift) + faint radial fibers (center-damped) + rim-edge darkening
float facFaceWarp = facFbm2(vUv * vec2(2.3, 1.6)) * 1.3 + facVnoise(vec2(vUv.x * 2.6, 4.9)) * 0.9;
float facFaceRingTri = abs(fract(vUv.y * 10.0 + facFaceWarp) * 2.0 - 1.0);
float facFaceRing = 0.74 + 0.26 * facFaceRingTri * facFaceRingTri; // earlywood light / latewood dark
float facFaceHeartK = smoothstep(0.08, 0.52, vUv.y + (facVnoise(vUv * vec2(3.1, 3.1)) - 0.5) * 0.12);
vec3 facFaceHeart = mix(vec3(0.58, 0.53, 0.48), vec3(1.0), facFaceHeartK); // heartwood dark + reddish-warm channel shift
float facFaceFiber = facVnoise(vec2(vUv.x * 88.0, vUv.y * 5.0)) * (0.35 + 0.65 * vUv.y); // radial fibers, damp toward pith
float facFaceRim = 1.0 - 0.10 * smoothstep(0.70, 1.0, vUv.y);
facColorMul = facFaceHeart * facFaceRing * facFaceRim * (0.97 + 0.06 * facFaceFiber);
facRoughDelta = (1.0 - facFaceRing) * 0.05 + (facFaceFiber - 0.5) * 0.05 + (1.0 - facFaceHeartK) * 0.06;`,
};

/** 倒木腐朽皮（T027.4 asset_deadwood decayed 卡）：stump-bark-decayed 的腐朽语言承接
 *  + **苔覆带语境反转新表达**——覆位语境链第三数据点（027.3 覆位语境反转先例判据：
 *  语境不同即新键 ⇒ 独立配方键，直复用记档否决）。
 *  承接面（与 stump-bark-decayed 同 GLSL 段零改动）：STUMP_BARK_SURFACE_GLSL camphor
 *  纵裂公共段（皮沟沿干轴走向恒真——u 周向 × v 沿轴的沟槽方向语义在躺卧干身不变；
 *  基部暗带 v=0 = 大头端——Spec §5 端部沉陷 P1「大头端半陷腐殖土」语义恰对位）+
 *  剥落谱（Ⅲ 皮脱落部分存在 → Ⅳ 皮完全脱落——斑内去沟 + 冷调提亮灰白风化木，同
 *  DB44 判据链共语言）。
 *  反转面（新表达核心）：**苔覆 = u 域周向重力梯度带**（Spec §6 P1/P4 双问一致：
 *  上面〔天空面〕70–90% → 侧面 20–50% 向下递减 → 底面〔接地侧〕0–5%）——树桩苔覆
 *  是 v 高度域位置带（地平线中下部带），倒木是 u 周向重力梯度（几何侧契约：u=0.5
 *  恒重力上面、缝 u=0/1 落底母线——固定 u 带逐实例正确，无需 per-instance 通道；
 *  rotationJitter 为 yaw 旋不滚轴 ⇒ 帧对跨实例保持）。实现 = 覆率剖面 × 噪声阈值
 *  模型：cov(d)（d=|u−0.5|×2 周向距顶距离）按 cos 剖面烘 0.90/0.39/0.04 三锚
 *  （照片带中值），破碎噪声低于剖面处成苔 ⇒ 破碎斑覆率逐带跟踪剖面——顶面近满苔、
 *  侧翼破碎递减、底面近零。苔绿还原通道比 ×(2.078, 2.873, 1.664) 与 stump-bark-
 *  decayed 同源同值（皮底 #57524b → 苔绿 #7b8760，线性工作色域换算——027.1 首证
 *  同则，同园区苔语义跨资产一致）；风倒槽根盘（组 0）同消费本配方——u=0.5 恒盘缘
 *  重力上侧 ⇒ 盘上缘苔带（P2 新鲜/后期苔覆读向兼容，模块头记档）。
 *  u 缝容忍（缝落底母线 + 该处覆率近零双避让——野石先例同则）。
 *  成本 13× hash21 等效（4× vnoise + 1× hash——stump-bark-decayed 同档顶格）。 */
const PATTERN_DEADWOOD_BARK_DECAYED: FacilityPattern = {
  key: 'deadwood-bark-decayed',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// decayed deadwood bark: exfoliation patches carried over from stump-bark-decayed (same Ⅲ-Ⅴ decay language)
float facDwPeelN = facVnoise(vUv * vec2(4.4, 2.8));
float facDwPeel = smoothstep(0.48, 0.64, facDwPeelN);
vec3 facDwBarkCol = facBarkBase * mix(facBarkGroove, 1.0, facDwPeel) * mix(vec3(1.0), vec3(1.32, 1.36, 1.42), facDwPeel);
// moss coat: circumferential gravity gradient in u domain (u=0.5 gravity top, seam u=0/1 bottom generatrix)
float facDwMossD = abs(vUv.x - 0.5) * 2.0; // 0 at sky face, 1 at ground-side seam
float facDwMossCov = 0.04 + 0.86 * pow(0.5 + 0.5 * cos(3.14159 * facDwMossD), 1.3); // coverage profile: top 70-90% -> side 20-50% -> bottom 0-5%
float facDwMossEdge = facVnoise(vUv * vec2(5.0, 3.0));
float facDwMoss = smoothstep(facDwMossEdge - 0.12, facDwMossEdge + 0.12, facDwMossCov); // threshold model: patchy coverage tracks profile
vec3 facDwMossCol = vec3(2.078, 2.873, 1.664) * (0.92 + 0.10 * facDwMossEdge) * (0.985 + 0.03 * (facBarkGrain - 0.5));
facColorMul = mix(facDwBarkCol, facDwMossCol, facDwMoss);
facRoughDelta = mix(facBarkRgh - facDwPeel * 0.04, facBarkRgh + 0.05 + (facDwMossEdge - 0.5) * 0.06, facDwMoss);`,
};

// ── 材质工厂（每次调用 new 材质 + 独立注入闭包；配方 key 不变则共享 program）──

/** 长椅木条：底材暖褐 + 木纹配方（板间差异依赖资产侧板条 uv 烘偏移） */
export function createFacilityWoodMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_WOOD);
}

/** 杆件金属（路灯杆/标识牌柱与基座）：底材 + 竖向拉丝配方 */
export function createFacilityPoleMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_POLE_METAL);
}

/** 框架金属（长椅腿架）：底材 + 拉丝带面缘磨损配方 */
export function createFacilityWornFrameMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_FRAME_METAL_WORN);
}

/** 桶身金属漆（垃圾桶身/竖棱）：底材 + 斑驳/划痕/接触暗带配方 */
export function createFacilityBinShellPaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_BIN_SHELL);
}

/** 旋压盖件金属（垃圾桶盖沿/凸顶）：底材 + 车削环纹配方（端面/侧面区分） */
export function createFacilityLatheMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_LID_LATHE);
}

/** 细颗粒面（灯壳塑料/投口翻盖板）：底材 + 橘皮微颗粒配方 */
export function createFacilityFineGrainMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_FINE_SPECKLE);
}

/** 边缘磨损漆（消防栓红漆件）：底材 + 凸缘磨损露金属底配方 */
export function createFacilityEdgeWornPaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_EDGE_WORN_PAINT);
}

/** 铸铁（消防栓底座）：底材 + 粗砂颗粒配方 */
export function createFacilityCastIronMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_CAST_IRON);
}

/** 哑光褪色漆（标识牌面/指路带）：底材 + 漆颗粒与轻褪色配方 */
export function createFacilityMattePaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_MATTE_PAINT);
}

/** 橡胶模压件（挡车器黑体/减速带黄黑段——同配方不同底色，底色差异走材质 uniform 不占 program）：底材 + 模压色斑与细颗粒配方 */
export function createFacilityRubberMoldMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_RUBBER_MOLD);
}

/** 石材粗面（T027.1 景观石 default/ochre 卡）：底材 + 石面矿物斑/竖向侵蚀槽/粗颗粒配方
 *  （中性乘子——干石任意底色承载，跨卡底色差异走 uniform 共享 program） */
export function createFacilityRockMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCK);
}

/** 苔面石（T027.1 景观石 moss 卡）：底材 + 石面粗面 + 下部苔被混合配方
 *  （苔绿基底承载下部苔被、上部按通道比还原灰青石本色） */
export function createFacilityRockMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCK_MOSS);
}

/** 卵石水磨光滑面（T027.3 野石 default/ochre 卡·圆/次圆槽）：底材 + 矿物斑/细颗粒
 *  缎面零方向槽配方（中性乘子——干石任意底色承载，跨卡底色差异走 uniform 共享 program） */
export function createFacilityPebbleSmoothMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_PEBBLE_SMOOTH);
}

/** 野石苔面（T027.3 野石 moss 卡——全槽）：底材 + 水磨面 + 上部+侧面苔被带配方
 *  （苔绿基底承载上部苔被、下部按通道比还原野石灰青石本色） */
export function createFacilityPebbleMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_PEBBLE_MOSS);
}

/** 树桩皮·新鲜卡（T027.2 asset_tree_stump default）：底材 + camphor 纵裂竖沟配方
 *  （完整皮——沟纹/皮色斑/基部暗带；卡底色走材质 uniform） */
export function createFacilityStumpBarkMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_BARK);
}

/** 树桩皮·腐朽卡（T027.2 asset_tree_stump decayed）：底材 + 纵裂公共段 + 剥落谱 +
 *  下部苔覆带配方（苔绿通道比烘进 GLSL 常量 ⇒ 与新鲜卡独立配方键） */
export function createFacilityStumpBarkDecayedMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_BARK_DECAYED);
}

/** 树桩顶断面（T027.2 asset_tree_stump 组 1——两卡共享键）：底材（恒色 #c8b892 不入卡
 *  待裁决位 5）+ 同心年轮环带/心材中心暗带/放射纤维/rim 暗化配方（中性乘子——极坐标
 *  uv v=ρ 承载同心环读向） */
export function createFacilityStumpFaceMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_FACE);
}

/** 倒木腐朽皮（T027.4 asset_deadwood decayed 卡）：底材 + camphor 纵裂公共段 + 剥落谱
 *  + **u 域周向重力梯度苔覆带**配方（苔覆覆位语境反转 ⇒ 与 stump-bark-decayed 独立
 *  配方键；default 卡直复用 createFacilityStumpBarkMaterial——本资产双卡异键分置） */
export function createFacilityDeadwoodBarkDecayedMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_DEADWOOD_BARK_DECAYED);
}
