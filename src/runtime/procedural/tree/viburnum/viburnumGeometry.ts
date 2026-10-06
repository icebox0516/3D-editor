/**
 * runtime/procedural/tree/viburnum/viburnumGeometry —— 珊瑚树（*Viburnum
 * odoratissimum* Ker-Gawl.〔FRPS 72:56 条目 35 正名珊瑚树/早禾树；科口径三源记档
 * FRPS Caprifoliaceae ｜ FOC Adoxaceae ｜ 现行接受 Viburnaceae——命名位〕，常绿
 * 灌木或小乔木，Spec @1.0 终审 2026-10-06 零修正）CPU 几何生成器（T014.3 Step 3a，
 * **灌木族第三成员 + 荚蒾属首例 + 定稿后首个纯消费成员**）。方法承接三先例：
 * - **euonymusGeometry〔骨架 + 对生叶对列卡主参照——同语言第二成员〕**：多干基盘
 *   丛发射骨架 / decussate 对生对簇内方位（K=8 = 4 对生对——大叶负调档 vs euonymus
 *   K12）/ 对内共享节位 r̂ / rng 恒等设计 / 档位派生 / 账目法整体复制；
 * - **pittosporumGeometry〔三域卡组 + 双卡分源组织参照〕**：blossom 卡内容分源
 *   （骨架/簇位/候选生成全程不读 preset——两卡源同 rng 流）+ 三域 v 域规范第二
 *   →第三数据点（叶 [0,2.97] ∥ 花序 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值 3.0/6.0）；
 * - **lagerstroemiaGeometry〔圆锥序卡语言参照——跨族第二消费者〕**：顶生圆锥序
 *   竖卡（方位轴 = 候选中心确定性散列方位〔零 rng〕、法线水平 n = axis×UP——方案 A
 *   横向重建前提）/ 序长 × 宽/长比双抽样 / 花外缘层径向分层角色映射（posHash +
 *   配比阈值 + q 分层——koelreuteria 零 rng 账目法）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    euonymus 双包络 / pittosporum 双卡分源同法复制第三例）──
 *   ① 骨架/干/枝/簇位生成**不读 preset**——default（常绿深绿宽幅密丛长季卡）与
 *      blossom（花季花叶同放混布卡）两卡源逐位同流（同 seed 同骨架：皮组 X/Z
 *      逐位相等——测试锁；**皮面跨卡恒等 2296**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 8（结构计数类：槽间恒等**且卡源间恒等**
 *      ——K 不进卡分源表 = 恒等的结构性保证，schema 封闭），每候选固定消费 **8 次**
 *      （对生方位抖动 φ 1 + 球面抖动 2 + 壳偏置 r̂ 1〔对内共享——对首落值对次无条件
 *      消费后丢弃复用〕+ 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+ 通透 roll
 *      每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费计数）；**对生方位
 *      公式零 rng**（φ_j = ⌊j/2⌋×90° + (j mod 2)×π + 抖动——对生结构是身份信号，
 *      抖动只提供自然不齐；花位派生/裸枝路由/序卡方位轴同为零 rng 确定性函数）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - default = 全存活卡 → **对生叶对列卡**（v∈[0.0,2.97] 叶域，u = 卡内横向
 *        0–1 空间坐标——014.1 修复轮终态族契约〔osmanthus/euonymus/pittosporum
 *        叶卡同契约〕，**禁相位式**）；
 *      - blossom = **花季花叶同放混布**（cerasifera 型 + 常绿成叶同域零键控第三例
 *        ——blossom 成叶与 default 成叶共用叶卡域，无幼叶相）：角色映射 = **末级
 *        枝端挂点位门 + 裸枝径向分层**（零 rng）——①**花序卡资格 = L4 末级枝簇位
 *        满门**（「圆锥花序通常生于具两对叶的幼枝顶」FRPS 直句——L4 = 当年生末级
 *        幼枝层满花；L3 次级簇位恒成叶 = 内层成叶透现侧）→ **圆锥序卡**（v∈
 *        [3.0,5.95] 花序域，u = 逐卡相位——花木族花卡契约，横向空间坐标由 3b
 *        方案 A 位置投影重建）；②裸枝小档仅作用 L4 位且**内浓外稀**（h ≥ 1−bare
 *        配比；内层基准 0.05 × 外层衰减 0.25——**花外缘层语义的承载机制**〔待
 *        裁决位 2，lagerstroemia 同型第二例的倒置实现：径向分层由裸枝内浓外稀
 *        承载 = 冠面外层满花 ↔ 内膛裸枝/成叶透现〕，全冠均值 ≈ 4% 低配比）；
 *        ③其余 → 成叶卡（同 default 域零键控）；
 *      ⇒ 同槽 default/blossom 两卡源 rng 消费次数逐位恒等（测试锁——六组合真流
 *      包裹闭包实测）；跨槽/跨 seed 随保留簇数浮动（通透 roll 计数 = 候选数——
 *      家族机制）。
 *
 * ── 卡语言（euonymus 对列卡同语言第二成员 + lagerstroemia 圆锥序卡跨族第二消费）──
 *   对生叶对列卡（default 主卡 / blossom 成叶卡同域）：**大叶对列卡**——卡宽
 *   0.09–0.16（profile leafWidth 域——真叶宽 (3–)4–9cm〔awabuki 生产锚〕× ≈2 家族
 *   单叶映射系数，族内最大卡）× 长宽比 1.6–2.4（椭圆-矩圆主形配对推断带）；簇内
 *   K8 = 4 decussate 对生对（对内两卡正对 180°、相邻对交互 90° + 微抖动 ±0.20 rad
 *   ——「Leaves always opposite」FOC 种级强句的簇内方位落地，euonymus 同语言零改写
 *   ；跨科先例链第六例 Celastraceae → Oleaceae → Adoxaceae/Viburnaceae）；簇平面
 *   ⊥ 挂点枝切向（整枝均匀着生的挂点侧——clustersL3/L4 每枝 4 位自 clusterInner
 *   Start 0.26/0.22 内布点，vs pittosporum 聚顶两位——「not clustered at apices
 *   of branchlets」FOC 整枝均匀句的几何侧）；卡尖辐射外向 + 平展上举 0.11（革质
 *   大叶平展层叠——euonymus 取向常量直承）。
 *   圆锥序卡（blossom 花序卡——冻结接口 1）：1 卡 = 1 个顶生圆锥花序（「圆锥花序
 *   顶生或生于侧生短枝上，宽尖塔形」FRPS＝「paniculate, pyramidal, terminal」FOC
 *   双源）；**竖直四边形 2 tri、方位轴 = 候选中心确定性散列方位〔零 rng——
 *   lagerstroemia 团簇卡先例结构复制位〕、法线水平 n = axis×UP（方案 A 位置投影
 *   重建的几何前提——3b import FLOWER_CARD_W_MID 做 SDF 尺度归一，不硬编码）**；
 *   序长域 0.09–0.15（真序 awabuki 档 9–15cm 近 1:1 映射——花序已是质量单元，
 *   lagerstroemia 7–20cm→0.10–0.19 / pittosporum 5–7.6cm→0.05–0.076 同口径）×
 *   宽/长比域 0.68–0.88（**宽尖塔锥形比**——真序径 8–13cm × 长 9–15cm 配对带
 *   [0.53, 1.44] 的工程收档：宽塔读向 vs 紫薇窄塔 0.55–0.70 上移一档，>0.95 圆顶
 *   端不采〔P2 flat-dome 张力记档——pyramidal 文字四源承重〕）；根边过候选中心
 *   自枝梢向上伸序长（序自枝梢竖立读向——序轴竖直-微垂归 3b SDF）。
 *
 * ── uv 契约（冻结接口 2/3——族内三域卡组规范**第二→第三数据点**：域阈值 3.0 /
 *    6.0 承 pittosporum 终态；两卡种 u 语义分域承载——014.1 修复轮三教训①嵌入）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根 0.0 → 卡尖 2.97，<3.0 守卫）：u = **卡内横向
 *     0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1，根边与尖边同映射——材质叶 SDF 的
 *     横向包络 |u−0.5| 直接消费零重建；**u 不当逐卡相位用**）；逐卡相位/变奏宿主 =
 *     aLeafRand；
 *   - **花序域 v ∈ [3.0, 5.95]**（卡根 3.0 → 卡尖 5.95，<6.0 守卫）：u = **逐卡
 *     相位**（候选 rand，卡内 6 顶点同值——花木族花卡契约〔yedoensis/koe/
 *     lagerstroemia/pittosporum 同契约〕；花簇图案周期性由 3b 折叠承载，横向空间
 *     坐标由位置投影重建〔方案 A——s = dot(position, normalize(cross(UP, 卡法线)))
 *     / FLOWER_CARD_W_MID〕）；**u 不当横向空间坐标用**——族内两卡种 u 语义分域
 *     双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——euonymus/pittosporum
 *     同法）：全网格 v 域身份标记单调可分（v<3 ⇔ 叶卡 / 3≤v<6 ⇔ 花序卡 / v≥6 ⇔
 *     皮），深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控**（当年生枝
 *     绿红 twigColor ↔ 老干灰褐 oldStemColor——FOC 三段谱系两端，3b 消费
 *     VIBURNUM_PRESET_COLOR_ANCHORS.twig/oldStem 单源，几何侧零色值）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6 顶点同值
 *     （组 1 全卡真实值；皮组恒 0）——花序卡 uv.u 与 aLeafRand 同值双消费（相位 +
 *     变奏一源）；aBend 卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同
 *     公式同常数，**blossom 花序卡快颤档的顶点契约实值**〔分档在 3b 材质侧消费，
 *     序轴硬无长梗放大——lagerstroemia 同语义〕；皮组恒 0）；aSeed = 实例级个体
 *     相位（Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——viburnumShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 4 干 → 枝级展开 [4, 8, 16, 32, 64]（childPlan 2/2/2/2 叉——首过渡
 *   干→L1 近地面分枝位 ts 0.16 + 逐级）；
 *   簇位 = L3 32×4 + L4 64×4 = **384**（末两级挂簇——每枝 4 位**整枝均匀**内布点，
 *   vs euonymus 每枝 3 位：大体量枝更长 +1 位展开）；
 *   卡候选 = 384 × K(=8) = **3072**（双卡分源共用；K = 4 对生对——大叶对列卡
 *   负调档：euonymus 小叶 K12 = 6 对 → 本例 2–3 倍大叶每簇对数 6→4）；
 *   皮面 = 基盖 4×6 + 基干管 4×6×6×2 + L1 8×5×4×2 + L2 16×4×3×2 + L3 32×4×2×2
 *          + L4 64×3×2×2 = **2296**（槽间/卡源间恒等——拓扑结构性保证；segs 6 =
 *          3–6m 大体量干加长提档）；
 *   High 总面结构性上限 = 皮 2296 + 卡候选 3072×2 = **8440 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测；实测带见
 *   ../assets/asset_shrub_viburnum.asset 模块头预算锁定账目）。
 *
 * ── LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/
 *    morphSeed/sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在
 *   「发射」阶段降密度/降段数——被省略发射的站点/卡候选照常决策（档间路径逐位
 *   同源；双卡源同理：preset 只进消费后映射）：
 *   - High：全发射（缺省档；皮 2296）；卡组全量烘焙（default 全对列叶卡 ∥ blossom
 *     角色路由混布）；
 *   - Mid：径向 6/5/4/4/3 原段 + 轴向站点隔 1 抽 1（弦近似）+ L4 末梢管不发射
 *     （末梢径亚厘米级〔Ø ≈ 4–7mm〕Mid 观距亚像素；簇位/卡决策照常派生）+ **卡
 *     不掩码（100% 存活卡——带下限倒逼定档**：50% 掩码〔族标准率〕实测 Mid
 *     1782–2800 撞带下限 2500（4 干 × K8 大叶构型候选基数结构性低于 euonymus
 *     修复轮量级）——**euonymus 首版「不掩码」同款先例**，密度上修即回归掩码
 *     记档归主代理；Mid 存活卡 ⊂ High 逐位同位不变量照常成立〔子集 = 全集的
 *     极限情形〕）+ 皮 840（基盖 24 + 基干 144 + L1 160 + L2 256 + L3 256）；
 *     blossom 角色路由对全存活子集照常生效；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的**簇心代表壳卡**（**逐保留簇**〔stride 1〕× 交叉双竖卡
 *     ——半幅 = 簇半径 + 0.20m 余量〔大叶卡自簇心常态伸出 ≈ r̂×簇半径 + 半卡长
 *     0.07–0.19——族内最大卡档余量〕；隔 2 簇抽取实测 732–904 撞 Low 带下限 800
 *     → 全簇壳〔lagerstroemia Low 逐保留簇先例同法〕）；壳卡 v 域随卡语言走
 *     （**default = 叶域 [0.0,2.97] + u 横向空间坐标**——簇心代表卡即「1 卡 =
 *     整簇叶量」语义的远距化 / **blossom = 逐簇混布壳**——簇内存活候选多数角色
 *     〔花序壳 = 花序域 [3.0,5.95] + u 逐卡相位 + 锥形轮廓比 / 叶壳 = 叶域〕，
 *     lagerstroemia 逐簇混布先例同法——覆冠白花远读身份在 Low 延续）+ 皮 328
 *     （基盖 24 + 基干 144 + L1 160）；
 *   预算：High ≤ 20000（结构上限 8440）/ Mid 2500–5000 / Low 800–1600（灌木族
 *   候选带 014.1 终态——实测带报回不自行调带；**Mid 带下限 = Step 2 回传预警疑点
 *   位**，掩码率按实测落带定档记模块头 lodPlanFor）。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——对生方位公式/角色映射/裸枝路由/序卡方位轴/壳卡
 *   身份为零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll
 *   每候选无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略
 *   消费；双卡同理：preset 只改消费后映射，不改消费次数）。**探针闭包教训
 *   （011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——
 *   消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      viburnumShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值
 *      偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**（材质/深度材质
 *      GLSL 归 3b——几何侧 customDepthMaterial 只透传引用〔资产入口〕）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { VIBURNUM_SLOT0_PROFILE } from './viburnumShapeProfile';
import type { ViburnumCardPresetId } from './viburnumShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡角色路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  对列叶卡/圆锥序卡的尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：同一
 *  u 值域改写） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 对列叶卡根→尖方向（辐射外向 + 平展上举——euonymus 同语言；圆锥序卡不消费此
   *  朝向〔散列方位轴竖卡另有派生〕但照常消费其 rng） */
  leafDir: THREE.Vector3;
  /** 叶卡宽方向（滚转随机） */
  leafSide: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：叶卡 → leafWidth 域 / 圆锥序卡 → 序长域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（叶卡 aspect 域 / 圆锥序卡宽/长比域——两角色都消费此值
   *  〔序卡锥形轮廓逐卡变幅——lagerstroemia 同法〕） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主；花序卡 uv.u 同值双消费） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目；**对内共享节位值**：对次卡
   *  无条件消费后丢弃复用对首卡落值——同节对生语义） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..7：Mid 掩码 j%2<1 位 + 对生对位派生（偶 = 对首 / 奇 = 对次） */
  emitOrdinal: number;
}

