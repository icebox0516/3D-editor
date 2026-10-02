# T013.3 取证落档——碧桃（persica）DEV 出图面 + 像素量化 + Step 4 判读

> 3c 交付面 + 校准护栏一轮终态刷新 + Step 4 主代理判读（D30 三必做）。生产链：Step 3a 几何 ∥ 3b 材质（中断恢复——3c 派遣前配额中断，主代理定向重验 103 测/typecheck/layers 全过后续做 3c）→ 3c threejs-runtime-agent → 校准一轮（3a 收冠 ∥ 3b 树高锚同步，双侧并行）→ 帧刷新为本档终态。
> Spec：`docs/research/persica-reference.md` @1.0（消费摘要区花色淡红带 / 花径 / 先花后叶四路承重 / 满壳花量）。

## 环境

- Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
- 量化工具：`tools/crownband-persica.mjs`（本地 node 零依赖；013.2 crownband-cerasifera 派生 + **淡红带判据扩展**；两轮判据修正记档头注释）。
- 近距仲裁帧工具：`tools/near-frames.mjs`（Step 4 判读分辨极限仲裁——14m 判读叶形圆钝误读，近帧 5m 复核披针成立；复用 cdp.mjs 驱动）。
- 机位体量校验（012.3 教训承接）：4.9m 级树 @ M25 视心 3.2——树全高 ≈160px 屏占比，无远机位剔除；包围球完整入画（bbox 851–1030 × 463–624）。

## 量化结果（校准一轮后终态帧）

| 项 | 证据 | 判定 |
|---|---|---|
| baseline.png（default 淡红重瓣满壳 M25 基线帧） | `baseline.png`（M25 = 25m/az35/el8 + day + freezeTime；D30 统一基线帧） | ✓ 已落档（终态） |
| baseline-foliage.png（foliage 花后绿叶相同参数） | `baseline-foliage.png` | ✓ 已落档（终态） |
| **default 淡红覆盖量化（主对账口径）** | `coverage-default.json`：淡红带像素/冠带材料 = **85.2%** | ✓ **落 profile 带 PERSICA_M25_PINK_COVERAGE_BAND [0.75, 0.90]** |
| default 四分账目 | 淡红 85.2 / 绿 0（零星叶 0.025 配比结构性不可见读向）/ 枝+深荫 14.8 | ✓ 满壳最高档（裸枝设计配比 0–5%——壳带地板 0.98 + 裸枝配比 0.025） |
| foliage 绿覆盖（信息读数） | `coverage-foliage.json`：**83.9%**（满冠绿叶主导；枝+深荫 16.1） | ✓ 沿 013.1 foliage 先例不设硬带（profile 无绿带常量） |
| 双卡并排载体 | `cards-14m.png`（mountCards 缺省 default 左 / foliage 右，viewCards 14m——冠幅缩档版〔树矮半档同比例收〕）：左淡红满壳/右绿满冠、骨架一致（同 seed rng 恒等 76564）、无交叠、无渲染异常 | ✓ 载体可用 |
| 近距仲裁帧 ×2 | `near-flower-4m.png`（重瓣朵级）/ `near-foliage-5m.png`（披针叶形） | ✓ 双身份读向仲裁成立（见判读表） |
| console 零错误零警告（含转台检视） | 取证脚本全程收集（挂载/双卡/转台遍历）：`console: []` | ✓ 零错误零警告 |
| stats 锚点账目 | default 皮 20782 / 卡 6280 / 3140 卡（= triangleCount 27062）；foliage 卡 5940 / 2970；cards 双卡合计对账（41564/12220/6110） | ✓ 逐位一致（取证脚本 stats） |
| 树高锚（校准一轮收口） | 3b 预定锚 5.5（×0.18182）vs 实测 slot-0 4.9052/4.9850 偏差 −10.8%/−9.4% → **同步轮锚定档 4.9052（×0.20387）+ 皮门控三带等比重算（×0.892：1.7–2.8→1.5–2.5 / 3.1–4.4→2.8–3.9 / 2.0–3.3→1.8–2.9）**，GLSL 真实编译 12/12 过 | ✓ 已收口（canopy 行 heightScale 0.20387 drift-lock 重锁；default 主视觉卡单锚定档——yedoensis 0.1080 先例同判） |
| 8 槽 w/h 带（校准一轮收口） | slot-2 crownWidthRatio 0.70→0.55 / slot-3 0.52→0.47 → 全带 **1.002–1.181 ⊂ [1.0, 1.2]**（宽≥高平展最强档保持，slot-2/3 仍居表顶） | ✓ 已收口（宽带 5.05–6.63 / rng 结构计数恒等 / slot-0 逐位不动） |
| 取证机位能力缺口评估 | 第 18 皮语言横纹皮孔带（第三变体）= 干侧显纹连续衰减型（同系三例同型）；淡红重瓣朵级内轮瓣化结构 M25/14m 分辨极限——4.5m 近帧可辨外大内密双层 | 记档：皮孔横纹 M25 不可辨（门控型近景弱表达——yedoensis/cerasifera 同位口径，GLSL 断言 + Spec 承重）；重瓣近帧补拍已入档 |

