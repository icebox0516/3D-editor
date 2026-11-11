/**
 * runtime/procedural/tree/multiplex/multiplexShapeProfile —— 孝顺竹
 * shapeProfile 数值面（T030.3 Step 2，竹族家族契约**第三例实例化——契约
 * 已转正定稿〔BambooShapeProfile 定稿 2026-11-10，D37.2〕后首个消费者**）。
 *
 * **契约零触碰纪律（模块级承诺——030.2 入口头注同款，转正后现役）**：契约
 * = ../bamboo/bambooShapeProfile；本文件为纯消费实例化——契约字段集零增删
 * / 零改名 / 零类型变化，32 字段全消费；**发现字段缺口即停手上报主代理**
 * （D31.2 阻塞例外最小必要修订，主代理判定留痕），不静默扩约、不投机
 * 加键；契约侧修订只走族级验收门 / D31.2。丛生式差异（合轴丛生基部抱团
 * + 伞形扇开 + 多枝簇生 + 满秆枝叶）**全量落本 config 数值面**（Step 1
 * 待裁决位 1 裁定：契约零触碰复核成立——clumpRadius 双式位明文 + 秆位
 * posHash 派生位既有承载，D31.2 阻塞例外不触发）。
 *
 * 职责：孝顺竹 *Bambusa multiplex* (Lour.) Raeusch. ex Schult. & Schult. f.
 *      （异名 *B. glaucescens* / *B. nana* 等 [1][2]；**生产对象 = 原变种
 *      var. multiplex 绿秆〔高篱位〕——凤尾竹 cv. Fernleaf / 观音竹 var.
 *      riviereorum / 花秆谱其余栽培型域外不混入 Spec §6**）禾本科竹亚科
 *      簕竹属**灌木型丛生竹**（合轴丛生型——竹族第三成员 + **丛生式首证**
 *      + 竹篱消费场景承证位）丛单元体量 / 独秆分节骨架 / 多枝簇生枝盘 /
 *      线形叶密簇卡 / 弱龄相色组的**数值面**。全部数值依据
 *      docs/research/multiplex-reference.md（**Spec Version 1.0**，
 *      2026-11-11 落盘 + 主代理采样终审通过附 3 修正项〔①[13] 丛径数值
 *      撤承重 ②[15] 条纹色相改绿+乳白 ③[15] 节部深色环带撤承重——已回写
 *      正文〕；开工前 Spec Version 一致性校验通过〔任务书头 @1.0 = 当前
 *      Spec 1.0〕）；家族共性事实引用 moso-reference.md / nigra-reference.md
 *      @1.0 锚不重复（D26 同族差异面口径）；逐字段三标注 + Evidence Status
 *      沿族先例组织。**先例的数值是证据不是家族真理**（organization.md §3
 *      ——机制语义沿契约，密度/卡尺度工程校准带从族先例起步）。
 *
 * ── Step 1 裁定（030.3 任务书待裁决位 1–10，2026-11-11——执行依据不再
 *    复议）→ 字段落位 ──
 *   **丛生式全落 config 数值面契约零触碰**（位 1）：①基部抱团密丛 =
 *   clumpRadius 0.45 紧聚小值 × culmCount 11 高值端（nigra 密集散布端
 *   0.8 的再收聚——丛生抱团 vs 散生散布的式位差，双式位契约明文
 *   bambooShapeProfile.ts:114-118 值域档归本 Spec）；②伞形上宽下窄轮廓
 *   = culmLean 小角域外倾（2.5–6.5° vs nigra 1–3°）+ **外倾方位律 = 3a
 *   自秆位外向方向 posHash 确定性派生零 rng**（Spec §3 Verified
 *   emergent——秆位向外扇开方向，非契约字段）；③**枝盘语言种级差异**
 *   （簕竹属多枝簇生 ≠ 刚竹属二分枝）= branchesPerNode 计数字段 config
 *   值上调 2→3（「数枝乃至多枝簇生，主枝稍较粗长」FRPS/FOC 双源 Verified
 *   Spec §4——「数枝」下端保守值；主枝稍粗长 + 近等粗簇生的方位律改写归
 *   3a 零 rng 确定性规则，契约注释明文承载位 bambooShapeProfile.ts:203-206）；
 *   ④满秆枝叶 = branchStart 低值端 [0.09, 0.18]（**基部第 2–3 节分枝
 *   Verified 直句的数值化**：2/22=0.091 第 2 节 ↔ 4/22=0.182 第 4 节，
 *   域均值 ≈ 第 3 节——Spec §3 双层口径结构低分枝层〔文字锚承重〕；
 *   园林常态下段疏枝相〔照片读向，数值不承重〕由 slot-4 差异槽承载）；
 *   ⑤密叶簇（末级小枝 5–12 叶 vs moso 2–4 / nigra 2–3）= 每卡叶数归 3b
 *   SDF 内部（契约明文不进本域 bambooShapeProfile.ts:222-224）+
 *   leafCardAspect 域上调 1.5–2.2（线形细长垂挂卡面比例——单叶长宽比
 *   ≈7–16 Verified 换算归 3b SDF 内部单叶轮廓）+ leafCardWidth 族带
 *   0.30–0.40 零偏离起步。
 *   **第二卡 = 花秆 Alphonse-Karr 品种相**（位 2——D44 #7 证据链完整
 *   Verified 建卡：FRPS「节间黄色、具不同宽度的绿色纵条纹」+「黄金间
 *   碧玉」+ 英园艺多源 bright golden-yellow with random green stripes
 *   [9][10] + 照片双问 [15] 黄底+绿/乳白细纵条纹过节变化）= **跨基因型
 *   品种卡谱位**（三卡谱位记档：moso powder 幼相特化 ∥ nigra mature 成熟
 *   相特化 ∥ multiplex alphonse 品种相——herb 观花类卡内容分源同构）；
 *   承载路径 = culm 材质随卡分叉（纵条纹 = 材质侧轴向图案〔角向条纹 +
 *   节间连续/过节变化读向〕，preset 维零契约字段结构性保证不破，几何/
 *   深度跨卡恒等 D44 #3 沿承）；**新秆红粉调 = alphonse 卡 ageT 低段弱
 *   读向**（[15] 照片判读 × [9] 强光 magenta cast 互证 Verified——终审
 *   厘定互证对象 = 新秆色调）；RGB 采样不入带沿 nigra 网照先例（商用照明
 *   白平衡不可控）——文字谱承重，色值工程设定。
 *   **LOD 沿族带零新带**（位 3——§5.2 竹族行锁定值共享不为成员开带；
 *   丛生密丛撞带预警〔成年 40–100 秆逐秆线性外推 High ×40 ≫8000 / Canopy
 *   秆线管 40×32=1280 ≫600〕的参数面回应 = **工程丛秆数定档 11**〔现实锚
 *   = 起步 3–5 秆栽植口径 Verified → 成年数十秆带内工程取值，成年密丛相
 *   读向优先由紧聚 clumpRadius + 外倾扇开 + 密叶簇承载；Low 档 136/秆 ×
 *   11 = 1496 ⊂ [700,1600] 顶格，梢团卡构型沿族先例零发明〕× 单秆降面
 *   联动〔radial 6→5 细秆降档沿 nigra + nodeCount 60→22 节间反推〕× 满
 *   秆枝叶计数预算〔branchesPerNode 3 × K 2 × 盘 20 = 每秆卡候选 132〕
 *   ——四档初账全带内见预算账目节；whorlKeepRatio 预算旋钮初档 1.0 越带
 *   时优先回调；**实测出带按 lod-spec §5.3 调几何重测，修带为族级动作须
 *   报主代理**）；canopy 独立通道沿 moso/nigra 复用（位 4——第三例，
 *   buildMultiplexCanopyGeometry 归 3a + **Canopy 秆线管按丛剪影合并非
 *   逐秆**〔远档身份 = 丛剪影——丛生密丛更甚，位 3 裁定②主位〕）；竹篱
 *   密植参数**不进 profile config**（位 5——竹篱 = 多丛密植散布语境归
 *   Step 4 横照布置面 + T003 联动记档）；风动两尺度沿承（位 6——aBend/
 *   aSeed 语义全沿 moso，丛级缓摆不独立建模〔族先例明文〕；**丛高锚同源
 *   直读 heightDomain 域中值 5.5m**；秆径族内最细 → 悬臂敏感度偏柔读向
 *   为 3b 参数面输入——静态 tipDroop 主相中带〔「尾梢近直或略弯」FRPS
 *   物种直句〕；风致摆幅幅度无源沿 moso Unknown 处置语义值不外推；密叶
 *   幕下垂披挂第一姿态 Spec §9 Verified = 叶幕姿态面归 3b/卡 aspect 承载
 *   非风动通道面）；Baseline 常驻生成器建（位 7——scripts/bamboo-baseline.mjs
 *   归 Step 3a 与基线回填同 Step，multiplex 行 = 生成器首产）；Harness
 *   全量消费 + 基线 multiplex 行生成回填（位 8）；箨/花果/笋三不建复核
 *   成立 + 本种特有候选三查全不建（位 9——基部枯箨堆积/竹蔸/幼秆刺毛，
 *   枯箨枯色调制弱读向候选归 3b 记档）；id 避让 PASS（位 10）。
 *
 * ── 近缘差分参数落位（vs 毛竹/紫竹——骨架语言同源不复述，任务书 Step 1
 *    记档五轴的差异面数值位）──
 *   ① **丛构式**（第一骨架差异轴 Spec §1 Verified）= clumpRadius 0.45 ×
 *      culmCount 11 × branchesPerNode 3 × branchStart [0.09,0.18] 四联动
 *      （密度 17.3 株/m² vs nigra 密集散布端 5.5 vs moso 0.33 株/m²——
 *      真实结构性丛单元〔世代同蔸抱簇〕vs 散生「一丛」人工划分）+ 外倾
 *      伞形轮廓（culmLean 2.5–6.5° + 3a 外向方位律）；
 *   ② 体型 = heightDomain 全槽 ⊆ [4.0, 7.0] ⊂ 物种带 4–7m（锚 5.5m ≈
 *      moso 0.42 倍、nigra 同档）+ culmDiameter 1.5–2.5cm 物种带逐位
 *      （族内最细第三谱位）+ 节间 30–50cm Verified × nodeCount 22 反推
 *      （锚秆高 5.5 ÷ 22 × 1.75 = 43.75cm ⊂ 带中段）；
 *   ③ 叶 = 末级小枝 5–12 叶密簇端（2–4 倍档）归 3b 每卡叶数 + 卡面
 *      leafCardAspect 1.5–2.2 细长垂挂化（线形 5–16 × 0.7–1.6cm 单叶
 *      归 3b SDF 内部）；
 *   ④ 秆色 = 弱龄相谱两端锚（幼青绿+薄白蜡粉 → 老绿光滑黄绿方向——
 *      观秆识别轴族内最弱端，**身份承重让位于①丛构式轴**，Step 1 记档；
 *      族内同绿对注记见色锚表头）+ 第二卡 alphonse 黄底条纹（跨基因型
 *      品种谱位三立）；
 *   ⑤ 消费语境（竹篱主力 + 点缀丛/列植对植/竹石/湖岸）= T003/场景线
 *      联动记档不进参数面（moso/nigra 同口径——位 5）。
 *
 * ── rng / posHash 确定性设计（3a 几何消费纪律，模块级承诺——沿 moso/
 *    nigra 结构三段式）──
 *   ① **rng 无条件消费**：每秆 7 draw（秆高 / 胸径 / 倾角 / 倾角方位 /
 *      枝下高比 / 枝展幅 / 梢部弯垂）+ 每卡候选 3 draw（卡宽 / 卡长宽比 /
 *      卡翻卷姿态）× 132 候选/秆 = **403 draw/秆 × 11 秆 = 4,433
 *      draw/丛**——跨槽恒等、跨 LOD 档恒等、与数据分支无关（卡候选 =
 *      nodeCount 22 × branchesPerNode 3 × clusterCardT 2 = 132/秆**足额
 *      消费**后按枝下高段 / whorlKeepRatio 丢弃——丢弃 = 消费后映射；
 *      Low/Canopy 档的连续秆 / 梢团卡 / 丛剪影壳全部自同一消费流映射
 *      派生）；
 *   ② **posHash 确定性派生零 rng（4 位，hyl/misc 先例——头注记档义务；
 *      第 4 位为本资产新增派生位，仍零 rng）**：秆位散布（clumpRadius
 *      圆域 r,θ）/ **外倾扇开方向**（伞形方位律——自秆位外向方向确定性
 *      推导，位 1 裁定②；culmLean 角域内的方位由本方向 + 倾角方位 draw
 *      复合，扇开主向零 rng）/ per-culm 龄相参数（culmAgeMix 谱宽内散布
 *      ——驱动 3b 秆色弱谱 lerp 与 alphonse 卡 ageT 低段红粉读向）/ 卡色
 *      统计 jitter（3b aLeafRand 类）——全部确定性 hash 派生不进 rng 流；
 *   ③ **双卡同流**（default ∥ alphonse）：preset 维零 profile 字段
 *      （BambooShapeProfile 无 preset 寻址路径）= 双卡 rng 恒等的结构性
 *      保证（herb 观花类卡内容分源同构）；**alphonse 卡零几何差分**——
 *      花秆条纹 = 3b 材质侧轴向图案（色层路由非几何二态，
 *      presetSplitsGeometry 不触发）。
 *
 * ── 拓扑预算算术摘要（模块头账目 vs 数据行一致性 + 拓扑展开——tests
 *    参数面自检断言锚数据，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕；
 *    涌现保留数随 seed 由枝下高段/存活规则确定——账目取结构性上界；
 *    **本账 python 复算逐位对账 2026-11-11**。**丛生密丛预算适配记档
 *    （位 3 预警的参数面回应）**：成年丛 40–100 秆（照片判读 Inferred）
 *    按 moso/nigra 单秆构型逐秆线性外推则四档全面撞带（High ×40 ≫8000 /
 *    Canopy 秆线管 40×32 = 1280 ≫600）——本表以「工程丛秆数 11 × 节数
 *    随体型缩〔60/36→22 节间反推〕× radial 细秆降档〔6→5 沿 nigra〕×
 *    branchesPerNode 簇生上调 3」联动落带，四档初账全带内；抱团密丛相
 *    读向由 clumpRadius 0.45 紧聚（密度 17.3 株/m² 族内最密）+ 外倾扇开
 *    + 3b 密叶簇（每卡 5–12 叶）承载——秆数轴显著低于成年带 40–100 已
 *    记档归族门密度横照复核（nigra 先例同型处置）──
 *    候选账：卡候选 = culmCount 11 × nodeCount 22 × branchesPerNode 3 ×
 *      clusterCardT 2 = **1,452 卡候选/丛**（枝盘实留：常态槽 ≈ 11 ×
 *      18–20 盘 × 3 × 2 ≈ 1,188–1,320 卡〔满秆枝叶——branchStart 低段
 *      ⇒ 涌现枝盘 ≈ nodeCount 量级，远超散生两例 moso 32–38 / nigra
 *      12–16 的**每秆盘数**口径：multiplex 13–20 盘/秆〕；slot-4 园林
 *      疏枝相 13–15 盘）；
 *    **High 初账（真节几何）**：每秆 = 秆管 22 段 × radial 5 × 2 = 220 +
 *      顶帽 5 + 节环上界 20 盘 × 10 = 200 + 卡上界 20 × 3 × 2 × 2 = 240
 *      → 665/秆 × 11 = **7,315 ⊂ 候选带 High ≤8000 ✓**（带内 91% 位；
 *      全槽带 [5,621, 7,315]——slot-4 疏枝相下沿 5,621）；
 *    **Mid 初账（真节简化——radial 4 派生 + 节环并入节段轮廓 + 枝盘
 *      stride 2）**：每秆 = 秆管 22 × 4 × 2 = 176 + 顶帽 4 + 卡 10 组 ×
 *      3 × 2 × 2 = 120 → 300/秆 × 11 = **3,300 ⊂ Mid 2000–4000 ✓**
 *      （带内中段；全槽带 [2,904, 3,300]；stride 取整向与梢卡数归 3a
 *      探针定档）；
 *    **Low 初账（连续秆 + 梢团卡退化）**：每秆 = 连续管 segs 12 × 5 ×
 *      2 = 120 + 梢团卡 8 × 2 = 16 → 136/秆 × 11 = **1,496 ⊂ Low
 *      700–1600 ✓**（带内 94% 位，族先例构型零发明）；
 *    **Canopy 初账（丛剪影合并——位 3 裁定②主位 + 位 4 预算关键位）**：
 *      秆线管丛剪影合并 = 外缘 8 代表管 × (radial 4 × segs 4 × 2) = 256
 *      + 伞形整丛叶幕壳 2 带 × 9 方位 × 交叉 2 × 2 = 72 → **≈328 ⊂
 *      Canopy ≤600 ✓**（**非逐秆构型**——vs nigra 逐秆 36/秆 × 11 = 396：
 *      丛生密丛远档身份 = 丛剪影，代表管数/壳卡构型归 3a 探针定档，实测
 *      回填基线 multiplex 行）；实测出带按 lod-spec §5.3 调几何重测，
 *      **越带报回主代理不自行调带**（修带为族级动作）。
 *
 * ── 自检断言清单（供 3a 测试落地——tests 参数面自检，逐条可机判）──
 *   A1 算术摘要一致性：culmCount 11 / nodeCount 22 / branchesPerNode 3 /
 *      clusterCardT.length 2 / radial 5 / segs 12 / 候选 1,452 / rng
 *      4,433——模块头摘要数字与 profile 数据行逐位一致（笔误拦截）；
 *   A2 计数/身份类跨槽恒等：8 槽 diff——culmCount / nodeCount /
 *      branchesPerNode / clusterCardT / culmTopology / culmTaper /
 *      internode 全组 / culumMaterial 全组 / 卡宽与长宽比域 / nodeRidgeScale
 *      逐位全等；槽差异 ⊆ 连续形态白名单（本资产实际使用 12 键：
 *      heightDomain / 直径域 / 倾角域 / branchStart 域 / tipDroop 域 /
 *      branchReach 域 / culmAgeMix ⊆ familyContinuousKeys 15 键全集——
 *      bambooFamilyHarness 同一白名单消费；**branchStart 域入槽差异 =
 *      multiplex 特有**〔满秆枝叶常态 ↔ 园林疏枝相变体的双层口径 Spec §3
 *      承载——候选足额消费后按枝下高段丢弃的契约机制位，rng 恒等不破〕）；
 *   A3 rng 账目断言：build 全程 draw 计数 = 4,433（跨槽恒等、跨 LOD 档
 *      恒等——探针计数注入）；
 *   A4 拓扑展开断言：High 全槽 [5,621, 7,315] ⊆ ≤8,000；Mid [2,904,
 *      3,300] ⊂ 2,000–4,000；Low 恒 1,496 ⊂ 700–1,600；Canopy ≈328 ≤
 *      600（实面探针回填后复核 + 基线 multiplex 行生成回填〔位 7/8——
 *      生成器首产路径〕）；
 *   A5 internode 归一不变量：Σ(节间长) = 涌现秆高（曲线缩放恒等）+
 *      三段序 base 0.18 < mid 1.75 > tip 0.50（基密-中长-梢短身份序）；
 *   A6 中部节间绝对值校准（本资产特有断言——Verified 带锁定）：锚秆高
 *      slot-0 域中值 5.5m ÷ nodeCount 22 × internodeMidRatio 1.75 =
 *      43.75cm ⊂ 节间长 30–50cm（Spec §2 FRPS/FOC 双源 Verified）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown→工程定档：丛径（Spec §3 终审撤承重 Unknown 数值〔三通道判读
 *   分歧不取中值〕→ 抱团定性 Verified [13][14] + 竹篱密植语境〔丛间距
 *   20–33cm 需丛径 < 1.5m 量级〕+ 密度读向 → **工程定档 clumpRadius 0.45**
 *   〔丛径 0.9m，密度 17.3 株/m²〕）；丛秆数（成年带 40–100 照片判读
 *   Inferred + 预算带约束 → **工程定档 11**〔Low 档 136/秆构型顶格；
 *   成年密丛相读向由紧聚半径 + 外倾 + 密叶簇承载，显著低于成年带已记档
 *   归族门密度横照〕）；节数（Spec §2 Unknown → 节间 30–50cm Verified
 *   反推 **22 节**〔锚秆高 5.5m × midRatio 1.75 ÷ 43.75cm 带内中段〕
 *   ——节数本身不冒充现实锚）；枝展幅（志书无枝长直句 Unknown → 伞形
 *   上宽下窄轮廓 Verified [14] + 族异速比例带参照 → **工程定档 0.50–
 *   0.85m**——锚秆高 9–15% 偏展档〔伞形展开〕）；梢部弯垂幅度（「尾梢
 *   近直或略弯」FRPS 物种姿态 Verified + 幅度 Inferred + 位 6 秆细偏柔
 *   读向 → **工程定档主相 0.40–0.56/秆**〔槽带 [0.22, 0.84]：挺拔端
 *   近直梢 / 园林披挂端〕；风致摆幅不外推）；枝下高（结构直句基部第
 *   2–3 节 Verified → 比率化 [0.09, 0.18]；园林相下段枝叶常缺照片读向
 *   〔数值三照分歧不承重 Spec §3〕→ slot-4 变体槽 [0.28, 0.38] 承载）。
 *   不取记档：FOC 种级全域秆高 1–7m 含矮变型（生产取原变种段 4–7
 *   Verified）；秆径 0.3cm 端（观音竹矮变型段域外）；[4]「径 5–22 厘米」
 *   （源笔误不采 Spec §2）；'Alphonse Karr' 栽培极值 5cm/20–30ft（温暖
 *   区栽培口径记档不取 [9][10]）。不建模：箨 / 花果 / 笋（Step 1 三不建
 *   复核成立 + 本种特有候选三查——基部枯箨堆积归 3b 枯色调制弱读向候选
 *   / 竹蔸地下无消费视面 / 幼秆棕色刺毛 ageT 低段材质弱读向，均非独立
 *   器官）；壁厚中空（立秆无剖面/切口视面——契约记档不立参数位）；竹
 *   鞨/地下系统（地下不进地上几何）；凤尾竹 cv. Fernleaf（域外 3–6m
 *   9–13 叶小叶型）/ 观音竹 var. riviereorum（矮绿篱位域外 1–3m 实心）/
 *   黄纹竹 / 银丝竹 / 小叶琴丝竹（花秆谱其余栽培型域外——**仅
 *   Alphonse-Karr 入卡** Spec §6）；竹篱密植参数（每米 3–5 丛株距 20–
 *   30cm Single-source [7]——位 5 不进 profile，Step 4 横照布置面）；
 *   竹篱成相高度（Unknown——丛高锚工程定档非篱高独立锚）；笋期分歧
 *   （6–9 ∥ 9–11 两官方源——物候短窗口归 D33.7）；单叶线形 5–16 ×
 *   0.7–1.6cm / 长宽比 ≈7–16 / 每卡 5–12 叶 / 两列羽状 / 叶两面色（3b
 *   SDF 内部——锚见 MULTIPLEX_PRESET_COLOR_ANCHORS 注释）。
 *
 * 边界：孝顺竹资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 色层路由〔几何零差分〕+ slot→profile 路由，见
 *      assets/asset_bamboo_multiplex，Step 3a 交付）；三域卡组 v 域 /
 *      挂点方位律（多枝簇生的主枝稍粗长 + 近等粗方位序——**簕竹属方位律
 *      改写归 3a**，位 1 裁定③）/ 伞形外倾方位律（posHash 外向方向）/
 *      秆高-胸径 rank 配对（同丛粗细秆共存 [13][14] Inferred）/ Low-
 *      Canopy 派生参数归 3a 几何导出，参数面不越界；VIEW_TARGET_Y（锚
 *      秆高 5.5m 丛高中点 ≈2.7m 量级）归 3c 几何实测定档；taxonomy
 *      bamboo family 既有值 / EXPECTED 注册扩充归 Step 3a 入口面（本步
 *      只落 profile + 色锚）；**冻结接口**：材质工厂签名
 *      createMultiplexMaterials(profile, level, preset) → 三件套 { culm;
 *      canopy; canopyDepth }（moso/nigra F5 同构）——profile 材质消费字段
 *      （culumMaterial 两端锚 + 色锚表 / 卡路由位 MultiplexCardPresetId /
 *      风动 3b 内部参数——悬臂偏柔读向输入）本文件交付后冻结，后续改动
 *      需经主代理；比率字段以逐秆涌现秆高为基；角度字段以度存、弧度算；
 *      颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';

/** 结构级 preset 分源键（030.3 待裁决位 2——D44 #7 建卡惯例，**跨基因型
 *  品种卡谱位承证**）：default = 原变种绿秆常态（幼秆绿色薄被白蜡粉 →
 *  老秆光滑绿色黄绿方向的**弱龄相谱** Spec §5 Verified〔龄相混置视觉弱
 *  于 moso/nigra Inferred [13][14]——观秆识别轴族内最弱端，身份承重在
 *  丛构式轴〕；per-culm ageT posHash 抖动承载 + 幼秆白蜡粉归 ageT 低段
 *  属性不建色层路由〔nigra 位 3 先例同构〕）∥ alphonse = 花秆小琴丝竹
 *  cv. Alphonse-Karr 品种相（**跨基因型栽培品种卡**——区别于 moso
 *  powder 幼相特化 / nigra mature 成熟相特化的同株龄相卡：条纹为品种级
 *  稳定特征〔基因型差异非龄相〕Spec §5 Verified 多源文字 + 照片双问
 *  互证；**色层路由零几何差分**：3b 材质侧轴向图案〔黄底 + 绿/乳白细
 *  纵条纹角向图案 + 节间连续/过节变化读向 + 新秆红粉调 ageT 低段弱
 *  读向〕，presetSplitsGeometry 不触发——preset 维零 profile 字段 =
 *  双卡 rng 恒等的结构性保证〔herb 观花类卡内容分源同构〕）。三卡谱位
 *  记档：powder 幼相特化 ∥ mature 成熟相特化 ∥ alphonse 品种相。无
 *  autumn/winter 键（常绿竹四季常青——键控无先例不触发，三成员同判）。 */
