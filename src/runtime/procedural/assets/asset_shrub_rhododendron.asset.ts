/**
 * runtime/procedural/assets/asset_shrub_rhododendron —— 程序化植物资产：杜鹃
 * （映山红）（*Rhododendron simsii* Planch.〔FOC 14: 260——杜鹃花科 Ericaceae
 * 杜鹃花属 subg. Tsutsusi；俗名链：**映山红**〔鲜红主读向名锚——长江以南春花
 * 红色系花海语义〕；异名 *R. indicum* auct. / *Azalea simsii*；种下 var.
 * *mesembrinum* 白粉 2.5–4cm 滇缅域外记档——裁定 9〕），T014.7 灌木族**第七
 * 成员**——**族内观花子域第三例 + 卡序反转惯例第三例（两例即惯例后首个纯消费
 * 验证）**+ **杜鹃花科灌木首例**（第七科——T013 跨族同科对位面清零后新开）+
 * **春花轴首例**（4–5 月春花〔D38 终审双源——任务书 3–5 预期修正〕vs 木槿夏花
 * 7–10 / 月季连续 4–9——花期轴三式收齐）+ **漏斗花冠构型族内首例**（合瓣漏斗
 * 5 裂：短管〔管长 ≈ 全长 1/3、口径 ≫ 管〕+ 端部 5 裂展开 + 上瓣深红斑域 +
 * 蕊环 10 药点外伸弯曲约与冠等长〔可辨中档〕+ 顶生簇 2–3(–6) 朵〔subg.
 * Tsutsusi 顶芽性状——vs rosa 集生簇腋位差分〕+ 花径 3.5–6cm ⊂ 卡宽近 1:1
 * 朵级真比例第三例）+ **花海密度承载语义**（满丛盛花簇生读向——hab2 花覆外冠
 * 六至七成 + 叶共存可辨）+ **互生单叶小卡族内第三例**（hibiscus/rosa 后——
 * 椭圆-倒披针 1.5–5cm + 先端短渐尖〔谱系第四位〕+ 全缘微反卷细齿最弱载波 +
 * 枝端簇生读向）+ **枝龄两段门控第七式**（嫩棕褐毛端 ↔ 老灰黄端——两段谱无
 * 中段 vs rosa 三段差分）+ **半常绿记档不建 winter 卡**（014.5/014.6 同处置）
 * + 果不建模第八例（蒴果 ≤10mm @M8 亚像素 + 无 Showy 句——果卡线第八数据点
 * 维持不建链）。
 * 方法复制自 rosa asset_shrub_rosa（**主参照——同族最近先例 + 观花子域直接
 * 前例**：入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 +
 * LOD 三档 + 资产模块头账目口径），消费造型档山地疏灌丛中龄多干开张近球形密
 * 丛盛花个体 ≈1.5m〔Spec 消费摘要体量主域 1–2(–2.5)m〔FOC "2(–5) m" / Bean's
 * 0.9–2.4m / FRPS 转引 "1–2(–3) m" 三源交集主域〕中位段；w/h 1.04 近球形
 * ~1:1 主锚 ⊂ 本资产裁定谱 [0.86, 1.20] ⊆ 族工程带 [0.74, 1.22]**无越带槽**
 * ——hab2 复核，裁定 8〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等〔slot-0
 * 三档 × 双卡六组合真流实测——骨架/干/枝/簇位/单叶位/花位候选生成不读 preset，
 * preset 只进「消费后映射」〔default L4 顶位簇候选末 n 位 j ≥ K−n → 顶生簇朵级
 * 漏斗花卡 ∥ foliage 恒全单叶卡——花路由结构性关闭，rhododendronGeometry 模块
 * 头设计①②③〕），几何生成全部在 ./tree/rhododendron/rhododendronGeometry
 * （多干开张近球形丛发射骨架〔6 干 4 级链 + 首过渡 ts 0.22 中低位分枝——开张
 * 近球形谱系〕+ 互生单叶列卡/顶生簇朵级漏斗花卡双卡语言 + 三域卡组 v 域 + 通透
 * 过滤 + minY 精确贴地）；全部数值依据 docs/research/rhododendron-reference.md
 * Spec **@1.0**（主代理 D38 终审 2026-10-12 通过：任务书 3–5 月花期预期修正为
 * 4–5 双源 + 承重锚复核），逐字段注释见 ./tree/rhododendron/
 * rhododendronShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 =
 * 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后第五纯消费成员**
 * ——51/51 逐字段消费零字段增删/改名/类型变化，稳定性第六轮续证〔014.3–014.6
 * 纯消费四例后本例续证——契约纯消费第五例预期达成，零 D31.2〕）；build 内做
 * morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落
 * slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_shrub_rhododendron', 0)——与
 * ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：**消费主档 1–2.5m × 开张近球形**（三源交集主域 FOC/
 * Bean's/FRPS——8 槽体量带 ≈1.07–2.08 ⊆ 主档）；8 槽实测带（双卡合读，High
 * 档，Step 3a 探针 2026-10-12）高 **1.130–1.999m** / 宽 **1.203–2.184m**（
 * 体量差异轴 8 槽 ⊆ 消费主档；slot-0 锚涌现 1.4880 ⊂ 锚 1.5 ±10% 宽带偏差
 * −0.8%）；**涌现 wh 0.858–1.120 ⊆ 族工程带 [0.74, 1.22] 无越带槽**（近球形
 * 谱收紧——vs rosa slot-2 1.274 微越记档；物理冠幅 = 干姿 + 枝级外拱 + 小卡
 * 外伸共构〔六先例同型〕）；**M8 机位档回归第六例**（1.5m 主体 ×5.4 ≈ 8m——
 * 任务书裁定 8 与 rosa/euonymus 同档；VIEW_TARGET_Y = 0.75 丛心中点——3c
 * Stage 定档）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/rhododendron/
 * rhododendronMaterials——**3b 交付 + 合并对账收口（2026-10-12 四项闭合）**：
 * buildRhododendronMaterials(level, preset) 单入口三件套 { bark; canopy;
 * canopyDepth } + 色锚单源 RHODODENDRON_PRESET_COLOR_ANCHORS **在 profile**
 * 〔Step 2 冻结——3b/注册面 import 消费，本表 swatch 与 3c CROWN_PRESETS 均自
 * 该导出，零手写十六进制〕；按 uv v 域三域分流〔**族内三域卡组第七数据点**：
 * 单叶域 v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——族级契约）/ 花域 v ∈
 * [3.0, 5.95]（u = 逐卡相位——花木族花/果卡契约，横向空间坐标由方案 A 位置
 * 投影重建，**归一分母 = 几何侧冻结导出 RHODODENDRON_FLOWER_CARD_W_MID =
 * 0.0475**〔rhododendronGeometry 单源——3b import 消费禁硬编码，合并对账①已
 * 收口〕）/ 皮域 v ∈ [6.0, 6.97]（逐管归一弧长——**枝龄两段 v 域门控第七式**
 * ：嫩枝棕褐毛端 twigColor〔「密被亮棕褐色扁平糙伏毛」三源一致〕→ 老枝灰黄端
 * oldStemColor〔Single-source〕——两段谱无中段，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3180 恒等口径）—— bark 件：
 *        **皮语言不立号第七例维持**（裁定 6——密丛皮面可见度低 euonymus 先例；
 *        两段谱系由枝龄 v 域门控两端承载；**bark 配方不读 preset**〔皮面跨卡
 *        恒等的材质面保证〕）
 *      1 冠卡（互生单叶列卡 + 顶生簇朵级漏斗花卡〔default〕——三域卡组）——
 *        canopy 件：单叶 SDF（**族内互生单叶第三例**：椭圆-倒披针包络 + 先端
 *        短渐尖〔apex 1.32 谱系第四位〕+ 楔形基 + 睫状细齿最弱载波〔远读全缘
 *        〕+ 两面糙伏毛哑光〔r 0.58 哑光端〕+ 下面淡灰绿 + 背光透射）+ 花 SDF
 *        （**族内观花子域第三例 + 朵级真比例第三例 + 漏斗构型首例**：朵位环 +
 *        合瓣阔漏斗 5 裂冠面 + 上瓣深红斑域 + 蕊环 10 药点〔暖褐药色端——
 *        可辨中档〕+ **四端点花色谱统计谱**〔鲜红主读向/深红/玫红/粉白稀——
 *        aLeafRand 宿主〕+ **外向微仰俯仰谱**〔花梗短 ca. 0.8cm 顶生花外向
 *        斜上 +5°–+30°——确定性散列派生零 rng，vs rosa 外向微俯差分〕+ **真
 *        比例直绘**〔物理花径 ≈0.88–0.96 卡宽 ⊂ 3.5–6cm 带内〕）+ 风动
 *        （aSeed 整丛缓摆〔1.5m 中小灌木档 0.021——rosa 同档同值〕+ aBend
 *        卡级两档 v 域路由——**花卡高频低幅快颤档**〔纸质漏斗瓣——hibiscus/
 *        rosa 花卡先例〕∥ 单叶卡中频中幅〔小叶卡惯量〕）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；花卡 uv.u 与 aLeafRand 同
 *      值双消费〔相位 + 花色谱统计谱一源〕；皮组恒 0）、aBend（风动摆幅权重，
 *      卡内根→尖非降——两卡种同公式，**花卡面卡契约实值**；皮组恒 0）；aSeed
 *      = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；vTreePos/vCardNrm
 *      = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset
 *      进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；
 *      **default/foliage 两卡 geometry 不同**（default 单叶 + 花混布人口 vs
 *      foliage 全单叶人口——卡内容分源；**卡序反转惯例第三例**〔default = 盛花
 *      满丛花被覆身份卡 ∥ foliage = 无花绿叶——两例即惯例后首个纯消费验证〕，
 *      pittosporum/viburnum/nandina/hibiscus/rosa 结构级分源第六数据点后第七例
 *      ），ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡零
 *      共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——非
 *      阻塞：default = 盛花满丛花被覆正是观花资产散布背景主用例〔观花身份资产
 *      default 即身份卡——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 RHODODENDRON_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·鲜红满丛（**
 *      #a45748** = crownBlossom 鲜红花被覆 × 暗绿叶的远距混相端 (164,87,72)
 *      ——R 通道主相暖红调〔「映山红」名锚鲜红主读向 + FOC "bright to dark
 *      red" 主的远读统计混相主位〕——**CROWN_PRESETS default 行同源**〔3c 接线
 *      ——裁定 9/10 双行〕）/ foliage = 无花·绿叶丛（**#417050** = ANCHORS.
 *      crownFoliage 叶绿锚 #335c46 远距提亮派生端 (65,112,80)——观花资产无花
 *      态冠色 = 远距读向端非近景记账位〔rosa crownFoliage 同构第三例〕；叶色
 *      两卡同源〔材质叶域 GLSL 逐字同源〕，foliage = 花后/非盛花读向的绿叶冠
 *      〔T024 'foliage' id 域消费者〕；**冠变干不变**：两卡干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决裁定 5——FOC/Bean's 无果观赏记载 + 蒴果 ≤10mm
 *      @M8 亚像素 + 花身份主导——**果卡线第八数据点维持不建链**）、winter 裸
 *      枝卡（半常绿两式口径记档不建卡——014.5/014.6 同处置，裁定 7；季相卡位
 *      归族门/Style 线）、clipped 卡（消费形制 = 山地疏灌丛自然丛）、变体卡
 *      （var. mesembrinum 白粉域外 + azalea 品种群域外记档归族门变体线——裁定
 *      9）、朵级开谢时相（盛花统计态表达零承诺——裁定 2）——详见
 *      rhododendronShapeProfile 模块头。
 * LOD（T014.7 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇
 *      位决策（档间不变量、发射计划见 rhododendronGeometry 模块头；**Mid 单叶
 *      卡掩码 j%2<1 奇偶位减载 + 顶位簇保花位延续**；**Low = 逐保留簇单叶壳卡
 *      + default 花面壳卡隔 1 取 1**〔观花资产花色冠混相无叶色承载位 ⇒ 花域
 *      壳卡 = 唯一承载——**Low 双卡几何互异**〔花面壳卡人口差〕vs nandina Low
 *      双卡恒等的记档差分——hibiscus/rosa 同判第三例〕）；levels 声明三档
 *      （D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-12，规范种子 morphSeedOf——rhododendron Structure/Lod 分件全表
 *      锁）：**High 总面 6476–8698 ≤ 20000**（slot-0 default 皮 3180 + 单叶
 *      2072×2 + 花 212×2 = **7748** / foliage 皮 3180 + 单叶 2284×2 = 7748
 *      ——**双卡同值**：花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关的结构性保证
 *      〔对账不变量 foliage.leafCards 2284 = default.leaf 2072 + flower 212
 *      ——hibiscus/rosa 守恒式第三例〕；结构性上限 10956〔皮 3180 + 卡候选
 *      3888×2〕）；**Mid 2688–3946 ⊆ [2500, 5000]**（K9 候选计划下 Mid 结构性
 *      足量——vs rosa mid upper-only 越下界记档的差分）；**Low default
 *      1216–1368 ∥ foliage 1136–1268 ⊆ [800,1600]**（Low 双卡互异 = default
 *      花面壳卡人口）；rng 消费 slot-0 三档 × 双卡六组合真流恒等（快照锁
 *      ——Structure/Lod 测试）；minY 三档 × 双卡全 0。
 * 涌现带校准记档：slot-0 涌现 1.4880（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 1.5 偏差 −0.8% ⊂ ±10% 宽带——**Step 3c 零校准回调
 *      〔派遣简报机位集定档即用〕**）；3b 材质树高锚 1.50m 本地单源直读（合并
 *      对账③——profile heightDomain 域中值 1.50 = 涌现 1.4880 偏差 0.8% < 2%
 *      容差锚维持；越 ±2% 锚准带归校准轮记档 rhododendronMaterials 模块头）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildRhododendronGeometry } from '../tree/rhododendron/rhododendronGeometry';
import {
  RHODODENDRON_CARD_PRESETS,
  RHODODENDRON_PRESET_COLOR_ANCHORS,
  RHODODENDRON_SHAPE_PROFILES,
} from '../tree/rhododendron/rhododendronShapeProfile';
import type { RhododendronCardPresetId } from '../tree/rhododendron/rhododendronShapeProfile';
import { buildRhododendronMaterials } from '../tree/rhododendron/rhododendronMaterials';
// 3b 交付（park-shader-agent）+ 合并对账收口（2026-10-12 四项闭合，3c 接线）：
// buildRhododendronMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口
// 三件套 + 色锚单源 RHODODENDRON_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结
// + 合并对账项②收口：profile 数值集胜出——冠色双键 crownBlossom/crownFoliage
// 均经同一导出）+ 花卡宽几何派生导出 RHODODENDRON_FLOWER_CARD_W_MID = 0.0475
// （项①——几何侧单源，材质 import 消费禁双写）+ 树高锚 1.50m（项③——域中值
// 偏差 0.8% < 2% 容差锚维持）+ 叶卡 ASP 消解（项④——3a 单叶卡契约下包络归一
// 坐标零 ASP 项）——冻结命名逐位对上，本侧零偏离。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花远距混相身份卡 / foliage = ANCHORS.crownFoliage 无花
 *  绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产无花态
 *  冠色 = 远距读向端 crownFoliage 非 leaf 记账位——rosa 同构第三例〕） */
