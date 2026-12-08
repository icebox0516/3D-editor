# 线状构件的路径中心线与参数化三维：成熟模式研究

- 研究日期：2026-11-16
- 范围：个人使用的三维园区快速编辑器；道路、围墙及沿路资产的产品语义与第一版边界。
- 非范围：不提出实现架构、算法步骤或代码；不核验当前仓库实现；不把本报告当作道路工程、结构安全或地方规范设计依据。
- 方法：优先阅读 Esri、Epic Games、SketchUp、Blender、Three.js 官方文档。样本用于识别跨产品反复出现的模式，不是市场占有率的统计调查。

## 证据标记与评价标准

- **已验证事实**：官方文档直接陈述的能力或限制。
- **综合判断**：由多项事实推导，不能归为某一产品的官方结论。
- **本项目建议**：针对本产品的取舍，不代表来源产品的事实或推荐。
- **未知**：当前资料无法确认，需要另行产品裁定或专项调研。

比较时采用六项标准：**输入语义是否清晰、绘制反馈是否直接、后续编辑是否可靠、现实结构是否受约束、派生内容是否可控、第一版认知与工程成本是否克制**。

---

## 一、结论摘要

### 核心结论

**本项目建议：采用“路径中心线 → 类型/截面预设 → 参数化三维”，但把它定义为统一的产品语义，而不是强迫道路与围墙共用一套参数，也不等于第一版就建设自由曲线道路系统或完整路网系统。**

建议的持久设计对象是：

> **有序路径 + 构件类型 + 截面/尺寸预设 + 样式 + 高程策略 + 可选沿路资产轨道**

三维路面、路缘、墙体、顶帽以及沿路资产位置，默认都是该设计对象的派生结果。用户继续编辑路径或参数，结果随之更新；只有显式“脱离路径/烘焙”才切断联动。

这一方向有四项跨产品证据：

