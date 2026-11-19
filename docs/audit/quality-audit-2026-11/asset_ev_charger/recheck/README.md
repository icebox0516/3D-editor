# B9-F3 整改复检出图取证（渲染复检员·B9，2026-11-17）

> 复检对象：**B9-F3**——`asset_ev_charger.asset.ts` 头注（:11 区）与行内注释（:117 区）「面板占正面 ≈51% / Spec ≈50–70% 带内」失实声称改为实测 **47.9%**（0.2184/0.4556 ㎡，面板 0.28×0.78 ÷ CAB 正面 0.34×1.34），并如实记档「低于 Weak 弱锚带下沿 ≈2pp、照片比读不承重、整取定档不入带」；**几何零改动**（面板 BoxGeometry 0.28×0.78 未动——发现首选路径 = 文档闭合，needsRenderRecheck=false）。
> 本复检职责：纯文档整改的外观无回归确认 + working tree 在位 **C-2** `mergePartsByMaterial` 组段压缩（公共整改，头注声明视觉零变化）的该资产侧实证 + 面板占比记档值的独立视觉对账。
> 通道：与 hydrant recheck 同会话同通道（共享 dev server `:5175` + headless Chrome CDP `:9356`；金丝雀 PASS 972×752 主视口，见 asset_hydrant/recheck/recheck-data.json）。

## 判定：整改达成（文档对账闭合 + 几何零改动实证 + 47.9% 记账值视觉复核成立）

| 复检项 | 判定 | 证据 |
|---|---|---|
| **几何零改动**（文档闭合路径前提） | ✅ | git diff 实读：面板段仅注释两处改写，`new THREE.BoxGeometry(0.28, 0.78, 0.012)` 与 `panel.translate(0, 0.96, ...)` 零触碰；本会话 e01/e02/e04/e05 逐帧 tris=**1,246**（616×2+14）恒定 |
| **47.9% 记账值独立复核** | ✅ | 双源闭合：① 构造账 0.28×0.78 ÷ 0.34×1.34 = **47.87%**（与记档 47.9% 逐位）；② VLM 亲判正对帧 e04：「黑色面板约占白色正面面积的 **45%~50%**」（目测带 ⊃ 构造账值）。像素粗掩膜法因柜体仅占画面中部、天空/地面亮区污染掩膜不承重（记档，未采信） |
| **外观无回归**（五件组 + 零缺陷） | ✅ | VLM 亲判 e02（侧向构图）+ e04（正对全身）：柜体完整入画、白漆/深色踢脚/充电枪白壳/黑色 U 形垂缆全部可辨、缆形自然、**无穿模/破面/悬浮/z-fighting**；e04 面板内急停红色圆钮辨识度高，屏/刷卡区暗态弱可读（静态暗屏设计读向，原审计同型观感位非缺陷） |
| **C-2 组段压缩（该资产侧）** | ✅ | build() 实测 materialSlots=**7**、geometry.groups=**8**（16 部件→8 组段：castIron 踢脚(0)与枪座(11)不相邻保持分段——工具头注声明设计位）；e03 散布场 134 实例 4 chunk drawCalls=**67**（4×8 组段×2 pass+3） |

### e02 构图记档（非缺陷）

e02 由 `__tree3aPerf.place(seed 7)` 掷骰旋 Y 生成，柜体呈侧向（面板未入画）——保留该帧作侧立面/枪缆判读，面板占比对账由补拍正对帧 e04/e05 承担（tools/ev-panel-reshoot.mjs：页内 import build() 直建 Mesh rotation.y=0，零掷骰）。

## 帧清单（5 帧，recheck-data.json 数据帧 e01–e03 + 补拍 e04/e05）

| # | 帧 | 机位 | 用途 |
|---|---|---|---|
| e01 | baseline-3m | 3.0m/az25/el8 | 基线（掷骰旋 Y 构图——VLM 判读外观五件组） |
| e02 | panel-close | 1.1m/az0（掷骰偏转） | 侧立面近景（构图记档见上；VLM 判读零缺陷） |
| e03 | scatter-field | 30m/az35/el16 | 散布场 134 实例（C-2 draw call 账） |
| e04 | front-full | 2.2m/az0 正对（直建 Mesh） | **面板占比对账主证帧**（VLM 目测 45–50%） |
| e05 | panel-front-close | 0.85m/az0 正对 | 面板细分近景（屏/急停/刷卡区暗态读向） |

## 数据

- renderer.info：e01/e02 calls=19 tris=1,246；e03 calls=67 tris=165,102（134×616×2+14 算术闭合）；programs 14。
- console：零资产相关错误（与 hydrant recheck 同会话汇总于 asset_hydrant/recheck/console-recheck.txt）。
- 原审计（2026-11-16）未含 asset_ev_charger 帧组——本目录为该资产在 T034 的首次出图留档；「无回归」以几何 diff 零触碰 + 构造账 + VLM 判读三角承证（无在盘旧帧可做像素对照，如实记档）。

## 复现

```bash
# 共享 vite :5175 + chrome CDP :9356
node tools/ev-panel-reshoot.mjs   # e04/e05 正对补拍（与 asset_hydrant/recheck/tools/recheck-shoot.mjs 同会话通道出 e01–e03）
```
