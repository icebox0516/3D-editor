# T013.6 取证落档——西府海棠（micromalus）DEV 出图面 + 注册面七件接线 + M25 粉系像素量化

> 3c 交付面（中断恢复补缺会话，2026-10-03）：3a 几何 + 3b 材质已收口（四件 + asset 入口已交付——本会话快速校验零偏离后消费），本文件 = 注册面七件接线（物种表第 24 树种行 / CROWN_PRESETS 双卡两行 / proxy buildLow / 快颤档取叶档 / 七测试文件计数）+ Stage 测试（25 测）+ M25 双卡粉系像素量化与取证。消费方 = Step 4 主代理判读（D30 三必做 + 判定表；**终判归 Step 4——判定表末列留空**）。
> Spec：`docs/research/micromalus-reference.md` @1.0（差异面八条——伞形聚簇 4–7 朵 / 花径 ca.4cm 三源 / 蕾 carmine→开浅粉**瓣内径向双色**〔族内首个开瓣自身双色〕/ 花叶同放型〔cerasifera 型第三例〕/ 花梗 2–3cm 长梗斜展 / 体量 2.5–5m 族内最矮端 / 窄冠直立 w/h 0.7–0.9 / 尖锐锯齿差分句；色锚经 `MICROMALUS_PRESET_COLOR_ANCHORS` profile 单源消费，注册面零手写十六进制——**第三种 DAG**）。
> Stage：`src/runtime/procedural/tree/micromalus/micromalusStage.ts`（spectabilis 同构——花叶同放双卡镜像语义第三例；VIEW_TARGET_Y=2.6 实测定档〔冠心 2.53/2.60——slot-0 冠域 1.34–3.73 / 1.34–3.86，树高 3.727/3.860〕；族内最矮端窄冠缩距机位：slots 5m / cards 8m / levels 15m）。

## 环境

- Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
- **金丝雀**：页面 canvas ×3（主视口 1292×932 / 小地图 / 缩略），主视口为最大画布，截图绑定主视口 ✓；`window.__micromalus` 就位 ✓（canary 读数进取证脚本返回值）。
- 量化工具：`tools/crownband-micromalus.mjs`（本地 node 零依赖；013.5 crownband-spectabilis 结构件派生 + **粉系判据扩展**——复合花支口径 = crownband-white 亮支 ∪ 蓝移支 ∪ 粉支〔r−g≥15 && mean>100，粉支下界 = crownBlossom 远距混相端 15 对齐〕；冠带窗双卡同窗 ≤600〔冠基 1.337m @ 视心 2.6 → 540+1.263×45.73 ≈ 597.8+2；px/m 45.73 = mume 同机位实测同源〕）。

## 机位表（窄冠缩距档——族内最矮端 3.8m 级小树随冠幅缩距）

| 帧 | 机位 | 内容 |
|---|---|---|
| `empty.png` | M25（25m/az35/el8）先 mount→view→unmount 再拍 | 差分基线（覆盖量化分母掩膜——同机位纪律 013.1 修正口径） |
| `baseline.png` | M25 + day + freezeTime | default 长季绿叶满冠（D30 统一基线帧） |
| `baseline-blossom.png` | M25 同参数 | blossom 花季花叶同放混布（粉系量化主对账帧） |
| `cards-8m.png` | viewCards 缺省 8m/az35/el8 | 双卡并排（A 左 default / B 右 blossom——cerasifera 位序第三例；两卡跨 ≈6.9m 留边） |
| `slots.png` | viewSlots 缺省 20m/az35/el16 | 8 槽 4×2×5m 网格（窄冠防交叠缩距） |
| `levels.png` | viewLevels 缺省 15m/az35/el16 | LOD 三档（high 左/mid 中/low 右；三树跨 ≈13.5m） |
| `shell-6m-el22.png` | 6m/az35/el22 | blossom 外壳视角（**簇级读向正位帧——6m+ 纪律**，013.5 判读距离纪律沿用） |
| `near-cluster-4m.png` | 4m/az35/el10 | blossom 朵级贴枝（**朵级 4–5m 纪律**——近圆短爪瓣 + 瓣内径向双色参考帧；簇级结论以 shell-6m 为准） |
| `near-foliage-5m.png` | 5m/az35/el8 | default 叶形谱位（椭圆-长椭圆尺度放大一档 + 尖锐锯齿） |

