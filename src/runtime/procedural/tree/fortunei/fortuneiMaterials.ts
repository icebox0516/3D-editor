/**
 * runtime/procedural/tree/fortunei/fortuneiMaterials —— 菲白竹（*Pleioblastus
 * fortunei*，asset_bamboo_fortunei，竹族第六成员·地被竹域界首证 + 观叶条纹
 * 差分主位〔族内首例叶面材质差分身份位〕+ 地被片植消费语境承证位）竹秆 /
 * 披针簇生叶卡（白条纹载波主位）/ 卡影深度材质（T030.6 Step 3b，竹族材质
 * 族内第六例——**族内首例观叶条纹主位 + 双卡 default ∥ striped 龄相特化
 * 第四型**）。
 *
 * 职责：复制 moso/nigra/multiplex/propinqua/ventricosaMaterials（T030.1–5
 * Step 3b）已验收的配方方法全套纪律（onBeforeCompile 注入工厂：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰 / 深度材质同源 GLSL / 风动两尺度 / 档位递减），
 * 物种配方按菲白竹自己的 Reference Spec 换装——Spec
 * docs/research/fortunei-reference.md **@1.0**（消费摘要区为生产输入；条纹
 * 形态/龄相/叶两面/秆色弱谱差异面下钻 §4/§5）。
 *
 * 【与五先例的复制改造差异面清单（每项 Spec/任务书 Step 1 裁定锚）】
 *   ① **观叶条纹 = 叶面材质主位（位 2 裁定——族内首例叶面材质差分身份位）**：
 *      白/浅黄纵条纹 = 叶卡 SDF **最近叶归属域的横向条带载波**（多条平行纵条
 *      5–10 条/叶、叶基贯通叶尖〔条带沿叶长轴方向——横向坐标 across 归一带
 *      化〕、中脉两侧〔across 全宽域〕、单条 1–5mm 级——Spec §4 照片三槽
 *      双问承证）+ per-leaf hash 条纹相位/覆盖强度（叶间波动 20–80% §4 →
 *      cov = mix(0.25, 0.85, perLeafHash)）+ 色相谱浅黄 ↔ 近白（FRPS=FOC
 *      直句；**生产主调偏白端**〔照片三槽乳白—近白 §4 承证——white 基 ×
 *      yellow 混入 0.35 权重〕，黄端谱内变体经 per-leaf hash 统计混入）+
 *      **龄相弱化「新强老弱/上强下弱」**（§4 双问一致——vTreePos.y 树高锚
 *      归一的上段强化门 mix(0.5, 1.0)；**按 Spec 事实非全龄恒定**——vs
 *      multiplex alphonse 品种级条纹全龄稳定的差异记档）+ **亚像素域去条带**
 *      （band × vftRd 读向因子——远距条纹不可辨防闪烁，归 Low 前的连续退化
 *      位）+ 远距连续花叶混调残量（(1−rd)×amp×0.30——条纹均化读向过渡）；
 *      档位递减（位 2）：High 全读向 → Mid 降载 ×0.75 → Low 整体花叶混色
 *      （零条带零 SDF 域差分——团剪影上统计混调）；**几何级零差分**（条纹 =
 *      色层读向非结构差异——dualCard 几何恒等型沿族不变，深度 SDF 跨卡
 *      恒等）。
 *   ② **双卡 default 常态混龄相 ∥ striped 条纹强化相（位 3——龄相特化第四
 *      型记档候选）**：default = 常态地被相（条纹 + 新强老弱梯度内嵌——
 *      cov 带 [0.25, 0.85] §4 叶间波动谱）∥ striped = 条纹增强重映射（
 *      cov 带抬升 [0.55, 1.0] + 黄端混入减半偏白强化——「部分叶近半白」§4
 *      承证；对位 powder 幼相特化型同型第三例——龄相档差非品种差〔菲黄竹
 *      黄端+季相转绿种级域外 §6 不入卡谱〕）；**culm/leaf 两面材质随卡分叉
 *      （Step 1 位 3：卡承载 = culm/叶材质色层路由随卡分叉 + geometry/深度
 *      跨卡恒等）**——leaf = 条纹载波主位分叉、culm = 退化条痕弱读向分叉
 *      （差异③）。
 *   ③ **秆材质 = 弱化退化档语义（观叶主位的非承重侧）**：**弱谱两点 lerp**
 *      幼秆黄绿 #6f8f5a (111,143,90) ↔ 老秆淡绿黄 #8a9a60 (138,154,96)——
 *      **族内谱端色差最小档**（志书秆色仅「光滑无毛」未载色相 §5，照片黄绿
 *      —淡绿 Single-source 不承重 → 弱谱两端工程锚；**身份主位 = 观叶条纹
 *      非秆色**——秆被叶幕完全遮蔽 §3 照片双问）+ **单环最平档**（「竿环较
 *      平坦或微有隆起」FRPS=FOC 双源 Verified——nodeRidgeScale 0.4 族内最
 *      平位的色侧读向：环深 0.26 低档乘法暗化 multiplex 型，无 ring 颜色锚
 *      键——8 键冻结表无节环键，弱环不入色锚面）+ **宿存箨近景节部色差读向
 *      候选**（「箨鞘宿存」FRPS=FOC [1][2] 族内例外位——Step 1 可选器官
 *      判定段：dm 级秆近景节部细节候选归 3b 材质面色差读向，ventricosa 绢毛
 *      白环先例同型；节侧偏移浅色带 ×0.12 提亮 + 照片「节部或有浅色环」[9]
 *      Single-source 弱读向——High only）；striped 卡 culm 分叉 = **退化条痕
 *      弱读向**（周向 7 周波 vnoise 纵条提亮 ≤6%——细秆条痕退化位工程弱读向
 *      非现实锚记档，观叶条纹的秆侧退化回声；High/Mid 注入〔multiplex
 *      alphonse Mid 条纹承重同判——striped 卡 Mid 保留库〕/ default 零库）。
 *   ④ **叶簇卡 = 披针簇生 7 叶谱（工程定档——每小枝 4–7 叶 FRPS=FOC
 *      Verified §2 族内叶数最多位）**：主叶 + 内对 ±34° + 中对 ±62° 恒在 +
 *      外对 ±82° 各 92% 存在门 ⇒ 在场 ∈ [5, 7] ⊂ Verified [4,7]（工程定档
 *      带——密度横照上段归族门）；单叶披针 6–15 × 0.8–1.4cm（Verified §2
 *      长宽比端值换算 ≈5–12 Inferred——SDF 内单叶轮廓锚）；**叶两面白色柔毛
 *      下表面较密**（FRPS=FOC Verified §4——**叶背密毛族内独有位**）：正面
 *      leafGreen 绿底 ↔ 背面 leafLower 灰绿（毛被哑光读向——背面微糙 +0.06
 *      + 提亮）+ **条纹两面恒在**（叶面条纹双面可读——两面色差为底色路由
 *      非条纹门）；亚像素门叶全宽输入 0.032 u 单位（叶宽 0.8–1.4cm——
 *      propinqua 0.048〔1–2cm〕的同式缩小档）。
 *   ⑤ **零白粉/零紫黑/零畸形段**：absence 不编造（无粉带位无证据——「光滑
 *      无毛」直句；nigra 紫黑谱 / ventricosa 畸形段窗 / propinqua 基部暗紫
 *      复制改造零残留）。
 *   ⑥ **树高锚 0.40 m 同源 + 矮化域两尺度权重再平衡（位 8）**：
 *      FORTUNEI_TREE_HEIGHT = slot-0 heightDomain [0.3, 0.2] 域中值直读 =
 *      **0.40 m（族内最小锚第六数据点）**；**aBend 悬臂响应弱化**（1–2mm
 *      细秆 dm 级——秆级低频大挠度幅度 0.085 × 0.45 = 0.03825 m 绝对弱化
 *      档；沿族语义值的矮化域再平衡工程系数记档——回调位归主代理裁定窗）×
 *      满秆门控 smoothstep(0.0, 0.72)（branchStart [0.08,0.12] 满秆低段
 *      ——multiplex/ventricosa 同判）；**叶簇高频细颤相对增强**（4–7 叶/
 *      小枝族内最多位——幅度 0.007 m〔先例 0.005 的增强档〕× 21–27 rad/s
 *      高频端上移）；**空间波波长 ~3.5 m**（x 1.82 / z 1.21——丛径 0.7m
 *      密集圆丘丛相 §3 适配〔ventricosa 同丛径同值〕）；沿秆相位滞后梯度
 *      按归一秆高等比（0.14 × 12.5/0.4 = 4.375 rad/m——全秆滞后恒量 1.75
 *      rad 悬臂模态沿归一秆高分布语义；细颤同则 1.9 × 12.5/0.4 = 59.375）；
 *      **树高锚偏差谱系第六数据点归族门复核位**（矮化定域或再放大——预判
 *      记档不预裁；回调位归主代理裁定窗不预判不回调——nigra O-3 / multiplex
 *      O-4 / propinqua O-5 / ventricosa O 位先例）；干基暗化带 0.0096–0.0384
 *      m（0.4m 锚等比 moso 0.30–1.20）；秆域透射 0.06（绿秆微透——
 *      moso/propinqua/ventricosa 同值档）。
 *   ⑦ **秆面「光滑无毛」→ roughness 0.42 竹皮光洁档**（FRPS=FOC [1][2]——
 *      moso/propinqua/ventricosa 0.42 同值档独立记档；环带微糙 +0.06）；
 *      节间微色 ±2% / 秆面微变 ±2%（弱谱保守档——multiplex/propinqua/
 *      ventricosa 同值）。
 *   ⑧ **叶幕透射 0.30 草质带同值档**（竹族叶位同值链五例 + 本种第六例；
 *      黄绿透光色族同值档记档；条纹面不进透射域——条纹为反射色层读向）。
 *
 * 【与几何侧（fortuneiGeometry 3a 并行交付、本 Step 会话内已落盘）的冻结
 *    接口对账（F1–F5；本文件 = 3b 侧实现——F2 双域常量本地字面量与 3a 导出
 *    FORTUNEI_UV_DOMAIN_THRESHOLD 1.5 / FORTUNEI_CARD_V_DOMAINS 逐位同值，
 *    测试 import 几何侧导出双锁【propinqua Step 3b「3a 会话内落地后补齐」
 *    先例同型——本件 3a 落盘后直接双锁，无补齐轮】）】
 *   - **F5 工厂签名冻结（与 3a 派遣简报一致）**：
 *     `createFortuneiMaterials(profile: BambooShapeProfile, level: number |
 *     string, preset: FortuneiCardPresetId)` → 材质组
 *     `FortuneiMaterialsBundle { culm; canopy; canopyDepth }`（culm = 秆组
 *     MeshStandardMaterial / canopy = 卡组 MeshStandardMaterial /
 *     canopyDepth = mesh 级 customDepthMaterial 双域路由 MeshDepthMaterial；
 *     组序 [秆, 卡] 对位——五前成员 F5 同构）。内部三件分立工厂导出
 *     （createFortuneiCulmMaterial / createFortuneiLeafCardMaterial /
 *     createFortuneiCardDepthMaterial）。每次调用全部 new（D17 所有权随调用
 *     移交）。level 宽型收（number | string——'canopy' = 非构建档最近配方
 *     low，未知值含数字一律回退 high）。preset 宽防御路由（'striped' 直配 /
 *     其余恒 default——D44 默认卡零变化口径）。
 *   - **F1 色锚单源（冻结）**：GLSL 绝对赋值零手写 hex——六消费值（culmYoung
 *     0x6f8f5a / culmOld 0x8a9a60 / leafGreen 0x4d7c46 / leafLower 0x8fae86 /
 *     leafStripeWhite 0xdfe8d8 / leafStripeYellow 0xcfd39a）全部 import
 *     FORTUNEI_PRESET_COLOR_ANCHORS 经 THREE.Color sRGB→linear 换算注入；
 *     crown/crownStriped 双行归 3c CROWN_PRESETS 双卡消费（本文件零 GLSL
 *     消费不导入——ventricosa 单卡后回归双卡双行）。
 *   - **F2 uv v 域（3a 已导出单源——测试双锁）**：秆管域 [0, 0.97] ⊂ [0,1) ∥
 *     叶簇卡域 [2.0, 2.97] ⊂ [2,3)，判别阈值 1.5——本地常量
 *     FORTUNEI_UV_DOMAIN_GATE = 1.5 与卡域窗口 0.97（与 fortuneiGeometry
 *     3a 导出值逐位同值——测试 import 双锁，两侧域值漂移即红）。
 *   - **F3 attribute 契约（3a 承诺——逐位消费）**：aSeed + aBend + aLeafRand
 *     三 attribute 并存（零新增 attribute 名）：aSeed = 实例级个体相位（池
 *     注入；普通 Mesh 缺省 0 → 常数相位安全）；aBend = 3a 烘焙逐顶点风动
 *     权重（管组 = (归一弧长)² 悬臂模态 / 卡组 = 挂点节弧长位 hw）；aLeafRand
 *     = 3a 烘焙统计宿主（管组 = per-culm 龄相参数 ageT 常值〔posHash ×
 *     culmAgeMix 谱宽已含〕/ 卡组 = per-card posHash jitter）；卡 jitter =
 *     (aSeed + aLeafRand) GLSL hash；per-culm 龄相 = ageT varying 直读
 *     （vFortuneiAgeT = aLeafRand）。
 *   - **F4 cacheKey**：customProgramCacheKey 含 level 与 preset 唯一（
 *     culm 6 键 = level × preset / leafCard 6 键 = level × preset〔**条纹
 *     主位在叶——leaf 随卡分叉 = 本资产与 multiplex〔leaf 零分叉〕的键集
 *     差异记档〕/ depth 3 键〔**深度零 preset 分叉——SDF alpha 跨卡恒等的
 *     结构性保证**〕——全 15 键互异）。
 *   - 结构计数/身份类 profile 字段（nodeCount 22 / internode 全组〔族值
 *     通性曲线 0.18/1.75/0.50/0.55 零改型〕/ 卡宽长宽比域中值 / branchStart
 *     域中值）槽间恒等 → 字面量注入合法；槽差异连续字段（culmAgeMix 等）
 *     已由几何烘焙进 attribute，材质 program 字面量零槽依赖。
 *
 * 【竹叶 SDF——披针簇生聚合卡 + 最近叶条纹载波（族内第六例：7 叶谱工程定档
 *    + 观叶条纹第一例）】
 *   卡结构沿五先例全套（簇生点近卡基放射 + 披针单叶轮廓 + 叶内弧〔High〕+
 *   叶域门 mix 形式红线 + 导数感知亚像素退化门 + Low 团剪影），本资产差异：
 *   ① 叶并集 = **7 叶循环**（主叶恒在 90°±14° + 内对 ±34° + 中对 ±62° 恒在
 *   + 外对 ±82° 各 92% 存在门 ⇒ 在场叶数结构性 ∈ [5,7]——**每小枝 4–7 叶
 *   Verified §2 族内叶数最多位的工程定档**〔带内取 5–7 主窗——上段 4 叶
 *   与下段密度读向归族门〕）；Mid = 7 叶简版去叶内弧；Low = 单团簇剪影；
 *   ② **单叶 aspect 5.0–12.0**（Spec §2「披针形，长 6–15cm、宽 8–14mm」
 *   长宽比端值换算 Inferred——族内宽域中位〔propinqua 4.7–10.5 邻位〕）；
 *   亚像素门叶全宽输入 0.032 u 单位（叶宽 0.8–1.4cm——propinqua 0.048
 *   〔1–2cm〕同式缩小档）；③ **条纹载波 = SDF out 参数扩展**（最近叶归属
 *   时同步输出 vftStW〔最近叶横向归一坐标 −1..1——条带化基〕/ vftStH
 *   〔per-leaf 条纹相位覆盖 hash〕/ vftRd〔亚像素读向因子——远距条带退化
 *   门〕三 out——**SDF alpha 本体零变化**：条纹为色层读向，深度材质消费
 *   同串时 out 参数哑元弃用 = 跨卡跨 pass alpha 逐位恒等的前提）；④ 叶色面
 *   = 两面色（gl_FrontFacing 路由 leafGreen 绿底 ↔ leafLower 灰绿密毛——
 *   背面微糙 +0.06）+ **条纹两面恒在**（底色路由非条纹门）+ 逐叶变奏 ≤6%。
 *
 * 【秆材质——弱谱两点 lerp + 单环最平档 + 宿存箨节部浅色带 + striped 退化条痕】
 *   - **节相位反解**（材质承载节感的机制核——族同构）：v = 沿秆归一弧长 →
 *     节号 n(t) = nodeCount·φ(t)/Φ_total——internode 曲线组（**族值通性
 *     曲线 base 0.18 / mid 1.75 / tip 0.50 / peak 0.55 零改型**——
 *     fortuneiShapeProfile internode 全组 Step 2 冻结身份组直读〔节间数值
 *     Unknown 无改型证据——A6 锁工程值带不冒充现实锚〕）分段线性近似的 ln
 *     积分；n(1) = 22 恒等（A5 归一不变量的材质侧镜像——nodeCount 22 =
 *     预算工程定档〔Step 2 模块头预算节记档〕）；**节相位 High/Mid 注入
 *     （Low 去——nigra/ventricosa 型）**：Low 远距身份 = 弱谱龄相混色；
 *   - **per-culm 龄相（ageT 直读单源）**：vFortuneiAgeT = 管组 aLeafRand
 *     = 3a 烘焙 per-culm 龄相参数（Step 2 设计②单源——posHash ×
 *     culmAgeMix 弱-中谱宽 0.45 已含，材质零重算零 uniform；双卡直读零重
 *     映射——条纹龄相在叶位〔vTreePos.y 门〕非秆位）；
 *   - **弱谱 lerp**：幼秆黄绿 → 老秆淡绿黄（**族内谱端色差最小档** ≈38.5
 *     RGB 欧氏距离——秆色非身份位 §3/§5）；
 *   - **单环最平档**（High/Mid）：环深 0.26 乘法暗化 × 枝盘门控（0.5 +
 *     0.5×branchG）+ 环宽 fwidth AA 化；**无第二道环**（单环 multiplex/
 *     ventricosa 型——Spec 无两环分化记载）；
 *   - **宿存箨节部浅色带**（High only——Step 1 可选器官判定段候选位：节侧
 *     偏移带 ×0.12 提亮；「箨鞘宿存」[1][2] + 照片「节部或有浅色环」[9]
 *     Single-source 弱读向——弱承证工程读向记档）；
 *   - **节间微色调**：逐节间 hash 微色 ±2%（floor 阶梯 × per-culm ageT
 *     hash）；
 *   - **干基弱暗化**（High）：近地段 ×0.93——0.0096–0.0384 m 带（0.4m 锚
 *     等比 moso 0.30–1.20）；
 *   - 秆面微变（High 1× vnoise ±2%——「光滑无毛」absence：零沟脊零皮孔
 *     零剥落 + 零白粉〔差异⑤〕）；
 *   - **striped 退化条痕**（High/Mid，preset 分叉位）：周向 7 周波 vnoise
 *     阈带 × ≤6% 提亮（细秆纵条退化弱读向——非现实锚工程回声位记档；
 *     **striped Mid 注入噪声库 / default Mid 零库**——multiplex alphonse
 *     Mid 条纹承重同判的差异记档）。
 *
 * 【风动两尺度（位 8——沿承 moso 裁定 9 全套 + multiplex/ventricosa 满秆门控
 *    + 矮化域两尺度权重再平衡）】aBend = 3a 烘焙悬臂/卡位权重（风致分量）+
 *   aSeed = 实例相位 + aLeafRand = 卡 jitter / 管组 ageT；静止弯垂 = 几何侧
 *   tipDroop 域（0.35–0.55 细软中档带——细秆软叶先端弯垂 §8，语义域不混置，
 *   材质零静态弯项）；本风动域 = 纯风致零均值摆：
 *   - 尺度① 秆级低频大挠度悬臂：0.31 Hz（1.95 rad/s）× 幅 0.03825 m 顶
 *     （= 沿族语义 0.085 m × **矮化弱化系数 0.45**〔1–2mm 细秆 dm 级悬臂
 *     大挠度尺度弱化——位 8 再平衡工程系数，回调位归主代理裁定窗〕；0.4m
 *     级体量下相对摆幅 9.6%——**矮化域相对摆幅放大端记档归族门复核**）×
 *     aBend × ftnGate 满秆门控（smoothstep(0.0, 0.72)——满秆低段下段保留
 *     响应）；相位 = 实例 aSeed hash + 秆间空间波（波长 ~3.5m——x 1.82 /
 *     z 1.21，密集圆丘丛径 0.7m 适配〔ventricosa 同丛径同值〕）+ 沿秆滞后
 *     4.375 rad/m（= 0.14 × 12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad
 *     悬臂模态语义）；
 *   - 尺度② 叶簇高频细颤：21–27 rad/s（per-card hash 变奏——高频端上移）
 *     × ≤7 mm（**族先例 5mm 的增强档**——4–7 叶/小枝族内最多位细颤主位
 *     读向，位 8 再平衡）× aBend 卡位权重；相位 = aSeed hash + 沿位置波
 *     59.375 rad/m（= 1.9 × 12.5/0.4 归一秆高同则）；
 *   - 树高锚 0.40 m 同源（×2.5——FORTUNEI_TREE_HEIGHT 倒数 toFixed(5)；
 *     双向断言：GLSL 含锚倒数派生字面量 ∧ JS 锚 = profile 域中值）；uTime
 *     契约沿树族（材质级 uniforms.uTime + onBeforeCompile 同引用）；三档
 *     顶点 GLSL 逐字同源不动。
 *
 * 【透射——叶域 0.30 草质带同值档 + 秆域实心低透 0.06】
 *   - 叶域 0.30（竹族叶位同值链第六例——草质带；条纹为反射色层不进透射域
 *     ——透光色黄绿族同值档记档）；
 *   - 秆域 0.06 实心低透（绿秆微透光感——moso/propinqua/ventricosa 同值
 *     档；透光色绿调 (0.34, 0.52, 0.26)）；
 *   - Low 档去透射（远距逆光透射不可辨——先例纪律）。
 *
 * 【深度材质同源 GLSL（shadow-visual-sop §1.4 六条全守）】
 *   - 单一来源：MeshDepthMaterial + RGBADepthPacking + alphaTest 0.5；
 *     **SDF alpha 与卡表面材质共享同一 GLSL 字符串**（fortuneiLeafSdfSource
 *     生成器同串注入——条纹 out 参数在深度路径哑元弃用，alpha 本体逐位同
 *     源）；深度 jitter = FORTUNEI_CARD_JIT_EXPR 共享表达式（与表面
 *     FORTUNEI_WIND 逐字同串——影/表面叶形逐位一致前提）；
 *   - **域路由**：v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF（单域守卫——管组
 *     aLeafRand = ageT ∈ (0,1) 非 0 恒等 ⇒ 族 rand 守卫模式结构性不可用
 *     〔moso 缺口候选①族内沿承〕，v 域隔离 = 唯一防线）；
 *   - **零 preset 分叉（结构性）**：深度 SDF 与秆实心恒同（**观叶色卡的
 *     跨卡恒等承证位**——dualCard 几何/深度恒等型沿族，位 2/3）；风动不进
 *     depth pass；深度片元不挂噪声库；档位匹配：Mid/Low = 各自档 SDF。
 *
 * 【分档记档（3 工厂 level 参数缺省 'high'；culm 6 键 = level × preset /
 *   leafCard 6 键 = level × preset / depth 3 键——全 15 键互异〔leaf 随卡
 *   分叉 = 本资产键集差异记档——vs multiplex leaf 3 键零分叉〕）】
 *   - culm High：弱谱 lerp + 单环最平档 + 宿存箨浅色带 + 节间微色 + 微变 +
 *     干基暗化（噪声库注入；striped 另 + 退化条痕）；Mid：弱谱 + 单环 +
 *     节间微色（去宿存箨带/微变/暗化；**striped 保留条痕 + 噪声库 / default
 *     零库——键面 culm Mid×preset 两键互异的结构性来源**）；Low：龄相谱
 *     only（去环带去节相位去微变零噪声零库去透射）；preset 双卡全档在位
 *     （条痕路由差跨档恒定）。
 *   - leafCard High：7 叶全形 + 弧 + 两面色 + **条纹载波全档**（band × rd +
 *     远距混调残量）+ 逐叶变奏 + 叶团 + 透射（噪声库注入）；Mid：7 叶简版
 *     （去弧）+ 两面色 + **条纹降载 ×0.75** + 变奏 + 透射（去叶团去库
 *     ——条纹为 SDF 域载波零噪声依赖）；Low：团剪影 + 两面色 + **整体花叶
 *     混色**（零条带——统计混调 amp 带 jit 派生；去透射去库——片元零噪声
 *     先天成立）；preset 双卡全档在位（条纹强化重映射跨档恒定）。
 *   - depth：档内同步（High 7 叶 / Mid 7 叶简 / Low 团）——零 preset 维。
 *   - customProgramCacheKey：'fortunei:culm'[:level][:striped] /
 *     'fortunei:leaf'[:level][:striped] / 'fortunei:leaf-depth'[:level]
 *     （15 键全异；culm/leafCard 经 applyTreeFadeDither 追加 '+dither'，
 *     depth 裸——T021.3 一律不注入）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - leafCard High 片元 = 7 叶并集 SDF（每叶旋转 dot ×2 + sin·pow ×3 +
 *     hash sin ≈2×/叶 → 14× + 亚像素门 fwidth ×3 ≈1× + 条纹载波（band
 *     fract/smoothstep ×3 ≈1×——最近叶域零循环）+ 两面色/变奏/shade ≈1.5×
 *     ≈ **17.5×**（7 叶谱族内最多位上界——multiplex 9 叶档邻量级；条纹为
 *     常数项载波非循环）；Mid ≈13× / Low ≈3.5×（团 + 混色）；
 *   - culm High 片元 = 节相位反解 ≈2× + 弱谱 lerp ≈0.5× + 环带/宿存箨带/
 *     门控 ≈1.5× + 微变 1× vnoise = 3×（+ striped 条痕 1× vnoise = 3×）
 *     ≈ **7×（default）/ 10×（striped）**；Mid ≈4× / Low ≈2×；
 *   - 深度片元 = 卡 SDF 纯 ALU ≈ **15.5×**（秆域实心早退；条纹 out 哑元
 *     计入不增采样），零噪声采样；
 *   - 顶点 = 三次 sin（悬臂 + 细颤 + jitter hash）+ 一次法线乘，无循环。
 *     全资产零 atan。
 *
 * 【契约缺口候选（归 030 族级验收门；本文件零公共抽象扩展）】
 *   ① 深度域单守卫（族内沿承 moso ①——v 域隔离 = 3a uv 契约唯一防线；
 *      F2 双锁已建〔3a 会话内落盘——测试 import 几何导出双锁〕）；
 *   ② 7 叶谱工程定档带 [5,7] ⊂ Verified [4,7]（上段 4 叶与密度横照读向归
 *      族门复核位）；
 *   ③ 矮化域两尺度再平衡系数（悬臂 0.45 弱化 / 细颤 0.007 增强）为工程
 *      定档（「细秆软叶」定性 §8 的量化档——无现实数值基准 Unknown §消费
 *      摘要；位 8 记档——回调位归主代理裁定窗）；
 *   ④ 树高锚 0.40 m 谱系第六数据点（矮化定域后 0.4m 级相对摆幅 9.6%——
 *      谱系放大端预判记档不预裁；偏差谱系 + 回调位归主代理裁定窗/族门）；
 *   ⑤ 卡内叶并集 jitter 与叶姿态共用单 hash 标量（五先例同型家族缺口）；
 *   ⑥ 管组/卡组 aBend 烘焙指数差（(弧长)² vs 弧长 hw）——moso 同型族内
 *      已接受先例；
 *   ⑦ 条纹龄相「上强下弱」以 vTreePos.y 树高锚归一近似叶龄序（新叶多在
 *      上段/外梢的工程近似——per-leaf 真实叶龄无 attribute 承载位；§4
 *      梯度的读向级实现记档）；
 *   ⑧ striped 退化条痕为工程弱读向非现实锚（观叶条纹的秆侧回声位——
 *      Single-source 照片不承重记档）。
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
import { FORTUNEI_PRESET_COLOR_ANCHORS, FORTUNEI_SLOT0_PROFILE, type FortuneiCardPresetId } from './fortuneiShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`fortunei 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** preset 缓存键后缀（default 空——multiplex 同式） */
const presetKeySuffix = (preset: FortuneiCardPresetId): string => (preset === 'striped' ? ':striped' : '');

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
function normalizeFortuneiLevel(level?: number | string): ProceduralLevel {
  const s = typeof level === 'string' ? level.toLowerCase() : '';
  if (s.includes('mid')) return 'mid';
  if (s.includes('low') || s.includes('canopy')) return 'low';
  return 'high';
}

