/**
 * runtime/procedural/tree/cercis/cercisGeometry —— 紫荆（*Cercis chinensis*
 * Bunge，豆科 Fabaceae 紫荆属——落叶灌木；Spec @1.0 落盘 2026-10-14）CPU 几何
 * 生成器（T014.9 Step 3a，**灌木族第九成员 + 族内观花子域第五例 + 豆科灌木
 * 首例〔第九科〕+ 早春花轴首例〔花期 3–4 月〕+ 干生花（cauliflory）挂点首例
 * 〔挂点第五式〕+ 族内先花后叶时序首例 + 心形全缘近圆叶轮廓〔族内叶轮廓新
 * 语言〕+ 定稿后第七纯消费成员 + 卡序 default 盛花 ∥ foliage 纯消费第三例**）。
 * 方法承接三先例（014.9 派遣简报——camellia 同构模板的数值/语言差分复制基座）：
 * - **camelliaGeometry〔最近同构主参照〕**：多干基盘丛发射 4 级链骨架 + 互生
 *   单叶列卡（黄金角单侧螺旋 + 单叶全幅滚转）+ 三域卡组 v 域规范（单叶
 *   [0,2.97] ∥ 花 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值 3.0/6.0）+ 三档 LOD 发射
 *   计划 + 近无梗贴生外倾花面语言（"subsessile" → 本例花梗 3–9mm 对位）+
 *   M14 中大档观花对位（2.5–4.6m 体量窗）；**本例改写**：贴枝枝侧簇位挂花 →
 *   **干生簇卡（挂点第五式：花束直接生于老枝/主干皮面——cauliflory 族内
 *   首例；束位沿皮面站位 posHash 零 rng 派生 + 干密枝稀反向梯度密度带〔FRPS
 *   「尤以主干上花束较多，越到上部幼嫩枝条则花越少」直句——挂点语义与族内
 *   前四式全部相反〕）** + **先花后叶 default 裸枝满花相**（束卡承重 + 叶卡
 *   近零最小面——**减载型双卡**，vs camellia 1:1 置换守恒型）；
 * - **pittosporumGeometry〔统计花卡先例〕**：亚厘米花 = 卡内朵级统计 SDF 零
 *   朵级真比例承诺（本例 1–1.3cm 族内最小花档——朵级真比例链下界 3.5cm 的
 *   约 1/3；束卡 = 1 卡 1 束，朵人口 3–8 posHash 逐簇变奏归 3b aLeafRand
 *   统计谱消费——pittosporum 团簇 cos5θ 卡内统计同法）；
 * - **viburnumGeometry〔减载型双卡先例〕**：default 总面 < foliage 总面的
 *   双卡组织（裸枝丢弃同谱——本例 default = 束卡 + 近零残叶，foliage = 全
 *   叶载；对账不变量 = 同存活集 + 双人口路由零 rng 的结构性守恒）。
 *
 * ── 骨架语言（多干扇形开张 V 形丛——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 10–16°
 *   **扇形开张谱**（hab2「数干自基部扇形开张」V 形冠双问——rhododendron 收档
 *   7–14° 与 camellia 9–16° 之间档；Unknown 分枝角 → 工程定档〔探针回调〕）+
 *   stemCurve 0.32 外拱（V 形冠肩拱位）→ **首过渡 ts [0.16, 0.52, 1.0] 三挂点**
 *   （0.16 近地面段〔族谱系 euonymus 0.14–0.18 近地面带内〕+ 0.52 冠中补充分枝
 *   位〔V 形开张冠沿干散布的中段叶幕入口——camellia 冠中加密同法〕+ 末位 1.0
 *   延伸延续枝）→ L1–L4 **4 级链**（childPlan 3/2/2/2 叉；**childPlan 过渡
 *   索引 = level+1** 沿 nandina/…/camellia 修正位）→ 末两级（L3/L4）**中段
 *   簇位**（沿枝全枝散生读向：clusterInnerStartL3/L4 = 0.34/0.40 中段带——
 *   紫荆叶互生全枝散生〔vs 杜鹃枝端簇生 0.50/0.56〕；末位簇 = 枝端顶位〔幼枝
 *   端稀带 + 近顶残留幼叶承接位〕）× K12 黄金角互生单叶列候选；**L4 wander
 *   0.16 = zigzag 之字形嫩端抬档**（NC State "zigzag" + 照片之字枝姿——骨架
 *   枝几何语言位不入皮语言，裁定 6；arch 逐级增强与干级 stemCurve 两段共构
 *   V 形丛拱语言）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺
 *    ——族内同法第九例；**本例为减载型双卡**）──
 *   ① 骨架/干/枝/簇位/叶位候选生成**全程不读 preset**——default（裸枝满花）
 *   与 foliage（无花绿叶）两卡源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等
 *   ——测试锁；**皮面跨卡恒等 4644**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 12（结构计数类：槽间恒等**且卡源
 *      间恒等**——K 不进卡分源表 = 恒等的结构性保证，schema 封闭无结构计数
 *      字段），每候选固定消费 **8 次**（互生方位抖动 φ 1 + 球面抖动 2 + 壳
 *      偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+ 通透 roll
 *      每候选无条件 1 次；**方位公式零 rng**（φ_j = j×黄金角 phaseStep + 抖动
 *      ——互生螺旋是身份信号）；**干生束位派生零 rng**（束站位皮面方位 /
 *      反向梯度密度带入选 / 束卡宽 / 贴生外倾仰角 / 残叶稀疏掩码全为
 *      posHash 确定性散列——挂点第五式的 rng 中立实现位；**束卡人口不在 K
 *      候选池内**——主干/老枝皮面站位独立派生，与末两级簇候选流零交叠）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **互生单叶大卡**（v∈[0.0,2.97] 叶域；恒全叶载
 *        ——花路由结构性关闭）；
 *      - default = **裸枝满花相（先花后叶）**：存活集内 **posHash 确定性稀疏
 *        掩码**保留近零残叶（嫩枝端富集——FRPS「嫩枝或幼株上的花则与叶同时
 *        开放」的最小残留面读向）+ **干生束卡**（反向梯度密度带内 posHash
 *        入选 → 束级统计花卡 v∈[3.0,5.95] 花域——主干密带 + 老枝中带 + 幼枝
 *        端稀带）；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合
 *      真流包裹闭包实测）；对账不变量（减载型守恒式）：**default.leafCards
 *      （近零掩码后）⊂ foliage.leafCards（全存活集）**（同存活集 + 残叶路由
 *      零 rng）+ default.fascicleCards = 皮面站位 posHash 人口（独立派生——
 *      双人口路由零 rng）；**包络恒 natural**（两卡均 envelopeType='natural'
 *      ——花相类 preset 经卡内容分源不改包络，消费实证第八例；无 clipped 卡）。
 *
 * ── 卡语言（1 卡 = 1 枝段互生叶列质量单元 + 1 卡 = 1 干生花束统计面）──
 *   互生单叶大卡（1 卡 = 叶量质量单元〔互生列节位合并抽象〕——裁定 4
 *   hibiscus/…/camellia 单叶先例承接）：卡宽 = leafWidth 域 **0.055–0.095m**
 *   （真叶幅宽 5.25–11cm × 纸质大叶单叶出面合并系数近 1:1 的配对推断带——
 *   中大-大卡档）× 长宽比 **0.88–0.96 sub-1.0 近圆微宽端**（志书「宽与长相若
 *   或略短」相若端 + 照片「宽略大于长 ≈1.05–1.1」主锚折衷——**族内第二例
 *   sub-1.0 宽>长卡**；卡长 0.048–0.091 ⊇ 真叶长轴主段）；卡朝向 = 水平放射
 *   外向 + 上举 0.28 − r̂ 线性外拱垂 0.12 + 球面抖动 0.16 + 单叶全幅滚转
 *   [0,π)（全幅出面防 z-fighting）；卡根朝簇心（根边 v=0 = 叶基）。卡内阔
 *   心形/近圆形轮廓 + 基部深心形凹 + 先端急尖 + 全缘零齿载波 + 掌状脉色层 +
 *   上面亮绿光泽/下面淡绿二面性 + 纸质高透归 3b SDF（裁定 4——SDF 差分位
 *   改写非新卡式）。
 *   干生束卡（1 卡 = 1 干生花束〔2–10 朵/束工程主域 3–8 posHash 逐簇变奏〕
 *   ——裁定 1：**朵级统计 SDF 档**，卡内 cos5θ 五瓣弱表达 + 深色中心斑/龙骨
 *   深紫斑色彩位 + 红萼深杯色点归 3b；旗瓣最小内位/瓣不等大几何零承诺——
 *   nandina 果同法；蕊 10 内藏 = 表达减法位零建模）：**贴生外倾卡**（束面
 *   法线沿枝切向外倾 + 仰角 +8°–+35°——camellia 贴枝第三式「外倾微仰」终值
 *   带对位〔花梗 3–9mm 近无梗贴生读向，Spec:15〕）；位置 = **皮面站位 +
 *   外向环方位**（站位沿主干/老枝/幼枝皮面 t∈[0.12, 0.95] 子站位采样 × 环
 *   方位槽——posHash 确定性散列零 rng）+ 贴皮微距（皮面半径 + 1.8–6mm——
 *   花梗 3–9mm 的贴生账）；卡宽 = **0.032–0.048**（束展布推导初值——3–8 朵
 *   × 朵径 1–1.3cm 的束径带；**冻结导出 CERCIS_FASCICLE_CARD_W_MID =
 *   0.04**）× 近圆比 0.9–1.1（束面近方统计面）；u = 逐卡相位（花木族花/
 *   果卡契约——横向空间坐标由 3b 方案 A 位置投影重建，3b import
 *   CERCIS_FASCICLE_CARD_W_MID 归一）。
 *
 * ── 干生花反向梯度密度场（本资产身份核心——挂点第五式）──
 *   皮面站位槽 = 逐管（干/L1–L4）沿轴子站位（间距 0.10m，t ∈ [0.12, 0.95]）
 *   × 逐级环方位槽数（干 3 / L1·L2 2 / L3·L4 1——主干密带的环向分辨率档）；
 *   入选率逐级 = **[0.75, 0.52, 0.36, 0.16, 0.055]**（主干密 → 老枝中 →
 *   幼枝端稀——FRPS「尤以主干上花束较多，越到上部幼嫩枝条则花越少」直句的
 *   工程密度带；**与族内前四式挂点梯度全部相反**）；全部 posHash 零 rng
 *   （入选 / 环方位 / 束宽 / 仰角 / 残叶掩码五通道盐错开）。束卡人口档 =
 *   **≈430–530**（slot-0 实测回填基线；profile 模块头预记 220–420 档 → 3a
 *   实测上调——**Mid 带下限对账驱动**：default Mid = 皮 1188 + 束卡（不掩码
 *   ——身份集）+ 残叶（不掩码——最小身份集）结构性偏低，profile「预算余量
 *   内上调束卡人口」授权位〔default High ≈6100 ≪ 20000 预算余量充足〕；
 *   花被覆读向 = 束密上探端〔hab1 30–50% 读向的上沿〕记档）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第八→九数据点：域阈值 3.0 / 6.0
 *    承 pittosporum/…/camellia 终态；两卡种 u 语义分域承载）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1
 *     修复轮终态族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；
 *     逐卡相位/变奏宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（束卡根 3.0 → 束卡尖 5.95，<6.0 守卫）：u =
 *     **逐卡相位**（posHash 派生卡内 6 顶点同值——花木族花/果卡契约
 *     〔yedoensis/…/camellia 同契约〕；横向空间坐标由 3b 方案 A 位置投影
 *     重建〔s = dot(position, normalize(cross(UP, 束面法线))) /
 *     CERCIS_FASCICLE_CARD_W_MID〕）；**u 不当横向空间坐标用**——两卡种 u
 *     语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：
 *     全网格 v 域身份标记单调可分（v<3 ⇔ 单叶卡 / 3≤v<6 ⇔ 束卡 / v≥6 ⇔ 皮），
 *     深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v = 6.0 +
 *     ageNorm·0.97 单调**（**两段强对比谱第九式**：嫩端红褐-暗红褐 twigColor
 *     ↔ 老端灰白-灰褐 oldStemColor——NC State "dark reddish brown to black,
 *     zigzag" ↔ FOC "grayish white" 双源；**两段强对比无中段**〔裁定 6——干
 *     生花近景载体可见性权重高：老干皮面即花束背景幕〕；**段点阈值归 3b 定**，
 *     几何只保证 v 域单调可分；色值 import CERCIS_PRESET_COLOR_ANCHORS.
 *     twig/oldStem 单源禁手写〔冻结接口——色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6
 *     顶点同值（组 1 全卡真实值；皮组恒 0）——束卡 uv.u 与 aLeafRand 同值双
 *     消费（相位 + 变奏一源；花色谱统计谱〔紫红/玫紫/粉三端点——3b
 *     aLeafRand 消费〕+ 束人口朵数 3–8 统计变奏同宿主）；aBend 卡内根→尖
 *     非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同公式同常数；**束卡面卡
 *     的顶点契约实值**〔分档在 3b 材质侧消费〕）；aSeed = 实例级个体相位
 *     （Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——cercisShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 18, 36, 72, 144]（childPlan 3/2/2/2 叉〔首过渡
 *   3 叉三挂点——V 形开张冠沿干散布的冠中补充分枝位；含末位 1.0 延伸延续枝〕
 *   ——4 级链族默认）；
 *   簇位 = L3 72×3 + L4 144×3 = **648**（末两级挂簇——沿枝全枝散生读向中段带）；
 *   卡候选 = 648 × K(=12) = **7776**（双卡分源共用；K = 12 心形全缘互生单叶
 *   大卡——叶幅负调中间档：euonymus K12 小叶 ↔ viburnum K8 大叶对）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 18×5×4×2 + L2 36×4×3×2 +
 *   L3 72×3×2×2 + L4 144×3×2×2 = **4644**（**segs 6 档**：体量 3.2m 干长
 *   匹配 + 干生花站位带分辨率 + V 形外拱曲线平滑——槽间/卡源间恒等）；
 *   High 实面 = 皮 4644 + 通透存活卡 × 2（候选 7776 经通透 roll——实测带归
 *   3a 探针回填基线 JSON）；结构性上限 = 4644 + 7776×2 = 20196（100% 存活
 *   最坏情形公式口径——微越带 +196 记档：密度场结构性剔除恒在，带合规以
 *   基线 JSON 全表实测锁）；
 *   **default 卡面构成 = 皮 4644 + 干生束卡（≈450 档 ×2）+ 近零残叶（存活
 *   集 posHash 稀疏掩码 ≈5–8% ×2）**——减载型（default 总面结构性低于
 *   foliage 全叶载；对账不变量 = 同存活集子集路由）。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法
 *    复制；**减载型双卡的 Mid/Low 语义**）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算）：
 *   - High：全发射（缺省档；皮 4644）；卡组全量烘焙（foliage 全单叶大卡 ∥
 *     default 残叶子集 + 干生束卡全人口）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不发
 *     射（末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）+
 *     **皮 1188**（基盖 36 + 基干 216 + L1 360 + L2 576〔站点隔 1 抽 1〕）；
 *     卡掩码 j % 3 < 1（12 选 4 = 33%——**仅 foliage 全叶载消费**）；
 *     **default 身份集不掩码**（残叶子集 = 最小身份集 + 束卡人口 = 观花身份
 *     集——减载型双卡的 Mid 语义：default High 本身已减载，Mid 发射缩减由
 *     皮拓扑承担；Mid ⊂ High 逐位子集仍严格成立〔default Mid 卡集 = High
 *     卡集恒等〕；**Mid 带下限对账**：default Mid = 1188 + 束面 + 残叶面 ⊂
 *     [2500, 5000]——束人口上调的驱动约束，模块头「干生花反向梯度密度场」节）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 612）+ **双卡分源壳
 *     模式（观花资产花面壳卡 = 唯一远读承载——hibiscus 首证 + rosa 第二例
 *     + rhododendron/camellia 承接；本例差分 = default 裸枝相无叶幕 ⇒ 叶壳
 *     归零）**：default = **束面壳卡隔 2 取 1**（stride 2——干生束位站位表
 *     驱动，花域 v∈[3.0,5.95]、束面位姿 = High 束卡同派生源〔皮面站位 +
 *     贴生外倾，零 rng〕、宽 = 束卡宽域中值同源——紫红花雾远读的承载位；
 *     **叶壳归零**：default = 裸枝满花相，绿叶冠壳会顶替花雾身份——残叶
 *     近零相在 Low 壳档的表达位即束面壳卡本身）+ foliage = **隔簇叶壳**
 *     （stride 3——簇位表驱动交叉双竖卡〔竖向居中锚定〕，半幅 = 簇半径 +
 *     大卡半宽代表域余量；宽轴比 = 1/aspect 域中值同源派生）⇒ **Low 双卡
 *     几何互异**（卡种人口全异——presetSplitsGeometry 的 Low 侧语义最强化
 *     端）；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定
 *   次数（每簇 2 次 + 每候选 8 次——方位公式/干生束位派生/残叶掩码/壳卡身份
 *   为零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透
 *   roll 每候选无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射
 *   省略不省略消费；双卡同理：preset 只改消费后映射，不改消费次数）。
 *   **探针闭包教训（011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测，不得
 *   事后重建流复算——消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17
 *      所有权随调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；
 *      不修改 cercisShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；
 *      涌现值偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**
 *      （材质/深度材质 GLSL 归 3b——几何侧 customDepthMaterial 只透传引用
 *      〔资产入口〕）；果不建模（裁定 5——四源无观果肯定句 + 花身份主导第十
 *      例）、无 winter 卡（裁定 7——落叶季相归族门/Style 线，hibiscus/rosa
 *      同处置第五例）、无 clipped 卡（裁定 8——观花散布恒 default 主语境）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CERCIS_SLOT0_PROFILE } from './cercisShapeProfile';
import type { CercisCardPresetId } from './cercisShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, distToSegmentSq, posHash, segOf, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { ChannelSeg } from '../shared/treeGeometryMath';
import { emitBarkDomainTube, emitBarkDomainBaseCap } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）
 *  ——default/foliage 两卡源的尺寸域映射在烘焙阶段键控（双卡 rng 恒等设计③）。 */
