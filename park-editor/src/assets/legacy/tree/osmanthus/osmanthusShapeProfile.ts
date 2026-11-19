/**
 * runtime/procedural/tree/osmanthus/osmanthusShapeProfile —— 桂花 shapeProfile
 * 数值面（T013.8 Step 2，阔叶家族契约**第二十一实例化**——**花木族第八成员·§3 原批
 * 末位 + 木犀科首例〔族内第三科——蔷薇科六 + 千屈菜科一 + 木犀科一；与库内女贞
 * ligustrum 同科异属跨族对位〕+ 秋花轴首例〔花期 9–10 月六源 vs 春花五成员 + 夏花
 * 紫薇——花期轴族内第三点集齐春秋夏〕+ 常绿花木首例〔前七成员全落叶——常绿 + 秋花
 * ⇒ 花期满冠成叶必然，双卡语义新输入〕+ 花冠 4 裂第三值〔5/6 后〕+ 腋生簇布局语言
 * 第四式〔挂点侧——叶腋位簇，vs 顶生圆锥/枝端聚簇/点阵悬垂/贴枝竖卡/腋生列单生〕+
 * 花极小亚像素档〔花冠 3–4mm 族内最小端——朵级统计承载〕+ 香花身份视觉代理问题
 * 〔香味 = 非视觉介质，代理上移簇级/冠级记档〕+ 皮第 19 语言同系变体跨属第三例
 * 〔spectabilis 变体 → micromalus → 桂花〕+ heightDomain 逐槽体量域机制复制第五例
 * 〔mume 首例 / spectabilis / micromalus / lagerstroemia 链〕**；方法复制自紫薇
 * T013.7 通路 ../lagerstroemia/lagerstroemiaShapeProfile〔**主参照——最近同类先例**：
 * 双卡人口组语法 + 成叶同域零键控 + 逐槽 heightDomain + 色锚冻结导出同文件先例 +
 * 模块头算术摘要组织〕+ 梅花 T013.4〔腋生节位列挂点拓扑首例——簇位拓扑直接复用〕+
 * 女贞 T011.11 / 白蜡 T011.10〔同科 Oleaceae 对生叶序挂点先例——decussate 对生成对
 * 机制 + 对内共享节位 rng 账目〕+ 紫叶李 T013.2〔花叶同放混布相朵卡先例——billboard
 * 放大映射与 M25 花覆盖带口径〕）。
 *
 * 职责：桂花（*Osmanthus fragrans* (Thunb.) Lour.〔FRPS 61:107 条目 21「木犀（郭橐驼
 * 种树书）　桂花（通称）」——FRPS 正名木犀、园艺通名桂花，登记用园艺通名沿池行惯例；
 * FOC Vol.15 (1996) Oleaceae 条目 19 同组合〔**任务书 FOC Vol.24 卷号笔误，Spec 已按
 * iplant 端点核验修正 = Vol.15**〕；iNat taxon 371103「Sweet olive」；**族内首个木犀科
 * 成员**〕，木犀科木犀属**常绿乔木或灌木**——**公园单干口径 = 任务书准入裁定〔中龄
 * 公园典型单干观花小乔木〕，灌木多干态为栽培修剪语境记档域外（紫薇同款口径承接）**；
 * 身份主轴 = **秋季 9–10 月满冠腋生白-淡黄点簇层 on 常绿深绿浓密圆头冠**（香味身份
 * 的视觉代理——Bean's「visually rather insignificant」朵级不承载直句 + fragrans 种加词
 * 命名本义芳香多源）——**default = 常绿深绿满冠长季主视觉〔零花卡〕+ blossom = 秋季
 * 花叶同放混布相〔腋生花簇卡 + 成叶同域零键控〕**）枝干/冠层/双卡人口的形态参数
 * **数值面**——类型契约 = 阔叶家族契约 ../broadleaf/broadleafShapeProfile
 * （BroadleafShapeProfile，零修改第二十一实例化——013.1 Step 1 裁定 Family 复用；
 * 字段语义、【家族共性候选】标注、T009.3 消费语义与槽间恒等纪律见家族文件）。
 * **二十先例的数值是证据不是家族真理**，本文件全部数值依据
 * docs/research/osmanthus-reference.md（Spec Version 1.0——主代理 D38 采样终审通过
 * 2026-10-04 零修正；生产以「消费摘要」区为准，承重数值下钻 §2 硬数值表）桂花自己
 * 的现实事实重定；下方逐字段标注三标注之一：【家族共性候选】（沿家族默认）/
 * 【桂花特有】（本资产新证据）/【工程设定无现实基准】（不编造现实依据）。**本文件
 * 在 BroadleafShapeProfile 之外镜像先例新增两组资产侧参数**（OsmanthusFlowerClusterCard
 * / OsmanthusCardPopulation + 逐槽 heightDomain 字段〔OsmanthusShapeProfile 子类型〕）
 * ——花卡语言与树高域为资产侧语言位：家族契约无对应字段（013.1 先例语法），profile
 * 单一数据源承载两套卡人口 + 逐槽体量域。**色锚常量 OSMANTHUS_PRESET_COLOR_ANCHORS
 * 冻结导出本文件**（冻结接口①——micromalus/lagerstroemia 色锚单源 profile 先例直接
 * 复制：纯数据文件无循环 import 风险，**六值单源**——3b 材质 / 3c CROWN_PRESETS /
 * 注册面 swatch 全部从本导出 import 消费，注册面零手写十六进制，值不双写）。
 * 边界：桂花资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_osmanthus.asset，Step 3a 交付）；比率字段
 * 以 totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–10 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**花叶同放型（cerasifera 型）复制第五例**）：profile 为单一
 *   数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），卡人口参数
 *   两套：**default = 常绿深绿满冠长季主视觉相**（叶卡 only、零花卡、零裸枝、无壳带
 *   地板——yedoensis/cerasifera/spectabilis/micromalus/lagerstroemia foliage 同型
 *   {0, 1, 0, 无地板}：满冠由 canopyDensity 0.92 密度场承载；**常绿身份 = 秋冬亦绿冠**
 *   ——族内前七成员 default 均落叶长季相，本资产 default 即常绿身份卡）；**blossom =
 *   秋季花叶同放混布相**（**腋生花簇卡 0.45 + 成叶卡 0.50 + 裸枝 0.05**、无壳带满壳
 *   地板——混布相配比阈值承载）；**成叶卡 = 成叶域零键控**（常绿 + 秋花 ⇒ 花期满冠
 *   成叶必然 + 腋生簇挂成叶叶腋——无幼叶相无裸枝开花态；与 lagerstroemia 成叶同域
 *   零键控先例直接对位——blossom 叶卡与 default 成叶共用同域同取向，vs micromalus
 *   幼叶卡语义差异记档）；**0.45 起步依据** = 绿冠白点层读向（M25 覆盖带 [0.30, 0.55]
 *   中值 0.42 对齐——花簇小卡 billboard 放大 + 腋位高人口的结构性预期；低于
 *   cerasifera/lagerstroemia 全冠混布 0.55 一档：朵级 mm 级亚像素统计承载 + 成叶冠面
 *   透现设计——任务书 Step 1 裁定 4 带初值，3c 实测落带）；远景 canopy 快颤两档取
 *   叶档（default 零花卡——镜像转录第五例，归 3c）；干/骨架几何双卡共享（第 19 语言
 *   同系变体两卡同渲——**皮面跨卡恒等**：bark 工厂无 preset 参〔冻结接口⑥沿先例〕+
 *   骨架不读 preset 的结构性保证）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，模块级
 *    承诺，先例同法第七例复制）：① 骨架/干/簇位生成**不读 preset**——两卡逐位同流；
 *    ② 每簇位卡候选 K = clusterLeavesL5/L4 = 6（结构计数类：槽间恒等**且卡间恒等**
 *    ——K 不进双卡人口表 = 恒等的结构性保证）；每候选固定消费 8 次（簇内位形 φ 1 +
 *    球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *    ——消费次数与 preset 无关；③ preset 差异全部落在「消费后映射」——零新增 rng
 *    （卡种角色 = 候选中心确定性散列 + 卡人口配比阈值；卡尺寸域按 (preset 无关,
 *    角色) 键控映射——花簇卡域 vs 叶卡域，同一尺寸抽样 u 的值域改写，消费数不变；
 *    两卡壳带地板全 0）⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等。
 *    **对生叶序 decussate 全档簇内方位 / 腋位节列簇挂点 / 材质侧 cos4θ 朵级场均为
 *    零 rng 确定性函数**（角度域/长度域不动——连续参数域承载纪律），不破消费恒等；
 *    **对内共享节位 r̂**（对首卡消费 rng、对次卡复用——消费次数由候选序 j 奇偶确定
 *    性决定，ligustrum 同法直接复制）。
 *
 * ■ 腋生簇卡语言（裁定 2——**团簇卡第四消费者（参数面承载不立新卡型）+ 腋生簇挂点
 *    语言第四式（几何侧记档）**）：几何 1 卡 = **1 个叶腋聚伞簇**——「聚伞花序簇生
 *    于叶腋……每腋内有花多朵」（FRPS）＝「Cymes fascicled in leaf axils, many
 *    flowered」（FOC）＝ RHS「Small clusters」**簇位结构三源 Verified**；每簇朵数带
 *    **3–8**（「多朵/many flowered」定性三源 + 照片双问带 Inferred——绝对值 Unknown
 *    工程带记档）。**挂点语义 = 叶腋位簇**（L4/L5 节位每叶腋一簇 + 伴成叶——mume
 *    腋生列挂点拓扑复用 + 团簇多朵内容；vs cerasifera 点阵悬垂 / persica 贴枝竖卡 /
 *    mume 腋生列单生 / micromalus 枝端顶生 / lagerstroemia 顶生序——**布局第四式位
 *    在挂点侧记档，3a 几何实现**）。**朵级语言 = 序级统计承载 + cos4θ 瓣数第三值**
 *    （裁定 3）：花径 3–4mm（三源 Verified）@4m ≈1–2px **族内最严亚像素档**（mume
 *    朵 2–2.5cm 的 1/6——朵级 SDF 结构存在性归材质测试、可见性零承诺；Bean's
 *    「visually rather insignificant」直句承重）；花冠 4 裂 + 裂至近基短管（0.5–1mm）
 *    + 蕊不显（花丝 0.5mm 藏管内——vs 紫薇蕊显性建账对位不承重）全归 3b SDF 域内
 *    计算（**无新顶点属性**——冻结接口④沿 lagerstroemia 先例）；**花梗 4–10mm 与
 *    花冠 3–4mm 同量级 ⇒ 簇内紧凑**（vs spectabilis 长梗疏松——梗参数带收紧的布局
 *    分化轴证据，Spec §2 花梗行承重）。**卡尺度 = 小卡档 0.05–0.09 m**（真簇展幅
 *    ≈ 2×(梗 4–10mm + 花冠半径 ~2mm) ≈ 1.2–2.4cm × ≈2 家族卡映射 + billboard 绘制
 *    余量——cerasifera 朵径比先例〔卡/真花径 ≈5–6×〕同法推导；族内先例卡宽校准终值
 *    带 lagerstroemia 序卡 0.10–0.19 / cerasifera 朵卡 0.10–0.16 下小一档——**小卡档
 *    参考带起步**，3c 实测落带记档）。
 *
 * ■ 花色谱与品种群（裁定 4——**default = 银桂-金桂主带〔白-黄白-淡黄端〕，谱系链
 *    第九点 = 淡黄-金黄系〔族内首黄端——白/粉/紫三带外新带〕**）：种级色域三源
 *    「黄白色、淡黄色、黄色或桔红色」（FRPS）＝「yellowish, yellow, or orange」
 *    （FOC）＝「white, yellow or orange」（Bean's）；**default 读向三源一致**（RHS
 *    种页默认「tubular white flowers」+ NC State Flower Color White + var. fragrans
 *    白花原位——白-黄白-淡黄端）；**品种群 = 栽培品种级**（FOC Comment「Varieties
 *    based on flower color are only cultivars.」裁定句——银桂/金桂/丹桂/四季桂四分
 *    体系为园艺口径，种级口径不受分割）；**橙红丹桂端 RGB≈(230,110,30) 域外变面
 *    记档不进 default**（var. aurantiacus 栽培品种域外钉死）。色锚六值见
 *    OSMANTHUS_PRESET_COLOR_ANCHORS（黄白端双问直录 + 金黄端双问带定值）；
 *    **M25 口径 = 淡黄系双轴亮支**（r≥g≥b × r−g 带判据 × 亮支——3c 判据工具扩展，
 *    绿冠基底上黄白-淡黄点层的防误剔轴设计），带初值 **[0.30, 0.55]**（起步带——
 *    花簇小卡 + 腋位高人口的结构性预期，cerasifera blossom [0.40, 0.60] 低一档；带与
 *    口径成对标定，Step 4 重标路径同 013.6/013.7）。
 *
 * ■ 皮语言（裁定 5——**第 19 语言同系变体直接复制第三例，不立第 20 新号**）：灰褐
 *    平滑带——spectabilis 变体 → micromalus（跨属第二例）→ 桂花（跨属第三例，木犀
 *    科）。「树皮灰褐色」（FRPS 唯一皮直句）+ NC State「Bark: Smooth」（平滑单源）
 *    = 同型弱证据缺口（spectabilis 三志书零句先例示范——弱证据不立新号）；**#8d8a85
 *    灰褐域沿用**（spectabilis/micromalus 同值直承——同系变体色域内跨属复用）+ 平滑
 *    主态零皮孔零纹带 + **小枝黄褐色（FRPS 单源）进 3b 小枝色门控**。几何侧 =
 *    平滑缓变浅浮雕基（barkRelief 0.011/{3,5}/drift 3——mume/lagerstroemia 第 19 系
 *    同源机制值量级直承）。
 *
 * ■ 叶 SDF 与叶序（裁定 6——**ligustrum 同科对位复制 + 修形**）：椭圆-椭圆状披针
 *    **2.3–3.2:1** + **7–14.5×2.6–4.5cm 三源同值**（→ 卡宽 0.05–0.09 本文件承载）；
 *    **上半部细锯齿弱载波**（「全缘或通常上半部具细锯齿」三源并载——主档全缘观感
 *    + 弱齿载波，归 3b SDF）；**侧脉 6–8(–10) 对 FRPS 直读**（对数锚第二例——高于
 *    lagerstroemia 3–7 对一档，归 3b）；上面深绿光亮革质（camphor 革质光泽谱位 +
 *    园艺三源「lustrous/glossy, dark green」——3b 消费 + 本文件 leaf 色锚）；腺点
 *    泡状突起近景不承重记档（归 3b）；**叶序 = 对生科征全档**（Oleaceae「叶对生」
 *    四源——fraxinus decussate / ligustrum 同科同档先例直接复制；vs lagerstroemia
 *    混生弱表达〔对生对 hash 门控子集 136 簇 34.7%——precedents/broadleaf.md 记档〕：
 *    科征强度三档判定落**全对生档**，3a 簇内候选方位语言零 rng 实现）。
 *
 * ■ 体量轴与冠形（裁定 7——**heightDomain 第五例（mume 机制链）**）：树高生产锚
 *    **3–5(–10)m 四源**（FRPS「高3-5米，最高可达18米」＝ FOC「3-5(-10) m」＝ Bean's
 *    「2–12(–18) m」＝ NC State 10–20 ft〔3–6.1m〕+ RHS to 5m 环带互证），slot-0
 *    目标锚 **5.0 m**（FRPS 3–5m 上界 = 公园中龄单干典型带中值——族内对照：
 *    micromalus 3.8 / lagerstroemia 4.2 / persica 4.9 / 桂花 5.0 / mume 5.5 /
 *    spectabilis 6.0）；**材质树高锚 5.0 预定〔×1/5.0 = ×0.2 写死，3b〕对账：涌现须
 *    落 5.0 ±2%——一次锚准零校准目标**（micromalus/mume/spectabilis/lagerstroemia
 *    零校准先例链）；8 槽体量域 **≈4.0–6.1 m**（slot-4 小体量 ≈4.0〔FRPS 3–5m 带
 *    下段公园年轻个体〕/ slot-5 大体量 ≈6.1〔NC State 20 ft 上沿环带〕——**上限
 *    6.26 不越 FOC (-10)m 域**；18m 极值与灌木态低窗域外记档）；**冠形工程档圆头-
 *    浓密 w/h [0.9, 1.1]**（志书零冠形直句——紫薇同型缺口；园艺三源弱链 Inferred：
 *    NC State「Dense / Rounded」+ RHS「Bushy」+ 整树快筛两帧球形/圆头同向；家族参数
 *    域内无新语言位）；**骨架无 twist 无 zigzag**（Spec 无「扭曲/折角」证据——圆头
 *    浓密家族参数域承载，vs lagerstroemia twist 轴 / mume zigzag 的反例记档）；
 *    **冠基工程占位 ≈1.6 m**（0.58 挂高段——浓密圆头冠满树读向的中低分枝，照片整树
 *    帧冠几乎满高同向；挂高段→实际首枝高换算系数几何侧依赖，探针校准记档）。
 *
 * ■ LOD 预算（裁定 8）：阔叶行消费（High ≤ 40000 / Mid 6000–10000 / Low 1500–3000
 *    ——lod-spec §5.2 家族行沿用，独立带评估归族门；无预判，3a 探针实测落带记档
 *    asset 模块头）。
 *
 * ■ 果账目 Constraints（裁定 9——**果不建模第八例 + 跨年果窗族内首例记档**）：①
 *    显著性弱（核果歪斜椭圆 1–1.5cm 紫黑 @25m 亚像素档〔mume 纪律〕——「歪斜
 *    oblique」三源族内独有但亚像素不可读）；②主语境否（**跨年果窗族内首例**：秋花
 *    9–10 月 → 跨冬 → 翌年 3 月熟——与身份季 9–10 月错位整半年 + 年跨度，果期非
 *    「花后季相」而「隔年春相」）；③独有性否（核果紫黑 mume/cerasifera 同型先例）
 *    → 不建模，零果字段。**跨年果窗记档归 flowering.md 果账目行（任务书已列）。**
 *
 * ■ 香花视觉代理（裁定 10——**簇级/冠级承载记档，朵级不承载**）：芳香 = fragrans
 *    种加词命名本义 + 多源直证（FRPS「花极芳香」/ Bean's「superb fragrance」/「九里
 *    香」别名），但 Bean's「visually rather insignificant」直句 = 朵级视觉不显著的
 *    原文锚——**视觉代理读向 = 秋季常绿深绿浓密冠 + 满冠腋生白-淡黄点簇层密度（绿
 *    冠面白点层 = 香味的空间代理）+ 品种群色可辨性**；验收位 = ①blossom M25 白点簇
 *    层覆盖带（簇级密度量化——本文件 M25 带承载）②default 常绿深绿冠（Dense 三源）
 *    ③身份横照帧 = 满冠点簇层 on 深绿冠（vs 紫薇外缘层 / 海棠枝端聚簇——第四式布局
 *    读向）。
 *
 * ■ 密度/卡尺度初值先验（任务书指定——阔叶族级基建无〔同 013.1–013.7 重轨〕，从
 *    族内先例校准终值带起步记档）：canopyDensity **0.92**（满冠带五先例校准终值
 *    0.90 直承 + **常绿浓密三源**〔NC State Dense / RHS Bushy / 整树帧球形密冠〕微升
 *    一档——ligustrum 常绿密档 0.95 下沿折衷；疏密差异归槽 6/7 显式覆写 0.82/0.96）/
 *    crownShellStart 0.46 / crownCoreStart 0.12 / coreDensityFloor 0.10 /
 *    clusterShellBias 0.44（yedoensis/persica/mume/spectabilis/micromalus/
 *    lagerstroemia 满冠带直承）；卡尺度先验见裁定 2 小卡档带（lagerstroemia 序卡
 *    0.10–0.19 / cerasifera 朵卡 0.10–0.16 校准终值带下一档起步）；两卡均无壳带
 *    地板。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/osmanthusShapeSlots.test.ts
 * 逐项断言锚数据〔测试文件归后续 Step，本摘要 = 头摘要 vs 数据行一致性断言 + 拓扑
 * 展开断言的锚——拦截笔误类缺陷，012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×3 = **1134**（**腋生节位列拓扑——mume 复用**：L5 沿途
 *   外段两节 + 枝端一节 + L4 次级枝一节；「每叶腋一簇」的节位工程展开——对生叶序
 *   下每节位两腋由簇内候选方位承载〔K = 3 对生对〕）；
 *   卡候选 = 1134 × K(=6) = **6804**（双卡共用——**vs K=10**：1134×10×2 + 皮 22402
 *   = 45082 **越家族行 40000** → K 收 6〔mume 腋生列同拓扑同款预算折衷直承〕）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×5×2 + L5 324×4×3×2 = **22402**（lagerstroemia/micromalus
 *          同拓扑同数恒等）；
 *   High 总面结构性上限 = 皮 22402 + 卡候选 6804×2 = **36010 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——blossom 卡混布档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（核果歪斜
 *   椭圆 1–1.5cm 紫黑翌年 3 月——三判据不建模第八例 + 跨年果窗记档，零果字段）；
 *   朵级 4 裂 cos4θ / 裂至近基短管 0.5–1mm / 裂片长 ≈2.5–3mm（算术 Inferred）/ 蕊
 *   2 枚藏管部 / 苞片 / 花萼（Verified——花簇卡 SDF 内部，归材质 3b）；上半部细锯齿
 *   弱载波 / 侧脉 6–8(–10) 对 / 革质光亮上面深绿 / 叶背色差（Unknown——灰绿端工程档
 *   3b）/ 腺点泡状突起 / 两面无毛（归材质 3b）；小枝黄褐色（FRPS 单源——近景枝色归
 *   3b 小枝色门控，cerasifera/fraxinus 两档先例语法）；皮色灰褐色调/光泽（归 3b——
 *   第 19 语言色主体在材质层）；芳香（非视觉介质——视觉代理记档见裁定 10）；品种群
 *   四分变面（银桂/金桂/丹桂/四季桂——FOC 栽培品种级裁定句域外，不进 8 槽与双卡）；
 *   var. aurantiacus 橙红端 / × fortunei 齿叶木犀杂交 / 属内近缘 25 种 / 灌木多干
 *   修剪态 / 四季桂翻季长尾 / 帚状花序少数态 / 18m 极值体量（口径排除域外或记档
 *   ——不进 8 槽）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.8 待裁决位 1 裁定——**花叶同放型（cerasifera 型）复制第五例**：
 *  default = 常绿深绿满冠长季主视觉相 / blossom = 秋季花叶同放混布相；命名 cerasifera/
 *  spectabilis/micromalus/lagerstroemia 同 id 第五例——冻结接口②） */
