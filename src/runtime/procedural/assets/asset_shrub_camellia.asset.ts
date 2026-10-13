/**
 * runtime/procedural/assets/asset_shrub_camellia —— 程序化植物资产：山茶
 * （*Camellia japonica* L.〔FOC 12: 469——山茶科 Theaceae 山茶属 subg.
 * Camellia；俗名链：**山茶**〔红主名锚——FRPS「花顶生，红色」+ iPlant「大多数
 * 为红色或淡红色」红主读向〕；种下 var. japonica / var. rusticana 与园艺品种群
 * 26,000+ 域外记档归族门变体线——裁定 9，presets 主锚原种〕），T014.8 灌木族
 * **第八成员**——**族内观花子域第四例（卡序 default 盛花 ∥ foliage 无花——
 * 惯例两例后纯消费第二例）**+ **山茶科灌木首例**（第八科）+ **冬春花轴首例**
 * （花期 1–3(–4) 月〔FOC "Fl. Jan-Mar" 直句 + NC State Feb-Apr 双源——vs 杜鹃
 * 春 4–5/木槿夏 7–10/月季连续 4–9：花期轴第四式〕）+ **常绿朵级大花首例** +
 * **族内最大花档**（花径 6–10cm ⊃ hibiscus 5.2–5.9 上探——真比例谱上端）+
 * **贴枝近无梗挂点第三式**（腋生/近顶 单生或成对 "solitary or paired,
 * subsessile" FOC 三源直证——花骑枝侧贴生 vs rosa 集生簇有梗/杜鹃顶生簇）+
 * **单瓣 6(±1) 瓣定档**（FOC "Petals 6 or 7" + 照片双问多数 6——重瓣品种群
 * 域外记档）+ **苞萼两轮弱表达族内首例**（蕾相绿鳞 + 朵基谷角绿缘——归 3b
 * 近景位）+ **蕊环连杯**（外轮花丝基连杯 + 药黄点环 12 点——可辨中档沿杜鹃
 * 蕊环）+ **互生单叶中大卡**（椭圆 5–10.5×2.5–6cm + **细锯齿 serrulate 齿语
 * 第四档**〔最细匀密——euonymus 钝齿/hibiscus 不整齐齿/rosa 锐锯齿后〕+ 先端
 * 短渐尖谱系第五位回环 + 上面深绿光亮/下面淡绿二面性 + K8 按叶幅负调）+
 * **枝龄两段门控第八式·弱色差档**（嫩紫褐 FOC 直证 ↔ 老灰褐——段间饱和度差
 * 小；皮语言不立号第九例 + 黑色皮孔点弱表达族内首建账）+ **常绿记档不建
 * winter 卡**（族内第五次同处置——裁定 7）+ 果不建模第九例（裁定 5——无观果
 * 权威句 + @M14 亚像素 + 花身份主导）。
 * 方法复制自 rhododendron asset_shrub_rhododendron（**主参照——同族最近先例
 * + 观花子域直接前例**：入口契约组织 + preset 尾参路由 + presetSplitsGeometry
 * 卡内容分源 + LOD 三档 + 资产模块头账目口径），消费造型档公园/林地中龄多干
 * 密圆冠常绿丛盛花个体 ≈2.5–2.7m〔Spec 消费摘要体量工程主域 [1.5, 4.0]m
 * 〔FOC 1.5–6(–11) + Bean's 9–12m 野生 + NC State 3–4m 庭院 + 照片公园株
 * 1.5–2.5m 多源交集——裁定 8〕中位段；w/h 裁定谱 [0.88, 1.12] ⊆ 族工程带
 * [0.74, 1.22]——密圆冠 ~1:1 主锚〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等〔slot-0
 * 三档 × 双卡六组合真流实测 93917〔R2 密度修复轮重锁〕——骨架/干/枝/簇位/单叶位/花位候选生成不读
 * preset，preset 只进「消费后映射」〔default 末两级 L3+L4 冠壳外带门簇候选末 n ∈ {1,2}
 * 位 posHash 零 rng → 贴枝朵级大花卡 ∥ foliage 恒全单叶卡——花路由结构性关闭，
 * camelliaGeometry 模块头设计①②③〕），几何生成全部在 ./tree/camellia/
 * camelliaGeometry（多干密圆冠常绿丛发射骨架〔6 干 4 级链首过渡 3 叉〔**3a 密度修复轮：ts
 * [0.18, 0.58, 1.0] 三挂点冠中加密**〕+ 互生单叶列卡/贴枝朵级大花卡双卡语言 + 三域卡组 v 域 + 通透
 * 过滤 + minY 精确贴地）；全部数值依据 docs/research/camellia-reference.md
 * Spec **@1.0**（2026-10-13 落盘——开工校验一致），逐字段注释见
 * ./tree/camellia/camelliaShapeProfile（Step 2 交付——**该文件只读**）。形态
 * 参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后第六纯
 * 消费成员**——51/51 逐字段消费零字段增删/改名/类型变化，稳定性第七轮续证
 * 〔014.3–014.7 纯消费五例后本例续证——契约纯消费第六例预期达成，零 D31.2〕）
 * ；build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，
 * 非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed
 * 缺省回落 slot-0 锚点 morphSeed（morphSeedOf('asset_shrub_camellia', 0)
 * ——与 ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵
 * 锚点株）。尺度参照真实灌木：**消费主档 1.5–4.0m × 多干密圆冠**（8 槽体量带
 * ⊆ 主档）；8 槽实测带（双卡合读，High 档，**R2 密度修复轮重锁 2026-10-13**）高
 * **1.96–3.37m** / 宽 **1.91–3.38m**；**涌现 w/h 0.833–1.100 ⊆ 族工程带
 * [0.74, 1.22] 无越带槽**（密圆冠谱收紧——物理冠幅 = 干姿 + 枝级外拱 + 中卡/
 * 大花卡外伸共构〔八先例同型〕；default 端大花卡外伸微宽于 foliage——贴枝花位
 * 包络投影记档）；**M14 机位档**（族内中大档第二例观花——修复轮 2.543m 主体 @14m ≈
 * 5.5× 族视角比 hibiscus 2.668@14 同档带，任务书裁定 8；VIEW_TARGET_Y = 1.35
 * 丛心中点——3c Stage 定档〔修复前 2.692 定档值维持——中点 1.27 与 1.35 差 8cm
 * @14m 帧内不可辨，出图连续性不动〕）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/camellia/
 * camelliaMaterials——**3b 交付 + 即时单源消费（冻结接口四工厂 + 色锚十键表
 * 单源在 profile，无并行对账项）**：buildCamelliaMaterials(level, preset)
 * 单入口三件套 { bark; canopy; canopyDepth } + 色锚单源
 * CAMELLIA_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结——3b/注册面
 * import 消费，本表 swatch 与 3c CROWN_PRESETS 均自该导出，零手写十六进制〕；
 * 按 uv v 域三域分流〔**族内三域卡组第八数据点**：单叶域 v ∈ [0.0, 2.97]
 * （u = 卡内横向 0–1 空间坐标——族级契约）/ 花域 v ∈ [3.0, 5.95]（u = 逐卡
 * 相位——花木族花/果卡契约，横向空间坐标由方案 A 位置投影重建，**归一分母 =
 * 几何侧冻结导出 CAMELLIA_FLOWER_CARD_W_MID = 0.08**〔camelliaGeometry
 * 单源——族内最大花档，真花径 6–10cm 近 1:1〕）/ 皮域 v ∈ [6.0, 6.97]
 * （逐管归一弧长——**枝龄两段 v 域门控第八式·弱色差档**：嫩紫褐 twigColor
 * ↔ 老灰褐 oldStemColor，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 4572 恒等口径〔修复轮首过渡 3 叉〕）—— bark 件：
 *        **皮语言不立号第九例维持**（裁定 6——密丛皮面可见度低 euonymus 先例
 *        链；两段谱系由枝龄 v 域门控两端承载 + 黑色皮孔点弱表达 High only；
 *        **bark 配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（互生单叶列卡 + 贴枝朵级大花卡〔default〕——三域卡组）——
 *        canopy 件：单叶 SDF（**互生单叶中大卡**：阔椭圆-椭圆中峰包络 + 先端
 *        短渐尖钝头 + **细锯齿 serrulate 最细匀密载波**〔81.68 ≈ 2π·13 齿/侧
 *        High only〕+ 中脉黄绿隆起 + 侧脉 6–9 对弱表达 + 下面淡绿二面 tint +
 *        革质光亮 roughness 0.44）+ 花 SDF（**朵级单瓣六瓣场 cos6θ 正确链
 *        z→z²→z³→z⁶〔族内第二例——瓣数 5→6 首变后 lagerstroemia 六瓣第二例〕
 *        + 朵位点阵 + 瓣基连生浅环 0.20–0.25 + 倒卵阔瓣端圆 + 先端微凹 pow18
 *        + 蕊环连杯（外轮花丝基连杯 + 药黄点环 12 点 cos12θ 谐波恒等式）+
 *        苞萼两轮弱表达（蕾子域 16% + 开朵谷角绿缘）+ 四端点花色谱统计谱红
 *        主导（红 0.45/玫过渡 0.37/粉 0.17/白稀 0.015）+ 厚瓣蜡质微皱 + 真比例
 *        直绘〔物理花径 ≈0.88–0.96 卡宽 ⊂ 6–10cm 带内——真比例第四例上端〕）
 *        + 风动（aSeed 整丛缓摆〔2.5m 中大灌木档 0.024——hibiscus 2.6m 同值〕
 *        + aBend 卡级两档 v 域路由——**花卡低频高幅首例**〔8cm 大花惯量
 *        9–14 rad/s × ≤5.8mm 花幅 > 叶幅族内首例〕∥ 单叶卡中频中幅〔11–16
 *        × ≤5.0mm〕）——全归 3b SDF 域。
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
 *      foliage 全单叶人口——卡内容分源；**卡序惯例纯消费第二例**〔default =
 *      盛花疏花大朵身份卡 ∥ foliage = 无花绿叶——观花资产 default 即身份卡，
 *      散布链恒 default〕，euonymus…rhododendron 结构级分源第七数据点后第八
 *      例），ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡
 *      零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——非
 *      阻塞：default = 盛花疏花大朵正是观花资产散布背景主用例〔观花身份资产
 *      default 即身份卡——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 CAMELLIA_PRESET_COLOR_ANCHORS 消费〔单源在 profile
 *      ——rosa/rhododendron DAG 先例复制，色锚冻结表第四例〕，色值零双写零
 *      手写十六进制）**：default = 盛花·疏花大朵红主（**#8f4a44** =
 *      crownBlossom 红大花疏布外冠 × 深绿叶的远距混相端 (143,74,68)——R 通道
 *      主相暖红调〔「山茶」红名锚 FRPS「红色」主读向的远读统计混相主位〕
 *      ——**CROWN_PRESETS default 行同源**〔3c 接线——裁定 9/10 双行〕）/
 *      foliage = 无花·绿叶丛（**#3a5f4c** = ANCHORS.crownFoliage 叶绿锚
 *      #27523d 远距提亮派生端 (58,95,76)——观花资产无花态冠色 = 远距读向端
 *      非近景记账位〔rosa/rhododendron crownFoliage 同构第三、四例链〕；叶色
 *      两卡同源〔材质叶域 GLSL 逐字同源〕，**冠变干不变**：两卡干/骨架/皮相同
 *      渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决裁定 5——FOC/Bean's/NC State 均无果观赏记载 +
 *      蒴果 2.5–4.5cm @M14 亚像素 + 花身份主导——**果卡线第九数据点维持不建
 *      链**）、winter 裸枝卡（常绿两式口径记档不建卡——族内第五次同处置，裁
 *      定 7；季相卡位归族门/Style 线）、clipped 卡（消费形制 = 公园/林地自然
 *      密圆冠——绿篱修剪态归散布线）、变体卡（var. japonica/var. rusticana +
 *      品种群 26,000+ 域外记档归族门变体线——裁定 9）、朵级开谢时相（盛花统计
 *      态表达零承诺——裁定 2）、重瓣品种群卡（7–20+ 瓣域外——presets 主锚
 *      原种单瓣）——详见 camelliaShapeProfile 模块头。
 * LOD（T014.8 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇
 *      位决策（档间不变量、发射计划见 camelliaGeometry 模块头；**Mid 单叶卡
 *      掩码 j%3<1 三分位减载〔R2：K16 加密下 50% 掩码撞 Mid 带上限的回调〕 +
 *      花位段末位 j=K−1=15 ⊂ 掩码集 {0,3,6,9,12,15} ⇒ 每入门簇 ≥1
 *      朵 Mid 存活 = 花身份 Mid 延续的结构位**；**Low = 逐保留簇单叶壳卡 +
 *      default 花面壳卡**〔观花资产花色冠混相无叶色承载位 ⇒ 花域壳卡 = 唯一
 *      承载——**Low 双卡几何互异**〔花面壳卡人口差〕vs nandina Low 双卡恒等
 *      的记档差分——hibiscus/rosa/rhododendron 同判第四例〕）；levels 声明三档
 *      （D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（**R2 密度修复轮探针重锁
 *      2026-10-13**，规范种子 morphSeedOf——camellia Structure/Lod 分件全表锁）：
 *      **High 总面 10562–14810 ≤ 20000**（slot-0 default 皮 4572 + 单叶 4197×2
 *      + 花 103×2 = **13172** / foliage 皮 4572 + 单叶 4300×2 = 13172——**双卡
 *      同值**：花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关的结构性保证〔对账
 *      不变量 foliage.leafCards 4300 = default.leaf 4197 + flower 103——
 *      hibiscus/rosa/rhododendron 守恒式第四例〕；roll 前候选上限 25308〔皮 4572 +
 *      卡候选 10368×2〕非实面口径——通透剔除 ~40% 恒在，带合规以实测锁〕；
 *      **Mid 3322–4988 ⊆ [2500, 5000]**（双卡同值——K16 三分掩码下 Mid
 *      结构性足量 vs rosa mid upper-only 越下界记档的差分
 *      ）；**Low default 1210–1366 ∥ foliage 1148–1268 ⊆ [800,1600]**（Low
 *      双卡互异 = default 花面壳卡人口；壳隔簇 stride 3——修复轮壳账吸收）；rng 消费 slot-0 三档 × 双卡六组合
 *      真流恒等 **93917**（快照锁——Structure/Lod 测试）；minY 三档 × 双卡全
 *      0；皮拓扑跨槽跨卡恒等 4572 / 1188 / 612（High/Mid/Low——基线
 *      shrub-engineering-baseline.json camellia 行）。
 * 涌现带校准记档：slot-0 涌现 **2.543m**（default/foliage 同值——骨架同源；
 *      **3a 密度修复轮重锁**：对 profile slot-0 锚 2.5 偏差 +1.7% ⊂ ±2% 锚准带
 *      ——修复前 +7.7% 越带偏差随结构重排〔首过渡 3 叉 + 干倾角 9–16° 外撑〕
 *      自收敛，**3b 材质侧锚回调位（CAM_WIND position.y / CAM_LEAF_SHADE 冠基 /
 *      皮基部暗化带）随之解除零回调**；species 表 heightScale 0.4 = 1/2.5 材质
 *      同源直读〔漂移锁〕维持不动。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildCamelliaGeometry } from '../tree/camellia/camelliaGeometry';
import {
  CAMELLIA_CARD_PRESETS,
  CAMELLIA_PRESET_COLOR_ANCHORS,
  CAMELLIA_SHAPE_PROFILES,
} from '../tree/camellia/camelliaShapeProfile';
import type { CamelliaCardPresetId } from '../tree/camellia/camelliaShapeProfile';
import { buildCamelliaMaterials } from '../tree/camellia/camelliaMaterials';
// 3b 交付（park-shader-agent）+ 即时单源消费（冻结接口零对账项）：buildCamelliaMaterials
// (level, preset) → { bark; canopy; canopyDepth } 单入口三件套 + 色锚单源
// CAMELLIA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结十键表——3b/注册面 import
// 消费禁手写十六进制）+ 花卡宽几何派生导出 CAMELLIA_FLOWER_CARD_W_MID = 0.08
//（几何侧单源，材质 import 消费禁双写）+ 树高锚 2.5m 本地单源（×0.4——species
// 表同源漂移锁）——冻结命名逐位对上，本侧零偏离。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花远距混相身份卡 / foliage = ANCHORS.crownFoliage 无花
 *  绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产无花态
 *  冠色 = 远距读向端 crownFoliage 非 leaf 记账位——rhododendron 同构〕） */
