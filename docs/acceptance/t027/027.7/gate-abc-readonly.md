# T027.7 族门 件②③ 取证记录（gate-abc——恢复代理 A' 补缺 + 主代理终审输入）

> 代理：恢复取证代理 A'（前任 A 配额截断——「重验 + 补缺」处置，不推倒重写）。
> 前任已交付重验：件① 预算全表（96 组合全落带 + identity 36 逐位同构 + presets D44 + 单档一致性——`gate-abc-budget-fulltable.result.json` 抽查 rows/summary 一致采信）+ 件② 帧采集（`tools/gate-abc-scale.result.json` + `frames/_scale/` 10 帧完好 + `frames/_refs/` 8 帧）。
> 本文件 = 件② 收尾（minY 谱 / 尺度对账 / 粒径连续性）+ 件③ 全部（contact / grain / moss 横照 + 像素量化）+ 判读双问**初判**（主代理终审亲判）。

## 0. 环境与金丝雀

- dev server 5274 + CDP 9340（headless Chrome 156）；主 canvas 1292×932 ≈ 主视口（金丝雀过，与前任记录一致）。
- 全部工具 console 零错误零警告（miny/contact/grain/moss 四工具收集器）。
- 像素量化全部本地工具（gate-abc-png.mjs 解码器），视觉模型仅导航。

## 1. 件② 收尾——minY 六语义谱并置（gate-abc-miny-spectrum.result.json）

采集法：页面动态 import 六资产 × 6 槽 `build({seed: morphSeedOf(id,slot), preset:'default'})` → `computeBoundingBox` 直读（独立第二路——与件① budget rows 的 default 卡 bbox **36/36 槽逐位一致**，两路交叉复核通过）。

口径：全高 H = maxY−minY（027.1 起六例统一含埋深段）；埋深比 = |minY|/H；maxY = 露出/出露高口径。

| 资产 | 语义 | 判据带（模块头工程记档位） | 实测（6 槽） | 落带 |
|---|---|---|---|---|
| garden_rock | 置石座埋 | \|minY\| 档比例化 [0.10, 0.50]（主景 0.28–0.50/腰石 0.14–0.26/点石 0.10–0.14；全槽 ≥0.10 下限） | \|minY\| 0.101–0.496；埋比 0.179–0.309；maxY 露出 0.225–2.273 | 6/6 ✓ |
| tree_stump | 根盘接地 | ≥5cm 浅埋 + 上界 ≤0.30×H_max（=0.33） | \|minY\| 0.051–0.120；埋比 0.109–0.180 | 6/6 ✓ |
| field_rock | 野石球嵌 | 构造锚 minY=−比×H，工程包络 [1/6, 1/3] | 埋比 0.186–0.278（6 槽全落带内） | 6/6 ✓ |
| deadwood | 倒木长轴接触 | 微陷上界 ≤0.15（sinkRaw [0.05,0.13] + 小径物理钳 ≤0.75R0 例外记档） | \|minY\| 0.051–0.097 | 6/6 ✓ |
| stepping_stone | 汀步功能踏面 | maxY=出露 E ∈ [0.02, 0.10] 双带；\|minY\| ≤ H_max×0.55 例外护栏（MIN_Y_RATIO_OVERRIDES 首例） | E 0.028–0.082；\|minY\| 0.027–0.050 ≤ 0.0699 | 6/6 ✓ |
| rockery | 假山整体拉底 | H 分数 [0.053, 0.087]（0.2–0.3m @ H≈3.5 比例化） | 埋比 0.054–0.076；\|minY\| 0.072–0.234 | 6/6 ✓ |

**六谱分立读向结论**：六语义判据带互不冲突且各自全槽落带——置石座埋（绝对带档比例化）∥ 树桩根盘浅埋（≥5cm 上界 0.30×H_max）∥ 野石球嵌（比值带构造锚）∥ 倒木长轴接触（微陷上界）∥ 汀步功能踏面（E 双带 + 0.55 例外护栏——例外表在案）∥ 假山整体拉底（H 分数带）。**stepping 例外表现状 = 0.55 例外首例，未扩**（B2 承接项输入）。

## 2. 件② 收尾——尺度谱数值对账（gate-abc-scale-recon.result.json）

实测（运行时 build 直读）vs meta.proceduralProfile 声明带（全高/全幅口径），容差 = assetTaxonomy RANGE_EPSILON 0.01 同源：