/**
 * preset 宽防御路由（缺省/未知 id → default——D44 默认卡零变化口径；双卡
 * 成员：'striped' 条纹强化相直配——位 3 龄相特化第四型）。
 */
function normalizeFortuneiPreset(preset?: FortuneiCardPresetId | string): FortuneiCardPresetId {
  return preset === 'striped' ? 'striped' : 'default';
}

// ── 冻结接口派生数（profile 单源 import——DAG 上游 = fortuneiShapeProfile）──────────

/**
 * **F2 uv v 域判别阈值（本地常量 1.5——沿竹族家族契约值〔五前成员 F2 冻结
 * 同值〕；与 fortuneiGeometry 3a 导出 FORTUNEI_UV_DOMAIN_THRESHOLD 逐位
 * 同值——测试 import 双锁）**：v < 1.5 = 秆管域 [0, 0.97] ⊂ [0,1) 实心 /
 * v ≥ 1.5 = 叶簇卡域 [2.0, 2.97] ⊂ [2,3) SDF。
 */
const FORTUNEI_UV_DOMAIN_GATE = 1.5;

/** 卡域 v 归一窗口宽（[2, 2.97]——顶边 0.03 安全边沿族惯例；卡域家族契约值） */
const FORTUNEI_CARD_V_SPAN = 0.97;

