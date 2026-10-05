/**
 * runtime/procedural/tree/pittosporum/pittosporumMaterials —— 海桐
 * （*Pittosporum tobira* (Thunb.) W. T. Aiton in Hort. Kew.〔FRPS 35(2):6 条目 3
 * 正名海桐——历史异名 *Evonymus tobira* 与 014.1 冬青卫矛无实质亲缘记档防混〕，
 * asset_shrub_pittosporum）叶轮盘卡 / 花簇卡 / 枝干 / 冠卡影深度材质
 * （T014.2 Step 3b，**灌木族第二成员材质实例**：轮盘簇卡族内第二卡式首例〔挂点律
 * 差分承重——枝顶假轮盘聚顶〕+ **花建模成立族内首例观花常绿灌木**（blossom 双卡
 * = cerasifera 型第六例花叶同放）+ **同簇白→乳黄转色双色场族内新读向** + **圆钝
 * 微凹先端 emarginate 库内新差分位**〔vs euonymus 钝圆无凹〕+ **全缘零齿载波**
 * 〔vs euonymus 上半钝齿——族内叶缘差分〕+ 银边 variegata 材质级变体卡 + 枝龄
 * v 域门控皮第二例）。
 *
 * 职责：复制 euonymus（主参照——**配方方法整体复制**：四工厂纪律 + 枝龄 v 域皮 +
 * 快颤两档 + 深度路由）/ cedrus（莲座簇卡极坐标扇区放射方法——只读参照）/ 
 * spectabilis（团簇花卡跨族第四消费者带外——顶生伞形聚簇同型）先例已验收的配方
 * 方法（onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 / <color_fragment>
 * 绝不触碰），物种配方按海桐自己的 Reference Spec 换装——Spec docs/research/
 * pittosporum-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致；生产一律以
 * 「消费摘要」区为准，叶色/花色/变体/枝干色分置下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理裁定——3a 几何代理并行消费中，不得偏离）】
 *   - 四工厂签名：createPittosporumCanopyMaterial(level, preset) /
 *     createPittosporumBarkMaterial(level) / createPittosporumCanopyDepthMaterial
 *     (level) => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildPittosporumMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 三卡路由（卡内容分源——花簇 SDF 域路由非色差；几何分源归 3a）**：
 *     缺省/'default'/未知 id → default 常绿深绿叶轮盘身份卡（叶域 only 配方——
 *     花域分支不编译，program 更瘦）；'blossom' → 4–5 月白→乳黄花相卡（**双域
 *     全配方**：v<3.0 叶轮盘 + v∈[3,6) 花簇——花叶同放〔常绿成叶同域，cerasifera
 *     型第六例〕）；'variegata' → 银边材质级变体卡（'Variegatum' Bean's 白边 +
 *     'Variegata' NC State 乳白边双源——**几何与 default 共享**，仅色层缘带换装，
 *     叶轮盘 SDF 字符串与 default 逐字同源——测试锁）。
 *   - **卡 uv 域路由（v 阈值 3.0 / 6.0——冻结）**：
 *     v∈[0.0, 2.97] = **叶轮盘卡**（**u = 卡内横向 0–1 空间坐标——014.1 修复轮族
 *     契约：SDF 卡心居中消费 s = u−0.5，非周期单簇图案必须卡内坐标**；v 归一
 *     v/2.97 ∈ [0,1]〔顶边 0.03 安全边——koe/spectabilis 归一域同款〕）；v∈[3.0,
 *     5.95] = **花簇卡**（**u = 逐卡相位——花木族花卡契约**；横向重建走**方案 A
 *     平移不变 + 周期折叠**〔011.6——花簇图案周期性前提：方案 A 绝对投影仅对
 *     周期图案成立，014.1 修复轮教训——两卡种分契约消费的核心〕：s = dot(风前
 *     position, normalize(cross(UP, 卡法线)))/0.063（**归一分母单源 = 几何侧
 *     PITTOPORUM_FLOWER_CARD_W_MID**），枝列梳/团链周期结构自然折叠
 *     任意 s）；v ≥ 6.0 = 皮组实心（域 + rand 双守卫）。**两卡种 v 域内 SDF 对
 *     任意基位统计等价**（叶轮盘 = 归一窗口恒等映射；花簇 = 周期场平移不变——
 *     v 采原始域坐标消费）。[5.95, 6.0) = 安全隔离带（几何不产出）。
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用）**：逐卡常值 [0,1) 同卡 6 顶点同值
 *     （osmLRand 同 DAG）；叶轮盘卡消费 = 轮盘叶数/整盘相位/逐叶 hash 通道 +
 *     深度皮组实心守卫；花簇卡消费 = 风动快颤分档 + 透光变奏（花簇图案自身相位
 *     通道 = uv.u——花木族契约，**uv.u 在叶轮盘卡上是空间坐标不得取逐卡常数**）。
 *   - **花簇卡宽中值（几何单源再导出）**：PITTOPORUM_FLOWER_CARD_W_MID = 0.063
 *     （花序径 5–7.6cm 双源映射卡宽域 [0.05, 0.076] 中值——主代理合并对账
 *     2026-10-05 裁定几何侧真相源，首版 0.11 billboard 放大记档作废——3a 对账
 *     位收口）；花卡各向同性比
 *     ASP = 1/0.85（家族花卡冻结比——cerasifera/persica/yedoensis/mume/
 *     spectabilis 一致）。叶轮盘卡各向同性比 = profile leafAspect 域中值直读
 *     （1.0 + 0.12/2 = **1.06**——轮盘卡近圆带〔放射组织 → 卡面近各向同性〕；
 *     逐卡 aspect 1.0–1.12 变化 vs 材质恒中值 ≤6% 椭圆化 ∈「外缘参差非正圆」
 *     读向内——3a 对账项）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花簇横向
 *     重建消费面）全卡声明；vCardNrm（原始 normal——**花簇卡横向重建专用，仅
 *     blossom 编译进**〔default/variegata 零重建链——叶轮盘卡内坐标无卡姿态
 *     前提〕）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 恒 0 缺省安全；卡内
 *     aBend 根 0 → 尖 1；皮组 aBend/aLeafRand 恒 0）。**树高锚 = 1.50m 同源**
 *     （×0.66667——profile slot-0 heightDomain [1.42, 0.16] 域中值直读〔P1 灌丛
 *     帧 1.2–1.5m 高位中位承重〕；3c Stage 实测后偏差 >2% 归校准轮同步回调
 *     〔回调位 = PIT_WIND position.y × 0.66667 行 + PIT_LEAF_SHADE 冠基行 + 皮
 *     门控带〕；摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动——灌木缩档起步值
 *     〔species 表转录归 3c〕）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（三卡共享深度链——叶轮盘 SDF
 *     按档 High/Mid 版 ∥ 花簇 SDF（SIMPLE 三档同体——影 pass 不吃朵级账）∥ 皮
 *     实心；v 域三路路由恒在，default/variegata 几何下花簇分支 = 无害死码
 *     ——Runtime 跨卡共享一份，koe「深度色无关」先例同款）。**深度片元不挂噪声
 *     库**（SDF 字符串零 facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【叶轮盘卡 SDF——族内灌木第二卡式（cedrus 莲座簇卡方法跨族复制 + euonymus 倒卵
 *   叶包络派生——挂点律差分承重的材质侧表达；限定文件内最小扩展）】
 *   结构 = **极坐标扇区窗列放射轮**：①卡心居中卡内坐标 p = (u−0.5, (v/2.97−0.5)·
 *   ASP)——**非周期单簇图案卡内坐标消费（014.1 修复轮教训嵌入：本卡无任何世界
 *   投影/折叠重建）**；②轮盘叶数 N = 5–8 逐卡常数（hash 源 aLeafRand；N 整数——
 *   ±π 接缝 fract 连续，cedrus 法）+ 整盘相位旋转（逐卡轮盘方位差）+ 逐叶角位
 *   抖动 ±22% 扇区（互生假轮生非机械规整——Spec 叶序四源读向）；③逐叶 sin-hash
 *   长宽/仰角(叶基半径)/在场抖动（94% 叶位在场——缺席 = 轮盘缺口簇内孔隙）；④单叶
 *   包络 = euonymus 倒卵派生：倒卵↔倒卵披针逐叶变奏（包络指数 1.10–1.50，峰 v
 *   0.52–0.63——「倒卵形或倒卵状披针形」双志书）+ **窄楔基 0.72–0.56**（「基部
 *   窄楔形」四源——窄于 euonymus 阔楔-圆基 0.86–0.66）+ **圆钝先端 apex 0.60**
 *   （「先端圆形或钝」——euonymus 0.62 钝圆族内邻位）+ **微凹先端 emarginate
 *   库内新差分位**（「常微凹入或为微心形」双志书——先端中心 V 型减边 0.32–0.48×
 *   半宽 × 轴向带 [0.86, 0.94] × 横向半宽 0.10–0.48 归一窗，~70% 叶位带凹；亚
 *   像素微凹——**Mid/Low 去凹记档**）+ **全缘零齿载波**（「全缘，干后反卷」
 *   三源——vs euonymus 上半 crenulate 载波：零齿载波为族内叶缘差分结构位，测
 *   试锁 absence）；⑤革质厚叶读向「缘微卷 revolute 弱表达档」= **包络缘处暗带**
 *   （材质面选择记档——vs 法线读向：lw 归一 [0.84, 0.97] ×0.90/0.93/0.92 暗带
 *   High 弱表达；「margin entire, revolute」「somewhat inrolled」三源直读）；
 *   ⑥轮心 hub 细位（短枝褐位——r < hubR·1.24 实心盘 + atan(0,0) NaN 守卫双保险，
 *   cedrus 法；色层罩 twig 褐 0.45）。叶色 = **深绿光亮四源**（「上面深绿色，
 *   发亮」FRPS＝FOC＝Bean's＝NC State）+ **中脉淡色**（Bean's "with a pale
 *   midrib" **单源弱读——弱表达档 0.14**〔低于 euonymus 0.22 一档〕+ 记档）；
 *   **叶背色差 Unknown 不进**（Spec 明示无直句不作 Inferred 立——零 gl_FrontFacing
 *   色路，测试锁 absence）。侧脉 6–8 对双源——briefing 未点名近距亚像素弱层不进
 *   （记档归族级）。
 *   JS 镜像锚（调参收口值）：轮盘叶数恒 5–8 / 卡窗填充率 ≈0.16–0.30（单轮盘叶量
 *   抽象——密生观感由几何 16 卡候选/簇位 × 多轮盘叠合承载）/ hub 中心恒实心 /
 *   包络外探针裁穿 ≥90% / 微凹差分穿越 alphaTest ≥3。
 *
 * 【花簇卡 SDF——团簇卡跨族第四消费者带外 + 转色双色场新读向位（spectabilis 团簇
 *   结构复制 + 参数改写；Step 1 裁定 4）】
 *   结构 = **斜枝列梳 + 伞形团链 + 朵级五瓣倒披针离生色层**三层平移不变 SDF（全
 *   ALU 零噪声）：
 *   ① 横向重建 pitFSpread（方案 A——**仅花簇卡周期图案成立**，011.6/014.1 双向
 *      教训）：s = dot(风前 position, normalize(cross(UP, 卡法线)))/0.063（卡法线
 *      与 UP 非共线为 3a 卡姿态前提；±号对 |s| 结构无关——归一分母单源 = 几何侧
 *      常量）。表面/深度两材质同名
 *      同值。枝列梳/团链周期结构对任意 s 自然折叠（floor 取最近枝列）。
 *   ② 斜枝列梳（spectabilis 同型复制 + 基底/长度本资产重标定）：枝列间距 0.50–0.56
 *      s 单位 + 逐卡相干倾角 ±0.20 + 枝列基底 ∈ [5.9−len, 3.05] + 长度 5.4–6.8
 *      （超域长枝）；**基底/长度按花簇域 [3.05, 5.90] 标定：每枝全跨花簇域（域
 *      内恒活动 = 平移不变场零活动方差的结构性保证——冻结契约「任意基位统计
 *      等价」的实现位；簇缘变化改由团在场 94% 承载——vs spectabilis 域内随机
 *      起收的单卡活动方差）**；细带连枝半宽 0.011–0.015（花梗网络——「花梗长
 *      1-2厘米」双志书，细于 spectabilis 2–3cm 梗带）。
 *   ③ 伞形团链（结构 = 顶生伞形聚簇——Step 1 裁定 4 同型承接）：团距 0.44–0.50
 *      沿枝（**> 团径——伞形离散簇不沿枝并团**；vs spectabilis 团距 < 团径的并簇
 *      读向差分）+ 团径 0.22–0.27（**花序径 5–7.6cm 映射**——Bean's "clusters 2–3 in.
 *      wide" ＝ NC State "umbel 2–3″" 双源）/ 94% 团位有团（缺席 = 团链断口）。
 *   ④ 朵级五瓣倒披针离生场（**色层——不影响 alpha**，spectabilis/yedoensis 同判：
 *      朵级真实裁切破影 pass 亚像素稳定）：朵格 0.13（朵距）+ 92% 格有朵 + **五瓣
 *      免 atan 复数幂 z⁵→cos5θ（族内共用第六例）** + 瓣形场 = **倒披针离生**：
 *      r(θ) = Rb·(0.42 + 0.42·P^0.55)——**谷 0.42 瓣基窄深谷**（离生花瓣深缺刻
 *      读向——「花瓣倒披针形……离生」双志书；vs spectabilis 卵形带爪谷 0.47）
 *      + pow0.55 瓣端宽圆（倒披针最宽偏上）；朵半径 0.088–0.102（s 空间归一值
 *      ——卡宽域中值 0.063 映射下单花径 ≈1.1–1.3cm，vs 单花径 ≈2–2.5cm 推算档
 *      Inferred 的真比例差 = 朵级放大部分〔s 空间统计关系不变——主代理裁定几何
 *      真相源后的尺寸换算记档，朵半径带回调归 3b 视觉校准轮〕）；朵数统计目标
 *      8–12/簇（P2 照片弱
 *      读 Inferred——工程带）。
 *   ⑤ **同簇白→乳黄转色双色场（族内新读向——同簇新老花并存 P2 照片佐证）**：
 *      朵级 age = 0.55·hash + (0.5 − fract(v))·0.5 限幅 [0,1]——**白花新花端
 *      （卡上位）富集读向**（顶生新梢端新开白花 + 老花转乳黄的时序空间投影；
 *      P2 单帧弱读的统计近似记档）+ 白 #f5f2e8 带（FRPS「花白色」四源白端）↔
 *      乳黄 #e8dcae 带（「后变黄色」「creamy white, becoming yellowish with
 *      age」四源转色端）逐朵 mix——同簇内 0.55 hash 跨幅白/乳黄并存。
 *   ⑥ 花梗黄褐细位（「伞形花序……密被黄褐色柔毛」FRPS 承重 + 花梗 1–2cm）：
 *      细带连枝域 ×(0.72, 0.62, 0.48)·0.55（vs spectabilis 花梗淡绿——海桐花序
 *      被毛读向差分）。蕊盘/萼域不进（Spec 无蕊外露/萼宿存直句——不编造）。
 *   4–5 月花相语义（blossom 卡 = 花期身份——NC State "late spring (April-May)"
 *      主锚）。
 *
 * 【variegata 银边变体卡（材质级——几何与 default 共享）】
 *   - **缘白带**（'Variegatum' Bean's "leaves margined with white" + 'Variegata'
 *     NC State "Cream-edged" 双源）：径向缘带（lw 归一 smoothstep）阈值 0.68–
 *     0.73 + 带宽 0.19 + 逐叶抖动——**带宽中档**（vs euonymus albo 很狭 0.74+
 *     0.14 / aurea broad 0.58+0.24 谱位：阈值介于两变体之间、带宽介于两带宽
 *     之间——测试锁数值序）；缘白锚 0xeef0e2（白–乳白边双源色域）。
 *   - 与 default **共享叶轮盘 SDF 结构**（SDF 字符串逐字同源——色域切换，测试
 *     锁）；缘带全档保留（远距斑叶读向——euonymus 变体同判）。
 *
 * 【皮语言不立号第二例维持（Step 1 裁定 8）】
 *   - 多干灌木叶幕密生皮面可见度低同判 + 老干谱系 Unknown（Spec §5.2 缺口承接）
 *     → 「平滑低纹理 + 色分置」工程处理，不立语言号。
 *   - **枝龄 v 域门控色分置（euonymus 首例法第二消费者）**：v∈[6.0,6.5) 老干
 *     灰褐 0x7a7264 ↔ v∈[6.5,7.0) 小枝褐 0x8a6a4c（**config 单源——profile
 *     stemMaterial import 再导出，DAG 上游 = profile**；小枝褐端 = 「嫩枝被褐色
 *     柔毛」双志书读向——契约 doc 泛化句 014.2 消费实证），smoothstep(6.42,
 *     6.58) 中带过渡同 euonymus 法；3a 冻结编码 v = 6.0 + ageNorm·0.97。
 *   - 平滑低纹理微变 ±4% + 基部弱暗化（多干近地 0.10–0.70m 带 ×0.35 低调弱档，
 *     High）；**零皮孔横纹剥落语**（嫩枝皮孔双志书 = 3a 几何微起伏位记档——
 *     皮不立号语义下不进色字段）；苔藓/地衣不做；roughness 0.66 平滑基底（谱系
 *     Unknown 无光泽直句不立光泽档主张）。
 *
 * 【风动两层——灌木缩档 + 卡种域路由两档（uv.y 阈值 3.0——冻结 v 契约消费）】
 *   整丛缓摆 ~0.21Hz / 顶梢 ~2cm（**灌木缩档**：摆幅 0.020 vs 乔木 0.035–0.045
 *   档、频率 1.35 小体量微快——起步值 species 表转录归 3c；aSeed 个体相位，hash
 *   常数 111.317/88.419 与先例相位流去相关）+ 卡级快颤**两档域路由**（spectabilis
 *   域开关语法）：**花簇卡 = 高频低幅档 17–25 rad/s × ≤3.0mm**（花轻质档——
 *   yedoensis 花卡语义 + euonymus 高频低幅档同值）/ **叶轮盘卡 = 中频中幅档
 *   12–17 rad/s × ≤4.6mm**（euonymus tier 语义同值——革质厚叶硬轮盘）；aBend
 *   契约实值（卡根 0 → 卡尖 1 线性，皮组恒 0）。风动三档三卡同源不动（档间/
 *   卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 9 键，bark/depth = level
 *   各 3 键——全 15 键互异）】
 *   - canopy default/variegata：High = 轮盘全形（微凹先端 + 逐叶抖动）+ 中脉淡色
 *     + 缘微卷暗带 + 叶团 + 透射；Mid = SDF 简版（**去微凹先端**——亚像素非身份
 *     承重〔去细节不改形：放射组织/包络/全缘恒同〕）+ 去中脉/缘卷/叶团（透射
 *     High/Mid 保留）+ variegata 缘带保留；Low = 同 Mid SDF + 去透射，片元零
 *     噪声。variegata 与 default 同构分档（变体差异全在色层——SDF/分档结构跨
 *     preset 恒同）。
 *   - canopy blossom：叶域三档同上；花域 High = 团簇 alpha（梳 + 团链）+ 朵级
 *     五瓣倒披针色层 + 双色场 + 花梗黄褐；Mid/Low = 花域 SIMPLE（团级 alpha +
 *     团级色统计——朵级场随档去〔影 pass 同判〕）。
 *   - bark：High = 平滑微变 + 枝龄分置 + 基部弱暗化；Mid = 平滑微变 + 枝龄分置
 *     （暗化随档去——中距身份 = 枝龄色分置）；Low = 色调均值化 + 枝龄分置（远距
 *     剪影项三档保留——冠缘褐细枝 vs 灰褐干），零噪声采样。
 *   - depth：叶轮盘 SDF 档内同步（High = 微凹版 / Mid·Low = 简版）+ 花簇 SIMPLE
 *     三档同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001) mix + v≥6.0 域守卫
 *     双保险——platanus 恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'pittosporum:canopy'[:level][:preset] /
 *     'pittosporum:bark'[:level] / 'pittosporum:canopy-depth'[:level]（canopy
 *     9 键 × '+dither' + bark 3 键 +dither + depth 3 键裸 = 15 键全异；pittosporum
 *     前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default/variegata 片元 = 1× vnoise（叶团）3× + 轮盘 SDF（atan +
 *     扇区窗列 + 双 hash + pow×2）≈ 3× + 色合成（变奏/中脉/缘卷/透射）≈ 2× ≈
 *     **8×**（cedrus 放射窗列同档账）；blossom 花路径 = 团簇场 ×2 ≈ 3× + 朵级
 *     五瓣场 ≈ 3× + 色合成 ≈ 1.5× ≈ 7.5× → 取 8×；Mid ≈ 5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 轮盘 SDF + 团簇 SIMPLE 纯 ALU ≈ **5.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。
 *
 * 【镜像偏离记档（vs euonymus 复制源——简报明示项，非契约破例）】
 *   ① **双卡双域路由**（default/variegata 叶域 only 花域分支不编译 ∥ blossom
 *      双域——spectabilis cerasifera 型镜像语法；vs euonymus 单卡型四卡）+
 *      **v 域表改版**：叶轮盘 [0,2.97] 归一 + 花簇 [3,5.95] 原始域 + 皮 [6,6.97)
 *      （vs euonymus [0,6) 单叶域）；
 *   ② 叶 SDF = **极坐标扇区放射轮盘**（atan 单处——cedrus 放射先例；euonymus
 *      「免 atan」纪律为轴列卡适用位，放射卡不适用——测试不设全局 atan 禁断）；
 *   ③ **叶背色差不进**（Spec Unknown vs euonymus NC State 单源弱档）+ 侧脉不进
 *      （briefing 未点名；双源记档归族级）+ 中脉弱表达 0.14（Bean's 单源）；
 *   ④ 花簇横向重建仅 blossom 编译（vCardNrm 条件声明——default/variegata 零
 *      重建链零卡姿态前提）；
 *   ⑤ 皮 = euonymus 枝龄门控法第二消费者（无微四棱——FRPS 四棱为 euonymus 专有
 *      锚；本种嫩枝皮孔 = 3a 几何位）+ 无 roughness 注入（谱系 Unknown 无微泽
 *      直句）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 轮盘逐卡叶数 5–8 与卡 aspect 1.0–1.12（3a 逐卡）vs 材质 ASP 恒 1.06 中值
 *      ——≤6% 椭圆化 ∈ 外缘参差读向（3a 对账项）；
 *   ② 花簇卡 v 跨度 ≈1 域单位假设（spectabilis 同型——平移不变场对任意窗口
 *      稳健；3a 采非 1 单位跨度需密度对账）；
 *   ③ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项）；
 *   ④ 朵级真实 alpha 裁切不做（影 pass 亚像素稳定——spectabilis/yedoensis 同判
 *      记档取舍）；
 *   ⑤ 双色场「白花新花端富集」= 卡上位 fract(v) 梯度统计近似（P2 单帧弱读——
 *      伞内开花次序无源，族级第二数据点后校准）；
 *   ⑥ 树高锚 1.50m 同源 + 丛冠基 0.08m 工程占位 + 皮门控带（3c Stage 实测同步轮
 *      回调——简报 ±2% 对齐目标；摆幅/频率绝对量不随锚联动）；
 *   ⑦ blossom × variegata 组合卡（超单维 preset——组合维度缺口第二例记档归族门，
 *      承 014.1 金边×clipped）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行与 meta swatch 归 3c/3a 接线
 *   （消费 PITTOPORUM_PRESET_COLOR_ANCHORS——多处同源锚点，合并对账用）；树高锚
 *   直读 profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { PITTOPORUM_SLOT0_PROFILE } from './pittosporumShapeProfile';
import { PITTOPORUM_FLOWER_CARD_W_MID } from './pittosporumGeometry';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`pittosporum 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile 单源直读——DAG 上游 = pittosporumShapeProfile）──────────

/**
 * 叶轮盘卡各向同性比（卡长/卡宽 profile 域中值直读 = 1.0 + 0.12/2 = **1.06**——
 * 轮盘卡近圆带〔放射组织 → 卡面近各向同性〕；v/2.97 归一帧 → u 横向帧的物理
 * 折算。逐卡 aspect 1.0–1.12 变化 vs 材质恒中值 ≤6% 椭圆化 ∈「外缘参差非正圆」
 * 读向内——3a 对账项①）。
 */
