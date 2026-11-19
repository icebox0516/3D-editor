/**
 * runtime/procedural/tree/ventricosa/ventricosaMaterials —— 佛肚竹（*Bambusa
 * ventricosa*，asset_bamboo_ventricosa，竹族第五成员·丛生式第二例 + 畸形
 * 节间秆几何差分主位 + 点缀特写/盆景消费语境承证位）竹秆 / 线状披针簇生
 * 叶卡 / 卡影深度材质（T030.5 Step 3b，竹族材质族内第五例——**族内首例单卡
 * 成员 + 畸形段节位门控色差族内唯一承重**）。
 *
 * 职责：复制 moso/nigra/multiplex/propinquaMaterials（T030.1/2/3/4 Step 3b）
 * 已验收的配方方法全套纪律（onBeforeCompile 注入工厂：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰 / 深度材质同源 GLSL / 风动两尺度 / 档位递减），
 * 物种配方按佛肚竹自己的 Reference Spec 换装——Spec
 * docs/research/ventricosa-reference.md **@1.1**（任务书锚点 1.1，开工前已
 * 校验一致；生产一律以「消费摘要」区为准，秆色龄相/畸形段色差/叶/风动差异
 * 面下钻 §5/§2）。
 *
 * 【与四先例的复制改造差异面清单（每项 Spec/任务书 Step 1 裁定锚）】
 *   ① **秆龄相 = 弱-中谱两点 lerp（multiplex/propinqua 型）**：幼端深绿
 *      culmYoung #3f6b4f (63,107,79)——**族内最暗幼端 + 唯一无粉位**（「幼时
 *      深绿色、无白蜡粉」FRPS=FOC 双源 Verified——无灰蓝粉调叠加，零白粉类
 *      色层路由）↔ 老端橄榄黄绿 culmOld #839055 (131,144,85)（「老时转榄
 *      黄色」百科单源弱承证——老秆色分歧两端开放记档取文字谱承重端，Spec
 *      §5）；端点全部 VENTRICOSA_PRESET_COLOR_ANCHORS 单源 import 与
 *      profile culumMaterial 两端锚同值冻结；
 *   ② **单卡成员（族内首例——位 3）**：presets = ['default'] 唯一——两态差
 *      = 几何级被 F5 几何函数零 preset 参结构性排除；龄相/品种级色层证据均
 *      不成立（幼秆无粉 = 缺失位非特化相 / 老秆色分歧撤承重 / cv. Nana 并入
 *      / 金丝商品名域外）——**全文件零 preset 分支**（culm/canopy/depth 三件
 *      均无 preset 路由参数语义，preset 形参保留仅为 F5 签名冻结兼容透传）；
 *   ③ **畸形段节位门控色差（族内唯二键——位 1/位 3）**：瓶状膨大 = 3a 几何
 *      半径剖面（两通道分立），**色差 = 3b 节位窗材质读向**——畸形段窗口
 *      （基段-中段满幅 [0, 0.32] → 0.58 线性衰减至上段正常，与 3a
 *      BULGE_FULL/BULGE_END 派生常量逐位同值的本地字面量——3a 常量非导出，
 *      合并对账经测试双锁记档）内主色向 culmBulb #6e8050 (110,128,80)
 *      黄绿橄榄（畸形秆黄绿-橄榄绿照片双问 [8][10] Inferred）+ **白斑痕统计
 *      调制**（High 1× vnoise 阈带点化——「带白斑痕」[8]）+ **节环深褐**
 *      culmNodeRing #4a4034 (74,64,52)（「节环深褐-黑褐」+「深色节环浅色
 *      节间色差明显」照片双问 [8]——**族内首例节环深色键**，ring 颜色锚 mix
 *      非乘法暗化）+ **绢毛白环**（「箨环上下方各环生一圈灰白色绢毛/绢毛带」
 *      FRPS=FOC [1][2]——节侧偏移白亮带 × 畸形段窗双门控，High）；
 *   ④ **节环 = 单环（multiplex 型）**：ventricosa Spec 无箨环/竿环两环分化
 *      记载（vs 刚竹属 moso/propinqua 双环）——单环 + 畸形段强/上段弱门控
 *      （肿胀缢缩强档 nodeRidgeScale 0.7——畸形段 ring 深色随窗增强）；
 *   ⑤ **叶簇卡 = 线状披针 5 叶谱（工程定档）**：单叶 9–18 × 1–2cm
 *      FRPS=FOC 双源 Verified——**族内叶长域上限档**（宽 1–2cm 与 propinqua
 *      同档）；单叶长宽比换算 ≈4.5–18（典型配对 ≈9–12——换算 Inferred Spec
 *      §2）；**每小枝叶数 Unknown（志书未载——照片单轮 5–9 片不承重）→
 *      工程定档 5 叶谱**（主叶恒在 + 左右各一对 92% 存在门 ⇒ 在场 ∈ [3,5]
 *      ——近景特写消费档分辨率高真实簇幅占比大，工程取照片带下段记档）；
 *      **两面异色志书直载族内最明确**（「上表面无毛、下表面密生短柔毛」
 *      [1][2]）：leafUpper #4f8c49 (79,140,73) 翠绿 × leafLower #93b08c
 *      (147,176,140) 灰绿（毛被哑光读向——下面提亮一档 + 背面微糙 +0.06）；
 *      亚像素门叶全宽输入 0.048 u 单位（叶宽 1–2cm 与 propinqua 同档同值）；
 *   ⑥ **无白粉（族内唯一无粉位）**：零白粉权重/零白粉色层/零基部暗紫类
 *      门控（vs moso/propinqua powder / multiplex 薄蜡粉——absence 不编造，
 *      位 3 记档）；零紫黑谱（nigra）/ 零角向条纹（multiplex alphonse）——
 *      复制改造零残留；
 *   ⑦ **树高锚 1.6 m 同源 + 丛生式满秆门控 + 两态响应域差异摆幅节位门控
 *      （位 8）**：VENTRICOSA_TREE_HEIGHT = slot-0 heightDomain [1.2, 0.8]
 *      域中值直读 = **1.6 m（族内最小锚第五数据点）**；**悬臂摆幅 0.085 m
 *      沿族语义绝对物理量不外推**（幅度域无专项来源——回调位归主代理裁定
 *      窗）；梢段门控 = multiplex 满秆适配 smoothstep(0.0, 0.72)（branchStart
 *      [0.09, 0.11] 满秆低段——下段保留响应）；**两态响应域差异 = 畸形段
 *      刚度衰减门**（畸形矮秆「直立矮缩」FRPS=FOC [1][2] 挠度可忽略 ↔ 上段
 *      正常秆细长悬臂——vntStiff = 1 − 0.75×畸形段窗，位 8 裁定承载记档）；
 *      **空间波波长 ~3.5 m**（x 1.82 / z 1.21——抱团密丛丛径 0.7m 适配
 *      〔multiplex 1.60/1.06 对丛径 0.9m 的比例外推〕）；沿秆相位滞后梯度
 *      按归一秆高等比（0.14 × 12.5/1.6 = 1.09375 rad/m——全秆滞后恒量
 *      1.75 rad 悬臂模态沿归一秆高分布语义；细颤同则 1.9 × 12.5/1.6 =
 *      14.84375）；**树高锚偏差谱系第五数据点归族门复核位**（偏差回调位
 *      归主代理裁定窗——nigra O-3 / multiplex O-4 / propinqua O-5 先例，本轮
 *      不预判不回调）；干基暗化带 0.038–0.154 m（1.6m 锚等比 moso
 *      0.30–1.20）；秆域透射 0.06（绿秆微透——moso/propinqua 同值档）；
 *   ⑧ **幼时光滑无毛 → roughness 0.42 竹皮光洁档**（「幼时……光滑无毛」
 *      FRPS=FOC [1][2]——moso/propinqua 0.42 同值档独立记档；环带微糙 +0.06）；
 *      节间微色 ±2% / 秆面微变 ±2%（弱-中谱保守档——multiplex/propinqua
 *      同值）；
 *   ⑨ **叶幕透射 0.30 草质带同值档**（竹族叶位同值链四例 + 本种第五例；
 *      黄绿透光色族同值档记档）。
 *
 * 【与几何侧（ventricosaGeometry 3a 已交付）的冻结接口对账（F1–F5；本文件
 *    = 3b 侧实现——3a 占位骨架全量替换）】
 *   - **F5 工厂签名冻结（与 3a 派遣简报一致）**：
 *     `createVentricosaMaterials(profile: BambooShapeProfile, level: number |
 *     string, preset: VentricosaCardPresetId)` → 材质组
 *     `VentricosaMaterials { culm; canopy; canopyDepth }`（件名 = 3a 入口
 *     asset_bamboo_ventricosa :223 解构消费名〔组序 [秆, 卡] 对位——四前
 *     成员 F5 同构〕；culm = 秆组 MeshStandardMaterial / canopy = 卡组
 *     MeshStandardMaterial / canopyDepth = mesh 级 customDepthMaterial 双域
 *     路由 MeshDepthMaterial）。内部三件分立工厂导出
 *     （createVentricosaCulmMaterial / createVentricosaLeafCardMaterial /
 *     createVentricosaCardDepthMaterial）。每次调用全部 new（D17 所有权随
 *     调用移交）。level 宽型收（number | string——'canopy' = 非构建档最近
 *     配方 low，未知值含数字一律回退 high）。**preset 形参保留但零分支**
 *     （单卡成员——F5 签名兼容透传，normalizeVentricosaPreset 恒 'default'）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——六消费值（culmYoung
 *     0x3f6b4f / culmOld 0x839055 / culmBulb 0x6e8050 / culumNodeRing
 *     0x4a4034 / leafUpper 0x4f8c49 / leafLower 0x93b08c）全部 import
 *     VENTRICOSA_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown 单键归 3c CROWN_PRESETS 单行消费（本文件零 GLSL 消费不导入——
 *     族内首例单卡冠色行，位 3 记档）。
 *   - **F2 uv v 域（3a 已导出单源）**：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域
 *     [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——本地常量 VENTRICOSA_UV_DOMAIN_GATE
 *     = 1.5 与卡域窗口 0.97（VENTRICOSA_CARD_V_DOMAINS 3a 导出值逐位同值）
 *     ——测试 import 3a 导出双锁（两侧域值漂移即红）。
 *   - **F3 attribute 契约（3a 已交付——逐位消费）**：aSeed + aBend +
 *     aLeafRand 三 attribute 并存（零新增 attribute 名）：aSeed = 实例级
 *     个体相位（池注入；普通 Mesh 缺省 0 → 常数相位安全）；aBend = 3a 烘焙
 *     逐顶点风动权重（管组 = (归一弧长)² 悬臂模态 / 卡组 = 挂点节弧长位
 *     hw——模态权重已烘焙，材质直乘不复合平方防过阻尼）；aLeafRand = 3a
 *     烘焙统计宿主（管组 = per-culm 龄相参数 ageT 常值〔posHash ×
 *     culmAgeMix 谱宽已含——材质零重算零 uniform〕/ 卡组 = per-card posHash
 *     jitter）；卡 jitter = (aSeed + aLeafRand) GLSL hash；per-culm 龄相 =
 *     ageT varying 直读（vVentricosaAgeT = aLeafRand）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 唯一（**单卡成员 9 键
 *     = culm 3 / leafCard 3 / depth 3——无 preset 维键**，全 9 键互异；
 *     leafCard/depth 单卡零分叉）。
 *   - **畸形段窗常量对账（本资产特有合并对账位）**：VNT_BULGE_FULL 0.32 /
 *     VNT_BULGE_END 0.58 本地字面量 = ventricosaGeometry BULGE_FULL/
 *     BULGE_END（3a 模块私有派生常量——位 1 裁定「膨大径比/分布节位数值锚
 *     = ventricosaGeometry 内部派生常量」非导出）**逐位同值**——3b 色差窗
 *     与 3a 半径剖面窗同窗读向（膨大几何与色差逐位对齐前提）；两侧漂移
 *     由测试同值断言承担（本地断言——几何侧常量值记档于彼处模块头②）。
 *   - 结构计数/身份类 profile 字段（nodeCount 35 / internode 全组 / 卡宽长
 *     比域中值 / branchStart 域中值）槽间恒等 → 字面量注入合法；槽差异
 *     连续字段（culmAgeMix 等）已由几何烘焙进 attribute，材质 program
 *     字面量零槽依赖。
 *
 * 【竹叶 SDF——线状披针簇生聚合卡（族内第五例：5 叶谱工程定档）】
 *   卡结构沿四先例全套（簇生点近卡基放射 + 披针单叶轮廓 + 叶内弧〔High〕+
 *   叶域门 mix 形式红线 + 导数感知亚像素退化门 + Low 团剪影），本资产差异：
 *   ① 叶并集 = **5 叶循环**（主叶恒在 90° ±14° + 内对 ±38° + 外对 ±76°
 *   各 92% 独立存在门 ⇒ 在场叶数结构性 ∈ [3,5]——**每小枝叶数 Unknown 的
 *   工程定档**〔照片单轮 5–9 片不承重 Spec §2——近景特写消费档取带下段，
 *   密度横照上段归族门〕）；Mid = 5 叶简版去叶内弧；Low = 单团簇剪影；
 *   ② **单叶 aspect 4.5–18.0**（Spec §2「9–18 × 1–2cm」长宽比端值换算
 *   Inferred——典型配对 ≈9–12 落带中；**族内叶长域上限档**：叶长 9–18cm
 *   上限过族内全部先例〔propinqua 7–16 / multiplex 5–16〕，宽 1–2cm 与
 *   propinqua 同档——细长线状披针身份）；亚像素门叶全宽输入 0.048 u 单位
 *   （叶宽 1–2cm 同档 propinqua 同值）；③ 叶色面：**两面色志书直载族内
 *   最明确**（上表面无毛 / 下表面密生短柔毛 FRPS=FOC [1][2]——gl_FrontFacing
 *   路由：正面 leafUpper 翠绿 / 背面 leafLower 灰绿提亮 + 背面微糙 +0.06）
 *   + 逐叶变奏 ≤6% + 放射簇生枝端下垂姿态（卡姿归 3a——SDF 内放射扇角谱
 *   承载）。
 *
 * 【秆材质——弱-中谱两点 lerp + 畸形段节位门控色差 + 单环深褐 + 绢毛白环】
 *   - **节相位反解**（材质承载节感的机制核——族同构）：v = 沿秆归一弧长
 *     → 节号 n(t) = nodeCount·φ(t)/Φ_total——internode 曲线组（**两段式
 *     身份曲线 base 0.55 / mid 1.60 / tip 0.95 / peak 0.70——
 *     ventricosaShapeProfile internode 全组 Step 2 冻结身份组直读**〔畸形
 *     段短缩锚 + 上段正常续接——位 1 曲线改型承载位〕）分段线性近似的 ln
 *     积分；n(1) = 35 恒等（A5 归一不变量的材质侧镜像——nodeCount 35 =
 *     预算工程定档〔两段式自然带 25–50 ∩ 预算可行 N ≤ 35——Step 2 模块头
 *     预算节记档，节数不冒充现实锚〕）；**节相位 High/Mid 注入（Low 去
 *     ——nigra 型）**：Low 远距身份 = 畸形段色块 + 龄相混色（畸形段窗 =
 *     vUv.y 直读位置窗非节位窗——Low 保留），节环深褐/绢毛白环 = 节位窗
 *     属性 High/Mid only；
 *   - **per-culm 龄相（ageT 直读单源）**：vVentricosaAgeT = 管组 aLeafRand
 *     = 3a 烘焙 per-culm 龄相参数（Step 2 设计②单源——posHash ×
 *     culmAgeMix 弱-中谱宽 0.45 已含，材质零重算零 uniform；单卡直读零
 *     重映射）；
 *   - **畸形段色差段（身份第一轴——③差异面）**：弱-中谱 lerp 后 → 畸形段
 *     窗主色向 culmBulb + 白斑痕统计调制（High）——跨档恒在（Low 亦在：
 *     位置窗直读零节相位依赖——族先例「龄相 low only」的畸形段色差扩展位
 *     记档）；
 *   - **节环带**：High/Mid = 单环深褐（mix 向 culumNodeRing 颜色锚——族内
 *     首例节环深色键非乘法暗化）+ 畸形段强/上段弱门控（0.55 + 0.45×
 *     枝盘门 smoothstep(branchMid 0.10) + 畸形段窗增量）+ 环宽 fwidth
 *     AA 化；High 另有绢毛白环（节侧偏移带 × 畸形段窗）；**节号/节距在
 *     COLOR 段计算环带段复用**（propinqua 组装序）；
 *   - **节间微色调**：逐节间 hash 微色 ±2%（floor 阶梯 × per-culm ageT
 *     hash——弱-中谱保守档）；
 *   - **干基弱暗化**（High）：枝下裸秆近地段 ×0.93 低调——0.038–0.154 m
 *     带（1.6m 锚等比 moso 0.30–1.20）；
 *   - 秆面微变（High 1× vnoise ±2%——「光滑无毛」absence：零沟脊零皮孔
 *     零剥落 + 零白粉〔差异⑥〕）。
 *
 * 【风动两尺度（位 8——沿承 moso 裁定 9 全套 + multiplex 满秆门控 + 两态
 *    响应域差异）】aBend = 3a 烘焙悬臂/卡位权重（风致分量）+ aSeed = 实例
 *    相位 + aLeafRand = 卡 jitter / 管组 ageT；静止弯垂 = 几何侧 tipDroop
 *    域（0.30–0.46 偏挺带——直立矮缩 + 上段微垂，语义域不混置，材质零静态
 *    弯项）；本风动域 = 纯风致零均值摆：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.085 m 顶（沿
 *     族语义绝对物理量不外推——**1.6m 级体量下相对摆幅 5.3% 为谱系最端，
 *     回调位归主代理裁定窗记档**）× aBend × vntGate 满秆门控
 *     （smoothstep(0.0, 0.72, h/1.6m 锚)——multiplex 满秆适配）× vntStiff
 *     畸形段刚度衰减（1 − 0.75×畸形段窗——两态响应域差异位 8）；相位 =
 *     实例 aSeed hash + 秆间空间波（波长 ~3.5m——x 1.82 / z 1.21，抱团
 *     密丛丛径 0.7m 适配）+ 沿秆滞后 1.09375 rad/m（= 0.14 × 12.5/1.6
 *     归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）；
 *   - 尺度② 叶簇高频细颤：19–25 rad/s（per-card hash 变奏）× ≤5 mm ×
 *     aBend 卡位权重；相位 = aSeed hash + 沿位置波 14.84375 rad/m（= 1.9 ×
 *     12.5/1.6 归一秆高同则）；
 *   - 树高锚 1.6 m 同源（×0.625——VENTRICOSA_TREE_HEIGHT 倒数
 *     toFixed(5)；双向断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域
 *     中值）；uTime 契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同
 *     引用）；三档顶点 GLSL 逐字同源不动。
 *
 * 【透射——叶域 0.30 草质带同值档 + 秆域实心低透 0.06】
 *   - 叶域 0.30（竹族叶位同值链第五例——草质带；叶小光路短保守不越位）；
 *     透射色黄绿 (0.46, 0.84, 0.32)（族同值档记档）；
 *   - 秆域 0.06 实心低透（绿秆微透光感——moso/propinqua 同值档；透光色
 *     绿调 (0.34, 0.52, 0.26)）；
 *   - Low 档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（ventricosaLeafSdfSource
 *     生成器同串注入）；深度 jitter = VENTRICOSA_CARD_JIT_EXPR 共享表达式
 *     （与表面 VENTRICOSA_WIND 逐字同串——影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF（单域守卫——管组
 *     aLeafRand = ageT ∈ (0,1) 非 0 恒等 ⇒ 族 rand 守卫模式结构性不可用
 *     〔moso 缺口候选①族内沿承〕，v 域隔离 = 唯一防线）；
 *   - **单卡零分叉（结构性）**：全文件零 preset 分支——SDF alpha 与秆
 *     实心恒同（无「跨卡恒等」断言对象——单卡成员族内首例记档）；风动
 *     不进 depth pass；深度片元不挂噪声库；档位匹配：Mid/Low = 各自档
 *     SDF。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 3 键 / leafCard 3 键 /
 *   depth 3 键——全 9 键互异〔单卡无 preset 维〕）】
 *   - culm High：弱-中谱 lerp + 畸形段主色 + 白斑痕 + 单环深褐 + 绢毛白环
 *     + 节间微色 + 微变 + 干基暗化（噪声库注入）；Mid：弱-中谱 + 畸形段
 *     主色 + 单环深褐 + 节间微色（去白斑痕/绢毛白环/微变/暗化/噪声库
 *     ——中距身份 = 龄相混调 + 畸形段色块 + 节环深色节奏）；Low：龄相谱
 *     + 畸形段主色 only（**位置窗直读——节相位 Low 去〔nigra 型〕但畸形段
 *     色差跨档恒在〔身份第一轴〕**；去环带去微变零噪声零库去透射）；
 *   - leafCard High：5 叶全形 + 弧 + 两面色 + 逐叶变奏 + 叶团 + 透射（噪声
 *     库注入）；Mid：5 叶简版（去弧）+ 两面色 + 变奏 + 透射（去叶团去库）；
 *     Low：团剪影 + 两面色 + 变奏（去透射去库——片元零噪声先天成立）；
 *   - depth：档内同步（High 5 叶 / Mid 5 叶简 / Low 团）。
 *   - customProgramCacheKey：'ventricosa:culm'[:level] / 'ventricosa:leaf'[:level]
 *     / 'ventricosa:leaf-depth'[:level]（9 键全异；culm/leafCard 经
 *     applyTreeFadeDither 追加 '+dither'，depth 裸——T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 5 叶并集 SDF（每叶旋转 dot ×2 + sin·pow ×3 + hash
 *      sin ≈2×/叶 → 10× + 亚像素门 fwidth ×3 ≈1× + 两面色/变奏/shade ≈1.5×
 *      ≈ **12.5×**（multiplex 9 叶档同量级下段）；Mid ≈9× / Low ≈3×；
 *   - culm High 片元 = 节相位反解 ≈2× + 畸形段窗 ≈0.5× + 白斑痕 1× vnoise
 *      = 3× + 弱谱 lerp ≈0.5× + 环带/绢毛白环/门控 ≈1.5× + 微变 1× vnoise
 *      = 3× ≈ **10.5×**（观秆畸形段承重档——nigra 同量级）；Mid ≈4× /
 *      Low ≈2×（畸形段窗 + 龄相——无节相位）；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **11.5×**（秆域实心早退），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（族内沿承 moso ①——管组 aLeafRand = ageT ∈ (0,1) 非 0
 *      ⇒ 族 rand 守卫模式不可用；v 域隔离 = 3a uv 契约唯一防线）；
 *   ② 5 叶谱工程定档（每小枝叶数 Unknown——照片单轮 5–9 不承重，工程取
 *      下段 5 主谱；密度横照上段 6–9 归族门复核位）；
 *   ③ 畸形段窗常量双侧字面量（0.32/0.58——3a 派生常量非导出，本文件本地
 *      同值 + 测试双锁；若 3a 修窗须双侧同步——导出化候选归族门）；
 *   ④ 摆幅 0.085m 沿族绝对语义值在 1.6m 级体量下相对摆幅 5.3%（谱系最端
 *      ——树高锚谱系第五数据点 + 摆幅回调位均归主代理裁定窗/族门）；
 *   ⑤ 两态刚度衰减系数 0.75 为工程定档（「直立矮缩挠度可忽略」定性直句
 *      的量化档——无现实数值基准，位 8 记档）；
 *   ⑥ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（moso/nigra/propinqua
 *      同型家族缺口）；
 *   ⑦ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——moso 同型族内
 *      已接受先例；
 *   ⑧ 节相位 Low 去（nigra 型）但畸形段色差 Low 在（位置窗直读）——族内
 *      Low 档口径的成员差异记档（vs propinqua Low 节相位在位）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享
 *   对象）；零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；
 *   aSeed 缺省 0（DEV 普通 Mesh 无实例属性，WebGL 缺省属性值 0）路径相位
 *   退化为正常数——hash 无除法无 NaN；与先例的通用段（风动公式等）为复制
 *   改造非 import（资产私有，跨资产不耦合——organization.md 边界）；材质
 *   纯函数零 rng（jitter 全 GLSL 派生）；canopy 远景表示材质配方归 Runtime
 *   表示链（本工厂 level 宽型收 'canopy' → low 最近配方——非构建档不建
 *   独立材质配方）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';
import { VENTRICOSA_PRESET_COLOR_ANCHORS, VENTRICOSA_SLOT0_PROFILE, type VentricosaCardPresetId } from './ventricosaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`ventricosa 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

/**
 * level 宽型收（F5——3a 入口透传档位标识）：字符串按语义路由（'mid'/'low'
 * 直配；'canopy' = 非构建档最近配方 low——远景表示材质配方归 Runtime 表示
 * 链不另建）；未知字符串与数字一律回退 'high'（build 缺省 high 精神）。
 */
function normalizeVentricosaLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/**
 * preset 宽防御路由（**单卡成员——族内首例**：恒 'default'；presets =
 * ['default'] 唯一，位 3。形参保留 = F5 签名冻结兼容透传——零分支结构性
 * 保证：culm/canopy/depth 三件 GLSL 均不随 preset 变化）。
 */
function normalizeVentricosaPreset(_preset?: VentricosaCardPresetId | string): VentricosaCardPresetId {
  return 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = ventricosaShapeProfile）──────────

/**
 * **F2 uv v 域判别阈值（本地常量 1.5——沿竹族家族契约值〔四前成员 F2 冻结
 * 同值〕；与 ventricosaGeometry 3a 导出 VENTRICOSA_UV_DOMAIN_THRESHOLD 逐位
 * 同值——测试双锁）**：v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 / v ≥ 1.5 =
 * 叶簇卡域 [2.0, 2.97] ⊂ [2,3) SDF。
 */
const VENTRICOSA_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿沿族惯例；卡域家族契约值） */
const VENTRICOSA_CARD_V_SPAN = 0.97;

/**
 * **畸形段窗常量（本资产特有——与 ventricosaGeometry 3a 派生常量 BULGE_FULL
 * 0.32 / BULGE_END 0.58 逐位同值的本地字面量）**：秆色差窗（畸形段主色 +
 * 白斑痕 + 节环增强 + 绢毛白环门控）与 3a 半径剖面瓶状膨大窗同窗读向——
 * 膨大几何与色差逐位对齐前提（位 1「两通道分立但同窗」）；3a 常量模块
 * 私有非导出 ⇒ 双侧字面量 + 测试双锁（缺口候选③——导出化归族门）。
 */
const VNT_BULGE_FULL = 0.32;
const VNT_BULGE_END = 0.58;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.5, 2.0] 中值
 * 1.75 倒数 = 0.57143（线状披针细长垂挂卡——multiplex 1.5–2.2 同属带内
 * 下段；长 = 1 归一帧下 x = s/0.57143，卡半宽 0.875 长度单位）。 */
