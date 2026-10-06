/**
 * runtime/procedural/tree/viburnum/viburnumMaterials —— 珊瑚树
 * （*Viburnum odoratissimum* Ker-Gawl.〔FRPS 72:56 条目 35 正名珊瑚树；科口径三源
 * 记档：FRPS 忍冬科 Caprifoliaceae ｜ FOC 五福花科 Adoxaceae ｜ 现行接受荚蒾科
 * Viburnaceae——命名位归 Spec/任务书〕，asset_shrub_viburnum）对生叶对列卡 /
 * 圆锥序花卡 / 枝干 / 冠卡影深度材质（T014.3 Step 3b，**灌木族第三成员材质实例**：
 * euonymus 对列卡**同语言第二成员**〔挂点律同族同类——恒对生整枝连续〕+ 圆锥序卡
 * **lagerstroemia 同型第二消费者** + 白→黄白同簇转色 age 场**pittosporum 先例对位
 * 第二例** + **先端谱系第三差分位**〔短尖-渐尖而钝头 vs euonymus 钝圆 0.62 ∥
 * pittosporum 微凹 V 型〕+ 枝龄 v 域门控皮第三例）。
 *
 * 职责：复制 euonymus（对列卡主参照——四工厂纪律 + 枝龄 v 域皮 + 深度域路由）/
 * pittosporum（团簇花卡同簇转色 age 场 + 三域 v 域 + 花卡快颤域路由）/
 * lagerstroemia（圆锥序卡三层结构主源——序级长轴结构复制 + 宽塔参数改写）先例
 * 已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 / <color_fragment>
 * 绝不触碰），物种配方按珊瑚树自己的 Reference Spec 换装——Spec docs/research/
 * viburnum-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致——D38 终审
 * 2026-10-06 零修正；生产一律以「消费摘要」区为准，叶形/缘/先端/花色/干皮分置
 * 下钻 §5）。主消费锚 = var. awabuki 日本珊瑚树（中国城市绿篱栽培主体三证）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离）】
 *   - 四工厂签名：createViburnumCanopyMaterial(level, preset) /
 *     createViburnumBarkMaterial(level) / createViburnumCanopyDepthMaterial(level)
 *     => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildViburnumMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a；VIBURNUM_CARD_PRESETS 两卡）**：
 *     缺省/'default'/未知 id → default 常绿深绿宽幅密丛长季身份卡（**叶域 only 配方
 *     ——花域分支不编译，program 更瘦**）；'blossom' → 5–6 月花季花叶同放混布卡
 *     （**双域全配方**：v∈[0,2.97] 对列叶卡〔与 default 逐字同源——成叶同域零键控
 *     第三例：常绿 + 5–6 月花 ⇒ 无幼叶相，osmanthus/lagerstroemia 先例对位〕+
 *     v∈[3.0,5.95] 圆锥序花卡）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约）**：
 *     v∈[0.0, 2.97] = **对列叶卡**（**u = 卡内横向空间坐标 [0,1]——014.1 修复轮族
 *     规范：SDF 消费 s = u−0.5 卡心居中，非周期列图案禁相位式误用/禁世界投影**；
 *     v 采原始域坐标——对列周期场平移不变，卡内任意 v 基位统计等价，对 3a 卡 v
 *     基位稳健）；v∈[3.0, 5.95] = **圆锥序花卡**（**u = 逐卡相位——花木族花卡契约**；
 *     横向重建走**方案 A 平移不变**〔011.6——花簇图案周期性前提，014.1 双向教训〕：
 *     s = dot(风前 position, normalize(cross(UP, 卡法线)))/FLOWER_CARD_W_MID
 *     〔**归一分母单源 = 几何侧冻结导出——本文件 import 消费做 SDF 尺度基准，不
 *     硬编码**；3a 已交付 **0.0966**（PANICLE 0.09–0.15 × 0.68–0.88 派生）vs 本
 *     SDF 尺度预期 ≈0.105 带〔awabuki 序宽域映射〕——偏差 −8% 在朵级亚像素零承诺
 *     容差内不触发回调，合并对账①已收口记档〕，主轴列/团链周期结构自然折叠
 *     任意 s）；v ≥ 6.0 = 皮组实心（域 + rand 双守卫）。[2.97,3.0) ∪ [5.95,6.0)
 *     = 安全隔离带（几何不产出）。
 *   - **FLOWER_CARD_W_MID（冻结——3a 几何单源导出，本文件 import 再导出
 *     VIBURNUM_FLOWER_CARD_W_MID 禁双写）**；花卡各向同性比 ASP = 1/0.78
 *     （**3a PANICLE_RATIO 宽塔带 [0.68, 0.88] 中值 0.78 倒数**——合并对账②
 *     已收口：逐卡 ratio 变化 vs 材质恒中值 ≤13% ∈ 宽塔参差读向）。
 *     叶卡各向同性比 = 1/0.85（对列卡家族冻结比——euonymus 同语言第二成员沿用；
 *     本地常量非冻结导出：简报未冻结叶卡比接口）。
 *   - **色锚单源（冻结——一律 import VIBURNUM_PRESET_COLOR_ANCHORS，禁手写十六进制
 *     禁双写；profile Step 2 已交付的冻结表单源）**：六消费位 = leaf 深绿 0x2e5e40
 *     （default 身份卡——「上面深绿色有光泽」四源）/ flowerWhite #f6f4ec（「花冠白
 *     色」白端——blossom 圆锥序卡开瓣主锚）/ flowerCream #efe7c6（「后变黄白色」
 *     转色端——白→黄白 age 场转色端）/ twig 绿红端 / oldStem 灰褐端（两值 profile
 *     stemMaterial 单源再导出——DAG 上游 = 槽 profile）；crownBlossom 远距混相端
 *     归 3c CROWN_PRESETS 行直接消费 profile（本文件零 GLSL 消费不导入）。3a meta
 *     swatch / 3c 冠色行消费同表。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡横向重建
 *     消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建专用，仅 blossom
 *     编译进**〔default 零重建链——叶卡卡内坐标无卡姿态前提〕）；aSeed/aBend/
 *     aLeafRand 契约字段沿用（aSeed 恒 0 缺省安全；卡内 aBend 根 0 → 尖 1；皮组
 *     aBend/aLeafRand 恒 0）。**树高锚 = 4.5m 同源**（×0.22222——profile slot-0
 *     heightDomain [4.25, 0.5] 域中值直读〔NC State 典型带中位——任务书裁定 4〕；
 *     锚同步轮直读涌现值无独立锚值——3c Stage 实测后偏差 >2% 归校准轮同步回调
 *     〔回调位 = VIB_WIND position.y × 0.22222 行 + VIB_LEAF_SHADE 冠基行 + 皮
 *     基部暗化带〕；摆幅 0.030 / 频率 1.26 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid 版 ∥ 花序 SIMPLE 三档同体〔影 pass 不吃朵级账〕∥ 皮实心；v 域三路
 *     路由恒在，default 几何下花域分支 = 无害死码——Runtime 跨卡共享一份，koe
 *     「深度色无关」先例同款）。**深度片元不挂噪声库**（SDF 字符串零 facVnoise
 *     ——引入即深度编译暴雷的保护性约束）。
 *
 * 【对列叶卡 SDF——euonymus 同语言第二成员 + 三差分位改写（非零新 SDF 字面；卡内
 *   横向域全 ALU 零噪声，任务书待裁决位 1「对列卡复用 + SDF 差分位改写」）】
 *   结构 = euonymus EUO_LEAF_SDF 整体复制（对列轴带 ∪ 对生叶对列两层 + 两叶 ±s
 *   严格镜像共享逐节 hash——对生科征的卡内表达，跨科第五例 Celastraceae →
 *   Adoxaceae/Viburnaceae），差分位三处：
 *   ① **轮廓 = 椭圆-矩圆形并行边读向**（FRPS「椭圆形至矩圆形或矩圆状倒卵形」——
 *      包络指数 0.92–1.16 峰 v 0.47–0.55 中带 + 基指数 0.84–0.72 **宽楔基稳定带**
 *      〔「基部宽楔形，稀圆形」——圆基端稀有不进；vs euonymus 0.86–0.66 阔楔↔圆基
 *      全带扫摆〕；中段低指数包络 = 矩圆并行边微平顶读向；vs euonymus 倒卵 1.00–
 *      1.40 峰 0.50–0.61 偏先端端）；大叶档参数面：对距 0.44–0.54 t 单位（euonymus
 *      0.28–0.34 小叶密对列 × 大叶节间放大——卡全跨度 [0,2.97] 每卡 ≈5.5–6.8 对
 *      的大叶疏对列密度差分）+ 叶长 0.42–0.52 s 单位 + 长宽比 1.60–2.30
 *      （真叶 7–13 × 4–9cm 配对主形带——profile leafAspect 域对齐）。
 *   ② **先端 = 短尖-渐尖而钝头（第三差分位——先端谱系库内新位）**：先端指数
 *      0.86–0.98 逐叶变幅（钝头 → 短尖——FRPS「顶端短尖至渐尖而钝头」正种 +
 *      awabuki「钝或急狭而钝头」）；v 0.92 处半宽 ≈23–34%——**介于 euonymus 钝圆
 *      apex 0.62〔满宽 42–51%〕与乔木渐尖谱 osmanthus 1.10–1.32/yedoensis 1.30
 *      〔≈16%〕之间**的第三差分位（vs pittosporum 微凹 V 型减边第四式记档）。
 *   ③ **叶缘 = 上部浅波状弱齿谱（crenulate 弱载波——介于 euonymus 钝齿与
 *      pittosporum 全缘之间）**：载波 **53.41 ≈ 2π·8.5**（awabuki「较规则的波状
 *      浅钝锯齿」——大叶规则波状 8–9 波位/叶长；族齿载波不串种：≠ tree3a 31.42 ∥
 *      osmanthus 37.70 ∥ euonymus 34.56 ∥ mcm 65.97 ∥ yedoensis 56.55 等）pow1.8
 *      波状钝圆（钝于 euonymus pow1.6 一档）+ **峰幅 = 0.10×半宽比例幅**（弱于
 *      euonymus 0.18×半宽一档——浅波状非钝齿档；强于 pittosporum 全缘零齿）+
 *      **上半部门控** smoothstep(0.52,0.62)→(0.88,0.94)（FOC "margin irregularly
 *      serrate **except at base**" 位段句——齿位上部〔远轴半〕、近全缘端常在）。
 *      **Mid/Low 去载波**（亚像素弱表达非身份承重——弱于 euonymus 同判例更不承重）。
 *   色面：两面色差**双源 Verified 档**（上面深绿有光泽四源 ↔ 背面淡绿「paler
 *   beneath」+ 柳州「背面淡绿色」双源——背面 ×(1.08,1.11,1.05)，强于 euonymus
 *   单源弱档 (1.05,1.07,1.04)）；革质光泽 roughness 0.47（厚革质 thothly leathery
 *   ——euonymus 0.46 < viburnum 0.47 < osmanthus 0.48 革质光亮带内独立值）；侧脉
 *   6–8 对**显著档**（awabuki 双志书锚 + 「连同中脉下面凸起而显著」直句——载波
 *   43.98 ≈ 2π·7 带中值〔euonymus/mcm 脉载波同值——脉载波非齿载波不适用不串种
 *   规则〕× 0.28/0.16 显著权重——高于 euonymus 不显档 0.22/0.12）；对列轴带 =
 *   长柄带红端微调（FOC 30b "Petiole reddish" 单源弱读——twig 绿红端 × 红偏置）。
 *
 * 【圆锥序花卡 SDF——lagerstroemia 同型第二消费者 + 参数面改写（任务书待裁决位 2
 *   「圆锥序卡复制 + 参数改写」；方案 A 平移不变全 ALU 零噪声）】序级三层结构
 *   复制 + 差分四处：
 *   ① 主轴列（竖直间距 1.02–1.12 s 单位 ≈ 一卡一序 + 逐卡相位错位）+ 侧枝列梳
 *      （3–5 级 hash——密花宽塔多层位 vs lgr 2–4 级疏层 + 微垂 droop 斜线）——结构
 *      同型 lgr；
 *   ② **锥形包络 = 宽尖塔（径长比 ≈0.9 宽塔差分）**：侧枝 reach = 0.42·pow(1−tl,
 *      0.50)（基 reach 0.42 vs 紫薇 0.31 × 缓锥度 pow0.50 vs 0.62——awabuki 序
 *      9–15cm 长 × 8–13cm 径宽塔读向；半高中位宽保持 0.71 vs 紫薇 0.65）+ 逐级
 *      参差 ±；**轴尖裸段按宽塔调**：级位步距 1/(Nlv+0.55)（裸段收窄 vs 紫薇
 *      +0.72——宽塔钝顶）+ 主轴顶链封顶带上探 (0.86,0.92)（vs 紫薇 0.82–0.88
 *      ——宽塔顶带仍宽）；
 *   ③ 沿列团链 = **密花小聚伞团并团连续链**（团距 0.085–0.110 < 团径 0.20–0.28
 *      ——并团连续〔vs pittosporum 团距 > 团径离散伞形〕；团粒半径 0.12–0.16 s
 *      ≈ 2.3–3.1cm 聚伞小团（竖向层距 ≈0.29 s 带内近邻接——密覆读向）；基段密化
 *      ×0.55——低级枝分枝密读向承 lgr；94% 团位
 *      + 92% 级存在断口参差收边）；
 *   ④ 朵级 = **7mm 极小档统计表达（M25 亚像素零承诺——osmanthus 纪律对位：朵级
 *      统计表达、可见性不承诺）**：朵格 0.055 s（7mm 辐状 + 梗隙）+ 辐状 5 瓣
 *      **cos5θ**（免 atan 复数幂族内共用——z⁵→cos5θ）+ 圆卵瓣浅谷半径场
 *      （0.55 + 0.45·pow^0.6——「裂片圆卵形」反折全开辐状浅缺刻 vs pittosporum
 *      倒披针离生深谷 0.42）+ 朵半径 0.030–0.036 s（≈6.3–7.6mm 辐状直径双志书锚
 *      ÷ 卡宽中值）——**色层不影响 alpha**（朵级真实裁切破影 pass 亚像素稳定，
 *      spectabilis/yedoensis/pittosporum 同判）；**无皱波**（vs 紫薇皱缩双载波
 *      不复制）+ **蕊不显**（「雄蕊略超出花冠」弱表达不建账——蕊环/药点层整段
 *      不进）+ 花药黄近景弱档**不实现记档**（7mm 朵级 @M25 亚像素零承诺下近景
 *      弱档无可辨消费位——蕊不显同判，任务书可选位裁定不建）。
 *   ⑤ **色场 = 白→黄白同簇转色 age 场（pittosporum 同簇转色先例对位第二例）**：
 *      age = 团内门控 × clamp(0.70·朵hash + (0.5−tl)·0.45 − 0.04)——**新花白端
 *      序上位富集**（圆锥序自基向顶开放时序的空间投影：基位老花黄白 ↔ 顶位新花
 *      白端——awabuki 5–6 月覆冠白簇主读向）+ 白 #f6f4ec ↔ 黄白 #efe7c6 逐朵
 *      mix（同簇白/黄白统计并存——0.70 hash 跨幅限幅）；序轴/花梗绿红细位
 *      （当年生枝绿或带红 + 叶柄带红——skel 通道弱档罩）。
 *   全孕性无装饰边花（FOC "without large sterile radiant flowers"——不建边花层，
 *   absence 记档）。
 *
 * 【皮语言不立号第三例维持（Step 1 裁定 6）——枝龄 v 域门控消费】
 *   - 多干灌木叶幕密生皮面近距可见度低身份条件不变（euonymus/pittosporum 同判
 *     第三例）——「平滑低纹理 + 色分置」工程处理，不立语言号。
 *   - **枝龄 v 域门控色分置（euonymus 首例法第三消费者）**：v∈[6.0,6.5) 老干
 *     灰褐 0x83786c ↔ v∈[6.5,7.0) 小枝绿红 0x7c8252（**色端 import
 *     ANCHORS.oldStem/twig 单源**——profile stemMaterial 承载族内最强三段谱系
 *     〔当年生枝绿红 → 一年生灰绿 → 老干灰褐〕两端；一年生中段由中带过渡承载），
 *     smoothstep(6.42, 6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 +
 *     ageNorm·0.97。
 *   - **瘤状皮孔微起伏 = 不实现记档（任务书可选位裁定）**：①「凸起的小瘤状皮孔」
 *     （FRPS/FOC lenticels + Bean's warted）本质为**几何起伏**非色斑——色层伪造
 *     起伏违背 Shader/Geometry 分离原则，族内先例（pittosporum 嫩枝皮孔 = 3a
 *     几何微起伏位记档）同判归 3a；②M25 主基线机位（任务书裁定 8）+ 叶幕密生
 *     皮面可见度低——色层近景弱档无可辨消费位；③**存在性归本测试 absence 断言
 *     记档、可见性不承诺**（任务书「若不实现记档理由」位——本档记档理由如上）。
 *   - 平滑低纹理微变 ±4% + 基部弱暗化（多干近地 0.30–1.60m 带 ×0.35 低调弱档，
 *     High——4.5m 锚等比）；苔藓/地衣不做；roughness 0.66 平滑基底（无光泽直句
 *     不立光泽档主张——pittosporum 同判）。
 *
 * 【风动两层——大体量灌木档 + 卡种域路由两档（uv.y 阈值 3.0——冻结 v 契约消费）】
 *   整丛缓摆 ~0.20Hz / 顶梢 ~3cm（**大体量灌木档**：3–6m 丛高长杠杆——摆幅 0.030
 *   介于灌木缩档 0.020〔euonymus/pittosporum 1.1–1.5m〕与乔木档 0.035–0.045 之间、
 *   频率 1.26 同向〔小体量 1.35 > viburnum 1.26 > 乔木 1.22〕；aSeed 个体相位，
 *   hash 常数 117.317/93.113 与先例相位流去相关）+ 卡级快颤**两档域路由**：
 *   **花序卡 = 高频低幅档 17–25 rad/s × ≤3.2mm**（花卡快颤档——yedoensis 花卡
 *   先例语义）∥ **叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm**（大叶革质硬叶——
 *   euonymus tier 语义同值）；aBend 契约实值（卡根 0 → 卡尖 1 线性，皮组恒 0）。
 *   **树高锚 4.5m 同源**（×0.22222——profile slot-0 heightDomain 域中值直读，锚
 *   同步轮无独立锚值）。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth = level
 *   各 3 键——全 12 键互异）】
 *   - canopy default：High = 对列全形（对列 + 轴带 + 弱波载波）+ 侧脉显著档 + 叶团
 *     + 透射 + 两面色差；Mid = SDF 简版（**去弱波载波**——亚像素弱表达非身份承重
 *     〔弱于 euonymus 同判例更不承重〕）+ 去脉/叶团（**透射 High/Mid 保留**——
 *     逆光绿丛中距读向）；Low = 同 Mid SDF + 去透射，片元零噪声。两卡叶域 GLSL
 *     逐字同源（成叶同域零键控——叶身份跨卡恒定）。
 *   - canopy blossom：叶域三档同上；花域 High = 序级 alpha（主轴列 + 侧枝列梳 +
 *     团链）+ 朵级 cos5θ 色层 + 白黄 age 场 + 序轴绿红细位；Mid/Low = 花域
 *     SIMPLE（序级 alpha 同源 + 团级色统计——朵级场随档去〔影 pass 同判〕）。
 *   - bark：High = 平滑微变 + 枝龄分置 + 基部弱暗化；Mid = 平滑微变 + 枝龄分置
 *     （暗化随档去——中距身份 = 枝龄色分置）；Low = 色调均值化 + 枝龄分置（远距
 *     剪影项三档保留——冠缘绿红细枝 vs 灰褐干），零噪声采样。
 *   - depth：叶 SDF 档内同步（High = 弱齿版 / Mid·Low = 简版）+ 花序 SIMPLE 三档
 *     同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001) mix + v≥6.0 域守卫双保险
 *     ——platanus 恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'viburnum:canopy'[:level][:preset] / 'viburnum:bark'
 *     [:level] / 'viburnum:canopy-depth'[:level]（canopy 6 键 × '+dither' 后缀 +
 *     bark 3 键 +dither + depth 3 键裸 = 12 键全异；viburnum 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× + 对列 SDF
 *     （hash + 三角 + pow×2 ≈ 双叶包络）≈3× + 脉 ≈1× + 色合成（变奏/两面/透射）
 *     ≈2× ≈ **9×**（euonymus 叶路径同量级）；花路径 = 圆锥序 strand（4× sin-hash
 *     + 格点 ALU）≈6× + 朵级 cos5θ（z⁵ 链 2 复乘 + 格 hash）≈2× + 色合成 ≈1.5×
 *     ≈ **9.5×**（lgr 朵级场更重〔z⁶+z¹²/z¹⁸+皱缩〕——本例无皱波无蕊层的减负位）
 *     ；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 对列 SDF + 圆锥序 strand 纯 ALU ≈ **6×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零 atan**
 *     （对列卡 ±s 镜像折叠 + 花序 cos5θ 复数幂——vs pittosporum 轮盘放射 1 处）。
 *
 * 【镜像偏离记档（vs euonymus/pittosporum/lagerstroemia 复制源——简报明示项，非
 *   契约破例）】
 *   ① vs euonymus（叶卡主源）：**三域 v 域表改版**（叶 [0,2.97] ∥ 花序 [3.0,5.95]
 *      ∥ 皮 [6.0,6.97]——vs euonymus [0,6) 单叶域）；三差分位（矩圆轮廓带 + 短尖
 *      渐尖钝头 apex 0.86–0.98 + 弱波载波 53.41 ×0.20 比例幅）；双源两面差强档 +
 *      侧脉显著档 + 透射 0.208 / roughness 0.47 厚革质独立谱位；风动大体量灌木档
 *      （0.030/1.26 vs 灌木缩档 0.020/1.35）+ 快颤两档改 **uv.y 域 3.0 卡种路由**
 *      （vs euonymus aLeafRand hash 分档——双卡型资产的域开关位，pittosporum 同式
 *      ）；深度路由三路（vs euonymus 两路）。
 *   ② vs pittosporum（花卡同簇转色先例）：花卡语言 = **圆锥序卡三层长轴结构**
 *      （vs 团簇斜枝列梳 + 伞形团链——lagerstroemia 同型第二消费者）；朵级 = 圆卵
 *      瓣浅谷 0.55（vs 倒披针离生深谷 0.42）；age 场梯度源 = **序内 tl**（vs 卡内
 *      fract(v)——圆锥序自基向顶开放时序读向）；零 atan 差分（pittosporum 轮盘
 *      放射 1 处）。
 *   ③ vs lagerstroemia（圆锥序主源）：**宽塔锥形比差分**（reach 0.42/pow0.50 vs
 *      0.31/pow0.62 + 轴尖裸段收窄 +0.55 vs +0.72 + 顶链封顶 0.86–0.92 vs
 *      0.82–0.88）；朵级 = 5 瓣 cos5θ 圆卵浅谷无皱波（vs 6 瓣 cos6θ 全瓣皱缩双载波
 *      + 长爪两段 + 蕊显性 z¹⁸ 药点——蕊不显/无皱波/无爪三减法）；朵级尺度 =
 *      7mm 极小档统计表达（vs 紫薇 3–4cm 朵粒 alpha 承载——朵级降为纯色层）；
 *      蕾时相层不进（vs lgr mauve 蕾罩——Spec 无蕾色锚不编造）；双卡角色 = 常绿
 *      成叶同域零键控（vs lgr 夏花成叶同域——同型第三例）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）——①②③ 合并对账已
 *   收口（3a viburnumGeometry 落地后本会话完成接线，2026-10-06）】
 *   ① **FLOWER_CARD_W_MID〔已收口〕**：3a 交付 FLOWER_CARD_W_MID = 0.0966
 *      （PANICLE 0.09–0.15 × 0.68–0.88 派生）vs 本 SDF 尺度预期 ≈0.105 带——
 *      偏差 −8% 在朵级亚像素零承诺容差内（朵径映射 5.8–7.0mm 含 7mm 锚），不触
 *      发回调记档；import 名 = 3a 无前缀导出名（本文件再导出 VIBURNUM 前缀族名）；
 *   ② **花卡各向同性比〔已收口〕**：ASP = 1/0.78（3a PANICLE_RATIO 带中值 0.78
 *      倒数——逐卡 0.68–0.88 变化 vs 材质恒中值 ≤13% ∈ 宽塔参差读向）；
 *   ③ **序 v 跨度〔已收口——结构差分记档〕**：3a 圆锥序卡 = 单卡单序全跨度
 *      （v 3.0→5.95），tl 改**卡锚定归一 (t−3.0)/2.95**（vs lgr 卡窗 ≈1 域单位
 *      周期场 fract 路径——同型第二消费者的卡契约差分；卡锚定零基位方差）；
 *   ④ 叶卡对距 0.40–0.48 与 3a 卡窗 v 跨度的每窗对数对账（≈2 对/单位窗 at
 *      对距 0.44——大叶负调档 vs euonymus 3 对/窗；K=8=4 对生对由多卡承载）；
 *   ⑤ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项）；
 *   ⑥ 树高锚 4.5m 同源 + 丛冠基 0.35m 工程占位 + 皮基部暗化带（3c Stage 实测
 *      同步轮回调——简报 ±2% 对齐目标；摆幅/频率绝对量不随锚联动）；
 *   ⑦ 叶背暗红色微腺点 + 脉腋簇状毛（FRPS=FOC 近景细节档——简报未点名不进，
 *      记档归族级）；
 *   ⑧ **pittosporum 朵级 cos5θ 先例公式观察记档（族级复核位）**：先例
 *      pitFRe5 = Z2.x·x − Z2.y·y 实为 Re(z³)（/r⁵ 归一 = cos3θ/r² 非纯角函数）
 *      ——1.1–1.3cm 亚像素朵级下三/五瓣不可辨故先例验收未暴露；本资产采
 *      z→z²→z⁴→z⁵ 正确链（Re(z⁴)·x−Im(z⁴)·y = x⁵−10x³y²+5xy⁴），族门复核时
 *      先例可同法修正（不属本文件改动面）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN_PRESETS blossom 行——3c
 *   接线）与 meta swatch（3a）消费 VIBURNUM_PRESET_COLOR_ANCHORS（多处同源锚点，
 *   合并对账用）；树高锚直读 profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { VIBURNUM_PRESET_COLOR_ANCHORS, VIBURNUM_SLOT0_PROFILE } from './viburnumShapeProfile';
import { FLOWER_CARD_W_MID } from './viburnumGeometry';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`viburnum 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile / 几何单源 import——DAG 上游 = viburnumShapeProfile /
//    viburnumGeometry）──────────────────────────────────────────────────────────────

/**
 * 花序卡宽域中值（横向归一分母——方案 A）：**单源 = viburnumGeometry
 * FLOWER_CARD_W_MID**（3a 几何侧真相源冻结导出——派生 = (0.09×0.68 + 0.15×
 * 0.88)/2 = **0.0966**〔PANICLE_LENGTH 0.09–0.15 × PANICLE_RATIO 0.68–0.88 两域
 * 常量〕；本文件 import 再导出——kaizuka/pittosporum「3a 先锁、构造色落地后对账」
 * 同型 DAG，禁双写禁硬编码）。**合并对账项①已收口（2026-10-06）**：交付值
 * 0.0966 vs 本 SDF 尺度预期 ≈0.105 带〔awabuki 序宽域映射〕——偏差 −8%，朵半径
 * 映射 2.9–3.5mm（径 5.8–7.0mm）仍含 7mm 辐状锚 / 团粒 0.97–1.35cm 团径带内
 * ——**不触发回调记档**（偏差在朵级亚像素零承诺容差内）。
 */