const PIT_ROSETTE_ASP = PITTOPORUM_SLOT0_PROFILE.leafAspectMin + PITTOPORUM_SLOT0_PROFILE.leafAspectSpan / 2;

/**
 * 花簇卡宽域中值（横向归一分母——方案 A）：**0.063**（**单源 = pittosporumGeometry
 * PITTOPORUM_FLOWER_CARD_W_MID**——主代理合并对账 2026-10-05 裁定：几何侧为真相源
 * 〔花序径 5–7.6cm〔Bean's "clusters 2–3 in. wide" ＝ NC State "umbel 2–3″" 双源
 * Verified〕的卡宽域 [0.05, 0.076] 中值〕；本文件 import 再导出——kaizuka「3a 先
 * 锁、构造色落地后对账」同型 DAG，禁双写。首版 0.11「billboard 放大」记档作废）
 */
export { PITTOPORUM_FLOWER_CARD_W_MID };

/** 花簇卡各向同性比（t 原始域单位→s 卡宽单位折算）：卡长/卡宽 = 1/0.85（家族花卡冻结比） */
const PIT_FLOWER_ASP = 1 / 0.85;

/** 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值 **1.50m**
 *  同源直读（[1.42, 0.16] → 1.50——P1 灌丛帧 1.2–1.5m 高位中位承重；锚同步轮直读
 *  涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调） */
