/**
 * runtime/procedural/tree/euonymus/euonymusMaterials —— 冬青卫矛
 * （*Euonymus japonicus* Thunb.〔FRPS 45(3):14 条目 15 正名冬青卫矛、苗木通名大叶
 * 黄杨——非黄杨科口径钉死本种〕，asset_shrub_euonymus）叶簇卡（对生叶对列）/ 枝干 /
 * 叶簇卡影深度材质（T014.1 Step 3b，**灌木族首成员材质实例**——阔叶域 27 例外第一
 * 灌木生活型：多干丛生 + 近地面密生 + 修剪双形消费语义三身份轴的材质侧首证；卫矛
 * 科 Celastraceae 首例〔对生叶序跨科第三例消费——Oleaceae ×2 → Celastraceae〕+
 * **倒卵-椭圆钝圆先端叶 SDF 库内首例**〔乔木族渐尖/急尖谱的差分位〕+ **卡内径向
 * 缘带双变体卡首例**〔aurea 金边 broad / albo 银边很狭——FRPS 两变型正列〕+
 * **clipped 修剪态材质首例**〔表面处理差异非色差〕+ **枝龄 v 域门控皮首例**）。
 *
 * 职责：复制 osmanthus/yedoensis/micromalus 先例已验收的配方方法（onBeforeCompile
 * 注入工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 /
 * 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按冬青卫矛自己
 * 的 Reference Spec 换装——Spec docs/research/euonymus-reference.md **1.0**（任务书
 * 锚点 1.0，开工前已校验一致；生产一律以「消费摘要」区为准，叶形/缘/色/光/变体
 * 色域/枝干色分置下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离）】
 *   - 四工厂签名：createEuonymusCanopyMaterial(level, preset) /
 *     createEuonymusBarkMaterial(level) / createEuonymusCanopyDepthMaterial(level)
 *     => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildEuonymusMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。**四卡单工厂路由（本资产新形态：结构级双包络
 *     〔default/clipped——presetSplitsGeometry 归 3a〕与材质级双变体〔aurea/albo
 *     ——几何与 default 共享〕统一经 canopy 工厂 preset 参路由）**：缺省/'default'/
 *     未知 id → default 深绿蜡亮身份卡；'clipped' → 修剪几何态观感卡（**同叶 SDF
 *     + 表面处理差异**：变奏均化 ×0.5 + 逐卡微剪切面 facet 光泽差——非色差）；
 *     'aurea' → 金边变体卡（**卡内径向缘带**：缘金 on 深绿底）；'albo' → 银边
 *     变体卡（缘带宽窄于金边——Spec「很狭的银白色条带」vs 金边 broad）。三变体卡
 *     与 default **共享叶 SDF 结构**（SDF 字符串逐字同源——色域切换，测试锁）。
 *   - **卡 uv 契约（冻结——违反即红；2026-10-05 中断恢复轮改版）**：叶簇卡
 *     **u = 卡内横向空间坐标 [0,1]（s = u − 0.5 卡心居中——osmanthus/
 *     yedoensis 双先例的叶卡族契约；对生 ±s 镜像语义直接承载）**；**uv.u 不
 *     承载逐卡常数**（空间坐标卡内连续变化——逐对/逐卡变奏 hash 源 = aLeafRand
 *     〔逐卡常值 [0,1) 同卡 6 顶点同值，osmLRand 同 DAG〕）；v∈[0,6) **原始域
 *     坐标平移不变场**消费（卡内任意 v 基位统计等价——对 3a 卡 v 基位稳健）。
 *     【恢复轮根因记档：原「u = 逐卡相位 + euoSpread 绝对世界投影」把花卡 u
 *     契约误用于叶卡——方案 A 绝对投影仅对周期图案成立（011.6 koe 斜枝列有
 *     折折叠加），本资产对生叶对列非周期（叶半宽 0.083–0.14 s 单位 ≈ ±4–7mm
 *     世界距）→ 无折叠绝对消费下除世界原点平面 ±7mm 带外全片元 alpha<0.5 被
 *     alphaTest 裁穿（裸枝+须状残点灾难；主代理像素 + CDP 定位）——euoSpread
 *     已删除，vCardNrm 重建链随之移除】。**皮组 v∈[6,7) = 枝龄编码域**（v =
 *     6.0 + ageNorm·0.97，老 0 → 嫩 1；阈值 6.42/6.58 中带过渡——v∈[6.0,6.5)
 *     老枝灰绿-灰褐 ↔ v∈[6.5,7.0) 小枝绿）；皮管 u = 环绕一周（家族圆柱口径）。
 *     深度材质域路由阈值 6.0：v < 6.0 叶簇卡 SDF / v ≥ 6.0 皮组实心（域 + rand
 *     双守卫）。
 *   - **卡 0.85 宽长比同源派生（冻结）**：EUONYMUS_CARD_WIDTH_LENGTH_RATIO =
 *     0.85（本文件冻结导出——profile Step 2 未建卡结构位，3a 几何卡宽/长比 import
 *     本值对账）；CARD_ASP = 1/0.85（t 单位→卡内横向单位各向同性折算——横向域
 *     回归卡内坐标后世界尺度对应由 3a 卡 uv 铺卡承载；恢复轮删除原 CARD_W_MID
 *     世界投影归一分母〔euoSpread 随动——无 GLSL 消费面〕）。
 *   - **色锚单源（冻结——EUONYMUS_PRESET_COLOR_ANCHORS 本文件冻结导出，禁手写
 *     十六进制禁双写）**：六值 = leaf 深绿 0x356844（default 身份卡——osmanthus
 *     #38683a 深绿谱位对位但独立取值〔同绿对教训：B 通道 +10 蜡质冷蓝绿差分〕）/
 *     clippedLeaf 深绿同值 + 剪切注记（表面处理差异非色差——独立键 = 3a meta
 *     swatch 四卡对账位）/ aureaMargin 金缘 0xe6c235（R−G = 36 / R−B = 177——
 *     Bean's "broad, irregular, rich yellow margin" rich 端）/ alboMargin 银缘
 *     0xe9eef0（R−G = −5 冷银白）/ twig 小枝绿 0x6e8c5a + oldStem 老枝灰绿褐
 *     0x8a8478（**两值 profile stemMaterial import 再导出**——Step 2 已交付的
 *     数值面单源，DAG 上游 = profile；叶域四值 DAG 上游 = 本文件——profile 未含
 *     preset 色锚位，micromalus 方向差异记档）。3a meta swatch / 3c 冠色行消费
 *     本表。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/皮基部
 *     暗化消费面；vs osmanthus 仅 blossom 卡声明）顶点属性消费（四卡全配方
 *     需要）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 恒 0 缺省安全；卡内
 *     aBend 根 0 → 尖 1；皮组 aBend/aLeafRand 恒 0）。**aLeafRand 双职（恢复轮
 *     扩容）：叶卡逐对/逐卡变奏 hash 源〔对距/基位/逐节 hash/轴带宽/快颤分档/
 *     clipped facet——uv.u 回归空间坐标后的唯一逐卡通道〕+ 深度皮组实心守卫**。
 *     vCardNrm 随横向重建删除移除（恢复轮——无消费面）。**树高锚 = 1.10m 同源（×0.90909——
 *     profile slot-0 heightDomain [1.04, 0.12] 域中值 1.10 直读〔照片双读 1–1.2m
 *     中位承重〕；锚同步轮直读涌现值无独立锚值——3c Stage 实测后偏差 >2% 归校准
 *     轮同步回调〔回调位 = EUO_WIND position.y × 0.90909 行 + EUO_LEAF_SHADE 冠基
 *     行 + 皮门控带〕；摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动）**。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；表面/深度 SDF 输入面同名同值（卡 uv + vLeafRand——恢复轮
 *     随横向域回归卡内坐标移除 vTreePos/vCardNrm 重建链）；**深度材质不随 preset
 *     分叉**（clipped/aurea/albo 与 default 共享深度链——几何 alpha 同源：变体
 *     卡差异全部在色域/表面处理，SDF 字符串跨 preset 逐字一致的结构性保证）。
 *
 * 【叶簇卡 SDF——对生叶对列（卡内横向域全 ALU 零噪声；osmanthus 团簇卡结构
 *   语法 + fraxinus 对生窗列科征表达的合流改写——跨科第三例消费）】
 *   结构 = **对列轴带 ∪ 对生叶对列**两层：
 *   ① 横向域 = 卡内坐标：s = uv.x − 0.5（域 [−0.5,+0.5]——osmanthus/
 *      yedoensis 叶卡族契约的 u−0.5 卡心居中同式；对生 ±s 镜像语义直接承载）。
 *      逐对/逐卡 hash 源 = aLeafRand（uv.u 空间坐标不承载逐卡常数——恢复轮
 *      迁移）。表面/深度两材质同名同值。
 *   ② 对列轴带：半宽 0.024–0.032 连续竖带（对生对的着轴短枝——通贯卡窗；色层
 *      罩小枝绿细位）。
 *   ③ 对生叶对列：对距 0.28–0.34 t 单位（对生叶序节间规则——逐卡常数）+ 基位
 *      相位平移（任意卡窗统计等价）+ 96% 节位有对（缺席 = 节间裁穿——簇内孔隙；
 *      每窗 ≈3 对）：**两叶 ±s 严格镜像 = |s| 折算进 +叶帧**（共享 lean/长/宽/
 *      包络/钝齿相位的逐节 hash——fraxinus「对生严格变体」同款纪律，JS 镜像锁
 *      零差）：叶仰角 0.45–0.85 rad（约 26–49° 外斜上仰对生姿）/ 叶长 0.34–0.42
 *      s 单位 / 长宽比 1.50–2.05（真叶 1.5–2.2 配对带）/ 包络指数椭圆↔倒卵
 *      1.00–1.40（峰 v 0.50–0.61——FRPS「倒卵形或椭圆形」）+ **基指数 0.86–0.66
 *      阔楔↔圆基过渡带**（FRPS「基部楔形」vs FOC「base orbicular」两源分歧带——
 *      逐对变奏承载）+ **apex 指数 0.62 钝圆先端**（库内首例——乔木族渐尖/急尖
 *      谱〔osmanthus 1.10–1.32 / yedoensis 1.30 / mcm 1.14〕的对位改写：FRPS
 *      「先端圆阔或急尖」钝圆主读 + Bean's "usually blunt or rounded at the
 *      apex"；apex 满宽读向 v 0.92 处半宽 ≈42–51%·极值 vs 渐尖谱 ≈16%）。
 *   ④ **上半部浅细钝齿 crenulate 弱载波**（四源强证据但亚像素弱表达档：载波
 *      34.56 ≈ 2π·5.5 疏钝齿〔族齿载波不串种：≠ tree3a 裂 31.42 / osmanthus
 *      37.70 / mcm 65.97 / yedoensis 56.55·131.9 等〕pow1.6 钝圆 + **峰幅 =
 *      0.18×半宽比例幅**〔vs 锯齿档绝对幅——叶尺度半宽 0.08–0.12 内的弱于锯齿
 *      档表达〕+ **上半部门控** smoothstep(0.50,0.60)→(0.90,0.97)〔FOC
 *      "crenulate distally, nearly entire proximally" 位段句直读〕）。**Mid/Low
 *      去载波**（亚像素非身份承重——osmanthus 弱齿同判例；SDF 两变体同串）。
 *   ⑤ 侧脉 6–8 对**不显**（FOC 单源——弱表达档 0.22/0.12 低于 osmanthus
 *      0.34/0.20 一档；载波 43.98 ≈ 2π·7 带中值——与 osmanthus/micromalus 等
 *      先例脉载波同值偶然，脉载波非齿载波不适用不串种规则）+ 中脉亮带（High
 *      色层）。
 *   JS 镜像锚（调参收口值）：对生镜像零差（严格对生）/ 卡窗填充率 ≈0.26–0.30
 *   （叶量抽象带——vs osmanthus 花簇点簇 0.21 高一档：灌木密生读向由几何 12 卡/
 *      簇位 × 6 对生对叠合承载）/ 对数恒 3/窗（对距 0.28–0.34 × 96% 存在）/
 *   包络外探针裁穿 ≥95%。
 *
 * 【革质蜡亮表面（osmanthus 光泽谱位对位）】
 *   - **roughness 0.46 蜡亮低档**（NC State "Waxy, lustrous"——ligustrum 0.44 <
 *     euonymus 0.46 < osmanthus 0.48 革质光亮带内独立值；clipped 0.44 均匀微亮
 *     + 逐卡 facet 光泽差 ±3%）+ 两面糙度差 +0.08（背面哑光——弱于 osmanthus
 *     +0.12 一档）。
 *   - **两面色差弱档**（NC State "lighter below" 单源 Inferred——弱表达：背面
 *     ×(1.05,1.07,1.04)，弱于 osmanthus (1.08,1.10,1.06)）。
 *   - **透射 0.205 革质蜡亮弱端**（值域链新低：euonymus 0.205 < ligustrum 0.21
 *     < osmanthus 0.215 < camphor 0.22——蜡质覆被最厚读向）+ 深绿透光色。
 *   - 叶背两面/透光/叶团档位记档：High/Mid 保留透射（逆光绿丛中距读向）/ Low 去
 *     透射片元零噪声；叶团（High 中频斑块——波长 ≈0.19m ≈ 丛幅 1/5–1/6 灌木
 *     尺度缩频）。
 *
 * 【皮语言不立号（Step 1 裁定 8——谱系 Unknown 弱链：多干灌木叶幕密生皮面近距
 *   可见度低 + 干皮沟脊/皮孔/剥落全源零句；皮面按「平滑低纹理 + 色分置」工程
 *   处理，模块头记档，不立第 20 语言号）】
 *   - **枝龄 v 域门控色分置（库内首例——皮色按枝龄而非高度带门控：FOC「branches
 *     gray-green to gray-brown…twigs green to light green」按枝龄分置种级直句的
 *     契约化）**：v∈[6.0,6.5) 老枝灰绿褐 0x8a8478 ↔ v∈[6.5,7.0) 小枝绿
 *     0x6e8c5a，smoothstep(6.42, 6.58) 中带过渡；3a 冻结编码 v = 6.0 +
 *     ageNorm·0.97。
 *   - **小枝微四棱**（FRPS「小枝四棱，具细微皱突」——4 纵棱 u 域载波 ±2.5%，
 *     High 近距弱表达：棱谷微暗线 + 棱线随游走微扭；Mid/Low 随档去——微棱几何
 *     侧另有 3a 棱线表达记档）。
 *   - 平滑低纹理微变 ±4%（第 19 语言平滑机制同型工程处理——**不立号记档**：零
 *     皮孔零横纹零剥落零三色带；老化路径无记载不进）；roughness 0.66 平滑基底
 *     （小枝微泽 −0.04）；基部弱暗化（多干近地 0.08–0.55m 带 ×0.35 低调弱档，
 *     High）；苔藓/地衣不做。
 *
 * 【风动两层——灌木缩档 + 叶卡快颤两档（逐卡 hash 分档）】
 *   整丛缓摆 ~0.21Hz / 顶梢 ~2.0cm（**灌木缩档**：低矮丛生根域短杠杆——摆幅
 *   0.020 vs 乔木 0.035–0.045 档、频率 1.35 小体量微快；aSeed 个体相位，hash
 *   常数 117.419/92.317 与先例相位流去相关）+ 卡级快颤**两档**（**逐卡 hash
 *   分档** step(0.46, fract(aLeafRand·7.31+0.17))——本资产单卡型无花/叶卡域
 *   开关位，两档经 aLeafRand 承载〔恢复轮 hash 源迁移——uv.u 回归卡内空间
 *   坐标〕：高频低幅档 17–25 rad/s × ≤3.2mm（对生对细弱
 *   短柄端）/ 中频中幅档 12–17 rad/s × ≤4.6mm；**aBend 契约实值**——3a 卡组
 *   消费：卡根 0 → 卡尖 1 线性，皮组恒 0）。**树高锚 1.10m 同源**（×0.90909
 *   ——profile slot-0 域中值直读，锚同步轮无独立锚值）。风动三档四卡同源不动
 *   （档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 12 键，bark/depth =
 *   level 各 3 键——全 18 键互异）】
 *   - canopy：High = 对生叶对列全形（对列 + 轴带 + 钝齿载波）+ 侧脉 + 叶团 +
 *     透射 + 两面色差；Mid = SDF 简版（去钝齿载波——亚像素非身份承重）+ 去叶脉/
 *     叶团（透射 High/Mid 保留——逆光绿丛中距读向）+ 变体缘带保留（远距斑叶
 *     读向）；Low = 同 Mid SDF + 去透射，片元零噪声。四卡同构分档（变体差异
 *     全部在色层——SDF/分档结构跨 preset 恒同）。
 *   - clipped 差异面（全档）：变奏均化 ×0.5（逐对色相/明度 + 叶团对比减半——
 *     「卡面更均匀平整」修剪观感）+ 逐卡微剪切面 facet 光泽差（roughness 底
 *     0.44 + aLeafRand 相位 ±0.03〔恢复轮 hash 源迁移〕——绿篱球 sheared 表面
 *     的多小平面读向）。
 *   - bark：High = 平滑微变 + 枝龄分置 + 微四棱 + 基部弱暗化；Mid = 平滑微变 +
 *     枝龄分置（微棱/暗化随档去——中距身份 = 枝龄色分置）；Low = 色调均值化 +
 *     枝龄分置（远距剪影项三档保留——冠缘绿细枝 vs 灰绿褐干），零噪声采样。
 *   - depth：SDF 档内同步（High = 钝齿版 / Mid·Low = 简版）+ 皮组实心守卫
 *     （aLeafRand ≡ 0 → step(0.0001) mix + v≥6.0 域守卫双保险——platanus 恒等
 *     attribute 先例）；**不随 preset 分叉**（四卡共享深度链——变体卡 SDF 逐字
 *     同源的结构性保证）。**深度片元不挂噪声库**（SDF 字符串零 facVnoise——
 *     引入即深度编译暴雷的保护性约束）。
 *   - customProgramCacheKey：'euonymus:canopy'[:level][:preset] / 'euonymus:
 *     bark'[:level] / 'euonymus:canopy-depth'[:level]（canopy 12 键 × '+dither'
 *     后缀 + bark 3 键 +dither + depth 3 键裸 = 18 键全异；euonymus 前缀不与
 *     先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High 片元 = 1× vnoise（叶团）3× + 对生叶对列 SDF（hash + 三角 +
 *     pow ×2 ≈ 双叶包络）≈3× + 脉 ≈1× + 色合成（变奏/缘带/透射/两面）≈2× ≈
 *     **9×**（osmanthus 叶路径同量级）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×
 *     （库 3 死码）；
 *   - 深度片元 = 对生叶对列 SDF 纯 ALU ≈ **5.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 相位分档 ALU，无循环。
 *
 * 【镜像偏离记档（vs osmanthus 复制源——简报明示项，非契约破例）】
 *   ① 单卡型四卡路由（vs osmanthus 双卡双路由）：无花簇卡——[0,6) 域 = 叶簇卡
 *      本域；clipped/aurea/albo 三变体与 default 共享 SDF 与分档结构（差异全部
 *      在色层/表面处理——「几何与 default 共享」任务书裁定的材质侧形态）；
 *   ② 叶 SDF = **对生叶对列簇卡**（osmanthus 团簇卡结构语法 + fraxinus 对生窗列
 *      合流——对生科征的卡内表达：±s 严格镜像共享逐节 hash）；单叶特征（倒卵-
 *      椭圆 / 钝圆先端 0.62 / 阔楔-圆基 0.86–0.66 / crenulate 34.56 比例幅）在
 *      叶局部帧内表达——卡内多叶的逐叶 SDF 首例（vs 先例单叶卡全卡包络）；
 *   ③ 色锚 DAG 方向 = 混合单源（叶域四值本文件冻结导出 / 枝干两值 profile
 *      import 再导出——profile Step 2 未含 preset 色锚位记档；3a/3c 消费面统一
 *      走 EUONYMUS_PRESET_COLOR_ANCHORS）；
 *   ④ 皮 = 枝龄 v 域门控首例（vs 先例高度带门控）+ 微四棱 u 域载波 + 不立号
 *      记档（第 19 语言机制同型工程处理）；
 *   ⑤ 风动 = 灌木缩档（摆幅 0.020 / 频率 1.35 / 树高锚 1.10m 同源）+ 两档经
 *      aLeafRand 分档（无卡型域开关位；恢复轮 hash 源迁移）；
 *   ⑥ 深度域路由反向（v < 6.0 叶卡 / v ≥ 6.0 皮——vs osmanthus v ≥ 6.0 叶域）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 对生对列最近节求值的邻对重叠带（叶 t 向展幅 ≈±0.21 vs 对距 0.30–0.36——
 *      节间重叠带 ≤0.09 只取最近节的 alpha，软缘下缺口不显；花簇卡格心归属同型
 *      取舍记档）；
 *   ② crenulate 齿的 Mid 去载波（亚像素非身份承重——若 Step 4 近景判读要求中距
 *      保齿，改齿带版族判例路径归校准轮）；
 *   ③ 侧脉对数 6–8 为 FOC 单源（弱表达 0.22/0.12——不承重档；对数锚第二例
 *      主张不立，osmanthus 锚归属不变）；
 *   ④ 皮组枝龄编码 v = 6.0 + ageNorm·0.97 的 3a 映射（干/L1–L2 → 老域、
 *      L3–L4 → 小枝域的 ageNorm 分级归 3a；中带 6.42/6.58 过渡带内枝的混色
 *      读向记档）；
 *   ⑤ 树高锚 1.10m 同源 + 丛冠基 0.12m 工程占位（3c Stage 实测同步轮回调——
 *      简报 ±2% 对齐目标；摆幅/频率绝对量不随锚联动）；
 *   ⑥ （已消解 2026-10-05 恢复轮）卡法线与 UP 非共线前提——随 euoSpread 横向
 *      重建删除不再适用（叶卡横向域 = 卡内坐标，无卡姿态前提）；
 *   ⑦ clipped 微剪切面 facet 光泽差的远距有效性（Low 档保留——若 Step 4 判读
 *      远距不可辨可 Low 去，归校准轮裁定）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（BROADLEAF_CANOPY_CROWN_PRESETS
 *   四卡行——3c 接线）与 meta swatch（3a）两者消费 EUONYMUS_PRESET_COLOR_
 *   ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0 heightDomain
 *   （锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../types';
import { applyTreeFadeDither } from '../treeFadeDither';
import { EUONYMUS_SLOT0_PROFILE } from './euonymusShapeProfile';
// 冻结卡域常量单源（Task 8a 迁移第四文件——阶段 1 miscanthus/zephyranthes 同型）：
// 皮组域基自此派生，深度域路由阈值与枝龄门控 GLSL 字面量经 fmt 注入——材质侧
// 消费不 import 几何模块。
import { EUONYMUS_CARD_V_DOMAINS } from './materialDomains';

/** 皮组枝龄编码域基（v 域路由阈值——materialDomains 单源派生；GLSL 经 fmt 注入） */
const EUO_BARK_V_BASE = EUONYMUS_CARD_V_DOMAINS.bark.vBase;

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`euonymus 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（卡 0.85 宽长比本文件冻结导出；恢复轮删 CARD_W_MID 世界投影分母）──

/**
 * 卡宽/长比冻结值 **0.85**（**冻结接口**——3a 几何卡宽/长比 import 本值对账；
 * 近径向对称叶簇卡各向同性读向——cerasifera/persica/yedoensis/mume/spectabilis/
 * micromalus/osmanthus 家族冻结比同值。profile Step 2 未建卡结构位 → 冻结常量
 * 归本文件，3a 消费面）。
 */
export const EUONYMUS_CARD_WIDTH_LENGTH_RATIO = 0.85;

// （2026-10-05 恢复轮）原 EUO_CARD_W_MID = profile leafWidth 域中值 0.05 为
// euoSpread 绝对世界投影的归一分母——随横向域回归卡内坐标（s = uv.x − 0.5）删除，
// 无 GLSL 消费面；卡世界尺度对应改由 3a 卡 uv 铺卡承载（profile 单源对账随动撤）。
/** 卡各向同性比（t 单位→卡内横向单位折算）：卡长/卡宽 = 1/0.85（冻结比倒数） */
const EUO_CARD_ASP = 1 / EUONYMUS_CARD_WIDTH_LENGTH_RATIO;

/** 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值 **1.10m**
 *  同源直读（[1.04, 0.12] → 1.10——照片双读圆丛/球 1–1.2m 中位承重 [P1/P3]；
 *  锚同步轮直读涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调） */
const EUO_TREE_HEIGHT = EUONYMUS_SLOT0_PROFILE.heightDomain[0] + EUONYMUS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚六值（冻结接口——EUONYMUS_PRESET_COLOR_ANCHORS 单源，禁手写十六进制禁双写；
//    叶域四值本文件冻结〔profile 未含 preset 色锚位——DAG 上游 = 本文件〕+ 枝干两值
//    profile stemMaterial import 再导出〔DAG 上游 = profile〕）──────────────────────

/** 冬青卫矛 preset 色锚表（四卡 + 枝干两色——3a meta swatch / 3c 冠色行消费面） */
export interface EuonymusPresetColorAnchors {
  /** 叶底深绿 #356844（default 身份卡 + 四卡共享绿底——osmanthus #38683a 深绿谱位对位独立取值〔同绿对教训〕：G−R = 51 / B 通道 +10 蜡质冷蓝绿差分；三源 "Waxy, lustrous, dark green" 深绿暗端） */
  leaf: number;
  /** clipped 卡深绿（**值 = leaf 同深绿 + 剪切注记**：修剪几何态观感 = 表面处理差异〔变奏均化 + 微剪切面 facet〕非色差——独立键 = 3a meta swatch 四卡对账位） */
  clippedLeaf: number;
  /** aurea 金缘 #e6c235（var. aurea-marginatus FRPS 正列——R−G = 36 / R−B = 177；xdhjys「叶缘金黄色」+ Bean's "broad, irregular, rich yellow margin" rich 端） */
  aureaMargin: number;
  /** albo 银缘 #e9eef0（var. albo-marginatus FRPS 正列——R−G = −5 冷银白；xdhjys「很狭的银白色条带」+ Bean's "edged with white; the margin is narrow"——窄于金边 broad） */
  alboMargin: number;
  /** 小枝绿 #6e8c5a（FOC "twigs green to light green" + 照片双帧 green angular shoots——profile stemMaterial.twigColor 单源再导出） */
  twig: number;
  /** 老枝灰绿褐 #8a8478（FOC "branches gray-green to gray-brown"——profile stemMaterial.oldStemColor 单源再导出） */
  oldStem: number;
}

/** 冬青卫矛 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch / 3c 冠色行全部经本表） */
export const EUONYMUS_PRESET_COLOR_ANCHORS: EuonymusPresetColorAnchors = {
  leaf: 0x356844,
  clippedLeaf: 0x356844, // 剪切注记：同深绿——表面处理差异非色差（独立键 = 四卡 swatch 对账位）
  aureaMargin: 0xe6c235,
  alboMargin: 0xe9eef0,
  twig: EUONYMUS_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: EUONYMUS_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/** 叶卡基色：常绿深绿蜡亮 #356844（leaf——default 身份卡 + aurea/albo 绿底 + clipped 同值；osmanthus 谱位对位独立取值） */
export const EUONYMUS_LEAF_CARD_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.leaf;
/** clipped 卡基色：深绿同值（clippedLeaf——剪切注记：表面处理差异非色差） */
export const EUONYMUS_CLIPPED_LEAF_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf;
/** aurea 金缘 #e6c235（aureaMargin——金边变体卡缘带金） */
export const EUONYMUS_AUREA_MARGIN_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.aureaMargin;
/** albo 银缘 #e9eef0（alboMargin——银边变体卡缘带银白） */
export const EUONYMUS_ALBO_MARGIN_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.alboMargin;
/** 小枝绿 #6e8c5a（twig——profile 单源再导出） */
export const EUONYMUS_TWIG_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰绿褐 #8a8478（oldStem——profile 单源再导出） */
export const EUONYMUS_OLD_STEM_COLOR = EUONYMUS_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（结构级双包络 default/clipped + 材质级双变体 aurea/albo——
 *  clipped 的 presetSplitsGeometry 归 3a；本类型 = 材质侧路由面） */
export type EuonymusMaterialPresetId = 'default' | 'clipped' | 'aurea' | 'albo';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(EUONYMUS_LEAF_CARD_COLOR);
const aureaMarginLinear = new THREE.Color(EUONYMUS_AUREA_MARGIN_COLOR);
const alboMarginLinear = new THREE.Color(EUONYMUS_ALBO_MARGIN_COLOR);
const twigLinear = new THREE.Color(EUONYMUS_TWIG_COLOR);
const oldStemLinear = new THREE.Color(EUONYMUS_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆缩档（aSeed 个体相位——灌木低矮丛生根域短杠杆）+ 卡级
 * 快颤两档（**逐卡 hash 分档**——单卡型无花/叶卡域开关位，两档经 aLeafRand
 * 承载〔2026-10-05 恢复轮 hash 源迁移——uv.u 回归卡内空间坐标不承载逐卡常数〕；
 * aBend 契约实值：卡根 0 → 卡尖 1，3a 卡组消费；皮组 aBend ≡ 0 恒静）。
 * 公式方法沿先例验收配方；数值记档：hash 常数 117.419/92.317（与先例相位流去
 * 相关）+ 树高锚 **1.10m 同源**（×0.90909——profile slot-0 heightDomain 域中值
 * 直读；摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动）。
 */
const EUO_WIND = /* glsl */ `
// euonymus wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float euoWindPhase = fract(sin(aSeed * 117.419 + 6.3) * 43758.5453);
float euoWindH = clamp(position.y * ${fmt(1 / EUO_TREE_HEIGHT)}, 0.0, 1.0); // /1.10m 同源锚（profile slot-0 heightDomain [1.04, 0.12] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float euoSway = euoWindH * euoWindH * 0.020 * sin(uTime * 1.35 + euoWindPhase * 6.28318 + euoWindH * 1.4); // 摆幅 0.020 灌木缩档（低矮丛生根域短杠杆——vs 乔木 0.035–0.045）/ 频率 1.35 小体量微快（绝对物理量不随锚联动）
// 卡级快颤两档（逐卡 hash 分档——单卡型无花/叶卡域开关位，两档经 aLeafRand 承载〔恢复轮迁移——uv.u 回归卡内空间坐标〕；aBend 契约实值：卡根 0 → 卡尖 1，3a 卡组消费；皮组 aBend ≡ 0 → 恒静）
float euoFlutterPhase = fract(sin((aSeed + aLeafRand) * 92.317 + 7.7) * 43758.5453);
float euoTier = step(0.46, fract(aLeafRand * 7.31 + 0.17)); // 两档选择（约 46% 高频低幅对 / 54% 中频中幅对——逐卡 hash〔aLeafRand 源〕）
float euoFlutterAmp = mix(0.0032, 0.0046, euoTier); // 高频低幅 ≤3.2mm（对生对细弱短柄端）/ 中频中幅 ≤4.6mm
float euoFlutterW = mix(17.0 + 8.0 * euoFlutterPhase, 12.0 + 5.0 * euoFlutterPhase, euoTier); // 17–25 / 12–17 rad/s 两档
float euoFlutter = aBend * euoFlutterAmp * sin(uTime * euoFlutterW + euoFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (euoSway + euoFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(euoSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * euoFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const EUO_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶簇卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────

/**
 * 冬青卫矛对生叶对列覆盖率·High 钝齿版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]
 * （s = u − 0.5 卡心居中——osmanthus/yedoensis 叶卡族契约）** / v 域 [0,6) 原始
 * 坐标平移不变 / 逐卡 hash 源 = **aLeafRand**〔2026-10-05 恢复轮：原 euoSpread
 * 绝对世界投影 + uv.x 相位通道删除——方案 A 绝对投影仅对周期图案成立（011.6
 * koe 斜枝列），本资产对生叶对列非周期 → 无折叠绝对消费即灾难根因〕）：对列
 * 轴带 ∪ 对生叶对列两层；**两叶 ±s 严格镜像**（共享逐节 hash 的
 * lean/长/宽/包络/钝齿相位——对生科征的卡内表达，fraxinus 对生严格变体同款纪律）；
 * 逐叶特征 = 倒卵-椭圆包络（峰 v 0.50–0.61）+ 阔楔-圆基过渡带（基指数 0.86–0.66）
 * + **钝圆先端 apex 0.62（库内首例——乔木渐尖/急尖谱差分位）** + 上半部浅细钝齿
 * crenulate 弱载波（34.56 ≈ 2π·5.5 + 比例幅 0.18×半宽 + 上半部门控）；**零
 * facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性约束）**；
 * 返回近似符号距离的覆盖率坡（edge/0.016——叶级小卡 AA 口径）。out 参四通道无
 * 条件覆写（X4000 口径——深度调用以哑元接收）。
 */
const EUO_LEAF_SDF = /* glsl */ `
float euoLeafAlpha(vec2 euoUv, float euoR, out float euoLw, out float euoLv, out float euoLh, out float euoAx) {
  euoLw = 0.0; euoLv = 0.5; euoLh = 0.0; euoAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float euoS = euoUv.x - 0.5; // 卡内横向空间坐标（叶卡族契约——u [0,1] 卡心居中；对生 ±s 镜像语义直接承载）
  float euoT = euoUv.y; // 原始域坐标（平移不变场——卡内任意 v 基位统计等价）
  // 对生叶对列：对距 0.28–0.34 t 单位（对生叶序节间规则——逐卡常数，hash 源 = aLeafRand）+ 基位相位平移（任意卡窗统计等价）
  float euoSig = 0.28 + 0.06 * fract(euoR * 9.1 + 0.27);
  float euoT0 = fract(euoR * 5.13) * euoSig;
  float euoK = floor((euoT - euoT0) / euoSig + 0.5);
  float euoTk = euoK * euoSig + euoT0; // 最近对生节位
  float euoH = fract(sin(euoK * 297.3 + 23.1 + euoR * 9.1) * 43758.5453); // 逐节（对生对单位）hash——aLeafRand 通道（uv.u 空间坐标不承载逐卡常数）
  float euoPresent = step(0.04, fract(euoH * 7.1)); // 96% 节位有对（缺席 = 节间裁穿——簇内孔隙）
  // 对列轴带（对生对的着轴短枝——通贯卡窗连续细带）
  float euoAxW = 0.024 + 0.008 * fract(euoR * 7.17);
  float euoAxE = euoAxW - abs(euoS);
  euoAx = step(0.0, euoAxE); // 轴带罩（色层小枝绿细位消费）
  // 对生叶对（两叶 ±s 严格镜像 = |s| 折算进 +叶帧——共享 lean/长/宽/包络/钝齿相位 = 对生科征卡内表达）
  float euoLean = 0.45 + 0.40 * fract(euoH * 3.17); // 叶仰角 0.45–0.85 rad（约 26–49°——外斜上仰对生姿）
  float euoLL = 0.34 + 0.08 * fract(euoH * 5.31); // 叶长 0.34–0.42 s 单位
  float euoAsp = 1.50 + 0.55 * fract(euoH * 4.71); // 长宽比 1.50–2.05（真叶 1.5–2.2 配对带——FRPS 核心带）
  float euoHw = euoLL / (2.0 * euoAsp); // 半宽极值
  float euoPw = mix(1.00, 1.40, fract(euoH * 6.13)); // 椭圆↔倒卵逐对变奏（峰 v 0.50–0.61——「倒卵形或椭圆形」）
  float euoEb = mix(0.86, 0.66, fract(euoH * 8.31)); // 基指数 0.86–0.66（阔楔↔圆基过渡带——FRPS 楔形 vs FOC 圆基两源分歧带逐对承载）
  vec2 euoDt = vec2(abs(euoS), (euoT - euoTk) * ${fmt(EUO_CARD_ASP)}); // 节位相对量（|s| 对生镜像折叠进 +叶帧；t ×ASP = 物理各向同性折算）
  vec2 euoA = vec2(cos(euoLean), sin(euoLean)); // 叶轴（+叶帧——−叶为其镜像）
  float euoXp = dot(euoDt, euoA); // 沿叶轴（0 节位 → L 叶尖；节位后方负值经 v clamp 裁）
  float euoYp = abs(dot(euoDt, vec2(-euoA.y, euoA.x))); // 横叶轴
  float euoV = clamp(euoXp / euoLL, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float euoEnvSin = sin(3.14159 * pow(euoV, euoPw));
  float euoEnv = euoHw * pow(euoEnvSin, mix(euoEb, 0.62, smoothstep(0.30, 0.94, euoV))); // 包络：阔楔-圆基 → 钝圆先端（apex 0.62 库内首例——乔木渐尖/急尖谱〔1.10+〕的对位改写；「先端圆阔或急尖」钝圆主读）
  // 上半部浅细钝齿（crenulate 弱载波——四源强证据亚像素弱表达档）：34.56 ≈ 2π·5.5 疏钝齿（族齿载波不串种）pow1.6 钝圆 + 比例幅 + 上半部门控（FOC "crenulate distally, nearly entire proximally" 位段句）
  float euoTooth = pow(0.5 + 0.5 * cos(euoV * 34.56 - fract(euoH * 2.13) * 6.28), 1.6);
  float euoGate = smoothstep(0.50, 0.60, euoV) * (1.0 - smoothstep(0.90, 0.97, euoV)); // 上半部门控（下半部近全缘）
  float euoSerr = (euoTooth - 0.5) * euoHw * 0.36 * euoGate; // 峰幅 0.18×半宽（比例幅——钝齿浅弱于锯齿绝对幅档）
  float euoEdge = mix(-1.0, euoEnv + euoSerr - euoYp, euoPresent);
  euoLw = mix(0.0, clamp(euoYp / max(euoHw, 0.0001), 0.0, 1.5), euoPresent); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——缘带色层消费）
  euoLv = mix(0.5, euoV, euoPresent); // 叶内纵向（脉色层消费；结构外 0.5 中性）
  euoLh = mix(0.0, euoH, euoPresent); // 逐节 hash（变奏色层消费）
  return clamp(max(euoAxE, euoEdge) / 0.016 + 0.5, 0.0, 1.0); // alpha = 轴带 ∪ 叶对（坡宽 0.016——叶级小卡 AA 口径）
}
`;

/**
 * 叶簇卡覆盖率·Mid/Low 简版（SDF 单一来源第二变体——**crenulate 亚像素非身份
 * 承重 Mid 即去记档**〔osmanthus 弱齿同判例〕；对生对列/包络/钝圆先端三项与
 * High 逐字同源——档间叶形身份一致的去细节不改形原则；横向域 = 卡内 s = u−0.5
 * 与逐卡 hash 源 aLeafRand 同 High〔2026-10-05 恢复轮改版〕；对生列结构 = 中距
 * 剪影身份全档保留）。与 High 同函数名同签名，深度材质按档取用。零 facVnoise
 * （深度同源前提）。
 */
const EUO_LEAF_SDF_SIMPLE = /* glsl */ `
float euoLeafAlpha(vec2 euoUv, float euoR, out float euoLw, out float euoLv, out float euoLh, out float euoAx) {
  euoLw = 0.0; euoLv = 0.5; euoLh = 0.0; euoAx = 0.0;
  float euoS = euoUv.x - 0.5;
  float euoT = euoUv.y;
  float euoSig = 0.28 + 0.06 * fract(euoR * 9.1 + 0.27); // （与 High 逐字同源）
  float euoT0 = fract(euoR * 5.13) * euoSig;
  float euoK = floor((euoT - euoT0) / euoSig + 0.5);
  float euoTk = euoK * euoSig + euoT0;
  float euoH = fract(sin(euoK * 297.3 + 23.1 + euoR * 9.1) * 43758.5453);
  float euoPresent = step(0.04, fract(euoH * 7.1));
  float euoAxW = 0.024 + 0.008 * fract(euoR * 7.17);
  float euoAxE = euoAxW - abs(euoS);
  euoAx = step(0.0, euoAxE);
  float euoLean = 0.45 + 0.40 * fract(euoH * 3.17);
  float euoLL = 0.34 + 0.08 * fract(euoH * 5.31);
  float euoAsp = 1.50 + 0.55 * fract(euoH * 4.71);
  float euoHw = euoLL / (2.0 * euoAsp);
  float euoPw = mix(1.00, 1.40, fract(euoH * 6.13));
  float euoEb = mix(0.86, 0.66, fract(euoH * 8.31));
  vec2 euoDt = vec2(abs(euoS), (euoT - euoTk) * ${fmt(EUO_CARD_ASP)});
  vec2 euoA = vec2(cos(euoLean), sin(euoLean));
  float euoXp = dot(euoDt, euoA);
  float euoYp = abs(dot(euoDt, vec2(-euoA.y, euoA.x)));
  float euoV = clamp(euoXp / euoLL, 0.001, 0.999);
  float euoEnvSin = sin(3.14159 * pow(euoV, euoPw));
  float euoEnv = euoHw * pow(euoEnvSin, mix(euoEb, 0.62, smoothstep(0.30, 0.94, euoV)));
  float euoEdge = mix(-1.0, euoEnv - euoYp, euoPresent); // 去钝齿载波（亚像素弱表达非身份承重——中距即去）
  euoLw = mix(0.0, clamp(euoYp / max(euoHw, 0.0001), 0.0, 1.5), euoPresent);
  euoLv = mix(0.5, euoV, euoPresent);
  euoLh = mix(0.0, euoH, euoPresent);
  return clamp(max(euoAxE, euoEdge) / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * 深度 alpha 域路由 + 实心守卫（叶簇卡影深度材质）：**v < 6.0 叶簇卡 SDF 裁切
 * （档内同步：High = 钝齿版 / Mid·Low = 简版）/ v ≥ 6.0 皮组实心**（域守卫 +
 * aLeafRand ≡ 0 rand 守卫双保险——platanus 恒等 attribute 先例）。**不随 preset
 * 分叉**（四卡共享深度链——变体卡 SDF 逐字同源的结构性保证，koe「深度色无关」
 * 先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const EUO_DEPTH_ALPHA = /* glsl */ `
float euoDepthAlpha(vec2 euoUv, float euoRand) {
  float euoD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (euoUv.y < ${fmt(EUO_BARK_V_BASE)}) {
    float euoDLw = 0.0; float euoDLv = 0.5; float euoDLh = 0.0; float euoDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    euoD = mix(1.0, euoLeafAlpha(vec2(euoUv.x, euoUv.y), euoRand, euoDLw, euoDLv, euoDLh, euoDAx), step(0.0001, euoRand)); // 叶簇卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  }
  return euoD;
}
`;

// ── 叶域体（四卡共享骨架——alpha 调用/基色/轴带细位恒同；变奏幅度与缘带按 preset 差异）──

/** 叶簇卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域 [0,6) 原始坐标——冻结 uv 契约消费；四卡逐字同源） */
const EUO_LEAF_HEAD = /* glsl */ `
// euonymus:leaf —— 对生叶对列 SDF 裁切 + 基色 + 轴带小枝绿细位（叶卡域 u 卡内横向坐标 + v∈[0,6) 原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；四卡同源）
float euoLw; float euoLv; float euoLh; float euoAx;
float euoAlpha = euoLeafAlpha(vUv, vLeafRand, euoLw, euoLv, euoLh, euoAx);
diffuseColor.a = euoAlpha;
euoCardAlpha = euoAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 常绿深绿蜡亮基（绝对赋值；四卡共享绿底——aurea/albo 变体仅缘带换装、clipped 同值）
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)}, euoAx * 0.40); // 对列轴带小枝绿细位（着轴短枝 = 小枝读向——twig 色锚弱档罩）
`;

/** 逐对变奏（varK = 1.0 常规 / 0.5 clipped 均化——中心阻尼式：0.5 + (hash−0.5)·varK） */
const euoLeafVar = (varK: string): string => /* glsl */ `
// 逐对身份（SDF 逐节 hash）：色相两端（冷蓝绿 ↔ 暖黄绿——常绿深绿一致性弱摆幅 ≤8%）+ 明度 ±5%（中心阻尼——clipped ×0.5 均化）
float euoHueT = 0.5 + (fract(euoLh * 6.713 + 0.23) - 0.5) * ${varK};
vec3 euoHue = mix(vec3(0.96, 1.00, 1.05), vec3(1.05, 1.03, 0.92), euoHueT);
float euoLuma = 0.98 + (fract(euoLh * 4.317 + 0.47) - 0.5) * 0.10 * ${varK};
`;

/** aurea 金缘带（径向缘带——lw 横向归一 smoothstep；带阈值逐对抖动 = Bean's irregular） */
const EUO_MARGIN_AUREA = /* glsl */ `
// aurea 金边（var. aurea-marginatus FRPS 正列——「叶缘金黄色」on 深绿底；broad, irregular, rich yellow margin——Bean's）：径向缘带（lw 0 缘内 → 1 叶缘）宽带 + 逐对抖动
float euoBandT = 0.58 + 0.12 * fract(euoLh * 7.71);
float euoBand = smoothstep(euoBandT, euoBandT + 0.24, euoLw);
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(aureaMarginLinear)}, euoBand * 0.88);
`;

/** albo 银缘带（**窄于金边**——Spec「很狭的银白色条带」vs 金边 broad：阈值上移 + 带宽收窄） */
const EUO_MARGIN_ALBO = /* glsl */ `
// albo 银边（var. albo-marginatus FRPS 正列——「很狭的银白色条带」+ Bean's "the margin is narrow"）：窄径向缘带（阈值 0.74–0.80 + 带宽 0.14——窄于 aurea 0.58–0.70 + 0.24 broad 档）
float euoBandT = 0.74 + 0.06 * fract(euoLh * 7.71);
float euoBand = smoothstep(euoBandT, euoBandT + 0.14, euoLw);
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(alboMarginLinear)}, euoBand * 0.85);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.19m ≈ 丛幅
 *  1/5–1/6 灌木尺度缩频；采样偏移与先例去相关） */