/** 叶簇记录（BroadleafClusterRecord 共享契约的灌木消费——canopy 远景代理收割面；
 *  簇位表不读 preset：双卡同骨架同簇位）：挂点 + 簇心（= 挂点位，贴枝语义）+ 簇方向
 *  （挂点枝切向）+ 半径 + **顶位标记**（spread=1 生成位——顶生读向的角色映射加权位，
 *  零 rng） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——「圆锥花序…生于…幼枝顶」顶生花位加权；零 rng 固定派生） */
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
  levelBranches: number[]; // [基干, L1..L4] = [4,8,16,32,64]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面分枝断言面——首过渡 ts 0.16 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface ViburnumGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 对列叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；blossom = 混布成叶
     *  （含裸枝丢弃后）；Low 叶壳卡归账同口径） */
    leafCards: number;
    leafTriangles: number;
    /** 圆锥序卡账目（组 1——v∈[3.0,5.95] 花序域；2 tri/卡；default 恒 0；Low
     *  花序壳卡归账〔blossom 逐簇混布壳——覆冠白花远读身份在 Low 延续〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** blossom 裸枝丢弃数（烘焙名单中划归裸枝不发射的候选——default 恒 0；对账
     *  不变量：default.leafCards = blossom.leafCards + blossom.flowerCards + 本值） */
    bareDropped: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: ViburnumCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1..L4] = [4,8,16,32,64]）+ L1 挂点 Y（近地面分枝断言面） */
    stems: StemRecord[];
    levelBranches: number[];
    levelMeanStartRadius: number[];
    l1AttachYs: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——外密内疏
     *  的结构化证据 + 花外缘层分层的判定基准（两卡源同账——骨架/通透不读 preset） */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目（canopy 收割兼容扁平形态 + **顶位标记 tip**——花位加权面） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——对列 + 圆锥序两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花序卡所属簇索引（对齐花序卡烘焙序——**末级枝端挂点断言**的消费面：花卡
     *  挂 L4 簇位；Low 花序壳卡 = 花壳簇的簇序展开） */
    flowerCardClusters: number[];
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

