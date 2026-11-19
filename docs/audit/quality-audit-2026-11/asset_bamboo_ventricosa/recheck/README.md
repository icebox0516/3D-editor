# B6-F1 整改复检出图取证（渲染复检员·B6，2026-11-17）

> 复检对象：竹批整改 = ①【geometry】ventricosa SHELL_RATIO_CAP 0.85→2.3 + 上带壳顶下限钳
> （ventricosaGeometry.ts:308/:1149-1161）；②【shader】R-asset_bamboo_fortunei-3 裁定跳过
> （零改动——观察位归族门处置，三层依据见整改摘要）；③【geometry】B6-F1 fortunei 判定面
> 零改动确认。修复前取证帧/数据保留于上级目录（tools/crops/pixel-analysis.json/forensics-data.json）。
> 环境：Vite dev `:5213` + 系统无头 Chrome 157 CDP `:9413`（临时 profile；并行会话避让——
> 5173/5175/5180/5191 当时被占用）。金丝雀 PASS：单 canvas 全视口 1920×1080 @ (0,0)、
> drawingBuffer 1920×1080、webgl2、dpr 1（recheck-data.json `canary`）。

## 判定：整改达成（ventricosa 修复面像素闭合 + fortunei 跳过面零改动成立）

## 一、ventricosa 修复面（B6-F1 坐实缺陷的整改）

### 构造账复检（span-probe.mjs 本会话复跑，middlewareMode 零端口）

- slot-1 yCanopy **1.372816 → 1.013944**（+37.3% 越顶消除）；全 8 槽 yCanopy
  [1.00933, 1.013944]；壳顶 1.3944 ≈ 代表管顶 1.3746 + TOP_SLACK 0.02（亚毫米自洽）；
  壳底 0.1568（修复前壳带自管基 ~0 拔起——伞形下带低位读向保持）。
- rHigh 全槽不变（slot-1 = 1.3988）⇒ m16→48m / m30→90m 消费距口径逐位可复用。
- xzCanopy 逐位不变：`node scripts/bamboo-baseline.mjs verify` exit=1 **恰 1 项差异**
  （spanRatio.y 在盘 [0.999755,1.372816] ↔ 实测 [0.999755,1.013945]，下沿逐位一致、
  上沿为缺陷旧值）⇒ 其余全部字段（含 xzCanopy）与基线冻结行逐位一致 = 修复前后
  逐位不变（卡宽恒 = bandHalfW 语义坐实）。基线行重产归主代理/族门 030.7 裁定
  （冻结条款设计内信号，本复检未动基线）。

### 像素量化（analyze-recheck.py 在场差分阈值 24；修复前值 = pixel-analysis.json）

