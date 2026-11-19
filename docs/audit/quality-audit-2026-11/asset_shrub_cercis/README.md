# asset_shrub_cercis 渲染取证（T034 质量审计 · 疑点 B4-F2 像素裁定）

> 取证 + 判读：2026-11-16（渲染取证员·1）。疑点：**干生束卡花域（坡宽 0.03 软场 + alphaTest 0.5 无 fat 补偿）在产品观距带是否出现 alphaTest 距离侵蚀，导致紫红花雾（crownBlossom #9c5a72 远读承重位，014.9 录 2.8%）实际覆盖低于设计意图——修复线常轨化后是否需补 fat，属像素裁定**。
> 通道：app 实拍路径（与 014.9 同源——`window.__cercis` 产品句柄 + day 固定灯光 + freezeTime；hydrant 审计同款 CDP 直驱）——vite dev `:5175`（共享）+ headless Chrome for Testing CDP `:9342`。金丝雀 PASS：主视口 canvas `ed-viewport__canvas` 1292×932 定位 + clip 同源截图（forensics-data.json canvasTopology，轴指示/小地图在案）。
> 机制注记：花 alpha 为程序化 SDF（`clamp(cerFDisc/0.03+0.5)`——cercisMaterials.ts:583；alphaTest 0.5 :851 + alphaToCoverage），**无纹理 mip 采样链**——经典 mip 侵蚀不存在；候选侵蚀机制 = 亚像素 fragment 二值采样（朵径 1.04–1.28cm @M14 投影 0.7–1.2px、坡宽 0.03 投影 <<1px），即 014.9 已录的「物理天花板」。

## 裁定：疑点未坐实——不需补 fat（帧内单变量对照闭合）

| 证据 | 值 | 判读 |
|---|---|---|
| **fat/thin 对称响应** | fat(αT 0.3) vs base(0.5) 差分 **620px**；thin(0.65) vs base **715px**（全落丛 bbox） | 0.5 处于敏感带**中位**而非侵蚀 cliff——若 0.5 正大量切花碎片，thin 应近似无变化而 fat 大量挽回；实测对称 → 无系统性单侧侵蚀 |
| **红轴挽回量** | 丛区红轴 base 18px → fat 25px（**+7px**，thin 17px） | fat 对花人口的挽回 ≈ 个位像素、不显著（小基数 AA 噪声内）——补 fat 收益不可辨 |
| **fat 近距副作用** | 近距 3m 红轴 1,143px → fat **1,756px（+53.5%）** | **朵视在尺寸系统性膨胀一半**——破坏「族内最小花档真比例直绘」的 FOC 1–1.3cm 种句硬锚（cerFRb 0.13–0.16 朵半径）——**不应补 fat** |
| **远读承重语义** | 丛区 vs 地面 r−g 均值差 ≈ 0（17/25/35m 三档 −0.7/+0.0/+0.8） | crownBlossom 远读承重 = **冠色行注册面**（swatch/统计面）+ 近中距花点人口，非全丛染色；2.8% 人口对丛均值 r−g 贡献期望 ≈ +1.8（014.9 口径代入）——实测 ≈0 与设计一致，非「覆盖缺失」 |
| **观距带覆盖曲线** | redAxis：near-3m 0.7% → M14 0.5% → 25m 0.3% → 35m 0%（本会话口径） | 平滑衰减无 cliff；25m+ 朵点低于红轴阈值归背景，远读身份由混相花雾观感承载（VLM：35m 仍读作有花色倾向灌木——灰褐底 + 紫红晕染，非纯枯枝/纯绿叶） |
| **外观基线** | 01-baseline-m14 VLM 亲判 | 裸枝盛花相 ✓（非绿叶相）、紫红干生花沿枝点状缀生 + 中上段密（反向梯度 ✓）、两段枝色（灰白老干/红褐新枝）✓、零渲染异常；花覆盖目测 3–5% 与 014.9 录 2.8% 同量级 |

## 跨会话读数差异记档（口径注意位，非资产问题）

本会话 M14 redAxis 0.5%（≈12–18px）vs 014.9 README 2.8%（≈68px）：①**cercis 源零改动**（`git diff c528c85..HEAD -- cercis/` 空、worktree 干净——资产层排除）；②两帧地面/天空带亮度逐位一致（ground 206/220/241 vs 207/221/241——无曝光差异）；③**同判据在 014.9 在盘 baseline.png 丛区测得红轴仅 4–8px**（本次 18px 反而更多）——红轴人口是**亚像素小基数统计量**，对风相位（freezeTime 冻结时点不同）、全页/clip 坐标映射、AA 混色敏感，跨会话绝对值不可比也不需可比；④本裁定全部采用**帧内单变量对照**（同帧同机位同 seed 仅改 alphaTest），免疫一切环境/口径差异。

## 帧清单（11 帧 + empty 成对）

| # | 帧 | 机位 | 用途 |
|---|---|---|---|
| 01/02 | baseline-m14 / empty | 17/35/8（M14 档——cercisStage.ts:26 缺省） | 复现位 + 差分基线 |
| 03/04 | near-3m / empty | 3/35/8 | 朵级设计意图基准（1.04–1.28cm 可辨带） |
| 05/06 | far-25m / empty | 25/35/8 | 观距带 |
| 07/08 | far-35m / empty | 35/35/8 | 远读花雾观感（VLM 判过） |
| 09 | fat-m14 | 同 01，canopy 材质 αT 0.5→0.3 | **fat 对照**（material[1] = canopy——asset:306 [bark, canopy]；needsUpdate 重编译） |
| 10 | thin-m14 | 同 01，αT 0.65 | 反向敏感性 |
| 11 | fat-near-3m | 同 03，αT 0.3 | **fat 近距副作用**（朵膨胀 +53.5% 实锤） |

注：「M17 档」无代码定义（M14 档 = 17m，cercisStage.ts:26）——以 17/25/35m 距离带覆盖产品观距带，记档口径注记。

## 数据（forensics-data.json + console-readout.txt）

- **mountStats**：皮 4,644 tri + 卡 1,584（残叶 281 + 束卡 511 → 792 卡）——**与 014.9 README stats 逐位一致**（几何人口与验收时相同实证）。
- **renderer.info**（主视口 clip）：mounted 7 calls / 12,470 tri = 主 6,228×2（皮 4,644+卡 1,584）+14 ✓；empty 3/14；geometries 15 / textures 5 / programs 9。
- **build()**（12 次 slot-0 default）：min 12.6 / median 23.4 / mean 32.9ms。
- **alphaTest 探针**：material[0] bark αT 0 / material[1] canopy αT 0.5 确认（材质分层与 :851 一致）。
- **console**：error 1 = favicon 404（app 固有）；warning = X4122 编译器噪声——零资产相关。
- coverage 同口径（014.9/tools/coverage-cercis.mjs）七对读数见 console-readout/量化段（本会话口径下 redAxis 0.5/0.7/0.6/0.7/1.2/0.3/0）。

## 复现

```bash
# vite :5175（共享 dev server）+ chrome :9342 后：
node tools/cercis-shoot.mjs
node ../../../acceptance/t014/014.9/tools/coverage-cercis.mjs 02-empty-m14.png 01-baseline-m14.png default
```
