/**
 * runtime/procedural/people/peopleShapeProfile —— 人物家族人体参数面**契约
 * （草案）**（T026.2 Step 1 创建 2026-10-30，D37 六步第 3 步；people Workflow
 * §Step 1——人物契约层需求 = simple-asset §1 明文分裂信号，本草案为该分裂的
 * 承载物）。
 *
 * 职责：人物（taxonomy family `people`，仅配大类 `character`）家族的 shapeProfile
 *      类型契约——自第一实例组（asset_people_standing / asset_people_walking /
 *      asset_people_worker，T026.2 行人/工作人员双身份三入口）的消费需求定字段集
 *      （D20.3 / D37——无投机字段；字段消费点 = people/peopleSkeleton.ts 关节链
 *      求解器〔比例位全消费 + 分件尺寸位全消费〕与 people/peopleBodyGeometry.ts
 *      分件网格生成〔分件尺寸位全消费〕，grep 可证）。人物 = 足底贴地 + 分件
 *      （头/躯干/四肢）+ 关节角姿态表的静态低模体（vs 车辆轮组接地 / 乔木分层
 *      生长）——与既有族契约的正交点：无形态槽随机路由（变体双轴 = 姿态/身份
 *      多资产 id ∥ 服装色 preset 卡——「有卡无形态族」语义经 meta.shapeFamily
 *      {size:1} 声明闸门承载，不进本契约）、无 rng 消费（静态姿态确定性直构——
 *      槽间恒等纪律在人物域退化为「单槽即恒等」，第二消费者起再评）、无 SDF/
 *      风动/季相（实心体、静态帧；面部留白 = 写实低模风格档真值，不做个体人像/
 *      人脸识别语义——伦理边界见 pedestrian-reference Spec §5）。
 *
 * 契约纪律（模块级承诺——草案期两档标注之一律取「候选」档，D37）：
 *   - **字段全标【家族共性候选】**：单样本组（行人/工作人员）不足以判定家族
 *     共性——字段机制语义为人物域共性读向候选（人体比例锚/分件/关节角姿态表
 *     为行人/工作人员/骑行者〔026.4 候选〕/坐姿人物共享的人体语言位）；第二
 *     家族成员真实消费后逐字段核验转正（【家族共性】/【工程设定】两档分化沿
 *     herb 契约先例），零字段结构改动为期望路径、谱位差异记档于对应字段注释
 *     （预期谱位：骑行姿态 = 髋屈角深屈 + 膝屈角中带 + 躯干前倾带上缘——
 *     候选期不预建断言）；
 *   - **数值零出现**——契约只定义字段结构 / 语义 / 类型与消费点；一切数值依据
 *     （Spec 人体测量锚、比例推导链、姿态角带、工程定档记录）留在资产 config
 *     （people/peopleConfigs.ts 三入口共享数值面 + 各入口模块头；organization.md
 *     §3 语义与数值分离）；
 *   - **颜色字段为零**（服装色归 preset 卡链资产私有域——D44 色值配方不入契约，
 *     结构性保证 preset 不进 profile；肤/发/鞋固定色同为资产 config 私有）；
 *   - 本文件只有类型与文档，零运行时——无工厂、无默认值对象、无常量。
 * 角度语义（姿态位全组统一）：以**度**存、生成器内换算弧度；人物面朝 +Z，
 *      矢状面 = YZ，关节角正方向逐字段在注释声明（屈曲/前摆为正——与 Spec
 *      姿态学表述同号）。
 *
 * 转正路径（D37 六步第 4 步起评）：候选消费者 = T026.2 三入口（本草案字段全
 *      消费）；后续消费者 = T003 人群散布（消费比例位散布尺度锚）/ 026.4 自行
 *      车骑行姿态（候选——姿态位谱位核验点）/ T005 行走动画（姿态表是静态帧
 *      参数位，动画 Runtime 在其上叠加时变——静态先行不丢动画位声明，
 *      people Workflow §2 分裂反查同则）。
 */

/**
 * 人体比例位（消费点 = peopleSkeleton 关节链求解——立姿关节高标定链：身高锚
 * 逐字段乘 H 得关节绝对高，段长自关节高差派生；比例锚是人物身份承重面——错
 * 头身比/肢体比例即卡通化/失真读感，Spec §2.2 身份带 7–8 头身）。
 */