export type MultiplexCardPresetId = 'default' | 'alphonse';

/**
 * slot-0 标准组合初值（锚点形态）：**庭园常态成年密丛中段**——秆高锚
 * **≈5.5m**（物种典型带 4–7m〔FRPS/FOC 原变种口径逐位一致 Verified
 * Spec §2〕中段；域 [4.5, 6.5]m）、胸径 **1.5–2.5cm**（物种带逐位
 * Verified——族内最细谱位）、**11 秆抱团密丛**（丛径 0.9m 工程定档 /
 * 密度 17.3 株/m² 族内最密——合轴丛生基部抱团 Verified）、满秆枝叶自
 * 基部第 2–3 节（Verified 直句比率化 [0.09, 0.18]）、多枝簇生 3 枝/节、
 * 尾梢近直或略弯主相 + 伞形外倾扇开 + per-culm 弱龄相混置。结构计数类
 * （culmCount / nodeCount / branchesPerNode / clusterCardT /
 * culmTopology）与身份类（culmTaper / internode 全组 / 卡尺寸域 /
 * culumMaterial 全组 / nodeRidgeScale）全槽恒等；槽差异全部落连续形态
 * 参数。
 */
export const MULTIPLEX_SLOT0_PROFILE: BambooShapeProfile = {
  // ── 丛单元体量与组装 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 **4.5–6.5m**（物种典型带 4–7m
   *  〔FRPS「竿高 4-7 米」= FOC「Culms 4–7 m」原变种段逐位一致 Verified
   *  Spec §2〕中段——全槽域 ⊆ [4.0, 7.0]，FOC 种级 1–7m 含矮变型全域
   *  不取〔域外变型段〕）。**同源风动树高锚**：3b 材质摆幅归一直读本域
   *  主秆涌现值（位 6——丛高锚 = 域中值 5.5m 同源推导，bamboo 列口径）。
   *  【体量域机制 = 家族共性；域锚 = 本资产特有（物种带 Verified [1][2]
   *  工程主窗映射）】 */
  heightDomain: [4.5, 2.0],
  /** 丛内秆数。Spec §8 丛生竹丛单元 = 真实结构性单元（世代同蔸抱簇
   *  [5][11] Verified）：起步栽植口径 3–5 秆/丛 [3][6] 双源 Verified →
   *  成年大丛 40–100 秆（照片判读 [13][14] Inferred）+ 预算带约束 →
   *  **工程定档 11**（位 3 撞带预警的参数面回应：40–100 逐秆外推四档
   *  全面撞带——11 秆 × 单秆降面联动四档初账全带内〔模块头〕；**成年
   *  密丛相读向优先**：紧聚 clumpRadius 0.45 + 外倾扇开 + 3b 密叶簇
   *  5–12 叶/卡承载——秆数轴显著低于成年带已记档归族门密度横照复核，
   *  nigra 15–20→11 先例同型处置；起步 3–5 秆为栽植口径非成相常态不
   *  取）。【结构计数类：槽间恒等】；【秆数机制 = 家族共性；值 = 工程
   *  设定（起步 Verified [3][6] / 成年带 Inferred [13][14] + 预算带
   *  约束记档）】 */
  culmCount: 11,
  /** 丛散布半径（米）。Spec §3 丛径数值终审撤承重（Unknown——三通道
   *  判读分歧不取中值）；丛型定性抱团窄基 Verified [13][14] + 竹篱
   *  密植语境（丛间距 20–33cm [7]——丛径须 <1.5m 量级）+ 密度读向 →
   *  **工程定档 0.45**（丛径 0.9m；密度 17.3 株/m²——nigra 密集散布端
   *  5.5 的 3 倍 / moso 0.33 的 52 倍：**丛生式紧聚端**〔位 1 裁定①——
   *  散生 ∥ 丛生双式位的丛生端值域，vs nigra 0.8 密集散布 ≠ 丛生辨析
   *  的正主位〕）。秆位 = posHash 派生零 rng + 外倾扇开方向自秆位外向
   *  派生（模块头设计②）。【机制 = 家族共性；值 = 工程设定（抱团定性
   *  Verified [13][14] + 语境约束——数值无现实基准 Unknown 撤承重）】 */
  clumpRadius: 0.45,
  /** 秆倾角域下限（度，自垂直角——min + rng×span）。**伞形上宽下窄
   *  轮廓**（出土点集中、秆向上向外扩散张开 Spec §3 Verified [14]）
   *  → **工程定档 2.5–6.5° 外倾扇开角域**（vs nigra 1–3° / moso
   *  直立——丛生外倾读向位 1 裁定②；扇开主向 = posHash 外向方位律
   *  〔零 rng〕+ 倾角幅值 draw；幼丛齐整端槽 1 收 / 林缘放端由槽差
   *  承载）。【机制 = 家族共性；值 = 本资产特有（伞形轮廓 Verified
   *  [14] + 密丛外倾读向——幅度工程）】 */
  culmLeanMin: 2.5,
  /** 秆倾角域跨度（2.5–6.5°——丛内倾角散布 + 扇开个体差）。【同上】 */
  culmLeanSpan: 4,
  /** 丛内龄相谱宽 0–1。**弱龄相谱**（幼秆绿色薄白蜡粉 → 老秆绿色光滑
   *  黄绿方向 Spec §5 Verified——无 moso 白粉厚退序列 / nigra 紫黑强
   *  色相轴；**龄相混置视觉弱于 moso/nigra** Inferred [13][14]——丛内
   *  深浅绿微差 + 粗细秆混置为主要层次）→ slot-0 = 0.45（弱谱中档：
   *  异龄秆常年混生常态 moso §5 锚 + 谱端色差幅度小的中低谱宽；深混
   *  端槽 5 / 齐相端槽 6 轴）。per-culm 龄相 = posHash 派生零 rng（模块
   *  头设计②）。【机制 = 家族共性；值 = 本资产特有（弱谱定性 Verified
   *  [1][2] + 混置弱读向 Inferred [13][14] 工程中档映射）】 */
  culmAgeMix: 0.45,

  // ── 秆形与节位 ──
  /** 胸径域下限（米，min + rng×span——**1.5–2.5cm 物种带逐位**：FRPS
   *  = FOC「(0.3–)1.5–2.5 cm」原变种段双源 Verified Spec §2〔0.3cm 端
   *  为观音竹矮变型段域外不取；[4]「径 5–22 厘米」源笔误不采；'Alphonse
   *  Karr' 温暖区栽培 5cm 极值记档不取 [9][10]〕——族内最细第三谱位
   *  〔径高比最小 → 位 6 悬臂偏柔读向输入〕）。与秆高正相关读向（同丛
   *  粗细秆共存 [13][14] Inferred）的消费侧 rank 配对归 3a。【机制 =
   *  家族共性；值 = 本资产特有（物种带 Verified [1][2] 逐位）】 */
  culmDiameterMin: 0.015,
  /** 胸径域跨度（0.015–0.025m——同丛粗细混置常态 [13][14] Inferred）。
   *  【同上】 */
  culmDiameterSpan: 0.01,
  /** 秆锥度比（半高径/胸径——近圆柱梢部略细）。**multiplex 无专项来源
   *  （Spec 无锥度句——本资产无现实基准）→ 竹类通性外推 = 族值
   *  0.62**（moso 0.57–0.67 实测换算带中位——**跨属外推记档**〔nigra
   *  为刚竹属内同属外推，本种簕竹属——竹秆通直近圆柱的普相弱外推，
   *  依据强度再降一档〕；半径剖面内插形状归 3a）。【竹相身份：槽间
   *  恒等】；【机制 = 家族共性；值 = 工程设定（竹类通性外推——无
   *  multiplex 现实基准，跨属记档）】 */
  culmTaper: 0.62,
  /** 全秆节数。**multiplex 无实测来源（Spec §2 Unknown）→ 节间 30–50cm
   *  〔FRPS=FOC 双源 Verified〕反推工程定档 22**（锚秆高 5.5m ÷ 22 ×
   *  midRatio 1.75 = 43.75cm ⊂ 30–50 带内中段——真节几何节位网格 +
   *  卡候选计划拓扑基；冠部枝盘 = 满秆枝叶低段 branchStart 结构性涌现
   *  18–20 盘/秆〔位 8 记档：≈ nodeCount 量级，远超散生两例每秆盘数〕；
   *  越带即回调 nodeCount/heightDomain 联动）。【结构计数类：槽间
   *  恒等】；【节数机制 = 家族共性；值 = 工程设定（Verified 节间反推
   *  ——节数本身 Unknown 不冒充现实锚）】 */
  nodeCount: 22,
  /** 枝下高比域下限（枝下高/秆高，min + rng×span——**基部第 2–3 节
   *  分枝 Verified 直句的比率化**：2/22 = 0.091 第 2 节 ↔ 0.182 ≈ 第 4
   *  节〔4/22 = 0.1818〕，域 [0.09, 0.18] 均值 ≈ 第 3 节——FRPS「自竿
   *  基部第二或第三节即开始」= FOC「branching from 2nd or 3rd node up」
   *  双源 Verified Spec §3/§4；满秆枝叶结构低分枝层〔文字锚承重〕——
   *  vs 散生两例枝下高比 0.33–0.50/0.55–0.65 长裸秆段**第二骨架差异
   *  轴**；园林常态下段疏枝相〔照片读向，三照数值分歧不承重 Spec §3〕
   *  由 slot-4 变体槽抬升承载〔双层口径〕）。【机制 = 家族共性；值 =
   *  本资产特有（结构直句 Verified [1][2] 比率化——工程换算 Inferred）】 */
  branchStartMin: 0.09,
  /** 枝下高比域跨度（0.09–0.18——逐秆分枝高散布，第 2–4 节带）。【同
   *  上】 */
  branchStartSpan: 0.09,
  /** 梢部弯垂强度域下限（0–1，min + rng×span——**静止弯垂语义**）。
   *  「**尾梢近直或略弯**、下部挺直」（FRPS [1] = FOC「suberect or
   *  apically slightly drooping」[2] 物种姿态直句 Verified）+ 枝梢下垂
   *  披挂为叶幕姿态〔归 3b/卡 aspect，非秆弯垂通道——位 6〕+ 位 6 秆
   *  细偏柔读向（径高比族内最小档）→ **工程定档主相 0.40–0.56/秆**
   *  （moso 0.42–0.58 同档微收——「近直或略弯」直句主相中带；挺拔端
   *  槽 3 / 园林披挂端槽 4；风致摆幅叠加归 3b aBend 位 6）。【机制 =
   *  家族共性；值 = 工程设定（姿态直句 Verified [1][2] + 幅度工程
   *  Inferred——无现实数值基准）】 */
  tipDroopMin: 0.4,
  /** 梢部弯垂强度域跨度（0.40–0.56——丛内弯垂个体差）。【同上】 */
  tipDroopSpan: 0.16,
  /** 分枝节节环构件强度 0–1。**节处稍隆起、无毛**（FRPS/FOC 双源
   *  Verified Spec §2——弱于 nigra 两环均隆起、同 moso 弱读向档直句）
   *  → 工程定档 **0.5**（moso 弱读向同值同判——High 档消费、Mid 并入
   *  节段轮廓；满秆枝叶 ⇒ 分枝节 = 全秆节位〔节环沿全秆消费〕）。
   *  【机制 = 家族共性；值 = 本资产特有（节处稍隆起 Verified [1][2]
   *  ——弱档工程取值）】 */
  nodeRidgeScale: 0.5,

  // ── 枝盘与叶簇卡 ──
  /** 每节分枝数。**每节数枝乃至多枝簇生、主枝稍较粗长**（FRPS = FOC
   *  「branches several to many, clustered, subequal or central slightly
   *  dominant」双源 Verified Spec §4——**簕竹属多枝簇生 ≠ 刚竹属每节
   *  2 枝一粗一细，家族共性锚 moso §4 二分枝在本种不适用——枝盘语言
   *  种级差异**，Step 1 位 1 裁定③）→ **工程定档 3**（「数枝」several
   *  下端保守值——预算承受位 + 簇生读向成立下限；主枝稍粗长 + 近等粗
   *  簇生的**方位律改写归 3a** 零 rng 确定性规则〔moso 二分枝一粗一细
   *  方位序的簕竹属改写——位 1 裁定③明文〕；3 = 计数类槽间恒等）。
   *  【结构计数类：槽间恒等】；【机制 = 家族共性（每节分枝数计数字段）
   *  ；值 = 本资产特有（多枝簇生 Verified [1][2]——「数枝」下端工程
   *  取档）】 */
  branchesPerNode: 3,
  /** 枝展幅域下限（米，min + rng×span）。志书无枝长直句（Unknown——
   *  无现实基准）→ **工程定档 0.50–0.85m**（**伞形上宽下窄轮廓**
   *  Verified [14]〔顶部冠幅远大于基部〕+ 族异速比例带参照〔nigra
   *  0.45–0.75 = 锚秆高 7.5–12.5% → 取 9–15% 伞形偏展档〕；卡挂点阵
   *  横向尺度基 = 冠幅涌现主载体——3a 探针核涌现冠幅回调）。【机制 =
   *  家族共性；值 = 工程设定（方向 Verified [14]，幅度工程——伞形
   *  偏展档）】 */
  branchReachMin: 0.5,
  /** 枝展幅域跨度（0.50–0.85m——丛内枝展散布）。【同上】 */
  branchReachSpan: 0.35,
  /** 枝盘卡存活比例。**工程定档 1.0**（全枝盘保留——满秆枝叶层叠读向
   *  身份承重〔沿 moso/nigra 校准终值带起步零偏离〕；预算旋钮探针定档
   *  ——High 上界 7,315 带内 91% 位，越带上界时优先回调此位〔moso 同注〕
   *  ——位 3 裁定④满秆枝叶预算旋钮承载位）。【工程设定——账目存活率
   *  位（shrub cardKeepRatio / moso whorlKeepRatio 同构）】 */
  whorlKeepRatio: 1.0,
  /** 每枝位叶簇卡挂点 t 序列（沿枝展方向归一位——内位 0.55 + 端位 1.0
   *  两卡/枝位的层叠计划；长度 = 2 = 每枝位卡数 K：22 × 3 × 2 = 132
   *  候选/秆的数组基，模块头）。**族校准终值带起步零偏离**（moso/nigra
   *  [0.55, 1.0] 先例值——密叶簇 5–12 叶归 3b 卡内叶数非卡数〔近缘差分
   *  ③〕；卡尺度与密度初值从族校准终值带起步无显著偏离 = 无疑点信号）。
   *  【结构计数类：数组长度槽间恒等】【工程设定——挂点采样计划位（枝
   *  盘层叠定性 Verified + 分布工程）】 */
  clusterCardT: [0.55, 1.0],
  /** 叶簇卡宽域下限（米，min + rng×span）。**聚合簇卡 = 5–12 真叶密簇
   *  幅 × 中距消费档工程放大**：真实簇幅（线形叶 5–16 × 0.7–1.6cm
   *  [1][2] Verified × 5–12 叶两列羽状散开 ≈0.10–0.25m——与 moso/nigra
   *  真叶簇幅同级，叶数密度 2–4 倍档〔近缘差分③——密簇端由 3b 每卡
   *  叶数承载〕）× 族工程放大带 → **族校准终值带起步 0.30–0.40m 零
   *  偏离**（moso/nigra 卡尺度终值带——点缀丛/竹篱中距消费档同级，3a
   *  实测定档回调）。【叶簇卡身份：槽间恒等】；【卡尺寸域机制 = 家族
   *  共性；值 = 工程设定（真叶尺寸 Verified [1][2] × 族工程放大带）】 */
  leafCardWidthMin: 0.3,
  /** 叶簇卡宽域跨度（0.30–0.40m）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardWidthSpan: 0.1,
  /** 叶簇卡长宽比域下限（min + rng×span）。**线形细长垂挂卡面比例**：
   *  叶线形 5–16 × 0.7–1.6cm 长宽比 ≈7–16（换算 Inferred Spec §2）
   *  + 末级小枝 5–12 叶两列羽状密簇 + **枝梢下垂披挂第一姿态**（Spec
   *  §9 Verified〔叶幕姿态面〕）→ **工程定档 1.5–2.2 细长垂挂档**（>
   *  nigra 1.2–1.7 / moso 披针短纵长比——线形叶种的卡面细长化，近缘
   *  差分③；**≠ 真叶长宽比 7–16**〔单叶线形轮廓归 3b SDF 内部〕：聚合
   *  簇卡为多叶羽列垂挂面比例）。【叶簇卡身份：槽间恒等】；【长宽比
   *  域机制 = 家族共性；值 = 本资产特有（线形叶 Verified [1][2] × 垂挂
   *  姿态 Verified [3][5][14] 工程细长化）】 */
  leafCardAspectMin: 1.5,
  /** 叶簇卡长宽比域跨度（1.5–2.2）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardAspectSpan: 0.7,

  /** 节间曲线组（**基密-中长-梢短**身份曲线——比率化三段锚 + 峰位；
   *  全组槽间恒等〔节间曲线身份〕）。**曲线形状 = 竹类通性外推**（Spec
   *  §2：multiplex 无逐节实测——沿基密–中长–梢密通性引用 moso §2 锚
   *  Inferred，**跨属弱外推记档**〔nigra 为刚竹属内、本种簕竹属——竹类
   *  节律通性普相，依据强度降档〕，比率组零偏离复用）；**绝对节间由
   *  本资产 Verified 带校准**——锚秆高 5.5m × 22 节 → 平均节间 = 25cm，
   *  mid = ×1.75 ≈ 43.75cm ⊂ 节间长 30–50cm〔FRPS=FOC 双源 Verified〕
   *  带内中段（nigra 锚法同构：锚位 mid 落带内）。几何侧归一缩放 Σ节间
   *  = 涌现秆高（曲线与体量解耦——断言 A5/A6）。 */
  internode: {
    /** 基段节间比（甚短基节——竹类通性外推，跨属记档）。【节间曲线
     *  身份：槽间恒等】【机制 = 家族共性；值 = 工程设定（竹类通性外推
     *  Inferred——引用 moso §2 锚，无 multiplex 现实基准）】 */
    internodeBaseRatio: 0.18,
    /** 峰值节间比（中部最长 30–50cm Verified——节间分段感主载体；绝对
     *  值由 nodeCount × 锚秆高校准 43.75cm 带内中段）。【节间曲线身份：
     *  槽间恒等】【值 = 本资产特有（中部值 Verified [1][2] × 曲线形状
     *  竹类通性外推）】 */
    internodeMidRatio: 1.75,
    /** 梢段节间比（梢部复短——竹类通性外推，幅度工程端）。【节间曲线
     *  身份：槽间恒等】【值 = 工程设定（梢短定性通性 Inferred + 幅度
     *  工程）】 */
    internodeTipRatio: 0.5,
    /** 峰位（中部最长摆位工程——竹类通性外推）。【节间曲线身份：槽间
     *  恒等】【值 = 工程设定（「中部」定性通性锚——moso §2 引用）】 */
    internodePeakPos: 0.55,
  },

  /** 秆面龄相色组（**龄相谱两端锚**——per-culm 龄相 posHash 参数驱动
   *  3b；**弱龄相谱**：幼端青绿+薄白蜡粉 → 老端绿光滑黄绿方向〔色差
   *  幅度族内最小——观秆识别轴最弱端，身份承重在丛构式轴，近缘差分
   *  ④〕；幼秆白蜡粉灰蓝调 + 棕色小刺毛 + 老秆枯鞘残留枯调均归 3b
   *  ageT 低段/干基调制弱读向〔位 9 不建器官〕；alphonse 卡条纹组见
   *  MULTIPLEX_PRESET_COLOR_ANCHORS；全组槽间恒等〔秆身份〕）。 */
  culmMaterial: {
    /** 幼秆色（当年新竹绿色端——「幼时薄被白蜡粉」绿色基调 [1][2]
     *  Verified + 官方箨照双问「幼秆青绿〔偏蓝绿深绿〕+ 节间上部灰蓝
     *  白粉霜感」[14]；RGB 工程锚 (79,122,88) 青绿冷调——B 分量抬高的
     *  青绿谱位 vs moso 幼端 (85,133,77) 的中绿谱位〔族内同绿对注记见
     *  色锚表头〕；白粉灰蓝调 = 3b ageT 低段属性不建独立色层路由〔位
     *  2 裁定——nigra 位 3 先例同构〕）。【秆身份：槽间恒等】【机制 =
     *  家族共性；值 = 本资产特有（色相方向 Verified [1][2][14]，RGB
     *  工程设定——文字谱承重不入采样带）】 */
    culmColorYoung: 0x4f7a58,
    /** 老秆色（老秆端——「老时光滑无毛、绿色」[1][2] Verified + 照片
     *  判读偏黄绿发黄方向 [13][14] Inferred 单源级；RGB 工程锚
     *  (117,150,90) 绿黄端——弱谱两端色差幅度小于 moso/nigra〔弱龄相
     *  谱〕）。【秆身份：槽间恒等】【同上】 */
    culmColorOld: 0x75965a,
  },

  /** 秆管拓扑预算（全组槽间恒等〔结构计数类〕——**单秆管面随秆细降档**
   *  位 3：radial 5 沿 nigra〔1.5–2.5cm 级秆径周向采样降档，较 moso 6
   *  降一档；Mid 档 radial 4 派生归 3a〕；segs 族先例值零偏离）。 */
  culmTopology: {
    /** 径向分段。**工程定档 5**（1.5–2.5cm 级秆径 @中景消费档的周向
     *  采样——真节几何 High/Mid 档共用；位 3「单秆 segs/radial 随秆细
     *  降档」承载位，沿 nigra 5 同档）。【结构计数类：槽间恒等】
     *  【工程设定（面数档）】 */
    radial: 5,
    /** 连续秆轴向分段。**工程定档 12**（族先例值零偏离——Low/Canopy
     *  连续管的梢部弯垂曲率采样预算；High/Mid 轴向 = nodeCount 22 真节
     *  驱动不读本值——分档混合的连续档承载位）。【结构计数类：槽间
     *  恒等】【工程设定（面数档）】 */
    segs: 12,
  },
};

