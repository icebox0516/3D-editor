/**
 * runtime/procedural/tree/iris/irisMaterials —— 鸢尾
 * （*Iris tectorum* Maxim.，鸢尾科 Iridaceae 鸢尾属，asset_herb_iris）
 * 剑叶 fan 叶卡 / 葶系统卡（茎生叶+苞片共域）/ 葶顶朵级垂瓣旗瓣花卡 / 葶管 /
 * 冠卡影深度材质（T015.1 Step 3b，**草本族首成员材质实例·观花子域跨族第九例
 * + 鸢尾属首例 + 花型谱系第十一式〔垂瓣/旗瓣双层异姿态——瓣基数 3 族内首例
 * + 双层错相位 60° 互生轮〕**：**宽剑形纺锤包络**（中部略宽 pw 0.94–1.04
 * 峰中带 + 基部鞘状 floor 0.62 + 渐尖-短渐尖 1.20–1.44 + **全缘零齿载波
 * absence 锁**〔种级无明写三源构成记档——pittosporum 锁谱草本谱续〕）+
 * **平行纵脉弱表达 ∥ 记档**（「数条不明显的纵脉」——Nv 8–12 亚像素弱档
 * cos 载波 ×0.025）+ 黄绿主调〔族内最黄端——R−B = 50〕+ **葶系统卡统一剑叶
 * 语言 + 苞绿基色 + 膜质缘带域级弱层**（3a 共域冻结的材质侧落位——见合并
 * 对账记档②）+ **朵级真比例第七例·垂瓣/旗瓣双层异姿态花卡〔第十一式〕**
 * + **014.10R 两公共修强制消费**（单朵卡心锚定 + 花域 fat 对称阈补偿；白瓣
 * 短波吸收不适用——蓝紫 albedo 结构性免疫记档）+ 风动草本参数档（薄叶大
 * 摆幅——aSeed/aBend 契约字段零改动）。
 *
 * 【裁定 4 专属位——垂瓣/旗瓣双层异姿态 SDF 表达路径裁定（本 Step 实现裁定，
 *   记档）】**选定 = 双层复合场路径**（两层独立完整瓣场函数复合——各自相位/
 *   半径/瓣形指数/色，alpha = max 联合，色层按内层覆盖优先级混合），**非卡内
 *   径向域分化**（单一场按半径带分区）。理由三条：①**结构保真**——旗瓣
 *   4.5–5cm 与垂瓣 5–6cm 近等长（真实比例 0.78–0.92 非向心缩小环），径向带
 *   分化会把内轮表达成垂瓣的缩小同心环，误表达「互生双层」的角向错位结构
 *   （3+3 双层 = 两轮各 3 瓣错相位 60°——standards 峰对 falls 谷）；②**先例
 *   谱系**——persica 重瓣三层（外轮五瓣场+内轮填充层）/ rosa 半重瓣两层
 *   （外轮+内轮错半相位 π/5）均为独立场复合非域分化，本例为该谱系第三消费
 *   者（差分 = 瓣基数 3 首例 + 双层同基数 + 异姿态项）；③**异姿态编码位**——
 *   姿态差（垂瓣反折下垂 vs 旗瓣平展）编入**场半径的方向偏置项**（r_eff =
 *   Rb·(1+k·dirBias·pet³)：垂瓣下垂向伸长 +10% / 旗瓣上位微伸 +5%），比域
 *   分区更连续（瓣峰间渐变无拼缝）且纯 ALU 免 atan。第三层花柱瓣化 =
 *   **色层位非 alpha 位**（Rb_style 0.28–0.31 < Rb_fall 同轴内域——花柱拱
 *   罩覆盖垂瓣爪区，联合 alpha 不变；nerium 副花冠「色层不影响 alpha」族判例
 *   同位）。
 *
 * 职责：复制 nerium（**最近成员先例**：onBeforeCompile 注入工厂全套纪律 /
 *   014.10R 修实现文本 / 深度域路由守卫架构 / GLSL 真实编译纪律〔本步以
 *   tsc + 单元绿 + GLSL 静态守卫收口，活体 console 验证归 3c 合并后——两段
 *   验证法〕）/ gardenia（**单朵卡心锚定修首验宿主**——Site vec4 卡心锚
 *   逐字结构 + fat 对称阈补偿第三层 hook）/ rosa（双层瓣场复合结构——错
 *   相位双层先例）/ persica（多层瓣场谱系）/ pittosporum（缘带位 + 三域卡
 *   组 v 域先例——本例消费 3a 四域扩展）/ syringa（窄披针长纵叶邻档参照）
 *   先例已验收的配方方法，物种配方按鸢尾自己的 Reference Spec
 *   docs/research/iris-reference.md **@1.0** 换装（开工前已校验任务书锚点
 *   @1.0 = 当前 Spec 1.0 一致；生产一律以「消费摘要」区为准）。
 *
 * 【与几何侧（3a）的冻结接口——**irisGeometry 已并行落地，本文件按冻结名
 *   单源 import 即时消费，合并对账见模块尾「合并对账记档」**】
 *   - 四工厂签名（3a 入口 import 消费）：createIrisCanopyMaterial(level,
 *     preset) / createIrisScapeMaterial(level) / createIrisCanopyDepthMaterial
 *     (level) => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildIrisMaterials(level, preset) → { scape; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **IRIS_CARD_V_DOMAINS（3a 四域卡组冻结导出——本文件 import 消费）**：
 *     fanLeaf [0.0, 2.97] ∥ scapeCard [3.0, 5.95]（**茎生叶+苞片共用**）∥
 *     tube [6.0, 6.97]（shared barkEmit 皮域原生同址——D49 #4）∥ flower
 *     [7.0, 9.95]——**路由阈值 3.0/6.0/7.0**（v < 3 ⇔ fan 叶 / 3≤v<6 ⇔
 *     葶系统卡 / 6≤v<7 ⇔ 葶管实心 / v≥7 ⇔ 花卡）；[2.97,3.0) ∪ [5.95,6.0)
 *     ∪ [6.97,7.0) ∪ [9.95,∞ 安全带（几何不产出）。
 *   - **IRIS_FLOWER_CARD_W_MID（花卡宽单源——3a 几何导出 0.12）**：花径主锚
 *     0.10m + 0.02m billboard 余量（朵级真比例近 1:1 + 垂瓣尖 −5cm/旗瓣顶
 *     +4.5cm ⊂ ±6cm 卡半幅）；本文件 import 再导出禁双写。
 *   - preset 双卡路由（卡内容分源——几何分源归 3a；IRIS_CARD_PRESETS 两卡）：
 *     缺省/'default'/未知 id → default **盛花身份卡**（观花子域卡序反转惯例
 *     跨族第七例——散布恒 default 即盛花；**三卡域全配方**：fan 叶卡〔与
 *     foliage 逐字同源——叶色两卡同源〕+ 葶系统卡 + 朵级花卡）；'foliage'
 *     → 纯叶丛簇态（**fan 叶域 only 配方——葶系统全链路由结构性关闭由几何
 *     保证，材质键控兜底**：v≥3.0 分支全部不编译）。
 *   - **卡 uv 契约（3a 冻结——卡种分立，族级勿混用）**：fan 叶卡/葶系统卡 =
 *     **u 卡内横向空间坐标 [0,1]**（014.1 修复轮族规范：SDF 消费 s = u−0.5
 *     卡心居中，非周期图案禁相位式误用/禁世界投影）；花卡 = **u = 卡心横向
 *     锚 s_c**（014.10R Step 2 花木族语义〔观花族铺开第七资产〕：s_c =
 *     dot(卡心, 右手基宽轴)/W_MID〔3a emitCardSpatial uPhase=true——kind
 *     === 'flower' 判别，与 aLeafRand 同值双消费——signed 实数〕+ 方案 A
 *     横向重建 s = dot(风前 position, normalize(cross(UP, 卡法线)))/W_MID ⇒
 *     卡心处 s = s_c 精确——单朵卡心锚定，gardenia/nerium 逐字结构）；葶管
 *     = 实心组（rand 恒 0 守卫）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声/丛内自遮蔽/花卡
 *     横向重建消费面）全卡声明；vCardNrm（原始 normal——花卡横向重建专用，
 *     仅 default 编译）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 几何零
 *     提供恒 0 缺省安全；**fan 叶卡 aBend 契约实值高值域**〔叶自基部铰接
 *     摆动读向——3a swordCardOf 卡基 0 → 尖权重〕；葶管 aBend/aLeafRand
 *     恒 0）。
 *   - 色锚单源（冻结——一律 import IRIS_PRESET_COLOR_ANCHORS，禁手写十六
 *     进制禁双写；profile Step 2 已交付十键冻结表）：材质侧八消费键 = 花五键
 *     （flowerViolet 垂瓣蓝紫主调 0x8679c4 / flowerDeep 深端 0x564a8c〔旗瓣
 *     深端+垂瓣斑驳双消费〕/ crestWhite 白冠饰 0xf4f1ea / styleBlue 花柱淡蓝
 *     0xa9b4d9 / antherYellow 黄药 0xe8c63c）+ 叶黄绿 leaf 0x7a9a48（族内
 *     最黄端——R−B = 50）+ 葶绿 scape 0x6e9450（葶管基色）+ 苞绿 bract
 *     0x83a455（葶系统卡基色——合并对账记档②）；crownBlossom/crownFoliage
 *     两键 = 3c CROWN_PRESETS 双行消费面（**本文件 GLSL 零消费不导入**——
 *     材质/冠色分面纪律）。
 *
 * 【剑叶 SDF——宽剑形纺锤包络（fan 叶卡 + 葶系统卡〔茎生叶/苞片〕共用语言；
 *   1 卡 = 1 叶/1 鞘真比例——fan 即结构，无节点列无位点阵，卡内横向域全
 *   ALU 零噪声）】结构 = 单叶纺锤包络（卡内 lv ∈ [0,1] 基 0 → 尖 1）+ 四差
 *   分位：
 *   ① **中部略宽纺锤**（「中部略宽」FRPS——包络指数峰 pw 0.94–1.04：sin
 *      包络峰位中带 = 纺锤状加宽轮廓读向；vs nerium 披针中下峰 0.80–1.00
 *      的中带化改写）；
 *   ② **基部鞘状过渡**（「基部鞘状」[1][3]——鞘基 floor 0.62·hwMax ×
 *      [0.03, 0.17] lv 带并集：叶基宽幅抱合读向，包络 sin 尖灭由 floor 承
 *      接——vs nerium 楔形基 0.68–0.56 的反向〔收窄 ↔ 保持宽〕谱系差分）；
 *   ③ **顶端渐尖或短渐尖**（[1][3]——apex 1.20–1.44：gardenia 长渐尖
 *      1.30–1.48 与 nerium 急尖 1.16–1.36 谱带交叠中段）；
 *   ④ **全缘零齿载波（absence 锁）**（种级无「全缘」明写〔志书叶形句无
 *      缘齿词 + 属级套迭语境 + FOC broadly sword-shaped 三源构成记档——
 *      pittosporum 锁谱草本谱续〕；alpha 零齿载波，测试锁 absence）。
 *   平行纵脉弱表达（「数条不明显的纵脉」[1] + ribbed [5]——「不明显」直句
 *   ⇒ **亚像素弱档**：cos 载波 Nv 8–12 × 幅值 0.025 × 叶内域门控，High
 *   only + 记档〔「数条」≈8–12 条代表非逐脉复刻——camellia 细锯齿统计代表
 *   档同型〕）。aspect 12.5–15.0 剑形纵长主形由 3a 卡幅物理比承载（SDF 在
 *   卡 uv 域工作——fan 卡 hw 0.40–0.46 卡半宽，真叶宽 2–3cm 直配卡宽；葶系
 *   统卡同 hw 带〔茎生叶 0.55 缩尺与苞片 2–2.5cm 宽的物理比均归 3a 卡幅〕）。
 *   逐卡变奏 hash = aLeafRand（hw/pw/eb/apex 四参抖动 + 色层 hue/luma）。
 *   坡宽 0.022（小卡 AA 档——gardenia 同值）。光滑表面（无毛被 [1][3]+Smooth
 *   [5]——roughness 0.46 光滑微泽；**两面无二面色差**〔志书无二面色句记档
 *   ——absence 测试锁；背面仅糙度 +0.04 物理面处理〕）。
 *
 * 【葶系统卡配方——茎生叶/苞片共域统一（3a 冻结接口的材质侧落位，合并对账
 *   记档②）】3a 将茎生叶与苞片**共用 scapeCard 域 [3.0, 5.95] 发射**（v 域
 *   无卡种子域、无 kind attribute 通道——组级门控「材质域经 v 域组门控」简
 *   报原句的接口事实）⇒ 材质侧统一配方：**剑叶 SDF 语言**（苞片 = 「绿剑状
 *   鞘」FRPS 直读——纺锤/鞘基/渐尖形位对茎生叶与苞片共同成立；茎生叶小型
 *   剑叶同语言）+ **苞绿基色 bract 0x83a455**（多数卡〔苞 12 > 茎生叶 6/丛
 *   簇〕+ 葶顶结构卡视觉焦点位 + 苞绿 = 叶锚提亮一档的黄绿同调〔茎生叶原
 *   期望 scape 绿 0x6e9450——两绿同谱亮度差 ~15%，共域不可分下取身份位
 *   高者记档〕）+ **膜质缘带域级弱层**（「边缘膜质，色淡」FRPS——缘带 lw
 *   0.78–0.96 提亮 ×(1.22, 1.20, 1.10)·幅值 0.5 减半档：苞片身份近景读向
 *   的**域级统计承载**〔茎生叶同染弱缘带——草质鞘缘读向对茎生叶不误身〕，
 *   High only；pittosporum revolute 缘带同位反向处理〔压暗 ↔ 提亮〕）。
 *
 * 【朵级花卡 SDF——花型谱系第十一式：垂瓣/旗瓣双层异姿态 + 花柱瓣化第三层
 *   （花路径纯 ALU 零噪声零 atan——014.10R 守卫全套）】1 卡 = 1 朵，朵级真
 *   比例花径 0.1m（camellia 6–10cm 同档上端；真比例链第七例·草本首例；卡
 *   宽 0.12 = 花径主锚 0.10 + 0.02 余量——3a 冻结）。结构 = 单朵卡心锚定
 *   Site（014.10R——gardenia 逐字结构）+ 双层复合场（裁定 4 路径）+ 第三层
 *   色层位：
 *   ① **外轮垂瓣 3 反折下垂**：Re(z³) 正确链（z→z²→z³ = z²·z——**瓣基数
 *      3 族内首例**）峰位锚定向下（基相位 −π/2 + 朵级微旋 ±0.24 rad——
 *      姿态锚定下小抖动**禁全周随机**）+ **宽卵-圆形瓣 pow0.60**（「圆形
 *      或宽卵形」[1][3]——族瓣形指数最宽端）+ Rb 0.41–0.45（尖达 4.6–5.1cm
 *      ⊂「长5-6厘米」带下中位——droop 后 ≤0.462 ⊂ 卡半幅 0.5）+ **下垂向
 *      伸长偏置 +10%**（反折下垂姿态项——r_eff 方向偏置）+ **爪环 kf
 *      0.26–0.32**（「爪部狭楔形」——瓣基连合域）+ **顶端微凹 retuse**
 *      （「顶端微凹」[1][3]——pet⁹ × r∈[0.88,0.96] 减边 0.045 弱档，High
 *      alpha 位）+ **中脉白鸡冠冠饰线**（「中脉上有不规则的鸡冠状附属物，
 *      成不整齐的繸状裂」[1] = white irregularly toothed crest [3] 三源——
 *      pet⁶ 中脉窄门 × 径带 [0.08, 0.60] × **锯齿波外缘** sin(r·88) 摆动
 *      = 繸状裂读向；crestWhite 色层位）+ **冠饰周围深斑驳**（FOC "mottled
 *      darker around crest" [3]——ALU 分层 sin 斑驳纹 × pet 环带门 × 径带
 *      [0.04, 0.55]，flowerDeep 色层位）；
 *   ② **内轮旗瓣 3 直立-盛开平展**：同 z³ 链独立旋转 **+60° 错相位**（3+3
 *      互生轮——standards 峰对 falls 谷；rosa 错半相位 π/5 先例的同基数双
 *      层版）+ 峰位锚定向上 + **椭圆瓣 pow1.12**（「椭圆形」[1][3]——窄于
 *      垂瓣的瓣形指数）+ Rb 0.36–0.40（**恒短于垂瓣**〔RbS 上界 < RbF 下界
 *      ——「显著短于垂瓣」结构性保证〕；尖达 3.9–4.4cm ⊂「长4.5-5厘米」
 *      带下中位）+ 上位微伸偏置 +5%（平展姿态项）+ 爪环 0.20–0.25（「爪部
 *      突然变细」）+ 色 = **flowerDeep 深蓝紫端**（「旗瓣深蓝紫」P2 承重
 *      ——旗瓣深于垂瓣主面的双层深浅双谱）；
 *   ③ **花柱瓣化 3 淡蓝第三层**（「花柱分枝扁平，淡蓝色」[1] = "Style
 *      branches pale bluish violet" [3]——鸢尾科假花柱近景第三层）：同
 *      垂瓣轴（花柱分枝逐一对位垂瓣上方——拱罩语义）舌形 pow1.35 × Rb
 *      0.28–0.31（「长约3.5厘米」/卡宽 0.12 折算）× 上拱偏置 +6%——**色层
 *      位非 alpha 位**（内域覆盖垂瓣爪区，nerium 副花冠「色层不影响 alpha」
 *      族判例同位）；
 *   ④ **黄药点**（「花药鲜黄色」[1][3]——藏于花柱拱下：pet⁷ × r ∈ [0.10,
 *      0.19]·Rb × 点载波，**蕊位亚像素档弱表达**〔mume 纪律谱——SDF 域
 *      存在性 + 材质测试锁，可见性不承诺〕；花丝白/花被管/子房 @卡级亚像素
 *      记档不建模）；
 *   ⑤ **同花深浅双谱**（P2 承重「垂瓣淡紫蓝带深紫脉纹 + 旗瓣深蓝紫」——
 *      朵级 var 谱位：垂瓣面 mix(flowerViolet, flowerDeep, 0.10–0.32 统计
 *      变奏）+ 旗瓣面 flowerDeep 定深端〔微 luma 变奏〕）。
 *   Mid/Low 花域 SIMPLE（盘级 Rb·0.88 + 蓝紫主调谱位统计——远读花色身份
 *   主承载；垂瓣/旗瓣/花柱/冠饰近景子域随档去〔族判例〕；Low default 花面
 *   壳卡同 v 域消费——3a 壳卡判例）。
 *
 * 【花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——
 *   gardenia/nerium 实现逐字复制；朵级真比例花卡适用面）】A2C 分支花域域
 *   限定（**域门 step(7.0, vUv.y)——本资产花域冻结 v 契约**）：`w'=
 *   min(fwidth,1)、α_out = smoothstep(αTest−0.5w', αTest+0.5w', α)` 对称
 *   窗 + 窗宽钳 1——平区恒满覆盖/边缘恒半覆盖/AA 带屏宽 ≤1px；非花域保持
 *   r0.186 原式逐位。注入方式 = applyTreeFadeDither 之后第三层 hook 包装
 *   （fade append-only 先行保留 include 行，本层随后替换）。**default 三档
 *   专属**（foliage 花域分支不编译不注入；葶管无 alphaTest；深度材质走
 *   #else 硬阈零涉）。缓存键追加 '+fat'。**白瓣短波吸收修不适用记档**
 *   （gardenia 白系专属修——本资产蓝紫 albedo 主谱对 day 预设 IBL 蓝谱
 *   结构性免疫，零复制零代码，测试锁 absence〔无 warm 衰减 vec3(1.8, 0.7,
 *   0.16)〕）。
 *
 * 【风动两层——草本参数档（裁定 6；aSeed/aBend 契约字段零改动）】整丛缓摆
 *   ~1.60Hz / 顶梢 ~2.0cm（**草本档**：摆幅 **0.020**——绝对值随体量缩
 *   〔vs 灌木 0.024/2.8m〕而**相对摆幅 5.1% 显著放大**〔vs 灌木 0.86%〕=
 *   「草薄叶无木质刚度」的档位语义；频率 **1.60**——草本轻质量高频率档
 *   〔vs 灌木 1.30〕）+ 卡级快颤三档域路由（uv.y 阈值 3.0/7.0——冻结 v
 *   契约消费）：**fan 叶卡 = 大摆幅档 7–11 rad/s × ≤26mm**（薄叶大摆幅
 *   ——叶自基部铰接摆动读向，aBend 高值域契约实值〔3a 冻结〕；相对幅 ~8.7%
 *   vs 族叶卡档 ~1–2% 的草本放大）∥ **葶系统卡 = 挺直微摆档 6–9 rad/s ×
 *   ≤10mm**（草质鞘卡贴葶随动）∥ **花卡 = 高频低幅档 13–19 rad/s ×
 *   ≤4.5mm**（10cm 大花薄瓣轻质——rosa/杜鹃纸质瓣档邻位）；葶管域 [6,7)
 *   落葶系统卡档但 aBend 恒 0 恒静（葶挺直微摆由整丛缓摆承载）。aSeed 个体
 *   相位，hash 常数 103.719/71.843（与先例相位流去相关）。**树高锚 0.39m
 *   同源**（×2.5641——profile slot-0 heightDomain [0.35, 0.08] 域中值直读
 *   〔0.35–0.43m 涌现带中位——草本锚同步，无独立锚值；3c Stage 实测后偏差
 *   >2% 归校准轮同步回调〔回调位 = IRI_WIND position.y 行 + 丛内自遮蔽冠基
 *   行〕；摆幅/频率为绝对物理量不随锚联动）。风动三档两卡同源不动（档间/
 *   卡间风相位一致 = 身份一致）。
 *
 * 【IRI_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡多数档常数转录：fan 叶卡 35 ⊂ 卡面 71 多数档）】
 *   ① 树高锚 0.39 m（倒数 2.5641——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.020（草本档——相对摆幅放大语义）；③ 缓摆频率 1.60 Hz 级；④ 整丛相位
 *   hash 常数 103.719（偏移 4.7）；⑤ 快颤相位 hash 常数 71.843（偏移 6.3）；
 *   ⑥ fan 叶卡幅值 0.026（≤26mm 大摆幅档）；⑦ 葶系统卡幅值 0.010（≤10mm
 *   挺直微摆）；⑧ 花卡幅值 0.0045（≤4.5mm 高频低幅）；⑨ 频率带 fan 7.0+
 *   4.0（7–11）/ 葶卡 6.0+3.0（6–9）/ 花卡 13.0+6.0（13–19 rad/s）；⑩ 风标
 *   (0.894, 0.447) + 下垂分量 0.15 + 法线扑 0.9。
 *
 * 【葶管材质（皮语言组不设——器官账目判定：草本无皮；葶面即材质色）】
 *   scape 绿 0x6e9450 光滑单色（「花茎光滑」[1]——无枝龄门控〔vs nerium
 *   枝龄两段式：葶为当季单轴无老化段语义〕）+ 平滑微变 ±4%（High/Mid）+
 *   基部微暗（High——0.04–0.16m 近丛带 ×0.90 低调弱档）。roughness 0.55
 *   光滑端。FrontSide 闭合实体。风动 = 整丛缓摆与卡同公式同相位（aBend 恒
 *   0 快颤层天然不作用）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 双层复合场全形（卡心锚定 + 双 z³ 链 +
 *     异姿态偏置 + retuse + 冠饰 + 斑驳 + 花柱层 + 药点 + 双谱）/ Mid·Low
 *     花域 SIMPLE（盘级 + 谱位统计）；fan 叶域三档同体 SDF（全缘 ⇒ 无 alpha
 *     档差）+ 色层档差（High = 叶团 + 纵脉 / Mid·Low 去〔透射 High/Mid
 *     保留〕/ Low = 去透射片元零噪声）；葶系统卡 High = 膜质缘带弱层 /
 *     Mid·Low 平色。'+fat' 补偿三档追加（Mid/Low 花域 SIMPLE 同 0.03 坡宽
 *     同侵蚀——gardenia/nerium 同判全注入）。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     葶系统/花域分支不编译。
 *   - scape：High = 平滑微变 + 基部微暗；Mid = 平滑微变；Low = 色调均值化
 *     零噪声采样。
 *   - depth：叶 SDF 单变体三档同体（fan+葶系统卡同函数域内归一）+ 花卡
 *     SIMPLE 三档同体 + 葶管实心（不随 preset 分叉——两卡共享深度链，
 *     foliage 几何下葶系统/花域分支 = 无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'iris:canopy'[:level][:preset]（default 三档
 *     × '+dither+fat' / foliage 三键 × '+dither'）+ 'iris:scape'[:level]
 *     +dither + depth 3 键裸 = 12 键全异。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶/葶系统卡路径 = 剑叶 SDF
 *     （包络 pow×3 + floor ≈ 4.5×）+ 色合成（变奏/shade/纵脉/缘带 ≈ 2×）+
 *     叶团 1× vnoise 3× ≈ **9.5×**；花路径 = Site ≈ 1× + 双 z³ 链（4 复乘
 *     ≈ 2×）+ 姿态偏置/罩链 ≈ 2.5× + 色合成（冠饰/斑驳/柱/药 ≈ 1.5×）≈
 *     **7×** → 取 **9.5×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 剑叶 SDF + 花盘级 纯 ALU ≈ **6.5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（剑叶纺锤包络无角向场 + 花卡双 z³ 复数幂免 atan）。
 *
 * 【镜像偏离记档（vs nerium/gardenia/rosa/pittosporum 复制源——简报明示
 *   项，非契约破例）】
 *   ① vs nerium（最近成员主源）：**单叶卡 vs 节列卡**（1 卡 = 1 叶真比例
 *     ——无节点 lattice/无在场 roll/无轴带；卡内 lv 直接归一 vs 节列平移
 *     不变场）；**四域 vs 三域**（+葶系统卡域 +葶管域——pittosporum 三域
 *     卡组的草本扩展；**管域 [6,7) 居花域 [7,9.95] 前**——barkEmit 皮域
 *     原生同址 D49 #4）；**快颤三档 vs 两档**（fan 大摆幅草本档新增——薄
 *     叶大摆幅语义位）；**无枝龄门控**（葶单轴无老化段——皮语言组不设的
 *     材质侧落位）；花型差分（双层 z³ vs 单层 z⁵ 漏斗）。
 *   ② vs gardenia（014.10R 宿主）：Site 卡心锚逐字结构 + fat 补偿逐字消费
 *     + 深度链 abs 守卫同款；白瓣短波吸收零复制（蓝紫主谱 vs 白主谱——
 *     结构性免疫差异）。
 *   ③ vs rosa（双层瓣场源）：**同基数双层 + 姿态偏置项**（vs 错半相位同形
 *     双层——rosa 两层同姿态同半径谱，本例双层异姿态〔下垂/平展方向偏置〕
 *     + 异瓣形指数〔宽卵/椭圆〕+ 异半径〔恒短于〕三层差分）。
 *   ④ vs pittosporum（缘带位 + 三域卡组源）：膜质缘带**提亮** vs revolute
 *     缘带压暗（同位反向处理）；三域 → 四域。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 剑叶 aspect 12.5–15 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect
 *      通道，族先例同判）；
 *   ② **茎生叶/苞片卡种不可分**（3a 共域冻结——茎生叶 scape 绿期望降级
 *      为苞绿基色 + 弱缘带统计承载；若族内第二例需要卡种区分，候选 = v
 *      子域拆分或 kind attribute 通道，归 3a 契约演化）；
 *   ③ 垂瓣爪部深紫脉纹（P2 承重）@消费距离亚像素——爪环深色域由斑驳层
 *      邻接承载，独立脉纹场不建（mume 亚像素纪律谱）；
 *   ④ 花被管喇叭口/子房/花丝白 @卡级亚像素记档不建模（irisShapeProfile
 *      Unknown 节同判）；
 *   ⑤ 冠饰繸状裂逐裂片不复刻（锯齿波统计形——「不整齐」直句的统计代表，
 *      camellia 细锯齿档同型）；
 *   ⑥ fan 叶背二面色差 absence（志书无句——两面无毛属级惯例 + 黄绿单色
 *      直句；背面糙度 +0.04 为物理面处理非色差）；
 *   ⑦ 白花 f. alba 域外（裁定 8 承载机制否决——归族门变体线）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**3a irisGeometry 已并行
 *   落地，本会话直接收口**）】
 *   ① **IRIS_CARD_V_DOMAINS〔已对账〕**：3a 四域 = fanLeaf [0,2.97] /
 *      scapeCard [3.0,5.95]〔茎生叶+苞片共用〕/ tube [6.0,6.97]〔barkEmit
 *      皮域原生同址〕/ flower [7.0,9.95]——本文件 import 消费 ✓ 路由阈值
 *      3.0/6.0/7.0 逐位一致（**与派遣简报预告占位〔cauline/bract 子域 +
 *      花域在管前〕不同——以 3a 冻结为准，材质侧裁定见记档②〕）；
 *   ② **茎生叶/苞片共域合并裁定**：3a 将两卡种共用 scapeCard 域发射（无
 *      子域无 kind 通道）⇒ 材质侧统一剑叶 SDF + 苞绿基色 + 膜质缘带域级
 *      弱层（简报原期望 = 茎生叶 scape 绿 + 苞片专属鞘 SDF——共域不可分下
 *      的折衷实现，记档归合并对账裁定）；
 *   ③ **IRIS_FLOWER_CARD_W_MID〔已对账〕**：3a = 花径主锚 0.10 + 0.02
 *      billboard 余量 = **0.12** ✓ import 再导出禁双写（占位预告 0.105
 *      作废——以 3a 冻结 0.12 为准；SDF 半径域按 0.12 重标定：RbF 0.41–
 *      0.45 ⊂ 卡半幅 0.5 含 droop 余量）；
 *   ④ 卡种 u 语义：fan/葶系统卡 uPhase=false（卡内横向坐标）/ 花卡
 *      uPhase=true（卡心横向锚 s_c = dot(卡心, 右手基宽轴)/W_MID——kind
 *      === 'flower' 判别）+ aLeafRand 同值双消费 ✓ 与材质实现逐位对齐；
 *   ⑤ 花卡朝向：外向仰面（3a swordCardOf 花位派生——方案 A cross(UP,
 *      法线) 非共线前提结构性成立 ✓）；
 *   ⑥ fan 叶卡 aBend 卡基 0 → 尖权重高值域 ✓（3a swordCardOf bend 契约）；
 *      葶管 aBend/aLeafRand 恒 0 ✓（emitBarkDomainTube 皮路不写 rand）。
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
 *   default=盛花蓝紫混相 / foliage=叶黄绿）与 meta swatch（3a）消费
 *   IRIS_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚直读
 *   profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { IRIS_CARD_V_DOMAINS, IRIS_FLOWER_CARD_W_MID } from './irisGeometry'; // 冻结接口（3a 并行已落地——import 单源消费，合并对账见模块尾记档）
import {
  IRIS_PRESET_COLOR_ANCHORS,
  IRIS_SLOT0_PROFILE,
} from './irisShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`iris 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（irisGeometry 单源 import 派生——DAG 上游 = 3a 冻结导出）────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * irisGeometry = 花径主锚 0.10 + 0.02 billboard 余量 = **0.12**——朵级真比例
 * 第七例：垂瓣尖 −5cm/旗瓣顶 +4.5cm ⊂ ±6cm 卡半幅；合并对账记档③已收口）。
 * 本文件零本地数值零双写——测试锁 import 恒等 + 物理映射带。
 */
