/**
 * runtime/procedural/tree/pittosporum/pittosporumGeometry —— 海桐（*Pittosporum
 * tobira* (Thunb.) W. T. Aiton in Hort. Kew.，海桐科 Pittosporaceae 海桐属常绿灌木或
 * 小乔木，Spec @1.0 终审 2026-10-05）CPU 几何生成器（T014.2 Step 3a，**灌木族第二
 * 成员**）。骨架语言 = 族内 euonymus 多干基盘丛发射场**整体复制**（014.1——
 * ../euonymus/euonymusGeometry 主参照：rng 恒等设计 / 档位派生 / 挂点 / 账目法）；
 * 改写面 = **卡语言与挂点律**（Step 1 裁定 3/4：叶 = 轮盘簇卡〔枝顶假轮盘聚顶挂点
 * 律差分承重——互生假轮生聚顶四源 [1][2][3][5] + sympodial 合轴机理 [5]〕+ 花 =
 * 族内首例观花常绿灌木花簇卡〔Showy [5] + 白→黄转色四源 + 顶生伞形 5–7.6cm [4][5]〕
 * ；轮盘簇放射组织方法 = cedrus 莲座簇卡跨族参照〔放射组织 + hub 实心——3b SDF 内部〕
 * ）。
 *
 * ── 骨架复制清单（euonymus 同法逐段复制——本文件零改写面）──
 *   多干基盘丛发射（6 干 basalOriginRadius 基盘圆域 → 方位均分 + clumpAsymmetry 抖动
 *   + stemRank 长度/起径势差 → stemLean 直立-斜出混合 + stemCurve 外拱 → 首过渡
 *   childPlan[0].ts 0.14 近地面分枝 → L1–L4 四级 2 叉递归 + 黄金角 phaseStep 侧枝
 *   方位）；锥度管发射（平行传输标架 + 逐管归一弧长皮域 uv）；基干底盖；枝干通道
 *   （基段保护带 + 沿段收窄）；冠参考系（clumpCenterHeight 丛心椭球 + qOf 归一径向
 *   深度五分桶）；通透过滤（通道硬抑制 → natural 密度场 roll——壳芯梯度 × 冠顶偏置
 *   × canopyDensity × cardKeepRatio + branchDensityFloor 近地面密生地板带 0.35）；
 *   minY 精确贴地；mergeGeometries 恰 2 组（皮 0 / 卡 1——D15）；LOD 三档发射计划
 *   （档位只改发射、省略不省略消费；Mid 站点隔 1 抽 1 + L4 不发射 + 卡掩码 j%2<1；
 *   Low 基干+L1 极简管 + 隔 2 簇壳卡）；STEM_RISE_BOOST 等骨架姿态常量族。
 *   **包络恒 natural**（本资产双 preset 经卡内容分源不改包络——envelopeType 开关
 *   零消费：clipped 修剪球专路不实现，shrub 契约 ShrubEnvelopeSwitch doc 泛化句的
 *   014.2 消费实证；绿篱/球修剪消费态〔Spec §3 耐重剪直句 + 海桐球照片帧〕组合维度
 *   缺口第二例记档归族门，承 014.1 金边×clipped）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    yedoensis 双卡 / euonymus 双包络同法复制）──
 *   ① 骨架/干/枝/簇位生成**不读 preset**——default（叶轮盘卡组）与 blossom（花簇
 *      卡组 + 伴生叶减载）两卡源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——
 *      测试锁；**皮面跨卡恒等 3180**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 16（结构计数类：槽间恒等**且卡源间
 *      恒等**——K 不进卡分源表 PITTOPORUM_CARD_PRESETS = 恒等的结构性保证，schema
 *      封闭无结构计数字段），每候选固定消费 **8 次**（轮盘方位抖动 φ 1 + 球面抖动
 *      2 + 代带径向 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+ 通透 roll
 *      每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费计数）；**轮盘方位
 *      公式零 rng**（φ_j = (j mod 8)×黄金角 phaseStep + ⌊j/8⌋×phaseStep/2 + 抖动
 *      ——放射轮序是身份信号，抖动只提供自然不齐，euonymus decussate 同纪律）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - default = 全存活卡 → **轮盘叶卡**（v∈[0.0,2.97] 叶轮盘域）；
 *      - blossom = **花位置换 + 伴生叶减载**（花叶同放 cerasifera 型第六例语义）：
 *        花位 = 顶位簇（isTip——簇生成序 spread=1 位，固定派生零 rng）的**外代**
 *        （j≥8——当年生枝顶〔sympodial 枝顶花序终止 [5]〕）→ 花簇卡（v∈[3.0,
 *        5.95] 花簇域）；顶位内代伴生叶**隔位减载 50%**（奇方位丢弃——偶方位保留
 *        ；初值记档：osmanthus 花叶同放 q 花≈叶≈0.75 无分层键控先例的工程初值，
 *        探针/Step 4 回调位）；亚顶位簇不承载花（「terminal umbels」[4][5] 顶生
 *        读向）；亚顶位与非置换位全部保留轮盘叶卡；
 *      ⇒ 同槽 default/blossom 两卡源 rng 消费次数逐位恒等（测试锁——六组合真流
 *      包裹闭包实测）；跨槽/跨 seed 随保留簇数浮动（通透 roll 计数 = 候选数——
 *      家族机制）。
 *
 * ── 卡语言（改写面——轮盘簇卡 + 花簇卡，冻结接口 1/2 的几何实现位）──
 *   轮盘叶卡（1 卡 = 枝顶假轮盘整簇的近圆 quad——Step 1 裁定 3）：卡宽 = 轮盘对径
 *   0.08–0.12（profile leafWidth 域——真叶核心带 4–9cm [1][2] 双志书的枝顶放射对径
 *   映射）× 长宽比 1.0–1.12（近圆带——放射组织各向同性）；簇内 K16 = **2 代 × 8
 *   放射方位**（二年生两代叶轮盘 [1][2]——内代 = 二年生老叶〔r̂ 带 0.42–0.72〕/
 *   外代 = 当年生新叶〔r̂ 带 0.74–1.0〕，代间径向带分离 + 半步相位交错〔phaseStep/
 *   2〕+ 代间上举差〔内 0.22 / 外 0.42——革质硬叶斜出放射 [1]「stiff habit」[4]〕
 *   + 逐卡滚转 rng = **同簇代间/方位间错向避免 z-fighting** 的四重机制；簇距侧
 *   z-fighting 由 clusterMinSeparation 0.16〔簇尺度换算纪律定档〕承载）；卡姿态 =
 *   自簇心外倾放射（轮盘面 ⊥ 枝梢切向，卡根坐簇内 r̂×簇半径位、卡尖沿放射方向
 *   外倾上举——「叶自簇心向外放射生长」读向，测试锁：卡尖方向与根位自簇心方向
 *   点积 > 0）；轮盘面法线沿枝梢切向（聚顶簇位挂点切向 = 簇 dir）。
 *   花簇卡（1 卡 = 顶生伞形聚簇单元——冻结接口 2）：卡宽 = 花序径带 5–7.6cm 映射
 *   0.05–0.076（[4][5] 双源；**与 3b 合并对账落定位**——花卡比例与叶轮盘同域消费
 *   aspectU〔伞形近圆盘〕，3b SDF 簇内双色统计/朵数 8–12 归材质侧）；挂点 = 顶位
 *   簇外代方位位 + **花梗抬离 1.5cm**（「花梗长1-2厘米」[1][2] 中位——花卡沿簇
 *   切向抬离轮盘面 = 「轮盘托花」结构读向〔Spec §4：顶生与假轮生叶簇同位——花
 *   开在叶轮盘中心〕+ 花卡/叶卡跨面共位 z-fighting 消除）；卡面 = 轮盘平面（⊥ 簇
 *   切向）内放射方位摆位 + 滚转 rng 值确定性复用（消费后映射——零新增消费）。
 *
 * ── uv 契约（冻结接口 1/2/3/4——**族内首例三域卡组**；域阈值 3.0 / 6.0 = 灌木族
 *    v 域规范第二数据点记档：6.0 皮域承 euonymus 终态，3.0 = 叶/花中分位——族内
 *    后续三域成员按此中分位模式扩展）──
 *   - **叶轮盘域 v ∈ [0.0, 2.97]**（卡根 0.0 → 卡尖 2.97，<3.0 守卫）：u = **卡内
 *     横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1，根边与尖边同映射——014.1
 *     修复轮终态族契约〔osmanthus/euonymus 叶卡同契约〕，材质轮盘 SDF 的卡心居中
 *     横向包络 |u−0.5| 直接消费零重建；**u 不当逐卡相位用**——014.1 修复轮三教训
 *     ①嵌入）；
 *   - **花簇域 v ∈ [3.0, 5.95]**（卡根 3.0 → 卡尖 5.95，<6.0 守卫）：u = **逐卡
 *     相位**（候选 rand，卡内 6 顶点同值——花木族花卡契约〔yedoensis/koe 同契约〕
 *     ，011.6 方案 A 前提：花簇图案周期性由 3b 折叠承载；**u 不当横向空间坐标用**
 *     ——族内两卡种 u 语义分域承载，材质按 v 域路由）；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——euonymus 同法：全网格
 *     v 域身份标记单调可分〔v<3 ⇔ 轮盘卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮〕，深度材质
 *     可纯 v 域路由，皮材质按归一弧长做枝龄梯度〔twigColor 褐 ↔ oldStemColor 灰褐
 *     ——stemMaterial 组 3b 消费〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6 顶点同值
 *     （组 1 全卡真实值；皮组恒 0）——花卡 uv.u 与 aLeafRand 同值双消费（相位 +
 *     变奏一源）；aBend 卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同
 *     公式同常数，卡组风动顶点契约，分档在 3b 材质侧）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——pittosporumShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 叉）；
 *   簇位 = L3 48×2 + L4 96×2 = **288**（末两级聚顶两位——顶位 + 亚顶合轴段位
 *   〔「crowded to twig apex」[5]〕）；卡候选 = 288 × K(=16) = **4608**（双卡分源
 *   共用）；皮面 = 基盖 6×6 + 基干管 6×6×4×2 + L1 12×5×3×2 + L2 24×4×3×2 +
 *   L3 48×4×2×2 + L4 96×3×2×2 = **3180**（槽间/卡源间恒等——拓扑结构性保证）；
 *   High 总面结构性上限 = 皮 3180 + 卡候选 4608×2 = **12396 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   实测快照（Step 3a 探针 + **回调轮复测 2026-10-05**，规范种子 morphSeedOf——
 *   Probe 分件横扫全表）：slot-0 rng 消费六组合〔三档 × 双卡〕恒等 **42425**（=
 *   骨架基础 39033 + 通透 roll 3392〔= 保留簇 212 × 16〕——皮/簇位/候选/roll 与
 *   preset、档位无关）；簇位保留 212 / 剔除 76 = 簇位 288（簇级抑制 0.16——L4
 *   116/192 重剔除〔末级枝梢密集共位〕、L3 96/96 全保；保留率 73.6% vs euonymus
 *   87.7%——大卡种簇抑制消费更重的读数记档）；卡候选 3392 → 存活 2227（64.1%
 *   候选 / 48.3% 位点；通道剔 889 / 密度场剔 276）；**blossom 分源账**：花簇卡
 *   585 + 伴生叶 1361 + 减载丢弃 281 = default 轮盘卡 2227（对账不变量）；High
 *   总面 7634（default）/ 7072（blossom）；**回调轮 2026-10-05 主代理四项裁定后
 *   48 组合全落族带**：High 5934–8482 ≤ 20000 / Mid 2836–3848 ⊂ 2500–5000
 *   （slot-6 回调 clusterMinSeparation 0.24→0.18 + cardKeepRatio 0.85→0.88——
 *   首版 2450 出带收口）/ Low 820–924 ⊂ 800–1600（slot-6 首版 716 出带同轮收口
 *   ）；High w/h 0.79–1.17 ⊂ 族工程带 [0.74, 1.22]（slot-2 物理轴回调 stemLean
 *   10–26°/stemCurve 0.36——首版 1.35 越带收口；**envelopeWidthRatio 对物理冠幅
 *   涌现惯性零〔仅密度场参考系〕——回调杠杆记档 profile slot-2 注**）。
 *
 * ── LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/
 *    morphSeed/sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在
 *   「发射」阶段降密度/降段数——被省略发射的站点/卡候选照常决策（档间路径逐位
 *   同源；双卡源同理：preset 只进消费后映射）：
 *   - High：全发射（缺省档；皮 3180）；卡组全量烘焙（default 全轮盘 ∥ blossom
 *     花位置换 + 伴生减载）；
 *   - Mid：径向 6/5/4/4/3 原段 + 轴向站点隔 1 抽 1（弦近似）+ L4 末梢管不发射
 *     （簇位/卡决策照常派生）+ **卡掩码 j % 2 < 1（16 选 8 = 50%——族标准 Mid
 *     子集语义，014.1 终态）** + 皮 1188（基盖 36 + 基干 144 + L1 240 + L2 384 +
 *     L3 384）；blossom 路由对掩码后子集照常生效（偶 j → 偶方位——伴生减载与
 *     掩码相位对齐不叠杀）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的**簇心代表壳卡**（隔 2 簇 × 交叉双竖卡——半幅 = 簇半径 +
 *     0.13m 余量〔轮盘卡自簇心常态伸出 ≈ r̂×簇半径 + 卡长〕；**壳卡 = 叶轮盘域
 *     [0.0, 2.97] + u 横向空间坐标**——簇心代表卡即「1 卡 = 整簇轮盘」语义的远距
 *     化，档间 SDF 同消费；**blossom Low 壳卡 = 叶轮盘域同 default——花簇域卡
 *     @Low 观距亚像素（花序 5–7.6cm），花相远读归 3b 材质侧/族门评估记档 ⇒ Low
 *     双卡几何逐位恒等**）+ 皮 420（基盖 36 + 基干 144 + L1 240）；
 *   预算：High ≤ 20000（结构上限 12396）/ Mid 2500–5000 / Low 800–1600（灌木族
 *   候选带 014.1 终态——实测带报回不自行调带）。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇位 2 次 + 每候选 8 次——轮盘方位公式/花位派生/伴生减载/壳卡身份为零 rng
 *   确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选无条件
 *   1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；双卡同理
 *   ：preset 只改消费后映射，不改消费次数）。**探针闭包教训（011.3 ③）**：rng
 *   消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——消费次数以测试锁定快照
 *   为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      pittosporumShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值
 *      偏差归 3c/Step 4 视觉校准轮回传主代理）；variegata（银边）几何归一 default
 *      ——材质级变体卡归 3b 路由，零结构足迹。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PITTOPORUM_SLOT0_PROFILE } from './pittosporumShapeProfile';
import type { PittosporumCardPresetId } from './pittosporumShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/blossom 两卡源的尺寸域映射（轮盘 ∥ 花簇）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写） */
interface CardCandidate {
  /** 卡根位 = 簇心 + offsetDir×r̂×簇半径（wobble 含む——轮盘自然不齐） */
  center: THREE.Vector3;
  /** 轮盘面内纯放射方位 e(φ)（花卡姿态派生基——花卡面 ⊥ 簇切向的 in-plane 放射） */
  radial: THREE.Vector3;
  /** 轮盘叶卡根→尖方向（外倾放射 + 代间上举差——烘焙字段，blossom 花位不消费） */
  cardDir: THREE.Vector3;
  /** 叶卡宽轴（滚转后；花卡侧轴由 radial×切向重建 + roll 值确定性复用） */
  side: THREE.Vector3;
  /** 滚转 rng 值（花卡姿态确定性复用——消费后映射零新增消费） */
  roll: number;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：轮盘卡 → leafWidth 域 / 花卡 → 花序径域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（两卡种同域映射 aspect ∈ [1.0, 1.12]——近圆带共用） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主——两卡种共用；花卡 uv.u 同值双消费） */
  rand: number;
  /** 簇内归一化半径（代带映射后落值——结构证据账目；gen0 内带 [0.42,0.72] /
   *  gen1 外带 [0.74,1.0]） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..15：Mid 掩码 j%2<1 位 + 代派生 ⌊j/8⌋ + 方位派生 j&7（blossom
   *  花位置换〔顶位外代〕与伴生减载〔顶位内代奇方位〕的固定派生位——零 rng） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的聚顶簇位——canopy 远景代理收割兼容面）：挂点 + 簇心
 *  （= 挂点位，贴枝语义）+ 簇方向（挂点枝切向 = 轮盘面法线基）+ 半径 + **顶位标记**
 *  （花位子集的固定派生——spread=1 生成位，零 rng） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——「terminal umbels」[4][5] 顶生花位；blossom 花位置换挂点） */
  isTip: boolean;
}

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——通透规则①：基干近地裸带读向） */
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
  levelBranches: number[]; // [基干, L1..L4] = [6,12,24,48,96]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面分枝断言面——首过渡 ts 0.14 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface PittosporumGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 轮盘叶卡账目（组 1——v∈[0.0,2.97] 叶轮盘域；2 tri/卡；blossom = 伴生叶
     *  （含减载后）；Low 壳卡归账同口径〔壳卡 = 簇心代表轮盘卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花簇卡账目（组 1——v∈[3.0,5.95] 花簇域；2 tri/卡；default 恒 0；Low 壳卡
     *  模式恒 0〔花簇域卡 @Low 观距亚像素——记档模块头〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** blossom 伴生叶减载丢弃数（顶位内代奇方位——default 恒 0；对账不变量：
     *  default.leafCards = blossom.leafCards + blossom.flowerCards + 本值） */
    companionDropped: number;
    /** 消费 preset 回显（账目口径——几何路由值：variegata → 'default' 归一） */
    preset: PittosporumCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1..L4] = [6,12,24,48,96]）+ L1 挂点 Y（近地面分枝断言面） */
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + **顶位标记 tip**——花位派生面） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——轮盘 + 花簇两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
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