export type OsmanthusPresetId = 'default' | 'blossom';

/**
 * 六值同源色锚对账导出（**冻结接口①——派遣简报冻结六值 + 命名，不得单侧改值**；
 * **色锚单源在本 profile**〔纯数据文件——micromalus/lagerstroemia 先例直接复制〕——
 * 3b 材质配方 / 3c BROADLEAF_CANOPY_CROWN_PRESETS 双卡冠色行 / 注册面 swatch 全部从
 * 本导出 import 消费，注册面零手写十六进制；实测涌现需回调时报回主代理对账后改）。
 * 数值依据 Spec §5.1 花色域（品种群双问三帧带承重端直录）+ §5.2 叶色（常绿深绿三源
 * 直锚——族内成叶色罕见有直句锚）+ §5.3 干皮相（灰褐 FRPS 直句）。**谱系链第九点
 * 淡黄-金黄系首例——族内首黄端（白/粉/紫三带外新带）。**
 */
export const OSMANTHUS_PRESET_COLOR_ANCHORS = {
  /** 开花黄白端 0xe6e1b4 = (230,225,180)，R−G=**5**、R−B=**50**（照片双问承重端直录
   *  ——A 帧武汉淡黄白簇 RGB≈(230,225,180)；FRPS「花冠黄白色、淡黄色」+ RHS 种页
   *  默认「tubular white flowers」+ NC State var. fragrans 白花原位——default 银桂-
   *  金桂主带〔白-黄白-淡黄端〕的白端主锚；银桂组纯白-乳白-黄白带）。blossom 花簇卡
   *  开花主锚（朵级 hash 黄白/金黄子域的浅端）；注册面 blossom swatch 同源。 */
  flower: 0xe6e1b4,
  /** 开花金黄端 0xe1b464 = (225,180,100)，R−G=**45**、R−B=**125**（照片双问 B 帧嘉兴
   *  金黄簇带 RGB≈(220–230,200–160,90–110) 带中值定档——双问色域/花径带承重帧；
   *  FRPS「淡黄色、黄色」+ 金桂组「柠檬黄淡至金黄色」（360百科品种群组带）——default
   *  银桂-金桂主带的金桂深端）。朵级 hash 黄白/金黄子域的深端色锚（3b 消费——簇内
   *  朵色统计变幅带；非 swatch 主锚）。 */
  flowerGold: 0xe1b464,
  /** 叶 0x38683a = (56,104,58) **常绿深绿直锚**（三源直句——NC State「lustrous,
   *  dark green」+ RHS「glossy, leathery, finely toothed dark green」+ Bean's「large
   *  glossy evergreen leaves」：族内成叶色罕见有直句锚〔vs lagerstroemia 三志书零句
   *  工程档定色〕——深绿 + 光亮 = 常绿浓密冠视觉基底的色锚；**避开全部既有 26 树种
   *  冠色/叶色值——全仓零碰撞核验**〔含 spectabilis↔micromalus 0x6aa14d 同绿对教训，
   * vs mume 0x5f9247 / lagerstroemia 0x55924d / 族深绿 0x33612e·0x31592c 均异值〕）。
   *  default 叶卡 SDF 主锚（3b 消费）；blossom 成叶与 default 共用域（成叶同域零
   *  键控——常绿 + 秋花无幼叶相）。 */
  leaf: 0x38683a,
  /** 干皮基 0x8d8a85 = (141,138,133) 灰褐（FRPS「树皮灰褐色」唯一种级直句 + NC State
   *  「Bark: Smooth」平滑单源——**第 19 语言同系变体灰褐平滑带直接复制第三例**：
   *  spectabilis 变体 → micromalus → 桂花跨属〔木犀科〕，同域同值沿用〔裁定 5——
   *  弱证据双单源不立第 20 新号〕；皮语言色主体在材质 3b，profile 只留拓扑位）。 */
  bark: 0x8d8a85,
  /** 远距冠层深绿 0x496b4b = (73,107,75)（**default 冠色深绿**——leaf 直锚 0x38683a
   *  的距离混亮工程定档：≈ +10% 天光混相〔0.9×leaf + 0.1×(230,230,230) 算术〕；
   *  **CROWN_PRESETS default 行用**〔3c 接线——经本导出锚定，冠变干不变〕；常绿深绿
   *  浓密冠 = 香花视觉代理的绿基底〔裁定 10 验收位②〕；全仓零碰撞核验）。 */
  crownLeaf: 0x496b4b,
  /** 远距冠层混相 0x889975 = (136,153,117)（**blossom 冠色绿冠白点混相端**——深绿冠
   *  crownLeaf × 腋生黄白点簇层 flower ≈ 60:40 混相工程定档〔0.6×(73,107,75) +
   *  0.4×(230,225,180) 算术——对齐 M25 覆盖带 [0.30,0.55] 中值 0.42 的白点层占比；
   *  照片远距「绿冠面白点层」读向〕；**CROWN_PRESETS blossom 行用**〔3c——冠变干
   *  不变〕；全仓零碰撞核验）。 */
  crownBlossom: 0x889975,
} as const;