/**
 * slot-1 小体量端组合（**体量差异轴下段**）：**幼龄/新栽丛 ≈4.5m**（物种
 * 典型带 4–7m 下段；域 [4.0, 5.0]——**下界 4.0 贴物种带底 Verified 记
 * 档**〔FOC 种级 1–7m 含矮变型全域不取〕；栽植起步 3–5 秆语境但秆数
 * 恒等〔计数类跨槽恒等——丛龄读向由体量/直径承载非秆数轴〕）。组合：
 * 体量域下移 + 胸径域下段收紧（1.5–2.0cm 带内下段——幼丛齐整）+ 枝展
 * 收（0.40–0.65 幼丛冠幅小）+ 倾角收（1.8–4.6° 幼丛齐整）。
 */
const MULTIPLEX_SLOT1_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈4.5m（物种带下段——幼龄/新栽丛；下界贴带底
   *  记档）。【本资产特有（物种带 Verified [1][2] 下段工程主窗）】 */
  heightDomain: [4.0, 1.0],
  culmDiameterMin: 0.015,
  culmDiameterSpan: 0.005,
  branchReachMin: 0.4,
  branchReachSpan: 0.25,
  culmLeanMin: 1.8,
  culmLeanSpan: 2.8,
};

/**
 * slot-2 大体量端组合（体量差异轴上段）：**壮龄大丛 ≈6.3m**（物种带上
 * 段；域 [5.5, 7.0]——**上限 7.0 贴物种带顶 Verified 记档**）。组合：
 * 体量域上移 + 胸径域上段（1.8–2.5cm 带内上段）+ 枝展放（0.58–0.90
 * 大丛冠幅）+ 弯垂微放（0.46–0.62 大秆梢垂稍显）。
 */