const EUO_LEAF_CLUMP = /* glsl */ `
euoClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 5.2 + vec2(37.9, 53.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.12m 工程占位锚——近地面密生
 *  地板读向自地面起即叶；3c 实测同步轮回调位） */
const EUO_LEAF_SHADE = /* glsl */ `
float euoShade = clamp((vTreePos.y - 0.12) / 0.95, 0.0, 1.0); // 丛冠基 ≈0.12m 工程占位（branchDensityFloor 近地面密生——vs 乔木挂高段冠基；3c 未出实测占位保留，同步轮回调位见模块头）；带宽 0.95 ≈ 丛高
`;

/** High 专属：脉型（**侧脉 6–8 对不显**〔FOC 单源——弱表达档 0.22/0.12 低于
 *  osmanthus 0.34/0.20 一档〕；中脉亮带 + 羽状侧脉斜伸——lw/lv SDF out 参消费，
 *  坐标段与 SDF 同源折算；载波 43.98 ≈ 2π·7 带中值）。纯 ALU。 */
const EUO_LEAF_VEIN = /* glsl */ `
float euoVeinMid = 1.0 - smoothstep(0.030, 0.100, euoLw); // 中脉带（lw 归一域——平顶加宽）
float euoVeinLat = pow(max(0.0, sin(euoLv * 43.98 - euoLw * 26.0 + (fract(euoLh * 3.71) - 0.5) * 0.6)), 5.0)
  * (1.0 - euoVeinMid) * smoothstep(0.10, 0.22, euoLv) * (1.0 - smoothstep(0.80, 0.92, euoLv)); // 侧脉斜伸（纤细不达缘）
