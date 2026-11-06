# Architecture 方法先例索引（建筑件域）

> 归属：architecture workflow（`.zcode/skills/asset-production/workflows/architecture.md`）同步落点（spine §7）；域级索引（structure 聚簇 + 后续建筑件成员）。首建：T028.1 廊架（2026-11-06）。
>
> 用途（先例索引 = 方法摘要 + 导航，既非纯导航也非事实源——数值与细节回原任务书 / 原 Spec 核对，D40）：后续建筑件成员（岗亭/配电柜/亭/花架连廊等 T028 清单）经本索引检索同型先例，判定「可直接继承 / 按本资产改写 / Unknown」。

## 1. 资产入口

| 资产 | 入口 | 方法摘要（结构 × 材质 × 特别点） |
|---|---|---|
| 廊架 | `assets/asset_pergola.asset.ts` | 双柱（双排柱）廊列标准形制（Spec @1.0 终审 PASS——18 锚 V13/I1/SS2/U1）：**柱→主梁→（±檩层）→顶层单向格栅** 构件层级〔主形制锚定；檩层候选位保留完整生成分支（P1 双层/P3 单层现实并存两做法），首例开关 false〕+ Box 基元族 + mergeGeometries 两段合并（木面组/金属栓组 2 groups 合批档）+ **构件关系四域关系约束**（净高/柱距/架深/格栅间距——建筑件身份承重面进结构断言）+ 坐凳联动件（柱间）+ 螺栓连接件小件；**timber-planed 新键**（防腐木刨面：沿轴纤维 + 生长带 + 木油缎面——**物体法线面族分闸** objectNormal: true〔侧面族 v 纹/±Y 面族 u 纹，metal-lathe-lid 通路第二消费者〕）+ metal-brush-pole 螺栓直复用；木色卡双卡（default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——**木变栓不变** + 跨卡几何恒等）；756 tri 单档；**人机工程尺度锚消费**（通行净高 2.5 ≥ 2.2 天津导则 A.5.3 官方锚——人可通行横照验证位）；scaleJitter 0 显式（净高/柱距模数身份承重，sedan 同型先例）；缺省单档 + 格栅合并档降档策略记档 |

## 2. 契约层（ArchitectureShapeProfile 草案期）

- `src/runtime/procedural/architecture/pergolaShapeProfile.ts`：**23 字段全【家族共性候选】草案**（T028.1 D37 六步第 3 步——框架/柱/梁/檩/格栅/坐凳/连接件七组扁平 extends；数值零出现、零运行时）。转正候选 = 岗亭（028.2）/亭（028.4）/花架连廊（028.5）第二消费者；配电柜（028.3）金属语言按域界判据另行评估。
- 文件名 = 资产前缀（草案期不占家族名——`pergolaShapeProfile` 而非 `architectureShapeProfile`，转正时随 D37 六步第 6 步裁定归并或维持）。
- 契约先例范式参照：vehicle/people ShapeProfile（头注 + 字段段 + 【家族共性候选】标注体例）。

## 3. 生产方法先例（T028.1 首跑沉淀）

- **域界定档三线判据**（本域路由判据，首例定档）：①体量档（人可通行/其下空间语义）②构件复杂度（多构件组合 + 构件间关系约束 vs 单体/段式）③家族契约层需求——判据落 workflow `architecture.md` §1 + 判据回写 `docs/research/facility-device-candidates.md` §4；后续成员按判据归档路由（岗亭/配电柜已裁定归 T028）。
- **材质帧域检验链第四案例——盒式六面帧**（027.1 柱面 → 027.5 极坐标 → 027.6 语义距离场 → 本例盒式六面）：多构件 Box 族轴向混向（柱 Y 长轴/梁 X 长轴/格栅 Z 长轴 + 单部件内双面族轴向互斥——如格栅 ±X 面 u=Z 成立而 ±Y 面 v=Z）⇒ **任何单轴纹理配方必有身份面失真** ⇒ 物体法线面族分闸（objectNormal 通路——侧立面族/水平面族分别取纹轴）；端面年轮不表达（端帽小件 v 纹近似端理取舍）。
- **首轮实测校准纪律续证**（027.5 同型）：超近距探针先证「方向正确」→ 中距像素取证判「对比度/频率过弱」→ 仅幅度域校准（带对比/纤维幅度频率/糙度调制——结构与成本零变化）记档配方注释。
- **假 GLB mock id 命名空间纪律**：bootstrap 测试假 id 须 testmock 前缀永久避开真实资产 id（T028.1 asset_pergola 撞名第三次重演后改 `asset_testmock_pavilion`——先例 asset_bench/asset_parkbench）。
- **色卡 Inferred 级不进首版**：金属灰候选（白钢/深黑褐照片快筛 Inferred）不入 presets——Verified 双相（红棕/碳化）才建卡，第三相无据不造（D44 #7）。
