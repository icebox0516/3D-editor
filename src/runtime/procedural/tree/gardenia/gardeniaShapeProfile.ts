/**
 * runtime/procedural/tree/gardenia/gardeniaShapeProfile —— 栀子 shapeProfile
 * 数值面（T014.10 Step 2，灌木家族契约**第十实例化 = 定稿后第八纯消费成员**
 * ——契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；
 * 本文件**零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51
 * 声明属性：槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3–014.9
 * 纯消费七例后 **本例 = 稳定性第九轮验证续证**）；若现字段缺口即停手报主代理
 * 走 D31.2，不静默改契约。**本例结论：零缺口**——多干丛发射 4 级链（rosa/
 * hibiscus/rhododendron/camellia/cercis 同构）+ **对列卡**（euonymus 首例 +
 * viburnum 第二例后**第三消费者**——对生叶序 FRPS/FOC/NC State 三源）+
 * **枝顶单生朵级花卡**（挂点第六式：「枝顶×单朵×短梗」三轴新位点——顶位
 * 语言自杜鹃顶生簇 + 疏花大朵人口自山茶 {1,2} 二值的恒 1 端；组合内参数位
 * 新位点，不碰契约）+ 白→乳黄转色**花卡人口层时序场**（pittosporum 转色
 * age 场机制自统计团簇卡移植到朵级卡——白主谱限幅 + 乳黄端少数）+ 枝龄
 * v 域门控**两段谱第十式**（嫩绿端 ↔ 老灰-灰白端——FOC 双端直证）全为
 * 契约内参数位。**灌木族第十成员**（族内**观花子域第六例**〔轻轨常轨第四例〕
 * + **茜草科 Rubiaceae 灌木首例**〔第十科〕+ **观花子域白花首例** + **初夏
 * 花轴首例**〔花期 5–7 月主窗——第六式〕+ **观花侧白→黄转色首例** + **M8
 * 小灌木档观花第三例**〔rosa/杜鹃后〕+ 卡序 default 盛花 ∥ foliage 惯例
 * 第六例）。
 *
 * 职责：栀子 *Gardenia jasminoides* Ellis（茜草科栀子属——常绿灌木）枝干 /
 * 包络 / 叶簇与枝顶花位参数的**数值面**。全部数值依据
 * docs/research/gardenia-reference.md（**Spec Version 1.0**，2026-10-15
 * 落盘——开工校验一致）栀子自己的现实事实重定；逐字段三标注之一 +
 * Evidence Status 同族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.10 任务书待裁决位，2026-10-15——执行
 *    依据不再复议）──
 *   花建账 = 枝顶单生朵级真比例花卡（裁定 1：三判据全过——FRPS「花大而
 *   美丽、芳香，广植于庭园供观赏」池直句原位核验 + NC State "Fragrant,
 *   Good Cut, Showy" 三字段 / 初夏 5–7 月身份季主窗〔FRPS 3–7 ＝ FOC
 *   Mar-Jul 逐字同〕/ 观花白花首例 + 转色谱位 + 高脚碟花型谱系新语言）；
 *   **花径 5–8cm ⊂ 卡宽单源（3a 导出）近 1:1**（朵级真比例第五例中位：
 *   rosa 4–5 / 杜鹃 3.5–6 / hibiscus 5.2–5.9 / 山茶 6–10 带内中位——NC
 *   State 2–3 in 直句 5–7.6 + 构件展开推导 4–8 叠合〔疑点 1 定档〕，非
 *   cercis 式统计卡）；**簇式 = 枝顶单生·朵人恒 1·株级疏布**（hab1 同开
 *   2 + 数蕾 = 单生逐朵开放的株级统计态——非簇状花序轴）；**转色判时序
 *   场**（白主谱限幅 + 乳黄端少数——pittosporum「朵 hash 限幅 + 新花白端
 *   富集」age 场机制移植，载体从团簇统计卡改为花卡人口层；不走单卡瓣内
 *   梯度——朵内转色无照片承重）；芳香记档不建模（非视觉身份轴——Spec
 *   :21）；**挂点第六式**（裁定 3：「通常单朵生于枝顶，花梗长3-5毫米」FRPS
 *   ＝ "Flower solitary, terminal; peduncle 1-10 mm" FOC 双志书逐字——
 *   枝顶×单朵×短梗三轴组合 vs 既有五式每式至少一轴不合）；**外冠壳路由门
 *   FLOWER_SHELL_Q（q≥0.72）消费沿承**（门语义消费、不新建门、不重估阈值
 *   ——杜鹃首例 + 山茶第二例后第三例；常绿密圆冠叶幕 + 冠内枝顶挂点动因
 *   域命中）；**卡序 = default 盛花 ∥ foliage 纯叶**（裁定 2：惯例第六例
 *   ——常绿花叶同放，无 cercis 式裸枝相位减载；Low 档花面壳卡保留 ⇒ 双卡
 *   几何互异〔观花资产花色无叶色承载位 ⇒ 壳卡唯一远读承载——hibiscus/
 *   rosa 双先例，第三例〕）；**对列卡第三例**（裁定 4：对生挂点律同族
 *   同类成立〔FRPS「叶对生…少为3枚轮生」＝ FOC "opposite or rarely
 *   ternate" ＝ NC State Opposite/Whorled 三源 + lf1/fl2/fr2 三帧——
 *   kaizuka 判据路径：euonymus 首例 + viburnum 第二例链〕+ 差分位 = 椭圆-
 *   长圆形全缘轮廓〔全缘零齿载波——NC State Entire 字段 + 照片 Q2 两帧，
 *   志书种句无明写记档：pittosporum 锁谱续〕+ 渐尖/骤尖先端 + 革质二面性
 *   （上面亮绿光泽/下面较暗）+ **K 按叶幅负调**〔5–12cm 中大卡档——euonymus
 *   K12 小叶 ↔ viburnum K8 大叶带内取 9〕）；工程主域 5–12 × 2–5cm（25cm
 *   巨叶端域外记档——疑点 5）；托叶身份记档、建模零承诺（4–13mm 亚像素
 *   ——rosa 托叶先例）；果不建模第十一例（裁定 5：三判据否决——中国主
 *   语境无观果句〔FRPS 果句全为用途语义〕+ 熟果秋冬远期相不入 default +
 *   无族内独有观果语义；NC State "Fruit Showy" US 域外读向分歧记档不承重
 *   ）；皮不立号 + 枝龄两段门控第十式（裁定 6：嫩枝绿端〔当年生绿 + 芽
 *   树脂质〕↔ 老枝灰-灰白端——v 域门控架构沿承 euonymus 式；嫩枝短毛
 *   亚像素不建模）；常绿无 winter 卡（裁定 7——族内第六次记档：季相卡位
 *   归族门/Style 线）；体量 = 8 槽 ⊆ [0.6, 2.0]m 工程主窗 + M8 机位档
 *   （裁定 8：rosa M8 观花首例 1–2m 同窗对位——hibiscus 2.4–4 / 山茶
 *   1.5–4 M14 中大窗不重叠；w/h ≈1 预期族带 [0.74, 1.22] 带内）；花色
 *   白主谱 + 观花覆盖读数白花口径（裁定 9：纯白主锚 + 乳黄转色端入谱内
 *   限幅变奏——人口层时序场定档联动；重瓣白蟾 var. fortuneana / 斑叶 /
 *   矮生栽培群 + 山栀/水栀商品两型全部域外记档——presets 主锚原种单瓣
 *   6 裂；读数方案 = default ∥ foliage 双帧白轴差分 + 高亮低饱双阈信号窗
 *   + 行带剖面分离护栏——Step 4 前定档后执行）；契约零改动纯消费第八例
 *   （裁定 10——本文件执行，零 D31.2；无 autumn 卡 ⇒ presetSplitsGeometry
 *   新人口不触发）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 纯叶——「同槽同消费
 *    次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 014.1 双包络 /
 *    014.2–014.9 双卡分源同法第九例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位 / 花位候选生成**全程不读 preset**——两卡
 *      源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；**皮面跨卡
 *      恒等 3180**——bark 不读 preset 的结构性保证）；② 每簇位卡候选 K =
 *      clusterLeavesL3/L4 = 9（结构计数类：槽间恒等**且卡源间恒等**——K 不
 *      进卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段），每候选
 *      固定消费 8 次 + 通透 roll 每候选无条件 1 次（3a 口径沿族先例）；
 *      **枝顶花位派生零 rng**（朵人恒 1——山茶 {1,2} 二值分布的恒 1 端：
 *      花位 = L4 顶位簇〔isTip——杜鹃顶位语言〕入门〔q ≥ 0.72 外冠壳路由
 *      门，门语义消费〕候选**末 1 位**（j = K−1 = 8——posHash 零 rng）；
 *      **K = 9 奇数**：Mid 掩码 j%2<1 下 j = K−1 = 8 恒入选 = 花身份 Mid
 *      延续的结构位〔nandina K3 / hibiscus K9 / rosa K7 / rhododendron K9
 *      同判例第五例〕；**K = 9 = 4 对生对叶列（j0–7）+ 顶位 1 花位（j8）**
 *      ——对生叶序 + 枝顶单生的结构读向〔j8 在 foliage 卡 = 顶位单叶，
 *      对生对组织 3a 零 rng 确定性实现〕）；③ preset 差异全部落在「消费后
 *      映射」——烘焙阶段卡内容路由（零新增 rng）：default = 入门 L4 顶位
 *      簇候选**末 1 位** → 枝顶单生朵级花卡（v∈[3.0,5.95] 花域）；其余
 *      候选全部对列革质叶卡（**盛花叶共存可辨**——hab1/hab2 深绿叶幕 +
 *      花位枝端外层，伴生叶零减载）；foliage = 恒全对列革质叶卡（花路由
 *      结构性关闭）⇒ 同槽两卡源 rng 消费次数逐位恒等；对账不变量：
 *      foliage.leafCards = default.leafCards + default.flowerCards（同存活
 *      集 + 路由零 rng 的守恒；**1:1 置换守恒**——花卡/叶卡同位点置换，
 *      High/Mid 总面与卡无关〔rosa/rhododendron/camellia 同判〕；Low 档
 *      花面壳卡保留 ⇒ 双卡几何互异〔观花资产花色无叶色承载位——hibiscus/
 *      rosa 双先例第三例〕）。**包络恒 natural**（两卡均 envelopeType=
 *      'natural'——花相类 preset 经卡内容分源不改包络，消费实证第八例；
 *      无 clipped 卡〔消费形制 = 江南庭园/野生自然密圆冠——绿篱修剪态归
 *      散布线〕）；shearedSurface 两态零占位（专路不实现）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/gardeniaShape
 *    Slots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行一致性
 *    + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 6 干（NC State "Dense, Mounding, Multi-stemmed" + hab1/hab2
 *   多干双问——干数绝对档志书零句 Unknown → **工程定档 6**〔密圆冠多干
 *   读向 + 预算位；rhododendron/camellia/hibiscus 6 干同档先例〕）→ 枝级
 *   展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔各含末位 1.0 延伸
 *   延续枝〕——4 级链族默认；M8 档无需山茶式首过渡冠中加密〔014.8 R2 教训
 *   在 M14 2.5m 干中段空带——本例锚 1.3m 干段短，euonymus M8 同构双挂点
 *   落带先例〕）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 对列革质叶卡
 *   ——真叶 5–12cm 对生叶列节距 × 卡长 ⇒ 数节/卡长，每簇 9 候选 = 对生
 *   叶列节位合并的质量单元〔4 对生对 + 顶位 1 花位/顶位单叶〕；**K = 9
 *   奇数保花位 Mid 掩码延续的结构位**）；花位人口 = 入门 L4 顶位簇 × 1 朵
 *   （朵人恒 1——株级疏布：L4 96 枝 × 顶位 1 簇 × q≥0.72 门 × 存活 →
 *   数十朵档〔hab1 同开 2 + 数蕾的株级统计态——3a 探针回填〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×5×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *   L3 48×3×2×2 + L4 96×3×2×2 = **3180**；
 *   High 总面结构性上限 = 皮 3180 + 卡候选 3888×2 = **10956 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *
 * ── LOD 候选带与预算带第十数据点预记（lod-spec §5.2 灌木行——High ≤
 *    20000 / Mid 2500–5000 / Low 800–1600；实测锁定归 3a 探针回填）──
 *   先验起点 = 基线 rhododendron 行带（**同构型同拓扑**——M8 多干密丛 +
 *    朵级花卡 + 4 级链 6 干 / 簇位 432 / K9 / 皮面 3180 逐位同：其实测
 *   High 6476–8698 / Mid 2688–3946 / Low 1216–1394 全落带〔基线
 *   rhododendron 行 + note-rhododendron-budget〕）；本例差异 = 花卡宽
 *   0.05–0.08（花径 5–8cm vs 杜鹃 3.5–6——同质量单元级）+ 花人口 {1}/
 *   顶位簇（vs 杜鹃 {2..6}——**株级疏布** vs 满丛花海）+ 对列卡宽 0.04–
 *   0.08（vs 杜鹃互生 0.03–0.05——中卡档偏大一档）——预期落带（密丛带）
 *   ；越带报回主代理不自行调带。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第十成员：从族工程基线
 *    shrub-engineering-baseline.json 族带起步〔密生带成员策略 band/band +
 *    同构型 rhododendron 行带直接承接〕+ 簇尺度换算纪律 precedents/
 *    shrub.md）──
 *   密度基调 = **常绿密圆冠密丛**（NC State "Dense, Mounding, Rounded" +
 *   hab1/hab2 密圆冠-丘状双问）→ canopyDensity **0.92**（密生带中位：
 *   euonymus/hibiscus/rosa/rhododendron/camellia 同带；疏密差异归槽 6/7
 *   显式覆写 0.80/0.95）；cardKeepRatio **0.90**（族先例带）；clusterMin
 *   Separation **0.12**（簇尺度换算纪律：簇 nominal 半径 0.055–0.085 ≈
 *   euonymus 有效档同带的换算档〔euonymus/rhododendron/camellia 0.12
 *   同值——中卡档直接承接〕）；channelRadius **0.055**（多干 Ø ~1–2cm
 *   干径〔1.3m 档工程比例〕+ 中卡半宽 0.02–0.04 的折衷——euonymus M8
 *   同档同值）+ channelLengthRatio 0.30（下段保护——密生中位）。对列
 *   革质叶卡尺度 = 真叶**幅宽 2–5cm × ≈2 家族单叶映射**（对生对组织
 *   合并——euonymus 对列卡首例口径；卡 = 叶量质量抽象非等比复刻）→
 *   **卡宽 0.04–0.08**（中大卡档：euonymus 0.04–0.06 小卡 ↔ viburnum
 *   0.09–0.16 大卡之间——幅宽 5cm 上端大幅宽配对稀有压缩主段）+ **长宽比
 *   1.9–2.6**（真叶 5–12 ÷ 2–5cm 独立域的配对推断带中段——长圆状披针/
 *   倒卵状长圆/椭圆纵长主形〔FRPS 多形域 + NC State 园艺典型 11.4×5 ≈
 *   2.3 中值〕；卡长 0.076–0.208 ≈ 2× 真叶长 0.05–0.12 的质量单元口径
 *   〔euonymus/viburnum 对列卡同构〕）；卡内椭圆-长圆形全缘轮廓 + 渐尖/
 *   骤尖先端 + 上面亮绿光泽/下面较暗二面性 + 革质高光归 3b SDF 内部——
 *   契约「真叶微观细节由 SDF 内部承载不进本域」。实测偏差 3a 探针回调
 *   记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——「Dense, Mounding, Multi-stemmed」+
 *   多干照片双问 Verified → **工程定档 6**〔密圆冠多干读向 + 预算位，
 *   rhododendron/camellia 同档先例〕）；分枝角绝对值（全源零句——「数干
 *   自基部直立微拱、圆冠-丘状」hab1/hab2 双问 Verified → 工程定档
 *   stemLean 8–15° 密圆冠谱〔rosa 5–13 直立圆整 ↔ rhododendron 7–14 开张
 *   ↔ camellia 9–16 密圆冠 M14 之间的 M8 档；探针回调〕）；盛花被覆率
 *   数值（无权威直句——hab1 低同开单帧 Verified → 观花表达密度走株级疏布
 *   人口档 + 远读 crownBlossom 承载〔疑点 2〕）；白/乳黄人口配比（转色
 *   时序场无频谱 → 工程限幅分布——白主谱限幅 + 乳黄端少数〔裁定 1 人口层
 *   语义，3b aLeafRand 统计谱消费〕）；嫩绿/老灰端具体色值（定性三源
 *   Verified 无 hex → 工程端记档）；皮孔纹理（无记载 Unknown 不阻塞）。
 *   不建模：果（裁定 5 三判据否决第十一例——浆果黄红有棱宿存萼长 1.5–
 *   7cm 有识别度但中国主语境无观果句〔FRPS 果句全为用途语义〕+ 熟果秋冬
 *   远期相不入 default + 族内无先例；NC State "Fruit Showy" 域外读向记档
 *   ）；重瓣白蟾 var. fortuneana / 斑叶 / 矮生栽培群卡（裁定 1/9——域外
 *   记档，presets 主锚原种单瓣 6 裂）；山栀/水栀商品两型（非正式分类单位
 *   ——presets 不入）；winter 卡（裁定 7——常绿记档族内第六次，季相卡位
 *   归族门/Style 线）；芳香/夜开（非视觉身份轴——FOC 属句记档不建模）；
 *   朵级开谢时相（盛花统计态零承诺，裁定 2）；绿篱修剪态（clipped 消费
 *   语义归散布线）；托叶（4–13mm 亚像素——身份记档建模零承诺，rosa 托叶
 *   先例）；嫩枝短毛/芽树脂质（亚像素微纹理——皮刺/托叶亚像素否决判例法
 *   同判）；柱头/冠管/裂片细构（高脚碟 salverform + 6 裂旋转 convolute +
 *   黄柱头微露归 3b 朵级 SDF 内部——几何只给卡位与 u 契约）。
 *
 * 边界：栀子资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_shrub_gardenia.asset，
 *      收尾 Step 交付）；**三域卡组 v 域（对列叶卡 [0,2.97] ∥ 花卡
 *      [3.0,5.95] ∥ 皮 [6.0,6.97]——阈值 3.0/6.0 沿族规范）与花卡宽单源
 *      GARDENIA_FLOWER_CARD_W_MID（真比例 5–8cm 档）由 3a 几何导出、参数面
 *      不越界**；M8 主机位档（族内第七档回归链续位、观花第三例——rosa/
 *      杜鹃后；VIEW_TARGET_Y ≈ 0.65 丛心中点）归 3c；白花远读 crownBlossom
 *      冠色行承载（白花键登账——键级计数现值对账留执行会话 Step 1，本步
 *      read-set 纪律不读 registry）；比率字段以 heightDomain 涌现树高为基
 *      ；角度字段以度存、弧度算（childPlan.phaseStep 弧度口径）；颜色字段
 *      为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.10 待裁决位 2——**卡序惯例第六例**：default = 盛花
 *  身份卡（初夏 5–7 月身份季——常绿花叶同放满冠相，hab1/hab2 深绿叶幕 +
 *  花位枝端外层，观花资产 default 即身份卡〔散布链恒 default〕）∥ foliage
 *  = 纯叶无花态（T024 'foliage' id 域消费者——hibiscus/rosa/rhododendron/
 *  camellia 后第五例）；命名沿 yedoensis/…/cercis presetSplitsGeometry 先例。
 *  无 clipped 卡、无变体卡、无 autumn 卡（裁定 6/9/7）。 */
