/**
 * runtime/procedural/assets/asset_pergola_corridor.asset —— 程序化建筑件资产：
 * 花架连廊（T028.5，建筑件域第五成员——廊架构件语言直线复用 + 契约第五消费者）。
 *
 * 职责：长廊型廊架（走廊式花架——透空格架顶 + 双排柱列 + 多开间沿园路长向连续
 *      延展）的纯代码几何与参数化底材——双排柱列 4 开间 + 每柱线横向主梁跨廊宽
 *      + 纵向连系梁三道沿廊贯通（边缘 + 中央——连廊跨间连续性承重构件，Spec
 *      #18 Inferred 比读）+ 顶层单向格栅（垂直行走向条板、搁纵梁上）+ 双排沿边
 *      柱间连续坐憩带 + 梁柱节点螺栓头；原点 = 底面中心（y=0 是贴地面，长轴
 *      X = 行走方向、廊宽 Z = 柱排方向；GLB 放置 MODEL_BASE_HEIGHT 贴地语义对齐）。
 * 形制（Spec §3 主形制锚 = 直线多开间连续长廊——工程/产品主流双验证；走廊式
 *      极位〔B6「独立式的廊架就比走廊式廊架要宽，但长度上会更短一些」——连廊
 *      = 窄而长谱位〕）：与 028.1 廊架单体的形制分界 = 多开间连续（4 开间 10 柱
 *      vs 双开间 6 柱；总长 16.15 vs 6.50——柱列开间数与总长比像素级可读，任务
 *      书差分判据①）；构件语言同源直线复用（柱/主梁/格栅截面谱同带定档——Spec
 *      #8/#9/#10 沿承交叉锚；梁位谱位差 = 廊架沿长轴通长主梁 ↔ 连廊每柱线横向
 *      主梁 + 纵梁贯通——「同语言不同形制」的结构承证，任务书待裁决位 3）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      廊宽（frameDepth）2.4（#1 双排柱廊 2.4–3.0 带下沿 + [B4] 300 模数系列内
 *      ——走廊式窄而长谱位；工程链闭合：2.4 − 柱深 0.15 − 坐憩带 2×0.40 = 净
 *      通行带 1.45 ∈ #2 廊道净宽 1.2–1.5 ✓ 双坐憩带读向的跨组一致性闭合）；
 *      柱距（columnSpacing）4.0（#3 ≥3.0 双源主锚带内 + 连廊长向语境上探档
 *      4–6 现实成立——照片比读 4–5 佐证；vs 廊架 3.0 工程主档谱位差记档）；
 *      通行净高（clearHeight）3.2（#6 大尺度长廊档 3.0–3.5 Verified 三载体带
 *      内中位——连廊跨数多、长向连续，现实谱位偏大尺度档〔消费摘要 #4〕；≥
 *      #4 下限 2.2 ✓）；开间数（bays）4（#7 多开间下界 ≥3 分界语义之上 + 现实
 *      聚簇产品档 9.2m 之上——总长 16.0m；上界归工程定档见「面数账目」段）；
 *      柱 150×150（#8 截面谱 95²–150² 带上沿——与廊架同档跨成员同源复用）；
 *      主梁 70×195（#9 双源 Verified 档——跨廊宽 2.7m 单跨 + 梁高 195 ≥ 柱宽
 *      150 搁置搭接语义沿承 Spec §4 层级 2）；纵向连系梁 150×150（#18 [PA]
 *      比读 15×15cm 量级档 Inferred——构造连系层非承重阵列档）；格栅条 50×100
 *      立放（#10 截面谱 28×95–50×150 带内——与廊架同档同源复用）；格栅中心距
 *      0.40（#17 主锚带 0.2–0.45 的宜带 0.3–0.4 上沿——大尺度档照片密读
 *      0.15–0.30 上方衔接；与面数预算联动定档见「面数账目」段）；坐憩带 0.40
 *      宽 × 0.42 坐面高（#14 凳面高 40–45 带内中位 + 坐宽约 40 直陈——vs 廊架
 *      45/45 谱位差记档）；梁端出挑 0.15 / 格栅端出挑 0.15（[B8] 端部出挑沿承
 *      ——同值定档使檐口线平齐；出挑量无文本锚按截面量级工程定档，廊架裁量②
 *      同型）。
 *      裁量记档：①板缝 5–10mm（#12 ★承重锚）无几何承载面——透空格架顶无板
 *      面、地面不建模、坐凳为柱间箱体段非板条阵列（凳面板条化 = 近距构造档，
 *      面数预算约束不建模——跨间做法语义由格栅间距本身的漏空承证）；②端头收
 *      头（#21 Unknown）按廊架语言同源处理——端柱线横梁照设收头 + 檐口 Z 向
 *      出挑、X 向端部平收（纵梁贯通到端柱线，端部外伸无支承件不做）；③纵向
 *      连系梁单根视觉连续不建接头（#11 定尺 4000MM——单根料长 4m < 廊长 16m，
 *      跨间接长/连续梁做法语义〔Spec #7〕记档，接头为近距构造档不建模）；
 *      ④双向网格格栅（#17 大尺度档并存做法 Inferred 照片单源）不建模——单向
 *      条板主流档（028.1 沿承）为变体轴候选；⑤弧线/折线形制（#19 Verified /
 *      #20 Inferred）不进首版——直线主形制锚定，变体轴归 seed 护栏记档；
 *      ⑥攀援植物生态位沿承记档不建模（Spec §6——长向连续攀附面由格栅 0.2–
 *      0.45 攀附带 + 柱/梁承重档已满足，紫藤/凌霄建模归 T013/T014）；⑦基础
 *      埋置不建模（Spec §4 层级 0——混凝土基础 + 预埋件不可见为常态，柱脚贴
 *      地）。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；**分层划分与 groups 结构
 *      = Step 1 冻结面，Step 2 材质接线已收口**〔park-shader-agent 两裁定——
 *      timber-planed 廊架键直复用 + metal-brush-pole 廊架同值直复用，零新键
 *      零注入；帧域检验记档（柱列竖纹/长轴纹成立位同构 + 横梁 ±Y 面梁位谱位
 *      差失真位窄带记档）见 facilityMaterials 模块头 T028.5 段——任务书待裁决
 *      位 5 裁定落地〕；uv 域 = Box 默认每面 0–1）：
 *      0 木面组（柱 ×10 + 横向主梁 ×5 + 纵向连系梁 ×3 + 格栅条 ×41 + 坐凳段
 *                          ×8 —— 同面部件预合并单组，67 部件共享 1 draw call）
 *                          —— 防腐木刨面：底材 <色卡>/0/0.55 + timber-planed
 *                          注入（Spec §5 防腐木主调「木纹显著 + 两遍木油罩面」）
 *                          ——**preset 消费面（唯一随卡变组；跨卡共享 program）**
 *      1 连接件金属组（梁柱节点螺栓头 ×20 预合并单组）
 *                          —— 不锈钢连接件面：底材 #9aa0a6/0.85/0.4 +
 *                          metal-brush-pole 注入（廊架同值直复用；跨卡恒定）
 *      两段合并记档：87 部件若逐件成组 = 87 groups/87 draw calls——同面预合并
 *      （mergeGeometries(useGroups=false) 后按材质面再组）= 2 groups 静态合批
 *      档（廊架同则，大体量件 draw call 纪律）。
 * 色卡消费（沿承 028.1 双卡——Spec §5 色卡节「028.1 双卡沿承候选，无新卡证据
 *      即不建卡（Inferred 不建卡纪律）」，任务书待裁决位 6）：build 消费
 *      params.preset，未知卡 id 宽容回退 default（读侧 resolveDeclaredPreset
 *      已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致）；只改木面
 *      基调组（0 组底材 color），连接件金属面与分层划分不变——D44 #1「冠变
 *      干不变」建筑件同则（**木变栓不变**，廊架/连廊跨成员同构）。卡值沿承
 *      （hex 落 028.1 Spec §9 色卡证据节 Verified 级双相）：
 *      default    红棕 #8a5a3a —— 主域卡（实拍上油暖红褐调 + 防腐木金黄→棕域）
 *      carbonized 碳化棕 #5e3a28 —— 深红棕副卡（产品深红棕；木油改色域卡名参考）
 * LOD 记档（architecture.md §3 构件阵列降档语义 + 任务书待裁决位 9）：缺省单档
 *      （不声明 levels/representations = 单档 'high'）；格栅/坐凳阵列密集件的
 *      降档策略 = **合并档语义记档**——未来多档需求出现时格栅 41 条阵列降档为
 *      合并简化条带/整体面板、坐凳段合并连续带（构件细节是中近距消费面），柱/
 *      梁/纵梁轮廓件各档保留；多档派生需求出现 = 复查路由信号（首版不实装）。
 * 面数账目（实测口径，工程记录——任务书待裁决位 9 单件 ≤1500 tri 单体线 + 长向
 *      按「构件阵列单元模数 × 开间数」预算记档）：**1444 三角面** / 2328 顶点
 *      （木面组 804 = 67 Box × 12〔柱 10 + 横梁 5 + 纵梁 3 + 格栅 41 + 凳段 8〕
 *      + 金属组 640 = 20 螺栓 CylinderGeometry(8) × 32；两卡同几何——preset 不
 *      换面数）；**开间数上界定档 4**——每开间增量 ≈ 308 tri（柱 2×12 + 横梁
 *      12 + 凳段 2×12 + 格栅 10×12 + 螺栓 4×32），5 开间外推 1752 超线，故本
 *      模数（柱距 4.0 / 格栅 0.40 / 全螺栓建模）下 4 开间 = ≤1500 线内上界；
 *      更长连廊 = 散布多实例沿路并置（连廊消费语义本征）or 合并档策略，多档
 *      需求 = 复查路由信号。包围盒 X 16.15（柱端主导——柱中线 ±8.0 + 半柱宽）/
 *      Z 2.70（横梁/格栅含出挑）/ 高 3.645（高度链 = 净高 3.2 + 梁 0.195 + 纵梁
 *      0.15 + 格栅 0.10——**双层链四段**，vs 廊架单层三段差分）；minY = 0（柱
 *      脚贴地，裁量⑦）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不进
 *      build；scaleJitter 0 显式声明 = **长向连续通行净高/柱距/开间模数是身份
 *      承重面，同廊不做缩放抖动**（工程产品簇形制统一语义，廊架/sedan 同型先例）
 *      ——seed 变体护栏钳制带记档（Spec §8，首版静态直构无 seed 形变）：净高
 *      ≥2.2（大尺度档 ≤3.5）｜柱距 ≥3.0｜格栅中心距 0.2–0.45 带内｜开间 ≥3
 *      （连廊分界语义）｜同列柱距均匀（误差 ≤2cm）｜不跨透空↔实体屋面、木↔
 *      金属主材质端点；单槽形态族（无形态变体，变体 = 色卡）——seed/preset
 *      参数化构建路径声明闸门与批 A 锥同语义（批 A 教训：shapeFamily 缺声明 →
 *      池键无卡段同桶 + build 收不到 preset，色卡静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import type { ArchitectureShapeProfile } from '../architecture/pergolaShapeProfile';
import {
  createFacilityPlanedTimberMaterial,
  createFacilityPoleMetalMaterial,
} from '../materials/facilityMaterials';

/** 木面基调色卡（preset 私有域——build 只改木面组底材 color；swatch 与此同源；
 * 028.1 双卡沿承〔Spec §5 色卡节——无新卡 Verified 证据不建卡〕） */