const MULTIPLEX_SLOT2_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈6.3m（物种带上段——上限 7.0 贴带顶记档）。
   *  【本资产特有（物种带 Verified [1][2] 上段）】 */
  heightDomain: [5.5, 1.5],
  culmDiameterMin: 0.018,
  culmDiameterSpan: 0.007,
  branchReachMin: 0.58,
  branchReachSpan: 0.32,
  tipDroopMin: 0.46,
  tipDroopSpan: 0.16,
};

/**
 * slot-3 挺拔端组合（**姿态轴直立端**）：**尾梢近直丛**（「尾梢近直或
 * 略弯、下部挺直」FRPS [1] = FOC「suberect」[2] 物种直句的直立主相端
 * —— Verified 姿态锚）。组合：弯垂域下压（0.22–0.36 近直梢）+ 倾角域
 * 收（1.5–4.5° 齐直丛）。其余贴标准——**近直身份非「无弯垂槽」**：
 * tipDroop 下限 >0 保留微垂相（「或略弯」端谱）。
 */
const MULTIPLEX_SLOT3_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 弯垂域：挺拔端下压（「尾梢近直」直句主相端——近直梢；0.22 下限
   *  = 微垂保留位非 0 直秆〔「或略弯」端谱〕）。【本资产特有（姿态
   *  直句 Verified [1][2] 直立端工程映射）】 */
  tipDroopMin: 0.22,
  tipDroopSpan: 0.14,
  culmLeanMin: 1.5,
  culmLeanSpan: 3,
};

