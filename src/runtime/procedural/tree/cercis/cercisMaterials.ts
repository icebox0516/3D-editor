/**
 * runtime/procedural/tree/cercis/cercisMaterials —— 紫荆（*Cercis chinensis*
 * Bunge，豆科 Fabaceae〔FOC 10 广义口径〕紫荆属，asset_shrub_cercis）心形全缘
 * 互生单叶卡 / 干生束花卡 / 枝干 / 冠卡影深度材质（T014.9 Step 3b，**灌木族第九
 * 成员材质实例·豆科灌木首例 + 观花子域第五例 + 早春花轴首例 + 干生花挂点首例 +
 * 族内先花后叶时序首例 + 族内最小花档**：**阔心形/近圆形单叶 SDF 族内叶轮廓新
 * 语言**〔基部深心形凹 notch 减边位 + 先端急尖 apex 1.42 + 全缘零齿载波——
 * pittosporum 载波 absence 锁先例 + 掌状脉 5–7 基出脉色层——hibiscus 掌状脉先例〕
 * + **干生束卡（挂点第五式）卡内朵级统计 SDF**〔1 卡 = 1 干生花束：朵位点阵
 * 3–8 朵统计 + cos5θ 五瓣弱表达色层 + 深色中心斑/龙骨深紫斑 + 红萼深杯色点——
 * **色点统计档**：旗瓣最小内位/瓣不等大几何零承诺（nandina 果同法）；蕊 10 内藏
 * = 表达减法位零建模〕+ **枝龄两段门控第九式·强对比档**〔老干灰白-灰褐亮端 ↔
 * 当年生红褐-暗红褐暗端——方向与 camellia 相同、对比更强一档〕+ **风动 3.2m
 * 中大灌木上段档**〔摆幅 0.026——camellia/hibiscus 0.024 与 viburnum 0.030 之间
 * 插值档；束卡花轻质高频低幅 ≤3.0mm 族惯例〕）。
 *
 * 职责：复制 camellia（最近同构主参照——观花子域第四例：双卡 default 盛花/
 * foliage 无花路由 + 互生单叶卡契约 + 中大卡 K12 对位 + M14 中大档观花 + 全套
 * onBeforeCompile 纪律）/ pittosporum（**统计花卡主参照**——团簇卡 + 朵级统计
 * 表达 + 全缘零齿载波 absence 锁 + 高频低幅花卡快颤）/ rhododendron（透射值域链
 * 对位）/ hibiscus（掌状脉色层先例）先例已验收的配方方法（onBeforeCompile 注入
 * 工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 /
 * 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按紫荆自己
 * 的 Reference Spec 换装——Spec docs/research/cercis-reference.md **1.0**（任务书
 * 锚点 1.0，开工前已校验一致；生产一律以「消费摘要」区为准，花账目/叶账目/皮谱
 * 下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离——**3a 并行交付中**：
 *   束卡宽 CERCIS_FASCICLE_CARD_W_MID 由 3a cercisGeometry 单源派生，本文件
 *   import 再导出（camellia/pittosporum 同型 DAG——几何侧为真相源；合并对账
 *   归 3c 派遣前主代理）】
 *   - 四工厂签名：createCercisCanopyMaterial(level, preset) /
 *     createCercisBarkMaterial(level) / createCercisCanopyDepthMaterial(level)
 *     => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildCercisMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知
 *     id → default **裸枝满花身份卡**（早春 3–4 月身份季盛花统计态——先花后叶
 *     初期裸枝相：hab2 盛花近无叶 + 花被覆枝干面 30–50%；双域全配方：v∈
 *     [0,2.97] 互生单叶卡〔**近零残留叶面 ≈5–8%——几何侧 posHash 稀疏掩码**，
 *     叶域配方恒在（材质键控不裁叶域——残留叶/低档叶面同源渲染）〕+ v∈
 *     [3.0,5.95] 干生束花卡）；'foliage' → 无花绿叶态（**叶域 only 配方——花域
 *     分支不编译 = 材质键控兜底**；叶色两卡同源——叶域 GLSL 与 default 逐字
 *     同源，测试锁）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约，Step 2 契约 = 三域卡组 v 域
 *     单叶卡 [0,2.97] ∥ 花束卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值 3.0/6.0 沿族
 *     规范）**：v∈[0.0, 2.97] = **互生单叶卡**（1 卡 = 1 叶——卡根〔叶基〕v=0 →
 *     卡尖〔叶尖〕v=2.97；**u = 卡内横向空间坐标 [0,1]——族级契约〔014.1 修复轮〕；
 *     SDF 消费 s = u − 0.5 叶中脉居中 + v 归一 t = v/2.97 ∈ [0,1]〔顶边 0.03
 *     安全边〕；卡幅即叶幅——卡宽 = 真叶幅宽 0.055–0.095m、卡 aspect = 真叶长宽
 *     比 0.88–0.96 域〔**族内第二例 sub-1.0 宽>长卡**——nandina 后〕：叶形物理
 *     比例由卡 aspect 承载，SDF 归一坐标零 ASP 项；逐叶 hash 源 = aLeafRand
 *     〔单叶卡逐叶 = 逐卡——cerLh 域〕〕）；v∈[3.0, 5.95] = **干生束花卡**
 *     （**u = 逐卡相位——花木族花卡契约**〔与 aLeafRand 同值双消费〕；横向重建
 *     走**方案 A 平移不变**〔011.6〕：s = dot(风前 position, normalize(cross(UP,
 *     卡法线)))/束卡宽域中值——束位点阵周期前提成立）；v ≥ 6.0 = 皮组实心
 *     （域 + rand 双守卫）。[2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **CERCIS_FASCICLE_CARD_W_MID（冻结名——几何单源 import 再导出）**：
 *     3a cercisGeometry 派生（束径推导初值域 [0.032, 0.048] 中值 = **0.04**——
 *     卡宽 ≈ 簇展布 0.03–0.05m 档〔014.9 裁定 1；3a 探针终定〕）。束卡各向
 *     同性比 ASP = 1/0.85（家族花卡冻结比）。
 *   - **色锚单源（profile 上游 = CERCIS_PRESET_COLOR_ANCHORS——八键冻结表
 *     第五例〔rosa/rhododendron/camellia 先例复制〕；禁手写十六进制禁双写——
 *     全 GLSL/构造色/3a swatch/3c 冠色行消费面经该表）**：八键 = 叶上面亮绿
 *     leaf + 花谱三端点（紫红主 flowerPurpleRed / 玫紫 flowerMagenta / 粉
 *     flowerPink〔**无白端**——f. alba 域外记档，裁定 9〕）+ 枝龄两段（twig
 *     嫩红褐 ↔ oldStem 老灰白-灰褐——profile stemMaterial 单源再导出）+ 冠色
 *     双键 crownBlossom/crownFoliage（3c 冠色行消费面，材质 GLSL 零消费）。
 *     **龙骨深紫斑/红萼 = 花卡卡内材质位**（GLSL 派生——紫红锚深移端，不入
 *     profile 花色轴——裁定 9/1 联动）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/束卡
 *     横向重建消费面）全卡声明；vCardNrm（原始 normal——**束卡横向重建专用，
 *     仅 default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand 契约
 *     字段沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；
 *     **束卡 aBend 契约实值**〔卡根低 → 尖高——两卡种同公式同常数，3a 冻结〕；
 *     皮组 aBend/aLeafRand 恒 0）。**树高锚 = 3.2m profile 单源直读**（×0.3125
 *     ——slot-0 heightDomain [3.1, 0.2] 域中值 3.2 对账一致〔偏差 0%——
 *     pittosporum/rhododendron 同型 DAG，无独立锚值〕；**3c species 表同源锚，
 *     漂移锁**；3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 = CER_WIND
 *     position.y 行 + CER_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.026 /
 *     频率 1.29 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid/Low 版 ∥ 束卡 SIMPLE 三档同体〔影 pass 不吃朵级账〕∥ 皮实心；
 *     v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡共享
 *     一份，koe「深度色无关」先例同款；Low default 花面壳卡同源消费）。
 *     **深度片元不挂噪声库**（SDF 字符串零 facVnoise——引入即深度编译暴雷的
 *     保护性约束）。
 *
 * 【干生束花卡 SDF——挂点第五式的材质侧表达（统计束卡；限定文件内最小扩展）】
 *   结构 = **束内朵位点阵 + 朵级色点统计场**两层平移不变 SDF（花路径纯 ALU
 *   零噪声零 atan）：
 *   ① 横向重建 cerFSpread（方案 A）：s = dot(风前 position, 卡水平轴)/束卡宽
 *      域中值（归一分母单源 = CERCIS_FASCICLE_CARD_W_MID）。表面/深度两材质
 *      同名同值。
 *   ② 束内朵位点阵（camellia 朵位点阵复制 + 参数域去相关·**密度按卡窗全带
 *      对账**）：行距 1.00–1.20 v 单位 + 行内点距 0.38–0.46 + 行错位逐行 hash
 *      → 单卡窗〔v 全带 [3.0,5.95] = 2.95 域单位〕期望 ≈5.0–7.7 位（**工程
 *      主域 3–8 朵/束**〔FOC "2-10-clustered" ＝ FRPS「2-10余朵」双源——束内
 *      朵数统计实现位〕——**pittosporum 缺口候选②「非 1 单位跨度需密度对账」
 *      的兑现位**：族先例行距 ≈0.9 为 1 域单位卡窗假设值，本例 2.95 域单位
 *      ⇒ 行距同比上探）；94% 位有花（缺席 = 簇内孔隙——「密簇」读向的
 *      透气位）。
 *   ③ **朵级真比例盘 alpha 并**（族内最小花档直绘）：朵半径 Rb 0.13–0.16
 *      （s 空间归一——2·Rb ≈ 0.26–0.32 卡宽 ⇒ 物理花径 2·Rb·0.04 ≈ **1.04–
 *      1.28cm ⊂ 1–1.3(–1.5)cm 工程主域**〔FOC "Flowers … 1-1.3 cm" 种句硬锚〕；
 *      朵距 0.38–0.48 > 朵径 → 相邻朵盘间隙可见 = 紫红小花密簇的簇内孔隙）。
 *   ④ **假蝶形 = 色点统计档**（裁定 1——**不影响 alpha**，pittosporum 朵级
 *      色层同判：朵级真实裁切破影 pass 亚像素稳定）：**cos5θ 五瓣弱表达**
 *      （免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——pittosporum 同链）瓣谷微暗
 *      tint + **深色中心斑**（r/Rb < 0.34——龙骨瓣深紫斑读向〔fl2 双问承重〕，
 *      深紫暗移 GLSL 派生）+ **红萼深杯色点**（朵基贴生侧小点——红萼短钟状
 *      歪萼读向〔fl1 深杯状萼双问承重〕，紫红锚深红移 GLSL 派生）。**旗瓣
 *      最小内位/瓣不等大/瓣柄几何零承诺**（nandina 果 5–8mm 零承诺同法）；
 *      **蕊 10 内藏零建模**（表达减法位——vs 杜鹃蕊环外伸/山茶蕊连杯）。
 *   ⑤ **花色三端点统计谱（紫红主——FOC "purplish red, pink, or white" 主序
 *      端）**：紫红 0xb03a63 / 玫紫 0xc2528f / 粉 0xe3a8c8；朵谱位 = 卡级偏置
 *      （vLeafRand 同卡窗聚邻）+ 朵级 hash 混合变奏 → 三段 smoothstep mix 链
 *      （粉↔玫紫 ↔ 玫紫↔紫红），紫红带主导 ≈45–50% + 玫紫 ≈30–36% + 粉
 *      ≈16–22%（**无白端**——f. alba 域外记档）。
 *   ⑥ 纸质瓣质感：瓣谷微暗（cos5θ tint）+ 盘缘轻透亮带；roughness 0.72
 *      纸质瓣微泽档（pittosporum 同值——厚质瓣带）。
 *   Mid/Low = 束级 SIMPLE（**束级盘 alpha** Rb·束级 0.43–0.47 + 盘级中心暗
 *      〔朵群密簇中心读向〕+ 谱位统计——朵位点阵/五瓣场/中心斑/萼点随档去
 *      〔影 pass 同判〕；Low 花面壳卡同源消费——3a 花身份 Low 保留判例第五例）。
 *
 * 【互生单叶卡 SDF——阔心形/近圆形包络 + 基部深心形凹 + 先端急尖（3a 单叶卡
 *   契约——族内叶轮廓新语言：差分位改写非新卡式，裁定 4）】
 *   - **单叶卡（1 卡 = 1 叶——3a 契约）**：卡根 = 叶基 v=0 → 卡尖 = 叶尖
 *     v=2.97，t = v/2.97 归一〔顶边 0.03 安全边〕；s = u − 0.5 叶中脉居中
 *     （|s| 对称单叶）；逐叶 hash = aLeafRand（**cerLh 域**）。
 *   - 单叶包络：**阔心形-近圆形-三角状圆形**（峰位指数 0.92–1.16——峰 v ≈
 *     0.46–0.54 中带〔「近圆形或三角状圆形」FOC——近圆中峰〕）+ **开张基
 *     0.78–0.90**（心形基两侧圆耳的包络侧——「基部浅至深心形」宽基端）+
 *     **先端急尖 apex 1.42**（"apex acute" FOC——**谱系第六位**：euonymus
 *     钝圆 0.62 / viburnum 短尖钝头 0.86–0.98 / camellia 短渐尖 1.30 / 杜鹃
 *     1.32 / **本例 1.42 急尖** / rosa 长渐尖 1.55）+ 峰半宽 0.46–0.49 近满
 *     卡宽（卡幅即叶幅——零 ASP 项；真叶宽 ≈ 长 ×1.05–1.1 由 3a 卡 aspect
 *     0.88–0.96 承载）。
 *   - **基部深心形凹 notch 减边位（库内新差分位——族内首例真凹基）**：
 *     「基部浅至深心形」FOC + lf1/lf2 深心形基双问——V 型减边于叶基中带：
 *     深度 0.42–0.58×半宽（**浅至深心形域**逐叶变奏）× 轴向渐隐 [0.08, 0.30]
 *     （凹口纵向 ≈12–18% 叶长）× 横向渐隐（|s|/env ∈ [0.12, 0.50]——凹口
 *     窄 V 形：叶基处包络窄 ⇒ 凹口随之收窄 = 心形 sinus 的自然几何）。
 *   - **全缘零齿载波（absence 锁——pittosporum 先例）**：「叶缘膜质透明」＝
 *     "margin entire"（FOC 属句）——零齿载波为族内叶缘差分结构位，测试锁
 *     absence（无 serr/tooth 载波命名位）。
 *   - **掌状脉色层（High only）**："veins palmate" FOC 属句 + 照片 5–7 条基出
 *     脉双问——中脉微亮 0.16 + 两对主侧脉斜伸弱亮 0.10（±0.52/±1.06 斜率
 *     自叶基放射）+ 弱第三对（±1.52——逐叶 hash 子集，5–7 谱的 7 端）；
 *     渐隐不达缘。纯 ALU。
 *   - **上面亮绿光泽 + 二面性**：基色 leaf 0x40703a 亮绿（**族内最高 G 端**
 *     ——G−R = 48）+ **下面淡绿 tint**（"下面较淡绿" 照片单证——背面 ×(1.10,
 *     1.14, 1.02) 淡化 + 背面糙度 +0.06，全档保留）+ roughness **0.50 纸质
 *     光泽档**（"glossy green" Bean's + "lustrous dark green" NC State——
 *     纸质叶光泽带：革质光亮带 0.44–0.48 之上微差记档）。
 *   - **嫩叶红铜晕弱键控候选（High only）**：lf2 照片 6 月新梢红铜晕——单端
 *     不承重（Spec 疑点 8 记档），逐叶 hash ~12% 子集弱染 0.12（**Step 4 视觉
 *     复核候选**——判读过强即下调/撤除）。
 *   - Mid = **去逐叶塑形变奏版**（峰位/基指/半宽/凹深固定中位——变奏属细节；
 *     包络+凹口+急尖剪影保留——**去细节不改形**：心形凹口为身份承重 Mid 不去
 *     〔vs pittosporum 微凹 Mid 去——亚像素位与身份位之别〕）；Low = **椭圆+
 *     浅凹版**（包络退化 hw·sin(πt) + 固定浅凹 0.24——远距心形身份的剪影残读
 *     位，逐叶 hash 保留变奏通道）。
 *
 * 【皮语言不立号第九例维持（裁定 6——皮孔细点进弱表达位）——枝龄 v 域门控
 *   第九式·两段强对比档】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第九消费者）**：v∈[6.0,6.5)
 *     老灰白-灰褐 ↔ v∈[6.5,6.97] 嫩红褐-暗红褐，smoothstep(6.42, 6.58) 中带
 *     过渡；3a 冻结编码 v = 6.0 + ageNorm·0.97（老 0 → 嫩 1）。色端：老灰白-
 *     灰褐 0x8b8578（"Bark and branchlets grayish white" FOC ＝「树皮和小枝
 *     灰白色」FRPS 双源 + hab1 照片灰褐端合并基调带〔Spec 疑点 3 收敛〕）↔
 *     嫩红褐 0x7d4030（"dark reddish brown, zigzag" NC State + 照片 young
 *     twigs reddish-brown 双源）——**两段强对比无中段**（裁定 6：老亮嫩暗
 *     ——方向与 camellia 相同〔嫩暗老亮〕、对比更强一档〔camellia 弱色差档
 *     R−G 差 35→11；本例 61→17——**干生花近景载体可见性权重高**：老干皮面
 *     即花束背景幕〕）。
 *   - **皮孔细点弱表达（High only）**：hab1 照片灰褐带细点皮孔双问——grid
 *     hash 点列 ×0.13 微亮（皮孔细点在灰白-灰褐皮上读浅点端；密度/亮度工程
 *     档，**Step 4 视觉复核候选**）+ **零纵裂/剥落/毛被纹理**（光滑-浅纹档
 *     absence 锁）+ 平滑低纹理微变 ±4% + 基部弱暗化（3.2m 锚等比 0.20–1.20m
 *     带 ×0.35，High）；苔藓/地衣不做。roughness 0.62 光滑浅纹档（干生花
 *     近景载体——camellia 0.63 同带微差）。
 *
 * 【风动两层——3.2m 中大灌木上段档 + 卡种域路由两档（uv.y 阈值 3.0 域卡种
 *   路由；束卡花轻质高频低幅族惯例）】整丛缓摆 ~0.21Hz / 顶梢 ~2.6cm（**3.2m
 *   中大灌木上段档**：摆幅 0.026〔camellia/hibiscus 中大档 0.024 < 0.026 <
 *   viburnum 大灌木档 0.030——3.2m 体量插值档记档〕；频率 1.29〔大体量微慢
 *     ——1.31 与 1.26 之间〕；aSeed 个体相位，hash 常数 119.713/93.419 与
 *   先例相位流去相关〕+ 卡级快颤两档域路由：**束卡 = 高频低幅档 17–25 rad/s
 *   × ≤3.0mm**（花轻质档——rosa/hibiscus/杜鹃/pittosporum/viburnum 花卡族
 *   惯例同值〕∥ **单叶卡 = 中频中幅档 10–15 rad/s × ≤6.2mm**（0.055–0.095m
 *   纸质大卡惯量档——camellia 革质中大卡 0.0050 之上〔纸质轻质上探〕、
 *   nandina 大平展卡 0.0075 之下〔大卡惯量下压〕的折衷〕；皮组 aBend 恒 0
 *   恒静。**树高锚 3.2m profile 单源直读**（×0.3125——3c species 表同源
 *   漂移锁）。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【CER_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取多数
 *   档常数转录：default 卡位束卡 ≈440–840 ∥ 残叶 ≈225–610 → canopy 单式 =
 *   **束卡档**（default 承重位）+ foliage 单式 = 单叶卡档——双行转录记档〕
 *   ① 树高锚 3.2 m（倒数 0.3125——species 表/漂移锁同源）；② 缓摆摆幅 0.026
 *   （3.2m 中大灌木上段档）；③ 缓摆频率 1.29 Hz 级；④ 整丛相位 hash 常数
 *   119.713（偏移 6.8）；⑤ 快颤相位 hash 常数 93.419（偏移 7.9）；⑥ 单叶卡
 *   幅值 0.0062（≤6.2mm）；⑦ 束卡幅值 0.0030（≤3.0mm——花轻质族惯例）；⑧
 *   单叶卡频率带 10.0 + 5.0（10–15 rad/s）；⑨ 束卡频率带 17.0 + 8.0
 *   （17–25 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂分量 0.18 + 法线扑 0.9。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：束卡 High = 朵位点阵 + 朵级真比例盘并 + cos5θ 五瓣色层
 *     + 中心斑/萼点 + 三端点谱紫红主导 + 纸质瓣 tint）/ Mid/Low 束卡 SIMPLE
 *     （束级盘 + 盘级中心暗 + 谱位统计）；叶域 High = 全形（阔心形包络 + 深
 *     心形凹 + 急尖 + 掌状脉色层 + 嫩叶红铜晕弱键控 + 叶团 + 二面 tint）/
 *     Mid = 去逐叶塑形变奏 + 去脉/铜晕/叶团（透射 High/Mid 保留）/ Low =
 *     椭圆浅凹版 + 去透射，片元零噪声。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶色两卡同源冻结）；花域
 *     分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 皮孔细点弱表达 + 基部弱暗化；Mid =
 *     平滑微变 + 两段分置（皮孔点/暗化随档去——中距身份 = 枝龄两段色分置）；
 *     Low = 色调均值化 + 两段分置（远距剪影项三档保留——冠缘红褐嫩枝 vs
 *     灰白老干），零噪声采样。
 *   - depth：单叶卡 SDF 档内同步（High = 全形 / Mid = 固定中位版 / Low =
 *     椭圆浅凹版）+ 束卡 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0 →
 *     step(0.0001) mix + v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；
 *     不随 preset 分叉。
 *   - customProgramCacheKey：'cercis:canopy'[:level][:preset] /
 *     'cercis:bark'[:level] / 'cercis:canopy-depth'[:level]（canopy 6 键 ×
 *     '+dither' 后缀 + bark 3 键 +dither + depth 3 键裸 = 12 键全异；
 *     cercis 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     单叶卡 SDF（包络 pow×2 + 凹口 ALU + 逐叶 hash ≈ 2.5×）+ 色合成（变奏/
 *     掌状脉×3 对/两面差/透射/铜晕 ≈ 2×）≈ **7.5×**（单叶卡轻路径——叶形
 *     比例由卡 aspect 承载的契约红利）；束卡路径 = 朵位点阵 ≈ 1.5× + 朵级
 *     盘并 + cos5θ z⁵ 链（z²/z⁴ 复乘 + Re5 ≈ 2×）+ 色合成（三端点 + 中心斑/
 *     萼点 ≈ 1.5×）≈ **5×** → 取 **7.5×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 + 皮孔 grid hash ALU ≈
 *     1.5× ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 单叶卡 SDF + 束卡束级盘 纯 ALU ≈ **5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（复数幂 z⁵ 链免 atan + 单叶 |s| 对称包络免极坐标）。
 *
 * 【镜像偏离记档（vs camellia/pittosporum 复制源——简报明示项，非契约破例）】
 *   ① vs camellia 叶卡：**阔心形包络 + 基部深心形凹**（vs 椭圆中峰无凹——
 *      族内叶轮廓新语言：开张基 0.78–0.90 + notch 减边 0.42–0.58×半宽）+
 *      **急尖 1.42**（vs 短渐尖 1.30——谱系邻位一档之上）+ **全缘零齿**
 *      （vs 细锯齿 81.68——absence vs presence 反转）+ **掌状脉**（vs 羽状
 *      中脉+侧脉——放射斜率车道族内新差分位）+ 纸质 0.50（vs 革质 0.44）+
 *      Mid 分档语义 = 去逐叶塑形变奏（vs 去锯齿——本例 SDF 无载波可去）。
 *   ② vs camellia/pittosporum 花卡：**统计束卡**（1 卡 = 1 束——朵位点阵
 *      密度上探 4.3–6.6 位/卡窗 vs camellia ≈1 朵真比例卡；束级 SIMPLLE 盘）
 *      + **族内最小花档真比例盘**（2·Rb ≈ 0.26–0.32 卡宽 vs camellia 0.88–
 *      0.96——束卡宽即簇展布的换算记档）+ **五瓣弱表达色层**（cos5θ——vs
 *      camellia cos6θ 朵级 alpha 场：色点统计档无瓣级 alpha 承诺）+ **三端
 *      点谱无白端**（vs camellia 四端点含白稀）+ **中心斑/萼点 GLSL 派生**
 *      （vs camellia 蕊环连杯黄锚——本例蕊 10 内藏减法位无蕊色锚）。
 *   ③ 皮：**两段第九式强对比档**（老灰白-灰褐亮端 ↔ 嫩红褐暗端——段间
 *      R−G 差 61→17 vs camellia 35→11 弱色差档——对比更强一档）+ **皮孔细点
 *      微亮端**（vs camellia 黑色皮孔微暗端——灰白皮上浅点读向）+ roughness
 *      0.62（vs camellia 0.63 微差——干生花近景载体）。
 *   ④ 风动：**3.2m 上段档摆幅 0.026**（vs camellia/hibiscus 0.024 中大档
 *      ——3.2m 体量插值）+ **束卡高频低幅回惯例**（≤3.0mm——vs camellia
 *      大花低频高幅 5.8mm 上探：束级小花簇轻质，族内主流档回归）+ 单叶大卡
 *      0.0062（纸质大卡——camellia 革质中大卡 0.0050 与 nandina 大平展
 *      0.0075 之间）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 阔心形包络为归一坐标固定帧（真叶长宽比 0.88–0.96 全谱带由 3a 卡幅域
 *      承载——SDF 侧零逐卡 aspect 通道，camellia/杜鹃同判）；
 *   ② 束卡朵位点阵卡窗截断（周期场边界朵盘可被卡缘截半——0.7–1.2px/朵亚
 *      分辨率下统计无害；2m 超近帧边界朵半盘可见为已知取舍，Step 4 判读
 *      异议则议卡内居中偏置）；
 *   ②′ **花卡 v 全带 ×ASP=1/0.85 的竖向压缩族级记档**（族冻结比按「1 域单位
 *      卡窗」标定，几何侧全系（rosa/杜鹃/hibiscus/pittosporum/camellia）按
 *      全带 [3.0,5.95] 赋 v ⇒ 花图案竖向物理比例 ≈0.29×（近景朵读为横向
 *      2–3:1 椭圆——014.8 camellia 像素 VLM 复核实证族级现状）；本例沿冻结
 *      比不改（族内横向一致性优先 + 密度已按全带对账），**密度对账法与竖向
 *      比例修正归族级收口统一裁定**（全族同步改，不单资产先行）；
 *   ③ 假蝶形旗瓣最小内位/瓣不等大/瓣柄不分辨（色点统计档零几何承诺——
 *      裁定 1 记档；朵级 5–8px 判读预算下不可辨）；
 *   ④ 蕊 10 内藏零建模（表达减法位——vs 杜鹃蕊环/山茶蕊连杯）；
 *   ⑤ 皮孔细点密度/亮度与嫩叶红铜晕键控率为工程档（hab1/lf2 单端照片弱读
 *      ——Step 4 视觉复核候选）；
 *   ⑥ 束簇朵数统计带 4.3–6.6 位/卡窗（「2-10 余朵」工程主域 3–8 的统计近似
 *      ——posHash 逐簇变奏归 3a 站位密度；材质侧卡窗统计带记档）。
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
 *   default=盛花紫红混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   CERCIS_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { CERCIS_SLOT0_PROFILE, CERCIS_PRESET_COLOR_ANCHORS, type CercisPresetColorAnchors } from './cercisShapeProfile';
import { CERCIS_FASCICLE_CARD_W_MID } from './cercisGeometry';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`cercis 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile 单源直读 + 几何单源 import——DAG 上游）────────────────

/**
 * 束卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * cercisGeometry 派生〔束径推导初值域 [0.032, 0.048] 中值 = 0.04——卡宽 ≈ 簇
 * 展布 0.03–0.05m 档，014.9 裁定 1；3a 探针终定〕；camellia/pittosporum 同型
 * DAG——几何侧为真相源，本文件禁双写；**合并对账归 3c 派遣前主代理**）。
 */
