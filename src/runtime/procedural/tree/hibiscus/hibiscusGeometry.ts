/**
 * runtime/procedural/tree/hibiscus/hibiscusGeometry —— 木槿（*Hibiscus syriacus*
 * L.，锦葵科 Malvaceae s.l. 木槿属落叶直立灌木——FRPS 49(2):75；Spec @1.0 终审
 * 2026-10-07 零修正）CPU 几何生成器（T014.5 Step 3a，**灌木族第五成员 + 族内观花
 * 子域首例 + 落叶灌木首例 + 定稿后第三纯消费成员**）。方法承接三先例：
 * - **nandinaGeometry〔最新全链主参照〕**：多干基盘丛发射骨架（euonymus 方法族
 *   契约）+ 黄金角互生螺旋簇内方位（互生第三成员）+ 双卡分源 rng 恒等组织 +
 *   三域卡组 v 域规范（叶 [0,2.97] ∥ 花 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值
 *   3.0/6.0）+ 三档 LOD 发射计划 + 卡组 u 语义分域双契约（叶 = 横向空间坐标 /
 *   花果 = 逐卡相位）；
 * - **viburnumGeometry〔花位门控参照〕**：花卡资格 = L4 末级簇位门 + 消费后
 *   角色路由零 rng（**本例改写：满门覆冠 → 单生叶腋离散**——每保留 L4 簇恰 1
 *   朵〔j = K−1 候选末位路由〕，mume 腋生列拓扑的灌木承接）+ Low 逐簇混布壳
 *   花身份延续（lagerstroemia 先例同法——**本资产花身份 Low 保留判据**）；
 * - **pittosporumGeometry〔花卡宽单源 DAG〕**：几何导出 FLOWER_CARD_W_MID 类
 *   常量 + 3b import 消费（pittosporum/viburnum/nandina 同型第四例——本例
 *   HIBISCUS_FLOWER_CARD_W_MID）。
 *
 * ── 骨架语言（多干直立开张 vase——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 5–14°
 *   **直立开张谱**（upright spreading / vase-shaped [3][5][8]——高于 nandina
 *   2–6° 直立窄带、低于 viburnum 5–20° 宽幅的谱系中带）+ stemCurve 0.26 外拱
 *   （干先直立后外拱 = vase 下段直立上段开张的干级侧）→ **首过渡 ts 0.38 上中位
 *   分枝**（族谱系中位：euonymus 0.14–0.18 近地面密丛 ↔ nandina 0.42 上部裸茎
 *   ——vase 中下段通透带）→ L1–L4 **4 级链**（childPlan 2/2/2/2 均匀叉——
 *   自由分枝「多干直立开张」vs nandina「少分枝」短链的谱系差分；**childPlan
 *   过渡索引 = level+1** 沿 nandina 修正位——L[level] 的子级消费 childPlan
 *   [level+1] 的「逐过渡级一项」契约正确索引）→ 末两级（L3/L4）外段簇位 × K9
 *   黄金角互生单叶列候选。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    族内同法第五例）──
 *   ① 骨架/干/枝/簇位/叶位/花位候选生成**全程不读 preset**——default（盛花绿叶
 *      同放）与 foliage（无花绿叶）两卡源逐位同流（同 seed 同骨架：皮组 X/Z
 *      逐位相等——测试锁；**皮面跨卡恒等 3252**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 9（结构计数类：槽间恒等**且卡源间
 *      恒等**——K 不进卡分源表 HIBISCUS_CARD_PRESETS = 恒等的结构性保证，schema
 *      封闭无结构计数字段），每候选固定消费 **8 次**（互生方位抖动 φ 1 + 球面
 *      抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+
 *      通透 roll 每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费计数）；
 *      **方位公式零 rng**（φ_j = j×黄金角 phaseStep + 抖动——互生螺旋是身份信号；
 *      花位派生/花面方位/花面仰角同为零 rng 确定性函数——mume 腋生列拓扑的
 *      「方位公式零 rng 优先」派遣简报冻结位）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **互生单叶列卡**（v∈[0.0,2.97] 叶域；foliage 恒零
 *        花卡——结构性保证）；
 *      - default = **末级（L4）保留簇候选末位路由**（单生枝端叶腋间 FRPS——每
 *        保留 L4 簇恰 1 朵：簇内候选序末位 j = K−1 = 8 → **朵级腋生花卡**
 *        v∈[3.0,5.95] 花域；其余候选全部保留叶卡〔花叶同放——伴生叶零减载〕）；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合真流
 *      包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards +
 *      default.flowerCards（同存活集 + 路由零 rng 的守恒）；跨槽/跨 seed 随保留
 *      簇数浮动（通透 roll 计数 = 候选数——家族机制）。
 *
 * ── 卡语言（冻结接口 1/2 的几何实现位——1 卡 = 1 互生单叶 + 1 卡 = 1 朵腋生大花）──
 *   互生单叶列卡（1 卡 = 叶量质量单元〔互生叶列节位合并抽象〕——裁定 3 对列卡
 *   语言的互生改写）：卡宽 = leafWidth 域 **0.05–0.08m**（真叶宽 2–4cm × ≈2 家族
 *   单叶映射）× 长宽比 **1.4–2.1**（菱形至三角状卵形配对推断带）；卡朝向 =
 *   **水平放射外向 + 中度上举**：簇平面基 = 水平面（黄金角螺旋单侧序列展开 =
 *   互生叶列方位律——π 步进对生对的互生改写位：φ_j 单侧序列无 ±s 镜像对），
 *   卡尖 = 水平放射外向 + 上举 0.34（叶面外倾中举——单叶自由扭转的统计面）−
 *   r̂ 线性外拱垂 0.16（内位上举 → 外位平展微垂的自然梯度）+ 球面抖动 0.18 +
 *   **全幅滚转 [0,π)**（单叶自由扭转——vs nandina 伞形卡滚转收敛带：近平面
 *   共位语义不成立，全幅出面防 z-fighting）；卡根朝簇心（根边 v=0 = 叶基）。
 *   朵级腋生花卡（1 卡 = 1 朵单生大花整冠面——裁定 1 族内最大花档）：**外向仰面
 *   卡**——位置 = **叶腋邻位派生**（簇心〔= 挂点腋位〕沿簇切向外移 0.5×簇半径
 *   〔cap 6cm〕+ 上提 2cm——叶腋花位「单生于枝端叶腋间」FRPS 的零 rng 派生）；
 *   花面法线 = 外向方位 × 仰角 30°–55°（「花冠钟状喇叭形」外向仰展读向——
 *   posHash 确定性散列〔零 rng〕逐卡派生，测试锁带）；方位 = 簇切向水平投影
 *   （近铅垂回退 posHash 方位——mume 腋生列「方位公式零 rng」纪律）；卡宽 =
 *   花卡宽域 **0.05–0.08m**（花径 5–8cm 近 1:1——朵级已是质量单元）× 近圆比
 *   0.9–1.1（5 瓣辐射对称冠面；蕊柱/瓣基洋红双色/纸质瓣缘归 3b SDF）；u = 逐卡
 *   相位（花木族花卡契约——横向空间坐标由 3b 方案 A 位置投影重建，3b import
 *   HIBISCUS_FLOWER_CARD_W_MID 归一）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第四→第五数据点：域阈值 3.0 / 6.0
 *    承 pittosporum/viburnum/nandina 终态；两卡种 u 语义分域承载）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：u =
 *     **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1 修复轮终态
 *     族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；逐卡相位/变奏
 *     宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（卡根〔冠面下缘〕3.0 → 卡尖〔冠面上缘〕5.95，
 *     <6.0 守卫）：u = **逐卡相位**（候选 rand 卡内 6 顶点同值——花木族花/果卡
 *     契约〔yedoensis/koe/lagerstroemia/pittosporum/viburnum/nandina 同契约〕；
 *     横向空间坐标由 3b 方案 A 位置投影重建〔s = dot(position, normalize(cross(
 *     UP, 花面法线))) / HIBISCUS_FLOWER_CARD_W_MID〕）；**u 不当横向空间坐标用**
 *     ——两卡种 u 语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：全网格
 *     v 域身份标记单调可分（v<3 ⇔ 叶卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮），深度材质可
 *     纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v = 6.0 + ageNorm·0.97**
 *     （嫩端 = 嫩枝黄色星状毛灰黄绿读向〔twigColor〕↔ 老端灰褐〔oldStemColor
 *     ——Spec Unknown 端工程设定记档〕——两段谱系的 3b 消费面，色值 import
 *     HIBISCUS_PRESET_COLOR_ANCHORS.twig/oldStem 单源禁手写〔冻结接口 6——
 *     色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6 顶点同值
 *     （组 1 全卡真实值；皮组恒 0）——花卡 uv.u 与 aLeafRand 同值双消费（相位 +
 *     变奏一源；花色谱统计谱〔白/淡粉/淡紫/紫红——3b aLeafRand 消费〕同宿主）；
 *     aBend 卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同公式同常数；
 *     **花卡面卡的顶点契约实值**〔分档在 3b 材质侧消费——花面自由度弱于叶面〕）；
 *     aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——hibiscusShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔含末位
 *   1.0 延伸延续枝〕——4 级链）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——外段互生叶列）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 互生单叶列 + 奇数保
 *   花位 Mid 掩码延续的结构位）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *   L3 48×3×2×2 + L4 96×3×2×2 = **3252**（槽间/卡源间恒等——拓扑结构性保证）；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 3888×2 = **11028 ≤ 灌木带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（Step 3a 探针 2026-10-07〔endR 倒挂修复轮复测〕，规范种子 morphSeedOf——Probe 横扫全表；
 *   48 组合全表见 hibiscusLod 分件 TOTAL_LOCK）**：
 *   slot-0 rng 消费六组合〔三档 × 双卡〕恒等 **36948**；簇位保留 371 / 剔除 61 =
 *   432（L3 144/144 全保留 + L4 227/288——外段节位列簇级收疏）；卡候选 3339 →
 *   存活 2770（通道剔 0〔vase 下段簇位本就外段〕/ 密度场剔 569）；default 叶
 *   2573 + 花 197 = foliage 叶 2770（对账不变量）；High 总面 **8792** = 皮 3252 +
 *   卡 2770×2；8 槽 × 双卡实测带：**High 7550–9504 / Mid 3282–4378 / Low
 *   default 1374–1520 ∥ foliage 1172–1272**（**三档全落密丛预算带〔High ≤20000 /
 *   Mid 2500–5000 / Low 800–1600〕零越带**；Low 双卡差 = 花面壳卡人口——
 *   presetSplitsGeometry 的 Low 侧语义）；涌现带 h **2.69–3.93**（⊆ 消费主档
 *   [2.4, 4.0]，slot-0 锚 2.668 ⊂ 锚 2.6 ±10% 宽带）/ w **2.09–3.81** / **涌现
 *   w/h 0.68–1.02 记档带**（envelopeWidthRatio 仅密度场参考系——四先例同型：
 *   物理冠幅 = 干姿 + 枝级外拱 + 中卡外伸共构；直立端 slot-1 0.72 / 偏丛端
 *   slot-3 0.68 下探与开张端 slot-2 1.02 上探为端点槽涌现，Step 4 像素判读取舍
 *   记档）；花卡人口 8 槽 **132–219/株**（slot-0 = 197——满树盛花统计态）；
 *   **Mid 花卡 = High 花卡全量延续**（j = K−1 = 8 ⊂ 掩码偶数集——花身份 Mid
 *   延续的结构位实证）；minY 三档 × 双卡全 0。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；档位
 *   缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/降段数——
 *   被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 3252）；卡组全量烘焙（foliage 全叶卡 ∥ default
 *     L4 候选末位 → 腋生花卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不发射
 *     （末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）+ **卡掩码
 *     j % 2 < 1（9 选 5 = 56%——族标准 Mid 子集语义对 K9 奇数的取整档：j=0/2/4/
 *     6/8 入选〔**花位序 j = 8 恒入选 = 花身份 Mid 延续**——nandina 果卡 j=2 同
 *     判例的结构位复刻〕）** + 皮 876（基盖 36 + 基干 216 + L1 240 + L2 384
 *     〔站点隔 1 抽 1〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 492）+ 冠 = High 簇位表
 *     驱动的**簇心代表壳卡**（**隔簇保留**〔stride 2——与预算节自述一致〕× 交叉
 *     双竖卡——竖向居中锚定〔根边下移 half/2 不涨出 High bbox〕；半幅 = 簇半径
 *     + 0.05m 余量 + 宽轴比 = 1/aspect 域中值 1/1.75 同源派生）+ **花身份 Low
 *     保留（自定判据记档——派遣简报冻结接口 5 授权）**：default 卡源对保留 L4
 *     簇隔 1 取 1（stride 2）发射**朵级花面壳卡**（花域 v∈[3.0,5.95]——花面
 *     几何与 High 花卡同派生函数〔叶腋邻位 + 外向仰面，零 rng〕，宽 = 花卡宽域
 *     中值同源）——**保留判据**：观花资产身份轴 = 远读花色冠混相（Spec §7 远距
 *     「淡紫粉紫花色冠读向」——花卡 @Low 观距朵级近亚像素但花色冠混相仍为远读
 *     身份位，花域壳卡经 3b 花色谱 SDF 承载冠面花色点彩；vs nandina 果身份由
 *     autumn 叶色键控承载的记档差异——本资产 default/foliage 叶冠同绿，花色
 *     冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位）⇒ **Low 双卡几何互异（花域
 *     壳卡人口差——presetSplitsGeometry 的 Low 侧语义）**；壳卡零 rng ⇒ Low
 *     双卡 rng 消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——方位公式/花位派生/花面仰角/壳卡身份为零 rng
 *   确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选无
 *   条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；
 *   双卡同理：preset 只改消费后映射，不改消费次数）。**探针闭包教训（011.3 ③）**：
 *   rng 消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——消费次数以测试
 *   锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      hibiscusShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值偏差
 *      归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**（材质/深度材质
 *      GLSL 归 3b——几何侧 customDepthMaterial 只透传引用〔资产入口〕）；嫩枝
 *      黄色星状绒毛的绒面质感不建（近景细节归 3b——皮语言不立号第五例维持）；
 *      果不建模（裁定 4）、无 autumn/winter 卡（裁定 6——落叶季相记档归 meta）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HIBISCUS_SLOT0_PROFILE } from './hibiscusShapeProfile';
import type { HibiscusCardPresetId } from './hibiscusShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（叶 ∥ 花）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 叶卡宽/花卡宽、aspectU → 叶长宽比/花近
 *  圆比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 叶卡根→尖方向（水平放射外向 + 上举——互生叶列；花卡不消费此朝向〔外向
   *  仰面另有派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 叶卡宽轴（全幅滚转后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：叶卡 → leafWidth 域 / 花卡 → 花卡宽域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（叶卡 aspect 域 / 花卡近圆比域——两卡种都消费此值
   *  〔花冠面逐卡微变幅〕） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主；花卡 uv.u 同值双消费 + 花色谱统计谱宿主） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..8：Mid 掩码 j%2<1 位 + **花位末位路由位**（j = K−1 = 8——
   *  default 朵级腋生花卡的固定派生位，零 rng；K9 奇数 ⇒ j=8 恒入选 Mid 掩码
   *  = 花身份 Mid 延续的结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的外段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——**花面外向方位基**）+ 半径 +
 *  顶位标记（spread=1 生成位） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；簇位结构账目位） */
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
  levelBranches: number[]; // [基干, L1, L2, L3, L4] = [6, 12, 24, 48, 96]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（上中位分枝断言面——首过渡 ts 0.38 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface HibiscusGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 花路由后余量叶卡
     *  〔花叶同放伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；foliage 恒 0〔结构性
     *  保证〕；Low default = 花面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: HibiscusCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2, L3, L4] = [6,12,24,48,96]）+ L1 挂点 Y（上中位分枝断言面） */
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——叶 + 花两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——**末级簇位挂点断言**的消费面：花卡挂
     *  L4 末级簇〔枝端叶腋位〕） */
    flowerCardClusters: number[];
    /** 逐花卡仰角（度，自水平——外向仰面实测账；设计带 [30, 55]：「花冠钟状喇叭
     *  形」外向仰展读向的确定性散列派生，零 rng） */
    flowerTiltDeg: number[];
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

