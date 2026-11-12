/**
 * runtime/procedural/tree/propinqua/propinquaMaterials —— 早园竹（*Phyllostachys
 * propinqua*，asset_bamboo_propinqua，竹族第四成员·散生式第三例 + 竹径/园区
 * 背景消费语境承证位）竹秆 / 披针簇生叶卡 / 卡影深度材质（T030.4 Step 3b，
 * 竹族材质族内第四例——**幼相双特征组合〔白粉带状 + 基部暗紫〕族内唯一承重**）。
 *
 * 职责：复制 moso/nigra/multiplexMaterials（T030.1/2/3 Step 3b）已验收的配方
 * 方法全套纪律（onBeforeCompile 注入工厂：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰 / 深度材质同源 GLSL / 风动两尺度 / 档位递减），
 * 物种配方按早园竹自己的 Reference Spec 换装——Spec
 * docs/research/propinqua-reference.md **@1.0**（任务书锚点 1.0，开工前已
 * 校验一致；生产一律以「消费摘要」区为准，秆色龄相/叶/风动差异面下钻
 * §5/§2/§9）。
 *
 * 【与 moso/nigra/multiplex 的复制改造差异面清单（每项 Spec/任务书裁定锚）】
 *   ① **秆龄相 = 弱谱两点 lerp（moso/multiplex 型——非 nigra 四点谱）**：幼端
 *      白粉绿 culmYoung #5f8c55 (95,140,85) ↔ 老端浅绿黄绿 culmOld #8ca05a
 *      (140,160,90)（「幼竿绿色…老竹竹竿逐渐转为浅绿」方向——三调混置常态
 *      [14]；**弱龄相谱**定性 Spec §5：谱端色差幅度族内小档、色相轴不换
 *      〔两端恒 G 主相〕——multiplex 弱谱同档；端点全部
 *      PROPINQUA_PRESET_COLOR_ANCHORS 单源 import 与 profile culumMaterial
 *      两端锚同值冻结）；
 *   ② **双卡路由 = default 常态混龄三调 ∥ powder 幼相特化强化档**（任务书位 2
 *      ——moso powder 同型第二例；证据链 = 「被以渐变厚的白粉，光滑无毛」
 *      FRPS=FOC 双源 Verified + 基部暗紫 FRPS 单载志书权威承重 + 白粉带状
 *      集中近节照片双问 [13]——**幼相双特征组合族内唯一**）；**culm 随卡分叉
 *      = ageT 分布重映射**（零几何差分纯材质路由，D44 #3 不破——几何/深度
 *      跨卡恒等）：powder = mix(0.0, 0.40, ageT) 压分布至幼龄主导段〔重映射
 *      后全丛 ageT ∈ [0, 0.40]：白粉权重 pow(1−ageT, 2.4) ≥ 0.294 全丛白粉
 *      覆盖 + 基部暗紫 ageT 门 ≥ 0.648 常开——「幼秆白粉特化相」直句谱〕；
 *      **方向与 nigra mature（mix(0.58,1.0) 成熟端）相反** = 物种观秆价值位
 *      差异（幼相特化 ∥ 成熟相特化——三卡谱位记档：moso/propinqua powder ∥
 *      nigra mature ∥ multiplex alphonse）；
 *   ③ **幼相双特征 = ageT 低段属性双门控（非 preset 色层路由，位 2 ①）**：
 *      白粉 = pow(1−ageT, 2.4) 低段权重 × **带状近节窗**（ppqBand =
 *      1−smoothstep(0.045, 0.15, 节距)——「白粉成带状集中近节处、节间其余
 *      部分弥散弱粉」[13]：带内 0.35 + 0.65×band 混合谱）向 culmPowder
 *      #c6cdb8；基部暗紫带绿 = **ageT 低段 × 节位低段双门控**（1−
 *      smoothstep(3.0, 7.0, 节号) × 1−smoothstep(0.30, 0.55, ageT)——
 *      「基部数节间常为暗紫带绿色」FRPS 单载）向 culmBasePurple #4e4653
 *      (78,70,83)（R≈B>G 暗紫通道序——**族内唯一键**）；幅度档 preset 分叉
 *      〔default 微白 0.16 / 弱紫 0.35 ∥ powder 强化 0.42 / 0.55——**白粉强度
 *      档低于 moso powder 0.58 定档**（单特征 vs moso「厚白粉+柔毛」双特征，
 *      位 2 ③记档）〕；**powder 卡 = ageT 重映射 + 幅度上调双路承载**（重映射
 *      后白粉/暗紫门结构性常开——幅度档非唯一差分位）；
 *   ④ **节部两环近等高微隆**（Spec §4 Verified「竿环微隆起与箨环同高」——
 *      两环近等高、均弱-中隆起）：环带 0.11/0.10 近对称（**族内三档中位**：
 *      moso 0.14/0.08 主从〔秆环低于箨环〕↔ 本种 0.11/0.10 近等高微隆 ↔
 *      nigra 0.12/0.11 两环均隆起——差值 0.06/0.01/0.01 三档谱位；几何面
 *      collar 强度 nodeRidgeScale 0.6 中位承载归 3a）；暗环方向沿族假定记档；
 *   ⑤ **叶簇卡 = 3 叶谱（nigra 逐字同判收紧）**（Spec §2 Verified「末级小枝
 *      具 2 或 3 叶」——主叶恒在 + 左右叶各 88%〔两门近反相 ⇒ 在场叶数结构性
 *      ∈ [2,3]〕，无第四叶分支〔vs moso 2–4 谱〕）；**单叶 aspect 4.7–10.5**
 *      （Spec §2「7–16 × 1–2cm」长域 ÷ 宽中值 1.5cm 换算 Inferred——nigra
 *      5.8–8.3〔7–10÷1.2〕同法；**族内最大叶**：宽上限 2cm → 下限 4.7 低于
 *      全族〔单叶更宽〕+ 典型配对 ≈7–8 落带中——大叶身份归单叶轮廓非卡宽轴，
 *      profile 近缘差分③）；亚像素门叶全宽输入 0.048 u 单位（单叶全宽
 *      0.024–0.077 带中值上段——更宽叶同屏更多 px）；叶色 = leafUpper
 *      #4e8746 翠绿鲜亮 × leafLower #8fb384（「叶片翠绿鲜亮」[6] + 两面异色
 *      无专项记载工程沿族先例）；
 *   ⑥ **无浅纵沟**（propinqua Spec 无分枝侧沟槽记载——moso §7 近景特有特征
 *      不复制；absence 不编造——缺口候选②记档归族门横向复核〔nigra ② 同型〕）；
 *   ⑦ **树高锚 7.0 m 同源 + 中密散生相位谱适配**（heightDomain [6.0, 2.0]
 *      域中值直读——生产典型域 5–10m 三源承重 Spec §2；**悬臂摆幅 0.085 沿族
 *      语义值不外推**〔位 6——幅度域无专项来源；秆径 2–4cm 偏柔读向由几何
 *      tipDroop 静态弯垂带 0.44–0.62 承载，材质零静态弯项〕；**空间波波长
 *      ~5.0 m**〔x 1.05 / z 0.69——中密散生丛秆距 ≈0.59 m / 丛径 2.2 m 适配：
 *      moso 7.5 m 对秆距 1.5–2 m ↔ nigra 4.2 m 对 0.35–0.45 m 之间插值〕；
 *      沿秆相位滞后梯度按归一秆高等比〔0.14 → 0.25 rad/m——全秆滞后恒量
 *      1.75 rad 悬臂模态沿归一秆高分布语义；细颤沿秆位置波同则 1.9 →
 *      3.39286〕——相位谱归一非幅度外推记档）；**树高锚偏差谱系第四数据点
 *      归族门复核位**（PROPINQUA_WIND_H_SCALE 回调位归主代理裁定窗——nigra
 *      O-3 / multiplex O-4 先例，本轮不预判不回调）；干基暗化带 0.17–0.67 m
 *      （7.0 m 锚等比 moso 0.30–1.20）；秆域透射 0.06（绿秆微透——moso 同值；
 *      vs nigra 0.04 紫黑高吸收）；
 *   ⑧ **光滑无毛 → roughness 0.42 竹皮光洁档**（「光滑无毛」FRPS=FOC 双源
 *      Verified——moso 0.42 同值档独立记档；白粉低段微糙 +0.08 + 环带微糙
 *      +0.06）；节间微色 ±2% / 秆面微变 ±2%（弱谱保守档——multiplex 同值
 *      〔vs moso ±2.5%〕——弱龄相谱的微差幅度链位）；
 *   ⑨ **零斑相 / 零双色 ramp**（nigra 转色斑相 + 受光灰紫∥背光黑紫 ramp 为
 *      紫黑相特有承重面——本种弱谱无转色分期无蜡光双色记载，absence 不
 *      编造；秆面 = 弱谱 lerp + 白粉带状 + 基部暗紫 + 环带 + 微变）；
 *   ⑩ **叶幕透射 0.30 草质带同值档**（竹族叶位——moso = nigra = multiplex
 *      0.30 同值链；黄绿透光色 moso 同值档记档）。
 *
 * 【与几何侧（3a 并行派遣中）的冻结接口对账（F1–F5；本文件 = 3b 侧实现）】
 *   - **F5 工厂签名冻结（与 3a 派遣简报一致）**：
 *     `createPropinquaMaterials(profile: BambooShapeProfile, level: number |
 *     string, preset: PropinquaCardPresetId)` → 材质组
 *     `PropinquaMaterialsBundle { culm; canopy; canopyDepth }`（件名 = 3a 入口
 *     asset_bamboo_propinqua 消费名〔组序 [秆, 卡] 对位——moso/nigra/multiplex
 *     F5 同构〕；culm = 秆组 MeshStandardMaterial / canopy = 卡组
 *     MeshStandardMaterial / canopyDepth = mesh 级 customDepthMaterial 双域
 *     路由 MeshDepthMaterial）。内部三件分立工厂导出
 *     （createPropinquaCulmMaterial / createPropinquaLeafCardMaterial /
 *     createPropinquaCardDepthMaterial）。每次调用全部 new（D17 所有权随调用
 *     移交）。level 宽型收（number | string——'canopy' = 非构建档最近配方
 *     low，未知值含数字一律回退 high）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——六消费值（culmYoung
 *     0x5f8c55 / culmOld 0x8ca05a / culmPowder 0xc6cdb8 / culmBasePurple
 *     0x4e4653 / leafUpper 0x4e8746 / leafLower 0x8fb384）全部 import
 *     PROPINQUA_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown/crownPowder 两键归 3c CROWN_PRESETS 双行消费（本文件零 GLSL
 *     消费不导入——moso crown/crownPowder 同构）。
 *   - **F2 uv v 域（本地常量单侧记档——3a 并行落地后主代理合并对账）**：秆管
 *     域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——
 *     本地常量 PROPINQUA_UV_DOMAIN_GATE = 1.5 与卡域窗口 0.97 沿竹族家族
 *     契约值（moso/nigra/multiplex F2 冻结同值——「以 nigra/multiplex 实值
 *     为准两侧同值」派遣简报冻结口径）；3a 落地导出
 *     PROPINQUA_UV_DOMAIN_THRESHOLD / PROPINQUA_CARD_V_DOMAINS 后由 3c
 *     合并对账双锁（两侧域值漂移即红——nigra 先例「3a 落地后补齐」同位）。
 *   - **F3 attribute 契约（Step 2 模块头设计②③冻结）**：**aSeed + aBend +
 *     aLeafRand 三 attribute 并存**（零新增 attribute 名——miscanthus:442-444
 *     全族先例）：aSeed = 实例级个体相位（池注入；普通 Mesh 缺省 0 → 常数相位
 *     安全）；aBend = 3a 烘焙逐顶点风动权重（管组 = (归一弧长)² 悬臂模态 /
 *     卡组 = 挂点节弧长位 hw——模态权重已烘焙，材质直乘不复合平方防过阻尼）；
 *     **aLeafRand = 3a 烘焙统计宿主**（管组 = per-culm 龄相参数 ageT 常值
 *     〔posHash × culmAgeMix 谱宽已含——Step 2 模块头设计②「驱动 3b 秆色
 *     弱谱 lerp 与 powder 卡幼相双门控」的几何承载位，材质零重算零 uniform〕/
 *     卡组 = per-card posHash jitter——设计③「卡色统计 jitter」）；卡 jitter =
 *     (aSeed + aLeafRand) GLSL hash（实例互异 × 卡间互异——misFlutterPhase
 *     同构）；per-culm 龄相 = ageT varying 直读（vPropinquaAgeT = aLeafRand）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 与 preset 唯一（culm
 *     6 键 = level×preset / leafCard 3 键 / depth 3 键——全 12 键互异；
 *     leafCard/depth 不随 preset 分叉 = 双卡共享程序的结构性保证）。
 *   - **风动树高锚同源（红线——conifer #8 同源口径，双向断言）**：
 *     PROPINQUA_TREE_HEIGHT = PROPINQUA_SLOT0_PROFILE.heightDomain 域中值
 *     直读（[6.0, 2.0] → **7.0 m**——「heightDomain 主秆涌现值同源 import 禁
 *     另设锚常数」；锚同步轮直读涌现值，3c Stage 实测后偏差 >2% 归校准轮
 *     同步回调；摆幅/频率为绝对物理量不随锚联动——位 6「幅度域无专项来源
 *     沿 moso 语义值不外推」）。
 *   - 结构计数/身份类 profile 字段（nodeCount 34 / internode 全组 / 卡宽长比
 *     域中值 / branchStart 域）槽间恒等 → 字面量注入合法；槽差异连续字段
 *     （culmAgeMix 等）已由几何烘焙进 attribute，材质 program 字面量零槽依赖。
 *
 * 【竹叶 SDF——披针簇生聚合卡（族内第三例 3 叶谱：nigra 逐字同判）】
 *   卡结构沿 moso/nigra 全套（簇生点近卡基放射 + 披针单叶轮廓 + 叶内弧
 *   〔High〕+ 叶域门 mix 形式红线 + 导数感知亚像素退化门 + Low 团剪影），
 *   本资产差异：① 叶并集 = **3 叶循环**（主叶恒在 90° ±14° / 左 148° / 右
 *   32° 各 88% 存在——两门近反相 ⇒ 在场叶数结构性 ∈ [2,3]＝Spec「末级小枝
 *   具 2 或 3 叶」直句谱〔Verified [1][2〕；无第四叶分支〔moso High 4 叶谱
 *   不复制〕；Mid = 3 叶简版去叶内弧（程序瘦身）；Low = 单团簇剪影）；
 *   ② **单叶 aspect 4.7–10.5**（Spec §2 换算 Inferred——叶 7–16 × 1–2cm，
 *   长域 ÷ 宽中值 1.5cm；**族内最大叶**——宽上限 2 → 单叶更宽〔下限低于
 *   nigra 5.8〕+ 典型配对 ≈7–8 带中；最大全宽 = L/A → 单叶 aspect 恒带内
 *   〔测试 JS 镜像锁〕）；亚像素门叶全宽输入 0.048 u 单位（L/A 带中值上段
 *   ——较 nigra 0.045 宽，同屏更多 px 门更早开）；③ 叶色面：**两面色**
 *   （「叶片为细长披针形，翠绿鲜亮」[6] + 两面异色无专项记载〔工程沿族叶
 *   两面色先例结构——Spec §5 Unknown 记档〕：leafUpper #4e8746 (78,135,70)
 *   G−R = 57 翠绿鲜亮主相 / leafLower #8fb384 提亮一档〕+ 逐叶变奏 ≤6%
 *   （常绿竹叶色层次——变奏带不扩记档）+ 背面微糙 +0.05。
 *
 * 【秆材质——弱谱两点 lerp + powder 重映射 + 白粉带状 + 基部暗紫 + 近等高双环】
 *   - **节相位反解**（材质承载节感的机制核——moso 同构）：v = 沿秆归一弧长
 *     → 节号 n(t) = nodeCount·φ(t)/Φ_total——internode 曲线组（base 0.18 /
 *     mid 1.75 / tip 0.50 / peak 0.55——**propinquaShapeProfile internode 全组
 *     同值零偏离**〔刚竹属通性同属外推 Spec §2——曲线族值零偏离维持身份序，
 *     绝对节间 20cm Verified × 节数预算 34 的偏差记档归 Step 2 模块头预算节/
 *     族门复核，非本 Step 面〕）分段线性近似的 ln 积分；n(1) = 34 恒等（A5
 *     归一不变量的材质侧镜像——nodeCount 34 = 预算工程定档〔Spec §2 Unknown
 *     不冒充现实锚〕）；**节相位跨档恒注入（Low 亦在——vs nigra Low 去节
 *     相位差异记档）**：白粉带状近节窗 + 基部暗紫节位门 = 龄相低段属性跨档
 *     恒在（「档位递减 Low 龄相 only」的龄相含其低段属性），节相位的本资产
 *     消费面结构性跨档；
 *   - **per-culm 龄相（ageT 直读单源）**：vPropinquaAgeT = 管组 aLeafRand =
 *     3a 烘焙 per-culm 龄相参数（Step 2 设计②单源——posHash × culmAgeMix
 *     谱宽已含，材质零重算零 uniform；default 直读 / powder 重映射见②）；
 *   - **节环带**：High = 两道环近等高微隆（箨环 ring1 0.11 + 秆环 ring2 0.10
 *     偏移 0.062——「竿环微隆起与箨环同高」Spec §4 Verified〔差异④族内三档
 *     中位〕；中距合并为单节读向）+ 枝盘段强/裸秆段弱门控（枝下高域中值
 *     0.45 过渡带 ±0.07——branchStart [0.40, 0.50] 直读；门控机制沿族先例）
 *     + 环宽 fwidth AA 化；Mid = 单环（ring2 随档去）；Low = 去环带（远距节
 *     律归几何秆列 + 龄相混色——但节相位函数在位供白粉/暗紫门，环带变量
 *     不编译）；**节号/节距在 COLOR 段计算环带段复用**（ppqNodeN/ppqRingNear
 *     单次声明——vs nigra 环带段自算的组装序差异记档）；
 *   - **节间微色调**：逐节间 hash 微色 ±2%（floor(n) 阶梯 × per-culm ageT
 *     hash——节间内恒定、节位跳变被环带掩盖；弱谱保守档 multiplex 同值）；
 *   - **白粉带状 + 基部暗紫**（差异③——幼相双特征双门控，两卡同段共用
 *     〔ageT 低段属性非 preset 色层路由〕，幅度档随卡）；
 *   - **干基弱暗化**（High）：枝下裸秆近地段 ×0.93 低调——0.17–0.67 m 带
 *     （7.0 m 锚等比 moso 0.30–1.20）；
 *   - 秆面微变（High 1× vnoise ±2%——光滑绿秆「无裂纹皱褶谱系」absence：
 *     零沟脊零皮孔零剥落 + 零浅纵沟〔差异⑥〕）。
 *
 * 【风动两尺度（位 6——沿承 moso 裁定 9 全套）】aBend = 3a 烘焙悬臂/卡位
 *   权重（风致分量）+ aSeed = 实例相位 + aLeafRand = 卡 jitter / 管组 ageT；
 *   静止弯垂 = 几何侧 tipDroop 域（0.44–0.62 偏柔承载，语义域不混置，材质
 *   零静态弯项）；本风动域 = **纯风致零均值摆**：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.085 m 顶（沿
 *     族语义值不外推）× aBend × ppqGate 梢段响应集中门控
 *     （smoothstep(0.05, 0.85, h/7.0m 锚)；**相位 = 实例 aSeed hash + 秆间
 *     空间波（波长 ~5.0 m——x 1.05 / z 0.69，中密散生秆距 ≈0.59 m 适配
 *     〔moso 0.71/0.47 波长 7.5 m 对秆距 1.5–2 m ↔ nigra 1.24/0.82 波长
 *     4.2 m 对 0.35–0.45 m 之间插值——丛径 2.2 m 内秆间互异可读〕+ 沿秆相位
 *     滞后 0.25 rad/m（= 0.14 × 12.5/7.0 归一秆高——全秆滞后恒量 1.75 rad
 *     悬臂模态语义）**；
 *   - 尺度② 叶簇高频细颤：19–25 rad/s（per-card hash 变奏）× ≤5 mm ×aBend
 *     卡位权重；相位 = aSeed hash + 沿位置波 3.39286 rad/m（= 1.9 × 12.5/7.0
 *     归一秆高同则）；
 *   - 树高锚 7.0 m 同源（×0.14286——PROPINQUA_TREE_HEIGHT 倒数
 *     toFixed(5)；双向断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域
 *     中值）；uTime 契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同
 *     引用）；三档两卡风动 GLSL 逐字同源不动。
 *
 * 【透射——叶域 0.30 草质带同值档 + 秆域实心低透 0.06】
 *   - 叶域 0.30（竹族叶位同值链 moso = nigra = multiplex = propinqua 0.30
 *     ——草质带；叶小光路短保守不越 hosta 薄大叶位）；透射色黄绿
 *     (0.46, 0.84, 0.32)（叶绿体透光通用——族同值档记档）；
 *   - 秆域 0.06 实心低透（绿秆微透光感——moso 同值档；vs nigra 0.04 紫黑
 *     花色苷高吸收；透光色绿调 (0.34, 0.52, 0.26)）；
 *   - Low 档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（propinquaLeafSdfSource
 *     生成器同串注入）；深度 jitter = PROPINQUA_CARD_JIT_EXPR 共享表达式
 *     （与表面 PROPINQUA_WIND 逐字同串——影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF（单域守卫——管组
 *     aLeafRand = ageT ∈ (0,1) 非 0 恒等 ⇒ 族 rand 守卫模式结构性不可用
 *     〔moso 缺口候选①族内沿承〕，v 域隔离 = 唯一防线）；
 *   - **不随 preset 分叉**（powder = ageT 重映射 + 幅度档纯色层——叶 SDF
 *     alpha 跨 preset 逐字恒同 + 秆实心 = 深度色无关的结构性保证；Runtime
 *     跨卡共享一份）；风动不进 depth pass（静态影取舍已裁定）；深度片元
 *     不挂噪声库；档位匹配：Mid/Low = 各自档 SDF。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 6 键 = level × preset /
 *   leafCard 3 键 / depth 3 键——全 12 键互异）】
 *   - culm High：弱谱 lerp + powder/default 路由 + 白粉带状 + 基部暗紫 +
 *     近等高双环 + 节间微色 + 微变 + 干基暗化（噪声库注入）；Mid：弱谱 +
 *     路由 + 白粉 + 暗紫 + 单环 + 节间微色（去 ring2/微变/暗化/噪声库——
 *     中距身份 = 龄相三调混置 + 节间分段 + 基部暗紫丛级色斑）；Low：龄相
 *     谱 + 白粉带状 + 基部暗紫 only（**龄相含低段属性——节相位在位**；去
 *     环带去微变去暗化零噪声零库去透射）；preset 双卡全档在位（ageT 路由
 *     差跨档恒定）。
 *   - leafCard High：3 叶全形 + 弧 + 两面色 + 逐叶变奏 + 叶团 + 透射（噪声
 *     库注入）；Mid：3 叶简版（去弧）+ 两面色 + 变奏 + 透射（去叶团去库）；
 *     Low：团剪影 + 两面色 + 变奏（去透射去库——片元零噪声先天成立）。
 *   - depth：档内同步（High 3 叶 / Mid 3 叶简 / Low 团）。
 *   - customProgramCacheKey：'propinqua:culm'[:level][:preset] /
 *     'propinqua:leaf'[:level] / 'propinqua:leaf-depth'[:level]（12 键全异；
 *     culm/leafCard 经 applyTreeFadeDither 追加 '+dither'，depth 裸——
 *     T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 3 叶并集 SDF（每叶旋转 dot ×2 + sin·pow ×3 + hash
 *      sin ≈2×/叶 → 6× + 亚像素门 fwidth ×3 ≈1× + 两面色/变奏/shade ≈1.5×
 *      ≈ **8.5×**（nigra 3 叶瘦身版同量级）；Mid ≈6× / Low ≈3×；
 *   - culm High 片元 = 节相位反解 ≈2× + 白粉/暗紫门控 ≈1× + 弱谱 lerp
 *      ≈0.5× + 环带/门控 ≈1× + 微变 1× vnoise = 3× ≈ **7.5×**（无斑相无
 *      ramp——vs nigra 10.5× 观秆承重档减；≈ moso 7× 同量级）；Mid ≈4× /
 *      Low ≈3×（节相位 + 龄相低段门控在位——vs nigra Low 2× 增记档）；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **7.5×**（秆域实心早退），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（族内沿承 moso ①——管组 aLeafRand = ageT ∈ (0,1) 非 0
 *      ⇒ 族 rand 守卫模式不可用；v 域隔离 = 3a uv 契约唯一防线）；
 *   ② 无浅纵沟（propinqua Spec 无分枝侧沟槽记载——moso §7 特有特征不复制；
 *      刚竹属分枝侧沟属级通性若族门横向复核认定适用，归增补轮〔nigra ②
 *      同型第二例〕）；
 *   ③ powder ageT 重映射上界 0.40 与幅度档 0.42/0.55 为工程定档（「幼相
 *      特化强化」无定量谱来源——白粉覆盖全丛 + 暗紫门常开的定性直句谱
 *      承载；档位微调归族门横向复核）；
 *   ④ 树高锚 7.0 m（slot-0 域中值）为锚点形态锚——逐槽体量域差异
 *      （5.6–9.0 m）下摆幅归一近似 ±24%（绝对摆幅物理量语义——远距观感
 *      无辨；锚同步轮口径同先例；偏差谱系第四数据点归族门）；
 *   ⑤ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（moso/nigra ③ 同型家族
 *      缺口）；
 *   ⑥ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——moso ⑥ 同型族内
 *      已接受先例；
 *   ⑦ Low 档节相位在位（白粉带状/基部暗紫 = 龄相低段属性跨档恒在——vs
 *      nigra Low 去节相位的族内差异记档；成本 +1× 带内）。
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
import { PROPINQUA_PRESET_COLOR_ANCHORS, PROPINQUA_SLOT0_PROFILE, type PropinquaCardPresetId } from './propinquaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`propinqua 材质注入点缺失: ${target}`);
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
function normalizePropinquaLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/** preset 宽防御路由（缺省/未知 id → default——D44 默认卡零变化口径） */
function normalizePropinquaPreset(preset?: PropinquaCardPresetId | string): PropinquaCardPresetId {
  return preset === 'powder' ? 'powder' : 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = propinquaShapeProfile）──────────

/** **F2 uv v 域判别阈值（本地常量 1.5——沿竹族家族契约值〔moso/nigra/multiplex
 *  F2 冻结同值〕；propinquaGeometry 3a 并行落地后由主代理合并对账，本文件
 *  单侧记档）**：v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 / v ≥ 1.5 = 叶簇卡域
 *  [2.0, 2.97] ⊂ [2,3) SDF。 */
const PROPINQUA_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿沿族惯例；卡域家族契约值） */
const PROPINQUA_CARD_V_SPAN = 0.97;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.3, 1.8] 中值 1.55
 * 倒数 = 0.64516（纵长披垂卡——nigra 0.68966 微收 = 带状披针微上移的卡面
 * 比例侧；长 = 1 归一帧下 x = s/0.64516，卡半宽 0.7752 长度单位）。 */
