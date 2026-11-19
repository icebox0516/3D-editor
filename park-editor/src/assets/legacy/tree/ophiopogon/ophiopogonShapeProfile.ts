/**
 * runtime/procedural/tree/ophiopogon/ophiopogonShapeProfile —— 麦冬
 * shapeProfile 数值面（T015.3 Step 2，草本家族契约**第三例实例化 = 转正定稿
 * 后纯消费第一例——轻轨 D46 首例消费者**——契约 = ../herb/herbShapeProfile
 * （HerbShapeProfile 转正定稿 2026-10-23，D37.2；本例纯消费 23 字段全锚点
 * 零缺口，族级基建就位〔herb Baseline 015.1h + herbFamilyHarness〕。若现
 * 字段缺口即停手报主代理走 D31.2，不静默改契约；本 Step 经主代理授权执行
 * 一项 D31.2 最小必要契约注释补记——scapeHeightMin 谱位列举补低出型第三位
 * 〔文档级零字段结构改动，typecheck 编译恒等证〕，见契约文件模块头「转正
 * 后修订记档」）。
 *
 * 职责：麦冬 *Ophiopogon japonicus* (L.f.) Ker-Gawl.（天门冬科
 * Asparagaceae〔APG——NC State/iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC
 * 系统〕科属口径分置记档，消费无影响〔萱草 Asphodelaceae/Liliaceae 分置
 * 先例〕；沿阶草属 *Ophiopogon* 首例——属内唯一广布种〔FRPS 属级直句〕；
 * 地被/草本族第三成员 + 低出型葶观果常绿地被 + 体量最小端 + 极窄线形叶
 * 新端 + 蓝果 herb 族果线首例）丛簇体量 / fan 构件 / 花葶结构与葶顶果序
 * 器官参数的**数值面**。全部数值依据 docs/research/ophiopogon-reference.md
 * （**Spec Version 1.0**，2026-10-24 落盘——主代理 D38 终审 PASS 零修正；
 * 开工前 Spec Version 一致性校验通过〔任务书头 @1.0 = 当前 Spec 1.0〕）
 * 麦冬自己的现实事实重定；逐字段三标注 + Evidence Status 沿族先例
 * （iris/hemerocallis）组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（015.3 任务书 Step 1，2026-10-24——执行
 *    依据不再复议）──
 *   裁定 1 低出型谱位：scapeHeight 谱位第三位「低出型〔0.30-0.80——葶藏
 *   叶下〕」契约注释文档级补记（D31.2 最小必要，主代理判定留痕——本 Step
 *   执行）；**葶最简拓扑零值第三例**：branchCount 0（纯总状单轴——reduced
 *   panicle 消费读向缩短总状，无侧枝）+ caulineLeafCount 0（裸葶——
 *   hemerocallis 零值谱位第二例）。裁定 2/3 花果账目（**果 > 花视效反转
 *   首例——观花→观果资产首例**）：**花不建模**（三判据否决：NC State 花字
 *   段无 Showy〔few/nodding/hidden〕+ 果>花身份反转主语境 + 5mm 微花 @M3
 *   亚像素无消费可读性——nandina「花不很 showy」同判跨族承接第二例）；
 *   **果建账**（三判据全过：Showy 观果权威句 + 果期 8-9 身份季/近景第一
 *   识别点 Spec §7 + herb 族果线首例/蓝果藏叶下项目内无先例）——**herb
 *   族果卡线首例 + 跨族果卡线第二例〔nandina 014.4 开线后首消费者〕**；
 *   果卡 = **序级统计卡**（葶顶总状轴位蓝果点簇层——果位苞片位序同构零
 *   rng；7-8mm 亚像素零承诺 nandina 5-8mm 统计档同构；藏叶下低垂果点层
 *   不高于叶面）；苞片建账（披针形 7-8mm 葶系统卡沿族惯例）。裁定 4 极窄
 *   细线叶 = 萱草 SDF 极窄端改写（aspect 100-120 新端 + 深绿墨绿调——3b
 *   改写位）。裁定 5 密丛最密端 + 体量最小端（fan 8 × 叶 10 = 80 卡族内
 *   最密 / heightDomain 0.15-0.30 族内最小——M3 机位消费不新开，近帧 1m
 *   协议）。裁定 6 presets = **default 盛果观果相 ∥ foliage 纯叶**（观果
 *   资产散布恒 default 即盛果——nandina autumn 第三卡的常绿双卡变体；季
 *   节诚实性记档：果期 8-9 主窗 + P4 三月宿存侧证 + 常绿叶丛全年——跨年
 *   果窗 nandina 同判；'Nana' 矮型/彩叶品种/山麦冬属域外记档归族门变体线
 *   ——iris f. alba 判例链第四例）。裁定 7 LOD 草本带消费 + 细卡构型越下
 *   界预判（bandPolicy 按卡分 measured-only 记档预授权沿 foliage 先例——
 *   见模块头 LOD 节）。裁定 8 Baseline ophiopogon 行回填（members +
 *   bandPolicy 按卡分——Step 3a 实测）。裁定 9 风动草本三档消费（细线叶
 *   最高敏感候选——fan 大摆幅 ∥ 果卡微摆 ∥ 低葶小摆幅；aSeed/aBend 零
 *   改动归 3b；树高锚 heightDomain 涌现值同源）。裁定 10 属界警示承接
 *   （麦冬 vs 山麦冬五判据志书直句链——低出葶 + 俯垂微花 + 极窄叶
 *   1.5-4mm 三联读向为身份锚；山麦冬属高葶上挺花 + 宽叶 4-8mm 域外）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛果 ∥ foliage 纯叶——「同槽同
 *    消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承
 *    iris/hemerocallis 同构 / 观果子域卡序反转惯例纯消费——观果资产
 *    default 即身份卡）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 葶位 / 苞片位 / 果位候选）生成
 *      **全程不读 preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **葶分配零 rng**：scapeCount 支葶自 fanCount 个 fan 的 rank 错位
 *      确定性选取（fan 发射序确定性规则——不消费 rng）；**果位零 rng
 *      派生**：果位自苞片位按每苞果数位序确定性展开（「花单生或成对着
 *      生于苞片腋内」[1][3] 总状 sequential 的工程位——iris 蝎尾聚伞位序
 *      同构）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管
 *      + 苞片卡 + 果位 → 蓝果点卡〔序级统计卡，裁定 2/3〕）；foliage =
 *      **葶系统全链路由关闭**（scapeClosesAtAlt 型——fan 叶卡恒全〔常绿
 *      叶丛为持存结构，营养株 / 幼丛 / 非果期叶毯读向〕；葶系统候选足额
 *      生成后不进 buffer——rng 消费恒等不破；herbFamilyHarness 断言消费
 *      〔015.1h——管组空 count 0 组仍在 D15〕）；
 *   ④ 对账不变量：**default.卡面 = foliage.卡面（80 fan 叶卡）+ 葶系统
 *      卡面（60 = 苞片 20 + 果 40）= 140**——结构性差分账目（双卡几何
 *      互异）；**果序无人口门**（浆果宿存非一日花——vs 萱草开/蕾二态
 *      人口门：全果位恒挂〔盛果单帧态承诺〕，无 bloomOpenCount 位）；
 *      **preset 维零 profile 字段**（herb 契约无 preset 寻址路径）= 双卡
 *      rng 恒等的结构性保证（schema 封闭纪律）。
 *
 * ── 葶顶果序记档带（序级统计果卡参数面——OPHIOPOGON_FRUIT_PARAMS 资产
 *    私有组，家族契约无果卡字段〔013.1 micromalus 先例语法 +
 *    hemerocallis 器官组组织同构——麦冬 = 果器官组（花不建模裁定 2/3）〕；
 *    边界：果卡拆层与 v 域由 3a/3b 定，参数面不越界）──
 *   着果公式（志书双源 Verified [1][3] + P4 弱锚）：「总状花序长 2-5 厘米
 *   …具几朵至十几朵花；花单生或成对着生于苞片腋内」——工程账目 = 苞片
 *   4 × 每苞 2 果（成对主读向）= **8 果位/葶** ⊂ 几朵至十几朵几朵带
 *   〔5-8 工程带上端 + P4 一葶 8-10 照片弱锚下端〕× 葶 5 = **40 果位/
 *   丛簇**；果序段 = 葶顶部 t 0.75-1.0 段（典型葶 ~0.12m 顶部 ~3cm ⊂
 *   总状轴 2-5cm [1][3]——苞片位序挂点；极端配对端〔极短/极长葶〕微超
 *   志书段记档）；**果 = 浆果状种子球形 7-8mm**（「种子球形，直径 7-8
 *   毫米」[1] ＝ "Seeds globose, 7-8 mm in diam." [3] 双源——外果皮早裂
 *   露种子 [2][4] = 视觉即蓝浆果；**果 ≥ 花——族内唯一果实大于花成员**，
 *   近景第一识别点〔Spec §7〕）；苞片披针形先端渐尖最下 7-8mm（[1][3]
 *   ——域 5-8mm 上端 = 最下苞、上部渐短）；果梗 3-4mm（[1][3]）+ **下弯
 *   果位**（属级「花梗常下弯」[2] ＝ "usually nodding" [3][4]——俯垂花姿
 *   三源直证的果位推演：果位低垂藏叶下不高于叶面 [9]+P4）；**果色人口 =
 *   单色主锚记档裁定**（熟蓝端四源承重：FRPS 属级「成熟后常呈暗蓝色」[2]
 *   + FOC "usually blue" [4] + NC State opalescent or metallic blue /
 *   cobalt blue [9] + P4 钴蓝直读；熟度绿端「早期绿色」[2] = 发育过程态
 *   非盛果主语境——不建绿端人口键，绿→蓝熟度谱不进色锚表，族门评估
 *   再议）。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据〔3a 测试文件，
 *    本 Step 不建测试〕：模块头摘要 vs 数据行一致性 + 拓扑展开，拦截笔误
 *    类缺陷〔012.1 childPlan 笔误实证〕）──
 *   fan 叶卡 = fanCount 8 × fanLeafCount 10 = **80**（真比例细线形叶卡
 *   ——fan 即结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 5 葶 × [葶管 1 + 苞片卡 bractCount 4 + 果
 *   fruitsPerBract 2 × 4 = 8]（branchCount 0 + caulineLeafCount 0——葶
 *   最简拓扑零侧枝零茎生叶）= 葶管 5 + 苞片卡 20 + 果 40；
 *   全丛簇账目 = **卡面 140（fan 叶 80 + 苞片 20 + 果 40）+ 管 5**；
 *   面数结构性上限 ≈ 卡面 140 × 2 + 管面 5 × (radial 4 × segs 3 × 2 =
 *   24) = 280 + 120 = **≈ 400 tri**（卡双面计、果卡单卡口径——序级统计
 *   卡；并卡与果点簇拆层归 3a 预算裁定）。
 *
 * ── LOD 候选带消费记档（裁定 7——草本带已锁 015.1：High ≤2000 / Mid
 *    400-600 / Low 130-300 / Canopy ≤200）──
 *   结构性上限 ≈ 400 ⊂ High 带（**vs Step 1 预估 600-900 下探——细卡
 *   构型〔小体量 + 细线叶 + 短葶最简拓扑〕真实面数需求低的预判印证**：
 *   密丛 80 卡 × 双面 160 主导 + 最简管面 120；**default Mid 贴 Mid 下界
 *   400——结构性越下界预判成立**，bandPolicy 按卡分 measured-only 记档
 *   预授权消费〔沿 foliage 先例——iris foliage 70 tri / hem foliage 126
 *   tri 同型〕；Mid/Low 档卡面并卡 + segs/radial 减档归 3a 派生，档间
 *   不变量按 lod-spec 同 rng 流 / 轮廓体量颜色连续；实测归 3a 回填
 *   herb-engineering-baseline.json ophiopogon 行〔裁定 8〕。M3 机位消费
 *   不新开（体量 0.2m ×~7 ≈ 1.4m < M3 3m——密丛毯观感 + 近帧 1m 协议
 *   〔<1m 不拍，果级 7.5mm @1m ≈15px 可辨——iris 1.5m 协议的地被更近
 *   变体〕；VIEW_TARGET_Y ≈0.1m 域中值 3c 实测定档）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2 轻轨 D46——herb Baseline
 *    工程基线〔015.1h〕iris/hemerocallis 行卡尺度带 + 体量缩档 + 密丛端
 *    推算起步）──
 *   fan 叶卡 = **真比例 1:1**（草本基生叶即体量主体——iris/hem 同判；卡
 *   宽涌现典型 ~2.2mm ≈ 真叶宽 2-4mm 主窗直配〔细线极窄端——vs 鸢尾
 *   2-3cm / 萱草 1.8-2.8cm 差一个数量级〕）；卡数 80 = iris 35 × 2.3
 *   （**密丛最密端**——照片 20-100 叶/丛带上段 + 走茎成垫密植相
 *   [9][11]+P5 + 族内卡数谱 35/63/80 单调密化第三档）；卡内线形近等宽
 *   渐尖轮廓 / 平行 3-7 脉弱表达 / 深绿-墨绿两色调归 3b SDF 内部。实测
 *   偏差 3a 探针回调记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：fan 绝对数（Spec Unknown②——照片 20-100 叶/丛带不承重 +
 *   Clemson 分株 8-10 叶/section [11] 弱锚 → **工程定档 8**〔密丛带
 *   6-9 上段 + 族内最密端 + 预算位〕）；fan 内叶数（志书无直句 → **工程
 *   定档 10**〔8-12 带——Clemson 分株单位 ≈ 单 fan 弱锚上沿〕）；葶绝对
 *   数（志书无整株直句 → **工程定档 5**〔4-7 带中位 + 果位账目位〕）；
 *   果/葶数带（P4 一葶 8-10 弱锚 ⊂ 志书几朵至十几朵 → **4 苞 × 2 果 =
 *   8/葶**〔5-8 工程带上端贴 P4〕）；扇形展开角绝对值（「近直立上段微弯
 *   拱」定性 Verified [9][11]+P1 → 工程定档 36-56° 谱——全槽 22-80° 族内
 *   最窄带）；fan 基盘散布绝对值（丛幅 15-30cm [9] → 工程换算 0.34）；
 *   葶径绝对值（细圆截面定性 → 工程定档 0.003 比率 ≈ 1.3mm 径——族内最
 *   细）；果序段绝对映射（总状 2-5cm [1][3] → t 0.75-1.0 典型葶换算）；
 *   越冬果宿存普遍性（Spec Unknown③——P4 单帧 3 月弱锚；盛果主锚 = 果期
 *   8-9 月 [1][3]，跨年果窗 nandina 同判记档）。
 *   不建模：花（裁定 2/3 三判据否决——5mm @M3 亚像素 + 果>花身份反转 +
 *   花字段无 Showy〔few/nodding/hidden [9]〕；nandina 同判跨族第二例）；
 *   块根（地下 1-1.5cm [1]——地上不可见双判定，药用身份不进几何）；短
 *   缩茎 / 地下走茎（地下 [1][3][9]——丛簇扩展机制以 fanCount +
 *   fanBaseRadius 散布消费承载，iris 根状茎同判）；花序轴扁平（NC State
 *   单源 [9]——圆截面管工程近似沿契约机制，藏叶下不可近读）；叶缘细锯
 *   齿（[1][3] 志书双源承重但消费距离不可见——Spec 裁定不进几何，缘齿
 *   载波归 3b 若需）；背面粉绿 / 白粉条纹（属级 [2][4]——双面微差异近景
 *   档归 3b 弱表达）；外果皮早裂机制（发育过程 [2][4]）；果熟度绿端人口
 *   （单色主锚记档裁定——见果序记档带）；'Nana' 矮型 7.5-15cm 端 + 彩叶
 *   品种（域外记档——原种典型带 15-30cm 消费，iris f. alba 判例链同型）；
 *   山麦冬属域外（高葶上挺花 + 宽叶 4-8mm——属界五判据差分 [5][6][7][8]，
 *   不进本资产域）。
 *
 * 边界：麦冬资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_herb_ophiopogon.asset，
 *      Step 3a 交付）；**三域卡组 v 域（fan 叶卡 / 葶系统卡 / 果 / 葶管
 *      ——阈值由 3a 定）与果卡宽单源由 3a 几何导出、参数面不越界**；M3
 *      机位档消费 + VIEW_TARGET_Y ≈0.1m 归 3c 实测；钴蓝远读 crownBlossom
 *      冠色行承载（蓝键登账——键级计数对账归 3c 实数回填；本步 read-set
 *      纪律不读 registry）；taxonomy Asparagaceae〔APG〕/ Liliaceae
 *      〔FRPS/FOC〕口径分置——speciesRegistry 单行注册归 Step 3a 入口面
 *      （本步只落 profile）；比率字段以 heightDomain 涌现株高为基；角度
 *      字段以度存、弧度算；颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责
 *      工作色域转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.3 待裁决位 6 裁定——**卡序反转惯例纯消费 + 观果
 *  资产变体**：default = **盛果观果身份卡**（观果资产 default 即身份卡〔散
 *  布链恒 default〕——盛果株级统计态：深绿密丛毯 + 低出葶系统 + 叶幕内钴
 *  蓝果点层〔果期 8-9 月主窗 [1][3] + P4 三月宿存侧证——跨年果窗 nandina
 *  同判 + 常绿叶丛全年 = 季节诚实性记档裁定 6〕）∥ foliage = 纯叶常绿丛
 *  簇态（T024 'foliage' id 域消费者——营养株 / 幼丛 / 非果期叶毯〔葶系统
 *  全链路由关闭，模块头设计③〕；**常绿——foliage 卡全年有效**〔vs 萱草
 *  冬枯：Broadleaf Evergreen [9][11]〕）；命名沿 yedoensis/…/nerium/
 *  iris/hemerocallis presetSplitsGeometry 先例。无变体卡（'Nana' 矮型 /
 *  彩叶品种 / 山麦冬属域外记档归族门变体线——iris f. alba 判例链第四
 *  例）、无 autumn/winter 键（常绿 + 果身份资产键控无先例 ⇒ 无季相键
 *  需求）。 */