/** 位置确定性散列（salt 分通道——卡角色/序卡方位轴/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 珊瑚树骨架姿态常量（euonymus 整体复制 + 大体量正调两处——结构常数：槽间恒等） ──

/** 叶卡取向常量（革质对生大叶平展层叠语言——euonymus 同值直承）：平展上举 0.11 +
 *  前倾 0.24 + 弱抖动 0.15 */
const ALT_FORWARD_TILT = 0.24;
const ALT_WOBBLE = 0.15;
const PLANE_LIFT = 0.11;

/** decussate 对生对步进角（π/2 = 90°——对生叶序的交互对生标准式；φ_j = ⌊j/2⌋×90°
 *  + (j mod 2)×180°——对内两卡正对（180°）、相邻对交互 90°；**方位公式零 rng**
 *  （jitter 每候选恰 1 次不变——对生结构是身份信号，抖动只提供自然不齐）；K=8
 *  = 4 对生对（FOC「Leaves always opposite」种级强句——euonymus 同语言第二成员，
 *  跨科先例链第六例 Celastraceae → Oleaceae → Adoxaceae/Viburnaceae） */
const DECUSSATE_PAIR_STEP = Math.PI / 2;
/** 对生对方位抖动 ±0.20 rad（≈±11.5°——对生科征可读优先的小档抖动；euonymus
 *  同值直承） */