const PROPINQUA_CARD_WL = 1 / (PROPINQUA_SLOT0_PROFILE.leafCardAspectMin + PROPINQUA_SLOT0_PROFILE.leafCardAspectSpan / 2);

/** 单叶长宽比带（Spec §2「7–16 × 1–2cm」长域 ÷ 宽中值 1.5cm 换算 Inferred
 * ≈4.7–10.5——SDF 内单叶轮廓锚：逐叶 A_i = mix(4.7, 10.5, jitter) 带内变化；
 * 最大全宽 = L/A → 单叶 aspect 恒带内〔测试锁〕；**族内最大叶**——宽上限
 * 2cm → 下限 4.7 低于全族〔nigra 5.8 / moso 6.9〕，典型配对 ≈7–8 落带中） */
const PROPINQUA_LEAF_ASP_LO = 4.7;
const PROPINQUA_LEAF_ASP_HI = 10.5;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [6.0, 2.0] 域中值直读 = **7.0 m**（「heightDomain
 * 主秆涌现值同源 import 禁另设锚常数」——锚同步轮直读涌现值，3c 实测后
 * 偏差 >2% 归校准轮同步回调；摆幅/频率绝对物理量不随锚联动；**偏差谱系
 * 第四数据点归族门复核位**——回调位 PROPINQUA_WIND_H_SCALE 归主代理裁定窗
 * 本轮不预判〔nigra O-3 / multiplex O-4 先例〕）。
 */
