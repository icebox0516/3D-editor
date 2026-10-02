# T013.4 取证落档——梅花（mume）DEV 出图面 + 像素量化 + 像素量化判读输入

> 3c 交付面（中断恢复「重验+补缺」模式——3a∥3b 已交付并经三门槛重验全绿〔npm test 326 文件/5568 测试、typecheck 零错、check:layers 737 过〕，3c 代码面已落盘〔mumeStage/bootstrap/注册面〕，本会话补齐浏览器出图证据面；`src/` 代码冻结零改动）。消费方 = Step 4 主代理判读（D30 三必做 + 判定表）。
> Spec：`docs/research/mume-reference.md` @1.0（消费摘要区花色白-淡粉 / 满壳 85–90% / zigzag 枝姿分层 / 皮第 19 语言灰绿平滑带）。
> Stage：`src/runtime/procedural/tree/mume/mumeStage.ts`（persica 同构复制；VIEW_TARGET_Y=3.7 实测定档，树高参考 5.4798/5.4530——模块头）。

## 环境

- Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
- **金丝雀**：页面 canvas ×3（主视口 1292×932 / 小地图 88×88 / 缩略 198×138）——主视口 canvas 为最大画布，截图绑定主视口 ✓（canary 读数入取证脚本返回值）。
- 量化工具：`tools/crownband-mume.mjs`（本地 node 零依赖；013.1 crownband-white 白系判据直接复用 + 013.3 crownband-persica 结构件派生；**一轮判据修正记档**见下节）。
- 近距仲裁帧工具：`tools/near-frames.mjs`（013.3 近帧纪律沿用——朵级/枝姿读向须 4–5m 近帧；复用 cdp.mjs 驱动）。
- 机位体量校验（012.3 教训承接）：5.5m 级树 @ M25 视心 3.7——树全高 ≈170px 屏占比（bbox 883–1049 × 461–617，量化掩膜实测），无远机位剔除；包围球完整入画。

## 量化结果

| 项 | 证据 | 判定 |
|---|---|---|
| baseline.png（default 白-淡粉单瓣满壳裸枝 M25 基线帧） | `baseline.png`（M25 = 25m/az35/el8 + day + freezeTime；D30 统一基线帧） | ✓ 已落档 |
| baseline-foliage.png（foliage 花后绿叶相同参数） | `baseline-foliage.png` | ✓ 已落档 |
| **default 白覆盖量化（主对账口径）** | `coverage-default.json`：白-淡粉带像素/冠带材料 = **84.8%** | ✓ **∈ MUME_M25_WHITE_COVERAGE_BAND [0.75, 0.90]**（crownband-white 口径直接复用——013.1 yedoensis 同带 88.0，白系第二点淡粉端） |
| default 三分账目 | 白 84.8 / 绿 4.6 / 枝+荫 10.6（材料 7278px，selfBox 27.8） | ✓ 绿 = 小枝光泽绿透现读数位（yedoensis 1.1% 对照——樱类灰褐小枝不显绿；梅绿小枝与白花同帧 = 裸枝期身份实测位）；枝 10.6 ⊂ 裸枝 10–15% 读向带（yedoensis 10.9 同位） |
| foliage 绿覆盖（信息读数） | `coverage-foliage.json`：**99.9%**（材料 6102px；白 0 / 枝 0） | ✓ 满冠绿叶主导（沿 013.1 foliage 信息读数先例不设硬带；**记档：灰绿皮基 #8a8f83 g−r=+5 落荫档绿支色相不可分——第 19 语言灰绿皮的像素级后果，branch≈0 部分为皮面归绿**） |
| 双卡并排载体 | `cards-14m.png`（mountCards 缺省 default 左 / foliage 右，viewCards 14m——两卡横向总跨 ≈12.5m 留边档）：左白右绿对照清晰、骨架逐位一致、幅比 ≈0.95–1.05、中距 zigzag 可辨、无交叠、无渲染异常 | ✓ 载体可用 |
| 近距仲裁帧 ×2 | `near-flower-4m.png`（朵级单瓣）/ `near-zigzag-5m.png`（zigzag 枝姿） | ✓ 双身份读向仲裁成立（见判读表） |
| 8 槽批量帧 | `slots.png`（mountSlots 缺省 default + viewSlots 32m）：8 棵完整可辨、槽间差异连续无突变、无交叠、花色同带 | ✓ 落档（013.4 交付面新增） |
| LOD 三档档间帧 | `levels.png`（mountLevels 缺省 slot-0/default + viewLevels 24m，high 左/mid 中/low 右）：轮廓体量连续无断崖、颜色档间无跳、Low 轻微稀疏感不破相 | ✓ 落档（013.4 交付面新增） |
| console 零错误零警告（含转台检视） | 取证脚本全程收集（挂载/双卡/8 槽/三档/转台四段遍历）：`console: []` | ✓ 零错误零警告 |
| stats 锚点账目 | default 皮 25966 / 卡 5158 / 2579 卡（= triangleCount 31124）；foliage 卡 4910 / 2455；cards 双卡合计（51932/10068/5034）；slots 8 槽皮面恒等 25966×8、卡 22203 合计（2467–3193/槽连续带）；levels 三档 25966+5826+330 递减（high/mid/low） | ✓ 逐位一致（取证脚本 stats；双卡皮面恒等 = rng 69690 骨架共享运行时证据） |