/** 卡各向同性折算（宽/长比）：profile leafCardAspect 域 [1.6, 2.1] 中值
 * 1.85 倒数 = 0.54054（披针垂挂细长卡——multiplex 1.5–2.2 带内；长 = 1
 * 归一帧下 x = s/0.54054，卡半宽 0.925 长度单位）。 */
const FORTUNEI_CARD_WL = 1 / (FORTUNEI_SLOT0_PROFILE.leafCardAspectMin + FORTUNEI_SLOT0_PROFILE.leafCardAspectSpan / 2);

/**
 * 单叶长宽比带（Spec §2「披针形，长 6–15cm、宽 8–14mm」长宽比端值换算
 * Inferred ≈5–12——SDF 内单叶轮廓锚：逐叶 A_i = mix(5, 12, jitter) 带内
 * 变化；最大全宽 = L/A → 单叶 aspect 恒带内〔测试锁〕；族内宽域中位）。
 */
const FORTUNEI_LEAF_ASP_LO = 5.0;
const FORTUNEI_LEAF_ASP_HI = 12.0;

/**
 * **树高锚（风动摆幅归一 / 冠带参考）——同源红线（conifer #8 口径，双向断言）**：
 * profile slot-0 heightDomain [0.3, 0.2] 域中值直读 = **0.40 m（族内最小锚
 * 第六数据点）**（「heightDomain 主秆涌现值同源 import 禁另设锚常数」——
 * 锚同步轮直读涌现值，3c 实测后偏差 >2% 归校准轮同步回调；摆幅/频率绝对
 * 物理量不随锚联动；**偏差谱系第六数据点归族门复核位**——矮化定域后相对
 * 摆幅放大端预判记档，回调位归主代理裁定窗本轮不预判〔nigra O-3 /
 * multiplex O-4 / propinqua O-5 先例〕）。
 */
export const FORTUNEI_TREE_HEIGHT = FORTUNEI_SLOT0_PROFILE.heightDomain[0] + FORTUNEI_SLOT0_PROFILE.heightDomain[1] / 2;

/** 风动高度权重 = 1/树高锚（2.5——注入 GLSL 字面量；toFixed(5) 家族精度口径） */
const FORTUNEI_WIND_H_SCALE = fmt(1.0 / FORTUNEI_TREE_HEIGHT); // 1/0.4m = 2.5（族内最大高度权重——最小锚倒读）

/** 枝下高域中值（profile branchStart 域 [0.08, 0.12] 直读 = 0.10——满秆
 * 叶幕低段：秆环枝盘段强门控位 + 叶卡 shade 冠带参考；槽间恒等） */
const FORTUNEI_BRANCH_MID = FORTUNEI_SLOT0_PROFILE.branchStartMin + FORTUNEI_SLOT0_PROFILE.branchStartSpan / 2;

/**
 * 沿秆相位滞后梯度（rad/m）：moso 0.14 × (12.5/0.4) = 4.375——**归一秆高
 * 全滞后恒量 1.75 rad**（悬臂弹性波模态沿归一秆高分布语义——相位谱随锚
 * 归一，非幅度外推〔位 8 幅度域矮化弱化独立承载〕）；细颤沿秆位置波同则
 * 1.9 × (12.5/0.4) = 59.375 rad/m。
 */
const FORTUNEI_CANE_LAG = 0.14 * (12.5 / FORTUNEI_TREE_HEIGHT);
const FORTUNEI_FLUT_POS_WAVE = 1.9 * (12.5 / FORTUNEI_TREE_HEIGHT);

/**
 * **矮化域两尺度再平衡系数（位 8——工程定档，回调位归主代理裁定窗缺口
 * 候选③）**：悬臂幅度 0.085 × 0.45 = 0.03825 m（1–2mm 细秆 dm 级大挠度
 * 弱化）/ 细颤幅度 0.007 m（4–7 叶/小枝族内最多位增强档——族先例 5mm
 * ×1.4）。
 */
