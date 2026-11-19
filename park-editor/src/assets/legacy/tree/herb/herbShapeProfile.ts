/**
 * runtime/procedural/tree/herb/herbShapeProfile —— 草本家族形态参数面**契约
 * （转正定稿）**（T015.1 Step 2 创建草案 2026-10-22 → **T015.2 第二例（萱草）
 * 真实消费转正定稿 2026-10-23**，D37.2——spine §6 D37 六步纪律；转正后修订走
 * 族级验收门 / D31.2 最小必要修订纪律，主代理判定留痕）。
 * **转正后修订记档**：T015.3 低出型谱位补记 2026-10-24（D31.2 最小必要修订
 * ——主代理授权留痕：scapeHeightMin 字段注释谱位列举补第三位「低出型
 * 〔ophiopogon 0.30–0.80——葶藏叶下〕」，文档级零字段结构改动〔typecheck
 * 编译恒等证〕；数值依据留资产 config ../ophiopogon/ophiopogonShapeProfile）。
 * **转正后修订记档二**：T015.4 有柄谱位补记 2026-10-25（D31.2 最小必要修订
 * ——主代理授权留痕：leafAspectMin 字段注释补「有柄谱位」——叶长语义收窄为
 * 叶片段长（柄叶二段首例 hosta：柄段配比归资产 config 卡内配比组），文档级
 * 零字段结构改动；数值依据留资产 config ../hosta/hostaShapeProfile）。
 * **转正后修订记档三**：T015.6 fanCount 零值谱位补记 2026-10-26（D31.2 最小
 * 必要修订——主代理授权留痕：fanCount 字段注释补「零值谱位（fan 构件缺位
 * 茎生体首例 hylotelephium——种级无基生叶句直证；fan 组空 D15 空组同构，
 * fanLeafCount 随之空转；数值依据留资产 config ../hylotelephium/
 * hylotelephiumShapeProfile）」，文档级零字段结构改动〔typecheck 编译恒等
 * 证〕）。
 *
 * 职责：草本（根状茎丛生多年生草本）家族的 shapeProfile 类型契约——自第一实例
 *      鸢尾（asset_herb_iris，T015.1）的消费需求定字段集（D20.3 / D37——无投机
 *      字段；字段消费点 = 其 config ../iris/irisShapeProfile 与 3a 几何实现）。
 *      草本 = 根状茎丛簇 + 基生叶扇（fan）+ 直立花葶的生活型（vs 乔木单干分层 /
 *      灌木多干分枝密生）——T015.1 Step 1 裁定 3 草本株型结构语言四轴结论：
 *      ①无木质骨架轴（承重 = 叶片 equitant 套迭互撑——fan 即结构）②无分枝
 *      层级递归（花葶单轴 + 一次性短侧枝）③着花 = 葶轴苞片鞘内 sequential 非
 *      枝端簇 ④体量中心在基部（叶扇为体量主体 + 花葶近等高竖线穿插）；叶卡
 *      SDF / 材质 / 风动 / LOD 派生 / 表示链 = tree Workflow 域直接继承（零契约
 *      级改动——不进本契约）。
 * 契约纪律（模块级承诺——T015.1 草案两档标注 → T015.2 第二例消费转正收口）：
 *   - **标注两档（转正定稿）**：【家族共性】= 字段机制语义为草本生活型共性读向
 *     （丛簇体量 / fan 构件 / 花葶竖线——消费点 = 鸢尾与萱草 config 字段注释
 *     与 3a 几何）；【工程设定】= 字段语义为**采样与预算计划位**（面数拓扑档 /
 *     挂点采样计划——值来自探针与校准回路，无 Spec 读向锚）；转正收口
 *     （T015.2 Step 1 裁定 1）：草案期候选标注全量升级【家族共性】
 *     ——23 字段经第二例逐字段核验零字段结构改动，族内谱位差分（葶高比率域
 *     近等高 ∥ 高出型 / 茎生叶 1-2 ∥ 裸葶零值）记档于对应字段注释。
 *   - **数值零出现**——契约只定义字段结构 / 语义 / 类型与消费点；一切数值依据
 *     （Spec 数值域、锚定值、fan/葶数带、实测校准记录）留在资产 config（鸢尾 =
 *     ../iris/irisShapeProfile；organization.md §3 语义与数值分离）；
 *   - 本文件只有类型与文档，零运行时——无工厂、无默认值对象、无常量。
 * 与三族契约的正交决策（T015.1 待裁决位 2/3；**四参考系并列记档**：阔叶单干
 * 椭球密度场 ∥ 针叶层状轮生 ∥ 灌木多干基盘丛发射场 ∥ 草本根状茎丛簇 + 基生
 * 叶扇 + 直立花葶）：
 *   - 骨架语言 = **根状茎丛簇 + 基生叶扇（fan）+ 直立花葶**：fanCount 个 fan 自
 *     根状茎基盘圆域发射（fanBaseRadius——二歧分枝的 fan 间散布），每 fan =
 *     fanLeafCount 枚**大型真比例叶卡**自基盘放射成扇（fanSpread 展开角域 +
 *     fanArch 上段外弯拱——equitant 套迭 2 列基生成扇的几何侧）+ scapeCount 支
 *     花葶自 fan 中心抽出为竖线穿插（scapeHeight 比率域族内谱位——近等高
 *     〔iris〕∥ 高出型〔hemerocallis——葶恒为最高构件〕，转正记档见字段注释）；
 *     **fan 不是灌木干的退化，是异构构件**（Step 1 裁定：干 = 木质圆柱 + 分枝
 *     递归 + 皮 ↔ fan = 大型叶卡直接自基盘放射）——vs 灌木契约五处正交：
 *     ①不含 basalStemCount / stemLean / stemCurve 干群姿态组（fan 无木质干轴；
 *     fan 姿态由 fanSpread + fanArch 叶级两段承载）；②不含 childPlan 分枝递归
 *     与 levels 枝级链（花葶单轴 + 一次性短侧枝 branchCount / branchT——无
 *     branch_level 递归）；③不含 clusters* / cardKeepRatio / channel* 密度采样
 *     组（fan 叶为**结构位非密度采样**——每叶必在，丛簇满度由 fanCount ×
 *     fanLeafCount × fanSpread 结构性涌现，无存活映射）；④不含 stemMaterial
 *     皮语言组（草本无皮——花葶绿归 3b 材质色）；⑤不含 envelopeType /
 *     shearedSurface 包络双形位（草本无修剪消费形制；preset 维零契约位——观花
 *     类 preset 经卡内容分源不改形态参考系，双卡 rng 恒等由「preset 不进
 *     profile」结构性保证）；
 *   - 体量域机制 = **heightDomain 逐槽域**（shrub 契约同构机制——mume 资产侧
 *     先例升格家族字段的第三代消费；草本消费带典型低矮〔鸢尾 0.3–0.45m〕；
 *     域本体是连续形态参数——体量轴槽内展开，rng 消费次数不随槽变；**同源
 *     风动树高锚**：3b 材质摆幅归一直读本域涌现值，契约不含独立风动锚字段）；
 *   - 叶语言 = **大型真比例叶卡 1:1**（vs 灌木/阔叶卡 = 叶量质量单元抽象——
 *     草本基生大叶即体量主体，叶卡与真叶近 1:1 同「朵级真比例花卡」口径）；
 *     叶尺度域**比率化到丛簇高涌现值**（leafWidthRatio 域——allometric 定比，
 *     避免叶绝对域与 heightDomain 双绝对域冲突；fan 尺度差异轴经本域槽内展开
 *     〔vs 灌木卡尺寸域槽间恒等——草本 fan 尺度即体量读向主载体之一〕）；叶
 *     长宽比域 = 剑形叶**叶身份**（槽间恒等）；卡内剑形轮廓 / 中部略宽 / 平行
 *     纵脉 / 缘齿载波归 3b SDF 内部；
 *   - 丛簇包络 = clumpWidthRatio 等径轮廓比率位（草本高≈宽丛簇的参考系锚）
 *     + clumpAsymmetry 方位抖动（**消费语义沿 T009.3 教训族**：clumpWidthRatio
 *     不动几何只进包络读向 / 丛簇代理与探针 w/h 核对参考系，物理冠幅涌现由
 *     fanBaseRadius + fanSpread + fanArch + 叶长外伸共构）；vs 灌木 envelope*
 *     密度场形态组五字段（壳层 / 芯层 / 地板）整体不进——无密度场语言；
 *   - 器官账目组不设（花果账目三判据归各资产 Step 1 裁定——草本首例鸢尾花
 *     建账 / 果不建模 / 苞片与茎生叶建账，参数归资产侧 organ 组；族内花葶
 *     着花语言共性经第二例〔萱草 T015.2〕再评**仍资产私有**——organ 组不进
 *     契约〔两例一致，转正记档〕）；皮语言组不设（见上）；风动 / 叶色 /
 *     花色不进契约（3b 资产侧语言位）。
 * 槽间恒等纪律（多形态槽资产的面数恒等与确定性保证）：**结构计数类**字段
 *      （fanCount / fanLeafCount / scapeCount / branchCount / caulineLeafCount /
 *      branchT·caulineLeafT 数组长度 / scape.radial·segs）跨槽恒定——计数类
 *      改值即改面数与 rng 消费次数；**叶身份类**（叶长宽比域）槽间不动（剑形
 *      叶身份）；**连续形态参数**（体量域 / 丛簇包络 / fan 展开与拱曲 / 叶宽比
 *      域 / 葶高与葶径比例 / 不对称）承担全部槽差异；**rng 无条件消费纪律**
 *      （消费次数与数据分支无关——fan 位 / 叶位 / 葶位 / 侧枝位 / 茎生叶位 /
 *      苞片位 / 花位候选足额消费后按规则路由或丢弃，葶分配到 fan 的选取为零
 *      rng 确定性规则〔rank 错位选取〕，花位自苞片位零 rng 派生）。
 * 边界：家族类型层，不进 ProceduralBuild 公共签名（build 只做 slot → profile
 *      路由，见资产入口文件）；比率字段以 heightDomain 涌现株高为基（叶宽比 /
 *      葶高比 / 葶径比 / 基盘散布半径比同基）；角度字段以度存、弧度算；**颜色
 *      字段为零**（草本无皮语言组——花葶绿 / 叶色 / 花色全归 3b 资产侧色锚）。
 */

