/**
 * runtime/procedural/assets/asset_shrub_rosa —— 程序化植物资产：月季
 * （*Rosa chinensis* Jacq.〔FRPS 37:422 正名月季花——蔷薇科 Rosaceae 蔷薇属
 * ~200 种中国 82 种；俗名链：**月月红（江苏浙江）/ 月月花（四川）**〔连续开花
 * 习性的志书名称级直证——remontancy 身份轴中文锚〕，**直立落叶灌木**「直立灌木，
 * 高 1-2 米」FRPS＝FOC 双志书逐字同；异名 *R. sinica* / *R. nankinensis* /
 * *R. indica* auct.；种下三变种——原变种 var. *chinensis* 花半重瓣至重瓣红粉白
 * ＝身份主锚 + var. *spontanea* 单瓣红原始种 + var. *semperflorens* 深红紫〕），
 * T014.6 灌木族**第六成员**——**族内观花子域第二例**（朵级半重瓣花卡〔花即身份
 * 中国十大名花裁定的主代理裁定 + 连续花期 4–9 月六个月长窗身份季 + 「同茎逐茬
 * 连续开花」时序语义族内独有三判据——观花语言沿 T013 谱系朵级真比例第二例承接
 * ：外轮 5 瓣 cos5θ + 内轮 5 瓣错半相位 + 蕊心残存〔半重瓣定档——原变种主态
 * 「重瓣至半重瓣」的半重瓣端〕+ 花径 4–5cm ⊂ 卡宽 0.04–0.05m 近 1:1 + 红/粉/
 * 白稀/紫四端点统计谱 + 外向微俯谱〕）+ **蔷薇科灌木首例**（与 T013 花木族蔷薇科
 * 乔木六成员跨族同科对位——李属/苹果属/樱属后蔷薇属）+ **连续花期轴语义第二式**
 * （月季「月月红」连续开花统计态 vs 木槿朝开暮落逐日更替——花相时效语义差分）+
 * **奇数羽状复叶族内第二例**（nandina 三回羽状后——本种一回 3–5 小叶粗档：1 卡
 * = 1 复叶卡内 SDF 3–5 小叶羽列 + 锐锯齿载波 + 托叶贴生亚像素零承诺）+ **皮刺
 * 不建模建账判弱**（密度种内全域 abundant→absent 无典型档——裁定 4 记档归族门
 * 皮刺线）+ **茎三段谱第六式**（嫩红紫 → 绿 → 褐——红紫嫩端族内首例三段门控）
 * + 果不建模第七例（蔷薇果 1–2cm 无 Showy 字段——果卡线第七数据点维持不建链）。
 * 方法复制自 hibiscus asset_shrub_hibiscus（**主参照——同族最近先例 + 观花子域
 * 直接前例**：入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡内容分源
 * + LOD 三档 + 资产模块头账目口径），消费造型档中龄直立圆整密丛盛花个体 ≈1.5m
 * 〔Spec 消费摘要体量域 1.0–2.0m〔高 1–2m 双志书逐字同〕消费中位段；w/h 0.98
 * ⊂ 本资产裁定谱 [0.90, 1.25]——NC State 等高宽 rounded 单值带内中位〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等 **24198**
 * 〔slot-0 三档 × 双卡六组合真流实测——骨架/干/枝/簇位/复叶位/花位候选生成不读
 * preset，preset 只进「消费后映射」〔default L4 顶位簇集生候选末 n 位 j ≥ K−n →
 * 朵级半重瓣花卡 ∥ foliage 恒全复叶卡——花路由结构性关闭，rosaGeometry 模块头
 * 设计①②③〕），几何生成全部在 ./tree/rosa/rosaGeometry（多干基盘丛发射骨架
 * 〔5 干 4 级链 + 首过渡 ts 0.30 中下位——直立圆整谱系中位〕+ 互生复叶列卡/
 * 朵级集生花卡双卡语言 + 三域卡组 v 域 + 通透过滤 + minY 精确贴地）；全部数值
 * 依据 docs/research/rosa-reference.md Spec **@1.0**（主代理 D38 终审 2026-10-07
 * 零修正：13 硬锚 + 连续开花四锚 + 皮刺/品种域证据；照片 P1/P2 双问承结构读向
 * ），逐字段注释见 ./tree/rosa/rosaShapeProfile（Step 2 交付——**该文件只读**
 * ）。形态参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后
 * 第四纯消费成员**——51/51 逐字段消费零字段增删/改名/类型变化，稳定性第五轮
 * 续证〔014.3/014.4/014.5 纯消费三例后本例续证〕）；build 内做 morphSeed →
 * slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共
 * 签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_rosa', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：**消费主档 1.0–2.0m × 直立圆整**（「直立灌木，高1-2米」
 * FRPS＝FOC 双志书逐字同 + NC State 6–8ft 栽培老株带收录至大体量槽——w/h ≈ 1.0
 * rounded 等高宽）；8 槽实测带（双卡合读，High 档，Step 3a 探针〔中断恢复
 * 重验复测同值〕）高 **1.049–1.882m** / 宽 **1.005–1.828m**（体量差异轴 8 槽 ⊆
 * 消费主档 [1.0, 2.0]；slot-0 锚涌现 1.515 ⊂ 锚 1.5 ±10% 宽带偏差 +1.0%）；
 * **涌现 wh 0.835–1.274 记档带**（**slot-2 1.274 = 槽级记档微越族带 1.22 上界
 * ——记档不回调**——宽幅端槽涌现，Step 4 像素判读取舍记档；物理冠幅 = 干姿 +
 * 枝级外拱 + 小卡外伸共构〔五先例同型〕）；**M8 机位档回归第五例**（1.5m 主体
 * ×5.4 ≈ 8m——任务书裁定 7 与 euonymus 同档；VIEW_TARGET_Y = 0.75 丛心中点
 * ——3c Stage 定档）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/rosa/rosaMaterials
 * ——**3b 交付 + 合并对账收口（恢复验证轮 2026-10-02 四项闭合）**：buildRosa
 * Materials(level, preset) 单入口三件套 { bark; canopy; canopyDepth } + 色锚
 * 单源 ROSA_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结——3b/注册面
 * import 消费，本表 swatch 与 3c CROWN_PRESETS 均自该导出，零手写十六进制〕；
 * 按 uv v 域三域分流〔**族内三域卡组第六数据点**：复叶域 v ∈ [0.0, 2.97]（u =
 * 卡内横向 0–1 空间坐标——族级契约）/ 花域 v ∈ [3.0, 5.95]（u = 逐卡相位——
 * 花木族花/果卡契约，横向空间坐标由方案 A 位置投影重建，**归一分母 = 几何侧
 * 冻结导出 ROSA_FLOWER_CARD_W_MID = 0.045**〔rosaGeometry 单源——3b import
 * 消费禁硬编码，合并对账项①已收口〕）/ 皮域 v ∈ [6.0, 6.97]（逐管归一弧长
 * ——**枝龄三段 v 域门控第六式〔红紫嫩端首例〕**：嫩茎红紫 twigColor〔NC
 * State「reddish purple」直句〕→ 中段绿 stemGreen〔三段第三色——profile 锚
 * 表单源〕→ 老干褐 oldStemColor，import ANCHORS.twig/stemGreen/oldStem 单源
 * 禁手写）；域阈值 3.0 / 6.0〕）：
 *      0 树皮（5 基干 + 四级枝 + 底盖——纯拓扑 2650 恒等口径）—— bark 件：
 *        **皮语言不立号第六例维持**（裁定 4 前提——密丛皮面可见度中档：族内
 *        若开皮线本种非首位；三段谱系由枝龄 v 域门控三端承载，皮刺零几何零
 *        色层〔裁定 4〕；**bark 配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（互生复叶列卡 + 朵级集生花卡〔default〕——三域卡组）—— canopy
 *        件：复叶 SDF（**族内复叶第二例〔nandina 先例承接改写〕**：1 卡 = 1
 *        复叶〔连叶柄 5–11cm〕卡内 SDF 3–5 小叶羽列〔宽卵形至卵状长圆形
 *        2.5–6cm〕+ 锐锯齿载波 + 小叶柄/顶叶柄位差分 + 上面暗绿常带光泽〔光
 *        泽 = 高光位〕+ 下面色较浅〔两面表达族内唯一直句承重位〕+ 新叶红紫
 *        卡级键控 + 背光透射）+ 花 SDF（**族内观花子域第二例 + 朵级真比例第
 *        二例**：朵位环 + 外轮 5 瓣 cos5θ 正确链 + 内轮 5 瓣错半相位〔半重瓣
 *        定档〕+ 蕊心残存乳黄 + **四端点花色谱统计谱**〔红主读向/粉红/白稀/
 *        紫端——aLeafRand 宿主〕+ 倒卵瓣先端凹缺 + 外向微俯俯角谱〔花梗细长
 *        大花下垂 P1 互证——确定性散列派生零 rng〕+ **真比例直绘**〔物理花径
 *        ≈4.0–4.3cm ⊂ 4–5cm 带内段〕）+ 风动（aSeed 整丛缓摆〔1.5m 中小灌木档
 *        0.021〕+ aBend 卡级两档 v 域路由——**花卡高频低幅快颤档**〔纸质轻瓣
 *        ——hibiscus 花卡先例〕∥ 复叶卡中频中幅〔中卡惯量〕）——全归 3b SDF
 *        域。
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
 *      **default/foliage 两卡 geometry 不同**（default 复叶 + 花混布人口 vs
 *      foliage 全复叶人口——卡内容分源；**卡序反转第二例**〔default = 盛花身份
 *      卡 ∥ foliage = 无花绿叶——观花子域族内惯例成立判定，任务书裁定 2〕，
 *      pittosporum/viburnum/nandina/hibiscus 结构级分源第五数据点后第六例），
 *      ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡零
 *      共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——非
 *      阻塞：default = 连续盛花绿叶同放正是观花资产散布背景主用例〔观花身份
 *      资产 default 即身份卡——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 ROSA_PRESET_COLOR_ANCHORS 消费〔单源在 profile〕，
 *      色值零双写零手写十六进制）**：default = 连续盛花·红粉满丛（**#a05855**
 *      = crownBlossom 红主读向花 × 暗绿叶的远距混相端 (160,88,85)——R 通道主相
 *      红调〔「月月红」名锚红主读向 + FRPS 红首列的远读统计混相主位〕——**
 *      CROWN_PRESETS default 行同源**〔3c 接线——裁定 9 双行〕）/ foliage =
 *      无花·绿叶丛（**#40704a** = ANCHORS.crownFoliage 叶绿锚远距提亮派生端
 *      (64,112,74)——**本资产新增键的双行需求**〔hibiscus 单 crownBlossom 键
 *      + leaf 直锚的卡序反转第二例扩展——foliage 行经独立 crownFoliage 锚而非
 *      leaf 直锚：观花资产无花态冠色 = 远距读向端非近景记账位〕；叶色两卡同源
 *      〔材质叶域 GLSL 逐字同源〕，foliage = 花后/非盛花读向的绿叶冠〔T024
 *      'foliage' id 域第三消费者〕；**冠变干不变**：两卡干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决裁定 5——NC State 无 Showy 字段〔Fruit Value 仅
 *      Long-lasting〕+ 蔷薇果 1–2cm @M8–M14 亚像素档 + 花身份主导——**果卡线
 *      第七数据点维持不建链**）、皮刺（三判据否决裁定 4——密度种内全域
 *      abundant→absent 无典型档 + @消费距离亚像素；皮刺线归族门候选记档）、
 *      变体卡（现代月季六分类群 + 黄橙端 *R. gigantea* 血统域外——裁定 6：
 *      presets 主锚 = 原种谱红/粉/白 + 紫端；'Mutabilis' 转色/Pumila 微型记档
 *      归族门变体线）、winter 裸枝卡（落叶事实进 meta/Spec——非身份级色征
 *      裁定 8 同 014.5 处置；季相卡位归族门/Style 线）、单瓣 var. spontanea 与
 *      全重瓣品种群（花型谱建卡只取半重瓣端——裁定 1 域外记档）、朵级开谢时相
 *      （连续花期统计态表达零承诺——裁定 2）、hip 经冬弱句（观果判定输入弱于
 *      nandina persist 直句记档）——详见 rosaShapeProfile 模块头。
 * LOD（T014.6 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇
 *      位决策（档间不变量、发射计划见 rosaGeometry 模块头；**Mid 复叶卡掩码
 *      j%2<1 = 7 选 4**〔K7 奇数取整档——集生簇末位 j = 6 恒入选 = **花身份
 *      Mid 全量延续**的结构位，nandina 果卡 j=2 同判例 + hibiscus j=8 同位
 *      第二例〕；**Low = 逐保留簇复叶壳卡 + default 花面壳卡隔 1 取 1**〔观花
 *      资产花色冠混相无叶色承载位 ⇒ 花域壳卡 = 唯一承载——**Low 双卡几何互异
 *      **〔花面壳卡人口差〕vs nandina Low 双卡恒等的记档差分——hibiscus 同判
 *      第二例〕）；levels 声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime
 *      常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 恢复轮
 *      实测快照〔中断恢复重验复测同值〕，规范种子 morphSeedOf——rosa Structure/Lod 分件全表锁）：
 *      **High 总面 4984–5976 ≤ 20000**（slot-0 default 皮 2650 + 复叶 1326×2 +
 *      花 189×2 = **5680** / foliage 皮 2650 + 复叶 1515×2 = 5680——**双卡同值
 *      **：花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关的结构性保证〔对账不变量
 *      foliage.leafCards 1515 = default.leaf 1326 + flower 189——hibiscus 守恒
 *      式第二例〕；结构性上限 7690〔皮 2650 + 卡候选 2520×2，100% 存活最坏
 *      情形〕）；**Mid 2066–2632**——注：slot 端低于灌木 Mid 带 2500 下界的
 *      槽级涌现记档〔1–2m 体量段 5 干 K7 密丛的 Mid 面下探——**预算带第六
 *      数据点归族门记档**，与 Low 带同读向不阻塞〕/ **Low default 970–1078 ∥
 *      foliage 938–1006 ⊆ [800,1600]**；rng 消费 slot-0 三档 × 双卡六组合
 *      真流恒等 **24198**（快照锁——Structure/Lod 测试）；minY 三档 × 双卡
 *      全 0。
 * 涌现带校准记档：slot-0 涌现 1.515（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 1.5 偏差 +1.0% ⊂ ±10% 宽带——**Step 3c 零校准回调
 *      〔派遣简报机位集定档即用〕〕）；3b 材质树高锚 1.5m 本地单源直读（合并
 *      对账项③——profile heightDomain 域中值 ≈1.52 偏差 1.3% < 2% 容差锚维持
 *      、越 ±2% 锚准带归校准轮记档 rosaMaterials 模块头）；**ROSA_LEAF_ASP
 *      合并对账项④ 恢复验证轮裁定 1.30→1.60**（profile 域中值派生——几何侧
 *      卡幅域调整自动跟账；一切 3c 出图以当前代码为准）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildRosaGeometry } from '../tree/rosa/rosaGeometry';
import {
  ROSA_CARD_PRESETS,
  ROSA_PRESET_COLOR_ANCHORS,
  ROSA_SHAPE_PROFILES,
} from '../tree/rosa/rosaShapeProfile';
import type { RosaCardPresetId } from '../tree/rosa/rosaShapeProfile';
import { buildRosaMaterials } from '../tree/rosa/rosaMaterials';
// 3b 交付（park-shader-agent）+ 合并对账收口（恢复验证轮 2026-10-02 四项闭合，
// 3c 接线）：buildRosaMaterials(level, preset) → { bark; canopy; canopyDepth }
// 单入口三件套 + 色锚单源 ROSA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结
// + 合并对账项②收口：profile 数值集胜出——3b 独有键 newLeaf 上栽 profile +
// 冠色双键 crownBlossom/crownFoliage 均经同一导出）+ 花卡宽几何派生导出
// ROSA_FLOWER_CARD_W_MID = 0.045（项①——几何侧单源，材质 import 消费禁双写）
// + 叶卡各向同性折算 ROSA_LEAF_ASP = profile 域中值 1.60（项④——1.30→1.60
// 恢复验证轮裁定）+ 树高锚 1.5m（项③——域中值偏差 1.3% < 2% 容差锚维持）
// ——冻结命名逐位对上，本侧零偏离。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 连续盛花远距混相身份卡 / foliage = ANCHORS.crownFoliage 无花
 *  绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；**本资产新增键的
 *  双行需求**：观花资产无花态冠色 = 远距读向端 crownFoliage 非 leaf 记账位〕） */