const FORTUNEI_CANE_AMP = 0.085 * 0.45;
const FORTUNEI_FLUT_AMP = 0.007;

// ── 色锚单源（F1 冻结——FORTUNEI_PRESET_COLOR_ANCHORS 单源 import 消费，GLSL 绝对
//    赋值零手写 hex；crown/crownStriped 归 3c 本文件零消费——双卡双行冠色）──────────

/** 幼秆黄绿 #6f8f5a（culmYoung——弱谱幼端锚 + 秆材质构造色记账位；族内明度偏高幼端；与 profile culumMaterial.culmColorYoung 同值冻结） */
export const FORTUNEI_CULM_YOUNG_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.culmYoung;
/** 老秆淡绿黄 #8a9a60（culmOld——弱谱老端锚；两端色差族内最小档；与 profile culumMaterial.culmColorOld 同值冻结） */
export const FORTUNEI_CULM_OLD_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.culmOld;
/** 叶面绿底 #4d7c46（leafGreen——条纹载波的绿底色：近轴面 + aLeafRand 统计谱主锚） */
export const FORTUNEI_LEAF_GREEN_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.leafGreen;
/** 叶背灰绿 #8fae86（leafLower——「两面均具白色柔毛、下表面较密」FRPS=FOC Verified：**叶背密毛族内独有位**毛被哑光灰绿读向；离轴面色） */
export const FORTUNEI_LEAF_LOWER_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.leafLower;
/** 条纹乳白 #dfe8d8（leafStripeWhite——**族内首例观叶条纹键〔白端主调〕**：「黄色或浅黄色乃至于近于白色的纵条纹」FRPS=FOC 直句；生产主调偏白端照片三槽承证） */
export const FORTUNEI_STRIPE_WHITE_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.leafStripeWhite;
/** 条纹浅黄 #cfd39a（leafStripeYellow——条纹色相谱黄端变体键：谱内变体经 per-leaf hash 统计混入，非独立卡〔菲黄竹种级域外 §6〕） */
export const FORTUNEI_STRIPE_YELLOW_COLOR = FORTUNEI_PRESET_COLOR_ANCHORS.leafStripeYellow;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const culmYoungLinear = new THREE.Color(FORTUNEI_CULM_YOUNG_COLOR);
const culmOldLinear = new THREE.Color(FORTUNEI_CULM_OLD_COLOR);
const leafGreenLinear = new THREE.Color(FORTUNEI_LEAF_GREEN_COLOR);
const leafLowerLinear = new THREE.Color(FORTUNEI_LEAF_LOWER_COLOR);
const stripeWhiteLinear = new THREE.Color(FORTUNEI_STRIPE_WHITE_COLOR);
const stripeYellowLinear = new THREE.Color(FORTUNEI_STRIPE_YELLOW_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（culm/leafCard 共用：同公式同相位同常数——秆卡同摆不撕裂）────────────

/** 顶点声明（culm/leafCard 共用同一常量——F3 三 attribute 并存；aSeed = 池注入
 *  实例相位 / aBend + aLeafRand = 3a 烘焙〔管组 aLeafRand = per-culm ageT /
 *  卡组 = per-card posHash——Step 2 模块头设计②③〕） */
const FORTUNEI_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
varying float vFortuneiJit; // 卡 jitter（per-card hash——SDF 姿态/条纹相位变奏连续消费源）
varying float vFortuneiAgeT; // per-culm 龄相参数（管组 aLeafRand = ageT 直读透传——卡组为 per-card jitter 不入龄相域）
varying vec3 vTreePos; // 风前 position（片元 jitter 波 / 条纹龄相门 / shade 消费面——图案不随风游走）
`;

/**
 * 卡 jitter hash 表达式（**共享单串**：表面 FORTUNEI_WIND 与深度材质顶点逐字
 * 同式——aSeed 实例偏移 + aLeafRand 3a 烘焙 per-card posHash；卡内全顶点同值
 * → 插值恒定无撕裂；aSeed 缺省 0 → 纯 aLeafRand hash 同样安全无除法）。hash
 * 常数 99.317/5.9 与先例相位流（nandina 94.317 / juniperus 88.523 / moso
 * 93.713 / nigra 89.717 / multiplex 91.417 / propinqua 95.417 /
 * ventricosa 97.317）去相关。
 */
const FORTUNEI_CARD_JIT_EXPR = 'fract(sin((aSeed + aLeafRand) * 99.317 + 5.9) * 43758.5453)';

/**
 * 风动顶点核心：**两尺度（位 8——沿承 moso 裁定 9 + multiplex/ventricosa
 * 满秆门控 + 矮化域两尺度权重再平衡）**——①秆级低频大挠度悬臂（aBend = 3a
 * 烘焙模态权重 × ftnGate 满秆门控 smoothstep(0.0, 0.72)〔branchStart
 * [0.08,0.12] 满秆低段——下段保留响应〕× **幅度 0.03825 m**〔= 0.085 ×
 * 0.45 矮化弱化——1–2mm 细秆 dm 级悬臂大挠度尺度弱化，位 8 再平衡；0.4m
 * 级相对摆幅 9.6% 谱系放大端记档归族门〕；静止弯垂归几何侧 tipDroop 带
 * 0.35–0.55 细软中档〕+ ②叶簇高频细颤（aBend 卡位权重 × per-card hash
 * 频率 21–27 rad/s × **0.007 m 增强档**〔4–7 叶/小枝族内最多位细颤主位，
 * 位 8 再平衡〕）。实例 hash 常数 117.113/7.3（ventricosa 113.317/6.7 后
 * 顺延去相关）；树高锚 **0.40 m 同源**（×${FORTUNEI_WIND_H_SCALE}——
 * profile slot-0 heightDomain 域中值直读，族内最小第六数据点）；**空间波
 * 波长 ~3.5 m**（x 1.82 / z 1.21——密集圆丘丛径 0.7m 适配〔ventricosa 同
 * 丛径同值〕——丛内秆间相位互异可读）；沿秆滞后 ${FORTUNEI_CANE_LAG}
 * rad/m（= 0.14 × 12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad 悬臂模态语义）。
 */
const FORTUNEI_WIND = /* glsl */ `
// fortunei wind —— uTime = 全局风帧（D19.7）；aSeed = 实例个体相位（池注入；缺省属性 0 → 常数相位，无除法无 NaN）
float ftnPhase = fract(sin(aSeed * 117.113 + 7.3) * 43758.5453);
float ftnH = clamp(position.y * ${FORTUNEI_WIND_H_SCALE}, 0.0, 1.0); // /0.4m 同源锚（slot-0 heightDomain [0.3, 0.2] 域中值直读——族内最小第六数据点；锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮；偏差谱系归族门复核位）
float ftnGate = smoothstep(0.0, 0.72, ftnH); // 满秆门控丛生/密集端适配（位 8——branchStart [0.08,0.12] 满秆低段：下段保留响应；aBend 烘焙已含悬臂模态权重，材质直乘不复合平方）
float ftnJitV = ${FORTUNEI_CARD_JIT_EXPR}; // per-card jitter hash（aLeafRand 3a 烘焙 + aSeed 实例偏移——卡内恒定卡间互异）
// 尺度① 秆级低频大挠度悬臂（0.31Hz × 幅 0.03825m 顶——= 0.085 × 0.45 矮化域悬臂弱化〔位 8 再平衡，回调位归主代理裁定窗〕；静止弯垂归几何侧静态弯垂带 0.35-0.55 细软中档零均值纯摆）
// 相位 = 实例个体 + 秆间空间波（波长 ~3.5m——密集圆丘丛径 0.7m 适配，ventricosa 同丛径同值）+ 沿秆滞后 4.375 rad/m（= 0.14×12.5/0.4 归一秆高——全秆滞后恒量 1.75 rad 悬臂弹性波）
float ftnCanePh = ftnPhase * 6.28318 + position.x * 1.82 + position.z * 1.21 + position.y * ${fmt(FORTUNEI_CANE_LAG)};
float ftnCane = aBend * ftnGate * ${fmt(FORTUNEI_CANE_AMP)} * sin(uTime * 1.95 + ftnCanePh); // 大挠度悬臂矮化弱化档（1-2mm 细秆 dm 级尺度弱化）
// 尺度② 叶簇高频细颤（4-7 叶/小枝族内最多位——21-27 rad/s 高频端 × ≤7mm 增强档〔位 8 再平衡〕）：相位 = 实例 hash + 沿位置波（空间相干阵风——相邻卡相位接近非噪声闪烁）
float ftnFlutW = 21.0 + 6.0 * ftnJitV;
float ftnFlutter = aBend * ${fmt(FORTUNEI_FLUT_AMP)} * sin(uTime * ftnFlutW + ftnPhase * 6.28318 + position.y * ${fmt(FORTUNEI_FLUT_POS_WAVE)});
transformed.xz += vec2(0.894, 0.447) * (ftnCane + ftnFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(ftnCane) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * ftnFlutter * 0.8; // 卡面沿法线微扑（秆组 aBend 基部 0 → 恒 0）
vFortuneiJit = ftnJitV;
vFortuneiAgeT = aLeafRand; // 管组 = per-culm ageT（3a 烘焙龄相单源——片元弱谱 lerp 直读；卡组 = per-card jitter 不入龄相域）
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走；条纹龄相「上强下弱」门的 y 基）
`;

// ── 竹叶 SDF（表面材质与深度材质共用——单一来源生成器，禁复制粘贴）────────────────

/**
 * 竹叶簇卡覆盖率生成器（披针簇生聚合卡 + **最近叶条纹载波 out 扩展**——
 * 族内第六例：7 叶谱工程定档）：卡域 v∈[2,3) 归一 t = (v−2)/0.97 ∈ [0,1]
 * 卡基〔挂点侧〕→ 卡尖，u = 卡内横向 s = u−0.5 卡心居中；逐卡 jitter 源 =
 * vFortuneiJit per-card hash：簇生点近卡基放射 + 单叶披针轮廓（aspect
 * 5.0–12.0 换算锚带内逐叶变化〔族内宽域中位〕+ 先端长渐尖 + 最宽 ≈0.46
 * 中偏基）+ 叶内弧（High）+ **叶域门 mix 形式（域外恒 −1——乘法 step 域外
 * 零化 = 整卡实心板缺陷，结构性红线）**+ **导数感知亚像素退化门**（近景
 * ≥2px 原值 / 中距亚像素 → 胶囊簇团收敛 + AA 导数化 + 剪影厚度保持）。
 * **条纹载波（差异①②）**：最近叶归属时同步输出 vftStW〔最近叶横向归一
 * 坐标 −1..1〕/ vftStH〔per-leaf 条纹相位覆盖 hash〕/ vftRd〔亚像素读向
 * 因子〕三 out——**SDF alpha 本体零变化**（条纹 = 色层读向；深度材质消费
 * 同串时 out 哑元弃用 = 跨卡跨 pass alpha 逐位恒等前提）。档位：High =
 * 7 叶全形（弧）/ Mid = 7 叶简版（**去叶内弧——程序瘦身**）/ Low = 单团
 * 簇剪影（条纹 out 置中性哑值）。全 ALU 零 facVnoise（深度同源红线）；
 * fwidth = WebGL2 内建；out 通道无条件覆写（X4000 口径）。
 */
function fortuneiLeafSdfSource(level: ProceduralLevel): string {
  const isHigh = level === 'high';
  const isMid = level === 'mid';
  const curveTerm = isHigh
    ? '    float ftnCurve = 0.26 * sin(ftnJit * 4.9 + float(ftnI) * 1.6); ftnAcross += ftnCurve * ftnTl * ftnTl; // 叶内弧（披垂微弯——High only）\n'
    : '';
  const head = `
// 剪影厚度保持重映射（H3b——juniperus ⑥ 先例直承）：A2C 4x 样本量化下中低 alpha 边缘像素解析为 2-3/4 样本 → 天色淡染。低尾裁除 + 高段饱和 + 薄卡 +0.19 上偏补宽。
float ftnSolid(float ftnA0, float ftnRead0) {
  return mix(clamp((ftnA0 + (1.0 - ftnRead0) * 0.19 - 0.25) / 0.24, 0.0, 1.0), ftnA0, ftnRead0);
}
float fortuneiLeafAlpha(vec2 ftnUv, float ftnJit, out float ftnLh, out float ftnIn, out float ftnStW, out float ftnStH, out float ftnRd) {
  ftnLh = 0.0; ftnIn = 0.0; ftnStW = 0.5; ftnStH = ftnJit; ftnRd = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性：条纹中心带/谱 hash/近景原值）
  float ftnS = ftnUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float ftnT = clamp((ftnUv.y - 2.0) / ${fmt(FORTUNEI_CARD_V_SPAN)}, 0.001, 0.999); // 卡域归一 [0,1]（0 卡基挂点侧 → 1 卡尖披垂外端；顶边 0.03 安全边）
  float ftnX = ftnS / ${fmt(FORTUNEI_CARD_WL)}; // 长度单位折算（宽/长 0.54054——披针垂挂细长卡；卡半宽 0.925）
  float ftnEdge = -1.0;
`;
  const leafUnion = `
  // 导数感知亚像素退化门（juniperus ⑥ 直承——竹叶簇卡中距淡染门）：叶全宽 px = 0.032 u 单位 / |grad(u)|
  //（单叶全宽 = L/A 换算——叶宽 0.8-1.4cm 的缩小档输入〔propinqua 0.048 同式〕）。
  // 门带 (0.9, 2.0)：近景 >=2px 原值逐位不动（细披针叶身份）；亚像素域 → 胶囊簇团收敛（H1）+ AA 坡宽导数化（H3）+ ftnSolid（H3b）。
  float ftnLeafPx = 0.032 / max(fwidth(ftnUv.x), 1e-4);
  float ftnRead = smoothstep(0.9, 2.0, ftnLeafPx);
  // 簇生点（末级小枝顶端——近水平略下垂放射 [8][9]；近卡基 + jitter 微移）
  vec2 ftnNode = vec2((ftnJit - 0.5) * 0.10, 0.16 + 0.05 * sin(ftnJit * 4.7 + 1.3));
  // 叶并集（7 叶谱工程定档——每小枝 4-7 叶 FRPS=FOC Verified §2 族内最多位：主叶 + 内对 ±34 + 中对 ±62 恒在 + 外对 ±82 各 92% 存在门 ⇒ 在场 ∈ [5,7] ⊂ [4,7]；姿态 jitter = ftnJit per-card hash）
  float ftnBest = -1.0;
  for (int ftnI = 0; ftnI < 7; ftnI++) {
    float ftnSel = float(ftnI);
    // 姿态角（卡基放射扇：主 90 ±14 / 内对 ±34 / 中对 ±62 / 外对 ±82 度 ±12 度——近水平放射簇生扇谱）
    float ftnPh = 1.5708 + (ftnJit - 0.5) * 0.48;
    float ftnLen = 0.26 + 0.05 * sin(ftnJit * 6.28318 + 1.10);
    float ftnEx = 1.0;
    if (ftnSel > 0.5 && ftnSel < 1.5) { ftnPh = 0.5934 + (ftnJit - 0.5) * 0.42; ftnLen = 0.24 + 0.04 * sin(ftnJit * 6.28318 + 2.30); } // 右内叶 ±34 度（恒在）
    else if (ftnSel > 1.5 && ftnSel < 2.5) { ftnPh = 2.5482 + (0.5 - ftnJit) * 0.42; ftnLen = 0.24 + 0.04 * sin(ftnJit * 6.28318 + 3.50); } // 左内叶（恒在）
    else if (ftnSel > 2.5 && ftnSel < 3.5) { ftnPh = 1.0821 + (ftnJit - 0.5) * 0.40; ftnLen = 0.22 + 0.04 * sin(ftnJit * 6.28318 + 4.70); } // 右中叶 ±62 度（恒在）
    else if (ftnSel > 3.5 && ftnSel < 4.5) { ftnPh = 2.0595 + (0.5 - ftnJit) * 0.40; ftnLen = 0.22 + 0.04 * sin(ftnJit * 6.28318 + 5.90); } // 左中叶（恒在）
    else if (ftnSel > 4.5 && ftnSel < 5.5) { ftnPh = 0.2827 + (ftnJit - 0.5) * 0.38; ftnLen = 0.20 + 0.04 * sin(ftnJit * 6.28318 + 0.50); ftnEx = step(0.015, 0.5 + 0.5 * sin(ftnJit * 12.70 + 1.70)); } // 右外叶 ±82 度 92%
    else if (ftnSel > 5.5) { ftnPh = 2.8589 + (0.5 - ftnJit) * 0.38; ftnLen = 0.20 + 0.04 * sin(ftnJit * 6.28318 + 7.10); ftnEx = step(0.015, 0.5 + 0.5 * sin(ftnJit * 12.70 + 4.10)); } // 左外叶 92%
    vec2 ftnDir = vec2(cos(ftnPh), sin(ftnPh));
    vec2 ftnQ = vec2(ftnX, ftnT) - ftnNode;
    float ftnAlong = dot(ftnQ, ftnDir);
    float ftnAcross = dot(ftnQ, vec2(-ftnDir.y, ftnDir.x));
    float ftnTl = ftnAlong / ftnLen;
${curveTerm}    // 披针单叶轮廓（换算锚 aspect 5-12 带内逐叶——fortunei 叶 6-15 × 0.8-1.4cm 族内宽域中位）：最宽 ~0.46 中偏基（pow(tl,0.92) 峰位基偏）+ 先端长渐尖（尖半指数 0.72 缓收）+ 窄基快展（基半指数 1.55）
    float ftnAsp = mix(${fmt(FORTUNEI_LEAF_ASP_LO)}, ${fmt(FORTUNEI_LEAF_ASP_HI)}, 0.5 + 0.5 * sin(ftnJit * 6.28318 + ftnSel * 2.399));
    float ftnHw = ftnLen / (2.0 * ftnAsp) * pow(max(sin(3.14159 * pow(clamp(ftnTl, 0.0, 1.0), 0.92)), 0.0), mix(1.55, 0.72, smoothstep(0.0, 0.55, ftnTl)));
    ftnHw = mix(ftnHw, 0.055, (1.0 - ftnRead) * 0.9); // H1 亚像素簇团收敛：叶半宽 → 胶囊团半宽（叶隙→簇团剪影——「中距簇状披垂面」）
    float ftnInL = step(0.0, ftnTl) * step(ftnTl, 1.0) * ftnEx; // 叶域门（tl ∈ [0,1] 叶域 × 存在门）
    float ftnE = mix(-1.0, ftnHw - abs(ftnAcross), ftnInL); // 域外恒 -1（mix 形式——乘法 step 域外零化 = 整卡实心板缺陷，结构性红线）
    ftnEdge = max(ftnEdge, ftnE);
    if (ftnE > ftnBest) { // 最近叶归属（变奏色层 + 条纹载波消费——叶级 hue/luma + 条纹相位/覆盖 + 横向坐标源）
      ftnBest = ftnE;
      ftnLh = 0.5 + 0.5 * sin(ftnJit * 6.28318 + ftnSel * 2.399 + 0.7);
      ftnIn = ftnInL;
      ftnStW = clamp(ftnAcross / (2.0 * ftnHw + 1e-4), -1.0, 1.0); // 最近叶横向归一坐标（条带化基——中脉两侧全宽域）
      ftnStH = 0.5 + 0.5 * sin(ftnJit * 6.28318 + ftnSel * 3.7 + 2.1); // per-leaf 条纹相位/覆盖 hash（叶间波动 20-80% §4 的承载基）
      ftnRd = ftnRead; // 亚像素读向因子（远距条带退化门——band × rd 防闪烁）
    }
  }
  // H3 AA 坡宽导数化：亚像素域坡宽 ~1px footprint 均值化（可解析域恒 0.012 原值——近景不动）
  float ftnAa = max(0.012, fwidth(ftnEdge) * (1.0 - ftnRead));
  return ftnSolid(clamp(ftnEdge / ftnAa + 0.5, 0.0, 1.0), ftnRead);
}
`;
  const lowBlob = `
  // Low：单团簇剪影（远距披垂簇块——椭圆团 + 簇生点侧微缺；AA 坡宽导数化 only；条纹 out 中性哑值——混色在色层段承载）
  float ftnE = 1.0 - length(vec2(ftnX / 0.50, (ftnT - 0.46) / 0.44));
  float ftnDip = 0.22 * exp(-dot(vec2(ftnX / 0.16, (ftnT - 0.18) / 0.14), vec2(ftnX / 0.16, (ftnT - 0.18) / 0.14)));
  ftnE -= ftnDip; // 簇生点侧微缺（卡基附着端收口）
  ftnIn = step(0.0, ftnE);
  ftnLh = ftnJit;
  return clamp(ftnE / max(0.02, fwidth(ftnE)) + 0.5, 0.0, 1.0);
}
`;
  return isHigh || isMid ? head + leafUnion : head + lowBlob;
}

/**
 * 深度 alpha 域路由（卡影深度材质）：**v < 1.5 秆管实心 / v ≥ 1.5 卡 SDF**
 * （本地常量沿家族契约值——与 3a 导出逐位同值，测试双锁）。单返回 + 声明处初始化
 * （T021.8 X4000 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁
 * 影几何）。单域守卫（管组 aLeafRand = ageT ∈ (0,1) 非 0 ⇒ 族 rand 守卫模式
 * 结构性不可用——moso 缺口候选①族内沿承，v 域隔离 = 3a uv 契约唯一防线）。
 * **零 preset 分叉（结构性）**——观叶色卡 = 纯色层条纹，SDF alpha 跨卡逐字
 * 恒同（dualCard 深度恒等承证位）。
 */
const FORTUNEI_DEPTH_ALPHA = /* glsl */ `
float fortuneiDepthAlpha(vec2 ftnUv, float ftnJit) {
  float ftnD = 1.0; // 守卫初值（单返回——X4000 口径；v < 1.5 秆管域 → 守卫方向实心）
  if (ftnUv.y >= ${fmt(FORTUNEI_UV_DOMAIN_GATE)}) {
    float ftnDLh = 0.0; float ftnDIn = 0.0; float ftnDStW = 0.5; float ftnDStH = 0.5; float ftnDRd = 1.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——条纹载波弃用）
    ftnD = fortuneiLeafAlpha(ftnUv, ftnJit, ftnDLh, ftnDIn, ftnDStW, ftnDStH, ftnDRd);
  }
  return ftnD;
}
`;

// ── 节相位反解（culm 材质核心——材质承载节感的机制核）────────────────────────────

/**
 * 秆节相位 GLSL：v（沿秆归一弧长）→ 节号 n(t) = nodeCount·φ(t)/Φ——
 * internode 曲线组（**族值通性曲线 base 0.18 / mid 1.75 / tip 0.50 /
 * peak 0.55——fortuneiShapeProfile internode 全组 Step 2 冻结身份组直读**
 * 〔节间数值 Unknown §2 零改型证据——A6 锁工程值带不冒充现实锚〕），profile
 * 身份组直读字面量注入，槽间恒等合法）分段线性近似的 ln 解析积分（「基密-
 * 中长-梢短」→ 节距 v 域非均匀 → 节号非线性单调）；n(1) = 22 恒等（A5
 * 归一不变量材质侧镜像——nodeCount 22 = 预算工程定档〔Step 2 模块头预算节
 * 记档，节数不冒充现实锚〕——测试 JS 镜像锁）。**High/Mid 注入（Low 去
 * ——nigra/ventricosa 型）**：单环带/宿存箨带 = 节位窗属性 High/Mid only；
 * Low = 弱谱龄相混色 only。
 */
const FORTUNEI_NODE_PHASE = /* glsl */ `
float fortuneiNodeNum(float ftnT) {
  float ftnA1 = ${fmt((FORTUNEI_SLOT0_PROFILE.internode.internodeMidRatio - FORTUNEI_SLOT0_PROFILE.internode.internodeBaseRatio) / FORTUNEI_SLOT0_PROFILE.internode.internodePeakPos)};
  float ftnA2 = ${fmt((FORTUNEI_SLOT0_PROFILE.internode.internodeTipRatio - FORTUNEI_SLOT0_PROFILE.internode.internodeMidRatio) / (1 - FORTUNEI_SLOT0_PROFILE.internode.internodePeakPos))};
  float ftnP = ${fmt(FORTUNEI_SLOT0_PROFILE.internode.internodePeakPos)};
  float ftnR0 = ${fmt(FORTUNEI_SLOT0_PROFILE.internode.internodeBaseRatio)};
  float ftnR1 = ${fmt(FORTUNEI_SLOT0_PROFILE.internode.internodeMidRatio)};
  float ftnR2 = ${fmt(FORTUNEI_SLOT0_PROFILE.internode.internodeTipRatio)};
  float ftnPhi1p = log((ftnR0 + ftnA1 * ftnP) / ftnR0) / ftnA1;
  float ftnPhiTot = ftnPhi1p + (log(ftnR2) - log(ftnR1)) / ftnA2;
  float ftnPhi = ftnT < ftnP
    ? log((ftnR0 + ftnA1 * ftnT) / ftnR0) / ftnA1
    : ftnPhi1p + (log(ftnR1 + ftnA2 * (ftnT - ftnP)) - log(ftnR1)) / ftnA2;
  return ${FORTUNEI_SLOT0_PROFILE.nodeCount.toFixed(1)} * ftnPhi / ftnPhiTot; // n(1) = 22 恒等（Σ节间 = 涌现秆高的材质侧镜像；nodeCount 整数——toFixed(1) 防 fmt 尾零剥除 BUG）
}
`;

// ── 叶簇卡片元配方（leafCard 材质——<map_fragment> 后注入）────────────────────────

/** 卡头：SDF 裁切 + **两面色基色**（「两面均具白色柔毛、下表面较密」
 *  FRPS=FOC [1][2]——**叶背密毛族内独有位**：正面 = 近轴 leafGreen 绿底 /
 *  背面 = 离轴 leafLower 灰绿提亮〔毛被哑光读向〕；色锚单源 import 绝对
 *  赋值；**条纹两面恒在**——底色路由非条纹门）。 */
const FORTUNEI_LEAF_HEAD = /* glsl */ `
// fortunei:leaf —— 披针簇生聚合卡 SDF 裁切 + 两面色基色 + 条纹载波消费（近轴绿底 ↔ 离轴灰绿密毛——gl_FrontFacing 双面路由；jitter 源 vFortuneiJit per-card hash〔F3 aSeed + aLeafRand GLSL 派生〕）
float ftnLh; float ftnIn; float ftnStW; float ftnStH; float ftnRd;
float ftnAlpha = fortuneiLeafAlpha(vUv, vFortuneiJit, ftnLh, ftnIn, ftnStW, ftnStH, ftnRd);
diffuseColor.a = ftnAlpha;
vftCardAlpha = ftnAlpha; // 跨 include 域变量（透射消费——块外预声明）
diffuseColor.rgb = mix(${v3(leafGreenLinear)}, ${v3(leafLowerLinear)}, 1.0 - float(gl_FrontFacing)); // 两面色（上面绿底 / 下面密毛灰绿提亮——[1][2] Verified + 色锚表工程值；条纹两面恒在叠加于底色）
`;

/**
 * 条纹载波段（**身份主位——差异①②：族内首例叶面材质差分**）：最近叶横向
 * 坐标条带化（多条平行纵条沿叶长轴——叶基贯通叶尖：条带 = across 横向坐标
 * 的 fract 带化，叶长轴方向恒定 ⇒ 纵条读向；中脉两侧 = across 全宽域 [−1,1]；
 * 条数 5–10 = bandN ∈ [5.5, 9.0] per-leaf hash）+ per-leaf 相位/覆盖 hash
 * （cov 带随卡分叉——default [0.25, 0.85] §4 叶间波动谱 ∥ striped [0.55,
 * 1.0] 强化重映射「部分叶近半白」）+ 色相谱浅黄 ↔ 近白（white 主调 ×
 * yellow 0.35 混入权——**striped 减半 0.175 偏白强化**）+ **龄相弱化**
 * （「新强老弱/上强下弱」§4 双问一致——vTreePos.y 树高锚归一的上段强化门
 * mix(0.5, 1.0)；按 Spec 事实非全龄恒定）+ **亚像素退化**（band × ftnRd
 * 远距去条带防闪烁 + (1−rd)×amp×0.30 远距连续花叶混调残量——条纹均化过渡）
 * + **档位降载**（Mid ×0.75——位 2 档位递减）。Low 段不含本式（团剪影整
 * 体混色段独立承载）。
 */
const fortuneiLeafStripe = (preset: FortuneiCardPresetId, level: ProceduralLevel): string => {
  const striped = preset === 'striped';
  const covLo = striped ? '0.55' : '0.25';
  const covHi = striped ? '1.0' : '0.85';
  const yellowW = striped ? '0.175' : '0.35'; // 生产主调偏白端——striped 偏白强化（黄端混入减半）
  const midDamp = level === 'mid' ? '0.75' : '1.0'; // Mid 降载（位 2 档位递减）
  return /* glsl */ `
float ftnAgeW = mix(0.5, 1.0, smoothstep(0.0, 0.85, clamp(vTreePos.y * ${FORTUNEI_WIND_H_SCALE}, 0.0, 1.0))); // 条纹龄相「新强老弱/上强下弱」（§4 双问一致——上段新叶强化门；近似叶龄序缺口候选⑦）
float ftnCov = mix(${covLo}, ${covHi}, ftnStH); // per-leaf 覆盖强度（叶间波动 20-80% §4——striped 强化重映射）
float ftnBandN = 5.5 + 3.5 * sin(ftnStH * 6.28318 + vFortuneiJit * 3.1); // 条数 5-10/叶（§4 照片三槽双问——中脉两侧平行纵条）
float ftnBc = (ftnStW * 0.5 + 0.5) * ftnBandN + ftnStH * 6.28318 + vFortuneiJit * 2.7; // 条带坐标（横向归一 × 条数 + per-leaf 相位——条带沿叶长轴方向恒定 = 纵条读向）
float ftnB = fract(ftnBc);
float ftnBand = smoothstep(0.30, 0.48, ftnB) * (1.0 - smoothstep(0.52, 0.70, ftnB)); // 平行条带（单条 1-5mm 级——条宽/叶宽 ≈ 1/bandN）
vec3 ftnStCol = mix(${v3(stripeWhiteLinear)}, ${v3(stripeYellowLinear)}, ftnStH * ${yellowW}); // 条纹色相谱浅黄↔近白（FRPS=FOC 直句——生产主调偏白端照片承证；黄端谱内变体混入）
float ftnAmp = ftnCov * ftnAgeW * ${midDamp}; // 载波总幅（覆盖 × 龄相 × 档位降载）
float ftnStMix = ftnBand * ftnRd * ftnAmp + (1.0 - ftnRd) * ftnAmp * 0.30; // 近景条带 + 远距均化残量（亚像素域条带退化 → 连续花叶混调过渡）
diffuseColor.rgb = mix(diffuseColor.rgb, ftnStCol, clamp(ftnStMix, 0.0, 1.0)); // 条纹叠加（两面恒在——底色路由之上）
`;
};

/**
 * Low 整体花叶混色段（位 2 档位递减末端——「Low 整体花叶混色调」）：团剪影
 * 上统计混调（零条带零 SDF 域差分；amp 带 = per-card jitter 派生 + 龄相弱
 * 化门同源——远距身份 = 白绿混调丛色非条纹可辨）。
 */
const fortuneiLeafStripeLow = (preset: FortuneiCardPresetId): string => {
  const lo = preset === 'striped' ? '0.30' : '0.18';
  const hi = preset === 'striped' ? '0.45' : '0.32';
  return /* glsl */ `
float ftnAgeW = mix(0.5, 1.0, smoothstep(0.0, 0.85, clamp(vTreePos.y * ${FORTUNEI_WIND_H_SCALE}, 0.0, 1.0))); // 龄相弱化门同源（远距混调仍随上段强化）
float ftnLoAmp = mix(${lo}, ${hi}, vFortuneiJit) * ftnAgeW; // 整体花叶混色幅度（per-card 统计——striped 强化档）
vec3 ftnStCol = mix(${v3(stripeWhiteLinear)}, ${v3(stripeYellowLinear)}, 0.5 + 0.5 * sin(vFortuneiJit * 6.28318 + 1.9)); // 混调条纹均色（谱两端 per-card 混）
diffuseColor.rgb = mix(diffuseColor.rgb, ftnStCol, ftnLoAmp); // Low 整体花叶混色调（零条带——位 2 档位递减末端）
`;
};

/** 逐叶变奏（冷绿 ↔ 暖黄绿 ≤6%——常绿竹叶色层次 + 明度 ±4%；变奏源 = SDF
 *  最近叶归属 hash——叶级独立变奏；变奏带不扩档记档；条纹叠加后乘 = 底色
 *  与条纹同乘的统一层次） */
const FORTUNEI_LEAF_VAR = /* glsl */ `
float ftnHueT = 0.5 + 0.5 * sin(ftnLh * 6.28318 + vFortuneiJit * 4.71);
vec3 ftnHue = mix(vec3(0.96, 1.02, 1.00), vec3(1.06, 1.00, 0.92), ftnHueT); // 冷绿↔暖黄绿（常绿竹叶色微差层次——带不扩档）
float ftnLuma = 0.96 + 0.08 * sin(ftnLh * 4.19 + 3.7);
`;

/** 丛内竖向自遮蔽（三档共用——枝下高域中值 0.10 的冠带门：**满秆叶幕 ⇒ 门控
 *  近全秆强为 branchStart [0.08,0.12] 低段直读的结构性结果**〔multiplex/
 *  ventricosa 0.10 同判〕：下段叶微暗、冠带内亮度恢复；树高锚同源换算） */
const FORTUNEI_LEAF_SHADE = /* glsl */ `
float ftnShade = clamp((vTreePos.y * ${FORTUNEI_WIND_H_SCALE} - ${fmt(FORTUNEI_BRANCH_MID)}) / 0.30, 0.0, 1.0); // 冠带门（枝下高域中值 0.10——满秆叶幕低分枝层；带宽 0.30）
`;

/** High 专属：中频叶团斑块（1× vnoise——波长 ≈0.08m 密集圆丘小丛丛级簇聚
 *  〔0.4m 级体量 × 频率 13.2——ventricosa 3.3〔1.6m〕的体量等比〕；
 *  Mid/Low 去） */
const FORTUNEI_LEAF_CLUMP = /* glsl */ `
vftClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 13.2 + vec2(79.3, 53.9));
`;

/** 合成（High：叶团乘子 + shade；Mid/Low：shade only——叶团均值化消去） */
const FORTUNEI_LEAF_MUL_HIGH = /* glsl */ `
vec3 ftnMul = ftnHue * ftnLuma * (0.82 + 0.18 * ftnShade) * (0.95 + 0.10 * vftClumpR); // shade 地板 0.82（沿先例宏距暗叶可读性口径）
diffuseColor.rgb *= ftnMul;
`;
const FORTUNEI_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 ftnMul = ftnHue * ftnLuma * (0.82 + 0.18 * ftnShade);
diffuseColor.rgb *= ftnMul;
`;

