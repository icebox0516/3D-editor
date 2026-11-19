/**
 * runtime/procedural/tree/nigra/nigraShapeProfile —— 紫竹 shapeProfile 数值面
 * （T030.2 Step 2，竹族家族契约**第二例实例化 = 契约转正定稿同 Step**——
 * 契约 = ../bamboo/bambooShapeProfile（BambooShapeProfile 定稿 2026-11-10，
 * D37.2——本文件即其第二真实消费者，32 字段全消费锚点；**本 Step 即转正
 * 承载位**：字段集逐字段复核零增删/改名/类型变化，culmMaterial 组语义
 * 轻量修订〔龄相谱两端锚——S1–S4 分段插值端点扩展〕随转正留痕契约侧）。
 *
 * 职责：紫竹 *Phyllostachys nigra* (Lodd. ex Lindl.) Munro（异名 *Bambusa
 *      nigra* 等 [1][2]；**生产对象 = 原变种 var. nigra〔紫黑秆〕——毛金竹
 *      var. henonis 绿秆高大变种域外不混入 Spec §1**）禾本科竹亚科刚竹属
 *      中型常绿散生竹（竹族第二成员 + 观秆色卡谱系首位承证）丛单元体量 /
 *      独秆分节骨架 / 枝盘叶簇卡 / 龄相色组的**数值面**。全部数值依据
 *      docs/research/nigra-reference.md（**Spec Version 1.0**，2026-11-10
 *      落盘 + 主代理采样终审通过附 2 修正项〔枝下高比照片承重撤除——数值
 *      Unknown 定性读向保留 / DB11 计量用字改正〕；开工前 Spec Version
 *      一致性校验通过〔任务书头 @1.0 = 当前 Spec 1.0〕）紫竹自己的现实
 *      事实重定（家族共性事实引用 moso-reference.md @1.0 锚——差异面口径
 *      D26）；逐字段三标注 + Evidence Status 沿族先例组织。
 *      **先例的数值是证据不是家族真理**（organization.md §3——nigra 不
 *      沿用毛竹数值，仅机制语义与密度/卡尺度工程校准带从族先例起步）。
 *
 * ── Step 1 裁定（030.2 任务书待裁决位 1–9，2026-11-10——执行依据不再
 *    复议）→ 字段落位 ──
 *   契约转正定稿 = 本 Step 承载（位 1——结构预核零新字段位零新材质通道
 *   canopy 通道适用，转正复核无结构性障碍预告成立）；**第二卡 = 成熟紫黑
 *   相**（位 2——两态证据成立：常态混龄相〔绿秆+转色秆+紫黑秆三色混置
 *   Spec §6 Verified〕∥ 成熟紫黑相〔以紫黑为主〕；default = 常态混龄沿
 *   moso 先例 per-culm ageT 抖动承载，mature 卡 = ageT 分布重映射〔3b
 *   材质侧，几何/深度跨卡恒等 D44 #3 不破——幼绿秆已在 default ageT
 *   低段承载〕；与 moso powder 卡方向差异记档：moso 幼相特化〔新竹
 *   白粉〕∥ nigra 成熟相特化〔紫黑为主〕——物种观秆价值位差异非结构
 *   差异）；**紫黑秆表达 = ageT 龄相通道复用**（位 3——绿→紫黑转变即
 *   龄相本身 Spec §5 转变时序三源同向 Verified；S1–S4 四点谱沿 ageT
 *   分段插值 = moso 两点 lerp 的端点扩展**非新通道**，中间谱位锚 =
 *   本表 NIGRA_PRESET_COLOR_ANCHORS S2/S3 键；**竿环高于箨环或两环
 *   等高**〔毛竹秆环低于箨环——Spec §4 近景差分轴〕→ nodeRidgeScale
 *   较 moso 0.5 上调 0.7〔参数面非结构〕；幼秆白粉弱读向归 ageT 低段
 *   属性不建独立色层路由；节部弱节律差〔存在 Verified / 方向 Unknown〕
 *   归 3b——幅度假定方向不定记档）；**LOD 档位沿族带零新带**（位 4——
 *   §5.2 竹族行锁定值共享不为成员开带；体型缩小 × 丛秆数工程定档总账
 *   落带内，见预算账目节）；canopy 独立通道沿 moso 复用（位 5——
 *   buildNigraCanopyGeometry 工厂归 3a，BroadleafCanopyProxy 簇场结构
 *   性不适用同判）；**丛结构 = 散生密集端数值差异双式位不动**（位 6——
 *   「密集小丛」为散布半径/间距 config 值域密集端**非丛生式**〔丛生式 =
 *   合轴丛生基部抱团留 030.3 孝顺竹首证辨析记档防误落〕；差异全落
 *   config 数值面家族契约零新字段）；风动两尺度沿承（位 7——aBend/
 *   aSeed 语义全沿 moso；丛高锚同源直读 heightDomain 主秆涌现值；
 *   **nigra 秆细〔1–3cm〕径高比小于 moso——悬臂敏感度偏柔读向为参数面
 *   输入** = tipDroop 静态弯垂带较 moso 上移承载，风致摆幅幅度域无专项
 *   来源沿 moso 语义值不外推；北京 2–3m 区域缩小相不取——物种口径
 *   4–8m）；Harness 消费与基线回填归 3a（位 8——bambooFamilyHarness
 *   族级断言 + 基线 nigra 行实测回填，030.1h 消费路径）；id 避让 PASS
 *   （位 9）。
 *
 * ── 近缘差分参数落位（vs 毛竹——骨架语言同源不复述，任务书 Step 1
 *    记档五轴的差异面数值位）──
 *   ① 秆色相 = culmMaterial 两端锚 S1 绿 0x6b774c / S4 紫黑 0x574f53 +
 *      色锚表 S2/S3 中间位（材质 ageT 四点谱 vs moso 两点 lerp——观秆
 *      第一识别轴）；
 *   ② 体型与丛构 = heightDomain 全槽 ⊆ [4.2, 8.0] ⊂ 物种带 4–8m（锚
 *      6.0m ≈ moso 0.48 倍）+ culmDiameter 1.1–2.8cm ⊂ 园林常态 1–3cm
 *      + 密集小丛〔culmCount 11 × clumpRadius 0.8 vs moso 5 × 2.2——
 *      丛密度 5.5 株/m² vs 0.33 株/m² ≈ 16 倍密集〕；
 *   ③ 节部比例 = nodeRidgeScale 0.7（两环均隆起、竿环≥箨环 Verified）
 *      vs moso 0.5；
 *   ④ 叶簇上限收紧 = 末级小枝 2–3 叶〔vs 毛竹 2–4——Spec §4 Verified
 *      双源〕归 3b 卡内 SDF 叶数非卡数（clusterCardT/卡尺寸不因叶数变
 *      ——锚记档色锚表注释）；
 *   ⑤ 消费语境（庭园点缀丛/沿建筑条带/屏障密植——矮篱档不适用 Spec
 *      §8 裁定）= T003/场景线联动记档不进参数面（moso 同口径）。
 *
 * ── rng / posHash 确定性设计（3a 几何消费纪律，模块级承诺——沿 moso
 *    结构三段式）──
 *   ① **rng 无条件消费**：每秆 7 draw（秆高 / 胸径 / 倾角 / 倾角方位 /
 *      枝下高比 / 枝展幅 / 梢部弯垂）+ 每卡候选 3 draw（卡宽 / 卡长宽比 /
 *      卡翻卷姿态）× 144 候选/秆 = **439 draw/秆 × 11 秆 = 4,829
 *      draw/丛**——跨槽恒等、跨 LOD 档恒等、与数据分支无关（卡候选 =
 *      nodeCount 36 × branchesPerNode 2 × clusterCardT 2 = 144/秆**足额
 *      消费**后按枝下高段 / whorlKeepRatio 丢弃——丢弃 = 消费后映射；
 *      Low/Canopy 档的连续秆 / 梢团卡 / 叶幕壳全部自同一消费流映射
 *      派生）；
 *   ② **posHash 确定性派生零 rng（3 位，hyl/misc 先例——头注记档
 *      义务）**：秆位散布（clumpRadius 圆域 r,θ）/ per-culm 龄相参数
 *      （culmAgeMix 谱宽内散布——驱动 3b 秆色 S1–S4 谱与 mature 卡
 *      重映射）/ 卡色统计 jitter（3b aLeafRand 类）——全部确定性 hash
 *      派生不进 rng 流；
 *   ③ **双卡同流**（default ∥ mature）：preset 维零 profile 字段
 *      （BambooShapeProfile 无 preset 寻址路径）= 双卡 rng 恒等的结构性
 *      保证（herb 观花类卡内容分源同构）；**mature 卡零几何差分**——
 *      成熟紫黑相 = 3b ageT 分布重映射（色层路由非几何二态，
 *      presetSplitsGeometry 不触发）。
 *
 * ── 拓扑预算算术摘要（模块头账目 vs 数据行一致性 + 拓扑展开——tests
 *    参数面自检断言锚数据，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕；
 *    涌现保留数随 seed 由枝下高段/存活规则确定——账目取结构性上界。
 *    **密集小丛预算适配记档（位 4 预警的参数面侧回应）**：按 moso 单秆
 *    构型逐秆线性外推 15–20 秆则 High 与 Canopy 双撞带（Canopy 秆线管
 *    15–20 × 32 = 480–640 vs ≤600；High 单秆 691 级 × 15–20 同超）——
 *    本表以「丛秆数工程定档 11 × 单秆管面随秆细降档〔radial 6→5〕×
 *    节位数随体型缩〔60→36〕」三联动落带，四档初账全带内；3a 构型适配
 *    余量 = Mid stride 取整向 / 梢团卡数 / 壳合并〔位 4 主位「秆线管/
 *    管段按丛剪影合并或降每秆管面」为实测出带时的 3a 备选，初账未触发〕；
 *    实测出带按 lod-spec §5.3 调几何重测，**修带为族级动作须报主代理**）──
 *    候选账：卡候选 = culmCount 11 × nodeCount 36 × branchesPerNode 2 ×
 *      clusterCardT 2 = **1,584 卡候选/丛**（枝盘实留 ≈ 11 × 13–16 盘 ×
 *      2 × 2 ≈ 572–704 卡——枝下高比域 0.55–0.65 × 节数 36 结构性涌现
 *      13–16 盘 < moso 涌现 32–38〔位 4 记档方向〕；nigra 枝盘数无实测
 *      来源 Spec §2 Unknown——工程推导值不冒充现实锚）；
 *    **High 初账（真节几何）**：每秆 = 秆管 36 段 × radial 5 × 2 = 360 +
 *      顶帽 5 + 节环上界 16 盘 × 10 = 160 + 卡上界 16 × 4 × 2 = 128 →
 *      ≈653/秆 × 11 = **≈7,183** ⊂ 候选带 High ≤8000 ✓（带内 90% 位）；
 *    **Mid 初账（真节简化——radial 4 派生 + 节环并入节段轮廓 + 枝盘
 *      stride 2）**：每秆 = 秆管 36 × 4 × 2 = 288 + 顶帽 4 + 卡 8 盘 ×
 *      4 × 2 = 64 → ≈356/秆 × 11 = **≈3,916** ⊂ Mid 2000–4000 ✓（上端
 *      带内——moso 3,785 上端先例同型；stride 取整向与梢卡数归 3a 探针
 *      定档）；
 *    **Low 初账（连续秆 + 梢团卡退化）**：每秆 = 连续管 segs 12 × 5 ×
 *      2 = 120 + 梢团卡 8 × 2 = 16 → 136/秆 × 11 = **≈1,496** ⊂ Low
 *      700–1600 ✓（带内 94% 位）；
 *    **Canopy 初账（整丛叶幕壳——丛内合并，位 5 预算关键位）**：秆线管
 *      4 × 4 × 2 = 32 + 壳卡 2 × 2 = 4 → 36/秆 × 11 = **≈396** ⊂
 *      Canopy ≤600 ✓（位 4 预警 15–20 秆外推 480–640 撞带——11 秆
 *      定档规避）；Mid/Low/Canopy 派生参数（radial 档位 / stride / 梢团
 *      卡数 / 壳合并）归 3a——探针实测回填基线 nigra 行（位 8），越带
 *      报回主代理不自行调带。
 *
 * ── 自检断言清单（供 3a 测试落地——tests 参数面自检，逐条可机判）──
 *   A1 算术摘要一致性：culmCount 11 / nodeCount 36 / branchesPerNode 2 /
 *      clusterCardT.length 2 / radial 5 / segs 12 / 候选 1,584 / rng
 *      4,829——模块头摘要数字与 profile 数据行逐位一致（笔误拦截）；
 *   A2 计数/身份类跨槽恒等：8 槽 diff——culmCount / nodeCount /
 *      branchesPerNode / clusterCardT / culmTopology / culmTaper /
 *      internode 全组 / culmMaterial 全组 / 卡宽与长宽比域 / nodeRidgeScale
 *      逐位全等；槽差异 ⊆ 连续形态白名单（本资产实际使用 10 键：
 *      heightDomain / 直径域 / 倾角域 / tipDroop 域 / branchReach 域 /
 *      culmAgeMix ⊆ familyContinuousKeys 15 键全集——bambooFamilyHarness
 *      同一白名单消费）；
 *   A3 rng 账目断言：build 全程 draw 计数 = 4,829（跨槽恒等、跨 LOD 档
 *      恒等——探针计数注入）；
 *   A4 拓扑展开断言：High 上界 ≈7,183 ≤ 8,000；Mid ≈3,916 ⊂ 2,000–
 *      4,000；Low ≈1,496 ⊂ 700–1,600；Canopy ≈396 ≤ 600（实面探针
 *      回填后复核 + 基线 nigra 行回填〔位 8——030.1h 消费路径 moso 行
 *      同构〕）；
 *   A5 internode 归一不变量：Σ(节间长) = 涌现秆高（曲线缩放恒等）+
 *      三段序 base 0.18 < mid 1.75 > tip 0.50（基密-中长-梢短身份序）；
 *   A6 中部节间绝对值校准（本资产特有断言——Verified 带锁定）：锚秆高
 *      slot-0 域中值 6.0m ÷ nodeCount 36 × internodeMidRatio 1.75 =
 *      29.2cm ⊂ 中部节间长 25–30cm（Spec §2 FRPS/FOC 双源 Verified）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown→工程定档：枝下高比（Spec §3 数值 Unknown——照片双问分歧不
 *   承重撤除〔终审修正项①〕，可复现定性读向「裸秆段存在、叶幕集中上
 *   半段」+ 观秆露秆语义 → **工程定档 0.55–0.65**〔冠部占秆高 35–45%
 *   = 伞状冠盖读向 Spec §3 Inferred [9] 同向；非现实数值锚——DB11「分枝
 *   较低」为栽植母竹规格口径分立不承重〕）；枝展幅（志书无枝长直句
 *   Unknown → 伞状冠盖判读 [9] + moso 异速比例带参照 → **工程定档
 *   0.45–0.75m**——锚秆高 7.5–12.5% 偏展档）；梢部弯垂幅度（Spec §6
 *   姿态变体 Inferred 单源 [9] + 位 7 秆细偏柔读向 → **工程定档
 *   0.48–0.66/秆**——高于 moso 0.42–0.58 为偏柔参数面输入，风致摆幅
 *   不外推）；全秆节数（Spec §2 Unknown → 中部节间 25–30cm Verified
 *   反推 **36 节**〔锚秆高 6.0m × midRatio 1.75 ÷ 29.2cm 带内上中段〕
 *   ——节数本身不冒充现实锚）；丛秆数（散生无固定丛秆数恒量〔moso §8
 *   锚〕+ 密集小丛照片 15–20 秆 [9] 单源 Inferred + 预算带约束 →
 *   **工程定档 11**〔密度 5.5 株/m² ⊂ 成林 5–8 株/m² DB11 Verified；
 *   照片密集上端为变体读向不进结构计数——秆数轴槽间恒等，显著低于
 *   照片带已记档归族门密度横照复核〕）；丛径（Spec §8 折算 ≈1.5–2m
 *   Inferred → 2 × clumpRadius 0.8 = 1.6m 带中值）。不取记档：北京
 *   北缘园林 2–3m 区域缩小相（Spec §2 Verified 区域谱——位 7 物种口径
 *   4–8m）；秆径极值 5cm（FRPS 极值口径——园林常态带 1–3cm Inferred
 *   取档，极值域外）。不建模：箨 / 花果 / 笋（Step 1 三不建复核成立
 *   ——箨耳紫黑/箨舌紫为幼秆期数周过渡相不承重〔本种特有物候核对零
 *   新增〕）；壁厚约 3mm（立秆无剖面/切口视面——契约记档不立参数
 *   位）；竹鞭 / 地下系统（地下不进地上几何）；毛金竹 var. henonis
 *   绿秆变种（域外不混入 Spec §1）；转变期斑相（S2 点斑 / S3 密斑——
 *   材质 ageT 谱承载非器官建模，Step 1 记档）；幼秆柔毛白粉（ageT
 *   低段弱读向——不建独立色层路由，位 3；FRPS 幼竿白粉非观秆主位）；
 *   列植间距 0.9–1.5m / 成带密植（T003 联动记档不进参数面）；叶微观
 *   （单叶 7–10 × 约 1.2cm / 长宽比 ≈5.8–8.3 换算 Inferred / 每卡
 *   2–3 叶 / 两面色——3b SDF 内部，锚见 NIGRA_PRESET_COLOR_ANCHORS
 *   注释）。
 *
 * 边界：紫竹资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 色层路由〔几何零差分〕+ slot→profile 路由，见
 *      assets/asset_bamboo_nigra.asset，Step 3a 交付）；三域卡组 v 域 /
 *      挂点方位律（每节二分枝一粗一细的方位序）/ 秆高-胸径 rank 配对
 *      （同丛粗细秆共存 [9][10] Inferred——秆细 1–3cm 级正相关读向）/
 *      Low-Canopy 派生参数归 3a 几何导出，参数面不越界；VIEW_TARGET_Y
 *      （锚秆高 6.0m 丛高中点 ≈3m 量级）归 3c 几何实测定档；taxonomy
 *      bamboo family 既有值 / EXPECTED 注册扩充归 Step 3a 入口面（本步
 *      只落 profile + 色锚）；**冻结接口**：材质工厂签名
 *      createNigraMaterials(profile, level, preset) → 三件套 { culm;
 *      canopy; canopyDepth }（moso F5 同构）——profile 材质消费字段
 *      （culmMaterial 两端锚 + 色锚表 / 卡路由位 NigraCardPresetId /
 *      风动 3b 内部参数——悬臂偏柔读向输入）本文件交付后冻结，后续改动
 *      需经主代理；比率字段以逐秆涌现秆高为基；角度字段以度存、弧度算；
 *      颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';

/** 结构级 preset 分源键（030.2 待裁决位 2——D44 #7 建卡惯例，**观秆色卡
 *  谱系首位承证**）：default = 常态混龄相（庭园/林内常年绿秆〔幼〕+ 转色
 *  期秆〔黄绿底紫斑→棕褐底密斑〕+ 紫黑秆〔成熟〕三色同丛混置 Spec §6
 *  Verified〔混置存在 [4][10]，比例无来源 Inferred〕；per-culm ageT
 *  posHash 抖动承载，沿 moso default 先例结构）∥ mature = 成熟紫黑相
 *  （观秆变体——以紫黑为主，两态证据成立建卡 D44 #7 证据裁定档；**色层
 *  路由零几何差分**：3b ageT 分布重映射〔幼绿秆已在 default ageT 低段
 *  承载——几何/深度跨卡恒等 D44 #3 先例不破〕，presetSplitsGeometry
 *  不触发——preset 维零 profile 字段 = 双卡 rng 恒等的结构性保证〔herb
 *  观花类卡内容分源同构〕）。与 moso 卡方向差异记档：moso 第二卡
 *  powder = 幼相特化〔新竹白粉〕∥ nigra 第二卡 mature = 成熟相特化
 *  〔紫黑为主〕——物种观秆价值位差异非结构差异（位 2）。无 autumn/
 *  winter 键（常绿竹四季常青——键控无先例不触发）。 */