export { FLOWER_CARD_W_MID as VIBURNUM_FLOWER_CARD_W_MID };

/** 花序卡各向同性比（t 域单位→s 卡宽单位折算）：卡长/卡宽 = 1/0.78（**3a
 * PANICLE_RATIO 宽塔带 [0.68, 0.88] 中值 0.78 倒数**——几何侧卡宽长比带单源；
 * 合并对账项②已收口：材质侧按几何带中值对齐，逐卡 ratio 0.68–0.88 变化 vs 材质
 * 恒中值 ≤13% 各向异性 ∈ 宽塔参差读向内——3a 对账项） */
const VIB_FLOWER_ASP = 1 / 0.78;

/** 对列叶卡各向同性比（t 单位→卡内横向单位折算）：卡长/卡宽 = 1/0.85（对列卡
 * 家族冻结比——euonymus 同语言第二成员沿用；本地常量：简报未冻结叶卡比接口） */
const VIB_CARD_ASP = 1 / 0.85;

/** 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值 **4.5m**
 *  同源直读（[4.25, 0.5] → 4.50——NC State 典型带 3–6m 中位〔任务书裁定 4〕；锚
 *  同步轮直读涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调） */
const VIB_TREE_HEIGHT = VIBURNUM_SLOT0_PROFILE.heightDomain[0] + VIBURNUM_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——VIBURNUM_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = viburnumShapeProfile 冻结表）────────────────────────