/** 背光透射·叶域（<opaque_fragment> 前注入 outgoingLight）。**0.30 草质带
 *  同值档**（竹族叶位同值链第六例——叶小光路短保守不越位）+ 黄绿透光色
 *  （叶绿体透光通用——族同值档记档；**条纹为反射色层不进透射域**）+
 *  jitter 变奏。 */
const FORTUNEI_LEAF_TRANSLUCENCY = /* glsl */ `
// fortunei:leaf —— 背光透射（0.30 草质带同值档——披针叶背光透亮读向；黄绿透光；条纹反射色层不进透射域）
#if NUM_DIR_LIGHTS > 0
  float ftnBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float ftnTransVar = 0.60 + 0.40 * sin(vFortuneiJit * 7.7 + 2.3); // 逐卡透光强度变奏（per-card hash 源）
  outgoingLight += vec3(0.46, 0.84, 0.32) * directionalLights[0].color * pow(ftnBackF, 3.0) * ftnTransVar * vftCardAlpha * 0.30;
#endif
`;

// ── 秆片元配方（culm 材质——<map_fragment> 后注入）──────────────────────────────

/** culm 片元声明（顶点 varying 接线——vFortuneiAgeT = 管组 aLeafRand ageT
 *  直读透传；leafCard 片元用子集手写） */