const VENTRICOSA_CARD_WL = 1 / (VENTRICOSA_SLOT0_PROFILE.leafCardAspectMin + VENTRICOSA_SLOT0_PROFILE.leafCardAspectSpan / 2);

/**
 * 单叶长宽比带（Spec §2「线状披针形至披针形，长 9–18cm、宽 1–2cm」长宽比
 * 端值换算 Inferred ≈4.5–18.0、典型配对 ≈9–12——SDF 内单叶轮廓锚：逐叶
 * A_i = mix(4.5, 18.0, jitter) 带内变化；最大全宽 = L/A → 单叶 aspect 恒
 * 带内〔测试锁〕；**族内叶长域上限档**——叶长 9–18cm 上限过族内全部先例，
 * 宽 1–2cm 与 propinqua 同档 = 细长线状披针身份）
 */
const VENTRICOSA_LEAF_ASP_LO = 4.5;
const VENTRICOSA_LEAF_ASP_HI = 18.0;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [1.2, 0.8] 域中值直读 = **1.6 m（族内最小锚
 * 第五数据点）**（「heightDomain 主秆涌现值同源 import 禁另设锚常数」——
 * 锚同步轮直读涌现值，3c 实测后偏差 >2% 归校准轮同步回调；摆幅/频率绝对
 * 物理量不随锚联动；**偏差谱系第五数据点归族门复核位**——回调位归主代理
 * 裁定窗本轮不预判〔nigra O-3 / multiplex O-4 / propinqua O-5 先例〕）。
 */
