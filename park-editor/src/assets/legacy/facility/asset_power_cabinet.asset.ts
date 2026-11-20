/**
 * runtime/procedural/assets/asset_power_cabinet.asset —— 程序化建筑件资产：
 * 配电柜·户外景观型（T028.3 建筑件域第三成员——金属语言主调首证 + 设备大件
 * 域界对照成员 + 构件契约第三消费者）。
 *
 * 职责：户外落地独立柜主形制（Spec @1.0 §3 主锚——竖长方体钢制箱体 + 正面
 *      整面门扇 + 平顶檐板四周出挑 + 立面中下段百叶散热带 + 门面中上部警示
 *      组合 + 混凝土基座出露）的纯代码几何与参数化底材；总高 1.96m（基座
 *      0.25 + 柜体 1.65 + 檐板 0.06）；原点 = 底面中心（y=0 是贴地面——**就
 *      位语义 = 基座贴地出露、柜体坐落基座**，minY=0 不悬浮）。
 * 构件契约消费（第三消费者——pergolaShapeProfile 组交集 + 字段级部分消费，
 *      对账记档见该文件头注第三消费者节）：Body 三轴 + Enclosure 两字段
 *      （baseHeight/panelThickness）+ Door 全组 + Roofline 两字段
 *      （eaveOverhang/capHeight）+ Louver 三字段（slatOverhang 不消费）+
 *      LouverBand/Signage 两新组；**clearHeight 不消费 = 无通行/无入驻净空
 *      谱位分化承重**（廊架通行 2.2–2.8 ↔ 岗亭值守内空 2.2–2.4 ↔ 配电柜检修
 *      操作面——人机界面归柜前通道 0.8–1.5 + 表位读数高带 1.5–1.8 记档输入
 *      非几何件，Spec §6）。
 * 数值依据（全部本模块私有——Spec @1.0 硬数值锚；契约层零数值）：
 *      - 柜体 W0.70/H1.65/D0.40（§2 #4 主带 W0.6–1.35/H1.2–1.9/D0.35–0.7 内
 *        取值；高宽比 2.36 ∈ [2.0,2.4] §摘要 3 P2 Verified；JP 柜 1350 宽横
 *        例为台区变体端、箱变 3.0 大件端均不建——变体轴记档）；
 *      - 基座出露 0.25（§2 #1 GB 50054-2011 4.2.1 室外 ≥0.2 国标强条 + 主形
 *        制带 0.2–0.3；箱变/环网柜 0.6 档 §2 #3 为变体端不建）+ 基座四周外放
 *        0.02/侧（#2 底座封闭措施语义）；
 *      - 檐板四周出挑 0.10 = 柜高 6.1%（§2 #18 出挑 ≈柜高 5–8%；平顶主流
 *        [P3][Q4]——[P1] 前低后高微斜坡压顶为变体档记档不建）+ 檐板高 0.06；
 *      - 门宽 0.66 = 正面宽 94.3%（§2 #14 单门档门宽 ≈正面 95% P1 双问）+
 *        门高 1.60 = 正面通高 97%（§1 门位正面通高——柜体全封闭无窗墙区分）+
 *        门扇凸厚 0.03（panelThickness 消费——门缝折边读向 [P1]，与柜体正面
 *        同材质同色 [P1 双问] 故门同入板面组）；
 *      - 百叶带：带底离箱体底 0.43 + 带高 0.50（占柜体高 26%–56%——§2 #17
 *        立面中下段 1/3–3/5 带读向 + [Q4] 门下部读向折中；单带做法 [P2] 主锚，
 *        每门双组 [P3] 为宽体变体档）；叶片截面 0.035（进深向）× 0.022（竖直）
 *        平放 + 中心距 0.062 → 8 片（[P3] 组内 5–8 条带内；倾角简化为平放记
 *        档——明度带读向保真，叶片倾角为近景细节降档）；暗背板深色（[P2] 白
 *        格栅带为深柜反差同则——带组与柜面色差承重，色归「框不变」层）；
 *      - 警示组合：宽 0.18 = 门宽 27.3%（§2 #16 组合宽 ≈门宽 25–30% P1 双问）
 *        + 中心离箱体底 1.02 = 柜体高 62%（门面中上部：[P1] 中心 ≈总高 50%
 *        〔出厂无百叶态〕↔ [Q4] 门上部约 2/3 折中）；黄底三角 + 黑边衬底
 *        （GB 2894 黄底黑边黑图案 §2 #12——黑边近景读向）+ 白色文字牌
 *        0.075×0.10（GB 2894 3 型 250×315 等比 30% 档——按 P1 组合宽锚等比
 *        收敛；中距色块身份读向 §9，文字不建模）；
 *      - 竖把手 0.32 长 + 锁芯块（[P1] 铰链左 + 右侧竖把手带锁芯、把手中点
 *        ≈总高 43–45% 双问 → 0.44 消费；[Q4] 银色把手/锁 → 金属五金层）。
 * 材质分层表（materialIndex → 部件 → 材质；Step 1 参数化底材——配方谱系裁
 *      定归 Step 2〔任务书待裁决位 3：metal-brush-pole / paint-matte 谱系直
 *      复用优先 vs 新键〕；uv 域 = 默认几何展开（盒面/柱面），配方按 Step 2
 *      定档）：
 *      0 板面组（柜体 + 门扇 + 檐板，3 部件预合并）—— 喷塑哑光钢板：底材
 *        <色卡>/0.2/0.6 + matte-paint 注入 ——**preset 消费面（唯一随卡变层）**
 *      1 恒定深色构件组（百叶暗背板 + 叶片 ×8 + 标识黑边衬底三角，10 部件预
 *        合并）—— 深色哑光：底材 #1f2326/0.1/0.75 + grain-fine 注入（跨卡
 *        恒定——「板变色带/框架/警示件不变」§2 #22 同则推位，[P3] 黑框分色）
 *      2 金属五金组（竖把手 + 锁芯块）—— 拉丝金属：底材 #8a8f94/0.85/0.38 +
 *        metal-brush-pole 注入（[Q4] 银色把手/锁）
 *      3 基座混凝土组（基座）—— 混凝土灰：底材 #9a958c/0/0.92 + grain-fine
 *        注入（C25 混凝土基础相 Spec §5；与深色组同配方异底材共享 program）
 *      4 警示黄组（黄底三角）—— 安全黄平光：#f2c00e/0/0.5 不注入（GB 2894
 *        安全黄近似工程值——Spec 无 RGB 锚记档；色块读向不注入保纯色）
 *      5 标识白组（文字牌）—— 牌面白平光：#f4f3ee/0/0.55 不注入（同上）
 * 色卡消费（D44——板变框不变）：build 消费 params.preset，未知卡宽容回退
 *      默认卡（读侧 resolveDeclaredPreset 已兜底一层，build 防御面只认本资产
 *      两卡，缺省路径逐位一致）；只改板面组（0 层）基调底材 color，深色构件/
 *      五金/基座/警示件五层与分层划分不变——几何不随卡变（presetSplitsGeometry
 *      不声明，跨卡共享几何自动生效）。卡值私有域（Spec §2 #21/#22 证据面）：
 *      default    电气灰 #c5c7c4 —— RAL 7035 电气灰（RGB 197,199,196）配电
 *                 箱/高低压开关柜标配色（快照簇×3 + 正泰 Pantone 428C 互证）
 *      teal-green 青绿 #2dbea5 —— 绿色域卡（P3 双问 RGB 目测 (30,190,165) ↔
 *                 终审亲判 (45,190,165) 同色域取终审值——青绿/孔雀绿档；墨绿
 *                 [Q4]/RAL 6027 淡绿为谱带变体端记档）
 *      银白不锈钢（材质本色卡 §2 #23）与深灰/白（#24 Inferred）、彩绘/装饰带
 *      （景观美化档 [Q7]）不进首版卡（D44 #7 Verified 才建卡）。
 * LOD（缺省单档——不声明 levels/representations = 单档 'high'，lod-spec §2.2）：
 *      百叶阵列降档策略 = **合并档语义**（8 叶 + 暗背板降为整面暗带——构件细
 *      节是中近距消费面，architecture.md §3），记档不建派生流水线；多档派生
 *      需求出现 = 复查路由信号。
 * 面数账目（实测探针——域内单体线 ≤1500 tri〔任务书待裁决位 9〕）：216 tri
 *      （板面 36 + 深色组 120〔暗背板 12 + 8 叶 ×12 + 黑边衬底 12〕+ 五金 24
 *      + 基座 12 + 警示黄 12 + 标识白 12）/ 6 groups 6 dc（同面预合并合批档
 *      ——028.1 廊架同型）；包围盒 h 1.960（檐板顶）/ w 0.900（檐板 X 展幅
 *      主导）/ 深 0.600；minY = 0（基座贴地）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不
 *      进 build（**scaleJitter 0 显式**——柜体尺度/产品定型谱身份承重，域内
 *      sedan/pergola 同型先例；seed 参数不消费——静态直构零 rng）；单槽形态
 *      族（无形态变体）——seed 形变不跨落地↔挂墙/柱上安装端点、不跨灰↔绿主
 *      色端点（Spec §8 护栏记档，本版单形 size:1）。
 * 裁量记档（任务书待裁决位 5 功能身份件视觉存在性档——Spec 证据 + 消费距裁定）：
 *      - 警示组合/竖把手锁芯/百叶带 = 几何件（身份件 §1 四要件承重 / [P1]
 *        双问 Verified + 把手量级 ≥0.3m 消费距可读 / 身份件——中距明度对比）；
 *      - 观察窗/表计位不建（§2 #8 观察窗形制照片未承重——P1/P2 无观察窗、
 *        P3 为文字牌；表位读数高带 1.5–1.8 为人机工程记档输入非几何件）；
 *        指示灯/显示区不建（[P2] 单照片快筛——变体轴记档）；室名牌为箱变档
 *        （[P3]「变压器室」）不建；
 *      - 彩绘贴面/分色檐盖（[Q4] 绿板蓝檐）/微斜坡压顶（[P1] 变体档）/对开
 *        四门宽体（W≥1.2 [P3]）/挂墙/柱上/半地埋安装（§8 变体轴）不进默认
 *        形；围栏并置/绿化遮蔽/多柜并置为联动件不建模（Spec §7 联动记档）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import {
  createFacilityFineGrainMaterial,
  createFacilityMattePaintMaterial,
  createFacilityPoleMetalMaterial,
} from '../materials/facilityMaterials';
import type {
  ArchitectureBodyProfile,
  ArchitectureDoorProfile,
  ArchitectureEnclosureProfile,
  ArchitectureLouverBandProfile,
  ArchitectureLouverProfile,
  ArchitectureRooflineProfile,
  ArchitectureSignageProfile,
} from '../architecture/pergolaShapeProfile';

/** 柜面板色卡（preset 私有域——build 只改板面组基调底材 color；swatch 与此同源） */
const PANEL_PAINT_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xc5c7c4, // 电气灰（默认卡）：RAL 7035 配电箱标配色（Spec §2 #21）
  'teal-green': 0x2dbea5, // 青绿：绿色域卡（Spec §2 #22——P3 终审 RGB 45,190,165）
};