const FORTUNEI_CULM_FRAG_DECLARE = /* glsl */ `
varying float vFortuneiAgeT;
varying vec3 vTreePos;
`;

/**
 * 龄相段（**双卡直读零重映射**：per-culm ageT 直读——弱谱常态混龄；条纹
 * 龄相在叶位〔vTreePos.y 门〕非秆位，秆侧零 preset 路由于此段——分叉位
 * 在退化条痕段〔下段〕）。
 */
const FORTUNEI_CULM_AGE = /* glsl */ `
float ftnAgeT = clamp(vFortuneiAgeT, 0.0, 1.0); // per-culm 龄相直读（3a 烘焙 ageT 单源——Step 2 设计②；双卡直读零重映射——观叶主位在叶不在秆）
`;

/**
 * 秆色合成·弱谱两点 lerp（**族内谱端色差最小档** ≈38.5 欧氏距离——秆色
 * 非身份位：志书仅「光滑无毛」未载色相 §5，照片黄绿—淡绿 Single-source
 * 不承重 → 两端工程锚；秆被叶幕完全遮蔽 §3 照片双问）。**节号/节距在本段
 * 计算环带段复用**（ventricosa/propinqua 组装序——High/Mid）。
 */
const FORTUNEI_CULM_COLOR = /* glsl */ `
vec3 ftnCulm = mix(${v3(culmYoungLinear)}, ${v3(culmOldLinear)}, ftnAgeT); // 弱谱两点 lerp（幼黄绿 → 老淡绿黄——两端恒 G 主相；谱端色差族内最小档〔非观秆身份位〕）
`;