export type NigraCardPresetId = 'default' | 'mature';

/**
 * slot-0 标准组合初值（锚点形态）：**庭园常态混龄点缀丛中段**——秆高锚
 * **≈6.0m**（物种典型带 4–8m〔FRPS/FOC 双源 Verified Spec §2〕中段；
 * 域 [5.0, 7.0]m）、胸径 **1.4–2.2cm**（园林常态带 1–3cm〔丛照 1–2 /
 * 墙前照 1.5–2.5 / DB11 母竹 1–3cm 三源侧证 Inferred〕中段）、11 秆
 * 密集散布（丛径 1.6m ⊂ ≈1.5–2m 折算带 / 密度 5.5 株/m² ⊂ 成林 5–8
 * 株/m² Verified DB11——Spec §8）、枝下高比 0.55–0.65（**工程定档**
 * ——Spec §3 数值 Unknown 照片承重撤除，定性读向「裸秆段存在、叶幕集中
 * 上半段」+ 观秆露秆语义）、梢部常态弯垂偏柔（位 7）+ per-culm 龄相
 * 三色混置（绿/转色/紫黑 Spec §6）。结构计数类（culmCount / nodeCount /
 * branchesPerNode / clusterCardT / culmTopology）与身份类（culmTaper /
 * internode 全组 / 卡尺寸域 / culmMaterial 全组 / nodeRidgeScale）全槽
 * 恒等；槽差异全部落连续形态参数。
 */
