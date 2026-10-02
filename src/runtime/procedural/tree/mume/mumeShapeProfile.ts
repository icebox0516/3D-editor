/**
 * runtime/procedural/tree/mume/mumeShapeProfile —— 梅花 shapeProfile 数值面
 * （T013.4 Step 2，阔叶家族契约**第十七实例化**——**花木族第四成员·白系回环第二点 +
 * 单生朵卡布局第三式〔腋生节位列〕+ zigzag 强表达首例〔新骨架枝姿语言位〕+ 先花后叶
 * 满壳双卡（yedoensis 型）方法复制第三例**；方法复制自紫叶李 T013.2 通路 ../
 * cerasifera/cerasiferaShapeProfile〔单生朵卡最近先例——双卡人口组/花卡参数组/八槽
 * 差量语法的直接模板〕+ 碧桃 T013.3〔先花后叶满壳 default/foliage 卡位语义 + 树高档
 * 最近先例〕）。
 *
 * 职责：梅花（*Armeniaca mume* Sieb. var. *mume*〔FRPS 38 原变种口径，现口径 *Prunus
 * mume* Sieb. et Zucc.——iplant 物种页现行框架〕，蔷薇科李（杏）属落叶小乔木——**早春
 * 先花后叶白-淡粉单瓣满壳裸枝 = default 卡身份 + 花后绿叶满冠 = foliage 卡**）枝干/
 * 冠层/双卡人口的形态参数**数值面**——类型契约 = 阔叶家族契约 ../broadleaf/
 * broadleafShapeProfile（BroadleafShapeProfile，零修改第十七实例化——013.1 Step 1
 * 裁定 Family 复用；字段语义、【家族共性候选】标注、T009.3 消费语义与槽间恒等纪律见
 * 家族文件）。**十六先例的数值是证据不是家族真理**，本文件全部数值依据
 * docs/research/mume-reference.md（Spec Version 1.0——主代理采样终审零修正
 * 2026-10-02；生产以「消费摘要」区为准，承重数值下钻 §2 硬数值表）梅花自己的现实
 * 事实重定；下方逐字段标注三标注之一：【家族共性候选】（沿家族默认）/
 * 【梅花特有】（本资产新证据）/【工程设定无现实基准】（不编造现实依据）。
 * **本文件在 BroadleafShapeProfile 之外镜像先例新增四组资产侧参数**（MumeFlowerCard
 * / MumeCardPopulation / MumeZigzagProfile / 逐槽 heightDomain 字段〔MumeShapeProfile
 * 子类型〕）——花卡语言与树高域为资产侧语言位：家族契约无对应字段（013.1 先例语法），
 * profile 单一数据源承载两套卡人口 + zigzag 枝姿档 + 逐槽体量域。
 * 边界：梅花资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_mume.asset，Step 3a 交付）；比率字段以
 * totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–7 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**yedoensis 型复制第三例**，先花后叶满壳型）：profile 为单一
 *   数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），卡人口参数
 *   两套：**default = 花期白-淡粉单瓣满壳裸枝相**（花卡近满布 0.95 + 零星叶卡 0.025
 *   + 裸枝 0.025 + 壳带存活地板 0.98——persica 满壳最高档同带起步；Spec 先花后叶四路
 *   承重 + 满壳 85–90% 双问带）；**foliage = 花后绿叶满冠相**（叶卡 only——yedoensis/
 *   persica foliage 同型 {0, 1, 0, 无地板}）。远景 canopy 共享冠代理几何 +
 *   BROADLEAF_CANOPY_CROWN_PRESETS 白系花相冠行（3c 接线）；干/骨架几何双卡共享
 *   （第 19 皮语言两卡同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，rng 恒等
 *   设计锁第三例，yedoensis/cerasifera/persica 同法直接复制）：
 *   ① 骨架/干/簇位生成**不读 preset**——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的参数面保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL5/L4 = 6（结构计数类：槽间恒等**且卡间恒等**
 *      ——K 不进双卡人口表 = 恒等的结构性保证）；每候选固定消费 8 次（簇内位形 φ 1 +
 *      球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *      ——消费次数与 preset 无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：卡种角色（花卡/零星叶/裸枝 vs
 *      绿叶卡）= 候选中心确定性散列 + 卡人口配比阈值（koelreuteria 花果零 rng 账目法
 *      的双卡推广——三先例同法）；卡尺寸域按 (preset 无关, 角色) 键控映射（花卡域 vs
 *      叶卡域——同一尺寸抽样 u 的值域改写，消费数不变）；default 壳带存活地板 =
 *      密度场键控抬升（数据分支不回卷 rng——roll 每候选无条件恰 1 次消费）。
 *   ⇒ 同槽 default/foliage 两卡 rng 消费次数逐位恒等；参数面自检（本文件配套测试）
 *      锁：双卡人口表 schema 封闭（无每卡计数字段）+ K 槽间恒等。
 *
 * ■ 花卡语言（裁定 2——单生朵卡复制第二例 + **布局第三式 = 腋生节位列**）：几何
 *   1 卡 = **1 朵单生花（稀同芽 2 朵并生）**——FRPS「花单生或有时2朵同生于1芽内」
 *   三源 Verified（cerasifera 同型统计实现第二例）；**挂点语义 = 末级 zigzag 枝节位**
 *   （FRPS「2朵同生于1芽内」= 侧芽〔腋芽〕位结构 + 双问 A「one per node, occasionally
 *   two」承重——vs cerasifera 冠面点阵散布 / persica 贴枝竖卡宽轴切向，布局第三式）；
 *   近无梗（FRPS「花梗短，长约1-3毫米」原句承重——pedicelLength 域 0.001–0.003 m 为
 *   3b SDF 换算锚）→ **卡贴节位**（簇半径 0.06–0.09 ≈ 卡半宽——候选贴枝梢节位网络）
 *   + 花卡竖直四边形、法线水平**朝外**（自簇心外向侧——腋生花面朝枝外读向，合并
 *   对账项②：卡法线与 UP 非共线）；朵/瓣/蕊心/萼色环/蕾渐变的 SDF 绘制归
 *   mumeMaterials（平移不变 SDF 方案 A 承载）。**视觉列由节位簇沿枝排布共构**
 *   （clustersL5 = 3——L5 沿途外段两节 + 枝端一节，节距 ≈ 4–8cm 与真实节间 2–5cm
 *   带同量级；单朵机制 + 满壳密布的视觉兼容记档 Spec §4）。
 *
 * ■ zigzag 强表达（裁定 3——**新骨架枝姿语言位，本资产核心新语义**）：**分层定档**
 *   = 大枝斜伸-开张宽缓弧（FRPS 直脚梅「枝条直立或斜展」纲领 + 双问 B/C「wide gentle
 *   curves」——既有参数域承载：sophora 宽冠带角域 + 角度梯度 + upturn 链，不立新语言）
 *   + **末级枝（L4/L5）方位角交替折角 + 节间短缩**（双问 A/B/C 三帧同向「sharp
 *   angular zigzag, segments ~2–5cm」——MumeZigzagProfile 承载，几何侧确定性零 rng
 *   实现）。**折角度数工程定档**（Spec Unknown——无文献量化，记依据：①中距裸枝折角
 *   可辨：折角 < 20° 在 M25 帧亚像素不可辨、> 45° 近枝交代叉失真，取 25–40° 逐枝
 *   确定性散列；②近帧节间段长读向：段长带 2–5cm 直读——L4 六段 / L5 四段拓扑使
 *   段长落 3–5cm 带〔探针实测记档几何模块头〕）。**末级枝 wander 压低至 0.12**
 *   （vs 家族末级 0.27–0.35）：zigzag 是末级枝的角度性格主体——随机游走压低使交替
 *   折角读向连贯（coherent angular vs fuzzy random 的语言分征；wander 单调性在此
 *   让位于 zigzag 主体语言记档）。**花期裸枝态 zigzag 直接可见 = 与花壳同帧身份**
 *   （vs 国槐夏绿叶幕下弱表达——可见性档位是强弱表达的分野，Step 1 记档）。
 *
 * ■ 花账目 Constraints（裁定 4——三判据账目法留痕）：
 *   **花：建账满壳**（①显著性中强——冬末早春满树白花公园标志〔FRPS 三千年栽培 + NC
 *   1500 years ornamental〕②主语境覆盖——default 即身份卡③库内独有——最早轴 1–3 月
 *   + zigzag 裸枝花相 + 白系单生朵三重无先例）；密度档 = **满壳**（双问 B/C 85–90%
 *   枝面覆盖——yedoensis/persica 满壳带起步：壳带地板 0.98 + 花卡配比 0.95）。
 *   **果：不建模（零果字段）**——①显著性弱（2–3cm 黄绿毛果 vs 花期满壳身份轴 + 观赏
 *   型果量无量化源 Inferred）②时窗错位（果期 5–6 月 vs 花期 1–3 月）③无独有性
 *   （核果读向 cerasifera/persica 同判不建模先例第三例）。
 *
 * ■ 第 19 皮语言（裁定 6——**灰绿平滑带新语言位**，几何侧只留皮拓扑）：四重分化 vs
 *   第 18 横纹皮孔带系——零皮孔横纹语（两源无 lenticel 记载）+ 基色灰绿带绿调 + 平滑
 *   主态 + 老化剥落沟洼（中龄公园准入不进，入语言谱系备注）。几何侧 barkRelief =
 *   **平滑缓变浅浮雕**（幅度 0.011 略浅 + **低谐波 {3,5} + 低游走 drift 3**——vs 第
 *   18 系横纹带 {3,6}/drift 10 的高游走短纹：平滑树皮的起伏为长波缓变非横向短纹断裂，
 *   轴向去相关 ≈ 2.1m〔2π/3〕vs 横纹系 0.63m——皮语言几何侧分征）；**基色灰绿
 *   #8a8f83 / 光泽档 / 小枝 polished shiny green / 干基暗化由 3b 材质消费——profile
 *   只留皮拓扑位**。
 *
 * ■ 叶（Spec §5.2 承接）：卵形/椭圆形 4–8 × 2.5–5 cm、长宽比 **1.6–1.8:1 Verified**
 *   （库内卵-椭圆端成员）+ 小锐锯齿（单级载波——3b）+ 灰绿-中绿带（3b 取 rich green
 *   中值）+ 叶柄腺点（桃亚科共性承接，3b 近景弱表达）；卡尺寸域进基础 profile 的
 *   leafWidth/leafAspect（契约字段——叶卡身份槽间不动，default 零星叶与 foliage 满冠
 *   叶共用域）。
 *
 * ■ 冠形与体量（裁定 5 + Spec §3）：**树高生产锚 4–10 m（三源承重），slot-0 目标
 *   ≈5.5 m**（NC 15–20 ft 公园典型中值——材质树高锚 5.5 m 预定〔×0.18182，3b 已按
 *   此写死〕→ 几何侧逐槽 heightDomain 承载，slot-0 实测涌现须落 5.5 ±2%〔材质锚
 *   同步轮纪律——persica 校准先例教训：预定 5.5 实测 4.9 偏 −10.8% 走了一轮校准〕；
 *   4–10 m 域宽 → **体量档差异轴**：slot-4 小体量端 ≈4.7 m〔NC 15 ft 下沿读向〕/
 *   slot-5 大体量端 ≈6.5 m〔FRPS 10 m 域内的公园中高龄端〕）；**圆头-椭圆开张冠**
 *   （NC「rounded to oval crown」+ Habit 词集 Rounded/Oval/Vase/Erect/Dense——
 *   crownCenterRatio/crownHeightRatio 按 triadica/cerasifera 圆头同型带定初值）；
 *   **冠幅比生产锚 [0.9, 1.1]（宽≈高**——NC「equally as wide」+ 双问 B 宽≈高承重；
 *   persica 平展最强档 [1.0,1.2] 低一档）；单干工程口径（干型 Unknown——族惯例）。
 *
 * ■ 密度初值先验（任务书指定——阔叶族级基建无〔同 013.1–013.3 重轨〕，从
 *   yedoensis/persica 满壳校准终值带起步记档）：canopyDensity 0.90 / crownShellStart
 *   0.46 / crownCoreStart 0.12 / coreDensityFloor 0.10 / clusterShellBias 0.44（两先例
 *   校准终值直承）；default 卡壳带地板 0.98（满壳最高档——yedoensis/persica 同值）；
 *   foliage 无地板（密度场原值直行——满冠由 canopyDensity 承载）。实测偏差 3c 回调
 *   记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/mumeShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×3 = **1134**（**腋生节位列拓扑**——L5 三节位：沿途外段
 *   两节 + 枝端一节；节距 ≈ 枝长 × 0.35 ≈ 4–8cm 与真实节间 2–5cm 带同量级）；
 *   卡候选 = 1134 × K(=6) = **6804**（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×3×8×2 + L5 324×3×6×2 = **25966**（**zigzag 拓扑**：L4 八段
 *          + L5 六段〔节间段长实测主体落 2–5cm 带、旺枝尾部上延至 ≈7cm——探针
 *          记档几何模块头〕+ 末级径向降至 3/3 三边管——族内低皮面档 20782 的
 *          zigzag 加段补偿）；
 *   High 总面结构性上限 = 皮 25966 + 卡候选 6804×2 = **39574 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——default 卡满壳档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（2–3cm 黄绿
 *   毛核果——三判据全否，零果字段，见花账目 Constraints）；蕊心淡黄/萼紫红褐环/蕾
 *   粉端渐变/花梗贴节收窄带（Verified——花卡 SDF 内部，归材质 3b）；小锐锯齿单级
 *   载波/卵-椭圆逐叶变奏/两面色差/背光透射/叶柄腺点（归材质 3b）；小枝 polished
 *   shiny green/干基灰绿/光泽档/老化剥落沟洼（归材质 3b——第 19 语言色主体在材质
 *   层）；芳香（三源确认不建模）；照水垂枝/龙游扭曲/杏梅杂交/果梅品种/大红朱砂深红
 *   端/宫粉玉碟复瓣/绿萼洒金特异/厚叶长梗野生变种（口径排除域外——不进 8 槽）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.4 待裁决位 1 裁定——**yedoensis 型直接复制第三例**：default = 花期
 *  白-淡粉单瓣满壳裸枝相 / foliage = 花后绿叶满冠相；先花后叶满壳型——花期相为
 *  default 主卡，与 cerasifera 花叶同放型的镜像语义相对） */