export const PROPINQUA_TREE_HEIGHT = PROPINQUA_SLOT0_PROFILE.heightDomain[0] + PROPINQUA_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（0.14286——注入 GLSL 字面量；toFixed(5) 家族精度口径） */
const PROPINQUA_WIND_H_SCALE = (1.0 / PROPINQUA_TREE_HEIGHT).toFixed(5);

/** 枝下高域中值（profile branchStart 域 [0.40, 0.50] 直读 = 0.45——秆节环
 * 枝盘段强门控位 + 叶卡 shade 冠带参考；工程定档〔Spec §3 数值 Unknown——
 * 疏枝相主位定性读向映射，Step 2 定档〕；槽间恒等） */
const PROPINQUA_BRANCH_MID = PROPINQUA_SLOT0_PROFILE.branchStartMin + PROPINQUA_SLOT0_PROFILE.branchStartSpan / 2;

/**
 * 沿秆相位滞后梯度（rad/m）：moso 0.14 × (12.5/7.0) = 0.25——**归一秆高
 * 全滞后恒量 1.75 rad**（悬臂弹性波模态沿归一秆高分布语义——相位谱随锚
 * 归一，非幅度外推〔位 6 幅度域沿族语义值〕）；细颤沿秆位置波同则
 * 1.9 × (12.5/7.0) = 3.39286 rad/m。
 */