export type OphiopogonCardPresetId = 'default' | 'foliage';

/**
 * 葶顶果序器官参数组（**资产私有——家族契约无果卡字段**〔013.1
 * micromalus 先例语法 + hemerocallis HemerocallisScapeFlowerParams 组织
 * 同构——麦冬 = 果器官组（花不建模裁定 2/3：观果资产花不建模 nandina
 * 同判跨族第二例）〕；全部【本资产特有】——草本葶顶着果语言的族内共性
 * 面待后续果线成员再评，不进转正契约）。数值依据 Spec §消费摘要 + §2
 * 硬数值表；**计数类跨槽恒等**（着果公式结构位）。
 */
export interface OphiopogonFruitParams {
  /** 果序段苞片数（「花单生或成对着生于苞片腋内」FRPS [1] ＝ "Flowers
   *  solitary or paired" FOC [3]——苞片腋内着果位的拓扑基；绝对数志书
   *  无直句 → 工程定档 4〔总状轴 2-5cm 段的苞片位密度——果位苞片位序
   *  挂点〕）。【结构计数类：槽间恒等】【本资产特有（存在性 Verified
   *  [1][3] / 绝对数工程定档）】 */
  bractCount: number;
  /** 每苞果数（「单生或成对」成对主读向 [1][3]——工程定档 2；着果公式
   *  = 苞片 4 × 2 = 8 果位/葶，模块头拓扑摘要账目基）。【结构计数类：
   *  槽间恒等】【本资产特有（Verified [1][3] 成对带取档）】 */
  fruitsPerBract: number;
  /** 果序段 t 域下限（沿葶轴弧长——葶顶部 0.75-1.0 段 = 总状轴段：典型
   *  葶 ~0.12m 顶部 ~3cm ⊂ 「总状花序长 2-5 厘米」[1][3]；苞片位序挂点
   *  域；极端配对端〔极短/极长葶〕换算微超志书段记档）。【本资产特有
   *  （总状段长 Verified [1][3] × 葶高域换算 Inferred）】 */
  fruitSegmentTMin: number;
  /** 果序段 t 域跨度（0.75-1.0——葶顶段）。【同上】 */
  fruitSegmentTSpan: number;
  /** 果径主锚（米——「种子球形，直径 7-8 毫米」FRPS [1] ＝ "Seeds
   *  globose, 7-8 mm in diam." FOC [3] 双源 → 中位 0.0075；浆果状外露
   *  种子 [2][4] = 视觉即蓝浆果——**果 ≥ 花：族内唯一果实大于花的成员**，
   *  近景第一识别点〔Spec §7〕；序级统计卡亚像素零承诺〔nandina 5-8mm
   *  统计档同构——裁定 2/3〕）。【本资产特有（Verified [1][3] 双源
   *  中位）】 */
  fruitDiameter: number;
  /** 苞片长域下限（米，min + rng×span——「苞片披针形，先端渐尖，最下面
   *  的长可达 7-8 毫米」FRPS [1] ＝ "bracts lanceolate, basal one 7-8
   *  mm" FOC [3]——最下苞 7-8mm 上端、上部渐短 → 域 0.005-0.008）。
   *  【本资产特有（Verified [1][3] 上端锚 + 渐短带工程）】 */
  bractLengthMin: number;
  /** 苞片长域跨度（米）。【本资产特有（同上）】 */
  bractLengthSpan: number;
  /** 苞片宽域下限（米——披针形窄苞无宽直句 → 工程定档 0.002-0.0025
   *  〔长:宽 ≈ 3:1 披针形带〕）。【本资产特有（工程设定——披针形定性
   *  Verified [1][3] / 绝对值工程）】 */
  bractWidthMin: number;
  /** 苞片宽域跨度（米）。【本资产特有（同上）】 */
  bractWidthSpan: number;
  /** 果梗长（米——「花梗长 3-4 毫米」FRPS [1] ＝ "pedicel 3-4 mm" FOC
   *  [3] → 中位 0.0035；果位自苞片位的下垂偏移基）。【本资产特有
   *  （Verified [1][3] 中位）】 */
  pedicelLength: number;
  /** 果位下垂角（度——**果位低垂藏叶下的姿态位**：属级「花梗常下弯」
   *  FRPS [2] ＝ "usually nodding" FOC [3][4] ＝ "nodding…hang loosely"
   *  NC State [9] 俯垂花姿三源直证的果位推演〔果承花位——果梗下弯果垂
   *  轴下〕；果位不高于叶面 [9]+P4；角度绝对值工程定档 60〔下弯强端〕）。
   *  【本资产特有（nodding 下弯定性 Verified [2][3][4][9] / 角度工程档）】 */
  fruitNodAngle: number;
}