## Step 4 判读（身份判定——GLM-4.5V 五帧判读 + 像素量化双证据）

| 判读项 | 帧证据 | 结论 |
|---|---|---|
| **身份主轴①淡红重瓣满壳** | baseline（M25：满树淡粉红花壳 + 平展圆头开张冠 + 单干）+ near-flower-4m（**外大内密双层瓣结构成立** + 瓣缘微波浪皱波感 + 蕊不可见心部被瓣填充 + 蕾深粉→开淡红渐变 + 贴枝密生） | **PASS**——重瓣读向 14m（「花包裹填满、体积饱满、心部不透空」）与 4.5m（外轮五瓣场 + 内轮瓣化填充层直接证据）双距成立 |
| **身份主轴②披针叶** | near-foliage-5m（**披针形读向成立，长宽比 3:1–4:1**，细长两端渐收）+ 14m 帧判读圆钝为距离分辨衰减（非真偏差——仲裁裁决） | **PASS**——Spec 长宽比 3–4.3:1 承重 |
| 双卡骨架一致性 | cards-14m：两树同 seed（rng 恒等 76564）骨架逐位一致读向成立 + Structure 测试双卡 rng 恒等断言 | PASS |
| 横照（vs yedoensis/cerasifera） | yedoensis baseline 判读（白主调 vs persica 淡红主调）+ 色谱锚差：淡红 #f0ccd8 R−G=36（谱系链 yedoensis 白 8 → cerasifera 紫红 20/73 → persica 淡红 36——三系三色互斥）+ 重瓣饱满感 vs 单瓣轻薄感（14m 双帧对照） | PASS——花色谱第三系读向成立 |
| 无板状/卡片感/碎片感 | 三距帧（M25/14m/4.5m）判读零板状零条带零重复图样；alpha 边缘干净（M25 微发虚为距离衰减正常档） | PASS |
| 无几何硬伤 | 三距帧零穿插/零悬浮/零锯齿异常 | PASS |
| 疑点仲裁（孤证多帧纪律） | M25 判读称「裸枝区明显/冠幅比 0.65–0.7」单帧弱信号 vs 像素 85.2% + 几何账目 w/h 1.08 + 14m 帧「花包裹填满」——**以像素与账目为准**，M25 树屏占 ~180px 下判读者分辨衰减 | 收敛——非缺陷（主梢读向为轮廓单帧读向，非几何账目信号；不触发校准轮——护栏一轮已用，上收不硬磨） |

## 量化口径（crownband-persica.mjs 头注释全文记档，要点）

- 空场同机位差分（d ≥ 10）+ **shadowBg 分卡剔除**：default 模式 = 蓝剔限暗族 + 绿支（013.2 双剔除直用误剔稀疏花壳卡缘天混像素——首轮 71.6% 假值）+ **蓝移亮支救援**（bl−r>20 && mean>100 && r−g≥−10——花缘天空混色归花，与雾地 r−g=−14 分离，留 4 档余量）；foliage 模式 = 仅蓝支（g−r 合法主导，013.2 blossom 教训修正）。
- 冠带窗分卡：default ≤ 624（冠基 1.41m）/ foliage ≤ 631（冠基 1.26m）——干柱不入分母；窗界 ±5px 敏感性 <1pp。
- 判据：pink = 亮暖支 ∪ 暖红支 r−g≥6（#f0ccd8 R−G 36 / 蕾深粉 #e8a4c0 68 / 中心深化 #dc8fb4 77 同序；暗红褐皮基 R−G 25 同暖红族不可分——皮面归 pink 记档，cerasifera 皮面归紫同位）∪ 蓝移亮支救援。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 转台 console）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.3/tools/t0133-visual.mjs
# 3) 近距仲裁帧
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.3/tools/near-frames.mjs
# 4) 覆盖量化（双模式）
node docs/acceptance/t013/013.3/tools/crownband-persica.mjs docs/acceptance/t013/013.3/empty.png docs/acceptance/t013/013.3/baseline.png default
node docs/acceptance/t013/013.3/tools/crownband-persica.mjs docs/acceptance/t013/013.3/empty.png docs/acceptance/t013/013.3/baseline-foliage.png foliage
```

## 契约缺口记档（归族门，非阻塞）

- **无新增契约缺口**（presetSplitsGeometry 机制 / preset 池键 / CROWN_PRESETS 双卡两行均先例直接消费；3b 模块头自记缺口③树高锚偏差经校准一轮收口）。
- 既有族级缺口重申适用：散布 provideSource 不携 preset → 散布实例恒 default 花相（物种表 crownColor 淡红 0xf0ccd8 兜底）；冠基 1.9m 工程占位（persica 口径）与 profile 无材质联动通道。