const PROPINQUA_CANE_LAG = 0.14 * (12.5 / PROPINQUA_TREE_HEIGHT);
const PROPINQUA_FLUT_POS_WAVE = 1.9 * (12.5 / PROPINQUA_TREE_HEIGHT);

// ── 色锚单源（F1 冻结——PROPINQUA_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown/crownPowder 归 3c 本文件零消费）──────────────────────

/** 幼秆白粉绿 #5f8c55（culmYoung——弱龄相谱幼端锚 + 秆材质构造色记账位；与 profile culumMaterial.culmColorYoung 同值冻结） */
export const PROPINQUA_CULM_YOUNG_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.culmYoung;
/** 老秆浅绿黄绿 #8ca05a（culmOld——弱龄相谱老端锚；与 profile culumMaterial.culmColorOld 同值冻结） */
export const PROPINQUA_CULM_OLD_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.culmOld;
/** 白粉灰绿白 #c6cdb8（culmPowder——白粉带状色层提亮端：default 微白弱档 / powder 强化档共用锚） */
export const PROPINQUA_CULM_POWDER_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.culmPowder;
/** 基部暗紫带绿 #4e4653（culmBasePurple——**族内唯一键**：幼相第二特征「基部数节间暗紫带绿」FRPS 单载承重） */
export const PROPINQUA_CULM_BASE_PURPLE_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.culmBasePurple;
/** 叶上面翠绿鲜亮 #4e8746（leafUpper——近轴面色；(78,135,70) G−R = 57 鲜亮读向） */
export const PROPINQUA_LEAF_UPPER_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.leafUpper;
/** 叶下面淡绿 #8fb384（leafLower——离轴面色，上面提亮一档） */
export const PROPINQUA_LEAF_LOWER_COLOR = PROPINQUA_PRESET_COLOR_ANCHORS.leafLower;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(PROPINQUA_CULM_YOUNG_COLOR);
const culmOldLinear = new THREE.Color(PROPINQUA_CULM_OLD_COLOR);
const culmPowderLinear = new THREE.Color(PROPINQUA_CULM_POWDER_COLOR);
const culmBasePurpleLinear = new THREE.Color(PROPINQUA_CULM_BASE_PURPLE_COLOR);
const leafUpperLinear = new THREE.Color(PROPINQUA_LEAF_UPPER_COLOR);
const leafLowerLinear = new THREE.Color(PROPINQUA_LEAF_LOWER_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存；aSeed = 池注入
 *  实例相位 / aBend + aLeafRand = 3a 烘焙〔管组 aLeafRand = per-culm ageT /
 *  卡组 = per-card posHash——Step 2 模块头设计②③〕） */
const PROPINQUA_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vPropinquaJit; // 卡 jitter（per-card hash——SDF 姿态/透射变奏连续消费源）
varying float vPropinquaAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 龄相 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 PROPINQUA_WIND 与深度材质顶点逐字
 * 同式——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash；卡内全顶点同值
 * → 插值恒定无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。hash
 * 常数 95.417/4.1 与先例相位流（nandina 94.317 / juniperus 88.523 / moso
 * 93.713 / nigra 89.717 / multiplex 91.417）去相关。
 */
const PROPINQUA_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 95.417 + 4.1) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（位 6——沿承 moso 裁定 9）**——①秆级低频大挠度悬臂
 * （aBend = 3a 烘焙模态权重 × ppqGate 梢段响应集中 smoothstep 门控——烘焙
 * 已含模态，材质不复合平方防过阻尼；静止弯垂归几何侧 tipDroop 偏柔带
 * 〔0.44–0.62 偏柔读向位 6——秆径 2–4cm 刚度低于 moso 大径秆的几何承载〕，
 * 本域纯风致零均值摆）+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash
 * 频率）。实例 hash 常数 111.217/7.9（moso 103.717 / nigra 107.317 /
 * multiplex 109.317 去相关）；树高锚 **7.0 m 同源**（×${PROPINQUA_WIND_H_SCALE}
 * ——profile slot-0 heightDomain 域中值直读）；**空间波波长 ~5.0 m**
 * （x 1.05 / z 0.69——中密散生丛秆距 ≈0.59 m / 丛径 2.2 m 适配〔moso
 * 0.71/0.47 波长 7.5 m 对秆距 1.5–2 m ↔ nigra 1.24/0.82 波长 4.2 m 对
 * 0.35–0.45 m 之间插值〕——丛内秆间相位互异可读）；沿秆滞后
 * ${PROPINQUA_CANE_LAG} rad/m（= 0.14 × 12.5/7.0 归一秆高——全秆滞后恒量
 * 1.75 rad 悬臂模态语义）。
 */
