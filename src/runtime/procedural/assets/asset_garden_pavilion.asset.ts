/**
 * runtime/procedural/assets/asset_garden_pavilion.asset —— 程序化建筑件资产：亭·
 * 四角攒尖（T028.4 建筑件域第四成员——园林建筑标志形制 + 屋顶语言首证 +
 * 构件契约第四消费者）。
 *
 * 职责：单檐四柱方亭（四角攒尖经典形制主锚——Spec @1.0 §3 主形制）的纯代码
 *      几何与参数化底材——四角柱列 + 柱顶双道额枋环 + 檐檩环 + 四坡**凹曲
 *      攒尖屋面**（檐缓顶陡 + 翼角起翘「冲三翘四」）+ 檐口椽头带 + 角梁 +
 *      柱间坐凳楣子 + 方座收分锥宝顶；原点 = 底面中心（y=0 是贴地面——柱脚
 *      直接贴地就位，minY=0 不悬浮；**无台基**〔Spec #21 无台基优先——设台基
 *      ≤0.3m + 踏步/坡道为变体轴记档不建模〕）。中距身份面 = 攒尖轮廓 +
 *      凹曲屋面 + 翼角起翘 + 宝顶收束点四要素剪影可辨（Spec §9——屋面曲线
 *      为第一身份面，远中距不退化为直坡）。
 * 形制（Spec §3 主锚 + §1 识别四要件）：正方形柱网 4 角柱（点式中心对称——
 *      vs 廊线式延展为域内差分判据②）+ 实体攒尖屋面（vs 廊架通透格栅顶——
 *      差分判据①）+ 4 垂脊汇于宝顶（#23）+ 开敞柱列四面临空游憩语义（vs
 *      岗亭封闭值守——差分判据④已裁不重裁）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      面阔 3.0（#6 四角亭主带 2.5–4 的 3m 见方产品最常见档 + §摘要 4 主消费
 *      带 3–4 下限）；柱高 = 面阔 ×8/10 = 2.40（#3 比例双锚直合——柱顶即
 *      通行净高位）；柱径 = 柱高 ×1/10 = 0.24（#4 直陈——取舍记档：#28 产品
 *      带 [0.15,0.3] Verified 含 0.24 ✓，#7 防腐木规格谱上沿 0.2 被比例锚
 *      超出 4cm——形制核心比例锚〔错比例即失真〕优先于标准件规格谱，同廊架
 *      「规格谱 + 工程直陈优先」裁量序的反向用例，偏差记档）；亭下净高 2.40
 *      （#2 构筑物 ≥2.2 下限 + §摘要 2 设计带 2.4–3.0 下沿——柱高 0.8×面阔
 *      联动自洽：最低头顶构件 = 额枋底 = 柱顶）；出檐：越柱外皮 0.60 = 柱中线
 *      口径 0.72 = 柱高 30%（#18 带内中上位 20–33%）；屋面举高 1.57（檐口
 *      坡度反解——见下「屋顶语言」段）；翼角翘高 0.30 / 出翘 0.24（#12「冲三
 *      翘四」：翘四椽径 ≈ 4×0.08 + [P4] 翘高 ≈ 出挑 20–35%〔0.30/角梁投影
 *      1.26 = 24% ✓〕；冲三椽径 ≈ 3×0.08 沿对角向；角梁投影 = 1.26 = 出檐
 *      1.75× ∈ [P4] 1.5–2×；园区主消费档起翘明显但不极端〔§6——柱高 12.5%
 *      中间带，南方发戗 15–25% 与北方平缓之间〕）；渐变段份额 0.29（#15 带
 *      1/4–1/3 中值）；宝顶高 0.28 = 柱高 11.7% / 宽 0.24 = 面阔 8%（#17 带
 *      内）；坐凳 45 宽 × 45 坐面高（#19 座面高 40–50 中值——廊架同锚跨资产
 *      同域）；额枋（上枋）高 0.24 = 柱径 1.0×（Spec §4 层级 2「截面高 ≈
 *      柱径 0.8–1.3×」[P1] 带内）。
 *      高度链（逐位对应 build 派生变量）：柱 0→2.40 → 下枋 2.40→2.60（资产
 *      私有 0.20）→ 上枋 2.60→2.84（Beam 组 0.24）→ 檐檩心 2.93（Φ0.18 资产
 *      私有）→ 正身檐口 2.75（檩心 − 檐口落差 0.18——椽望坡降读向）→ 攒尖
 *      顶点 4.32（+ 举高 1.57）→ 宝顶顶 4.60（+ 0.28）；总高 4.60，屋顶段
 *      （檐口→宝顶顶）占通高 40.2% ∈ #9 照片比读带 35–45%（通则「约一半」
 *      口径容差带内取值记档）。
 * 屋顶语言（首证承重面——任务书待裁决位 3 裁定 = **连续曲线面**）：证据基础
 *      = 凹曲线为身份承重（「不是直坡」双槽双问一致 §6——曲线缺失即身份失真，
 *      折面近似否决）；实现 = 每坡自建参数网格（N=12 檐向 × M=5 坡向段），
 *      坡向高度轮廓 g(u) = a·u + (1−a)·u²（a=0.72 檐口切线份额，资产私有）
 *      ——檐口坡 27.0° ∈ #10 带 25–30°（瓦顶主档）且五段弦坡角严格递增
 *      28.8°→40.9°（檐缓顶陡 = 清式举架「步架向内处减，举架向上盛增」凹曲
 *      语义的工程近似，檐五举→脊八五举带）；翼角 = 檐口边界自正身向角端双
 *      向渐变（出翘外伸 + 翘高抬升同用 C¹ 连续凹弧 (1−cos)/2——檐口连续光滑
 *      凹弧无突变 [P4 双问]，角部椽头自动放射读向 #9）；垂脊 = 四坡面交线
 *      （四面网格对称账目承证，非独立构件）+ 角梁对角斜挑承翘（上端入转角
 *      桁交点 #24「敲交」、断面 0.20 ≈ 椽高 2.7× ∈ #13 3×/[P4] 2.5–4× 带）；
 *      宝顶 = 方座 + 收分锥 + 顶珠（#16 谱方座收分锥/葫芦串珠主档的简化
 *      合成——串珠多节为变体轴记档）。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；Step 2 裁定终态〔任务书
 *      待裁决位 5〕——瓦面新键 tile-course〔grain-fine 零方向槽不能承载瓦垄
 *      读向 + rock-grain 噪声破碎侵蚀槽不可数 ⇒ 分基面新键，角部放射由面片
 *      局部走向承载〕+ 木构 timber-planed 直复用〔028.1 廊架先例〕+ 宝顶
 *      grain-fine 直复用〔陶质微颗粒，与瓦面原 Step 1 基线同键异底材设计解体
 *      ——瓦面换键后宝顶独持 grain-fine，跨资产与配电柜百叶/基座共享 program〕；
 *      uv 帧域：屋面自建 uv = u 沿檐口 0–1 / v 檐口→顶点 0–1——瓦垄 = u 向
 *      构造周期条纹〔fract(u×26) ≈ 0.18m 垄距工程定档；角部放射由面片局部
 *      走向自然承载〕；木构 = Box/Cylinder 默认展开〔timber-planed 物体法线
 *      面族分闸消费先例〕）：
 *      0 瓦面组（四坡攒尖屋面网格 ×4 面——432 tri）
 *                          —— 青灰陶瓦：底材 <色卡>/0/0.85 + tile-course 注入
 *                          （#25 灰青无釉哑光粗糙陶土质感 [P4 双问] + #9 瓦垄
 *                          顺坡向平行/角部放射第一身份面读向）+
 *                          DoubleSide（檐下仰视望板底面读向——parasol 伞面
 *                          同型）；**preset 消费面（唯一随卡变组；跨卡共享
 *                          program）**
 *      1 木构组（柱 ×4 + 下枋 ×4 + 上枋 ×4 + 檐檩 ×4 + 角梁 ×4 + 坐凳板 ×4
 *                          + 凳下枋 ×4 + 檐口椽头 ×40 —— 68 部件预合并单组
 *                          896 tri）—— 碳化木深棕褐：底材 #684630/0/0.55 +
 *                          timber-planed 注入（§5 木主域深棕红棕 Verified
 *                          〔P2 栗皮/Q1 深棕褐——与廊架红棕域跨资产同域互证〕；
 *                          跨卡恒定——「瓦变木不变」待裁决位 6 推位）
 *      2 宝顶组（方座 + 收分锥 + 顶珠 —— 3 部件 108 tri）
 *                          —— 深陶灰收束：底材 #4a4f55/0/0.8 + grain-fine
 *                          注入（无釉陶质微颗粒——0.28m 小件各向同性安全，与
 *                          配电柜百叶/基座跨资产共享 program；中距顶点收束
 *                          读向；跨卡恒定）
 *      三段合并记档：72 部件按材质面预合并 = 3 groups 静态合批档（028.1
 *      两段合并同型——大体量件 draw call 纪律）。
 * 色卡消费（D44 #7 Verified 才建卡——单卡首例）：瓦色主卡 = 青灰/灰青域无釉
 *      哑光（#25 Verified 双问 + [Q4] 快筛互证）→ default 青灰 #667079（色相
 *      域 Verified、RGB 无锚工程定档——配电柜警示黄同型记档）；琉璃绿黄组合
 *      候选**不建卡**（#26 组合存在性 Verified 但具体色值 Inferred——D44 #7
 *      纪律，留证据升级后增卡）；树脂深灰黑（[Q4] 快筛）/绿灰（[Q2] 快筛）
 *      同理不建。build 消费 params.preset，未知卡宽容回退默认卡（读侧
 *      resolveDeclaredPreset 已兜底一层，build 防御面只认本资产单卡，缺省
 *      路径逐位一致）；只改瓦面组（0 层）底材 color，木构/宝顶两层与分层划分
 *      不变——D44 #1「冠变干不变」建筑件第四例（**瓦变木不变**）；几何不随
 *      卡变（presetSplitsGeometry 不声明——D44 #3 跨卡共享几何自动生效）。
 * 构件契约消费（第四消费者——pergolaShapeProfile 组交集 + 字段级部分消费，
 *      对账记档见该文件头注第四消费者节）：Frame 全四（bays=1 点式单跨正方
 *      柱网 + 通行净高语义回归——四例谱位链第四数据点）+ Column 全双（柱径
 *      = 柱高 1/10 首例比例锚定档消费）+ Beam 全三（语义位移：额枋环箍柱顶，
 *      cantilever=0 环箍连续）+ Bench 全三（坐凳楣子——廊架同组第二消费者）
 *      + Roofline 字段级 eaveOverhang（檐口出挑同构直读）+ PyramidRoof/Finial
 *      两新组 7 字段（攒尖曲面位 + 宝顶收束位——屋顶语言首例承载组）；不消费
 *      九组记档（Purlin 檩环箍单道语义正交 / Louver 实体屋面域界差分① /
 *      Fastener 榫卯 / Enclosure·Glazing·Door 开敞无围护 / Body·LouverBand·
 *      Signage 非设备壳体）。
 * 域界定档核对（任务书待裁决位 4——不重裁仅对照三线判据记档，判据 = 028.1
 *      定档档锚）：①体量档：人可入驻游憩语义成立（净高 2.40 ∈ 设计带 2.4–3.0
 *      + 四面临空柱列——与岗亭值守谱位同档不同语义：开敞入驻 vs 封闭值守）；
 *      ②构件复杂度：多构件组合（柱/枋/檩/梁/椽/凳 68 木构部件 + 屋面网格）+
 *      构件间关系约束（净高/面阔-柱高-柱径比例三锚/出檐带/翼角翘冲渐变带/
 *      宝顶占比——错尺度即失真承重面）；③家族契约层需求：ArchitectureShapeProfile
 *      第四消费者（两组新增）。三线全成立 → architecture 域核对 PASS（候选
 *      文档 §4 已裁——记档归验收 README）。
 * LOD 记档（任务书待裁决位 9 + architecture.md §3 构件阵列降档语义）：缺省
 *      单档（不声明 levels/representations = 单档 'high'，lod-spec §2.2）；
 *      椽头/额枋阵列降档策略 = **合并档语义记档**——未来多档需求出现时椽头带
 *      降为整面檐口带、额枋双环降为单环、屋面网格降段（M 5→3），柱/角梁/宝顶
 *      轮廓件各档保留（构件细节是中近距消费面）；多档派生需求出现 = 复查路由
 *      信号（首版不实装）。
 * 面数账目（实测口径推演 = 屋面 4×108〔12×(4×2+1)〕+ 木构 896〔柱 48 + 下枋
 *      48 + 上枋 48 + 檐檩 4×32 + 角梁 48 + 坐凳 96 + 椽头 40×12〕+ 宝顶
 *      108〔座 12 + 锥 32 + 珠 64〕= **1436 tri** ≤ 1500 域内单体线〔任务书
 *      待裁决位 9——屋面曲线路线未超线〕；3 groups 3 dc）；包围盒 X = Z =
 *      4.832（角梁端头断面出头主导：屋面角端展幅 2×2.39 = 4.78 + 端头出头
 *      ≈0.026/侧——老角梁端头出头读向 [5]；角梁高度轴取世界竖直最大正交投影
 *      → 四角同步、X = Z 配对称逐位相等）/ 高 4.60（宝顶珠顶）；minY = 0
 *      （柱脚贴地——无台基形制，基础埋置按廊架先例记档不建模）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不
 *      进 build（**scaleJitter 0 显式**——攒尖对称/比例三锚是形制定型谱身份
 *      承重面，域内 sedan/pergola/booth/cabinet 同型先例）；seed 参数不消费
 *      （静态直构零 rng）；单槽形态族（无形态变体）——seed 形变不跨四角↔六角
 *      /八角/圆攒尖端点、不跨攒尖↔平坡/双坡端点、不跨单檐↔重檐端点、不跨瓦
 *      主材质端点（Spec §8 护栏记档）；seed/preset 参数化构建路径声明闸门与
 *      批 A 锥同语义（shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到
 *      preset，色卡静默失效）。
 * 裁量记档（构件谱视觉存在性档 Spec §4——近距档/变体轴记档不建模）：挂落
 *      （回纹透空挂落 [P2] 近景装饰件）/ 瓦当·滴水·连檐·瓦垄几何（檐口断面
 *      分层 [P4] 与瓦垄排布 #9 为近距档——瓦垄归 Step 2 材质面 uv 帧候选；
 *      椽头带为椽望层简化承载）/ 内部构架（雷公柱/由戗 #24 外轮廓不可见）/
 *      台基与踏步坡道（#21 无台基优先 + 变体轴）/ 桌几（GB 座椅联动语义记档
 *      [1]）/ 护栏（#22 现代亭平台档）/ 美人靠（坐憩件变体轴 [P3]——坐凳楣子
 *      主锚 [P1]）/ 椽距简化（实态 ~0.18 → 0.48 参数均布——近景细节降档，
 *      配电柜百叶倾角简化同型先例）/ 檐椽飞椽两层出挑合一（#29 断面单层读向
 *      ）；变体轴记档：六角/八角/圆攒尖、重檐、琉璃/树脂瓦面、无宝顶平缓
 *      收束、新中式平坡（差分端点 [Q1]）不进默认形。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import type {
  ArchitectureBeamProfile,
  ArchitectureBenchProfile,
  ArchitectureColumnProfile,
  ArchitectureFinialProfile,
  ArchitectureFrameProfile,
  ArchitecturePyramidRoofProfile,
  ArchitectureRooflineProfile,
} from '../architecture/pergolaShapeProfile';
import {
  createFacilityFineGrainMaterial,
  createFacilityPlanedTimberMaterial,
  createFacilityTileCourseMaterial,
} from '../materials/facilityMaterials';

/** 瓦面色卡（preset 私有域——build 只改瓦面组底材 color；swatch 与此同源；单卡
 *  首例——琉璃绿黄/树脂墨黑/绿灰色值 Inferred/快筛不建卡，D44 #7） */