/**
 * slot-4 园林垂披相组合（**姿态轴披挂端 × 园林下段疏枝相**——Spec §3
 * 双层口径的园林相层）：**园林养护密丛**（下段枝叶常缺——官方栽培丛
 * 照片判读枝叶集中上部 + 离地 1m 以下枯箨老秆残留 [14]〔养护清理/老丛
 * 自然落叶成分 Spec §3——照片数值三照分歧不承重，方向读向〕+ 枝梢
 * 下垂披挂显著端 [13][14]）。组合：**branchStart 抬升 0.28–0.38**（园林
 * 疏枝相——首盘第 7–9 节 ≈ 下段 1/3 疏枝，涌现盘带 13–15〔成员枝盘带
 * 下沿贡献槽——位 8 记档〕）+ 弯垂域抬升（0.62–0.84 显著垂披——伞形
 * 密垂冠幅读向）。
 */
const MULTIPLEX_SLOT4_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 枝下高比域：园林疏枝相抬升（下段枝叶常缺照片读向 [14] Inferred
   *  〔数值不承重——工程变体端非常态锚记档〕；结构常态层 = slot-0
   *  [0.09, 0.18] Verified 直句承载，本槽 = Spec §3 双层口径的园林相
   *  层；候选足额消费后按枝下高段丢弃的契约机制位——rng 恒等不破断言
   *  A2/A3）。【工程设定（园林相变体端——方向 Inferred [14]，非现实
   *  数值锚）】 */
  branchStartMin: 0.28,
  branchStartSpan: 0.1,
  /** 弯垂域：垂披端抬升（枝梢下垂披挂 Verified [13][14] 上段 + 老丛
   *  披挂相）。【本资产特有（披挂姿态 Verified [3][5][14] 工程上端
   *  映射）】 */
  tipDroopMin: 0.62,
  tipDroopSpan: 0.22,
};

