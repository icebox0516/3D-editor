/**
 * runtime/procedural/tree/cercis/cercisShapeProfile —— 紫荆 shapeProfile
 * 数值面（T014.9 Step 2，灌木家族契约**第九实例化 = 定稿后第七纯消费成员**
 * ——契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；
 * 本文件**零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51
 * 声明属性：槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3–014.8
 * 纯消费六例后 **本例 = 稳定性第八轮验证续证**）；若现字段缺口即停手报主代理
 * 走 D31.2，不静默改契约。**本例结论：零缺口**——多干丛发射 4 级链（rosa/
 * hibiscus/rhododendron/camellia 同构）+ 互生单叶大卡（互生先例链第七例）
 * + **干生簇卡（挂点第五式：花束直接生于老枝/主干皮面——cauliflory 族内
 * 首例；posHash 零 rng 人口 + 干密枝稀反向梯度密度带）** + 先花后叶 default
 * 裸枝满花相（**族内先花后叶时序首例**——叶卡近零最小面）+ 枝龄两段门控
 * 第九式（老干灰白-灰褐亮端 ↔ 当年生红褐-暗红褐暗端——**方向与 camellia
 * 相同、对比更强档**）全为契约内参数位与 3a 实现位。**灌木族第九成员**（族内
 * **观花子域第五例**〔轻轨常轨第三例〕+ **豆科 Fabaceae 灌木首例**〔第九科
 * ——FOC 广义口径〕+ **早春花轴首例**〔花期 3–4 月——花期轴第五式〕+ **族内
 * 最小花档 1–1.3(–1.5)cm** + **心形全缘近圆叶轮廓**〔族内叶轮廓新语言——
 * 差分位改写非新卡式〕+ 卡序 default 盛花 ∥ foliage 纯消费第三例）。
 *
 * 职责：紫荆 *Cercis chinensis* Bunge（豆科 Fabaceae 紫荆属——落叶灌木）
 * 枝干 / 包络 / 叶簇与干生花位参数的**数值面**。全部数值依据
 * docs/research/cercis-reference.md（**Spec Version 1.0**，2026-10-14
 * 落盘——开工校验一致）紫荆自己的现实事实重定；逐字段三标注之一 +
 * Evidence Status 同族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.9 任务书待裁决位，2026-10-14——执行
 *    依据不再复议）──
 *   花建账 = **干生簇卡 + 卡内朵级统计 SDF，不走朵级真比例单卡**（裁定 1：
 *   三判据全过——FRPS「本种是一美丽的木本花卉植物」+ NC State Showy 双源 /
 *   早春 3–4 月身份季 FOC＝FRPS 逐字 / 干生挂点族内首例 + 假蝶形花型谱第八
 *   式 + 族内最小花档；双证据 = px 判读预算〔1–1.3cm @M14 ≈0.7–1.2px、2m
 *   超近帧 ≈5–8px——朵级真比例链下界 3.5cm 的约 1/3〕+ 同尺寸级先例
 *   〔viburnum 7mm 统计表达 + pittosporum 团簇 cos5θ 卡内统计〕）；**假蝶形
 *   = 色点统计档**——卡内 cos5θ 五瓣弱表达 + 深色中心斑/龙骨深紫斑色彩位 +
 *   红萼深杯色点归 3b（旗瓣最小内位/瓣不等大几何零承诺——nandina 果同法；
 *   蕊 10 内藏 = 表达减法位零建模）；簇式 = 2–10 朵/束工程主域 3–8 posHash
 *   逐簇变奏 + **干密枝稀反向梯度密度场**（FRPS「尤以主干上花束较多，越到
 *   上部幼嫩枝条则花越少」直句——挂点语义与族内前四式全部相反）；卡宽 ≈
 *   簇展布 0.03–0.05m 档〔束径推导初值 0.032–0.048——3a 探针终定〕）；
 *   卡序 = **default 盛花裸枝 ∥ foliage 无花**（裁定 2：惯例第五例——纯消费
 *   第三例；**先花后叶新输入**：default 取初期裸枝满花相——花卡承重 + 叶卡
 *   近零最小面〔FOC "flowering before or as leaves expand" + FRPS「通常先
 *   于叶开放」双源 + hab2 4 月上旬盛花尾近无叶；花叶同放后段相位不入
 *   default〕；foliage = 恒全叶〔花路由结构性关闭〕；Low 档花面壳卡保留
 *   ——default/foliage Low 双卡几何互异沿承）；花位干生挂点第五式（裁定 3：
 *   **posHash 零 rng 确定性派生** + 反向梯度密度带〔主干密→老枝中→幼枝端
 *   稀〕+ 近无梗贴生外倾〔花梗 3–9mm——山茶贴枝第三式「花面法线沿枝切向
 *   外倾」对位〕；**外冠壳路由门 FLOWER_SHELL_Q 不消费、不重估、不新建
 *   干生门**——门建立动因域 = 叶幕遮挡修复，本例 default 裸枝无叶幕遮挡
 *   问题域不重合；Step 3 留观察位：远读花支低于身份带时先查枝遮挡再议
 *   〔D36 不预建纪律〕）；叶卡 = **心形全缘互生单叶大卡**（裁定 4：互生
 *   列卡沿承 + SDF 差分位 = 阔心形/近圆形包络〔宽 ≈ 长 ×1.05–1.1 + 基部
 *   深心形凹 + 先端急尖〕+ 全缘零齿载波〔pittosporum 载波 absence 锁先例〕
 *   + 掌状脉色层〔5–7 基出脉——hibiscus 掌状脉先例〕+ 上面亮绿光泽/下面
 *   淡绿二面性 + 嫩叶红铜晕弱键控候选〔lf2 单端不承重〕；**K 按叶幅负调**
 *   = 12——euonymus K12 小叶 ↔ viburnum K8 大叶对的中大卡中间档〔camellia
 *   K16 加密档与 viburnum K8 之间〕）；盛花期叶卡弱面 = default 相近零表达
 *   ——叶面承诺归 foliage 卡）；果不建模第十例（裁定 5：四源无观果肯定句
 *   + 花身份主导——荚果 4–8 × 1–1.2cm @M14 ≈2–5px 非严格亚像素记档修正）；
 *   皮档 + 枝龄门控第九式（裁定 6：**两段门控架构维持**——老干灰白-灰褐
 *   〔光滑-浅纹 + 皮孔细点端；bark_archetype 光滑档 + bark_relief 低——干
 *   生花近景载体可见性权重高〕↔ 当年生红褐-暗红褐〔zigzag 嫩端〕；志书
 *   灰白与照片灰褐合并基调带〔Spec 疑点 3 收敛〕；皮语言不立号第九例维持；
 *   **zigzag = 骨架枝几何语言位不入皮语言谱系**——mume 对位，L4 wander
 *   抬档承载）；落叶季相沿 hibiscus/rosa 处置（裁定 7——不建 winter 卡，
 *   季相卡位归族门/Style 线）；体量与机位（裁定 8：**工程主域 2–5m 多干丛
 *   生**〔5–8m 域外端不入默认实例〕+ **M14 主档单档**〔中大灌木档观花第三
 *   例——hibiscus/山茶同体量窗同档〕+ w/h 裁定谱 [0.76, 1.00] ⊆ 族工程带
 *   〔NC State 1.8–3.7m w × 2.4–4.6m h ≈ 0.75–0.80 主锚 + hab2 V 形开张
 *   扇形读向折衷〕+ 朵级判读 2m 超近帧纪律 + crownBlossom 紫红花雾冠色行
 *   第四例〔花被覆 30–50% 裸枝读向〕）；花色紫红主谱（裁定 9：色锚冻结表
 *   第五例——紫红/玫紫主 + 粉端谱内变奏；**白花 f. alba 域外记档不入
 *   presets**〔FOC 全归并为异名 + presets 主锚原种纪律〕；龙骨深紫斑/红萼
 *   = 花卡卡内材质位**不入 profile 花色轴**）；契约与注册面纯消费第七例
 *   （裁定 10——本文件执行，零 D31.2；registry 单行 + 冠色键级计数登
 *   crownBlossom 紫花行归收尾 Step）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花裸枝 ∥ foliage 无花——3a 几何
 *    消费纪律，模块级承诺；机制承 014.1 双包络 / 014.2–014.8 双卡分源同法
 *    第九例；**本例为减载型双卡**——default 总面 < foliage 总面〔euonymus
 *    包络分源 / pittosporum 伴生减载 / viburnum 裸枝丢弃同谱，vs hibiscus/
 *    rosa/rhododendron/camellia 的 1:1 置换守恒型〕）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位候选生成**全程不读 preset**——两卡源逐位
 *      同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；**皮面跨卡恒等
 *      4644**——bark 不读 preset 的结构性保证）；② 每簇位卡候选 K =
 *      clusterLeavesL3/L4 = 12（结构计数类：槽间恒等**且卡源间恒等**——K 不
 *      进卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段），每候选
 *      固定消费 12 次 + 通透 roll 每候选无条件 1 次；**干生束位派生零 rng**
 *      （束人口 3–8 朵 posHash 逐簇变奏 / 皮面站位环方位 / 贴生外倾谱全为
 *      posHash 确定性散列——挂点第五式的 rng 中立实现位；**束卡人口不在 K
 *      候选池内**——主干/老枝皮面站位独立派生，与末两级簇候选流零交叠）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      default = **裸枝满花相**：干生束卡（主干密带 + 老枝中带 + 幼枝端稀
 *      带的反向梯度密度场内 posHash 入选 → 束级统计花卡 v∈[3.0,5.95] 花域）
 *      + **叶卡近零最小面**（存活集内 posHash 确定性稀疏掩码保留 ≈5–8%——
 *      嫩枝端富集〔FRPS「嫩枝或幼株上的花则与叶同时开放」的最小残留面读向；
 *      最终保留档 3a/3c 基线帧判读定档〕）；foliage = 恒全互生单叶大卡（花
 *      路由结构性关闭）⇒ 同槽两卡源 rng 消费次数逐位恒等；对账不变量：
 *      **default.leafCards（近零掩码后）+ default.fascicleCards（posHash
 *      人口）↔ foliage.leafCards（全存活集）**——减载型双卡的守恒式（同
 *      存活集 + 双人口路由零 rng）。**包络恒 natural**（两卡均
 *      envelopeType='natural'——花相类 preset 经卡内容分源不改包络，消费
 *      实证第八例；无 clipped 卡〔观花散布恒 default 主语境、无绿篱消费
 *      语义——裁定 8〕）；shearedSurface 两态零占位（专路不实现）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    cercisShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs
 *    数据行一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕；
 *    **干生花载体拓扑**：segs 6 档〔≈1.28× camellia 2.5m 档的干长匹配 +
 *    主干密带 ring 站位分辨率 + V 形外拱曲线平滑〕）──
 *   基干 = 6 干（多干扇形开张 Spec 照片双问 + NC State multi-stemmed——干数
 *   绝对档志书零句 Unknown → **工程定档 6**〔camellia/rhododendron/hibiscus
 *   6 干同档先例〕）→ 枝级展开 [6, 18, 36, 72, 144]（childPlan 3/2/2/2 叉
 *   〔**首过渡 3 叉三挂点** ts [0.16, 0.52, 1.0]——V 形开张冠沿干散布的冠中
 *   补充分枝位（camellia 冠中加密同法）；各含末位 1.0 延伸延续枝〕——4 级
 *   链族默认）；
 *   簇位 = L3 72×3 + L4 144×3 = **648**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 648 × K(=12) = **7776**（双卡分源共用；K = 12 心形全缘互生
 *   单叶大卡——真叶幅宽 5.25–11cm 主段 × 纸质大叶单叶出面合并 ⇒ 数节/卡长，
 *   每簇 12 候选 = 叶列节位合并的质量单元〔K 按叶幅负调：euonymus K12 小叶
 *   ↔ viburnum K8 大叶对的中间档——本例卡宽 ≈1.7× camellia 中大卡〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 18×5×4×2 + L2 36×4×3×2 +
 *   L3 72×3×2×2 + L4 144×3×2×2 = **4644**；
 *   High 实面 = **foliage 卡全叶载**：皮 4644 + 通透存活卡 × 2（候选 7776
 *   经通透 roll——实测带归 3a 探针回填基线 JSON）；**结构性上限 = 4644 +
 *   7776×2 = 20196**（100% 存活最坏情形公式口径——**微越带 +196 记档**：
 *   同 camellia R2 25308 越带记档先例〔密度场结构性剔除恒在，100% 存活非
 *   物理态；带合规以基线 JSON 全表实测锁〕）；**default 卡面构成 = 皮
 *   4644 + 干生束卡（反向梯度密度场内 posHash 入选 ×2——目标读向 = 花被覆
 *   枝干面 30–50%〔hab1 双问〕→ 束卡人口 ≈220–420 档、束卡宽 0.032–0.048
 *   ⇒ 束面 ≈440–840）+ 近零残留叶面（≈5–8% 存活叶卡 ×2 ≈225–610）≈
 *   5300–6100 档**——远低于 High 上限（人口上调空间充足）；**default 卡
 *   Mid 带下限风险预记**：皮 Mid + 束卡 Mid + 残叶 Mid 结构性偏低于族带
 *   Mid 下界 2500 时，3a 优先上调束卡人口（预算余量内），仍越带则 bandPolicy
 *   提案报主代理（upper-only 先例 = rosa Mid——不自行调带）。
 *
 * ── LOD 候选带与预算带第九数据点预记（lod-spec §5.2 灌木行——High ≤ 20000
 *    / Mid 2500–5000 / Low 800–1600；实测锁定归 3a 探针回填）──
 *   先验起点 = 基线 camellia/rhododendron 行带（同构型——观花双卡 + 单叶
 *   中大卡 + 多干密丛 + M14 中大档观花对位）；本例差异 = **default 减载型**
 *   （裸枝满花相——default 总面结构性低于 foliage 全叶载〔束卡 + 残叶 ≈
 *   5400–6000 vs foliage ≈9000–12500 档〕）+ 叶卡大卡 K12（vs camellia
 *   K16）——两卡各自落带对账归 3a 实测；越带报回主代理不自行调带
 *   （bandPolicy 提案归本 Step 实测）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第九成员：从族工程基线
 *    docs/procedural-assets/baselines/shrub-engineering-baseline.json 族带
 *    起步〔同构型：camellia/rhododendron 行带——观花双卡 + 单叶中大卡 +
 *    多干密丛〕+ 簇尺度换算纪律 precedents/shrub.md）──
 *   密度基调 = **密丛中位偏下**（NC State "Dense" + 纸质大叶冠层——vs
 *   camellia 0.92 常绿密圆冠；V 形开张内膛透光个体谱归槽 6/7 显式覆写
 *   0.78/0.92）→ canopyDensity **0.88**；cardKeepRatio **0.90**（族先例带
 *   中位——nandina/hibiscus/rosa/rhododendron/camellia 0.90 同档）；
 *   clusterMinSeparation **0.12**（簇尺度换算纪律：簇 nominal 半径
 *   0.065–0.109 ⊂ 中卡换算带〔euonymus 有效档 2–3× 量级〕——rhododendron/
 *   camellia 中卡档同值直接承接）；channelRadius **0.06**（多干干径 +
 *   大卡半宽 0.028–0.048 折衷 + **主干花载体可见性权重**——干生花近景载体
 *   下通道净空微放）+ channelLengthRatio 0.28（V 形开张下段保护中档）。
 *   envelopeShellStart 0.42 / envelopeCoreStart 0.20 / envelopeCoreFloor
 *   0.08 = 族中位（基线六成员 + rhododendron/camellia 校准终值带）。心形
 *   全缘单叶大卡尺度 = 真叶**幅宽 5.25–11cm × 纸质大叶单叶出面合并系数**
 *   （幅宽端近 1:1——camellia 革质同法）的配对推断带主段 → **卡宽
 *   0.055–0.095**（大卡档：camellia 0.032–0.054 之上 ≈1.7× ↔ viburnum
 *   0.09–0.16 之下——中大-大卡档；9.5–11cm 端 = Bean's/NC State 园艺偏大
 *   端收敛记档〔Spec 疑点 4〕）+ **长宽比 0.88–0.96**（志书「宽与长相若或
 *   略短」相若端 + 照片「宽略大于长 ≈1.05–1.1」主锚的配对折衷——**族内
 *   第二例 sub-1.0 宽>长卡**〔nandina 复叶伞形平展 0.72–0.88 → 本例心形
 *   近圆单叶微弱端〕；卡长 0.048–0.091 ⊇ 真叶长轴主段）；卡内阔心形轮廓 +
 *   基部深心形凹 + 先端急尖 + 全缘零齿载波 + 掌状脉色层 + 上面亮绿光泽/
 *   下面淡绿二面性 + 纸质高透归 3b SDF 内部。实测偏差 3a 探针回调记档
 *   （涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——「数干自基部扇形开张」hab1/hab2 双问
 *   + NC State multi-stemmed Verified → **工程定档 6**〔扇形开张读向 +
 *   预算位〕）；分枝角绝对值（全源零句——扇形开张 + 庭园 erect 双读向 →
 *   工程定档 stemLean 10–16° 中带〔探针回调〕）；花各色型配比（紫红主/玫
 *   紫/粉三端点 Verified 无配比——3b aLeafRand 统计谱消费）；灰白-灰褐/
 *   红褐端具体色值（定性双源无 hex → 工程端记档〔两段强对比档〕）；束簇
 *   朵数配比（FOC "2-10-clustered" 无频谱 → 工程主域 3–8 posHash 逐簇变
 *   奏）。不建模：果（裁定 5 三判据否决第十例——荚果 4–8 × 1–1.2cm 四源
 *   无观果肯定句 + 花身份主导；@M14 ≈2–5px 非严格亚像素承重改判记档）；
 *   白花 f. alba 卡（裁定 9——域外变型，presets 主锚原种紫红）；winter 卡
 *   （裁定 7——落叶季相归族门/Style 线，hibiscus/rosa 同处置第五例）；
 *   假蝶形朵级几何（旗瓣最小内位/瓣不等大/瓣柄——色点统计档零几何承诺，
 *   裁定 1）；蕊 10 内藏（表达减法位——vs 杜鹃蕊环外伸/山茶蕊连杯）；龙骨
 *   深紫斑/红萼（3b 花卡卡内材质位，不入 profile 花色轴——裁定 9）；朵级
 *   开谢时相（盛花统计态零承诺，裁定 2）；嫩叶红铜晕（lf2 单端不承重——
 *   3b 弱键控候选记档）；FRPS 苏木科分科标签（科级口径未直证——工程科名
 *   Fabaceae FOC 口径，Spec 疑点 7 边缘 Unknown 不阻塞）。
 *
 * 边界：紫荆资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_shrub_cercis.asset，
 *      收尾 Step 交付）；**三域卡组 v 域（单叶卡 [0,2.97] ∥ 花束卡
 *      [3.0,5.95] ∥ 皮 [6.0,6.97]——阈值 3.0/6.0 沿族规范）与束卡宽单源
 *      CERCIS_FASCICLE_CARD_W_MID 由 3a 几何导出、参数面不越界**；M14 主机
 *      位档（族内第十档——3.2m×5.2 ≈ 16.6m ∈ 13–24m 视角比读窗，
 *      VIEW_TARGET_Y ≈ 1.6 丛心中点）归 3c；比率字段以 heightDomain 涌现
 *      树高为基；角度字段以度存、弧度算（childPlan.phaseStep 弧度口径）；
 *      颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.9 待裁决位 2——**卡序 default = 盛花 ∥ foliage 纯
 *  消费第三例**：default = 裸枝满花身份卡（早春 3–4 月身份季——hab2 盛花近
 *  无叶相 + 花被覆枝干面 30–50%，观花资产 default 即身份卡〔散布链恒
 *  default〕）∥ foliage = 无花绿叶态（T024 'foliage' id 域消费者——
 *  hibiscus/rosa/rhododendron/camellia 后第五例）；命名沿 yedoensis/…/
 *  camellia presetSplitsGeometry 先例。无 clipped 卡、无变体卡（裁定
 *  8/9/7）。 */
