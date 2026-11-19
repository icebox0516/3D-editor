# asset_bamboo_fortunei 渲染取证（T034 质量审计 · 疑点 B6-F1 残余位）

> 取证：2026-11-16（渲染取证员·1）｜Vite dev `:5197` + headless Chrome for Testing 151 CDP `:9368`（本会话端口避让：5173/5175 为并行会话占用）。
> 疑点：草本档壳适配（`CANOPY_SHELL_MARGIN 0.06` / `SHELL_RATIO_CAP 2.30`——fortuneiGeometry.ts:297-307）后 canopy 档 y 比仍达 1.2736（基线 spanRatio.fortunei.y 上沿 1.273613），远距 canopy 出图判定适配后残余越界是否可读（地被片植 = 高密度散布主消费场景，canopy 档消费概率高）。
> 口径：y 比 = canopy bbox y 跨度 / high bbox y 跨度（bamboo-baseline.mjs:529-537 同式，页面内逐位复现）；「远距」= Runtime LOD 链 midToCanopy=16 / canopyToCulled=60（lodPolicy.ts:14-17；m=(d/r)·tan(fovY/2)，lodEvaluation.ts:7；r=high slot-0 boundingSphere 1.117m → m16=43.1m / m30=80.9m / m60=161.8m）。

## 结论

**疑点未坐实（unconfirmed→verified 否决）**：y 比 1.2736 几何越界逐位复现（8 槽实测带 [1.0183, 1.2736]，maxSlot=1 → 基线上沿 1.273613 逐位一致），但在 canopy 档实际消费距离带上渲染为**亚像素级剪影高差，远读不可读**。资产当前外观成立（近景身份帧 + canopy 构型帧 + 片植主消费场景帧三面承证，console/shader/glError 全零）。

## 帧清单（21 帧 + 亲判 4 帧）

| 帧 | 机位 | 用途 |
|---|---|---|
| 01/02 near-high-default/striped | 1.5m/35°/8°/fov42（030.6 Step4 near-1p5 同参） | 身份基线双卡（VLM：低矮竹丛圆丘铺地成立、无几何缺陷；条纹 1.5m 不可辨与 030.6 判读一致——0.6m 微距已闭合；双卡差分 12,716px 全落丛区 = 条纹载波生效） |
| 03/04 near-canopy(-striped) | 同上 | canopy 壳构型检查（VLM：8 管 + 横向壳带构型正确、贴地无破面、颜色合理） |
| 05-07 pair-m16/30/60 | 43.1/80.9/161.8m | **核心判定帧**：左 high 右 canopy 同 seed 同机位并排（VLM@ m16：两剪影可见、切换「几乎不可察觉」） |
| 08-16 solo-high/canopy/empty × m16/30/60 | 同上 | 同机位成对差分剪影量化（对 empty 差分阈值 10） |
| 17-21 field-canopy/high/empty | 25 丛 × 1.4m 交叠成片（030.6 Step4 groundcover 布置口径），54m/121m 俯 20° | 主消费场景（VLM@ 54m：连续地被读感、无异常高丛、圆丘剪影自然、无缺陷） |

## 量化（analyze-result.json + audit-data.json）

- **8 槽 y 比复现**：[1.0183, 1.2736]，slot-1 = 1.2736125664（ceil6 = 1.273613 = 基线上沿逐位）；xzCanopy 实测 ⊂ [1.05,1.32] 族带（远读剪影吞并设计语义）。
- **剪影高差（同机位对 empty 差分）**：m16 high 14px / canopy 14px（**Δ0px**）；m30 7/8px（Δ1px）；m60 3/3px（Δ0px）；field m20 整片 69/71px（Δ2px，顶行 371/371 同位）。几何投影期望 ~2.9px @m16（0.13m 高差）未出现——越界量集中在稀疏壳卡尖，密度阈值下剪影顶由代表管末站 + 连续壳带主导。
- **片植切换整体差分**：field-canopy vs field-high 同机位 6,738px = 0.66% 全幅（全落片植区，纹理重排量级非高度跳变）。
- **宽度向**：m16 canopy 剪影宽 58px vs high 45px（+29%）——xzCanopy 带内设计语义，像素可读但非越界（VLM 亦判宽度差更醒目）。
- **renderer.info**（1280×800 单 canvas，主+shadow 双 pass）：near-high 8 calls/10,816 tri；near-canopy 8/670（= 328×2+14 算术闭合）；field-canopy 36 calls/16,414 tri；field-high 36/271,996 tri（= 25×5401×2+14）；geometries 35 / textures 5 / programs 23（页全量）。
- **生成耗时**（slot-0 含材质）：high cold 20ms / warm 12ms；canopy cold 1.9ms / warm 1.1ms。
- console 全量 2 条（仅 vite debug 连接日志）；error/exception 0 / warning 0 / shader issues 0 / glError 0。
- 金丝雀：单 WebGLRenderer 最小页（无编辑器三上下文拓扑）——canvas 1280×800 即唯一视口，renderer.info 与截图同源（先例 parkbench/trashbin 同法）。

## 复现

```bash
npx vite --port 5197 --strictPort          # 项目根
chrome --headless=new --remote-debugging-port=9368 --enable-unsafe-swiftshader ...
node tools/shoot.mjs && python -I tools/analyze.py
```

## 观察位（非缺陷，归档）

- VLM 观感建议两条：canopy 远景色调偏蓝灰（浅色天空背景下对比度可再抬）；片植外缘壳底与地面接触「浮贴」感（可下沉或加深根部遮蔽）。均未量化坐实，非本疑点范围。
- 1.5m 白条纹不可分辨为条纹图案（载波统计混调生效）——030.6 Step4 已知位，0.6m 微距承证闭合，不重开。
