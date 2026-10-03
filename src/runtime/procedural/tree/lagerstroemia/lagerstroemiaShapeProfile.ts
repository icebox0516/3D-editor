/**
 * runtime/procedural/tree/lagerstroemia/lagerstroemiaShapeProfile —— 紫薇 shapeProfile
 * 数值面（T013.7 Step 2，阔叶家族契约**第二十实例化**——**花木族第七成员·千屈菜科首例
 * 〔族内首个非蔷薇科成员〕+ 夏花轴首例〔花期 6–9 月四源 vs 春花五成员——花期轴族内
 * 首次分化〕+ 圆锥序卡新卡式〔花型谱系第四式——D36 分裂判据过：序轴长 7–20cm 近金字塔
 * 多级密花 vs 既有短轴聚簇三式结构差异强度数倍超出参数近似承载带〕+ 六瓣皱波首变
 * 〔瓣数 5→6 + 全瓣面皱缩——朵级 SDF 归 3b〕+ 干 twist 轴连续参数域〔「枝干多扭曲」
 * FRPS 原句直证〕+ 皮第 4 语言同系变体冷灰域〔平滑 + 薄片剥落斑驳——zelkova 第 4 语言
 * 机制对位、色域冷灰对位〕+ heightDomain 逐槽体量域机制复制第四例〔mume 首例 /
 * spectabilis 第二例 / micromalus 第三例链〕**；方法复制自西府海棠 T013.6 通路
 * ../micromalus/micromalusShapeProfile〔**同构参数面直接模板**——micromalus 承接
 * spectabilis 同构链最新一环，本资产 = 阔叶第十九→二十例链：双卡人口组语法 + 顶生
 * 聚簇拓扑 + heightDomain 逐槽机制 + 色锚单源 profile 先例直接复制〕+ 海棠花
 * T013.5〔团簇卡语言组织〕+ 梅花 T013.4〔heightDomain 逐槽机制首例〕+ 紫叶李
 * T013.2〔default/blossom 卡位语义——花叶同放型首例〕）。
 *
 * 职责：紫薇（*Lagerstroemia indica* Linn.〔FRPS 52(2):94 条目 1「紫薇（唐书·百官志）」
 * ——别名行含「百日红（海南圃史）」「无皮树（灌囿草木识）」；FOC Vol.13 Lythraceae
 * 条目 7 同组合；iNat taxon 135394「Crape-myrtle」；**族内首个非蔷薇科成员——千屈菜科
 * Lythraceae 跨科首例**〕，千屈菜科紫薇属落叶灌木或小乔木——**乔木单干口径 = 任务书
 * 准入裁定〔公园中龄单干观花乔木〕，灌木多干态为同物种修剪语境记档域外**；庭园观赏树
 * 主身份 + 花期长〔FRPS 身份句「花色鲜艳美丽，花期长，寿命长」〕——**长季绿叶满冠 =
 * default 卡身份 + 夏季花叶同放紫红花混布 = blossom 卡〔7–8 月盛夏主视觉：顶生圆锥序
 * 25–40 朵密花 + 花外缘层语义 + 六瓣皱波全瓣面 + 心深缘浅径向双色〔方向与 micromalus
 * 相反——任务书裁定 3⑤〕〕**）枝干/冠层/双卡人口的形态参数**数值面**——类型契约 =
 * 阔叶家族契约 ../broadleaf/broadleafShapeProfile（BroadleafShapeProfile，零修改
 * 第二十实例化——013.1 Step 1 裁定 Family 复用；字段语义、【家族共性候选】标注、
 * T009.3 消费语义与槽间恒等纪律见家族文件）。**十九先例的数值是证据不是家族真理**，
 * 本文件全部数值依据 docs/research/lagerstroemia-reference.md（Spec Version 1.0——
 * 主代理 D38 采样终审通过 2026-10-03 零修正；生产以「消费摘要」区为准，承重数值下钻
 * §2 硬数值表）紫薇自己的现实事实重定；下方逐字段标注三标注之一：【家族共性候选】
 * （沿家族默认）/【紫薇特有】（本资产新证据）/【工程设定无现实基准】（不编造现实
 * 依据）。**本文件在 BroadleafShapeProfile 之外镜像先例新增两组资产侧参数**
 * （LagerstroemiaPanicleCard / LagerstroemiaCardPopulation + 逐槽 heightDomain 字段
 * 〔LagerstroemiaShapeProfile 子类型〕）——花卡语言与树高域为资产侧语言位：家族契约
 * 无对应字段（013.1 先例语法），profile 单一数据源承载两套卡人口 + 逐槽体量域。
 * **色锚常量 LAGERSTROEMIA_PRESET_COLOR_ANCHORS 冻结导出本文件**（冻结接口①——
 * micromalus 色锚单源 profile 先例直接复制：纯数据文件无循环 import 风险，**八值单源**
 * ——3b 材质 / 3c CROWN_PRESETS / 注册面 swatch 全部从本导出 import 消费，注册面零
 * 手写十六进制，值不双写）。
 * 边界：紫薇资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_lagerstroemia.asset，Step 3a 交付）；比率字段
 * 以 totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–10 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**花叶同放型（cerasifera 型）复制第四例**）：profile 为单一
 *   数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），卡人口参数
 *   两套：**default = 长季绿叶满冠相**（叶卡 only、零花卡、零裸枝、无壳带地板——
 *   yedoensis/cerasifera/spectabilis/micromalus foliage 同型 {0, 1, 0, 无地板}：满冠由
 *   canopyDensity 0.90 密度场承载）；**blossom = 夏季花叶同放混布相**（**花序卡 0.55 +
 *   成叶卡 0.40 + 裸枝 0.05**、无壳带满壳地板——混布相配比阈值承载）；**花外缘层语义**
 *   （花序顶生当年生新梢端〔Bean's "panicles terminating the current year's growths"
 *   关键句——花层集中冠缘外层的结构必然〕→ 花序卡候选集中冠缘外层读向：**消费后映射
 *   键控**——冠面候选径向位置分层阈值〔几何侧 roleOf 按 q 分层阈值实现，零 rng〕）；
 *   **成叶卡 = 成叶域零键控**（夏花无幼叶相——blossom 叶卡与 default 成叶共用同域
 *   同取向，无 young-leaf 色档键控；vs micromalus 幼叶卡语义——夏花轴差异记档）；
 *   **0.55 起步依据** = 密花多源定性（FOC densely flowered + NC State numerous and
 *   showy + FRPS 花期长/百日红别名）+ 外缘层语义低于 micromalus 全冠混布 0.62（成叶
 *   冠内透现设计——任务书 Step 1 Baseline 对账输入记档）。远景 canopy 快颤两档取叶档
 *   （default 零花卡——镜像转录第四例，归 3c）；干/骨架几何双卡共享（第 4 语言冷灰
 *   变体两卡同渲——**皮面跨卡恒等**：bark 工厂无 preset 参〔冻结接口⑥〕+ 骨架不读
 *   preset 的结构性保证）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，模块级
 *    承诺，micromalus 同法直接复制第六例）：① 骨架/干/簇位生成**不读 preset**——两卡
 *    逐位同流；② 每簇位卡候选 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡
 *    间恒等**——K 不进双卡人口表 = 恒等的结构性保证）；每候选固定消费 8 次（簇内位形
 *    φ 1 + 球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *    ——消费次数与 preset 无关；③ preset 差异全部落在「消费后映射」——零新增 rng
 *    （卡种角色 = 候选中心确定性散列 + 卡人口配比阈值 + **径向分层阈值**〔花外缘层
 *    语义的实现位〕；卡尺寸域按 (preset 无关, 角色) 键控映射；两卡壳带地板全 0）
 *    ⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等。**干 twist 轴 / 混生叶序
 *    对生对子集 / 花序卡方位轴同为零 rng 确定性函数**（角度域/长度域不动——裁定 6/7
 *    的连续参数域承载纪律），不破消费恒等。
 *
 * ■ 圆锥序卡语言（裁定 2——**花型谱系第四式新卡式**，本任务核心新面）：几何
 *   1 卡 = **1 个顶生圆锥花序**——FRPS「常组成7-20厘米的顶生圆锥花序」＝ FOC
 *   "Panicles subpyramidal, 7-20 cm, densely flowered"＝ Bean's "panicles terminating
 *   the current year's growths, 6 to 8 in. long by 3 to 5 in. wide" 三源 Verified +
 *   照片双问（主轴 + 2–4 级分支 / 25–40 朵/序）。**参数面四件**：序长带 0.07–0.20 m
 *   （三源 7–20cm 直录）+ **锥形轮廓宽基窄顶 subpyramidal**（卡宽/长 ≈ 0.55–0.70
 *   ——Bean's 序宽 7.6–12.7cm 单源 + FOC subpyramidal 读向的工程带）+ 朵数带 **25–40**
 *   （照片双问）+ 花径 3–4 cm（四源档——3b SDF 朵尺度换算锚）。**几何实现**（3a）：
 *   竖直四边形 2 tri + 方位轴确定性散列（零 rng）+ 法线水平（方案 A 平移不变重建前提）
 *   + **挂点 = 顶生序卡**（L5 枝端一簇倒序优先——micromalus 顶生聚簇卡簇先例直接
 *   复制）；序轴竖直-微垂读向归 3b SDF；**双卡锚带窗硬约束**（两卡卡尖差 ≤ 0.15 m——
 *   序卡长上限 0.19 收档承载，探针实测记档几何模块头）。卡内 SDF = 方案 A 平移不变
 *   （主轴列 + 侧枝列梳 + 沿列团链 + 锥形包络——机制沿 yedoensis 斜枝列梳/团链结构
 *   扩展，归 3b）。
 *
 * ■ 六瓣皱波 + 紫端花色（裁定 3/4——朵级归 3b SDF，参数面只落色锚与朵账）：朵级
 *   六瓣场 cos6θ + 全瓣面皱缩载波 + 长爪域 + 蕊显性建账（二型蕊 36–42 + 外 6 枚萼
 *   生长蕊 + 花柱更出）+ **心深缘浅径向双色**（方向与 micromalus 缘深心浅相反记档）
 *   全归 3b SDF 域内计算（**无新顶点属性**——冻结接口④：vs micromalus aPetalRadial
 *   不需要，径向由 SDF 朵心距离域内计算）；**紫端三端锚**（色锚八值见
 *   LAGERSTROEMIA_PRESET_COLOR_ANCHORS——族内首个蓝通道主导花色 B−R ≥ +6 紫端特征轴）
 *   + 远距混相冠色锚 crownBlossom（3c CROWN_PRESETS blossom 行消费）；**M25 口径 =
 *   紫红系双轴**（|R−G|≤18 低正 × B−R≥+6 蓝优势 × mean>100，∪ 深蕾支兜底——归 3c
 *   判据工具扩展）；带初值 **[0.60, 0.80] 起步**（人口 0.55 外缘层 + 成叶透现——带与
 *   口径成对标定预开，Step 4 重标路径同 013.6）。
 *
 * ■ 皮第 4 语言同系变体冷灰域（裁定 5——**不立第 20 新号**）：zelkova 第 4 语言 =
 *   「光滑 + 剥落斑驳（暖色橙锈斑）」——紫薇 = **同机制不同色域**（平滑 + 薄片剥落
 *   斑驳露褐灰内皮——NC State 并载句承重 + FRPS「树皮平滑」+ 民俗名「无皮树」侧证）。
 *   **几何侧**（本文件 + 3a）：平滑缓变浅浮雕基（barkRelief 0.011/{3,5}/drift 3——
 *   平滑主态近于平基底，与 zelkova/19 系同源机制值量级）+ **剥落斑块弱起伏浅浮雕**
 *   （斑块域色层归 3b〔exfoliateLight/exfoliateDark 双色域〕——几何只管平滑缓变 +
 *   斑块区微高差弱浮雕：3a 以低频谐波补层承载，斑块 cm 级量化 Unknown【工程设定无
 *   现实基准】）。皮基色 + 剥落双色域三锚见色锚导出（bark #908d86 冷灰 + exfoliate
 *   双色）。
 *
 * ■ 干 twist 轴（裁定 6——**FRPS 原句直证「枝干多扭曲」→ 连续参数域承载，不立新
 *   骨架语言位**）：干段方位角沿高度累积缓变（确定性零 rng——角度域/长度域不动）+
 *   大枝方位随干 twist 联动偏移；幅度无量化锚（Unknown）→【工程设定无现实基准】+
 *   中距 S 剪影可辨档（3a 工程定档，验收位 = 干形 S 曲线剪影中距可辨——Step 4）。
 *
 * ■ 混生叶序弱表达位（裁定 7）：主互生螺旋（族默认）+ **对生对 hash 门控子集**
 *   （fraxinus decussate 对生成机制复用为部分簇内方位——三源混生句 FRPS 互生首 vs
 *   Bean's/NC State 对生首 + NC State 部位分化句；近景弱表达记档不承重建模承诺——
 *   亚像素纪律，身份轴不承重；3a 簇内候选方位语言零 rng 实现）。**叶 SDF = ligustrum
 *   对位复制 + 倒卵端变幅**（privet-like Bean's 对位语——全缘零载波 + 微凹端弱表达，
 *   归 3b）；叶卡尺度域 = 真叶 2.5–7 × 1.5–4 cm × ≈2 单叶工程映射（本文件承载）。
 *
 * ■ 体量轴与冠形（裁定 8——**heightDomain 第四例（mume 机制链）**）：树高生产锚
 *   **≤ 7 m 双源**（FRPS「高可达7米」＝ FOC "to 7 m tall"；Bean's 20–30 ft / NC State
 *   6–30 ft 品种域宽记档不入种锚），slot-0 目标 **≈4.2 m**（公园单干中龄典型带 3–5 m
 *   中值偏上——灌木态低窗不入；族内对照：micromalus 3.8 / persica 4.9 / mume 5.5 /
 *   spectabilis 6.0——第四例）；**材质树高锚 4.2 预定〔×1/4.2 = ×0.23810 写死，3b〕
 *   对账：涌现须落 4.2 ±2%**（3c Stage 实测后偏差 >2% 归校准轮同步回调）；8 槽带 ≈
 *   **3.6–5.0 m** ⊂ 生产锚（体量档差异轴：slot-4 小体量 ≈3.6 / slot-5 大体量 ≈4.9）；
 *   **冠形工程档卵圆-圆头 w/h 0.85–1.05**（冠形 Unknown〔文字零直句 + 整树照片槽
 *   落空〕→ NC State Vase 单源弱读 + 小乔木常态工程档；灌木多干态域外记档）；
 *   **冠基工程占位 ≈1.6 m**（0.38 挂高比例——观花乔木清干读向，挂高段上移承载）；
 *   枝姿中位档（twist 轴见裁定 6）。
 *
 * ■ LOD 预算（裁定 9）：阔叶行消费（High ≤ 40000 / Mid 6000–10000 / Low 1500–3000
 *   ——lod-spec §5.2 家族行沿用，独立带评估归族门；无预判，3a 探针实测落带记档
 *   asset 模块头）。
 *
 * ■ 果账目 Constraints（裁定 10——**果不建模第七例 + 花果同窗张力记档〔族内首见，
 *   果卡线族门候选清单关键输入〕**）：①显著性弱（紫黑蒴果 1–1.3cm @25m ≈2px 亚像素
 *   档〔mume 纪律〕——虽萼宿存冬态裸枝挂果读向存在）②主语境覆盖否（夏花主视觉 +
 *   果期 9–12 与花期 6–9 **部分重叠〔9 月花果同株——族内首见张力：果非「花后季相」
 *   而是「花果并季」〕** + 季节诚实性同族内判据）③独有性（蒴果室背开裂形态族内独有
 *   但亚像素不可读）→ 不建模，零果字段。**记档：若开果卡线，紫薇果相 ≠ 秋相第三卡
 *   而是「盛夏并季卡」新语义（族门候选清单输入）。**
 *
 * ■ 密度初值先验（阔叶族级基建无〔同 013.1–013.6 重轨〕，从满冠带校准终值起步记档
 *   ——任务书 Step 1 Baseline 对账输入）：canopyDensity 0.90 / crownShellStart 0.46 /
 *   crownCoreStart 0.12 / coreDensityFloor 0.10 / clusterShellBias 0.44（yedoensis/
 *   persica/mume/spectabilis/micromalus 满冠带直承——default 绿叶满冠 ≈ 五先例
 *   foliage 满冠同型）；两卡均无壳带地板。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/lagerstroemiaShapeSlots
 * .test.ts 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = **810**（顶生聚簇拓扑——L5 枝端一簇〔倒序优先保留〕
 *   + 外段近端一簇候选 + L4 次级枝近端一位；**顶生序卡挂点 = 本拓扑**——花序顶生
 *   当年生枝端，micromalus 同拓扑同数）；
 *   卡候选 = 810 × K(=10) = **8100**（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×5×2 + L5 324×4×3×2 = **22402**（micromalus 同拓扑恒等）；
 *   High 总面结构性上限 = 皮 22402 + 卡候选 8100×2 = **38602 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——blossom 卡混布档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（蒴果 1–1.3cm
 *   紫黑室背开裂 9–12 月——三判据不建模第七例，花果同窗张力记档见上）；六瓣 cos6θ/
 *   全瓣面皱缩/长爪域 1/3–1/2/蕊显性二型长蕊/心深缘浅径向双色/花药黄丝白绿（Verified
 *   ——花序卡 SDF 内部，归材质 3b）；序内主轴列/侧枝列梳/沿列团链/锥形包络/序轴竖直-
 *   微垂（归材质 3b SDF）；全缘零载波/微凹端/倒卵端变幅/两面色差/背光透射（归材质
 *   3b）；小枝四棱翅状（四源 Verified——近景亚像素弱表达位记档不建模，SDF 域存在性
 *   归测试）；剥落斑 cm 级尺度/形状/分布密度（Unknown——3b 色层定性表达 + 3a 弱浮雕
 *   工程档）；秋色红好（双源弱——辅位记档沿家族落叶共性）；芳香（无源）；银薇 f.
 *   alba 白花变型/园艺品种群色域/美国杂交品种群/大花紫薇 L. speciosa/属内近缘 15 种/
 *   灌木多干修剪态（口径排除域外或记档——不进 8 槽）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.7 待裁决位 1 裁定——**花叶同放型（cerasifera 型）复制第四例**：
 *  default = 长季绿叶满冠相 / blossom = 夏季花叶同放混布相；命名 cerasifera/
 *  spectabilis/micromalus 同 id 第四例——冻结接口②） */