export const NIGRA_SLOT0_PROFILE: BambooShapeProfile = {
  // ── 丛单元体量与组装 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 **5.0–7.0m**（物种典型带 4–8m
   *  〔FRPS「竿高 4–8m 稀可达 10m」+ FOC「4–8(–10) m」双源逐位一致
   *  Verified Spec §2〕中段——全槽域 ⊆ [4.2, 8.0]，稀 10m 极值不取
   *  记档、北京北缘 2–3m 区域缩小相不取〔位 7——物种口径〕）。**同源
   *  风动树高锚**：3b 材质摆幅归一直读本域主秆涌现值（位 7——丛高锚
   *  同源推导，bamboo 列口径）。【体量域机制 = 家族共性；域锚 = 本资产
   *  特有（物种带 Verified [1][2] 工程主窗映射）】 */
  heightDomain: [5.0, 2.0],
  /** 丛内秆数。Spec §8 散生竹无固定丛秆数恒量（moso 锚）+ 密集小丛照片
   *  15–20 秆 [9] 单源 Inferred + 成林密度 5–8 株/m² [5] Verified →
   *  **工程定档 11**（密度 5.5 株/m² ⊂ 5–8 带内下中段 + 预算位〔位 4
   *  预警：15–20 秆按 moso 单秆构型逐秆线性外推 High/Canopy 双撞带——
   *  11 秆 × 单秆降档四档初账全带内，模块头〕；照片密集上端为变体读向
   *  不进结构计数——秆数轴槽间恒等，**显著低于照片带 15–20 已记档**归
   *  族门密度横照复核）。【结构计数类：槽间恒等】；【秆数机制 = 家族
   *  共性；值 = 工程设定（密度 Verified [5] 带内取档 + 预算带约束记档）】 */
  culmCount: 11,
  /** 丛散布半径（米）。密度换算：11 秆 ÷ 5.5 株/m² ≈ 2.0m² → 圆域半径
   *  ≈0.8m（丛径 1.6m ⊂ ≈1.5–2m Spec §8 折算 Inferred；均匀假设秆间距
   *  ≈0.43m ⊂ 折算带 0.35–0.45m）。**散生双式位密集端**（vs moso 散生
   *  大半径端 2.2m——丛密度 5.5 vs 0.33 株/m² = 密集小丛差异面〔位 6
   *  ——散布值域密集端**非丛生式**辨析记档〕）。秆位 = posHash 派生零
   *  rng（模块头设计②）。【机制 = 家族共性；值 = 本资产特有（密度
   *  Verified [5] 折算工程映射）】 */
  clumpRadius: 0.8,
  /** 秆倾角域下限（度，自垂直角——min + rng×span）。秆直立（丛照 [9]
   *  Inferred——密丛上部散开成伞盖的直立基座相）→ **工程定档 1–3°**
   *  （直立身份小角域，沿 moso 通直同构取值；林缘倾斜个体槽 4 抬升端）。
   *  【机制 = 家族共性；值 = 工程设定（方向 Inferred [9]，幅度工程）】 */
  culmLeanMin: 1,
  /** 秆倾角域跨度（1–3°——丛内倾角散布）。【同上】 */
  culmLeanSpan: 2,
  /** 丛内龄相谱宽 0–1。**庭园/林内常年绿秆（幼）+ 转色期秆 + 紫黑秆
   *  （成熟）混生 Spec §6 Verified〔[4] 分期存在 + [10] 转色期秆混置
   *  实见；比例无来源 Inferred〕** → slot-0 = 0.7（三色混置常态中强
   *  谱宽——「绿叶、紫竿」高对比并置为本资产第一视觉特征 Spec §5；
   *  全龄谱端 1.0 / 同龄齐相端 0——槽 5/6 轴）。per-culm 龄相 =
   *  posHash 派生零 rng（模块头设计②）。【机制 = 家族共性；值 = 本资产
   *  特有（三色混置 Verified [4][10] 工程映射）】 */
  culmAgeMix: 0.7,

  // ── 秆形与节位 ──
  /** 胸径域下限（米，min + rng×span——1.4–2.2cm ⊂ 园林常态带 1–3cm
   *  〔丛照 1–2 / 墙前照 1.5–2.5 / DB11 母竹 1–3cm 三源侧证 Inferred
   *  Spec §2〕中段；FRPS 极值「可达 5cm」域外记档）。与秆高正相关读向
   *  （同丛粗细秆共存 [9][10] Inferred）的消费侧 rank 配对归 3a。
   *  【机制 = 家族共性；值 = 本资产特有（常态带 Inferred [5][9][10]
   *  带内取档）】 */
  culmDiameterMin: 0.014,
  /** 胸径域跨度（0.014–0.022m——同丛粗细混置常态 Spec §6 [9][10]）。
   *  【同上】 */
  culmDiameterSpan: 0.008,
  /** 秆锥度比（半高径/胸径——近圆柱梢部略细）。**nigra 无专项来源
   *  （Spec 无锥度句——本资产无现实基准）→ 同属锥度锚外推 = moso
   *  0.62**（0.57–0.67 实测换算带中位，moso §3 锚——刚竹属通性假设；
   *  半径剖面内插形状归 3a）。【竹相身份：槽间恒等】；【机制 = 家族
   *  共性；值 = 工程设定（同属外推 Inferred——无 nigra 现实基准）】 */
  culmTaper: 0.62,
  /** 全秆节数。**nigra 无实测来源（Spec §2 Unknown）→ 中部节间 25–30cm
   *  〔FRPS/FOC 双源 Verified〕反推工程定档 36**（锚秆高 6.0m ÷ 36 ×
   *  midRatio 1.75 = 29.2cm ⊂ 25–30 带内上中段——真节几何节位网格 +
   *  卡候选计划拓扑基；冠部枝盘 13–16 盘结构性涌现 < moso 32–38〔位 4
   *  记档方向〕；越带即回调 nodeCount/heightDomain 联动）。【结构计数
   *  类：槽间恒等】；【节数机制 = 家族共性；值 = 工程设定（Verified
   *  节间反推——节数本身 Unknown 不冒充现实锚）】 */
  nodeCount: 36,
  /** 枝下高比域下限（枝下高/秆高，min + rng×span——**工程定档
   *  0.55–0.65**：Spec §3 数值 Unknown〔照片双问分歧不承重撤除，终审
   *  修正项①——不引用撤除数值〕，可复现定性读向 = 裸秆段存在、叶幕
   *  集中上半段〔观秆竹读向——紫黑裸秆本身即观赏面〕+ 园林观秆养护
   *  修枝露秆成分无法排除 → 冠部占秆高 35–45% 的伞状冠盖档〔Spec §3
   *  冠层轮廓 Inferred [9] 同向〕；非现实数值锚记档；DB11「分枝较低」
   *  为栽植母竹规格口径分立不承重 Spec §3）。【机制 = 家族共性；值 =
   *  工程设定（定性读向 Inferred [9][10] → 工程定档——无数值现实
   *  基准）】 */
  branchStartMin: 0.55,
  /** 枝下高比域跨度（0.55–0.65——逐秆分枝高散布）。【同上】 */
  branchStartSpan: 0.1,
  /** 梢部弯垂强度域下限（0–1，min + rng×span——**静止弯垂语义**）。
   *  上部枝叶向下弯垂成伞状冠盖（丛照 [9] Inferred 单源）+ 幅度数值无
   *  专项来源（Spec §6 姿态锚——沿 moso 语义值不外推）+ **位 7 秆细
   *  偏柔读向**（径高比小于 moso → 悬臂敏感度偏柔）→ **工程定档
   *  0.48–0.66/秆**（moso 0.42–0.58 上移一档承载偏柔；个体差谱——
   *  挺拔端槽 3 / 垂梢端槽 4；风致摆幅叠加归 3b aBend 位 7）。【机制
   *  = 家族共性；值 = 工程设定（方向 Inferred [9] + 偏柔读向位 7，
   *  幅度工程——无现实基准）】 */
  tipDroopMin: 0.48,
  /** 梢部弯垂强度域跨度（0.48–0.66——丛内弯垂个体差）。【同上】 */
  tipDroopSpan: 0.18,
  /** 分枝节节环构件强度 0–1。**竿环与箨环均隆起、且竿环高于箨环或两环
   *  等高**（FRPS/FOC 双源 Verified Spec §4——毛竹为秆环不明显低于箨环
   *  = 近景节部差分轴）→ 工程定档 **0.7**（两道环合并读向的几何隆起
   *  强档——较 moso 0.5 上调，位 3「High 档 collar 环读向强度较 moso
   *  增〔参数面非结构〕」的参数承载位；High 档消费、Mid 并入节段轮廓）。
   *  【机制 = 家族共性；值 = 本资产特有（两环均隆起 Verified [1][2]
   *  ——强度工程上调）】 */
  nodeRidgeScale: 0.7,

  // ── 枝盘与叶簇卡 ──
  /** 每节分枝数。**竿每节分 2 枝、一粗一细**（竹亚科特征枝盘——家族
   *  共性引用 moso §4 锚 [3] Verified；粗细分枝方位律归 3a 零 rng 确定
   *  性规则；1/3 枝变体不建沿 moso）。【结构计数类：槽间恒等】；
   *  【机制 = 家族共性；值 = 家族锚（Verified——属级共性引用 moso
   *  §4）】 */
  branchesPerNode: 2,
  /** 枝展幅域下限（米，min + rng×span）。志书无枝长直句（Unknown——
   *  无现实基准）→ **工程定档 0.45–0.75m**（伞状冠盖读向〔上部枝叶
   *  向下弯垂成伞状冠盖 Spec §3 [9] Inferred〕+ moso 异速比例带参照
   *  〔锚秆高 6–9.6% → 取 7.5–12.5% 偏展档〕；卡挂点阵横向尺度基 =
   *  冠幅涌现主载体——探针核涌现冠幅回调）。【机制 = 家族共性；值 =
   *  工程设定（方向 Inferred [9]，幅度工程——伞盖偏展档）】 */
  branchReachMin: 0.45,
  /** 枝展幅域跨度（0.45–0.75m——丛内枝展散布）。【同上】 */
  branchReachSpan: 0.3,
  /** 枝盘卡存活比例。**工程定档 1.0**（全枝盘保留——枝盘层叠读向身份
   *  承重〔沿 moso 校准终值带起步零偏离〕；预算旋钮探针定档——High
   *  上界 7,183 带内 90% 位，越带上界时优先回调此位〔moso 同注〕）。
   *  【工程设定——账目存活率位（shrub cardKeepRatio / moso
   *  whorlKeepRatio 同构）】 */
  whorlKeepRatio: 1.0,
  /** 每枝位叶簇卡挂点 t 序列（沿枝展方向归一位——内位 0.55 + 端位 1.0
   *  两卡/枝位的层叠计划；长度 = 2 = 每枝位卡数 K：36 × 2 × 2 = 144
   *  候选/秆的数组基，模块头）。**族校准终值带起步零偏离**（moso
   *  [0.55, 1.0] 先例值——叶簇上限收紧 2–3 叶归 3b 卡内叶数非卡数，
   *  近缘差分④；卡尺度与密度初值从 moso 校准终值带起步无显著偏离 =
   *  无疑点信号）。【结构计数类：数组长度槽间恒等】【工程设定——挂点
   *  采样计划位（枝盘层叠定性 Verified + 分布工程）】 */
  clusterCardT: [0.55, 1.0],
  /** 叶簇卡宽域下限（米，min + rng×span）。**聚合簇卡 = 2–3 真叶簇幅
   *  × 中距消费档工程放大**：真实簇幅（叶 7–10cm × 约 1.2cm [1][2]
   *  Verified × 2–3 叶散开 ≈0.12–0.25m——与 moso 真叶量级同级）×
   *  族工程放大带 → **族校准终值带起步 0.30–0.40m 零偏离**（moso 卡
   *  尺度终值带——点缀丛中距消费档与竹林背景档同级，3a 实测定档回
   *  调）。【叶簇卡身份：槽间恒等】；【卡尺寸域机制 = 家族共性；值 =
   *  工程设定（真叶尺寸 Verified [1][2] × 族工程放大带）】 */
  leafCardWidthMin: 0.3,
  /** 叶簇卡宽域跨度（0.30–0.40m）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardWidthSpan: 0.1,
  /** 叶簇卡长宽比域下限（min + rng×span——披针叶簇垂挂姿的卡面比例
   *  带；**≠ 真叶长宽比 ≈5.8–8.3**〔7–10 × 约 1.2cm 换算 Inferred
   *  Spec §2——单叶披针细长身份归 3b SDF 内部单叶轮廓〕：聚合簇卡为
   *  多叶披垂面的短纵长比）→ **族校准终值带起步 1.2–1.7 零偏离**。
   *  【叶簇卡身份：槽间恒等】；【长宽比域机制 = 家族共性；值 = 工程
   *  设定（聚合抽象，真叶身份归 3b）】 */
  leafCardAspectMin: 1.2,
  /** 叶簇卡长宽比域跨度（1.2–1.7）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardAspectSpan: 0.5,

  /** 节间曲线组（**基密-中长-梢短**身份曲线——比率化三段锚 + 峰位；
   *  全组槽间恒等〔节间曲线身份〕）。**曲线形状 = 同属通性外推**（Spec
   *  §2：nigra 无逐节实测——沿刚竹属基密–中长–梢密引用 moso §2 锚
   *  Inferred，比率组零偏离复用）；**绝对节间由本资产 Verified 带校准**
   *  ——锚秆高 6.0m × 36 节 → 平均节间 ≈16.7cm，mid = ×1.75 ≈29.2cm
   *  ⊂ 中部节间 25–30cm〔FRPS/FOC 双源 Verified〕带内上中段（moso 锚法
   *  同构：锚位 mid 落带内）。几何侧归一缩放 Σ节间 = 涌现秆高（曲线与
   *  体量解耦——断言 A5/A6）。 */
  internode: {
    /** 基段节间比（甚短基节——同属通性外推）。【节间曲线身份：槽间恒等】
     *  【机制 = 家族共性；值 = 工程设定（同属曲线外推 Inferred——引用
     *  moso §2 锚，无 nigra 现实基准）】 */
    internodeBaseRatio: 0.18,
    /** 峰值节间比（中部最长 25–30cm Verified——节间分段感主载体；绝对值
     *  由 nodeCount × 锚秆高校准）。【节间曲线身份：槽间恒等】【值 =
     *  本资产特有（中部值 Verified [1][2] × 曲线形状同属外推）】 */
    internodeMidRatio: 1.75,
    /** 梢段节间比（梢部复短——同属通性外推，幅度工程端）。【节间曲线
     *  身份：槽间恒等】【值 = 工程设定（梢短定性同属 Inferred + 幅度
     *  工程）】 */
    internodeTipRatio: 0.5,
    /** 峰位（中部最长摆位工程——同属通性外推）。【节间曲线身份：槽间
     *  恒等】【值 = 工程设定（「中部」定性同属锚——moso §2 引用）】 */
    internodePeakPos: 0.55,
  },

  /** 秆面龄相色组（**龄相谱两端锚**〔契约转正语义修订〕——per-culm
   *  龄相 posHash 参数驱动 3b，S1–S4 分段插值：本组两键 = 谱两端 S1/S4，
   *  中间位 S2/S3 见 NIGRA_PRESET_COLOR_ANCHORS；全组槽间恒等〔秆
   *  身份〕；转色斑相〔S2 点斑/S3 密斑〕+ 蜡质半哑光缎面 + 受光灰紫∥
   *  背光黑紫双色读向归 3b 材质侧 Spec §5）。 */
  culmMaterial: {
    /** 幼秆色（当年新竹绿色端 = **S1 绿秆期**——「幼竿绿色、密被细柔毛
     *  及白粉」[1][2] Verified 方向 + S1 均一绿分期 [4] Verified；RGB =
     *  PMC 同光源采样 (107,119,76) Inferred 工程锚；柔毛白粉弱读向归
     *  3b ageT 低段属性——位 3 不建独立色层）。【秆身份：槽间恒等】
     *  【机制 = 家族共性；值 = 本资产特有（色相方向 Verified [1][2][4]，
     *  RGB 采样带 Inferred [4] 工程锚）】 */
    culmColorYoung: 0x6b774c,
    /** 老秆色（老秆端 = **S4 紫黑期**——「一年生以后……最后全部变为紫
     *  黑色、无毛」[1][2] Verified + S4 全秆均一紫黑 [4]；RGB = PMC
     *  采样中位 (87,79,83)〔B≥G 偏紫通道序——petunidin/malvidin 花色苷
     *  机理佐证 [4]〕Inferred 工程锚；暗部 (54,46,50) / 受光 (128,125,
     *  139) 采样带归 3b 光照 ramp 记档）。【秆身份：槽间恒等】【同上】 */
    culmColorOld: 0x574f53,
  },

  /** 秆管拓扑预算（全组槽间恒等〔结构计数类〕——**单秆管面随秆细降档**
   *  位 4：radial 6→5〔1–3cm 级秆径周向采样降档；Mid 档 radial 4 派生
   *  归 3a〕）。 */
  culmTopology: {
    /** 径向分段。**工程定档 5**（1–3cm 级秆径 @中景消费档的周向采样
     *  ——真节几何 High/Mid 档共用；位 4「单秆 segs/radial 随秆细降档」
     *  承载位，较 moso 6 降一档）。【结构计数类：槽间恒等】【工程设定
     *  （面数档）】 */
    radial: 5,
    /** 连续秆轴向分段。**工程定档 12**（族先例值零偏离——Low/Canopy
     *  连续管的梢部弯垂曲率采样预算；High/Mid 轴向 = nodeCount 36 真节
     *  驱动不读本值——分档混合的连续档承载位）。【结构计数类：槽间
     *  恒等】【工程设定（面数档）】 */
    segs: 12,
  },
};

