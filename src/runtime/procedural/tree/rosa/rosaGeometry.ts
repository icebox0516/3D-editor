/**
 * runtime/procedural/tree/rosa/rosaGeometry —— 月季花（*Rosa chinensis* Jacq.，
 * 蔷薇科 Rosaceae 蔷薇属直立落叶灌木——FRPS 37:422；Spec @1.0 终审 2026-10-07
 * 零修正）CPU 几何生成器（T014.6 Step 3a，**灌木族第六成员 + 族内观花子域第二例
 * + 蔷薇科灌木首例 + 连续花期轴首例 + 定稿后第四纯消费成员**）。方法承接三先例：
 * - **hibiscusGeometry〔最新全链主参照〕**：多干基盘丛发射 4 级链骨架 + 黄金角
 *   互生螺旋簇内方位（互生第四成员）+ 朵级花卡宽单源 DAG（HIBISCUS_FLOWER_
 *   CARD_W_MID 同型——本例 ROSA_FLOWER_CARD_W_MID）+ 双卡 default 盛花 ∥
 *   foliage 无花 rng 恒等组织（**卡序反转第二例**）+ 三域卡组 v 域规范（复叶
 *   [0,2.97] ∥ 花 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值 3.0/6.0）+ 三档 LOD 发射
 *   计划 + 卡组 u 语义分域双契约（复叶 = 横向空间坐标 / 花 = 逐卡相位）+
 *   Low 花面壳保留（观花资产 hibiscus 判例第二例——**Low 双卡几何互异**）；
 * - **nandinaGeometry〔复叶整叶卡先例〕**：1 卡 = 1 复叶整叶承接（koe 谱系）
 *   + 滚转收敛带（复叶近同面读向保留——全幅滚转破坏羽列同面读向；rng 消费数
 *   不变仅确定性后映射）+ 顶位簇路由门（isTip——本例枝梢集生簇位同门）；
 * - **viburnumGeometry〔花位门控参照〕**：花卡资格 = 末级簇位门 + 消费后角色
 *   路由零 rng——**本例改写：单生叶腋 → 枝梢集生簇**（FRPS「花几朵集生，稀
 *   单生」——保留 L4 顶位簇每簇 2–4 朵 posHash 派生，朵位环方位/俯角/簇人口
 *   全零 rng 确定性函数）。
 *
 * ── 骨架语言（多干直立圆整丛——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：5 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 5–13°
 *   **直立丛生谱**（「直立灌木」FRPS/FOC/NC State 三源——nandina 2–6° 直立
 *   窄带与 hibiscus 5–14° 直立开张谱之间的圆整丛谱系位）+ stemCurve 0.34
 *   外拱（「枝条拱曲」P1/Bean's——圆整丛肩位〔初值 3–9°/0.22 涌现 w/h 0.63
 *   失真 → 开散探针回调终值，profile 记档〕）→ **首过渡 ts 0.30 中下位分枝**
 *   （族谱系：euonymus 0.14–0.18 近地面密丛 ↔ hibiscus 0.38 vase 上中位 ↔
 *   nandina 0.42 上部裸茎——直立圆整密丛下段带）→ L1–L4 **4 级链**（childPlan
 *   2/2/2/2 均匀叉——「小枝粗壮」自由分枝 vs nandina「少分枝」短链；**childPlan
 *   过渡索引 = level+1** 沿 nandina/hibiscus 修正位）→ 末两级（L3/L4）外段
 *   簇位 × K7 黄金角互生复叶列候选。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    族内同法第六例）──
 *   ① 骨架/干/枝/簇位/复叶位/花位候选生成**全程不读 preset**——default（连续
 *      盛花绿叶同放）与 foliage（无花绿叶）两卡源逐位同流（同 seed 同骨架：皮组
 *      X/Z 逐位相等——测试锁；**皮面跨卡恒等 2650**——bark 不读 preset 的结构性
 *      保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 7（结构计数类：槽间恒等**且卡源间
 *      恒等**——K 不进卡分源表 ROSA_CARD_PRESETS = 恒等的结构性保证，schema
 *      封闭无结构计数字段），每候选固定消费 **8 次**（互生方位抖动 φ 1 + 球面
 *      抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）
 *      + 通透 roll 每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费
 *      计数）；**方位公式零 rng**（φ_j = j×黄金角 phaseStep + 抖动——互生螺旋
 *      是身份信号）；**集生簇派生零 rng**（簇人口 n ∈ {2,3,4} / 朵位环方位 /
 *      俯角谱 / 下垂量全为 posHash 确定性散列——hibiscus 花位「方位公式零 rng」
 *      纪律的集生簇版）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **复叶整叶卡**（v∈[0.0,2.97] 叶域；foliage 恒零
 *        花卡——结构性保证）；
 *      - default = **末级（L4）顶位簇候选末 n 位路由**（「花几朵集生，稀单生」
 *        FRPS/FOC——枝梢集生位 isTip：每保留 L4 顶位簇 n = 2 + ⌊posHash×3⌋ ∈
 *        {2,3,4} 朵；簇内候选序末 n 位〔j = K−n … K−1〕→ **枝梢集生簇朵级花卡**
 *        v∈[3.0,5.95] 花域；其余候选全部保留复叶卡〔花叶同放——伴生叶零减载〕）；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合真流
 *      包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards +
 *      default.flowerCards（同存活集 + 路由零 rng 的守恒）；跨槽/跨 seed 随保留
 *      簇数浮动（通透 roll 计数 = 候选数——家族机制）。
 *
 * ── 卡语言（冻结接口 1/2 的几何实现位——1 卡 = 1 奇数羽状复叶 + 1 卡 = 1 朵
 *    集生大花）──
 *   复叶整叶卡（1 卡 = 叶量质量单元〔互生复叶列节位合并抽象〕——裁定 3 nandina
 *   先例承接）：卡宽 = leafWidth 域 **0.04–0.07m**（真复叶连柄 5–11cm 近 1:1
 *   长轴侧的配对推断幅宽带——小卡档）× 长宽比 **1.3–1.9**（连柄长 ÷ 幅宽的配对
 *   推断带中段——羽状复叶纵长读向）；卡朝向 = **水平放射外向 + 中度上举**：簇
 *   平面基 = 水平面（黄金角螺旋单侧序列展开 = 互生复叶列方位律），卡尖 = 水平
 *   放射外向 + 上举 0.30（复叶外倾中举——羽状复叶斜上展开的统计面）− r̂ 线性
 *   外拱垂 0.18（内位上举 → 外位平展微垂的自然梯度）+ 球面抖动 0.16 + **滚转
 *   收敛带 ±0.35 rad**（nandina 复叶先例的近同面收档：羽状小叶列近同面读向
 *   保留，收敛带出面错向防 z-fighting——rng 消费数不变仅确定性后映射；vs
 *   hibiscus 单叶全幅 [0,π) 滚转的单叶自由扭转差分）；卡根朝簇心（根边 v=0
 *   = 复叶叶基）。卡内小叶 3–5（稀 7）宽卵形羽列 + 锐锯齿载波 + 托叶耳状弱
 *   表达归 3b SDF。
 *   枝梢集生簇朵级花卡（1 卡 = 1 朵半重瓣大花整冠面——裁定 1 观花子域第二例）：
 *   **外向微俯卡**（vs hibiscus 外向仰面 +30°–+55° 的朝向差分位）：位置 =
 *   **枝梢集生簇派生**（簇心〔= 顶位挂点〕沿簇切向外移 0.55×簇半径〔cap 5cm〕
 *   + **下移 2.1–3.6cm**〔花梗 2.5–6cm 细长大花下垂 P1 nodding 互证——花位低于
 *   枝梢的悬垂读向〕+ 朵位环散布半径 0.7–2.0cm〔集生 2–4 朵的簇内错位——
 *   posHash 环方位〕）；花面法线 = **朵位环方位 × 俯角 8°–35°**（外向微俯谱
 *   ——花梗细长大花下垂的冠面读向；posHash 确定性散列〔零 rng〕逐卡派生，测试
 *   锁带）；卡宽 = 花卡宽域 **0.04–0.05m**（真花径 4–5cm 近 1:1——朵级已是
 *   质量单元）× 近圆比 0.9–1.1（半重瓣辐射对称冠面；外轮 5 瓣 + 内轮错半相位
 *   + 蕊心黄残存归 3b SDF）；u = 逐卡相位（花木族花卡契约——横向空间坐标由
 *   3b 方案 A 位置投影重建，3b import ROSA_FLOWER_CARD_W_MID 归一）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第五→第六数据点：域阈值 3.0 / 6.0
 *    承 pittosporum/viburnum/nandina/hibiscus 终态；两卡种 u 语义分域承载）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔复叶叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1 修复轮
 *     终态族契约，材质复叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；逐卡相位/
 *     变奏宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（卡根〔冠面下缘〕3.0 → 卡尖〔冠面上缘〕5.95，
 *     <6.0 守卫）：u = **逐卡相位**（候选 rand 卡内 6 顶点同值——花木族花/果卡
 *     契约〔yedoensis/koe/lagerstroemia/pittosporum/viburnum/nandina/hibiscus
 *     同契约〕；横向空间坐标由 3b 方案 A 位置投影重建〔s = dot(position,
 *     normalize(cross(UP, 花面法线))) / ROSA_FLOWER_CARD_W_MID〕）；**u 不当
 *     横向空间坐标用**——两卡种 u 语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：全网格
 *     v 域身份标记单调可分（v<3 ⇔ 复叶卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮），深度材质
 *     可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v = 6.0 + ageNorm·0.97
 *     单调**（**三段谱输入第六式**：嫩端红紫 twigColor ↔ 中段绿 stemGreen ↔
 *     老端褐 oldStemColor——NC State「红紫 → 绿 → 褐」三段；**段点阈值归 3b
 *     定**，几何只保证 v 域单调可分；色值 import ROSA_PRESET_COLOR_ANCHORS.
 *     stemYoung/stemGreen/stemBrown 单源禁手写〔冻结接口 6——色锚在 profile，
 *     几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6 顶点
 *     同值（组 1 全卡真实值；皮组恒 0）——花卡 uv.u 与 aLeafRand 同值双消费
 *     （相位 + 变奏一源；花色谱统计谱〔红主读向/粉/白稀/紫端——3b aLeafRand
 *     消费〕同宿主）；aBend 卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两
 *     卡种同公式同常数；**花卡面卡的顶点契约实值**〔分档在 3b 材质侧消费〕）；
 *     aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——rosaShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 5 干 → 枝级展开 [5, 10, 20, 40, 80]（childPlan 2/2/2/2 均匀叉〔含
 *   末位 1.0 延伸延续枝〕——4 级链族默认）；
 *   簇位 = L3 40×3 + L4 80×3 = **360**（末两级挂簇——外段互生复叶列）；
 *   卡候选 = 360 × K(=7) = **2520**（双卡分源共用；K = 7 互生复叶列卡 + 奇数
 *   保花位 Mid 掩码延续的结构位）；
 *   皮面 = 基盖 5×6 + 基干管 5×6×5×2 + L1 10×5×4×2 + L2 20×4×3×2 +
 *   L3 40×3×2×2 + L4 80×3×2×2 = **2650**（槽间/卡源间恒等——拓扑结构性保证）；
 *   High 总面结构性上限 = 皮 2650 + 卡候选 2520×2 = **7690 ≤ 灌木带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（Step 3a 探针 2026-10-07〔中断恢复重验复测同值〕，规范种子
 *   morphSeedOf——Probe 横扫全表；48 组合全表见 rosaLod 分件 TOTAL_LOCK）**：
 *   slot-0 rng 消费六组合〔三档 × 双卡〕恒等 **24198**；簇位保留 **280**（L3
 *   120 + L4 160——其中顶位簇 L3 40 / L4 76）/ 剔除 **80** = 360；卡候选
 *   **1960**（保留簇 × K7）→ 存活 **1515**（通道剔 0 + 密度场剔 445）；
 *   default 复叶 **1326** + 花 **189** = foliage 复叶 **1515**（对账不变量）；
 *   High 总面 **5680** = 皮 2650 + 卡 1515×2；8 槽 × 双卡实测带：High
 *   **4984–5976** ≤ 20000 全落带 / Mid **2066–2632**（≤ 5000 带内；**部分槽
 *   低于族带 Mid 下界 2500 = 越下界记档**——朵级小卡 + 复叶卡构型的结构性低位，
 *   预算带第六数据点归族门〔nandina Mid 598 越下界先例同型〕）/ Low default
 *   **970–1078** ∥ foliage **938–1006** ⊆ [800, 1600] 全落带；涌现带 h
 *   **1.049–1.882**（⊆ 消费主档 [1.0, 2.0]，slot-0 锚 1.515 ⊂ 锚 1.5 ±10%
 *   宽带）/ w **1.005–1.828** / **涌现 w/h 0.835–1.274 记档带**（slot-2
 *   1.274 微越族工程带上界 1.22——槽级记档归族门〔裁定 7〕；envelopeWidthRatio
 *   仅密度场参考系——五先例同型：物理冠幅 = 干姿 + 枝级外拱 + 小卡外伸共构；
 *   Step 4 像素判读取舍记档）；花卡人口 8 槽 **122–189** 朵/株（slot-0 = 189
 *   ——连续盛花满树统计态）；**Mid 花卡 = 花身份 Mid 延续**（集生簇末位
 *   j = K−1 = 6 ⊂ 掩码偶数集恒入选 = 每保留顶位簇 ≥1 朵 Mid 存活的结构位；
 *   实测 slot-0 103、8 槽 66–107；nandina K3 / hibiscus K9 同判例第三例的
 *   结构位实证）；minY 三档 × 双卡全 0。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；档位
 *   缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/降段数——
 *   被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 2650）；卡组全量烘焙（foliage 全复叶卡 ∥
 *     default L4 顶位簇候选末 n 位 → 枝梢集生簇花卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不发射
 *     （末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）+ **卡掩码
 *     j % 2 < 1（7 选 4 = 57%——族标准 Mid 子集语义对 K7 奇数的取整档：j=0/2/
 *     4/6 入选〔**花位末 n 位 ⊇ j=6 恒入选 = 花身份 Mid 延续**——集生簇每簇
 *     ≥1 朵 Mid 存活；hibiscus K9 同判例的结构位复刻〕）** + 皮 730（基盖 30 +
 *     基干 180 + L1 200 + L2 320〔站点隔 1 抽 1〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 410）+ 冠 = High 簇位表
 *     驱动的**簇心代表壳卡**（**隔簇保留**〔stride 2〕× 交叉双竖卡——竖向居中
 *     锚定〔根边下移 half/2 不涨出 High bbox〕；半幅 = 簇半径 + 0.05m 余量 +
 *     宽轴比 = 1/aspect 域中值 1/1.6 同源派生）+ **花身份 Low 保留（观花资产
 *     hibiscus 判例第二例——派遣简报冻结接口 5 授权）**：default 卡源对保留
 *     L4 **顶位**簇隔 1 取 1（stride 2）发射**朵级花面壳卡**（花域 v∈[3.0,5.95]
 *     ——花面几何与 High 花卡同派生函数〔枝梢集生位 + 外向微俯，零 rng〕，宽 =
 *     花卡宽域中值同源）——**保留判据**：观花资产身份轴 = 远读花色冠混相（Spec
 *     §7 远距「红粉花色冠层读向」——花卡 @Low 观距朵级近亚像素但花色冠混相仍
 *     为远读身份位，花域壳卡经 3b 花色谱 SDF 承载冠面花色点彩；本资产 default/
 *     foliage 叶冠同绿，花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位——
 *     hibiscus 判例承接）⇒ **Low 双卡几何互异（花域壳卡人口差——
 *     presetSplitsGeometry 的 Low 侧语义）**；壳卡零 rng ⇒ Low 双卡 rng 消费仍
 *     逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——方位公式/集生簇派生/朵位环方位/俯角/壳卡身份为
 *   零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候
 *   选无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；
 *   双卡同理：preset 只改消费后映射，不改消费次数）。**探针闭包教训（011.3 ③）**：
 *   rng 消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——消费次数以测试
 *   锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      rosaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值偏差
 *      归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**（材质/深度材质
 *      GLSL 归 3b——几何侧 customDepthMaterial 只透传引用〔资产入口〕）；皮刺
 *      不建模（裁定 4——密度全域无典型档 + 亚像素）、果不建模（裁定 5）、无
 *      autumn/winter 卡（裁定 8——落叶季相记档归 meta）；托叶耳状分离端亚像素
 *      零承诺（裁定 3）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ROSA_SLOT0_PROFILE } from './rosaShapeProfile';
import type { RosaCardPresetId } from './rosaShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（复叶 ∥ 花）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 复叶卡宽/花卡宽、aspectU → 复叶长宽比/花近
 *  圆比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 复叶卡根→尖方向（水平放射外向 + 上举——互生复叶列；花卡不消费此朝向〔外向
   *  微俯另有集生簇派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 复叶卡宽轴（滚转收敛映射后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：复叶卡 → leafWidth 域 / 花卡 → 花卡宽域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（复叶卡 aspect 域 / 花卡近圆比域——两卡种都消费此值
   *  〔花冠面逐卡微变幅〕） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主；花卡 uv.u 同值双消费 + 花色谱统计谱宿主） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..6：Mid 掩码 j%2<1 位 + **集生簇末 n 位路由位**（j ≥ K−n——
   *  default 枝梢集生簇花卡的固定派生位段，零 rng；K7 奇数 ⇒ j=6 恒入选 Mid
   *  掩码 = 花身份 Mid 延续的结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的外段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——**花面外向方位基**）+ 半径 +
 *  顶位标记（spread=1 生成位——**枝梢集生簇花卡路由门**） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；**枝梢集生簇路由标记**：「花几朵集生」的枝梢
   *  位语义，零 rng 固定派生） */
  isTip: boolean;
}

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——通透规则①） */
interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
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

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number;
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  stems: StemRecord[];
  levelBranches: number[]; // [基干, L1, L2, L3, L4] = [5, 10, 20, 40, 80]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（中下位分枝断言面——首过渡 ts 0.30 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface RosaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 复叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 花路由后余量
     *  复叶卡〔花叶同放伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表
     *  复叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；foliage 恒 0〔结构性
     *  保证〕；Low default = 花面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: RosaCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2, L3, L4] = [5,10,20,40,80]）+ L1 挂点 Y（中下位分枝断言面） */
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip——**枝梢集生簇路由面**） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——复叶 + 花两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——**末级顶位簇挂点断言**的消费面：花卡
     *  挂 L4 顶位簇〔枝梢集生位〕） */
    flowerCardClusters: number[];
    /** 逐花卡俯角（度，自水平——外向微俯实测账；设计带 [8, 35]：花梗 2.5–6cm
     *  细长大花下垂 P1 nodding 互证的确定性散列派生，零 rng） */
    flowerNodDeg: number[];
  };
}

