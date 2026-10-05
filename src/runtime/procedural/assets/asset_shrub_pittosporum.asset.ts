/**
 * runtime/procedural/assets/asset_shrub_pittosporum —— 程序化植物资产：海桐
 * （*Pittosporum tobira* (Thunb.) W. T. Aiton in Hort. Kew.〔FRPS 35(2):6 条目 3
 * 正名海桐——历史异名 *Evonymus tobira* 与 014.1 冬青卫矛无实质亲缘记档防混〕，
 * 海桐科 Pittosporaceae 海桐属常绿灌木或小乔木），T014.2 灌木族**第二成员**——
 * **shrub family 第二消费者（taxonomy 1→2）+ ShrubShapeProfile 契约转正例
 * （D37.2 六步——草案 51 字段第二例消费逐字段复核后定稿标记）+ 灌木族首例观花
 * 常绿灌木（blossom 双卡 = cerasifera 型第六例花叶同放）+ 轮盘簇卡族内第二卡式
 * 首例（挂点律差分承重——枝顶假轮盘聚顶）+ 银边 variegata 材质级变体卡**。
 * 方法复制自冬青卫矛 asset_shrub_euonymus（**主参照——同族最近先例**：入口契约
 * 组织 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 + LOD 三档 + 资产模块
 * 头账目口径），公园消费态绿篱/丛植中龄个体 ≈1.5m〔P1 灌丛帧 1.2–1.5m 高位中位
 * 承重——Spec §2 照片灌丛态 1.2–1.5×1.5–2m〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 **42425**〔slot-0
 * 三档 × 双卡六组合真流实测——骨架/干/枝/簇位生成不读 preset，preset 只进「消费
 * 后映射」〔default 全存活卡 → 轮盘叶卡 ∥ blossom 顶位外代花位置换 + 顶位内代
 * 奇方位伴生减载——pittosporumGeometry 模块头设计①②③〕；**variegata = 材质级
 * 变体卡**：几何与 default 共享〔入口路由归一 'default'——三卡同槽同 rng 流的
 * 结构性保证〕），几何生成全部在 ./tree/pittosporum/pittosporumGeometry（多干
 * 基盘丛发射骨架〔euonymus 整体复制〕+ 轮盘簇卡/花簇卡双卡语言 + 通透过滤 +
 * minY 精确贴地）——**果不建模**（蒴果开裂露红黏籽 @25m 亚像素/@4m 边缘 + 栽培
 * 结实率低志书级——**灌木族果卡线候选第三数据点**记档归族门，零果字段）；全部
 * 数值依据 docs/research/pittosporum-reference.md Spec **@1.0**（主代理 D38 终审
 * 2026-10-05：两路独立重拉零语义修正），逐字段注释见
 * ./tree/pittosporum/pittosporumShapeProfile（Step 2 交付）。
 * 形态参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**第二真实
 * 消费者——014.2 契约转正例**，D37.2：51/51 全消费零字段增删 + 两 doc 泛化）；
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽
 * 种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落
 * slot-0 锚点 morphSeed（morphSeedOf('asset_shrub_pittosporum', 0)——与
 * ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：公园消费态丛植锚 ≈1.5m 高（P1 灌丛帧 1.2–1.5m 高位中位
 * 承重 + 消费绿篱/球 0.8–1.5m 上段合域；6m 小乔木化 = 老株语境域外记档——
 * Spec §2 两型分置）；8 槽实测带（双卡合读，High 档，**3a 回调轮 2026-10-05
 * 复测**——pittosporumProbe 8 槽 × 3 档 × 双卡横扫）高 **1.08–2.29m** / 宽
 * **0.90–2.13m**（slot-4 小体量 ≈1.1〔消费绿篱下段〕/ slot-3 大体量 ≈2.3〔灌丛
 * 态典型 1.5–4m 下段 + 偏高段槽设计位〕——体量序涌现面成立；w/h 全带 0.79–1.17
 * ⊂ 灌木族工程带 [0.74, 1.22]——014.1 首定义带内〔slot-1 偏丛压窄端 / slot-2
 * 宽扁压宽端〕）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/pittosporum/
 * pittosporumMaterials——3b 已交付〔冻结命名 createPittosporum* 三工厂 +
 * buildPittosporumMaterials 单入口三件套 + PITTOPORUM_PRESET_COLOR_ANCHORS
 * 色锚单源〕；按 uv v 域三域分流〔**族内首例三域卡组——冻结接口②**：叶轮盘域
 * v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——014.1 修复轮族契约）/ 花簇域
 * v ∈ [3.0, 5.95]（u = 逐卡相位——花木族花卡契约，方案 A 平移不变折叠）/ 皮域
 * v ∈ [6.0, 6.97]（逐管归一弧长——枝龄梯度 twigColor↔oldStemColor 消费面）；
 * 域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3180 恒等口径）—— bark 件：
 *        **皮语言不立号第二例维持**（老干谱系 Unknown + 多干灌木叶幕密生皮面
 *        近距可见度低；**枝龄 v 域门控色分置**〔euonymus 首例法第二消费者〕：
 *        v∈[6.0,6.5) 老干灰褐 ↔ v∈[6.5,7.0) 小枝褐——「嫩枝被褐色柔毛」双志书
 *        读向；**bark 配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（轮盘叶卡 + 花簇卡〔blossom〕——三域卡组）—— canopy 件：叶轮盘
 *        SDF（**极坐标扇区放射轮**〔cedrus 莲座方法跨族〕+ euonymus 倒卵叶包络
 *        派生 + **圆钝微凹先端 emarginate 库内新差分位** + **全缘零齿载波**
 *        〔族内叶缘差分——vs euonymus 上半钝齿〕+ 中脉淡色弱表达 + 缘微卷暗带）
 *        + 花簇 SDF（**团簇卡跨族第四消费者带外**：斜枝列梳 + 伞形团链 + 朵级
 *        五瓣倒披针离生色层 + **同簇白→乳黄转色双色场族内新读向** + 花梗黄褐）
 *        + variegata 缘白带（径向缘带中档带宽——与 default 共享叶轮盘 SDF 字符串）
 *        + 风动（aSeed 整丛缓摆**灌木缩档** + aBend 卡级快颤**两档 uv.y 3.0 域
 *        路由**——花簇卡高频低幅 / 叶轮盘卡中频中幅）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回 buildPittosporumMaterials 三件套的 canopyDepth
 *      件（档位匹配；**不随卡分叉**——三卡共享深度链，koe「深度色无关」先例同款；
 *      SDF alpha 与表面材质共享同一 GLSL——shadow-visual-sop §1.4）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——**两卡种共用变奏宿主**；花卡 uv.u 同值双消费；
 *      皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降——两卡种同公式；皮组
 *      恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；
 *      vTreePos/vCardNrm = 3b varying 接线（风前树位/花簇横向重建——几何侧零
 *      额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true，第十
 *      消费者）**：preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)
 *      ——树类池键原生支持）；**default/blossom 两卡 geometry 不同**（default
 *      全轮盘卡人口 vs blossom 花位置换 + 伴生减载卡人口——卡内容分源；variegata
 *      与 default 共享 geometry），yedoensis/euonymus 3c 修复机制直接复用：
 *      ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡零
 *      共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——
 *      非阻塞：default = 常绿深绿满丛正是散布背景主用例）。
 * **色卡三卡（D44——三处同源纪律：本表 swatch 与 CROWN_PRESETS 冠色行均
 *      import 材质侧 PITTOPORUM_PRESET_COLOR_ANCHORS 消费〔单源在材质侧——
 *      euonymus 同型 DAG：profile 未含 preset 色锚位〕，色值零双写零手写十六
 *      进制；blossom 远读混相与 variegata 远读混相为锚表派生值〔算术混色单源
 *      导出，见 PITTOPORUM_CROWN_BLOSSOM_COLOR / PITTOPORUM_VARIEGATA_SWATCH
 *      注〕）**：default = 长季·常绿深绿满丛（**#31623e** 深绿光亮〔四源「上面
 *      深绿色，发亮」——osmanthus #38683a 深绿谱位对位独立取值，同绿对教训；
 *      G−R = 49 / 亮度 79 深绿暗端；光泽由 roughness 0.45 承载〕——**常绿身份
 *      卡**）/ blossom = 花季·白花簇远读混相（深绿冠 × 白簇点层 ≈ 82:18 混相
 *      ——顶生伞形白簇远读「绿冠泛白花雾」；白 #f5f2e8 ↔ 乳黄 #e8dcae 同簇
 *      转色两端的中点为簇色端）/ variegata = 银边·乳白缘带远读混相（深绿底 ×
 *      乳白缘带 'Variegatum'/'Variegata' 双源——缘带中档带宽 0.19 的远读亮度
 *      加权混相）。**冠变干不变**：三卡干/骨架/皮相同渲（枝龄梯度两色），远景
 *      canopy 冠色随卡（default/blossom 两行 = BROADLEAF_CANOPY_CROWN_PRESETS
 *      灌木第二键——经 ANCHORS.leaf / PITTOPORUM_CROWN_BLOSSOM_COLOR 同源；
 *      variegata 远景读向 = 深绿冠微偏差不建行〔500 面级 canopy 观距变体边带
 *      不可辨——物种表 default 兜底，euonymus aurea/albo 同判〕）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，
 *      缓存会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（蒴果开裂红籽 4mm 近景——**灌木族果卡线候选第三数据点**
 *      归族门）、香（花簇即芳香视觉载体——零独立代理位，裁定 6）、侧脉 6–8 对
 *      （近距亚像素弱层归族级）、叶背色差（Spec Unknown 不作 Inferred 立——
 *      零 gl_FrontFacing 色路）、绿篱/海桐球修剪消费态（组合维度缺口第二例记档
 *      归族门，承 014.1 金边×clipped）、blossom × variegata 组合卡（超单维
 *      preset——组合维度缺口第二例同位记档）——详见 pittosporumShapeProfile
 *      模块头。
 * LOD（T014.2 三档交付，家族方法逐位复制）：build 透传 params.level（缺省
 *      'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同
 *      骨架/簇位决策（档间不变量、发射计划见 pittosporumGeometry 模块头；Mid
 *      卡掩码 j%2<1 = 16 选 8——族标准 Mid 子集语义；Low 隔 2 簇壳卡〔壳卡 =
 *      叶轮盘域簇心代表卡——**blossom Low 与 default 逐位恒等**：花簇域卡
 *      @Low 观距亚像素，档间连续语义记档〕）；levels 声明三档（D27 首版最小化
 *      [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 /
 *      Mid 2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（**3a 回调轮
 *      2026-10-05 复测**，规范种子——pittosporumProbe 全表）：**High 总面
 *      5934–8482**（slot-0 default 皮 3180 + 叶卡 2227×2 = **7634** / blossom
 *      皮 3180 + 叶 1361×2 + 花 585×2 = 7072——结构性上限 12396〔皮 3180 +
 *      卡候选 4608×2，100% 存活最坏情形〕≤ 20000 的结构性保证见 profile 模块
 *      头算术摘要）；**Mid 总面 2836–3848**（皮 1188 + 存活卡 50% 掩码子集）；
 *      **Low 总面 820–924**（皮 420 + 隔 2 簇壳卡 = 入选簇 × 4）；rng 消费
 *      slot-0 三档 × 双卡六组合真流恒等 **42425**（快照锁——Structure/Lod
 *      测试）；minY 三档全 0。
 * 涌现带校准记档（Step 3c/4 探针回调输入——先例正常回路）：slot-0 涌现
 *      1.488/1.436（default/blossom——blossom 顶位外代花位置换 + 伴生减载的
 *      微压低读向；对 profile slot-0 heightDomain [1.42, 0.16] 域中值锚 1.50
 *      偏差 −0.8%/−4.3%——default ⊂ ±2% 一次锚准带、双卡合读 ⊂ ±10% 宽带
 *      〔euonymus 灌木小体量涌现带同款记档〕；3b 材质树高锚 1.50 同源直读
 *      无独立锚值——越带报回主代理不自行调带）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildPittosporumGeometry } from '../tree/pittosporum/pittosporumGeometry';
import { PITTOPORUM_SHAPE_PROFILES } from '../tree/pittosporum/pittosporumShapeProfile';
import type { PittosporumCardPresetId } from '../tree/pittosporum/pittosporumShapeProfile';
// 3b 交付（park-shader-agent）——冻结命名三工厂 + 单入口三件套
// buildPittosporumMaterials(level, preset) → { bark; canopy; canopyDepth } +
// 冻结导出 PITTOPORUM_PRESET_COLOR_ANCHORS（色锚单源）已按冻结接口落地。
import { buildPittosporumMaterials } from '../tree/pittosporum/pittosporumMaterials';
import { PITTOPORUM_PRESET_COLOR_ANCHORS } from '../tree/pittosporum/pittosporumMaterials';

// ── 锚表派生色（单源算术混色——禁手写十六进制；锚表无远读混相键的派生位）──────────

/** sRGB 通道算术混色（osmanthus crownBlossom「0.6×crownLeaf + 0.4×flower 算术」
 *  同式——工程定档的确定性派生，非第二真相源：基值仍全部来自锚表 import） */