interface CardCandidate {
  center: THREE.Vector3;
  /** 单叶卡根→尖方向（水平放射外向 + 上举——互生单叶列） */
  cardDir: THREE.Vector3;
  /** 单叶卡宽轴（全幅滚转后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：单叶卡 → leafWidth 域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（单叶卡 aspect 域——sub-1.0 近圆微宽端） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..K−1（K=12）：Mid 掩码 j%3<1 位（**仅 foliage 全叶载消费**
   *  ——default 残叶子集不进掩码流） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的中段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位）+ 簇方向（挂点枝切向）+ 半径 + 顶位标记（spread=1 生成位
 *  ——近顶残留幼叶承接〔残叶富集位〕） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；残叶掩码富集标记，零 rng 固定派生） */
  isTip: boolean;
}

/** 干生束皮面站位（挂点第五式的载体账——主干/老枝/幼枝皮面 t 子站位采样；
 *  **零 rng 派生源**：站位自骨架站点插值，入选/方位/尺寸全 posHash） */
interface FascicleStation {
  /** 枝级（0 = 基干〔主干密带〕/ 1–4 = L1–L4〔老枝中带 → 幼枝端稀带〕） */
  level: number;
  point: THREE.Vector3;
  /** 站位处管半径（米——贴皮微距的基） */
  radius: number;
  /** 站位处枝切向（单位向量——束面长轴/外倾基向） */
  tangent: THREE.Vector3;
}