/** x → [0,1)（确定性散列分量——花面方位/仰角/壳卡身份的基元） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——花面仰角/方位/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 木槿骨架姿态常量（euonymus/pittosporum/viburnum/nandina 整体复制——结构
//    常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  「erect at first 后外拱」vase 上段开张的确定性零 rng 漂移；与 levels.arch
 *  枝级外拱两段共构 vase 轮廓〔干级肩位〕） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.14 上冠斜出 → L4 0.26 末级外拱〔vase 上段开张收缘的枝级梯度〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.74 = 4 级链族先例终值**〔nandina 0.80
 *  为 2 级短链上修档——本例 4 级链枝链叠加贡献多一档回族值；探针实测定档对锚
 *  ±10% 宽带，越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.74;

/** 干基半径域（比例——×树高）：2.6m 档 vase 中干径 Ø 1.6–3.0cm（multi-stemmed
 *  [3][8] 中干径工程带——vs nandina 细 cane 0.8–1.4cm / 乔木单干粗档；DBH
 *  Unknown——工程设定；rank 起径乘子另乘；slot-5 大体量 3.75m 档 Ø 2.3–4.2cm
 *  ——干径随树高同比） */
const STEM_BASE_R_MIN = 0.003;
const STEM_BASE_R_SPAN = 0.0028;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：L1 0.32 上冠长枝
 *  〔vase 开张主展位〕+ L2 0.44 + L3 0.58 + L4 0.62 末级叶花梢渐次延长〔当年生
 *  新梢叶花位〕；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——vase 延伸链上段开张的微上举） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（vase 开张的枝级侧：水平分量 **0.66**〔族默认 0.8 的
 *  开张收档与 nandina 0.54 窄收档之间——upright spreading 枝群外展中位〕×
 *  上举 0.32–0.62〔当年生新梢上举成花位——appear on new season growth [5]〕） */