export type CercisCardPresetId = 'default' | 'foliage';

/** 互生螺旋方位步进（黄金角 ≈ 137.5°——紫荆「叶互生」FOC 属句 "Leaves
 *  alternate, simple, entire" 叶序读向 + lf1 照片互生错位判读；族内互生
 *  第七例（pittosporum → nandina → hibiscus → rosa → rhododendron →
 *  camellia 后）。3a 确定性消费零 rng；簇内卡候选方位语言（互生单叶列——
 *  单侧螺旋序列）同律归 3a。 */
const PHYLLOTAXIS_PHASE_STEP = Math.PI * (3 - Math.sqrt(5));

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的
 * 结构性保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒
 * natural**：花相卡经卡内容分源不改包络（default 束卡人口 + 近零叶面掩码
 * 与 foliage 全叶载挂同一多干扇形开张发射骨架——包络参考系 = 槽 profile
 * 的 envelope* 字段组不变）；shearedSurface 两态零占位（专路不实现——契约
 * doc 泛化句消费实证第八例）。
 */
export const CERCIS_CARD_PRESETS: Record<CercisCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 裸枝满花身份卡（卡序惯例纯消费第三例 + 先花后叶时序首例）；
   *  干生束卡人口 = 主干/老枝皮面站位 posHash 零 rng 派生（反向梯度密度带
   *  内入选——主干密→老枝中→幼枝端稀），3a；花色谱紫红/玫紫/粉统计谱 +
   *  龙骨深紫斑/红萼色点归 3b 键控——色锚 CERCIS_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 无花绿叶态（T024 'foliage' id 域——非盛花读向的绿叶冠；花路由
   *  结构性关闭〔恒全互生单叶大卡——先花后叶后段花叶同放相的叶面承诺归本
   *  卡〕）。包络与 default 逐字段相同（卡内容分源——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**早春多干扇形开张 V 形丛裸枝盛花个体**
 * ——树高锚 **3.2m**（体量工程主域 [2.0, 5.0]m〔FOC 2–5(–8) + FRPS 2–5 +
 * NC State 2.4–4.6 + Bean's 栽培灌木四源交集——裁定 8〕中值段偏下〔V 形
 * 开张体量读向折衷；5–8m 域外端不入默认实例〕）、**多干扇形开张包络**
 * （hab2 双问数干自基部扇形开张——干数工程定档 6；w/h **0.84** ⊂ 本资产
 * 裁定谱 [0.76, 1.00] ⊆ 族工程带 [0.74, 1.22]〔NC State 1.8–3.7m w ×
 * 2.4–4.6m h ≈ 0.75–0.80 主锚 + V 形开张照片读向折衷〕）、密丛中位偏下
 * 0.88、**心形全缘互生单叶大卡**（黄金角步进 + K12 单侧螺旋序列——沿枝
 * 全枝散生读向中段挂点）+ **干生束卡**（主干密带 + 老枝中带 posHash 入选
 * ——裸枝满花相花卡承重 + 近零残留叶面）。结构计数类（basalStemCount /
 * stems·levels radial·segs / childPlan / 簇位数 / K / stemRank 数组长度）
 * 与叶身份类（单叶卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；槽差异全部落
 * 连续形态参数。
 */