/** 干记录（多干骨架账目——Structure 测试的基盘起源/干数带/倾角带断言面） */
interface StemRecord {
  originX: number;
  originZ: number;
  /** 自垂直倾角（度——stemLean 域抽样值） */
  leanDeg: number;
  /** 干长（米，rank × 抖动后） */
  length: number;
  /** 干基半径（米） */
  baseRadius: number;
  /** 干顶 Y（世界坐标 = 贴地平移前） */
  topY: number;
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 干生束站位表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number;
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  stems: StemRecord[];
  /** 干生束皮面站位表（preset/档位无关——骨架涌现后统一派生） */
  fascicleStations: FascicleStation[];
  /** 逐级皮面站位子站数（账目：站位密度场的分母侧） */
  fascicleSubstations: number[];
  levelBranches: number[]; // [基干, L1, L2, L3, L4] = [6, 18, 36, 72, 144]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面密丛段断言面——首过渡 ts 0.16 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface CercisGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 单叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 近零残叶
     *  子集〔先花后叶裸枝相〕；foliage = 全存活集；Low：default 恒 0〔裸枝相
     *  叶壳归零〕/ foliage = 簇心代表叶壳） */
    leafCards: number;
    leafTriangles: number;
    /** 干生束卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；foliage 恒 0〔结构性
     *  保证〕；Low default = 束面壳卡人口〔隔 2 取 1〕） */
    fascicleCards: number;
    fascicleTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: CercisCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2, L3, L4] = [6,18,36,72,144]）+ L1 挂点 Y（近地面密丛段
     *  断言面） */
    stems: StemRecord[];
    levelBranches: number[];
    levelMeanStartRadius: number[];
    l1AttachYs: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——外密内疏
     *  的结构化证据（两卡源同账——骨架/通透不读 preset） */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip——残叶富集面） */
    clusters: {
      level: number;
      attachX: number;
      attachY: number;
      attachZ: number;
      cx: number;
      cy: number;
      cz: number;
      radius: number;
      dirX: number;
      dirY: number;
      dirZ: number;
      tip: boolean;
    }[];
    clustersCulled: number;
    /** 逐簇烘焙叶卡数（索引对齐 clusters——default 残叶 / foliage 全叶 / Low 叶壳）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——叶卡 rhat / 束卡与壳卡恒 1.0〔皮面
     *  站位 = 外壳位〕） */
    cardRhat: number[];
    /** 干生束密度场账目（反向梯度断言面——挂点第五式身份核心）：
     *  slotsByLevel = 逐级皮面站位槽数（子站位 × 环方位槽）；selectedByLevel =
     *  逐级 posHash 入选数（主干密 → 老枝中 → 幼枝端稀）；substations = 逐级
     *  子站位采样数 */
    fascicleSlotsByLevel: number[];
    fascicleSelectedByLevel: number[];
    fascicleSubstations: number[];
    /** 逐烘焙束卡账（对齐束卡烘焙序——贴皮派生/仰角/枝级断言面）：站位点 +
     *  站位管半径 + 卡中心 + 仰角（度）+ 枝级 */
    fascicleCardsAccount: {
      level: number;
      sx: number; sy: number; sz: number; sr: number;
      cx: number; cy: number; cz: number;
      tiltDeg: number;
    }[];
  };
}

// ── 紫荆骨架姿态常量（euonymus/…/camellia 整体复制——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.43 / 下垂 ×t×0.18
 *  ——「V 形冠肩拱」的确定性零 rng 漂移；与 levels.arch 枝级外拱两段共构 V 形
 *  丛拱语言；**0.43 = 3a 探针定档**〔族值 0.55 按 segs 6/5 段数比收档——本例
 *  segs 6 档（干生花站位分辨率）下 0.55 的逐段方向累积使涌现 w/h 1.26–1.32
 *  越族带上界 1.22，收至 0.43 后入带〔实测带 0.82–1.20——开展端 slot-2/6/7
 *  上沿余量 ≥0.02〕；curve 语义读向不变——外拱幅度由段数补偿〕） */
const STEM_ARCH_OUT = 0.43;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.14 斜出 → L4 0.26 末级外拱〔「V 形丛冠收缘外拱」的枝级梯度——
 *  camellia 同构〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.76 = 3a 探针定档**〔族值：rosa 0.66
 *  / hibiscus 0.74 / rhododendron 0.70 / camellia 0.70——本例扇形开张谱
 *  （stemLean 10–16° 域宽于 camellia 6–13°）垂直折损更深，初值 0.70 实测
 *  slot-0 涌现 2.97 = 锚 3.2 的 −7.2%〔w/h 同时越族带〕，随枝群垂直化
 *  （CHILD_H_MIX 0.62→0.52）回调 0.76；探针实测 slot-0 涌现 ⊂ 锚 3.2 ±10%
 *  宽带，越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.76;

/** 干基半径域（比例——×树高）：3.2m 档多干细干 Ø 1.6–3.6cm（NC State
 *  "Slender" 嫩枝 + 主干细读向 + 多干扇形开张干径带的工程干径档——camellia
 *  2.5m 档 Ø 1.2–2.6cm 体量同比放大；DBH Unknown——工程设定；rank 起径乘子
 *  另乘；slot-5 大体量 4.35m 档 Ø 2.2–4.8cm——干径随树高同比） */
const STEM_BASE_R_MIN = 0.0032;
const STEM_BASE_R_SPAN = 0.0034;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：L1 0.32 上冠长枝
 *  + L2 0.44 + L3 0.58 + L4 0.62 末级枝端梢渐次延长〔沿枝全枝散生簇位列的
 *  长度源〕；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的微上举） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（多干扇形开张丛的枝级侧：水平分量 **0.44**〔V 形
 *  开张的枝级外摊读向——族默认 0.8 之下的外摊收档；**3a 探针回调 0.62→0.52→
 *  0.44**：扇形开张谱（stemLean 10–19° + curve 0.36）干姿外摊已深，两次探针
 *  实测涌现 w/h 1.27–1.31 均越族带上界 1.22，枝级外摊两轮收档后入带——
 *  V 形开张主相由干姿承载不破读向，camellia slot-1 越带回调同法〕× 上举
 *  0.40–0.60〔枝梢上举——幼枝端稀带的姿态侧 + 垂直效率补偿〕；与
 *  stemLean/stemCurve 共构物理冠幅） */
const CHILD_H_MIX = 0.44;
const CHILD_UP_MIN = 0.4;
const CHILD_UP_SPAN = 0.2;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域
 *  下段生效；本种 0.42 中位偏下 = V 形开张下段通透带的密度场侧） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 互生单叶列卡语言常量（hibiscus/…/camellia 单叶先例承接——冻结接口的
//    几何实现位；数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节
//    姿态常量） ──

/** 黄金角互生螺旋方位抖动 ±0.35 rad（≈±20°——互生螺旋可读优先的中档抖动；
 *  方位公式本身零 rng——互生螺旋是身份信号〔单侧序列无对生镜像对〕） */
const ALTERNATE_JITTER = 0.35;
/** 簇形球面抖动幅度（单叶列自然不齐 + 竖向错位防 z-fighting——单叶全幅滚转的
 *  机制配额） */
const FOLIAGE_WOBBLE = 0.16;
/** 单叶面上举分量（卡尖沿水平放射向的竖向偏置基——纸质大叶摊开受光读向）+
 *  外拱垂（r̂ 线性增长的下垂项：内位上举 0.28 → 外位 r̂=1 净 0.16 上举
 *  〔平展微垂梯度——纸质心形大叶摊开的自然统计面〕；确定性零 rng〔r̂ 已抽样值
 *  复用〕） */
const LEAF_PLANE_LIFT = 0.28;
const LEAF_ARCH_DROOP = 0.12;
/** 卡根水平外伸 cap（米）：卡根水平外伸 r̂×簇半径 的钳制上限（大卡档
 *  0.055–0.095 宽 × 0.88–0.96 近圆比 → 卡长 0.048–0.091——外伸 ≤ 簇半径×~1
 *  的节位放射位；**0.10 = 3a 探针定档**〔簇域上界 0.109 之内——w/h 越带
 *  回调的卡侧配额〕；外位卡随簇壳摊开〔M14 冠盒填充主杠杆之一〕；确定性
 *  后映射零 rng——簇记录 radius 不动〔簇级抑制/通透判定几何不变 ⇒ 计数
 *  结构性不动〕，仅烘焙卡位收束） */
const LEAF_OUTREACH_CAP = 0.1;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 干生束卡语言常量（挂点第五式——cauliflory 族内首例；冻结接口 1 的几何
//    实现位。数值依据 Spec §干生花账目：花簇生于老枝与主干〔FOC "2-10-
//    clustered on old branches or especially on trunk"＝FRPS 直句〕+ 花梗
//    3–9mm〔FOC＝FRPS 逐字〕+ 花长 1–1.3cm〔族内最小花档——朵级统计 SDF 档，
//    裁定 1〕+ 反向梯度密度带〔FRPS「尤以主干上花束较多，越到上部幼嫩枝条则
//    花越少」直句〕） ──