const CHILD_H_MIX = 0.66;
const CHILD_UP_MIN = 0.32;
const CHILD_UP_SPAN = 0.3;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；本种 0.42 中位 = vase 下段通透带的密度场侧） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 互生单叶列卡语言常量（对列卡语言的互生改写——冻结接口的几何实现位；
//    数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节姿态常量） ──

/** 黄金角互生螺旋方位抖动 ±0.35 rad（≈±20°——互生螺旋可读优先的中档抖动；
 *  方位公式本身零 rng——互生螺旋是身份信号〔单侧序列无对生镜像对〕） */
const ALTERNATE_JITTER = 0.35;
/** 簇形球面抖动幅度（单叶列自然不齐 + 竖向错位防 z-fighting——密丛叶列全幅
 *  出面的机制配额〔vs nandina 伞形 0.12 弱档：近平面语义不成立〕） */
const FOLIAGE_WOBBLE = 0.18;
/** 叶面上举分量（卡尖沿水平放射向的竖向偏置基——单叶外倾中举读向）+ 外拱垂
 *  （r̂ 线性增长的下垂项：内位上举 0.34 → 外位 r̂=1 净 0.18 上举〔平展微垂梯度
 *  ——自然叶列的统计面〕；确定性零 rng（r̂ 已抽样值复用）） */
