/**
 * runtime/procedural/assets/asset_garden_bridge.asset —— 程序化建筑件资产：
 * 景观桥（T028.6，建筑件域第六成员——园桥语义首证 + 拱曲线结构语言首证 +
 * 契约第六消费者）。
 *
 * 职责：单孔圆弧石拱桥（Spec @1.0 §3 主形制定档——拱桥 = 拱曲线结构语言缺口
 *      承载位；平桥直梁/曲桥折线 = 平面线形变体读向记档不建）的纯代码几何与
 *      参数化底材——等截面圆弧拱圈（16 段楔形块石环——「块石砌筑拱券」P4 中距
 *      层理身份面）+ 实腹式拱上建筑（侧墙 + 拱腹填料合并整体桥身体量，纵剖
 *      轮廓 = 拱背弧 × 台阶蹬道桥面 × 重力式桥台——Spec #13 实腹式 Verified）+
 *      台阶化桥面（Q3 直证 + GB 6.3.6 桥头台阶阻车语义）+ 望柱栏板石栏杆
 *      （#17 五件套：望柱/栏板/寻杖/地袱建模 + 抱鼓端头近距位不建模——028.1
 *      螺栓 O-1 先例同构）；原点 = 桥台底面中心（y=0 是起拱线/谷底面；长轴
 *      X = 行走方向、桥宽 Z；GLB 放置 MODEL_BASE_HEIGHT 贴地语义对齐）。
 * 园桥语义（任务书 Goal ①——域内首例跨空通行构筑物）：通行语义位移 = 人从
 *      「其下通过」〔廊架/连廊净高位〕到「其上通过」〔桥面通行位〕；就位语义
 *      = 桥台接地（±4.75 端段底面贴地）+ 跨段悬空（拱洞——建筑件域首例非全底
 *      贴地就位）；跨下空间读向 = 拱腹净空 2.2m（起拱线起算——P1「拱脚贴水」
 *      不通船人行小桥谱位；水面/驳岸表示归水域场景线记档不建模，以桥台端面
 *      衔接形制承证跨水语境——P1/P4「两端直接嵌入两岸」）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      净跨径（span）8.0（#7 单孔 7–16m 实例簇内：宋罗源 7 / 太和 8 / 公园
 *      单跨 10 / 8m 通用图——主流偏低中位；「跨度不超过 10 米」常规上限内）；
 *      净矢高（rise）2.2（矢跨比 1/3.64 ∈ #8 传统陡拱 1/2–1/4 主消费带〔#5
 *      主锚 1/2–1/6 内〕——陡拱配台阶化蹬道 Q3 直证谱位；vs 现代坦拱 1/5–1/8
 *      #10 Inferred 档不采）；拱圈径向厚 0.40（工程定档——#13 空腹式大跨主拱
 *      圈 130cm 量级对照小跨缩档，小跨直陈锚缺记档）；桥宽（deckWidth）2.4
 *      （#6 人行石桥 1.5–3m 常规带内——双人通行；工程链闭合：2.4 − 2×地袱
 *      0.22 = 净通行带 1.96 ≥ GB 6.1.7 梯道净宽 1.5 ✓）；桥台顶路面高
 *      （abutmentTopHeight）1.55（#19「水面宽广或水势湍急者，桥宜较高并加
 *      栏杆」抬高设栏谱位 + #12 桥台嵌入两岸衔接——桥台段长 0.75/侧为工程
 *      定档）；台阶级高 0.12 / 踏面 0.34（#5 强条 高 ≤150mm / 宽 ≥300mm 双
 *      满足 + Q3 直证级高 10–15 / 踏面 35–50 宽扁缓坡档带内；台阶化必要性 =
 *      桥面坡 1.2/3.4 ≈ 35.3% > GB 6.1.5 纵坡 18% 梯道线 #4 ✓——拱顶桥面 =
 *      台顶 1.55 + 10×0.12 = 2.75 台阶账目精确闭合）；栏杆高（parapetHeight）
 *      1.08（#1 临空护栏 ≥1.05m 强条〔从可踩踏面起算〕+ #16 柱高 1–1.2m 档内
 *      ——寻杖顶承证）；望柱 0.15×0.15 / 栏板厚 0.08（#16 厂家规格直陈消费）；
 *      望柱间距设计档（postSpacing）1.6（#15 望柱间距 1.2–2m Inferred 比读带
 *      内中位——柱位 = 沿桥面线均布 + 踏面中点吸附工程化，实际段距 1.28–1.80
 *      全落带，测试锁）。
 *      裁量记档：①拱轴 = 等截面圆弧拱（#6 园桥小跨档工程主流 + P1/P3/P4 三槽
 *      照片判读；悬链线/抛物线〔玉带桥「拱券呈抛物线形」高拱标杆 #9〕为变体
 *      轴读向不建）；②拱圈环延伸至起拱线落地（段端 y=0）——拱圈端头与桥台根
 *      （拱背弧 y=0 交点 ±4.467）间 ≤0.24m 贴地根部微缝 = 简化建造缝，贴地
 *      暗部中距不可读；③拱上建筑实腹式合并体量（#13 侧墙 + 拱腹填料语义由
 *      整体桥身承载——侧墙条石砌缝/拱边镶边石层理归材质面 Step 2 注入候选，
 *      几何只承载拱圈块石分段层理）；④柱头 = 方帽简化档（#17 望柱头雕饰
 *      〔狮/莲/球〕多样——球柱头 SphereGeometry 面数超线记档，方帽为工程
 *      定档；P3 白球柱头为曲桥低栏位不采）；⑤抱鼓端头收头不建模（#17 近距
 *      位——消费距外归测试锁承证，028.1 螺栓 O-1 同构）；⑥多孔（三/五/七孔
 *      #11）/ 亭桥廊桥（#27）/ 敞肩空腹（Q1）/ 曲桥九折（#20）= 变体读向
 *      记档不建（seed 变体护栏见「边界」段）；⑦桥头台阶阻车（GB 6.3.6 #18）
 *      由台阶化桥面整体承担（桥两端即蹬道起步——不另设桥头独立台阶段）；
 *      ⑧桥下净空 2.2 = 拱腹净矢高（GB 6.3.2 通车通船排洪语义——人行小桥
 *      不通船档记档，不进几何参数）；⑨桥台喇叭口/桥堍加宽（#26 拱宸桥
 *      Single-source）不建——桥台等宽端面即驳岸衔接面。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；分层划分与 groups 结构
 *      = Step 1 冻结面；**Step 2 已落定〔一新增两槽一直复用〕**：桥身块石/条石
 *      层理 vs 栏杆细料石光面两组分立注入——做法域按 Spec §5 石桥主调
 *      Verified；底材值为 Step 1 冻结值，跨卡底色走材质 uniform 共享 program；
 *      uv 域 = 桥身 ExtrudeGeometry 默认 WorldUVGenerator〔盖面 = 纵剖平面
 *      (x,y) 世界米尺度、侧带按边向投影 v=1−z〕+ 拱圈块石/栏杆 Box/Cylinder
 *      默认 0–1 展开——同组混合尺度域为独有帧位，取舍记档见配方注释〕：
 *      0 桥身石面组（桥身体量 Extrude + 拱圈块石 ×16 —— 同面部件预合并单组，
 *                          17 部件共享 1 draw call）
 *                          —— 石桥主体：底材 <色卡>/0/0.85 + **stone-course**
 *                          （Step 2 新键：bed joint 水平层理行 0.32m 周期 +
 *                          per-course 错缝竖缝 + 块间色差矿物斑 + 拱脚湿暗带；
 *                          rock-grain 风化立石语言 + 世界尺度帧双失真 /
 *                          tile-course 族内方向互异 / grain-fine 零方向槽
 *                          三级否决 ⇒ 分基面新键——帧域检验链第六案例，
 *                          见 facilityMaterials 配方注释）
 *                          ——**preset 消费面（随卡变组①——全石资产两组同变，
 *                          整桥换石材语义：Spec §7「同桥形制/材质统一」+ P4
 *                          通体白/P1 暖白/P3 青灰全桥同色判读，无跨卡恒定材质
 *                          组如实记档——D44 #1「冠变干不变」在单一材质资产上
 *                          的退化态：全部可见面随卡变、无第二材质面）**
 *      1 石栏杆组（望柱身 ×14 + 柱头帽 ×14 + 地袱段 ×12 + 栏板段 ×12 +
 *                  寻杖段 ×12 —— 64 部件预合并单组）
 *                          —— 栏杆细料石：底材 <色卡>/0/0.8 + **grain-fine**
 *                          （Step 2 谱系直复用——细料石机切微颗粒，做法域
 *                          中性键第五消费者：灯壳→翻盖板→配电柜百叶/基座→
 *                          亭宝顶→桥石栏杆；roughness 0.8 微光 vs 主体 0.85
 *                          粗面微差 = Step 1 冻结值）
 *                          ——preset 消费面（随卡变组②，与 0 组同值同变）
 *      两段合并记档：81 部件若逐件成组 = 81 groups/81 draw calls——同面预合并
 *      （mergeGeometries(useGroups=false) 后按材质面再组）= 2 groups 静态合批
 *      档（连廊同则，大体量件 draw call 纪律）。
 * 色卡消费（Spec §5 色卡证据节 + #24 承重锚——石材色域双卡 Verified 域 /
 *      色值 Inferred 无标定源：按 D44 #7 建卡〔028.4 瓦色先例——域 Verified
 *      建卡 + 色值工程侧定档记档〕；任务书待裁决位 7）：build 消费
 *      params.preset，未知卡 id 宽容回退 default（读侧归一 resolveDeclaredPreset
 *      已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致）；两组底材
 *      color 同值同变（整桥换石材），分层划分与几何不变——跨卡几何恒等。
 *      卡值私有域（Spec #24 双卡域 + 照片三槽判读）：
 *      default       青灰 #8d908b —— 芝麻灰花岗岩/青石浅灰麻域（[28] 快照簇
 *                     + P3 青灰判读）
 *      marble-white  汉白玉 #dcd6c8 —— 白/暖白域（玉带桥汉白玉 [4] + P4 通体
 *                     白 + P1 暖白米黄判读 + [28] 芝麻白「暖色减少石材冰冷感」）
 * LOD 记档（architecture.md §3 + 任务书待裁决位 10）：缺省单档（不声明
 *      levels/representations = 单档 'high'）；栏杆阵列密集件（望柱/栏板/地袱/
 *      寻杖 64 部件）与拱圈块石环的降档策略 = **合并档语义记档**——未来多档
 *      需求出现时栏杆段合并连续带、拱圈环合并光滑拱带（构件细节是中近距消费
 *      面），桥身/桥台轮廓体各档保留；多档派生需求出现 = 复查路由信号（首版
 *      不实装）。
 * 面数账目（实测口径，工程记录——任务书待裁决位 10 单件 ≤1500 tri 单体线）：
 *      **1376 三角面** / 顶点 4176（非索引 merge——Extrude 非索引与 Box/
 *      Cylinder toNonIndexed 属性集对齐；两卡同几何——preset 不换面数）＝
 *      桥身石面组 **464**（桥身 Extrude 272 + 拱圈块石 16 Box × 12）+ 石栏杆
 *      组 **912**（望柱身/帽 28 Box × 12 + 地袱/栏板 24 Box × 12 + 寻杖 12
 *      Cylinder(6) × 24）；包围盒 X 9.50（桥台端面间全长）/ Z 2.40（桥宽）/
 *      高 3.87（高度链 = 台顶 1.55 + 10×级高 0.12 = 拱顶桥面 2.75 + 望柱身
 *      1.06 + 柱头帽 0.06——拱顶平台柱为最高柱；寻杖顶 3.83〔2.75+1.08〕略
 *      低于柱顶，柱高于寻杖传统形制）；minY = 0（桥台底贴地 + 拱圈端段内缘
 *      贴地〔拱脚接地〕——跨段悬空就位语义见上；拱圈环落地角取拱腹弧 y=0
 *      交点——中线落地角会致段端外缘角点沉入 y −0.092 破就位锚，探针实测
 *      修正）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不进
 *      build；scaleJitter 0 显式声明 = **跨径/矢跨比/台阶模数/栏高是身份承重
 *      面不做缩放抖动**（工程产品簇形制统一语义，廊架/连廊/sedan 同型先例）
 *      ——seed 变体护栏钳制带记档（Spec §7 七轴，首版静态直构无 seed 形变）：
 *      矢跨比 1/2–1/6 带内｜望柱间距 1.2–2.0｜级高 ≤0.15 + 踏面 ≥0.30｜
 *      栏高 ≥1.05｜不跨石 ↔ 木主材质端点（本资产石主调——木桥 [B10] 防腐木
 *      立柱档为辅材质位不采）、不跨单孔 ↔ 多孔端点；单槽形态族（无形态变体，
 *      变体 = 色卡）——seed/preset 参数化构建路径声明闸门与批 A 锥同语义
 *      （批 A 教训：shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到 preset，
 *      色卡静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilityFineGrainMaterial, createFacilityStoneCourseMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';
import type {
  ArchitectureArchProfile,
  ArchitectureBridgeProfile,
  ArchitectureColumnProfile,
  ArchitectureParapetProfile,
} from '../architecture/pergolaShapeProfile';

/** 石材基调色卡（preset 私有域——build 两组底材同值同变〔整桥换石材〕；
 *  swatch 与此同源；Spec #24 双卡域 Verified / 色值 Inferred 工程定档 D44 #7） */
