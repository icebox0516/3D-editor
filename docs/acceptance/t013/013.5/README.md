# T013.5 取证落档——海棠花（spectabilis）DEV 出图面 + 注册面七件接线 + M25 像素量化

> 3c 交付面：3a 几何 + 3b 材质已收口（本 Step 对 spectabilis 三件源文件与 asset 入口**零改动**——简报硬约束），本文件 = Stage 出图面（`spectabilisStage.ts` + bootstrap `window.__spectabilis`）+ 注册面七件接线（物种表第 23 树种行 / CROWN_PRESETS 双卡两行 / proxy buildLow / 快颤档取叶档 / 六测试文件计数）+ M25 双卡像素量化与取证。消费方 = Step 4 主代理判读（D30 三必做 + 判定表；终判归 Step 4）。
> Spec：`docs/research/spectabilis-reference.md` @1.0（差异面七条——伞房近伞形 4–6 朵顶生聚簇 / 花径 4–5cm 大花端 / 蕾粉开白双色 / 花叶同放型〔cerasifera 型镜像第二例〕/ 花梗 2–3cm 长梗斜展；色锚经 `SPECTABILIS_PRESET_COLOR_ANCHORS` 源码消费，零手写十六进制）。
> Stage：`src/runtime/procedural/tree/spectabilis/spectabilisStage.ts`（cerasiferaStage 同构——花叶同放双卡镜像语义第二例；VIEW_TARGET_Y=4.0 实测定档〔冠心 3.96/4.07——slot-0 冠域 2.01–5.90 / 2.06–6.09，树高 5.9015/6.0860〕；cerasifera 4.0 同档）；三门槛收口 = npm test **331 文件 / 5721 测试全绿** + typecheck 零错 + check:layers 747 文件过。

## 环境

- Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
- **金丝雀**：页面 canvas ×3（主视口 1292×932 / 小地图 / 缩略），主视口为最大画布，截图绑定主视口 ✓；`window.__spectabilis` 就位 ✓（canary 读数入取证脚本返回值）。
- 量化工具：`tools/crownband-spectabilis.mjs`（本地 node 零依赖；**013.4 crownband-mume 白系判据直接复用**〔crownband-white 无剔除三分逐字——013.4 族级注意项「白系勿单轴绿剔」逐字承接〕+ 结构件派生〔冠带窗分卡 / 双模式〕；px/m 标定 45.73 = mume 同机位实测同源）。
- 机位体量校验（012.3 教训承接）：6m 级树 @ M25 视心 4.0——冠带掩膜 bbox 872–1092 × 452–631（blossom）/ 873–1092 × 458–627（default）；全帧树体完整入画（冠顶/干基均留边——目检 + AI 目检双证），无远机位剔除，包围球完整入画。

## 量化结果