/** 契约消费面（T028.3 第三消费者——组交集 + 字段级部分消费，对账记档见
 * pergolaShapeProfile 头注第三消费者节；数值依据全在本模块头注释） */
type PowerCabinetProfile = ArchitectureBodyProfile &
  Pick<ArchitectureEnclosureProfile, 'baseHeight' | 'panelThickness'> &
  ArchitectureDoorProfile &
  Pick<ArchitectureRooflineProfile, 'eaveOverhang' | 'capHeight'> &
  Pick<ArchitectureLouverProfile, 'slatWidth' | 'slatHeight' | 'slatSpacing'> &
  ArchitectureLouverBandProfile &
  ArchitectureSignageProfile;

export const POWER_CABINET_PROFILE: PowerCabinetProfile = {
  // Body 组：柜体三轴（Spec §2 #4 主带内取值，高宽比 2.36 ∈ [2.0,2.4]）
  bodyWidth: 0.7,
  bodyHeight: 1.65,
  bodyDepth: 0.4,
  // Enclosure 组（部分消费）：基座出露高（GB 50054 室外 ≥0.2 强条 + 0.2–0.3 主带）
  // + 围护可视板厚（门扇凸厚读向）；sillHeight/bandHeight 不消费（无墙裙/无窗带）
  baseHeight: 0.25,
  panelThickness: 0.03,
  // Door 组（全消费）：整面单门（门宽 = 正面 94.3% ≈95% 锚 / 门高 = 正面通高 97%）
  hasDoor: true,
  doorWidth: 0.66,
  doorHeight: 1.6,
  // Roofline 组（部分消费）：檐板四周出挑（柜高 6.1% ∈ 5–8% 带）+ 檐板组合高；
  // roofSpaceHeight 不消费（无吊顶/内空构造层）
  eaveOverhang: 0.1,
  capHeight: 0.06,
  // Louver 组（部分消费）：叶片截面（进深向 × 竖直——slatWidth 语义位移记档）
  // + 中心距；slatOverhang 不消费（带内叶片无端部出挑）
  slatWidth: 0.035,
  slatHeight: 0.022,
  slatSpacing: 0.062,
  // LouverBand 组：带位（离箱体底 0.43、带高 0.50——柜体高 26%–56% 中下段带）
  louverBandBottom: 0.43,
  louverBandHeight: 0.5,
  // Signage 组：警示组合位（宽 0.18 = 门宽 27.3% ∈ 25–30%；中心离箱体底 1.02 = 柜体高 62%）
  hasSignage: true,
  signageWidth: 0.18,
  signageCenterHeight: 1.02,
};