/** 葶顶果序器官参数（着果公式：苞片 4 × 每苞 2 果 = **8 果位/葶** ⊂ 志书
 *  「几朵至十几朵」几朵带〔5-8 工程带上端贴 P4 一葶 8-10 照片弱锚〕× 葶
 *  5 = 40 果位/丛簇——模块头拓扑摘要的账目基；果色单色主锚记档裁定见色
 *  锚表 fruit 键）。 */
export const OPHIOPOGON_FRUIT_PARAMS: OphiopogonFruitParams = {
  bractCount: 4,
  fruitsPerBract: 2,
  fruitSegmentTMin: 0.75,
  fruitSegmentTSpan: 0.25,
  fruitDiameter: 0.0075,
  bractLengthMin: 0.005,
  bractLengthSpan: 0.003,
  bractWidthMin: 0.002,
  bractWidthSpan: 0.0005,
  pedicelLength: 0.0035,
  fruitNodAngle: 60,
};

/**
 * 麦冬 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （叶深绿-墨绿 + 果钴蓝 + 苞片绿 + 葶绿）/ 3c CROWN_PRESETS 双行
 * （crownBlossom + crownFoliage）/ 注册面 meta swatch 全部从本导出 import
 * 消费，注册面零手写十六进制**〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例
 * + iris 十键 / hemerocallis 十一键表结构——**本 Step 键集提案（6 键——
 * 叶/果/苞/葶四器官色 + 冠双行；无花色键：花不建模裁定 2/3，键面按麦冬
 * 裁减记档），3b/3c 派遣简报冻结命名与键；实测涌现需回调时报回主代理
 * 对账后改**〕。数值依据 Spec §消费摘要 + §5.1 叶面 + §5.2 花果色相
 * （叶深绿荫生 [9][11]+P4 / 果钴蓝四源+P4 / 苞葶绿 Inferred 工程档）。
 */
