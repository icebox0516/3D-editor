# T028.2 岗亭（guard_booth）视觉验收取证 —— 建筑件域第二例 · 第二例起增量验收深度（D37 六步第 6 步 + D46 限定）

> 验收深度 = architecture Workflow §5 第二例起（三必做〔spine §4——身份判定含与廊架/遮阳伞近缘差分 + 统一基线帧 + 契约缺口记档〕+ Workflow Step 3 验收点适用项〔色卡链横向 + 尺度横照含值守人锚 + 冒烟〕+ 契约转正位/族级基建消费位必答 + 域界定档三线核对）。Spec @1.0（`docs/research/guard-booth-reference.md`，独立复核员终审 PASS 零修正）。取证 = Step 3b 会话（2026-11-06）；Step 2 材质验证记档见 `_step2/README.md`（零新键三裁定 + 真实编译 console 零错零警）。
>
> **环境**：Vite dev **5173**（v8.2.2）∥ chrome-for-testing **151.0.7922.34**（CDP **9359** 直驱，`tools/cdp.mjs`；`--disable-gpu-vsync --disable-frame-rate-limit`，HUD FPS 1500–3600 为 vsync-off 健康指示非验收值）；1920×1080 **DPR=1**；day 预设固定灯光；freezeTime(25)。**金丝雀过**：canvas 拓扑 1292×932（主视口）/ 88×88（轴指示）/ 200×140（小地图）——主 canvas 非小地图错绑（`batch1-identity.result.json` canary）。机位协议沿 028.1/_step2 实证：place → view(az/el) → freezeTime(25) → Home（落距者）；近景 wheel 缩放补偿。判读通道 = VLM 亲判（导航）+ 本地像素量化（裁定，spine §4）。

## 一、判读表（三必做 + 第二例适用项）

