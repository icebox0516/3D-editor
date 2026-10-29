# Vehicle 方法先例索引（车辆域）

> 归属：vehicle workflow（`.zcode/skills/asset-production/workflows/vehicle.md`）同步落点（spine §7）；域级索引（automobile 聚簇 + 后续车辆成员）。首建：T026.1 轿车（2026-10-29）。
>
> 用途（先例索引 = 方法摘要 + 导航，既非纯导航也非事实源——数值与细节回原任务书 / 原 Spec 核对，D40）：后续车辆成员（批二 SUV/接驳车/货车、自行车）经本索引检索同型先例，判定「可直接继承 / 按本资产改写 / Unknown」。

## 1. 资产入口

| 资产 | 入口 | 方法摘要（结构 × 材质 × 特别点） |
|---|---|---|
| 轿车 | `assets/asset_sedan.asset.ts` | 中型三厢（B 级带实测落带）：**下车体 loft**（37 站 × 18 点环——平面收窄/腰线/轮拱开窗在站函数键控）+ **温室（greenhouse）loft**（tumblehome 收窄）+ DLO 玻璃带（风挡/后风挡/侧窗双面板）+ 轮组 ×4（18 边内接圆柱——**名义半径顶点触地**：外接补偿方向反会致顶点入地）+ 灯组/格栅/镀铬/后视镜；**车漆纯参数化底材**（素色/金属漆两相按卡调 metalness——共享 program）+ rubber-mold 轮胎 + pole-metal 轮毂饰条复用（零新配方）；**「有卡无形态族」第三消费者**（shapeFamily size:1 闸门——D50）；6 卡车身色（default 白权重主卡/黑/灰/银/红/蓝——中国色占比证据）；2556 tri 单档；scaleJitter 0（比例身份承重——同车型不缩放抖动） |

## 2. 契约层（VehicleShapeProfile 草案 → 第二消费者转正候选）

- `src/runtime/procedural/vehicle/vehicleShapeProfile.ts`：27 字段全【家族共性候选】（轮组 6 / 底盘 7 / 车壳 10 / 灯组 4）——数值零出现、零运行时、preset 零字段（色卡链不入契约的结构性保证）。
- 消费点范式：资产侧 `SEDAN_PROFILE` 常量 + build 几何实现（27 字段全消费）；构建期一致性守护（length = wheelbase + 前后悬 互恰校验）。
- 转正路径（D37 六步第 6 步）：批二（SUV/接驳车/货车）消费后逐字段核验【家族共性】/【工程设定】两档分化；预期谱位差异记字段注释（货车 trunkRatio 高位 / SUV beltlineRatio 与 rideHeight 高位 / 接驳车单厢三段比退化）。

## 3. 生产方法先例（T026.1 首跑沉淀）

- **尺寸域承重带测试锁**：bbox 落 Spec 承重带 + 比例锚带内（车高/轮径、轴距/车长等）逐项 it——「错比例即玩具车」的测试面。
- **材料编排 = 串行合并模式**（vehicle Workflow §Step 1 授权）：复用优先评估在简报期完成（facilityMaterials API 面对照分层表），配方缺口才触发 park-shader-agent 补派遣——首例零新配方走通。
- **色卡链范式沿锥/伞**（parasol 全文为首要参照）：卡值私有域常量 + swatch 同源 + 未知卡归默认 + 跨卡几何逐位同构测试锁。
- **验收双横照**（vehicle Workflow §Step 3）：色卡链横向（同车多色 Contact Sheet = 池分桶端到端证据）+ 尺度横照（车与乔木/路灯/长椅同场——无玩具车感判据）。
- **观察位体例**（亚阈值不修沿 T025.2）：纯底材金属面光照依赖组（素色/金属漆分化弱 + 轮毂亮暗对比弱——envmap 缺失语境）+ 轮拱内面车身色（俯角特写位）——归 `docs/acceptance/t026/026.1/README.md` §③。