1. CityEngine 用节点和段构成图，段可包含街道中心线、车行道与人行道，车道和交叉口形状是图元素的派生子项；其图与 CGA 也可用于墙体等其他线状要素。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)
2. Unreal Landscape Splines 同时面向道路、路径、围栏等连续要素，保留控制点、段和切线的非破坏式编辑，并可沿路径应用网格。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)
3. SketchUp Follow Me 与 Blender Curve to Mesh 都把“路径 + 截面”作为扫掠输入；SketchUp 的非破坏式版本允许继续编辑截面和路径，Blender 还提供端帽及锐角斜接缩放的限制。[SketchUp Follow Me](https://help.sketchup.com/en/sketchup/follow-me)、[Blender Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)
4. Blender 将“曲线采样为点”与“在点上实例化资产”分开，Unreal 也区分路径段上的网格与单个控制点上的网格，支持把连续构造与点状资产视作两类派生内容。[Blender Curve to Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_points.html)、[Blender Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html)、[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

### 第一版建议一句话

**做“折线路径驱动的可重建道路/围墙整体”，不做“任意道路设计软件”：支持绘制预览、节点移动/插入/删除、同类预设切换、有限尺寸参数、受控拐角、确定性沿路散布；不承诺自动交叉口、自由 Bezier 道路编辑、复杂曲面、自动土方和派生子对象独立编辑后的自动合并。**

### 结论置信度

| 判断 | 置信度 | 理由 |
|---|---:|---|
| 中心线是道路与连续围墙的合理主输入 | 高 | CityEngine、Unreal、SketchUp、Blender 的官方工作流相互印证 |
| 路径与类型/截面应成为持续可编辑的设计源 | 高 | SketchUp 与 Unreal 明确提供非破坏式编辑；CityEngine 明确区分子形状与父图 |
| 连续构造与沿路点状资产应分开建模 | 高 | Unreal 的段/控制点网格及 Blender 的 Curve to Mesh/Instance on Points 均体现此分工 |
| 第一版只做折线节点、不做自动交叉口与自由切线 | 中高 | 这是基于清晰度和成本的产品取舍，不是技术不可行结论 |
| 本报告列出的最小截面字段足以覆盖目标视觉质量 | 中 | 尚未明确目标道路类别、视觉标杆与既有资产元数据，需用代表场景复核 |

---

## 二、成熟方案对照表

| 产品/库 | 官方输入与派生语义 | 值得借鉴 | 代价、限制与反例 | 对本项目第一版的适配 |
|---|---|---|---|---|
| **Esri CityEngine Graph / Segments** | 图由节点、连接段及闭合网络中的块组成；段可含中心线、车行道、人行道；节点生成交叉口路面与人行道。Total Width 是车道与人行道宽度之和，Segment Offset 描述相对中心线的偏移，邻接属性区分 JUNCTION、DEAD_END 等情况。[Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm) / [Segments](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm) | 道路不是一条贴图带，而是横向组成；交叉口需要节点及邻接语义；闭合图与地块有明确关系 | 完整图模型把分支、交叉口、块、继承和邻接上下文一并引入。若只需画一条园区路，这一成本没有必要；反过来，若承诺自动交叉口，仅靠独立中心线又不够 | **借语义，不借完整范围**：第一版采用单条路径和横向截面，不引入自动路网图 |
| **Unreal Landscape Splines** | 控制点、段和切线保持可编辑；可添加、连接、拆分路径，按全部段、选中段或单个控制点应用网格；具有 Half-Width、Offset、Scale to Width、Forward/Up Axis、Random Seed 等参数。[官方文档](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine) | 整体对象与点/段编辑分层；即时预览新段；连续网格与点状网格分开；资产朝向和横向偏移是一等语义 | 自由切线、段网格缩放和地形耦合会显著增加理解成本。Scale to Width 对围栏模块可能有用，对行道树或路灯却可能造成不合理拉伸 | **高适配但需裁剪**：借鉴整体/节点/段选择及资产参数，不把切线和全部地形能力带入首版 |
| **SketchUp Follow Me / Procedural Follow Me** | 将垂直于路径的面沿连续边路径扫掠；基础版生成的边和面需逐个体编辑，常需重做；Procedural 版本保留可编辑的路径与截面。[官方文档](https://help.sketchup.com/en/sketchup/follow-me) | “截面沿路径走”容易理解；非破坏式版本证明路径和截面都不应在首次生成后丢失 | 基础扫掠后的自由网格不利于快速改路。要求用户手画垂直截面，也比选择“道路/砖墙”预设更专业；任意截面还可能在急弯产生不良结果 | **借鉴持久源，不采用自由建模门槛**：首版用类型化截面预设代替手画截面 |
| **Blender Geometry Nodes：Curve to Mesh** | 曲线提供路径，Profile Curve 提供截面；封闭截面可填充端帽；Miter Scale 在急转弯处拉伸截面以维持表观宽度，Limit 防止极锐角产生过长几何。[官方文档](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html) | 端头封闭与拐角限制不是装饰细节，而是路径生成的基础产品规则 | 通用节点能构造很多结果，但不替用户决定何种道路/围墙合理；斜接限制也只是降级策略，不会自动解决自交、窄弯重叠或交叉口 | **借鉴受控默认值**：首版采用有限拐角策略和斜接上限，不暴露通用节点图 |
| **Blender：Curve to Points + Instance on Points + Random Value** | Curve to Points 可按数量或指定长度采样并输出切线、法线和旋转；Length 模式会取整以容纳完整采样。Instance on Points 提供选择、资产索引、旋转和缩放；Random Value 由 ID 与 Seed 驱动。[Curve to Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_points.html) / [Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html) / [Random Value](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/utilities/random_value.html) | 间距应按路径长度而非控制点序号；方向、变体、缩放与种子可分别控制 | “指定间距”仍有尾端余量和路径变长时槽位跳变问题；随机值不保证互异，也不自动避免碰撞或遮障 | **高适配**：采用弧长间距、独立资产轨道和确定性种子，明确端点/余量规则 |
| **Blender：Realize Instances / Make Instances Real** | Realize Instances 将实例变成真实几何，从而可逐个体处理；官方同时警告大量复杂实例会显著降低性能。Instance on Points 文档另提供将实例变成对象的操作入口。[Realize Instances](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/realize_instances.html) / [Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html) | 从派生整体转为独立内容应是明确动作，而非默认状态 | 独立化会牺牲统一更新和实例共享优势；“已经独立编辑，再自动合回路径”没有天然可靠的合并语义 | **默认派生、显式脱离**：首版不承诺独立后自动回并 |
| **Three.js：Curve / ExtrudeGeometry** | Curve 提供按弧长取点、等距点、切线和 Frenet Frames；ExtrudeGeometry 可将 Shape 沿 extrudePath 扫掠，但路径扫掠不支持 bevel，创建后修改 parameters 不会自动改变几何。[Curve r170](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/extras/core/Curve.html) / [ExtrudeGeometry r170](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/geometries/ExtrudeGeometry.html) | 证明路径、弧长采样和截面扫掠具有基础技术能力 | 不提供产品交互、类型约束、路口拓扑、派生对象归属或地形政策；Frenet Frames 也不等于自动解决所有拐角 | **只能证明技术底座可行，不能据此扩大产品承诺**；版本核验限制见第六节 |

### 四条候选产品路线的横向比较

| 路线 | 优势 | 主要代价与风险 | 适用反例/例外 | 本项目判断 |
|---|---|---|---|---|
| **中心线 + 类型化截面** | 路径长度、左右侧、资产间距与整体编辑都自然；最符合现有“绘制后立即生成”体验 | 拐角、交叉和高度政策必须显式定义 | 不规则广场仍适合面轮廓；单门、单灯仍适合点资产 | **主路线，综合判断置信度高** |
| **直接绘制道路/围墙外轮廓** | 对广场、不规则铺装和局部补面直观 | 路长、中心偏移、行道树轨道与宽度约束不自然；改中心位置通常要编辑两条边 | 小广场、异形场地、手工交叉口补面 | **保留给面状类型，不作为道路主输入** |
| **逐段放置预制模块** | 对标准围栏板、柱、栏杆等模块清晰；资产库复用直接 | 任意长度和角度会出现拉伸、缝隙或切割；连续路面逐段编辑繁琐 | 模数化围栏、护栏可优先此方式 | **作为某些预设或资产轨道，不取代通用中心线** |
| **完整路网图** | 能正确表达分支、节点、交叉口和邻接关系 | 首版语义、交互和边界情况最多；用户画一条墙也被迫理解图概念 | 真正需要自动交叉口、连通分析或导航时必需 | **首版不采用；未来自动交叉口的前置条件** |

---

## 三、可借鉴的产品语义

### 3.1 面、线、点应是三种输入，不是三种显示样式

| 输入 | 用户表达的现实对象 | 必须补充的类型信息 | 典型输出 |
|---|---|---|---|
| **面状轮廓** | 一块有边界的区域 | 区域类型、表面/体积规则、样式 | 铺装、草坪/种植区、场地或其他面状类型 |
| **线状中心线** | 一个连续构造的中心参照与走向 | 类型、横向/竖向截面、端头与拐角政策 | 道路组合、连续墙体、连续绿篱等 |
| **点状资产** | 一个具有自身锚点和朝向的独立物件 | 资产引用、位置、旋转、尺度 | 树、灯、门、长椅、独立门柱等 |

CityEngine 的闭合图自动生成块、段生成车道，Unreal 可将静态网格应用到段或单个控制点，说明“区域”“连续段”“点状构件”可以共存于生成体系，但不能互相冒充。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)、[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

**本项目建议：**道路与实体围墙默认采用开放或闭合的有序中心线；不规则广场采用面状轮廓；门、灯、树采用点状资产。闭合围墙环不是面状建筑占地，道路闭环也不会仅因闭合就自动变成广场。

### 3.2 道路与围墙共享什么，又不共享什么

**可共享的语义：**

- 有序节点、开放/闭合标志、路径总长度与整体选择。
- 类型、预设、样式、整体高程策略。
- 绘制预览、节点编辑、整体移动/旋转/缩放入口。
- 连续派生几何与沿路资产轨道的归属关系。

**不应强行为共用的语义：**

- 道路的核心是**有宽度的通行表面及可选路缘/人行道组合**；围墙的核心是**有厚度和高度的连续实体及顶帽/端头**。
- 道路的“左右侧”通常是路缘、人行道或资产带；围墙的“左右侧”通常只是墙面方向，不能套用道路宽度字段。
- 道路交叉口需要图节点；围墙交接通常只需转角、分段或端头处理，不能因线条相交就生成道路交叉口。

CityEngine 的 Total Width 明确由车行道与人行道宽度求和，而 SketchUp/Blender 的通用扫掠只要求截面；这支持“共享路径，类型拥有截面”的分工。[CityEngine Segments](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm)、[SketchUp Follow Me](https://help.sketchup.com/en/sketchup/follow-me)、[Blender Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)

### 3.3 类型、截面预设、样式与参数的角色

**本项目建议：**

- **类型**回答“这是什么现实构件”，决定可用字段和合法性约束。例如道路可以有车行道与人行道，实体墙可以有厚度、墙高与顶帽。
- **截面预设**回答“这类构件的哪一套常见组成”，提供完整、可理解的默认尺寸和部件开关，而不是让用户手画截面。
- **样式**回答“表面看起来怎样”，主要管理材质、颜色及表面表现；换样式不应暗中改变路径。
- **对象参数**允许在所选类型范围内调整尺寸。总宽度等派生读数不应与分带宽度形成两个互相矛盾的编辑入口。
- **类型转换**不是普通样式切换。第一版不必承诺道路与围墙互换；同类预设切换则保留路径。

这与现有“轮廓有几何、类型、样式，类型保证现实结构”的面状语义一致，同时避免把“扫掠截面”误解为一张任意二维轮廓。SketchUp 的非破坏式 Follow Me 证明路径和截面可保留并继续编辑；CityEngine 说明道路截面还可包含多个有现实名称的横向组成。[SketchUp Follow Me](https://help.sketchup.com/en/sketchup/follow-me)、[CityEngine Segments](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm)

### 3.4 绘制与编辑的成熟交互原则

1. **绘制时就显示当前类型/预设的结果。**先形成有效段就出现预览；无效的自交、过短段或极端拐角应明确提示，不应静默生成破碎结果。Unreal 在拖动端点延长路径时即可预览新段。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)
2. **对象模式与路径编辑模式分离。**默认选中并变换整条路径；进入编辑后才操作节点。需要时可选段，但首版不因此承诺每段不同类型或样式。Unreal 明确区分控制点选择与段选择。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)
3. **节点编辑不等于切线编辑。**首版的移动、插入、删除折线节点可以独立成立；暴露切线手柄会引入曲率、窄弯、资产朝向和预览连续性等额外决策。Unreal 的切线编辑属于更进一步的能力，而不是中心线输入的必要条件。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)
4. **改路径、换预设、调参数都作用于同一设计对象。**避免首次生成后便只能逐面修补。SketchUp 对基础 Follow Me 与 Procedural Follow Me 的对照直接说明了这一差异。[SketchUp Follow Me](https://help.sketchup.com/en/sketchup/follow-me)
5. **一次用户手势应有可理解的整体结果。**重新生成产生的许多网格或实例不应变成一堆需要分别撤销、删除的对象；这是本项目建议，依据是 CityEngine 的父子归属以及 SketchUp 的非破坏式组件语义。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)、[SketchUp Follow Me](https://help.sketchup.com/en/sketchup/follow-me)

### 3.5 与现有移动、旋转、缩放入口的关系

**本项目建议：**线状对象可以复用现有统一变换入口，但“相同手柄”不意味着“相同尺寸语义”。移动和旋转作用于整条路径及其派生内容最清晰；缩放则必须回答：路径长度变化时，路宽、墙高、顶帽和沿路资产是否也变化？

- **综合判断：**任意非均匀缩放最容易破坏“类型保证现实结构”，例如把道路压窄、把墙压扁或把路灯拉歪。
- **本项目建议：**第一版只承诺可解释的等比整体变换；不开放线状对象的自由非均匀缩放。若既有轮廓已有不同规则，应先统一产品定义，而不是让生成器暗中猜测。
- **未知：**当前轮廓缩放究竟联动哪些尺寸，本研究未读取实现，不能假定已有裁定。

Unreal 同时提供网格自然尺度、Scale 和 Scale to Width，说明“沿路径”与“如何缩放”本来就是不同问题，而非一个统一缩放按钮可以自动决定的细节。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

### 3.6 中心线语义的反例

- **广场、停车场和不规则铺装：**外轮廓比中心线直接，不应为了统一而硬转为中心线。
- **单跨栏杆或标准围栏板：**点状/段模块可能比连续扫掠更真实，避免为了填满任意长度而拉长板件。
- **带门洞的围墙：**门洞是分段与门资产的组合问题，不是把墙截面画得更复杂就能自然解决。
- **自动交叉口：**一旦要求分支、邻接和连通，独立路径已不足，CityEngine 的显式节点/段图才是对应抽象。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)

---

## 四、道路/围墙分别的最小合理模型

这里的“最小合理”指：在园区快速布局中可辨认、比例可理解、边缘不破损、可持续编辑。**不等同于施工断面、排水设计、道路等级合规或墙体结构安全。**本研究未调研地方规范，因此不提供强制车道宽度、路缘高度、墙厚或基础尺寸。

### 4.1 道路：中心线 + 横向组成

| 语义层 | 第一版最小内容 | 说明 |
|---|---|---|
| 路径 | 有序折线节点；开放/闭合；统一中心参照 | 默认中心线指整个道路组合的参照中心，避免隐含偏移；非对称断面需要明确的横向偏移读数 |
| 通行面 | 车行道或园路的铺装宽度、表面材质 | 类型/预设决定称为车行道还是园路，避免所有道路都出现车辆字段 |
| 可选横带 | 左右路缘与人行道的开关、宽度；路缘高度 | 左右可不对称；总宽是各横带求和的读数，不再独立冲突编辑 |
| 竖向表现 | 统一标高或统一竖向偏移；必要的可见侧沿 | 只服务视觉和布局，不冒充路基、基层或排水厚度 |
| 端头 | 平齐端面/截断 | 不自动生成掉头区、环岛或 cul-de-sac |
| 拐角 | 默认斜接、斜接上限及倒角降级 | 极锐角不能无限伸长；自交与短段需要提示 |
| 邻接 | 自由端/结束端；交叉只提示“未自动生成交叉口” | 不把端点接触或平面交叉静默解释为已连通 |

CityEngine 对中心线、车行道、人行道、Total Width、Segment Offset 和 JUNCTION/DEAD_END 邻接值的定义，是上述字段分工的主要事实依据；Blender 的 Miter Scale Limit 则证明锐角需要显式上限。[CityEngine Segments](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm)、[Blender Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)

**首版不包含：**路拱/横坡、纵断面设计、车道线自动排版、交通安全设施、停车组织、自动路口圆角、公交/货运专用参数。若目标只是园区步行路，应由园路预设隐藏车辆相关字段，而不是展示一套空泛的“全道路参数”。

### 4.2 围墙：中心线 + 连续实体截面

| 语义层 | 第一版最小内容 | 说明 |
|---|---|---|
| 路径 | 有序折线节点；开放/闭合；墙体厚度中心参照 | 闭合环无开放端头；分段墙分别是不同路径对象 |
| 墙身 | 高度、厚度、墙面材质 | 墙高是墙身还是含顶帽，必须在预设名称/字段中保持一致 |
| 顶帽 | 开关、顶帽高度/厚度、适度外挑 | 是外观与端部完整性的可选项，不模拟结构计算 |
| 端头 | 平齐封闭；开放路径两端一致 | 独立门柱、柱帽用点状资产，不默认为每端生成 |
| 拐角 | 默认斜接、斜接上限及倒角降级 | 短于墙厚的段、极锐角和自交需要提示或拒绝 |
| 门洞/开口 | 用两段墙和独立门/门柱资产表达 | 不做自动布尔开洞，不把“门”当墙面贴图 |

Blender 对封闭截面端帽的支持可证明“端头封闭”属于扫掠产品的明确选项；Unreal 可将资产放在单个控制点上，支持门柱等点状构件与连续墙体分工的产品类比。[Blender Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)、[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

**首版不包含：**自动门窗开洞、复杂柱网、基础与配筋、挡土墙、任意 artistic 截面、沿坡阶梯墙的自动分步。模数化铁艺围栏可以是另一个类型/预设，但不应靠无限拉伸一块围栏板来覆盖任意路径长度。

### 4.3 拐角、交叉口与端头为何是不同问题

- **拐角**发生在一条路径内部。斜接可保持连续截面，但极锐角会放大外伸；倒角能限制外伸，却改变角部形态；圆角又引入半径与短段冲突。Blender 对斜接缩放及上限的专门参数，是这一风险的直接证据。[Blender Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)
- **交叉口**发生在图拓扑层面。需要知道哪些段连通、节点类型和邻接关系，并生成独立节点形状；不是把两条扫掠网格叠在一起。CityEngine 明确区分段形状与节点形状，并用邻接属性向规则提供 JUNCTION、CROSSING、DEAD_END 等上下文。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)、[CityEngine Segments](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm)
- **端头**是单路径的边界条件。道路平齐截断、墙体封闭、闭合路径无开放端，都比“默认接到最近对象”更可预测。

**本项目建议：**第一版只承诺单路径拐角与端头。道路需要交叉口外观时，可用既有面状轮廓手工补面，再让道路端头与其衔接；这是手工视觉组合，不应宣称已生成连通路口。

### 4.4 高度适应至少有四种不同语义

| 语义 | 实际含义 | 风险与边界 |
|---|---|---|
| **固定标高** | 路径纵向保持统一设计高度，附整体竖向偏移 | 最可预测；地形起伏时可能悬空或埋入 |
| **随既有地形** | 从既有地形读取路径高程，不修改地形 | 道路在横坡上可能出现边缘不贴合；围墙还必须决定墙顶是否跟随 |
| **按坡度设计** | 高程由纵坡、竖曲线等设计规则决定 | 已是道路纵断面设计，不是简单“贴合地面” |
| **改造地形以配合路径** | 路径与地形双向影响，并处理两侧过渡 | 引入依赖、范围、滑坡/洼地及 undo 等额外语义 |

Unreal 明确把“控制点吸附到下方地形”和“通过 Spline Edit Layer 抬升/下压地形”分开；默认情况下 Landscape Spline 不影响高度图，加入编辑层后才发生地形改造，并以余弦衰减过渡。这支持把“读取地形”与“修改地形”拆成独立选项。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

**本项目建议：**首版核心承诺固定标高；若现有场景已有可靠的地形高度语义，可增加只读的“随既有地形”条件项，但不承诺自动土方、纵坡优化或复杂曲面。围墙还需单独裁定“墙基随地形时，墙顶保持水平、同向倾斜还是阶梯变化”；首版不自动选择阶梯墙。

---

## 五、生成内容与资产联动

### 5.1 默认是派生整体，不是自动生成一堆独立对象

**本项目建议的归属模型：**

- **设计源**：路径、类型、预设/参数、样式、高程策略、资产轨道与种子。
- **连续构造输出**：路面、路缘、人行道、墙身、顶帽等，归路径对象统一管理。
- **实例输出**：行道树、路灯、灌木等，归各自资产轨道管理，引用既有资产库，而不是复制成失去来源的网格。
- **选择语义**：选中派生内容时能识别其所属路径与轨道；编辑路径时整体更新，删除路径时不留下无主的自动生成内容。

CityEngine 明确把车道、节点形状等称为图元素的子项，子形状继承父元素属性，且不能复制或移动到普通形状图层；这为“派生内容有明确父级”提供了成熟先例。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)

### 5.2 何时转成独立对象

**只在用户显式要求独立编辑时转换。**合理动作包括“整体脱离路径/烘焙”或“将整条资产轨道转为独立资产”。转换后不再响应原路径重建，也不承诺以后自动合并回路径。

**第一版克制边界：**不提供派生子对象的隐式独立化；单击一棵树不会悄悄切断它与路径的关系。需要一次性特殊物件时，优先使用普通点状资产放置。是否支持“单个派生资产脱离”可留待明确需求，不在首版同时引入独立身份、局部覆盖和重建合并问题。

Blender 将 Make Instances Real/Realize Instances 作为明确操作，并说明真实几何可逐个体处理但大量复杂实例会显著影响性能；这支持“保留实例共享优势，独立化是显式且有代价的决定”。[Blender Realize Instances](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/realize_instances.html)、[Blender Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html)

### 5.3 沿路资产轨道的最小参数

行道树、路灯、灌木等应分别拥有轨道；改路灯种子不应重排树木。Blender 的长度采样、点实例旋转/缩放/资产索引和 ID+Seed，Unreal 的 Offset、Forward/Up Axis、Scale 与 Random Seed，共同提供以下字段分类的事实参照。[Blender Curve to Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_points.html)、[Blender Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html)、[Blender Random Value](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/utilities/random_value.html)、[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

| 参数组 | 本项目建议的产品语义 | 第一版约束 |
|---|---|---|
| 资产 | 单个资产或一个变体集合；保留资产库引用 | 变体由种子选择；不先引入复杂权重编辑器 |
| 侧别 | 左、右或两侧 | 左右由有向路径和本地上向定义；反向路径会换侧，需可预期 |
| 间距 | 沿路径弧长的名义间距，而不是每隔几个控制点 | 固定名义间距 + 明确尾端余量；不静默把整段间距拉伸 |
| 起止 | 起点缩进、终点缩进；是否显式包含端点 | 闭合路径接缝不重复生成；太短而无法容纳时可为零个，不强塞端点 |
| 横向位置 | 相对中心线的左右偏移；可附独立竖向偏移 | 不自动推断“路边”位置，偏移由道路/围墙预设给默认值 |
| 朝向 | 沿切线、固定方向或切线方向加额外偏航；资产保持指定上向 | 树通常保持竖直并随机偏航；灯可沿路径或朝路；不统一随机翻滚 |
| 随机性 | 资产品种、等比缩放、偏航抖动；可选间距/横向抖动 | 默认间距与横向抖动为零，避免侵入园路或穿墙；不承诺自动避让 |
| 种子 | 路径/轨道各自拥有稳定种子，相同输入得到相同输出 | 改一个轨道不影响另一个；改路径后槽位可随弧长变化，不承诺每棵树身份永久不变 |

Blender 官方对 Length 模式特别说明会向下取整以容纳完整采样，并指出路径长度变化时的跳动问题，因此“间距”必须同时定义余量和编辑后的稳定性，不能只暴露一个数字。[Blender Curve to Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_points.html)

### 5.4 随机与确定性的边界

**本项目建议：**种子控制“可复现的变化”，不是每次重建都换一套随机结果。相同路径、轨道参数、资产集合和种子应产生相同结果；用户改种子时，未开启抖动的理想位置不变，只改变变体、尺度或偏航。

**重要反例：**即使种子不变，插入节点、改变路径长度或修改起止缩进都可能改变采样槽位，不能宣称“任何编辑后同一棵树永远不移动”。若用户需要某棵树完全独立，应使用独立点状资产或显式脱离，而不是给派生系统添加不可见的例外。

Blender 的 Random Value 由 ID 和 Seed 驱动，并且不保证不同 ID/Seed 的输出值互异；因此种子解决的是复现性，不等于唯一性、最佳分布或碰撞避免。[Blender Random Value](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/utilities/random_value.html)

### 5.5 绿篱不能不加区分地套用行道树规则

绿篱至少有三种现实表达：

1. **连续规则绿篱**：更像有宽度、高度和材质的连续线状构造，可采用独立绿篱类型的截面。
2. **植物资产组成的有机绿篱**：沿路径重复植物资产，允许一定重叠，间距与冠幅相关。
3. **模数化绿篱模块**：按模块长度排列，末端需要截断、留空或特殊模块。

**本项目建议：**第一版在预设中明确选择其中一种，不把“绿篱”同时当连续墙和普通点状树。若采用资产带，应允许与行道树不同的重叠/间距默认值；若要求无缝、修剪整齐的外观，应采用连续线状类型。Unreal 的段网格与自然尺度/Scale to Width 选项说明模块适配需要显式策略，而非统一拉伸所有资产。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

### 5.6 与现有资产库联动所需的语义

**本项目建议：**可用于路径的资产至少要有可理解的落地锚点、前向、上向和自然尺寸。道路/围墙预设只提供兼容的资产集合与默认轨道参数；树和灯默认保持自然比例，围栏板等模块才考虑有限适配。

Unreal 明确提供 Forward Axis、Up Axis、Offset、Scale 和 Scale to Width，说明这些不是渲染器可以自动猜出的信息。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)

**未知：**当前资产库的锚点、朝向、自然尺寸、变体集合及元数据完备度未在本研究中核验，因此无法确认哪些现有资产可直接进入沿路预设。

---

## 六、第一版边界建议

### 6.1 明确做什么

| 范围 | 第一版承诺 |
|---|---|
| 路径 | 单条有序折线；开放/闭合；无分支；整体选择与节点移动/插入/删除 |
| 绘制反馈 | 使用当前类型和预设即时预览；无效段、极端拐角和交叉有明确提示 |
| 类型与预设 | 道路/园路与实体围墙分别拥有参数模式；同类预设切换保留路径 |
| 道路 | 通行面 + 可选左右路缘/人行道 + 材质 + 平齐端头 + 受控拐角 |
| 围墙 | 墙身高厚 + 可选顶帽 + 平齐封闭端头 + 受控拐角 |
| 高程 | 固定标高与整体竖向偏移；只读“随既有地形”仅在已有可靠地形语义时作为条件项 |
| 派生关系 | 连续构造与沿路资产默认归路径整体管理；改参数可重建；显式整体脱离 |
| 资产轨道 | 树、灯等独立轨道；弧长名义间距、侧别、偏移、朝向、有限随机和稳定种子 |
| 手工补位 | 广场/交叉口外观用面状轮廓；门用分段墙 + 点状门资产；特殊物件用点状资产 |

### 6.2 明确不做什么

| 不做项 | 原因与替代语义 |
|---|---|
| **自动交叉口、环岛、连通性分析** | 需要图节点、邻接和独立节点形状；首版用分段道路 + 面状补面，不宣称连通。[CityEngine Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm) |
| **自由 Bezier 道路编辑、逐节点切线/曲率/变宽** | 会同时扩大拐角、资产朝向、宽度插值与预览边界；首版只编辑折线节点。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine) |
| **复杂曲面、路拱、纵断面与自动土方** | “随地形”不等于合理坡度或土方设计；首版不抬升/下压地形。[Unreal Landscape Splines](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine) |
| **自动墙体门洞、阶梯坡墙、结构基础** | 首版用分段与独立门资产表达开口，范围限定为视觉/布局模型 |
| **派生子对象独立编辑后的自动合并** | 独立化是有代价的显式动作；首版优先普通点状资产或整体脱离。[Blender Realize Instances](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/realize_instances.html) |
| **自动避障、碰撞-free 散布、随机结果最优分布** | 种子只保证复现；特殊位置手工放点，不把随机性包装成规划能力 |
| **自由非均匀缩放到任意截面与资产** | 容易破坏现实尺寸和资产比例；统一入口只承诺可解释的等比结果 |
| **任意截面编辑器与通用节点图** | 目标是园区快速编辑，不是把 Blender/SketchUp 的全部建模自由度搬入首版 |