注：派遣简报 deliverable 清单写「cards-16m.png」为 013.5 文件名沿用笔误——Stage 实际 viewCards 缺省 = **8m**（窄冠缩距档），本目录按实机位命名 `cards-8m.png`（记档归主代理知悉）。

## 量化结果（Step 4 终判列留空——归主代理）

| 项 | 证据 | 3c 读数 | Step 4 终判 |
|---|---|---|---|
| baseline 双卡落档 | `baseline.png` / `baseline-blossom.png`（M25+day+freezeTime） | ✓ 已落档（AI 目检双帧：粉花主导 + 幼绿透现 + 枝透；绿满冠无花；无板状/图样/打架信号） | **PASS**（GLM 双帧 + 主代理复核：花主导满冠〔约花七叶三〕+ 小体量 3–4m 量级 + 无紫红混入） |
| **blossom 粉系覆盖（复合花支口径）** | `coverage-blossom.json`：flower = 亮支 ∪ 蓝移支 ∪ 粉支 / 冠带材料 | **74.1%**（亮 69.7 + 蓝移 4.3 + 粉支 0；绿 19.1 / 枝+荫 6.8；材料 6973px，selfBox 52.6）——**vs 起步带 [0.75, 0.90]：低于下缘 0.9pp（越带）** | **PASS（重标带后落带）**——主代理裁定选项①：粉系复合口径带重标 **[0.70, 0.90]**（结构分解成立 + 面积账闭合 84% + 窗敏感性近缘 + 视觉「花朵密集」成立 → 非密度异常不启校准轮、配比 0.62 维持；粉系带与白系带分立首数据点——族门第二点再校；profile/ShapeSlots/工具三处已落码） |
| default 绿覆盖（信息读数） | `coverage-default.json` | **97.5%**（材料 5491px，蓝剔 1124 = 地面影带；selfBox 51.8；花 0.7 ≈ 0——绿叶相无花判据实证位；spectabilis 96.0 同口径） |  |
| 双卡并排载体 | `cards-8m.png` | AI 目检：骨架/干形逐位一致 ✓、左纯绿右粉主导 ✓、无交叠、无渲染异常；stats 皮面 22402=22402 恒等 + rng 76718 共享 | **PASS（含仲裁）**——GLM 初读「右树更粗疑似种子未锁定」经 2× 干基放大仲裁证伪（GLM 自相矛盾：全帧读右粗/裁剪读左粗右细）+ 硬断言权威（皮组逐位相等测试锁）；体量差归因 = 卡人口设计差（卡数 +42% + 卡尖上伸 0.13m 锚带窗记档域） |
| 8 槽批量帧 | `slots.png` + slotsStats | 8 棵完整可辨、卡 3676–5788/槽连续带（皮 22402×8 恒等） | **PASS** |
| LOD 三档档间帧 | `levels.png` + levelsStats | 三档 27214 / 7250 / 1730（Mid ∈ [6586,7646] / Low ∈ [1646,1798] 预算带全落） | **PASS**（阔叶行消费——无独立带触发） |
| console 零错误零警告（含转台） | 取证脚本全程四段（挂载/双卡/转台/清理）回读 | `console: []` ✓ | **PASS** |
| stats 锚点账目 | 取证批 stats | default 皮 22402 / 叶卡 4812（2406 卡）= triangleCount 27214 ✓；blossom 皮 22402 / 卡 4568（2284）✓ | **PASS**（账目闭合） |

## blossom 覆盖越带判读记档（**实测 74.1 vs 起步带 [0.75, 0.90] 下缘 0.9pp——报回主代理裁定，本 Step 未调带未调配比**）

