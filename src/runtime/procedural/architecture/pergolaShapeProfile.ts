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
 *
 * ── 第二消费者对账记档（T028.2 岗亭，2026-11-06——D37 六步第 6 步消费证据面；
 *      转正/撤标裁定与文件名归并结论归主代理收口，任务书待裁决位 1）──
 * 岗亭（asset_guard_booth）按**组**消费本契约（消费点 = ../assets/
 *      asset_guard_booth.asset.ts 的 GUARD_BOOTH_PROFILE 常量与 build 构件
 *      生成，grep 可证）：
 *   - **消费 ArchitectureFrameProfile 全四字段**：bays=1（单跨箱体——角柱间
 *     单开间，柱列延展位退化）/ columnSpacing=亭体长边跨距 / frameDepth=亭体
 *     进深 / clearHeight=值守内空净高。**clearHeight 语义位移记档**：廊架
 *     「通行净高 = 最低头顶结构构件底」→ 岗亭「内空净高 = 吊顶底」——同为
 *     人体工程学净空承重位（站姿 ≥2.1 不碰头），谱位差异候选期记档不预建断言；
 *   - **消费 ArchitectureColumnProfile 双字段**：四角柱 100×100 方管主档
 *     （截面两向全消费）；
 *   - **廊架特有四组（Purlin/Louver/Bench/Fastener）岗亭不消费**（满焊骨架
 *     无螺栓节点、无格栅层、无檩层、无坐凳）——撤标 or 维持候选归转正裁定
 *     （亭/连廊第三消费者待证）；
 *   - **新增围护四组 13 字段**（Enclosure/Glazing/Door/Roofline——全【家族
 *     共性候选】，见下文各接口；围护面板/窗棂/门位/檐顶出挑为岗亭/门禁房/
 *     有顶连廊等围护型建筑件的共享结构语言位）。
 * 草案期形态记档：本文件 = 建筑件构件参数**组库**（十一组 → 第三消费者新增
 *      三组后十四组，见下节）；合并接口 ArchitectureShapeProfile 保持 = 首例
 *      （廊架）消费形（七组），**不随第二/三消费者扩并**——岗亭消费面 = 组
 *      交集类型（Frame & Column & 围护四组，见 GUARD_BOOTH_PROFILE 声明处），
 *      首例资产零改动（028.1 已收口资产不回填未消费字段——无投机字段纪律的
 *      结构性保证）；合并形定稿（全组必填 or 组库制 or 字段级交集）归转正裁定。
 *
 * ── 第三消费者对账记档（T028.3 配电柜，2026-11-07——D37 六步第 6 步第三消费
 *      证据面；转正定稿/文件名归并/合并形定稿裁定归主代理转正窗〔任务书待裁
 *      决位 2〕，本块只记消费证据——**字段级部分消费**为合并形定稿提供第三
 *      数据点）──
 * 配电柜（asset_power_cabinet）按**组交集 + 字段级部分消费**消费本契约（消费
 *      点 = ../assets/asset_power_cabinet.asset.ts 的 POWER_CABINET_PROFILE
 *      常量与 build 构件生成，grep 可证）：
 *   - **不消费七组**（Frame/Column/Beam/Purlin/Bench/Fastener/Glazing）：无人
 *      值守封闭设备壳体——无柱列延展、无梁檩分层、无坐憩/节点连接件、无窗棂
 *      分格（无窗带无入驻 = 与岗亭围护的域内谱位分界，Spec §1 近缘差分 2）。
 *      **clearHeight 不消费为谱位分化承重记档**：廊架通行净高 ↔ 岗亭值守内空
 *      净高 ↔ 配电柜无通行/无入驻净空（人机界面 = 柜前检修操作通道 + 表计读
 *      数高带——三谱位分化，数值依据归各资产 Spec/config）；
 *   - **Enclosure 组字段级部分消费**：baseHeight（基座出露高——接地构造层
 *      语义同构岗亭底架高；谱位差异 = 混凝土基座 ↔ 钢龙骨底架归材质面/做法
 *      域）+ panelThickness（围护可视板厚——门扇凸厚读向）；sillHeight/
 *      bandHeight 不消费（设备壳体无墙裙/无窗带分段——正面整面门扇通高语义）；
 *   - **Door 组全三字段消费**：门语义位移记档——岗亭「人可入门」↔ 配电柜
 *      「检修门」（门宽高由产品定型谱定档非人通行语义，宽体对开/四门为变体轴）；
 *   - **Roofline 组字段级部分消费**：eaveOverhang（檐板四周出挑——同构直读）
 *      + capHeight（檐板组合高——柜体顶至檐板顶段）；roofSpaceHeight 不消费
 *      （无吊顶/设备内空构造层——柜内构造不建模，高度链 = baseHeight +
 *      bodyHeight + capHeight 见 Body 组）；
 *   - **Louver 组字段级部分消费**：slatWidth/slatHeight/slatSpacing（叶片截面
 *      与中心距——条板阵列语言同构）；slatOverhang 不消费（立面带内叶片无端
 *      部出挑语义——带宽即阵列长）；谱位差异记档：廊架顶层漏光格栅（立放受
 *      弯）↔ 配电柜立面中下段散热带（平放叶片）；slatWidth 语义位移 = 沿支承
 *      梁轴向水平截面维 → 沿进深向水平截面维（同为叶片截面水平正交维）；
 *   - **新增三组 7 字段**（Body/LouverBand/Signage——全【家族共性候选】，见
 *      下文各接口；设备壳体箱体三轴/百叶带位/警示标识位为配电柜/泵房/垃圾房
 *      电控位/门禁设备房等设备类建筑件共享结构语言位候选）。
 */