export interface OphiopogonPresetColorAnchors {
  /** 叶深绿-墨绿锚 #2c5132（default/foliage 共用密丛毯底色——"dark
   *  green" NC State [9] ＝ Clemson [11] + **荫生深绿机制直句**「Sun-
   *  grown plants have light green foliage; **shade-grown plants have
   *  dark green leaves**」Clemson [11]（林下荫生端消费）+ 照片 P4 深绿
   *  直读；(44,81,50)——G−R = 37 绿主相 + **R−B = −6 中性深绿**〔低
   *  luma ≈71——**族内叶绿谱最深端第三绿**：vs iris 0x7a9a48（R−B=50
   *  族内最黄端）/ hemerocallis 0x58a24c（R−B=12 亮绿 G=162）互异——
   *  同绿对教训锁逐位：≠ lagerstroemia 0x55924d（R−B=8 亮绿端 luma
   *  差）/ ≠ micromalus 0x6aa14d（R−B=29）/ ≠ nandina 0x2c5a4c（R−B=
   *  −32 蓝绿端——本锚中性绿差分）/ ≠ euonymus 0x356844（R−B=−15 且
   *  luma 高）逐位**；两面性与背面粉绿归 3b） */
  leaf: number;
  /** 果钴蓝-金属蓝锚 #3d63cd（**果色主锚 = default 盛果卡身份色**——
   *  "opalescent or metallic blue" + Quick ID "Fruits are **cobalt
   *  blue**" NC State [9] + 「成熟后常呈暗蓝色」FRPS 属级 [2] ＝ "Seeds
   *  usually blue at maturity" FOC 属级 [4] + Clemson "fruits are blue"
   *  [11] + P4 钴蓝-金属光泽直读——**四源 + 照片**；(61,99,205)——B−R
   *  = 144 高饱和 B 主导真钴蓝域 + B−G = 106；vs iris flowerViolet
   *  0x8679c4（B−R=62 高 R 淡紫域）——**真蓝 vs 蓝紫轴差分**（本键低 R
   *  真钴蓝）；**果色人口 = 单色主锚记档裁定**：熟度绿端「早期绿色」[2]
   *  属发育过程态非盛果主语境——不建绿端人口键（绿→蓝熟度谱不进色锚
   *  表，族门评估再议）；3b 果卡域色〔序级统计卡 aLeafRand 统计谱消费
   *  ——同果深浅双谱〕） */
  fruit: number;
  /** 苞片绿 #467c4b（「苞片披针形，先端渐尖」[1][3] 绿色草质小苞——弱
   *  表达位〔裁定 2/3 沿族惯例建账〕；(70,124,75) 草质色淡端 = 叶锚的
   *  提亮一档〔iris/hem bract 同构派生〕；3b 苞片卡域色） */
  bract: number;
  /** 花葶绿 #284a2d（**皮语言组不设裁定的材质侧落位**——葶无色直句
   *  〔FRPS/FOC〕，草本绿葶 Inferred → 工程档；(40,74,45) 略深于叶锚的
   *  绿同调——藏叶下低出管的材质色单源键防 3b 手写） */
  scape: number;
  /** 盛果远距混相冠色 #2e5342（crownBlossom——**蓝果点 + 深绿密丛混相**：
   *  fruit ×0.10 + leaf ×0.90 派生（盛果窗株级统计态——果期 8-9 月
   *  [1][3] 主窗 + P4 三月宿存侧证〔跨年果窗 nandina 同判——裁定 6
   *  季节诚实性〕；40 果位 × 7.5mm on ~0.2m 密丛的果盖度低位读向〔果
   *  藏叶下可见度 ~5-10%〕）→ (46,83,66)——R−B = −20 蓝灰绿 tint 的
   *  深绿远读（**蓝键登账**承载行〔键级计数对账归 3c 实数回填〕；3c
   *  CROWN_PRESETS default 行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 纯叶远距冠色 #428046（crownFoliage——foliage 卡常绿密丛远距读向端
   *  (66,128,70)——叶深绿锚的远距提亮派生〔G−R = 62 绿主相 + R−B = −4
   *  中性绿——保持深绿相〕；3c CROWN_PRESETS foliage 行消费面——双卡
   *  default 盛果 ∥ foliage 纯叶的冠色双行需求〔nerium/iris/
   *  hemerocallis 同构〕；**常绿——foliage 卡全年有效**（vs 萱草冬枯
   *  〔Broadleaf Evergreen [9][11]〕）；**族内同绿对教训锁：≠ iris
   *  crownFoliage 0x8baf54（R−B=55 最黄绿端）/ ≠ hemerocallis
   *  crownFoliage 0x65ba57（R−B=14 亮绿端）/ ≠ rosa #40704a（R−B=−10
   *  蓝绿端——本锚中性绿 + G 更高）/ ≠ cercis #517548（R−B=9 黄绿）/
   *  ≠ gardenia #5c7f4b（R−B=17 黄绿端）/ ≠ syringa crownLeaf #3c765f
   *  （R−B=35 蓝绿端）/ ≠ osmanthus crownLeaf #496b4b / ≠ nerium
   *  #377b4d / ≠ camellia #3a5f4c / ≠ rhododendron #417050 逐位**
   *  〔既有冠色绿全列核验——**族内冠色绿最暗端**（深绿荫生远读）〕） */
  crownFoliage: number;
}

