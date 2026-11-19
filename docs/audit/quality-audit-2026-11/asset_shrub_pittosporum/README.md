# R-asset_shrub_pittosporum 渲染取证（B4-F2：blossom 白点层距离侵蚀复核）

> 渲染取证员·2（2026-11-16）｜审计原因：B4-F2「blossom 团簇卡花域（坡宽 0.03 +
> alphaTest 0.5 无 fat）@M25 白点层带 41.4%（014.3/014.13 录）是否受距离侵蚀压缩——
> 远距白点层是该资产花季身份第二卡的主读向」。
> 结论：**外观成立；疑点未坐实（已排除）**——无白点层选择性距离侵蚀；25m 白点仍可辨。

## 归属勘正（读档发现，非资产问题）

「41.4% @M25」是 **viburnum（珊瑚树）** 的记录：014.3 = 珊瑚树 Step 4（其 README
「M25 对 4.6m 灌木」+ 与 pittosporum 同视角对比句自证），014.13 A7 行明记
「viburnum 白点带 41.4%」。pittosporum 本体（014.2）既往**无 whitePct 记录**
（绿支口径 18.3% + 「白簇支 = 新增口径位」记档）。本轮 = pittosporum 白点层
距离曲线的**首次实测**；族带 [0.30,0.55]（014.3 定档：osmanthus 38.6 / viburnum 41.4）
作对照带消费。**体量选档协议（014.3 裁定 8 + 014.13 协议行「pittosporum 8」）：
1.5m 小灌木的判读距 = M8；M25 是 4.6m 大灌木档**——25m 对 pittosporum 为 2.9×
协议距外延（d/h 5.4 ↔ viburnum@25m 同比例距 = pittosporum@8m）。

## 环境与金丝雀

- Vite dev `:5185`（并行会话避让）+ Chrome for Testing 151 headless CDP `:9350`。
- **编辑器产品页路径**（014.2 tools/cdp.mjs + t0142-visual.mjs 先例）：`window.__pittosporum`
  生产 DEV 句柄（speciesRegistry:1979 表驱动），az35/el8 + freezeTime + mount/unmount
  同机位空帧差分——与 014.2/014.3 记录同口径可对账。
- **金丝雀 PASS**：三 canvas 拓扑 = 主画布 **1292×932 @ (0,0)**（014.13 记录逐位）+
  轴 88×88 + 小地图 198×138；最大 canvas 即主视口（editor-data.json canary）。
- **扫描设计**：DEV stage 挂载 = 高档静态 Mesh（无运行时换档）⇒ 6 距离扫描隔离
  B4-F2 的**光栅化侵蚀变量**（坡宽 0.03 `pittosporumMaterials.ts:580/600` + alphaTest
  0.5 `:810/:996`）；运行时表示链另行真评估器审计（supp-data.json lodTable：
  4/8/12m→high、16/25m→mid、41m→canopy，r=0.9934）。

## 白点层距离曲线（pixel-analysis.json——014.3 coverage-viburnum.mjs 判据逐字复用）

| 距 | whitePct | （亮支∪蓝移支） | greenPct | branchPct | 白:彩色比 |
|---|---|---|---|---|---|
| 4m | 25.3 | 16.8+8.5 | 48.8 | 25.9 | 0.34 |
| **8m（协议距）** | **31.1** | 16.8+14.3 | 35.3 | 33.6 | 0.47 |
| 12m | **31.7**（峰） | 17.5+14.3 | 27.1 | 41.2 | 0.54 |
| 16m | 27.5 | 14.8+12.8 | 22.1 | 50.3 | 0.55 |
| 25m | 22.8 | 15.0+7.9 | 15.6 | 61.6 | 0.59 |
| 41m | 17.5 | 11.7+5.8 | 7.4 | 75.0 | 0.70 |
| 对照 default 8m / 25m | **2.0 / 5.2** | — | 23.1 / 6.6 | — | — |

**侵蚀裁定（三判据同向）**：
1. **协议距在带**：8m（体量选档协议距）whitePct **31.1 ⊂ 族带 [0.30,0.55]**；
   12m 峰 31.7 仍在带——近中距无侵蚀。
2. **无选择性侵蚀**：12→41m 白支降 −44.8% vs 绿支降 **−72.7%**（绿降为白 1.6 倍）；
   branch 桶 +33.8pt = 全剪影统一 AA 暗混主导——花域坡宽/alphaTest 未产生白点特异
   的消失/压缩；**白:彩色比单调上升 0.34→0.70** = 远距白点层相对叶色更抗混。
3. **25m 白点仍可辨**（VLM 亲判 blossom-25m.png）：顶生白点成离散浅色团、无椒盐
   噪声化/无消失/无色偏，「能看出是开花灌木」；white 22.8% > green 15.6% = 远距
   第一色信号仍是花层。default 对照 2–5% 证白支判据花特异非伪影。

VLM 亲判 8m（blossom-8m.png）：花季读向成立（深绿灌木 + 顶生白簇）、无破相；
「白簇对比中等偏弱」微调候选记档（加密度/亮度 10–15%——观察位非缺陷）。

## 结构化账（editor-data.json + supp-data.json）

- 挂载账（页内 stats()）：blossom = 皮 3180 + 叶 1361×2 + 花 585×2 = **7072 tri**
  （模块头账目逐位；花卡 585 = 白点层结构份额）；全距扫描同账（高档静态恒定）。
- renderer.info（单丛 blossom high 8m，补充页）：calls 3 / **triangles 7074**（=7072+地面 2）
  / geometries 2 / textures 1。
- 构建耗时（30 样本）：blossom high mean **6.79ms**（4.4–25.4）/ default high 6.57ms /
  blossom mid 4.59ms。
- console：8 条全为 vite/常规日志，**零 error 零 exception**（console-readout.txt）。

## 帧清单（编辑器主画布 1292×932 视口 1920×1080）

blossom-4/8/12/16/25/41m + empty-4/8/12/16/25/41m（同机位卸载后差分对）+
default-8/25m 对照。工具：tools/cdp-editor.mjs（编辑器扫描）+ tools/supp-page.mjs/
supp.html（补充页）+ 复用 docs/acceptance/t014/014.3/tools/coverage-viburnum.mjs
（014.3 白系判据原器零改动——判据同源承证）。

## 进程清理

vite :5185 与 Chrome CDP :9350（临时 profile `$TEMP/pit-audit-9350`）取证毕已停，
端口复核 clean；在役 5173/5175/5180 等为并行会话所有未触碰。headless 帧软件渲染口径。
