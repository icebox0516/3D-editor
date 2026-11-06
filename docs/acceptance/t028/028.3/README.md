# T028.3 配电柜·户外景观型（power_cabinet）视觉验收取证 —— 建筑件域第三例 · 第二例起增量验收深度（D37 六步第 6 步 + D46 限定）

> 验收深度 = architecture Workflow §5 第二例起（三必做〔spine §4——身份判定含与岗亭/设备小件/垃圾桶近缘差分 + 统一基线帧 + 契约缺口记档〕+ Workflow Step 3 验收点适用项〔色卡链横向 + 尺度横照 + 冒烟〕+ 域界对照横照必答 + 契约转正位/GAP-H 承接窗必答）。Spec @1.0（`docs/research/power-cabinet-reference.md`，独立复核员终审 PASS 附 3 项修正）。取证 = Step 3b 会话（2026-11-07）；Step 2 材质验证记档见 `_step2/README.md`（零新键三直复用 + 真实编译 console 零错零警——**本轮不重跑**，D31 不重跑单资产已完成项）。
>
> **环境**：Vite dev **5173**（v8.2.2）∥ chrome-for-testing **151.0.7922.34**（CDP **9361** 直驱，`tools/cdp.mjs`；`--disable-gpu-vsync --disable-frame-rate-limit`）∥ 1920×1080 **DPR=1** ∥ day 预设固定灯光 ∥ freezeTime(25)。**金丝雀过**：canvas 拓扑 1292×932（主视口）/ 88×88（轴指示）/ 200×140（小地图）——主 canvas ≈ 主视口级（`batch1-identity.result.json` canary，028.1/028.2/_step2 同构）。机位协议沿 028.1/028.2 实证：place → view(az/el) → freezeTime(25) → Home（落距者）；近景 wheel 缩放补偿。判读通道 = VLM 亲判（导航——analyze_image，个别帧 400 见 O-6）+ 本地像素量化（裁定，spine §4）。

## 一、判读表（三必做 + 第二例适用项 + 必答位）