/**
 * 框架布局（消费点 = 资产 build 柱列/梁位摆布与通道空间生成——开间延展、
 * 双排柱列、通行净空是建筑件体量身份面；四字段中三个为构件间关系约束位）。
 * 第二消费者记注（T028.2 岗亭）：四字段全消费（单跨箱体 bays=1 + 长边跨距/
 * 进深 + 值守内空净高——clearHeight 语义位移见文件头对账）。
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
 * 第二消费者记注（T028.2 岗亭）：双字段全消费（四角柱钢框架——方管/槽钢
 * 截面档由资产 config 按 Spec 定档）。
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
 * 围护箱体分段（T028.2 岗亭新增——第二消费者真实消费触发创建，全【家族共性
 * 候选】；消费点 = 资产 build 箱体四段立面生成〔底架/墙裙/窗带/上楣〕）。
 * 围护型建筑件（岗亭/门禁房/有顶连廊端屋等）的箱体立面分段语言位——「下实
 * 上玻」双段立面 + 底架接地 + 上楣封头为全围护箱体的身份面；开敞型构件组合
 * （廊架/亭）无此组。
 */
export interface ArchitectureEnclosureProfile {
  /** 底架高（米，接地构造层——钢龙骨底架 + 地板构造；底面贴地 minY=0 就位
   *  语义由生成器保证，本字段定其高度）。【家族共性候选】（连续） */
  baseHeight: number;
  /** 墙裙高（米，围护下段实面高 = 窗台离内坪高）——**构件间关系约束位**：
   *  值守视域带下沿承重（站/坐姿眼高带与窗洞对位——人体工程锚，错尺度即
   *  失真；带值由资产 config 按 Spec 定档）。【家族共性候选】（连续——关系
   *  约束位） */
  sillHeight: number;
  /** 通长窗带高（米，窗台至窗顶/门顶段）——**构件间关系约束位**（窗顶与门顶
   *  齐平语义的窗侧份额；玻璃面占立面比身份读向）。【家族共性候选】（连续
   *  ——关系约束位） */
  bandHeight: number;
  /** 围护面可视厚度（米，墙裙/上楣围护板的几何面厚——可视定档非物理板厚，
   *  物理板厚为做法域数值留资产 config/Spec）。【家族共性候选】（连续） */
  panelThickness: number;
}

/**
 * 窗棂分格（T028.2 岗亭新增——全【家族共性候选】；消费点 = 资产 build 窗带
 * 分格棂件与玻璃面生成）。围护开洞的分格做法位——棂件截面/最大分格宽/玻璃
 * 可视厚度；分格数 = ceil(带宽 / mullionMaxSpacing) 派生（确定性直构无 rng）。
 */
export interface ArchitectureGlazingProfile {
  /** 窗棂截面宽（米）。【家族共性候选】（连续） */
  mullionWidth: number;
  /** 窗棂最大分格宽（米，单格玻璃单元宽上限——带宽超此值即均分加棂）——
   *  **构件间关系约束位**（窗单元宽锚由资产 config 按 Spec 定档）。
   *  【家族共性候选】（连续——关系约束位） */
  mullionMaxSpacing: number;
  /** 玻璃面可视厚度（米）。【家族共性候选】（连续） */
  glassThickness: number;
}

/**
 * 门位（T028.2 岗亭新增——全【家族共性候选】；消费点 = 资产 build 门洞/
 * 门扇生成；门在立面上的方位〔端侧/正面〕为资产级定档不入契约位）。人可入
 * 语义 = 建筑件「人可入值守/通行」体量判据的构件承载面（门高人机工程承重）。
 */
export interface ArchitectureDoorProfile {
  /** 门开关（true = 立面开门——开关位本身即消费点，沿檩层先例）。
   *  【家族共性候选】（开关位） */
  hasDoor: boolean;
  /** 门宽（米）。【家族共性候选】（连续） */
  doorWidth: number;
  /** 门高（米，离内坪——**构件间关系约束位**：窗顶与门顶齐平语义的门侧份额
   *  〔sillHeight + bandHeight = doorHeight 为跨组一致性约束，构建期/测试双
   *  守护〕）。【家族共性候选】（连续——关系约束位） */
  doorHeight: number;
}

