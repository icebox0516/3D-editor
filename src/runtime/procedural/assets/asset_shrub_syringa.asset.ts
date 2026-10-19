/**
 * runtime/procedural/assets/asset_shrub_syringa —— 程序化植物资产：紫丁香
 * （*Syringa oblata* Lindl.〔木犀科 Oleaceae 丁香属落叶灌木或小乔木——FRPS
 * 61:71 / FOC 15；种下白丁香 var. alba 域外记档——presets 主锚原种紫花谱
 * 钉死，裁定 5〕），T014.11 灌木族**第十一成员**——**族内观花子域第七例
 * （轻轨常轨第五例）+ 木犀科 Oleaceae 族内首例〔第十一科——项目级
 * fraxinus/ligustrum/osmanthus 三乔木后族内首例〕+ 紫花色谱位首例（族内既有
 * 红/粉/紫红/白谱系外蓝紫新位——B−R ≥ +6 花谱；crownBlossom 族内首蓝紫
 * 主导冠色行，lgr 跨族紫端先例对位）+ 春花轴第二例（4–5 月——杜鹃同式）
 * + 圆锥序卡第三消费者（跨族 lagerstroemia → viburnum → 本资产）+ 北方春花
 * 身份（FRPS「长江以北各庭园普遍栽培」）+ 挂点第七式「侧芽大序·序直立·朵人
 * 30–100/序统计态」（「圆锥花序直立，由侧芽抽生」FRPS＝"Panicles erect,
 * lateral" FOC 双志书——vs 既有六式每式至少一轴不合）+ 外冠壳路由门
 * FLOWER_SHELL_Q（q≥0.72）消费第四例 + 对列卡第四例（Oleaceae 首例——
 * euonymus 首例 + viburnum 第二例 + gardenia 第三例链后）+ **sub-1.0 宽>长
 * 单叶卡族内第二例/首张单叶**（FRPS「宽常大于长」三源）+ 枝龄两段门控第
 * 十一式（当年生绿-绿褐 ↔ 老枝灰褐-灰白——两段谱无中段）+ 果不建模第十二
 * 例（三判据否决）+ 落叶无 winter/autumn 卡（hibiscus/rosa/cercis 处置沿承
 * ——秋色红叶双源直句记档归族门季相线候选）**。方法复制自 gardenia
 * asset_shrub_gardenia（**014.10R 修复后管线主参照——同构 6 干 4 级链骨架
 * 〔6 干 / 簇位 432 / K10 / 皮面 3252〕：入口契约组织 + preset 尾参路由 +
 * presetSplitsGeometry 卡内容分源 + LOD 三档 + 资产模块头账目口径**；圆锥序
 * 卡语言自 viburnum、对列卡组织自 euonymus——3a 差异位见
 * ./tree/syringa/syringaGeometry 模块头），消费造型档北方庭园中龄多干开展
 * 圆丛盛花个体 ≈2.8m〔Spec 消费摘要体量工程主窗 [2.0, 4.0]m——志书「可达
 * 5m」域外老株端 + NC State 园艺典型 2.4–3.7m × 照片 2–3m 的主窗中位段；
 * w/h 1.00 开展圆丛近等主锚 ⊂ 本资产裁定谱 [0.88, 1.14] ⊆ 族工程带
 * [0.74, 1.22]**无越带槽**——三轮收档回调后涌现 0.742–1.189 全落族带，
 * 见模块头预算锁定账目〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同
 * seed 逐位同结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数
 * 逐位恒等〔slot-0 三档 × 双卡六组合真流实测 **40665**——骨架/干/枝/簇位/
 * 对列叶位/序位候选生成不读 preset，preset 只进「消费后映射」〔default 入门
 * 末级枝端簇候选末对首卡 j = K−2 = 8 → 圆锥序卡 ∥ foliage 恒全对列叶卡——
 * 花路由结构性关闭，syringaGeometry 模块头设计①②③〕），几何生成全部在
 * ./tree/syringa/syringaGeometry（落叶开展圆丛多干密丛发射骨架〔6 干 4 级
 * 链 + 首过渡 ts 0.20 近地面分枝位〕+ 对列大中近方叶卡/侧芽圆锥序卡双卡
 * 语言 + 三域卡组 v 域 + 通透过滤 + 实际叶幕包络投影序位 + minY 精确贴地）；
 * 全部数值依据 docs/research/syringa-reference.md Spec **@1.0**（2026-10-18
 * 落盘——开工校验一致），逐字段注释见 ./tree/syringa/syringaShapeProfile
 * （Step 2 交付——**该文件只读**）。形态参数类型 = 灌木家族契约定稿
 * ./tree/shrub/shrubShapeProfile（**定稿后第九纯消费成员**——51/51 逐字段
 * 消费零字段增删/改名/类型变化，稳定性第十轮续证〔014.3–014.10 纯消费八例
 * 后本例续证——契约纯消费第九例达成，零 D31.2〕）；build 内做 morphSeed
 * → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0
 * ——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点
 * morphSeed（morphSeedOf('asset_shrub_syringa', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实灌木：
 * **消费主窗 2.0–4.0m × 落叶开展圆丛**（8 槽体量带 ⊆ 主窗）；8 槽实测带
 * （双卡合读，High 档，Step 3a 探针 2026-10-18——**三轮收档回调后**：树高
 * 补偿 0.69→0.633 + 枝级混合 0.48→0.42→0.52 双端对向回调 + 延伸上举
 * 0.08→0.16）高 **2.048–3.408m** / 宽 **2.205–3.952m**；**涌现 w/h
 * 0.742–1.189 ⊆ 族工程带 [0.74, 1.22] 无越带槽**（slot-0 锚涌现 2.814 =
 * 锚 2.8 +0.5% ⊂ ±10% 锚准带；物理冠幅 = 干姿 + 枝级外拱 + 大中卡外伸 +
 * 序位外冠共构〔九先例同型〕）；**M14 机位档**（2.8m 主体 ×5.2 ≈ 14–15m²
 * ——hibiscus/山茶/紫荆中大窗第四例观花；VIEW_TARGET_Y 归 3c Stage 定档）；
 * 原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/syringa/
 * syringaMaterials——**3b 交付（park-shader-agent 并行 Step）+ 合并对账归
 * 3c 派遣前**：buildSyringaMaterials(level, preset) 单入口三件套 { bark;
 * canopy; canopyDepth } + 族工厂 createSyringaCanopyMaterial /
 * createSyringaBarkMaterial（speciesRegistry 冠色代理面——3c 注册面）+ 色锚
 * 单源 SYRINGA_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结八键——
 * 3b/注册面/3c CROWN_PRESETS import 消费，本表 swatch 自该导出零手写十六
 * 进制〕；按 uv v 域三域分流〔**族内三域卡组第十一数据点**：对列叶域
 * v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——族级契约）/ 序卡域
 * v ∈ [3.0, 5.95]（u = 逐卡相位——花木族花/果卡契约〔**统计卡——014.10R
 * 单朵卡心锚定修不适用**：方案 A 周期前提成立〕，横向空间坐标由方案 A 位置
 * 投影重建，**归一分母 = 几何侧冻结导出 SYRINGA_FLOWER_CARD_W_MID = 0.13**
 * 〔syringaGeometry 单源——3b import 消费禁硬编码〕）/ 皮域 v ∈ [6.0, 6.97]
 * （逐管归一弧长——**枝龄两段 v 域门控第十一式**：v = 6.0 + ageNorm·0.97
 * 单调〔**老 0 ↔ 嫩 1**〕，当年生绿-绿褐 twigColor ↔ 老枝灰褐-灰白
 * oldStemColor——两段谱无中段，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3252 恒等口径）—— bark 件：
 *        **皮语言不立号第十一例维持**（裁定 7——多干密丛皮面可见度低
 *        euonymus 先例；两段谱系由枝龄 v 域门控两端承载；**bark 配方不读
 *        preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（对列大中近方叶卡 + 侧芽圆锥序卡〔default〕——三域卡组）
 *        —— canopy 件：叶 SDF（**族内对列卡第四例〔Oleaceae 首例〕**：
 *        卵圆-肾形 sub-1.0 宽>长轮廓〔FRPS「宽常大于长」三源——族内首张
 *        sub-1.0 aspect 主锚卡〕+ 心形-截形基 + 短凸尖-长渐尖先端 + 全缘
 *        零齿载波〔pittosporum 全缘锁谱续——种级无明写三源构成记档同
 *        gardenia〕+ 上面深绿/下面淡绿二面 + 革质-厚纸质端 + 背光透射）+
 *        序 SDF（**圆锥序卡第三消费者**：卡内多行位点统计语义〔1 序
 *        30–100 朵的朵级统计承载〕+ 蕾深紫红→开淡紫→末花淡褪三时点色变链
 *        〔转色梯度源 = 序内 tl——蕾端富集靠序顶〕+ 朵级 4 裂色点 cos4θ 弱
 *        表达〔跨族 osmanthus 方法先例〕+ 喉部深紫点亚像素弱表达位候选——
 *        全归 3b SDF 域）+ 风动（aSeed 整丛缓摆〔M14 2.8m 档〕+ aBend 卡级
 *        两档 v 域路由——序卡竖卡快颤档 ∥ 对列叶卡中频中幅）——全归 3b
 *        SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；序卡 uv.u 与 aLeafRand
 *      同值双消费〔相位 + 三时点色变链统计谱一源〕；皮组恒 0）、aBend（风动
 *      摆幅权重，卡内根→尖非降——两卡种同公式，**序卡竖卡契约实值**；皮组
 *      恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；
 *      vTreePos/vCardNrm = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池
 *      键原生支持）；**default/foliage 两卡 geometry 不同**（default 对列叶 +
 *      侧芽圆锥序混布人口 vs foliage 全对列叶人口——卡内容分源；**卡序惯例
 *      第七例**〔default = 盛花花叶同放满冠身份卡 ∥ foliage = 纯叶无花——
 *      FRPS 属句「与叶同时抽生或叶后抽生」无先花后叶表述 ⇒ 非 cercis 减载型
 *      **置换守恒型**：foliage.leafCards = default.leafCards + default.
 *      flowerCards——1:1 置换守恒，High/Mid 总面与 preset 无关〕，
 *      pittosporum/…/紫荆/栀子结构级分源后**第十例**），ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default =
 *      盛花紫花序正是观花资产散布背景主用例〔观花身份资产 default 即身份卡
 *      ——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 SYRINGA_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·紫花序（**
 *      #6d7a7f** = crownBlossom 紫花序群 × 深绿叶幕的远距混相端 (109,122,127)
 *      ——**B 通道主导 B−R = +18 ≥ +6**〔lgr 跨族紫端先例对位——族内首蓝紫
 *      主导冠色行；紫花雾远读——枝上段 15–30 大序密布的混相中高位 55:45 派生
 *      锚〕——**CROWN_PRESETS default 行同源**〔3c 接线——紫花键登账承载行
 *      ，裁定 9〕）/ foliage = 无花·绿叶丛（**#3c765f** = crownLeaf 叶绿锚
 *      远距提亮派生端 (60,118,95)——观花资产无花态冠色 = 远距读向端非近景
 *      记账位〔rosa/杜鹃/山茶/栀子同构第五例后续位〕；叶色两卡同源〔材质叶
 *      域 GLSL 逐字同源〕，foliage = 花后/非盛花读向的绿叶冠〔T024 'foliage'
 *      id 域——第七例〕；**冠变干不变**：两卡干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 *      不表达）：果（裁定 6 三判据否决**第十二例**——中国语境无观果句〔FRPS
 *      用途句全为 SO₂ 净化/芳香油/代茶〕+ 果期 6–10 月与 4–5 月身份季错开 +
 *      族内无独有观果语义——**果卡线第十二数据点维持不建链**）、winter 卡 +
 *      **autumn 键**（裁定 8——落叶处置沿承 + 秋色红叶双源直句〔NC State
 *      "only lilac with any appreciable autumn color" + Bean's "turn red"〕
 *      **记档归族门季相线候选**——花身份资产季相键控无族内先例；无 autumn
 *      键 ⇒ presetSplitsGeometry 人口不触发〔default ∥ foliage 双卡几何互异
 *      由 Low 花面壳 + 卡人口层承载——hibiscus 先例机制〕）、clipped 卡（消费
 *      形制 = 北方庭园自然开展圆丛——绿篱修剪态归散布线）、变体卡（白丁香
 *      var. alba 花色全域翻转非参数位——域外记档归族门变体线，裁定 5；朝鲜
 *      丁香/欧丁香近缘域界域外）、芳香（FRPS「花可提制芳香油」+ NC State
 *      Fragrant——非视觉身份轴记档不建模〔osmanthus/gardenia 先例链〕）、
 *      朵级细构（细管 0.8–1.7cm + 4 裂直角开展先端兜状内弯 + 药黄内藏——
 *      统计档零承诺，cos4θ 弱表达候选归 3b）、喉部深紫点（亚像素弱表达位
 *      候选记档不承诺）、皮孔细点 + 幼部腺毛（Verified 志书正句但近景亚像素
 *      档——rosa 皮刺/托叶亚像素否决判例法同判）——详见
 *      syringaShapeProfile 模块头。
 * LOD（T014.11 三档交付，家族方法复制）：build 透传 params.level（缺省
 *      'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流
 *      同骨架/簇位决策（档间不变量、发射计划见 syringaGeometry 模块头；
 *      **Mid 对列叶卡掩码 j%2<1 奇偶位减载 + 序位末对首卡 j = 8 恒入选保序
 *      位延续**〔Mid 序卡 = High 序卡恒等——1 序/簇的结构性保证〕；**Low =
 *      逐保留簇对列叶壳卡 + default 圆锥序面壳卡隔簇访问**〔观花资产紫花冠
 *      混相无叶色承载位 ⇒ 花域壳卡 = 唯一承载——**Low 双卡几何互异**〔花面
 *      壳卡人口差——hibiscus/rosa/杜鹃/栀子后**第四例**〕〕）；levels 声明
 *      三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-18，规范种子 morphSeedOf——三轮收档回调后；syringa
 *      Structure/Lod 分件锁 + 基线 JSON syringa 成员行回填归主会话收口）：
 *      **High 总面 7208–9316 ≤ 20000**（slot-0 default 皮 3252 + 对列叶
 *      2780×2 + 序卡 25×2 = **8862** / foliage 皮 3252 + 对列叶 2805×2 =
 *      8862——**双卡同值**：序卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关的结构
 *      性保证〔对账不变量 foliage.leafCards 2805 = default.leaf 2780 +
 *      flower 25——rosa/杜鹃/山茶/栀子守恒式第五例〕；结构性上限 11892〔皮
 *      3252 + 卡候选 4320×2〕；任务书预期带 ~6800–8800 的上溢记档：M14
 *      枝长 → 簇位存活 319–370/432 高于 gardenia 312/432 同构档——探针实测
 *      回填，族带内不回调）；**Mid 2856–3920 ⊆ [2500, 5000]**（对列卡 K10
 *      候选计划下 Mid 结构性足量；slot-6 疏朗端 2856 带内 = 密度轴差分的
 *      下段收口——gardenia slot-6 2506 同型）；**Low default 1152–1274 ∥
 *      foliage 1132–1232 ⊆ [800,1600]**（Low 双卡互异 = default 序面壳卡
 *      人口）；rng 消费 slot-0 三档 × 双卡六组合真流恒等 **40665**（快照锁
 *      ——Structure/Lod 测试）；minY 三档 × 双卡全 0。
 * 涌现带校准记档：slot-0 涌现 2.814（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 2.8 偏差 +0.5% ⊂ ±10% 宽带——**三轮收档回调后**
 *      〔树高补偿 0.69→0.633 + 枝级混合 0.48→0.42→0.52 双端对向回调 +
 *      延伸上举 0.08→0.16——slot 间 wh 展宽压缩至 0.447 ⊆ 族带宽 0.48，
 *      见 syringaGeometry 模块头定档记档〕）；3b 材质树高锚 2.80m 本地单源
 *      直读（profile heightDomain 域中值 2.80 = 涌现 2.814 偏差 0.5% < 2%
 *      容差锚维持——**合并对账项**：越 ±2% 锚准带归校准轮记档
 *      syringaMaterials 模块头）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildSyringaGeometry } from '../tree/syringa/syringaGeometry';
import {
  SYRINGA_CARD_PRESETS,
  SYRINGA_PRESET_COLOR_ANCHORS,
  SYRINGA_SHAPE_PROFILES,
} from '../tree/syringa/syringaShapeProfile';
import type { SyringaCardPresetId } from '../tree/syringa/syringaShapeProfile';
// 3b 交付（park-shader-agent 并行 Step 3b）+ 合并对账归 3c 派遣前（冻结接口）：
// buildSyringaMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口
// 三件套 + 族工厂 createSyringaCanopyMaterial(level, preset) /
// createSyringaBarkMaterial(level)（speciesRegistry 冠色代理面——3c 注册面）+
// 色锚单源 SYRINGA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结八键：
// bud/flowerLilac/flowerFade/leaf/crownBlossom/crownLeaf/twig/oldStem；
// twig/oldStem = 槽 profile stemMaterial 单源再导出）+ 序卡宽几何派生导出
// SYRINGA_FLOWER_CARD_W_MID = 0.13（冻结接口 1——几何侧单源，材质 import
// 消费禁双写）+ 外冠壳门 SYRINGA_FLOWER_SHELL_Q = 0.72（冻结接口——材质侧
// 零消费，测试消费单源）+ 树高锚 2.80m（域中值——涌现 2.814 偏差 0.5% <
// 2% 容差锚维持）——冻结命名逐位对上，本侧零偏离。
import { buildSyringaMaterials } from '../tree/syringa/syringaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花紫花序远距混相身份卡 / foliage = ANCHORS.crownLeaf
 *  无花绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产
 *  无花态冠色 = 远距读向端 crownLeaf 非 leaf 记账位——rosa/杜鹃/山茶/栀子
 *  同构第五例〕） */
