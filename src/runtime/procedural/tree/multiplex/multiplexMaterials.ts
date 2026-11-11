/**
 * runtime/procedural/tree/multiplex/multiplexMaterials —— 孝顺竹
 * （*Bambusa multiplex*，asset_bamboo_multiplex，竹族第三成员·丛生式首证 +
 * 竹篱消费场景承证位）竹秆 / 线形密簇叶卡 / 卡影深度材质（T030.3 Step 3b，
 * 竹族材质族内第三例——**丛构式身份承重让位于秆色轴**：default 弱龄相谱 +
 * alphonse 跨基因型品种条纹卡）。
 *
 * 职责：复制 moso/nigraMaterials（T030.1/T030.2 Step 3b）已验收的配方方法
 * 全套纪律（onBeforeCompile 注入工厂：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰 / 深度材质同源 GLSL / 风动两尺度 / 档位递减），
 * 物种配方按孝顺竹自己的 Reference Spec 换装——Spec
 * docs/research/multiplex-reference.md **@1.0**（任务书锚点 1.0，开工前已
 * 校验一致；生产一律以「消费摘要」区为准，秆色/花秆变体/叶/风动差异面下钻
 * §2/§5/§9）。
 *
 * 【与 moso/nigra 的复制改造差异面清单（每项 Spec/任务书裁定锚）】
 *   ① **default 秆龄相 = 弱谱两点 lerp（moso 型）**：幼秆青绿 #4f7a58 → 老秆
 *      黄绿 #75965a（「幼秆绿色薄被白蜡粉 → 老时光滑无毛绿色」+ 黄绿方向
 *      照片判读 Spec §5 Verified/Inferred——**弱龄相谱**：两端色差幅度族内
 *      最小，无 nigra S1–S4 分段、无 moso 白粉厚退序列；观秆识别轴族内最弱
 *      端 → 身份承重让位于丛构式轴〔任务书 Step 1 近缘差分④〕）；色端点
 *      全部 MULTIPLEX_PRESET_COLOR_ANCHORS 单源 import；
 *   ② **双卡路由 = default 原变种绿秆常态 ∥ alphonse 花秆品种相**（任务书
 *      位 2——D44 #7 证据链完整 Verified 建卡：FRPS「节间黄色、具不同宽度
 *      的绿色纵条纹」+「黄金间碧玉」+ 英园艺 bright golden-yellow with
 *      random green stripes [9][10] + 照片双问黄底+绿/乳白细纵条纹 [15]）=
 *      **跨基因型品种卡谱位**（三卡谱位记档：moso powder 幼相特化 ∥ nigra
 *      mature 成熟相特化 ∥ multiplex alphonse 品种相——herb 观花类卡内容
 *      分源同构）；**culm 随卡分叉 = 轴向条纹图案**〔角向 u 周向条纹 + 节间
 *      连续/过节变化读向——preset 维零契约字段结构性保证不破，几何/深度跨
 *      卡恒等 D44 #3 沿承；条纹全龄稳定（品种级稳定特征非龄相）+ 新秆红粉
 *      调 ageT 低段弱读向〔[15]×[9] 互证 Verified〕〕；
 *   ③ **幼秆薄白蜡粉 = ageT 低段属性**（位 2——「幼时薄被白蜡粉」[1][2]
 *      Verified + 「灰蓝白粉霜感」[14] → **不建 preset 色层路由**（nigra 位 3
 *      先例同构），pow(1−ageT, 3) 低段集中 + 乘性微提亮**灰蓝调**（B 分量
 *      抬高——vs moso powder 白色层/nigra 泛白提亮）+ 粉面微糙；幼秆棕色
 *      小刺毛（节间上半部 [1][2]）归同段 roughness 弱读向〔位 9 不建器官〕；
 *   ④ **无转色斑相 / 无双色光照 ramp**（Spec §5 明示「无 nigra 蜡质缎面
 *      光泽类特殊读向记载」——absence 不编造：无 S2/S3 斑相、无受光灰紫∥
 *      背光黑紫 ramp、无两道环（「节处稍隆起、无毛」单一直句 vs nigra 两环
 *      均隆起直句——**单环弱档** 0.10 同 moso 弱读向档记档））；
 *   ⑤ **干基枯箨枯调弱读向**（位 9 可选器官判定——「基部枯箨/老秆残留堆积
 *      为常态视觉」[13][14] Verified 不建几何构件 → 材质侧干基暗化带 + 枯黄
 *      褐乘性调制 High only——离地 1m 以下枯箨残留垂挂读向的色侧承载）；
 *   ⑥ **alphonse 条纹 = 2× vnoise 角向图案**：绿纹门 smoothstep(0.60, 0.66)
 *      〔u×13 周向——圆周 ~5–8 条随机宽〕+ 乳白纹门 smoothstep(0.68, 0.74)
 *      〔u×9 相位偏移——较宽稀〕；**节间相位域** = floor(节号) 阶梯（同一
 *      节间内连续、过节配置跳变——「条纹同一节间内连续、过节有变化」[15]
 *      Verified 直句谱）+ per-culm 相位偏移（vMultiplexAgeT hash 域——秆间
 *      条纹互异）；High/Mid 注入（中距竹篱消费档条纹 = alphonse 身份承重）/
 *      Low 静态黄绿混色（远距条纹不可辨——均化读向，零噪声零库）；
 *   ⑦ **叶簇卡 = 线形密簇 9 叶谱（两列羽状）**（Spec §2/§4 Verified「末级
 *      小枝具 5–12 叶、叶线形 5–16 × 0.7–1.6cm 两列羽状排布」——密簇端
 *      2–4 倍档 vs moso 2–4/nigra 2–3：**主轴顶叶 + 左右列各 4 叶循环**
 *      〔k=0..3 羽状开角 52°→22° 基开尖贴 + 锚点沿轴排布〕，恒在 5 片〔顶叶
 *      + 左右 k=0,1〕+ k≥2 四门各 ~75% 独立（去相关） ⇒ **在场叶数结构性 ∈ [5,9]** ⊂
 *      5–12 直句谱下中段〔上段 9–12 归族门密度横照——成本折衷记档：9 叶
 *      循环片元 ≈ 26× hash 单位 vs nigra 8.5×，密簇身份承重位〕）；**单叶
 *      aspect 7.0–16.0**（线形长宽比换算锚〔Spec §2 Inferred〕——较 nigra
 *      5.8–8.3 更窄长）；轮廓线形化（基半 1.25 快展 + 尖半 0.55 长渐尖——
 *      平行段更长 vs 披针）；叶色 = leafUpper #4c8748 亮绿 × leafLower
 *      #8fae8c 粉绿（「上表面亮绿、下表面粉绿」FOC [2] Verified 两面异色）；
 *   ⑧ **树高锚 5.5 m 同源 + 密丛相位谱适配**（heightDomain [4.5, 2.0] 域
 *      中值直读——位 6 裁定「丛高锚 = 域中值同源推导」；**悬臂摆幅 0.085
 *      沿 moso 语义值不外推**〔位 6：幅度无源沿 moso Unknown 处置〕；空间波
 *      波长收至 ~3.3 m〔x 1.60/z 1.06——抱团密丛 clumpRadius 0.45 秆距
 *      ~0.27 m/丛径 0.9 m，vs nigra 4.2 m 对 0.35–0.45 m——波长收保丛内
 *      秆间相位互异可读〕；沿秆相位滞后梯度按归一秆高等比〔0.14 →
 *      0.31818 rad/m——全秆滞后恒量 1.75 rad 悬臂模态语义；细颤 1.9 →
 *      4.31818 同则〕；**梢段响应集中门控 multiplex 适配**〔位 6：满秆枝叶
 *      风载沿全秆分布 vs 散生上段 → smoothstep(0.0, 0.72) 下段保留响应
 *      ——vs nigra (0.05, 0.85) 门控下沿放宽记档〕）；干基枯调带 0.10–0.50
 *      m（5.5 m 锚等比 moso 0.30–1.20）；秆域透射 0.07（「竿壁稍薄」[1][2]
 *      Verified → 微上浮 vs moso 0.06 记档）。
 *
 * 【与几何侧（3a 并行派遣中）的冻结接口对账（F1–F5；本文件 = 3b 侧实现）】
 *   - **F5 工厂签名冻结（与 3a 派遣简报一致）**：`createMultiplexMaterials
 *     (profile: BambooShapeProfile, level: number | string, preset:
 *     MultiplexCardPresetId)` → 材质组 `MultiplexMaterialsBundle { culm;
 *     canopy; canopyDepth }`（件名 = 3a 入口 asset_bamboo_multiplex 消费名
 *     〔组序 [秆, 卡] 对位——moso/nigra F5 同构〕；culm = 秆组
 *     MeshStandardMaterial / canopy = 卡组 MeshStandardMaterial /
 *     canopyDepth = mesh 级 customDepthMaterial 双域路由 MeshDepthMaterial）。
 *     内部三件分立工厂导出（createMultiplexCulmMaterial /
 *     createMultiplexLeafCardMaterial / createMultiplexCardDepthMaterial）。
 *     每次调用全部 new（D17 所有权随调用移交）。level 宽型收（number |
 *     string——'canopy' = 非构建档最近配方 low，未知值含数字一律回退 high）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——八消费值（culmYoung
 *     0x4f7a58 / culmOld 0x75965a / culmStripeYellow 0xcec16e /
 *     culmStripeGreen 0x3f6b4a / culmStripeCream 0xd8d9c4 / culmShootPink
 *     0xa86f5e / leafUpper 0x4c8748 / leafLower 0x8fae8c）全部 import
 *     MULTIPLEX_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown/crownAlphonse 两键归 3c CROWN_PRESETS 双行消费（本文件零 GLSL
 *     消费不导入——moso/nigra 同构）。
 *   - **F2 uv v 域（本地常量单侧记档——3a 并行落地后 3c 合并对账）**：秆管
 *     域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——
 *     本地常量 MULTIPLEX_UV_DOMAIN_GATE = 1.5 与卡域窗口 0.97 沿竹族家族
 *     契约值（moso/nigra F2 冻结）；multiplexGeometry 落地后导出侧域值与
 *     本侧逐位对账归 3c 合并对账（nigra 3a 会话内并行达成先例——本资产
 *     几何侧并行撰写中不阻塞）。
 *   - **F3 attribute 契约（Step 2 模块头设计②③冻结）**：**aSeed + aBend +
 *     aLeafRand 三 attribute 并存**（零新增 attribute 名——miscanthus:442-444
 *     全族先例）：aSeed = 实例级个体相位（池注入；普通 Mesh 缺省 0 → 常数相位
 *     安全）；aBend = 3a 烘焙逐顶点风动权重（管组 = (归一弧长)² 悬臂模态 /
 *     卡组 = 挂点节弧长位 hw——模态权重已烘焙，材质直乘不复合平方防过阻尼）；
 *     **aLeafRand = 3a 烘焙统计宿主**（管组 = per-culm 龄相参数 ageT 常值
 *     〔posHash × culmAgeMix 谱宽已含——Step 2 模块头设计②「驱动 3b 秆色
 *     弱谱 lerp 与 alphonse 卡 ageT 低段红粉读向」的几何承载位，材质零重算
 *     零 uniform〕/ 卡组 = per-card posHash jitter——设计③「卡色统计
 *     jitter」）；卡 jitter = (aSeed + aLeafRand) GLSL hash（实例互异 × 卡间
 *     互异——moso/nigra 同构）；per-culm 龄相 = ageT varying 直读
 *     （vMultiplexAgeT = aLeafRand）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 与 preset 唯一（culm
 *     6 键 = level×preset / leafCard 3 键 / depth 3 键——全 12 键互异；
 *     leafCard/depth 不随 preset 分叉 = 双卡共享程序的结构性保证）。
 *   - **风动树高锚同源（红线——conifer #8 同源口径，双向断言）**：
 *     MULTIPLEX_TREE_HEIGHT = MULTIPLEX_SLOT0_PROFILE.heightDomain 域中值
 *     直读（[4.5, 2.0] → **5.5 m**——「heightDomain 主秆涌现值同源 import
 *     禁另设锚常数」；锚同步轮直读涌现值，3c Stage 实测后偏差 >2% 归校准轮
 *     同步回调；摆幅/频率为绝对物理量不随锚联动——位 6「幅度无专项来源沿
 *     moso 语义值不外推」）。
 *   - 结构计数/身份类 profile 字段（nodeCount 22 / internode 全组 / 卡宽长比
 *     域中值 / branchStart 域中值）槽间恒等 → 字面量注入合法；槽差异连续字段
 *     （culmAgeMix 等）已由几何烘焙进 attribute，材质 program 字面量零槽依赖。
 *
 * 【竹叶 SDF——线形密簇聚合卡（族内第三例：9 叶谱两列羽状）】
 *   卡结构沿 moso/nigra 全套（簇生点近卡基 + 单叶轮廓 + 叶内弧〔High〕+
 *   叶域门 mix 形式红线 + 导数感知亚像素退化门 + Low 团剪影），本资产差异：
 *   ① 叶并集 = **9 叶循环两列羽状**（主轴顶叶恒在 90° + 左右列各 k=0..3
 *      〔开角 52°→22° 基开尖贴——羽状斜出；锚点沿轴 t = node + 0.05 +
 *      k×0.155 交替排布〕；恒在 5 片〔顶叶 + 左右 k=0,1〕+ k≥2 四门各 ~75% 独立（去相关）
 *      ⇒ **在场叶数结构性 ∈ [5,9]** ＝ Spec「末级小枝具 5–12 叶」直句谱
 *      〔Verified [1][2〕下中段——上段 9–12 归族门密度横照；Mid = 9 叶简版
 *      去叶内弧（程序瘦身）；Low = 单团簇剪影）；
 *   ② **单叶 aspect 7.0–16.0**（线形长宽比换算锚〔Spec §2 Inferred——叶
 *      5–16 × 0.7–1.6cm〕→ 更窄长线形叶；最大全宽 = L/A → 单叶 aspect 恒
 *      带内〔测试 JS 镜像锁〕）；轮廓线形化（warp 0.90 + 基半 1.25 快展 +
 *      尖半 0.55 长渐尖——平行段长于披针，线形直句读向）；亚像素门叶全宽
 *      输入 0.028 u 单位（L/A 中值换算——较 nigra 0.045 窄，门更早开）；
 *   ③ 叶色面：**两面色**（「上表面无毛亮绿 / 下表面粉绿密被短柔毛」[1][2]
 *      Verified——沿族 gl_FrontFacing 路由结构；leafUpper #4c8748 (76,135,72)
 *      亮绿 / leafLower #8fae8c (143,174,140) 粉绿灰绿）+ 逐叶变奏 ≤6%
 *      （常绿竹叶色层次——换叶期波动无专项来源弱承证〔沿 nigra §5 处置〕
 *      变奏带不扩记档）+ 背面微糙 +0.05（密被短柔毛）。
 *
 * 【秆材质——弱谱龄相 + alphonse 条纹 + 单环弱档 + 干基枯调】
 *   - **节相位反解**（材质承载节感的机制核——族先例同构）：v = 沿秆归一弧长
 *     → 节号 n(t) = nodeCount·φ(t)/Φ_total——internode 曲线组（base 0.18 /
 *     mid 1.75 / tip 0.50 / peak 0.55——**multiplexShapeProfile internode
 *     全组同值零偏离**〔跨属通性外推 Spec §2——簕竹属弱外推记档，比率组零
 *     偏离复用〕）分段线性近似的 ln 积分；n(1) = 22 恒等（A5 归一不变量的
 *     材质侧镜像——nodeCount 22 = 节间 30–50cm Verified 反推〔Spec §2
 *     Unknown 工程定档不冒充现实锚〕）；
 *   - **节环带**：单环弱档 0.10（「节处稍隆起、无毛」[1][2] Verified——
 *     同 moso 弱读向档；**无第二道环**〔nigra 两环直句 absence 记档〕）+
 *     枝盘段门控（branchStart 域中值 0.135 直读——**满秆枝叶 ⇒ 门控近全秆
 *     强**〔v > 0.205 全强带〕，门控机制沿族先例家族共性、multiplex 数值面
 *     低段直读的结构性结果）；环宽 fwidth AA 化；Mid 单环同档；Low = 去环
 *     （远距节律归几何秆列 + 弱谱混色）；
 *   - **节间微色调**：逐节间 hash 微色 ±2%（floor(n) 阶梯 × per-culm ageT
 *     hash——节间内恒定、节位跳变被环带掩盖；弱谱色差幅度小 ±2% 保守档）；
 *   - **per-culm 龄相（ageT 直读单源）**：vMultiplexAgeT = 管组 aLeafRand
 *     = 3a 烘焙 per-culm 龄相参数（Step 2 设计②单源——posHash ×
 *     culmAgeMix 谱宽已含，材质零重算零 uniform）；
 *   - **default 弱谱**：mix(culmYoung 青绿, culmOld 黄绿, ageT) 两点 lerp
 *     + 幼秆白粉灰蓝调乘性提亮（ageT 低段属性）；
 *   - **alphonse 条纹**（High/Mid）：黄底 + 绿纹门 + 乳白纹门（2× vnoise
 *     角向图案——差异面⑥）+ 新秆红粉 mix(ageT 低段) + 老秆条纹恒定（品种级
 *     稳定特征——无龄相消退直句不编造）；Low = 静态黄绿混色 mix(yellow,
 *     green, 0.18)（远距均化读向）；
 *   - **干基枯调**（High）：枯箨堆积读向 ×(0.88, 0.83, 0.72) 枯黄褐——
 *     0.10–0.50 m 带（5.5 m 锚等比 moso 0.30–1.20 × 0.44）；
 *   - 秆面微变（High 1× vnoise ±1.8%——成秆光滑弱变档）；roughness 0.46
 *     成秆光滑档（「幼秆白蜡粉哑光、成秆光滑」Spec §5——moso 0.42 竹皮光洁
 *     与 nigra 0.50 蜡质半哑光之间链位记档；+ 白粉低段微糙 0.10 + 环带
 *     微糙 0.05）。
 *
 * 【风动两尺度（位 6——沿承 moso 裁定 9 全套 + 满秆门控适配）】aBend = 3a
 *   烘焙悬臂/卡位权重（风致分量）+ aSeed = 实例相位 + aLeafRand = 卡
 *   jitter / 管组 ageT；静止弯垂 = 几何侧 tipDroop 域（0.40–0.56 主相中带
 *   「尾梢近直或略弯」FRPS 直句，语义域不混置，材质零静态弯项）；本风动域
 *   = **纯风致零均值摆**：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.085 m 顶（沿
 *     moso 语义值不外推——位 6 幅度无源）× aBend × mulGate 梢段门控
 *     （**smoothstep(0.0, 0.72, h/5.5m 锚) multiplex 适配**——满秆枝叶风载
 *     沿全秆分布 → 下段保留响应 vs nigra (0.05, 0.85) 门控下沿放宽〔位 6
 *     差异面输入记档〕；aBend 烘焙已含模态，材质直乘不复合平方）；**相位
 *     = 实例 aSeed hash + 秆间空间波（波长 ~3.3 m——x 1.60 / z 0.82→1.06，
 *     抱团密丛秆距 ~0.27 m 适配〔nigra 1.24/0.82 波长 4.2 m 对秆距 0.35–
 *     0.45 m〕——丛径 0.9 m 内秆间互异可读）+ 沿秆相位滞后 0.31818 rad/m
 *     （= 0.14 × 12.5/5.5 归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）**；
 *   - 尺度② 叶簇高频细颤：19–25 rad/s（per-card hash 变奏——频率语义值
 *     沿族不外推〔位 6：密叶幕高频细颤定性 Spec §9，幅度/频率无量化源〕）
 *     × ≤5 mm ×aBend 卡位权重；相位 = aSeed hash + 沿位置波 4.31818 rad/m
 *     （= 1.9 × 12.5/5.5 归一秆高同则）；
 *   - 树高锚 5.5 m 同源（×0.18182——MULTIPLEX_TREE_HEIGHT 倒数
 *     toFixed(5)；双向断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域
 *     中值）；uTime 契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同
 *     引用）；三档两卡风动 GLSL 逐字同源不动。
 *
 * 【透射——叶域 0.28 柔毛遮光档 + 秆域 0.07 薄壁微上浮】
 *   - 叶域 0.28（「下表面粉绿密被短柔毛」[1][2] Verified——柔毛遮光读向
 *     较竹族 0.30 草质带微下浮一档〔oph 0.28 同值档〕；值域链 nandina 0.24
 *     < zeph 0.26 < oph = **multiplex** 0.28 < moso = iris = hem = nigra
 *     0.30）；透射色黄绿 (0.46, 0.84, 0.32)（叶绿体透光通用——族同值档）；
 *   - 秆域 0.07 薄壁微上浮（「竿壁稍薄」[1][2] Verified → 微上浮 vs moso
 *     0.06 记档；透光色黄绿 (0.46, 0.84, 0.32)——绿秆无 nigra 暗紫吸收）；
 *   - Low 档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（multiplexLeafSdfSource
 *     生成器同串注入）；深度 jitter = MULTIPLEX_CARD_JIT_EXPR 共享表达式
 *     （与表面 MULTIPLEX_WIND 逐字同串——影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF（单域守卫——管组
 *     aLeafRand = ageT ∈ (0,1) 非 0 恒等 ⇒ 族 rand 守卫模式结构性不可用
 *     〔moso/nigra 缺口候选族内沿承〕，v 域隔离 = 唯一防线）；
 *   - **不随 preset 分叉**（alphonse = 纯色层条纹——叶 SDF alpha 跨 preset
 *     逐字恒同 + 秆实心 = 深度色无关的结构性保证；Runtime 跨卡共享一份）；
 *     风动不进 depth pass（静态影取舍已裁定）；深度片元不挂噪声库；
 *     档位匹配：Mid/Low = 各自档 SDF。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 6 键 = level × preset /
 *   leafCard 3 键 / depth 3 键——全 12 键互异）】
 *   - culm High：弱谱/条纹 + 白粉 + 单环 + 节间微色 + 微变 + 干基枯调
 *     （噪声库注入）；Mid：弱谱/条纹 + 白粉 + 单环 + 节间微色（去微变/干基
 *     枯调；**噪声库 alphonse 注入 default 零库**——条纹 Mid 承重〔中距
 *     竹篱消费档 alphonse 身份〕vs nigra Mid 零库的差异记档）；Low：弱谱
 *     静态混色 + 白粉 only（default）/黄绿静态混色（alphonse——零噪声零库
 *     零环带零节间色）；preset 双卡全档在位（条纹路由差跨档恒定）。
 *   - leafCard High：9 叶全形 + 弧 + 两面色 + 逐叶变奏 + 叶团 + 透射（噪声
 *     库注入）；Mid：9 叶简版（去弧）+ 两面色 + 变奏 + 透射（去叶团去库）；
 *     Low：团剪影 + 两面色 + 变奏（去透射去库——片元零噪声先天成立）。
 *   - depth：档内同步（High 9 叶 / Mid 9 叶简 / Low 团）。
 *   - customProgramCacheKey：'multiplex:culm'[:level][:preset] /
 *     'multiplex:leaf'[:level] / 'multiplex:leaf-depth'[:level]（12 键全异；
 *     culm/leafCard 经 applyTreeFadeDither 追加 '+dither'，depth 裸——
 *     T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 9 叶并集 SDF（每叶方向 sin/cos ×2 + dot ×2 +
 *      轮廓 sin·pow ×3 + 存在 hash ×1 ≈8×/叶 → **~26×**〔nigra 8.5× 的密簇
 *      端——第一视觉差异轴身份承重预算内记档；上段 9–12 叶不进 SDF 的成本
 *      折衷依据〕）+ 亚像素门 fwidth ×3 ≈1× + 两面色/变奏/shade ≈1.5× ≈
 *      **28.5×**；Mid ≈26×（去弧）/ Low ≈3×；
 *   - culm High 片元 = 节相位反解 ≈2× + 环带/门控 ≈1× + 弱谱 lerp ≈0.5× +
 *      条纹 2× vnoise = 6× + 微变 1× vnoise = 3× ≈ **12.5×**（alphonse）/
 *      ≈6.5×（default——无条纹）；Mid ≈9.5×（alphonse 条纹 only）/ ≈3.5×
 *      （default）/ Low ≈2×；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **24×**（秆域实心早退），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（族内沿承 moso/nigra——管组 aLeafRand = ageT ∈ (0,1)
 *      非 0 ⇒ 族 rand 守卫模式不可用；v 域隔离 = 3a uv 契约唯一防线）；
 *   ② 9 叶谱上段截断（Spec 直句 5–12 在场谱仅覆盖 [5,9]——9–12 上段为
 *      片元成本折衷；密簇读向由 9 叶 × 窄线形 + 卡数量承载，上段归族门
 *      密度横照复核）；
 *   ③ 条纹节间相位等距假定（floor(节号) 阶梯的过节变化为均匀节间粒度
 *      ——「条纹过节有变化」直句无逐节幅度源；观秆读向由双纹门 + 相位域
 *      承载，粒度微调归族门横向复核）；
 *   ④ 树高锚 5.5 m（slot-0 域中值）为锚点形态锚——逐槽体量域差异
 *      （4.0–7.0 m）下摆幅归一近似 ±27%（绝对摆幅物理量语义——远距观感
 *      无辨；锚同步轮口径同先例）；
 *   ⑤ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（moso/nigra 同型家族
 *      缺口族内沿承）；
 *   ⑥ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——族内已接受先例
 *      沿承。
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
import { MULTIPLEX_PRESET_COLOR_ANCHORS, MULTIPLEX_SLOT0_PROFILE, type MultiplexCardPresetId } from './multiplexShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`multiplex 材质注入点缺失: ${target}`);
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
function normalizeMultiplexLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/** preset 宽防御路由（缺省/未知 id → default——D44 默认卡零变化口径） */
function normalizeMultiplexPreset(preset?: MultiplexCardPresetId | string): MultiplexCardPresetId {
  return preset === 'alphonse' ? 'alphonse' : 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = multiplexShapeProfile）──────────────

/** **F2 uv v 域判别阈值（本地常量 1.5——沿竹族家族契约值〔moso/nigra F2 冻结〕；
 *  multiplexGeometry 3a 并行落地后 3c 合并对账两侧同值，本文件单侧记档）**：
 *  v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 / v ≥ 1.5 = 叶簇卡域 [2.0, 2.97]
 *  ⊂ [2,3) SDF。 */
const MULTIPLEX_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿沿族惯例；卡域家族契约值） */
const MULTIPLEX_CARD_V_SPAN = 0.97;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.5, 2.2] 中值 1.85
 * 倒数 = 0.54054（线形细长垂挂卡——leafCardAspect 域上调的材质侧消费；长 = 1
 * 归一帧下 x = s/0.54054，卡半宽 0.2703 长度单位）。 */