const DECUSSATE_JITTER = 0.2;

/** 簇内壳偏置（家族方法常量——shrub 契约无此字段位，几何侧方法常数：r̂ =
 *  mix(1−bias, 1, rng^γ) 的宽域平摊；对内共享节位——对首落值对次复用） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  Erect 挺直后段外拱 + Rounded 宽幅密丛的确定性零 rng 漂移；与 levels.arch 枝级
 *  外拱两段共构灌木丛拱语言〔shrub 契约正交决策记档〕） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——末级外拱下垂偏置的枝级侧） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**探针实测定档 0.74**——pittosporum 1.5m
 *  档探针校准终值直承（体量比例不变量：补偿系数为角度/曲率的纯比例函数，与绝对
 *  体量无关——slot-0 4.5m 档探针复核对锚 ±10% 宽带，越带即回调记档） */
const STEM_RISE_BOOST = 0.74;

/** 干基半径域（**比例——×树高：干径正调**〔裁定 4——3–6m 大体量干径同比放大，
 *  profile slot-0 注「4.5m 档基干径 ≈ 3–7cm」〕：4.5m 档 → 半径 15.3–35.1mm
 *  = Ø 3.1–7.0cm；5.6m 档〔slot-5〕→ Ø 3.8–8.7cm 老株粗干读向；DBH Unknown
 *  ——工程设定，低矮多干灌木细干谱系的大体量正调档；rank 起径乘子另乘） */
const STEM_BASE_R_MIN = 0.0034;
const STEM_BASE_R_SPAN = 0.0044;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——密生小枝的快衰减：枝链叠加的干顶延伸链
 *  是涌现树高的第二贡献项，首档 0.30 压制；工程设定——细枝快衰减是丛生密实读向
 *  的结构成因之一；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.24, 0.5, 0.55, 0.6] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.62, 0.62] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——灌木低值档：干顶延伸链以拱外
 *  为主，上举 0.08 仅补偿游走下垂） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向上举混合域（对生侧枝自簇平面向上展开的分量域——family 同式） */
const CHILD_UP_MIN = 0.2;
const CHILD_UP_SPAN = 0.35;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；密丛遮蔽读向 [6][7] 的带边界工程定档） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——裸带
 *  读向集中干基、裙幅段释放；euonymus 修复轮终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 圆锥序卡语言常量（冻结接口 1 的几何实现位——lagerstroemia 圆锥序卡跨族第二
//    消费者；数值依据 Spec §花账量：awabuki 序 9–15cm × 径 8–13cm 消费主体档）──

/** 圆锥序卡序长域（米）：真序长 9–15cm〔awabuki 消费主体档 FRPS「长9-15厘米」〕
 *  近 1:1 映射——花序已是质量单元（lagerstroemia 7–20→0.10–0.19 / pittosporum
 *  5–7.6→0.05–0.076 同口径：真序域直接进卡域）；下限 0.09 = 盛花满序主视觉口径 */
const PANICLE_LENGTH_MIN = 0.09;
const PANICLE_LENGTH_SPAN = 0.06; // → 0.15（真序上界）
/** 圆锥序卡宽/长比域（**宽尖塔锥形比**）：真序径 8–13cm × 长 9–15cm 配对带
 *  [8/15, 13/9] = [0.53, 1.44] 的工程收档 0.68–0.88——「宽尖塔形」FRPS/「broadly
 *  pyramidal」Bean's 宽塔读向（vs lagerstroemia 窄塔 0.55–0.70 上移一档；>0.95
 *  圆顶端不采——P2 flat-dome 照片张力记档，pyramidal 文字四源承重） */
const PANICLE_RATIO_MIN = 0.68;
const PANICLE_RATIO_SPAN = 0.2; // → 0.88

/**
 * 圆锥序卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 1）：
 * = (序长下×比下 + 序长上×比上) / 2 = (0.09×0.68 + 0.15×0.88)/2 = **0.0966**
 * （派生非双写——单源 = 本文件两域常量）；3b 方案 A 横向重建 s = dot(position,
 * normalize(cross(UP, 卡法线))) / 本值 的归一分母 import 消费
 * （viburnumMaterials 再导出——pittosporum PITTOPORUM_FLOWER_CARD_W_MID 同型
 * DAG：单源在几何，禁双写禁硬编码）。
 */
export const FLOWER_CARD_W_MID =
  (PANICLE_LENGTH_MIN * PANICLE_RATIO_MIN + (PANICLE_LENGTH_MIN + PANICLE_LENGTH_SPAN) * (PANICLE_RATIO_MIN + PANICLE_RATIO_SPAN)) / 2;

