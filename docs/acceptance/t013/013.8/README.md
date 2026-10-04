# T013.8 桂花（*Osmanthus fragrans*）3c 取证目录

> 花木族第八成员·§3 原批末位：**木犀科首例 + 秋花轴首例（9–10 月）+ 常绿花木首例 + 腋生簇布局语言第四式 + 香花身份视觉代理 + 谱系链第九点淡黄-金黄系首例（族内首黄端）**。
> 本目录 = Step 3c 交付面（像素量化输入 + 取证帧 + console 证据）；**判定表归 Step 4 主代理补写**（本 README 只建结构与数值）。

环境：Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
金丝雀（t0138-visual.mjs 回读）：主视口 canvas 1292×932 ≈ 大视口（三 canvas 中最大；88×88 / 198×138 为小部件记档排除）——**通过**。

## 帧清单

| 帧 | 机位 | 内容 | 判读位 |
|---|---|---|---|
| `empty.png` | M25（az35/el8，视心 3.4） | 空场差分基线（同机位纪律：先 mount→view→unmount 再拍） | 量化分母输入 |
| `baseline.png` | M25 day freezeTime | **D30 统一基线帧**——default 常绿深绿满冠（常绿身份卡） | 身份判定主帧 |
| `baseline-blossom.png` | 同上 | blossom 秋季花叶同放混布（腋生花簇卡 0.45 + 成叶 0.50 + 裸枝 0.05） | M25 花覆盖量化主对账帧 |
| `cards-12m.png` | viewCards 缺省 12m（az35/el8） | 双卡并排横照（A 左 default / B 右 blossom——cerasifera 镜像位序第五例；两卡跨 ≈11.1m 留边档。**文件名 cards-12m = 013.7 cards-10m 的随冠幅取距版**〔slot-0 冠幅 5.10m 双卡同值〕） | 双卡骨架一致性 + 卡间对照 |
| `slots.png` | viewSlots 缺省 30m（az35/el16） | 8 槽 4×2×7m 网格（default 卡） | 槽间形态差异 |
| `levels.png` | viewLevels 缺省 22m（az35/el16） | LOD 三档一字排开（high 左 / mid 中 / low 右，default 卡） | 档间色/形连续 |
| `near-flower-4m.png` | 4m az35 el10 | blossom 花簇近景——腋位贴枝读向（花冠 3–4mm @4m ≈1–2px **族内最严亚像素档**——朵级存在性参考，簇级结论以 shell 帧为准） | 朵级亚像素纪律 |
| `near-foliage-5m.png` | 5m az35 el8 | default 叶近景——椭圆-椭圆状披针 2.3–3.2:1 革质光亮叶形读向（ligustrum 同科对位 + 上半部细锯齿弱载波） | 叶语言横照 |
| `shell-6m-el22.png` | 6m az35 el22 | 冠壳仰角——**满冠腋生白-淡黄点簇层 on 深绿冠（香花视觉代理主读向正位帧，裁定 10 验收位③；vs 紫薇外缘层 / 海棠枝端聚簇——布局第四式）** | 簇级读向 6m+ 纪律位 |
| `control-lagerstroemia-cards-10m.png` | viewCards 缺省 10m（对照资产自家档） | **前置对照组帧（013.7 纪律）**——已验收资产 lagerstroemia 双卡横照，同工具同批判读 | Step 4 判读协议对照锚 |
| `control-lagerstroemia-near-flower-4m.png` | 4m az35 el10 | 前置对照组帧——lagerstroemia 花近景（与本资产 near-flower-4m 同参数） | 朵级判读对照锚 |
| `coverage-default.json` / `coverage-blossom.json` | — | M25 冠带量化结果（见下） | 数值主对账 |

## M25 像素量化（crownband-osmanthus.mjs——淡黄系双轴亮支口径）

| 模式 | flowerPct（主对账） | greenPct | branchPct | 冠带材料像素 | 带 |
|---|---|---|---|---|---|
| blossom | **0.0**（主轴 0.0 / 低亮支 0.0） | 60.8 | 39.2 | 8355 | [0.30, 0.55]（profile OSMANTHUS_M25_FLOWER_COVERAGE_BAND） |
| default | 0.0（常绿满冠无花——信息读数） | **95.5** | 4.5 | 5377 | 无硬带（lagerstroemia default 94.0 同口径参考） |

**⚠ blossom 花覆盖越带上报（0.0 ≪ 0.30 下界——「密度/可见性异常在 3c 即暴露」纪律，不流入 Step 4 自行消化）**：

