# R-asset_bamboo_ventricosa 渲染取证（B6-F1 主承证位）

> 取证员：渲染取证员·2（2026-11-16）｜审计任务：034 资产质量审计 ｜ 疑点：B6-F1
> 「canopy 远档 y 比 +37.3% 仅有 bbox 构造账（基线 observed band + 代码钳位分析），
> High vs Canopy 同机位侧向远距出图可判定剪影高度失真在大规模散布消费距的可见性」
> ——Step 4 既有 26 帧未覆盖 canopy 档视觉取证。

## 环境

- Vite dev `:5183`（并行会话避让：5173/5175/5180 已占用）+ 无头 Chrome 157 CDP `:9346`（临时 profile）。
- **金丝雀 PASS**：单 canvas 全视口 `1920×1080 @ (0,0)`、drawingBuffer 1920×1080、webgl2、dpr 1（forensics-data.json `canary`）——最小取证页单渲染器，无小地图错绑面。
- 复现：`node tools/cdp-audit.mjs`（须先起 vite :5183 + chrome CDP :9346）→ `python -I tools/analyze.py`（量化 + crops）；槽位/包络探针 `node tools/span-probe.mjs`（vite middlewareMode，不起端口）。
- 表示源走生产路径：High/Mid = asset 入口 `build({seed, level})`；Canopy = `SPECIES_REGISTRY.ventricosa.independentCanopy(morphSeed, 'default')`。选档口径 = 真评估器 `evaluateLodRepresentation`（逐丛 m 与运行时选档随帧落 forensics-data.json `lod`）。

## 疑点定位（构造账，span-probe.mjs 实测）

- **y 比 +37.28% 全族最端 = slot-1**：High bbox 高 1.3752m → canopy bbox 高 1.8879m（ratio **1.372816** = 基线 `spanRatio.ventricosa.y` 上沿逐位）；其余槽 yCanopy 1.009–1.086。
- 溢高来源 = **伞形整丛叶幕壳下带**：slot-1 canopy 壳卡组 maxY **1.8879** vs 代表管组 maxY 1.3746（≈ High 顶 1.3752）——壳带自管基 ~0 拔起 0.51m。根因 `ventricosaGeometry.ts:1136` `half = max(crownH/4+margin/2, bandHalfW/0.85)`：slot-1 矮宽伞形（宽/高比族内最大）下宽度需求项主导，`:1137-1143` 底钳（centerY ≥ half·0.5）压过顶钳 → 壳带张成 [0, half≈1.89]，越过「y 顶由代表管末站承担」意图（multiplex 同构代码在高管幅比下天然不触发，其 y 带 [1.000,1.003]）。
- 消费距换算（主相机 fov 50 `src/runtime/Renderer.ts:419`；m = (d/r)·tan25°，r = slot-1 High 源几何包围球 1.3988）：**canopy 入界 m=16（`lodPolicy.ts:57`）⇒ d≈48m**；m=30 ⇒ 90m。

## 像素量化（pixel-analysis.json；在场差分阈值 24）

| 帧（同机位 90°/2° 侧向） | 表示 | 剪影高 px | 剪影宽 px | 植物px | 高比 |
|---|---|---|---|---|---|
| ab @48m（**m=16.01 = 运行时真实选 canopy 的入界距**，lod 记录承证） | High / Canopy | 32 / **42** | 46 / 60 | 439 / 1124 | **1.3125（+31.3%）** |
| ab @90m（m=30.02） | High / Canopy | 17 / **22** | 23 / 26 | 300px 级 | 1.2941（+29.4%） |
| pair @48m（左 High 或 Mid / 右 Canopy 并排） | — | 32 / **42** | — | — | **1.3125**（两 pair 帧同值） |
| grove @57m（45 丛 5×9×3m 混 8 槽，全场 m∈[16.2,23.1] → 运行时全选 canopy） | 全 canopy / 全 mid | 场带高 47 / 48 | — | **13,092 / 6,735**（1.94×） | 场级包络不变 |

- +37.3% 构造账在入界距实测落地为 **+31.3%（+10px @1080p）**，90m 仍有 +29.4%（+5px）；并排肉眼可辨（VLM 导航目测 30–40%，与像素闭合）。
- **mid→canopy 边界换档 pop = 同一丛剪影瞬间 +31% 高**（pair-mid-canopy-48m 左右同值差）——违反基线 spanRatio.rule 的 y 带意图（「thinStations 恒保末站 ⇒ 秆顶档间同高」；moso [0.99,1.01]）。ventricosa 行把 familyEnvelope.y 机械外推到 1.372816。
- **范围限定**：仅最矮槽 slot-1 显性（其余槽 +1–9%）；混槽散布场级高度包络不变（slot-1 膨大后 1.89m 仍低于高槽 canopy 2.00–2.04m）；grove 全幅判读「同一物种自然株高变异，无丛高到反常」（crops/crop-grove-canopy-57m.png + grove-canopy-57m.png VLM 导航）——**单丛并排可辨、场景级不破读**。
- 附带观察（非缺陷）：57m 处 canopy 场填充 1.94× 于 mid 场（远距 mid 叶卡稀疏读向 vs canopy 剪影吞并设计语义）；VLM ×6 放大提及远档条纹对比偏强（静态帧无闪烁证据，仅记档）。

## renderer.info 与构建耗时（forensics-data.json）

- 单丛（含地面 + 影 depth pass）：High **13,288 tri / 5 calls**；Canopy **594 tri / 5 calls**（= 2×296+2）——canopy 档 22.4× 省面。
- 45 丛散布场：canopy **26,642 tri / 181 calls / 46 geometries** vs mid 269,642 tri（**10.1×**）；textures 3 恒。
- 构建耗时（30 样本，slot-1）：High mean **4.36ms**（2.8–7.3）/ canopy 独立通道 mean **1.06ms**（0.6–2.9）。

## 帧清单

`baseline-slot0/1-high-4m`（身份基线，slot-0 近景判读「读作一丛矮竹，无破相」）｜
`pair-high-canopy-48m`、`pair-mid-canopy-48m`（并排主证）｜`ab-high/canopy-48m`+`empty-48m`、`ab-high/canopy-90m`+`empty-90m`（单丛同相机 A/B）｜`grove-canopy/mid/empty-57m`（大规模散布消费距）｜`crops/`（×6 判读裁剪 8 帧）。

## 结论

- **资产当前实际外观成立**（近景身份 + 远档散布场读向均成立，无破相帧；console 三条 = vite 连接 ×2 + PCFSoft 弃用告警，零错误零异常）。
- **B6-F1 坐实**：canopy 远档 y 比构造账 +37.3% 在真实消费距可见——入界距 48m 实测 +31.3%（+10px）、90m +29.4%，mid→canopy 换档即 +31% 剪影跳变；限定于最矮槽 slot-1（其余槽 ≤+9%），场景级混槽读向不破。severity=medium（LOD 档间连续性缺陷，非破相）；修复面 = ventricosaGeometry 壳带半高补偿/钳位序（geometry）。

## 进程清理

取证毕：vite :5183（exec_7509adfe）与 Chrome CDP :9346（含临时 profile `$TEMP/vnt-audit-profile-9346`）已停，端口复核 closed（见会话记录）。