/** 非契约工程定档（资产私有——依据见模块头数值依据/裁量记档） */
const PLINTH_MARGIN = 0.02; // 基座四周外放（底座封闭措施语义 §2 #2）
const LOUVER_BAND_INSET = 0.05; // 百叶带在门面横向内缩（带两侧门面边条 → 带宽 0.56）
const LOUVER_BACK_DEPTH = 0.015; // 百叶暗背板厚
const HANDLE_LENGTH = 0.32; // 竖把手长（[P1] 把手中点 ≈总高 43–45% 双问）
const HANDLE_SECTION = 0.026; // 把手截面（方条）
const HANDLE_CENTER_RATIO = 0.44; // 把手中点 / 柜体高（[P1] 双问带内取值）
const HANDLE_STANDOFF = 0.03; // 把手凸出门面量
const HANDLE_EDGE_INSET = 0.035; // 把手离门缘内缩（右缘竖把手——铰链左 [P1]）
const LOCK_SECTION_WIDTH = 0.032; // 锁芯块宽
const LOCK_SECTION_HEIGHT = 0.05; // 锁芯块高
const LOCK_DEPTH = 0.014; // 锁芯块凸出门面量
const LOCK_OFFSET_Y = -0.08; // 锁芯块相对把手中点下移
const SIGN_TRIANGLE_CIRCUMR = 0.058; // 黄底三角外接圆半径（等边边长 ≈0.10）
const SIGN_TRIANGLE_DEPTH = 0.012;
const SIGN_BORDER_CIRCUMR = 0.07; // 黑边衬底三角外接圆半径（GB 2894 黑边读向）
const SIGN_BORDER_DEPTH = 0.008;
const SIGN_PLATE_WIDTH = 0.075; // 文字牌宽（GB 2894 3 型等比 30% 档）
const SIGN_PLATE_HEIGHT = 0.1;
const SIGN_PLATE_DEPTH = 0.01;
const SIGN_GAP = 0.0046; // 三角 ↔ 牌横向间隙（组合宽 0.18 分解余量）

