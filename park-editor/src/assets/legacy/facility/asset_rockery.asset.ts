/**
 * runtime/procedural/assets/asset_rockery.asset —— 程序化自然资产：假山叠石
 * （T027.6 自然小物第六例 · 组景构筑轴——**多石复合结构语言域内首例**；
 * natural-prop family 第六消费者零扩）。
 *
 * 身份（Spec docs/research/rockery-reference.md @1.0 摘要 #1/#2/§1）：假山（叠山/
 * 掇山）= 多块自然山石人工叠合成一座的组景**构筑物**（官方定义级 [3 术语 2.0.18]）
 * ——多石叠合为一体化山形（块与块分界缝可见、层层叠压错缝 [P1][P2]）+ 峰峦轮廓
 * （主峰显著 + 次峰配峰陪衬）+ 下有大石拉底山脚埋土（不露基不露石根 [3]）+ 体量
 * 「大而集中」可观可游 [1]。中距识别五要素第一面 = 多石叠合（vs 置石单体块）。
 *
 * ── 域界三轴记档（族门预埋——Spec §1 表；027.1 garden_rock 特置单石为对照物）──
 *  轴        假山叠山（本资产）                特置单石（garden_rock）   置石组（散置）
 *  结构轴    多石叠合为一体化构筑物，          单体块一石成景，          多石离散成组不叠合
 *            内部叠压结构/石缝可见             无内部结构                （攒三聚五三不等）
 *            [3「构筑物」+P1/P2]               [GR§1]                    [GR§6]
 *  体量轴    大而集中（本谱 0.9–4.6m；         主景石 1.5–5.5m 单块      单块 0.2–1.5m 级
 *            现实庭院 2–5/名园 7–12）          [GR§2#1]                  [GR§2]
 *  语义轴    模仿山景（山之势：宾主/三远）     表现石之个体美            组合构图美（聚散）
 *            [2][11]                          （石之品）[GR§1]          [GR§6]
 * 判据分立记档（027.1 石组裁定复核）：石组 = 单石 + 散布成组成立；假山 = 叠合为一
 * 座不可散布拆分——两判据并行不冲突。体量带与置石主景带部分重叠（结构轴为第一
 * 判据）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveRockeryMorph——全局 11 draw（H/山脚
 * 比/环基准方位/环半径/覆盖率/环径深/主峰锚块/主峰方位抖动/主峰心距/拉底石高/
 * 露出比）+ 拉底环每块 32 draw（弧长抖动/倾角/倾角方位/幅度 + 4 波 × 7）+ 每
 * 次峰（锚位跳步/方位抖动/径距/高比）4 draw + 每峰首层宽带 1 draw + 次/配峰
 * 体量因子 1 draw（主峰不 draw）+ 每层固定 draw（course/层高比/叠压埋入/错位向 zig-zag〔双块层加
 * split+gap〕〔收顶层帽宽〕〔非末层加层宽收缩〕→ 错位幅）+ 每块 36 draw（幅度/
 * 长宽/厚比/倾角/倾角方位/朝向抖动/斜向角/斜向号 + 4 波 × 7）——**层/块计数
 * 为槽内结构常数，消费次数槽内恒等**；条件 draw 只依赖槽结构（非 seed 值），
 * 值依赖分支零存在（斜向角/号无条件 draw、不用即弃——stepping_stone slab 0
 * 幅度仍消费保序同则）。几何生成本体零 rng——同 morphSeed 逐位一致。
 * params.seed 缺省回落 morphSeedOf(id, 0)（slot-0 锚点）；非槽种子回落 slot-0
 * 谱位消费该种子（garden_rock / coreopsis 先例同构）。
 *
 * ── 逐槽差异轴记档（峰型构图 × 体量档 × 收顶三式 × 起脚三法，Spec §3/摘要 #3/#6）──
 *  槽 峰型        体量 maxY    收顶 起脚  R/H      L0 主峰层  次峰   配峰  块数 tri
 *  0 独峰式      3.6–4.6 m   峰顶 块面 0.34–0.46  3 [2,2,1]  —      —      8  2796
 *  1 主宾三峰式  2.9–3.5 m   峰顶 连脚 0.50–0.62  3 [2,1,1] [1,1]  [1]   10  3072
 *  2 群峰环抱式  2.3–2.85 m  峦顶 连脚 0.70–0.92  4 [2,1,1] [1,1]  [1]   11  2976
 *  3 独峰式      1.8–2.25 m  峦顶 点脚 0.36–0.48  2 [2,1]    —      —      5  1656
 *  4 主宾三峰式  1.35–1.75 m 峰顶 点脚 0.50–0.64  2 [1,1]    [1]    [1]    6  1368
 *  5 群峰环抱式  0.9–1.3 m   平顶 块面 0.72–0.95  2 [1,1]    [1]    [1]    6  1368
 * 体量带六槽互不相交（形态护栏主轴）；主消费带 = 庭院 2–5m [14][4 侧证]（槽 0–3
 * 覆盖 1.8–4.6）；小品端 ≤2m（槽 4–5）；名园 7–12m 横照带不入槽 [9]、皇家 20m+
 * 不入槽 [15]——记档。峰型读向：独峰 = 单峰集中竖向（R/H 小）；主宾三峰 = 主峰 +
 * 次峰（对侧方位）+ 配峰（侧翼）三骨架；群峰环抱 = 三峰横展连绵（R/H 大 + 峦/平
 * 顶宽帽——P2「横向连绵峰峦中间高两侧渐低」读向）。收顶三式 [1]：峰顶 summit =
 * 收顶石收窄 + 斜插 3–8°；峦顶 ridge = 宽缓矮帽（帽高 0.62×帽位高）；平顶 flat =
 * 最宽平台帽（帽高 0.5×、倾角 ≤2.5°）。起脚三法 [1]（拉底环弧长覆盖率操作化）：
 * 块面 solid = 大板高覆盖 0.80–0.90；连脚 linked = 0.68–0.80；点脚 point =
 * 墩点疏覆盖 0.52–0.64。
 *
 * ── 多石复合结构语言（核心——Spec 摘要 #2/#4，真几何分块档位）────────
 * **真几何分块**（裁决位 3 档位）：每块 = 独立分段盒 → 各向异性包络 → 折脊径向
 * 噪声位移（garden_rock 棱谱波同式私有实现——027.5 共骨架复核结论：不为共享提取
 * 跨资产工具）→ 姿态 → mergeGeometries 单几何（零 groups 单材质）。
 * ①**分层叠压 3–4 层** [8][9][P1]：拉底环（L0）+ 峰栈 2–3 层（含收顶层）——主
 * 峰路径层数槽内结构常数（槽 0–2 = 4 层、槽 3–5 = 3 层）。
 * ②**错缝不贯通** [1「压茬偏侧错安」+P1/P2]（操作化 = morph 计划面三断言）：
 * 层心错位**相对下层心** + zig-zag 交替（上层错位向 = 下层向 + π ± 0.6 rad——
 * 「偏侧错安」交替咬合，累积漂移有界）——非收顶层心距 ∈ [0.14, 0.26]·本层
 * span（OFFSET_FRAC 带即结构保证：双块-双块姐妹缝错位 ≥0.20·minSpan / 非收顶
 * 双块-单块骑缝）；收顶层心距 ∈ [0.05, 0.20]·本层 span（CAP_OFFSET_FRAC——
 * 骑缝收压「合凑收压」[1]，下层姐妹缝恒落帽足印内）；L0 环→峰栈 = **全峰锚
 * 定拉底块中心方位**（峰栈压拉底大石——靠压；锚位 ± 0.12·step 抖动 → 距环
 * 缝 ≥ 0.38·step；次/配峰锚互异块位环抱展开，n0=2 配峰与主峰共锚——内压径
 * 向带承托记档）。
 * ③**缝宽 1–6cm 宽窄不一、横竖斜三向** [P2][5]：同层姐妹块间隙 = H 分数带
 * [0.004, 0.017]（≈1–6cm @ H≈3.5m 比例化）逐层采样（宽窄不一）；横缝 = 层界
 * 叠压接触线、竖缝 = 姐妹块间隙、斜缝 = 斜 course 块斜置边棱（course 见下）。
 * ④**靠压不靠拓** [7 三载体]：上层块底埋入下层体 [0.16, 0.28]·块高（真几何
 * 相贯叠压，非浮空拼接）；**主峰收顶 = 实现支撑面就座**（GAP-1 根因修复，
 * Step 4 视觉验收上收 2026-11-05：旧对顶落位与计划嵌入带矛盾——course 高度
 * 因子 + 倾角投影 + 噪声使实现层顶低于计划，对顶平移把收顶石整体上提 = 净间
 * 隙 +0.128~+0.734m 浮空；修复 = 足印下方同峰下层块**实现顶** − 计划嵌入带
 * 就座 + y 微缩放保 maxY = H〔xz 足印不动〕——次峰对底路径不受扰动）；L1
 * 埋入钳 = 可压入拉底顶以下（山脚内压——嵌入比足额）但不入连续基底底平面
 * （块底 > −burial 余量 0.04·块高——minY 语义保持）；拉底环径深 0.50–0.62·R
 * 跨基座大板（内缘 ≤ 0.37R——峰栈承托域结构保证，「底石大块坚实耐压」[1][2]）。
 * **断言层**：计划面断言（morph 带）之外另有**落位后实现网格**断言（逐块顶点
 * 切片 AABB 对——merge 顶点序 = 块序结构常数，netGap ≤ 0 全块覆盖）——计划
 * 断言不覆盖实现落位的盲区由 GAP-1 暴露（D40 新风险准入记档）。
 * ⑤**悬挑受限** [1][13][3 安全句]：层心错位 ≤ 0.26·本层 span（对下层 ≤ 0.26×
 * 0.82 ≈ 0.21·下层 span——前悬后压、幅度保守；测试锁 ≤ 0.35·下层宽工程余量带）。
 * ⑥**横直斜交错 course** [5 耦园]：层向枚举 横/竖/斜 逐层采样且相邻层必异
 * （(prev+1+⌈rng·2⌉)%3——横直斜三向交错堆叠）；**同层同向**（选石三规律「纹理
 * 统一同向」[2]）——块体长轴沿层向：横 = 宽扁（高因子 0.9）、竖 = 高瘦（1.18）、
 * 斜 = 横长轴 + 斜置角 ±(20–34°)。拉底层恒横（黄石横叠 + 底石平置受力）。
 * ⑦**「宜整不宜碎」护栏** [5]：块数谱 5–11（槽计划结构常数——「叠石散碎则假」
 * 上界；下限 = 复合结构可读）；**块度级配** = 拉底环块最长（切向弧长 > 一切峰栈
 * 块——「顽劣大石拉底」[1][2]）+ 峰栈层高向上递减趋势（1.25−0.18ℓ 比带 + 归一）。
 * 主宾构图强条 [2]：主峰 = H（maxY 构造锚）；次峰高比 ∈ [0.52, 0.68]、配峰 ∈
 * [0.32, 0.45]（带界结构保证 高度体积不及主峰——主/次 ≥ 1.47 ≥ 1.25 显著度线，
 * #22 Unknown → 工程定档）；**主峰忌居中** [园冶 2「最忌居中更宜散漫」] = 主峰
 * 心距 ∈ [0.30, 0.48]·R（结构保证 ≥ 0.28·R）。
 *
 * ── minY/maxY 语义第六例「整体拉底」（Spec §4，六例并置记档）────────
 * minY = **连续拉底基底底**：拉底环诸块共享同一底平面 −burial（**六例中唯一
 * 「多石共享一个连续埋置基底」**——单体资产均为独立接触点）；拉底大石「大部分
 * 在地面以下小部分露出」[1][2][4 三路 Verified] = 露出比 ∈ [0.38, 0.52]（结构
 * 钳制）+ 底石大块坚实耐压（级配⑥）；埋深带 = H 分数 [0.053, 0.087]（基础低于
 * 地平 ≥0.2m / 基础顶面低于土面 0.3m [2][3] 两版 Verified 0.2–0.3m 带 @ H≈3.5m
 * 比例化——027.1 埋深语义参数化先例同则；小品端按档比例缩）。六例并置：置石座
 * 埋（观赏高）∥ 野石球嵌（1/5–1/3）∥ 树桩根盘接地 ∥ 倒木长轴接触 ∥ 汀步垫层
 * 座置+踏面持平 ∥ **假山整体拉底（连续基底 + 承重结构语义——非置石「生根」观赏
 * 语义）**。maxY = 主峰收顶石顶 = H（「体量最大合凑收压」[1]——构造锚逐位精确）。
 * meta.heightRange 报全高带（max−min 含埋深段——027.1 口径统一）。
 *
 * ── 形态护栏（Spec §3 选石三规律 + §8——参数域钳制非事后过滤）────────
 * 石种护栏（单谱位黄石——主代理裁决位 1）：全槽统一棱皱幅度带 [0.09, 0.15] +
 * 频率带 [2.6, 4.4] + 折脊波 + flatShading 恒 true——seed 形变不跨「黄石块面
 * 棱角」读向端点（不出现湖石圆润窝洞读向；幅度较 garden_rock 棱谱 [0.17,0.24]
 * 收敛记档：叠压接触保真优先——位移过大破坏靠压接触带与错缝结构断言）。槽谱
 * 护栏 = 体量六带互不相交（跳带即跨体量档读向）。一山一石种 [2]：全资产单石种
 * 单材质（无混堆分支）。
 *
 * ── uv 帧【Step 2 冻结接口——苔覆键核心依赖；Step 2 按此写配方不得改几何】──
 * 满域 [0,1]² 双通道单调语义场（覆位三因子 Spec §6 因子序：缝优先 > 湿度位 >
 * 受光面）：
 *  a) **u = 缝场 σ**（build 时从已知叠压邻接计算——多石复合结构独有通道）：
 *     σ = max(块缘带 rimσ, 接触带 contactσ)。rimσ = 1−min(1, e₂/(0.45·块最
 *     短边))，e₂ = 块局部三轴「到面距离」次小值（面心 0 → 块缘 1——块缘 = 接
 *     缝邻域）；contactσ = 0.9·(1−min(1, d/(0.40·块最短边)))，d = 顶点到叠压
 *     邻接块（同层姐妹 / 上下层叠压——垂直区间相交且水平 AABB 距 ≤ 0.45·最短
 *     边者）水平 AABB 距（缝壁与叠压面全域高值、块面深处 0）。Step 2 画带：缝
 *     富集苔覆（u 高带）+ 勾缝深色语义（勾缝色近石色掺色仿缝 [10]）；**苔覆掩
 *     码合成次序声明：顶部受光排除（v 高带）> 缝富集（u 高带）> 下部/近水带
 *     （v 低带）**（「山阴深谷有向阳突山无」[6]——山顶干、缝中浓）。
 *  b) **v = 全局高度归一**（0 = minY 连续拉底底，1 = 主峰收顶）：重力朝向天然
 *     对齐（v 随 y 单调）；地平线 y=0 → v = burial/全高 ∈ [0.049, 0.081]（山
 *     脚埋土带 / 下部近水苔覆带画带域）。
 *  c) **①块面节理读向 = 几何侧承载声明（等价方案）**：每块长轴沿层向 course
 *     （横直斜交错⑥）+ flatShading 棱面 = 「横直斜交错节理 + 强光影」的帧表达；
 *     材质侧方向性条带差异由 Step 2 以 u×v 噪声各向异性自由处置（本帧不为节
 *     理单开通道——两通道已被第一/第二覆位因子占用）。
 *  d) **③阴面因子表达 = 零 yaw 放置契约 + Step 2 裁定空间**：本件手放置主景
 *     件非散布件（Spec §7）→ meta.variants rotationJitter = 0（局部帧方位放置
 *     侧恒定，用户显式旋转定向）；阴面（背光半空间）由 Step 2 以 vNormal 或固
 *     定局部方位带表达（onBeforeCompile 增 varying 属 Step 2 域）——本帧不承
 *     载方位通道，若 Step 2 判阴面因子必要，其表达面不受本帧约束破坏（缝场/高
 *     度场与方位场正交可叠加）。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质）───────────────────
 * **单值材质形态**（027.3/027.5 同型）：全块 merge 单几何零 groups 单材质单值
 * 返回——1 draw call；presets 换卡只换单一材质实例（材质组数最简恒定）。
 *      0 山体（全部块）——preset 消费面（唯一基调面）：facility 配方注入消费
 *        （**Step 2 终态（2026-11-04）**：rock-grain 直复用三问裁定否决——语言域
 *        黄石块面同域但 **uv 帧读向失真承重**〔rock-grain 竖向侵蚀槽 vnoise(u×34)
 *        的 u 是空间环绕坐标，本帧 u = 缝场语义场，u×34 读作等缝距轮廓环与块面
 *        节理读向不符——027.5 放射纹失真同构〕⇒ 分基面新键 **rockery-grain**
 *        〔default/weathered 跨底色共享〕+ 苔覆第五数据点新键 **rockery-moss**
 *        〔缝场主导复合富集带：顶部排除 > 缝富集 > 下部湿带，合成次序按上方
 *        uv 帧声明；阴面因子裁定不表达——三因子已足，vNormal 升级路径记档于
 *        配方注释〕；块面节理读向由几何侧承载〔块长轴沿层向 + flatShading〕）。
 *        flatShading 恒 true
 *        （黄石块钝棱锐强光影 [5]——全槽一致，石种统一）。
 * 色卡消费（D44「冠变干不变」同则移植——**石变埋深不变**）：build 消费
 * params.preset 只改山体基调色与糙度，几何/分层/结构不变；未知卡 id 防御回落
 * default；swatch 与底色同源。卡值（Spec §8 黄石色带 = 橙黄/土黄/灰褐 [2][5][P1]
 * + 选石三规律「石色统一」[2]；糙度 = 黄石强光影粗面——非黄蜡石蜡状低糙）：
 *      default 土黄 #b08a4f / roughness 0.88 —— 黄石主调（橙黄/土黄——027.1
 *               ochre 色值链同源；非蜡状 → 糙度回升）
 *      weathered 灰褐 #8a7a66 / roughness 0.92 —— 风化灰褐变体（Spec §8 灰褐
 *               端；风化斑驳 → 高糙）
 *      moss    苔面 #7b8760 / roughness 0.95 —— 苔绿基底承载缝+阴面复合富集带
 *               苔被（Step 2 新键主张候选；swatch 同源）
 *
 * ── 面数账（工程记录；单槽 ≤3500 线——任务书预判档：多石复合 ≈3× 散布件档）──
 * 块三段位 seg = [拉底, 峰栈 tier1, tier≥2]：槽 0 [6,5,5] / 槽 1 [6,5,4] / 槽 2
 * [5,5,4] / 槽 3 [6,5,4] / 槽 4–5 [5,4,4]；块 tri = 12s²（s=6→432 / 5→300 /
 * 4→192）。槽合计（结构锁）= 2796/3072/2976/1656/1368/1368——上界 = 槽 1（3072）。
 * canonical 槽实测（探针 2026-11-04）：maxY（=H 构造锚）= 3.742/3.280/2.790/
 * 2.200/1.507/1.234 m、minY（=−burial）= −0.214/−0.234/−0.198/−0.130/−0.124/
 * −0.071 m、全高（max−min）= 3.956/3.513/2.988/2.330/1.632/1.305 m、水平展幅
 * （包围盒 max(x,z) 边）= 2.626/3.454/4.045/1.768/1.953/2.110 m（群峰槽横展读向）。
 *
 * 边界：单档缺省（不声明 levels/representations/triangleCount——任务书 meta 最
 * 小化位；params.level 忽略——恒 high，请求他档回落本档为防御面）；每次调用 new
 * 全部 geometry/material（所有权随调用移交调用方，缓存会 dispose，禁止模块级共
 * 享对象）；变体 jitter 不进 build（meta.variants 声明放置侧 scaleJitter 0.05 +
 * **rotationJitter 0**——零 yaw 契约：手放置主景件 + uv 帧局部方位恒定（模块头
 * uv 帧 d 款）；hueJitter 不用——石色域由色卡表达）；presetSplitsGeometry 不声
 * 明（色不进几何）；湖石叠山（孔洞通透 + 洞壑盘旋）维持 027.1 太湖石条件位不在
 * 本资产范围（裁决位 1）；驳岸/障景变体记档不实现（任务书）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilityRockeryMossMaterial, createFacilityRockeryStoneMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';

const TAU = Math.PI * 2;
const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);

// ── 全局带（跨槽恒定——单石种护栏 + 结构语言参数域；数值依据 = Spec 摘要 #2/#4/#6）──
/** 拉底石高 / H（底石大块；与露出比联合得埋深带） */
const BASE_STONE_H = [0.11, 0.14] as const;
/** 拉底石露出比（「大部分在地面以下只有小部分露出」[1][2][4]——结构钳制带） */
const BASE_FRAC_ABOVE = [0.38, 0.52] as const;
/** 拉底环半径 / R（山脚线位置） */
const RING_RADIUS = [0.52, 0.62] as const;
/** 拉底环径深 / R（跨基座大板——底石大块坚实耐压 [1][2]，内缘 ≤ 0.37R 峰栈承托域） */
const RING_DEPTH = [0.5, 0.62] as const;
/** 起脚三法弧长覆盖率（点脚 0.52–0.64 / 连脚 0.68–0.80 / 块面 0.80–0.90——Spec §3 山脚三法操作化） */
const FOOT_COVER: Record<RockeryFootStyle, readonly [number, number]> = {
  point: [0.52, 0.64],
  linked: [0.68, 0.8],
  solid: [0.8, 0.9],
};
/** 主峰心距 / R（「最忌居中更宜散漫」[园冶 2]——结构保证 ≥ 0.28） */
const MAIN_RADIAL = [0.3, 0.48] as const;
/** 次峰 / 配峰心距 / R（次峰对侧、配峰侧翼） */
const PEAK_RADIAL = { second: [0.45, 0.62], third: [0.34, 0.46] } as const;
/** 同层姐妹块缝宽 / H（缝宽 1–6cm @ H≈3.5m 比例化 [P2]） */
const GAP_FRAC = [0.004, 0.017] as const;
/** 上层块底埋入下层体比（靠压不靠拓 [7]） */
const EMBED_FRAC = [0.16, 0.28] as const;
/** 层心水平错位 / 本层 span（错缝 [1「压茬偏侧错安」]——相对下层心 zig-zag 交替，
 *  相邻层心距 = 本带结构保证；≤0.26 + 悬挑受限带） */