const CAMELLIA_PRESET_SWATCH = {
  /** default 盛花疏花大朵红主（= 锚 crownBlossom #8f4a44——红大花疏布外冠 ×
   *  深绿叶远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链
   *  恒 default〕） */
  default: CAMELLIA_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花绿叶丛（= 锚 crownFoliage #3a5f4c——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——非盛花读向的绿叶冠；CROWN_PRESETS foliage
   *  行同源） */
  foliage: CAMELLIA_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_camellia',
  name: '山茶',
  category: 'plant',
  tags: ['植物', '灌木', '山茶', '山茶属', '观花', '常绿', '冬春花', '大花', '单瓣', '山茶科', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.8 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，密圆冠谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 13172, // 实数 = slot-0 锚点 High 档结构计数（皮 4572 恒定 + 单叶卡 4197×2 + 花卡 103×2——**R2 密度修复轮（封顶轮）探针重锁 2026-10-13**；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第八例入链**——1.5–4.0m 多干密圆冠常绿丛的远距剪影 + 红花色
  // 冠混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS
  // 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第八消费者**（taxonomy 7→8 归 3c 注册面——定稿后第六纯消费成员：51/51 零字段增删的稳定性第七轮续证）
  // 色卡（T014.8 两卡——裁定 1/2/9：default 身份卡〔盛花疏花大朵——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 无花绿叶态〔T024 'foliage' id
  // 域——hibiscus/rosa/rhododendron 后第四消费者语义位〕；无 autumn〔常绿——
  // 无季相色征，裁定 7 记档归族门季相线〕、无 clipped〔消费形制 = 公园/林地
  // 自然密圆冠——绿篱修剪态归散布线〕、无变体卡〔var. japonica/var. rusticana
  // + 品种群 26,000+ 归族门变体线——裁定 9〕；swatch 两处同源：default =
  // ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六进制；
  // **冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·疏花大朵红主', swatch: hexOf(CAMELLIA_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(CAMELLIA_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——euonymus…rhododendron 同例第八
  // 数据点，仅此一处）：default/foliage 两卡 geometry 不同（default 单叶 + 花混布
  // 人口 vs foliage 全单叶卡人口——卡内容分源；**Low 侧亦互异**：default 花面壳
  // 卡人口——观花资产花色冠混相无叶色承载位 ⇒ 花域壳卡唯一承载）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**R2 密度修复轮（封顶轮）重锁 2026-10-13**：h 1.96–3.37 /
    // w 1.91–3.38——双卡合读〔骨架 rng 恒等，花卡 1:1 置换守恒〕；default 端
    // 大花卡外伸微宽于 foliage——贴枝花位包络投影记档）。物种锚 slot-0
    // **2.54m 高**（锚 2.5 的 +1.6% ⊂ ±2% 锚准带——材质侧锚回调位维持解除）；
    // 体量差异轴 8 槽 ⊆ 消费主档；**涌现 w/h 0.833–1.100 ⊆ 族工程带
    // [0.74, 1.22] 无越带槽**（slot-1 K16 流移位越带经干群 7–13°/外拱 0.30 回调）
    heightRange: { min: 1.9, max: 3.4 },
    widthRange: { min: 1.9, max: 3.4 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.8 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return CAMELLIA_SHAPE_PROFILES[Math.min(slot, CAMELLIA_SHAPE_PROFILES.length - 1)]!;
  }
  return CAMELLIA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.8 裁定 2——**卡序惯例纯消费第二例**：default =
  // 盛花疏花大朵身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 CAMELLIA_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: CamelliaCardPresetId =
    params?.preset != null && params.preset in CAMELLIA_CARD_PRESETS
      ? (params.preset as CamelliaCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildCamelliaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔贴枝朵级单瓣六瓣花 SDF + 互生单叶列卡〕
  // / foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道）
  const { bark, canopy, canopyDepth } = buildCamelliaMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
