/**
 * runtime/procedural/vehicle/vehicleShapeProfile —— 车辆家族车身参数面**契约
 * （草案）**（T026.1 Step 1 创建 2026-10-29，D37 六步第 3 步；vehicle Workflow
 * §Step 1——车身契约层需求 = simple-asset §1 明文分裂信号，本草案为该分裂的
 * 承载物）。
 *
 * 职责：车辆（机动车聚簇，taxonomy family `automobile`）家族的 shapeProfile
 *      类型契约——自第一实例轿车（asset_sedan，T026.1）的消费需求定字段集
 *      （D20.3 / D37——无投机字段；字段消费点 = 轿车资产入口
 *      ../assets/asset_sedan.asset.ts 的 SEDAN_PROFILE 常量与 build 几何实现，
 *      27 字段全消费、grep 可证）。车辆 = 轮组接地 + 底盘承载 + 三厢/单厢
 *      车壳轮廓 + 端部灯组分区的静态车体（vs 乔木分层生长 / 设施单件静态）——
 *      与既有两族契约的正交点：无形态槽随机路由（变体 = preset 车身色卡而非
 *      形态槽——「有卡无形态族」语义经 meta.shapeFamily {size:1} 声明闸门承载，
 *      不进本契约）、无 rng 消费（静态车体确定性直构，无种子掷骰面——槽间
 *      恒等纪律在车辆域退化为「单槽即恒等」，第二消费者起再评）、无 SDF/
 *      风动/季相（实心体、停放姿态）。
 * 契约纪律（模块级承诺——草案期两档标注之一律取「候选」档，D37）：
 *   - **字段全标【家族共性候选】**：单样本（轿车）不足以判定家族共性——
 *     字段机制语义为机动车聚簇共性读向候选（轮组/底盘/车壳三段/端部灯组为
 *     轿车/SUV/接驳车/货车共享的车身语言位）；SUV/接驳车/货车（T026 批二
 *     已规划第二消费者）真实消费后逐字段核验转正（【家族共性】/【工程设定】
 *     两档分化沿 herb 契约先例），零字段结构改动为期望路径、谱位差异记档于
 *     对应字段注释（预期谱位：货车 trunkRatio 高位 / SUV beltlineRatio 与
 *     rideHeight 高位 / 接驳车单厢三段比退化——候选期不预建断言）；
 *   - **数值零出现**——契约只定义字段结构 / 语义 / 类型与消费点；一切数值
 *     依据（Spec 尺寸域、比例锚推导、工程定档记录）留在资产 config（轿车 =
 *     ../assets/asset_sedan.asset.ts 模块头与 SEDAN_PROFILE 行内注释；
 *     organization.md §3 语义与数值分离）；
 *   - 本文件只有类型与文档，零运行时——无工厂、无默认值对象、无常量。
 * 边界：家族类型层，不进 ProceduralBuild 公共签名（build 只消费 preset/
 *      level，见资产入口文件）；比率字段语义基（车长/车宽/车高/轮径）在字段
 *      注释逐字段声明；角度字段以度存、弧度算（草案期无角度字段——第二消费
 *      者如需离地角/接近角再评）；**颜色字段为零**（车身色归 preset 卡链资产
 *      私有域——D44 色值配方不入契约，结构性保证 preset 不进 profile）。
 */

/**
 * 轮组（消费点 = 轿车 build 车轮/轮胎/轮毂/轮拱生成——轮径接地基准、轮距
 * 布局、轮拱开窗、轮毂亮面读向）。轮胎接地语义：轮组是整车唯一贴地基准
 * （minY = 轮胎接地点 = 0，vehicle Workflow §Step 1 硬边界——车轮不悬浮
 * 不切入地）。
 */
export interface VehicleWheelProfile {
  /** 整车轮径（含胎，米）——车轮/轮拱/接地基准的统一尺度锚；身份承重面
   *  （错轮径即「玩具车」读感——车高/轮径比、车长/轮径比为车型身份锚）。
   *  【家族共性候选】 */
  wheelDiameter: number;
  /** 胎宽（米）——轮胎宽度与轮拱内衬宽度依据。【家族共性候选】 */
  tireWidth: number;
  /** 轮距（左右轮心距，米）——车轮 Z 向布局；轮距/车宽为车身姿态承重比。
   *  【家族共性候选】 */
  trackWidth: number;
  /** 轮拱开窗半径 / 轮半径——轮拱包络略大于轮（开窗 +10–15% 间隙读向）的
   *  比率位。【家族共性候选】 */
  archRadiusRatio: number;
  /** 轮毂亮面半径 / 轮半径——中距「亮面辐条 × 深色胎侧」对比读向的亮环
   *  尺寸位。【家族共性候选】 */
  rimRadiusRatio: number;
  /** 轮辐条数——轮毂辐条拓扑。【结构计数类：档间/槽间恒等】（辐条数 ×
   *  轮数 = 辐条面数结构性来源）。【家族共性候选】 */
  spokeCount: number;
}

/**
 * 底盘与整车包络（消费点 = 轿车 build 车体 loft 的长宽高/轴距悬置布局/离地
 * 间隙——整车包围盒与比例身份的参数基）。
 */
