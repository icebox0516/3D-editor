/**
 * runtime/procedural/people/peopleConfigs —— 人物家族共享数值面（T026.2 Step 1
 * 创建 2026-10-30）。
 *
 * 职责：PeopleShapeProfile 草案契约的第一实例组消费数值 + 站立/行走两姿态值表
 *      + 便装服装卡值——三入口（standing / walking / worker）共享的男性比例
 *      Profile、站立姿态表与便装卡组单源落此（多资产共享 config 的物种表先例
 *      = tree/speciesRegistry；worker 专属制服卡组归其入口文件私有）。
 *      **一切数值依据在本模块与各入口模块头，契约文件零数值**（organization.md
 *      §3 语义与数值分离）。
 *
 * 数值依据（Spec @1.0 docs/research/pedestrian-reference.md，消费摘要 §2/§3）：
 *      男性 P50 = GB 10000-88 转载簇（§2.1/§2.3，终审 Verified）；女性 P50 身高
 *      1570 + 肩/髋宽（§2.3）；女比例链近似男链（§2.4 记档——女坐高/会阴高
 *      P50 公开文本未达，Inferred 近似不阻塞）。
 *
 * 比例推导链（全部锚自 Spec §2.4「H → 头全高 0.133H → 坐高段 0.541H →
 *      会阴分界 0.471H → 膝 0.265H → 肩线 0.814H → 肘 0.610H」；关节高链
 *      大腿 + 小腿 + 踝高 = 坐高段自洽：0.2765 + 0.2199 + 0.0447 = 0.5411）：
 *      - 坐高 908/1678 = 0.5411 → 髋关节高（大腿 465 + 小腿 369 + 踝 75 = 909
 *        自洽，毫米级舍入差由构建期守护容差吸收）；
 *      - 膝（胫骨点）444/1678 = 0.2646；踝 75/1678 = 0.0447（444 − 369 反解）；
 *      - 肩线 1367/1678 = 0.8145；肘 1024/1678 = 0.6103 → 上臂 = 0.2042，
 *        前臂 = 0.2042 / 1.32 = 0.1547（上臂:前臂 = 313/237 = 1.32，§2.3）；
 *      - 大腿:小腿 = 465/369 = 1.26（冗余守护位，派生链 0.2765/0.2199 = 1.2574
 *        落 ±0.01 容差内）；
 *      - 头身比 7.5（§2.2 设计锚，身份带 7–8）；
 *      - 足长 272/107（男）/251/98（女）（§2.3 Single-source——低模足并入
 *        剪影非比例链主承重位，记档采用）；
 *      - 头宽/头深/手长手宽 = 工程定档（GB 头部表与手长公开文本未达 §2.4
 *        Unknown 记档；取人体测量常识带中值）。
 *
 * 姿态表依据：站立 = GB 立姿测量协议（§3.1：直立、双臂下垂、双足前端分开约
 *      45°——取每足外开 18°〔合计 36°，协议带下沿的自然感读向〕+ 左右 ±1–2°
 *      微差〔§3.1「人群非阅兵语义」〕）；行走 = 瞬间静止帧关节角带（§3.2/§3.3，
 *      逐角引注见 WALKING_POSE 行内）。
 *
 * 边界：纯数值常量模块，零几何零材质；三入口消费（standing/worker 消费男性
 *      Profile + 站立表，walking 消费女性 Profile + 行走表）；数值演化走各入口
 *      任务记档，不进契约文件。
 */
import type { PeoplePoseProfile, PeopleShapeProfile } from './peopleShapeProfile';

/**
 * 男性 P50 比例定档（standing / worker 共享——双身份同男性锚，身高 1.678 =
 * GB 10000-88 男 18–60 P50；分布带 P5–P95 1.58–1.78 不进 build〔变体 jitter
 * 不进 build 纪律，比例身份承重 = scaleJitter 0〕）。
 */
