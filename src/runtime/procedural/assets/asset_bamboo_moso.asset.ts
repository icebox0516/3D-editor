/**
 * runtime/procedural/assets/asset_bamboo_moso —— 程序化植物资产：毛竹
 * （*Phyllostachys edulis* (Carrière) J. Houzeau〔FRPS 旧口径 *P. heterocycla*
 * cv. *Pubescens* / 异名 *P. pubescens*——双口径记档，生产用 *P. edulis*；
 * 禾本科竹亚科刚竹属大型常绿散生竹〕），T030.1 **竹族首成员 + 竹形态轴首证**
 * （独秆中空有节 + 节间定长曲线 + 梢部二分枝枝盘 + 披针叶簇 + 丛单元组装场
 * 五轴首证；「楠竹/南竹/猫头竹」俗名域记档）。入口契约组织方法复制自
 * asset_herb_miscanthus / asset_tree_cedrus（同构：morphSeed → slot → profile
 * 路由 + preset 尾参路由 + LOD 三档透传 + customDepthMaterial 通道 + 资产
 * 模块头账目口径），几何/结构语言见 ./tree/moso/mosoGeometry 模块头（Step 3a
 * 交付——独秆分节骨架 + 丛单元组装场的几何落地）。消费造型档 = 竹林背景块 +
 * 竹径列植（4–6m 起步锚 Spec §8——T003 散布联动记档）的常态混龄竹林中段丛
 * ≈13.8m 主秆涌现〔slot-0 锚；config 域全槽 ⊆ 实测带 9.6–16.3m〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 240/秆 × 3 draw（**rng 消费顺序即契约：双卡 × 四档恒等 3635/丛**〔Step 2
 * 模块头设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测〕，
 * 结构计数类跨槽恒等 ⇒ 面数恒等——Lod/ShapeSlots 分件锁），几何生成全部在
 * ./tree/moso/mosoGeometry（丛单元 5 秆 posHash 散布 clumpRadius 2.2 圆域 +
 * 分节秆 nodeCount 60 × 三段节间曲线归一 Σ=涌现秆高〔A5〕+ 锥度内插 0.62 +
 * 梢部弯垂 tipDroop 静止语义 + 节环构件 nodeRidgeScale + 枝盘挂点阵〔枝不建
 * 管——每节二分枝一粗一细方位律 + clusterCardT 两卡/枝位〕+ 叶簇聚合卡 +
 * 四档派生 High/Mid/Low/Canopy）；全部数值依据 docs/research/moso-reference.md
 * Spec **@1.0**（2026-11-09 落盘 + 主代理采样终审通过附 3 修正项；开工校验
 * 一致——任务书头 @1.0 = 当前 Spec 1.0），逐字段注释见 ./tree/moso/
 * mosoShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 = 竹族家族
 * 契约草案 ./tree/bamboo/bambooShapeProfile（**BambooShapeProfile 草案第一
 * 真实消费者**〔D37.2：首例草案创建与实例化同 Step——030.2 第二例真实消费后
 * 契约转正定稿〕；若现字段缺口即停手报主代理走 D31.2，不静默改契约）。build
 * 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子
 * 回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落
 * slot-0 锚点 morphSeed（morphSeedOf('asset_bamboo_moso', 0)——与
 * ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点丛）。
 * 尺度参照真实毛竹：**消费主窗 10–16m 秆高 × 5 秆散生丛**（8 槽实测涌现带
 * 〔Step 3a 探针 2026-11-09〕高 11.25–15.33m / 宽 6.05–6.76m——弯垂读向的
 * 弧长-垂直高差内含；原点 = 丛底部中心 minY 精确 0〔丛单元贴地语义〕）。
 *
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/moso/mosoMaterials
 * ——3b 并行交付 **createMosoMaterials(profile, level, preset)** 冻结签名〔F5
 * ——profile/level/preset 三参；**返回三件套 { culm; canopy; canopyDepth }**
 * （组序 [秆, 卡] 对位——miscanthus { scape; canopy; canopyDepth } 同构；
 * **并行命名交叉记档 2026-11-09**：3a 原提案本三件名 → 3b 中间版一度
 * { culm; leafCard; depth } → 3b 终版回到本三件名〔其头注「件名 = 3a 入口
 * 消费名」〕——入口消费终态与本处一致，合并对账轮锁名）；按 uv v 域双域分流〔**阈值 1.5**
 * ——v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡；单源 mosoGeometry
 * MOSO_CARD_V_DOMAINS + MOSO_UV_DOMAIN_THRESHOLD（F2——3b 侧本地同值字面量，
 * 合并对账逐位核对）〕：
 *      0 秆组（秆管 + 节环 collar + 顶帽——v ∈ [0.0, 0.97] ⊂ [0,1) 逐秆归一
 *        弧长）——culm 件：秆色龄相 lerp（**管组 aLeafRand = per-culm 龄相
 *        参数 ageT ∈ (0,1) per-culm 常值**——3b 秆色 culmColorYoung→Old lerp
 *        与 powder 白粉统计的直读单源通道〔F3 语义域扩展记档：vs 先例管组恒
 *        0 的竹族差分〕+ 节间分段纹理 + 节环纹理按归一弧长消费）+ 风动秆级
 *        悬臂（**管组 aBend = (归一弧长)² 逐顶点**——梢段响应集中门控〔裁定
 *        9〕，3b aBend 消费）
 *      1 卡组（叶簇聚合卡 + Low 梢团卡 + Canopy 叶幕壳卡——v ∈ [2.0, 2.97]
 *        ⊂ [2,3)）——canopy 件：披针叶簇 SDF（1 卡 = 末级小枝 2–4 叶聚合
 *        ——卡内单叶轮廓/单叶长宽比 6.9–8.5/两面色归 3b SDF 内部；卡色统计
 *        jitter = 卡组 aLeafRand〔posHash〕——3b GLSL hash 派生色抖）+ 风动
 *        叶簇高频细颤（aSeed 实例级 + aBend 卡级——卡组 aBend = 家族公式
 *        hw = 节位高度权重〔梢端随动〕）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（秆 0 / 卡 1，D15
 *      免组膨胀）；customProgramCacheKey 含 level 唯一（材质侧 3b 消费——
 *      F4）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位随 level 匹配
 *      ；不随卡分叉——双卡共享深度链，色不进深度）。
 *
 * **双卡缓存契约（D44——观秆色卡，色层路由非几何二态）**：default ∥ powder
 *      两卡 **geometry 逐位恒等**（几何函数零 preset 参 = 结构性保证〔F5〕，
 *      presetSplitsGeometry **不声明**——缺省 = 色不进几何 ⇒ ProceduralSourceCache
 *      跨卡共享 geometry/customDepthMaterial 单份、主 material 按条目私有〔D44
 *      #3〕）；preset 仅透传 createMosoMaterials 色层路由（default = 常态混龄
 *      竹林相〔青绿秆基调 + per-culm 龄相色抖动绿→绿黄——ageT 驱动〕∥
 *      powder = 新竹白粉相〔新竹绿 + 厚白粉灰调——幼端集中 + 白粉统计路由，
 *      零几何差分〕）。散布路径 provideSource 不携 preset → 散布实例恒
 *      default 卡（族先例同款记档）。
 *
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 MOSO_PRESET_COLOR_ANCHORS 消费〔F1 单源在 profile——
 *      Step 2 冻结七键〕，色值零双写零手写十六进制）**：default = 常态混龄
 *      竹林相（**#5f7f56** = ANCHORS.crown 混龄远读冠色——青绿秆基调 × 深浅
 *      叶两面 × 龄相绿→绿黄混置的远距混相〔Spec §7 Inferred 判读〕）/
 *      powder = 新竹白粉相（**#9db398** = ANCHORS.crownPowder——culmPowder
 *      主导的亮灰绿远读端；观秆变体卡，D44 #7 建卡惯例）。无 autumn/winter
 *      键（常绿竹四季常青 Spec §5——键控无先例不触发）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：箨片/花果/笋（裁定三不建——Step 1 先例账目法）、竹枝管
 *      （mm–cm 级 @消费距亚像素——挂点阵承载〔裁定 5〕）、壁厚中空（立秆无
 *      剖面视面——契约记档）、竹鞭/地下系统（地下不进地上几何）、龟甲竹畸形
 *      变体/大小年/换叶窗口色波动（Spec §6 记档不建）、竹林密度/列植（T003
 *      联动记档不进参数）——详见 mosoShapeProfile 模块头 Unknown/不消费记档。
 *
 * LOD（T030.1 四档交付，裁定 6 候选带——Step 3a 探针实测 2026-11-09 全落带
 *      内一次对齐）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 *      四档同 rng 流同骨架（档间不变量——发射计划见 mosoGeometry 模块头）；
 *      levels 声明三构建档（D27 首版最小化 [{id}]）；**representations
 *      ['high','mid','canopy']**（族先例链 High → Mid → Canopy → Culled——
 *      'low' 构建能力声明于 levels 不进运行链〔cedrus/miscanthus 同构〕；
 *      **canopy 内容 = mosoGeometry buildMosoCanopyGeometry 独立工厂〔秆线管
 *      + 整丛叶幕壳 = 180 恒值——竹族丛内合并预算关键位，非 BroadleafCanopyProxy
 *      通道〕，Runtime 通道接线〔CanopySourceRouter/registry 行〕归 3c/合并轮
 *      ——本文件不触共享注册表**）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 竹族行回写候选，Step 3a
 *      探针 2026-11-09 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽恒等——
 *      盘数 w ∈ [32,38] 涌现带〕）：**High 7070–7290 ⊂ ≤ 8000**（每秆 =
 *      秆管 60×6×2 = 720 + 顶帽 6 + 节环 12×盘 + 卡 8×盘 = 726+20w/秆——
 *      账目上界 7430 带内 98% 位）；**Mid 3721–3769 ⊂ [2000, 4000]**（radial
 *      5 + 节环并入轮廓 + 枝盘 stride 2：605+8⌈w/2⌉/秆）；**Low 恒 800 ⊂
 *      [700, 1600]**（连续管 segs 12×6×2 = 144 + 梢团卡 8×2 = 16 → 160/秆
 *      ×5——结构计数恒等 ⇒ 恒值）；**Canopy 恒 180 ≤ 600**（秆线管 4×4×2 =
 *      32 + 叶幕壳双卡 2×2 = 4 → 36/秆 ×5）；rng 四档恒等 3635、minY 四档
 *      恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildMosoGeometry } from '../tree/moso/mosoGeometry';
import { MOSO_PRESET_COLOR_ANCHORS, MOSO_SHAPE_PROFILES } from '../tree/moso/mosoShapeProfile';
import type { MosoCardPresetId } from '../tree/moso/mosoShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createMosoMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，miscanthus 同构；并行命名交叉记档见模块头〕+ 色锚单源
// MOSO_PRESET_COLOR_ANCHORS 在
// profile（Step 2 冻结七键——本文件 swatch 同源消费）+ 双域 v 域常量
// MOSO_CARD_V_DOMAINS 与阈值 MOSO_UV_DOMAIN_THRESHOLD（**F2 冻结接口：3a
// mosoGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧逐位相等**——
// 合并对账位，单源方向 = 3a 几何侧）
import { createMosoMaterials } from '../tree/moso/mosoMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色 / powder = ANCHORS.crownPowder 新竹白粉远读端〔3c
 *  CROWN_PRESETS 双行同源——3c 接线经同一导出〕） */
