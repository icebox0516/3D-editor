/**
 * runtime/procedural/tree/broadleafCanopyMaterials —— BroadleafCanopyProxy 材质面（T021.6）。
 *
 * 职责：canopy 几何（./broadleafCanopyProxy，几何面交付）的成套材质工厂——按 assetId 交付
 *   [干柱材质, 冠卡材质] 两材质组（组序 0=干柱 / 1=冠卡，恰 2 组契约）+ Canopy Depth
 *   Material（customDepthMaterial 用），representation-runtime.md §6.4 材质光照模型 /
 *   §6.3 风动契约 / §七末段 Canopy Depth Material 的材质面落点。
 *
 * ── 受光模型（§6.4）──
 * MeshStandardMaterial 族（冠卡 + 干柱）：主光 lambert 由标准着色吃场景 DirectionalLight，
 *   IBL 环境项自动吃 scene.environment / environmentIntensity（T018 共享域——材质不 override
 *   envMap / envMapIntensity，预设切换 day/dusk/night/tech 全跟随，禁 unlit）。树种级冠色 =
 *   各树种叶材质构造色（crownColor，按 assetId 查表）；内外明暗梯度消费 aCrownQ（壳亮芯暗
 *   0.74+0.26·q——外密内疏的受光读向，替代高中档的竖向自遮蔽）；aLeafRand 逐卡变奏 =
 *   色相 / 明度（同该树种叶材质 hue·luma 公式同常数——共享簇与 Low 卡逐位同 tint，dither
 *   过渡连续）+ 背光透光微扰（transVar 同式 + 壳层加权 cnShell = 0.35+0.65·vCrownQ：薄叶
 *   透射假设只对冠壳成立，冠心体量不发光——canopy 独有精化，高中档无此通道）。
 *   不做：SDF 叶形（canopy 卡 = 整簇抽象，无单叶细节——§六「不保留单叶细节」）；叶背粉绿
 *   （近观双面身份读向，远景不可辨——Low 档保留是叶级身份，canopy 卡背面 = 冠质量另一侧，
 *   DoubleSide 光照已翻法线）；粗糙度注入（远景掠射高光不可辨，底参直用）。
 *
 * ── 风动契约（§6.3，档间同相位 = 身份一致）──
 * 同一 uTime 驱动 + 消费 aSeed / aBend / aLeafRand，**与该树种高中低档叶材质同公式同常数**
 *   （表 BROADLEAF_CANOPY_MATERIAL_SPECIES 逐树种转录 15 套风常数 / hue·luma·transVar 常数 /
 *   冠色 / 皮色——测试 broadleafCanopyMaterials.test.ts 以假 shader 注入逐数对账 species
 *   材质真实 GLSL，drift 即红：树种侧调参未同步 canopy 时 CI 拦截）。aSeed 恒 0 时相位 =
 *   常数相位且与该树种 High/Mid/Low 逐位相等（0=0 同相成立，散布链缺属性 GL 缺省 0 同口径）；
 *   未来 D20.4 修复落地池挂逐实例 InstancedBufferAttribute('aSeed') 后三档零改动同享——
 *   禁坐标哈希等第三套相位机制。flutter 相位 = hash(aSeed + aLeafRand)（同 High 叶材质机制）。
 *   注入方式与现有风动同构：onBeforeCompile + <begin_vertex> 后作用 transformed（物体空间，
 *   实例矩阵带着转）+ replaceOnce 缺失即抛 + customProgramCacheKey 唯一（canopy:card/trunk/
 *   depth:<assetId>——配方逐树种异，键逐树种异）。
 * uTime 桥接（业界标准模式，沿 tree3a 先例）：成套三材质共享同一 uTime 对象引用——
 *   card/trunk 挂材质级 uniforms.uTime（TimeUniformService 扫描面），depth 不挂材质级
 *   （服务只扫 node.material，customDepthMaterial 不在遍历面）而只在 onBeforeCompile 里把
 *   shader.uniforms.uTime 绑到同一共享对象——服务写主材质一次，深度程序 uniform 即时同值，
 *   影 pass 风摆与主渲染同相同帧。**成套消费契约：三材质必须同一工厂产物一起用**（拆开挂
 *   depth 会失去 uTime 更新源——CanopySourceCache 整体成套持有三材质，021.7 按此接线）。
 *
 * ── 色卡 preset + uTime 注入（T024.1，D44 #1/#3——「冠变干不变」推广到远景表示）──
 * createBroadleafCanopyMaterials 追加两个可选尾参（导出签名冻结的扩展，向后兼容）：
 *   - preset：查种子级冠色覆写表 BROADLEAF_CANOPY_CROWN_PRESETS（模块私有）——命中行
 *     覆写冠卡 crownColor（构造色 = uniform 通道，program 不增；远景不随卡会破所见即
 *     所得——秋银杏拉远变绿）；transColor/transPeak 可选覆写进 GLSL 字面量（填充即
 *     card 键加 `:${preset}` 后缀分叉 = +1 program 的显式选择；024.1 无填充——与
 *     ginkgoMaterials 叶材质透射冻结口径一致，近远景背光观感不背离）。未命中（缺省 /
 *     'default' / 无行树种 / 未知 id）= 物种表行为逐位一致；干柱色/风动/变奏参数不随卡。
 *     024.1 填 ginkgo autumn 一行（与 GINKGO_LEAF_PRESETS.autumn 同源同值——远近
 *     基调一致）；**024.2 批一/批二已回填 platanus/koelreuteria/sophora/triadica/
 *     fraxinus/salix 六行 autumn**（各与该树 *_LEAF_PRESETS.autumn 同源同值——
 *     fraxinus/salix 经 Step R 补证 Spec 1.1 增量后建卡）；**024.3 批二回补
 *     tree3a/celtis/zelkova 三行 autumn**（Verified 秋相证据直接建卡——Spec §6 季相
 *     记录）+ **bischofia 一行**（Step R 补证 Spec 1.1 秋色增量后建卡——峰相红-红橙，
 *     文献四源 Verified + iNat 照片直证）。
 *   - uTime：缓存共享层成套契约的接口（几何/深度跨卡共享后，注入同一 uTime、丢弃自建
 *     深度材质改用共享份）。缺省 = 工厂自建（现行行为）；提供时三材质（干柱/冠卡/深度）
 *     统一绑定该对象——TimeUniformService 广播语义不变（写任一主材质即同值到深度程序），
 *     三材质成套释放契约窄化为「uTime 引用同源」（CanopySourceCache 头注释随改，另 Step）。
 *
 * ── Canopy Depth Material（§七末段：仅保冠层轮廓 + 主要空隙 + 基本体量）──
 * MeshDepthMaterial + RGBADepthPacking，**无 SDF / 无 alphaTest / 无噪声采样**——canopy 卡
 *   本身即冠层壳带（双卡交叉 + 单卡内层），卡间空隙 = 主要空隙，由几何排布天然保留，深度
 *   片元零分支零采样（禁远景 Shadow Pass 叶片级 SDF 的落点即此）。干柱组 aBend 恒 0 → 深度
 *   风摆只剩整树缓摆（与冠卡同相——影与主渲染同摆，杜绝「树冠摆影子不摆」）。法向微扑项
 *   （objectNormal × flutter）不进深度路径：MeshDepthMaterial 顶点着色器无 beginnormal 链、
 *   objectNormal 未定义，且该分量 ≤1cm 级在影 texel ~16cm 下不可辨（记档取舍，同 tree3a
 *   「静态影」取舍的放宽版：canopy 保留 xz 风摆进影）。所有权契约同规：Source/Cache 拥有
 *   并释放（D41 §10.3），本工厂只 new（每次调用全新材质，D17），Pool 只挂引用——Runtime
 *   接线已由 021.7 落位（CanopySourceCache）。
 *
 * ── 成本记账（10 万实例纪律）──
 *   - 冠卡片元 = 0× 噪声采样 / 0× 贴图；hue·luma·shade mix + 透光 dot+pow 纯 ALU ≈ 1×；
 *   - 干柱片元 = 0（底参直出）；顶点 = 两次 sin + 一次法线乘（同 species）；
 *   - 深度片元 = 0（零采样零分支）；深度顶点 = 两次 sin。
 *
 * 边界：材质面 only——不接 Runtime（RepresentationSourceRouter / CanopySourceCache /
 *   provideSource 演化已由 021.7 落位）；不动几何 / 不动 T018 环境 / Shadow Camera 常量；零贴图
 *   零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0 路径相位退化为正常数
 *   （hash 无除法无 NaN）。
 */