/** 麦冬 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 叶/果/苞/葶四器官色 + 冠双行共
 *  **6 键**〔iris 十键 / hemerocallis 十一键组织的**观果资产裁减位**——
 *  无花色键（花不建模裁定 2/3 键面记档）；**本 Step 提案键集，3b/3c
 *  派遣简报冻结**〕） */
export const OPHIOPOGON_PRESET_COLOR_ANCHORS: OphiopogonPresetColorAnchors = {
  leaf: 0x2c5132,
  fruit: 0x3d63cd,
  bract: 0x467c4b,
  scape: 0x284a2d,
  crownBlossom: 0x2e5342,
  crownFoliage: 0x428046,
};

/**
 * slot-0 标准组合初值（锚点形态）：**林下地被中龄密丛盛果个体**——整株
 * 高锚 = **全典型带 0.15-0.30m**（NC State Dimensions Height 0.5-1 ft [9]
 * Verified 单源——族内最小端成员；Clemson 8-16 in〔20-40cm〕上界 40cm
 * 分置记档端域外）、**多 fan 密丛毯 + 藏叶下低出葶果层**（fan 8 × 叶
 * 10 = 80 真比例细线形叶卡近直立微弯密毯 + 葶 5 × 8 果位 = 40 钴蓝果
 * 点藏叶下——丛簇单元密丛最密端）、密簇 36-56° 窄角聚拢扇 × 微弯拱
 * 0.16。结构计数类（fanCount / fanLeafCount / scape 全组计数）与叶身份
 * 类（叶长宽比域）全槽恒等；槽差异全部落连续形态参数。
 */
