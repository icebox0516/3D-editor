/**
 * runtime/procedural/tree/moso/mosoMaterials —— 毛竹（*Phyllostachys edulis*，
 * asset_bamboo_moso，竹族首成员）竹秆 / 披针簇生叶卡 / 卡影深度材质（T030.1
 * Step 3b，**竹族首例材质实例**：竹叶语言首证 = **披针簇生聚合卡 SDF**〔2–4
 * 披针单叶并集——conifer 莲座聚合簇卡同型谱的新放射端 + herb 单叶大卡谱系的
 * 聚合端〕+ 秆节环材质承载〔真节几何节感 + Mid 并入轮廓后节感由材质承载——
 * 裁定 5〕+ per-culm 龄相 lerp 秆色〔竹族首例观秆材质面〕+ 风动两尺度〔裁定 9：
 * 秆级低频大挠度悬臂 + 叶簇高频细颤〕）。
 *
 * 职责：复制 nandina / juniperus / miscanthus 先例已验收的配方方法
 * （onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按毛竹自己的 Reference Spec 换装——
 * Spec docs/research/moso-reference.md **@1.0**（任务书锚点 1.0，开工前已校验
 * 一致；生产一律以「消费摘要」区为准，秆色龄相/叶两面色/风动差异面下钻
 * §5/§9）。
 *
 * 【与几何侧（3a 已落地）的冻结接口对账（F1–F5；本文件 = 3b 侧实现）】
 *   - **F5 工厂签名冻结**：`createMosoMaterials(profile: BambooShapeProfile,
 *     level: number | string, preset: MosoCardPresetId)` → 材质组
 *     `MosoMaterialsBundle { culm; canopy; canopyDepth }`（**件名 = 3a 入口
 *     asset_bamboo_moso 消费名**〔组序 [秆, 卡] 对位——miscanthus { scape;
 *     canopy; canopyDepth } 同构〕；culm = 秆组材质 MeshStandardMaterial /
 *     canopy = 卡组材质 MeshStandardMaterial / canopyDepth = mesh 级
 *     customDepthMaterial 双域路由 MeshDepthMaterial）。内部三件分立工厂同
 *     先例导出（createMosoCulmMaterial / createMosoLeafCardMaterial /
 *     createMosoCardDepthMaterial）。每次调用全部 new（D17 所有权随调用移交）。
 *     level 宽型收（number | string——3a 入口透传 'high'|'mid'|'low' 三构建档
 *     + 'canopy' 表示链档：按语义路由，canopy = 非构建档最近配方 low，其余
 *     未知值含数字一律回退 high）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——五消费值
 *     （culmYoung 0x55854d / culmOld 0x7d9a55 / culmPowder 0xaebfaa /
 *     leafUpper 0x3e6f45 / leafLower 0x7fa570）全部 import
 *     MOSO_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown/crownPowder 两键归 3c CROWN_PRESETS 行消费（本文件零 GLSL
 *     消费不导入——iris 双行同构）。
 *   - **F2 uv v 域（冻结——已对账）**：秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域
 *     [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——本文件本地常量 MOSO_UV_DOMAIN_GATE
 *     = 1.5 与 3a 单源导出 MOSO_UV_DOMAIN_THRESHOLD 同值（测试锁两侧逐位
 *     相等）。对账落定：①管 v = 逐秆归一弧长（节相位反解直读）✓；④卡基
 *     方向 = 挂点侧（v 2.0 = 根）✓；卡 u = 卡内横向 0–1 空间坐标（s = u−0.5
 *     卡心居中——014.1 修复轮族规范）；卡 v 归一窗口 (v−2)/0.97（顶边 0.03
 *     安全边沿 nandina 惯例）。遗留近似：浅纵沟 u 位 0.5（3a 方位律无 u 对齐
 *     承诺——弱档 0.05 视觉无伤，记档）。
 *   - **F3 attribute 契约（3a 落地版对账）**：**aSeed + aBend + aLeafRand
 *     三 attribute 并存**（miscanthus:442-444 全族先例同证——「零新增
 *     attribute 名」）：aSeed = 实例级个体相位（Runtime/InstancedAssetPool 注入
 *     InstancedBufferAttribute，几何零提供；普通 Mesh 缺省 0 → 常数相位安全）；
 *     aBend = 3a 烘焙逐顶点风动权重（**管组 = (归一弧长)² 悬臂模态权重——族内
 *     首例管组 aBend ≠ 0 语义域扩展；卡组 = 挂点节弧长位 hw 梢端随动**——模态
 *     权重已烘焙，材质直乘不复合平方防过阻尼）；**aLeafRand = 3a 烘焙统计宿主
 *     （管组 = per-culm 龄相参数 ageT 常值〔culmAgeMix 谱宽已含——几何即单源〕/
 *     卡组 = per-card posHash jitter）**——3a 记档「简报 aSeed 表述的库内契约名
 *     = aLeafRand」：卡 jitter = (aSeed + aLeafRand) GLSL hash（实例互异 × 卡间
 *     互异——miscanthus misFlutterPhase 同构）；per-culm 龄相 = ageT varying
 *     直读（vMosoAgeT = aLeafRand——lerp 谱宽零材质侧重算，uAgeMix uniform
 *     通道废除）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 与 preset 唯一
 *     （culm 6 键 = level×preset / leafCard 3 键 / depth 3 键——全 12 键互异；
 *     leafCard/depth 不随 preset 分叉 = 双卡共享程序的结构性保证）。
 *   - **风动树高锚同源（红线——conifer #8 同源口径，双向断言）**：
 *     MOSO_TREE_HEIGHT = MOSO_SLOT0_PROFILE.heightDomain 域中值直读
 *     （[11, 3] → **12.5m**——「heightDomain 主秆涌现值同源 import 禁另设锚
 *     常数」；锚同步轮直读涌现值，3c Stage 实测后偏差 >2% 归校准轮同步回调；
 *     摆幅/频率为绝对物理量不随锚联动）。
 *   - 结构计数/身份类 profile 字段（nodeCount / internode 全组 / 卡宽长比
 *     域中值 / branchStart 域〔八槽现全继承 slot-0〕）槽间恒等 → 字面量注入
 *     合法；槽差异连续字段（culmAgeMix 等）已由几何烘焙进 attribute，材质
 *     program 字面量零槽依赖（F4 键不随 slot 漂移的结构性保证）。
 *
 * 【竹叶 SDF——竹叶语言首证（新叶形记档；限定文件内最小扩展）】
 *   披针簇生聚合卡（裁定 4）：1 卡 = 末级小枝叶簇 2–4 披针单叶并集——
 *   conifer 莲座聚合簇卡同型（叶少而细长的**放射簇**新端）：
 *   ① 卡空间折算：长 = 1 归一帧（t = (v−2)/0.97 ∈ [0,1] 卡基〔挂点侧——3a
 *      对账落定〕→ 卡尖〔披垂外端〕），x = s/0.68966（卡宽/长比 = profile
 *      leafCardAspect 域 [1.2, 1.7] 中值 1.45 的倒数——**纵长披垂卡**；卡半宽
 *      = 0.5/0.68966 = 0.7242 长度单位）；
 *   ② **簇生点**：叶簇集生于末级小枝顶端一点（「末级小枝叶簇」Spec §结构
 *      [1][2]）——node ≈ (0, 0.18) 近卡基 + jitter 微移；叶自簇生点向卡尖向
 *      扇区放射（主叶 90° 直下 ±14° / 左右叶 148°/32° ±13° / 第四短中央叶
 *      90° ±23°）——「簇状披垂面」的放射骨架；
 *   ③ **披针单叶轮廓（实测锚）**：单叶 aspect 6.9–8.5（实测 [4] Verified——
 *      逐叶 A_i = mix(6.9, 8.5, hash) 带内变化）；半宽 hw(tl) = L/(2A) ·
 *      pow(sin(π·pow(tl, 0.92)), mix(1.55, 0.72, smoothstep(0, 0.55, tl)))
 *      ——基半指数 1.55（窄基快展 → 最宽 ≈0.46 中偏基）+ 尖半指数 0.72
 *      （**缓收 = 先端长渐尖**「披针形，先端渐尖」[1][2]）+ tl^0.92 峰位基偏；
 *      最大全宽 = L/A → 单叶 aspect 恒 ∈ [6.9, 8.5] 带内（测试 JS 镜像锁）；
 *   ④ 叶内弧（披垂微弯）：across += curve·tl²（High only——叶面内自然弧）；
 *   ⑤ 叶并集统计：主叶恒在 / 左右叶各 88% 存在（缺叶 = 簇参差——两门近反相
 *      位差 3.2 rad ≈ π → 不同时缺席，**在场叶数结构性 ∈ [2, 4]**＝Spec
 *      「叶簇 2–4 叶」直句谱）/ 第四叶 45% 门控（2–4 叶谱的 3–4 叶主导）；
 *      叶长带主 0.30–0.36 / 侧 0.25–0.30 / 四 0.20–0.25（真实 4–11 cm 谱
 *      中-大端 × 1.4 工程放大的卡内映射——小叶端 4 cm 在卡内 0.11 过小不承
 *      形，记档）；
 *   ⑥ **叶域门 mix 形式（域外恒 −1）**：e = mix(−1, hw−|across|, 域门)——
 *      **禁「(hw−|across|)×step×step」乘法形式**（域外被乘成 0 → max 后
 *      整卡 edge = 0 → alpha 恒 0.5 ≥ alphaTest 整卡实心板缺陷——填充率 JS
 *      镜像拦截实证，结构性红线）；
 *   ⑦ **导数感知亚像素退化门（juniperus ⑥ 先例直承——薄元素卡族级对策按需
 *      消费；竹叶簇卡中距淡染门）**：单叶全宽 ≈1.4–1.8 cm（细披针——N12
 *      近景 ≈2 px 细线可辨 / **M25 中距 ≈1 px 亚像素**——「中距读向 = 簇状
 *      披垂面非单叶解析」的机制实现）：mosoRead = smoothstep(0.9, 2.0,
 *      叶全宽 px)——近景（≥2 px）原值逐位不动（细线叶身份）；亚像素域
 *      ①叶半宽向**胶囊簇团半宽**收敛（叶隙→簇团剪影——H1）②AA 坡宽导数化
 *      max(0.012, fwidth(d))（≈1 px footprint 均值化——H3）③剪影厚度保持
 *      mosoSolid（A2C 4x 样本量化中低 alpha 淡染补偿——H3b，juniperus 同式）；
 *      门作用于表面/深度同串（生成器单一来源——影裁切同步收敛）；
 *   ⑧ 档位变体：High = 4 叶全形（弧 + 第 4 叶）；Mid = 3 叶简版（**去第 4 叶
 *      分支整段不拼入 + 去弧——程序瘦身**；亚像素门在消费距已把两版同收敛
 *      为团，屏幕密度差由门抹平）；Low = 单团簇剪影（椭圆团 + 簇生点侧微缺
 *      ——远距披垂簇块）。全 ALU 零 facVnoise（深度同源红线）；坡宽 0.012
 *      （细披针叶口径——alphaToCoverage 承担 AA）。**静态填充率记档**：High
 *      ≈ 0.02–0.05（全族最疏卡带——细披针 × aspect 实测锚的结构性结果；单卡
 *      绿量由枝盘卡数量承载〔640–760 卡/丛〕+ 亚像素门中距收敛）；
 *   叶色面：**两面色**（「上面（近轴）深绿 / 下面（离轴）淡绿」[1][8]
 *   Verified——leafUpper/leafLower 双锚 gl_FrontFacing 路由〔tree3a 叶背
 *   粉绿先例法〕：卡 DoubleSide 双面片元，正面 = 近轴深绿 / 背面 = 离轴
 *   淡绿）+ 逐叶 hue 变奏（冷绿↔暖黄绿 ≤6%——竹林叶色层次）+ 背面微糙
 *   +0.05（叶背柔毛弱档——「背面疏生柔毛」同源读向）。
 *
 * 【秆材质——节环/节间分段读向 + per-culm 龄相 + 白粉色层路由】
 *   - **节相位反解（材质承载节感的机制核）**：v = 沿秆归一弧长（3a 对账
 *     落定）→ 节号 n(t) = nodeCount·φ(t)/Φ_total——φ = internode 曲线组
 *     （base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——**profile 身份组直读
 *     字面量注入**）分段线性近似的 ln 积分（∫dt/(a+bt) 解析式；「基密-中长-
 *     梢短」→ 节距 v 域非均匀 → n(t) 单调非线性）；n(1) = 60 恒等（归一
 *     不变量 A5 的材质侧镜像）；分段线性 vs 3a 幂插值的微小偏差 ∈ 节环带
 *     视觉容差（High 档节环几何构件本身承载节位——材质环带只做增强）；
 *   - **节环带**：ringNear = min(fract(n), 1−fract(n)) 三角距离；High =
 *     **两道环**（箨环 ring1 主环 + 秆环 ring2 偏移 0.062——「节部两道环
 *     （箨环隆起、秆环平）」[1][2]，中距合并为单节读向 Spec §7）+ **枝盘段
 *     强 / 裸秆段弱门控**（「无分枝节两环弱、分枝节更强隆起」[1][2][3]
 *     Verified——v < 枝下高域中值 0.41 ×0.55 弱档，profile branchStart 域
 *     直读）；环带暗 ×0.86/×0.92 + 环宽 fwidth AA 化（亚像素环保持 1 px
 *     暗线——中距「节间分段感」Spec §7 身份承重的竖向节奏线）；Mid = 单环
 *     （ring2 随档去）；Low = 去环（「节纹理退化」裁定 5——远距节律归
 *     几何秆列 + 龄相混色）；
 *   - **节间微色调**：逐节间 hash 微色 ±2.5%（floor(n) 阶梯 × per-culm
 *     ageT——节间内恒定、节位跳变 = 节间分段感的色侧承载；跳变被节环带掩盖）；
 *   - **per-culm 龄相 lerp（ageT 直读单源）**：mosAgeT = clamp(vMosoAgeT)
 *     ——vMosoAgeT = 管组 aLeafRand = 3a 烘焙 per-culm 龄相参数（posHash ×
 *     culmAgeMix 谱宽已含——Step 2 模块头设计②「驱动 3b 秆色 lerp 与白粉
 *     统计」的几何承载位，材质零重算零 uniform）；色 = culmYoung → culmOld
 *     lerp（「幼秆绿色 / 老秆绿→绿黄」[1][2] Verified——竹林常年异龄混生
 *     [6][10] 的秆色读向主锚；卡组 aLeafRand = per-card jitter 不入本域）；
 *   - **白粉卡色层路由（preset 维——零几何差分纯材质路由）**：w =
 *     pow(1−t_age, k)·amp 提亮向 culmPowder（「幼秆密被厚白粉」[1][2]
 *     Verified）；**default 卡**：k 2.6 × amp 0.16（幼龄秆近景微白——「幼
 *     秆微白」共用统计位，常态竹林的新竹少数相）；**powder 卡**：k 1.8 ×
 *     amp 0.58（观秆变体——新竹白粉相强档 + 幼端集中更缓〔pow 低 → 白粉
 *     随龄衰减更慢覆盖更宽〕）+ 白粉区微糙 +0.10（粉面 + 柔毛弱档）；
 *   - **节间分枝侧浅纵沟**（Spec §7 近景 Verified 文献特征——High 弱档
 *     0.05 单侧暗带；沟 u 位 = 0.5 近似〔3a 方位律无 u 对齐承诺——对账记档〕）；
 *   - 秆面微变 ±2.5%（High 1× vnoise——光滑绿秆「无裂纹皱褶谱系」
 *     bambooShapeProfile 判读：微光变仅破均匀，零沟脊零皮孔零剥落 absence；
 *     噪声库仅 High 档注入——Mid/Low 零采样零库）；干基弱暗化（High——
 *     枝下裸秆近地段 ×0.93 低调）；roughness 0.42 竹皮光洁档（竹表皮硅质
 *     光滑亮于革质叶面带——链位记档）。
 *
 * 【风动两尺度（裁定 9）——aBend = 3a 烘焙悬臂/卡位权重（风致分量）+ aSeed
 *   = 实例相位 + aLeafRand = 卡 jitter】静止弯垂 = 几何侧 tip 静垂域
 *   （tipDroopMin/Span——语义域不混置，材质零静态弯项）；本风动域 = **纯风致
 *   零均值摆**：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.085 m 顶 ×
 *     aBend〔3a 烘焙模态权重：管组 (弧长)² / 卡组挂点弧长 hw〕× mosGate
 *     梢段响应集中门控（smoothstep(0.05, 0.85, h/锚)——简报「上段权重」
 *     口径；**烘焙已含模态 → 材质不复合平方防 arc⁴ 过阻尼**；细长弹性悬臂
 *     「风载响应集中于梢段」Spec §9 [6][8][10]；vs juniperus 整冠 0.022
 *     —— 大挠度悬臂 4× 摆幅差分）；**相位 = 实例 aSeed hash + 秆间空间波 +
 *     沿秆相位滞后 0.14 rad/m ×h（悬臂弹性波——顶梢滞后 = 悬臂动力学真实
 *     特征，「秆间相位互异承载」裁定 9 的空间波实现）**；
 *   - 尺度② 叶簇高频细颤：19–25 rad/s（per-card hash 变奏）× ≤5 mm（×aBend
 *     卡位权重——轻小披针叶簇高频端；nandina 复叶大卡 9–14 的对位：竹叶簇
 *     小而轻 → 高频快颤）；相位 = aSeed hash + 沿位置波（空间相干阵风——
 *     相邻卡相位接近非噪声闪烁）；
 *   - 树高锚 12.5 m 同源（×0.08——MOSO_TREE_HEIGHT 倒数 toFixed(5)；双向
 *     断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域中值）；uTime
 *     契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同引用）；三档
 *     两卡风动 GLSL 逐字同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【透射——叶域 0.30 草质带同值档 + 秆域实心低透】
 *   - 叶域 0.30（薄披针纸质叶——值域链 nandina 0.24 < zeph 0.26 < oph
 *     0.28 < **moso 0.30** = iris = hem 0.30 < hosta 0.32 < misc 穗 0.36：
 *     竹叶薄纸质、背光透亮（竹林逆光透光经典读向）取草质带 iris/hem 同值
 *     档——叶小光路短保守一档不越 hosta 薄大叶位）；透射色黄绿
 *     (0.46, 0.84, 0.32)；
 *   - 秆域 0.06 实心低透（密实秆壁——绿秆微透光感，远低于一切叶位）；
 *   - 域路由：表面两材质分域恒定（culm 材质片元只见秆组 / canopy 只见
 *     卡组——组隔离由 3a build 保证，nandina bark/canopy 分件同构）；Low
 *     档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（mosoLeafSdfSource
 *     生成器同串注入——表面改叶形深度自动同步，不复制粘贴）；深度 jitter =
 *     MOSO_CARD_JIT_EXPR 共享表达式（与表面 MOSO_WIND 逐字同串——aSeed +
 *     aLeafRand 同源 hash，影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心（守卫初值方向——F2 阈值本地常量同值）/
 *     v ≥ 1.5 卡 SDF（亚像素门在串内——影裁切同步收敛）；**单域守卫（无
 *     rand 双保险）**——F3 管组 aLeafRand = ageT ∈ (0,1) **非 0 恒等** ⇒
 *     tree3a 族「管组 aLeafRand=0 走实心分支」守卫模式结构性不可用，v 域
 *     隔离 = 唯一防线（3a uv 契约保证——缺口候选①记档）；
 *   - **不随 preset 分叉**（powder = 纯色层——叶 SDF alpha 跨 preset 逐字
 *     恒同 + 秆实心 = 深度色无关的结构性保证；Runtime 跨卡共享一份——
 *     koe「深度色无关」先例同款）；
 *   - 风动不进 depth pass（静态影取舍已裁定——cm 级摆幅 + 影贴图 ~16 cm/
 *     texel 下不可辨，勿自行加风动同步）；**深度片元不挂噪声库**（SDF 串
 *     零 facVnoise——引入即深度编译暴雷保护性约束）；fwidth 为 WebGL2
 *     GLSL ES 3.00 内建（表面/深度两 pass 通用——juniperus 同判）；
 *   - 档位匹配：Mid/Low = 各自档 SDF（表面/影档内一致）。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 6 键 = level × preset /
 *   leafCard 3 键 / depth 3 键——全 12 键互异）】
 *   - culm High：双环 + 枝盘强门控 + 节间微色 + 浅纵沟 + 龄相 + 白粉 +
 *     微变 + 干基暗化（噪声库注入）；Mid：单环 + 节间微色 + 龄相 + 白粉
 *     （去 ring2/沟/微变/暗化/噪声库——中距身份 = 节间分段 + 龄相混置）；
 *     Low：龄相 + 白粉 only（远距「整体绿-绿黄混合调」Spec §7——去环带
 *     去节间色零噪声零库）；preset 双卡全档在位（白粉档差跨档恒定）。
 *   - leafCard High：4 叶全形 + 两面色 + 逐叶变奏 + 叶团 + 透射（噪声库
 *     注入）；Mid：3 叶简版 + 两面色 + 变奏 + 透射（去叶团去库）；Low：
 *     团剪影 + 两面色 + 变奏（去透射去库——片元零噪声先天成立）。
 *   - depth：档内同步（High 4 叶 / Mid 3 叶 / Low 团）。
 *   - customProgramCacheKey：'moso:culm'[:level][:preset] / 'moso:leaf'
 *     [:level] / 'moso:leaf-depth'[:level]（12 键全异；culm/leafCard 经
 *     applyTreeFadeDither 追加 '+dither'，depth 裸——T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 4 叶并集 SDF（每叶旋转 dot ×2 + sin·pow ×3 +
 *      hash sin 组合 ≈2×/叶 → 8× + 亚像素门 fwidth ×3 ≈1× + 两面色/变奏/
 *      shade ≈1.5× ≈ **10.5×**（juniperus 绳卡 9× 同量级）；Mid ≈7× /
 *     Low ≈3×；
 *   - culm High 片元 = 节相位反解（ln ×2 + 分支 ≈2×）+ 环带/门控 ≈1× +
 *      龄相/白粉 ≈1× + 1× vnoise = 3× ≈ **7×**；Mid ≈4× / Low ≈2×；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **9×**（秆域实心早退），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan（放射簇用 cos/sin 表常量——vs pittosporum 轮盘 1 处）。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（F3 管组 aLeafRand = ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫
 *      模式不可用——v 域隔离 = 3a uv 契约唯一防线，族内第二例（030.2）时
 *      评估独立守卫通道）；
 *   ② 浅纵沟 u 位 0.5 近似（3a 方位律无 u 对齐承诺——弱档视觉无伤记档）；
 *   ③ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（多通道准独立经 sin 频率
 *      分离——同源不同相位；叶数/叶长/叶角相关性无法完全独立表达——
 *      juniperus ④ 同型家族缺口）；
 *   ④ 树高锚 12.5 m（slot-0 域中值）为锚点形态锚——逐槽体量域差异
 *      （10.0–16.0 m）下摆幅归一近似 ±28%（绝对摆幅物理量语义——小体量
 *      槽摆幅略超比例 / 大体量槽略欠，远距观感无辨；锚同步轮口径同先例）；
 *   ⑤ 节相位分段线性近似 vs 3a 幂插值真实节位的微小偏差（High 真节几何
 *      构件承载节位——材质环带仅增强，偏差 ∈ 环带视觉容差）；
 *   ⑥ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——挂点高度处秆/卡
 *      摆幅差 ≤ (u−u²)·门控·0.085 ≈ 9 mm @u=0.4（枝不建管无刚性参照 +
 *      枝盘卡层遮挡——nandina 皮组 aBend=0 同类族先例已接受）。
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
import { MOSO_PRESET_COLOR_ANCHORS, MOSO_SLOT0_PROFILE, type MosoCardPresetId } from './mosoShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`moso 材质注入点缺失: ${target}`);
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
function normalizeMosoLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/** preset 宽防御路由（缺省/未知 id → default——D44 默认卡零变化口径） */
function normalizeMosoPreset(preset?: MosoCardPresetId | string): MosoCardPresetId {
  return preset === 'powder' ? 'powder' : 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = mosoShapeProfile）──────────────

/** **F2 uv v 域判别阈值（冻结 1.5 本地常量——与 3a MOSO_UV_DOMAIN_THRESHOLD
 *  同值，测试锁两侧逐位相等）**：v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 /
 *  v ≥ 1.5 = 叶簇卡域 [2.0, 2.97] ⊂ [2,3) SDF。 */
const MOSO_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿 nandina 惯例；与 3a
 *  MOSO_CARD_V_DOMAINS.cluster {vBase 2.0, vTip 2.97} 对账同值） */
const MOSO_CARD_V_SPAN = 0.97;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.2, 1.7] 中值 1.45
 *  倒数 = 0.68966（**纵长披垂卡**——长 = 1 归一帧下 x = s/0.68966，卡半宽
 *  0.7242 长度单位；逐卡 aspect 变化 vs 恒中值 ≤16% ∈ 簇卡参差读向）。 */