| # | 项 | 判定 | 证据（帧 + 判读路径） |
|---|---|---|---|
| 1 | **三必做①身份判定** | **PASS** | Spec §1 识别四要件全证（VLM 亲判 10 帧 + 像素仲裁）：**全封闭金属箱体 + 混凝土基座出露**（`baseline.png` 三段结构〔基座/柜体/檐板〕可辨 + `identity-az215-shadow.png` 背光三段剪影「出挑顶板—竖直主体—加宽底座」+ 基座贴地零悬浮全帧一致）；**整面门扇 + 竖把手锁芯**（`identity-az90-door.png` 整面单门无横向分隔 + 竖门缝右侧〔铰链左 [P1]〕+ 竖把手右缘腰部带 + 锁芯块）；**百叶散热带**（`baseline.png` 中下段 7–8 条横向叶片 VLM 可辨〔几何 8 条测试锁〕+ `identity-az35-mid.png` d9 中下段深色横带明度对比可辨）；**警示标识组合**（az90-door 黄底黑边三角 + 白牌位门面 55–65% 高带、组合宽 ≈1/4–1/5 门宽〔几何 27.3% ∈ 25–30% 锚带〕；d9 并置帧可辨对比明显）。**中距不退化**：d6/d9 下竖长轮廓/基座出露/檐板横线/百叶明暗带全可辨（`identity-az35-mid.png`）；门缝 d9 弱化 + 孤立看轻度垃圾箱歧义 → **疑点触发差分收敛**（`diff-vs-trashbin-d9.png` VLM：「单独看会被读作配电柜（电气箱/控制柜），不会被误读为垃圾桶」——方柱 vs 圆柱/散热条带/檐板基座/警示黄四线承证）。**近缘差分**：≠ 岗亭（`diff-vs-guard-booth.png`/`-az90.png`：封闭无窗设备壳体 vs 下实上玻值守建筑可明确区分 + 域内共性〔基座接地+檐板出挑+浅色方正〕可读）；≠ T025 批 C 设备小件（见 #9 域界对照）；≠ 垃圾箱（上述差分帧） |
| 2 | **三必做②统一基线帧** | **PASS** | `baseline.png`（az35/el12/d5 + freezeTime(25)——与 `_step2/frames/cabinet-default-mid.png` 同参数，028.1/028.2「baseline = Step 2 中距帧同参数」同型先例）。**跨会话逐位可复现实证（比 028.2 三统计相等更强）**：lum/greyPct/greyMean 三统计逐位相等 **+ 视口区 1,108,734 像素逐位零差**（`pixel-quantify.result.json` baselineCrossSession：批内复拍 retakePixDiff 0 + 跨会话 step2PixDiff 0——连抗锯齿级一致）＝ 确定性构建 + 风相位冻结跨会话成立 |
| 3 | **三必做③问题与契约缺口** | **PASS（1 项缺口记档——GAP-H 裁定留痕未回填，非资产缺陷）** | 契约对账全表精算（§二）全命中；缺口与必答位记档（§四）：①**GAP-H：architectureFamilyHarness 未交付 + 承接窗裁定留痕未回填任务书**（`tests/support/` 仍仅 procedural-tree/procedural-vehicle 两族 harness；`asset_power_cabinet.test.ts:9` 自记「GAP-H 裁定前维持资产侧自有断言〔三选一归主代理〕」——**事实执行路径 = 维持资产侧自有断言重轨**〔8 it 资产侧断言交付〕，但开工前主代理裁定三选一未在任务书留痕——Acceptance「GAP-H 承接窗裁定留痕必答」未闭合，归主代理收口）；②契约转正位证据齐备（§四）。无几何/材质 S 级问题（#10/#11） |
| 4 | **色卡链横向**（同件多卡逐卡可辨 + 双卡值） | **PASS** | `cards-pair-az90.png` VLM：左电气灰/右青绿**逐卡可辨**（色彩饱和、无串色）+ 公共构件跨柜恒定（百叶带/黄三角/白牌/基座同色同构）+ 几何同构 + 檐板随柜主色（檐板 ∈ 板面组 0 层——「板变色带」语义正确）。**本地像素量化**（`pixel-quantify.result.json` cardDiff，card-default vs card-teal-green 同批同机位相邻帧）：差分像素**全部落柜体 bbox [817,247]–[1105,761] 内、bbox 外零差**（DIFF-CONFINED-TO-CABINET-BBOX——基座/地面/天空/百叶带/警示件跨卡恒定像素承证）+ teal 帧青绿族均色 [127,171,126]（g−b=+45 绿相读向成立）——**「板变框不变」D44 #1 建筑件第三例像素承证**；跨卡几何逐位同构另由契约对账 tri 446=446（§二）承证；跨卡共享 program 运行时实证（programs 恒 10 全场景） |
| 5 | **尺度横照（人锚 + 树 + 园区）** | **PASS** | **人锚**（`scale-worker-front-az90.png` VLM：柜顶高出人物头顶**一个头至一个半头**〔≈0.22–0.33m ⊃ 设计值 1.96−1.68=0.28〕+ 人物头顶 ≈柜总高 75–80% + 比例协调无玩具/巨人感 + 零穿模悬浮；`scale-two-people.png` 定性同判「比例协调符合现实尺度」+ 双人姿态自然——像素精算掩码三版被 UI/地面污染未获决定性结果〔O-5 如实记档〕，比例由构造确定性〔scaleJitter 0 + 静态直构 + 人资产 1.68 恒定〕+ worker 帧判读承证）；**检修操作人机工程读向**（worker 帧：警示组合 ≈人物头/肩带 + 百叶带 ≈胸口至上腹 + 站姿视线落警示三角与百叶带之间 ≈「立姿俯视读表」谱位 + **把手腰部偏下、站立即可轻松触及**——检修门/表位读数高带 1.5–1.8 vs 眼高 1.45–1.57 对位语义可读，无通行/无入驻净空谱位分化承证）；**与树比例**（`scale-with-tree.png`：树 ≈柜 6–8 倍成年行道树体量可信 + 无「柜比树高」典型错误 + 光影同向 + HUD 67.8k 与 028.1 香樟槽值量级互恰） |
| 6 | **冒烟（放置链真实消费 + 色点 UI 换卡放置一轮）** | **PASS** | `batch3-ui-smoke.result.json`：① DOM 断言——配电柜卡渲染（building 分栏 + 名称「配电柜」+ 2 色点 swatch `rgb(197,199,196)`/`rgb(45,190,165)` 与 meta.presets **逐位一致**〔#c5c7c4=RAL 7035 精确 / #2dbea5〕）；② 点青绿色点 → localStorage `{"asset_power_cabinet":"teal-green"}` 持久化；③ 激活卡 → canvas 点击放置 ×2（真实命令管线）→ **tri 878 = 14 + 4×216 两柜落地精算** + dc 27 = 3+6×2桶×2 + 换卡 dots[0]→default 流程完成；④ 像素 L/R 复核（`pixel-quantify3.result.json` uiLR：青绿族像素左 278 vs 右 20 = 14:1 **TEAL-ON-LEFT 与放置顺序 A teal-green@x900 屏左一致**；ui 帧 VLM 通道 400 以像素替代——028.2 O-5 先例）；⑤ console 0 |
| 7 | **console 零错误零警告（含转台）** | **PASS** | 本会话五批收集器全空：批 1（含转台 az 0/60/120/180/240/300 ×6 向两卡并置）+ 批 2 + 批 3 + 批 5 = **0 条目**（各 result JSON console 字段）；_step2 会话另有转台 6 向双卡零错零警（其 README——不重跑） |
| 8 | **就位语义**（建筑件接地承重面） | **PASS** | 基座贴地 minY=0 构造值 + 全部机位 VLM 判读零悬浮（基线/门面/侧向/俯视/背光/影/人锚/UI 帧一致）+ `identity-zenith.png` 基座俯视轮廓矩形干净；就位语义 = 基座贴地出露、柜体坐落基座（az90/baseline 基座—柜体衔接正常） |
| 9 | **域界对照横照必答**（待裁决位 4——三线判据可读性，不重裁仅对照） | **PASS** | `domain-vs-smalls.png`（d11）+ `domain-vs-smalls-near.png`（d7）VLM：四件（配电柜/cctv/ev_charger/manhole）**互不混淆、形态类型清晰**；体量层级可读（**配电柜主体箱体 > 立柱小件 > 贴地件**——柜 ≈充电桩 1.5 倍高/宽 2–3 倍/箱体感 vs 细长立柱；摄像头杆最高但设备头小件）；**构件丰富度对比可读**（柜 = 柜体/基座/门/百叶/标识多构件组合体 vs 小件单体/简单组合）；井盖贴地/充电桩摄像头形态正常/光影同向零渲染错误。三线判据（体量档无入驻语义/构件复杂度/契约层消费——已裁配电柜归 T028）对照成立，与候选文档 §4 零冲突 |
| 10 | **几何问题（geometryIssues）** | **零待修项** | 全帧无破面/穿模/悬浮/z-fighting（VLM 10 帧 + 转台 6 向）；高度链 1.96 = 0.25+1.65+0.06 测试锁；檐板「间隙」疑点仲裁 = 投影阴影带误读（zenith 帧注记——几何 cap 底面 = 柜顶共面〔`asset_power_cabinet.asset.ts:246-252`〕+ 高度链断言 + 无闪烁）；把手高带 0.976 vs P1 换算带偏上 ~0.1m（O-4 消费距不可辨记档非缺陷） |
| 11 | **材质问题（materialIssues）** | **零待修项** | az90-door VLM「镜面感」疑点——**像素仲裁否决**（`pixel-quantify2.result.json` doorGloss：门面扫描行 1320 采样高光像素〔lum>238〕= 0、最大高光连续段 0、相邻亮度差均值 0.55 极平滑、剖面 220 平台→53 百叶深带→220 阶跃无簇——**NO-SPEC-HIGHLIGHT 哑光渐变**，Step 2 哑光裁定维持）；两卡色链/跨柜恒定/programs 恒 10 全过；零新键三直复用（_step2 收口不重跑） |
| 12 | **树健康快检（本会话实测）** | **通过** | `npm run check:layers` = OK 1050 文件全过；`npm run typecheck` = tsc --noEmit 零输出（零错）。`npm test` 未在本验收会话运行（Step 2 会话实测过本资产两测试文件 74 passed + 全量 4 failed 为当时 Step 3 未执行的中间态——接线四文件本轮 grep 确认已加行，全量复跑归收口轮四门槛，如实记档） |