const ROOF_TILE_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0x667079, // 青灰（默认卡）：#25 灰青无釉哑光域 Verified（RGB 工程定档——Spec 无色值锚记档）
};

/** 木构基调（跨卡恒定非卡值——§5 木主域深棕红棕 Verified：P2 栗皮/Q1 深棕褐） */
const WOOD_TONE = 0x684630;
/** 宝顶深陶灰（跨卡恒定——中距顶点收束读向；grain-fine 陶质微颗粒直复用） */
const FINIAL_TONE = 0x4a4f55;

/** 屋面网格分辨率（檐向段 × 坡向段——连续曲线面的分段档；降档策略见模块头） */
const ROOF_GRID_EAVE_SEGMENTS = 12;
const ROOF_GRID_SLOPE_SEGMENTS = 5;
/** 凹曲轮廓檐口切线份额 a：g(u)=a·u+(1−a)·u²（g'(0)=a、g'(1)=2−a——檐坡
 *  27.0°/顶坡 42.2°，清式檐五举→脊八五举带的工程近似；曲线形状位资产私有） */
const ROOF_CURVE_SHARE = 0.72;
/** 下枋高/厚（柱顶第二道横枋——资产私有不占 Beam 组位；高 0.83× 柱径 ∈ [P1] 带） */
const ARCHITRAVE_LOWER_HEIGHT = 0.2;
const ARCHITRAVE_LOWER_WIDTH = 0.12;
/** 檐檩（老桁）半径与越转角交点外伸（「敲交的转角桁」#24 读向——资产私有） */
const PURLIN_RADIUS = 0.09;
const PURLIN_CROSS_EXT = 0.18;
/** 檐口低于檩心落差（椽望自檩坡降读向——资产私有） */
const EAVE_DROP_BELOW_PURLIN = 0.18;
/** 角梁断面（高 0.20 ≈ 椽高 2.7× ∈ #13 3×/[P4] 2.5–4× 带——资产私有） */
const HIP_BEAM_HEIGHT = 0.2;
const HIP_BEAM_WIDTH = 0.12;
/** 檐口椽头带（参数均布沿檐——角部自动放射；椽距简化 0.18→~0.48 记档） */
const RAFTER_STUBS_PER_FACE = 10;
const RAFTER_SECTION = 0.075;
const RAFTER_LENGTH = 0.11;
const RAFTER_DROP = 0.055;
/** 坐凳楣子构件（板厚/凳下枋——通长低凳结构读向，资产私有） */
const BENCH_PLANK_THICKNESS = 0.05;
const BENCH_RAIL_HEIGHT = 0.1;
const BENCH_RAIL_WIDTH = 0.1;
const BENCH_RAIL_CENTER_Y = 0.23;
/** 宝顶顶体分解（方座 + 收分锥 + 顶珠——#16 谱主档简化合成，资产私有；高链
 *  0.08 + 0.12 + 珠Φ0.08 = finialHeight 0.28 逐位闭合） */