### 6.3 Three.js 技术可行性与产品结论分开

**已验证事实（以官方 r170 文档作为可复核版本）：**

- Curve 能按弧长参数取点、生成等距点和切线，并提供 Frenet Frames；弧长精度与 arcLengthDivisions 有关。[Curve](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/extras/core/Curve.html)
- ExtrudeGeometry 能把二维 Shape 沿三维 extrudePath 扫掠，提供步进和 UV 生成入口；路径扫掠不支持 bevel，且创建后修改 parameters 不会自动更新几何。[ExtrudeGeometry](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/geometries/ExtrudeGeometry.html)

**综合判断：**这些 API 支持“中心线 + 截面 + 弧长采样”的技术可行性，但不直接提供：

- 道路/围墙类型系统、参数合法性与现实尺寸约束；
- 锐角、自交、窄弯重叠和交叉口的完整产品政策；
- 节点编辑、撤销、对象归属、派生更新和独立化语义；
- 地形采样、地形修改或道路纵坡设计；
- 沿路资产的避让、稳定身份与种子管理。

因此，**“Three.js 能扫掠”不是“第一版应做自由道路”的理由；“第一版不做自动交叉口”也不是“Three.js 做不到”的结论，而是范围与可靠性的选择。**版本说明：当前 Three.js 文档页的动态抓取只返回导航，故此处引用官方仓库 r170 文档以固定证据；本研究未核验仓库当前 Three.js 版本，不把 r170 声称为本项目版本。

