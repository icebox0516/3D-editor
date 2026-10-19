/**
 * runtime/procedural/tree/syringa/syringaMaterials —— 紫丁香
 * （*Syringa oblata* Lindl.，木犀科 Oleaceae 丁香属，asset_shrub_syringa）
 * 对列宽卵-肾形叶卡 / 侧芽直立圆锥序卡 / 枝干 / 冠卡影深度材质（T014.11
 * Step 3b，**灌木族第十一成员材质实例·观花子域第七例 + 木犀科族内首例 +
 * 紫花色谱位族内首例（蓝紫主导 B−R ≥ +6——lgr 跨族紫端先例对位）+ 春花轴
 * 第二例**：**圆锥序卡第三消费者**〔跨族 lagerstroemia 首例 → viburnum 第二
 * 例 → 本例——序级三层（主轴列 + 侧枝列梳 + 锥形包络 + 轴尖裸段封顶）直接
 * 复用 + viburnum 复制路径续〕+ **对列卡第四消费者〔Oleaceae 首例——
 * euonymus 首例 + viburnum 第二例 + gardenia 第三例链后〕+ sub-1.0 宽>长
 * 单叶卡族内第二例（nandina 伞形复叶后首张单叶）**+ **蕾-开-末三时点色变链
 * 首例（转色梯度源 = 序内 tl，蕾端富集靠序顶——viburnum「转色梯度源按花序
 * 发育时序结构选型」先例对位；朵内转色零承诺——pittosporum/gardenia 人口
 * 层场先例纪律）**+ **朵级 cos4θ 4 裂色点统计表达（瓣基数 4 族内首例——
 * osmanthus cos4θ 方法先例：z→z²→z⁴ 链 + 014.10R 求值链守卫；细管 0.8–
 * 1.7cm + 直角开展 + 先端兜状内弯朵级不承诺——viburnum 7mm 统计纪律对位）**
 * + 全缘零齿载波（pittosporum 锁谱谱续——种级无「全缘」明写三源构成记档
 * 同 gardenia）+ fat 对称阈补偿公共修消费（014.10R 观花族公共修——统计卡
 * 花域 alpha 侵蚀面）+ 枝龄两段门控第十一式（当年生绿-绿褐 ↔ 老枝灰褐-
 * 灰白——两段谱无中段，嫩端绿非红紫不触发 rosa 三段谱）**）。
 *
 * 职责：复制 viburnum（材质最近先例——**序卡 + 对列卡同组合唯一同构源**：
 * 圆锥序卡三层结构 + 宽塔参数改写 + 对列卡同语言 + 三域 v 域表 + 白→黄白
 * age 场的序内 tl 梯度机制）/ gardenia（014.10R 三公共修后管线——fat 对称
 * 阈补偿第三层 hook 包装 + preset 双路由方向〔default = 双域全配方盛花身份
 * 卡 / foliage = 叶域 only 键控兜底〕+ 求值链守卫纪律〔除法下限 / cos 显式
 *界 / pow 入参域 total 化〕）/ lagerstroemia（序级三层 SDF 语言首例——窄塔
 * 参数位谱系参照）/ osmanthus（cos4θ 方法先例——四瓣复数幂 z⁴ 链）先例已
 * 验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 /
 * customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按紫丁香自己的 Reference Spec 换装
 * ——Spec docs/research/syringa-reference.md **1.0**（任务书锚点 @1.0，开工
 * 前已校验一致；生产一律以「消费摘要」区为准，花账目/叶账目/皮谱下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（派遣简报冻结，不得偏离——**3a 已并行落地
 *   syringaGeometry.ts（2026-10-18），本文件单源 import 即时消费，合并对账
 *   见模块尾「合并对账记档」**）】
 *   - 四工厂签名（与 gardenia 对应函数同构——3a 入口 import 消费）：
 *     createSyringaCanopyMaterial(level, preset) / createSyringaBarkMaterial
 *     (level) / createSyringaCanopyDepthMaterial(level) => MeshStandardMaterial
 *     / MeshDepthMaterial + 单入口三件套 buildSyringaMaterials(level, preset)
 *     → { bark; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a；SYRINGA_CARD_PRESETS
 *     两卡）**：缺省/'default'/未知 id → default **盛花身份卡**（春 4–5 月
 *     身份季花叶同放满冠相——**双域全配方**：v∈[0,2.97] 对列叶卡〔与 foliage
 *     逐字同源——叶色两卡同源〕+ v∈[3.0,5.95] 圆锥序卡〔序级三层 alpha +
 *     朵级 cos4θ 色层 + 三时点色变链 + 喉部深紫点弱表达 + 序轴绿褐细位〕）；
 *     'foliage' → 纯叶无花态（**叶域 only 配方——花域分支不编译 = 材质键控
 *     兜底**；花路由结构性关闭由几何保证）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约，族级勿混用）**：
 *     v∈[0.0, 2.97] = **对列叶卡**（**u = 卡内横向空间坐标 [0,1]——014.1
 *     修复轮族规范：SDF 消费 s = u−0.5 卡心居中，非周期列图案禁相位式误用/
 *     禁世界投影**；v 采原始域坐标——对列周期场平移不变，卡内任意 v 基位统计
 *     等价）；v∈[3.0, 5.95] = **圆锥序花卡**（**u = 逐卡相位——花木族花卡
 *     契约（方案 A 周期场）**；横向重建走**方案 A 平移不变**〔011.6——花簇
 *     图案周期性前提，014.1 双向教训〕：s = dot(风前 position,
 *     normalize(cross(UP, 卡法线)))/SYRINGA_FLOWER_CARD_W_MID〔**归一分母
 *     单源 = 几何侧冻结导出——本文件 import 消费做 SDF 尺度基准，不硬编码
 *     不双写**〕，主轴列/团链周期结构自然折叠任意 s）；v ≥ 6.0 = 皮组实心
 *     （域 + rand 双守卫）。[2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不
 *     产出）。**统计卡多行位点语义正确（flowering.md:49）——单朵卡心锚定修
 *     不适用（gardenia T014.10R 专属——本资产 1 卡 = 1 序多朵位点位阵）**。
 *   - **SYRINGA_FLOWER_CARD_W_MID（冻结名——3a 几何单源导出，本文件 import
 *     再导出禁双写）**：3a 序卡宽域中值档派生 = (0.10 + 0.16)/2 = **0.13**
 *     （PANICLE_LEN 0.10–0.16 × 径长比 0.60–0.75 → 卡水平宽 0.06–0.12 档
 *     ——单域直取中值沿 gardenia 同型 DAG；本文件零本地数值）。**
 *     SYRINGA_FLOWER_SHELL_Q（外冠壳路由门 q≥0.72——材质侧零消费**：门语义
 *     = 几何侧花位路由〔挂点第七式入门判定，3a 导出 = FLOWER_SHELL_Q 0.72〕
 *     ，材质 SDF/色层无消费位；记档防对账遗漏）。
 *   - 花卡各向同性比 SYR_FLOWER_ASP = 1/0.675（**序形径长比主带 0.60–0.75
 *     带中值 0.675 倒数**——3a PANICLE_RATIO 带中值对齐〔合并对账②已收口〕；
 *     名义常量 + 逐卡
 *     ratio 公差记档口径，与 3a PANICLE_RATIO 型常量带对齐归合并对账）。
 *     叶卡各向同性比 = 1/0.85（对列卡家族冻结比——euonymus/viburnum/gardenia
 *     链沿用；本地常量非冻结导出：简报未冻结叶卡比接口）。
 *   - **色锚单源（冻结——一律 import SYRINGA_PRESET_COLOR_ANCHORS，禁手写
 *     十六进制禁双写；profile Step 2 已交付的冻结表单源——八键）**：六消费
 *     位 = leaf 深绿 0x2e5947（default/foliage 两卡叶冠底色——「上面深绿色」
 *     FRPS + "dark bluish-green" NC State；**下面淡绿端 = 3b 二面性承载不立
 *     键**〔FRPS「下面淡绿色」——背面 tint〕）/ **花谱三时点三端**（bud 蕾
 *     深紫红 0x7d3863〔bud/hab1 双问「深紫红纺锤蕾」+ hab1「顶端未开紫红色
 *     花蕾」——序内 tl 转色梯度蕾端锚 + 喉部深紫点同锚单源〕/ flowerLilac
 *     开淡紫主锚 0xb9a3c4〔**B−R = +11 ≥ +6 蓝紫主导——族内首蓝紫花谱**〕/
 *     flowerFade 末花淡褪近白端 0xe2dde9〔牡丹江末花帧——谱内统计变奏位非
 *     独立时点键控〕）/ 枝龄两段（twig 绿-绿褐 ↔ oldStem 灰褐-灰白——两值
 *     profile stemMaterial 单源再导出，DAG 上游 = 槽 profile）；crownBlossom
 *     /crownLeaf 两键 = 3c CROWN_PRESETS 双行消费面（**本文件 GLSL 零消费
 *     不导入**——材质/冠色分面纪律）。3a meta swatch / 3c 冠色行消费同表。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡
 *     横向重建/皮基部暗化消费面）全卡声明；vCardNrm（原始 normal——**花卡
 *     横向重建专用，仅 default 编译进**〔foliage 零重建链〕）；aSeed/aBend/
 *     aLeafRand 契约字段沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归
 *     Runtime/D20.4；**花卡 aBend 契约实值**〔卡根低 → 尖高——emitCardSpatial
 *     家族公式，3a 冻结〕；皮组 aBend/aLeafRand 恒 0）。**树高锚 = 2.80m
 *     同源**（×0.35714——profile slot-0 heightDomain [2.65, 0.3] 域中值直读
 *     〔M14 工程主窗 2–4m 中位段——裁定 9〕；锚同步轮直读涌现值无独立锚值
 *     ——3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 = SYR_WIND
 *     position.y 行 + SYR_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.024 /
 *     频率 1.30 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享
 *     同一 GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶
 *     SDF 单变体三档同体〔全缘零齿 ⇒ 无 High/Mid alpha 差分位，档差全在
 *     色层——gardenia 同判〕∥ 花序 SIMPLE 三档同体〔影 pass 不吃朵级账〕∥
 *     皮实心；v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime
 *     跨卡共享一份，koe「深度色无关」先例同款；Low default 花面壳卡同源
 *     消费——3a 花身份 Low 保留判例）。**深度片元不挂噪声库**（SDF 字符串
 *     零 facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【对列叶卡 SDF——euonymus 同语言第四消费者（Oleaceae 首例）+ 四差分位
 *   改写（卡内横向域全 ALU 零噪声，任务书待裁决位 4「对列卡复用 + SDF 差分
 *   位改写」）】结构 = viburnum VIB_LEAF_SDF 整体复制（对列轴带 ∪ 对生叶对
 *   列两层 + 两叶 ±s 严格镜像共享逐节 hash——对生科征的卡内表达，跨科链
 *   Celastraceae → Adoxaceae → Rubiaceae → **Oleaceae 第四科**），差分位：
 *   ① **卵圆-肾形 sub-1.0 宽>长轮廓（族内首张单叶宽>长卡——nandina 伞形
 *      复叶后）**：长宽比 **0.91–1.18**（真叶宽长比主带 0.85–1.1 取倒数的
 *      配对推断带——FRPS「宽常大于长」＋ FOC "usually slightly broader
 *      than long" ＋ Bean's "often considerably wider than long" 三源；肾形
 *      宽端 sub-1.0 主段 + 近等端 1.0–1.18「± as long as wide」变奏；vs
 *      euonymus 2.0–2.2 / viburnum 1.6–2.3 / gardenia 1.75–2.45 纵长带的
 *      **反向谱系位**）+ 包络峰位 v 0.45–0.52（pw 0.86–1.06 卵圆-近圆中带
 *      ——最宽处中位偏基的卵圆读向）；叶长 0.34–0.42 s 单位（中大卡档）；
 *   ② **心形-截形基（浅心形带）**：基指数 **0.74–0.62**（「基部心形、截形
 *      至近圆形或宽楔形」FRPS ＝ "subcordate or truncate to broadly cuneate"
 *      FOC + NC State "cordate bases"——包络宽基读向的浅档；cercis 深心形
 *      对位差分——深心形凹陷不建，宽基包络承载浅心形-截形带；vs viburnum
 *      宽楔 0.84–0.72 收窄一档的宽端独立带）；
 *   ③ **短凸尖-长渐尖先端（谱系位）**：先端指数 **1.12–1.34**（「顶端短凸
 *      尖至长渐尖或锐尖」FRPS ＝ "acute to long acuminate" FOC——**谱系位**：
 *      euonymus 钝圆 0.62 < viburnum 短尖钝头 0.86–0.98 < **本例 1.12–1.34**
 *      < gardenia 渐尖-骤尖 1.30–1.48 < rosa 长渐尖 1.55 的中上带）；
 *   ④ **全缘零齿载波（pittosporum 锁谱谱续——absence 锁）**：alpha 零齿
 *      载波（属句「全缘，稀分裂」FOC 属级 "entire" + NC State Entire + 照片
 *      全缘读向——种级无「全缘」二字明写三源构成记档同 gardenia；测试锁
 *      absence：族齿载波全列不进）。
 *   尺度档：对距 0.34–0.44 t 单位（**中大卡档**——euonymus 0.28–0.34 小卡
 *   密对列 ↔ gardenia 0.36–0.46 ↔ viburnum 0.44–0.54 大卡疏对列之间的中大
 *   档独立带；卡全跨度 [0,2.97] 每卡 ≈7–9 对）/ 叶仰角 0.40–0.76 rad（宽卵
 *   柔叶平展档）/ AA 坡宽 **0.024 中大卡档**（gardenia 0.022 中卡 ↔
 *   viburnum 0.028 大卡之间独立值）。**单一 SDF 变体三档同体**（全缘 ⇒ 无
 *   载波类 High-only alpha 细节；对列结构/包络/先端 = 全档身份——档差全在
 *   色层〔叶团/中脉 High only〕，gardenia 同判）。
 *   叶面色层：逐对变奏（syrLh 域——hue 中心阻尼 ∥ luma 单边混合形态；**
 *   嫩绿新叶亮端变奏**〔hab1「新叶嫩绿同展」——luma 上带 0.94–1.10 + 亮端
 *   黄绿偏置，3b 统计谱内变奏不立键——profile Unknown 记档消费〕）+ 叶团
 *   斑块（High only 1× vnoise）+ 丛内自遮蔽（冠基 0.40m 工程占位——2.8m 锚
 *   等比 0.14 挂高比，多干丛生近地面密生 branchDensityFloor 0.50 读向）+
 *   **中脉结构性弱亮 0.08**（无侧脉对数直句——不发明侧脉层〔vs gardenia
 *   侧脉 8–15 对 FRPS 直句建账、viburnum 6–8 对显著档——本种志书零句
 *   absence 记档〕）+ 对列轴带小枝绿细位 + **颜色二面**（下面淡绿——FRPS
 *   「上面深绿色，下面淡绿色」直句：背面 ×(1.10, 1.12, 1.05) 变淡〔vs
 *   gardenia 下面较暗 ×(0.86,0.89,0.92) 直句反向差分——本种淡绿端与山茶/
 *   viburnum 淡绿向同谱、幅度独立取值〕+ 背面糙度 +0.07）+ 革质-厚纸质端
 *   （roughness 0.48 革质光亮带上端——「革质或厚纸质」FRPS；透射 **0.192
 *   低透端**——gardenia 0.19 革质低透邻位独立值）。
 *
 * 【圆锥序花卡 SDF——lagerstroemia 序级三层第三消费者 + 四差分位（任务书
 *   待裁决位 3「圆锥序卡复制 + 参数改写」；方案 A 平移不变全 ALU 零噪声）】
 *   序级三层结构复制（主轴列 + 侧枝列梳 + 锥形包络 + 轴尖裸段封顶 + 沿列
 *   团链 + 主轴顶链——viburnum 复制路径续），差分位四项：
 *   ① **序形带：径长比 0.60–0.75 中段**（FRPS「近球形或长圆形」原句带——
 *      reach 基 **0.36**·pow **0.56**：lgr 窄塔 0.31/pow0.62 ↔ viburnum 宽塔
 *      0.42/pow0.50 之间的中段〔序满卡宽 2×0.36 = 0.72 s ⊂ 0.60–0.75 主带
 *      ——lgr 0.62 / vib 0.84 的中段偏窄端〕；半高保持 0.5^0.56 = 0.678 中段
 *      锥度）+ 轴尖裸段步距 1/(Nlv+0.62)（+0.55 宽塔钝顶 ↔ +0.72 窄长之间
 *      中值）+ 主轴顶链封顶带 (0.84, 0.90)（vib 0.86–0.92 ↔ lgr 0.82–0.88
 *      之间）；
 *   ② **朵级 = cos4θ 4 裂色点统计表达零承诺**（**瓣基数 4 族内首例**——
 *      FOC 属句 "lobes 4" ＝ FRPS 属句「裂片4枚」双志书；osmanthus cos4θ
 *      方法先例：z→z²→z⁴ 链 2 复乘免 atan + **014.10R 求值链守卫**〔R2 =
 *      max(dot,1e-6) 除法下限 / cos4θ 显式界 [-1,1] / pet 入参域 total 化
 *      ——gardenia 修复轮①同型〕；朵格 0.075 s（花冠展开径 ~0.8–1.6cm 推
 *      导域 + 花梗 0.5–3mm 梗隙 ÷ 序卡宽中值档）+ 朵半径 0.036–0.046 s
 *      （2·Rb ≈ 0.94–1.20cm ⊂ 展开径推导带中段——**统计表达可见性不承诺**
 *      ：@M14 花冠 1–2cm ≈0.7–1.5px 物理亚像素〔裁定 9 判读纪律〕，cercis/
 *      viburnum/osmanthus 统计档同判）+ 直角开展浅谷瓣形场（0.60 + 0.40·
 *      pow^0.62——「裂片呈直角开展，卵圆形、椭圆形至倒卵圆形」FRPS 的辐状
 *      浅缺刻读向；先端兜状内弯亚像素不承诺）；**色层不影响 alpha**（朵级
 *      真实裁切破影 pass 亚像素稳定——族判例）；**蕊 2 内藏药黄亚像素档
 *      记档不建模**（「雄蕊2，着生喉部不伸出」——absence 锁零药黄代码）；
 *   ③ **蕾-开-末三时点色变链（族内首例三时点链——转色梯度源 = 序内 tl）**：
 *      **蕾端富集靠序顶**（hab1「顶端未开紫红色花蕾 + 淡紫粉盛花」照片读向
 *      ——Step 2 裁定；圆锥序自基向顶开放时序的空间投影：蕾带 tl 梯度
 *      0.10 + 0.45·ss(0.25,0.95,tl)——序基 ~10% ↔ 序顶 ~55% 蕾占比）+ 末花
 *      淡褪**谱内统计变奏**（基位富集带 mix(0.20, 0.03,tl)——基位先开先谢
 *      的时序读向；非独立时点键控——牡丹江末花帧辅助证据不承重时相）；
 *      色链 = 蕾深紫红 bud → 开淡紫主谱 flowerLilac（**主调 ≈2/3 人口**）
 *      → 末花淡褪 flowerFade（≈12% 统计少数端）；**朵内转色零承诺**
 *      （pittosporum/gardenia 人口层场先例纪律——蕾/开/末为朵间人口统计
 *      非瓣内梯度，测试锁）；
 *   ④ **喉部深紫点弱表达位**（fl2 双问「喉部深紫点深浅对比」——朵心 r/Rb
 *      < 0.08–0.15 深紫点弱档 ×0.55〔bud 锚深紫端单源——不立新键〕，High
 *      only 近景子域；蕊 2 内藏药黄亚像素记档不建模）。
 *   Mid/Low = 花域 SIMPLE（序级三层 alpha 同源 + 团级三时点色统计——朵级
 *   cos4θ/喉部点随档去〔影 pass 同判〕；Low 花面壳卡同源消费——3a 花身份
 *   Low 保留判例）。
 *
 * 【花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修消费——统计卡
 *   花域适用面；gardenia 实现复制）】A2C 分支花域域限定（**域门
 *   step(3.0, vUv.y)——冻结 v 契约**）：`w'=min(fwidth,1)、
 *   α_out=smoothstep(αTest−0.5w', αTest+0.5w', α)` 对称窗 + 窗宽钳 1——
 *   平区 α=1 恒满覆盖（远距恢复）/ 边缘 α=0.5 恒半覆盖（AA 判定中心 = 硬阈
 *   中心 = 影 pass 中心）/ AA 带屏宽 ≤1px；叶域（vUv.y < 3.0）保持 r0.186
 *   原式逐位。注入方式 = **applyTreeFadeDither 之后的第三层 hook 包装**
 *   （fade append-only 先行保留 include 行，本层随后替换——顺序结构性）；
 *   **default 三档专属**（foliage 花域分支不编译、vUv.y 恒 < 3.0——注入 =
 *   恒选原式的死码，不注入；bark 无 alphaTest；深度材质走 #else 硬阈——
 *   WebGLShadowMap 不向 depth material 传播 alphaToCoverage，影 pass 无
 *   fwidth 平滑无侵蚀零改动）。缓存键追加 '+fat'。**单朵卡心锚定修不适
 *   用**（统计卡多行位点语义正确——flowering.md:49 明文）；**白瓣短波吸收
 *   不适用**（紫谱资产非白系——flowerFade 淡紫余韵端非白端，gardenia 白系
 *   专属修零复制）。
 *
 * 【皮语言不立号第十一例维持（裁定 7）——枝龄 v 域门控第十一式·绿嫩端档】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第十一消费者）**：v∈[6.0,
 *     6.5) 老枝灰褐-灰白 ↔ v∈[6.5,6.97] 当年生绿-绿褐（smoothstep(6.42,
 *     6.58) 中带过渡——3a 冻结编码 v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕）。
 *     色端：oldStem 0x898274（「树皮灰褐色或灰色」FRPS 直句 + 照片灰褐-
 *     灰白）↔ twig 0x5f7049（当年生绿-绿褐——hab1/hab2/lf1 三帧双问；**
 *     两段谱无中段**——嫩端绿非红紫，不触发 rosa 三段谱；euonymus 绿嫩端
 *     式同判第十一式）。
 *   - **皮孔细点身份记档不建模**（「小枝较粗，疏生皮孔」FRPS Verified 志书
 *     正句——近景亚像素档 = 身份记档注释承载 + 测试 absence 锁〔rosa 皮刺/
 *     托叶亚像素否决判例法〕；**「疏生皮孔」凸起本质几何起伏——色层伪造
 *     起伏违背 Shader/Geometry 分离，几何位归 3a 记档**）；幼部腺毛亚像素
 *     同判（FRPS「幼部密被腺毛」——absence）；苔藓/地衣不做。平滑低纹理
 *     微变 ±4% + 基部弱暗化（2.80m 锚等比 0.20–1.05m 带 ×0.35 低调弱档，
 *     High）。
 *
 * 【风动两层——2.8m M14 中大灌木档 + 卡级快颤两档卡种域路由（uv.y 阈值
 *   3.0——冻结 v 契约消费；**序卡 aBend 花面微颤取 gardenia/cercis 惯例低中
 *   频中幅档**——花序大序 10–16cm 质量惯性读向；本资产序卡为 Mid/Low 主承载
 *   〔Low 花面壳保留〕〕整丛缓摆 ~0.21Hz / 顶梢 ~2.4cm（**M14 中大灌木档**：
 *   摆幅 **0.024**——灌木缩档 0.020–0.021〔1.1–1.5m〕< 中大 0.024 < 大体量
 *   0.030〔viburnum 3–6m〕值域链带内直取；频率 **1.30**——小体量 1.35 >
 *   gardenia 1.33 > **本例 1.30** > viburnum 1.26 > 乔木 1.22 档序带内）+
 *   卡级快颤两档域路由：**花序卡 = 低中频中幅档 10–15 rad/s × ≤4.0mm**
 *   （**大序质量惯性档——gardenia 花卡档同值沿用**〔5–8cm 蜡质厚瓣与 10–
 *   16cm 密序轻瓣的质量级邻位读向；vs viburnum 花序卡 17–25 × ≤3.2 高频
 *   低幅——本例序体更大更重不取高频档〕+ aBend 契约实值）∥ **对列叶卡 =
 *   中频中幅档 12–17 rad/s × ≤4.6mm**（0.08–0.16m 对列宽卵中大卡惯量档
 *   ——euonymus/viburnum/gardenia tier 同值）；皮组 aBend 恒 0 恒静。
 *   aSeed 个体相位，hash 常数 117.341/92.617（与先例相位流去相关）。
 *   **树高锚 2.80m 同源**（×0.35714——profile slot-0 heightDomain 域中值
 *   直读，锚同步轮无独立锚值）。风动三档两卡同源不动（档间/卡间风相位
 *   一致 = 身份一致）。
 *
 * 【SYR_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位对列叶卡多数档常数转录：叶卡 ≈ 88%+ ⇒ canopy 单式 = 叶卡档）】
 *   ① 树高锚 2.80 m（倒数 0.35714——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.024（M14 中大灌木档——中大 0.024 链位直取）；③ 缓摆频率 1.30 Hz 级；
 *   ④ 整丛相位 hash 常数 117.341（偏移 5.9）；⑤ 快颤相位 hash 常数 92.617
 *   （偏移 7.7）；⑥ 叶卡幅值 0.0046（≤4.6mm）；⑦ 花序卡幅值 0.0040
 *   （≤4.0mm——大序质量惯性档）；⑧ 叶卡频率带 12.0 + 5.0（12–17 rad/s）；
 *   ⑨ 花序卡频率带 10.0 + 5.0（10–15 rad/s）；⑩ 风标 (0.894, 0.447) +
 *   下垂分量 0.18 + 法线扑 0.9。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 序级三层 alpha + 朵级 cos4θ 色层 + 三时点
 *     色变链 + 喉部深紫点 + 序轴绿褐细位 / Mid·Low 花域 SIMPLE（序级 alpha
 *     同源 + 团级三时点统计）；叶域三档同体 SDF（全缘零齿 ⇒ 无 alpha 档差）
 *     + 色层档差（High = 叶团 + 中脉 / Mid·Low = 去叶团去脉〔透射 High/Mid
 *     保留〕/ Low = 去透射，片元 Mid·Low 零噪声）。'+fat' 补偿三档追加
 *     （Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀——gardenia 同判全注入）。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶色两卡同源冻结）；花域
 *     分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 基部弱暗化；Mid = 平滑微变 + 两段
 *     分置（暗化随档去——中距身份 = 枝龄两段色分置）；Low = 色调均值化 +
 *     两段分置（远距剪影项三档保留——冠缘绿嫩梢 vs 灰褐老干），零噪声采样。
 *   - depth：叶卡 SDF 单变体三档同体 + 花序 SIMPLE 三档同体 + 皮组实心守卫
 *     （aLeafRand ≡ 0 → step(0.0001) mix + v≥6.0 域守卫双保险——platanus
 *     恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'syringa:canopy'[:level][:preset]（default 三档
 *     × '+dither+fat'〔fade + 014.10R 补偿两层追加〕/ foliage 三键 ×
 *     '+dither'）+ 'syringa:bark'[:level] +dither + depth 3 键裸 = 12 键全异
 *     （syringa 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3×
 *     + 对列 SDF（lattice + 包络 pow×2 + |s| 镜像 ≈ 3×）+ 色合成（变奏/两面
 *     差/中脉/透射 ≈ 2×）≈ **8×**；花路径 = 序级 strand（4× sin-hash + 格点
 *     ALU ≈ 6×）+ 朵级 cos4θ（z⁴ 链 2 复乘 + 格 hash ≈ 1.5×）+ 色合成（三时
 *     点链 + 喉点 + skel ≈ 1.5×）≈ **9×** → 取 **9×**（花路径）；Mid ≈ 5×
 *     / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 ALU ≈ 1.5× ≈ **4.5×** /
 *     Low ≈ 1×；
 *   - 深度片元 = 对列 SDF + 序级 strand 纯 ALU ≈ **6×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（对列卡 ±s 镜像折叠 + 序卡 cos4θ 复数幂双免 atan）。
 *
 * 【镜像偏离记档（vs viburnum/gardenia/lagerstroemia/osmanthus 复制源——
 *   简报明示项，非契约破例）】
 *   ① vs viburnum（同组合主源）：**preset 方向反转**（default = 双域盛花 /
 *     foliage = 叶域 only——vs viburnum default = 叶域 only / blossom = 双域
 *     ；卡序惯例第七例的 gardenia 型路由）；**序形中段**（reach 0.36/pow0.56
 *     + 裸段 +0.62 + 封顶 0.84–0.90——vs 宽塔 0.42/pow0.50/+0.55/0.86–0.92
 *     ）；**朵级 cos4θ**（vs cos5θ——瓣基数 4 族内首例）；**三时点色变链**
 *     （vs 白→黄白两时点 age 场——蕾/开/末三端 + 序顶蕾富集方向〔viburnum
 *     新花白端序上位富集 vs 本例蕾深紫红序顶富集——同为 tl 梯度源、富集
 *     端语义相反〕）；**全缘零齿**（vs 上部浅波弱齿 53.41——absence）；**
 *     sub-1.0 宽>长轮廓**（vs 纵长 1.6–2.3——族内反向谱系位首张单叶）；**
 *     心形-截形宽基 0.74–0.62**（vs 宽楔 0.84–0.72）；**先端 1.12–1.34**
 *     （vs 短尖钝头 0.86–0.98 上移一档半）；**花序卡快颤低中频中幅 10–15 ×
 *     ≤4.0**（vs 高频低幅 17–25 × ≤3.2——大序质量惯性档）；**风动 M14 档
 *     0.024/1.30**（vs 大体量 0.030/1.26）。
 *   ② vs gardenia（014.10R 管线源）：**统计卡位点阵保留**（方案 A 平移不
 *     变——单朵卡心锚定修不适用）；**fat 补偿消费**（default 三档 '+fat'
 *     ——花域 0.03 坡宽同侵蚀面）；**白瓣短波吸收零复制**（紫谱非白系）；
 *     **求值链守卫同型**（R2 下限 / cos 显式界 / pow 入参 total 化）。
 *   ③ vs lagerstroemia（序级三层首例）：中段序形参数带（见 ①）+ 朵级降为
 *     纯色层（lgr 3–4cm 朵粒 alpha 承载 vs 本例 1–2cm 统计色点）+ 无皱波无
 *     爪无蕊显（lgr 减法位同判续）。
 *   ④ vs osmanthus（cos4θ 方法先例）：z⁴ 链同式 + **014.10R 守卫硬化**
 *     （cos4 clamp [-1,1] + pet clamp——osmanthus 先例裸式未硬化，族门复核
 *     候选记档）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 卵圆-肾形包络为归一坐标固定帧（真叶宽长比 0.85–1.1 全谱带由 3a 卡幅
 *      域承载——SDF 侧零逐卡 aspect 通道，族先例同判）；
 *   ② 花冠管立面（细管 0.8–1.7cm × 4 裂开展）不建模——卡面朵级统计色点
 *      承载（统计档零承诺纪律）；
 *   ③ 蕾/开/末三时点人口配比为工程统计谱（无频谱权威——hab1 单帧统计态
 *      读向 + 牡丹江末花帧辅助；族门视觉复核候选）；
 *   ④ 皮孔细点/幼部腺毛亚像素不建模（身份记档——rosa 亚像素否决判例法）；
 *   ⑤ 侧脉层不建（志书零句——vs gardenia/viburnum 侧脉直句建账的 absence
 *      差分；中脉结构性弱亮保留）；
 *   ⑥ 芳香（FRPS 用途句 + NC State Fragrant）非视觉身份轴记档不建模
 *      （osmanthus/gardenia 先例链）；
 *   ⑦ 白丁香 var. alba 域外记档（裁定 5——presets 主锚原种紫花谱钉死）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——本 Step 消费侧结论；**3a 已
 *   落地 syringaGeometry（2026-10-18 并行交付），以下各项本会话收口**）】
 *   ① **SYRINGA_FLOWER_CARD_W_MID〔已收口〕**：3a 派生 (0.10 + 0.16)/2 =
 *      **0.13**（序卡宽域中值——单域直取中值沿 gardenia 同型 DAG）✓ import
 *      再导出禁双写（测试锁 === import 恒等）；SDF 朵级尺度物理映射复验：
 *      朵格 0.075 × 0.13 ≈ 0.98cm、朵径 2·Rb 0.036–0.046 × 0.13 ≈ 0.94–
 *      1.20cm ⊂ 展开径 0.8–1.6cm 推导带中段——零回调；
 *   ② **SYR_FLOWER_ASP〔已收口〕**：= 1/0.675（3a PANICLE_RATIO 带 0.60–
 *      0.75 中值 0.675 倒数——逐卡 ratio 变化 vs 材质恒带中值 ≤11% ∈ 中段
 *      参差读向内，viburnum 同型对账口径）；
 *   ③ 三域 v 域表：叶 [0,2.97] ∥ 序卡 [3.0,5.95] ∥ 皮 6.0+ageNorm·0.97 ✓
 *      与 3a LEAF_UV_V / FLOWER_UV_V 常量及 Step 2 契约逐位一致；
 *   ④ 卡种 u 语义：对列叶 u = 卡内横向 0–1 空间坐标（3a 注释明示 r0/t0 左缘
 *      0 → r1/t1 右缘 1 + 逐卡相位宿主 aLeafRand）/ 序卡 u = 逐卡相位（3a
 *      注释明示**统计卡——014.10R 单朵卡心锚定修不适用 + 方案 A 周期前提
 *      成立，横向空间坐标由本文件位置投影重建**）✓ 与材质实现逐位对齐；
 *   ⑤ SYRINGA_FLOWER_SHELL_Q：3a 导出 = FLOWER_SHELL_Q 0.72 ✓ **材质侧零
 *      消费**（几何路由门语义——挂点第七式入门判定；SDF/色层无消费位，本
 *      文件不 import——记档防对账遗漏）；
 *   ⑥ 皮组 aBend/aLeafRand 恒 0 ✓（深度实心守卫双保险前提——3a 皮路不写
 *      rand 同族先例）。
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
 *   default=盛花紫花雾混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   SYRINGA_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚直读
 *   profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { SYRINGA_FLOWER_CARD_W_MID } from './syringaGeometry'; // 冻结接口（3a 并行交付——按冻结名 import，合并对账归主会话）
import {
  SYRINGA_PRESET_COLOR_ANCHORS,
  SYRINGA_SLOT0_PROFILE,
  type SyringaPresetColorAnchors,
} from './syringaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`syringa 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile / 几何单源 import——DAG 上游 = syringaShapeProfile /
//    syringaGeometry）──────────────────────────────────────────────────────────────

/**
 * 序卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * syringaGeometry 派生 = (0.10 + 0.16)/2 = **0.13**〔PANICLE_LEN 0.10–0.16
 * 单域直取中值——沿 gardenia 同型 DAG〕；序尺度 4–16(–20) cm 序长域 × 径长
 * 比 0.60–0.75 → 卡水平宽 0.06–0.12 档。本文件零本地数值零双写——测试锁
 * import 恒等；合并对账项①已收口见模块头）。
 */