/** 世界向上基向量（只读复用） */
const UP = new THREE.Vector3(0, 1, 0);

/** rng → [0,1) 均匀；对称抖动 ±span */
function jitter(rng: () => number, span: number): number {
  return (rng() - 0.5) * 2 * span;
}

/** rng → 单位球面随机方向（两次 rng 消费：z 平均分布 + 方位角均匀） */
function randUnit(rng: () => number): THREE.Vector3 {
  const z = rng() * 2 - 1;
  const az = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return new THREE.Vector3(r * Math.cos(az), z, r * Math.sin(az));
}

/** 点到线段距离平方（通道判定；p 在 [a,b] 参数域外取端点距离） */
function distToSegmentSq(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  const t = lenSq > 1e-12 ? Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / lenSq)) : 0;
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return dx * dx + dy * dy + dz * dz;
}

/** x → [0,1)（确定性散列分量——集生簇人口/朵位环方位/俯角/壳卡身份的基元） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——集生簇派生/花面方位/俯角/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 月季骨架姿态常量（euonymus/pittosporum/viburnum/nandina/hibiscus 整体复制
//    ——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  「直立后段微拱」圆整丛肩位的确定性零 rng 漂移；与 levels.arch 枝级外拱两段
 *  共构圆整丛拱语言〔「枝条拱曲」的干级侧〕） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.16 斜出 → L4 0.28 末级外拱〔「枝条拱曲」的枝级梯度——hibiscus
 *  0.14→0.26 同构偏强一档〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.66 = 本例探针定档**〔族值 0.74 = 4 级
 * 链〔hibiscus〕/ 0.80 = 2 级短链〔nandina〕——本例 4 级链 + CHILD_H_MIX 收档
 * 0.58（圆整开散的枝级侧）下链上延伸偏高一档（初值 0.74 涌现 H/TH 1.166 vs
 * hibiscus 1.057）→ 下修；探针实测对锚 ±10% 宽带，越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.66;

/** 干基半径域（比例——×树高）：1.5m 档直立丛生中细干 Ø 1.0–1.9cm（P1 4–6
 *  canes 直立微拱丛的工程干径带——vs nandina 细 cane 同段 / hibiscus vase 中
 *  干 1.6–3.0cm 偏细一档；DBH Unknown——工程设定；rank 起径乘子另乘；slot-5
 *  大体量 1.82m 档 Ø 1.2–2.3cm——干径随树高同比） */
