/**
 * runtime/procedural/tree/nigra/nigraMaterials —— 紫竹（*Phyllostachys nigra*，
 * asset_bamboo_nigra，竹族第二成员·观秆色卡承载位）竹秆 / 披针簇生叶卡 /
 * 卡影深度材质（T030.2 Step 3b，竹族材质族内第二例——**紫黑相身份承重**）。
 *
 * 职责：复制 mosoMaterials（T030.1 Step 3b）已验收的配方方法全套纪律
 * （onBeforeCompile 注入工厂：replaceOnce 缺失即抛 / customProgramCacheKey
 * 必写且键唯一 / 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰 /
 * 深度材质同源 GLSL / 风动两尺度 / 档位递减），物种配方按紫竹自己的
 * Reference Spec 换装——Spec docs/research/nigra-reference.md **@1.0**（任务书
 * 锚点 1.0，开工前已校验一致；生产一律以「消费摘要」区为准，秆色相/叶/
 * 体型差异面下钻 §2/§5）。
 *
 * 【与 moso 的复制改造差异面清单（每项 Spec/任务书裁定锚）】
 *   ① **秆龄相 = S1–S4 四点谱分段插值**（任务书位 3——「S1–S4 四点谱沿 ageT
 *      分段插值 = moso 两点 lerp 的端点扩展非新通道」；转变时序三源同向
 *      Verified Spec §5：S1 绿 (107,119,76) → S2 黄绿 (114,113,82) → S3 棕褐
 *      (97,81,65) → S4 紫黑 (87,79,83)——PMC 同光源采样带 [4] Inferred 工程锚；
 *      分段节点等距 1/3〔谱参数非物理年龄——时序带 0.5–1 年始斑 / 1.5–3 年
 *      全黑 Spec §5 Inferred 记档为方向依据〕）；色端点全部
 *      NIGRA_PRESET_COLOR_ANCHORS 单源 import；
 *   ② **双卡路由 = default 常态混龄 ∥ mature 成熟紫黑相**（任务书位 2——两态
 *      证据成立 Spec §6 Verified；**culm 随卡分叉 = ageT 分布重映射**〔零几何
 *      差分纯材质路由，D44 #3 不破——几何/深度跨卡恒等〕：mature =
 *      mix(0.58, 1.0, ageT) 压分布至紫黑主导段〔∈ S4 段 ≈ 79% + S3 转色尾
 *      ≈ 21%——「以紫黑为主」直句谱〕；与 moso powder 卡方向差异记档：幼相
 *      特化〔白粉色层〕∥ 成熟相特化〔ageT 重映射〕——物种观秆价值位差异）；
 *   ③ **幼竿白粉 = ageT 低段属性**（位 3——FRPS「幼竿绿色、密被细柔毛及白粉」
 *      Verified 但非观秆主位 → **不建 preset 色层路由**（moso powder 型色层
 *      本物种两卡不消费），乘性微提亮 pow(1−ageT, 3)×0.55 弱档 + 粉面微糙）；
 *   ④ **转色斑相 S2 点斑 → S3 密斑**（Spec §5 S2「稀疏点状紫黑小斑随机散布于
 *      节间」/ S3「密集暗斑融合趋势」[4]——ageT 谱承载非器官建模〔任务书
 *      Step 1 记档〕；High only 近景观秆身份承重档〔Spec §7「转变期斑块纹理」〕；
 *      1× vnoise 斑块场 + 密度随 ageT 稀疏→密 + per-culm 相位偏移；
 *   ⑤ **受光灰紫 ∥ 背光黑紫光照 ramp**（Spec §5 Verified 定性谱：「受光面
 *      灰紫–灰褐暖调泛蜡光、背光面纯黑–黑紫」+ 采样带亮部 B≥R,G [4]——
 *      乘性基色 ramp〔vNormal × directionalLights[0]〕，High/Mid 注入 /
 *      Low 去〔远距双色 ramp 不可辨——Low 去透射同则〕）；
 *   ⑥ **蜡质半哑光缎面**（Spec §5 Verified「蜡质/半哑光缎面微光，无镜面高光」
 *      → roughness 0.50〔vs moso 0.42 竹皮光洁档——半哑光链位记档；camphor
 *      0.50 革质亮带同值独立记档〕）；秆面微变 ±2% 弱档（蜡质均匀沉积读向
 *      vs moso ±2.5%）；
 *   ⑦ **两道节环等强近对称**（Spec §4 Verified「竿环与箨环均隆起、且竿环高于
 *      箨环或两环等高」——毛竹秆环低于箨环 = 近景差分轴；环带 0.12/0.11
 *      近对称 vs moso 0.14/0.08 主从；**节部弱节律差方向 Unknown**〔Spec §5
 *      存在 Verified / 方向证据分歧〕→ 幅度假定采用暗环方向〔[4] 论文图判读
 *      侧〕记档归位 3；几何面 collar 强度 nodeRidgeScale 0.7 承载归 3a）；
 *   ⑧ **叶簇卡 = 3 叶谱**（Spec §4 Verified「末级小枝具 2 或 3 叶」——上限收紧
 *      vs moso 2–4〔近缘差分④〕：主叶恒在 + 左右叶各 88%〔两门近反相 ⇒ 不同时
 *      缺席——在场叶数结构性 ∈ [2,3] 直句谱〕，无第四叶分支）；**单叶 aspect
 *      5.8–8.3**（Spec §2「7–10 × 约 1.2cm、质薄」换算 Inferred——宽 1.2cm 上带
 *      → aspect 下限低于 moso 6.9–8.5）；叶色 = leafUpper #46753f 翠绿 ×
 *      leafLower #86a878（「绿叶、紫竿」高对比并置 = 本资产第一视觉特征
 *      Spec §5）；
 *   ⑨ **无浅纵沟**（moso 分枝侧浅纵沟 = moso Spec §7 近景特有特征；nigra Spec
 *      无沟槽记载 → absence 不编造——缺口候选②记档归族门横向复核）；
 *   ⑩ **树高锚 6.0 m 同源 + 密丛相位谱适配**（heightDomain [5.0, 2.0] 域中值
 *      直读；**悬臂摆幅 0.085 沿 moso 语义值不外推**〔位 7——幅度域无专项来源；
 *      秆细偏柔读向由几何 tipDroop 静态弯垂带上移承载〕；空间波波长收至
 *      ~4.2 m〔moso 7.5 m 对秆距 1.5–2 m；nigra 密集小丛秆距 0.35–0.45 m /
 *      丛径 1.6 m——波长收保丛内秆间相位互异可读〕；沿秆相位滞后梯度按归一
 *      秆高等比〔0.14 → 0.29167 rad/m——全秆滞后恒量 1.75 rad 悬臂模态沿归一
 *      秆高分布语义；细颤沿秆位置波同则 1.9 → 3.95833〕——相位谱归一非幅度
 *      外推记档）；干基暗化带 0.15–0.60 m（6 m 锚等比）；秆域透射 0.04（<
 *      moso 0.06——紫黑花色苷高吸收「背光面纯黑」读向，值域链下移记档）。
 *
 * 【与几何侧（3a 并行派遣中）的冻结接口对账（F1–F5；本文件 = 3b 侧实现）】
 *   - **F5 工厂签名冻结（与 3a 派遣简报一致）**：`createNigraMaterials(profile:
 *     BambooShapeProfile, level: number | string, preset: NigraCardPresetId)` →
 *     材质组 `NigraMaterialsBundle { culm; canopy; canopyDepth }`（件名 = 3a
 *     入口 asset_bamboo_nigra 消费名〔组序 [秆, 卡] 对位——moso F5 同构〕；
 *     culm = 秆组 MeshStandardMaterial / canopy = 卡组 MeshStandardMaterial /
 *     canopyDepth = mesh 级 customDepthMaterial 双域路由 MeshDepthMaterial）。
 *     内部三件分立工厂导出（createNigraCulmMaterial / createNigraLeafCardMaterial
 *     / createNigraCardDepthMaterial）。每次调用全部 new（D17 所有权随调用移交）。
 *     level 宽型收（number | string——'canopy' = 非构建档最近配方 low，未知值
 *     含数字一律回退 high）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——六消费值（culmYoung
 *     0x6b774c / culmStageS2 0x727152 / culmStageS3 0x615141 / culmOld
 *     0x574f53 / leafUpper 0x46753f / leafLower 0x86a878）全部 import
 *     NIGRA_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown/crownMature 两键归 3c CROWN_PRESETS 双行消费（本文件零 GLSL
 *     消费不导入——moso crown/crownPowder 同构）。
 *   - **F2 uv v 域（对账完成——3a 会话内并行落地实测零偏离）**：秆管域
 *     [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——本地
 *     常量 NIGRA_UV_DOMAIN_GATE = 1.5 与卡域窗口 0.97 沿竹族家族契约值
 *     （moso F2 冻结）；nigraGeometry 落地导出 NIGRA_UV_DOMAIN_THRESHOLD 1.5 /
 *     NIGRA_CARD_V_DOMAINS culm {0, 0.97} ∥ cluster {2.0, 2.97} 与本侧逐位一致
 *     （材质测试已补两侧双锁——几何侧域值漂移即红）。
 *   - **F3 attribute 契约（Step 2 模块头设计②③冻结）**：**aSeed + aBend +
 *     aLeafRand 三 attribute 并存**（零新增 attribute 名——miscanthus:442-444
 *     全族先例）：aSeed = 实例级个体相位（池注入；普通 Mesh 缺省 0 → 常数相位
 *     安全）；aBend = 3a 烘焙逐顶点风动权重（管组 = (归一弧长)² 悬臂模态 /
 *     卡组 = 挂点节弧长位 hw——模态权重已烘焙，材质直乘不复合平方防过阻尼）；
 *     **aLeafRand = 3a 烘焙统计宿主**（管组 = per-culm 龄相参数 ageT 常值
 *     〔posHash × culmAgeMix 谱宽已含——Step 2 模块头设计②「驱动 3b 秆色
 *     S1–S4 谱与 mature 卡重映射」的几何承载位，材质零重算零 uniform〕/
 *     卡组 = per-card posHash jitter——设计③「卡色统计 jitter」）；卡 jitter =
 *     (aSeed + aLeafRand) GLSL hash（实例互异 × 卡间互异——moso 同构）；
 *     per-culm 龄相 = ageT varying 直读（vNigraAgeT = aLeafRand）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 与 preset 唯一（culm
 *     6 键 = level×preset / leafCard 3 键 / depth 3 键——全 12 键互异；
 *     leafCard/depth 不随 preset 分叉 = 双卡共享程序的结构性保证）。
 *   - **风动树高锚同源（红线——conifer #8 同源口径，双向断言）**：
 *     NIGRA_TREE_HEIGHT = NIGRA_SLOT0_PROFILE.heightDomain 域中值直读
 *     （[5.0, 2.0] → **6.0 m**——「heightDomain 主秆涌现值同源 import 禁另设
 *     锚常数」；锚同步轮直读涌现值，3c Stage 实测后偏差 >2% 归校准轮同步回调；
 *     摆幅/频率为绝对物理量不随锚联动——位 7「幅度域无专项来源沿 moso 语义
 *     值不外推」）。
 *   - 结构计数/身份类 profile 字段（nodeCount 36 / internode 全组 / 卡宽长比
 *     域中值 / branchStart 域）槽间恒等 → 字面量注入合法；槽差异连续字段
 *     （culmAgeMix 等）已由几何烘焙进 attribute，材质 program 字面量零槽依赖。
 *
 * 【竹叶 SDF——披针簇生聚合卡（族内第二例：3 叶谱收紧）】
 *   卡结构沿 moso 全套（簇生点近卡基放射 + 披针单叶轮廓 + 叶内弧〔High〕+
 *   叶域门 mix 形式红线 + 导数感知亚像素退化门 + Low 团剪影），本资产差异：
 *   ① 叶并集 = **3 叶循环**（主叶恒在 90° ±14° / 左 148° / 右 32° 各 88%
 *      存在——两门近反相 ⇒ 在场叶数结构性 ∈ [2,3]＝Spec「末级小枝具 2 或 3
 *      叶」直句谱〔Verified [1][2〕；无第四叶分支〔moso High 4 叶谱不复制〕；
 *      Mid = 3 叶简版去叶内弧（程序瘦身——亚像素门在消费距已把两版同收敛为
 *      团）；Low = 单团簇剪影）；
 *   ② **单叶 aspect 5.8–8.3**（Spec §2 换算 Inferred——叶 7–10 × 约 1.2cm，
 *      宽 1.2cm 上带 → 更宽的披针叶；最大全宽 = L/A → 单叶 aspect 恒带内
 *      〔测试 JS 镜像锁〕）；亚像素门叶全宽输入 0.045 u 单位（L/A 中值换算
 *      ——较 moso 0.062 宽，同屏更多 px 门更早开）；
 *   ③ 叶色面：**两面色**（「叶翠绿–中绿」+ 上面深/下面淡〔沿族先例结构；
 *      leafUpper #46753f (70,117,63) G−R=47 翠绿主相 / leafLower #86a878
 *      提亮一档〕）+ 逐叶变奏 ≤6%（常绿竹叶色层次——换叶期波动无专项来源
 *      弱承证〔Spec §5 Inferred〕变奏带不扩记档）+ 背面微糙 +0.05。
 *
 * 【秆材质——四点谱龄相 + mature 重映射 + 斑相 + 双环 + ramp】
 *   - **节相位反解**（材质承载节感的机制核——moso 同构）：v = 沿秆归一弧长
 *     → 节号 n(t) = nodeCount·φ(t)/Φ_total——internode 曲线组（base 0.18 /
 *     mid 1.75 / tip 0.50 / peak 0.55——**nigraShapeProfile internode 全组
 *     同值零偏离**〔同属通性外推 Spec §2〕）分段线性近似的 ln 积分；
 *     n(1) = 36 恒等（A5 归一不变量的材质侧镜像——nodeCount 36 = profile
 *     直读〔Spec §2 Unknown 工程反推，不冒充现实锚〕）；
 *   - **节环带**：High = 两道环近对称（箨环 ring1 0.12 + 秆环 ring2 0.11 偏移
 *     0.062——竿环≥箨环 Verified〔差异⑦〕；中距合并为单节读向）+ 枝盘段强/
 *     裸秆段弱门控（枝下高域中值 0.60 过渡带 ±0.07——branchStart [0.55, 0.65]
 *     直读；门控机制沿 moso 家族共性，幅度记档沿承）；环宽 fwidth AA 化；
 *     Mid = 单环（ring2 随档去）；Low = 去环（远距节律归几何秆列 + 龄相混色）；
 *   - **节间微色调**：逐节间 hash 微色 ±2.5%（floor(n) 阶梯 × per-culm ageT
 *     hash——节间内恒定、节位跳变被环带掩盖）；
 *   - **per-culm 龄相四点谱（ageT 直读单源）**：vNigraAgeT = 管组 aLeafRand
 *     = 3a 烘焙 per-culm 龄相参数（Step 2 设计②单源——posHash × culmAgeMix
 *     谱宽已含，材质零重算零 uniform；default 直读 / mature 重映射见②）；
 *   - **斑相**（High only）：1× vnoise 斑块场（uv 周向 7 × 纵向 20 格——
 *     节间尺度粒度）+ per-culm 相位偏移（vNigraAgeT hash 域）+ 密度随 ageT
 *     稀疏→密（S2 ≈4% 点斑 → S3 ≈35% 密斑）+ 斑相窗 smoothstep（S1 无斑 /
 *     S4 均一紫黑 → 窗归零）；斑色乘性压暗偏紫 vec3(0.55, 0.50, 0.60)
 *     （「点状紫黑小斑 / 密集暗斑」[4]）；
 *   - **光照 ramp**（High/Mid）：nigLit = N·L → 乘性 mix(背光 vec3(0.80,
 *     0.74, 0.86) 黑紫加深, 受光 vec3(1.12, 1.08, 1.18) 灰紫泛蜡光提亮)——
 *     PBR 光照之上基色色相读向（不破坏明暗动态范围）；Low 去；
 *   - **干基弱暗化**（High）：枝下裸秆近地段 ×0.93 低调——0.15–0.60 m 带
 *     （6 m 锚等比 moso 0.30–1.20）；
 *   - 秆面微变（High 1× vnoise ±2%——蜡质均匀沉积弱档）；roughness 0.50
 *     蜡质半哑光缎面档（+ 白粉低段微糙 0.08 + 环带微糙 0.06）。
 *
 * 【风动两尺度（位 7——沿承 moso 裁定 9 全套）】aBend = 3a 烘焙悬臂/卡位
 *   权重（风致分量）+ aSeed = 实例相位 + aLeafRand = 卡 jitter / 管组 ageT；
 *   静止弯垂 = 几何侧 tipDroop 域（0.48–0.66 偏柔承载，语义域不混置，材质
 *   零静态弯项）；本风动域 = **纯风致零均值摆**：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.085 m 顶（沿
 *     moso 语义值不外推）× aBend × nigGate 梢段响应集中门控
 *     （smoothstep(0.05, 0.85, h/6.0m 锚)；**相位 = 实例 aSeed hash + 秆间
 *     空间波（波长 ~4.2 m——x 1.24 / z 0.82，密丛秆距 0.35–0.45 m 适配，
 *     丛径 1.6 m 内秆间互异可读）+ 沿秆相位滞后 0.29167 rad/m（= 0.14 ×
 *     12.5/6.0 归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）**；
 *   - 尺度② 叶簇高频细颤：19–25 rad/s（per-card hash 变奏）× ≤5 mm ×aBend
 *     卡位权重；相位 = aSeed hash + 沿位置波 3.95833 rad/m（= 1.9 × 12.5/6.0
 *     归一秆高同则）；
 *   - 树高锚 6.0 m 同源（×0.16667——NIGRA_TREE_HEIGHT 倒数 toFixed(5)；
 *     双向断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域中值）；uTime
 *     契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同引用）；三档
 *     两卡风动 GLSL 逐字同源不动。
 *
 * 【透射——叶域 0.30 草质带同值档 + 秆域实心低透 0.04】
 *   - 叶域 0.30（「质薄」[1][2] Verified——moso 薄纸质同句位，草质带
 *     iris/hem/moso 同值档；叶小光路短保守不越 hosta 薄大叶位）；透射色
 *     黄绿 (0.46, 0.84, 0.32)（叶绿体透光通用——moso 同值档记档）；
 *   - 秆域 0.04 实心低透（< moso 0.06——紫黑花色苷高吸收〔Spec §5 色素
 *     沉积表皮下 1–4 层〕「背光面纯黑」读向，值域链下移记档；透光色暗紫
 *     (0.30, 0.26, 0.34)）；
 *   - Low 档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（nigraLeafSdfSource
 *     生成器同串注入）；深度 jitter = NIGRA_CARD_JIT_EXPR 共享表达式（与
 *     表面 NIGRA_WIND 逐字同串——影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF（单域守卫——管组
 *     aLeafRand = ageT ∈ (0,1) 非 0 恒等 ⇒ 族 rand 守卫模式结构性不可用
 *     〔moso 缺口候选①族内沿承〕，v 域隔离 = 唯一防线）；
 *   - **不随 preset 分叉**（mature = ageT 重映射纯色层——叶 SDF alpha 跨
 *     preset 逐字恒同 + 秆实心 = 深度色无关的结构性保证；Runtime 跨卡共享
 *     一份）；风动不进 depth pass（静态影取舍已裁定）；深度片元不挂噪声库；
 *     档位匹配：Mid/Low = 各自档 SDF。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 6 键 = level × preset /
 *   leafCard 3 键 / depth 3 键——全 12 键互异）】
 *   - culm High：四点谱 + mature/default 路由 + 幼粉低段 + 斑相 + 双环 +
 *     节间微色 + ramp + 微变 + 干基暗化（噪声库注入）；Mid：四点谱 + 路由 +
 *     幼粉 + 单环 + 节间微色 + ramp（去斑相/ring2/微变/暗化/噪声库——中距
 *     身份 = 龄相三色混置 + 节间分段）；Low：龄相谱 + 幼粉 only（远距「整体
 *     绿-转色-紫黑混合调」——去环带去节间色零噪声零库去 ramp 去透射）；
 *     preset 双卡全档在位（ageT 路由差跨档恒定）。
 *   - leafCard High：3 叶全形 + 弧 + 两面色 + 逐叶变奏 + 叶团 + 透射（噪声
 *     库注入）；Mid：3 叶简版（去弧）+ 两面色 + 变奏 + 透射（去叶团去库）；
 *     Low：团剪影 + 两面色 + 变奏（去透射去库——片元零噪声先天成立）。
 *   - depth：档内同步（High 3 叶 / Mid 3 叶简 / Low 团）。
 *   - customProgramCacheKey：'nigra:culm'[:level][:preset] / 'nigra:leaf'
 *     [:level] / 'nigra:leaf-depth'[:level]（12 键全异；culm/leafCard 经
 *     applyTreeFadeDither 追加 '+dither'，depth 裸——T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 3 叶并集 SDF（每叶旋转 dot ×2 + sin·pow ×3 + hash
 *      sin ≈2×/叶 → 6× + 亚像素门 fwidth ×3 ≈1× + 两面色/变奏/shade ≈1.5×
 *      ≈ **8.5×**（moso 10.5× 的 3 叶瘦身版）；Mid ≈6× / Low ≈3×；
 *   - culm High 片元 = 节相位反解 ≈2× + 环带/门控 ≈1× + 四点谱分支 lerp
 *      ≈1× + 斑相 1× vnoise = 3× + ramp ≈0.5× + 微变 1× vnoise = 3× ≈
 *      **10.5×**（四点谱 + 斑相 + ramp 较 moso 7× 增——观秆身份承重位预算
 *      内记档）；Mid ≈4.5×（去斑相/微变/ramp 减） / Low ≈2×；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **7.5×**（秆域实心早退），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（族内沿承 moso ①——管组 aLeafRand = ageT ∈ (0,1) 非 0
 *      ⇒ 族 rand 守卫模式不可用；v 域隔离 = 3a uv 契约唯一防线）；
 *   ② 无浅纵沟（nigra Spec 无分枝侧沟槽记载——moso §7 特有特征不复制；
 *      刚竹属分枝侧沟属级通性若族门横向复核认定适用，归增补轮）；
 *   ③ S1–S4 分段节点等距假定（谱参数 1/3 等分——物理时序带〔0.5–1 年始斑
 *      / 1.5–3 年全黑〕的精确映射无来源；观秆读向由四色端点 + 斑窗承载，
 *      节点相位微调归族门横向复核）；
 *   ④ 树高锚 6.0 m（slot-0 域中值）为锚点形态锚——逐槽体量域差异
 *      （4.8–7.2 m）下摆幅归一近似 ±20%（绝对摆幅物理量语义——远距观感
 *      无辨；锚同步轮口径同先例）；
 *   ⑤ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（moso ③ 同型家族缺口）；
 *   ⑥ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——moso ⑥ 同型族内
 *      已接受先例。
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
import { NIGRA_PRESET_COLOR_ANCHORS, NIGRA_SLOT0_PROFILE, type NigraCardPresetId } from './nigraShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`nigra 材质注入点缺失: ${target}`);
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
function normalizeNigraLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/** preset 宽防御路由（缺省/未知 id → default——D44 默认卡零变化口径） */
function normalizeNigraPreset(preset?: NigraCardPresetId | string): NigraCardPresetId {
  return preset === 'mature' ? 'mature' : 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = nigraShapeProfile）──────────────

/** **F2 uv v 域判别阈值（本地常量 1.5——沿竹族家族契约值〔moso F2 冻结〕；
 *  nigraGeometry 3a 并行落地后由主代理合并对账两侧同值，本文件单侧记档）**：
 *  v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 / v ≥ 1.5 = 叶簇卡域 [2.0, 2.97]
 *  ⊂ [2,3) SDF。 */
const NIGRA_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿沿族惯例；卡域家族契约值） */
const NIGRA_CARD_V_SPAN = 0.97;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.2, 1.7] 中值 1.45
 * 倒数 = 0.68966（纵长披垂卡——族校准终值带零偏离；长 = 1 归一帧下
 * x = s/0.68966，卡半宽 0.7242 长度单位）。 */