const FINIAL_BASE_HEIGHT = 0.08;
const FINIAL_CONE_TOP_RADIUS = 0.018;
const FINIAL_CONE_BASE_RADIUS = 0.095;
const FINIAL_ORB_RADIUS = 0.04;

/**
 * 亭形态定档（ArchitectureShapeProfile 草案契约的**第四消费者消费点**——按
 * 组交集 + 字段级部分消费：Frame 全四 + Column 全双 + Beam 全三（额枋环位移）
 * + Bench 全三 + Roofline eaveOverhang + PyramidRoof/Finial 两新组（对账记档
 * 见契约文件头第四消费者节）。契约只定参数位，全部数值依据与本注释为资产
 * 私有；推导链见模块头「尺寸定档」段（Spec @1.0 §2 承重锚 → 字段映射逐值
 * 引注）。
 */
type PavilionProfile = ArchitectureFrameProfile &
  ArchitectureColumnProfile &
  ArchitectureBeamProfile &
  ArchitectureBenchProfile &
  Pick<ArchitectureRooflineProfile, 'eaveOverhang'> &
  ArchitecturePyramidRoofProfile &
  ArchitectureFinialProfile;

export const PAVILION_PROFILE: PavilionProfile = {
  // ── 框架布局（关系约束位：净高/面阔两域承重 + 正方柱网点式差分）──
  bays: 1, // 点式单跨（四柱角位正方柱网——柱列延展退化，vs 廊线式延展差分判据②）
  columnSpacing: 3.0, // 面阔 = 柱中线距（§2 #6 四角亭主带 2.5–4 的 3m 产品最常见档）
  frameDepth: 3.0, // 进深 = 面阔（正方柱网——点式中心对称身份承重）
  clearHeight: 2.4, // 亭下通行净高 = 额枋底 = 柱顶（§摘要 2 设计带 2.4–3.0 下沿 + ≥2.2 下限；柱高 0.8×面阔联动自洽）
  // ── 立柱（柱脚贴地 minY=0 就位语义；角位方柱 [P1]）──
  columnWidth: 0.24, // 柱径 = 柱高 ×1/10（§2 #4 直陈——首例比例锚定档消费；取舍见模块头）
  columnDepth: 0.24, // 方柱正方截面（圆柱/仿古为大尺度变体读向记档）
  // ── 额枋环（Beam 组语义位移：环箍柱顶连续闭合）──
  beamWidth: 0.14, // 上枋厚（枋厚无硬锚工程定档；微收分读向）
  beamHeight: 0.24, // 上枋高 = 柱径 1.0×（Spec §4 层级 2 [P1] 0.8–1.3× 带内取 1.0）
  beamCantilever: 0, // 环箍连续无出挑端（零值消费即消费——廊架主梁出挑语义位移记档）
  // ── 坐憩联动件（坐凳楣子——通长横凳无靠背 [P1] 主锚）──
  hasBench: true, // 柱间常设坐凳（#19 GB 座椅语义 + P1 实证；美人靠为变体轴 [P3]）
  benchWidth: 0.45, // §2 #19 座椅宽锚（廊架同锚跨资产同域直用）
  benchSeatHeight: 0.45, // §2 #19 座面高 40–50 中值（双照片 + 美人靠双问一致）
  // ── 檐口线（Roofline 组字段级消费：平顶檐板出挑 ↔ 攒尖屋面出檐同构直读）──
  eaveOverhang: 0.6, // 出檐越柱外皮（柱中线口径 0.72 = 柱高 30% ∈ §2 #18 带 20–33%）
  // ── 攒尖顶（新组——屋顶曲面语言首例承载位）──
  roofRiseHeight: 1.57, // 屋面举高（檐口坡 27.0° ∈ #10 25–30° 带反解；屋顶占比 40.2% ∈ #9 35–45%）
  cornerLift: 0.3, // 翼角翘高（「冲三翘四」翘四椽径近似 + [P4] 翘高 ≈ 出挑 20–35%：0.30/1.26 = 24%）
  cornerSpread: 0.24, // 翼角出翘（「冲三」三椽径沿对角向；角梁投影 = 出檐 1.75× ∈ [P4] 1.5–2×）
  eaveTransitionRatio: 0.29, // 渐变段占整边檐口长（§2 #15 摔网放射区 1/4–1/3 中值）
  // ── 宝顶收束件（新组——垂脊汇聚点收束位）──
  hasFinial: true, // 方座收分锥 + 顶珠（#16 谱主档；无宝顶平缓收束 [Q2] 为变体端）
  finialHeight: 0.28, // §2 #17 柱高 8–12% 带内（0.28/2.40 = 11.7%）
  finialWidth: 0.24, // §2 #17 面阔 6–10% 带内（0.24/3.0 = 8%）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_garden_pavilion',
  name: '四角亭',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（028.1/2/3 同型）；与 taxonomy.category 正交
  tags: ['建筑', '亭', '四角亭', '攒尖亭', '凉亭', 'pavilion'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放（攒尖四面对称）；scaleJitter 0 显式 = 攒尖对称/比例三锚/净高是形制
  // 定型谱身份承重面不做缩放抖动（域内 sedan/pergola/booth/cabinet 同型先例）；
  // 瓦木色相不漂（青灰瓦/深棕木身份色固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第四消费者（任务书待裁决位 7 倾向既有值——亭语义新值无消费者证据，维持 structure 构筑物聚簇）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '青灰瓦', swatch: '#667079' }, // swatch 与瓦面默认卡底色同源（ROOF_TILE_PRESETS default 行）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 4.6, max: 4.6 }, widthRange: { min: 4.83, max: 4.83 } }, // 细模包围盒实测（高 4.60 宝顶珠顶 / 宽 = X = Z 4.832 角梁端头断面出头主导——屋面角端 4.78 + 出头 ≈0.026/侧）
  triangleCount: 1436, // 实数 = 单档 high（缺省单档；模块头面数账目：瓦面 432 + 木构 896 + 宝顶 108）
};

/** 同面部件预合并（合批档——028.1 廊架同型：同层部件先无 groups 合并，层间再组合） */
function mergeSlotParts(metaId: string, parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const part of parts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  if (!merged) throw new Error(`程序化资产 ${metaId} 部件层内合并不兼容（Box/Cylinder/Sphere 属性集应一致）`);
  return merged;
}

/** 角梁：方截面梁对齐两点间方向——高度轴取世界竖直的最大正交投影（正交基
 *  makeBasis：对绕 Y 90° 旋转等变 → 四角梁截面同步、攒尖四面配对称保持；
 *  端头断面越屋面角端微出头 = 老角梁端头出头读向 [5]） */
function boxBetween(width: number, height: number, from: THREE.Vector3, to: THREE.Vector3): THREE.BufferGeometry {
  const dir = new THREE.Vector3().subVectors(to, from).normalize(); // 长轴
  const up = new THREE.Vector3(0, 1, 0);
  const heightAxis = up.clone().addScaledVector(dir, -up.dot(dir)).normalize(); // 近竖直高向
  const widthAxis = new THREE.Vector3().crossVectors(dir, heightAxis).normalize(); // 水平横向
  const beam = new THREE.BoxGeometry(width, height, from.distanceTo(to)); // 长轴 Z
  beam.applyMatrix4(new THREE.Matrix4().makeBasis(widthAxis, heightAxis, dir));
  beam.translate(from.x, from.y, from.z);
  return beam;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——瓦变木不变，
  // 只改 0 层瓦面底材 color；params.seed 不消费——静态构筑物确定性直构零 rng）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const tileColor = ROOF_TILE_PRESETS[card] ?? ROOF_TILE_PRESETS[DEFAULT_COLOR_PRESET_ID];

  const p = PAVILION_PROFILE;
  // ── 派生链（模块头「高度链/檐口链」段逐位对应）──────────────────
  const faceSpan = p.bays * p.columnSpacing; // 面阔 3.0
  const halfFace = faceSpan / 2; // 1.5 柱中线位
  const columnEdge = halfFace + p.columnWidth / 2; // 1.62 柱外皮
  const eaveLine = columnEdge + p.eaveOverhang; // 2.22 正身檐口线（越外皮口径消费）
  const cornerAxis = eaveLine + p.cornerSpread / Math.SQRT2; // 2.39 角端轴线位（冲沿对角向换算）
  const transitionT0 = 1 - 2 * p.eaveTransitionRatio; // 0.42 渐变段起（t∈[-1,1] 檐向参数）
  const columnTop = p.clearHeight; // 2.40 柱顶 = 通行净高（额枋底）
  const lowerRingTop = columnTop + ARCHITRAVE_LOWER_HEIGHT; // 2.60
  const upperRingTop = lowerRingTop + p.beamHeight; // 2.84
  const purlinCenterY = upperRingTop + PURLIN_RADIUS; // 2.93 檐檩心
  const eaveY = purlinCenterY - EAVE_DROP_BELOW_PURLIN; // 2.75 正身檐口标高
  const apexY = eaveY + p.roofRiseHeight; // 4.32 攒尖顶点

  // 翼角渐变份额（C¹ 连续凹弧 (1−cos)/2——正身/角端两端零斜率，檐口连续无突变）
  const flareShare = (t: number): number => {
    const s = Math.min(Math.max((Math.abs(t) - transitionT0) / (1 - transitionT0), 0), 1);
    return (1 - Math.cos(Math.PI * s)) / 2;
  };
  // 屋面凹曲轮廓（檐缓顶陡：g(0)=0、g(1)=1、切线份额自檐 a 增至顶 2−a）
  const slopeCurve = (u: number): number => ROOF_CURVE_SHARE * u + (1 - ROOF_CURVE_SHARE) * u * u;

  // ── 0 瓦面组（四坡攒尖屋面网格 ×4 面——preset 消费面）────────────
  // 每坡参数网格：t 沿檐（±1 = 角端）× u 坡向（0 檐口 → 1 顶点）；水平位置自
  // 檐口边界点向中心线性收缩、高度按凹曲轮廓自檐口标高升至顶点；顶带 u=1 四面
  // 共点收顶（垂脊 = 四面交线）。
  const N = ROOF_GRID_EAVE_SEGMENTS;
  const M = ROOF_GRID_SLOPE_SEGMENTS;
  const roofPositions: number[] = [];
  const roofUvs: number[] = [];
  const roofIndices: number[] = [];
  for (let f = 0; f < 4; f++) {
    const theta = (f * Math.PI) / 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const base = roofPositions.length / 3;
    for (let i = 0; i <= N; i++) {
      const t = -1 + (2 * i) / N;
      const ex = cornerAxis * t; // 檐向坐标（角端外伸 = 冲）
      const ez = eaveLine + (cornerAxis - eaveLine) * flareShare(t); // 檐口边界线（角部外扩）
      const ey = eaveY + p.cornerLift * flareShare(t); // 檐口标高（角部抬升 = 翘）
      for (let j = 0; j <= M; j++) {
        const u = j / M;
        const w = 1 - u;
        const y = ey + (apexY - ey) * slopeCurve(u);
        const x = ex * w;
        const z = ez * w;
        roofPositions.push(x * cosT + z * sinT, y, -x * sinT + z * cosT); // rotateY 面片归位
        roofUvs.push(i / N, u); // u 沿檐 / v 檐口→顶点（瓦垄候选帧，见分层表）
      }
    }
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = base + i * (M + 1) + j;
        const b = a + (M + 1);
        const c = a + 1;
        const d = b + 1;
        roofIndices.push(a, b, d); // 顶带（j = M−1）c ≈ d 共点退化 → 单三角收顶
        if (j < M - 1) roofIndices.push(a, d, c);
      }
    }
  }
  const roof = new THREE.BufferGeometry();
  roof.setAttribute('position', new THREE.Float32BufferAttribute(roofPositions, 3));
  roof.setAttribute('uv', new THREE.Float32BufferAttribute(roofUvs, 2));
  roof.setIndex(roofIndices);
  roof.computeVertexNormals();

  // ── 1 木构组（柱 + 额枋环 + 檐檩 + 角梁 + 坐凳 + 椽头）──────────
  const woodParts: THREE.BufferGeometry[] = [];

  // 立柱 ×4（柱脚贴地 0 → 柱顶；角位方柱）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const column = new THREE.BoxGeometry(p.columnWidth, p.clearHeight, p.columnDepth);
      column.translate(sx * halfFace, p.clearHeight / 2, sz * halfFace);
      woodParts.push(column);
    }
  }

  // 额枋环 ×2（下枋资产私有 0.20 + 上枋 = Beam 组 0.24；外皮与柱外皮齐平、
  // 转角对缝嵌接——「柱顶多层横枋」[P1][P2] 读向）
  const ringHalfLower = columnEdge - ARCHITRAVE_LOWER_WIDTH / 2;
  const ringHalfUpper = columnEdge - p.beamWidth / 2;
  for (const s of [-1, 1]) {
    const lowerX = new THREE.BoxGeometry(2 * columnEdge, ARCHITRAVE_LOWER_HEIGHT, ARCHITRAVE_LOWER_WIDTH);
    lowerX.translate(0, columnTop + ARCHITRAVE_LOWER_HEIGHT / 2, s * ringHalfLower);
    woodParts.push(lowerX);
    const lowerZ = new THREE.BoxGeometry(ARCHITRAVE_LOWER_WIDTH, ARCHITRAVE_LOWER_HEIGHT, faceSpan);
    lowerZ.translate(s * ringHalfLower, columnTop + ARCHITRAVE_LOWER_HEIGHT / 2, 0);
    woodParts.push(lowerZ);
    const upperX = new THREE.BoxGeometry(2 * columnEdge, p.beamHeight, p.beamWidth);
    upperX.translate(0, lowerRingTop + p.beamHeight / 2, s * ringHalfUpper);
    woodParts.push(upperX);
    const upperZ = new THREE.BoxGeometry(p.beamWidth, p.beamHeight, faceSpan);
    upperZ.translate(s * ringHalfUpper, lowerRingTop + p.beamHeight / 2, 0);
    woodParts.push(upperZ);
  }

  // 檐檩环 ×4（老桁——上下枋顶承椽望；端头越转角交点外伸 = 「敲交的转角桁」#24）
  const purlinLength = faceSpan + 2 * PURLIN_CROSS_EXT;
  for (const s of [-1, 1]) {
    const purlinX = new THREE.CylinderGeometry(PURLIN_RADIUS, PURLIN_RADIUS, purlinLength, 8);
    purlinX.rotateZ(Math.PI / 2); // 轴 → X
    purlinX.translate(0, purlinCenterY, s * halfFace);
    woodParts.push(purlinX);
    const purlinZ = new THREE.CylinderGeometry(PURLIN_RADIUS, PURLIN_RADIUS, purlinLength, 8);
    purlinZ.rotateX(Math.PI / 2); // 轴 → Z
    purlinZ.translate(s * halfFace, purlinCenterY, 0);
    woodParts.push(purlinZ);
  }

  // 角梁 ×4（老角梁对角斜挑：上端入转角桁交点、外端挑出上翘——翼角轮廓承重）
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      woodParts.push(
        boxBetween(
          HIP_BEAM_WIDTH,
          HIP_BEAM_HEIGHT,
          new THREE.Vector3(sx * halfFace, purlinCenterY, sz * halfFace),
          new THREE.Vector3(sx * cornerAxis, eaveY + p.cornerLift, sz * cornerAxis),
        ),
      );
    }
  }

  // 坐凳楣子 ×4 边（坐面板 + 凳下横枋——柱间净跨通长、外缘贴柱内缘）
  if (p.hasBench) {
    const benchSpan = faceSpan - 2 * p.columnWidth; // 柱间净跨
    const plankOffset = halfFace - p.columnWidth / 2 - p.benchWidth / 2; // 坐面板中心位
    const railOffset = halfFace - p.columnWidth / 2 - BENCH_RAIL_WIDTH / 2; // 凳下枋中心位
    for (const s of [-1, 1]) {
      const plankX = new THREE.BoxGeometry(benchSpan, BENCH_PLANK_THICKNESS, p.benchWidth);
      plankX.translate(0, p.benchSeatHeight - BENCH_PLANK_THICKNESS / 2, s * plankOffset);
      woodParts.push(plankX);
      const plankZ = new THREE.BoxGeometry(p.benchWidth, BENCH_PLANK_THICKNESS, benchSpan);
      plankZ.translate(s * plankOffset, p.benchSeatHeight - BENCH_PLANK_THICKNESS / 2, 0);
      woodParts.push(plankZ);
      const railX = new THREE.BoxGeometry(benchSpan, BENCH_RAIL_HEIGHT, BENCH_RAIL_WIDTH);
      railX.translate(0, BENCH_RAIL_CENTER_Y, s * railOffset);
      woodParts.push(railX);
      const railZ = new THREE.BoxGeometry(BENCH_RAIL_WIDTH, BENCH_RAIL_HEIGHT, benchSpan);
      railZ.translate(s * railOffset, BENCH_RAIL_CENTER_Y, 0);
      woodParts.push(railZ);
    }
  }

  // 檐口椽头带 ×4 面（参数均布沿檐、径向外向——角部自动放射 #9；椽距简化记档）
  const stubTilt = Math.atan((ROOF_CURVE_SHARE * p.roofRiseHeight) / eaveLine); // 檐口切线坡角 27°
  for (let f = 0; f < 4; f++) {
    const theta = (f * Math.PI) / 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    for (let k = 0; k < RAFTER_STUBS_PER_FACE; k++) {
      const t = -1 + (2 * k + 1) / RAFTER_STUBS_PER_FACE;
      const ex = cornerAxis * t;
      const ez = eaveLine + (cornerAxis - eaveLine) * flareShare(t);
      const ey = eaveY + p.cornerLift * flareShare(t);
      const wx = ex * cosT + ez * sinT;
      const wz = -ex * sinT + ez * cosT;
      const stub = new THREE.BoxGeometry(RAFTER_LENGTH, RAFTER_SECTION, RAFTER_SECTION);
      stub.rotateZ(-stubTilt); // 外端沿坡向下（椽望坡降）
      stub.rotateY(-Math.atan2(wz, wx)); // 长轴对准径向外向
      stub.translate(wx * 0.985, ey - RAFTER_DROP, wz * 0.985); // 檐口下缘微露（椽头出檐读向）
      woodParts.push(stub);
    }
  }

  // ── 2 宝顶组（方座 + 收分锥 + 顶珠——垂脊汇聚点收束）────────────
  const finialParts: THREE.BufferGeometry[] = [];
  if (p.hasFinial) {
    const coneHeight = p.finialHeight - FINIAL_BASE_HEIGHT - 2 * FINIAL_ORB_RADIUS; // 0.12（高链闭合见模块头）
    const seat = new THREE.BoxGeometry(p.finialWidth, FINIAL_BASE_HEIGHT, p.finialWidth);
    seat.translate(0, apexY + FINIAL_BASE_HEIGHT / 2, 0);
    finialParts.push(seat);
    const cone = new THREE.CylinderGeometry(FINIAL_CONE_TOP_RADIUS, FINIAL_CONE_BASE_RADIUS, coneHeight, 8);
    cone.translate(0, apexY + FINIAL_BASE_HEIGHT + coneHeight / 2, 0);
    finialParts.push(cone);
    const orb = new THREE.SphereGeometry(FINIAL_ORB_RADIUS, 8, 5);
    orb.translate(0, apexY + p.finialHeight - FINIAL_ORB_RADIUS, 0); // 珠顶 = 顶点 + finialHeight
    finialParts.push(orb);
  }

  // 层序组装（同层预合并 → 层间 groups 合并；材质对齐 materialIndex 0–2）
  const woodGroup = mergeSlotParts(meta.id, woodParts);
  const layerGeometries: THREE.BufferGeometry[] = [roof, woodGroup];
  if (finialParts.length > 0) layerGeometries.push(mergeSlotParts(meta.id, finialParts));
  const merged = mergeGeometries(layerGeometries, true); // groups 顺序 = 层序（材质对齐 materialIndex）
  roof.dispose();
  woodGroup.dispose();
  if (layerGeometries.length > 2) layerGeometries[2].dispose(); // 合并拷贝数据，层中间体即弃
  if (!merged) throw new Error(`程序化资产 ${meta.id} 层间合并不兼容（自建网格与 Box/Cylinder/Sphere 属性集应一致）`);

  // 材质接线（Step 2 裁定终态：瓦面 tile-course 新键〔瓦垄 u 向构造周期条纹——
  // grain-fine 零方向槽/rock-grain 噪声破碎皆否决，见 facilityMaterials 配方注释〕
  // + 木构 timber-planed 直复用〔028.1 先例承接〕+ 宝顶 grain-fine 直复用〔陶质
  // 微颗粒——与瓦面同配方异底材的 Step 1 基线设计随瓦面换键解体，宝顶独持〕；
  // 跨卡共享 program）
  const tile = createFacilityTileCourseMaterial({ color: tileColor, metalness: 0, roughness: 0.85 }); // 青灰陶瓦（preset 消费面——唯一随卡变组）
  tile.side = THREE.DoubleSide; // 檐下仰视望板底面（parasol 伞面同型）
  const wood = createFacilityPlanedTimberMaterial({ color: WOOD_TONE, metalness: 0, roughness: 0.55 }); // 碳化木深棕褐（跨卡恒定）
  const finial = createFacilityFineGrainMaterial({ color: FINIAL_TONE, metalness: 0, roughness: 0.8 }); // 宝顶深陶灰（跨卡恒定）
  const materials: THREE.Material[] = [tile, wood];
  if (finialParts.length > 0) materials.push(finial);
  return {
    geometry: merged,
    material: materials, // 0 瓦面组 / 1 木构组 / 2 宝顶组
  };
}