export { SYRINGA_FLOWER_CARD_W_MID };

/** 序卡各向同性比（t 域单位→s 卡宽单位折算）：卡长/卡宽 = 1/0.675（**序形
 *  径长比主带 0.60–0.75 带中值 0.675 倒数**——3a syringaGeometry
 *  PANICLE_RATIO 两域常量带〔0.60 + span 0.15〕中值；**合并对账①已收口
 *  （2026-10-18）**：逐卡 ratio 0.60–0.75 变化 vs 材质恒带中值 ≤11% ∈ 中段
 *  参差读向——viburnum 同型对账口径） */
const SYR_FLOWER_ASP = 1 / 0.675;

/** 对列叶卡各向同性比（t 单位→卡内横向单位折算）：卡长/卡宽 = 1/0.85（对列卡
 *  家族冻结比——euonymus/viburnum/gardenia 链沿用第四消费者；本地常量：简报
 *  未冻结叶卡比接口） */
const SYR_CARD_ASP = 1 / 0.85;

/** 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值
 *  **2.80m** 同源直读（[2.65, 0.3] → 2.80——M14 工程主窗 2–4m 中位段〔裁定
 *  9〕；锚同步轮直读涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调） */
const SYR_TREE_HEIGHT = SYRINGA_SLOT0_PROFILE.heightDomain[0] + SYRINGA_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——SYRINGA_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = syringaShapeProfile 冻结表——八键中六键材质侧
//    消费〔crownBlossom/crownLeaf = 3c 冠色行消费面本文件零导入〕）──────────────