const STEM_BASE_R_MIN = 0.0032;
const STEM_BASE_R_SPAN = 0.0032;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：L1 0.32 上冠长枝
 *  + L2 0.44 + L3 0.58 + L4 0.62 末级复叶花梢渐次延长〔当年生新梢叶花位——
 *  4–9 月连续花茬的新梢层〕；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的微上举） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（圆整等宽丛开散的枝级侧：水平分量 **0.58**〔族默认
 *  0.8 的圆整开散收档——hibiscus 0.66 再收一档；vs nandina 0.54 窄收档——
 *  rounded 等宽冠的枝群横展读向〕× 上举 0.32–0.62〔当年生新梢上举成花位——
 *  连续花茬新梢层读向〕；**探针定档**：初值 0.66 涌现 w/h 0.63 显著低于配置
 *  0.98〔圆整等宽身份失真〕→ 收档开散，与 stemLean/stemCurve 共构物理冠幅） */
const CHILD_H_MIX = 0.58;
const CHILD_UP_MIN = 0.32;
const CHILD_UP_SPAN = 0.3;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；本种 0.44 中位 = 直立圆整密丛下段带的密度场侧） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 互生复叶列卡语言常量（nandina 复叶先例承接 + 羽状近同面实例改写——冻结
//    接口的几何实现位；数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+
//    本节姿态常量） ──

