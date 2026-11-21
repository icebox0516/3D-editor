# Task 5b 验收证据：广场四预设、规则花坛 formal-bed 与边缘石定档

日期：2026-11-21。工作目录 `D:/3D-editor/.worktrees/park-editor-rebuild/park-editor`。
范围＝计划 Task 5 实现段（T5b）：`plazaRegion.ts` 广场四预设（混凝土大格/透水砖
小格/石材错缝/沥青无格，格线入 shader、UV 按世界坐标，各含铺装层＋收边＋表面
轻微变化）；`flowerbed.ts` formal-bed 分支（规则行列：萱草主体＋麦冬镶边、行距/
列距参数、边界裁剪不出半截株、硬质边缘收边，对照 natural-mixed 自然散布＋土缘；
seed 确定性）；边缘石视觉定档（阶段 1 遗留「0.08m 不可辨」两方案截图对比定档）；
两新资产进资产库卡片（消费 Task 2 卡片基建与 Task 5a 迁移接线）。
重门③（lint/check:isolation/全量 e2e/build/独立评审）归 Task 5 任务边界，由
编排器执行——本文件只记 T5b 定向证据。

## TDD 红→绿

**Step 1 红**（先写 `tests/unit/plazaFormalBed.test.ts` 再实现）：

```
$ npx vitest run tests/unit/plazaFormalBed.test.ts
Error: Cannot find module '../../src/generation/plazaRegion'
Test Files  1 failed (1)   Tests  no tests
```

**实现后绿**（一次到位，无中途跳过/todo/only）：

```
$ npx vitest run tests/unit/plazaFormalBed.test.ts
Test Files  1 passed (1)    Tests  17 passed (17)    Duration  1.43s
```

## 实现清单（变更文件）

- **新增 `src/generation/plazaRegion.ts`**：`buildPlazaRegion(region, preset)` →
  铺装层（role paving，`PLAZA_SURFACE_Y=0.06` 与道路路面同高；ShapeGeometry UV＝
  设计坐标＝世界米；全区间材质组）＋收边（role curb，`PLAZA_CURB_WIDTH=0.15`、
  基 0.04/顶 0.16 与道路路缘同高带、每边长方体补角闭合）。四预设
  concrete/permeable-brick/stone/asphalt 共享构造几何，未知预设显式报错；
  构造几何与 seed 无关（同轮廓同预设逐位恒定）。
- **`src/assets/materialRegistry.ts`**：
  - 新增 `PLAZA_PAVING_PARAMS` 单源（四预设分格参数）＋`createPlazaPavingMaterials`
    ——格线入 shader：`USE_UV` define 强制 vUv，onBeforeCompile 注入分格 GLSL
    （行错缝/缝宽抗锯齿/逐格明度哈希/高频细噪波），uniforms 挂
    `material.userData.plazaPattern` 供单测核验，`customProgramCacheKey` 按预设
    互异。混凝土 3m 大格齐缝、透水砖 0.2×0.1 隔行半砖、石材 0.6×0.3 隔行半板、
    沥青 `gridless` 只留细噪波（骨料斑点）。「轻微表面变化」＝逐格明度差＋细噪波
    双通道（材质层承载，铺装构造面保持平面——支撑高度语义不进视觉起伏，规格
    §3「材质噪波只承担视觉效果」）。
  - `createBorderMaterials` 按 preset 分支：`formal-bed`＝中灰石缘（定档后原调，
    见下），`natural-mixed`/缺省＝土缘（暗棕土体收边）——两分支纹理互异
    （单测断言 map uuid 互异）。道路铺装（preset 缺省）保持阶段 1 DataTexture
    透水砖路径不回归（单测钉面）。
- **`src/generation/flowerbed.ts`**：`generateFlowerbed` 按 `region.preset` 分派
  （未知预设显式报错）。formal-bed＝`formalPlantInstances`：行列格沿轮廓包络
  长轴居中铺排（列距沿长轴/行距沿短轴），格点按「点到轮廓距离」分工——距边
  ≤`FORMAL_EDGE_BAND_OF`(行/列距较大者)＋麦冬株冠半径＝麦冬镶边行，其余＝萱草
  主体；边界裁剪＝株冠半径（萱草 0.20m/麦冬 0.15m）整株取舍不出半截株；落点
  完全确定（无随机位置），株姿（旋转/0.90–1.05 缩放）与形态槽（8 槽）由
  `hashCell(seed,…)` 派生恒定；边缘石缘加高 `FORMAL_BORDER_HEIGHT=0.20`
  （定档结果，natural-mixed 保持 0.12 土缘）。行距/列距参数
  `region.params.rowSpacing/columnSpacing`（缺省各 0.5）。