/**
 * slot-1 小体量端组合（**体量差异轴下段**）：**幼龄/新栽丛 ≈4.8m**（物种
 * 典型带 4–8m 下段；域 [4.2, 5.4] ⊂ 带内〔下界 4.2 > 带底 4.0〕——DB11
 * 母竹 2–4m 栽植规格侧证幼丛相但取成株口径）。组合：体量域下移 + 胸径域
 * 下移（1.1–1.6cm ⊂ 1–3 常态带——幼丛细秆端；秆高-胸径正相关的槽内
 * 协同读向）+ 枝展收（0.38–0.60 幼丛冠幅小）+ 倾角微收（0.8–2.4° 幼丛
 * 齐整）。其余贴标准（小体量 = 尺度维差异非形态维——计数/身份类恒等）。
 */
const NIGRA_SLOT1_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈4.8m（物种带下段——幼龄/新栽丛）。【本资产特有
   *  （物种带 Verified [1][2] 下段工程主窗）】 */
  heightDomain: [4.2, 1.2],
  culmDiameterMin: 0.011,
  culmDiameterSpan: 0.005,
  branchReachMin: 0.38,
  branchReachSpan: 0.22,
  culmLeanMin: 0.8,
  culmLeanSpan: 1.6,
};

/**
 * slot-2 大体量端组合（体量差异轴上段）：**成林壮龄丛 ≈7.2m**（物种带上
 * 段；域 [6.4, 8.0]——**上限 8.0 贴物种带顶 Verified 记档**〔「稀可达
 * 10m」极值口径域外不取〕）。组合：体量域上移 + 胸径域上移（1.8–2.8cm
 * ⊂ 1–3 常态带上段）+ 枝展放（0.52–0.82 成丛冠幅）+ 弯垂微放（0.52–
 * 0.70 大秆梢垂稍显）。
 */
