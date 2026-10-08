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
// T013.4 梅花色锚（花木族第四例——白系回环第二点）：三处同源锚点之三消费位（本表
// CROWN_PRESETS 双卡两行 import 消费资产侧导出 MUME_PRESET_COLOR_ANCHORS——禁手写
// 字面量；三处同源 = mumeMaterials 常量 ↔ meta presets swatch ↔ 本表）
import { MUME_PRESET_COLOR_ANCHORS } from '../assets/asset_tree_mume.asset';
// T013.5 海棠花色锚（花木族第五例——苹果属首例 + 蕾粉开白双色）：三处同源锚点之三
// 消费位（本表 CROWN_PRESETS 双卡两行 + 物种表冠/皮色 import 消费资产侧导出
// SPECTABILIS_PRESET_COLOR_ANCHORS——禁手写字面量；三处同源 = spectabilisMaterials
// 常量 ↔ meta presets swatch ↔ 本表，mume 同构 DAG）
import { SPECTABILIS_PRESET_COLOR_ANCHORS } from '../assets/asset_tree_spectabilis.asset';
// T013.6 西府海棠色锚（花木族第六例——苹果属第二例 + 粉系主花色首例 + 蕾 carmine→开粉
// 瓣内径向双色）：三处同源锚点之三消费位（本表 CROWN_PRESETS 双卡两行 + 物种表冠/皮色
// import 消费 profile 侧导出 MICROMALUS_PRESET_COLOR_ANCHORS——禁手写字面量；三处同源
// = micromalusMaterials 常量 ↔ meta presets swatch ↔ 本表，**单源在 profile〔纯数据文件〕
// ——与 spectabilis〔入口组装〕/ mume〔材质侧定义〕反向的第三种 DAG，无循环 import 风险**）
import { MICROMALUS_PRESET_COLOR_ANCHORS } from './micromalus/micromalusShapeProfile';
// T013.7 紫薇色锚（花木族第七例——千屈菜科首例 + 夏花轴首例 + 圆锥序卡第四式 + 紫端
// 花色首例〔族内首个蓝通道主导花色 B−R ≥ +6〕）：三处同源锚点之三消费位（本表
// CROWN_PRESETS 双卡两行 + 物种表冠/皮色 import 消费 profile 侧导出
// LAGERSTROEMIA_PRESET_COLOR_ANCHORS——禁手写字面量；三处同源 =
// lagerstroemiaMaterials 常量 ↔ meta presets swatch ↔ 本表，**单源在 profile〔纯数据
// 文件〕——micromalus 第三种 DAG 直接复制，无循环 import 风险**）
import { LAGERSTROEMIA_PRESET_COLOR_ANCHORS } from './lagerstroemia/lagerstroemiaShapeProfile';
// T013.8 桂花色锚（花木族第八例·§3 原批末位——木犀科首例 + 秋花轴首例 + 常绿花木首例
// + 腋生簇布局语言第四式 + 香花身份视觉代理 + 谱系链第九点淡黄-金黄系首例〔族内首
// 黄端〕）：三处同源锚点之三消费位（本表 CROWN_PRESETS 双卡两行 + 物种表冠/皮色
// import 消费 profile 侧导出 OSMANTHUS_PRESET_COLOR_ANCHORS——禁手写字面量；三处同源
// = osmanthusMaterials 常量 ↔ meta presets swatch ↔ 本表，**单源在 profile〔纯数据
// 文件〕——micromalus/lagerstroemia 第三种 DAG 直接复制，无循环 import 风险**）
import { OSMANTHUS_PRESET_COLOR_ANCHORS } from './osmanthus/osmanthusShapeProfile';
// T014.1 冬青卫矛色锚（灌木族首成员——**shrub family 首例 + 几何态卡入冠色表首例**）：
// 三处同源锚点之三消费位（本表 CROWN_PRESETS default/clipped 两行 + 物种表冠/皮色
// import 消费材质侧导出 EUONYMUS_PRESET_COLOR_ANCHORS——禁手写字面量；三处同源 =
// euonymusMaterials 常量 ↔ meta presets swatch ↔ 本表，**单源在材质侧〔mume 同型
// DAG——profile 未含 preset 色锚位记档〕；**合并对账已收口（2026-10-04）：3a 先锁色
// #3d6b45 与 3b 锚 leaf #356844 分叉——3b 锚胜出**（kaizuka/metasequoia「3a 先锁色、
// 构造色落地后对账」先例；#356844 = osmanthus #38683a 深绿谱位对位独立取值〔同绿对
// 教训：B 通道 +10 蜡质冷蓝绿差分〕——vs 物种表既有 26 行冠色 + 本表覆写行全部色值
// **零碰撞复核 2026-10-04**：#356844 (53,104,68) 与最近邻 osmanthus crownLeaf
// 0x496b4b (73,107,75) / ligustrum 0x31592c (49,89,44) / kaizuka 0x406d46 (64,109,70)
// 三轴均分立，无同值行〕）
import { EUONYMUS_PRESET_COLOR_ANCHORS } from './euonymus/euonymusMaterials';
// T014.2 海桐色锚（灌木族第二成员——**shrub family 第二例 + 灌木族首例观花常绿
// 灌木**）：三处同源锚点之三消费位（本表 CROWN_PRESETS default/blossom 两行 +
// 物种表冠/皮色 import 消费材质侧导出 PITTOPORUM_PRESET_COLOR_ANCHORS——禁手写
// 字面量；三处同源 = pittosporumMaterials 常量 ↔ meta presets swatch ↔ 本表，
// **单源在材质侧〔euonymus 同型 DAG——profile 未含 preset 色锚位记档〕**）；
// blossom 行 = 远读混相派生锚 PITTOPORUM_CROWN_BLOSSOM_COLOR（资产入口经锚表
// 算术单源导出——材质锚表无远读混相键，osmanthus crownBlossom「锚即为本行设」
// 同型的派生位记档）
import { PITTOPORUM_PRESET_COLOR_ANCHORS } from './pittosporum/pittosporumMaterials';
// blossom 远读冠色锚（asset 入口派生单源——深绿冠 × 白簇点层 82:18 混相；禁在本
// 表双写算术）：
import { PITTOPORUM_CROWN_BLOSSOM_COLOR } from '../assets/asset_shrub_pittosporum.asset';
// T014.3 珊瑚树色锚（灌木族第三成员——**shrub family 第三例 + 荚蒾属首例 + 大体量
// 宽幅常绿丛**）：三处同源锚点之三消费位（本表 CROWN_PRESETS default/blossom 两行
// + 物种表冠/皮色 import 消费 profile 侧导出 VIBURNUM_PRESET_COLOR_ANCHORS——禁手写
// 字面量；三处同源 = viburnumShapeProfile 锚表 ↔ meta presets swatch〔asset 表
// hexOf 派生〕↔ 本表，**单源在 profile〔纯数据文件〕——micromalus/lagerstroemia/
// osmanthus 第三种 DAG 直接复制（灌木族首例的 profile 单源位——euonymus/pittosporum
// 材质侧 DAG 的演进：014.3 Step 2 起 preset 色锚冻结表落 profile），无循环 import
// 风险**）；blossom 行 = 远读覆冠混相锚 ANCHORS.crownBlossom（**锚即为本行设**——
// leaf × flowerWhite 70:30 覆冠派生，profile Step 2 冻结表直供，无需 asset 入口
// 派生导出〔vs pittosporum PITTOPORUM_CROWN_BLOSSOM_COLOR 的 asset 派生位——冻结
// 表前移的 DAG 演进记档〕）
import { VIBURNUM_PRESET_COLOR_ANCHORS } from './viburnum/viburnumShapeProfile';
import { NANDINA_PRESET_COLOR_ANCHORS } from './nandina/nandinaShapeProfile';
import { HIBISCUS_PRESET_COLOR_ANCHORS } from './hibiscus/hibiscusShapeProfile';
// T014.6 月季（灌木族第六成员——shrub 第六例：观花子域第二例·朵级半重瓣花卡
// + 蔷薇科灌木首例 + 连续花期轴第二式 + 复叶族内第二例——色锚单源在 profile
// 〔crownBlossom/crownFoliage 双键经同一导出，3b/物种表/覆写表三处同源〕）
import { ROSA_PRESET_COLOR_ANCHORS } from './rosa/rosaShapeProfile';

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