const MULTIPLEX_CARD_WL = 1 / (MULTIPLEX_SLOT0_PROFILE.leafCardAspectMin + MULTIPLEX_SLOT0_PROFILE.leafCardAspectSpan / 2);

/** 单叶长宽比带（Spec §2「线形 5–16 × 0.7–1.6cm」换算 Inferred ≈7–16——SDF
 * 内单叶轮廓锚：逐叶 A_i = mix(7.0, 16.0, jitter) 带内变化；最大全宽 = L/A →
 * 单叶 aspect 恒带内〔测试锁〕；线形窄长 vs nigra 5.8–8.3 披针） */
const MULTIPLEX_LEAF_ASP_LO = 7.0;
const MULTIPLEX_LEAF_ASP_HI = 16.0;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [4.5, 2.0] 域中值直读 = **5.5 m**（「heightDomain
 * 主秆涌现值同源 import 禁另设锚常数」——位 6 裁定丛高锚 = 域中值同源推导；
 * 锚同步轮直读涌现值，3c 实测后偏差 >2% 归校准轮同步回调；摆幅/频率绝对
 * 物理量不随锚联动）。
 */
export const MULTIPLEX_TREE_HEIGHT = MULTIPLEX_SLOT0_PROFILE.heightDomain[0] + MULTIPLEX_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（0.18182——注入 GLSL 字面量；toFixed(5) 家族精度口径） */
const MULTIPLEX_WIND_H_SCALE = (1.0 / MULTIPLEX_TREE_HEIGHT).toFixed(5);