function mixHex(a: number, b: number, t: number): number {
  const ch = (shift: number): number =>
    Math.round(((a >> shift) & 0xff) * (1 - t) + ((b >> shift) & 0xff) * t);
  return (ch(16) << 16) | (ch(8) << 8) | ch(0);
}

/**
 * blossom 花相远读冠色锚（**CROWN_PRESETS blossom 行专用**——osmanthus
 * crownBlossom「锚即为本行设」同型；材质锚表无远读混相键，本常量 = 锚表派生
 * 单源导出）：深绿冠 leaf #31623e × 顶生白簇点层（白 #f5f2e8 ↔ 乳黄 #e8dcae
 * 同簇转色两端中点 ≈ #efe7cb）按 **82:18** 混相——花簇卡面积占比 ≈16–20%
 * （slot-0 High 花卡 585 / 全卡 1946，卡宽域叶 0.08–0.12 vs 花 0.05–0.076 的
 * 面积折算）的远读「绿冠泛白花雾」定档；**非近景朵色两端锚** flowerWhite/
 * flowerCream（朵级近色归 3b SDF 域——远冠混相 vs 近景朵级双端各表，三端锚
 * 分工纪律）。meta swatch blossom 同源消费（远景读向 swatch = 远读混相——
 * osmanthus blossom swatch 同款）。
 */