const OFFSET_FRAC = [0.14, 0.26] as const;
/** 收顶层心位幅 / 本层 span（骑缝收压带 [1「合凑收压」]——下层姐妹缝恒落帽足印内） */
const CAP_OFFSET_FRAC = [0.05, 0.2] as const;
/** zig-zag 交替抖动半宽（弧度——上层错位向 = 下层向 + π ± 此值，「偏侧错安」交替咬合） */
const OFFSET_ALTERNATION = 0.6 as const;
/** 块倾角带（度——嵌挤读向；收顶峰顶式见 CAP_TILT_SUMMIT） */
const TILT_DEG = [1, 6] as const;
/** 峰顶式收顶石斜插倾角带（度） */
const CAP_TILT_SUMMIT = [3, 8] as const;
/** 折脊噪声幅度带（黄石棱皱护栏——不跨石种端点；较 garden_rock 棱谱收敛保叠压接触） */
const NOISE_AMP = [0.09, 0.15] as const;
/** 折脊噪声频率带 */
const NOISE_FREQ = [2.6, 4.4] as const;
/** 每块波数（结构计数——rng 消费次数恒等） */
const WAVES_PER_BLOCK = 4;
/** 主峰 tier1 切向宽 / R */
const LAYER_W1 = [0.55, 0.72] as const;
/** 层宽收缩比（向上收分） */
const LAYER_SHRINK = [0.68, 0.82] as const;
/** 次峰 / 配峰 tier1 宽因子（对主峰） */
const PEAK_SIZE = { second: [0.72, 0.85], third: [0.52, 0.66] } as const;
/** 收顶三式帽宽因子（对顶层宽——峰顶收窄 / 峦顶宽缓 / 平顶最宽 [1]） */
const CAP_W: Record<RockeryCapStyle, readonly [number, number]> = {
  summit: [0.55, 0.72],
  ridge: [0.85, 1.05],
  flat: [1.0, 1.2],
};
/** 收顶三式帽高因子（帽位层高 ×） */
const CAP_H: Record<RockeryCapStyle, number> = { summit: 1.0, ridge: 0.62, flat: 0.5 };
/** 层向高度因子：横 0.9（宽扁）/ 竖 1.18（高瘦）/ 斜 1.0 */
const COURSE_HF = [0.9, 1.18, 1.0] as const;
/** 水平长宽比带：横/斜 长轴延伸；竖（竖向延伸另由高度因子承载）近方 */
const COURSE_ELONG = { flat: [1.45, 1.8], upright: [1.05, 1.3] } as const;
/** 块厚 / 层宽带（径向） */
const BLOCK_DEPTH = [0.7, 0.9] as const;
/** 层高比趋势基线（向上递减——级配）+ 抖动幅 */
const LAYER_RATIO_BASE = 0.18;
const LAYER_RATIO_JITTER = 0.35;

