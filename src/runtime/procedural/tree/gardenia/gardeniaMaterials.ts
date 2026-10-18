/**
 * runtime/procedural/tree/gardenia/gardeniaMaterials —— 栀子（*Gardenia
 * jasminoides* Ellis，茜草科 Rubiaceae 栀子属，asset_shrub_gardenia）对列革质
 * 叶卡 / 枝顶单生朵级高脚碟花卡 / 枝干 / 冠卡影深度材质（T014.10 Step 3b，
 * **灌木族第十成员材质实例·观花子域白花首例 + 茜草科灌木首例 + 转色时序场
 * 观花侧首例 + 全缘零齿载波第三例〔pittosporum 锁谱续〕+ 对列卡第三消费者
 * 〔euonymus 首例 + viburnum 第二例〕+ 枝龄两段门控第十式〔嫩绿端 ↔ 老灰端
 * ——绿嫩端非红紫，不触发 rosa 三段谱〕**：**朵级高脚碟 6 裂旋转 salverform
 * convolute 场**〔cos6θ 复数幂正确链 z→z²→z³→z⁶ 第三消费者〔lagerstroemia
 * 六瓣首例 + camellia 第二例后〕+ **径向扭转 convolute twist**——「裂片旋转
 * 排列」FOC 属句 convolute in bud 的开花残影读向，φ(r) = 逐朵旋转 + 0.50
 * rad·(r/Rb) 径向剪切，免 atan〕+ **合瓣管基深谷 kF 0.10–0.14**〔高脚碟狭
 * 圆筒冠管 3–5cm × 4–6mm 的朵心管口读向——瓣间谷底直达管口 = 族内最深谷
 * 端：vs camellia 离瓣浅环 0.20–0.25 / 杜鹃合瓣融合环 0.40–0.46〕+ **狭长
 * 倒卵瓣 pow0.72**〔裂片 1.5–4 × 0.6–2.8cm ≈ 2.4 纵比——vs camellia 阔瓣
 * pow0.58；先端圆钝无微凹——"obtuse to rounded" FOC，camellia pow18 微凹
 * absence〕+ **黄柱头微露盘**〔r/Rb < 0.09 点位——「柱头纺锤形，伸出」FRPS
 * + 照片黄柱头微露喉部 fl2〕+ **长绿萼谷角尖**〔萼裂片 10–30mm ≈ 0.25–0.75
 * Rb 线状披针形谷角外伸至 1.12–1.30 Rb——fl2「绿萼细裂片与管近等长」双问
 * 承证；vs camellia 苞萼弱表达 0.07 Rb 一档之上〕+ **白→乳黄转色人口层
 * 时序场**〔pittosporum「朵 hash 限幅 + 新花白端富集」age 场机制自统计团簇
 * 卡移植到朵级卡——白主谱 ≈70% 限幅 + 乳黄端 ≈30% 少数 + 深Cream端 ≈5%，
 * 裁定 1/9：不走单卡瓣内梯度——朵内转色无照片承重（fl1/fl2 纯白双问）〕+
 * **纺锤白蕾 18%**〔hab1「2 全开 + 1–2 谢花 + 数蕾」株级统计态的蕾端——
 * 蕾盘 = 萼绿基 + 白端芯两层色〕）。
 *
 * 职责：复制 camellia（最近同构主参照——观花子域 M14 朵级真比例花卡 + 双卡
 * default 盛花/foliage 无花路由 + onBeforeCompile 注入工厂全套纪律）/ viburnum
 * （对列卡同语言第二成员——对列轴带 ∪ 对生叶对列两层 + 三域 v 域表 + 中大卡
 * AA 坡宽带）/ euonymus（对列卡首例 + 枝龄 v 域门控绿嫩端式 + M8 1.1m 档风动
 * 锚带）/ pittosporum（全缘零齿锁谱 + 白→乳黄转色 age 场机制源）/ rhododendron
 * （M8 同构型朵级花卡 + 1.5m 档风动摆幅带）先例已验收的配方方法（onBeforeCompile
 * 注入工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 /
 * 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按栀子自己的
 * Reference Spec 换装——Spec docs/research/gardenia-reference.md **1.0**（任务书
 * 锚点 1.0，开工前已校验一致；生产一律以「消费摘要」区为准，花账目/叶账目/皮谱
 * 下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（Step 2 契约 + 派遣简报冻结，不得偏离——3a 已
 *   落地 gardeniaGeometry.ts，本 Step 即时单源 import 消费，合并对账项见
 *   模块尾「合并对账记档」）】
 *   - 四工厂签名：createGardeniaCanopyMaterial(level, preset) /
 *     createGardeniaBarkMaterial(level) / createGardeniaCanopyDepthMaterial
 *     (level) => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildGardeniaMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知
 *     id → default **盛花身份卡**（初夏 5–7 月身份季盛花统计态——hab1 深绿叶
 *     幕 + 疏布白色大花点；双域全配方：v∈[0,2.97] 对列革质叶卡 + v∈[3.0,5.95]
 *     枝顶单生朵级花卡〔朵级时相零承诺——裁定 2〕）；'foliage' → 无花绿叶态
 *     （**叶域 only 配方——花域分支不编译 = 材质键控兜底**；叶色两卡同源——
 *     叶域 GLSL 与 default 逐字同源，测试锁）。
 *   - **卡 uv 契约（Step 2 契约 + T014.10R Step 2 花卡 u 域语义升级——两卡种
 *     分立双契约，3a 落地契约逐位一致）**：
 *     v∈[0.0, 2.97] = **对列革质叶卡**（**u = 卡内横向空间坐标 [0,1]——族级
 *     契约〔014.1 修复轮〕；s = u − 0.5 卡心居中，对生 ±s 镜像语义直接承载；
 *     v 采原始域坐标——对列周期场平移不变，卡内任意 v 基位统计等价**；逐对/
 *     逐卡 hash 源 = aLeafRand〔3a emitCardSpatial uPhase=false——六顶点
 *     U_SPATIAL_LAYOUT〕）；v∈[3.0, 5.95] = **枝顶单生朵级花卡**（**u = 卡心
 *     横向锚 s_c——T014.10R Step 2 语义升级〔花木族花卡 u「逐卡相位」的
 *     gardenia 首例演化，观花族横向铺开归 Step 3〕**：s_c = dot(卡心, 右手基
 *     宽轴)/GARDENIA_FLOWER_CARD_W_MID〔3a emitCardSpatial uPhase=true 六顶点
 *     同值，与 aLeafRand 同值双消费——signed 实数〕；横向重建 s = dot(风前
 *     position, normalize(cross(UP, 卡法线)))/花卡宽域中值〔方案 A 保留〕——
 *     3a 外向仰面卡法线恒与 UP 非共线〔仰角 +30°–+55°〕且几何 placement.w
 *     与重建轴逐位同向〔Step 1 仲裁 dot=+1 ×14/14〕⇒ **卡心处 s = s_c 精确，
 *     SDF 朵位锚定卡 uv 中心〔单朵卡心锚定——平移不变位点阵折叠废止〕**）；
 *     v ≥ 6.0 = 皮组实心（域 + rand abs 判零双守卫——花卡 rand = s_c signed）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **GARDENIA_FLOWER_CARD_W_MID（冻结名——几何单源 import 再导出）**：
 *     3a gardeniaGeometry 派生 (FLOWER_CARD_W_MIN 0.05 + 上界 0.08)/2 =
 *     **0.065**（真花径工程主域 5–8cm〔NC State 2–3 in 直句 + 构件展开推导
 *     叠合——疑点 1 定档〕近 1:1 映射——朵级真比例第五例中位：2·Rb ≈
 *     0.88–0.96 卡宽〔rosa 4–5 / 杜鹃 3.5–6 / hibiscus 5.2–5.9 / 山茶 6–10
 *     带内中位〕）。花卡各向同性比 ASP = 1/0.85（家族花卡冻结比）。
 *   - **色锚单源（profile 上游 = GARDENIA_PRESET_COLOR_ANCHORS——十键冻结表
 *     第五例〔rosa/micromalus/rhododendron/camellia 先例复制——Step 2 已交付
 *     冻结命名与键集〕；禁手写十六进制禁双写——全 GLSL/构造色/3a swatch/3c
 *     冠色行消费面经该表）**：十键 = 叶亮绿 leaf + 花谱两端（flowerWhite 白主
 *     锚 / flowerCream 乳黄转色端）+ 中景三端（bud 纺锤白蕾 / calyx 长绿萼 /
 *     stigma 黄柱头端）+ 枝龄两段（twig 嫩绿 ↔ oldStem 老灰——profile
 *     stemMaterial 单源再导出）+ 冠色双键 crownBlossom/crownFoliage（3c 冠色
 *     行消费面，材质 GLSL 零消费）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡横向
 *     重建/皮基部暗化消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建
 *     专用，仅 default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand
 *     契约字段沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；
 *     **花卡 aBend 契约实值**〔卡根低 → 尖高——emitCardSpatial 家族公式，3a
 *     冻结〕；皮组 aBend/aLeafRand 恒 0）。**树高锚 = 1.30m 本地单源**（×
 *     0.76923——profile slot-0 heightDomain [1.23, 0.14] 域中值 1.30 直读
 *     对账一致〔偏差 0%〕——**3c species 表同源锚，漂移锁**；3c Stage 实测后
 *     偏差 >2% 归校准轮同步回调〔回调位 = GARD_WIND position.y 行 +
 *     GARD_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.021 / 频率 1.33 为绝对
 *     物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 三档
 *     同体〔全缘零齿 ⇒ 无 High/Mid alpha 差分位，档差全在色层——对列结构 =
 *     中距剪影身份全档保留〕∥ 花卡 SIMPLE 三档同体〔影 pass 不吃瓣级账〕∥ 皮
 *     实心；v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡
 *     共享一份，koe「深度色无关」先例同款；Low default 花面壳卡同源消费——3a
 *     花身份 Low 保留判例第五例）。**深度片元不挂噪声库**（SDF 字符串零
 *     facVnoise——引入即深度编译暴雷的保护性约束）。
 *
 * 【对列革质叶卡 SDF——euonymus 同语言第三消费者 + 三差分位改写（卡内横向域
 *   全 ALU 零噪声，任务书待裁决位 4「对列卡复用 + SDF 差分位改写」）】
 *   结构 = viburnum VIB_LEAF_SDF 整体复制（对列轴带 ∪ 对生叶对列两层 + 两叶
 *   ±s 严格镜像——共享逐节 hash 的 lean/长/宽/包络相位 = 对生科征卡内表达
 *   〔茜草科对生 + 托叶鞘——托叶 4–13mm 亚像素身份记档建模零承诺，rosa 托叶
 *   先例〕）；三差分位：
 *   ① **椭圆-长圆形全缘轮廓**（峰位指数 0.92–1.14 中带——「长圆状披针形、
 *      倒卵状长圆形、倒卵形或椭圆形」FRPS 多形域的纵长主形带 + 楔形基 0.82–
 *      0.72「基部楔形或短尖」）+ **渐尖/骤尖先端 apex 1.30–1.48**（「顶端渐
 *      尖、骤然长渐尖或短尖而钝」FRPS ＝ "acute to acuminate or obtuse then
 *      abruptly long acuminate" FOC + 照片椭圆骤尖 drip tip lf1——**先端谱系
 *      第六位**：euonymus 钝圆 0.62 < viburnum 短尖钝头 0.86–0.98 < 山茶
 *      1.30 ≈ 杜鹃 1.32 钝头端 < 本例 1.30–1.48 渐尖-骤尖带 < rosa 长渐尖
 *      1.55）；
 *   ② **全缘零齿载波**（NC State Entire 字段 + 照片 Q2 两帧——志书种句无
 *      「全缘」明写记档〔疑点 4 三源证据构成〕；**pittosporum 全缘锁谱第三例
 *      续——alpha 零齿载波，测试锁 absence**：vs euonymus 钝齿 34.56 /
 *      viburnum 浅波 53.41 / 山茶细锯齿 81.68 族齿载波全列不进）；
 *   ③ **革质二面性反转**（**上面亮绿光泽 / 下面较暗**——FRPS「上面亮绿，
 *      下面色较暗」直句 + 山茶「下面淡绿」**反向差分**：本例背面 tint ×(0.86,
 *      0.89, 0.92) 变暗〔camellia ×(1.12, 1.15, 1.02) 变淡的反向〕+ 背面糙度
 *      +0.07 + roughness 0.44 革质光亮端〔"adaxially shiny" FOC + Glossy NC
 *      State——革质光亮带 0.44–0.48 下沿，与山茶同带同值〕）。
 *   尺度档：对距 0.36–0.46 t 单位（**中大卡档**——euonymus 0.28–0.34 小卡密
 *   对列 ↔ viburnum 0.44–0.54 大卡疏对列之间；卡全跨度 [0,2.97] 每卡 ≈6.4–
 *   8.2 对）/ 叶长 0.38–0.48 s 单位 / 长宽比 1.75–2.45（真叶 5–12 ÷ 2–5cm
 *   配对主形带——profile leafAspect 1.9–2.6 域对齐）/ 叶仰角 0.42–0.78 rad
 *   （革质硬叶平展微降档）/ AA 坡宽 **0.022 中卡档**（euonymus 0.016 小卡 ↔
 *   viburnum 0.028 大卡之间随卡尺度）。**单一 SDF 变体三档同体**（全缘 ⇒ 无
 *   载波类 High-only alpha 细节；对列结构/包络/先端 = 全档身份——档差全在
 *   色层〔叶团/侧脉 High only〕，pittosporum 全缘两变体〔微凹差分〕与本例
 *   无凹位的一变体记档差分）。
 *   叶面色层：逐对变奏（gardLh 域：hue 中心阻尼 ∥ luma 单边混合形态——沿
 *   hibiscus/rosa/rhododendron/camellia 第五例）+ 叶团斑块（High only 1×
 *   vnoise）+ 丛内自遮蔽（冠基 0.21m 工程占位——1.30m 锚等比 0.16 挂高比，
 *   ros同式）+ **侧脉 8–15 对弱表达**（「侧脉8-15对，在下面凸起，在上面平」
 *   FRPS 直句——两条斜伸弱亮 0.10 上面 / ×1.6 背面增强 0.16〔下面凸起上面平
 *   的二面读向〕，High only）+ 中脉结构性弱亮 0.08（无黄绿色直句——不发明
 *   色相，vs 山茶「中脉黄绿」tint absence）+ 对列轴带小枝绿细位。
 *
 * 【朵级高脚碟花卡 SDF——花型谱系第六式（salverform 高脚碟 + convolute 旋转
 *   6 裂；限定文件内最小扩展）】结构 = **朵位卡心锚定 + 高脚碟 6 裂旋转平展场**
 *   两层 SDF（花路径纯 ALU 零噪声零 atan——convolute 扭转经 φ(r)
 *   旋转合成非极坐标；**T014.10R Step 2：位心锚定卡 uv 中心——平移不变位点阵
 *   废止**）：
 *   ① 横向重建 gardFSpread（方案 A 保留）：s = dot(风前 position, 卡水平轴)/
 *      0.065（归一分母单源 = GARDENIA_FLOWER_CARD_W_MID）。表面/深度两材质
 *      同名同值。
 *   ② **朵位锚定（T014.10R Step 2：单朵卡心锚定——原「位点阵复制 + 参数域去
 *      相关」废止）**：1 卡 = 1 朵（朵人恒 1 归 3a 挂点路由〔顶位簇末 1 位零
 *      rng〕）⇒ 位心 = 卡 uv 中心——bx = s − s_c / by = (t − 4.475)·ASP2〔名义
 *      1/2.95，逐卡 ±公差记档〕；变奏 hash 源 = fract(s_c·4093.7) 散列预处
 *      理（signed 实数散列）；present 恒 1（株级疏布归 3a 人口层〔入门 L4 顶
 *      位簇 × q≥0.72 外冠壳路由门〕——卡级缺席语义废止，与「1 卡 = 1 朵」
 *      叙事对齐）。
 *   ③ **高脚碟 6 裂场 cos6θ 复数幂正确链 z→z²→z³→z⁶**（Re(z⁶) = Re((z³)²)
 *      ——禁 z⁵/z³ 错链；瓣数 6 = FRPS「顶部5至8裂，通常6裂，裂片广展」＝
 *      FOC "(5 or)6(-8)" 双志书 + fl1/fl2 六裂双问——重瓣白蟾域外记档归族门
 *      变体线，persica 全重瓣先例不继承）+ **convolute 径向扭转**（φ(r) =
 *      逐朵旋转 hash + 0.50·(r/Rb) 径向剪切——「裂片旋转排列 convolute in
 *      bud」FOC 属句的开花残影：fl2「6 狭长瓣平展风车微顺时针扭转」双问读
 *      向；朵缘角偏 ≈0.47 rad ≈ 27°）+ **合瓣管基深谷 kF 0.10–0.14**（冠管
 *      狭圆筒 3–5cm × 4–6mm → 朵心管口 r/Rb ≈ 0.06–0.10——瓣间谷底直达管
 *      口的深谷星形端：vs camellia 离瓣浅环 0.20–0.25 / 杜鹃合瓣融合环
 *      0.40–0.46 / rosa 双轮谷 0.50）+ **狭长倒卵瓣 pow0.72**（裂片倒卵形
 *      1.5–4 × 0.6–2.8cm ≈ 2.4 纵比——vs camellia 阔瓣 pow0.58 窄一档）+
 *      **先端圆钝无微凹**（"obtuse to rounded" FOC——camellia pow18 微凹
 *      absence 锁）+ 朵半径 0.44–0.48（真比例直绘第五例中位：2·Rb ≈ 0.88–
 *      0.96 卡宽 ⊂ 花径 5–8cm 工程主域）。
 *   ④ **黄柱头微露盘**（r/Rb < 0.09 心部黄点位——「花柱粗厚约 4.5cm，柱头
 *      纺锤形，伸出」FRPS + fl2 黄色粗柱头微伸出喉部双问；stigma 锚
 *      #d9b23f；@2m 花构型帧朵级蕊点可辨档〔裁定 8 朵级判读近帧纪律〕；
 *      High only——Mid/Low 亚像素随档去）。
 *   ⑤ **长绿萼谷角尖**（萼裂片线状披针形 10–30mm ≈ 0.25–0.75 Rb「结果时
 *      增长，宿存」+ fl2「绿萼 5–6 细裂片与管近等长」双问——**谷角向门 ×
 *      绿尖外伸至 1.12–1.30 Rb**〔alpha 外扩 = 花剪影 6 绿尖星芒〕+ 谷角
 *      径向缘带绿着色；vs camellia 苞萼弱表达 0.07 Rb 一档之上〔萼/花径比
 *      10–30mm/50–80mm ≈ 0.2–0.6 vs 山茶苞片亚像素〕——中景识别特征承载
 *      〔Spec §7〕）。萼绿 = calyx 锚 #3a5a33 直用（深于叶绿一档——Step 2
 *      冻结）。
 *   ⑥ **白→乳黄转色人口层时序场**（pittosporum age 场机制移植——载体从统计
 *      团簇卡改为朵级卡）：gardFAge = clamp(3.1·(fract(朵hash) − 0.70) +
 *      (0.5 − fract(t))·0.06, 0, 1)——**白主谱 ≈70% 限幅 + 乳黄端 ≈30% 少数
 *      + 深乳黄端 ≈5%**（hab1「2 全开 + 1–2 谢花」株级统计态的谢花端在读向
 *      ——非时相承诺；卡上位新花白端弱富集项沿 pittosporum 机制；色端 =
 *      flowerWhite #f6f3ea ↔ flowerCream #e8d6a0 两端 mix——「花冠白色或乳
 *      黄色」FRPS ＝ "white to pale yellow" FOC ＋ "white to cream and age
 *      to yellow" NC State 转色直句三源）。**不走单卡瓣内梯度**（裁定 1：
 *      朵内转色无照片承重——fl1/fl2 纯白双问；瓣内径向零 age 调制，测试锁）。
 *   ⑦ **纺锤白蕾 18% 子域**（蕾盘半径 0.32–0.38 Rb——hab1 数蕾读向；色两层
 *      = 萼绿基 × 外环 + 白端芯 × 内盘〔bud 锚 #ecebe0——纺锤白蕾照片读向〕）
 *      + **蜡质质感**（瓣面蜡质 waxy NC State——瓣缘轻透亮带 +0.05〔蜡质亮
 *      带〕+ 瓣谷微暗 0.90 + **无微皱**〔camellia cos12θ 微皱 absence——
 *      waxy 平滑面〕+ roughness **0.41 蜡质微亮**〔山茶 0.42 之下微差〕）。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.88 + 蕾盘 + 转色谱位统计——6 裂
 *      场/柱头点/萼尖随档去〔影 pass 同判〕；Low 花面壳卡同源消费——3a 花身份
 *      Low 保留判例第五例）。
 *
 * 【白瓣蜡质短波吸收（T014.10R Step 3b-1——day 天空 IBL 蓝谱的白花资产材质
 *   面暖白恢复；default canopy 专属第四层 hook）】**物理叙事**：真实白花花瓣
 *   的蜡质角质层与皮下细胞组织对短波（蓝紫端）的散射吸收强于长波——白花
 *   照片呈暖白的物理基础（**资产材质语义非调色作弊**：waxy 花被片蓝端表观
 *   反照偏低是栀子白花摄影共识读向）。**工程触发**（Step 2/3a 证据链）：day
 *   预设天空 IBL 间接漫射蓝谱与直射近等强（花域 directDiffuse.r 0.67 vs
 *   indirectDiffuse.g 0.74，n=23,802）——白 albedo (0.92,0.90,0.82) 对环境谱
 *   全谱吸收而叶绿 albedo 掩盖同问题，gardenia 白花首例暴露；18cm 瓣内纯区
 *   b−r +38.4 ≈ 天空族色 +41（白花与天空几乎同谱仅亮度差——远读混辨；主代理
 *   裁定 day 预设不动〔全局基线，记档上卷〕，走资产材质面修复）。**实施**：
 *   间接漫射消费点（`<lights_fragment_end>` 行后 append——reflectedLight.
 *   indirectDiffuse 在 main 作用域完整就绪的最小侵入点）花域白端罩 gardFWarmM
 *   上短波吸收/暖白环境响应 ramp **vec3(1.8, 0.7, 0.16)**（r 暖白补偿——间接
 *   r 份额小，×1.8 在总输出 ≈ r +8% 档；g 温和衰减 / b 强衰减——蜡质短波吸收
 *   随频率单调的物理序；**镜面同罩**〔indirectSpecular 同式——蜡面天空镜反
 *   不读冷蓝〕）。**幅度依据**（Step 3b-1 会话两轮实测：①arb-envoff 对帧旧
 *   读数受修复轮 3 透空混入污染；②本会话同位像素 envon/envoff 干净分解——
 *   18cm 卡 2 亮瓣直射基 (150,149,145)〔中性微暖，暖白基础不在直射侧〕、
 *   吸收前间接 linear ≈ (0.13, 0.35, 1.14)〔**天空 b 分量 4× 直射**——简报
 *   幅度带 b×0.65–0.75 与首轮 (1.24,0.78,0.40) 均远不足以收敛，花瓣亮度本身
 *   由蓝谱环境承载，暖白化必须同时补 r/g〕）：ramp 落 18cm 亮瓣 ≈ (194,194,
 *   181)——r−b +13〔白锚 r−b +12 方向带命中〕/ mean 190 白轴窗内）。**域限定**：
 *   白端罩 = 开朵瓣面 (1−bud)(1−cyx)(1−sti) + 蕾盘白芯（rdl < 0.12 内盘）
 *   ——萼绿谷角带/黄柱头盘/蕾盘萼绿外环各色锚不经此路；叶域（v<3）与
 *   foliage/bark/深度材质零涉（纯色路——深度链零改动，影 pass 不吃色账）。
 *   直射两项零触碰。缓存键 '+warm' 追加（default 三档 → +dither+fat+warm
 *   ——见 GARD_FLOWER_WARM_ABSORB 块注）。
 *
 * 【皮语言不立号第十例维持（裁定 6）——枝龄 v 域门控第十式·绿嫩端档】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第十消费者）**：v∈[6.0,6.5)
 *     老灰-灰白 ↔ v∈[6.5,6.97] 嫩绿，smoothstep(6.42, 6.58) 中带过渡；3a
 *     冻结编码 v = 6.0 + ageNorm·0.97（老 0 → 嫩 1）。色端：老灰 0x7e7b74
 *     （「枝圆柱形，灰色」FRPS ＝ "becoming gray to grayish white" FOC 双志
 *     书）↔ 嫩绿 0x4d6e46（「嫩枝常被短毛」+ 当年生绿端 buds resinous FOC +
 *     照片绿嫩梢 fr2）——**两段谱无中段**（裁定 6：嫩端绿非红紫，不触发
 *     rosa 三段谱；euonymus 绿嫩端式同判第十例）。
 *   - **absence 锁**：零皮孔纹理（无记载 Unknown 记档不阻塞——vs 山茶黑色
 *     皮孔点首建账，本种 absence）/ **零微四棱 u 域载波**（euonymus 四棱枝
 *     特有——本种「枝圆柱形」terete 直句反向 absence）/ 零纵裂/剥落/毛被
 *     纹理（嫩枝短毛亚像素——皮刺/托叶亚像素否决判例法同判）；平滑低纹理
 *     微变 ±4% + 基部弱暗化（1.30m 锚等比 0.10–0.62m 带 ×0.35 低调弱档，
 *     High）。苔藓/地衣不做。
 *
 * 【风动两层——1.3m M8 小灌木档 + 花卡快颤中位插档（uv.y 阈值 3.0 域卡种
 *   路由两档；**花幅 < 叶幅——不触发山茶花幅>叶幅首例**）】整丛缓摆 ~0.21Hz
 *   / 顶梢 ~2.2cm（**1.3m M8 档**：摆幅 0.021〔rosa 1.5m/rhododendron 同值
 *   不开新值——小体量 0.020 < 0.021 < 中大 0.024 值域链带内直取；1.30 =
 *   euonymus 1.10 与 rosa 1.50 档间中位，取 rosa 档值记档〕；频率 1.33；
 *   aSeed 个体相位，hash 常数 117.383/91.511 与先例相位流去相关）+ 卡级快颤
 *   两档域路由：**花卡 = 低中频中幅档 10–15 rad/s × ≤4.0mm**（**5–8cm 蜡质
 *   厚瓣中位插档**——族内快颤谱第三档：纸质漏斗瓣 rosa/杜鹃/hibiscus 高频
 *   低幅 17–25 × ≤3.0mm < 本例蜡质厚瓣 10–15 × ≤4.0mm < 山茶 8cm 厚革质
 *   大花低频高幅 9–14 × ≤5.8mm；花幅 5–8cm < 叶幅 5–12cm——幅值不开山茶
 *   上探例）∥ **对列叶卡 = 中频中幅档 12–17 rad/s × ≤4.6mm**（0.04–0.08m
 *   对列革质中大卡惯量档——euonymus/viburnum tier 同值）；皮组 aBend 恒 0
 *   恒静。**树高锚 1.30m 本地单源**（×0.76923——3c species 表同源漂移锁）。
 *   风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【GARD_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位对列叶卡多数档常数转录：叶卡 ≈ 96% ⇒ canopy 单式 = 叶卡档）】
 *   ① 树高锚 1.30 m（倒数 0.76923——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.021（1.3m M8 小灌木档——rosa 1.5m 档同值不开新值）；③ 缓摆频率 1.33
 *   Hz 级；④ 整丛相位 hash 常数 117.383（偏移 5.9）；⑤ 快颤相位 hash 常数
 *   91.511（偏移 6.9）；⑥ 叶卡幅值 0.0046（≤4.6mm）；⑦ 花卡幅值 0.0040
 *   （≤4.0mm——蜡质厚瓣中位插档）；⑧ 叶卡频率带 12.0 + 5.0（12–17 rad/s）；
 *   ⑨ 花卡频率带 10.0 + 5.0（10–15 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂
 *   分量 0.18 + 法线扑 0.9。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级高脚碟 6 裂场（卡心锚定 + cos6θ 正确链
 *     + convolute 扭转 + 合瓣管基深谷 0.10–0.14 + 狭长倒卵瓣 + 黄柱头盘 +
 *     长绿萼谷角尖 + 转色时序场 + 纺锤白蕾 + 蜡质质感）/ Mid/Low 花域
 *     SIMPLE（盘级 + 蕾盘 + 谱位统计）；叶域三档同体 SDF（全缘零齿 ⇒ 无
 *     alpha 档差）+ 色层档差（High = 叶团 + 侧脉二面增强 / Mid·Low = 去叶
 *     团去脉〔透射 High/Mid 保留〕/ Low = 去透射，片元 Mid·Low 零噪声）。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶色两卡同源冻结）；花域
 *     分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 基部弱暗化；Mid = 平滑微变 + 两段
 *     分置（暗化随档去——中距身份 = 枝龄两段色分置）；Low = 色调均值化 +
 *     两段分置（远距剪影项三档保留——冠缘绿嫩梢 vs 灰老干），零噪声采样。
 *   - depth：叶卡 SDF 三档同体（单一变体）+ 花卡 SIMPLE 三档同体 + 皮组
 *     实心守卫（aLeafRand ≡ 0 → step(0.0001) mix + v≥6.0 域守卫双保险
 *     ——platanus 恒等 attribute 先例）；不随 preset 分叉。
 *   - customProgramCacheKey：'gardenia:canopy'[:level][:preset] /
 *     'gardenia:bark'[:level] / 'gardenia:canopy-depth'[:level]（canopy default
 *     三档 × '+dither+fat+warm'〔fade + 3a 补偿 + 3b-1 短波吸收三层追加〕/
 *     canopy foliage 三键 × '+dither' + bark 3 键 +dither + depth 3 键裸 =
 *     12 键全异；gardenia 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3×
 *     + 对列 SDF（lattice + 包络 pow×2 + |s| 镜像 ≈ 3×）+ 色合成（变奏/侧脉/
 *     两面差/透射 ≈ 2×）≈ **8×**；花路径 = 朵位锚定 ≈ 1× + 高脚碟 6 裂场
 *     （z²/z³ 复乘 + twist sincos + pow×2 + 萼/蕾 ALU ≈ 2.5×）+ 色合成
 *     （转色场 + 柱头 + 萼绿 + 蜡质 ≈ 2×）≈ **6×** → 取 **8×**（叶路径）；
 *     Mid ≈ 4.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 ALU ≈ 1.5× ≈ **4.5×** /
 *     Low ≈ 1×；
 *   - 深度片元 = 对列 SDF + 花盘级 纯 ALU ≈ **5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（复数幂 z⁶ 链免 atan + convolute 扭转 φ(r) 旋转合成免极坐标 +
 *     对列卡 |s| 镜像包络免极坐标）。
 *
 * 【镜像偏离记档（vs camellia/viburnus/euonymus/pittosporum 复制源——简报
 *   明示项，非契约破例）】
 *   ① vs viburnum 叶卡：**全缘零齿载波**（alpha 零载波——vs 浅波 53.41；
 *     pittosporum 锁谱第三例）+ **渐尖/骤尖先端 1.30–1.48**（vs 短尖钝头
 *     0.86–0.98——先端谱系上移两档）+ **楔形基 0.82–0.72**（vs 宽楔 0.84–
 *     0.72 同带微收）+ **二面性反向**（下面较暗 ×(0.86,0.89,0.92)——vs 山茶
 *     下面淡绿 ×(1.12,1.15,1.02) 直句反向差分）+ **单变体三档**（vs High/
 *     Simple 两变体——全缘无 alpha 档差位）+ 侧脉 8–15 对**背面增强 ×1.6**
 *     （「在下面凸起，在上面平」二面读向——vs 山茶两面同强）。
 *   ② vs camellia 花卡：**convolute 径向扭转**（φ(r) 旋转合成——族内首例
 *     花型扭转位）+ **合瓣管基深谷 0.10–0.14**（vs 离瓣浅环 0.20–0.25——
 *     高脚碟狭管口 vs 碟形浅环）+ **狭长瓣 pow0.72**（vs 阔瓣 pow0.58）+
 *     **无微凹**（"obtuse to rounded"——vs pow18 微凹 absence）+ **无蕊环
 *     连杯/药点环**（花丝极短藏于管内——「花丝极短，花药线形…伸出」FRPS：
 *     药线形伸出归管口读向不建环；vs 山茶 12 药点环 absence）+ **长绿萼
 *     谷角尖 1.12–1.30 Rb**（vs 苞萼弱表达 0.07 Rb——萼/花径比一档之上）+
 *     **白主谱 + 转色时序场**（vs 四端点等权统计谱——白主谱限幅 + 乳黄少数
 *     端，pittosporum age 场机制移植）+ **无微皱**（waxy 平滑——vs cos12θ
 *     微皱 absence）。
 *   ③ 皮：**两段第十式绿嫩端档**（嫩绿 ↔ 老灰——euonymus 式第十例；vs 山茶
 *     嫩紫褐弱色差档）+ **皮孔 absence**（Unknown 记档——vs 山茶黑色皮孔点
 *     首建账）+ **微四棱 absence**（terete 圆柱直句——vs euonymus 四棱枝
 *     载波反向）。
 *   ④ 风动：**花卡快颤中位插档 10–15 × ≤4.0mm**（蜡质厚瓣——纸质 17–25 ×
 *     3.0 与山茶厚革 9–14 × 5.8 之间族内第三档；花幅 < 叶幅不开山茶上探
 *     例）+ 1.3m M8 档摆幅 0.021（rosa 1.5m 档同值不开新值）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 椭圆-长圆包络为归一坐标固定帧（真叶长宽比 1.9–2.6 全谱带由 3a 卡幅
 *     域承载——SDF 侧零逐卡 aspect 通道，杜鹃/山茶同判）；
 *   ② 高脚碟冠管的立面（侧面管筒 3–5cm × 4–6mm）不建模——卡面法线外向
 *     仰面读向下面喉部柱头点承载（3a 外向仰面卡 + 黄柱头盘的合成读向）；
 *   ③ 托叶 4–13mm 亚像素（身份记档建模零承诺——rosa 托叶先例）；
 *   ④ 喉部疏柔毛亚像素不建（FRPS 直句——微纹理档记档）；
 *   ⑤ 侧脉 8–15 对的逐对不分辨（两条斜伸统计带——先例同判）；
 *   ⑥ 白/乳黄人口配比 ≈70/30 为工程限幅分布（转色时序场无频谱权威——
 *     hab1 单帧统计态读向，族门视觉复核候选）；
 *   ⑦ 重瓣白蟾 var. fortuneana / 斑叶 / 矮生栽培群 + 山栀/水栀商品两型域外
 *     记档（presets 主锚原种单瓣 6 裂——裁定 1/9）；
 *   ⑧ 芳香/夜开非视觉身份轴记档不建模（FOC 属句——任务书口径）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——本 Step 消费侧结论）】
 *   ① GARDENIA_FLOWER_CARD_W_MID：3a 派生 (0.05+0.08)/2 = 0.065 ✓ 单源
 *      import 再导出（禁双写——测试锁 === 派生式）；
 *   ② 三域 v 域表：3a LEAF_UV_V 0.0→2.97 / FLOWER_UV_V 3.0→5.95 / 皮
 *      6.0+ageNorm·0.97 ✓ 与 Step 2 契约逐位一致；
 *   ③ 卡种 u 语义：对列叶 emitCardSpatial uPhase=false（横向空间坐标）/
 *      花卡 uPhase=true（**T014.10R Step 2 后 = 卡心横向锚 s_c**——原逐卡相
 *      位语义废止）+ aLeafRand = cardRand 同值双消费 ✓；
 *   ④ 花卡外向仰面（+30°–+55° 仰角）——方案 A cross(UP, 法线) 非共线前提
 *      结构性成立 ✓；
 *   ⑤ 皮组 aBend/aLeafRand 恒 0 ✓（3a emitCardSpatial 皮路不写 rand——
 *      深度实心守卫双保险前提）。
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
 *   default=盛花白花疏布混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   GARDENIA_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { GARDENIA_FLOWER_CARD_W_MID } from './gardeniaGeometry';
import {
  GARDENIA_PRESET_COLOR_ANCHORS,
  type GardeniaPresetColorAnchors,
} from './gardeniaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`gardenia 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（3a 已落地——单源 import 消费，合并对账①收口）────────────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * gardeniaGeometry 派生 (FLOWER_CARD_W_MIN 0.05 + 上界 0.08)/2 = 0.065——真
 * 花径工程主域 5–8cm〔NC State 2–3 in 直句 + 构件展开推导叠合——疑点 1 定档〕
 * 近 1:1 映射。朵级真比例第五例中位直绘：花径 ≈ 0.88–0.96 卡宽〔rosa 4–5 /
 * 杜鹃 3.5–6 / hibiscus 5.2–5.9 / 山茶 6–10 带内中位——裁定 1〕）。
 */
