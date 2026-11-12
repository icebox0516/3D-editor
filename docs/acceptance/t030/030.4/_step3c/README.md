# T030.4 Step 3c DEV 出图面 + 接线——取证与契约对账（2026-11-12）

> 通道 = Vite dev :5173 + agent-browser CLI（030.3 _step3c 同构派生——t0304-3c-capture-cli.sh）；
> 工具 = coverage-propinqua.mjs（multiplex 件派生·竹族观秆幼相卡口径）/ diff-cards.mjs（通用件派生）/
> probe-slot0.mjs（slot-0 包络探针——bamboo-baseline.mjs vite ssrLoadModule 构建宿主派生）。
> 帧命名 3c- 前缀 = Step 3c 预验帧（Step 4 正式帧另拍）。判读纪律沿 precedents/bamboo.md。

## 1. 合并对账（3a ∥ 3b 冻结接口——派遣前显式逐位核对，零偏离）

| 冻结接口 | 3a 侧 | 3b 侧 | 结论 |
|---|---|---|---|
| F5 材质签名 | 入口消费 `createPropinquaMaterials(profile, level, preset)` 解构三件套（asset_bamboo_propinqua.asset.ts:269） | 实签名 `createPropinquaMaterials(profile, level?, preset?) → { culm; canopy; canopyDepth }`（propinquaMaterials.ts:1055-1065；Bundle 型 :1040-1044） | **逐位一致** |
| attribute 契约 | setAttribute position/normal/uv/aLeafRand/aBend ×2 组（propinquaGeometry.ts:746-757） | F3 声明 aSeed/aBend/aLeafRand（propinquaMaterials.ts:413-421）；aSeed = 实例级（池/Stage 挂） | **与 moso（mosoGeometry.ts:680-690）/ nigra（nigraGeometry.ts:701-712）/ multiplex（multiplexGeometry.ts:838-849）逐位同集，零新增** |
| 色锚单源 | PROPINQUA_PRESET_COLOR_ANCHORS 八键定义于 profile（propinquaShapeProfile.ts:808-817）；入口 swatch import（asset:164,183-186） | 材质常量派生 import（propinquaMaterials.ts:294,387-397） | **三处同源（+3c registry crownPresets/canopyMaterial 同一 import）零手写 hex；测试锁 propinquaMaterials.test.ts:731-762** |
| 深度 SDF 同源 | — | `propinquaLeafSdfSource(level)` 单源生成器（:483）——表面 canopy（:922）与深度 canopyDepth（:1000）同函数消费；jitter 单串 PROPINQUA_CARD_JIT_EXPR（:430）表面 :452 / 深度 :1014 逐字同式 | **同一 GLSL 字符串（跨卡恒等 D44 #3 前提；SDF alpha 跨 preset 逐字恒同）** |
| 双域常量 | PROPINQUA_CARD_V_DOMAINS culm [0.0,0.97] / cluster [2.0,2.97] + THRESHOLD 1.5（propinquaGeometry.ts:163-169） | PROPINQUA_UV_DOMAIN_GATE 1.5（:339）+ CARD_V_SPAN 0.97（:342）——卡域归一 t=(v−2)/0.97 | **两侧同值（1.5 / 0.97 / 2.0）；测试双锁 propinquaMaterials.test.ts:319-326 + propinquaStructure.test.ts:199-203** |

**结论：五项冻结接口逐位一致，零实质偏离、零裁定项。**

## 2. 接线交付（registry 单源派生——三处消费零算法改动）

- `speciesRegistry.ts` propinqua 行（表尾第四行）：independentCanopy 第四例（buildPropinquaCanopyGeometry + createPropinquaMaterials('canopy')——**逐秆秆线管主位 nigra 同构散生式**，位 4）；canopyMaterial（wind 槽自 PROPINQUA_WIND 逐数转录：heightScale 0.14286 = 1/7.0 / sway 111.217+7.9 × 0.085 × 1.95 / flutter 95.417+4.1 × 0.005 × 19+6 / transPeak 0.30 草质带）/ crownPresets default+powder 双行经 PROPINQUA_PRESET_COLOR_ANCHORS import 单源。
- `propinquaStage.ts`（multiplex/nigra 同构四件式）：VIEW_TARGET_Y **3.95**（slot-0 实测包络 **7.9258** 中点 3.963 → 0.05 步进近取）；机位档 **M12**（7.93m 级中型散生丛 ×~1.51——moso ×1.83 / nigra ×1.77 / multiplex ×1.89 体量同构缩放带内档，任务书位 3 预定位；012.3 教训按包围球体量校验）；CARDS/SLOTS/LEVELS/WIND 间距 6m（slot-0 冠幅 ≈3.9 防交叠余量 ≈2.1m；展开槽冠幅最大 ≈4.92 余量 ≈1.1m）。
- 共享面六文件增行（030.3 同位插行）：EXPECTED_TAXONOMY / EXPECTED_PRESETS 计数注释（91→92 / 81→83）+ bootstrap / phase1 幂等清单（字典序 asset_bamboo_nigra < **asset_bamboo_propinqua** < asset_bicycle）+ metadata-taxonomy §5 表行 + treeCanopyChain（INDEPENDENT_ROWS 第四行 + 33→34 树种）。
- **树高锚 7.0m 同源对账**：PROPINQUA_TREE_HEIGHT = slot-0 heightDomain [6.0, 2.0] 域中值直读（propinquaMaterials.ts:364）；实测包络 7.9258 偏差 **+13.2%** / 主秆弧高 7.9959 **+14.2%** 越出 2% 带——**锚同步轮记档上报**（moso +9.4%/+10.4% / nigra +12.9%/+14.8% / multiplex +15.5% 谱系续点第四例——弯垂弧长-垂直高差族内系统性偏差；裁定权在主代理，回调位 = PROPINQUA_WIND_H_SCALE 派生行 + PROPINQUA_BRANCH_MID 冠带门行，归 Step 4 判读输入；本轮不预判不回调——nigra O-3 / multiplex O-4 先例同位）。