/** 黄金角互生螺旋方位抖动 ±0.35 rad（≈±20°——互生螺旋可读优先的中档抖动；
 *  方位公式本身零 rng——互生螺旋是身份信号〔单侧序列无对生镜像对〕） */
const ALTERNATE_JITTER = 0.35;
/** 簇形球面抖动幅度（复叶列自然不齐 + 竖向错位防 z-fighting——小卡全幅出面
 *  的机制配额〔滚转收敛带让位的补偿抖动〕） */
const FOLIAGE_WOBBLE = 0.16;
/** 复叶面上举分量（卡尖沿水平放射向的竖向偏置基——羽状复叶斜上展开读向）+
 *  外拱垂（r̂ 线性增长的下垂项：内位上举 0.30 → 外位 r̂=1 净 0.12 上举〔平展
 *  微垂梯度——复叶外倾展开的自然统计面〕；确定性零 rng〔r̂ 已抽样值复用〕） */
const PINNATE_PLANE_LIFT = 0.3;
const PINNATE_ARCH_DROOP = 0.18;
/** 卡根水平外伸 cap（米）：卡根水平外伸 r̂×簇半径 的钳制上限（小卡档 0.04–0.07
 *  宽 → 卡半宽 0.02–0.035——外伸 ≤ 簇半径×~1 的节位放射位；确定性后映射零 rng
 *  ——簇记录 radius 不动〔簇级抑制/通透判定几何不变 ⇒ 计数结构性不动〕，仅
 *  烘焙卡位收束） */
const LEAF_OUTREACH_CAP = 0.07;
/** 滚转收敛带 ±0.35 rad（≈±20°——nandina 复叶先例的近同面收档第二例：羽状
 *  小叶列近同面读向保留（全幅滚转破坏羽列同面读向），收敛带保留出面错向防
 *  z-fighting；rng 消费数不变〔1 次〕，仅确定性后映射） */
const PINNATE_ROLL_BAND = 0.7;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 枝梢集生簇朵级花卡语言常量（冻结接口 1 的几何实现位——观花子域第二例；
//    数值依据 Spec §花账目：花径 4–5cm 近 1:1〔朵级已是质量单元〕+「花几朵
//    集生，稀单生」FRPS/FOC + 花梗 2.5–6cm 细长大花下垂 P1 nodding 互证） ──

/** 花卡宽域（米）：真花径 **4–5cm**（「直径4-5厘米」FRPS ＝ "4–5 cm in diam."
 *  FOC ＝ under two inches NC State 三源）**近 1:1 映射**（朵级已是质量单元；
 *  半重瓣冠面〔外轮 5 瓣 + 内轮错半相位 + 蕊心黄残存〕归 3b SDF）。**冻结
 *  接口 2 派生源——卡宽域 0.04–0.05 单域直取中值 0.045（ROSA_FLOWER_CARD_
 *  W_MID，沿 hibiscus DAG）** */
const FLOWER_CARD_W_MIN = 0.04;
const FLOWER_CARD_W_SPAN = 0.01; // → 0.05（真花径上界）
/** 花冠面近圆比域（半重瓣辐射对称冠面的逐卡微变幅——朵级统计面近方卡；vs 复叶
 *  卡 aspect 1.3–1.9 纵长的域差分） */
const FLOWER_RATIO_MIN = 0.9;
const FLOWER_RATIO_SPAN = 0.2; // → 1.1
/** 花面俯角域（度，自水平向下——**外向微俯**）：花梗 2.5–6cm 细长大花下垂
 *  （P1 双问 nodding）读向的工程带 **8°–35°**（微俯→显著俯谱——vs hibiscus
 *  外向仰面 +30°–+55° 的朝向差分位；posHash 确定性散列逐卡派生，零 rng） */
const FLOWER_NOD_MIN_DEG = 8;
const FLOWER_NOD_SPAN_DEG = 27;
/** 枝梢集生簇派生常量：花位 = 簇心〔顶位挂点〕沿外向方位外移 0.55×簇半径（cap
 *  5cm——花显于枝梢叶幕表面的集生位）+ **下移 0.021–0.036m**（花梗 2.5–6cm
 *  细长大花下垂——花位低于枝梢的悬垂读向；posHash 逐朵变幅）+ 朵位环散布
 *  半径 0.007–0.02m（集生 2–4 朵的簇内错位——朵间不重叠的近距散布） */
const FLOWER_AXIL_OUT = 0.55;
const FLOWER_AXIL_OUT_CAP = 0.05;
const FLOWER_HANG = 0.03;
const FLOWER_SPREAD_R = 0.02;
/** 集生簇人口域：n = 2 + ⌊posHash×3⌋ ∈ {2,3,4}（「花几朵集生」FRPS ＝
 *  "Flowers 4 or 5 and fasciculate" FOC ＝ "carried in groups of four or five"
 *  NC State——2–4 朵/簇工程档〔密集端 4–5 收一档防 Low 观距糊团〕；零 rng
 *  确定性派生） */
const FASCICLE_MIN = 2;
const FASCICLE_SPAN = 3;
/** 花面方位判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FLOWER_AXIS_SALT = 7.1;
/** 花面俯角判定盐（与方位盐/集生簇盐/散布盐错开） */
const FLOWER_NOD_SALT = 13.3;
/** 集生簇人口判定盐（每保留 L4 顶位簇一次派生） */
const FASCICLE_SALT = 17.9;
/** 朵位环散布判定盐（每朵两个通道：环方位 + 环半径） */
const FLOWER_SPREAD_SALT = 23.7;

/**
 * 花卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 2）：
 * = (花卡宽下限 + 上限) / 2 = (0.04 + 0.05) / 2 = **0.045**（单域直取中值——
 * 沿 hibiscus HIBISCUS_FLOWER_CARD_W_MID 同型 DAG：单源 = 本文件两域常量；
 * 派生非双写）；3b 方案 A 横向重建 s = dot(position, normalize(cross(UP,
 * 花面法线))) / 本值 的归一分母 import 消费（pittosporum PITTOPORUM_FLOWER_
 * CARD_W_MID / viburnum FLOWER_CARD_W_MID / nandina FRUIT_PANICLE_CARD_W_MID /
 * hibiscus HIBISCUS_FLOWER_CARD_W_MID 同型第五例：单源在几何，禁双写禁硬编码）。
 */
