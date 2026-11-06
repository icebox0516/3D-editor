/**
 * runtime/procedural/architecture/pergolaShapeProfile —— 建筑件域（构件组合
 * 构筑物）家族参数面**契约（草案）**（T028.1 Step 1 创建 2026-11-06，D37 六步
 * 第 3 步；architecture Workflow §Step 1——构件契约层需求 = simple-asset §1
 * 明文分裂信号，本草案为该分裂的承载物）。
 *
 * 职责：建筑件（taxonomy family `structure`，配大类 `architecture`——T028.1
 *      双值首例）家族的 shapeProfile 类型契约——字段集自第一实例（asset_pergola
 *      廊架，T028.1 建筑件域首例）的消费需求定档（D20.3 / D37——无投机字段；
 *      字段消费点 = ../assets/asset_pergola.asset.ts 的 PERGOLA_PROFILE 常量
 *      与 build 构件阵列生成，grep 可证）。建筑件 = 柱列接地 + 梁格栅分层
 *      骨架 + 人可通行净空的静态构筑物（vs 车辆轮组接地 / 乔木分层生长 /
 *      设施单体静态）——与既有族契约的正交点：**构件间关系约束位是本域身份
 *      承重面**（净高/柱距/架深/格栅间距四域——人体工程学尺度锚承重，错尺度
 *      即失真）；无形态槽随机路由（变体 = preset 色卡——「有卡无形态族」语义
 *      经 meta.shapeFamily {size:1} 声明闸门承载，不进本契约）；无 rng 消费
 *      （静态构筑物确定性直构——槽间恒等纪律在建筑件域退化为「单槽即恒等」，
 *      第二消费者起再评）；无 SDF/风动/季相（实心构件、静态）。
 *
 * 契约纪律（模块级承诺——草案期两档标注之一律取「候选」档，D37）：
 *   - **字段全标【家族共性候选】**：单样本（廊架）不足以判定家族共性——字段
 *     机制语义为建筑件域共性读向候选（柱/梁/格栅/檩/框架/连接件为廊架/岗亭/
 *     亭/连廊/景墙/门架等构件组合构筑物共享的结构语言位）；第二家族成员
 *     （岗亭/亭/连廊为转正候选，T028 成员清单）真实消费后逐字段核验转正
 *     （【家族共性】/【工程设定】两档分化沿 vehicle 契约先例），零字段结构
 *     改动为期望路径、谱位差异记档于对应字段注释（候选期不预建断言）；
 *   - **数值零出现**——契约只定义字段结构 / 语义 / 类型与消费点；一切数值
 *     依据（Spec 尺度锚、规范带、工程定档记录）留在资产 config
 *     （../assets/asset_pergola.asset.ts 的 PERGOLA_PROFILE 与模块头；
 *     organization.md §3 语义与数值分离——第一实例的 Spec 数值是证据不是
 *     家族真理，后续建筑件以自己的 Reference Spec〔D26〕为数值依据）；
 *   - **颜色字段为零**（木色/金属灰归 preset 卡链资产私有域——D44 色值配方
 *     不入契约，结构性保证 preset 不进 profile）；
 *   - 本文件只有类型与文档，零运行时——无工厂、无默认值对象、无常量。
 * 语义基（全组统一）：长度字段以米存；截面字段 = 宽（水平面法向）× 高（竖直）
 *      沿构件长轴正交分解；截面与间距字段注释中的现实带（净高 ≥2.2、格栅
 *      中心距 0.2–0.45 等）为域语义说明与资产 config 定档依据的锚点引用，
 *      非契约数值。
 * 草案期命名记档：文件名 = 首例资产前缀（pergola*——organization §2.2 资产
 *      前缀强约束，草案期不占家族名）；接口名 = ArchitectureShapeProfile
 *      （域语义名，简报沿 vehicle/people 域先例口径）。转正时（D37 六步第
 *      6 步）随家族裁定定稿命名与文件归属，改名 = 纯机械迁移。
 */

/**
 * 框架布局（消费点 = 资产 build 柱列/梁位摆布与通道空间生成——开间延展、
 * 双排柱列、通行净空是建筑件体量身份面；四字段中三个为构件间关系约束位）。
 */
export interface ArchitectureFrameProfile {
  /** 开间数（柱列延展段数；每排柱数 = bays + 1）——柱列节奏（多开间韵律）为
   *  中距身份面；柱列总长 = bays × columnSpacing。【家族共性候选】（连续） */
  bays: number;
  /** 柱距/开间（米，同列相邻柱中线距）——**构件间关系约束位**：工程主档带
   *  由资产 config 按 Spec 定档（廊架锚 = 3–4m，柱距过大构件显笨拙）。
   *  【家族共性候选】（连续——关系约束位） */
  columnSpacing: number;
  /** 架深（米，两排柱中线距，垂直于行走方向）——**构件间关系约束位**（双柱
   *  形制 300 模数带读向；单排悬挑形制为变体轴候选）。【家族共性候选】
   *  （连续——关系约束位） */
  frameDepth: number;
  /** 通行净高（米，最低头顶结构构件底 = 主梁底；单层做法下与柱高同位）——
   *  **构件间关系约束位**：人可通行语义 = 建筑件域体量判据承重面（官方下限
   *  + 常用带由资产 config 按 Spec 定档）。【家族共性候选】（连续——关系
   *  约束位） */
  clearHeight: number;
}