const NIGRA_CARD_WL = 1 / (NIGRA_SLOT0_PROFILE.leafCardAspectMin + NIGRA_SLOT0_PROFILE.leafCardAspectSpan / 2);

/** 单叶长宽比带（Spec §2「7–10 × 约 1.2cm」换算 Inferred ≈5.8–8.3——SDF 内
 * 单叶轮廓锚：逐叶 A_i = mix(5.8, 8.3, jitter) 带内变化；最大全宽 = L/A →
 * 单叶 aspect 恒带内〔测试锁〕；宽 1.2cm 上带 → 下限低于 moso 6.9） */
const NIGRA_LEAF_ASP_LO = 5.8;
const NIGRA_LEAF_ASP_HI = 8.3;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [5.0, 2.0] 域中值直读 = **6.0 m**（「heightDomain
 * 主秆涌现值同源 import 禁另设锚常数」——锚同步轮直读涌现值，3c 实测后
 * 偏差 >2% 归校准轮同步回调；摆幅/频率绝对物理量不随锚联动）。
 */
export const NIGRA_TREE_HEIGHT = NIGRA_SLOT0_PROFILE.heightDomain[0] + NIGRA_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（0.16667——注入 GLSL 字面量；toFixed(5) 家族精度口径） */
const NIGRA_WIND_H_SCALE = (1.0 / NIGRA_TREE_HEIGHT).toFixed(5);