/** 卡角色判定盐（posHash 分通道——与序卡方位盐/壳卡身份盐错开） */
const ROLE_SALT = 31.7;
/** 花序卡方位轴判定盐（竖卡水平轴方位——确定性散列，零 rng；lagerstroemia 同值
 *  结构复制位） */
const PANICLE_AXIS_SALT = 7.1;

// ── blossom 卡人口配比（消费后映射键控——任务书待裁决位 2 + 派遣简报先验配比：
//    花序卡 0.60–0.70 / 成叶 0.30–0.40 + 裸枝低配比；零 rng，探针实测落带定档）──

/**
 * blossom 花序卡资格（**L4 末级簇位门 + 满花语义**）：「圆锥花序通常生于具两对叶
 * 的幼枝顶」FRPS 直句 → 花序卡资格 = L4（末级 = 当年生幼枝层）簇位的全部非裸枝
 * 候选（满花——「completely covering the plant」覆冠句 [6] 的高盖度端；L3 次级簇位
 * 恒成叶）。整体配比先验 0.60–0.70 由结构涌现：L4 簇位占簇位 2/3（256/384）× 存活
 * 份额 ≈ 0.64–0.67 全冠均值——探针实测落带记档（3c 像素量化对账后回调归主代理）。
 */
/** 花外缘层径向分层阈值（q = 冠内归一化径向深度 < 此值的内层候选——裸枝带内浓
 *  外稀调制位；零 rng，确定性）：**花外缘层语义的承载机制**（待裁决位 2——
 *  lagerstroemia 同型第二例的倒置实现：花序份额已由 L4 满门承载，径向分层改由
 *  **裸枝内浓外稀**承载——内层 = L4 内膛裸枝/成叶透现 ↔ 外层 = 满花，等效达成
 *  「顶生序 → 冠面外层富集 + 成叶透现」的径向读向） */
const FLOWER_SHELL_Q = 0.45;
/** 裸枝基准配比（内层 q < FLOWER_SHELL_Q 顶层带 h ≥ 1−0.05——花季内膛枝透现的
 *  裸枝小档；lagerstroemia 0.05 同量级低配比）+ 外层衰减因子（外层 bare ≈ 0.0125
 *  ——冠面满花读向）；default 恒 0〔满冠常绿〕；全冠均值 ≈ 4%「裸枝低配比」 */
const BARE_FRACTION_INNER = 0.05;
const BARE_OUTER_FACTOR = 0.25;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第二→第三数据点：阈值 3.0 / 6.0 承
//    pittosporum 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖（叶尖）
 *  2.97（<3.0 守卫——与花序域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶 SDF 卡心居中
 *  消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花序域 uv 常量（三域之二：花序域 v ∈ [3.0, 5.95]）：卡根（序基）3.0 → 卡尖
 *  （序顶）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**（候选
 *  rand 卡内 6 顶点同值——花木族花卡契约；横向空间坐标由 3b 方案 A 位置投影重建
 *  ——与叶卡 u 分立双契约） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;
/** 皮域 uv 常量（三域之三：皮域 v ∈ [6.0, 6.97]）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<3 ⇔ 叶卡 /
 *  3≤v<6 ⇔ 花序卡 / v≥6 ⇔ 皮），**枝龄 v 域门控**（当年生枝绿红 ↔ 老干灰褐的
 *  3b 消费面——归一弧长 = 枝龄代理：干基段 v≈6.0 老干端 / 梢段 v≈6.97 当年生端） */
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
  /** 簇内卡发射掩码（每簇 K=8 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔8 选 4 = 50%〕族标准；候选生成/通透过滤/角色路由/rng 消费
   *  对全候选照常，掩码只在烘焙阶段生效；blossom 角色路由对掩码后子集照常生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表壳卡
   *  （交叉双竖卡——default 叶域 / blossom 逐簇混布〔花序壳/叶壳按簇内存活候选多数
   *  角色——lagerstroemia 先例同法〕） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算带锁定见
 * ../assets/asset_shrub_viburnum.asset 模块头）：
 * - High 皮 2296（拓扑恒等不动：基盖 24 + 基干 288 + L1 320 + L2 384 + L3 512 +
 *   L4 768）；Mid 皮 840 = 基盖 24 + 基干 144 + L1 160 + L2 256 + L3 256（径向
 *   原段 + 站点隔 1 抽 1 + L4 末梢不发射——末梢 Ø ≈ 4–7mm Mid 观距亚像素）；
 *   Low 皮 328 = 基盖 24 + 基干 144 + L1 160（L2–L4 不发射）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——8 选 4 = 50%，族标准 Mid 子集语义）。
 * - Low 卡 = 隔 2 簇抽取的入选簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度
 *   团块读向；壳卡 v 域随卡语言走——blossom 逐簇混布壳）。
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
    // 径向 6/5/4/4/3 原段 + 隔 1 抽 1（曲线弦近似）+ L4 末梢管不发射（末梢 Ø ≈
    // 4–7mm Mid 观距亚像素；簇位/卡决策照常派生）+ **卡不掩码（100% 存活卡——
    // 带下限倒逼定档**：探针实测 50% 掩码〔j%2<1 族标准率〕Mid 总面 1782–2800
    // 撞灌木带下限 2500（存活量级 980–1940 张低于 euonymus 修复轮 3330 一档——
    // 4 干 × K8 大叶构型的候选基数结构性偏低）；**euonymus 首版「不掩码」同款
    // 先例**（同带下限倒逼产物——密度上修即回归掩码记档归主代理）；Mid 存活卡
    // ⊂ High 逐位同位不变量照常成立（子集 = 全集的极限情形）
    return {
      radial: [6, 5, 4, 4, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, true, false],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档 + Low 带下限的面数适配）；
  // L2–L4 不发射（递归照常走完消费 rng/派生簇位与卡候选）；冠层转壳卡模式——
  // **逐保留簇发射（stride 1）**：4 干 384 位构型的保留簇 200–290 量级，隔 2 簇
  // 抽取实测 732–904 撞 Low 带下限 800 → 全簇壳（lagerstroemia Low 逐保留簇先例
  // 同法；实测 1136–1480 ⊂ 800–1600）
  return {
    radial: [6, 5, 4, 4, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 1,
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

/** Low 壳卡半幅余量（米）：对列卡自簇心的常态伸出 ≈ r̂×簇半径 + 半卡长（大叶卡
 *  0.09–0.16 × 长/宽 1.6–2.4 → 半卡长 0.072–0.192——族内最大卡档）——取 0.20 使
 *  壳卡吞并簇半径 + 常态伸出域，极值叶尖仍由 High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.2;
/** Low 每入选簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比（档间剪影语义按卡语言延续）：叶卡语言 = 1/aspect 域中值 0.50
 *  （aspect 域 [1.6, 2.4] 单源——壳卡与烘焙卡比例同源，档间剪影语义一致）；花序卡
 *  语言 = 锥形轮廓比域中值 0.78（blossom 混布壳的花序位——PANICLE_RATIO 域同源） */