export const CERCIS_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **3.2m**（体量工程主域 [2.0, 5.0]
   *  〔裁定 8——FOC/FRPS/NC State/Bean's 四源交集〕中值段偏下——V 形开张
   *  体量读向折衷；全槽域 ⊆ [2.0, 5.0]。**同源风动树高锚**：3b 材质摆幅
   *  归一直读本域涌现值（M14 档体量摆幅档归 3b）。【体量域机制 = 家族共性
   *  候选；域锚 = 紫荆特有（体量主域 Verified 四源带内工程映射）】 */
  heightDomain: [3.1, 0.2],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——「数干自基部扇形
   *  开张」hab1/hab2 双问 + NC State "Dense, Erect, Multi-stemmed" 定性
   *  Verified）→ **工程定档 6**（多干扇形开张读向 + 干生花主干载体预算位
   *  〔6 干 × childPlan 3/2/2/2 → 簇位 648 × K12 → 结构性上限 20196，模块
   *  头〕；camellia/rhododendron/hibiscus 6 干同档先例）。【结构计数类：
   *  槽间恒等】；【干数机制 = 家族共性候选；值 = 工程设定（Unknown 绝对档
   *  工程定档——带内取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干自基盘贴地发射（数干自基部扇形开张——hab2
   *  双问）→ 基盘散布半径 ≈ 树高 5%（3.2m 档 ≈ 16cm——6 干自紧凑基盘扇形
   *  发射的丛基读向；族带 0.045–0.06 中位；扇形开张主要由 stemLean +
   *  stemCurve 承载，基盘收聚）。【机制 = 家族共性候选；值 = 紫荆特有
   *  （定性 Verified 工程映射）】 */
  basalOriginRadius: 0.05,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = 扇形开张多干（hab2 双问）+ 庭园株 erect（NC State）双读向折衷
   *  → **工程定档 10°** 下限（10–16° = 扇形开张中带〔rhododendron 收档后
   *  7–14° 与 camellia 9–16° 之间档〕——探针回调主位）。【机制 = 家族共性
   *  候选；值 = 工程设定（方向 Verified 定性双问 + 探针回调）】 */
  stemLeanMin: 10,
  /** 干倾角域跨度（10–16° 域——扇形开张多干带散布：V 形开张主相 + 直立
   *  个体谱；vs camellia 9–16° 密圆冠谱交叠带——扇形开张读向）。【同上】 */
  stemLeanSpan: 6,
  /** 干外拱曲率（「数干自基部扇形开张」的曲率侧——erect at first 后段外拱
   *  成 V 形冠肩；与 levels.arch 枝级外拱两段共构）。幅度 **0.32** = 工程
   *  设定（rhododendron 收档终值 0.32 同档——camellia 0.34 之下微收〔V 形
   *  开张 vs 密圆冠的拱深差分〕；探针回调）。【机制 = 家族共性候选；值 =
   *  工程设定（方向 Inferred hab2 + 探针回调）】 */
  stemCurve: 0.32,
  /** 丛心高 / 树高。V 形开张冠质心中位偏下（hab2 扇形 V 冠 + NC State
   *  "flat-topped to rounded" 平顶至圆冠）→ 丛心 **0.48 偏下**（密度场
   *  参考系中心；消费语义沿 T009.3 教训：不动几何只进参考系）。【机制 =
   *  家族共性候选；值 = 紫荆特有（株型 Verified hab2/NC State 工程映射）】 */
  clumpCenterHeight: 0.48,
  /** 近地面密生地板（**灌木身份轴**）：密丛带中位偏下 **0.42**（NC State
   *  "Dense" 密丛 + V 形开张下段通透带更长〔vs camellia 0.48 常绿密圆冠〕
   *  ；与首过渡 ts 0.16 近地面段共构下段带）。【机制 = 家族共性候选（身份
   *  轴字段）；幅度 = 紫荆特有（株型定性工程映射）】 */
  branchDensityFloor: 0.42,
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
  //    CERCIS_CARD_PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ⊆ [0.76, 1.00] 本资产裁定谱**（裁定 8——
   *  NC State 1.8–3.7m w × 2.4–4.6m h ≈ 0.75–0.80 主锚 + hab2 V 形开张
   *  扇形读向折衷 + 直立/开展端谱；谱 ⊆ 族工程带 [0.74, 1.22]——宽端
   *  1.00 预留扇形开张涌现宽余量）：slot-0 = **0.84** 带内主锚（**涌现宽
   *  物理轴记档**〔承先例教训〕：本字段仅驱动密度场参考系，物理冠幅涌现
   *  由干姿〔stemLean 10–16° + stemCurve 0.32〕+ 枝级外拱 + 大卡外伸共
   *  构）。【机制 = 家族共性候选；带与锚 = 紫荆特有（高幅域 Verified
   *  NC State + hab2 双问带内）】 */
  envelopeWidthRatio: 0.84,
  /** 冠顶偏置（密度场高度向调制）。平顶至圆冠（NC State "flat-topped to
   *  rounded"）→ **−0.02 微负偏**（平顶叶幕顶平微下压的弱偏置）。【机制
   *  = 家族共性候选；值 = 紫荆特有（平顶读向 Inferred 工程映射）】 */
  envelopeTopBias: -0.02,
  /** 壳层满密度起点。密度先验（族工程基线族带中位起步——euonymus 0.44 /
   *  pittosporum 0.42 / nandina 0.44 / hibiscus 0.42 / rosa 0.42 /
   *  rhododendron 0.42 / camellia 0.42 满丛带中位；密丛带维持中位；探针
   *  回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum/nandina 0.14–0.20 带
   *  ——hibiscus/rosa/rhododendron/camellia 探针回调终值同档；密丛带维
   *  持；探针回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（密丛内膛下端——**0.08 族中位**〔hibiscus/rosa/
   *  rhododendron/camellia 探针回调终值同档〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛中位偏下**——0.88：NC State "Dense" +
   *  纸质大叶冠层〔vs camellia 0.92 常绿密圆冠〕；疏密差异归槽 6/7 显式
   *  覆写 0.78/0.92——V 形开张内膛透光个体谱）。【密度乘子类 = 家族共性
   *  候选；基调 = 紫荆特有（多干密丛工程映射 + 值工程记档）】 */
  canopyDensity: 0.88,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 ×
   *  keep）。0.90 = 族先例带中位（nandina/hibiscus/rosa/rhododendron/
   *  camellia 0.90 同档；探针回调主位）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。多干干径（3.2m 档工程比例——NC State "Slender"
   *  嫩枝 + 主干细读向）+ 大卡半宽 0.028–0.048 的折衷 → 0.06（通道 ≈
   *  1.3–2× 卡半宽——密丛下段通透带；vs camellia 0.055 微放：**主干花
   *  载体可见性权重**〔干生花近景载体——裁定 6 联动，通道净空保主干皮面
   *  花束可读〕）。【机制 = 家族共性候选；值 = 紫荆特有（干径比例 + 卡宽
   *  换算工程映射）】 */
  channelRadius: 0.06,
  /** 通道保护段占干长。**0.28 中档**（V 形开张下段保护——首过渡 ts 0.16
   *  近地面段 + branchDensityFloor 0.42 中位偏下地板共构下段带；vs
   *  camellia 0.30 密丛中位 ↔ hibiscus 0.34——开张谱中位偏松）。【机制
   *  = 家族共性候选；值 = 紫荆特有（株型工程映射）】 */
  channelLengthRatio: 0.28,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝互生
   *  节位列——「叶互生」的挂点计划位〔工程设定：L3 72×3 + L4 144×3 = 648
   *  的拓扑基 × K12，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。
   *  【结构计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针
   *  定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**沿枝全枝散生读向挂点**：紫荆叶互生全
   *  枝散生〔FOC 属句 "Leaves alternate" + lf1 互生错位全枝判读 vs 杜鹃
   *  枝端簇生〕→ 中段 0.34/0.40〔全枝散生中段带——camellia 0.36/0.42 的
   *  中段同带；近顶残留幼叶由 L4 末位簇承接——default 近零叶面富集位〕；
   *  校准回调主位）。【工程设定——挂点采样计划位（方向 Verified FOC +
   *  分布工程）】 */
  clusterInnerStartL3: 0.34,
  clusterInnerStartL4: 0.4,
  /** 末级簇半径域（米）。**卡贴挂点纪律的密丛档 0.065–0.095**（卡半宽上
   *  界 0.0475 → 簇半径 ≈ 1.4–2× 卡半宽〔camellia 修复轮 1.5–2× 同法——
   *  大卡档簇域同比上探；邻卡间距 ≈ 卡宽级，卡面相接不叠死〕；体量
   *  3.2m M14 档 vs camellia 2.5m 同构同比）。【簇半径比类机制 = 家族
   *  共性候选；绝对量级 = 紫荆特有（大卡尺度共带 × 体量档——3a 探针
   *  定档）】 */
  clusterRadiusMin: 0.065,
  clusterRadiusSpan: 0.03,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定
   *  （家族方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝
   *  簇间间隙保证；0.75 = camellia 修复轮同值〔L4 短枝簇域生效 / L3 活力
   *  收束〕）。工程设定（家族沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.75,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng
   *  足额消费后丢弃）。**簇尺度换算纪律定档 0.12**（precedents/shrub.md
   *  ——簇 nominal 半径 0.065–0.109〔L3 ×1.15〕仍 ⊂ 中卡换算带〔euonymus
   *  有效档 2–3× 量级〕；rhododendron/camellia 中卡档同值直接承接；探针
   *  回填）。【工程设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源
   *  表 = 双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 12 心形
   *  全缘互生单叶大卡**（真叶幅宽 5.25–11cm 主段 × 纸质大叶单叶出面合并
   *  ⇒ 数节/卡长——每簇 12 候选 = 叶列节位合并的质量单元；**K 按叶幅负调**
   *  ：euonymus K12 小叶 ↔ viburnum K8 大叶对的中间档〔本例卡宽 ≈1.7×
   *  camellia 中大卡、≈0.6× viburnum 大卡〕；**先花后叶 default 近零叶面
   *  下 K 主要服务 foliage 全叶载**〔default 叶面经 posHash 稀疏掩码保留
   *  ≈5–8%——束卡承重；K 候选流两卡逐位同构，掩码在消费后〕；簇内候选
   *  方位语言 = 黄金角互生螺旋单侧序列（3a 零 rng 确定性实现）；数值 =
   *  预算折衷（通透存活后 foliage 实面归 3a 探针实测回填——结构性上限
   *  20196 公式口径微越带 +196 记档，模块头）。【结构计数类：槽间恒等】
   *  【互生单叶列机制 = 家族共性候选；K 值 = 工程设定（候选计划 + 预算
   *  折衷 + 叶幅负调）】 */
  clusterLeavesL3: 12,
  clusterLeavesL4: 12,
  /** 单叶卡宽域（米）——**心形全缘互生单叶大卡幅宽侧**：真叶**幅宽
   *  5.25–11cm**（FOC "5-10 cm, ca. as long as wide or slightly longer
   *  than wide" 长轴域 × 宽 ≈ 长 ×1.05–1.1〔lf1/lf2 照片双问主锚——裁定
   *  4〕）× **纸质大叶单叶出面合并系数**（幅宽端近 1:1 合并——camellia
   *  革质同法）的配对推断带主段 → **卡宽 0.055–0.095**（中大-大卡档：
   *  camellia 0.032–0.054 之上 ≈1.7× ↔ viburnum 0.09–0.16 之下；9.5–
   *  11cm 端 = Bean's/NC State 园艺偏大端收敛记档〔Spec 疑点 4〕；卡内
   *  阔心形轮廓 + 基部深心形凹 + 先端急尖 + 全缘零齿载波 + 掌状脉色层 +
   *  上面亮绿光泽/下面淡绿二面性 + 纸质高透归 3b SDF 内部——契约「真叶
   *  微观细节由 SDF 内部承载不进本域」）。【卡尺寸域类 = 家族共性候选；
   *  绝对量级 = 紫荆特有（真叶域 Verified [1][3][8] × 家族映射）】 */
  leafWidthMin: 0.055,
  leafWidthSpan: 0.04,
  /** 单叶卡长宽比域。真叶长/宽独立域的**配对推断带 0.88–0.96 近圆微宽
   *  端**（志书「宽与长相若或略短于长」〔FOC "ca. as long as wide"〕相若
   *  端 + 照片「宽略大于长 ≈1.05–1.1」〔lf1/lf2 双问主锚——裁定 4 折衷〕
   *  → aspect = 1/1.05–1/1.1 ≈ 0.91–0.95 主锚 + 相若端 0.96 上探；**
   *  族内第二例 sub-1.0 宽>长卡**〔nandina 复叶伞形平展 0.72–0.88 → 本例
   *  心形近圆单叶微弱端〕；卡长 0.048–0.091 ⊇ 真叶长轴 5–10cm 主段〔10cm
   *  端 = 园艺偏大端收敛〕）。【长宽比域类 = 家族共性候选；值 = 紫荆特有
   *  （Spec 域配对推断）】 */
  leafAspectMin: 0.88,
  leafAspectSpan: 0.08,

  /** 枝干色组（3b 消费——**皮语言不立号第九例维持**：裁定 6——多干密丛
   *  皮面近距可见度低 → **两色字段即枝龄两段谱两端 + 强对比档**：老端
   *  灰白-灰褐〔志书「树皮和小枝灰白色」FOC "grayish white"＝FRPS 双源 +
   *  照片灰褐端合并基调带——Spec 疑点 3 收敛〕↔ 嫩端红褐-暗红褐〔NC
   *  State "dark reddish brown to black, zigzag" + 照片 young twigs
   *  reddish-brown 双源〕——**两段强对比无中段**（老端亮/嫩端暗——
   *  camellia 弱色差档的对比增强端；方向同〔嫩暗老亮〕）；段点阈值归 3b
   *  v 域门控实现位；**zigzag 不入皮语言**（骨架枝几何语言位——levels
   *  L4 wander 抬档承载，mume 对位记档）。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**红褐-暗红褐端**——NC State "Slender, glabrous,
     *  dark reddish brown to black, zigzag" [6] + 照片 young twigs
     *  reddish-brown 双问 [8]。色值 0x7d4030 = (125,64,48) = 工程映射
     *  （R>G>B 红褐暗端——嫩枝端；hex 无权威源 → 工程端记档，定性
     *  Verified 双源）。【字段 = 家族共性候选；色值 = 紫荆特有（嫩端定性
     *  Verified 双源工程映射——暗端）】 */
    twigColor: 0x7d4030,
    /** 老干色（老枝/干**灰白-灰褐亮端**——"Bark and branchlets grayish
     *  white" FOC [1]＝「树皮和小枝灰白色」FRPS [3] 双源志书灰白 + hab1
     *  照片灰褐带细点皮孔 [8] 合并基调带（Spec 疑点 3 收敛——皮孔细点归
     *  3b 纹带）。色值 0x8b8578 = (139,133,120) = 工程映射（R≈G>B 灰白-
     *  灰褐亮端——**与嫩端强对比**〔裁定 6——干生花载体可见性权重高，
     *  老干皮面即花束背景幕〕；hex 无权威源 → 工程端记档，定性 Verified
     *  双源）。【字段 = 家族共性候选；色值 = 紫荆特有（老端定性 Verified
     *  双源工程映射——亮端）】 */
    oldStemColor: 0x8b8578,
  },

  /** 基干管拓扑（径向 6 / 环段 6——**segs 6 档**：体量 3.2m〔≈1.28×
   *  camellia 2.5m 档〕干长匹配 + **干生花站位带分辨率**〔主干密带 ring
   *  站位密度 + V 形外拱曲线平滑——干生花载体可见性联动〕的家族档上探
   *  〔rosa/hibiscus/rhododendron/camellia segs 5 之上一位〕；radial 6 =
   *  多干细干近距圆度家族档）。【radial/segs = 结构计数类：槽间恒等】
   *  【工程设定（面数档）】；wander 0.03 = 扇形开张主相干姿的族中位
   *  游走。 */
  stems: { radial: 6, segs: 6, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「多干扇形开张」自由
   *  分枝无「少分枝」退化〔rosa/hibiscus/rhododendron/camellia 同构 4 级
   *  链〕；粗枝刚直 → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.14 斜出
   *  → L4 0.26 末级外拱——「V 形丛冠收缘外拱」的枝级梯度〔camellia
   *  0.15→0.27 同带〕；与干级 stemCurve 0.32 两段共构 V 形丛拱语言）；
   *  **L4 wander 0.16 = zigzag 之字形嫩端抬档**（camellia 0.13 → 0.16
   *  ——NC State "zigzag" + 照片之字枝姿读向〔Spec:25〕；**骨架枝几何
   *  语言位不入皮语言**——mume 对位，裁定 6）。radial/segs【结构计数类：
   *  槽间恒等】【工程设定（面数档）】；wander/arch 数值工程设定（方向
   *  Inferred hab2/NC State）。【wander/arch = 家族共性候选（连续）；值
   *  = 工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.14 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.18 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.22 },
    { radial: 3, segs: 2, wander: 0.16, arch: 0.26 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts [0.16, 0.52, 1.0] 三挂点**——0.16
   *  近地面段〔族谱系 euonymus 0.14–0.18 近地面带内——多干丛近地面分枝
   *  身份轴〕+ 0.52 冠中补充分枝位〔V 形开张冠沿干散布的中段叶幕入口
   *  ——camellia 冠中加密同法；foliage 全叶载的中段实现位〕+ 末位 1.0
   *  延伸延续枝；L1→L4 逐级 ts 中外段 + 末位 1.0——中外段簇位列〔沿枝
   *  全枝散生读向〕+ 末位簇 = 枝端顶位〔幼枝端稀带 + 近顶残留幼叶承接
   *  位〕）。【ts = 结构计数类：槽间恒等】【工程设定（采样计划——株型
   *  定性 Verified + 分布工程）】；**phaseStep = 黄金角 ≈ 137.5° 互生
   *  螺旋步进**——「叶互生」FOC 属句叶序读向的级内方位律（pittosporum
   *  → nandina → hibiscus → rosa → rhododendron → camellia 后互生第
   *  七例；逐级螺旋相位 + 簇内卡候选方位〔互生单叶列〕同律归 3a 确定性
   *  实现零 rng）。【phaseStep = 家族共性候选（互生螺旋步进锚）】 */
  childPlan: [
    { ts: [0.16, 0.52, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.42, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.4, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.46, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
  ],
};

/**
 * 紫荆 preset 色锚冻结表（**三处同源色锚对账导出——冻结接口：派遣简报冻结
 * 命名与键，不得单侧改值；色锚单源在本 profile**〔rosa/rhododendron/
 * camellia DAG 先例——3b 材质配方（叶绿锚 / 花色谱统计谱三端点 / 皮两段
 * 谱）/ 3c CROWN_PRESETS 双行（crownBlossom + crownFoliage）/ 注册面 meta
 * swatch 全部从本导出 import 消费，注册面零手写十六进制**；实测涌现需回调
 * 时报回主代理对账后改——**本 Step 派遣简报冻结**）。数值依据 Spec §5
 * （花色域紫红主〔FOC "purplish red, pink, or white" + FRPS「紫红色或粉红
 * 色」——**三端点统计谱：紫红/玫紫/粉**；白花 f. alba 域外记档不入
 * presets（裁定 9——FOC 全归并为异名 + presets 主锚原种纪律；vs camellia
 * 四端点含白——本例无白端键〕；叶上面亮绿-深绿有光泽 FOC/Bean's/NC
 * State；皮两段谱 老干灰白-灰褐 ↔ 当年生红褐-暗红褐；**龙骨深紫斑/红萼
 * = 花卡卡内材质位不入 profile 花色轴**〔裁定 9/1 联动——3b 花卡内部
 * 键控〕）。
 */
export interface CercisPresetColorAnchors {
  /** 叶上面亮绿-深绿有光泽 #40703a（default 近零残留叶面 ∥ foliage 全叶
   *  载共用叶冠底色——"glossy green" Bean's + "lustrous dark green" NC
   *  State + lf1 亮深绿双问 [5][6][8]；(64,112,58)——G−R = 48 亮绿主锚 +
   *  族内最高 G 端（亮绿读向）+ 光泽归 3b；**同绿对教训锁：≠ euonymus
   *  0x356844 / ≠ osmanthus 0x38683a / ≠ pittosporum 0x31623e / ≠
   *  viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c / ≠ hibiscus 0x3a6344 / ≠
   *  rosa 0x2f5a37 / ≠ rhododendron 0x335c46 / ≠ camellia 0x27523d
   *  逐位**） */
  leaf: number;
  /** 花谱紫红端 #b03a63（**主读向**——FOC "purplish red" + FRPS「紫红
   *  色」主锚；(176,58,99)——高饱和紫红：R≫B>G 紫调红；default 谱主位
   *  〔3b aLeafRand 统计谱消费〕） */
  flowerPurpleRed: number;
  /** 花谱玫紫端 #c2528f（hab1/hab2/fl2 照片 magenta-pink/red-purple 双问
   *  端——(194,82,143) 玫紫：R>B>G 紫调玫端；谱内中频端） */
  flowerMagenta: number;
  /** 花谱粉端 #e3a8c8（FRPS「或粉红色」+ NC State Pink-Purple/Lavender
   *  园艺谱粉带——(227,168,200) 淡粉紫：谱内低频端） */
  flowerPink: number;
  /** 皮两段谱嫩端红褐-暗红褐 #7d4030（profile stemMaterial.twigColor
   *  单源再导出——DAG 上游 = 槽 profile；NC State "dark reddish brown
   *  to black, zigzag" + 照片双源——**暗端**） */
  twig: number;
  /** 皮两段谱老端灰白-灰褐 #8b8578（profile stemMaterial.oldStemColor
   *  单源再导出——同上；FOC "grayish white"＝FRPS「灰白色」+ 照片灰褐端
   *  合并基调带——**亮端**〔枝龄两段门控第九式：老亮嫩暗强对比档〕） */
  oldStem: number;
  /** 盛花远距混相冠色 #9c5a72（crownBlossom——紫红花雾 × 灰白裸枝的远距
   *  混相端 (156,90,114)——R>B>G 紫红主相暖调；花被覆枝干面 30–50% 读向
   *  〔hab1 双问〕；3c CROWN_PRESETS default 行消费面 + 注册面冠色键级
   *  计数登账行〔裁定 8/10〕，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 无花绿叶远距冠色 #517548（crownFoliage——foliage 卡叶冠远距读向端
   *  (81,117,72)——叶绿锚的远距提亮派生；3c CROWN_PRESETS foliage 行
   *  消费面——双卡 default 盛花 ∥ foliage 无花的冠色双行需求〔camellia
   *  同构第五例〕） */
  crownFoliage: number;
}

/** 紫荆 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem = 槽 profile stemMaterial 单源再导出
 *  〔DAG 上游 = CERCIS_SLOT0_PROFILE.stemMaterial——族先例两色字段在
 *  profile 的组织同构；两段谱 = 两端直通无第三段〕；键集八键：leaf +
 *  花谱三端点 purpleRed/magenta/pink〔**无白端**——f. alba 域外记档，裁定
 *  9〕+ twig/oldStem + crown 双行〔**无蕊键**——蕊 10 内藏表达减法位零
 *  建模，裁定 1〕） */
export const CERCIS_PRESET_COLOR_ANCHORS: CercisPresetColorAnchors = {
  leaf: 0x40703a,
  flowerPurpleRed: 0xb03a63,
  flowerMagenta: 0xc2528f,
  flowerPink: 0xe3a8c8,
  twig: CERCIS_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: CERCIS_SLOT0_PROFILE.stemMaterial.oldStemColor,
  crownBlossom: 0x9c5a72,
  crownFoliage: 0x517548,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端 +
 * 庭园直立读向**——0.76（本资产裁定谱 [0.76, 1.00] 下界——NC State
 * "Dense, Erect, Multi-stemmed" 直立端读向 + 高幅主锚 0.75–0.80 带内端
 * 〔直立个体〕）。组合：冠幅比降至谱下界（0.76）+ 冠顶偏置转正（0.02
 * 直立纵域顶密）+ 丛心升（0.52——叶幕更高置）+ 干群最直立（stemLean
 * 7–12°：min 7 / span 5——直立端〔庭园 erect 读向〕）+ 外拱减弱
 * （stemCurve 0.28）+ 体量域微上移（直立端垂直效率补偿）。
 */
const CERCIS_SLOT1_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  /** 体量域：直立端**上移补偿**（直立干群垂直效率高 → 涌现偏高补偿预加
   *  ——域中值 ≈3.35；探针回调——rosa/rhododendron/camellia 同型）。
   *  【紫荆特有（冠形轴槽内展开——探针回调）】 */
  heightDomain: [3.22, 0.26],
  envelopeWidthRatio: 0.76,
  envelopeTopBias: 0.02,
  clumpCenterHeight: 0.52,
  stemLeanMin: 7,
  stemLeanSpan: 5,
  stemCurve: 0.28,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端——V 形开张极端**：
 * 1.00（本资产裁定谱 [0.76, 1.00] 上界——hab2 数干自基部扇形开张 V 形冠
 * 极端个体 + NC State "flat-topped to rounded" 平顶端；谱 ⊆ 族工程带
 * [0.74, 1.22]——宽端预留扇形开张涌现宽余量）。组合：冠幅比顶（1.00 谱
 * 上界）+ 冠顶偏置加深负（−0.04 平顶叶幕下压）+ 丛心降（0.44——开张叶幕
 * 下置）+ 干群斜出（stemLean 12–19°：min 12 / span 7——扇形开张端〔基
 * 10–16° 之上开一档〕）+ 外拱加深（stemCurve 0.36 开张拱——基 0.32 加
 * 深）+ 体量域微降（开展端偏矮——域中值 ≈3.04）。
 */
const CERCIS_SLOT2_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈3.04；min 2.94 ≥
   *  体量主档下界 2.0）。【紫荆特有（冠形轴槽内展开）】 */
  heightDomain: [2.94, 0.2],
  envelopeWidthRatio: 1.0,
  envelopeTopBias: -0.04,
  clumpCenterHeight: 0.44,
  stemLeanMin: 12,
  stemLeanSpan: 7,
  stemCurve: 0.36,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧
 * （多干扇形质心偏移读向 Inferred——沿家族先例机制）。基盘多干下偏侧
 * 相干性由 **stemRank 势差** 承载——rank0 ×1.32 / 弱势 ×0.82（主导比 ≈1.6
 * 偏丛读向；rhododendron/camellia ×1.32/×0.82 同量级带）。组合：
 * clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.32（vs slot-0
 * ×1.10）+ 起径同向（×1.06）+ 冠幅比 0.88 容纳域。其余维度贴标准（偏丛
 * = 方位维差异）。
 */
const CERCIS_SLOT3_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.88,
  /** 偏丛端 rank 谱：首干 ×1.32 主导（主侧）+ 对侧干 0.82–1.02 展宽带
   *  （主导比 1.32/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程
   *  设定（偏丛量级带内）】 */
  stemRankLength: [1.32, 1.02, 0.95, 0.9, 0.86, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.91, 0.89],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——体量主档带内展开）：**小
 * 体量个体 ≈2.6m**（体量主档 [2.0, 5.0] 下段——幼龄/新萌丛个体量级；域
 * [2.42, 2.78] ⊆ 体量主档〔下界 2.42 > 2.0 带界内〕——NC State 2.4–4.6m
 * 下段对锚）。组合：heightDomain ≈2.6（体量轴主体——连续形态参数非结构
 * 计数，结构/rng 恒等不破）+ 冠幅比升（0.90 幼丛宽比更显）+ 丛心降
 * （0.46 幼丛叶幕偏低）+ 密生地板升（0.46 幼丛叶幕下缘更低——苗态叶位
 * 下移）+ 干外拱微升（0.34 幼丛开散——基 0.32 微升）。其余贴标准（小体量
 * = 尺度维差异非形态维）。
 */
const CERCIS_SLOT4_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈2.6m（体量主档下段；**上下限均在体量主档 [2.0,
   *  5.0] 内**——NC State 2.4–4.6m 下段对锚）。【紫荆特有（体量域槽内
   *  展开）】 */
  heightDomain: [2.42, 0.36],
  envelopeWidthRatio: 0.9,
  clumpCenterHeight: 0.46,
  branchDensityFloor: 0.46,
  /** 干外拱微升（0.34 幼丛开散——基 0.32 微升）。 */
  stemCurve: 0.34,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈4.35m**（体量
 * 主档 [2.0, 5.0] 上段——FOC 2–5(–8) 上段内收 + NC State 4.6m 庭院上端；
 * 域 [3.9, 4.8] ⊆ 体量主档——**上限 4.8 + 涌现余量 ⊆ 5.0 带界**〔探针
 * 对锚——5–8m 域外老株端不入默认实例，裁定 8〕；M14 视角比读窗 13–24m
 * 远端）。组合：heightDomain ≈4.35 + 冠幅比收（0.82 大丛高宽比收窄〔高
 * 幅主锚 0.75–0.80 带内端〕）+ 丛心升（0.50 大丛叶幕上移）+ 干群微收
 * （stemLean 9–15°：min 9 / span 6——大丛直立效率）+ 密生地板微收（0.40
 * 大丛下段通透带更长）+ 预算位承接（keep 收口 + 通道放大——大体量干径/
 * 卡尺度同比）。
 */
const CERCIS_SLOT5_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈4.35m（体量主档上段——上限 4.8 + 涌现余量 ⊆ 5.0
   *  带界不越〔探针对锚〕）。【紫荆特有（体量域槽内展开）】 */
  heightDomain: [3.9, 0.9],
  envelopeWidthRatio: 0.82,
  clumpCenterHeight: 0.5,
  stemLeanMin: 9,
  stemLeanSpan: 6,
  branchDensityFloor: 0.4,
  /** 预算位承接（**预算位非疏密身份轴**）：大体量槽同拓扑簇间距拉开 →
   *  簇级抑制更少触发 → 候选基数结构性偏高 → keep 0.90→0.88 收口（族先例
   *  slot-5 同法；结构性上限 20196 余量内预防性收口——探针复核回档）。
   *  通道半径放大的预算承接（0.06→0.07）：大体量档干径随树高放大 + 卡
   *  尺度同比 → 通道净空同比放大（族先例 slot-5 同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.07,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.88
 * 中位）的疏透个体（V 形开张内膛间隙加深 + 干生花束更外显的透光个体——
 * 裸枝相花束读向加强端）。组合：canopyDensity 0.78 + 壳带薄（shellStart
 * 0.48）+ 芯层下探（coreStart 0.17 / coreFloor 0.04——内膛最透〔slot-0
 * 基 0.20/0.08 的疏端相对覆写〕）+ 密生地板收（0.36——下段通透带更长）+
 * 簇抑制升（0.14 疏簇更散〔基线 0.12 的相对覆写〕）+ 簇位更外移（0.38/
 * 0.44——外段受光带）+ 存活收（cardKeepRatio 0.86——疏端透隙最深）+
 * 丛形微散（asymmetry 0.38）。
 */
const CERCIS_SLOT6_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  canopyDensity: 0.78,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.36,
  clusterMinSeparation: 0.14,
  clusterInnerStartL3: 0.38,
  clusterInnerStartL4: 0.44,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性
 * 带的密实个体（NC State "Dense" 身份跨槽稳定端——foliage 全叶载最密读
 * 向）。组合：canopyDensity 0.92 + 壳带厚（shellStart 0.38）+ 芯层抬升
 * （coreStart 0.22 / coreFloor 0.11 叶幕内密〔slot-0 基 0.20/0.08 的密
 * 端相对覆写〕）+ 密生地板升（0.48 叶幕下缘下移）+ 簇抑制收（0.10 密簇
 * 〔基线 0.12 的相对覆写〕）+ 簇位内移（0.30/0.36 叶幕内段加密）+ 存活
 * 升（cardKeepRatio 0.92——密端结构位候选富集，结构性上限 20196 带内
 * 收口——探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const CERCIS_SLOT7_PROFILE: ShrubShapeProfile = {
  ...CERCIS_SLOT0_PROFILE,
  canopyDensity: 0.92,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.11,
  branchDensityFloor: 0.48,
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
 * 体量主档 2.0–5.0m + w/h [0.76, 1.00] ⊆ 族工程带 [0.74, 1.22]〔扇形
 * 开张谱——宽端涌现余量预留〕）：体量带 ≈2.6–4.35m ⊆ 体量主档
 * [2.0, 5.0]（slot-4 小体量 ≈2.6 / slot-0 锚 3.2 / slot-5 大体量
 * ≈4.35——**干数轴不进槽差异**〔结构计数类跨槽恒等取 6〕）× 冠形带 ⊆
 * 本资产裁定谱 [0.76, 1.00]（slot-0 0.84 V 形开张主锚 / slot-1 直立窄端
 * 0.76 谱下界〔庭园 erect 读向 + 高幅主锚端〕/ slot-2 开展端 1.00 谱上界
 * 〔hab2 扇形 V 形冠极端〕）× 密度端（slot-6/7 疏密 0.78–0.92 密丛带）×
 * 偏丛（slot-3 rank 势差）。**结构计数类**（basalStemCount / stems·
 * levels radial·segs / childPlan / clustersL3·L4 / clusterLeavesL3·L4 /
 * stemRank 数组长度）与**叶身份类**（单叶卡尺寸 / 长宽比域 / stemMaterial）
 * 由差量展开继承**逐位恒等**（皮面数恒等 4644 与 rng 消费次数恒等的结构
 * 性保证）；槽差异全部落连续形态参数；**双卡分源位不在槽 profile**
 * （preset 维——CERCIS_CARD_PRESETS 槽外恒定）。morphSeed 路由见
 * assets/asset_shrub_cercis.asset（收尾 Step 交付）。
 */
export const CERCIS_SHAPE_PROFILES: ShrubShapeProfile[] = [
  CERCIS_SLOT0_PROFILE,
  CERCIS_SLOT1_PROFILE,
  CERCIS_SLOT2_PROFILE,
  CERCIS_SLOT3_PROFILE,
  CERCIS_SLOT4_PROFILE,
  CERCIS_SLOT5_PROFILE,
  CERCIS_SLOT6_PROFILE,
  CERCIS_SLOT7_PROFILE,
];