/** 枝下高域中值（profile branchStart 域 [0.09, 0.18] 直读 = 0.135——秆节环
 * 枝盘段强门控位 + 叶卡 shade 冠带参考；**基部第 2–3 节分枝 Verified 直句的
 * 比率化**〔满秆枝叶——门控近全秆强为 multiplex 低段直读的结构性结果〕；
 * 槽间恒等〔slot-4 疏枝相变体槽差异已由几何丢弃机制承载〕） */
const MULTIPLEX_BRANCH_MID = MULTIPLEX_SLOT0_PROFILE.branchStartMin + MULTIPLEX_SLOT0_PROFILE.branchStartSpan / 2;

/**
 * 沿秆相位滞后梯度（rad/m）：moso 0.14 × (12.5/5.5) = 0.31818——**归一秆高
 * 全滞后恒量 1.75 rad**（悬臂弹性波模态沿归一秆高分布语义——相位谱随锚
 * 归一，非幅度外推〔位 6 幅度域沿 moso 语义值〕）；细颤沿秆位置波同则
 * 1.9 × (12.5/5.5) = 4.31818 rad/m。
 */
const MULTIPLEX_CANE_LAG = 0.14 * (12.5 / MULTIPLEX_TREE_HEIGHT);
const MULTIPLEX_FLUT_POS_WAVE = 1.9 * (12.5 / MULTIPLEX_TREE_HEIGHT);