const NIGRA_SLOT2_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈7.2m（物种带上段——上限 8.0 贴带顶记档，稀 10m
   *  极值不取）。【本资产特有（物种带 Verified [1][2] 上段）】 */
  heightDomain: [6.4, 1.6],
  culmDiameterMin: 0.018,
  culmDiameterSpan: 0.01,
  branchReachMin: 0.52,
  branchReachSpan: 0.3,
  tipDroopMin: 0.52,
  tipDroopSpan: 0.18,
};

/**
 * slot-3 挺拔端组合（**姿态轴直立端**）：**直立齐整丛**（秆直立主相端
 * ——「竿直立」丛照 [9] Inferred + 密集小丛基座直立读向）。组合：弯垂域
 * 下压（0.24–0.38 近直梢）+ 倾角域收（0.6–2.0° 齐直丛）。其余贴标准——
 * **直立身份非「无弯垂槽」**：tipDroop 下限 >0 保留微垂相（伞盖读向的
 * 下端谱）。
 */
const NIGRA_SLOT3_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 弯垂域：挺拔端下压（直立主相——近直梢端；0.24 下限 = 微垂保留位
   *  非 0 直秆）。【本资产特有（直立 Inferred [9] 工程映射）】 */
  tipDroopMin: 0.24,
  tipDroopSpan: 0.14,
  culmLeanMin: 0.6,
  culmLeanSpan: 1.4,
};