## 二、契约对账全表（tri/dc 精算——帧等待版，`batch4-contract.result.json`）

环境基线（空场景）：dc 3 / tri 14 / geo 14 / prog 5。stats() = 「上一完整帧」语义——双读帧等待（028.2 batch1b 教训沿承）。

| 场景 | 实测 | 精算 | 判定 |
|---|---|---|---|
| 单柜 default（place 1） | dc **15** / tri **446** / prog 10 | dc = 3 + **6 groups × 2 pass**（主+影）；tri = 14 + 2×**216**（meta.triangleCount ✓ ×双面）；prog 5→10（三直复用键 + plain 两槽影变体） | ✓ |
| 单柜 teal-green | dc 15 / tri **446** | 与 default **逐位相等**——跨卡几何同构（presetSplitsGeometry 不声明自动生效）+ 同槽合桶 | ✓ |
| 两卡同槽（presets 轮转 place 2） | dc **27** / tri **878** | dc = 3 + 6×2桶×2pass；tri = 14 + 4×216 | ✓ |
| 六柜同槽（place 6, s1.2） | dc **15** / tri **2606** | **dc 与单柜逐位相同 = 同槽合 1 桶 dc 不增**；tri = 14 + 12×216 | ✓ |
| 混景（柜+行人+香樟 s1） | tri **21094** | 14 + 2×(216 + **976**〔people_standing 单测 1966−14 半值〕+ **9348**〔樟树该布局槽实测反推——樟树 tri 随形态槽/布局敏感，028.2 camphor 33580 vs 37228 同型记档〕) = 14+2×10540 **逐位命中** | ✓ |
| UI 放置两柜（换卡 ×2） | tri 878 / dc 27 | 同两卡同槽（真实命令管线与 DEV 句柄同池） | ✓ |
| clear 后 | tri 14 / dc 3 / obj 0 | 回环境基线（**×7 场景全回**） | ✓ |