/**
 * slot-5 深混龄端组合（**龄相轴混置深端**）：**异龄深混丛**（换秆异龄
 * 秆常年混生 moso §5 锚 + 深浅绿微差主层次 [13][14] Inferred 的谱宽上
 * 端——弱谱的深端读向）。组合：龄相谱宽抬升 0.65 + 弯垂微放（0.46–0.62
 * 老秆群梢垂相累计读向）。其余贴标准。
 */
const MULTIPLEX_SLOT5_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 龄相谱宽：深混龄端 0.65（弱谱深端——异龄混生常态的强化读向；
   *  per-culm posHash 散布幅；弱谱上限低于 nigra 0.9 强谱端〔弱龄相谱
   *  定性 Spec §5〕）。【本资产特有（异龄混生锚 + 混置 Inferred
   *  [13][14] 弱谱上端映射）】 */
  culmAgeMix: 0.65,
  tipDroopMin: 0.46,
  tipDroopSpan: 0.16,
};

/**
 * slot-6 龄相齐端组合（龄相轴混置浅端）：**同龄齐相丛**（新栽同龄丛
 * 读向——谱宽窄端；**非 Spec 自然常态锚**〔常态 = 异龄混生〕：同龄相
 * 为工程变体端——消费场景「新栽点缀丛/竹篱新植带」语境）。组合：龄相
 * 谱宽下压 0.25（秆色近齐一 + 少量 posHash 抖动保非机械感）。其余贴
 * 标准。
 */