// ── 树种材质参数表（18 树种逐树种转录自各 *Materials.ts；drift-lock 见测试）──────────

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

/** 单树种 canopy 材质参数（assetId → 本表；几何面契约：树种级冠色不进几何属性） */
export interface BroadleafCanopySpeciesMaterialSpec {
  wind: BroadleafCanopyWindSpec;
  /** 树种级冠色（= 该树种叶材质构造色） */
  crownColor: number;
  /** 干柱色（= 该树种皮材质构造色——远景剪影读向） */
  trunkColor: number;
  variation: BroadleafCanopyVariationSpec;
}

/** 32 树种接入表（T014.6 加 **shrub 第六例 rosa**〔灌木族第六成员·shrub taxonomy 5→6 第六消费者 + 族内观花子域第二例〔朵级半重瓣花卡——花色冠混相远读经冠色行承载〕+ 蔷薇科灌木首例 + 连续花期轴语义第二式「月月红」+ 奇数羽状复叶族内第二例——M8 小中体量档，表尾，键序与 broadleafCanopyProxy 接入表一致〕；T014.5 加 **shrub 第五例 hibiscus**〔灌木族第五成员·shrub taxonomy 4→5 第五消费者 + 族内观花子域首例〔朵级腋生花卡——花色冠混相远读经冠色行承载〕+ 落叶灌木首例 + 夏花轴灌木首例——M14 中大灌木档，表尾，键序与 broadleafCanopyProxy 接入表一致〕；T014.4 加 **shrub 第四例 nandina**〔灌木族第四成员·shrub taxonomy 3→4 第四消费者 + 南天竹属首例〔单种属〕+ 复叶整叶卡族内首例 + 果卡线开线首例 + 观叶季相首例 + cane 型疏朗丛——M8 小体量档，表尾，键序与 broadleafCanopyProxy 接入表一致〕；T014.3 加 **shrub 第三例 viburnum**〔灌木族第三成员·shrub taxonomy 2→3 第三消费者 + 荚蒾属首例 + 定稿后首个纯消费成员 + 3–6m 大体量宽幅首例——表尾，键序与 broadleafCanopyProxy 接入表一致〕；T014.2 加 **shrub 第二例 pittosporum**〔灌木族第二成员·shrub taxonomy 1→2 第二消费者 + 灌木族首例观花常绿灌木〕；T014.1 加 **shrub 首例 euonymus**〔灌木族首成员·多干丛生身份轴首证〕；T011 阔叶 13 全量 + T012.1 conifer 首例 cedrus + T012.2 conifer 转正例 metasequoia + T012.3 第三例 juniperus + T012.4 第四例 bungeana + T012.6 第五例 kaizuka〔轻轨试点首例〕+ T013.1 花木族首例 yedoensis + T013.2 第二例 cerasifera〔彩叶首例·紫红冠第三色相〕+ T013.3 第三例 persica〔重瓣花语言首例·淡红花相冠色行第二例〕+ T013.4 第四例 mume〔白系回环第二点·单生朵卡腋生列第三式 + zigzag 强表达首例〕+ T013.5 第五例 spectabilis〔苹果属首例·花叶同放双卡 cerasifera 型第二例〕+ T013.6 第六例 micromalus〔苹果属第二例·粉系主花色首例·花叶同放双卡 cerasifera 型第三例〕+ T013.7 第七例 lagerstroemia〔千屈菜科首例·夏花轴首例·圆锥序卡第四式·紫端花色首例——花叶同放双卡 cerasifera 型第四例〕+ T013.8 第八例 osmanthus〔木犀科首例·秋花轴首例·常绿花木首例·腋生簇布局第四式·香花身份视觉代理——花叶同放双卡 cerasifera 型第五例〕；新树种接入 = 加一行，禁每树种远景算法） */
export const BROADLEAF_CANOPY_MATERIAL_SPECIES: Readonly<Record<string, BroadleafCanopySpeciesMaterialSpec>> = {
  asset_tree_3a: {
    wind: { heightScale: 0.1333, swayPhaseK: 78.233, swayPhaseC: 1.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 51.171, flutterPhaseC: 4.7, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
    crownColor: 0x4e7c33,
    trunkColor: 0x5c534a,
    variation: { hueCold: [0.88, 1.0, 1.1], hueWarm: [1.1, 1.03, 0.82], hueK: 5.391, hueC: 0.23, lumaBase: 0.9, lumaSpan: 0.2, lumaK: 3.117, lumaC: 0.61, transBase: 0.45, transSpan: 0.55, transK: 7.717, transC: 0.44, transColor: [0.62, 0.94, 0.34], transPeak: 0.65 },
  },
  asset_tree_camphor: {
    wind: { heightScale: 0.125, swayPhaseK: 79.193, swayPhaseC: 2.61, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 49.337, flutterPhaseC: 3.9, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
    crownColor: 0x33612e,
    trunkColor: 0x6e6352,
    variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.06, 1.03, 0.9], hueK: 4.723, hueC: 0.31, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.511, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.37, transColor: [0.46, 0.84, 0.36], transPeak: 0.22 },
  },
  asset_tree_celtis: {
    wind: { heightScale: 0.1333, swayPhaseK: 78.233, swayPhaseC: 1.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 51.171, flutterPhaseC: 4.7, flutterAmplitude: 0.011, flutterFrequencyBase: 14, flutterFrequencySpan: 9 },
    crownColor: 0x5a8340,
    trunkColor: 0x7a746a,
    variation: { hueCold: [0.92, 1.0, 1.06], hueWarm: [1.1, 1.04, 0.84], hueK: 5.391, hueC: 0.23, lumaBase: 0.9, lumaSpan: 0.2, lumaK: 3.117, lumaC: 0.61, transBase: 0.55, transSpan: 0.45, transK: 7.717, transC: 0.44, transColor: [0.58, 0.9, 0.38], transPeak: 0.3 },
  },
  asset_tree_zelkova: {
    wind: { heightScale: 0.125, swayPhaseK: 77.669, swayPhaseC: 1.94, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 53.419, flutterPhaseC: 2.8, flutterAmplitude: 0.008, flutterFrequencyBase: 16, flutterFrequencySpan: 9 },
    crownColor: 0x3e6c2c,
    trunkColor: 0x787c72,
    variation: { hueCold: [0.93, 1.0, 1.05], hueWarm: [1.07, 1.03, 0.91], hueK: 6.147, hueC: 0.17, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.213, lumaC: 0.42, transBase: 0.55, transSpan: 0.45, transK: 9.133, transC: 0.29, transColor: [0.6, 0.92, 0.34], transPeak: 0.4 },
  },
  asset_tree_ginkgo: {
    wind: { heightScale: 0.125, swayPhaseK: 82.537, swayPhaseC: 3.37, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 58.219, flutterPhaseC: 5.1, flutterAmplitude: 0.013, flutterFrequencyBase: 10, flutterFrequencySpan: 7 },
    crownColor: 0x8ab45d,
    trunkColor: 0x6b665c,
    variation: { hueCold: [0.94, 1.0, 1.03], hueWarm: [1.08, 1.05, 0.88], hueK: 5.871, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.917, lumaC: 0.37, transBase: 0.55, transSpan: 0.45, transK: 8.913, transC: 0.33, transColor: [0.66, 0.95, 0.38], transPeak: 0.34 },
  },
  asset_tree_bischofia: {
    wind: { heightScale: 0.1011, swayPhaseK: 88.217, swayPhaseC: 6.8, swayAmplitude: 0.04, swayFrequency: 1.15, flutterPhaseK: 65.443, flutterPhaseC: 8.9, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
    crownColor: 0x517c35,
    trunkColor: 0x675a4b,
    variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.55, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.57, transColor: [0.55, 0.89, 0.34], transPeak: 0.31 },
  },
  asset_tree_fraxinus: {
    wind: { heightScale: 0.09526, swayPhaseK: 93.847, swayPhaseC: 5.7, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 70.913, flutterPhaseC: 6.4, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
    crownColor: 0x548840,
    trunkColor: 0x7a746b,
    variation: { hueCold: [0.95, 1.0, 1.02], hueWarm: [1.05, 1.04, 0.94], hueK: 7.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.619, lumaC: 0.57, transBase: 0.55, transSpan: 0.45, transK: 7.913, transC: 0.63, transColor: [0.54, 0.9, 0.36], transPeak: 0.318 },
  },
  asset_tree_koelreuteria: {
    wind: { heightScale: 0.1015, swayPhaseK: 84.913, swayPhaseC: 5.3, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 61.157, flutterPhaseC: 7.8, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
    crownColor: 0x527d37,
    trunkColor: 0x90928a,
    variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.55, 0.9, 0.35], transPeak: 0.32 },
  },
  asset_tree_ligustrum: {
    wind: { heightScale: 0.11896, swayPhaseK: 96.441, swayPhaseC: 4.8, swayAmplitude: 0.044, swayFrequency: 1.15, flutterPhaseK: 73.521, flutterPhaseC: 5.6, flutterAmplitude: 0.011, flutterFrequencyBase: 12, flutterFrequencySpan: 7 },
    crownColor: 0x31592c,
    trunkColor: 0x7b776f,
    variation: { hueCold: [0.94, 1.0, 1.05], hueWarm: [1.06, 1.03, 0.9], hueK: 6.723, hueC: 0.27, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.911, lumaC: 0.55, transBase: 0.55, transSpan: 0.45, transK: 8.917, transC: 0.43, transColor: [0.47, 0.83, 0.35], transPeak: 0.21 },
  },
  asset_tree_platanus: {
    wind: { heightScale: 0.0833, swayPhaseK: 81.273, swayPhaseC: 4.15, swayAmplitude: 0.045, swayFrequency: 1.15, flutterPhaseK: 57.431, flutterPhaseC: 6.2, flutterAmplitude: 0.015, flutterFrequencyBase: 8, flutterFrequencySpan: 6 },
    crownColor: 0x527e39,
    trunkColor: 0x787e6f,
    variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.07, 1.04, 0.9], hueK: 6.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 3.883, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.56, 0.9, 0.36], transPeak: 0.28 },
  },
  asset_tree_salix: {
    wind: { heightScale: 0.10172, swayPhaseK: 98.127, swayPhaseC: 5.2, swayAmplitude: 0.052, swayFrequency: 0.92, flutterPhaseK: 76.317, flutterPhaseC: 6.1, flutterAmplitude: 0.009, flutterFrequencyBase: 17, flutterFrequencySpan: 9 },
    crownColor: 0x47782d,
    trunkColor: 0x56534d,
    variation: { hueCold: [0.94, 1.0, 1.04], hueWarm: [1.08, 1.05, 0.9], hueK: 6.913, hueC: 0.21, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.117, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 8.517, transC: 0.39, transColor: [0.62, 0.93, 0.33], transPeak: 0.44 },
  },
  asset_tree_sophora: {
    wind: { heightScale: 0.0967, swayPhaseK: 91.523, swayPhaseC: 4.9, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 68.137, flutterPhaseC: 7.3, flutterAmplitude: 0.011, flutterFrequencyBase: 9, flutterFrequencySpan: 6 },
    crownColor: 0x568a3e,
    trunkColor: 0x6d675d,
    variation: { hueCold: [0.95, 1.0, 1.03], hueWarm: [1.05, 1.05, 0.93], hueK: 7.213, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.56, 0.92, 0.38], transPeak: 0.325 },
  },
  asset_tree_triadica: {
    wind: { heightScale: 0.1053, swayPhaseK: 86.531, swayPhaseC: 3.4, swayAmplitude: 0.044, swayFrequency: 1.15, flutterPhaseK: 63.917, flutterPhaseC: 5.1, flutterAmplitude: 0.012, flutterFrequencyBase: 11, flutterFrequencySpan: 7 },
    crownColor: 0x507c34,
    trunkColor: 0x6f6a62,
    variation: { hueCold: [0.94, 1.0, 1.05], hueWarm: [1.07, 1.04, 0.9], hueK: 6.317, hueC: 0.37, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.117, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.51, transColor: [0.55, 0.91, 0.34], transPeak: 0.33 },
  },
  asset_tree_cedrus: {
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
  asset_tree_metasequoia: {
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
  asset_tree_juniperus: {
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
  asset_tree_bungeana: {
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
  asset_tree_kaizuka: {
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
  asset_tree_yedoensis: {
    wind: { heightScale: 0.1080, swayPhaseK: 101.317, swayPhaseC: 6.1, swayAmplitude: 0.042, swayFrequency: 1.15, flutterPhaseK: 75.431, flutterPhaseC: 8.2, flutterAmplitude: 0.0045, flutterFrequencyBase: 17, flutterFrequencySpan: 10 },
    crownColor: 0xf0e8ec,
    trunkColor: 0x88867f,
    variation: { hueCold: [0.95, 1.0, 1.04], hueWarm: [1.06, 1.04, 0.9], hueK: 6.713, hueC: 0.23, lumaBase: 0.92, lumaSpan: 0.16, lumaK: 4.317, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 7.813, transC: 0.51, transColor: [0.62, 0.94, 0.36], transPeak: 0.33 },
  },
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
  asset_tree_cerasifera: {
    wind: { heightScale: 0.16667, swayPhaseK: 97.433, swayPhaseC: 5.3, swayAmplitude: 0.034, swayFrequency: 1.25, flutterPhaseK: 71.277, flutterPhaseC: 7.6, flutterAmplitude: 0.0065, flutterFrequencyBase: 13, flutterFrequencySpan: 6 },
    crownColor: 0x6f2637,
    trunkColor: 0x77645e,
    variation: { hueCold: [1.09, 0.95, 0.85], hueWarm: [0.9, 0.95, 1.15], hueK: 6.513, hueC: 0.29, lumaBase: 0.88, lumaSpan: 0.18, lumaK: 4.517, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.613, transC: 0.57, transColor: [0.95, 0.28, 0.44], transPeak: 0.34 },
  },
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
  asset_tree_persica: {
    wind: { heightScale: 0.20387, swayPhaseK: 89.731, swayPhaseC: 4.9, swayAmplitude: 0.031, swayFrequency: 1.35, flutterPhaseK: 67.913, flutterPhaseC: 6.8, flutterAmplitude: 0.003, flutterFrequencyBase: 21, flutterFrequencySpan: 10 },
    crownColor: 0xf0ccd8,
    trunkColor: 0x6b524c,
    variation: { hueCold: [0.96, 1.01, 1.05], hueWarm: [1.07, 1.04, 0.88], hueK: 6.513, hueC: 0.29, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.517, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.61, transColor: [0.55, 0.88, 0.38], transPeak: 0.325 },
  },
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
  asset_tree_mume: {
    wind: { heightScale: 0.18182, swayPhaseK: 103.729, swayPhaseC: 5.7, swayAmplitude: 0.035, swayFrequency: 1.28, flutterPhaseK: 79.641, flutterPhaseC: 7.2, flutterAmplitude: 0.002, flutterFrequencyBase: 23, flutterFrequencySpan: 10 },
    crownColor: MUME_PRESET_COLOR_ANCHORS.flower,
    trunkColor: 0x8a8f83,
    variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.613, hueC: 0.27, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.417, lumaC: 0.51, transBase: 0.55, transSpan: 0.45, transK: 7.513, transC: 0.59, transColor: [0.56, 0.87, 0.38], transPeak: 0.31 },
  },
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
  asset_tree_spectabilis: {
    wind: { heightScale: 0.16667, swayPhaseK: 107.213, swayPhaseC: 6.4, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 85.933, flutterPhaseC: 8.8, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
    crownColor: SPECTABILIS_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: SPECTABILIS_PRESET_COLOR_ANCHORS.bark,
    variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.313, hueC: 0.31, lumaBase: 0.9, lumaSpan: 0.14, lumaK: 4.217, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.58, 0.89, 0.38], transPeak: 0.325 },
  },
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
  asset_tree_micromalus: {
    wind: { heightScale: 0.26316, swayPhaseK: 109.417, swayPhaseC: 5.9, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 88.271, flutterPhaseC: 7.3, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
    crownColor: MICROMALUS_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: MICROMALUS_PRESET_COLOR_ANCHORS.bark,
    variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.313, hueC: 0.31, lumaBase: 0.9, lumaSpan: 0.14, lumaK: 4.217, lumaC: 0.45, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.58, 0.89, 0.38], transPeak: 0.325 },
  },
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
  asset_tree_lagerstroemia: {
    wind: { heightScale: 0.23810, swayPhaseK: 115.917, swayPhaseC: 6.7, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 86.711, flutterPhaseC: 8.1, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
    crownColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bark,
    variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 5.831, hueC: 0.37, lumaBase: 0.91, lumaSpan: 0.13, lumaK: 3.917, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.55, 0.9, 0.35], transPeak: 0.32 },
  },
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
  asset_tree_osmanthus: {
    wind: { heightScale: 0.2, swayPhaseK: 111.317, swayPhaseC: 6.9, swayAmplitude: 0.035, swayFrequency: 1.22, flutterPhaseK: 84.229, flutterPhaseC: 8.3, flutterAmplitude: 0.005, flutterFrequencyBase: 14, flutterFrequencySpan: 6 },
    crownColor: OSMANTHUS_PRESET_COLOR_ANCHORS.crownLeaf,
    trunkColor: OSMANTHUS_PRESET_COLOR_ANCHORS.bark,
    variation: { hueCold: [0.96, 1.0, 1.04], hueWarm: [1.05, 1.03, 0.92], hueK: 5.831, hueC: 0.37, lumaBase: 0.91, lumaSpan: 0.1, lumaK: 3.917, lumaC: 0.53, transBase: 0.55, transSpan: 0.45, transK: 7.413, transC: 0.49, transColor: [0.5, 0.86, 0.32], transPeak: 0.215 },
  },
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
  asset_shrub_euonymus: {
    wind: { heightScale: 0.90909, swayPhaseK: 117.419, swayPhaseC: 6.3, swayAmplitude: 0.020, swayFrequency: 1.35, flutterPhaseK: 92.317, flutterPhaseC: 7.7, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
    crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: EUONYMUS_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.713, hueC: 0.23, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.317, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 7.913, transC: 0.53, transColor: [0.48, 0.84, 0.33], transPeak: 0.205 },
  },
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
  asset_shrub_pittosporum: {
    wind: { heightScale: 0.66667, swayPhaseK: 111.317, swayPhaseC: 5.1, swayAmplitude: 0.020, swayFrequency: 1.35, flutterPhaseK: 88.419, flutterPhaseC: 9.2, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
    crownColor: PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.317, hueC: 0.31, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.531, lumaC: 0.47, transBase: 0.55, transSpan: 0.45, transK: 8.113, transC: 0.47, transColor: [0.47, 0.83, 0.33], transPeak: 0.21 },
  },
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
  asset_shrub_viburnum: {
    wind: { heightScale: 0.22222, swayPhaseK: 117.317, swayPhaseC: 5.9, swayAmplitude: 0.03, swayFrequency: 1.26, flutterPhaseK: 93.113, flutterPhaseC: 8.3, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
    crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: VIBURNUM_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.96, 1.0, 1.05], hueWarm: [1.05, 1.03, 0.92], hueK: 6.517, hueC: 0.29, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.417, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.41, transColor: [0.48, 0.84, 0.33], transPeak: 0.208 },
  },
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
  asset_shrub_nandina: {
    wind: { heightScale: 0.71429, swayPhaseK: 119.713, swayPhaseC: 4.7, swayAmplitude: 0.02, swayFrequency: 1.35, flutterPhaseK: 94.317, flutterPhaseC: 6.9, flutterAmplitude: 0.0075, flutterFrequencyBase: 9, flutterFrequencySpan: 5 },
    crownColor: NANDINA_PRESET_COLOR_ANCHORS.leaf,
    trunkColor: NANDINA_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.95, 1.0, 1.07], hueWarm: [1.05, 1.03, 0.92], hueK: 6.517, hueC: 0.29, lumaBase: 0.93, lumaSpan: 0.1, lumaK: 4.417, lumaC: 0.43, transBase: 0.55, transSpan: 0.45, transK: 8.317, transC: 0.41, transColor: [0.5, 0.86, 0.34], transPeak: 0.24 },
  },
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
  asset_shrub_hibiscus: {
    wind: { heightScale: 0.38462, swayPhaseK: 113.917, swayPhaseC: 6.3, swayAmplitude: 0.024, swayFrequency: 1.31, flutterPhaseK: 91.713, flutterPhaseC: 7.7, flutterAmplitude: 0.0046, flutterFrequencyBase: 12, flutterFrequencySpan: 5 },
    crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom,
    trunkColor: HIBISCUS_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.95, 1.0, 1.05], hueWarm: [1.06, 1.04, 0.9], hueK: 6.517, hueC: 0.33, lumaBase: 0.92, lumaSpan: 0.14, lumaK: 4.317, lumaC: 0.41, transBase: 0.55, transSpan: 0.45, transK: 7.717, transC: 0.37, transColor: [0.52, 0.87, 0.36], transPeak: 0.33 },
  },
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
  asset_shrub_rosa: {
    wind: { heightScale: 0.66667, swayPhaseK: 117.313, swayPhaseC: 5.9, swayAmplitude: 0.021, swayFrequency: 1.33, flutterPhaseK: 89.517, flutterPhaseC: 8.3, flutterAmplitude: 0.0052, flutterFrequencyBase: 11, flutterFrequencySpan: 5 },
    crownColor: ROSA_PRESET_COLOR_ANCHORS.crownBlossom,
    trunkColor: ROSA_PRESET_COLOR_ANCHORS.oldStem,
    variation: { hueCold: [0.95, 1.0, 1.04], hueWarm: [1.06, 1.04, 0.91], hueK: 6.517, hueC: 0.37, lumaBase: 0.93, lumaSpan: 0.13, lumaK: 4.517, lumaC: 0.37, transBase: 0.55, transSpan: 0.45, transK: 7.917, transC: 0.37, transColor: [0.5, 0.86, 0.34], transPeak: 0.27 },
  },
};