export { IRIS_FLOWER_CARD_W_MID };

/** 四域卡组 v 域（3a 冻结导出再导出——测试锁恒等） */
export { IRIS_CARD_V_DOMAINS };
export type { IrisCardVDomains } from './irisGeometry';

/** 路由阈值：fan 叶卡 → 葶系统卡（茎生叶+苞片共域起点） */
const V_LEAF_SCAPE = IRIS_CARD_V_DOMAINS.scapeCard.vBase; // 3.0
/** 路由阈值：葶系统卡 → 葶管（实心域起点——barkEmit 皮域原生同址） */
const V_SCAPE_TUBE = IRIS_CARD_V_DOMAINS.tube.vBase; // 6.0
/** 路由阈值：葶管 → 花卡（朵级花域起点） */
const V_TUBE_FLOWER = IRIS_CARD_V_DOMAINS.flower.vBase; // 7.0

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = IRIS_CARD_V_DOMAINS.fanLeaf.vTip - IRIS_CARD_V_DOMAINS.fanLeaf.vBase; // 2.97
/** 葶系统卡域基位与跨度（茎生叶+苞片共用） */
const SCAPE_CARD_BASE = IRIS_CARD_V_DOMAINS.scapeCard.vBase; // 3.0
const SCAPE_CARD_SPAN = IRIS_CARD_V_DOMAINS.scapeCard.vTip - IRIS_CARD_V_DOMAINS.scapeCard.vBase; // 2.95
/** 花卡 v 域基位/上界/跨度（Site 纵向锚派生） */
const FLOWER_BASE = IRIS_CARD_V_DOMAINS.flower.vBase; // 7.0
const FLOWER_TIP = IRIS_CARD_V_DOMAINS.flower.vTip; // 9.95
const FLOWER_SPAN = FLOWER_TIP - FLOWER_BASE; // 2.95

