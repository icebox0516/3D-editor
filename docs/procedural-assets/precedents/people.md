# People 方法先例索引（人物域）

> 归属：people workflow（`.zcode/skills/asset-production/workflows/people.md`）同步落点（spine §7）；域级索引（people 聚簇 + 后续人物成员）。首建：T026.2 行人/工作人员（2026-10-30）。
>
> 用途（先例索引 = 方法摘要 + 导航，既非纯导航也非事实源——数值与细节回原任务书 / 原 Spec 核对，D40）：后续人物成员（026.4 自行车骑行姿态候选、T003 人群散布消费、T005 行走动画位）经本索引检索同型先例，判定「可直接继承 / 按本资产改写 / Unknown」。

## 1. 资产入口

| 资产 | 入口 | 方法摘要（结构 × 材质 × 特别点） |
|---|---|---|
| 便装行人·站立 | `assets/asset_people_standing.asset.ts` | 男 P50 1.678m 身高锚（卫健委 2020 均值 + GB 10000-88 比例链组合）；7.5 头身构造（headHeight = H/headToHeightRatio——几何构造性保证）；便装六卡（default 深藏青——中性主导证据）；976 tri 单档；足底贴地 minY=0 严格；面部留白 |
| 便装行人·行走 | `assets/asset_people_walking.asset.ts` | 女 P50 1.570m 锚（女/男比 0.93 入口间覆盖）；行走瞬间静止帧 = 前支撑平足 + 后蹬离单支撑（后足趾 −12°/膝 35°/髋 −13°——前足足底为全身严格最低点）；步长 0.4421H ∈ 0.30–0.45H 带；走姿静止帧可信度判据全项测试锁；bbox 高 0.952H 步态降高为姿态几何事实 |
| 工作人员·站立 | `assets/asset_people_worker.asset.ts` | 男 P50 1.678m 锚 + 制服四卡（default 荧光黄绿 GB 20653 高可视语义 + 环卫橘红/保安深蓝/保洁灰）+ 反光条银灰高光环带（+64 tri）；身份辨识承重 = 荧光色块 + 反光条，非面部 |

三入口共享 `people/` 域模块（peopleShapeProfile + peopleConfigs + peopleSkeleton + peopleBodyGeometry + peopleMaterials）——**双轴变体首证：姿态/身份 = 多资产 id ∥ 服装色 = preset 卡**。

## 2. 契约层（PeopleShapeProfile 草案 → 后续消费者转正候选）

- `src/runtime/procedural/people/peopleShapeProfile.ts`：32 字段全【家族共性候选】（Profile 19 = 人体比例位 7 + 分件尺寸位 12〔主 5 + 头 3 + 手 2 + 足 2〕+ 姿态位 13〔单侧肢角 6 × 左右 + 躯干前倾 1〕）——数值零出现、零运行时、颜色零字段。
- 消费点范式：peopleConfigs（男/女 Profile + 站立/行走姿态表——Spec 引注）+ peopleSkeleton（关节链求解器纯函数——几何与测试双消费）+ peopleBodyGeometry（分件生成 + minY=0 收口）。
- 比例链自洽解：髋关节高 = 坐高比 0.5411H（GB 465+369+75 = 909 ≈ 坐高 908 毫米级闭合）；thighShankRatio/upperArmForearmRatio 双描述冗余守护（构建期 throw，sedan 悬置先例同型）。
- 转正路径（D37 六步第 6 步）：T003 人群散布 / 026.4 骑行姿态（坐姿关节角位候选核验点）/ T005 行走动画位声明。

## 3. 生产方法先例（T026.2 首跑沉淀）

- **Gate 强度人物档定档**：通用比例承重轻档——身高/头身比/肢体段比率承重（错头身比即失真）但无产品域车型级溯源；通道受限（WebSearch 配额 11-04）走 curl 直拉 + so.com SERP 快照簇 + ≥2 独立域聚簇升 Verified；照片无承重位时快筛不双问记档（身份/比例/色名主张承重于文本语料与标准）。
- **头身比三证仲裁法**：VLM 目测（6–6.5）vs 几何真值（H/7.5 构造性 + 测试锁 7–8 带）vs 本地像素分段（总高 502px/头 63–72px ≈ 7.0–8.0）——VLM 头部质量过计（发盖+颈+肩过渡计入）为 014.13 下采样误判同型第三例；比例类身份疑点以「几何构造 + 像素量化」双证关闭。
- **窄帧出画幅仲裁**：色卡链横照帧 VLM 计数 < 放置数时，以场景对象数（CDP stats objects）权威仲裁 + 加宽机位补帧——画幅裁剪非放置缺陷（本例 6 放置/窄帧 5 可见/宽帧 6 全可辨）。
- **人物距离档机位**：统一基线口径（az35/el12/Home/freezeTime(25)）下距离档按体量缩放——人近景 6m ≈ 轿车 16m 像素占位档；卡组 10m 需验出画幅（见上条）；横照 26m。
- **材质零新配方人物档**：服装/肤/发/鞋/反光条全纯参数化 MeshStandardMaterial（facility 谱系无布面语义——复用评估记档在模块头）；反光条银灰高光 = metalness 0.85/roughness 0.15 底材参数承载。
- **观察位体例**（亚阈值不修沿 025.2/026.1）：O-1 步态降高 4.8% 姿态几何事实 / O-2 深色卡间区分光照依赖 / O-3 walking widthRange 步幅纵深口径——归 `docs/acceptance/t026/026.2/README.md` §③。
