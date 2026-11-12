/**
 * runtime/procedural/assets/asset_bamboo_propinqua —— 程序化植物资产：早园竹
 * （*Phyllostachys propinqua* McClure〔异名 *P. sapida* T. P. Yi；俗名沙竹；
 * 禾本科竹亚科刚竹属中小型常绿散生竹——**生产对象 = 原种志书口径〔竿高 ca. 6m /
 * 径 3–4cm / 中部节间 ca. 20cm〕，市场「早园竹」名义下的雷竹/早竹系
 * *P. violascens*（秆高 7–11m/径 4–8cm）数值域外不混入 + 「花秆早园竹」= 雷竹系
 * f. viridisulcata 品种卡无路 + 望江哺鸡 f. lanuginosa FRPS「难以确认」域外，
 * Spec §1 种名混用专节**〕），T030.4 **竹族第四成员 + 散生式第三例中位谱位承证 +
 * 竹径/园区背景消费语境承证位 + 基线生成器回填第二例消费**。入口契约组织方法
 * 复制自 asset_bamboo_nigra（组织对齐 organization.md §2——morphSeed → slot →
 * profile 路由 + preset 尾参路由 + LOD 三档透传 + customDepthMaterial 通道 +
 * 资产模块头账目口径），几何/结构语言见 ./tree/propinqua/propinquaGeometry 模块
 * 头（Step 3a 交付——nigra 同族方法复制 + 中密散生丛差异落位）。消费造型档 =
 * 园区背景密植带/竹径列植（Spec §8 双主位——epic #4 行口径；竹径式第二例
 * 〔moso 首例〕+ 园区背景密度差分承证〔园林密植轨 2–8 株/m² vs moso 疏林背景
 * 0.24–0.47 ≈8–17×〕）+ 点缀丛次位 的常态混龄散生丛 ≈7.0m 主秆锚域中值
 * 〔slot-0 锚 heightDomain [6.0, 8.0]；config 域全槽 ⊆ [5.0, 10.0] ⊂ 生产典型
 * 域 5–10m 三源 Verified〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 136/秆 × 3 draw（**rng 消费顺序即契约：双卡 × 四档恒等 4565/丛**〔Step 2
 * 模块头设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测回填
 * 基线 propinqua 行〕，结构计数类跨槽恒等 ⇒ 面数恒等——Lod/Structure 分件锁），
 * 几何生成全部在 ./tree/propinqua/propinquaGeometry（丛单元 11 秆 posHash 散布
 * clumpRadius 1.1 圆域〔散生谱系中密端 2.9 株/m²——moso 疏散 0.33 ↔ 本种中密
 * ↔ nigra 密集 5.5 ↔ multiplex 抱团 17.3 株/m²；「密集 ≠ 丛生」辨析链第三例
 * 承证位，Step 1 位 1 ②〕+ 分节秆 nodeCount 34 × 三段节间曲线归一 Σ=涌现秆高
 * 〔A5——**中部节间绝对值偏差记档：涌现 naive 7.0÷34×1.75 = 36.0cm ≈ Spec
 * 20cm Verified 的 ~1.8×（20cm 反推自然节数 52–61 撞族预算带不可行——profile
 * 模块头预算节完整记档；A6 改锁工程值带 [34,37]cm；偏差归族门复核非本 Step
 * 可裁）**〕+ 锥度内插 0.62〔刚竹属同属外推锚〕+ 梢部弯垂 tipDroop 0.44–0.62
 * 偏柔中段〔位 6 秆径 2–4cm 刚度低于 moso 大径秆〕+ 节环构件 nodeRidgeScale
 * 0.6〔两环近等高微隆 Verified——族内三档中位，Step 1 位 1 ④〕+ 枝盘挂点阵
 * 〔枝不建管——**每节二分枝一粗一细刚竹属族锚方位律回归**（multiplex 簕竹属
 * 3 枝簇生例外型不适用）+ clusterCardT 两卡/枝位〕+ 叶簇聚合卡〔每卡 2–3 叶
 * 收紧归 3b 卡内叶数——nigra 逐字同判 vs moso 2–4〕+ 四档派生
 * High/Mid/Low/Canopy〔independentCanopy 通道第四例〕）；全部数值依据
 * docs/research/propinqua-reference.md Spec **@1.0**（2026-11-12 落盘 + D38
 * 独立终审通过附 2 修正项；开工校验一致——任务书头 @1.0 = 当前 Spec 1.0），
 * 逐字段注释见 ./tree/propinqua/propinquaShapeProfile（Step 2 交付——**该文件
 * 只读**）。形态参数类型 = 竹族家族契约 ./tree/bamboo/bambooShapeProfile
 * （**转正定稿后第二消费者〔nigra 后 multiplex 首例、本例第三例纯消费——契约
 * 冻结现役 D31.2：32 字段全消费零增删；若现字段缺口即停手报主代理走 D31.2 最小
 * 必要修订，不静默改契约**〕）。build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_bamboo_propinqua', 0)——与 ProceduralSourceCache 传入值
 * 逐位一致：无参路径 = 缓存路径 = 同一棵锚点丛）。尺度参照真实早园竹：**消费
 * 主窗 5–10m 秆高 × 11 秆中密散生丛**（8 槽实测涌现带〔Step 3a 探针 2026-11-12〕
 * 高 6.0753–9.7139m / 宽 3.6083–4.9156m——弯垂读向的弧长-垂直高差内含；
 * 原点 = 丛底部中心 minY 精确 0〔丛单元贴地语义〕）。
 *
 * 材质分层表（materialIndex → 部件 → 材质；配方在
 * ./tree/propinqua/propinquaMaterials——3b 并行交付
 * **createPropinquaMaterials(profile, level, preset)** 冻结签名〔F5——
 * profile/level/preset 三参；返回三件套 { culm; canopy; canopyDepth }〕
 * （组序 [秆, 卡] 对位——nigra/moso 同构）；按 uv v 域双域分流〔**阈值 1.5**：
 * v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡；单源 propinquaGeometry
 * PROPINQUA_CARD_V_DOMAINS + PROPINQUA_UV_DOMAIN_THRESHOLD（F2——3b 侧本地
 * 同值字面量，合并对账逐位核对；与 moso/nigra/multiplex 域常量同值 = 族内卡
 * 语言域统一）〕：
 *      0 秆组（秆管 + 节环 collar + 顶帽——v ∈ [0.0, 0.97] ⊂ [0,1) 逐秆归一
 *        弧长）——culm 件：弱龄相谱两端 lerp（**管组 aLeafRand = per-culm 龄相
 *        参数 ageT ∈ (0,1) per-culm 常值**——3b 秆色 幼白粉绿 #5f8c55 → 老浅
 *        绿黄绿 #8ca05a〔弱谱两端锚，multiplex 弱谱同档非 nigra 四点谱——端间
 *        插值律归 3b〕与 powder 卡 ageT 分布重映射〔位 2——色层路由零几何差分〕
 *        的直读单源通道 + 节间分段纹理 + **幼秆白粉带状〔节下白环带显著 [13]〕
 *        与基部数节暗紫带绿〔FRPS 单载志书权威承重——幼相双特征组合族内唯一〕
 *        = ageT 低段 × 节位低段双门控弱读向〔位 2 ①——不建独立色层路由非器官〕
 *        按归一弧长消费** + 风动秆级悬臂（**管组 aBend = (归一弧长)² 逐顶点**——
 *        梢段响应集中门控，位 6 偏柔读向为 3b 幅度面输入；树高锚常量
 *        PROPINQUA_WIND_H_SCALE 回调位归主代理裁定窗——nigra O-3 / multiplex
 *        O-4 先例同位不预判）
 *      1 卡组（叶簇聚合卡 + Low 梢团卡 + Canopy 叶幕壳卡——v ∈ [2.0, 2.97]
 *        ⊂ [2,3)）——canopy 件：披针/带状披针叶簇 SDF（1 卡 = 末级小枝 2–3 叶
 *        聚合〔Verified [1][2]——nigra 逐字同判收紧〕——卡内单叶轮廓/单叶
 *        7–16 × 1–2cm〔Verified——**族内最大叶**，近缘差分③〕/长宽比 ≈3.5–16
 *        〔换算 Inferred〕/两面色/每卡 2–3 叶归 3b SDF 内部；卡色统计 jitter =
 *        卡组 aLeafRand〔posHash〕——3b GLSL hash 派生色抖）+ 风动叶簇高频细颤
 *        （aSeed 实例级 + aBend 卡级——卡组 aBend = 家族公式 hw = 节位高度权重
 *        〔梢端随动〕）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（秆 0 / 卡 1，D15
 *      免组膨胀）；customProgramCacheKey 含 level 唯一（材质侧 3b 消费——
 *      F4）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位随 level 匹配
 *      ；不随卡分叉——双卡共享深度链，色不进深度）。
 *
 * **双卡缓存契约（D44——观秆色卡，色层路由非几何二态）**：default ∥ powder
 *      两卡 **geometry 逐位恒等**（几何函数零 preset 参 = 结构性保证〔F5〕，
 *      presetSplitsGeometry **不声明**——缺省 = 色不进几何 ⇒
 *      ProceduralSourceCache 跨卡共享 geometry/customDepthMaterial 单份、主
 *      material 按条目私有〔D44 #3〕）；preset 仅透传 createPropinquaMaterials
 *      色层路由（default = 常态混龄三调相〔幼白粉绿 + 成绿 + 老浅绿黄绿三调
 *      同丛混置 Spec §6/§5 [14]——per-culm ageT posHash 抖动承载〕∥ powder =
 *      幼秆白粉特化相（**幼相双特征组合〔渐变厚白粉 + 基部暗紫带绿〕族内唯一
 *      Spec §5——FRPS=FOC 双源白粉 Verified + 暗紫基段 FRPS 单载志书权威承重；
 *      3b ageT 分布重映射幼龄主导——**强度档低于 moso powder**〔单特征 vs
 *      厚白粉+柔毛双特征，位 2 ③记档〕；**moso powder 幼相特化同型第二例**——
 *      与 nigra mature 成熟相特化方向相反 = 物种观秆价值位差异非结构差异，
 *      位 2〕）。散布路径 provideSource 不携 preset → 散布实例恒 default 卡
 *      （族先例同款记档）。
 *
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 PROPINQUA_PRESET_COLOR_ANCHORS 消费〔F1 单源在
 *      profile——Step 2 冻结八键：秆龄相两端 + powder 两键 + 叶两面 + 冠双行〕，
 *      色值零双写零手写十六进制）**：default = 常态混龄相（**#557d4e** =
 *      ANCHORS.crown 混龄远读冠色——翠绿叶幕主导 × 绿秆线 + 幼秆白粉调亮 +
 *      老秆黄绿调混置〔Spec §7 远景「散布竖线列高密屏相 + 弱龄相混调」
 *      Inferred〕）/ powder = 幼相白粉特化相（**#96ab8d** = ANCHORS.crownPowder
 *      ——白粉幼秆主导的粉绿远读调 + 叶绿顶盖混合；幼相特化第二例，D44 #7
 *      证据成立建卡档——两态证据 Spec §5 Verified）。无 autumn/winter 键（常绿
 *      竹四季常青 [6]——键控无先例不触发，四成员同判）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 *      不表达）：箨/花果（族内首例「志书零记载」型）/笋（Step 1 三不建复核
 *      成立 + 本种特有候选查证零——位 8）、竹枝管（mm–cm 级 @消费距亚像素——
 *      挂点阵承载）、壁厚 4mm（立秆无剖面视面——契约记档）、竹鞭/地下系统、
 *      雷竹/早竹系数值（域外不混入 Spec §1）、「花秆早园竹」金黄秆卡（品种卡
 *      无路）、望江哺鸡 f. lanuginosa（FRPS「难以确认」）、金镶玉竹/黄纹竹
 *      （DB11 同表域外观秆竹）、笋期三源分歧（物候短窗口归 D33.7）、园区背景
 *      密植轨/竹径列植间距（消费场景参数**不进 profile**——位 5，T003 联动
 *      记档）——详见 propinquaShapeProfile 模块头 Unknown/不消费记档。
 *
 * LOD（T030.4 四档交付——**沿族带零新带**，位 3：§5.2 竹族行锁定值共享不为
 *      成员开带）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 *      四档同 rng 流同骨架（档间不变量——发射计划见 propinquaGeometry 模块
 *      头）；levels 声明三构建档（D27 首版最小化 [{id}]）；
 *      **representations ['high','mid','canopy']**（族先例链 High → Mid →
 *      Canopy → Culled——'low' 构建能力声明于 levels 不进运行链
 *      〔cedrus/miscanthus/moso/nigra 同构〕；**canopy 内容 =
 *      propinquaGeometry buildPropinquaCanopyGeometry 独立工厂〔秆线管 352 +
 *      整丛叶幕壳 44 = 396 恒值——**nigra 恒 396 同构命中**（Step 2 初账逐位）；
 *      independentCanopy 通道第四例复用，位 4——非 BroadleafCanopyProxy 通道〕，
 *      speciesRegistry propinqua 行 independentCanopy 行字段声明 +
 *      CanopySourceCache 分流接线归 3c/合并轮——本文件不触共享注册表〕）。
 * LOD 预算实测记档（预算制 D19.8——沿 §5.2 竹族行〔2026-11-09 锁定〕不回写；
 *      Step 3a 探针 2026-11-12 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽恒等
 *      ——盘数 w ∈ [17,20] 涌现带 = 枝下高比 0.40–0.50 × 34 节结构性包络
 *      〔首盘 = ceil(ratio×34) ∈ [14,17] ⇒ 盘 = 34−首盘；工程推导值 Spec §2
 *      Unknown 不冒充现实锚——基线行 specAnchor = null 位 7〕，期望值单源 =
 *      bamboo-engineering-baseline.json propinqua 行——生成器首产回填，
 *      harness 消费）：
 *      **High 7305–7485 ⊆ ≤ 8000**（每秆 = 秆管 34×5×2 = 340 + 顶帽 5 + 节环
 *      10×盘 + 卡 8×盘 = 345+18×盘/秆——丛 total = 3795+18×Σ盘；实测 Σ盘
 *      195–205 ⊂ 涌现包络 220（11×20 盘）⇒ 账目上界 7755 账位 97%——位 3
 *      撞带预警〔DB11 成林 16–36 秆外推 High 9.8k–22k / Canopy 512–1152 双
 *      撞带〕由丛秆数工程定档 11 × 单秆降档〔radial 5 / 节数 34〕三联动规避，
 *      profile 模块头预算适配记档的实测承证）；**Mid 3836–3876 ⊂ [2000,
 *      4000]**（radial 4 派生 + 节环并入轮廓 + 枝盘 stride 2——结构式 3036 +
 *      8×Σ⌈盘/2⌉，上端带内——nigra 3828–3916 先例同型同段位）；**Low 恒
 *      1496 ⊂ [700, 1600]**（连续管 segs 12×5×2 = 120 + 梢团卡 8×2 = 16 →
 *      136/秆 ×11——结构计数恒等 ⇒ 恒值）；**Canopy 恒 396 ≤ 600**（秆线管
 *      4×4×2 = 32 + 叶幕壳双卡 2×2 = 4 → 36/秆 ×11——nigra 恒 396 同构命中）；
 *      rng 四档恒等 4565、minY 四档恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildPropinquaGeometry } from '../tree/propinqua/propinquaGeometry';
import { PROPINQUA_PRESET_COLOR_ANCHORS, PROPINQUA_SHAPE_PROFILES } from '../tree/propinqua/propinquaShapeProfile';
import type { PropinquaCardPresetId } from '../tree/propinqua/propinquaShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createPropinquaMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，moso/nigra 同构〕+ 色锚单源 PROPINQUA_PRESET_COLOR_ANCHORS 在
// profile（Step 2 冻结八键——本文件 swatch 同源消费）+ 双域 v 域常量
// PROPINQUA_CARD_V_DOMAINS 与阈值 PROPINQUA_UV_DOMAIN_THRESHOLD（**F2 冻结接口：
// 3a propinquaGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧逐位相等**——
// 合并对账位，单源方向 = 3a 几何侧）
import { createPropinquaMaterials } from '../tree/propinqua/propinquaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色 / powder = ANCHORS.crownPowder 幼相白粉远读端〔3c
 *  CROWN_PRESETS 双行同源——3c 接线经同一导出〕） */