/** x → [0,1)（确定性散列分量——壳卡身份/错相 sin 散列的基元） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

// ── 海桐骨架姿态常量（euonymus 整体复制——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  erect/stiff 后段外拱 + Mounding 圆头的确定性零 rng 漂移；与 levels.arch 枝级
 *  外拱两段共构灌木丛拱语言） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**探针实测定档 0.74**：euonymus 0.66 为其
 *  1.1m 锚定档，海桐 1.5m 档实测 0.66 涌现 1.34（−10.7% 越锚 ±10% 带）→ 0.74
 *  涌现 ≈1.50 对锚〔Step 3a 探针校准——euonymus「探针实测定档」同法；culling/
 *  q 分布随之同比例缩放不破确定性〕） */
const STEM_RISE_BOOST = 0.74;

/** 干基半径域（比例——×树高：1.5m 档 ≈ 14–22mm Ø 基径〔六干基径带 2–3.5cm 工程估
 *  下段〕；DBH Unknown——工程设定，低矮多干灌木细干读向；rank 起径乘子另乘） */
const STEM_BASE_R_MIN = 0.0095;
const STEM_BASE_R_SPAN = 0.0055;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——密生小枝快衰减：丛生密实读向的结构成因
 *  之一；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.24, 0.5, 0.55, 0.6] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.62, 0.62] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——灌木低值档：干顶延伸链以拱外为主，
 *  上举 0.08 仅补偿游走下垂） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向上举混合域（侧枝自簇平面向上展开的分量域——family 同式） */