/** 枝下高域中值（profile branchStart 域 [0.55, 0.65] 直读 = 0.60——秆节环
 * 枝盘段强门控位 + 叶卡 shade 冠带参考；工程定档〔Spec §3 数值 Unknown——
 * 定性读向「裸秆段存在、叶幕集中上半段」映射〕；槽间恒等） */
const NIGRA_BRANCH_MID = NIGRA_SLOT0_PROFILE.branchStartMin + NIGRA_SLOT0_PROFILE.branchStartSpan / 2;

/**
 * 沿秆相位滞后梯度（rad/m）：moso 0.14 × (12.5/6.0) = 0.29167——**归一秆高
 * 全滞后恒量 1.75 rad**（悬臂弹性波模态沿归一秆高分布语义——相位谱随锚
 * 归一，非幅度外推〔位 7 幅度域沿 moso 语义值〕）；细颤沿秆位置波同则
 * 1.9 × (12.5/6.0) = 3.95833 rad/m。
 */
const NIGRA_CANE_LAG = 0.14 * (12.5 / NIGRA_TREE_HEIGHT);
const NIGRA_FLUT_POS_WAVE = 1.9 * (12.5 / NIGRA_TREE_HEIGHT);

// ── 色锚单源（F1 冻结——NIGRA_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown/crownMature 归 3c 本文件零消费）──────────────────────