// ── 色锚单源（F1 冻结——MULTIPLEX_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown/crownAlphonse 归 3c 本文件零消费）──────────────────────

/** 幼秆青绿 #4f7a58（culmYoung——弱龄相谱幼端锚 + 秆材质构造色记账位） */
export const MULTIPLEX_CULM_YOUNG_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmYoung;
/** 老秆黄绿 #75965a（culmOld——弱龄相谱老端锚：弱谱两端色差族内最小） */
export const MULTIPLEX_CULM_OLD_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmOld;
/** 花秆黄底 #cec16e（culmStripeYellow——alphonse 卡主底端：「黄金间碧玉」黄底工程锚） */
export const MULTIPLEX_CULM_STRIPE_YELLOW_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeYellow;
/** 花秆绿条纹 #3f6b4a（culmStripeGreen——绿纵条纹端：与 default 秆绿谱同系深化） */
export const MULTIPLEX_CULM_STRIPE_GREEN_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeGreen;
/** 花秆乳白条纹 #d8d9c4（culmStripeCream——乳白细纵条纹端：条纹双色调明纹端） */
export const MULTIPLEX_CULM_STRIPE_CREAM_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmStripeCream;
/** 新秆红粉调 #a86f5e（culmShootPink——alphonse 卡 ageT 低段弱读向端） */
export const MULTIPLEX_CULM_SHOOT_PINK_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.culmShootPink;
/** 叶上面亮绿 #4c8748（leafUpper——近轴面色：「上表面无毛亮绿」FOC Verified） */
export const MULTIPLEX_LEAF_UPPER_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.leafUpper;
/** 叶下面粉绿 #8fae8c（leafLower——离轴面色：「下表面粉绿密被短柔毛」+ 照片「灰绿粉霜感」） */
export const MULTIPLEX_LEAF_LOWER_COLOR = MULTIPLEX_PRESET_COLOR_ANCHORS.leafLower;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(MULTIPLEX_CULM_YOUNG_COLOR);
const culmOldLinear = new THREE.Color(MULTIPLEX_CULM_OLD_COLOR);
const stripeYellowLinear = new THREE.Color(MULTIPLEX_CULM_STRIPE_YELLOW_COLOR);
const stripeGreenLinear = new THREE.Color(MULTIPLEX_CULM_STRIPE_GREEN_COLOR);
const stripeCreamLinear = new THREE.Color(MULTIPLEX_CULM_STRIPE_CREAM_COLOR);
const shootPinkLinear = new THREE.Color(MULTIPLEX_CULM_SHOOT_PINK_COLOR);
const leafUpperLinear = new THREE.Color(MULTIPLEX_LEAF_UPPER_COLOR);
const leafLowerLinear = new THREE.Color(MULTIPLEX_LEAF_LOWER_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存；aSeed = 池注入
 *  实例相位 / aBend + aLeafRand = 3a 烘焙〔管组 aLeafRand = per-culm ageT /
 *  卡组 = per-card posHash——Step 2 模块头设计②③〕） */
const MULTIPLEX_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vMultiplexJit; // 卡 jitter（per-card hash——SDF 姿态/透射变奏连续消费源）
varying float vMultiplexAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 龄相 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 MULTIPLEX_WIND 与深度材质顶点逐字
 * 同式——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash；卡内全顶点同值 →
 * 插值恒定无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。hash
 * 常数 91.417/4.9 与先例相位流（nigra 89.717/5.3 / moso 93.713 / misc
 * 67.417）去相关。
 */
const MULTIPLEX_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 91.417 + 4.9) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（位 6——沿承 moso 裁定 9 全套 + 满秆门控适配）**——
 * ①秆级低频大挠度悬臂（aBend = 3a 烘焙模态权重 × mulGate 梢段门控
 * **smoothstep(0.0, 0.72) multiplex 适配**——满秆枝叶风载沿全秆分布 → 下段
 * 保留响应 vs nigra (0.05, 0.85)〔位 6 差异面输入记档〕；烘焙已含模态，材质
 * 不复合平方防过阻尼；静止弯垂归几何侧 tipDroop「尾梢近直或略弯」主相带，
 * 本域纯风致零均值摆）+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash
 * 频率——密叶幕高频细颤 Spec §9 定性、频率语义值沿族不外推）。实例 hash
 * 常数 109.317/7.1（nigra 107.317/6.3 去相关）；树高锚 **5.5 m 同源**
 * （×0.18182——profile slot-0 heightDomain 域中值直读）；**空间波波长
 * ~3.3 m**（x 1.60 / z 1.06——抱团密丛 clumpRadius 0.45 秆距 ~0.27 m
 * 适配〔nigra 1.24/0.82 波长 4.2 m 对秆距 0.35–0.45 m〕——丛径 0.9 m 内
 * 秆间互异可读）；沿秆滞后 0.31818 rad/m（= 0.14 × 12.5/5.5 归一秆高——
 * 全秆滞后恒量 1.75 rad 悬臂模态语义）。
 */