`;

/** High 专属：合成（clumpMul = 0.94+0.12·clump 常规 / 0.97+0.05·clipped 均化——
 *  「卡面更均匀平整」修剪观感） */
const euoLeafMulHigh = (clumpMul: string): string => /* glsl */ `
vec3 euoMul = euoHue * euoLuma * (0.80 + 0.20 * euoShade) * (${clumpMul}); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
euoMul = mix(euoMul, euoMul * vec3(1.38, 1.18, 1.05), euoVeinMid * 0.22 + euoVeinLat * 0.12); // 中脉 + 侧脉弱表达（革质叶脉不显——低于 osmanthus 0.34/0.20 一档）
diffuseColor.rgb *= euoMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const EUO_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 euoMul = euoHue * euoLuma * (0.80 + 0.20 * euoShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= euoMul;
`;

/** 叶背较淡弱档（三档共用，纯 ALU 零采样零分支——NC State "lighter below" 单源
 *  Inferred 弱表达档：弱于 osmanthus (1.08,1.10,1.06)） */
const EUO_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.05, 1.07, 1.04), vec3(1.0), float(gl_FrontFacing)); // 叶背较淡弱档（Inferred 单源——R+5%/G+7%/B+4%）；两面糙度差 +0.08 见 roughnessmap 注入；纯 ALU 零采样零分支
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  **0.205 革质蜡亮弱端**（值域链新低：euonymus 0.205 < ligustrum 0.21 < osmanthus
 *  0.215 < camphor 0.22——蜡质覆被最厚读向）+ 深绿透光色；四卡同体（变体缘带
 *  透射差异不承重）。 */
const EUO_TRANSLUCENCY = /* glsl */ `
// euonymus:canopy —— 背光透射（0.205 革质蜡亮弱端——值域链新低；深绿透光）
#if NUM_DIR_LIGHTS > 0
  float euoBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float euoTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.913 + 0.53); // 逐卡透光强度变奏
  outgoingLight += vec3(0.48, 0.84, 0.33) * directionalLights[0].color * pow(euoBackF, 3.0) * euoTransVar * euoCardAlpha * 0.205;