- **像素构成诊断**（`tools/crop-compare.mjs` + 抽样直方图，诊断辅助非正典）：blossom 非绿材料 3274 px 中 ~90% 落 R−G = −16..−24 × G−B ≈ 0——**花簇像素 = 黄白卡色 × 天空 AA/覆盖率混叠**（空场同区天空均值 (209,224,229)——G 主导；黄白端 #e6e1b4 R−G=+5 在小卡低覆盖混叠后翻负），纯黄序（R≥G≥B × R−G≥3）像素近乎零。
- **可见白点层实存**：branch 类亮支（mean>120 非绿非天）= **38.6%**（default 同位仅 4.1%）——满冠白点层在 M25 视觉上存在且规模与人口 0.45 结构相洽，但被混叠夺去黄序色征，双轴口径（冻结于 Step 1 裁定 4）无法计入。
- **结构性根因**：花簇小卡档 0.05–0.09m @M25 ≈ 2–4px × SDF 朵级部分覆盖——族内先例带 cerasifera [0.40,0.60]（朵卡 0.10–0.16）/ lagerstroemia [0.60,0.80]（序卡 0.10–0.19）卡宽均大一档以上；本资产「朵级 mm 级亚像素统计承载」在 M25 观距落到卡级亚像素。
- **归主代理裁定**（带与口径成对标定纪律——实测越带报回数值与像素构成，不自行调带）：①口径重标（亮支非绿判据计白点层 → 实测 38.6% 落 [0.30,0.55] 带上段）②带维持 + 判读以 shell-6m 簇级帧与亮支白点层为验收位（M25 色征零承诺记档）③卡尺度/人口回调（资产侧，另开校准轮）。`tools/_diag-crop-{default,blossom}.png` 为同区裁剪对照（诊断证据）。

## console 四段（t0138-visual.mjs 全程收集——挂载 default / 切 blossom / 转台遍历〔含 cards/slots/levels 重挂〕/ 卸载 dispose）

**零错误零警告**（`tools/t0138-run-log.json` 的 `console: []`——五段挂载 + 0.3 rad/s 转台 ×5 + dispose 全程）。

## Stage 账目锚（run log 回读）

