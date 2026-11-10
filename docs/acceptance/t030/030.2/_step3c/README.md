# T030.2 Step 3c DEV 出图面 + 接线——取证与对账记档（2026-11-10）

> 三件交付：①**3a∥3b 冻结接口合并对账**（先行显式留痕——见 §1）②`nigraStage.ts` + speciesRegistry `independentCanopy` 第二例 + 共享面接线（七文件）③9 帧取证 + coverage 量化 + stats/console dump（本目录）。工具链 = 030.1 `_step3c/tools/` 派生（coverage-nigra.mjs / t0302-3c-capture-cli.sh / diff-cards.mjs——复用勿重建）。

## §1 合并对账（3a∥3b 冻结接口——先行，显式留痕）

| 冻结接口（任务书 Step 3a/3b 派遣简报） | 3a 侧 | 3b 侧 | 对账结论 |
|---|---|---|---|
| **F5 工厂签名/三件套** | 入口 `asset_bamboo_nigra.asset.ts:245-250` 按冻结签名解构调用 | `createNigraMaterials(profile, level='high', preset='default') → NigraMaterialsBundle { culm; canopy; canopyDepth }`（`nigraMaterials.ts:1033-1041`）；三件分立工厂导出齐备（culm/leafCard/depth） | **逐位一致**——组序 `material: [culm, canopy]` 对位 + `customDepthMaterial = canopyDepth`（T009.5 契约通道）；Stage 回退深度材质 `createNigraCardDepthMaterial(level)` 消费面成立 |
| **attribute 集**（aSeed / aBend / aLeafRand 三 attribute 并存——F3 零新增名，与 moso 逐位同集） | `nigraGeometry.ts:704/711` 烘焙 `aLeafRand`（管组 = per-culm ageT / 卡组 = per-card posHash）+ `aBend`（(归一弧长)² 悬臂 / 卡位权重 hw） | `NIGRA_WIND_DECLARE`（`nigraMaterials.ts:376-384`）同三 attribute + uv；`vNigraAgeT = aLeafRand` varying 直读（`:427`） | **逐位一致**。**简报语义名对账记档**：ageT = 管组 aLeafRand 的语义承载（varying 直读非独立 attribute）；**misFlutterPhase 无同名 attribute**（moso 亦无——grep mosoGeometry 零命中），其实际承载 = `(aSeed + aLeafRand)` GLSL hash（`NIGRA_CARD_JIT_EXPR`，`nigraMaterials.ts:395`＝moso MISC 同构）——相位互异机制经该 hash 承证，**非偏离**按 moso 首例同构判定 |
| **uv 帧域双域**（F2） | `NIGRA_UV_DOMAIN_THRESHOLD = 1.5` / `NIGRA_CARD_V_DOMAINS = { culm {0, 0.97}, cluster {2.0, 2.97} }`（`nigraGeometry.ts:127-133` 单源导出） | 本地同值 `NIGRA_UV_DOMAIN_GATE = 1.5` / `NIGRA_CARD_V_SPAN = 0.97`（`nigraMaterials.ts:303-310`） | **逐位一致**（3b 材质测试已补两侧双锁——域值漂移即红；3b 模块头 F2 节对账完成记档复核成立） |
| **swatch 推导同源**（F1） | 入口 `NIGRA_PRESET_SWATCH { default: ANCHORS.crown, mature: ANCHORS.crownMature }` → meta.presets swatch（`asset_bamboo_nigra.asset.ts:157-163, 191-194`） | GLSL 六消费键全部 import `NIGRA_PRESET_COLOR_ANCHORS`（crown/crownMature 归 3c——3b 零 GLSL 消费不导入） | **三处同源**（meta swatch ↔ CROWN_PRESETS 双行 ↔ profile 冻结表八键）——3c crownPresets 行经同一导出接线，零手写 hex |
| **preset 双卡几何恒等**（F5/D44 #3） | 几何函数零 preset 参（`buildNigraGeometry` 签名无 preset） | culm 随卡分叉（default 直读 ∥ mature ageT 重映射 mix(0.58,1.0,ageT)）/ canopy 叶面 + canopyDepth 不随卡 | **结构性保证成立**——运行时实证见 §3 stats-cards（双卡两行逐位同值 5565/1240） |