export { SYRINGA_PRESET_COLOR_ANCHORS };
export type { SyringaPresetColorAnchors };

/** 叶卡基色：上面深绿 #2e5947（leaf——default/foliage 两卡同源；「上面深绿色」FRPS + "dark bluish-green" NC State——G−R = 43 深绿 + B−R = 25 bluish 尾） */
export const SYRINGA_LEAF_CARD_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.leaf;
/** 开淡紫主锚 #b9a3c4（flowerLilac——B−R = +11 ≥ +6 蓝紫主导族内首例；default 卡谱开瓣主位 ≈2/3 人口） */
export const SYRINGA_FLOWER_LILAC_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.flowerLilac;
/** 末花淡褪近白端 #e2dde9（flowerFade——牡丹江末花帧；三时点链末端谱内统计变奏 ≈12% 少数端，非独立时点键控） */
export const SYRINGA_FLOWER_FADE_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.flowerFade;
/** 蕾深紫红端 #7d3863（bud——bud/hab1 双问「深紫红纺锤蕾→淡紫花」+「顶端未开紫红色花蕾」；序内 tl 梯度蕾端锚〔序顶富集〕+ 喉部深紫点同锚单源） */
export const SYRINGA_BUD_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.bud;
/** 当年生嫩枝绿-绿褐 #5f7049（twig——profile stemMaterial 单源再导出；枝龄门控嫩端 + 对列轴带细位） */
export const SYRINGA_TWIG_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰褐-灰白 #898274（oldStem——profile stemMaterial 单源再导出；枝龄门控老端 + bark 基色记账位） */
export const SYRINGA_OLD_STEM_COLOR = SYRINGA_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a SYRINGA_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type SyringaMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(SYRINGA_LEAF_CARD_COLOR);
const flowerLilacLinear = new THREE.Color(SYRINGA_FLOWER_LILAC_COLOR);
const flowerFadeLinear = new THREE.Color(SYRINGA_FLOWER_FADE_COLOR);
const budLinear = new THREE.Color(SYRINGA_BUD_COLOR);
const twigLinear = new THREE.Color(SYRINGA_TWIG_COLOR);
const oldStemLinear = new THREE.Color(SYRINGA_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 M14 中大灌木档（aSeed 个体相位）+ 卡级快颤两档**卡种
 * 域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花序卡**低中频中幅**（10–16cm
 * 大序质量惯性档——gardenia 花卡档同值沿用〔10–15 rad/s × ≤4.0mm〕；vs
 * viburnum 花序卡高频低幅 17–25 × ≤3.2——本例序体更大更重不取高频档；本资产
 * 序卡为 Mid/Low 主承载〔Low 花面壳保留〕）/ 对列叶卡中频中幅（0.08–0.16m
 * 对列宽卵中大卡惯量档——euonymus/viburnum/gardenia tier 同值）。公式方法沿
 * 先例验收配方；数值记档：hash 常数 117.341/92.617（与先例相位流去相关）+
 * 树高锚 **2.80m 同源**（×0.35714——profile slot-0 heightDomain 域中值直读；
 * 摆幅 0.024 / 频率 1.30 为绝对物理量不随锚联动——M14 中大灌木档：灌木缩档
 * 0.020–0.021 < 中大 0.024 < 大体量 0.030 值域链带内直取）。
 */
const SYR_WIND = /* glsl */ `
// syringa wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float syrWindPhase = fract(sin(aSeed * 117.341 + 5.9) * 43758.5453);
float syrWindH = clamp(position.y * ${fmt(1 / SYR_TREE_HEIGHT)}, 0.0, 1.0); // /2.80m 同源锚（profile slot-0 heightDomain [2.65, 0.3] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float syrSway = syrWindH * syrWindH * 0.024 * sin(uTime * 1.30 + syrWindPhase * 6.28318 + syrWindH * 1.4); // 摆幅 0.024 M14 中大灌木档（灌木缩档 0.020–0.021 < 中大 0.024 < 大体量 0.030——值域链带内直取）/ 频率 1.30（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花序档但 aBend ≡ 0 恒静）：花序卡低中频中幅（10–16cm 大序质量惯性档 10–15 rad/s × ≤4.0mm——gardenia 花卡档同值沿用 + aBend 契约实值）/ 对列叶卡中频中幅（0.08–0.16m 对列宽卵中大卡惯量 12–17 rad/s × ≤4.6mm——euonymus/viburnum/gardenia tier 同值）
float syrIsFlower = step(3.0, uv.y);
float syrFlutterPhase = fract(sin((aSeed + aLeafRand) * 92.617 + 7.7) * 43758.5453);
float syrFlutterAmp = mix(0.0046, 0.0040, syrIsFlower); // 中频中幅 ≤4.6mm（对列宽卵中大卡）/ 低中频中幅 ≤4.0mm（花序卡——大序质量惯性档）
float syrFlutterW = mix(12.0 + 5.0 * syrFlutterPhase, 10.0 + 5.0 * syrFlutterPhase, syrIsFlower); // 12–17 / 10–15 rad/s 两档（花序频率低——大序质量惯性）
float syrFlutter = aBend * syrFlutterAmp * sin(uTime * syrFlutterW + syrFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (syrSway + syrFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(syrSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * syrFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const SYR_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 对列宽卵-肾形叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────

/**
 * 紫丁香对生叶对列覆盖率·全缘版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u − 0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）** / v 域
 * [0, 2.97] 原始坐标平移不变；逐卡 hash 源 = **aLeafRand**）：euonymus 对列
 * 卡同语言第四消费者（**Oleaceae 首例**）——对列轴带 ∪ 对生叶对列两层 + 两叶
 * ±s 严格镜像（共享逐节 hash——对生科征的卡内表达〔decussate 十字交互对生成
 * 对，K10 = 5 对归 3a〕）；四差分位 = **卵圆-肾形 sub-1.0 宽>长轮廓**（长宽比
 * 0.91–1.18——**族内首张单叶宽>长卡**〔nandina 伞形复叶后〕：FRPS「宽常大于
 * 长」三源；包络峰 v 0.45–0.52 中带）+ **心形-截形宽基 0.74–0.62**（浅心形
 * 带——cercis 深心形对位差分）+ **短凸尖-长渐尖先端 1.12–1.34**（谱系中上带
 * ）+ **全缘零齿载波**（pittosporum 锁谱谱续——alpha 零载波，absence 锁）；
 * **零 facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译暴雷——保护
 * 性约束）**；返回近似符号距离的覆盖率坡（edge/0.024——中大卡 AA 口径：
 * gardenia 0.022 中卡 ↔ viburnum 0.028 大卡之间独立值）。out 参四通道无条件
 * 覆写（X4000 口径——深度调用以哑元接收）。**单一变体三档同体**（全缘 ⇒ 无
 * 载波类 High-only alpha 差分位；对列结构/包络/先端 = 全档身份——档差全在
 * 色层，gardenia 同判）。
 */
const SYR_LEAF_SDF = /* glsl */ `
float syrLeafAlpha(vec2 syrUv, float syrR, out float syrLw, out float syrLv, out float syrLh, out float syrAx) {
  syrLw = 0.0; syrLv = 0.5; syrLh = 0.0; syrAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float syrS = syrUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中；对生 ±s 镜像语义直接承载）
  float syrT = syrUv.y; // 原始域坐标 [0,2.97]（平移不变场——卡内任意 v 基位统计等价，对 3a 卡 v 基位稳健）
  // 对生叶对列：对距 0.34–0.44 t 单位（中大卡档——euonymus 0.28–0.34 小卡密对列 ↔ gardenia 0.36–0.46 ↔ viburnum 0.44–0.54 大卡疏对列之间的中大档独立带；卡全跨度 [0,2.97] 每卡 ≈7–9 对；逐卡常数 hash 源 = aLeafRand）+ 基位相位平移（任意卡窗统计等价）
  float syrSig = 0.34 + 0.10 * fract(syrR * 9.1 + 0.27);
  float syrT0 = fract(syrR * 5.13) * syrSig;
  float syrK = floor((syrT - syrT0) / syrSig + 0.5);
  float syrTk = syrK * syrSig + syrT0; // 最近对生节位
  float syrH = fract(sin(syrK * 297.3 + 23.1 + syrR * 9.1) * 43758.5453); // 逐节（对生对单位）hash——aLeafRand 通道（uv.u 空间坐标不承载逐卡常数）
  float syrPresent = step(0.04, fract(syrH * 7.1)); // 96% 节位有对（缺席 = 节间裁穿——簇内孔隙）
  // 对列轴带（对生对的着轴短枝——通贯卡窗连续细带；色层小枝绿细位消费）
  float syrAxW = 0.022 + 0.008 * fract(syrR * 7.17);
  float syrAxE = syrAxW - abs(syrS);
  syrAx = step(0.0, syrAxE); // 轴带罩（色层小枝绿细位消费）
  // 对生叶对（两叶 ±s 严格镜像 = |s| 折算进 +叶帧——共享 lean/长/宽/包络相位的逐节 hash = 对生科征卡内表达）
  float syrLean = 0.40 + 0.36 * fract(syrH * 3.17); // 叶仰角 0.40–0.76 rad（约 23–44°——宽卵柔叶平展档 vs euonymus 0.45–0.85）
  float syrLL = 0.34 + 0.08 * fract(syrH * 5.31); // 叶长 0.34–0.42 s 单位（中大卡档）
  float syrAsp = 0.91 + 0.27 * fract(syrH * 4.71); // 长宽比 0.91–1.18（**sub-1.0 宽>长主段 + 近等端**——FRPS「宽常大于长」三源；族内首张 sub-1.0 单叶卡〔nandina 伞形复叶后〕：vs euonymus 2.0–2.2 / viburnum 1.6–2.3 / gardenia 1.75–2.45 纵长带的反向谱系位；profile leafAspect 域对齐）
  float syrHw = syrLL / (2.0 * syrAsp); // 半宽极值（Asp < 1 主段 ⇒ 宽 > 长——肾形-宽卵端身份锚）
  float syrPw = mix(0.86, 1.06, fract(syrH * 6.13)); // 卵圆↔近圆逐对变奏（峰 v 0.45–0.52 中带——最宽处中位偏基的卵圆读向；「卵圆形至肾形」FRPS）
  float syrEb = mix(0.74, 0.62, fract(syrH * 8.31)); // 基指数 0.74–0.62（**心形-截形宽基浅带**——「基部心形、截形至近圆形或宽楔形」+ "subcordate or truncate" + "cordate bases" 三源；cercis 深心形对位差分——深凹不建宽基包络承载；vs viburnum 宽楔 0.84–0.72 宽端独立带）
  vec2 syrDt = vec2(abs(syrS), (syrT - syrTk) * ${fmt(SYR_CARD_ASP)}); // 节位相对量（|s| 对生镜像折叠进 +叶帧；t ×ASP = 家族名义各向同性折算——对列卡冻结比 1/0.85）
  vec2 syrA = vec2(cos(syrLean), sin(syrLean)); // 叶轴（+叶帧——−叶为其镜像）
  float syrXp = dot(syrDt, syrA); // 沿叶轴（0 节位 → L 叶尖；节位后方负值经 v clamp 裁）
  float syrYp = abs(dot(syrDt, vec2(-syrA.y, syrA.x))); // 横叶轴
  float syrV = clamp(syrXp / syrLL, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float syrApex = 1.12 + 0.22 * fract(syrH * 7.39); // 先端指数 1.12–1.34（短凸尖-长渐尖带——「顶端短凸尖至长渐尖或锐尖」FRPS ＝ "acute to long acuminate" FOC；谱系位：viburnum 钝头 0.86–0.98 < 本例 < gardenia 渐尖-骤尖 1.30–1.48 的中上带）
  float syrEnvSin = sin(3.14159 * pow(syrV, syrPw));
  float syrEnv = syrHw * pow(syrEnvSin, mix(syrEb, syrApex, smoothstep(0.30, 0.94, syrV))); // 包络：心形-截形宽基 → 短凸尖-长渐尖先端
  float syrEdge = mix(-1.0, syrEnv - syrYp, syrPresent); // 全缘零齿载波（属句「全缘，稀分裂」+ FOC "entire" + NC State Entire——种级无明写三源构成记档同 gardenia；pittosporum 锁谱谱续：alpha 零载波，族齿载波全列不进）
  syrLw = mix(0.0, clamp(syrYp / max(syrHw, 0.0001), 0.0, 1.5), syrPresent); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉色层消费；014.10 修复轮除法下限守卫）
  syrLv = mix(0.5, syrV, syrPresent); // 叶内纵向（脉色层消费；结构外 0.5 中性）
  syrLh = mix(0.0, syrH, syrPresent); // 逐节 hash（变奏色层消费）
  return clamp(max(syrAxE, syrEdge) / 0.024 + 0.5, 0.0, 1.0); // alpha = 轴带 ∪ 叶对（坡宽 0.024——中大卡 AA 口径，三档同步）
}
`;

// ── 圆锥序花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────

/**
 * 圆锥序花卡结构核心（**lagerstroemia 序级三层第三消费者 + 中段序形参数改写**
 * ——方案 A 平移不变全 ALU 零噪声）：横向重建 syrFSpread + 三层结构 syrFStrand
 * （主轴列 + 侧枝列梳 + 锥形包络 + 沿列团链 + 主轴顶链）。返回合成 edge（近似
 * 符号距离）；**out 五通道 = 朵级色场输入（最近团归属 hash/团内坐标/团粒半径/
 * 序内竖向 tl）+ 结构骨架罩 skel**——单返回主值 + out 通道无条件覆写（X4000
 * 口径——哑元调用零回读安全）。**序内竖向 tl = 卡锚定归一 (t−3.0)/2.95**
 * （3a 单卡单序全跨度 v 3.0 序基 → 5.95 序顶——viburnum 同型契约；tl 卡锚定
 * 零基位方差——任意卡统计恒等的结构性保证；**三时点色变链梯度源**〔蕾端富集
 * 靠序顶——tl ↑ ⇒ 蕾带 ↑〕）。中段序形差分：reach **0.36**·pow **0.56**
 * （lgr 窄塔 0.31/pow0.62 ↔ viburnum 宽塔 0.42/pow0.50 之间的中段〔序满卡宽
 * 0.72 s ⊂ 径长比主带 0.60–0.75——FRPS「近球形或长圆形」原句带〕）+ 轴尖
 * 裸段步距 1/(Nlv+0.62)（+0.55 ↔ +0.72 中值）+ 主轴顶链封顶 (0.84, 0.90)。
 */
const SYR_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花序卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/序卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提〔3a 花序卡法线恒水平——前提结构性成立〕；
// ±号对 |s| 结构无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float syrFSpread(vec3 syrFWPos, vec3 syrFWNrm) {
  return dot(syrFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), syrFWNrm))) / ${fmt(SYRINGA_FLOWER_CARD_W_MID)};
}
// 三层结构（任务书待裁决位 3——序级结构复制 lgr/viburnum + 中段序形/4 裂朵级/三时点色变链差分）：①主轴列（竖直——
// 序直立读向〔FRPS「圆锥花序直立」双志书〕）+ 侧枝列梳（3–5 级 hash——密花多层位）②锥形包络（径长比 0.60–0.75 中段——
// reach 0.36 pow0.56 中段锥度 + 逐级参差 ±）③沿列团链（密花小聚伞团并团连续链 + 基段密化 + 94%/92% 存在断口）。全 ALU 零噪声（inline sin-hash——深度同源红线）。
float syrFStrand(float syrFS, float syrFT, float syrFPh, out float syrFBh, out vec2 syrFBp, out float syrFBRt, out float syrFSkel, out float syrFTl) {
  syrFBh = 0.0; syrFBp = vec2(1.0, 0.0); syrFBRt = 0.06; syrFSkel = 0.0; syrFTl = 0.0; // 无条件覆写基线（X4000 口径——结构外中性）
  // ① 主轴列梳：竖直主轴间距 1.02–1.12 s 单位（≈一卡一序——序卡宽域中值归一）；逐卡相位错位（u 相位通道）
  float syrFSig = 1.02 + 0.10 * fract(syrFPh * 9.1 + 0.27);
  float syrFU = syrFS - syrFPh * 0.63;
  float syrFTc = syrFU / syrFSig;
  float syrFK = floor(syrFTc + 0.5);
  float syrFL = (syrFTc - syrFK) * syrFSig; // 距最近主轴有符号横向距离（s 单位）
  float syrFH = fract(sin(syrFK * 297.3 + 23.7 + syrFPh * 9.1) * 43758.5453); // 逐序 hash
  syrFTl = (syrFT - 3.0) / 2.95; // 序内竖向局部坐标（0 = 序基 → 1 = 序顶——卡锚定归一：3a 单卡 = 单序全跨度 v 3.0→5.95；三时点色变链梯度源〔蕾端富集靠序顶——tl ↑ ⇒ 蕾带 ↑〕）
  float syrFAxisW = 0.024 + 0.008 * fract(syrFH * 7.17); // 主轴带宽（序轴硬——中轴细带；vs 叶卡轴带独立参数）
  float syrFAxis = syrFAxisW - abs(syrFL);
  // ①b 侧枝列梳：3–5 级（hash——密花多层位〔每序 30–100 朵 hab1 双问〕）锥形分布 + 微垂斜线（侧枝自轴向外斜展微下垂——lgr 同型）
  float syrFNlv = 3.0 + floor(2.0 * fract(syrFH * 5.17));
  float syrFLvs = 1.0 / (syrFNlv + 0.62); // 级位步距（顶部轴尖裸段中值——宽塔 +0.55 ↔ 窄长 +0.72 之间）
  float syrFLvj = floor(syrFTl / syrFLvs + 0.40);
  float syrFLvc = (syrFLvj + 0.40) * syrFLvs; // 最近级位 tl
  float syrFLvh = fract(sin((syrFK * 7.0 + syrFLvj) * 311.7 + syrFPh * 5.3) * 43758.5453); // 逐级 hash
  float syrFReach = 0.36 * pow(max(0.0, 1.0 - syrFLvc), 0.56) * (0.88 + 0.22 * fract(syrFLvh * 5.11)); // ②锥形包络（径长比 0.60–0.75 中段——基 reach 0.36 + pow0.56 中段锥度〔lgr 0.31/pow0.62 窄塔 ↔ vib 0.42/pow0.50 宽塔〕；序满卡宽 2×0.36 = 0.72 s ⊂ 主带；逐级参差 ±）
  float syrFDroop = 0.10 + 0.08 * fract(syrFLvh * 7.31); // 微垂斜率（t/s——侧枝斜展下垂）
  float syrFLatD = abs(syrFTl - syrFLvc + syrFDroop * abs(syrFL)) * ${fmt(SYR_FLOWER_ASP)}; // 距侧枝斜线（s 单位——ASP t→s 折算）
  float syrFLatHalf = 0.020 + 0.010 * fract(syrFLvh * 9.13); // 侧枝带半宽
  float syrFLatIn = smoothstep(0.0, 0.03, syrFReach - abs(syrFL)) * step(0.08, fract(syrFLvh * 3.71)); // 包络门控 + 92% 级有侧枝（缺席 = 参差断口）
  float syrFLat = mix(-1.0, syrFLatHalf - syrFLatD, syrFLatIn);
  // ③ 沿列团链——密花小聚伞团并团连续链（团距 < 团径——连续密覆；基段密化 ×0.55 = 低级枝分枝密读向承 lgr）
  float syrFBspBase = 0.090 + 0.025 * fract(syrFLvh * 9.07);
  float syrFBsp = mix(syrFBspBase * 0.55, syrFBspBase, smoothstep(0.30, 0.55, syrFLvc)); // 团距（s 单位——密花覆序带〔30–100 朵/序〕）
  float syrFBk = floor(abs(syrFL) / syrFBsp + 0.5);
  float syrFBuj = (syrFBk + 0.15 + 0.7 * fract(syrFLvh * 4.17 + syrFBk)) * syrFBsp; // 团位沿枝 hash 抖动
  float syrFBhc = fract(sin((syrFK * 13.7 + syrFBk * 71.3 + syrFLvj * 7.0) + syrFPh * 9.1) * 43758.5453); // 逐团 hash（侧枝链——局部名 hc 避让 out 通道）
  float syrFBt = syrFLvc - syrFDroop * syrFBuj + (syrFBhc - 0.5) * 0.05; // 团心竖向（含抖动）
  float syrFBd = length(vec2(abs(syrFL) - syrFBuj, (syrFTl - syrFBt) * ${fmt(SYR_FLOWER_ASP)})); // 团心距（s 单位）
  float syrFBRtc = 0.125 + 0.04 * fract(syrFBhc * 5.13); // 团粒半径 0.125–0.165 s（聚伞小团——密花团级 alpha 粒度；局部名 Rtc 避让 out 通道）
  float syrFBIn = syrFLatIn * step(0.05, fract(syrFBhc * 3.19)) * smoothstep(0.0, 0.02, syrFReach - syrFBuj); // 枝上 + 95% 团存在 + 包络内（参差收边源）
  float syrFBlob = mix(-1.0, syrFBRtc - syrFBd, syrFBIn);
  // ③b 主轴顶链（轴端成序读向——上段沿轴团链；止于轴尖裸段 1−ss(0.84,0.90,at)——中段封顶带〔vib 0.86–0.92 ↔ lgr 0.82–0.88 之间〕）
  float syrFAbsp = 0.14 + 0.03 * fract(syrFH * 8.13);
  float syrFAk = floor(syrFTl / syrFAbsp + 0.5);
  float syrFAh = fract(sin((syrFK * 17.3 + syrFAk * 53.1) + syrFPh * 9.1) * 43758.5453); // 逐团 hash（轴链）
  float syrFAt = (syrFAk + 0.2 + 0.6 * fract(syrFAh * 3.17)) * syrFAbsp;
  float syrFAd = length(vec2(syrFL, (syrFTl - syrFAt) * ${fmt(SYR_FLOWER_ASP)}));
  float syrFARt = 0.105 + 0.035 * fract(syrFAh * 5.13);
  float syrFAIn = smoothstep(0.10, 0.18, syrFAt) * (1.0 - smoothstep(0.84, 0.90, syrFAt)) * step(0.05, fract(syrFAh * 3.19)); // 上段门控 + 轴尖裸段封顶 + 95% 团存在
  float syrFAxisBlob = mix(-1.0, syrFARt - syrFAd, syrFAIn);
  // 结构骨架罩（序轴 + 侧枝带——序轴/花梗绿褐细位消费通道）+ 团级最近团归属（edge 大者为团主——链归属）
  syrFSkel = max(smoothstep(-0.004, 0.004, syrFAxis), syrFLatIn * smoothstep(-0.004, 0.004, syrFLat));
  float syrFAx = step(syrFBlob, syrFAxisBlob); // 1 = 主轴团
  syrFBh = mix(syrFBhc, syrFAh, syrFAx);
  syrFBRt = mix(syrFBRtc, syrFARt, syrFAx);
  syrFBp = mix(vec2(syrFL - sign(syrFL) * syrFBuj, (syrFTl - syrFBt) * ${fmt(SYR_FLOWER_ASP)}), vec2(syrFL, (syrFTl - syrFAt) * ${fmt(SYR_FLOWER_ASP)}), syrFAx); // 团内坐标（s 单位，ASP 折算）
  return max(max(syrFAxis, syrFLat), max(syrFBlob, syrFAxisBlob)); // 合成 edge（坡宽 0.03 序缘级——花卡同档）
}
`;

/**
 * 圆锥序覆盖率（High 全形）：alpha = 序级三层结构（主轴列 + 侧枝列 + 团链——
 * 单一来源核心 syrFStrand）；朵级辐状 4 裂场为**色层**（**1–2cm 统计档零承诺
 * ——@M14 花冠 ≈0.7–1.5px 物理亚像素〔裁定 9〕，osmanthus/viburnum 纪律对位
 * ：朵级统计表达、可见性不承诺**；不影响 alpha：朵级真实裁切破影 pass 亚像素
 * 稳定，族判例）+ **蕾-开-末三时点色变链**（族内首例三时点链——梯度源 = 序内
 * tl，蕾端富集靠序顶〔hab1「顶端未开紫红色花蕾」照片读向——Step 2 裁定〕；
 * 朵内转色零承诺——蕾/开/末为朵间人口统计非瓣内梯度，pittosporum/gardenia
 * 人口层场先例纪律）。四瓣免 atan（复数幂 z⁴ 实部/|z|⁴ = cos4θ——osmanthus
 * 方法先例 + **014.10R 求值链守卫**：R2 除法下限 + cos4 显式界 + pet 入参域
 * total 化）；瓣形场 = 直角开展浅谷（0.60 + 0.40·pow^0.62——「裂片呈直角开展
 * ，卵圆形、椭圆形至倒卵圆形」FRPS 的辐状浅缺刻读向；先端兜状内弯亚像素不
 * 承诺）；**蕊 2 内藏药黄亚像素档记档不建模**（absence——零药黄代码）；**喉
 * 部深紫点弱表达位**（fl2 双问——朵心 r/Rb 0.08–0.15 深紫点弱档，bud 锚单源
 * ，High only）。out 参四通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 * 零 facVnoise（深度同源红线）。
 */
const SYR_FLOWER_ALPHA = /* glsl */ `
float syrFlowerAlpha(vec2 syrFUv, float syrFS, float syrFRand, out float syrFBud, out float syrFFade, out float syrFTint, out float syrFThroat) {
  syrFBud = 0.0; syrFFade = 0.0; syrFTint = 1.0; syrFThroat = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float syrFT = syrFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float syrFPh = syrFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约·方案 A 周期场）
  float syrFBh; vec2 syrFBp; float syrFBRt; float syrFSkel; float syrFTl;
  float syrFEdge = syrFStrand(syrFS, syrFT, syrFPh, syrFBh, syrFBp, syrFBRt, syrFSkel, syrFTl);
  // 朵级格（色层——1–2cm 统计档）：格距 0.075 s（花冠展开径 ~0.8–1.6cm 推导域 + 花梗 0.5–3mm 梗隙 ÷ 序卡宽中值档）+ 团内门控（格点链场 ≥0）+ 92% 格有朵（8% 留白——序内透隙）
  float syrFBs = 0.075;
  float syrFBx = floor(syrFS / syrFBs + 0.5) * syrFBs;
  float syrFBy = floor(syrFT / syrFBs + 0.5) * syrFBs;
  float syrFDh; vec2 syrFDp; float syrFDRt; float syrFDSk; float syrFDTl; // 哑元 out 参（callee 无条件覆写 + 朵级路径零回读）
  vec4 syrFChc = vec4(syrFStrand(syrFBx, syrFBy, syrFPh, syrFDh, syrFDp, syrFDRt, syrFDSk, syrFDTl), 0.0, 0.0, 0.0); // 格点链场（x = edge）
  vec2 syrFBp2 = vec2(syrFS - syrFBx, (syrFT - syrFBy) * ${fmt(SYR_FLOWER_ASP)}); // 朵内坐标（各向同性折算）
  float syrFD2 = length(syrFBp2);
  float syrFBh2 = fract(sin((syrFBx * 127.1 + syrFBy * 311.7) + syrFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡序排布差异）
  float syrFIn = step(0.0, syrFChc.x) * step(0.08, fract(syrFBh2 * 3.17)); // 团内且 ~92% 格有朵
  // 单朵辐状 4 裂（免 atan 复数幂 z⁴→cos4θ——osmanthus 方法先例 + 014.10R 求值链守卫）：瓣基数 4 族内首例（FRPS/FOC 属句「裂片4枚」双志书）
  float syrFRot = fract(syrFBh2 * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float syrFCR = cos(syrFRot);
  float syrFSR = sin(syrFRot);
  vec2 syrFZ = vec2(syrFBp2.x * syrFCR + syrFBp2.y * syrFSR, syrFBp2.y * syrFCR - syrFBp2.x * syrFSR); // 朵内旋转
  vec2 syrFZ2 = vec2(syrFZ.x * syrFZ.x - syrFZ.y * syrFZ.y, 2.0 * syrFZ.x * syrFZ.y); // z²
  vec2 syrFZ4 = vec2(syrFZ2.x * syrFZ2.x - syrFZ2.y * syrFZ2.y, 2.0 * syrFZ2.x * syrFZ2.y); // z⁴ = (z²)²——正确链终点（2 复乘）
  float syrFR2 = max(dot(syrFBp2, syrFBp2), 0.000001); // r² 除法下限守卫（014.10 修复轮①——求值链 total 化）
  float syrFR4 = syrFR2 * syrFR2; // |z|⁴ = (r²)² 单名暂存
  float syrFC4 = clamp(syrFZ4.x / syrFR4, -1.0, 1.0); // cos4θ 显式界 [-1,1]（014.10 修复轮①——越界即下游 pow 未定义域，界内 |cos4θ|≤1 恒等）
  float syrFPet = clamp(0.5 + 0.5 * syrFC4, 0.0, 1.0); // 四瓣波显式界 [0,1]（峰 = 瓣心 / 谷 = 瓣间——pow 入参域 total 化）
  float syrFRb = 0.036 + 0.010 * fract(syrFBh2 * 7.13); // 朵半径 0.036–0.046 s（2·Rb ≈ 0.94–1.20cm ⊂ 展开径 0.8–1.6cm 推导带中段——统计表达不承诺可见性）
  float syrFPetR = syrFRb * (0.60 + 0.40 * pow(syrFPet, 0.62)); // 直角开展浅谷半径场（谷 0.60——「裂片呈直角开展，卵圆形至倒卵圆形」辐状浅缺刻；先端兜状内弯亚像素不承诺）
  // 蕾-开-末三时点色变链（族内首例三时点链——梯度源 = 序内 tl）：蕾带序顶富集（hab1「顶端未开紫红色花蕾」——圆锥序自基向顶开放时序的空间投影：序基 ~10% ↔ 序顶 ~55% 蕾占比）+ 末花淡褪基位富集（基位先开先谢时序读向；谱内统计变奏非独立时点键控）；朵内转色零承诺（朵间人口统计）
  float syrFBudBand = 0.10 + 0.45 * smoothstep(0.25, 0.95, syrFTl); // 蕾带 tl 梯度（序顶富集）
  syrFBud = syrFIn * step(fract(syrFBh2 * 5.31), syrFBudBand); // 蕾子域（深紫红端人口）
  syrFFade = syrFIn * (1.0 - syrFBud) * step(fract(syrFBh2 * 4.31), mix(0.20, 0.03, syrFTl)); // 末花淡褪子域（基位富集 ~20% → 顶位 ~3%）
  // 喉部深紫点弱表达（fl2 双问「喉部深紫点深浅对比」——朵心深紫点弱档；蕊 2 内藏药黄亚像素不建模〔absence〕；High only 近景子域）
  syrFThroat = syrFIn * (1.0 - syrFBud) * (1.0 - smoothstep(0.08, 0.15, syrFD2 / max(syrFRb, 0.0001))); // 喉点罩（r/Rb 0.08–0.15；014.10 修复轮①除法下限守卫）
  syrFTint = (mix(0.84, 1.0, pow(syrFPet, 0.6)) - 0.08 * step(syrFPetR, syrFD2)) * syrFIn + (1.0 - syrFIn); // 瓣谷微暗 + 瓣缘外留白深一档（结构外中性 1.0）
  return clamp(syrFEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（序缘级——koe/yedoensis/viburnum 花卡同档）
}
`;

/**
 * 圆锥序覆盖率（Mid/Low 简版）：alpha 核心（三层结构）与 High 逐字同源
 * （syrFStrand 单一来源）；朵级 cos4θ 场/喉部点随档去（中距朵级亚像素——
 * 序级中段塔剪影 = 中距身份），色通道降为团级三时点统计（蕾带 tl 梯度 +
 * 淡褪基位富集弱层保留——远读双层色〔蕾深紫红↔开淡紫〕为花色远读主承载）。
 * 深度材质按档取用本版（影 texel ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const SYR_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float syrFlowerAlpha(vec2 syrFUv, float syrFS, float syrFRand, out float syrFBud, out float syrFFade, out float syrFTint, out float syrFThroat) {
  syrFBud = 0.0; syrFFade = 0.0; syrFTint = 1.0; syrFThroat = 0.0; // tint 1.0 / throat 0.0 = 中性（朵级场随档去）
  float syrFT = syrFUv.y;
  float syrFPh = syrFUv.x;
  float syrFBh; vec2 syrFBp; float syrFBRt; float syrFSkel; float syrFTl;
  float syrFEdge = syrFStrand(syrFS, syrFT, syrFPh, syrFBh, syrFBp, syrFBRt, syrFSkel, syrFTl);
  // 团级色通道（朵级 4 裂场/喉点随档去——中距身份 = 序级中段塔剪影 + 蕾↔开双层色带远读）
  float syrFHb2 = fract(syrFT * 11.9 + syrFS * 7.7 + syrFPh * 9.4); // 团位近似 hash（轻量——色统计不承形）
  float syrFIn2 = step(0.0, syrFEdge);
  syrFBud = syrFIn2 * step(fract(syrFHb2 * 5.31), 0.10 + 0.45 * smoothstep(0.25, 0.95, syrFTl)); // 蕾带 tl 梯度（与 High 逐式）
  syrFFade = syrFIn2 * (1.0 - syrFBud) * step(fract(syrFHb2 * 4.31), mix(0.20, 0.03, syrFTl)); // 淡褪基位富集（弱层）
  return clamp(syrFEdge / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 对列叶卡 SDF
 * 裁切（单变体三档同体——全缘零齿 ⇒ 无 alpha 档差）/ v∈[3.0, 6.0) 花序卡
 * SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双保险
 * ——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色
 * 无关」先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——
 * 初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const SYR_DEPTH_ALPHA = /* glsl */ `
float syrDepthAlpha(vec2 syrUv, float syrRand) {
  float syrD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (syrUv.y < 3.0) {
    float syrDLw = 0.0; float syrDLv = 0.5; float syrDLh = 0.0; float syrDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    syrD = mix(1.0, syrLeafAlpha(vec2(syrUv.x, syrUv.y), syrRand, syrDLw, syrDLv, syrDLh, syrDAx), step(0.0001, syrRand)); // 对列叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (syrUv.y < 6.0) {
    float syrDBud = 0.0; float syrDFade = 0.0; float syrDTint = 1.0; float syrDThroat = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    syrD = mix(1.0, syrFlowerAlpha(vec2(syrUv.x, syrUv.y), syrFSpread(vTreePos, vCardNrm), syrRand, syrDBud, syrDFade, syrDTint, syrDThroat), step(0.0001, syrRand)); // 花序卡裁切（SIMPLE 三档同体；rand = 逐卡相位 fract 域 [0,1)——皮组 ≡0 守卫语义直判）
  }
  return syrD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 对列叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域 [0,2.97] 原始坐标——冻结
 *  uv 契约消费；两卡同源） */
const SYR_LEAF_HEAD = /* glsl */ `
// syringa:leaf —— 对列宽卵-肾形叶卡 SDF 裁切 + 上面深绿基色（叶卡域 u 卡内横向坐标〔卡心居中〕+ v∈[0,2.97] 原始坐标——冻结 uv 契约消费；逐对 hash 源 = vLeafRand〔syrLh 域〕；两卡同源）
float syrLw; float syrLv; float syrLh; float syrAx;
float syrAlpha = syrLeafAlpha(vUv, vLeafRand, syrLw, syrLv, syrLh, syrAx);
diffuseColor.a = syrAlpha;
syrCardAlpha = syrAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面深绿基（绝对赋值——default/foliage 两卡同源；「上面深绿色」FRPS + bluish-green 尾）
`;

/** 逐对变奏（SDF 逐节 hash syrLh 域——hue 中心阻尼式 ∥ luma 单边式；**嫩绿新叶
 *  亮端变奏**〔hab1「新叶嫩绿同展」——luma 上带 0.94–1.10 + 亮端黄绿偏置的
 *  统计谱内变奏不立键，profile Unknown 记档消费〕：色相两端冷蓝绿↔暖黄绿 ≤
 *  10% + 明度 ±8%） */
const SYR_LEAF_VAR = /* glsl */ `
float syrHueT = 0.5 + (fract(syrLh * 6.113 + 0.43) - 0.5);
vec3 syrHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.07, 1.05, 0.90), syrHueT); // 亮端黄绿偏置（嫩叶读向）
float syrLuma = 0.94 + 0.16 * fract(syrLh * 4.317 + 0.29); // 0.94–1.10 上带（新叶嫩绿同展的统计亮端）
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.45m ≈
 *  丛幅 1/6〔2.8m 档〕；采样偏移与先例去相关） */