export type LagerstroemiaPresetId = 'default' | 'blossom';

/**
 * 八值同源色锚对账导出（**冻结接口①——派遣简报冻结八值 + 命名，不得单侧改值**；
 * **色锚单源在本 profile**〔纯数据文件——micromalus 先例直接复制〕——3b 材质配方 /
 * 3c BROADLEAF_CANOPY_CROWN_PRESETS blossom 冠色行 / 注册面 swatch 全部从本导出
 * import 消费，注册面零手写十六进制；实测涌现需回调时报回主代理对账后改）。数值依据
 * Spec §5.1 花色域（照片双问承重端直录）+ §5.3 干皮相（三志书平滑语 + NC State 剥落
 * 并载句）。**谱系链第八点紫端首例——族内首个蓝通道主导花色（B−R ≥ +6 紫端特征轴）。**
 */
export const LAGERSTROEMIA_PRESET_COLOR_ANCHORS = {
  /** 开瓣缘浅 0xe1deeb = (225,222,235)，R−G=**3**、B−R=**+10**（照片承重端——双问
   *  缘 (225,222,235)/(230,232,245)；FRPS「淡红色或紫色」/FOC "purple, fuchsia, pink"
   *  四源色域的紫端读向）。blossom 花序卡开瓣主锚（瓣缘端——**心深缘浅**径向渐变
   *  外端〔方向与 micromalus 缘深心浅相反——任务书裁定 3⑤〕；内端见 petalCore）；
   *  注册面 blossom swatch 同源。 */
  petalEdge: 0xe1deeb,
  /** 开瓣心深 0xc8bedc = (200,190,220)，R−G=**10**、B−R=**+20**（开瓣心端——双问
   *  心 (200,190,220)/(195,180,215)；**心深缘浅径向双色内端——方向翻转第二例记档**
   *  〔vs micromalus 外深内浅〕。材质内渐变端（3b 消费——非 swatch）。 */
  petalCore: 0xc8bedc,
  /** 蕾深 mauve 0xb5a3cf = (181,163,207)，R−G=**18**、B−R=**+26**（蕾深于开瓣——
   *  照片双问「buds distinctly deeper mauve-pink」两读同向；谱系链紫端深蕾支——
   *  M25 深蕾支兜底判据的色端）。朵级 hash 蕾/开子域的蕾端色锚（3b 消费）。 */
  bud: 0xb5a3cf,
  /** 叶 0x55924d = (85,146,77) 成叶中绿（**工程档**——三志书 + NC State 均无成叶色
   *  句〔Spec §5.2 Unknown〕中绿定档；**避开全部既有 24 树种冠色值**——含
   *  spectabilis↔micromalus 0x6aa14d 同绿对教训〔冠色互异契约〕，全仓零碰撞核验）。
   *  default swatch 同源；blossom 成叶与 default 共用域（夏花无幼叶相——零键控）。 */
  leaf: 0x55924d,
  /** 干皮基 0x908d86 = (144,141,134) 灰褐（FRPS「树皮平滑，灰色或灰褐色」+ Bean's
   *  "grey and smooth"——**第 4 语言同系变体冷灰域基色**：zelkova 橙锈暖域的冷灰
   *  对位；皮语言色主体在材质 3b，profile 只留拓扑位）。 */
  bark: 0x908d86,
  /** 剥落斑灰白 0xb5b2aa = (181,178,170)（NC State「peeling, and exfoliating…
   *  exposing hues of brown to gray」剥落斑驳外片色端——冷灰域双色之一；3b 剥落
   *  斑块色层消费）。 */
  exfoliateLight: 0xb5b2aa,
  /** 内皮褐 0x7a7268 = (122,114,104)（剥落露出的褐灰内皮色端——冷灰域双色之二；
   *  3b 剥落斑块色层消费）。 */
  exfoliateDark: 0x7a7268,
  /** 远距冠层混相 0xcbbfd4 = (203,191,212)，B−R=+9（紫粉混相端——照片远距读向 +
   *  紫端三锚混相工程定档；**CROWN_PRESETS blossom 行用**〔3c 接线——经本导出锚定，
   *  冠变干不变〕）。 */
  crownBlossom: 0xcbbfd4,
} as const;