const LEAF_PLANE_LIFT = 0.34;
const LEAF_ARCH_DROOP = 0.16;
/** 卡根水平外伸 cap（米）：卡根水平外伸 r̂×簇半径 的钳制上限（中卡档 0.05–0.08
 *  宽 → 卡半宽 0.025–0.04——外伸 ≤ 簇半径×~1 的节位放射位；确定性后映射零 rng
 *  ——簇记录 radius 不动（簇级抑制/通透判定几何不变 ⇒ 计数结构性不动），仅烘焙
 *  卡位收束） */
const LEAF_OUTREACH_CAP = 0.09;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 朵级腋生花卡语言常量（冻结接口 1 的几何实现位——族内观花子域首例；数值
//    依据 Spec §花账目：花径 5–8cm 近 1:1〔朵级已是质量单元〕+ 单生枝端叶腋
//    FRPS + 花冠钟状喇叭形外向仰展读向） ──

/** 花卡宽域（米）：真花径 **5–8cm**（「花径5-8厘米」FRPS [1][2] ＝ up to 3in
 *  ≈7.6cm Morton [5]——三源）**近 1:1 映射**（朵级已是质量单元——族内最大花档；
 *  5 瓣 cos5θ + 中央蕊柱 + 瓣基洋红双色 + 纸质瓣缘归 3b SDF） */