const MOSO_CARD_WL = 1 / (MOSO_SLOT0_PROFILE.leafCardAspectMin + MOSO_SLOT0_PROFILE.leafCardAspectSpan / 2);

/** 单叶长宽比带（实测 [4] Verified——SDF 内单叶轮廓锚：逐叶 A_i = mix(6.9,
 *  8.5, jitter) 带内变化；最大全宽 = L/A → 单叶 aspect 恒带内〔测试锁〕） */
const MOSO_LEAF_ASP_LO = 6.9;
const MOSO_LEAF_ASP_HI = 8.5;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [11, 3] 域中值直读 = **12.5 m**（「heightDomain
 * 主秆涌现值同源 import 禁另设锚常数」——锚同步轮直读涌现值，3c 实测后
 * 偏差 >2% 归校准轮同步回调；摆幅/频率绝对物理量不随锚联动）。
 */
export const MOSO_TREE_HEIGHT = MOSO_SLOT0_PROFILE.heightDomain[0] + MOSO_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（0.08000——注入 GLSL 字面量；toFixed(5) 五位小数家族同步轮精度口径） */
const MOSO_WIND_H_SCALE = (1.0 / MOSO_TREE_HEIGHT).toFixed(5);

/** 枝下高域中值（profile branchStart 域 [0.36, 0.46] 直读——秆节环枝盘段
 * 强门控位 + 叶卡 shade 冠带参考；八槽现全继承 slot-0 槽间恒等） */