export const PITTOPORUM_CROWN_BLOSSOM_COLOR = mixHex(
  PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
  mixHex(PITTOPORUM_PRESET_COLOR_ANCHORS.flowerWhite, PITTOPORUM_PRESET_COLOR_ANCHORS.flowerCream, 0.5),
  0.18,
);

/**
 * variegata 银边远读混相 swatch（材质级变体卡——euonymus aurea/albo 远读混相
 * 的锚表派生版）：深绿底 leaf × 乳白缘带 variegataMargin #eef0e2 按 **65:35**
 * 混相——缘带中档带宽 0.19（vs euonymus albo 很狭 0.14 / aurea broad 0.24 谱
 * 位）的远读亮度加权档（高亮窄带远读亮度主导而非面积加权——euonymus 混相注
 * 同判；0.35 权重 > 面积份额 = 非线性亮化）。仅 meta swatch 消费——canopy 不
 * 建行（变体边带远距不可辨，物种表 default 兜底）。
 */
export const PITTOPORUM_VARIEGATA_SWATCH_COLOR = mixHex(
  PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
  PITTOPORUM_PRESET_COLOR_ANCHORS.variegataMargin,
  0.35,
);

/** 三卡 swatch 表（default/blossom = 锚/派生锚单源；variegata = 派生混相——零手写十六进制） */
const PITTOPORUM_PRESET_SWATCH = {
  /** default 深绿光亮（= 锚 leaf #31623e——常绿身份卡；材质锚单源） */
  default: PITTOPORUM_PRESET_COLOR_ANCHORS.leaf,
  /** blossom 白花簇远读混相（= 派生锚 PITTOPORUM_CROWN_BLOSSOM_COLOR——CROWN_PRESETS blossom 行同源） */
  blossom: PITTOPORUM_CROWN_BLOSSOM_COLOR,
  /** variegata 银边远读混相（= 派生锚 PITTOPORUM_VARIEGATA_SWATCH_COLOR——swatch 专用） */
  variegata: PITTOPORUM_VARIEGATA_SWATCH_COLOR,
} as const;

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_pittosporum',
  name: '海桐',
  category: 'plant',
  tags: ['植物', '灌木', '海桐', '海桐科', '常绿', '绿篱', '滨海', '芳香', '观花', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.2 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 7634, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 3180 恒定 + 叶卡 2227×2——3a 回调轮 2026-10-05 复测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第二例入链**——南方/滨海绿篱双覆盖的远距圆丘剪影）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（恒 487 面——pittosporum 行随
  // 本 Step 接入 CANOPY_SPECIES + CANOPY_SPECIES 物种表；冠色覆写行 =
  // BROADLEAF_CANOPY_CROWN_PRESETS default/blossom 两行〔经 ANCHORS.leaf /
  // PITTOPORUM_CROWN_BLOSSOM_COLOR 与本表 swatch 同源〕）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第二消费者**（taxonomy 1→2——014.2 契约转正例：多干丛生 + 近地面密生 + 低矮体量域的木本生活型 = 灌木形态域〔ShrubShapeProfile 定稿态增量消费——51/51 全消费零字段增删〕）
  // 色卡（T014.2 三卡——待裁决位 7 裁定：default 身份卡 + blossom 结构级变体卡
  // 〔卡内容分源——花位置换 + 伴生减载〕+ variegata 材质级变体卡〔几何与 default
  // 共享〕；swatch 三处同源：default = ANCHORS.leaf 单源 / blossom = 派生锚
  // PITTOPORUM_CROWN_BLOSSOM_COLOR / variegata = 派生锚 PITTOPORUM_VARIEGATA_
  // SWATCH_COLOR——零手写十六进制；**冠变干不变**：三卡干/皮相同渲）
  presets: [
    { id: 'default', label: '长季·常绿深绿满丛', swatch: hexOf(PITTOPORUM_PRESET_SWATCH.default) },
    { id: 'blossom', label: '花季·白花簇远读混相', swatch: hexOf(PITTOPORUM_PRESET_SWATCH.blossom) },
    { id: 'variegata', label: '银边·乳白缘带远读混相', swatch: hexOf(PITTOPORUM_PRESET_SWATCH.variegata) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——yedoensis/euonymus 机制复制，仅此
  // 一处）：default/blossom 两卡 geometry 不同（default 全轮盘卡人口 vs blossom 花
  // 位置换 + 伴生减载卡人口——卡内容分源）——ProceduralSourceCache 读本字段令共享
  // 键含卡段（跨卡零共享）；variegata 与 default 共享几何（材质级变体）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**3a 回调轮 2026-10-05 复测**：h 1.08–2.29 / w
    // 0.90–2.13——双卡合读〔default/blossom 簇位表 rng 恒等，卡内容分源的卡域
    // 外伸差异 ⊂ 舍入位〕，pittosporumProbe 全表）。物种锚 slot-0 **1.488m 高**
    // （default / blossom 1.436——P1 灌丛帧 1.2–1.5m 高位中位承重 + 消费绿篱/球
    // 0.8–1.5m 上段合域）；体量差异轴 slot-4 ≈1.1〔消费绿篱下段〕/ slot-3 ≈2.3
    // 〔灌丛态典型 1.5–4m 下段 + 偏高段槽设计位——6m 小乔木化老株语境域外记档〕
    // ——⊂ 灌木域 [0.6, 2.2] 声明带工程外沿（slot-3 2.29 为偏高段槽设计位记档）；
    // w/h 全带 0.79–1.17 ⊂ 族工程带 [0.74, 1.22]（slot-1 偏丛压窄 / slot-2 宽扁
    // 压宽 = 谱带两端设计位）
    heightRange: { min: 1.05, max: 2.3 },
    widthRange: { min: 0.9, max: 2.15 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.2 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return PITTOPORUM_SHAPE_PROFILES[Math.min(slot, PITTOPORUM_SHAPE_PROFILES.length - 1)]!;
  }
  return PITTOPORUM_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 三卡卡位 id（T014.2 待裁决位 7 裁定）：**几何路由只分两卡源**
  // （blossom = 花位置换 + 伴生减载〔结构级分源〕；default/variegata → 'default'
  // 全轮盘〔variegata 材质级变体——几何与 default 共享，三卡同槽同 rng 流〕）+
  // 冠卡材质全三卡尾参（yedoensis 先例）；未知卡 id 回退 default（值域校验归
  // Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: PittosporumCardPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildPittosporumGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随三卡
  // 色域路由 / canopyDepth 不随卡分叉（三卡共享深度链——影 pass 卡影裁切，koe
  // 「深度色无关」先例同款；档位随 level 匹配）
  const { bark, canopy, canopyDepth } = buildPittosporumMaterials(level, presetForMaterials(params?.preset));
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}

/** 材质侧卡位路由（全三卡——blossom 结构级与 variegata 材质级都改冠卡配方；
 *  未知/缺省回 default，与几何路由同一 choke point 纪律） */
function presetForMaterials(preset: string | undefined): 'default' | 'blossom' | 'variegata' {
  if (preset === 'blossom' || preset === 'variegata') return preset;
  return 'default';
}