export const OPHIOPOGON_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 = **全典型带 0.15-0.30m**（NC
   *  State Dimensions H 0.5-1 ft [9] Verified 单源——**族内最小端**：vs
   *  鸢尾 [0.30, 0.45] / 萱草 [0.90, 1.80] 跨成员差 3-12×，Baseline
   *  Diff 体量轴三档第三数据点；Clemson 20-40cm 分置上界 40cm 端域外
   *  记档——消费主带 15-30cm〔Spec 株高双口径裁定〕）；域语义 = 丛簇
   *  整株包络高（**低出型葶藏叶下——包络顶恒为叶丛顶**〔vs 萱草高出型
   *  葶顶即包络顶——葶高域 0.30-0.80 × h 语义自洽〕）。**同源风动树高
   *  锚**：3b 材质摆幅归一直读本域涌现值（草本三档——细线叶最高敏感
   *  候选，裁定 9）。【体量域机制 = 家族共性；域锚 = 本资产特有（园艺
   *  带 Verified 单源 [9] 工程映射）】 */
  heightDomain: [0.15, 0.15],
  /** 丛簇宽 / 整株高。**高≈宽等径矮丘主锚**（NC State Dimensions H
   *  0.5-1 ft × W 0.5-1 ft 双带同值 [9]——Habit Clumping/Mounding 等径
   *  矮丘 + Mounding 丘状；Baseline Diff 对账：oph ≈1.0 **回归 iris 等
   *  径主锚**〔萱草高出型为族带纵向例外〕——w/h ⊂ 族带 [0.53, 1.235]
   *  无需重锁）→ slot-0 = **1.00**；**不动几何只进包络读向**（物理冠
   *  幅涌现由 fanBaseRadius + fanSpread + fanArch + 叶长外伸共构——探
   *  针核涌现 w/h 对本值，越带即回调物理轴不动本设计位）。【机制 =
   *  家族共性；值 = 本资产特有（等径双带 Verified [9] 工程映射）】 */
  clumpWidthRatio: 1.0,
  /** 丛簇不对称（fan 方位抖动幅度缩放）。0.30 = 工程中位（沿族带——
   *  iris/hem 同值；走茎成垫丛簇方位规整度；槽 7 覆写抬升）。【机制 =
   *  家族共性；幅度 = 工程设定无现实基准】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡 ──
  /** 丛簇 fan 数。Spec Unknown②（fan 绝对数志书零句——照片 20-100 叶/
   *  丛带不承重 + Clemson 分株单位 8-10 叶/section [11] 弱锚）→ **工程
   *  定档 8** ⊂ 6-9 密丛带（Step 1 裁定 5 **密丛最密端**——族内卡数谱
   *  35〔iris〕/63〔hem〕/80〔oph〕单调密化第三档 + 走茎成垫多 fan 密
   *  植读向 [9][11]+P5；fan 8 × 叶 10 = 80 卡拓扑基，模块头）。【结构
   *  计数类：槽间恒等】；【fan 数机制 = 家族共性；值 = 工程设定
   *  （Unknown 绝对档工程定档——密丛带 + 丛幅带 + 预算位取档依据记
   *  档）】 */
  fanCount: 8,
  /** fan 内叶数（单 fan 细线形叶卡位——equitant 套迭二列基生成扇的卡
   *  位拓扑〔沿阶草属叶基生成丛禾叶状 [1][3] + 叶基部鞘状 [2]——族共
   *  性 fan 机制复用的现实基础〕）。志书无直句 → **工程定档 10** ⊂
   *  8-12 带（Clemson 分株 8-10 叶/section 上沿——**分株单位 ≈ 单 fan
   *  弱锚** [11] + 照片密丛读向）。【结构计数类：槽间恒等】【工程设定
   *  ——fan 采样计划位（弱锚带 + 预算折衷）】 */
  fanLeafCount: 10,
  /** fan 扇形展开角域下限（度——fan 平面内总展开角）。方向 = 「叶近直
   *  立上段微弯拱」（NC State "erect arching apically" [9] + Clemson
   *  "erect to arching" [11] + 照片 P1 直读——三源定性 Verified）→
   *  **工程定档 36°** 下限（**窄角聚拢 fan**——密丛毯读向主载体之一；
   *  vs 鸢尾 72-98 开展剑扇 ∥ 萱草 76-104 喷泉宽扇：**族内最窄端**；
   *  探针回调）。【机制 = 家族共性；值 = 工程设定（方向 Verified
   *  [9][11]+P1，绝对值工程）】 */
  fanSpreadMin: 36,
  /** fan 展开角域跨度（36-56° 域——fan 间展开散布：密聚 ↔ 微开展个体
   *  谱；全槽域 22-80° ⊂ 族内最窄带）。【同上】 */
  fanSpreadSpan: 20,
  /** fan 外弯拱曲率（**微弯最小端**——「上段微弯拱」[9][11]+P1 直读的
   *  曲率侧；**vs 鸢尾 0.38 外弯拱 ∥ 萱草 0.72-0.90 强下弯拱垂：族内
   *  弯垂谱最小端不重叠**——Step 1 裁定 4 叶姿态差分位；与 fanSpread
   *  展开侧两段共构 fan 姿态语言）。幅度 **0.16** = 工程设定（微弯主
   *  相中位；谱内 0.10-0.25）。【机制 = 家族共性；值 = 本资产特有
   *  （方向 Verified [9][11]+P1，幅度工程微弯档）】 */
  fanArch: 0.16,
  /** fan 基盘散布半径 / 整株高（fan 发射点自短缩茎基盘圆域的散布半径
   *  ——**走茎成垫散布读向**：地下走茎细长 [1] ＝ stoloniferous [3] ＝
   *  "forms a mat by runners" [9] 的丛簇内 fan 间散布几何位；密丛紧凑
   *  ↔ 走茎散开谱系载体）。**工程换算 0.34**（等径丛半宽 ~0.11m〔1.00
   *  × 0.22 / 2〕× 发射域 ~68% ≈ 0.075m / 0.22m——fan 发射点分布域；
   *  涌现冠幅对 clumpWidthRatio 探针核对〔丛幅 15-30cm [9] 换算〕）。
   *  【机制 = 家族共性；值 = 本资产特有（等径丛幅带 Verified [9] 工程
   *  换算）】 */
  fanBaseRadius: 0.34,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 细线形叶卡
   *  allometric 定比）。0.009-0.011 × h → 涌现宽 1.35-3.24mm ⊂ **真叶
   *  宽主锚 1.5-4mm 域**（FRPS 1.5-3.5 [1] ∥ FOC 2-4 [3] 微域差记档
   *  主锚 1.5-4——**极窄域志书双源**；Clemson ½-inch〔12.7mm〕显式
   *  outlier 冲突降权记档不承重；典型 ~2.2mm ⊂ FOC 2-4 主窗；下端
   *  1.35mm 微低于 1.5 下界属极端配对记档——同 iris 口径）；**叶长联
   *  合约束带**：0.009-0.011 × 长宽比 100-120 → 叶长 0.90-1.30 × h
   *  ≈ 14-39cm ⊂ 真叶长 10-50cm〔近直立微弯——叶长 ≈ 1.1 × h、外倾
   *  拱曲折减后叶顶 ≈ 包络高；探针核涌现带〕；fan 尺度差异轴主载体
   *  （槽 3/4 微幅覆写——叶:果层比例轴的 fan 尺度侧）。【机制 = 家族
   *  共性；值 = 本资产特有（真叶域 Verified [1][3] × allometric 映
   *  射）】 */
  leafWidthRatioMin: 0.009,
  /** 叶卡宽域跨度（比率域宽——fan 间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.0018,
  /** 叶卡长宽比域下限（叶长 = 宽 × 长宽比涌现——**细线形禾叶身份域**：
   *  推算域 ≈100-300 Spec Inferred [1][3]〔10-50cm × 1.5-4mm 配对〕
   *  的**园艺主窗典型带 100-120**（丛高 15-30cm × 叶宽 2-3mm 的典型
   *  配对 aspect；150-300 端 = 40-50cm 长叶野生端域外消费记档——
   *  Clemson 20-40cm 记档端部分覆盖）——**vs 鸢尾剑形 12.5-15.0 ∥ 萱
   *  草带状 26-36：族内最细端新端，细度谱系两个数量级跨度第三档**
   *  （Baseline Diff aspect 三档数据点）；真叶长/宽独立域的配对推断
   *  带承载；卡内线形近等宽渐尖轮廓 / 平行 3-7 脉弱表达归 3b SDF 内
   *  部）。【叶身份：槽间恒等】【长宽比域类 = 家族共性；值 = 本资产
   *  特有（真叶长/宽独立域配对推断 [1][3]——aspect 由长宽数值推导
   *  Inferred）】 */
  leafAspectMin: 100,
  /** 叶卡长宽比域跨度（100-120——细线形主形带；线形近等宽轮廓归 3b
   *  SDF 内部）。【叶身份：槽间恒等】【同上】 */
  leafAspectSpan: 20,

  /** 花葶构件（3a 消费——低出短葶竖线层藏叶下 + 着果公式结构基；苞片/
   *  果器官尺寸 = OPHIOPOGON_FRUIT_PARAMS 资产私有组）。 */
  scape: {
    /** 丛簇花葶数。志书无整株葶数直句（Unknown——P1 单丛低出花序 4-6
     *  读向弱锚）→ **工程定档 5** ⊂ 4-7 短葶数带中位（Step 1 工程定档
     *  带 + 果位账目位〔5 葶 × 8 果位 = 40 果位，模块头〕）。【结构计
     *  数类：槽间恒等】；【葶数机制 = 家族共性；值 = 工程设定（Unknown
     *  绝对档工程定档——带中位 + 果位账目位依据记档）】 */
    scapeCount: 5,
    /** 花葶高度比率域下限（高 / 整株高——**低出型谱位第三位**：「花葶
     *  长 6-15(-27) 厘米，**通常比叶短得多**」FRPS [1] ＝ "Scape 6-15
     *  (-27) cm, **much shorter than leaves**" FOC [3] 志书双源直句 +
     *  NC State "hidden in foliage" [9] 藏叶下园艺直证 + 葶:丛高比
     *  ≈0.3-0.8 Spec Inferred（P1 低于叶尖 / P5 双读 0.5-0.8×——D38
     *  终审：P5 高出性远距不可判读不承重于照片，低出身份承重链 = 志书
     *  双直句 + hidden + P1 直读）→ **0.30-0.80 × h** → 涌现 4.5-24cm
     *  （典型 0.55 × 0.22 ≈ 12cm ⊂ 志书 6-15(-27)cm 域；下端 4.5cm
     *  微低于 6cm 下界属极端配对记档）；**葶藏叶下——葶顶至多及叶半
     *  腰-近叶尖，整株包络顶恒为叶丛顶**（vs 鸢尾近等高 [0.68, 1.02]
     *  ∥ 萱草高出 [0.85, 1.00]——herb 契约 scapeHeight 族内谱位第三位
     *  〔T015.3 契约注释补记 D31.2〕）。【机制 = 家族共性；值 = 本资产
     *  特有（低出三源 Verified [1][3][9] + 比域 Inferred 工程映射）】 */
    scapeHeightMin: 0.3,
    /** 花葶高度比率域跨度（0.30-0.80——低出型全域带内散布；恒不破「葶
     *  藏叶下」谱位语义）。【同上】 */
    scapeHeightSpan: 0.5,
    /** 花葶径 / 整株高（葶管圆截面半径比——细圆截面显著细于细线叶宽的
     *  竖线-叶面粗细对比载体；葶径无直句 → **工程定档 0.003** ≈ 1.3mm
     *  径〔体量最小端同比率缩——vs 鸢尾 5.5mm / 萱草 6.7mm 径：族内最
     *  细；NC State 花序轴扁平 flattened peduncle [9] 单源记档——圆截
     *  面工程近似沿契约机制，藏叶下不可近读〕）。【机制 = 家族共性；
     *  值 = 工程设定（细圆截面定性 + 比例工程档）】 */
    scapeRadiusRatio: 0.003,
    /** 每葶短侧枝数。**0 = 纯总状单轴**（「总状花序」FRPS [1] ＝
     *  "Inflorescence a reduced panicle" FOC [3] ＝ Raceme NC State [9]
     *  ——**表述分置记档**（总状 ∥ 退化圆锥双语同构），消费读向 = 缩短
     *  总状相：单轴无侧枝——葶最简拓扑 = 短管 + 顶部果序段；**零值合法
     *  谱位第三例记档**〔reduced panicle 消费读向——branchT = [] 同空、
     *  D15 空组同构〕）。【结构计数类：槽间恒等】【机制 = 家族共性；
     *  值 = 本资产特有（花序结构三源 Verified [1][3][9] 表述分置消费
     *  裁定）】 */
    branchCount: 0,
    /** 短侧枝挂点 t 序列（长度 = branchCount = 0——空数组，零值谱位的
     *  数组侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位
     *  （空）】 */
    branchT: [],
    /** 每葶茎生叶数。**裸葶 = 0**（志书麦冬描述无茎生叶位〔FRPS/FOC
     *  全文零茎生叶句〕+ 低出短葶藏叶下无可见茎生叶位——**hemerocallis
     *  零值谱位第二例**〔caulineLeafT = [] 同空、D15 空组同构〕；vs 鸢
     *  尾 1-2 茎生叶非裸葶）。【结构计数类：槽间恒等】【机制 = 家族共
     *  性；值 = 本资产特有（裸葶缺位记载 Verified-by-absence [1][3]
     *  工程裁定）】 */
    caulineLeafCount: 0,
    /** 茎生叶挂点 t 序列（长度 = caulineLeafCount = 0——空数组）。【结
     *  构计数类：槽间恒等】【工程设定——采样计划位（空）】 */
    caulineLeafT: [],
    /** 葶管径向分段。**工程定档 4**（1-2mm 径细管的最简周向采样——藏
     *  叶下低出管无近景圆度消费；vs 鸢尾/萱草 radial 5 近景档——体量
     *  最小端缩档〔短管最简拓扑〕）。【结构计数类：槽间恒等】【工程
     *  设定（面数档）】 */
    radial: 4,
    /** 葶管环段数。**工程定档 3**（4.5-24cm 短管的轴向最简分段——低出
     *  藏叶下无近景消费；短管最简拓扑）。【结构计数类：槽间恒等】
     *  【工程设定（面数档）】 */
    segs: 3,
  },
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**年轻/新栽丛 /
 * 走茎 daughter 幼丛 ≈0.17m**（园艺带 [0.15, 0.30] 下段——NC State 走茎
 * daughter plants / 栽植语境 [9]；域 [0.15, 0.20] ⊆ 园艺带〔下界 0.15 =
 * 带界〕）。组合：体量域下移 + 冠幅比微收（0.94 幼丛紧凑）+ 基盘收
 * （0.28——幼龄 fan 聚拢）+ 展开角微收（32-50°）+ 外拱收（0.12 幼叶直
 * 立）。其余贴标准（小体量 = 尺度维差异非形态维——fan/葶结构计数恒等）。
 */