const CHILD_UP_MIN = 0.2;
const CHILD_UP_SPAN = 0.35;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；P1 枝叶近地面双问一致〔Spec §4〕的带边界工程定档） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——裸带
 *  读向集中干基、裙幅段释放；euonymus 修复轮终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 卡语言常量（改写面——冻结接口 1/2 的几何实现位；数值真相源 = profile 导出） ──

/** 轮盘方位抖动 ±0.20 rad（≈±11.5°——轮序可读优先的小档抖动；euonymus DECUSSATE_
 *  JITTER 同值直承；方位公式本身零 rng——放射轮序是身份信号） */
const WHORL_JITTER = 0.2;
/** 轮盘簇形球面抖动幅度（stiff habit [4] 硬挺轮盘——弱于 euonymus 对生叶 0.15 一档：
 *  卡位/卡向自然不齐 + 出面错向的方位间机制之一） */
const WHORL_WOBBLE = 0.12;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承；
 *  抽样值 u 再经代带映射落 r̂，消费数 1 不变） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;
/** 二年生两代叶轮盘的代带半径域（r̂ 映射带——内代 = 二年生老叶内带 / 外代 = 当年生
 *  新叶外带〔Spec §4 二年生叶：内层老叶/外层新叶同轮盘〕；**代间径向带分离 = 同簇
 *  代间错向 z-fighting 消除机制之一**〔+ 半步相位交错 + 代间上举差 + 逐卡滚转〕） */