export type GardeniaCardPresetId = 'default' | 'foliage';

/** 对生二列方位步进（π = 180°——栀子「叶对生」FRPS 种句 [3] ＝ FOC
 *  "opposite or rarely ternate" [1] ＝ NC State Opposite/Whorled [4] 三源
 *  （茜草科属征——托叶鞘/对生叶）+ lf1/fl2/fr2 照片三帧对生十字交互读向
 *  [5]；**族内对生第三成员**（euonymus 首例 → viburnum 第二例 → 本例——
 *  kaizuka 判据路径第三消费者：挂点律同族同类成立 + 形差分超参数位改写）。
 *  3a 确定性消费零 rng；簇内卡候选方位语言（对生对组织——decussate 十字
 *  交互对生成对）同律归 3a。 */
const OPPOSITE_PHASE_STEP = Math.PI;

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的
 * 结构性保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒
 * natural**：花相卡经卡内容分源不改包络（花卡人口增删〔default〕与叶冠
 * 〔两卡同绿〕挂同一常绿密圆冠多干发射骨架——包络参考系 = 槽 profile 的
 * envelope* 字段组不变）；shearedSurface 两态零占位（专路不实现——契约
 * doc 泛化句消费实证第八例）。
 */
export const GARDENIA_CARD_PRESETS: Record<GardeniaCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 盛花身份卡（卡序惯例第六例）；枝顶单生朵级花卡人口 = 入门
   *  L4 顶位簇（q ≥ 0.72 外冠壳路由门）候选末 1 位路由（朵人恒 1 posHash
   *  零 rng），3a；白主谱 + 乳黄转色端人口层时序场 + 黄柱头归 3b 键控——
   *  色锚 GARDENIA_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 纯叶无花态（T024 'foliage' id 域——非盛花读向的绿叶冠；花
   *  路由结构性关闭〔恒全对列革质叶卡〕）。包络与 default 逐字段相同（卡
   *  内容分源——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**江南庭园/林缘中龄常绿密圆冠多干丛盛花
 * 个体**——树高锚 **1.3m**（体量工程主窗 [0.6, 2.0]m〔双志书 0.3–3m × NC
 *  State 园艺典型 1.2–2.4m × 照片公园/野生株 1–2.5m 读向交集——裁定 8〕
 *  中位段）、**多干密圆冠包络**（Dense, Mounding, Multi-stemmed, Rounded
 *  + hab1/hab2 数干自基部直立微拱、圆冠-丘状——干数工程定档 6；w/h
 *  **1.02** ⊂ 本资产裁定谱 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]〔NC
 *  State 高幅同带 ≈1 + 照片近等-微高——密圆冠 ~1:1 主锚〕）、密丛 0.92、
 *  **对列革质中大卡**（π 对生二列步进 + K9 十字交互对生成对——全枝散生
 *  中段挂点）+ **枝顶单生朵级花卡**（入门 L4 顶位簇 朵人恒 1 外向微仰）。
 *  结构计数类（basalStemCount / stems·levels radial·segs / childPlan /
 *  簇位数 / K / stemRank 数组长度）与叶身份类（对列卡尺寸 / 长宽比域 /
 *  枝干色组）全槽恒等；槽差异全部落连续形态参数。
 */