/**
 * 节环带 + 节间微色调（High 单环最平档 + 宿存箨节部浅色带 + 枝盘门控 +
 * 逐节间微色 ±2% + 环宽 fwidth AA 化〔亚像素环保持 1px 暗线〕；Mid 单环
 * 简版编译期替换）。**单环（multiplex/ventricosa 型）**——Spec 无两环分化
 * 记载；**最平档**（「竿环较平坦或微有隆起」FRPS=FOC [1][2]——
 * nodeRidgeScale 0.4 族内最平位的色侧读向：环深 0.26 乘法暗化低档；无
 * ring 颜色锚键——弱环不入色锚面）；**宿存箨节部浅色带**（High only——
 * 「箨鞘宿存」[1][2] 族内例外位 + 照片「节部或有浅色环」[9] Single-source
 * 弱读向：节侧偏移带 ×0.12 提亮——Step 1 可选器官判定段候选位记档）。
 */
const fortuneiCulmRings = (level: ProceduralLevel): string => {
  const sheathTerm = level === 'high'
    ? `
  float ftnSheath = 1.0 - smoothstep(0.04, 0.15, abs(ftnRingNear - 0.08)); // 宿存箨节部浅色带（箨鞘宿存 [1][2] 族内例外位 + 节部浅色环 [9] 弱读向——节侧偏移带）
  ftnCulm *= 1.0 + 0.12 * ftnSheath; // 浅色环提亮（灰白鞘色弱读向——High only 近景节部细节）
`
    : '';
  return /* glsl */ `
float ftnNodeN = fortuneiNodeNum(vUv.y); // 节号（环带/宿存箨带节位门——High/Mid）
float ftnRingNear = min(fract(ftnNodeN), 1.0 - fract(ftnNodeN)); // 距最近节位三角距离（0 = 节线）
float ftnRingW = max(0.012, fwidth(ftnRingNear) * 0.8); // 环带 fwidth AA 化（亚像素环保持 1px 暗线——中距「节间分段感」竖向节奏线）
float ftnRing1 = 1.0 - smoothstep(ftnRingW, ftnRingW * 2.5, ftnRingNear); // 单环（丛生式同型——Spec 无两环分化记载）
float ftnBranchG = smoothstep(${fmt(FORTUNEI_BRANCH_MID - 0.07)}, ${fmt(FORTUNEI_BRANCH_MID + 0.07)}, vUv.y); // 枝盘段强 / 基部弱门控（枝下高域中值 0.10 过渡带——满秆低段 ⇒ 近全秆强）
ftnCulm *= 1.0 - 0.26 * ftnRing1 * (0.5 + 0.5 * ftnBranchG); // 单环最平档（nodeRidgeScale 0.4 族内最平位——0.26 乘法暗化低档；无 ring 色锚键）
${sheathTerm}float ftnIntTint = 0.5 + 0.5 * sin(floor(ftnNodeN) * 2.399 + vFortuneiAgeT * 6.28318); // 逐节间微色（floor 阶梯 × per-culm ageT hash——节间内恒定、节位跳变被环带掩盖 = 节间分段感色侧）
ftnCulm *= 0.98 + 0.04 * ftnIntTint;
`;
};

/**
 * **striped 卡退化条痕段（preset 分叉位——差异③：观叶条纹的秆侧退化回声）**：
 * 周向 7 周波 vnoise 阈带纵条提亮 ≤6%（细秆条痕退化弱读向——Single-source
 * 照片不承重的工程回声位记档缺口候选⑧；非现实锚）。High/Mid 注入
 * （multiplex alphonse Mid 条纹承重同判——**striped Mid 保留噪声库 /
 * default Mid 零库 = culm Mid×preset 两键互异的结构性来源**）；default 卡
 * 零此段零库。
 */
const FORTUNEI_CULM_STRIATA = /* glsl */ `
float ftnCSt = smoothstep(0.62, 0.70, facVnoise(vec2(vUv.x * 7.0, vUv.y * 0.35) + vec2(91.7, 63.3))); // 退化条痕（周向 7 周波 × 纵向低频 0.35——纵条读向；per-culm ageT 相位）
ftnCulm *= 1.0 + 0.06 * ftnCSt * (0.6 + 0.4 * ftnAgeT); // 条痕提亮 ≤6%（striped 卡秆侧退化弱读向——非现实锚工程回声位）
`;

/** 秆面微变（High 1× vnoise ±2%——弱谱保守档 multiplex/propinqua/
 *  ventricosa 同值；「光滑无毛」[1][2]——零沟脊零皮孔零剥落 absence +
 *  零白粉〔差异⑤〕） */
const FORTUNEI_CULM_TONE = /* glsl */ `
float ftnTone = facVnoise(vec2(vUv.x * 3.0, vUv.y * 0.8) + vec2(87.1, 69.7)); // 秆面微变（周向 3 周波 + 纵向 0.8——±2% 弱谱保守微变）
`;

/** 合成·High（弱谱 + 单环最平档 + 宿存箨带 + 节间色 + 微变 + 干基弱暗化） */
const FORTUNEI_CULM_MUL = /* glsl */ `
ftnCulm *= vec3(0.98 + 0.04 * ftnTone); // 弱谱均匀微变 ±2%
ftnCulm *= mix(vec3(1.0), vec3(0.93, 0.94, 0.93), (1.0 - smoothstep(0.0096, 0.0384, vTreePos.y)) * 0.5); // 干基弱暗化（近地段——0.4m 锚等比带 0.0096-0.0384m〔族锚带 0.30-1.20 × 0.4/12.5 换算〕）
diffuseColor.rgb = ftnCulm;
`;

/** 合成·Mid（弱谱 + 单环 + 节间色——中距身份 = 龄相混调 + 环带节奏；去宿存
 *  箨带/微变/暗化；**噪声库仅 striped 注入〔退化条痕 Mid 承重〕default 零库**） */
const FORTUNEI_CULM_MUL_MID = /* glsl */ `
diffuseColor.rgb = ftnCulm;
`;

/** 合成·Low（龄相谱 only——远距「黄绿-淡绿混调」；去环带去节相位去条痕去
 *  微变零噪声零库去透射） */
const FORTUNEI_CULM_MUL_LOW = /* glsl */ `
diffuseColor.rgb = ftnCulm;
`;

/** 背光透射·秆域（实心低透 0.06——绿秆微透光感〔moso/propinqua/
 *  ventricosa 同值档〕；透光色绿调） */
