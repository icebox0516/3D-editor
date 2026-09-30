# Conifer 族级 Visual Probe（视觉探针）

> 定位：**T031 轻轨基建四件套之四**（决策锚 DECISIONS D46）——conifer 族统一视觉取证探针，轻轨成员（第五成员龙柏起）复用，**不再逐任务重写探针脚本**。与四件套其余三件的关系：Baseline（`../baselines/`）供数值期望；共享 Harness（`tests/support/procedural-tree/coniferFamilyHarness.ts`）供测试断言；本目录供**浏览器侧视觉/性能取证**。
>
> 血缘：t009 → t011.13 → t012 系逐任务探针的族级收编（012.5 族门终态手法泛化）；判据常数与口径逐字保持族先例（绿判据 `g > r+8 && g > b+8` / 差分阈值 24 / 采样 5000ms+30 帧预热）——**勿改判据常数**。

## 能力与用法

| 能力 | 工具 | 用法 |
|---|---|---|
| 基线帧（M25 三件套：25m/az35°/el8° · day · freezeTime） | `tools/conifer-baseline-shot.mjs` | `node tools/cdp.mjs tools/conifer-baseline-shot.mjs [--extra …] [--out <dir>]` → 每成员 `<sp>-baseline.png` + `empty.png`（crownband 差分对） |
| 拼图（contact sheet） | `tools/conifer-montage.mjs` + `tools/conifer-montage-shot.mjs` | 先 `node tools/conifer-montage.mjs [--manifest <json>]` 生成 HTML（缺省 = 冻结态 4 成员历史基线帧），再 `node tools/cdp.mjs tools/conifer-montage-shot.mjs [--out <file>]` |
| 混植检视（非性能口径，46m/90m 双距 + console 捕获） | `tools/conifer-mixed.mjs` | `node tools/cdp.mjs tools/conifer-mixed.mjs [--extra …] [--out <dir>]`（成员 + 夏栎 + 朴 round-robin×4） |
| 预算与表示（slot-0 三档实数 + 工程基线对账 + canopy d250/d450） | `tools/conifer-budget.mjs` | `node tools/cdp.mjs tools/conifer-budget.mjs [--extra …]` |
| 性能（vsync-off · SOP §4：阈值表 5 档 + 资源契约五条 + Shadow A/B） | `tools/conifer-perf.mjs` | `node tools/cdp.mjs tools/conifer-perf.mjs [--extra …]` |
| 密度量化（本地 node，双口径输出） | `tools/conifer-crownband.mjs` | `node tools/conifer-crownband.mjs <empty.png> <mounted.png>` |
| 像素 diff（回归对照） | `tools/pixel-diff.mjs` | `node tools/pixel-diff.mjs <a.png> <b.png>` |

**环境口径**（011.13/012.5 同构）：Vite dev `npx vite --port 5193` + Chrome `--headless --remote-debugging-port=9333 --window-size=1920,1080 --disable-gpu-vsync --disable-frame-rate-limit`；判读纪律 = console 零错误零警告 + 本地像素量化为锚。**进程用完即清**。

**轻轨成员扩展**：全部 CDP 探针支持 `--extra asset_tree_<id>[,…]` 追加成员（默认 = 冻结态 4 成员）——试点零改写纳入。输出默认 `out/`（临时产物，不入 git）；正式取证 `--out docs/acceptance/<epic>/<子任务>/`。

**#19 密度谱系口径采集位**：`conifer-crownband.mjs` 双分母输出——`crownBandGreenPct`（固定窗，历史谱系可比：33.0/34.3/22.8/45.2）与 `greenSelfBoxPct`（树冠投影带近似，消体量稀释）；采集后回填工程基线 `densitySpectrum.crownProjection`（`scripts/conifer-baseline.mjs`）。正式对账口径由对账任务书先声明（T031 待裁决位 2）。

## 旧任务目录复制件冻结清单（T031 Step 4 枚举记档，2026-09-30）