export const meta: ProceduralAssetMeta = {
  id: 'asset_power_cabinet',
  name: '配电柜',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏与 GLB 建筑同栏；与 taxonomy.category 正交（028.1 同型）
  tags: ['建筑', '配电柜', '配电箱', '电力设施', 'power cabinet'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180 }, // 尺度身份承重（产品定型谱——scaleJitter 0 显式，域内 sedan/pergola 同型）；全向摆放；板面色相不漂移省略 hueJitter
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第三消费者（任务书待裁决位 6 倾向既有值——柜体语义新值无消费者证据）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '电气灰', swatch: '#c5c7c4' }, // swatch 与板面默认卡底色同源（PANEL_PAINT_PRESETS default 行）
    { id: 'teal-green', label: '青绿', swatch: '#2dbea5' },
  ],
  // 单槽形态族（无形态变体）——seed/preset 参数化构建路径的声明闸门（presets 声明
  // 必须伴随，批 A 教训——缺声明 → 池键无卡段同桶 + build 收不到 preset，色卡静默失效）
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.96, max: 1.96 }, widthRange: { min: 0.9, max: 0.9 } }, // 细模包围盒实测（h 1.960 檐板顶 / w 0.900 檐板 X 展幅）
  triangleCount: 216, // 实数 = 单档 high（缺省单档；模块头面数账目）
};

/** 同面部件预合并（合批档——028.1 廊架同型：同层部件先无 groups 合并，层间再组合） */
function mergeSlotParts(metaId: string, parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const part of parts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  if (!merged) throw new Error(`程序化资产 ${metaId} 部件层内合并不兼容（Box/Cylinder 属性集应一致）`);
  return merged;
}