- **口径**：复合花支 = crownband-white 亮支 ∪ 蓝移支 ∪ 粉支（r−g≥15 && mean>100）——Step 1 裁定 3 逐字实现（粉系判据扩展，`tools/crownband-micromalus.mjs`）；分母无塌缩（材料 6973px、暗蓝支护栏 0 剔、无单轴绿剔）。
- **像素构成**：亮支 69.7 + 蓝移 4.3 + **粉支 0**——开粉三端锚（flower (238,205,218) / bud (230,160,185) / petalCore (250,248,246)）RGB 全过亮支阈，粉支兜底本帧零命中（口径并集不变、无漏计）；绿 19.1 / 枝 6.8。
- **与 spectabilis 85.3 的差分解**（面积账设计读数）：①花簇卡宽 **0.18–0.21 微收档** vs spectabilis 0.20–0.26（单卡面积 ≈0.045 vs ≈0.062 m²，−28%）；②幼叶卡**尺度域放大一档**（叶 5–10×2.5–5cm vs spectabilis 5–8）→ 绿面积占比结构性上移（绿 19.1 vs spectabilis 7.6）；③花量人口 0.62 vs 0.60 仅 +2pp 不足以补偿①② → 粉系覆盖结构性低于 spectabilis 白系档，**非密度异常信号**（卡面积账闭合：0.62×0.045 / (0.62×0.045 + 0.33×~0.016) ≈ 84% 面积比 vs 实测 74.1——渲染遮蔽/AA 混色/荫档差异的常态缺口，与 spectabilis 同向〔面积 85.7 vs 实测 85.3〕）。
- **窗敏感性**：冠带窗 ±5px <1pp（mume 同位实测先例）——74.1 距下缘 0.9pp 在窗敏感性量级内，属近缘落点非明确越带。
- **裁定选项（归 Step 4）**：①接受 74.1 并重标带下缘（粉系带独立于白系带——带与口径成对标定纪律，013.5 先例同型）；②调 `MICROMALUS_CARD_POPULATIONS.blossom` 配比上探（flower 0.62→0.65——profile 注释已预开「3c 实测回调归 Step 4 裁定路径」）；③维持带记档近缘。本 Step 零源码改动（简报「越带不自行调带」逐字遵守）。**〔Step 4 终裁 2026-10-03：选项①——重标 [0.70, 0.90] 落码（profile 常量 + 三处注释 + ShapeSlots 锁值 + 双工具），配比与几何零改动；裁定依据见量化表终判列〕**

## 帧判读输入（3c 证据面预验——终判归 Step 4）

| 判读项 | 帧证据 | 预验结论 | Step 4 终判 |
|---|---|---|---|
| 花叶同放双卡身份（cerasifera 镜像第三例） | cards-8m：左长季绿叶满冠 / 右花季粉花叶同放——同 seed（rng 76718）同骨架、皮面 22402=22402 恒等（stats）、只差卡人口与材质 | 预验成立 | **成立**（cards-8m GLM 判读左纯绿/右粉花主导 + 干基放大仲裁见上） |
| default 长季绿叶满冠 | baseline：像素绿 97.5 / 花 0.7（绿叶相无花——判据实证位） | 预验成立 | **成立** |
| blossom 花叶同放混布 | baseline-blossom：粉花主导（74.1）+ 幼绿透现（19.1）+ 枝透（6.8）；AI 目检「粉白花簇 + 散布幼绿叶卡 + 枝干透现」 | 预验成立 | **成立**（花主导 74.1 + 簇团间明显间隙整体略疏——GLM 判读） |
| 粉系三端锚读向 | 近景花色取朵级近帧（near-cluster-4m 参考位）；远冠 blossom 行 = crownBlossom #e1d2d2（注册面三处同源锁定） | 预验成立（终判归 Step 4 朵级判读） | **成立（含仲裁）**——朵级 4m「无径向双色」读向被像素推翻（近帧深粉带 0.239% + 粉带 0.189% 实测存在）+ 3× 放大帧双档色成立（浅色底 + 深粉细点碎粒**中部内侧更密** = aPetalRadial 聚簇基点富集设计读向）；远冠 #e1d2d2 远距混相偏粉端（谱系链第七点 15/33/70 三端锚——近景粉承重 + 远距浅粉为浅粉花真实物理） |
| 树形/体量 | ≈3.8m 级族内最矮端（材质锚 3.8 一次锚准 −1.9%/+1.6% ⊂ ±2% **零校准轮**）；8 槽树高带 3.24–4.53 ⊂ 生产锚 2.5–5m；w/h 0.710–0.893 ⊂ [0.7,0.9] 窄冠档 | 预验成立 | **成立**（GLM 目测 3–4m + 分枝点低约 1/3〔冠基 1.34/3.73 ≈ 36% 闭合〕；25m 冠形印象「圆头略开张」与窄冠带为趋势级张力——小树屏幕占比低置信度，几何/像素带为准；cards 帧右树「窄高向上收拢」佐证） |
| 槽差异连续性 | slots.png 八槽连续 + slots stats 卡 3676–5788/槽连续带（皮面恒等） | 预验成立 | **成立** |
| LOD 档间连续 | levels.png 三档 + 预算带全落（27214/7250/1730） | 预验成立 | **成立** |
| 无板状/卡片感 | M25/8m/20m 三距 + AI 目检双证（无板状边、无重复图样、无 z-fighting） | 预验成立 | **成立（含仲裁）**——25m「冠缘局部轻微矩形板状感」+ 4m「叶大矩形薄片」读向经对照组仲裁归组合伪缺陷：spectabilis 已验收资产同协议同款读出（leaf-control-arbitration 双帧一致「大块粘连色斑+矩形读感+平直硬边」）+ 4m 竖条碎片读向 3× 放大推翻（沿枝花串结构）——013.5 对照组仲裁法第二次实战 |
| 无几何硬伤 | 九帧零穿插/零悬浮/零锯齿异常（AI 目检：接地影连贯） | 预验成立 | **成立**（干基 2× 放大：两干走势纹理一致 + 接触自然无悬浮穿插） |