帧内 HUD 旁证：446（baseline）/ 878（UI 帧）/ 5.7k（域界四件帧）/ 67.8k（树并置帧）——与 CDP stats 逐帧一致。

## 三、域界定档三线判据对照（待裁决位 4——028.1 定档锚对照记档，不重裁）

**判定：配电柜 = architecture 域 ✓（与候选文档 §4 已裁「配电柜归 T028」一致，零冲突）**

| 判据 | 配电柜实证（本会话取证） | 028.1/028.2 定档锚对照 |
|---|---|---|
| ① 体量档 | **成立（谱位第三型）**——设备大件无入驻语义（封闭壳体、无通行/无入驻净空——`diff-vs-guard-booth` 全封闭无窗 vs 岗亭可入门；**clearHeight 不消费**为契约层承重记档）；人机界面 = 柜前检修操作通道 0.8–1.5 + 表位读数高带 1.5–1.8（worker 帧俯视读表读向可读）——廊架通行 ↔ 岗亭入驻 ↔ 配电柜检修**三谱位分化落档** | 廊架 = 人从其下通过；岗亭 = 人可入驻；本例 = 无人机界面检修操作面——体量档三型同域 |
| ② 构件复杂度 | **成立**——柜体/基座/门扇/檐板/百叶 ×8/警示三角牌/把手锁芯多构件 + 六层合并 6 groups（构件关系域断言 8 it——柜体三轴主带/基座 ≥0.2 国标强条/檐出挑 5–8%/门宽 95%/百叶带位/警示位/带位标识位不重叠跨组约束） | 廊架 43 部件四域 / 岗亭 31 部件五段——同构 |
| ③ 家族契约层需求 | **成立**——ArchitectureShapeProfile 第三消费者（组交集 + **字段级部分消费首证**：Body 三轴 + Enclosure/Door/Roofline/Louver 字段级 + LouverBand/Signage 两新组；消费点 = `POWER_CABINET_PROFILE` 常量与 build，`pergolaShapeProfile.ts` 头注第三消费者节对账可证） | 首例 23 字段 / 二例围护四组 13 字段 / 本例 Body/LouverBand/Signage 三组 7 字段新增——组库制第三数据点 |

## 四、契约转正位 / GAP-H 承接窗必答（任务书待裁决位 1/2——证据面留痕，裁定归主代理收口）