/** 干生束皮面站位子采样间距（米，沿管轴）——主干密带的站位分辨率（束簇在干上
 *  的实际间距 ~5–15cm 读向的工程档）；子站数 clamp [1, 24]/管 */
const FASCICLE_SPACING_M = 0.1;
const FASCICLE_MAX_SUBSTATIONS = 24;
/** 站位 t 域（沿管弧长——避开基盖段与枝梢末端口；上端 0.98 = 枝端近顶位
 *  〔Low default 顶向覆盖的束位配额〕） */
const FASCICLE_T_MIN = 0.12;
const FASCICLE_T_MAX = 0.98;
/** 逐级环方位槽数（干 3——主干密带环向分辨率；L1/L2 2——老枝中带；L3/L4 1
 *  ——幼枝端稀带单槽） */
const FASCICLE_AZ_SLOTS = [3, 2, 2, 1, 1] as const;
/** **反向梯度密度带**（逐级入选率——posHash < rate 即入选，零 rng）：主干 0.75
 *  密 → L1 0.52 / L2 0.36 老枝中 → L3 0.16 / L4 0.055 幼枝端稀（FRPS「尤以
 *  主干上花束较多，越到上部幼嫩枝条则花越少」直句的工程密度带——**挂点语义
 *  与族内前四式全部相反**；束人口档 ≈430–530〔slot-0 实测回填基线〕——profile
 *  预记 220–420 的上调 = Mid 带下限对账驱动〔「预算余量内上调束卡人口」授权
 *  位〕，花被覆读向 = 束密上探端记档） */
const FASCICLE_RATE = [0.75, 0.52, 0.36, 0.16, 0.055] as const;
/** 束卡宽域（米）——束展布推导：3–8 朵 × 朵径 1–1.3cm 的束径带 0.032–0.048
 *  （profile 模块头初值；**冻结接口 2 派生源——单域直取中值 0.04〔沿
 *  CAMELLIA_FLOWER_CARD_W_MID DAG〕） */
const FASCICLE_CARD_W_MIN = 0.032;
const FASCICLE_CARD_W_SPAN = 0.016; // → 0.048（束展布上界）
/** 束面近圆比域（束级统计面的逐卡微变幅——朵级统计 SDF 档近方卡） */
const FASCICLE_RATIO_MIN = 0.9;
const FASCICLE_RATIO_SPAN = 0.2; // → 1.1
/** 束面仰角域（度，自水平向上——**贴生外倾微仰**）：束面沿枝切向外倾的工程带
 *  **+8°–+35°**（camellia 贴枝第三式 R2 终值带直接消费——平视/近帧视线投影
 *  因子 ≥0.96；外倾基向 = 皮面站位环方位〔径向外指〕；posHash 确定性散列逐卡
 *  派生，零 rng） */
const FASCICLE_TILT_MIN_DEG = 8;
const FASCICLE_TILT_SPAN_DEG = 27;
/** 贴皮微距上界（米——花梗 3–9mm 近无梗贴生的工程账：束心 = 皮面 + 管半径 +
 *  1.8–6mm〔0.3–1.0 变幅〕；防贴面 z-fighting 的最小净空） */
const FASCICLE_HANG = 0.006;
/** 干生束派生盐（五通道错开：入选 / 环方位 / 束宽 / 仰角 / 近圆比 + 残叶掩码） */
const FASCICLE_PICK_SALT = 29.3;
const FASCICLE_AZ_SALT = 31.7;
const FASCICLE_W_SALT = 37.9;
const FASCICLE_TILT_SALT = 41.3;
const FASCICLE_RATIO_SALT = 43.1;
const FASCICLE_HANG_SALT = 5.9;

// ── 近零残叶掩码常量（default 裸枝满花相的叶面承诺位——先花后叶时序首例） ──

/** 残叶稀疏掩码（存活集内 posHash < rate 保留——**嫩枝端富集**：FRPS「嫩枝
 *  或幼株上的花则与叶同时开放」的最小残留面读向；rate = base + extra×tipness，
 *  tipness = L4 末级 0.55 + 顶位簇 0.45——L3 非顶 0.05 / L4 非顶 0.083 / L4
 *  顶位 0.127 ⇒ 全株 ≈5–8%〔模块头预记带；3a/3c 基线帧判读定档——探针实测
 *  回填〕；零 rng 消费后映射） */
const RESIDUAL_BASE = 0.05;
const RESIDUAL_TIP_EXTRA = 0.06;
const RESIDUAL_SALT = 47.9;

/**
 * 束卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口）：
 * = (束卡宽下限 + 上限) / 2 = (0.032 + 0.048) / 2 = **0.04**（单域直取中值
 * ——沿 CAMELLIA_FLOWER_CARD_W_MID / rosa / hibiscus / rhododendron 同型
 * DAG：单源 = 本文件两域常量；派生非双写；profile 模块头「束卡宽单源
 * CERCIS_FASCICLE_CARD_W_MID 由 3a 几何导出」的兑现位）；3b 方案 A 横向重建
 * s = dot(position, normalize(cross(UP, 束面法线))) / 本值 的归一分母 import
 * 消费（pittosporum / … / camellia 同型第八例后本例：单源在几何，禁双写禁
 * 硬编码）。
 */
export const CERCIS_FASCICLE_CARD_W_MID = (FASCICLE_CARD_W_MIN + (FASCICLE_CARD_W_MIN + FASCICLE_CARD_W_SPAN)) / 2;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第八→九数据点：阈值 3.0 / 6.0 承
//    pittosporum/…/camellia 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间
 *  坐标**（r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶
 *  SDF 卡心居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：束卡根 3.0 → 束卡尖
 *  5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**（posHash
 *  派生卡内 6 顶点同值——花木族花/果卡契约；横向空间坐标由 3b 方案 A 位置
 *  投影重建——与单叶卡 u 分立双契约） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序） ──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1, L2, L3, L4]（High = profile 原值；Mid/Low 原段 + 站点抽稀） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1–L4 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=12 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%3<1〔12 选 4 = 33%〕；**仅 foliage 全叶载消费**——default
   *  残叶子集 = 最小身份集不进掩码流〔减载型双卡的 Mid 语义：default Mid 卡集
   *  = High 卡集恒等，Mid ⊂ High 逐位子集仍严格成立〕；候选生成/通透过滤/
   *  rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡与束卡全人口（候选/过滤/束位派生照常）——
   *  default = 束面壳卡隔 fascicleShellStride 取 1（干生束位站位表驱动——
   *  花雾远读承载；**叶壳归零**：default 裸枝相无叶幕，绿叶冠壳会顶替花雾
   *  身份）/ foliage = 隔 leafShellStride 簇发射簇心代表叶壳（交叉双竖卡） */
  shellCards: boolean;
  leafShellStride: number;
  fascicleShellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_cercis.asset〔收尾 Step 交付〕；48 组合全表锁见
 * cercisLod 分件与基线 JSON 成员行）：
 * - High 皮 4644（拓扑恒等不动：基盖 36 + 基干 432 + L1 720 + L2 864 + L3 864
 *   + L4 1728）；Mid 皮 1188 = 基盖 36 + 基干 216 + L1 360 + L2 576（径向原段
 *   + 站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距亚像素——族
 *   判据〕）；Low 皮 612 = 基盖 36 + 基干 216 + L1 360（基干 + L1 极简管——
 *   族「基干 + L1」Low 骨架位）。
 * - Mid 卡 = foliage：High 存活卡 × 掩码率（j % 3 < 1——12 选 4 = 33%）；
 *   default：身份集不掩码（残叶子集 + 束卡全人口——Mid 卡集 = High 卡集）。
 * - Low 卡 = **双卡分源壳模式**：default 束面壳卡隔 2 取 1（花雾远读承载——
 *   观花资产花面壳卡唯一远读承载判例第五例；**本例差分 = 叶壳归零**：裸枝
 *   相的绿叶冠壳会顶替花雾身份〔残叶近零相在 Low 壳档的表达位即束面壳卡
 *   本身〕）⇒ **Low 双卡几何互异最强化端**（卡种人口全异）；foliage 隔簇
 *   叶壳 stride 3（簇位 648 的 Low 壳账吸收——camellia 修复轮同值）；壳卡
 *   零 rng ⇒ Low 双卡 rng 消费仍逐位恒等。
 */