const MULTIPLEX_WIND = /* glsl */ `
// multiplex wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float mulPhase = fract(sin(aSeed * 109.317 + 7.1) * 43758.5453);
float mulH = clamp(position.y * ${MULTIPLEX_WIND_H_SCALE}, 0.0, 1.0); // /5.5m 同源锚（slot-0 heightDomain [4.5, 2.0] 域中值直读——位 6 丛高锚同源推导，锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float mulGate = smoothstep(0.0, 0.72, mulH); // 梢段门控 multiplex 适配（位 6——满秆枝叶风载沿全秆分布：下段保留响应 vs 族先例 (0.05,0.85)；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float mulJitV = ${MULTIPLEX_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（0.31Hz × 幅 0.085m 顶——沿族先例语义值不外推〔位 6：幅度无源沿 moso Unknown 处置；秆细偏柔读向由几何侧静态弯垂带承载〕）
// 相位 = 实例个体 + 秆间空间波（波长 ~3.3m——抱团密丛秆距 ~0.27m 适配，丛径 0.9m 内秆间互异可读）+ 沿秆滞后 0.31818 rad/m（= 0.14×12.5/5.5 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波）
float mulCanePh = mulPhase * 6.28318 + position.x * 1.60 + position.z * 1.06 + position.y * ${fmt(MULTIPLEX_CANE_LAG)};
float mulCane = aBend * mulGate * 0.085 * sin(uTime * 1.95 + mulCanePh); // 大挠度悬臂档（静止弯垂归几何侧零均值纯摆）
// 尺度② 叶簇高频细颤（线形密簇——19-25 rad/s × ≤5mm，频率语义值沿族不外推〔位 6〕）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float mulFlutW = 19.0 + 6.0 * mulJitV;
float mulFlutter = aBend * 0.005 * sin(uTime * mulFlutW + mulPhase * 6.28318 + position.y * ${fmt(MULTIPLEX_FLUT_POS_WAVE)});
transformed.xz += vec2(0.894, 0.447) * (mulCane + mulFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(mulCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * mulFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vMultiplexJit = mulJitV;
vMultiplexAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元弱谱 lerp / alphonse 红粉低段直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（线形密簇聚合卡——族内第三例 9 叶谱两列羽状：主轴
 * 顶叶恒在 + 左右列各 k=0..3〔恒在 5 片 + k≥2 四门各 ~75% 独立（去相关） ⇒ 在场叶数结构性
 * ∈ [5,9] ⊂ Spec「末级小枝具 5–12 叶」Verified 直句谱下中段——上段 9–12
 * 归族门密度横照（成本折衷记档）〕）：卡域 v∈[2,3) 归一 t = (v−2)/0.97 ∈
 * [0,1] 卡基〔挂点侧〕→ 卡尖，u = 卡内横向 s = u−0.5 卡心居中；逐卡 jitter
 * 源 = vMultiplexJit per-card hash：簇生点近卡基 + **两列羽状排布**（[14]
 * 照片双问——锚点沿中轴交替 + 开角 52°→22° 基开尖贴）+ 线形单叶轮廓
 * （aspect 7–16 换算锚带内逐叶变化 + 基半 1.25 快展 + 尖半 0.55 长渐尖——
 * 平行段长于披针的线形直句读向）+ 叶内弧（High）+ **叶域门 mix 形式（域外
 * 恒 −1——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）**+ **导数感知
 * 亚像素退化门**（近景 ≥2px 原值 / 中距亚像素 → 胶囊簇团收敛 + AA 导数化 +
 * 剪影厚度保持）。档位：High = 9 叶全形（弧）/ Mid = 9 叶简版（**去叶内弧
 * ——程序瘦身**）/ Low = 单团簇剪影。全 ALU 零 facVnoise（深度同源红线）；
 * fwidth = WebGL2 内建；out 通道无条件覆写（X4000 口径）。
 */
function multiplexLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const curveTerm = isHigh
    ? '    float mulCurve = 0.22 * sin(mulJit * 4.7 + mulSel * 1.3); mulAcross += mulCurve * mulTl * mulTl; // 叶内弧（线形叶下垂披挂微弯——High only）\n'
    : '';
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float mulSolid(float mulA0, float mulRead0) {
  return mix(clamp((mulA0 + (1.0 - mulRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), mulA0, mulRead0);
}
float multiplexLeafAlpha(vec2 mulUv, float mulJit, out float mulLh, out float mulIn) {
  mulLh = 0.0; mulIn = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float mulS = mulUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float mulT = clamp((mulUv.y - 2.0) / ${fmt(MULTIPLEX_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float mulX = mulS / ${fmt(MULTIPLEX_CARD_WL)}; // 长度单位折算（宽/长 0.54054——线形细长垂挂卡；卡半宽 0.2703）
  float mulEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.028 u 单位 / |grad(u)|
  //（单叶全宽 = L/A 中值换算 ≈0.021-0.043——multiplex 线形叶较族先例更窄，同屏更少 px 门更早开）。
  // 门带 (0.9, 2.0)：近景 >=2px 原值逐位不动（细线叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ mulSolid（H3b）。
  float mulLeafPx = 0.028 / max(fwidth(mulUv.x), 1e-4);
  float mulRead = smoothstep(0.9, 2.0, mulLeafPx);
  // 簇生点（末级小枝顶端——叶簇集生一点；近卡基 + jitter 微移）
  vec2 mulNode = vec2((mulJit - 0.5) * 0.08, 0.10 + 0.04 * sin(mulJit * 5.3 + 1.1));
  // 叶并集（9 叶两列羽状——顶叶 + 左右列各 4：恒在 5 片〔顶叶 + 左右 k=0,1〕+ k>=2 四门各 ~75% 独立（去相关） ⇒ 在场 ∈ [5,9] ⊂ Spec「末级小枝具 5-12 叶」直句谱；姿态 jitter = mulJit per-card hash）
  float mulBest = -1.0;
  for (int mulI = 0; mulI < 9; mulI++) {
    float mulSel = float(mulI);
    float mulK = floor(mulSel * 0.5); // 列内序 0..3（i=8 顶叶 k=4）
    float mulSide = mulSel - mulK * 2.0; // 0 左 / 1 右（交替）
    float mulTop = step(7.5, mulSel); // 顶叶门（i=8——主轴直上叶恒在）
    float mulOpen = (0.9076 - mulK * 0.1745) * (1.0 - mulTop); // 羽状开角（k=0..3：52°→22° 基开尖贴——两列羽状斜出 [14]；顶叶 0 沿轴）
    float mulSgn = mix(mulSide * 2.0 - 1.0, 0.0, mulTop); // 左 -1 / 右 +1 / 顶 0
    float mulPh = 1.5708 + mulSgn * mulOpen + (mulJit - 0.5) * 0.24; // 方向角（中轴 90° ± 开角 + per-card 姿态微扰）
    float mulLen = mix(0.30 - mulK * 0.045, 0.34, mulTop) * (1.0 + 0.10 * sin(mulJit * 6.28318 + mulSel * 2.399)); // 叶长（基部 k=0 长 0.30 → 尖端 k=3 短 0.165；顶叶 0.34）
    float mulGateJ = mulSel - 4.0; // 随机门索引（i=4..7——k>=2 四门）
    float mulGateR = fract(sin(mulJit * 91.7 + mulGateJ * 17.3) * 43758.5453); // 独立门 hash（大倍率放大准独立——偏移 17.3 避开 2π 整倍；sin 相位流方案两轮实测结构性门互斥教训记档：等距偏移相邻门差 2.1 > 下尾宽 1.59 / 变频方案 j0-j1 相位差恒 ∈(2.6,4.3) 均出下尾共同窗）
    float mulEx = mix(1.0, step(0.25, mulGateR), step(1.5, mulK) * (1.0 - mulTop)); // 存在门（k>=2 且非顶叶 ~75% 各独立——四门全缺可达 ⇒ 在场下界 5；k<=1 与顶叶恒在）
    vec2 mulAnchor = vec2(mulNode.x + mulSgn * 0.012 + (mulJit - 0.5) * 0.02, mulNode.y + 0.05 + mulK * 0.155); // 锚点沿中轴排布（两列交替 + 近轴微偏）
    vec2 mulQ = vec2(mulX, mulT) - mulAnchor;
    vec2 mulDir = vec2(cos(mulPh), sin(mulPh));
    float mulAlong = dot(mulQ, mulDir);
    float mulAcross = dot(mulQ, vec2(-mulDir.y, mulDir.x));
    float mulTl = mulAlong / mulLen;
${curveTerm}    // 线形单叶轮廓（换算锚 aspect 7-16 带内逐叶——线形 5-16 × 0.7-1.6cm）：基半 1.25 快展（平行段早到）+ 尖半 0.55 长渐尖（先端细长渐尖直句读向）+ warp 0.90 峰位基偏
    float mulAsp = mix(${fmt(MULTIPLEX_LEAF_ASP_LO)}, ${fmt(MULTIPLEX_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(mulJit * 6.28318 + mulSel * 2.399));
    float mulHw = mulLen / (2.0 * mulAsp) * pow(max(sin(3.14159 * pow(clamp(mulTl, 0.0, 1.0), 0.90)), 0.0), mix(1.25, 0.55, smoothstep(0.0, 0.5, mulTl)));
    mulHw = mix(mulHw, 0.05, (1.0 - mulRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距密簇披垂面」）
    float mulInL = step(0.0, mulTl) * step(mulTl, 1.0) * mulEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float mulE = mix(-1.0, mulHw - abs(mulAcross), mulInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    mulEdge = max(mulEdge, mulE);
    if (mulE > mulBest) { // 最近叶归属（变奏色层消费——叶级 hue/luma 源）
      mulBest = mulE;
      mulLh = 0.5 + 0.5 * sin(mulJit * 6.28318 + mulSel * 2.399 + 0.7);
      mulIn = mulInL;
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float mulAa = max(0.012, fwidth(mulEdge) * (1.0 - mulRead));
  return mulSolid(clamp(mulEdge / mulAa + 0.5, 0.0, 1.0), mulRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距密簇披垂团块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only）
  float mulE = 1.0 - length(vec2(mulX / 0.55, (mulT - 0.45) / 0.42));
  float mulDip = 0.24 * exp(-dot(vec2(mulX / 0.18, (mulT - 0.16) / 0.15), vec2(mulX / 0.18, (mulT - 0.16) / 0.15)));
  mulE -= mulDip; // 簇生点侧微缺（卡基附着端收口）
  mulIn = step(0.0, mulE);
  mulLh = mulJit;
  return clamp(mulE / max(0.02, fwidth(mulE)) + 0.5, 0.0, 1.0);
}
`;
  return isHigh || isMid ? head + leafUnion : head + lowBlob;
}