const MOSO_BRANCH_MID = MOSO_SLOT0_PROFILE.branchStartMin + MOSO_SLOT0_PROFILE.branchStartSpan / 2;

// ── 色锚单源（F1 冻结——MOSO_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown/crownPowder 归 3c 本文件零消费）──────────────────────

/** 幼秆绿 #55854d（culmYoung——龄相 lerp 幼端 + 秆材质构造色记账位） */
export const MOSO_CULM_YOUNG_COLOR = MOSO_PRESET_COLOR_ANCHORS.culmYoung;
/** 老秆绿黄 #7d9a55（culmOld——龄相 lerp 老端） */
export const MOSO_CULM_OLD_COLOR = MOSO_PRESET_COLOR_ANCHORS.culmOld;
/** 新竹白粉灰绿 #aebfaa（culmPowder——白粉色层提亮端〔powder 主锚 / default 微白共用〕） */
export const MOSO_CULM_POWDER_COLOR = MOSO_PRESET_COLOR_ANCHORS.culmPowder;
/** 叶上面深绿 #3e6f45（leafUpper——近轴面色） */
export const MOSO_LEAF_UPPER_COLOR = MOSO_PRESET_COLOR_ANCHORS.leafUpper;
/** 叶下面淡绿 #7fa570（leafLower——离轴面色） */
export const MOSO_LEAF_LOWER_COLOR = MOSO_PRESET_COLOR_ANCHORS.leafLower;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(MOSO_CULM_YOUNG_COLOR);
const culmOldLinear = new THREE.Color(MOSO_CULM_OLD_COLOR);
const culmPowderLinear = new THREE.Color(MOSO_CULM_POWDER_COLOR);
const leafUpperLinear = new THREE.Color(MOSO_LEAF_UPPER_COLOR);
const leafLowerLinear = new THREE.Color(MOSO_LEAF_LOWER_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存，miscanthus
 *  :442-444 全族先例；aSeed = 池注入实例相位 / aBend + aLeafRand = 3a 烘焙） */
const MOSO_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vMosoJit; // 卡 jitter（per-card hash——SDF 姿态/透射变奏连续消费源）
varying float vMosoAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 龄相 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 MOSO_WIND 与深度材质顶点逐字同式
 * ——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash〔miscanthus
 * misFlutterPhase (aSeed + aLeafRand) 同构〕；卡内全顶点同值 → 插值恒定
 * 无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。
 */
const MOSO_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 93.713 + 3.7) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（裁定 9）**——①秆级低频大挠度悬臂（aBend = 3a 烘焙
 * 模态权重〔管组 (弧长)² / 卡组挂点弧长〕× mosGate 梢段响应集中 smoothstep
 * 门控——烘焙已含模态，材质不复合平方防过阻尼；静止弯垂归几何侧，本域纯
 * 风致零均值摆）+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash 频率）。
 * hash 常数 103.717/93.713 与先例相位流（nandina 119.713/94.317、juniperus
 * 111.413/88.523、misc 113.729/67.417）去相关；树高锚 **12.5 m 同源**
 * （×${MOSO_WIND_H_SCALE}——profile slot-0 heightDomain 域中值直读）。
 */