- **GAP-H 承接窗（必答位 1）**：**裁定留痕未回填**——`tasks/028.3-power-cabinet.md` 状态 pending、待裁决位 1 三选一无裁定记录（2026-11-07 本会话 grep 核实）；**事实执行路径 = 维持资产侧自有断言重轨**（`asset_power_cabinet.test.ts:9` 自记「GAP-H 裁定前维持资产侧自有断言〔归主代理〕」+ 8 it 资产侧断言交付：构件关系域/高度链/几何计数/确定性/色卡消费/taxonomy 契约；`tests/support/` 仍仅 procedural-tree/procedural-vehicle 两族 harness——architectureFamilyHarness 未建）。**Acceptance「开工前裁定回填」未闭合**——归主代理收口（非资产缺陷，不进 geometryIssues/materialIssues）。
- **契约转正位（必答位 2 / D37 六步第 6 步）**：第三消费者消费对账证据齐备——**组交集 + 字段级部分消费首证**（不消费七组〔Frame/Column/Beam/Purlin/Bench/Fastener/Glazing——无人值守封闭设备壳体无柱列/梁檩/窗棂结构语言〕+ Enclosure 字段级〔baseHeight/panelThickness；sillHeight/bandHeight 不消费——无墙裙无窗带〕+ Door 全组〔门语义位移：可入门→检修门记档〕+ Roofline 字段级〔eaveOverhang/capHeight；roofSpaceHeight 不消费〕+ Louver 字段级〔slatWidth 语义位移 = 进深向记档；slatOverhang 不消费〕+ **新增三组 7 字段**〔Body/LouverBand/Signage——全【家族共性候选】〕；**clearHeight 不消费 = 三谱位分化承重**）；零字段结构冲突、首例/二例资产零改动。**转正定稿/文件名归并/合并形定稿未随本例收口**（任务书明示可留亭 028.4/连廊 028.5 第四消费者证据——维持候选记档，归主代理转正窗）。
- **taxonomy（必裁决位 6）**：architecture/structure 第三消费者（值域零新增）——`assetTaxonomy.test.ts:78` 锁表已加行，本会话 building 分栏 UI 实测承接 ✓。

## 五、观察位（非阻塞，记档分流）

- **O-1 VLM「镜面感」误读（材质疑点仲裁闭环）**：`identity-az90-door.png` VLM 读「镜面感/高光泽」与 Step 2 哑光裁定冲突 → 像素仲裁否决（门面 1320 采样 0 高光像素 + 相邻差 0.55 极平滑 + 剖面无簇）——大面积平面 lambert 连续渐变被误读为镜面；Step 2 `_step2` 帧判读「哑光喷塑成立（无镜面高光）」维持。028.2 O-3 VLM 误读又一实例（视觉模型输出仅导航、结论以本地像素量化为准——spine §4 纪律实证）。
- **O-2 中距牺牲项（远距身份锚）**：d9 下门缝不可辨（0.03 凸厚折边在 9m 弱于可读阈）+ 孤立无对照时存在轻度「垃圾箱」歧义（az35-mid 单帧 VLM 保守判读）——**并置差分收敛为不误读**（`diff-vs-trashbin-d9.png` 四线承证）；警示黄块 0.18m 组合在 ≥9m 为最小身份锚（d9 可辨但「勉强」）。候选去向：建筑件域观察组（族门横向并置时复核远距域界可读性）；垃圾箱对照帧方法（最近缘混淆对象并置差分）可复用于后续设备大件成员。
- **O-3 zenith 俯视「檐板间隙」误读**：俯视 + 侧光下檐板（出挑 0.10）在柜体上缘投出阴影带被 VLM 读作「檐板与柜体间隙/悬浮」——几何账目 cap 底面 = 柜顶共面（`asset_power_cabinet.asset.ts:246-252`）+ 高度链断言 1.96 精确 + 零闪烁（转台 6 向）——投影阴影带为物理正确光照，误读记档供后续俯视判读参考。
- **O-4 把手高带谱位**：实现把手中点 0.976m（0.44 × 柜体高 1.65 + 基座 0.25）vs [P1] 总高 43–45% 换算带 0.84–0.88——偏高 ~0.1m；视觉判读「腰部偏下、站立轻松触及」（worker 帧）成立且贴现实配电柜操作位；消费距不可辨。候选去向：转正裁定窗/族门横向时按「弯腰开门 ↔ 站立操作」谱位裁定（Step 2 头注 0.44 消费已记档）。
- **O-5 人锚像素裁定方法失败记档**：三版掩码（灰族/荧光绿/深藏青 + 黄三角标定）在混景帧均被 UI 面板/灰地面/雾天空污染（`pixel-quantify2/3.result.json` 污染 bbox 证据）——未获决定性像素比值；人锚比例以构造确定性（scaleJitter 0 + 静态直构——资产侧测试锁）+ worker 帧 VLM 定量吻合带承证。后续需要像素级人锚精算时建议：纯色背景舞台 or 人资产抠色列带投影换算。
- **O-6 VLM 通道个别帧 400 + 目测数值不可靠实例集**：`scale-beside-az35.png`/`ui-place-two-cards.png`/`identity-d6-az35.png` 分析通道 400（图片解析错误，通道侧——028.2 O-5 同型；分别以 worker 帧判读/像素 L/R 复核/d9 单调性推证替代，结论无损）；VLM 目测数值分歧实例（two-people 0.42–0.56 vs worker 0.22–0.33 vs 设计 0.28；高宽比目测 4:1 vs 几何 2.36；垃圾桶高度「约一半」vs 几何 …）——判读纪律实证：VLM 读向仅导航，比例结论以几何账目 + 像素量化为准。
- **O-7 樟树槽敏感性再现**：混景樟树槽 tri（9348/面）vs 单测槽（6722/面）——形态槽/布局敏感属性（028.2 batch1c 同型记档），混景精算按实测反推逐位命中；非本资产缺陷。