/**
 * 圆锥序卡语言参数组（blossom 卡人口的结构/尺度锚——**花型谱系第四式新卡式**〔D36
 * 分裂判据过——序轴长轴多级密花 vs 既有短轴聚簇三式结构差异强度数倍超出参数近似
 * 承载带，任务书裁定 2〕；几何 1 卡 = 1 个顶生圆锥花序〔顶生序卡——L5 枝端一簇倒序
 * 优先，micromalus 顶生聚簇先例直接复制〕，竖直四边形 2 tri、法线水平、方位轴确定性
 * 散列零 rng；序内主轴列/侧枝列梳/沿列团链/锥形包络/朵级六瓣皱波的 SDF 绘制归
 * lagerstroemiaMaterials〔3b 并行交付〕，几何按序长 × 宽/长比建卡。全部【紫薇特有】
 * ——家族契约无花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份恒定）。数值
 * 依据 Spec §2/§4 圆锥花序组（identity 承重②）。
 */
export interface LagerstroemiaPanicleCard {
  /** 序长域下限（米）。FRPS「常组成7-20厘米的顶生圆锥花序」＝ FOC "Panicles
   *  subpyramidal, 7-20 cm" ＝ Bean's "6 to 8 in. long"——**三源 7–20cm 直录**；
   *  卡域下限取 0.10（真序域 0.07 下段〔幼短序〕不进卡域——盛夏满序主视觉口径，
   *  卡映射系数 ≈1.0 工程设定〔花序卡 = 序整体包络的 1:1 视觉单元，vs micromalus
   *  聚簇卡 ×≈2 映射——序本体即视觉单元〕；上限收档见 panicleLengthSpan——双卡
   *  锚带窗 0.15m 硬约束的回调承载）。域 [panicleLengthMin, +span]。【紫薇特有】 */
  panicleLengthMin: number;
  /** 序长域跨度：0.10–0.19 m（真序域上段 0.20 × 锚带窗收档 −0.01——**双卡锚带窗
   *  硬约束**：两卡卡尖差 ≤0.15m，序卡长上界压 0.19（vs 叶卡竖向分量 ~0.04——
   *  micromalus 0.152m 先例同款回调路径预开，探针实测记档几何模块头）。
   *  【紫薇特有】 */
  panicleLengthSpan: number;
  /** 卡宽/序长比域下限（锥形轮廓——宽基窄顶 subpyramidal 的卡面比例）。FOC
   *  "subpyramidal" 近金字塔直证 + Bean's 序宽 7.6–12.7cm（单源记档）→ 宽/长
   *  ≈0.6–0.7 宽端 + 窄序端读向 → 工程 band **0.55–0.70**。域内逐卡变幅（长宽比
   *  抽样 u 驱动——与叶卡 aspect 抽样共用消费位，消费数不变）。【紫薇特有（FOC
   *  subpyramidal Verified + Bean's 序宽单源 Inferred + band 工程设定）】 */
  cardWidthLengthRatioMin: number;
  /** 卡宽/序长比域跨度：0.55–0.70。【紫薇特有】 */
  cardWidthLengthRatioSpan: number;
  /** 每序花朵数域下限。照片双问两读「25–40 朵/序」（main axis + 2–4 级分支——
   *  文字无直句〔Spec Unknown ②〕，密花定性三源 + 序尺度推）；3b SDF 序内朵密度
   *  布点的换算锚。域 [blossomsMin, +span]。【紫薇特有（双问承重 + 密花定性推）】 */
  blossomsMin: number;
  /** 每序花朵数域跨度：25–40（双问带直录）。【紫薇特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「直径3-4厘米」＝ Bean's "1 to 1 1/2 in."＝ NC State
   *  "1–1 1/2 in. wide" + FOC 瓣 1.2–2cm×6 算术自洽——**四源 3–4cm 档**（族内
   *  spectabilis/micromalus 4–5/ca.4 下一档）；3b SDF 朵尺度换算锚（结构断言
   *  对账用，几何不消费）。【紫薇特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.03–0.04 m（四源档直录）。【紫薇特有】 */
  blossomDiameterSpan: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间恒等且卡间恒等——双卡 rng
 * 消费恒等的结构性保证，见模块头设计②③）；本组只承载「消费后映射」的阈值与配比。
 */
export interface LagerstroemiaCardPopulation {
  /** 冠面花序卡配比（卡种角色阈值——确定性散列下冠面候选划归花序卡的比例上限读向；
   *  **花外缘层语义**：角色映射按候选径向位置分层键控〔花序卡集中冠缘外层——几何
   *  roleOf 分层阈值实现，零 rng〕，名义配比为全冠均值）。blossom = 0.55：**工程
   *  设定**（任务书混布初值——**密花多源定性**〔FOC densely flowered + NC State
   *  numerous and showy + FRPS 花期长/百日红〕+ **花外缘层语义低于 micromalus 全冠
   *  0.62**〔成叶冠内透现设计〕→ 0.55 起步；M25 紫红系双轴口径带 [0.60, 0.80]
   *  〔起步带——Step 4 重标路径同 013.6〕）；default = 0（长季绿叶相**零花卡**——
   *  结构性零消费）。【紫薇特有（工程设定 + Spec 密花多源定性）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 1：**工程设定**（绿叶满冠——yedoensis/cerasifera/
   *  spectabilis/micromalus foliage 同型 {0,1,0}：满冠由 canopyDensity 0.90 密度场
   *  承载，无壳带地板）；blossom = 0.40：**工程设定**（**成叶卡 = 成叶域零键控**
   *  ——夏花无幼叶相〔vs micromalus 幼叶卡 0.33 语义差异记档：夏花轴物候差异〕，
   *  与 default 成叶共用叶卡域/取向/色档，配比 0.40 = 三分量平衡 + 成叶冠内透现
   *  设计）。【紫薇特有（工程设定）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0 / blossom = 0.05：
   *  **工程设定**（default 满冠零裸枝——先例 foliage 同型；blossom 混布相 =
   *  cerasifera/spectabilis/micromalus 0.05 同值——「花间见叶」读向下小档）。
   *  【紫薇特有（工程设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。两卡全 0：**工程设定**（default 满冠无地板——同五先例
   *  foliage {floor 0} 满冠由密度场承载；blossom 无满壳地板——**混布相**〔花叶同放
   *  非满壳型，花/叶配比由阈值承载、密度场原值直行〕——cerasifera/spectabilis/
   *  micromalus blossom 同判）。【紫薇特有（工程设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface LagerstroemiaPresetPopulations {
  default: LagerstroemiaCardPopulation;
  blossom: LagerstroemiaCardPopulation;
}

/** 圆锥序卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const LAGERSTROEMIA_PANICLE_CARD: LagerstroemiaPanicleCard = {
  panicleLengthMin: 0.1,
  panicleLengthSpan: 0.09,
  cardWidthLengthRatioMin: 0.55,
  cardWidthLengthRatioSpan: 0.15,
  blossomsMin: 25,
  blossomsSpan: 15,
  blossomDiameterMin: 0.03,
  blossomDiameterSpan: 0.01,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，卡相
 * 身份跨槽稳定）。冠面配比三分量：default = 0 + 1 + 0 = 1（长季绿叶满冠相——叶卡
 * only，零花卡零裸枝）；blossom = 0.55 + 0.40 + 0.05 = 1（夏季花叶同放混布相——密花
 * 多源 + 花外缘层 0.55 起步 / 成叶透现 0.40 / 裸枝小档 0.05 同值）。
 */
export const LAGERSTROEMIA_CARD_POPULATIONS: LagerstroemiaPresetPopulations = {
  default: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
  blossom: {
    flowerFraction: 0.55,
    leafFraction: 0.4,
    bareFraction: 0.05,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 花覆盖像素目标带（blossom 卡 Step 3c 像素量化校准锚——**工程设定**；**带与
 * 口径成对标定记档**〔013.5/013.6 重标先例承接〕）：**紫红系双轴口径带 [0.60, 0.80]
 * ——起步带**（人口 0.55 外缘层 + 成叶透现的结构性预期：低于 micromalus 粉系
 * [0.70,0.90] 一档——外缘层语义花幕面积结构性小于全冠混布；族门第二数据点再校）；
 * **口径 = 紫红系双轴**（|R−G|≤18 低正 × **B−R≥+6 蓝优势** × mean>100，∪ 深蕾支
 * 兜底——蓝优势轴防绿蓝天误剔〔013.4 双轴纪律 + 013.5 成对纪律合流，任务书裁定 4〕；
 * 判据工具扩展归 3c）。**重标路径**（013.6 先例格式）：Step 4 实测越带 → 结构分解
 * 〔卡面积/人口/遮蔽账〕+ 视觉判读「满冠缘紫红花层 on 绿冠面」成立性 → 配比带内
 * 重标或维持记档（校准护栏一轮默认两轮封顶）。
 */
export const LAGERSTROEMIA_M25_FLOWER_COVERAGE_BAND: readonly [number, number] = [0.6, 0.8];

/**
 * 紫薇 shapeProfile 子类型：BroadleafShapeProfile + 逐槽树高域（资产侧扩展字段
 * ——**mume heightDomain 机制复制第四例**〔mume 首例/spectabilis/micromalus 链〕：
 * 家族契约无树高字段〔树高本体由几何侧 totalHeight 常量承载的族先例语法〕，本资产以
 * **体量档差异轴**（slot-4 小体量 ≈3.6m / slot-5 大体量 ≈4.9m——≤7m 生产锚域宽的
 * 槽内展开）引入逐槽 heightDomain: [min, span]（形态参数域 = min + rng×span，
 * rng 消费 1 次不随槽变——结构/rng 恒等纪律不破；连续形态参数非结构计数）。槽间不进
 * BroadleafShapeProfile 契约（资产侧语言位，mume/spectabilis/micromalus 先例语法）。
 */
export interface LagerstroemiaShapeProfile extends BroadleafShapeProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧 totalHeight = min + rng()×span；
   * slot-0 锚 ≈4.2m（**材质树高锚 4.2 预定〔×1/4.2 = ×0.23810 写死，3b〕对账
   * ——4.2 ±2% 涌现带**，Geometry/Structure 测试锁；探针回调记档见各槽注释）。
   * 【紫薇特有（体量档差异轴——≤7m 双源承重域的槽内展开；公园单干中龄典型带
   * 3–5m 中值偏上 slot-0 锚 + slot-4 ≈3.6 / slot-5 ≈4.9）】 */
  heightDomain: readonly [number, number];
}

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 ≤7m 双源承重，
 * slot-0 目标 ≈4.2m**〔公园单干中龄典型带 3–5m 中值偏上——族内对照 micromalus 3.8 /
 * persica 4.9 / mume 5.5 / spectabilis 6.0 第四例；**材质树高锚 4.2 预定对账**：
 * 涌现带 4.2 ±2% 由几何/测试锁定〕；绝对量按 4.2m 中值校准）、**卵圆-圆头冠**
 * （冠形 Unknown〔文字零直句 + 整树照片槽落空〕→ **工程档 w/h 0.85–1.05**——NC
 * State Vase 单源弱读 + 小乔木常态 + 灌木多干态域外记档；枝姿中位档 + 角度梯度
 * 低枝微展/高枝上收 + upturn 低正链〔圆头微翘〕+ 中庸领导 + 散布方位）、**干 twist
 * 轴**（「枝干多扭曲」FRPS 直证——干段方位角沿高度累积缓变 + 大枝方位联动，几何侧
 * 零 rng 承载）、**双卡分源**（default = 绿叶满冠〔叶卡 only 无地板〕；blossom =
 * 花序卡 + 成叶卡混布〔0.55/0.40/0.05 无地板——花外缘层分层键控〕——卡人口见
 * LAGERSTROEMIA_CARD_POPULATIONS，骨架/密度场共享）、**顶生聚簇拓扑**（L5 枝端
 * 一簇优先 + 外段近端候选 + L4 近端一位——**顶生序卡挂点**：圆锥序顶生当年生枝端）、
 * **混生叶序**（主互生螺旋 + 对生对 hash 门控子集——近景弱表达）、灰褐平滑 +
 * 剥落斑块弱浮雕树皮（第 4 语言同系变体冷灰域——几何侧平滑缓变 + 斑块微高差）。
 * T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn + 领导枝链涌现，不由
 * crownCenterRatio；卵圆-圆头剪影由骨架侧驱动链（中位角域 + 角度梯度 + upturn 低正
 * 链 + 领导枝）涌现。结构计数类（trunk/levels radial/segs、childPlan、簇位数〔顶生
 * 聚簇拓扑〕、每簇卡候选 K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域
 * 槽间不动（叶身份——default 成叶与 blossom 成叶共用域）；圆锥序卡语言/卡人口表
 * 槽外恒定（种级身份）。
 */
export const LAGERSTROEMIA_SLOT0_PROFILE: LagerstroemiaShapeProfile = {
  // ── 体量域（资产侧差异轴载体——mume/spectabilis/micromalus 机制复制第四例）──
  /** slot-0 锚 ≈4.2m（≤7m 双源生产锚域内公园单干中龄典型带中值偏上——**材质树高锚
   *  4.2 预定〔×0.23810〕对账：涌现带 4.2 ±2% 由几何/测试锁定**；探针回调记档见
   *  几何模块头）。【紫薇特有（体量域槽内展开——Spec ≤7m 双源 + 公园典型带工程锚）】 */
  heightDomain: [3.7, 0.26],

  // 冠形
  /** 冠形 Unknown（文字零直句 + 整树照片槽落空）→ 工程档卵圆-圆头 **w/h 0.85–1.05**
   *  中位（NC State Vase 单源弱读 + 小乔木常态）。0.79（**cwr = 外泄补偿刻度**〔族内
   *  回调轮同款杠杆——宽度涌现实测近严格 ∝ crownWidthRatio，中位角域 36–52° 的水平
   *  投影补偿〕；涌现 w/h 双卡带 ⊂ [0.85, 1.05] 由 ShapeSlots 测试锁）。
   *  【冠幅比类 = 家族共性候选】锚值 =【紫薇特有（工程档卵圆-圆头中位 + 实测带内
   *  锚定）】 */
  crownWidthRatio: 0.79,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；卵圆-圆头冠体中心中带
   *  偏上参考系——冠基 1.6m 清干占位的高冠心读向：冠带 1.6–4.2m 中心 ≈2.9m /
   *  4.2 ≈ 0.69 对齐）。【工程设定无现实基准】 */
  crownCenterRatio: 0.7,
  /** 工程设定（同上；卵圆-圆头纵域中带——冠高 ≈2.6m/4.2 ≈ 0.62 对齐；顶部圆化由
   *  crownTopBias 微正 + upturn 低正链共构）。【工程设定无现实基准】 */
  crownHeightRatio: 0.62,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用。slot-0 = 0.44
   *  （散布端）。【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** 冠形 Unknown → 工程档圆头微正偏置（圆头冠顶密读向；几何侧顶圆化由中位角域 +
   *  upturn 低正链共构）。【紫薇特有】（定性 Unknown 工程定档；幅度工程设定） */
  crownTopBias: 0.04,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6
   *  拓扑——**卡面预算承载**：皮面 22402 中带档 + blossom 混布存活上限 8100 卡 × 2
   *  + 皮 = 38602 ≤ 家族 High 40000 的结构性保证，见模块头算术摘要；micromalus 同
   *  拓扑同数）。【结构计数类：槽间恒等；取 5 = 工程默认（Unknown 域 + 预算余量）】
   *  【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** 枝姿中位档（Spec 无枝角度数——干形扭曲承重于 twist 轴非角域）——大枝角域中位
   *  **36–52°**（对铅垂；卵圆-圆头中庸姿态：vs micromalus 直立带 30–46° / 开张带
   *  上沿 54°——本种无直立/开张四证，中位定档；角度梯度低枝 +5…+7° 微展〔冠基〕/
   *  高枝 −4…−6° 上收〔圆头顶〕由几何侧 SCAFFOLD_ANGLE_TAPER 承载）。
   *  【紫薇特有】（定性 Unknown 工程中位定档） */
  scaffoldAngleMin: 36,
  scaffoldAngleMax: 52,
  /** 干型 Unknown（Spec 无干形/挂高量化；灌木多干态域外——单干工程口径族惯例）→
   *  **冠基工程占位 ≈1.6m（0.38 挂高比例）**：挂高段 **0.66 + span 0.16**（挂点
   *  0.66–0.82 沿干弧长 × 干高份额 0.50–0.56 → 首枝高 ≈ 树高 0.33–0.46 ≈ 1.4–1.9m
   *  〔中值 ≈1.6m——观花乔木清干读向，任务书工程占位〕；vs micromalus 0.44/0.18
   *  上移一档——挂高段→实际首枝高换算系数几何侧依赖，探针校准记档）。
   *  【紫薇特有（干型 Unknown 记档 + 冠基 1.6m 工程占位 + 带内初值 + 换算系数
   *  探针校）】 */
  scaffoldAttachMin: 0.66,
  scaffoldAttachSpan: 0.16,
  /** 工程设定（DBH Unknown——Spec 无干径量化；4.2m 级小乔木中庸干径读向取 0.50
   *  ——家族带内沿用，Step 3 探针校）。【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.14, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** 冠形 Unknown 工程档圆头——领导枝 **0.48**（中庸带：圆头小乔木顶由领导链 +
   *  骨架链共构、领导不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；**树高锚链
   *  承重位**：slot-0 涌现 4.2 ±2% 的骨架侧杠杆之一，探针回推记档）。
   *  【紫薇特有（定性 Unknown 工程定档 + 探针回推）】 */
  leaderLengthRatio: 0.48,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级——末级 0.66 缓档保聚簇枝端
   *  可辨粗度）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.66],
  /** 工程设定（branch_length_decay Unknown；末级枝长度链使 L4/L5 落 0.16/0.10m 带
   *  〔4.2m 档当年生枝量级——**顶生序卡挂簇位前提**：序长 0.10–0.19 与 L5 枝端
   *  尺度对齐〕，探针校）。【工程设定无现实基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（中庸骨架通体收张——micromalus 同值沿用）。工程设定（Spec
   *  无锥度数值）。【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis/persica/mume/spectabilis/micromalus 满冠带校准
  // 终值直承——任务书 Step 1 Baseline 对账输入）
  /** 叶幕密度无本资产独立读数（Spec 无冠透明度记载）→ **满冠带五先例校准终值
   *  0.90 起步**（default 满冠由密度场承载〔无地板〕；blossom 混布同场——花/叶
   *  配比由人口阈值独立承载，密度场不叠加花覆盖目标；疏密差异归槽 6/7 显式覆写
   *  0.80/0.96）。【家族共性候选】（canopyDensity 类）基调 = 密度先验（五先例
   *  终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；满冠带先例终值 0.46 厚壳带起步（blossom 花序卡
   *  主布区 = 冠壳层当年生枝端〔顶生序〕——壳带即花序主布区，与花外缘层分层阈值
   *  的径向带对齐）。【家族共性候选】值 = 密度先验（先例终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：满冠带先例终值带起步（中密芯层 + default 满冠的共用
   *  折衷）。【家族共性候选】值 = 密度先验（先例终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死）；数值工程设定（家族量级按 4.2m 树高
   *  档缩放——micromalus 3.8m 档 0.22 × 4.2/3.8 ≈ 0.24）。【家族共性候选】值 =
   *  工程设定（树高档缩放） */
  channelRadius: 0.24,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满冠相的冠内空隙表达——数量少（2，先例终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域 4.2m 档缩放（0.24–0.42：micromalus 3.8m 档 0.22–0.40 × 4.2/3.8
   *  ——顶生聚簇候选云小球化下空腔须命中候选云才实际剔卡——花幕层内空隙实效；
   *  slot-6/7 疏密覆写）。【家族共性候选】（半径域机制沿用）值 =【紫薇特有
   *  （4.2m 档 + 顶生聚簇实效档）】 */
  voidRadiusMin: 0.24,
  voidRadiusMax: 0.42,
  /** 工程设定（空腔偏置——**顶生聚簇实效档 0.95**〔micromalus 同值直承〕：候选云贴
   *  冠壳〔顶生聚簇枝端布位〕→ 空腔球须近壳带才实际剔卡〔冠内空隙读向 = 花幕层内
   *  空隙〕；探针校准）。【紫薇特有（顶生聚簇布位的实效偏置——先例探针终值直承）】 */
  voidCenterBias: 0.95,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；紫薇「簇位」= **顶生聚簇**
  // 位：default = 叶卡满冠布点 + blossom = 花序卡 + 成叶卡混布——同一簇位表/候选流，
  // 卡种与配比由 LAGERSTROEMIA_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：**花序顶生当年生枝端**（Bean's "panicles terminating the
   *  current year's growths" 关键句）→ **clustersL5 = 2（顶生聚簇拓扑**：枝端一簇
   *  〔t=1，倒序先生成优先保留〕+ 外段近端一簇候选〔同枝短梢由簇级距离抑制让位
   *  ——顶生读向的确定性实现——micromalus 同构复制；**顶生序卡挂点**〕）；L4 = 1
   *  （次级枝近端一位）。【结构计数类：槽间恒等】【簇位拓扑 = 紫薇特有（顶生序
   *  读向 Bean's 直句 Verified + 枝端/近端双位工程展开——micromalus 同构复制）】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 簇挂点 t 域下限：L5 **0.62**（**枝端聚簇档**——顶生序语义的挂点域上收，枝端簇
   *  + 外段近端候选——micromalus 同值直承）；L4 0.55（次级枝近端）。工程设定
   *  （顶生聚簇读向 + 序长 0.10–0.19 与簇位尺度对齐）。【紫薇特有（顶生聚簇布局
   *  的挂点域）】 */
  clusterInnerStartL5: 0.62,
  clusterInnerStartL4: 0.55,
  /** 簇半径 **0.07–0.12**（花序卡 0.10–0.19 与叶卡 0.03–0.08 的双卡共用布置球
   *  ——4.2m 档量级 ≈ micromalus 0.075–0.13 下沿微收：**花序卡半宽 0.055–0.133
   *  自簇心常态伸出**〔序卡贴枝端读向〕；L4 簇 ×1.15 承接更粗末级枝；实际由 cap
   *  主导〔L5 枝长 ~0.10–0.16m × 0.55〕）。【簇半径比类 = 家族共性候选】绝对量级
   *  =【紫薇特有（4.2m 档 + 序卡尺度）】 */
  clusterRadiusMinL5: 0.07,
  clusterRadiusSpanL5: 0.05,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.10–0.16m 下
   *  cap 0.07–0.12，簇半径实际由 cap 与域共定）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：**0.46**（**聚簇近邻档**——micromalus 同值直承：同枝
   *  枝端/近端簇位距离 < 0.46×(ri+rj) → 近端簇位让位枝端簇〔顶生聚簇语义的确定性
   *  实现——枝端簇倒序先生成优先〕，抑制目标收窄为跨枝共位；挂点 rng/卡 rng 无条件
   *  消费后丢弃，确定性不破）。【间距机制 = 家族共性候选】值 =【紫薇特有（顶生
   *  聚簇近邻档——近端让位枝端的抑制带，先例探针终值直承）】 */
  clusterMinSeparation: 0.46,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等
   *  ——rng 消费恒等的结构性保证，见模块头设计②）：default 卡 = 10 叶卡候选/簇位
   *  （满冠由密度场承载）；blossom 卡 = 10 候选/簇位（花序卡/成叶卡角色由配比阈值
   *  + 径向分层划分——micromalus 同 K 同档；簇位 × 10 × 序内 25–40 朵 → 整树
   *  ≈ 5–10 万朵量级——绝对朵数照片单帧估不作验收锚〔Spec Unknown ②〕，密度语义
   *  由卡铺贴覆盖率承载）。【每簇叶量类 = 家族共性候选】绝对值 =【紫薇特有（双卡
   *  共用折衷 + 实测待校）】 */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（满冠带先例终值同款——花序卡沿簇壳偏置 = 顶生序朝冠壳外表面
   *  布点读向〔**花外缘层**〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1] 宽域分布）。
   *  【家族共性候选】（壳偏置机制）值 = 密度先验（先例终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 1.5–4 cm（FRPS「宽1.5-4厘米」Verified）× ≈2 单叶工程映射（夏栎第一
   *  实例口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.03–0.08**（族内小叶档
   *  ——真叶 2.5–7 × 1.5–4 偏小端谱位；default 成叶与 blossom 成叶共用域）。
   *  【卡尺寸域类 = 家族共性候选】绝对量级 =【紫薇特有（真叶域 Verified × 家族
   *  映射）】 */
  leafWidthMin: 0.03,
  leafWidthSpan: 0.05,
  /** 真叶长/宽独立域（长 2.5–7 / 宽 1.5–4 Verified）的**配对推断** L/W ≈ **1.6–2.0**
   *  （Spec §5.2 直读「椭圆-阔矩圆-倒卵 ≈1.6–2.0:1」——椭圆-倒卵全缘谱位〔privet-
   *  like Bean's 对位语〕；3b 叶 SDF 长宽比谱位对账锚——ligustrum 对位复制 + 倒卵
   *  端变幅归 3b）。【长宽比域类 = 家族共性候选】值 =【紫薇特有（Spec Verified
   *  配对直录）】 */
  leafAspectMin: 1.6,
  leafAspectSpan: 0.4,