| 资产 | 声明 H 带 | 实测 H | 声明 W 带 | 实测 W | 落带 |
|---|---|---|---|---|---|
| garden_rock | 0.32–2.77 | 0.325–2.769 | 0.52–2.99 | 0.516–2.989 | 6/6 ✓ |
| tree_stump | 0.28–1.10 | 0.284–1.101 | 0.25–0.65 | 0.245–0.655 | 6/6 ✓ |
| field_rock | 0.058–0.694 | 0.058–0.694 | 0.071–0.887 | 0.071–0.887 | 6/6 ✓ |
| deadwood | 0.111–0.531 | 0.111–0.531 | 0.435–2.492 | 0.435–2.492 | 6/6 ✓ |
| stepping_stone | 0.061–0.127 | 0.061–0.127 | 0.429–1.342 | 0.486–1.343 | 6/6 ✓ |
| rockery | 1.305–3.956 | 1.305–3.956 | 1.768–4.045 | 1.769–4.045 | 6/6 ✓ |

- 严带外行 12 行全为边界舍入级（|差| ≤ 0.005 ≤ EPS/2——形态带端值抖动，非越带）。
- **单调连续承证**：六资产全槽落带 + 槽间无跳变（体量谱连续）。Spec 现实带参考列并置（详见 result JSON `specBand`——工程预算快照差异归各建造任务书已裁定项，不另立缺口）。
- maxY 露出/出露带见 minY 谱表（garden_rock [0.225, 2.273] 落声明露出带 [0.22, 2.27]；stepping E 落水/土双带包络）。

**粒径谱连续性一行结论**：野石槽谱两段离散实测漂石端 [0.337, 0.887] ∥ 卵石端 [0.071, 0.130]，段间隙 (0.130, 0.337) 无任何野石槽落入——**027.3 槽带间隙锁在族级六资产并置下保持**；散布消费三候选第一尺寸轴语义分立（野石粒径 ↔ 汀步进深 ↔ 倒木长径——027.5 域界三轴记档：带重叠不构成同槽冲突）。

## 3. 件③——六入口 Contact Sheet（frames/_contact/ + gate-abc-contact.result.json）

- 每入口一帧 6 槽 default 卡（seedBase 扫描 = 连续 6 seed 恰覆盖 0–5 全槽——逐槽可辨；count:6 3×2 网格 jitter:false 恒等姿态；az35/el30 + freezeTime(25) 同机位协议，档距按体量适配 7–32m）。
- 总拼 `contact-sheet-6entries.png`（3×2）+ 每入口 `contact-<id>.png` + 同距空参照 `o-empty-<id>.png` ×6（问二 diff 基准）。
- 六帧 placed 全 true、objects=6、console 零。

## 4. 件③——石面四键横照 + 木质直复用（frames/_grain/ + gate-abc-grain.result.json）

- 石面四键（family-specific①「石材质感横向」——同光照近机位 az35 + freezeTime(25)，读向互异**主代理终审**）：
  - `rock-grain_garden_rock.png`（风化粗面·竖向侵蚀槽）
  - `pebble-smooth_field_rock.png`（slot2 大水冲石圆槽·河磨光滑零方向槽）
  - `stepping-grain_stepping_stone.png`（剁斧麻点·极坐标顶面帧）
  - `rockery-grain_rockery.png`（矿物斑 + rim 勾缝·缝场帧）
  - 总拼 `grain-4keys-sheet.png`（2×2）
- 木质直复用一致（域内跨资产首例族级横照）：`stump-bark_tree_stump.png` ∥ `stump-bark_deadwood.png` + 对拼 `wood-bark-pair.png`——camphor 纵裂语言两资产同框（STUMP_BARK_GLSL 单源公共段——**初判一致**，主代理终审）。

## 5. 件③——苔覆位五数据点横照 + 像素量化（frames/_moss/ + gate-abc-moss.result.json）

采集法：同 seed 同机位 default/card 双帧差分（掩码 |ΔRGB|>40——背景自动零差剔除）+ 垂直 10 段/径向 6 段剖面 + 苔绿性验证；stepping 因 Home 重对焦双帧构图偏移改帧内苔绿判据（G−B>15 && G−R>5——moss 帧 3932px vs default 帧 0px 净增纯苔）。

| 数据点 | 资产/卡 | 掩码比 | 苔绿性 | 方向量化 | 读数 |
|---|---|---|---|---|---|
| 下部带 | garden_rock/moss | 0.0110 | +28.1 | 上/下半 = **0.00 / 1.00** | vertical-down-ok |
| 上部带 | field_rock/moss | 0.0118 | +25.7 | 上/下半 = **0.84 / 0.16** | vertical-up-ok |
| 上面梯度带 | deadwood/decayed | 0.0065 | +22.2 | 上/下半 = **0.98 / 0.03** | gradient-ok（上面富集 → 底面近零；严格单调性 az90 混合读向弱记主代理终审） |
| 踩踏排除带 | stepping_stone/moss | 帧内 3932px/0px | 净增纯苔 | 径向 = **[0.00, 0.19, 0.52, 0.10, 0.06, 0.13]**（内圈 0 → 0.52 环峰） | radial-exclusion-ok（踏面中央排除/边缘富集） |
| 石缝富集带 | rockery/moss | 0.0195 | +25.0 | 上/下半 = 0.11 / 0.89；垂直剖面峰×1 | 缝位多峰性弱（掩码合成序含下部/近水带叠加——缝网络读向主代理终审；027.6 已验缝富集不重跑） |