import * as THREE from 'three';
import { applyTreeFadeDither } from './treeFadeDither';
// T032 阶段三（D49 #5）：物种材质参数 / 色锚消费单源化——两表自 speciesRegistry
// 派生（行级注释与色锚 import 随行迁至该表）；本模块只保留 GLSL 配方与材质工厂
import { SPECIES_REGISTRY } from './speciesRegistry';
import type {
  BroadleafCanopyCrownPreset,
  BroadleafCanopySpeciesMaterialSpec,
  BroadleafCanopyVariationSpec,
  BroadleafCanopyWindSpec,
  SpeciesRow,
} from './speciesRegistry';

// 类型面兼容 re-export（消费方 import 路径不变；定义单源 = speciesRegistry）
export type {
  BroadleafCanopyCrownPreset,
  BroadleafCanopySpeciesMaterialSpec,
  BroadleafCanopyVariationSpec,
  BroadleafCanopyWindSpec,
} from './speciesRegistry';


/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`canopy 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** GLSL float 字面量（全带小数点——整数补 .0） */
const f = (x: number): string => (Number.isInteger(x) ? `${x}.0` : String(x));

/** vec3 字面量 */
const f3 = (v: readonly [number, number, number]): string => `vec3(${v.map(f).join(', ')})`;

// ── 树种材质参数面（**T032 阶段三单源化**：参数接口与逐物种数据 = speciesRegistry
//    row.canopyMaterial——逐树种转录自各 *Materials.ts 的数值与行注释随行迁至单源表；
//    drift-lock 见 broadleafCanopyMaterials.test（对账面不变——species 材质真实注入
//    GLSL ↔ canopy 表逐数对账的锁面零变化））────────────────────────────────────

/**
 * canopy 材质物种参数表（自 speciesRegistry 派生：assetId → wind / 冠色 / 皮色 /
 * variation）。键序 = 单源表声明序——与 broadleafCanopyProxy 接入表同源同序
 * （「材质表与几何面接入表同序」断言由同源派生结构性成立）。
 */
export const BROADLEAF_CANOPY_MATERIAL_SPECIES: Readonly<Record<string, BroadleafCanopySpeciesMaterialSpec>> =
  Object.fromEntries(
    (Object.values(SPECIES_REGISTRY) as readonly SpeciesRow[])
      // 独立 canopy 通道行跳过（T030.1 毛竹首例——canopy 材质经物种工厂自带
      // 〔createMosoMaterials 'canopy'〕，本表非其编译源；与 broadleafCanopyProxy
      // CANOPY_SPECIES 派生同口径——「材质表与几何面接入表同序」断言保持成立）
      .filter((row) => !row.independentCanopy)
      .map((row) => [row.assetId, row.canopyMaterial as BroadleafCanopySpeciesMaterialSpec]),
  );

/** canopy 材质可用树种 assetId 清单（与几何面接入表同序；接线 / 测试枚举面） */
export const BROADLEAF_CANOPY_MATERIAL_ASSET_IDS: readonly string[] = Object.keys(BROADLEAF_CANOPY_MATERIAL_SPECIES);

// ── 种子级冠色覆写表（T024.1，D44 #1——「冠变干不变」推广到远景表示；**T032 阶段三
//    单源化**：行数据 = speciesRegistry row.crownPresets，行注释随行迁至单源表）────────

/**
 * 种子级冠色覆写表（024.1 ginkgo 试点一行 + 024.2 批一/批二已回填 platanus/
 * koelreuteria/sophora/triadica/fraxinus/salix 六行 autumn + 024.3 批二回补
 * tree3a/celtis/zelkova 三行 autumn + bischofia 一行〔Step R 补证 Spec 1.1 秋色
 * 增量后建卡——峰相红-红橙〕——各与该树 *Materials.ts 叶卡表 autumn 基调
 * **同源同值**；fraxinus/salix/bischofia 行经 024.2/024.3 Step R 补证 Spec 1.1
 * 增量〔秋色单面〕后建卡）。
 * 未命中 = 现行物种表行为逐位一致；干柱色/风动/变奏参数不随卡。transColor/transPeak
 * 为透射覆写预留位——**至今无填充**（与各树叶材质透射字面量冻结口径一致：近景叶透射
 * 不随卡则远景冠透射亦不随卡，否则近远景背光观感背离；填充时走 GLSL 字面量分叉
 * + card 键 `:${preset}` 后缀，program 增量为显式选择）。
 */
export const BROADLEAF_CANOPY_CROWN_PRESETS: Readonly<
  Record<string, Readonly<Record<string, Readonly<BroadleafCanopyCrownPreset>>>>
> = Object.fromEntries(
  Object.values(SPECIES_REGISTRY)
    .filter((row: SpeciesRow) => row.crownPresets !== undefined)
    .map((row: SpeciesRow) => [row.assetId, row.crownPresets as Readonly<Record<string, Readonly<BroadleafCanopyCrownPreset>>>]),
);

// ── GLSL 配方（参数化拼装——数值来自上表；公式逐字同 species 风动/hue·luma 形态）──────

/** 风动顶点声明（干柱 / 冠卡共用——aLeafRand 进 flutter 相位，干柱 aBend=0 免颤） */
const CANOPY_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

/**
 * 风动顶点核心（与该树种高中低档叶材质同公式同常数）：整树缓摆（aSeed 个体相位，权重 =
 * 归一物体高度²）+ 卡尖快颤（aBend 权重，相位 = hash(aSeed + aLeafRand)）。withNormalFlap：
 * 主渲染路径含叶面沿卡法线微扑（objectNormal 在 Standard 顶点链可用）；深度路径 false
 * （MeshDepthMaterial 顶点链无 beginnormal——objectNormal 未定义，且 ≤1cm 级影不可辨）。
 */
function canopyWindGlsl(wind: BroadleafCanopyWindSpec, withNormalFlap: boolean): string {
  return /* glsl */ `