  // 树皮近景微起伏（**第 4 语言同系变体冷灰域——平滑基**：三志书「树皮平滑」/
  //  Bean's "grey and smooth" + NC State 剥落并载句——平滑主态 + 薄片剥落斑驳并载
  //  两性；本字段 = 平滑缓变浅浮雕基（与 zelkova/19 系同源机制值量级），**剥落斑块
  //  弱起伏补层 = 3a 几何侧方法常量**〔斑块 cm 级量化 Unknown——工程设定〕；基色
  //  冷灰 #908d86 + 剥落双色域（exfoliateLight/exfoliateDark）归 3b 材质消费——
  //  profile 只留皮拓扑位）
  /** 平滑缓变浅浮雕锚定 0.011（平滑主态近于平基底读向——zelkova 第 4 语言/19 系
   *  同源机制值量级；主干基环 ≈0.16–0.19m〔4.2m 档中庸干〕→ 峰幅度 ≈1.8–2.1mm
   *  ——近景微起伏可辨、中景剪影光滑）。亚视觉地板联动同先例：细枝管平滑发射，
   *  仅主干有效起伏。【幅度 ∝ 半径量级挂钩 = 家族共性候选】绝对值 =【紫薇特有
   *  （第 4 语言同系变体平滑基——同型工程定档）】槽间恒等（barkRelief 非形态差异
   *  维度——slot-0 定义、其余槽 spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.011,
    /** 低谐波 {3,5}（**平滑缓变**——k3/k5 宽缓起伏基频，无横纹带高频位；≤ 主干
     *  radial 14 的奈奎斯特域 7 留 2 档边际——家族同款边际纪律；**剥落斑块补层
     *  k2/k4 归 3a 几何常量不入本字段**〔家族契约零触碰〕）。【谐波语言 = 紫薇
     *  特有（第 4 语言同系变体平滑缓变档）】 */
    harmonics: [3, 5],
    /** 轴向游走基率 **3 rad/m**（**低游走**——轴向去相关 ≈ 2π/3 ≈ 2.1m：平滑树皮
     *  起伏沿轴长波缓变〔先例同值直承〕）。【游走机制 = 家族共性候选】速率值 =
     *  【紫薇特有（同系变体低游走档直承）】 */
    drift: 3,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 5（14/2=7 ≥ 5+2 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值——micromalus 同拓扑同数）。工程设定（trunk_taper_
   *  ratio / basal_flare_ratio 均 Unknown——flare 沿家族常量，Step 3 微调归几何；
   *  **干 twist 轴〔「枝干多扭曲」FRPS 直证〕= 3a 几何侧零 rng 方法常量，不入本
   *  字段**〔角度域不动——连续参数域承载纪律〕）。【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为紫薇**中位平伸→枝梢微翘圆头语言**：upturn [0.08,0.06,0.05,0.04,0.03] 单调
   *  递减**低正链**（大枝中位斜伸〔L1–L2 低正带——中庸枝姿，vs micromalus 直立带
   *  0.10/0.08 微降〕→ 中级平伸〔L3 低正〕→ 枝梢微上翘〔L4/L5 低正——圆头收顶读向〕）；
   *  wander 骨架级 0.07 中带（中庸顺直）→ 末级 0.20/0.24 中带（末级细枝常规乱幅）。
   *  各级数值工程设定（方向 Unknown 工程中位定档）。【连续形态参数 = 紫薇特有
   *  （中位圆头链定档）】【radial/segs = 结构计数类：槽间恒等】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.07, upturn: 0.08 },
    { radial: 7, segs: 8, wander: 0.11, upturn: 0.06 },
    { radial: 6, segs: 5, wander: 0.16, upturn: 0.05 },
    { radial: 5, segs: 5, wander: 0.2, upturn: 0.04 },
    { radial: 4, segs: 3, wander: 0.24, upturn: 0.03 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810，micromalus 同拓扑同数）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 卵圆窄端组合（009.3 语法复制）：**冠幅比域窄端**——工程档 w/h 0.85–1.05
 * 谱带窄端（0.85 读向；卵圆变奏的最窄端个体）。组合：冠幅比降 + 冠高比升（0.68
 * 窄端纵域——全槽最高）+ 冠心升（0.74）+ 横展角收窄上举（42–58°——两轮回调终值，
 * 记档见下方回调轮注释）+ 挂高段上移收窄
 * （0.70–0.82 span 0.12）+ 领导枝偏强（0.52——窄端）+ crownTopBias 正（0.06 顶密）
 * + upturn 链 ×~1.15（窄端相）+ wander 收紧。upturn 分级结构不动（同种语言——窄端
 * 个体而非柱冠）。
 */
const LAGERSTROEMIA_SLOT1_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：窄端涌现对锚（探针回调记档几何模块头）。【紫薇特有（锚回落回调）】 */
  heightDomain: [3.66, 0.26],
  /** 回调轮记档见几何模块头（窄端骨架链〔窄角 38–54° + 高挂段 + upturn ×1.15 +
   *  领导 0.52〕的水平投影收缩补偿——窄角端宽度涌现不敏感，cwr 上调 0.94 + 角域
   *  微放双杠杆对带〔首版 0.73/30–44° 涌现 0.726 大幅低于带 → 两轮回调〕）。【紫薇
   *  特有（实测回调锚定）】 */
  crownWidthRatio: 1.0,
  crownCenterRatio: 0.74,
  crownHeightRatio: 0.68,
  crownTopBias: 0.06,
  scaffoldAngleMin: 42,
  scaffoldAngleMax: 58,
  scaffoldAttachMin: 0.7,
  scaffoldAttachSpan: 0.12,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.52,
  /** 簇间距：0.44（顶生聚簇近邻档的窄端微收——kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.09 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.13, upturn: 0.06 },
    { radial: 5, segs: 5, wander: 0.17, upturn: 0.05 },
    { radial: 4, segs: 3, wander: 0.2, upturn: 0.04 },
  ],
};

/**
 * slot-2 圆头宽端组合（009.3 语法复制）：**开展宽端**——工程档 w/h 0.85–1.05 上段
 * （1.05 读向；圆头变奏的开展端——中位角域上沿开展）。组合：冠幅比升 + 冠高比降
 * （0.56 圆头端）+ 冠心降（0.64——冠最宽带下压）+ 横展角大（44–60° 开展端——中位
 * 带内上沿）+ 挂高段下移放宽（0.56 起 span 0.20——低位分枝的宽端）+ 首枝 rank 主导
 * 强（×1.26）+ crownTopBias 负（−0.06 顶部圆化平展）。
 */
const LAGERSTROEMIA_SLOT2_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：开展圆头端涌现对锚（cwr 收窄的高度响应补偿——探针回调记档几何模块头）。
   *  【紫薇特有（锚回落回调）】 */
  heightDomain: [4.22, 0.24],
  /** 回调轮记档见几何模块头（开展端首版 cwr 0.90 涌现 w/h 1.377 大幅越带上界 →
   *  收窄 0.68 + 角域上沿收 40–54°〔开展读向由角域上沿 + 挂高段下移承载，cwr 宽端
   *  补偿刻度——族内回调轮同款记档〕）。【紫薇特有（实测回调锚定）】 */
  crownWidthRatio: 0.68,
  crownCenterRatio: 0.64,
  crownHeightRatio: 0.56,
  crownTopBias: -0.06,
  scaffoldAngleMin: 40,
  scaffoldAngleMax: 54,
  scaffoldAttachMin: 0.6,
  scaffoldAttachSpan: 0.2,
  scaffoldRankLength: [1.18, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.48,
  /** 簇间距（宽端簇网络散布——Low 档壳卡预算带内回调）。 */
  clusterMinSeparation: 0.48,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+ 干
 * twist 轴的方位联动读向；幅度工程设定）。组合：asymmetry 升（0.52）+
 * scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.88（一侧枝展压倒性——族内同构量级带）+
 * scaffoldRankRadius 同向（×1.10）+ 角域贴标准微扩（38–54°）+ 挂高段贴标准。
 * 其余维度贴标准（偏冠 = 方位维差异）。
 */
const LAGERSTROEMIA_SLOT3_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：偏冠端首枝 ×1.72 上攀的高度强响应 → 域深降对锚（探针回调记档几何
   *  模块头——首版 3.98 中值涌现 6.30 大幅越带，域下压 + 挂高段下移双杠杆）。【紫薇
   *  特有（锚回调）】 */
  heightDomain: [2.8, 0.22],
  /** 回调轮记档见几何模块头（偏冠端首枝 ×1.72 外展 + 上攀的高度强响应——cwr 调
   *  〔宽冠下限补偿〕与域深降多杠杆）。【紫薇特有（实测回调锚定）】 */
  crownWidthRatio: 0.78,
  crownCenterRatio: 0.7,
  asymmetry: 0.52,
  scaffoldAngleMin: 38,
  scaffoldAngleMax: 54,
  scaffoldAttachMin: 0.58,
  scaffoldAttachSpan: 0.16,
  /** 偏冠端 rank 谱：首枝 ×1.72 压倒性（主侧）+ 弱侧上调（0.88–0.98 对侧展宽带
   *  ——主导比 1.72/0.88 ≈ 2.0 偏冠读向保持；先例同构量级）。【紫薇特有（偏冠量级
   *  带内工程设定 + 实测回调）】 */
  scaffoldRankLength: [1.72, 1.05, 0.98, 0.92, 0.88],
  scaffoldRankRadius: [1.1, 0.98, 0.94, 0.9, 0.88],
  leaderLengthRatio: 0.48,
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——≤7m 生产锚域宽的槽内展开）：
 * **小体量个体 ≈3.6m**（公园年轻/低维护个体量级——典型带 3–5m 下段；比 slot-0
 * 4.2m 矮 0.6m）。组合：heightDomain ≈3.6（体量轴主体——**结构计数/rng 恒等不破**：
 * 连续形态参数非结构计数）+ 冠幅比贴标准 + 冠心降（0.66 小树冠位偏低）+ 挂高段微降
 * （0.60——幼相低位分枝）+ 领导枝偏强（0.50 小树直立相）。其余贴标准（小体量 =
 * 尺度维差异非形态维）。
 */
const LAGERSTROEMIA_SLOT4_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  heightDomain: [3.04, 0.22],
  /** 回调轮记档见几何模块头（小体量宽冠读向微升）。【紫薇特有（实测回调锚定）】 */
  crownWidthRatio: 0.8,
  crownCenterRatio: 0.66,
  scaffoldAttachMin: 0.6,
  leaderLengthRatio: 0.5,
  /** 簇间距（kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈4.9m**（≤7m 生产锚域内
 * 上段——公园中高龄开放生长个体；比 slot-0 4.2m 高 0.7m、仍在生产锚内）。组合：
 * heightDomain ≈4.9 + 冠幅比贴标准 + 冠高比微升（0.64 大树冠纵域舒展）+ 挂高段微升
 * （0.70——高龄清干读向）+ 领导枝贴标准（0.48——大树顶由骨架链共构）。
 */
const LAGERSTROEMIA_SLOT5_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈4.9m（探针回调记档几何模块头——花序卡尖上伸带计入上界；
 *  首版 4.68 中值 blossom 涌现 5.068 越生产锚上界 → 0.08 回落）。 */
  heightDomain: [4.6, 0.28],
  /** 回调轮记档见几何模块头（高树 wh 响应低〔分母大〕——cwr 补偿刻度）。【紫薇
   *  特有（实测回调锚定）】 */
  crownWidthRatio: 0.78,
  crownHeightRatio: 0.64,
  scaffoldAttachMin: 0.7,
  /** 簇间距（大体量冠网络散布——密簇保险收，kept 账目带内）。 */
  clusterMinSeparation: 0.5,
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（满冠带 0.90 起步带）的
 * 疏端个体。**default 卡读向记档**：满冠身份跨槽稳定（密度场承载），疏密差异落冠缘
 * 参差加深 / 内衬透度 / blossom 混布通透感（疏端 = 冠缘缝隙读向个体）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.26–0.44）+ clusterMinSeparation ↑
 * （0.52 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.44——多枝
 * 共构开张端）+ 冠幅比微升。
 */
const LAGERSTROEMIA_SLOT6_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：疏端涌现对锚（探针回调记档几何模块头）。【紫薇特有（锚回调）】 */
  heightDomain: [3.5, 0.26],
  /** 回调轮记档见几何模块头（疏端骨架链收缩的补偿刻度）。【紫薇特有（实测回调
   *  锚定）】 */
  crownWidthRatio: 0.82,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.26,
  voidRadiusMax: 0.44,
  clusterMinSeparation: 0.52,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.44,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（盛夏最密实满冠个体
 * ——密花多源读向端〔densely flowered + numerous and showy + 百日红〕；冠缘参差
 * 最小）。组合：canopyDensity 0.96（先例同款预算校准流程带：结构性上限 38602
 * （模块头）保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+ crownCoreStart ↑
 * （0.14）+ coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓（0.18–0.30）+
 * clusterMinSeparation ↓（0.42 聚簇密端）+ clusterShellBias ↑（0.50 簇更实）+
 * 冠幅/冠高比 0.74 / 0.64（团冠体量）+ 领导枝 0.46（团冠顶密带内——探针回调记档）。
 */
const LAGERSTROEMIA_SLOT7_PROFILE: LagerstroemiaShapeProfile = {
  ...LAGERSTROEMIA_SLOT0_PROFILE,
  /** 体量域：密端涌现对锚（探针回调记档几何模块头）。【紫薇特有（锚回调）】 */
  heightDomain: [3.9, 0.26],
  /** 回调轮记档见几何模块头（密端团冠补偿刻度——cwr 微升 0.78 对 blossom 下沿
   *  0.849 贴带越下界的余量回调）。【紫薇特有（实测回调锚定）】 */
  crownWidthRatio: 0.78,
  crownHeightRatio: 0.64,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.18,
  voidRadiusMax: 0.3,
  /** 簇间距密端（kept 账目带内的密档）。 */
  clusterMinSeparation: 0.42,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.46,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 卵圆窄端 / 圆头宽端 /
 * 偏冠 / 小体量 / 大体量 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；
 * 紫薇沿工程档幅度轴展开：**冠幅比 0.85–1.05 谱带两端**（slot-1 窄端 / slot-2 开展
 * 宽端）/ **卵圆-圆头变奏**（slot-0 锚点 / slot-1 最窄 / slot-2 圆头开展）/ **偏冠端**
 * （slot-3）/ **体量档轴两端**（slot-4 小体量 ≈3.6m / slot-5 大体量 ≈4.9m——≤7m
 * 生产锚域宽的本资产差异轴）/ **疏密端**（slot-6/7——密度先验带两端；default 卡
 * 满冠身份跨槽稳定〔密度场承载〕，疏密落冠缘/内衬/blossom 混布通透感）。
 * slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类字段（trunk/levels
 * radial/segs、childPlan、簇位数〔顶生聚簇拓扑〕、每簇卡候选 K、voidCount、
 * scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**（皮面数恒等
 * 22402 与 rng 消费次数恒等的结构性保证）；barkRelief/圆锥序卡语言
 * （LAGERSTROEMIA_PANICLE_CARD）/双卡人口表（LAGERSTROEMIA_CARD_POPULATIONS）/
 * 色锚（LAGERSTROEMIA_PRESET_COLOR_ANCHORS）槽间槽外恒等（种级身份，不随槽展开）；
 * **heightDomain 为连续形态参数（体量轴）——slot-4/5 显式覆写、其余 spread 继承后
 * 逐槽回调对锚**。morphSeed 路由见 assets/asset_tree_lagerstroemia.asset（Step 3a
 * 交付）。
 */
export const LAGERSTROEMIA_SHAPE_PROFILES: LagerstroemiaShapeProfile[] = [
  LAGERSTROEMIA_SLOT0_PROFILE,
  LAGERSTROEMIA_SLOT1_PROFILE,
  LAGERSTROEMIA_SLOT2_PROFILE,
  LAGERSTROEMIA_SLOT3_PROFILE,
  LAGERSTROEMIA_SLOT4_PROFILE,
  LAGERSTROEMIA_SLOT5_PROFILE,
  LAGERSTROEMIA_SLOT6_PROFILE,
  LAGERSTROEMIA_SLOT7_PROFILE,
];
