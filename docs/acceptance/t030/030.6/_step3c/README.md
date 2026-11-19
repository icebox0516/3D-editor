# T030.6 Step 3c 取证——DEV 出图面 + 接线（fortuneiStage + speciesRegistry independentCanopy 第六例 + 共享面接线）

日期：2026-11-13 ｜ 通道 = Vite dev `:5173` + agent-browser CLI 0.27.0 @1920×1080（**编辑器通道——030.5 偏差①流程注记落地**：基线帧与正式取证同构于 Step 4 编辑器通道，跨批像素对前提恢复；030.4 同构派生）｜ 验证后进程全清（vite / agent-browser 已停，端口复检 closed）。

## 帧清单（10 帧主清单 + 3 帧近距 coverage 三连补充，`t0306-3c-capture-cli.sh`）

| 帧 | 文件 | 内容 |
|---|---|---|
| 00 | 3c-empty.png | 空场（特写档主方位先定再卸——coverage 差分对的天空/地面参照帧） |
| 01 | 3c-baseline-default.png | 统一基线位：mount default + freezeTime + view 3m/35°/8°（**地被近地面特写机位档**——编辑器通道） |
| 02 | 3c-baseline-striped.png | 条纹强化相基线（净条纹差 striped 侧——双卡几何恒等 ⇒ 差分 = 纯色层） |
| 03 | 3c-cards-7m.png | mountCards 双卡排 + viewCards 7m（A default ∥ B striped 观叶色层对照帧） |
| 04 | 3c-slots-13m.png | mountSlots 8 槽 4×2 网格（3.5m 档）+ viewSlots 13m |
| 05 | 3c-levels-10m.png | mountLevels 三构建档 + viewLevels 10m |
| 06 | 3c-near-1p5-default.png | view(1.5m) default 近帧（白条纹载波细读位） |
| 07 | 3c-near-1p5-striped.png | view(1.5m) striped 近帧 |
| 08 | 3c-backlit-3m-az245.png | 转台 0.5 rad/s 两秒后逆光方位 az245 |
| 09 | 3c-side-3m-az110.png | 侧方位 az110 |
| 补 A | 3c-empty-1p5.png / 3c-baseline-default-1p5.png / 3c-baseline-striped-1p5.png | 近距 1.5m coverage 三连（观叶主位近距承证需要——空场/default/striped 同机位三元组） |

帧互异性：baseline vs 各帧 diffPx 全非零（`frame-diff-check.mjs`：backlit 414,911 / levels 415,767 / slots 431,733 / side 358,684 / cards 91,119 / empty 45,780 / striped 18,359 / near 213,288）。**同参重拍确定性对**：3c-near-1p5-default ≡ 3c-baseline-default-1p5（md5 9c9e9837 逐位一致）∥ striped 对（md5 ea3a2a2b 一致）——同会话内 uTime 冻结相位时点重合的双拍确定性读向（两组保留留档）。

## stats 对账（tools/stats-*.json——全绿）