/**
 * 丛簇体量与包络（3a 几何消费：体量轴 / 丛簇代理与探针 w/h 参考系 / fan 方位
 * 散布幅度）。
 */
export interface HerbClumpProfile {
  /** 本槽形态参数域整株高 [min, span]（米）——几何侧涌现株高 = min + rng()×span，
   *  rng 消费次数不随槽变（体量轴槽内展开，连续形态参数非结构计数）；域语义 =
   *  丛簇整株包络高（含花葶顶部——草本整株带消费档）；**同源风动树高锚**（3b
   *  材质摆幅归一的树高基准——锚同步轮直读本字段涌现值，契约不含独立风动锚
   *  字段）。【家族共性】（连续——体量差异轴主载体） */
  heightDomain: readonly [number, number];
  /** 丛簇宽 / 整株高（高≈宽等径轮廓的比率位——草本丛簇包络参考系锚；**不动
   *  几何只进包络读向**：物理冠幅涌现由 fanBaseRadius + fanSpread + fanArch +
   *  叶长外伸共构，探针核涌现 w/h 对本值——越带即回调物理轴不动本设计位）。
   *  【家族共性】（连续） */
  clumpWidthRatio: number;
  /** 丛簇不对称强度 0–1（fan 方位抖动幅度缩放——根状茎二歧分枝方位的规整度
   *  载体；偏侧丛个体由本值抬升）。【家族共性】（连续） */
  clumpAsymmetry: number;
}