const MOSO_WIND = /* glsl */ `
// moso wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float mosPhase = fract(sin(aSeed * 103.717 + 5.1) * 43758.5453);
float mosH = clamp(position.y * ${MOSO_WIND_H_SCALE}, 0.0, 1.0); // /12.5m 同源锚（slot-0 heightDomain [11, 3] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float mosGate = smoothstep(0.05, 0.85, mosH); // 梢段响应集中门控（裁定 9——上段权重；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float mosJitV = ${MOSO_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（裁定 9 主成分——细长弹性悬臂风载响应集中梢段 Spec §9）：0.31Hz × 幅 0.085m 顶 × aBend 烘焙模态 × 门控
// 相位 = 实例个体 + 秆间空间波（波长 ~7.5m——秆间距 1.5-2m 即互异）+ 沿秆滞后 0.14·y（悬臂弹性波顶梢滞后——动力学真实特征）
float mosCanePh = mosPhase * 6.28318 + position.x * 0.71 + position.z * 0.47 + position.y * 0.14;
float mosCane = aBend * mosGate * 0.085 * sin(uTime * 1.95 + mosCanePh); // 大挠度悬臂档（vs juniperus 整冠 0.022——4× 摆幅差分；静止弯垂归几何侧零均值纯摆）
// 尺度② 叶簇高频细颤（轻小披针叶簇——19-25 rad/s 高频端 × ≤5mm）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float mosFlutW = 19.0 + 6.0 * mosJitV;
float mosFlutter = aBend * 0.005 * sin(uTime * mosFlutW + mosPhase * 6.28318 + position.y * 1.9);
transformed.xz += vec2(0.894, 0.447) * (mosCane + mosFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(mosCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * mosFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vMosoJit = mosJitV;
vMosoAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元 lerp 直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（**竹叶语言首证——披针簇生聚合卡**；卡域 v∈[2,3)
 * 归一 t = (v−2)/0.97 ∈ [0,1] 卡基〔挂点侧——3a 对账落定〕→ 卡尖，u = 卡内
 * 横向坐标 s = u−0.5 卡心居中；逐卡 jitter 源 = vMosoJit per-card hash——
 * F3 aSeed + aLeafRand GLSL 派生）：
 * 簇生点近卡基放射 2–4 披针单叶并集（主 90° ±14° / 左右 148°/32° ±13° /
 * 第四短叶 90° ±23° 45% 门控〔High〕；左右叶各 88% 存在——两门近反相 ⇒ 在场
 * 叶数结构性 ∈ [2,4]）+ 单叶披针轮廓（aspect 6.9–8.5 实测锚带内逐叶变化 +
 * 先端长渐尖 + 最宽 ≈0.46 中偏基）+ 叶内弧（High）+ **叶域门 mix 形式（域外
 * 恒 −1——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）**+ **导数感知
 * 亚像素退化门**（近景 ≥2px 原值 / 中距亚像素 → 胶囊簇团收敛 + AA 导数化 +
 * 剪影厚度保持——「中距读向 = 簇状披垂面非单叶解析」）。档位：High 4 叶
 * 全形 / Mid 3 叶简版（**第四叶分支整段不拼入**——程序瘦身）/ Low 单团簇
 * 剪影。全 ALU 零 facVnoise（深度同源红线）；fwidth = WebGL2 内建（表面/
 * 深度两 pass 通用）；out 通道无条件覆写（X4000 口径）。
 */
function mosoLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const leafLoop = isHigh ? '4' : '3'; // Mid 3 叶简版 / Low 团剪影（叶并集段不拼入；int 字面量——GLSL int 比较禁 float 混型）
  const curveTerm = isHigh
    ? '    float mosCurve = 0.28 * sin(mosJit * 5.1 + float(mosI) * 1.7); mosAcross += mosCurve * mosTl * mosTl; // 叶内弧（披垂微弯——High only）\n'
    : '';
  const leaf4Branch = isHigh
    ? '    else if (mosSel > 2.5) { mosPh = 1.5708 + (mosJit - 0.5) * 0.80; mosLen = 0.20 + 0.05 * sin(mosJit * 6.28318 + 2.20); mosEx = step(0.55, 0.5 + 0.5 * sin(mosJit * 12.90 + 0.70)); } // 第四短中央叶 45%（2-4 叶谱的 3-4 叶主导）\n'
    : ''; // Mid 第四叶分支整段不拼入（程序瘦身——非死分支保留）
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染（薄叶细线更敏感）。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float mosSolid(float mosA0, float mosRead0) {
  return mix(clamp((mosA0 + (1.0 - mosRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), mosA0, mosRead0);
}
float mosoLeafAlpha(vec2 mosUv, float mosJit, out float mosLh, out float mosIn) {
  mosLh = 0.0; mosIn = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float mosS = mosUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float mosT = clamp((mosUv.y - 2.0) / ${fmt(MOSO_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float mosX = mosS / ${fmt(MOSO_CARD_WL)}; // 长度单位折算（宽/长 0.68966——纵长披垂卡；卡半宽 0.7242）
  float mosEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.062 u 单位 / |grad(u)|
  //（单叶全宽 1.4-1.8cm 细披针——N12 近景 ~2px 细线可辨 / M25 中距 ~1px 亚像素）。门带 (0.9, 2.0)：
  // 近景 >=2px 原值逐位不动（细线叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ mosSolid（H3b）。
  float mosLeafPx = 0.062 / max(fwidth(mosUv.x), 1e-4);
  float mosRead = smoothstep(0.9, 2.0, mosLeafPx);
  // 簇生点（末级小枝顶端——叶簇集生一点 [1][2]；近卡基 + jitter 微移）
  vec2 mosNode = vec2((mosJit - 0.5) * 0.10, 0.16 + 0.05 * sin(mosJit * 5.3 + 1.1));
  // 叶并集（${leafLoop} 叶——主叶恒在 / 左右各 88%（两门近反相 ⇒ 在场叶数 ∈ [2,4]）/ 第四短叶 45% [High]；姿态 jitter = mosJit per-card hash）
  float mosBest = -1.0;
  for (int mosI = 0; mosI < ${leafLoop}; mosI++) {
    float mosSel = float(mosI);
    // 姿态角（卡基放射扇：主叶 90 度 ±14 / 左 148 / 右 32 ±13 / 四 90 ±23 度）
    float mosPh = 1.5708 + (mosJit - 0.5) * 0.50;
    float mosLen = 0.30 + 0.06 * sin(mosJit * 6.28318 + 1.30);
    float mosEx = 1.0;
    if (mosSel > 0.5 && mosSel < 1.5) { mosPh = 2.5830 + (0.5 - mosJit) * 0.44; mosLen = 0.25 + 0.05 * sin(mosJit * 6.28318 + 3.70); mosEx = step(0.12, 0.5 + 0.5 * sin(mosJit * 12.90 + 2.60)); } // 左叶 88%
    else if (mosSel > 1.5 && mosSel < 2.5) { mosPh = 0.5585 + (mosJit - 0.5) * 0.44; mosLen = 0.25 + 0.05 * sin(mosJit * 6.28318 + 5.10); mosEx = step(0.12, 0.5 + 0.5 * sin(mosJit * 12.90 + 5.80)); } // 右叶 88%
${leaf4Branch}    vec2 mosDir = vec2(cos(mosPh), sin(mosPh));
    vec2 mosQ = vec2(mosX, mosT) - mosNode;
    float mosAlong = dot(mosQ, mosDir);
    float mosAcross = dot(mosQ, vec2(-mosDir.y, mosDir.x));
    float mosTl = mosAlong / mosLen;
${curveTerm}    // 披针单叶轮廓（实测锚 aspect 6.9-8.5 带内逐叶）：最宽 ~0.46 中偏基（pow(tl,0.92) 峰位基偏）+ 先端长渐尖（尖半指数 0.72 缓收）+ 窄基快展（基半指数 1.55）
    float mosAsp = mix(${fmt(MOSO_LEAF_ASP_LO)}, ${fmt(MOSO_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(mosJit * 6.28318 + mosSel * 2.399));
    float mosHw = mosLen / (2.0 * mosAsp) * pow(max(sin(3.14159 * pow(clamp(mosTl, 0.0, 1.0), 0.92)), 0.0), mix(1.55, 0.72, smoothstep(0.0, 0.55, mosTl)));
    mosHw = mix(mosHw, 0.055, (1.0 - mosRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距簇状披垂面」）
    float mosInL = step(0.0, mosTl) * step(mosTl, 1.0) * mosEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float mosE = mix(-1.0, mosHw - abs(mosAcross), mosInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    mosEdge = max(mosEdge, mosE);
    if (mosE > mosBest) { // 最近叶归属（变奏色层消费——叶级 hue/luma 源）
      mosBest = mosE;
      mosLh = 0.5 + 0.5 * sin(mosJit * 6.28318 + mosSel * 2.399 + 0.7);
      mosIn = mosInL;
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float mosAa = max(0.012, fwidth(mosEdge) * (1.0 - mosRead));
  return mosSolid(clamp(mosEdge / mosAa + 0.5, 0.0, 1.0), mosRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距披垂簇块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only）
  float mosE = 1.0 - length(vec2(mosX / 0.50, (mosT - 0.46) / 0.44));
  float mosDip = 0.22 * exp(-dot(vec2(mosX / 0.16, (mosT - 0.18) / 0.14), vec2(mosX / 0.16, (mosT - 0.18) / 0.14)));
  mosE -= mosDip; // 簇生点侧微缺（卡基附着端收口）
  mosIn = step(0.0, mosE);
  mosLh = mosJit;
  return clamp(mosE / max(0.02, fwidth(mosE)) + 0.5, 0.0, 1.0);
}
`;
  return isHigh || isMid ? head + leafUnion : head + lowBlob;
}