#endif
`;

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号的工程处理：多干灌木
 *  叶幕密生皮面近距可见度低 + 谱系 Unknown；Low 保留面的唯一采样） */
const EUO_BARK_TONE = /* glsl */ `
float euoTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.3, 47.9)); // 平滑低纹理微变 ±4%（工程处理——不立皮语言号：零皮孔零横纹零剥落零三色带记档）`;

/** 枝龄 v 域门控（三档共用——**库内首例按枝龄而非高度带门控**：FOC "branches
 *  gray-green to gray-brown…twigs green to light green" 种级直句的契约化；冻结
 *  编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；
 *  阈值 6.42/6.58 中带过渡） */
const EUO_BARK_AGE = /* glsl */ `
float euoTwigG = smoothstep(${fmt(EUO_BARK_V_BASE + 0.42)}, ${fmt(EUO_BARK_V_BASE + 0.58)}, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老枝灰绿褐 ↔ v∈[6.5,7.0) 小枝绿；3a 冻结编码 ageNorm）`;

/** 小枝微四棱（High 专属——FRPS「小枝四棱，具细微皱突」：4 纵棱 u 域载波 ±2.5%
 *  近距弱表达，棱线随游走微扭；Mid/Low 随档去——微棱几何侧另有 3a 棱线表达记档） */