/**
 * fan 构件与基生叶卡（3a 几何消费：fan 位发射 / fan 内叶位扇形排布 / 叶卡尺度；
 * 3b 材质消费叶卡 SDF 域参数）。fan = equitant 套迭 2 列基生成扇的异构构件
 * （无木质干轴——fan 即结构）；fan 内叶序方位语言（2 列互套 ± 展开序）归 3a
 * 零 rng 确定性实现。
 */
export interface HerbFanProfile {
  /** 丛簇 fan 数（根状茎二歧分枝顶端的 fan 总数——丛簇拓扑基；fan 绝对数志书
   *  无直句〔Unknown 类〕，值归资产 config 工程定档）。**零值谱位**（转正后
   *  D31.2 补记 T015.6）：fan 构件缺位茎生体首例 hylotelephium——种级无基生
   *  叶句直证（成株观感主体 = 茎 + 茎生叶；fan 组空 D15 空组同构，fanLeafCount
   *  随之空转；数值依据留资产 config ../hylotelephium/hylotelephiumShape
   *  Profile）。【结构计数类：槽间恒等】（fan 数 × 逐 fan 叶位 = 叶面数与 rng
   *  消费次数的结构性来源；表观丛密度差异由 fanSpread / fanBaseRadius 连续
   *  参数间接表达）。【家族共性】 */
  fanCount: number;
  /** fan 内叶数（单 fan 剑叶卡数——fan 的卡位拓扑基；志书无直句，值归资产
   *  config 工程定档〔照片读向带〕）。【结构计数类：槽间恒等】【工程设定——
   *  fan 采样计划位】 */
  fanLeafCount: number;
  /** fan 扇形展开角域下限（度，**fan 平面内总展开角**——min + rng×span；窄角 =
   *  直立聚拢 fan、宽角 = 开展放射 fan；「近直立微弯上段外弯」的展开侧，疏密
   *  读向主载体之一）。【家族共性】（连续） */
  fanSpreadMin: number;
  /** fan 扇形展开角域跨度（度，rng 域宽——fan 间展开散布）。【家族共性】
   *  （连续） */
  fanSpreadSpan: number;
  /** fan 外弯拱曲率强度 0–1（剑叶上段向外弯拱的弯曲——「稍弯曲」读向的曲率
   *  侧；与 fanSpread 展开侧两段共构 fan 姿态语言）。【家族共性】（连续） */
  fanArch: number;
  /** fan 基盘散布半径 / 整株高（fan 发射点自根状茎基盘圆域的散布半径——丛簇
   *  基收聚 ↔ 散开的谱系载体；二歧分枝 fan 间散布的几何位）。【家族共性】
   *  （连续） */
  fanBaseRadius: number;
  /** 叶卡宽域下限（**宽 / 整株高** 比率，min + rng×span——草本大型真比例叶卡
   *  1:1，尺度比率化到整株高涌现值〔allometric 定比，避免叶绝对域与
   *  heightDomain 双绝对域冲突〕；fan 尺度差异轴主载体〔vs 灌木卡尺寸槽间
   *  恒等——草本 fan 尺度即体量读向〕）。【家族共性】（连续——fan 尺度
   *  差异轴载体） */
  leafWidthRatioMin: number;
  /** 叶卡宽域跨度（宽 / 整株高 比率域宽）。【家族共性】（连续） */
  leafWidthRatioSpan: number;
  /** 叶卡长宽比域下限（min + rng×span——叶长 = 宽 × 长宽比涌现；剑形纵长主形
   *  的身份域，真叶长/宽独立域的配对推断带承载；卡内剑形轮廓 / 中部略宽 /
   *  平行纵脉 / 缘齿载波归 3b SDF 内部不进本域）。**有柄谱位**（转正后 D31.2
   *  补记 T015.4）：柄叶二段物种〔hosta 首例——显式长柄 + 叶片离散结构〕叶长
   *  语义收窄为**叶片段长**，柄段配比归资产 config 卡内配比组（数值依据留
   *  资产 config）。【叶身份：槽间恒等】
   *  【家族共性】（长宽比域类机制） */
  leafAspectMin: number;
  /** 叶卡长宽比域跨度。【叶身份：槽间恒等】【家族共性】 */
  leafAspectSpan: number;
}