const PIT_TREE_HEIGHT = PITTOPORUM_SLOT0_PROFILE.heightDomain[0] + PITTOPORUM_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚六值（冻结接口——PITTOPORUM_PRESET_COLOR_ANCHORS 单源，禁手写十六进制禁
//    双写；叶/花/缘四值本文件冻结〔profile 未含 preset 色锚位——DAG 上游 = 本
//    文件〕+ 枝干两值 profile stemMaterial import 再导出〔DAG 上游 = profile〕）────

/** 海桐 preset 色锚表（三卡 + 花双色 + 枝干两色——3a meta swatch / 3c 冠色行消费面） */
export interface PittosporumPresetColorAnchors {
  /** 叶底深绿 #31623e（default 身份卡 + variegata 绿底——「上面深绿色，发亮」四源深绿暗端独立取值〔同绿对教训：≠ euonymus 0x356844 / ≠ osmanthus 0x38683a 逐位〕；G−R = 49 / 亮度 79 深绿暗端——光泽由 roughness 0.45 承载） */
  leaf: number;
  /** 花白端 #f5f2e8（「花白色，有芳香，后变黄色」四源白端——R−G = 3 近白暖端；简报冻结带） */
  flowerWhite: number;
  /** 花乳黄端 #e8dcae（「后变黄色」＝ "becoming yellowish with age" 四源转色端——R−B = 58 乳黄饱和；同簇新老并存双色场的转色端；简报冻结带） */
  flowerCream: number;
  /** variegata 缘白 #eef0e2（'Variegatum' Bean's 白边 + 'Variegata' NC State 乳白边双源——白–乳白边色域；R−G = −2 冷白微绿） */
  variegataMargin: number;
  /** 小枝褐 #8a6a4c（「嫩枝被褐色柔毛」双志书褐端读向——profile stemMaterial.twigColor 单源再导出） */
  twig: number;
  /** 老干灰褐 #7a7264（老干谱系 Unknown——Spec 弱证据裁定句「近景枝色按嫩枝褐毛读向取灰褐带」承接；profile stemMaterial.oldStemColor 单源再导出） */
  oldStem: number;
}

