# T026.3 车辆批二（SUV/接驳车/货车）· 验收记录

> 车辆批二（vehicle Workflow 第二/三/四消费者，2026-10-30 取证）。
> Spec：`docs/research/vehicle-batch2-reference.md` @1.0（终审 PASS 零修正 2026-10-30）。
> **初判 + 主代理终审混合记录：S-1 已闭环（裁定成立 → 修复 → 复证 PASS，见③）；O-1/O-2/O-4 观察位经主代理终审维持亚阈值不修。**

## 环境与取证方法

- Chrome 156 headless（CDP 9336 直驱，`tools/cdp.mjs`）+ Vite dev 5261 ｜ 1920×1080 DPR=1 ｜ day 预设固定灯光 ｜ freezeTime(25) 冻结相位。
- 金丝雀：主 canvas 1292×932（视口 1920×1080 内主视口区，x 308–1600 / y 66–998）；另二 canvas 为 88×88 / 198×138 小地图——脚本取 `querySelector('canvas')` 首位即主视口，未错绑。
- 机位口径沿 026.1：view 16m/az35/el12 基线 + 后视 az+180；**Home 键实测行为 = focusAll 保方向重对焦距**（对内容 bbox 拟合取距——单件近景仍为前侧/后侧读向，多件场景会拉远；尺度横照首拍 spacing 8 过远不可判读，已收 spacing 5 复拍，工具注释留痕）。
- **取证判读方法披露**：headless 子代理无直接视觉通道，判读以「像素为准」数字化取证完成——`tools/_probe.mjs`（无依赖 PNG 解码 + ASCII 色块图 + 定点采样 + 成对帧差分）/ `_comp.mjs`（连通域）/ `_heights.mjs`（强像素行剖面）/ `_tile.mjs` `_fambbox.mjs` `_warm.mjs`（色族空间定位）/ `_measure.mjs`（空场-放置成对帧采集）。缩略混淆伪影纪律（014.13 A8）：ASCII 图仅定位，结论均以原尺寸定点采样复核。

## 三必做

### ① 身份判定（对照任务书 §Acceptance 三特征 × 三车）

| 车 | 特征 | 判读 | 帧/证据 |
|---|---|---|---|
| SUV | 高离地/两厢尾门三段比 21:62:17 | **成立**——后视帧尾门为大面高位玻璃门（无三厢行李箱台阶，短后悬）；侧帧腰线上抬、DLO 高窗 | close-asset_suv(-rear) |
| SUV | 下体黑色塑料包边（轮拱/侧裙哑光黑） | **成立**——16m 侧帧侧裙连续暗带（k 带 rgb(50,60,67) 级）；45° 俯角轮拱环为暗色包边（非车身色——优于轿车 O-3 同位） | close-asset_suv + suv-elevated-45 定点采样 |
| SUV | 车顶行李架双轨 + 六卡色域 | **成立**——el45 顶视车顶两道纵向暗轨；六卡白/黑/灰/银/红/蓝全在（见②） | suv-elevated-45 + suv-6cards |
| 接驳车 | 单厢平头 + 整圈侧窗带 | **成立**——az90 侧帧窗带 442–522px 连续带 + 立柱节律（B 蓝灰带内 S 亮柱间隔）；前围无机舱台阶 | close-asset_shuttle + shuttle-window-close |
| 接驳车 | 高顶窄体（2.04 高 / 1.49 宽）+ 小轮 0.512 | **成立**——近正交实测高宽比与谱位一致；轮径/车高比明显小于 SUV（小轮读向） | o-正交测量对 + close 帧 |
| 接驳车 | 透窗座椅色块可见 | **成立（S-1 闭环：初判 FAIL → 主代理裁定成立 → 修复 → 复证 PASS，见③）**——修复后 az90 侧近帧窗带内三枚座椅色块（3 排、间距 ≈ 0.85m → 90-100px、露出条高 ≈ 0.19m → ~20px；Δlum +63~+91 vs 带基；色向较同光照白漆参照偏暖：r/g 0.835-0.856 vs 白漆 0.808——绝对 r>g 被场景蓝光掩盖为全场景现象〔白漆同 b>r〕） | shuttle-window-seats（修复后）vs shuttle-window-close（修复前存档帧） |
| 货车 | 两段剪影（低驾驶室+高厢体肩线台阶） | **成立**——前视帧白色厢体高位 + 驾驶室低位 + 肩线台阶；后视帧厢体后壁全高大面 | close-asset_truck(-rear) |
| 货车 | 厢体大面恒白（跨卡） | **成立**——绿卡/蓝卡卡位仅驾驶室段着色（绿 rgb(68,133,114) / 蓝 rgb(46,81,163)），厢体面亮侧 rgb(223-227,251,255) 白、暗侧蓝灰白 | truck-3cards 定点采样 |
| 货车 | 长悬 + 厢体后门双开分线 | **长悬成立**（轴距 3.36/长 5.995 测试锁 + 侧帧悬长读向）；**分线不可辨（背光）**——az215 后视厢体后壁背光呈暗面，中低对比下分线未检出（记 O-2 观察位——主代理终审：维持不修，背光位中距非身份面） | close-asset_truck-rear |