export const MALE_PROFILE: PeopleShapeProfile = {
  // ── 人体比例位（Spec §2.1/§2.3/§2.4 锚，推导链见模块头）──
  height: 1.678, // 男 P50 1678mm（承重带 1583–1775 的中位锚）
  headToHeightRatio: 7.5, // §2.2 设计锚（身份带 7–8，写实低模不夸张）
  sittingHeightRatio: 0.5411, // 坐高 908/1678（髋关节高标定）
  crotchHeightRatio: 0.4709, // 会阴高 790/1678（躯干 loft 底缘）
  kneeHeightRatio: 0.2646, // 胫骨点高 444/1678（膝关节标定）
  shoulderHeightRatio: 0.8145, // 立姿肩高 1367/1678
  elbowHeightRatio: 0.6103, // 立姿肘高 1024/1678（上臂长标定端）
  // ── 分件尺寸位（Spec §2.3/§2.4 + 工程定档）──
  maxShoulderWidthRatio: 0.2569, // 最大肩宽 431/1678 = 25.69%（剪影肩宽锚）
  hipWidthRatio: 0.1824, // 髋最大宽 306/1678 = 18.24%（剪形臀宽锚）
  upperArmForearmRatio: 1.32, // 上臂:前臂 = 313/237
  thighShankRatio: 1.26, // 大腿:小腿 = 465/369（冗余守护位）
  footLengthRatio: 0.1621, // 足长 272/1678（Single-source 采用记档）
  head: {
    widthRatio: 0.092, // 头宽工程定档（GB 头部表未达，常识带中值）
    depthRatio: 0.113, // 头深工程定档（同上）
    hairScale: 1.05, // 发盖外扩（发顶 = 身高顶，生成器保证不越界）
  },
  hand: {
    lengthRatio: 0.107, // 手长 ~18cm 常识带（手长公开文本未达）
    widthRatio: 0.05, // 手宽 ~8.4cm 常识带
  },
  foot: {
    widthRatio: 0.0638, // 足宽 107/1678
    ankleHeightRatio: 0.0447, // 踝高 75/1678（444 − 369 反解）
  },
};

/**
 * 女性 P50 比例定档（walking 消费——身高 1.570 与男 1.678 的女/男比 0.936 ∈
 * 0.93–0.94 承重带〔§2.1〕实现入口间覆盖；比例链近似男链 §2.4 记档，仅肩/髋
 * 宽与足尺寸按女 P50 分化：肩 397/1570 = 25.29%、髋 317/1570 = 20.19%
 * 〔§2.3——女髋比高于男为剪影性别差异主承载〕）。
 */
export const FEMALE_PROFILE: PeopleShapeProfile = {
  ...MALE_PROFILE, // 比例链共享（女坐高/会阴高/膝高 P50 未达——男链近似，§2.4）
  height: 1.570, // 女 P50 1570mm（女/男身高比 0.936 ∈ 0.93–0.94）
  maxShoulderWidthRatio: 0.2529, // 最大肩宽 397/1570 = 25.29%（女）
  hipWidthRatio: 0.2019, // 髋最大宽 317/1570 = 20.19%（女——宽于男）
  footLengthRatio: 0.1599, // 足长 251/1570（女）
  foot: { widthRatio: 0.0624, ankleHeightRatio: 0.0447 }, // 足宽 98/1570（女）；踝高沿男链
};

/**
 * 站立静止帧姿态表（standing / worker 共享；Spec §3.1 GB 立姿协议 + 微差）：
 * 直立、双臂自然下垂（微摆 ±2° 内）、肘微屈 6–8°（解剖学自然位非立正位）、
 * 双足外开 18°（协议 45° 带下沿）、左右 ±1° 微差（「人群非阅兵」§3.1 Inferred）、
 * 躯干直立 0°。
 */
export const STANDING_POSE: PeoplePoseProfile = {
  left: {
    shoulderSwingDeg: 2, // 左臂微前（微差）
    elbowFlexDeg: 6, // 自然微屈
    hipSwingDeg: 1, // 左腿微前（微差）
    kneeFlexDeg: 3, // 微屈（非锁直僵硬）
    footPitchDeg: 0, // 全足掌贴地（支撑语义）
    footYawDeg: 18, // 外开（协议 45° 合计的下沿）
  },
  right: {
    shoulderSwingDeg: -1, // 右臂微后（左右微差 ±1–2°）
    elbowFlexDeg: 8,
    hipSwingDeg: -1,
    kneeFlexDeg: 2,
    footPitchDeg: 0,
    footYawDeg: 18,
  },
  torsoLeanDeg: 0, // 直立
};