/**
 * 檐顶线（T028.2 岗亭新增——全【家族共性候选】；消费点 = 资产 build 檐顶
 * 盖板生成；顶形谱〔平顶/缓单坡/四坡/弧顶〕为变体轴读向不入契约位，本组只
 * 承载平顶基线的出挑/段高参数位）。
 */
export interface ArchitectureRooflineProfile {
  /** 檐口四周出挑（米，檐顶盖板越箱体外皮外伸量）——**构件间关系约束位**
   *  （出挑带由资产 config 按 Spec 定档）。【家族共性候选】（连续——关系
   *  约束位） */
  eaveOverhang: number;
  /** 顶部构造/设备空间段高（米，内空顶至墙结构顶——吊顶构造 + 设备预留
   *  合并段；高度链 = baseHeight + clearHeight + 本字段 + capHeight = 总高）。
   *  【家族共性候选】（连续） */
  roofSpaceHeight: number;
  /** 檐顶组合高（米，墙结构顶至檐顶盖板顶——檐口板 + 压顶线脚合并段）。
   *  【家族共性候选】（连续） */
  capHeight: number;
}

/**
 * 设备壳体箱体（T028.3 配电柜新增——第三消费者真实消费触发创建，全【家族共性
 * 候选】；消费点 = 资产 build 柜体箱体生成）。无人值守封闭设备壳体（配电柜/
 * 泵房/垃圾房电控位/门禁设备房等设备类建筑件）的箱体三轴位——与 Frame 组正
 * 交：无柱列延展、无通行/入驻净空语义（人机界面 = 柜前检修操作面，谱位分化
 * 见文件头第三消费者对账）；箱体三轴为产品定型谱承重面（错尺度即失真——设
 * 备大件 vs 设备小件域界判据之一）。
 */
export interface ArchitectureBodyProfile {
  /** 箱体宽（米，门面水平尺寸）。【家族共性候选】（连续） */
  bodyWidth: number;
  /** 箱体高（米，基座顶面至箱体结构顶——高度链 = baseHeight + 本字段 +
   *  capHeight = 总高，跨组一致性由资产测试守护）。【家族共性候选】（连续） */
  bodyHeight: number;
  /** 箱体深（米，垂直门面水平尺寸）。【家族共性候选】（连续） */
  bodyDepth: number;
}

/**
 * 百叶带位（T028.3 配电柜新增——全【家族共性候选】；消费点 = 资产 build 立面
 * 散热带生成）。与 Louver 组正交：Louver 承载叶片截面/中心距（阵列构件几何位），
 * 本组承载带位（带在立面上的竖向位置与带高）——立面中下段散热通风带为户外
 * 设备壳体身份件；廊架顶层格栅满铺无带位语义（组正交的谱位证据）。
 */
export interface ArchitectureLouverBandProfile {
  /** 带底离箱体底高（米，基座顶面起算）——**构件间关系约束位**：立面中下段
   *  带位承重（带域与门下段/立面中部两做法谱位由资产 config 按 Spec 定档）。
   *  【家族共性候选】（连续——关系约束位） */
  louverBandBottom: number;
  /** 带高（米，带内叶片阵列区高——叶片数为派生量非参数位，组内条数带归资产
   *  config）。【家族共性候选】（连续） */
  louverBandHeight: number;
}

/**
 * 警示/标识组合位（T028.3 配电柜新增——全【家族共性候选】；消费点 = 资产
 * build 门面警示组合生成——三角警示 + 文字牌为设备类建筑件强制张贴语境
 * 〔JGJ 46：各配电箱（柜）应张贴当心触电警告标志〕）。组合在门面上的横向
 * 尺寸与竖向中心位为身份件承重参数位；牌面文字/图形不建模（中距色块读向）。
 */
export interface ArchitectureSignageProfile {
  /** 警示组合开关（false = 门面无警示/标识件——开关位本身即消费点，沿檩层/
 *    门开关先例）。【家族共性候选】（开关位） */
  hasSignage: boolean;
  /** 组合宽（米，三角警示 + 文字牌合并横向宽）——**构件间关系约束位**（组合
 *    宽占门宽份额带由资产 config 按 Spec 定档）。【家族共性候选】（连续——
 *    关系约束位） */
  signageWidth: number;
  /** 组合中心离箱体底高（米，基座顶面起算）——**构件间关系约束位**（门面中
 *    上部带锚；与百叶带位不重叠的跨组一致性约束由资产测试守护）。
 *    【家族共性候选】（连续——关系约束位） */
  signageCenterHeight: number;
}

/**
 * 建筑件家族 shapeProfile：七组扁平 extends 合并（字段访问路径扁平——
 * profile.clearHeight / profile.slatSpacing 直读；vehicle/people 契约同构）。
 * 草案期 = **首例（廊架）消费形**——不随第二/三消费者扩并（岗亭按组交集、
 * 配电柜按组交集 + 字段级交集消费——见各资产 *_PROFILE 声明处与文件头两节
 * 对账记档）；合并形定稿（全组必填 or 组库制 or 字段级交集）归转正裁定
 * ——D37 六步第 6 步）。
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
