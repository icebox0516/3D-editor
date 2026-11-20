/**
 * runtime/procedural/assets/asset_guard_booth.asset —— 程序化建筑件资产：岗亭
 * （T028.2，建筑件域第二成员 · ArchitectureShapeProfile 契约草案第二消费者）。
 *
 * 职责：方形值守岗亭（门卫亭/保安亭同义族）的纯代码几何与参数化底材——
 *      底架接地 + 四角柱钢框架 + 下段金属板墙裙 + 上段通长玻璃窗带（含分格
 *      窗棂）+ 端侧玻璃门 + 平顶金属檐口四周出挑；原点 = 底面中心（y=0 是
 *      贴地面，长轴 X = 亭体长边、Z = 进深；GLB 放置 MODEL_BASE_HEIGHT 贴地
 *      语义对齐）。中距身份面 = 「下实上玻」双段立面 + 全围护封闭箱体轮廓 +
 *      出挑檐口线（Spec @1.0 §1 识别四要件——区别于亭/廊架的开敞与伞的单面
 *      遮阳）；有人值守语义首证（窗带-视域对位，§6——不作室内建模，玻璃
 *      半透低配表达：透视见围护板内面 = 空亭暗腔读向，待裁决位 3 的 Step 1
 *      裁量；材质半透新位评估归 Step 2）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      平面 2.0×1.5（#2 双人值守档 1.5×2.0 直用——近方形，长:宽 1.33:1 ∈
 *      方 1:1 ↔ 长 2:1 变体轴带内；面积 3㎡ ∈ 小型 2–8㎡ #1/#14）；
 *      内空净高 2.30（#5 带内 2.2–2.4 中值，≥2.1 站姿下限 #6）；
 *      墙裙高 0.95（#11 窗台离内坪 0.9–1.0 中值——门卫档，非车辆语境 1.1–1.4）；
 *      窗带高 1.05（#10 窗高 1.0–1.1 中值）；
 *      门 0.85×2.0（#9 直陈带 0.8–0.9×2.0 中值——齐平锚：墙裙+窗带 = 0.95+
 *      1.05 = 2.0 = 门高，「窗顶与门顶齐平」#10 跨组一致性约束）；
 *      角柱 0.10×0.10（#15 方管主档 100×100×3mm 直用；槽钢/40 轻档为变体位）；
 *      檐口出挑 0.20（#21 照片聚簇 0.15–0.30 中值，Inferred 补位承重）；
 *      顶部设备空间段 0.16（#20 预留 15–20cm 中值）+ 檐顶组合高 0.25（#19
 *      顶构造三明治 10+4+10mm + 檐口包边量级）；
 *      底架高 0.09（#22 田字格钢龙骨 + 20mm 木板 + 1.5mm 铝板构造层量级）；
 *      总高 2.80 = 0.09+2.30+0.16+0.25（#7 总高带 2.8–3.3 下限 = 双人档
 *      「1.5m*2m*2.8m」厂家直陈总高直合 [1]§11）；
 *      窗棂最大分格宽 1.10（#10 窗宽 1.0–1.2 带内取——长面 1.8 带宽/短面
 *      1.3 带宽均 2 格分格，单格 ≤ 锚宽）；玻璃可视厚 0.012（#17/#18 12mm
 *      钢化/中空档上沿）。
 *      裁量记档：①门位 = +X 端侧短边居中（P2/P3 端侧短边主锚 [P2][P3]，
 *      居中对称读向——门洞两侧 0.175 窄条延续下实上玻分段）；②檐顶两步
 *      线脚（檐口板 0.22 + 内收压顶 0.03——P1/P2 线脚压顶读向，缓单坡/四坡
 *      /弧顶为顶形变体轴不建模 §3）；③围护面可视厚 0.04 ≠ 物理板厚 0.8–
 *      2.0mm（#17 物理值在消费距不可见，工程可视定档）；④窗棂/门梃/窗台
 *      压条截面 = 0.05 棚宽统一（框料同档工程定档，无硬锚）；⑤玻璃单元边
 *      5mm 内 recess（框内嵌玻璃实态 + 避共面闪烁）；⑥联动件记档不建模
 *      （警灯/标识带/LED 屏/空调外机/工作台/储物柜——§4 层级 5 + 任务书
 *      「联动记档不建模」；道闸并置/伸缩门同记档 §8）；⑦坐姿眼高 0.74–0.79
 *      （#24）在墙裙段（窗台 0.95 下方）——「坐姿平视穿窗下沿上方」仰视
 *      读向 §6，站姿眼高带 1.454–1.568（#23 GB 10000 P50 女/男）整带落窗
 *      洞带 [0.95, 2.0] 内为承重断言面。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；Step 1 基线接线——
 *      谱系复用优先〔paint-matte-fade / metal-brush-pole / cast-iron 三既有
 *      键〕+ 玻璃半透为域内首例新位（plain 标准半透材质占位，新配方键评估
 *      归 Step 2 待裁决位 8）；uv 域 = Box 默认每面 0–1，配方按面帧语义读向
 *      由 Step 2 复核）：
 *      0 围护裙板组（长面裙板 ×2 + 背短面裙板 ×1 + 门面窄条 ×2 —— 同面部件
 *                          预合并单组，5 部件共享 1 draw call）
 *                          —— 镀锌板喷漆面：底材 <色卡A>/0.05/0.42 +
 *                          paint-matte-fade 注入（Spec §5 金属板围护——氟碳/
 *                          烤漆/汽车漆做法域）
 *                          ——**preset 消费面 A（下段基调）**
 *      1 上楣+檐顶板组（上楣封头板 ×4 + 檐口板 + 压顶线脚 —— 6 部件单组）
 *                          —— 同上配方异底材（共享 program）
 *                          ——**preset 消费面 B（上段基调——警务卡上白下蓝
 *                          双段卡值的承载位）**
 *      2 框架金属组（四角柱 + 窗棂 ×3 + 窗台压条 ×3 + 门梃 ×2 + 门横杆
 *                          —— 13 部件单组）
 *                          —— 氟碳漆方管框架：底材 #878d93/0.85/0.4 +
 *                          metal-brush-pole 注入（Spec §5 钢框架主调；跨卡恒定）
 *      3 玻璃组（窗面玻璃 ×3 + 门面窄条 ×2 + 门扇玻璃 —— 6 部件单组）
 *                          —— 白玻璃半透：#a9c3ce/0.05/0.06 +
 *                          transparent opacity 0.35（Spec §5 推拉窗 5mm 白
 *                          玻/中空/12mm 钢化做法域；跨卡恒定；Step 2 新位
 *                          评估承重面）
 *      4 底架组（田字格底架台基 ×1）—— 深色钢台基：#3a3f44/0.7/0.6 +
 *                          cast-iron 注入（接地构造层；跨卡恒定）
 * 五段合并记档：31 部件按材质面预合并（mergeGeometries(useGroups=false) 后
 *      按材质面再组）= 5 groups 静态合批档（大体量件 draw call 纪律，028.1
 *      两段合并同构）。
 * 色卡消费（任务书待裁决位 7——presets 首版 = Spec §5 Verified 双卡；深灰/
 *      棕白/白+檐带字 Inferred 候选不建卡〔D44 #7〕）：build 消费 params.preset，
 *      未知卡 id 宽容回退 default（读侧 resolveDeclaredPreset 已兜底一层，
 *      build 防御面只认本资产两卡，缺省路径逐位一致）；只改围护板基调两组
 *      （0 组裙板底色 + 1 组上楣/檐顶底色——双段可各自定色，警务卡「上白
 *      下蓝」双段卡值承载），框架/玻璃/底架与分层划分不变——D44 #1「冠变
 *      干不变」建筑件第二例（**板变框玻不变**）。卡值私有域（hex 落 Spec §5
 *      色卡证据节 Verified 级）：
 *      default 门卫银白 —— 不锈钢沙光板本色银灰（[5] 0.8mm 沙光板 + [P1]
 *                          [P3] 判读一致；双段同色 #c9ced4）
 *      police  警务蓝白 —— 警察蓝标准配色 + 上白下蓝（[10 快照][16][P4 快筛]
 *                          三载体；下段裙板 #2b4a75 / 上段楣顶 #e8eaec）
 *      swatch = 下段裙板主调（默认卡银白 / 警务卡警察蓝）。
 * 域界定档核对（任务书待裁决位 4——不重裁仅按三线判据对照记档，判据 =
 *      028.1 廊架定档档锚）：①体量档：人可入值守语义成立（门 0.85×2.0 可入
 *      + 内空净高 2.30 ≥ 2.1 站姿下限——值守人可立，与 026.2 worker 同场
 *      「亭内可立/门可入」横照语义可验证）；②构件复杂度：多构件组合（角柱/
 *      围护板/窗棂/门/檐顶 31 部件）+ 构件间关系约束（净高/窗台-门顶齐平/
 *      窗棂分格/檐口出挑/高度链五域承重）——非单体/段式组合；③家族契约层
 *      需求：ArchitectureShapeProfile 契约草案第二消费者（Frame/Column 组
 *      消费 + 围护四组新增）——三线全成立 → architecture 域核对 PASS（与
 *      候选文档 §4 已裁一致，归验收 README 记档）。
 * LOD 记档（任务书待裁决位 9 + architecture.md §3 构件阵列降档语义）：缺省
 *      单档（不声明 levels/representations = 单档 'high'）；窗棂/围护阵列的
 *      降档策略 = **合并档语义记档**——未来多档需求出现时窗棂分格与门面窄
 *      条降档为整面围护板（构件细节是中近距消费面），角柱/檐顶轮廓件各档
 *      保留；多档派生需求出现 = 复查路由信号（首版不实装）。
 * 面数账目（实测口径推演 = 31 Box × 12，工程记录——任务书自裁线 ≤1500）：
 *      372 三角面（裙板组 60 = 5×12 + 楣顶组 72 = 6×12 + 框架组 156 =
 *      13×12 + 玻璃组 72 = 6×12 + 底架组 12；两卡同几何——preset 不换
 *      面数）；包围盒 X 2.40（檐顶含出挑 2.0+2×0.20 主导）/ Z 1.90（1.5+
 *      2×0.20）/ 高 2.80（高度链 0.09+2.30+0.16+0.25）；minY = 0（底架
 *      贴地——就位语义锚：柱脚/底架贴地不悬浮，收费岛台语境 [P3] 联动记档
 *      不建模）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）
 *      不进 build；scaleJitter 0 显式声明 = **净高/门高/窗台人机工程锚是身份
 *      承重面，同亭不做缩放抖动**（028.1 sedan 同型先例）——seed 变体护栏
 *      钳制带记档（Spec §9，首版静态直构无 seed 形变）：净高 ≥2.1｜总高
 *      ≤3.3｜门高 2.0/宽 0.8–0.9｜窗顶 ≤门顶｜窗台 0.9–1.0（车辆语境
 *      1.1–1.4）｜不跨方↔圆平面、金属板↔玻璃幕主围护端点；单槽形态族（无
 *      形态变体，变体 = 色卡）——seed/preset 参数化构建路径声明闸门与批 A
 *      锥同语义（批 A 教训：shapeFamily 缺声明 → 池键无卡段同桶 + build 收
 *      不到 preset）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import type {
  ArchitectureColumnProfile,
  ArchitectureDoorProfile,
  ArchitectureEnclosureProfile,
  ArchitectureFrameProfile,
  ArchitectureGlazingProfile,
  ArchitectureRooflineProfile,
} from '../architecture/pergolaShapeProfile';
import {
  createFacilityCastIronMaterial,
  createFacilityMattePaintMaterial,
  createFacilityPoleMetalMaterial,
} from '../materials/facilityMaterials';

/** 围护下段（墙裙）基调色卡（preset 面 A；swatch 与此同源——警务卡下段警察蓝主调） */
const SKIRT_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xc9ced4, // 门卫银白（默认卡）：[5] 0.8mm 沙光板本色 + [P1][P3] 判读（Spec §5）
  police: 0x2b4a75, // 警务蓝白：警察蓝标准配色（[10 快照][16][P4 快筛] 三载体，Spec §5）
};

