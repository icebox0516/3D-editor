/**
 * runtime/procedural/tree/nerium/neriumMaterials —— 夹竹桃
 * （*Nerium oleander* L.，夹竹桃科 Apocynaceae 夹竹桃属，asset_shrub_nerium）
 * 轮生窄披针叶卡 / 枝顶集生朵级漏斗花卡 / 枝干 / 冠卡影深度材质（T014.12
 * Step 3b，**灌木族第十二成员材质实例·观花子域第八例 + 夹竹桃科族内首例〔第
 * 十二科——项目级新科〕+ 单种属 + 窄披针叶族内最窄单叶 + 副花冠花型新语言
 * 〔花型谱系第十式〕+ 连续花轴第二例 + 常绿观花第二例**：**对列卡语言轮生
 * 改写〔叶序三态族内首次集齐——机制层节列 v 域同构 + 挂点律内容物层改写：
 * 每节三叶帧（中位叶 + 侧叶 ±s 镜像）+ v 域下段对生域门控回退对列卡原律**
 * ——viburnum 对列卡 v 域节点语言的轮生母语改写，hibiscus 互生改写同型第
 * 二种〕+ **窄披针包络库内首例**（aspect 4.4–6.4 族内最窄：急尖先端 1.16–
 * 1.36 + 楔形基 0.68–0.56 + 全缘零齿载波〔absence 锁——种级无明写三源构成
 * 记档〕）+ **中脉凹凸二面色层**（志书「中脉在叶面陷入，在叶背凸起」——
 * 叶面暗线 / 叶背亮线弱载波）+ **平行密脉弱表达 ∥ 记档**（侧脉每边 120 条
 * @卡级亚像素——逐脉不可辨 ⇒ 统计密度带弱载波 + 记档，camellia 细锯齿档
 * 先例对位）+ **叶缘反卷缘带暗弱表达**（pittosporum revolute 同位——缘带
 ×0.94 弱暗）+ 革质光亮低透端〔camellia 档〕+ 叶面深绿/叶背浅绿二面 +
 * **朵级真比例第六例·漏斗长筒 + 副花冠**（1 卡 = 1 朵：5 裂倒卵圆瓣 cos5θ
 * 正确链 z⁵ + 漏斗中谷 kf 0.26–0.34 + **筒长/全长 ≈0.5 长筒端**〔vs 杜鹃
 * 短管 ≈1/3 对位端〕+ **副花冠喉部弱表达位**〔5 尖齿环带——SDF 域存在性 +
 * 材质测试锁、中距可见性不承诺，mume 亚像素纪律谱〕+ 蕊 5 内藏减法位〔
 * syringa 蕊 2 同判第二例——absence〕+ **红粉双主四端点统计谱**〔aLeafRand
 * 型：深红 flowerRed 主 + 粉 flowerPink 主双端 + 白稀 flowerWhite + 黄稀
 * flowerYellow——rosa 四端点先例〕）+ **014.10R 三修落点**（①单朵卡心锚定
 * 修适用——朵级真比例第六资产，gardenia 实现逐字复制：Site vec4 卡心锚 +
 * ASP2 + present 恒 1 + 深度链 abs 守卫；②fat 对称阈补偿观花族公共修消费
 * ——syringa/gardenia 实现逐字复制：花域 alpha 对称阈 w'=min(fwidth,1) 域
 * 门 step(3.0,v)；③白瓣短波吸收不适用——红/粉主谱同 syringa 判，白稀统计
 * 端点不入主谱不受修，测试锁 absence）+ 枝龄两段门控第十二式·弱色差端（
 * twig #7a8a6e 嫩端 ↔ oldStem #8a9484 老端——euonymus 式架构）。
 *
 * 职责：复制 syringa（**最近成员 + 同 M14 2.8m 档**：对列卡 SDF 架构 / 枝龄
 * 门控架构 / 风动 M14 档 / GLSL 真实编译纪律〔本步以 tsc + 单元绿 + GLSL
 * 字符串静态守卫收口，活体冒烟归 3c〕）/ gardenia（**单朵卡心锚定修 014.10R
 * 首验实现逐字复制**——朵级真比例卡第六资产：Site vec4 卡心锚〔bx = s −
 * s_c / by = (t − 4.475)·ASP2 / hash = fract(s_c·4093.7) 散列预处理 /
 * present 恒 1〕+ 深度链 abs 守卫〔花卡 rand = s_c signed 实数〕+ fat 补偿
 * 第三层 hook）/ rosa（红粉四端点统计谱 aLeafRand 型——三段 mix 链 + 双通道
 * hash 变奏；白稀端点入谱尾）/ camellia（革质光亮低透端——roughness 0.45 /
 * 透射 0.185 邻位独立值）/ viburnum（对列卡 v 域节点语言——轮生改写的母
 * 语言）先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：
 * replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk
 * 原句保留后追加 / <color_fragment> 绝不触碰），物种配方按夹竹桃自己的
 * Reference Spec 换装——Spec docs/research/nerium-reference.md **1.0**（任务
 * 书锚点 @（Step 0 落盘定版），开工前已校验一致；生产一律以「消费摘要」区
 * 为准，花账目/叶账目/皮谱下钻 §3–§6）。
 *
 * 【与几何侧（3a）的冻结接口（派遣简报冻结，不得偏离——**3a neriumGeometry
 *   已并行落地，本文件按冻结名单源 import 即时消费，合并对账见模块尾「合并
 *   对账记档」**）】
 *   - 四工厂签名（与 syringa/gardenia 对应函数同构——3a 入口 import 消费）：
 *     createNeriumCanopyMaterial(level, preset) / createNeriumBarkMaterial
 *     (level) / createNeriumCanopyDepthMaterial(level) => MeshStandardMaterial
 *     / MeshDepthMaterial + 单入口三件套 buildNeriumMaterials(level, preset)
 *     → { bark; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a；NERIUM_CARD_PRESETS
 *     两卡）**：缺省/'default'/未知 id → default **盛花身份卡**（连续盛花
 *     「花期几乎全年，夏秋为最盛」株级统计态——常绿花叶同放满冠相；**双域
 *     全配方**：v∈[0,2.97] 轮生叶卡〔与 foliage 逐字同源——叶色两卡同源〕+
 *     v∈[3.0,5.95] 朵级漏斗花卡〔1 卡 = 1 朵 + 5 裂 cos5θ + 漏斗长筒 +
 *     副花冠喉部弱表达 + 四端点统计谱〕）；'foliage' → 纯叶无花态（**叶域
 *     only 配方——花域分支不编译 = 材质键控兜底**；花路由结构性关闭由几何
 *     保证）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约，族级勿混用）**：
 *     v∈[0.0, 2.97] = **轮生叶卡**（**u = 卡内横向空间坐标 [0,1]——014.1
 *     修复轮族规范：SDF 消费 s = u−0.5 卡心居中，非周期列图案禁相位式误用/
 *     禁世界投影**；v 采原始域坐标——节列周期场平移不变，卡内任意 v 基位统
 *     计等价）；v∈[3.0, 5.95] = **枝顶朵级花卡**（**u = 卡心横向锚 s_c——
 *     014.10R Step 2 花木族花卡语义〔观花族铺开第六资产〕**：s_c = dot(卡
 *     心, 右手宽轴)/NERIUM_FLOWER_CARD_W_MID〔3a emitCardSpatial
 *     uPhase=true，与 aLeafRand 同值双消费——signed 实数〕；横向重建 s =
 *     dot(风前 position, normalize(cross(UP, 卡法线)))/花卡宽域中值〔方案
 *     A 保留〕⇒ **卡心处 s = s_c 精确，SDF 朵位锚定卡 uv 中心〔单朵卡心
 *     锚定——平移不变位点阵折叠废止，gardenia 逐字复制〕**）；v ≥ 6.0 =
 *     皮组实心（域 + rand abs 判零双守卫——花卡 rand = s_c signed）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **NERIUM_FLOWER_CARD_W_MID（冻结名——3a 几何单源导出，本文件 import
 *     再导出禁双写）**：花卡宽主域 **0.032–0.038**（花径主锚 3–3.8cm〔FRPS
 *     「长和直径约3厘米」+ NC State 1–1.5in = 2.5–3.8cm〕近 1:1——朵级已是
 *     质量单元；3a 单域直取中值派生预期 **0.035**〔沿 gardenia/syringa 同型
 *     DAG——(min+max)/2〕；本文件零本地数值，测试锁 import 恒等 + 派生带）。
 *   - **色锚单源（冻结——一律 import NERIUM_PRESET_COLOR_ANCHORS，禁手写
 *     十六进制禁双写；profile Step 2 已交付的冻结表单源——十键）**：八消费
 *     位 = leaf 深绿 0x295b39（default/foliage 两卡叶冠底色——「叶面深绿，
 *     无毛」FRPS；**叶背浅绿端 = 3b 二面性承载不立键**）/ **花谱红粉双主四
 *     端点**（flowerRed 深红主端 0xb23255〔FRPS「深红色」+ FOC "purplish
 *     red" + 池句「花红色」主读向〕/ flowerPink 粉红主端 0xeba7bb / 白稀
 *     flowerWhite 0xf7f4f2〔cv. Paihua 同端收录〕/ 黄稀 flowerYellow
 *     0xe6d193；**salmon 橙红端 FOC 单源 = 红端近邻谱内变奏候选记档 3b 不
 *     立独立端点键——四端点键集冻结〔裁定 5〕**）/ throat 副花冠喉部弱表达
 *     深端 0x93254f / 枝龄两段（twig 嫩端绿灰 ↔ oldStem 老端灰绿——profile
 *     stemMaterial 单源再导出，DAG 上游 = 槽 profile）；crownBlossom/
 *     crownFoliage 两键 = 3c CROWN_PRESETS 双行消费面（**本文件 GLSL 零消费
 *     不导入**——材质/冠色分面纪律）。3a meta swatch / 3c 冠色行消费同表。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡
 *     横向重建/皮基部暗化消费面）全卡声明；vCardNrm（原始 normal——**花卡
 *     横向重建专用，仅 default 编译进**〔foliage 零重建链〕）；aSeed/aBend/
 *     aLeafRand 契约字段沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归
 *     Runtime/D20.4；**花卡 aBend 契约实值**〔卡根低 → 尖高——emitCardSpatial
 *     家族公式，3a 冻结〕；皮组 aBend/aLeafRand 恒 0）。**树高锚 = 2.80m
 *     同源**（×0.35714——profile slot-0 heightDomain [2.65, 0.3] 域中值直读
 *     〔M14 中大档第五例观花——裁定 9〕；锚同步轮直读涌现值无独立锚值——
 *     3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 = NER_WIND
 *     position.y 行 + NER_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.024 /
 *     频率 1.30 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享
 *     同一 GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶
 *     SDF 单变体三档同体〔全缘零齿 ⇒ 无 High/Mid alpha 差分位，档差全在
 *     色层——gardenia/syringa 同判〕∥ 花卡 SIMPLE 三档同体〔影 pass 不吃
 *     瓣级账〕∥ 皮实心；v 域三路路由恒在，foliage 几何下花域分支 = 无害
 *     死码——Runtime 跨卡共享一份，koe「深度色无关」先例同款；Low default
 *     花面壳卡同源消费——3a 花身份 Low 保留判例第五例链续）。**深度片元不
 *     挂噪声库**（SDF 字符串零 facVnoise——引入即深度编译暴雷的保护性约束）。
 *     **花卡 rand 守卫 = abs 判零**（014.10R Step 2——s_c signed 实数，负锚
 *     卡不误判实心）。
 *
 * 【轮生叶卡 SDF——对列卡 v 域节点语言的轮生改写（viburnum 母语言 + 任务书
 *   待裁决位 4「机制层节列 v 域同构，挂点律内容物层改写」；卡内横向域全 ALU
 *   零噪声）】结构 = 对列卡节点列（节距 lattice + 逐节 hash + 轴带 ∪ 叶帧
 *   edge 并集——viburnum VIB_LEAF_SDF 母语言）+ **轮生三叶帧**（每节三叶：
 *   **中位叶帧**〔fore/aft 轮生叶的卡面投影——近直立窄条〔自竖直倾 6–17°〕
 *   + 前缩短长 0.50–0.80 s 单位：第三叶的卡内表达〕+ **侧叶帧 ±s 严格镜像**
 *   〔|s| 道外移 0.12–0.18 + 外斜展自竖直 24–41°——共享节级 hash = 轮生节
 *   位单位读向；横向 containment 校准带〕
 *   ——**下段对生域门控**〔v 域节点中心 t < 1.10 回退对列卡原律：中位叶帧
 *   关闭、仅 ±s 侧叶对——FRPS「叶3-4枚轮生，下枝为对生」直句的卡内表达；
 *   几何侧下段对生域回退同律归 3a——材质侧节点门控消费 + 逐节点 hash 变奏〕）
 *   + 四差分位：
 *   ① **窄披针包络（库内首例——族内最窄单叶）**：长宽比 **4.4–6.4**（真叶
 *      11–15 ÷ 2–2.5cm 配对中段带——profile leafAspect 域对齐；vs 次窄
 *      euonymus 1.5–2.2 的 ~3 倍长宽比新谱位）+ 峰位指数 **pw 0.80–1.00**
 *      （披针中下峰——最宽处中位偏基的窄披针读向）+ **急尖先端 1.16–1.36**
 *      （「顶端急尖」FRPS ＝ "apex acuminate or acute" FOC——谱系位：
 *      syringa 短凸尖-长渐尖 1.12–1.34 同带邻位〔急尖 = 谱带中段〕）+
 *      **楔形基 0.68–0.56**（「基部楔形」+ "base cuneate"——窄披针楔基窄
 *      带：窄于 gardenia 楔形 0.82–0.72 / syringa 心形-截形 0.74–0.62 的
 *      独立最窄基带）；
 *   ② **全缘零齿载波（absence 锁——pittosporum 锁谱谱续）**：种级无「全缘」
 *      明写〔侧脉平行密生语境 + 叶缘反卷直句侧承——三源构成记档同
 *      gardenia/syringa〕；alpha 零齿载波，测试锁 absence；
 *   ③ **中脉凹凸二面色层**（志书「中脉在叶面陷入，在叶背凸起」FRPS 直句：
 *      叶面〔gl_FrontFacing〕中脉带 ×(0.90, 0.93, 0.90) 暗线弱载波 0.07 /
 *      叶背 ×(1.12, 1.10, 1.00) 亮线弱载波 0.10——二面反向差分，High only）；
 *   ④ **平行密脉弱表达 ∥ 记档**（「侧脉两面扁平，纤细，密生而平行，每边
 *      达120条，直达叶缘」FRPS——@卡级 120 条/边 ≈ 1mm 间距亚像素不可辨
 *      ⇒ **统计密度带弱载波**：sin(lv·2π·Nv) Nv 16–24 逐节变奏 × 幅值
 *      0.03 × 叶内域门控，High only + 记档〔逐脉不复刻——camellia 细锯齿
 *      档先例对位：密度带代表非逐齿复刻〕）。
 *   尺度档：节距 **0.42–0.52 t 单位**（轮生节位带——轮生节列沿枝散布读向，
 *      疏于对列对距族带中段；卡全跨度 [0,2.97] 每卡 ≈6–8 节）/ 侧叶长
 *   0.58–0.82 s 单位（中位叶 0.50–0.80 前缩短长档）/ AA 坡宽 **0.024 中卡
 *   档**（gardenia 0.022 中卡 ↔ viburnum 0.028 大卡之间——syringa 同值）。
 *   **名义各向同性折算 NER_CARD_ASP = 1/0.55**（窄披针长卡名义比——真叶
 *   aspect 带中值 5.4 ÷ v 跨度 2.97 ≈ 1.82；族对列卡 1/0.85 的窄长改写位，
 *   逐卡 ratio 公差记档口径〔gardenia ASP2 同型〕；卡物理长宽比由 3a
 *   profile leafAspect 域承载）。**单一 SDF 变体三档同体**（全缘 ⇒ 无载波
 *   类 High-only alpha 细节；轮生结构/包络/先端 = 全档身份——档差全在色
 *   层〔叶团/脉/缘带 High only〕）。
 *   叶面色层：逐节变奏（nerLh 域——hue 中心阻尼 ∥ luma 单边混合形态，族
 *   第六例）+ 叶团斑块（High only 1× vnoise）+ 丛内自遮蔽（冠基 0.40m
 *   工程占位——2.8m 锚等比 0.143 挂高比，多干丛生近地面密生
 *   branchDensityFloor 0.52 读向）+ 中脉二面色层 + 平行密脉弱载波 + **
 *   叶缘反卷缘带暗弱表达**（缘带 lw 0.88–1.02 ×0.94 弱暗——pittosporum
 *   revolute 同位〔「叶缘反卷」FRPS 直句〕，High only）+ 轮生轴带小枝绿
 *   细位 + **颜色二面**（「叶面深绿……叶背浅绿色」FRPS 直句：背面
 *   ×(1.12, 1.14, 1.03) 变浅〔vs gardenia 下面较暗 ×(0.86,0.89,0.92) 直句
 *   反向差分——浅绿向与山茶/syringa 同谱、幅度独立取值；叶背洼点亚像素
 *   记档不建模〕+ 背面糙度 +0.07）+ **革质光亮低透端〔camellia 档〕**
 *   （roughness **0.45**——"leathery" FOC + broadleaf evergreen NC State，
 *   革质光亮带 0.44–0.48 中下沿〔camellia 0.44 邻位独立值〕；透射
 *   **0.185 低透端**——camellia 0.18 厚革质低透 < 本例 0.185 < syringa
 *   0.192 革质-厚纸质——「革质」低透带独立值）。
 *
 * 【朵级漏斗花卡 SDF——花型谱系第十式（funnelform 漏斗长筒 + corona 副花冠
 *   + 5 裂倒卵圆瓣；限定文件内最小扩展）】结构 = **单朵卡心锚定 + 漏斗 5 裂
 *   平展场**两层 SDF（花路径纯 ALU 零噪声零 atan——014.10R 守卫全套）：
 *   ① 横向重建 nerFSpread（方案 A 保留）：s = dot(风前 position, 卡水平轴)/
 *      0.035（归一分母单源 = NERIUM_FLOWER_CARD_W_MID）。表面/深度两材质
 *      同名同值。
 *   ② **朵位锚定（014.10R Step 2 单朵卡心锚定——gardenia 逐字复制）**：
 *      1 卡 = 1 朵（朵级真比例第六例）⇒ 位心 = 卡 uv 中心——bx = s − s_c /
 *      by = (t − 4.475)·ASP2〔名义 1/2.95〕；变奏 hash 源 = fract(s_c·
 *      4093.7) 散列预处理（signed 实数散列）；present 恒 1（株级疏布归 3a
 *      人口层〔保留 L4 顶位簇 × q≥0.72 外冠壳路由门 FLOWER_SHELL_Q × 末
 *      n∈{4,…,8} 位——rosa 集生簇方法 + 杜鹃枝顶位第二跳〕；卡级缺席语义
 *      废止——与「1 卡 = 1 朵」叙事对齐）。
 *   ③ **5 裂倒卵圆瓣 cos5θ 复数幂正确链 z→z²→z⁴→z⁵**（Re(z⁵) =
 *      Re(z⁴·z)——rosa 五瓣同链；瓣数 5 = FRPS「花冠为单瓣呈5裂」＝ FOC
 *      "lobes 5" 单瓣原种主锚〔重瓣 15–18 枚三轮品种群域外记档归族门变体
 *      线——FOC 科级「重瓣仅栽培形式」直句〕）+ **漏斗中谷 kf 0.26–0.34**
 *      （漏斗状花冠瓣基连合筒上开展的谷深带：camellia 离瓣浅环 0.20–0.25
 *      与杜鹃合瓣融合环 0.40–0.46 之间的漏斗中谷端）+ **倒卵圆瓣 pow0.66**
 *      （「花冠裂片倒卵形，顶端圆形」FRPS——倒卵圆端圆钝无凹缺〔rosa 凹缺
 *      pow20 absence——顶端圆形直句〕）+ 朵半径 **0.46–0.50**（真比例直绘
 *      第六例带下端贴边档：2·Rb ≈ 0.92–1.00 卡宽 ⊂ 花径 3–3.8cm 工程主域
 *      近 1:1——工程卡宽 0.032–0.038〔裁定 1〕）。
 *   ④ **漏斗长筒 + 副花冠喉部弱表达位**（裁定 3）：**筒比 NER_FUNNEL_TUBE_
 *      RATIO = 0.50**（筒长 1.6–2cm〔FRPS/FOC "tube 1.2-2.2 cm"〕/ 全长
 *      ≈3.2–3.8cm ≈ 0.5 长筒端——vs 杜鹃短管 ≈1/3 对位端〔flowering.md
 *      漏斗第三式筒比谱〕）→ 喉口半径 = Rb×筒比×0.56 ≈ 0.28 Rb（上部扩大
 *      钟形的口径读向）；**喉部深端罩**（筒内面深读向 ×throat 0.35 弱）+
 *      **副花冠 5 尖齿环带**（「花冠喉部具5片宽鳞片状副花冠，每片其顶端
 *      撕裂，并伸出花冠喉部之外」FRPS ＝ FOC "corona segments 5, petal-
 *      like, large, fringed" ＝ NC State "The flowers have a corona" 三源
 *      Verified 承结构真值——瓣间谷角向门 × 环带 r ∈ [喉口, 喉口+0.10Rb]
 *      × throat 深端 ×0.55；**SDF 域存在性 + 材质测试锁、中距可见性不承诺**
      〔照片双问分歧实证 @消费距离 subtle——mume 亚像素纪律谱；corona 片
 *      3–6mm @3m 近帧 ≈1–2px 边缘带〕；**色层不影响 alpha**〔族判例——朵
 *      级真实裁切破影 pass 亚像素稳定〕；High only）+ **蕊 5 内藏减法位**
 *      （FRPS「内藏，与柱头连生」+ FOC "inserted at apex of corolla tube"
 *      ——syringa 蕊 2 内藏同判第二例；无蕊显性建账，absence 测试锁零药
 *      黄代码）；花萼 5 深裂红色 3–4mm 近景亚像素档记档不建模〔rosa 皮刺
 *      亚像素否决判例法同判〕。
 *   ⑤ **红粉双主四端点统计谱**（裁定 5——rosa 四端点先例 aLeafRand 型）：
 *      nerFVar = w·clamp(0.60 + 双通道 hash 变奏，0, 1)——谱位三段 mix 链
 *      （白稀 [0, 0.02) → 黄稀 [0.10, 0.18) → 粉主 [0.30, 0.60) → 红主
 *      [0.90, 1]——红 ≈48% / 粉 ≈45% 双主 ≈93% + 白稀/黄稀统计端 <7%；
 *      配比 Unknown 工程统计带〔FRPS「深红色或粉红色」双主 + FOC
 *      "purplish red, pink, white, salmon, or yellow" 端点谱〕）；**朵级
 *      开谢时相零承诺**（裁定 2 连续盛花株级统计态——无蕾/末花时点键控，
 *      朵级统计变奏归本谱，测试锁 absence〔无 nerFBud/nerFFade 时相场〕）；
 *      **salmon 橙红端**（FOC 单源）= 红端近邻谱内变奏候选记档不立键——
 *      黄→粉过渡带的自然暖变奏承载，无独立代码位。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.88 + 四端点谱位统计——cos5θ
 *      场/喉部/副花冠随档去〔影 pass 同判〕；Low 花面壳卡同源消费——3a 花
 *      身份 Low 保留判例）。
 *
 * 【花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修消费——gardenia
 *   /syringa 实现逐字复制；统计卡花域适用面 → 单朵卡同适用〔朵 @M14 ≈1.5–
 *   2px 物理亚像素——同侵蚀面〕）】A2C 分支花域域限定（**域门
 *   step(3.0, vUv.y)——冻结 v 契约**）：`w'=min(fwidth,1)、α_out=
 *   smoothstep(αTest−0.5w', αTest+0.5w', α)` 对称窗 + 窗宽钳 1——平区
 *   α=1 恒满覆盖（远距恢复）/ 边缘 α=0.5 恒半覆盖（AA 判定中心 = 硬阈中心
 *   = 影 pass 中心）/ AA 带屏宽 ≤1px；叶域（vUv.y < 3.0）保持 r0.186 原式
 *   逐位。注入方式 = **applyTreeFadeDither 之后的第三层 hook 包装**（fade
 *   append-only 先行保留 include 行，本层随后替换——顺序结构性）。**default
 *   三档专属**（foliage 花域分支不编译、vUv.y 恒 < 3.0——注入 = 恒选原式的
 *   死码，不注入；bark 无 alphaTest；深度材质走 #else 硬阈——
 *   WebGLShadowMap 不向 depth material 传播 alphaToCoverage，影 pass 无
 *   fwidth 平滑无侵蚀零改动）。缓存键追加 '+fat'。**白瓣短波吸收不适用**
 *   （红粉主谱资产非白系——白稀统计端点不入主谱不受修，gardenia 白系专属
 *   修零复制；测试锁 absence〔无 nerFWarm / 无 vec3(1.8, 0.7, 0.16)〕）。
 *
 * 【皮语言不立号第十二例维持（裁定 7）——枝龄 v 域门控第十二式·弱色差端】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第十二消费者）**：v∈[6.0,
 *     6.5) 老枝灰绿 ↔ v∈[6.5,6.97] 嫩枝绿灰（smoothstep(6.42, 6.58) 中带
 *     过渡——3a 冻结编码 v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕）。色端：
 *     oldStem 0x8a9484（「枝条灰绿色」FRPS 直句 + 照片 pale-grey stems 佐
 *     证——G−R = 10 灰绿微绿）↔ twig 0x7a8a6e（「嫩枝条具稜，被微毛」——
 *     嫩端色志书未明写，绿灰端工程档：G−R = 16 嫩端绿相侧）；**两段弱色差
 *     无中段**（色差弱于 rosa 三段谱属两段弱式记档——裁定 7；嫩枝稜/微毛
 *     亚像素记档不建模）。
 *   - **皮孔 Unknown 记档不建模**（志书无句——absence 测试锁）；苔藓/地衣
 *     不做。平滑低纹理微变 ±4% + 基部弱暗化（2.80m 锚等比 0.20–1.05m 带
 *     ×0.35 低调弱档，High）。
 *
 * 【风动两层——2.8m M14 中大灌木档 + 卡级快颤两档卡种域路由（uv.y 阈值
 *   3.0——冻结 v 契约消费）】整丛缓摆 ~0.21Hz / 顶梢 ~2.4cm（**M14 中大
 *   灌木档**：摆幅 **0.024**——syringa 同档同值〔灌木缩档 0.020–0.021 <
 *   中大 0.024 < 大体量 0.030 值域链带内直取〕；频率 **1.30**——syringa
 *   同档同值）+ 卡级快颤两档域路由：**花卡 = 高频低幅档 17–25 rad/s ×
 *   ≤3.0mm**（**3–3.8cm 纸质漏斗单朵细梗——rosa/杜鹃/hibiscus 纸质漏斗瓣
 *   档同值**〔vs syringa 10–16cm 密序质量惯性 10–15 × ≤4.0——本例单朵小
 *   花轻惯量取高频档〕+ aBend 契约实值）∥ **轮生叶卡 = 中频中幅档 12–17
 *   rad/s × ≤4.6mm**（0.05–0.07 宽 × 0.22–0.45 长轮生长条中卡惯量档——
 *   euonymus/viburnum/gardenia/syringa tier 同值）；皮组 aBend 恒 0 恒静。
 *   aSeed 个体相位，hash 常数 117.409/92.283（与先例相位流去相关）。
 *   **树高锚 2.80m 同源**（×0.35714——profile slot-0 heightDomain 域中值
 *   直读，锚同步轮无独立锚值）。风动三档两卡同源不动（档间/卡间风相位
 *   一致 = 身份一致）。
 *
 * 【NER_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位轮生叶卡多数档常数转录：叶卡 ≈ 90%+ ⇒ canopy 单式 = 叶卡档）】
 *   ① 树高锚 2.80 m（倒数 0.35714——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.024（M14 中大灌木档——syringa 同值）；③ 缓摆频率 1.30 Hz 级；④ 整丛
 *   相位 hash 常数 117.409（偏移 5.9）；⑤ 快颤相位 hash 常数 92.283（偏移
 *   7.1）；⑥ 叶卡幅值 0.0046（≤4.6mm）；⑦ 花卡幅值 0.0030（≤3.0mm——
 *   纸质漏斗单朵高频低幅档）；⑧ 叶卡频率带 12.0 + 5.0（12–17 rad/s）；
 *   ⑨ 花卡频率带 17.0 + 8.0（17–25 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂
 *   分量 0.18 + 法线扑 0.9。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级漏斗 5 裂场（卡心锚定 + cos5θ 正确链
 *     + 漏斗中谷 + 长筒喉部 + 副花冠 5 尖齿环带 + 四端点统计谱）/ Mid·Low
 *     花域 SIMPLE（盘级 + 谱位统计）；叶域三档同体 SDF（全缘零齿 ⇒ 无
 *     alpha 档差）+ 色层档差（High = 叶团 + 中脉二面 + 平行密脉 + 缘带 /
 *     Mid·Low = 去叶团去脉去缘带〔透射 High/Mid 保留〕/ Low = 去透射，片元
 *     Mid·Low 零噪声）。'+fat' 补偿三档追加（Mid/Low 花域 SIMPLE 同 0.03
 *     坡宽同侵蚀——gardenia/syringa 同判全注入）。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶色两卡同源冻结）；花域
 *     分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 基部弱暗化；Mid = 平滑微变 + 两段
 *     分置（暗化随档去——中距身份 = 枝龄两段色分置）；Low = 色调均值化 +
 *     两段分置（远距剪影项三档保留——冠缘绿灰嫩梢 vs 灰绿老干），零噪声
 *     采样。
 *   - depth：叶卡 SDF 单变体三档同体 + 花卡 SIMPLE 三档同体 + 皮组实心守卫
 *     （aLeafRand ≡ 0 → step(0.0001) mix〔花卡域 abs 判零——s_c signed〕
 *     + v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；不随 preset
 *     分叉。
 *   - customProgramCacheKey：'nerium:canopy'[:level][:preset]（default 三档
 *     × '+dither+fat'〔fade + 014.10R 补偿两层追加〕/ foliage 三键 ×
 *     '+dither'）+ 'nerium:bark'[:level] +dither + depth 3 键裸 = 12 键全异
 *     （nerium 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3×
 *     + 轮生 SDF（lattice + 中位/侧双叶帧包络 pow×4 + 帧选择 ≈ 6×）+ 色合
 *     成（变奏/二面差/中脉二面/密脉/缘带/透射 ≈ 2.5×）≈ **11.5×**；花路径
 *     = 朵位锚定 ≈ 1× + 漏斗 5 裂场（z⁴·z 链 3 复乘 + pow×2 + 喉/冠 ALU
 *     ≈ 2×）+ 色合成（四端点链 + 喉 + 冠 ≈ 1.5×）≈ **4.5×** → 取 **11.5×**
 *     （叶路径——轮生三叶帧双包络为族内叶路径最重端记档）；Mid ≈ 6× /
 *     Low ≈ 3.5×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 ALU ≈ 1.5× ≈ **4.5×** /
 *     Low ≈ 1×；
 *   - 深度片元 = 轮生 SDF + 花盘级 纯 ALU ≈ **7×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（轮生卡 ±s 镜像折叠 + 花卡 cos5θ 复数幂双免 atan）。
 *
 * 【镜像偏离记档（vs syringa/gardenia/rosa/camellia/viburnum 复制源——简报
 *   明示项，非契约破例）】
 *   ① vs syringa（最近成员主源）：**轮生三叶帧改写**（vs 对生 ±s 二叶帧——
 *     中位叶 + 侧叶双帧 + 下段对生域门控 1.10；叶路径成本 8×→11.5× 记档）；
 *     **窄披针 aspect 4.4–6.4**（vs 宽卵-肾形 sub-1.0 0.91–1.18——族内反向
 *     谱系两极）；**楔形基 0.68–0.56**（vs 心形-截形 0.74–0.62——最窄基带）；
 *     **先端 1.16–1.36 同带邻位**（急尖 = 谱带中段）；**风动花卡高频低幅
 *     17–25 × ≤3.0**（vs 序卡低中频中幅 10–15 × ≤4.0——单朵细梗 vs 大序
 *     质量惯性）；**透射 0.185**（vs 0.192——camellia 档邻位独立值）；
 *     **roughness 0.45**（vs 0.48——革质光亮带中下沿独立值）。
 *   ② vs gardenia（014.10R 单朵锚定源）：**Site vec4 卡心锚逐字复制**（bx/
 *     by/散列 hash/present 恒 1）+ **深度链 abs 守卫同款**（s_c signed）；
 *     **fat 补偿消费**（default 三档 '+fat'）；**白瓣短波吸收零复制**（红粉
 *     主谱）；**花型差分**（漏斗 5 裂 + 副花冠环带 vs 高脚碟 6 裂 + convolute
 *     扭转 + 柱头盘 + 长绿萼谷角尖——山茶/栀子两端的漏斗中谷独立带）；**
 *     四端点统计谱**（vs 白主谱 + 转色 age 场——朵级开谢时相零承诺 absence）。
 *   ③ vs rosa（四端点谱源）：**红粉双主**（vs 红主导 ≈56%——本例红粉 ≈1:1
 *     双主〔FRPS「深红色或粉红色」双主读向〕）+ **白稀端点入谱尾**（rosa
 *     白稀 ≈1.8% 同位处理——白端不触发短波吸收修）；**salmon 变奏记档不立
 *     键**（FOC 单源）。
 *   ④ vs camellia（革质档对位）：roughness 0.45 / 透射 0.185（camellia 0.44
 *     / 0.18 邻位独立值——「革质」带内取值记档）；**细锯齿载波 absence**
 *     （本例全缘——camellia 81.68 载波不进）。
 *   ⑤ vs viburnum（节点语言母源）：**轮生三叶帧**（vs 对生二叶帧——挂点律
 *     内容物层改写〔kaizuka 判据反查：挂点律差分 ⇒ 不复用原律改写新语言，
 *     hibiscus 互生改写同型第二种〕）；**节距 0.42–0.52**（vs 对距 0.44–
 *     0.54 邻带——轮生节列散布读向）；**下段对生域门控**（对列卡原律的域
 *     回退位——母语言在子集域的保留）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 窄披针包络为归一坐标固定帧（真叶 aspect 4.4–7.5 全谱带由 3a 卡幅域
 *      承载——SDF 侧零逐卡 aspect 通道，族先例同判）；
 *   ② 漏斗长筒的立面（筒长 1.6–2cm 侧面管筒）不建模——卡面法线外向读向
 *      下喉部深端 + 副花冠环带的合成读向（gardenia 高脚碟冠管同判）；
 *   ③ 副花冠撕裂流苏的逐裂片不复刻（5 尖齿环带统计形——可见性不承诺，
 *      mume 亚像素纪律谱）；
 *   ④ 平行密脉逐脉不复刻（120 条/边亚像素——统计密度带 Nv 16–24 代表 +
 *      记档；camellia 细锯齿档同型）；
 *   ⑤ 红粉双主配比为工程统计带（无频谱权威——FOC 端点谱无配比；族门视觉
 *      复核候选）；
 *   ⑥ 皮孔 Unknown 记档不建模（志书零句）；嫩枝稜/微毛亚像素同判；
 *   ⑦ 芳香（FOC "fragrant" + FRPS「花芳香」）非视觉身份轴记档不建模
 *      （osmanthus/gardenia/syringa 先例链第四例——本资产花大 Showy 花色
 *      即视觉身份轴）；**毒性**（三源「毒性极强」——Constraints 层记档不
 *      入建模面，参数面与色锚零涉及）；
 *   ⑧ 重瓣品种群（FOC「重瓣仅栽培形式」）+ 白花 cv. Paihua（白稀统计端点
 *      收录）域外记档归族门变体线。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——本 Step 消费侧结论；**3a
 *   neriumGeometry 已并行落地（2026-10-19），以下各项本会话收口**）】
 *   ① **NERIUM_FLOWER_CARD_W_MID〔已收口〕**：3a 派生 (FLOWER_CARD_W_MIN
 *      0.032 + 上界 0.038)/2 = **0.035**（花卡宽主域中值——单域直取中值沿
 *      gardenia/syringa 同型 DAG）✓ import 再导出禁双写（测试锁 === import
 *      恒等 + 派生带 [0.032, 0.038]）；SDF 朵级尺度物理映射复验：朵径
 *      2·Rb 0.92–1.00 × 0.035 ≈ 3.2–3.5cm ⊂ 花径主锚 3–3.8cm——零回调；
 *   ② 三域 v 域表：3a LEAF_UV_V 0.0→2.97 / FLOWER_UV_V 3.0→5.95 / 皮
 *      6.0+ageNorm·0.97 ✓ 与 Step 2 契约逐位一致（阈值 3.0/6.0——派遣
 *      简报冻结）；
 *   ③ 卡种 u 语义：轮生叶 emitCardSpatial uPhase=false（横向空间坐标）/
 *      花卡 uPhase=true（**卡心横向锚 s_c** = dot(卡心, placement.w)/
 *      W_MID——014.10R Step 2 花木族语义）+ aLeafRand = cardRand 同值双
 *      消费 ✓ 与材质实现逐位对齐；
 *   ④ 花卡外向仰面（+55° 仰角带——3a 总梗/花梗差分位的朝向记档）——方案 A
 *      cross(UP, 法线) 非共线前提结构性成立 ✓；
 *   ⑤ 皮组 aBend/aLeafRand 恒 0 ✓（3a 皮路不写 rand——深度实心守卫双保险
 *      前提；花卡域守卫取 abs 判零——s_c signed）。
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
 *   default=盛花红粉混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   NERIUM_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚直读
 *   profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { NERIUM_FLOWER_CARD_W_MID } from './neriumGeometry'; // 冻结接口（3a 并行交付——按冻结名 import，合并对账归主会话）
import {
  NERIUM_PRESET_COLOR_ANCHORS,
  NERIUM_SLOT0_PROFILE,
  type NeriumPresetColorAnchors,
} from './neriumShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`nerium 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile / 几何单源 import——DAG 上游 = neriumShapeProfile /
//    neriumGeometry）──────────────────────────────────────────────────────────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * neriumGeometry 派生 (FLOWER_CARD_W_MIN 0.032 + 上界 0.038)/2 = **0.035**
 * 〔花卡宽主域单域直取中值——沿 gardenia/syringa 同型 DAG；合并对账项①已
 * 收口〕。朵级真比例第六例带下端贴边档：花径 3–3.8cm 近 1:1——朵径 2·Rb ≈
 * 0.92–1.00 卡宽。本文件零本地数值零双写——测试锁 import 恒等 + 派生带）。
 */