const PROPINQUA_WIND = /* glsl */ `
// propinqua wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float ppqPhase = fract(sin(aSeed * 111.217 + 7.9) * 43758.5453);
float ppqH = clamp(position.y * ${PROPINQUA_WIND_H_SCALE}, 0.0, 1.0); // /7.0m 同源锚（slot-0 heightDomain [6.0, 2.0] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮；偏差谱系第四数据点归族门）
float ppqGate = smoothstep(0.05, 0.85, ppqH); // 梢段响应集中门控（位 6——上段权重；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float ppqJitV = ${PROPINQUA_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（0.31Hz × 幅 0.085m 顶——沿族先例语义值不外推〔位 6：幅度域无专项来源；秆径 2-4cm 偏柔读向由几何侧静态弯垂带 0.44-0.62 承载〕）
// 相位 = 实例个体 + 秆间空间波（波长 ~5.0m——中密散生秆距 ~0.59m/丛径 2.2m 适配，族前例 7.5m ↔ 4.2m 波长带之间插值）+ 沿秆滞后 0.25 rad/m（= 0.14×12.5/7.0 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波）
float ppqCanePh = ppqPhase * 6.28318 + position.x * 1.05 + position.z * 0.69 + position.y * ${fmt(PROPINQUA_CANE_LAG)};
float ppqCane = aBend * ppqGate * 0.085 * sin(uTime * 1.95 + ppqCanePh); // 大挠度悬臂档（静止弯垂归几何侧零均值纯摆）
// 尺度② 叶簇高频细颤（轻小披针叶簇——19-25 rad/s 高频端 × ≤5mm）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float ppqFlutW = 19.0 + 6.0 * ppqJitV;
float ppqFlutter = aBend * 0.005 * sin(uTime * ppqFlutW + ppqPhase * 6.28318 + position.y * ${fmt(PROPINQUA_FLUT_POS_WAVE)});
transformed.xz += vec2(0.894, 0.447) * (ppqCane + ppqFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(ppqCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * ppqFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vPropinquaJit = ppqJitV;
vPropinquaAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元弱谱 lerp / powder 重映射直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（披针簇生聚合卡——族内第三例 3 叶谱：nigra 逐字同判
 * 收紧）：卡域 v∈[2,3) 归一 t = (v−2)/0.97 ∈ [0,1] 卡基〔挂点侧〕→ 卡尖，
 * u = 卡内横向 s = u−0.5 卡心居中；逐卡 jitter 源 = vPropinquaJit per-card
 * hash：簇生点近卡基放射 + 单叶披针轮廓（aspect 4.7–10.5 换算锚带内逐叶
 * 变化〔族内最大叶——宽上限 2cm〕+ 先端长渐尖 + 最宽 ≈0.46 中偏基）+ 叶内弧
 * （High）+ **叶域门 mix 形式（域外恒 −1——乘法 step 域外零化 = 整卡实心板
 * 缺陷，结构性红线）**+ **导数感知亚像素退化门**（近景 ≥2px 原值 / 中距亚
 * 像素 → 胶囊簇团收敛 + AA 导数化 + 剪影厚度保持）。档位：High = 3 叶全形
 * （弧）/ Mid = 3 叶简版（**去叶内弧——程序瘦身**）/ Low = 单团簇剪影。
 * 全 ALU 零 facVnoise（深度同源红线）；fwidth = WebGL2 内建；out 通道无
 * 条件覆写（X4000 口径）。
 */
function propinquaLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const curveTerm = isHigh
    ? '    float ppqCurve = 0.28 * sin(ppqJit * 5.1 + float(ppqI) * 1.7); ppqAcross += ppqCurve * ppqTl * ppqTl; // 叶内弧（披垂微弯——High only）\n'
    : '';
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float ppqSolid(float ppqA0, float ppqRead0) {
  return mix(clamp((ppqA0 + (1.0 - ppqRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), ppqA0, ppqRead0);
}
float propinquaLeafAlpha(vec2 ppqUv, float ppqJit, out float ppqLh, out float ppqIn) {
  ppqLh = 0.0; ppqIn = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float ppqS = ppqUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float ppqT = clamp((ppqUv.y - 2.0) / ${fmt(PROPINQUA_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float ppqX = ppqS / ${fmt(PROPINQUA_CARD_WL)}; // 长度单位折算（宽/长 0.64516——纵长披垂卡；卡半宽 0.7752）
  float ppqEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.048 u 单位 / |grad(u)|
  //（单叶全宽 = L/A 换算 ≈0.024-0.077——propinqua 族内最大叶〔宽 1-2cm 上带〕较族先例输入宽，同屏更多 px 门更早开）。
  // 门带 (0.9, 2.0)：近景 >=2px 原值逐位不动（细线叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ ppqSolid（H3b）。
  float ppqLeafPx = 0.048 / max(fwidth(ppqUv.x), 1e-4);
  float ppqRead = smoothstep(0.9, 2.0, ppqLeafPx);
  // 簇生点（末级小枝顶端——叶簇集生一点；近卡基 + jitter 微移）
  vec2 ppqNode = vec2((ppqJit - 0.5) * 0.10, 0.16 + 0.05 * sin(ppqJit * 5.3 + 1.1));
  // 叶并集（3 叶——主叶恒在 / 左右各 88%（两门近反相 ⇒ 在场叶数 ∈ [2,3]——Spec「末级小枝具 2 或 3 叶」直句谱，无第四叶分支）；姿态 jitter = ppqJit per-card hash）
  float ppqBest = -1.0;
  for (int ppqI = 0; ppqI < 3; ppqI++) {
    float ppqSel = float(ppqI);
    // 姿态角（卡基放射扇：主叶 90 度 ±14 / 左 148 / 右 32 ±13 度——族同构放射骨架）
    float ppqPh = 1.5708 + (ppqJit - 0.5) * 0.50;
    float ppqLen = 0.30 + 0.06 * sin(ppqJit * 6.28318 + 1.30);
    float ppqEx = 1.0;
    if (ppqSel > 0.5 && ppqSel < 1.5) { ppqPh = 2.5830 + (0.5 - ppqJit) * 0.44; ppqLen = 0.25 + 0.05 * sin(ppqJit * 6.28318 + 3.70); ppqEx = step(0.12, 0.5 + 0.5 * sin(ppqJit * 12.90 + 2.60)); } // 左叶 88%
    else if (ppqSel > 1.5 && ppqSel < 2.5) { ppqPh = 0.5585 + (ppqJit - 0.5) * 0.44; ppqLen = 0.25 + 0.05 * sin(ppqJit * 6.28318 + 5.10); ppqEx = step(0.12, 0.5 + 0.5 * sin(ppqJit * 12.90 + 5.80)); } // 右叶 88%
    vec2 ppqDir = vec2(cos(ppqPh), sin(ppqPh));
    vec2 ppqQ = vec2(ppqX, ppqT) - ppqNode;
    float ppqAlong = dot(ppqQ, ppqDir);
    float ppqAcross = dot(ppqQ, vec2(-ppqDir.y, ppqDir.x));
    float ppqTl = ppqAlong / ppqLen;
${curveTerm}    // 披针单叶轮廓（换算锚 aspect 4.7-10.5 带内逐叶——propinqua 叶 7-16×1-2cm 族内最大叶）：最宽 ~0.46 中偏基（pow(tl,0.92) 峰位基偏）+ 先端长渐尖（尖半指数 0.72 缓收）+ 窄基快展（基半指数 1.55）
    float ppqAsp = mix(${fmt(PROPINQUA_LEAF_ASP_LO)}, ${fmt(PROPINQUA_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(ppqJit * 6.28318 + ppqSel * 2.399));
    float ppqHw = ppqLen / (2.0 * ppqAsp) * pow(max(sin(3.14159 * pow(clamp(ppqTl, 0.0, 1.0), 0.92)), 0.0), mix(1.55, 0.72, smoothstep(0.0, 0.55, ppqTl)));
    ppqHw = mix(ppqHw, 0.055, (1.0 - ppqRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距簇状披垂面」）
    float ppqInL = step(0.0, ppqTl) * step(ppqTl, 1.0) * ppqEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float ppqE = mix(-1.0, ppqHw - abs(ppqAcross), ppqInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    ppqEdge = max(ppqEdge, ppqE);
    if (ppqE > ppqBest) { // 最近叶归属（变奏色层消费——叶级 hue/luma 源）
      ppqBest = ppqE;
      ppqLh = 0.5 + 0.5 * sin(ppqJit * 6.28318 + ppqSel * 2.399 + 0.7);
      ppqIn = ppqInL;
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float ppqAa = max(0.012, fwidth(ppqEdge) * (1.0 - ppqRead));
  return ppqSolid(clamp(ppqEdge / ppqAa + 0.5, 0.0, 1.0), ppqRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距披垂簇块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only）
  float ppqE = 1.0 - length(vec2(ppqX / 0.50, (ppqT - 0.46) / 0.44));
  float ppqDip = 0.22 * exp(-dot(vec2(ppqX / 0.16, (ppqT - 0.18) / 0.14), vec2(ppqX / 0.16, (ppqT - 0.18) / 0.14)));
  ppqE -= ppqDip; // 簇生点侧微缺（卡基附着端收口）
  ppqIn = step(0.0, ppqE);
  ppqLh = ppqJit;
  return clamp(ppqE / max(0.02, fwidth(ppqE)) + 0.5, 0.0, 1.0);
}
`;
  return isHigh || isMid ? head + leafUnion : head + lowBlob;
}