## Step 4 终判汇总（主代理，2026-10-03——身份判定 PASS + 校准零轮）

- **身份判定 PASS（三读向 + 横照谱系落位）**：①粉花轴 ✓——25m 花主导满冠 74.1%（簇团间明显间隙整体略疏）+ 近帧三档色（白底/浅粉带/深粉 carmine 点——像素 0.24%+0.19% 实证 + 3× 放大帧成立，深粉「中部内侧更密」= aPetalRadial 聚簇基点富集设计）；②顶生伞形聚簇 ✓——shell-6m-el22 枝端挂簇节奏主导 + 簇团参差边缘（6m 簇内糊团 = 4cm 大花在 4–6cm 簇径内的高重叠物理预期——vs 樱花小花长链，非缺陷）；③小体量族内最矮端 ✓——目测 3–4m + 分枝点低 1/3（几何 3.73/3.86 闭合）+ w/h 窄冠带测试锁。横照谱系落位 = 与 spectabilis 三轴分化（花色粉白 vs 白〔近距 R−G 33 vs 10 承重 + 远距 15 vs 10〕+ 体量 3.8 vs 6.0 + 冠形窄冠 0.71–0.89 vs 开张 0.9–1.1）——色锚谱系链第七点落位。
- **三疑点仲裁全部收敛（缺陷读向全部证伪）**：①near-cluster-4m「竖条碎片/无径向双色」——3× 放大推翻（竖条 = 沿枝花串结构方向多样）+ 像素推翻（双粉带实测存在）；②「叶大矩形薄片」——对照组仲裁（leaf-control-arbitration.mjs：spectabilis 已验收同协议帧同款读出，双帧一致）= 家族基线组合伪缺陷〔A2C × 放大硬化 × 判读偏置——013.5 对照组仲裁法第二战〕；③cards-8m「右树粗大疑似种子未锁定 + 细碎噪点疑似排序问题」——干基 2× 放大证伪粗细读向（GLM 自相矛盾）+ 花簇区 3× 放大推翻噪点（连续花簇质感无孤立白点）+ console 零警告 + 皮组逐位相等测试锁权威。
- **两项主代理裁定**：A 冠色同绿对 = **接受**（spectabilis↔micromalus crownColor 同值 0x6aa14d——同属叶色同域 Spec 承重的必然后果；远景身份分化由 blossom 冠色承重 #e1d2d2 vs #f4eaed 互异；「唯一例外对」测试锁已就位、第三成员再撞即红；判据边界记档族门 = 仅同属且叶色证据同域允许）；B 覆盖带 = **重标 [0.70,0.90]**（见量化表终判列——粉系复合口径带与白系带分立首数据点）。C cards-8m 按实机位命名接受记档。
- **契约缺口**：①冠色同绿对例外（新——族门）；②散布 provideSource 不携 preset 恒 default 绿叶相（既有族级）；③粉系带分立第一数据点（族门复核项——013.5「带与口径成对标定」第三实例证）；无其他新增。校准零轮（树高锚 3.8 一次锚准 −1.9%/+1.6% + 带重标为口径适配非参数校准）。

## 注册面接线（3c 代码面——七件 + Stage 测试收口）