const EUO_BARK_RIDGE = /* glsl */ `
float euoRidge = (1.0 - smoothstep(0.10, 0.24, abs(fract(vUv.x * 4.0 + euoTone * 0.30) * 2.0 - 1.0))) * euoTwigG; // 微四棱（4 纵棱 u 域载波——±2.5% 近距弱表达位；棱线随低频游走微扭）`;

/** High：合成（枝龄色分置 + 平滑微变 + 微棱棱谷暗线 + 基部弱暗化） */
const EUO_BARK_MUL = /* glsl */ `
vec3 euoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, euoTwigG); // 枝龄色分置（GLSL 绝对赋色——v 域门控：老枝灰绿褐 ↔ 小枝绿）
euoBarkMul *= vec3(0.96 + 0.08 * euoTone); // 平滑低纹理微变 ±4%
euoBarkMul = mix(euoBarkMul, euoBarkMul * vec3(0.955, 0.985, 0.945), euoRidge); // 微棱棱谷微暗线（±2.5%）
euoBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.08, 0.55, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.08–0.55m 带——低调弱档）
diffuseColor.rgb *= euoBarkMul;
`;

/** Mid：合成（枝龄分置 + 平滑微变——微棱/基部暗化随档去；中距身份 = 枝龄色分置） */
const EUO_BARK_MUL_MID = /* glsl */ `
vec3 euoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, euoTwigG);
euoBarkMul *= vec3(0.96 + 0.08 * euoTone);
diffuseColor.rgb *= euoBarkMul;
`;