### 6.4 信息缺口与下一步产品裁定

1. **缩放语义：未知。**确认现有面轮廓的缩放是否改变厚度/高度/资产尺度，再决定线状对象如何保持同一产品语言。
2. **目标道路类别：未知。**若仅做园区步行路，可进一步裁掉车辆字段；若包含真实车行道路，宽度、转弯及安全相关数值需要另做地区规范调研，本报告不能替代。
3. **地形能力：未知。**确认是否已有可靠地形及高度查询语义，再决定“随既有地形”是否进入第一版；围墙坡地政策需单独裁定。
4. **独立化需求：未知。**确认用户是否必须单独移动某一棵派生树；若不是，首版维持“普通点状资产或整体脱离”更简单。
5. **资产元数据：未知。**检查候选树、灯、绿篱、门和围栏资产的锚点、前向/上向、自然尺寸及变体情况，才能判断预设默认可信度。
6. **建议的产品验收议题（不是实现计划）**：用直路、L 形、极锐角、短段、闭合墙、开放端、两条路径相交、门洞组合和两侧资产轨道确认语义；若支持地形，再增加横坡与纵坡案例。重点验证“用户是否看得懂会发生什么”，而非只验证能生成网格。

---

## 七、来源清单

以下来源均为官方文档；正文中的“本项目建议/综合判断”是基于这些事实的产品推导，不是来源原文。