const FLOWER_CARD_W_MIN = 0.05;
const FLOWER_CARD_W_SPAN = 0.03; // → 0.08（真花径上界）
/** 花冠面近圆比域（5 瓣辐射对称冠面的逐卡微变幅——朵级统计面近方卡；vs 叶卡
 *  aspect 1.4–2.1 纵长的域差分） */
const FLOWER_RATIO_MIN = 0.9;
const FLOWER_RATIO_SPAN = 0.2; // → 1.1
/** 花面仰角域（度，自水平——外向仰面）：「花冠钟状喇叭形」外向仰展读向的工程带
 *  **30°–55°**（喇叭口外向偏仰谱；posHash 确定性散列逐卡派生，零 rng——mume
 *  腋生列「方位公式零 rng 优先」纪律） */
const FLOWER_TILT_MIN_DEG = 30;
const FLOWER_TILT_SPAN_DEG = 25;
/** 叶腋邻位派生常量：花位 = 簇心〔挂点腋位〕沿外向方位外移 0.5×簇半径（cap
 *  6cm——花显于叶幕表面〔叶腋位〕）+ 上提 2cm（腋位微升——零 rng 确定性派生） */
const FLOWER_AXIL_OUT = 0.5;
const FLOWER_AXIL_OUT_CAP = 0.06;
const FLOWER_AXIL_LIFT = 0.02;
/** 花面方位判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FLOWER_AXIS_SALT = 7.1;
/** 花面仰角判定盐（与方位盐/壳卡身份盐错开） */
const FLOWER_TILT_SALT = 13.3;

/**
 * 花卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 2）：
 * = (花卡宽下限 + 上限) / 2 = (0.05 + 0.08) / 2 = **0.065**（单域直取中值——
 * vs nandina 果序双域乘积式：本卡种宽 = 单域〔近圆冠面〕；派生非双写——单源 =
 * 本文件两域常量）；3b 方案 A 横向重建 s = dot(position, normalize(cross(UP,
 * 花面法线))) / 本值 的归一分母 import 消费（pittosporum PITTOPORUM_FLOWER_
 * CARD_W_MID / viburnum FLOWER_CARD_W_MID / nandina FRUIT_PANICLE_CARD_W_MID
 * 同型 DAG：单源在几何，禁双写禁硬编码）。
 */
export const HIBISCUS_FLOWER_CARD_W_MID = (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN)) / 2;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第四→第五数据点：阈值 3.0 / 6.0 承
//    pittosporum/viburnum/nandina 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖（叶尖）
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶 SDF 卡心居中
 *  消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：卡根（冠面下缘）3.0 → 卡尖
 *  （冠面上缘）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**
 *  （候选 rand 卡内 6 顶点同值——花木族花/果卡契约；横向空间坐标由 3b 方案 A
 *  位置投影重建——与叶卡 u 分立双契约） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;
/** 皮域 uv 常量（三域之三：皮域 v ∈ [6.0, 6.97]）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<3 ⇔ 叶卡
 *  / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮），**枝龄 v 域门控 v = 6.0 + ageNorm·0.97**
 *  （嫩端 = 嫩枝黄色星状毛灰黄绿 twigColor ↔ 老端灰褐 oldStemColor〔Spec
 *  Unknown 端〕两段谱系的 3b 消费面——归一弧长 = 枝龄代理：干基段 v≈6.0 老干端
 *  / 梢段 v≈6.97 当年生端） */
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
  /** 簇内卡发射掩码（每簇 K=9 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔9 选 5 = 56%——族标准 Mid 子集语义对 K9 奇数的取整档；
   *  花位序 j=8 恒入选 = 花身份 Mid 延续〕；候选生成/通透过滤/花位路由/rng
   *  消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域）+ default 花身份保留位（每个入选 L4 簇发射花面
   *  壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_hibiscus.asset〔收尾 Step 交付〕；48 组合全表锁见
 * hibiscusLod 分件）：
 * - High 皮 3252（拓扑恒等不动：基盖 36 + 基干 432 + L1 480 + L2 576 + L3 576 +
 *   L4 1152）；Mid 皮 876 = 基盖 36 + 基干 216 + L1 240 + L2 384（径向原段 +
 *   站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据〕）；
 *   Low 皮 492 = 基盖 36 + 基干 216 + L1 240（基干 + L1 极简管——族「基干 + L1」
 *   Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——9 选 5 = 56%，族标准 Mid 子集语义
 *   的 K9 取整档；花位序 j=8 ⊂ 偶数集 ⇒ Mid 花卡 = High 花卡全量延续）。
 * - Low 卡 = **隔簇叶壳**（stride 2——保留簇 ≈ 339–389 = nandina 的 ~9×，全簇
 *   壳下 Low 出族带 800–1600 ⇒ 隔簇壳化入带〔探针回调记档：入选簇 ~170–195 ×
 *   交叉双竖卡仍保密丛剪影连续〕）+ **default 花面壳卡**（每个入选 L4 簇 1 朵
 *   ——花身份 Low 保留判据：观花资产远读花色冠混相经花域壳卡承载〔Spec §7 远距
 *   「淡紫粉紫花色冠读向」——default/foliage 叶冠同绿，花色冠混相无叶色承载位
 *   ⇒ 花域壳卡为唯一承载位；vs nandina 果身份由 autumn 叶色键控承载的记档差异〕
 *   ；人口 ≈ High 花卡 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——
 *   presetSplitsGeometry 的 Low 侧语义〕；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位
 *   恒等）。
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
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（9 选 5——
    // 族标准 Mid 子集语义对 K9 奇数的取整档；花位序 j=8 恒入选 = 花身份 Mid 全量
    // 延续）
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
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 492；L2–L4 不发射
  // 〔递归照常走完消费 rng/派生簇位与卡候选〕）；冠层转壳卡模式——隔簇（stride 2）
  // 发射叶域交叉双竖壳卡 + default 每个入选 L4 簇发射花面壳卡（花身份保留）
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
 *  radii[i+1] undefined → NaN 顶点〔本例 endR 恒径细梢暴露的家族潜伏位——本文件
 *  修正记档，nandina 副本归其资产维护〕）*/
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