export interface PeopleBodyProportions {
  /** 身高锚（米，立姿 stature）——全身尺度基准（bbox 高度基准 + 全部比例的
   *  归一基）。男女分布带（P5–P95）不进 build——变体 jitter 不进 build 纪律，
   *  比例身份承重同轿车 scaleJitter 0 逻辑。【家族共性候选】（连续） */
  height: number;
  /** 头身比（身高 / 头全高）——头部尺寸位的全高锚（错即卡通化）。【家族共性
   *  候选】（连续——身份带 7–8，写实低模不夸张档） */
  headToHeightRatio: number;
  /** 坐高比（坐高 / 身高）——躯干-下肢分界锚：髋关节高标定位（标定链 = 大腿 +
   *  小腿 + 踝高之和自洽于坐高，构建期守护）。【家族共性候选】（连续） */
  sittingHeightRatio: number;
  /** 会阴高比（会阴高 / 身高）——骨盆底/腿间分界（躯干 loft 底缘依据）。
   *  【家族共性候选】（连续） */
  crotchHeightRatio: number;
  /** 膝高比（胫骨点高 / 身高）——膝关节高标定位（小腿段上端）。【家族共性候选】
   *  （连续） */
  kneeHeightRatio: number;
  /** 肩线高比（立姿肩高 / 身高）——肩关节高标定位（躯干段上端 + 上肢链根）。
   *  【家族共性候选】（连续） */
  shoulderHeightRatio: number;
  /** 肘高比（立姿肘高 / 身高）——上臂长标定位（上肢下垂位肘关节高 = 肩线高 −
   *  上臂长；冗余由上臂:前臂比守护，见分件尺寸位）。【家族共性候选】（连续） */
  elbowHeightRatio: number;
}

/** 头部尺寸位（消费点 = peopleBodyGeometry 头/发网格——头全高由头身比承载，
 *  本组只承载横断面；面部留白 = 无五官细节建模，头 = 素色头块 + 发盖块）。 */
export interface PeopleHeadDimensions {
  /** 头宽比（头全宽 / 身高，冠状面横径）。【家族共性候选】（连续） */
  widthRatio: number;
  /** 头深比（头全深 / 身高，矢状面纵径）。【家族共性候选】（连续） */
  depthRatio: number;
  /** 发盖放大系数（发块相对头块的横断外扩比——发顶=身高顶不越界，生成器
   *  保证）。【家族共性候选】（连续） */
  hairScale: number;
}

/** 手部尺寸位（消费点 = peopleBodyGeometry 腕下掌块——手并入剪影：无指细节，
 *  单一掌块沿前臂方向延伸，肤层）。 */
export interface PeopleHandDimensions {
  /** 手长比（手长 / 身高，沿前臂方向）。【家族共性候选】（连续） */
  lengthRatio: number;
  /** 手宽比（手宽 / 身高，掌面横径）。【家族共性候选】（连续） */
  widthRatio: number;
}

/** 足部尺寸位（消费点 = peopleSkeleton 踝高标定 + peopleBodyGeometry 足块——
 *  足长由分件尺寸位 footLengthRatio 承载，本组承载其余足尺寸；足底贴地
 *  minY = 0 为人物域硬边界，不入参数位）。 */
export interface PeopleFootDimensions {
  /** 足宽比（足宽 / 身高）。【家族共性候选】（连续） */
  widthRatio: number;
  /** 踝高比（踝关节高 / 身高 = 足块高度标定链末端；小腿段长 = 膝高 − 踝高）。
   *  【家族共性候选】（连续） */
  ankleHeightRatio: number;
}

/**
 * 分件尺寸位（消费点 = peopleSkeleton 段长派生 + peopleBodyGeometry 分件
 * 网格——头/躯干/上肢×2/下肢×2/足/手的横断面与长比；肢体径（上臂/大腿圆柱
 * 半径）由肩宽/髋宽锚派生〔消费语义记档于生成器模块头〕，不设独立字段）。
 */