// canopy wind —— 与该树种高中低档叶材质同公式同常数（档间同相位 = 身份一致，D19.7 / D41 §6.3）
// uTime = 全局风帧；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float cnWindPhase = fract(sin(aSeed * ${f(wind.swayPhaseK)} + ${f(wind.swayPhaseC)}) * 43758.5453);
float cnWindH = clamp(position.y * ${f(wind.heightScale)}, 0.0, 1.0);
float cnSway = cnWindH * cnWindH * ${f(wind.swayAmplitude)} * sin(uTime * ${f(wind.swayFrequency)} + cnWindPhase * 6.28318 + cnWindH * 1.4);
// 卡尖快颤：相位 = hash(aSeed + aLeafRand)（同 High 叶材质机制）；权重 = aBend（干柱恒 0 免颤）
float cnFlutterPhase = fract(sin((aSeed + aLeafRand) * ${f(wind.flutterPhaseK)} + ${f(wind.flutterPhaseC)}) * 43758.5453);
float cnFlutter = aBend * ${f(wind.flutterAmplitude)} * sin(uTime * (${f(wind.flutterFrequencyBase)} + ${f(wind.flutterFrequencySpan)} * cnFlutterPhase) + cnFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (cnSway + cnFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(cnSway) * 0.18; // 摆动弧线下垂分量
${withNormalFlap
    ? 'transformed += objectNormal * cnFlutter * 0.9; // 卡面沿法线微扑（干柱 aBend=0 → 恒 0）'
    : '// 深度路径：法向微扑不进影（MeshDepthMaterial 顶点链无法线变量；≤1cm 级影 texel 不可辨）'}
`;
}

/** 冠卡配方主体（<map_fragment> 后注入——乘性调制 diffuseColor.rgb；<color_fragment> 不触碰） */
function canopyCardBodyGlsl(v: BroadleafCanopyVariationSpec): string {
  return /* glsl */ `
// canopy:card —— 树种级冠色 × aCrownQ 内外明暗 × aLeafRand 逐卡变奏
vec3 cnHue = mix(${f3(v.hueCold)}, ${f3(v.hueWarm)}, fract(vLeafRand * ${f(v.hueK)} + ${f(v.hueC)}));
float cnLuma = ${f(v.lumaBase)} + ${f(v.lumaSpan)} * fract(vLeafRand * ${f(v.lumaK)} + ${f(v.lumaC)});
float cnShade = 0.74 + 0.26 * vCrownQ; // 壳亮芯暗（aCrownQ 0=冠心 / 1=冠壳——外密内疏受光读向）
diffuseColor.rgb *= cnHue * cnLuma * cnShade;
`;
}

/** 背光透光微扰（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线） */
function canopyTransmissionGlsl(v: BroadleafCanopyVariationSpec): string {
  return /* glsl */ `
// canopy:card —— 背光透光微扰（aLeafRand 逐卡强度变奏；壳层加权——薄叶透射只对冠壳成立）
#if NUM_DIR_LIGHTS > 0
  float cnBack = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cnTransVar = ${f(v.transBase)} + ${f(v.transSpan)} * fract(vLeafRand * ${f(v.transK)} + ${f(v.transC)});
  float cnShell = 0.35 + 0.65 * vCrownQ; // 冠壳全量透光 / 冠心压至 0.35（体量不发光）
  outgoingLight += ${f3(v.transColor)} * directionalLights[0].color
    * pow(cnBack, 3.0) * cnTransVar * cnShell * ${f(v.transPeak)};
#endif
`;
}

// ── 工厂（每次调用 new 全部材质 + 独立注入闭包；D17 所有权随调用移交）────────────────

/** canopy 成套材质（组序 [0=干柱, 1=冠卡] 直喂 mesh.material；depth 挂 customDepthMaterial） */
export interface BroadleafCanopyMaterialSet {
  /** 组 0 干柱材质（树种皮色 Flat 受光 + 整树缓摆；aBend 恒 0 免颤） */
  trunkMaterial: THREE.MeshStandardMaterial;
  /** 组 1 冠卡材质（树种冠色 + aCrownQ 梯度 + aLeafRand 变奏 + 风动；DoubleSide 双面读向） */
  cardMaterial: THREE.MeshStandardMaterial;
  /** Canopy Depth Material（轮廓-only 无 SDF；风摆与主渲染同相同帧——uTime 共享对象） */
  depthMaterial: THREE.MeshDepthMaterial;
  /** 组序成套数组（[干柱, 冠卡]——直接喂 mesh.material，与几何恰 2 组契约对齐） */
  materials: [THREE.MeshStandardMaterial, THREE.MeshStandardMaterial];
}

/**
 * BroadleafCanopyProxy 成套材质工厂（全乔木共用，按 assetId 取树种参数）。
 * 输入 = assetId（散布链 assetId 粒度语义，无 shapeSlot 维度）；输出 = 干柱 + 冠卡 + 深度
 * 三材质，共享同一 uTime 对象（TimeUniformService 扫主材质即三材质同帧——影 pass 风摆与
 * 主渲染同相）。未知 assetId 即抛（可用清单见错误信息）。Runtime 接线已由 021.7 落位
 * （CanopySourceCache）；所有权随调用移交调用方（Source/Cache 拥有释放，Pool 只挂引用
 * ——D41 §10.3）。
 * 可选尾参（T024.1，向后兼容）：preset = 色卡 id——查 BROADLEAF_CANOPY_CROWN_PRESETS
 * 覆写冠卡基调色（构造色通道，program 不增；干柱色/风动/变奏参数不随卡；未命中 = 物种
 * 表行为逐位一致）；uTime = 外部注入的共享时间对象（缺省工厂自建；提供时三材质统一
 * 绑定该对象——成套契约窄化为「uTime 引用同源」）。
 */
export function createBroadleafCanopyMaterials(
  assetId: string,
  preset?: string,
  uTime?: { value: number },
): BroadleafCanopyMaterialSet {
  const spec = BROADLEAF_CANOPY_MATERIAL_SPECIES[assetId];
  if (!spec) {
    throw new Error(`BroadleafCanopyProxy 材质无此树种接入: ${assetId}（可用: ${BROADLEAF_CANOPY_MATERIAL_ASSET_IDS.join(', ')}）`);
  }
  // 冠色卡覆写（T024.1）：未命中（缺省/'default'/无行树种/未知 id）= undefined = 物种表行为
  const crownOverride = preset === undefined ? undefined : BROADLEAF_CANOPY_CROWN_PRESETS[assetId]?.[preset];
  // 透射覆写（预留位消费——024.1 无填充）：字面量进 GLSL ⇒ 键随卡分叉（+1 program 显式选择）
  let cardVariation: BroadleafCanopyVariationSpec = spec.variation;
  let cardKeySuffix = '';
  if (crownOverride?.transColor !== undefined || crownOverride?.transPeak !== undefined) {
    cardVariation = { ...spec.variation };
    if (crownOverride?.transColor !== undefined) cardVariation.transColor = crownOverride.transColor;
    if (crownOverride?.transPeak !== undefined) cardVariation.transPeak = crownOverride.transPeak;
    cardKeySuffix = `:${preset}`;
  }
  const uTimeShared = uTime ?? { value: 0 }; // 缺省自建（现行行为）；注入 = 三材质同源同帧

  // ── 干柱（组 0）：树种皮色 + 整树缓摆（远景剪影读向——纹理细节观距不可辨，§六不保留近景树皮）──
  const trunkMaterial = new THREE.MeshStandardMaterial({
    color: spec.trunkColor, // 干柱色不随卡（冠变干不变）
    metalness: 0,
    roughness: 0.93,
    side: THREE.FrontSide,
  });
  (trunkMaterial as TimeBridgedMaterial).uniforms = { uTime: uTimeShared }; // 材质级（TimeUniformService 扫描面）
  trunkMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeShared; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CANOPY_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${canopyWindGlsl(spec.wind, true)}`,
    );
  };
  trunkMaterial.customProgramCacheKey = () => `canopy:trunk:${assetId}`;
  applyTreeFadeDither(trunkMaterial, { mirrored: true }); // T021.3 dither fade（incoming 镜像侧——aFadeOut 缺省 0 = 行为逐位不变；深度材质不注入：阴影走中点切换）

  // ── 冠卡（组 1）：冠色（随卡覆写——远景所见即所得）+ aCrownQ 内外明暗 + aLeafRand 变奏 + 透光微扰 + 风动 ──
  const cardMaterial = new THREE.MeshStandardMaterial({
    color: crownOverride !== undefined ? crownOverride.crownColor : spec.crownColor, // 色卡覆写走构造色（program 不增）
    metalness: 0,
    roughness: 0.85,
    side: THREE.DoubleSide, // 卡面水平法线双面读向（几何面契约建议）
  });
  (cardMaterial as TimeBridgedMaterial).uniforms = { uTime: uTimeShared };
  cardMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeShared;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CANOPY_WIND_DECLARE}attribute float aCrownQ;