/** Low 叶壳卡半幅余量（米）：单叶列卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长（0.05–
 *  0.08 宽 × 1.4–2.1 长 → 卡长 0.07–0.17——中卡档）——取 0.05 使壳卡吞并簇半径 +
 *  常态伸出代表域（**竖向居中锚定**下壳卡不涨出 High bbox，极值叶尖仍由 High
 *  决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.05;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [1.4, 2.1] 单源，壳卡
 *  与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((1.4 + 2.1) / 2);

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇多卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——无树皮微起伏：皮语言不立号第五例维持〔嫩枝星状毛
 * 绒面质感归 3b〕）：沿站点序列逐段发射外向绕制四边形（右手系 (N,B,T) 下外向）；
 * uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结接口——每管归一：
 * **枝龄 v 域门控 v = 6.0 + ageNorm·0.97**〔嫩端灰黄绿 ↔ 老端灰褐两段谱系的 3b
 * 消费面——色值 import HIBISCUS_PRESET_COLOR_ANCHORS.twig/oldStem 单源，几何侧
 * 零色值〕与环向纹带；族先例同法逐段复制）。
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

// ── 卡发射（组 1——叶卡 v∈[0.0,2.97] / 花卡 v∈[3.0,5.95]；两卡种同 emitCard
//    顶点流，u 语义按卡种分域：叶 = 横向 0–1 空间坐标 / 花 = 逐卡相位） ──

/** 6 顶点卡横向空间坐标布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 /
 *  r1/t1 右缘 1，根边与尖边同映射） */
const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口 2——u 语义按
 * 卡种分域）：**叶卡 u = 卡内横向空间坐标 [0,1]**（SDF 卡心居中消费——014.1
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
 *  （卡语言比例在 Low 壳卡延续：1/aspect 域中值 1/1.75）、高轴 UP × 半幅；
 *  **竖向居中锚定**（根边下移 half/2——密丛冠的 Low 壳不涨出 High bbox：壳卡
 *  竖域 [cy − half/2, cy + half/2]）；六顶点卡 / uv = **叶域契约**（u = 卡内横向
 *  空间坐标 {0,1}——与 High 叶烘焙卡同契约；v ∈ [0.0, 2.97]——壳卡 = 簇心代表
 *  叶列卡〔「1 卡 = 整簇叶量」语义的远距化〕，档间 SDF 同消费）/ aLeafRand =
 *  壳卡簇心散列身份 / aBend 契约与 High 卡同构（同公式同常数）；卡面法线 =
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
 * 朵级腋生花卡位姿派生（**零 rng 确定性函数**——mume 腋生列「方位公式零 rng
 *  优先」纪律；High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 位置 = **叶腋邻位**：簇心〔挂点腋位〕沿外向方位外移 FLOWER_AXIL_OUT×簇半径
 *   （cap 6cm——花显于叶幕表面的腋位）+ 上提 2cm；
 * - 外向方位 = 簇切向水平投影（花沿枝梢伸展方向外显——近铅垂回退 posHash 方位盐）；
 * - 花面法线 = 外向 × 仰角 tilt ∈ [30°, 55°]（「花冠钟状喇叭形」外向仰面——
 *   posHash 仰角盐逐卡散列；返回面内基 { w 水平垂直, l 面内上向 } 与仰角度）。
 */