export interface PeoplePartDimensions {
  /** 最大肩宽比（三角肌间剪影宽 / 身高）——剪影肩宽锚（bbox 宽度 = 本值 × 身高，
   *  男女差异 config 承载）。【家族共性候选】（连续） */
  maxShoulderWidthRatio: number;
  /** 髋最大宽比（髋最大宽 / 身高）——剪形臀宽锚 + 骨盆块宽依据（男女差异
   *  config 承载）。【家族共性候选】（连续） */
  hipWidthRatio: number;
  /** 上臂:前臂长比——前臂段派生依据（上臂长自肩线高−肘高标定，前臂 = 上臂 /
   *  本比）。【家族共性候选】（连续） */
  upperArmForearmRatio: number;
  /** 大腿:小腿长比——冗余校验位：大腿/小腿长自坐高/膝高/踝高标定链派生，本比
   *  为构建期一致性守护（错档即比例身份失真——轿车「悬置冗余」同型先例）+
   *  测试锁。【家族共性候选】（连续） */
  thighShankRatio: number;
  /** 足长比（足长 / 身高，行进向）。【家族共性候选】（连续） */
  footLengthRatio: number;
  /** 头部尺寸位。【家族共性候选】 */
  head: PeopleHeadDimensions;
  /** 手部尺寸位。【家族共性候选】 */
  hand: PeopleHandDimensions;
  /** 足部尺寸位。【家族共性候选】 */
  foot: PeopleFootDimensions;
}

/**
 * 单侧肢关节角表（消费点 = peopleSkeleton 股骨/腿链与臂链正向求解——左右独立
 * 定值承载不对称姿态：站立微差 ±1–2°、行走对侧协调）。矢状角全组以度存、
 * 屈曲/前摆为正（与 Spec 姿态学表述同号）；生成器内换算弧度。
 */
export interface PeopleLimbJointAngles {
  /** 肩摆角（肩关节矢状摆，前摆为正）——臂链根角。【家族共性候选】（连续） */
  shoulderSwingDeg: number;
  /** 肘屈角（肘关节屈曲，前臂向上臂前方屈为正）——臂链二段角。【家族共性
   *  候选】（连续） */
  elbowFlexDeg: number;
  /** 髋摆角（髋关节矢状摆，屈曲/腿前迈为正；后伸为负）——腿链根角。【家族
   *  共性候选】（连续） */
  hipSwingDeg: number;
  /** 膝屈角（膝关节屈曲，小腿向大腿后侧屈为正）——腿链二段角。【家族共性
   *  候选】（连续） */
  kneeFlexDeg: number;
  /** 足角（足纵轴绝对俯仰，水平基准、趾上为正；站立贴地 = 0，行走后蹬趾离地
   *  为负——绝对角语义回避踝关节相对角换算歧义）。【家族共性候选】（连续） */
  footPitchDeg: number;
  /** 足外开角（足绕踝垂直轴外撇，度；站立协议位 = 双足小开角，行走 = 小外开）。
   *  【家族共性候选】（连续） */
  footYawDeg: number;
}

/**
 * 姿态参数位（消费点 = peopleSkeleton 全姿态求解——站立/行走两姿态值表 =
 * peopleConfigs STANDING_POSE / WALKING_POSE〔数值留 config，Spec §3 引注〕；
 * 静态帧参数位，T005 行走动画在其上叠加时变——动画位声明不丢失）。
 */
export interface PeoplePoseProfile {
  /** 左侧肢关节角表（人物面朝 +Z 时世界 +X 侧）。【家族共性候选】 */
  left: PeopleLimbJointAngles;
  /** 右侧肢关节角表。左右独立定值承载不对称（站立微差/行走对侧协调）。
   *  【家族共性候选】 */
  right: PeopleLimbJointAngles;
  /** 躯干前倾角（骨盆中心上方整体前倾，前倾为正；直立 = 0）。【家族共性
   *  候选】（连续） */
  torsoLeanDeg: number;
}

/**
 * 人物家族 shapeProfile：两组扁平 extends 合并（字段访问路径扁平——
 * profile.height / profile.maxShoulderWidthRatio 直读；vehicle 契约同构）。
 * 首实例组的定档值、Spec 推导与实测校准记录见 people/peopleConfigs.ts 与
 * 各资产入口模块头（本契约只定字段语义与纪律，不落数值）；preset 为 preset
 * 维消费位——**零契约字段**（preset 不进 profile = 跨卡 rng/几何恒等的结构性
 * 保证，schema 层面无 preset 寻址路径）。
 */
export interface PeopleShapeProfile extends PeopleBodyProportions, PeoplePartDimensions {}