- **`src/generation/regionCatalog.ts`**：注册 `plaza` builder（渐进点亮——类别
  下拉亮广场，停车场仍归 T11）。
- **`src/domain/project.ts` / `src/state/editorStore.ts` / `src/ui/ContextPanel.tsx`**：
  `Region.params` 扩 `rowSpacing?/columnSpacing?`；`setRegionParam` 键联合扩两键；
  ContextPanel 花坛面按预设切换——formal-bed 显示 行距/列距（0.3–1.5 clamp），
  natural-mixed 显示 密度，高度两者共显。
- **受影响既有测试更新**（渐进点亮推进，非不变量回退）：
  `regionCatalog.test.ts`（注册集合＋守卫改 parking-only）、`grass-water.spec.ts`
  （类别下拉选项加 plaza）、`flowerbed.test.ts`（natural 边缘改称土缘＋preset 随行）。

## 边缘石视觉定档（阶段 1 遗留「0.08m 不可辨」）

方法：真实浏览器（Playwright 自起 4173 dev server）渲染 10×6 formal-bed，近景
（2.2×2.4m 视窗对焦角部）与中景（整床）各一拍；三态对比＝基线（阶段 1 原样
0.12m 中灰石）、方案A 加高（0.20m 中灰石）、方案B 加对比（0.12m 浅花岗岩
[202,198,188]）。每态常量经源码暂置后运行临时采集 spec 拍摄，证据六帧：

- `task-5-edge-baseline-near/mid.png`、`task-5-edge-raise-near/mid.png`、
  `task-5-edge-contrast-near/mid.png`

判读（视觉模型三轮独立判读＋定向追问）：

- 近景：三态均可辨；加高态呈明显台阶与亮顶/暗侧双面（立体读向）；加对比态
  对深色种植土对比强、带清晰但「clear but slim」。
- 中景：加高态四面连续可辨（不依赖相邻色语境）；加对比态亮石在明草一侧被
  稀释（「competes visually with the bright grass」），远边与其他亮要素混淆。
- 基线在 10×6 床＋本机位下已可读（阶段 1 判读对象为 12m 床中景，遗留记录
  「隐约可辨」——床越大占比越小，遗留语境仍成立）。

**定档＝方案A 加高（`FORMAL_BORDER_HEIGHT` 0.12→0.20，石色保持中灰原调）**：
中景四面连续可辨不依赖相邻色语境；加对比方案的外侧（草地侧）对比增益被明亮
草色抵消。两态共同的「远距立体感弱」如实记档（石缘顶面宽仍 0.08m——本定档只
在计划给定的两方案内取舍，不加宽为第三方案）。定档值由
`plazaFormalBed.test.ts` 锁定（`FORMAL_BORDER_HEIGHT > 0.12` 数值钉面）。

## 定向 e2e（tests/e2e/plaza-formal-bed.spec.ts）

```
$ npx playwright test tests/e2e/plaza-formal-bed.spec.ts --project=default
ok 1 plaza generates paving plus curb, four presets recompute in place, undo …
ok 2 formal-bed rows differ from natural-mixed, row spacing param recomputes …
ok 3 new herb assets (hemerocallis/ophiopogon) place from library cards …
3 passed (20.2s)
```

- 广场：选类别即生成（铺装 Mesh 支撑面＋收边非支撑，恰 2 子对象）；四预设
  切换每档 ready 无失败，铺装几何跨预设同构（预期——差异在材质 shader）；三档
  撤销回 concrete 画面逐位一致；零 console/page 错误（= 注入 GLSL 编译通过，
  three 以 console error 暴露着色器编译失败）。
- formal-bed：与 natural-mixed 实例矩阵指纹互异；行距 0.7 原位重算画面变化
  ready；并排差分截图＋近景截图归档。
- 新资产：萱草/麦冬卡片在库（Task 5a 目录条目→Task 2 卡片基建自动出卡）；
  卡选 foliage → 放置落广场铺装支撑面 y=0.06；资产 owner 三档 lods 生成收口；
  属性面位置 X 变换＋撤销恢复。

截图证据（docs/acceptance/stage2/）：`task-5-plaza-concrete/permeable-brick/
stone/asphalt.png`（四预设近景，透视模型判读确认：混凝土 3m 直格连续、透水砖
20×10 隔行半砖暖灰红、沥青无格深灰细粒）、`task-5-formal-vs-natural.png`
（并排差分）、`task-5-formal-near.png`（行列＋镶边＋定档石缘——模型判读确认
规则行列对齐、石缘亮顶可读、边界无半截株）。

## 轻门核验（本任务口径）