/**
 * 深度 alpha 域路由（卡影深度材质）：**v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF**
 * （F2 阈值本地常量同值——3a 对账）。单返回 + 声明处初始化（T021.8
 * X4000 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 * 单域守卫（F3 管组 aLeafRand = ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫模式结构性
 * 不可用——v 域隔离 = 3a uv 契约唯一防线，缺口候选①记档）。**不随 preset
 * 分叉**（powder = 纯色层——SDF alpha 跨 preset 逐字恒同的结构性保证）。
 */
const MOSO_DEPTH_ALPHA = /* glsl */ `
float mosoDepthAlpha(vec2 mosUv, float mosJit) {
  float mosD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (mosUv.y >= ${fmt(MOSO_UV_DOMAIN_GATE)}) {
    float mosDLh = 0.0; float mosDIn = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读）
    mosD = mosoLeafAlpha(mosUv, mosJit, mosDLh, mosDIn);
  }
  return mosD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长——3a 对账落定）→ 节号 n(t) = nodeCount·φ(t)/Φ
 * ——internode 曲线组（base 0.18 / mid 1.75 / tip 0.50 / peak 0.55——**profile
 * 身份组直读字面量**，槽间恒等合法）分段线性近似的 ln 解析积分（「基密-中长-
 * 梢短」→ 节距 v 域非均匀 → 节号非线性单调）；n(1) = nodeCount 恒等（A5 归一
 * 不变量材质侧镜像——测试 JS 镜像锁）。分段线性 vs 3a 幂插值偏差 ∈ 环带视觉
 * 容差（High 真节几何构件承载节位——材质环带仅增强；缺口候选⑤）。
 */
const MOSO_NODE_PHASE = /* glsl */ `
float mosoNodeNum(float mosT) {
  float mosA1 = ${fmt((MOSO_SLOT0_PROFILE.internode.internodeMidRatio - MOSO_SLOT0_PROFILE.internode.internodeBaseRatio) / MOSO_SLOT0_PROFILE.internode.internodePeakPos)};
  float mosA2 = ${fmt((MOSO_SLOT0_PROFILE.internode.internodeTipRatio - MOSO_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - MOSO_SLOT0_PROFILE.internode.internodePeakPos))};
  float mosP = ${fmt(MOSO_SLOT0_PROFILE.internode.internodePeakPos)};
  float mosR0 = ${fmt(MOSO_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float mosR1 = ${fmt(MOSO_SLOT0_PROFILE.internode.internodeMidRatio)};
  float mosR2 = ${fmt(MOSO_SLOT0_PROFILE.internode.internodeTipRatio)};
  float mosPhi1p = log((mosR0 + mosA1 * mosP) / mosR0) / mosA1;
  float mosPhiTot = mosPhi1p + (log(mosR2) - log(mosR1)) / mosA2;
  float mosPhi = mosT < mosP
    ? log((mosR0 + mosA1 * mosT) / mosR0) / mosA1
    : mosPhi1p + (log(mosR1 + mosA2 * (mosT - mosP)) - log(mosR1)) / mosA2;
  return ${MOSO_SLOT0_PROFILE.nodeCount.toFixed(1)} * mosPhi / mosPhiTot; // n(1) = 60 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「上面深绿 / 下面淡绿」[1][8] Verified——
 *  gl_FrontFacing 路由〔tree3a 叶背粉绿先例法〕：正面 = 近轴 leafUpper /
 *  背面 = 离轴 leafLower；色锚单源 import 绝对赋值） */
const MOSO_LEAF_HEAD = /* glsl */ `
// moso:leaf —— 披针簇生聚合卡 SDF 裁切 + 两面色基色（近轴深绿 ↔ 离轴淡绿——gl_FrontFacing 双面路由；jitter 源 vMosoJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float mosLh; float mosIn;
float mosAlpha = mosoLeafAlpha(vUv, vMosoJit, mosLh, mosIn);
diffuseColor.a = mosAlpha;
mosCardAlpha = mosAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafUpperLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面（近轴）深绿 / 下面（离轴）淡绿——Spec §5 Verified 双锚）
`;

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——竹林叶色层次 + 明度 ±4%；变奏源 = SDF 最近
 *  叶归属 hash——叶级独立变奏） */
const MOSO_LEAF_VAR = /* glsl */ `
float mosHueT = 0.5 + 0.5 * sin(mosLh * 6.28318 + vMosoJit * 4.71);
vec3 mosHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), mosHueT); // 冷绿↔暖黄绿（常绿竹叶色层次——竹林叶色微差常态）
float mosLuma = 0.96 + 0.08 * sin(mosLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.41 的冠带门：下段裸秆带冠下
 *  叶暗、冠带内亮度恢复；树高锚同源换算） */
const MOSO_LEAF_SHADE = /* glsl */ `
float mosShade = clamp((vTreePos.y * ${MOSO_WIND_H_SCALE} - ${fmt(MOSO_BRANCH_MID)}) / 0.34, 0.0, 1.0); // 冠带门（枝下高域中值 0.41——枝盘叶簇主带；带宽 0.34）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.42m 丛级簇聚；Mid/Low 去） */
const MOSO_LEAF_CLUMP = /* glsl */ `
mosClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 2.4 + vec2(61.3, 47.9));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const MOSO_LEAF_MUL_HIGH = /* glsl */ `
vec3 mosMul = mosHue * mosLuma * (0.82 + 0.18 * mosShade) * (0.95 + 0.10 * mosClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= mosMul;
`;
const MOSO_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 mosMul = mosHue * mosLuma * (0.82 + 0.18 * mosShade);
diffuseColor.rgb *= mosMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。**0.30 草质带同值档**（值域链 nandina 0.24 < zeph 0.26 < oph
 *  0.28 < moso 0.30 = iris = hem 0.30 < hosta 0.32 < misc 穗 0.36——薄披针
 *  纸质叶背光透亮，草质带 iris/hem 同值档；叶小光路短保守不越 hosta 位）+
 *  黄绿透光色 + jitter 变奏。 */
const MOSO_LEAF_TRANSLUCENCY = /* glsl */ `
// moso:leaf —— 背光透射（0.30 草质带同值档——薄披针纸质叶竹林逆光透亮读向；黄绿透光）
#if NUM_DIR_LIGHTS > 0
  float mosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float mosTransVar = 0.60 + 0.40 * sin(vMosoJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(mosBackF, 3.0) * mosTransVar * mosCardAlpha * 0.30;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vMosoAgeT = 管组 aLeafRand ageT 直读
 *  透传；leafCard 片元用子集手写——vMosoJit 顶点写 culm 片元零消费不入声明） */
const MOSO_CULM_FRAG_DECLARE = /* glsl */ `
varying float vMosoAgeT;
varying vec3 vTreePos;
`;

/** 龄相段（三档共用）：per-culm 龄相 t_age = vMosoAgeT **直读单源**（管组
 *  aLeafRand = 3a 烘焙 per-culm ageT 常值——posHash × culmAgeMix 谱宽已含，
 *  材质零重算零 uniform；1 = 老秆端） */
const MOSO_CULM_AGE = /* glsl */ `
float mosAgeT = clamp(vMosoAgeT, 0.0, 1.0); // per-culm 龄相直读（3a 烘焙 ageT——Step 2 模块头设计②单源通道；缺省属性 0 = 幼端安全）
`;

/** 白粉色层段（preset 路由——零几何差分纯材质路由）：幼端集中提亮向
 *  culmPowder。default = 微白弱档（幼龄秆近景微白——常态竹林新竹少数相共用
 *  统计位）；powder = 观秆变体强档 + 幼端集中更缓（pow 1.8 覆盖更宽）。 */
const mosoCulmBloom = (preset: MosoCardPresetId): string => (preset === 'powder'
  ? /* glsl */ `
float mosBloom = pow(1.0 - mosAgeT, 1.8) * 0.58; // powder 卡：厚白粉强档（「幼秆密被厚白粉」——新竹白粉相观秆变体；幼端集中缓衰减覆盖宽）
`
  : /* glsl */ `
float mosBloom = pow(1.0 - mosAgeT, 2.6) * 0.16; // default 卡：幼龄秆近景微白弱档（「幼秆微白」共用统计位——常态竹林新竹少数相）
`);

/** 秆色合成（三档共用骨架——龄相 lerp + 白粉提亮） */
const MOSO_CULM_COLOR = /* glsl */ `
vec3 mosCulm = mix(${v3(culmYoungLinear)}, ${v3(culmOldLinear)}, mosAgeT); // per-culm 龄相 lerp（幼秆绿 → 老秆绿黄——竹林常年异龄混生 [6][10] 秆色读向主锚）
mosCulm = mix(mosCulm, ${v3(culmPowderLinear)}, mosBloom); // 白粉色层（preset 路由幅度——色锚单源）
`;

/** 节环带 + 节间微色调（High 双环版——「节部两道环」箨环/秆环 + 枝盘段强门控
 *  + 逐节间微色 ±2.5% + 环宽 fwidth AA 化〔亚像素环保持 1px 暗线〕；Mid 单
 *  环版编译期替换） */
const mosoCulmRings = (level: ProceduralLevel): string => {
  const twoRing = level === 'high'
    ? `
  float mosRing2 = 1.0 - smoothstep(mosRingW, mosRingW * 1.9, abs(mosRingNear - 0.062)); // 第二道环（秆环——偏移 0.062 节距；中距与主环合并为单节读向 Spec §7）
`
    : '';
  const twoMul = level === 'high'
    ? ' - 0.08 * mosRing2'
    : '';
  return /* glsl */ `
float mosNodeN = mosoNodeNum(vUv.y); // 节号反解（材质承载节感——Mid 并入轮廓后节感主载体；Low 不编译本段）
float mosRingNear = min(fract(mosNodeN), 1.0 - fract(mosNodeN)); // 距最近节位三角距离（0 = 节线）
float mosRingW = max(0.012, fwidth(mosRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float mosRing1 = 1.0 - smoothstep(mosRingW, mosRingW * 2.5, mosRingNear); // 主环（箨环隆起——暗带）${twoRing}
float mosBranchG = smoothstep(${fmt(MOSO_BRANCH_MID - 0.07)}, ${fmt(MOSO_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段强 / 裸秆段弱门控（「无分枝节两环弱、分枝节更强隆起」[1][2][3]——枝下高域中值 0.41 过渡带）
float mosRingAmp = 0.55 + 0.45 * mosBranchG;
mosCulm *= 1.0 - (0.14 * mosRing1${twoMul}) * mosRingAmp; // 两道环暗带（箨环 0.14 / 秆环 0.08——× 枝盘门控）
float mosIntTint = 0.5 + 0.5 * sin(floor(mosNodeN) * 2.399 + vMosoAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
mosCulm *= 0.975 + 0.05 * mosIntTint;
`;
};

/** 节间分枝侧浅纵沟（High only 弱档——Spec §7 近景文献特征；沟 u 位 0.5 近似
 * 〔3a 方位律无 u 对齐承诺——对账记档〕；节间内 only×枝盘段） */
const MOSO_CULM_GROOVE = /* glsl */ `
float mosGroove = (1.0 - smoothstep(0.06, 0.16, abs(vUv.x - 0.5))) * mosBranchG * (1.0 - mosRing1); // 分枝侧单侧浅沟（周向 u 0.5 位——弱档；节环处中断）
mosCulm *= 1.0 - 0.05 * mosGroove;
`;

/** 秆面微变（High 1× vnoise ±2.5%——光滑绿秆微光变破均匀；「无裂纹皱褶谱系」
 *  absence：零沟脊零皮孔零剥落） */
const MOSO_CULM_TONE = /* glsl */ `
float mosTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(71.3, 53.9)); // 秆面微变（周向 3 周波 + 纵向 0.8〔~1.5m 波长〕——±2.5% 光滑微变）
`;

/** 合成·High（龄相 + 白粉 + 双环 + 节间色 + 浅沟 + 微变 + 干基弱暗化） */
const MOSO_CULM_MUL = /* glsl */ `
mosCulm *= vec3(0.975 + 0.05 * mosTone); // 光滑微变 ±2.5%
mosCulm *= mix(vec3(1.0), vec3(0.93, 0.94, 0.93), (1.0 - smoothstep(0.30, 1.20, vTreePos.y)) * 0.5); // 干基弱暗化（枝下裸秆近地段——12.5m 锚等比带 0.3-1.2m）
diffuseColor.rgb = mosCulm;
`;

/** 合成·Mid（龄相 + 白粉 + 单环 + 节间色——中距身份 = 节间分段 + 龄相混置） */
const MOSO_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = mosCulm;
`;

/** 合成·Low（龄相 + 白粉 only——远距「整体绿-绿黄混合调」；零噪声零环带） */
const MOSO_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = mosCulm;
`;

/** 背光透射·秆域（实心低透 0.06——密实秆壁绿秆微透光感；远低于一切叶位） */
const MOSO_CULM_TRANSLUCENCY = /* glsl */ `
// moso:culm —— 背光微透（0.06 实心低透——密实秆壁；绿秆微透光感）
#if NUM_DIR_LIGHTS > 0
  float mosBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.34, 0.52, 0.26) * directionalLights[0].color * pow(mosBackF, 3.0) * 0.06;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：节环/节间分段读向（节相位反解材质承载
 * ——Mid 并入轮廓后节感主载体）+ per-culm 龄相 lerp（管组 aLeafRand = 3a
 * 烘焙 ageT 直读单源）+ **白粉 preset 色层路由**（default 微白 0.16 ∥
 * powder 强档 0.58——零几何差分纯材质路由）+ 光滑绿秆 absence（零沟脊零皮孔
 * 零剥落——bambooShapeProfile「光滑绿秆无裂纹皱褶谱系」判读）。level 分档
 * （缺省 'high'）：Mid 单环（去 ring2/浅沟/微变/暗化/噪声库）；Low 龄相 +
 * 白粉 only（去环带——远距节律归几何秆列 + 龄相混色）。风动与卡同公式同相位
 * （aBend = 烘焙模态权重——管组基部 0 → 秆基恒静；悬臂摆 = 梢段大挠度）。
 * 底参：culmYoung 绿（记账位——GLSL 域内龄相 lerp 绝对赋色）/ m 0 /
 * r 0.42 竹皮光洁档（竹表皮硅质光滑亮于革质叶面带——链位记档；白粉区
 * 经 roughnessmap 注入 +0.10）/ FrontSide（秆管闭合实体——无裁切无
 * alphaTest）。
 */
export function createMosoCulmMaterial(
  level: number | string = 'high',
  preset: MosoCardPresetId | string = 'default',
  _profile: BambooShapeProfile = MOSO_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeMosoLevel(level);
  const presetId = normalizeMosoPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: MOSO_CULM_YOUNG_COLOR, // 幼秆绿（记账位——GLSL 域内龄相 lerp 绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.42, // 竹皮光洁档（竹表皮硅质光滑亮——camphor 0.50 革质亮带的亮侧独立值记档）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位/沟域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const ringBody = lv === 'low' ? '' : mosoCulmRings(lv); // Low 去环带（节纹理退化——裁定 5）
  const grooveBody = lv === 'high' ? MOSO_CULM_GROOVE : '';
  const toneBody = lv === 'high' ? MOSO_CULM_TONE : '';
  const mulBody = lv === 'high' ? MOSO_CULM_MUL : lv === 'mid' ? MOSO_CULM_MUL_MID : MOSO_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.06 * mosRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.42 + mosBloom * 0.10${ringRough}, 0.05, 1.0); // 白粉区微糙（粉面+柔毛弱档）${lv === 'low' ? '（Low 无环带项）' : '+ 节环带微糙'}`;
  const body = `${MOSO_CULM_AGE}
${mosoCulmBloom(presetId)}
${MOSO_CULM_COLOR}
${ringBody}${grooveBody}${toneBody}${mulBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（Mid/Low 零采样零库）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MOSO_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${MOSO_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${MOSO_CULM_FRAG_DECLARE}
${lv === 'low' ? '' : MOSO_NODE_PHASE}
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
        `${MOSO_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `moso:culm${levelKeySuffix(lv)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**披针簇生聚合卡 SDF**（竹叶语言首证——
 * 2–4 披针单叶并集 + 亚像素退化门中距簇团收敛）+ **两面色**（gl_FrontFacing
 * 路由 leafUpper/leafLower 双锚——「上面深绿 / 下面淡绿」[1][8] Verified）+
 * 逐叶变奏 + 透射 0.30 草质带。level 分档（缺省 'high'）：Mid = 3 叶简版
 * （去叶团去噪声库）；Low = 团剪影 + 去透射（片元零噪声先天成立）。**不随
 * preset 分叉**（叶面跨卡恒等——「叶绿秆青同卡承载」裁定 7：双卡差分全在秆
 * 色层；两卡 GLSL 逐字恒同——powder 零几何差分的结构性保证）。风动两尺度同秆
 * （aBend = 挂点弧长卡位权重——悬臂随秆 + 高频细颤）。
 * 底参：leafUpper 深绿（记账位——GLSL 域内两面路由绝对赋色）/ m 0 /
 * r 0.48 薄叶微泽档（竹叶表面平滑略亮——0.46-0.50 薄革质亮带中值独立记档；
 * 背面 +0.05 微糙〔叶背柔毛弱档〕）/ DoubleSide（卡面双面可见——两面异色
 * 路由）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。
 */
export function createMosoLeafCardMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = MOSO_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeMosoLevel(level);
  const material = new THREE.MeshStandardMaterial({
    color: MOSO_LEAF_UPPER_COLOR, // 近轴深绿（记账位——GLSL 域内两面路由绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.48, // 薄叶微泽档（竹叶表面平滑略亮——革质光亮带内独立值记档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = mosoLeafSdfSource(lv);
  const varBody = lv === 'high'
    ? MOSO_LEAF_HEAD + MOSO_LEAF_VAR + MOSO_LEAF_CLUMP + MOSO_LEAF_SHADE + MOSO_LEAF_MUL_HIGH
    : MOSO_LEAF_HEAD + MOSO_LEAF_VAR + MOSO_LEAF_SHADE + MOSO_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透射注入）
  const domainVars = 'float mosCardAlpha = 1.0; float mosClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MOSO_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${MOSO_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vMosoJit;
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
roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.05 + (mosClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.05（叶背柔毛弱档）+ 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${MOSO_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `moso:leaf${levelKeySuffix(lv)}`;
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（F2 阈值本地常量同值——域路由单守卫）+ alphaTest 0.5。SDF alpha
 * 与卡表面材质共享同一 GLSL 生成器串（同档同串——表面改叶形深度自动同步）；
 * jitter = MOSO_CARD_JIT_EXPR 共享表达式（与表面 MOSO_WIND 逐字同串——影/
 * 表面叶形逐位一致前提）；**不随 preset 分叉**（powder 纯色层——SDF alpha
 * 跨 preset 逐字恒等 + 秆实心 = 深度色无关；Runtime 跨卡共享一份）。**深度
 * 片元不挂噪声库**（SDF 串零 facVnoise）；风动不进 depth pass（静态影取舍沿
 * 先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写双面；alphaTest
 * 由 shadowMap 按主材质 alphaToCoverage 覆写 0.5（与本值一致）。
 */
export function createMosoCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = MOSO_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizeMosoLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = mosoLeafSdfSource(lv); // 档内与表面一致（4 叶 / 3 叶 / 团）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vMosoJit; // SDF jitter 源（与表面 MOSO_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vMosoJit = ${MOSO_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vMosoJit;
${sdf}
${MOSO_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = mosoDepthAlpha(vUv, vMosoJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（F2 阈值）`,
    );
  };
  material.customProgramCacheKey = () => `moso:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_moso 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——miscanthus
 *  { scape; canopy; canopyDepth } 同构，组序 [秆, 卡] 对位 mergeGeometries 层序） */
export interface MosoMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createMosoMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口按此解构调用）。
 * preset 双路由：culm 随 preset 色层分叉（default 微白 ∥ powder 强档——零几何
 * 差分）；canopy 不随 preset（叶面跨卡恒等）；canopyDepth 不随 preset（两卡
 * 共享深度链）。level 宽型收（number | string——normalizeMosoLevel 语义路由）。
 * 每次调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）。
 */
export function createMosoMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: MosoCardPresetId = 'default',
): MosoMaterialsBundle {
  return {
    culm: createMosoCulmMaterial(level, preset, profile),
    canopy: createMosoLeafCardMaterial(level, profile),
    canopyDepth: createMosoCardDepthMaterial(level, profile),
  };
}