const LOW_SHELL_RATIO_LEAF = 1 / ((1.6 + 2.4) / 2);
const LOW_SHELL_RATIO_FLOWER = (PANICLE_RATIO_MIN + (PANICLE_RATIO_MIN + PANICLE_RATIO_SPAN)) / 2;

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——**无树皮微起伏**：皮语言不立号第三例维持〔014.3 裁定
 * 6——多干灌木叶幕密生皮面近距可见度低；瘤状皮孔微起伏 = 3b 可选档可见度不承诺〕）
 * ：沿站点序列逐段发射外向绕制四边形（三角形 (a0,b1,b0)/(a0,a1,b1)——右手系
 * (N,B,T) 下外向）；uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结
 * 接口 2——每管归一：**枝龄 v 域门控**〔twigColor 绿红端 ↔ oldStemColor 灰褐端的
 * 3b 消费面——euonymus/pittosporum 同法逐段复制〕与环向纹带）。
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

// ── 卡发射（组 1——对列叶卡 v∈[0.0,2.97] / 圆锥序卡 v∈[3.0,5.95]；两卡种同
//    emitCard 顶点流，u 语义按卡种分域：叶卡 = 横向 0–1 空间坐标 / 花序卡 = 逐卡相位） ──

/** 6 顶点卡横向空间坐标布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 /
 *  r1/t1 右缘 1，根边与尖边同映射） */