/**
 * 花葶构件（3a 几何消费：葶位选取 / 葶管发射 / 侧枝与茎生叶挂点 / 苞片花位
 * 派生基）。花葶 = 自 fan 中心抽出的直立单轴竖线（无分枝递归——顶部一次性
 * 短侧枝 + 中下部茎生叶）；葶分配到 fan 的选取为零 rng 确定性规则（rank 错位
 * 选取——rng 消费恒等的结构性保证之一）；葶顶部苞片 / 着花 / 花器官尺寸 =
 * 器官账目（资产侧 organ 组，本组只承载葶结构语言）。
 */
export interface HerbScapeProfile {
  /** 丛簇花葶数（自 fan 中心抽出的葶总数——近等高竖线穿插的拓扑基；「花葶:
   *  叶丛近等高」的竖线密度读向）。【结构计数类：槽间恒等】（葶数 × 葶内拓扑
   *  = 葶面数与 rng 消费次数的结构性来源）。【家族共性】 */
  scapeCount: number;
  /** 花葶高度比率域下限（**高 / 整株高**，min + rng×span——**葶高比率域族内
   *  谱位**（转正广义化 T015.2：iris 读向为谱位之一非全族语义）：近等高
   *  〔iris 0.68–1.02——花葶与叶丛近等高至略高出 / 略低于叶上端的双口径域
   *  重叠读向〕∥ 高出型〔hemerocallis 0.85–1.00——葶恒为最高构件，葶顶即
   *  整株包络顶〕∥ 低出型〔ophiopogon 0.30–0.80——葶藏叶下，葶顶至多及
   *  叶半腰-近叶尖〕；葶高竖线穿插比例的差异轴载体）。【家族共性】（连续） */
  scapeHeightMin: number;
  /** 花葶高度比率域跨度（rng 域宽——葶群高度散布）。【家族共性】（连续） */
  scapeHeightSpan: number;
  /** 花葶径 / 整株高（葶管圆截面半径比——细圆截面显著细于剑叶宽的竖线-剑面
   *  粗细对比载体；光滑无毛无棱的单轴管）。【家族共性】（连续） */
  scapeRadiusRatio: number;
  /** 每葶短侧枝数（葶顶部一次性短侧枝——**无分枝递归**的一次性二歧位；着花
   *  公式的侧枝构件）。【结构计数类：槽间恒等】【家族共性】 */
  branchCount: number;
  /** 短侧枝挂点 t 序列（沿葶轴弧长——「顶部常有」的顶部域采样计划；长度 =
   *  branchCount）。【结构计数类：改值即改面数与 rng 消费数——槽间恒等】
   *  【工程设定——采样计划位】 */
  branchT: number[];
  /** 每葶茎生叶数（葶中下部小型剑叶卡——**零值合法谱位**（转正记档 T015.2）：
   *  1–2 茎生叶〔iris——非裸葶读向〕∥ **0 裸葶**〔hemerocallis——leafless
   *  直句，caulineLeafT = [] 同空、D15 空组同构〕）。【结构计数类：槽间恒等】
   *  【家族共性】 */
  caulineLeafCount: number;
  /** 茎生叶挂点 t 序列（沿葶轴弧长——「中、下部」域采样计划；长度 =
   *  caulineLeafCount）。【结构计数类：槽间恒等】【工程设定——采样计划位】 */
  caulineLeafT: number[];
  /** 葶管径向分段（管周向顶点数——细管的近景圆度档）。【结构计数类：槽间
   *  恒等】【工程设定（面数档）】 */
  radial: number;
  /** 葶管环段数（管轴向前向分段——与葶长级匹配；侧枝管同拓扑消费）。【结构
   *  计数类：槽间恒等】【工程设定（面数档）】 */
  segs: number;
}

/**
 * 草本家族 shapeProfile：两个扁平组 extends 合并（字段访问路径扁平——
 * profile.fanCount 等直读）+ 一个嵌套组。首实例（鸢尾）的槽组合、数值锚定、
 * 器官参数组与实测校准记录见 ../iris/irisShapeProfile（本契约只定字段语义与
 * 纪律，不落数值）；观花类 preset 为 preset 维消费后映射位——**零契约字段**
 * （preset 不进 profile = 双卡 rng 恒等的结构性保证，schema 层面无 preset
 * 寻址路径）。
 */
export interface HerbShapeProfile
  extends HerbClumpProfile,
    HerbFanProfile {
  /** 花葶构件参数（结构见 HerbScapeProfile）。【结构计数类：槽间恒等】 */
  scape: HerbScapeProfile;
}
