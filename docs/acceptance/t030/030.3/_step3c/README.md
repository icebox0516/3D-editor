# T030.3 Step 3c DEV 出图面 + 接线——取证与契约对账（2026-11-11）

> 通道 = Vite dev :5173 + agent-browser CLI 0.27.0（030.2 _step3c 同构派生——t0303-3c-capture-cli.sh）；
> 工具 = coverage-multiplex.mjs（nigra 件派生·竹族观秆品种卡口径）/ diff-cards.mjs（030.2 件直复用）/
> probe-slot0.mjs（slot-0 包络探针——bamboo-baseline.mjs vite ssrLoadModule 构建宿主派生）。
> 帧命名 3c- 前缀 = Step 3c 预验帧（Step 4 正式帧另拍）。判读纪律沿 precedents/bamboo.md。

## 1. 合并对账（3a ∥ 3b 冻结接口——派遣前显式逐位核对，零偏离）

| 冻结接口 | 3a 侧 | 3b 侧 | 结论 |
|---|---|---|---|
| F5 材质签名 | 入口消费 `createMultiplexMaterials(profile, level, preset)` 解构三件套（asset_bamboo_multiplex.asset.ts:265） | 实签名 `createMultiplexMaterials(profile, level, preset?) → { culm; canopy; canopyDepth }`（multiplexMaterials.ts:1053-1062） | **逐位一致** |
| attribute 契约 | setAttribute position/normal/uv/aLeafRand/aBend ×2 组（multiplexGeometry.ts:838-849） | F3 声明 aSeed/aBend/aLeafRand（multiplexMaterials.ts:414-420）；aSeed = 实例级（池/Stage 挂） | **与 moso（mosoGeometry.ts:680-690）/ nigra（nigraGeometry.ts:701-712）逐位同集，零新增** |
| 色锚单源 | MULTIPLEX_PRESET_COLOR_ANCHORS 十键定义于 profile（multiplexShapeProfile.ts:785-796）；入口 swatch import（asset:160,179-182） | 材质常量派生 import（multiplexMaterials.ts:290,382-396） | **三处同源（+3c registry crownPresets/canopyMaterial 同一 import）零手写 hex** |
| 深度 SDF 同源 | — | `multiplexLeafSdfSource(level)` 单源生成器（:487）——表面 canopy（:920）与深度 canopyDepth（:998）同函数消费 | **同一 GLSL 字符串（跨卡恒等 D44 #3 前提）** |
| 双域常量 | MULTIPLEX_CARD_V_DOMAINS culm [0.0,0.97] / cluster [2.0,2.97] + THRESHOLD 1.5（multiplexGeometry.ts:177-183） | MULTIPLEX_UV_DOMAIN_GATE 1.5（:335）+ CARD_V_SPAN 0.97（:338）——卡域归一 t=(v−2)/0.97 | **两侧同值（1.5 / 0.97 / 2.0）** |

**结论：五项冻结接口逐位一致，零实质偏离、零裁定项。**

## 2. 接线交付（registry 单源派生——三处消费零算法改动）

- `speciesRegistry.ts` multiplex 行（表尾第三行）：independentCanopy 第三例（buildMultiplexCanopyGeometry + createMultiplexMaterials('canopy')——丛剪影合并首例）；canopyMaterial / crownPresets 双行经 MULTIPLEX_PRESET_COLOR_ANCHORS import 单源。
- `multiplexStage.ts`（nigra 同构四件式）：VIEW_TARGET_Y **3.20**（slot-0 实测包络 **6.3528** 中点 3.176 → 0.05 步进近取）；机位档 **M12**（6.35m 级密丛 ×~1.89——moso ×1.8 / nigra ×1.77 体量同构档，012.3 教训按包围球体量校验）；CARDS/SLOTS/LEVELS/WIND 间距 6m（slot-0 冠幅 ≈3.5 防交叠）。
- 共享面六文件增行（030.2 同位插行）：EXPECTED_TAXONOMY / EXPECTED_PRESETS 计数注释（90→91 / 79→81）+ bootstrap / phase1 幂等清单（字典序 asset_bamboo_moso < **asset_bamboo_multiplex** < asset_bamboo_nigra）+ metadata-taxonomy §5 表行 + §4 family 行 multiplex 段 + treeCanopyChain（INDEPENDENT_ROWS + 32→33 树种）。
- **树高锚 5.5m 同源对账**：MULTIPLEX_TREE_HEIGHT = slot-0 heightDomain [4.5, 2.0] 域中值直读；实测包络 6.3528 偏差 **+15.5%** 越出 2% 带——**锚同步轮记档上报**（moso +9.4%/+10.4% / nigra +12.9%/+14.8% 谱系续点第三例——弯垂弧长-垂直高差族内系统性偏差；裁定权在主代理，回调位 = MULTIPLEX_WIND_H_SCALE 派生行 + MULTIPLEX_BRANCH_MID 冠带门行，归 Step 4 判读输入）。