/**
 * slot-4 垂梢端组合（姿态轴弯垂端）：**林缘风致垂梢丛**（上部枝叶向下
 * 弯垂显著端——伞状冠盖读向 [9] Inferred 上段 + 林缘个体可倾斜）。组合：
 * 弯垂域抬升（0.66–0.86 显著垂披）+ 倾角域放（1.4–4.8° 林缘倾斜个体带）。
 */
const NIGRA_SLOT4_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 弯垂域：垂梢端抬升（伞盖垂披个体谱上端——幅度 Unknown 工程域内上
   *  段 + 位 7 偏柔读向强化）。【本资产特有（弯垂可见 Inferred [9] 工程
   *  上端映射）】 */
  tipDroopMin: 0.66,
  tipDroopSpan: 0.2,
  culmLeanMin: 1.4,
  culmLeanSpan: 3.4,
};

/**
 * slot-5 深混龄端组合（**龄相轴混置深端**）：**三色深混丛**（绿秆+转色
 * 秆+紫黑秆全谱混置的强化端——庭园成林完整龄相结构 Spec §6 [4][10]
 * Verified 读向的谱宽上端；观秆第一视觉特征的浓相）。组合：龄相谱宽抬升
 * 0.9 + 弯垂微放（0.52–0.68 老秆群梢垂相累计读向）。其余贴标准。
 */