const RHAT_GEN_BANDS: readonly [readonly [number, number], readonly [number, number]] = [
  [0.42, 0.72],
  [0.74, 1.0],
];
/** 代间上举差（卡根→尖方向沿簇切向的上举分量——轮盘面 ⊥ 切向、卡自簇心外倾放射的
 *  倾斜档：内代老叶平展 0.22 / 外代新叶上举 0.42〔「革质硬叶斜出放射非水平全展」
 *  profile 注——当年生新叶更上举；stiff habit [4]〕；亦为代间错向机制之一） */
const WHORL_CUP_LIFT = [0.22, 0.42] as const;
/** 簇内代数（K = 2 代 × 每代方位数——profile 锁 K16 = 2×8；每代方位数 = K/2） */
const WHORL_GENERATIONS = 2;

/** 花簇卡宽域（米）——花序径带 5–7.6cm 映射（「clusters 2–3 in. wide」[4] ＝
 *  「umbel 2–3″」[5] 双源 Verified；**与 3b 合并对账已收口 2026-10-05 主代理裁定：
 *  几何侧为真相源**——Spec 花序径承重，本域即卡抽象真域）；SDF 簇内双色统计/朵数
 *  归 3b */
const FLOWER_WIDTH_MIN = 0.05;
const FLOWER_WIDTH_SPAN = 0.026;
/** 花簇卡宽域中值（**冻结导出——材质横向归一分母单源**，主代理合并对账 2026-10-05
 *  裁定）：= FLOWER_WIDTH_MIN + SPAN/2 = **0.063**（域中值，派生非双写）；3b 方案 A
 *  横向重建 s = dot(position, normalize(cross(UP, 卡法线))) / 本值 的归一分母
 *  import 消费（pittosporumMaterials 再导出——kaizuka「3a 先锁、构造色落地后对账」
 *  同型 DAG：单源 = 本文件，禁双写） */