const SYR_LEAF_CLUMP = /* glsl */ `
syrClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.67, vTreePos.y - vTreePos.z * 0.59) * 2.2 + vec2(61.7, 43.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.40m 工程占位锚——
 *  branchDensityFloor 0.50 近地面密生地板读向自近地面起即叶；2.80m 锚等比；
 *  3c 实测同步轮回调位） */
const SYR_LEAF_SHADE = /* glsl */ `
float syrShade = clamp((vTreePos.y - 0.40) / 1.90, 0.0, 1.0); // 丛冠基 ≈0.40m 工程占位（多干丛生近地面密生裙幅读向——vs 乔木挂高段冠基；带宽 1.90 ≈ 丛高主体带〔2.8m 档〕）；3c 未出实测占位保留，同步轮回调位见模块头
`;

/** High 专属：中脉结构性弱亮（**无侧脉层**——本种志书零侧脉对数直句，vs
 *  gardenia「侧脉8-15对」/viburnum「6–8 对显著」建账的 absence 差分——不发明
 *  侧脉；中脉无色相主张仅结构性弱亮 0.08。纯 ALU） */
const SYR_LEAF_VEIN = /* glsl */ `
float syrVMid = 1.0 - smoothstep(0.012, 0.048, syrLw); // 中脉带（lw 归一域——结构性弱亮，无色相主张）
`;

/** High：合成（叶团乘子 + 中脉调制 + 对列轴带小枝绿细位） */
const SYR_LEAF_MUL_HIGH = /* glsl */ `
vec3 syrMul = syrHue * syrLuma * (0.80 + 0.20 * syrShade) * (0.94 + 0.10 * syrClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
syrMul = mix(syrMul, syrMul * vec3(1.12, 1.10, 1.00), syrVMid * 0.08); // 中脉结构性弱亮（无黄绿 tint——不发明色相）
syrMul = mix(syrMul, ${v3(twigLinear)}, syrAx * 0.50); // 对列轴带小枝绿细位（着轴短枝读向——twig 锚单源）
diffuseColor.rgb *= syrMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  轴带细位保留〔对列结构 = 中距剪影身份全档保留的色侧〕） */
const SYR_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 syrMul = syrHue * syrLuma * (0.80 + 0.20 * syrShade); // Mid/Low：叶团乘子均值化消去
syrMul = mix(syrMul, ${v3(twigLinear)}, syrAx * 0.50); // 对列轴带小枝绿细位（三档同源）
diffuseColor.rgb *= syrMul;
`;

/** 叶背淡绿 tint（三档共用，纯 ALU——「上面深绿色，下面淡绿色」FRPS 直句：
 *  颜色二面〔裁定 4〕——背面 ×(1.10, 1.12, 1.05) 变淡〔**vs gardenia 下面
 *  较暗 ×(0.86,0.89,0.92) 直句反向差分**——淡绿向与山茶/viburnum 同谱幅度独立
 *  取值〕+ 背面糙度 +0.07 见 roughnessmap 注入） */
const SYR_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.10, 1.12, 1.05), vec3(1.0), float(gl_FrontFacing)); // 下面淡绿（paler——变淡 + 微绿移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 syrFlowerAlpha 变体） */
const SYR_FLOWER_HEAD = /* glsl */ `
// syringa:flower —— 圆锥序卡 SDF 裁切（方案 A 平移不变——v∈[3.0,5.95] 花序域，冻结 v 契约消费；u = 逐卡相位·花木族花卡契约；统计卡多行位点语义正确——单朵卡心锚定修不适用〔flowering.md:49〕）
float syrFBud; float syrFFade; float syrFTint; float syrFThroat;
float syrFAlpha = syrFlowerAlpha(vUv, syrFSpread(vTreePos, vCardNrm), vLeafRand, syrFBud, syrFFade, syrFTint, syrFThroat);
diffuseColor.a = syrFAlpha;
syrCardAlpha = syrFAlpha; // 跨 include 域变量（透光消费——花域零透射，哑值消费亦无害）
`;

/** 花域色合成·High（**蕾-开-末三时点色变链 → 喉部深紫点 → 序轴绿褐细位**——
 *  色锚常量 = SYRINGA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值〔profile
 *  上游〕；开淡紫主谱主位 ≈2/3 + 蕾深紫红序顶富集 ≈22% + 末花淡褪基位少数
 *  ≈12%〔谱内统计变奏〕；朵内转色零承诺——蕾/开/末为朵间人口统计；喉点 =
 *  bud 锚深紫端同锚单源〔不立新键〕；蕊 2 内藏药黄亚像素不建模〔absence〕） */
const SYR_FLOWER_COLOR = /* glsl */ `
// 蕾-开-末三时点色变链（bud/hab1 双问 + 牡丹江末花帧——梯度源 = 序内 tl：蕾端富集靠序顶〔hab1「顶端未开紫红色花蕾」读向〕、末花淡褪基位富集；朵内转色零承诺）
vec3 syrFCol = mix(${v3(flowerLilacLinear)}, ${v3(flowerFadeLinear)}, syrFFade); // 开淡紫主谱 → 末花淡褪（谱内统计变奏——非独立时点键控）
syrFCol = mix(syrFCol, ${v3(budLinear)}, syrFBud * 0.94); // 蕾深紫红（序顶富集人口端——蕾/开分色远读双层承载）
syrFCol = mix(syrFCol, ${v3(budLinear)}, syrFThroat * 0.55); // 喉部深紫点（fl2 双问弱表达——bud 锚深紫端同锚单源；High only 近景子域）
syrFCol *= vec3(syrFTint); // 瓣谷微暗（朵级 4 裂角载波——High；Mid/Low 恒 1.0 中性）
float syrFRh; vec2 syrFRp; float syrFRr; float syrFSkelC; float syrFRtC;
syrFStrand(syrFSpread(vTreePos, vCardNrm), vUv.y, vUv.x, syrFRh, syrFRp, syrFRr, syrFSkelC, syrFRtC); // 序轴/侧枝带细位（第二次场求值取 skel 通道——pittosporum/viburnum 花梗同法）
syrFCol = mix(syrFCol, syrFCol * vec3(0.60, 0.68, 0.48), syrFSkelC * 0.45); // 序轴/花梗绿褐（「花序轴……幼时密被腺毛」+ 当年生绿褐端——twig 谱位绿主端乘性偏置）
diffuseColor.rgb = syrFCol;
`;

/** 花域色合成·Mid/Low 简版（团级：三时点统计位——蕾带 tl 梯度 + 淡褪弱层；
 *  朵级 4 裂场/喉点近景子域随档去〔族判例〕） */
const SYR_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 syrFCol = mix(${v3(flowerLilacLinear)}, ${v3(flowerFadeLinear)}, syrFFade); // 三时点链位统计（与 High 逐式——团级弱层）
syrFCol = mix(syrFCol, ${v3(budLinear)}, syrFBud * 0.94); // 蕾带（远读双层色主承载——蕾深紫红 ↔ 开淡紫）
diffuseColor.rgb = syrFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。**叶域 0.192 革质-厚纸质低透端**（值域链：gardenia 0.19 革质
 *  低透 < **本例 0.192** < euonymus 0.205——「革质或厚纸质」FRPS 低透带独立
 *  值）+ 深绿透光色；花域**零透射**（淡紫瓣中高反射——viburnum 花域同判）。 */
const SYR_TRANSLUCENCY_DEFAULT = /* glsl */ `
// syringa:canopy —— 背光透射（域门控 v < 3.0：对列叶卡 0.192 革质-厚纸质低透 / 花序卡域零透射——淡紫瓣差分）
#if NUM_DIR_LIGHTS > 0
  float syrBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float syrTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y < 3.0) {
    outgoingLight += vec3(0.44, 0.78, 0.34) * directionalLights[0].color * pow(syrBackF, 3.0) * syrTransVar * syrCardAlpha * 0.192;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译；canopy 单式取叶域 0.192——3c 转录源） */
const SYR_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// syringa:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float syrBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float syrTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.44, 0.78, 0.34) * directionalLights[0].color * pow(syrBackF, 3.0) * syrTransVar * syrCardAlpha * 0.192;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia
 * GARD_ALPHATEST_FLOWER_COMP 实现复制**，观花族公共修消费第五资产）：three
 * r0.186 原式 `smoothstep(alphaTest, alphaTest + fwidth(α), α)` 的窗以 0.5 为
 * 下阈、随 fwidth 上展——小花序朵（@M14 花冠 1–2cm ≈0.7–1.5px 物理亚像素）
 * 时 2×2 quad 跨越整个 SDF 坡（坡宽 0.03 卡内单位）⇒ quad 级 w = fwidth(α)
 * ≈ 1–2 ⇒ 窗覆盖整个 α 值域，**序内平区 α=1 的输出覆盖率被压到 0.16–0.26**
 * ——α_out 作为 MSAA 覆盖率（GL_SAMPLE_ALPHA_TO_COVERAGE）resolve 后花色
 * 被背景稀释 = 天空幽灵（gardenia Step 2 读数同型）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定——冻结 v 契约**）：**对称窗 + 窗宽钳 1**
 * `smoothstep(0.5−0.5·w', 0.5+0.5·w', α)`，w' = min(w, 1.0)——数学性质：
 * ① 平区 α=1 ≥ 窗上端 0.5+0.5w'（w'≤1）⇒ 恒满覆盖（远距恢复）；② 边缘
 * α=0.5 恒窗中心 ⇒ 恒半覆盖（AA 判定中心 = 硬阈中心 = 影 pass 中心——
 * Color/Depth 裁切语义一致性反而改善）；③ AA 带屏宽 = 窗 α 宽/w = ≤1px（钳
 * 位只作用于 w>1 的远距亚像素花，AA 带变窄不可辨）。**叶域（vUv.y < 3.0）
 * 保持 r0.186 原式逐位**（叶卡大、平区 quad 占比高，侵蚀轻——域限定不伤叶卡
 * AA）。fwidth 在顶层均匀控制流求值（域路由用 mix/step 非 if——quad 导数
 * 语义安全，helper invocation 不被非均匀分支剔除）；`#else` 硬阈分支 = 原版
 * 逐位（非 MSAA 目标回退语义不变——硬阈下平区 α=1 本就存活）。
 *
 * 注入方式：**applyTreeFadeDither 之后的第三层 hook 包装**（工厂第一层 →
 * fade 第二层 → 补偿第三层）——fade 注入锚 `#include <alphatest_fragment>`
 * 行 append-only（include 行保留），本层随后执行将该 include 行替换为本块
 * （fade discardBody 自然落位本块之后顶层，两门 AND 语义保持；若补偿先行
 * 替换则 fade 的 appendOnce 锚缺失即抛——顺序是结构性的）；块内 `#else`
 * 硬阈分支与原 chunk 逐句一致。**default 三档专属**（foliage 花域分支不编译
 * 、vUv.y 恒 < 3.0——注入 = 恒选原式的死码 + 无谓程序分叉，不注入；bark 无
 * alphaTest；深度材质走 `#else` 硬阈——WebGLShadowMap 不向 depth material
 * 传播 alphaToCoverage，影 pass 无 fwidth 平滑无侵蚀零改动）。缓存键追加
 * `+fat`（flower alphaTest——配方变即键变纪律）。
 */
const SYR_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float syrFwRaw = fwidth(diffuseColor.a);
    float syrFwAA = min(syrFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + syrFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * syrFwAA, alphaTest + 0.5 * syrFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const SYR_ALPHATEST_COMP_KEY = '+fat';

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第十一例的工程
 *  处理：**皮孔细点身份记档不建模**〔「小枝较粗，疏生皮孔」FRPS Verified——
 *  凸起本质几何起伏归 3a + 近景亚像素档 = 身份记档〔rosa 皮刺/托叶亚像素否决
 *  判例法〕，注释 + 测试 absence 锁承载〕；零纵裂/剥落/毛被纹理〔幼部腺毛
 *  亚像素同判〕；Low 保留面的唯一采样） */
const SYR_BARK_TONE = /* glsl */ `
float syrTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.7, 47.1)); // 平滑低纹理微变 ±4%（皮不立号第十一例——零皮孔色层〔身份记档〕零纵裂零剥落零腺毛）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第十一消费者·**第十一式绿嫩
 *  端档**：老枝灰褐-灰白 ↔ 当年生绿-绿褐——「树皮灰褐色或灰色」FRPS + 当年
 *  生绿-绿褐三帧双问；嫩端绿非红紫，不触发 rosa 三段谱。冻结编码：皮管
 *  v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值
 *  6.42/6.58 中带过渡〔中点 6.5〕） */
const SYR_BARK_AGE = /* glsl */ `
float syrTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老枝灰褐-灰白 ↔ v∈[6.5,6.97] 当年生绿-绿褐；3a 冻结编码 ageNorm）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 基部弱暗化） */
const SYR_BARK_MUL = /* glsl */ `
vec3 syrBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, syrTwigG); // 枝龄色分置（老枝灰褐-灰白 → 当年生绿-绿褐——两段第十一式绿嫩端档）
syrBarkMul *= vec3(0.96 + 0.08 * syrTone); // 平滑低纹理微变 ±4%
syrBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.20, 1.05, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.20–1.05m 带——2.80m 锚等比，低调弱档）
diffuseColor.rgb *= syrBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄两段色分置） */
const SYR_BARK_MUL_MID = /* glsl */ `
vec3 syrBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, syrTwigG);
syrBarkMul *= vec3(0.96 + 0.08 * syrTone);
diffuseColor.rgb *= syrBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘绿嫩梢 vs 灰褐老干」；色调均值化，零噪声采样） */
const SYR_BARK_MUL_LOW = /* glsl */ `
vec3 syrBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, syrTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= syrBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（对列宽卵-肾形叶卡 + 侧芽直立圆锥序卡双域 v 路由——**圆锥序卡
 * 第三消费者 + 对列卡第四消费者〔Oleaceae 首例〕+ 三时点色变链首例**）。
 * preset 双路由（冻结接口·gardenia 型方向）：缺省/'default'/未知 id =
 * default **盛花身份卡**（春 4–5 月身份季花叶同放满冠相——**双域全配方**：
 * v∈[3.0,5.95] 圆锥序卡〔序级三层 alpha + 朵级 cos4θ 色层 + 三时点色变链 +
 * 喉部深紫点 + 序轴绿褐细位〕+ v∈[0,2.97] 对列叶卡〔与 foliage 逐字同源
 * ——叶色两卡同源〕）；'foliage' = 纯叶无花态（**叶域 only——花域分支不编译
 * = 材质键控兜底**；花路由结构性关闭由几何保证）。level 分档（缺省
 * 'high'）：Mid = 花域 SIMPLE（序级 alpha 同源 + 团级三时点统计）+ 去叶团/
 * 中脉（**透射 High/Mid 保留**——逆光绿丛中距读向）；Low = 花域 SIMPLE +
 * 去透射，片元零噪声。**叶 SDF 单变体三档同体**（全缘零齿 ⇒ 无 alpha 档差
 * 位——档差全在色层）。风动三档两卡同源不动（档间/卡间风相位一致 = 身份
 * 一致；快颤两档经 uv.y 域 3.0 阈值卡种路由——花序卡低中频中幅大序质量
 * 惯性档）。
 * 底参：default 基色 SYRINGA_FLOWER_LILAC_COLOR 淡紫（default 主读向紫花
 * 身份锚——记账位，GLSL 域内三时点链绝对赋值）/ foliage
 * SYRINGA_LEAF_CARD_COLOR 深绿 / m 0 / r **0.48 革质光亮带上端**（「革质或
 * 厚纸质」FRPS——euonymus 0.46 < viburnum 0.47 < osmanthus 0.48 带内上端
 * 同值记档；花域 0.70 花瓣微泽经 roughnessmap 注入域覆写）/ DoubleSide
 * （卡面双面可见——**下面淡绿 presence**：背面 tint + 背面糙度 +0.07）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内
 * 绝对赋值）。
 */
export function createSyringaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: SyringaMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? SYRINGA_FLOWER_LILAC_COLOR : SYRINGA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.48, // 革质光亮带上端（「革质或厚纸质」——带内上端同值记档；花域 0.70 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const flowerAlpha = level === 'high' ? SYR_FLOWER_ALPHA : SYR_FLOWER_ALPHA_SIMPLE; // 朵级 cos4θ 场/喉点只在近景 High
  const flowerColor = level === 'high' ? SYR_FLOWER_COLOR : SYR_FLOWER_COLOR_SIMPLE; // 团级三时点统计 Mid/Low
  const leafBody = level === 'high'
    ? SYR_LEAF_HEAD + SYR_LEAF_VAR + SYR_LEAF_CLUMP + SYR_LEAF_SHADE + SYR_LEAF_VEIN + SYR_LEAF_MUL_HIGH + SYR_LEAF_BACK
    : SYR_LEAF_HEAD + SYR_LEAF_VAR + SYR_LEAF_SHADE + SYR_LEAF_MUL_SIMPLE + SYR_LEAF_BACK; // Mid/Low 同体（档差在色层；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float syrCardAlpha = 1.0; float syrClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// syringa:canopy —— 双域 v 路由（圆锥序卡域 v∈[3.0,5.95] + 对列叶卡域 v∈[0,2.97]——冻结 v 契约消费；春 4–5 月身份季盛花花叶同放满冠相；两卡种 uv 契约分立：叶卡 u = 卡内空间坐标〔014.1 修复轮族规范〕/ 序卡 u = 逐卡相位 + 方案 A 横向重建〔花木族契约·方案 A 周期场〕）
${domainVars}if (vUv.y >= 3.0) {
${SYR_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// syringa:canopy:foliage —— 叶域 only（纯叶无花态——花路由结构性关闭由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.07 下面淡绿端的背面糙度）全档保留——直句承重不随档去
  const leafRoughHigh = 'clamp(0.48 + (syrClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const roughness = isDefault
    ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.70; // 花瓣微泽（viburnum 同型花序卡同值沿用——4 裂薄瓣微泽档）
} else {
  roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.07（下面淡绿端——上面光亮下面哑）
}`
    : `roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? SYR_TRANSLUCENCY_DEFAULT : SYR_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${SYR_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${SYR_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建/皮基部暗化消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${SYR_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${SYR_LEAF_SDF}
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（花域零透射——域门控）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `syringa:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade
    // append-only 先行保留 include 行，本层随后替换为 SYR_ALPHATEST_FLOWER_COMP；
    // 见该块头注的顺序论证与域限定。default 三档全注入（Mid/Low 花域 SIMPLE 同
    // 0.03 坡宽同侵蚀——gardenia 同判）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // syringa:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        SYR_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${SYR_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第十一例维持**（裁定 7——多干密丛叶幕密生
 * 皮面近距可见度低身份条件不变：「平滑低纹理 + 色分置」工程处理；**皮孔细点
 * 身份记档不建模**〔「疏生皮孔」FRPS Verified 志书正句——凸起本质几何起伏归
 * 3a + 近景亚像素档 rosa 亚像素否决判例法；注释 + 测试 absence 锁承载〕；幼部
 * 腺毛亚像素同判）。**枝龄 v 域两段门控色分置（euonymus 首例法第十一消费者·
 * 第十一式绿嫩端档）**：v∈[6.0,6.5) 老枝灰褐-灰白 ↔ v∈[6.5,6.97] 当年生绿-
 * 绿褐（「树皮灰褐色或灰色」FRPS + 当年生绿-绿褐三帧双问；**两段谱无中段**
 * ——嫩端绿非红紫不触发 rosa 三段谱；3a 枝龄映射 v = 6.0 + ageNorm·0.97）+
 * 平滑微变 ±4% + 基部弱暗化（High 低调弱档——2.80m 锚等比带 0.20–1.05m）。
 * 苔藓/地衣不做。level 分档（缺省 'high'）：Mid 去基部暗化（两段分置保留
 * ——中距身份）；Low 色调均值化 + 两段分置保留（远距剪影项），零噪声采样。
 * 风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不
 * 随 preset（两卡同渲枝干——几何级分源归 3a，皮面跨卡恒等）**；无 roughness
 * 注入（光滑端由底参承载）。底参：oldStem 灰褐（记账位——GLSL 域内两段分置
 * 绝对赋色；profile 单源）/ m 0 / r **0.64 光滑端**（圆柱细干光滑浅纹——
 * gardenia 0.63 邻位独立值）/ FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createSyringaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: SYRINGA_OLD_STEM_COLOR, // 老枝灰褐-灰白（记账位——GLSL 两段分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.64, // 光滑端（圆柱细干光滑浅纹档——gardenia 0.63 邻位独立值）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? SYR_BARK_AGE + SYR_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? SYR_BARK_TONE + SYR_BARK_AGE + SYR_BARK_MUL_MID
      : SYR_BARK_TONE + SYR_BARK_AGE + SYR_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${SYR_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${SYR_WIND}`,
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
  material.customProgramCacheKey = () => `syringa:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：syrDepthAlpha 三路域路由
 * （**v < 3.0 对列叶卡 SDF〔单变体三档同体——全缘零齿 ⇒ 无 alpha 档差〕/
 * v∈[3.0, 6.0) 花序卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+
 * alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入
 * （inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm = 原始
 * normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001)
 * mix 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随
 * preset 分叉**（两卡共享深度链——foliage 几何下花域分支 = 无害死码；
 * Runtime 跨卡共享一份，koe「深度色无关」先例同款；Low default 花面壳卡
 * 同源消费——3a 花身份 Low 保留判例）。风动位移不进 depth pass（静态影取舍
 * ，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡
 * 两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为
 * 0.5（与本值一致）。
 */
export function createSyringaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花序 SDF 单一来源前提）`,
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
${SYR_LEAF_SDF}
${SYR_FLOWER_STRAND}
${SYR_FLOWER_ALPHA_SIMPLE}
${SYR_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = syrDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 对列叶卡 SDF / v∈[3,6) 花序 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `syringa:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface SyringaMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildSyringaMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 gardenia 对应函数同构（冻结接口）：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随
 * 卡——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡
 * 共享深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new
 * （D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level
 * 缺省 'high'。
 */
export function buildSyringaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): SyringaMaterialsBundle {
  return {
    bark: createSyringaBarkMaterial(level),
    canopy: createSyringaCanopyMaterial(level, preset),
    canopyDepth: createSyringaCanopyDepthMaterial(level),
  };
}