**覆位语境链族级收口初判**：五数据点方向量化互异成立——下部带（0/1）∥ 上部带（0.84/0.16）∥ 梯度带（0.98/0.03）∥ 径向中央排除（内 0 外 0.52）∥ 缝富集（下部+缝复合非单带）——**五覆位主导因子分立非冲突**（受光/重力/语境/功能/结构五轴——B4 承接项输入：五点判据化评估维持各配方注释散记 or 升格 precedents 索引条目，主代理裁定）。

## 6. 判读双问初判（主代理终审亲判——015.10 惯例）

**问一·六资产身份互异**：初判 **PASS**。六语义轴横照可辨（contact-sheet-6entries + grain/moss 横照）：
- 观赏置石（garden_rock——立姿单石·主景体量·粗面竖槽）∥ 竖桩（tree_stump——断面年轮 + 根盘）∥ 散布野石（field_rock——粒径谱 + 磨圆谱）∥ 躺卧倒木（deadwood——长轴 + 端面）∥ 功能踏面（stepping_stone——扁平 + 踩踏排除带）∥ 叠山构筑（rockery——多石复合 + 缝）。
- 结构性证据互异面：minY 六语义谱（§1）+ 粒径/体量带（§2）+ 材质键读向（§4）+ 苔覆位（§5）四通道分立。

**问二·零新增族级类别**：初判 **PASS**。注册面：六资产 taxonomy 全部 `{category: nature, family: natural-prop}`（budget-fulltable `summary.taxonomy`——family 既无新值也无新配对；assetTaxonomy FAMILY_MAJOR 无改）。视觉面：_contact 每入口同距 o-empty 空参照 ×6（place 前后帧 diff——六资产场景均只新增 place 对象本身，无意外对象/类别）。

## 7. 工具链与发现记档

- 新增工具（tools/，均 gate-abc-* / _ 前缀）：`gate-abc-miny.mjs`（minY 谱 + 尺度对账 + budget bbox 交叉复核）、`gate-abc-contact.mjs`、`gate-abc-grain.mjs`、`gate-abc-moss.mjs`（v3——见下）、`_moss-diag*.mjs`（诊断过程件，6 轮）、`_boot-check.mjs`/`cdp.mjs`/`gate-abc-png.mjs`（前任交付复用）。
- **【发现报主代理】place({preset}) 单卡桶装配竞态**：place 带卡 → 渲染侧 moss 桶装配存在竞态，画面恒 default（五轮诊断 _diag2–6：重载绕开亦失效、600ms–6s 稳定不变、非时序非缓存非 HMR；presets 数组路径与单卡路径**均受影响但偶发成功**——rockery 反复成功/其余反复失败，概率性）。**修复手法 = place 后按 027.1 visual-batch 同款 pressHome**（Home 全景键 focusAll 触发渲染侧重装配——027.1–027.6 所有 moss 帧链路天然含 Home 故从未触发；_diag6 决定性验证 4198 苔绿 px 逐位复现）。**本体（InstancedAssetPool/SourceCache 的 pending flush 竞态）未修**——src 零改动纪律，归主代理裁定位（疑与 A5 UI/事件链簇或 B 线资源契约相关）。
- 帧数账：_contact 13 帧（6+6 空+1 拼）+ _grain 8 帧（6+2 拼）+ _moss 11 帧（5+5 基+1 拼）= 32 帧，全部非零字节完好。

## 8. 产物清单

| 件 | 产物 |
|---|---|
| ② minY 谱 | `gate-abc-miny-spectrum.result.json` |
| ② 尺度对账 + 粒径连续性 | `gate-abc-scale-recon.result.json`（`grainSizeContinuity` 节） |
| ③ contact | `gate-abc-contact.result.json` + `frames/_contact/`（13 帧） |
| ③ grain | `gate-abc-grain.result.json` + `frames/_grain/`（8 帧） |
| ③ moss | `gate-abc-moss.result.json` + `frames/_moss/`（11 帧） |
| 初判记录 | 本文件（gate-abc-readonly.md） |