/** 叶卡基色：常绿深绿光泽 #2e5e40（leaf——default 身份卡 + blossom 叶分支同值；「上面深绿色有光泽」四源深绿最暗端独立取值） */
export const VIBURNUM_LEAF_CARD_COLOR = VIBURNUM_PRESET_COLOR_ANCHORS.leaf;
/** 花白端 #f6f4ec（flowerWhite——白→黄白转色 age 场新花端 + blossom 基色记账位） */
export const VIBURNUM_FLOWER_WHITE_COLOR = VIBURNUM_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花黄白端 #efe7c6（flowerCream——「后变黄白色」转色端；同簇转色 age 场老花端） */
export const VIBURNUM_FLOWER_CREAM_COLOR = VIBURNUM_PRESET_COLOR_ANCHORS.flowerCream;
/** 小枝绿红端 #7c8252（twig——profile stemMaterial 单源再导出；枝龄门控嫩端 + 对列轴带细位） */
export const VIBURNUM_TWIG_COLOR = VIBURNUM_PRESET_COLOR_ANCHORS.twig;
/** 老干灰褐端 #83786c（oldStem——profile stemMaterial 单源再导出；枝龄门控老端 + bark 基色记账位） */
export const VIBURNUM_OLD_STEM_COLOR = VIBURNUM_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/blossom = 结构级双卡分源〔3a VIBURNUM_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type ViburnumMaterialPresetId = 'default' | 'blossom';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(VIBURNUM_LEAF_CARD_COLOR);
const flowerWhiteLinear = new THREE.Color(VIBURNUM_FLOWER_WHITE_COLOR);
const flowerCreamLinear = new THREE.Color(VIBURNUM_FLOWER_CREAM_COLOR);
const twigLinear = new THREE.Color(VIBURNUM_TWIG_COLOR);
const oldStemLinear = new THREE.Color(VIBURNUM_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆大体量灌木档（aSeed 个体相位——3–6m 丛高长杠杆）+ 卡级
 * 快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花序卡高频低幅
 * （花卡快颤档——yedoensis 花卡先例语义）/ 叶卡中频中幅（大叶革质硬叶——
 * euonymus tier 语义同值）。公式方法沿先例验收配方；数值记档：hash 常数
 * 117.317/93.113（与先例相位流去相关）+ 树高锚 **4.5m 同源**（×0.22222——
 * profile slot-0 heightDomain 域中值直读；摆幅 0.030 / 频率 1.26 为绝对物理量
 * 不随锚联动——大体量灌木档：灌木缩档 0.020/1.35 < viburnum 0.030/1.26 < 乔木
 * 0.035–0.045/1.22）。
 */
const VIB_WIND = /* glsl */ `
// viburnum wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float vibWindPhase = fract(sin(aSeed * 117.317 + 5.9) * 43758.5453);
float vibWindH = clamp(position.y * ${fmt(1 / VIB_TREE_HEIGHT)}, 0.0, 1.0); // /4.5m 同源锚（profile slot-0 heightDomain [4.25, 0.5] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float vibSway = vibWindH * vibWindH * 0.030 * sin(uTime * 1.26 + vibWindPhase * 6.28318 + vibWindH * 1.4); // 摆幅 0.030 大体量灌木档（3–6m 丛高长杠杆——灌木缩档 0.020 与乔木档 0.035 之间）/ 频率 1.26 同向（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花序档但 aBend ≡ 0 恒静）：花序卡高频低幅（花卡快颤档 17–25 rad/s × ≤3.2mm）/ 叶卡中频中幅（大叶革质硬叶 12–17 rad/s × ≤4.6mm——euonymus tier 语义同值）
float vibIsFlower = step(3.0, uv.y);
float vibFlutterPhase = fract(sin((aSeed + aLeafRand) * 93.113 + 8.3) * 43758.5453);
float vibFlutterAmp = mix(0.0046, 0.0032, vibIsFlower); // 中频中幅 ≤4.6mm（大叶革质）/ 高频低幅 ≤3.2mm（花序卡）
float vibFlutterW = mix(12.0 + 5.0 * vibFlutterPhase, 17.0 + 8.0 * vibFlutterPhase, vibIsFlower); // 12–17 / 17–25 rad/s 两档
float vibFlutter = aBend * vibFlutterAmp * sin(uTime * vibFlutterW + vibFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (vibSway + vibFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(vibSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * vibFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const VIB_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 对列叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────

/**
 * 珊瑚树对生叶对列覆盖率·High 弱齿版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u − 0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）** / v 域
 * [0, 2.97] 原始坐标平移不变；逐卡 hash 源 = **aLeafRand**）：euonymus 对列卡
 * 同语言第二成员——对列轴带 ∪ 对生叶对列两层 + 两叶 ±s 严格镜像（共享逐节
 * hash）；三差分位 = 椭圆-矩圆包络（峰 v 0.47–0.55 + 宽楔基 0.84–0.72）+ **短尖
 * 渐尖钝头先端指数 0.86–0.98（先端谱系第三差分位——钝圆 0.62 与渐尖谱 1.04+ 之
 * 间）** + 上部浅波弱齿 crenulate 载波（53.41 ≈ 2π·8.5 pow1.8 + 比例幅 0.10×半宽
 * + 上半部门控）；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译
 * 暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.028——大卡 AA 口径，
 * 对列卡坡宽随卡尺度 0.016〔euonymus 0.04–0.06 卡〕→ 0.028〔本例 0.09–0.16 卡〕
 * 放大）。out 参四通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 */
const VIB_LEAF_SDF = /* glsl */ `
float vibLeafAlpha(vec2 vibUv, float vibR, out float vibLw, out float vibLv, out float vibLh, out float vibAx) {
  vibLw = 0.0; vibLv = 0.5; vibLh = 0.0; vibAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float vibS = vibUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中；对生 ±s 镜像语义直接承载）
  float vibT = vibUv.y; // 原始域坐标 [0,2.97]（平移不变场——卡内任意 v 基位统计等价，对 3a 卡 v 基位稳健）
  // 对生叶对列：对距 0.44–0.54 t 单位（大叶节间对距放大——vs euonymus 0.28–0.34 小叶密对列；卡全跨度 [0,2.97] 每卡 ≈5.5–6.8 对；逐卡常数 hash 源 = aLeafRand）+ 基位相位平移（任意卡窗统计等价）
  float vibSig = 0.44 + 0.10 * fract(vibR * 9.1 + 0.27);
  float vibT0 = fract(vibR * 5.13) * vibSig;
  float vibK = floor((vibT - vibT0) / vibSig + 0.5);
  float vibTk = vibK * vibSig + vibT0; // 最近对生节位
  float vibH = fract(sin(vibK * 297.3 + 23.1 + vibR * 9.1) * 43758.5453); // 逐节（对生对单位）hash——aLeafRand 通道（uv.u 空间坐标不承载逐卡常数）
  float vibPresent = step(0.04, fract(vibH * 7.1)); // 96% 节位有对（缺席 = 节间裁穿——簇内孔隙）
  // 对列轴带（对生对的着轴短枝 + 长柄读向——通贯卡窗连续细带；1–2(–3)cm 长柄族内唯一档）
  float vibAxW = 0.026 + 0.008 * fract(vibR * 7.17);
  float vibAxE = vibAxW - abs(vibS);
  vibAx = step(0.0, vibAxE); // 轴带罩（色层小枝绿红细位消费）
  // 对生叶对（两叶 ±s 严格镜像 = |s| 折算进 +叶帧——共享 lean/长/宽/包络/齿相位的逐节 hash = 对生科征卡内表达）
  float vibLean = 0.40 + 0.38 * fract(vibH * 3.17); // 叶仰角 0.40–0.78 rad（约 23–45°——大叶平展微降档 vs euonymus 0.45–0.85）
  float vibLL = 0.42 + 0.10 * fract(vibH * 5.31); // 叶长 0.42–0.52 s 单位（大叶档——叶充卡比上调 vs euonymus 0.34–0.42）
  float vibAsp = 1.60 + 0.70 * fract(vibH * 4.71); // 长宽比 1.60–2.30（真叶 7–13 × 4–9cm 配对主形带——profile leafAspect 域对齐）
  float vibHw = vibLL / (2.0 * vibAsp); // 半宽极值
  float vibPw = mix(0.92, 1.16, fract(vibH * 6.13)); // 椭圆↔矩圆逐对变奏（峰 v 0.47–0.55 中带——「椭圆形至矩圆形」并行边读向；vs euonymus 倒卵 1.00–1.40 峰 0.50–0.61 偏先端端）
  float vibEb = mix(0.84, 0.72, fract(vibH * 8.31)); // 基指数 0.84–0.72（宽楔基稳定带——「基部宽楔形，稀圆形」圆基端稀有不进；vs euonymus 0.86–0.66 阔楔↔圆基全带扫摆收窄到宽楔端）
  vec2 vibDt = vec2(abs(vibS), (vibT - vibTk) * ${fmt(VIB_CARD_ASP)}); // 节位相对量（|s| 对生镜像折叠进 +叶帧；t ×ASP = 物理各向同性折算）
  vec2 vibA = vec2(cos(vibLean), sin(vibLean)); // 叶轴（+叶帧——−叶为其镜像）
  float vibXp = dot(vibDt, vibA); // 沿叶轴（0 节位 → L 叶尖；节位后方负值经 v clamp 裁）
  float vibYp = abs(dot(vibDt, vec2(-vibA.y, vibA.x))); // 横叶轴
  float vibV = clamp(vibXp / vibLL, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float vibApex = 0.86 + 0.12 * fract(vibH * 7.39); // 先端指数 0.86–0.98（钝头 → 短尖逐叶变幅——「短尖至渐尖而钝头」+ awabuki「钝或急狭而钝头」）
  float vibEnvSin = sin(3.14159 * pow(vibV, vibPw));
  float vibEnv = vibHw * pow(vibEnvSin, mix(vibEb, vibApex, smoothstep(0.30, 0.94, vibV))); // 包络：宽楔基 → 短尖渐尖钝头（apex 0.86–0.98 先端谱系第三差分位——v 0.92 满宽 ≈23–34%，介于 euonymus 钝圆 42–51% 与渐尖谱 ≈16% 之间）
  // 上部浅波弱齿（awabuki「较规则的波状浅钝锯齿」——弱于 euonymus 钝齿一档强于 pittosporum 全缘）：载波 53.41 ≈ 2π·8.5 规则波状（族齿载波不串种）pow1.8 波状钝圆 + 比例幅 0.10×半宽 + 上半部门控（FOC "irregularly serrate except at base" 位段句——齿位上部、近全缘端常在）
  float vibTooth = pow(0.5 + 0.5 * cos(vibV * 53.41 - fract(vibH * 2.13) * 6.28), 1.8);
  float vibGate = smoothstep(0.52, 0.62, vibV) * (1.0 - smoothstep(0.88, 0.94, vibV)); // 上半部门控（下半部近全缘）
  float vibSerr = (vibTooth - 0.5) * vibHw * 0.20 * vibGate; // 峰幅 0.10×半宽（比例幅——浅波状弱于 euonymus 0.18×半宽一档）
  float vibEdge = mix(-1.0, vibEnv + vibSerr - vibYp, vibPresent);
  vibLw = mix(0.0, clamp(vibYp / max(vibHw, 0.0001), 0.0, 1.5), vibPresent); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——缘带/中脉色层消费）
  vibLv = mix(0.5, vibV, vibPresent); // 叶内纵向（脉色层消费；结构外 0.5 中性）
  vibLh = mix(0.0, vibH, vibPresent); // 逐节 hash（变奏色层消费）
  return clamp(max(vibAxE, vibEdge) / 0.028 + 0.5, 0.0, 1.0); // alpha = 轴带 ∪ 叶对（坡宽 0.028——大卡 AA 口径，档间 AA 边一致）
}
`;

/**
 * 对列叶卡覆盖率·Mid/Low 简版（SDF 单一来源第二变体——**弱波载波亚像素非身份
 * 承重 Mid 即去记档**〔弱于 euonymus 同判例更不承重〕；对列结构/包络/短尖钝头
 * 先端各项与 High 逐字同源——档间叶形身份一致的去细节不改形原则）。与 High 同
 * 函数名同签名，深度材质按档取用。零 facVnoise（深度同源前提）。
 */
const VIB_LEAF_SDF_SIMPLE = /* glsl */ `
float vibLeafAlpha(vec2 vibUv, float vibR, out float vibLw, out float vibLv, out float vibLh, out float vibAx) {
  vibLw = 0.0; vibLv = 0.5; vibLh = 0.0; vibAx = 0.0;
  float vibS = vibUv.x - 0.5;
  float vibT = vibUv.y;
  float vibSig = 0.44 + 0.10 * fract(vibR * 9.1 + 0.27); // （与 High 逐字同源）
  float vibT0 = fract(vibR * 5.13) * vibSig;
  float vibK = floor((vibT - vibT0) / vibSig + 0.5);
  float vibTk = vibK * vibSig + vibT0;
  float vibH = fract(sin(vibK * 297.3 + 23.1 + vibR * 9.1) * 43758.5453);
  float vibPresent = step(0.04, fract(vibH * 7.1));
  float vibAxW = 0.026 + 0.008 * fract(vibR * 7.17);
  float vibAxE = vibAxW - abs(vibS);
  vibAx = step(0.0, vibAxE);
  float vibLean = 0.40 + 0.38 * fract(vibH * 3.17);
  float vibLL = 0.42 + 0.10 * fract(vibH * 5.31);
  float vibAsp = 1.60 + 0.70 * fract(vibH * 4.71);
  float vibHw = vibLL / (2.0 * vibAsp);
  float vibPw = mix(0.92, 1.16, fract(vibH * 6.13));
  float vibEb = mix(0.84, 0.72, fract(vibH * 8.31));
  vec2 vibDt = vec2(abs(vibS), (vibT - vibTk) * ${fmt(VIB_CARD_ASP)});
  vec2 vibA = vec2(cos(vibLean), sin(vibLean));
  float vibXp = dot(vibDt, vibA);
  float vibYp = abs(dot(vibDt, vec2(-vibA.y, vibA.x)));
  float vibV = clamp(vibXp / vibLL, 0.001, 0.999);
  float vibApex = 0.86 + 0.12 * fract(vibH * 7.39);
  float vibEnvSin = sin(3.14159 * pow(vibV, vibPw));
  float vibEnv = vibHw * pow(vibEnvSin, mix(vibEb, vibApex, smoothstep(0.30, 0.94, vibV)));
  float vibEdge = mix(-1.0, vibEnv - vibYp, vibPresent); // 去弱波载波（亚像素弱表达非身份承重——中距即去）
  vibLw = mix(0.0, clamp(vibYp / max(vibHw, 0.0001), 0.0, 1.5), vibPresent);
  vibLv = mix(0.5, vibV, vibPresent);
  vibLh = mix(0.0, vibH, vibPresent);
  return clamp(max(vibAxE, vibEdge) / 0.028 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 圆锥序花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────

/**
 * 圆锥序花卡结构核心（**lagerstroemia 同型第二消费者 + 宽塔参数改写**——方案 A
 * 平移不变全 ALU 零噪声）：横向重建 vibFSpread + 三层结构 vibFStrand（主轴列 +
 * 侧枝列梳 + 锥形包络 + 沿列团链）。返回合成 edge（近似符号距离）；**out 五通道
 * = 朵级色场输入（最近团归属 hash/团内坐标/团粒半径/序内竖向 tl）+ 结构骨架罩
 * skel**——单返回主值 + out 通道无条件覆写（X4000 口径——哑元调用零回读安全）。
 * **序内竖向 tl = 卡锚定归一 (t−3.0)/2.95（合并对账项③已收口）**：3a 圆锥序卡
 * = 单卡单序全跨度（v 3.0 序基 → 5.95 序顶——vs lgr 卡窗 ≈1 域单位周期场的结构
 * 差分；tl 卡锚定零基位方差——任意卡统计恒等的结构性保证）。宽塔差分：reach
 * 0.42·pow0.50（vs 紫薇 0.31·pow0.62）+ 轴尖裸段收窄 1/(Nlv+0.55)（vs +0.72）
 * + 顶链封顶 (0.86,0.92)（vs 0.82–0.88）。
 */
const VIB_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花序卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花序卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提〔3a 花序卡法线恒水平 n = axis×UP——前提结构性成立〕；
// ±号对 |s| 结构无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float vibFSpread(vec3 vibFWPos, vec3 vibFWNrm) {
  return dot(vibFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), vibFWNrm))) / ${fmt(FLOWER_CARD_W_MID)};
}
// 三层结构（任务书待裁决位 2——序级结构复制 lgr + 宽塔/密花团/小朵差分）：①主轴列（竖直——
// 序轴竖直读向）+ 侧枝列梳（3–5 级 hash——密花宽塔多层位 vs lgr 2–4 + 微垂 droop 斜线）②锥形包络（宽尖塔径长比 ≈0.9——
// reach 0.42 pow0.50 缓锥度 + 逐级参差 ±）③沿列团链（密花小聚伞团并团连续链 + 基段密化 + 94%
// 团/92% 级存在断口）。全 ALU 零噪声（inline sin-hash——深度同源红线）。
float vibFStrand(float vibFS, float vibFT, float vibFPh, out float vibFBh, out vec2 vibFBp, out float vibFBRt, out float vibFSkel, out float vibFTl) {
  vibFBh = 0.0; vibFBp = vec2(1.0, 0.0); vibFBRt = 0.06; vibFSkel = 0.0; vibFTl = 0.0; // 无条件覆写基线（X4000 口径——结构外中性）
  // ① 主轴列梳：竖直主轴间距 1.02–1.12 s 单位（≈一卡一序——序卡宽域中值归一）；逐卡相位错位（u 相位通道）
  float vibFSig = 1.02 + 0.10 * fract(vibFPh * 9.1 + 0.27);
  float vibFU = vibFS - vibFPh * 0.63;
  float vibFTc = vibFU / vibFSig;
  float vibFK = floor(vibFTc + 0.5);
  float vibFL = (vibFTc - vibFK) * vibFSig; // 距最近主轴有符号横向距离（s 单位）
  float vibFH = fract(sin(vibFK * 297.3 + 23.7 + vibFPh * 9.1) * 43758.5453); // 逐序 hash
  vibFTl = (vibFT - 3.0) / 2.95; // 序内竖向局部坐标（0 = 序基 → 1 = 序顶——卡锚定归一：3a 单卡 = 单序全跨度 v 3.0→5.95，vs lgr 卡窗周期场；任意卡统计恒等的结构性保证）
  float vibFAxisW = 0.024 + 0.008 * fract(vibFH * 7.17); // 主轴带宽（序轴硬——中轴细带；vs 叶卡轴带独立参数）
  float vibFAxis = vibFAxisW - abs(vibFL);
  // ①b 侧枝列梳：3–5 级（hash——密花宽塔多层位 vs lgr 2–4 级疏层）锥形分布 + 微垂斜线（侧枝自轴向外斜展微下垂——lgr 同型）
  float vibFNlv = 3.0 + floor(2.0 * fract(vibFH * 5.17));
  float vibFLvs = 1.0 / (vibFNlv + 0.55); // 级位步距（顶部轴尖裸段收窄——宽塔钝顶 vs 紫薇 +0.72）
  float vibFLvj = floor(vibFTl / vibFLvs + 0.40);
  float vibFLvc = (vibFLvj + 0.40) * vibFLvs; // 最近级位 tl
  float vibFLvh = fract(sin((vibFK * 7.0 + vibFLvj) * 311.7 + vibFPh * 5.3) * 43758.5453); // 逐级 hash
  float vibFReach = 0.42 * pow(max(0.0, 1.0 - vibFLvc), 0.50) * (0.88 + 0.22 * fract(vibFLvh * 5.11)); // ②锥形包络（宽尖塔径长比 ≈0.9——基 reach 0.42 + pow0.50 缓锥度〔vs 紫薇 0.31/pow0.62 窄长〕；逐级参差 ±）
  float vibFDroop = 0.10 + 0.08 * fract(vibFLvh * 7.31); // 微垂斜率（t/s——侧枝斜展下垂）
  float vibFLatD = abs(vibFTl - vibFLvc + vibFDroop * abs(vibFL)) * ${fmt(VIB_FLOWER_ASP)}; // 距侧枝斜线（s 单位——ASP t→s 折算）
  float vibFLatHalf = 0.020 + 0.010 * fract(vibFLvh * 9.13); // 侧枝带半宽
  float vibFLatIn = smoothstep(0.0, 0.03, vibFReach - abs(vibFL)) * step(0.08, fract(vibFLvh * 3.71)); // 包络门控 + 92% 级有侧枝（缺席 = 参差断口）
  float vibFLat = mix(-1.0, vibFLatHalf - vibFLatD, vibFLatIn);
  // ③ 沿列团链——密花小聚伞团并团连续链（团距 < 团径——连续密覆〔vs pittosporum 伞形离散簇〕；基段密化 ×0.55 = 低级枝分枝密读向承 lgr）
  float vibFBspBase = 0.085 + 0.025 * fract(vibFLvh * 9.07);
  float vibFBsp = mix(vibFBspBase * 0.55, vibFBspBase, smoothstep(0.30, 0.55, vibFLvc)); // 团距（s 单位——awabuki 密花覆序带）
  float vibFBk = floor(abs(vibFL) / vibFBsp + 0.5);
  float vibFBuj = (vibFBk + 0.15 + 0.7 * fract(vibFLvh * 4.17 + vibFBk)) * vibFBsp; // 团位沿枝 hash 抖动
  float vibFBhc = fract(sin((vibFK * 13.7 + vibFBk * 71.3 + vibFLvj * 7.0) + vibFPh * 9.1) * 43758.5453); // 逐团 hash（侧枝链——局部名 hc 避让 out 通道）
  float vibFBt = vibFLvc - vibFDroop * vibFBuj + (vibFBhc - 0.5) * 0.05; // 团心竖向（含抖动）
  float vibFBd = length(vec2(abs(vibFL) - vibFBuj, (vibFTl - vibFBt) * ${fmt(VIB_FLOWER_ASP)})); // 团心距（s 单位）
  float vibFBRtc = 0.12 + 0.04 * fract(vibFBhc * 5.13); // 团粒半径 0.12–0.16 s（聚伞小团 ≈2.3–3.1cm 团径——密花团级 alpha 粒度〔竖向层距 ≈0.29 s 带内近邻接〕；局部名 Rtc 避让 out 通道）
  float vibFBIn = vibFLatIn * step(0.05, fract(vibFBhc * 3.19)) * smoothstep(0.0, 0.02, vibFReach - vibFBuj); // 枝上 + 95% 团存在 + 包络内（参差收边源）
  float vibFBlob = mix(-1.0, vibFBRtc - vibFBd, vibFBIn);
  // ③b 主轴顶链（轴端成序读向——上段沿轴团链；止于轴尖裸段 1−ss(0.86,0.92,at)——宽塔顶带上探 vs 紫薇 0.82–0.88）
  float vibFAbsp = 0.14 + 0.03 * fract(vibFH * 8.13);
  float vibFAk = floor(vibFTl / vibFAbsp + 0.5);
  float vibFAh = fract(sin((vibFK * 17.3 + vibFAk * 53.1) + vibFPh * 9.1) * 43758.5453); // 逐团 hash（轴链）
  float vibFAt = (vibFAk + 0.2 + 0.6 * fract(vibFAh * 3.17)) * vibFAbsp;
  float vibFAd = length(vec2(vibFL, (vibFTl - vibFAt) * ${fmt(VIB_FLOWER_ASP)}));
  float vibFARt = 0.105 + 0.035 * fract(vibFAh * 5.13);
  float vibFAIn = smoothstep(0.10, 0.18, vibFAt) * (1.0 - smoothstep(0.86, 0.92, vibFAt)) * step(0.05, fract(vibFAh * 3.19)); // 上段门控 + 轴尖裸段封顶 + 95% 团存在
  float vibFAxisBlob = mix(-1.0, vibFARt - vibFAd, vibFAIn);
  // 结构骨架罩（序轴 + 侧枝带——序轴/花梗绿红细位消费通道）+ 团级最近团归属（edge 大者为团主——链归属）
  vibFSkel = max(smoothstep(-0.004, 0.004, vibFAxis), vibFLatIn * smoothstep(-0.004, 0.004, vibFLat));
  float vibFAx = step(vibFBlob, vibFAxisBlob); // 1 = 主轴团
  vibFBh = mix(vibFBhc, vibFAh, vibFAx);
  vibFBRt = mix(vibFBRtc, vibFARt, vibFAx);
  vibFBp = mix(vec2(vibFL - sign(vibFL) * vibFBuj, (vibFTl - vibFBt) * ${fmt(VIB_FLOWER_ASP)}), vec2(vibFL, (vibFTl - vibFAt) * ${fmt(VIB_FLOWER_ASP)}), vibFAx); // 团内坐标（s 单位，ASP 折算）
  return max(max(vibFAxis, vibFLat), max(vibFBlob, vibFAxisBlob)); // 合成 edge（坡宽 0.03 序缘级——花卡同档）
}
`;

/**
 * 圆锥序覆盖率（High 全形）：alpha = 序级三层结构（主轴列 + 侧枝列 + 团链——
 * 单一来源核心 vibFStrand）；朵级辐状 5 瓣场为**色层**（**7mm 极小档统计表达——
 * M25 亚像素零承诺，osmanthus 纪律对位：朵级统计表达、可见性不承诺**；不影响
 * alpha：朵级真实裁切破影 pass 亚像素稳定，spectabilis/yedoensis/pittosporum 同
 * 判）+ **白→黄白同簇转色 age 场**（pittosporum 先例对位第二例——新花白端序上位
 * 富集）。五瓣免 atan（复数幂 z⁵ 实部/|z|⁵ = cos5θ——族内共用）；瓣形场 = 圆卵
 * 瓣浅谷（0.55 + 0.45·pow^0.6——「裂片圆卵形」反折全开辐状浅缺刻 vs pittosporum
 * 倒披针离生深谷 0.42）；**无皱波**（vs 紫薇皱缩双载波不复制）+ **蕊不显**（蕊环/
 * 药点层整段不进——「雄蕊略超出花冠」弱表达不建账）。out 参双通道无条件覆写
 * （X4000 口径——深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const VIB_FLOWER_ALPHA = /* glsl */ `