**偏离项：零实质偏离。** 简报 attribute 集措辞「misFlutterPhase」为语义名（moso 承接语），实际承载结构 = hash 表达式——README 记档如上，无需裁定。

## §2 Stage 交付与 Registry 接线

- `src/runtime/procedural/tree/nigra/nigraStage.ts`（637 行，mosoStage 同构复制）：mount / mountCards（default∥mature 双卡并排）/ mountWindDemo / mountSlots（4×2 6m 网格）/ mountLevels（high/mid/low + canopy 档不进面）+ freezeTime/unfreezeTime/turntable + view/viewCards/viewSlots/viewSlot/viewLevels/viewLevel 六机位。**import.meta.env.DEV 守卫**（组合根 bootstrap 表驱动 `window.__nigra`，生产零痕迹）。
- **VIEW_TARGET_Y = 3.40**（3c 探针实测：slot-0 High default 包络 minY 精确 0 / maxY 6.7761912——中点 3.388 → 0.05 步进近取；主秆弧高 6.8881543〔弧长-垂直高差 0.112m 弯垂读向内含〕）。
- **机位档 M12**（12m/35°/8°——6.8m 级中型丛 ×~1.77 放大档；moso M25 @13.67m ≈ ×1.8 的体量同构缩放；012.3 教训「机位按包围球体量校验」；M12 = 半身视角秆身带 = **观秆语境机位双承**）。间距族：CARDS/SLOTS/LEVELS/WIND 6（冠幅 max 4.07 防交叠余量 ≈1.9m）/ viewCards 10 / viewSlots 24 / viewLevels 16。
- **树高锚对账记档（锚同步轮上报）**：NIGRA_TREE_HEIGHT = 6.0（heightDomain [5.0, 2.0] 域中值直读）vs 实测 slot-0 包络 6.7762 / 主秆弧高 6.8882 偏差 **+12.9% / +14.8%** 越出 2% 带——moso +9.4%/+10.4% 谱系续点第二例；锚语义 = 8 槽全典型带代表锚非单槽锚（8 槽带 h 5.278–7.774，slot-0 涌现 6.78 属带内偏高段）；**不改代码不回调——裁定权在主代理**，回调位 = NIGRA_WIND_H_SCALE 派生行 + NIGRA_BRANCH_MID 冠带门行，记档归 Step 4 判读输入。
- **speciesRegistry nigra 行**（`speciesRegistry.ts:4452+`）：`independentCanopy` 第二例——`(morphSeed, preset) => buildNigraCanopyGeometry(mulberry32(morphSeed), profile) + createNigraMaterials(profile, 'canopy', cardPreset)`；**CanopySourceCache / broadleafCanopyProxy / broadleafCanopyMaterials 三处零代码改动**（`INDEPENDENT_CANOPY_FACTORIES` Map / `if (row.independentCanopy) continue` / `.filter((row) => !row.independentCanopy)` 全部 registry 派生——「按 registry 单源分流，禁每物种 Runtime 算法」的结构性承证）；canopyMaterial 登记面转录（heightScale 0.16667 = 1/6.0 同源 / sway 107.317/6.3 = 实例 hash 常数 / flutter 89.717/5.3 = jitter hash 常数 / variation 与 moso 逐位同值谱位）+ crownPresets 双行（default crown / mature crownMature——import 消费禁手写）。

## §3 帧取证与 stats / console 对账（9+1 帧 + 5 stats + 3 dump）