varying float vLeafRand;
varying float vCrownQ;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vCrownQ = aCrownQ;
${canopyWindGlsl(spec.wind, true)}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying float vCrownQ;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${canopyCardBodyGlsl(cardVariation)}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <opaque_fragment>',
      `${canopyTransmissionGlsl(cardVariation)}
#include <opaque_fragment>`,
    );
  };
  // 键后缀仅在透射覆写（GLSL 字面量分叉）时出现——crownColor 走构造色不分键（program 不增）
  cardMaterial.customProgramCacheKey = () => `canopy:card:${assetId}${cardKeySuffix}`;
  applyTreeFadeDither(cardMaterial, { mirrored: true }); // T021.3 dither fade（incoming 镜像侧——与树种 direct 侧同屏精确互补，模块头注推导）

  // ── 深度（customDepthMaterial）：轮廓-only 无 SDF + 风摆同相（干柱 / 冠卡两共用一）──
  const depthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    side: THREE.DoubleSide, // 卡面双面投影（影 pass 侧向由 shadowMap 按主材质覆写，此处显式对齐）
  });
  depthMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTimeShared; // 共享对象——服务写主材质即深度程序同帧（成套消费契约）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CANOPY_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${canopyWindGlsl(spec.wind, false)}`,
    );
  };
  depthMaterial.customProgramCacheKey = () => `canopy:depth:${assetId}`;

  return {
    trunkMaterial,
    cardMaterial,
    depthMaterial,
    materials: [trunkMaterial, cardMaterial],
  };
}