export const VENTRICOSA_TREE_HEIGHT = VENTRICOSA_SLOT0_PROFILE.heightDomain[0] + VENTRICOSA_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（0.625——注入 GLSL 字面量；toFixed(5) 家族精度口径） */
const VENTRICOSA_WIND_H_SCALE = fmt(1.0 / VENTRICOSA_TREE_HEIGHT); // 1/1.6m = 0.625（fmt 截尾零——族精度口径同效）

/** 枝下高域中值（profile branchStart 域 [0.09, 0.11] 直读 = 0.10——满秆
 * 枝叶低段：秆节环枝盘段强门控位 + 叶卡 shade 冠带参考；基部第 3–4 节
 * Verified 直句比率化〔Step 2〕；槽间恒等） */
const VENTRICOSA_BRANCH_MID = VENTRICOSA_SLOT0_PROFILE.branchStartMin + VENTRICOSA_SLOT0_PROFILE.branchStartSpan / 2;

/**
 * 沿秆相位滞后梯度（rad/m）：moso 0.14 × (12.5/1.6) = 1.09375——**归一秆高
 * 全滞后恒量 1.75 rad**（悬臂弹性波模态沿归一秆高分布语义——相位谱随锚
 * 归一，非幅度外推〔位 8 幅度域沿族语义值〕）；细颤沿秆位置波同则
 * 1.9 × (12.5/1.6) = 14.84375 rad/m。
 */
const VENTRICOSA_CANE_LAG = 0.14 * (12.5 / VENTRICOSA_TREE_HEIGHT);
const VENTRICOSA_FLUT_POS_WAVE = 1.9 * (12.5 / VENTRICOSA_TREE_HEIGHT);

// ── 色锚单源（F1 冻结——VENTRICOSA_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown 归 3c 本文件零消费——族内首例单卡冠色行）──────────

/** 幼秆深绿 #3f6b4f（culmYoung——弱-中龄相谱幼端锚 + 秆材质构造色记账位；**族内最暗幼端 + 唯一无粉位**；与 profile culumMaterial.culmColorYoung 同值冻结） */
export const VENTRICOSA_CULM_YOUNG_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.culmYoung;
/** 老秆橄榄黄绿 #839055（culmOld——弱-中龄相谱老端锚〔榄黄方向弱承证端〕；与 profile culumMaterial.culmColorOld 同值冻结） */
export const VENTRICOSA_CULM_OLD_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.culmOld;
/** 畸形段黄绿橄榄 #6e8050（culmBulb——**族内唯一畸形段主色键**：畸形秆黄绿-橄榄绿照片双问 Inferred；节位窗材质读向主色） */
export const VENTRICOSA_CULM_BULB_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.culmBulb;
/** 节环深褐 #4a4034（culumNodeRing——**族内首例节环深色键**：节环深褐-黑褐 + 深色节环浅色节间色差明显照片双问；环带 mix 颜色锚） */
export const VENTRICOSA_CULM_RING_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.culmNodeRing;
/** 叶上面翠绿 #4f8c49（leafUpper——近轴面色；(79,140,73) G−R = 61 翠绿） */
export const VENTRICOSA_LEAF_UPPER_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.leafUpper;
/** 叶下面灰绿 #93b08c（leafLower——离轴面色：「下表面密生短柔毛」志书直载毛被哑光灰绿读向——**两面异色族内最明确**） */
export const VENTRICOSA_LEAF_LOWER_COLOR = VENTRICOSA_PRESET_COLOR_ANCHORS.leafLower;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(VENTRICOSA_CULM_YOUNG_COLOR);
const culmOldLinear = new THREE.Color(VENTRICOSA_CULM_OLD_COLOR);
const culmBulbLinear = new THREE.Color(VENTRICOSA_CULM_BULB_COLOR);
const culmRingLinear = new THREE.Color(VENTRICOSA_CULM_RING_COLOR);
const leafUpperLinear = new THREE.Color(VENTRICOSA_LEAF_UPPER_COLOR);
const leafLowerLinear = new THREE.Color(VENTRICOSA_LEAF_LOWER_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存；aSeed = 池注入
 *  实例相位 / aBend + aLeafRand = 3a 烘焙〔管组 aLeafRand = per-culm ageT /
 *  卡组 = per-card posHash——Step 2 模块头设计②③〕） */
const VENTRICOSA_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vVentricosaJit; // 卡 jitter（per-card hash——SDF 姿态/透射变奏连续消费源）
varying float vVentricosaAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 龄相 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 VENTRICOSA_WIND 与深度材质顶点逐字
 * 同式——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash；卡内全顶点同值
 * → 插值恒定无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。hash
 * 常数 97.317/5.3 与先例相位流（nandina 94.317 / juniperus 88.523 / moso
 * 93.713 / nigra 89.717 / multiplex 91.417 / propinqua 95.417）去相关。
 */
const VENTRICOSA_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 97.317 + 5.3) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（位 8——沿承 moso 裁定 9 + multiplex 满秆门控 +
 * 两态响应域差异）**——①秆级低频大挠度悬臂（aBend = 3a 烘焙模态权重 ×
 * vntGate 满秆门控 smoothstep(0.0, 0.72)〔multiplex 适配——满秆枝叶风载
 * 沿全秆分布下段保留响应〕× **vntStiff 畸形段刚度衰减**〔1 − 0.75×畸形段
 * 窗——畸形矮秆「直立矮缩」FRPS=FOC 挠度可忽略 ↔ 上段正常秆悬臂的两态
 * 响应域差异，位 8 裁定承载；窗常数 = 3a BULGE_FULL/BULGE_END 同值本地
 * 字面量〕；静止弯垂归几何侧 tipDroop 偏挺带〔0.30–0.46——直立矮缩主相〕，
 * 本域纯风致零均值摆）+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash
 * 频率）。实例 hash 常数 113.317/6.7（moso 103.717 / nigra 107.317 /
 * multiplex 109.317 / propinqua 111.217 去相关）；树高锚 **1.6 m 同源**
 * （×${VENTRICOSA_WIND_H_SCALE}——profile slot-0 heightDomain 域中值直读，
 * 族内最小第五数据点）；**空间波波长 ~3.5 m**（x 1.82 / z 1.21——抱团
 * 密丛丛径 0.7m 适配〔multiplex 1.60/1.06 对丛径 0.9m 的比例外推〕——丛内
 * 秆间相位互异可读）；沿秆滞后 ${VENTRICOSA_CANE_LAG} rad/m（= 0.14 ×
 * 12.5/1.6 归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）。
 */