const WOOD_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0x8a5a3a, // 红棕（默认卡）：实拍上油暖红褐 + 防腐木棕域（028.1 Spec §9 沿承）
  carbonized: 0x5e3a28, // 碳化棕：产品深红棕 + 木油改色域卡名参考（028.1 Spec §9 沿承）
};

/**
 * 花架连廊形态定档（ArchitectureShapeProfile 契约第五消费者——**合并形整体
 * 消费（首例后第二个全形消费者）**：七组 22 字段全消费，含檩层条件位首例真
 * 分支；契约只定参数位，全部数值依据与本注释为资产私有——推导链见模块头
 * 「尺寸定档」段，Spec @1.0 §2 承重锚 → 字段映射逐值引注；对账记档见契约
 * 文件头第五消费者节）。
 */
export const PERGOLA_CORRIDOR_PROFILE: ArchitectureShapeProfile = {
  // ── 框架布局（关系约束位：净高/柱距/廊宽/开间四域承重——长向连续身份面）──
  bays: 4, // 开间数（#7 ≥3 分界语义之上 + 产品档 9.2m 之上——总长 16.0m；上界 = 面数线定档见模块头）
  columnSpacing: 4.0, // 柱距（#3 ≥3.0 双源主锚带内 + 连廊语境上探档 4–6；vs 廊架 3.0 谱位差）
  frameDepth: 2.4, // 廊宽（#1 双排柱廊 2.4–3.0 下沿——走廊式窄而长；净通行带链闭合见模块头）
  clearHeight: 3.2, // 通行净高 = 横梁底 = 柱顶（#6 大尺度长廊档 3.0–3.5 中位；≥#4 下限 2.2）
  // ── 立柱（柱脚贴地 minY=0 就位语义）──
  columnWidth: 0.15, // #8 截面谱 95²–150² 带上沿（廊架同档同源复用）
  columnDepth: 0.15, // 方柱主流（等截面；圆柱带退化 = 变体轴记档）
  // ── 主梁（横向——每柱线一道跨廊宽搁双柱顶；梁位谱位差见模块头形制段）──
  beamWidth: 0.07, // #9 双源 Verified 档 70×195（宽向 = 行走向水平尺寸）
  beamHeight: 0.195, // 同档（高向；195 ≥ 柱宽 150 搁置搭接语义沿承）
  beamCantilever: 0.15, // 梁端越柱中线外伸（廊宽向；与格栅出挑同值使檐口线平齐）
  // ── 纵向连系梁（檩层真分支——沿廊贯通构造层，边缘 + 中央三道）──
  hasPurlinLayer: true, // 跨间连续层（#18 Inferred 比读 + 工程语义；条件位首例真分支消费）
  purlinSpacing: 1.2, // 连系梁中心距（廊宽 2.4 边缘 + 中央三道谱位 = 廊宽/2；vs 紫藤承重带 0.6–0.9 谱位差记档）
  purlinWidth: 0.15, // #18 [PA] 比读 15×15cm 量级档（Inferred）
  purlinHeight: 0.15, // 同档（格栅层搁置面由此上移——双层高度链第二段）
  // ── 顶层格栅（单向平行阵列——Z 向条板搁纵梁上，X 向均布覆盖全廊长）──
  slatWidth: 0.05, // #10 截面谱 28×95–50×150 带内（廊架同档同源复用）
  slatHeight: 0.1, // 同档立放（高 100 竖直）
  slatSpacing: 0.4, // 中心距（#17 带内宜带 0.3–0.4 上沿——面数预算联动定档见模块头）
  slatOverhang: 0.15, // 端部出挑（越边缘连系梁中线外伸——与梁端出挑同值檐口平齐）
  // ── 坐憩联动件（双排沿边连续坐憩带——柱间段实现）──
  hasBench: true, // 沿边坐凳（#16 存在性 Verified + [PB] 实景；通长连续性 Inferred → 柱间段实现）
  benchWidth: 0.4, // #14 坐宽约 40cm 直陈（vs 廊架 45 谱位差；#15 进深 35–45 带内）
  benchSeatHeight: 0.42, // #14 凳面高 40–45 带内中位
  // ── 连接件 ──
  hasBolts: true, // 梁柱节点螺栓头小件（Spec §7 连接件语义沿承；每柱 ± 行走向面）
  boltDiameter: 0.012, // M12 量级（廊架裁量③同型——无文本锚量级定档）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_pergola_corridor',
  name: '花架连廊',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（廊架/亭同栏）；与 taxonomy.category 正交
  tags: ['建筑', '连廊', '花架', '长廊', 'pergola corridor'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放；scaleJitter 0 显式声明 = 长向连续净高/柱距/开间模数是身份承重面
  // 不做缩放抖动（廊架/sedan 同型先例）；木色相不漂（防腐木色域固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第五消费者（T028.5——既有值零新增：廊架/岗亭/配电柜/亭同值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '红棕', swatch: '#8a5a3a' }, // swatch 与木面默认卡底色同源（WOOD_PRESETS default 行——028.1 双卡沿承）
    { id: 'carbonized', label: '碳化棕', swatch: '#5e3a28' }, // 深红棕副卡（028.1 Spec §9 沿承）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 3.65, max: 3.65 }, widthRange: { min: 16.15, max: 16.15 } }, // 细模包围盒实测（高 3.645 / 宽 = max(X 16.15, Z 2.70)）
  triangleCount: 1444, // 实数 = 单档结构计数（木面组 804 + 金属组 640，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——木变栓不变，
  // 只改 0 组木面底材 color；params.seed 不消费——静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const woodColor = WOOD_PRESETS[card] ?? WOOD_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = PERGOLA_CORRIDOR_PROFILE;

  const woodParts: THREE.BufferGeometry[] = [];
  const metalParts: THREE.BufferGeometry[] = [];

  const columnLineCount = p.bays + 1; // 柱线数（每线双排柱）
  const halfLength = (p.bays * p.columnSpacing) / 2; // 廊长半长（柱线中线口径）
  const corridorLength = p.bays * p.columnSpacing; // 廊长（纵梁/格栅覆盖长）
  const beamSpanZ = p.frameDepth + 2 * p.beamCantilever; // 横向主梁全长（廊宽向含出挑）
  const slatSpanZ = p.frameDepth + 2 * p.slatOverhang; // 格栅条长（廊宽向含出挑——与梁端齐平）
  const benchYZ = p.frameDepth / 2 - p.columnDepth / 2 - p.benchWidth / 2; // 坐凳中心 Z（贴柱内缘）

  // ── 柱列（双排，z = ±廊宽/2；每柱线一柱/排）──────────────────
  for (const side of [-1, 1]) {
    const columnZ = (side * p.frameDepth) / 2;
    for (let i = 0; i < columnLineCount; i++) {
      const columnX = -halfLength + i * p.columnSpacing; // 同列柱距均匀（间距误差 0 ≤ 2cm 锚）
      const column = new THREE.BoxGeometry(p.columnWidth, p.clearHeight, p.columnDepth);
      column.translate(columnX, p.clearHeight / 2, columnZ);
      woodParts.push(column);
    }
  }

  // ── 横向主梁（每柱线一道，跨廊宽搁双柱顶；梁底 = 净高 = 柱顶）────
  for (let i = 0; i < columnLineCount; i++) {
    const beamX = -halfLength + i * p.columnSpacing;
    const beam = new THREE.BoxGeometry(p.beamWidth, p.beamHeight, beamSpanZ);
    beam.translate(beamX, p.clearHeight + p.beamHeight / 2, 0);
    woodParts.push(beam);
  }

  // ── 纵向连系梁（檩层真分支：沿廊贯通，边缘 + 中央均布三道）────
  const beamTopY = p.clearHeight + p.beamHeight;
  const stringerCount = Math.floor(p.frameDepth / p.purlinSpacing) + 1;
  for (let i = 0; i < stringerCount; i++) {
    const stringerZ = -((stringerCount - 1) / 2) * p.purlinSpacing + i * p.purlinSpacing;
    const stringer = new THREE.BoxGeometry(corridorLength, p.purlinHeight, p.purlinWidth);
    stringer.translate(0, beamTopY + p.purlinHeight / 2, stringerZ);
    woodParts.push(stringer);
  }

  // ── 顶层格栅（单向平行阵列——Z 向条板搁纵梁上，X 向均布覆盖全廊长；
  //    端条对称落于端柱线收头——裁量②）────────────────────────
  const slatBaseY = beamTopY + p.purlinHeight;
  const slatCount = Math.floor(corridorLength / p.slatSpacing) + 1;
  for (let i = 0; i < slatCount; i++) {
    const slatX = -((slatCount - 1) / 2) * p.slatSpacing + i * p.slatSpacing;
    const slat = new THREE.BoxGeometry(p.slatWidth, p.slatHeight, slatSpanZ);
    slat.translate(slatX, slatBaseY + p.slatHeight / 2, 0);
    woodParts.push(slat);
  }

  // ── 沿边连续坐憩带（柱间净跨通长箱体 ×bays/排，双排；外缘贴柱内缘）──
  if (p.hasBench) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < p.bays; i++) {
        const spanX0 = -halfLength + i * p.columnSpacing + p.columnWidth / 2;
        const spanX1 = -halfLength + (i + 1) * p.columnSpacing - p.columnWidth / 2;
        const bench = new THREE.BoxGeometry(spanX1 - spanX0, p.benchSeatHeight, p.benchWidth);
        bench.translate((spanX0 + spanX1) / 2, p.benchSeatHeight / 2, side * benchYZ);
        woodParts.push(bench);
      }
    }
  }

  // ── 梁柱节点螺栓头（每柱 ± 行走向面 ×2——横梁侧穿读向，近景构造语义；
  //    金属面组；廊架内外双侧对穿的同构位移位）─────────────────
  if (p.hasBolts) {
    for (const side of [-1, 1]) {
      const columnZ = (side * p.frameDepth) / 2;
      for (let i = 0; i < columnLineCount; i++) {
        const boltX = -halfLength + i * p.columnSpacing;
        for (const boltSide of [-1, 1]) {
          const bolt = new THREE.CylinderGeometry(p.boltDiameter / 2, p.boltDiameter / 2, 0.012, 8);
          bolt.rotateZ(Math.PI / 2); // 轴向转 X（垂直横梁行走向侧面）
          bolt.translate(
            boltX + boltSide * (p.beamWidth / 2 + 0.006),
            p.clearHeight + p.beamHeight / 2,
            columnZ,
          );
          metalParts.push(bolt);
        }
      }
    }
  }

  // ── 两段合并（同面部件预合并 → 材质面再组 = 2 groups 静态合批档）──
  const woodGroup = mergeGeometries(woodParts, false);
  const metalGroup = mergeGeometries(metalParts, false);
  for (const part of woodParts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  for (const part of metalParts) part.dispose();
  if (!woodGroup || !metalGroup) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries([woodGroup, metalGroup], true); // groups 顺序 = 输入顺序（0 木面 / 1 金属）
  woodGroup.dispose();
  metalGroup.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质接线（Step 2 收口：分层划分 = Step 1 冻结面；木面 timber-planed〔廊架
  // 键直复用，色卡基调色走材质 uniform 两卡共享 program〕+ 金属 metal-brush-pole
  // 廊架同值直复用——零新键；帧域检验与取舍记档见 facilityMaterials 模块头
  // T028.5 段）
  const wood = createFacilityPlanedTimberMaterial({ color: woodColor, metalness: 0, roughness: 0.55 }); // 防腐木刨面（preset 消费面——唯一随卡变组）
  const steel = createFacilityPoleMetalMaterial({ color: 0x9aa0a6, metalness: 0.85, roughness: 0.4 }); // 不锈钢连接件面（跨卡恒定）
  return {
    geometry: merged,
    material: [wood, steel], // 0 木面组 / 1 连接件金属组
  };
}