| 命令 | 退出码 | 结果 |
| --- | ---: | --- |
| `npx vitest run tests/unit/plazaFormalBed.test.ts`（定向） | 0 | 17/17 |
| `npx vitest run`（全量 unit） | 0 | 31 文件 326/326 |
| `npm run typecheck` | 0 | 无诊断 |
| 受影响 e2e：plaza-formal-bed＋grass-water＋flowerbed-generation＋asset-library（default project） | 0 | 13/13 |

迭代轮次：1 轮修复（e2e 撤销断言以「拾取落点」为锚——放置位置来自射线命中点
而非精确设计点，改锚后 3/3）。临时采集 spec（zz-edge-capture）已删，不留测试
面。测试自起 4173 端口进程已由 Playwright 清理（复检仅 TIME_WAIT 无 LISTEN）。

## 观察项（非阻塞）

- 麦冬镶边行近景读向偏弱（与萱草同为绿色系、体量小）；结构由单测锁定（边带
  分工/株数/间距），视觉强化（更暗叶色或更大株）记后续微调候选。
- 混凝土逐格明度差在近景判读中偏弱（cellTint 0.05——「轻微」设计带内）；
  需要更强逐格差时可上调单源参数，不构成返工项。
- 运行受影响 e2e 顺带再生了 stage1/flowerbed-near/mid 与 task-4 grass/water
  近景截图（既有 spec 每次运行无条件重拍）：flowerbed 两帧内容变化＝
  natural-mixed 边缘按计划改土缘（预期）；task-4 两帧为同场景重拍的渲染噪声
  级差异（场景未改动）。

## 未验证项（如实记档）

- 重门③全量门（lint/check:isolation/全量 e2e 含 heavy+perf project/build）与
  独立评审：归 Task 5 任务边界，由编排器执行——本任务未跑，不代声明。
- 查看器导出（viewer-template 消费 shader 铺装材质）：materialRegistry 原样进
  ZIP 闭包、manifest v2 preset 字段既有链路携带，未单独出查看器截图验证。

## 重门独立评审处置（2026-11-21，逐条）

**①铺装基色 sRGB→linear 转换缺失（medium）——已修复。** 评审属实：数值构造器
`new THREE.Color(v)` 直写线性分量（three 0.187 语义，本仓 node_modules 源码
核实 Color.js:227 setRGB 经 ColorManagement.colorSpaceToWorking 转换、
Color.js:173 数值构造器不经），`[74,74,76]` 直写 0.2902 应为 linear 0.0685
（node 实测两值）。修复＝materialRegistry.createPlazaPavingMaterials 基色改经
`Color.setRGB(…, SRGBColorSpace)` 显式转换（缝色＝linear 基色×0.5 派生），
与同文件 DataTexture 路径 `colorSpace=SRGBColorSpace` 的既定 sRGB 约定对齐。
行为断言钉面（plazaFormalBed.test 新增 it：四预设 uBaseColor.r 恒小于其 sRGB
原值且沥青落 (0.05,0.09) 带）。修复后定向 e2e 重跑 3/3 重拍四预设截图，视觉
复核：沥青判读「dark charcoal-gray，与路缘强对比」（原「mid gray 明显偏浅」
已消除）、混凝土「natural mid-tone gray 无 washout、3m 格线完好」。透水砖/
石材同一转换点由单测循环断言覆盖，本轮未单独视觉判读。

**②flowerbed 头注与定档结论相左（low）——已修复。** 评审属实：头注曾写
「＋材质高对比花岗岩」，与定档（否决加对比、石色保持中灰原调）相左。头注
改为「两方案对比定档＝加高方案（FORMAL_BORDER_HEIGHT 0.12→0.20，石色保持
中灰原调；加对比方案被否决——浅花岗岩在明亮草地一侧被稀释）」，与
materialRegistry.createBorderMaterials 注释及本文件定档节一致。

**③广场/道路高度常量三处字面量复制（low）——已修复（单源化＋跨断言）。**
评审属实：0.06/0.16/0.04 独立复制无单源。处置＝roadNetwork 导出
`ROAD_CURB_BASE_Y`（原私有），plazaRegion 三常量改为引用道路单源
（`PLAZA_SURFACE_Y = ROAD_SURFACE_Y` 等语义别名）；plazaFormalBed.test 新增
跨断言 it（三对常量恒等），道路侧变更即测试红。「接道路无台阶/路缘同高」
语义由同源保证，不再是注释约定。

**处置后复跑（本会话实测）**：`npx vitest run`（全量 unit）31 文件 328/328
（含两道新断言）；`npm run typecheck` exit 0；`npx playwright test
tests/e2e/plaza-formal-bed.spec.ts --project=default` 3/3（四预设截图已按
修复后色彩重拍归档）。