/** Low：合成（枝龄分置三档保留——远距剪影项「冠缘绿细枝 vs 灰绿褐干」；色调均值化，零噪声采样） */
const EUO_BARK_MUL_LOW = /* glsl */ `
vec3 euoBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, euoTwigG); // 色调均值化（±4% 微变远距不可辨；枝龄分置 = 结构剪影项三档保留）
diffuseColor.rgb *= euoBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 叶簇卡材质（对生叶对列——**灌木族首材质实例**）。preset 四路由（冻结接口）：
 * 缺省/'default'/未知 id = default 深绿蜡亮身份卡；'clipped' = 修剪几何态观感卡
 * （**同叶 SDF + 表面处理差异**：变奏均化 ×0.5 + 叶团对比减半 + 逐卡微剪切面
 * facet 光泽差〔roughness 底 0.44 + aLeafRand 相位 ±0.03〔恢复轮迁移〕——绿篱
 * 球 sheared 表面的多小平面读向〕——非色差）；'aurea' = 金边变体（卡内径向缘带：缘金 on 深绿底——
 * broad 带阈值 0.58–0.70 + 0.24）；'albo' = 银边变体（**缘带窄于金边**——阈值
 * 0.74–0.80 + 0.14）。三变体与 default **共享叶 SDF 字符串**（结构同源——色域
 * 切换）。level 分档（缺省 'high'）：Mid 去 crenulate 载波（亚像素非身份承重）
 * /叶脉/叶团（**SDF 两变体**；透射 High/Mid 保留——逆光绿丛中距读向；缘带全档
 * 保留——远距斑叶读向）；Low 再去透射，片元零噪声。风动三档四卡同源不动（档间/
 * 卡间风相位一致 = 身份一致；快颤两档经 aLeafRand 分档——恢复轮迁移）。
 * 底参：基色 EUONYMUS_LEAF_CARD_COLOR 四卡同深绿（aurea/albo 缘带为 GLSL 层换装
 * ——构造色记账位不变）/ m 0 / r **0.46 蜡亮低档**（NC State "Waxy, lustrous"——
 * ligustrum 0.44 < euonymus 0.46 < osmanthus 0.48 革质光亮带内独立值；clipped
 * 0.44 经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createEuonymusCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: EuonymusMaterialPresetId =
    preset === 'clipped' || preset === 'aurea' || preset === 'albo' ? preset : 'default';
  const isClipped = presetId === 'clipped';
  const material = new THREE.MeshStandardMaterial({
    color: EUONYMUS_LEAF_CARD_COLOR, // 基色四卡同深绿（记账位——GLSL 域内绝对赋值；clipped 同值 + auroa/albo 缘带为 GLSL 层换装；色锚 = 冻结接口单源）
    metalness: 0,
    roughness: 0.46, // 蜡亮低档（革质光亮带内独立值——osmanthus 谱位对位；clipped 0.44 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'high' ? EUO_LEAF_SDF : EUO_LEAF_SDF_SIMPLE; // SDF 两变体（钝齿 Mid 即去——亚像素非身份承重）
  const varK = isClipped ? '0.5' : '1.0'; // 逐对变奏中心阻尼（clipped 均化 ×0.5）
  const clumpMul = isClipped ? '0.97 + 0.05 * euoClumpR' : '0.94 + 0.12 * euoClumpR'; // 叶团对比（clipped 减半——「卡面更均匀平整」）
  const margin = presetId === 'aurea' ? EUO_MARGIN_AUREA : presetId === 'albo' ? EUO_MARGIN_ALBO : '';
  const leafBody = level === 'high'
    ? EUO_LEAF_HEAD + euoLeafVar(varK) + margin + EUO_LEAF_CLUMP + EUO_LEAF_SHADE + EUO_LEAF_VEIN + euoLeafMulHigh(clumpMul) + EUO_LEAF_BACK
    : EUO_LEAF_HEAD + euoLeafVar(varK) + margin + EUO_LEAF_SHADE + EUO_LEAF_MUL_SIMPLE + EUO_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入；缘带全档保留）
  const domainVars = 'float euoCardAlpha = 1.0; float euoClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = /* glsl */ `