const NIGRA_SLOT5_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 龄相谱宽：深混龄端 0.9（三色全谱近满幅——混置常态 [4][10] 的强化
   *  读向；per-culm posHash 散布幅）。【本资产特有（三色混置 Verified
   *  [4][10] 工程上端映射）】 */
  culmAgeMix: 0.9,
  tipDroopMin: 0.52,
  tipDroopSpan: 0.16,
};

/**
 * slot-6 龄相齐端组合（龄相轴混置浅端）：**同龄齐相丛**（新栽同龄丛读向
 * ——谱宽窄端；**非 Spec 自然常态锚**〔常态 = 三色混置〕：同龄相为工程
 * 变体端——消费场景「新栽点缀丛/列植」语境）。组合：龄相谱宽下压 0.3
 * （秆色近齐一 + 少量 posHash 抖动保非机械感）。其余贴标准。
 */
const NIGRA_SLOT6_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 龄相谱宽：齐相端 0.3（新栽同龄工程读向——变体端非常态锚记档；
   *  下限 >0 保留最小自然抖动）。【工程设定（消费场景变体端——常态
   *  混置 [4][10] 的对照端，非现实锚）】 */
  culmAgeMix: 0.3,
};

/**
 * slot-7 组合槽（**大体量 × 垂梢 × 深混龄**——庭园幽深主力相）：点缀丛
 * 远档消费主形态（上段体量 + 垂梢披挂 + 三色全谱的三维组合；域 [6.0,
 * 7.6] ⊂ 物种带）。组合：体量域上段 + 胸径上段（1.6–2.6cm）+ 弯垂域上
 * 段（0.58–0.76）+ 龄相谱宽 0.85 + 枝展放（0.50–0.80）。
 */