| # | 项 | 判定 | 证据（帧 + 判读路径） |
|---|---|---|---|
| 1 | **三必做①身份判定** | **PASS** | Spec §1 识别四要件全证（VLM 亲判 7 帧 + 像素仲裁）：**全围护封闭箱体**（`identity-az245-backlit.png` 背光剪影「上下实、中间玻带透光」≠ 廊架整顶条状漏光 + `identity-az215-shadow.png` 地影**整块连续实影**——影带内部 0 亮段〔`pixel-quantify` 影行扫描〕对照廊架 8–12 暗带可数）；**门窗齐备**（`identity-az0-door.png` 中央通高玻璃门 + 门梃 + 门面窄条延续下实上玻 + 门顶与窗带顶齐平）；**下实上玻围护带**（`identity-az90b-default.png` 长面正视：墙裙/玻璃带/上楣三段 + 窗台压条骑缝分界线 + **1 棂 2 格**〔像素仲裁：玻璃带亮段 2×86px 对称 + 中轴极小值 @952 = 亭体中心 954±3px——VLM「3 格」判为角部斜透视暗带误读，`pixel-quantify4.result.json`〕）；**出挑檐顶**（`identity-zenith.png` 俯视盖板四周出挑 10–15% 边长〔设计 0.20/2.40 = 8.3% 量级吻合〕+ 两步线脚压顶）。近缘差分：≠ 廊架（`diff-vs-pergola.png` 三线分立：点式封闭箱体 vs 线式通透格架——VLM 判「体量形制/围护语言/材质主调」逐线可辨 + 同域共性〔角柱框架+出挑檐顶〕可读）；≠ 遮阳伞（`diff-vs-parasol.png` 两域判据同场：封闭围护+门窗+值守 vs 单面开放遮阳）；≠ 亭（Spec §1 判据 1——开敞柱列无围护，本库亭未建，按 Spec 记档）。中距不退化为「通用箱体」 |
| 2 | **三必做②统一基线帧** | **PASS** | `baseline.png`（az35/el12/d7 + freezeTime(25)，与 `_step2/frames/booth-default-mid.png` 同参数）。**跨会话逐位可复现实证**：lum 199.8/199.8 + silverPct 3.44%/3.44% + 银白族均色 [203,211,222]/[203,211,222] **三统计逐位相等**（`pixel-quantify.result.json` baselineCrossSession）＝确定性构建 + 风相位冻结跨会话成立（028.1 同型证据复现） |
| 3 | **三必做③问题与契约缺口** | **PASS（1 项缺口记档——Phase H 族级基建未就位，非本资产缺陷）** | 契约对账全表精算（§二）；缺口与裁定位记档（§四）：①**GAP-H：architectureFamilyHarness 未交付**（`tests/support/` 仅有 procedural-tree/procedural-vehicle 两族 harness；`asset_guard_booth.test.ts:9` 自记「未就位〔Phase H 归主代理〕」——D49 #2 前置门未解除，归主代理 Phase H 承接）；②契约转正/文件名归并裁定留待收口（§四必答位）。无几何/材质 S 级问题 |
| 4 | **尺度横照含值守人锚**（待裁决位 6 / workflow Step 3） | **PASS** | **亭内可立**（`duty-inside-az35.png` VLM：人上半身经半透玻璃可见 + 头顶落窗带 [0.95,2.0] + 下身墙裙遮挡 + 零透明排序错误；像素决定性 = `duty-inside-az90b.png` vs `identity-az90b-default.png` 差分掩码 846px、**74.2% 质量落亭体 bbox 内**、质心 [955,500]=亭体中心、均色 [109,131,153] 藏青族——「有人值守」语义像素承证）；**门可入**（`duty-door-az12.png`：门顶 2.0 过人头顶 1.68 约 1/5 余量 + 门宽 0.85 单人从容可入 + 贴地站位零穿模）；**人锚比例**（`duty-beside-az35.png`：亭:人 = 1.67× 落 P3 照片锚带 1.6–1.8× + 头顶在窗带内 + 窗台 0.95 ≈ 腰—胸位 + 光影同向）。**与树比例**（`scale-with-tree.png` 树 ≈2× 亭高、幼中龄档可信 + 光影一致）；**与设施并置**（`diff-vs-parasol.png` 伞顶 2.43 与亭 2.8 同档协调）。仲裁帧：`duty-two-people.png`（一立一行 + 值守/通行双语义）、`duty-inside-az90.png` |
| 5 | **色卡链横向**（同件多卡逐卡可辨 + 双段卡值） | **PASS** | `cards-pair-az90.png` VLM：左银白/右警务「上白下蓝」双段**逐卡可辨** + 几何同构。**本地像素量化**（`pixel-quantify3/4.result.json`，批 4b 相邻帧差分定位 bbox [794,260]–[1114,592]）：裙板带 default [168,194,220] → police [91,117,156]（**银白→警察蓝，b−r 由 +52 → +65 且大幅变暗**——swatch #c9ced4→#2b4a75 同向）；上楣带 [168,196,222] → [188,217,240]（**警务白更亮 +20/+21/+18 近中性**——#e8eaec vs #c9ced4 同向）；**板变框玻不变**（D44 #1 建筑件第二例）：角柱列带跨卡平均差 7.2/6.9（含面板边界抗锯齿），**玻璃带中央行跨卡差 = 0（逐位）**——框/玻跨卡恒定像素承证。单卡帧 `card-default.png`/`card-police.png` |
| 6 | **冒烟（放置链真实消费 + 色点 UI 换卡放置一轮）** | **PASS** | `batch3-ui-smoke.result.json`：① DOM 断言——岗亭卡渲染（building 分栏 + 名称「岗亭」+ 2 色点 swatch `rgb(201,206,212)`/`rgb(43,74,117)` 与 meta.presets **逐位一致**）；② 点警务蓝白色点 → `--on` 激活 + localStorage `{"asset_guard_booth":"police"}` 持久化；③ 激活卡 → canvas 点击放置 ×2（真实命令管线）→ **tri 1502 = 14 + 2×744 两亭落地精算** + dc 23 = 3+5×2×2 两桶 + HUD `OBJECTS 2 / TRIANGLES 1.5k` 一致（triAfterA 1130 = 758+372 为放置后 ghost 预览跟随指针的主 pass 份额，Escape 后消失——预期内）；④ `ui-place-two-cards.png` VLM：左=警务蓝白/右=门卫银白、几何同构、UI 面板无错位——**像素复核 L/R**（蓝族像素左 1213 vs 右 214）与放置顺序（A 警务@x900 → 屏左）一致（`pixel-quantify.result.json` uiLR）；⑤ console 零 |
| 7 | **console 零错误零警告（含转台）** | **PASS** | 本会话五批收集器全空：批 1（含转台 az 0/60/120/180/240/300 ×6 向两卡并置）+ 批 2 + 批 3 + 批 4 + 批 4b = **0 条目**（各 result JSON console 字段）；_step2 会话另有转台 6 向双卡两轮零错零警（其 README） |
| 8 | **就位语义**（建筑件接地承重面） | **PASS** | 底架贴地 minY=0 构造值 + 全部机位 VLM/像素判读零悬浮（基线/侧位/门面/近景/人锚帧一致）；`identity-zenith.png` 底座边线干净 |
| 9 | **域界定档三线核对**（待裁决位 4——不重裁仅对照） | **PASS（三线全成立，与候选文档 §4 已裁一致）** | 见 §三 |
| 10 | **树健康快检（本会话实测）** | **通过** | `npm run check:layers` = OK 1048 文件全过；`npm run typecheck` = tsc --noEmit 零输出（零错）。`npm test` 未在本会话运行（归收口轮四门槛，非本验收职责——如实记档） |