/**
 * 立柱（消费点 = 资产 build 柱阵列生成——柱脚贴地 minY=0 就位语义由生成器
 * 保证，不入参数位；方柱主流，圆柱/仿古为大尺度变体读向）。
 */
export interface ArchitectureColumnProfile {
  /** 柱截面宽（米，垂直行走方向水平尺寸）。【家族共性候选】（连续） */
  columnWidth: number;
  /** 柱截面深（米，沿行走方向水平尺寸；与 columnWidth 相等退化圆柱带——
   *  谱位差异候选期不预建断言）。【家族共性候选】（连续） */
  columnDepth: number;
}

/**
 * 主梁（消费点 = 资产 build 柱顶横梁生成——梁搁置柱顶的对架语言；梁高 ≥
 * 柱截面的搁置搭接读向由资产 config 定档守护，构建期一致性候选）。
 */
export interface ArchitectureBeamProfile {
  /** 主梁截面宽（米，垂直梁轴水平尺寸）。【家族共性候选】（连续） */
  beamWidth: number;
  /** 主梁截面高（米，竖直尺寸）。【家族共性候选】（连续） */
  beamHeight: number;
  /** 主梁端部出挑（米，越端柱中线向外延伸量——端部外伸为构件语言读向位）。
   *  【家族共性候选】（连续） */
  beamCantilever: number;
}

/**
 * 檩层（可选次梁层；消费点 = 资产 build 檩层分支——hasPurlinLayer 为真时
 * 生成檩条并上移格栅层。单层做法〔格栅直承主梁〕与主梁+檩+格栅双层做法为
 * 现实并存两谱位；紫藤承重语境檩层带读向。首例廊架单层 false 消费——开关
 * 位本身即消费点，双层做法为第二消费者候选读向）。
 */
export interface ArchitecturePurlinProfile {
  /** 檩层开关（true = 主梁上均布次梁层）。【家族共性候选】（开关位） */
  hasPurlinLayer: boolean;
  /** 檩条中心距（米，沿主梁向均匀排布）——hasPurlinLayer 为真时消费。
   *  【家族共性候选】（连续——条件消费位） */
  purlinSpacing: number;
  /** 檩条截面宽（米）。【家族共性候选】（连续——条件消费位） */
  purlinWidth: number;
  /** 檩条截面高（米；格栅层搁置面由此上移）。【家族共性候选】（连续——
   *  条件消费位） */
  purlinHeight: number;
}

/**
 * 顶层格栅（消费点 = 资产 build 格栅条阵列生成——单向平行排列、垂直其直接
 * 支承件；通透格栅顶的条状漏光为建筑件第一身份面，间距密度 = 光影语义
 * 承重位）。
 */
export interface ArchitectureLouverProfile {
  /** 格栅条截面宽（米，沿支承梁轴向水平尺寸）。【家族共性候选】（连续） */
  slatWidth: number;
  /** 格栅条截面高（米，竖直尺寸；立放受弯读向）。【家族共性候选】（连续） */
  slatHeight: number;
  /** 格栅条中心距（米，均匀排布）——**构件间关系约束位**：漏光带域承重
   *  （带与宜带由资产 config 按 Spec 定档）。【家族共性候选】（连续——
   *  关系约束位） */
  slatSpacing: number;
  /** 格栅条端部出挑（米，越支承件中线向外延伸量——单向格栅层端部外伸）。
   *  【家族共性候选】（连续） */
  slatOverhang: number;
}

/**
 * 坐凳联动件（消费点 = 资产 build 柱间坐凳段生成——柱间常设坐凳谱位；
 * 坐憩处饰面语义归材质面，本组只承载尺寸位）。
 */
export interface ArchitectureBenchProfile {
  /** 柱间坐凳开关（休憩联动件）。【家族共性候选】（开关位） */
  hasBench: boolean;
  /** 坐凳宽（米，坐面横向进深——人体工程锚位）。【家族共性候选】（连续） */
  benchWidth: number;
  /** 坐面高（米，地面至坐面——人体工程锚位）。【家族共性候选】（连续） */
  benchSeatHeight: number;
}

/**
 * 连接件（消费点 = 资产 build 梁柱节点螺栓头小件生成——近景构造语义位；
 * false 时金属连接件面不生成）。
 */
export interface ArchitectureFastenerProfile {
  /** 节点螺栓开关（螺栓头小件——梁柱节点近景构造读向）。【家族共性候选】
   *  （开关位） */
  hasBolts: boolean;
  /** 螺栓直径（米，螺栓头量级）。【家族共性候选】（连续） */
  boltDiameter: number;
}

/**
 * 建筑件家族 shapeProfile：七组扁平 extends 合并（字段访问路径扁平——
 * profile.clearHeight / profile.slatSpacing 直读；vehicle/people 契约同构）。
 * 首实例的定档值、Spec 推导与实测校准记录见 ../assets/asset_pergola.asset.ts
 * （本契约只定字段语义与纪律，不落数值）；preset 为 preset 维消费位——
 * **零契约字段**（preset 不进 profile = 跨卡几何恒等的结构性保证，schema
 * 层面无 preset 寻址路径）。
 */
export interface ArchitectureShapeProfile
  extends ArchitectureFrameProfile,
    ArchitectureColumnProfile,
    ArchitectureBeamProfile,
    ArchitecturePurlinProfile,
    ArchitectureLouverProfile,
    ArchitectureBenchProfile,
    ArchitectureFastenerProfile {}
