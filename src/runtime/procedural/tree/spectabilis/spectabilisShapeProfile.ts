/**
 * runtime/procedural/tree/spectabilis/spectabilisShapeProfile —— 海棠花 shapeProfile 数值面
 * （T013.5 Step 2，阔叶家族契约**第十八实例化**——**花木族第五成员·苹果属首例 +
 * 团簇卡方法复制第二消费者〔伞房聚簇——yedoensis 团簇结构复制 + 参数改写〕+ 花叶同放
 * 混布双卡（cerasifera 型）第二例 + heightDomain 逐槽体量域机制复制第二例〔mume 首例〕
 * + 皮第 19 语言同系变体〔灰褐平滑——去绿偏〕**；方法复制自梅花 T013.4 通路 ../mume/
 * mumeShapeProfile〔heightDomain 逐槽机制 + 双卡人口组语法最近先例——本资产骨架/皮
 * 面直接模板〕+ 东京樱花 T013.1〔团簇卡语言结构——花簇卡复制源〕+ 紫叶李 T013.2
 * 〔default/blossom 卡位语义 + 逐簇混布壳——花叶同放型镜像第二例〕）。
 *
 * 职责：海棠花（*Malus spectabilis* (Ait.) Borkh.〔FRPS 36:385 条目 10——异名 *Pyrus
 * spectabilis* / *Malus microcarpa* var. *spectabilis*；FOC Vol.9 现口径同；「日本海棠」
 * 误导俗名不消费〕，蔷薇科苹果属落叶小乔木——**长季绿叶满冠 = default 卡身份 + 花季
 * 花叶同放粉白混布 = blossom 卡〔蕾粉开白双色 + 顶生伞房聚簇 4–6 朵 + 长梗 2–3cm
 * 斜展疏松〕**）枝干/冠层/双卡人口的形态参数**数值面**——类型契约 = 阔叶家族契约
 * ../broadleaf/broadleafShapeProfile（BroadleafShapeProfile，零修改第十八实例化——
 * 013.1 Step 1 裁定 Family 复用；字段语义、【家族共性候选】标注、T009.3 消费语义与
 * 槽间恒等纪律见家族文件）。**十七先例的数值是证据不是家族真理**，本文件全部数值
 * 依据 docs/research/spectabilis-reference.md（Spec Version 1.0——主代理采样终审
 * 零修正 2026-10-03；生产以「消费摘要」区为准，承重数值下钻 §2 硬数值表）海棠花
 * 自己的现实事实重定；下方逐字段标注三标注之一：【家族共性候选】（沿家族默认）/
 * 【海棠花特有】（本资产新证据）/【工程设定无现实基准】（不编造现实依据）。
 * **本文件在 BroadleafShapeProfile 之外镜像先例新增两组资产侧参数**
 * （SpectabilisFlowerClusterCard / SpectabilisCardPopulation + 逐槽 heightDomain 字段
 * 〔SpectabilisShapeProfile 子类型〕）——花卡语言与树高域为资产侧语言位：家族契约
 * 无对应字段（013.1 先例语法），profile 单一数据源承载两套卡人口 + 逐槽体量域。
 * 边界：海棠花资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_spectabilis.asset，Step 3a 交付）；比率字段以
 * totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–8 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**花叶同放型（cerasifera 型）复制第二例**）：profile 为单一
 *   数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），卡人口参数
 *   两套：**default = 长季绿叶满冠相**（叶卡 only、零花卡、零裸枝、无壳带地板——
 *   yedoensis/cerasifera foliage 同型 {0, 1, 0, 无地板}：满冠由 canopyDensity 0.90
 *   密度场承载〔yedoensis/persica/mume 满冠带直承〕）；**blossom = 花季花叶同放
 *   混布相**（花簇卡 0.60 + 幼叶卡 0.35 + 裸枝 0.05、**无壳带满壳地板**〔中档混布
 *   相——花叶同放非满壳型，配比阈值承载〕——cerasifera blossom 先验 0.55/0.40/0.05
 *   + **大花修正** flower 0.55→0.60：花径 4–5cm 族内最大档的覆盖上探倾向；blossom
 *   幼叶卡 = 嫩绿端〔照片三读纯绿——无键控红端，新叶红褐否定性直承〕，与 default
 *   成叶共用叶卡域）。远景 canopy 快颤两档取叶档（default 零花卡——cerasifera 镜像
 *   转录同型第二例）；干/骨架几何双卡共享（第 19 皮语言两卡同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，模块级
 *    承诺，yedoensis/cerasifera/persica/mume 同法直接复制）：
 *   ① 骨架/干/簇位生成**不读 preset**——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的参数面保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡间恒等**
 *      ——K 不进双卡人口表 = 恒等的结构性保证）；每候选固定消费 8 次（簇内位形 φ 1 +
 *      球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *      ——消费次数与 preset 无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：卡种角色（花簇卡/幼叶卡/裸枝
 *      vs 绿叶卡）= 候选中心确定性散列 + 卡人口配比阈值（koelreuteria 花果零 rng 账目
 *      法的双卡推广——四先例同法）；卡尺寸域按 (preset 无关, 角色) 键控映射（花簇卡
 *      域 vs 叶卡域——同一尺寸抽样 u 的值域改写，消费数不变）；两卡壳带地板全 0
 *      （default 满冠无地板同 yedoensis foliage / blossom 混布相无地板——密度场原值
 *      直行，无键控抬升分支）。
 *   ⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等；参数面自检（本文件配套测试）
 *      锁：双卡人口表 schema 封闭（无每卡计数字段）+ K 槽间恒等。
 *
 * ■ 花簇卡语言（裁定 2——**团簇卡复制第二消费者 + 参数改写，不立新卡型**）：几何
 *   1 卡 = **1 个顶生伞房聚簇（近伞形 4–6 朵）**——FRPS「花序近伞形，有花4-6朵」＝
 *   FOC「Corymb subumbel-like, 4–6 cm in diam., 4–6-flowered」＝ Bean's 三源同构
 *   （yedoensis 伞形总状团簇卡方法复制——同为短轴聚簇，伞房 vs 伞形几何差异弱，
 *   参数化承载 D36 判据过）。**参数面改写三件**：朵数带 4–6（vs 樱 3–6 主锚 3–4）
 *   + 簇径大花档（花径 4–5cm 族内最大档主导——卡宽 0.22–0.30 vs 樱 0.16–0.24
 *   大一档）+ **长梗斜展疏松聚簇**（花梗 2–3cm「等长梗基点辐射球冠面展开、簇成员
 *   松散孔隙大」——vs 樱花密团；「下垂」不成立：下垂为垂丝海棠专属〔halliana 原句
 *   反证〕，朵姿 = 斜展多向——朵位布点/瓣形/蕾粉→开白双色/蕊盘黄/萼宿存归
 *   spectabilisMaterials SDF 层〔3b 并行交付〕）。**簇位拓扑 = 顶生聚簇语义**：
 *   花序顶生枝端（照片「terminal」读向 + 伞房结构义）→ clustersL5 = 2（枝端一簇
 *   + 外段近端一簇候选——**枝端簇倒序先生成优先保留**，近端簇在同枝短梢上由簇级
 *   距离抑制让位：顶生聚簇读向的确定性实现）/ clustersL4 = 1（次级枝近端一位）；
 *   clusterInnerStartL5 **0.62**（枝端聚簇档——vs yedoensis 0.44 全长散布 / mume
 *   0.30 节位列：挂点域上收使簇位聚枝端）。
 *
 * ■ 萼蕊弱表达位（裁定 3——SDF 域层 + 亚像素可见性预期记档）：萼宿存（苹果属身份点
 *   Verified 双源——vs 李属萼脱落）+ 蕊 20–25 瓣半长 = 材质 SDF 域层弱表达（mume
 *   亚像素纪律直接沿用：像素级 0.0x% 预期不构成缺陷判据，材质测试锁 SDF 域存在性）。
 *
 * ■ 花账目 Constraints（裁定 4——三判据账目法留痕）：
 *   **花：建账中档偏上混布**（①显著性中强——华北华东著名春花标志〔FRPS 身份句 +
 *   Bean's profusely〕②主语境覆盖——blossom 卡即花季身份卡③库内独有——大花径疏松
 *   聚簇 + 蕾粉开白双色 + 萼宿存苹果属首例三重新面）；混布配比 = cerasifera blossom
 *   先验带起步（花 0.50–0.65 / 幼叶 0.30–0.40 / 裸枝小档）+ 大花修正倾向（0.60/
 *   0.35/0.05）；M25 花覆盖带初值 [0.50, 0.70] → **实测重标 [0.75, 0.90] 族内白系标准带**（2026-10-03
 *   主代理裁定；cerasifera [0.40,0.60] 参照系错误记档
 *   一档——4–5cm 大花径主导，3c 实测回调记档）。
 *   **果：不建模（零果字段，族内第五例）**——①显著性否（Bean's「in fruit it is
 *   far less ornamental」园艺权威直接否定句承重 + 观赏果量无量化〔果期帧中等
 *   Inferred〕）②时窗错位（果期 8–9 月 vs 花季春 + 季节诚实性成本：果需第三卡
 *   承载——默认卡全年挂果不成立）③无独有性（黄 2cm 梨果 vs koe 果串先例已有果器官
 *   读向）。
 *
 * ■ 新叶红褐时相（裁定 5——否定性直承不建模）：零文字记载 + 照片三读纯绿——blossom
 *   幼叶卡 = 嫩绿端（无键控红端，与 default 成叶共用叶卡域；色相区分归材质 preset
 *   键控色档表〔3b〕）。
 *
 * ■ 第 19 皮语言（裁定 7——**同系变体不立第 20**）：三志书零树皮句文字缺口 + 照片
 *   弱读灰-灰褐较光滑**不承重**——弱证据不立新语言号（语言号承重纪律）；工程口径 =
 *   **第 19 平滑机制同型**（零皮孔横纹语 + 平滑主态 → 几何侧平滑缓变浅浮雕——
 *   mume 同款 0.011/{3,5}/drift 3：低谐波 + 低游走〔轴向去相关 ≈2.1m 长波缓变〕）
 *   + 基色灰褐端（去绿偏 0x8d8a85——vs mume 灰绿 0x8a8f83）+ **小枝老时红褐-紫褐
 *   三源 Verified 进小枝色**（近景身份点——vs mume 小枝光泽绿读向对照；归 3b 材质）
 *   ——【工程设定无现实基准】标注（干皮色弱证据工程定档）。
 *
 * ■ 冠形与体量（裁定 + Spec §3）：**树高生产锚 5–8 m（上限 8m 三源承重），slot-0
 *   目标 ≈6.0 m**（「高可达8米」上限内公园典型中值——Bean's small tree 语境；**材质
 *   树高锚 6.0 预定〔×1/6.0 写死，3b〕对账：涌现须落 6.0 ±2%**，heightDomain 机制
 *   承载〔mume 首例复制第二例——树高锚前置一次锚准〕；5–8m 域宽 → **体量档差异轴**：
 *   slot-4 小体量端 ≈5.0 m / slot-5 大体量端 ≈7.2 m〔域内公园中高龄端〕）；**宽圆-
 *   不规则开张冠**（照片双问承重——幅比宽≈高：**冠幅比生产锚 [0.9, 1.1]（mume
 *   同带）**）；枝姿 = **斜伸-开张、梢端略上翘（vase-to-spreading）、无下垂**（双问
 *   30–60° 带中带角域 + 末级 upturn 低正链承载——vs mume 圆头闭合微负链：梢端上翘
 *   为苹果属大枝层读向）；单干工程口径（干型 Unknown——族惯例）。**西府海棠共享骨架
 *   评估记档（裁定 8）**：形态域高度重叠 → 013.6 走标准族内方法复制路径，不立共享
 *   机制（D36 分裂判据：参数位可承载）。
 *
 * ■ 密度初值先验（任务书指定——阔叶族级基建无〔同 013.1–013.4 重轨〕，从满冠带
 *   校准终值起步记档）：canopyDensity 0.90 / crownShellStart 0.46 / crownCoreStart
 *   0.12 / coreDensityFloor 0.10 / clusterShellBias 0.44（yedoensis/persica/mume
 *   满冠带直承——default 绿叶满冠 ≈ 三先例 foliage 满冠同型）；两卡均无壳带地板
 *   （default 满冠无地板同 yedoensis foliage / blossom 混布相无地板——cerasifera
 *   blossom 同判）。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/spectabilisShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = **810**（**顶生聚簇拓扑**——L5 枝端一簇〔倒序优先
 *   保留〕+ 外段近端一簇候选〔同枝短梢由簇级距离抑制让位〕；L4 次级枝近端一位）；
 *   卡候选 = 810 × K(=10) = **8100**（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×5×2 + L5 324×4×3×2 = **22402**（L4 五径五段 + L5 四径三段
 *          ——皮面中带档：大花卡预算让位〔花簇卡 0.20–0.26 大一档〕的平衡取档）；
 *   High 总面结构性上限 = 皮 22402 + 卡候选 8100×2 = **38602 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——blossom 卡混布档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（海棠果黄
 *   2cm 宿存萼梨果 8–9 月——三判据全否，零果字段，见花账目 Constraints）；蕾粉→开白
 *   双色时相/朵级卵形带爪瓣/蕊盘黄 20–25 瓣半长/萼宿存三角卵形白绒毛/苞片早落
 *   （Verified——花簇卡 SDF 内部，归材质 3b）；紧贴细锯齿单级细载波/椭圆-长椭圆逐叶
 *   变奏/两面色差/背光透射/幼叶疏生短柔毛（归材质 3b）；小枝红褐-紫褐/干基灰褐暗化/
 *   光泽档（归材质 3b——第 19 语言色主体在材质层）；芳香（无源）；新叶红褐（否定性
 *   ——零字段）；照水类垂丝/西府杂交/北美品种群/重瓣 var. riversii·albiplena（口径
 *   排除域外——不进 8 槽）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.5 待裁决位 1 裁定——**花叶同放型（cerasifera 型）复制第二例**：
 *  default = 长季绿叶满冠相 / blossom = 花季花叶同放混布相；命名 cerasifera 同 id） */