export type MumePresetId = 'default' | 'foliage';

/**
 * 花卡语言参数组（default 卡花壳的结构/尺度锚——**单生朵卡复制第二例**〔cerasifera
 * 方法轴〕+ 腋生节位列布局第三式；几何 1 卡 = 1 朵单生花（稀同芽 2 朵并生），朵/瓣/
 * 蕊心/萼环/蕾渐变的 SDF 绘制归 mumeMaterials，几何按 cardWidth×(1/cardWidthLength
 * Ratio) 建四边形、贴节位朝外发射。全部【梅花特有】——家族契约无花卡字段（013.1
 * 先例语法）；槽间/卡间不进入（花卡身份恒定）。数值依据 Spec §4 花器官组（identity
 * 承重②）。
 */
export interface MumeFlowerCard {
  /** 卡内花朵数域下限。FRPS「花单生或有时2朵同生于1芽内」+ NC "single or paired" +
   *  Bean's "singly or in pairs" 三源一致 Verified——**花单生主锚**（cerasifera 同型
   *  第二例）。域 [blossomsMin, blossomsMin+blossomsSpan]。【梅花特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：1+1 = 域 1–2（「稀同芽 2 朵」直读——确定性散列分布向单生
   *  主锚收缩的实现归几何/材质侧）。【梅花特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「直径2-2.5厘米」种级主锚 Verified（NC/Bean's 1–1¼ in
   *  英域上延记档——品种域偏大；与 cerasifera 2–2.5 同档、小于 yedoensis/persica
   *  一档）。SDF 朵径比与卡宽的换算锚。【梅花特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.02–0.025 m（Verified 域直录）。【梅花特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗短，长约1-3毫米，常无毛」原句承重——**近无梗**
   *  （vs cerasifera 1–2.2cm 悬垂 / persica 几无梗：布局分化的梗长轴证据）。3b SDF
   *  花梗贴节收窄带的换算锚。【梅花特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.001–0.003 m（Verified 域直录）。【梅花特有】 */
  pedicelLengthSpan: number;
  /** 花卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：真花
   *  展幅 = 花径 2–2.5cm × ≈2 卡映射 × 满卡 billboard 绘制余量（3b 谱系口径）⇒
   *  卡宽 0.10–0.15（cerasifera 0.10–0.16 同带收上沿 1cm——花径同档 + 近无梗贴节
   *  读向的卡尺度收紧）。【梅花特有（真花径/花梗锚 Verified + 映射系数工程设定）】 */
  cardWidthMin: number;
  /** 花卡宽域跨度：0.10–0.15 m（见 cardWidthMin 推导——**卡宽中值 0.125 = 材质侧
   *  冻结接口对账项①**〔mumeMaterials MUM_CARD_W_MID 同值，主代理合并对账〕）。
   *  【梅花特有】 */
  cardWidthSpan: number;
  /** 花卡宽/长比**冻结 0.85**（单生近径向对称 + 稀同芽 2 朵并生的弱长向读向——
   *  yedoensis/cerasifera/persica 三先例冻结同值同语法；卡长/宽 aspect = 1/0.85 ≈
   *  1.1765 恒定。**材质-几何冻结接口**——尺寸抖动仅缩放不改比例〔对账项①〕）。
   *  【梅花特有（冻结接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * zigzag 枝姿档（裁定 3 新骨架语言位的参数面——末级枝 L4/L5 方位角交替折角 + 节间
 * 短缩；几何侧确定性零 rng 实现见 mumeGeometry；**度数带工程定档**〔Spec Unknown——
 * 无文献量化〕）。全部【工程设定无现实基准】（定性 sharp/acute + 段长 2–5cm 双问承重
 * ——照片定性 Verified / 度数带工程定档记档）。
 */
export interface MumeZigzagProfile {
  /** 折角幅度下限（度）。定档依据：①中距裸枝折角可辨——< 20° 在 M25 帧亚像素不可辨；
   *  ②sharp/acute 双问定性读向的下沿。【工程设定无现实基准（定性 Verified / 度数
   *  工程定档）】 */
  foldDegMin: number;
  /** 折角幅度上限（度）。定档依据：> 45° 近景枝交代叉失真（折角后枝段视觉断裂）。
   *  逐枝幅度 = foldDegMin + 确定性散列 × span（每枝一档、枝内恒定）。【工程设定无
   *  现实基准】 */
  foldDegSpan: number;
  /** 节间段长带上限（米）——末级枝段长 = 枝长/段数 落 [段长带下限由拓扑自然保证,
   *  此值] 内（双问 ~2–5cm 直读 + 枝长 rng 波动容差；L4 六段 / L5 四段拓扑的段长
   *  实测带见几何模块头探针记档）。【工程设定无现实基准（段长带双问 Inferred）】 */
  internodeMax: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间恒等且卡间恒等——双卡 rng
 * 消费恒等的结构性保证，见模块头设计 ②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface MumeCardPopulation {
  /** 冠面花卡配比（卡种角色阈值——确定性散列下冠面候选划归花卡的比例上限读向）。
   *  default = 0.95：**工程设定**（Spec 满壳 85–90% 双问带 + 「nearly every twig」
   *  的近满布配比——persica 满壳最高档 0.95 同值起步；缺席 5% = 零星叶 0.025 + 裸枝
   *  0.025 的花间空隙读向）；foliage = 0（花后绿叶相**零花卡**——结构性零消费）。
   *  【梅花特有（工程设定 + Spec 双问读数推导）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 0.025：**工程设定**（盛花末段花叶过渡的零星幼叶读向
   *  〔双问 B「极少 1–2 幼梢叶」+ 世纪公园 03-31 帧记档〕——**零星叶卡 0.025 人口**，
   *  派遣简报裁定值）；foliage = 1（花后绿叶满冠——叶卡 only）。【梅花特有（工程
   *  设定 + Spec 读数推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0.025 / foliage = 0：
   *  **工程设定**（default 花期满壳相裸枝小档——zigzag 裸枝网络在花壳间隙可见 = 与
   *  花壳同帧身份的通透面；foliage 满冠零裸枝）。【梅花特有（工程设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。default = 0.98：**工程设定**（满壳最高档——yedoensis/
   *  persica 校准终值同值起步，3c 实测回调）；foliage = 0（无地板——满冠由
   *  canopyDensity 0.90 密度场承载，两先例 foliage 同型）。【梅花特有（工程设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface MumePresetPopulations {
  default: MumeCardPopulation;
  foliage: MumeCardPopulation;
}

/** 花卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const MUME_FLOWER_CARD: MumeFlowerCard = {
  blossomsMin: 1,
  blossomsSpan: 1,
  blossomDiameterMin: 0.02,
  blossomDiameterSpan: 0.005,
  pedicelLengthMin: 0.001,
  pedicelLengthSpan: 0.002,
  cardWidthMin: 0.1,
  cardWidthSpan: 0.05,
  cardWidthLengthRatio: 0.85,
};

/**
 * zigzag 枝姿档（slot-0 锚——槽间恒等：枝姿语言为种级身份非形态差异维度〔差异轴
 * = 冠幅比/偏冠/疏密/体量，不含枝姿〕；折角 25–40° 逐枝确定性散列 + 段长带 ≤ 5cm
 * 上限锚）。**新语言位首例参数面**——broadleaf.md 枝姿谱系 zigzag 强表达行的数据源。
 */
export const MUME_ZIGZAG: MumeZigzagProfile = {
  foldDegMin: 25,
  foldDegSpan: 15,
  internodeMax: 0.05,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，满壳
 * 花相身份跨槽稳定〔疏密槽差异落冠缘参差/内衬透度，不破壳带地板〕）。冠面配比三分量：
 * default = 0.95 + 0.025 + 0.025 = 1（花期白-淡粉单瓣满壳裸枝相——花卡近满布 + 零星
 * 叶 + 裸枝小档）；foliage = 0 + 1 + 0 = 1（花后绿叶满冠相——叶卡 only，yedoensis/
 * persica foliage 同型）。
 */
export const MUME_CARD_POPULATIONS: MumePresetPopulations = {
  default: {
    flowerFraction: 0.95,
    leafFraction: 0.025,
    bareFraction: 0.025,
    shellSurvivalFloor: 0.98,
  },
  foliage: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 白覆盖像素目标带（default 卡 Step 3c 像素量化校准锚——**工程设定**：满壳
 * 85–90% 双问带工程化，**crownband-white 口径判据直接复用**〔白系第二点——yedoensis
 * 同带 [0.75, 0.90] 起步，淡粉端扩展档记档〕；簇间缝隙 + 参差缘视觉损失容差并入）；
 * 实测偏差回调 MUME_CARD_POPULATIONS.default 配比/地板。
 */
export const MUME_M25_WHITE_COVERAGE_BAND: readonly [number, number] = [0.75, 0.9];

/**
 * 梅花 shapeProfile 子类型：BroadleafShapeProfile + 逐槽树高域（资产侧扩展字段——
 * 家族契约无树高字段〔树高本体由几何侧 totalHeight 常量承载的族先例语法〕，本资产
 * 以**体量档差异轴**（slot-4 小体量 ≈4.7m / slot-5 大体量 ≈6.5m——4–10m 生产锚域宽
 * 的槽内展开）引入逐槽 heightDomain：[min, span]（形态参数域 = min + rng×span，rng
 * 消费 1 次不随槽变——结构/rng 恒等纪律不破；连续形态参数非结构计数）。槽间不进
 * BroadleafShapeProfile 契约（资产侧语言位，013.1 先例语法）。
 */
export interface MumeShapeProfile extends BroadleafShapeProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧 totalHeight = min + rng()×span；
   * slot-0 锚 ≈5.5m（材质树高锚对账——5.5 ±2% 涌现带，Geometry/Structure 测试锁）。
   * 【梅花特有（体量档差异轴——4–10m 三源承重域的槽内展开；NC 15–20ft 中值 slot-0
   * 锚 + FRPS 10m 上域 slot-5 + NC 下沿 slot-4）】 */
  heightDomain: readonly [number, number];
}

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 4–10 m 三源承重，
 * slot-0 目标 ≈5.5 m**〔NC 15–20ft 公园典型中值——材质树高锚 5.5 预定对账；比
 * cerasifera 6.0 矮半档、比 persica 4.9 高半档、比 yedoensis 9.3 矮两档〕；绝对量按
 * 5.5m 中值校准）、**圆头-椭圆开张冠**（中庸分枝位 + 枝先上举后平展微收的圆头姿态
 * 链 + 中庸领导 + 散布方位 + 「枝条直立或斜展」纲领的斜伸-开张中带角域〔46–62°——
 * sophora 宽冠带内收一档：直立/斜展双读向的折衷〕）、**双卡分源**（default = 花卡
 * 近满布满壳 + 零星叶 + 裸枝小档 + 壳带地板 0.98；foliage = 叶卡满冠——卡人口见
 * MUME_CARD_POPULATIONS，骨架/密度场共享）、**zigzag 末级枝**（L4/L5 方位角交替
 * 折角 25–40° + 节间短缩——MUME_ZIGZAG 槽间恒等）、灰绿平滑树皮（第 19 语言几何侧
 * 平滑缓变浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn + 领导枝链
 * 涌现，不由 crownCenterRatio；圆头剪影由骨架侧驱动链（中角域 + 圆头姿态链 + 中庸
 * 挂高段）涌现。结构计数类（trunk/levels radial/segs、childPlan、簇位数〔**L5 三节
 * 位 = 腋生列拓扑**〕、每簇卡候选 K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/
 * 长宽比域槽间不动（叶身份——default 零星叶与 foliage 满冠叶共用）；花卡语言/卡人口
 * 表/zigzag 档槽外恒定（种级身份）。
 */
export const MUME_SLOT0_PROFILE: MumeShapeProfile = {
  // ── 体量域（资产侧差异轴载体）──
  /** slot-0 锚 ≈5.5m（NC 15–20ft 中值——材质树高锚 5.5 预定〔×0.18182〕对账：涌现
   *  带 5.5 ±2% 由几何/测试锁定；4–10m 生产锚三源承重）。【梅花特有（体量域槽内
   *  展开——NC 中值锚 Verified）】 */
  heightDomain: [5.41, 0.4],

  // 冠形
  /** Spec §3：冠幅/树比 **0.9–1.1 宽≈高**（NC「equally as wide」+ 双问 B 宽≈高
   *  承重——Inferred 合域；persica 平展最强档 1.0–1.2 低一档）。0.77（**回调轮
   *  2026-10-02：0.54→0.77**——首版涌现 w/h 0.681 低于生产锚 [0.9, 1.1] 下带；本
   *  seed 长度链抽样偏紧凑（级联长度乘子的 rng 连乘低段），cwr = 外泄补偿刻度
   *  〔cerasifera 回调轮同款杠杆——宽度涌现实测近严格 ∝ crownWidthRatio〕，两轮回调
   *  0.54→0.77→0.68 后涌现 ≈1.01 带〔探针记档几何模块头〕）。【冠幅比类 = 家族共性
   *  候选】锚值 =
   *  【梅花特有】（Spec 域 Inferred + 实测带内锚定） */
  crownWidthRatio: 0.68,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；圆头冠体中心中带参考系
   *  ——cerasifera 圆头同型带 0.56 同值：5.5m 级 + 中庸分枝位的冠心中带）。【工程
   *  设定无现实基准】 */
  crownCenterRatio: 0.56,
  /** 工程设定（同上；圆头-椭圆冠纵域中带参考系——cerasifera 0.68 同带：椭圆纵域
   *  微收 + 顶部圆化由 crownTopBias 微负 + 末级 upturn 微收共构）。【工程设定无
   *  现实基准】 */
  crownHeightRatio: 0.68,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用。slot-0 = 0.44
   *  （散布端）。【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** Spec §3 圆头-椭圆（NC「rounded to oval crown」+ 双问 B 圆头开张）——圆顶微平的
   *  密度场高度向微负偏置（cerasifera slot-0 同值 −0.04 同型）；几何侧顶圆化由姿态
   *  链末级微收承载。【梅花特有】（定性 Verified〔质性〕；幅度工程设定） */
  crownTopBias: -0.04,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6
   *  拓扑——**卡面预算承载**：皮面 25966 zigzag 加段档 + default 满布存活上限 6804
   *  卡 × 2 + 皮 = 39574 ≤ 家族 High 40000 的结构性保证，见模块头算术摘要；
   *  cerasifera/persica 同拓扑同数）。【结构计数类：槽间恒等；取 5 = 工程默认
   *  （Unknown 域 + 圆头开张读向带内 + 预算余量）】【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** Spec §3「枝条直立或斜展」（FRPS 直脚梅纲领句）+ 双问 B/C 大枝斜伸-开张宽缓弧
   *  ——**斜伸-开张中带 46–62°**（sophora 宽冠带内收一档：Erect 直立读向〔NC Habit
   *  词集〕与开张斜展的折衷；先端走势由 levels.upturn 圆头链承载——宽缓弧 = 挂点
   *  分级 + upturn 的连续弧，非折角〔折角归末级 zigzag 语言〕）。【梅花特有】
   *  （定性 Verified / 度数工程默认） */
  scaffoldAngleMin: 46,
  scaffoldAngleMax: 62,
  /** 干型 Unknown（Spec 无干形/挂高量化——单干工程口径族惯例）→ 挂高段**中庸
   *  0.42 + span 0.22**（挂点 0.42–0.64 沿干弧长；cerasifera 同带——中庸分枝位圆头
   *  冠；挂高段→实际首枝高/视觉冠底换算系数几何侧依赖，探针校准记档）。【梅花特有
   *  （干型 Unknown 记档 + 带内初值 + 换算系数探针校）】 */
  scaffoldAttachMin: 0.42,
  scaffoldAttachSpan: 0.22,
  /** 工程设定（DBH Unknown——Spec 无干径量化；5.5m 级小乔木瘦干读向取 0.50
   *  ——cerasifera 6m 同值，家族带内，Step 3 探针校）。【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.14, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** Spec §3 圆头-椭圆（rounded-oval 无强开张/强领导口径）——领导枝 **0.46**（中庸
   *  带：圆头顶由骨架链共构、领导不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；
   *  cerasifera 0.46 / persica 0.44 带中——**树高锚链承重位**：slot-0 涌现 5.5 ±2%
   *  的骨架侧杠杆之一，探针回推记档）。【梅花特有（定性 Verified 质性 + 幅度工程
   *  设定 + 探针回推）】 */
  leaderLengthRatio: 0.46,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级——末级 0.66 缓档保 zigzag
   *  细枝可辨粗度）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.66],
  /** 工程设定（branch_length_decay Unknown；末级枝长度链使 L4/L5 落 0.2–0.3/0.1–
   *  0.2m 带〔一年生枝真实量级〕——节间段长 2–5cm 带的长度侧前提，探针校）。
   *  【工程设定无现实基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（斜伸-开张骨架的通体收张）。工程设定（Spec 无锥度数值）。
   *  【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis/persica 满壳校准终值带起步——任务书指定）
  /** 叶幕密度无本资产独立读数（Spec 无冠透明度记载）→ **满壳双先例校准终值 0.90
   *  起步**（default 满布由壳带地板 0.98 独立承载，本字段作用于梯度带/内衬；疏密
   *  差异归槽 6/7 显式覆写 0.80/0.96）。【家族共性候选】（canopyDensity 类）基调
   *  = 密度先验（两先例终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；满壳双先例终值 0.46 厚壳带起步（default 花卡主布区
   *  = 冠壳层一年生枝 Spec §4 承重——壳带即花列主布区）。【家族共性候选】值 = 密度
   *  先验（两先例终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：满壳双先例终值带起步（中密芯层 + foliage 满冠的共用折衷）。
   *  【家族共性候选】值 = 密度先验（两先例终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死）；数值工程设定（家族量级按 5.5m 树高
   *  档缩放——cerasifera 6m 档 0.34 × ≈0.92）。【家族共性候选】值 = 工程设定
   *  （树高档缩放） */
  channelRadius: 0.31,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满壳相的冠内空隙表达——数量少（2，两先例终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域（0.30–0.50：**规则③实效档**——节位候选云贴枝梢网络更紧致〔簇半径
   *  0.06–0.09 vs 族默认 0.12–0.18〕，空腔域相应放大保Interior 剔卡实效〔探针
   *  校准——0.26–0.44 首版实测 voidRejects = 0 记档〕；slot-6/7 疏密覆写）。
   *  【家族共性候选】（半径域机制沿用）值 =【梅花特有（节位网络实效档 + 探针校）】 */
  voidRadiusMin: 0.3,
  voidRadiusMax: 0.5,
  /** 工程设定（空腔聚冠心、避冠壳——家族沿用；0.55 稍向心收紧同上实效记档）。
   *  【工程设定无现实基准】 */
  voidCenterBias: 0.55,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；梅花「簇位」= **腋生节位**
  // 簇：default = 花卡贴节位列布 + foliage = 叶卡满冠——同一簇位表/候选流，卡种与
  // 配比由 MUME_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：花沿一年生枝节位腋生列（FRPS 侧芽位结构 + 双问 A「one per
   *  node」）→ **clustersL5 = 3（L5 沿途外段两节 + 枝端一节的节位列拓扑**；L4 = 1
   *  （次级枝一节）。【结构计数类：槽间恒等】【簇位拓扑 = 梅花特有（腋生列读向
   *  Verified + 三节位工程展开）】 */
  clustersL5: 3,
  clustersL4: 1,
  /** 簇挂点 t 域下限：L5 **0.30**（沿途节位列起步早于族默认 0.44——节距 ≈ 枝长 ×
   *  0.35 ≈ 4–8cm，与真实节间 2–5cm 带同量级〔近帧节间段长读向判读项〕）；L4 0.40
   *  （族默认）。工程设定（节位列读向 + 段长带对齐）。【梅花特有（腋生列布局第三
   *  式的挂点域）】 */
  clusterInnerStartL5: 0.3,
  clusterInnerStartL4: 0.4,
  /** 簇半径 **0.06–0.09（≈ 卡半宽——卡贴节位**：persica「簇位即花位」同判的近无梗
   *  收紧档〔persica 0.11–0.17 贴枝档再收——梗 1–3mm vs 几无梗的布局分化〕；L4 簇
   *  ×1.15 承接更粗末级枝）。【簇半径比类 = 家族共性候选】绝对量级 =【梅花特有】
   *  （近无梗贴节位读向 + 5.5m 档） */
  clusterRadiusMinL5: 0.06,
  clusterRadiusSpanL5: 0.03,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.1–0.2m 下 cap
   *  0.055–0.11，簇半径由 cap 与域共定）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：**0.46**（**节列近邻档**——同枝节位本是 4–8cm 近邻
   *  〔族默认 0.50–0.52 会误杀同枝节位列〕，抑制目标收窄为拓扑共位〔父子/兄弟枝梢
   *  交叉处〕；**回调轮 0.34→0.46**：宽冠补偿后 kept 簇越 Low 档壳卡预算上限
   *  〔≤667——探针记档〕，密簇保险收；簇心距 ≥ 0.46×(ri+rj) ≈ 0.055–0.083m
   *  （同枝节距 4–8cm 临界带内——节位列保留与跨枝共位剔除的平衡位）；挂点 rng/
   *  卡 rng 无条件消费后丢弃，确定性不破）。【间距机制 = 家族共性候选】值 =
   *  【梅花特有（腋生节列近邻档 + Low 预算回调）】 */
  clusterMinSeparation: 0.46,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 6 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等
   *  ——rng 消费恒等的结构性保证，见模块头设计 ②；**节位密度档**：1134 节位 × 6
   *  候选 = 6804 候选池——满壳由存活地板 + 配比承载，worst-case 37630 ≤ 40000 的
   *  预算位〔vs 族默认 K=10：节位三列拓扑下 11340 候选 worst-case 45262 越家族行
   *  ——K 收 6 的结构性取舍记档〕）。【每簇叶量类 = 家族共性候选】绝对值 =
   *  【梅花特有（腋生三节位拓扑的预算折衷 + 实测待校）】 */
  clusterLeavesL5: 6,
  clusterLeavesL4: 6,
  /** 外壳偏置 0.44（满壳双先例终值同款——花卡沿簇壳偏置 = 节位花朝外的布点读向与
   *  foliage 满冠冠壳层的共用值；r̂ ∈ [0.56, 1] 宽域分布）。【家族共性候选】（壳
   *  偏置机制）值 = 密度先验（两先例终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2.5–5 cm（FRPS「宽2.5-5厘米」Verified）× ≈2 单叶工程映射（夏栎第一
   *  实例口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.05–0.10**（cerasifera 0.04–
   *  0.08 大半档、persica 0.04–0.07 大一档——真叶大于两先例读向）。default 零星叶
   *  与 foliage 满冠叶共用。【卡尺寸域类 = 家族共性候选】绝对量级 =【梅花特有】
   *  （真叶域 Verified × 家族映射） */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.05,
  /** 真叶长/宽独立域（长 4–8 / 宽 2.5–5 Verified）的**配对推断** L/W ≈ **1.6–1.8**
   *  （独立域配对相关假设记档 + FRPS「叶片卵形或椭圆形」谱位直读——**库内卵-椭圆
   *  端成员**〔vs persica 披针 3.0–4.3〕；3b 叶 SDF 长宽比谱位对账锚）。【长宽比
   *  域类 = 家族共性候选】值 =【梅花特有（Spec Verified 域配对直录）】 */
  leafAspectMin: 1.6,
  leafAspectSpan: 0.2,

  // 树皮近景微起伏（**第 19 皮语言灰绿平滑带**——Step 1 裁定 6：零皮孔横纹语 +
  // 平滑主态 → 几何侧 = 平滑缓变浅浮雕：低谐波 + 低游走〔长波缓变〕——vs 第 18 系
  // 横纹带 {3,6}/drift 10 的高游走短纹；基色灰绿 #8a8f83 / 光泽 / 小枝 polished
  // shiny green / 干基暗化由 3b 材质消费——profile 只留皮拓扑位）
  /** 平滑缓变浅浮雕锚定 0.011（两先例 0.012 略收——平滑主态近于平基底读向；主干
   *  基环 ≈0.15–0.19m〔5.5m 档〕→ 峰幅度 ≈1.7–2.1mm——近景微起伏可辨、中景剪影
   *  光滑）。亚视觉地板联动同先例：细枝管平滑发射，仅主干有效起伏。【幅度 ∝ 半径
   *  量级挂钩 = 家族共性候选】绝对值 =【梅花特有】（第 19 语言平滑档）槽间恒等
   *  （barkRelief 非形态差异维度——slot-0 定义、其余槽 spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.011,
    /** 低谐波 {3,5}（**平滑缓变**——k3/k5 宽缓起伏基频，无横纹带高频位；≤ 主干
     *  radial 14 的奈奎斯特域 7 留 2 档边际——家族同款边际纪律）。【谐波语言 =
     *  梅花特有（第 19 新语言——平滑缓变档）】 */
    harmonics: [3, 5],
    /** 轴向游走基率 **3 rad/m**（**低游走**——轴向去相关 ≈ 2π/3 ≈ 2.1m：平滑树皮
     *  起伏沿轴长波缓变，vs 第 18 横纹系 drift 10 的 0.63m 快速断裂〔横纹 = 高频
     *  轴向去相关〕——皮语言几何侧分征）。【游走机制 = 家族共性候选】速率值 =
     *  【梅花特有（第 19 语言低游走档）】 */
    drift: 3,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 5（14/2=7 ≥ 5+2 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值——两先例同拓扑）。工程设定（trunk_taper_ratio /
   *  basal_flare_ratio 均 Unknown——flare 沿家族常量，Step 3 微调归几何））。
   *  【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为梅花**斜伸-开张→圆头微收语言**：upturn [0.09,0.07,0.04,0.01,-0.02] 单调
   *  递减低正→微负链（大枝斜上〔L1–L2 正〕→ 中级平伸〔L3 近零〕→ 枝梢平展微收
   *  〔L4/L5 微负——圆头先端闭合〕——cerasifera 圆头同链）；wander 骨架级 0.07 顺直
   *  （宽缓弧——大枝非虬曲，FRPS 纲领）→ L3 0.16 → **末级 0.12 压低档**（zigzag
   *  交替折角为末级角度性格主体——随机游走压低使折角读向连贯〔coherent angular
   *  vs fuzzy random 的语言分征；wander 单调性在此让位于 zigzag 主体语言记档——
   *  vs cerasifera 末级 0.27/0.35〕）。**zigzag 段数承重**：L4 segs **8** / L5
   *  segs **6**（节间段长 2–5cm 带的拓扑位——段长 = 枝长/段数，实测主体落带〔L4
   *  均值 ≈3.9cm / L5 ≈3.2cm〕、旺枝尾部上延至 ≈7cm 容差记档——现实一年生枝长
   *  度分布右尾，探针实测见几何模块头）+ 末级径向 3/3 三边管（zigzag 加段的面数
   *  补偿——亚厘米径三边管 Mid 档先例语法的 High 上移，皮面 25966 预算承载见
   *  模块头）。各级数值工程设定（方向 Spec Verified〔FRPS 纲领句 + 双问分层
   *  读向〕）。【连续形态参数 = 梅花特有（斜伸-开张圆头链 + zigzag 末级档定档）】
   *  【radial/segs = 结构计数类：槽间恒等】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.07, upturn: 0.09 },
    { radial: 7, segs: 8, wander: 0.12, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.16, upturn: 0.04 },
    { radial: 3, segs: 8, wander: 0.12, upturn: 0.01 },
    { radial: 3, segs: 6, wander: 0.12, upturn: -0.02 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 1134，两先例同拓扑）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 直立窄端组合（009.3 语法复制）：**冠幅比域窄端个体**——Spec §3 冠幅比
 * 0.9–1.1 谱带窄端（0.9 下沿读向；圆头-椭圆变奏的直立卵圆端——NC Habit 词集 Erect
 * 读向载体〔「枝条直立或斜展」双读向的直立端〕）。组合：冠幅比降（0.50）+ 冠高比升
 * （0.76 直立纵域——全槽最高）+ 冠心升（0.62）+ 横展角收窄上举（40–54°）+ 挂高段
 * 上移收窄（0.52–0.66 span 0.14）+ 领导枝偏强（0.54——直立端；树高读向偏高与身份
 * 同向）+ crownTopBias 转正（0.06 顶密）+ upturn 链 ×~1.3（直立相——L5 仍微负保
 * 圆头语言）+ wander 收紧。upturn 分级结构不动（同种语言——窄端个体而非柱冠）。
 */
const MUME_SLOT1_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：直立端涌现偏高（upturn ×1.3 + 领导 0.54）→ 域下压回落 5.5 锚（探针
   *  回调——首版 5.4 涌现 5.63 越锚上带）。【梅花特有（锚回落回调）】 */
  heightDomain: [5.29, 0.4],
  /** 回调轮：0.50→0.73（两轮——首版涌现 0.595 低于下带，本 seed 长度链紧凑，
   *  cwr 补偿刻度；回调后 ≈1.00 带内〔窄端身份由冠高比 0.76 全槽最高 + 角上界收
   *  + 高挂段 + 领导 0.54 复合承载——cerasifera 回调轮同款记档：cwr 非窄端排序轴〕）。
   *  【梅花特有（实测回调锚定）】 */
  crownWidthRatio: 0.73,
  crownCenterRatio: 0.62,
  crownHeightRatio: 0.76,
  crownTopBias: 0.06,
  scaffoldAngleMin: 40,
  scaffoldAngleMax: 54,
  scaffoldAttachMin: 0.52,
  scaffoldAttachSpan: 0.14,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.54,
  /** 簇间距：0.44（宽冠补偿后 kept 越预算上限的回调——同 slot-0 杠杆）。 */
  clusterMinSeparation: 0.44,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.12 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.09 },
    { radial: 6, segs: 5, wander: 0.13, upturn: 0.06 },
    { radial: 3, segs: 8, wander: 0.1, upturn: 0.02 },
    { radial: 3, segs: 6, wander: 0.1, upturn: -0.02 },
  ],
};

/**
 * slot-2 开展宽端组合（009.3 语法复制）：**开张宽端**——Spec §3 冠幅比 0.9–1.1
 * 上段（圆头-椭圆变奏的开展端——NC Habit 词集 Vase/Spreading 读向 + 双问 B/C 大枝
 * 斜伸-开张的宽端个体）。组合：冠幅比升（0.60）+ 冠高比降（0.60 扁圆端）+ 冠心降
 * （0.52——冠最宽带下压）+ 横展角大（56–70° 开展端）+ 挂高段下移放宽（0.36 起
 * span 0.24——低位分枝的宽端）+ 首枝 rank 主导强（×1.26）+ crownTopBias 负
 * （−0.10 顶部圆化平展）。
 */
const MUME_SLOT2_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：开展扁圆端涌现偏矮（upturn 平展 + 挂高段下移）→ 域上抬回落 5.5 锚
   *  （探针回调——首版 5.4 涌现 5.13 偏低）。【梅花特有（锚回落回调）】 */
  heightDomain: [5.58, 0.4],
  /** 回调轮：0.60→0.49（两轮——首版涌现 1.217 越上带 1.1，本 seed 长度链丰沛；
   *  cwr 收窄刻度，回调后 ≈1.04 宽端设计位）。【梅花特有（实测回调锚定）】 */
  crownWidthRatio: 0.49,
  crownCenterRatio: 0.52,
  crownHeightRatio: 0.6,
  crownTopBias: -0.1,
  scaffoldAngleMin: 56,
  scaffoldAngleMax: 70,
  scaffoldAttachMin: 0.36,
  scaffoldAttachSpan: 0.24,
  scaffoldRankLength: [1.26, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.46,
  /** 簇间距回调（Low 档壳卡预算带内——首版宽冠 kept 730 越上限 667，回调后 ≈640
   *  探针记档；宽端簇网络散布，密簇保险收【梅花特有（预算回调）】） */
  clusterMinSeparation: 0.46,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §3 冠幅比株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）
 * + scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——首枝质量占比
 * ≈0.32，配 4 弱枝近均分 → 质心稳定指向首枝方位；榉 ×1.50 / 悬 ×1.62 / 栾 ×1.78 /
 * 国槐 ×1.72 / 两先例 ×1.72 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 冠幅比
 * 0.50 容纳域 + 角域贴标准微扩（48–64°）+ 挂高段贴标准。其余维度贴标准（偏冠 =
 * 方位维差异）。
 */
const MUME_SLOT3_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：偏冠端首版涌现 5.21 偏低 → 域上抬回落 5.5 锚（探针回调）。【梅花特有
   *  （锚回落回调）】 */
  heightDomain: [5.69, 0.4],
  /** 回调轮零动：0.50 首版涌现 0.952 即带内（本 seed 链丰沛——rank0 ×1.72 偏冠
   *  势差的外展补偿）。【梅花特有（带内锚定零回调记档）】 */
  crownWidthRatio: 0.5,
  crownCenterRatio: 0.58,
  asymmetry: 0.52,
  scaffoldAngleMin: 48,
  scaffoldAngleMax: 64,
  scaffoldAttachMin: 0.44,
  scaffoldAttachSpan: 0.22,
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.46,
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——4–10m 生产锚域宽的槽内展开）：
 * **小体量个体 ≈4.7m**（NC「15 to 20 feet」下沿 15ft ≈ 4.6m 读向——公园年轻/低维护
 * 个体量级；比 slot-0 5.5m 矮 0.8m）。组合：heightDomain 4.55–4.95（体量轴主体
 * ——**结构计数/rng 恒等不破**：连续形态参数非结构计数）+ 冠幅比贴标准（0.55——
 * 小体量宽冠读向微升）+ 冠心降（0.54 小树冠位偏低）+ 挂高段微降（0.38——幼相低位
 * 分枝）+ 领导枝偏强（0.50 小树直立相）。其余贴标准（小体量 = 尺度维差异非形态维）。
 */
const MUME_SLOT4_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  heightDomain: [4.72, 0.4],
  /** 回调轮：0.55→0.66（拓扑终版后 wh 回落 0.793 低于下带——cwr 补偿刻度；终值
   *  ≈0.95 带内）。【梅花特有（实测回调锚定）】 */
  crownWidthRatio: 0.66,
  crownCenterRatio: 0.54,
  scaffoldAttachMin: 0.38,
  leaderLengthRatio: 0.5,
  /** 簇间距：0.42（kept 越预算上限的回调——同 slot-0 杠杆）。 */
  clusterMinSeparation: 0.42,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈6.5m**（FRPS「高4-10米」
 * 域内上段——公园中高龄开放生长个体；比 slot-0 5.5m 高 1.0m、仍在生产锚内）。组合：
 * heightDomain 6.3–6.7 + 冠幅比贴标准（0.54）+ 冠高比微升（0.70 大树冠纵域舒展）
 * + 挂高段微升（0.46——高龄清干读向）+ 领导枝贴标准（0.46——大树顶由骨架链共构）。
 */
const MUME_SLOT5_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈6.5m（首版涌现 6.34 → 域微抬对齐 6.5 读向锚，探针回调）。 */
  heightDomain: [6.28, 0.4],
  /** 回调轮：0.54→0.72（多轮——高树 wh 响应低〔分母大〕+ 本 seed 长度链紧凑，
   *  cwr 补偿刻度上调；回调后 default ≈1.05 / foliage ≈1.09 双卡带内）。【梅花特有
   *  （实测回调锚定）】 */
  crownWidthRatio: 0.72,
  crownHeightRatio: 0.7,
  scaffoldAttachMin: 0.46,
  /** 簇间距回调（Low 档壳卡预算带内——大体量冠网络散布的密簇保险收，kept ≈640
   *  探针记档）。【梅花特有（预算回调）】 */
  clusterMinSeparation: 0.52,
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（满壳双先例 0.90 起步
 * 带）的疏端个体。**default 卡读向记档**：满壳花相身份跨槽稳定（壳带地板键控——
 * 冠面白覆盖不随本槽显著收缩），疏密差异落冠缘参差加深 / 内衬透度 / foliage 满冠
 * 通透感（疏端 = 冠缘缝隙读向个体——裸枝配比不变下簇间通透感增强）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.32–0.54）+ clusterMinSeparation ↑
 * （0.44 疏簇更散——节列近邻档的疏端放宽）+ clusterShellBias ↓（0.38 散布更宽）+
 * 领导枝弱（0.42——多枝共构开张端）+ 冠幅比 0.52。
 */
const MUME_SLOT6_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：疏端首版涌现 5.47 贴锚 → 微抬对齐 5.5（探针回调）。 */
  heightDomain: [5.9, 0.4],
  /** 回调轮：0.52→0.67（多轮——拓扑终版后 wh 回落 0.832 低于下带，cwr 补偿刻度；
   *  回调后 ≈0.94 带内）。【梅花特有（实测回调锚定）】 */
  crownWidthRatio: 0.67,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.36,
  voidRadiusMax: 0.6,
  clusterMinSeparation: 0.5,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.42,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（盛花最密实满壳个体
 * ——「开花特繁」园艺语读向；冠缘参差最小）。组合：canopyDensity 0.96（先例同款
 * 预算校准流程带：朴 0.93 / 樟 0.94 / 国槐 slot-7 0.96 / 两先例 slot-7 0.96 定档
 * ——结构性上限 35686（模块头）保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+
 * crownCoreStart ↑（0.14）+ coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓
 * （0.22–0.38）+ clusterMinSeparation ↓（0.30 节列密端——Low 档壳卡预算带内的
 * 密档上限）+ clusterShellBias ↑（0.50 簇更实）+ 冠幅/冠高比 0.56 / 0.72（团冠
 * 体量）+ 领导枝 0.44（团冠顶密带内——探针回调记档）。
 */
const MUME_SLOT7_PROFILE: MumeShapeProfile = {
  ...MUME_SLOT0_PROFILE,
  /** 体量域：密端首版涌现 5.32 偏低 → 域上抬回落 5.5 锚（探针回调）。 */
  heightDomain: [5.78, 0.4],
  /** 回调轮：0.56→0.60（两轮——cwr 补偿刻度；回调后 ≈0.99 带内）。 */
  crownWidthRatio: 0.6,
  crownHeightRatio: 0.72,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.26,
  voidRadiusMax: 0.44,
  /** 簇间距密端（Low 档壳卡预算带内的密档上限——回调 0.30→0.42，kept ≈650 探针
   *  记档；密簇读向由 canopyDensity/壳带承载）。 */
  clusterMinSeparation: 0.42,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.44,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 直立窄端 / 开展宽端 /
 * 偏冠 / 小体量 / 大体量 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；
 * 梅花沿 Spec §3 幅度轴展开：**冠幅比 0.9–1.1 谱带两端**（slot-1 窄端〔Erect 直立
 * 读向〕/ slot-2 开展宽端〔Vase/开张读向〕）/ **圆头-椭圆变奏**（slot-0 圆头锚点 /
 * slot-1 直立卵圆 / slot-2 扁圆开展）/ **偏冠端**（slot-3）/ **体量档轴两端**
 * （slot-4 小体量 ≈4.7m〔NC 15ft 下沿〕/ slot-5 大体量 ≈6.5m〔FRPS 4–10m 上段〕
 * ——4–10m 生产锚域宽的本资产差异轴）/ **疏密端**（slot-6/7——密度先验带两端；
 * default 卡满壳花相身份跨槽稳定〔壳带地板〕，疏密落冠缘/内衬/foliage 通透感）。
 * slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类字段（trunk/levels
 * radial/segs、childPlan、簇位数〔L5 三节位列〕、每簇卡候选 K、voidCount、
 * scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**（皮面数恒等
 * 22078 与 rng 消费次数恒等的结构性保证）；barkRelief/zigzag 档/花卡语言
 * （MUME_FLOWER_CARD）/双卡人口表（MUME_CARD_POPULATIONS）槽间槽外恒等（种级
 * 身份，不随槽展开）；**heightDomain 为连续形态参数（体量轴）——slot-4/5 显式覆写、
 * 其余 spread 继承**。morphSeed 路由见 assets/asset_tree_mume.asset（Step 3a 交付）。
 */
export const MUME_SHAPE_PROFILES: MumeShapeProfile[] = [
  MUME_SLOT0_PROFILE,
  MUME_SLOT1_PROFILE,
  MUME_SLOT2_PROFILE,
  MUME_SLOT3_PROFILE,
  MUME_SLOT4_PROFILE,
  MUME_SLOT5_PROFILE,
  MUME_SLOT6_PROFILE,
  MUME_SLOT7_PROFILE,
];
