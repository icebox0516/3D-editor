/**
 * runtime/procedural/assets/asset_shrub_gardenia —— 程序化植物资产：栀子
 * （*Gardenia jasminoides* Ellis〔茜草科 Rubiaceae 栀子属常绿灌木——FOC 19:
 * 栀子种页/属页；俗名链：黄栀子/山栀子/水栀子/山栀/黄栀/木丹/越桃/水横枝 等
 * 13 别名；种下 var. fortuneana/fortuniana 白蟾〔重瓣〕域外记档——presets 主锚
 * 原种单瓣 6 裂；山栀/水栀商品两型非正式分类单位不入〕），T014.10 灌木族
 * **第十成员**——**族内观花子域第六例 + 茜草科灌木首例〔第十科〕+ 观花子域
 * 白花首例**（既有五员红/粉/紫红谱系——白花色谱位空白填补）+ **初夏花轴
 * 首例**（花期 5–7 月主窗——花期轴第六式：vs 山茶冬春 1–4/杜鹃春 4–5/月季
 * 连续 4–9/木槿夏 7–10/紫荆早春 3–4）+ **观花侧白→乳黄转色首例**（转色
 * age 场人口层时序场——白主谱限幅 + 乳黄端少数，3b 键控）+ **挂点第六式**
 * 「枝顶×单朵×短梗」（FRPS「通常单朵生于枝顶，花梗长3-5毫米」＝FOC
 * "Flower solitary, terminal; peduncle 1-10 mm" 双志书——vs 既有五式每式
 * 至少一轴不合）+ **高脚碟 6 裂旋转花型谱系新语言**（salverform + convolute
 * ——vs 漏斗〔木槿〕/碟形/半重瓣杯/单轮杯状瓣基连生〔山茶〕/假蝶形〔紫荆〕
 * ）+ **对列革质叶卡第三例**（euonymus 首例 + viburnum 第二例——对生叶序
 * FRPS/FOC/NC State 三源；椭圆-长圆形全缘轮廓 + 革质二面性）+ **枝龄两段
 * 门控第十式**（嫩绿端 ↔ 老灰-灰白端——两段谱无中段）+ **常绿记档不建
 * winter 卡**（族内第六次）+ 果不建模第十一例（三判据否决——中国主语境
 * 无观果句 + 熟果秋冬远期相 + 族内无先例）。
 * 方法复制自 rhododendron asset_shrub_rhododendron（**同构型主参照——M8
 * 多干密丛 + 朵级花卡 + 4 级链 6 干/簇位 432/K9/皮面 3180 逐位同拓扑**：
 * 入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 + LOD
 * 三档 + 资产模块头账目口径；对列卡组织自 euonymus、枝顶单生 + 朵人恒 1
 * 为本资产差异位），消费造型档江南庭园/林缘中龄常绿密圆冠多干丛盛花个体
 * ≈1.3m〔Spec 消费摘要体量工程主窗 [0.6, 2.0]m——双志书 0.3–3m × NC State
 * 园艺典型 1.2–2.4m × 照片 1–2.5m 读向交集的中位段；w/h 1.02 密圆冠 ~1:1
 * 主锚 ⊂ 本资产裁定谱 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]**无越带槽**
 * ——hab1/hab2 复核，裁定 8〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同
 * seed 逐位同结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数
 * 逐位恒等〔slot-0 三档 × 双卡六组合真流实测 **36405**——骨架/干/枝/簇位/
 * 对列叶位/花位候选生成不读 preset，preset 只进「消费后映射」〔default 入门
 * L4 顶位簇候选末 1 位 j = K−1 = 8 → 枝顶单生朵级花卡 ∥ foliage 恒全对列
 * 革质叶卡——花路由结构性关闭，gardeniaGeometry 模块头设计①②③〕），几何
 * 生成全部在 ./tree/gardenia/gardeniaGeometry（常绿密圆冠多干丛发射骨架
 * 〔6 干 4 级链 + 首过渡 ts 0.18 近地面密丛段〕+ 对列革质叶卡/枝顶单生朵级
 * 高脚碟花卡双卡语言 + 三域卡组 v 域 + 通透过滤 + minY 精确贴地）；全部
 * 数值依据 docs/research/gardenia-reference.md Spec **@1.0**（2026-10-15
 * 落盘——开工校验一致），逐字段注释见 ./tree/gardenia/gardeniaShapeProfile
 * （Step 2 交付——**该文件只读**）。形态参数类型 = 灌木家族契约定稿
 * ./tree/shrub/shrubShapeProfile（**定稿后第八纯消费成员**——51/51 逐字段
 * 消费零字段增删/改名/类型变化，稳定性第九轮续证〔014.3–014.9 纯消费七例
 * 后本例续证——契约纯消费第八例达成，零 D31.2〕）；build 内做 morphSeed
 * → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0
 * ——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点
 * morphSeed（morphSeedOf('asset_shrub_gardenia', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实灌木：
 * **消费主窗 0.6–2.0m × 常绿密圆冠**（8 槽体量带 ⊆ 主窗）；8 槽实测带（双卡
 * 合读，High 档，Step 3a 探针 2026-10-15——**三轮收档回调后**：初值杜鹃直承
 * 下涌现 slot-0 +9.9% 贴锚准带上沿 + slot-5 h 2.107 越主窗 + slot-2 w/h 1.223
 * 微越族带 → 树高补偿 0.64 + 枝级垂直化 0.40 + 干外拱收档 0.48 回调入带）
 * 高 **0.964–1.948m** / 宽 **1.034–1.988m**；**涌现 w/h 0.862–1.195 ⊆ 族工程
 * 带 [0.74, 1.22] 无越带槽**（slot-0 锚涌现 1.3257 = 锚 1.3 +2.0% ⊂ ±10%
 * 锚准带；物理冠幅 = 干姿 + 枝级外拱 + 中大卡外伸 + 花位外冠共构
 * 〔八先例同型〕）；**M8 机位档回归第七例**（1.3m 主体 ×5.4 ≈ 7m——rosa/
 * 杜鹃后观花第三例；VIEW_TARGET_Y ≈ 0.65 丛心中点——3c Stage 定档）；原点
 * = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/gardenia/
 * gardeniaMaterials——**3b 交付（park-shader-agent 并行 Step）+ 合并对账归
 * 3c 派遣前**：buildGardeniaMaterials(level, preset) 单入口三件套 { bark;
 * canopy; canopyDepth } + 色锚单源 GARDENIA_PRESET_COLOR_ANCHORS **在
 * profile**〔Step 2 冻结——3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕；按 uv v 域三域分流〔**族内三域卡组第十
 * 数据点**：对列叶域 v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——族级
 * 契约）/ 花域 v ∈ [3.0, 5.95]（u = 逐卡相位——花木族花/果卡契约，横向
 * 空间坐标由方案 A 位置投影重建，**归一分母 = 几何侧冻结导出
 * GARDENIA_FLOWER_CARD_W_MID = 0.065**〔gardeniaGeometry 单源——3b import
 * 消费禁硬编码〕）/ 皮域 v ∈ [6.0, 6.97]（逐管归一弧长——**枝龄两段 v 域
 * 门控第十式**：嫩端绿 twigColor ↔ 老端灰-灰白 oldStemColor——两段谱无
 * 中段，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3180 恒等口径）—— bark 件：
 *        **皮语言不立号第十例维持**（裁定 6——密丛皮面可见度低 euonymus 先例；
 *        两段谱系由枝龄 v 域门控两端承载；**bark 配方不读 preset**〔皮面跨卡
 *        恒等的材质面保证〕）
 *      1 冠卡（对列革质叶卡 + 枝顶单生朵级高脚碟花卡〔default〕——三域卡组）
 *        —— canopy 件：叶 SDF（**族内对列卡第三例**：椭圆-长圆形全缘轮廓〔
 *        全缘零齿载波——NC State Entire + 照片 Q2，志书种句无明写记档〕+
 *        渐尖/骤尖先端 + 上面亮绿光泽/下面较暗二面性 + 革质高光 + 背光透射）
 *        + 花 SDF（**族内观花子域第六例 + 白花首例 + 高脚碟构型首例**：狭圆筒
 *        冠管 + 6 裂旋转平展 convolute + 长绿萼 + 黄柱头微露 + **白主谱 +
 *        乳黄转色端人口层时序场**〔pittosporum 转色 age 场机制移植——载体从
 *        团簇统计卡改为花卡人口层：白主谱限幅 + 乳黄端少数——aLeafRand 宿主，
 *        裁定 1/9 联动〕+ **外向仰面谱**〔+30°–+55°——hibiscus 姿态带，裁定
 *        3；确定性散列派生零 rng〕+ **真比例直绘**〔物理花径 ≈ 卡宽 ⊂ 5–8cm
 *        带内——朵级真比例第五例中位〕）+ 风动（aSeed 整丛缓摆〔1.3m M8 小
 *        灌木档〕+ aBend 卡级两档 v 域路由——花卡高频低幅快颤档 ∥ 对列叶卡
 *        中频中幅）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；花卡 uv.u 与 aLeafRand
 *      同值双消费〔相位 + 白主谱/乳黄转色人口层一源〕；皮组恒 0）、aBend
 *      （风动摆幅权重，卡内根→尖非降——两卡种同公式，**花卡面卡契约实值**；
 *      皮组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；
 *      vTreePos/vCardNrm = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池
 *      键原生支持）；**default/foliage 两卡 geometry 不同**（default 对列叶 +
 *      枝顶花混布人口 vs foliage 全对列叶人口——卡内容分源；**卡序惯例第六例**
 *      〔default = 盛花满冠身份卡 ∥ foliage = 纯叶无花——常绿花叶同放，无
 *      cercis 式裸枝相位减载〕，pittosporum/…/杜鹃/山茶/紫荆结构级分源后
 *      第九例），ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段
 *      （跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——非
 *      阻塞：default = 盛花疏布白花正是观花资产散布背景主用例〔观花身份资产
 *      default 即身份卡——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 GARDENIA_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·白花疏布（**
 *      #74925e** = crownBlossom 白花疏布 × 亮绿叶幕的远距混相端 (116,146,94)
 *      ——G 主相高明度绿端〔白点提亮——疏布低密度下混相仍绿主相、明度高于
 *      foliage 行〕——**CROWN_PRESETS default 行同源**〔3c 接线——白花键
 *      登账承载行，裁定 8/9〕）/ foliage = 无花·绿叶丛（**#5c7f4b** =
 *      ANCHORS.crownFoliage 叶绿锚 #41723a 远距提亮派生端 (92,127,75)——观花
 *      资产无花态冠色 = 远距读向端非近景记账位〔rosa/杜鹃/山茶同构第四例〕；
 *      叶色两卡同源〔材质叶域 GLSL 逐字同源〕，foliage = 花后/非盛花读向的
 *      绿叶冠〔T024 'foliage' id 域消费者——第六例〕；**冠变干不变**：两卡
 *      干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 *      不表达）：果（三判据否决裁定 5——浆果黄红有棱宿存萼有识别度但中国
 *      主语境无观果句〔FRPS 果句全为用途语义〕+ 熟果秋冬远期相不入 default +
 *      族内无独有观果语义——**果卡线第十一数据点维持不建链**；NC State
 *      "Fruit Showy" US 域外读向分歧记档不承重）、winter 裸枝卡（常绿两式
 *      口径记档不建卡——族内第六次，裁定 7；季相卡位归族门/Style 线）、
 *      clipped 卡（消费形制 = 江南庭园/野生自然密圆冠——绿篱修剪态归散布线）
 *      、变体卡（重瓣白蟾 var. fortuneana/斑叶/矮生栽培群 + 山栀/水栀商品两
 *      型全部域外记档——presets 主锚原种单瓣 6 裂，裁定 1/9）、芳香/夜开
 *      （非视觉身份轴——FOC 属句记档不建模）、朵级开谢时相（盛花统计态零
 *      承诺——裁定 2）、托叶（4–13mm 亚像素——rosa 托叶先例）——详见
 *      gardeniaShapeProfile 模块头。
 * LOD（T014.10 三档交付，家族方法复制）：build 透传 params.level（缺省
 *      'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流
 *      同骨架/簇位决策（档间不变量、发射计划见 gardeniaGeometry 模块头；
 *      **Mid 对列叶卡掩码 j%2<1 奇偶位减载 + 花位 j=8 恒入选保花位延续**
 *      〔Mid 花卡 = High 花卡恒等——朵人恒 1 的结构性保证〕；**Low = 逐保留
 *      簇对列叶壳卡 + default 花面壳卡隔 1 取 1**〔观花资产白花冠混相无叶色
 *      承载位 ⇒ 花域壳卡 = 唯一承载——**Low 双卡几何互异**〔花面壳卡人口差〕
 *      ——hibiscus/rosa/杜鹃后第四例〕）；levels 声明三档（D27 首版最小化
 *      [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-15，规范种子 morphSeedOf——gardenia Structure/Lod 分件全表锁 +
 *      基线 JSON gardenia 成员行）：**High 总面 6154–7976 ≤ 20000**（slot-0
 *      default 皮 3180 + 对列叶 1891×2 + 花 14×2 = **6990** / foliage 皮 3180
 *      + 对列叶 1905×2 = 6990——**双卡同值**：花卡 1:1 置换伴生叶 ⇒ 总面与
 *      preset 无关的结构性保证〔对账不变量 foliage.leafCards 1905 =
 *      default.leaf 1891 + flower 14——rosa/杜鹃/山茶守恒式第四例〕；结构性
 *      上限 10956〔皮 3180 + 卡候选 3888×2〕）；**Mid 2506–3542 ⊆ [2500,
 *      5000]**（对列卡 K9 候选计划下 Mid 结构性足量；slot-6 疏朗端 2506 压线
 *      带内 = 密生地板作用带加深两档 0.35→0.44 的下段存活回收——基线
 *      note-gardenia-budget）；**Low default 1102–1208 ∥ foliage 1080–1184
 *      ⊆ [800,1600]**（Low 双卡互异 = default 花面壳卡人口）；rng 消费 slot-0
 *      三档 × 双卡六组合真流恒等 **36405**（快照锁——Structure/Lod 测试）；
 *      minY 三档 × 双卡全 0。
 * 涌现带校准记档：slot-0 涌现 1.3257（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 1.3 偏差 +2.0% ⊂ ±10% 宽带——**三轮收档回调后**
 *      〔树高补偿 0.70→0.64 + 枝级垂直化 0.50→0.40 + 干外拱收档 0.55→0.48
 *      ——cercis 越带回调同法第四例，见基线 note-gardenia-budget〕）；3b
 *      材质树高锚 1.30m 本地单源直读（profile heightDomain 域中值 1.30 =
 *      涌现 1.3257 偏差 2.0% < 2% 容差锚维持——**合并对账项**：越 ±2% 锚准带
 *      归校准轮记档 gardeniaMaterials 模块头）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildGardeniaGeometry } from '../tree/gardenia/gardeniaGeometry';
import {
  GARDENIA_CARD_PRESETS,
  GARDENIA_PRESET_COLOR_ANCHORS,
  GARDENIA_SHAPE_PROFILES,
} from '../tree/gardenia/gardeniaShapeProfile';
import type { GardeniaCardPresetId } from '../tree/gardenia/gardeniaShapeProfile';
// 3b 交付（park-shader-agent 并行 Step 3b）+ 合并对账归 3c 派遣前（冻结接口）：
// buildGardeniaMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口
// 三件套 + 色锚单源 GARDENIA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结——
// 十键：leaf/flowerWhite/flowerCream/bud/calyx/stigma/twig/oldStem/crownBlossom/
// crownFoliage；twig/oldStem = 槽 profile stemMaterial 单源再导出）+ 花卡宽
// 几何派生导出 GARDENIA_FLOWER_CARD_W_MID = 0.065（冻结接口 2——几何侧单源，
// 材质 import 消费禁双写）+ 树高锚 1.30m（域中值——涌现 1.3257 偏差 2.0% <
// 2% 容差锚维持）——冻结命名逐位对上，本侧零偏离。
import { buildGardeniaMaterials } from '../tree/gardenia/gardeniaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花白花疏布远距混相身份卡 / foliage = ANCHORS.crownFoliage
 *  无花绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产
 *  无花态冠色 = 远距读向端 crownFoliage 非 leaf 记账位——rosa 同构第四例〕） */