/** 幼秆绿 #6b774c（culmYoung——S1 绿秆期谱幼端锚 + 秆材质构造色记账位） */
export const NIGRA_CULM_YOUNG_COLOR = NIGRA_PRESET_COLOR_ANCHORS.culmYoung;
/** 转色初期黄绿 #727152（culmStageS2——S2 初斑期分段端：底色相承载，点斑纹理归 SDF/着色内部） */
export const NIGRA_CULM_STAGE_S2_COLOR = NIGRA_PRESET_COLOR_ANCHORS.culmStageS2;
/** 转色密斑棕褐 #615141（culmStageS3——S3 密斑期分段端：底色相承载，密斑纹理归着色内部） */
export const NIGRA_CULM_STAGE_S3_COLOR = NIGRA_PRESET_COLOR_ANCHORS.culmStageS3;
/** 成熟紫黑 #574f53（culmOld——S4 紫黑期谱老端锚 + mature 卡 ageT 重映射的紫黑主导端） */
export const NIGRA_CULM_OLD_COLOR = NIGRA_PRESET_COLOR_ANCHORS.culmOld;
/** 叶上面翠绿 #46753f（leafUpper——近轴面色；「绿叶、紫竿」高对比并置第一视觉特征） */
export const NIGRA_LEAF_UPPER_COLOR = NIGRA_PRESET_COLOR_ANCHORS.leafUpper;
/** 叶下面淡绿 #86a878（leafLower——离轴面色，上面提亮一档） */
export const NIGRA_LEAF_LOWER_COLOR = NIGRA_PRESET_COLOR_ANCHORS.leafLower;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(NIGRA_CULM_YOUNG_COLOR);
const culmS2Linear = new THREE.Color(NIGRA_CULM_STAGE_S2_COLOR);
const culmS3Linear = new THREE.Color(NIGRA_CULM_STAGE_S3_COLOR);
const culmOldLinear = new THREE.Color(NIGRA_CULM_OLD_COLOR);
const leafUpperLinear = new THREE.Color(NIGRA_LEAF_UPPER_COLOR);
const leafLowerLinear = new THREE.Color(NIGRA_LEAF_LOWER_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存；aSeed = 池注入
 *  实例相位 / aBend + aLeafRand = 3a 烘焙〔管组 aLeafRand = per-culm ageT /
 *  卡组 = per-card posHash——Step 2 模块头设计②③〕） */
const NIGRA_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vNigraJit; // 卡 jitter（per-card hash——SDF 姿态/透射变奏连续消费源）
varying float vNigraAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 龄相 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 NIGRA_WIND 与深度材质顶点逐字同式
 * ——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash；卡内全顶点同值 →
 * 插值恒定无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。hash
 * 常数 89.717/5.3 与先例相位流（nandina 94.317 / juniperus 88.523 / misc
 * 67.417 / moso 93.713）去相关。
 */
const NIGRA_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 89.717 + 5.3) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（位 7——沿承 moso 裁定 9）**——①秆级低频大挠度悬臂
 * （aBend = 3a 烘焙模态权重 × nigGate 梢段响应集中 smoothstep 门控——烘焙
 * 已含模态，材质不复合平方防过阻尼；静止弯垂归几何侧 tipDroop 偏柔带，
 * 本域纯风致零均值摆）+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash
 * 频率）。实例 hash 常数 107.317/6.3（moso 103.717/5.1 去相关）；树高锚
 * **6.0 m 同源**（×${NIGRA_WIND_H_SCALE}——profile slot-0 heightDomain 域
 * 中值直读）；**空间波波长 ~4.2 m**（x 1.24 / z 0.82——密集小丛秆距
 * 0.35–0.45 m / 丛径 1.6 m 适配〔moso 0.71/0.47 波长 7.5 m 对秆距 1.5–2 m〕
 * ——丛内秆间相位互异可读）；沿秆滞后 ${NIGRA_CANE_LAG} rad/m（= 0.14 ×
 * 12.5/6.0 归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）。
 */