const MULTIPLEX_SLOT6_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 龄相谱宽：齐相端 0.25（新栽同龄工程读向——变体端非常态锚记档；
   *  下限 >0 保留最小自然抖动）。【工程设定（消费场景变体端——常态
   *  异龄混生的对照端，非现实锚）】 */
  culmAgeMix: 0.25,
};

/**
 * slot-7 组合槽（**大体量 × 深混龄 × 常态满秆**——竹篱/背景屏障主力
 * 相）：密植绿篱带远档消费主形态（上段体量 + 异龄深混 + 满秆枝叶通体
 * 绿量的三维组合；域 [5.2, 7.0] ⊂ 物种带）。组合：体量域上段 + 胸径
 * 上段（1.7–2.5cm）+ 龄相谱宽 0.6 + 枝展放（0.55–0.90）+ 弯垂上段
 * （0.48–0.66）。
 */
const MULTIPLEX_SLOT7_PROFILE: BambooShapeProfile = {
  ...MULTIPLEX_SLOT0_PROFILE,
  /** 体量域：组合槽上段 ≈6.1m（竹篱/屏障主力相——密植带远档消费主
   *  形态；上限 7.0 贴带顶记档）。【本资产特有（物种带上段 × 龄相 ×
   *  姿态多维组合）】 */
  heightDomain: [5.2, 1.8],
  culmDiameterMin: 0.017,
  culmDiameterSpan: 0.008,
  culmAgeMix: 0.6,
  branchReachMin: 0.55,
  branchReachSpan: 0.35,
  tipDroopMin: 0.48,
  tipDroopSpan: 0.18,
};

/**
 * 形态槽路由表：索引 = shapeSlot（moso/nigra 八槽差量语法复制——
 * slot-1…7 以 slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维
 * 取值整体组合）。8 槽主轴覆盖（**体量 × 姿态〔弯垂 + 园林疏枝〕 ×
 * 龄相混置**差异轴展开——秆径随体量轴协同〔同丛粗细混置 [13][14]
 * Inferred〕）：体量带 ≈4.5–6.3m ⊆ 物种带 4–7（slot-1 小体量下界贴
 * 带底 / slot-0 锚 ≈5.5 / slot-2 大体量上限贴带顶 / slot-7 组合上段
 * ——**丛秆数轴不进槽差异**〔结构计数类跨槽恒等取 11 秆——表观丛密
 * 读向由 clumpRadius 0.45 紧聚恒值 + 连续参数承载，缺口候选归族门〕）×
 * 姿态（slot-3 挺拔〔弯垂 0.22–0.36 + 倾角 1.5–4.5°「尾梢近直」直句
 * 端〕/ slot-4 园林垂披相〔**branchStart 0.28–0.38 疏枝抬升** + 弯垂
 * 0.62–0.84——Spec §3 双层口径变体层，multiplex 特有槽差异键〕——
 * 弯垂常态带 [0.22, 0.84] ⊂ Inferred 工程域〔位 6 偏柔读向〕）× 龄相
 * 混置（slot-5 深混龄 0.65 / slot-6 齐相 0.25 / slot-7 组合深端 0.6
 * ——弱谱宽带 [0.25, 0.65] ⊂ [0,1]〔弱龄相谱定性〕）。
 * **结构计数类**（culmCount / nodeCount / branchesPerNode /
 * clusterCardT 长度 / culmTopology.radial·segs）与**身份类**（culmTaper
 * / internode 全组 / 卡宽与长宽比域 / culumMaterial 全组 / nodeRidgeScale）
 * 由差量展开继承**逐位恒等**（计数位逐位同值 = 面数与 rng 消费次数恒等
 * 的结构性保证——断言 A2）；槽差异全部落连续形态参数（实际使用 12 键
 * ⊆ familyContinuousKeys 15 键白名单——**branchStart 域首次入槽差异**
 * 〔满秆常态 ↔ 园林疏枝双层口径——候选消费后丢弃机制位 rng 恒等不破〕）；
 * **preset 分源位不在槽 profile**（preset 维——MultiplexCardPresetId
 * 槽外恒定）。morphSeed 路由见 assets/asset_bamboo_multiplex（Step 3a
 * 交付）。
 */