**四车类谱位差分（族内高度谱，近正交 40m/el3 同机位成对帧实测，HUD 区已剔除）**：

| 车 | spec 高（m） | 实测像素高 | 实测比值 | spec 比值 |
|---|---|---|---|---|
| sedan | 1.470 | 43px | 1.00 | 1.00 |
| suv | 1.729（含行李架，资产头注实测） | 54px | 1.26 | 1.18 |
| shuttle | 2.04 | 57px | 1.33 | 1.39 |
| truck | 2.90 | 87px | 2.02 | 1.97 |

实测比单调递增且与 spec 比一致（±7% 内——43px 基线下 1px ≈ 2.3% 量化噪声；绝对尺寸另由测试 bbox 带锁：SUV [4.59-4.97]×[1.83-1.93]×[1.66-1.75] / shuttle [4.27-5.02]×[1.44-1.51]×[1.95-2.08] / truck H [2.85-2.95]，全绿）。构型互异成立：三厢 / 两厢 / 单厢 / 两段。

### ② 统一基线帧判定（固定机位 + freezeTime(25)，13 帧 + UI 12 帧）

| 帧 | stats（drawCalls/triangles/objects） | 判定 | 要点 |
|---|---|---|---|
| close-asset_suv.png | 19/5310/1 | PASS | 白车身/DLO 深色带/黑包边/贴地；车漆非哑光塑料 |
| close-asset_suv-rear.png | 19/5310/1 | PASS | 两厢尾门仲裁帧；尾灯暗红**左右两组对称**（rgb(68-69,44-46,48-50) @ (960-1020,720-740) 与 (1080-1082,718-722)） |
| close-asset_shuttle.png | 22/3880/1 | PASS | 单厢平头/整圈窗带/小轮；**S-1 修复后复拍版**（纯内件平移，外观剪影与 stats 逐位不变）；带内座椅亚像素级色块于 az35 斜角下 <8px 不单独判读，座椅判定由专用侧近帧承担 |
| close-asset_shuttle-rear.png | 22/3880/1 | PASS | 后壁大窗仲裁帧（玻璃蓝灰簇占后视前景 60%+）；尾灯中央小组 |
| close-asset_truck.png | 19/3418/1 | PASS | 两段剪影/厢体大面/长悬 |
| close-asset_truck-rear.png | 19/3418/1 | PASS（分线记 O-2） | 厢体后壁背光暗面；尾灯低位（保险杠级 (1024-1028,786-792)）；双开分线背光不可辨 |
| batch2-contact-sheet.png | 54/12580/3 | PASS | 三车同场三剪影可辨（白厢体高位/窗带单厢/两厢 SUV），高度谱互异 |
| suv-6cards.png | 99/31790/6 | PASS | 六色全可辨：白 (945,595) rgb(233,255,255) / 黑 (960,585) rgb(36,40,49) / 红 (800,660) rgb(108,40,63)（瓦片簇集中 x750-950）/ 蓝 (1000,795) rgb(28,56,121) / 灰 (1150,730) rgb(101,122,146) / 银（中性亮面 1060,760 rgb(185,201,222)）——六枚同几何（31790 ≈ 6×5298 逐卡同 tri）、间距一致无穿模；灰/银卡间分化弱记 O-1 |
| shuttle-3cards.png | 60/11612/3 | PASS | 三色可辨且空间分立：黄卡 x700-900（簇 rgb(209,198,83)）/ 白卡中位 / 青绿卡 x1000-1250（簇 rgb(76,151,151)——teal 带内 g≈b） |
| truck-3cards.png | 51/10226/3 | PASS | 绿驾驶室卡左（x750-950）/ 白卡中 / 蓝驾驶室卡右（x1100-1300）；**厢体跨卡恒白**（绿/蓝仅驾驶室段，厢体亮白/暗侧蓝灰白） |
| batch2-scale-context.png | 96/90088/7 | PASS | 四车+香樟+路灯+人同场（spacing 5）；比例关系由测试锁尺寸 + 近正交实测谱承证：车高/路灯（4.21m）= sedan 0.35（≈1/3）∼ truck 0.69；人 1.68m 肩线约车腰线上缘；香樟 7.41-9.32m 冠幅 3-4 倍车宽；无玩具车/巨人感（帧面读向与 026.1 sedan-scale-context 同档） |
| suv-elevated-45.png | 19/5310/1 | PASS | 俯视读向良好（车顶双轨/温室/四轮布局）；轮拱环暗色包边（定点 (880,635) rgb(50,58,65) 等）——见 O-3 |
| shuttle-window-close.png | 22/3880/1 | **修复前存档帧（S-1 闭环原始证据）** | 当时窗带内座椅色块 0 检出（505-521 行 × 18 列采样 0 暖像素）——修复后以 shuttle-window-seats.png 同机位复证 |
| shuttle-window-seats.png | 22/3880/1 | **PASS（S-1 复证帧，az90 侧近 7m/el6）** | 窗带 rgb(91,116,140) 带基上三枚亮色块 @ (875,520)/(960-980,515-522)/(1090,515)：rgb(152-179,182-209,196-226)、Δlum +63~+91、r/g 0.835-0.856 > 白漆参照 0.808（米色向）——几何对应 3 排 × 0.85m 间距、0.19m 露出条 |
| ui-01…ui-12（两轮 × 6 帧） | — | PASS | 冒烟判据链见下节 |