/** 围护上段（上楣+檐顶）基调色卡（preset 面 B——警务卡上白段承载位） */
const HEADER_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xc9ced4, // 门卫银白：双段同色
  police: 0xe8eaec, // 警务白：上白下蓝双段（P4 快筛实景，Spec §5）
};

/** 压顶线脚高（檐顶两步线脚的上步——裁量②，模块常量非契约位） */
const CAP_STEP_HEIGHT = 0.03;
/** 窗台压条高（骑缝跨裙板顶与玻璃底——裁量④，模块常量非契约位） */
const SILL_RAIL_HEIGHT = 0.05;

/**
 * 岗亭形态定档（ArchitectureShapeProfile 草案契约的**第二消费者消费点**——
 * 按组交集消费：Frame 全四字段 + Column 双字段 + 围护四组 13 新增字段（对账
 * 见契约文件头第二消费者记档段；廊架特有四组不消费）。契约只定参数位，全部
 * 数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段（Spec @1.0 §2
 * 承重锚 → 字段映射逐值引注）。
 */
export const GUARD_BOOTH_PROFILE: ArchitectureFrameProfile &
  ArchitectureColumnProfile &
  ArchitectureEnclosureProfile &
  ArchitectureGlazingProfile &
  ArchitectureDoorProfile &
  ArchitectureRooflineProfile = {
  // ── 框架布局（关系约束位：跨距/进深/净高三域承重）──
  bays: 1, // 单跨箱体（角柱间单开间——柱列延展位退化，每边角柱 2 根）
  columnSpacing: 2.0, // 亭体长边跨距（§2 #2 双人值守档 1.5×2.0 长边直用）
  frameDepth: 1.5, // 亭体进深（§2 #2 短边；近方比 1.33:1）
  clearHeight: 2.3, // 值守内空净高（§2 #5 带内 2.2–2.4 中值；≥2.1 站姿下限 #6）
  // ── 立柱（四角柱钢框架——柱脚经底架接地）──
  columnWidth: 0.1, // §2 #15 方管主档 100×100×3mm 直用
  columnDepth: 0.1, // 方管正方截面（槽钢/40 轻档为变体位不取）
  // ── 围护箱体分段（下实上玻身份面）──
  baseHeight: 0.09, // 底架高（§2 #22 田字格钢龙骨 + 20mm 木板 + 1.5mm 铝板构造层量级）
  sillHeight: 0.95, // 墙裙高 = 窗台离内坪（§2 #11 门卫档 0.9–1.0 中值；车辆语境 1.1–1.4 不取）
  bandHeight: 1.05, // 通长窗带高（§2 #10 窗高 1.0–1.1 中值）
  panelThickness: 0.04, // 围护面可视厚度（裁量③：物理板厚 0.8–2.0mm #17 消费距不可见）
  // ── 窗棂分格（确定性均分——分格数 = ceil(带宽/mullionMaxSpacing)）──
  mullionWidth: 0.05, // 棂/梃截面（裁量④：框料同档工程定档，无硬锚）
  mullionMaxSpacing: 1.1, // 最大分格宽（§2 #10 窗宽 1.0–1.2 带内取；长面 1.8/背短面 1.3 均 2 格）
  glassThickness: 0.012, // 玻璃可视厚（§2 #17/#18 12mm 钢化/中空档上沿）
  // ── 门位（端侧短边居中——P2/P3 门位主锚，方位为资产级定档不入契约位）──
  hasDoor: true, // 立面开门（门窗齐备 = 识别要件二，开关位即消费点）
  doorWidth: 0.85, // §2 #9 带内 0.8–0.9 中值
  doorHeight: 2.0, // §2 #9 直陈 2m；齐平锚：sillHeight + bandHeight = 2.0（§2 #10）
  // ── 檐顶线（平顶基线——顶形变体轴记档不建模）──
  eaveOverhang: 0.2, // 檐口四周出挑（§2 #21 照片聚簇 0.15–0.30 中值）
  roofSpaceHeight: 0.16, // 顶部构造/设备空间段（§2 #20 预留 15–20cm 中值）
  capHeight: 0.25, // 檐顶组合高（§2 #19 顶构造三明治 + 檐口包边量级；两步线脚裁量②）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_guard_booth',
  name: '岗亭',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（028.1 廊架同栏）；与 taxonomy.category 正交
  tags: ['建筑', '岗亭', '门卫亭', '保安亭', 'guard booth'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放（门向随放置旋转）；scaleJitter 0 显式 = 净高/门高/窗台人机工程锚
  // 身份承重不做缩放抖动（028.1 sedan 同型先例）；色相不漂（警务蓝/银白身份
  // 色固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第二成员（T028.2——structure family 第二消费者，taxonomy=廊架同值：岗亭=全围护箱式构筑物 ∈ 构筑物聚簇；任务书待裁决位 5）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '门卫银白', swatch: '#c9ced4' }, // swatch 与裙板默认卡底色同源（SKIRT_PRESETS default 行）
    { id: 'police', label: '警务蓝白', swatch: '#2b4a75' }, // 下段警察蓝主调（上白段 #e8eaec 见 HEADER_PRESETS）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 2.8, max: 2.8 }, widthRange: { min: 2.4, max: 2.4 } }, // 细模包围盒（高 2.80 / 宽 = max(X 2.40, Z 1.90)——檐顶含出挑主导）
  triangleCount: 372, // 实数 = 单档结构计数（裙板 60 + 楣顶 72 + 框架 156 + 玻璃 72 + 底架 12，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——板变框玻
  // 不变，只改 0 组裙板 + 1 组上楣/檐顶底材 color；params.seed 不消费——
  // 静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const skirtColor = SKIRT_PRESETS[card] ?? SKIRT_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const headerColor = HEADER_PRESETS[card] ?? HEADER_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = GUARD_BOOTH_PROFILE;

  const skirtParts: THREE.BufferGeometry[] = [];
  const headerParts: THREE.BufferGeometry[] = [];
  const frameParts: THREE.BufferGeometry[] = [];
  const glassParts: THREE.BufferGeometry[] = [];
  const baseParts: THREE.BufferGeometry[] = [];

  // ── 高度链（承重锚派生——总高 = 底架 + 内空净高 + 设备空间段 + 檐顶组合）──
  const length = p.bays * p.columnSpacing; // 亭体长边（X 向）
  const depth = p.frameDepth; // 亭体进深（Z 向）
  const halfL = length / 2;
  const halfD = depth / 2;
  const floorY = p.baseHeight; // 内坪 = 底架顶
  const sillY = floorY + p.sillHeight; // 窗台 / 墙裙顶
  const bandTopY = sillY + p.bandHeight; // 窗顶 = 门顶（齐平锚）
  const wallTopY = floorY + p.clearHeight + p.roofSpaceHeight; // 墙结构顶（内空顶 + 设备空间段）
  const faceInnerL = length - 2 * p.columnWidth; // 长面带宽（角柱内净宽）
  const faceInnerD = depth - 2 * p.columnDepth; // 短面带宽
  const panelPlaneL = halfD - p.panelThickness / 2; // 长面围护板中心面 Z
  const panelPlaneD = halfL - p.panelThickness / 2; // 短面围护板中心面 X
  const doorJambZ = p.doorWidth / 2 + p.mullionWidth / 2; // 门梃中心 Z（门洞居中于 +X 短面）
  const doorStripWidth = (faceInnerD - (p.doorWidth + 2 * p.mullionWidth)) / 2; // 门面窄条宽（门梃外至角柱内）

  // ── 0 围护裙板（下段实面——preset 消费面 A）────────────────────
  // 长面 ×2（z = ±）+ 背短面 ×1（x = −）；+X 短面开门 → 裙板中断为窄条 ×2
  for (const side of [-1, 1]) {
    const skirt = new THREE.BoxGeometry(faceInnerL, p.sillHeight, p.panelThickness);
    skirt.translate(0, floorY + p.sillHeight / 2, side * panelPlaneL);
    skirtParts.push(skirt);
  }
  const backSkirt = new THREE.BoxGeometry(p.panelThickness, p.sillHeight, faceInnerD);
  backSkirt.translate(-panelPlaneD, floorY + p.sillHeight / 2, 0);
  skirtParts.push(backSkirt);
  for (const side of [-1, 1]) {
    const strip = new THREE.BoxGeometry(p.panelThickness, p.sillHeight, doorStripWidth);
    strip.translate(
      panelPlaneD,
      floorY + p.sillHeight / 2,
      side * (doorJambZ + p.mullionWidth / 2 + doorStripWidth / 2),
    );
    skirtParts.push(strip);
  }

  // ── 1 上楣封头板 + 檐顶（preset 消费面 B）──────────────────────
  const headerH = wallTopY - bandTopY; // 上楣段高（含设备空间段）
  for (const side of [-1, 1]) {
    const header = new THREE.BoxGeometry(faceInnerL, headerH, p.panelThickness);
    header.translate(0, bandTopY + headerH / 2, side * panelPlaneL);
    headerParts.push(header);
  }
  for (const side of [-1, 1]) {
    // +X 门面上楣通长（门顶以上封头连续——门面窄条上沿用同段收口）
    const header = new THREE.BoxGeometry(p.panelThickness, headerH, faceInnerD);
    header.translate(side * panelPlaneD, bandTopY + headerH / 2, 0);
    headerParts.push(header);
  }
  // 檐顶两步线脚：檐口板（四周出挑）+ 内收压顶（裁量②）
  const capW = length + 2 * p.eaveOverhang;
  const capD = depth + 2 * p.eaveOverhang;
  const fasciaH = p.capHeight - CAP_STEP_HEIGHT;
  const fascia = new THREE.BoxGeometry(capW, fasciaH, capD);
  fascia.translate(0, wallTopY + fasciaH / 2, 0);
  headerParts.push(fascia);
  const capStep = new THREE.BoxGeometry(capW - 0.08, CAP_STEP_HEIGHT, capD - 0.08);
  capStep.translate(0, wallTopY + fasciaH + CAP_STEP_HEIGHT / 2, 0);
  headerParts.push(capStep);

  // ── 2 框架金属（角柱 + 窗棂 + 窗台压条 + 门梃 + 门横杆）─────────
  // 四角柱：内坪至墙结构顶通高，外皮与围护板面齐平
  const postH = wallTopY - floorY;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.BoxGeometry(p.columnWidth, postH, p.columnDepth);
      post.translate(sx * (halfL - p.columnWidth / 2), floorY + postH / 2, sz * (halfD - p.columnDepth / 2));
      frameParts.push(post);
    }
  }
  // 窗带分格面 ×3（长面 ± + 背短面；门面窄条不分格）：均分棂 + 窗台压条（骑缝）
  const glazeFaces: Array<{ axis: 'x' | 'z'; sign: number; width: number; plane: number }> = [
    { axis: 'z', sign: 1, width: faceInnerL, plane: panelPlaneL },
    { axis: 'z', sign: -1, width: faceInnerL, plane: panelPlaneL },
    { axis: 'x', sign: -1, width: faceInnerD, plane: panelPlaneD },
  ];
  const frameDepthMullion = p.panelThickness + 0.02; // 棂/梃深（凸出围护面 1cm——明框读向）
  for (const face of glazeFaces) {
    const units = Math.ceil(face.width / p.mullionMaxSpacing); // 分格数（确定性均分）
    for (let i = 1; i < units; i++) {
      const m = -face.width / 2 + (i * face.width) / units;
      const mullion =
        face.axis === 'z'
          ? new THREE.BoxGeometry(p.mullionWidth, p.bandHeight, frameDepthMullion)
          : new THREE.BoxGeometry(frameDepthMullion, p.bandHeight, p.mullionWidth);
      if (face.axis === 'z') mullion.translate(m, sillY + p.bandHeight / 2, face.sign * face.plane);
      else mullion.translate(face.sign * face.plane, sillY + p.bandHeight / 2, m);
      frameParts.push(mullion);
    }
    // 窗台压条（骑缝裙板顶/玻璃底——下实上玻分界线，身份面强调）
    const rail =
      face.axis === 'z'
        ? new THREE.BoxGeometry(face.width, SILL_RAIL_HEIGHT, frameDepthMullion)
        : new THREE.BoxGeometry(frameDepthMullion, SILL_RAIL_HEIGHT, face.width);
    const railY = sillY - 0.01 + SILL_RAIL_HEIGHT / 2; // 骑缝跨 1.04 接缝（避共面闪烁）
    if (face.axis === 'z') rail.translate(0, railY, face.sign * face.plane);
    else rail.translate(face.sign * face.plane, railY, 0);
    frameParts.push(rail);
  }
  // 门梃 ×2（+X 短面门洞两侧通高——地弹簧玻璃门竖梃）+ 门横杆（推门杆 ≈1m 高）
  for (const side of [-1, 1]) {
    const jamb = new THREE.BoxGeometry(frameDepthMullion, p.doorHeight, p.mullionWidth);
    jamb.translate(panelPlaneD, floorY + p.doorHeight / 2, side * doorJambZ);
    frameParts.push(jamb);
  }
  const doorBar = new THREE.BoxGeometry(0.03, 0.04, p.doorWidth - 0.02);
  doorBar.translate(panelPlaneD - 0.015, floorY + 1.0, 0);
  frameParts.push(doorBar);

  // ── 3 玻璃（窗带 + 门扇 + 门面窄条；框内 5mm recess 避共面）──────
  const glassH = p.bandHeight - 0.01; // 上下端各 recess 5mm
  for (const face of glazeFaces) {
    const pane =
      face.axis === 'z'
        ? new THREE.BoxGeometry(face.width, glassH, p.glassThickness)
        : new THREE.BoxGeometry(p.glassThickness, glassH, face.width);
    if (face.axis === 'z') pane.translate(0, sillY + p.bandHeight / 2, face.sign * (face.plane - 0.02));
    else pane.translate(face.sign * (face.plane - 0.02), sillY + p.bandHeight / 2, 0);
    glassParts.push(pane);
  }
  for (const side of [-1, 1]) {
    const strip = new THREE.BoxGeometry(p.glassThickness, glassH, doorStripWidth - 0.01);
    strip.translate(
      panelPlaneD - 0.02,
      sillY + p.bandHeight / 2,
      side * (doorJambZ + p.mullionWidth / 2 + doorStripWidth / 2),
    );
    glassParts.push(strip);
  }
  // 门扇玻璃（地弹簧玻璃门主扇——梃内 recess 5mm/边，底留 3cm 门槛缝）
  const doorLeafH = p.doorHeight - 0.06;
  const leaf = new THREE.BoxGeometry(p.glassThickness, doorLeafH, p.doorWidth - 0.02);
  leaf.translate(panelPlaneD - 0.01, floorY + doorLeafH / 2 + 0.03, 0);
  glassParts.push(leaf);

  // ── 4 底架（田字格钢龙骨台基——外放 2cm 台基读向）───────────────
  const plinth = new THREE.BoxGeometry(length + 0.04, p.baseHeight, depth + 0.04);
  plinth.translate(0, p.baseHeight / 2, 0);
  baseParts.push(plinth);

  // ── 五段合并（同面部件预合并 → 材质面再组 = 5 groups 静态合批档）──
  const partGroups = [skirtParts, headerParts, frameParts, glassParts, baseParts];
  const mergedGroups = partGroups.map((parts) => mergeGeometries(parts, false));
  for (const parts of partGroups) for (const part of parts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  if (mergedGroups.some((group) => !group)) {
    throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Box 属性集应一致）`);
  }
  const merged = mergeGeometries(mergedGroups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const group of mergedGroups) group?.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质接线（Step 1 基线——Step 2 谱系复核位：围护板喷漆 / 框架金属 / 底架
  // 深色钢三既有键复用 + 玻璃半透 plain 占位〔域内首例新位评估归 Step 2〕；
  // 两卡围护面同配方异底材共享 program）
  const skirt = createFacilityMattePaintMaterial({ color: skirtColor, metalness: 0.05, roughness: 0.42 }); // 镀锌板喷漆（preset 面 A——下段基调）
  const headerCap = createFacilityMattePaintMaterial({ color: headerColor, metalness: 0.05, roughness: 0.42 }); // 同配方异底材（preset 面 B——上段基调，警务卡白段）
  const frame = createFacilityPoleMetalMaterial({ color: 0x878d93, metalness: 0.85, roughness: 0.4 }); // 氟碳漆方管框架（跨卡恒定）
  const glass = new THREE.MeshStandardMaterial({
    color: 0xa9c3ce,
    metalness: 0.05,
    roughness: 0.06,
    transparent: true,
    opacity: 0.35,
  }); // 白玻璃半透（跨卡恒定——空亭暗腔低配表达）
  const base = createFacilityCastIronMaterial({ color: 0x3a3f44, metalness: 0.7, roughness: 0.6 }); // 底架深色钢台基（跨卡恒定）
  return {
    geometry: merged,
    material: [skirt, headerCap, frame, glass, base], // 0 裙板 / 1 上楣+檐顶 / 2 框架 / 3 玻璃 / 4 底架
  };
}