export interface VehicleChassisProfile {
  /** 车长（米，整车水平纵向包络）。【家族共性候选】（连续——车型体量差异
   *  轴主载体之一） */
  length: number;
  /** 车宽（米，整车水平横向包络——车身侧围最宽处，不含后视镜外伸的规格口径；
   *  后视镜微出为工程裁量，数值依据留资产 config）。【家族共性候选】（连续） */
  width: number;
  /** 车高（米，地面至车顶——整车垂向包络）。【家族共性候选】（连续） */
  height: number;
  /** 轴距（米，前后轴心距）——车长比例身份锚（轴距/车长承重带）。
   *  【家族共性候选】（连续） */
  wheelbase: number;
  /** 前悬（米，前轴心至车头端）——前后悬置布局（与 rearOverhang 独立定档，
   *  length = wheelbase + frontOverhang + rearOverhang 的冗余由资产侧构建期
   *  一致性守护锁定——轿车先例 = asset_sedan 定档互恰校验）。【家族共性候选】
   *  （连续） */
  frontOverhang: number;
  /** 后悬（米，后轴心至车尾端）。【家族共性候选】（连续） */
  rearOverhang: number;
  /** 离地间隙（米，下车体底面高）——底盘姿态（SUV/轿车谱位差异轴候选）。
   *  【家族共性候选】（连续） */
  rideHeight: number;
}

/**
 * 车壳三厢轮廓（消费点 = 轿车 build 下车体 loft 剪影 + 温室（greenhouse）
 * loft + DLO 玻璃带——三厢分段台阶剪影 / 低矮长轴比例带的参数基）。三段比
 * 为身份承重面：三箱分段（机舱/乘员舱/行李箱）+ 腰线 + DLO 带是中距可辨
 * 三特征之二。
 */
export interface VehicleShellProfile {
  /** 机舱段 / 车长（前保险杠端至风挡下沿 cowl 的分段比）。三段比候选谱位：
   *  单厢车（接驳车）机舱段退化低位——第二消费者再评退化表达。
   *  【家族共性候选】（连续——三段比差异轴载体） */
  hoodRatio: number;
  /** 乘员舱段 / 车长（cowl 至 C 柱基/行李箱台阶的分段比）。【家族共性候选】
   *  （连续） */
  cabinRatio: number;
  /** 行李箱段 / 车长（C 柱基至车尾端的分段比；三段比之和 = 1 由资产侧
   *  定档一致性保证）。【家族共性候选】（连续） */
  trunkRatio: number;
  /** 腰线高 / 车高（侧围上缘肩线位——下车体 loft 侧缘上端基准）。
   *  【家族共性候选】（连续） */
  beltlineRatio: number;
  /** DLO 玻璃带高 / 车高（腰线至顶棚侧沿的侧窗带垂向幅度——温室侧沿
   *  railDrop 的推导基）。【家族共性候选】（连续） */
  dloBandRatio: number;
  /** 顶棚半宽 / 车宽半（温室 tumblehome 上端收窄位——车顶 vs 侧围的
   *  宽差比）。【家族共性候选】（连续） */
  roofHalfWidthRatio: number;
  /** 车头端平面收窄比（端部半宽 / 最大半宽——plan 视图车头收窄圆角）。
   *  【家族共性候选】（连续） */
  planTaperFrontRatio: number;
  /** 车尾端平面收窄比（同上，车尾端——前后独立定档）。【家族共性候选】
   *  （连续） */
  planTaperRearRatio: number;
  /** 风挡水平跨 / 车长（cowl 至顶棚前沿的 A 柱斜度——温室前剪影）。
   *  【家族共性候选】（连续） */
  windshieldRunRatio: number;
  /** 后风挡/C 柱水平跨 / 车长（顶棚后沿至行李箱台阶——三厢台阶剪影的
   *  后段斜度）。【家族共性候选】（连续） */
  rearGlassRunRatio: number;
}

/**
 * 端部灯组分区（消费点 = 轿车 build 头灯/尾灯摆放——车身两端深色/高光
 * 分区点位；近景保留项，中距读向 = 端部分区点）。灯腔造型（泪滴形/贯串式）
 * 归资产侧几何实现，本组只承载分区点位与占位尺寸的参数位。
 */
export interface VehicleLampProfile {
  /** 头灯中心高 / 车高。【家族共性候选】（连续） */
  headlampHeightRatio: number;
  /** 尾灯中心高 / 车高。【家族共性候选】（连续） */
  taillampHeightRatio: number;
  /** 灯组宽 / 车宽（单侧灯横向占位）。【家族共性候选】（连续） */
  lampWidthRatio: number;
  /** 灯组高 / 车高（单灯垂向占位）。【家族共性候选】（连续） */
  lampHeightRatio: number;
}

/**
 * 车辆家族 shapeProfile：四个扁平组 extends 合并（字段访问路径扁平——
 * profile.wheelDiameter 等直读；herb 契约同构）。首实例（轿车）的定档值、
 * Spec 推导与实测校准记录见 ../assets/asset_sedan.asset.ts（本契约只定
 * 字段语义与纪律，不落数值）；preset 为 preset 维消费位——**零契约字段**
 * （preset 不进 profile = 跨卡 rng/几何恒等的结构性保证，schema 层面无
 * preset 寻址路径）。
 */
export interface VehicleShapeProfile
  extends VehicleWheelProfile,
    VehicleChassisProfile,
    VehicleShellProfile,
    VehicleLampProfile {}