export const ROSA_FLOWER_CARD_W_MID = (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN)) / 2;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第五→第六数据点：阈值 3.0 / 6.0 承
//    pittosporum/viburnum/nandina/hibiscus 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（复叶叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质复叶 SDF 卡心
 *  居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：卡根（冠面下缘）3.0 → 卡尖
 *  （冠面上缘）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**
 *  （候选 rand 卡内 6 顶点同值——花木族花/果卡契约；横向空间坐标由 3b 方案 A
 *  位置投影重建——与复叶卡 u 分立双契约） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;
/** 皮域 uv 常量（三域之三：皮域 v ∈ [6.0, 6.97]）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<3 ⇔ 复叶
 *  卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮），**枝龄 v 域门控 v = 6.0 + ageNorm·0.97
 *  单调**（**三段谱输入第六式**：嫩端红紫 twigColor ↔ 中段绿 stemGreen ↔ 老端
 *  褐 oldStemColor——NC State 三段谱的 3b 消费面，**段点阈值归 3b 定**、几何
 *  只保证单调；归一弧长 = 枝龄代理：干基段 v≈6.0 老干端 / 梢段 v≈6.97 当年生
 *  嫩红紫端） */
const BARK_UV_V_BASE = 6.0;
const BARK_UV_V_TIP = 6.97;
const BARK_UV_V_CAP = 6.485;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序） ──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1, L2, L3, L4]（High = profile 原值；Mid/Low 原段 + 站点抽稀） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1–L4 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=7 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔7 选 4 = 57%——族标准 Mid 子集语义对 K7 奇数的取整档；
   *  花位末 n 位 ⊇ j=6 恒入选 = 花身份 Mid 延续——集生簇每簇 ≥1 朵 Mid 存活〕；
   *  候选生成/通透过滤/花位路由/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域）+ default 花身份保留位（每个入选 L4 顶位簇发射
   *  花面壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_rosa.asset〔收尾 Step 交付〕；48 组合全表锁见
 * rosaLod 分件）：
 * - High 皮 2650（拓扑恒等不动：基盖 30 + 基干 300 + L1 400 + L2 480 + L3 480 +
 *   L4 960）；Mid 皮 730 = 基盖 30 + 基干 180 + L1 200 + L2 320（径向原段 +
 *   站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据〕）；
 *   Low 皮 410 = 基盖 30 + 基干 180 + L1 200（基干 + L1 极简管——族「基干 + L1」
 *   Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——7 选 4 = 57%，族标准 Mid 子集语义
 *   的 K7 取整档；花位末 n 位 ⊇ j=6 ⊂ 偶数集 ⇒ 集生簇每簇 ≥1 朵 Mid 存活）。
 * - Low 卡 = **隔簇叶壳**（stride 2）+ **default 花面壳卡**（每个入选 L4 顶位簇
 *   1 朵——花身份 Low 保留判例第二例：观花资产远读花色冠混相经花域壳卡承载
 *   〔Spec §7 远距「红粉花色冠层读向」——default/foliage 叶冠同绿，花色冠混相
 *   无叶色承载位 ⇒ 花域壳卡为唯一承载位；hibiscus 判例承接〕；人口 ≈ High 花卡
 *   簇基数 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——presetSplitsGeometry 的
 *   Low 侧语义〕；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等）。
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
      shellStride: 1,
    };
  }
  if (level === 'mid') {
    // 径向 6/5/4/3/3 原段 + 隔 1 抽 1（曲线弦近似）+ L3/L4 末梢管不发射（末梢
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（7 选 4——
    // 族标准 Mid 子集语义对 K7 奇数的取整档；花位末 n 位 ⊇ j=6 恒入选 = 集生簇
    // 花身份 Mid 延续）
    return {
      radial: [6, 5, 4, 3, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, false, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 410；L2–L4 不发射
  // 〔递归照常走完消费 rng/派生簇位与卡候选〕）；冠层转壳卡模式——隔簇（stride 2）
  // 发射叶域交叉双竖壳卡 + default 每个入选 L4 顶位簇发射花面壳卡（花身份保留）
  return {
    radial: [6, 5, 4, 3, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 2,
  };
}

/** 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 +
 *  恒保末站）。**末站保位按索引判非值判**（族先例值等判在恒径管上丢末站——数值
 *  radii 相邻相等时末站被「去重」而 Vector3 站点表保留 ⇒ pts/radii 长度错位 ⇒
 *  radii[i+1] undefined → NaN 顶点〔nandina endR 恒径细梢暴露——hibiscus 修正
 *  位沿用〕）*/
function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  let lastIdx = -1;
  for (let i = 0; i < list.length; i += step) {
    out.push(list[i]!);
    lastIdx = i;
  }
  if (lastIdx !== list.length - 1) out.push(list[list.length - 1]!);
  return out;
}

/** Low 叶壳卡半幅余量（米）：复叶小卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长（0.04–
 *  0.07 宽 × 1.3–1.9 长宽比 → 卡长 0.05–0.13——小卡档）——取 0.05 使壳卡吞并簇
 *  半径 + 常态伸出代表域（**竖向居中锚定**下壳卡不涨出 High bbox，极值叶尖仍由
 *  High 决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.05;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [1.3, 1.9] 单源，壳卡
 *  与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((1.3 + 1.9) / 2);

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇多卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——无树皮微起伏：皮语言不立号第六例维持〔皮刺不建模
 *  裁定 4——密度全域无典型档〕）：沿站点序列逐段发射外向绕制四边形（右手系
 * (N,B,T) 下外向）；uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结
 * 接口——每管归一：**枝龄 v 域门控 v = 6.0 + ageNorm·0.97 单调**〔嫩端红紫 ↔
 * 中段绿 ↔ 老端褐三段谱的 3b 消费面——**段点阈值归 3b**，色值 import
 * ROSA_PRESET_COLOR_ANCHORS.stemYoung/stemGreen/stemBrown 单源，几何侧零色值〕
 * 与环向纹带；族先例同法逐段复制）。
 */
function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));
  const totalArc = Math.max(1e-6, arcs[stations - 1]!);
  const vOf = (i: number): number => BARK_UV_V_BASE + (arcs[i]! / totalArc) * (BARK_UV_V_TIP - BARK_UV_V_BASE);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = vOf(i);
    const vB = vOf(i + 1);
    for (let j = 0; j < radial; j++) {
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      /** 单顶点发射（θ 分数 u → 环向基展开；法线 = 环向外向 e(θ)） */
      const emit = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, r: number, u: number, v: number): void => {
        const theta = u * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        sink.pos.push(p.x + (n.x * ct + b.x * st) * r, p.y + (n.y * ct + b.y * st) * r, p.z + (n.z * ct + b.z * st) * r);
        sink.nrm.push(n.x * ct + b.x * st, n.y * ct + b.y * st, n.z * ct + b.z * st);
        sink.uv.push(u, v);
      };
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制）
      emit(pA, nA, bA, rA, u0, vA);
      emit(pA, nA, bA, rA, u1, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pA, nA, bA, rA, u0, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pB, nB, bB, rB, u0, vB);
    }
  }
}

/** 基干底盖（per 干）：封住从上方斜看进空心干身的可见洞；扇面 (c, V_j, V_{j+1})，
 *  法线 −Y（贴地朝下——近地视角不可见，封洞功能位）；v = 皮域带中位。 */