const VENTRICOSA_WIND = /* glsl */ `
// ventricosa wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float vntPhase = fract(sin(aSeed * 113.317 + 6.7) * 43758.5453);
float vntH = clamp(position.y * ${VENTRICOSA_WIND_H_SCALE}, 0.0, 1.0); // /1.6m 同源锚（slot-0 heightDomain [1.2, 0.8] 域中值直读——族内最小第五数据点；锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮；偏差谱系归族门复核位）
float vntGate = smoothstep(0.0, 0.72, vntH); // 满秆门控丛生式适配（位 8——branchStart [0.09,0.11] 满秆低段：下段保留响应 vs 散生式 (0.05,0.85)；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float vntBulgeW = (vntH <= ${fmt(VNT_BULGE_FULL)}) ? 1.0 : ((vntH >= ${fmt(VNT_BULGE_END)}) ? 0.0 : (${fmt(VNT_BULGE_END)} - vntH) / ${fmt(VNT_BULGE_END - VNT_BULGE_FULL)}); // 畸形段窗（3a BULGE_FULL/BULGE_END 同值——满幅 [0,0.32] → 0.58 线性衰减）
float vntStiff = 1.0 - 0.75 * vntBulgeW; // 两态响应域差异（位 8——畸形矮秆直立矮缩挠度可忽略 ⇒ 窗内衰减 75% / 上段正常秆悬臂满响应；系数工程定档缺口候选⑤）
float vntJitV = ${VENTRICOSA_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（0.31Hz × 幅 0.085m 顶——沿族先例语义绝对物理量不外推〔1.6m 级相对摆幅 5.3% 谱系最端——回调位归主代理裁定窗缺口候选④〕；静止弯垂归几何侧静态弯垂带 0.30-0.46 偏挺零均值纯摆）
// 相位 = 实例个体 + 秆间空间波（波长 ~3.5m——抱团密丛丛径 0.7m 适配，丛生式先例 1.60/1.06 对丛径 0.9m 的比例外推）+ 沿秆滞后 1.09375 rad/m（= 0.14×12.5/1.6 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波）
float vntCanePh = vntPhase * 6.28318 + position.x * 1.82 + position.z * 1.21 + position.y * ${fmt(VENTRICOSA_CANE_LAG)};
float vntCane = aBend * vntGate * vntStiff * 0.085 * sin(uTime * 1.95 + vntCanePh); // 大挠度悬臂档 × 两态刚度衰减（畸形段挠度可忽略 ↔ 上段悬臂）
// 尺度② 叶簇高频细颤（线状披针长叶簇——19-25 rad/s 高频端 × ≤5mm）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float vntFlutW = 19.0 + 6.0 * vntJitV;
float vntFlutter = aBend * 0.005 * sin(uTime * vntFlutW + vntPhase * 6.28318 + position.y * ${fmt(VENTRICOSA_FLUT_POS_WAVE)});
transformed.xz += vec2(0.894, 0.447) * (vntCane + vntFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(vntCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * vntFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vVentricosaJit = vntJitV;
vVentricosaAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元弱-中谱 lerp 直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（线状披针簇生聚合卡——族内第五例：5 叶谱工程定档）：
 * 卡域 v∈[2,3) 归一 t = (v−2)/0.97 ∈ [0,1] 卡基〔挂点侧〕→ 卡尖，u = 卡内
 * 横向 s = u−0.5 卡心居中；逐卡 jitter 源 = vVentricosaJit per-card hash：
 * 簇生点近卡基放射 + 单叶线状披针轮廓（aspect 4.5–18.0 换算锚带内逐叶变化
 * 〔族内叶长域上限档——叶长 9–18cm〕+ 先端长渐尖 + 最宽 ≈0.46 中偏基）+
 * 叶内弧（High）+ **叶域门 mix 形式（域外恒 −1——乘法 step 域外零化 = 整卡
 * 实心板缺陷，结构性红线）**+ **导数感知亚像素退化门**（近景 ≥2px 原值 /
 * 中距亚像素 → 胶囊簇团收敛 + AA 导数化 + 剪影厚度保持）。档位：High =
 * 5 叶全形（弧）/ Mid = 5 叶简版（**去叶内弧——程序瘦身**）/ Low = 单团簇
 * 剪影。全 ALU 零 facVnoise（深度同源红线）；fwidth = WebGL2 内建；out
 * 通道无条件覆写（X4000 口径）。
 */
function ventricosaLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const curveTerm = isHigh
    ? '    float vntCurve = 0.28 * sin(vntJit * 5.1 + float(vntI) * 1.7); vntAcross += vntCurve * vntTl * vntTl; // 叶内弧（披垂微弯——High only）\n'
    : '';
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float vntSolid(float vntA0, float vntRead0) {
  return mix(clamp((vntA0 + (1.0 - vntRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), vntA0, vntRead0);
}
float ventricosaLeafAlpha(vec2 vntUv, float vntJit, out float vntLh, out float vntIn) {
  vntLh = 0.0; vntIn = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float vntS = vntUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float vntT = clamp((vntUv.y - 2.0) / ${fmt(VENTRICOSA_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float vntX = vntS / ${fmt(VENTRICOSA_CARD_WL)}; // 长度单位折算（宽/长 0.57143——线状披针细长垂挂卡；卡半宽 0.875）
  float vntEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.048 u 单位 / |grad(u)|
  //（单叶全宽 = L/A 换算——叶宽 1-2cm 族内同档输入；细长线状披针长径比大 ⇒ 亚像素门更早介入）。
  // 门带 (0.9, 2.0)：近景 >=2px 原值逐位不动（细线叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ vntSolid（H3b）。
  float vntLeafPx = 0.048 / max(fwidth(vntUv.x), 1e-4);
  float vntRead = smoothstep(0.9, 2.0, vntLeafPx);
  // 簇生点（末级小枝顶端——放射状簇生枝端下垂 [8][10]；近卡基 + jitter 微移）
  vec2 vntNode = vec2((vntJit - 0.5) * 0.10, 0.16 + 0.05 * sin(vntJit * 5.3 + 1.1));
  // 叶并集（5 叶谱工程定档——每小枝叶数 Unknown〔志书未载，照片单轮 5-9 片不承重 Spec §2〕→ 主叶恒在 + 内对外对各 92% 独立门 ⇒ 在场 ∈ [3,5]；姿态 jitter = vntJit per-card hash）
  float vntBest = -1.0;
  for (int vntI = 0; vntI < 5; vntI++) {
    float vntSel = float(vntI);
    // 姿态角（卡基放射扇：主叶 90 度 ±14 / 内对 ±38 / 外对 ±76 度 ±13 度——放射簇生枝端下垂扇谱）
    float vntPh = 1.5708 + (vntJit - 0.5) * 0.50;
    float vntLen = 0.30 + 0.06 * sin(vntJit * 6.28318 + 1.30);
    float vntEx = 1.0;
    if (vntSel > 0.5 && vntSel < 1.5) { vntPh = 0.6632 + (vntJit - 0.5) * 0.46; vntLen = 0.27 + 0.05 * sin(vntJit * 6.28318 + 2.50); vntEx = step(0.015, 0.5 + 0.5 * sin(vntJit * 13.30 + 1.90)); } // 右内叶 92%
    else if (vntSel > 1.5 && vntSel < 2.5) { vntPh = 2.4784 + (0.5 - vntJit) * 0.46; vntLen = 0.27 + 0.05 * sin(vntJit * 6.28318 + 4.10); vntEx = step(0.015, 0.5 + 0.5 * sin(vntJit * 13.30 + 4.40)); } // 左内叶 92%
    else if (vntSel > 2.5 && vntSel < 3.5) { vntPh = 0.2332 + (vntJit - 0.5) * 0.44; vntLen = 0.24 + 0.05 * sin(vntJit * 6.28318 + 5.50); vntEx = step(0.015, 0.5 + 0.5 * sin(vntJit * 13.30 + 5.60)); } // 右外叶 92%
    else if (vntSel > 3.5) { vntPh = 2.9084 + (0.5 - vntJit) * 0.44; vntLen = 0.24 + 0.05 * sin(vntJit * 6.28318 + 0.70); vntEx = step(0.015, 0.5 + 0.5 * sin(vntJit * 13.30 + 6.90)); } // 左外叶 92%
    vec2 vntDir = vec2(cos(vntPh), sin(vntPh));
    vec2 vntQ = vec2(vntX, vntT) - vntNode;
    float vntAlong = dot(vntQ, vntDir);
    float vntAcross = dot(vntQ, vec2(-vntDir.y, vntDir.x));
    float vntTl = vntAlong / vntLen;
${curveTerm}    // 线状披针单叶轮廓（换算锚 aspect 4.5-18.0 带内逐叶——ventricosa 叶 9-18×1-2cm 族内叶长域上限档）：最宽 ~0.46 中偏基（pow(tl,0.92) 峰位基偏）+ 先端长渐尖（尖半指数 0.72 缓收）+ 窄基快展（基半指数 1.55）
    float vntAsp = mix(${fmt(VENTRICOSA_LEAF_ASP_LO)}, ${fmt(VENTRICOSA_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(vntJit * 6.28318 + vntSel * 2.399));
    float vntHw = vntLen / (2.0 * vntAsp) * pow(max(sin(3.14159 * pow(clamp(vntTl, 0.0, 1.0), 0.92)), 0.0), mix(1.55, 0.72, smoothstep(0.0, 0.55, vntTl)));
    vntHw = mix(vntHw, 0.055, (1.0 - vntRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距簇状披垂面」）
    float vntInL = step(0.0, vntTl) * step(vntTl, 1.0) * vntEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float vntE = mix(-1.0, vntHw - abs(vntAcross), vntInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    vntEdge = max(vntEdge, vntE);
    if (vntE > vntBest) { // 最近叶归属（变奏色层消费——叶级 hue/luma 源）
      vntBest = vntE;
      vntLh = 0.5 + 0.5 * sin(vntJit * 6.28318 + vntSel * 2.399 + 0.7);
      vntIn = vntInL;
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float vntAa = max(0.012, fwidth(vntEdge) * (1.0 - vntRead));
  return vntSolid(clamp(vntEdge / vntAa + 0.5, 0.0, 1.0), vntRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距披垂簇块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only）
  float vntE = 1.0 - length(vec2(vntX / 0.50, (vntT - 0.46) / 0.44));
  float vntDip = 0.22 * exp(-dot(vec2(vntX / 0.16, (vntT - 0.18) / 0.14), vec2(vntX / 0.16, (vntT - 0.18) / 0.14)));
  vntE -= vntDip; // 簇生点侧微缺（卡基附着端收口）
  vntIn = step(0.0, vntE);
  vntLh = vntJit;
  return clamp(vntE / max(0.02, fwidth(vntE)) + 0.5, 0.0, 1.0);
}
`;
  return isHigh || isMid ? head + leafUnion : head + lowBlob;
}

