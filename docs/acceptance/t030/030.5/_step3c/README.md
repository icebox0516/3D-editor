# T030.5 Step 3c 取证——DEV 出图面 + 接线（ventricosaStage + speciesRegistry independentCanopy 第五例 + 共享面接线）

日期：2026-11-12 ｜ 工具：Vite dev `:5175` + Chrome for Testing 151.0.7922.34 headless CDP `:9338`（端口沿 3b 避让带；`--enable-unsafe-swiftshader`）｜ 验证后进程全清。

## 帧清单（10 帧，CDP `Page.captureScreenshot`，Emulation 1280×720@1x）

| 帧 | 文件 | 内容 |
|---|---|---|
| 00 | step-00-baseline-default.png | 统一基线位：mount + freezeTime + view 4m/35°/8°（特写机位档） |
| 01 | step-01-backlit-az245.png | 逆光方位 az245 |
| 02 | step-02-side-az110.png | 侧方位 az110 |
| 03 | step-03-near-d2.png | 近帧 distance 2m |
| 04 | step-04-cards.png | mountCards 单卡排 + viewCards 7m（单卡成员——单行对照面） |
| 05 | step-05-levels.png | mountLevels 三构建档 + viewLevels 11m |
| 06 | step-06-slots.png | mountSlots 8 槽 4×2 网格 + viewSlots 15m |
| 07 | step-07-slot0-near.png | viewSlot(0, d=2.5) 单槽特写 |
| 08 | step-08-turntable-live.png | unfreezeTime + turntable 0.6（运转帧） |
| 09 | step-09-empty.png | unmount 空场景（在场差分基线） |

帧互异性：00 vs 各帧 diff bbox 全非空（python PIL ImageChops 逐对——01 (0,161,…)/02 (0,184,…)/03 (0,19,…)/04–09 全异）。

## stats 对账（window.__vnt3c.results——results.json）

- **mount（slot-0 High default）**：culm 4655 + card 1988 = **6643** = meta.triangleCount 逐位 ✓（秆组 = 7 秆 × [管 350 + 顶帽 5 + 节环 10×盘 31]，盘 31 跨槽恒等）。
- **cards 单卡**：单行 `default` culm 4655 / card 1988 —— 单卡成员无双卡对照行（位 3 记档；F5 单卡几何恒等的结构性保证）。
- **levels 三档**：high 4655+1988=6643 / mid 1988+1008=**2996** / low 840+112=**952** —— 基线 ventricosa 行 triSweep（highBand [6643,6643] / midBand [2996,2996] / lowConstant 952）逐位 ✓。
- **slots 8 槽**：每槽恒 4655/1988（branchStart 全槽恒等 ⇒ 盘 31 跨槽恒等 ⇒ High 跨槽恒值——vs multiplex 盘带涌现型；合计 53144）。
- **canopy 独立通道（registry independentCanopy 第五例）**：`SPECIES_REGISTRY.ventricosa.independentCanopy(seed0,'default')` 三角 **296** = 基线 canopyChannel ventricosa 行 {total 296, culmLines 224, shellCards 72} ✓；双调 FNV-1a position hash 逐位同值（geometryIdentical true——跨调确定性的 registry 侧承证）。

## coverage（单帧口径——单卡成员无跨卡差分帧，位 3 记档）

greenPct **4.5%**（植物像素 41,727/921,600）+ 植物像素 meanRGB **(65,100,55)** 绿主导（leafUpper #4f8c49 (79,140,73) × 深绿秆线 #3f6b4f × 畸形段橄榄 #6e8050 混置读向——1.9m 级小丛 @4m 特写视口占比口径；判读归 Step 4）。

## console 三 dump

console-readout.txt：console error/exception **0** / console warning **0**（10 帧全程含转台/档位/槽阵）。

## slot-0 实测包络探针（slot0-probe.mjs——VIEW_TARGET_Y 定档 + 树高锚对账第五数据点）