// euonymus:canopy:${presetId} —— 对生叶对列叶簇卡（u 卡内横向坐标 + v∈[0,6) 原始坐标——冻结 uv 契约消费；hash 源 aLeafRand；${presetId === 'default' ? 'default 深绿蜡亮身份卡' : presetId === 'clipped' ? 'clipped 修剪几何态观感：变奏均化 + 微剪切面 facet——同叶 SDF 非色差' : presetId === 'aurea' ? 'aurea 金边变体：径向缘带缘金 on 深绿底——同叶 SDF 色域切换' : 'albo 银边变体：窄径向缘带银白——窄于金边 broad 档'}）
${domainVars}${leafBody}`;
  const roughness = isClipped
    ? 'roughnessFactor = clamp(0.44 + (fract(vLeafRand * 3.7) - 0.5) * 0.06 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // clipped：微剪切面（逐卡 facet 光泽差 ±0.03——aLeafRand 源〔恢复轮迁移〕+ 底 0.44 均匀微亮 + 背面哑光 +0.08'
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.46 + (euoClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // 叶团糙度 + 背面哑光 +0.08（革质蜡亮上面——弱于 osmanthus +0.12 一档）'
      : 'roughnessFactor = clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.08, 0.05, 1.0); // Mid/Low：叶团项随段去（背面哑光差保留）');
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${EUO_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走；恢复轮删 vCardNrm 横向重建链）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${EUO_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${leafSdf}`,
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
        `${EUO_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `euonymus:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号**（Step 1 裁定 8——谱系 Unknown 弱链：「平滑
 * 低纹理 + 色分置」工程处理，模块头记档）。**枝龄 v 域门控色分置（库内首例）**：
 * v∈[6.0,6.5) 老枝灰绿褐 ↔ v∈[6.5,7.0) 小枝绿（FOC 种级直句契约化——3a 枝龄
 * 映射 v = 6.0 + ageNorm·0.97）+ **小枝微四棱**（FRPS「小枝四棱」4 纵棱 u 域
 * 载波 ±2.5%——High 近距弱表达，Mid/Low 随档去）+ 平滑微变 ±4% + 基部弱暗化
 * （High 低调弱档）。**零皮孔横纹剥落语**（谱系 Unknown 不编造）；苔藓/地衣不做；
 * 微起伏归几何层（3a 棱线表达记档）。level 分档（缺省 'high'）：Mid 去微棱/基部
 * 暗化（枝龄分置保留——中距身份）；Low 色调均值化 + 枝龄分置保留（远距剪影项），
 * 零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。
 * **枝干不随 preset（四卡同渲枝干——几何级双形归 3a，皮面跨卡恒等）**。
 * 底参：oldStem 灰绿褐 #8a8478（记账位——GLSL 域内枝龄分置绝对赋色）/ m 0 /
 * r 0.66 平滑基底（小枝微泽 −0.04 经注入）/ FrontSide（皮管闭合实体——无裁切
 * 无 alphaTest）。
 */