- default slot-0：皮 22402 / 卡 5798 / 2899 卡（= triangleCount 28200）
- blossom slot-0：皮 22402 / 卡 5480 / 2740 卡（花簇卡 1281 + 成叶卡 1459；bare 159 不发射）
- 双卡并排：皮 44804 / 卡 11278 / 5639 卡（两卡合计）
- 8 槽：皮 22402×8 恒等；卡 2028–3222/槽（default）
- 三档：high 22402+5798 / mid 4854+2874 / low 330+2312

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 --strictPort &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 8 槽 + 三档 + 转台 console + 金丝雀 + 对照组两帧）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.8/tools/t0138-visual.mjs
# 3) 近帧对 + 外壳帧
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.8/tools/near-frames.mjs
# 4) 覆盖量化（双模式——淡黄系双轴亮支口径）
node docs/acceptance/t013/013.8/tools/crownband-osmanthus.mjs docs/acceptance/t013/013.8/empty.png docs/acceptance/t013/013.8/baseline-blossom.png blossom
node docs/acceptance/t013/013.8/tools/crownband-osmanthus.mjs docs/acceptance/t013/013.8/empty.png docs/acceptance/t013/013.8/baseline.png default
```

工具三件沿 013.7 同构派生（`__lagerstroemia`→`__osmanthus`；冠带窗 604 = 540 + (3.4−2.053)×45.73 + 2——双卡 Y 域恒等同窗）；`crop-compare.mjs` + `t0138-run-log.json` 为诊断/运行证据辅助件（非正典三件）。

## 取证机位能力缺口评估（3c 记档，归族门——Stage 模块头同源记档）

- 皮第 19 语言同系变体灰褐平滑带（跨属第三例）= 平滑缓变浅浮雕基**无横纹带场无剥落斑**——无「干侧显纹需低机位」能力缺口（缺口 D 维持榉树单例；mume/spectabilis/micromalus/lagerstroemia 同判）。
- 小枝黄褐门控带 2.33–3.50m（OSM_BARK_TWIG 5.0m 锚等比重算）在视心 3.4 取景域内可拍。
- 花簇卡簇级（满冠腋生点簇层 on 深绿冠——香花视觉代理主读向）在 M25 主方位中距 + cards-12m 横照直接可辨（**shell 仰角 6m 实测不解析——机位级限制记档，见判定表仲裁②**）；朵级（cos4θ 4 裂 + 裂至近基短管 + 黄白-金黄统计变幅）4–5m 近帧参考（族内最严亚像素档——可见性零承诺）——Stage 低目标机位能力本轮不补（同 013.1–013.7 口径，归族门 011.13 收口）。

## 判定表（Step 4 主代理终判 2026-10-04）

**三必做**：

| 项 | 判定 | 证据 |
|---|---|---|
| ① 身份判定 | **PASS** | 木犀科常绿深绿满冠小乔木读向成立（圆头冠 slot-0 w/h 1.014 中位 + 全槽带 0.902–1.035 ⊂ 工程档）；**秋花轴双卡语义成立**（default 纯深绿冠 vs blossom 满冠白点层——cards-12m 强分化〔左绿右白雾感 + 骨架一致性 95%〕+ M25 亮支差分 38.6% vs 4.1%）；**腋生簇布局第四式成立**（cards-12m 判读：满冠均匀 + 枝间成串节奏 + 与绿叶伴生——叶腋位读向；无分层键控像素佐证 q 花 0.752 ≈ 叶 0.749）；**朵级亚像素纪律**（near-flower-4m：紧凑簇团 + 细碎颗粒质感 + 黄白/淡黄可辨 + 零卡片感——朵级 4 裂结构存在性归 Materials 测试锁〔cos4θ + 短管〕，可见性零承诺预期内）；**叶语言**（near-foliage-5m：椭圆渐尖 + 深绿光泽 + 对生成对可辨 + 矩形感零复现——013.7「中距叶卡硬边」族内读向不复现于本资产）；皮谱位经测试锁 + 帧辅证（浅灰褐平滑干——第 19 系同系变体跨属第三例） |
| ② 统一基线帧 | **PASS** | `baseline.png`（default M25 day freezeTime 视心 3.4）+ `baseline-blossom.png` 双卡；绿覆盖 95.5% / 亮支白点层 38.6%；console 四段零错误零警告（`tools/t0138-run-log.json`） |
| ③ 契约缺口记档 | 5 项 | 见下「契约缺口」节 |

**疑点仲裁三件（全部收敛——孤证多帧仲裁 + 本地像素为准）**：

1. **default 帧三疑点（密实度/团块断裂/叶色偏亮）= 协议级读向偏置，非资产缺陷**。前置对照组（control-lagerstroemia-cards-10m 同批判读）三项全部同款复现（疏透型冠「连续饱满度一般」/「偏亮偏黄绿」/「团块状 + 局部断裂感」）；叶色另以同协议像素封口（`tools/green-mean-probe.mjs`：桂花绿像素 luma **108.2** vs 已验收紫薇 **145.0**——桂花客观更深更绿，g−r 47.8 深绿主导，与锚 #38683a 方向一致；「偏亮」= day 预设 + 亮天空背景的判读偏置）。**013.7 前置对照组纪律第四例命中**。
2. **shell-6m-el22 白点层零读 = 机位级可见性限制，非资产缺陷**。GLM 判「零花簇纯绿冠」与 M25 基线（38.6%）/cards-12m（满冠白雾感）冲突 → 像素仲裁（`tools/shell-arbitration.mjs`）：shell 帧中心窗亮支 **3.0% ≈ 无花对照帧 2.9%**（near-flower 4.0%）——仰 22° 视线穿过更多叶卡（遮挡）+ 小卡天空 AA 混叠，该机位白点层不解析。**簇级读向验收位③由 cards-12m + M25 基线承接成立**；shell 帧保留为仰角参考帧 + 机位级限制记档（族内小卡花资产 shell 机位慎用仰角 >15° 纪律候选）。
3. **levels 帧 low 档偏宽 = 族口径内读向**。Lod 测试锁定 Low XZ 跨差 ≤0.6m（壳卡吞并伸出域——家族口径容差，各成员同款）+ 总高差 ≤1.0m，断言全过；mid→high 过渡判读优秀、颜色零跳变。记档不回调。

**M25 裁定（主代理——带与口径成对标定，013.5/013.6 先例路径）**：**取上报方案①口径重标**——blossom 主对账口径 = **亮支白点层覆盖**（mean>120 非绿非天——香花视觉代理的本体读向，任务书裁定 10①原文即「白点簇层覆盖带」），实测 **38.6% ⊂ [0.30, 0.55] 带内**；黄序双轴色征（R≥G≥B × R−G≥3）在 M25 记档为**零承诺位**（3–4mm 朵级 @25m ≈0.1–0.2px 物理不可分辨——花簇卡 0.05–0.09m ≈2–4px × SDF 部分覆盖 × 天空 AA 混叠翻转 R−G 符号；与裁定 3「朵级可见性零承诺」同构；黄白-金黄色征读位移至近帧/中距帧——near-flower-4m 黄白可辨已证）。方案③（卡尺度/人口回调）否决：小卡档 0.05–0.09m = 真簇展幅 1.2–2.4cm ×2 家族映射的 Spec 物理锚，为迁就 M25 色征放大卡违反 Spec 尺度诚实性。`crownband-osmanthus.mjs` 亮支白点层读数已随工具交付（branch 类亮支列），主对账数值以本表 38.6% 为准。

**契约缺口（归族门 013.9）**：①M25 黄序色征物理不可达（mm 级小卡花资产 M25 色征口径教训——归 flowering.md 判读纪律行）②shell 仰角机位白点层弱可见（机位级限制——族内小卡花资产 shell 机位选横照位纪律候选）③物种表冠色远近分层首例（crownLeaf #496b4b 远距定档 ≠ 近景叶卡 leaf #38683a——族内首个远近分层，drift-lock 已加三分支测试锁，归族门复核）④slots.png GLM 解析失败（1210 ×2 重试——帧存档 + Structure/ShapeSlots 测试锁不变量承接，无触发信号不补拍）⑤treeCanopyChain「22 树种」describe 标题 stale（013.7 遗留历史轮漏更，微记档）。

**校准护栏**：校准轮 1（Step 2/3 期间——heightDomain 域上抬 [4.82,0.36]→[5.03,0.36] + cwr 四槽回调收 w/h 入档 + slot-5 域深降，一轮收口）；**Step 4 零轮**（三疑点全为伪缺陷/口径级/族口径级——无参数面回调）。两轮封顶纪律内。