/**
 * 腋生花簇卡语言参数组（blossom 卡人口的结构/尺度锚——**团簇卡第四消费者 + 参数面
 * 承载不立新卡型**〔D36 分裂判据过——聚伞短轴簇 vs 伞形/伞房同为短轴聚簇，朵数带 +
 * 簇尺度参数化承载，任务书裁定 2〕；几何 1 卡 = 1 个叶腋聚伞簇〔腋位簇挂点 = 布局
 * 第四式，3a 几何侧——L4/L5 节位每叶腋一簇 + 伴成叶，mume 腋生列拓扑复用〕；朵级
 * 4 裂 cos4θ / 裂至近基短管 / 蕊藏管内的 SDF 绘制归 osmanthusMaterials〔3b 并行
 *  交付〕，几何按 cardWidth×(1/cardWidthLengthRatio) 建四边形。全部【桂花特有】——
 * 家族契约无花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份恒定）。数值依据
 * Spec §2/§4 花簇结构组（identity 承重①）。
 */
export interface OsmanthusFlowerClusterCard {
  /** 卡内花朵数域下限（每腋簇朵数）。「每腋内有花多朵」（FRPS）＝「many flowered」
   *  （FOC）＝「Small clusters」（RHS）定性三源 Verified + 照片双问带 3–10 朵/簇
   *  （A 帧三问 3–8 / C 帧 5–10——绝对值 Unknown〔Spec Unknown ①〕工程带取 3–8
   *  下段保守档）。域 [blossomsMin, +span]。【桂花特有（定性三源 Verified + 绝对带
   *  Inferred 工程定档）】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：3+5 = 域 **3–8 朵/簇**（照片双问带下段——3b SDF 簇内朵密度
   *  布点的换算锚；确定性散列分布的实现归几何/材质侧）。【桂花特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「长3-4毫米，花冠管仅长0.5-1毫米」＝ FOC「3-4 mm; tube
   *  0.5-1 mm」＝ Bean's「0.3–0.4 cm diameter」——**三源同值 3–4mm 族内最小端**
   *  （vs 紫薇 3–4cm 百倍差；mume 朵 2–2.5cm 的 1/6——**族内最严亚像素档**：@4m
   *  ≈1–2px，朵级 SDF 结构存在性归材质测试、可见性零承诺——Bean's「visually
   *  rather insignificant」直句承重）。SDF 朵径比与卡宽的换算锚（结构断言对账用，
   *  几何不消费）。【桂花特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.003–0.004 m（三源同值域直录）。【桂花特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗细弱，长4-10毫米」＝ FOC「Pedicel 4-10 mm」＝
   *  Bean's「pedicel 0.4–1 cm」三源 Verified——**花梗 4–10mm 与花冠 3–4mm 同量级
   *  ⇒ 簇内紧凑**（vs spectabilis/micromalus 长梗 2–3cm 疏松辐射——梗长轴的布局
   *  分化证据，Spec §2 承重）；3b SDF 簇内朵位布点半径锚。【桂花特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.004–0.010 m（三源域直录）。【桂花特有】 */
  pedicelLengthSpan: number;
  /** 花簇卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：真簇
   *  展幅 = 2×(梗 4–10mm + 花冠半径 ~2mm) ≈ **1.2–2.4cm** × ≈2 家族卡映射（夏栎
   *  第一实例口径 + cerasifera/mume 卡/真花径 ≈5–6× 先例记档）+ billboard 绘制
   *  余量 ⇒ 卡宽 **0.05–0.09**（**小卡档**——族内先例校准终值带 lagerstroemia 序卡
   *  0.10–0.19 / cerasifera 朵卡 0.10–0.16 下小一档；朵级亚像素统计承载 = 点簇层
   *  读向的卡尺度语义，3c 实测落带记档）。【桂花特有（真簇展幅三源锚推 + 映射系数
   *  工程设定 + 先例带下小卡档）】 */
  cardWidthMin: number;
  /** 花簇卡宽域跨度：0.05–0.09 m（见 cardWidthMin 推导；**与叶卡域 0.05–0.09 同带
   *  ——双卡共用布置球的尺度共域**〔簇半径 0.06–0.09 ≈ 卡半宽〕，非同卡——角色
   *  键控映射消费位独立）。【桂花特有】 */
  cardWidthSpan: number;
  /** 花簇卡宽/长比**冻结 0.85**（叶腋聚伞簇近径向对称——梗同量级各向同性布点读向；
   *  mume/cerasifera/micromalus/spectabilis 冻结同值同语法；卡长/宽 aspect =
   *  1/0.85 ≈ 1.1765 恒定。**材质-几何冻结接口**——尺寸抖动仅缩放不改比例）。
   *  【桂花特有（冻结接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间恒等且卡间恒等——双卡 rng
 * 消费恒等的结构性保证，见模块头设计②③）；本组只承载「消费后映射」的阈值与配比。
 */
export interface OsmanthusCardPopulation {
  /** 冠面花簇卡配比（卡种角色阈值——确定性散列下冠面候选划归花簇卡的比例上限读向；
   *  **腋位满冠布点**：腋生簇沿 L4/L5 节位满冠连续分布〔vs lagerstroemia 花外缘层
   *  径向分层键控〕——本资产无分层阈值，名义配比即全域配比）。blossom = 0.45：
   *  **工程设定**（任务书裁定 4 混布初值——**绿冠白点层读向**：M25 覆盖带 [0.30,
   *  0.55] 中值 0.42 对齐 + 花簇小卡 billboard 放大 + 腋位高人口的结构性预期；低于
   *  cerasifera/lagerstroemia 全冠混布 0.55 一档——朵级 mm 级亚像素统计承载 + 成叶
   *  冠面透现设计）；default = 0（常绿满冠相**零花卡**——结构性零消费）。【桂花特有
   *  （工程设定 + Spec 定性多源推导）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 1：**工程设定**（常绿深绿满冠——六先例 foliage 同型
   *  {0, 1, 0}：满冠由 canopyDensity 0.92 密度场承载，无壳带地板；**常绿身份 = 秋冬
   *  亦绿冠——default 即常绿身份卡**）；blossom = 0.50：**工程设定**（**成叶卡 =
   *  成叶域零键控**——常绿 + 秋花 ⇒ 花期满冠成叶必然〔vs micromalus 幼叶卡 0.33
   *  语义：秋花轴常绿差异记档——lagerstroemia 成叶同域零键控先例直接对位〕，与
   *  default 成叶共用叶卡域/取向/色档，配比 0.50 = 绿冠基底透现设计〔香花视觉代理
   *  的绿基底位〕）。【桂花特有（工程设定）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0 / blossom = 0.05：
   *  **工程设定**（default 常绿满冠零裸枝——先例 foliage 同型；blossom 混布相 =
   *  cerasifera/spectabilis/micromalus/lagerstroemia 0.05 同值——「花间见叶」读向
   *  下小档；常绿浓密冠内枝网透现弱）。【桂花特有（工程设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。两卡全 0：**工程设定**（default 常绿满冠无地板——同六
   *  先例 foliage {floor 0} 满冠由密度场承载；blossom 无满壳地板——**混布相**〔花
   *  叶同放非满壳型，花/叶配比由阈值承载、密度场原值直行〕——cerasifera/
   *  spectabilis/micromalus/lagerstroemia blossom 同判）。【桂花特有（工程设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface OsmanthusPresetPopulations {
  default: OsmanthusCardPopulation;
  blossom: OsmanthusCardPopulation;
}

/** 腋生花簇卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const OSMANTHUS_FLOWER_CLUSTER_CARD: OsmanthusFlowerClusterCard = {
  blossomsMin: 3,
  blossomsSpan: 5,
  blossomDiameterMin: 0.003,
  blossomDiameterSpan: 0.001,
  pedicelLengthMin: 0.004,
  pedicelLengthSpan: 0.006,
  cardWidthMin: 0.05,
  cardWidthSpan: 0.04,
  cardWidthLengthRatio: 0.85,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，卡相
 * 身份跨槽稳定）。冠面配比三分量：default = 0 + 1 + 0 = 1（常绿深绿满冠长季主视觉相
 * ——叶卡 only，零花卡零裸枝）；blossom = 0.45 + 0.50 + 0.05 = 1（秋季花叶同放混布
 * 相——绿冠白点层 0.45 起步 / 成叶同域零键控 0.50 / 裸枝小档 0.05）。
 */
export const OSMANTHUS_CARD_POPULATIONS: OsmanthusPresetPopulations = {
  default: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
  blossom: {
    flowerFraction: 0.45,
    leafFraction: 0.5,
    bareFraction: 0.05,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 花覆盖像素目标带（blossom 卡 Step 3c 像素量化校准锚——**工程设定**；**带与
 * 口径成对标定记档**〔013.5/013.6/013.7 重标先例承接〕）：**淡黄系双轴口径带
 * [0.30, 0.55]——起步带**（人口 0.45 小卡 + 成叶透现的结构性预期：低于 cerasifera
 * [0.40, 0.60] 一档、低于 lagerstroemia 外缘层 [0.60, 0.80] 两档——**族内首黄端
 * 新带**；族门第二数据点再校）；**口径 = 淡黄系双轴亮支**（r≥g≥b × r−g 带判据 ×
 * 亮支——绿冠深绿基底上黄白-淡黄点层的防误剔轴设计〔013.4 双轴纪律 + 013.5 成对
 * 纪律合流，任务书裁定 4〕；绿基底 r<g 的排除由双轴首轴承载——vs 白系/粉系单轴
 * 口径的绿误剔位；判据工具扩展归 3c）。**重标路径**（先例格式）：Step 4 实测越带 →
 * 结构分解〔卡面积/人口/遮蔽账〕+ 视觉判读「绿冠面白点簇层」成立性 → 配比带内重标
 * 或维持记档（校准护栏一轮默认两轮封顶）。
 */
export const OSMANTHUS_M25_FLOWER_COVERAGE_BAND: readonly [number, number] = [0.3, 0.55];

/**
 * 桂花 shapeProfile 子类型：BroadleafShapeProfile + 逐槽树高域（资产侧扩展字段
 * ——**mume heightDomain 机制复制第五例**〔mume 首例/spectabilis/micromalus/
 * lagerstroemia 链〕：家族契约无树高字段〔树高本体由几何侧 totalHeight 常量承载的
 * 族先例语法〕，本资产以**体量档差异轴**（slot-4 小体量 ≈4.0m / slot-5 大体量
 * ≈6.1m——3–5(–10)m 生产锚域宽的槽内展开，上限不越 FOC (-10)m 域）引入逐槽
 * heightDomain: [min, span]（形态参数域 = min + rng×span，rng 消费 1 次不随槽变
 * ——结构/rng 恒等纪律不破；连续形态参数非结构计数）。槽间不进 BroadleafShapeProfile
 * 契约（资产侧语言位，mume/spectabilis/micromalus/lagerstroemia 先例语法）。
 */
export interface OsmanthusShapeProfile extends BroadleafShapeProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧 totalHeight = min + rng()×span；
   * slot-0 锚 ≈5.0m（**材质树高锚 5.0 预定〔×0.2 = ×1/5.0 写死，3b〕对账——
   * 5.0 ±2% 涌现带，Geometry/Structure 测试锁；探针回调记档见各槽注释**）。
   * 【桂花特有（体量档差异轴——3–5(–10)m 四源承重域的槽内展开；FRPS 上界 5m =
   * 公园中龄单干典型带中值 slot-0 锚 + slot-4 ≈4.0 带下段 / slot-5 ≈6.1 NC State
   * 20ft 上沿）】 */
  heightDomain: readonly [number, number];
}

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 3–5(–10)m 四源
 * 承重，slot-0 目标锚 5.0m**〔FRPS「高3-5米」上界 + 公园中龄单干典型带中值——族内
 * 对照 micromalus 3.8 / lagerstroemia 4.2 / persica 4.9 / mume 5.5 / spectabilis
 * 6.0；**材质树高锚 5.0 预定对账**：涌现带 5.0 ±2% 由几何/测试锁定，一次锚准零
 * 校准目标〕；绝对量按 5.0m 中值校准）、**圆头-浓密常绿冠**（冠形志书零直句——
 * 园艺三源弱链 Dense/Rounded/Bushy Inferred → **工程档 w/h [0.9, 1.1] 中位**；枝姿
 * 中位带 + upturn 低正链〔圆头微翘——lagerstroemia 同型链〕+ 中庸领导 + 散布方位；
 * **无 twist 无 zigzag**——Spec 无扭曲/折角证据，圆头浓密家族参数域承载）、**双卡
 * 分源**（default = 常绿深绿满冠〔叶卡 only 无地板〕；blossom = 腋生花簇卡 + 成叶卡
 * 混布〔0.45/0.50/0.05 无地板——腋位满冠布点无分层键控〕——卡人口见
 * OSMANTHUS_CARD_POPULATIONS，骨架/密度场共享）、**腋生节位列簇位**（L5 沿途外段
 * 两节 + 枝端一节 + L4 一节——mume 拓扑复用；「每叶腋一簇 + 伴成叶」3a 几何侧挂点
 * 语言）、**对生叶序全档**（Oleaceae 科征——簇内候选方位 decussate 对生成对，3a 零
 * rng 承载〔fraxinus/ligustrum 同科先例直接复制〕）、灰褐平滑树皮（第 19 语言同系
 * 变体跨属第三例——几何侧平滑缓变浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 +
 * 横展角 + upturn + 领导枝链涌现，不由 crownCenterRatio；圆头-浓密剪影由骨架侧驱动
 * 链（中位角域 + upturn 低正链 + 中庸领导）+ 密度场（0.92 浓密档）共构。结构计数类
 * （trunk/levels radial/segs、childPlan、簇位数〔腋生节位列〕、每簇卡候选 K、
 * voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域槽间不动（叶身份——default
 * 成叶与 blossom 成叶共用域）；花簇卡语言/卡人口表槽外恒定（种级身份）。
 */
export const OSMANTHUS_SLOT0_PROFILE: OsmanthusShapeProfile = {
  // ── 体量域（资产侧差异轴载体——mume/spectabilis/micromalus/lagerstroemia 机制
  //    复制第五例）──
  /** slot-0 锚 ≈5.0m（3–5(–10)m 四源生产锚域内公园中龄单干典型带中值——**材质树高
   *  锚 5.0 预定〔×0.2〕对账：涌现带 5.0 ±2% 由几何/测试锁定**）。**校准轮 1
   *  （2026-10-04）**：首版域 [4.82, 0.36] 涌现 4.818 = 锚 −3.6% 越带 → 域上抬
   *  对锚（涌现系数 0.964——mume 首版 −3.1% 域上抬 0.2 对锚先例同款路径）。
   *  【桂花特有（体量域槽内展开 + 校准轮 1 域上抬对锚）】 */
  heightDomain: [5.03, 0.36],

  // 冠形
  /** 冠形志书零直句（紫薇同型缺口）→ 园艺三源弱链 Inferred（NC State「Dense /
   *  Rounded」+ RHS「Bushy」+ 整树快筛球形/圆头两帧同向）→ 工程档圆头-浓密
   *  **w/h [0.9, 1.1] 中位**。0.70（**cwr = 外泄补偿刻度**〔族内回调轮同款杠杆
   *  ——宽度涌现实测近严格 ∝ crownWidthRatio〕；小卡档先验带起步：mume 叶卡
   *  0.05–0.10 同档 cwr 0.68 涌现 ≈1.01 校准终值带〔探针记档几何模块头〕；涌现
   *  w/h 双卡带 ⊂ [0.9, 1.1] 由 ShapeSlots 测试锁）。【冠幅比类 = 家族共性候选】
   *  锚值 =【桂花特有（工程档圆头中位 + 小卡先验带内锚定）】 */
  crownWidthRatio: 0.7,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；圆头-浓密冠体中心中带
   *  参考系——冠基 ≈1.6m 浓密满树读向：冠带 1.6–5.0m 中心 ≈3.3m / 5.0 ≈ 0.65
   *  对齐）。【工程设定无现实基准】 */
  crownCenterRatio: 0.65,
  /** 工程设定（同上；圆头-浓密纵域中高带——常绿满冠占树高比大：冠高 ≈3.4m/5.0 ≈
   *  0.68–0.70 对齐；顶部圆化由 crownTopBias 微正 + upturn 低正链共构）。
   *  【工程设定无现实基准】 */
  crownHeightRatio: 0.7,
  /** Spec 无骨架排列口径（Unknown——叶/枝对生为末级结构证据〔Oleaceae 科征〕不外推
   *  骨架，ligustrum 同判）——散布互生为族内主流读向沿用。slot-0 = 0.44（散布端）。
   *  【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** 冠形三源弱链 Dense/Rounded → 工程档圆头微正偏置（圆头冠顶密读向；几何侧顶圆化
   *  由中位角域 + upturn 低正链共构——lagerstroemia 同型同值）。【桂花特有】
   *  （定性 Inferred 弱链工程定档；幅度工程设定） */
  crownTopBias: 0.04,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化——「大枝开展度」零直句 Unknown）→ slot-0
   *  = **5 骨架枝 + 1 领导枝**（L1=6 拓扑——**卡面预算承载**：皮面 22402 中带档 +
   *  blossom 混布存活上限 6804 卡 × 2 + 皮 = 36010 ≤ 家族 High 40000 的结构性保证，
   *  见模块头算术摘要；lagerstroemia/micromalus/mume 同拓扑同数）。【结构计数类：
   *  槽间恒等；取 5 = 工程默认（Unknown 域 + 预算余量）】【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** 枝姿 Unknown（大枝开展度零直句——照片弱读枝下垂内拱不承重）→ 中位开展角域
   *  **42–58°**（对铅垂；圆头-浓密中庸姿态：vs lagerstroemia 圆头 36–52 / mume
   *  斜伸-开张 46–62——本种无直立/开张直句，两先例带间中位定档；角度梯度低枝微展/
   *  高枝微收由几何侧 SCAFFOLD_ANGLE_TAPER 承载）。【桂花特有】（定性 Unknown 工程
   *  中位定档） */
  scaffoldAngleMin: 42,
  scaffoldAngleMax: 58,
  /** 干型 Unknown（Spec 无干形/挂高量化；灌木多干态域外——单干工程口径族惯例）→
   *  **冠基工程占位 ≈1.6m（0.58 挂高段）**：挂高段 **0.58 + span 0.18**（挂点
   *  0.58–0.76 沿干弧长 → 首枝高 ≈1.5–2.0m〔浓密圆头冠满树读向——整树快筛帧冠
   *  几乎满高 + Dense habit 同向；观花单干乔木的清干下限带〕；vs lagerstroemia
   *  0.66 上移一档的本种下移读向；挂高段→实际首枝高换算系数几何侧依赖，探针校准
   *  记档）。【桂花特有（干型 Unknown 记档 + 冠基 1.6m 工程占位 + 带内初值 + 换算
   *  系数探针校）】 */
  scaffoldAttachMin: 0.58,
  scaffoldAttachSpan: 0.18,
  /** 工程设定（DBH Unknown——Spec 无干径量化；5.0m 级常绿小乔木中庸干径读向取 0.50
   *  ——家族带内沿用，Step 3 探针校）。【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.14, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** 冠形弱链圆头-浓密——领导枝 **0.46**（中庸带：圆头小乔木顶由领导链 + 骨架链
   *  共构、领导不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；cerasifera/mume
   *  0.46 带中；**树高锚链承重位**：slot-0 涌现 5.0 ±2% 的骨架侧杠杆之一，探针
   *  回推记档）。【桂花特有（定性 Inferred 弱链工程定档 + 探针回推）】 */
  leaderLengthRatio: 0.46,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级——末级 0.66 缓档保聚簇枝端
   *  可辨粗度）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.66],
  /** 工程设定（branch_length_decay Unknown；末级枝长度链使 L4/L5 落 0.16/0.10m 带
   *  〔5.0m 档一年生枝量级——**腋生节列挂簇位前提**：节距 ≈ 枝长 × 0.35 ≈ 4–8cm
   *  与对生叶序真实节间同量级〕，探针校）。【工程设定无现实基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（中庸骨架通体收张——lagerstroemia/mume 同值沿用）。工程设定
   *  （Spec 无锥度数值）。【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = 满冠带六先例校准终值直承 + 常绿浓密三源微升——任务书
  // Step 1 指定起步带）
  /** 叶幕密度无本资产独立读数（Spec 无冠透明度记载）→ **满冠带六先例校准终值 0.90
   *  + 常绿浓密三源〔NC State Dense / RHS Bushy / 整树帧球形密冠〕微升一档 0.92
   *  起步**（ligustrum 常绿密档 0.95 下沿折衷——常绿浓密冠 = 香花视觉代理绿基底；
   *  default 满冠由密度场承载〔无地板〕；blossom 混布同场——花/叶配比由人口阈值
   *  独立承载，密度场不叠加花覆盖目标；疏密差异归槽 6/7 显式覆写 0.82/0.96）。
   *  【家族共性候选】（canopyDensity 类）基调 = 密度先验（六先例终值带 + 常绿浓密
   *  微升，工程设定记档） */
  canopyDensity: 0.92,
  /** 外密内疏为家族方向沿用；满冠带先例终值 0.46 厚壳带起步（blossom 花簇卡主布区
   *  = 冠壳层节位腋生层——壳带即腋位簇主布区，与叶卡冠壳层同带共域）。
   *  【家族共性候选】值 = 密度先验（先例终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：满冠带先例终值带起步（中密芯层 + default 常绿满冠的共用
   *  折衷）。【家族共性候选】值 = 密度先验（先例终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死——浓密满冠型尤其需要，ligustrum 同款
   *  读向）；数值工程设定（家族量级按 5.0m 树高档缩放——micromalus 3.8m 档 0.22 ×
   *  5.0/3.8 ≈ 0.29 取 0.28）。【家族共性候选】值 = 工程设定（树高档缩放） */
  channelRadius: 0.28,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：常绿满冠相的冠内空隙表达——数量少（2，先例终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域 5.0m 档（0.26–0.46：cerasifera 6m 档 0.28–0.48 × ≈0.93——腋位
   *  节列候选云贴枝梢网络较紧致〔mume 同判〕，空腔域相应收敛保剔卡实效；slot-6/7
   *  疏密覆写）。【家族共性候选】（半径域机制沿用）值 =【桂花特有（5.0m 档 + 腋位
   *  节列实效档）】 */
  voidRadiusMin: 0.26,
  voidRadiusMax: 0.46,
  /** 工程设定（空腔偏置——**腋位节列实效档 0.55**〔mume 同值直承〕：节位候选云贴
   *  枝梢网络 → 空腔球适度向心收紧才命中候选云〔冠内空隙读向 = 浓密冠内空隙〕；
   *  探针校准）。【桂花特有（腋位节列布位的实效偏置——先例终值直承）】 */
  voidCenterBias: 0.55,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；桂花「簇位」= **腋生节位
  // 列**簇：default = 常绿叶卡满冠布点 + blossom = 腋生花簇卡 + 成叶卡混布——同一
  // 簇位表/候选流，卡种与配比由 OSMANTHUS_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：**聚伞花序簇生于叶腋，每腋内有花多朵**（三源 Verified）→
   *  **clustersL5 = 3（腋生节位列拓扑——mume 复用**：L5 沿途外段两节 + 枝端一节
   *  的节位列；节距 ≈ 枝长 × 0.35 ≈ 4–8cm 与对生叶序真实节间同量级；对生叶序下
   *  每节位两腋由簇内候选方位承载〔K = 3 对生对〕）；L4 = 1（次级枝一节）。
   *  【结构计数类：槽间恒等】【簇位拓扑 = 桂花特有（腋生簇读向三源 Verified +
   *  mume 节列工程展开复用——布局第四式位在挂点侧）】 */
  clustersL5: 3,
  clustersL4: 1,
  /** 簇挂点 t 域下限：L5 **0.30**（沿途节位列起步早于族默认 0.44——mume 腋生列
   *  同值直承：腋位满冠连续分布读向〔「每腋一簇 × 满冠腋位」——香花视觉代理的
   *  点层密度结构性来源〕）；L4 0.40（族默认）。工程设定（腋生列读向 + 节距带
   *  对齐）。【桂花特有（腋生列布局的挂点域——mume 同值复用）】 */
  clusterInnerStartL5: 0.3,
  clusterInnerStartL4: 0.4,
  /** 簇半径 **0.06–0.09（≈ 卡半宽——卡贴节位**：花簇卡 0.05–0.09 与叶卡 0.05–0.09
   *  的双卡共用布置球〔尺度共域〕——mume 近无梗贴节位收紧档同值直承〔梗 4–10mm
   *  与花冠同量级的簇内紧凑读向〕；L4 簇 ×1.15 承接更粗末级枝）。【簇半径比类 =
   *  家族共性候选】绝对量级 =【桂花特有（小卡档 + 腋位贴节读向 + 5.0m 档）】 */
  clusterRadiusMinL5: 0.06,
  clusterRadiusSpanL5: 0.03,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.10–0.16m 下
   *  cap 0.055–0.088，簇半径实际由 cap 与域共定）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：**0.46**（**节列近邻档**——mume 同值直承：同枝节位
   *  本是 4–8cm 近邻〔族默认 0.50–0.52 会误杀同枝节位列〕，抑制目标收窄为拓扑共位
   *  〔父子/兄弟枝梢交叉处〕；簇心距 ≥ 0.46×(ri+rj) ≈ 0.055–0.083m（同枝节距
   *  4–8cm 临界带内——节位列保留与跨枝共位剔除的平衡位）；挂点 rng/卡 rng 无条件
   *  消费后丢弃，确定性不破）。【间距机制 = 家族共性候选】值 =【桂花特有（腋生
   *  节列近邻档——mume 探针终值直承）】 */
  clusterMinSeparation: 0.46,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 6 = 双卡共用候选数 = 3 对生对**（结构计数类：槽间恒等**且
   *  卡间恒等——rng 消费恒等的结构性保证，见模块头设计②；**预算折衷**：1134 节位
   *  × K=10 × 2 + 皮 22402 = 45082 越家族行 40000 → K 收 6〔mume 腋生列同拓扑同款
   *  折衷直承〕；**对生叶序簇内方位**：6 候选 = 3 个 decussate 对生对〔相邻对交互
   *  ±90°——fraxinus/ligustrum 同科机制复用，全对生档科征强度〕+ **对内共享节位
   *  r̂**〔对首卡消费 rng、对次卡复用——消费次数由 j 奇偶确定性决定，ligustrum
   *  同法〕——3a 簇内方位语言零 rng 实现）。【每簇叶量类 = 家族共性候选】绝对值 =
   *  【桂花特有（腋生三节位拓扑预算折衷 + 对生对组织 + 实测待校）】 */
  clusterLeavesL5: 6,
  clusterLeavesL4: 6,
  /** 外壳偏置 0.44（满冠带先例终值同款——花簇卡沿簇壳偏置 = 腋位簇朝冠壳外表面
   *  布点读向〔腋位满冠层的壳带分布〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1] 宽域
   *  分布）。【家族共性候选】（壳偏置机制）值 = 密度先验（先例终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2.6–4.5 cm（FRPS「宽2.6-4.5厘米」三源同值 Verified）× ≈2 单叶工程映射
   *  （夏栎第一实例口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.05–0.09**（族内
   *  小叶档——真叶 7–14.5 × 2.6–4.5 cm 小于 ligustrum 6–17 × 3–8 一档；**与花簇
   *  卡域同带——双卡共用布置球尺度共域**；default 成叶与 blossom 成叶共用域）。
   *  【卡尺寸域类 = 家族共性候选】绝对量级 =【桂花特有（真叶域 Verified × 家族
   *  映射）】 */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.04,
  /** 真叶长/宽独立域（长 7–14.5 / 宽 2.6–4.5 三源同值）的**配对推断** L/W ≈
   *  **2.3–3.2**（Spec §5.2 直读「椭圆-椭圆状披针 ≈2.3–3.2:1」——椭圆-椭圆状披针
   *  谱位〔≈spectabilis 2.3–2.6:1 邻域上延〕，ligustrum 同科对位复制 + 修形的
   *  长宽比锚；3b 叶 SDF 长宽比谱位对账锚）。【长宽比域类 = 家族共性候选】值 =
   *  【桂花特有（Spec Verified 配对直录）】 */
  leafAspectMin: 2.3,
  leafAspectSpan: 0.9,

  // 树皮近景微起伏（**第 19 语言同系变体灰褐平滑带——跨属第三例**：「树皮灰褐色」
  // FRPS 唯一直句 + NC State Smooth 单源 = 同型弱证据缺口（spectabilis 先例示范——
  // 弱证据不立新号）；本字段 = 平滑缓变浅浮雕基（mume/lagerstroemia 第 19 系同源
  // 机制值量级直承）；**基色灰褐 #8d8a85 沿用 + 小枝黄褐门控归 3b 材质消费**——
  // profile 只留皮拓扑位）
  /** 平滑缓变浅浮雕锚定 0.011（平滑主态近于平基底读向——mume/lagerstroemia 同值
   *  直承；主干基环 ≈0.15–0.19m〔5.0m 档中庸干〕→ 峰幅度 ≈1.7–2.1mm——近景微起伏
   *  可辨、中景剪影光滑）。亚视觉地板联动同先例：细枝管平滑发射，仅主干有效起伏。
   *  【幅度 ∝ 半径量级挂钩 = 家族共性候选】绝对值 =【桂花特有（第 19 语言同系变体
   *  平滑基——同型工程定档）】槽间恒等（barkRelief 非形态差异维度——slot-0 定义、
   *  其余槽 spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.011,
    /** 低谐波 {3,5}（**平滑缓变**——k3/k5 宽缓起伏基频，无横纹带高频位；≤ 主干
     *  radial 14 的奈奎斯特域 7 留 2 档边际——家族同款边际纪律）。【谐波语言 =
     *  桂花特有（第 19 语言同系变体平滑缓变档——先例值直承）】 */
    harmonics: [3, 5],
    /** 轴向游走基率 **3 rad/m**（**低游走**——轴向去相关 ≈ 2π/3 ≈ 2.1m：平滑树皮
     *  起伏沿轴长波缓变〔先例同值直承〕）。【游走机制 = 家族共性候选】速率值 =
     *  【桂花特有（同系变体低游走档直承）】 */
    drift: 3,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 5（14/2=7 ≥ 5+2 边际）+ 近景圆度；环段
   *  14 承载根部 flare 与挂点插值——lagerstroemia/mume/micromalus 同拓扑同数）。
   *  工程设定（trunk_taper_ratio / basal_flare_ratio 均 Unknown——flare 沿家族常量，
   *  Step 3 微调归几何；**无 twist 轴**〔Spec 无「扭曲」证据——vs lagerstroemia
   *  twist 轴的反例记档，圆头浓密家族参数域〕）。【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为桂花**中位平伸→枝梢微翘圆头语言**：upturn [0.08,0.06,0.05,0.04,0.03] 单调
   *  递减**低正链**（大枝中位斜伸〔L1–L2 低正带——圆头浓密中庸枝姿〕→ 中级平伸
   *  〔L3 低正〕→ 枝梢微上翘〔L4/L5 低正——圆头收顶读向——lagerstroemia 同型链
   *  直承〕）；wander 骨架级 0.07 中带（中庸顺直——**无 zigzag**〔Spec 无折角证据
   *  ——vs mume zigzag 反例记档〕）→ 末级 0.20/0.24 中带（末级细枝常规乱幅）。
   *  各级数值工程设定（方向 Unknown 工程中位定档）。【连续形态参数 = 桂花特有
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
   *  量 1134，mume/lagerstroemia 同拓扑同数）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 圆头窄端组合（009.3 语法复制）：**冠幅比域窄端**——工程档 w/h [0.9, 1.1]
 * 谱带窄端（0.9 读向；圆头变奏的直立卵圆端——RHS「upright」词的窄端载体）。组合：
 * 冠幅比降 + 冠高比升（0.76 窄端纵域——全槽最高）+ 冠心升（0.71）+ 横展角收窄上举
 * （42–56°）+ 挂高段上移收窄（0.64–0.78 span 0.14）+ 领导枝偏强（0.52——窄端）+
 * crownTopBias 正（0.06 顶密）+ upturn 链 ×~1.15（窄端相）+ wander 收紧。upturn
 * 分级结构不动（同种语言——窄端个体而非柱冠）。
 */
const OSMANTHUS_SLOT1_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：窄端直立相涌现偏高（upturn ×1.15 + 领导 0.52，涌现系数 ≈1.05）→ 域
   *  下压对锚 5.0。**校准轮 1（2026-10-04）**：按 Round 1 cwr 0.76 后实测系数
   *  定档（首轮 4.66 → 校准值）。【桂花特有（锚对齐 + 校准轮 1 定档）】 */
  heightDomain: [4.6, 0.34],
  /** 窄端初值（mume 小卡档窄端先验带起步——涌现 w/h 贴 [0.9,1.1] 下沿设计位；
   *  cwr = 外泄补偿刻度非窄端身份排序轴〔窄端身份 = 冠高比 0.76 全槽最高 + 角上界
   *  收 + 高挂段 + 领导 0.52 复合承载——cerasifera/mume 回调轮同款记档预开〕）。
   *  **校准轮 1（2026-10-04）**：首版 0.64 涌现 w/h 0.863 越下沿 → cwr 0.76
   *  （窄角端宽度涌现不敏感的外泄补偿刻度——lagerstroemia slot-1 0.73→1.0 两轮
   *  回调先例同款路径）。
   *  【桂花特有（小卡先验带内初值 + 校准轮 1 回调）】 */
  crownWidthRatio: 0.76,
  crownCenterRatio: 0.71,
  crownHeightRatio: 0.76,
  crownTopBias: 0.06,
  scaffoldAngleMin: 42,
  scaffoldAngleMax: 56,
  scaffoldAttachMin: 0.64,
  scaffoldAttachSpan: 0.14,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.52,
  /** 簇间距：0.44（节列近邻档的窄端微收——kept 账目带内回调预开）。 */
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
 * slot-2 圆头开展宽端组合（009.3 语法复制）：**开展宽端**——工程档 w/h [0.9, 1.1]
 * 上段（1.1 读向；圆头变奏的开展端——NC State「Rounded」+ RHS「vigorous」的宽展
 * 个体）。组合：冠幅比升 + 冠高比降（0.62 扁圆端）+ 冠心降（0.58——冠最宽带下压）
 * + 横展角大（48–64° 开展端）+ 挂高段下移放宽（0.48 起 span 0.22——低位分枝的
 * 宽端）+ 首枝 rank 主导强（×1.26）+ crownTopBias 负（−0.06 顶部圆化平展）。
 */
const OSMANTHUS_SLOT2_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：开展扁圆端高度强响应（cwr 0.80 宽冠 → 枝链上攀，涌现系数 ≈1.19）→
   *  域深降对锚 5.0。**校准轮 1（2026-10-04）**：按 Round 1 cwr 0.80 后实测系数
   *  定档（首轮 4.94 → 校准值）。【桂花特有（锚对齐 + 校准轮 1 定档）】 */
  heightDomain: [4.05, 0.36],
  /** 开展宽端初值（mume/cerasifera 宽端回调路径预开——首版 cwr 偏低涌现塌缩的先例
   *  教训：宽端补偿刻度起步带上沿）。**校准轮 1（2026-10-04）**：首版 0.76 涌现
   *  w/h 0.906/0.893（default/blossom）blossom 贴下沿 → cwr 0.80。
   *  【桂花特有（小卡先验带内初值 + 校准轮 1 回调）】 */
  crownWidthRatio: 0.8,
  crownCenterRatio: 0.58,
  crownHeightRatio: 0.62,
  crownTopBias: -0.06,
  scaffoldAngleMin: 48,
  scaffoldAngleMax: 64,
  scaffoldAttachMin: 0.48,
  scaffoldAttachSpan: 0.22,
  scaffoldRankLength: [1.26, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.46,
  /** 簇间距（宽端簇网络散布——kept 账目带内回调预开）。 */
  clusterMinSeparation: 0.48,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+ 冠形
 * 株间变幅 Inferred——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）+
 * scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——首枝质量占比 ≈0.32，
 * 配 4 弱枝近均分 → 质心稳定指向首枝方位；榉 ×1.50 / 悬 ×1.62 / 栾 ×1.78 / 国槐/
 * mume/两先例 ×1.72 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 冠幅比 0.52
 * 容纳域 + 角域贴标准微扩（44–60°）+ 挂高段贴标准微降。其余维度贴标准（偏冠 =
 * 方位维差异）。
 */
const OSMANTHUS_SLOT3_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：偏冠端首枝 ×1.72 上攀的高度响应（涌现系数 ≈0.99）→ 域对锚 5.0。
   *  **校准轮 1（2026-10-04）**：按实测系数定档（首轮 4.42 → 校准值）。
   *  【桂花特有（锚对齐 + 校准轮 1 定档）】 */
  heightDomain: [4.9, 0.3],
  /** 偏冠端容纳域初值（mume 0.50 首版带内 / cerasifera 0.45 同构带——rank0 ×1.72
   *  外展补偿的先验带）。【桂花特有（偏冠量级带内初值）】 */
  crownWidthRatio: 0.52,
  crownCenterRatio: 0.63,
  asymmetry: 0.52,
  scaffoldAngleMin: 44,
  scaffoldAngleMax: 60,
  scaffoldAttachMin: 0.56,
  scaffoldAttachSpan: 0.18,
  /** 偏冠端 rank 谱：首枝 ×1.72 压倒性（主侧）+ 弱侧上调（0.70–0.90 对侧展宽带
   *  ——主导比 1.72/0.70 ≈ 2.5 偏冠读向保持；先例同构量级）。【桂花特有（偏冠
   *  量级带内工程设定）】 */
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.46,
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——3–5(–10)m 生产锚域宽的槽内展开）：
 * **小体量个体 ≈4.0m**（FRPS 3–5m 带下段——公园年轻/低维护个体量级；比 slot-0
 * 5.0m 矮 1.0m、域 [3.80, 4.10] ⊂ 生产锚）。组合：heightDomain ≈4.0（体量轴主体
 * ——**结构计数/rng 恒等不破**：连续形态参数非结构计数）+ 冠幅比微升（0.72——小树
 * 宽冠读向）+ 冠心降（0.61 小树冠位偏低）+ 挂高段微降（0.52——幼相低位分枝，浓密
 * 冠满树读向加强）+ 领导枝偏强（0.50 小树直立相）。其余贴标准（小体量 = 尺度维
 * 差异非形态维）。
 */
const OSMANTHUS_SLOT4_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈4.0m（FRPS 3–5m 带下段公园年轻个体；**上下限均在生产锚内**）。
   *  **校准轮 1（2026-10-04）**：首版域 [3.80, 0.30] 涌现 3.70 偏低 + cwr 收冠
   *  0.62 后系数 0.919 → 域上抬对锚 ≈4.0。
   *  【桂花特有（体量域槽内展开 + 校准轮 1 定档）】 */
  heightDomain: [4.2, 0.3],
  /** 小体量宽冠读向微升（mume slot-4 0.66 / cerasifera 1.004 涌现带先验——小树
   *  wh 响应高〔分母小〕的补偿刻度）。**校准轮 1（2026-10-04）**：首版 0.72 涌现
   *  w/h 1.157/1.175 越上沿（小树分母小响应高）→ cwr 0.62（小体量收冠——persica
   *  收冠 8 槽全带维持先例同款）。
   *  【桂花特有（实测带先验初值 + 校准轮 1 回调）】 */
  crownWidthRatio: 0.62,
  crownCenterRatio: 0.61,
  scaffoldAttachMin: 0.52,
  leaderLengthRatio: 0.5,
  /** 簇间距（kept 账目带内回调预开）。 */
  clusterMinSeparation: 0.44,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈6.1m**（NC State 10–20 ft
 * 上沿 20 ft ≈ 6.1m 环带——公园中高龄开放生长个体；比 slot-0 5.0m 高 1.1m、仍在
 * 3–5(–10)m 生产锚内——**域上界 6.26 远不越 FOC (-10)m 域**；18m 极值域外记档）。
 * 组合：heightDomain ≈6.1 + 冠幅比微升（0.74——高树 wh 响应低〔分母大〕的补偿
 * 刻度）+ 冠高比微升（0.72 大树冠纵域舒展）+ 挂高段微升（0.64——高龄清干读向）+
 * 领导枝贴标准（0.46——大树顶由骨架链共构）。
 */
const OSMANTHUS_SLOT5_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈6.1m（NC State 20ft 上沿环带互证——目标带 6.1 ±10%，
   *  FOC (-10)m 硬域不越为底线；18m 极值域外）。**校准轮 1（2026-10-04）**：
   *  首版域 [5.90, 0.36] 涌现 7.343 超设计目标 +1.2m + cwr 0.84 宽冠后高度强响应
   *  （涌现系数 ≈1.31）→ 域深降对锚 6.1（persica 收冠 ∥ 域压联动先例同款路径；
   *  **域中值不排序体量语义——涌现面才是体量读数**〔换槽高度响应系数不同，
   *  lagerstroemia slot-3 同款记档〕，体量序由涌现测试锁：slot-5 涌现全槽最高）。
   *  【桂花特有（体量域槽内展开 + 校准轮 1 压高对锚）】 */
  heightDomain: [4.47, 0.36],
  /** 高树 wh 响应低的补偿刻度（mume slot-5 0.72 / cerasifera 0.72 同档先验带）。
   *  **校准轮 1（2026-10-04）**：首版 0.74 涌现 w/h 0.875/0.868 越下沿 → cwr 0.85
   *  （大体量高度强响应端〔涌现系数 ≈1.33〕的宽度补偿——与 heightDomain 压高联动；
   *  轮内二次微调 0.84→0.85：blossom 0.901 贴下沿加边际）。
   *  【桂花特有（实测带先验初值 + 校准轮 1 回调）】 */
  crownWidthRatio: 0.85,
  crownHeightRatio: 0.72,
  scaffoldAttachMin: 0.64,
  /** 簇间距（大体量冠网络散布——密簇保险收，kept 账目带内）。 */
  clusterMinSeparation: 0.5,
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（0.92 起步带）的疏端
 * 个体。**default 卡读向记档**：常绿满冠身份跨槽稳定（密度场承载），疏密差异落冠缘
 * 参差加深 / 内衬透度 / blossom 混布通透感（疏端 = 浓密冠的缝隙读向个体）。组合：
 * canopyDensity 0.82 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.28–0.50）+ clusterMinSeparation ↑
 * （0.52 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.44——多枝
 * 共构开张端）+ 冠幅比微升。
 */
const OSMANTHUS_SLOT6_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：疏端涌现对锚 5.0（涌现系数 ≈0.945）。**校准轮 1（2026-10-04）**：
   *  按实测系数定档（首轮 4.72 → 校准值）。【桂花特有（锚对齐 + 校准轮 1 定档）】 */
  heightDomain: [5.13, 0.36],
  /** 疏端骨架链收缩的补偿刻度（先例同款）。【桂花特有（实测带先验初值）】 */
  crownWidthRatio: 0.72,
  canopyDensity: 0.82,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.28,
  voidRadiusMax: 0.5,
  clusterMinSeparation: 0.52,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.44,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（盛花季最密实浓密
 * 满冠个体——「Dense/Bushy」三源读向端；**香花视觉代理的密基底端**：白点簇层 on
 * 最密绿冠；冠缘参差最小）。组合：canopyDensity 0.96（先例同款预算校准流程带：
 * 结构性上限 36010（模块头）保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+
 * crownCoreStart ↑（0.14）+ coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓
 * （0.20–0.34）+ clusterMinSeparation ↓（0.42 节列密端）+ clusterShellBias ↑
 * （0.50 簇更实）+ 冠幅/冠高比 0.72 / 0.70（团冠体量）+ 领导枝 0.46。
 */
const OSMANTHUS_SLOT7_PROFILE: OsmanthusShapeProfile = {
  ...OSMANTHUS_SLOT0_PROFILE,
  /** 体量域：密端涌现对锚 5.0（涌现系数 ≈0.972；blossom 卡尖低于 default ≈2.5%
   *  → def 目标 5.05 保双卡 ⊂ ±2% 带）。**校准轮 1（2026-10-04）**：按实测系数
   *  定档（首轮 4.90 → 校准值）。【桂花特有（锚对齐 + 校准轮 1 定档）】 */
  heightDomain: [5.04, 0.36],
  /** 密端团冠补偿刻度（先例同款）。【桂花特有（实测带先验初值）】 */
  crownWidthRatio: 0.72,
  crownHeightRatio: 0.7,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.2,
  voidRadiusMax: 0.34,
  /** 簇间距密端（kept 账目带内的密档）。 */
  clusterMinSeparation: 0.42,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.46,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 圆头窄端 / 圆头开展
 * 宽端 / 偏冠 / 小体量 / 大体量 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值
 * 整体组合）；桂花沿工程档幅度轴展开：**冠幅比 w/h [0.9, 1.1] 谱带两端**（slot-1
 * 窄端〔RHS upright 读向〕/ slot-2 开展宽端）/ **圆头变奏**（slot-0 圆头锚点 /
 * slot-1 直立卵圆 / slot-2 扁圆开展）/ **偏冠端**（slot-3）/ **体量档轴两端**
 * （slot-4 小体量 ≈4.0m〔FRPS 3–5m 带下段〕/ slot-5 大体量 ≈6.1m〔NC State 20ft
 * 上沿——上限 6.26 不越 FOC (-10)m 域〕——3–5(–10)m 生产锚域宽的本资产差异轴）/
 * **疏密端**（slot-6/7——密度先验带两端；default 卡常绿满冠身份跨槽稳定〔密度场
 * 承载〕，疏密落冠缘/内衬/blossom 混布通透感）。slot-1…7 以 slot-0 锚点为底的差量
 * 展开定义——**结构计数类字段（trunk/levels radial/segs、childPlan、簇位数〔腋生
 * 节位列拓扑〕、每簇卡候选 K、voidCount、scaffoldCount）与叶卡尺寸/长宽比域（叶
 * 身份）由展开继承逐位恒等**（皮面数恒等 22402 与 rng 消费次数恒等的结构性保证）；
 * barkRelief/腋生花簇卡语言（OSMANTHUS_FLOWER_CLUSTER_CARD）/双卡人口表
 * （OSMANTHUS_CARD_POPULATIONS）/色锚（OSMANTHUS_PRESET_COLOR_ANCHORS）槽间槽外
 * 恒等（种级身份，不随槽展开）；**heightDomain 为连续形态参数（体量轴）——全槽
 * 显式覆写对锚 5.0（slot-4/5 体量档轴 ±1m 展开）**。morphSeed 路由见
 * assets/asset_tree_osmanthus.asset（Step 3a 交付）。
 */
export const OSMANTHUS_SHAPE_PROFILES: OsmanthusShapeProfile[] = [
  OSMANTHUS_SLOT0_PROFILE,
  OSMANTHUS_SLOT1_PROFILE,
  OSMANTHUS_SLOT2_PROFILE,
  OSMANTHUS_SLOT3_PROFILE,
  OSMANTHUS_SLOT4_PROFILE,
  OSMANTHUS_SLOT5_PROFILE,
  OSMANTHUS_SLOT6_PROFILE,
  OSMANTHUS_SLOT7_PROFILE,
];