## 二、契约对账全表（tri/dc 精算）

环境基线（空场景）：dc 3 / tri 14 / geo 14 / prog 5（`batch1-identity.result.json` emptyBaseline）。
stats() = 「上一完整帧」语义——批 1 contract 探针未等渲染帧读到旧帧（triDelta 0 假象），批 1b 以帧等待重测为准（工具与假象记档：`batch1b-contract.mjs` 头注）。

| 场景 | 实测 | 精算 | 判定 |
|---|---|---|---|
| 单亭 default（place 1） | dc **13** / tri **758** / prog 10 | dc = 3 + **5 groups × 2 pass**（主+影）；tri = 14 + 2×**372**（meta.triangleCount 声明 ✓ ×双面）；prog 5→10（三谱系键直复用 + 玻璃 plain + 影变体） | ✓ |
| 单亭 police | tri 758（与 default 逐位相等） | 跨卡几何同构（presetSplitsGeometry 不声明自动生效） | ✓ |
| 两卡同槽（presets 轮转 place 2） | dc **23** / tri **1502** | dc = 3 + 5×2桶×2pass；tri = 14 + 4×372 | ✓ |
| 六亭同槽（place 6, s12） | dc **13** / tri **4478** | **dc 与单亭逐位相同 = 同槽合 1 桶 dc 不增**；tri = 14 + 12×372 | ✓ |
| 混景（亭+行人+香樟 s3） | tri **77166** | 14 + 2×(372+976+**37228**)——camphor seed3 槽实测 37228（`batch1c-mixed-probe.result.json` 分解逐位命中；028.1 的 33580 为其当时 seed 布局槽值，非本批口径） | ✓ |
| UI 放置两亭（换卡 ×2） | tri 1502 / dc 23 | 同两卡同槽（真实命令管线与 DEV 句柄同池） | ✓ |
| clear 后 | tri 14 / dc 3 / obj 0 | 回环境基线 | ✓ |

帧内 HUD 旁证：758（基线）/ 2.3k（=14+2×(372+756) 廊架并置帧）/ 2.7k（=14+2×(372+976) 门前人帧）/ 1.5k（UI 帧）/ 68.2k（树并置帧）——与 CDP stats 逐帧一致。