### ③ 契约缺口记档（有无都记）

- **S-1（已闭环：裁定成立 → 修复 → 复证 PASS）shuttle 透窗座椅色块不可见**：
  - **初判 FAIL**：az90 侧近帧与 az35 前侧帧双帧仲裁均 0 暖像素；代码面 `asset_shuttle.asset.ts` 窗带内侧暗色背板（z=±0.6/0.58，BELT+0.03→DLO_TOP 全窗高）位于座椅色块（z=±0.27，露 0.18-0.19m 条）**外侧**，几何遮挡，与设计意图（「窗带内米色座椅色块可见」/背板「座椅色块的对比底」）相反。
  - **主代理裁定成立 → 修复**（procedural-asset-agent 执行，测试全绿）：背板 z 0.6/0.58 → **0.05/0.04**（车厢中央暗色隔层——视线序 窗→座椅(0.27)→暗背板，背板保留对比底语义；纯平移，1918 tri 不变；修复记档 L336 行内注释）。
  - **复证 PASS**（`tools/_reverify.mjs`，canary 1292×932、stats 22/3880/1 与修复前逐位一致、console `[]`）：同机位 az90 侧近帧 `shuttle-window-seats.png` 带基 rgb(91,116,140) 上出现**三枚亮色块** @ (875,520)/(960-980,515-522)/(1090,515)，rgb(152-179,182-209,196-226)、Δlum +63~+91；几何对应 3 排 × 0.85m 间距（90-100px）与 0.19m 露出条（~20px）；色向较同光照白漆参照偏暖（r/g 0.835-0.856 vs 0.808）——米色座椅读向成立（绝对 r>g 被场景蓝光掩盖为全场景现象，白漆同 b>r）。修复前存档帧 `shuttle-window-close.png` 保留为闭环原始证据；`close-asset_shuttle.png` 已复拍为修复后版本。
- 零其他阻断缺口。观察位（亚阈值不修，主代理终审均维持）：

- **O-1 素色/金属漆卡间分化弱**（沿 026.1 O-1 同组）：SUV 六卡白/黑/红/蓝强可辨，灰/银两中性卡在 daylight 底材光照下微观光泽分化弱（026.1 已记「车漆注入配方升格位」触发条件不变）。
- **O-2 货车后门双开分线背光不可辨**（主代理终审：维持不修）：az215 后视厢体后壁为背光暗面，分线未检出；两段剪影/厢体大面/长悬身份不受影响（背光位中距非身份面）。近景打光档立项时再议。
- **O-3 SUV 轮拱内面暗色包边**（026.1 O-3 同型观察位改善项）：45° 俯角轮拱环读向哑光黑塑件而非车身色（优于轿车同位）；中距常规视角不可见，不修。
- **O-4 尾灯簇面积极小**：三车尾灯暗红簇 36-68px（2 步采样），可辨但小；SUV 双组对称最好、shuttle 中央小组、truck 低位组。低模预算内（灯组 48 tri/车），近景档再议。

## UI 冒烟（cdp.mjs + ui-smoke.mjs，1920×1080 headless，双轮）

判据链全绿（DOM 数据 + 定点像素双证；localStorage key `t3d-editor.asset-presets`）：