const SYRINGA_PRESET_SWATCH = {
  /** default 盛花·紫花序（= 锚 crownBlossom #6d7a7f——紫花序群 × 深绿叶幕
   *  远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒
   *  default〕；**紫花键登账承载行**——族内首蓝紫主导冠色行的人口） */
  default: SYRINGA_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花·绿叶丛（= 锚 crownLeaf #3c765f——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: SYRINGA_PRESET_COLOR_ANCHORS.crownLeaf,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_syringa',
  name: '紫丁香',
  category: 'plant',
  tags: ['植物', '灌木', '紫丁香', '丁香属', '木犀科', '观花', '落叶', '春花', '紫花', '芳香', '圆锥花序', '对生叶', '北方庭园', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.11 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，落叶开展圆丛谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 8862, // 实数 = slot-0 锚点 High 档结构计数（皮 3252 恒定 + 对列叶卡 2780×2 + 序卡 25×2——Step 3a 探针 2026-10-18；多档起声明面取细模档；双卡同值——序卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第十一例入链**——2–4m 落叶开展圆丛多干密丛的远距剪影 + 紫花
  // 序群冠混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownLeaf 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache
  // 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS 增行归 3c 注册面
  // ——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第十一消费者**（注册面计数对账归 3c——定稿后第九纯消费成员：51/51 零字段增删的稳定性第十轮续证）
  // 色卡（T014.11 两卡——裁定 2/5/8：default 身份卡〔盛花紫花序——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶无花态〔T024 'foliage' id
  // 域——hibiscus/rosa/杜鹃/山茶/紫荆/栀子后第七消费者语义位〕；无 autumn〔落叶
  // + 秋色红叶记档归族门季相线——裁定 8〕、无 clipped〔消费形制 = 北方庭园自然
  // 开展圆丛〕、无变体卡〔白丁香 var. alba 域外记档——裁定 5〕；swatch 两处
  // 同源：default = ANCHORS.crownBlossom / foliage = ANCHORS.crownLeaf——零手写
  // 十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·紫花序', swatch: hexOf(SYRINGA_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(SYRINGA_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina/
  // hibiscus/rosa/杜鹃/山茶/紫荆/栀子同例第十一数据点，仅此一处）：default/
  // foliage 两卡 geometry 不同（default 对列叶 + 侧芽圆锥序混布人口 vs
  // foliage 全对列叶卡人口——卡内容分源；**Low 侧亦互异**：default 序面壳卡
  // 人口——观花资产紫花冠混相无叶色承载位 ⇒ 花域壳卡唯一承载——hibiscus/
  // rosa/杜鹃/栀子后第四例）——ProceduralSourceCache 读本字段令共享键含卡段
  // （跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-18（三轮收档回调后）：
    // h 2.048–3.408 / w 2.205–3.952**——双卡合读〔骨架 rng 恒等，序卡 1:1 置换
    // 守恒 ⇒ 双卡同 bbox〕；w 含序位外冠化的包络微扩〔实际叶幕包络投影净空
    // 0.8cm + 序卡半宽 ≤ 0.06——杜鹃校准终态机制第二消费〕）。物种锚 slot-0
    // **2.814m 高**（工程主窗 [2.0, 4.0] 中位段中龄个体锚 2.8 的 +0.5% ⊂
    // ±10% 宽带）；体量差异轴 8 槽 ⊆ 消费主窗 [2.0, 4.0]（slot-5 上限 3.408 +
    // 涌现余量 ⊆ 4.0 带界不越〔探针对锚〕；志书 5m 老株端域外记档〔裁定 9〕）；
    // **涌现 w/h 0.742–1.189 ⊆ 族工程带 [0.74, 1.22] 无越带槽**（物理冠幅 =
    // 干姿 + 枝级外拱 + 大中卡外伸 + 序位外冠共构，envelopeWidthRatio 仅密度场
    // 参考系〔十先例同型〕）
    heightRange: { min: 2.04, max: 3.41 },
    widthRange: { min: 2.2, max: 3.96 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.11 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return SYRINGA_SHAPE_PROFILES[Math.min(slot, SYRINGA_SHAPE_PROFILES.length - 1)]!;
  }
  return SYRINGA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.11 裁定 2——**卡序惯例第七例**：default =
  // 盛花紫花序身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 SYRINGA_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: SyringaCardPresetId =
    params?.preset != null && params.preset in SYRINGA_CARD_PRESETS
      ? (params.preset as SyringaCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildSyringaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔侧芽圆锥序 SDF + 对列大中近方叶卡〕/
  // foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道——合并对账归 3c）
  const { bark, canopy, canopyDepth } = buildSyringaMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