export const PITTOPORUM_FLOWER_CARD_W_MID = FLOWER_WIDTH_MIN + FLOWER_WIDTH_SPAN / 2;
/** 花梗抬离（米）——「花梗长1-2厘米」[1][2] 中位 1.5cm：花卡沿簇切向抬离轮盘面
 *  （「轮盘托花」Spec §4 结构读向 + 花卡/叶卡跨面共位 z-fighting 消除） */
const FLOWER_PEDICEL_LIFT = 0.015;

/** 叶轮盘域 uv 常量（v 域分配冻结·三域之一：叶轮盘域 v ∈ [0.0, 2.97]）：卡根
 *  0.0 → 卡尖 2.97（<3.0 守卫——与花簇域 v ≥ 3.0 严格隔离）；**u = 卡内横向
 *  0–1 空间坐标**（r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质
 *  轮盘 SDF 卡心居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花簇域 uv 常量（三域之二：花簇域 v ∈ [3.0, 5.95]）：卡根 3.0 → 卡尖 5.95
 *  （<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**（候选 rand 卡内
 *  6 顶点同值——花木族花卡契约〔yedoensis/koe 同契约〕，花簇图案周期性由 3b
 *  折叠承载） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;
/** 皮域 uv 常量（三域之三：皮域 v ∈ [6.0, 6.97]）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<3 ⇔ 轮盘卡
 *  / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮） */
const BARK_UV_V_BASE = 6.0;
const BARK_UV_V_TIP = 6.97;
const BARK_UV_V_CAP = 6.485;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序） ──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1..L4]（High = profile 原值；Mid/Low 原段 + 站点抽稀） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1..L4 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=16 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔16 选 8 = 50%〕族标准；候选生成/通透过滤/rng 消费对全候选
   *  照常，掩码只在烘焙阶段生效；blossom 花位/伴生路由对掩码后子集照常生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤照常），隔 stride 簇发射簇心代表壳卡
   *  （交叉双竖卡——euonymus 灌木 Low 先例同法） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算带锁定见
 * ../assets/asset_shrub_pittosporum.asset〔Step 3c 交付〕；48 组合全表锁见
 * pittosporumLod 分件）：
 * - High 皮 3180（拓扑恒等不动：基盖 36 + 基干 288 + L1 360 + L2 576 + L3 768 +
 *   L4 1152）；Mid 皮 1188 = 基盖 36 + 基干 144 + L1 240 + L2 384 + L3 384
 *   （径向原段 + 站点隔 1 抽 1 + L4 末梢不发射）；Low 皮 420 = 基盖 36 + 基干
 *   144 + L1 240（L2–L4 不发射）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——16 选 8 = 50%，族标准 Mid 子集语义）。
 * - Low 卡 = 隔 2 簇抽取的入选簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度
 *   团块读向；壳卡 = 叶轮盘域簇心代表卡——双卡 Low 几何逐位恒等记档模块头）。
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
    // 径向 6/5/4/4/3 原段 + 隔 1 抽 1（曲线弦近似）+ L4 末梢管不发射（亚厘米径
    // 亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（16 选 8 = 50%——族标准）
    return {
      radial: [6, 5, 4, 4, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, true, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档 + Low 带下限的面数适配）；
  // L2–L4 不发射（递归照常走完消费 rng/派生簇位与卡候选）；冠层转隔 2 簇壳卡模式
  return {
    radial: [6, 5, 4, 4, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 2,
  };
}

/** 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 + 恒保末站） */
function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  for (let i = 0; i < list.length; i += step) out.push(list[i]!);
  const last = list[list.length - 1]!;
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

/** Low 壳卡半幅余量（米）：轮盘卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长（轮盘卡
 *  0.08–0.12——大卡档）——取 0.13 使壳卡吞并簇半径 + 常态伸出域，极值叶尖仍由
 *  High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.13;
/** Low 每入选簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [1.0, 1.12] 单源，壳卡与
 *  烘焙卡比例同源，档间剪影语义一致；euonymus 同法） */
const LOW_SHELL_RATIO = 1 / ((1.0 + 1.12) / 2);

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——无树皮微起伏：皮语言不立号第二例维持〔多干灌木叶幕
 *  密生皮面近距可见度低 + 老干谱系 Unknown——014.1 裁定 8 承接；嫩枝褐毛 + 皮孔
 *  [1][2] 双志书 = 3b 微表面位〕）：沿站点序列逐段发射外向绕制四边形（右手系
 *  (N,B,T) 下外向）；uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结
 *  接口③——每管归一：枝龄梯度〔twigColor 褐 ↔ oldStemColor 灰褐〕/环向纹带的
 *  材质消费面；euonymus 同法逐段复制）。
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

// ── 卡发射（组 1——轮盘叶卡 v∈[0.0,2.97] / 花簇卡 v∈[3.0,5.95]；两卡种同 emitCard
//    顶点流，u 语义按卡种分域：轮盘 = 横向 0–1 空间坐标 / 花簇 = 逐卡相位） ──

/** 6 顶点卡横向空间坐标布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 /
 *  r1/t1 右缘 1，根边与尖边同映射） */
const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口 1/2——u 语义按
 * 卡种分域）：**轮盘叶卡 u = 卡内横向空间坐标 [0,1]**（SDF 卡心居中消费——014.1
 * 修复轮终态族契约）/ **花簇卡 u = 逐卡相位**（候选 rand 卡内 6 顶点同值——花木族
 * 花卡契约，011.6 方案 A 前提）；v = 沿卡长轴根 → 尖（各自 v 域）。aLeafRand =
 * cardRand（逐卡相位/变奏宿主——两卡种共用）；aBend 根→尖非降（根 0.12·hw /
 * 尖 0.52+0.44·hw——两卡种同公式同常数，卡组风动顶点契约，分档在 3b 材质侧）。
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
 * Low 壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅（卡
 *  语言比例同源派生）、高轴 UP × 半幅；六顶点卡 / **uv = 叶轮盘域契约**（u = 卡内
 *  横向空间坐标 {0,1}——与 High 轮盘烘焙卡同契约；v ∈ [0.0, 2.97]——壳卡 = 簇心
 *  代表轮盘卡〔「1 卡 = 整簇轮盘」语义的远距化〕，档间 SDF 同消费）/ aLeafRand =
 *  壳卡簇心散列身份 / aBend 契约与 High 卡同构（同公式同常数）；卡面法线 = w × UP
 *  （水平——竖卡双面读向）。**blossom Low 壳卡同 default**（花簇域卡 @Low 观距亚
 *  像素——花相远读归 3b/族门记档 ⇒ Low 双卡几何逐位恒等）。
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
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–3（L1–L4）；路径 = 起点方向 + 每步游走 + 末级外拱下垂偏置
 *  （levels[].arch——euonymus 同法复制）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO、
 *  末径 = 起径 × LEVEL_END_TAPER；子枝挂点内埋父径内；末两级（L3/L4）挂簇：**聚顶
 *  两位**（顶位 spread=1 + 亚顶位——「crowded to twig apex」[5] 读向的挂点侧）簇
 *  空间 + **K16 轮盘候选**（2 代 × 8 放射方位——方位公式零 rng + 逐候选 8 次无条件
 *  消费）；通透过滤在收冠后统一执行。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略消费）。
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
  const endR = Math.max(startR * LEVEL_END_TAPER, 0.0025);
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
      // 末级外拱下垂：漂移随 t 增强（stiff 后段外拱 [4] + Mounding 收缘 [5]——确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // 管发射按档位计划：未发射级（Mid L4 / Low L2–L4）只递归不发射——站点/簇位/卡候选/rng 照常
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

  // ── 末两级簇位（L3 次级 / L4 末级——聚顶两位：顶位 + 亚顶合轴段位）──
  const clusterCount = level === 2 ? profile.clustersL3 : level === 3 ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isL4 = level === 3;
    const inner = isL4 ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isL4 ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    const azimuthsPerGen = Math.max(1, Math.floor(candidatesPerCluster / WHORL_GENERATIONS));
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——花位派生标记），其余自 inner 起均匀
      // 散布（+抖动）；生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（**= 轮盘面法线基**——轮盘面 ⊥ 枝梢切向）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 次级乘子 × 挂簇枝长比例上限 cap（rng 先消费再 cap——
      // 消费次数恒定；簇尺度随枝条活力 + 同枝簇间间隙保证）
      const radius = Math.min(
        (profile.clusterRadiusMin + rng() * profile.clusterRadiusSpan) * (isL4 ? 1 : profile.clusterRadiusScaleL3),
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——terminal 花位派生标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      // 轮盘面基（⊥ 簇切向）：u1 × u2 张成轮盘面
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      /** 黄金角轮序步进（config childPlan.phaseStep——互生 [1][3][5] 级内方位律）+
       *  代间半步交错（phaseStep/2——外代方位落在内代方位间隙：同簇代间错向
       *  z-fighting 消除机制之一；确定性零 rng） */
      const phaseStep = profile.childPlan[level]!.phaseStep;
      const genPhaseOffset = phaseStep * 0.5;
      for (let j = 0; j < candidatesPerCluster; j++) {
        const gen = Math.min(WHORL_GENERATIONS - 1, Math.floor(j / azimuthsPerGen)); // 0 内代 / 1 外代
        const az = j % azimuthsPerGen;
        // 轮盘放射方位：φ_j = 方位序×黄金角 phaseStep + 代×半步交错 + 微抖动——
        // **方位公式零 rng**（放射轮序 = 身份信号，抖动只提供自然不齐；jitter 每候选
        // 恰 1 次——rng 恒等不破）
        const phi = az * phaseStep + gen * genPhaseOffset + jitter(rng, WHORL_JITTER);
        const wobble = randUnit(rng); // 2 次（轮盘自然不齐的弱球面抖动——stiff 收敛档）
        // 代带径向：抽样公式同族（消费 1 次）→ 代带映射（内代 [0.42,0.72] / 外代
        // [0.74,1.0]——二年生两代叶轮盘的径向组织 + 代间分离）
        const band = RHAT_GEN_BANDS[gen]!;
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        const rhat = band[0] + (band[1] - band[0]) * rhatDraw;
        // 轮盘面内放射方位 + 卡根位（wobble 出面分量 = 方位间错向机制之一）
        const radial = u1.clone().multiplyScalar(Math.cos(phi)).add(u2.clone().multiplyScalar(Math.sin(phi)));
        const offsetDir = radial.clone().add(wobble.clone().multiplyScalar(WHORL_WOBBLE)).normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 轮盘叶卡根→尖：放射外向 + 代间上举差（内平展 / 外上举——革质硬叶斜出放射；
        // offsetDir 含 wobble → 卡向自然不齐）
        const cardDir = offsetDir.clone().addScaledVector(tangent, WHORL_CUP_LIFT[gen]!).normalize();
        // 卡宽轴：轮盘面内 ⊥ 放射向（tangent × radial——恒单位：radial ⊥ tangent）+ 滚转
        const side0 = tangent.clone().cross(radial);
        const roll = rng() * Math.PI; // 1 次（卡面滚转——方位间错向机制之一；花卡确定性复用）
        const side = side0.applyAxisAngle(cardDir, roll).normalize();
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；存 u 值不落域
        // ——两卡源共用同消费流（default/blossom 尺寸域在烘焙阶段键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位/变奏——花卡 uv.u 同值双消费）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            radial,
            cardDir,
            side,
            roll,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + 代/方位派生位）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level]!;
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
        // 延伸枝：延续父向 + 轻微上扬与游走（合轴接续的外段延伸链）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角黄金角步进展开（互生螺旋 phaseStep——「Leaves alternate」
        // [1][3][5] 的级内方位律；二级枝对一级枝张角 Unknown——家族方法常量承载）
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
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
 * 拓扑：**多干基盘丛发射**（6 干自基盘圆域发射 → 直立-斜出混合倾角 + 外拱曲率 →
 * 近地面首分枝 ts 0.14 → 逐级 2 叉至 L4）→ 末两级聚顶簇位（288 位）→ K16 轮盘候选
 * → 通透过滤（通道 + natural 密度场〔恒 natural——双 preset 卡内容分源不改包络〕）
 * → 掩码 → **双卡内容路由**（default 全轮盘 ∥ blossom 花位置换 + 伴生减载）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序）。preset 缺省 = 'default'（常绿叶态——**preset 只进消费后映射，rng
 * 消费次数与 preset 无关**，模块头设计①②③；variegata 材质级变体在资产入口归一
 * 'default'——Step 3c 路由）。
 */
export function buildPittosporumGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = PITTOPORUM_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: PittosporumCardPresetId = 'default',
): PittosporumGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 1.5 对锚；同源风动树高锚：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——宽冠读向（w/h 1.08 宽端）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后外拱〔stemLean 域 + stemCurve——stiff habit [4] 直立-斜出混合读向〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——stiff 直立端的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后外拱成丛——Mounding 丘状 [5]；确定性零 rng）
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.14 近地面分枝位 + 1.0 延伸延续枝——
    //    灌木身份轴的工程位：干自低位分枝〔P1 枝叶近地面双问一致〕，vs 乔木挂高段）──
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
        // 延伸枝：延续干向 + 轻微上扬与游走（干顶续长——多干即骨架无领导位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 近地面侧枝：黄金角步进 + 上举混合（丛内填充）；记账挂点（近地面分枝
        // 断言面——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非分枝位）
        ctx.l1AttachYs.push(attach.y);
        childPhase = az + c * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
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

    // 枝干通道：基干基段保护带（初方向直线近似——基干近地裸带读向：通道半径
    // channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立骨架枝通道位）。
    // 半径沿段收窄（基带全幅 → 段末 0.35×——裸带读向集中在干基，裙幅段释放）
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
   *  阈值向 1 抬升；枝叶近地面 P1 双问一致。消费后映射——不破 rng 恒等） */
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——16 选 8；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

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
  let companionDropped = 0;
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride 簇交叉双竖卡（宽轴 = 簇切向水平投影 / 其水平垂直
    //    ——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，半幅吞并簇
    //    半径 + 常态伸出域（LOW_SHELL_MARGIN 0.13——轮盘大卡档）；比例 = 1/aspect
    //    域中值同源派生；v 域 = 叶轮盘域 [0.0, 2.97]（簇心代表轮盘卡——档间 SDF
    //    同消费；blossom Low 同 default ⇒ 双卡 Low 几何逐位恒等记档）──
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
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    default = 全轮盘叶卡 ∥ blossom = 顶位外代花位置换〔花簇卡〕+ 顶位内代
    //    奇方位伴生减载 + 其余全轮盘叶卡。尺寸域键控映射：轮盘卡 = profile
    //    leafWidth/leafAspect 域（径 0.08–0.12 × 近圆 1.0–1.12）/ 花卡 = 花序径带
    //    0.05–0.076 × 同 aspect 域（同一 widthU/aspectU 抽样值的两域改写——消费数
    //    不变）──
    const isBlossom = preset === 'blossom';
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：顶位标记 + 代/方位 emitOrdinal 派生位）
      let asFlower = false;
      if (isBlossom && cluster.isTip) {
        const gen = Math.floor(card.emitOrdinal / (candidatesPerGenOf(profile, cluster.level))); // 0 内代 / 1 外代
        const az = card.emitOrdinal % candidatesPerGenOf(profile, cluster.level);
        if (gen === 1) {
          asFlower = true; // 外代（当年生）→ 花位置换（sympodial 枝顶花序终止 [5]）
        } else if (az % 2 === 1) {
          companionDropped++; // 顶位内代奇方位伴生减载（隔位保留 50%——记档初值）
          continue;
        }
      }
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (asFlower) {
        // ── 花簇卡：卡面 = 轮盘平面（⊥ 簇切向）内放射方位摆位 + 花梗抬离 1.5cm
        //    （轮盘托花 + 跨面共位 z-fighting 消除）；宽轴 = 切向×放射向 + 滚转值
        //    确定性复用（零新增消费）；uv = u 逐卡相位 + v 花簇域 [3.0, 5.95]──
        const width = FLOWER_WIDTH_MIN + card.widthU * FLOWER_WIDTH_SPAN;
        const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
        const half = width / 2;
        const fDir = card.radial.clone().normalize(); // v 轴 = 轮盘面内放射向（根→尖）
        const fSide0 = cluster.dir.clone().cross(card.radial).normalize(); // in-plane ⊥ 放射向
        const fSide = fSide0.applyAxisAngle(fDir, card.roll).normalize(); // 滚转值确定性复用
        const fCenter = card.center.clone().addScaledVector(cluster.dir, FLOWER_PEDICEL_LIFT);
        const r0 = fCenter.clone().addScaledVector(fSide, -half);
        const r1 = fCenter.clone().addScaledVector(fSide, half);
        const t0 = r0.clone().addScaledVector(fDir, height);
        const t1 = r1.clone().addScaledVector(fDir, height);
        const n = fSide.clone().cross(fDir).normalize();
        emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
      } else {
        // ── 轮盘叶卡：自簇心外倾放射（卡根坐 r̂×簇半径位、卡尖沿 cardDir 外倾上举
        //    ——代间上举差已入 cardDir）；uv = u 横向 0–1 空间坐标 + v 叶轮盘域
        //    [0.0, 2.97]──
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_pittosporum 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      flowerCards,
      flowerTriangles: flowerCards * 2,
      companionDropped,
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
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3180 恒等）、组 1 = 卡组（三角 = (轮盘 + 花簇)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}

/** 每代候选方位数（K/WHORL_GENERATIONS——profile 锁 16/2 = 8；烘焙路由的代/方位
 *  派生与簇内生成同源单写） */
function candidatesPerGenOf(profile: ShrubShapeProfile, level: number): number {
  const k = level === 3 ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
  return Math.max(1, Math.floor(k / WHORL_GENERATIONS));
}