export type SpectabilisPresetId = 'default' | 'blossom';

/**
 * 花簇卡语言参数组（blossom 卡人口的结构/尺度锚——**团簇卡方法复制第二消费者 +
 * 参数改写**〔yedoensis 团簇结构复制——伞房聚簇参数化承载，不立新卡型〕；几何 1 卡
 * = 1 个顶生伞房聚簇〔近伞形 4–6 朵〕，朵数/瓣形/蕾-花双色/蕊盘/萼宿存的 SDF 绘制归
 * spectabilisMaterials，几何按 cardWidth×(1/cardWidthLengthRatio) 建四边形。全部
 * 【海棠花特有】——家族契约无花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份
 * 恒定）。数值依据 Spec §4 花器官组（identity 承重②）。
 */
export interface SpectabilisFlowerClusterCard {
  /** 卡内花朵数域下限（伞房聚簇朵数）。FRPS「花序近伞形，有花4-6朵」＝ FOC
   *  "4–6-flowered"＝ Bean's "a 4–6-flowered corymb" **三源同构原句**——任务书 4–8
   *  假设修正为原句 4–6。域 [blossomsMin, blossomsMin+blossomsSpan]。【海棠花特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：4+2 = 域 4–6（Verified 域直录——vs yedoensis 3–6 主锚 3–4
   *  朵数上延一档；确定性散列分布的实现归几何/材质侧）。【海棠花特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「花直径4-5厘米」＝ FOC/Bean's 同构——**族内大花端**
   *  （> 四先例全档：yedoensis/persica 2.5–3.5 / cerasifera/mume 2–2.5）。SDF 朵径
   *  比与卡宽的换算锚。【海棠花特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.04–0.045 m（Verified 域直录）。【海棠花特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗长2-3厘米，被柔毛」原句承重——**族内长梗端**
   *  （vs mume 1–3mm 近无梗 / persica 几无梗 / cerasifera 1–2.2cm 悬垂）；**朵姿 =
   *  斜展多向（照片双问；无下垂语——halliana「下垂」专属反证）**：3b SDF 朵位布点
   *  的换算锚（等长梗基点辐射球冠面——簇内孔隙大的疏松聚簇 vs 樱密团）。【海棠花
   *  特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.02–0.03 m（Verified 域直录）。【海棠花特有】 */
  pedicelLengthSpan: number;
  /** 花簇卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：
   *  真簇展幅 = 花序径 4–6cm〔FOC〕+ 花外缘 ≈ 8–11cm、4–6 朵斜展布点展幅至
   *  ~11–15cm × ≈2 卡映射（yedoensis 同法推导——簇 SDF 满幅绘多朵 + 疏松聚簇
   *  孔隙余量）⇒ 卡宽 0.20–0.26（**簇径大花档**——花径 4–5 主导，vs yedoensis
   *  0.16–0.24 / cerasifera 0.10–0.16 上探一档；探针回调：首版 0.22–0.30 的卡尖
   *  上伸使 blossom 涌现树高越材质锚上带 → 收上沿一档，簇径档身份不变）。
   *  【海棠花特有（真花径/花序径/梗长锚 Verified + 映射系数工程设定 + 锚回调）】 */
  cardWidthMin: number;
  /** 花簇卡宽域跨度：0.20–0.26 m（见 cardWidthMin 推导——**卡宽中值 0.23**）。
   *  【海棠花特有】 */
  cardWidthSpan: number;
  /** 花簇卡宽/长比**冻结 0.85**（伞房聚簇近径向对称——等长梗辐射布点各向同性读向；
   *  四先例冻结同值同语法；卡长/宽 aspect = 1/0.85 ≈ 1.1765 恒定。**材质-几何冻结
   *  接口**——尺寸抖动仅缩放不改比例）。【海棠花特有（冻结接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间恒等且卡间恒等——双卡 rng
 * 消费恒等的结构性保证，见模块头设计 ②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface SpectabilisCardPopulation {
  /** 冠面花簇卡配比（卡种角色阈值——确定性散列下冠面候选划归花簇卡的比例上限读向）。
   *  blossom = 0.60：**工程设定**（任务书混布初值带 0.50–0.65 + **大花修正倾向**
   *  〔花径 4–5cm 族内最大档的覆盖上探——cerasifera blossom 0.55 起步上修〕；M25
   *  花覆盖带 [0.75, 0.90] 承载〔2026-10-03 重标终值〕）；default = 0（长季绿叶相**零花卡**——结构性零
   *  消费）。【海棠花特有（工程设定 + Spec 花叶比读数推导 + 大花修正）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 1：**工程设定**（绿叶满冠——yedoensis/cerasifera
   *  foliage 同型 {0,1,0}：满冠由 canopyDensity 0.90 密度场承载，无壳带地板）；
   *  blossom = 0.35：**工程设定**（任务书幼叶初值带 0.30–0.40 中值——**幼叶卡
   *  语义**：花季嫩叶同放纯绿端〔照片双问承重〕，与 default 成叶共用叶卡域，色相
   *  区分归材质 preset 键控色档）。【海棠花特有（工程设定 + Spec 双问读数推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0 / blossom = 0.05：
   *  **工程设定**（default 满冠零裸枝——三先例 foliage 同型；blossom 混布相 =
   *  cerasifera 0.05 同值——「花间见叶」读向下小档）。【海棠花特有（工程设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。两卡全 0：**工程设定**（default 满冠无地板——同
   *  yedoensis/cerasifera/mume foliage {floor 0} 满冠由密度场承载；blossom 无满壳
   *  地板——**混布相**〔花叶同放非满壳型，花/叶配比由阈值承载、密度场原值直行〕
   *  ——cerasifera blossom 同判）。【海棠花特有（工程设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface SpectabilisPresetPopulations {
  default: SpectabilisCardPopulation;
  blossom: SpectabilisCardPopulation;
}

/** 花簇卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const SPECTABILIS_FLOWER_CLUSTER_CARD: SpectabilisFlowerClusterCard = {
  blossomsMin: 4,
  blossomsSpan: 2,
  blossomDiameterMin: 0.04,
  blossomDiameterSpan: 0.005,
  pedicelLengthMin: 0.02,
  pedicelLengthSpan: 0.01,
  cardWidthMin: 0.2,
  cardWidthSpan: 0.06,
  cardWidthLengthRatio: 0.85,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，卡相
 * 身份跨槽稳定）。冠面配比三分量：default = 0 + 1 + 0 = 1（长季绿叶满冠相——叶卡
 * only，零花卡零裸枝）；blossom = 0.60 + 0.35 + 0.05 = 1（花季花叶同放混布相——
 * 任务书初值带 0.50–0.65 / 0.30–0.40 + 大花修正 / cerasifera 裸枝小档同值）。
 */
export const SPECTABILIS_CARD_POPULATIONS: SpectabilisPresetPopulations = {
  default: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
  blossom: {
    flowerFraction: 0.6,
    leafFraction: 0.35,
    bareFraction: 0.05,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 花覆盖像素目标带（blossom 卡 Step 3c 像素量化校准锚——**工程设定**：任务书
 * 工程初值 [0.50, 0.70] 直承（cerasifera [0.40, 0.60] 上探一档）；**3c 实测 85.3% 越
 * 带 → 2026-10-03 主代理裁定重标 [0.75, 0.90] = 族内白系标准带**（013.1/013.4 白覆盖
 * 带同带；白系口径三点聚 yedoensis 88.0 / mume 84.8 / spectabilis 85.3——初值误把
 * cerasifera 退化口径读数 41.7 当基准上探，且 85.3 = 大花卡面积 × 人口配比 0.60/0.35
 * 的必然像素后果〔卡面积账闭合 ≈85.7〕非密度异常——花叶同放型带与口径须成对标定
 * 归族门复核项）；实测偏差回调
 * SPECTABILIS_CARD_POPULATIONS.blossom 配比。
 */
export const SPECTABILIS_M25_FLOWER_COVERAGE_BAND: readonly [number, number] = [0.75, 0.9];

/**
 * 海棠花 shapeProfile 子类型：BroadleafShapeProfile + 逐槽树高域（资产侧扩展字段——
 * **mume heightDomain 机制复制第二例**：家族契约无树高字段〔树高本体由几何侧
 * totalHeight 常量承载的族先例语法〕，本资产以**体量档差异轴**（slot-4 小体量
 * ≈5.0m / slot-5 大体量 ≈7.2m——5–8m 生产锚域宽的槽内展开）引入逐槽 heightDomain:
 * [min, span]（形态参数域 = min + rng×span，rng 消费 1 次不随槽变——结构/rng 恒等
 * 纪律不破；连续形态参数非结构计数）。槽间不进 BroadleafShapeProfile 契约（资产侧
 * 语言位，mume 先例语法）。
 */
export interface SpectabilisShapeProfile extends BroadleafShapeProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧 totalHeight = min + rng()×span；
   * slot-0 锚 ≈6.0m（**材质树高锚 6.0 对账——6.0 ±2% 涌现带**，Geometry/Structure
   * 测试锁；探针回调记档见各槽注释）。【海棠花特有（体量档差异轴——5–8m 三源承重域
   * 的槽内展开；FRPS 8m 上限内公园典型中值 slot-0 锚 + slot-4 ≈5.0 / slot-5 ≈7.2）】 */
  heightDomain: readonly [number, number];
}

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 5–8 m 三源承重，
 * slot-0 目标 ≈6.0 m**〔「高可达8米」上限内公园典型中值——Bean's small tree 语境；
 * **材质树高锚 6.0 预定对账**：涌现带 6.0 ±2% 由几何/测试锁定；比 cerasifera ≈6.0
 * 同档、比 mume ≈5.5 高半档、比 yedoensis ≈9.3 矮两档〕；绝对量按 6.0m 中值校准）、
 * **宽圆-不规则开张冠**（中庸分枝位 + 大枝斜伸-开张 + **梢端略上翘**〔vase-to-
 * spreading 双问承重——末级 upturn 低正链，vs mume 圆头闭合微负〕+ 中庸领导 + 散布
 * 方位）、**双卡分源**（default = 绿叶满冠〔叶卡 only 无地板〕；blossom = 花簇卡 +
 * 幼叶卡混布〔0.60/0.35/0.05 无地板〕——卡人口见 SPECTABILIS_CARD_POPULATIONS，
 * 骨架/密度场共享）、**顶生聚簇拓扑**（L5 枝端一簇优先 + 外段近端候选 + L4 近端
 * 一位——伞房花序顶生枝端）、灰褐平滑树皮（第 19 语言同系变体几何侧平滑缓变浅浮雕）。
 * T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn + 领导枝链涌现，不由
 * crownCenterRatio；宽圆剪影由骨架侧驱动链（中角域 + 梢端上翘链 + 中庸挂高段）涌现。
 * 结构计数类（trunk/levels radial/segs、childPlan、簇位数〔**顶生聚簇拓扑**〕、每簇
 * 卡候选 K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域槽间不动（叶身份
 * ——default 成叶与 blossom 幼叶共用域）；花簇卡语言/卡人口表槽外恒定（种级身份）。
 */
export const SPECTABILIS_SLOT0_PROFILE: SpectabilisShapeProfile = {
  // ── 体量域（资产侧差异轴载体——mume 机制复制第二例）──
  /** slot-0 锚 ≈6.0m（「高可达8米」上限内公园典型中值——材质树高锚 6.0 预定
   *  〔×1/6.0〕对账：涌现带 6.0 ±2% 由几何/测试锁定；5–8m 生产锚三源承重；探针
   *  回调记档见几何模块头）。【海棠花特有（体量域槽内展开——Spec 上限三源 +
   *  公园典型中值 Inferred 锚）】 */
  heightDomain: [6.28, 0.36],

  // 冠形
  /** Spec §3：冠幅/树比 **0.9–1.1 宽≈高**（照片双问「宽圆-不规则开张、宽≈高」承重
   *  ——mume 同带）。0.68（**探针回调轮记档见几何模块头**：cwr = 外泄补偿刻度
   *  〔cerasifera/mume 回调轮同款杠杆——宽度涌现实测近严格 ∝ crownWidthRatio〕，
   *  大花簇卡 0.20–0.26 的卡面外泄档校准；涌现 w/h 双卡带 ⊂ [0.9, 1.1] 由
   *  ShapeSlots 测试锁）。【冠幅比类 = 家族共性候选】锚值 =【海棠花特有（Spec 域
   *  Inferred + 实测带内锚定）】 */
  crownWidthRatio: 0.68,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；宽圆冠体中心中带参考系
   *  ——cerasifera/mume 圆头同型带 0.56 同值：6m 级 + 中庸分枝位的冠心中带）。
   *  【工程设定无现实基准】 */
  crownCenterRatio: 0.56,
  /** 工程设定（同上；宽圆-开张冠纵域中带参考系——cerasifera 0.68 同带：顶部圆化由
   *  crownTopBias 微负 + 末级 upturn 低正共构）。【工程设定无现实基准】 */
  crownHeightRatio: 0.68,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用。slot-0 = 0.44
   *  （散布端）。【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** Spec §3 宽圆-不规则开张（照片双问 broad rounded）——圆顶微平的密度场高度向
   *  微负偏置（cerasifera/mume slot-0 同值 −0.04 同型）；几何侧顶圆化由末级 upturn
   *  低正（梢端上翘）+ crownTopBias 共构。【海棠花特有】（定性 Verified〔质性〕；
   *  幅度工程设定） */
  crownTopBias: -0.04,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6
   *  拓扑——**卡面预算承载**：皮面 23022 中带档 + blossom 混布存活上限 8100 卡 × 2
   *  + 皮 = 39222 ≤ 家族 High 40000 的结构性保证，见模块头算术摘要；四花木先例
   *  同拓扑同数）。【结构计数类：槽间恒等；取 5 = 工程默认（Unknown 域 + 开张读向
   *  带内 + 预算余量）】【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** Spec §3 枝姿「主枝斜伸-开张 30–60°、梢端略上翘（vase-to-spreading）、无下垂」
   *  （照片双问承重）——**斜伸-开张中带 44–60°**（双问 30–60° 域中带；先端上翘由
   *  levels.upturn 末级低正链承载〔vs mume 圆头闭合微负链——苹果属大枝梢端上翘
   *  读向〕）。【海棠花特有】（定性 Verified / 度数工程默认——双问带内中值） */
  scaffoldAngleMin: 44,
  scaffoldAngleMax: 60,
  /** 干型 Unknown（Spec 无干形/挂高量化——单干工程口径族惯例）→ 挂高段**中庸
   *  0.42 + span 0.22**（挂点 0.42–0.64 沿干弧长；cerasifera/mume 同带——中庸
   *  分枝位宽圆冠；挂高段→实际首枝高/视觉冠底换算系数几何侧依赖，探针校准记档）。
   *  【海棠花特有（干型 Unknown 记档 + 带内初值 + 换算系数探针校）】 */
  scaffoldAttachMin: 0.42,
  scaffoldAttachSpan: 0.22,
  /** 工程设定（DBH Unknown——Spec 无干径量化；6m 级小乔木瘦干读向取 0.50
   *  ——cerasifera 6m 同值，家族带内，Step 3 探针校）。【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.14, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** Spec §3 宽圆-开张（broad rounded 无强开张/强领导口径——vs yedoensis 伞形弱
   *  领导）——领导枝 **0.46**（中庸带：宽圆顶由骨架链共构、领导不翻转树顶〔T009.3
   *  弱领导翻转警示的安全带内〕；cerasifera/mume 0.46 同值带中——**树高锚链承重
   *  位**：slot-0 涌现 6.0 ±2% 的骨架侧杠杆之一，探针回推记档）。【海棠花特有
   *  （定性 Verified 质性 + 幅度工程设定 + 探针回推）】 */
  leaderLengthRatio: 0.46,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级——末级 0.66 缓档保聚簇枝端
   *  可辨粗度）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.66],
  /** 工程设定（branch_length_decay Unknown；末级枝长度链使 L4/L5 落 0.25/0.15m 带
   *  〔一年生枝量级——顶生聚簇的挂簇位前提〕，探针校）。【工程设定无现实基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（斜伸-开张骨架的通体收张）。工程设定（Spec 无锥度数值）。
   *  【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis/persica/mume 满冠带校准终值直承——任务书指定）
  /** 叶幕密度无本资产独立读数（Spec 无冠透明度记载）→ **满冠带三先例校准终值
   *  0.90 起步**（default 满冠由密度场承载〔无地板〕；blossom 混布同场——花/叶
   *  配比由人口阈值独立承载，密度场不叠加花覆盖目标；疏密差异归槽 6/7 显式覆写
   *  0.80/0.96）。【家族共性候选】（canopyDensity 类）基调 = 密度先验（三先例
   *  终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；满冠带三先例终值 0.46 厚壳带起步（blossom 花簇卡
   *  主布区 = 冠壳层一年生枝端〔顶生聚簇〕——壳带即聚簇主布区）。【家族共性候选】
   *  值 = 密度先验（三先例终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：满冠带三先例终值带起步（中密芯层 + default 满冠的共用
   *  折衷）。【家族共性候选】值 = 密度先验（三先例终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死）；数值工程设定（家族量级按 6m 树高
   *  档缩放——cerasifera 6m 档同值）。【家族共性候选】值 = 工程设定（树高档
   *  缩放） */
  channelRadius: 0.34,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满冠相的冠内空隙表达——数量少（2，三先例终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域中大档（0.34–0.60：cerasifera 6m 档 0.28–0.48 上探——**顶生聚簇
   *  候选云小球化**〔簇球 0.06–0.16 × K=10 集中布点〕下空腔须更大才实际命中候选
   *  ——花幕层内空隙实效；slot-6/7 疏密覆写）。【家族共性候选】（半径域机制
   *  沿用）值 =【海棠花特有（6m 档 + 顶生聚簇实效档）】 */
  voidRadiusMin: 0.34,
  voidRadiusMax: 0.6,
  /** 工程设定（空腔偏置——**顶生聚簇实效档 0.95**：候选云贴冠壳〔顶生聚簇枝端布位〕
   *  → 空腔球须近壳带才实际剔卡〔冠内空隙读向 = 花幕层内空隙〕；探针校准——0.58
   *  聚心档实测 voidRejects = 0 记档〔内冠无候选死区，cerasifera 全长散布布位无此
   *  现象〕）。【海棠花特有（顶生聚簇布位的实效偏置）】 */
  voidCenterBias: 0.95,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；海棠花「簇位」= **顶生
  // 聚簇**位：default = 叶卡满冠布点 + blossom = 花簇卡 + 幼叶卡混布——同一簇位表/
  // 候选流，卡种与配比由 SPECTABILIS_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：**花序顶生枝端**（照片「terminal」读向 + 伞房花序结构义）→
   *  **clustersL5 = 2（顶生聚簇拓扑**：枝端一簇〔t=1，倒序先生成优先保留〕+ 外段
   *  近端一簇候选〔同枝短梢由簇级距离抑制让位——顶生读向的确定性实现〕）；L4 = 1
   *  （次级枝近端一位）。【结构计数类：槽间恒等】【簇位拓扑 = 海棠花特有（顶生
   *  聚簇读向 Verified + 枝端/近端双位工程展开）】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 簇挂点 t 域下限：L5 **0.62**（**枝端聚簇档**——vs yedoensis 0.44 全长散布 /
   *  mume 0.30 节位列：顶生伞房语义的挂点域上收，枝端簇 + 外段近端候选）；L4 0.55
   *  （次级枝近端）。工程设定（顶生聚簇读向 + 伞房径 4–6cm 的簇位尺度对齐）。
   *  【海棠花特有（顶生聚簇布局的挂点域）】 */
  clusterInnerStartL5: 0.62,
  clusterInnerStartL4: 0.55,
  /** 簇半径 **0.08–0.14**（花簇卡 0.22–0.30 与叶卡 0.04–0.06 的双卡共用布置球——
   *  6m 档量级 ≈ cerasifera 0.12–0.18 下沿一档：**卡自簇心常态伸出**〔大花簇卡
   *  半宽 0.11–0.15 > 簇半径——聚簇单元贴枝端读向，vs yedoensis 簇 ≈ 卡同幅〕；
   *  L4 簇 ×1.15 承接更粗末级枝；实际由 cap 主导〔L5 枝长 ~0.15–0.25m × 0.55〕）。
   *  【簇半径比类 = 家族共性候选】绝对量级 =【海棠花特有（6m 档 + 大花卡贴簇位）】 */
  clusterRadiusMinL5: 0.08,
  clusterRadiusSpanL5: 0.06,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.15–0.25m 下
   *  cap 0.08–0.14，簇半径实际由 cap 与域共定）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：**0.46**（**聚簇近邻档**——mume 节列近邻同值：同枝
   *  枝端/近端簇位距离〔0.38×L5 枝长 ≈ 0.06–0.10m〕< 0.46×(ri+rj) ≈ 0.09–0.11
   *  → 近端簇位让位枝端簇〔顶生聚簇语义的确定性实现——枝端簇倒序先生成优先〕，
   *  抑制目标收窄为跨枝共位；挂点 rng/卡 rng 无条件消费后丢弃，确定性不破）。
   *  【间距机制 = 家族共性候选】值 =【海棠花特有（顶生聚簇近邻档——近端让位
   *  枝端的抑制带）】 */
  clusterMinSeparation: 0.46,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等
   *  ——rng 消费恒等的结构性保证，见模块头设计 ②）：default 卡 = 10 叶卡候选/簇位
   *  （满冠由密度场承载）；blossom 卡 = 10 候选/簇位（花簇卡/幼叶卡角色由配比阈值
   *  划分——yedoensis/cerasifera 同 K 同档；810 簇位 × 10 × 卡内 4–6 朵 → 整树
   *  ≈ 1.5–3 万朵量级——绝对朵数 Spec Unknown 不作验收锚，密度语义由卡铺贴覆盖率
   *  承载）。【每簇叶量类 = 家族共性候选】绝对值 =【海棠花特有（双卡共用折衷 +
   *  实测待校）】 */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（满冠带三先例终值同款——花簇卡沿簇壳偏置 = 聚簇朝冠壳外表面
   *  布点读向〔顶生聚簇 = 冠壳层一年生枝端〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1]
   *  宽域分布）。【家族共性候选】（壳偏置机制）值 = 密度先验（三先例终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2–3 cm（FRPS「宽2-3厘米」Verified）× ≈2 单叶工程映射（夏栎第一实例
   *  口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.04–0.06**（族内小端——真叶狭
   *  长小于 yedoensis 2.5–7 / cerasifera 2–4；先例口径：cerasifera 0.04–0.08 下
   *  沿一档）。default 成叶与 blossom 幼叶共用域。【卡尺寸域类 = 家族共性候选】
   *  绝对量级 =【海棠花特有（真叶域 Verified × 家族映射）】 */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.02,
  /** 真叶长/宽独立域（长 5–8 / 宽 2–3 Verified）的**配对推断** L/W ≈ **2.3–2.6**
   *  （Spec §5.2 直读「典型长宽比 ≈2.3–2.6:1（长椭圆中带）」——vs mume 1.6–1.8
   *  卵-椭圆 / persica 3–4.3 披针：谱位居中偏狭；3b 叶 SDF 长宽比谱位对账锚）。
   *  【长宽比域类 = 家族共性候选】值 =【海棠花特有（Spec Verified 配对直录）】 */
  leafAspectMin: 2.3,
  leafAspectSpan: 0.3,