const NIGRA_WIND = /* glsl */ `
// nigra wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float nigPhase = fract(sin(aSeed * 107.317 + 6.3) * 43758.5453);
float nigH = clamp(position.y * ${NIGRA_WIND_H_SCALE}, 0.0, 1.0); // /6.0m 同源锚（slot-0 heightDomain [5.0, 2.0] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float nigGate = smoothstep(0.05, 0.85, nigH); // 梢段响应集中门控（位 7——上段权重；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float nigJitV = ${NIGRA_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（0.31Hz × 幅 0.085m 顶——沿族先例语义值不外推〔位 7：幅度域无专项来源；秆细偏柔读向由几何侧静态弯垂带上移承载〕）
// 相位 = 实例个体 + 秆间空间波（波长 ~4.2m——密集小丛秆距 0.35-0.45m 适配，丛径 1.6m 内秆间互异可读）+ 沿秆滞后 0.29167 rad/m（= 0.14×12.5/6.0 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波）
float nigCanePh = nigPhase * 6.28318 + position.x * 1.24 + position.z * 0.82 + position.y * ${fmt(NIGRA_CANE_LAG)};
float nigCane = aBend * nigGate * 0.085 * sin(uTime * 1.95 + nigCanePh); // 大挠度悬臂档（静止弯垂归几何侧零均值纯摆）
// 尺度② 叶簇高频细颤（轻小披针叶簇——19-25 rad/s 高频端 × ≤5mm）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float nigFlutW = 19.0 + 6.0 * nigJitV;
float nigFlutter = aBend * 0.005 * sin(uTime * nigFlutW + nigPhase * 6.28318 + position.y * ${fmt(NIGRA_FLUT_POS_WAVE)});
transformed.xz += vec2(0.894, 0.447) * (nigCane + nigFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(nigCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * nigFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vNigraJit = nigJitV;
vNigraAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元 S1-S4 谱直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（披针簇生聚合卡——族内第二例 3 叶谱收紧：主叶恒在
 * + 左右叶各 88%〔两门近反相 ⇒ 在场叶数结构性 ∈ [2,3]＝Spec「末级小枝具
 * 2 或 3 叶」Verified 直句〕，无第四叶分支）：卡域 v∈[2,3) 归一
 * t = (v−2)/0.97 ∈ [0,1] 卡基〔挂点侧〕→ 卡尖，u = 卡内横向 s = u−0.5 卡心
 * 居中；逐卡 jitter 源 = vNigraJit per-card hash：簇生点近卡基放射 + 单叶
 * 披针轮廓（aspect 5.8–8.3 换算锚带内逐叶变化 + 先端长渐尖 + 最宽 ≈0.46
 * 中偏基）+ 叶内弧（High）+ **叶域门 mix 形式（域外恒 −1——乘法 step 域外
 * 零化 = 整卡实心板缺陷，结构性红线）**+ **导数感知亚像素退化门**（近景
 * ≥2px 原值 / 中距亚像素 → 胶囊簇团收敛 + AA 导数化 + 剪影厚度保持）。
 * 档位：High = 3 叶全形（弧）/ Mid = 3 叶简版（**去叶内弧——程序瘦身**）/
 * Low = 单团簇剪影。全 ALU 零 facVnoise（深度同源红线）；fwidth = WebGL2
 * 内建；out 通道无条件覆写（X4000 口径）。
 */
function nigraLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const curveTerm = isHigh
    ? '    float nigCurve = 0.28 * sin(nigJit * 5.1 + float(nigI) * 1.7); nigAcross += nigCurve * nigTl * nigTl; // 叶内弧（披垂微弯——High only）\n'
    : '';
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float nigSolid(float nigA0, float nigRead0) {
  return mix(clamp((nigA0 + (1.0 - nigRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), nigA0, nigRead0);
}
float nigraLeafAlpha(vec2 nigUv, float nigJit, out float nigLh, out float nigIn) {
  nigLh = 0.0; nigIn = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float nigS = nigUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float nigT = clamp((nigUv.y - 2.0) / ${fmt(NIGRA_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float nigX = nigS / ${fmt(NIGRA_CARD_WL)}; // 长度单位折算（宽/长 0.68966——纵长披垂卡；卡半宽 0.7242）
  float nigEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.045 u 单位 / |grad(u)|
  //（单叶全宽 = L/A 中值换算 ≈0.043-0.052——nigra 叶宽 1.2cm 上带较族先例输入宽，同屏更多 px 门更早开）。
  // 门带 (0.9, 2.0)：近景 >=2px 原值逐位不动（细线叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ nigSolid（H3b）。
  float nigLeafPx = 0.045 / max(fwidth(nigUv.x), 1e-4);
  float nigRead = smoothstep(0.9, 2.0, nigLeafPx);
  // 簇生点（末级小枝顶端——叶簇集生一点；近卡基 + jitter 微移）
  vec2 nigNode = vec2((nigJit - 0.5) * 0.10, 0.16 + 0.05 * sin(nigJit * 5.3 + 1.1));
  // 叶并集（3 叶——主叶恒在 / 左右各 88%（两门近反相 ⇒ 在场叶数 ∈ [2,3]——Spec「末级小枝具 2 或 3 叶」直句谱，无第四叶分支）；姿态 jitter = nigJit per-card hash）
  float nigBest = -1.0;
  for (int nigI = 0; nigI < 3; nigI++) {
    float nigSel = float(nigI);
    // 姿态角（卡基放射扇：主叶 90 度 ±14 / 左 148 / 右 32 ±13 度——族同构放射骨架）
    float nigPh = 1.5708 + (nigJit - 0.5) * 0.50;
    float nigLen = 0.30 + 0.06 * sin(nigJit * 6.28318 + 1.30);
    float nigEx = 1.0;
    if (nigSel > 0.5 && nigSel < 1.5) { nigPh = 2.5830 + (0.5 - nigJit) * 0.44; nigLen = 0.25 + 0.05 * sin(nigJit * 6.28318 + 3.70); nigEx = step(0.12, 0.5 + 0.5 * sin(nigJit * 12.90 + 2.60)); } // 左叶 88%
    else if (nigSel > 1.5 && nigSel < 2.5) { nigPh = 0.5585 + (nigJit - 0.5) * 0.44; nigLen = 0.25 + 0.05 * sin(nigJit * 6.28318 + 5.10); nigEx = step(0.12, 0.5 + 0.5 * sin(nigJit * 12.90 + 5.80)); } // 右叶 88%
    vec2 nigDir = vec2(cos(nigPh), sin(nigPh));
    vec2 nigQ = vec2(nigX, nigT) - nigNode;
    float nigAlong = dot(nigQ, nigDir);
    float nigAcross = dot(nigQ, vec2(-nigDir.y, nigDir.x));
    float nigTl = nigAlong / nigLen;
${curveTerm}    // 披针单叶轮廓（换算锚 aspect 5.8-8.3 带内逐叶——nigra 叶 7-10×约1.2cm 宽上带）：最宽 ~0.46 中偏基（pow(tl,0.92) 峰位基偏）+ 先端长渐尖（尖半指数 0.72 缓收）+ 窄基快展（基半指数 1.55）
    float nigAsp = mix(${fmt(NIGRA_LEAF_ASP_LO)}, ${fmt(NIGRA_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(nigJit * 6.28318 + nigSel * 2.399));
    float nigHw = nigLen / (2.0 * nigAsp) * pow(max(sin(3.14159 * pow(clamp(nigTl, 0.0, 1.0), 0.92)), 0.0), mix(1.55, 0.72, smoothstep(0.0, 0.55, nigTl)));
    nigHw = mix(nigHw, 0.055, (1.0 - nigRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距簇状披垂面」）
    float nigInL = step(0.0, nigTl) * step(nigTl, 1.0) * nigEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float nigE = mix(-1.0, nigHw - abs(nigAcross), nigInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    nigEdge = max(nigEdge, nigE);
    if (nigE > nigBest) { // 最近叶归属（变奏色层消费——叶级 hue/luma 源）
      nigBest = nigE;
      nigLh = 0.5 + 0.5 * sin(nigJit * 6.28318 + nigSel * 2.399 + 0.7);
      nigIn = nigInL;
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float nigAa = max(0.012, fwidth(nigEdge) * (1.0 - nigRead));
  return nigSolid(clamp(nigEdge / nigAa + 0.5, 0.0, 1.0), nigRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距披垂簇块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only）
  float nigE = 1.0 - length(vec2(nigX / 0.50, (nigT - 0.46) / 0.44));
  float nigDip = 0.22 * exp(-dot(vec2(nigX / 0.16, (nigT - 0.18) / 0.14), vec2(nigX / 0.16, (nigT - 0.18) / 0.14)));
  nigE -= nigDip; // 簇生点侧微缺（卡基附着端收口）
  nigIn = step(0.0, nigE);
  nigLh = nigJit;
  return clamp(nigE / max(0.02, fwidth(nigE)) + 0.5, 0.0, 1.0);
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
 * 分叉**（mature = ageT 重映射纯色层——SDF alpha 跨 preset 逐字恒同的
 * 结构性保证）。
 */
const NIGRA_DEPTH_ALPHA = /* glsl */ `
float nigraDepthAlpha(vec2 nigUv, float nigJit) {
  float nigD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (nigUv.y >= ${fmt(NIGRA_UV_DOMAIN_GATE)}) {
    float nigDLh = 0.0; float nigDIn = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读）
    nigD = nigraLeafAlpha(nigUv, nigJit, nigDLh, nigDIn);
  }
  return nigD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长）→ 节号 n(t) = nodeCount·φ(t)/Φ——
 * internode 曲线组（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——
 * **nigraShapeProfile internode 全组同属通性外推零偏离〔Spec §2 引用
 * moso §2 锚〕**，profile 身份组直读字面量注入，槽间恒等合法）分段线性
 * 近似的 ln 解析积分（「基密-中长-梢短」→ 节距 v 域非均匀 → 节号非线性
 * 单调）；n(1) = 36 恒等（A5 归一不变量材质侧镜像——nodeCount 36 = 中部
 * 节间 25–30cm Verified 反推〔Spec §2 Unknown 工程定档不冒充现实锚〕——
 * 测试 JS 镜像锁）。
 */
const NIGRA_NODE_PHASE = /* glsl */ `
float nigraNodeNum(float nigT) {
  float nigA1 = ${fmt((NIGRA_SLOT0_PROFILE.internode.internodeMidRatio - NIGRA_SLOT0_PROFILE.internode.internodeBaseRatio) / NIGRA_SLOT0_PROFILE.internode.internodePeakPos)};
  float nigA2 = ${fmt((NIGRA_SLOT0_PROFILE.internode.internodeTipRatio - NIGRA_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - NIGRA_SLOT0_PROFILE.internode.internodePeakPos))};
  float nigP = ${fmt(NIGRA_SLOT0_PROFILE.internode.internodePeakPos)};
  float nigR0 = ${fmt(NIGRA_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float nigR1 = ${fmt(NIGRA_SLOT0_PROFILE.internode.internodeMidRatio)};
  float nigR2 = ${fmt(NIGRA_SLOT0_PROFILE.internode.internodeTipRatio)};
  float nigPhi1p = log((nigR0 + nigA1 * nigP) / nigR0) / nigA1;
  float nigPhiTot = nigPhi1p + (log(nigR2) - log(nigR1)) / nigA2;
  float nigPhi = nigT < nigP
    ? log((nigR0 + nigA1 * nigT) / nigR0) / nigA1
    : nigPhi1p + (log(nigR1 + nigA2 * (nigT - nigP)) - log(nigR1)) / nigA2;
  return ${NIGRA_SLOT0_PROFILE.nodeCount.toFixed(1)} * nigPhi / nigPhiTot; // n(1) = 36 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「叶翠绿–中绿」+ 上面深/下面淡〔沿族先例
 *  gl_FrontFacing 路由〕：正面 = 近轴 leafUpper 翠绿 / 背面 = 离轴 leafLower
 * 淡绿——「绿叶、紫竿」高对比并置的叶侧锚；色锚单源 import 绝对赋值） */
const NIGRA_LEAF_HEAD = /* glsl */ `
// nigra:leaf —— 披针簇生聚合卡 SDF 裁切 + 两面色基色（近轴翠绿 ↔ 离轴淡绿——gl_FrontFacing 双面路由；jitter 源 vNigraJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float nigLh; float nigIn;
float nigAlpha = nigraLeafAlpha(vUv, vNigraJit, nigLh, nigIn);
diffuseColor.a = nigAlpha;
nigCardAlpha = nigAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafUpperLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面（近轴）翠绿 / 下面（离轴）淡绿——Spec §5 Verified 定性 + 色锚表工程值）
`;

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——常绿竹叶色层次 + 明度 ±4%；换叶期波动无
 * 专项来源弱承证〔Spec §5 Inferred〕变奏带不扩记档；变奏源 = SDF 最近叶
 * 归属 hash——叶级独立变奏） */
const NIGRA_LEAF_VAR = /* glsl */ `
float nigHueT = 0.5 + 0.5 * sin(nigLh * 6.28318 + vNigraJit * 4.71);
vec3 nigHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), nigHueT); // 冷绿↔暖黄绿（常绿竹叶色微差层次——带不扩档）
float nigLuma = 0.96 + 0.08 * sin(nigLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.60 的冠带门：下段裸秆带冠下
 * 叶暗、冠带内亮度恢复；树高锚同源换算） */
const NIGRA_LEAF_SHADE = /* glsl */ `
float nigShade = clamp((vTreePos.y * ${NIGRA_WIND_H_SCALE} - ${fmt(NIGRA_BRANCH_MID)}) / 0.34, 0.0, 1.0); // 冠带门（枝下高域中值 0.60——叶幕集中上半段的冠带；带宽 0.34）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.42m 丛级簇聚；Mid/Low 去） */
const NIGRA_LEAF_CLUMP = /* glsl */ `
nigClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 2.4 + vec2(67.3, 43.9));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const NIGRA_LEAF_MUL_HIGH = /* glsl */ `
vec3 nigMul = nigHue * nigLuma * (0.82 + 0.18 * nigShade) * (0.95 + 0.10 * nigClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= nigMul;
`;
const NIGRA_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 nigMul = nigHue * nigLuma * (0.82 + 0.18 * nigShade);
diffuseColor.rgb *= nigMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight）。**0.30 草质带
 * 同值档**（「质薄」[1][2] Verified——moso 薄纸质同句位；值域链 nandina
 * 0.24 < zeph 0.26 < oph 0.28 < moso = iris = hem = **nigra** 0.30 < hosta
 * 0.32；叶小光路短保守不越位）+ 黄绿透光色（叶绿体透光通用——moso 同值
 * 档记档）+ jitter 变奏。 */