1. **轮 1（suv 黑卡）**：六色点渲染 titles = [当前色卡：白 / 切换到「黑」「灰」「银」「红」「蓝」]——与 presets 声明序一致；干净链 storeBefore=null；
2. 点第二点（黑）→ store = `{"asset_suv":"black"}`；
3. 点卡片 → Ghost 带卡：落点 (960,480) 采样 rgb(44-45,52-53,58-60) = 黑车身 ✓（ui-01-suv-black-ghost）→ 左键落地同点 rgb(43,50,56) ✓（…-placed）；
4. 重载激活态 active=[false,true,false,false,false,false] + store 双证（afterClick 读 [true,false,…] = React 滞后旧态已知现象沿 025.2/026.1）；
5. 持久化端到端：重载 → UI 点击放置 → Home 近景（…-placed-close，K 22.7% 大暗面车体）；
6. **轮 2（shuttle 青绿卡）**：三点 titles = [白 / 青绿 / 明黄] ✓ → 点第二点 → store = `{"asset_shuttle":"green"}` → Ghost 落点 rgb(82-83,161,159) = teal 绿车身 ✓ → 落地 rgb(80,155,154) ✓ → 重载激活 [false,true,false] ✓ → 近景帧 G 3.4% 绿族 ✓；
7. console 全动作零错误零警告：visual-batch + ui-smoke 两批 consoleLog 全 `[]`（含 13 场景真实编译、双轮 Ghost/放置/重载全链；收集器重载后安装沿 025.1 教训）。

## tri 契约

| 车 | meta triangleCount | 线 | 运行时单件（含影 pass 计） | 分账摘要（资产头注实测） |
|---|---|---|---|---|
| suv | 2648 | ≤6000 | 5310 | 车漆 1528（下车体 1224 + 温室 280 + 后视镜 24）/ 塑件 292（盒件 84 + 轮拱内衬 96 + 包边环 112）/ 轮毂辐条 432 / 轮胎 288 / 灯组 48 / 玻璃 24 / 亮金属 36 |
| shuttle | 1918 | ≤6000 | 3880 | 车漆 900（下车体 720 + 窗带框架 180）/ 轮毂辐条 432 / 轮胎 288 / 塑件 136 / 座椅 72 / 玻璃 30 / 灯组 48 / 顶棚 12 |
| truck | 1702 | ≤6000 | 3418 | 驾驶室 loft 640 / 轮毂辐条 480 / 轮胎 288 / 底盘深色 228（裙段 132 + 挡泥板 96）/ 灯组 48 / 厢体 12 / 玻璃 6 |

（卡链同几何：六卡 31790 ≈ 6×5298、三卡 11612 ≈ 3×3871、10226 ≈ 3×3409——跨卡 geometry 逐元素相等另有测试锁。）

## 契约层与接线（代码面证据索引）

- vehicleShapeProfile 契约转正（27 字段两档分化 + 谱位注释）与 harness 消费测试：`tests/runtime/procedural/assets/asset_{suv,shuttle,truck}.test.ts`（bbox 带锁/接地 minY=0/面数线/色卡锚对账/变奏纪律）。
- taxonomy `automobile` family 三新成员 + phase1/bootstrap 计数 70→73（任务书 Scope，测试全绿前置）。
- resolvePoolKey size:1 闸门第四/五/六消费者实证：六卡帧 + 三卡帧 + UI 持久化双轮（D50 语义沿轿车第三消费者先例）。

## 帧清单（docs/acceptance/t026/026.3/frames/，均 1920×1080 非零字节）

close-asset_{suv,shuttle,truck}.png（shuttle 为 S-1 修复后复拍版）｜ close-asset_{suv,shuttle,truck}-rear.png ｜ batch2-contact-sheet.png ｜ suv-6cards.png ｜ shuttle-3cards.png ｜ truck-3cards.png ｜ batch2-scale-context.png ｜ suv-elevated-45.png ｜ shuttle-window-close.png（S-1 修复前存档帧）｜ shuttle-window-seats.png（S-1 复证帧）｜ ui-01-suv-black-{dots,selected,ghost,placed,active-reload,placed-close}.png ｜ ui-07-shuttle-green-{dots,selected,ghost,placed,active-reload,placed-close}.png

## 附：取证辅助资产

- `frames/_measure/`：近正交测量对（o-empty/o-placed × sedan/suv/shuttle/truck，40m/el3——高度谱比值实测承证帧，生成器 `tools/_ortho.mjs`）；16m 机位成对帧（m-*）为过程中间态已删，可由 `tools/_measure.mjs` 复现。
- `tools/_reverify.mjs`：S-1 修复后复证批（close 复拍 + seats 帧 + console 收集）。
- `tools/_*.mjs`：无依赖像素取证工具族（PNG 解码/ASCII 色块图/成对差分/连通域/色族定位——README 判读列引用的采样与比值均由其产出）。
