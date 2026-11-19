/**
 * runtime/procedural/assets/asset_bamboo_multiplex —— 程序化植物资产：孝顺竹
 * （*Bambusa multiplex* (Lour.) Raeusch. ex Schult. & Schult. f.〔异名
 * *B. glaucescens* / *B. nana* 等；禾本科竹亚科簕竹属灌木型常绿**丛生竹**——
 * **生产对象 = 原变种 var. multiplex 绿秆〔高篱位〕，凤尾竹 cv. Fernleaf /
 * 观音竹 var. riviereorum / 花秆谱其余栽培型域外不混入 Spec §6**〕），T030.3
 * **竹族第三成员 + 丛生式首证 + 竹篱消费场景承证位 + BambooShapeProfile 契约
 * 转正定稿后首个消费者**（D37.2——2026-11-10 定稿，本资产 = 第三例纯消费
 * 实例化零触碰）。入口契约组织方法复制自 asset_bamboo_nigra（组织对齐
 * organization.md §2——morphSeed → slot → profile 路由 + preset 尾参路由 +
 * LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目口径），几何/结构
 * 语言见 ./tree/multiplex/multiplexGeometry 模块头（Step 3a 交付——nigra/moso
 * 同族方法复制 + 丛生式差异发射常数〔抱团密丛 / 伞形外倾扇开 / 簕竹属多枝
 * 簇生 / 满秆枝叶 / 丛剪影 canopy〕）。消费造型档 = 竹篱密植带主力（种级
 * 「多种植以作绿篱或供观赏」Spec §8 Verified——竹篱式承证主位，密植参数归
 * Step 4 语境横照布置面 + T003 联动记档不进参数面）+ 庭园点缀丛/列植对植/
 * 假山竹石/湖边河岸的常态抱团密丛 ≈5.5m 主秆锚域中值〔slot-0 锚
 * heightDomain [4.5, 6.5]；config 域全槽 ⊆ [4.0, 7.0] ⊂ 物种带 4–7m〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 132/秆 × 3 draw（**rng 消费顺序即契约：双卡 × 四档恒等 4433/丛**〔Step 2
 * 模块头设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测
 * 记档，Step 3a 探针 + 基线 multiplex 行生成回填双承证〕，结构计数类跨槽
 * 恒等 ⇒ 面数恒等——Lod/Structure 分件锁），几何生成全部在
 * ./tree/multiplex/multiplexGeometry（丛单元 11 秆 posHash 散布 clumpRadius
 * 0.45 抱团圆域〔丛生紧聚端 17.3 株/m² 族内最密——**丛生式首证**：合轴丛生
 * 基部抱团 + 伞形外倾扇开 posHash 外向方位律，vs moso/nigra 散生两例第一
 * 骨架差异轴〕+ 分节秆 nodeCount 22 × 三段节间曲线归一 Σ=涌现秆高〔A5〕+
 * 锥度内插 0.62〔跨属通性外推锚〕+ 梢部弯垂 tipDroop 0.40–0.56 主相〔「尾
 * 梢近直或略弯」物种直句段 + 槽带 0.22–0.84〕+ 节环构件 nodeRidgeScale 0.5
 * 〔「节处稍隆起」弱读向档 moso 同值——满秆枝叶 ⇒ 节环沿全秆消费〕+ 枝盘
 * 挂点阵〔枝不建管——**簕竹属多枝簇生** 3 枝/节 = b0 主枝满幅 + b1/b2 近等
 * 粗 ±0.6 rad 簇生张角 + clusterCardT 两卡/枝位 + 伞形上宽下窄 reach 剖面
 * + 满秆枝叶低首盘第 2–4 节〕+ 叶簇聚合卡〔线形细长垂挂 aspect 1.5–2.2 +
 * 低段平展化——每卡 5–12 叶归 3b SDF 内部，近缘差分③〕+ 四档派生
 * High/Mid/Low/Canopy〔independentCanopy 通道第三例 + **丛剪影合并首例**——
 * 外缘 8 代表管 + 伞形整丛叶幕壳 328 恒值〕）；全部数值依据
 * docs/research/multiplex-reference.md Spec **@1.0**（2026-11-11 落盘 + 主
 * 代理采样终审通过附 3 修正项已回写；开工校验一致——任务书头 @1.0 = 当前
 * Spec 1.0），逐字段注释见 ./tree/multiplex/multiplexShapeProfile（Step 2
 * 交付——**该文件只读**）。形态参数类型 = 竹族家族契约
 * ./tree/bamboo/bambooShapeProfile（**转正定稿后首个消费者**〔D37.2：两例
 * 转正 2026-11-10——32 字段全消费；若现字段缺口即停手报主代理走 D31.2，
 * 不静默改契约〕）。build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_bamboo_multiplex', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点丛）。尺度参照真实孝顺
 * 竹：**消费主窗 4–7m 秆高 × 11 秆抱团密丛**（8 槽实测涌现带〔Step 3a 探针
 * 2026-11-11〕高 4.8806–6.8872m / 宽 2.8697–3.9407m——弯垂读向的弧长-垂直
 * 高差内含；原点 = 丛底部中心 minY 精确 0〔丛单元贴地语义〕）。
 *
 * 材质分层表（materialIndex → 部件 → 材质；配方在
 * ./tree/multiplex/multiplexMaterials——3b 并行交付 **createMultiplexMaterials
 * (profile, level, preset)** 冻结签名〔F5——profile/level/preset 三参；返回
 * 三件套 { culm; canopy; canopyDepth }〕（组序 [秆, 卡] 对位——moso/nigra
 * 同构）；按 uv v 域双域分流〔**阈值 1.5**——v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔
 * 叶簇卡；单源 multiplexGeometry MULTIPLEX_CARD_V_DOMAINS +
 * MULTIPLEX_UV_DOMAIN_THRESHOLD（F2——3b 侧本地同值字面量，合并对账逐位
 * 核对；与 moso/nigra 域常量同值 = 族内卡语言域统一）〕：
 *      0 秆组（秆管 + 节环 collar + 顶帽——v ∈ [0.0, 0.97] ⊂ [0,1) 逐秆归一
 *        弧长）——culm 件：秆色弱龄相谱两端 lerp（**管组 aLeafRand = per-culm
 *        龄相参数 ageT ∈ (0,1) 常值**——3b 幼秆青绿 #4f7a58 ↔ 老秆黄绿
 *        #75965a 弱谱〔观秆识别轴族内最弱端，身份承重在丛构式轴——Step 1
 *        近缘差分④〕与 alphonse 卡 ageT 低段红粉读向〔位 2〕的直读单源通道）
 *        + alphonse 卡轴向条纹图案〔黄底 + 绿/乳白纵条纹角向图案 + 节间连续/
 *        过节变化 + 新秆红粉 ageT 低段——**色层路由零几何差分**〕+ 节弱节律
 *        纹理按归一弧长消费 + 风动秆级悬臂（**管组 aBend = (归一弧长)² 逐
 *        顶点**——梢段响应集中门控；multiplex 秆径族内最细 ⇒ 悬臂敏感度偏
 *        柔读向为 3b 幅度面输入，位 6）
 *      1 卡组（叶簇聚合卡 + Low 梢团卡 + Canopy 整丛叶幕壳卡——v ∈ [2.0,
 *        2.97] ⊂ [2,3)）——canopy 件：线形叶簇 SDF（1 卡 = 末级小枝 **5–12
 *        叶**密簇〔vs moso 2–4 / nigra 2–3——密簇端 2–4 倍档，近缘差分③〕
 *        ——卡内线形单叶轮廓 5–16 × 0.7–1.6cm / 长宽比 ≈7–16 / 两面色 / 两列
 *        羽状排布归 3b SDF 内部；卡色统计 jitter = 卡组 aLeafRand〔posHash〕）
 *        + 风动叶簇高频细颤（aSeed 实例级 + aBend 卡级——卡组 aBend = 家族
 *        公式 hw = 节位高度权重〔梢端随动〕）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（秆 0 / 卡 1，D15
 *      免组膨胀）；customProgramCacheKey 含 level 唯一（材质侧 3b 消费——
 *      F4）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位随 level 匹配
 *      ；不随卡分叉——双卡共享深度链，色不进深度）。
 *
 * **双卡缓存契约（D44——观秆色卡，色层路由非几何二态）**：default ∥
 *      alphonse 两卡 **geometry 逐位恒等**（几何函数零 preset 参 = 结构性保证
 *      〔F5〕，presetSplitsGeometry **不声明**——缺省 = 色不进几何 ⇒
 *      ProceduralSourceCache 跨卡共享 geometry/customDepthMaterial 单份、主
 *      material 按条目私有〔D44 #3〕）；preset 仅透传 createMultiplexMaterials
 *      色层路由（default = 原变种绿秆常态〔弱龄相谱——幼秆青绿+薄白蜡粉 →
 *      老秆绿光滑黄绿方向，白蜡粉归 ageT 低段属性不建独立色层路由，位 2〕∥
 *      alphonse = 花秆小琴丝竹 cv. Alphonse-Karr 品种相〔**跨基因型品种卡
 *      谱位**——三卡谱位记档：moso powder 幼相特化 ∥ nigra mature 成熟相
 *      特化 ∥ multiplex alphonse 品种相；条纹 = 品种级稳定特征非龄相 Spec §5
 *      Verified〕）。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（族先例同款记档）。
 *
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 MULTIPLEX_PRESET_COLOR_ANCHORS 消费〔F1 单源在
 *      profile——Step 2 冻结十键：default 秆两键 + alphonse 秆四键 + 叶两面
 *      + 冠双行〕，色值零双写零手写十六进制）**：default = 原变种绿秆常态
 *      （**#4d7a4d** = ANCHORS.crown 混龄远读冠色——密叶幕绿主导 × 绿秆线
 *      + 深浅龄相微差调暗〔Spec §7 远景「密丛竖线列节奏 + 伞形叶幕团块连续
 *      带状绿量」Verified〕）/ alphonse = 花秆品种相（**#8a9a5e** =
 *      ANCHORS.crownAlphonse——黄底秆线 + 绿叶幕混合的黄绿远读调）。无
 *      autumn/winter 键（常绿竹四季常青 Spec §5——键控无先例不触发，三成员
 *      同判）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：箨/花果/笋（Step 1 三不建复核成立 + 本种特有候选三查
 *      ——基部枯箨堆积〔枯色调制弱读向候选归 3b 记档〕/竹蔸/幼秆刺毛）、
 *      竹枝管（mm–cm 级 @消费距亚像素——挂点阵承载）、壁厚（立秆无剖面视面
 *      ——契约记档）、竹鞭/地下系统、凤尾竹 cv. Fernleaf / 观音竹 var.
 *      riviereorum（矮绿篱位域外不混入 Spec §6）、黄纹竹/银丝竹/小叶琴丝竹
 *      （花秆谱其余栽培型域外——仅 Alphonse-Karr 入卡）、竹篱密植参数
 *      （每米 3–5 丛株距 20–30cm Single-source [7]——位 5 不进 profile，Step 4
 *      语境横照布置面 + T003 联动记档）——详见 multiplexShapeProfile 模块头
 *      Unknown/不消费记档。
 *
 * LOD（T030.3 四档交付——**沿族带零新带**，位 3：§5.2 竹族行锁定值共享不为
 *      成员开带）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 *      四档同 rng 流同骨架（档间不变量——发射计划见 multiplexGeometry 模块
 *      头）；levels 声明三构建档（D27 首版最小化 [{id}]）；**representations
 *      ['high','mid','canopy']**（族先例链 High → Mid → Canopy → Culled——
 *      'low' 构建能力声明于 levels 不进运行链〔cedrus/miscanthus/moso/nigra
 *      同构〕；**canopy 内容 = multiplexGeometry buildMultiplexCanopyGeometry
 *      独立工厂〔丛剪影合并：外缘 8 代表管 + 伞形整丛叶幕壳 = 328 恒值——
 *      independentCanopy 通道第三例 + 丛生式合并首例，位 3 裁定②/位 4；非
 *      BroadleafCanopyProxy 通道〕，speciesRegistry multiplex 行
 *      independentCanopy 行字段声明 + CanopySourceCache 分流接线归 3c/合并轮
 *      ——本文件不触共享注册表〕）。
 * LOD 预算实测记档（预算制 D19.8——沿 §5.2 竹族行〔2026-11-09 锁定〕不回写；
 *      Step 3a 探针 2026-11-11 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽恒等
 *      ——盘数 w ∈ [13,20] 涌现带 = 枝下高比 0.09–0.18〔slot-4 疏枝相
 *      0.28–0.38〕× 22 节结构性涌现，工程推导值 Spec 无枝盘直句不冒充现实
 *      锚〕，期望值单源 = bamboo-engineering-baseline.json multiplex 行——
 *      harness 消费，生成器首产回填〕）：
 *      **High 5863–7051 ⊂ ≤ 8000**（每秆 = 秆管 22×5×2 = 220 + 顶帽 5 +
 *      节环 10×盘 + 卡 12×盘 = 225+22×盘/秆——丛 total = 2475+22×Σ盘；实测
 *      Σ盘 154–208 ⊂ 涌现包络 220（11×20 盘）⇒ 账目上界 7315 账位 88%——
 *      〔带沿反推：(5863−2475)/22 = 154 / (7051−2475)/22 = 208；208 对应
 *      账位 = 2475+22×208 = 7051 = 8000×88.1%〕
 *      位 3 预警「成年 40–100 秆逐秆外推 High ×40 ≫8000」由工程丛秆数定档
 *      11 × 节数 22 体型缩 × radial 5 细秆降档联动规避，profile 模块头丛生
 *      密丛预算适配记档的实测承证）；**Mid 2940–3288 ⊂ [2000, 4000]**
 *      （radial 4 派生 + 节环并入轮廓 + 枝盘 stride 2——结构式 1980 +
 *      12×Σ⌈盘/2⌉，带内中段）；**Low 恒 1496 ⊂ [700, 1600]**（连续管
 *      segs 12×5×2 = 120 + 梢团卡 8×2 = 16 → 136/秆 ×11——23 站均匀 13 站
 *      映射恒保末站；族先例构型零发明）；**Canopy 恒 328 ≤ 600**（**丛剪影
 *      合并**——外缘 8 代表管 × radial 4 × 4 段 = 256 + 伞形整丛叶幕壳 2 带
 *      × 9 方位 × 交叉双卡 = 72；vs nigra 逐秆 36/秆 ×11 = 396 的合并构型
 *      ——位 3 裁定②主位：丛生密丛远档身份 = 丛剪影，40–100 秆逐秆外推
 *      1280+ ≫600 由合并规避）；rng 四档恒等 4433、minY 四档恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildMultiplexGeometry } from '../tree/multiplex/multiplexGeometry';
import { MULTIPLEX_PRESET_COLOR_ANCHORS, MULTIPLEX_SHAPE_PROFILES } from '../tree/multiplex/multiplexShapeProfile';
import type { MultiplexCardPresetId } from '../tree/multiplex/multiplexShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createMultiplexMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，moso/nigra 同构〕+ 色锚单源 MULTIPLEX_PRESET_COLOR_ANCHORS
// 在 profile（Step 2 冻结十键——本文件 swatch 同源消费）+ 双域 v 域常量
// MULTIPLEX_CARD_V_DOMAINS 与阈值 MULTIPLEX_UV_DOMAIN_THRESHOLD（**F2 冻结
// 接口：3a multiplexGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧
// 逐位相等**——合并对账位，单源方向 = 3a 几何侧）
import { createMultiplexMaterials } from '../tree/multiplex/multiplexMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色 / alphonse = ANCHORS.crownAlphonse 花秆黄绿远读端〔3c
 *  CROWN_PRESETS 双行同源——3c 接线经同一导出〕） */