export function createEuonymusBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: EUONYMUS_OLD_STEM_COLOR, // 老枝灰绿褐（记账位——GLSL 枝龄分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.66, // 平滑基底（谱系 Unknown 工程档——无光泽直句不立光泽档主张；小枝微泽经注入）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? EUO_BARK_AGE + EUO_BARK_MUL_LOW // Low：零噪声采样（枝龄分置保留）
    : level === 'mid'
      ? EUO_BARK_TONE + EUO_BARK_AGE + EUO_BARK_MUL_MID
      : EUO_BARK_TONE + EUO_BARK_AGE + EUO_BARK_RIDGE + EUO_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.66 - euoTwigG * 0.04 + euoRidge * 0.02, 0.05, 1.0); // 小枝微泽（绿嫩枝微光）+ 棱线微糙（微棱断续表面）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.66 - euoTwigG * 0.04, 0.05, 1.0); // Mid：小枝微泽保留（微棱项随段去）'
      : 'roughnessFactor = 0.66; // Low：平滑基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${EUO_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${EUO_WIND}`,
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
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${barkRoughness}`,
    );
  };
  material.customProgramCacheKey = () => `euonymus:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 叶簇卡影裁切深度材质（customDepthMaterial 用）：euoDepthAlpha 域路由（**v < 6.0
 * 叶簇卡 SDF / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+ alphaTest 0.5。level 分档
 * （SDF 档内同步——High = 钝齿版 / Mid·Low = 简版）。**深度片元不挂噪声库**——
 * SDF 字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性
 * 约束）。SDF 输入面 = 卡 uv + vLeafRand（表面/深度同名同值——Color/Depth 裁切
 * 语义一致；恢复轮随横向域回归卡内坐标移除 vTreePos/vCardNrm 重建链）。皮组守卫：rand ≡ 0 →
 * step(0.0001) mix 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。
 * **不随 preset 分叉**（四卡共享深度链——变体卡 SDF 逐字同源的结构性保证；
 * Runtime 跨卡共享一份，koe「深度色无关」先例同款）。风动位移不进 depth pass
 * （静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为
 * 双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createEuonymusCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'high' ? EUO_LEAF_SDF : EUO_LEAF_SDF_SIMPLE; // 档内与表面一致（钝齿 High / 简版 Mid·Low）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提；恢复轮删 vTreePos/vCardNrm 横向重建链）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
${leafSdf}
${EUO_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = euoDepthAlpha(vUv, vLeafRand); // 域路由：v<6.0 叶簇卡 SDF / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `euonymus:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 叶簇卡] 归 asset 入口 build） */
export interface EuonymusMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildEuonymusMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 四路由（default/clipped/aurea/albo——SDF 结构同源，色域/表面处理切换）；
 * bark 无 preset 参（枝干不随卡——四卡同渲枝干，几何级双形归 3a）；canopyDepth
 * 不随 preset 分叉（四卡共享深度链——变体卡几何 alpha 同源）。每次调用三件全部
 * new（D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level
 * 缺省 'high'。
 */
export function buildEuonymusMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): EuonymusMaterialsBundle {
  return {
    bark: createEuonymusBarkMaterial(level),
    canopy: createEuonymusCanopyMaterial(level, preset),
    canopyDepth: createEuonymusCanopyDepthMaterial(level),
  };
}