float vibFlowerAlpha(vec2 vibFUv, float vibFS, float vibFRand, out float vibFAge, out float vibFTint) {
  vibFAge = 0.0; vibFTint = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float vibFT = vibFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float vibFPh = vibFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  float vibFBh; vec2 vibFBp; float vibFBRt; float vibFSkel; float vibFTl;
  float vibFEdge = vibFStrand(vibFS, vibFT, vibFPh, vibFBh, vibFBp, vibFBRt, vibFSkel, vibFTl);
  // 朵级格（色层——7mm 辐状朵统计表达）：格距 0.055 s（朵径 + 梗隙）+ 团内门控（格点链场 ≥0）+ 92% 格有朵（8% 留白——序内透隙）
  float vibFBs = 0.055;
  float vibFBx = floor(vibFS / vibFBs + 0.5) * vibFBs;
  float vibFBy = floor(vibFT / vibFBs + 0.5) * vibFBs;
  float vibFDh; vec2 vibFDp; float vibFDRt; float vibFDSk; float vibFDTl; // 哑元 out 参（callee 无条件覆写 + 朵级路径零回读）
  vec4 vibFChc = vec4(vibFStrand(vibFBx, vibFBy, vibFPh, vibFDh, vibFDp, vibFDRt, vibFDSk, vibFDTl), 0.0, 0.0, 0.0); // 格点链场（x = edge）
  vec2 vibFBp2 = vec2(vibFS - vibFBx, (vibFT - vibFBy) * ${fmt(VIB_FLOWER_ASP)}); // 朵内坐标（各向同性折算）
  float vibFD2 = length(vibFBp2);
  float vibFBh2 = fract(sin((vibFBx * 127.1 + vibFBy * 311.7) + vibFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡序排布差异）
  float vibFIn = step(0.0, vibFChc.x) * step(0.08, fract(vibFBh2 * 3.17)); // 团内且 ~92% 格有朵
  // 单朵辐状 5 瓣（免 atan 复数幂 z⁵→cos5θ——族内共用）：圆卵瓣浅谷（反折全开辐状——浅缺刻 vs 倒披针离生深谷）+ 逐朵旋转
  float vibFRot = fract(vibFBh2 * 7.91) * 6.28318; // 逐朵旋转（与存在 hash 去相关）
  float vibFCR = cos(vibFRot);
  float vibFSR = sin(vibFRot);
  vec2 vibFZ = vec2(vibFBp2.x * vibFCR + vibFBp2.y * vibFSR, vibFBp2.y * vibFCR - vibFBp2.x * vibFSR); // 朵内旋转
  vec2 vibFZ2 = vec2(vibFZ.x * vibFZ.x - vibFZ.y * vibFZ.y, 2.0 * vibFZ.x * vibFZ.y);
  vec2 vibFZ4 = vec2(vibFZ2.x * vibFZ2.x - vibFZ2.y * vibFZ2.y, 2.0 * vibFZ2.x * vibFZ2.y);
  float vibFRe5 = vibFZ4.x * vibFZ.x - vibFZ4.y * vibFZ.y; // Re(z⁵) = x⁵−10x³y²+5xy⁴（z→z²→z⁴→z⁵ 链——Re(z⁴)·x−Im(z⁴)·y）
  float vibFR2 = max(dot(vibFBp2, vibFBp2), 0.000001);
  float vibFC5 = vibFRe5 / (vibFR2 * vibFR2 * sqrt(vibFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float vibFPet = 0.5 + 0.5 * vibFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float vibFRb = 0.030 + 0.006 * fract(vibFBh2 * 7.13); // 朵半径 0.030–0.036 s（7mm 辐状直径双志书锚 ÷2 ÷ 卡宽中值——统计表达不承诺可见性）
  float vibFPetR = vibFRb * (0.55 + 0.45 * pow(vibFPet, 0.6)); // 圆卵瓣浅谷半径场（谷 0.55——「裂片圆卵形」反折全开浅缺刻）
  // 白→黄白同簇转色 age 场（pittosporum 先例对位第二例——「花冠白色，后变黄白色」双志书）：朵级 hash 限幅 0.70 跨幅（同簇白/黄白统计并存）+ 新花白端序上位富集（圆锥序自基向顶开放时序的空间投影——基位老花黄白 ↔ 顶位新花白）
  vibFAge = vibFIn * clamp(0.70 * fract(vibFBh2 * 4.31) + (0.5 - vibFTl) * 0.45 - 0.04, 0.0, 1.0);
  vibFTint = (mix(0.82, 1.0, pow(vibFPet, 0.6)) - 0.08 * step(vibFPetR, vibFD2)) * vibFIn + (1.0 - vibFIn); // 瓣谷微暗 + 瓣缘外留白深一档（结构外中性白 1.0）
  return clamp(vibFEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（序缘级——koe/yedoensis/spectabilis/pittosporum 花卡同档）
}
`;

/**
 * 圆锥序覆盖率（Mid/Low 简版）：alpha 核心（三层结构）与 High 逐字同源
 * （vibFStrand 单一来源）；朵级 cos5θ 场随档去（中距朵级亚像素——序级宽塔剪影
 * = 中距身份），色通道降为团级统计（age = 团级双色统计弱层）。深度材质按档取用
 * 本版（影 texel ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const VIB_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float vibFlowerAlpha(vec2 vibFUv, float vibFS, float vibFRand, out float vibFAge, out float vibFTint) {
  vibFAge = 0.0; vibFTint = 1.0;
  float vibFT = vibFUv.y;
  float vibFPh = vibFUv.x;
  float vibFBh; vec2 vibFBp; float vibFBRt; float vibFSkel; float vibFTl;
  float vibFEdge = vibFStrand(vibFS, vibFT, vibFPh, vibFBh, vibFBp, vibFBRt, vibFSkel, vibFTl);
  // 团级色通道（朵级场随档去——中距身份 = 序级宽塔剪影 + 白→黄白双色带）
  float vibFHb2 = fract(vibFT * 11.7 + vibFS * 7.5 + vibFPh * 9.4); // 团位近似 hash（轻量——色统计不承形）
  float vibFIn2 = step(0.0, vibFEdge);
  vibFAge = vibFIn2 * clamp(0.70 * fract(vibFHb2 * 4.31) + (0.5 - vibFTl) * 0.45 - 0.04, 0.0, 1.0); // 团级双色统计（弱层——新花端富集梯度保留）
  return clamp(vibFEdge / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 对列叶卡 SDF 裁切
 * （档内同步：High = 弱齿版 / Mid·Low = 简版）/ v∈[3.0, 6.0) 花序卡 SIMPLE alpha /
 * v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双保险——platanus 恒等
 * attribute 先例）。**不随 preset 分叉**（两卡共享深度链——default 几何下花域
 * 分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」先例同款）。单返回
 * 形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读
 * 绝不 < alphaTest 误裁影几何）。
 */
const VIB_DEPTH_ALPHA = /* glsl */ `
float vibDepthAlpha(vec2 vibUv, float vibRand) {
  float vibD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (vibUv.y < 3.0) {
    float vibDLw = 0.0; float vibDLv = 0.5; float vibDLh = 0.0; float vibDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    vibD = mix(1.0, vibLeafAlpha(vec2(vibUv.x, vibUv.y), vibRand, vibDLw, vibDLv, vibDLh, vibDAx), step(0.0001, vibRand)); // 对列叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (vibUv.y < 6.0) {
    float vibDAge = 0.0; float vibDTint = 1.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    vibD = mix(1.0, vibFlowerAlpha(vec2(vibUv.x, vibUv.y), vibFSpread(vTreePos, vCardNrm), vibRand, vibDAge, vibDTint), step(0.0001, vibRand)); // 花序卡裁切（SIMPLE 三档同体）
  }
  return vibD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——叶身份跨卡恒定，成叶同域零键控）──────────

/** 对列叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v∈[0,2.97] 原始坐标——冻结
 *  uv 契约消费；两卡逐字同源） */
const VIB_LEAF_HEAD = /* glsl */ `
// viburnum:leaf —— 对生叶对列 SDF 裁切 + 基色 + 对列轴带小枝绿红细位（叶卡域 u 卡内横向坐标 + v∈[0,2.97] 原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；两卡同源）
float vibLw; float vibLv; float vibLh; float vibAx;
float vibAlpha = vibLeafAlpha(vUv, vLeafRand, vibLw, vibLv, vibLh, vibAx);
diffuseColor.a = vibAlpha;
vibCardAlpha = vibAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 常绿深绿光泽基（绝对赋值；两卡共享绿底——blossom 叶分支同值，成叶同域零键控）
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)} * vec3(1.05, 0.95, 0.92), vibAx * 0.40); // 对列轴带小枝绿红细位（着轴短枝 + 1–2(–3)cm 长柄带红端——FOC 30b "Petiole reddish" 单源弱读的红偏置）
`;

/** 逐对变奏（SDF 逐节 hash：色相两端冷蓝绿↔暖黄绿 ≤8% + 明度 ±5%——常绿深绿一致性弱摆幅，euonymus 同纪律） */
const VIB_LEAF_VAR = /* glsl */ `
float vibHueT = 0.5 + (fract(vibLh * 6.517 + 0.29) - 0.5);
vec3 vibHue = mix(vec3(0.96, 1.00, 1.05), vec3(1.05, 1.03, 0.92), vibHueT);
float vibLuma = 0.98 + (fract(vibLh * 4.417 + 0.43) - 0.5) * 0.10;
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.87m ≈
 *  丛幅 1/5–1/6 大体量灌木缩频〔4.5m 档——lgr 大体量档对位〕；采样偏移与先例去相关） */
const VIB_LEAF_CLUMP = /* glsl */ `
vibClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 1.15 + vec2(47.3, 51.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.35m 工程占位锚——
 *  branchDensityFloor 0.58 近地面密生地板读向自近地面起即叶；4.5m 锚等比；3c
 *  实测同步轮回调位） */
const VIB_LEAF_SHADE = /* glsl */ `
float vibShade = clamp((vTreePos.y - 0.35) / 3.10, 0.0, 1.0); // 丛冠基 ≈0.35m 工程占位（密丛裙幅近地读向——vs 乔木挂高段冠基；带宽 3.10 ≈ 丛高主体带〔4.5m 档〕）；3c 未出实测占位保留，同步轮回调位见模块头
`;

/** High 专属：脉型（**侧脉 6–8 对显著档**——awabuki 双志书锚 + FRPS「侧脉……连同
 *  中脉下面凸起而显著」直句；载波 43.98 ≈ 2π·7 带中值〔euonymus/mcm 脉载波同值
 *  ——脉载波非齿载波不适用不串种规则〕；中脉亮带 + 羽状侧脉斜伸——lw/lv SDF
 *  out 参消费，坐标段与 SDF 同源折算）。纯 ALU。 */
const VIB_LEAF_VEIN = /* glsl */ `
float vibVeinMid = 1.0 - smoothstep(0.026, 0.095, vibLw); // 中脉带（lw 归一域——平顶加宽；大叶中脉粗带）
float vibVeinLat = pow(max(0.0, sin(vibLv * 43.98 - vibLw * 26.0 + (fract(vibLh * 3.71) - 0.5) * 0.6)), 5.0)
  * (1.0 - vibVeinMid) * smoothstep(0.10, 0.22, vibLv) * (1.0 - smoothstep(0.80, 0.92, vibLv)); // 侧脉斜伸（弧形近缘网结——纤细不达缘）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——**显著档 0.28/0.16**〔高于 euonymus
 *  不显档 0.22/0.12 一档——「下面凸起而显著」直句〕） */
const VIB_LEAF_MUL_HIGH = /* glsl */ `
vec3 vibMul = vibHue * vibLuma * (0.80 + 0.20 * vibShade) * (0.94 + 0.12 * vibClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
vibMul = mix(vibMul, vibMul * vec3(1.40, 1.20, 1.05), vibVeinMid * 0.28 + vibVeinLat * 0.16); // 中脉 + 侧脉显著档（凸起显著直句——高于 euonymus 一档）
diffuseColor.rgb *= vibMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const VIB_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 vibMul = vibHue * vibLuma * (0.80 + 0.20 * vibShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= vibMul;
`;

/** 叶背淡绿（三档共用，纯 ALU 零采样零分支——**双源 Verified 档**：Bean's "paler
 *  beneath" + 柳州「背面淡绿色」；强于 euonymus 单源弱档 (1.05,1.07,1.04)——
 *  osmanthus 双源同档位 (1.08,1.10,0.06) 邻位独立取值）；两面糙度差 +0.08 见
 *  roughnessmap 注入。 */
const VIB_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.08, 1.11, 1.05), vec3(1.0), float(gl_FrontFacing)); // 叶背淡绿双源档（Verified——R+8%/G+11%/B+5%）；纯 ALU 零采样零分支
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  **0.208 厚革质弱端**（值域链：euonymus 0.205 < viburnum 0.208 < ligustrum =
 *  pittosporum 0.21 < osmanthus 0.215 < camphor 0.22——awabuki thickly leathery
 *  厚革质覆被弱透端独立值）+ 深绿透光色。default = 叶域 only 无门控。 */
const VIB_TRANSLUCENCY_LEAF = /* glsl */ `
// viburnum:canopy —— 背光透射（0.208 厚革质弱端——值域链独立值；深绿透光）
#if NUM_DIR_LIGHTS > 0
  float vibBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float vibTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.317 + 0.41); // 逐卡透光强度变奏
  outgoingLight += vec3(0.48, 0.84, 0.33) * directionalLights[0].color * pow(vibBackF, 3.0) * vibTransVar * vibCardAlpha * 0.208;
#endif
`;

/** blossom 版透射（v < 3.0 叶卡域 only——花序卡域零透射：白瓣反射已高不进透射项，pittosporum 同判） */
const VIB_TRANSLUCENCY_BLOSSOM = /* glsl */ `
// viburnum:canopy:blossom —— 背光透射（域门控 v < 3.0：对列叶卡 0.208 厚革质弱端 / 花序卡域零透射——白瓣差分）
#if NUM_DIR_LIGHTS > 0
  float vibBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float vibTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.317 + 0.41);
  if (vUv.y < 3.0) {
    outgoingLight += vec3(0.48, 0.84, 0.33) * directionalLights[0].color * pow(vibBackF, 3.0) * vibTransVar * vibCardAlpha * 0.208;
  }
#endif
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 vibFlowerAlpha 变体） */
const VIB_FLOWER_HEAD = /* glsl */ `
// viburnum:flower —— 圆锥序卡 SDF 裁切（方案 A 平移不变——v∈[3.0,5.95] 花序域，冻结 v 契约消费；u = 逐卡相位·花木族花卡契约）
float vibFAge; float vibFTint;
float vibFAlpha = vibFlowerAlpha(vUv, vibFSpread(vTreePos, vCardNrm), vLeafRand, vibFAge, vibFTint);
diffuseColor.a = vibFAlpha;
vibCardAlpha = vibFAlpha; // 跨 include 域变量（透光消费——花域零透射，哑值恒 1 亦无害）
`;

/** 花域色合成（**白→黄白同簇转色 age 场** × 瓣谷微暗 → 序轴/花梗绿红细位——三档
 *  同体；色锚常量 = VIBURNUM_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值） */
const VIB_FLOWER_COLOR = /* glsl */ `
// 白→黄白同簇转色 age 场（pittosporum 同簇转色先例对位第二例——「花冠白色，后变黄白色」双志书）：白 #f6f4ec「花冠白色」白端 ↔ 黄白 #efe7c6「后变黄白色」转色端——朵级 age mix + 新花白端序上位富集
vec3 vibFCol = mix(${v3(flowerWhiteLinear)}, ${v3(flowerCreamLinear)}, vibFAge);
vibFCol *= vec3(vibFTint); // 瓣谷微暗（朵级五瓣角载波——High；Mid/Low 恒 1.0 中性）
float vibFRh; vec2 vibFRp; float vibFRr; float vibFSkel; float vibFRt2;
vibFStrand(vibFSpread(vTreePos, vCardNrm), vUv.y, vUv.x, vibFRh, vibFRp, vibFRr, vibFSkel, vibFRt2); // 序轴/侧枝带细位（第二次场求值取 skel 通道——pittosporum/lgr 花梗同法）
vibFCol = mix(vibFCol, vibFCol * vec3(0.60, 0.66, 0.46), vibFSkel * 0.50); // 序轴/花梗绿红（当年生枝绿或带红 FOC + 叶柄带红——绿主端红偏置弱档）
diffuseColor.rgb = vibFCol;
`;

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第三例的工程处理：
 *  多干灌木叶幕密生皮面近距可见度低 + 瘤状皮孔归 3a 几何位〔模块头记档〕；Low
 *  保留面的唯一采样） */
const VIB_BARK_TONE = /* glsl */ `
float vibTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(87.1, 45.3)); // 平滑低纹理微变 ±4%（工程处理——不立皮语言号：零皮孔色层零横纹零剥落；瘤状皮孔「凸起」本质几何起伏归 3a 记档）`;

/** 枝龄 v 域门控（三档共用——euonymus 首例法第三消费者：FOC 三段谱系〔当年生枝
 *  绿红 → 一年生灰绿-灰褐 → 老干灰褐〕两端由 twig↔old 两色承载、一年生中段由
 *  中带过渡承载；冻结编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕
 *  ——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡同 euonymus 法） */
const VIB_BARK_AGE = /* glsl */ `
float vibTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老干灰褐 ↔ v∈[6.5,7.0) 小枝绿红；3a 冻结编码 ageNorm）`;

/** High：合成（枝龄色分置 + 平滑微变 + 基部弱暗化） */
const VIB_BARK_MUL = /* glsl */ `
vec3 vibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, vibTwigG); // 枝龄色分置（GLSL 绝对赋色——v 域门控：老干灰褐 ↔ 小枝绿红；色锚单源 import）
vibBarkMul *= vec3(0.96 + 0.08 * vibTone); // 平滑低纹理微变 ±4%
vibBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.30, 1.60, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.30–1.60m 带——4.5m 锚等比，低调弱档）
diffuseColor.rgb *= vibBarkMul;
`;

/** Mid：合成（枝龄分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄色分置） */
const VIB_BARK_MUL_MID = /* glsl */ `
vec3 vibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, vibTwigG);
vibBarkMul *= vec3(0.96 + 0.08 * vibTone);
diffuseColor.rgb *= vibBarkMul;
`;

/** Low：合成（枝龄分置三档保留——远距剪影项「冠缘绿红细枝 vs 灰褐干」；色调均值化，零噪声采样） */
const VIB_BARK_MUL_LOW = /* glsl */ `
vec3 vibBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, vibTwigG); // 色调均值化（±4% 微变远距不可辨；枝龄分置 = 结构剪影项三档保留）
diffuseColor.rgb *= vibBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（对列叶卡 + 圆锥序花卡双域 v 路由——**euonymus 对列卡同语言第二成员 +
 * 圆锥序卡 lagerstroemia 同型第二消费者**）。preset 双路由（冻结接口）：缺省/
 * 'default'/未知 id = default 常绿深绿宽幅密丛长季身份卡（**叶域 only——花域分支
 * 不编译，program 更瘦**）；'blossom' = 5–6 月花季花叶同放混布卡（**双域全配方**：
 * v∈[0,2.97] 对列叶卡〔与 default 逐字同源——成叶同域零键控第三例：常绿 + 5–6
 * 月花无幼叶相〕+ v∈[3.0,5.95] 圆锥序花卡〔序级三层 alpha + 朵级 cos5θ 色层 +
 * 白→黄白同簇转色 age 场 + 序轴绿红细位〕）。level 分档（缺省 'high'）：Mid =
 * 叶 SDF 简版（**去弱波载波**——亚像素弱表达非身份承重）+ 去脉/叶团（**透射
 * High/Mid 保留**——逆光绿丛中距读向）+ 花域 SIMPLE（朵级场随档去）；Low = 同
 * Mid SDF + 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 =
 * 身份一致；快颤两档经 uv.y 域 3.0 阈值卡种路由）。
 * 底参：blossom 基色 VIBURNUM_FLOWER_WHITE_COLOR 白端（记账位——GLSL 域内绝对
 * 赋值）/ default VIBURNUM_LEAF_CARD_COLOR 深绿 / m 0 / r **0.47 厚革质光亮档**
 * （「上面深绿色有光泽」四源 + awabuki thickly leathery——euonymus 0.46 <
 * viburnum 0.47 < osmanthus 0.48 革质光亮带内独立值；花域 0.70 花瓣微泽经
 * roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createViburnumCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: ViburnumMaterialPresetId = preset === 'blossom' ? 'blossom' : 'default';
  const isBlossom = presetId === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? VIBURNUM_FLOWER_WHITE_COLOR : VIBURNUM_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.47, // 厚革质光亮档（四源「有光泽」+ thickly leathery——革质光亮带内独立值；花域 0.70 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'high' ? VIB_LEAF_SDF : VIB_LEAF_SDF_SIMPLE; // SDF 两变体（弱波载波 Mid 即去——亚像素非身份承重）
  const flowerAlpha = level === 'high' ? VIB_FLOWER_ALPHA : VIB_FLOWER_ALPHA_SIMPLE; // 朵级 cos5θ 场只在近景 High
  const leafBody = level === 'high'
    ? VIB_LEAF_HEAD + VIB_LEAF_VAR + VIB_LEAF_CLUMP + VIB_LEAF_SHADE + VIB_LEAF_VEIN + VIB_LEAF_MUL_HIGH + VIB_LEAF_BACK
    : VIB_LEAF_HEAD + VIB_LEAF_VAR + VIB_LEAF_SHADE + VIB_LEAF_MUL_SIMPLE + VIB_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float vibCardAlpha = 1.0; float vibClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// viburnum:canopy:blossom —— 双域 v 路由（花序卡域 v∈[3.0,5.95] + 对列叶卡域 v∈[0,2.97]——冻结 v 契约消费；5–6 月花季花叶同放〔常绿成叶同域零键控第三例〕；两卡种 uv 契约分立：叶卡 u = 卡内空间坐标〔014.1 修复轮族规范〕/ 花序卡 u = 逐卡相位 + 方案 A 横向重建〔花木族契约〕）
${domainVars}if (vUv.y >= 3.0) {
${VIB_FLOWER_HEAD}${VIB_FLOWER_COLOR}
} else {
${leafBody}
}`
    : /* glsl */ `
// viburnum:canopy —— 对列叶卡 only（default 常绿深绿宽幅密丛长季身份卡——花域分支不编译；u = 卡内横向坐标 + v∈[0,2.97] 原始坐标——冻结 uv 契约消费；hash 源 aLeafRand）
${domainVars}${leafBody}`;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.70; // 花瓣微泽（7mm 辐状薄白瓣——pittosporum 0.72/lgr 0.74 谱位低一档独立值）
} else {
  roughnessFactor = clamp(0.47 + (vibClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // 叶域：叶团糙度 + 背面哑光 +0.08（厚革质光泽上面——深绿光泽四源）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.70; // 花瓣微泽（Mid/Low 花域）
} else {
  roughnessFactor = clamp(0.47 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.47 + (vibClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // 叶团糙度 + 背面哑光 +0.08（厚革质光泽上面——深绿光泽四源）'
      : 'roughnessFactor = clamp(0.47 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // Mid/Low 叶域（叶团项随段去——两面糙度差保留）');
  const transl = isBlossom ? VIB_TRANSLUCENCY_BLOSSOM : VIB_TRANSLUCENCY_LEAF;
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${VIB_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${VIB_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${VIB_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${leafSdf}
${flowerFuncs}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${roughness}`,
    );
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（blossom 花域零透射——域门控）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `viburnum:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第三例维持**（Step 1 裁定 6——多干灌木叶幕
 * 密生皮面近距可见度低身份条件不变：「平滑低纹理 + 色分置」工程处理，模块头
 * 记档；**族内最强三段谱系**〔FOC 三段 + FRPS + Bean's warted〕由 twig↔old 两端
 * + 中带过渡承载）。**枝龄 v 域门控色分置（euonymus 首例法第三消费者）**：
 * v∈[6.0,6.5) 老干灰褐 0x83786c ↔ v∈[6.5,7.0) 小枝绿红 0x7c8252（**色端 =
 * ANCHORS.twig/oldStem 单源 import**——profile stemMaterial 承载；3a 枝龄映射
 * v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱暗化（High 低调弱档——4.5m
 * 锚等比带 0.30–1.60m）。**瘤状皮孔微起伏不实现记档**（模块头三理由——几何起
 * 伏归 3a / M25 主基线无可辨消费位 / absence 断言记档可见性不承诺）；苔藓/地衣
 * 不做。level 分档（缺省 'high'）：Mid 去基部暗化（枝龄分置保留——中距身份）；
 * Low 色调均值化 + 枝龄分置保留（远距剪影项），零噪声采样。风动 = 整丛缓摆与
 * 卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不随 preset（两卡同渲
 * 枝干——几何级分源归 3a，皮面跨卡恒等）**；无 roughness 注入（无光泽直句不立
 * 光泽档主张——pittosporum 同判）。
 * 底参：oldStem 灰褐 #83786c（记账位——GLSL 域内枝龄分置绝对赋色；profile 单
 * 源）/ m 0 / r 0.66 平滑基底 / FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createViburnumBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: VIBURNUM_OLD_STEM_COLOR, // 老干灰褐（记账位——GLSL 枝龄分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.66, // 平滑基底（无光泽直句不立光泽档主张——谱系工程档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? VIB_BARK_AGE + VIB_BARK_MUL_LOW // Low：零噪声采样（枝龄分置保留）
    : level === 'mid'
      ? VIB_BARK_TONE + VIB_BARK_AGE + VIB_BARK_MUL_MID
      : VIB_BARK_TONE + VIB_BARK_AGE + VIB_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${VIB_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${VIB_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
  };
  material.customProgramCacheKey = () => `viburnum:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：vibDepthAlpha 三路域路由（**v<3.0
 * 对列叶卡 SDF〔档内同步：High = 弱齿版 / Mid·Low = 简版〕/ v∈[3.0,6.0) 花序卡
 * SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+ alphaTest 0.5。**深度
 * 片元不挂噪声库**——SDF 字符串零 facVnoise 引入（inline sin-hash ALU；引入即
 * 深度编译暴雷——保护性约束）。花域横向坐标重建与表面同式同名（vTreePos =
 * position〔depth 无风动〕/ vCardNrm = 原始 normal——Color/Depth 裁切语义一致）。
 * 皮组守卫：rand ≡ 0 → step(0.0001) mix 实心 + v≥6.0 域守卫（platanus 恒等
 * attribute 实心守卫先例）。**不随 preset 分叉**（两卡共享深度链——default 几何
 * 下花域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款）。
 * 风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材
 * 料 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createViburnumCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'high' ? VIB_LEAF_SDF : VIB_LEAF_SDF_SIMPLE; // 档内与表面一致（弱齿 High / 简版 Mid·Low）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花序 SDF 单一来源前提）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position;
vCardNrm = normal;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
varying vec3 vCardNrm;
${leafSdf}
${VIB_FLOWER_STRAND}
${VIB_FLOWER_ALPHA_SIMPLE}
${VIB_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = vibDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 对列叶卡 SDF / v∈[3,6) 花序 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `viburnum:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface ViburnumMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildViburnumMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/blossom——叶 SDF 结构同源，域路由/色域切换）；bark 无
 * preset 参（枝干不随卡——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随
 * preset 分叉（两卡共享深度链——default 几何下花域分支 = 无害死码）。每次调用
 * 三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；
 * level 缺省 'high'。
 */
export function buildViburnumMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): ViburnumMaterialsBundle {
  return {
    bark: createViburnumBarkMaterial(level),
    canopy: createViburnumCanopyMaterial(level, preset),
    canopyDepth: createViburnumCanopyDepthMaterial(level),
  };
}