export { NERIUM_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（014.10R Step 2 单朵卡心锚定——gardenia 逐字复制）：(3.0 +
 *  5.95) / 2 = 4.475——朵位锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值
 *  不动**——域路由判定 v ≥ 3 依赖，族冻结契约） */
const NER_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位——gardenia 同型）：名义 1/2.95 ≈
 *  0.33898（v 跨度 2.95 ↔ 名义卡长 1×W_MID；逐卡 ±公差记档口径，不引入每卡
 *  attribute） */
const NER_FLOWER_V_TO_S = 1 / 2.95;

/** 漏斗筒比（**筒长/全长 ≈ 0.5 长筒端**——裁定 1/3：花冠筒圆筒形上部扩大
 *  钟形 1.6–2cm〔FRPS [1] / FOC "tube 1.2-2.2 cm" [3]〕÷ 全长 ≈3.2–3.8cm
 *  ≈ 0.5；vs 杜鹃短管 ≈1/3 对位端〔flowering.md 漏斗筒比谱〕）。SDF 消费位
 *  = 喉口半径基数（nerFThroatR = Rb × 筒比 × 0.56 喉口径缩放）——测试锁
 *  筒比带 [0.45, 0.55] */
export const NER_FUNNEL_TUBE_RATIO = 0.5;

/** 轮生叶卡各向同性折算（t 单位→卡内横向单位折算）：名义 1/0.55 ≈ 1.818
 *  （**窄披针长卡名义比**——真叶 aspect 带中值 5.4 ÷ v 跨度 2.97 ≈ 1.82；
 *  族对列卡名义比 1/0.85 的窄长改写位〔本地常量：简报未冻结叶卡比接口〕；
 *  逐卡 ratio 公差记档口径〔gardenia ASP2 同型〕；卡物理长宽比由 3a
 *  profile leafAspect 域〔4.4–6.4〕承载） */
const NER_CARD_ASP = 1 / 0.55;

/** 下段对生域门控阈值（v 域 t 单位——「叶3-4枚轮生，下枝为对生」FRPS 直句
 *  的卡内表达：节点中心 t < 1.10 的节位回退对列卡原律 ±s 二叶镜像；卡全跨
 *  度 [0,2.97] 下段 ≈37% 对生域；几何侧下段对生域回退同律归 3a——材质侧
 *  节点门控消费） */
const NER_OPPOSITE_V_GATE = 1.1;

/**
 * 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值
 * **2.80m** 同源直读（[2.65, 0.3] → 2.80——M14 中大档第五例观花〔裁定 9〕；
 * 锚同步轮直读涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步回调）。
 */
const NER_TREE_HEIGHT = NERIUM_SLOT0_PROFILE.heightDomain[0] + NERIUM_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——NERIUM_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = neriumShapeProfile 冻结表——十键中八键材质侧
//    消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零导入〕）──────────────

export { NERIUM_PRESET_COLOR_ANCHORS };
export type { NeriumPresetColorAnchors };

/** 叶卡基色：叶面深绿 #295b39（leaf——default/foliage 两卡同源；「叶面深绿，无毛」FRPS——G−R = 50 深绿主锚；叶背浅绿端 = 3b 二面性承载不立键） */
export const NERIUM_LEAF_CARD_COLOR = NERIUM_PRESET_COLOR_ANCHORS.leaf;
/** 花谱深红主端 #b23255（flowerRed——主谱双端之一：FRPS「深红色」+ FOC "purplish red" + 池句「花红色」主读向；R−G = 128 深红主相 + B−G = +35 玫微紫尾） */
export const NERIUM_FLOWER_RED_COLOR = NERIUM_PRESET_COLOR_ANCHORS.flowerRed;
/** 花谱粉红主端 #eba7bb（flowerPink——主谱双端之二：FRPS「粉红色」+ FOC "pink"；低饱和粉） */
export const NERIUM_FLOWER_PINK_COLOR = NERIUM_PRESET_COLOR_ANCHORS.flowerPink;
/** 花谱白端（稀）#f7f4f2（flowerWhite——「栽培演变有白色」+ cv. Paihua 同端收录；谱内低频统计端，白瓣短波吸收修不适用〔不入主谱〕） */
export const NERIUM_FLOWER_WHITE_COLOR = NERIUM_PRESET_COLOR_ANCHORS.flowerWhite;
/** 花谱黄端（稀）#e6d193（flowerYellow——「栽培演变有……黄色」；谱内低频统计端；salmon 橙红端 FOC 单源 = 红端近邻谱内变奏候选记档不立键） */
export const NERIUM_FLOWER_YELLOW_COLOR = NERIUM_PRESET_COLOR_ANCHORS.flowerYellow;
/** 副花冠喉部弱表达深端 #93254f（throat——5 尖齿环带 + 筒内面深读向单源；三源 Verified 承结构真值——可见性不承诺〔mume 亚像素纪律谱〕） */
export const NERIUM_THROAT_COLOR = NERIUM_PRESET_COLOR_ANCHORS.throat;
/** 嫩枝绿灰端 #7a8a6e（twig——枝龄两段嫩端 + 轮生轴带细位；profile stemMaterial 单源再导出） */
export const NERIUM_TWIG_COLOR = NERIUM_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰绿端 #8a9484（oldStem——枝龄两段老端 + bark 基色记账位；「枝条灰绿色」FRPS 直句——两段弱色差无中段） */
export const NERIUM_OLD_STEM_COLOR = NERIUM_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a NERIUM_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type NeriumMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(NERIUM_LEAF_CARD_COLOR);
const flowerRedLinear = new THREE.Color(NERIUM_FLOWER_RED_COLOR);
const flowerPinkLinear = new THREE.Color(NERIUM_FLOWER_PINK_COLOR);
const flowerWhiteLinear = new THREE.Color(NERIUM_FLOWER_WHITE_COLOR);
const flowerYellowLinear = new THREE.Color(NERIUM_FLOWER_YELLOW_COLOR);
const throatLinear = new THREE.Color(NERIUM_THROAT_COLOR);
const twigLinear = new THREE.Color(NERIUM_TWIG_COLOR);
const oldStemLinear = new THREE.Color(NERIUM_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 M14 中大灌木档（aSeed 个体相位）+ 卡级快颤两档**卡种
 * 域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡**高频低幅**（3–3.8cm
 * 纸质漏斗单朵细梗——rosa/杜鹃/hibiscus 纸质漏斗瓣档 17–25 rad/s × ≤3.0mm
 * 〔vs syringa 大序质量惯性 10–15 × ≤4.0——本例单朵小花轻惯量取高频档〕）/
 * 轮生叶卡中频中幅（0.05–0.07 宽 × 0.22–0.45 长轮生长条中卡惯量档——
 * euonymus/viburnum/gardenia/syringa tier 同值）。公式方法沿先例验收配方；
 * 数值记档：hash 常数 117.409/92.283（与先例相位流去相关）+ 树高锚 **2.80m
 * 同源**（×0.35714——profile slot-0 heightDomain 域中值直读；摆幅 0.024 /
 * 频率 1.30 为绝对物理量不随锚联动——M14 中大灌木档 syringa 同值）。
 */
const NER_WIND = /* glsl */ `
// nerium wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float nerWindPhase = fract(sin(aSeed * 117.409 + 5.9) * 43758.5453);
float nerWindH = clamp(position.y * ${fmt(1 / NER_TREE_HEIGHT)}, 0.0, 1.0); // /2.80m 同源锚（profile slot-0 heightDomain [2.65, 0.3] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float nerSway = nerWindH * nerWindH * 0.024 * sin(uTime * 1.30 + nerWindPhase * 6.28318 + nerWindH * 1.4); // 摆幅 0.024 M14 中大灌木档（syringa 同档同值：灌木缩档 0.020–0.021 < 中大 0.024 < 大体量 0.030）/ 频率 1.30（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡高频低幅（3–3.8cm 纸质漏斗单朵细梗 17–25 rad/s × ≤3.0mm——rosa/杜鹃/hibiscus 纸质漏斗瓣档 + aBend 契约实值）/ 轮生叶卡中频中幅（0.05–0.07 × 0.22–0.45m 轮生长条中卡惯量 12–17 rad/s × ≤4.6mm——euonymus/viburnum/gardenia/syringa tier 同值）
float nerIsFlower = step(3.0, uv.y);
float nerFlutterPhase = fract(sin((aSeed + aLeafRand) * 92.283 + 7.1) * 43758.5453);
float nerFlutterAmp = mix(0.0046, 0.0030, nerIsFlower); // 中频中幅 ≤4.6mm（轮生长条中卡）/ 高频低幅 ≤3.0mm（纸质漏斗单朵——轻惯量高频档）
float nerFlutterW = mix(12.0 + 5.0 * nerFlutterPhase, 17.0 + 8.0 * nerFlutterPhase, nerIsFlower); // 12–17 / 17–25 rad/s 两档（花频率高——单朵轻梗）
float nerFlutter = aBend * nerFlutterAmp * sin(uTime * nerFlutterW + nerFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (nerSway + nerFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(nerSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * nerFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const NER_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 轮生窄披针叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 夹竹桃轮生叶卡覆盖率·全缘版（叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u − 0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）** / v 域
 * [0, 2.97] 原始坐标平移不变；逐节 hash 源 = **aLeafRand**）：**对列卡 v 域
 * 节点语言的轮生改写**（viburnum 母语言——机制层节列 lattice 同构 + 挂点律
 * 内容物层改写〔kaizuka 判据反查；hibiscus 互生改写同型第二种——叶序三态
 * 族内首次集齐〕）：**轮生三叶帧** = 中位叶帧（fore/aft 轮生叶的卡面投影
 * ——近直立窄条 + 前缩短长，共享节级 hash）+ 侧叶帧 ±s 严格镜像（|s| 道外
 * 移 + 外斜展——对列卡 ±s 原律承载轮生双侧位）+ **下段对生域门控**（节点
 * 中心 t < 1.10 中位叶帧关闭 = 对列卡原律 ±s 二叶——FRPS「下枝为对生」直
 * 句）；四差分位 = **窄披针包络 4.4–6.4**（库内首例族内最窄 + 披针中下峰
 * pw 0.80–1.00 + 楔形基 0.68–0.56 最窄基带 + 急尖先端 1.16–1.36 谱带中段）
 * + **全缘零齿载波**（absence 锁——种级无明写三源构成记档）+ **中脉凹凸
 * 二面色层**（色层消费位）+ **平行密脉弱表达**（色层消费位——120 条/边
 * 亚像素统计带记档）；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入
 * 即深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.024
 * ——中卡 AA 口径：gardenia 0.022 中卡 ↔ viburnum 0.028 大卡之间，syringa
 * 同值）。out 参四通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 * **单一变体三档同体**（全缘 ⇒ 无载波类 High-only alpha 差分位；轮生结构
 * /包络/先端 = 全档身份——档差全在色层，gardenia/syringa 同判）。
 */
const NER_LEAF_SDF = /* glsl */ `
float nerLeafAlpha(vec2 nerUv, float nerR, out float nerLw, out float nerLv, out float nerLh, out float nerAx) {
  nerLw = 0.0; nerLv = 0.5; nerLh = 0.0; nerAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float nerS = nerUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中；侧叶 ±s 镜像语义直接承载）
  float nerT = nerUv.y; // 原始域坐标 [0,2.97]（平移不变场——卡内任意 v 基位统计等价，对 3a 卡 v 基位稳健）
  // 轮生节列：节距 0.42–0.52 t 单位（轮生节位带——轮生节列沿枝散布读向，疏于对列对距族带中段；卡全跨度 [0,2.97] 每卡 ≈6–8 节；逐卡常数 hash 源 = aLeafRand）+ 基位相位平移（任意卡窗统计等价）
  float nerSig = 0.42 + 0.10 * fract(nerR * 9.1 + 0.27);
  float nerT0 = fract(nerR * 5.13) * nerSig;
  float nerK = floor((nerT - nerT0) / nerSig + 0.5);
  float nerTk = nerK * nerSig + nerT0; // 最近轮生节位
  float nerH = fract(sin(nerK * 297.3 + 23.1 + nerR * 9.1) * 43758.5453); // 逐节（轮生节单位）hash——aLeafRand 通道（三叶共享 = 轮生节位单位读向）
  float nerPresent = step(0.04, fract(nerH * 7.1)); // 96% 节位有叶（缺席 = 节间裁穿——簇内孔隙）
  // 下段对生域门控（FRPS「叶3-4枚轮生，下枝为对生」——v 域下段节点回退对列卡原律 ±s 二叶；上段轮生三叶帧；几何侧下段对生域回退同律归 3a——材质侧节点门控 + 逐节点 hash 变奏）
  float nerIsWhorl = step(${fmt(NER_OPPOSITE_V_GATE)}, nerTk);
  // 轮生轴带（着轴短枝——通贯卡窗连续细带；色层小枝绿细位消费）
  float nerAxW = 0.022 + 0.008 * fract(nerR * 7.17);
  float nerAxE = nerAxW - abs(nerS);
  nerAx = step(0.0, nerAxE); // 轴带罩（色层小枝绿细位消费）
  // 节级共享参数（轮生三叶共享逐节 hash = 轮生节位单位）：窄披针 aspect 4.4–6.4（族内最窄——库内首例窄披针包络；profile leafAspect 域对齐）+ 峰位 pw 0.80–1.00（披针中下峰——最宽处中位偏基）+ 楔形基 0.68–0.56（「基部楔形」+ "base cuneate"——族内最窄基带）+ 急尖先端 1.16–1.36（「顶端急尖」+ "apex acuminate or acute"——谱带中段，syringa 1.12–1.34 邻位）
  float nerAsp = 4.4 + 2.0 * fract(nerH * 4.71);
  float nerPw = mix(0.80, 1.00, fract(nerH * 6.13));
  float nerEb = mix(0.68, 0.56, fract(nerH * 8.31));
  float nerApex = 1.16 + 0.20 * fract(nerH * 7.39);
  // —— 中位叶帧（fore/aft 轮生叶的卡面投影：近直立窄条〔lean = 自水平 s 轴仰角
  //    1.30–1.50 rad ≈ 自竖直倾 6–17°〕+ 前缩短长 0.50–0.80——轮生第三叶的卡内表达；
  //    下段对生域门控关闭）——
  float nerLeanC = 1.30 + 0.20 * fract(nerH * 3.17); // 近直立仰角（自 s 轴 1.30–1.50 rad——fore/aft 叶视角向近竖直投影）
  float nerLLc = 0.50 + 0.30 * fract(nerH * 5.31); // 前缩短长 0.50–0.80 s 单位（fore/aft 叶视角缩短读向）
  float nerHwc = nerLLc / (2.0 * nerAsp); // 半宽极值（窄披针——全族最窄）
  vec2 nerDtC = vec2(abs(nerS), (nerT - nerTk) * ${fmt(NER_CARD_ASP)}); // 节位相对量（t ×ASP = 窄披针长卡名义折算 1/0.55）
  vec2 nerAC = vec2(cos(nerLeanC), sin(nerLeanC)); // 中位叶轴
  float nerXpC = dot(nerDtC, nerAC);
  float nerYpC = abs(dot(nerDtC, vec2(-nerAC.y, nerAC.x))); // 横叶轴
  float nerVC = clamp(nerXpC / nerLLc, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖
  float nerEnvC = nerHwc * pow(sin(3.14159 * pow(nerVC, nerPw)), mix(nerEb, nerApex, smoothstep(0.30, 0.94, nerVC))); // 包络：楔形基 → 急尖先端
  float nerEdgeC = mix(-1.0, nerEnvC - nerYpC, nerPresent * nerIsWhorl); // 全缘零齿载波（absence——alpha 零载波）× 对生域门控
  // —— 侧叶帧（±s 严格镜像 = |s| 道外移折算进 +叶帧——共享节级 hash 的 lean/长/宽/包络 = 轮生节位单位卡内表达；对生域 = 对列卡原律 ±s 二叶直接承载）——
  float nerLeanS = 0.85 + 0.30 * fract(nerH * 3.19); // 外斜展仰角 0.85–1.15 rad（自 s 轴 49–66° = 自竖直外斜 24–41°——轮生侧位外斜展读向；卡窗横向 containment 校准带）
  float nerLLs = 0.58 + 0.24 * fract(nerH * 5.33); // 侧叶长 0.58–0.82 s 单位（卡窗 containment 校准——长叶斜展外伸上限带）
  float nerHws = nerLLs / (2.0 * nerAsp);
  float nerOff = 0.12 + 0.06 * fract(nerH * 7.11); // 侧叶道外移 0.12–0.18（三叶帧横向散开）
  vec2 nerDtS = vec2(abs(nerS) - nerOff, (nerT - nerTk) * ${fmt(NER_CARD_ASP)});
  vec2 nerAS = vec2(cos(nerLeanS), sin(nerLeanS)); // 侧叶轴（+叶帧——−叶为其镜像）
  float nerXpS = dot(nerDtS, nerAS);
  float nerYpS = abs(dot(nerDtS, vec2(-nerAS.y, nerAS.x)));
  float nerVS = clamp(nerXpS / nerLLs, 0.001, 0.999);
  float nerEnvS = nerHws * pow(sin(3.14159 * pow(nerVS, nerPw)), mix(nerEb, nerApex, smoothstep(0.30, 0.94, nerVS)));
  float nerEdgeS = mix(-1.0, nerEnvS - nerYpS, nerPresent); // 全缘零齿载波（absence）
  // 主导帧选择（色层 lw/lv 跟随——中位/侧叶两帧取 edge 大者；对生域 edgeC ≡ −1 恒选侧叶帧 = 对列卡原律语义）
  float nerPick = step(nerEdgeC, nerEdgeS);
  float nerYpM = mix(nerYpC, nerYpS, nerPick);
  float nerHwM = max(mix(nerHwc, nerHws, nerPick), 0.0001); // 除法下限守卫（014.10 修复轮①）
  nerLw = mix(0.0, clamp(nerYpM / nerHwM, 0.0, 1.5), nerPresent); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉/密脉/缘带色层消费）
  nerLv = mix(0.5, mix(nerVC, nerVS, nerPick), nerPresent); // 叶内纵向（脉色层消费；结构外 0.5 中性）
  nerLh = mix(0.0, nerH, nerPresent); // 逐节 hash（变奏色层消费）
  return clamp(max(nerAxE, max(nerEdgeC, nerEdgeS)) / 0.024 + 0.5, 0.0, 1.0); // alpha = 轴带 ∪ 轮生三叶帧（坡宽 0.024——中卡 AA 口径，三档同步）
}
`;

// ── 枝顶朵级漏斗花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────

/**
 * 花卡结构核心（**014.10R Step 2 单朵卡心锚定——gardenia 实现逐字复制**，
 * 朵级真比例第六资产）：nerFSpread = 横向坐标重建保留（方案 A——s 为位心
 * 绝对坐标，表面/深度两材质同名同值）；**nerFSite = 朵位锚定卡 uv 中心**——
 * bx = s − s_c（卡内横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w 与
 * 重建轴逐位同向 ⇒ 卡心处 s = s_c 精确）、by = (t − 4.475)·ASP2（名义折算
 * 1/2.95）、变奏 hash 源 = 散列预处理 fract(s_c·4093.7)（s_c 为 |值| ~几的
 * signed 实数——乘大系数散列后进族内 fract(hm·k) 链，CPU/GPU 逐位一致）、
 * present 恒 1（**株级疏布归 3a 人口层**〔保留 L4 顶位簇 × q≥0.72 外冠壳
 * 路由门 FLOWER_SHELL_Q × 末 n∈{4,…,8} 位——rosa 集生簇方法 + 杜鹃枝顶位
 * 第二跳〕；卡级缺席语义废止——与「1 卡 = 1 朵」叙事对齐）。**零
 * facVnoise**（inline ALU——深度同源红线）。v 采原始域坐标（v 域 [3.0,5.95]
 * 数值不动——族冻结契约）。
 */
const NER_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（014.10R Step 2 花木族语义——观花族铺开第六资产；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向仰面卡法线恒与 UP 非共线，前提结构性成立；归一分母单源 = NERIUM_FLOWER_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float nerFSpread(vec3 nerFWPos, vec3 nerFWNrm) {
  return dot(nerFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), nerFWNrm))) / ${fmt(NERIUM_FLOWER_CARD_W_MID)};
}
// 朵位锚定（014.10R Step 2 单朵卡心锚定——gardenia 逐字复制）：1 卡 = 1 朵（朵级真比例第六例）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——卡级缺席语义废止）。
vec4 nerFSite(float nerFS, float nerFT, float nerFPh) {
  float nerFHm = fract(nerFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(nerFS - nerFPh, (nerFT - ${fmt(NER_FLOWER_V_CENTER)}) * ${fmt(NER_FLOWER_V_TO_S)}, nerFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级漏斗 5 裂平展场直接驱动 alpha**）：alpha =
 * 漏斗 5 裂 limb（朵位锚定单一来源 nerFSite——卡心锚定 bx/by）；
 * **5 裂 cos5θ 复数幂正确链 z→z²→z⁴→z⁵**（Re(z⁵) = Re(z⁴·z)——rosa 五瓣
 * 同链；禁 z⁴/z³ 错链；014.10R 求值链守卫全套：R2 除法下限 / cos5θ 显式界
 * [-1,1] / pet 入参域 total 化）+ **漏斗中谷 kf 0.26–0.34**（camellia 离瓣
 * 浅环 0.20–0.25 与杜鹃合瓣融合环 0.40–0.46 之间的漏斗中谷端——瓣基连合
 * 筒上开展的谷深）+ **倒卵圆瓣 pow0.66**（「花冠裂片倒卵形，顶端圆形」
 * FRPS——倒卵圆端圆钝，rosa 凹缺 pow20 absence）+ 朵半径 **0.46–0.50**
 * （真比例直绘第六例带下端贴边档——2·Rb ≈ 0.92–1.00 卡宽 ⊂ 花径 3–3.8cm
 * 工程主域近 1:1）；**漏斗长筒**（筒比 0.5 长筒端→ 喉口半径 = Rb×0.5×0.56
 * ≈ 0.28 Rb——上部扩大钟形口径读向）；色通道五路（var 四端点谱位 / rdl
 * 朵内径向 / tint 瓣谷微暗缘亮 / throat 喉部深端罩 / corona 副花冠 5 尖齿
 * 环带）不影响 alpha 形状、只乘色。out 参五通道无条件覆写（X4000 口径——
 * 深度调用以哑元接收）。零 facVnoise 零 atan（深度同源红线）。
 */
const NER_FLOWER_ALPHA = /* glsl */ `
float nerFlowerAlpha(vec2 nerFUv, float nerFS, float nerFRand, out float nerFVar, out float nerFRdl, out float nerFTint, out float nerFThroat, out float nerFCorona) {
  nerFVar = 0.5; nerFRdl = 0.5; nerFTint = 1.0; nerFThroat = 0.0; nerFCorona = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float nerFT = nerFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float nerFPh = nerFUv.x; // 卡心横向锚 s_c（014.10R Step 2 几何冻结契约；signed 实数）
  vec4 nerFSi = nerFSite(nerFS, nerFT, nerFPh);
  vec2 nerFBp = vec2(nerFSi.x, nerFSi.y); // 朵内坐标（各向同性折算）
  float nerFD = length(nerFBp); // 距点心
  float nerFRb = 0.46 + 0.04 * fract(nerFSi.z * 6.11); // 朵半径 0.46–0.50（真比例直绘带下端贴边档——2·Rb ≈ 0.92–1.00 卡宽 ⊂ 花径 3–3.8cm 工程主域近 1:1）
  // 漏斗 5 裂场（免 atan 复数幂 z→z²→z⁴→z⁵ 正确链——Re(z⁵) = Re(z⁴·z)；瓣数 5 = FRPS「单瓣呈5裂」＝ FOC "lobes 5" 单瓣原种主锚——rosa 五瓣同链第二消费者）
  float nerFRot = fract(nerFSi.z * 7.61) * 6.28318; // 逐朵旋转（与谱位 hash 去相关）
  float nerFCR = cos(nerFRot);
  float nerFSR = sin(nerFRot);
  vec2 nerFZ = vec2(nerFBp.x * nerFCR + nerFBp.y * nerFSR, nerFBp.y * nerFCR - nerFBp.x * nerFSR); // 朵内旋转
  vec2 nerFZ2 = vec2(nerFZ.x * nerFZ.x - nerFZ.y * nerFZ.y, 2.0 * nerFZ.x * nerFZ.y); // z²
  vec2 nerFZ4 = vec2(nerFZ2.x * nerFZ2.x - nerFZ2.y * nerFZ2.y, 2.0 * nerFZ2.x * nerFZ2.y); // z⁴ = (z²)²
  float nerFRe5 = nerFZ4.x * nerFZ.x - nerFZ4.y * nerFZ.y; // Re(z⁵) = Re(z⁴·z)——正确链终点（非 z⁴/z³）
  float nerFR2 = max(dot(nerFBp, nerFBp), 0.000001); // r² 除法下限守卫（014.10 修复轮①——求值链 total 化）
  float nerFC5 = clamp(nerFRe5 / (nerFR2 * nerFR2 * sqrt(nerFR2)), -1.0, 1.0); // cos5θ 显式界 [-1,1]（|z|⁵ = r²·r²·√r² 单名暂存式）
  float nerFPet = clamp(0.5 + 0.5 * nerFC5, 0.0, 1.0); // 五瓣波显式界 [0,1]（峰 = 瓣心 / 谷 = 瓣间——pow 入参域 total 化）
  // 漏斗中谷 + 倒卵圆瓣（kf 0.26–0.34 漏斗中谷端——瓣基连合筒上开展；pow0.66 倒卵圆端圆钝——「裂片倒卵形，顶端圆形」无凹缺）
  float nerFKf = 0.26 + 0.08 * fract(nerFSi.z * 8.53); // 谷深环 0.26–0.34（camellia 离瓣浅环 0.20–0.25 与杜鹃合瓣融合环 0.40–0.46 之间的漏斗中谷端）
  float nerFRad = nerFRb * (nerFKf + (0.94 - nerFKf) * pow(nerFPet, 0.66)); // 倒卵圆瓣场（峰 0.94 Rb 端圆钝——rosa 凹缺 pow20 absence）
  // 漏斗长筒喉部（筒比 0.5 长筒端——筒长 1.6–2cm ÷ 全长 ≈3.2–3.8cm；喉口半径 = Rb × 筒比 × 0.56 ≈ 0.28 Rb 上部扩大钟形口径读向）+ 副花冠 5 尖齿环带（SDF 域存在性——色层承载，可见性不承诺）
  float nerFKt = ${fmt(NER_FUNNEL_TUBE_RATIO)}; // 筒比 0.5 长筒端（vs 杜鹃短管 ≈1/3 对位端——筒比带测试锁 [0.45,0.55]）
  float nerFThroatR = nerFRb * nerFKt * 0.56; // 喉口半径 ≈ 0.28 Rb
  nerFThroat = (1.0 - smoothstep(nerFThroatR * 0.86, nerFThroatR, nerFD)) * nerFSi.w; // 喉部深端罩（筒内面深读向——色层 throat 弱混）
  // 副花冠 5 尖齿环带（「喉部具5片宽鳞片状副花冠……顶端撕裂，并伸出花冠喉部之外」三源 Verified 承结构真值——瓣间谷角向门 × 环带 [喉口, 喉口+0.20 Rb]；mume 亚像素纪律谱：可见性不承诺）
  float nerFValley = 1.0 - smoothstep(0.30, 0.62, nerFPet); // 瓣间谷角向门（齿位 = 谷角伸出读向）
  nerFCorona = nerFValley * smoothstep(nerFThroatR, nerFThroatR + nerFRb * 0.10, nerFD) * (1.0 - smoothstep(nerFThroatR + nerFRb * 0.10, nerFThroatR + nerFRb * 0.20, nerFD)) * nerFSi.w; // 5 尖齿环带罩（色层 throat 深端消费——不影响 alpha）
  // 红粉双主四端点统计谱位（rosa 四端点先例 aLeafRand 型——双通道 hash 变奏：红 ≈48% / 粉 ≈45% 双主 ≈93% + 白稀/黄稀统计端 <7%；配比 Unknown 工程统计带〔裁定 5〕——JS 镜像人口带测试锁）
  nerFVar = nerFSi.w * clamp(0.60 + (fract(nerFSi.z * 4.71) - 0.5) * 0.80 + (fract(nerFSi.z * 6.31) - 0.5) * 0.40, 0.0, 1.0);
  nerFRdl = mix(0.5, clamp(nerFD / max(nerFRad, 0.0001), 0.0, 1.0), nerFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 瓣缘——缘亮带消费；结构外 0.5 中性）
  // 瓣谷微暗 + 缘轻透亮（漏斗瓣开展面——色层零时相键控〔裁定 2 连续盛花株级统计态：无蕾/末花场〕）
  float nerFMarg = smoothstep(0.84, 0.98, nerFRdl); // 瓣缘轻透亮带
  nerFTint = (mix(0.90, 1.0, pow(nerFPet, 0.55)) + 0.05 * nerFMarg) * nerFSi.w + (1.0 - nerFSi.w); // 结构外中性 1.0
  float nerFDisc = mix(-1.0, nerFRad - nerFD, nerFSi.w); // 漏斗 5 裂 limb（色层不影响 alpha——族判例：朵级真实裁切破影 pass 亚像素稳定）
  return clamp(nerFDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆——影
 * pass 不吃瓣级账同判，cos5θ 场/喉部/副花冠随档去）；色通道降为盘级统计
 * （var 四端点谱位统计保留——红粉双主为远读花色身份主承载 + 盘级径向）。
 * 深度材质三档同体取用本版；Low 花面壳卡同源消费（3a 花身份 Low 保留判例
 * 第五例链续——远读花色冠混相经花域壳卡承载）。
 */
const NER_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float nerFlowerAlpha(vec2 nerFUv, float nerFS, float nerFRand, out float nerFVar, out float nerFRdl, out float nerFTint, out float nerFThroat, out float nerFCorona) {
  nerFVar = 0.5; nerFRdl = 0.5; nerFTint = 1.0; nerFThroat = 0.0; nerFCorona = 0.0; // tint 1.0 / throat 0.0 / corona 0.0 = 中性（朵级场随档去）
  float nerFT = nerFUv.y;
  float nerFPh = nerFUv.x;
  vec4 nerFSi = nerFSite(nerFS, nerFT, nerFPh);
  vec2 nerFBp = vec2(nerFSi.x, nerFSi.y);
  float nerFD = length(nerFBp);
  float nerFRb = 0.46 + 0.04 * fract(nerFSi.z * 6.31);
  float nerFDiscR = nerFRb * 0.88; // 盘级 alpha（cos5θ 场/喉部/副花冠随档去——影 texel 与中距下不可辨）
  // 四端点谱位统计保留（远读花色身份主承载——与 High 逐式）
  nerFVar = nerFSi.w * clamp(0.60 + (fract(nerFSi.z * 4.71) - 0.5) * 0.80 + (fract(nerFSi.z * 6.31) - 0.5) * 0.40, 0.0, 1.0);
  nerFRdl = mix(0.5, clamp(nerFD / max(nerFDiscR, 0.0001), 0.0, 1.0), nerFSi.w); // 盘级径向
  float nerFDisc = mix(-1.0, nerFDiscR - nerFD, nerFSi.w);
  return clamp(nerFDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 轮生叶卡
 * SDF 裁切（单变体三档同体——全缘零齿 ⇒ 无 alpha 档差）/ v∈[3.0, 6.0)
 * 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫
 * 双保险——platanus 恒等 attribute 先例；**花卡域 rand 守卫 = abs 判零**
 * 〔014.10R Step 2——花卡 rand = 卡心横向锚 s_c 为 signed 实数，负锚卡不
 * 误判实心，gardenia 同款〕）。**不随 preset 分叉**（两卡共享深度链——
 * foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色
 * 无关」先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——
 * 初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const NER_DEPTH_ALPHA = /* glsl */ `
float nerDepthAlpha(vec2 nerUv, float nerRand) {
  float nerD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (nerUv.y < 3.0) {
    float nerDLw = 0.0; float nerDLv = 0.5; float nerDLh = 0.0; float nerDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    nerD = mix(1.0, nerLeafAlpha(vec2(nerUv.x, nerUv.y), nerRand, nerDLw, nerDLv, nerDLh, nerDAx), step(0.0001, nerRand)); // 轮生叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (nerUv.y < 6.0) {
    float nerDVar = 0.5; float nerDRdl = 0.5; float nerDTint = 1.0; float nerDThroat = 0.0; float nerDCorona = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    nerD = mix(1.0, nerFlowerAlpha(vec2(nerUv.x, nerUv.y), nerFSpread(vTreePos, vCardNrm), nerRand, nerDVar, nerDRdl, nerDTint, nerDThroat, nerDCorona), step(0.0001, abs(nerRand))); // 花卡裁切（SIMPLE 三档同体；014.10R Step 2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return nerD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 轮生叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域 [0,2.97] 原始坐标——冻结
 *  uv 契约消费；两卡同源） */
const NER_LEAF_HEAD = /* glsl */ `
// nerium:leaf —— 轮生窄披针叶卡 SDF 裁切 + 叶面深绿基色（叶卡域 u 卡内横向坐标〔卡心居中〕+ v∈[0,2.97] 原始坐标——冻结 uv 契约消费；逐节 hash 源 = vLeafRand〔nerLh 域〕；两卡同源）
float nerLw; float nerLv; float nerLh; float nerAx;
float nerAlpha = nerLeafAlpha(vUv, vLeafRand, nerLw, nerLv, nerLh, nerAx);
diffuseColor.a = nerAlpha;
nerCardAlpha = nerAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 叶面深绿基（绝对赋值——default/foliage 两卡同源；「叶面深绿，无毛」FRPS）
`;

/** 逐节变奏（SDF 逐节 hash nerLh 域——hue 中心阻尼式 ∥ luma 单边式混合形态第六例沿
 *  hibiscus/rosa/rhododendron/camellia/syringa：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±7%） */
const NER_LEAF_VAR = /* glsl */ `
float nerHueT = 0.5 + (fract(nerLh * 6.113 + 0.43) - 0.5);
vec3 nerHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.91), nerHueT);
float nerLuma = 0.93 + 0.14 * fract(nerLh * 4.317 + 0.29);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.43m ≈
 *  丛幅 1/6〔2.8m 档〕；采样偏移与先例去相关） */
const NER_LEAF_CLUMP = /* glsl */ `
nerClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.61, vTreePos.y - vTreePos.z * 0.63) * 2.3 + vec2(63.1, 41.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.40m 工程占位锚——
 *  多干丛生近地面密生 branchDensityFloor 0.52〔「下枝为对生」下段带叶直句
 *  侧承〕；2.80m 锚等比 0.143 挂高比；带宽 1.90 ≈ 丛高主体带〔2.8m 档〕；
 *  3c 实测同步轮回调位） */
const NER_LEAF_SHADE = /* glsl */ `
float nerShade = clamp((vTreePos.y - 0.40) / 1.90, 0.0, 1.0); // 丛冠基 ≈0.40m 工程占位（2.80m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**中脉凹凸二面色层**（「中脉在叶面陷入，在叶背凸起」FRPS 直句
 *  ——叶面暗线 ×(0.90,0.93,0.90) 弱载波 0.07 / 叶背亮线 ×(1.12,1.10,1.00)
 *  弱载波 0.10 的二面反向差分）+ **平行密脉弱表达**（「侧脉两面扁平，纤细，
 *  密生而平行，每边达120条，直达叶缘」——@卡级 120 条/边 ≈1mm 间距亚像素
 *  不可辨 ⇒ **统计密度带弱载波** sin(lv·2π·Nv) Nv 16–24 逐节变奏 × 幅值
 *  0.03 × 自中脉向叶缘域门控〔直达叶缘读向〕——camellia 细锯齿档先例对位：
 *  密度带代表非逐脉复刻，记档〕）+ **叶缘反卷缘带**（「叶缘反卷」FRPS——
 *  缘带 lw 0.88–1.02 弱暗 ×0.94：pittosporum revolute 同位）。纯 ALU。 */
const NER_LEAF_VEIN = /* glsl */ `
float nerBack = 1.0 - float(gl_FrontFacing); // 二面罩（0 叶面 / 1 叶背——中脉凹凸二面消费）
float nerVMid = 1.0 - smoothstep(0.010, 0.040, nerLw); // 中脉带（lw 归一域）
float nerVNv = 16.0 + 8.0 * fract(nerLh * 5.71); // 平行密脉统计密度带（120 条/边亚像素——密度代表 Nv 16–24 逐节变奏；记档：逐脉不复刻）
float nerVPll = sin(nerLv * 6.28318 * nerVNv); // 平行密脉载波（沿叶长平行排列——自中脉向叶缘）
float nerVPar = nerVPll * (1.0 - nerVMid) * smoothstep(0.02, 0.12, nerLw) * (1.0 - smoothstep(0.92, 1.02, nerLw)) * smoothstep(0.06, 0.18, nerLv) * (1.0 - smoothstep(0.80, 0.94, nerLv)); // 密脉域门控（自中脉直达叶缘 + 叶长中段）
float nerVMar = smoothstep(0.88, 1.02, nerLw); // 叶缘反卷缘带（revolute——pittosporum 同位）
`;

/** High：合成（叶团乘子 + 中脉二面调制 + 密脉微载波 + 缘带暗 + 轮生轴带小枝绿细位） */
const NER_LEAF_MUL_HIGH = /* glsl */ `
vec3 nerMul = nerHue * nerLuma * (0.80 + 0.20 * nerShade) * (0.94 + 0.10 * nerClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
nerMul = mix(nerMul, nerMul * vec3(0.90, 0.93, 0.90), nerVMid * 0.07 * (1.0 - nerBack)); // 叶面中脉陷入暗线（弱载波——「中脉在叶面陷入」）
nerMul = mix(nerMul, nerMul * vec3(1.12, 1.10, 1.00), nerVMid * 0.10 * nerBack); // 叶背中脉凸起亮线（弱载波——「在叶背凸起」二面反向差分）
nerMul *= vec3(1.0 + nerVPar * 0.03); // 平行密脉微载波（两面扁平——无二面差，幅值 0.03 弱表达）
nerMul = mix(nerMul, nerMul * vec3(0.94), nerVMar); // 叶缘反卷缘带暗弱表达（rolled 缘带阴影读向）
nerMul = mix(nerMul, ${v3(twigLinear)}, nerAx * 0.50); // 轮生轴带小枝绿细位（着轴短枝读向——twig 锚单源）
diffuseColor.rgb *= nerMul;
`;

/** Mid/Low：合成（去叶团/脉/缘带——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  轴带细位保留〔轮生结构 = 中距剪影身份全档保留的色侧〕） */
const NER_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 nerMul = nerHue * nerLuma * (0.80 + 0.20 * nerShade); // Mid/Low：叶团乘子均值化消去
nerMul = mix(nerMul, ${v3(twigLinear)}, nerAx * 0.50); // 轮生轴带小枝绿细位（三档同源）
diffuseColor.rgb *= nerMul;
`;

/** 叶背浅绿 tint（三档共用，纯 ALU——「叶面深绿……叶背浅绿色」FRPS 直句：
 *  颜色二面〔裁定 4〕——背面 ×(1.12, 1.14, 1.03) 变浅〔**vs gardenia 下面
 *  较暗 ×(0.86,0.89,0.92) 直句反向差分**——浅绿向与山茶/syringa 同谱幅度
 *  独立取值；叶背洼点亚像素记档不建模〕+ 背面糙度 +0.07 见 roughnessmap
 *  注入） */
const NER_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.12, 1.14, 1.03), vec3(1.0), float(gl_FrontFacing)); // 叶背浅绿（paler——变浅 + 微绿移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建 + 卡心锚定；High/Mid/Low 同体——档差在 nerFlowerAlpha 变体） */
const NER_FLOWER_HEAD = /* glsl */ `
// nerium:flower —— 枝顶朵级漏斗花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔014.10R Step 2——gardenia 逐字复制〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float nerFVar; float nerFRdl; float nerFTint; float nerFThroat; float nerFCorona;
float nerFAlpha = nerFlowerAlpha(vUv, nerFSpread(vTreePos, vCardNrm), vLeafRand, nerFVar, nerFRdl, nerFTint, nerFThroat, nerFCorona);
diffuseColor.a = nerFAlpha;
nerCardAlpha = nerFAlpha; // 跨 include 域变量（透光消费——花域零透射，哑值消费亦无害）
`;

/** 花域色合成·High（**红粉双主四端点统计谱 → 长筒喉部 → 副花冠 5 尖齿环带**
 *  ——色锚常量 = NERIUM_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值〔profile
 *  上游〕；谱位三段 mix 链〔白稀 [0,0.02) → 黄稀 [0.10,0.14) → 粉主
 *  [0.26,0.62) → 红主 [0.92,1]——rosa 四端点先例三段链〕；**朵级开谢时相
 *  零承诺**〔裁定 2 连续盛花株级统计态——无蕾/末花时点键控〕；喉部/副花冠
 *  = throat 深端单源〔#93254f——弱表达位：喉罩 ×0.35 / 冠齿 ×0.55，可见性
 *  不承诺〕；蕊 5 内藏减法位 absence〔零药黄代码〕） */
const NER_FLOWER_COLOR = /* glsl */ `
// 红粉双主四端点统计谱（FRPS「深红色或粉红色」双主 + FOC "purplish red, pink, white, salmon, or yellow" 端点谱——白稀/黄稀入谱尾统计端；salmon = 红端近邻谱内变奏候选记档不立键〔黄→粉过渡带自然暖变奏承载〕）
vec3 nerFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerYellowLinear)}, smoothstep(0.02, 0.10, nerFVar)), mix(${v3(flowerPinkLinear)}, ${v3(flowerRedLinear)}, smoothstep(0.60, 0.90, nerFVar)), smoothstep(0.18, 0.30, nerFVar)); // 三段 mix 链（rosa 四端点先例——白稀谱尾 + 黄稀 + 粉主 + 红主双端 ≈93%）
nerFCol *= vec3(nerFTint); // 瓣谷微暗 + 瓣缘轻透亮（漏斗开展面——无时相键控）
nerFCol = mix(nerFCol, ${v3(throatLinear)}, nerFThroat * 0.35); // 长筒喉部深端罩（筒内面深读向——弱表达）
nerFCol = mix(nerFCol, ${v3(throatLinear)}, nerFCorona * 0.55); // 副花冠 5 尖齿环带（喉部弱表达位——throat 深端单源；可见性不承诺〔mume 亚像素纪律谱〕）
diffuseColor.rgb = nerFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：四端点谱位统计——红粉双主为远读花色身份
 *  主承载；cos5θ 场/喉部/副花冠近景子域随档去〔族判例〕） */
const NER_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 nerFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerYellowLinear)}, smoothstep(0.02, 0.10, nerFVar)), mix(${v3(flowerPinkLinear)}, ${v3(flowerRedLinear)}, smoothstep(0.60, 0.90, nerFVar)), smoothstep(0.18, 0.30, nerFVar)); // 四端点谱位统计（与 High 逐式——远读花色主承载）
diffuseColor.rgb = nerFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。**叶域 0.185 革质低透端**（值域链：camellia 0.18 厚革质低透
 *  < **本例 0.185** < syringa 0.192 革质-厚纸质——「革质」FOC/NC State 低透
 *  带独立值〔camellia 档邻位〕）+ 深绿透光色；花域**零透射**（红粉瓣致密
 *  ——syringa 花域同判域门控）。 */