### Esri CityEngine

1. [Graphs](https://doc.arcgis.com/en/cityengine/latest/help/help-graph-layer.htm)：节点、段、块；中心线与车道；自动派生子形状；父子归属与属性继承；图可用于墙体等其他线状要素。
2. [Segments / street parameters](https://doc.arcgis.com/en/cityengine/latest/help/help-layers-street-parameters.htm)：Total Width、Segment Offset、Bezier 采样 Precision、Create Shape、connectionStart/connectionEnd 与邻接类型。

### Epic Games / Unreal Engine

3. [Landscape Splines in Unreal Engine](https://dev.epicgames.com/documentation/en-us/unreal-engine/landscape-splines-in-unreal-engine)：道路、路径、围栏；非破坏式控制点/段/切线编辑；段与控制点网格；Half-Width、Offset、Scale、Forward/Up Axis、Random Seed；吸附地形与抬升/下压地形的区别。

### SketchUp

4. [Extruding with Follow Me](https://help.sketchup.com/en/sketchup/follow-me)：垂直截面的路径扫掠；基础版的逐几何编辑代价；Procedural Follow Me 的非破坏式路径与截面编辑。

### Blender

5. [Curve to Mesh](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_mesh.html)：路径与 Profile Curve、端帽、Miter Scale 及 Limit。
6. [Curve to Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/curve/operations/curve_to_points.html)：Count/Length/Evaluated 采样、切线/法线/旋转、长度取整及路径变长时的跳动提示。
7. [Instance on Points](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/instance_on_points.html)：点位置、Selection、实例选择/索引、Rotation、Scale 及 Make Instances Real 入口。
8. [Random Value](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/utilities/random_value.html)：ID、Seed、随机范围及随机值不保证互异。
9. [Realize Instances](https://docs.blender.org/manual/en/latest/modeling/geometry_nodes/instances/realize_instances.html)：实例转真实几何后的逐个体处理与性能代价。

### Three.js

10. [Curve — official repository, r170](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/extras/core/Curve.html)：弧长取点、等距点、切线、弧长精度与 Frenet Frames。
11. [ExtrudeGeometry — official repository, r170](https://github.com/mrdoob/three.js/blob/r170/docs/api/en/geometries/ExtrudeGeometry.html)：Shape 扫掠、extrudePath、UVGenerator、路径扫掠不支持 bevel、创建后参数不自动更新几何。