## 3. 契约对账（实测 vs 期望——全绿）

| 账目 | 实测 | 期望（基线 propinqua 行 / meta） | 结论 |
|---|---|---|---|
| default = meta.triangleCount | stats-default 5845+1640 = **7485** | meta.triangleCount **7485** | 逐位 ✓ |
| 双卡几何恒等（F5 运行时） | stats-powder 逐位同 default；cards 两行同值 5845/1640 | 双卡 geometry 恒等 | ✓ |
| Mid 档 | levels mid 3036+832 = **3868** | [3836, 3876]（8 槽带） | 带内 ✓ |
| Low 档 | levels low 1320+176 = **1496** | 恒 1496 | 逐位 ✓ |
| High 8 槽带 | slots 合计 **7305–7485**（slot-2 7305 下沿 / slot-0=slot-4 7485 上沿） | [7305, 7485] | 带沿逐位 ✓ |
| **canopy 恒值账** | registry 页面内验证 independentCanopy：culmLines **352** + shellCards **44** = **396**；双卡 FNV 3812982326 同值 geometryIdentical:true | 基线 canopyChannel 396 = 352+44（nigra 同构命中）；≤600 竹族行 | 逐位 ✓ |
| 基线生成器校验 | `npm run bamboo:baseline`：moso ✓ / nigra ✓ / multiplex ✓ / **propinqua ✓（全字段逐位 observed）** | 四成员一致 | ✓（不写盘） |
| rng 恒等 | 基线 rngLedger 4565（32 组合） | 4565/丛 | 逐位 ✓ |
| minY 贴地 | probe 四档 minY 恒 0 | minY = 0 | ✓ |

## 4. coverage 量化（竹族观秆幼相卡口径——coverage-propinqua.mjs）

| 卡 | greenPct | greenMean (r,g,b,luma) | 白粉窗 px/pct | branch | 判读 |
|---|---|---|---|---|---|
| default | **75.9%** | (124,171,139,153.1) | 35 / 0.2% | 23.9% | 叶幕绿 + 绿秆线**全株绿覆盖**（中密散生丛 + 绿秆全材质面皆绿 moso 同型——高于 moso 60.7%，散生二段式〔下裸秆带上冠带〕较 multiplex 满秆 79.8% 低）；**非绿支扣除口径记档**：culmPowder #c6cdb8（g−r 7）与 culmBasePurple #4e4653（g<b）均落绿支外——default 幼秆白粉带状弱档 + 基部暗紫弱档占少数相，绿支仍主体 |
| powder | **74.4%**（−1.5pp） | (122,170,140,152.5) | 35 / 0.2% | 25.4% | **弱档白粉口径记档**：powder amp 0.42（< moso 0.58 单特征弱档，位 2 ③）× 幼龄绿混合色 ≈(126,160,115) 仍落绿支——白粉窗三联阈（luma ≥ 150 亮端）对强白粉卡适配、对 propinqua 弱档混合色不敏感（两帧窗同 35px）；**净白粉差主仲裁位 = diff-cards**（下），coverage 绿支均值 Δ(R−2, B+1) 幼龄化方向佐证 |

**双卡帧差分（diff-cards——「秆变叶不变」纯色层承证）**：diffPx **3929** 全落秆竖条带 bbox [880,175]–[1030,683]（丛中心秆区贯穿全高：upper 2211 / lower 1718——散生式秆线全高分布）；meanDeltaRGB **[−1.3, −0.5, +11.3]**——B 通道主导抬升 + R/G 微降 = 幼龄化（混龄谱压至幼龄段鲜绿 #5f8c55）× 白粉亮化复合方向（白粉混合 λ 反解 0.17–0.42 段内）；叶幕面大区域零差 = canopy 叶色跨卡恒等结构性保证。

## 5. console 判定（零错误零警告）

转台（0.5 rad/s 两秒）+ 逆光 az245 + 侧方位 az118 + 三档全流程（mount/mountCards/mountSlots/mountLevels/双卡/近帧）+ registry 动态 import 验证——三 dump 全 **0 字节**（3c-console-dump.txt / 3c-errors-dump.txt / 3c-warns-dump.txt）。

## 6. 帧清单（frames/）

3c-empty / 3c-baseline-default / 3c-baseline-powder / 3c-cards-10m / 3c-slots-24m / 3c-levels-16m / 3c-near-6m-default / 3c-near-6m-powder / 3c-baseline-backlit-12m / 3c-baseline-side-12m（10 帧）。

## 7. 自检门槛（本会话实测）

- `npm run typecheck` exit 0 零错；`npm run check:layers` **OK 1099**（= 030.3 基线 1090 + 3a/3b 的 8 新 TS + propinquaStage.ts）。
- 定向 vitest：接线面 4 文件 **68 it** 绿（assetTaxonomy 5 / assetColorPresets 6 / treeCanopyChain 49 / asset_bamboo_propinqua 8）+ bootstrap/phase1 2 文件 **42 it** 绿 + 影响面（propinqua 三件 + moso/nigra/multiplex 全件 + bambooFamily.mutation）13 文件 **320 it** 绿——合计 **430 it**。
- `npm run bamboo:baseline` 校验四成员一致（见 §3）。
- 进程：vite :5173 + agent-browser 会话收尾清理（端口复检）。