| 判据（slot-1，侧向 90°/2°） | 修复前 | 修复后 | 判定 |
|---|---|---|---|
| ab @48m（m=16.01 入界，lod 记录承证）剪影高 High/Canopy | 32/**42** px（1.3125，+31.3%） | 32/**32** px（**1.0000，Δ0px**） | ✅ 消除 |
| ab @90m（m=30.02） | 17/**22** px（1.2941，+29.4%） | 17/**16** px（0.9412，Δ−1px） | ✅ 消除（±1px 量化桶；构造 +1.4% 期望 +0.24px @17px） |
| pair-high-canopy @48m 左右剪影高 | 1.3125（+10px 跳变） | **1.0312（Δ+1px）** | ✅ 肉眼不可辨 |
| pair-mid-canopy @48m（换档 pop 位） | 同 1.3125 | **1.0312（Δ+1px）** | ✅ mid→canopy 换档 pop 消除 |
| grove @57m 场带高 canopy/mid | 47 / 48 px | **47 / 48 px（逐位不变）** | ✅ 场级包络回归 |
| 宽度比 @48m（xzCanopy 带内设计语义，非判据） | 46/60（+30%） | 46/57（+24%） | 带内读向保持 |
| canopy 植物px @48m | 1124（壳带膨胀填充） | 612 | 壳带收回后回落（缺陷态填充消除） |
| grove canopy 填充 vs mid | 13,092 / 6,735（1.94×） | 11,319 / 6,635（1.71×） | mid 侧 −1.5% = 风相位帧间噪声带 |

### VLM 亲判（analyze_image，3 帧）

- crop-pair-high-canopy-48m（修复后）：左右高度基本一致（目测差 <5%）、无剪影跳变、
  宽度协调——与像素 Δ+1px/+3.1% 闭合。
- crop-baseline-slot1-canopy-4m（**修复面新增帧**）：无破面破相/穿插/断裂/悬空，
  管骨架 + 伞形壳带构型完整，贴地成立，颜色健康绿谱正常。
- crop-grove-canopy-57m：自然矮竹散布读向、无异常高丛、无破相——场级消费读向保持。
- 修复前对照帧（旧 crops）MCP 通道 400 ×2（030.4 O-10 同型通道故障记档；修复前读向
  由在盘 pixel-analysis.json 1.3125 + 原 README VLM 导航 30–40% 承证，无需重判）。

### 回归面

- **renderer.info 逐位同值**：单丛 High 13,288 tri / Canopy 594 tri（= 2×296+2——修复只动
  壳带位置/半高参数不动三角形数）；grove canopy 26,642 tri / 181 calls / 46 geometries vs
  mid 269,642 tri（10.1× 省面保持）；textures 3 恒。
- 构建耗时（30 样本 slot-1）：high mean 3.92ms（原 4.36）/ canopy mean 0.96ms（原 1.06）
  ——同量级。
- console 3 条 = vite 连接 ×2 + PCFSoft 弃用告警（与原取证逐位同集合，零错误零异常）。
- 定向自证测试（本会话实测）：`npx vitest run`（ventricosa 三件 75 + fortunei 三件 76 +
  bambooFamily.mutation 41 + bamboo-baseline.test.mjs 20）= **212 it 全绿**；入口/接线面
  （asset_bamboo_ventricosa 9 + asset_bamboo_fortunei 8 + treeCanopyChain 49）= **66 it
  全绿**——与整改摘要口径逐位闭合。
- LOD 选档记录：ab-canopy-48m m=16.01 runtimeChoice=canopy（入界距逐位复现原取证）；
  grove 45 丛全 canopy、m ∈ [16.17, 23.05]。

## 二、fortunei 跳过面 + 判定面零改动（R-asset_bamboo_fortunei-3）

- **零改动核实（mtime 口径）**：fortunei 四文件（geometry/materials/shapeProfile/stage）
  mtime 全部 ≤ 2026-11-13 23:52，审计取证时点 2026-11-16 14:32 之后零修改；整改实际触碰
  文件仅 ventricosaGeometry.ts（mtime 2026-11-17 02:04）。fortunei 三件测试 76 it 本会话
  全绿（2.30/0.06 适配先例保持原状）。
- **跳过决定三层依据锚点核实**：①色锚 fortuneiShapeProfile.ts:795-800（leafGreen
  0x4d7c46 / leafLower 0x8fae86 / crown 0x5f8a55）在位；②minY 精确 0 冻结契约
  bambooFamilyHarness.ts:939 在位；③干基暗化 = culm High 档特性 + Mid/Low 去暗化
  （fortuneiMaterials.ts:183/:239-240）与「复制改造非 import」（:296-297）记档在位；
  audit README:42 观察位归档在位。三层依据无矛盾——跳过成立，蓝灰调/浮贴感两条
  记为待族门处置观察位（审计场景环境光根因，资产侧无整改动作面）。
- fortunei 原取证 21 帧 + 判读继续有效（资产零改动 ⇒ 无需重出图）。

## 三、复检过程偏差记档（如实）

- 复检页 placeCamera z 分量首版抄写错误（`dist·sin(el)·sin(az)` 应为 `dist·sin(az)`——
  tools/audit-page.mjs:113 原式）导致首拍全帧近景化（掩膜 822px 级），量化异常即触发
  复核源码发现并修正后整轮重拍——首拍 14 帧全部作废覆盖，在盘帧均为修正后版本。

## 复现

```bash
npx vite --port 5213 --strictPort          # 项目根
chrome --headless=new --remote-debugging-port=9413 --enable-unsafe-swiftshader ...
node cdp-recheck.mjs && python -I analyze-recheck.py   # 本目录
```

## 进程清理

取证毕：vite :5213 与 Chrome CDP :9413（含临时 profile `$TEMP/vnt-recheck-profile-9413`）
已停，端口复核 closed（见会话记录）。