const NIGRA_LEAF_TRANSLUCENCY = /* glsl */ `
// nigra:leaf —— 背光透射（0.30 草质带同值档——薄质披针叶背光透亮读向；黄绿透光）
#if NUM_DIR_LIGHTS > 0
  float nigBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float nigTransVar = 0.60 + 0.40 * sin(vNigraJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(nigBackF, 3.0) * nigTransVar * nigCardAlpha * 0.30;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vNigraAgeT = 管组 aLeafRand ageT 直读
 *  透传；leafCard 片元用子集手写） */
const NIGRA_CULM_FRAG_DECLARE = /* glsl */ `
varying float vNigraAgeT;
varying vec3 vTreePos;
`;

/**
 * 龄相段（**preset 路由——双卡唯一差异位**）：default = **直读**（常态混龄相
 * ——per-culm ageT 抖动承载三色混置 Spec §6 Verified，沿 moso default 先例
 * 结构）；mature = **分布重映射** mix(0.58, 1.0, ageT)（成熟紫黑相——以
 * 紫黑为主：分布 ∈ [0.58, 1.0]，S4 段〔ageT ≥ 0.66667〕占 ≈79% + S3 转色
 * 尾 ≈21%——「成熟紫黑相（以紫黑为主）」直句谱；幼绿秆已在 default ageT
 * 低段承载故重映射不丢绿相覆盖；零几何差分 D44 #3 不破）。
 */
const nigraCulmAge = (preset: NigraCardPresetId): string => (preset === 'mature'
  ? /* glsl */ `
float nigAgeT = clamp(mix(0.58, 1.0, clamp(vNigraAgeT, 0.0, 1.0)), 0.0, 1.0); // mature 卡：ageT 分布重映射（紫黑主导段——位 2 色层路由零几何差分；重映射后 S3 斑窗尾段仍保留少量转色秆读向）
`
  : /* glsl */ `
