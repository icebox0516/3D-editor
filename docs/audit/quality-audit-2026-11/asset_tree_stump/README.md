# asset_tree_stump 整改复检出图（T034 质量审计 · B7-F2）

> 复检：2026-11-17（渲染复检员·B7）。整改：shootCount 14→15（asset_tree_stump.asset.ts:235）——15 ∈ Spec #11 Verified 带 [15,25]（docs/research/tree-stump-reference.md:51「顶缘环状 15–25 根 × 径 0.5–1.5cm、放射斜上」照片双问）；槽 5 面 1048→1068 ≤ 1500 预算线。
> 通道：自建最小页 tools/verify.html（vite :5185）+ headless Chrome for Testing 151 CDP :9356（--enable-unsafe-swiftshader）——day 环境复刻（stepping_stone 同源：IBL + LEGACY 太阳 + 地面 + 1m 审计网格）。金丝雀：单 WebGLRenderer 最小页 canvas 1280×800 即唯一视口（audit-data.json canary）。

## 裁定：整改目标达成（构造账 + 像素双轨）

### ① 构造账（页面内几何直测——audit-data.json quant，权威计数口径）

| 槽 | totalTri | 分组 tri（皮/断面/萌条） | 萌条数（组2 ÷ 20） | 实测 H×W（m） |
|---|---|---|---|---|
| 0–4 | **768**（逐槽） | [416, 352] | 0 | 0.5389/0.4637/0.2843/0.6386/1.1008 |
| 5 萌蘖桩 | **1068** | [416, 352, **300**] | **15**（= 300/20，锥管 5 段闭合） | 0.7534×0.4331 |

- 1068 = 768 + 15×20 逐位；`TREE_STUMP_SLOTS[5].shootCount = 15`（页面读导出常量）；双建同 seed **字节级一致**（deterministic 6/6 equal）。
- renderer.info（1280×800 单页）：slot5 视图 9 calls / **2150 tri = 1068×2（主+shadow）+ 14**（地面+网格）；slot0 对照视图 1550 = 768×2+14——两槽均与面数账闭合。
- console：error 1 = favicon 404（vite 页固有）+ X4122 编译器噪声（stepping_stone 复检同款）——零资产相关；shader issues 0 / glError 0。
- build 6 槽：cold 8.7ms / warm 3.4ms（headless 软件渲染口径，仅记录）。
- 复核测试（本会话复跑）：`npx vitest run tests/runtime/procedural/assets/asset_tree_stump.test.ts tests/runtime/procedural/assets/asset_stepping_stone.test.ts` → **52/52 全绿**（27+25）。

### ② 出图判读（8 帧 + VLM 三帧亲判）

- **06-slot5-top-el55**（俯 55° 环状可数位）：VLM 扇区清点主读 16、附「两根近重叠若视为一根则 15」；**近距低仰帧（03）读 ~20（远端细尖交叠高估）**——细锥管重叠下 VLM 计数不可靠，**计数以构造账 15 为准**（先例纪律：VLM 仅导航）。像素级辅助尝试（绿掩膜径向/外环带弧段计数）在交叠下不稳健（0.7r 带得 9 段、0.85r 归零），如实记档不承重。
- 三帧一致确认：**萌条全部着生顶面边缘一圈放射斜上**（非侧面中部）；**零破相**（无断枝悬空/穿模/破面/贴图错乱）；桩体三要素成立（顶断面年轮 + 皮侧面 + 贴地）。
- **07-slot5-baseline-2p2m**（1m 网格）：VLM 估径 0.15–0.20m ⊂ 槽带 0.16–0.24、总高（含萌条尖）0.7–0.8m vs 实测 0.7534——量级吻合无比例失调。
- 两条观感记档（**整改前既有、与 +1 萌条无关**，非阻塞）：① 中距根盘外扩读向偏弱（flare 裙边 y≈+2cm 在 2.2m 亚厘米级）；② 细萌条地面阴影斑点状（细锥管 + 自建最小页 shadow 采样，产品 Renderer 环境未验）。

## 结论

B7-F2 整改（shootCount 15 / 槽 5 1068 ≤ 1500 / 记档-测试同步）**渲染面达成**：计数名实相符（构造账 + 测试锁 + 导出常量三源同值 15）、外观无回归（slots 0–4 恒 768 零触碰；slot 5 桩体参数序在 shoots 前零位移——derive 内 cracks→heartRot→shoots 顺序，:343-370）。

## 复现

```bash
# vite :5185 + chrome CDP :9356 后：
node tools/shoot.mjs   # 8 帧 + audit-data.json（quant 构造账 + 双建一致性）+ console-readout.txt
```