/** 峰型角色（主/次/配——宾主构图 [2]） */
export type RockeryPeakRole = 'main' | 'second' | 'third';
/** 收顶三式（Spec §3 [1]） */
export type RockeryCapStyle = 'summit' | 'ridge' | 'flat';
/** 起脚三法（拉底环覆盖率操作化，Spec §3 [1]） */
export type RockeryFootStyle = 'solid' | 'linked' | 'point';

/** 槽差异轴规格（全部数值依据 = Spec @1.0 §2/§3/摘要——模块头「逐槽差异轴记档」表） */
export interface RockerySlotSpec {
  /** 峰型构图（独峰 / 主宾三峰 / 群峰环抱 [2][12][P2]） */
  peakType: 'solo' | 'trio' | 'range';
  /** 收顶式 */
  cap: RockeryCapStyle;
  /** 起脚法 */
  foot: RockeryFootStyle;
  /** 主峰 maxY 带（六槽互不相交——槽谱护栏主轴） */
  height: [number, number];
  /** 山脚半径 / 主峰高带 */
  footRatio: [number, number];
  /** 拉底环块数（结构计数） */
  baseRing: number;
  /** 主峰层计划（每层块数，末层 = 收顶层——结构计数） */
  mainLayers: readonly number[];
  /** 次峰层计划（空 = 无次峰） */
  secondLayers: readonly number[];
  /** 配峰层计划（空 = 无配峰） */
  thirdLayers: readonly number[];
  /** 块三段位 [拉底, 峰栈 tier1, 峰栈 tier≥2]（结构计数——tri = 12s²/块） */
  seg: readonly [number, number, number];
  /** 次峰高比带（< 0.72 结构保证主峰显著度 ≥ 1.39——#22 Unknown 工程定档） */
  secondFactor: [number, number];
  /** 配峰高比带 */
  thirdFactor: [number, number];
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——峰型 × 体量 × 收顶 × 起脚） */
export const ROCKERY_SLOTS: readonly RockerySlotSpec[] = [
  { // 槽 0 独峰式·庭院主档上段·峰顶·块面脚（无参锚点槽——主消费带代表位）
    peakType: 'solo', cap: 'summit', foot: 'solid',
    height: [3.6, 4.6], footRatio: [0.34, 0.46], baseRing: 3,
    mainLayers: [2, 2, 1], secondLayers: [], thirdLayers: [],
    seg: [6, 5, 5], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
  { // 槽 1 主宾三峰式·庭院主档中段·峰顶·连脚
    peakType: 'trio', cap: 'summit', foot: 'linked',
    height: [2.9, 3.5], footRatio: [0.5, 0.62], baseRing: 3,
    mainLayers: [2, 1, 1], secondLayers: [1, 1], thirdLayers: [1],
    seg: [6, 5, 4], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
  { // 槽 2 群峰环抱式·庭院主档下段·峦顶·连脚（横展连绵 [P2]）
    peakType: 'range', cap: 'ridge', foot: 'linked',
    height: [2.3, 2.85], footRatio: [0.7, 0.92], baseRing: 4,
    mainLayers: [2, 1, 1], secondLayers: [1, 1], thirdLayers: [1],
    seg: [5, 5, 4], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
  { // 槽 3 独峰式·主带下沿·峦顶·点脚
    peakType: 'solo', cap: 'ridge', foot: 'point',
    height: [1.8, 2.25], footRatio: [0.36, 0.48], baseRing: 2,
    mainLayers: [2, 1], secondLayers: [], thirdLayers: [],
    seg: [6, 5, 4], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
  { // 槽 4 主宾三峰式·小品上段·峰顶·点脚
    peakType: 'trio', cap: 'summit', foot: 'point',
    height: [1.35, 1.75], footRatio: [0.5, 0.64], baseRing: 2,
    mainLayers: [1, 1], secondLayers: [1], thirdLayers: [1],
    seg: [5, 4, 4], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
  { // 槽 5 群峰环抱式·小品端·平顶·块面（小型叠石——「宜整不宜碎」块数下限位）
    peakType: 'range', cap: 'flat', foot: 'solid',
    height: [0.9, 1.3], footRatio: [0.72, 0.95], baseRing: 2,
    mainLayers: [1, 1], secondLayers: [1], thirdLayers: [1],
    seg: [5, 4, 4], secondFactor: [0.52, 0.68], thirdFactor: [0.32, 0.45],
  },
];

/** 单张折脊噪声波（确定性——garden_rock 棱谱波同式私有实现） */
export interface RockeryWave {
  dir: THREE.Vector3;
  freq: number;
  phase: number;
  weight: number;
}

/** 一块叠石的布局计划（deriveRockeryMorph 产物——纯数据，测试护栏消费面） */
export interface RockeryBlockPlan {
  /** 0 = 拉底环；1+ = 峰栈层序（末层 = 收顶层） */
  tier: number;
  /** 所属峰索引（-1 = 拉底环） */
  peak: number;
  /** 层向：0 横 / 1 竖 / 2 斜（同层同向、相邻层必异） */
  course: 0 | 1 | 2;
  /** 计划世界心（xz） */
  cx: number;
  cz: number;
  /** 世界朝向（长轴水平角） */
  yaw: number;
  /** 计划尺寸（长轴 × 高 × 径向——含层向高度因子调制） */
  w: number;
  h: number;
  d: number;
  /** 层槽宽（块长轴前口径——错缝/悬挑/骑缝断言的 span 基准） */
  span: number;
  /** 同层姐妹缝宽（单块层 0——错缝/悬挑断言的层宽还原用） */
  gap: number;
  /** 计划世界 y 上下界（层槽高口径——course 高度因子不进 top） */
  bottom: number;
  top: number;
  tiltDeg: number;
  tiltAz: number;
  amp: number;
  waves: RockeryWave[];
}

/** 峰骨架（宾主构图） */
export interface RockeryPeakPlan {
  role: RockeryPeakRole;
  /** 峰心方位角（自主峰锚方位派生——次峰对侧 / 配峰侧翼） */
  azimuth: number;
  /** 峰心距（/R 记档值进 morph.radius 实数） */
  radial: number;
  /** 峰高比（主 = 1；次/配结构小于 1——主峰显著度） */
  heightFactor: number;
}

/** 一座假山的形态参数全集（deriveRockeryMorph 产物——纯数据） */
export interface RockeryMorph {
  slot: number;
  /** 主峰高 H = maxY 构造锚（Spec 体量档带） */
  height: number;
  /** 山脚半径 R = H × footRatio */
  radius: number;
  /** 连续拉底埋深 = |minY|（h0 × (1 − 露出比)） */
  burial: number;
  /** 拉底石高 */
  baseStoneH: number;
  /** 拉底石露出比 */
  baseFracAbove: number;
  /** 拉底环顶计划高（= baseStoneH − burial） */
  baseTop: number;
  ring: {
    n: number;
    radius: number;
    depth: number;
    cover: number;
    /** 环基准方位（首块中心方位） */
    azimuth0: number;
    /** 单块切向弧长份额 */
    spanShare: number;
  };
  peaks: RockeryPeakPlan[];
  blocks: RockeryBlockPlan[];
}

/** 4 固定波 × 7 draw（方向×3/频率/相位/权重）——rng 消费顺序即契约的一部分 */
function drawWaves(rng: () => number): RockeryWave[] {
  const waves: RockeryWave[] = [];
  for (let k = 0; k < WAVES_PER_BLOCK; k++) {
    let dx = rng() * 2 - 1;
    let dy = rng() * 2 - 1;
    let dz = rng() * 2 - 1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) {
      dx = 1;
      dy = 0;
      dz = 0; // 方向退化防御（定值保确定性）
    } else {
      dx /= len;
      dy /= len;
      dz /= len;
    }
    waves.push({
      dir: new THREE.Vector3(dx, dy, dz),
      freq: lerp(NOISE_FREQ, rng()),
      phase: rng() * TAU,
      weight: 0.6 + rng() * 0.8,
    });
  }
  return waves;
}

/** 块局部 +x → 方位 φ 切向的 yaw（rotateY 约定推导） */
function tangentYaw(azimuth: number): number {
  return -azimuth - Math.PI / 2;
}

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**——模块头「变体机制」
 * 消费计划）。层/块计数 = 槽结构常数 → 消费次数槽内恒等；值依赖分支零存在。
 * 全部形变参数经带 lerp 派生 = 参数域钳制（形态护栏非事后过滤）。
 */
export function deriveRockeryMorph(slot: number, seed: number): RockeryMorph {
  const slotIdx = Math.min(Math.max(slot, 0), ROCKERY_SLOTS.length - 1);
  const spec = ROCKERY_SLOTS[slotIdx]!;
  const rng = mulberry32(seed);

  // ── 全局（11 draw）：H / R / 环基准方位 / 环半径 / 覆盖率 / 环径深 / 主峰锚块 / 主峰方位抖动 / 主峰心距 / 拉底石高 / 露出比 ──
  const height = lerp(spec.height, rng());
  const radius = height * lerp(spec.footRatio, rng());
  const azimuth0 = rng() * TAU;
  const ringRadius = radius * lerp(RING_RADIUS, rng());
  const cover = lerp(FOOT_COVER[spec.foot], rng());
  const ringDepth = radius * lerp(RING_DEPTH, rng());
  const step = TAU / spec.baseRing;
  const anchorIdx = Math.floor(rng() * spec.baseRing) % spec.baseRing;
  const mainAzJitter = (rng() - 0.5) * 0.24 * step;
  const mainRadial = radius * lerp(MAIN_RADIAL, rng());
  const baseStoneH = height * lerp(BASE_STONE_H, rng());
  const baseFracAbove = lerp(BASE_FRAC_ABOVE, rng());
  const burial = baseStoneH * (1 - baseFracAbove);
  const baseTop = baseStoneH - burial;
  // 主峰锚定拉底块中心方位（峰栈压在拉底大石上——靠压；距环缝 ≥ 0.38·step）
  const mainAzimuth = azimuth0 + anchorIdx * step + mainAzJitter;

  const blocks: RockeryBlockPlan[] = [];

  // ── 拉底环（每块 32 draw：弧长抖动/倾角/倾角方位/幅度 + 4 波 × 7）──
  const spanShare = (TAU * ringRadius * cover) / spec.baseRing;
  for (let i = 0; i < spec.baseRing; i++) {
    const spanJit = 0.92 + rng() * 0.16;
    const tiltDeg = 0.5 + rng() * 2.5;
    const tiltAz = rng() * TAU;
    const amp = lerp(NOISE_AMP, rng());
    const waves = drawWaves(rng);
    const ringAz = azimuth0 + i * step;
    blocks.push({
      tier: 0,
      peak: -1,
      course: 0, // 拉底恒横（黄石横叠 + 底石平置受力）
      cx: ringRadius * Math.cos(ringAz),
      cz: ringRadius * Math.sin(ringAz),
      yaw: tangentYaw(ringAz),
      w: spanShare * spanJit,
      h: baseStoneH,
      d: ringDepth,
      span: spanShare * spanJit,
      gap: 0,
      bottom: -burial,
      top: baseTop,
      tiltDeg,
      tiltAz,
      amp,
      waves,
    });
  }

  // ── 峰骨架（全峰锚定拉底块中心方位——峰栈压拉底大石；次/配峰锚互异块位：
  //    n0≥3 三峰三块位环抱展开；n0=2 配峰与主峰共锚（内压径向带承托）记档）──
  const peaks: RockeryPeakPlan[] = [{ role: 'main', azimuth: mainAzimuth, radial: mainRadial, heightFactor: 1 }];
  const secondLayers = spec.secondLayers;
  const thirdLayers = spec.thirdLayers;
  if (secondLayers.length > 0) {
    const anchorSkip2 = 1 + Math.floor(rng() * Math.max(spec.baseRing - 1, 1));
    const azJit2 = (rng() - 0.5) * 0.24 * step;
    const anchor2 = (anchorIdx + anchorSkip2) % spec.baseRing;
    peaks.push({
      role: 'second',
      azimuth: azimuth0 + anchor2 * step + azJit2,
      radial: radius * lerp(PEAK_RADIAL.second, rng()),
      heightFactor: lerp(spec.secondFactor, rng()),
    });
  }
  if (thirdLayers.length > 0) {
    const anchorSkip3 = 2 + Math.floor(rng() * Math.max(spec.baseRing - 2, 1));
    const azJit3 = (rng() - 0.5) * 0.24 * step;
    const anchor3 = (anchorIdx + anchorSkip3) % spec.baseRing;
    peaks.push({
      role: 'third',
      azimuth: azimuth0 + anchor3 * step + azJit3,
      radial: radius * lerp(PEAK_RADIAL.third, rng()),
      heightFactor: lerp(spec.thirdFactor, rng()),
    });
  }

  // ── 峰栈（逐峰逐层逐块固定序）──
  for (let pk = 0; pk < peaks.length; pk++) {
    const peak = peaks[pk]!;
    const layerCounts = pk === 0 ? spec.mainLayers : pk === 1 ? secondLayers : thirdLayers;
    const peakCx = peak.radial * Math.cos(peak.azimuth);
    const peakCz = peak.radial * Math.sin(peak.azimuth);
    const peakAz = Math.atan2(peakCz, peakCx); // 峰心自山心方位（层向切向参照）

    // 峰 tier1 宽（主 = LAYER_W1；次/配 × 体量因子）
    const sizeFactor = peak.role === 'main' ? 1 : lerp(PEAK_SIZE[peak.role], rng());
    let layerW = radius * lerp(LAYER_W1, rng()) * sizeFactor;

    // 层高比（向上递减趋势 + 归一到峰顶可用高）
    const avail = Math.max(height * peak.heightFactor - baseTop, 0.12 * height);
    const ratios: number[] = [];
    for (let l = 0; l < layerCounts.length; l++) {
      ratios.push(Math.max(1.25 - LAYER_RATIO_BASE * l, 0.5) + rng() * LAYER_RATIO_JITTER);
    }
    const ratioSum = ratios.reduce((s, r) => s + r, 0);

    let yCursor = baseTop;
    let prevCourse: 0 | 1 | 2 = 0;
    let layerCx = peakCx; // 层心累积链（错位相对下层心——zig-zag 交替）
    let layerCz = peakCz;
    let prevOffsetDir = 0;

    for (let l = 0; l < layerCounts.length; l++) {
      const nBlocks = layerCounts[l]!;
      const isCapLayer = l === layerCounts.length - 1;
      const slotH = (ratios[l]! / ratioSum) * avail;

      // 层级 draw：course / 埋入 / 错位向（zig-zag）+双块层 split+gap+收顶层帽宽 → 错位幅
      const course: 0 | 1 | 2 = l === 0 ? ((Math.floor(rng() * 3) as 0 | 1 | 2)) : (((prevCourse + 1 + Math.floor(rng() * 2)) % 3) as 0 | 1 | 2);
      const embedRaw = slotH * lerp(EMBED_FRAC, rng());
      // L1 埋入钳：可压入至拉底顶以下（山脚内压真实），但不入连续基底底平面（≥ −burial 余量）
      const embedClamp = baseTop + burial - Math.max(0.04 * slotH, 0.02 * height);
      const embed = l === 0 ? Math.min(embedRaw, embedClamp) : embedRaw;
      const offsetDir = l === 0 ? rng() * TAU : prevOffsetDir + Math.PI + (rng() - 0.5) * 2 * OFFSET_ALTERNATION;
      let splitFrac = 0.5;
      let gap = 0;
      if (nBlocks === 2) {
        splitFrac = 0.42 + rng() * 0.16;
        gap = height * lerp(GAP_FRAC, rng());
      }
      let capWidthFactor = 1;
      if (isCapLayer) capWidthFactor = lerp(CAP_W[spec.cap], rng());
      const shrinkNext = l < layerCounts.length - 1 ? lerp(LAYER_SHRINK, rng()) : 1;
      const layerWFinal = isCapLayer ? layerW * capWidthFactor : layerW;
      const offsetMag = lerp(isCapLayer ? CAP_OFFSET_FRAC : OFFSET_FRAC, rng()) * layerWFinal;

      const layerBottom = yCursor - embed;
      const layerTop = layerBottom + slotH;
      layerCx += Math.cos(offsetDir) * offsetMag;
      layerCz += Math.sin(offsetDir) * offsetMag;

      for (let bIdx = 0; bIdx < nBlocks; bIdx++) {
        // 块级 36 draw：幅度/长宽/厚比/倾角/倾角方位/朝向抖动/斜向角/斜向号 + 4 波 × 7
        const amp = lerp(NOISE_AMP, rng());
        const elong = lerp(course === 1 ? COURSE_ELONG.upright : COURSE_ELONG.flat, rng());
        const depthRatio = lerp(BLOCK_DEPTH, rng());
        const tiltBand = isCapLayer && spec.cap === 'summit' ? CAP_TILT_SUMMIT : TILT_DEG;
        const tiltDeg = lerp(tiltBand, rng());
        const tiltAz = rng() * TAU;
        const yawJit = (rng() - 0.5) * 0.16;
        const skewAmt = 0.35 + rng() * 0.25; // 斜 course 专用（其余 course 消费不用——保序）
        const skewSign = rng() < 0.5 ? 1 : -1;
        const waves = drawWaves(rng);

        const span = nBlocks === 2 ? (layerWFinal - gap) * (bIdx === 0 ? splitFrac : 1 - splitFrac) : layerWFinal;
        // 双块层：姐妹块沿层切向分布于层心两侧（间隙 = gap——竖缝）
        const sep = nBlocks === 2 ? (bIdx === 0 ? -1 : 1) * (((layerWFinal - gap) * (bIdx === 0 ? splitFrac : 1 - splitFrac)) / 2 + gap / 2) : 0;
        const yawBase = tangentYaw(peakAz) + yawJit + (course === 2 ? skewSign * skewAmt : 0);
        const sepX = Math.cos(peakAz + Math.PI / 2) * sep; // 层切向
        const sepZ = Math.sin(peakAz + Math.PI / 2) * sep;

        blocks.push({
          tier: l + 1,
          peak: pk,
          course,
          cx: layerCx + sepX,
          cz: layerCz + sepZ,
          yaw: yawBase,
          w: span * elong,
          h: slotH * COURSE_HF[course]! * (isCapLayer ? CAP_H[spec.cap] : 1),
          d: layerWFinal * depthRatio,
          span,
          gap: nBlocks === 2 ? gap : 0,
          bottom: layerBottom,
          top: layerTop,
          tiltDeg,
          tiltAz,
          amp,
          waves,
        });
      }

      prevCourse = course;
      prevOffsetDir = offsetDir;
      layerW = layerW * shrinkNext;
      yCursor = layerTop;
    }
  }

  return {
    slot: slotIdx,
    height,
    radius,
    burial,
    baseStoneH,
    baseFracAbove,
    baseTop,
    ring: { n: spec.baseRing, radius: ringRadius, depth: ringDepth, cover, azimuth0, spanShare },
    peaks,
    blocks,
  };
}

/** 块世界水平 AABB（yaw 旋转保守包络——缝场 contactσ 消费） */
interface BlockAABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

function blockAABB(b: RockeryBlockPlan): BlockAABB {
  const c = Math.abs(Math.cos(b.yaw));
  const s = Math.abs(Math.sin(b.yaw));
  const hx = (c * b.w) / 2 + (s * b.d) / 2;
  const hz = (s * b.w) / 2 + (c * b.d) / 2;
  return { minX: b.cx - hx, maxX: b.cx + hx, minZ: b.cz - hz, maxZ: b.cz + hz };
}

/** 点到 AABB 水平距（内含 = 0） */
function aabbDistXZ(x: number, z: number, a: BlockAABB): number {
  const dx = Math.max(a.minX - x, 0, x - a.maxX);
  const dz = Math.max(a.minZ - z, 0, z - a.maxZ);
  return Math.hypot(dx, dz);
}

/** AABB 对水平距（叠压邻接判定） */
function aabbDistAABB(a: BlockAABB, b: BlockAABB): number {
  const dx = Math.max(a.minX - b.maxX, b.minX - a.maxX, 0);
  const dz = Math.max(a.minZ - b.maxZ, b.minZ - a.maxZ, 0);
  return Math.hypot(dx, dz);
}

/**
 * 山体几何生成（零 rng——morph 参数纯消费）：
 * 每块：分段盒（tier 段位）→ 单位坐标捕获（缝场 rimσ 的 e₂ 分量）→ 各向异性
 * 定尺 → 折脊径向噪声位移 → 倾角 + 层向 yaw → 计划位落位（拉底层对底 = −burial
 * / 主峰收顶对顶 = H / 其余对底 = 计划埋入面；xz 对计划心）→ uv（u = 缝场
 * max(块缘带, 叠压接触带) / v = 全局高度归一——模块头冻结契约）→ mergeGeometries
 * 单几何零 groups。
 */
function buildRockeryGeometry(morph: RockeryMorph, spec: RockerySlotSpec): THREE.BufferGeometry {
  const totalH = morph.height + morph.burial;
  const aabbs = morph.blocks.map(blockAABB);

  // 叠压邻接表：垂直区间相交 > 0.02 且水平 AABB 距 ≤ 0.45·本块最短边（缝场 contactσ 邻域）
  const neighbors: number[][] = morph.blocks.map(() => []);
  for (let i = 0; i < morph.blocks.length; i++) {
    const bi = morph.blocks[i]!;
    const minExtI = Math.min(bi.w, bi.h, bi.d);
    for (let j = 0; j < morph.blocks.length; j++) {
      if (i === j) continue;
      const bj = morph.blocks[j]!;
      const vOverlap = Math.min(bi.top, bj.top) - Math.max(bi.bottom, bj.bottom);
      if (vOverlap <= 0.02) continue;
      if (aabbDistAABB(aabbs[i]!, aabbs[j]!) <= 0.45 * minExtI) neighbors[i]!.push(j);
    }
  }

  const parts: THREE.BufferGeometry[] = [];
  const p = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const mainPeakIdx = morph.peaks.findIndex((pk) => pk.role === 'main');
  const mainCapTier = spec.mainLayers.length;
  // 实现包围数据（逐块落位后记录——主峰收顶「实现支撑面就座」消费同源实现 AABB）
  const realized = morph.blocks.map(() => ({ minX: 0, maxX: 0, minZ: 0, maxZ: 0, maxY: 0 }));

  for (let i = 0; i < morph.blocks.length; i++) {
    const b = morph.blocks[i]!;
    const seg = b.tier === 0 ? spec.seg[0]! : b.tier === 1 ? spec.seg[1]! : spec.seg[2]!;
    const g = new THREE.BoxGeometry(2, 2, 2, seg, seg, seg);
    g.deleteAttribute('normal');
    g.deleteAttribute('uv');
    const pos = g.getAttribute('position') as THREE.BufferAttribute;
    const ex = b.w / 2;
    const ey = b.h / 2;
    const ez = b.d / 2;

    // 缝场 rimσ 分量：单位坐标 → e₂ = 三轴「到面距离」（×半边）次小值（面心大 / 块缘 0）
    const e2Arr = new Float32Array(pos.count);
    for (let v = 0; v < pos.count; v++) {
      const qx = ex * (1 - Math.abs(pos.getX(v)));
      const qy = ey * (1 - Math.abs(pos.getY(v)));
      const qz = ez * (1 - Math.abs(pos.getZ(v)));
      const lo = Math.min(qx, qy, qz);
      const hi = Math.max(qx, qy, qz);
      e2Arr[v] = qx + qy + qz - lo - hi; // 三值次小
    }

    g.scale(ex, ey, ez);

    // 折脊径向噪声位移（garden_rock 棱谱波同式——位置的连续纯函数，共位一致）
    const wsum = b.waves.reduce((s, w) => s + w.weight, 0);
    for (let v = 0; v < pos.count; v++) {
      p.fromBufferAttribute(pos, v);
      dir.copy(p).normalize();
      let d = 0;
      for (const w of b.waves) {
        d += w.weight * (1 - Math.abs(Math.sin(w.freq * dir.dot(w.dir) + w.phase)) - 0.5);
      }
      d = (d / wsum) * b.amp * p.length();
      p.addScaledVector(dir, d);
      pos.setXYZ(v, p.x, p.y, p.z);
    }

    // 姿态：倾角（水平轴按方位）+ 层向 yaw
    const tiltAxis = new THREE.Vector3(Math.cos(b.tiltAz), 0, Math.sin(b.tiltAz));
    g.applyMatrix4(new THREE.Matrix4().makeRotationAxis(tiltAxis, (b.tiltDeg * Math.PI) / 180));
    g.rotateY(b.yaw);

    // 落位：拉底层对底 = −burial（连续基底平面）；其余对底 = 计划埋入面；主峰收顶 =
    // **实现支撑面就座**（GAP-1 根因修复，Step 4 上收 2026-11-05：旧对顶落位〔对顶
    // 平移保 maxY=H〕与计划嵌入带矛盾——实现层顶低于计划〔course 高度因子 + 倾角
    // 投影 + 噪声累积〕，对顶把收顶石整体上提 = 净间隙浮空，视觉七轮报出）。就座 =
    // 足印（计划 AABB）下方同峰下层块的**实现顶最大值** − 计划嵌入带（Spec 摘要
    // #2④「上层块底埋入下层体，真几何相贯叠压」在收顶层兑现）；顶 = H 由 y 微缩放
    // 保住（形态域内——COURSE_HF 本身即 ±13% 变体带）。
    g.computeBoundingBox();
    let bb = g.boundingBox!;
    const isMainCap = b.peak === mainPeakIdx && b.tier === mainCapTier;
    let ty: number;
    if (b.tier === 0) {
      ty = -morph.burial - bb.min.y;
    } else if (isMainCap) {
      // 实现支撑面：同峰下层块中与收顶石足印（计划 AABB）水平交叠 > 0.001 者，取实现顶最大
      let supportTop = -Infinity;
      let supportPlannedTop = b.bottom; // 支撑层计划顶（同层 .top 共值——嵌入带推导源）
      for (let j = 0; j < morph.blocks.length; j++) {
        const sb = morph.blocks[j]!;
        if (sb.peak !== b.peak || sb.tier !== b.tier - 1) continue;
        const ra = realized[j]!;
        const ovX = Math.min(aabbs[i]!.maxX, ra.maxX) - Math.max(aabbs[i]!.minX, ra.minX);
        const ovZ = Math.min(aabbs[i]!.maxZ, ra.maxZ) - Math.max(aabbs[i]!.minZ, ra.minZ);
        if (ovX <= 0.001 || ovZ <= 0.001) continue;
        if (ra.maxY > supportTop) {
          supportTop = ra.maxY;
          supportPlannedTop = sb.top;
        }
      }
      const embed = supportPlannedTop - b.bottom; // 计划嵌入带保有（> 0；退化防御回退计划底）
      const seatBottom = supportTop > -Infinity ? supportTop - embed : b.bottom;
      const extent = bb.max.y - bb.min.y;
      const targetExtent = morph.height - seatBottom;
      if (extent > 1e-6) {
        const sY = targetExtent / extent;
        if (Math.abs(sY - 1) > 1e-12) {
          g.scale(1, sY, 1); // y 微缩放（xz 足印不动——骑缝/支撑水平关系精确保持）
          g.computeBoundingBox();
          bb = g.boundingBox!;
        }
      }
      ty = seatBottom - bb.min.y;
    } else {
      ty = b.bottom - bb.min.y;
    }
    const cxR = (bb.min.x + bb.max.x) / 2;
    const czR = (bb.min.z + bb.max.z) / 2;
    g.translate(b.cx - cxR, ty, b.cz - czR);
    g.computeBoundingBox();
    const rb = g.boundingBox!;
    realized[i] = { minX: rb.min.x, maxX: rb.max.x, minZ: rb.min.z, maxZ: rb.max.z, maxY: rb.max.y };

    // uv：u = 缝场 σ（max(块缘带, 叠压接触带)）；v = 全局高度归一（0 = minY，1 = 主峰收顶）
    const minExt = Math.min(b.w, b.h, b.d);
    const rimBand = 0.45 * minExt;
    const contactBand = 0.4 * minExt;
    const uvArr = new Float32Array(pos.count * 2);
    for (let v = 0; v < pos.count; v++) {
      let u = 1 - Math.min(1, e2Arr[v]! / rimBand);
      const x = pos.getX(v);
      const z = pos.getZ(v);
      for (const j of neighbors[i]!) {
        const s = 0.9 * (1 - Math.min(1, aabbDistXZ(x, z, aabbs[j]!) / contactBand));
        if (s > u) u = s;
      }
      if (u > 1) u = 1;
      uvArr[v * 2] = u;
      uvArr[v * 2 + 1] = (pos.getY(v) + morph.burial) / totalH;
    }
    g.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    g.computeVertexNormals();
    parts.push(g);
  }

  const merged = mergeGeometries(parts, false);
  for (const part of parts) part.dispose(); // merge 拷贝数据，中间体即弃
  if (!merged) throw new Error('asset_rockery: 块几何合并失败');
  return merged;
}

/** 山体色卡（preset 私有域——build 只改山体基调底材；swatch 与此同源） */
const ROCKERY_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0xb08a4f, roughness: 0.88 }, // 土黄（黄石主调——橙黄/土黄 [2][5][P1]；强光影粗面）
  weathered: { color: 0x8a7a66, roughness: 0.92 }, // 灰褐（风化变体——Spec §8 灰褐端）
  moss: { color: 0x7b8760, roughness: 0.95 }, // 苔面（苔绿基底承载缝+阴面复合富集带苔被——Step 2 新键主张候选）
} as const;

/** 卡防御面：非 'weathered'/'moss' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产三卡） */
function presetCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'weathered') return ROCKERY_PRESETS.weathered;
  if (preset === 'moss') return ROCKERY_PRESETS.moss;
  return ROCKERY_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——garden_rock 先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < ROCKERY_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_rockery',
  name: '假山叠石',
  category: 'nature',
  tags: ['自然', '假山', '叠山', '叠石', 'rockery'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：**rotationJitter = 0（零 yaw 契约）**——手放置主景件非散布件（Spec §7）：
  // uv 帧局部方位恒定使阴面/覆位表达正确（模块头 uv 帧 d 款）；用户显式旋转定向。
  // scaleJitter 0.05 温和；hueJitter 不用——石色域由色卡表达（一山一石种）
  variants: { scaleJitter: 0.05, rotationJitter: 0 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（峰型 × 体量 × 收顶 × 起脚——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域第六消费者（零扩——枚举与配对表已有值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '土黄', swatch: '#b08a4f' }, // swatch 与 ROCKERY_PRESETS default 底色同源
    { id: 'weathered', label: '灰褐', swatch: '#8a7a66' }, // 风化灰褐变体（卡 id 入卡 id 域——Step 3 接线记档）
    { id: 'moss', label: '苔面', swatch: '#7b8760' }, // 缝+阴面复合富集带苔被（Step 2 承接评估后定键；swatch 同源）
  ],
  proceduralProfile: { heightRange: { min: 1.305, max: 3.956 }, widthRange: { min: 1.768, max: 4.045 } }, // 全高（max−min 含埋深段——027.1 口径统一）跨 6 槽 canonical 实测带（探针 2026-11-04，模块头面数账）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（石变埋深不变——只改山体基调底材；非本资产三卡一律默认卡）
  const card = presetCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = ROCKERY_SLOTS[slot]!;
  const morph = deriveRockeryMorph(slot, seed);
  const geometry = buildRockeryGeometry(morph, spec);
  // 山体材质：facility 配方消费——Step 2 终态键 rockery-grain / rockery-moss
  // （rock-grain 直复用否决〔缝场帧读向失真〕+ 苔覆第五数据点新键——机械换键，
  // 键断言随同步 asset_rockery.test.ts）
  const material = params?.preset === 'moss'
    ? createFacilityRockeryMossMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
    : createFacilityRockeryStoneMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  material.flatShading = true; // 黄石块钝棱锐强光影 [5]——全槽一致（石种统一）
  return { geometry, material }; // 单材质单值形态（非数组——全块 merge 零 groups，1 draw call）
}