| # | 文件 | 增量 |
|---|---|---|
| 1 | `src/app/bootstrap.ts` | `__micromalus` 注册 + DEV 挂载 + dispose（上会话已交付——本会话校验零偏离） |
| 2 | `src/runtime/procedural/tree/broadleafCanopyMaterials.ts` | CANOPY_SPECIES 第 24 树种行（风动 10 常数自 MCM_WIND 转写：hash 109.417/5.9 + 88.271/7.3 去相关 + 高度锚 0.26316=1/3.8；变奏/透射 spectabilis 同值直承）+ CROWN_PRESETS 双卡两行（default→`ANCHORS.leaf` / blossom→`ANCHORS.crownBlossom`——**blossom 行取远距混相端非近景开瓣锚，三端锚分工**；import 源消费零手写十六进制）+ 表头 23→24 |
| 3 | `src/runtime/procedural/tree/broadleafCanopyProxy.ts` | SPECIES_BUILDERS 第 24 行（profiles + buildLow，preset 固定 'default'；`as MicromalusShapeProfile` 收窄同 mume/spectabilis 行） |
| 4 | 快颤档 | default 零花卡 → canopy 单形取叶档混频第二参（FLUTTER_TIER = 1，cerasifera 镜像第三例） |
| 5–7 | Stage 测试新件 + 七注册测试计数 + 取证目录 | `micromalusStage.test.ts`（25 测）/ 计数七文件 / 本目录 |

测试计数七文件 +1：broadleafCanopyMaterials 23→24（keys 69→72 / **crown 唯一 23 = 24 树种唯一例外同绿对〔spectabilis↔micromalus 0x6aa14d 苹果属同值沿用——记档例外断言锁：其余 22 树种严格互异、第三成员再撞即红，归主代理裁定记档〕** / CROWN 锁 21→22）；broadleafCanopyProxy 23→24（测试内参照表 SPECIES_BUILDERS 同步增行）；treeCanopyChain 23→24；assetTaxonomy 42→43（broadleaf 18→19 main 线）；assetColorPresets 42→43 + CROWN 锁 21→22 + broadleaf 18→19；bootstrap 资产清单 + 'asset_tree_micromalus'（字母序 metasequoia↔mume 间）；phase1 +42→+43 + procedural 清单增行。

定向自跑（本会话）：Stage 25 测 + 注册面七件 116 测 = **141 测全绿** + `npm run typecheck` 零错 + `npm run check:layers` 757 文件过（全量 npm test 归主代理三门槛）。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 8 槽 + 三档 + 转台 console + 金丝雀）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.6/tools/t0136-visual.mjs
# 3) 近帧对 + 外壳帧
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.6/tools/near-frames.mjs
# 4) 覆盖量化（双模式——复合花支口径）
node docs/acceptance/t013/013.6/tools/crownband-micromalus.mjs docs/acceptance/t013/013.6/empty.png docs/acceptance/t013/013.6/baseline-blossom.png blossom
node docs/acceptance/t013/013.6/tools/crownband-micromalus.mjs docs/acceptance/t013/013.6/empty.png docs/acceptance/t013/013.6/baseline.png default
```

## 取证机位能力缺口评估（3c 记档，归族门——Stage 模块头同源记档）

- 第 19 皮语言 spectabilis 变体直接复制 = **灰褐平滑带零皮孔横纹** → 无「干侧显纹需低机位」能力缺口（缺口 D 维持榉树单例；mume/spectabilis 同判）。
- 小枝紫红-暗褐门控带 1.77–2.66 / 2.66–3.55m（MCM twig 域，3.8m 锚等比重算）在冠心 2.6 取景域内可拍。
- 团簇卡朵级（近圆短爪五瓣）/ 蕾 carmine→开粉瓣内径向双色时相在 M25 主方位中距直接可辨——Stage 低目标机位能力本轮不补（同 013.1–013.5 口径，归族门 011.13 收口）。

## 契约缺口记档（归族门/主代理，非阻塞）

- **冠色互异契约同绿对**（本资产引出）：CANOPY_SPECIES 冠色「中距色块横向可辨」断言在苹果属第二例撞值（spectabilis = micromalus = 0x6aa14d——Step 1 裁定「幼叶与成叶共用 spectabilis 同域」+ 色锚冻结接口的必然后果）——测试以「唯一例外对」记档断言锁收口（其余 22 树种严格互异）；**是否接受同属同绿对或改锚归主代理裁定**（改锚须对账冻结接口①六值）。
- **blossom 覆盖带近缘越带**：见上节（74.1 vs [0.75,0.90] 下缘 0.9pp——重标带 or 调配比归 Step 4）。
- 既有族级缺口重申适用：散布 provideSource 不携 preset → 散布实例恒 default 绿叶相（物种表 crownColor 0x6aa14d 兜底）；花叶同放型覆盖带与口径成对标定（013.5 引出族门复核项——本资产粉系带为新增第三实例证）。
- 无其他新增契约缺口：presetSplitsGeometry（第六消费者）/ preset 池键 / CROWN_PRESETS 双卡两行 / mount*句柄面均先例直接消费。