## 三、域界定档三线判据核对（待裁决位 4——首例定档锚的对照记档）

**判定：岗亭 = architecture 域 ✓（与候选文档 §4 已裁「岗亭归 T028」一致，零冲突）**

| 判据 | 岗亭实证（本会话取证） | 028.1 廊架定档锚对照 |
|---|---|---|
| ① 体量档（人可入值守/其下空间语义） | **成立**——门 0.85×2.0 可入（`duty-door-az12.png` VLM 过人头顶余量 1/5）+ 内空净高 2.30 ≥ 2.1 站姿下限（亭内可立 `duty-inside-az35/az90b` 双证） | 廊架 = 人从其下通过（净高 2.5）；岗亭 = 人可入驻留——体量档两型同域 |
| ② 构件复杂度（多构件组合 + 关系约束） | **成立**——角柱/围护板/窗棂/门/檐顶 31 部件五段合并 + 净高/窗台-门顶齐平/窗棂分格/檐口出挑/高度链关系域承重（`asset_guard_booth.test.ts` 构件关系域断言 9 it） | 廊架 43 部件四域关系约束——同构 |
| ③ 家族契约层需求 | **成立**——ArchitectureShapeProfile 第二消费者（Frame 全四字段 + Column 双字段 + 围护四组 13 新增字段；消费点 = `GUARD_BOOTH_PROFILE` 常量与 build，`pergolaShapeProfile.ts:44-67` 对账记档） | 首例 23 字段草案；本例按组交集消费 |

## 四、契约转正位/族级基建消费位必答（任务书待裁决位 1/2——证据面留痕，裁定归主代理收口）

- **族级基建消费位（D49 #2）**：**GAP-H——architectureFamilyHarness 未就位**。实测：`tests/support/` 仅 procedural-tree/procedural-vehicle 两族 harness，全库 grep `architectureFamilyHarness` 仅命中 `asset_guard_booth.test.ts:9` 的「未就位〔Phase H 归主代理〕」自记。任务书 Phase H 定位为「Step 1 前交付」——实际未交付，028.2 以资产侧自有断言（9 it：构件关系域/视域对位/高度链/几何计数/确定性/色卡消费/taxonomy 契约）兜底，未复制 028.1 族级断言（D46 纪律遵守）。**前置门未解除，第三例起轻轨前提不成立**——归主代理 Phase H 承接（非本资产缺陷，不进 geometryIssues/materialIssues）。
- **契约转正位（D37 六步第 6 步）**：消费对账证据齐备——岗亭消费 Frame 全四字段（bays=1 单跨退化 + columnSpacing/frameDepth/clearHeight——clearHeight 语义位移「通行净高→内空净高」已记档 `pergolaShapeProfile.ts:51-53`）+ Column 双字段（100×100 方管主档）+ **新增围护四组 13 字段**（Enclosure/Glazing/Door/Roofline——第二消费者真实消费触发创建，全【家族共性候选】）；廊架特有四组（檩/格栅/坐凳/连接件）不消费（亭/连廊第三消费者待证）。**转正定稿（候选→共性/工程设定分化）、合并形定稿（组库制）与文件名归并（pergolaShapeProfile → 家族名 or 维持）归主代理收口裁定**——本验收证据面：第二消费者消费关系 grep 可证、零字段结构冲突、首例资产零改动。
- **taxonomy（待裁决位 5）**：architecture/structure 第二消费者（值域零新增）——`assetTaxonomy.test.ts:77` 锁表已更新，本会话 building 分栏 UI 实测承接 ✓。

## 五、观察位（非阻塞，记档分流）