const STONE_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0x8d908b, // 青灰（默认卡）：芝麻灰花岗岩/青石浅灰麻域（[28] + P3 判读）
  'marble-white': 0xdcd6c8, // 汉白玉：白/暖白域（[4] 玉带桥 + P4 通体白 + P1 暖白米黄判读）
};

/** 桥身/拱圈资产私有结构常量（非契约位——分块数/构造段为几何细节档） */
const ABUTMENT_RUN = 0.75; // 桥台顶走道段长/侧（重力式桥台端段——驳岸衔接面，裁量⑨）
const ARCH_SEGMENTS = 16; // 拱圈块石分段（块石砌筑层理——中距身份面，裁量①③）
const ARC_SAMPLES = 24; // 拱背轮廓采样段数（Extrude 纵剖底缘）
const POST_HEIGHT = 1.06; // 望柱身高（柱顶微高于寻杖顶——柱高于寻杖传统形制）
const POST_CAP_HEIGHT = 0.06; // 柱头帽厚（方帽简化档——裁量④）
const POST_CAP_SIZE = 0.19; // 柱头帽出檐宽（> 柱 0.15 出檐收头）
const PLINTH_WIDTH = 0.22; // 地袱宽（通长地梁——净通行带链：2.4 − 2×0.22 = 1.96）
const PLINTH_HEIGHT = 0.15; // 地袱高
const RAIL_PANEL_HEIGHT = 0.85; // 栏板高（嵌地袱 0.02 → 板顶 0.98 与寻杖底相接）
const HANDRAIL_RADIUS = 0.05; // 寻杖半径（Φ0.10——无厂家锚按栏板厚量级工程定档）
const PARAPET_INSET = 0.15; // 望柱中线内缩（柱外缘平桥侧内收 0.075）
const MORTAR_JOINT = 0.94; // 拱圈块石切向占空比（0.06 系数 = 砌缝宽，放射缝语义）
const DECK_MIN_BUILDUP = 0.15; // 拱顶桥面构造层最小值（拱背顶 → 拱顶踏面——台阶账目取整基准）

