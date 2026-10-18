/**
 * runtime/procedural/tree/rhododendron/rhododendronMaterials —— 杜鹃（映山红）
 * （*Rhododendron simsii* Planch.，杜鹃花科 Ericaceae 杜鹃花属 subg. Tsutsusi，
 * asset_shrub_rhododendron）互生单叶卡 / 朵级合瓣漏斗花卡 / 枝干 / 冠卡影
 * 深度材质（T014.7 Step 3b，**灌木族第七成员材质实例·杜鹃花科首例 + 观花子域
 * 第三例 + 春花轴首例**：**合瓣阔漏斗花冠族内首例**〔短管融合环 0.40–0.46·管长
 * ≈ 全长 1/3 + 端部 5 裂展开 + 上部裂片深红斑域 + 蕊环 10 药点外伸弯曲 + 蕾端
 * 色深化——合瓣构型 vs hibiscus 离瓣碟形 / rosa 半重瓣双轮，花型谱第三式〕+
 * **先端短渐尖谱系第四位**〔钝圆 0.62 / 微凹 / 短尖钝头之后 1.32——弱于 rosa
 * 长渐尖 1.55〕+ **睫状细齿最弱载波档**〔「微反卷具细齿」远读全缘的弱表达——
 * ≤0.07×半宽，弱于 euonymus 0.18 一档以上〕+ **枝龄两段门控第七式**〔嫩棕褐毛端
 * ↔ 老灰黄端——vs rosa 三段式少一段红紫〕）。
 *
 * 职责：复制 rosa（主参照——观花子域第二例：朵级真比例花卡 + 四端点色谱 + 双卡
 * default 盛花/foliage 无花路由 + 快颤两档域路由 + 全套 onBeforeCompile 纪律）/
 * pittosporum（归一 v/2.97 窗口 + 缘卷材质面选择记档先例——首版放射簇卡设计
 * 已随 3a 单叶卡契约改写，见合并对账④）/ lagerstroemia
 * （蕊环药点 fringe 先例——环带 + 瓣谷富集 + 谐波恒等式锐化）/ hibiscus（朵级
 * 真比例第一例——谱承接）先例已验收的配方方法（onBeforeCompile 注入工厂全套
 * 纪律：replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk
 * 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按杜鹃自己的 Reference
 * Spec 换装——Spec docs/research/rhododendron-reference.md **1.0**（任务书锚点
 * 1.0，开工前已校验一致；生产一律以「消费摘要」区为准，花冠构型/花色域/叶账目/
 * 幼枝毛被下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离——**合并对账已收口
 *   2026-10-12**：3a 于本 Step 并行期间落地，四处接口常量单源切换 import，见
 *   模块头【合并对账结论】）】
 *   - 四工厂签名：createRhododendronCanopyMaterial(level, preset) /
 *     createRhododendronBarkMaterial(level) / createRhododendronCanopyDepthMaterial
 *     (level) => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildRhododendronMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知 id →
 *     default **盛花绿叶同放身份卡**（春花 4–5 月盛花统计态 + 满丛花被覆读向——
 *     hab2 花覆外冠六至七成；双域全配方：v∈[0,2.97] 互生单叶卡 + v∈[3.0,5.95]
 *     朵级合瓣漏斗花卡〔顶生簇 2–3(–6) 朵的簇内多朵归 3a 多卡顶位挂点——裁定 3；
 *     朵级时相零承诺，蕾端为 hash 统计子域非时相——裁定 2〕）；'foliage' → 无花
 *     绿叶态（**叶域 only 配方——花域分支不编译 = 材质键控兜底**；叶色两卡同源
 *     ——叶域 GLSL 与 default 逐字同源，测试锁）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约，014.1 事故先例纪律；**3a 落地
 *     契约逐位一致**）**：
 *     v∈[0.0, 2.97] = **互生单叶卡**（**3a 契约：卡根〔叶基〕v=0 → 卡尖〔叶尖〕
 *     v=2.97，1 卡 = 1 叶**——「互生单叶小卡 + 枝端簇生读向」裁定 4 的簇生读向
 *     归挂点侧多卡；**u = 卡内横向空间坐标 [0,1]——族级契约〔014.1 修复轮〕；
 *     SDF 消费 s = u − 0.5 叶中脉居中 + v 归一 t = v/2.97 ∈ [0,1] 叶基 → 叶尖
 *     〔顶边 0.03 安全边〕；非周期单叶图案必须卡内坐标，零方案 A 零世界投影
 *     〔rosa 复叶卡同判〕；**卡幅即叶幅——3a 卡宽 = 真叶幅宽 0.03–0.05m、卡
 *     aspect = 真叶长宽比 1.5–2.2 域：叶形物理比例由卡 aspect 承载，SDF 归一
 *     坐标零 ASP 项〔合并对账④消解〕**；逐叶 hash 源 = aLeafRand〔单叶卡逐叶
 *     = 逐卡〕）；v∈[3.0, 5.95] = **朵级合瓣漏斗花卡**（**u =
 *     逐卡相位——花木族花卡契约**；横向重建走**方案 A 平移不变**〔011.6〕：s =
 *     dot(风前 position, normalize(cross(UP, 卡法线)))/花卡宽域中值——朵级离散
 *     卡周期前提成立〔mume/hibiscus/rosa 同判〕）；v ≥ 6.0 = 皮组实心（域 +
 *     rand 双守卫）。[2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **RHODODENDRON_FLOWER_CARD_W_MID（冻结名——几何单源 import 再导出）**：
 *     3a rhododendronGeometry 派生 (FLOWER_CARD_W_MIN 0.035 + 上界 0.06)/2 =
 *     **0.0475**——合并对账①已收口（值逐位一致：本文件首版本地常量同值），
 *     本地常量已删禁双写。花径 3.5–6cm ⊂ 卡宽域近 1:1——**朵级真比例第三
 *     例**（hibiscus 0.85–0.90 / rosa 0.88–0.96 之后 0.88–0.96 卡宽）。花卡各向
 *     同性比 ASP = 1/0.85（家族花卡冻结比）。
 *   - **色锚单源（profile 上游 = RHODODENDRON_PRESET_COLOR_ANCHORS——合并对账②
 *     已收口：本地表已删改 import 再导出〔rosa 先例——profile 数值集胜出 + DAG
 *     上游自洽〕；禁手写十六进制禁双写——全 GLSL/构造色/3a swatch/3c 冠色行
 *     消费面经该表）**：十二键 = 叶暗绿 + 花四端点（鲜红主「映山红」flowerRed /
 *     深红 flowerDark / 玫红 flowerRose / 粉白稀 flowerBlush）+ 蕊环药色端
 *     stamen（暖褐——丝亮/药深双端 GLSL 派生）+ 枝龄两段（twig 嫩棕褐 ↔
 *     oldStem 老灰黄——profile stemMaterial 单源）+ 冠色双键 crownBlossom/
 *     crownFoliage（3c 冠色行消费面，材质 GLSL 零消费）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/皮基部
 *     暗化/花卡横向重建消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建
 *     专用，仅 default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand 契约
 *     字段沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；**花卡
 *     aBend 契约实值**〔卡根低 → 尖高——yedoensis/hibiscus/rosa 花卡先例；皮组
 *     aBend/aLeafRand 恒 0〕）。**树高锚 = 1.50m profile 域中值同源**（×0.66667
 *     ——合并对账③已收口：RHODODENDRON_SLOT0_PROFILE.heightDomain [1.44, 0.12]
 *     域中值直读〔euonymus 锚同步轮同式〕；3c Stage 实测后偏差 >2% 归校准轮同
 *     步回调〔回调位 = RHO_WIND position.y 行 + RHO_LEAF_SHADE 冠基行 + 皮基部
 *     暗化带〕；摆幅 0.021 / 频率 1.33 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid/Low 版 ∥ 花卡 SIMPLE 三档同体〔影 pass 不吃瓣级账〕∥ 皮实心；
 *     v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡共享
 *     一份，koe「深度色无关」先例同款）。**深度片元不挂噪声库**（SDF 字符串零
 *     facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【朵级合瓣漏斗花卡 SDF——族内首例合瓣构型（rosa 朵位点阵复制 + 合瓣改写 +
 *   lagerstroemia 蕊环先例改写；限定文件内最小扩展）】
 *   结构 = **朵位点阵 + 合瓣漏斗五裂场**两层平移不变 SDF（花路径纯 ALU 零噪声
 *   零 atan）：
 *   ① 横向重建 rhoFSpread（方案 A——朵级离散卡周期前提成立）：s = dot(风前
 *      position, 卡水平轴)/0.0475（卡水平轴 = normalize(cross(UP, 卡法线))——
 *      卡法线与 UP 非共线为 3a 卡姿态前提；±号对 |s| 结构无关；归一分母单源 =
 *      RHODODENDRON_FLOWER_CARD_W_MID）。表面/深度两材质同名同值。
 *   ② 朵位点阵（rosa/hibiscus/mume 点阵复制 + 参数域去相关）：行距 0.91–0.96 +
 *      行内点距 0.94–1.02 + 行错位逐行 hash → 1×1 卡窗期望 ≈1 朵（**朵级真比例
 *      约束——3.5–6cm 大花卡窗单朵**；「顶生簇 2–3(–6) 朵」簇内多朵归 3a 多卡
 *      顶位挂点——裁定 3，缺口候选⑥记档）；95% 点有花（缺席 = 花间空隙）。
 *   ③ **合瓣漏斗五裂场（朵级直接驱动 alpha）——族内首例合瓣构型**：
 *      **5 裂展开场 cos5θ 复数幂 z→z²→z⁴→z⁵ 正确链**（Re(z⁵)/|z|⁵——
 *      viburnum/micromalus 修正链；**禁 pittosporum pitFRe5 的 Re(z³) 缺陷式**）
 *      + **管部收缩 = 合瓣融合环 kF 0.40–0.46**（瓣间谷止于融合带——短管管长
 *      ≈ 全长 1/3、口径 ≫ 管径的照片比例的径向域下限；**vs hibiscus 离瓣谷
 *      0.48 / rosa 双轮谷 0.50——合瓣谷更浅端**）+ **端部 5 裂展开倒卵裂片**
 *      （pow0.60 端圆平展——「裂片倒卵形」FOC 直句；峰 0.94 Rb）+ 喉部管口
 *      深化折入 tint（漏斗内阴影——r/Rb < 0.28 带 ×0.45）。
 *   ④ **蕊环 10 药点角向列（外伸弯曲读向——「雄蕊 10，约与花冠等长或外伸、
 *      外弯」FOC 直句）**：环带 r/Rb ∈ [0.16, 0.64] + **瓣间谷富集**（0.35 +
 *      0.65·(1−Pet)——自喉口穿出无瓣遮挡位，lagerstroemia 蕊环先例改写）+
 *      **cos10θ 谐波自 cos5θ 恒等式 8P²−8P+1 导出 pow3 锐化**（10 点环，零第
 *      二套复乘——lagerstroemia 18θ 药点先例的 10 药点版）；丝淡红白 → 药深
 *      红点（照片判读 Inferred 工程档）。**可辨中档**（lagerstroemia 蕊显性档
 *      与 mume 亚像素档之间）。
 *   ⑤ **上部裂片深红斑域（"with dark red flecks on upper lobes" FOC 直句——
 *      朵级 3.5–6cm @3m ≈40–70px 斑点域可辨档）**：**角向上一扇区**（卡上向
 *      半域 pow(bp.y/d, 2)——卡姿态前提：花卡上向 ≈ 世界上向，3a 挂点姿态契约
 *      项，缺口候选②记档）+ **径向中带门控**（r/Rb ∈ [0.54, 0.78] 核带）+
 *      裂片域 pow(Pet, 0.5)（斑在裂片不在谷）；斑点 = 色层 grid hash speckle
 *      （~2mm 网格点列 step(0.62) 锐点 + 斑域底微暗 0.30——双层：speckle 可辨
 *      + 底深化中距残读）。
 *   ⑥ **蕾端色深化（蕾→开 hash 子域）**：14% 蕾（budOn hash）——蕾盘半径
 *      0.34–0.40 Rb 圆盘 alpha + 色深化 ×(0.72, 0.60, 0.62) 0.85（盛花统计态
 *      的蕾端在读向，非时相承诺——裁定 2；lagerstroemia 蕾子域先例）。
 *   ⑦ **花色统计谱四端点（红主读向「映山红」）**：鲜红主 #d0342c ≈66% / 深红
 *      #8c1f26 ≈17% / 玫红 #cf5069 ≈15% / 粉白稀 #f2dade ≈1.5%（"rose, bright
 *      to dark red, or white to rose-pink" FOC 花色域——var. simsii 主域 bright
 *      to dark red + 照片实测珊瑚红-玫红段）；朵谱位 = 卡级偏置（vLeafRand 同
 *      卡窗聚邻）+ 朵级 hash 混合变奏 → 四端点三段 smoothstep mix 链（粉白↔
 *      玫红 ↔ 鲜红↔深红）。
 *   ⑧ **纸质瓣感延续（paper-like）**：瓣缘轻透亮带（rdl 0.80–0.98 微亮 +0.06）
 *      + 微皱 ripple（cos10θ ±0.06——谐波恒等式零第二套复乘）+ 瓣谷微暗 0.86
 *      + roughness 0.66 纸质微哑 + 透射 0.20 纸质瓣带独立值（hibiscus/rosa
 *      纸质瓣谱位延续）。花萼绿筒/花梗带不建（花梗 0.8cm 亚像素 + 无色直句——
 *      挂点读向归 3a，缺口候选⑦）。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.88 + **盘级深喉**〔红盘深喉中距
 *      色征〕+ **盘级上域深化**〔上瓣斑中距残读——FOC 直句身份项的盘级保留〕
 *      + 谱位统计——裂片场/蕊环/药点/speckle 随档去〔影 pass 同判〕）。
 *
 * 【互生单叶卡 SDF——椭圆-倒披针包络 + 短渐尖第四位（3a 单叶卡契约——rosa
 *   复叶卡归一窗口法 + euonymus 单叶帧包络的合流改写）】
 *   - **单叶卡（1 卡 = 1 叶——3a 裁定 4 契约）**：卡根 = 叶基 v=0 → 卡尖 =
 *     叶尖 v=2.97，t = v/2.97 归一〔顶边 0.03 安全边〕；s = u − 0.5 叶中脉
 *     居中（|s| 对称单叶）；逐叶 hash = aLeafRand（单叶卡逐叶 = 逐卡）。
 *   - **卡幅即叶幅**：峰半宽 0.46–0.49 近满卡宽（峰位叶幅 ≈ 0.92–0.98 卡宽）；
 *     叶形物理比例由 3a 卡 aspect（leafAspect 域 1.5–2.2）承载——SDF 归一坐标
 *     零 ASP 项〔合并对账④消解记档〕；叶柄 2–6mm 亚像素不建（附着点归挂点）。
 *   - 单叶包络：**椭圆-倒披针**（峰位指数 1.06–1.36——峰 v 0.52–0.60 最宽
 *     处中位偏上〔「卵形、卵状椭圆形至倒披针形」〕）+ **楔形基指数 0.90–0.78**
 *     （「基部楔形」）+ **先端短渐尖 apex 1.32**（「先端短渐尖」——**谱系第四
 *     位**：euonymus 钝圆 0.62 / pittosporum 微凹 / mume 短尖钝头之后、rosa
 *     长渐尖 1.55 之前）。
 *   - **睫状细齿最弱载波档（High only）**：「叶缘微反卷，具细齿」FOC 直句——
 *     远读全缘（百科转引「全缘」分歧 + 照片双问分歧不承重——Spec 疑点 2）的
 *     **弱表达档**：载波 45.87 ≈ 2π·7.3（7.3 齿/侧——族齿载波不撞号〔rosa
 *     68.49 / micromalus 65.97 / euonymus 34.56 / hibiscus 42.73 等〕）pow1.8
 *     钝细 + **峰幅 ≤0.07×半宽**（睫状极弱——euonymus 0.18 / rosa 0.13 / 本例
 *     0.07 三级最弱端）+ 两端渐隐门控。**Mid/Low 去载波**（亚像素非身份承重
 *     ——pittosporum 全缘锁同位判例）。
 *   - **微反卷缘暗带（High only 色层）**：lw ∈ [0.82, 0.97] 缘带 ×0.35 暗化
 *     （缘背卷厚度阴影读向——pittosporum 缘卷材质面选择同款记档）。
 *   - **两面糙伏毛哑光质感（近景弱表达位）**：**下面色浅灰绿弱档**（「下面较
 *     密」毛被——背面 ×(1.09, 1.11, 1.05) 淡化 tint + 背面糙度 +0.08 哑光差，
 *     全档保留直句承重）+ 中脉弱亮带 0.16（**侧脉不显 absence**——杜鹃叶脉不明
 *     显，弱于 rosa 羽状脉一档）+ roughness **0.58 糙伏毛哑光端**（革质光亮带
 *     0.44–0.48 < 0.58——「革质-纸质中间档 + 两面糙伏毛」哑光上抬独立值）。
 *   - Mid = **去睫状版**（包络/短渐尖保留——去细节不改形）；Low = **椭圆
 *     版**（包络退化 hw·sin(πt)——远距单叶剪影；近满卡宽与 High 逐字同源）。
 *
 * 【皮语言不立号第八例维持（裁定 6 老枝纵裂 Single-source 不进核心面）——枝龄
 *   v 域门控第七式·两段】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第七消费者——vs rosa 三段式
 *     少一段红紫）**：v∈[6.0,6.5) 老灰黄 ↔ v∈[6.5,6.97] 嫩棕褐，smoothstep
 *     (6.42, 6.58) 中带过渡；3a 冻结编码 v = 6.0 + ageNorm·0.97（老 0 → 嫩 1）。
 *     色端：老灰黄 #93876c（「老枝灰黄色」Single-source [5]——域记档不进核心
 *     参数面，色锚进表为两段门控完整性）/ 嫩棕褐 #96603a（「密被亮棕褐色扁平
 *     糙伏毛」三源一致）。
 *   - **幼枝毛被细纹理不建**（扁平糙伏毛亚像素——多干密丛皮面近距可见度低
 *     euonymus 先例；roughness 0.68 毛面哑光端承载）+ **零纵裂/皮孔/剥落**
 *     （纵裂 Single-source 不编造——absence 锁）；平滑低纹理微变 ±4% + 基部
 *     弱暗化（多干近地 0.10–0.60m 带 ×0.35——1.50m 锚等比，High）；苔藓/地衣
 *     不做。
 *
 * 【风动两层——1.5m 灌木档 + 花卡快颤档（uv.y 阈值 3.0 域路由两档；花卡 aBend
 *   契约实值——hibiscus/rosa 花卡先例）】整丛缓摆 ~0.21Hz / 顶梢 ~2.1cm（**1.5m
 *   灌木档**：细枝密丛中杠杆——摆幅 0.021〔rosa 同档同值：小体量 0.020 < 0.021
 *   < 中大 0.024——「分枝多而纤细」不开新值记档〕；频率 1.33；aSeed 个体相位，
 *   hash 常数 117.373/91.119 与先例相位流去相关）+ 卡级快颤两档域路由：**花卡
 *   = 高频低幅快颤档 17–25 rad/s × ≤3.0mm**（纸质漏斗瓣——hibiscus/rosa 花卡
 *   先例语义 + aBend 契约实值）∥ **单叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm**
 *   （0.03–0.05m 互生单叶小卡惯量档——euonymus 小叶卡同档同值）；皮组 aBend
 *   恒 0 恒静。**树高锚 1.50m profile 域中值同源**（×0.66667——合并对账③）。
 *   风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级合瓣漏斗五裂场（位点阵 + cos5θ 正确链 +
 *     融合环 0.40–0.46 + 倒卵裂片 + 蕊环 10 药点 + 上瓣深红斑域 + 四端点谱红
 *     主导 + 纸质微皱）+ Mid/Low 花域 SIMPLE（盘级 + 盘级深喉 + 盘级上域深化
 *     + 谱位统计）；叶域 High = 枝端簇全形（扇区簇 + 椭圆-倒披针包络 + 短渐尖
 *     + 睫状细齿 + 中脉/反卷缘 + 叶团）/ Mid = 去睫状版 + 去脉/缘/叶团（透射
 *     High/Mid 保留）/ Low = 椭圆版 + 去透射，片元零噪声。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶身份跨卡恒定——两卡叶色
 *     同源冻结）；花域分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 基部弱暗化；Mid = 平滑微变 + 两段
 *     分置（暗化随档去——中距身份 = 枝龄两段色分置）；Low = 色调均值化 + 两段
 *     分置（远距剪影项三档保留——冠缘棕褐嫩枝 vs 灰黄老干），零噪声采样。
 *   - depth：单叶卡 SDF 档内同步（High = 全形 / Mid = 去睫状版 / Low = 椭圆版）
 *     + 花卡 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001)
 *     mix + v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；不随 preset
 *     分叉。
 *   - customProgramCacheKey：'rhododendron:canopy'[:level][:preset] /
 *     'rhododendron:bark'[:level] / 'rhododendron:canopy-depth'[:level]
 *     （canopy 6 键 × '+dither' 后缀 + bark 3 键 +dither + depth 3 键裸 =
 *     12 键全异；rhododendron 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     单叶卡 SDF（包络 pow×2 + 睫状载波 pow + 逐叶 hash ≈ 2.5×）+
 *     色合成（变奏/中脉/反卷缘/两面差/透射）≈ 2× ≈ **8×**（单叶卡轻路径——
 *     叶形比例由卡 aspect 承载的契约红利）；花路径 = 朵位点阵 ≈ 1.5× + 合瓣漏斗场（z²/z⁴ 复乘 + pow×2
 *     + 蕊环/斑域 ALU ≈ 2.5×）+ 色合成（四端点 + speckle grid hash + 蕊环 +
 *     蕾 ≈ 2×）≈ **6×** → 取 **8×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 ALU ≈ 1× ≈ **4×** /
 *     Low ≈ 1×；
 *   - 深度片元 = 单叶卡 SDF + 花盘级 纯 ALU ≈ **5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零 atan**
 *     （复数幂五裂场免 atan + 单叶卡 |s| 对称包络免极坐标——3a 单叶卡契约红利）。
 *
 * 【镜像偏离记档（vs rosa/pittosporum/lagerstroemia/hibiscus 复制源——简报
 *   明示项，非契约破例）】
 *   ① vs pittosporum：**单叶卡全缘锁 + 睫状最弱载波**（本种 FOC「具细齿」直句
 *      apex 1.32**（vs 微凹先端——先端谱系差分位）+ **睫状细齿最弱载波**
 *      （45.87 pow1.8 ≤0.07×半宽——vs pittosporum 全缘零齿 absence 锁：本种
 *      FOC「具细齿」直句 + 微反卷弱表达，远档仍全缘）。
 *   ② vs rosa 花卡：**合瓣单轮五裂**（融合环 kF 0.40–0.46 谷止于融合带——vs
 *      半重瓣双轮 + 蕊心残存）+ **蕊环 10 药点环带**（vs 蕊心残存黄蕊群——
 *      雄蕊 10 环列外伸 vs 月季蕊群聚心）+ **上瓣深红斑域**（角向扇区 + 径向
 *      中带 + speckle——rosa 无斑 absence 的反转位）+ **蕾端 hash 子域**
 *      （vs rosa 蕾态不建——本种盛花统计态含蕾读向，ler 判例 lagerstroemia
 *      承接）+ 蕊色换装（丝淡红白/药深红——vs rosa 蕊黄：杜鹃花科蕊非黄，照
 *      片判读 Inferred）；色谱换装鲜红主（vs rosa 红带 54% → 66%——「bright
 *      red」主读向更强）；真比例带同 0.88–0.96 卡宽。
 *   ③ vs hibiscus 花卡：**合瓣漏斗**（融合环 + 喉部深化——vs 离瓣碟形喇叭）
 *      + **上瓣斑 + 蕊环**（vs 蕊柱合生成柱 + 瓣基洋红眼——absence 反转：本
 *      种无瓣基眼直句、有上瓣斑直句）。
 *   ④ vs lagerstroemia 蕊环：**10 药点**（cos10θ 恒等式自 cos5θ——vs 18θ
 *      z¹²×z⁶ 第二套复乘：本种 5 裂场谐波直读 10 点，零额外复乘）+ 环带
 *      [0.16, 0.64]（vs [0.24, 0.98] 越瓣谷——本种蕊约与冠等长不超瓣缘）。
 *   ⑤ 皮：**两段第七式**（嫩棕褐 ↔ 老灰黄——vs rosa 三段式少一段红紫；色端
 *      换装暖棕褐/灰黄）+ roughness 0.68 毛面哑光端（幼枝密被毛承载——vs
 *      rosa 0.66 Unknown 档）。
 *   ⑥ preset 角色同 rosa（default = 盛花双域身份卡 / foliage = 叶域 only——
 *      卡序反转惯例第三例纯消费）。
 *
 * 【合并对账结论（2026-10-12 收口——3a 于本 Step 并行期间落地，3b 消费面即时
 *   切换 import；rosa 合并对账同构）】
 *   ① **花卡宽已收口**：几何单源 import（0.0475 值逐位一致——本地首版常量同值
 *      即换 import，零数值漂移）；
 *   ② **色锚已收口**：profile 数值集胜出（十二键——本文件首版十键本地表废弃；
 *      键名差量：flowerPink→flowerBlush、蕊锚语义改「暖褐药色端」〔丝亮/药深
 *      双端改 GLSL 派生〕、twig/oldStem 由 profile stemMaterial 单源再导出）；
 *   ③ **树高锚已收口**：profile slot-0 heightDomain [1.44, 0.12] 域中值 1.50
 *      直读（本文件首版 1.75 假设值废弃——profile 胜出；摆幅随之归 1.5m 档
 *      0.021〔绝对量带档回调〕；冠基带 0.24m / 皮基部暗化带 0.10–0.60m 随锚
 *      等比回调）；
 *   ④ **叶簇卡 ASP 已消解**：3a 单叶卡契约（1 卡 = 1 叶、卡幅即叶幅、卡 aspect
 *      = 真叶长宽比 1.5–2.2）下 SDF 归一坐标零 ASP 项——本文件首版「放射簇卡
 *      +ASP 1.10」设计随 3a 契约改写为单叶卡（对账即改写记档：叶 SDF 结构重写
 *      非数值回调，偏离记档①同步改写）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 单叶卡包络形状为归一坐标固定帧（叶形物理比例随 3a 卡 aspect 域 1.5–2.2
 *      变化——SDF 侧零逐卡 aspect 通道，真叶 1.5–5 × 0.5–3cm 全谱带由卡幅域
 *      承载；极窄倒披针端〔aspect > 2.2〕域外记档）；
 *   ② 花卡上向 ≈ 世界上向的卡姿态前提（上瓣斑扇区的世界读向——3a 花卡挂点
 *      姿态契约项）；
 *   ③ 睫状细齿 0.07×半宽为亚像素弱表达（近景暗示档——Step 4 判读不可辨即
 *      维持，可辨即校准轮上调一档）；
 *   ④ 花萼 5 深裂绿筒/花梗毛带不建（0.8cm 花梗亚像素 + 萼无色直句——挂点
 *      读向归 3a）；
 *   ⑤ 蕊环药色端 hex 无权威源（profile #a06a4e 暖褐工程端——定性 Verified
 *      照片双问；丝亮/药深双端 GLSL 派生比例 1.26/0.78 为工程档）——Step 4
 *      视觉复核候选；
 *   ⑥ 「顶生簇 2–3(–6) 朵」簇内多朵表达归几何侧（朵级真比例卡窗单朵——
 *      3a 多卡顶位挂点）；
 *   ⑦ 粉白稀端谱位频率 ≈1.5%（统计假设——族门视觉复核候选）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN 双行——3c 接线
 *   default=盛花红主混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   RHODODENDRON_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { RHODODENDRON_FLOWER_CARD_W_MID } from './rhododendronGeometry';
import {
  RHODODENDRON_PRESET_COLOR_ANCHORS,
  RHODODENDRON_SLOT0_PROFILE,
  type RhododendronPresetColorAnchors,
} from './rhododendronShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`rhododendron 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（合并对账已收口 2026-10-12——3a 落地后单源全部切换 import：
//    ① 花卡宽 = 几何单源；② 色锚 = profile 单源胜出；③ 树高锚 = profile 域中值
//    直读；④ 叶簇卡 ASP 消解——3a 单叶卡契约下包络归一坐标零 ASP 项）──────────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * rhododendronGeometry 派生 (FLOWER_CARD_W_MIN 0.035 + 上界 0.06)/2 = 0.0475——
 * 合并对账①已收口：值逐位一致〔本文件首版本地常量同值〕，本地常量已删禁双写。
 * 朵级真比例第三例直绘：花径 ≈ 0.88–0.96 卡宽〔hibiscus 0.85–0.90 / rosa
 * 0.88–0.96 谱承接〕）。
 */