/**
 * 深度 alpha 域路由（卡影深度材质）：**v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF**
 * （本地常量沿家族契约值——与 3a 导出 VENTRICOSA_UV_DOMAIN_THRESHOLD 逐位
 * 同值）。单返回 + 声明处初始化（T021.8 X4000 口径——初值 1.0 = 守卫方向：
 * 未初始化读绝不 < alphaTest 误裁影几何）。单域守卫（管组 aLeafRand =
 * ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫模式结构性不可用——moso 缺口候选①族内
 * 沿承，v 域隔离 = 3a uv 契约唯一防线）。**单卡零分叉（结构性）**——全
 * 文件零 preset 分支。
 */
const VENTRICOSA_DEPTH_ALPHA = /* glsl */ `
float ventricosaDepthAlpha(vec2 vntUv, float vntJit) {
  float vntD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (vntUv.y >= ${fmt(VENTRICOSA_UV_DOMAIN_GATE)}) {
    float vntDLh = 0.0; float vntDIn = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读）
    vntD = ventricosaLeafAlpha(vntUv, vntJit, vntDLh, vntDIn);
  }
  return vntD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长）→ 节号 n(t) = nodeCount·φ(t)/Φ——
 * internode 曲线组（**两段式身份曲线 base 0.55 / mid 1.60 / tip 0.95 /
 * peak 0.70——ventricosaShapeProfile internode 全组 Step 2 冻结身份组直读**
 * 〔畸形段短缩锚 + 上段正常续接——位 1 曲线改型承载位；vs 族值 0.18/1.75/
 * 0.50/0.55〕），profile 身份组直读字面量注入，槽间恒等合法）分段线性近似
 * 的 ln 解析积分（「基密〔畸形短缩〕-上段长-梢部微短」→ 节距 v 域非均匀 →
 * 节号非线性单调）；n(1) = 35 恒等（A5 归一不变量材质侧镜像——nodeCount 35
 * = 预算工程定档〔两段式自然带 25–50 ∩ 预算可行 N ≤ 35——Step 2 模块头
 * 预算节记档，节数不冒充现实锚〕——测试 JS 镜像锁）。**High/Mid 注入
 * （Low 去——nigra 型）**：节环深褐/绢毛白环 = 节位窗属性 High/Mid only；
 * Low 畸形段主色 = 位置窗直读零节相位依赖（族内 Low 口径成员差异记档
 * 缺口候选⑧）。
 */
const VENTRICOSA_NODE_PHASE = /* glsl */ `
float ventricosaNodeNum(float vntT) {
  float vntA1 = ${fmt((VENTRICOSA_SLOT0_PROFILE.internode.internodeMidRatio - VENTRICOSA_SLOT0_PROFILE.internode.internodeBaseRatio) / VENTRICOSA_SLOT0_PROFILE.internode.internodePeakPos)};
  float vntA2 = ${fmt((VENTRICOSA_SLOT0_PROFILE.internode.internodeTipRatio - VENTRICOSA_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - VENTRICOSA_SLOT0_PROFILE.internode.internodePeakPos))};
  float vntP = ${fmt(VENTRICOSA_SLOT0_PROFILE.internode.internodePeakPos)};
  float vntR0 = ${fmt(VENTRICOSA_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float vntR1 = ${fmt(VENTRICOSA_SLOT0_PROFILE.internode.internodeMidRatio)};
  float vntR2 = ${fmt(VENTRICOSA_SLOT0_PROFILE.internode.internodeTipRatio)};
  float vntPhi1p = log((vntR0 + vntA1 * vntP) / vntR0) / vntA1;
  float vntPhiTot = vntPhi1p + (log(vntR2) - log(vntR1)) / vntA2;
  float vntPhi = vntT < vntP
    ? log((vntR0 + vntA1 * vntT) / vntR0) / vntA1
    : vntPhi1p + (log(vntR1 + vntA2 * (vntT - vntP)) - log(vntR1)) / vntA2;
  return ${VENTRICOSA_SLOT0_PROFILE.nodeCount.toFixed(1)} * vntPhi / vntPhiTot; // n(1) = 35 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「上表面无毛、下表面密生短柔毛」
 *  FRPS=FOC [1][2]——**两面异色志书直载族内最明确**：正面 = 近轴 leafUpper
 *  翠绿 / 背面 = 离轴 leafLower 灰绿提亮〔毛被哑光读向〕；色锚单源 import
 *  绝对赋值） */
const VENTRICOSA_LEAF_HEAD = /* glsl */ `
// ventricosa:leaf —— 线状披针簇生聚合卡 SDF 裁切 + 两面色基色（近轴翠绿 ↔ 离轴灰绿——gl_FrontFacing 双面路由；jitter 源 vVentricosaJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float vntLh; float vntIn;
float vntAlpha = ventricosaLeafAlpha(vUv, vVentricosaJit, vntLh, vntIn);
diffuseColor.a = vntAlpha;
vntCardAlpha = vntAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafUpperLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面（近轴）无毛翠绿 / 下面（离轴）密生短柔毛灰绿——[1][2] Verified 直载 + 色锚表工程值）
`;

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——常绿竹叶色层次 + 明度 ±4%；变奏源 = SDF
 *  最近叶归属 hash——叶级独立变奏；变奏带不扩档记档） */
const VENTRICOSA_LEAF_VAR = /* glsl */ `
float vntHueT = 0.5 + 0.5 * sin(vntLh * 6.28318 + vVentricosaJit * 4.71);
vec3 vntHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), vntHueT); // 冷绿↔暖黄绿（常绿竹叶色微差层次——带不扩档）
float vntLuma = 0.96 + 0.08 * sin(vntLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.10 的冠带门：**满秆枝叶 ⇒ 门控
 *  近全秆强为 branchStart [0.09,0.11] 低段直读的结构性结果**〔multiplex
 *  0.135 同判〕：下段叶微暗、冠带内亮度恢复；树高锚同源换算） */
const VENTRICOSA_LEAF_SHADE = /* glsl */ `
float vntShade = clamp((vTreePos.y * ${VENTRICOSA_WIND_H_SCALE} - ${fmt(VENTRICOSA_BRANCH_MID)}) / 0.30, 0.0, 1.0); // 冠带门（枝下高域中值 0.10——满秆枝叶低分枝层；带宽 0.30）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.30m 抱团小丛丛级簇聚〔1.6m
 *  级体量 × 频率 3.3——propinqua 2.6 的小体量上修〕；Mid/Low 去） */
const VENTRICOSA_LEAF_CLUMP = /* glsl */ `
vntClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 3.3 + vec2(83.1, 55.7));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const VENTRICOSA_LEAF_MUL_HIGH = /* glsl */ `
vec3 vntMul = vntHue * vntLuma * (0.82 + 0.18 * vntShade) * (0.95 + 0.10 * vntClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= vntMul;
`;
const VENTRICOSA_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 vntMul = vntHue * vntLuma * (0.82 + 0.18 * vntShade);
diffuseColor.rgb *= vntMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight）。**0.30 草质带
 *  同值档**（竹族叶位同值链第五例——叶小光路短保守不越位）+ 黄绿透光色
 *  （叶绿体透光通用——族同值档记档）+ jitter 变奏。 */
const VENTRICOSA_LEAF_TRANSLUCENCY = /* glsl */ `
// ventricosa:leaf —— 背光透射（0.30 草质带同值档——线状披针叶背光透亮读向；黄绿透光）
#if NUM_DIR_LIGHTS > 0
  float vntBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float vntTransVar = 0.60 + 0.40 * sin(vVentricosaJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(vntBackF, 3.0) * vntTransVar * vntCardAlpha * 0.30;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vVentricosaAgeT = 管组 aLeafRand ageT
 *  直读透传；leafCard 片元用子集手写） */
const VENTRICOSA_CULM_FRAG_DECLARE = /* glsl */ `
varying float vVentricosaAgeT;
varying vec3 vTreePos;
`;

/**
 * 龄相段（**单卡直读零路由——族内首例单卡成员结构性无 preset 分支**）：
 * per-culm ageT 直读（弱-中谱常态混龄——posHash × culmAgeMix 0.45 弱-中
 * 谱宽烘焙承载；缺省属性 0 = 幼端安全）。
 */
const VENTRICOSA_CULM_AGE = /* glsl */ `
float vntAgeT = clamp(vVentricosaAgeT, 0.0, 1.0); // per-culm 龄相直读（3a 烘焙 ageT 单源——Step 2 设计②；单卡成员零重映射零色层路由——位 3）
`;

/**
 * 畸形段窗 GLSL 段（身份第一轴——③差异面；**跨档恒在**：High/Mid 节位窗
 * 增强面之外，主色窗 = 位置窗直读 vUv.y 零节相位依赖 ⇒ Low 亦在）。
 */
const VENTRICOSA_CULM_BULGE_WIN = /* glsl */ `
float vntBulgeGate = (vUv.y <= ${fmt(VNT_BULGE_FULL)}) ? 1.0 : ((vUv.y >= ${fmt(VNT_BULGE_END)}) ? 0.0 : (${fmt(VNT_BULGE_END)} - vUv.y) / ${fmt(VNT_BULGE_END - VNT_BULGE_FULL)}); // 畸形段窗（3a BULGE_FULL/BULGE_END 同值本地字面量——位 1 两通道同窗；满幅基段-中段 [0,0.32] → 0.58 线性衰减至上段正常 [8][10]）
`;

/**
 * 秆色合成·弱-中谱 + 畸形段主色（**弱龄相谱两点 lerp + 畸形段节位门控主色
 * ——位 1/位 3）**：幼端深绿 (63,107,79) **族内最暗幼端 + 唯一无粉位** →
 * 老端橄榄黄绿 (131,144,85)（弱承证黄绿方向端——老秆色分歧两端开放记档）
 * + 畸形段主色 culmBulb #6e8050 黄绿橄榄（畸形秆黄绿-橄榄绿照片双问
 * [8][10] Inferred——**族内唯一畸形段主色键**；amp 0.55 满幅窗）。**节号/
 * 节距在本段计算环带段复用**（propinqua 组装序——High/Mid）。
 */
const VENTRICOSA_CULM_COLOR = /* glsl */ `
vec3 vntCulm = mix(${v3(culmYoungLinear)}, ${v3(culmOldLinear)}, vntAgeT); // 弱-中龄相谱两点 lerp（幼深绿无粉 → 老橄榄黄绿——两端恒 G 主相 = 弱-中谱定性；无粉 = 无灰蓝调叠加零白粉路由）
vntCulm = mix(vntCulm, ${v3(culmBulbLinear)}, vntBulgeGate * 0.55); // 畸形段主色（黄绿橄榄——瓶状膨大段的色差读向主位；与 3a 半径剖面同窗）
`;

/**
 * 节环带 + 节间微色调（High 单环深褐 + 绢毛白环 + 枝盘门控 + 逐节间微色
 * ±2% + 环宽 fwidth AA 化〔亚像素环保持 1px 暗线〕；Mid 单环简版编译期
 * 替换）。**单环（multiplex 型）**——ventricosa Spec 无箨环/竿环两环分化
 * 记载（vs 刚竹属双环）；**节环深褐 = mix 向 culumNodeRing 颜色锚**（族内
 * 首例节环深色键——「节环深褐-黑褐」+「深色节环浅色节间色差明显」[8]）
 * + 畸形段强/上段弱门控（肿胀缢缩强档 nodeRidgeScale 0.7——畸形段 ring
 * 深色随窗增强）；**绢毛白环**（「箨环上下方各环生一圈灰白色绢毛/绢毛带」
 * FRPS=FOC [1][2]——节侧偏移白亮带 × 畸形段窗双门控，High only——近景
 * 节部色差读向候选〔Step 1 可选器官判定〕）。
 */
const ventricosaCulmRings = (level: ProceduralLevel): string => {
  const fuzzTerm = level === 'high'
    ? `
  float vntFuzz = (1.0 - smoothstep(0.05, 0.18, abs(vntRingNear - 0.10))) * vntBulgeGate; // 绢毛白环（箨环上下灰白绢毛环/带 [1][2]——节侧偏移带 × 畸形段窗双门控〔畸形竿为绢毛带〕）
  vntCulm *= 1.0 + 0.22 * vntFuzz; // 白亮带（灰白绢毛提亮——非独立色键，乘法提亮读向）
`
    : '';
  return /* glsl */ `
float vntNodeN = ventricosaNodeNum(vUv.y); // 节号（环带/绢毛白环节位门——High/Mid）
float vntRingNear = min(fract(vntNodeN), 1.0 - fract(vntNodeN)); // 距最近节位三角距离（0 = 节线）
float vntRingW = max(0.012, fwidth(vntRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float vntRing1 = 1.0 - smoothstep(vntRingW, vntRingW * 2.5, vntRingNear); // 单环（丛生式同型——Spec 无两环分化记载）
float vntBranchG = smoothstep(${fmt(VENTRICOSA_BRANCH_MID - 0.07)}, ${fmt(VENTRICOSA_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段强 / 裸秆段弱门控（枝下高域中值 0.10 过渡带——满秆低段 ⇒ 近全秆强丛生式同判）
float vntRingAmp = (0.55 + 0.45 * vntBranchG + 0.25 * vntBulgeGate); // 环深档（枝盘门控 + 畸形段增量——肿胀缢缩强档 nodeRidgeScale 0.7 的色侧读向）
vntCulm = mix(vntCulm, ${v3(culmRingLinear)}, vntRing1 * vntRingAmp); // 节环深褐（mix 向颜色锚——族内首例节环深色键；深色节环浅色节间色差 [8]）
${fuzzTerm}float vntIntTint = 0.5 + 0.5 * sin(floor(vntNodeN) * 2.399 + vVentricosaAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
vntCulm *= 0.98 + 0.04 * vntIntTint;
`;
};

/** 白斑痕统计调制（High only——畸形秆「带白斑痕」[8] Inferred：1× vnoise
 *  阈带点化 × 畸形段窗；Mid/Low 去——中远距斑痕不可辨） */
const VENTRICOSA_CULM_SPECK = /* glsl */ `
float vntSpeck = smoothstep(0.60, 0.80, facVnoise(vec2(vUv.x * 4.0, vUv.y * 7.0) + vec2(77.3, 59.1))); // 白斑痕统计调制（周向 4 周波 × 纵向 7——密节短节间尺度）
vntCulm = mix(vntCulm, vec3(0.80, 0.80, 0.76), vntSpeck * vntBulgeGate * 0.45); // 斑痕提亮（灰白点化——畸形段窗内）
`;

/** 秆面微变（High 1× vnoise ±2%——弱-中谱保守档 multiplex/propinqua 同值；
 *  「幼时光滑无毛」[1][2]——零沟脊零皮孔零剥落 absence + 零白粉〔差异⑥〕） */
const VENTRICOSA_CULM_TONE = /* glsl */ `
float vntTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(85.1, 67.7)); // 秆面微变（周向 3 周波 + 纵向 0.8——±2% 弱-中谱保守微变）
`;

/** 合成·High（弱-中谱 + 畸形段主色 + 白斑痕 + 单环深褐 + 绢毛白环 + 节间色
 *  + 微变 + 干基弱暗化） */
const VENTRICOSA_CULM_MUL = /* glsl */ `
vntCulm *= vec3(0.98 + 0.04 * vntTone); // 弱-中谱均匀微变 ±2%
vntCulm *= mix(vec3(1.0), vec3(0.93, 0.94, 0.93), (1.0 - smoothstep(0.038, 0.154, vTreePos.y)) * 0.5); // 干基弱暗化（枝下裸秆近地段——1.6m 锚等比带 0.038-0.154m〔0.024-0.096 m/m 换算〕）
diffuseColor.rgb = vntCulm;
`;

/** 合成·Mid（弱-中谱 + 畸形段主色 + 单环深褐 + 节间色——中距身份 = 龄相
 *  混调 + 畸形段色块 + 节环深色节奏；去白斑痕/绢毛白环/微变/暗化/噪声库） */
const VENTRICOSA_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = vntCulm;
`;

/** 合成·Low（龄相谱 + 畸形段主色 only——远距「深绿-橄榄黄混调 + 畸形段
 *  橄榄色块」；**畸形段窗 = 位置窗直读零节相位依赖 ⇒ Low 在**〔身份第一轴
 *  跨档恒在——vs propinqua Low 节相位在位的族内口径差异记档缺口候选⑧〕；
 *  去环带去节相位去微变零噪声零库去透射） */
const VENTRICOSA_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = vntCulm;
`;

/** 背光透射·秆域（实心低透 0.06——绿秆微透光感〔moso/propinqua 同值档〕；
 *  透光色绿调） */
const VENTRICOSA_CULM_TRANSLUCENCY = /* glsl */ `
// ventricosa:culm —— 背光微透（0.06 实心低透——绿秆微透光感；绿调微透）
#if NUM_DIR_LIGHTS > 0
  float vntBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.34, 0.52, 0.26) * directionalLights[0].color * pow(vntBackF, 3.0) * 0.06;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：**弱-中龄相谱两点 lerp + 畸形段节位门控
 * 色差**——per-culm 龄相（ageT 直读单源）+ 畸形段主色 culmBulb + 白斑痕
 * （High）+ 单环深褐 culumNodeRing + 绢毛白环（High）+ 枝盘门控 + 节间
 * 微色 + 干基暗化 + 秆面微变（High）。「幼时光滑无毛」absence（零沟脊零
 * 皮孔零剥落 + **零白粉〔族内唯一无粉位〕**）。level 分档（缺省 'high'）：
 * Mid 单环简版 + 去白斑痕/绢毛白环/微变/暗化后档；Low 龄相谱 + 畸形段主色
 * only（位置窗直读——节相位 Low 去）。**单卡零 preset 分支**（位 3——
 * preset 形参 F5 兼容透传恒 default）。
 * 底参：culmYoung 深绿（记账位——GLSL 域内弱-中谱 lerp 绝对赋色）/ m 0 /
 * r 0.42 竹皮光洁档（「幼时……光滑无毛」FRPS=FOC——moso/propinqua 0.42
 * 同值档独立记档；环带微糙 +0.06 经 roughnessmap 注入）/ FrontSide（秆管
 * 闭合实体——无裁切无 alphaTest）。
 */
export function createVentricosaCulmMaterial(
  level: number | string = 'high',
  preset?: VentricosaCardPresetId | string,
  _profile: BambooShapeProfile = VENTRICOSA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeVentricosaLevel(level);
  void normalizeVentricosaPreset(preset); // 单卡成员——恒 default 零分支（F5 签名兼容；消费留痕防未用参 lint）
  const material = new THREE.MeshStandardMaterial({
    color: VENTRICOSA_CULM_YOUNG_COLOR, // 幼秆深绿（记账位——GLSL 域内弱-中谱 lerp 绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.42, // 竹皮光洁档（「幼时光滑无毛」FRPS=FOC——moso/propinqua 0.42 同值档独立记档）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位/畸形段窗域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const ringBody = lv === 'low' ? '' : ventricosaCulmRings(lv); // Low 去节相位/环带变量段（畸形段主色 = 位置窗直读在位）
  const speckBody = lv === 'high' ? VENTRICOSA_CULM_SPECK : '';
  const toneBody = lv === 'high' ? VENTRICOSA_CULM_TONE : '';
  const mulBody = lv === 'high' ? VENTRICOSA_CULM_MUL : lv === 'mid' ? VENTRICOSA_CULM_MUL_MID : VENTRICOSA_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.06 * vntRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.42${ringRough}, 0.05, 1.0); // 节环带微糙${lv === 'low' ? '（Low 无环带项）' : ''}`;
  const nodePhaseLib = lv === 'low' ? '' : VENTRICOSA_NODE_PHASE; // 节相位 High/Mid 注入（Low 去位置窗直读）
  const body = `${VENTRICOSA_CULM_AGE}
${VENTRICOSA_CULM_BULGE_WIN}
${VENTRICOSA_CULM_COLOR}
${ringBody}${speckBody}${toneBody}${mulBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（白斑痕 + 微变——Mid/Low 零采样零库）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${VENTRICOSA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${VENTRICOSA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${VENTRICOSA_CULM_FRAG_DECLARE}
${nodePhaseLib}
${noiseLib}`,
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
${roughBody}`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨——先例纪律）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${VENTRICOSA_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `ventricosa:culm${levelKeySuffix(lv)}`; // 单卡零 preset 维键（9 键互异面）
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**线状披针簇生聚合卡 SDF**（族内第五
 * 例 5 叶谱工程定档——每小枝叶数 Unknown：主叶恒在 + 内对外对各 92%，在场
 * ∈ [3,5]——照片单轮 5–9 片不承重的工程下段定档，缺口候选②）+ **两面色**
 * （gl_FrontFacing 路由 leafUpper 翠绿 ↔ leafLower 灰绿——两面异色志书直载
 * 族内最明确）+ 逐叶变奏 + 透射 0.30 草质带。level 分档（缺省 'high'）：
 * Mid = 5 叶简版（去叶内弧去叶团去噪声库）；Low = 团剪影 + 去透射（片元零
 * 噪声先天成立）。**不随 preset 分叉（单卡结构性）**。风动两尺度同秆
 * （aBend = 挂点弧长卡位权重——悬臂随秆 × 畸形段刚度衰减 + 高频细颤）。
 * 底参：leafUpper 翠绿（记账位——GLSL 域内两面路由绝对赋色）/ m 0 /
 * r 0.48 薄叶微泽档（族先例同值带；背面 +0.06 微糙——毛被哑光读向）/
 * DoubleSide（卡面双面可见——两面异色路由）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。
 */
export function createVentricosaLeafCardMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = VENTRICOSA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeVentricosaLevel(level);
  const material = new THREE.MeshStandardMaterial({
    color: VENTRICOSA_LEAF_UPPER_COLOR, // 近轴翠绿（记账位——GLSL 域内两面路由绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.48, // 薄叶微泽档（族先例同值带独立记档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = ventricosaLeafSdfSource(lv);
  const varBody = lv === 'high'
    ? VENTRICOSA_LEAF_HEAD + VENTRICOSA_LEAF_VAR + VENTRICOSA_LEAF_CLUMP + VENTRICOSA_LEAF_SHADE + VENTRICOSA_LEAF_MUL_HIGH
    : VENTRICOSA_LEAF_HEAD + VENTRICOSA_LEAF_VAR + VENTRICOSA_LEAF_SHADE + VENTRICOSA_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透射注入）
  const domainVars = 'float vntCardAlpha = 1.0; float vntClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${VENTRICOSA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${VENTRICOSA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vVentricosaJit;
varying vec3 vTreePos;
${noiseLib}
${sdf}`,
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
roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.06 + (vntClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.06（密生短柔毛毛被哑光读向）+ 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${VENTRICOSA_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `ventricosa:leaf${levelKeySuffix(lv)}`;
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（域路由单守卫——沿家族契约值，与 3a 导出阈值逐位同值）+
 * alphaTest 0.5。SDF alpha 与卡表面材质共享同一 GLSL 生成器串（同档同串
 * ——表面改叶形深度自动同步）；jitter = VENTRICOSA_CARD_JIT_EXPR 共享
 * 表达式（与表面 VENTRICOSA_WIND 逐字同串——影/表面叶形逐位一致前提）；
 * **单卡零分叉（结构性）**。**深度片元不挂噪声库**（SDF 串零 facVnoise）；
 * 风动不进 depth pass（静态影取舍沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写双面；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写 0.5（与本值一致）。
 */
export function createVentricosaCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = VENTRICOSA_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizeVentricosaLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = ventricosaLeafSdfSource(lv); // 档内与表面一致（5 叶全形 / 5 叶简 / 团）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vVentricosaJit; // SDF jitter 源（与表面 VENTRICOSA_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vVentricosaJit = ${VENTRICOSA_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vVentricosaJit;
${sdf}
${VENTRICOSA_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = ventricosaDepthAlpha(vUv, vVentricosaJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（家族契约阈值）`,
    );
  };
  material.customProgramCacheKey = () => `ventricosa:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_ventricosa 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——四前成员
 *  Bundle 同构，组序 [秆, 卡] 对位） */
export interface VentricosaMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createVentricosaMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口 :223 按此解构
 * 调用）。**单卡成员（族内首例）**：preset 形参保留 = F5 签名兼容透传，
 * 三件均零 preset 分支（culm/canopy/depth GLSL 恒同——单卡结构性保证）。
 * level 宽型收（number | string——normalizeVentricosaLevel 语义路由）。
 * 每次调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）。
 */
export function createVentricosaMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: VentricosaCardPresetId = 'default',
): VentricosaMaterialsBundle {
  void preset; // 单卡成员——default 唯一，透传形参零分支（位 3 记档）
  return {
    culm: createVentricosaCulmMaterial(level, preset, profile),
    canopy: createVentricosaLeafCardMaterial(level, profile),
    canopyDepth: createVentricosaCardDepthMaterial(level, profile),
  };
}