| 帧 | 机位 | 判读 |
|---|---|---|
| 3c-empty | M12 先定再卸 | coverage 差分对的天空/地面参照帧 |
| 3c-baseline-default | M12 + freezeTime | VLM：11 秆丛成立 + 二段式剪影成立（下段裸秆竖线列 + 上段翠绿叶幕披垂）+ 零渲染异常 + 丛影正常；秆色多色混合弱可辨（绿/黄绿主调 + 个别棕褐——紫黑线段像素侧承证） |
| 3c-baseline-mature | M12 同位同 seed | VLM 首判「紫黑不明显」经像素仲裁推翻（见 §4）；叶幕翠绿跨卡恒等（秆变叶不变 VLM 承证 ✓） |
| 3c-near-6m-mature | 6m 近帧（补拍） | VLM 四判据三项明确成立：受光灰紫/背光黑紫 ✓ + 秆细 1–3cm ✓ + 深秆绿叶对比 ✓ + 节环隐约可辨（2cm 级 @6m 物理尺度弱可读——moso O-2 同型） |
| 3c-cards-10m | 双卡并排 | 双卡对照帧（stats 两行逐位同值） |
| 3c-slots-24m | 8 槽全景 | 8 槽 total 6697–6841 ⊂ 基线带逐位（Σ盘 149–157 涌现） |
| 3c-levels-16m | 三档同框 | GLSL 三档真实编译冒烟（console 零错） |
| 3c-near-6m-default / backlit-12m / side-12m | 近帧/逆光/侧方位 | 转台 + 多机位一轮 = console 判定源 |

- **stats 对账全表**：default culm 5565 + card 1240 = **6805 = meta.triangleCount 逐位**（探针 groups 同值双证）；cards 双卡两行 **逐位同值 5565/1240**（F5 双卡几何恒等运行时实证）；levels high 6805 / mid 3212+648 = **3860 ∈ [3828, 3868] 带** / low 1320+176 = **1496 恒**；slots 8 槽 6745–6805（Σ盘 149–157——与基线 nigra 行 triSweep 实测带逐位闭合）。
- **canopy 实测恒值**：探针 `buildNigraCanopyGeometry(mulberry32(morphSeedOf('asset_bamboo_nigra', 0)))` = total **396 = culm 352 + card 44**（cardsEmitted 22 = 11 秆 × 2 壳卡）——与基线 canopyChannel nigra 行 { total 396, culmLines 352, shellCards 44 } **逐位吻合** ≤600 竹族行；canopy 包络 maxY 6.775 / 壳卡宽幅 4.31（crownReach + 余量主导——壳吞并冠带读向）。
- **console 三 dump 全空**（3c-console-dump.txt / 3c-errors-dump.txt / 3c-warns-dump.txt 零条目——转台 + 逆光/侧方位 + 三档 + 8 槽全流程含 3b GLSL 活体编译零错误零警告）。

## §4 coverage 量化（coverage-nigra.mjs——030.1 工具派生，紫竹观秆口径）

| 模式 | greenPct | nigraWinPct（紫黑暗端窗 luma≤110 ∧ spread≤30） | branchPct | greenMean | nigraMean |
|---|---|---|---|---|---|
| default | **55.3%**（7566px） | 6.8%（923px） | 37.9% | (110.5,153.8,126.6) g−r 43.4 | (52.4,53.5,56.7) luma 53.6 spread 8.2 |
| mature | **56.6%**（7415px） | **8.3%**（1094px） | 35.1% | (110.2,153.9,126.5) g−r 43.8 | (57.5,58.1,64.7) luma 58.7 spread 9.5 |

- **口径差异记档（vs moso 60.7%）**：紫竹秆色 S2–S4 非绿支（S2 黄绿 g−r −1 / S3 棕褐 −16 / S4 紫黑 −8）⇒ greenPct = **叶幕绿 + 幼秆绿段**非全株绿覆盖——低于 moso 为设计内（观秆双轴读向）；greenMean 落 leafUpper/Lower 两面混读带内方向正确；nigraMean B≥R 紫通道序保持（56.7 > 52.4——culmOld「B≥G 偏紫」暗部读向）。
- **净紫黑差 = +1.5pp**（mature 8.3 − default 6.8 窗人口上抬 ✓ 方向正确）。
- **双帧差分仲裁（diff-cards.mjs）——VLM「mature 紫黑不明显」报警的像素裁定**：diffPx **2778** + meanDelta (−6.7, −10.8, −3.0) **三通道全负（全面变暗）** + ΔB−ΔR = **+3.7 紫序增强** + bbox [900,203]–[1003,642] **全落秆竖线条带**（103px 宽，叶幕区零差）⇒ **mature 重映射机制像素级承证成立**。幅度受两重设计性压缩：①「幼绿秆已在 default ageT 低段承载」（asset 模块头）——重映射只动低 ageT 秆（ageT ≥ 0.58 秆逐位同色零差），结构性幅度上限 = 低 ageT 秆占比；②S4 紫黑锚低饱暗色域（spread 8——「受光灰紫/背光黑紫」Verified ramp 的如实读向）。VLM 全幅帧判读低估暗色调差异（moso precedents 判读纪律同型：绝对值以像素计数为准）。