const NER_TRANSLUCENCY_DEFAULT = /* glsl */ `
// nerium:canopy —— 背光透射（域门控 v < 3.0：轮生叶卡 0.185 革质低透端〔camellia 档邻位〕/ 花卡域零透射——红粉瓣致密差分）
#if NUM_DIR_LIGHTS > 0
  float nerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float nerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y < 3.0) {
    outgoingLight += vec3(0.45, 0.80, 0.32) * directionalLights[0].color * pow(nerBackF, 3.0) * nerTransVar * nerCardAlpha * 0.185;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译；canopy 单式取叶域 0.185——3c 转录源） */
const NER_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// nerium:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float nerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float nerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.45, 0.80, 0.32) * directionalLights[0].color * pow(nerBackF, 3.0) * nerTransVar * nerCardAlpha * 0.185;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia/syringa
 * 实现逐字复制**，观花族公共修消费第六资产）：three r0.186 原式
 * `smoothstep(alphaTest, alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、随
 * fwidth 上展——朵 @M14 ≈1.5–2px 物理亚像素时 2×2 quad 跨越整个 SDF 坡
 * （坡宽 0.03 卡内单位）⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 窗覆盖整个 α 值
 * 域，**朵内平区 α=1 的输出覆盖率被压到 0.16–0.26**——α_out 作为 MSAA 覆盖
 * 率（GL_SAMPLE_ALPHA_TO_COVERAGE）resolve 后花色被背景稀释 = 天空幽灵
 * （gardenia Step 2 读数同型）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定——冻结 v 契约**）：**对称窗 + 窗宽钳 1**
 * `smoothstep(0.5−0.5·w', 0.5+0.5·w', α)`，w' = min(w, 1.0)——数学性质：
 * ① 平区 α=1 ≥ 窗上端 0.5+0.5w'（w'≤1）⇒ 恒满覆盖（远距恢复）；② 边缘
 * α=0.5 恒窗中心 ⇒ 恒半覆盖（AA 判定中心 = 硬阈中心 = 影 pass 中心——
 * Color/Depth 裁切语义一致性反而改善）；③ AA 带屏宽 = 窗 α 宽/w = ≤1px（钳
 * 位只作用于 w>1 的远距亚像素花，AA 带变窄不可辨）。**叶域（vUv.y < 3.0）
 * 保持 r0.186 原式逐位**（叶卡大、平区 quad 占比高，侵蚀轻——域限定不伤叶
 * 卡 AA）。fwidth 在顶层均匀控制流求值（域路由用 mix/step 非 if——quad 导数
 * 语义安全，helper invocation 不被非均匀分支剔除）；`#else` 硬阈分支 = 原版
 * 逐位（非 MSAA 目标回退语义不变——硬阈下平区 α=1 本就存活）。
 *
 * 注入方式：**applyTreeFadeDither 之后的第三层 hook 包装**（工厂第一层 →
 * fade 第二层 → 补偿第三层）——fade 注入锚 `#include <alphatest_fragment>`
 * 行 append-only（include 行保留），本层随后执行将该 include 行替换为本块
 * （fade discardBody 自然落位本块之后顶层，两门 AND 语义保持；若补偿先行
 * 替换则 fade 的 appendOnce 锚缺失即抛——顺序是结构性的）；块内 `#else`
 * 硬阈分支与原 chunk 逐句一致。**default 三档专属**（foliage 花域分支不编
 * 译、vUv.y 恒 < 3.0——注入 = 恒选原式的死码 + 无谓程序分叉，不注入；bark
 * 无 alphaTest；深度材质走 `#else` 硬阈——WebGLShadowMap 不向 depth
 * material 传播 alphaToCoverage，影 pass 无 fwidth 平滑无侵蚀零改动）。
 * 缓存键追加 `+fat`（flower alphaTest——配方变即键变纪律）。
 */
const NER_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float nerFwRaw = fwidth(diffuseColor.a);
    float nerFwAA = min(nerFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + nerFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * nerFwAA, alphaTest + 0.5 * nerFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const NER_ALPHATEST_COMP_KEY = '+fat';

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第十二例的工程
 *  处理：**皮孔 Unknown 记档不建模**〔志书无句——absence 测试锁〕；嫩枝稜/
 *  微毛亚像素记档不建模〔形态轴 Verified——rosa 皮刺/托叶亚像素否决判例法〕；
 *  零纵裂/剥落/毛被纹理；Low 保留面的唯一采样） */
const NER_BARK_TONE = /* glsl */ `
float nerTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(87.3, 49.9)); // 平滑低纹理微变 ±4%（皮不立号第十二例——零皮孔色层〔Unknown 记档〕零纵裂零剥落零稜毛）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第十二消费者·**第十二式弱
 *  色差端**：老枝灰绿 ↔ 嫩枝绿灰——「枝条灰绿色」FRPS 直句 + 照片 pale-grey
 *  stems 佐证 ↔ 嫩端色志书未明写绿灰工程档；**两段弱色差无中段**〔色差弱
 *  于 rosa 三段谱属两段弱式记档——裁定 7〕。冻结编码：皮管 v∈[6,7)，
 *  v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值 6.42/6.58
 *  中带过渡〔中点 6.5〕） */
const NER_BARK_AGE = /* glsl */ `
float nerTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老枝灰绿 ↔ v∈[6.5,6.97] 嫩枝绿灰；3a 冻结编码 ageNorm）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 基部弱暗化） */
const NER_BARK_MUL = /* glsl */ `
vec3 nerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nerTwigG); // 枝龄色分置（老枝灰绿 → 嫩枝绿灰——两段第十二式弱色差端）
nerBarkMul *= vec3(0.96 + 0.08 * nerTone); // 平滑低纹理微变 ±4%
nerBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.20, 1.05, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.20–1.05m 带——2.80m 锚等比，低调弱档）
diffuseColor.rgb *= nerBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄两段色分置） */
const NER_BARK_MUL_MID = /* glsl */ `
vec3 nerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nerTwigG);
nerBarkMul *= vec3(0.96 + 0.08 * nerTone);
diffuseColor.rgb *= nerBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘绿灰嫩梢 vs 灰绿老干」；色调均值化，零噪声采样） */
const NER_BARK_MUL_LOW = /* glsl */ `
vec3 nerBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nerTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= nerBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（轮生窄披针叶卡 + 枝顶朵级漏斗花卡双域 v 路由——**对列卡语言轮生
 * 改写〔叶序三态族内首次集齐〕+ 朵级真比例第六例·漏斗长筒 + 副花冠**）。
 * preset 双路由（冻结接口·gardenia 型方向）：缺省/'default'/未知 id =
 * default **盛花身份卡**（连续盛花「花期几乎全年，夏秋为最盛」株级统计态
 * ——**双域全配方**：v∈[3.0,5.95] 朵级漏斗花卡〔朵位卡心锚定 + 5 裂
 * cos5θ + 漏斗中谷 + 长筒喉部 + 副花冠 5 尖齿环带 + 四端点统计谱〕+
 * v∈[0,2.97] 轮生叶卡〔与 foliage 逐字同源——叶色两卡同源〕）；'foliage'
 * = 纯叶无花态（**叶域 only——花域分支不编译 = 材质键控兜底**；花路由结构
 * 性关闭由几何保证）。level 分档（缺省 'high'）：Mid = 花域 SIMPLE（盘级
 * alpha 同源 + 谱位统计）+ 去叶团/脉/缘带（**透射 High/Mid 保留**——逆光
 * 革质绿丛中距读向）；Low = 花域 SIMPLE + 去透射，片元零噪声。**叶 SDF
 * 单变体三档同体**（全缘零齿 ⇒ 无 alpha 档差位——档差全在色层）。风动三
 * 档两卡同源不动（档间/卡间风相位一致 = 身份一致；快颤两档经 uv.y 域 3.0
 * 阈值卡种路由——花卡高频低幅纸质漏斗单朵档）。
 * 底参：default 基色 NERIUM_FLOWER_RED_COLOR 深红（default 主读向「花红色」
 * 池句红主锚——记账位，GLSL 域内四端点谱绝对赋值）/ foliage
 * NERIUM_LEAF_CARD_COLOR 深绿 / m 0 / r **0.45 革质光亮端**（"leathery"
 * FOC + broadleaf evergreen NC State——革质光亮带 0.44–0.48 中下沿，
 * camellia 0.44 邻位独立值；花域 0.70 花瓣微泽经 roughnessmap 注入域覆写）/
 * DoubleSide（卡面双面可见——**叶背浅绿 presence**：背面 tint + 背面糙度
 * +0.07）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位
 * （GLSL 域内绝对赋值）。
 */
export function createNeriumCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: NeriumMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? NERIUM_FLOWER_RED_COLOR : NERIUM_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.45, // 革质光亮端（"leathery"——革质光亮带 0.44–0.48 中下沿；花域 0.70 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const flowerAlpha = level === 'high' ? NER_FLOWER_ALPHA : NER_FLOWER_ALPHA_SIMPLE; // 朵级漏斗 5 裂场/喉部/副花冠只在近景 High
  const flowerColor = level === 'high' ? NER_FLOWER_COLOR : NER_FLOWER_COLOR_SIMPLE; // 谱位统计 Mid/Low（远读花色主承载）
  const leafBody = level === 'high'
    ? NER_LEAF_HEAD + NER_LEAF_VAR + NER_LEAF_CLUMP + NER_LEAF_SHADE + NER_LEAF_VEIN + NER_LEAF_MUL_HIGH + NER_LEAF_BACK
    : NER_LEAF_HEAD + NER_LEAF_VAR + NER_LEAF_SHADE + NER_LEAF_MUL_SIMPLE + NER_LEAF_BACK; // Mid/Low 同体（档差在色层；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float nerCardAlpha = 1.0; float nerClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// nerium:canopy —— 双域 v 路由（朵级漏斗花卡域 v∈[3.0,5.95] + 轮生叶卡域 v∈[0,2.97]——冻结 v 契约消费；连续盛花常绿花叶同放满冠相；两卡种 uv 契约分立：叶卡 u = 卡内空间坐标〔014.1 修复轮族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建〔花木族契约〕）
${domainVars}if (vUv.y >= 3.0) {
${NER_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// nerium:canopy:foliage —— 叶域 only（纯叶无花态——花路由结构性关闭由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.07 叶背浅绿端的背面糙度）全档保留——直句承重不随档去
  const leafRoughHigh = 'clamp(0.45 + (nerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.45 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0)';
  const roughness = isDefault
    ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.70; // 花瓣微泽（漏斗薄瓣微泽档——syringa/viburnum 花卡同值沿用）
} else {
  roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.07（叶背浅绿端——叶面光亮叶背哑）
}`
    : `roughnessFactor = ${level === 'high' ? leafRoughHigh : leafRoughSimple}; // 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? NER_TRANSLUCENCY_DEFAULT : NER_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${NER_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NER_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建/皮基部暗化消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${NER_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${NER_LEAF_SDF}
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
  material.customProgramCacheKey = () => `nerium:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade
    // append-only 先行保留 include 行，本层随后替换为 NER_ALPHATEST_FLOWER_COMP；
    // 见该块头注的顺序论证与域限定。default 三档全注入（Mid/Low 花域 SIMPLE 同
    // 0.03 坡宽同侵蚀——gardenia/syringa 同判）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // nerium:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        NER_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${NER_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第十二例维持**（裁定 7——多干密丛叶幕密
 * 生皮面近距可见度低身份条件不变：「平滑低纹理 + 色分置」工程处理；**皮孔
 * Unknown 记档不建模**〔志书无句——absence 测试锁〕；嫩枝稜/微毛亚像素记档
 * 不建模〔rosa 亚像素否决判例法〕）。**枝龄 v 域两段门控色分置（euonymus
 * 首例法第十二消费者·第十二式弱色差端）**：v∈[6.0,6.5) 老枝灰绿 ↔
 * v∈[6.5,6.97] 嫩枝绿灰（「枝条灰绿色」FRPS + 嫩端绿灰工程档；**两段弱色
 * 差无中段**〔色差弱于 rosa 三段谱——裁定 7 两段弱式记档〕；3a 枝龄映射
 * v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部弱暗化（High 低调弱档——
 * 2.80m 锚等比带 0.20–1.05m）。苔藓/地衣不做。level 分档（缺省 'high'）：
 * Mid 去基部暗化（两段分置保留——中距身份）；Low 色调均值化 + 两段分置保留
 * （远距剪影项），零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0
 * 快颤层天然不作用）。**枝干不随 preset（两卡同渲枝干——几何级分源归 3a，
 * 皮面跨卡恒等）**；无 roughness 注入（光滑端由底参承载）。底参：oldStem
 * 灰绿（记账位——GLSL 域内两段分置绝对赋色；profile 单源）/ m 0 / r
 * **0.64 光滑端**（圆柱细干光滑浅纹——gardenia 0.63 / syringa 0.64 邻位带
 * 同值）/ FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createNeriumBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: NERIUM_OLD_STEM_COLOR, // 老枝灰绿（记账位——GLSL 两段分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.64, // 光滑端（圆柱细干光滑浅纹档——gardenia 0.63 / syringa 0.64 邻位带同值）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? NER_BARK_AGE + NER_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? NER_BARK_TONE + NER_BARK_AGE + NER_BARK_MUL_MID
      : NER_BARK_TONE + NER_BARK_AGE + NER_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NER_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${NER_WIND}`,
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
  material.customProgramCacheKey = () => `nerium:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：nerDepthAlpha 三路域路由
 * （**v < 3.0 轮生叶卡 SDF〔单变体三档同体——全缘零齿 ⇒ 无 alpha 档差〕/
 * v∈[3.0, 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫，
 * **花卡域 abs 判零**〔014.10R Step 2：花卡 rand = s_c signed 实数——负锚卡
 * 不误判实心，gardenia 同款〕）+ alphaTest 0.5。**深度片元不挂噪声库**——
 * SDF 字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——
 * 保护性约束）。花域横向坐标重建与表面同式同名（vTreePos = position〔depth
 * 无风动〕/ vCardNrm = 原始 normal——Color/Depth 裁切语义一致）。皮组守卫：
 * rand ≡ 0 → step(0.0001) mix 实心 + v≥6.0 域守卫（platanus 恒等 attribute
 * 实心守卫先例）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下花
 * 域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款；Low
 * default 花面壳卡同源消费——3a 花身份 Low 保留判例）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide
 * 覆写为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createNeriumCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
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
${NER_LEAF_SDF}
${NER_FLOWER_SITE}
${NER_FLOWER_ALPHA_SIMPLE}
${NER_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = nerDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 轮生叶卡 SDF / v∈[3,6) 花卡 SIMPLE（abs 守卫——s_c signed）/ v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `nerium:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface NeriumMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildNeriumMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 syringa/gardenia 对应函数同构（冻结接口）：canopy
 * 随 preset 双路由（default/foliage——default = 盛花双域全配方 / foliage =
 * 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝
 * 干不随卡——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉
 * （两卡共享深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部
 * new（D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；
 * level 缺省 'high'。
 */
export function buildNeriumMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): NeriumMaterialsBundle {
  return {
    bark: createNeriumBarkMaterial(level),
    canopy: createNeriumCanopyMaterial(level, preset),
    canopyDepth: createNeriumCanopyDepthMaterial(level),
  };
}