const MOSO_PRESET_SWATCH = {
  default: MOSO_PRESET_COLOR_ANCHORS.crown,
  powder: MOSO_PRESET_COLOR_ANCHORS.crownPowder,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_moso',
  name: '毛竹',
  category: 'plant',
  tags: ['植物', '竹', '毛竹', '楠竹', '刚竹属', '禾本科', '竹亚科', '散生竹', '常绿', '竹林', '竹径', '丛单元', '分节秆', 'bamboo', 'moso', 'Phyllostachys edulis'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.1 八槽形态向量——体量 × 姿态〔弯垂〕 × 龄相混置三差异轴；结构计数/身份类跨槽恒等不进槽，记缺口候选归 T030 族门）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 7070, // 实数 = slot-0 锚点 High 档结构计数（5 秆 × [管 720 + 顶帽 6 + 节环 12×盘 + 卡 8×盘]，盘 [38,32,32,35,35] 涌现——Step 3a 探针 2026-11-09 实测；多档起声明面取细模档；账目带 7070–7290 ⊂ ≤8000）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（cedrus/miscanthus 同构链 High → Mid → Canopy →
  // Culled——'low' 构建能力不进运行链）；canopy 内容 = mosoGeometry
  // buildMosoCanopyGeometry 独立工厂（秆线管 + 整丛叶幕壳 180 恒值——竹族
  // 丛内合并，非 BroadleafCanopyProxy 通道）；CanopySourceRouter/registry
  // 接线归 3c/合并轮（本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族首成员——taxonomy bamboo family 首例值（待裁决位 8；值域枚举 + FAMILY_MAJOR 最小配对行 = Step 3a 入口面加，EXPECTED_TAXONOMY 登表行归合并/接线轮）
  // 色卡（T030.1 两卡——裁定 7：default 常态混龄竹林相身份卡〔散布链恒
  // default〕+ powder 新竹白粉相观秆变体〔Verified Spec §5 建卡，D44 #7〕；
  // 无 autumn/winter〔常绿四季常青——键控无先例不触发〕、无变体卡〔龟甲竹
  // 畸形变体域外记档归族门〕；swatch 两处同源：default = ANCHORS.crown /
  // powder = ANCHORS.crownPowder——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·混龄竹林丛', swatch: hexOf(MOSO_PRESET_SWATCH.default) },
    { id: 'powder', label: '新竹·白粉观秆丛', swatch: hexOf(MOSO_PRESET_SWATCH.powder) },
  ],
  // 双卡 geometry 恒等（F5——preset 仅透传材质工厂，几何零差分）⇒ 不声明
  // presetSplitsGeometry（缺省 = 色不进几何：跨卡共享 geometry/深度链，
  // D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-09：h 11.247–15.333 /
    // w 6.048–6.757——弯垂读向的弧长-垂直高差内含〔主秆弧高带 10.0–15.6〕；
    // 外沿取整对账：min 向下 / max 向上——11.247→11.24 / 15.333→15.34 /
    // 6.048→6.04 / 6.757→6.76。物理展幅 = clumpRadius 2.2 散布圆域 +
    // branchReach 冠沿 + 卡外伸共构）
    heightRange: { min: 11.24, max: 15.34 },
    widthRange: { min: 6.04, max: 6.76 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.1 八槽形态向量——cedrus/miscanthus
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return MOSO_SHAPE_PROFILES[Math.min(slot, MOSO_SHAPE_PROFILES.length - 1)]!;
  }
  return MOSO_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（裁定 7：default = 常态混龄竹林相身份卡〔散布
  // 链恒 default〕）：**仅透传材质工厂色层路由——几何零差分**（F5：几何函数
  // 零 preset 参 = 双卡 geometry 逐位恒等的结构性保证；MosoCardPresetId 双值
  // 卡位——未知卡 id 回退 default）
  const preset: MosoCardPresetId = params?.preset === 'powder' ? 'powder' : 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildMosoGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // miscanthus 同构）：culm = 秆组材质（龄相 lerp + 节间/节环纹理——管组
  // aLeafRand = ageT / aBend = 弧长² 悬臂）/ canopy = 卡组材质（披针叶簇
  // SDF + 高频细颤）/ canopyDepth 不随卡分叉（双卡共享深度链——档位随
  // level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createMosoMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