export const MULTIPLEX_SHAPE_PROFILES: BambooShapeProfile[] = [
  MULTIPLEX_SLOT0_PROFILE,
  MULTIPLEX_SLOT1_PROFILE,
  MULTIPLEX_SLOT2_PROFILE,
  MULTIPLEX_SLOT3_PROFILE,
  MULTIPLEX_SLOT4_PROFILE,
  MULTIPLEX_SLOT5_PROFILE,
  MULTIPLEX_SLOT6_PROFILE,
  MULTIPLEX_SLOT7_PROFILE,
];

/**
 * 孝顺竹 preset 色锚冻结表（**单源**：3b 材质配方（default 弱龄相谱 +
 * 白粉 ageT 低段 / alphonse 轴向条纹图案 + 新秆红粉 ageT 低段）/ 3c
 * CROWN_PRESETS 双行（crown + crownAlphonse）/ 注册面 meta swatch 全部
 * 从本导出 import 消费，注册面零手写十六进制〔MOSO/NIGRA_PRESET_COLOR_
 * ANCHORS 单源先例——**本 Step 键集提案，3b/3c 派遣简报冻结命名与键；
 * 实测涌现需回调时报回主代理对账后改**〕）。数值依据 multiplex-
 * reference.md Spec §消费摘要 + §5（秆色/叶色定性 Verified [1][2][14] /
 * 花秆条纹谱 Verified [1][3][9][10][15]——**RGB 采样不入带沿 nigra 网照
 * 先例**〔商用照明白平衡不可控 Spec §10 明细表〕，全部色值 = 文字谱
 * 承重的工程设定锚）；**族内同绿对注记**：multiplex 秆绿谱与 moso 秆
 * 绿谱天然近邻（幼端 (79,122,88) vs (85,133,77) / 老端 (117,150,90) vs
 * (125,154,85)——同绿竹现实非缺陷）：**秆色差分轴族内最弱端 = Step 1
 * 近缘差分④已裁定身份承重让位于丛构式轴**（抱团密丛/密度/叶幕/伞形
 * 承载差分）；幼端青绿冷调〔B 分量抬高 vs moso 中绿〕+ alphonse 卡黄底
 * 条纹〔与全族零近邻〕为秆面色面微差分位；叶色与 moso/nigra 叶色近邻
 * 度归 3b/3c 派遣简报逐位复核（本步 read-set 纪律不读既有色锚列）。
 */
export interface MultiplexPresetColorAnchors {
  /** 幼秆青绿 #4f7a58（default 卡龄相谱幼端锚——「幼时薄被白蜡粉」绿
   *  色基调 [1][2] Verified + 照片「青绿偏蓝绿深绿 + 灰蓝白粉霜」[14]；
   *  (79,122,88) 青绿冷调工程锚——B 分量抬高的青绿谱位；与
   *  MULTIPLEX_SLOT0.culmMaterial.culmColorYoung 同值冻结〔表内单源
   *  对账〕；3b default 卡 per-culm 龄相抖动的幼端锚；幼秆白蜡粉灰蓝
   *  调 = ageT 低段属性〔位 2——不建独立色层路由〕） */
  culmYoung: number;
  /** 老秆黄绿 #75965a（default 卡龄相谱老端锚——「老时光滑无毛、绿色」
   *  [1][2] Verified + 偏黄绿发黄方向照片判读 [13][14] Inferred；
   *  (117,150,90) 绿黄端工程锚——弱谱两端色差幅度族内最小〔弱龄相谱
   *  Spec §5〕；与 MULTIPLEX_SLOT0.culmMaterial.culmColorOld 同值冻结） */
  culmOld: number;
  /** 花秆黄底 #cec16e（alphonse 卡主底——「节间黄色、具不同宽度的绿色
   *  纵条纹」[1][3] + 「黄金间碧玉」[1] + bright golden-yellow [9][10]
   *  + 照片「淡黄绿（近乳黄）底」[15] 多源 Verified；(206,193,110)
   *  淡黄绿间金工程锚〔庭园阴下淡黄 ↔ 强光金黄的中间档〕；**alphonse
   *  卡主锚**——3b 轴向条纹图案底色端） */
  culmStripeYellow: number;
  /** 花秆绿条纹 #3f6b4a（alphonse 卡条纹端——「具不同宽度的绿色纵条
   *  纹」[1] + random green stripes of variable width [9][10] + 照片
   *  绿色细纵条纹 [15] 多源 Verified；(63,107,74) 深绿条纹工程锚——
   *  与 default 秆绿谱同系深化；**条纹宽度随机性与过节变化 = 3b 角向
   *  图案 SDF/着色器内部**——本键承载条纹色相非纹型〔RGB 采样不入带，
   *  条纹粉红成分终审分歧撤承重 Spec §5〕） */
  culmStripeGreen: number;
  /** 花秆乳白条纹 #d8d9c4（alphonse 卡副条纹端——照片双问「绿色与
   *  乳白细纵条纹相间」[15] Verified；(216,217,196) 乳白工程锚；与
   *  culmStripeGreen 构成条纹双色调——3b 角向图案的明纹端） */
  culmStripeCream: number;
  /** 新秆红粉调 #a86f5e（alphonse 卡 ageT 低段弱读向——照片「矮细新
   *  秆偏粉红/红褐调」[15] × 「强光下泛 magenta cast」[9] 互证 Verified
   *  〔终审厘定互证对象 = 新秆色调，主秆条纹无红粉成分〕；(168,111,94)
   *  红褐粉工程锚；3b alphonse 卡新秆段弱调制——非独立色层路由〔卡内
   *  ageT 低段属性〕） */
  culmShootPink: number;
  /** 叶上面亮绿 #4c8748（「上表面无毛亮绿」FRPS [1] = FOC「adaxially
   *  bright green」[2] Verified；(76,135,72) 亮绿工程锚；3b 簇卡 SDF
   *  近轴面色 + aLeafRand 统计谱主锚；卡内线形单叶轮廓 / 单叶 5–16 ×
   *  0.7–1.6cm〔Verified [1][2]〕/ 长宽比 ≈7–16〔换算 Inferred〕/
   *  **每卡 5–12 叶〔末级小枝 5–12 叶 Verified [1][2]——密簇端 2–4
   *  倍档，近缘差分③〕** + 两列羽状排布 [14] 归 3b SDF 内部——锚记档
   *  供 3b 派遣简报） */
  leafUpper: number;
  /** 叶下面粉绿 #8fae8c（「下表面粉绿而密被短柔毛」[1] = FOC「abaxially
   *  pale glaucous」[2] Verified + 照片「灰绿带粉霜感、哑光」[14]；
   *  (143,174,140) 粉绿灰绿工程锚；3b 簇卡 SDF 离轴面色〔两面异色——
   *  沿族先例结构〕） */
  leafLower: number;
  /** 混龄远读冠色 #4d7a4d（crown——default 卡远距混相：密叶幕绿主导 +
   *  绿秆线 + 深浅龄相微差调暗〔Spec §7 远景「密丛竖线列节奏 + 伞形
   *  叶幕团块连续带状绿量」Verified [5][7]〕；(77,122,77) 工程；3c
   *  CROWN_PRESETS default 行消费面，材质 GLSL 零消费） */
  crown: number;
  /** 花秆远读冠色 #8a9a5e（crownAlphonse——alphonse 卡远距读向端：
   *  黄底秆线 + 绿叶幕混合的黄绿远读调 (138,154,94) 工程；3c
   *  CROWN_PRESETS alphonse 行消费面——双卡冠色双行需求〔moso
   *  crown/crownPowder / nigra crown/crownMature 双行同构〕） */
  crownAlphonse: number;
}

/** 孝顺竹 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = default 秆两键〔弱龄相谱两端
 *  ——与 profile.culmMaterial 同值冻结〕+ alphonse 秆四键〔黄底 + 绿/
 *  乳白条纹双色调 + 新秆红粉低段——跨基因型品种卡谱位〕+ 叶两面两键 +
 *  冠双行两键〔十键——双卡差分位；**本 Step 提案键集，3b/3c 派遣简报
 *  冻结**〕） */
export const MULTIPLEX_PRESET_COLOR_ANCHORS: MultiplexPresetColorAnchors = {
  culmYoung: 0x4f7a58,
  culmOld: 0x75965a,
  culmStripeYellow: 0xcec16e,
  culmStripeGreen: 0x3f6b4a,
  culmStripeCream: 0xd8d9c4,
  culmShootPink: 0xa86f5e,
  leafUpper: 0x4c8748,
  leafLower: 0x8fae8c,
  crown: 0x4d7a4d,
  crownAlphonse: 0x8a9a5e,
};