/**
 * 深度 alpha 域路由（卡影深度材质）：**v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF**
 * （本地常量沿家族契约值）。单返回 + 声明处初始化（T021.8 X4000 口径——
 * 初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。单域守卫
 * （管组 aLeafRand = ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫模式结构性不可用——
 * 族内沿承缺口候选，v 域隔离 = 3a uv 契约唯一防线）。**不随 preset 分叉**
 * （alphonse = 纯色层条纹——SDF alpha 跨 preset 逐字恒同的结构性保证）。
 */
const MULTIPLEX_DEPTH_ALPHA = /* glsl */ `
float multiplexDepthAlpha(vec2 mulUv, float mulJit) {
  float mulD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (mulUv.y >= ${fmt(MULTIPLEX_UV_DOMAIN_GATE)}) {
    float mulDLh = 0.0; float mulDIn = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读）
    mulD = multiplexLeafAlpha(mulUv, mulJit, mulDLh, mulDIn);
  }
  return mulD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长）→ 节号 n(t) = nodeCount·φ(t)/Φ——
 * internode 曲线组（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——
 * **multiplexShapeProfile internode 全组跨属通性外推零偏离〔Spec §2 引用
 * moso §2 锚——簕竹属弱外推记档〕**，profile 身份组直读字面量注入，槽间恒等
 * 合法）分段线性近似的 ln 解析积分（「基密-中长-梢短」→ 节距 v 域非均匀 →
 * 节号非线性单调）；n(1) = 22 恒等（A5 归一不变量材质侧镜像——nodeCount 22
 * = 节间 30–50cm Verified 反推〔Spec §2 Unknown 工程定档不冒充现实锚〕——
 * 测试 JS 镜像锁）。
 */
const MULTIPLEX_NODE_PHASE = /* glsl */ `
float multiplexNodeNum(float mulT) {
  float mulA1 = ${fmt((MULTIPLEX_SLOT0_PROFILE.internode.internodeMidRatio - MULTIPLEX_SLOT0_PROFILE.internode.internodeBaseRatio) / MULTIPLEX_SLOT0_PROFILE.internode.internodePeakPos)};
  float mulA2 = ${fmt((MULTIPLEX_SLOT0_PROFILE.internode.internodeTipRatio - MULTIPLEX_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - MULTIPLEX_SLOT0_PROFILE.internode.internodePeakPos))};
  float mulP = ${fmt(MULTIPLEX_SLOT0_PROFILE.internode.internodePeakPos)};
  float mulR0 = ${fmt(MULTIPLEX_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float mulR1 = ${fmt(MULTIPLEX_SLOT0_PROFILE.internode.internodeMidRatio)};
  float mulR2 = ${fmt(MULTIPLEX_SLOT0_PROFILE.internode.internodeTipRatio)};
  float mulPhi1p = log((mulR0 + mulA1 * mulP) / mulR0) / mulA1;
  float mulPhiTot = mulPhi1p + (log(mulR2) - log(mulR1)) / mulA2;
  float mulPhi = mulT < mulP
    ? log((mulR0 + mulA1 * mulT) / mulR0) / mulA1
    : mulPhi1p + (log(mulR1 + mulA2 * (mulT - mulP)) - log(mulR1)) / mulA2;
  return ${MULTIPLEX_SLOT0_PROFILE.nodeCount.toFixed(1)} * mulPhi / mulPhiTot; // n(1) = 22 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「上表面无毛亮绿 / 下表面粉绿密被短柔毛」
 *  [1][2] Verified + 照片「灰绿带粉霜感」[14]——沿族 gl_FrontFacing 路由：
 * 正面 = 近轴 leafUpper 亮绿 / 背面 = 离轴 leafLower 粉绿；色锚单源 import
 * 绝对赋值） */
const MULTIPLEX_LEAF_HEAD = /* glsl */ `
// multiplex:leaf —— 线形密簇聚合卡 SDF 裁切 + 两面色基色（近轴亮绿 ↔ 离轴粉绿——gl_FrontFacing 双面路由；jitter 源 vMultiplexJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float mulLh; float mulIn;
float mulAlpha = multiplexLeafAlpha(vUv, vMultiplexJit, mulLh, mulIn);
diffuseColor.a = mulAlpha;
mulCardAlpha = mulAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafUpperLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面（近轴）亮绿 / 下面（离轴）粉绿——Spec §5 Verified 定性 + 色锚表工程值）
`;

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——常绿竹叶色层次 + 明度 ±4%；换叶期波动无
 * 专项来源弱承证〔沿 nigra §5 处置〕变奏带不扩记档；变奏源 = SDF 最近叶
 * 归属 hash——叶级独立变奏） */
const MULTIPLEX_LEAF_VAR = /* glsl */ `
float mulHueT = 0.5 + 0.5 * sin(mulLh * 6.28318 + vMultiplexJit * 4.71);
vec3 mulHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), mulHueT); // 冷绿↔暖黄绿（常绿竹叶色微差层次——带不扩档）
float mulLuma = 0.96 + 0.08 * sin(mulLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.135 的冠带门：**满秆枝叶 ⇒
 * 门近全高**〔v > 0.435 全亮带〕，下段 0.135 以下冠下叶暗；树高锚同源
 * 换算） */
const MULTIPLEX_LEAF_SHADE = /* glsl */ `
float mulShade = clamp((vTreePos.y * ${MULTIPLEX_WIND_H_SCALE} - ${fmt(MULTIPLEX_BRANCH_MID)}) / 0.30, 0.0, 1.0); // 冠带门（枝下高域中值 0.135——满秆枝叶低分枝层；带宽 0.30）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.34m 抱团密丛丛级簇聚
 *  〔丛径 0.9m〕；Mid/Low 去） */
const MULTIPLEX_LEAF_CLUMP = /* glsl */ `
mulClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 2.9 + vec2(71.3, 47.9));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const MULTIPLEX_LEAF_MUL_HIGH = /* glsl */ `
vec3 mulMul = mulHue * mulLuma * (0.82 + 0.18 * mulShade) * (0.95 + 0.10 * mulClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= mulMul;
`;
const MULTIPLEX_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 mulMul = mulHue * mulLuma * (0.82 + 0.18 * mulShade);
diffuseColor.rgb *= mulMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight）。**0.28 柔毛遮光
 * 档**（「下表面粉绿密被短柔毛」[1][2] Verified——柔毛遮光读向较竹族 0.30
 * 草质带微下浮一档〔oph 同值档〕；值域链 nandina 0.24 < zeph 0.26 < oph =
 * multiplex 0.28 < moso = iris = hem = nigra 0.30）+ 黄绿透光色（叶绿体
 * 透光通用——族同值档记档）+ jitter 变奏。 */
const MULTIPLEX_LEAF_TRANSLUCENCY = /* glsl */ `
// multiplex:leaf —— 背光透射（0.28 柔毛遮光档——线形密簇叶背光透亮读向；黄绿透光）
#if NUM_DIR_LIGHTS > 0
  float mulBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float mulTransVar = 0.60 + 0.40 * sin(vMultiplexJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(mulBackF, 3.0) * mulTransVar * mulCardAlpha * 0.28;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vMultiplexAgeT = 管组 aLeafRand ageT
 *  直读透传；leafCard 片元用子集手写） */
const MULTIPLEX_CULM_FRAG_DECLARE = /* glsl */ `
varying float vMultiplexAgeT;
varying vec3 vTreePos;
`;

/**
 * 龄相段（**preset 路由——双卡唯一差异位**）：default = **直读弱谱**（原变种
 * 绿秆常态——per-culm ageT 抖动承载深浅绿微差混置〔弱谱 Spec §5 Inferred〕，
 * 沿 moso default 先例结构）；alphonse = **品种条纹**（黄底 + 绿/乳白角向
 * 条纹 + 新秆红粉 ageT 低段——条纹全龄稳定〔品种级稳定特征非龄相 Spec §5
 * Verified〕；零几何差分 D44 #3 不破——纯色层路由）。
 */
const multiplexCulmAge = (preset: MultiplexCardPresetId): string => (preset === 'alphonse'
  ? /* glsl */ `
float mulAgeT = clamp(vMultiplexAgeT, 0.0, 1.0); // alphonse 卡：ageT 直读（品种条纹全龄稳定——ageT 仅驱动新秆红粉低段）
float mulInN = multiplexNodeNum(vUv.y); // 节号（连续——条纹相位域基）
float mulInId = floor(mulInN); // 节间号阶梯（同一节间内条纹连续、过节配置跳变——「条纹同一节间内连续、过节有变化」[15] Verified 直句谱）
vec3 mulCulm;
{
  float mulGreenN = facVnoise(vec2(vUv.x * 13.0, mulInId * 3.7 + vMultiplexAgeT * 7.3)); // 绿纹场（u 周向 13 周期——圆周 ~5-8 条随机宽 + 节间相位 + per-culm 相位偏移）
  float mulGreenG = smoothstep(0.60, 0.66, mulGreenN); // 绿纹门（「不同宽度的绿色纵条纹」——vnoise 阈值化天然随机宽度）
  float mulCreamN = facVnoise(vec2(vUv.x * 9.0 + 4.7, mulInId * 2.9 + vMultiplexAgeT * 5.1)); // 乳白纹场（相位偏移去相关——较宽稀）
  float mulCreamG = smoothstep(0.68, 0.74, mulCreamN) * (1.0 - mulGreenG); // 乳白纹门（绿纹优先——「绿色与乳白细纵条纹相间」双色调）
  mulCulm = mix(mix(${v3(stripeYellowLinear)}, ${v3(stripeGreenLinear)}, mulGreenG), ${v3(stripeCreamLinear)}, mulCreamG); // 黄底 + 绿/乳白角向条纹（品种主底 golden-yellow）
  mulCulm = mix(mulCulm, ${v3(shootPinkLinear)}, pow(1.0 - mulAgeT, 2.2) * 0.55); // 新秆红粉调（ageT 低段弱读向——「矮细新秆偏粉红/红褐」[15]×「强光 magenta cast」[9] 互证 Verified；主秆条纹无红粉成分）
}
`
  : /* glsl */ `
float mulAgeT = clamp(vMultiplexAgeT, 0.0, 1.0); // default 卡：per-culm 龄相直读（3a 烘焙 ageT 单源——Step 2 设计②；缺省属性 0 = 幼端安全；常态混龄深浅绿由 culmAgeMix 谱宽烘焙承载）
vec3 mulCulm = mix(${v3(culmYoungLinear)}, ${v3(culmOldLinear)}, mulAgeT); // 弱龄相谱两点 lerp（幼青绿 → 老黄绿——弱谱两端色差族内最小，无分段端点）
`);

/** 幼秆白粉权重段（两卡共用——ageT 低段属性非 preset 色层，位 2）：FRPS
 * 「幼时薄被白蜡粉」+ 照片「灰蓝白粉霜感」[14] Verified 弱档——pow(1−ageT, 3)
 * 低段集中（成秆光滑白粉消退）；消费面 = 色乘性**灰蓝调**微提亮（B 分量
 * 抬高——「灰蓝白粉霜感」直句）+ roughness 粉面微糙（白蜡粉哑光 + 幼秆棕色
 * 小刺毛弱读向〔位 9〕）。 */
const MULTIPLEX_CULM_POWDER_W = /* glsl */ `
float mulPowderW = pow(1.0 - mulAgeT, 3.0); // 幼秆白粉权重（ageT 低段属性——非 preset 路由；alphonse 新秆段与红粉调并置弱化）
`;

/**
 * 白粉乘性 + 干基枯调段（两卡共用）：白粉灰蓝调乘性微提亮（「灰蓝白粉霜感」
 * [14]——vs moso powder 白色层/nigra 泛白）+ 干基枯箨枯黄褐调制（位 9——
 * 「基部枯箨/老秆残留堆积为常态视觉」[13][14] Verified 不建几何构件的材质侧
 * 弱读向；High only 注入编译期控制）。
 */
const MULTIPLEX_CULM_POWDER_MUL = /* glsl */ `
mulCulm *= mix(vec3(1.0), vec3(1.09, 1.11, 1.15), mulPowderW * 0.5); // 幼秆白粉灰蓝调微提亮（B 分量抬高——「灰蓝白粉霜感」弱档；ageT 低段属性〔位 2 不建独立色层〕）
`;

/** 干基枯调（High only——枯箨堆积读向位 9）：枯黄褐乘性 + 0.10–0.50 m 带
 * （5.5 m 锚等比 moso 0.30–1.20 × 0.44） */
const MULTIPLEX_CULM_BASE_TINT = /* glsl */ `
mulCulm *= mix(vec3(1.0), vec3(0.88, 0.83, 0.72), (1.0 - smoothstep(0.10, 0.50, vTreePos.y)) * 0.55); // 干基枯箨枯黄褐调（位 9 弱读向——「离地 1m 以下枯箨老秆残留」[14]；5.5m 锚等比带 0.10-0.50m）
`;

/**
 * 节环带 + 节间微色调（单环弱档 + 枝盘门控 + 逐节间微色 ±2% + 环宽 fwidth
 * AA 化〔亚像素环保持 1px 暗线〕）。\*\*单环 0.10 弱档\*\*（「节处稍隆起、
 * 无毛」[1][2] Verified——同 moso 弱读向档；**无第二道环**〔nigra「竿环与
 * 箨环均隆起」两环直句在本种 absence——单一直句不编造双环〕）；枝盘门控 =
 * branchStart 域中值 0.135 直读（**满秆枝叶 ⇒ 门控近全秆强**——v > 0.205
 * 全强带，机制沿族先例家族共性、multiplex 低段数值的结构性结果）；暗环
 * 方向沿族假定档（nigra 位 3 记档先例）。
 */
const MULTIPLEX_CULM_RINGS = /* glsl */ `
float mulNodeN = multiplexNodeNum(vUv.y); // 节号反解（材质承载节感——满秆枝叶 ⇒ 节环沿全秆消费〔nodeRidgeScale 0.5 弱档 profile 注释〕；Low 不编译本段）
float mulRingNear = min(fract(mulNodeN), 1.0 - fract(mulNodeN)); // 距最近节位三角距离（0 = 节线）
float mulRingW = max(0.012, fwidth(mulRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float mulRing1 = 1.0 - smoothstep(mulRingW, mulRingW * 2.5, mulRingNear); // 单环（「节处稍隆起」弱档——无第二道环记档）
float mulBranchG = smoothstep(${fmt(MULTIPLEX_BRANCH_MID - 0.07)}, ${fmt(MULTIPLEX_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段门控（枝下高域中值 0.135 过渡带——满秆枝叶 ⇒ 近全秆强）
float mulRingAmp = 0.55 + 0.45 * mulBranchG;
mulCulm *= 1.0 - 0.10 * mulRing1 * mulRingAmp; // 单环暗带 0.10 弱档（× 枝盘门控）
float mulIntTint = 0.5 + 0.5 * sin(floor(mulNodeN) * 2.399 + vMultiplexAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
mulCulm *= 0.98 + 0.04 * mulIntTint; // ±2% 弱谱保守档（弱龄相谱色差幅度小）
`;

/** 秆面微变（High 1× vnoise ±1.8%——成秆光滑弱变档〔「老时光滑无毛」〕；
 * 「无 nigra 蜡质缎面光泽类特殊读向记载」absence：零皮孔/沟脊/剥落） */
const MULTIPLEX_CULM_TONE = /* glsl */ `
float mulTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(77.3, 59.9)); // 秆面微变（周向 3 周波 + 纵向 0.8〔~0.69m 波长 @5.5m 秆近节间尺度 30-50cm 量级〕——±1.8% 成秆光滑弱变）
`;

/** 合成·High（谱/条纹 + 幼粉 + 单环 + 节间色 + 微变 + 干基枯调） */
const MULTIPLEX_CULM_MUL = /* glsl */ `
mulCulm *= vec3(0.982 + 0.036 * mulTone); // 成秆光滑微变 ±1.8%
diffuseColor.rgb = mulCulm;
`;

/** 合成·Mid（谱/条纹 + 幼粉 + 单环 + 节间色——去微变/干基枯调） */
const MULTIPLEX_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = mulCulm;
`;

/** 合成·Low（静态谱混色 + 幼粉 only——远距「整体绿-黄绿弱混调」/alphonse
 * 静态黄绿混色〔条纹远距均化〕；零噪声零环带零节间色） */
const MULTIPLEX_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = mulCulm;
`;

/** 背光透射·秆域（薄壁微上浮 0.07——「竿壁稍薄」[1][2] Verified → 微上浮
 * vs moso 0.06 记档；绿秆无 nigra 暗紫吸收——黄绿透光色族同值档） */
const MULTIPLEX_CULM_TRANSLUCENCY = /* glsl */ `
// multiplex:culm —— 背光微透（0.07 薄壁微上浮——「竿壁稍薄」读向；黄绿微透光感）
#if NUM_DIR_LIGHTS > 0
  float mulBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(mulBackF, 3.0) * 0.07;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：**丛构式身份让位于秆色轴的弱谱/条纹
 * 材质**——default 弱龄相谱两点 lerp（ageT 直读单源）+ alphonse 品种条纹
 * （黄底 + 绿/乳白角向图案 + 节间相位 + 新秆红粉低段）+ 幼秆白粉灰蓝调
 * ageT 低段属性 + 单环弱档 + 枝盘门控（满秆近全强）+ 节间微色 + 干基枯调
 * （High）+ 成秆光滑 roughness 0.46。level 分档（缺省 'high'）：Mid 去
 * 微变/干基枯调（alphonse 条纹 Mid 承重——中距竹篱消费档身份）；Low 静态
 * 混色（零噪声零环带——远距节律归几何秆列 + 弱谱混色）。preset 路由：
 * default 弱谱直读 ∥ alphonse 条纹（零几何差分纯色层路由）。底参：
 * culmYoung 青绿（记账位——GLSL 域内谱/条纹绝对赋色）/ m 0 / r 0.46 成秆
 * 光滑档（「幼秆白蜡粉哑光、成秆光滑」Spec §5——moso 0.42 竹皮光洁与
 * nigra 0.50 蜡质半哑光之间链位记档；白粉低段经 roughnessmap 注入 +0.10）/
 * FrontSide（秆管闭合实体——无裁切无 alphaTest）。
 */
export function createMultiplexCulmMaterial(
  level: number | string = 'high',
  preset: MultiplexCardPresetId | string = 'default',
  _profile: BambooShapeProfile = MULTIPLEX_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeMultiplexLevel(level);
  const presetId = normalizeMultiplexPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: MULTIPLEX_CULM_YOUNG_COLOR, // 幼秆青绿（记账位——GLSL 域内谱/条纹绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.46, // 成秆光滑档（「幼秆白蜡粉哑光、成秆光滑」Spec §5——链位 moso 0.42 < multiplex 0.46 < nigra 0.50）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位/条纹域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  // Low 静态化：条纹/谱退静态混色（alphonse Low = 黄绿均化读向；default Low = 弱谱 lerp 保留——弱谱本就零噪声）
  const ageBody = lv === 'low' && presetId === 'alphonse'
    ? /* glsl */ `
float mulAgeT = clamp(vMultiplexAgeT, 0.0, 1.0); // alphonse Low：ageT 直读（红粉近距特征 Low 去透射同则归零消费——保留声明供白粉段）
vec3 mulCulm = mix(${v3(stripeYellowLinear)}, ${v3(stripeGreenLinear)}, 0.18); // 远距静态黄绿混色（条纹均化读向——黄底主导 + 绿纹均化；零噪声零库）
`
    : multiplexCulmAge(presetId);
  const ringBody = lv === 'low' ? '' : MULTIPLEX_CULM_RINGS; // Low 去环带（远距节律归几何秆列 + 弱谱混色）
  const toneBody = lv === 'high' ? MULTIPLEX_CULM_TONE : '';
  const baseTintBody = lv === 'high' ? MULTIPLEX_CULM_BASE_TINT : '';
  const mulBody = lv === 'high' ? MULTIPLEX_CULM_MUL : lv === 'mid' ? MULTIPLEX_CULM_MUL_MID : MULTIPLEX_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.05 * mulRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.46 + mulPowderW * 0.10${ringRough}, 0.05, 1.0); // 幼粉低段微糙（白蜡粉哑光 + 幼秆刺毛弱读向〔位 9〕）${lv === 'low' ? '（Low 无环带项）' : '+ 节环带微糙'}`;
  const body = `${ageBody}
${MULTIPLEX_CULM_POWDER_W}
${MULTIPLEX_CULM_POWDER_MUL}
${ringBody}${toneBody}${baseTintBody}${mulBody}`;
  // 噪声库注入：High 恒（微变/条纹）；Mid 仅 alphonse（条纹承重——中距竹篱消费档身份 vs nigra Mid 零库差异记档）；Low 零
  const noiseLib = lv === 'high' || (lv === 'mid' && presetId === 'alphonse') ? FACILITY_GLSL_NOISE : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MULTIPLEX_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${MULTIPLEX_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${MULTIPLEX_CULM_FRAG_DECLARE}
${lv === 'low' ? '' : MULTIPLEX_NODE_PHASE}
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
        `${MULTIPLEX_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `multiplex:culm${levelKeySuffix(lv)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**线形密簇聚合卡 SDF**（族内第三例
 * 9 叶谱两列羽状——顶叶 + 左右列各 4；恒在 5 片 + k≥2 四门 ~75% 独立 ⇒ 在场 ∈
 * [5,9] ⊂ Spec「末级小枝具 5–12 叶」Verified 直句谱下中段）+ **两面色**
 * （gl_FrontFacing 路由 leafUpper 亮绿 ↔ leafLower 粉绿——「上表面无毛亮绿
 * / 下表面粉绿密被短柔毛」[1][2] Verified）+ 逐叶变奏 + 透射 0.28 柔毛遮光
 * 档 + 粉霜感哑光 roughness 0.52。level 分档（缺省 'high'）：Mid = 9 叶
 * 简版（去叶内弧去叶团去噪声库）；Low = 团剪影 + 去透射（片元零噪声先天
 * 成立）。**不随 preset 分叉**（叶面跨卡恒等——双卡差分全在秆条纹路由；
 * 两卡 GLSL 逐字恒同——alphonse 零几何差分的结构性保证）。风动两尺度同秆
 * （aBend = 挂点弧长卡位权重——悬臂随秆 + 高频细颤）。底参：leafUpper 亮绿
 * （记账位——GLSL 域内两面路由绝对赋色）/ m 0 / r 0.52 粉霜哑光档（「灰绿
 * 带粉霜感、哑光」[14]——vs nigra 0.48 薄叶微泽；背面 +0.05 微糙密被短柔毛）
 * / DoubleSide（卡面双面可见——两面异色路由）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。
 */
export function createMultiplexLeafCardMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = MULTIPLEX_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeMultiplexLevel(level);
  const material = new THREE.MeshStandardMaterial({
    color: MULTIPLEX_LEAF_UPPER_COLOR, // 近轴亮绿（记账位——GLSL 域内两面路由绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.52, // 粉霜感哑光档（「灰绿带粉霜感、哑光」[14]——vs nigra 0.48 薄叶微泽档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = multiplexLeafSdfSource(lv);
  const varBody = lv === 'high'
    ? MULTIPLEX_LEAF_HEAD + MULTIPLEX_LEAF_VAR + MULTIPLEX_LEAF_CLUMP + MULTIPLEX_LEAF_SHADE + MULTIPLEX_LEAF_MUL_HIGH
    : MULTIPLEX_LEAF_HEAD + MULTIPLEX_LEAF_VAR + MULTIPLEX_LEAF_SHADE + MULTIPLEX_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透射注入）
  const domainVars = 'float mulCardAlpha = 1.0; float mulClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MULTIPLEX_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${MULTIPLEX_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vMultiplexJit;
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
roughnessFactor = clamp(0.52 + (1.0 - float(gl_FrontFacing)) * 0.05 + (mulClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.05（密被短柔毛）+ 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${MULTIPLEX_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `multiplex:leaf${levelKeySuffix(lv)}`;
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（域路由单守卫——沿家族契约值）+ alphaTest 0.5。SDF alpha 与卡
 * 表面材质共享同一 GLSL 生成器串（同档同串——表面改叶形深度自动同步）；
 * jitter = MULTIPLEX_CARD_JIT_EXPR 共享表达式（与表面 MULTIPLEX_WIND 逐字
 * 同串——影/表面叶形逐位一致前提）；**不随 preset 分叉**（alphonse = 纯
 * 色层条纹——SDF alpha 跨 preset 逐字恒等 + 秆实心 = 深度色无关；Runtime
 * 跨卡共享一份）。**深度片元不挂噪声库**（SDF 串零 facVnoise）；风动不进
 * depth pass（静态影取舍沿先例）；影 pass 侧向由 shadowMap 按主材质
 * DoubleSide 覆写双面；alphaTest 由 shadowMap 按主材质 alphaToCoverage
 * 覆写 0.5（与本值一致）。
 */
export function createMultiplexCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = MULTIPLEX_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizeMultiplexLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = multiplexLeafSdfSource(lv); // 档内与表面一致（9 叶全形 / 9 叶简 / 团）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vMultiplexJit; // SDF jitter 源（与表面 MULTIPLEX_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vMultiplexJit = ${MULTIPLEX_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vMultiplexJit;
${sdf}
${MULTIPLEX_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = multiplexDepthAlpha(vUv, vMultiplexJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（家族契约阈值）`,
    );
  };
  material.customProgramCacheKey = () => `multiplex:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_multiplex 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——moso/nigra
 *  MaterialsBundle 同构，组序 [秆, 卡] 对位） */
export interface MultiplexMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createMultiplexMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口按此解构调用）。
 * preset 双路由：culm 随 preset 分叉（default 弱谱直读 ∥ alphonse 品种条纹
 * ——零几何差分）；canopy 不随 preset（叶面跨卡恒等）；canopyDepth 不随
 * preset（两卡共享深度链）。level 宽型收（number | string——
 * normalizeMultiplexLevel 语义路由）。每次调用三件全部 new（D17 所有权随
 * 调用移交，禁止模块级共享对象——缓存 dispose 语义）。
 */
export function createMultiplexMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: MultiplexCardPresetId = 'default',
): MultiplexMaterialsBundle {
  return {
    culm: createMultiplexCulmMaterial(level, preset, profile),
    canopy: createMultiplexLeafCardMaterial(level, profile),
    canopyDepth: createMultiplexCardDepthMaterial(level, profile),
  };
}