| 项 | 证据 | 判定 |
|---|---|---|
| baseline.png（default 长季绿叶满冠 M25 基线帧） | `baseline.png`（M25 = 25m/az35/el8 + day + freezeTime；D30 统一基线帧） | ✓ 已落档 |
| baseline-blossom.png（花季花叶同放相同参数） | `baseline-blossom.png` | ✓ 已落档 |
| **blossom 花覆盖量化（主对账口径）** | `coverage-blossom.json`：白系（花读向）/冠带材料 = **85.3%** | **初值带 [0.50, 0.70] 越带 → Step 4 主代理裁定重标 [0.75, 0.90] 族内白系标准带——85.3 ∈ 带内 ✓（终判见下节 + Step 4 终判节）** |
| blossom 三分账目 | 白 85.3 / 绿 7.6 / 枝+荫 7.1（材料 16216px，selfBox 40.8） | 绿 7.6 = 幼叶 0.35 配比信息读数位（非硬带）；枝 7.1 = 花叶同放枝透读向位（灰褐皮基归 branch） |
| default 绿覆盖（信息读数） | `coverage-default.json`：**96.0%**（材料 7156px，蓝剔 4306 = 地面影带；selfBox 19.1；白 0.4 / 枝 3.6） | ✓ 满冠绿叶主导（persica foliage 83.9% 同类信息读数〔013.3 `coverage-foliage.json` 实证〕；**归属更正记档：任务书与量化工具初版引「cerasifera 83.9%」为笔误——cerasifera 实读 blossom 花 41.7 ∈ [0.40,0.60] / default 紫 78.2〔013.2 coverage-*.json〕，工具注释已同步更正**） |
| 双卡并排载体 | `cards-16m.png`（mountCards 缺省 default 左〔绿叶满冠〕/ blossom 右〔花叶同放〕，viewCards 16m——两卡横向总跨 ≈14.4m 留边档〔cerasifera 同档〕）：左绿右白粉对照清晰、骨架逐位一致（rng 77728 共享 + 皮面 22402=22402 恒等）、无交叠、无渲染异常 | ✓ 载体可用 |
| 8 槽批量帧 | `slots.png`（mountSlots 缺省 default + viewSlots 32m）：8 棵完整可辨、槽间差异连续无突变、无交叠 | ✓ 落档 |
| LOD 三档档间帧 | `levels.png`（mountLevels 缺省 slot-0/default + viewLevels 24m，high 左/mid 中/low 右）：轮廓体量连续无断崖、颜色档间无跳 | ✓ 落档 |
| console 零错误零警告（含转台检视） | 取证脚本全程收集（挂载/双卡/8 槽/三档/转台四段遍历）：`console: []` | ✓ 零错误零警告 |
| stats 锚点账目 | default 皮 22402 / 叶卡 7388（3694 卡）；blossom 皮 22402 / 卡 7056（3528——花簇+幼叶混布人口）；cards 双卡皮面 22402×2 恒等 + 卡 14444；slots 皮面 22402×8 恒等、卡 54220 合计（5744–7846/槽连续带）；levels 三档 29790 / 8566 / 2134 递减（triangleCount 口径） | ✓ 逐位一致（取证批 stats 与 Stage 测试锚点/3a 探针复核一致；皮面恒等 = rng 77728 骨架共享运行时证据） |

## blossom 花覆盖越带判读记档（**Step 4 终态：重标 [0.75, 0.90] 收口——2026-10-03 主代理裁定，选项 1 采纳**；材质/几何零动）

- **实测与带**：85.3% vs `SPECTABILIS_M25_FLOWER_COVERAGE_BAND [0.50, 0.70]`（白系口径——crownband-white 无剔除三分逐字，材料 16216px，分母无塌缩）。
- **分解**：亮白支 79.2% + 蓝移支 6.1%（花读向全支——开白 #f4eaed 与蕾深粉 #e7abc0 全通道过亮支阈）/ 绿 7.6（幼叶）/ 枝 7.1。
- **口径不匹配诊断（cerasifera 对照）**：cerasifera [0.40,0.60] 带读数 41.7% 产自「紫叶系双剔除」口径——该口径对白系花**分母塌缩**（spectabilis 帧上同口径材料仅剩 1101/16216px，−93%；花 44.8 / 枝 55.2——深粉花 r−g 落 cerasifera 紫支剔除带整片被剔）。两带不同口径，横向不可比；[0.50,0.70] 的带语义在白系口径下无先例可达点。
- **卡面积账一致性（设计读数，非密度异常）**：花簇卡单卡面积 ≈0.062 m²（卡长 0.24–0.31）≈ 3.4× 幼叶卡 ≈0.018 m²（0.09–0.16）；blossom 卡人口 0.60/0.35（花簇/幼叶，3a 探针）→ 面积占比 ≈85.7% ≈ 实测 85.3%——3a 冻结的 4–5cm 大花径卡设计 + 花叶同放语义的必然像素后果（叶卡小而稀、花簇卡大而主导）。
- **视觉双证**：AI 目检 M25 帧「canopy predominantly white/pale-pink, scattered green young-leaf clusters, dark branches showing through; loose open clusters with sky visible; no card-board edges / no repeated patterns / no z-fighting」+ 像素分解一致——**无板状感、无密度异常信号，不构成材质缺陷读数**。
- **判读建议（供裁定，本 Step 未动 spectabilis 源件——简报「勿自行改材质」逐字遵守）**：
  1. 接受 85.3% 实测并重标带——花叶同放型（cerasifera 镜像类）按白系口径新设带；白系三点聚参考 yedoensis 88.0 / mume 84.8 / spectabilis 85.3（但海棠花为花叶同放非满壳，与先花后叶满壳型语义不同，带值归属主代理）；
  2. 或维持带但明示口径前提（当前带语义承自 cerasifera 退化口径读数，白系口径下不可达——带与口径须成对标定）；
  3. 不建议材质侧回调（3b 补缺轮回调终值已冻结；越带根源 = 口径 + 卡面积设计，非卡密度参数异常——密度侧证据见卡面积账闭合）。
