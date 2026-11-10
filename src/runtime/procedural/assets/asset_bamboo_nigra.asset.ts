/**
 * runtime/procedural/assets/asset_bamboo_nigra —— 程序化植物资产：紫竹
 * （*Phyllostachys nigra* (Lodd. ex Lindl.) Munro〔异名 *Bambusa nigra* 等；
 * 禾本科竹亚科刚竹属中型常绿散生竹——**生产对象 = 原变种 var. nigra〔紫黑秆〕，
 * 毛金竹 var. henonis 绿秆变种域外不混入 Spec §1**〕），T030.2 **竹族第二成员
 * + 观秆色卡谱系首位承证 + 散生式密集端第二例 + BambooShapeProfile 契约转正
 * 定稿承载位**（D37.2——第二例真实消费后转正，Step 2 同步完成；「黑竹/墨竹/
 * 乌竹」俗名域记档）。入口契约组织方法复制自 asset_bamboo_moso（组织对齐
 * organization.md §2——morphSeed → slot → profile 路由 + preset 尾参路由 +
 * LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目口径），几何/结构
 * 语言见 ./tree/nigra/nigraGeometry 模块头（Step 3a 交付——moso 同族方法复制 +
 * 密集小丛差异落位）。消费造型档 = 庭园点缀丛（庭院山石间/小径/池水旁 Spec §8）
 * + 沿建筑条带/屏障密植（矮篱档不适用 Spec §8 裁定——T003 散布联动记档）的
 * 常态混龄点缀丛 ≈6.0m 主秆锚域中值〔slot-0 锚 heightDomain [5.0, 7.0]；config
 * 域全槽 ⊆ [4.2, 8.0] ⊂ 物种带 4–8m〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 144/秆 × 3 draw（**rng 消费顺序即契约：双卡 × 四档恒等 4829/丛**〔Step 2
 * 模块头设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测回填
 * 基线 nigra 行〕，结构计数类跨槽恒等 ⇒ 面数恒等——Lod/Structure 分件锁），
 * 几何生成全部在 ./tree/nigra/nigraGeometry（丛单元 11 秆 posHash 散布
 * clumpRadius 0.8 圆域〔散生密集端——密集小丛 5.5 株/m²，非丛生式辨析待裁决
 * 位 6〕+ 分节秆 nodeCount 36 × 三段节间曲线归一 Σ=涌现秆高〔A5〕+ 锥度内插
 * 0.62〔同属外推锚〕+ 梢部弯垂 tipDroop 0.48–0.66 偏柔段〔位 7 秆细径高比
 * 小〕+ 节环构件 nodeRidgeScale 0.7〔竿环≥箨环 Verified 的 collar 强档——
 * 位 3〕+ 枝盘挂点阵〔枝不建管——每节二分枝一粗一细方位律 + clusterCardT 两
 * 卡/枝位〕+ 叶簇聚合卡〔每卡 2–3 叶上限收紧归 3b 卡内叶数——近缘差分④〕+
 * 四档派生 High/Mid/Low/Canopy〔independentCanopy 通道第二例〕）；全部数值
 * 依据 docs/research/nigra-reference.md Spec **@1.0**（2026-11-10 落盘 + 主
 * 代理采样终审通过附 2 修正项；开工校验一致——任务书头 @1.0 = 当前 Spec
 * 1.0），逐字段注释见 ./tree/nigra/nigraShapeProfile（Step 2 交付——**该文件
 * 只读**）。形态参数类型 = 竹族家族契约 ./tree/bamboo/bambooShapeProfile
 * （**BambooShapeProfile 契约转正定稿第二真实消费者**〔D37.2：T030.2 Step 2
 * 转正——32 字段全消费锚点；若现字段缺口即停手报主代理走 D31.2，不静默改
 * 契约〕）。build 内做 morphSeed → slot → profile 路由（profileForSeed O(8)
 * 纯查表，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf('asset_bamboo_nigra',
 * 0)——与 ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵
 * 锚点丛）。尺度参照真实紫竹：**消费主窗 4–8m 秆高 × 11 秆密集散生丛**（8 槽
 * 实测涌现带〔Step 3a 探针 2026-11-10〕高 5.278–7.774m / 宽 2.979–4.069m
 * ——弯垂读向的弧长-垂直高差内含；原点 = 丛底部中心 minY 精确 0〔丛单元贴地
 * 语义〕）。
 *
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/nigra/nigraMaterials
 * ——3b 并行交付 **createNigraMaterials(profile, level, preset)** 冻结签名〔F5
 * ——profile/level/preset 三参；返回三件套 { culm; canopy; canopyDepth }〕
 * （组序 [秆, 卡] 对位——moso { culm; canopy; canopyDepth } 同构）；按 uv v 域
 * 双域分流〔**阈值 1.5**——v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡；单源
 * nigraGeometry NIGRA_CARD_V_DOMAINS + NIGRA_UV_DOMAIN_THRESHOLD（F2——3b 侧
 * 本地同值字面量，合并对账逐位核对；与 moso 域常量同值 = 族内卡语言域统一）〕：
 *      0 秆组（秆管 + 节环 collar + 顶帽——v ∈ [0.0, 0.97] ⊂ [0,1) 逐秆归一
 *        弧长）——culm 件：秆色龄相 S1–S4 四点谱分段插值（**管组 aLeafRand =
 *        per-culm 龄相参数 ageT ∈ (0,1) per-culm 常值**——3b 秆色 S1 绿 →
 *        S2 黄绿 → S3 棕褐 → S4 紫黑〔PMC 同光源采样带 Inferred Spec §5——
 *        moso 两点 lerp 的端点扩展非新通道，位 3〕与 mature 卡 ageT 分布重映射
 *        〔位 2——色层路由零几何差分〕的直读单源通道 + 节间分段纹理 + 节环弱
 *        节律纹理按归一弧长消费〔方向 Unknown 幅度假定归 3b〕+ 蜡质半哑光缎面
 *        + 受光灰紫∥背光黑紫光照 ramp + 风动秆级悬臂（**管组 aBend =
 *        (归一弧长)² 逐顶点**——梢段响应集中门控，位 7 偏柔读向为 3b 幅度面
 *        输入）
 *      1 卡组（叶簇聚合卡 + Low 梢团卡 + Canopy 叶幕壳卡——v ∈ [2.0, 2.97]
 *        ⊂ [2,3)）——canopy 件：披针叶簇 SDF（1 卡 = 末级小枝 2–3 叶聚合
 *        ——卡内单叶轮廓/单叶 7–10 × 约 1.2cm〔Verified〕/长宽比 ≈5.8–8.3/
 *        两面色/每卡 2–3 叶归 3b SDF 内部；卡色统计 jitter = 卡组 aLeafRand
 *        〔posHash〕——3b GLSL hash 派生色抖）+ 风动叶簇高频细颤（aSeed 实例
 *        级 + aBend 卡级——卡组 aBend = 家族公式 hw = 节位高度权重〔梢端随动〕）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（秆 0 / 卡 1，D15
 *      免组膨胀）；customProgramCacheKey 含 level 唯一（材质侧 3b 消费——
 *      F4）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位随 level 匹配
 *      ；不随卡分叉——双卡共享深度链，色不进深度）。
 *
 * **双卡缓存契约（D44——观秆色卡，色层路由非几何二态）**：default ∥ mature
 *      两卡 **geometry 逐位恒等**（几何函数零 preset 参 = 结构性保证〔F5〕，
 *      presetSplitsGeometry **不声明**——缺省 = 色不进几何 ⇒ ProceduralSourceCache
 *      跨卡共享 geometry/customDepthMaterial 单份、主 material 按条目私有〔D44
 *      #3〕）；preset 仅透传 createNigraMaterials 色层路由（default = 常态混龄
 *      相〔绿秆+转色秆+紫黑秆三色同丛混置 Spec §6 Verified——per-culm ageT
 *      posHash 抖动承载 S1–S4 全谱〕∥ mature = 成熟紫黑相〔观秆变体——以
 *      紫黑为主，3b ageT 分布重映射；**与 moso powder 卡方向差异记档**：moso
 *      第二卡 = 幼相特化〔新竹白粉〕∥ nigra 第二卡 = 成熟相特化〔紫黑为主〕
 *      ——物种观秆价值位差异非结构差异，位 2〕）。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档）。
 *
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 NIGRA_PRESET_COLOR_ANCHORS 消费〔F1 单源在 profile——
 *      Step 2 冻结八键：秆四键 S1–S4 + 叶两面 + 冠双行〕，色值零双写零手写
 *      十六进制）**：default = 常态混龄相（**#53754c** = ANCHORS.crown 混龄
 *      远读冠色——翠绿叶幕主导 × 绿/转色/紫黑三色秆线混置调暗〔Spec §7 远景
 *      「秆色深暗线列节奏 + 翠绿叶幕二段对比」Inferred〕）/ mature = 成熟紫黑
 *      相（**#465048** = ANCHORS.crownMature——紫黑秆主导深调 + 叶绿顶盖混合
 *      的深灰紫绿远读；观秆变体卡，D44 #7 证据成立建卡档——两态证据 Spec §6
 *      Verified）。无 autumn/winter 键（常绿竹四季常青 Spec §5——键控无先例
 *      不触发）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：箨/花果/笋（Step 1 三不建复核成立——箨耳紫黑/箨舌紫为
 *      幼秆期数周过渡相不承重）、竹枝管（mm–cm 级 @消费距亚像素——挂点阵
 *      承载）、壁厚约 3mm（立秆无剖面视面——契约记档）、竹鞭/地下系统、
 *      转变期斑相（S2 点斑/S3 密斑——材质 ageT 谱承载非器官建模）、幼秆柔毛
 *      白粉（ageT 低段弱读向——不建独立色层路由，位 3）、毛金竹 var. henonis
 *      绿秆变种（域外不混入 Spec §1）、列植间距 0.9–1.5m/成带密植（T003 联动
 *      记档不进参数面）——详见 nigraShapeProfile 模块头 Unknown/不消费记档。
 *
 * LOD（T030.2 四档交付——**沿族带零新带**，位 4：§5.2 竹族行锁定值共享不为
 *      成员开带）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 *      四档同 rng 流同骨架（档间不变量——发射计划见 nigraGeometry 模块头）；
 *      levels 声明三构建档（D27 首版最小化 [{id}]）；**representations
 *      ['high','mid','canopy']**（族先例链 High → Mid → Canopy → Culled——
 *      'low' 构建能力声明于 levels 不进运行链〔cedrus/miscanthus/moso 同构〕；
 *      **canopy 内容 = nigraGeometry buildNigraCanopyGeometry 独立工厂〔秆线管
 *      + 整丛叶幕壳 = 396 恒值——independentCanopy 通道第二例复用，位 5；非
 *      BroadleafCanopyProxy 通道〕，speciesRegistry nigra 行 independentCanopy
 *      行字段声明 + CanopySourceCache 分流接线归 3c/合并轮——本文件不触共享
 *      注册表〕）。
 * LOD 预算实测记档（预算制 D19.8——沿 §5.2 竹族行〔2026-11-09 锁定〕不回写；
 *      Step 3a 探针 2026-11-10 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽恒等
 *      ——盘数 w ∈ [12,16] 涌现带 = 枝下高比 0.55–0.65 × 36 节结构性包络，
 *      工程推导值 Spec §2 Unknown 不冒充现实锚〕，期望值单源 =
 *      bamboo-engineering-baseline.json nigra 行——harness 消费）：
 *      **High 6697–6841 ⊂ ≤ 8000**（每秆 = 秆管 36×5×2 = 360 + 顶帽 5 + 节环
 *      10×盘 + 卡 8×盘 = 365+18×盘/秆——丛 total = 4015+18×Σ盘；实测 Σ盘
 *      149–157 ⊂ 涌现包络 176（11×16 盘）⇒ 账目上界 7183 账位 90%——位 4
 *      预警「15–20 秆逐秆外推撞带」由丛秆数工程定档 11 × 单秆降档〔radial 5 /
 *      节数 36〕三联动规避，profile 模块头密集小丛预算适配记档的实测承证）；
 *      **Mid 3828–3868 ⊂ [2000, 4000]**（radial 4 派生 + 节环并入轮廓 + 枝盘
 *      stride 2——结构式 3212 + 8×Σ⌈盘/2⌉，上端带内 moso 3785 先例同型）；
 *      **Low 恒 1496 ⊂ [700, 1600]**（连续管 segs 12×5×2 = 120 + 梢团卡 8×2
 *      = 16 → 136/秆 ×11——结构计数恒等 ⇒ 恒值）；**Canopy 恒 396 ≤ 600**
 *      （秆线管 4×4×2 = 32 + 叶幕壳双卡 2×2 = 4 → 36/秆 ×11）；rng 四档恒等
 *      4829、minY 四档恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildNigraGeometry } from '../tree/nigra/nigraGeometry';
import { NIGRA_PRESET_COLOR_ANCHORS, NIGRA_SHAPE_PROFILES } from '../tree/nigra/nigraShapeProfile';
import type { NigraCardPresetId } from '../tree/nigra/nigraShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createNigraMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，moso 同构〕+ 色锚单源 NIGRA_PRESET_COLOR_ANCHORS 在
// profile（Step 2 冻结八键——本文件 swatch 同源消费）+ 双域 v 域常量
// NIGRA_CARD_V_DOMAINS 与阈值 NIGRA_UV_DOMAIN_THRESHOLD（**F2 冻结接口：3a
// nigraGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧逐位相等**——
// 合并对账位，单源方向 = 3a 几何侧）
import { createNigraMaterials } from '../tree/nigra/nigraMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色 / mature = ANCHORS.crownMature 成熟紫黑远读端〔3c
 *  CROWN_PRESETS 双行同源——3c 接线经同一导出〕） */