export { CERCIS_FASCICLE_CARD_W_MID };

/** 束卡各向同性比（t 域单位→s 卡宽单位折算）：卡长/卡宽 = 1/0.85（家族花卡冻结比——cerasifera/persica/yedoensis/mume/hibiscus/rosa/rhododendron/camellia 一致） */
const CER_FASCICLE_ASP = 1 / 0.85;

/**
 * 树高锚（风动摆幅归一 / 冠基带参考）：**3.2m profile 单源直读**（slot-0
 * heightDomain [3.1, 0.2] 域中值——任务书裁定 8 体量主域中值段偏下 V 形开张
 * 折衷档；**3c species 表同源锚·漂移锁**；pittosporum/rhododendron 同型 DAG
 * 无独立锚值；3c 实测后偏差 >2% 归校准轮同步回调〔回调位 = CER_WIND
 * position.y 行 + CER_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.026 / 频率
 * 1.29 为绝对物理量不随锚联动）。
 */
const CER_TREE_HEIGHT = CERCIS_SLOT0_PROFILE.heightDomain[0] + CERCIS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（**profile 上游 = CERCIS_PRESET_COLOR_ANCHORS**——八键冻结表
//    第五例；花谱三端点 + 叶亮绿 + 枝龄两段〔twig/oldStem = profile
//    stemMaterial 单源再导出〕+ 冠色双键；GLSL 绝对赋值 / 构造色 / 3a swatch /
//    3c 冠色行全部经该表）──────────────────────────────────────────────────────