- **族级记档候选（本资产引出）**：花叶同放型资产的 M25 花覆盖带与口径须成对标定（cerasifera 型第二例即撞带——先例带不可跨口径复用），归族门复核。

## 帧判读输入（3c 证据面预验——终判归 Step 4 主代理）

| 判读项 | 帧证据 | 预验结论 |
|---|---|---|
| **花叶同放双卡身份（cerasifera 镜像第二例）** | cards-16m：左长季绿叶满冠 / 右花季白粉花叶同放——同 seed（rng 77728）同骨架、皮面 22402=22402 恒等（stats）、只差卡人口与材质；双卡冠形轮廓逐位对应、无交叠 | 预验成立 |
| default 长季绿叶满冠 | baseline：有机团簇、无卡片感、单干直立；像素绿 96.0 / 白 0.4（绿叶相无花——判据实证位） | 预验成立 |
| blossom 花叶同放混布 | baseline-blossom：白粉主导（85.3）+ 幼绿透现（7.6）+ 枝透（7.1）；松展团簇（loose open clusters、天光透现）非密实球——伞房近伞形 4–6 朵聚簇读向 | 预验成立 |
| 白系判据承接 | crownband-spectabilis = crownband-white 无剔除三分逐字（013.4 族级注意项「勿单轴绿剔」——白系小卡 × 绿蓝天亚像素混色保护） | ✓ 工具头记档 |
| 树形/体量 | ≈6m 级（材质锚 6.0 一次锚准 −1.6%/+1.4% ⊂ ±2% **零校准轮**——mume 零校准先例同款）；8 槽树高带 5.02–7.15 ⊂ 生产锚 5–8m | 预验成立 |
| 槽差异连续性 | slots.png 八槽连续梯度无突变 + slots stats 卡 5744–7846/槽连续带（皮面 22402×8 恒等） | 预验成立 |
| LOD 档间连续 | levels.png 三档轮廓/颜色连续无断崖（levels stats：high 29790 / mid 8566 ∈ [7538,8786] / low 2134 ∈ [1918,2190]——档间预算带全落） | 预验成立 |
| 无板状/卡片感/碎片感 | 三距帧（M25/16m/32m）+ slots/levels 判读零板状零条带零重复图样；花簇卡边缘干净 | 预验成立 |
| 无几何硬伤 | 六帧零穿插/零悬浮/零锯齿异常 | 预验成立 |

## 注册面接线（3c 代码面——七件 + 测试计数收口）

| # | 文件 | 增量 |
|---|---|---|
| 1 | `src/app/bootstrap.ts` | `__spectabilis` 注册 + DEV 挂载 + dispose（mume 同构四段） |
| 2 | `src/runtime/procedural/tree/broadleafCanopyMaterials.ts` | CANOPY_SPECIES 第 23 树种行（风动/变奏/干柱色自 3b GLSL 转写）+ CROWN_PRESETS 双卡两行（default→`ANCHORS.leaf` / blossom→`ANCHORS.flower`——**import 源消费零手写十六进制**）+ drift-lock 同步 |
| 3 | `src/runtime/procedural/tree/broadleafCanopyProxy.ts` | SPECIES_BUILDERS 第 23 行（profiles + buildLow，preset 固定 'default'） |
| 4 | 快颤档 | default 零花卡 → canopy 单形取叶档混频第二参（FLUTTER_TIER = 1，cerasifera 镜像） |
| 5–7 | Stage 新件 + Stage 测试新件 + 取证目录 | `spectabilisStage.ts` / `spectabilisStage.test.ts`（25 测）/ 本目录 |