const OPHIOPOGON_SLOT1_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.17m（园艺带下段——走茎 daughter 幼丛；下界
   *  0.15 = 带界贴边）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.15, 0.05],
  clumpWidthRatio: 0.94,
  fanSpreadMin: 32,
  fanSpreadSpan: 18,
  fanArch: 0.12,
  fanBaseRadius: 0.28,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟老丛 ≈0.27m**（园艺带
 * 上段——NC State Dimensions 上端 0.30m 带界贴边〔Clemson 20-40cm 上界
 * 40cm 分置记档端域外〕；域 [0.23, 0.30] ⊆ [0.15, 0.30]）。组合：体量
 * 域上移 + 冠幅比放（1.06 成熟丛开展）+ 基盘放（0.40——多代走茎 fan 散
 * 布）+ 展开角放（40-62°）+ 外拱放（0.22 长叶微拱）。
 */
const OPHIOPOGON_SLOT2_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈0.27m（园艺带上段——上界 0.30 带界贴边；Clemson
   *  40cm 端域外记档）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.23, 0.07],
  clumpWidthRatio: 1.06,
  fanSpreadMin: 40,
  fanSpreadSpan: 22,
  fanArch: 0.22,
  fanBaseRadius: 0.4,
};

/**
 * slot-3 叶盛端组合（**叶:果层比例轴叶盛端**——fan 尺度大 + 果层深藏）：
 * **营养生长盛个体**（叶密毯厚 + 果层沉底——叶量主导相〔P5 密毯群植的
 * 个体内读向，Inferred〕）。组合：叶宽比域上移（0.0096-0.0112——fan
 * 尺度相对大 = 本资产 fan 尺度差异轴载体，涌现宽典型 ~2.3mm 贴真叶主窗
 * 上段）+ 冠幅比放（1.04 叶量宽展）+ 外拱放（0.22 叶重外弯）+ **葶高域
 * 低出带内下压**（0.32-0.55——果层深藏读向；恒不破低出语义〔葶顶至多
 * 及叶半腰〕）。
 */
const OPHIOPOGON_SLOT3_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  leafWidthRatioMin: 0.0096,
  leafWidthRatioSpan: 0.0016,
  clumpWidthRatio: 1.04,
  fanArch: 0.22,
  scape: {
    ...OPHIOPOGON_SLOT0_PROFILE.scape,
    /** 葶高域：叶盛端低出带内下压（营养相果层深藏——涌现 0.32-0.55 ×
     *  h，葶顶至多及叶半腰；恒 ⊂ 低出域 [0.30, 0.80] 不破谱位语义）。
     *  【本资产特有（营养相果藏读向 Inferred 工程映射）】 */
    scapeHeightMin: 0.32,
    scapeHeightSpan: 0.23,
  },
};