const MULTIPLEX_PRESET_SWATCH = {
  default: MULTIPLEX_PRESET_COLOR_ANCHORS.crown,
  alphonse: MULTIPLEX_PRESET_COLOR_ANCHORS.crownAlphonse,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_multiplex',
  name: '孝顺竹',
  category: 'plant',
  tags: ['植物', '竹', '孝顺竹', '凤凰竹', '慈孝竹', '蓬莱竹', '簕竹属', '禾本科', '竹亚科', '丛生竹', '常绿', '绿篱竹', '庭园点缀丛', '竹篱', '丛单元', '分节秆', 'bamboo', 'multiplex', 'Bambusa multiplex'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.3 八槽形态向量——体量 × 姿态〔弯垂 + 园林疏枝〕 × 龄相混置差异轴展开，moso/nigra 同构；**branchStart 域首次入槽差异**〔满秆常态 ↔ slot-4 园林疏枝双层口径 Spec §3〕；结构计数/身份类跨槽恒等不进槽）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖——moso/nigra 同值；抱团密丛的实例级 hue 抖动幅度若需收窄归后续视觉裁定回填）
  triangleCount: 6919, // 实数 = slot-0 锚点 High 档结构计数（11 秆 × [管 220 + 顶帽 5 + 节环 10×盘 + 卡 12×盘]，Σ盘 202 涌现——Step 3a 探针 2026-11-11 实测；多档起声明面取细模档；账目带 5863–7051 ⊂ ≤8000，期望值单源 = 基线 multiplex 行〔生成器首产回填〕）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（cedrus/miscanthus/moso/nigra 同构链 High → Mid →
  // Canopy → Culled——'low' 构建能力不进运行链）；canopy 内容 =
  // multiplexGeometry buildMultiplexCanopyGeometry 独立工厂（**丛剪影合并**：
  // 外缘 8 代表管 + 伞形整丛叶幕壳 328 恒值——independentCanopy 通道第三例 +
  // 丛生式合并首例，位 3 裁定②/位 4；非 BroadleafCanopyProxy 通道）；
  // speciesRegistry multiplex 行 independentCanopy 行字段 + CanopySourceCache
  // 分流接线归 3c/合并轮（本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族第三成员——taxonomy bamboo family 既有值（moso 首例已入值域枚举；本行零新增。EXPECTED_TAXONOMY/EXPECTED_PRESETS 登表行 + phase1/bootstrap 幂等清单插行归 3c 接线轮——接线前入口测试不含注册面断言〔028.x 预期红先例〕）
  // 色卡（T030.3 两卡——裁定 2：default 原变种绿秆常态身份卡〔散布链恒
  // default〕+ alphonse 花秆品种相观秆变体〔D44 #7 证据链完整 Verified Spec
  // §5 建卡——**跨基因型品种卡谱位**：三卡谱位记档 moso powder 幼相特化 ∥
  // nigra mature 成熟相特化 ∥ multiplex alphonse 品种相，herb 观花类卡内容
  // 分源同构〕；无 autumn/winter〔常绿四季常青——键控无先例不触发〕、无
  // 变体卡〔凤尾竹/观音竹矮变型域外 Spec §6 记档归族门〕；swatch 两处同源：
  // default = ANCHORS.crown / alphonse = ANCHORS.crownAlphonse——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·绿秆抱团丛', swatch: hexOf(MULTIPLEX_PRESET_SWATCH.default) },
    { id: 'alphonse', label: '花秆·黄金间碧玉', swatch: hexOf(MULTIPLEX_PRESET_SWATCH.alphonse) },
  ],
  // 双卡 geometry 恒等（F5——preset 仅透传材质工厂，几何零差分：alphonse = 3b
  // 轴向条纹图案〔黄底 + 绿/乳白纵条纹 + 新秆红粉 ageT 低段〕色层路由，绿秆
  // 常态已在 default ageT 谱承载）⇒ 不声明 presetSplitsGeometry（缺省 = 色不
  // 进几何：跨卡共享 geometry/深度链，D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-11：h 4.8806–6.8872 /
    // w 2.8697–3.9407——弯垂读向的弧长-垂直高差内含〔heightDomain 全槽 ⊆
    // [4.0, 7.0] ⊂ 物种带 4–7m：slot-2 上限域涌现 6.89 / slot-1 下限域涌现
    // 4.88〕；外沿取整对账：min 向下 / max 向上——4.8806→4.88 / 6.8872→6.89 /
    // 2.8697→2.86 / 3.9407→3.95。物理展幅 = clumpRadius 0.45 抱团散布圆域 +
    // branchReach 0.50–0.85 伞形冠沿 + 卡外伸共构〔抱团密丛〕；与基线 bboxBand
    // multiplex 行同数对账）
    heightRange: { min: 4.88, max: 6.89 },
    widthRange: { min: 2.86, max: 3.95 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.3 八槽形态向量——moso/nigra
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return MULTIPLEX_SHAPE_PROFILES[Math.min(slot, MULTIPLEX_SHAPE_PROFILES.length - 1)]!;
  }
  return MULTIPLEX_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（裁定 2：default = 原变种绿秆常态身份卡〔散布链恒
  // default〕）：**仅透传材质工厂色层路由——几何零差分**（F5：几何函数零
  // preset 参 = 双卡 geometry 逐位恒等的结构性保证；MultiplexCardPresetId 双值
  // 卡位——未知卡 id 回退 default）
  const preset: MultiplexCardPresetId = params?.preset === 'alphonse' ? 'alphonse' : 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildMultiplexGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // moso/nigra 同构）：culm = 秆组材质（弱龄相谱两端 lerp + alphonse 轴向条纹
  // ——管组 aLeafRand = ageT / aBend = 弧长² 悬臂）/ canopy = 卡组材质（线形
  // 叶簇 SDF 5–12 叶密簇 + 高频细颤）/ canopyDepth 不随卡分叉（双卡共享深度链
  // ——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createMultiplexMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