/**
 * 行走瞬间静止帧姿态表（walking 消费；Spec §3.2/§3.3 关节角带逐位落带）：
 * 帧 = 左腿前迈支撑（足掌平贴地）/ 右腿后蹬离地瞬间——单支撑帧。
 *      左（前·支撑）腿：髋屈 30°（§3.2 摆动相屈曲峰 ~30°、正常 ≥30）、膝屈
 *      12°（支撑腿近伸直 ≤20° §3.3 判据）、足角 0（平足贴地 = 支撑语义——
 *      前足足底为全 身最低点，贴地收口的基准）；
 *      右（后·蹬离）腿：髋后伸 −13°（§3.2 支撑相末期后伸 ~10° 带邻）、膝屈
 *      35°（§3.3 摆动腿膝屈 30–60° 带）、足角 −12°（趾离地后蹬相）——后足
 *      整体离地（趾尖高于前足足底 ~1.5cm、足心 ~8cm——拖行离地读向，非触地）；
 *      臂对侧协调（§3.3「左臂右腿」判据）：右臂前摆 30°（§3.2 前摆 30–35°）
 *      + 肘屈 38°（自然行走偏下带 ~30°+，§3.2 Inferred）；左臂后摆 −12°
 *      （后摆 ~15° 带邻）+ 肘屈 28°；
 *      躯干前倾 3°（≤5° §3.2 带）；双足小外开 8°（行进足迹自然外开）。
 * 步长读向：本表 + FEMALE_PROFILE 解得足心前后距 ≈0.44H ∈ 0.30–0.45H
 *      （§3.3 步长带；tests 以求解器实测锁带）。
 */
export const WALKING_POSE: PeoplePoseProfile = {
  left: {
    shoulderSwingDeg: -12, // 左臂后摆（~15° 带邻）
    elbowFlexDeg: 28, // 自然带
    hipSwingDeg: 30, // 前腿屈曲峰（~30°）
    kneeFlexDeg: 12, // 支撑腿近伸直（≤20°）
    footPitchDeg: 0, // 平足贴地（支撑——全身最低点基准）
    footYawDeg: 8, // 行进小外开
  },
  right: {
    shoulderSwingDeg: 30, // 右臂前摆（30–35°）——与左腿对侧协调
    elbowFlexDeg: 38, // 自然屈肘带（30°+ 偏上）
    hipSwingDeg: -13, // 后腿后伸（蹬离相）
    kneeFlexDeg: 35, // 摆动腿膝屈（30–60° 带）
    footPitchDeg: -12, // 趾离地（后蹬）
    footYawDeg: 8,
  },
  torsoLeanDeg: 3, // 微前倾（≤5°）
};

/**
 * 便装上装卡组（standing / walking 共享六卡；Spec §4.2 建议带直引——色名
 * 存在性 Verified × hex 建议带 Inferred；中性主导证据 = 黑白灰 55–65% 占比 +
 * 街景快筛深藏青/黑深灰/白浅灰主导簇）。default = 深藏青（街景快筛主导簇
 * #2A3548 直引——中性主导证据，任务书「深藏青或黑」定档取深藏青）。
 * 消费语义：只改上装基调面（0 组底色）；下装中性深固定不随卡变（D44 #1/#3）。
 */
export const CASUAL_UPPER_PRESETS: Record<string, number> = {
  default: 0x2a3548, // 深藏青（默认卡——街景快筛主导簇 Spec §4.2）
  black: 0x1c1f24, // 黑（§4.2 建议带）
  white: 0xe8eaec, // 白（浅灰白端）
  gray: 0x8c939b, // 中灰
  khaki: 0xb5a48a, // 卡其米
  blue: 0x4a5e78, // 低饱和蓝（牛仔带）
};

/** 便装卡浏览标签（meta.presets 同源——swatch 由入口自此派生） */
export const CASUAL_UPPER_PRESET_LABELS: Record<string, string> = {
  default: '深藏青',
  black: '黑',
  white: '白',
  gray: '中灰',
  khaki: '卡其米',
  blue: '低饱和蓝',
};