测试计数七文件 +1：broadleafCanopyMaterials 22→23（keys 66→69 / crown 唯一 23 / CROWN 锁 21）；broadleafCanopyProxy 22→23（**测试内参照表 SPECIES_BUILDERS 同步增行——013.2「隐藏注册清单」教训吸收**）；treeCanopyChain 22→23；assetTaxonomy 40→42（清单实测两行——简报 41 为清单差一行，全量门槛拦截位前置补齐）；assetColorPresets 41→42 + broadleaf 17→18；bootstrap 43→44；phase1 54→55（+41→+42）。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 8 槽 + 三档 + 转台 console + 金丝雀）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.5/tools/t0135-visual.mjs
# 3) 覆盖量化（双模式）
node docs/acceptance/t013/013.5/tools/crownband-spectabilis.mjs docs/acceptance/t013/013.5/empty.png docs/acceptance/t013/013.5/baseline-blossom.png blossom
node docs/acceptance/t013/013.5/tools/crownband-spectabilis.mjs docs/acceptance/t013/013.5/empty.png docs/acceptance/t013/013.5/baseline.png default
```

## 取证机位能力缺口评估（3c 记档，归族门——Stage 模块头同源记档）

- 第 19 皮语言同系变体 = **灰褐平滑带零皮孔横纹**（spectabilisMaterials——vs 第 18 系三成员干侧横纹带场）→ **无「干侧显纹需低机位」能力缺口**（缺口 D 维持榉树单例；mume 同判）。
- 小枝红褐-紫褐门控带 2.8–4.2m（SPC twig 域，6.0m 锚）在冠心 4.0 取景域内可拍。
- 团簇卡朵级（卵形带爪瓣）/ 蕾粉开白双色时相在 M25 主方位中距直接可辨——Stage 低目标机位能力本轮不补（同 013.1–013.4 口径，归族门 011.13 收口）。

## 契约缺口记档（归族门，非阻塞）

- **无新增契约缺口**：presetSplitsGeometry 机制（cerasifera 型双卡第二例）/ preset 池键 / CROWN_PRESETS 双卡两行 / mountSlots/mountLevels/mountWindDemo 句柄面均先例直接消费；色锚全经 `SPECTABILIS_PRESET_COLOR_ANCHORS` 源消费（注册面零手写十六进制）。
- 既有族级缺口重申适用：散布 provideSource 不携 preset → 散布实例恒 default 花相（物种表 crownColor 绿叶 0x6aa14d 兜底）；冠基工程占位与 profile 无材质联动通道。
- **花叶同放型覆盖带口径成对标定**（本资产引出——见越带判读节，归族门 + 主代理裁定）。

## Step 4 终判（主代理，2026-10-03——像素定量 + 对照组差分仲裁 + 外壳正读三证据）

### 身份判定表——**PASS**

| 判读项 | 证据 | 终判 |
|---|---|---|
| ①粉白大花伞房聚簇 | `shell-6m-el22.png`（6m/el22 外壳正读帧，AI 判读）：簇粒度中等偏小、**每簇 4–6 朵可数**、簇间/簇内空隙明显、天空透出、白粉主导、层位分布自然——伞房近伞形疏松聚簇读向；M25 白 85.3% ∈ [0.75,0.90]（3c） | ✓ 成立 |
| ②长梗斜展疏松聚簇（vs 樱密团） | shell 帧簇内花朵分离、非密实球团（cards-16m / M25 同读向）；花梗 2–3cm @6m ≈ 8–11px 亚像素档——**梗本体可见性不承诺**（弱表达位纪律），承载面 = 疏松聚簇读向 | ✓ 成立（读向位） |
| ③蕾粉→开白双色时相 | 像素定量（`tools/near-arbitration.mjs`）：蕾深粉 #e7abc0 全帧 **24 px / 0.001%** @4m = Step 1 既定弱表达位亚像素纪律档（mume 蕾端 0.003% 同位对照）；shell 帧簇顶/簇缘粉点弱读同向；SDF 域存在性由 Materials 测试锁定（46 测含蕾域断言） | ✓ 纪律档成立（可见性不承诺位——非缺陷） |
| ④椭圆-长椭圆叶 | `near-foliage-5m.png`（AI 判读）：椭圆/长椭圆主导、表观长宽比 ~1.5–2.6:1（部分达 2.5–2.6——透视缩短使表观带偏 SDF 域 2.3–2.6:1 下限；SDF 域由材质测试锁定）+ 缘齿趋势级 | ✓ 成立（趋势级） |
| ⑤与四先例横照 | 白系三点聚同带（yedoensis 88.0 / mume 84.8 / **spectabilis 85.3**）；色谱锚开白 #f4eaed（R−G=10）+ 蕾深粉 #e7abc0（R−G=60）——谱系链 8 / 20·73 / 36 / 17 / **10·60 双点**；花型谱系第五成员 = **团簇卡首个复制消费者**（伞房近伞形 = 参数化承载，D36 判据过——不立新卡型）；双卡语义 = cerasifera 镜像第二例 | ✓ 谱系落位 |
| 双卡骨架一致 | cards-16m（3c）：皮面 22402=22402 恒等 + rng 77728 共享 + 轮廓逐位对应 | ✓（3c 记录） |
| console 零错误零警告 | 3c 四段（挂载/双卡/8 槽/三档/转台） | ✓（3c 记录） |
| 校准 | 树高锚 6.0 一次锚准（−1.6%/+1.4% ⊂ ±2%——heightDomain 前置机制第二例） | ✓ 零校准轮 |
| 契约缺口 | 无新增（上节） | ✓ |

### 近帧仲裁链（near-cluster-4m 初读三项疑点 → 全部收敛）

初读（4m 侧切近帧 AI 判读）报：①密实团块非疏松聚簇 ②蕾深粉不存在 ③绿色矩形硬边碎片 + 白簇级噪声。三步仲裁：

1. **像素定量**：蕾深粉 24 px/0.001%——疑点② = Step 1 弱表达位亚像素纪律既定期望（mume 先例 0.002–0.04% 档），非缺陷。
2. **对照组差分**（`tools/control-frames.mjs` + `arb-control-mume-2x.png`）：013.4 mume near-flower-4m **同协议复拍 + 同 2× 最近邻裁剪**——已验收良好资产在同一判读器下读出**同款**「细碎多边形残渣 / 薄片硬边 / 霜化颗粒」→ 疑点①③归因 = 4m 侧切纵深堆叠下 A2C 抖动 × 最近邻放大硬化 × 判读器缺陷猎取提示偏置（组合条件伪缺陷），**非 spectabilis 特有缺陷**。
3. **外壳正读**（`shell-6m-el22.png` + `arb-shell-2x.png`）：簇结构 / 朵数带 / 双色弱读在 6m 上斜视角全部成立——簇级读向有效判读机位 = 6m+。

**判读距离纪律扩展（本资产引出，进 flowering.md）**：簇卡类资产（大簇卡 + 多层纵深堆叠）4m 侧切为无效判读机位——近帧判读距离按目标尺度选档（**簇级读向 6m+ / 朵级贴枝卡 4–5m**）；缺陷类孤证读向须**对照组仲裁**（已知良好资产同协议复拍——T011.6 放大仲裁方法的对偶扩展：放大仲裁排除「帧内伪缺陷」、对照组仲裁排除「机位/判读器伪缺陷」）。

### 越带终判（承接上节——选项 1 采纳落码）

`SPECTABILIS_M25_FLOWER_COVERAGE_BAND` 重标 **[0.75, 0.90]**（族内白系标准带）已落 profile 常量 + 注释（材质/几何零动）；85.3 ∈ 带内 ✓。花叶同放型覆盖带与口径成对标定 = 族门复核项（README 越带节 + flowering.md 记档）。

### Step 4 增补帧与工具

帧：`near-cluster-4m.png` / `near-foliage-5m.png`（近帧仲裁对）+ `shell-6m-el22.png`（外壳正读）+ `control-mume-4m.png`（对照组）+ `arb-clusters-right-2x.png` / `arb-shell-2x.png` / `arb-control-mume-2x.png` / `arb-leaf-peak-4x.png` / `arb-bud-peak2-4x.png`（仲裁放大裁剪——`arb-bud-peak1-4x.png` 为帧角噪声峰不入证据集已删）。
工具：`tools/near-frames.mjs`（近帧对）/ `tools/control-frames.mjs`（对照组 + 外壳帧）/ `tools/near-arbitration.mjs`（蕾粉定量 + 密度峰裁剪）/ `tools/crop-zoom.mjs`（通用裁剪放大）。