const PROPINQUA_PRESET_SWATCH = {
  default: PROPINQUA_PRESET_COLOR_ANCHORS.crown,
  powder: PROPINQUA_PRESET_COLOR_ANCHORS.crownPowder,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_propinqua',
  name: '早园竹',
  category: 'plant',
  tags: ['植物', '竹', '早园竹', '沙竹', '刚竹属', '禾本科', '竹亚科', '散生竹', '常绿', '园区背景竹', '竹径竹', '丛单元', '分节秆', 'bamboo', 'propinqua', 'Phyllostachys propinqua'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.4 八槽形态向量——体量 × 姿态〔弯垂〕 × 龄相混置三差异轴，moso/nigra 同构；结构计数/身份类跨槽恒等不进槽）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖——moso/nigra 同值；弱龄相谱的实例级 hue 抖动幅度若需收窄归后续视觉裁定回填）
  triangleCount: 7485, // 实数 = slot-0 锚点 High 档结构计数（11 秆 × [管 340 + 顶帽 5 + 节环 10×盘 + 卡 8×盘]，Σ盘 205 涌现——Step 3a 探针 2026-11-12 实测；多档起声明面取细模档；账目带 7305–7485 ⊆ ≤8000，期望值单源 = 基线 propinqua 行）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（cedrus/miscanthus/moso/nigra 同构链 High → Mid → Canopy
  // → Culled——'low' 构建能力不进运行链）；canopy 内容 = propinquaGeometry
  // buildPropinquaCanopyGeometry 独立工厂（秆线管 + 整丛叶幕壳 396 恒值——
  // independentCanopy 通道第四例复用，位 4；非 BroadleafCanopyProxy 通道）；
  // speciesRegistry propinqua 行 independentCanopy 行字段 + CanopySourceCache
  // 分流接线归 3c/合并轮（本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族第四成员——taxonomy bamboo family 既有值（moso 首例已入值域枚举；本行零新增。EXPECTED_TAXONOMY/EXPECTED_PRESETS 登表行 + phase1/bootstrap 幂等清单插行归 3c 接线轮——接线前入口测试不含注册面断言〔028.x 预期红先例〕）
  // 色卡（T030.4 两卡——裁定 2：default 常态混龄三调相身份卡〔散布链恒
  // default〕+ powder 幼相白粉特化相观秆变体〔幼相双特征组合族内唯一——
  // D44 #7 证据成立建卡档，两态证据 Spec §5 Verified；moso powder 幼相特化
  // 同型第二例〕；与 nigra 卡方向差异：nigra mature = 成熟相特化 ∥ 本例
  // powder = 幼相特化——物种观秆价值位差异非结构差异；无 autumn/winter〔常绿
  // 四季常青——键控无先例不触发〕、无变体卡〔雷竹系花秆/望江哺鸡/金镶玉/
  // 黄纹域外 Spec §1 记档归族门〕；swatch 两处同源：default = ANCHORS.crown /
  // powder = ANCHORS.crownPowder——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·混龄散生丛', swatch: hexOf(PROPINQUA_PRESET_SWATCH.default) },
    { id: 'powder', label: '幼相·白粉观秆丛', swatch: hexOf(PROPINQUA_PRESET_SWATCH.powder) },
  ],
  // 双卡 geometry 恒等（F5——preset 仅透传材质工厂，几何零差分：powder = 3b
  // ageT 分布重映射〔色层路由〕，幼相白粉/基部暗紫已在 default ageT 低段 ×
  // 节位低段双门控承载）⇒ 不声明 presetSplitsGeometry（缺省 = 色不进几何：
  // 跨卡共享 geometry/深度链，D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-12：h 6.0753–9.7139 /
    // w 3.6083–4.9156——弯垂读向的弧长-垂直高差内含〔heightDomain 全槽 ⊆
    // [5.0, 10.0] ⊂ 生产典型域 5–10m 三源 Verified：slot-1 下限域涌现 6.08 /
    // slot-2 上限域涌现 9.71〕；外沿取整对账：min 向下 / max 向上——
    // 6.0753→6.07 / 9.7139→9.72 / 3.6083→3.6 / 4.9156→4.92。物理展幅 =
    // clumpRadius 1.1 散布圆域 + branchReach 0.55–0.90 冠沿 + 卡外伸共构
    // 〔中密散生丛〕；与基线 bboxBand propinqua 行同数对账）
    heightRange: { min: 6.07, max: 9.72 },
    widthRange: { min: 3.6, max: 4.92 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.4 八槽形态向量——moso/nigra profileForSeed
 * 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；
 * 非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0 标准组合（先例前后
 * 行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return PROPINQUA_SHAPE_PROFILES[Math.min(slot, PROPINQUA_SHAPE_PROFILES.length - 1)]!;
  }
  return PROPINQUA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（裁定 2：default = 常态混龄三调相身份卡〔散布链恒
  // default〕）：**仅透传材质工厂色层路由——几何零差分**（F5：几何函数零
  // preset 参 = 双卡 geometry 逐位恒等的结构性保证；PropinquaCardPresetId 双值
  // 卡位——未知卡 id 回退 default）
  const preset: PropinquaCardPresetId = params?.preset === 'powder' ? 'powder' : 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildPropinquaGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // moso/nigra 同构）：culm = 秆组材质（弱龄相谱两端 lerp + 白粉带状/基部暗紫
  // ageT 低段 × 节位低段双门控 + 节间/节环纹理——管组 aLeafRand = ageT /
  // aBend = 弧长² 悬臂）/ canopy = 卡组材质（披针叶簇 SDF + 高频细颤）/
  // canopyDepth 不随卡分叉（双卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createPropinquaMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