## 六、产物清单

- `frames/` 25 帧：baseline + baseline-retake（复现双拍）、身份 ×8（az35-mid/d6-az35/az90-door/az245-backlit/az215-shadow/az0-side/zenith/near-az55）、色卡 ×3（card-default/card-teal-green/cards-pair-az90）、尺度横照 ×4（worker-front/beside/two-people/with-tree）、近缘差分 ×3（vs-guard-booth ×2/vs-trashbin-d9）、域界对照 ×2（domain-vs-smalls ±near）、UI ×3（browser-card/place-two-cards/place-two-cards-framed）
- `tools/`：`cdp.mjs`（9361）、`batch1-identity.mjs`（三必做+色卡+转台）、`batch2-scale.mjs`（人锚+树+差分+域界）、`batch3-ui-smoke.mjs`（冒烟）、`batch4-contract.mjs`（契约对账帧等待版）、`batch5-diff-trashbin.mjs`（疑点触发补拍）、`pixel-quantify.mjs`（①跨会话基线②板变框不变③影扫描）、`pixel-quantify2.mjs`（人锚 v1+门面高光仲裁）、`pixel-quantify3.mjs`（UI L/R+人锚 v2）+ result JSON ×8 + `dev-server.log`/`chrome.log`；`_png.mjs` 复用 028.1（不复制）
- `_step2/`：Step 2 材质验证记档（前序会话——本轮不重跑）

## 七、判定

**整体 PASS**——三必做（身份〔四要件全证 + 三向近缘差分（岗亭/设备小件/垃圾桶）+ 中距不退化 + 误读疑点差分收敛〕/ 统一基线帧〔三统计逐位相等 + 逐像素 1,108,734 零差——批内 + 跨会话双重〕/ 契约缺口〔GAP-H 裁定留痕未回填 1 项记档归主代理〕）+ 第二例适用项（色卡链横向〔差分 bbox 外零差——板变框不变第三例像素承证〕/ 尺度横照〔检修操作人机读向 + 柜顶过头顶一头高 + 树 6–8×〕/ 冒烟〔DOM+stats+像素 L/R 三通道〕）+ 域界对照必答（三线判据可读 + 三谱位分化落档）全过；契约对账全表精算命中（216 tri × 双 pass 线性 + 6 groups 合批 + 同槽合桶 dc 不增 + 混景 21094 逐位 + clear ×7 回基线）；console 五批全零（含转台 6 向两卡）；**几何零待修项、材质零待修项**（VLM「镜面感」疑点像素仲裁否决）；缺口 1 项（GAP-H 裁定留痕未回填任务书——归主代理收口，非资产缺陷）；观察位 7 条记档非阻塞。进程收尾：dev server 5173 / Chrome CDP 9361 / 临时 profile 已清理（复检见收尾命令记录）。