export { RHODODENDRON_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（T014.10R Step 3b-2 单朵卡心锚定）：(3.0 + 5.95) / 2 = 4.475——朵位
 *  锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值不动**——域路由判定 v ≥ 3 依赖，
 *  族冻结契约；gardenia GARD_FLOWER_V_CENTER 同值直搬）。旧 RHO_FLOWER_ASP =
 *  1/0.85 常量随位点阵废止移除（gardenia/rosa 同判）。 */
const RHO_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位）：名义 1/2.95 ≈ 0.33898（v 跨度 2.95 ↔
 *  名义卡长 1×W_MID——名义常量 + 公差记档口径。旧位点阵 ASP = 1/0.85 折算隐含
 *  1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽——错配 ~3.4× 即 Step 1 仲裁确证的
 *  squeeze 根因〔gardenia/rosa 同值直搬〕） */
const RHO_FLOWER_V_TO_S = 1 / 2.95;

/** 树高锚（风动摆幅归一 / 冠基带参考）：**1.50m profile 域中值同源直读**
 *  （RHODODENDRON_SLOT0_PROFILE.heightDomain [1.44, 0.12] → 1.50——合并对账③已
 *  收口：本文件首版 1.75 假设值废弃，profile 胜出〔euonymus 锚同步轮同式——域
 *  中值直读无独立锚值〕；3c 实测后偏差 >2% 归校准轮同步回调〔回调位 =
 *  RHO_WIND position.y 行 + RHO_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅
 *  0.021 / 频率 1.33 为绝对物理量不随锚联动） */
const RHODODENDRON_TREE_HEIGHT = RHODODENDRON_SLOT0_PROFILE.heightDomain[0] + RHODODENDRON_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（**profile 上游 = RHODODENDRON_PRESET_COLOR_ANCHORS**——合并对账②
//    已收口：本地表已删改 import 再导出〔rosa 先例——profile 数值集胜出 + DAG
//    上游自洽〕；谱四端点〔flowerBlush 粉白稀端〕+ 蕊环药色端 + 叶绿 + 枝龄两段
//    〔twig/oldStem〕+ 冠色双键；GLSL 绝对赋值 / 构造色 / 3a swatch / 3c 冠色行
//    全部经该表）──────────────────────────────────────────────────────────────────

export { RHODODENDRON_PRESET_COLOR_ANCHORS };
export type { RhododendronPresetColorAnchors };

/** 叶卡基色：上面暗绿 #335c46（leaf——default/foliage 两卡同源；两面糙伏毛哑光暗绿） */
export const RHODODENDRON_LEAF_CARD_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.leaf;
/** 花鲜红端 #d0342a（flowerRed——谱鲜红主端 + default 主读向「映山红」） */
export const RHODODENDRON_FLOWER_RED_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.flowerRed;
/** 花深红端 #9c1f2e（flowerDark——谱深端 + 上瓣斑 speckle + 蕾端深化） */
export const RHODODENDRON_FLOWER_DARK_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.flowerDark;
/** 花玫红端 #c75b78（flowerRose——谱玫红端） */
export const RHODODENDRON_FLOWER_ROSE_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.flowerRose;
/** 花粉白稀端 #f2dee3（flowerBlush——谱粉白稀端〔profile 键名 flowerBlush〕） */
export const RHODODENDRON_FLOWER_BLUSH_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.flowerBlush;
/** 蕊环药色端 #a06a4e（stamen——暖褐药色端；丝亮端/药深端经 GLSL 派生） */
export const RHODODENDRON_STAMEN_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.stamen;
/** 嫩枝棕褐 #7a5138（twig——枝龄两段嫩端 + profile stemMaterial 单源） */
export const RHODODENDRON_TWIG_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰黄 #857a58（oldStem——两段老端 + bark 基色记账位 + profile stemMaterial 单源） */
export const RHODODENDRON_OLD_STEM_COLOR = RHODODENDRON_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容分源〕——本类型 = 材质侧路由面） */
export type RhododendronMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(RHODODENDRON_LEAF_CARD_COLOR);
const flowerRedLinear = new THREE.Color(RHODODENDRON_FLOWER_RED_COLOR);
const flowerDarkLinear = new THREE.Color(RHODODENDRON_FLOWER_DARK_COLOR);
const flowerRoseLinear = new THREE.Color(RHODODENDRON_FLOWER_ROSE_COLOR);
const flowerBlushLinear = new THREE.Color(RHODODENDRON_FLOWER_BLUSH_COLOR);
const stamenLinear = new THREE.Color(RHODODENDRON_STAMEN_COLOR);
const twigLinear = new THREE.Color(RHODODENDRON_TWIG_COLOR);
const oldStemLinear = new THREE.Color(RHODODENDRON_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 1.5m 灌木档（aSeed 个体相位——细枝密丛中杠杆）+
 * 卡级快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡高频低幅
 * 快颤（纸质漏斗瓣——hibiscus/rosa 花卡先例语义 + aBend 契约实值）/ 单叶卡中频
 * 中幅（0.03–0.05m 小叶卡惯量档）。公式方法沿先例验收配方；数值记档：hash
 * 常数 117.373/91.119（与先例相位流去相关）+ 树高锚 **1.50m profile 域中值
 * 同源**（×0.66667——合并对账③已收口：slot-0 heightDomain [1.44, 0.12] 中值
 * 直读〔euonymus 锚同步轮同式〕；摆幅 0.021 / 频率 1.33 为绝对物理量不随锚
 * 联动——0.021 = 1.5m 丛高档〔rosa 同档同值；细枝密丛「分枝多而纤细」取同档
 * 不另开值〕）。
 */
const RHO_WIND = /* glsl */ `
// rhododendron wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float rhoWindPhase = fract(sin(aSeed * 117.373 + 6.7) * 43758.5453);
float rhoWindH = clamp(position.y * ${fmt(1 / RHODODENDRON_TREE_HEIGHT)}, 0.0, 1.0); // /1.50m profile 域中值同源锚（slot-0 heightDomain 直读——合并对账③；3c 实测偏差 >2% 归校准轮）
float rhoSway = rhoWindH * rhoWindH * 0.021 * sin(uTime * 1.33 + rhoWindPhase * 6.28318 + rhoWindH * 1.4); // 摆幅 0.021 灌木 1.5m 档（rosa 同档同值——细枝密丛不开新值：小体量 0.020 < 0.021 < 中大 0.024）/ 频率 1.33（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡高频低幅快颤（纸质漏斗瓣 17–25 rad/s × ≤3.0mm——hibiscus/rosa 花卡先例 + aBend 契约实值）/ 单叶卡中频中幅（0.03–0.05m 互生单叶小卡惯量 12–17 rad/s × ≤4.6mm——euonymus 小叶卡同档）
float rhoIsFlower = step(3.0, uv.y);
float rhoFlutterPhase = fract(sin((aSeed + aLeafRand) * 91.119 + 7.9) * 43758.5453);
float rhoFlutterAmp = mix(0.0046, 0.0030, rhoIsFlower); // 中频中幅 ≤4.6mm（互生单叶小卡）/ 高频低幅 ≤3.0mm（纸质漏斗花卡）
float rhoFlutterW = mix(12.0 + 5.0 * rhoFlutterPhase, 17.0 + 8.0 * rhoFlutterPhase, rhoIsFlower); // 12–17 / 17–25 rad/s 两档
float rhoFlutter = aBend * rhoFlutterAmp * sin(uTime * rhoFlutterW + rhoFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (rhoSway + rhoFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(rhoSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * rhoFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const RHO_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 互生单叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 杜鹃互生单叶卡覆盖率·High 全形（单叶卡 uv——**3a 冻结契约：v∈[0.0,2.97] 单叶
 * 卡域，卡根〔叶基〕v=0 → 卡尖〔叶尖〕v=2.97，1 卡 = 1 叶**〔「互生单叶卡
 * （1 卡 = 叶量质量单元——枝端簇生叶列节位合并抽象）」3a 裁定 4——枝端簇生读向
 * 由挂点侧多卡承载〕；**u = 卡内横向空间坐标 [0,1]（s = u − 0.5 叶中脉居中——
 * 014.1 修复轮族契约，非周期单叶图案必须卡内坐标，零方案 A 零世界投影〔rosa
 * 复叶卡同判〕**；逐叶 hash 源 = **aLeafRand**〔单叶卡逐叶 = 逐卡〕）：单叶
 * 包络 = **椭圆-倒披针**（峰位指数 1.06–1.36 最宽处中位偏上）+ 楔形基 0.90–0.78
 * + **先端短渐尖 apex 1.32**（谱系第四位——弱于 rosa 长渐尖 1.55）+ 峰半宽
 * 0.46–0.49 近满卡宽（**卡幅即叶幅——3a 卡宽 = 真叶幅宽 0.03–0.05m、卡 aspect
 * = 真叶长宽比 1.5–2.2 域：叶形物理比例由卡 aspect 承载，SDF 归一坐标零 ASP
 * 项——合并对账④消解记档**）+ **睫状细齿最弱载波**（45.87 ≈ 2π·7.3 pow1.8
 * ≤0.07×半宽——「微反卷具细齿」远读全缘弱表达档）。**零 facVnoise 引用是深度
 * 材质不挂噪声库的前提**（引入即深度编译暴雷——保护性约束）；返回近似符号距离
 * 的覆盖率坡（edge/0.016——小卡 AA 口径）。out 参三通道无条件覆写（X4000
 * 口径——深度调用以哑元接收）。
 */
const RHO_LEAF_SDF = /* glsl */ `
float rhoLeafAlpha(vec2 rhoUv, float rhoR, out float rhoLw, out float rhoLv, out float rhoLh) {
  rhoLw = 0.0; rhoLv = 0.5; rhoLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float rhoS = rhoUv.x - 0.5; // 卡内横向空间坐标（叶中脉居中——族级契约 u−0.5；互生单叶左右对称 |s| 消费）
  float rhoT = clamp(rhoUv.y / 2.97, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖（卡根 = 叶基 / 卡尖 = 叶尖——3a 单叶卡冻结契约；顶边 0.03 安全边）
  float rhoH = fract(sin(rhoR * 87.3 + 27.7) * 43758.5453); // 逐叶（= 逐卡）hash——inline sin-hash 非噪声库（单叶卡：aLeafRand 即逐叶变奏源）
  // 椭圆-倒披针包络（峰半宽近满卡宽——卡幅即叶幅；叶形物理比例由 3a 卡 aspect〔leafAspect 域 1.5–2.2〕承载）
  float rhoPw = mix(1.06, 1.36, fract(rhoH * 6.17)); // 峰位指数（峰 v 0.52–0.60——「卵形、卵状椭圆形至倒披针形」最宽处中位偏上）
  float rhoEb = mix(0.90, 0.78, fract(rhoH * 8.37)); // 基指数 0.90–0.78（「基部楔形」——楔基收窄；sin^eb 单调性下全域高于 euonymus 阔楔-圆基 0.86–0.66 楔端）
  float rhoHw = 0.46 + 0.03 * fract(rhoH * 4.31); // 峰半宽 0.46–0.49（AA 余量近满卡宽——峰位叶幅 ≈ 0.92–0.98 卡宽）
  float rhoEnv = rhoHw * pow(sin(3.14159 * pow(rhoT, rhoPw)), mix(rhoEb, 1.32, smoothstep(0.30, 0.94, rhoT))); // 包络：楔形基 → 短渐尖先端（apex 1.32 谱系第四位〔钝圆 0.62/微凹/短尖钝头之后〕——弱于 rosa 长渐尖 1.55）
  // 睫状细齿弱载波（「叶缘微反卷，具细齿」FOC 直句——远读全缘的弱表达档）：45.87 ≈ 2π·7.3（7.3 齿/侧——族齿载波不撞号）pow1.8 钝细 + 峰幅 ≤0.07×半宽（睫状极弱——euonymus 0.18 / rosa 0.13 / 本例 0.07 三级最弱端）+ 两端渐隐门控
  float rhoTph = fract(rhoH * 2.11);
  float rhoTooth = pow(0.5 + 0.5 * cos(rhoT * 45.87 - rhoTph * 6.28318), 1.8);
  float rhoGate = smoothstep(0.12, 0.30, rhoT) * (1.0 - smoothstep(0.84, 0.95, rhoT)); // 齿布两端渐隐（基部近全缘 + 先端渐尖近全缘）
  float rhoSerr = (rhoTooth - 0.5) * rhoHw * 0.14 * rhoGate; // 峰幅 ≤0.07×半宽（0.14 系数半幅）
  float rhoEdge = rhoEnv + rhoSerr - abs(rhoS); // 单叶轮廓（|s| 对称——中脉居中）
  rhoLw = clamp(abs(rhoS) / max(rhoEnv, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉/缘带色层消费；按包络归一）
  rhoLv = rhoT; // 叶内纵向（中脉渐隐消费）
  rhoLh = rhoH; // 逐叶 hash（变奏色层消费）
  return clamp(rhoEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽 0.016——单叶小卡 AA 口径
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**去睫状版**：细齿亚像素非身份承重中距
 * 即去〔pittosporum 全缘锁同位判例〕；包络/短渐尖与 High 逐字同源——档间叶形
 * 身份一致的去细节不改形原则）。与 High 同函数名同签名，深度材质按档取用。零
 * facVnoise（深度同源前提）。
 */
const RHO_LEAF_SDF_MID = /* glsl */ `
float rhoLeafAlpha(vec2 rhoUv, float rhoR, out float rhoLw, out float rhoLv, out float rhoLh) {
  rhoLw = 0.0; rhoLv = 0.5; rhoLh = 0.0;
  float rhoS = rhoUv.x - 0.5;
  float rhoT = clamp(rhoUv.y / 2.97, 0.001, 0.999);
  float rhoH = fract(sin(rhoR * 87.3 + 27.7) * 43758.5453);
  float rhoPw = mix(1.06, 1.36, fract(rhoH * 6.17));
  float rhoEb = mix(0.90, 0.78, fract(rhoH * 8.37));
  float rhoHw = 0.46 + 0.03 * fract(rhoH * 4.31);
  float rhoEnv = rhoHw * pow(sin(3.14159 * pow(rhoT, rhoPw)), mix(rhoEb, 1.32, smoothstep(0.30, 0.94, rhoT))); // 包络塑形保留（峰位/短渐尖——中距单叶剪影）
  float rhoEdge = rhoEnv - abs(rhoS); // 去睫状载波（亚像素弱表达非身份承重）
  rhoLw = clamp(abs(rhoS) / max(rhoEnv, 0.0001), 0.0, 1.5);
  rhoLv = rhoT;
  rhoLh = rhoH;
  return clamp(rhoEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**椭圆版**：远距「单叶形不可辨」Spec §7
 * 牺牲顺序——去峰位/短渐尖塑形两级细化（包络退化 hw·sin(πv) 椭圆）+ 去睫状，
 * 逐叶 hash/近满卡宽与 High 逐字同源——去细节不改形；片元零噪声先天成立）。
 */
const RHO_LEAF_SDF_LOW = /* glsl */ `
float rhoLeafAlpha(vec2 rhoUv, float rhoR, out float rhoLw, out float rhoLv, out float rhoLh) {
  rhoLw = 0.0; rhoLv = 0.5; rhoLh = 0.0;
  float rhoS = rhoUv.x - 0.5;
  float rhoT = clamp(rhoUv.y / 2.97, 0.001, 0.999);
  float rhoH = fract(sin(rhoR * 87.3 + 27.7) * 43758.5453); // 逐叶 hash（与 High 逐字同源——变奏通道保留）
  float rhoHw = 0.46 + 0.03 * fract(rhoH * 4.31);
  float rhoEnv = rhoHw * sin(3.14159 * rhoT); // 椭圆包络（去峰位/短渐尖塑形——远距单叶剪影）
  float rhoEdge = rhoEnv - abs(rhoS);
  rhoLw = clamp(abs(rhoS) / max(rhoEnv, 0.0001), 0.0, 1.5);
  rhoLv = rhoT;
  rhoLh = rhoH;
  return clamp(rhoEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 朵级合瓣漏斗花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────

/**
 * 花卡结构核心（**T014.10R Step 3b-2：单朵卡心锚定**——gardenia Step 2 首例的
 * 观花族铺开，原「方案 A 平移不变位点阵」废止。Step 1 仲裁确证：花几何发射单朵
 * 近方卡〔ratio 0.9–1.1〕而位点阵从叶卡族「每卡多结构」语义冻结继承——ASP=1/0.85
 * 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽错配 ~3.4× ⇒ 朵被纵向压扁成
 * 横带 + 每卡 ~3 位点 vs「1 卡 = 1 朵」设计叙事）：rhoFSpread = 横向坐标重建保留
 * （s 仍为位心绝对坐标——表面/深度两材质同名同值）；**rhoFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c（卡内横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w
 * 与重建轴逐位同向〔Step 3b-2 右手基修复〕⇒ 卡心处 s = s_c 精确）、by = (t −
 * 4.475)·ASP2（名义折算 1/2.95）、变奏 hash 源 = 散列预处理 fract(s_c·4093.7)
 * （s_c 为 |值| ~5 的 signed 实数——乘大系数散列后进族内 fract(hm·k) 链，乘法
 * 散列 CPU/GPU 逐位一致）、present 恒 1（**株级花人口归 3a 挂点路由**——卡级
 * 缺席语义废止：几何每卡一朵已保证，卡级缺席 = 空卡与「1 卡 = 1 朵」叙事冲突
 * ——Step 2 裁定记档）。**零 facVnoise**（inline ALU——深度同源红线）。v 采原始
 * 域坐标（v 域 [3.0,5.95] 数值不动——族冻结契约）。
 */const RHO_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——原逐卡相位废止；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；几何 placement.w 与本轴逐位同向〔Step 3b-2 右手基〕；
// 归一分母单源 = RHODODENDRON_FLOWER_CARD_W_MID）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float rhoFSpread(vec3 rhoFWPos, vec3 rhoFWNrm) {
  return dot(rhoFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), rhoFWNrm))) / ${fmt(RHODODENDRON_FLOWER_CARD_W_MID)};
}
// 朵位锚定（T014.10R Step 3b-2 单朵卡心锚定——平移不变位点阵折叠废止）：1 卡 = 1 朵（朵人 = 3a 挂点路由）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级花人口归 3a 挂点路由——卡级缺席语义废止）。
vec4 rhoFSite(float rhoFS, float rhoFT, float rhoFPh) {
  float rhoFHm = fract(rhoFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(rhoFS - rhoFPh, (rhoFT - ${fmt(RHO_FLOWER_V_CENTER)}) * ${fmt(RHO_FLOWER_V_TO_S)}, rhoFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级合瓣漏斗五裂场直接驱动 alpha**）：alpha = 蕾盘 ∪
 * 开朵 limb（位点阵单一来源 rhoFSite）；**5 裂展开场 cos5θ 复数幂 z→z²→z⁴→z⁵
 * 正确链**（Re(z⁵)/|z|⁵——viburnum/micromalus 修正链；禁 Re(z³) 缺陷式）+
 * **合瓣管部收缩 = 融合环 kF 0.40–0.46**（瓣间谷止于融合带——管长 ≈ 全长 1/3、
 * 口径 ≫ 管径照片比例的径向域下限）+ **端部 5 裂展开倒卵裂片**（pow0.60 端圆
 * 平展，峰 0.94 Rb）+ 朵半径 0.44–0.48（**真比例直绘第三例**：2·Rb ≈ 0.88–0.96
 * 卡宽）。色通道七路（cen 蕊环带 / dot 药点 / rdl 朵内径向 / var 四端点谱位 /
 * tint 纸质微皱 + 喉部深化 / flk 上瓣斑域 / bud 蕾盘）不影响 alpha 形状、只乘
 * 色。out 参七通道无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise
 * 零 atan（深度同源红线）。
 */
const RHO_FLOWER_ALPHA = /* glsl */ `
float rhoFlowerAlpha(vec2 rhoFUv, float rhoFS, float rhoFRand, out float rhoFCen, out float rhoFDot, out float rhoFRdl, out float rhoFVar, out float rhoFTint, out float rhoFFlk, out float rhoFBud) {
  rhoFCen = 0.0; rhoFDot = 0.0; rhoFRdl = 0.5; rhoFVar = 0.5; rhoFTint = 1.0; rhoFFlk = 0.0; rhoFBud = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float rhoFT = rhoFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float rhoFPh = rhoFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 rhoFSi = rhoFSite(rhoFS, rhoFT, rhoFPh);
  vec2 rhoFBp = vec2(rhoFSi.x, rhoFSi.y); // 朵内坐标（各向同性折算）
  float rhoFD = length(rhoFBp); // 距点心
  float rhoFRb = 0.44 + 0.04 * fract(rhoFSi.z * 6.37); // 朵半径 0.44–0.48（真比例直绘——2·Rb ≈ 0.88–0.96 卡宽，物理花径 ⊂ 3.5–6cm 带中段）
  float rhoFBudOn = step(fract(rhoFSi.z * 5.17), 0.14); // 蕾→开 hash 子域（14% 蕾——盛花统计态的蕾端在读向，非时相承诺）
  float rhoFBudR = rhoFRb * (0.34 + 0.06 * fract(rhoFSi.z * 9.17)); // 蕾盘半径（小于开朵）
  // 合瓣漏斗五裂展开场（免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——Re(z⁵)/|z|⁵ = cos5θ；viburnum/micromalus 修正链，禁 Re(z³) 缺陷式）
  float rhoFRot = fract(rhoFSi.z * 7.93) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float rhoFCR = cos(rhoFRot);
  float rhoFSR = sin(rhoFRot);
  vec2 rhoFZ = vec2(rhoFBp.x * rhoFCR + rhoFBp.y * rhoFSR, rhoFBp.y * rhoFCR - rhoFBp.x * rhoFSR); // 朵内旋转
  vec2 rhoFZ2 = vec2(rhoFZ.x * rhoFZ.x - rhoFZ.y * rhoFZ.y, 2.0 * rhoFZ.x * rhoFZ.y); // z²
  vec2 rhoFZ4 = vec2(rhoFZ2.x * rhoFZ2.x - rhoFZ2.y * rhoFZ2.y, 2.0 * rhoFZ2.x * rhoFZ2.y); // z⁴
  float rhoFRe5 = rhoFZ4.x * rhoFZ.x - rhoFZ4.y * rhoFZ.y; // Re(z⁵)——正确链终点（非 z³）
  float rhoFR2 = max(dot(rhoFBp, rhoFBp), 0.000001);
  float rhoFC5 = rhoFRe5 / (rhoFR2 * rhoFR2 * sqrt(rhoFR2)); // cos5θ（五裂角载波——朵心 0 除守卫）
  float rhoFPet = 0.5 + 0.5 * rhoFC5; // 五裂波（峰 = 裂片心 / 谷 = 裂片间）
  // 管部收缩（合瓣融合环——瓣间谷止于融合带不切至心；短管管长 ≈ 全长 1/3 的径向域下限）+ 端部 5 裂展开倒卵裂片（pow0.60 端圆平展）
  float rhoFKf = 0.40 + 0.06 * fract(rhoFSi.z * 8.19); // 融合环 0.40–0.46（阔漏斗短管——口径 ≫ 管径的照片比例；vs hibiscus 离瓣谷 0.48 / rosa 双轮谷 0.50 合瓣谷更浅端）
  float rhoFRad = rhoFRb * (rhoFKf + (0.94 - rhoFKf) * pow(rhoFPet, 0.60)); // 倒卵裂片场（峰 0.94 Rb 端圆——「裂片倒卵形」FOC 直句）
  // 蕊环 10 药点角向列（外伸弯曲读向——「雄蕊 10，约与花冠等长或外伸、外弯」FOC 直句）：环带 r/Rb ∈ [0.16, 0.64] + 瓣间谷富集（自喉口穿出无瓣遮挡位——lagerstroemia 蕊环先例改写）+ cos10θ 恒等式 8P²−8P+1 pow3 锐化（10 点环，零第二套复乘）
  float rhoFRip = 8.0 * rhoFPet * rhoFPet - 8.0 * rhoFPet + 1.0; // cos10θ（P = (1+cos5θ)/2 → 8P²−8P+1 恒等）
  float rhoFRr = rhoFD / rhoFRb; // 裸径向（Rb 归一——蕊环/斑域消费）
  float rhoFRing = smoothstep(0.16, 0.26, rhoFRr) * (1.0 - smoothstep(0.50, 0.64, rhoFRr)); // 蕊环带（约与冠等长不超瓣缘——vs lagerstroemia 越瓣谷界 [0.24, 0.98]）
  rhoFCen = rhoFRing * (0.35 + 0.65 * (1.0 - rhoFPet)) * rhoFSi.w * (1.0 - rhoFBudOn); // 丝环（瓣谷富集）
  rhoFDot = pow(max(rhoFRip, 0.0), 3.0) * rhoFCen; // 药点（10 点环 pow3 锐化——可辨中档）
  rhoFRdl = mix(0.5, clamp(rhoFD / max(rhoFRad, 0.0001), 0.0, 1.0), rhoFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 裂片缘——纸质缘亮带消费；结构外 0.5 中性）
  // 花色统计谱四端点谱位（鲜红主「映山红」/ 深红 / 玫红 / 粉白稀——FOC 花色域 + var. simsii 主域 bright to dark red：卡偏置 vLeafRand 同卡窗聚邻 + 朵 hash 混合变奏 → 红带 [0.36,0.80) 主导 ≈66% + 深红 ≈17% + 玫红 ≈15% + 粉白稀 ≈1.5%）
  rhoFVar = rhoFSi.w * clamp(0.58 + (fract(rhoFSi.z * 4.71) - 0.5) * 0.72 + (fract(rhoFSi.z * 6.31) - 0.5) * 0.36, 0.0, 1.0);
  // 上部裂片深红斑域（"with dark red flecks on upper lobes" FOC 直句——朵级 3.5–6cm @3m ≈40–70px 可辨档）：角向上一扇区（卡上向半域 bp.y/D——卡姿态前提〔花卡上向 ≈ 世界上向，3a 挂点姿态契约项〕）+ 径向中带门控 + 裂片域
  float rhoFUp = pow(clamp(rhoFBp.y / max(rhoFD, 0.0001), 0.0, 1.0), 2.0); // 上扇区（半域 pow2——上半 2–3 裂片）
  rhoFFlk = rhoFUp * pow(rhoFPet, 0.5) * smoothstep(0.44, 0.54, rhoFRr) * (1.0 - smoothstep(0.78, 0.90, rhoFRr)) * rhoFSi.w * (1.0 - rhoFBudOn); // 斑域（裂片上 × 径向中带核 [0.54, 0.78] Rb——speckle 色层消费）
  // 纸质微皱 tint + 喉部管口深化（漏斗内阴影折入 tint）+ 瓣缘轻透亮 + 盘外留白深一档
  float rhoFMarg = smoothstep(0.80, 0.98, rhoFRdl); // 裂片缘轻透亮带（薄纸缘透光读向）
  float rhoFThroat = (1.0 - smoothstep(0.16, 0.28, rhoFRr)) * rhoFSi.w * (1.0 - rhoFBudOn); // 喉部管口（管部收缩的内阴影端——色层经 tint 折入）
  rhoFTint = (mix(0.86, 1.0, pow(rhoFPet, 0.55)) + 0.06 * rhoFMarg + (rhoFRip - 0.5) * 0.06 - 0.08 * step(rhoFRad, rhoFD)) * rhoFSi.w + (1.0 - rhoFSi.w); // 结构外中性 1.0
  rhoFTint *= 1.0 - rhoFThroat * 0.45; // 喉部深化（漏斗管口暗带——×0.55 深端）
  rhoFBud = (1.0 - smoothstep(rhoFBudR * 0.86, rhoFBudR, rhoFD)) * rhoFSi.w * rhoFBudOn; // 蕾盘（色层蕾端深化消费）
  float rhoFDiscO = mix(-1.0, rhoFRad - rhoFD, rhoFSi.w * (1.0 - rhoFBudOn)); // 开朵 limb（合瓣漏斗五裂场）
  float rhoFDiscB = mix(-1.0, rhoFBudR - rhoFD, rhoFSi.w * rhoFBudOn); // 蕾盘 alpha（小圆盘）
  return clamp(max(rhoFDiscO, rhoFDiscB) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆 + 蕾盘——
 * 影 pass 不吃裂片账同判，五裂场/蕊环/药点/speckle 随档去）；色通道降为盘级
 * 统计（var 谱位 + **盘级深喉**〔红盘深喉中距色征〕+ **盘级上域深化**〔上瓣
 * 斑身份项的盘级残读〕+ 蕾盘）。深度材质三档同体取用本版。
 */
const RHO_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float rhoFlowerAlpha(vec2 rhoFUv, float rhoFS, float rhoFRand, out float rhoFCen, out float rhoFDot, out float rhoFRdl, out float rhoFVar, out float rhoFTint, out float rhoFFlk, out float rhoFBud) {
  rhoFCen = 0.0; rhoFDot = 0.0; rhoFRdl = 0.5; rhoFVar = 0.5; rhoFTint = 1.0; rhoFFlk = 0.0; rhoFBud = 0.0;
  float rhoFT = rhoFUv.y;
  float rhoFPh = rhoFUv.x;
  vec4 rhoFSi = rhoFSite(rhoFS, rhoFT, rhoFPh);
  vec2 rhoFBp = vec2(rhoFSi.x, rhoFSi.y);
  float rhoFD = length(rhoFBp);
  float rhoFRb = 0.44 + 0.04 * fract(rhoFSi.z * 6.37);
  float rhoFBudOn = step(fract(rhoFSi.z * 5.17), 0.14);
  float rhoFBudR = rhoFRb * (0.34 + 0.06 * fract(rhoFSi.z * 9.17));
  float rhoFDiscR = rhoFRb * 0.88; // 盘级 alpha（五裂场随档去——影 texel 下不可辨）
  float rhoFDr = rhoFD / max(rhoFDiscR, 0.0001); // 盘级径向归一
  rhoFVar = rhoFSi.w * clamp(0.58 + (fract(rhoFSi.z * 4.71) - 0.5) * 0.72 + (fract(rhoFSi.z * 6.31) - 0.5) * 0.36, 0.0, 1.0); // 谱位统计（与 High 逐式）
  rhoFRdl = mix(0.5, clamp(rhoFDr, 0.0, 1.0), rhoFSi.w); // 盘级径向
  rhoFCen = (1.0 - smoothstep(0.10, 0.20, rhoFDr)) * rhoFSi.w * (1.0 - rhoFBudOn); // 盘级深喉（红盘深心中距色征——管部收缩的盘级残读）
  float rhoFUp = pow(clamp(rhoFBp.y / max(rhoFD, 0.0001), 0.0, 1.0), 2.0);
  rhoFFlk = rhoFUp * smoothstep(0.25, 0.45, rhoFDr) * (1.0 - smoothstep(0.72, 0.92, rhoFDr)) * rhoFSi.w * (1.0 - rhoFBudOn); // 盘级上域深化（上瓣斑中距残读）
  rhoFBud = (1.0 - smoothstep(rhoFBudR * 0.86, rhoFBudR, rhoFD)) * rhoFSi.w * rhoFBudOn;
  float rhoFDiscO = mix(-1.0, rhoFDiscR - rhoFD, rhoFSi.w * (1.0 - rhoFBudOn));
  float rhoFDiscB = mix(-1.0, rhoFBudR - rhoFD, rhoFSi.w * rhoFBudOn);
  return clamp(max(rhoFDiscO, rhoFDiscB) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 互生单叶卡
 * SDF 裁切（档内同步：High = 全形 / Mid = 去睫状版 / Low = 椭圆版）/ v∈[3.0, 6.0)
 * 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双
 * 保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const RHO_DEPTH_ALPHA = /* glsl */ `
float rhoDepthAlpha(vec2 rhoUv, float rhoRand) {
  float rhoD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (rhoUv.y < 3.0) {
    float rhoDLw = 0.0; float rhoDLv = 0.5; float rhoDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    rhoD = mix(1.0, rhoLeafAlpha(vec2(rhoUv.x, rhoUv.y), rhoRand, rhoDLw, rhoDLv, rhoDLh), step(0.0001, rhoRand)); // 单叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (rhoUv.y < 6.0) {
    float rhoDCen = 0.0; float rhoDDot = 0.0; float rhoDRdl = 0.5; float rhoDVar = 0.5; float rhoDTint = 1.0; float rhoDFlk = 0.0; float rhoDBud = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃裂片账）
    rhoD = mix(1.0, rhoFlowerAlpha(vec2(rhoUv.x, rhoUv.y), rhoFSpread(vTreePos, vCardNrm), rhoRand, rhoDCen, rhoDDot, rhoDRdl, rhoDVar, rhoDTint, rhoDFlk, rhoDBud), step(0.0001, abs(rhoRand))); // 花卡裁切（SIMPLE 三档同体；T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return rhoD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 单叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 归一 v/2.97 叶基→叶尖——冻结 uv 契约消费；两卡同源） */
const RHO_LEAF_HEAD = /* glsl */ `
// rhododendron:leaf —— 互生单叶卡 SDF 裁切 + 上面暗绿基色（单叶卡域 u 卡内横向坐标〔中脉居中〕+ v/2.97 叶基 0 → 叶尖 1——冻结 uv 契约消费；逐叶 hash 源 = vLeafRand；两卡同源）
float rhoLw; float rhoLv; float rhoLh;
float rhoAlpha = rhoLeafAlpha(vUv, vLeafRand, rhoLw, rhoLv, rhoLh);
diffuseColor.a = rhoAlpha;
rhoCardAlpha = rhoAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面暗绿基（绝对赋值——default/foliage 两卡同源）
`;

/** 逐叶变奏（SDF 逐叶 hash：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±6%——深绿一致性弱摆幅） */
const RHO_LEAF_VAR = /* glsl */ `
float rhoHueT = 0.5 + (fract(rhoLh * 6.517 + 0.37) - 0.5);
vec3 rhoHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.91), rhoHueT);
float rhoLuma = 0.93 + 0.13 * fract(rhoLh * 4.517 + 0.37);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.24m ≈
 *  丛幅 1/4–1/5〔1.50m 档缩频〕；采样偏移与先例去相关） */
const RHO_LEAF_CLUMP = /* glsl */ `
rhoClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.67, vTreePos.y - vTreePos.z * 0.62) * 4.1 + vec2(43.7, 57.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.24m 工程占位锚——近球形
 *  密丛贴地密生（1.50m 锚等比 0.16 挂高比——rosa 0.25@1.5m 同式邻位）；带宽
 *  0.90 ≈ 丛高主体带；3c 实测同步轮回调位） */
const RHO_LEAF_SHADE = /* glsl */ `
float rhoShade = clamp((vTreePos.y - 0.24) / 0.90, 0.0, 1.0); // 丛冠基 ≈0.24m 工程占位（1.50m profile 锚等比——合并对账③随锚联动；3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：中脉弱亮带（**侧脉不显 absence**——杜鹃叶脉不明显，仅中脉弱亮
 *  0.16 一档——弱于 rosa 羽状脉 0.28 一档）。纯 ALU。 */
const RHO_LEAF_VEIN = /* glsl */ `
float rhoVMid = 1.0 - smoothstep(0.012, 0.050, rhoLw); // 中脉带（lw 归一域——平顶弱带）
`;

/** High 专属：微反卷缘暗带（「叶缘微反卷」——缘背卷厚度阴影读向；pittosporum
 *  缘卷材质面选择同款记档）。纯 ALU。 */
const RHO_LEAF_RIM = /* glsl */ `
float rhoRim = smoothstep(0.82, 0.97, rhoLw); // 反卷缘带（lw 归一 [0.82, 0.97]——近档弱表达位）
`;

/** High 专属：合成（叶团乘子 + 中脉/反卷缘调制） */
const RHO_LEAF_MUL_HIGH = /* glsl */ `
vec3 rhoMul = rhoHue * rhoLuma * (0.80 + 0.20 * rhoShade) * (0.94 + 0.10 * rhoClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
rhoMul = mix(rhoMul, rhoMul * vec3(1.30, 1.16, 1.03), rhoVMid * 0.16); // 中脉弱亮（叶脉不显——低于 rosa 羽状脉一档）
rhoMul *= mix(vec3(1.0), vec3(0.92, 0.93, 0.91), rhoRim * 0.35); // 微反卷缘微暗带（缘背卷厚度阴影）
diffuseColor.rgb *= rhoMul;
`;

/** Mid/Low：合成（去叶团/脉/缘带——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const RHO_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 rhoMul = rhoHue * rhoLuma * (0.80 + 0.20 * rhoShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= rhoMul;
`;

/** 叶背淡灰绿弱档（三档共用，纯 ALU——「两面被平伏刚毛、下面较密」Bean's 直句：
 *  下面色浅灰绿 ×(1.09, 1.11, 1.05) presence + 背面糙度 +0.08 见 roughnessmap
 *  注入——两面糙伏毛哑光质感弱表达位） */
const RHO_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.09, 1.11, 1.05), vec3(1.0), float(gl_FrontFacing)); // 下面色浅灰绿（毛被下面较密——弱档 presence：亮度抬升 + 微灰移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 rhoFlowerAlpha 变体） */
const RHO_FLOWER_HEAD = /* glsl */ `
// rhododendron:flower —— 朵级合瓣漏斗花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔T014.10R Step 3b-2〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float rhoFCen; float rhoFDot; float rhoFRdl; float rhoFVar; float rhoFTint; float rhoFFlk; float rhoFBud;
float rhoFAlpha = rhoFlowerAlpha(vUv, rhoFSpread(vTreePos, vCardNrm), vLeafRand, rhoFCen, rhoFDot, rhoFRdl, rhoFVar, rhoFTint, rhoFFlk, rhoFBud);
diffuseColor.a = rhoFAlpha;
rhoCardAlpha = rhoFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成·High（**四端点花色谱鲜红主导 → 上瓣深红斑域 speckle → 蕊环丝/
 *  药双色 → 蕾端深化**——色锚常量 = RHODODENDRON_PRESET_COLOR_ANCHORS 单源
 *  直进 GLSL 绝对赋值〔profile 上游〕；**无瓣基眼**〔vs hibiscus——本种无直句，
 *  absence 锁〕；蕊锚 = 暖褐药色端——丝亮端 ×1.26 / 药深端 ×0.78 GLSL 派生） */
const RHO_FLOWER_COLOR = /* glsl */ `
// 花色统计谱四端点（粉白稀 / 玫红 / 鲜红主 #d0342a「映山红」/ 深红端——原种谱三段 mix 链；朵谱位 = 卡级偏置 + 朵 hash 混合变奏，鲜红带主导）
vec3 rhoFCol = mix(mix(${v3(flowerBlushLinear)}, ${v3(flowerRoseLinear)}, smoothstep(0.08, 0.34, rhoFVar)), mix(${v3(flowerRedLinear)}, ${v3(flowerDarkLinear)}, smoothstep(0.80, 0.96, rhoFVar)), smoothstep(0.36, 0.68, rhoFVar));
rhoFCol *= vec3(rhoFTint); // 纸质微皱（裂谷微暗 + 缘轻透亮带 + cos10θ 微皱 + 喉部深化——tint 折入）
rhoFCol = mix(rhoFCol, rhoFCol * vec3(0.90, 0.85, 0.87), rhoFFlk * 0.30); // 上瓣斑域底微暗（斑域整体读向——speckle 之下的底深化）
// 上瓣深红斑 speckle（"dark red flecks on upper lobes" FOC 直句——近帧可辨档）：~2mm 网格 hash 点列（卡 uv 域 grid——斑点绝对位置不承重，密度承重）
vec2 rhoFCell = floor(vUv * vec2(24.0, 9.5));
float rhoFHk = fract(sin(rhoFCell.x * 127.1 + rhoFCell.y * 311.7) * 43758.5453);
vec2 rhoFFr = fract(vUv * vec2(24.0, 9.5)) - 0.5;
float rhoFSpeck = step(0.62, rhoFHk) * (1.0 - smoothstep(0.22, 0.50, length(rhoFFr)));
rhoFCol = mix(rhoFCol, ${v3(flowerDarkLinear)} * vec3(1.10, 0.90, 0.92), rhoFSpeck * rhoFFlk * 0.85); // 深红斑点（斑域内 38% 网格位锐点）
rhoFCol = mix(rhoFCol, ${v3(stamenLinear)} * mix(vec3(1.26, 1.22, 1.20), vec3(0.78, 0.72, 0.70), rhoFDot), rhoFCen * 0.80); // 蕊环（丝亮端 → 药深端——暖褐药色锚 GLSL 双端派生，10 药点外伸弯曲读向）
rhoFCol = mix(rhoFCol, rhoFCol * vec3(0.72, 0.60, 0.62), rhoFBud * 0.85); // 蕾端色深化（蕾→开 hash 子域——盛花统计态蕾端在读向）
diffuseColor.rgb = rhoFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：谱位 + 盘级深喉 + 盘级上域深化 + 蕾端——
 *  蕊环/speckle/微皱近景子域随档去〔族判例〕） */
const RHO_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 rhoFCol = mix(mix(${v3(flowerBlushLinear)}, ${v3(flowerRoseLinear)}, smoothstep(0.08, 0.34, rhoFVar)), mix(${v3(flowerRedLinear)}, ${v3(flowerDarkLinear)}, smoothstep(0.80, 0.96, rhoFVar)), smoothstep(0.36, 0.68, rhoFVar)); // 四端点谱（与 High 逐式）
rhoFCol = mix(rhoFCol, rhoFCol * vec3(0.70, 0.58, 0.60), rhoFCen * 0.65); // 盘级深喉（红盘深心中距色征——管部收缩的盘级残读）
rhoFCol = mix(rhoFCol, rhoFCol * vec3(0.88, 0.83, 0.85), rhoFFlk * 0.35); // 盘级上域深化（上瓣斑身份项的中距残读）
rhoFCol = mix(rhoFCol, rhoFCol * vec3(0.72, 0.60, 0.62), rhoFBud * 0.85); // 蕾端色深化
diffuseColor.rgb = rhoFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。花域 **0.20 纸质瓣带独立值**（值域链：rosa 0.19 纸质瓣 < 本例
 *  0.20 < 薄革质 0.24——漏斗薄瓣微厚于月季纸质）+ 暖红白透光色；叶域 **0.24
 *  革质-纸质中间值**（值域链：camphor 0.22 革质带 < 本例 0.24 < rosa 0.27 草本
 *  半光泽——「革质-纸质中间档 + 糙伏毛」带独立值）+ 绿黄透光色。 */
const RHO_TRANSLUCENCY_DEFAULT = /* glsl */ `
// rhododendron:canopy —— 背光透射（v 域双分支）：花 0.20 纸质瓣带（暖红白——漏斗薄瓣逆光）/ 叶 0.24 革质-纸质中间（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float rhoBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float rhoTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.917 + 0.37); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(1.00, 0.85, 0.82) * directionalLights[0].color * pow(rhoBackF, 3.0) * rhoCardAlpha * 0.20; // 纸质瓣透（暖红白——paper-like 逆光读向）
  } else {
    outgoingLight += vec3(0.50, 0.85, 0.35) * directionalLights[0].color * pow(rhoBackF, 3.0) * rhoTransVar * rhoCardAlpha * 0.24;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译） */
const RHO_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// rhododendron:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float rhoBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float rhoTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.917 + 0.37);
  outgoingLight += vec3(0.50, 0.85, 0.35) * directionalLights[0].color * pow(rhoBackF, 3.0) * rhoTransVar * rhoCardAlpha * 0.24;
#endif
`;


// ── 花域 alphatest fwidth 距离侵蚀补偿（T014.10R Step 3a→3b-2 观花族铺开——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——gardenia
 * GARD_ALPHATEST_FLOWER_COMP 直搬）：three r0.186 原式 smoothstep(alphaTest,
 * alphaTest + fwidth(α), α) 的窗以 0.5 为下阈、随 fwidth 上展——小花（M8/2m
 * 花径 8–37px）时 2×2 quad 跨越整个 SDF 坡（坡宽 0.03 卡内单位 ≈ 0.4–1.1px）
 * ⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 瓣内平区 α=1 的输出覆盖率被压到 0.16–0.26
 * ——α_out 作为 MSAA 覆盖率 resolve 后花色被背景稀释 = 天空幽灵（红瓣 × 透空
 * = 淡粉幽灵——camellia 014.8 红轴证伪读向的机制面）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定**——冻结 v 契约）：**对称窗 + 窗宽钳 1**
 * smoothstep(0.5−0.5·w', 0.5+0.5·w', α)，w' = min(w, 1.0)——① 平区 α=1 恒满
 * 覆盖（远距恢复）；② 边缘 α=0.5 恒窗中心 = 影 pass 硬阈中心；③ AA 带屏宽
 * ≤1px。叶域（vUv.y < 3.0）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值
 * （域路由用 mix/step 非 if）；`#else` 硬阈分支 = 原版逐位。注入方式：
 * applyTreeFadeDither 之后的第三层 hook 包装（fade 注入锚 alphatest_fragment 行
 * append-only 先行保留，本层随后替换——顺序结构性）。**default 三档专属**
 * （foliage 花域分支不编译；bark 无 alphaTest；深度材质走 #else 硬阈零改动）。
 * 缓存键追加 +fat。**无 warm 层记档**（T014.10R Step 3b-2：红/粉/紫红主导
 * albedo 对天空蓝谱结构性免疫——白端短波吸收仅 rosa 白稀端铺开，本资产不铺）。
 */
const RHO_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float rhoFwRaw = fwidth(diffuseColor.a);
    float rhoFwAA = min(rhoFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + rhoFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * rhoFwAA, alphaTest + 0.5 * rhoFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（T014.10R Step 3b-2——program 内容变化即键变） */
const RHO_ALPHATEST_COMP_KEY = '+fat';
// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第八例的工程处理：
 *  幼枝毛被亚像素 + 老枝纵裂 Single-source 不进核心面〔裁定 6〕；Low 保留面的
 *  唯一采样） */
const RHO_BARK_TONE = /* glsl */ `
float rhoTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(87.3, 43.1)); // 平滑低纹理微变 ±4%（皮不立号第八例——零纵裂零皮孔零剥落零毛刺纹理）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第七消费者·**第七式两段**：
 * 老灰黄 ↔ 嫩棕褐——「老枝灰黄色」+「幼枝密被亮棕褐色糙伏毛」；vs rosa 三段式
 * 少一段红紫。冻结编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕
 * ——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡〔中点 6.5〕） */
const RHO_BARK_AGE = /* glsl */ `
float rhoTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老灰黄 ↔ v∈[6.5,6.97] 嫩棕褐；3a 冻结编码 ageNorm）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 基部弱暗化） */
const RHO_BARK_MUL = /* glsl */ `
vec3 rhoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, rhoTwigG); // 枝龄色分置（老灰黄 → 嫩棕褐——两段第七式）
rhoBarkMul *= vec3(0.96 + 0.08 * rhoTone); // 平滑低纹理微变 ±4%
rhoBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.60, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.10–0.60m 带——1.50m 锚等比，低调弱档）
diffuseColor.rgb *= rhoBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄两段色分置） */
const RHO_BARK_MUL_MID = /* glsl */ `
vec3 rhoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, rhoTwigG);
rhoBarkMul *= vec3(0.96 + 0.08 * rhoTone);
diffuseColor.rgb *= rhoBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘棕褐嫩枝 vs 灰黄老干」；色调均值化，零噪声采样） */
const RHO_BARK_MUL_LOW = /* glsl */ `
vec3 rhoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, rhoTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= rhoBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（互生单叶卡 + 朵级合瓣漏斗花卡双域 v 路由——**族内首例合瓣构型**）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **盛花绿叶同放身份
 * 卡**（春花 4–5 月盛花统计态——双域全配方：v∈[3.0,5.95] 花卡〔朵位点阵 + 合瓣
 * 漏斗五裂场 cos5θ 正确链 + 融合环 0.40–0.46 + 蕊环 10 药点 + 上瓣深红斑域 +
 * 四端点谱鲜红主导 + 蕾端深化 + 纸质微皱〕+ v∈[0,2.97] 单叶卡〔与 foliage 逐字
 * 同源——叶色两卡同源〕）；'foliage' = 无花绿叶态（叶域 only——花域分支不编译
 * = 材质键控兜底；花卡零人口由几何保证）。level 分档（缺省 'high'）：Mid = 花域
 * SIMPLE（盘级 + 盘级深喉 + 盘级上域深化）+ 叶 SDF 去睫状版（包络剪影保留——
 * 中距身份 = 椭圆-倒披针单叶）+ 去脉/缘带/叶团（透射 High/Mid 保留——逆光绿晕
 * 中距读向）；Low = 花域 SIMPLE + 叶 SDF 椭圆版（去包络塑形——远距簇面剪影）
 * + 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；
 * 快颤两档经 uv.y 域 3.0 阈值卡种路由——花卡 aBend 契约实值快颤档）。
 * 底参：default 基色 RHODODENDRON_FLOWER_RED_COLOR 鲜红（default 主读向「映山
 * 红」——记账位，GLSL 域内四端点谱绝对赋值）/ foliage
 * RHODODENDRON_LEAF_CARD_COLOR 深绿 / m 0 / r **0.58 糙伏毛哑光端**（革质光亮带
 * 0.44–0.48 < 0.58——「革质-纸质中间档 + 两面糙伏毛」哑光上抬独立值；花域
 * 0.66 纸质微哑经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见——
 * **下面淡灰绿 presence**：两面糙伏毛下面较密 + 背面糙度 +0.08）/ alphaTest
 * 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createRhododendronCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: RhododendronMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? RHODODENDRON_FLOWER_RED_COLOR : RHODODENDRON_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 本文件单源定档）
    metalness: 0,
    roughness: 0.58, // 糙伏毛哑光端（革质-纸质中间 + 两面糙伏毛——革质光亮带 0.44–0.48 上抬独立值；花域 0.66 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? RHO_LEAF_SDF_LOW : level === 'mid' ? RHO_LEAF_SDF_MID : RHO_LEAF_SDF; // SDF 三变体（全形 / 去睫状 / 椭圆）
  const flowerAlpha = level === 'high' ? RHO_FLOWER_ALPHA : RHO_FLOWER_ALPHA_SIMPLE; // 合瓣漏斗五裂场只在近景 High
  const flowerColor = level === 'high' ? RHO_FLOWER_COLOR : RHO_FLOWER_COLOR_SIMPLE; // 盘级色征 Mid/Low
  const leafBody = level === 'high'
    ? RHO_LEAF_HEAD + RHO_LEAF_VAR + RHO_LEAF_CLUMP + RHO_LEAF_SHADE + RHO_LEAF_VEIN + RHO_LEAF_RIM + RHO_LEAF_MUL_HIGH + RHO_LEAF_BACK
    : RHO_LEAF_HEAD + RHO_LEAF_VAR + RHO_LEAF_SHADE + RHO_LEAF_MUL_SIMPLE + RHO_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float rhoCardAlpha = 1.0; float rhoClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// rhododendron:canopy —— 双域 v 路由（花卡域 v∈[3.0,5.95] + 互生单叶卡域 v∈[0,2.97]——冻结 v 契约消费；盛花绿叶同放身份卡〔春花 4–5 月盛花统计态——满丛花被覆读向〕；花卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 单叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${RHO_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// rhododendron:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.08 糙伏毛下面较密哑光端）全档保留——直句承重不随档去
  const leafRoughHigh = 'clamp(0.58 + (rhoClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.58 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0)';
  const roughness = isDefault
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.66; // 纸质微哑（paper-like——漏斗薄瓣面漫射读向）
} else {
  roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙 +0.08（下面较密毛端——上面哑光下面更哑）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.66; // 纸质微哑（Mid/Low 花域）
} else {
  roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? `roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙（foliage High）`
      : `roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）`);
  const transl = isDefault ? RHO_TRANSLUCENCY_DEFAULT : RHO_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${RHO_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${RHO_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${RHO_WIND}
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `rhododendron:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // T014.10R Step 3b-2：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade append-only
    // 先行保留 include 行，本层随后替换为 RHO_ALPHATEST_FLOWER_COMP；见该块头注的
    // 顺序论证与域限定。default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // rhododendron:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        RHO_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${RHO_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第八例维持**（裁定 6——幼枝毛被亚像素 + 老枝
 * 纵裂 Single-source 不进核心面：零纵裂零皮孔零剥落零毛刺纹理，absence 锁）。
 * **枝龄 v 域两段门控色分置（euonymus 首例法第七消费者·第七式两段）**：
 * v∈[6.0,6.5) 老灰黄 ↔ v∈[6.5,6.97] 嫩棕褐（「老枝灰黄色」Single-source +
 * 「密被亮棕褐色扁平糙伏毛」三源一致；3a 枝龄映射 v = 6.0 + ageNorm·0.97）+
 * 平滑微变 ±4% + 基部弱暗化（High 低调弱档——1.50m 锚等比带 0.10–0.60m）。
 * 苔藓/地衣不做。level 分档（缺省 'high'）：Mid 去基部暗化（两段分置保留——
 * 中距身份）；Low 色调均值化 + 两段分置保留（远距剪影项），零噪声采样。风动 =
 * 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不随 preset
 * （两卡同渲枝干——几何级分源归 3a，皮面跨卡恒等）**；无 roughness 注入（幼枝
 * 毛面哑光端由底参承载）。底参：oldStem 灰黄 #93876c（记账位——GLSL 域内两段
 * 分置绝对赋色；本文件单源）/ m 0 / r **0.68 毛面哑光端**（幼枝密被糙伏毛承载
 * ——vs rosa 0.66 Unknown 档 / euonymus 0.66 平滑基底记档差分）/ FrontSide
 * （皮管闭合实体——无裁切无 alphaTest）。
 */
export function createRhododendronBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: RHODODENDRON_OLD_STEM_COLOR, // 老灰黄（记账位——GLSL 两段分置绝对赋色；本文件单源）
    metalness: 0,
    roughness: 0.68, // 毛面哑光端（幼枝密被亮棕褐糙伏毛——不立纹理由糙度端承载）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? RHO_BARK_AGE + RHO_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? RHO_BARK_TONE + RHO_BARK_AGE + RHO_BARK_MUL_MID
      : RHO_BARK_TONE + RHO_BARK_AGE + RHO_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${RHO_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${RHO_WIND}`,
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
  material.customProgramCacheKey = () => `rhododendron:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：rhoDepthAlpha 三路域路由
 * （**v < 3.0 互生单叶卡 SDF〔档内同步：High = 全形 / Mid = 去睫状版 /
 * Low = 椭圆版〕/ v∈[3.0, 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 +
 * rand 双守卫）+ alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零
 * facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域
 * 横向坐标重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001)
 * mix 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随
 * preset 分叉**（两卡共享深度链——foliage 几何下花域分支 = 无害死码；Runtime
 * 跨卡共享一份，koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影
 * 取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面
 * （卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为
 * 0.5（与本值一致）。
 */
export function createRhododendronCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? RHO_LEAF_SDF_LOW : level === 'mid' ? RHO_LEAF_SDF_MID : RHO_LEAF_SDF; // 档内与表面一致（全形 / 去睫状 / 椭圆）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花卡 SDF 单一来源前提）`,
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
${RHO_FLOWER_SITE}
${RHO_FLOWER_ALPHA_SIMPLE}
${RHO_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = rhoDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 单叶卡 SDF / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `rhododendron:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface RhododendronMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildRhododendronMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随卡
 * ——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildRhododendronMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): RhododendronMaterialsBundle {
  return {
    bark: createRhododendronBarkMaterial(level),
    canopy: createRhododendronCanopyMaterial(level, preset),
    canopyDepth: createRhododendronCanopyDepthMaterial(level),
  };
}