## 3. 契约对账（实测 vs 期望——全绿）

| 账目 | 实测 | 期望（基线 multiplex 行 / meta） | 结论 |
|---|---|---|---|
| default = meta.triangleCount | stats-default 4495+2424 = **6919** | meta.triangleCount **6919** | 逐位 ✓ |
| 双卡几何恒等（F5 运行时） | stats-alphonse 逐位同 default；cards 两行同值 4495/2424 | 双卡 geometry 恒等 | ✓ |
| Mid 档 | levels mid 1980+1236 = **3216** | [2940, 3288]（8 槽带） | 带内 ✓ |
| Low 档 | levels low 1320+176 = **1496** | 恒 1496 | 逐位 ✓ |
| High 8 槽带 | slots 合计 5863–7051（slot-0 6919 / slot-4 疏枝相 5863 下沿） | [5863, 7051] | 带沿逐位 ✓ |
| **canopy 恒值账** | registry 页面内验证 independentCanopy：culmLines **256** + shellCards **72** = **328**；双卡 FNV 4163882421 同值 geometryIdentical:true | 基线 canopyChannel 328 = 256+72；≤600 竹族行 | 逐位 ✓ |
| 基线生成器校验 | `npm run bamboo:baseline`：moso ✓（逐位+带内）/ nigra ✓（逐位）/ **multiplex ✓（全字段逐位）** | 三成员一致 | ✓（不写盘） |
| rng 恒等 | 基线 rngLedger 4433（32 组合） | 4433/丛 | 逐位 ✓ |

## 4. coverage 量化（竹族观秆品种卡口径——coverage-multiplex.mjs）

| 卡 | greenPct | greenMean (r,g,b,luma) | 黄调窗 px/pct | branch | 判读 |
|---|---|---|---|---|---|
| default | **79.8%** | (110,163,132,143.7) | 67 / 0.2% | 20.0% | 叶幕绿 + 绿秆线**全株绿覆盖**——满秆枝叶通体绿量（族内最高绿端 vs moso 60.7% / nigra 55.3%，全材质面皆绿设计内） |
| alphonse | **79.2%**（−0.6pp） | (113,164,132,145.0) | 161 / 0.5%（**+0.3pp**） | 20.4% | 净花秆差 = 黄调窗上抬（黄底/乳白条纹亮端）——M12 中距条纹亚厘米档弱可读（Stage 头注记档归 Step 4 近帧细读），方向正确 |

**双卡帧差分（diff-cards——「秆变叶不变」纯色层承证）**：diffPx **2868** 全落丛体竖带 bbox [878,220]–[1008,624]（丛中心秆区——满秆枝叶秆线贯穿全高：upper 2176 / lower 692，与 nigra 下 2/3 裸秆段分布不同 = 丛生式满秆读向）；meanDeltaRGB **[+26.7, +12.3, +10.2]**——R 主导增亮（ΔR−ΔB **+16.5 黄序增强**，绿秆 → 花秆黄底条纹方向逐位一致；叶幕面大区域零差 = canopy 叶色跨卡恒等结构性保证）。

## 5. console 判定（零错误零警告）

转台（0.5 rad/s 两秒）+ 逆光 az245 + 侧方位 az118 + 三档全流程（mount/mountCards/mountSlots/mountLevels/双卡/近帧）+ registry 动态 import 验证——三 dump 全 **0 字节**（3c-console-dump.txt / 3c-errors-dump.txt / 3c-warns-dump.txt）。

## 6. 帧清单（frames/）

3c-empty / 3c-baseline-default / 3c-baseline-alphonse / 3c-cards-10m / 3c-slots-24m / 3c-levels-16m / 3c-near-6m-default / 3c-near-6m-alphonse / 3c-baseline-backlit-12m / 3c-baseline-side-12m（10 帧）。

## 7. 自检门槛（本会话实测）

- `npm run typecheck` exit 0 零错；`npm run check:layers` **OK 1090**（= 030.2 基线 1081 + 3a/3b 的 8 新 TS + multiplexStage.ts）。
- 定向 vitest：multiplex 全件 + 接线面 7 文件 **140 it** 绿 + 影响面（moso/nigra 全件 + bambooFamily.mutation + bootstrap + phase1）9 文件 **220 it** 绿 + bamboo-baseline.test.mjs（vitest）**19 it** 绿——合计 **379 it**（3a 预期红〔EXPECTED/INDEPENDENT_ROWS 待登表〕转绿）。
- `npm run bamboo:baseline` 校验三成员一致（见 §3）。
- 进程：vite :5173 + agent-browser 会话收尾清理（端口复检）。