function emitBaseCapTri(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0);
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, BARK_UV_V_CAP],
      [v1, 0.5 + 0.5 * Math.cos(th1), BARK_UV_V_CAP],
      [v0, 0.5 + 0.5 * Math.cos(th0), BARK_UV_V_CAP],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(-tangent.x, -tangent.y, -tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

// ── 卡发射（组 1——复叶卡 v∈[0.0,2.97] / 花卡 v∈[3.0,5.95]；两卡种同 emitCard
//    顶点流，u 语义按卡种分域：复叶 = 横向 0–1 空间坐标 / 花 = 逐卡相位） ──

/** 6 顶点卡横向空间坐标布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 /
 *  r1/t1 右缘 1，根边与尖边同映射） */
const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口 2——u 语义按
 * 卡种分域）：**复叶卡 u = 卡内横向空间坐标 [0,1]**（SDF 卡心居中消费——014.1
 * 修复轮终态族契约）/ **花卡 u = 逐卡相位**（候选 rand 卡内 6 顶点同值——花木族
 * 花卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；v = 沿卡长轴根 → 尖
 * （各自 v 域）。aLeafRand = cardRand（逐卡相位/变奏宿主——两卡种共用；花卡
 * uv.u 同值双消费 + 花色谱统计谱同宿主）；aBend 根→尖非降（根 0.12·hw / 尖
 * 0.52+0.44·hw——两卡种同公式同常数，**花卡面卡的顶点契约实值**〔分档在 3b
 * 材质侧消费〕，皮组恒 0）。
 */
function emitCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  cardRand: number,
  uPhase: boolean,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（簇内节位端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；丛顶卡 > 丛底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[0], vBase, bendRoot],
    [r1, uPhase ? cardRand : U_SPATIAL_LAYOUT[1], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[2], vTip, bendTip],
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[3], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[4], vTip, bendTip],
    [t0, uPhase ? cardRand : U_SPATIAL_LAYOUT[5], vTip, bendTip],
  ];
  for (const [v, u, vv, bb] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(bb);
  }
}

/**
 * Low 叶壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅
 *  （卡语言比例在 Low 壳卡延续：1/aspect 域中值 1/1.6）、高轴 UP × 半幅；
 *  **竖向居中锚定**（根边下移 half/2——密丛冠的 Low 壳不涨出 High bbox：壳卡
 *  竖域 [cy − half/2, cy + half/2]）；六顶点卡 / uv = **叶域契约**（u = 卡内横向
 *  空间坐标 {0,1}——与 High 复叶烘焙卡同契约；v ∈ [0.0, 2.97]——壳卡 = 簇心
 *  代表复叶卡〔「1 卡 = 整簇复叶列」语义的远距化〕，档间 SDF 同消费）/ aLeafRand
 *  = 壳卡簇心散列身份 / aBend 契约与 High 卡同构（同公式同常数）；卡面法线 =
 *  w × UP（水平——竖卡双面读向）。
 */
function emitShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  hw: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const base = center.clone().addScaledVector(UP, -half * 0.5); // 竖向居中锚定
  const r0 = base.clone().addScaledVector(w, -halfW);
  const r1 = base.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
}

/**
 * 枝梢集生簇朵位派生（**零 rng 确定性函数**——hibiscus 花位「方位公式零 rng」
 * 纪律的集生簇版；High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 簇人口 n = 2 + ⌊posHash×3⌋ ∈ {2,3,4}（「花几朵集生」FRPS/FOC——2–4 朵/簇
 *   工程档，密集端 4–5 收一档防 Low 观距糊团）；
 * - 每朵位置 = 簇心〔顶位挂点〕沿外向方位外移 FLOWER_AXIL_OUT×簇半径（cap 5cm
 *   ——枝梢集生位）+ **下移 0.021–0.036m**（花梗 2.5–6cm 细长大花下垂——P1
 *   nodding 互证）+ 朵位环散布半径 0.007–0.02m（集生簇内错位——环方位
 *   posHash）；
 * - 每朵朝向 = 朵位环方位（微偏簇外向基 0.3——集生散布的弱相干）× **俯角
 *   8°–35°**（外向微俯谱——花面法线 = 方位×cos(nod) − UP×sin(nod)）；
 * - 外向基 = 簇切向水平投影（近铅垂回退 posHash 方位盐）。
 * 返回逐朵 { pos, w, l, axis, nodDeg }（k = 0…n−1——候选末位段 j = K−n+k 路由
 * 的消费面）。
 */