const GARDENIA_PRESET_SWATCH = {
  /** default 盛花·白花疏布（= 锚 crownBlossom #74925e——白花疏布 × 亮绿叶幕
   *  远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒
   *  default〕；**白花键登账承载行**——观花子域白花首例的冠色行人口） */
  default: GARDENIA_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花·绿叶丛（= 锚 crownFoliage #5c7f4b——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: GARDENIA_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_gardenia',
  name: '栀子',
  category: 'plant',
  tags: ['植物', '灌木', '栀子', '栀子属', '茜草科', '观花', '常绿', '初夏花', '白花', '芳香', '高脚碟花冠', '对生叶', '庭园', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.10 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，常绿密圆冠谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 6990, // 实数 = slot-0 锚点 High 档结构计数（皮 3180 恒定 + 对列叶卡 1891×2 + 花卡 14×2——Step 3a 探针 2026-10-15；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第十例入链**——0.6–2m 常绿密圆冠多干密丛的远距剪影 + 白花
  // 疏布冠混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS
  // 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第十消费者**（注册面计数对账归 3c——定稿后第八纯消费成员：51/51 零字段增删的稳定性第九轮续证）
  // 色卡（T014.10 两卡——裁定 1/2/9：default 身份卡〔盛花白花疏布——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶无花态〔T024 'foliage'
  // id 域——hibiscus/rosa/杜鹃/山茶/紫荆后第六消费者语义位〕；无 autumn〔常绿
  // ——裁定 7 记档归族门季相线〕、无 clipped〔消费形制 = 江南庭园/野生自然密
  // 圆冠〕、无变体卡〔重瓣白蟾/斑叶/矮生栽培群 + 山栀/水栀商品两型归域外记档
  // ——裁定 1/9〕；swatch 两处同源：default = ANCHORS.crownBlossom / foliage =
  // ANCHORS.crownFoliage——零手写十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·白花疏布', swatch: hexOf(GARDENIA_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(GARDENIA_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina/
  // hibiscus/rosa/杜鹃/山茶/紫荆同例第十数据点，仅此一处）：default/foliage
  // 两卡 geometry 不同（default 对列叶 + 枝顶花混布人口 vs foliage 全对列叶卡
  // 人口——卡内容分源；**Low 侧亦互异**：default 花面壳卡人口——观花资产白花
  // 冠混相无叶色承载位 ⇒ 花域壳卡唯一承载）——ProceduralSourceCache 读本字段
  // 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-15（三轮收档回调后）：
    // h 0.964–1.948 / w 1.034–1.988**——双卡合读〔骨架 rng 恒等，花卡 1:1 置换
    // 守恒 ⇒ 双卡同 bbox〕；w 含花位外冠化的包络微扩〔实际叶幕包络投影净空
    // 0.8cm + 单朵散布 ≤8mm——杜鹃校准终态机制整体复制〕）。物种锚 slot-0
    // **1.3257m 高**（消费主窗 [0.6, 2.0] 中位段中龄个体锚 1.3 的 +2.0% ⊂
    // ±10% 宽带）；体量差异轴 8 槽 ⊆ 消费主窗 [0.6, 2.0]（slot-5 上限 1.948 +
    // 涌现余量 ⊆ 2.0 带界不越〔探针对锚〕）；**涌现 w/h 0.862–1.195 ⊆ 族工程带
    // [0.74, 1.22] 无越带槽**（物理冠幅 = 干姿 + 枝级外拱 + 中大卡外伸 + 花位
    // 外冠共构，envelopeWidthRatio 仅密度场参考系〔九先例同型〕）
    heightRange: { min: 0.96, max: 1.95 },
    widthRange: { min: 1.03, max: 1.99 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.10 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return GARDENIA_SHAPE_PROFILES[Math.min(slot, GARDENIA_SHAPE_PROFILES.length - 1)]!;
  }
  return GARDENIA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.10 裁定 2——**卡序惯例第六例**：default =
  // 盛花白花疏布身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 GARDENIA_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: GardeniaCardPresetId =
    params?.preset != null && params.preset in GARDENIA_CARD_PRESETS
      ? (params.preset as GardeniaCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildGardeniaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔枝顶单生高脚碟花 SDF + 对列革质叶卡〕/
  // foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道——合并对账归 3c）
  const { bark, canopy, canopyDepth } = buildGardeniaMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