/**
 * 深度 alpha 域路由（卡影深度材质）：**v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF**
 * （本地常量沿家族契约值）。单返回 + 声明处初始化（T021.8 X4000 口径——
 * 初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。单域守卫
 * （管组 aLeafRand = ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫模式结构性不可用——
 * moso 缺口候选①族内沿承，v 域隔离 = 3a uv 契约唯一防线）。**不随 preset
 * 分叉**（powder = ageT 重映射纯色层——SDF alpha 跨 preset 逐字恒同的
 * 结构性保证）。
 */
const PROPINQUA_DEPTH_ALPHA = /* glsl */ `
float propinquaDepthAlpha(vec2 ppqUv, float ppqJit) {
  float ppqD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (ppqUv.y >= ${fmt(PROPINQUA_UV_DOMAIN_GATE)}) {
    float ppqDLh = 0.0; float ppqDIn = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读）
    ppqD = propinquaLeafAlpha(ppqUv, ppqJit, ppqDLh, ppqDIn);
  }
  return ppqD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长）→ 节号 n(t) = nodeCount·φ(t)/Φ——
 * internode 曲线组（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——
 * **propinquaShapeProfile internode 全组刚竹属通性外推零偏离〔Spec §2 引用
 * moso §2 锚〕**，profile 身份组直读字面量注入，槽间恒等合法）分段线性
 * 近似的 ln 解析积分（「基密-中长-梢短」→ 节距 v 域非均匀 → 节号非线性
 * 单调）；n(1) = 34 恒等（A5 归一不变量材质侧镜像——nodeCount 34 = 预算
 * 工程定档〔20cm Verified 反推自然值 52–61 撞带——Step 2 模块头预算节记档
 * 归族门复核，不冒充现实锚〕——测试 JS 镜像锁）。**跨档恒注入（Low 亦在
 * ——本资产差异记档）**：白粉带状近节窗 + 基部暗紫节位门 = 龄相低段属性
 * 跨档消费节相位（vs nigra Low 去节相位——缺口候选⑦）。
 */
const PROPINQUA_NODE_PHASE = /* glsl */ `
float propinquaNodeNum(float ppqT) {
  float ppqA1 = ${fmt((PROPINQUA_SLOT0_PROFILE.internode.internodeMidRatio - PROPINQUA_SLOT0_PROFILE.internode.internodeBaseRatio) / PROPINQUA_SLOT0_PROFILE.internode.internodePeakPos)};
  float ppqA2 = ${fmt((PROPINQUA_SLOT0_PROFILE.internode.internodeTipRatio - PROPINQUA_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - PROPINQUA_SLOT0_PROFILE.internode.internodePeakPos))};
  float ppqP = ${fmt(PROPINQUA_SLOT0_PROFILE.internode.internodePeakPos)};
  float ppqR0 = ${fmt(PROPINQUA_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float ppqR1 = ${fmt(PROPINQUA_SLOT0_PROFILE.internode.internodeMidRatio)};
  float ppqR2 = ${fmt(PROPINQUA_SLOT0_PROFILE.internode.internodeTipRatio)};
  float ppqPhi1p = log((ppqR0 + ppqA1 * ppqP) / ppqR0) / ppqA1;
  float ppqPhiTot = ppqPhi1p + (log(ppqR2) - log(ppqR1)) / ppqA2;
  float ppqPhi = ppqT < ppqP
    ? log((ppqR0 + ppqA1 * ppqT) / ppqR0) / ppqA1
    : ppqPhi1p + (log(ppqR1 + ppqA2 * (ppqT - ppqP)) - log(ppqR1)) / ppqA2;
  return ${PROPINQUA_SLOT0_PROFILE.nodeCount.toFixed(1)} * ppqPhi / ppqPhiTot; // n(1) = 34 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「叶片翠绿鲜亮」[6] + 两面异色无专项
 *  记载〔工程沿族先例结构——gl_FrontFacing 路由〕：正面 = 近轴 leafUpper
 *  翠绿鲜亮 / 背面 = 离轴 leafLower 淡绿；色锚单源 import 绝对赋值） */
const PROPINQUA_LEAF_HEAD = /* glsl */ `
// propinqua:leaf —— 披针簇生聚合卡 SDF 裁切 + 两面色基色（近轴翠绿鲜亮 ↔ 离轴淡绿——gl_FrontFacing 双面路由；jitter 源 vPropinquaJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float ppqLh; float ppqIn;
float ppqAlpha = propinquaLeafAlpha(vUv, vPropinquaJit, ppqLh, ppqIn);
diffuseColor.a = ppqAlpha;
ppqCardAlpha = ppqAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafUpperLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面（近轴）翠绿鲜亮 / 下面（离轴）淡绿——[6] Verified 定性 + 色锚表工程值）
`;

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——常绿竹叶色层次 + 明度 ±4%；变奏源 = SDF
 *  最近叶归属 hash——叶级独立变奏；变奏带不扩档记档） */
const PROPINQUA_LEAF_VAR = /* glsl */ `
float ppqHueT = 0.5 + 0.5 * sin(ppqLh * 6.28318 + vPropinquaJit * 4.71);
vec3 ppqHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), ppqHueT); // 冷绿↔暖黄绿（常绿竹叶色微差层次——带不扩档）
float ppqLuma = 0.96 + 0.08 * sin(ppqLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.45 的冠带门：下段裸秆带冠下
 *  叶暗、冠带内亮度恢复；树高锚同源换算） */
const PROPINQUA_LEAF_SHADE = /* glsl */ `
float ppqShade = clamp((vTreePos.y * ${PROPINQUA_WIND_H_SCALE} - ${fmt(PROPINQUA_BRANCH_MID)}) / 0.34, 0.0, 1.0); // 冠带门（枝下高域中值 0.45——疏枝相叶幕集中上半段；带宽 0.34）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.38m 中密丛丛级簇聚；Mid/Low 去） */
const PROPINQUA_LEAF_CLUMP = /* glsl */ `
ppqClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 2.6 + vec2(79.7, 51.3));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const PROPINQUA_LEAF_MUL_HIGH = /* glsl */ `
vec3 ppqMul = ppqHue * ppqLuma * (0.82 + 0.18 * ppqShade) * (0.95 + 0.10 * ppqClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= ppqMul;
`;
const PROPINQUA_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 ppqMul = ppqHue * ppqLuma * (0.82 + 0.18 * ppqShade);
diffuseColor.rgb *= ppqMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight）。**0.30 草质带
 *  同值档**（竹族叶位同值链 moso = nigra = multiplex = propinqua 0.30——
 *  叶小光路短保守不越位）+ 黄绿透光色（叶绿体透光通用——族同值档记档）+
 *  jitter 变奏。 */
const PROPINQUA_LEAF_TRANSLUCENCY = /* glsl */ `
// propinqua:leaf —— 背光透射（0.30 草质带同值档——披针叶背光透亮读向；黄绿透光）
#if NUM_DIR_LIGHTS > 0
  float ppqBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float ppqTransVar = 0.60 + 0.40 * sin(vPropinquaJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(ppqBackF, 3.0) * ppqTransVar * ppqCardAlpha * 0.30;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vPropinquaAgeT = 管组 aLeafRand ageT
 *  直读透传；leafCard 片元用子集手写） */
const PROPINQUA_CULM_FRAG_DECLARE = /* glsl */ `
varying float vPropinquaAgeT;
varying vec3 vTreePos;
`;

/**
 * 龄相段（**preset 路由——双卡唯一差异位〔与幅度档段并置〕**）：default =
 * **直读**（常态混龄三调相——per-culm ageT 抖动承载三调混置 [14] Inferred，
 * 沿 moso/nigra default 先例结构）；powder = **分布重映射** mix(0.0, 0.40,
 * ageT)（幼相特化——重映射后全丛 ageT ∈ [0, 0.40] 幼龄主导段：白粉权重
 * pow(1−ageT, 2.4) ≥ 0.294 全丛白粉覆盖 + 基部暗紫 ageT 门 ≥ 0.648 常开
 * ——「幼秆白粉特化相」直句谱；**方向与 nigra mature mix(0.58,1.0) 成熟端
 * 相反** = 物种观秆价值位差异；老秆浅绿相已在 default ageT 高段承载故重
 * 映射不丢谱覆盖；零几何差分 D44 #3 不破）。
 */
const propinquaCulmAge = (preset: PropinquaCardPresetId): string => (preset === 'powder'
  ? /* glsl */ `
float ppqAgeT = clamp(mix(0.0, 0.40, clamp(vPropinquaAgeT, 0.0, 1.0)), 0.0, 1.0); // powder 卡：ageT 分布重映射（幼龄主导段——位 2 色层路由零几何差分；重映射后白粉/暗紫 ageT 门结构性常开——幼相特化相）
`
  : /* glsl */ `
float ppqAgeT = clamp(vPropinquaAgeT, 0.0, 1.0); // default 卡：per-culm 龄相直读（3a 烘焙 ageT 单源——Step 2 设计②；缺省属性 0 = 幼端安全；常态混龄三调由 culmAgeMix 谱宽烘焙承载）
`);

/**
 * 幼相双特征幅度档段（preset 路由第二差异位——与 ageT 重映射并置双路承载）：
 * 白粉 amp default 0.16 微白弱档（常态混龄丛新竹少数相——moso default 同位
 * 同值）∥ powder 0.42 强化档（**< moso powder 0.58 定档**——单特征 vs moso
 * 「厚白粉+柔毛」双特征，位 2 ③记档）；基部暗紫 amp default 0.35 弱读向 ∥
 * powder 0.55 增强档（位 2 ①「powder 卡基部暗紫增强」）。
 */
const propinquaCulmAmps = (preset: PropinquaCardPresetId): string => (preset === 'powder'
  ? /* glsl */ `
float ppqPowderAmp = 0.42; // powder 卡白粉强化档（「渐变厚的白粉」幼相特化——单特征弱于族先例 powder 0.58 定档〔位 2 ③〕）
float ppqPurpleAmp = 0.55; // powder 卡基部暗紫增强档（幼相第二特征强化——位 2 ①）
`
  : /* glsl */ `
float ppqPowderAmp = 0.16; // default 卡微白弱档（常态混龄丛新竹少数相——族 default 先例同位同值）
float ppqPurpleAmp = 0.35; // default 卡基部暗紫弱读向（「基部数节间常为」——幼秆局部特征非全丛相）
`);

/** 幼秆白粉权重段（两卡共用——ageT 低段属性非 preset 色层，位 2 ①）：
 *  FRPS=FOC「被以渐变厚的白粉，光滑无毛」双源 Verified——pow(1−ageT, 2.4)
 *  低段集中（powder 重映射后 ∈ [0.294, 1] 全丛覆盖）；消费面 = 带状近节
 *  混合谱提亮 + roughness 粉面微糙。 */
const PROPINQUA_CULM_POWDER_W = /* glsl */ `
float ppqPowderW = pow(1.0 - ppqAgeT, 2.4); // 幼秆白粉权重（ageT 低段属性——非 preset 路由；powder 卡 ageT ≤ 0.40 ⇒ ≥ 0.294 幼相白粉全丛覆盖）
`;

/**
 * 秆色合成·弱谱 + 幼相双特征（**弱龄相谱两点 lerp + 白粉带状 + 基部暗紫
 * 双门控**——位 1 ⑤ / 位 2 ①）：幼端白粉绿 (95,140,85) → 老端浅绿黄绿
 * (140,160,90)（两端恒 G 主相——色相轴不换 = 弱谱定性；multiplex 弱谱同
 * 档非 nigra 四点谱）+ 基部暗紫带绿 (78,70,83)（**族内唯一键**——ageT 低段
 * × 节位低段双门控：「基部数节间」节号窗 smoothstep(3.0, 7.0) × 幼秆 ageT
 * 窗）+ 幼秆白粉（**带状集中近节 + 节间弥散弱粉** [13]——节距归一窗带内
 * 0.35 基底 + 0.65 带重）。**节号/节距在本段计算环带段复用**（组装序差异
 * 记档——nigra 环带段自算）。
 */
const PROPINQUA_CULM_COLOR = /* glsl */ `
float ppqNodeN = propinquaNodeNum(vUv.y); // 节号（白粉带状/基部暗紫节位门 + 环带段复用——龄相低段属性跨档恒在故节相位跨档注入）
float ppqRingNear = min(fract(ppqNodeN), 1.0 - fract(ppqNodeN)); // 距最近节位三角距离（0 = 节线）
vec3 ppqCulm = mix(${v3(culmYoungLinear)}, ${v3(culmOldLinear)}, ppqAgeT); // 弱龄相谱两点 lerp（幼白粉绿 → 老浅绿黄绿——三调混置常态 [14]；两端恒 G 主相 = 弱谱定性）
float ppqBaseGate = (1.0 - smoothstep(3.0, 7.0, ppqNodeN)) * (1.0 - smoothstep(0.30, 0.55, ppqAgeT)); // 基部暗紫双门控（ageT 低段 × 节位低段——「基部数节间常为暗紫带绿色」FRPS 单载志书权威承重）
ppqCulm = mix(ppqCulm, ${v3(culmBasePurpleLinear)}, ppqBaseGate * ppqPurpleAmp); // 基部数节暗紫带绿（R≈B>G 通道序——族内唯一键；default 弱读向 0.35 / powder 增强 0.55）
float ppqBand = 1.0 - smoothstep(0.045, 0.15, ppqRingNear); // 白粉带状近节窗（节下白环带 [13]——节距归一；带外弥散弱粉基底 0.35）
ppqCulm = mix(ppqCulm, ${v3(culmPowderLinear)}, ppqPowderW * (0.35 + 0.65 * ppqBand) * ppqPowderAmp); // 幼秆白粉（带状集中近节 + 节间弥散弱粉——ageT 低段属性；default 微白 0.16 / powder 强化 0.42）
`;

/**
 * 节环带 + 节间微色调（High 双环近等高微隆版 + 枝盘段强门控 + 逐节间微色
 * ±2% + 环宽 fwidth AA 化〔亚像素环保持 1px 暗线〕；Mid 单环版编译期替换）。
 * **两道环近等高微隆**（ring1 0.11 / ring2 0.10——「竿环微隆起与箨环同高」
 * Spec §4 Verified〔族内三档中位：moso 0.14/0.08 主从 ↔ 本种近等高 ↔
 * nigra 0.12/0.11 均隆起〕）；**暗环方向 = 沿族幅度假定**（节部弱节律差
 * 方向 Unknown——nigra 位 3 同判记档）。**ppqNodeN/ppqRingNear 在 COLOR 段
 * 已声明——本段不重算**（vs nigra 环带段自算的组装序差异）。
 */
const propinquaCulmRings = (level: ProceduralLevel): string => {
  const twoRing = level === 'high'
    ? `
  float ppqRing2 = 1.0 - smoothstep(ppqRingW, ppqRingW * 1.9, abs(ppqRingNear - 0.062)); // 第二道环（竿环——偏移 0.062 节距；两环近等高微隆〔箨环同高〕→ 与主环近对称；中距与主环合并为单节读向）
`
    : '';
  const twoMul = level === 'high'
    ? ' - 0.10 * ppqRing2'
    : '';
  return /* glsl */ `
float ppqRingW = max(0.012, fwidth(ppqRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float ppqRing1 = 1.0 - smoothstep(ppqRingW, ppqRingW * 2.5, ppqRingNear); // 主环（箨环隆起——暗带〔方向假定记档〕）${twoRing}
float ppqBranchG = smoothstep(${fmt(PROPINQUA_BRANCH_MID - 0.07)}, ${fmt(PROPINQUA_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段强 / 裸秆段弱门控（枝下高域中值 0.45 过渡带——门控机制沿族先例家族共性）
float ppqRingAmp = 0.55 + 0.45 * ppqBranchG;
ppqCulm *= 1.0 - (0.11 * ppqRing1${twoMul}) * ppqRingAmp; // 两道环暗带（箨环 0.11 / 竿环 0.10 近等高微隆——× 枝盘门控）
float ppqIntTint = 0.5 + 0.5 * sin(floor(ppqNodeN) * 2.399 + vPropinquaAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
ppqCulm *= 0.98 + 0.04 * ppqIntTint;
`;
};

/** 秆面微变（High 1× vnoise ±2%——弱谱保守档 multiplex 同值〔vs moso ±2.5%〕；
 *  「光滑无毛」[1][2]——零沟脊零皮孔零剥落 absence + 零浅纵沟〔差异⑥〕） */
const PROPINQUA_CULM_TONE = /* glsl */ `
float ppqTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(81.1, 63.7)); // 秆面微变（周向 3 周波 + 纵向 0.8——±2% 弱谱保守微变）
`;

/** 合成·High（弱谱 + 白粉带状 + 暗紫 + 双环 + 节间色 + 微变 + 干基弱暗化） */
const PROPINQUA_CULM_MUL = /* glsl */ `
ppqCulm *= vec3(0.98 + 0.04 * ppqTone); // 弱谱均匀微变 ±2%
ppqCulm *= mix(vec3(1.0), vec3(0.93, 0.94, 0.93), (1.0 - smoothstep(0.17, 0.67, vTreePos.y)) * 0.5); // 干基弱暗化（枝下裸秆近地段——7.0m 锚等比带 0.17-0.67m〔0.024-0.096 m/m 换算〕）
diffuseColor.rgb = ppqCulm;
`;

/** 合成·Mid（弱谱 + 白粉 + 暗紫 + 单环 + 节间色——中距身份 = 龄相三调混置 +
 *  节间分段 + 基部暗紫丛级色斑；去微变/暗化/噪声库） */
const PROPINQUA_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = ppqCulm;
`;

/** 合成·Low（龄相谱 + 白粉带状 + 基部暗紫 only——远距「绿-浅绿黄混调 + 幼相
 *  白粉调 + 基部暗紫斑」；龄相含低段属性故节相位在位〔vs nigra Low 去节相位
 *  差异记档〕；去环带去微变零噪声零库去透射） */
const PROPINQUA_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = ppqCulm;
`;

/** 背光透射·秆域（实心低透 0.06——绿秆微透光感〔moso 同值；vs nigra 0.04
 *  紫黑高吸收〕；透光色绿调） */
const PROPINQUA_CULM_TRANSLUCENCY = /* glsl */ `
// propinqua:culm —— 背光微透（0.06 实心低透——绿秆微透光感；绿调微透）
#if NUM_DIR_LIGHTS > 0
  float ppqBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.34, 0.52, 0.26) * directionalLights[0].color * pow(ppqBackF, 3.0) * 0.06;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：**弱龄相谱两点 lerp + 幼相双特征**——
 * per-culm 龄相（ageT 直读单源 / powder 重映射幼龄主导）+ 白粉带状近节 +
 * 基部暗紫双门控（ageT 低段属性，幅度档随卡）+ 两道节环近等高微隆（High）
 * + 枝盘门控 + 节间微色 + 干基暗化 + 秆面微变（High）。「光滑无毛」
 * absence（零沟脊零皮孔零剥落 + 零浅纵沟）。level 分档（缺省 'high'）：
 * Mid 单环 + 去微变/暗化后档（中距身份 = 龄相三调混置 + 节间分段 + 基部
 * 暗紫丛级色斑）；Low 龄相谱 + 白粉带状 + 基部暗紫 only（节相位在位——
 * 龄相低段属性跨档恒在）。preset 路由：default 直读 ∥ powder ageT 重映射
 * + 幅度档上调（零几何差分纯色层路由）。
 * 底参：culmYoung 白粉绿（记账位——GLSL 域内弱谱 lerp 绝对赋色）/ m 0 /
 * r 0.42 竹皮光洁档（「光滑无毛」FRPS=FOC 双源 Verified——moso 同值档
 * 独立记档；白粉低段经 roughnessmap 注入 +0.08）/ FrontSide（秆管闭合
 * 实体——无裁切无 alphaTest）。
 */
export function createPropinquaCulmMaterial(
  level: number | string = 'high',
  preset: PropinquaCardPresetId | string = 'default',
  _profile: BambooShapeProfile = PROPINQUA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizePropinquaLevel(level);
  const presetId = normalizePropinquaPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: PROPINQUA_CULM_YOUNG_COLOR, // 幼秆白粉绿（记账位——GLSL 域内弱谱 lerp 绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.42, // 竹皮光洁档（「光滑无毛」FRPS=FOC 双源 Verified——moso 0.42 同值档独立记档）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位/白粉带状域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const ringBody = lv === 'low' ? '' : propinquaCulmRings(lv); // Low 去环带变量段（远距节律归几何秆列 + 龄相混色——节相位在位供白粉/暗紫门）
  const toneBody = lv === 'high' ? PROPINQUA_CULM_TONE : '';
  const mulBody = lv === 'high' ? PROPINQUA_CULM_MUL : lv === 'mid' ? PROPINQUA_CULM_MUL_MID : PROPINQUA_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.06 * ppqRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.42 + ppqPowderW * 0.08${ringRough}, 0.05, 1.0); // 白粉低段微糙（粉面弱档）${lv === 'low' ? '（Low 无环带项）' : '+ 节环带微糙'}`;
  const body = `${propinquaCulmAge(presetId)}
${propinquaCulmAmps(presetId)}
${PROPINQUA_CULM_POWDER_W}
${PROPINQUA_CULM_COLOR}
${ringBody}${toneBody}${mulBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（微变——Mid/Low 零采样零库）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PROPINQUA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${PROPINQUA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${PROPINQUA_CULM_FRAG_DECLARE}
${PROPINQUA_NODE_PHASE}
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
        `${PROPINQUA_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `propinqua:culm${levelKeySuffix(lv)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**披针簇生聚合卡 SDF**（族内第三例
 * 3 叶谱——nigra 逐字同判：主叶恒在 + 左右各 88%，在场 ∈ [2,3]＝Spec「末级
 * 小枝具 2 或 3 叶」Verified 直句谱；无第四叶分支）+ **两面色**
 * （gl_FrontFacing 路由 leafUpper 翠绿鲜亮 ↔ leafLower 淡绿）+ 逐叶变奏 +
 * 透射 0.30 草质带。level 分档（缺省 'high'）：Mid = 3 叶简版（去叶内弧去
 * 叶团去噪声库）；Low = 团剪影 + 去透射（片元零噪声先天成立）。**不随
 * preset 分叉**（叶面跨卡恒等——双卡差分全在秆 ageT 路由 + 幅度档；两卡
 * GLSL 逐字恒同——powder 零几何差分的结构性保证）。风动两尺度同秆
 * （aBend = 挂点弧长卡位权重——悬臂随秆 + 高频细颤）。
 * 底参：leafUpper 翠绿（记账位——GLSL 域内两面路由绝对赋色）/ m 0 /
 * r 0.48 薄叶微泽档（族先例同值带；背面 +0.05 微糙）/ DoubleSide（卡面
 * 双面可见——两面异色路由）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。
 */
export function createPropinquaLeafCardMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = PROPINQUA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizePropinquaLevel(level);
  const material = new THREE.MeshStandardMaterial({
    color: PROPINQUA_LEAF_UPPER_COLOR, // 近轴翠绿鲜亮（记账位——GLSL 域内两面路由绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.48, // 薄叶微泽档（族先例同值带独立记档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = propinquaLeafSdfSource(lv);
  const varBody = lv === 'high'
    ? PROPINQUA_LEAF_HEAD + PROPINQUA_LEAF_VAR + PROPINQUA_LEAF_CLUMP + PROPINQUA_LEAF_SHADE + PROPINQUA_LEAF_MUL_HIGH
    : PROPINQUA_LEAF_HEAD + PROPINQUA_LEAF_VAR + PROPINQUA_LEAF_SHADE + PROPINQUA_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透射注入）
  const domainVars = 'float ppqCardAlpha = 1.0; float ppqClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PROPINQUA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${PROPINQUA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vPropinquaJit;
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
roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.05 + (ppqClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.05 + 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${PROPINQUA_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `propinqua:leaf${levelKeySuffix(lv)}`;
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（域路由单守卫——沿家族契约值）+ alphaTest 0.5。SDF alpha 与卡
 * 表面材质共享同一 GLSL 生成器串（同档同串——表面改叶形深度自动同步）；
 * jitter = PROPINQUA_CARD_JIT_EXPR 共享表达式（与表面 PROPINQUA_WIND 逐字
 * 同串——影/表面叶形逐位一致前提）；**不随 preset 分叉**（powder = ageT
 * 重映射纯色层——SDF alpha 跨 preset 逐字恒等 + 秆实心 = 深度色无关；
 * Runtime 跨卡共享一份）。**深度片元不挂噪声库**（SDF 串零 facVnoise）；
 * 风动不进 depth pass（静态影取舍沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写双面；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写 0.5（与本值一致）。
 */
export function createPropinquaCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = PROPINQUA_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizePropinquaLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = propinquaLeafSdfSource(lv); // 档内与表面一致（3 叶全形 / 3 叶简 / 团）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vPropinquaJit; // SDF jitter 源（与表面 PROPINQUA_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vPropinquaJit = ${PROPINQUA_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vPropinquaJit;
${sdf}
${PROPINQUA_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = propinquaDepthAlpha(vUv, vPropinquaJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（家族契约阈值）`,
    );
  };
  material.customProgramCacheKey = () => `propinqua:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_propinqua 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——
 *  moso/nigra/multiplex Bundle 同构，组序 [秆, 卡] 对位） */
export interface PropinquaMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createPropinquaMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口按此解构调用）。
 * preset 双路由：culm 随 preset 分叉（default 直读 ∥ powder ageT 重映射 +
 * 幅度档上调——零几何差分）；canopy 不随 preset（叶面跨卡恒等）；
 * canopyDepth 不随 preset（两卡共享深度链）。level 宽型收（number |
 * string——normalizePropinquaLevel 语义路由）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）。
 */
export function createPropinquaMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: PropinquaCardPresetId = 'default',
): PropinquaMaterialsBundle {
  return {
    culm: createPropinquaCulmMaterial(level, preset, profile),
    canopy: createPropinquaLeafCardMaterial(level, profile),
    canopyDepth: createPropinquaCardDepthMaterial(level, profile),
  };
}