function flowerFascicleOf(
  cluster: { cx: number; cy: number; cz: number; radius: number; dirX: number; dirY: number; dirZ: number },
  saltShift: number,
): {
  count: number;
  placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[];
} {
  const { cx, cy, cz, radius } = cluster;
  // 簇人口（零 rng——每顶位簇一次派生）
  const count = FASCICLE_MIN + Math.floor(posHash(cx, cy, cz, FASCICLE_SALT + saltShift) * FASCICLE_SPAN);
  // 外向基向：簇切向水平投影（近铅垂回退 posHash 方位盐）
  let outward = new THREE.Vector3(cluster.dirX, 0, cluster.dirZ);
  if (outward.lengthSq() < 1e-6) {
    const az = posHash(cx, cy, cz, FLOWER_AXIS_SALT + saltShift) * Math.PI * 2;
    outward.set(Math.cos(az), 0, Math.sin(az));
  }
  outward.normalize();
  // 集生簇基位 = 簇心沿外向外移（cap）——花显于枝梢叶幕表面
  const fascicleBase = new THREE.Vector3(cx, cy, cz).addScaledVector(
    outward,
    Math.min(FLOWER_AXIL_OUT * radius, FLOWER_AXIL_OUT_CAP),
  );
  const placements: {
    pos: THREE.Vector3;
    w: THREE.Vector3;
    l: THREE.Vector3;
    axis: THREE.Vector3;
    nodDeg: number;
  }[] = [];
  for (let k = 0; k < count; k++) {
    // 朵位环方位 + 环半径（零 rng——每朵两通道散列）
    const ringAz = posHash(cx, cy, cz, FLOWER_SPREAD_SALT + k * 1.31 + saltShift) * Math.PI * 2;
    const ringR = FLOWER_SPREAD_R * (0.35 + 0.65 * posHash(cx, cy, cz, FLOWER_SPREAD_SALT + 40.7 + k * 1.13 + saltShift));
    const ringDir = new THREE.Vector3(Math.cos(ringAz), 0, Math.sin(ringAz));
    // 花位 = 集生基位 + 环散布 + 下垂（花梗 2.5–6cm 细长大花下垂——逐朵变幅）
    const hang = FLOWER_HANG * (0.7 + 0.6 * posHash(cx, cy, cz, FLOWER_NOD_SALT + 31.3 + k * 0.59 + saltShift));
    const pos = fascicleBase.clone().addScaledVector(ringDir, ringR).addScaledVector(UP, -hang);
    // 花面朝向：朵位环方位（弱偏簇外向基 0.3——集生散布的弱相干）× 俯角 8°–35°
    const nodDeg = FLOWER_NOD_MIN_DEG + posHash(cx, cy, cz, FLOWER_NOD_SALT + k * 0.87 + saltShift) * FLOWER_NOD_SPAN_DEG;
    const nod = THREE.MathUtils.degToRad(nodDeg);
    const facing = ringDir.clone().addScaledVector(outward, 0.3).normalize();
    const axis = facing
      .clone()
      .multiplyScalar(Math.cos(nod))
      .addScaledVector(UP, -Math.sin(nod))
      .normalize();
    const w = new THREE.Vector3(-facing.z, 0, facing.x).normalize(); // 面内水平宽轴
    const l = w.clone().cross(axis).normalize(); // 面内上向长轴（v 根→尖沿之）
    placements.push({ pos, w, l, axis, nodDeg });
  }
  return { count, placements };
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步游走 +
 *  末级外拱下垂偏置（levels[].arch 沿 t 增强——「枝条拱曲」的枝级梯度）；起径 =
 *  挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER；子枝挂点
 *  内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（L3 次级承
 *  clustersL3 组 / L4 末级承 clustersL4 组——4 级链下末两级 = L3/L4）：
 *  黄金角互生复叶列候选〔簇平面基 = 水平面（u1 = 分枝相位角水平基——互生复叶列
 *  方位律；**φ_j = j×黄金角 + 抖动单侧序列**——π 步进对生对的互生改写位：无
 *  ±s 镜像对〕〕；通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]——
 *  「逐过渡级一项」契约的正确过渡消费；nandina/hibiscus 修正位沿用）。
 *  LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 *  抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略消费）。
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
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——「枝条拱曲」梯度；
      // 确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }

  // 管发射按档位计划：未发射级（Mid L3/L4、Low L2–L4）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[1 + level]!) {
    emitTube(ctx.bark, thinStations(pts, lod.stationStep[1 + level]!), thinStations(radii, lod.stationStep[1 + level]!), lod.radial[1 + level]!);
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

  // ── 末两级簇位（level 2 = L3 次级〔clustersL3 组〕/ level 3 = L4 末级
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔**枝梢集生簇路由标记**〕；生成序
  //    枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    // 水平面基（簇平面 = 水平面——互生复叶列方位律）：u1 = 分枝相位角水平基（逐级
    // 黄金角步进相位错开 = 沿枝互生复叶列读向）、u2 = UP×u1
    const u1 = new THREE.Vector3(Math.cos(phase), 0, Math.sin(phase));
    const u2 = new THREE.Vector3(-u1.z, 0, u1.x);
    /** 黄金角互生螺旋步进（config childPlan[level].phaseStep——蔷薇属「叶互生」
     *  FRPS 属级的级内方位律；互生第四成员） */
    const phaseStep = profile.childPlan[level]!.phaseStep;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——枝梢集生簇路由标记），其余自
      // inner 起均匀散布（+抖动）；生成序枝端簇优先（倒序）——簇级抑制先保证
      // 枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（花面外向方位基；t 端点自动退化为单侧差分）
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——枝梢集生簇路由标记，零 rng）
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
        const wobble = randUnit(rng); // 2 次（复叶列自然不齐的球面抖动——防 z-fighting）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——互生复叶位宽域平摊（簇心 = 节位）
        const rhat =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        // 复叶偏移方向：水平面放射 + 抖动（互生复叶列——水平基）
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
          .normalize();
        // 卡根外伸钳制（小卡外伸 cap）：外伸 > 0.07m 的卡根收束（确定性后映射零
        // rng——簇记录/通透判定不读钳制值）
        const cardCenter = center.clone().addScaledVector(offsetDir, Math.min(rhat * radius, LEAF_OUTREACH_CAP));
        // 卡尖方向：水平放射外向 + 上举基 + 外拱垂（r̂ 线性——内位上举 0.30 →
        // 外位净 0.12 上举的自然梯度；确定性零 rng）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(PINNATE_PLANE_LIFT - rhat * PINNATE_ARCH_DROOP))
          .normalize();
        // 卡宽轴：水平 ⊥ 放射向 + **滚转收敛映射**（nandina 复叶先例的近同面收档
        // 第二例：±0.35 rad 出面错向防 z-fighting——羽状小叶列近同面读向保留；
        // rng 消费数不变〔1 次〕，仅确定性后映射）
        const side0 = cardDir.clone().cross(UP);
        const rollU = rng() * Math.PI; // 1 次（全幅抽样值——收敛映射的输入）
        const side = side0.lengthSq() < 1e-4
          ? new THREE.Vector3(1, 0, 0)
          : side0.applyAxisAngle(cardDir, (rollU / Math.PI - 0.5) * PINNATE_ROLL_BAND).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「复叶自节位向外生长」读向（根边 v=0 = 复叶叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；存 u 值不
        // 落域——两卡源共用同消费流（复叶/花尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位/变奏——花卡 uv.u 同值双消费）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **集生簇末 n 位路由位段 j ≥ K−n**）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）；**过渡计划 = childPlan[level+1]**（「逐过渡级一项」契约
  // 的正确索引——干→L1 用 [0]〔主干段〕、L1→L2 用 [1]、L2→L3 用 [2]、L3→L4 用
  // [3]；枝级展开 [5,10,20,40,80] 与 profile 算术逐位一致的结构性保证）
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
        // 侧枝：方位按父相位角黄金角步进展开（「叶互生」级内方位律——互生复叶列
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
 * 拓扑：**多干直立圆整密丛发射**（5 干自基盘圆域发射 → 直立丛生谱倾角〔stemLean
 * 5–13°〕+ 外拱〔stemCurve 0.34「枝条拱曲」〕→ 首过渡 ts 0.30 中下位分枝
 * 〔密丛下段带〕→ L1–L4 四级链）→ 末两级（L3/L4）外段簇位（360 位）→ K7
 * 黄金角互生复叶列水平放射候选 → 通透过滤（通道 + natural 密度场〔恒 natural
 * ——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**（foliage 全复叶
 * 卡 ∥ default L4 顶位簇候选末 n 位 → 枝梢集生簇朵级花卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（连续盛花绿叶同放身份卡
 * ——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildRosaGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = ROSA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: RosaCardPresetId = 'default',
): RosaGeometryResult {
  const lod = lodPlanFor(profile, level);
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    stems: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    l1AttachYs: [],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全株形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 1.5 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 小卡外伸共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（5 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后微拱〔stemLean 5–13° 直立丛生谱 + stemCurve 0.34 外拱——「直立灌木」
  //    三源 + 「枝条拱曲」P1/Bean's 的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——直立丛生谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——直立丛生的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后微拱成圆整丛肩位——「枝条拱曲」干级侧；
        // 确定性零 rng）
        d.addScaledVector(outDir, profile.stemCurve * t * STEM_ARCH_OUT).addScaledVector(UP, -profile.stemCurve * t * STEM_ARCH_DROOP);
        p = p.clone().addScaledVector(d, stemLen / profile.stems.segs);
      }
    }
    emitTube(
      ctx.bark,
      thinStations(stemPts, lod.stationStep[0]!),
      thinStations(stemRadii, lod.stationStep[0]!),
      lod.radial[0]!,
    );
    emitBaseCapTri(ctx.bark, stemPts[0]!, stemRadii[0]!, lod.radial[0]!);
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.30 **中下位分枝位** + 1.0 延伸延续枝
    //    ——直立圆整密丛下段带：族谱系〔euonymus 0.14–0.18 近地面 ↔ hibiscus
    //    0.38 vase 上中位 ↔ nandina 0.42 上部裸茎——直立圆整密丛中下段分枝〕──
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
        // 上冠侧枝：黄金角步进 + 开散混合（圆整丛上段填充）；记账挂点（**中下位
        // 分枝断言面**——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非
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
   *  阈值向 1 抬升；本种 0.44 中位 = 直立圆整密丛下段带的密度场侧。消费后映射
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——7 选 4；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  /** default 花卡路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **末级顶位簇门 + 候选末 n 位段**：L4 顶位簇〔level === lastLevel && isTip
   *  ——枝梢集生位，「花几朵集生，稀单生」FRPS/FOC 的当年生末级新梢枝梢层语义〕
   *  的簇内候选序末 n 位（n = 2 + ⌊posHash×3⌋ ∈ {2,3,4}——集生簇人口，零 rng）
   *  → 枝梢集生簇朵级花卡；其余候选全部复叶卡（花叶同放——伴生叶零减载）。
   *  foliage 恒全复叶（花路由结构性关闭）。每保留 L4 顶位簇 2–4 朵——「花几朵
   *  集生」的簇生离散语义〔vs hibiscus 单生每簇 1 朵 / viburnum L4 满门覆冠的
   *  配比差分〕。 */
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  /** 逐保留顶位簇的集生簇派生缓存（posHash 零 rng——烘焙与 Low 壳卡同派生源） */
  const fascicleCache = new Map<number, { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[] }>();
  const fascicleOf = (clusterIndex: number): { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[] } => {
    let f = fascicleCache.get(clusterIndex);
    if (!f) {
      const c = ctx.clusters[clusterIndex]!;
      f = flowerFascicleOf(
        { cx: c.center.x, cy: c.center.y, cz: c.center.z, radius: c.radius, dirX: c.dir.x, dirY: c.dir.y, dirZ: c.dir.z },
        0,
      );
      fascicleCache.set(clusterIndex, f);
    }
    return f;
  };
  /** 花卡路由判定（固定派生零 rng：末级 + 顶位 + 候选末 n 位段三重门） */
  const asFlowerCard = (card: CardCandidate, cluster: { level: number; isTip: boolean }): number | null => {
    if (!isDefault) return null;
    if (cluster.level !== lastLevel || !cluster.isTip) return null;
    const n = fascicleOf(card.clusterIndex).count;
    if (card.emitOrdinal >= profile.clusterLeavesL4 - n) {
      return card.emitOrdinal - (profile.clusterLeavesL4 - n); // 朵序 k = 0…n−1
    }
    return null;
  };

  // ── 卡烘焙（两段式：Y 域 → 冠内高度权重 aBend；Mid 的 Y 域取全存活集——与 High
  //    逐位同源，两档公共卡 aBend 恒等；Low 的 Y 域取簇心域）──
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
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  let leafCards = 0;
  let flowerCards = 0;
  const flowerCardClusters: number[] = [];
  const flowerNodDeg: number[] = [];
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双竖复叶壳卡（宽轴 = 簇切向水平投影
    //    / 其水平垂直——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.05——小卡档的竖向
    //    居中锚定壳）；比例 = 1/aspect 域中值 1/1.6 同源派生；v 域 = 叶域
    //    [0.0, 2.97]（簇心代表复叶卡——档间 SDF 同消费）+ **default 花面壳卡**
    //    （每个入选 L4 顶位簇 1 朵——花身份 Low 保留判例第二例：花色冠混相的
    //    远读承载位，模块头 LOD 节判据记档；花域 v∈[3.0,5.95] + 花面位姿 =
    //    High 花卡同派生源〔枝梢集生位 + 外向微俯，零 rng〕，宽 = 花卡宽域中值
    //    同源）──
    for (let ci = 0; ci < ctx.clusters.length; ci += lod.shellStride) {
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
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, h, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, perp, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw,
      );
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      // default 花面壳卡（花身份 Low 保留——每个入选 L4 顶位簇 1 朵：集生簇
      // 首朵位姿 = High 花卡同派生源，远读花色冠混相的承载位）
      if (isDefault && cluster.level === lastLevel && cluster.isTip) {
        const placement = fascicleOf(ci).placements[0]!;
        const width = ROSA_FLOWER_CARD_W_MID; // 花卡宽域中值同源（Low 壳档）
        const len = width; // 近圆比中值 1.0
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        emitCard(
          cardPos, cardNrm, cardUv, cardRand, cardBend,
          r0, r1, t0, t1, placement.axis,
          shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 2), true,
          FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw,
        );
        flowerCards++;
        clusterLeaves[ci]!++;
        cardRhat.push(1);
        flowerCardClusters.push(ci);
        flowerNodDeg.push(placement.nodDeg);
      }
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全复叶卡 ∥ default = L4 顶位簇候选末 n 位 → 枝梢集生簇花卡 +
    //    其余全复叶卡。尺寸域键控映射：复叶卡 = profile leafWidth/leafAspect 域
    //    （0.04–0.07 × 1.3–1.9 互生复叶列）/ 花卡 = 花卡宽 0.04–0.05 × 近圆比
    //    0.9–1.1（同一 widthU/aspectU 抽样值的两域改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 顶位 + 候选末 n 位段三重门 → 朵序 k）
      const flowerK = asFlowerCard(card, cluster);
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (flowerK !== null) {
        // ── 枝梢集生簇朵级花卡（v∈[3.0,5.95] 花域——**外向微俯卡**）：位置 =
        //    枝梢集生簇派生（簇心外移 + 下垂 + 朵位环散布——「花几朵集生，稀
        //    单生」FRPS + 花梗 2.5–6cm 细长大花下垂 P1 的零 rng 派生）；花面法线
        //    = 朵位环方位 × 俯角 8°–35°（posHash 散列——外向微俯谱）；宽轴 =
        //    环方位水平垂直、长轴 = 面内上向（v 根→尖沿之）、法线 = 宽×长合成
        //    （= 花面外向俯法线——方案 A 位置投影重建前提，3b import
        //    ROSA_FLOWER_CARD_W_MID 归一）；u = 逐卡相位 ──
        const placement = fascicleOf(card.clusterIndex).placements[flowerK]!;
        const width = FLOWER_CARD_W_MIN + card.widthU * FLOWER_CARD_W_SPAN;
        const ratio = FLOWER_RATIO_MIN + card.aspectU * FLOWER_RATIO_SPAN;
        const len = width * ratio; // 近圆冠面（半重瓣外轮 5 瓣 + 内轮错半相位 + 蕊心黄归 3b SDF）
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis, card.rand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        flowerCardClusters.push(card.clusterIndex);
        flowerNodDeg.push(placement.nodDeg);
      } else {
        // ── 复叶卡（v∈[0.0,2.97] 叶域——水平放射外向 + 中度上举：卡根坐 r̂×簇
        //    半径位、卡尖沿 cardDir 放射外倾；滚转收敛映射已入 side）；卡宽
        //    0.04–0.07 × 长宽比 1.3–1.9 = profile 契约域消费后映射（default 伴
        //    生叶与 foliage 复叶同域零键控——两卡源叶冠同绿）；u = 卡内横向
        //    0–1 空间坐标 ──
        const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
        const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
        const half = width / 2;
        const r0 = card.center.clone().addScaledVector(card.side, -half);
        const r1 = card.center.clone().addScaledVector(card.side, half);
        const t0 = r0.clone().addScaledVector(card.cardDir, height);
        const t1 = r1.clone().addScaledVector(card.cardDir, height);
        const n = card.side.clone().cross(card.cardDir).normalize();
        emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
        leafCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_rosa 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      flowerCards,
      flowerTriangles: flowerCards * 2,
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
      flowerCardClusters,
      flowerNodDeg,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（2650 恒等）、组 1 = 卡组（三角 = (复叶 + 花)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