export const GARDENIA_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **1.3m**（体量工程主窗 [0.6, 2.0]
   *  〔裁定 8——双志书 0.3–3m 与 NC State 1.2–2.4m 园艺典型的交集工程窗，
   *  与 rosa 1–2m 同窗 M8 观花对位〕中位段；全槽域 ⊆ [0.6, 2.0]）。**同源
   *  风动树高锚**：3b 材质摆幅归一直读本域涌现值（M8 档体量摆幅档归 3b）。
   *  【体量域机制 = 家族共性候选；域锚 = 栀子特有（体量主窗中位段工程映射
   *  ——Verified 带内，Spec §2 [1][3][4][5]）】 */
  heightDomain: [1.23, 0.14],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——"Dense, Mounding,
   *  Multi-stemmed" NC State [4] + hab1/hab2 数干自基部双问 [5] 定性
   *  Verified）→ **工程定档 6**（密圆冠多干读向 + 密丛预算位〔6 干 ×
   *  childPlan 2/2/2/2 → 簇位 432 × K9 → 结构性上限 10956 ≤ 20000，模块
   *  头〕；rhododendron/camellia/hibiscus 6 干同档先例）。【结构计数类：
   *  槽间恒等】；【干数机制 = 家族共性候选；值 = 工程设定（Unknown 绝对档
   *  工程定档——带内取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干自基盘贴地发射（Mounding 丘状基）→ 基盘散布
   *  半径 ≈ 树高 5%（1.3m 档 ≈ 6.5cm——6 干自紧凑基盘发射的密丛基读向；
   *  族带 0.045–0.06 中位）。【机制 = 家族共性候选；值 = 栀子特有（定性
   *  Verified hab1/hab2 工程映射）】 */
  basalOriginRadius: 0.05,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = 「数干自基部直立、微拱 + 圆冠-丘状」hab1/hab2 双问 Verified →
   *  **密圆冠谱**工程定档 **8°** 下限（**谱系定位：rosa 5–13° 直立圆整 ↔
   *  rhododendron 7–14° 开张 ↔ camellia 9–16° 密圆冠 M14 之间的 M8 档**
   *  ——直立微拱后外拱成丘状的干姿侧〔hab2 圆冠/不规则开张——直立主相 +
   *  微拱个体谱〕；探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向
   *  Verified 定性双问 + 探针回调）】 */
  stemLeanMin: 8,
  /** 干倾角域跨度（8–15° 域——密圆冠多干带散布：干群直立微拱主相 + 丘状
   *  个体谱；vs rhododendron 7–14° 开张谱交叠带——密圆冠读向）。【同上】 */
  stemLeanSpan: 7,
  /** 干外拱曲率（「直立微拱 + 圆冠-丘状」的曲率侧——直立后段微外拱成丘状
   *  丛肩位；与 levels.arch 枝级外拱两段共构密圆冠拱语言）。幅度 **0.32** =
   *  工程设定（M8 档 rhododendron 0.32 同档同值——微拱读向主相，vs
   *  camellia 0.34 M14 密圆冠加深档；探针回调）。【机制 = 家族共性候选；
   *  值 = 工程设定（方向 Inferred hab1/hab2 + 探针回调）】 */
  stemCurve: 0.32,
  /** 丛心高 / 树高。密圆冠-丘状丛心中位（hab1 圆冠密实 + Mounding 丘状——
   *  无上偏 / 无下偏）→ 丛心 **0.52 中位**（密度场参考系中心；消费语义沿
   *  T009.3 教训：不动几何只进参考系）。【机制 = 家族共性候选；值 = 栀子
   *  特有（株型 Verified hab1 工程映射）】 */
  clumpCenterHeight: 0.52,
  /** 近地面密生地板（**灌木身份轴**）：密丛带中高位 **0.50**（常绿密圆冠
   *  Dense 自地面起密生——hab1 密圆冠枝叶近地〔vs euonymus 0.55–0.62 近
   *  地面满密 ↔ nandina 0.18 裸茎反转——camellia 0.48 常绿密圆冠同档微升〕
   *  ；与首过渡 ts 0.18 近地面密丛段共构下段带）。【机制 = 家族共性候选
   *  （身份轴字段）；幅度 = 栀子特有（株型定性工程映射）】 */
  branchDensityFloor: 0.5,
  /** 丛形不对称（干方位抖动幅度缩放）。0.32 = 工程设定（族中位；偏丛槽 3
   *  覆写 + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.32,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性
   *  覆写）。工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构
   *  计数类：槽间恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.1, 1.04, 1.0, 0.96, 0.92, 0.88],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.05, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在
  //    GARDENIA_CARD_PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ⊆ [0.88, 1.14] 本资产裁定谱**（裁定 8——
   *  NC State 高幅同带 1.2–2.4 × 1.2–2.4 ≈1 + 照片近等-微高〔hab2〕带内
   *  谱；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）：slot-0 = **1.02** 带
   *  内密圆冠主锚（**涌现宽物理轴记档**〔承七先例教训〕：本字段仅驱动密度
   *  场参考系，物理冠幅涌现由干姿〔stemLean 8–15° + stemCurve 0.32〕+
   *  枝级外拱 + 中卡/朵级花卡外伸共构——八先例同型）。【机制 = 家族共性
   *  候选；带与锚 = 栀子特有（密圆冠比 Verified NC State/照片带内，Spec
   *  §3 [4][5]）】 */
  envelopeWidthRatio: 1.02,
  /** 冠顶偏置（密度场高度向调制）。常绿密圆冠 + 花位枝顶外层（hab1 花位
   *  枝端外层——枝顶花 + 枝端新叶富集）→ 顶密 **0.02 微正偏**（枝端富集
   *  的弱偏置——枝顶花位读向的密度场侧；rhododendron/camellia 同档）。
   *  【机制 = 家族共性候选；值 = 栀子特有（枝顶花位读向 Inferred hab1
   *  工程映射）】 */
  envelopeTopBias: 0.02,
  /** 壳层满密度起点。密度先验（族先例校准终值带内起步——euonymus 0.44 /
   *  pittosporum 0.42 / nandina 0.44 / hibiscus 0.42 / rosa 0.42 /
   *  rhododendron 0.42 / camellia 0.42 满丛带中位；密丛带维持中位；探针
   *  回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定记档——族带
   *  shrub-engineering-baseline 密生带起步）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum/nandina 0.14–0.20 带
   *  ——hibiscus/rosa/rhododendron/camellia 探针回调终值同档；密丛带维持
   *  ；探针回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（密丛内膛下端——**0.08 族中位**〔hibiscus/rosa/
   *  rhododendron/camellia 探针回调终值同档〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛基调**——0.92 密生带中位：euonymus/
   *  hibiscus/rosa/rhododendron/camellia 同带；疏密差异归槽 6/7 显式覆写
   *  0.80/0.95）。【密度乘子类 = 家族共性候选；基调 = 栀子特有（常绿密圆
   *  冠密丛工程映射 + 值工程记档——族带密生带中位起步）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 ×
   *  keep）。0.90 = 族先例带中位（nandina/hibiscus/rosa/rhododendron/
   *  camellia 0.90 同档；探针回调主位）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。多干 Ø ~1–2cm（1.3m 档工程比例——枝圆柱形细干
   *  FOC [1] + rank 起径谱）+ 中卡半宽 0.02–0.04 的折衷 → 0.055（通道 ≈
   *  1.5–2.5× 卡半宽——密丛下段通透带；euonymus M8 同档同值 ↔ camellia
   *  0.055——中卡档中位）。【机制 = 家族共性候选；值 = 栀子特有（干径
   *  比例 + 卡宽换算工程映射）】 */
  channelRadius: 0.055,
  /** 通道保护段占干长。**0.30 中档**（密圆冠下段保护——首过渡 ts 0.18 近
   *  地面密丛段 + branchDensityFloor 0.50 中位地板共构下段带；vs nandina
   *  0.42 裸茎加长 ↔ euonymus 0.40 满密加长——密生中位偏松端）。
   *  【机制 = 家族共性候选；值 = 栀子特有（株型工程映射）】 */
  channelLengthRatio: 0.3,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝对生
   *  节位列——「叶对生」的挂点计划位〔工程设定：L3 48×3 + L4 96×3 =
   *  432 × K9 的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。
   *  【结构计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**全枝散生中段挂点**：栀子叶对生全枝散
   *  生〔FRPS「叶对生」全枝 + Spec §4「叶对生全枝」——vs 杜鹃枝端簇生〕→
   *  中段 0.34/0.40〔euonymus 密生满丛内布 0.28/0.24 ↔ camellia 互生全枝
   *  散生 0.36/0.42 的中段偏内——常绿密圆冠密生身份的叶幕内密读向；枝顶
   *  花位由 L4 末位簇顶位承接〕；校准回调主位）。【工程设定——挂点采样
   *  计划位（方向 Verified 三源 [1][3][4][5] + 分布工程）】 */
  clusterInnerStartL3: 0.34,
  clusterInnerStartL4: 0.4,
  /** 末级簇半径域（米）。**卡贴挂点**纪律：簇半径 ≈ 卡半宽带〔卡宽
   *  0.04–0.08 → 卡半宽 0.02–0.04〕+ 对生列十字交互展开余量 → 0.055–
   *  0.085（euonymus 对列卡 0.05–0.08 同档微升一档〔中大卡〕；cap 后短枝
   *  梢簇随之缩小）。【簇半径比类机制 = 家族共性候选；绝对量级 = 栀子
   *  特有（中大卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.055,
  clusterRadiusSpan: 0.03,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定
   *  （家族方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝
   *  簇间间隙保证）。工程设定（家族沿用）。【家族共性候选；值 = 工程
   *  设定】 */
  clusterRadiusLengthCap: 0.5,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng
   *  足额消费后丢弃）。**簇尺度换算纪律定档 0.12**（precedents/shrub.md
   *  ——euonymus/rhododendron/camellia 中卡档同值直接承接：①换算基准——
   *  簇 nominal 半径 0.055–0.085（L3 ×1.15 → 至 0.098）≈ euonymus 有效档
   *  同带的中卡换算档；②z-fighting 下限——对列卡全幅出面机制充分，共位
   *  剔除仅需防同位重叠 → 0.12×(ri+rj ≈ 0.11–0.17) ≈ 1.3–2.0cm 同簇位级
   *  剔重；③防互杀校验——同枝簇位距中段带部分被剔 = 对生叶列均匀化〔全
   *  枝散生读向〕，探针回填）。【工程设定——管线抑制位（簇尺度换算
   *  定档）】 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源
   *  表 = 双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 9 对列
   *  革质叶卡 = 4 对生对叶列（j0–7）+ 顶位 1 花位（j8）**（真叶 5–12cm
   *  对生叶列节距 × 卡长 ⇒ 数节/卡长——每簇 9 候选 = 对生叶列节位合并的
   *  质量单元；**K 按叶幅负调**〔裁定 4：euonymus K12 小叶 ↔ viburnum
   *  K8 大叶——5–12cm 中大卡带内取 9〕；**K = 9 奇数**：Mid 掩码 j%2<1
   *  下花位序 j = K−1 = 8 恒入选 = **花身份 Mid 延续的结构位**（nandina
   *  K3 / hibiscus K9 / rosa K7 / rhododendron K9 同判例第五例）；j8 在
   *  foliage 卡 = 顶位单叶〔对生对组织 3a 零 rng 确定性实现——decussate
   *  十字交互对生成对〕）；数值 = 预算折衷（432×9×2 + 皮 3180 = 10956
   *  ≤ 20000 密丛带，模块头——**rhododendron 同拓扑实测落带先验**）。
   *  【结构计数类：槽间恒等】【对生对组织机制 = 家族共性候选；K 值 =
   *  工程设定（候选计划 + 叶幅负调 + 预算折衷 + Mid 掩码安全位）】 */
  clusterLeavesL3: 9,
  clusterLeavesL4: 9,
  /** 对列革质叶卡宽域（米）——**对列中大卡幅宽侧**：真叶**幅宽 2–5cm**
   *  （工程主域 5–12 × 2–5cm〔裁定 4——种域全幅 3–25 × 1.5–8 双志书
   *  Verified [1][3] + NC State 园艺典型 7.6–15.2 × 2.5–7.6 [4] 的交集
   *  工程主域；25cm 巨叶端域外记档——疑点 5，FOC Comment 变异主轴〕）×
   *  **≈2 家族单叶映射系数**（对生对组织合并——euonymus 对列卡首例口径；
   *  卡 = 叶量质量抽象非等比复刻）的配对推断带 → **卡宽 0.04–0.08**（中
   *  大卡档：euonymus 0.04–0.06 小卡 ↔ viburnum 0.09–0.16 大卡之间——
   *  幅宽 5cm 上端大幅宽配对稀有压缩主段；卡内椭圆-长圆形全缘轮廓〔全缘
   *  零齿载波——NC State Entire + 照片 Q2，志书无明写记档〕+ 渐尖/骤尖
   *  先端 + 上面亮绿光泽/下面较暗二面性 + 革质高光归 3b SDF 内部——契约
   *  「真叶微观细节由 SDF 内部承载不进本域」）。【卡尺寸域类 = 家族共性
   *  候选；绝对量级 = 栀子特有（真叶域 Verified [1][3][4] × 家族映射）】 */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.04,
  /** 对列卡长宽比域。真叶长 5–12 ÷ 幅宽 2–5cm 独立域的**配对推断带**
   *  1.9–2.6 中段（极端组合 1.0–6.0 两端不采——大幅宽/极窄配对稀有；
   *  **长圆状披针形/倒卵状长圆形/椭圆形纵长主形** FRPS 多形域 [3] 的配对
   *  主形带——NC State 园艺典型 11.4×5 ≈ 2.3 中值 + 照片椭圆骤尖读向
   *  [5]；卡长 0.076–0.208 ≈ 2× 真叶长 0.05–0.12 的对列卡质量单元口径
   *  〔euonymus 卡长 0.06–0.132 ≈ 2× 真叶长 0.03–0.05 同构〕）。
   *  【长宽比域类 = 家族共性候选；值 = 栀子特有（Spec 域配对推断）】 */
  leafAspectMin: 1.9,
  leafAspectSpan: 0.7,

  /** 枝干色组（3b 消费——**皮语言不立号第十例维持**：裁定 6——多干密丛
   *  叶幕密生皮面近距可见度低 + 皮孔 Unknown → **两色字段即枝龄两段谱
   *  两端**：嫩端绿〔当年生绿端 + 芽树脂质——"with buds resinous" FOC
   *  [1] + 照片绿嫩梢 fr2 [5]〕↔ 老端灰-灰白〔「枝圆柱形，灰色」FRPS
   *  [3] ＝ "becoming gray to grayish white" FOC [1] 双志书 + 照片灰褐
   *  老枝 [5]〕——**两段谱无中段**（v 域门控架构沿承 euonymus 式第十例
   *  ——嫩端绿非红紫，不触发 rosa 三段谱）；段点阈值归 3b v 域门控实现
   *  位。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**绿端**——"嫩枝常被短毛" FRPS [3]〔短毛亚像素
     *  不建模〕+ buds resinous FOC [1] + 照片绿嫩梢读向 [5]。色值 0x4d6e46
     *  = (77,110,70) = 工程映射（G 主相中饱和绿——嫩枝绿端；hex 无权威源
     *  → 工程端记档，定性 Verified 三源）。【字段 = 家族共性候选；色值 =
     *  栀子特有（嫩端定性 Verified 工程映射）】 */
    twigColor: 0x4d6e46,
    /** 老干色（老枝/干**灰-灰白端**——「枝圆柱形，灰色」FRPS [3] ＝
     *  "becoming gray to grayish white" FOC [1] 双志书逐义同 + 照片灰褐
     *  老枝 [5]。色值 0x7e7b74 = (126,123,116) = 工程映射（R≈G≈B 灰低
     *  饱和——老干灰端；hex 无权威源 → 工程端记档，定性 Verified 双志书
     *  ）。【字段 = 家族共性候选；色值 = 栀子特有（老端定性 Verified 双
     *  志书工程映射）】 */
    oldStemColor: 0x7e7b74,
  },

  /** 基干管拓扑（径向 6 / 环段 5——1.3m M8 档多干细干近距圆度与面数预算的
   *  家族档：segs 5 与干长 ~1.2m 匹配〔rosa/rhododendron/camellia 同档〕
   *  ）。【radial/segs = 结构计数类：槽间恒等】【工程设定（面数档）】；
   *  wander 0.03 = 密圆冠直立微拱主相的族中位游走。 */
  stems: { radial: 6, segs: 5, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「常绿密圆冠多干」自由
   *  分枝无「少分枝」退化〔rosa/hibiscus/rhododendron/camellia 同构 4 级
   *  链〕；粗枝刚直 → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.15 斜出
   *  → L4 0.27 末级外拱——「丘状密圆冠收缘外拱」的枝级梯度〔rhododendron
   *  /camellia 同档〕；与干级 stemCurve 0.32 两段共构密圆冠拱语言）。
   *  radial/segs【结构计数类：槽间恒等】【工程设定（面数档）】；wander/
   *  arch 数值工程设定（方向 Inferred hab1/hab2）。【wander/arch = 家族
   *  共性候选（连续）；值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.15 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.19 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.23 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.27 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts 0.18 近地面密丛段**——常绿密圆冠
   *  自地面起密生的下段实现位〔族谱系：euonymus 0.18 近地面密丛同值直接
   *  承接 ↔ rhododendron 0.22 中低位 ↔ rosa 0.30 中下位——密生地板 0.50
   *  共构下段带；M8 档无山茶式冠中加密位需求（锚 1.3m 干段短——euonymus
   *  M8 同构双挂点落带先例）〕；L1→L4 逐级 ts 中段 + 末位 1.0 延伸延续枝
   *  ——末位簇 = 枝端顶位〔**枝顶单生花位路由承接位**——L4 末位顶位簇
   *  isTip + q≥0.72 门，模块头设计②〕）。【ts = 结构计数类：槽间恒等】
   *  【工程设定（采样计划——株型定性 Verified + 分布工程）】；
   *  **phaseStep = π 对生二列步进**——栀子「叶对生」FRPS [3] ＝ FOC
   *  "opposite or rarely ternate" [1] ＝ NC State Opposite/Whorled [4]
   *  的级内方位律（**族内对生第三成员**：euonymus 首例 → viburnum 第二例
   *  → 本例——kaizuka 判据路径第三消费者；逐级十字交互相位 + 簇内卡候选
   *  方位〔对生对组织〕同律归 3a 确定性实现零 rng）。【phaseStep = 家族
   *  共性候选（对生二列步进锚——第三消费）】 */
  childPlan: [
    { ts: [0.18, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.3, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.34, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.38, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
  ],
};

/**
 * 栀子 preset 色锚冻结表（**三处同源色锚对账导出——单源：3b 材质配方
 * （叶绿锚 / 花白主谱 + 乳黄转色端人口层 / 白蕾 / 绿萼 / 黄柱头端 / 皮
 * 两段谱）/ 3c CROWN_PRESETS 双行（crownBlossom + crownFoliage）/ 注册面
 * meta swatch 全部从本导出 import 消费，注册面零手写十六进制**〔rosa/
 * rhododendron/camellia DAG 先例——本 Step 键集提案，3b/3c 派遣简报冻结
 * 命名与键；实测涌现需回调时报回主代理对账后改〕。数值依据 Spec §5 +
 * 消费摘要（花色白主 + 后转乳黄/淡黄——FRPS「花冠白色或乳黄色」[3] ＝
 * FOC "Corolla white to pale yellow" [1] + NC State "white to cream and
 * age to yellow" 转色时序直句 [4] + fl1/fl2 纯白双问 [5]；纺锤白蕾 +
 * 长绿萼裂片 + 黄柱头微露 Spec §7 中景识别层 [1][3][5]；叶上面亮绿光泽
 * FRPS [3]；皮两段谱嫩绿 ↔ 老灰-灰白）。
 */
export interface GardeniaPresetColorAnchors {
  /** 叶上面亮绿 #41723a（default/foliage 共用叶冠底色——「上面亮绿」FRPS
   *  [3] ＝ "adaxially shiny" FOC [1] + NC State Glossy [4]；(65,114,58)
   *  ——G−R = 49 亮绿主锚（亮度高于族内暗绿端）+ 革质高光归 3b；**同绿对
   *  教训锁：≠ euonymus 0x356844 / ≠ osmanthus 0x38683a / ≠ pittosporum
   *  0x31623e / ≠ viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c / ≠ hibiscus
   *  0x3a6344 / ≠ rosa 0x2f5a37 / ≠ rhododendron 0x335c46 / ≠ camellia
   *  0x27523d 逐位**） */
  leaf: number;
  /** 花白主锚 #f6f3ea（**主读向**——FRPS「花冠白色或乳黄色」白端 [3] ＝
   *  FOC "white to pale yellow" [1] + NC State "white" [4] + fl1/fl2 纯白
   *  双问 [5]；(246,243,234) 高明度暖白——瓣面蜡质 waxy [4]；default 谱
   *  主位〔3b aLeafRand 统计谱 + 转色 age 场白端富集消费〕） */
  flowerWhite: number;
  /** 花乳黄转色端 #e8d6a0（NC State "white to cream and **age to
   *  yellow**" 转色时序直句 [4] + FRPS「白色或乳黄色」乳黄端 [3] ＝ FOC
   *  "pale yellow" [1]；(232,214,160) 乳黄端——**转色时序场谱内限幅变奏
   *  的少数端**〔pittosporum 转色 age 场机制移植——白主谱限幅 + 乳黄端
   *  少数，人口层时序场非等权变奏，裁定 1/9〕） */
  flowerCream: number;
  /** 纺锤白蕾端 #ecebe0（Spec §4 花部「纺锤白蕾」+ §7 中景识别层 [1][3]
   *  [5]——(236,235,224) 微灰绿调白蕾端：蕾相微绿白读向照片；hex 无权威
   *  源 → 工程端记档，定性 Verified） */
  bud: number;
  /** 长绿萼端 #3a5a33（萼裂片 10–30mm 与管近等长 + 结果时增长宿存 [1][3]
   *  + fl2 绿萼细裂片与管近等长双问 [5]——(58,90,51) 深于叶绿一档的长
   *  萼绿端；中景识别特征承载） */
  calyx: number;
  /** 柱头黄端 #d9b23f（「花柱粗厚约 4.5cm，柱头纺锤形，伸出」FRPS [3] +
   *  照片黄色柱头微露喉部 fl2 [5]——(217,178,63) 纺锤柱头金黄端；@2m
   *  花构型帧朵级蕊点可辨档〔裁定 8 朵级判读近帧纪律〕；hex 无权威源 →
   *  工程端记档，定性 Verified 双源） */
  stigma: number;
  /** 皮两段谱嫩端绿 #4d6e46（profile stemMaterial.twigColor 单源再导出
   *  ——DAG 上游 = 槽 profile；当年生绿端 + 芽树脂质 FOC [1]） */
  twig: number;
  /** 皮两段谱老端灰-灰白 #7e7b74（profile stemMaterial.oldStemColor 单源
   *  再导出——同上；「枝圆柱形，灰色」FRPS [3] ＝ "gray to grayish
   *  white" FOC [1]——**两段谱无中段**〔vs rosa 三段〕） */
  oldStem: number;
  /** 盛花远距混相冠色 #74925e（crownBlossom——**白花疏布** × 亮绿叶幕的
   *  远距混相端 (116,146,94)——G 主相高明度绿端〔白点提亮——疏布低密度
   *  下混相仍绿主相、明度高于 foliage 行〕；3c CROWN_PRESETS default 行
   *  消费面，材质 GLSL 零消费；**白花键登账**承载行〔裁定 8/9——观花
   *  子域白花首例的冠色行人口〕） */
  crownBlossom: number;
  /** 无花绿叶远距冠色 #5c7f4b（crownFoliage——foliage 卡叶冠远距读向端
   *  (92,127,75)——叶绿锚的远距提亮派生；3c CROWN_PRESETS foliage 行
   *  消费面——双卡 default 盛花 ∥ foliage 纯叶的冠色双行需求〔camellia
   *  同构第五例〕） */
  crownFoliage: number;
}

/** 栀子 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch
 *  / 3c 冠色行全部经本表；twig/oldStem = 槽 profile stemMaterial 单源再
 *  导出〔DAG 上游 = GARDENIA_SLOT0_PROFILE.stemMaterial——族先例两色字段
 *  在 profile 的组织同构；两段谱 = 两端直通无第三段〕；键集沿 camellia
 *  十键组织 + 栀子差异位（花谱两端 white/cream + 蕾/萼/柱头三中景端替
 *  山茶花谱四端点 + stamen）——**本 Step 提案键集，3b/3c 派遣简报冻结**） */
export const GARDENIA_PRESET_COLOR_ANCHORS: GardeniaPresetColorAnchors = {
  leaf: 0x41723a,
  flowerWhite: 0xf6f3ea,
  flowerCream: 0xe8d6a0,
  bud: 0xecebe0,
  calyx: 0x3a5a33,
  stigma: 0xd9b23f,
  twig: GARDENIA_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: GARDENIA_SLOT0_PROFILE.stemMaterial.oldStemColor,
  crownBlossom: 0x74925e,
  crownFoliage: 0x5c7f4b,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——
 * 0.88（本资产裁定谱 [0.88, 1.14] 下界——密圆冠谱系的直立个体〔庭园修剪
 *  间伐直立端 / 幼龄直立丛〕）。组合：冠幅比降至谱下界（0.88）+ 冠顶偏置
 *  正（0.06 顶密——直立纵域）+ 丛心升（0.56——叶幕更高置）+ 干群最直立
 *  （stemLean 5–11°：min 5 / span 6——直立端〔hab2 数干直立主相端，rosa
 *  5–13° 同段下沿〕）+ 外拱减弱（stemCurve 0.28——基 0.32 的收档）+
 *  体量域微下移（直立端垂直效率补偿预收——域中值 ≈1.28 拉回；rosa/
 *  rhododendron 同型）。
 */
const GARDENIA_SLOT1_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  /** 体量域：直立端**下移补偿**（直立干群垂直效率高 → 涌现偏高补偿预收
   *  ——域中值 ≈1.28；探针回调——rosa/rhododendron 同型）。【栀子特有
   *  （冠形轴槽内展开——探针回调）】 */
  heightDomain: [1.21, 0.14],
  envelopeWidthRatio: 0.88,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.56,
  stemLeanMin: 5,
  stemLeanSpan: 6,
  stemCurve: 0.28,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端**——1.14（本资产
 * 裁定谱 [0.88, 1.14] 上界——开展散丛极端个体〔hab2 不规则开张端读向〕；
 * 谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）。组合：冠幅比顶（1.14 谱上界
 * ）+ 冠顶偏置转负（−0.02 顶平叶幕下压）+ 丛心降（0.48——开展叶幕下置）
 * + 干群斜出（stemLean 11–18°：min 11 / span 7——开展散丛端〔基 8–15°
 *  之上开一档〕）+ 外拱加深（stemCurve 0.38 开张拱——基 0.32 加深）+
 * 体量域微降（开展端偏矮——域中值 ≈1.22）。
 */
const GARDENIA_SLOT2_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈1.22；min 1.15 ≥
   *  工程主窗下界 0.6）。【栀子特有（冠形轴槽内展开）】 */
  heightDomain: [1.15, 0.14],
  envelopeWidthRatio: 1.14,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.48,
  stemLeanMin: 11,
  stemLeanSpan: 7,
  stemCurve: 0.38,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧
 * （庭园/林缘丛株多干质心偏移读向 Inferred——沿家族先例机制）。基盘多干
 * 下偏侧相干性由 **stemRank 势差** 承载——rank0 ×1.32 / 弱势 ×0.82
 * （主导比 ≈1.6 偏丛读向；rhododendron/camellia ×1.32/×0.82 同量级带）。
 * 组合：clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.32（vs
 * slot-0 ×1.10）+ 起径同向（×1.06）+ 冠幅比 0.98 容纳域。其余维度贴标准
 * （偏丛 = 方位维差异）。
 */
const GARDENIA_SLOT3_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.98,
  /** 偏丛端 rank 谱：首干 ×1.32 主导（主侧）+ 对侧干 0.82–1.02 展宽带
   *  （主导比 1.32/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程
   *  设定（偏丛量级带内）】 */
  stemRankLength: [1.32, 1.02, 0.95, 0.9, 0.86, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.91, 0.89],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——体量工程主窗带内展开）：
 * **小体量个体 ≈0.85m**（工程主窗 [0.6, 2.0] 下段——幼龄/新萌丛个体量级
 * 〔双志书 0.3–3m 下段 + 庭园矮势个体〕；域 [0.78, 0.92] ⊆ 工程主窗〔
 * 下界 0.78 > 0.6 带界内〕）。组合：heightDomain ≈0.85（体量轴主体——
 * 连续形态参数非结构计数，结构/rng 恒等不破）+ 冠幅比升（1.06 幼丛宽比
 * 更显）+ 丛心降（0.50 幼丛叶幕偏低）+ 密生地板升（0.54 幼丛叶幕下缘
 * 更低——苗态叶位下移）+ 干外拱微升（0.34 幼丛开散——基 0.32 微升）。
 * 其余贴标准（小体量 = 尺度维差异非形态维）。
 */
const GARDENIA_SLOT4_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.85m（工程主窗下段；**上下限均在工程主窗 [0.6,
   *  2.0] 内**——下界 0.78 > 0.6 带界内）。【栀子特有（庭园丛体量域槽内
   *  展开）】 */
  heightDomain: [0.78, 0.14],
  envelopeWidthRatio: 1.06,
  clumpCenterHeight: 0.5,
  branchDensityFloor: 0.54,
  stemCurve: 0.34,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈1.82m**（工程
 * 主窗 [0.6, 2.0] 上段——NC State 园艺典型 1.2–2.4m 上段 + 照片公园株
 * 上段读向，工程窗上界 2.0 内收一档；域 [1.70, 1.94] ⊆ 工程主窗——
 * **上限 1.94 + 涌现余量 ⊆ 2.0 带界**〔探针对锚〕）。组合：heightDomain
 * ≈1.82 + 冠幅比收（0.96 大丛高宽比收窄〔密圆冠主锚内偏窄端〕）+ 丛心
 * 升（0.54 大丛叶幕上移）+ 干群微展（stemLean 9–16°：min 9 / span 7
 * ——大丛展幅）+ 密生地板微收（0.44 大丛下段通透带更长）+ 预算位承接
 * （keep 收口 + 通道放大——大体量干径/卡尺度同比）。
 */
const GARDENIA_SLOT5_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈1.82m（工程主窗上段——上限 1.94 + 涌现余量 ⊆ 2.0
   *  带界不越〔探针对锚〕）。【栀子特有（庭园/公园丛体量域槽内展开）】 */
  heightDomain: [1.7, 0.24],
  envelopeWidthRatio: 0.96,
  clumpCenterHeight: 0.54,
  stemLeanMin: 9,
  stemLeanSpan: 7,
  branchDensityFloor: 0.44,
  /** 预算位承接（**预算位非疏密身份轴**）：大体量槽同拓扑簇间距拉开 →
   *  簇级抑制更少触发 → 候选基数结构性偏高 → keep 0.90→0.88 收口（族
   *  先例 slot-5 同法；结构性上限 10956 余量内预防性收口——探针复核回档
   *  ）。通道半径放大的预算承接（0.055→0.065）：大体量档干径随树高放大
   *  + 卡尺度同比 → 通道净空同比放大（族先例 slot-5 同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.065,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92 密
 * 生带）的疏透个体（盛花后段叶渐显的透光个体——内膛间隙加深 + 枝顶白花
 * 更外显的透光个体）。组合：canopyDensity 0.80 + 壳带薄（shellStart
 * 0.48）+ 芯层下探（coreStart 0.17 / coreFloor 0.04——内膛最透〔slot-0
 * 基 0.20/0.08 的疏端相对覆写〕）+ 密生地板收（0.40——下段通透带更长）
 * + 簇抑制升（0.14 疏簇更散〔基线 0.12 的相对覆写〕）+ 簇位更外移
 * （0.38/0.44——外段受光带）+ 存活收（cardKeepRatio 0.86——疏端透隙最
 * 深）+ 丛形微散（asymmetry 0.38）。
 */
const GARDENIA_SLOT6_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  canopyDensity: 0.8,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.4,
  clusterMinSeparation: 0.14,
  clusterInnerStartL3: 0.38,
  clusterInnerStartL4: 0.44,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性
 * 带的密实个体（hab1 密圆冠盛花被覆最密读向——常绿密圆冠 Dense 身份跨槽
 * 稳定）。组合：canopyDensity 0.95 + 壳带厚（shellStart 0.38）+ 芯层抬升
 * （coreStart 0.22 / coreFloor 0.11 叶幕内密〔slot-0 基 0.20/0.08 的密
 * 端相对覆写〕）+ 密生地板升（0.54 叶幕下缘下移——密丛身份跨槽稳定）+
 * 簇抑制收（0.10 密簇〔基线 0.12 的相对覆写〕）+ 簇位内移（0.30/0.36
 * 叶幕内段加密）+ 存活升（cardKeepRatio 0.92——密端结构位候选富集，
 * 结构性上限 10956 带内收口——探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const GARDENIA_SLOT7_PROFILE: ShrubShapeProfile = {
  ...GARDENIA_SLOT0_PROFILE,
  canopyDensity: 0.95,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.11,
  branchDensityFloor: 0.54,
  clusterMinSeparation: 0.1,
  clusterInnerStartL3: 0.3,
  clusterInnerStartL4: 0.36,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（Step 1 裁定 8——**体量 × 冠形 × 密度 × 偏丛**四差异轴，
 * 体量工程主窗 0.6–2.0m + w/h [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]〔
 * 密圆冠谱——无越带槽〕）：体量带 ≈0.85–1.82m ⊆ 工程主窗 [0.6, 2.0]
 * （slot-4 小体量 ≈0.85 / slot-0 锚 1.3 / slot-5 大体量 ≈1.82——**干数
 * 轴不进槽差异**〔结构计数类跨槽恒等取 6〕）× 冠形带 ⊆ 本资产裁定谱
 * [0.88, 1.14]（slot-0 1.02 密圆冠主锚 / slot-1 直立窄端 0.88 谱下界 /
 * slot-2 开展端 1.14 谱上界——谱 ⊆ 族工程带无越带槽）× 密度端（slot-6/7
 * 疏密 0.80–0.95 密丛带）× 偏丛（slot-3 rank 势差）。**结构计数类**
 * （basalStemCount / stems·levels radial·segs / childPlan / clustersL3·L4
 * / clusterLeavesL3·L4 / stemRank 数组长度）与**叶身份类**（对列卡尺寸 /
 * 长宽比域 / stemMaterial）由差量展开继承**逐位恒等**（皮面数恒等 3180
 * 与 rng 消费次数恒等的结构性保证）；槽差异全部落连续形态参数；**双卡
 * 分源位不在槽 profile**（preset 维——GARDENIA_CARD_PRESETS 槽外恒定）。
 * morphSeed 路由见 assets/asset_shrub_gardenia.asset（收尾 Step 交付）。
 */
export const GARDENIA_SHAPE_PROFILES: ShrubShapeProfile[] = [
  GARDENIA_SLOT0_PROFILE,
  GARDENIA_SLOT1_PROFILE,
  GARDENIA_SLOT2_PROFILE,
  GARDENIA_SLOT3_PROFILE,
  GARDENIA_SLOT4_PROFILE,
  GARDENIA_SLOT5_PROFILE,
  GARDENIA_SLOT6_PROFILE,
  GARDENIA_SLOT7_PROFILE,
];