function flowerPlacementOf(
  cluster: { cx: number; cy: number; cz: number; radius: number; dirX: number; dirY: number; dirZ: number },
  saltShift: number,
): {
  pos: THREE.Vector3;
  w: THREE.Vector3;
  l: THREE.Vector3;
  axis: THREE.Vector3;
  tiltDeg: number;
} {
  let outward = new THREE.Vector3(cluster.dirX, 0, cluster.dirZ);
  if (outward.lengthSq() < 1e-6) {
    const az = posHash(cluster.cx, cluster.cy, cluster.cz, FLOWER_AXIS_SALT + saltShift) * Math.PI * 2;
    outward.set(Math.cos(az), 0, Math.sin(az));
  }
  outward.normalize();
  const tiltDeg = FLOWER_TILT_MIN_DEG + posHash(cluster.cx, cluster.cy, cluster.cz, FLOWER_TILT_SALT + saltShift) * FLOWER_TILT_SPAN_DEG;
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const axis = outward
    .clone()
    .multiplyScalar(Math.cos(tilt))
    .addScaledVector(UP, Math.sin(tilt))
    .normalize();
  const pos = new THREE.Vector3(cluster.cx, cluster.cy, cluster.cz)
    .addScaledVector(outward, Math.min(FLOWER_AXIL_OUT * cluster.radius, FLOWER_AXIL_OUT_CAP))
    .addScaledVector(UP, FLOWER_AXIL_LIFT);
  const w = axis.clone().cross(UP).normalize(); // 面内水平宽轴（axis 非铅垂 ⇒ 稳定）
  const l = w.clone().cross(axis).normalize(); // 面内上向长轴（v 根→尖沿之）
  return { pos, w, l, axis, tiltDeg };
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步游走 +
 *  末级外拱下垂偏置（levels[].arch 沿 t 增强——vase 上段开张的枝级梯度）；起径 =
 *  挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER；子枝挂点
 *  内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（L3 次级承
 *  clustersL3 组 / L4 末级承 clustersL4 组——4 级链下末两级 = L3/L4）：
 *  黄金角互生单叶列候选〔簇平面基 = 水平面（u1 = 分枝相位角水平基——互生叶列
 *  方位律；**φ_j = j×黄金角 + 抖动单侧序列**——π 步进对生对的互生改写位：无
 *  ±s 镜像对〕〕；通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]——
 *  「逐过渡级一项」契约的正确过渡消费；nandina 修正位沿用）。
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
      // 末级外拱下垂：漂移随 t 增强（L1 上冠斜出 → L4 末级外拱——vase 开张收缘；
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
  //    〔clustersL4 组〕；末位簇 = 枝端顶位；生成序枝端簇优先〔倒序〕——簇级
  //    抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    // 水平面基（簇平面 = 水平面——互生叶列方位律）：u1 = 分枝相位角水平基（逐级
    // 黄金角步进相位错开 = 沿枝互生叶列读向）、u2 = UP×u1
    const u1 = new THREE.Vector3(Math.cos(phase), 0, Math.sin(phase));
    const u2 = new THREE.Vector3(-u1.z, 0, u1.x);
    /** 黄金角互生螺旋步进（config childPlan[level].phaseStep——「叶互生」FRPS 的
     *  级内方位律；互生第三成员） */
    const phaseStep = profile.childPlan[level]!.phaseStep;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，顶位），其余自 inner 起均匀散布（+抖动）；
      // 生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——簇位结构账目位，零 rng）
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
        // 叶列偏移方向：水平面放射 + 抖动（互生叶列——水平基）
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
          .normalize();
        // 卡根外伸钳制（中卡外伸 cap）：外伸 > 0.09m 的卡根收束（确定性后映射零
        // rng——簇记录/通透判定不读钳制值）
        const cardCenter = center.clone().addScaledVector(offsetDir, Math.min(rhat * radius, LEAF_OUTREACH_CAP));
        // 卡尖方向：水平放射外向 + 上举基 + 外拱垂（r̂ 线性——内位上举 0.34 →
        // 外位净 0.18 上举的自然梯度；确定性零 rng）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(LEAF_PLANE_LIFT - rhat * LEAF_ARCH_DROOP))
          .normalize();
        // 卡宽轴：水平 ⊥ 放射向 + 全幅滚转（单叶自由扭转 [0,π)——vs nandina 伞形
        // 收敛带：近平面共位语义不成立，全幅出面防 z-fighting）
        const side0 = cardDir.clone().cross(UP);
        const rollU = rng() * Math.PI; // 1 次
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
        // 落域——两卡源共用同消费流（叶/花尺寸域在烘焙阶段按角色键控映射）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **花位末位路由位 j = K−1**）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）；**过渡计划 = childPlan[level+1]**（「逐过渡级一项」契约
  // 的正确索引——干→L1 用 [0]〔主干段〕、L1→L2 用 [1]、L2→L3 用 [2]、L3→L4 用
  // [3]；枝级展开 [6,12,24,48,96] 与 profile 算术逐位一致的结构性保证）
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
        // 延伸枝：延续父向 + 轻微上扬与游走（vase 延伸链——上段开张的顶续位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角黄金角步进展开（「叶互生」级内方位律——互生叶列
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
 * 拓扑：**多干直立开张 vase 丛发射**（6 干自基盘圆域发射 → 直立开张谱倾角〔stemLean
 * 5–14°〕+ 外拱〔stemCurve 0.26〕→ 首过渡 ts 0.38 上中位分枝〔vase 下段通透带〕
 * → L1–L4 四级链）→ 末两级（L3/L4）外段簇位（432 位）→ K9 黄金角互生单叶列
 * 水平放射候选 → 通透过滤（通道 + natural 密度场〔恒 natural——双 preset 卡内容
 * 分源不改包络〕）→ 掩码 → **双卡内容路由**（foliage 全叶卡 ∥ default L4 保留簇
 * 候选末位 → 朵级腋生花卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（盛花绿叶同放身份卡——
 * **preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildHibiscusGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = HIBISCUS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: HibiscusCardPresetId = 'default',
): HibiscusGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 2.6 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 中卡半宽外伸共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后外拱〔stemLean 5–14° 直立开张谱 + stemCurve 0.26——upright spreading
  //    vase [3][5][8] 的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——直立开张谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——直立开张的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后外拱成 vase 上段开张肩位；确定性零 rng）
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.38 **上中位分枝位** + 1.0 延伸延续枝——
    //    vase 下段通透带：族谱系中位〔euonymus 0.14–0.18 近地面 ↔ nandina 0.42
    //    上部裸茎——直立开张株型中下段分枝〕──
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
        // 延伸枝：延续干向 + 轻微上扬与游走（vase 顶续长——多干即骨架无领导位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 上冠侧枝：黄金角步进 + 开张混合（vase 上段开张填充）；记账挂点（**上中位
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

    // 枝干通道：基干基段保护带（初方向直线近似——vase 下段通透带的通道侧）：通道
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
   *  阈值向 1 抬升；本种 0.42 中位 = vase 下段通透带的密度场侧。消费后映射——
   *  不破 rng 恒等） */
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——9 选 5；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  /** default 花卡路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **末级簇位门 + 候选末位**：L4 保留簇〔level === lastLevel——当年生末级新梢层，
   *  appear on new season growth [5]〕的簇内候选序末位（j = K−1）→ 朵级腋生花卡；
   *  其余候选全部叶卡（花叶同放——伴生叶零减载）。foliage 恒全叶（花路由结构性
   *  关闭）。每保留 L4 簇至多 1 朵——「单生枝端叶腋间」FRPS 的单生离散语义
   *  〔vs viburnum L4 满门覆冠的配比差分〕。 */
  const lastLevel = profile.levels.length - 1;
  const flowerLastOrdinal = profile.clusterLeavesL4 - 1;
  const isDefault = preset === 'default';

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
  const flowerTiltDeg: number[] = [];
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双竖叶壳卡（宽轴 = 簇切向水平投影 /
    //    其水平垂直——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.05——中卡档的竖向
    //    居中锚定壳）；比例 = 1/aspect 域中值 1/1.75 同源派生；v 域 = 叶域
    //    [0.0, 2.97]（簇心代表叶列卡——档间 SDF 同消费）+ **default 花面壳卡**
    //    （每个入选 L4 簇 1 朵——花身份 Low 保留：花色冠混相的远读承载位，模块
    //    头 LOD 节判据记档；花域 v∈[3.0,5.95] + 花面位姿 = High 花卡同派生源
    //    零 rng）──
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
      // default 花面壳卡（花身份 Low 保留——每个入选 L4 簇 1 朵：人口 ≈ High 花卡
      // 1/2，远读花色冠混相的承载位）
      if (isDefault && cluster.level === lastLevel) {
        const placement = flowerPlacementOf(
          {
            cx: cluster.center.x,
            cy: cluster.center.y,
            cz: cluster.center.z,
            radius: cluster.radius,
            dirX: cluster.dir.x,
            dirY: cluster.dir.y,
            dirZ: cluster.dir.z,
          },
          0,
        );
        const width = HIBISCUS_FLOWER_CARD_W_MID; // 花卡宽域中值同源（Low 壳档）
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
        flowerTiltDeg.push(placement.tiltDeg);
      }
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全叶卡 ∥ default = L4 保留簇候选末位 → 朵级腋生花卡 + 其余全
    //    叶卡。尺寸域键控映射：叶卡 = profile leafWidth/leafAspect 域（0.05–0.08 ×
    //    1.4–2.1 互生单叶列）/ 花卡 = 花卡宽 0.05–0.08 × 近圆比 0.9–1.1（同一
    //    widthU/aspectU 抽样值的两域改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 候选末位双重门）
      const asFlower = isDefault && cluster.level === lastLevel && card.emitOrdinal === flowerLastOrdinal;
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (asFlower) {
        // ── 朵级腋生花卡（v∈[3.0,5.95] 花域——**外向仰面卡**）：位置 = 叶腋邻位
        //    派生（簇心外移 + 上提——「单生于枝端叶腋间」FRPS 的零 rng 派生）；
        //    花面法线 = 外向方位 × 仰角 30°–55°（posHash 散列——喇叭口外向仰展）；
        //    宽轴 = 外向水平垂直、长轴 = 面内上向（v 根→尖沿之）、法线 = 长轴×宽轴
        //    （= 花面外向仰法线——方案 A 位置投影重建前提，3b import
        //    HIBISCUS_FLOWER_CARD_W_MID 归一）；u = 逐卡相位 ──
        const placement = flowerPlacementOf(
          {
            cx: cluster.center.x,
            cy: cluster.center.y,
            cz: cluster.center.z,
            radius: cluster.radius,
            dirX: cluster.dir.x,
            dirY: cluster.dir.y,
            dirZ: cluster.dir.z,
          },
          0,
        );
        const width = FLOWER_CARD_W_MIN + card.widthU * FLOWER_CARD_W_SPAN;
        const ratio = FLOWER_RATIO_MIN + card.aspectU * FLOWER_RATIO_SPAN;
        const len = width * ratio; // 近圆冠面（5 瓣 + 蕊柱 + 瓣基双色归 3b SDF）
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
        flowerTiltDeg.push(placement.tiltDeg);
      } else {
        // ── 叶卡（v∈[0.0,2.97] 叶域——水平放射外向 + 中度上举：卡根坐 r̂×簇半径
        //    位、卡尖沿 cardDir 放射外倾；全幅滚转已入 side）；卡宽 0.05–0.08 ×
        //    长宽比 1.4–2.1 = profile 契约域消费后映射（default 伴生叶与 foliage
        //    叶同域零键控——两卡源叶冠同绿）；u = 卡内横向 0–1 空间坐标 ──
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_hibiscus 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
      flowerTiltDeg,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3252 恒等）、组 1 = 卡组（三角 = (叶 + 花)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