const RHODODENDRON_PRESET_SWATCH = {
  /** default 盛花鲜红满丛（= 锚 crownBlossom #a45748——鲜红花被覆 × 暗绿叶远距
   *  混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒 default〕） */
  default: RHODODENDRON_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花绿叶丛（= 锚 crownFoliage #417050——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: RHODODENDRON_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_rhododendron',
  name: '杜鹃',
  category: 'plant',
  tags: ['植物', '灌木', '杜鹃', '杜鹃花属', '观花', '半常绿', '春花', '漏斗花冠', '映山红', '山地', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.7 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，开张近球形谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 7748, // 实数 = slot-0 锚点 High 档结构计数（皮 3180 恒定 + 单叶卡 2124×2 + 花卡 160×2——Step 3a 探针 2026-10-12；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第七例入链**——1–2.5m 开张近球形密丛的远距剪影 + 鲜红花色冠
  // 混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS
  // 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第七消费者**（taxonomy 6→7 归 3c 注册面——定稿后第五纯消费成员：51/51 零字段增删的稳定性第六轮续证）
  // 色卡（T014.7 两卡——裁定 1/2/9：default 身份卡〔盛花满丛花被覆——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 无花绿叶态〔T024 'foliage' id
  // 域——hibiscus/rosa 后第三消费者语义位〕；无 autumn〔半常绿/落叶——裸枝冬态
  // 非身份级色征，裁定 7 记档归族门季相线〕、无 clipped〔消费形制 = 山地疏灌丛
  // 自然丛〕、无变体卡〔var. mesembrinum + azalea 品种群归族门变体线——裁定 9〕
  // ；swatch 两处同源：default = ANCHORS.crownBlossom / foliage = ANCHORS.
  // crownFoliage——零手写十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·鲜红满丛', swatch: hexOf(RHODODENDRON_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(RHODODENDRON_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina/
  // hibiscus/rosa 同例第七数据点，仅此一处）：default/foliage 两卡 geometry 不同
  // （default 单叶 + 花混布人口 vs foliage 全单叶卡人口——卡内容分源；**Low 侧
  // 亦互异**：default 花面壳卡人口——观花资产花色冠混相无叶色承载位 ⇒ 花域
  // 壳卡唯一承载）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零
  // 共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**校准轮后实测 2026-10-13：h 1.130–1.999 /
    // w 1.203–2.222**——双卡合读〔骨架 rng 恒等，花卡 1:1 置换守恒〕；w 宽端自
    // 3a 探针 2.184 → 2.222 = **校准轮花位外冠化的包络微扩记档**〔实际叶幕包络
    // 投影净空 1.2cm + 朵位环散布 ≤3cm——slot-5 宽幅端 +3.8cm；任务书裁定 8
    // 「宽幅端微越带记档」预期内〕）。物种锚 slot-0 **1.4880m 高**（消费主域中位段
    // 中龄个体锚 1.5 的 −0.8% ⊂ ±10% 宽带）；体量差异轴 8 槽 ⊆ 消费主档 [1.0,
    // 2.5]；**涌现 wh 0.858–1.197 ⊆ 族工程带 [0.74, 1.22] 无越带槽**（近球形谱
    // 收紧——vs rosa 宽端微越记档；物理冠幅 = 干姿 + 枝级外拱 + 小卡外伸 + 花位
    // 外冠共构，envelopeWidthRatio 仅密度场参考系〔七先例同型〕）
    heightRange: { min: 1.13, max: 1.999 },
    widthRange: { min: 1.203, max: 2.23 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.7 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return RHODODENDRON_SHAPE_PROFILES[Math.min(slot, RHODODENDRON_SHAPE_PROFILES.length - 1)]!;
  }
  return RHODODENDRON_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.7 裁定 2——**卡序反转惯例第三例**：default =
  // 盛花满丛花被覆身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 RHODODENDRON_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: RhododendronCardPresetId =
    params?.preset != null && params.preset in RHODODENDRON_CARD_PRESETS
      ? (params.preset as RhododendronCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildRhododendronGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔顶生簇朵级漏斗花 SDF + 互生单叶列卡〕/
  // foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道——合并对账收口态）
  const { bark, canopy, canopyDepth } = buildRhododendronMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