const NIGRA_SLOT7_PROFILE: BambooShapeProfile = {
  ...NIGRA_SLOT0_PROFILE,
  /** 体量域：组合槽上段 ≈6.8m（庭园幽深主力相——远档消费主形态）。
   *  【本资产特有（物种带上段 × 姿态 × 龄相多维组合）】 */
  heightDomain: [6.0, 1.6],
  culmDiameterMin: 0.016,
  culmDiameterSpan: 0.01,
  tipDroopMin: 0.58,
  tipDroopSpan: 0.18,
  culmAgeMix: 0.85,
  branchReachMin: 0.5,
  branchReachSpan: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（moso 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 姿态〔弯垂〕 × 龄相混置**三差异轴展开——秆径
 * 随体量轴协同〔同丛粗细混置 [9][10] Inferred〕）：体量带 ≈4.8–7.2m
 * ⊆ 物种带 4–8（slot-1 小体量 / slot-0 锚 ≈6.0 / slot-2 大体量 / slot-7
 * 组合上段——**丛秆数轴不进槽差异**〔结构计数类跨槽恒等取 11 秆——表观
 * 丛密读向由 clumpRadius / branchReach 连续参数承载，缺口候选归族门〕）×
 * 姿态（slot-3 挺拔〔弯垂 0.24–0.38 + 倾角 0.6–2.0°〕/ slot-4 垂梢
 * 〔0.66–0.86 + 1.4–4.8° 林缘倾斜〕——弯垂常态带 [0.24, 0.86] ⊂
 * Unknown 工程域偏柔段〔位 7〕）× 龄相混置（slot-5 深混龄 0.9 / slot-6
 * 齐相 0.3 / slot-7 组合深端 0.85——谱宽带 [0.3, 0.9] ⊂ [0,1]）。
 * **结构计数类**（culmCount / nodeCount / branchesPerNode /
 * clusterCardT 长度 / culmTopology.radial·segs）与**身份类**（culmTaper
 * / internode 全组 / 卡宽与长宽比域 / culmMaterial 全组 / nodeRidgeScale）
 * 由差量展开继承**逐位恒等**（计数位逐位同值 = 面数与 rng 消费次数恒等
 * 的结构性保证——断言 A2）；槽差异全部落连续形态参数（实际使用 10 键 ⊆
 * familyContinuousKeys 15 键白名单）；**preset 分源位不在槽 profile**
 * （preset 维——NigraCardPresetId 槽外恒定）。morphSeed 路由见
 * assets/asset_bamboo_nigra.asset（Step 3a 交付）。
 */
export const NIGRA_SHAPE_PROFILES: BambooShapeProfile[] = [
  NIGRA_SLOT0_PROFILE,
  NIGRA_SLOT1_PROFILE,
  NIGRA_SLOT2_PROFILE,
  NIGRA_SLOT3_PROFILE,
  NIGRA_SLOT4_PROFILE,
  NIGRA_SLOT5_PROFILE,
  NIGRA_SLOT6_PROFILE,
  NIGRA_SLOT7_PROFILE,
];

/**
 * 紫竹 preset 色锚冻结表（**单源**：3b 材质配方（秆龄相 S1–S4 四点谱 +
 * 蜡质半哑光 + 受光灰紫∥背光黑紫光照 ramp）/ 3c CROWN_PRESETS 双行
 * （crown + crownMature）/ 注册面 meta swatch 全部从本导出 import 消费，
 * 注册面零手写十六进制〔MOSO_PRESET_COLOR_ANCHORS 单源先例——**本
 * Step 键集提案，3b/3c 派遣简报冻结命名与键；实测涌现需回调时报回主
 * 代理对账后改**〕。数值依据 nigra-reference.md Spec §消费摘要 + §5
 * （S1–S4 采样带 [4] PMC 同光源 Inferred + 色名谱域 Verified；叶色定性
 * Verified [3][9][10] / RGB 工程设定；冠远读色工程设定）；**族内同绿对
 * 教训锁**：本资产秆色为紫黑谱非绿谱——与 moso 秆色组零近邻（观秆差分
 * 轴本色），叶色与 moso 叶色近邻度归 3b/3c 派遣简报逐位复核（本步
 * read-set 纪律不读既有色锚列）。
 */
export interface NigraPresetColorAnchors {
  /** 幼秆绿 #6b774c（龄相谱幼端锚 = S1 绿秆期——均一绿 (107,119,76) PMC
   *  采样 [4] Inferred + 「幼竿绿色」[1][2] Verified 方向；与
   *  NIGRA_SLOT0.culmMaterial.culmColorYoung 同值冻结〔表内单源对账〕；
   *  3b S1 段色 + default 卡 per-culm 龄相抖动的幼端锚；幼秆柔毛白粉
   *  弱读向 = ageT 低段属性〔位 3——不建独立色层路由，moso powder 型
   *  色层本资产两卡不消费〕） */
  culmYoung: number;
  /** 转色初期黄绿 #727152（龄相谱中间位 = S2 初斑期——黄绿底稀疏点状
   *  紫黑小斑 (114,113,82) PMC 采样 [4] Inferred；3b ageT S2 分段端；
   *  **点斑纹理归 3b SDF/着色器内部**——本键承载 S2 底色相非斑纹） */
  culmStageS2: number;
  /** 转色密斑棕褐 #615141（龄相谱中间位 = S3 密斑期——棕褐底密集暗斑
   *  (97,81,65) PMC 采样 [4] Inferred；3b ageT S3 分段端；**密斑融合
   *  纹理归 3b 内部**——本键承载 S3 底色相） */
  culmStageS3: number;
  /** 成熟紫黑 #574f53（龄相谱老端锚 = S4 紫黑期——全秆均一紫黑中位
   *  (87,79,83)〔B≥G 偏紫通道序〕PMC 采样 [4] Inferred + 「紫黑色」
   *  [1][2][3] 色名谱 Verified；与 NIGRA_SLOT0.culmMaterial
   *  .culmColorOld 同值冻结；**mature 卡主锚**——3b mature 卡 ageT 重
   *  映射的紫黑主导端；S4 暗部 (54,46,50) / 受光亮部 (128,125,139)
   *  采样带 + 蜡质半哑光缎面〔无镜面高光〕+ 受光灰紫∥背光黑紫 Spec
   *  §5 Verified 光照读向 = 3b 光照 ramp 锚记档） */
  culmOld: number;
  /** 叶上面翠绿 #46753f（「叶翠绿–中绿」双照片 [9][10] + 「绿叶、紫
   *  竿」[3] Verified 定性方向；(70,117,63)——G−R = 47 翠绿主相；3b
   *  簇卡 SDF 近轴面色 + aLeafRand 统计谱主锚；**叶翠绿 × 秆紫黑高
   *  对比并置 = 本资产第一视觉特征 Spec §5**——与 culmOld 明度/色相
   *  差拉开记档；卡内披针单叶轮廓 / 单叶 7–10 × 约 1.2cm〔Verified
   *  [1][2]〕/ 长宽比 ≈5.8–8.3〔换算 Inferred〕/ **每卡 2–3 叶
   *  〔末级小枝 2 或 3 叶 Verified [1][2]——上限收紧 vs moso 2–4，
   *  近缘差分④〕**归 3b SDF 内部——锚记档供 3b 派遣简报） */
  leafUpper: number;
  /** 叶下面淡绿 #86a878（上面的提亮一档 (134,168,120) 工程；3b 簇卡
   *  SDF 离轴面色〔两面异色——沿族先例结构〕） */
  leafLower: number;
  /** 混龄远读冠色 #53754c（crown——default 卡远距混相：翠绿叶幕主导 +
   *  绿/转色/紫黑三色秆线混置调暗〔Spec §7 远景「秆色深暗线列节奏 +
   *  翠绿叶幕二段对比」Inferred〕；(83,117,76) 工程；3c CROWN_PRESETS
   *  default 行消费面，材质 GLSL 零消费） */
  crown: number;
  /** 成熟紫黑远读冠色 #465048（crownMature——mature 卡远距读向端
   *  (70,80,72)：紫黑秆主导深调 + 叶绿顶盖混合的深灰紫绿远读；3c
   *  CROWN_PRESETS mature 行消费面——双卡冠色双行需求〔moso crown/
   *  crownPowder 双行同构〕） */
  crownMature: number;
}

/** 紫竹 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 秆四键〔S1–S4 龄相谱全段——
 *  端点两键与 profile.culmMaterial 同值冻结 + 中间两键 3b 分段插值位〕+
 *  叶两面两键 + 冠双行两键〔八键——观秆双卡差分位；**本 Step 提案键集，
 *  3b/3c 派遣简报冻结**〕） */
export const NIGRA_PRESET_COLOR_ANCHORS: NigraPresetColorAnchors = {
  culmYoung: 0x6b774c,
  culmStageS2: 0x727152,
  culmStageS3: 0x615141,
  culmOld: 0x574f53,
  leafUpper: 0x46753f,
  leafLower: 0x86a878,
  crown: 0x53754c,
  crownMature: 0x465048,
};