float nigAgeT = clamp(vNigraAgeT, 0.0, 1.0); // default 卡：per-culm 龄相直读（3a 烘焙 ageT 单源——Step 2 设计②；缺省属性 0 = 幼端安全；常态混龄三色由 culmAgeMix 谱宽烘焙承载）
`);

/** 幼竿白粉权重段（两卡共用——ageT 低段属性非 preset 色层，位 3）：FRPS
 * 「幼竿绿色、密被细柔毛及白粉」Verified 弱档——pow(1−ageT, 3) 低段集中
 * （成熟秆白粉消退）；消费面 = 色乘性微提亮 + roughness 粉面微糙。 */
const NIGRA_CULM_POWDER_W = /* glsl */ `
float nigPowderW = pow(1.0 - nigAgeT, 3.0); // 幼竿白粉权重（ageT 低段属性——非 preset 路由；mature 卡 ageT ≥ 0.58 ⇒ ≤ 0.074 成熟相白粉近无）
`;

/**
 * 秆色合成·四点谱（S1–S4 分段插值——紫黑相身份承重主叙事）：绿 (107,119,76)
 * → 黄绿 (114,113,82) → 棕褐 (97,81,65) → 紫黑 (87,79,83)（PMC 同光源采样
 * [4] Inferred 工程锚——分段节点等距 1/3〔谱参数；时序带方向依据 Spec §5〕）
 * + 幼竿白粉乘性微提亮（柔毛白粉弱档——非色层路由）。
 */
const NIGRA_CULM_COLOR = /* glsl */ `
vec3 nigCulm;
if (nigAgeT < 0.33333) {
  nigCulm = mix(${v3(culmYoungLinear)}, ${v3(culmS2Linear)}, nigAgeT * 3.0); // S1 绿 → S2 黄绿（转色初期）
} else if (nigAgeT < 0.66667) {
  nigCulm = mix(${v3(culmS2Linear)}, ${v3(culmS3Linear)}, nigAgeT * 3.0 - 1.0); // S2 黄绿 → S3 棕褐（密斑期底色）
} else {
  nigCulm = mix(${v3(culmS3Linear)}, ${v3(culmOldLinear)}, clamp(nigAgeT * 3.0 - 2.0, 0.0, 1.0)); // S3 棕褐 → S4 紫黑（成熟紫黑期——B≥G 偏紫通道序）
}
nigCulm *= mix(vec3(1.0), vec3(1.10, 1.12, 1.08), nigPowderW * 0.55); // 幼竿白粉乘性微提亮（「密被细柔毛及白粉」弱档——ageT 低段属性〔位 3 不建独立色层〕）
`;

/**
 * 转色斑相段（High only——近景观秆身份承重档 Spec §7「转变期斑块纹理」）：
 * S2 稀疏点状紫黑小斑 → S3 密集暗斑融合（Spec §5 [4] 分期实拍读向——ageT
 * 谱承载非器官建模）；1× vnoise 斑块场（周向 7 × 纵向 20 格 = 节间尺度
 * 粒度〔节间 ≈29cm × 格 ≈15–30cm〕）+ per-culm 相位偏移（vNigraAgeT hash
 * 域——秆间斑位互异）+ 密度随 ageT 稀疏→密 + 斑相窗（S1 无斑 / S4 均一
 * 紫黑底 → 窗归零〔斑与底色同色不可辨〕）；斑色乘性压暗偏紫。
 */
const NIGRA_CULM_SPOTS = /* glsl */ `
float nigSpotWin = smoothstep(0.12, 0.30, nigAgeT) * (1.0 - smoothstep(0.70, 0.90, nigAgeT)); // 斑相窗（S2-S3 转色段——S1 无斑 / S4 均一紫黑窗归零）
float nigDens = mix(0.30, 1.0, smoothstep(0.28, 0.62, nigAgeT)); // 斑密度（S2 稀疏点斑 → S3 密斑融合）
float nigSpotN = facVnoise(vec2(vUv.x * 7.0, vUv.y * 20.0) + vec2(vNigraAgeT * 41.7, vNigraAgeT * 57.3)); // 斑块场（节间尺度粒度 + per-culm 相位偏移——秆间斑位互异）
float nigSpot = smoothstep(0.66, 0.80, nigSpotN * 0.7 + nigDens * 0.30); // 斑块门（密度升 → 阈值带覆盖扩——S2 ≈4% 点斑 / S3 ≈35% 密斑）
nigCulm = mix(nigCulm, nigCulm * vec3(0.55, 0.50, 0.60), nigSpot * nigSpotWin * 0.85); // 紫黑斑（乘性压暗偏紫——「点状紫黑小斑 / 密集暗斑」[4]）
`;

/**
 * 节环带 + 节间微色调（High 双环近对称版 + 枝盘段强门控 + 逐节间微色
 * ±2.5% + 环宽 fwidth AA 化〔亚像素环保持 1px 暗线〕；Mid 单环版编译期
 * 替换）。**两道环等强近对称**（ring1 0.12 / ring2 0.11——「竿环与箨环均
 * 隆起、且竿环高于箨环或两环等高」Spec §4 Verified〔vs moso 0.14/0.08
 * 主从〕）；**暗环方向 = 幅度假定**（Spec §5 节部弱节律差存在 Verified /
 * 方向 Unknown〔证据分歧：[9][10] 节部略浅 vs [4] 节环略深〕——采用 [4]
 * 论文图判读侧暗环记档归位 3）。
 */
const nigraCulmRings = (level: ProceduralLevel): string => {
  const twoRing = level === 'high'
    ? `
  float nigRing2 = 1.0 - smoothstep(nigRingW, nigRingW * 1.9, abs(nigRingNear - 0.062)); // 第二道环（竿环——偏移 0.062 节距；两环均隆起且竿环≥箨环 → 与主环等强近对称；中距与主环合并为单节读向 Spec §7）
`
    : '';
  const twoMul = level === 'high'
    ? ' - 0.11 * nigRing2'
    : '';
  return /* glsl */ `