**冻结域 = `docs/acceptance/t012/` 五目录 tools 全部 57 件**；冻结 = 保留原位作历史取证复现件（各 README 复现节引用其路径），**不再作为新任务的复制/改写源**——新成员一律消费本目录族级探针。

| 类 | 件数 | 清单 | 可运行性 / 冻结理由 |
|---|---|---|---|
| A · 逐位复制件 | 8 | `cdp.mjs` ×4（012.1/012.2/012.4/012.5 各一，md5 `12174e1e…`）+ `pixel-diff.mjs` ×4（md5 `344bde5b…`） | 可运行（与族级本源逐位相同——md5 实证）；冻结理由 = 复制传播自族级本源收编起终止 |
| B · 同源分化探针 | 10（5 族） | t0123↔t0124 的 `bandwindow`/`crownband`/`winmask`/`wind`/`evidence`（同族血缘、成员参数已特化分化——diff 实证非逐位） | 冻结理由 = 逐任务取证复现件（参数任务特化不通用）；能力由族级 `conifer-crownband`/`conifer-baseline-shot` 泛化承接 |
| C · 任务专属脚本与数据 | 39 | 012.1（t0121-×3）、012.2（calib 系等 ×21）、012.3（×1 calib-shoot 等专属）、012.4（m75sun/vprofile/windrows 等）、012.5（t0125-×5 + budget-result.json + montage-src.html） | 冻结理由 = 当时取证的复现件/数据证据；复现按各 README 复现节（依赖当时环境口径与模块路径，不承诺永续可跑）；t0125-×5 经 2026-09-30 族门实跑验证 |

**「9 份」口径对账**（任务书待裁决位 5：执行时以枚举结果为准）：R3-Q1 共识「旧 9 份」为立项时估计——字面复制件实为 **8 份**（A 类），连同同源分化族（B 类）共 18 份「复制件」性质文件；冻结域按最完整口径收为 57 件全量。差异已记档，以本枚举为准。

## 冒烟验证记录（2026-09-30，T031 Step 4 门内实测）

| 工具 | 结果 | 记事 |
|---|---|---|
| conifer-montage / conifer-montage-shot | ✅ | 默认 4 成员 HTML + contact-sheet.png 截图链路通 |
| conifer-crownband | ✅ | 双口径输出通；**谱系局限记档**：绿判据 `g > b+8`（t0122 常数，勿改）对**蓝绿/灰绿叶色成员（雪松）不命中**（实测绿像素 ≈0）——此类成员密度读数待对账口径声明（非帧缺陷；判据常数改动须走先例纪律） |
| conifer-baseline-shot | ✅（三轮修正后） | ① clip 全页→主视口 canvas（D45 #4 场景域口径 + 占比金丝雀 58.1%）② 机位载体 = 各树 **Stage 面**（`__tree3aPerf` 是性能驱动面，机位目标不同——误用实证）③ 须先卸默认装配（`__tree3a.unmount()`，组合根默认园区场景）；empty 帧收尾同机位拍（空场无 Stage 提供机位）。bungeana 树形态 + 局部差分 bbox 验证正确 |
| conifer-budget | ✅ | 页面动态 import 几何/资产模块 + **工程基线 JSON 页面消费**通；slot-0 三档与基线逐位对账 `baselineMatch: true` ×4 |
| conifer-mixed | ✅ | 24 棵 round-robin + 46/90m 双距 + console 零噪声 |
| conifer-perf | ⚠️ 同构未全量跑 | 与 012.5 perf 探针逐字同构（仅成员表参数化——parseMembers 路径已被 budget/mixed 实测覆盖）；全量 5×5 约 5min+，首用前建议先单成员试跑 |

**数值口径提醒**：本探针帧为主视口 clip（1292×932）——与 012.x 整页帧（1920×1080）的固定窗读数**不逐位可比**（固定窗对帧域/机位敏感正是 #19 升级动机）；族谱系四值（33.0/34.3/22.8/45.2）为历史整页口径，对账时按对账任务书声明的口径重采。