const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口 2——u 语义按
 * 卡种分域）：**对列叶卡 u = 卡内横向空间坐标 [0,1]**（SDF 卡心居中消费——014.1
 * 修复轮终态族契约）/ **圆锥序卡 u = 逐卡相位**（候选 rand 卡内 6 顶点同值——花木
 * 族花卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；v = 沿卡长轴根 → 尖（各自
 * v 域）。aLeafRand = cardRand（逐卡相位/变奏宿主——两卡种共用；花序卡 uv.u 同值
 * 双消费）；aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同公式同常数，
 * **blossom 花序卡快颤档的顶点契约实值**〔分档在 3b 材质侧消费〕，皮组恒 0）。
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
 *  语言比例在 Low 壳卡延续：叶壳 0.50 / 花序壳 0.78——域中值同源派生）、高轴 UP ×
 *  半幅；六顶点卡 / uv = **随卡语言域**（叶壳 = 叶域 [0.0,2.97] + u 横向空间坐标
 *  {0,1}——与 High 对列烘焙卡同契约 / 花序壳 = 花序域 [3.0,5.95] + u 逐卡相位——
 *  blossom 覆冠白花远读身份在 Low 延续〔lagerstroemia 逐簇混布壳先例同法〕）/
 *  aLeafRand = 壳卡簇心散列身份 / aBend 契约与 High 卡同构（同公式同常数）；卡面
 *  法线 = w × UP（水平——竖卡双面读向 + 花序壳方案 A 重建前提）。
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
  uPhase: boolean,
  vBase: number,
  vTip: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, uPhase, vBase, vTip, hw);
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–3（L1–L4）；路径 = 起点方向 + 每步游走 + **末级外拱下垂偏置**
 * （levels[].arch 沿 t 增强——丛冠拱垂收缘的姿态，与干级 stemCurve 两段共构灌木
 * 丛拱语言）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 ×
 * LEVEL_END_TAPER；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；末两级
 * （L3/L4）挂簇：**整枝均匀簇位**（每枝 4 位自 inner 起均匀散布——「not clustered
 * at apices」整枝均匀句的挂点侧，vs pittosporum 聚顶两位）簇空间 + K8 对生对候选
 * 〔对内共享节位 r̂〕；通透过滤在收冠后统一执行，内层稀疏由密度场接管。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀（径向降段 + 站点隔 1 抽 1 + 未发射级跳过 emitTube）；簇决策/簇内候选生成
 * 与档位、preset 均无关（发射省略不省略消费）。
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
      // 末级外拱下垂：漂移随 t 增强（Erect 挺直后段外拱 + Rounded 宽幅收缘——确定性零 rng）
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

  // ── 末两级簇位（L3 次级 / L4 末级——**整枝均匀 4 位**：自 inner 起均匀散布，
  //    末位 = 枝端顶位〔花位加权标记〕；生成序枝端簇优先〔倒序〕——簇级抑制先
  //    保证枝端簇位，沿途簇让位）──
  const clusterCount = level === 2 ? profile.clustersL3 : level === 3 ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isL4 = level === 3;
    const inner = isL4 ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isL4 ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——花位加权标记），其余自 inner 起均匀
      // 散布（+抖动）；生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（簇-枝梢生长关系；t 端点自动退化为单侧差分）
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——terminal 加权标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——对生叶对平展摊开的簇平面，族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      /** 对内共享簇内径向位（同节对生语义——对首卡（j 偶）消费 rng 落值、对次卡
       *  （j 奇）**无条件消费后丢弃复用对首值**：每候选恰 8 次不随 j 奇偶变，对生
       *  共享语义不变——osmanthus 冻结接口④消费-丢弃变体直接复制〔euonymus 同法〕 */
      let pairRhat = 1;
      for (let j = 0; j < candidatesPerCluster; j++) {
        // decussate 对生对方位：φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动——对内两卡
        // 正对（相差 180° = 对生成对）、相邻对交互 90°（「Leaves always opposite」FOC
        // 种级强句的几何落地——euonymus 同语言零改写）；jitter 每候选恰 1 次（方位
        // 公式分支不消费——rng 恒等不破）
        const phi =
          Math.floor(j / 2) * DECUSSATE_PAIR_STEP + (j % 2) * Math.PI + jitter(rng, DECUSSATE_JITTER);
        const wobble = randUnit(rng); // 2 次（对生自然不齐的弱球面抖动）
        // 外壳偏置（对内共享）：r̂ = mix(1−shellBias, 1, rng^γ)——对首卡消费落值、对次卡
        // 无条件消费后丢弃复用 1 次
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        if (j % 2 === 0) pairRhat = rhatDraw;
        const rhat = pairRhat;
        // 对生偏移方向：簇平面辐射正对 + 沿枝向前倾（FORWARD_TILT——革质大叶略前倾）
        // + 弱抖动
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
          .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
          .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 卡尖方向：辐射外向 + 平展上举（革质对生大叶平展层叠——PLANE_LIFT）
        const cardDir = offsetDir.clone().add(UP.clone().multiplyScalar(PLANE_LIFT)).normalize();
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = rng() * Math.PI; // 卡面滚转（取向随机——打散规则感）1 次
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；**存 u 值不
        // 落域**——两卡源共用同消费流（对列叶卡/圆锥序卡尺寸域在烘焙阶段按角色键控
        // 映射——widthU → 叶宽/序长、aspectU → 叶长宽比/锥形轮廓比）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位/变奏——花序卡 uv.u 同值双消费）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            leafDir: cardDir,
            leafSide: side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + 对生对位奇偶）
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
        // 延伸枝：延续父向 + 轻微上扬与游走（枝顶续长——多干即骨架无领导位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角 π 对生二列步进展开（「枝干挺直」对生侧枝——phaseStep
        // = π〔profile〕；二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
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
 * 拓扑：**多干基盘丛发射**（4 干自基盘圆域发射 → 直立-斜出混合倾角〔stemLean
 * 5–20°——Dense/Erect「枝干挺直」〕+ 外拱曲率 → 近地面首分枝 ts 0.16 → 逐级 2 叉
 * 至 L4）→ 末两级整枝均匀簇位（384 位）→ K8 对生对候选 → 通透过滤（通道 + natural
 * 密度场〔恒 natural——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**
 * （default 全对列叶卡 ∥ blossom 角色路由混布：花序卡 + 成叶 + 裸枝）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（常绿深绿宽幅密丛长季身份卡
 * ——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildViburnumGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = VIBURNUM_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: ViburnumCardPresetId = 'default',
): ViburnumGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 4.5 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值〔锚同步轮无独立锚值〕）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**宽幅首例**（slot-0 1.12 宽端：涌现宽由干姿物理轴 + 大卡径向外伸项共构，本值仅密度场参考系）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（4 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后外拱〔stemLean 域 + stemCurve——「枝干挺直」Erect 读向〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——挺直端）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——「枝干挺直」的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后外拱成宽幅密丛——Rounded [6]；确定性零 rng）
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.16 近地面分枝位 + 1.0 延伸延续枝——
    //    灌木身份轴的工程位：干自低位分枝〔密丛遮蔽读向 [6][7]〕，vs 乔木挂高段语义）──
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
        // 近地面侧枝：π 对生二列步进 + 上举混合（丛内填充）；记账挂点（近地面分枝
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

  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3）
   *  ——密度场与**花外缘层角色分层**共用的判定基准 */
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
   *  阈值向 1 抬升；密丛遮蔽读向 [6][7]。消费后映射——不破 rng 恒等） */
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——8 选 4；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  /**
   * blossom 卡角色判定（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   * ①**花序卡资格 = L4 末级簇位**（「圆锥花序通常生于具两对叶的幼枝顶」FRPS——
   * L4 = 当年生末级幼枝层；L3 次级簇位恒成叶——「成叶透现」的内层侧）；②裸枝小档
   * 仅作用于 L4 位且**内浓外稀**（h ≥ 1−bare 配比，bare = 内层基准 BARE_FRACTION_
   * INNER × 外层衰减 BARE_OUTER_FACTOR——花季内膛枝透现 + 冠面外层满花的径向分层
   * 读向）；③其余 → 花序卡（L4 满花）/ 成叶卡（L3——与 default 同域零键控，常绿
   * 成叶同放无幼叶相）。default 恒全叶（裸枝配比 0 结构性保证）。
   */
  const roleOf = (
    card: CardCandidate,
    q: number,
  ): 'flower' | 'leaf' | 'bare' => {
    const cluster = ctx.clusters[card.clusterIndex]!;
    if (cluster.level !== 3) return 'leaf'; // L4 末级簇位资格门（顶生幼枝语义；L3 = 成叶透现）
    const h = posHash(card.center.x, card.center.y, card.center.z, ROLE_SALT);
    const bare = q < FLOWER_SHELL_Q ? BARE_FRACTION_INNER : BARE_FRACTION_INNER * BARE_OUTER_FACTOR;
    return h >= 1 - bare ? 'bare' : 'flower';
  };

  // ── 逐簇存活角色计数（Low 逐簇混布壳的多数角色判定源——lagerstroemia 先例同法，
  //    档间/卡间同源：掩码前全存活集口径）──
  const clusterFlowerSurv = new Array(ctx.clusters.length).fill(0);
  const clusterLeafSurv = new Array(ctx.clusters.length).fill(0);
  if (preset === 'blossom') {
    for (const card of survivors) {
      const role = roleOf(card, qOf(card.center));
      if (role === 'flower') clusterFlowerSurv[card.clusterIndex]!++;
      else if (role === 'leaf') clusterLeafSurv[card.clusterIndex]!++;
    }
  }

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
  let bareDropped = 0;
  const flowerCardClusters: number[] = [];
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride 簇交叉双竖卡（宽轴 = 簇切向水平投影 / 其水平垂直
    //    ——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，半幅吞并簇
    //    半径 + 常态伸出域（LOW_SHELL_MARGIN 0.20——族内最大卡档）；比例与 v 域随
    //    卡语言走：default = 叶域 0.50 叶壳 ∥ blossom = 逐簇混布（花壳 0.78 花序域 /
    //    叶壳 0.50 叶域——按簇内存活候选多数角色，覆冠白花远读身份在 Low 延续）──
    for (let ci = 0; ci < ctx.clusters.length; ci += lod.shellStride) {
      const cluster = ctx.clusters[ci]!;
      shellClustersEmitted++;
      const flowerShell = preset === 'blossom' && clusterFlowerSurv[ci]! > clusterLeafSurv[ci]!;
      const ratio = flowerShell ? LOW_SHELL_RATIO_FLOWER : LOW_SHELL_RATIO_LEAF;
      const vBase = flowerShell ? FLOWER_UV_V_BASE : LEAF_UV_V_BASE;
      const vTip = flowerShell ? FLOWER_UV_V_TIP : LEAF_UV_V_TIP;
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
        cluster.center, h, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw,
        flowerShell, vBase, vTip,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, perp, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw,
        flowerShell, vBase, vTip,
      );
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      if (flowerShell) {
        flowerCards += LOW_SHELL_CARDS_PER_CLUSTER;
        flowerCardClusters.push(ci, ci);
      } else {
        leafCards += LOW_SHELL_CARDS_PER_CLUSTER;
      }
    }
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    default = 全对列叶卡 ∥ blossom = 角色路由混布（花序卡 + 成叶卡 + 裸枝丢弃）。
    //    尺寸域键控映射：对列叶卡 = profile leafWidth/leafAspect 域（0.09–0.16 ×
    //    1.6–2.4 大叶对列卡）/ 圆锥序卡 = 序长 0.09–0.15 × 锥形轮廓比 0.68–0.88
    //    （同一 widthU/aspectU 抽样值的两域改写——消费数不变）──
    const isBlossom = preset === 'blossom';
    for (const card of bakedCards) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (isBlossom) {
        const role = roleOf(card, qOf(card.center));
        if (role === 'bare') {
          bareDropped++; // 裸枝丢弃（不发射——花季内膛枝透现小档；对账不变量消费面）
          continue;
        }
        if (role === 'flower') {
          // ── 圆锥序卡（v∈[3.0,5.95] 花序域——**竖卡**：方位轴 = 候选中心确定性散列
          //    方位〔零 rng〕、法线水平 n = axis×UP〔方案 A 位置投影重建前提——3b
          //    import FLOWER_CARD_W_MID 归一〕；序长 0.09–0.15 × 锥形轮廓比 0.68–0.88
          //    尺寸域消费后映射；根边过候选中心自枝梢向上伸序长——序自枝梢竖立读向
          //    ；u = 逐卡相位）──
          const panicleLen = PANICLE_LENGTH_MIN + card.widthU * PANICLE_LENGTH_SPAN;
          const ratio = PANICLE_RATIO_MIN + card.aspectU * PANICLE_RATIO_SPAN;
          const width = panicleLen * ratio; // 宽尖塔锥形轮廓（broadly pyramidal）
          const az = posHash(card.center.x, card.center.y, card.center.z, PANICLE_AXIS_SALT) * Math.PI * 2;
          const axis = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
          const n = axis.clone().cross(UP).normalize(); // 水平法线——竖卡双面读向 + 方案 A 前提
          const halfW = width / 2;
          const r0 = card.center.clone().addScaledVector(axis, -halfW);
          const r1 = card.center.clone().addScaledVector(axis, halfW);
          const t1 = r1.clone().addScaledVector(UP, panicleLen);
          const t0 = r0.clone().addScaledVector(UP, panicleLen);
          emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
          flowerCards++;
          clusterLeaves[card.clusterIndex]!++;
          cardRhat.push(card.rhat);
          flowerCardClusters.push(card.clusterIndex);
          continue;
        }
      }
      // ── 对列叶卡（v∈[0.0,2.97] 叶域——decussate 对生对取向 + 平展 + 滚转；卡宽
      //    0.09–0.16 × 长/宽 1.6–2.4 = profile 契约域消费后映射；blossom 成叶与
      //    default 成叶同域同取向〔常绿成叶同域零键控——无幼叶相〕；u = 卡内横向
      //    0–1 空间坐标）──
      const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
      const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
      const half = width / 2;
      const r0 = card.center.clone().addScaledVector(card.leafSide, -half);
      const r1 = card.center.clone().addScaledVector(card.leafSide, half);
      const t0 = r0.clone().addScaledVector(card.leafDir, height);
      const t1 = r1.clone().addScaledVector(card.leafDir, height);
      const n = card.leafSide.clone().cross(card.leafDir).normalize();
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
      leafCards++;
      clusterLeaves[card.clusterIndex]!++;
      cardRhat.push(card.rhat);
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_viburnum 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      flowerCards,
      flowerTriangles: flowerCards * 2,
      bareDropped,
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
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（2296 恒等）、组 1 = 卡组（三角 = (对列叶卡 +
  // 圆锥序卡) 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