- **O-1 围护板面近景偏纯平色**：`identity-near-az55.png` VLM「轻微褪色渐变读向，无明显橘皮颗粒纹理」——paint-matte-fade 橘皮颗粒（70×40）在 3.4m 消费距小面积板上低于可读阈。Step 2 已裁定直复用（零新键纪律 + 幅度域校准需一轮实测证据〔027.5/028.1 纪律〕）——不触发校准轮（中距主调正确、无结构性失真信号）。候选去向：建筑件域观察组（族门横向并置时复核）。
- **O-2 银白卡高亮天空下略过曝发白**：`scale-with-tree.png` VLM 附注。default 卡 #c9ced4 本身为高明度银白（Spec §5 Verified 卡值），逆光/亮天背景下读向偏白为卡值属性非材质缺陷；警务卡对比度良好。记档不修。
- **O-3 VLM 窗棂误读（3 格 vs 几何 2 格）**：az90 正视 VLM 两帧读「3 格」——像素剖面证明为角柱邻接斜透视暗带（亭内侧壁经半透玻璃的斜视线）误读为棂（`pixel-quantify4.result.json`：中轴极小值唯一 @952=中心 ±3px + 亮段 2×86px 对称）。spine §4「视觉模型输出仅作导航、结论以本地像素量化为准」的又一实例——记档供后续验收判读参考。
- **O-4 跨批次 Home 落距漂移**：批 1 与批 4 同 rig（az90/el10/d8）取景不一致（地平线 y357 vs y288，`batch4-diff-probe` 诊断记录）——同批次相邻帧无此现象（批 4b 三帧 lum 167.8/165.6/167.6 一致 + 批 1 基线跨会话与 _step2 逐位一致）。驱动面（focusAll 落距）时序属性，非资产缺陷；**差分仲裁帧必须同批次相邻拍摄**——取证方法记档（028.3+ 沿用）。
- **O-5 VLM 通道对个别帧 400**：`ui-place-two-cards-framed.png`/`identity-az215-shadow.png` 分析通道 2×400（图片解析错误，通道侧）——前者以同批未取景帧 + 像素 L/R 复核替代，后者以本地像素影行扫描裁定（影带内部 0 亮段 = 整块实影）。像素为准，结论无损。

## 六、产物清单

- `frames/` 27 帧：baseline、身份 ×8（az35-mid/az90-long/az90b-default/az90b-police/az0-door/az245-backlit/az215-shadow/zenith/near-az55）、色卡 ×3（card-default/card-police/cards-pair）、尺度横照 ×8（亭内人 ×3/门前/亭侧/双人/树/伞）、近缘差分 ×2（廊架/伞）、UI ×3、过程帧 ×2（批 4 诊断——跨批次落距漂移证据）
- `tools/`：`cdp.mjs`（9359）、`batch1-identity.mjs`（三必做+色卡+转台）、`batch1b-contract.mjs`（契约对账帧等待版）、`batch1c-mixed-probe.mjs`（混景分解）、`batch2-scale.mjs`（值守人锚+差分）、`batch3-ui-smoke.mjs`（冒烟）、`batch4-diff-probe.mjs`/`batch4b-diff-probe.mjs`（差分定位）、`pixel-quantify.mjs`（v1：跨会话基线/UI L/R）、`pixel-quantify2/3/4.mjs`（迭代至差分定位终版）+ `_png.mjs`；result JSON ×11
- `_step2/`：Step 2 材质验证记档（前序会话）；`dev-server.log`、`tools/chrome.log`

## 七、判定

**整体 PASS**——三必做 + 第二例适用项（色卡链横向〔双段卡值 + 板变框玻不变像素承证〕/ 尺度横照含值守人锚〔亭内可立像素决定性 + 门可入 + 1.67× 人锚〕/ 冒烟）+ 域界定三线核对全过；契约对账全表精算命中（372 tri × [主+影] 线性 + 5 groups 合批 + 同槽合桶 dc 不增）；console 五批全零（含转台）；**几何零待修项、材质零待修项**；缺口 1 项（GAP-H 族级 harness 未交付——归主代理 Phase H，非资产缺陷）；观察位 5 条记档非阻塞。进程收尾：dev server 5173 / Chrome CDP 9359 / 临时 profile 已清理（复检见任务完成记录）。