## 量化判据修正记档（crownband-mume.mjs 一轮，工具侧非 src）

- **首轮**沿 persica default 结构（绿支剔除 g−r>8 单轴 + 蓝剔限暗族 + 蓝移救援）→ **假值 whitePct 99.5**（材料仅剩 975px）：白-淡粉小卡（M25 ≈2–3px/卡）× 绿蓝天（树区天空实测 207/221/242——**天色本身 g−r=+14**）亚像素混色落 g−r 8–40 亮族 6303/7278px 被绿支整片剔出分母。**教训：单轴 g−r 绿剔对白系花 × 绿蓝天混色不适配（persica 淡红系花保暖不触发；yedoensis 无绿剔结构）**。
- **修正** = 回归 crownband-white 无剔除三分结构（绿判据双轴 g>r+8 && g>bl+8——天混像素 bl≥g 不进绿，真绿小枝 g>bl 单列身份读数位）；蓝移救援支不引入（对照实测救援版 69.8% 低于逐字版 84.8%——救援阈 r−g≥−10 反排除逐字蓝移支的强蓝移亮像素，白系以 013.1 逐字为准）。
- 冠带窗分卡（persica 结构件）：default ≤617（冠基 2.06m → 屏行 ≈615+2）/ foliage ≤623（1.92m → ≈621+2）；**窗界 ±5px 敏感性 0.5–0.6pp（<1pp）**——实测 612/617/622 → 白 85.3/84.8/84.2。
- 暗蓝支分母护栏（bl−r>20 && mean≤100）保留但当前机位窗内实测 **0px**（地面影在窗界外）。

## 帧判读输入（3c 证据面预验——终判归 Step 4 主代理）