export { GARDENIA_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（T014.10R Step 2 单朵卡心锚定）：(3.0 + 5.95) / 2 = 4.475——朵位
 *  锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值不动**——域路由判定 v ≥ 3 依赖，
 *  族冻结契约） */
const GARD_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位）：名义 1/2.95 ≈ 0.33898（v 跨度 2.95 ↔
 *  名义卡长 1×W_MID——几何 width 0.05–0.08 × ratio 0.9–1.1 逐卡变化 ⇒ 名义外各向
 *  异性公差 |L/W_MID − 1| 极端 ~±30%〔slot-0 实测带 ~[0.82, 1.29]——T014.10R
 *  Step 2 CPU 复算记档〕；不引入每卡 attribute——名义常量 + 公差记档口径。旧
 *  位点阵 ASP = 1/0.85 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽——错配
 *  ~3.4× 即 Step 1 仲裁确证的 squeeze 根因〔旧 GARD_FLOWER_ASP 常量随位点阵
 *  废止移除——对列叶卡 GARD_CARD_ASP = 1/0.85 消费不变〕） */
const GARD_FLOWER_V_TO_S = 1 / 2.95;

/** 对列叶卡各向同性比（t 单位→卡内横向单位折算）：卡长/卡宽 = 1/0.85（对列卡
 *  家族冻结比——euonymus 首例 + viburnum 第二例沿用，本例第三消费者；卡物理
 *  长宽比由 3a profile leafAspect 域〔1.9–2.6〕承载，SDF 侧名义折算常量） */
const GARD_CARD_ASP = 1 / 0.85;

/**
 * 树高锚（风动摆幅归一 / 冠基带参考）：**1.30m 本地单源**（profile slot-0
 * heightDomain [1.23, 0.14] 域中值 1.30 直读对账一致〔偏差 0%〕——**3c
 * species 表同源锚·漂移锁**；3c 实测后偏差 >2% 归校准轮同步回调〔回调位 =
 * GARD_WIND position.y 行 + GARD_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅
 * 0.021 / 频率 1.33 为绝对物理量不随锚联动）。
 */
const GARD_TREE_HEIGHT = 1.3;

// ── 色锚单源（**profile 上游 = GARDENIA_PRESET_COLOR_ANCHORS**——十键冻结表
//    第五例〔Step 2 已交付冻结命名与键集〕；花谱两端 + 中景三端 + 叶亮绿 +
//    枝龄两段〔twig/oldStem = profile stemMaterial 单源再导出〕+ 冠色双键；
//    GLSL 绝对赋值 / 构造色 / 3a swatch / 3c 冠色行全部经该表）──────────────────

export { GARDENIA_PRESET_COLOR_ANCHORS };
export type { GardeniaPresetColorAnchors };

/** 叶卡基色：上面亮绿 #41723a（leaf——default/foliage 两卡同源；「上面亮绿」FRPS——G−R = 49 亮绿主锚 + 革质高光归 roughness/背面 tint） */
export const GARDENIA_LEAF_CARD_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.leaf;
/** 花白主锚 #f6f3ea（flowerWhite——白主谱主读向端 + 转色 age 场白端；「花冠白色」FRPS 白端 + fl1/fl2 纯白双问） */
export const GARDENIA_FLOWER_WHITE_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花乳黄转色端 #e8d6a0（flowerCream——"white to cream and age to yellow" NC State 转色直句乳黄端；人口层时序场少数端） */
export const GARDENIA_FLOWER_CREAM_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.flowerCream;
/** 纺锤白蕾端 #ecebe0（bud——蕾相微灰绿调白端；照片读向工程映射） */
export const GARDENIA_BUD_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.bud;
/** 长绿萼端 #3a5a33（calyx——萼裂片绿端 + 蕾盘萼绿基；深于叶绿一档〔Step 2 冻结〕） */
export const GARDENIA_CALYX_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.calyx;
/** 黄柱头端 #d9b23f（stigma——柱头纺锤形金黄端；「柱头纺锤形，伸出」FRPS + fl2 黄柱头微露双问） */
export const GARDENIA_STIGMA_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.stigma;
/** 嫩枝绿 #4d6e46（twig——枝龄两段嫩端 + profile stemMaterial 单源再导出；当年生绿端） */
export const GARDENIA_TWIG_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰-灰白 #7e7b74（oldStem——两段老端 + bark 基色记账位 + profile stemMaterial 单源再导出） */
export const GARDENIA_OLD_STEM_COLOR = GARDENIA_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a GARDENIA_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type GardeniaMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(GARDENIA_LEAF_CARD_COLOR);
const flowerWhiteLinear = new THREE.Color(GARDENIA_FLOWER_WHITE_COLOR);
const flowerCreamLinear = new THREE.Color(GARDENIA_FLOWER_CREAM_COLOR);
const budLinear = new THREE.Color(GARDENIA_BUD_COLOR);
const calyxLinear = new THREE.Color(GARDENIA_CALYX_COLOR);
const stigmaLinear = new THREE.Color(GARDENIA_STIGMA_COLOR);
const twigLinear = new THREE.Color(GARDENIA_TWIG_COLOR);
const oldStemLinear = new THREE.Color(GARDENIA_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 1.3m M8 小灌木档（aSeed 个体相位）+ 卡级快颤两档**卡种
 * 域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡**低中频中幅**（5–8cm 蜡质
 * 厚瓣中位插档——族内快颤谱第三档：纸质 17–25 × ≤3.0 < 本例 10–15 × ≤4.0 <
 * 山茶厚革大花 9–14 × ≤5.8；花幅 < 叶幅不开山茶上探例）/ 对列叶卡中频中幅
 * （0.04–0.08m 对列革质中大卡惯量档——euonymus/viburnum tier 同值）。公式
 * 方法沿先例验收配方；数值记档：hash 常数 117.383/91.511（与先例相位流去
 * 相关）+ 树高锚 **1.30m 本地单源**（×0.76923——3c species 表同源漂移锁；
 * 摆幅 0.021 / 频率 1.33 为绝对物理量不随锚联动——0.021 = rosa 1.5m 档同值
 * 不开新值〔小体量 0.020 < 0.021 < 中大 0.024 值域链带内直取〕）。
 */
const GARD_WIND = /* glsl */ `
// gardenia wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float gardWindPhase = fract(sin(aSeed * 117.383 + 5.9) * 43758.5453);
float gardWindH = clamp(position.y * ${fmt(1 / GARD_TREE_HEIGHT)}, 0.0, 1.0); // /1.30m 本地单源锚（profile slot-0 heightDomain 域中值直读——3c species 表同源漂移锁；3c 实测偏差 >2% 归校准轮）
float gardSway = gardWindH * gardWindH * 0.021 * sin(uTime * 1.33 + gardWindPhase * 6.28318 + gardWindH * 1.4); // 摆幅 0.021 M8 小灌木档（rosa 1.5m 档同值不开新值：小体量 0.020 < 0.021 < 中大 0.024）/ 频率 1.33（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡低中频中幅（5–8cm 蜡质厚瓣中位插档 10–15 rad/s × ≤4.0mm——族内快颤谱第三档 + aBend 契约实值）/ 对列叶卡中频中幅（0.04–0.08m 对列革质中大卡惯量 12–17 rad/s × ≤4.6mm——euonymus/viburnum tier 同值）
float gardIsFlower = step(3.0, uv.y);
float gardFlutterPhase = fract(sin((aSeed + aLeafRand) * 91.511 + 6.9) * 43758.5453);
float gardFlutterAmp = mix(0.0046, 0.0040, gardIsFlower); // 中频中幅 ≤4.6mm（对列革质中大卡）/ 低中频中幅 ≤4.0mm（蜡质厚瓣花卡——中位插档）
float gardFlutterW = mix(12.0 + 5.0 * gardFlutterPhase, 10.0 + 5.0 * gardFlutterPhase, gardIsFlower); // 12–17 / 10–15 rad/s 两档（花频率低——厚瓣惯量）
float gardFlutter = aBend * gardFlutterAmp * sin(uTime * gardFlutterW + gardFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (gardSway + gardFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(gardSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * gardFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const GARD_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 对列革质叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 栀子对列革质叶卡覆盖率·全缘版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u − 0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）** / v 域
 * [0, 2.97] 原始坐标平移不变；逐对/逐卡 hash 源 = **aLeafRand**）：viburnum
 * 对列卡同语言第三消费者——对列轴带 ∪ 对生叶对列两层 + 两叶 ±s 严格镜像
 * （共享逐节 hash——茜草科对生科征的卡内表达，fraxinus「对生严格变体」同款
 * 纪律）；三差分位 = 椭圆-长圆包络（峰 v 0.47–0.54 中带——「长圆状披针形、
 * 倒卵状长圆形、倒卵形或椭圆形」FRPS 多形域纵长主形带）+ 楔形基 0.82–0.72
 * （「基部楔形或短尖」）+ **渐尖/骤尖先端指数 1.30–1.48（先端谱系第六位——
 * 「顶端渐尖、骤然长渐尖或短尖而钝」+ 照片椭圆骤尖 drip tip）** + **全缘零
 * 齿载波（pittosporum 锁谱第三例——alpha 零载波）**；**零 facVnoise 引用是
 * 深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性约束）**；返回近似
 * 符号距离的覆盖率坡（edge/0.022——中大卡 AA 口径：euonymus 0.016 小卡 ↔
 * viburnum 0.028 大卡之间）。out 参四通道无条件覆写（X4000 口径——深度调用
 * 以哑元接收）。**单一变体三档同体**（全缘 ⇒ 无载波类 High-only alpha 差分
 * 位；对列结构/包络/先端 = 全档身份——档差全在色层）。
 */
const GARD_LEAF_SDF = /* glsl */ `
float gardLeafAlpha(vec2 gardUv, float gardR, out float gardLw, out float gardLv, out float gardLh, out float gardAx) {
  gardLw = 0.0; gardLv = 0.5; gardLh = 0.0; gardAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float gardS = gardUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中；对生 ±s 镜像语义直接承载）
  float gardT = gardUv.y; // 原始域坐标 [0,2.97]（平移不变场——卡内任意 v 基位统计等价，对 3a 卡 v 基位稳健）
  // 对生叶对列：对距 0.36–0.46 t 单位（中大卡档——euonymus 0.28–0.34 小叶密对列 ↔ viburnum 0.44–0.54 大叶疏对列之间；卡全跨度 [0,2.97] 每卡 ≈6.4–8.2 对；逐卡常数 hash 源 = aLeafRand）+ 基位相位平移（任意卡窗统计等价）
  float gardSig = 0.36 + 0.10 * fract(gardR * 9.1 + 0.27);
  float gardT0 = fract(gardR * 5.13) * gardSig;
  float gardK = floor((gardT - gardT0) / gardSig + 0.5);
  float gardTk = gardK * gardSig + gardT0; // 最近对生节位
  float gardH = fract(sin(gardK * 297.3 + 23.1 + gardR * 9.1) * 43758.5453); // 逐节（对生对单位）hash——aLeafRand 通道（uv.u 空间坐标不承载逐卡常数）
  float gardPresent = step(0.04, fract(gardH * 7.1)); // 96% 节位有对（缺席 = 节间裁穿——簇内孔隙）
  // 对列轴带（对生对的着轴短枝——通贯卡窗连续细带；色层小枝绿细位消费）
  float gardAxW = 0.024 + 0.008 * fract(gardR * 7.17);
  float gardAxE = gardAxW - abs(gardS);
  gardAx = step(0.0, gardAxE); // 轴带罩（色层小枝绿细位消费）
  // 对生叶对（两叶 ±s 严格镜像 = |s| 折算进 +叶帧——共享 lean/长/宽/包络相位的逐节 hash = 对生科征卡内表达）
  float gardLean = 0.42 + 0.36 * fract(gardH * 3.17); // 叶仰角 0.42–0.78 rad（约 24–45°——革质硬叶平展微降档 vs euonymus 0.45–0.85）
  float gardLL = 0.38 + 0.10 * fract(gardH * 5.31); // 叶长 0.38–0.48 s 单位（中大卡档——euonymus 0.34–0.42 ↔ viburnum 0.42–0.52 之间）
  float gardAsp = 1.75 + 0.70 * fract(gardH * 4.71); // 长宽比 1.75–2.45（真叶 5–12 ÷ 2–5cm 配对主形带——profile leafAspect 1.9–2.6 域对齐）
  float gardHw = gardLL / (2.0 * gardAsp); // 半宽极值
  float gardPw = mix(0.92, 1.14, fract(gardH * 6.13)); // 椭圆↔长圆逐对变奏（峰 v 0.47–0.54 中带——FRPS 多形域纵长主形带；vs euonymus 倒卵 1.00–1.40 偏先端端）
  float gardEb = mix(0.82, 0.72, fract(gardH * 8.31)); // 基指数 0.82–0.72（「基部楔形或短尖」楔形带——viburnum 宽楔 0.84–0.72 同带微收）
  vec2 gardDt = vec2(abs(gardS), (gardT - gardTk) * ${fmt(GARD_CARD_ASP)}); // 节位相对量（|s| 对生镜像折叠进 +叶帧；t ×ASP = 家族名义各向同性折算——对列卡冻结比 1/0.85）
  vec2 gardA = vec2(cos(gardLean), sin(gardLean)); // 叶轴（+叶帧——−叶为其镜像）
  float gardXp = dot(gardDt, gardA); // 沿叶轴（0 节位 → L 叶尖；节位后方负值经 v clamp 裁）
  float gardYp = abs(dot(gardDt, vec2(-gardA.y, gardA.x))); // 横叶轴
  float gardV = clamp(gardXp / gardLL, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float gardApex = 1.30 + 0.18 * fract(gardH * 7.39); // 先端指数 1.30–1.48（渐尖-骤尖带——「顶端渐尖、骤然长渐尖或短尖而钝」FRPS + 椭圆骤尖照片 lf1；谱系第六位：钝头端 1.30–1.32 之上至骤尖上探）
  float gardEnvSin = sin(3.14159 * pow(gardV, gardPw));
  float gardEnv = gardHw * pow(gardEnvSin, mix(gardEb, gardApex, smoothstep(0.30, 0.94, gardV))); // 包络：楔形基 → 渐尖/骤尖先端（apex 1.30–1.48——渐尖谱带）
  float gardEdge = mix(-1.0, gardEnv - gardYp, gardPresent); // 全缘零齿载波（NC State Entire + 照片 Q2 两帧——志书种句无明写记档；pittosporum 锁谱第三例：alpha 零载波，族齿载波全列不进）
  gardLw = mix(0.0, clamp(gardYp / max(gardHw, 0.0001), 0.0, 1.5), gardPresent); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉/侧脉色层消费）
  gardLv = mix(0.5, gardV, gardPresent); // 叶内纵向（脉色层消费；结构外 0.5 中性）
  gardLh = mix(0.0, gardH, gardPresent); // 逐节 hash（变奏色层消费）
  return clamp(max(gardAxE, gardEdge) / 0.022 + 0.5, 0.0, 1.0); // alpha = 轴带 ∪ 叶对（坡宽 0.022——中大卡 AA 口径，三档同步）
}
`;

// ── 枝顶单生朵级花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────

/**
 * 花卡结构核心（**T014.10R Step 2：单朵卡心锚定**——原「方案 A 平移不变位点阵」
 * 废止。Step 1 仲裁确证：花几何发射单朵近方卡〔ratio 0.9–1.1〕而位点阵从叶卡族
 * 「每卡多结构」语义冻结继承——ASP=1/0.85 折算隐含 1 v ≈ 0.85 卡宽 vs 实测
 * 1 v ≈ 0.34 卡宽错配 ~3.4× ⇒ 朵被纵向压扁成横带 + 每卡 ~3.1 位点 vs「1 卡 =
 * 1 朵」设计叙事）：gardFSpread = 横向坐标重建保留（s 仍为位心绝对坐标——表面/
 * 深度两材质同名同值）；**gardFSite = 朵位锚定卡 uv 中心**——bx = s − s_c（卡内
 * 横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w 与重建轴逐位同向 ⇒ 卡心处
 * s = s_c 精确）、by = (t − 4.475)·ASP2（名义折算 1/2.95）、变奏 hash 源 = 散列
 * 预处理 fract(s_c·4093.7)（s_c 为 |值| ~5 的 signed 实数——直入 fract(s_c·k)
 * 小系数链分布质量不足；乘大系数散列后进族内 fract(hm·k) 链，且乘法散列
 * CPU/GPU 逐位一致无 sin 大参数差）、present 恒 1（**株级疏布归 3a 人口层**
 * 〔q≥0.72 外冠壳路由门——疏布主承载在人口不在卡级缺席〕；卡级 2% 缺席语义
 * 废止：几何每卡一朵已保证，卡级缺席 = 空卡与「1 卡 = 1 朵（朵人恒 1）」叙事
 * 冲突——T014.10R Step 2 裁定记档）。**零 facVnoise**（inline ALU——深度同源
 * 红线）。v 采原始域坐标（v 域 [3.0,5.95] 数值不动——族冻结契约）。
 */
const GARD_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（T014.10R Step 2 语义升级——原逐卡相位废止；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向仰面卡〔仰角 +30°–+55°〕法线恒与 UP 非共线，前提结构性成立；几何 placement.w 与本轴逐位同向〔Step 1 仲裁 dot=+1 ×14/14〕；
// 归一分母单源 = GARDENIA_FLOWER_CARD_W_MID）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float gardFSpread(vec3 gardFWPos, vec3 gardFWNrm) {
  return dot(gardFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), gardFWNrm))) / ${fmt(GARDENIA_FLOWER_CARD_W_MID)};
}
// 朵位锚定（T014.10R Step 2 单朵卡心锚定——平移不变位点阵折叠废止）：1 卡 = 1 朵（朵人恒 1 归 3a 挂点路由〔顶位簇末 1 位零 rng〕）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）。
vec4 gardFSite(float gardFS, float gardFT, float gardFPh) {
  float gardFHm = fract(gardFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(gardFS - gardFPh, (gardFT - ${fmt(GARD_FLOWER_V_CENTER)}) * ${fmt(GARD_FLOWER_V_TO_S)}, gardFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级高脚碟 6 裂旋转平展场直接驱动 alpha**）：
 * alpha = 蕾盘 ∪ 开朵 limb ∪ 萼谷角绿尖（朵位锚定单一来源 gardFSite——卡心
 * 锚定 bx/by）；
 * **6 裂场 cos6θ 复数幂正确链 z→z²→z³→z⁶**（Re(z⁶) = Re((z³)²)——禁
 * z⁵/z³ 错链）+ **convolute 径向扭转 φ(r)**（「裂片旋转排列」FOC 属句
 * convolute in bud 的开花残影——φ = 逐朵旋转 + 0.50·(r/Rb) 径向剪切，
 * 免 atan；fl2「6 狭长瓣平展风车微顺时针扭转」双问读向）+ **合瓣管基深谷
 * kF 0.10–0.14**（高脚碟狭圆筒冠管 3–5cm × 4–6mm → 管口 r/Rb ≈ 0.06–0.10
 * ——瓣间谷底直达管口的深谷星形端）+ **狭长倒卵瓣 pow0.72**（裂片 1.5–4 ×
 * 0.6–2.8cm ≈ 2.4 纵比——vs 山茶阔瓣 pow0.58）+ **先端圆钝无微凹**
 * （"obtuse to rounded" FOC——山茶 pow18 微凹 absence）+ 朵半径 0.44–0.48
 * （真比例直绘第五例中位：2·Rb ≈ 0.88–0.96 卡宽 ⊂ 花径 5–8cm 工程主域）。
 * 色通道六路（age 转色场 / rdl 朵内径向 / tint 蜡质 / bud 蕾盘 / cyx 萼绿
 * 罩 / sti 柱头盘）不影响 alpha 形状、只乘色。out 参六通道无条件覆写（X4000
 * 口径——深度调用以哑元接收）。零 facVnoise 零 atan（深度同源红线）。
 */
const GARD_FLOWER_ALPHA = /* glsl */ `
float gardFlowerAlpha(vec2 gardFUv, float gardFS, float gardFRand, out float gardFAge, out float gardFRdl, out float gardFTint, out float gardFBud, out float gardFCyx, out float gardFSti) {
  gardFAge = 0.0; gardFRdl = 0.5; gardFTint = 1.0; gardFBud = 0.0; gardFCyx = 0.0; gardFSti = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float gardFT = gardFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float gardFPh = gardFUv.x; // 卡心横向锚 s_c（T014.10R Step 2 语义升级——几何冻结契约；signed 实数）
  vec4 gardFSi = gardFSite(gardFS, gardFT, gardFPh);
  vec2 gardFBp = vec2(gardFSi.x, gardFSi.y); // 朵内坐标（各向同性折算）
  float gardFD = length(gardFBp); // 距点心
  float gardFRb = 0.44 + 0.04 * fract(gardFSi.z * 6.11); // 朵半径 0.44–0.48（真比例直绘中位——2·Rb ≈ 0.88–0.96 卡宽 ⊂ 花径 5–8cm 工程主域）
  float gardFBudOn = step(fract(gardFSi.z * 5.71), 0.18); // 蕾→开 hash 子域（18% 蕾——hab1「2 全开 + 1–2 谢花 + 数蕾」株级统计态的蕾端在读向，非时相承诺）
  float gardFBudR = gardFRb * (0.32 + 0.06 * fract(gardFSi.z * 9.31)); // 蕾盘半径（小于开朵——纺锤蕾）
  // 高脚碟 6 裂旋转平展场（免 atan 复数幂 z→z²→z³→z⁶ 正确链 + convolute 径向扭转 φ(r) 旋转合成——Re(z⁶) = Re((z³)²)；瓣数 6 = FRPS「通常6裂」＝ FOC "(5 or)6(-8)" + fl1/fl2 六裂双问——lagerstroemia/camellia 后第三消费者）
  float gardFRot = fract(gardFSi.z * 7.61) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float gardFTw = gardFRot + 0.50 * gardFD / max(gardFRb, 0.0001); // convolute 径向扭转（「裂片旋转排列」——φ(r) = 逐朵旋转 + 0.50·(r/Rb) 剪切：朵缘角偏 ≈0.47 rad ≈ 27°，fl2 微顺时针扭转读向）
  float gardFCR = cos(gardFTw);
  float gardFSR = sin(gardFTw);
  vec2 gardFZ = vec2(gardFBp.x * gardFCR + gardFBp.y * gardFSR, gardFBp.y * gardFCR - gardFBp.x * gardFSR); // 朵内旋转（扭转后坐标——z 域）
  vec2 gardFZ2 = vec2(gardFZ.x * gardFZ.x - gardFZ.y * gardFZ.y, 2.0 * gardFZ.x * gardFZ.y); // z²
  vec2 gardFZ3 = vec2(gardFZ2.x * gardFZ.x - gardFZ2.y * gardFZ.y, gardFZ2.x * gardFZ.y + gardFZ2.y * gardFZ.x); // z³ = z²·z
  float gardFRe6 = gardFZ3.x * gardFZ3.x - gardFZ3.y * gardFZ3.y; // Re(z⁶) = Re((z³)²)——正确链终点（非 z⁵/z³）
  float gardFR2 = max(dot(gardFBp, gardFBp), 0.000001);
  float gardFR6 = gardFR2 * gardFR2 * gardFR2; // |z|⁶ = (r²)³ 单名暂存（014.10 修复轮：除式单一化——真 GPU 对照实测〔RTX 2080 Ti / ANGLE D3D11：minimal 44.4% / 产品程序重建 43.3% 原始 alpha 健康、X4008 不复现〕——本行与下列显式界为求值链 total 化硬化，界内输入数学零差；产品侧零可见分歧未在本轮静态重建中复现，活体取证归复验轮）
  float gardFC6 = clamp(gardFRe6 / gardFR6, -1.0, 1.0); // cos6θ 显式界 [-1,1]（014.10 修复轮：越界即下游 pow 未定义域——真 GPU 实测 pow(负底,0.72)→NaN ∧ clamp(NaN,0,1)=0，界硬化封死该路径；界内 |cos6θ|≤1 恒等）
  float gardFPet = clamp(0.5 + 0.5 * gardFC6, 0.0, 1.0); // 六瓣波显式界 [0,1]（峰 = 瓣心 / 谷 = 瓣间——014.10 修复轮：pow(·,0.72) 入参域 total 化，界内与原式逐位一致〔JS 锚 45.9% 覆盖带不变〕）
  // 合瓣管基深谷环（高脚碟狭圆筒冠管 3–5cm × 4–6mm → 管口 r/Rb ≈ 0.06–0.10——瓣间谷底直达管口的深谷星形端）+ 狭长倒卵瓣（pow0.72——裂片 1.5–4 × 0.6–2.8cm ≈ 2.4 纵比）+ 先端圆钝（无微凹——"obtuse to rounded" FOC，山茶 pow18 微凹 absence）
  float gardFKf = 0.10 + 0.04 * fract(gardFSi.z * 8.53); // 管基深谷环 0.10–0.14（vs 山茶离瓣浅环 0.20–0.25 / 杜鹃合瓣融合环 0.40–0.46——高脚碟狭管口最深谷端）
  float gardFRad = gardFRb * (gardFKf + (0.94 - gardFKf) * pow(gardFPet, 0.72)); // 狭长倒卵瓣场（峰 0.94 Rb 端圆钝——无 pow18 微凹项）
  // 黄柱头微露盘（「花柱粗厚约 4.5cm，柱头纺锤形，伸出」FRPS + fl2 黄柱头微露喉部双问——r/Rb < 0.09 心部黄点位，@2m 花构型帧蕊点可辨档〔裁定 8〕）
  float gardFRr = gardFD / max(gardFRb, 0.0001); // 裸径向（Rb 归一——柱头/萼消费；014.10 修复轮：除法下限守卫——Rb 结构性 ≥0.44，守卫为全求值链 total 化的同类收口）
  gardFSti = (1.0 - smoothstep(0.05, 0.09, gardFRr)) * gardFSi.w * (1.0 - gardFBudOn); // 柱头盘（心部黄点——High only 近景位）
  gardFRdl = mix(0.5, clamp(gardFD / max(gardFRad, 0.0001), 0.0, 1.0), gardFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 瓣缘——蜡质缘亮带消费；结构外 0.5 中性）
  // 白→乳黄转色人口层时序场（pittosporum age 场机制移植到朵级卡——白主谱 ≈70% 限幅 + 乳黄端 ≈30% 少数 + 深Cream端 ≈5%；卡上位新花白端弱富集项沿机制；不走单卡瓣内梯度——裁定 1：朵内转色无照片承重）
  gardFAge = gardFSi.w * clamp(3.1 * (fract(gardFSi.z * 4.31) - 0.70) + (0.5 - fract(gardFT)) * 0.06, 0.0, 1.0);
  // 长绿萼谷角尖（萼裂片线状披针形 10–30mm「结果时增长，宿存」+ fl2「绿萼细裂片与管近等长」——谷角向门 × 绿尖外伸至 1.12–1.30 Rb：alpha 外扩 = 花剪影 6 绿尖星芒 + 谷角径向缘带绿着色；vs 山茶苞萼弱表达 0.07 Rb 一档之上）
  float gardFValley = 1.0 - smoothstep(0.30, 0.62, gardFPet); // 瓣间谷角向门（谷 = 萼尖外露位）
  float gardFCyxR = gardFRb * (1.12 + 0.18 * fract(gardFSi.z * 3.29)); // 萼尖外伸半径（长绿萼读向）
  gardFCyx = gardFValley * smoothstep(0.55, 0.85, gardFD / max(gardFRad, 0.0001)) * gardFSi.w * (1.0 - gardFBudOn); // 萼绿罩（谷角缘带——色层萼绿消费）
  float gardFCyxE = mix(-1.0, gardFCyxR - gardFD, gardFValley * gardFSi.w * (1.0 - gardFBudOn)); // 萼谷角绿尖 alpha 外扩（谷角向剪影延伸）
  // 蜡质 tint（waxy NC State——瓣面蜡质：瓣缘轻透亮带 +0.05 + 瓣谷微暗 0.90；无微皱〔山茶 cos12θ 微皱 absence——waxy 平滑面〕）
  float gardFMarg = smoothstep(0.84, 0.98, gardFRdl); // 瓣缘轻透亮带（蜡质亮带）
  gardFTint = (mix(0.90, 1.0, pow(gardFPet, 0.55)) + 0.05 * gardFMarg) * gardFSi.w + (1.0 - gardFSi.w); // 结构外中性 1.0
  gardFBud = (1.0 - smoothstep(gardFBudR * 0.86, gardFBudR, gardFD)) * gardFSi.w * gardFBudOn; // 蕾盘（色层萼绿基 + 白端芯两层消费）
  float gardFDiscO = mix(-1.0, gardFRad - gardFD, gardFSi.w * (1.0 - gardFBudOn)); // 开朵 limb（6 裂场 ∪ 萼谷角绿尖）
  float gardFDiscB = mix(-1.0, gardFBudR - gardFD, gardFSi.w * gardFBudOn); // 蕾盘 alpha（小圆盘）
  return clamp(max(max(gardFDiscO, gardFCyxE), gardFDiscB) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆 + 蕾盘
 * ——影 pass 不吃瓣级账同判，6 裂场/柱头点/萼尖随档去）；色通道降为盘级
 * 统计（age 转色谱位 + 蕾盘两层色）。深度材质三档同体取用本版；Low 花面
 * 壳卡同源消费（3a 花身份 Low 保留判例第五例——远读花色冠混相经花域壳卡
 * 承载）。
 */
const GARD_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float gardFlowerAlpha(vec2 gardFUv, float gardFS, float gardFRand, out float gardFAge, out float gardFRdl, out float gardFTint, out float gardFBud, out float gardFCyx, out float gardFSti) {
  gardFAge = 0.0; gardFRdl = 0.5; gardFTint = 1.0; gardFBud = 0.0; gardFCyx = 0.0; gardFSti = 0.0;
  float gardFT = gardFUv.y;
  float gardFPh = gardFUv.x;
  vec4 gardFSi = gardFSite(gardFS, gardFT, gardFPh);
  vec2 gardFBp = vec2(gardFSi.x, gardFSi.y);
  float gardFD = length(gardFBp);
  float gardFRb = 0.44 + 0.04 * fract(gardFSi.z * 6.11);
  float gardFBudOn = step(fract(gardFSi.z * 5.71), 0.18);
  float gardFBudR = gardFRb * (0.32 + 0.06 * fract(gardFSi.z * 9.31));
  float gardFDiscR = gardFRb * 0.88; // 盘级 alpha（6 裂场/萼尖随档去——影 texel 下不可辨）
  float gardFDr = gardFD / max(gardFDiscR, 0.0001); // 盘级径向归一
  gardFAge = gardFSi.w * clamp(3.1 * (fract(gardFSi.z * 4.31) - 0.70) + (0.5 - fract(gardFT)) * 0.06, 0.0, 1.0); // 转色谱位统计（与 High 逐式）
  gardFRdl = mix(0.5, clamp(gardFDr, 0.0, 1.0), gardFSi.w); // 盘级径向
  gardFBud = (1.0 - smoothstep(gardFBudR * 0.86, gardFBudR, gardFD)) * gardFSi.w * gardFBudOn;
  float gardFDiscO = mix(-1.0, gardFDiscR - gardFD, gardFSi.w * (1.0 - gardFBudOn));
  float gardFDiscB = mix(-1.0, gardFBudR - gardFD, gardFSi.w * gardFBudOn);
  return clamp(max(gardFDiscO, gardFDiscB) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 对列叶卡
 * SDF 裁切（三档同体——全缘零齿 ⇒ 无 alpha 档差）/ v∈[3.0, 6.0) 花卡
 * SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双
 * 保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe
 * 「深度色无关」先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复
 * 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const GARD_DEPTH_ALPHA = /* glsl */ `
float gardDepthAlpha(vec2 gardUv, float gardRand) {
  float gardD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (gardUv.y < 3.0) {
    float gardDLw = 0.0; float gardDLv = 0.5; float gardDLh = 0.0; float gardDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    gardD = mix(1.0, gardLeafAlpha(vec2(gardUv.x, gardUv.y), gardRand, gardDLw, gardDLv, gardDLh, gardDAx), step(0.0001, gardRand)); // 对列叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (gardUv.y < 6.0) {
    float gardDAge = 0.0; float gardDRdl = 0.5; float gardDTint = 1.0; float gardDBud = 0.0; float gardDCyx = 0.0; float gardDSti = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    gardD = mix(1.0, gardFlowerAlpha(vec2(gardUv.x, gardUv.y), gardFSpread(vTreePos, vCardNrm), gardRand, gardDAge, gardDRdl, gardDTint, gardDBud, gardDCyx, gardDSti), step(0.0001, abs(gardRand))); // 花卡裁切（SIMPLE 三档同体；T014.10R Step 2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return gardD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 对列叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域 [0,2.97] 原始坐标——冻结 uv 契约消费；两卡同源） */
const GARD_LEAF_HEAD = /* glsl */ `
// gardenia:leaf —— 对列革质叶卡 SDF 裁切 + 上面亮绿基色（叶卡域 u 卡内横向坐标〔卡心居中〕+ v∈[0,2.97] 原始坐标——冻结 uv 契约消费；逐对 hash 源 = vLeafRand〔gardLh 域〕；两卡同源）
float gardLw; float gardLv; float gardLh; float gardAx;
float gardAlpha = gardLeafAlpha(vUv, vLeafRand, gardLw, gardLv, gardLh, gardAx);
diffuseColor.a = gardAlpha;
gardCardAlpha = gardAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面亮绿基（绝对赋值——default/foliage 两卡同源；「上面亮绿」FRPS）
`;

/** 逐对变奏（SDF 逐节 hash gardLh 域——hue 中心阻尼式 ∥ luma 单边式混合形态第五例沿 hibiscus/rosa/rhododendron/camellia：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±6%） */
const GARD_LEAF_VAR = /* glsl */ `
float gardHueT = 0.5 + (fract(gardLh * 6.113 + 0.43) - 0.5);
vec3 gardHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.91), gardHueT);
float gardLuma = 0.93 + 0.13 * fract(gardLh * 4.317 + 0.29);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.21m ≈
 *  丛幅 1/6〔1.3m 档缩频——euonymus 1.1m 5.2 / rhododendron 1.5m 4.1 带内插档
 *  4.8〕；采样偏移与先例去相关） */
const GARD_LEAF_CLUMP = /* glsl */ `
gardClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.63, vTreePos.y - vTreePos.z * 0.61) * 4.8 + vec2(53.3, 47.9));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.21m 工程占位锚——常绿
 *  密圆冠贴地密生（1.30m 锚等比 0.16 挂高比——rosa/camellia 同式）；带宽
 *  0.80 ≈ 丛高主体带；3c 实测同步轮回调位） */
const GARD_LEAF_SHADE = /* glsl */ `
float gardShade = clamp((vTreePos.y - 0.21) / 0.80, 0.0, 1.0); // 丛冠基 ≈0.21m 工程占位（1.30m 本地锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：中脉结构性弱亮 + 侧脉 8–15 对弱表达（「侧脉8-15对，在下面凸起，
 *  在上面平」FRPS 直句——两条斜伸统计带 + **背面增强 ×1.6**〔下面凸起上面平
 *  的二面读向〕；中脉无黄绿色直句——结构性弱亮不发明色相〔vs 山茶「中脉黄绿」
 *  tint absence〕）。纯 ALU。 */
const GARD_LEAF_VEIN = /* glsl */ `
float gardBack = 1.0 - float(gl_FrontFacing); // 背面罩（0 上面 / 1 下面——侧脉二面增强消费）
float gardVMid = 1.0 - smoothstep(0.010, 0.042, gardLw); // 中脉带（lw 归一域——结构性弱亮，无色相主张）
float gardVLatLane = gardLw - min(1.9 * gardLv, 1.25); // 羽状侧脉斜带（8–15 对的统计两条——自叶基斜伸向外渐细）
float gardVLat = (1.0 - smoothstep(0.022, 0.085, abs(gardVLatLane))) * smoothstep(0.05, 0.13, gardLv) * (1.0 - smoothstep(0.55, 0.74, gardLv)); // 侧脉弱亮（下面凸起——背面 ×1.6 增强见 MUL）
`;

/** High：合成（叶团乘子 + 中脉/侧脉调制 + 对列轴带小枝绿细位） */
const GARD_LEAF_MUL_HIGH = /* glsl */ `
vec3 gardMul = gardHue * gardLuma * (0.80 + 0.20 * gardShade) * (0.94 + 0.10 * gardClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
gardMul = mix(gardMul, gardMul * vec3(1.12, 1.10, 1.00), gardVMid * 0.08); // 中脉结构性弱亮（无黄绿 tint——不发明色相）
gardMul = mix(gardMul, gardMul * vec3(1.14, 1.12, 1.00), gardVLat * mix(0.10, 0.16, gardBack)); // 侧脉弱亮（下面凸起上面平——背面 ×1.6 增强）
gardMul = mix(gardMul, ${v3(twigLinear)}, gardAx * 0.55); // 对列轴带小枝绿细位（着轴短枝读向——twig 锚单源）
diffuseColor.rgb *= gardMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  轴带细位保留〔对列结构 = 中距剪影身份全档保留的色侧〕） */
const GARD_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 gardMul = gardHue * gardLuma * (0.80 + 0.20 * gardShade); // Mid/Low：叶团乘子均值化消去
gardMul = mix(gardMul, ${v3(twigLinear)}, gardAx * 0.55); // 对列轴带小枝绿细位（三档同源）
diffuseColor.rgb *= gardMul;
`;

/** 叶背较暗 tint（三档共用，纯 ALU——「上面亮绿，下面色较暗」FRPS 直句：二面性
 *  背面表达〔裁定 4〕——背面 ×(0.86, 0.89, 0.92) 变暗〔vs 山茶下面淡绿 ×(1.12,
 *  1.15, 1.02) 直句反向差分〕+ 背面糙度 +0.07 见 roughnessmap 注入） */
const GARD_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(0.86, 0.89, 0.92), vec3(1.0), float(gl_FrontFacing)); // 下面较暗（darker——微冷移变暗档：亮度压低 + 微蓝移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 gardFlowerAlpha 变体） */
const GARD_FLOWER_HEAD = /* glsl */ `
// gardenia:flower —— 枝顶单生朵级高脚碟花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔T014.10R Step 2〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float gardFAge; float gardFRdl; float gardFTint; float gardFBud; float gardFCyx; float gardFSti;
float gardFAlpha = gardFlowerAlpha(vUv, gardFSpread(vTreePos, vCardNrm), vLeafRand, gardFAge, gardFRdl, gardFTint, gardFBud, gardFCyx, gardFSti);
diffuseColor.a = gardFAlpha;
gardCardAlpha = gardFAlpha; // 跨 include 域变量（透光消费）
gardFWarmM = (1.0 - gardFBud) * (1.0 - gardFCyx) * (1.0 - gardFSti) + gardFBud * (1.0 - smoothstep(0.12, 0.30, gardFRdl)); // 白端短波吸收罩（T014.10R Step 3b-1——跨 include 域变量）：开朵瓣面全量 + 蕾盘白芯（rdl<0.12 内盘，与蕾两层色同径向式）；萼绿谷角带/黄柱头盘/蕾盘萼绿外环各色锚不经此路；叶域不进本分支恒 0
`;

/** 花域色合成·High（**白主谱 → 转色 age 场 → 黄柱头盘 → 长绿萼谷角尖 → 纺锤
 *  白蕾两层**——色锚常量 = GARDENIA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对
 *  赋值〔profile 上游〕；柱头 = 金黄端直用；萼绿 = calyx 锚直用〔深于叶绿
 *  一档——Step 2 冻结〕；蕾两层 = 萼绿基外环 + 白端芯内盘——色值零手写） */
const GARD_FLOWER_COLOR = /* glsl */ `
// 白主谱 + 乳黄转色人口层时序场（「花冠白色或乳黄色」FRPS ＝ "white to pale yellow" FOC ＋ "white to cream and age to yellow" NC State 三源——白主 ≈70% 限幅 + 乳黄端 ≈30% 少数；不走单卡瓣内梯度——朵内转色无照片承重〔裁定 1〕）
vec3 gardFCol = mix(${v3(flowerWhiteLinear)}, ${v3(flowerCreamLinear)}, gardFAge);
gardFCol *= vec3(gardFTint); // 蜡质质感（瓣谷微暗 0.90 + 瓣缘轻透亮 +0.05——waxy 平滑无微皱）
gardFCol = mix(gardFCol, ${v3(stigmaLinear)}, gardFSti * 0.92); // 黄柱头微露盘（心部蕊点——r/Rb < 0.09）
gardFCol = mix(gardFCol, ${v3(calyxLinear)}, gardFCyx * 0.88); // 长绿萼谷角尖（萼绿端——深于叶绿一档）
vec3 gardBudCol = mix(${v3(budLinear)}, ${v3(calyxLinear)}, smoothstep(0.12, 0.30, gardFRdl)); // 纺锤白蕾两层（白端芯内盘 + 萼绿基外环——rdl 径向分层）
gardFCol = mix(gardFCol, gardBudCol, gardFBud * 0.92); // 蕾盘（蕾相 = 萼绿主导 + 白端微露）
diffuseColor.rgb = gardFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：转色谱位 + 蕾两层色——6 裂场/柱头点/萼尖
 *  近景子域随档去〔族判例〕） */
const GARD_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 gardFCol = mix(${v3(flowerWhiteLinear)}, ${v3(flowerCreamLinear)}, gardFAge); // 白主谱 + 转色谱位（与 High 逐式）
vec3 gardBudCol = mix(${v3(budLinear)}, ${v3(calyxLinear)}, smoothstep(0.12, 0.30, gardFRdl)); // 蕾两层色（盘级径向）
gardFCol = mix(gardFCol, gardBudCol, gardFBud * 0.92);
diffuseColor.rgb = gardFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。花域 **0.20 蜡质白瓣**（值域链：杜鹃 0.20 纸质瓣 ≈ 本例 0.20
 *  蜡质白 < 山茶 0.22 瓣纸质-革质间——waxy 厚白瓣微透）+ 暖白透光色；叶域
 *  **0.19 革质低透端**（值域链：山茶 0.18 厚革质 < 本例 0.19 < euonymus
 *  0.205 < pittosporum 0.21——「革质」沿族谱低透带）+ 绿黄透光色。 */
const GARD_TRANSLUCENCY_DEFAULT = /* glsl */ `
// gardenia:canopy —— 背光透射（v 域双分支）：花 0.20 蜡质白瓣（暖白——waxy 白瓣逆光）/ 叶 0.19 革质低透（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float gardBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float gardTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(1.00, 0.96, 0.88) * directionalLights[0].color * pow(gardBackF, 3.0) * gardCardAlpha * 0.20; // 蜡质白瓣透（暖白——waxy 厚白瓣微透逆光读向）
  } else {
    outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(gardBackF, 3.0) * gardTransVar * gardCardAlpha * 0.19;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译；canopy 单式取叶域 0.19——3c 转录源） */
const GARD_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// gardenia:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float gardBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float gardTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(gardBackF, 3.0) * gardTransVar * gardCardAlpha * 0.19;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（T014.10R Step 3a——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写）：three r0.186 原式
 * `smoothstep(alphaTest, alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、随
 * fwidth 上展——小花（M8/2m 花径 8–37px）时 2×2 quad 跨越整个 SDF 坡
 * （坡宽 0.03 卡内单位 ≈ 0.4–1.1px）⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 窗
 * 覆盖整个 α 值域，**瓣内平区 α=1 的输出覆盖率被压到 0.16–0.26**——
 * α_out 作为 MSAA 覆盖率（GL_SAMPLE_ALPHA_TO_COVERAGE）resolve 后花色被
 * 背景稀释 74–84% = 天空幽灵（Step 2 读数：2m 花位存活率 15.4%）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定**——冻结 v 契约）：**对称窗 + 窗宽钳 1**
 * `smoothstep(0.5−0.5·w', 0.5+0.5·w', α)`，w' = min(w, 1.0)——数学性质：
 * ① 平区 α=1 ≥ 窗上端 0.5+0.5w'（w'≤1）⇒ 恒满覆盖（远距恢复）；② 边缘
 * α=0.5 恒窗中心 ⇒ 恒半覆盖（AA 判定中心 = 硬阈中心 = 影 pass 中心——
 * Color/Depth 裁切语义一致性反而改善，原版中心 0.5+w/2 与影 pass 0.5 偏移）；
 * ③ AA 带屏宽 = 窗 α 宽/w = ≤1px（钳位只作用于 w>1 的远距亚像素花，AA 带
 * 变窄不可辨）；近景 18cm w≈0.17 不触钳——花缘 1px AA 质量与原版同档
 * （窗中心由 0.585 归 0.5 = 边界亚像素内移，不可辨）。**叶域
 * （vUv.y < 3.0）保持 r0.186 原式逐位**（叶卡大、平区 quad 占比高，侵蚀
 * 轻——域限定不伤叶卡 AA；族级铺开归 Step 3b）。fwidth 在顶层均匀控制流
 * 求值（域路由用 mix/step 非 if——quad 导数语义安全，helper invocation
 * 不被非均匀分支剔除）；`#else` 硬阈分支 = 原版逐位（非 MSAA 目标回退
 * 语义不变——硬阈下平区 α=1 本就存活）。
 *
 * 注入方式：**applyTreeFadeDither 之后的第三层 hook 包装**（工厂第一层 →
 * fade 第二层 → 补偿第三层）——fade 注入锚 `#include <alphatest_fragment>`
 * 行 append-only（include 行保留），本层随后执行将该 include 行替换为本块
 * （fade discardBody 自然落位本块之后顶层，两门 AND 语义保持；若补偿先行
 * 替换则 fade 的 appendOnce 锚缺失即抛——顺序是结构性的）；块内 `#else`
 * 硬阈分支与原 chunk 逐句一致（非 MSAA 目标回退语义不变）。**default 三档
 * 专属**（foliage 花域分支不编译、vUv.y 恒 < 3.0——注入 = 恒选原式的死码
 * + 无谓程序分叉，不注入；bark 无 alphaTest；深度材质走 `#else` 硬阈——
 * WebGLShadowMap 不向 depth material 传播 alphaToCoverage，影 pass 无
 * fwidth 平滑无侵蚀零改动，且补偿后花域颜色链 AA 中心 = alphaTest 与影
 * 链硬阈中心一致〔原版中心 0.5+w/2 的偏移反而消除〕）。缓存键追加
 * `+fat`（flower alphaTest——配方变即键变纪律）。
 */
const GARD_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float gardFwRaw = fwidth(diffuseColor.a);
    float gardFwAA = min(gardFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + gardFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * gardFwAA, alphaTest + 0.5 * gardFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（T014.10R Step 3a——program 内容变化即键变） */
const GARD_ALPHATEST_COMP_KEY = '+fat';

// ── 花域白端蜡质短波吸收（T014.10R Step 3b-1——default canopy 专属第四层 hook）────

/**
 * 白瓣短波吸收注入块（`<lights_fragment_end>` 行后 append——include 行保留）：
 * 花域白端罩 gardFWarmM（GARD_FLOWER_HEAD 赋值——跨 include 域变量）上对
 * reflectedLight.**indirectDiffuse（主账）+ indirectSpecular（镜面同罩——蜡面
 * 天空镜反不读冷蓝）** 施短波吸收/暖白环境响应 ramp **vec3(1.8, 0.7, 0.16)**
 * （r 暖白补偿 / g 温和衰减 / b 强衰减——短波吸收随频率单调的蜡质物理序；
 * mix 平滑罩缘无接缝）。物理叙事 + 实测幅度依据 + 域限定见模块头【白瓣蜡质
 * 短波吸收】节。**default 三档专属**（foliage 花域分支不编译 + gardFWarmM
 * 声明不进 foliage 程序——注入 = 恒等死码，不注入；bark/深度纯色路零涉
 * ——**深度链零改动**〔影 pass 不吃色账〕）。直射两项零触碰（day 白 2.4
 * 直射实测中性微暖——暖白基础不在直射侧）。缓存键 '+warm'（default 三档 →
 * +dither+fat+warm）。
 */
const GARD_FLOWER_WARM_ABSORB = /* glsl */ `
// gardenia 白瓣蜡质短波吸收（T014.10R Step 3b-1）——花域白端罩 gardFWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的资产材质面暖白恢复；叶域罩恒 0 零影响）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), gardFWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), gardFWarmM);
`;

/** 白瓣短波吸收缓存键后缀（T014.10R Step 3b-1——program 内容变化即键变） */
const GARD_WARM_ABSORB_KEY = '+warm';

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第十例的工程处理：
 *  零皮孔〔Unknown〕零四棱〔terete 圆柱直句——euonymus 四棱 absence〕零纵裂/
 *  剥落/毛被〔嫩枝短毛亚像素〕；Low 保留面的唯一采样） */
const GARD_BARK_TONE = /* glsl */ `
float gardTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(97.1, 41.3)); // 平滑低纹理微变 ±4%（皮不立号第十例——零皮孔零四棱零纵裂零剥落零毛被纹理）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第十消费者·**第十式绿嫩端
 *  档**：老灰-灰白 ↔ 嫩绿——「枝圆柱形，灰色」FRPS ＝ "becoming gray to
 *  grayish white" FOC + 嫩绿端〔当年生绿 + buds resinous〕双端直证；嫩端绿
 *  非红紫，不触发 rosa 三段谱。冻结编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·
 *  0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值 6.42/6.58 中带过渡〔中点
 *  6.5〕） */
const GARD_BARK_AGE = /* glsl */ `
float gardTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老灰 ↔ v∈[6.5,6.97] 嫩绿；3a 冻结编码 ageNorm）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 基部弱暗化） */
const GARD_BARK_MUL = /* glsl */ `
vec3 gardBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, gardTwigG); // 枝龄色分置（老灰-灰白 → 嫩绿——两段第十式绿嫩端档）
gardBarkMul *= vec3(0.96 + 0.08 * gardTone); // 平滑低纹理微变 ±4%
gardBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.62, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.10–0.62m 带——1.30m 锚等比，低调弱档）
diffuseColor.rgb *= gardBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄两段色分置） */
const GARD_BARK_MUL_MID = /* glsl */ `
vec3 gardBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, gardTwigG);
gardBarkMul *= vec3(0.96 + 0.08 * gardTone);
diffuseColor.rgb *= gardBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘绿嫩梢 vs 灰老干」；色调均值化，零噪声采样） */
const GARD_BARK_MUL_LOW = /* glsl */ `
vec3 gardBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, gardTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= gardBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（对列革质叶卡 + 枝顶单生朵级高脚碟花卡双域 v 路由——**观花子域
 * 白花首例 + 转色时序场首例**）。preset 双路由（冻结接口）：缺省/'default'/
 * 未知 id = default **盛花身份卡**（初夏 5–7 月身份季盛花统计态——双域全
 * 配方：v∈[3.0,5.95] 花卡〔朵位卡心锚定 + 高脚碟 6 裂场 cos6θ 正确链 + convolute
 * 径向扭转 + 合瓣管基深谷 0.10–0.14 + 黄柱头盘 + 长绿萼谷角尖 + 白主谱转色
 * 时序场 + 纺锤白蕾 + 蜡质质感〕+ v∈[0,2.97] 对列叶卡〔与 foliage 逐字同源
 * ——叶色两卡同源〕）；'foliage' = 无花绿叶态（叶域 only——花域分支不编译
 * = 材质键控兜底；花卡零人口由几何保证）。level 分档（缺省 'high'）：Mid =
 * 花域 SIMPLE（盘级 + 蕾盘 + 谱位统计）+ 去叶团/侧脉（透射 High/Mid 保留
 * ——逆光绿晕中距读向）；Low = 花域 SIMPLE + 去透射，片元零噪声。**叶
 * SDF 三档同体**（全缘零齿 ⇒ 无 alpha 档差位——档差全在色层）。风动三档
 * 两卡同源不动（档间/卡间风相位一致 = 身份一致；快颤两档经 uv.y 域 3.0 阈值
 * 卡种路由——花卡低中频中幅中位插档）。
 * 底参：default 基色 GARDENIA_FLOWER_WHITE_COLOR 白（default 主读向白花身份
 * 锚——记账位，GLSL 域内转色场绝对赋值）/ foliage GARDENIA_LEAF_CARD_COLOR
 * 亮绿 / m 0 / r **0.44 革质光亮端**（"adaxially shiny" + Glossy——革质光亮带
 * 0.44–0.48 下沿；花域 0.41 蜡质微亮经 roughnessmap 注入域覆写）/ DoubleSide
 * （卡面双面可见——**下面较暗 presence**：darker 背面 tint + 背面糙度
 * +0.07）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL
 * 域内绝对赋值）。
 */
export function createGardeniaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: GardeniaMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? GARDENIA_FLOWER_WHITE_COLOR : GARDENIA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.44, // 革质光亮端（"adaxially shiny" + Glossy——革质光亮带 0.44–0.48 下沿；花域 0.41 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const flowerAlpha = level === 'high' ? GARD_FLOWER_ALPHA : GARD_FLOWER_ALPHA_SIMPLE; // 高脚碟 6 裂场只在近景 High
  const flowerColor = level === 'high' ? GARD_FLOWER_COLOR : GARD_FLOWER_COLOR_SIMPLE; // 盘级色征 Mid/Low
  const leafBody = level === 'high'
    ? GARD_LEAF_HEAD + GARD_LEAF_VAR + GARD_LEAF_CLUMP + GARD_LEAF_SHADE + GARD_LEAF_VEIN + GARD_LEAF_MUL_HIGH + GARD_LEAF_BACK
    : GARD_LEAF_HEAD + GARD_LEAF_VAR + GARD_LEAF_SHADE + GARD_LEAF_MUL_SIMPLE + GARD_LEAF_BACK; // Mid/Low 同体（档差在透光注入 + 色层；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // gardFWarmM 仅 default（T014.10R Step 3b-1 白端短波吸收罩——花域分支赋值 / lights_fragment_end 后消费；
  // foliage 无花域分支零消费零声明 = 程序零花域痕迹）
  const domainVars = isDefault
    ? 'float gardCardAlpha = 1.0; float gardClumpR = 0.5; float gardFWarmM = 0.0; // 透光 alpha / 叶团 / 白端短波吸收罩（Step 3b-1——叶域恒 0）\n'
    : 'float gardCardAlpha = 1.0; float gardClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// gardenia:canopy —— 双域 v 路由（花卡域 v∈[3.0,5.95] + 对列叶卡域 v∈[0,2.97]——冻结 v 契约消费；盛花身份卡〔初夏 5–7 月身份季盛花统计态——朵级时相零承诺〕；花卡 u = 卡心横向锚 s_c〔T014.10R Step 2〕+ 方案 A 横向重建 / 对列叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${GARD_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// gardenia:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.07 下面较暗端的背面糙度）全档保留——直句承重不随档去
  const leafRoughHigh = 'clamp(0.44 + (gardClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.44 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const roughness = isDefault
    ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.41; // 蜡质微亮（waxy NC State——山茶 0.42 之下微差）
} else {
  roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.07（下面较暗端——上面光亮下面哑）
}`
    : `roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? GARD_TRANSLUCENCY_DEFAULT : GARD_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${GARD_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${GARD_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建/皮基部暗化消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${GARD_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${GARD_LEAF_SDF}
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `gardenia:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // T014.10R Step 3a：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade append-only
    // 先行保留 include 行，本层随后替换为 GARD_ALPHATEST_FLOWER_COMP；见该块头注的
    // 顺序论证与域限定。default 三档全注入（Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀））
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // gardenia:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        GARD_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${GARD_ALPHATEST_COMP_KEY}`;
    // T014.10R Step 3b-1：白瓣蜡质短波吸收（第四层 hook——lights 注入 + 键 +warm；
    // 见 GARD_FLOWER_WARM_ABSORB 块头注。default 三档全注入：Mid/Low 花域 SIMPLE
    // 同一天空 IBL 蓝谱暴露——白端罩在 GARD_FLOWER_HEAD 层三档同式）
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // gardenia:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${GARD_FLOWER_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${GARD_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第十例维持**（皮孔 Unknown 零表达 + 四棱
 * absence〔terete 圆柱直句〕+ 纵裂/剥落/毛被全源零句 absence 锁）。**枝龄
 * v 域两段门控色分置（euonymus 首例法第十消费者·第十式绿嫩端档）**：
 * v∈[6.0,6.5) 老灰-灰白 ↔ v∈[6.5,6.97] 嫩绿（「枝圆柱形，灰色」FRPS ＝
 * "becoming gray to grayish white" FOC + 嫩绿端双端直证；3a 枝龄映射 v =
 * 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱暗化（High 低调弱档——1.30m
 * 锚等比带 0.10–0.62m）。苔藓/地衣不做。level 分档（缺省 'high'）：Mid 去
 * 基部暗化（两段分置保留——中距身份）；Low 色调均值化 + 两段分置保留（远距
 * 剪影项），零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层
 * 天然不作用）。**枝干不随 preset（两卡同渲枝干——几何级分源归 3a，皮面跨
 * 卡恒等）**；无 roughness 注入（光滑端由底参承载）。底参：oldStem 灰（记账
 * 位——GLSL 域内两段分置绝对赋色；profile 单源）/ m 0 / r **0.63 光滑端**
 * （圆柱细干光滑浅纹——山茶 0.63 同值记档）/ FrontSide（皮管闭合实体——
 * 无裁切无 alphaTest）。
 */
export function createGardeniaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: GARDENIA_OLD_STEM_COLOR, // 老灰（记账位——GLSL 两段分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.63, // 光滑端（圆柱细干光滑浅纹档——山茶 glabrous 0.63 同值记档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? GARD_BARK_AGE + GARD_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? GARD_BARK_TONE + GARD_BARK_AGE + GARD_BARK_MUL_MID
      : GARD_BARK_TONE + GARD_BARK_AGE + GARD_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${GARD_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${GARD_WIND}`,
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
  material.customProgramCacheKey = () => `gardenia:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：gardDepthAlpha 三路域路由
 * （**v < 3.0 对列叶卡 SDF〔三档同体——全缘零齿 ⇒ 无 alpha 档差〕/ v∈[3.0,
 * 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+
 * alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入
 * （inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm = 原始
 * normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001) mix
 * 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset
 * 分叉**（两卡共享深度链——foliage 几何下花域分支 = 无害死码；Runtime 跨卡
 * 共享一份，koe「深度色无关」先例同款；Low default 花面壳卡同源消费——3a
 * 花身份 Low 保留判例第五例）。风动位移不进 depth pass（静态影取舍，沿先例）；
 * 影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡两面皆可投影）；
 * alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createGardeniaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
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
${GARD_LEAF_SDF}
${GARD_FLOWER_SITE}
${GARD_FLOWER_ALPHA_SIMPLE}
${GARD_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = gardDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 对列叶卡 SDF / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `gardenia:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface GardeniaMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildGardeniaMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随卡
 * ——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildGardeniaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): GardeniaMaterialsBundle {
  return {
    bark: createGardeniaBarkMaterial(level),
    canopy: createGardeniaCanopyMaterial(level, preset),
    canopyDepth: createGardeniaCanopyDepthMaterial(level),
  };
}