/** 海桐 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch / 3c 冠色行全部经本表） */
export const PITTOPORUM_PRESET_COLOR_ANCHORS: PittosporumPresetColorAnchors = {
  leaf: 0x31623e,
  flowerWhite: 0xf5f2e8,
  flowerCream: 0xe8dcae,
  variegataMargin: 0xeef0e2,
  twig: PITTOPORUM_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: PITTOPORUM_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/** 叶轮盘卡基色：常绿深绿光亮 #31623e（leaf——default 身份卡 + variegata 深绿底） */
export const PITTOPORUM_LEAF_CARD_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.leaf;
/** 花簇卡白端 #f5f2e8（flowerWhite——转色双色场新花端） */
export const PITTOPORUM_FLOWER_WHITE_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花簇卡乳黄端 #e8dcae（flowerCream——转色双色场老花端） */
export const PITTOPORUM_FLOWER_CREAM_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.flowerCream;
/** variegata 缘白 #eef0e2（variegataMargin——银边变体卡缘带） */
export const PITTOPORUM_VARIEGATA_MARGIN_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.variegataMargin;
/** 小枝褐 #8a6a4c（twig——profile 单源再导出） */
export const PITTOPORUM_TWIG_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.twig;
/** 老干灰褐 #7a7264（oldStem——profile 单源再导出） */
export const PITTOPORUM_OLD_STEM_COLOR = PITTOPORUM_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/blossom = 结构级双卡分源〔3a〕；variegata = 材质级变体〔几何与 default 共享〕——本类型 = 材质侧路由面） */
export type PittosporumMaterialPresetId = 'default' | 'blossom' | 'variegata';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(PITTOPORUM_LEAF_CARD_COLOR);
const flowerWhiteLinear = new THREE.Color(PITTOPORUM_FLOWER_WHITE_COLOR);
const flowerCreamLinear = new THREE.Color(PITTOPORUM_FLOWER_CREAM_COLOR);
const marginLinear = new THREE.Color(PITTOPORUM_VARIEGATA_MARGIN_COLOR);
const twigLinear = new THREE.Color(PITTOPORUM_TWIG_COLOR);
const oldStemLinear = new THREE.Color(PITTOPORUM_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆缩档（aSeed 个体相位——灌木低矮丛生根域短杠杆）+ 卡级
 * 快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费；spectabilis 域开关
 * 语法）：花簇卡高频低幅（花轻质档）/ 叶轮盘卡中频中幅（euonymus tier 语义）。
 * 公式方法沿先例验收配方；数值记档：hash 常数 111.317/88.419（与先例相位流去
 * 相关）+ 树高锚 **1.50m 同源**（×0.66667——profile slot-0 heightDomain 域中值
 * 直读；摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动）。
 */
const PIT_WIND = /* glsl */ `
// pittosporum wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float pitWindPhase = fract(sin(aSeed * 111.317 + 5.1) * 43758.5453);
float pitWindH = clamp(position.y * ${fmt(1 / PIT_TREE_HEIGHT)}, 0.0, 1.0); // /1.50m 同源锚（profile slot-0 heightDomain [1.42, 0.16] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float pitSway = pitWindH * pitWindH * 0.020 * sin(uTime * 1.35 + pitWindPhase * 6.28318 + pitWindH * 1.4); // 摆幅 0.020 灌木缩档（低矮丛生根域短杠杆——vs 乔木 0.035–0.045）/ 频率 1.35 小体量微快（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花簇档但 aBend ≡ 0 恒静）：花簇卡高频低幅（花轻质档 17–25 rad/s × ≤3.0mm）/ 叶轮盘卡中频中幅（革质厚叶硬轮盘 12–17 rad/s × ≤4.6mm——euonymus tier 语义同值）
float pitIsFlower = step(3.0, uv.y);
float pitFlutterPhase = fract(sin((aSeed + aLeafRand) * 88.419 + 9.2) * 43758.5453);
float pitFlutterAmp = mix(0.0046, 0.0030, pitIsFlower); // 中频中幅 ≤4.6mm（轮盘硬叶）/ 高频低幅 ≤3.0mm（花轻质）
float pitFlutterW = mix(12.0 + 5.0 * pitFlutterPhase, 17.0 + 8.0 * pitFlutterPhase, pitIsFlower); // 12–17 / 17–25 rad/s 两档
float pitFlutter = aBend * pitFlutterAmp * sin(uTime * pitFlutterW + pitFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (pitSway + pitFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(pitSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * pitFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const PIT_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶轮盘卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────

/**
 * 海桐轮盘簇卡覆盖率·High 微凹版（叶轮盘卡 uv：**u = 卡内横向空间坐标 [0,1]
 * （s = u − 0.5 卡心居中——014.1 修复轮族契约，非周期单簇图案必须卡内坐标，
 * 零世界投影/零折叠重建）** / v∈[0, 2.97] 归一 v/2.97 ∈ [0,1]〔顶边 0.03 安全
 * 边〕；逐卡 hash 源 = **aLeafRand**〔uv.u 空间坐标不承载逐卡常数〕）：卡内
 * 放射轮列 5–8 倒卵叶（极坐标扇区窗 + 逐叶 sin-hash 长宽/仰角/在场抖动——
 * cedrus 莲座方法）+ 轮心 hub 细位；单叶包络 = euonymus 倒卵派生（倒卵↔倒卵
 * 披针 + 窄楔基 + 圆钝先端 apex 0.60）+ **微凹先端 emarginate 库内新差分位**
 * （~70% 叶位）+ **全缘零齿载波**（族内叶缘差分——vs euonymus crenulate）；
 * **零 facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性
 * 约束）**；返回近似符号距离的覆盖率坡（edge/0.016——轮盘卡 AA 口径）。out 参
 * 四通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 */
const PIT_LEAF_SDF = /* glsl */ `
float pitLeafAlpha(vec2 pitUv, float pitR, out float pitLw, out float pitLv, out float pitLh, out float pitHub) {
  pitLw = 0.0; pitLv = 0.5; pitLh = 0.0; pitHub = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  vec2 pitP = vec2(pitUv.x - 0.5, (pitUv.y / 2.97 - 0.5) * ${fmt(PIT_ROSETTE_ASP)}); // 卡心居中卡内坐标（u−0.5 横向 + v/2.97 归一——顶边 0.03 安全边；×ASP 各向同性折算〔profile leafAspect 域中值 1.06〕）
  float pitRad = length(pitP);
  float pitAng = atan(pitP.y, pitP.x + 0.00001); // 极角（x 偏置——atan 原点 NaN 守卫 + hub 实心带双保险，cedrus 法）
  float pitN = 5.0 + floor(fract(pitR * 7.31) * 3.999); // 轮盘叶数 5–8（整数——±π 接缝 fract 连续；逐卡常数 hash 源 aLeafRand）
  float pitSec = pitAng * (pitN * 0.159155) + fract(pitR * 5.13) * pitN; // 扇区坐标 + 逐卡整盘相位旋转（轮盘方位差）
  float pitK = floor(pitSec);
  float pitH = fract(sin(pitK * 291.7 + 23.9 + pitR * 83.1) * 43758.5453); // 逐叶 hash（inline sin-hash——非噪声库）
  pitSec += (pitH - 0.5) * 0.44; // 角位抖动 ±22% 扇区（互生假轮生非机械规整——Spec 叶序四源读向）
  float pitD = 0.5 - abs(fract(pitSec) - 0.5); // 距最近叶轴的扇区相位距离
  float pitPresent = step(0.06, fract(pitH * 7.1)); // 94% 叶位在场（缺席 = 轮盘缺口——簇内孔隙）
  float pitHubR = 0.058 + 0.02 * fract(pitR * 7.17); // hub 半径（轮心短枝位）
  pitHub = clamp((pitHubR * 1.24 - pitRad) / 0.016 + 0.5, 0.0, 1.0); // hub 覆盖场（色层短枝褐位消费）
  float pitLlen = 0.28 + 0.08 * fract(pitH * 5.31); // 逐叶长 0.28–0.36（外缘参差——轮盘放射直径非正圆）
  float pitBase = pitHubR * (0.85 + 0.40 * fract(pitH * 3.17)); // 叶基半径（hub 外缘放射起点——仰角抖动位）
  float pitAspL = 1.70 + 0.55 * fract(pitH * 4.71); // 单叶长宽比 1.7–2.25（真叶 4–9/1.5–4 ≈ 1.8–2.7 核心带下段）
  float pitHw = pitLlen / (2.0 * pitAspL); // 半宽极值
  float pitPw = mix(1.10, 1.50, fract(pitH * 6.13)); // 倒卵↔倒卵披针逐叶变奏（峰 v 0.52–0.63——「倒卵形或倒卵状披针形」双志书）
  float pitEb = mix(0.96, 0.88, fract(pitH * 8.31)); // 基指数 0.96–0.88（窄楔基——「基部窄楔形」四源；sin^eb 单调性下高指数 = 同位更收：全域高于 euonymus 阔楔-圆基 0.86–0.66 楔端）
  float pitV = clamp((pitRad - pitBase) / max(pitLlen, 0.001), 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float pitEnvSin = sin(3.14159 * pow(pitV, pitPw));
  float pitEnv = pitHw * pow(pitEnvSin, mix(pitEb, 0.60, smoothstep(0.30, 0.94, pitV))); // 包络：窄楔基 → 圆钝先端（apex 0.60——euonymus 0.62 钝圆族内邻位；「先端圆形或钝」）
  float pitLat = pitD * (6.28318 / pitN) * pitRad; // 距叶轴横向距离（笛卡尔化——近 hub 汇聚、远端离散，cedrus 法）
  float pitLwN = clamp(pitLat / max(pitHw, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——缘带/中脉色层消费）
  // 微凹先端 emarginate（库内新差分位 vs euonymus 钝圆无凹——「先端圆形或钝，常微凹入或为微心形」双志书；~70% 叶位带凹〔「常」读向〕；先端中心 V 型减边）
  float pitNotchOn = step(0.30, fract(pitH * 9.13));
  float pitNotch = (0.32 + 0.16 * fract(pitH * 5.77)) * pitHw
    * smoothstep(0.86, 0.94, pitV) * (1.0 - smoothstep(0.10, 0.48, pitLwN)) * pitNotchOn;
  float pitEdge = mix(-1.0, pitEnv - pitLat - pitNotch, pitPresent); // 全缘零齿载波（vs euonymus 上半 crenulate 载波——族内叶缘差分结构位，测试锁 absence）
  pitLw = mix(0.0, pitLwN, pitPresent);
  pitLv = mix(0.5, pitV, pitPresent);
  pitLh = mix(0.0, pitH, pitPresent);
  return clamp(max(pitHubR * 1.24 - pitRad, pitEdge) / 0.016 + 0.5, 0.0, 1.0); // alpha = hub ∪ 轮盘叶（坡宽 0.016——轮盘卡 AA 口径）
}
`;

/**
 * 叶轮盘卡覆盖率·Mid/Low 简版（SDF 单一来源第二变体——**微凹先端亚像素非身份
 * 承重 Mid 即去记档**；放射组织/扇区抖动/包络/全缘各项与 High 逐字同源——档间
 * 叶形身份一致的去细节不改形原则；横向域 = 卡内坐标与逐卡 hash 源 aLeafRand
 * 同 High）。与 High 同函数名同签名，深度材质按档取用。零 facVnoise（深度同源
 * 前提）。
 */
const PIT_LEAF_SDF_SIMPLE = /* glsl */ `
float pitLeafAlpha(vec2 pitUv, float pitR, out float pitLw, out float pitLv, out float pitLh, out float pitHub) {
  pitLw = 0.0; pitLv = 0.5; pitLh = 0.0; pitHub = 0.0;
  vec2 pitP = vec2(pitUv.x - 0.5, (pitUv.y / 2.97 - 0.5) * ${fmt(PIT_ROSETTE_ASP)});
  float pitRad = length(pitP);
  float pitAng = atan(pitP.y, pitP.x + 0.00001);
  float pitN = 5.0 + floor(fract(pitR * 7.31) * 3.999);
  float pitSec = pitAng * (pitN * 0.159155) + fract(pitR * 5.13) * pitN;
  float pitK = floor(pitSec);
  float pitH = fract(sin(pitK * 291.7 + 23.9 + pitR * 83.1) * 43758.5453);
  pitSec += (pitH - 0.5) * 0.44;
  float pitD = 0.5 - abs(fract(pitSec) - 0.5);
  float pitPresent = step(0.06, fract(pitH * 7.1));
  float pitHubR = 0.058 + 0.02 * fract(pitR * 7.17);
  pitHub = clamp((pitHubR * 1.24 - pitRad) / 0.016 + 0.5, 0.0, 1.0);
  float pitLlen = 0.28 + 0.08 * fract(pitH * 5.31);
  float pitBase = pitHubR * (0.85 + 0.40 * fract(pitH * 3.17));
  float pitAspL = 1.70 + 0.55 * fract(pitH * 4.71);
  float pitHw = pitLlen / (2.0 * pitAspL);
  float pitPw = mix(1.10, 1.50, fract(pitH * 6.13));
  float pitEb = mix(0.96, 0.88, fract(pitH * 8.31));
  float pitV = clamp((pitRad - pitBase) / max(pitLlen, 0.001), 0.001, 0.999);
  float pitEnvSin = sin(3.14159 * pow(pitV, pitPw));
  float pitEnv = pitHw * pow(pitEnvSin, mix(pitEb, 0.60, smoothstep(0.30, 0.94, pitV)));
  float pitLat = pitD * (6.28318 / pitN) * pitRad;
  float pitLwN = clamp(pitLat / max(pitHw, 0.0001), 0.0, 1.5);
  float pitEdge = mix(-1.0, pitEnv - pitLat, pitPresent); // 去微凹先端（亚像素弱表达非身份承重——中距即去）
  pitLw = mix(0.0, pitLwN, pitPresent);
  pitLv = mix(0.5, pitV, pitPresent);
  pitLh = mix(0.0, pitH, pitPresent);
  return clamp(max(pitHubR * 1.24 - pitRad, pitEdge) / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花簇卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花簇卡结构核心（方案 A 平移不变——spectabilis 团簇结构复制 + 顶生伞形聚簇参数
 * 改写）：pitFSpread = 横向坐标重建（**仅花簇卡周期图案成立**——011.6/014.1
 * 双向教训；枝列梳/团链周期结构对任意 s 自然折叠）；pitFStrand = 斜枝列梳 +
 * 伞形团链（单返回 packed vec4 = (合成 edge, 距枝轴 l, 距团心 lv, 枝列活动
 * act)——单返回零业务 out 参，X4000 规避纪律）；**零 facVnoise**（inline
 * sin-hash ALU——深度同源红线）。v 采原始域坐标（平移不变场——卡内任意 v 窗口
 * 统计等价，对 3a 卡 v 基位稳健；卡 v 跨度 ≈1 域单位假设——spectabilis 同型）。
 */
const PIT_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A——仅花簇卡周期图案成立）：花簇卡 uv.u = 逐卡相位（序内同值，
// 非空间坐标——花木族花卡契约），取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值
// （卡水平轴 = normalize(cross(UP, 卡法线))——卡法线与 UP 非共线为 3a 卡姿态前提；
// ±号对 |s| 结构无关）。表面/深度两材质同名同值（vTreePos = 风前 position /
// vCardNrm = 原始 normal attribute）。
float pitFSpread(vec3 pitFWPos, vec3 pitFWNrm) {
  return dot(pitFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), pitFWNrm))) / ${fmt(PITTOPORUM_FLOWER_CARD_W_MID)};
}
// 斜枝列梳 + 伞形团链（spectabilis 团簇结构第四消费者带外——顶生伞形聚簇参数改写：
// 枝列间距 0.50–0.56 / 枝列全跨花簇域 / 团距 0.44–0.50 > 团径 0.22–0.27〔花序径 5–7.6cm 双源映射〕/ 94% 团位有团）
vec4 pitFStrand(float pitFS, float pitFT, float pitFPh) {
  float pitFSig = 0.50 + 0.06 * fract(pitFPh * 9.1 + 0.27); // 枝列间距 0.50–0.56（伞形聚簇列距）
  float pitFLean = (fract(pitFPh * 4.3 + 0.19) - 0.5) * 0.40; // 逐卡相干倾角 ±0.20（分枝斜展读向；间距/倾角/错位三相位去相关）
  float pitFU = pitFS - pitFPh * 0.53 - pitFLean * pitFT; // 沿倾角折算回竖直梳帧
  float pitFTc = pitFU / pitFSig;
  float pitFK = floor(pitFTc + 0.5);
  float pitFL = (pitFTc - pitFK) * pitFSig; // 距最近枝轴有符号距离
  float pitFH = fract(sin(pitFK * 291.7 + 19.7 + pitFPh * 9.1) * 43758.5453); // 逐枝 hash（u 相位通道——花木族花卡契约）
  float pitFLen = 5.4 + 1.4 * fract(pitFH * 5.17); // 枝列长度 5.4–6.8（超域长枝——花梗列在卡外起收）
  float pitFV0 = (5.9 - pitFLen) + fract(pitFH * 3.13) * (pitFLen - 2.85); // 枝列基底 ∈ [5.9−len, 3.05]——**每枝全跨花簇域 [3.05, 5.90]**（域内恒活动：平移不变场零活动方差的结构性保证——任意基位统计等价的冻结契约实现；簇缘变化改由团在场 94% 承载）
  float pitFTv = pitFT - pitFV0;
  float pitFAct = smoothstep(0.0, 0.05, pitFTv) * smoothstep(0.0, 0.05, pitFLen - pitFTv);
  float pitFRb = mix(-1.0, 0.011 + 0.004 * fract(pitFH * 7.17) - abs(pitFL), pitFAct); // 细带连枝（半宽 0.011–0.015——花梗网络，梗 1–2cm 细于 spectabilis 带）
  float pitFBsp = 0.44 + 0.06 * fract(pitFH * 9.07); // 团距 0.44–0.50（> 团径——伞形离散簇不沿枝并团；vs spectabilis 团距 < 团径的并簇读向差分）
  float pitFBt = pitFTv / pitFBsp;
  float pitFKb = floor(pitFBt + 0.5);
  float pitFLv = (pitFBt - pitFKb) * pitFBsp; // 距最近团心（沿枝）
  float pitFHb = fract(sin((pitFK * 7.0 + pitFKb) * 297.3 + 19.7 + pitFPh * 9.1) * 43758.5453); // 逐团 hash
  float pitFRt = 0.22 + 0.05 * fract(pitFHb * 5.17); // 团径 0.22–0.27（花序径 5–7.6cm 映射——Bean's "clusters 2–3 in." ＝ NC State "umbel 2–3″" 双源；billboard 放大记档）
  float pitFPresent = step(0.06, fract(pitFHb * 7.1)); // 94% 团位有团（缺席 = 团链断口——簇缘变化承载位）
  float pitFBlob = mix(-1.0, pitFRt - length(vec2(pitFL, pitFLv * ${fmt(PIT_FLOWER_ASP)})), pitFAct * pitFPresent); // 各向同性比 ASP = 1/0.85 家族花卡冻结比
  return vec4(max(pitFRb, pitFBlob), pitFL, pitFLv, pitFAct);
}
`;

/**
 * 花簇覆盖率（High 全形）：alpha = 梳 + 团（单一来源核心 pitFStrand——**团级
 * alpha**）；朵级五瓣倒披针离生场为**色层**（tint 瓣谷微暗——不影响 alpha：
 * 朵级真实裁切破影 pass 亚像素稳定，spectabilis/yedoensis 同判）+ **双色场
 * age**（白→乳黄转色——同簇新老并存）。五瓣免 atan（复数幂 z⁵ 实部/|z|⁵ =
 * cos5θ——族内共用第六例）；瓣形场 = 倒披针离生（谷 0.42 瓣基窄深谷〔离生
 * 花瓣深缺刻——vs spectabilis 卵形带爪谷 0.47〕+ pow0.55 瓣端宽圆——「花瓣
 * 倒披针形……离生」双志书）。out 参双通道无条件覆写（X4000 口径——深度调用
 * 以哑元接收）。零 facVnoise（深度同源红线）。
 */
const PIT_FLOWER_ALPHA = /* glsl */ `
float pitFlowerAlpha(vec2 pitFUv, float pitFS, float pitFRand, out float pitFAge, out float pitFTint) {
  pitFAge = 0.0; pitFTint = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float pitFT = pitFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float pitFPh = pitFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 pitFCh = pitFStrand(pitFS, pitFT, pitFPh);
  // 朵级格（色层）：格距 0.13 = 朵距（8–12 朵/簇 P2 弱读 Inferred 工程带）；格中心链场门控（团内朵存在）+ 92% 格有朵（8% 留白——伞内透隙）
  float pitFBs = 0.13;
  float pitFBx = floor(pitFS / pitFBs + 0.5) * pitFBs;
  float pitFBy = floor(pitFT / pitFBs + 0.5) * pitFBs;
  vec4 pitFChc = pitFStrand(pitFBx, pitFBy, pitFPh);
  vec2 pitFBp = vec2(pitFS - pitFBx, (pitFT - pitFBy) * ${fmt(PIT_FLOWER_ASP)}); // 朵内坐标（各向同性折算）
  float pitFD = length(pitFBp);
  float pitFBh = fract(sin((pitFBx * 127.1 + pitFBy * 311.7) + pitFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡花簇排布差异）
  float pitFIn = step(0.0, pitFChc.x) * step(0.08, fract(pitFBh * 3.17)); // 团内且 ~92% 格有朵（朵数带 8–12 Inferred 优先的统计存在率）
  // 单朵 5 瓣倒披针离生（免 atan 复数幂 z⁵→cos5θ）：瓣端宽圆 pow0.55 + 瓣基深谷 0.42（离生深缺刻——「花瓣倒披针形……离生」双志书；vs spectabilis 卵形带爪谷 0.47）
  float pitFRot = fract(pitFBh * 7.91) * 6.28318; // 逐朵旋转（与存在 hash 去相关）
  float pitFCR = cos(pitFRot);
  float pitFSR = sin(pitFRot);
  vec2 pitFZ = vec2(pitFBp.x * pitFCR + pitFBp.y * pitFSR, pitFBp.y * pitFCR - pitFBp.x * pitFSR); // 朵内旋转
  vec2 pitFZ2 = vec2(pitFZ.x * pitFZ.x - pitFZ.y * pitFZ.y, 2.0 * pitFZ.x * pitFZ.y);
  vec2 pitFZ4 = vec2(pitFZ2.x * pitFZ2.x - pitFZ2.y * pitFZ2.y, 2.0 * pitFZ2.x * pitFZ2.y);
  float pitFRe5 = pitFZ4.x * pitFZ.x - pitFZ4.y * pitFZ.y; // Re(z⁵)
  float pitFR2 = max(dot(pitFBp, pitFBp), 0.000001);
  float pitFC5 = pitFRe5 / (pitFR2 * pitFR2 * sqrt(pitFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float pitFPet = 0.5 + 0.5 * pitFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float pitFRb = 0.088 + 0.014 * fract(pitFBh * 7.13); // 朵半径 0.088–0.102（s 空间归一值——卡宽域中值 0.063 映射记档见模块头；朵半径带真比例回调归 3b 视觉校准轮）
  float pitFRad = pitFRb * (0.42 + 0.42 * pow(pitFPet, 0.55)); // 倒披针离生半径场（谷 0.42 瓣基窄 + pow0.55 瓣端宽圆）
  // 双色场（白→乳黄转色——同簇新老花并存 P2 照片佐证）：朵级 hash 跨幅 0.75（同簇白/乳黄统计并存——乳黄端 ~15% 白主调）+ 卡上位新花端白花富集（顶生新梢端新开白——P2 单帧弱读统计近似记档）
  pitFAge = pitFIn * clamp(0.75 * fract(pitFBh * 4.31) + (0.5 - fract(pitFT)) * 0.5 - 0.06, 0.0, 1.0);
  pitFTint = (mix(0.80, 1.0, pow(pitFPet, 0.55)) - 0.08 * step(pitFRad, pitFD)) * pitFIn + (1.0 - pitFIn); // 瓣谷微暗 + 瓣缘外留白深一档（结构外中性白 1.0）
  return clamp(pitFCh.x / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（团缘级——koe/yedoensis/spectabilis 花卡同档）
}
`;

/**
 * 花簇覆盖率（Mid/Low 简版）：alpha 核心（梳 + 团）与 High 逐字同源；朵级格随档
 * 去（中距朵级亚像素——簇粒度团链 = 中距身份），色通道降为团级统计（age = 团级
 * 双色统计弱层）。深度材质按档取用本版（影 texel 下朵级不可辨——影 pass 不吃
 * 朵级账）。
 */
const PIT_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float pitFlowerAlpha(vec2 pitFUv, float pitFS, float pitFRand, out float pitFAge, out float pitFTint) {
  pitFAge = 0.0; pitFTint = 1.0;
  float pitFT = pitFUv.y;
  float pitFPh = pitFUv.x;
  vec4 pitFCh = pitFStrand(pitFS, pitFT, pitFPh);
  // 团级色通道（朵级格随档去——中距身份 = 簇粒度团链 + 白→乳黄双色带）
  float pitFHb2 = fract(pitFT * 12.3 + pitFS * 7.3 + pitFPh * 9.1); // 团位近似 hash（轻量——色统计不承形）
  float pitFIn2 = step(0.0, pitFCh.x);
  pitFAge = pitFIn2 * clamp(0.75 * fract(pitFHb2 * 4.31) + (0.5 - fract(pitFT)) * 0.5 - 0.06, 0.0, 1.0); // 团级双色统计（弱层——新花端富集梯度保留）
  return clamp(pitFCh.x / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 叶轮盘卡 SDF
 * 裁切（档内同步：High = 微凹版 / Mid·Low = 简版）/ v∈[3.0, 6.0) 花簇卡 SIMPLE
 * alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双保险——
 * platanus 恒等 attribute 先例）。**不随 preset 分叉**（三卡共享深度链——
 * default/variegata 几何下花簇分支 = 无害死码，Runtime 跨卡共享一份，koe「深度
 * 色无关」先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——
 * 初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const PIT_DEPTH_ALPHA = /* glsl */ `
float pitDepthAlpha(vec2 pitUv, float pitRand) {
  float pitD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (pitUv.y < 3.0) {
    float pitDLw = 0.0; float pitDLv = 0.5; float pitDLh = 0.0; float pitDHub = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    pitD = mix(1.0, pitLeafAlpha(vec2(pitUv.x, pitUv.y), pitRand, pitDLw, pitDLv, pitDLh, pitDHub), step(0.0001, pitRand)); // 叶轮盘卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (pitUv.y < 6.0) {
    float pitDAge = 0.0; float pitDTint = 1.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    pitD = mix(1.0, pitFlowerAlpha(vec2(pitUv.x, pitUv.y), pitFSpread(vTreePos, vCardNrm), pitRand, pitDAge, pitDTint), step(0.0001, pitRand)); // 花簇卡裁切（SIMPLE 三档同体）
  }
  return pitD;
}
`;

// ── 叶域体（default/variegata/blossom-叶分支共享骨架——三卡逐字同源）────────────

/** 叶轮盘卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 归一 v/2.97——冻结 uv
 *  契约消费；三卡同源） */
const PIT_LEAF_HEAD = /* glsl */ `
// pittosporum:leaf —— 轮盘簇卡 SDF 裁切 + 基色 + 轮心短枝褐位（叶轮盘卡域 u 卡内横向坐标 + v/2.97 归一——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；三卡同源）
float pitLw; float pitLv; float pitLh; float pitHub;
float pitAlpha = pitLeafAlpha(vUv, vLeafRand, pitLw, pitLv, pitLh, pitHub);
diffuseColor.a = pitAlpha;
pitCardAlpha = pitAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 常绿深绿光亮基（绝对赋值；三卡共享绿底——variegata 仅缘带换装、blossom 叶分支同值）
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)}, pitHub * 0.45); // 轮心 hub 短枝褐位（轮盘托枝读向——twig 色锚弱档罩）
`;

/** 逐叶变奏（SDF 逐叶 hash：色相两端冷蓝绿↔暖黄绿 ≤8% + 明度 ±5%——常绿深绿
 *  一致性弱摆幅，euonymus 同纪律） */
const PIT_LEAF_VAR = /* glsl */ `
float pitHueT = 0.5 + (fract(pitLh * 6.317 + 0.31) - 0.5);
vec3 pitHue = mix(vec3(0.96, 1.00, 1.05), vec3(1.05, 1.03, 0.92), pitHueT);
float pitLuma = 0.98 + (fract(pitLh * 4.531 + 0.47) - 0.5) * 0.10;
`;

/** variegata 缘白带（径向缘带——lw 横向归一 smoothstep + 逐叶抖动；带宽中档
 *  vs euonymus albo 很狭/aurea broad 谱位） */
const PIT_MARGIN_VARIEGATA = /* glsl */ `
// variegata 银边（'Variegatum' Bean's "leaves margined with white" + 'Variegata' NC State "Cream-edged" 双源）：径向缘带（lw 0 缘内 → 1 叶缘）中档带宽——阈值 0.68–0.73 + 带宽 0.19（vs euonymus albo 0.74–0.80+0.14 很狭 / aurea 0.58–0.70+0.24 broad——谱位中档）
float pitBandT = 0.68 + 0.05 * fract(pitLh * 7.71);
float pitBand = smoothstep(pitBandT, pitBandT + 0.19, pitLw);
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(marginLinear)}, pitBand * 0.86);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.22m ≈
 *  丛幅 1/6–1/7 灌木尺度缩频；采样偏移与先例去相关） */
const PIT_LEAF_CLUMP = /* glsl */ `
pitClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 4.6 + vec2(41.3, 59.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.08m 工程占位锚——
 *  branchDensityFloor 0.62 覆地密生读向自地面起即叶；3c 实测同步轮回调位） */
const PIT_LEAF_SHADE = /* glsl */ `
float pitShade = clamp((vTreePos.y - 0.08) / 1.30, 0.0, 1.0); // 丛冠基 ≈0.08m 工程占位（枝叶近地面 P1 双问一致——vs 乔木挂高段冠基）；带宽 1.30 ≈ 丛高（1.5m 档）
`;

/** High 专属：中脉淡色带（Bean's "with a pale midrib" **单源弱读——弱表达档
 *  0.14**〔低于 euonymus 0.22 一档〕；lw 归一域平顶带）。纯 ALU。 */
const PIT_LEAF_MIDRIB = /* glsl */ `
float pitVeinMid = 1.0 - smoothstep(0.018, 0.070, pitLw); // 中脉带（lw 归一域——平顶加宽；单源弱读弱档）
`;

/** High 专属：合成（中脉淡色 + **缘微卷 revolute 暗带**——革质厚叶「全缘反卷」
 *  的材质面读向：包络缘处暗带〔选择记档——vs 法线读向〕；弱表达 0.80×(0.90,0.93,0.92)） */
const PIT_LEAF_MUL_HIGH = /* glsl */ `
vec3 pitMul = pitHue * pitLuma * (0.80 + 0.20 * pitShade) * (0.94 + 0.12 * pitClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
pitMul = mix(pitMul, pitMul * vec3(1.32, 1.24, 1.06), pitVeinMid * 0.14); // 中脉淡色弱表达（Bean's 单源——低于 euonymus 0.22 一档）
pitMul = mix(pitMul, pitMul * vec3(0.90, 0.93, 0.92), smoothstep(0.84, 0.97, pitLw) * 0.80); // 缘微卷 revolute 暗带（「全缘，干后反卷」/ "margin entire, revolute" / "somewhat inrolled" 三源——包络缘处暗带弱表达档）
diffuseColor.rgb *= pitMul;
`;

/** Mid/Low：合成（去叶团/中脉/缘卷——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const PIT_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 pitMul = pitHue * pitLuma * (0.80 + 0.20 * pitShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= pitMul;
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 pitFlowerAlpha 变体） */
const PIT_FLOWER_HEAD = /* glsl */ `
// pittosporum:flower —— 花簇卡 SDF 裁切（方案 A 平移不变——v∈[3,5.95] 花簇域，冻结 v 契约消费；u = 逐卡相位·花木族花卡契约）
float pitFAge; float pitFTint;
float pitFAlpha = pitFlowerAlpha(vUv, pitFSpread(vTreePos, vCardNrm), vLeafRand, pitFAge, pitFTint);
diffuseColor.a = pitFAlpha;
pitCardAlpha = pitFAlpha; // 跨 include 域变量（透光消费——花域零透射，哑值恒 1 亦无害）
`;

/** 花域色合成（**白→乳黄转色双色场** × 瓣谷微暗 → 花梗黄褐细位——三档同体；
 *  色锚常量 = 本文件单源直进 GLSL 绝对赋值） */
const PIT_FLOWER_COLOR = /* glsl */ `
// 同簇白→乳黄转色双色场（族内新读向——同簇新老花并存 P2 照片佐证）：白 #f5f2e8「花白色」四源白端 ↔ 乳黄 #e8dcae「后变黄色」四源转色端——朵级 age mix + 新花端（卡上位）白花富集读向
vec3 pitFCol = mix(${v3(flowerWhiteLinear)}, ${v3(flowerCreamLinear)}, pitFAge);
pitFCol *= vec3(pitFTint); // 瓣谷微暗（朵级五瓣角载波——High；Mid/Low 恒 1.0 中性）
vec4 pitFPedCh = pitFStrand(pitFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗黄褐细位（细带连枝域——第二次场求值取 l/act 通道，spectabilis 同法）
float pitFPed = pitFPedCh.w * (1.0 - smoothstep(0.010, 0.020, abs(pitFPedCh.y))); // 细带罩（半宽内）
pitFCol = mix(pitFCol, pitFCol * vec3(0.72, 0.62, 0.48), pitFPed * 0.55); // 花梗黄褐（「伞形花序……密被黄褐色柔毛」FRPS 承重——vs spectabilis 花梗淡绿分化记档）
diffuseColor.rgb = pitFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  **0.21 革质叶弱端**（值域链：euonymus 0.205 < **pittosporum = ligustrum** 0.21
 *  < osmanthus 0.215 < camphor 0.22——革质厚叶带弱端独立值）+ 深绿透光色；
 *  **花瓣零透射差分**（厚质乳白瓣——花木族 0.14 档不进）。default/variegata =
 *  叶域 only 无门控；blossom = v < 3.0 域门控（花簇卡域零透射）。 */
const PIT_TRANSLUCENCY_LEAF = /* glsl */ `
// pittosporum:canopy —— 背光透射（0.21 革质叶弱端——革质厚叶带；深绿透光）
#if NUM_DIR_LIGHTS > 0
  float pitBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float pitTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.113 + 0.47); // 逐卡透光强度变奏
  outgoingLight += vec3(0.47, 0.83, 0.33) * directionalLights[0].color * pow(pitBackF, 3.0) * pitTransVar * pitCardAlpha * 0.21;
#endif
`;

/** blossom 版透射（v < 3.0 叶轮盘卡域 only——花瓣零透射差分：花簇卡域不进透射项） */
const PIT_TRANSLUCENCY_BLOSSOM = /* glsl */ `
// pittosporum:canopy:blossom —— 背光透射（域门控 v < 3.0：叶轮盘卡 0.21 革质弱端 / 花簇卡零透射——厚质乳白瓣差分）
#if NUM_DIR_LIGHTS > 0
  float pitBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float pitTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.113 + 0.47);
  if (vUv.y < 3.0) {
    outgoingLight += vec3(0.47, 0.83, 0.33) * directionalLights[0].color * pow(pitBackF, 3.0) * pitTransVar * pitCardAlpha * 0.21;
  }
#endif
`;

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第二例的工程处理：
 *  老干谱系 Unknown + 多干灌木叶幕密生皮面近距可见度低；Low 保留面的唯一采样） */
const PIT_BARK_TONE = /* glsl */ `
float pitTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(91.7, 43.3)); // 平滑低纹理微变 ±4%（皮不立号第二例——零皮孔零横纹零剥落；嫩枝皮孔双志书 = 3a 几何微起伏位记档不进色字段）`;

/** 枝龄 v 域门控（三档共用——euonymus 首例法第二消费者：小枝褐端「嫩枝被褐色
 *  柔毛」双志书 ↔ 老干灰褐 Unknown 谱系承接；冻结编码：皮管 v∈[6,7)，v = 6.0 +
 *  ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡同
 *  euonymus 法） */
const PIT_BARK_AGE = /* glsl */ `
float pitTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老干灰褐 ↔ v∈[6.5,7.0) 小枝褐；3a 冻结编码 ageNorm）`;

/** High：合成（枝龄色分置 + 平滑微变 + 基部弱暗化） */
const PIT_BARK_MUL = /* glsl */ `
vec3 pitBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, pitTwigG); // 枝龄色分置（GLSL 绝对赋色——v 域门控：老干灰褐 ↔ 小枝褐）
pitBarkMul *= vec3(0.96 + 0.08 * pitTone); // 平滑低纹理微变 ±4%
pitBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.70, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.10–0.70m 带——低调弱档）
diffuseColor.rgb *= pitBarkMul;
`;

/** Mid：合成（枝龄分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄色分置） */
const PIT_BARK_MUL_MID = /* glsl */ `
vec3 pitBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, pitTwigG);
pitBarkMul *= vec3(0.96 + 0.08 * pitTone);
diffuseColor.rgb *= pitBarkMul;
`;

/** Low：合成（枝龄分置三档保留——远距剪影项「冠缘褐细枝 vs 灰褐干」；色调均值化，零噪声采样） */
const PIT_BARK_MUL_LOW = /* glsl */ `
vec3 pitBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, pitTwigG); // 色调均值化（±4% 微变远距不可辨；枝龄分置 = 结构剪影项三档保留）
diffuseColor.rgb *= pitBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（叶轮盘 + 花簇双域 v 路由——**轮盘簇卡族内第二卡式 + 花建模成立族内
 * 首例观花常绿灌木**）。preset 三路由（冻结接口）：缺省/'default'/未知 id =
 * default 常绿深绿叶轮盘身份卡（叶域 only——花域分支不编译，program 更瘦）；
 * 'blossom' = 4–5 月白→乳黄花相卡（**双域全配方**：v<3.0 叶轮盘〔与 default 逐
 * 字同源〕+ v∈[3,6) 花簇〔团簇 alpha + 朵级五瓣倒披针色层 + 同簇白→乳黄双色场
 * + 花梗黄褐〕——花叶同放 cerasifera 型第六例）；'variegata' = 银边材质级变体
 * （径向缘白带中档带宽——与 default **共享叶轮盘 SDF 字符串**，色域切换非形差；
 * 几何与 default 共享）。level 分档（缺省 'high'）：Mid = 叶轮盘 SDF 简版（去
 * 微凹先端——亚像素非身份承重）+ 去中脉/缘卷/叶团（透射 High/Mid 保留——逆光
 * 绿丛中距读向；variegata 缘带全档保留——远距斑叶读向）+ 花域 SIMPLE（朵级场
 * 随档去）；Low = 同 Mid SDF + 去透射，片元零噪声。风动三档三卡同源不动（档间/
 * 卡间风相位一致 = 身份一致；快颤两档经 uv.y 域 3.0 阈值卡种路由）。
 * 底参：blossom 基色 PITTOPORUM_FLOWER_WHITE_COLOR 白端 / default·variegata
 * PITTOPORUM_LEAF_CARD_COLOR 深绿（记账位——GLSL 域内绝对赋值）/ m 0 / r
 * **0.45 革质光亮档**（「上面深绿色，发亮」四源——ligustrum 0.44 < pittosporum
 * 0.45 < euonymus 0.46 < osmanthus 0.48 革质光亮带内独立值；花域 0.72 花瓣微泽
 * 经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见——**两面固有色同值**
 * ：叶背色差 Unknown 不作 Inferred 立）/ alphaTest 0.5 + alphaToCoverage（SDF
 * 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createPittosporumCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: PittosporumMaterialPresetId =
    preset === 'blossom' || preset === 'variegata' ? preset : 'default';
  const isBlossom = presetId === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? PITTOPORUM_FLOWER_WHITE_COLOR : PITTOPORUM_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 冻结接口单源）
    metalness: 0,
    roughness: 0.45, // 革质光亮档（四源「发亮」——革质光亮带内独立值；花域 0.72 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'high' ? PIT_LEAF_SDF : PIT_LEAF_SDF_SIMPLE; // SDF 两变体（微凹 Mid 即去——亚像素非身份承重）
  const flowerAlpha = level === 'high' ? PIT_FLOWER_ALPHA : PIT_FLOWER_ALPHA_SIMPLE; // 朵级五瓣场只在近景 High
  const margin = presetId === 'variegata' ? PIT_MARGIN_VARIEGATA : '';
  const leafBody = level === 'high'
    ? PIT_LEAF_HEAD + PIT_LEAF_VAR + margin + PIT_LEAF_CLUMP + PIT_LEAF_SHADE + PIT_LEAF_MIDRIB + PIT_LEAF_MUL_HIGH
    : PIT_LEAF_HEAD + PIT_LEAF_VAR + margin + PIT_LEAF_SHADE + PIT_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透光注入；缘带全档保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float pitCardAlpha = 1.0; float pitClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// pittosporum:canopy:blossom —— 双域 v 路由（花簇卡域 v∈[3,5.95] + 叶轮盘卡域 v∈[0,2.97]——冻结 v 契约消费；4–5 月花相花叶同放〔cerasifera 型第六例〕；花簇卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 叶轮盘卡 u = 卡内空间坐标〔014.1 修复轮族契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${PIT_FLOWER_HEAD}${PIT_FLOWER_COLOR}
} else {
${leafBody}
}`
    : /* glsl */ `
// pittosporum:canopy${presetId === 'variegata' ? ':variegata' : ''} —— 叶轮盘卡 only（${presetId === 'variegata' ? 'variegata 银边变体：径向缘白带中档带宽 on 深绿底——同叶轮盘 SDF 色域切换（几何与 default 共享）' : 'default 常绿深绿叶轮盘身份卡——花域分支不编译'}；u = 卡内横向坐标 + v/2.97 归一——冻结 uv 契约消费；hash 源 aLeafRand）
${domainVars}${leafBody}`;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.72; // 花瓣微泽（厚质乳白瓣）
} else {
  roughnessFactor = clamp(0.45 + (pitClumpR - 0.5) * 0.05, 0.05, 1.0); // 叶域：叶团糙度微变（革质光亮——两面同值无两面糙度差）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.72; // 花瓣微泽（Mid/Low 花域）
} else {
  roughnessFactor = 0.45; // Mid/Low 叶域（叶团项随段去——革质光亮底）
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.45 + (pitClumpR - 0.5) * 0.05, 0.05, 1.0); // 叶团糙度微变（革质光亮——两面同值无两面糙度差：叶背色差 Unknown 不立）'
      : ''); // Mid/Low default/variegata：无域覆写项不注入（底参 0.45 即革质光亮档）
  const transl = isBlossom ? PIT_TRANSLUCENCY_BLOSSOM : PIT_TRANSLUCENCY_LEAF;
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default/variegata 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${PIT_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PIT_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花簇横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${PIT_WIND}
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
    if (roughness !== '') {
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
${roughness}`,
      );
    }
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（blossom 花域零透射——域门控）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `pittosporum:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第二例维持**（Step 1 裁定 8——老干谱系
 * Unknown：「平滑低纹理 + 色分置」工程处理，模块头记档）。**枝龄 v 域门控色分置
 * （euonymus 首例法第二消费者）**：v∈[6.0,6.5) 老干灰褐 0x7a7264 ↔ v∈[6.5,7.0)
 * 小枝褐 0x8a6a4c（「嫩枝被褐色柔毛」双志书褐端读向——**config 单源 profile
 * stemMaterial**；3a 枝龄映射 v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱
 * 暗化（High 低调弱档）。**零皮孔横纹剥落语**（嫩枝皮孔双志书 = 3a 几何微起伏
 * 位记档——皮不立号语义下不进色字段）；苔藓/地衣不做。level 分档（缺省
 * 'high'）：Mid 去基部暗化（枝龄分置保留——中距身份）；Low 色调均值化 + 枝龄
 * 分置保留（远距剪影项），零噪声采样。风动 = 整丛缓摆与卡同公式同相位
 * （aBend 恒 0 快颤层天然不作用）。**枝干不随 preset（三卡同渲枝干——几何级
 * 分源归 3a，皮面跨卡恒等）**；无 roughness 注入（谱系 Unknown 无微泽直句不立
 * 光泽档主张）。
 * 底参：oldStem 灰褐 #7a7264（记账位——GLSL 域内枝龄分置绝对赋色；profile 单
 * 源）/ m 0 / r 0.66 平滑基底 / FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createPittosporumBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: PITTOPORUM_OLD_STEM_COLOR, // 老干灰褐（记账位——GLSL 枝龄分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.66, // 平滑基底（老干谱系 Unknown 工程档——无光泽直句不立光泽档主张）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? PIT_BARK_AGE + PIT_BARK_MUL_LOW // Low：零噪声采样（枝龄分置保留）
    : level === 'mid'
      ? PIT_BARK_TONE + PIT_BARK_AGE + PIT_BARK_MUL_MID
      : PIT_BARK_TONE + PIT_BARK_AGE + PIT_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PIT_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${PIT_WIND}`,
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
  material.customProgramCacheKey = () => `pittosporum:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：pitDepthAlpha 三路域路由
 * （**v < 3.0 叶轮盘 SDF〔档内同步：High = 微凹版 / Mid·Low = 简版〕/ v∈[3.0,
 * 6.0) 花簇 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+ alphaTest
 * 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入（inline sin-hash
 * ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标重建与表面同式同名
 * （vTreePos = position〔depth 无风动〕/ vCardNrm = 原始 normal——Color/Depth
 * 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001) mix 实心 + v≥6.0 域守卫
 * （platanus 恒等 attribute 实心守卫先例）。**不随 preset 分叉**（三卡共享深度
 * 链——default/variegata 几何下花簇分支 = 无害死码；Runtime 跨卡共享一份，koe
 * 「深度色无关」先例同款）。风动位移不进 depth pass（静态影取舍，沿先例）；
 * 影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡两面皆可投影）；
 * alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createPittosporumCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'high' ? PIT_LEAF_SDF : PIT_LEAF_SDF_SIMPLE; // 档内与表面一致（微凹 High / 简版 Mid·Low）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花簇 SDF 单一来源前提）`,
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
${PIT_FLOWER_STRAND}
${PIT_FLOWER_ALPHA_SIMPLE}
${PIT_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = pitDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 叶轮盘 SDF / v∈[3,6) 花簇 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `pittosporum:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface PittosporumMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildPittosporumMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 三路由（default/blossom/variegata——叶轮盘 SDF 结构同源，域路由/色域
 * 切换）；bark 无 preset 参（枝干不随卡——三卡同渲枝干，几何级分源归 3a）；
 * canopyDepth 不随 preset 分叉（三卡共享深度链——default/variegata 几何下花簇
 * 分支 = 无害死码）。每次调用三件全部 new（D17 所有权随调用移交，禁止模块级共
 * 享对象——缓存 dispose 语义）；level 缺省 'high'。
 */
export function buildPittosporumMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): PittosporumMaterialsBundle {
  return {
    bark: createPittosporumBarkMaterial(level),
    canopy: createPittosporumCanopyMaterial(level, preset),
    canopyDepth: createPittosporumCanopyDepthMaterial(level),
  };
}