- **mount（slot-0 High default）**：culm 4565 + card 836 = **5401 = meta.triangleCount 逐位** ✓（秆组 = 11 秆 × [管 220 + 顶帽 5 + 节环 10×盘 + 卡 4×盘]，盘 19 涌现〔Σ盘 209〕）。
- **striped**：逐位同 default（4565/836）——**双卡几何恒等 F5 运行时实证** ✓；cards 两行 default/striped 各 4565/836 ✓。
- **levels 三档**：high 4565+836=5401 / mid 1980+440=**2420** / low 1320+176=**1496** —— 基线 fortunei 行 triSweep（highBand [5401,5457] / midBand [2420,2420] / lowConstant 1496）逐位 ✓。
- **slots 8 槽**：5401/5457/5457/5443/5443/5457/5429/5429 —— **band [5401,5457] 带沿逐位**（slot-0 = 下沿 = meta；slots 1·2·5 = 上沿 5457；盘带 [19,20] 涌现型——whorlBand 基线行逐位）✓（合计 43,516）。
- **canopy 独立通道（registry independentCanopy 第六例）**：`SPECIES_REGISTRY.fortunei.independentCanopy(seed0,'default')` 三角 **328 = 256 + 72**（外缘 8 代表管 + 圆丘整丛叶幕壳——multiplex 328 同值同构）= 基线 canopyChannel fortunei 行逐位 ✓；双调 FNV-1a position hash **1588243109 同值 geometryIdentical:true**（跨卡确定性的 registry 侧承证）。
- **基线生成器校验**：`npm run bamboo:baseline` 六成员（moso/nigra/multiplex/propinqua/ventricosa/**fortunei**）全「✓ 一致」（observed 逐位；校验不写盘）✓；rng 恒等 1529（基线 rngLedger——32 组合横扫已由 fortuneiLod/Structure 测试 + 生成器双承证）。
- minY 贴地：probe 四档 minY 恒 0 ✓。

## coverage 量化 + 双卡差分（tools/coverage-*.json / diff-cards-result.json）

| 机位 | 卡 | greenPct | greenMean (r,g,b,luma) | 条纹白窗 | 判读 |
|---|---|---|---|---|---|
| 3m 特写档 | default | **84.5%** | (113,152,129,137.9) | 1,430px / 8.0% | 叶幕绿主导 × 弱谱绿秆全绿（moso/propinqua 同型）+ **条纹混色调入绿支**（白纹混色线 g−r 9–47 全落绿支内——绿支读数 = 叶幕总量口径） |
| 3m 特写档 | striped | **89.1%** | (120,158,138,144.5) | 498px / 3.0% | 绿支均值亮化 +6/+4/+7（Δ 同 diff 方向）——条纹增强的绿支内亮化读向 |
| 1.5m 近距 | default | **89.2%** | (110,149,126,134.6) | 1,964px / 5.3% | 近距条带可辨档（观叶主位承证面） |
| 1.5m 近距 | striped | **90.8%** | (116,153,133,139.8) | 1,290px / 3.7% | 同上亮化方向 |

**条纹白窗口径记档（低判读力）**：leafStripeWhite #dfe8d8 (223,232,216) g−r 9 通过绿支双轴测试（>8）⇒ 白端锚本身计入绿支；白窗（g−r ≤ 8 近中性亮素）实际收的主要为地面/AA 像素，双卡窗差（default > striped）**不承重**。**净条纹差主仲裁 = diff-cards**（下）。

**双卡帧差分（diff-cards——「叶变秆弱变」观叶色层承证，双卡几何恒等 F5 ⇒ 差分 = 纯色层信号）**：
- @3m：diffPx **18,359** 全落丛区上段带 bbox [729,364]–[1138,526]（upper 100%）——**上段新叶强化门读向**（ftnAgeW mix(0.5,1.0) 上强下弱 §4——差分集中上段带为设计内分布）；meanDeltaRGB **[+7.6, +5.8, +9.5]**——三通道同向抬升 B 主导 = 条纹增强白端方向 ✓。
- @1.5m：diffPx **34,286** bbox [609,342]–[1247,600]（upper 96%——下段 4% 为细颤相位残量）；meanDeltaRGB **[+7.3, +5.6, +9.0]** 同方向 ✓。

## console 三 dump（零错误零警告）

3c-console-dump.txt / 3c-errors-dump.txt / 3c-warns-dump.txt 全 **0 字节**（10+3 帧全程含转台 0.5 rad/s 两秒 / 逆光 az245 / 侧方位 az110 / 双卡 / 三档 / 8 槽 / registry 动态 import 验证——3b GLSL 活体编译收口面：7 叶谱 SDF 三档 + 条纹载波档位递减 + 两面色叶背密毛 + 弱谱秆色 + 宿存箨浅色带 + 两尺度风动矮化再平衡）。

## slot-0 实测包络探针（tools/probe-slot0.mjs / probe-arc.mjs——VIEW_TARGET_Y 定档 + 树高锚对账第六数据点）

- slot-0 High 包络：y [0.0000, **0.4866**]（minY 恒 0 ✓）/ x [−1.1329, 1.0547] / z [−1.0079, 1.0237]；**主秆弧高 stats.totalHeight = 0.4680**（包络顶点由卡外伸越秆共构——vs ventricosa 秆组顶点即包络顶点的满秆披垂差分位）。
- mid 包络同 high（0.4866）；low 0.4866；canopy 档 328 恒值（bbox maxY 0.5229 = 壳余量 0.06m + 顶 slack 带内钳位）。
- 8 槽横扫（probe-arc）：maxY 带 **0.4024–0.5958** / 展幅带 **2.11–2.30** ⊂ proceduralProfile 声明带逐位；tri 带 [5401, 5457]。
- **VIEW_TARGET_Y = 0.25**（slot-0 实测包络 0.4866 中点 0.2433 → 0.05 步进近取——herb 族步进中点值近取法同档〔ventricosa 1.8828→0.95 同型〕）。
- **树高锚对账记档（谱系第六数据点——包络端新最大端）**：FORTUNEI_TREE_HEIGHT 0.40（heightDomain [0.30, 0.20] 域中值直读）vs 实测包络 0.4866 偏差 **+21.7%** / 主秆弧高 0.4680 **+17.0%**——越出 2% 带；谱系 moso +9.4/+10.4 → nigra +12.9/+14.8 → multiplex +15.5 → propinqua +13.2/+14.2 → ventricosa +17.7/+17.7 → **fortunei +21.7/+17.0（包络端超越 ventricosa 成族内最大端）**——弯垂弧长-垂直高差 + 卡外伸越秆读向的族内系统性偏差在草本尺度档定域（体量再压缩 × 展幅/体量比 4.9 族内最大）下再放大（3b 模块头预判兑现——位 8「矮化定域后或再放大」）；**不改代码不回调，裁定权在主代理**（回调位 FORTUNEI_WIND_H_SCALE 派生行 + FORTUNEI_BRANCH_MID 冠带门行），记档归 Step 4 判读输入 + 族门 030.7 复核位。

## 合并对账五项（Step 3c 先行留痕——零偏离）

1. **F5 冻结签名**：createFortuneiMaterials(profile, level, preset) → { culm; canopy; canopyDepth }（fortuneiMaterials.ts:1126-1136；Bundle 型 :1111-1115）；资产入口 asset_bamboo_fortunei.asset.ts:250 逐位解构消费 ✓。
2. **attribute 集**：position/normal/uv/aLeafRand/aBend 双组（fortuneiGeometry.ts:881-885 秆组 / :888-892 卡组）与 ventricosa（ventricosaGeometry.ts:892-903）/ propinqua（:746-757）逐位同集（六成员同构），零新增 attribute 名；aSeed = 实例级（池/Stage 挂——F3 声明 fortuneiMaterials.ts:444-452）✓。
3. **色锚三处同源**：FORTUNEI_PRESET_COLOR_ANCHORS 八键双卡成员单源在 profile（fortuneiShapeProfile.ts:792-801）→ 入口 swatch（asset:159-162）/ 材质色端（fortuneiMaterials.ts:307 import，:418-428 常量派生）/ **registry crownPresets + canopyMaterial 行（speciesRegistry fortunei 行）import 消费**——零手写 hex ✓。
4. **深度 SDF 单源**：fortuneiLeafSdfSource(lv) 单源生成器（:520）——表面 canopy（:992）与深度 canopyDepth（:1071）同函数消费（条纹 out 参数哑元弃用 = alpha 本体跨卡跨 pass 逐位恒等）；深度 jitter = FORTUNEI_CARD_JIT_EXPR 共享表达式（:462——表面 :485 与深度 :1085 逐字同串）✓（测试锁 fortuneiMaterials.test「单一来源」it）。
5. **双域常量双锁**：3a 导出 FORTUNEI_CARD_V_DOMAINS { culm [0,0.97], cluster [2,2.97] } + FORTUNEI_UV_DOMAIN_THRESHOLD 1.5（fortuneiGeometry.ts:201-207）↔ 3b 本地 FORTUNEI_UV_DOMAIN_GATE 1.5（:360）/ FORTUNEI_CARD_V_SPAN 0.97（:363）；测试双锁 fortuneiMaterials.test.ts:326-332 + fortuneiStructure.test.ts:281-285 ✓。

**结论：五项冻结接口逐位一致，零实质偏离、零裁定项。**

## 接线面（本 Step 交付）

- `fortuneiStage.ts`（ventricosa/propinqua 同构四件式 mount/mountCards/mountSlots/mountLevels + freezeTime/unfreezeTime/turntable + view 族；**双卡排 mountCards default ∥ striped**——ventricosa 单卡后回归双卡行；VIEW_TARGET_Y **0.25**；机位档 **3m/35°/8° 地被近地面特写档**——包围球 ≈1.12m @3m ≈ ×2.7 族体量同构带外特写档第二例〔ventricosa ×2.13 后〕+ 展幅口径 distance ≈ 冠幅 2.19m ×1.4 + 机位高 ≈0.67m 近地面俯视带；CARDS/SLOTS/LEVELS/WIND 间距 3.5m / viewCards 7 / viewSlots 13 / viewLevels 10 随冠幅取距）。
- `speciesRegistry.ts` fortunei 行（表尾第六行）：**independentCanopy 第六例——丛剪影合并第三例 multiplex 同值同构**（外缘 8 代表管 256 + 圆丘整丛叶幕壳 72 = 328 恒值；三处零代码改动全 registry 派生——CanopySourceCache INDEPENDENT_CANOPY_FACTORIES 派生表/proxy 派生跳过/materials 派生跳过，本会话零触碰三文件）+ canopyMaterial 第六行（wind 槽自 FORTUNEI_WIND 逐数转录：heightScale 2.5 = 1/0.40 / sway 117.113+7.3 × **0.03825**（矮化弱化 0.45）× 1.95 / flutter 99.317+5.9 × **0.007**（增强档）× 21+6 / transPeak 0.30 草质带）+ crownPresets default+striped 双行经 FORTUNEI_PRESET_COLOR_ANCHORS import 单源 + stage/materials 行。
- 共享面接线六文件：EXPECTED_TAXONOMY 计数注释 93→**94**（物种行自单源表派生）/ assetColorPresets 84→**86**（+T030.6 双卡注记）/ bootstrap + phase1 幂等清单插行（字典序 **asset_bamboo_fortunei < asset_bamboo_moso** < asset_bamboo_multiplex——f 字头 bam 段内首位）+ phase1 计数 +93→**+94** / metadata-taxonomy §5 表行（ventricosa 行后第六行）/ treeCanopyChain INDEPENDENT_ROWS 第五→六成员（describe/it 标题计数 34→**36**——**030.5 轮漏更 35 的追补一并记档**）。

## 自检门槛（本会话实测）

`npm run typecheck` exit 0 零错 ｜ `npm run check:layers` **OK 1117**（含 fortuneiStage.ts 新文件）｜ 定向 vitest 接线面 5 文件（assetTaxonomy/assetColorPresets/bootstrap/phase1/treeCanopyChain）**102 it 全绿** + fortunei 面 6 文件（fortunei 三件 + asset 入口 + bambooFamily.mutation + bamboo-baseline）**145 it 全绿** ｜ 影响面 `npx vitest run tests/runtime/procedural` **311 文件 6917 it 全绿** ｜ 端口复核：vite :5173 杀进程后 closed（TIME_WAIT 残连自清）+ agent-browser 已 close。