/**
 * 花卡 v 域卡心（014.10R Step 2 单朵卡心锚定——gardenia/nerium 逐字结构）：
 * (7.0 + 9.95) / 2 = 8.475——朵位锚定卡 uv 中心的纵向锚（v 域数值不动——
 * 域路由判定 v ≥ 7.0 依赖）。
 */
const IRIS_FLOWER_V_CENTER = (FLOWER_BASE + FLOWER_TIP) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位——gardenia/nerium 同型）：名义
 *  1/2.95 ≈ 0.33898（v 跨度 2.95 ↔ 名义卡长 1×W_MID；逐卡 ±公差记档口径） */
const IRIS_FLOWER_V_TO_S = 1 / FLOWER_SPAN;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.39m** 同源直读（[0.35, 0.08] → 0.39——草本锚同步；锚同步轮直读
 * 涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调）。
 */
const IRIS_TREE_HEIGHT = IRIS_SLOT0_PROFILE.heightDomain[0] + IRIS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——IRIS_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = irisShapeProfile 冻结表——十键中八键材质侧
//    消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──────────────

export { IRIS_PRESET_COLOR_ANCHORS };
export type { IrisPresetColorAnchors } from './irisShapeProfile';

/** fan 叶卡基色：黄绿 #7a9a48（leaf——default/foliage 两卡同源；「叶基生，黄绿色」FRPS——G−R = 32 绿主相 + R−B = 50 黄绿尾〔族内既有叶绿全列最黄端〕） */
export const IRIS_LEAF_CARD_COLOR = IRIS_PRESET_COLOR_ANCHORS.leaf;
/** 垂瓣蓝紫主调 #8679c4（flowerViolet——「花蓝紫色」FRPS 双志书 + NC State + P2 承重；B−R = 62 蓝紫主相——花色主锚） */
export const IRIS_FLOWER_VIOLET_COLOR = IRIS_PRESET_COLOR_ANCHORS.flowerViolet;
/** 花深端 #564a8c（flowerDeep——旗瓣深蓝紫端 + 垂瓣冠饰周围深斑驳双消费键；「旗瓣深蓝紫」P2 + FOC "mottled darker"） */
export const IRIS_FLOWER_DEEP_COLOR = IRIS_PRESET_COLOR_ANCHORS.flowerDeep;
/** 垂瓣中脉白鸡冠冠饰 #f4f1ea（crestWhite——种级最强近景识别特征三源；白 on 紫对比结构） */
export const IRIS_CREST_WHITE_COLOR = IRIS_PRESET_COLOR_ANCHORS.crestWhite;
/** 花柱分枝淡蓝 #a9b4d9（styleBlue——「花柱分枝扁平，淡蓝色」FRPS＝FOC；瓣化假花柱第三层） */
export const IRIS_STYLE_BLUE_COLOR = IRIS_PRESET_COLOR_ANCHORS.styleBlue;
/** 花药鲜黄 #e8c63c（antherYellow——「花药鲜黄色」FRPS＝FOC bright yellow；花柱拱下内藏点缀） */
export const IRIS_ANTHER_YELLOW_COLOR = IRIS_PRESET_COLOR_ANCHORS.antherYellow;
/** 花葶绿 #6e9450（scape——葶管/侧枝管材质色；葶系统卡基色见 bract〔合并对账记档②〕） */
export const IRIS_SCAPE_COLOR = IRIS_PRESET_COLOR_ANCHORS.scape;
/** 苞片绿 #83a455（bract——葶系统卡〔茎生叶+苞片共域〕基色：「绿色，草质」FRPS；叶锚提亮一档） */
export const IRIS_BRACT_COLOR = IRIS_PRESET_COLOR_ANCHORS.bract;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a IRIS_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type IrisMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(IRIS_LEAF_CARD_COLOR);
const flowerVioletLinear = new THREE.Color(IRIS_FLOWER_VIOLET_COLOR);
const flowerDeepLinear = new THREE.Color(IRIS_FLOWER_DEEP_COLOR);
const crestWhiteLinear = new THREE.Color(IRIS_CREST_WHITE_COLOR);
const styleBlueLinear = new THREE.Color(IRIS_STYLE_BLUE_COLOR);
const antherYellowLinear = new THREE.Color(IRIS_ANTHER_YELLOW_COLOR);
const scapeLinear = new THREE.Color(IRIS_SCAPE_COLOR);
const bractLinear = new THREE.Color(IRIS_BRACT_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆草本档（aSeed 个体相位）+ 卡级快颤三档**卡种域路由**
 * （uv.y 阈值 3.0/7.0——冻结 v 契约消费）：fan 叶卡**大摆幅**（薄叶草本
 * 7–11 rad/s × ≤26mm——叶自基部铰接摆动读向 + aBend 高值域契约实值）/
 * 葶系统卡**挺直微摆**（贴葶草质鞘卡 6–9 rad/s × ≤10mm）/ 花卡**高频低幅**
 * （10cm 大花薄瓣轻质 13–19 rad/s × ≤4.5mm）。公式方法沿先例验收配方；
 * 数值记档：hash 常数 103.719/71.843（与先例相位流去相关）+ 树高锚
 * **0.39m 同源**（×2.5641——profile slot-0 heightDomain 域中值直读）。
 */
const IRI_WIND = /* glsl */ `
// iris wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float iriWindPhase = fract(sin(aSeed * 103.719 + 4.7) * 43758.5453);
float iriWindH = clamp(position.y * ${fmt(1 / IRIS_TREE_HEIGHT)}, 0.0, 1.0); // /0.39m 同源锚（profile slot-0 heightDomain [0.35, 0.08] 域中值直读——草本锚同步，3c 实测偏差 >2% 归校准轮）
float iriSway = iriWindH * iriWindH * 0.020 * sin(uTime * 1.60 + iriWindPhase * 6.28318 + iriWindH * 1.7); // 摆幅 0.020 草本档（绝对值随体量缩 / 相对摆幅 5.1% 显著放大——草薄叶无木质刚度）/ 频率 1.60（草本轻质量高频率档）
// 卡级快颤三档（卡种域路由 uv.y 阈值 3.0/7.0——冻结 v 契约消费；葶管 v∈[6,7) 落葶系统卡档但 aBend ≡ 0 恒静）：fan 叶卡大摆幅（薄叶草本铰接摆 7–11 rad/s × ≤26mm——aBend 高值域契约实值）/ 葶系统卡挺直微摆（贴葶鞘卡 6–9 × ≤10mm）/ 花卡高频低幅（大花薄瓣轻质 13–19 × ≤4.5mm）
float iriIsFlower = step(${fmt(V_TUBE_FLOWER)}, uv.y);
float iriIsScapeCard = step(${fmt(V_LEAF_SCAPE)}, uv.y) * (1.0 - iriIsFlower);
float iriFlutterPhase = fract(sin((aSeed + aLeafRand) * 71.843 + 6.3) * 43758.5453);
float iriFlutterAmp = mix(mix(0.026, 0.010, iriIsScapeCard), 0.0045, iriIsFlower); // 大摆幅 ≤26mm（fan 叶卡草本档）/ 挺直微摆 ≤10mm（葶系统卡）/ 高频低幅 ≤4.5mm（花卡）
float iriFlutterW = mix(mix(7.0 + 4.0 * iriFlutterPhase, 6.0 + 3.0 * iriFlutterPhase, iriIsScapeCard), 13.0 + 6.0 * iriFlutterPhase, iriIsFlower); // 7–11 / 6–9 / 13–19 rad/s 三档
float iriFlutter = aBend * iriFlutterAmp * sin(uTime * iriFlutterW + iriFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (iriSway + iriFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(iriSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * iriFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const IRI_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 剑叶 SDF（fan 叶卡 + 葶系统卡〔茎生叶/苞片〕共用——表面材质与深度材质共用，
//    单一来源禁复制粘贴）────────────────────────────────────────────────────────

/**
 * 鸢尾剑叶覆盖率·全缘版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s = u−0.5
 * 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；v = 域原始
 * 坐标——fan [0,2.97] / 葶系统卡 [3.0,5.95] 两域**各自归一** lv ∈ [0,1]
 * 基 0 → 尖 1：1 卡 = 1 叶/1 鞘真比例〔无节点列无位点阵——fan 即结构〕；
 * 逐卡 hash 源 = **aLeafRand**）：**宽剑形纺锤包络**四差分位 = 中部略宽 pw
 * 0.94–1.04（sin 包络峰中带——纺锤状加宽「中部略宽」FRPS 直句）+ **基部
 * 鞘状 floor 0.62·hw × [0.03,0.17] 并集**（「基部鞘状」——叶基宽幅抱合，
 * vs nerium 楔形收窄的反向谱系位）+ **顶端渐尖-短渐尖 1.20–1.44**（谱带
 * 中段）+ **全缘零齿载波（absence 锁——种级无明写三源构成记档）**；平行
 * 纵脉弱表达归色层（Nv 8–12 亚像素弱档——「数条不明显的纵脉」）。**零
 * facVnoise 引用是深度材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡
 * （edge/0.022——2–3cm 小卡 AA 口径，gardenia 同值）。out 参三通道无条件
 * 覆写（X4000 口径——深度调用以哑元接收）。**单一变体三档同体**（全缘 ⇒ 无
 * 载波类 High-only alpha 差分位；档差全在色层）。
 */
const IRI_LEAF_SDF = /* glsl */ `
float iriLeafAlpha(vec2 iriUv, float iriR, out float iriLw, out float iriLv, out float iriLh) {
  iriLw = 0.0; iriLv = 0.5; iriLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float iriS = iriUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  // v → 叶内纵向归一（fan [0,2.97] / 葶系统卡 [3.0,5.95] 两域各自归一——共用剑叶 SDF 语言的域门控消费）
  float iriLn = mix(iriUv.y * ${fmt(1 / FAN_LEAF_SPAN)}, (iriUv.y - ${fmt(SCAPE_CARD_BASE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}, step(${fmt(V_LEAF_SCAPE)}, iriUv.y));
  float iriLvN = clamp(iriLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：半宽 0.40–0.46（真比例满幅——真叶宽 2–3cm 直配卡宽）+ 峰位 0.94–1.04 + 鞘基 0.88–0.98 + 渐尖 1.20–1.44
  float iriH1 = fract(iriR * 7.31);
  float iriHwm = 0.40 + 0.06 * fract(iriH1 * 4.13);
  float iriPw = 0.94 + 0.10 * fract(iriH1 * 6.17); // 中部略宽峰中带（「中部略宽」FRPS——纺锤加宽轮廓）
  float iriEb = 0.88 + 0.10 * fract(iriH1 * 5.29); // 鞘基宽指数（「基部鞘状」——基端保持宽幅）
  float iriApex = 1.20 + 0.24 * fract(iriH1 * 8.37); // 顶端渐尖或短渐尖（[1][3]——gardenia 长渐尖与 nerium 急尖谱带交叠中段）
  // 纺锤包络 + 鞘基 floor 并集（全缘零齿载波——absence：alpha 零齿项）
  float iriEnv = iriHwm * pow(sin(3.14159 * pow(iriLvN, iriPw)), mix(iriEb, iriApex, smoothstep(0.30, 0.94, iriLvN)));
  float iriFloor = iriHwm * 0.62 * (1.0 - smoothstep(0.03, 0.17, iriLvN)); // 基部鞘状过渡（叶基宽幅抱合——sin 尖灭由 floor 承接）
  float iriWidth = max(iriEnv, iriFloor);
  float iriEdge = iriWidth - abs(iriS);
  iriLw = clamp(abs(iriS) / max(iriWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘——纵脉/缘带色层消费）
  iriLv = iriLvN;
  iriLh = iriH1; // 逐卡 hash（变奏色层消费）
  return clamp(iriEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 花卡结构核心（单朵卡心锚定——014.10R；表面/深度共用）──────────────────────────

/**
 * 花卡结构核心（**014.10R Step 2 单朵卡心锚定——gardenia/nerium 逐字结构**，
 * 朵级真比例第七资产·草本首例）：iriFSpread = 横向坐标重建保留（方案 A——
 * s 为位心绝对坐标，表面/深度两材质同名同值）；**iriFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c、by = (t − 8.475)·ASP2〔名义 1/2.95〕、变奏 hash
 * 源 = 散列预处理 fract(s_c·4093.7)（signed 实数散列——CPU/GPU 逐位一致）、
 * present 恒 1（株级疏布归 3a 人口层〔花位自苞片位零 rng 确定性派生——
 * rhipidia sequential 读向的工程位〕；卡级缺席语义废止）。**零 facVnoise**
 * （inline ALU——深度同源红线）。v 采原始域坐标（v 域 [7.0,9.95] 数值不动
 * ——域路由判定 v ≥ 7.0 依赖）。
 */
const IRI_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（014.10R Step 2 花木族语义——观花族铺开第七资产；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向仰面卡法线恒与 UP 非共线，前提结构性成立；归一分母单源 = IRIS_FLOWER_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float iriFSpread(vec3 iriFWPos, vec3 iriFWNrm) {
  return dot(iriFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), iriFWNrm))) / ${fmt(IRIS_FLOWER_CARD_W_MID)};
}
// 朵位锚定（014.10R Step 2 单朵卡心锚定）：1 卡 = 1 朵（朵级真比例第七例）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 8.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）。
vec4 iriFSite(float iriFS, float iriFT, float iriFPh) {
  float iriFHm = fract(iriFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(iriFS - iriFPh, (iriFT - ${fmt(IRIS_FLOWER_V_CENTER)}) * ${fmt(IRIS_FLOWER_V_TO_S)}, iriFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**垂瓣/旗瓣双层异姿态复合场直接驱动 alpha**，
 * 花型谱系第十一式）：alpha = max(垂瓣 limb, 旗瓣 limb)（双层联合——第三层
 * 花柱为**色层位非 alpha 位**〔内域覆盖垂瓣爪区〕）。**双 z³ 正确链**
 * （z→z²→z³ = z²·z——瓣基数 3 族内首例；禁 z⁴/z⁵ 错链）+ **60° 错相位双层**
 * （3+3 互生轮——standards 峰对 falls 谷）+ **异姿态方向偏置**（裁定 4 核心
 * 项：垂瓣下垂向伸长 +10% / 旗瓣上位微伸 +5%——r_eff 方向偏置编码，纯 ALU
 * 免 atan）+ 垂瓣宽卵圆 pow0.60 / 旗瓣椭圆 pow1.12 + 爪环两档 + **retuse
 * 顶端微凹**（pet⁹ × r∈[0.88,0.96] 减边 0.045 弱档）。色通道七路（var 双谱
 * 位 / fallCov / stdCov / styleCov / crest / mott / anth）不影响 alpha 形状、
 * 只乘色。out 参七通道无条件覆写（X4000 口径）。零 facVnoise 零 atan（深度
 * 同源红线）。半径域按卡宽 0.12 重标定：RbF 0.41–0.45（尖达 4.6–5.1cm ⊂
 *「长5-6厘米」带下中位；droop 后 ≤0.462 ⊂ 卡半幅 0.5）/ RbS 0.36–0.40
 * （恒短于垂瓣——结构性保证）/ RbY 0.28–0.31（「长约3.5厘米」折算）。
 */
const IRI_FLOWER_ALPHA = /* glsl */ `
float iriFlowerAlpha(vec2 iriFUv, float iriFS, float iriFRand, out float iriVar, out float iriFallCov, out float iriStdCov, out float iriStyleCov, out float iriCrest, out float iriMott, out float iriAnth) {
  iriVar = 0.5; iriFallCov = 0.0; iriStdCov = 0.0; iriStyleCov = 0.0; iriCrest = 0.0; iriMott = 0.0; iriAnth = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float iriFT = iriFUv.y; // 原始域坐标（平移不变场）
  float iriFPh = iriFUv.x; // 卡心横向锚 s_c（014.10R Step 2 几何冻结契约；signed 实数）
  vec4 iriFSi = iriFSite(iriFS, iriFT, iriFPh);
  vec2 iriFBp = vec2(iriFSi.x, iriFSi.y); // 朵内坐标（各向同性折算）
  float iriFD = length(iriFBp);
  float iriFRg = max(iriFD, 0.0001); // 方向分量除法守卫（姿态偏置消费）
  float iriHm = iriFSi.z;
  // 朵级谱位（同花深浅双谱——P2「垂瓣淡紫蓝带深紫脉纹 + 旗瓣深蓝紫」的朵间统计变奏）
  iriVar = iriFSi.w * clamp(0.35 + (fract(iriHm * 3.71) - 0.5) * 0.70 + (fract(iriHm * 5.53) - 0.5) * 0.30, 0.0, 1.0);
  // 半径域（朵级真比例——花径 10cm 主锚 on 卡宽 0.12：垂瓣尖达 4.6–5.1cm ⊂「长5-6厘米」带下中位）
  float iriFRbF = 0.41 + 0.04 * fract(iriHm * 6.11); // 垂瓣半径 0.41–0.45（「长5-6厘米」带下中位档）
  float iriFRbS = 0.36 + 0.04 * fract(iriHm * 4.31); // 旗瓣半径 0.36–0.40（「长4.5-5厘米」——上界 < 垂瓣下界 = 恒显著短）
  float iriFRbY = 0.28 + 0.03 * fract(iriHm * 8.13); // 花柱层半径 0.28–0.31（「长约3.5厘米」折算）
  float iriKfF = 0.26 + 0.06 * fract(iriHm * 7.47); // 垂瓣爪环 0.26–0.32（「爪部狭楔形」——瓣基连合域）
  float iriKfS = 0.20 + 0.05 * fract(iriHm * 9.23); // 旗瓣爪环 0.20–0.25（「爪部突然变细」）
  float iriRot0 = (fract(iriHm * 5.77) - 0.5) * 0.48; // 朵级微旋 ±0.24 rad（姿态锚定下小抖动——禁全周随机〔垂瓣下垂/旗瓣上位读向保持〕）
  // —— 外轮垂瓣场（z³ 正确链 z→z²→z³；峰位锚定向下 −π/2 + 微旋——反折下垂姿态基）——
  float iriAF = -1.5708 + iriRot0;
  float iriCF = cos(iriAF);
  float iriSF = sin(iriAF);
  vec2 iriZF = vec2(iriFBp.x * iriCF + iriFBp.y * iriSF, iriFBp.y * iriCF - iriFBp.x * iriSF);
  vec2 iriZF2 = vec2(iriZF.x * iriZF.x - iriZF.y * iriZF.y, 2.0 * iriZF.x * iriZF.y); // z²
  float iriRe3F = iriZF2.x * iriZF.x - iriZF2.y * iriZF.y; // Re(z³) = Re(z²·z)——正确链终点（瓣基数 3 族内首例）
  float iriR2F = max(dot(iriFBp, iriFBp), 0.000001); // r² 除法下限守卫（014.10 修复轮①——求值链 total 化）
  float iriC3F = clamp(iriRe3F / (iriR2F * sqrt(iriR2F)), -1.0, 1.0); // cos3θ 显式界 [-1,1]（|z|³ = r²·√r²）
  float iriPetF = clamp(0.5 + 0.5 * iriC3F, 0.0, 1.0); // 三瓣波显式界 [0,1]（峰 = 瓣心 / 谷 = 瓣间）
  // —— 内轮旗瓣场（+60° 错相位 = 3+3 互生轮——standards 峰对 falls 谷；峰位锚定向上；z³ 同链独立旋转）——
  float iriAS = iriAF + 1.0472;
  float iriCS = cos(iriAS);
  float iriSS = sin(iriAS);
  vec2 iriZS = vec2(iriFBp.x * iriCS + iriFBp.y * iriSS, iriFBp.y * iriCS - iriFBp.x * iriSS);
  vec2 iriZS2 = vec2(iriZS.x * iriZS.x - iriZS.y * iriZS.y, 2.0 * iriZS.x * iriZS.y); // z²
  float iriRe3S = iriZS2.x * iriZS.x - iriZS2.y * iriZS.y; // Re(z³) 第二链
  float iriR2S = max(dot(iriFBp, iriFBp), 0.000001);
  float iriC3S = clamp(iriRe3S / (iriR2S * sqrt(iriR2S)), -1.0, 1.0);
  float iriPetS = clamp(0.5 + 0.5 * iriC3S, 0.0, 1.0);
  // —— 异姿态方向偏置（裁定 4 核心项）：垂瓣下垂向伸长 +10%（反折下垂）/ 旗瓣上位微伸 +5%（盛开平展）——
  float iriDn = clamp(-iriFBp.y / iriFRg, 0.0, 1.0); // 下垂方向分量
  float iriUp = clamp(iriFBp.y / iriFRg, 0.0, 1.0); // 上位方向分量
  float iriRadF = iriFRbF * (1.0 + 0.10 * iriDn * pow(iriPetF, 3.0)) * (iriKfF + (0.94 - iriKfF) * pow(iriPetF, 0.60)); // 垂瓣场（宽卵-圆形 pow0.60——「圆形或宽卵形」族瓣形指数最宽端）
  float iriRadS = iriFRbS * (1.0 + 0.05 * iriUp * pow(iriPetS, 3.0)) * (iriKfS + (0.92 - iriKfS) * pow(iriPetS, 1.12)); // 旗瓣场（椭圆 pow1.12——窄于垂瓣）
  // —— 垂瓣顶端微凹 retuse（「顶端微凹」[1][3]——pet⁹ 瓣心门 × 尖端径带减边 0.045 弱档）——
  float iriRn = iriFD / max(iriFRbF, 0.0001); // 垂瓣归一径向
  float iriRetuse = pow(iriPetF, 9.0) * smoothstep(0.88, 0.96, iriRn);
  float iriEdgeF = iriRadF - iriFD - 0.045 * iriRetuse; // 垂瓣 limb（retuse 减边）
  float iriEdgeS = iriRadS - iriFD; // 旗瓣 limb
  // —— 第三层花柱瓣化（「花柱分枝扁平，淡蓝色」——同垂瓣轴舌形 pow1.35〔逐一对位垂瓣上方拱罩〕；**色层位非 alpha 位**：Rb < 垂瓣同轴内域）——
  float iriRadY = iriFRbY * (1.0 + 0.06 * iriUp) * (0.14 + 0.82 * pow(iriPetF, 1.35));
  iriStyleCov = iriFSi.w * clamp((iriRadY - iriFD) / 0.05 + 0.5, 0.0, 1.0); // 花柱层内域罩（色层覆盖优先级第三层）
  // —— 内域罩（色层覆盖优先级：旗瓣 > 垂瓣面；花柱 > 旗瓣；药点最内）——
  iriFallCov = iriFSi.w * clamp(iriEdgeF / 0.05 + 0.5, 0.0, 1.0);
  iriStdCov = iriFSi.w * clamp(iriEdgeS / 0.05 + 0.5, 0.0, 1.0);
  // —— 中脉白鸡冠冠饰线（「中脉上有不规则的鸡冠状附属物，成不整齐的繸状裂」三源——pet⁶ 中脉窄门 × 径带 × 锯齿波外缘 = 繸状裂统计形；crestWhite 色层位）——
  float iriCrestBand = smoothstep(0.08, 0.14, iriRn) * (1.0 - smoothstep(0.50, 0.60, iriRn + 0.05 * sin(iriFD * 88.0 + iriHm * 40.0))); // 冠饰径带（外缘锯齿波——不整齐繸状裂读向）
  iriCrest = pow(iriPetF, 6.0) * iriCrestBand * iriFSi.w * (1.0 - iriStdCov) * (1.0 - iriStyleCov); // 中脉窄门（冠饰线沿垂瓣中脉）
  // —— 冠饰周围深斑驳（FOC "mottled darker around crest"——ALU 分层 sin 斑驳纹 × pet 环带门 × 径带；flowerDeep 色层位）——
  float iriMottGate = smoothstep(0.18, 0.40, iriPetF) * (1.0 - smoothstep(0.78, 0.96, iriPetF)); // 冠饰周环带（中脉两侧）
  float iriMottTex = 0.5 + 0.5 * sin(iriRn * 69.1 + iriHm * 80.0 + 4.7 * sin(iriPetF * 31.4 + iriRn * 23.3)); // 分层 sin 斑驳纹（花路径纯 ALU）
  iriMott = iriMottGate * smoothstep(0.04, 0.10, iriRn) * (1.0 - smoothstep(0.42, 0.55, iriRn)) * iriMottTex * iriFSi.w * (1.0 - iriStdCov) * (1.0 - iriStyleCov) * (1.0 - iriCrest);
  // —— 黄药点（「花药鲜黄色」——花柱拱下内藏位 r ∈ [0.10,0.19]·Rb；蕊位亚像素档弱表达〔mume 纪律谱——可见性不承诺〕）——
  iriAnth = pow(iriPetF, 7.0) * smoothstep(0.10, 0.13, iriRn) * (1.0 - smoothstep(0.16, 0.19, iriRn)) * (0.55 + 0.45 * sin(iriFD * 93.7 + iriHm * 50.0)) * iriFSi.w * (1.0 - iriStyleCov * 0.55);
  // alpha = 双层联合（垂瓣 ∪ 旗瓣——花柱层内域不贡献 alpha；色层不影响 alpha——族判例）
  float iriDisc = mix(-1.0, max(iriEdgeF, iriEdgeS), iriFSi.w);
  return clamp(iriDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆——影
 * pass 不吃瓣级账同判，双层场/冠饰/花柱随档去）；色通道降为盘级统计（var
 * 双谱位统计保留——蓝紫主调为远读花色身份主承载 + fallCov 盘级内域）。深度
 * 材质三档同体取用本版；Low default 花面壳卡同 v 域消费（3a 壳卡判例——每
 * 苞首位花 = 花身份 Low 保留）。
 */
const IRI_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float iriFlowerAlpha(vec2 iriFUv, float iriFS, float iriFRand, out float iriVar, out float iriFallCov, out float iriStdCov, out float iriStyleCov, out float iriCrest, out float iriMott, out float iriAnth) {
  iriVar = 0.5; iriFallCov = 0.0; iriStdCov = 0.0; iriStyleCov = 0.0; iriCrest = 0.0; iriMott = 0.0; iriAnth = 0.0; // 中性（近景子域随档去）
  float iriFT = iriFUv.y;
  float iriFPh = iriFUv.x;
  vec4 iriFSi = iriFSite(iriFS, iriFT, iriFPh);
  vec2 iriFBp = vec2(iriFSi.x, iriFSi.y);
  float iriFD = length(iriFBp);
  float iriFRbF = 0.41 + 0.04 * fract(iriFSi.z * 6.11);
  float iriDiscR = iriFRbF * 0.88; // 盘级 alpha（双层场/冠饰/花柱随档去——影 texel 与中距下不可辨）
  // 双谱位统计保留（远读花色身份主承载——与 High 逐式）
  iriVar = iriFSi.w * clamp(0.35 + (fract(iriFSi.z * 3.71) - 0.5) * 0.70 + (fract(iriFSi.z * 5.53) - 0.5) * 0.30, 0.0, 1.0);
  iriFallCov = iriFSi.w * clamp((iriDiscR - iriFD) / 0.05 + 0.5, 0.0, 1.0); // 盘级内域
  float iriDisc = mix(-1.0, iriDiscR - iriFD, iriFSi.w);
  return clamp(iriDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 6.0 剑叶 SDF
 * 〔fan [0,2.97] + 葶系统卡 [3.0,5.95] 同函数域内归一——单变体三档同体〕/
 * v∈[6.0, 7.0) 葶管实心〔守卫赋值 1.0——显式实心〕/ v ≥ 7.0 花卡 SIMPLE
 * alpha**（域守卫 + rand 守卫双保险；**花卡域 rand 守卫 = abs 判零**
 * 〔014.10R Step 2——花卡 rand = 卡心横向锚 s_c 为 signed 实数，负锚卡不
 * 误判实心，gardenia/nerium 同款〕；叶/葶系统卡域 rand 判零 = 葶管组
 * aLeafRand 恒 0 实心守卫——platanus 恒等 attribute 先例）。**不随 preset
 * 分叉**（两卡共享深度链——foliage 几何下葶系统/花域分支 = 无害死码）。单
 * 返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：
 * 未初始化读绝不 < alphaTest 误裁影几何）。
 */
const IRI_DEPTH_ALPHA = /* glsl */ `
float iriDepthAlpha(vec2 iriUv, float iriRand) {
  float iriD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (iriUv.y < ${fmt(V_SCAPE_TUBE)}) {
    float iriDLw = 0.0; float iriDLv = 0.5; float iriDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    iriD = mix(1.0, iriLeafAlpha(vec2(iriUv.x, iriUv.y), iriRand, iriDLw, iriDLv, iriDLh), step(0.0001, iriRand)); // fan + 葶系统卡共用剑叶裁切（域内归一；葶管 rand≡0 双守卫）
  } else if (iriUv.y < ${fmt(V_TUBE_FLOWER)}) {
    iriD = 1.0; // 葶管实心（光滑圆截面管无裁切——emitBarkDomainTube 皮域原生实心）
  } else {
    float iriDVar = 0.5; float iriDFall = 0.0; float iriDStd = 0.0; float iriDSty = 0.0; float iriDCr = 0.0; float iriDMo = 0.0; float iriDAn = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    iriD = mix(1.0, iriFlowerAlpha(vec2(iriUv.x, iriUv.y), iriFSpread(vTreePos, vCardNrm), iriRand, iriDVar, iriDFall, iriDStd, iriDSty, iriDCr, iriDMo, iriDAn), step(0.0001, abs(iriRand))); // 花卡裁切（SIMPLE 三档同体；abs 判零——s_c signed）
  }
  return iriD;
}
`;

// ── 叶域体（fan 叶卡 + 葶系统卡共用骨架——SDF 结构同源，基色/缘带分域）────────────

/** 剑叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费；
 *  baseColor 参数化 = fan 叶黄绿 ∥ 葶系统卡苞绿〔合并对账记档②〕） */
const iriLeafHead = (baseColor: string): string => /* glsl */ `
// iris:leaf —— 剑叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔iriLh 域〕；fan/葶系统卡共用 SDF 语言基色分域）
float iriLw; float iriLv; float iriLh;
float iriAlpha = iriLeafAlpha(vUv, vLeafRand, iriLw, iriLv, iriLh);
diffuseColor.a = iriAlpha;
iriCardAlpha = iriAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan = leaf 黄绿 / 葶系统卡 = bract 苞绿——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash iriLh 域——hue 中心阻尼式 ∥ luma 单边式：色相两端
 *  冷绿↔暖黄绿 ≤10% + 明度 ±12%；黄绿主调禁调向纯绿——hue 两端均含黄绿尾） */
const IRI_LEAF_VAR = /* glsl */ `
float iriHueT = 0.5 + (fract(iriLh * 5.317 + 0.37) - 0.5);
vec3 iriHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.06, 1.03, 0.92), iriHueT);
float iriLuma = 0.94 + 0.12 * fract(iriLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.095m
 *  ≈ 丛幅 1/4〔0.39m 档〕；采样偏移与先例去相关） */
const IRI_LEAF_CLUMP = /* glsl */ `
iriClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 10.5 + vec2(47.3, 33.9));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.05m 工程占位锚
 *  〔0.39m 锚等比 0.13——fan 基盘密生带〕；带宽 0.18 ≈ 叶丛主体带；3c 实测
 *  同步轮回调位） */
const IRI_LEAF_SHADE = /* glsl */ `
float iriShade = clamp((vTreePos.y - 0.05) / 0.18, 0.0, 1.0); // 丛冠基 ≈0.05m 工程占位（0.39m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**平行纵脉弱表达**（「有数条不明显的纵脉」FRPS + ribbed NC
 *  State——「不明显」直句 ⇒ 亚像素弱档：cos 载波 Nv 8–12〔「数条」统计代表
 *  非逐脉复刻——记档同 camellia 细锯齿档〕× 幅值 0.025 × 叶内域门控〔自中
 *  脉向叶缘〕）。纯 ALU。 */
const IRI_LEAF_VEIN = /* glsl */ `
float iriVNv = 8.0 + 4.0 * fract(iriLh * 3.71); // 平行纵脉统计密度带（「数条」8–12 逐卡变奏；记档：逐脉不复刻）
float iriVein = cos(iriLw * 3.14159 * iriVNv); // 平行纵脉载波（沿叶长平行排列——cos 含中脉位 lw=0 峰）
float iriVGate = smoothstep(0.03, 0.10, iriLw) * (1.0 - smoothstep(0.82, 1.0, iriLw)) * smoothstep(0.05, 0.15, iriLv) * (1.0 - smoothstep(0.82, 0.95, iriLv)); // 纵脉域门控（叶内中段）
`;

/** fan 叶 High：合成（叶团乘子 + 纵脉微载波） */
const IRI_LEAF_MUL_HIGH = /* glsl */ `
vec3 iriMul = iriHue * iriLuma * (0.78 + 0.22 * iriShade) * (0.94 + 0.10 * iriClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
iriMul *= vec3(1.0 + iriVein * iriVGate * 0.025); // 平行纵脉微载波（亚像素弱档 ×0.025）
diffuseColor.rgb *= iriMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/纵脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const IRI_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 iriMul = iriHue * iriLuma * (0.78 + 0.22 * iriShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= iriMul;
`;

/** fan 叶域体组装（基色 = leaf 黄绿；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? iriLeafHead(v3(leafLinear)) + IRI_LEAF_VAR + IRI_LEAF_CLUMP + IRI_LEAF_SHADE + IRI_LEAF_VEIN + IRI_LEAF_MUL_HIGH
    : iriLeafHead(v3(leafLinear)) + IRI_LEAF_VAR + IRI_LEAF_SHADE + IRI_LEAF_MUL_SIMPLE;

/** High 专属：**膜质缘带域级弱层**（「边缘膜质，色淡」FRPS——缘带 lw 0.78–
 *  0.96 提亮 ×(1.22, 1.20, 1.10)·**幅值 0.5 减半档**：3a 共域冻结下葶系统
 *  卡域级统计承载〔茎生叶同染弱缘带——草质鞘缘读向不误身〕；pittosporum
 *  revolute 缘带同位反向处理〔压暗 ↔ 提亮〕）。纯 ALU。 */
const IRI_SCAPE_EDGE = /* glsl */ `
float iriMem = smoothstep(0.78, 0.96, iriLw); // 膜质缘带（横向归一域）
`;

/** 葶系统卡 High：合成（变奏 + shade + 膜质缘带域级弱层 ×0.5） */
const IRI_SCAPE_MUL_HIGH = /* glsl */ `
vec3 iriMul = iriHue * iriLuma * (0.80 + 0.20 * iriShade) * mix(vec3(1.0), vec3(1.22, 1.20, 1.10), iriMem * 0.5); // 缘带提亮减半档（「边缘膜质，色淡」——共域统计承载）
diffuseColor.rgb *= iriMul;
`;

/** 葶系统卡 Mid/Low：合成（平色——缘带随档去） */
const IRI_SCAPE_MUL_SIMPLE = /* glsl */ `
vec3 iriMul = iriHue * iriLuma * (0.80 + 0.20 * iriShade);
diffuseColor.rgb *= iriMul;
`;

/** 葶系统卡域体组装（基色 = bract 苞绿；SDF 共用剑叶语言 + 膜质缘带弱层） */
const scapeCardBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? iriLeafHead(v3(bractLinear)) + IRI_LEAF_VAR + IRI_LEAF_SHADE + IRI_SCAPE_EDGE + IRI_SCAPE_MUL_HIGH
    : iriLeafHead(v3(bractLinear)) + IRI_LEAF_VAR + IRI_LEAF_SHADE + IRI_SCAPE_MUL_SIMPLE;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建 + 卡心锚定；High/Mid/Low 同体——档差在 iriFlowerAlpha 变体） */
const IRI_FLOWER_HEAD = /* glsl */ `
// iris:flower —— 朵级垂瓣/旗瓣双层异姿态花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔014.10R Step 2〕——v∈[7.0,9.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float iriVar; float iriFallCov; float iriStdCov; float iriStyleCov; float iriCrest; float iriMott; float iriAnth;
float iriFAlpha = iriFlowerAlpha(vUv, iriFSpread(vTreePos, vCardNrm), vLeafRand, iriVar, iriFallCov, iriStdCov, iriStyleCov, iriCrest, iriMott, iriAnth);
diffuseColor.a = iriFAlpha;
iriCardAlpha = iriFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成·High（**垂瓣面〔蓝紫主调双谱 + 冠饰周围深斑驳 + 白冠饰线〕→
 *  旗瓣深端覆盖 → 花柱淡蓝第三层 → 黄药点**——色锚常量 = IRIS_PRESET_COLOR_
 *  ANCHORS 单源直进 GLSL 绝对赋值〔profile 上游〕；旗瓣深于垂瓣主面 = 双层
 *  深浅双谱主结构） */
const IRI_FLOWER_COLOR = /* glsl */ `
// 垂瓣面（蓝紫主调 + 同花深浅双谱——P2「垂瓣淡紫蓝带深紫脉纹 + 旗瓣深蓝紫」朵间统计变奏）
vec3 iriFallCol = mix(${v3(flowerVioletLinear)}, ${v3(flowerDeepLinear)}, 0.10 + 0.22 * iriVar);
iriFallCol = mix(iriFallCol, ${v3(flowerDeepLinear)}, iriMott * 0.55); // 冠饰周围深斑驳（mottled darker——FOC）
iriFallCol = mix(iriFallCol, ${v3(crestWhiteLinear)}, iriCrest * 0.92); // 中脉白鸡冠冠饰线（白 on 紫——种级最强近景识别特征）
vec3 iriStdCol = ${v3(flowerDeepLinear)} * (0.92 + 0.12 * iriVar); // 旗瓣深蓝紫端（微 luma 变奏）
vec3 iriFCol = iriFallCol;
iriFCol = mix(iriFCol, iriStdCol, iriStdCov); // 旗瓣覆盖（旗瓣深于垂瓣主面——双层深浅）
iriFCol = mix(iriFCol, ${v3(styleBlueLinear)}, iriStyleCov * 0.90); // 花柱瓣化淡蓝第三层（拱罩位）
iriFCol = mix(iriFCol, ${v3(antherYellowLinear)}, iriAnth * 0.85); // 黄药点（花柱拱下内藏——亚像素弱表达）
diffuseColor.rgb = iriFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：双谱位统计——蓝紫主调为远读花色身份主承载；
 *  双层/冠饰/花柱/药点近景子域随档去〔族判例〕） */
const IRI_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 iriFCol = mix(${v3(flowerVioletLinear)}, ${v3(flowerDeepLinear)}, 0.28 + 0.26 * iriVar); // 蓝紫主调远读统计（与 High 双谱底同锚）
diffuseColor.rgb = iriFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**fan 叶域
 *  0.30 草质薄叶高透端**（值域链：camellia 0.18 厚革质 < nerium 0.185 <
 *  syringa 0.192 革质-厚纸质 < **本例 0.30 草质薄叶**——「草质」高透新带
 *  顶端〔草本薄叶无木质刚度的高透物理读向〕）+ 黄绿透光色；葶系统卡 0.26
 *  草质；花域 **0.12 薄瓣微透**（lagerstroemia 花域 0.12 同值——蓝紫透光
 *  色）。 */
const IRI_TRANSLUCENCY_DEFAULT = /* glsl */ `
// iris:canopy —— 背光透射（域分档 v 路由：fan 叶域 0.30 草质薄叶高透 / 葶系统卡 0.26 / 花域 0.12 薄瓣微透）
#if NUM_DIR_LIGHTS > 0
  float iriBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float iriTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(V_TUBE_FLOWER)}) {
    outgoingLight += vec3(0.52, 0.42, 0.85) * directionalLights[0].color * pow(iriBackF, 3.0) * iriTransVar * iriCardAlpha * 0.12; // 花域薄瓣微透（蓝紫透光色）
  } else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
    outgoingLight += vec3(0.58, 0.86, 0.28) * directionalLights[0].color * pow(iriBackF, 3.0) * iriTransVar * iriCardAlpha * 0.26; // 葶系统卡草质透
  } else {
    outgoingLight += vec3(0.62, 0.88, 0.28) * directionalLights[0].color * pow(iriBackF, 3.0) * iriTransVar * iriCardAlpha * 0.30; // fan 叶域草质薄叶高透（黄绿透光色）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——葶系统/花域分支不编译；canopy 单式取叶域 0.30——3c 转录源） */
const IRI_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// iris:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float iriBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float iriTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.62, 0.88, 0.28) * directionalLights[0].color * pow(iriBackF, 3.0) * iriTransVar * iriCardAlpha * 0.30;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia/nerium
 * 实现逐字复制〔域门常量改本资产花域 v ≥ 7.0〕**，观花族公共修消费第七资产）：
 * three r0.186 原式 `smoothstep(alphaTest, alphaTest + fwidth(α), α)` 的窗以
 * 0.5 为下阈、随 fwidth 上展——朵 @近帧物理亚像素时 quad 级 w = fwidth(α)
 * ≈ 1–2 ⇒ 平区 α=1 覆盖率被压到 0.16–0.26 = 天空幽灵（gardenia Step 2
 * 读数同型）。补偿 = **对称窗 + 窗宽钳 1**（数学性质：①平区恒满覆盖 ②边缘
 * 恒半覆盖 = AA 判定中心 = 硬阈中心 = 影 pass 中心——Color/Depth 裁切语义
 * 一致 ③AA 带屏宽 ≤1px）。非花域（vUv.y < 7.0——fan 叶/葶系统卡）保持
 * r0.186 原式逐位。fwidth 在顶层均匀控制流求值（域路由 mix/step 非 if）；
 * `#else` 硬阈分支与原 chunk 逐句一致。注入方式 = **applyTreeFadeDither
 * 之后的第三层 hook 包装**（fade append-only 先行保留 include 行，本层随后
 * 替换——顺序结构性）。default 三档专属。缓存键追加 '+fat'。
 */
const IRI_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float iriFwRaw = fwidth(diffuseColor.a);
    float iriFwAA = min(iriFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + iriFwRaw, diffuseColor.a), // 非花域：r0.186 原式逐位（vUv.y < 7.0——叶/葶系统卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * iriFwAA, alphaTest + 0.5 * iriFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 7.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(V_TUBE_FLOWER)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const IRI_ALPHATEST_COMP_KEY = '+fat';

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔「花茎光滑」FRPS〕；无枝龄门控〔当季单轴无老化段〕；
 *  零沟脊/零皮孔/零毛被〔光滑直句 + 亚像素判例〕；Low 保留面的唯一采样） */
const IRI_SCAPE_TONE = /* glsl */ `
float iriTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(71.3, 43.9)); // 平滑低纹理微变 ±4%（葶面光滑——零皮孔零沟脊零毛被）
`;

/** High：合成（平滑微变 + 基部微暗） */
const IRI_SCAPE_MUL = /* glsl */ `
vec3 iriScapeMul = vec3(0.96 + 0.08 * iriTone); // 平滑微变
iriScapeMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.04, 0.16, vTreePos.y)) * 0.35); // 基部微暗（0.04–0.16m 近丛带——0.39m 锚等比，低调弱档）
diffuseColor.rgb *= iriScapeMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const IRI_SCAPE_MUL_MID = /* glsl */ `
vec3 iriScapeMul = vec3(0.96 + 0.08 * iriTone);
diffuseColor.rgb *= iriScapeMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const IRI_SCAPE_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶绿单色 = 远距剪影项）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan 剑叶卡 ∥ 葶系统卡〔茎生叶/苞片共域：剑叶
 * SDF + 苞绿 + 膜质缘带弱层〕∥ 朵级垂瓣/旗瓣花卡；**花型谱系第十一式 + 剑叶
 * 纺锤包络库内首例**）。preset 双路由（冻结接口）：缺省/'default'/未知 id =
 * default **盛花身份卡**（观花子域卡序反转跨族第七例——**三卡域全配方**）；
 * 'foliage' = 纯叶丛簇态（**fan 叶域 only——葶系统/花域分支不编译 = 材质
 * 键控兜底**；结构性关闭由几何保证）。level 分档（缺省 'high'）：Mid = 花域
 * SIMPLE + 去叶团/纵脉/缘带（**透射 High/Mid 保留**——逆光草质薄叶中距读
 * 向）；Low = 花域 SIMPLE + 去透射，片元零噪声。**叶 SDF 单变体三档同体**
 * （全缘零齿 ⇒ 无 alpha 档差位——档差全在色层）。风动三档两卡同源不动（快
 * 颤三档经 uv.y 域 3.0/7.0 阈值卡种路由——fan 叶卡大摆幅草本档）。
 * 底参：default 基色 IRIS_FLOWER_VIOLET_COLOR 蓝紫（default 主读向「花蓝
 * 紫色」——记账位，GLSL 域内绝对赋值）/ foliage IRIS_LEAF_CARD_COLOR 黄绿
 * / m 0 / r **0.46 光滑微泽**（「光滑」+ Leaf Feel Smooth——草叶光滑带）/
 * DoubleSide（卡面双面可见——背面糙度 +0.04 物理面处理）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createIrisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: IrisMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? IRIS_FLOWER_VIOLET_COLOR : IRIS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.46, // 光滑微泽（「光滑」FRPS + Leaf Feel Smooth NC State）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const flowerAlpha = level === 'high' ? IRI_FLOWER_ALPHA : IRI_FLOWER_ALPHA_SIMPLE; // 双层复合场全形只在近景 High
  const flowerColor = level === 'high' ? IRI_FLOWER_COLOR : IRI_FLOWER_COLOR_SIMPLE; // 双谱位统计 Mid/Low（远读花色主承载）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float iriCardAlpha = 1.0; float iriClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// iris:canopy —— 三卡域 v 路由（fan 叶卡 [0,2.97] ∥ 葶系统卡 [3.0,5.95]〔茎生叶/苞片共域〕∥ 花卡 [7.0,9.95]——阈值 3.0/7.0 冻结 v 契约消费；盛花身份卡全链；卡种 uv 契约分立：叶/葶系统卡 u = 卡内空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）
${domainVars}if (vUv.y >= ${fmt(V_TUBE_FLOWER)}) {
${IRI_FLOWER_HEAD}${flowerColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${scapeCardBody(level)}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// iris:canopy:foliage —— fan 叶域 only（纯叶丛簇态——葶系统全链结构性关闭由几何保证，v≥3.0 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 两面糙度差（背面 +0.04 物理面处理）全档保留——草叶两面无二面色差〔absence〕糙度微差非色差
  const leafRoughHigh = 'clamp(0.46 + (iriClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(V_TUBE_FLOWER)}) {
  roughnessFactor = 0.68; // 花瓣微泽（大花薄瓣微泽档——nerium/syringa 花卡同值带）
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
  roughnessFactor = 0.50; // 草质葶系统卡（「草质」FRPS——微哑端）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.04
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? IRI_TRANSLUCENCY_DEFAULT : IRI_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${IRI_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${IRI_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${IRI_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${IRI_LEAF_SDF}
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（域分档透射）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `iris:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——
    // fade append-only 先行保留 include 行，本层随后替换为 IRI_ALPHATEST_FLOWER_COMP；
    // default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀——gardenia/nerium 同判〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // iris:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        IRI_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${IRI_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 葶管材质（实心组）：**皮语言组不设的材质侧落位**（器官账目判定——草本无
 * 皮；葶面即材质色）。scape 绿 0x6e9450 光滑单色（「花茎光滑」FRPS——
 * **无枝龄门控**〔当季单轴无老化段语义，vs nerium 枝龄两段式差分〕）+ 平滑
 * 微变 ±4% + 基部微暗（High 低调弱档 0.04–0.16m 带——0.39m 锚等比）。零皮
 * 孔/沟脊/毛被（光滑直句 + 亚像素判例——absence 测试锁）。level 分档（缺省
 * 'high'）：Mid 去基部微暗；Low 色调均值化零噪声采样。风动 = 整丛缓摆与卡
 * 同公式同相位（aBend 恒 0 快颤层天然不作用——葶挺直微摆由整丛缓摆承载）。
 * **不随 preset（两卡同渲葶管——几何级分源归 3a；foliage 几何下葶管组不
 * 存在 = 材质无害多余件）**；FrontSide 闭合实体（无裁切无 alphaTest）。底
 * 参：scape 绿（记账位——GLSL 域内绝对赋色；profile 单源）/ m 0 / r
 * **0.55 光滑端**（光滑圆截面细管——nerium 0.64 邻位带微哑档〔草茎 vs 木
 * 干的光泽差〕）。
 */
export function createIrisScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: IRIS_SCAPE_COLOR, // 葶绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.55, // 光滑端（草茎光滑圆截面——微哑于木干档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const scapeBody = level === 'low'
    ? IRI_SCAPE_MUL_LOW // Low：零噪声采样（色调均值化）
    : level === 'mid'
      ? IRI_SCAPE_TONE + IRI_SCAPE_MUL_MID
      : IRI_SCAPE_TONE + IRI_SCAPE_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${IRI_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${IRI_WIND}`,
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
diffuseColor.rgb = ${v3(scapeLinear)}; // 葶绿基（绝对赋值——「花茎光滑」FRPS 单色；色锚单源）
${scapeBody}`,
    );
  };
  material.customProgramCacheKey = () => `iris:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：iriDepthAlpha 三路域路由
 * （**v < 6.0 剑叶 SDF〔fan [0,2.97] + 葶系统卡 [3.0,5.95] 同函数域内归一
 * ——单变体三档同体〕/ v∈[6.0,7.0) 葶管实心 / v ≥ 7.0 花卡 SIMPLE alpha**
 * ——域 + rand 双守卫，**花卡域 abs 判零**〔014.10R Step 2：花卡 rand =
 * 卡心横向锚 s_c 为 signed 实数——负锚卡不误判实心〕）+ alphaTest 0.5。
 * **深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。花
 * 域横向坐标重建与表面同式同名（vTreePos = position〔depth 无风动〕/
 * vCardNrm = 原始 normal——Color/Depth 裁切语义一致）。葶管守卫：rand ≡ 0
 * → step(0.0001) mix 实心 + v∈[6,7) 域守卫（platanus 恒等 attribute 实心
 * 守卫先例）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下葶系统/
 * 花域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款）。
 * 风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap
 * 按主材质 DoubleSide 覆写为双面；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createIrisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（三卡域 + 葶管域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 葶管实心守卫双职（与表面同名同值——SDF 单一来源前提）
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
${IRI_LEAF_SDF}
${IRI_FLOWER_SITE}
${IRI_FLOWER_ALPHA_SIMPLE}
${IRI_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = iriDepthAlpha(vUv, vLeafRand); // 三路域路由：v<6.0 剑叶（fan+葶系统卡）/ [6,7) 葶管实心 / v≥7.0 花卡 SIMPLE（abs 守卫——s_c signed）`,
    );
  };
  material.customProgramCacheKey = () => `iris:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 nerium { bark; canopy; canopyDepth } 同构〔草本无 bark → scape〕） */
export interface IrisMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildIrisMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 nerium/gardenia 对应函数同构（冻结接口）：canopy
 * 随 preset 双路由（default/foliage——default = 盛花三卡域全配方 / foliage =
 * fan 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无 preset 参
 * （葶管不随卡——两卡同渲葶管，几何级分源归 3a；foliage 几何下葶管组不存
 * 在 = 材质无害多余件）；canopyDepth 不随 preset 分叉（两卡共享深度链——
 * foliage 几何下葶系统/花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildIrisMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): IrisMaterialsBundle {
  return {
    scape: createIrisScapeMaterial(level),
    canopy: createIrisCanopyMaterial(level, preset),
    canopyDepth: createIrisCanopyDepthMaterial(level),
  };
}