| 判读项 | 帧证据 | 预验结论 |
|---|---|---|
| **身份主轴①白-淡粉单瓣满壳** | baseline（M25 白-淡粉满壳 + 圆头开张单干）+ near-flower-4m（**单瓣 5 圆瓣平开碟形成立**——瓣端圆钝无波缘无缺刻 + 蕊心淡黄可辨〔弱表达档〕+ 萼紫红褐 × 白瓣对比可辨 + 蕾粉→开白渐变） | 预验成立——像素 84.8% ∈ 带内同证 |
| **身份主轴②zigzag 枝姿（强表达首例）** | near-zigzag-5m（**末级细枝逐节折角之字形明确**——节间段 2.8–5cm ⊂ 2–5cm 带实测 + 大枝宽缓弧弯两层分化可辨 + 细枝绿色可辨）+ cards-14m（中距裸枝折角可辨——碎齿状轮廓 + 花列沿折线排布） | 预验成立——裸枝态与花壳同帧身份（任务书待裁决位 3/7 判读项双距覆盖） |
| **朵卡布局第三式（腋生列）** | near-flower-4m（**单生沿枝节位排列**——逐节单生、无团簇无伞形）+ cards-14m | 预验成立 |
| 双卡骨架一致性 | cards-14m：两树同 seed（rng 恒等 69690）主枝数/分枝高/冠形轮廓逐位对应 + 皮面三角恒等 25966=25966（stats） | 预验成立 |
| 横照（vs 三先例） | 白系第二点淡粉端（yedoensis 88.0% 白系同带同判据第二实测点）；色谱锚 #f2e1e5 R−G=17（谱系链 yedoensis 8 → cerasifera 20/73 → persica 36 → **mume 17 白系回归**）；单瓣碟形 vs persica 重瓣饱满 vs cerasifera 波缘 | Step 4 主代理判读位 |
| 树形/体量 | 双帧树高 ≈5.5m 级、幅比 0.95–1.05（⊂ 0.9–1.1 谱位带）、圆头开张单干 | 预验成立 |
| 槽差异连续性 | slots.png 八槽连续梯度无突变 + slots stats 卡数 2467–3193 连续带（皮面恒等 25966×8） | 预验成立 |
| LOD 档间连续 | levels.png 三档轮廓/颜色连续无断崖，Low 轻微稀疏不破相（levels stats 25966/5826/330 皮面递减账目对账） | 预验成立 |
| 无板状/卡片感/碎片感 | 三距帧（M25/14m/4m）+ slots/levels 判读零板状零条带零重复图样；花卡边缘干净 | 预验成立 |
| 无几何硬伤 | 七帧零穿插/零悬浮/零锯齿异常 | 预验成立 |

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 8 槽 + 三档 + 转台 console + 金丝雀）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.4/tools/t0134-visual.mjs
# 3) 近距仲裁帧
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.4/tools/near-frames.mjs
# 4) 覆盖量化（双模式）
node docs/acceptance/t013/013.4/tools/crownband-mume.mjs docs/acceptance/t013/013.4/empty.png docs/acceptance/t013/013.4/baseline.png default
node docs/acceptance/t013/013.4/tools/crownband-mume.mjs docs/acceptance/t013/013.4/empty.png docs/acceptance/t013/013.4/baseline-foliage.png foliage
```

## 取证机位能力缺口评估（3c 记档，归族门——Stage 模块头同源记档）

- 第 19 皮语言 = **灰绿平滑带零皮孔横纹**（vs 第 18 系干侧横纹带场）→ **无「干侧显纹需低机位」能力缺口**（缺口 D 维持榉树单例）；小枝 polished shiny green 门控带 3.2/4.5 + 二年生灰绿过渡带 2.1/3.4（5.5m 锚定）均在视心 3.7 取景域内可拍（near 帧已覆盖）。
- zigzag 裸枝态折角（L4/L5 末级）M25 主方位中距可辨（cards-14m 预验成立）——Stage 低目标机位能力本轮不补（同 013.1/013.2/013.3 口径，归族门 011.13 收口）。
- **M25 白系判据注意项（族级记档候选）**：白系花资产的白覆盖量化对「天色 g−r 本身 >0」的绿剔结构敏感——后续白系成员（白花木香/雪球荚蒾类）复用 crownband-white 无剔除三分结构，勿再引入单轴绿剔（本轮一轮修正记档）。

## 契约缺口记档（归族门，非阻塞）

- **无新增契约缺口**（presetSplitsGeometry 机制 / preset 池键 / CROWN_PRESETS 双卡两行 / mountSlots/mountLevels/mountWindDemo 句柄面均先例直接消费；材质树高锚 5.5 预定偏差 −0.37%/−0.85% ⊂ ±2% 一次锚准带零校准轮——Stage 模块头对账记档位）。
- 既有族级缺口重申适用：散布 provideSource 不携 preset → 散布实例恒 default 花相（物种表 crownColor 白-淡粉 0xf2e1e5 兜底）；冠基工程占位与 profile 无材质联动通道。

## Step 4 终判（主代理，2026-10-03——像素 + 放大仲裁双证据）

**身份判定 PASS：对照 Spec 身份读向（早春先花后叶白-淡粉单瓣满树小乔木 + 虬曲细枝 + 腋生列单生朵），三身份轴全立。**

| 判读项 | 终判 | 证据 |
|---|---|---|
| 白-淡粉单瓣满壳（身份①） | **成立** | 像素白覆盖 84.8% ∈ [0.75,0.90]（crownband-white 同带——yedoensis 88.0 白系第二点）；M25 有机团簇无卡片感；放大 2× 仲裁五瓣平开碟形可辨（6–10px 朵径五瓣放射、瓣端圆钝无波缘） |
| 先花后叶裸枝相 | **成立** | 基线帧裸枝满花；绿 4.6% = 小枝光泽绿透现（yedoensis 1.1% 对照）非叶卡 |
| 腋生列单生布局（布局第三式） | **成立（趋势级）** | 近帧沿枝逐节单生可辨、花贴节近无梗（vs cerasifera 点阵悬垂 / persica 贴枝竖卡——三式横照面齐） |
| zigzag 枝姿（身份②强表达首例） | **成立** | 基线 + 近帧 + 3× 放大三读一致：末级细枝之字折角可辨（节间 2.8–5cm ⊂ 2–5cm 带）+ 大枝宽缓弧两层分化；中距 14m 碎齿状轮廓可辨——裸枝态与花壳同帧身份成立 |
| 小枝绿 + 皮第 19 语言灰绿平滑 | **成立** | 绿小枝透现 4.6% 三源 Verified 读向；皮基 #8a8f83 G−R=+5 谱系唯一绿偏（亮度 140 最亮端） |
| 树形/体量/槽带/档间 | **成立** | 树高 ≈5.5m 级（材质锚 5.5 一次锚准零校准轮——偏差 −0.37%/−0.85% ⊂ ±2%）；幅比 0.95–1.05 ⊂ [0.9,1.1]；8 槽连续；三档无断崖 |
| console / 转台 | **通过** | 四段遍历零错误零警告 |
| **蕊淡黄/萼紫红褐/蕾粉端（近景弱表达位）** | **亚像素记档（非缺陷）** | 像素量化：蕊 0.002% / 萼 0.04% / 蕾粉端 0.003%（4m 帧差分掩膜 777826 树体像素）——2–2.5cm 朵径在 4m 机位的物理分辨率极限（与植物学现实一致）；放大 2× 复核蕊心仍不可辨、蕾淡粉少量混布可辨；SDF 域存在性归 mumeMaterials 测试锁定。3c 预验「可辨」为乐观读，以像素为准收敛（013.3 孤证仲裁先例沿用） |
| 「花片矩形感」孤证 | **推翻** | 近帧整帧判读曾报「绿色与白色方片散布」——3× 原生放大仲裁：有机圆形小花、边缘干净、无矩形硬边无满幅条带、之字折角可辨；同树另一近帧（4m）与 3c 六次预验均无此报——孤证不成立（T011.6 缺陷类排除） |

**横照判定（vs 三先例）**：色谱锚 #f2e1e5 R−G=17 白系回归（谱系链 yedoensis 8 → cerasifera 20/73 → persica 36 → mume 17——四系互斥第五点）；花型谱系 mume 单瓣碟形 vs cerasifera 波缘单生 vs persica 重瓣三层 vs yedoensis 团簇——四式齐；zigzag 可见性档位 = mume 花期裸枝直接可见 vs 国槐夏绿叶幕下弱表达（强弱表达分野先例验证——broadleaf.md 枝姿谱系加行）。

**契约缺口**：本资产无新增；M25 白系判据「勿单轴绿剔」族级注意项归族门复核（上文量化判据修正节）。

**校准轮数：零**（全部落带/成立——满壳带起步先验直中 + 材质树高锚一次锚准）。