const ROSA_PRESET_SWATCH = {
  /** default 连续盛花红粉满丛（= 锚 crownBlossom #a05855——红主读向花 × 暗绿叶
   *  远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒 default〕） */
  default: ROSA_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花绿叶丛（= 锚 crownFoliage #40704a——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: ROSA_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_rosa',
  name: '月季',
  category: 'plant',
  tags: ['植物', '灌木', '月季', '蔷薇属', '观花', '落叶', '连续花期', '半重瓣', '复叶', '庭院', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.6 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，直立圆整谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 5680, // 实数 = slot-0 锚点 High 档结构计数（皮 2650 恒定 + 复叶卡 1326×2 + 花卡 189×2——Step 3a 探针〔中断恢复重验复测——rosaGeometry 实测快照〕；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第六例入链**——1–2m 直立圆整密丛的远距剪影 + 红粉花色冠混相
  // 远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.crownBlossom/
  // crownFoliage 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache 经
  // broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS 增行归 3c 注册面——
  // 本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第六消费者**（taxonomy 5→6 归 3c 注册面——定稿后第四纯消费成员：51/51 零字段增删的稳定性第五轮续证）
  // 色卡（T014.6 两卡——裁定 1/2/6：default 身份卡〔连续盛花绿叶同放——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 无花绿叶态〔T024 'foliage' id
  // 域——yedoensis/persica/mume/hibiscus 后第三消费者语义位〕；无 autumn〔落叶
  // 灌木——裸枝冬态非身份级色征，裁定 8 记档归族门季相线〕、无 clipped〔消费
  // 形制 = 「庭园普遍栽培」自然丛〕、无变体卡〔现代月季品种群 + 三变种谱归族门
  // 变体线——裁定 6〕；swatch 两处同源：default = ANCHORS.crownBlossom /
  // foliage = ANCHORS.crownFoliage——零手写十六进制；**冠变干不变**：两卡干/皮
  // 相同渲）
  presets: [
    { id: 'default', label: '盛花·红粉花满丛', swatch: hexOf(ROSA_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(ROSA_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina/
  // hibiscus 同例第六数据点，仅此一处）：default/foliage 两卡 geometry 不同
  // （default 复叶 + 花混布人口 vs foliage 全复叶卡人口——卡内容分源；**Low 侧
  // 亦互异**：default 花面壳卡人口——观花资产花色冠混相无叶色承载位 ⇒ 花域
  // 壳卡唯一承载）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零
  // 共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针〔中断恢复重验复测——rosaGeometry 实测快照〕：h 1.049–1.882 /
    // w 1.005–1.828**——双卡合读〔骨架 rng 恒等，花卡 1:1 置换守恒〕）。物种锚
    // slot-0 **1.515m 高**（消费主档中位段中龄个体锚 1.5 的 +1.0% ⊂ ±10% 宽带）；
    // 体量差异轴 8 槽 ⊆ 消费主档 [1.0, 2.0]；**涌现 wh 0.835–1.274 记档带
    // （slot-2 1.274 = 槽级记档微越族带 1.22 上界——记档不回调，归族门）**——
    // 物理冠幅 = 干姿 + 枝级外拱 + 小卡外伸共构，envelopeWidthRatio 仅密度场
    // 参考系〔五先例同型〕
    heightRange: { min: 1.049, max: 1.882 },
    widthRange: { min: 1.005, max: 1.828 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.6 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return ROSA_SHAPE_PROFILES[Math.min(slot, ROSA_SHAPE_PROFILES.length - 1)]!;
  }
  return ROSA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.6 裁定 2——**卡序反转第二例**：default = 连续
  // 盛花绿叶同放身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容分源
  // 〔结构级〕；卡位键域消费 ROSA_CARD_PRESETS 表——冻结接口 2 的 import 消费位，
  // 未知卡 id 回退 default）
  const preset: RosaCardPresetId =
    params?.preset != null && params.preset in ROSA_CARD_PRESETS
      ? (params.preset as RosaCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildRosaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔朵级半重瓣花 SDF + 互生复叶列卡〕/
  // foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道——合并对账收口态）
  const { bark, canopy, canopyDepth } = buildRosaMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