const NIGRA_PRESET_SWATCH = {
  default: NIGRA_PRESET_COLOR_ANCHORS.crown,
  mature: NIGRA_PRESET_COLOR_ANCHORS.crownMature,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_nigra',
  name: '紫竹',
  category: 'plant',
  tags: ['植物', '竹', '紫竹', '黑竹', '墨竹', '刚竹属', '禾本科', '竹亚科', '散生竹', '常绿', '观秆竹', '庭园点缀丛', '丛单元', '分节秆', 'bamboo', 'nigra', 'Phyllostachys nigra'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.2 八槽形态向量——体量 × 姿态〔弯垂〕 × 龄相混置三差异轴，moso 同构；结构计数/身份类跨槽恒等不进槽）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖——moso 同值；观秆紫黑相的实例级 hue 抖动幅度若需收窄归后续视觉裁定回填）
  triangleCount: 6805, // 实数 = slot-0 锚点 High 档结构计数（11 秆 × [管 360 + 顶帽 5 + 节环 10×盘 + 卡 8×盘]，Σ盘 155 涌现——Step 3a 探针 2026-11-10 实测；多档起声明面取细模档；账目带 6697–6841 ⊂ ≤8000，期望值单源 = 基线 nigra 行）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（cedrus/miscanthus/moso 同构链 High → Mid → Canopy →
  // Culled——'low' 构建能力不进运行链）；canopy 内容 = nigraGeometry
  // buildNigraCanopyGeometry 独立工厂（秆线管 + 整丛叶幕壳 396 恒值——
  // independentCanopy 通道第二例复用，位 5；非 BroadleafCanopyProxy 通道）；
  // speciesRegistry nigra 行 independentCanopy 行字段 + CanopySourceCache 分流
  // 接线归 3c/合并轮（本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族第二成员——taxonomy bamboo family 既有值（moso 首例已入值域枚举；本行零新增。EXPECTED_TAXONOMY/EXPECTED_PRESETS 登表行 + phase1/bootstrap 幂等清单插行归 3c 接线轮——接线前入口测试不含注册面断言〔028.x 预期红先例〕）
  // 色卡（T030.2 两卡——裁定 2：default 常态混龄相身份卡〔散布链恒
  // default〕+ mature 成熟紫黑相观秆变体〔两态证据成立 Verified Spec §6 建卡，
  // D44 #7 证据成立档——观秆色卡谱系首位承证〕；与 moso 卡方向差异：moso
  // powder = 幼相特化 ∥ nigra mature = 成熟相特化——物种观秆价值位差异非结构
  // 差异；无 autumn/winter〔常绿四季常青——键控无先例不触发〕、无变体卡
  // 〔毛金竹绿秆变种域外 Spec §1 记档归族门〕；swatch 两处同源：default =
  // ANCHORS.crown / mature = ANCHORS.crownMature——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·混龄点缀丛', swatch: hexOf(NIGRA_PRESET_SWATCH.default) },
    { id: 'mature', label: '成熟·紫黑观秆丛', swatch: hexOf(NIGRA_PRESET_SWATCH.mature) },
  ],
  // 双卡 geometry 恒等（F5——preset 仅透传材质工厂，几何零差分：mature = 3b
  // ageT 分布重映射〔色层路由〕，幼绿秆已在 default ageT 低段承载）⇒ 不声明
  // presetSplitsGeometry（缺省 = 色不进几何：跨卡共享 geometry/深度链，
  // D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-10：h 5.2779–7.7739 /
    // w 2.9789–4.0688——弯垂读向的弧长-垂直高差内含〔heightDomain 全槽 ⊆
    // [4.2, 8.0] ⊂ 物种带 4–8m：slot-2 上限域涌现 7.77 / slot-1 下限域涌现
    // 5.28〕；外沿取整对账：min 向下 / max 向上——5.2779→5.27 / 7.7739→7.78 /
    // 2.9789→2.97 / 4.0688→4.07。物理展幅 = clumpRadius 0.8 散布圆域 +
    // branchReach 0.45–0.75 冠沿 + 卡外伸共构〔密集小丛〕；与基线 bboxBand
    // nigra 行同数对账）
    heightRange: { min: 5.27, max: 7.78 },
    widthRange: { min: 2.97, max: 4.07 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.2 八槽形态向量——moso/nigra profileForSeed
 * 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；
 * 非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0 标准组合（先例前后
 * 行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return NIGRA_SHAPE_PROFILES[Math.min(slot, NIGRA_SHAPE_PROFILES.length - 1)]!;
  }
  return NIGRA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（裁定 2：default = 常态混龄相身份卡〔散布链恒
  // default〕）：**仅透传材质工厂色层路由——几何零差分**（F5：几何函数零
  // preset 参 = 双卡 geometry 逐位恒等的结构性保证；NigraCardPresetId 双值
  // 卡位——未知卡 id 回退 default）
  const preset: NigraCardPresetId = params?.preset === 'mature' ? 'mature' : 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildNigraGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // moso 同构）：culm = 秆组材质（S1–S4 龄相谱分段插值 + 节间/节环弱节律纹理
  // ——管组 aLeafRand = ageT / aBend = 弧长² 悬臂）/ canopy = 卡组材质（披针
  // 叶簇 SDF + 高频细颤）/ canopyDepth 不随卡分叉（双卡共享深度链——档位随
  // level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createNigraMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