/**
 * slot-4 葶盛端组合（叶:果层比例轴葶盛端——fan 尺度小 + 果层近叶面）：
 * **盛果显读个体**（果点层略高隐现叶面——观果相显读端〔P4 蓝果点近叶面
 * 隐现读向，Inferred〕）。组合：叶宽比域下移（0.0086-0.0102——fan 相对
 * 小）+ 葶高域低出带内抬升（0.55-0.80——果层近叶面隐现；**恒不破低出语
 * 义**〔葶顶不高出叶丛——P5 双读「大多不高于叶尖」〕）+ 冠幅比收（0.92）
 * + 展开角微收（30-48° 叶束聚拢衬果点）。
 */
const OPHIOPOGON_SLOT4_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  leafWidthRatioMin: 0.0086,
  leafWidthRatioSpan: 0.0016,
  clumpWidthRatio: 0.92,
  fanSpreadMin: 30,
  fanSpreadSpan: 18,
  scape: {
    ...OPHIOPOGON_SLOT0_PROFILE.scape,
    /** 葶高域：葶盛端低出带内抬升（果显相——涌现 0.55-0.80 × h，果点
     *  层近叶面隐现；恒 ⊂ 低出域上段不破「葶藏叶下」语义〔P5 双读大
     *  多不高于叶尖〕）。【本资产特有（P4 果显读向 Inferred 工程映
     *  射）】 */
    scapeHeightMin: 0.55,
    scapeHeightSpan: 0.25,
  },
};

/**
 * slot-5 疏朗端组合（**疏密轴疏端**）：**开散丛个体**（fan 展开宽 + 基
 * 盘散布大——丛内透光疏朗读向；受光开展叶扇谱〔Inferred——"erect to
 * arching" [11] 开展端〕）。组合：展开角上移（54-80° 宽扇）+ 基盘放
 * （0.42 走茎散布）+ 外拱顶（0.25——本资产谱内最强微拱）+ 冠幅比顶
 * （1.12——本资产等径带上界）+ 丛形微散（asymmetry 0.34）。
 */
const OPHIOPOGON_SLOT5_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  clumpWidthRatio: 1.12,
  clumpAsymmetry: 0.34,
  fanSpreadMin: 54,
  fanSpreadSpan: 26,
  fanArch: 0.25,
  fanBaseRadius: 0.42,
};

/**
 * slot-6 密聚端组合（疏密轴密端）：**密列直立毯丛**（fan 展开窄 + 基盘
 * 紧聚——密植 / 走茎初代密丛读向〔Inferred——P5 密毯端 + sod-forming
 * [11]〕）。组合：展开角下压（22-38° 最窄扇）+ 基盘收（0.26 紧聚）+
 * 外拱收（0.10 最直立端）+ 冠幅比收（0.86 窄丛）+ 丛形规整（asymmetry
 * 0.26）。
 */
const OPHIOPOGON_SLOT6_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  clumpWidthRatio: 0.86,
  clumpAsymmetry: 0.26,
  fanSpreadMin: 22,
  fanSpreadSpan: 16,
  fanArch: 0.1,
  fanBaseRadius: 0.26,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散老丛）：**成熟开散老丛
 * ≈0.25m**（园艺带中上段 × 疏端的多维组合〔P5 密毯群植带的个体内读向
 * 上段——域 [0.20, 0.30] ⊆ 园艺带〕）。组合：体量域中上段 + 展开角放
 * （48-74°）+ 基盘放（0.40）+ 外拱放（0.24）+ 冠幅比高（1.10 开散宽丛）
 * + 丛形偏侧（asymmetry 0.36——路缘镶边 / 坡地偏侧展丛读向〔border
 * along paths [9][11] + P2 路缘语境帧〕）。
 */
const OPHIOPOGON_SLOT7_PROFILE: HerbShapeProfile = {
  ...OPHIOPOGON_SLOT0_PROFILE,
  /** 体量域：组合槽中上段 ≈0.25m（成熟开散丛——P5 密毯带个体上段；域
   *  ⊆ [0.15, 0.30] 园艺带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [0.2, 0.1],
  clumpWidthRatio: 1.1,
  clumpAsymmetry: 0.36,
  fanSpreadMin: 48,
  fanSpreadSpan: 26,
  fanArch: 0.24,
  fanBaseRadius: 0.4,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:果层比例 × 疏密**三差异轴展开——沿族先例
 * 〔iris 体量 × 叶:葶比例 × 疏密 / hem 体量 × 葶高出幅度 × 疏密〕同构：
 * 麦冬低出型葶藏叶下——叶:葶轴的读向为**果层深浅**〔slot-3 叶盛 = 果深
 * 藏 0.32-0.55 / slot-4 葶盛 = 果显 0.55-0.80——低出域 [0.30, 0.80] 带内
 * 浮动恒不破谱位语义〕；体量带 0.15-0.30m ⊆ 园艺带 [0.15, 0.30]（slot-1
 * 小体量 ≈0.17 / slot-0 锚全典型带 0.15-0.30 / slot-7 组合 ≈0.25 / slot-2
 * 大体量 ≈0.27——**族内最小端成员**；**fan 数与葶数轴不进槽差异**〔结构
 * 计数类跨槽恒等取 8 fan / 5 葶——表观密丛密度差异由 fanSpread /
 * fanBaseRadius 连续参数承载，缺口候选归族门〕）× 疏密（slot-5 疏朗
 * 54-80° / slot-6 密聚 22-38° / slot-7 组合疏端——**全槽展开角域 22-80°
 * = 族内最窄带**〔密丛窄角读向 vs iris 58-118 / hem 58-120〕；fan 姿态
 * 谱 fanArch 0.10-0.25 = **族内微弯最小端**〔vs iris 0.30-0.46 / hem
 * 0.72-0.90 不重叠〕）。**结构计数类**（fanCount / fanLeafCount /
 * scape.scapeCount·branchCount·caulineLeafCount·branchT·caulineLeafT·
 * radial·segs）与**叶身份类**（叶长宽比域 100-120）由差量展开继承**逐位
 * 恒等**（葶组嵌套对象经 scape 整组覆写展开——计数位逐位同值 = 面数与
 * rng 消费次数恒等的结构性保证）；槽差异全部落连续形态参数；**双卡分源
 * 位不在槽 profile**（preset 维——OphiopogonCardPresetId 槽外恒定）。
 * morphSeed 路由见 assets/asset_herb_ophiopogon.asset（Step 3a 交付）。
 */
export const OPHIOPOGON_SHAPE_PROFILES: HerbShapeProfile[] = [
  OPHIOPOGON_SLOT0_PROFILE,
  OPHIOPOGON_SLOT1_PROFILE,
  OPHIOPOGON_SLOT2_PROFILE,
  OPHIOPOGON_SLOT3_PROFILE,
  OPHIOPOGON_SLOT4_PROFILE,
  OPHIOPOGON_SLOT5_PROFILE,
  OPHIOPOGON_SLOT6_PROFILE,
  OPHIOPOGON_SLOT7_PROFILE,
];