const FORTUNEI_CULM_TRANSLUCENCY = /* glsl */ `
// fortunei:culm —— 背光微透（0.06 实心低透——绿秆微透光感；绿调微透）
#if NUM_DIR_LIGHTS > 0
  float ftnBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  outgoingLight += vec3(0.34, 0.52, 0.26) * directionalLights[0].color * pow(ftnBackF, 3.0) * 0.06;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 秆材质（组 0——秆管域 v∈[0,1)）：**弱谱两点 lerp + 单环最平档 + 宿存箨
 * 节部浅色带 + striped 退化条痕**——per-culm 龄相（ageT 直读单源）+ 弱谱
 * 黄绿→淡绿黄（族内谱端色差最小档——非观秆身份位）+ 单环 0.26 最平档乘法
 * 暗化 + 节间微色 + 干基暗化 + 秆面微变（High）。「光滑无毛」absence（零沟
 * 脊零皮孔零剥落 + 零白粉）。level 分档（缺省 'high'）：Mid 单环简版 + 去
 * 宿存箨带/微变/暗化；Low 龄相谱 only。preset 分叉：striped = 退化条痕
 * ≤6% 提亮（High/Mid——观叶条纹的秆侧退化回声，弱读向非现实锚）。
 * 底参：culmYoung 黄绿（记账位——GLSL 域内弱谱 lerp 绝对赋色）/ m 0 /
 * r 0.42 竹皮光洁档（「光滑无毛」FRPS=FOC——moso/propinqua/ventricosa
 * 0.42 同值档独立记档；环带微糙 +0.06 经 roughnessmap 注入）/ FrontSide
 * （秆管闭合实体——无裁切无 alphaTest）。
 */
export function createFortuneiCulmMaterial(
  level: number | string = 'high',
  preset: FortuneiCardPresetId | string = 'default',
  _profile: BambooShapeProfile = FORTUNEI_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeFortuneiLevel(level);
  const pv = normalizeFortuneiPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: FORTUNEI_CULM_YOUNG_COLOR, // 幼秆黄绿（记账位——GLSL 域内弱谱 lerp 绝对赋色；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.42, // 竹皮光洁档（「光滑无毛」FRPS=FOC——0.42 同值档独立记档）
    side: THREE.FrontSide, // 秆管闭合实体（无卡类裁切需求）
  });
  material.defines = { USE_UV: '' }; // 节相位域 = 秆管 uv（u 周向 / v 沿秆归一弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const ringBody = lv === 'low' ? '' : fortuneiCulmRings(lv); // Low 去节相位/环带变量段
  const striataBody = pv === 'striped' && lv !== 'low' ? FORTUNEI_CULM_STRIATA : ''; // 退化条痕（striped High/Mid——Low 去远距不可辨）
  const toneBody = lv === 'high' ? FORTUNEI_CULM_TONE : '';
  const mulBody = lv === 'high' ? FORTUNEI_CULM_MUL : lv === 'mid' ? FORTUNEI_CULM_MUL_MID : FORTUNEI_CULM_MUL_LOW;
  const ringRough = lv === 'low' ? '' : ' + 0.06 * ftnRing1'; // 环带微糙（节环材质差异——Low 无环）
  const roughBody = `roughnessFactor = clamp(0.42${ringRough}, 0.05, 1.0); // 节环带微糙${lv === 'low' ? '（Low 无环带项）' : ''}`;
  const nodePhaseLib = lv === 'low' ? '' : FORTUNEI_NODE_PHASE; // 节相位 High/Mid 注入（Low 去）
  const body = `${FORTUNEI_CULM_AGE}
${FORTUNEI_CULM_COLOR}
${ringBody}${striataBody}${toneBody}${mulBody}`;
  const noiseLib = (lv === 'high' || (pv === 'striped' && lv === 'mid')) ? FACILITY_GLSL_NOISE : ''; // 噪声库 High 注入 + striped Mid（退化条痕 Mid 承重——multiplex alphonse 同判）；default Mid/Low 零采样零库
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${FORTUNEI_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${FORTUNEI_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
${FORTUNEI_CULM_FRAG_DECLARE}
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
        `${FORTUNEI_CULM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `fortunei:culm${levelKeySuffix(lv)}${presetKeySuffix(pv)}`; // 6 键 = level × preset（F4 档位×卡唯一）
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 叶簇卡材质（组 1——卡域 v∈[2,3)）：**披针簇生聚合卡 SDF（7 叶谱工程定档
 * ——每小枝 4–7 叶 Verified 族内最多位：主叶 + 内对 + 中对恒在 + 外对 92%，
 * 在场 ∈ [5,7]）+ 观叶条纹载波主位（族内首例叶面材质差分——最近叶横向条带
 * + per-leaf 相位/覆盖 + 色相谱浅黄↔近白 + 龄相弱化上强下弱 + 亚像素退化）**
 * + 两面色（gl_FrontFacing 路由 leafGreen 绿底 ↔ leafLower 灰绿密毛——
 * 叶背密毛族内独有位；条纹两面恒在）+ 逐叶变奏 + 透射 0.30 草质带。level
 * 分档（缺省 'high'）：Mid = 7 叶简版（去叶内弧去叶团去噪声库）+ 条纹降载
 * ×0.75；Low = 团剪影 + 整体花叶混色（零条带）+ 去透射（片元零噪声先天
 * 成立）。**preset 分叉 = 条纹载波幅度/色偏重映射（default [0.25,0.85] ∥
 * striped [0.55,1.0] 强化 + 偏白）**——geometry/深度跨卡恒等（dualCard）。
 * 风动两尺度同秆（aBend = 挂点弧长卡位权重——悬臂随秆矮化弱化 + 高频细颤
 * 增强档）。底参：leafGreen 绿底（记账位——GLSL 域内两面路由绝对赋色）/
 * m 0 / r 0.48 薄叶微泽档（族先例同值带；背面 +0.06 微糙——密毛哑光读向）/
 * DoubleSide（卡面双面可见——两面异色路由）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。
 */
export function createFortuneiLeafCardMaterial(
  level: number | string = 'high',
  preset: FortuneiCardPresetId | string = 'default',
  _profile: BambooShapeProfile = FORTUNEI_SLOT0_PROFILE,
): THREE.MeshStandardMaterial {
  const lv = normalizeFortuneiLevel(level);
  const pv = normalizeFortuneiPreset(preset);
  const material = new THREE.MeshStandardMaterial({
    color: FORTUNEI_LEAF_GREEN_COLOR, // 绿底（记账位——GLSL 域内两面路由 + 条纹叠加绝对赋色；色锚单源）
    metalness: 0,
    roughness: 0.48, // 薄叶微泽档（族先例同值带独立记档）
    side: THREE.DoubleSide, // 卡面双面可见（两面异色经 gl_FrontFacing 路由）
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const sdf = fortuneiLeafSdfSource(lv);
  const stripeBody = lv === 'low' ? fortuneiLeafStripeLow(pv) : fortuneiLeafStripe(pv, lv); // Low = 整体花叶混色段（零条带）
  const varBody = lv === 'high'
    ? FORTUNEI_LEAF_HEAD + stripeBody + FORTUNEI_LEAF_VAR + FORTUNEI_LEAF_CLUMP + FORTUNEI_LEAF_SHADE + FORTUNEI_LEAF_MUL_HIGH
    : FORTUNEI_LEAF_HEAD + stripeBody + FORTUNEI_LEAF_VAR + FORTUNEI_LEAF_SHADE + FORTUNEI_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 条纹降载 / 透射注入）
  const domainVars = 'float vftCardAlpha = 1.0; float vftClumpR = 0.5; // 透射 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = `${domainVars}${varBody}`;
  const noiseLib = lv === 'high' ? FACILITY_GLSL_NOISE : ''; // 噪声库仅 High 注入（叶团 Mid/Low 去采样——条纹载波为 SDF 域常数项零噪声依赖）
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${FORTUNEI_WIND_DECLARE}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
${FORTUNEI_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vFortuneiJit;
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
roughnessFactor = clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.06 + (vftClumpR - 0.5) * 0.03, 0.05, 1.0); // 背面微糙 +0.06（下表面密毛毛被哑光读向——族内独有位）+ 叶团糙度（High；Mid/Low 哑元 0.5 中性）`,
    );
    if (lv !== 'low') { // Low 去透射（远距逆光透射不可辨）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${FORTUNEI_LEAF_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `fortunei:leaf${levelKeySuffix(lv)}${presetKeySuffix(pv)}`; // 6 键 = level × preset（条纹主位在叶——leaf 随卡分叉）
  applyTreeFadeDither(material);
  return material;
}

/**
 * 卡影裁切深度材质（customDepthMaterial 用）：**v < 1.5 秆管实心 / v ≥ 1.5
 * 卡 SDF**（域路由单守卫——沿家族契约值，3a 导出落地后测试双锁）+
 * alphaTest 0.5。SDF alpha 与卡表面材质共享同一 GLSL 生成器串（同档同串
 * ——表面改叶形/条纹深度自动同步；条纹 out 参数哑元弃用 = alpha 本体零变化）；
 * jitter = FORTUNEI_CARD_JIT_EXPR 共享表达式（与表面 FORTUNEI_WIND 逐字同串
 * ——影/表面叶形逐位一致前提）；**零 preset 分叉（结构性）**——观叶色卡
 * = 纯色层条纹，深度跨卡恒等（dualCard 承证位）。**深度片元不挂噪声库**
 * （SDF 串零 facVnoise）；风动不进 depth pass（静态影取舍沿先例）；影
 * pass 侧向由 shadowMap 按主材质 DoubleSide 覆写双面；alphaTest 由
 * shadowMap 按主材质 alphaToCoverage 覆写 0.5（与本值一致）。
 */
export function createFortuneiCardDepthMaterial(
  level: number | string = 'high',
  _profile: BambooShapeProfile = FORTUNEI_SLOT0_PROFILE,
): THREE.MeshDepthMaterial {
  const lv = normalizeFortuneiLevel(level);
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（+ 秆域实心路由）
  const sdf = fortuneiLeafSdfSource(lv); // 档内与表面一致（7 叶全形 / 7 叶简 / 团）——零 preset 维（深度跨卡恒等）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aSeed; // 与表面 jitter 同源（SDF alpha 表面/深度逐位一致前提——aSeed 缺省 0 同安全）
attribute float aLeafRand; // 3a 烘焙逐卡 jitter 宿主（卡组 posHash——管组 ageT 值不入 SDF 域）
varying float vFortuneiJit; // SDF jitter 源（与表面 FORTUNEI_WIND 同式同常数——depth 无风动位移，仅 jitter hash）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vFortuneiJit = ${FORTUNEI_CARD_JIT_EXPR}; // per-card jitter hash（与表面逐字同串——影裁切与表面叶形一致）`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vFortuneiJit;
${sdf}
${FORTUNEI_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = fortuneiDepthAlpha(vUv, vFortuneiJit); // 域路由：v < 1.5 秆实心 / v ≥ 1.5 卡 SDF（家族契约阈值；零 preset 分叉——深度跨卡恒等）`,
    );
  };
  material.customProgramCacheKey = () => `fortunei:leaf-depth${levelKeySuffix(lv)}`;
  return material;
}

// ── 单入口材质组（F5 冻结签名——3a 入口 asset_bamboo_fortunei 声明的消费面）────────────

/** 材质组返回形（**件名 = 3a 入口消费名**：culm = 组 0 秆管 / canopy = 组 1
 *  叶簇卡 / canopyDepth = mesh 级 customDepthMaterial 双域路由——五前成员
 *  Bundle 同构，组序 [秆, 卡] 对位） */
export interface FortuneiMaterialsBundle {
  culm: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口材质组聚合工厂（**F5 冻结签名**：`createFortuneiMaterials(profile,
 * level, preset) → { culm; canopy; canopyDepth }`——3a 入口按此签名逐位解构
 * 调用）。双卡成员：culm/canopy 随 preset 分叉（观叶条纹主位在叶 + 秆侧
 * 退化条痕——位 2/3）/ canopyDepth 零分叉（SDF alpha 跨卡恒等——dualCard）。
 * level 宽型收（number | string——normalizeFortuneiLevel 语义路由）。每次
 * 调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）。
 */
export function createFortuneiMaterials(
  profile: BambooShapeProfile,
  level: number | string = 'high',
  preset: FortuneiCardPresetId = 'default',
): FortuneiMaterialsBundle {
  return {
    culm: createFortuneiCulmMaterial(level, preset, profile),
    canopy: createFortuneiLeafCardMaterial(level, preset, profile),
    canopyDepth: createFortuneiCardDepthMaterial(level, profile),
  };
}