float nigNodeN = nigraNodeNum(vUv.y); // 节号反解（材质承载节感——Mid 并入轮廓后节感主载体；Low 不编译本段）
float nigRingNear = min(fract(nigNodeN), 1.0 - fract(nigNodeN)); // 距最近节位三角距离（0 = 节线）
float nigRingW = max(0.012, fwidth(nigRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float nigRing1 = 1.0 - smoothstep(nigRingW, nigRingW * 2.5, nigRingNear); // 主环（箨环隆起——暗带〔方向假定记档〕）${twoRing}
float nigBranchG = smoothstep(${fmt(NIGRA_BRANCH_MID - 0.07)}, ${fmt(NIGRA_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段强 / 裸秆段弱门控（枝下高域中值 0.60 过渡带——门控机制沿族先例家族共性）
float nigRingAmp = 0.55 + 0.45 * nigBranchG;
nigCulm *= 1.0 - (0.12 * nigRing1${twoMul}) * nigRingAmp; // 两道环暗带（箨环 0.12 / 竿环 0.11 近对称——× 枝盘门控）
float nigIntTint = 0.5 + 0.5 * sin(floor(nigNodeN) * 2.399 + vNigraAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
nigCulm *= 0.975 + 0.05 * nigIntTint;
`;
};

/**
 * 受光灰紫 ∥ 背光黑紫光照 ramp（High/Mid——Spec §5 Verified 双色读向 +
 * 采样带亮部 B≥R,G [4]）：nigLit = N·L → 基色乘性 mix（背光黑紫加深 ↔
 * 受光灰紫泛蜡光提亮偏紫）——色相读向叠加于 PBR 光照之上（不破坏明暗
 * 动态范围；「蜡质半哑光缎面微光」的色侧承载）。Low 去（远距双色 ramp
 * 不可辨——Low 去透射同则）。**FLAT_SHADED 守卫**（vNormal 消费面——几何
 * 缺 normal attribute 时 three 判定 flatShading 剔除 vNormal 声明
 * 〔WebGLPrograms.getParameters〕，守卫下 ramp 整段静默跳过优雅退化；
 * 真实路径 3a 秆管/卡几何 normal 恒在位〔MeshStandardMaterial 光照依赖〕
 * 不触发——编译验证工具页实测教训记档）。
 */
const NIGRA_CULM_RAMP = /* glsl */ `
#if NUM_DIR_LIGHTS > 0
  #ifndef FLAT_SHADED
    float nigLit = saturate(dot(normalize(vNormal), -directionalLights[0].direction)); // 受光因子（主光方向；vNormal 消费面——FLAT_SHADED 守卫见段注）
    nigCulm *= mix(vec3(0.80, 0.74, 0.86), vec3(1.12, 1.08, 1.18), nigLit * 0.8 + 0.1); // 背光黑紫加深 ↔ 受光灰紫泛蜡光（亮部 B≥R,G 偏紫通道序——「受光面灰紫暖调泛蜡光、背光面纯黑-黑紫」Spec §5）
  #endif
#endif
`;

/** 秆面微变（High 1× vnoise ±2%——蜡质均匀沉积弱档〔vs moso ±2.5% 光滑
 * 微变〕；「无裂纹皱褶谱系」absence 沿族判读：零沟脊零皮孔零剥落） */
const NIGRA_CULM_TONE = /* glsl */ `
float nigTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(73.3, 55.9)); // 秆面微变（周向 3 周波 + 纵向 0.8〔~1.2m 波长 @6m 秆〕——±2% 蜡质均匀弱变）
`;

/** 合成·High（四点谱 + 幼粉 + 斑相 + 双环 + 节间色 + ramp + 微变 + 干基弱暗化） */
const NIGRA_CULM_MUL = /* glsl */ `
nigCulm *= vec3(0.98 + 0.04 * nigTone); // 蜡质均匀微变 ±2%
nigCulm *= mix(vec3(1.0), vec3(0.93, 0.94, 0.93), (1.0 - smoothstep(0.15, 0.60, vTreePos.y)) * 0.5); // 干基弱暗化（枝下裸秆近地段——6.0m 锚等比带 0.15-0.60m）
diffuseColor.rgb = nigCulm;
`;

/** 合成·Mid（四点谱 + 幼粉 + 单环 + 节间色 + ramp——中距身份 = 龄相三色
 * 混置 + 节间分段；去斑相/微变/暗化/噪声库） */
const NIGRA_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = nigCulm;
`;

/** 合成·Low（龄相谱 + 幼粉 only——远距「整体绿-转色-紫黑混合调」；零噪声
 * 零环带零 ramp；去透射） */
const NIGRA_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = nigCulm;
`;

/** 背光透射·秆域（实心低透 0.04——紫黑花色苷高吸收〔色素沉积表皮下 1–4 层
 * Spec §5 [4]〕「背光面纯黑」读向；< moso 0.06 值域链下移记档；透光色暗紫） */
const NIGRA_CULM_TRANSLUCENCY = /* glsl */ `
// nigra:culm —— 背光微透（0.04 实心低透——紫黑高吸收；暗紫微透光感）
#if NUM_DIR_LIGHTS > 0
  float nigBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.30, 0.26, 0.34) * directionalLights[0].color * pow(nigBackF, 3.0) * 0.04;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：**紫黑相身份承重**——S1–S4 四点谱龄相
 * 分段插值（ageT 直读单源 / mature 重映射）+ 转色斑相（High）+ 两道节环
 * 等强近对称（High）+ 枝盘门控 + 节间微色 + 幼竿白粉低段属性 + 受光灰紫∥
 * 背光黑紫 ramp（High/Mid）+ 蜡质半哑光（roughness 0.50）。level 分档
 * （缺省 'high'）：Mid 单环 + 去斑相/ramp 后档（中距身份 = 龄相三色混置 +
 * 节间分段）；Low 龄相谱 only（去环带——远距节律归几何秆列 + 龄相混色）。
 * preset 路由：default 直读 ∥ mature ageT 重映射（零几何差分纯色层路由）。
 * 底参：culmYoung 绿（记账位——GLSL 域内四点谱绝对赋色）/ m 0 /
 * r 0.50 蜡质半哑光缎面档（「半哑光缎面微光，无镜面高光」Spec §5 Verified
 * ——camphor 0.50 革质亮带同值独立记档；白粉低段经 roughnessmap 注入
 * +0.08）/ FrontSide（秆管闭合实体——无裁切无 alphaTest）。
 */
export function createNigraCulmMaterial(
  level: number | string = 'high',
  preset: NigraCardPresetId | string = 'default',
  _profile: BambooShapeProfile = NIGRA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeNigraLevel(level);
  const presetId = normalizeNigraPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: NIGRA_CULM_YOUNG_COLOR, // 幼秆绿（记账位——GLSL 域内四点谱绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.5, // 蜡质半哑光缎面档（「半哑光缎面微光，无镜面高光」Spec §5——vs moso 0.42 竹皮光洁档）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位/斑相域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const ringBody = lv === 'low' ? '' : nigraCulmRings(lv); // Low 去环带（远距节律归几何秆列 + 龄相混色）
  const spotsBody = lv === 'high' ? NIGRA_CULM_SPOTS : ''; // 斑相 High only（近景观秆身份承重档）
  const toneBody = lv === 'high' ? NIGRA_CULM_TONE : '';
  const rampBody = lv === 'low' ? '' : NIGRA_CULM_RAMP; // ramp High/Mid（远距双色 ramp 不可辨去）
  const mulBody = lv === 'high' ? NIGRA_CULM_MUL : lv === 'mid' ? NIGRA_CULM_MUL_MID : NIGRA_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.06 * nigRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.50 + nigPowderW * 0.08${ringRough}, 0.05, 1.0); // 幼粉低段微糙（粉面+柔毛弱档）${lv === 'low' ? '（Low 无环带项）' : '+ 节环带微糙'}`;
  const body = `${nigraCulmAge(presetId)}
${NIGRA_CULM_POWDER_W}
${NIGRA_CULM_COLOR}
${spotsBody}${ringBody}${toneBody}${rampBody}${mulBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（斑相/微变——Mid/Low 零采样零库）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NIGRA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${NIGRA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${NIGRA_CULM_FRAG_DECLARE}
${lv === 'low' ? '' : NIGRA_NODE_PHASE}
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
        `${NIGRA_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `nigra:culm${levelKeySuffix(lv)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**披针簇生聚合卡 SDF**（族内第二例
 * 3 叶谱收紧——主叶恒在 + 左右各 88%，在场 ∈ [2,3]＝Spec「末级小枝具 2
 * 或 3 叶」Verified 直句谱；无第四叶分支）+ **两面色**（gl_FrontFacing
 * 路由 leafUpper 翠绿 ↔ leafLower 淡绿——「绿叶、紫竿」高对比并置的叶侧
 * 锚）+ 逐叶变奏 + 透射 0.30 草质带（「质薄」[1][2]）。level 分档（缺省
 * 'high'）：Mid = 3 叶简版（去叶内弧去叶团去噪声库）；Low = 团剪影 + 去透射
 * （片元零噪声先天成立）。**不随 preset 分叉**（叶面跨卡恒等——双卡差分
 * 全在秆 ageT 路由；两卡 GLSL 逐字恒同——mature 零几何差分的结构性保证）。
 * 风动两尺度同秆（aBend = 挂点弧长卡位权重——悬臂随秆 + 高频细颤）。
 * 底参：leafUpper 翠绿（记账位——GLSL 域内两面路由绝对赋色）/ m 0 /
 * r 0.48 薄叶微泽档（「质薄」[1][2]——moso 薄纸质同位独立记档；背面
 * +0.05 微糙）/ DoubleSide（卡面双面可见——两面异色路由）/ alphaTest 0.5
 * + alphaToCoverage（SDF 裁切）。
 */
export function createNigraLeafCardMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = NIGRA_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeNigraLevel(level);
  const material = new THREE.MeshStandardMaterial({
    color: NIGRA_LEAF_UPPER_COLOR, // 近轴翠绿（记账位——GLSL 域内两面路由绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.48, // 薄叶微泽档（「质薄」[1][2]——薄革质亮带内独立值记档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = nigraLeafSdfSource(lv);
  const varBody = lv === 'high'
    ? NIGRA_LEAF_HEAD + NIGRA_LEAF_VAR + NIGRA_LEAF_CLUMP + NIGRA_LEAF_SHADE + NIGRA_LEAF_MUL_HIGH
    : NIGRA_LEAF_HEAD + NIGRA_LEAF_VAR + NIGRA_LEAF_SHADE + NIGRA_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透射注入）
  const domainVars = 'float nigCardAlpha = 1.0; float nigClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NIGRA_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${NIGRA_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vNigraJit;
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
roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.05 + (nigClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.05 + 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${NIGRA_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `nigra:leaf${levelKeySuffix(lv)}`;
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（域路由单守卫——沿家族契约值）+ alphaTest 0.5。SDF alpha 与卡
 * 表面材质共享同一 GLSL 生成器串（同档同串——表面改叶形深度自动同步）；
 * jitter = NIGRA_CARD_JIT_EXPR 共享表达式（与表面 NIGRA_WIND 逐字同串——
 * 影/表面叶形逐位一致前提）；**不随 preset 分叉**（mature = ageT 重映射
 * 纯色层——SDF alpha 跨 preset 逐字恒等 + 秆实心 = 深度色无关；Runtime
 * 跨卡共享一份）。**深度片元不挂噪声库**（SDF 串零 facVnoise）；风动不进
 * depth pass（静态影取舍沿先例）；影 pass 侧向由 shadowMap 按主材质
 * DoubleSide 覆写双面；alphaTest 由 shadowMap 按主材质 alphaToCoverage
 * 覆写 0.5（与本值一致）。
 */
export function createNigraCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = NIGRA_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizeNigraLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = nigraLeafSdfSource(lv); // 档内与表面一致（3 叶全形 / 3 叶简 / 团）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vNigraJit; // SDF jitter 源（与表面 NIGRA_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vNigraJit = ${NIGRA_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vNigraJit;
${sdf}
${NIGRA_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = nigraDepthAlpha(vUv, vNigraJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（家族契约阈值）`,
    );
  };
  material.customProgramCacheKey = () => `nigra:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_nigra 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——moso
 *  MosoMaterialsBundle 同构，组序 [秆, 卡] 对位） */
export interface NigraMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createNigraMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口按此解构调用）。
 * preset 双路由：culm 随 preset 分叉（default 直读 ∥ mature ageT 重映射——
 * 零几何差分）；canopy 不随 preset（叶面跨卡恒等）；canopyDepth 不随 preset
 * （两卡共享深度链）。level 宽型收（number | string——normalizeNigraLevel
 * 语义路由）。每次调用三件全部 new（D17 所有权随调用移交，禁止模块级共享
 * 对象——缓存 dispose 语义）。
 */
export function createNigraMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: NigraCardPresetId = 'default',
): NigraMaterialsBundle {
  return {
    culm: createNigraCulmMaterial(level, preset, profile),
    canopy: createNigraLeafCardMaterial(level, profile),
    canopyDepth: createNigraCardDepthMaterial(level, profile),
  };
}