## §5 共享面接线（七文件）

| 文件 | 改动 |
|---|---|
| `speciesRegistry.ts` | nigra 行（independentCanopy 第二例 + canopyMaterial + crownPresets 双行 + stage + materials）+ 三组 import |
| `tests/.../assetTaxonomy.test.ts` | 表头计数注释链 89→90（EXPECTED_TAXONOMY 物种行 registry 派生自动） |
| `tests/.../assetColorPresets.test.ts` | it 名 79→80 + CROWN_PRESETS 键级锁 77→**79**（nigra 双卡 +2） |
| `tests/.../treeCanopyChain.test.ts` | INDEPENDENT 行锁 `['asset_bamboo_moso']` → `['asset_bamboo_moso', 'asset_bamboo_nigra']` + describe 计数 |
| `tests/app/phase1.acceptance.test.ts` | `+89` → **`+90`** + 注释链前插 T030.2 段 + 清单插行（bamboo_m < bamboo_n < bicycle） |
| `tests/app/bootstrap.test.ts` | 幂等清单插行同位 + 注释链补 T030.1/T030.2 段 |
| `docs/procedural-assets/metadata-taxonomy.md` | §5 资产行（h 5.27–7.78 / w 2.97–4.07 = proceduralProfile 声明带同数）+ §4 bamboo 行契约转正句 |

## §6 检查实测

- **定向 vitest**（接线面 + 影响面两批，`npx vitest run`）：assetTaxonomy / assetColorPresets / treeCanopyChain / asset_bamboo_nigra / broadleafCanopyMaterials = **120 passed**；phase1 / bootstrap = **42 passed**；nigra 三件（Structure/Lod/Materials）+ asset_bamboo_moso 回归 + bambooFamily.mutation + CanopySourceCache + broadleafCanopyProxy = **138 passed**——累计 **300 it 全绿**（3a 预期红〔入口注册面〕转绿 ✓）。
- **typecheck**：`npx tsc --noEmit -p tsconfig.json` exit **0 零错**（nigraStage 新文件 + 全部接线编辑后）。
- **npm test 全量未跑**（任务书明示「不跑全量」——归收口轮）。
- 进程收尾：agent-browser 浏览器已关 + vite :5173 已杀（netstat 复核无监听）。

## §7 观察位（O——非阻塞，归 Step 4 判读输入 / 族门）

- **O-1 mature 双卡差分幅度弱可读**（M12 全幅帧 VLM 首判误读）：像素差分 2778px 方向正确但幅度受双重设计性压缩（§4）——观秆双卡身份判读建议 Step 4 用近帧 mature 特写（本目录 3c-near-6m-mature.png 先证）+ cards 并排帧承载；如需提升中距可辨度归 park-shader-agent 微调轮（非阻塞）。
- **O-2 节环两道等强弱可读**：2cm 级 collar @M12/6m 物理尺度弱可辨（moso O-2 同型第二例）——节环强档 nodeRidgeScale 0.7 的几何承证归 High 档结构测试锁。
- **O-3 树高锚偏差 +12.9%/+14.8% 越出 2% 带**（§2 锚同步轮上报）——裁定权在主代理（moso 谱系续点第二例；锚语义 = 8 槽代表锚非单槽锚）。
- **O-4 default 三色混置中距弱混读**：11 秆 ageT 涌现带内低 ageT 秆少则紫黑线稀——丛级观秆身份以 mature 卡 + 近帧承载（coverage nigraWin 6.8% default / 8.3% mature 读向一致）。
- **O-5 crownMature #465048 g−bl = 8 双阈边缘带外**（落 branch 支）——远读混相边缘锚如实记档（coverage-nigra.mjs anchors 注），非缺陷。