export { CERCIS_PRESET_COLOR_ANCHORS };
export type { CercisPresetColorAnchors };


/** 叶卡基色：上面亮绿-深绿有光泽 #40703a（leaf——default 近零残留叶面 ∥ foliage 全叶载两卡同源；"glossy green" Bean's + "lustrous dark green" NC State） */
export const CERCIS_LEAF_CARD_COLOR = CERCIS_PRESET_COLOR_ANCHORS.leaf;
/** 花谱紫红端 #b03a63（flowerPurpleRed——**主读向**：FOC "purplish red" 主序端 + FRPS「紫红色」主锚；default 谱主位） */
export const CERCIS_FLOWER_PURPLE_RED_COLOR = CERCIS_PRESET_COLOR_ANCHORS.flowerPurpleRed;
/** 花谱玫紫端 #c2528f（flowerMagenta——hab1/hab2/fl2 照片 magenta-pink/red-purple 双问端；谱内中频端） */
export const CERCIS_FLOWER_MAGENTA_COLOR = CERCIS_PRESET_COLOR_ANCHORS.flowerMagenta;
/** 花谱粉端 #e3a8c8（flowerPink——FRPS「或粉红色」+ NC State Pink-Purple/Lavender 园艺谱粉带；谱内低频端。**无白端**——f. alba 域外记档） */
export const CERCIS_FLOWER_PINK_COLOR = CERCIS_PRESET_COLOR_ANCHORS.flowerPink;
/** 嫩枝红褐-暗红褐 #7d4030（twig——枝龄两段嫩端暗色 + profile stemMaterial 单源；"dark reddish brown, zigzag" NC State） */
export const CERCIS_TWIG_COLOR = CERCIS_PRESET_COLOR_ANCHORS.twig;
/** 老干灰白-灰褐 #8b8578（oldStem——两段老端亮色 + bark 基色记账位 + profile stemMaterial 单源；"grayish white" FOC＝FRPS 双源） */
export const CERCIS_OLD_STEM_COLOR = CERCIS_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a CERCIS_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type CercisMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(CERCIS_LEAF_CARD_COLOR);
const purpleRedLinear = new THREE.Color(CERCIS_FLOWER_PURPLE_RED_COLOR);
const magentaLinear = new THREE.Color(CERCIS_FLOWER_MAGENTA_COLOR);
const pinkLinear = new THREE.Color(CERCIS_FLOWER_PINK_COLOR);
const twigLinear = new THREE.Color(CERCIS_TWIG_COLOR);
const oldStemLinear = new THREE.Color(CERCIS_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 3.2m 中大灌木上段档（aSeed 个体相位）+ 卡级快颤两档
 * **卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：束卡高频低幅（花轻质档
 * ——族惯例同值）/ 单叶卡中频中幅（0.055–0.095m 纸质大卡惯量档）。公式方法沿
 * 先例验收配方；数值记档：hash 常数 119.713/93.419（与先例相位流去相关）+
 * 树高锚 **3.2m profile 单源直读**（×0.3125——3c species 表同源漂移锁；摆幅
 * 0.026 / 频率 1.29 为绝对物理量不随锚联动——0.026 = 3.2m 中大上段插值档
 * 〔camellia/hibiscus 0.024 < 0.026 < viburnum 0.030〕）。
 */
const CER_WIND = /* glsl */ `
// cercis wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float cerWindPhase = fract(sin(aSeed * 119.713 + 6.8) * 43758.5453);
float cerWindH = clamp(position.y * ${fmt(1 / CER_TREE_HEIGHT)}, 0.0, 1.0); // /3.2m 同源锚（profile slot-0 heightDomain [3.1, 0.2] 域中值直读——3c species 表同源漂移锁）
float cerSway = cerWindH * cerWindH * 0.026 * sin(uTime * 1.29 + cerWindPhase * 6.28318 + cerWindH * 1.4); // 摆幅 0.026 3.2m 中大灌木上段插值档（camellia/hibiscus 0.024 < 0.026 < viburnum 0.030）/ 频率 1.29 大体量微慢（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落束卡档但 aBend ≡ 0 恒静）：束卡高频低幅（花轻质档 17–25 rad/s × ≤3.0mm——族惯例同值）/ 单叶卡中频中幅（0.055–0.095m 纸质大卡惯量 10–15 rad/s × ≤6.2mm——camellia 革质中大卡 0.0050 与 nandina 大平展 0.0075 折衷）
float cerIsFlower = step(3.0, uv.y);
float cerFlutterPhase = fract(sin((aSeed + aLeafRand) * 93.419 + 7.9) * 43758.5453);
float cerFlutterAmp = mix(0.0062, 0.0030, cerIsFlower); // 中频中幅 ≤6.2mm（纸质大卡）/ 高频低幅 ≤3.0mm（束卡花轻质）
float cerFlutterW = mix(10.0 + 5.0 * cerFlutterPhase, 17.0 + 8.0 * cerFlutterPhase, cerIsFlower); // 10–15 / 17–25 rad/s 两档
float cerFlutter = aBend * cerFlutterAmp * sin(uTime * cerFlutterW + cerFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (cerSway + cerFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(cerSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * cerFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const CER_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 互生单叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 紫荆互生单叶卡覆盖率·High 全形（单叶卡 uv——**3a 冻结契约：v∈[0.0,2.97] 单叶
 * 卡域，卡根〔叶基〕v=0 → 卡尖〔叶尖〕v=2.97，1 卡 = 1 叶**；**u = 卡内横向
 * 空间坐标 [0,1]（s = u − 0.5 叶中脉居中——族级契约，非周期单叶图案必须卡内
 * 坐标，零方案 A 零世界投影〔014.1 修复轮〕**；逐叶 hash 源 = **aLeafRand**
 * 〔单叶卡逐叶 = 逐卡——cerLh 域〕）：单叶包络 = **阔心形-近圆形**（峰位指数
 * 0.92–1.16 近圆中带——「近圆形或三角状圆形」FOC）+ 开张基 0.78–0.90（心形
 * 基圆耳侧）+ **先端急尖 apex 1.42**（"apex acute"——谱系第六位）+ 峰半宽
 * 0.46–0.49 近满卡宽（**卡幅即叶幅——卡 aspect〔0.88–0.96，族内第二例
 * sub-1.0〕承载真叶宽 ≈ 长 ×1.05–1.1，SDF 归一坐标零 ASP 项**）+ **基部深
 * 心形凹 notch 减边位**（0.42–0.58×半宽逐叶变奏——「基部浅至深心形」FOC +
 * lf1/lf2 深心基双问：族内叶轮廓新语言）+ **全缘零齿载波**（"margin entire"
 * ——absence 锁）。**零 facVnoise 引用是深度材质不挂噪声库的前提**（引入即
 * 深度编译暴雷——保护性约束）；返回近似符号距离的覆盖率坡（edge/0.016——
 * 大卡 AA 口径）。out 参三通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 */
const CER_LEAF_SDF = /* glsl */ `
float cerLeafAlpha(vec2 cerUv, float cerR, out float cerLw, out float cerLv, out float cerLh) {
  cerLw = 0.0; cerLv = 0.5; cerLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float cerS = cerUv.x - 0.5; // 卡内横向空间坐标（叶中脉居中——族级契约 u−0.5；互生单叶左右对称 |s| 消费）
  float cerT = clamp(cerUv.y / 2.97, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖（卡根 = 叶基 / 卡尖 = 叶尖——3a 单叶卡冻结契约；顶边 0.03 安全边）
  float cerH = fract(sin(cerR * 87.3 + 41.9) * 43758.5453); // 逐叶（= 逐卡）hash——inline sin-hash 非噪声库（cerLh 域：hue 中心阻尼 ∥ luma 单边式第五例沿 camellia 链）
  // 阔心形-近圆形包络（峰位近圆中带——「近圆形或三角状圆形」FOC；卡幅即叶幅：真叶宽 ≈ 长 ×1.05–1.1 由 3a 卡 aspect〔0.88–0.96〕承载）
  float cerPw = mix(0.92, 1.16, fract(cerH * 5.13)); // 峰位指数（峰 v ≈ 0.46–0.54 近圆中带）
  float cerEb = mix(0.78, 0.90, fract(cerH * 7.37)); // 基指数 0.78–0.90（开张基——心形基两侧圆耳的包络侧，宽于 camellia 阔楔 0.84–0.92）
  float cerHw = 0.46 + 0.03 * fract(cerH * 3.71); // 峰半宽 0.46–0.49（AA 余量近满卡宽——峰位叶幅 ≈ 0.92–0.98 卡宽）
  float cerEnv = cerHw * pow(sin(3.14159 * pow(cerT, cerPw)), mix(cerEb, 1.42, smoothstep(0.30, 0.94, cerT))); // 包络：开张心形基 → 急尖先端（apex 1.42——"apex acute" FOC 谱系第六位：camellia 1.30 / 杜鹃 1.32 / rosa 1.55 之间急尖档）
  // 基部深心形凹 notch 减边位（族内叶轮廓新语言——「基部浅至深心形」FOC + lf1/lf2 深心基照片双问）：V 型减边于叶基中带，深度 0.42–0.58×半宽（浅至深域逐叶变奏）× 轴向渐隐 [0.08,0.30] × 横向渐隐（|s|/env ∈ [0.12,0.50]——凹口窄 V：叶基处包络窄凹口随之收窄 = 心形 sinus 自然几何）
  float cerNd = 0.42 + 0.16 * fract(cerH * 9.13); // 凹口深度系数（浅至深心形域）
  float cerNotch = cerNd * cerHw * (1.0 - smoothstep(0.08, 0.30, cerT)) * (1.0 - smoothstep(0.12, 0.50, abs(cerS) / max(cerEnv, 0.0001)));
  float cerEdge = cerEnv - abs(cerS) - cerNotch; // 单叶轮廓（|s| 对称 + 基部心形减边；全缘零齿载波——absence 锁）
  cerLw = clamp(abs(cerS) / max(cerEnv, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉/掌状脉色层消费；按包络归一）
  cerLv = cerT; // 叶内纵向（掌状脉放射车道消费）
  cerLh = cerH; // 逐叶 hash（变奏色层消费——cerLh 域）
  return clamp(cerEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽 0.016——单叶大卡 AA 口径
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**去逐叶塑形变奏版**：峰位/基指/半宽/
 * 凹深固定中位——变奏属细节；包络 + 深心形凹 + 急尖剪影保留——**去细节不改
 * 形**：心形凹口为身份承重 Mid 不去〔vs pittosporum 微凹 Mid 去——亚像素位与
 * 身份位之别〕）。与 High 同函数名同签名，深度材质按档取用。零 facVnoise
 * （深度同源前提）。
 */
const CER_LEAF_SDF_MID = /* glsl */ `
float cerLeafAlpha(vec2 cerUv, float cerR, out float cerLw, out float cerLv, out float cerLh) {
  cerLw = 0.0; cerLv = 0.5; cerLh = 0.0;
  float cerS = cerUv.x - 0.5;
  float cerT = clamp(cerUv.y / 2.97, 0.001, 0.999);
  float cerH = fract(sin(cerR * 87.3 + 41.9) * 43758.5453);
  float cerPw = 1.04; // 固定中位（去逐叶塑形变奏——近圆中峰剪影保留）
  float cerEb = 0.84;
  float cerHw = 0.475;
  float cerEnv = cerHw * pow(sin(3.14159 * pow(cerT, cerPw)), mix(cerEb, 1.42, smoothstep(0.30, 0.94, cerT)));
  float cerNotch = 0.50 * cerHw * (1.0 - smoothstep(0.08, 0.30, cerT)) * (1.0 - smoothstep(0.12, 0.50, abs(cerS) / max(cerEnv, 0.0001))); // 凹深固定中位（心形身份 Mid 不去）
  float cerEdge = cerEnv - abs(cerS) - cerNotch;
  cerLw = clamp(abs(cerS) / max(cerEnv, 0.0001), 0.0, 1.5);
  cerLv = cerT;
  cerLh = cerH;
  return clamp(cerEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**椭圆 + 浅凹版**：远距「单叶形不可辨」
 * Spec §7 牺牲顺序——去峰位/急尖塑形两级细化（包络退化 hw·sin(πt) 椭圆）+
 * 固定浅凹 0.24（**心形身份的剪影残读位**——远距丛冠缘心形轮廓弱保留记档），
 * 逐叶 hash 与 High 逐字同源——去细节不改形；片元零噪声先天成立）。
 */
const CER_LEAF_SDF_LOW = /* glsl */ `
float cerLeafAlpha(vec2 cerUv, float cerR, out float cerLw, out float cerLv, out float cerLh) {
  cerLw = 0.0; cerLv = 0.5; cerLh = 0.0;
  float cerS = cerUv.x - 0.5;
  float cerT = clamp(cerUv.y / 2.97, 0.001, 0.999);
  float cerH = fract(sin(cerR * 87.3 + 41.9) * 43758.5453); // 逐叶 hash（与 High 逐字同源——变奏通道保留）
  float cerHw = 0.46 + 0.03 * fract(cerH * 3.71);
  float cerEnv = cerHw * sin(3.14159 * cerT); // 椭圆包络（去峰位/急尖塑形——远距单叶剪影）
  float cerNotch = 0.24 * cerHw * (1.0 - smoothstep(0.08, 0.26, cerT)) * (1.0 - smoothstep(0.14, 0.50, abs(cerS) / max(cerEnv, 0.0001))); // 固定浅凹（心形身份远距剪影残读）
  float cerEdge = cerEnv - abs(cerS) - cerNotch;
  cerLw = clamp(abs(cerS) / max(cerEnv, 0.0001), 0.0, 1.5);
  cerLv = cerT;
  cerLh = cerH;
  return clamp(cerEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 干生束花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 束卡结构核心（方案 A 平移不变——camellia 朵位点阵复制 + 密度上探至束级参数
 * 域去相关）：cerFSpread = 横向坐标重建（**束位点阵周期前提成立**：束卡 =
 * 干生花束的统计场——位点阵任取最近点自然折叠任意 s）；**零 facVnoise**
 * （inline sin-hash ALU——深度同源红线）。v 采原始域坐标（平移不变场——卡内
 * 任意 v 窗口统计等价，对 3a 卡 v 基位稳健；束卡 v 跨度 ≈1 域单位假设——
 * pittosporum 同型记档）。
 */
const CER_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A）：束卡 uv.u = 逐卡相位（序内同值，非空间坐标——花木族花卡契约；与 aLeafRand 同值双消费——3a 冻结接口），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/束卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关；归一分母单源 = CERCIS_FASCICLE_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float cerFSpread(vec3 cerFWPos, vec3 cerFWNrm) {
  return dot(cerFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), cerFWNrm))) / ${fmt(CERCIS_FASCICLE_CARD_W_MID)};
}
// 束内朵位点阵（干生束统计实现——1 卡 = 1 干生花束：行距 1.00–1.20 v 单位 + 行内点距 0.38–0.46 + 行错位逐行 hash → 单卡窗〔v 全带 [3.0,5.95] = 2.95 域单位〕期望 ≈5.0–7.7 位 ×94% ≈4.7–7.2 朵〔工程主域 3–8 朵/束——FOC "2-10-clustered"＝FRPS「2-10余朵」双源〕；**行距按卡窗全带密度对账标定**——pittosporum 契约缺口候选②「3a 采非 1 单位跨度需密度对账」的兑现位：族先例位点阵行距 ≈0.9 为「1 域单位卡窗」假设值，本例卡窗实测 2.95 域单位 ⇒ 行距 ×2.95/2.5 对账；94% 位有花〔缺席 = 簇内孔隙——密簇透气位〕）
vec4 cerFSite(float cerFS, float cerFT, float cerFPh) {
  float cerFSigT = 1.00 + 0.20 * fract(cerFPh * 7.3 + 0.41); // 朵位行距 1.00–1.20 v 单位（卡窗全带 2.95 域单位密度对账——束级朵数统计位）
  float cerFSigS = 0.38 + 0.08 * fract(cerFPh * 6.1 + 0.23); // 行内点距
  float cerFKy = floor(cerFT / cerFSigT + 0.5);
  float cerFRh = fract(sin(cerFKy * 293.3 + 37.9 + cerFPh * 7.3) * 43758.5453); // 逐行 hash（错位去相关）
  float cerFTv = cerFT - cerFKy * cerFSigT; // 距最近点行有符号纵距
  float cerFTc = (cerFS - cerFRh * cerFSigS) / cerFSigS;
  float cerFKm = floor(cerFTc + 0.5);
  float cerFL = (cerFTc - cerFKm) * cerFSigS; // 距最近点心有符号横距
  float cerFHm = fract(sin((cerFKy * 7.0 + cerFKm) * 293.3 + 37.9 + cerFPh * 6.1) * 43758.5453); // 逐点 hash（u 相位通道——每卡束内排布差异）
  float cerFPresent = step(0.06, fract(cerFHm * 7.3)); // 94% 点位有花
  return vec4(cerFL, cerFTv * ${fmt(CER_FASCICLE_ASP)}, cerFHm, cerFPresent);
}
`;

/**
 * 束卡覆盖率（High 全形——**朵级真比例盘 alpha 并直接驱动 alpha**）：alpha =
 * 最近朵位朵盘（Rb 0.13–0.16——**族内最小花档真比例直绘**：2·Rb ≈ 0.26–0.32
 * 卡宽 ⇒ 物理花径 ≈ 1.04–1.28cm ⊂ 1–1.3(–1.5)cm〔FOC 种句硬锚〕；朵距 >
 * 朵径 → 簇内孔隙可见）。**假蝶形 = 色点统计档**（裁定 1——色层不影响
 * alpha，pittosporum 朵级色层同判）：**cos5θ 五瓣弱表达**（免 atan 复数幂
 * z→z²→z⁴→z⁵ 正确链——Re(z⁵) = Re(z⁴·z)；瓣谷微暗 tint）+ **深色中心斑**
 * （r/Rb < 0.34——龙骨深紫斑读向〔fl2 双问〕）+ **红萼深杯色点**（朵基贴生
 * 侧——红萼短钟状歪萼读向〔fl1 深杯状萼〕）。**旗瓣最小内位/瓣不等大/瓣柄
 * 几何零承诺**（nandina 果同法）；**蕊 10 内藏零建模**（表达减法位）。
 * out 参四通道无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise
 * 零 atan（深度同源红线）。
 */
const CER_FLOWER_ALPHA = /* glsl */ `
float cerFlowerAlpha(vec2 cerFUv, float cerFS, float cerFRand, out float cerFVar, out float cerFCtr, out float cerFPetT, out float cerFCyx) {
  cerFVar = 0.5; cerFCtr = 0.0; cerFPetT = 1.0; cerFCyx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float cerFT = cerFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float cerFPh = cerFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 cerFSi = cerFSite(cerFS, cerFT, cerFPh);
  vec2 cerFBp = vec2(cerFSi.x, cerFSi.y); // 朵内坐标（各向同性折算）
  float cerFD = length(cerFBp); // 距点心
  float cerFRb = 0.13 + 0.03 * fract(cerFSi.z * 6.11); // 朵半径 0.13–0.16（族内最小花档真比例直绘——2·Rb·卡宽 ≈ 1.04–1.28cm ⊂ FOC 1–1.3cm 种句硬锚）
  // 五瓣弱表达（免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——pittosporum 同链；假蝶形 = 色点统计档：色层不影响 alpha）
  float cerFRot = fract(cerFSi.z * 7.61) * 6.28318; // 逐朵旋转（与在场 hash 去相关）
  float cerFCR = cos(cerFRot);
  float cerFSR = sin(cerFRot);
  vec2 cerFZ = vec2(cerFBp.x * cerFCR + cerFBp.y * cerFSR, cerFBp.y * cerFCR - cerFBp.x * cerFSR); // 朵内旋转
  vec2 cerFZ2 = vec2(cerFZ.x * cerFZ.x - cerFZ.y * cerFZ.y, 2.0 * cerFZ.x * cerFZ.y); // z²
  vec2 cerFZ4 = vec2(cerFZ2.x * cerFZ2.x - cerFZ2.y * cerFZ2.y, 2.0 * cerFZ2.x * cerFZ2.y); // z⁴ = (z²)²
  float cerFRe5 = cerFZ4.x * cerFZ.x - cerFZ4.y * cerFZ.y; // Re(z⁵) = Re(z⁴·z)——正确链终点
  float cerFR2 = max(dot(cerFBp, cerFBp), 0.000001);
  float cerFC5 = cerFRe5 / (cerFR2 * cerFR2 * sqrt(cerFR2)); // cos5θ（五瓣角载波——|z|⁵ = (r²)²·r；朵心 0 除守卫）
  float cerFPet = 0.5 + 0.5 * cerFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // 色通道四路（var 三端点谱位 / ctr 深色中心斑 / petT 五瓣弱表达 tint / cyx 萼红点）不影响 alpha 形状、只乘色
  cerFVar = cerFSi.w * clamp(0.58 + (fract(cerFSi.z * 4.53) - 0.5) * 0.80 + (fract(cerFRand * 6.17) - 0.5) * 0.40, 0.0, 1.0); // 谱位（中心 0.58 紫红主位——卡偏置 + 朵 hash 混合）
  float cerFRr = cerFD / max(cerFRb, 0.0001); // 朵内径向（Rb 归一）
  cerFCtr = (1.0 - smoothstep(0.16, 0.34, cerFRr)) * cerFSi.w; // 深色中心斑（龙骨瓣深紫斑读向——fl2 双问承重）
  cerFPetT = (mix(0.86, 1.0, pow(cerFPet, 0.6))) * cerFSi.w + (1.0 - cerFSi.w); // 五瓣弱表达（瓣谷微暗——结构外中性 1.0）
  vec2 cerFCyxP = cerFBp - vec2(0.0, 0.52 * cerFRb); // 朵基贴生侧（萼位点——红萼短钟状读向）
  cerFCyx = (1.0 - smoothstep(0.10, 0.22, length(cerFCyxP) / cerFRb)) * cerFSi.w; // 萼红点（fl1 深杯状萼双问承重）
  float cerFDisc = mix(-1.0, cerFRb - cerFD, cerFSi.w); // 朵盘 alpha（真比例盘——朵距 > 朵径 = 簇内孔隙）
  return clamp(cerFDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 束卡覆盖率（Mid/Low 简版）：alpha 核心 = **束级盘**（Rb 上探 0.43–0.47——
 * 束级剪影：朵盘并的中距合并读向；位点阵结构保留〔盘心最近位〕、朵级盘/五瓣
 * 场/中心斑/萼点随档去〔影 pass 不吃朵级账同判〕）；色通道降为束级统计
 * （var 谱位 + 盘级中心暗——朵群密簇中心读向）。深度材质三档同体取用本版；
 * Low 花面壳卡同源消费（3a 花身份 Low 保留判例第五例——远读花色冠混相经花面
 * 壳卡承载）。
 */
const CER_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float cerFlowerAlpha(vec2 cerFUv, float cerFS, float cerFRand, out float cerFVar, out float cerFCtr, out float cerFPetT, out float cerFCyx) {
  cerFVar = 0.5; cerFCtr = 0.0; cerFPetT = 1.0; cerFCyx = 0.0;
  float cerFT = cerFUv.y;
  float cerFPh = cerFUv.x;
  vec4 cerFSi = cerFSite(cerFS, cerFT, cerFPh);
  vec2 cerFBp = vec2(cerFSi.x, cerFSi.y);
  float cerFD = length(cerFBp);
  float cerFRb = 0.43 + 0.04 * fract(cerFSi.z * 6.11); // 束级盘半径（朵盘并的中距合并——束级剪影）
  float cerFDr = cerFD / max(cerFRb, 0.0001); // 束级径向归一
  cerFVar = cerFSi.w * clamp(0.58 + (fract(cerFSi.z * 4.53) - 0.5) * 0.80 + (fract(cerFRand * 6.17) - 0.5) * 0.40, 0.0, 1.0); // 谱位统计（与 High 逐式）
  cerFCtr = (1.0 - smoothstep(0.20, 0.44, cerFDr)) * 0.60 * cerFSi.w; // 盘级中心暗（朵群密簇中心读向——束级残读）
  float cerFDisc = mix(-1.0, cerFRb - cerFD, cerFSi.w); // 束级盘 alpha
  return clamp(cerFDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽与 High 同步
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 互生单叶卡
 * SDF 裁切（档内同步：High = 全形 / Mid = 固定中位版 / Low = 椭圆浅凹版）/
 * v∈[3.0, 6.0) 束卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0
 * rand 守卫双保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡
 * 共享深度链——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe
 * 「深度色无关」先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复
 * 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const CER_DEPTH_ALPHA = /* glsl */ `
float cerDepthAlpha(vec2 cerUv, float cerRand) {
  float cerD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (cerUv.y < 3.0) {
    float cerDLw = 0.0; float cerDLv = 0.5; float cerDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    cerD = mix(1.0, cerLeafAlpha(vec2(cerUv.x, cerUv.y), cerRand, cerDLw, cerDLv, cerDLh), step(0.0001, cerRand)); // 单叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (cerUv.y < 6.0) {
    float cerDVar = 0.5; float cerDCtr = 0.0; float cerDPetT = 1.0; float cerDCyx = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    cerD = mix(1.0, cerFlowerAlpha(vec2(cerUv.x, cerUv.y), cerFSpread(vTreePos, vCardNrm), cerRand, cerDVar, cerDCtr, cerDPetT, cerDCyx), step(0.0001, cerRand)); // 束卡裁切（SIMPLE 三档同体）
  }
  return cerD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 单叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 归一 v/2.97 叶基→叶尖——冻结 uv 契约消费；两卡同源） */
const CER_LEAF_HEAD = /* glsl */ `
// cercis:leaf —— 互生单叶卡 SDF 裁切 + 上面亮绿基色（单叶卡域 u 卡内横向坐标〔中脉居中〕+ v/2.97 叶基 0 → 叶尖 1——冻结 uv 契约消费；逐叶 hash 源 = vLeafRand〔cerLh 域〕；两卡同源）
float cerLw; float cerLv; float cerLh;
float cerAlpha = cerLeafAlpha(vUv, vLeafRand, cerLw, cerLv, cerLh);
diffuseColor.a = cerAlpha;
cerCardAlpha = cerAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面亮绿基（绝对赋值——default/foliage 两卡同源；"glossy green" Bean's + "lustrous dark green" NC State）
`;

/** 逐叶变奏（SDF 逐叶 hash cerLh 域——hue 中心阻尼式 ∥ luma 单边式混合形态第五例沿 camellia 链：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±6%） */
const CER_LEAF_VAR = /* glsl */ `
float cerHueT = 0.5 + (fract(cerLh * 6.113 + 0.43) - 0.5);
vec3 cerHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.91), cerHueT);
float cerLuma = 0.93 + 0.13 * fract(cerLh * 4.317 + 0.29);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.50m ≈
 *  丛幅 1/4〔3.2m 档缩频〕；采样偏移与先例去相关） */
const CER_LEAF_CLUMP = /* glsl */ `
cerClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.63, vTreePos.y - vTreePos.z * 0.59) * 2.0 + vec2(53.1, 47.9));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.50m 工程占位锚——V 形
 *  开张下段通透带更长（branchDensityFloor 0.42——3.2m 锚等比 0.16 挂高比，
 *  camellia 0.40@2.5m 同式）；带宽 1.90 ≈ 丛高主体带；3c 实测同步轮回调位） */
const CER_LEAF_SHADE = /* glsl */ `
float cerShade = clamp((vTreePos.y - 0.50) / 1.90, 0.0, 1.0); // 丛冠基 ≈0.50m 工程占位（3.2m 同源锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：掌状脉色层（"veins palmate" FOC 属句 + 照片 5–7 条基出脉双问——
 *  hibiscus 掌状脉先例；中脉微亮 + 两对主侧脉自叶基放射斜伸 + 弱第三对逐叶
 *  hash 子集〔5–7 谱的 7 端〕；渐隐不达缘）。纯 ALU。 */
const CER_LEAF_VEIN = /* glsl */ `
float cerVs = vUv.x - 0.5; // 叶内横向（脉道放射几何——掌状基出脉自叶基呈扇形展开）
float cerVGate = smoothstep(0.04, 0.12, cerLv) * (1.0 - smoothstep(0.72, 0.88, cerLv)); // 脉道渐隐（叶基凹口外起脉 + 不达缘）
float cerVMid = (1.0 - smoothstep(0.008, 0.034, abs(cerVs))) * cerVGate; // 中脉带（基出主脉）
float cerVLane1 = min(abs(cerVs - 0.52 * cerLv), abs(cerVs + 0.52 * cerLv)); // 第一对侧脉（±0.52 斜率自叶基放射）
float cerVLane2 = min(abs(cerVs - 1.06 * cerLv), abs(cerVs + 1.06 * cerLv)); // 第二对侧脉
float cerVLat = (1.0 - smoothstep(0.020, 0.075, min(cerVLane1, cerVLane2))) * cerVGate; // 两对主侧脉弱亮
float cerVLane3 = min(abs(cerVs - 1.52 * cerLv), abs(cerVs + 1.52 * cerLv)); // 弱第三对（5–7 谱的 7 端——逐叶 hash 子集）
float cerVLat2 = (1.0 - smoothstep(0.018, 0.066, cerVLane3)) * cerVGate * step(0.45, fract(cerLh * 8.31));
`;

/** High 专属：合成（叶团乘子 + 掌状脉调制 + 嫩叶红铜晕弱键控） */
const CER_LEAF_MUL_HIGH = /* glsl */ `
vec3 cerMul = cerHue * cerLuma * (0.80 + 0.20 * cerShade) * (0.94 + 0.10 * cerClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
cerMul = mix(cerMul, cerMul * vec3(1.24, 1.18, 1.02), cerVMid * 0.16); // 中脉微亮（基出主脉）
cerMul = mix(cerMul, cerMul * vec3(1.14, 1.12, 1.00), max(cerVLat, cerVLat2) * 0.10); // 掌状侧脉弱亮（5–7 基出）
cerMul = mix(cerMul, cerMul * vec3(1.38, 0.92, 0.66), step(0.88, fract(cerLh * 3.77)) * 0.12); // 嫩叶红铜晕弱键控（lf2 单端不承重——~12% 子集弱染 0.12；Step 4 视觉复核候选）
diffuseColor.rgb *= cerMul;
`;

/** Mid/Low：合成（去叶团/脉/铜晕——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const CER_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 cerMul = cerHue * cerLuma * (0.80 + 0.20 * cerShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= cerMul;
`;

/** 叶背淡绿 tint（三档共用，纯 ALU——「下面较淡绿」照片单证：二面性弱表达
 *  presence 记档〔裁定 4〕——背面 ×(1.10, 1.14, 1.02) 淡化 + 背面糙度 +0.06
 *  见 roughnessmap 注入） */
const CER_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.10, 1.14, 1.02), vec3(1.0), float(gl_FrontFacing)); // 下面淡绿（较淡绿——弱档 presence：亮度抬升 + 微黄移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 cerFlowerAlpha 变体） */
const CER_FLOWER_HEAD = /* glsl */ `
// cercis:flower —— 干生束花卡 SDF 裁切（方案 A 平移不变——v∈[3.0,5.95] 束卡域，冻结 v 契约消费；u = 逐卡相位·花木族花卡契约）
float cerFVar; float cerFCtr; float cerFPetT; float cerFCyx;
float cerFAlpha = cerFlowerAlpha(vUv, cerFSpread(vTreePos, vCardNrm), vLeafRand, cerFVar, cerFCtr, cerFPetT, cerFCyx);
diffuseColor.a = cerFAlpha;
cerCardAlpha = cerFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成·High（**三端点花色谱紫红主导 → 深色中心斑深紫暗移 → 萼红点深红
 *  移 → 五瓣弱表达 tint**——色锚常量 = CERCIS_PRESET_COLOR_ANCHORS 单源直进
 *  GLSL 绝对赋值〔profile 上游〕；**无白端**〔f. alba 域外记档——裁定 9〕；
 *  中心斑/萼点 = 紫红锚 GLSL 派生（卡内材质位不入 profile 花色轴——裁定 9/1
 *  联动）；**蕊 10 内藏零建模**〔表达减法位——无蕊色锚〕） */
const CER_FLOWER_COLOR = /* glsl */ `
// 花色统计谱三端点（粉 / 玫紫 / 紫红主 #b03a63——原种谱三段 mix 链；朵谱位 = 卡级偏置 + 朵 hash 混合变奏，紫红带主导）
vec3 cerFCol = mix(mix(${v3(pinkLinear)}, ${v3(magentaLinear)}, smoothstep(0.05, 0.30, cerFVar)), mix(${v3(magentaLinear)}, ${v3(purpleRedLinear)}, smoothstep(0.58, 0.86, cerFVar)), smoothstep(0.30, 0.58, cerFVar));
cerFCol *= vec3(cerFPetT); // 五瓣弱表达（cos5θ 瓣谷微暗——假蝶形色点统计档）
cerFCol = mix(cerFCol, cerFCol * vec3(0.52, 0.40, 0.62), cerFCtr * 0.60); // 深色中心斑（龙骨瓣深紫斑读向——深紫暗移 GLSL 派生）
vec3 cerFCyxCol = ${v3(purpleRedLinear)} * vec3(0.86, 0.52, 0.58); // 红萼（紫红锚深红移派生——短钟状歪萼读向）
cerFCol = mix(cerFCol, cerFCyxCol, cerFCyx * 0.45); // 萼红点（朵基贴生侧色点）
diffuseColor.rgb = cerFCol;
`;

/** 花域色合成·Mid/Low 简版（束级：谱位 + 盘级中心暗——朵级五瓣场/中心斑/萼点
 *  近景子域随档去〔族判例〕） */
const CER_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 cerFCol = mix(mix(${v3(pinkLinear)}, ${v3(magentaLinear)}, smoothstep(0.05, 0.30, cerFVar)), mix(${v3(magentaLinear)}, ${v3(purpleRedLinear)}, smoothstep(0.58, 0.86, cerFVar)), smoothstep(0.30, 0.58, cerFVar)); // 三端点谱（与 High 逐式）
cerFCol = mix(cerFCol, cerFCol * vec3(0.60, 0.48, 0.66), cerFCtr); // 盘级中心暗（朵群密簇中心读向——束级残读）
diffuseColor.rgb = cerFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。束卡 **0.20 纸质瓣端**（值域链：本例 = 杜鹃 0.20 纸质瓣 <
 *  camellia 0.22 瓣纸质-革质间——**族内最小花档轻瓣**）+ 紫红暖透光色；叶域
 *  **0.26 纸质高透**（值域链：杜鹃 0.24 < 本例 0.26 < rosa 0.27——「纸质
 *  高透」沿族谱上探端）+ 绿黄透光色。 */
const CER_TRANSLUCENCY_DEFAULT = /* glsl */ `
// cercis:canopy —— 背光透射（v 域双分支）：束卡 0.20 纸质瓣端（紫红暖透——小花逆光）/ 叶 0.26 纸质高透（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float cerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(0.96, 0.62, 0.72) * directionalLights[0].color * pow(cerBackF, 3.0) * cerCardAlpha * 0.20; // 纸质瓣透（紫红暖——小花逆光读向）
  } else {
    outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(cerBackF, 3.0) * cerTransVar * cerCardAlpha * 0.26; // 纸质高透（绿黄光晕）
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译；canopy 单式取叶域 0.26——3c 转录源） */
const CER_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// cercis:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float cerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(cerBackF, 3.0) * cerTransVar * cerCardAlpha * 0.26;
#endif
`;

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第九例的工程处理：
 *  光滑-浅纹档〔bark_archetype 光滑 + bark_relief 低——裁定 6〕+ 纵裂/剥落/
 *  毛被全源零句 absence；Low 保留面的唯一采样） */
const CER_BARK_TONE = /* glsl */ `
float cerTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(97.3, 41.7)); // 平滑低纹理微变 ±4%（皮不立号第九例——零纵裂零剥落零毛被纹理）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第九消费者·**第九式两段强对比
 *  档**：老灰白-灰褐亮端 ↔ 嫩红褐-暗红褐暗端——"Bark and branchlets grayish
 *  white" FOC ＝「树皮和小枝灰白色」FRPS + NC State "dark reddish brown,
 *  zigzag" 双端直证；方向与 camellia 相同〔嫩暗老亮〕、对比更强一档〔干生花
 *  近景载体——老干皮面即花束背景幕〕。冻结编码：皮管 v∈[6,7)，v = 6.0 +
 *  ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡
 *  〔中点 6.5〕） */
const CER_BARK_AGE = /* glsl */ `
float cerTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老灰白-灰褐 ↔ v∈[6.5,6.97] 嫩红褐-暗红褐；3a 冻结编码 ageNorm）
`;

/** High 专属：皮孔细点弱表达（hab1 照片「灰褐带细点皮孔」双问——grid hash
 *  点列 ×0.13 微亮〔灰白-灰褐皮上浅点读向〕；密度/亮度工程档，**Step 4 视觉
 *  复核候选**）。纯 ALU。 */
const CER_BARK_LENT = /* glsl */ `
vec2 cerLentCell = floor(vec2(vUv.x * 6.0, vUv.y * 4.2)); // 皮孔网格（细点端——比 camellia 黑点密度高一档）
float cerLentHk = fract(sin(cerLentCell.x * 127.1 + cerLentCell.y * 311.7) * 43758.5453);
float cerLentDot = step(0.70, cerLentHk) * (1.0 - smoothstep(0.10, 0.34, length(fract(vec2(vUv.x * 6.0, vUv.y * 4.2)) - 0.5))); // 皮孔细点（30% 网格位浅点）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 皮孔细点弱表达 + 基部弱暗化） */
const CER_BARK_MUL = /* glsl */ `
vec3 cerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, cerTwigG); // 枝龄色分置（老灰白-灰褐 → 嫩红褐-暗红褐——两段第九式强对比档）
cerBarkMul *= vec3(0.96 + 0.08 * cerTone); // 平滑低纹理微变 ±4%
cerBarkMul *= mix(vec3(1.0), vec3(1.16, 1.14, 1.10), cerLentDot * 0.13); // 皮孔细点微亮（灰白皮上浅点读向——近景弱档）
cerBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.20, 1.20, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.20–1.20m 带——3.2m 锚等比，低调弱档）
diffuseColor.rgb *= cerBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——皮孔点/基部暗化随档去；中距身份 = 枝龄两段色分置） */
const CER_BARK_MUL_MID = /* glsl */ `
vec3 cerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, cerTwigG);
cerBarkMul *= vec3(0.96 + 0.08 * cerTone);
diffuseColor.rgb *= cerBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘红褐嫩枝 vs 灰白老干」；色调均值化，零噪声采样） */
const CER_BARK_MUL_LOW = /* glsl */ `
vec3 cerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, cerTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= cerBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（互生单叶卡 + 干生束花卡双域 v 路由——**挂点第五式统计束卡 + 心形
 * 全缘单叶新语言**）。preset 双路由（冻结接口）：缺省/'default'/未知 id =
 * default **裸枝满花身份卡**（早春 3–4 月身份季盛花统计态——先花后叶初期
 * 裸枝相：双域全配方 v∈[3.0,5.95] 束卡〔朵位点阵 + 朵级真比例盘并 + cos5θ
 * 五瓣色层 + 中心斑/萼点 + 三端点谱紫红主导〕+ v∈[0,2.97] 单叶卡〔**近零残留
 * 叶面 ≈5–8%——几何侧 posHash 稀疏掩码，叶域配方恒在同源渲染**；与 foliage
 * 逐字同源——叶色两卡同源〕）；'foliage' = 无花绿叶态（叶域 only——花域分支
 * 不编译 = 材质键控兜底；花卡零人口由几何保证）。level 分档（缺省 'high'）：
 * Mid = 束域 SIMPLE（束级盘 + 盘级中心暗）+ 叶 SDF 去逐叶塑形变奏版（心形凹
 * 剪影保留——身份不改）+ 去脉/铜晕/叶团（透射 High/Mid 保留——逆光绿晕中距
 * 读向）；Low = 束域 SIMPLE + 叶 SDF 椭圆浅凹版（远距簇面剪影）+ 去透射，片元
 * 零噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；快颤两档经
 * uv.y 域 3.0 阈值卡种路由——束卡高频低幅族惯例）。
 * 底参：default 基色 CERCIS_FLOWER_PURPLE_RED_COLOR 紫红（default 主读向——
 * 记账位，GLSL 域内三端点谱绝对赋值）/ foliage CERCIS_LEAF_CARD_COLOR 亮绿 /
 * m 0 / r **0.50 纸质光泽档**（"glossy green" + "lustrous dark green"——纸质
 * 叶光泽带：革质光亮带 0.44–0.48 之上微差记档；束卡 0.72 纸质瓣微泽经
 * roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见——**下面淡绿
 * presence**：背面 tint + 背面糙度 +0.06）/ alphaTest 0.5 + alphaToCoverage
 * （SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createCercisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: CercisMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? CERCIS_FLOWER_PURPLE_RED_COLOR : CERCIS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.50, // 纸质光泽档（"glossy green" Bean's——纸质叶光泽带；束卡 0.72 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? CER_LEAF_SDF_LOW : level === 'mid' ? CER_LEAF_SDF_MID : CER_LEAF_SDF; // SDF 三变体（全形 / 固定中位 / 椭圆浅凹）
  const flowerAlpha = level === 'high' ? CER_FLOWER_ALPHA : CER_FLOWER_ALPHA_SIMPLE; // 朵级盘并 + 五瓣色层只在近景 High
  const flowerColor = level === 'high' ? CER_FLOWER_COLOR : CER_FLOWER_COLOR_SIMPLE; // 束级色征 Mid/Low
  const leafBody = level === 'high'
    ? CER_LEAF_HEAD + CER_LEAF_VAR + CER_LEAF_CLUMP + CER_LEAF_SHADE + CER_LEAF_VEIN + CER_LEAF_MUL_HIGH + CER_LEAF_BACK
    : CER_LEAF_HEAD + CER_LEAF_VAR + CER_LEAF_SHADE + CER_LEAF_MUL_SIMPLE + CER_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float cerCardAlpha = 1.0; float cerClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// cercis:canopy —— 双域 v 路由（束花卡域 v∈[3.0,5.95] + 互生单叶卡域 v∈[0,2.97]——冻结 v 契约消费；裸枝满花身份卡〔早春 3–4 月盛花统计态——先花后叶初期裸枝相 + 近零残留叶面〕；束卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 单叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${CER_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// cercis:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.06 下面淡绿端的背面糙度）全档保留——照片单证承重不随档去
  const leafRoughHigh = 'clamp(0.50 + (cerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.50 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const roughness = isDefault
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.72; // 纸质瓣微泽（厚质瓣带——pittosporum 同值）
} else {
  roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙 +0.06（下面淡绿端——上面光亮下面哑）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.72; // 纸质瓣微泽（Mid/Low 束卡域）
} else {
  roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? `roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙（foliage High）`
      : `roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）`);
  const transl = isDefault ? CER_TRANSLUCENCY_DEFAULT : CER_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${CER_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CER_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/束卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${CER_WIND}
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
  material.customProgramCacheKey = () => `cercis:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第九例维持**（纵裂/剥落全源零句——absence
 * 锁；光滑-浅纹档——bark_archetype 光滑 + bark_relief 低）。**枝龄 v 域两段
 * 门控色分置（euonymus 首例法第九消费者·第九式两段强对比档）**：v∈[6.0,6.5)
 * 老灰白-灰褐 ↔ v∈[6.5,6.97] 嫩红褐-暗红褐（"grayish white" FOC＝FRPS +
 * "dark reddish brown, zigzag" NC State 双端直证；3a 枝龄映射 v = 6.0 +
 * ageNorm·0.97）+ 平滑微变 ±4% + **皮孔细点微亮弱表达（High only——hab1 双问
 * 浅点端）**+ 基部弱暗化（High 低调弱档——3.2m 锚等比带 0.20–1.20m）。苔藓/
 * 地衣不做。level 分档（缺省 'high'）：Mid 去皮孔点/基部暗化（两段分置保留
 * ——中距身份）；Low 色调均值化 + 两段分置保留（远距剪影项），零噪声采样。
 * 风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不
 * 随 preset（两卡同渲枝干——几何级分源归 3a，皮面跨卡恒等 4644）**；无
 * roughness 注入（光滑端由底参承载）。底参：oldStem 灰白-灰褐（记账位——
 * GLSL 域内两段分置绝对赋色；profile 单源）/ m 0 / r **0.62 光滑浅纹档**
 * （干生花近景载体可见性权重高——camellia 0.63 同带微差记档）/ FrontSide
 * （皮管闭合实体——无裁切无 alphaTest）。
 */
export function createCercisBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: CERCIS_OLD_STEM_COLOR, // 老灰白-灰褐（记账位——GLSL 两段分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.62, // 光滑浅纹档（干生花近景载体——camellia 0.63 光滑端同带微差）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? CER_BARK_AGE + CER_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? CER_BARK_TONE + CER_BARK_AGE + CER_BARK_MUL_MID
      : CER_BARK_TONE + CER_BARK_AGE + CER_BARK_LENT + CER_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CER_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${CER_WIND}`,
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
  material.customProgramCacheKey = () => `cercis:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：cerDepthAlpha 三路域路由
 * （**v < 3.0 互生单叶卡 SDF〔档内同步：High = 全形 / Mid = 固定中位版 /
 * Low = 椭圆浅凹版〕/ v∈[3.0, 6.0) 束卡 SIMPLE alpha / v ≥ 6.0 皮组实心**
 * ——域 + rand 双守卫）+ alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串
 * 零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。
 * 花域横向坐标重建与表面同式同名（vTreePos = position〔depth 无风动〕/
 * vCardNrm = 原始 normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 →
 * step(0.0001) mix 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫
 * 先例）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下花域分支 =
 * 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款；Low default
 * 花面壳卡同源消费——3a 花身份 Low 保留）。风动位移不进 depth pass（静态影
 * 取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面
 * （卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createCercisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? CER_LEAF_SDF_LOW : level === 'mid' ? CER_LEAF_SDF_MID : CER_LEAF_SDF; // 档内与表面一致（全形 / 固定中位 / 椭圆浅凹）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——束卡 SDF 单一来源前提）`,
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
${CER_FLOWER_SITE}
${CER_FLOWER_ALPHA_SIMPLE}
${CER_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = cerDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 单叶卡 SDF / v∈[3,6) 束卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `cercis:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface CercisMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildCercisMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 裸枝满花双域全配方 / foliage =
 * 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干
 * 不随卡——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡
 * 共享深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildCercisMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): CercisMaterialsBundle {
  return {
    bark: createCercisBarkMaterial(level),
    canopy: createCercisCanopyMaterial(level, preset),
    canopyDepth: createCercisCanopyDepthMaterial(level),
  };
}