/** 门面警示三角（等边棱柱 = 3 段圆柱；rotateX 轴向 Z + rotateZ 顶点朝上） */
function warningTriangle(circumRadius: number, depth: number, x: number, y: number, z: number): THREE.CylinderGeometry {
  const prism = new THREE.CylinderGeometry(circumRadius, circumRadius, depth, 3);
  prism.rotateX(Math.PI / 2); // 柱轴 Y → Z（棱柱面朝 +Z 观察向）
  prism.rotateZ(Math.PI); // 顶点朝上（默认 thetaStart 0 为平底朝上构型）
  prism.translate(x, y, z);
  return prism;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——板变框不变）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const panelColor = PANEL_PAINT_PRESETS[card] ?? PANEL_PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  const p = POWER_CABINET_PROFILE;
  const bodyBottom = p.baseHeight; // 柜体坐落基座顶面（就位语义）
  const bodyTop = bodyBottom + p.bodyHeight;
  const doorFrontZ = p.bodyDepth / 2 + p.panelThickness; // 门扇凸出柜体正面的外面

  // ── 0 板面组（柜体 + 门扇 + 檐板——preset 消费面）────────────────
  const panelParts: THREE.BufferGeometry[] = [];
  const body = new THREE.BoxGeometry(p.bodyWidth, p.bodyHeight, p.bodyDepth);
  body.translate(0, bodyBottom + p.bodyHeight / 2, 0);
  panelParts.push(body);
  if (p.hasDoor) {
    const door = new THREE.BoxGeometry(p.doorWidth, p.doorHeight, p.panelThickness);
    door.translate(0, bodyBottom + p.bodyHeight / 2, doorFrontZ - p.panelThickness / 2);
    panelParts.push(door);
  }
  const cap = new THREE.BoxGeometry(
    p.bodyWidth + 2 * p.eaveOverhang,
    p.capHeight,
    p.bodyDepth + 2 * p.eaveOverhang,
  );
  cap.translate(0, bodyTop + p.capHeight / 2, 0);
  panelParts.push(cap);

  // ── 1 恒定深色构件组（百叶暗背板 + 叶片阵列 + 标识黑边衬底）──────
  const darkParts: THREE.BufferGeometry[] = [];
  const bandWidth = p.doorWidth - 2 * LOUVER_BAND_INSET;
  const bandBottomY = bodyBottom + p.louverBandBottom;
  const back = new THREE.BoxGeometry(bandWidth, p.louverBandHeight, LOUVER_BACK_DEPTH);
  back.translate(0, bandBottomY + p.louverBandHeight / 2, doorFrontZ + LOUVER_BACK_DEPTH / 2);
  darkParts.push(back);
  // 叶片数 = 派生量（带内均布居中——组内条数带 5–8 由 profile 值落入，测试锁）
  const slatCount = Math.floor((p.louverBandHeight - p.slatHeight) / p.slatSpacing) + 1;
  const firstSlatY = bandBottomY + (p.louverBandHeight - (slatCount - 1) * p.slatSpacing) / 2;
  for (let i = 0; i < slatCount; i++) {
    const slat = new THREE.BoxGeometry(bandWidth, p.slatHeight, p.slatWidth);
    slat.translate(0, firstSlatY + i * p.slatSpacing, doorFrontZ + LOUVER_BACK_DEPTH + p.slatWidth / 2);
    darkParts.push(slat);
  }

  // ── 2 金属五金组（竖把手 + 锁芯块）──────────────────────────────
  const hardwareParts: THREE.BufferGeometry[] = [];
  const handleX = p.doorWidth / 2 - HANDLE_EDGE_INSET;
  const handleY = bodyBottom + HANDLE_CENTER_RATIO * p.bodyHeight;
  const handle = new THREE.BoxGeometry(HANDLE_SECTION, HANDLE_LENGTH, HANDLE_STANDOFF);
  handle.translate(handleX, handleY, doorFrontZ + HANDLE_STANDOFF / 2);
  hardwareParts.push(handle);
  const lock = new THREE.BoxGeometry(LOCK_SECTION_WIDTH, LOCK_SECTION_HEIGHT, LOCK_DEPTH);
  lock.translate(handleX, handleY + LOCK_OFFSET_Y, doorFrontZ + LOCK_DEPTH / 2);
  hardwareParts.push(lock);

  // ── 3 基座混凝土组（基座——贴地出露）────────────────────────────
  const plinthParts: THREE.BufferGeometry[] = [];
  const plinth = new THREE.BoxGeometry(
    p.bodyWidth + 2 * PLINTH_MARGIN,
    p.baseHeight,
    p.bodyDepth + 2 * PLINTH_MARGIN,
  );
  plinth.translate(0, p.baseHeight / 2, 0);
  plinthParts.push(plinth);

  // ── 4/5 警示组合（黄底三角 + 黑边衬底 / 白色文字牌——门面中上部）──
  const yellowParts: THREE.BufferGeometry[] = [];
  const plateParts: THREE.BufferGeometry[] = [];
  if (p.hasSignage) {
    const comboY = bodyBottom + p.signageCenterHeight;
    const triangleWidth = Math.sqrt(3) * SIGN_TRIANGLE_CIRCUMR; // 等边三角形宽 = √3 × 外接圆半径
    const triangleX = -(p.signageWidth / 2) + triangleWidth / 2;
    const plateX = p.signageWidth / 2 - SIGN_PLATE_WIDTH / 2 - SIGN_GAP / 2;
    darkParts.push(
      warningTriangle(
        SIGN_BORDER_CIRCUMR,
        SIGN_BORDER_DEPTH,
        triangleX,
        comboY,
        doorFrontZ + SIGN_BORDER_DEPTH / 2,
      ),
    );
    yellowParts.push(
      warningTriangle(
        SIGN_TRIANGLE_CIRCUMR,
        SIGN_TRIANGLE_DEPTH,
        triangleX,
        comboY,
        doorFrontZ + SIGN_TRIANGLE_DEPTH / 2,
      ),
    );
    const plate = new THREE.BoxGeometry(SIGN_PLATE_WIDTH, SIGN_PLATE_HEIGHT, SIGN_PLATE_DEPTH);
    plate.translate(plateX, comboY, doorFrontZ + SIGN_PLATE_DEPTH / 2);
    plateParts.push(plate);
  }

  // 层序组装（同层预合并 → 层间 groups 合并；材质对齐 materialIndex 0–5）
  const slots: Array<{ parts: THREE.BufferGeometry[]; makeMaterial: () => THREE.Material }> = [
    { parts: panelParts, makeMaterial: () => createFacilityMattePaintMaterial({ color: panelColor, metalness: 0.2, roughness: 0.6 }) }, // 0 板面（+哑光漆注入，preset 消费面）
    { parts: darkParts, makeMaterial: () => createFacilityFineGrainMaterial({ color: 0x1f2326, metalness: 0.1, roughness: 0.75 }) }, // 1 深色构件（+细颗粒注入）
    { parts: hardwareParts, makeMaterial: () => createFacilityPoleMetalMaterial({ color: 0x8a8f94, metalness: 0.85, roughness: 0.38 }) }, // 2 五金（+拉丝注入）
    { parts: plinthParts, makeMaterial: () => createFacilityFineGrainMaterial({ color: 0x9a958c, metalness: 0, roughness: 0.92 }) }, // 3 基座（与深色组同配方异底材共享 program）
    { parts: yellowParts, makeMaterial: () => new THREE.MeshStandardMaterial({ color: 0xf2c00e, metalness: 0, roughness: 0.5 }) }, // 4 安全黄（不注入——纯色块）
    { parts: plateParts, makeMaterial: () => new THREE.MeshStandardMaterial({ color: 0xf4f3ee, metalness: 0, roughness: 0.55 }) }, // 5 牌面白（不注入）
  ];
  const slotGeometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  for (const slot of slots) {
    if (slot.parts.length === 0) continue; // 开关位关闭的层整层跳过（materialIndex 随层序对齐）
    slotGeometries.push(mergeSlotParts(meta.id, slot.parts));
    materials.push(slot.makeMaterial());
  }
  const merged = mergeGeometries(slotGeometries, true); // groups 顺序 = 层序（材质对齐 materialIndex）
  for (const slotGeometry of slotGeometries) slotGeometry.dispose(); // 合并拷贝数据，层中间体即弃
  if (!merged) throw new Error(`程序化资产 ${meta.id} 层间合并不兼容（Box/Cylinder 属性集应一致）`);

  return { geometry: merged, material: materials };
}