- slot-0 High 包络：y [0.0000, **1.8828**]（minY 恒 0 ✓）/ x [−1.1926, 1.1579] / z [−1.2811, 1.3668]；秆组 maxY 同 1.8828（卡外伸未越秆——包络顶点 = 秆组顶点）。
- mid 包络同 high（1.8828）；low 1.8825。
- **VIEW_TARGET_Y = 0.95**（1.8828 中点 0.9414 → 0.05 步进近取——herb 族步进中点值近取法同档）。
- **树高锚对账记档（谱系第五数据点）**：VENTRICOSA_TREE_HEIGHT 1.6（heightDomain [1.2, 0.8] 域中值直读）vs 实测包络 1.8828 偏差 **+17.7%**（主秆弧高同值 +17.7%）——越出 2% 带；谱系 moso +9.4/+10.4 → nigra +12.9/+14.8 → multiplex +15.5 → propinqua +13.2/+14.2 → **ventricosa +17.7/+17.7（族内最大端）**——矮化定域（体量压缩 × 冠幅比放大）下系统性偏差进一步放大；**不改代码不回调，裁定权在主代理**（回调位 VENTRICOSA_WIND_H_SCALE 派生行 + VENTRICOSA_BRANCH_MID 冠带门行），记档归 Step 4 判读输入 + 族门 030.7 复核位。

## 合并对账五项（Step 3c 先行留痕）

1. **F5 冻结签名**：createVentricosaMaterials(profile, level, preset) → { culm; canopy; canopyDepth }（ventricosaMaterials.ts:1049-1058）；资产入口 :223 逐位解构消费 ✓。
2. **attribute 集**：position/normal/uv/aLeafRand/aBend 双组（ventricosaGeometry.ts:892-903）与 propinqua（:746-757）逐位同集（四前成员同构）✓。
3. **色锚三处同源**：VENTRICOSA_PRESET_COLOR_ANCHORS 七键单源在 profile（ventricosaShapeProfile.ts:819-827）→ 入口 swatch（asset:139-141）/ 材质色端（ventricosaMaterials.ts:395-405 import）/ registry crownPresets + canopyMaterial 行（speciesRegistry ventricosa 行）import 消费 ✓。
4. **深度 SDF 单源**：VENTRICOSA_WIND 共享 GLSL 单串注入表面（:851）与深度（:936）+ 深度 jitter 同式（:1002）——影/表面叶形逐位一致 ✓。
5. **双域常量双锁**：3a 导出 VENTRICOSA_CARD_V_DOMAINS {culm [0,0.97], cluster [2,2.97]} + VENTRICOSA_UV_DOMAIN_THRESHOLD 1.5（ventricosaGeometry.ts:194-200）↔ 3b 本地 VENTRICOSA_UV_DOMAIN_GATE 1.5 / VENTRICOSA_CARD_V_SPAN 0.97（ventricosaMaterials.ts:334-337）；测试双锁 ventricosaMaterials.test.ts:340-347 ✓。

## 接线面（本 Step 交付）

- ventricosaStage.ts（四件式 mount/mountCards/mountSlots/mountLevels + freezeTime/unfreezeTime/turntable + view 族；特写机位档 4m/35°/8°——1.88m 级盆栽小丛 ×~2.13 族体量同构带外特写档）。
- speciesRegistry ventricosa 行：independentCanopy 第五例（**丛剪影合并 multiplex 同构第二例**——外缘 7 代表管 224 + 伞形叶幕壳 72 = 296 恒值）+ canopyMaterial 第五行 + crownPresets 单冠行（族内首例单卡单行）+ stage/materials 行；CanopySourceCache/proxy/materials 三处零代码改动全 registry 派生。
- 共享面接线六文件：EXPECTED_TAXONOMY 计数注释 92→93（物种行自单源表派生）/ assetColorPresets 83→**84**（+T030.5 注记）/ bootstrap + phase1 幂等清单插行（asset_bamboo_propinqua < **asset_bamboo_ventricosa** < asset_bicycle）+ phase1 计数 +92→+93 / metadata-taxonomy §5 表行 / treeCanopyChain INDEPENDENT_ROWS 第四→五成员。

## 自检（本会话实测）

typecheck exit 0 零错 ｜ check:layers OK（含 ventricosaStage 新文件）｜ 定向 vitest 接线面 9 文件 186 it 全绿 + 影响面 tests/runtime/procedural 307 文件 6833 it 全绿 ｜ bamboo-baseline verify 五成员（含 ventricosa 行）✓ 一致。