/**
 * 景观桥形态定档（ArchitectureShapeProfile 契约第六消费者——**组交集 +
 * 新三组消费**：Column 全双〔望柱语义位移——结构承重柱 → 栏杆立柱，截面由
 * 石栏杆厂家规格谱定档〕+ Arch/Bridge/Parapet 新三组全 10 字段〔拱曲线
 * 结构语言首证承载位〕；契约只定参数位，全部数值依据与本注释为资产私有——
 * 推导链见模块头「尺寸定档」段，Spec @1.0 §2 承重锚 → 字段映射逐值引注；
 * 对账记档见契约文件头第六消费者节）。
 */
export const GARDEN_BRIDGE_PROFILE: ArchitectureColumnProfile &
  ArchitectureArchProfile &
  ArchitectureBridgeProfile &
  ArchitectureParapetProfile = {
  // ── 望柱（Column 组语义位移位——截面消费石栏杆厂家规格谱）──
  columnWidth: 0.15, // #16 厂家「柱子 15*15cm」直陈
  columnDepth: 0.15, // 方柱（望柱方身主流——圆柱/雕饰柱身为变体轴记档）
  // ── 拱曲线（承重结构语言首证——矢跨比受力形制承重面）──
  span: 8.0, // 净跨径（#7 单孔 7–16m 实例簇主流偏低中位；「≤10m」常规上限内）
  rise: 2.2, // 净矢高（矢跨比 1/3.64 ∈ #8 传统陡拱 1/2–1/4 主消费带）
  archThickness: 0.4, // 拱圈径向厚（工程定档——#13 大跨 130cm 量级对照小跨缩档）
  // ── 桥面与桥台（跨空通行位 + 接地位）──
  deckWidth: 2.4, // 桥面全宽（#6 1.5–3m 常规带；净通行带 1.96 ≥ 梯道净宽 1.5）
  abutmentTopHeight: 1.55, // 桥台顶路面高（#19 抬高设栏谱位 + #12 嵌岸衔接）
  stepRise: 0.12, // 台阶级高（#5 ≤150 强条 + Q3 直证 10–15cm）
  stepRun: 0.34, // 台阶踏面（#5 ≥300 强条 + Q3 直证 35–50 宽扁档）
  // ── 石栏杆（临空防护位——栏高安全锚承重）──
  parapetHeight: 1.08, // 栏杆高 = 寻杖顶（#1 ≥1.05 临空强条 + #16 柱高 1–1.2 档）
  postSpacing: 1.6, // 望柱中心距设计档（#15 1.2–2m 带内中位——均布 + 踏面吸附工程化）
  panelThickness: 0.08, // 栏板厚（#16「栏板厚度 7-8 公分」直陈）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_garden_bridge',
  name: '景观桥',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（廊架/岗亭/配电柜/亭/连廊同栏）
  tags: ['建筑', '景观桥', '石拱桥', '园桥', 'garden bridge'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放；scaleJitter 0 显式声明 = 跨径/矢跨比/台阶模数/栏高是身份承重面
  // 不做缩放抖动（廊架/连廊同型先例）；石材色相不漂（双卡域固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第六消费者（T028.6——既有值零新增：廊架/岗亭/配电柜/亭/连廊同值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '青灰', swatch: '#8d908b' }, // swatch 与桥身默认卡底色同源（STONE_PRESETS default 行）
    { id: 'marble-white', label: '汉白玉', swatch: '#dcd6c8' }, // 白/暖白副卡（Spec #24 双卡域）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 3.87, max: 3.87 }, widthRange: { min: 9.5, max: 9.5 } }, // 细模包围盒实测（高 3.87 = 拱顶平台柱帽顶 / 宽 = X 9.50 桥全长）
  triangleCount: 1376, // 实数 = 单档结构计数（桥身石面组 464 + 石栏杆组 912，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——两组底材
  // 同值同变整桥换石材；params.seed 不消费——静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const stoneColor = STONE_PRESETS[card] ?? STONE_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = GARDEN_BRIDGE_PROFILE;

  // ── 派生几何参数（台阶账目精确闭合：拱顶桥面 = 台顶 + 级数×级高）──
  const halfSpan = p.span / 2; // 净跨半长（拱脚 ±4.0）
  const stepCount = Math.round((p.rise + p.archThickness + DECK_MIN_BUILDUP - p.abutmentTopHeight) / p.stepRise); // 台阶级数/侧（10——拱背顶 + 构造层最小值起算取整）
  const crownDeck = p.abutmentTopHeight + stepCount * p.stepRise; // 拱顶桥面（2.75）
  const slopeRun = stepCount * p.stepRun; // 台阶水平总长（3.4）
  const platformHalf = halfSpan - slopeRun; // 拱顶平台半宽（0.6）
  const totalRun = halfSpan + ABUTMENT_RUN; // 桥全长半长（4.75）
  const R_IN = (halfSpan * halfSpan + p.rise * p.rise) / (2 * p.rise); // 拱腹线半径（4.736——净跨 × 净矢反解）
  const ARC_CY = p.rise - R_IN; // 拱弧圆心 y（−2.536——起拱线下方，圆心角 < 90° 圆弧截段）
  const R_OUT = R_IN + p.archThickness; // 拱背线半径（5.136）

  // 桥面顶高（踏面/平台/走道——望柱吸附与栏板段基准）
  const deckTopAt = (x: number): number => {
    if (Math.abs(x) >= halfSpan) return p.abutmentTopHeight; // 桥台走道
    if (Math.abs(x) <= platformHalf) return crownDeck; // 拱顶平台
    const stepIndex = Math.floor((halfSpan - Math.abs(x)) / p.stepRun) + 1; // 所在台阶级（1..stepCount）
    return p.abutmentTopHeight + stepIndex * p.stepRise;
  };

  const bodyParts: THREE.BufferGeometry[] = []; // 桥身石面组（Extrude + 拱圈块石）
  const railParts: THREE.BufferGeometry[] = []; // 石栏杆组

  // ── 桥身体量（纵剖轮廓 Extrude：拱背弧底 × 台阶桥面 × 桥台端面）────
  const pts: THREE.Vector2[] = [];
  pts.push(new THREE.Vector2(-totalRun, 0)); // 左桥台底角
  const PHI_OUT_MAX = Math.acos(-ARC_CY / R_OUT); // 拱背弧与 y=0 交点角（60.42°）
  for (let j = 0; j <= ARC_SAMPLES; j++) {
    const phi = -PHI_OUT_MAX + (j / ARC_SAMPLES) * 2 * PHI_OUT_MAX;
    pts.push(new THREE.Vector2(R_OUT * Math.sin(phi), ARC_CY + R_OUT * Math.cos(phi)));
  } // 拱背弧 25 点——弧端点即 (±4.467, 0)，底边由弧端点直接承接（无重复顶点）
  pts.push(new THREE.Vector2(totalRun, 0), new THREE.Vector2(totalRun, p.abutmentTopHeight)); // 右桥台底 → 端面上行
  pts.push(new THREE.Vector2(halfSpan, p.abutmentTopHeight)); // 走道顶内边
  for (let i = 1; i <= stepCount; i++) {
    pts.push(new THREE.Vector2(halfSpan - (i - 1) * p.stepRun, p.abutmentTopHeight + i * p.stepRise)); // 立面上行
    pts.push(new THREE.Vector2(halfSpan - i * p.stepRun, p.abutmentTopHeight + i * p.stepRise)); // 踏面内行
  } // 末点 = (+0.60, 2.75) 平台右沿
  pts.push(new THREE.Vector2(-platformHalf, crownDeck)); // 平台左沿
  for (let i = stepCount; i >= 1; i--) {
    pts.push(new THREE.Vector2(-(halfSpan - i * p.stepRun), p.abutmentTopHeight + (i - 1) * p.stepRise)); // 立面下行
    pts.push(new THREE.Vector2(-(halfSpan - (i - 1) * p.stepRun), p.abutmentTopHeight + (i - 1) * p.stepRise)); // 踏面向 −x
  } // 末点 = (−4.0, 1.67)
  pts.push(new THREE.Vector2(-halfSpan, p.abutmentTopHeight), new THREE.Vector2(-totalRun, p.abutmentTopHeight)); // 走道顶 → 左端面
  const bodyShape = new THREE.Shape(pts);
  const body = new THREE.ExtrudeGeometry(bodyShape, { depth: p.deckWidth, bevelEnabled: false });
  body.translate(0, 0, -p.deckWidth / 2); // 桥宽居中 Z
  bodyParts.push(body);

  // ── 拱圈块石环（16 楔形段——径向 Box 沿圆弧摆位，放射砌缝；段环延伸至
  //    起拱线落地——**内缘落地角**（拱腹弧 y=0 交点）：段端面径向平面的外缘
  //    角点 y≈0.21 全部 ≥0（若取中线落地角则外缘角点沉入 y<0 破 minY=0 就位
  //    锚——探针实测 −0.092 后修正），拱脚贴地就位语义，裁量②）──
  const R_MID = R_IN + p.archThickness / 2; // 拱圈中线半径
  const PHI_MID_MAX = Math.acos(-ARC_CY / R_IN); // 拱腹弧 y=0 交点角（57.63°——内缘落地）
  const chordMid = 2 * R_MID * Math.sin(PHI_MID_MAX / ARCH_SEGMENTS); // 中线弦长
  const blockLen = chordMid * MORTAR_JOINT; // 块石切向长（留砌缝）
  for (let i = 0; i < ARCH_SEGMENTS; i++) {
    const phi = -PHI_MID_MAX + ((i + 0.5) * 2 * PHI_MID_MAX) / ARCH_SEGMENTS;
    const block = new THREE.BoxGeometry(blockLen, p.archThickness, p.deckWidth);
    block.translate(0, R_MID, 0); // 局部：中线弧上（圆心系）
    block.rotateZ(phi); // 径向摆位
    block.translate(0, ARC_CY, 0); // 移入世界（圆心 y）
    bodyParts.push(block.toNonIndexed()); // 与 Extrude（非索引）属性集对齐
  }

  // ── 望柱位（沿桥面线弧长均布 + 踏面中点吸附——postSpacing 设计档消费）──
  const slopeLen = Math.hypot(slopeRun, crownDeck - p.abutmentTopHeight); // 台阶斜段长（3.606）
  const platformLen = 2 * platformHalf; // 拱顶平台长（1.2）
  const deckLineLen = 2 * (ABUTMENT_RUN + slopeLen) + platformLen; // 桥面线全长（9.911）
  const pointAtS = (s: number): { x: number; y: number } => {
    if (s <= ABUTMENT_RUN) return { x: -totalRun + s, y: p.abutmentTopHeight }; // 左走道
    if (s <= ABUTMENT_RUN + slopeLen) {
      const u = (s - ABUTMENT_RUN) / slopeLen; // 左斜段
      return { x: -halfSpan + u * slopeRun, y: p.abutmentTopHeight + u * stepCount * p.stepRise };
    }
    if (s <= ABUTMENT_RUN + slopeLen + platformLen) return { x: -platformHalf + (s - ABUTMENT_RUN - slopeLen), y: crownDeck }; // 平台
    if (s <= 2 * (ABUTMENT_RUN + slopeLen) + platformLen - ABUTMENT_RUN) {
      const u = (s - ABUTMENT_RUN - slopeLen - platformLen) / slopeLen; // 右斜段
      return { x: platformHalf + u * slopeRun, y: crownDeck - u * stepCount * p.stepRise };
    }
    return { x: halfSpan + (s - (2 * (ABUTMENT_RUN + slopeLen) + platformLen - ABUTMENT_RUN)), y: p.abutmentTopHeight }; // 右走道
  };
  const snapPostX = (x: number): number => {
    if (x <= -halfSpan) return -(halfSpan + ABUTMENT_RUN / 2); // 走道单元中点（桥头柱）
    if (x >= halfSpan) return halfSpan + ABUTMENT_RUN / 2;
    if (Math.abs(x) <= platformHalf) return 0; // 平台单元中点（跨中柱）
    const stepIndex = Math.floor((halfSpan - Math.abs(x)) / p.stepRun) + 1;
    return Math.sign(x) * (halfSpan - (stepIndex - 0.5) * p.stepRun); // 踏面中点
  };
  const postCount = Math.round(deckLineLen / p.postSpacing) + 1; // 7/侧（round(9.911/1.6)=6 段）
  const posts: { x: number; y: number }[] = [];
  for (let k = 0; k < postCount; k++) {
    const s = (k / (postCount - 1)) * deckLineLen;
    const raw = pointAtS(s);
    const sx = snapPostX(raw.x);
    posts.push({ x: sx, y: deckTopAt(sx) }); // 吸附后柱底 = 所在踏面/平台/走道顶
  }

  // ── 石栏杆（双侧：望柱竖直 + 地袱/栏板/寻杖随坡段倾斜——Q1 随弧起伏）──
  for (const side of [-1, 1]) {
    const zRail = side * (p.deckWidth / 2 - PARAPET_INSET); // 望柱中线 Z（±1.05）
    for (const post of posts) {
      const postBody = new THREE.BoxGeometry(p.columnWidth, POST_HEIGHT, p.columnDepth);
      postBody.translate(post.x, post.y + POST_HEIGHT / 2, zRail);
      railParts.push(postBody.toNonIndexed());
      const postCap = new THREE.BoxGeometry(POST_CAP_SIZE, POST_CAP_HEIGHT, POST_CAP_SIZE);
      postCap.translate(post.x, post.y + POST_HEIGHT + POST_CAP_HEIGHT / 2, zRail);
      railParts.push(postCap.toNonIndexed());
    }
    for (let k = 0; k + 1 < posts.length; k++) {
      const a = posts[k];
      const b = posts[k + 1];
      const angle = Math.atan2(b.y - a.y, b.x - a.x); // 段随坡倾角
      const segLen = Math.hypot(b.x - a.x, b.y - a.y);
      const panelLen = segLen - p.columnWidth; // 栏板/寻杖柱间净长（两端嵌柱）
      // 地袱（通长地梁——穿柱下连续）
      const plinth = new THREE.BoxGeometry(segLen, PLINTH_HEIGHT, PLINTH_WIDTH);
      plinth.translate(segLen / 2, PLINTH_HEIGHT / 2, 0);
      plinth.rotateZ(angle);
      plinth.translate(a.x, a.y, zRail);
      railParts.push(plinth.toNonIndexed());
      // 栏板（实体板——嵌地袱 0.02，板顶 0.98 与寻杖底相接）
      const panel = new THREE.BoxGeometry(panelLen, RAIL_PANEL_HEIGHT, p.panelThickness);
      panel.translate(segLen / 2, 0.13 + RAIL_PANEL_HEIGHT / 2, 0);
      panel.rotateZ(angle);
      panel.translate(a.x, a.y, zRail);
      railParts.push(panel.toNonIndexed());
      // 寻杖（扶手圆杆——中心 = parapetHeight − 半径，杆顶 = 契约栏高）
      const rail = new THREE.CylinderGeometry(HANDRAIL_RADIUS, HANDRAIL_RADIUS, panelLen, 6);
      rail.rotateZ(Math.PI / 2); // 轴向局部 x'
      rail.translate(segLen / 2, p.parapetHeight - HANDRAIL_RADIUS, 0);
      rail.rotateZ(angle);
      rail.translate(a.x, a.y, zRail);
      railParts.push(rail.toNonIndexed());
    }
  }

  // ── 两段合并（同面部件预合并 → 材质面再组 = 2 groups 静态合批档）──
  //    栏杆组 Box/Cylinder 均转非索引（组内属性集一致）；桥身组 Extrude 本非索引
  const bodyGroup = mergeGeometries(bodyParts, false);
  const railGroup = mergeGeometries(railParts, false);
  for (const part of bodyParts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  for (const part of railParts) part.dispose();
  if (!bodyGroup || !railGroup) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Extrude/Box/Cylinder 非索引属性集应一致）`);
  const merged = mergeGeometries([bodyGroup, railGroup], true); // groups 顺序 = 输入顺序（0 桥身 / 1 栏杆）
  bodyGroup.dispose();
  railGroup.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质注入（Step 2 落定：两组同值同变〔整桥换石材〕——做法域按 Spec §5 石桥
  // 主调 Verified；底材为 Step 1 冻结值，跨卡底色走材质 uniform 共享 program）
  const stoneMain = createFacilityStoneCourseMaterial({ color: stoneColor, metalness: 0, roughness: 0.85 }); // 桥身条石砌筑面（preset 消费面①——bed joint 层理行/错缝竖缝/拱脚湿暗带，两级三级否决新键见配方注释）
  const stoneRail = createFacilityFineGrainMaterial({ color: stoneColor, metalness: 0, roughness: 0.8 }); // 栏杆细料石微光面（preset 消费面②——grain-fine 谱系直复用，做法域中性键第五消费者）
  return {
    geometry: merged,
    material: [stoneMain, stoneRail], // 0 桥身石面组 / 1 石栏杆组
  };
}