function lodPlanFor(profile: ShrubShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）
    return {
      radial: [profile.stems.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1, 1, 1],
      emitTube: [true, true, true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
      leafShellStride: 1,
      fascicleShellStride: 1,
    };
  }
  if (level === 'mid') {
    // 径向 6/5/4 原段 + 隔 1 抽 1（曲线弦近似）+ L3/L4 末梢管不发射（末梢
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%3<1（12 选
    // 4 = 33%——**仅 foliage 全叶载消费**；default 身份集不掩码）
    return {
      radial: [6, 5, 4, 3, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, false, false],
      cardEmitEvery: 3,
      cardEmitKeep: 1,
      shellCards: false,
      leafShellStride: 1,
      fascicleShellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 612；L2–L4 不发射
  // 〔递归照常走完消费 rng/派生簇位/卡候选/束位〕）；冠层转壳卡模式——**双卡
  // 分源**：default 束面壳卡隔 2 取 1（花雾远读承载 + 叶壳归零——裸枝相身份）
  // ∥ foliage 隔簇叶壳 stride 3（交叉双竖卡——camellia 修复轮壳账同值）
  return {
    radial: [6, 5, 4, 3, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    leafShellStride: 3,
    fascicleShellStride: 2,
  };
}

/** Low 叶壳卡半幅余量（米）：互生单叶大卡自簇心的常态伸出 ≈ r̂×簇半径 +
 *  卡半宽（0.055–0.095 宽 × 0.88–0.96 近圆比——大卡档半宽上界 0.0475）——
 *  0.048 = 卡半宽上界代表域（壳吞并簇半径 + 半宽伸出；**竖向居中锚定**下壳卡
 *  不涨出 High bbox，极值叶尖仍由 High 决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.048;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [0.88, 0.96] 单源，
 *  壳卡与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((0.88 + 0.96) / 2);

// ── 卡发射（组 1——单叶卡 v∈[0.0,2.97] / 束卡 v∈[3.0,5.95]；两卡种同
//    emitCardSpatial 顶点流，u 语义按卡种分域：单叶 = 横向 0–1 空间坐标 / 束
//    卡 = 逐卡相位） ──

/**
 * 干生束卡派生（**零 rng 确定性函数**——挂点第五式的实现核心；High 烘焙卡与
 * Low 束面壳卡同派生源——档间束位一致）：
 * - 皮面站位（station）：沿管轴 t 子采样点 + 该处管半径 + 枝切向；
 * - 外倾基向 = 站位环方位径向（u1 = tangent×UP、u2 = tangent×u1 的环基——
 *   posHash 环方位角；近铅垂切向的确定性回退 u1 = (1,0,0)）；
 * - 束心 = 站位点 + 外倾基向 × (管半径 + 贴皮微距 1.8–6mm)（花梗 3–9mm 近
 *   无梗贴生——防贴面 z-fighting 的最小净空）；
 * - 束面朝向 = 外倾基向 × 仰角 +8°–+35°（贴生外倾微仰——camellia 贴枝第
 *   三式 R2 终值带对位；posHash 仰角散列）；面内长轴 = 枝切向的面内分量
 *   （束沿枝轴展布读向——干生束沿枝密生的相）；
 * - 束卡宽 = 0.032–0.048 × 近圆比 0.9–1.1（posHash 尺寸散列——束展布带）。
 * 返回 { pos, axis, l, w, tiltDeg, width, len }（u = 逐卡相位 =
 * shellCardRandOf——High/Low 同值双档一致）。
 */
function fascicleCardOf(
  station: FascicleStation,
  azIndex: number,
): {
  pos: THREE.Vector3;
  axis: THREE.Vector3;
  l: THREE.Vector3;
  w: THREE.Vector3;
  tiltDeg: number;
  width: number;
  len: number;
  cardRand: number;
} {
  const { point, radius, tangent } = station;
  // 环方位基（u1 = tangent×UP 水平基；u2 = tangent×u1——近铅垂回退 (1,0,0)）
  let u1 = tangent.clone().cross(UP);
  if (u1.lengthSq() < 1e-6) u1 = new THREE.Vector3(1, 0, 0);
  u1.normalize();
  const u2 = tangent.clone().cross(u1).normalize();
  // 环方位角（posHash——每站位每方位槽独立通道）
  const az = posHash(point.x, point.y, point.z, FASCICLE_AZ_SALT + azIndex * 13.7) * Math.PI * 2;
  const outward = u1.clone().multiplyScalar(Math.cos(az)).add(u2.clone().multiplyScalar(Math.sin(az))).normalize();
  // 贴皮微距（花梗 3–9mm 贴生——0.3–1.0 变幅）
  const hang = FASCICLE_HANG * (0.3 + 0.7 * posHash(point.x, point.y, point.z, FASCICLE_HANG_SALT + azIndex * 7.3));
  const pos = point.clone().addScaledVector(outward, radius + hang);
  // 仰角（贴生外倾微仰 +8°–+35°——posHash 散列）
  const tiltDeg = FASCICLE_TILT_MIN_DEG + posHash(point.x, point.y, point.z, FASCICLE_TILT_SALT + azIndex * 3.1) * FASCICLE_TILT_SPAN_DEG;
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const axis = outward.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(UP, Math.sin(tilt)).normalize();
  // 面内长轴 = 枝切向的面内分量（束沿枝轴展布）；宽轴 = axis × l
  const l = tangent.clone().addScaledVector(axis, -tangent.dot(axis)).normalize();
  const w = axis.clone().cross(l).normalize();
  // 束卡尺寸（posHash 散列——束展布带 × 近圆比）
  const width = FASCICLE_CARD_W_MIN + posHash(point.x, point.y, point.z, FASCICLE_W_SALT + azIndex * 5.9) * FASCICLE_CARD_W_SPAN;
  const ratio = FASCICLE_RATIO_MIN + posHash(point.x, point.y, point.z, FASCICLE_RATIO_SALT + azIndex * 11.3) * FASCICLE_RATIO_SPAN;
  const len = width * ratio;
  const cardRand = shellCardRandOf(point.x, point.y, point.z, azIndex + 4);
  return { pos, axis, l, w, tiltDeg, width, len, cardRand };
}

/**
 * 干生束皮面站位采样（**零 rng**——骨架站点插值）：沿管轴 t ∈ [0.12, 0.95]
 * 均匀子采样（间距 0.10m，clamp [1, 24] 站/管），每站记 {点, 管半径, 枝切向}。
 */
function collectFascicleStations(
  ctx: BuildCtx,
  level: number,
  pts: THREE.Vector3[],
  radii: number[],
  length: number,
  pointAt: (t: number) => THREE.Vector3,
): void {
  const substations = Math.max(1, Math.min(FASCICLE_MAX_SUBSTATIONS, Math.round(length / FASCICLE_SPACING_M)));
  ctx.fascicleSubstations[level]! += substations;
  for (let k = 0; k < substations; k++) {
    const t = FASCICLE_T_MIN + ((FASCICLE_T_MAX - FASCICLE_T_MIN) * k) / Math.max(1, substations - 1);
    const idx = t * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(idx));
    const point = pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    const radius = THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
    const tAhead = Math.min(1, t + 0.05);
    const tBehind = Math.max(0, t - 0.05);
    const tangent = pointAt(tAhead).sub(pointAt(tBehind)).normalize();
    ctx.fascicleStations.push({ level, point, radius, tangent });
  }
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步
 *  游走 + 末级外拱下垂偏置（levels[].arch 沿 t 增强——「V 形丛冠收缘外拱」的
 *  枝级梯度）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 ×
 *  LEVEL_END_TAPER；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；
 *  **末两级簇位**（L3 次级承 clustersL3 组 / L4 末级承 clustersL4 组——4
 *  级链下末两级 = L3/L4）：黄金角互生单叶列候选〔簇平面基 = 水平面（φ_j =
 *  j×黄金角 + 抖动单侧序列——互生第七例）〕；通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]
 *  ——「逐过渡级一项」契约的正确过渡消费；nandina/…/camellia 修正位沿用）。
 *  **沿枝全枝散生读向**（裁定 4：紫荆叶互生全枝散生〔FOC 属句 + lf1 互生
 *  错位全枝判读 vs 杜鹃枝端簇生〕——挂点 t 域中段带 clusterInnerStartL3/L4
 *  = 0.34/0.40 + 末位簇 = 枝端顶位〔幼枝端稀带 + 近顶残留幼叶承接位〕；生成
 *  序枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位。
 *  **干生束站位采集**（零 rng——挂点第五式载体：每枝沿轴子站位采样入
 *  ctx.fascicleStations）。
 *  LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按
 *  lod 计划抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略
 *  消费）。
 */
function growBranch(
  ctx: BuildCtx,
  rng: () => number,
  profile: ShrubShapeProfile,
  lod: LodEmissionPlan,
  level: number,
  start: THREE.Vector3,
  dirIn: THREE.Vector3,
  length: number,
  startR: number,
  phase: number,
): void {
  const spec = profile.levels[level]!;
  // 末径锥度 + 细梢下限：endR ∈ [梢下限, startR]——下限不反超起径（4 级链细梢
  // 级起径 ~1.0–1.4mm < 家族梢下限 2.5mm 的场景下保持恒径发丝梢，禁倒挂锥度）
  const endR = Math.min(startR, Math.max(startR * LEVEL_END_TAPER, 0.0025));
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  let d = dirIn.clone().normalize();
  // 末级外拱外向基向（枝基水平径向——近铅垂枝的确定性回退）
  const outDir = new THREE.Vector3(dirIn.x, 0, dirIn.z);
  if (outDir.lengthSq() < 1e-6) outDir.set(1, 0, 0);
  outDir.normalize();
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.008));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——「V 形丛冠收
      // 缘外拱」梯度〔**L4 wander 0.16 zigzag 抬档**——之字嫩端〕；确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }

  // 管发射按档位计划：未发射级（Mid L3/L4、Low L2–L4）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[1 + level]!) {
    emitBarkDomainTube(ctx.bark, thinStations(pts, lod.stationStep[1 + level]!), thinStations(radii, lod.stationStep[1 + level]!), lod.radial[1 + level]!);
  }
  ctx.levelBranches[1 + level]!++;
  ctx.levelRadiusSum[1 + level]! += startR;
  ctx.maxY = Math.max(ctx.maxY, pts[pts.length - 1]!.y);

  const radiusAt = (t: number): number => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
  };
  const pointAt = (t: number): THREE.Vector3 => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
  };

  // ── 干生束皮面站位采集（零 rng——主干密/老枝中/幼枝端稀的载体位）──
  collectFascicleStations(ctx, 1 + level, pts, radii, length, pointAt);

  // ── 末两级簇位（level 2 = L3 次级〔clustersL3 组〕/ level 3 = L4 末级
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔残叶富集标记〕；生成序枝端簇
  //    优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    // 水平面基（簇平面 = 水平面——互生单叶列方位律）：u1 = 分枝相位角水平基（逐级
    // 黄金角步进相位错开 = 沿枝互生叶列读向）、u2 = UP×u1
    const u1 = new THREE.Vector3(Math.cos(phase), 0, Math.sin(phase));
    const u2 = new THREE.Vector3(-u1.z, 0, u1.x);
    /** 黄金角互生螺旋步进（config childPlan[level].phaseStep——「叶互生」FOC
     *  属句叶序读向的级内方位律；互生第七例） */
    const phaseStep = profile.childPlan[level]!.phaseStep;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，顶位——残叶富集标记），其余自 inner
      // 起均匀散布（+抖动）——**沿枝全枝散生读向**（中段带 0.34/0.40）；生成序
      // 枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（t 端点自动退化为单侧差分）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 次级乘子 × 挂簇枝长比例上限 cap（rng 先消费再 cap——
      // 消费次数恒定；簇尺度随枝条活力 + 同枝簇间间隙保证）
      const radius = Math.min(
        (profile.clusterRadiusMin + rng() * profile.clusterRadiusSpan) * (isLastLevel ? 1 : profile.clusterRadiusScaleL3),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点位（贴枝语义——shrub 契约无 clusterForwardOffset）
      const center = attach.clone();
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（跨枝
      // 拓扑共位——后生成者让位）；簇位与候选 rng 仍无条件消费（确定性纪律）
      let kept = true;
      for (const k of ctx.clusters) {
        if (center.distanceTo(k.center) < profile.clusterMinSeparation * (radius + k.radius)) {
          kept = false;
          break;
        }
      }
      const clusterIndex = ctx.clusters.length;
      const isTip = i === clusterCount - 1; // 顶位（spread=1——残叶富集标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 黄金角互生螺旋方位：φ_j = j×黄金角 + 抖动（「叶互生」的簇内方位落地——
        // **单侧序列**：对列卡 ±s 镜像对的互生改写位；**方位公式零 rng**，jitter
        // 每候选恰 1 次）
        const phi = j * phaseStep + jitter(rng, ALTERNATE_JITTER);
        const wobble = randUnit(rng); // 2 次（单叶列自然不齐的球面抖动——防 z-fighting）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——互生叶位宽域平摊（簇心 = 节位）
        const rhat =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        // 单叶偏移方向：水平面放射 + 抖动（互生单叶列——水平基）
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
          .normalize();
        // 卡根外伸钳制（大卡外伸 cap）：外伸 > 0.11m 的卡根收束（确定性后映射零
        // rng——簇记录/通透判定不读钳制值）
        const cardCenter = center.clone().addScaledVector(offsetDir, Math.min(rhat * radius, LEAF_OUTREACH_CAP));
        // 卡尖方向：水平放射外向 + 上举基 + 外拱垂（r̂ 线性——内位上举 0.28 →
        // 外位净 0.16 上举的自然梯度〔纸质大叶摊开受光〕；确定性零 rng）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(LEAF_PLANE_LIFT - rhat * LEAF_ARCH_DROOP))
          .normalize();
        // 卡宽轴：水平 ⊥ 放射向 + **单叶全幅滚转 [0,π)**（单叶自由扭转语言——
        // 单叶无羽列同面约束，全幅出面防 z-fighting）
        const side0 = cardDir.clone().cross(UP);
        const rollU = rng() * Math.PI; // 1 次（全幅抽样——单叶自由扭转）
        const side = side0.lengthSq() < 1e-4
          ? new THREE.Vector3(1, 0, 0)
          : side0.applyAxisAngle(cardDir, rollU).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v=0 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；存 u 值不
        // 落域——双卡源共用同消费流（尺寸域映射在烘焙阶段按角色键控）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位/变奏）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            cardDir,
            side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位——仅 foliage 消费）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）；**过渡计划 = childPlan[level+1]**（「逐过渡级一项」契约
  // 的正确索引——干→L1 用 [0]〔主干段〕、L1→L2 用 [1]、L2→L3 用 [2]、L3→L4 用
  // [3]；枝级展开 [6,18,36,72,144] 与 profile 算术逐位一致的结构性保证）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level + 1]!;
    for (let i = 0; i < plan.ts.length; i++) {
      const t = Math.min(1, plan.ts[i]! + jitter(rng, 0.05));
      const attach = pointAt(t);
      const attachR = radiusAt(t);
      const isTip = plan.ts[i] === 1.0;
      // 挂点父向（局部切向——侧枝混合用）
      const tTan = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = phase;
      if (isTip) {
        // 延伸枝：延续父向 + 轻微上扬与游走（延伸链——上段微拱的顶续位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角黄金角步进展开（「叶互生」级内方位律——互生单叶列
        // 节位；二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(CHILD_H_MIX)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[level]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        level + 1,
        attach,
        childDir,
        length * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[level]!,
        childPhase,
      );
    }
  }
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：**多干扇形开张 V 形丛发射**（6 干自基盘圆域发射 → 扇形开张谱倾角
 * 〔stemLean 10–16°〕+ 外拱〔stemCurve 0.32〕→ 首过渡 ts [0.16, 0.52, 1.0]
 * 三挂点 → L1–L4 四级链）→ 末两级（L3/L4）中段簇位（648 位——沿枝全枝散生
 * 读向）→ K12 黄金角互生单叶列水平放射候选 → 通透过滤（通道 + natural 密度场
 * 〔恒 natural——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**
 * （foliage 全单叶大卡 ∥ default 近零残叶子集 + 干生束卡〔反向梯度密度带内
 * posHash 入选——主干密→老枝中→幼枝端稀〕）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式
 * 传槽 profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不
 * 改骨架决策/rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（裸枝满花
 * 身份卡——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计
 * ①②③）。
 */