/** canopy 材质可用树种 assetId 清单（与几何面接入表同序；接线 / 测试枚举面） */
export const BROADLEAF_CANOPY_MATERIAL_ASSET_IDS: readonly string[] = Object.keys(BROADLEAF_CANOPY_MATERIAL_SPECIES);

// ── 种子级冠色覆写表（T024.1，D44 #1——「冠变干不变」推广到远景表示）────────────────

/** 冠色卡覆写行（assetId → preset id → 行；模块私有） */
interface BroadleafCanopyCrownPreset {
  /** 冠卡基调色（= 该卡叶材质构造色——远近同源一致） */
  crownColor: number;
  /** 透射色覆写（可选；进 GLSL 字面量——填充即 card 键随卡分叉 = +1 program 显式选择） */
  transColor?: readonly [number, number, number];
  /** 透射峰值覆写（可选；进 GLSL 字面量——填充即 card 键随卡分叉） */
  transPeak?: number;
}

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
> = {
  asset_tree_ginkgo: {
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
  asset_tree_platanus: {
    autumn: {
      // 秋·黄褐冠卡（NC "Fall color yellow-brown" Verified [7] + form-c 黄褐秋末相第三眼
      // 判读——Spec §6 终审记档 6 补强；观感平庸黄褐读向）——与 platanusMaterials
      // PLATANUS_LEAF_PRESETS.autumn 基调**同源同值**（#a88a44：hue ≈42° 黄褐、R−G 30
      // 入褐向、G−B 70 中弱黄向、亮度 ≈139 暗于银杏秋金——推导见该表注释）。
      crownColor: 0xa88a44,
    },
  },
  asset_tree_koelreuteria: {
    autumn: {
      // 秋·金黄冠卡（NC "almost transparent yellow in fall" / "clear, golden yellow" [9] +
      // wiki "green turns yellow in fall" [8]——亮端读向、更亮更淡于银杏）——与
      // koelreuteriaMaterials KOE_LEAF_PRESETS.autumn 基调**同源同值**（#d0bc46：
      // hue ≈51.3° 淡金黄、R−G 20 不入橙、亮度 ≈181 亮于银杏 #d4b737——推导见该表注释）。
      crownColor: 0xd0bc46,
    },
  },
  asset_tree_sophora: {
    autumn: {
      // 秋·金黄冠卡（NC "fall color Gold/Yellow, short-lived" Verified [4]——单源权威，
      // 024.2 立项裁定建卡；Gold 深于栾一档）——与 sophoraMaterials SOPHORA_LEAF_PRESETS.
      // autumn 基调**同源同值**（#c4a83a：hue ≈47.8° 金黄、R−G 28、G−B 110、亮度 ≈164
      // 深于栾 #d0bc46——推导见该表注释）。
      crownColor: 0xc4a83a,
    },
  },
  asset_tree_triadica: {
    autumn: {
      // 秋·绯红冠卡（NC "turn an attractive bright red in the fall" + 色域 Red/Burgundy
      // Verified [5] + wiki "bright yellows, oranges, purples and reds" [6] + autumn-a
      // 红族 ~55–60% 主导色占比 Inferred [7]——多色并存/垂直分带不可表达记档）——与
      // triadicaMaterials TRIADICA_LEAF_PRESETS.autumn 基调**同源同值**（#c65e3e：
      // hue ≈14.1° 猩红-红橙、R−G 104 强红向、亮度 ≈121——推导见该表注释）。
      crownColor: 0xc65e3e,
    },
  },
  asset_tree_fraxinus: {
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
  asset_tree_salix: {
    autumn: {
      // 秋·黄绿冠卡（Spec 1.1 增量节：NC "greenish-yellow or sometimes golden yellow"
      // [7] 主相黄绿——"sometimes golden yellow" 弱频度无照片直证不采 + 长江三点
      // 11 月末 95%+ 绿零星黄绿 75–85° [9]——弱秋色晚相变体记档）——与 salixMaterials
      // SALIX_LEAF_PRESETS.autumn 基调**同源同值**（#789632：hue ≈78.0° 黄绿、R<G
      // 绿向主导、G−B 100、亮度 ≈129.6 亮于夏相——推导见该表注释）。
      crownColor: 0x789632,
    },
  },
  asset_tree_3a: {
    autumn: {
      // 秋·黄褐（russet）冠卡（Spec §5「秋季叶色：转黄褐色后脱落」Verified [3]（Forestry
      // England）+ §6「秋黄褐（季节联动）」Verified [3][6] + form-b 老树秋色整树照 [6]
      // 沉稳暗端读向）——与 tree3aMaterials TREE3A_LEAF_PRESETS.autumn 基调**同源同值**
      //（#99792b：hue ≈42.5° 黄褐、R−G 32 入褐向、G−B 78、亮度 ≈121.7 暗于 platanus
      // 秋黄褐 #a88a44 一档——推导见该表注释）。
      crownColor: 0x99792b,
    },
  },
  asset_tree_celtis: {
    autumn: {
      // 秋·黄冠卡（Spec §6「秋黄至橙色（OSU "yellow leaf fall color" + 温州秋色照片
      // 黄橙棕）后脱落」Verified [5][6]——黄主相读向，橙端不入基色）——与 celtisMaterials
      // CELTIS_LEAF_PRESETS.autumn 基调**同源同值**（#b89c38：hue ≈46.9° 黄主相、R−G 28
      // 不入橙红、G−B 100、亮度 ≈153 亮于 platanus 黄褐、深于 sophora 秋金 #c4a83a 一档
      // ——推导见该表注释）。
      crownColor: 0xb89c38,
    },
  },
  asset_tree_zelkova: {
    autumn: {
      // 秋·橙-铜橙冠卡（Spec §6「秋色联动：OSU 秋色变幅宽——黄、黄/橙铜、橙、红、红紫 +
      // 11 月双样木主体橙-橙红 60–70% + 色系以橙-铜橙-红为主，非朴树的黄-橙」Verified
      // [7][8]——主相橙-铜橙读向）——与 zelkovaMaterials ZELKOVA_LEAF_PRESETS.autumn 基调
      // **同源同值**（#c4804a：hue ≈26.6° 橙-铜橙、R−G 68 强橙向、G−B 54、亮度 ≈142——
      // 推导见该表注释；变幅宽/残绿不可表达记档同源）。
      crownColor: 0xc4804a,
    },
  },
  asset_tree_bischofia: {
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
  asset_tree_cedrus: {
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
  asset_tree_metasequoia: {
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
  asset_tree_juniperus: {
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
  asset_tree_bungeana: {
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
  asset_tree_kaizuka: {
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
  asset_tree_yedoensis: {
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
  asset_tree_cerasifera: {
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
  asset_tree_persica: {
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
  asset_tree_mume: {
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
  asset_tree_spectabilis: {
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
  asset_tree_micromalus: {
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
  asset_tree_lagerstroemia: {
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
  asset_tree_osmanthus: {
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
  asset_shrub_euonymus: {
    default: {
      crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.leaf,
    },
    clipped: {
      crownColor: EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf, // = leaf 同值（剪切注记：表面处理差异非色差——独立键 = 四卡 swatch 对账位）
    },
  },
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
  asset_shrub_pittosporum: {
    default: {
      crownColor: PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
    },
    blossom: {
      crownColor: PITTOPORUM_CROWN_BLOSSOM_COLOR,
    },
  },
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
  asset_shrub_viburnum: {
    default: {
      crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.leaf,
    },
    blossom: {
      crownColor: VIBURNUM_PRESET_COLOR_ANCHORS.crownBlossom,
    },
  },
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
  asset_shrub_nandina: {
    default: {
      crownColor: NANDINA_PRESET_COLOR_ANCHORS.leaf,
    },
    autumn: {
      crownColor: NANDINA_PRESET_COLOR_ANCHORS.crownAutumn,
    },
  },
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
  asset_shrub_hibiscus: {
    default: {
      crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom,
    },
    foliage: {
      crownColor: HIBISCUS_PRESET_COLOR_ANCHORS.leaf,
    },
  },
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
  asset_shrub_rosa: {
    default: {
      crownColor: ROSA_PRESET_COLOR_ANCHORS.crownBlossom,
    },
    foliage: {
      crownColor: ROSA_PRESET_COLOR_ANCHORS.crownFoliage,
    },
  },
};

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