  // 树皮近景微起伏（**第 19 皮语言同系变体（灰褐平滑——去绿偏）**——Step 1 裁定 7：
  // 三志书零树皮句 + 照片弱读不承重 → 第 19 平滑机制同型（零皮孔横纹语 + 平滑主态
  // → 平滑缓变浅浮雕：低谐波 + 低游走〔轴向去相关 ≈2.1m 长波缓变〕——mume 同款
  // 机制值）；基色灰褐 0x8d8a85（去绿偏）/ 小枝老时红褐-紫褐（三源 Verified——近景
  // 身份点）归 3b 材质消费——profile 只留皮拓扑位）
  /** 平滑缓变浅浮雕锚定 0.011（mume 同款——平滑主态近于平基底读向；主干基环
   *  ≈0.16–0.20m〔6m 档〕→ 峰幅度 ≈1.8–2.2mm——近景微起伏可辨、中景剪影光滑）。
   *  亚视觉地板联动同先例：细枝管平滑发射，仅主干有效起伏。【幅度 ∝ 半径量级
   *  挂钩 = 家族共性候选】绝对值 =【海棠花特有（第 19 语言同系变体平滑档——弱
   *  证据工程定档）】槽间恒等（barkRelief 非形态差异维度——slot-0 定义、其余槽
   *  spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.011,
    /** 低谐波 {3,5}（**平滑缓变**——k3/k5 宽缓起伏基频，无横纹带高频位；≤ 主干
     *  radial 14 的奈奎斯特域 7 留 2 档边际——家族同款边际纪律）。【谐波语言 =
     *  海棠花特有（第 19 同系变体平滑缓变档）】 */
    harmonics: [3, 5],
    /** 轴向游走基率 **3 rad/m**（**低游走**——轴向去相关 ≈ 2π/3 ≈ 2.1m：平滑树皮
     *  起伏沿轴长波缓变〔mume 同值——第 19 机制同型直承〕）。【游走机制 = 家族
     *  共性候选】速率值 =【海棠花特有（第 19 同系变体低游走档）】 */
    drift: 3,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 5（14/2=7 ≥ 5+2 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值——四花木先例同拓扑）。工程设定（trunk_taper_ratio /
   *  basal_flare_ratio 均 Unknown——flare 沿家族常量，Step 3 微调归几何））。
   *  【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为海棠花**斜伸-开张→梢端略上翘语言**：upturn [0.09,0.07,0.05,0.04,0.03] 单调
   *  递减**全正低链**（大枝斜上〔L1–L2 正〕→ 中级平伸〔L3 低正〕→ 枝梢微上翘
   *  〔L4/L5 低正——vase-to-spreading 梢端上翘双问承重，vs mume 圆头闭合微负链〕）；
   *  wander 骨架级 0.07 顺直（大枝宽缓弧——苹果属大枝无 zigzag 密集记载）→ 末级
   *  0.20/0.24 中带（「dense twiggy」果帧弱读不承重——末级细枝常规乱幅）。各级数值
   *  工程设定（方向 Spec Verified〔双问枝姿逐位〕）。【连续形态参数 = 海棠花特有
   *  （斜伸-开张梢端上翘链定档）】【radial/segs = 结构计数类：槽间恒等】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.07, upturn: 0.09 },
    { radial: 7, segs: 8, wander: 0.12, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.16, upturn: 0.05 },
    { radial: 5, segs: 5, wander: 0.2, upturn: 0.04 },
    { radial: 4, segs: 3, wander: 0.24, upturn: 0.03 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810，四花木先例同拓扑）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 直立窄端组合（009.3 语法复制）：**冠幅比域窄端个体**——Spec §3 冠幅比
 * 0.9–1.1 谱带窄端（0.9 下沿读向；宽圆变奏的直立卵圆端）。组合：冠幅比降 + 冠高比
 * 升（0.76 直立纵域——全槽最高）+ 冠心升（0.62）+ 横展角收窄上举（38–52°）+ 挂高段
 * 上移收窄（0.52–0.66 span 0.14）+ 领导枝偏强（0.54——直立端）+ crownTopBias 转正
 * （0.06 顶密）+ upturn 链 ×~1.2（直立相——L5 仍低正保梢端上翘语言）+ wander 收紧。
 * upturn 分级结构不动（同种语言——窄端个体而非柱冠）。
 */
const SPECTABILIS_SLOT1_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：直立端涌现偏高（upturn ×1.2 + 领导 0.54）→ 域下压回落 6.0 锚（探针
   *  回调记档几何模块头）。【海棠花特有（锚回落回调）】 */
  heightDomain: [5.25, 0.36],
  /** 回调轮记档见几何模块头（**cwr 0.86 = 窄端骨架链〔窄角 38–52° + 高挂段 +
   *  upturn ×1.2 + 领导 0.54 的水平投影收缩〕的外泄补偿刻度**——非排序轴：窄端
   *  身份由冠高比 0.76 全槽最高 + 角上界收 + 高挂段 + 领导 0.54 复合承载，
   *  cerasifera s1 0.60 / mume s1 0.73 同款回调记档）。【海棠花特有（实测回调
   *  锚定）】 */
  crownWidthRatio: 0.86,
  crownCenterRatio: 0.62,
  crownHeightRatio: 0.76,
  crownTopBias: 0.06,
  scaffoldAngleMin: 38,
  scaffoldAngleMax: 52,
  scaffoldAttachMin: 0.52,
  scaffoldAttachSpan: 0.14,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.54,
  /** 簇间距：0.44（顶生聚簇近邻档的窄端微收——kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.11 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.09 },
    { radial: 6, segs: 5, wander: 0.13, upturn: 0.06 },
    { radial: 5, segs: 5, wander: 0.17, upturn: 0.05 },
    { radial: 4, segs: 3, wander: 0.2, upturn: 0.04 },
  ],
};

/**
 * slot-2 开展宽端组合（009.3 语法复制）：**开张宽端**——Spec §3 冠幅比 0.9–1.1
 * 上段（宽圆变奏的开展端——照片双问「主枝斜伸-开张」的宽端个体）。组合：冠幅比升 +
 * 冠高比降（0.60 扁圆端）+ 冠心降（0.52——冠最宽带下压）+ 横展角大（56–70° 开展端）
 * + 挂高段下移放宽（0.36 起 span 0.24——低位分枝的宽端）+ 首枝 rank 主导强（×1.26）
 * + crownTopBias 负（−0.10 顶部圆化平展）。
 */
const SPECTABILIS_SLOT2_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：开展扁圆端涌现偏矮（upturn 平展 + 挂高段下移）→ 域上抬回落 6.0 锚
   *  （探针回调记档几何模块头）。【海棠花特有（锚回落回调）】 */
  heightDomain: [6.0, 0.36],
  /** 回调轮记档见几何模块头（开展端设计位涌现 ≈1.05 上带内）。【海棠花特有（实测
   *  回调锚定）】 */
  crownWidthRatio: 0.62,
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
  /** 簇间距（宽端簇网络散布——Low 档壳卡预算带内回调）。 */
  clusterMinSeparation: 0.48,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §3 冠幅比株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）
 * + scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——榉/悬/栾/国槐/
 * mume/cerasifera 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 角域贴标准微扩
 * （46–62°）+ 挂高段贴标准。其余维度贴标准（偏冠 = 方位维差异）。
 */
const SPECTABILIS_SLOT3_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：偏冠端涌现带内对锚（探针回调记档几何模块头）。【海棠花特有（锚回调）】 */
  heightDomain: [5.94, 0.36],
  /** 回调轮记档见几何模块头（偏冠端首枝 ×1.72 外展补偿——cwr 收窄刻度）。
   *  【海棠花特有（实测回调锚定）】 */
  crownWidthRatio: 0.49,
  crownCenterRatio: 0.58,
  asymmetry: 0.52,
  scaffoldAngleMin: 46,
  scaffoldAngleMax: 62,
  scaffoldAttachMin: 0.44,
  scaffoldAttachSpan: 0.22,
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.46,
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——5–8m 生产锚域宽的槽内展开）：
 * **小体量个体 ≈5.0m**（公园年轻/低维护个体量级；比 slot-0 6.0m 矮 1.0m）。组合：
 * heightDomain 4.68–5.00（体量轴主体——**结构计数/rng 恒等不破**：连续形态参数非
 * 结构计数）+ 冠幅比贴标准 + 冠心降（0.54 小树冠位偏低）+ 挂高段微降（0.38——幼相
 * 低位分枝）+ 领导枝偏强（0.50 小树直立相）。其余贴标准（小体量 = 尺度维差异非
 * 形态维）。
 */
const SPECTABILIS_SLOT4_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  heightDomain: [4.68, 0.32],
  /** 回调轮记档见几何模块头（小体量宽冠读向微升）。【海棠花特有（实测回调锚定）】 */
  crownWidthRatio: 0.68,
  crownCenterRatio: 0.54,
  scaffoldAttachMin: 0.38,
  leaderLengthRatio: 0.5,
  /** 簇间距（kept 账目带内回调）。 */
  clusterMinSeparation: 0.44,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈7.2m**（FRPS「高可达8米」
 * 域内上段——公园中高龄开放生长个体；比 slot-0 6.0m 高 1.2m、仍在生产锚内）。组合：
 * heightDomain 6.85–7.21 + 冠幅比贴标准 + 冠高比微升（0.70 大树冠纵域舒展）+ 挂高段
 * 微升（0.46——高龄清干读向）+ 领导枝贴标准（0.46——大树顶由骨架链共构）。
 */
const SPECTABILIS_SLOT5_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈7.2m（探针回调记档几何模块头——blossom 卡尖上伸带 ≈0.2m
   *  计入 7.2 上界）。 */
  heightDomain: [6.85, 0.36],
  /** 回调轮记档见几何模块头（高树 wh 响应低〔分母大〕——cwr 补偿刻度）。
   *  【海棠花特有（实测回调锚定）】 */
  crownWidthRatio: 0.65,
  crownHeightRatio: 0.7,
  scaffoldAttachMin: 0.46,
  /** 簇间距（大体量冠网络散布——密簇保险收，kept 账目带内）。 */
  clusterMinSeparation: 0.5,
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（满冠带 0.90 起步带）的
 * 疏端个体。**default 卡读向记档**：满冠身份跨槽稳定（密度场承载），疏密差异落冠缘
 * 参差加深 / 内衬透度 / blossom 混布通透感（疏端 = 冠缘缝隙读向个体）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.36–0.60）+ clusterMinSeparation ↑
 * （0.52 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.42——多枝
 * 共构开张端）+ 冠幅比微升。
 */
const SPECTABILIS_SLOT6_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：疏端涌现带内对锚（探针回调记档几何模块头）。【海棠花特有（锚回调）】 */
  heightDomain: [6.15, 0.36],
  /** 回调轮记档见几何模块头（疏端骨架链收缩的补偿刻度）。【海棠花特有（实测回调
   *  锚定）】 */
  crownWidthRatio: 0.75,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.36,
  voidRadiusMax: 0.6,
  clusterMinSeparation: 0.52,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.42,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（盛花最密实满冠
 * 个体——Bean's "flowering profusely" 繁密读向端；冠缘参差最小）。组合：
 * canopyDensity 0.96（先例同款预算校准流程带：国槐/两先例 slot-7 0.96 定档——结构性
 * 上限 39222（模块头）保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+
 * crownCoreStart ↑（0.14）+ coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓
 * （0.26–0.44）+ clusterMinSeparation ↓（0.42 聚簇密端）+ clusterShellBias ↑（0.50
 * 簇更实）+ 冠幅/冠高比 0.60 / 0.72（团冠体量）+ 领导枝 0.44（团冠顶密带内——探针
 * 回调记档）。
 */
const SPECTABILIS_SLOT7_PROFILE: SpectabilisShapeProfile = {
  ...SPECTABILIS_SLOT0_PROFILE,
  /** 体量域：密端涌现带内对锚（探针回调记档几何模块头）。【海棠花特有（锚回调）】 */
  heightDomain: [6.24, 0.36],
  /** 回调轮记档见几何模块头（密端团冠补偿刻度）。【海棠花特有（实测回调锚定）】 */
  crownWidthRatio: 0.66,
  crownHeightRatio: 0.72,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.26,
  voidRadiusMax: 0.44,
  /** 簇间距密端（kept 账目带内的密档）。 */
  clusterMinSeparation: 0.42,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.44,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 直立窄端 / 开展宽端 /
 * 偏冠 / 小体量 / 大体量 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；
 * 海棠花沿 Spec §3 幅度轴展开：**冠幅比 0.9–1.1 谱带两端**（slot-1 窄端 / slot-2
 * 开展宽端）/ **宽圆-开张变奏**（slot-0 宽圆锚点 / slot-1 直立卵圆 / slot-2 扁圆
 * 开展）/ **偏冠端**（slot-3）/ **体量档轴两端**（slot-4 小体量 ≈5.0m / slot-5
 * 大体量 ≈7.2m——5–8m 生产锚域宽的本资产差异轴）/ **疏密端**（slot-6/7——密度
 * 先验带两端；default 卡满冠身份跨槽稳定〔密度场承载〕，疏密落冠缘/内衬/blossom
 * 混布通透感）。slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类字段
 * （trunk/levels radial/segs、childPlan、簇位数〔顶生聚簇拓扑〕、每簇卡候选 K、
 * voidCount、scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**
 * （皮面数恒等 23022 与 rng 消费次数恒等的结构性保证）；barkRelief/花簇卡语言
 * （SPECTABILIS_FLOWER_CLUSTER_CARD）/双卡人口表（SPECTABILIS_CARD_POPULATIONS）
 * 槽间槽外恒等（种级身份，不随槽展开）；**heightDomain 为连续形态参数（体量轴）
 * ——slot-4/5 显式覆写、其余 spread 继承后逐槽回调对锚**。morphSeed 路由见
 * assets/asset_tree_spectabilis.asset（Step 3a 交付）。
 */
export const SPECTABILIS_SHAPE_PROFILES: SpectabilisShapeProfile[] = [
  SPECTABILIS_SLOT0_PROFILE,
  SPECTABILIS_SLOT1_PROFILE,
  SPECTABILIS_SLOT2_PROFILE,
  SPECTABILIS_SLOT3_PROFILE,
  SPECTABILIS_SLOT4_PROFILE,
  SPECTABILIS_SLOT5_PROFILE,
  SPECTABILIS_SLOT6_PROFILE,
  SPECTABILIS_SLOT7_PROFILE,
];