export function buildCercisGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = CERCIS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: CercisCardPresetId = 'default',
): CercisGeometryResult {
  const lod = lodPlanFor(profile, level);
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    stems: [],
    fascicleStations: [],
    fascicleSubstations: [0, 0, 0, 0, 0],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    l1AttachYs: [],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全株形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 3.2 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 大卡外伸共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干扇
  //    形开张谱后外拱〔stemLean 10–16° + stemCurve 0.32——hab2「数干自基部
  //    扇形开张」V 形冠双问的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（扇形开张谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——多干扇形开张的倾角侧
    const dirH = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    let d = dirH.clone().multiplyScalar(Math.sin(lean)).add(UP.clone().multiplyScalar(Math.cos(lean))).normalize();
    const outDir = dirH.clone(); // 干外拱外向基向（自基盘外指——逐干常量）
    const stemPts: THREE.Vector3[] = [];
    const stemRadii: number[] = [];
    const topR = baseR * STEM_TOP_TAPER;
    let p = origin.clone();
    for (let s = 0; s <= profile.stems.segs; s++) {
      const t = s / profile.stems.segs;
      stemPts.push(p.clone());
      const taper = baseR + (topR - baseR) * t;
      const flare = 1 + STEM_BASE_FLARE * Math.exp(-t * 7); // 根部轻度张拉
      stemRadii.push(Math.max(taper * flare, 0.002));
      if (s < profile.stems.segs) {
        d.add(randUnit(rng).multiplyScalar(profile.stems.wander)).normalize();
        // 干外拱：漂移随 t 增强（V 形冠肩拱位；确定性零 rng）
        d.addScaledVector(outDir, profile.stemCurve * t * STEM_ARCH_OUT).addScaledVector(UP, -profile.stemCurve * t * STEM_ARCH_DROOP);
        p = p.clone().addScaledVector(d, stemLen / profile.stems.segs);
      }
    }
    emitBarkDomainTube(
      ctx.bark,
      thinStations(stemPts, lod.stationStep[0]!),
      thinStations(stemRadii, lod.stationStep[0]!),
      lod.radial[0]!,
    );
    emitBarkDomainBaseCap(ctx.bark, stemPts[0]!, stemRadii[0]!, lod.radial[0]!);
    ctx.levelBranches[0]!++;
    ctx.levelRadiusSum[0]! += baseR;
    ctx.maxY = Math.max(ctx.maxY, stemPts[stemPts.length - 1]!.y);
    ctx.stems.push({
      originX: origin.x,
      originZ: origin.z,
      leanDeg,
      length: stemLen,
      baseRadius: baseR,
      topY: stemPts[stemPts.length - 1]!.y,
    });

    /** 干半径插值（挂点处子枝起径连续源） */
    const stemRadiusAt = (t: number): number => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(stemRadii[s]!, stemRadii[s + 1]!, idx - s);
    };
    const stemPointAt = (t: number): THREE.Vector3 => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return stemPts[s]!.clone().lerp(stemPts[s + 1]!, idx - s);
    };

    // ── 干生束皮面站位采集（主干密带——level 0；零 rng）──
    collectFascicleStations(ctx, 0, stemPts, stemRadii, stemLen, stemPointAt);

    // ── 首过渡干→L1（childPlan[0]：ts [0.16, 0.52, 1.0] 三挂点——0.16 近地面
    //    密丛段〔族谱系 euonymus 0.14–0.18 近地面带内——多干丛近地面分枝身份
    //    轴〕+ 0.52 冠中补充分枝位〔V 形开张冠沿干散布的中段叶幕入口——
    //    camellia 冠中加密同法；foliage 全叶载的中段实现位〕+ 末位 1.0 延伸
    //    延续枝〕──
    const plan = profile.childPlan[0]!;
    for (let c = 0; c < plan.ts.length; c++) {
      const t = Math.min(1, plan.ts[c]! + jitter(rng, 0.05));
      const attach = stemPointAt(t);
      const attachR = stemRadiusAt(t);
      const isTip = plan.ts[c] === 1.0;
      const tTan = stemPointAt(Math.min(1, t + 0.15)).sub(stemPointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = az;
      if (isTip) {
        // 延伸枝：延续干向 + 轻微上扬与游走（多干即骨架无领导位的顶续长）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 上冠侧枝：黄金角步进 + 开散混合（V 形开张上段填充）；记账挂点（**近地面
        // 密丛段断言面**——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非
        // 分枝位）
        ctx.l1AttachYs.push(attach.y);
        childPhase = az + c * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(CHILD_H_MIX)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[0]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        0,
        attach,
        childDir,
        stemLen * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[0]!,
        childPhase,
      );
    }

    // 枝干通道：基干基段保护带（初方向直线近似——密丛下段通透带的通道侧）：通道
    // 半径 channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立骨架
    // 枝通道位。半径沿段收窄（基带全幅 → 段末 0.35×——通透带读向集中在干基，
    // 裙幅段释放）
    const protectDir = d.clone().normalize();
    const protectLen = stemLen * profile.channelLengthRatio;
    const midProtect = origin.clone().addScaledVector(protectDir, protectLen * 0.5);
    const endProtect = origin.clone().addScaledVector(protectDir, protectLen);
    ctx.channels.push(segOf(origin, midProtect, profile.channelRadius));
    ctx.channels.push(segOf(midProtect, endProtect, profile.channelRadius * CHANNEL_TAPER_END));
  }

  // ── 冠参考系（密度场判定基准——骨架涌现，不读 preset）：丛心/半高/包络半径 ──
  const topY = ctx.maxY;
  const crownCenterY = topY * profile.clumpCenterHeight;
  const crownHalfH = topY * 0.5; // 丛发射场参考系：椭球纵域覆盖 [−0.02, 0.98]×topY
  const crownR = crownRadius * 1.06; // 叶位径向外扩余量

  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3） */
  const qOf = (c: THREE.Vector3): number => {
    const dy = (c.y - crownCenterY) / crownHalfH;
    const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
    const rShell = Math.max(shellFactor, 0.3) * crownR;
    return Math.hypot(c.x, c.z) / rShell;
  };

  // ── 通透过滤（恒 natural 密度场——通道（硬）→ 密度场（roll）；roll 每候选无条件
  //    恰 1 次——消费次数与 preset/档位/数据分支无关，冻结纪律）──
  /** natural 密度场值（壳芯梯度 × 冠顶偏置 × canopyDensity × cardKeepRatio） */
  const densityOf = (c: THREE.Vector3): number => {
    const q = qOf(c);
    let density: number;
    if (q >= profile.envelopeShellStart) density = 1;
    else if (q <= profile.envelopeCoreStart) density = profile.envelopeCoreFloor;
    else {
      density =
        profile.envelopeCoreFloor +
        (1 - profile.envelopeCoreFloor) *
          ((q - profile.envelopeCoreStart) / (profile.envelopeShellStart - profile.envelopeCoreStart));
    }
    const heightBias = 1 + profile.envelopeTopBias * ((c.y / topY) * 2 - 1); // 冠顶偏置
    return profile.canopyDensity * profile.cardKeepRatio * density * heightBias;
  };
  /** 近地面密生地板（branchDensityFloor——灌木身份轴：丛域下段 hn < 0.35 的存活
   *  阈值向 1 抬升；本种 0.42 中位偏下 = V 形开张下段通透带的密度场侧。消费后映射
   *  ——不破 rng 恒等） */
  const floorLiftOf = (c: THREE.Vector3): number =>
    profile.branchDensityFloor * Math.max(0, 1 - c.y / topY / DENSITY_FLOOR_BAND);
  const survivors: CardCandidate[] = [];
  let channelRejects = 0;
  let gradientRejects = 0;
  const qCandidates = [0, 0, 0, 0, 0];
  const qSurvived = [0, 0, 0, 0, 0];
  for (const card of ctx.candidates) {
    const c = card.center;
    const qBucket = Math.min(4, Math.floor(qOf(c) / 0.2));
    qCandidates[qBucket]!++;
    const roll = rng(); // 无条件消费（消费次数与数据分支/preset 无关——冻结纪律）
    let keep = true;
    for (const ch of ctx.channels) {
      if (distToSegmentSq(c.x, c.y, c.z, ch.ax, ch.ay, ch.az, ch.bx, ch.by, ch.bz) < ch.r2) {
        keep = false;
        channelRejects++;
        break;
      }
    }
    if (keep) {
      // natural 椭球密度场 + 近地面密生地板（阈值向 1 抬升——数据分支不回卷 rng）
      const threshold = Math.min(1, densityOf(c) + (1 - densityOf(c)) * floorLiftOf(c));
      if (roll >= threshold) {
        keep = false;
        gradientRejects++;
      }
    }
    if (keep) {
      survivors.push(card);
      qSurvived[qBucket]!++;
    }
  }

  // ── 干生束入选（反向梯度密度带——零 rng 消费后映射；挂点第五式）：
  //    逐站位 × 逐环方位槽 posHash < 逐级入选率 → 束卡人口（主干密 → 老枝中 →
  //    幼枝端稀——FRPS 直句）；default 独有消费（foliage 结构性关闭），束位派生
  //    本身零 rng ⇒ 双卡 rng 消费恒等不破 ──
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  const fascicleSlotsByLevel = [0, 0, 0, 0, 0];
  const fascicleSelectedByLevel = [0, 0, 0, 0, 0];
  /** 入选束位（站位 × 方位槽——烘焙序稳定：站位表序 × 槽序） */
  const fasciclePicked: { station: FascicleStation; azIndex: number }[] = [];
  for (const station of ctx.fascicleStations) {
    const lv = station.level;
    for (let a = 0; a < FASCICLE_AZ_SLOTS[lv]!; a++) {
      fascicleSlotsByLevel[lv]!++;
      const pick = posHash(station.point.x, station.point.y, station.point.z, FASCICLE_PICK_SALT + a * 2.3);
      if (pick < FASCICLE_RATE[lv]!) {
        fascicleSelectedByLevel[lv]!++;
        fasciclePicked.push({ station, azIndex: a });
      }
    }
  }

  /** 近零残叶掩码（default 独有消费后映射——零 rng；嫩枝端富集：rate = base +
   *  extra×tipness〔L4 末级 0.55 + 顶位簇 0.45——FRPS「嫩枝或幼株上的花则与
   *  叶同时开放」的最小残留面读向〕） */
  const residualRateOf = (card: CardCandidate): number => {
    const cluster = ctx.clusters[card.clusterIndex]!;
    const tipness = (cluster.level === lastLevel ? 0.55 : 0) + (cluster.isTip ? 0.45 : 0);
    return RESIDUAL_BASE + RESIDUAL_TIP_EXTRA * tipness;
  };
  const isResidualLeaf = (card: CardCandidate): boolean =>
    posHash(card.center.x, card.center.y, card.center.z, RESIDUAL_SALT) < residualRateOf(card);

  // ── 烘焙名单：High = 全存活卡（foliage）/ 残叶子集（default）；Mid = 簇内候选
  //    序掩码子集（j % 3 < 1——**仅 foliage 全叶载消费**；default 残叶子集 = 最小
  //    身份集不进掩码流——减载型双卡的 Mid 语义：Mid 卡集 = High 卡集恒等）；
  //    Low 壳卡模式不烘焙簇内卡（候选生成/通透过滤/束位派生已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : isDefault
      ? survivors.filter(isResidualLeaf)
      : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 卡烘焙（两段式：Y 域 → 冠内高度权重 aBend；Y 域 = 存活集 ∪ 束站位域
  //    〔preset 无关——存活集与束站位均不读 preset，两卡 aBend 域同源〕；
  //    Low 的 Y 域取簇心 ∪ 束站位域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  if (lod.shellCards) {
    for (const cluster of ctx.clusters) {
      crownMinY = Math.min(crownMinY, cluster.center.y);
      crownMaxY = Math.max(crownMaxY, cluster.center.y);
    }
  } else {
    for (const card of survivors) {
      crownMinY = Math.min(crownMinY, card.center.y);
      crownMaxY = Math.max(crownMaxY, card.center.y);
    }
  }
  for (const station of ctx.fascicleStations) {
    crownMinY = Math.min(crownMinY, station.point.y);
    crownMaxY = Math.max(crownMaxY, station.point.y);
  }
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  const fascicleCardsAccount: CercisGeometryResult['stats']['fascicleCardsAccount'] = [];
  let leafCards = 0;
  let fascicleCards = 0;
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙（**双卡分源壳模式**）：default = 束面壳卡隔 fascicleShellStride
    //    取 1（花域 v∈[3.0,5.95]——束面位姿 = High 束卡同派生源〔皮面站位 + 贴生
    //    外倾，零 rng〕，宽 = 束卡宽域中值同源——紫红花雾远读承载；**叶壳归零**：
    //    裸枝相的绿叶冠壳会顶替花雾身份）∥ foliage = 隔簇交叉双竖单叶壳卡（叶域
    //    [0.0,2.97]——簇心代表单叶卡；宽轴 = 簇切向水平投影 / 其水平垂直——任意
    //    水平方位至少一卡正面可读；竖向居中锚定不涨出 High bbox；半幅 = 簇半径 +
    //    大卡半宽代表域余量；比例 = 1/aspect 域中值同源派生）──
    if (isDefault) {
      for (let fi = 0; fi < fasciclePicked.length; fi += lod.fascicleShellStride) {
        const { station, azIndex } = fasciclePicked[fi]!;
        const f = fascicleCardOf(station, azIndex);
        const hw = THREE.MathUtils.clamp(
          (f.pos.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
          0,
          1,
        );
        const halfW = f.width / 2;
        const r0 = f.pos.clone().addScaledVector(f.l, -f.len / 2).addScaledVector(f.w, -halfW);
        const r1 = f.pos.clone().addScaledVector(f.l, -f.len / 2).addScaledVector(f.w, halfW);
        const t0 = r0.clone().addScaledVector(f.l, f.len);
        const t1 = r1.clone().addScaledVector(f.l, f.len);
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, f.axis, f.cardRand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        fascicleCards++;
        cardRhat.push(1); // 束壳 = 皮面站位外壳位恒 1.0
        fascicleCardsAccount.push({
          level: station.level,
          sx: station.point.x, sy: station.point.y, sz: station.point.z, sr: station.radius,
          cx: f.pos.x, cy: f.pos.y, cz: f.pos.z,
          tiltDeg: f.tiltDeg,
        });
      }
      // 残叶最小壳档：**顶位簇（isTip——残叶富集位）隔 2 取 1 发射单叶代表壳卡**
      // （竖向居中锚定；叶域 v∈[0.0,2.97]，与 foliage 叶壳同派生同契约）。动因 =
      // 档间 bbox 轮廓连续（3a 探针实测：纯束壳下 Low default XZ 收缩 0.37–0.73m
      // / Y 收缩 0.10–0.44m 越族包络容差——「同一棵丛远近都是那棵丛」破读）；
      // 语义 = 残叶富集位的最小绿相（FRPS「嫩枝或幼株上的花则与叶同时开放」
      // 的顶位残留读向——非绿叶冠壳〔default 裸枝身份由束面壳卡承重不变〕）。
      for (let ci = 0; ci < ctx.clusters.length; ci += lod.leafShellStride) {
        const cluster = ctx.clusters[ci]!;
        if (!cluster.isTip) continue;
        shellClustersEmitted++;
        let h = cluster.dir.clone();
        h.y = 0;
        if (h.lengthSq() < 1e-6) h.set(1, 0, 0);
        h.normalize();
        const hw = THREE.MathUtils.clamp(
          (cluster.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
          0,
          1,
        );
        // 顶位残叶壳半幅 = 簇半径 × 0.75 + 3cm（**残叶最小壳档收幅**：裸枝相 High
        // 端残叶稀疏——系统性壳半幅 = 簇半径 + 大卡半宽余量会涨出稀疏端极值
        // 〔3a 探针 slot-4 实测 +4.7cm 越单向容差〕；残叶壳的职责 = 档间 bbox
        // 轮廓连续非体量承载，收幅后槽间恒不涨出）
        const half = cluster.radius * 0.75 + 0.03;
        emitShellCardCentered(
          cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, h, half, LOW_SHELL_RATIO,
          shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
        );
        leafCards++;
        clusterLeaves[ci] = 1;
        cardRhat.push(1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      }
    } else {
      for (let ci = 0; ci < ctx.clusters.length; ci += lod.leafShellStride) {
        const cluster = ctx.clusters[ci]!;
        shellClustersEmitted++;
        let h = cluster.dir.clone();
        h.y = 0; // 簇切向（挂点枝切向）水平投影
        if (h.lengthSq() < 1e-6) h.set(1, 0, 0); // 近铅垂切向的确定性回退
        h.normalize();
        const perp = new THREE.Vector3(-h.z, 0, h.x); // h × UP（水平垂直）
        const hw = THREE.MathUtils.clamp(
          (cluster.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
          0,
          1,
        );
        const half = cluster.radius + LOW_SHELL_MARGIN;
        emitShellCardCentered(
          cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, h, half, LOW_SHELL_RATIO,
          shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
        );
        emitShellCardCentered(
          cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, perp, half, LOW_SHELL_RATIO,
          shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
        );
        clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
        cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      }
      leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
    }
  } else {
    // ── 簇内叶卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全存活单叶大卡（Mid 掩码 j%3<1）∥ default = 近零残叶子集
    //    （posHash 稀疏掩码——嫩枝端富集）。尺寸域映射：单叶卡 = profile
    //    leafWidth/leafAspect 域（0.055–0.095 × 0.88–0.96 心形近圆大卡）──
    for (const card of bakedCards) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      // ── 单叶卡（v∈[0.0,2.97] 叶域——水平放射外向 + 上举：卡根坐 r̂×簇
      //    半径位、卡尖沿 cardDir 放射外倾；单叶全幅滚转已入 side）；卡宽
      //    0.055–0.095 × 长宽比 0.88–0.96 = profile 契约域消费后映射（default
      //    残叶与 foliage 单叶同域零键控——两卡源叶冠同绿）；u = 卡内横向
      //    0–1 空间坐标 ──
      const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
      const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
      const half = width / 2;
      const r0 = card.center.clone().addScaledVector(card.side, -half);
      const r1 = card.center.clone().addScaledVector(card.side, half);
      const t0 = r0.clone().addScaledVector(card.cardDir, height);
      const t1 = r1.clone().addScaledVector(card.cardDir, height);
      const n = card.side.clone().cross(card.cardDir).normalize();
      emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
      leafCards++;
      clusterLeaves[card.clusterIndex]!++;
      cardRhat.push(card.rhat);
    }
    // ── 干生束卡烘焙（default 独有——v∈[3.0,5.95] 花域：束面 = 皮面站位 +
    //    环方位 + 贴皮微距 + 外倾微仰〔posHash 零 rng 派生〕；束卡宽 0.032–
    //    0.048 × 近圆比 0.9–1.1；u = 逐卡相位〔= aLeafRand 同值双消费〕；
    //    Mid 不掩码——束卡人口 = 观花身份集全保留）──
    if (isDefault) {
      for (const { station, azIndex } of fasciclePicked) {
        const f = fascicleCardOf(station, azIndex);
        const hw = THREE.MathUtils.clamp(
          (f.pos.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
          0,
          1,
        );
        const halfW = f.width / 2;
        const r0 = f.pos.clone().addScaledVector(f.l, -f.len / 2).addScaledVector(f.w, -halfW);
        const r1 = f.pos.clone().addScaledVector(f.l, -f.len / 2).addScaledVector(f.w, halfW);
        const t0 = r0.clone().addScaledVector(f.l, f.len);
        const t1 = r1.clone().addScaledVector(f.l, f.len);
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, f.axis, f.cardRand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        fascicleCards++;
        cardRhat.push(1); // 束卡 = 皮面站位外壳位恒 1.0
        fascicleCardsAccount.push({
          level: station.level,
          sx: station.point.x, sy: station.point.y, sz: station.point.z, sr: station.radius,
          cx: f.pos.x, cy: f.pos.y, cz: f.pos.z,
          tiltDeg: f.tiltDeg,
        });
      }
    }
  }

  // ── minY 精确贴地：全株（皮+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < bark.pos.length; i += 3) minY = Math.min(minY, bark.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < bark.pos.length; i += 3) bark.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装：树皮（aLeafRand/aBend 恒 0——mergeGeometries 属性集一致；无新
  //    顶点属性——vTreePos = 3b varying 对 position 的同名同值接线，几何侧零额外
  //    属性；aSeed 实例相位归 Runtime/D20.4 几何零提供）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const barkGeo = new THREE.BufferGeometry();
  barkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bark.pos), 3));
  barkGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bark.nrm), 3));
  barkGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bark.uv), 2));
  barkGeo.setAttribute('aLeafRand', mkAttr(new Array(bark.pos.length / 3).fill(0)));
  barkGeo.setAttribute('aBend', mkAttr(new Array(bark.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_shrub_cercis 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      fascicleCards,
      fascicleTriangles: fascicleCards * 2,
      preset,
      cardCandidates: ctx.candidates.length,
      channelRejects,
      gradientRejects,
      stems: ctx.stems,
      levelBranches: ctx.levelBranches,
      levelMeanStartRadius: ctx.levelBranches.map((n, i) => (n > 0 ? ctx.levelRadiusSum[i]! / n : 0)),
      l1AttachYs: ctx.l1AttachYs,
      crownCenterY,
      crownRadius: crownR,
      crownHalfHeight: crownHalfH,
      qCandidates,
      qSurvived,
      channels: ctx.channels.map((ch) => ({
        ax: ch.ax,
        ay: ch.ay,
        az: ch.az,
        bx: ch.bx,
        by: ch.by,
        bz: ch.bz,
        r: Math.sqrt(ch.r2),
      })),
      clusters: ctx.clusters.map((c) => ({
        level: c.level,
        attachX: c.attach.x,
        attachY: c.attach.y,
        attachZ: c.attach.z,
        cx: c.center.x,
        cy: c.center.y,
        cz: c.center.z,
        radius: c.radius,
        dirX: c.dir.x,
        dirY: c.dir.y,
        dirZ: c.dir.z,
        tip: c.isTip,
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
      fascicleSlotsByLevel,
      fascicleSelectedByLevel,
      fascicleSubstations: ctx.fascicleSubstations,
      fascicleCardsAccount,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（4644 恒等）、组 1 = 卡组（三角 = (单叶 + 束)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
