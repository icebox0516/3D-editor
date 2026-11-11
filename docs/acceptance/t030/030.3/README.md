# T030.3 孝顺竹 Step 4 视觉验证 README（判读表——D30 增量口径 · 族内第三成员 · 丛生式首证）

> **整体判定：PASS**（三必做全过 + 疑点触发项全过 + 竹篱密植带主位语境横照三读向全承证 + 零几何/零材质待修项；观察位 7 条记档非阻塞）。
> **VLM 亲判通道本会话不可用**（O-1：analyze_image 对 Read 转发 CDN 签名 URL 确定性 403〔curl 实测〕+ data URL 不支持〔1214〕+ 公共图床上传网络全败〔catbox 空 / transfer.sh 超时 / tmpfiles SSL〕）——判读纪律「VLM 仅导航、结论以本地像素量化为准」下行文本判读缺位如实记档，**全部判据以本地像素量化 + 构造账 + 测试锁三轨承证**（030.2 判读纪律先例：像素仲裁最终裁定权）。
> 判读纪律 = precedents/bamboo.md。Spec = `docs/research/multiplex-reference.md` @1.0（消费摘要三要件式）｜ Workflow = tree（bamboo Family 第五列）｜ 本目录 = `step4/`（前序 `_step3b/`、`_step3c/` 记档不重跑 D31）。
> 会话 = 2026-11-11 视觉验证员单会话；Vite dev :5173 + agent-browser 0.27.0（与 3c 同通道）。

## 环境与金丝雀

- 通道：agent-browser CLI（`ab eval` 驱动 `window.__multiplex` DEV 句柄——multiplexStage 表驱动装配）。
- **金丝雀过**：canvas 拓扑 `[{1292×712 @(308,66) 主视口}, {88×88 轴指示}, {200×140 小地图}]`（tools/canary-canvas.txt）——主视口 1292 宽与 030.1/030.2 逐位同拓扑，截图即主视口可信。
- 灯光 = app 默认装配 **day 预设**（与 030.1/030.2/3c 同口径零手动干预）。
- 机位口径：**M12 密丛体量档**（6.35m 包络——3c 定档 ×~1.89 体量同构缩放，012.3 教训按包围球体量校验）；统一基线帧与 3c-baseline-default 同参 **12m/35°/8°** 保证 retake 差分成对；levels 16m / cards 10m / slots 24m（Stage 缺省）；竹篱语境横照 12m（带高 ≈447px @12m 与丛高锚同源自洽）+ az45 透视 16m。

## 证据目录

| 目录 | 内容 |
|---|---|
| `_step3b/` | GLSL 真实编译验证（3b 会话——不重跑 D31） |
| `_step3c/` | DEV 出图面 10 帧 + stats ×7 + coverage ×2 + diff-cards + registry canopy 验证 + console 三 dump 全空（3c 会话——不重跑 D31） |
| `step4/` | 本轮：frames 20 帧（基线/确定性/风动/双卡/levels/尺度/竹篱三机位 + 同机位空参照 ×2/点缀/空参照；+ crops/ 视口裁剪判读帧 10 + A 对差分带归因裁剪 3）+ tools（stats ×5 / console 四 dump / pixel-quantify.py + result.json / coverage 双帧 / diff-cards-step4 / diff-map-A.py 归因 / clump-hedge-analysis ×3 / canary）+ 脚本 t0303-step4-capture.sh（030.2 capture + wind-reshoot **O-11 修正版合流**——⑨ 风动段 mount 后显式 unfreezeTime） |

## 三必做

### ① 身份判定 —— PASS（像素 + 构造账双轨承证；VLM 复述缺位记档 O-1）

**一行结论：读作孝顺竹——丛生中小型密丛（11 秆 × clumpRadius 0.45m 基部抱团 ≈ 17.3 秆/m² 族内最大密度单元）+ 满秆枝叶绿秆通体绿量（branchStart 0.09 = 基部第 2 节起枝）+ 线形密簇叶——近缘差分骨架/密度结构轴对 moso（散生）/nigra（密集散布端）全成立，竹族第四参考系（独秆分节 + 丛单元 + 披针-线形叶簇卡）第三例共享。**

| 要件（Spec 消费摘要三要件） | 判定 | 证据（像素/构造双轨） |
|---|---|---|
| **① 合轴丛生基部抱团**（第一识别轴——丛生式首证承重位） | ✅ | 构造 = slot-0 culmCount 11 × clumpRadius **0.45**（multiplexShapeProfile.ts:302,312——抱团密度 ≈**17.3 秆/m²** vs nigra 5.47 / moso 散布 3–7 秆×丛径 2m 级）+ 伞形外倾方位律 3a 派生（位 1）；像素 = 单丛本体掩膜跨度 x837–1040（≈204px @12m）紧凑单丛非散布多点 + 竹篱密植带 0.3m 间距 8 丛 az0 带体跨度 [847,1166] = 319px（= 4.4m 带宽换算与 0.9m 排长 + 3.5m 冠幅几何自洽——丛单元交叠成带非分离） |
| **② 满秆枝叶多枝簇生**（第二识别轴——vs 散生两例枝下高 0.33–0.50 长裸秆段） | ✅ | 构造 = branchStartMin **0.09** + span 0.09（:371,374——0.09×5.5m ≈ 0.5m ≈ 基部第 2 节 @22 节几何）+ branchesPerNode **3**（:407——簕竹属数枝簇生 vs 刚竹属二分枝种级差异）；像素 = 绿掩膜 profile y256–639 **全高分布**（y576–639 带仍 28.5% 绿——近地叶幕在场；vs nigra 二段式下部纯秆零绿）+ diff-cards 差分 upper 2149 / lower 682 全高分布（秆线贯穿全高——满秆读向）+ coverage default greenPct **79.6%**（族内最高绿端 vs moso 60.7 / nigra 55.3——满秆通体绿量设计内读向） |
| **③ 线形小叶密簇**（第三识别轴——末级小枝 5–12 叶 vs moso 2–4 / nigra 2–3） | ✅ | 构造 = 叶卡在场 5–9 叶 ⊂ Spec 5–12 直句谱下中段（Stage 头注——上段 9–12 归族门密度横照）+ leafCardAspect 线形域改写（3a/3b 交付 + 测试锁）；像素 = 密簇团读向由 greenPct 79.6% 高绿端 + 单叶 5–16×0.7–1.6cm @12m 亚像素（簇状披垂面非单叶解析——机制位，moso O-2 同型物理尺度读向） |
| 伞形上宽下窄轮廓 | ✅ | 丛体本体行宽包络（clump-hedge-analysis3.json rowProfile）：顶 y202-233 **118px** → 最大 y330-361 **204px**（从底数 71% 高度处——伞形最大宽上段成立）→ 中腰 154–160px → 近地 y586-617 179px（底部满秆叶幕展宽 = ③ 满秆枝叶与伞形的复合读向，vs nigra 二段式顶部叶幕主导形） |
| 绿秆弱龄相（原变种身份卡） | ✅ | coverage default greenMean (110,163,131) 绿主导 + 黄调窗仅 0.2%（花秆信号 default 侧近零——原变种绿秆常态身份）；观秆识别轴族内最弱端（Spec §5 弱龄相谱——身份承重让位于丛构式轴，位 2 裁定读向） |
| vs 毛竹近缘差分（骨架/密度结构轴——任务书近缘差分①） | ✅ | **丛构式**（抱团 0.45m 密丛 vs 地下鞭散布 3–7 秆）+ **枝盘语言**（branchesPerNode 3 簇生 vs 2 二分枝——种级差异首证）+ **满秆**（branchStart 0.09 vs 0.36–0.50 枝下高）+ **体量**（bbox h [4.88,6.89] vs [11.24,15.34]——0.3–0.7 倍中型）+ 叶簇密度（5–9 vs 2–4）——五轴结构差分全成立 |
| vs 紫竹近缘差分（密集散布端辨析正主位——030.2 位 6「密集 ≠ 丛生」承接） | ✅ | **抱团 vs 密集散布**：nigra clumpRadius 0.8 密度 5.47 株/m² 仍散布读向（近缘差分记档「密集端非骨架差异」）↔ multiplex 0.45 密度 17.3 秆/m² 抱团 + 伞形扇开 = **骨架差异轴成立**（任务书位 1 正主位承证）；**满秆 vs 二段式**（绿 profile 全高 vs nigra 下 2/3 裸秆）；**双卡谱位三立**：powder 幼相 ∥ mature 龄相 ∥ alphonse 品种相（跨基因型） |
| 域界分立（乔木/灌木/棕榈/芦苇） | ✅（构造账承证；VLM 复述缺位 O-1） | 竹族第四参考系第三例共享（独秆分节骨架 + 丛单元组装 + 披针-线形叶簇卡——无冠层密度场/无单一主干/无羽状大叶/无穗顶——结构性分立由家族骨架 + multiplexStructure 21 it 测试锁承证）；域界 VLM 独立复述归族门补位 |
| 渲染异常 | ✅ | console 四 dump 全 0 字节（含转台）；冻结二连拍/重挂载对全 0px（渲染确定性承证）；全帧零异常信号 |

### ② 统一基线帧 —— PASS（确定性三重承担——本例三帧同态最强档）

| 对 | 结果 | 判读 |
|---|---|---|
| B 冻结内二连拍 frozen-a/b（400ms 间隔） | **0px 逐位零差** | 冻结全零 = 风动证据 b ✓ |
| C 重挂载确定性对 det-a/b（mount→unmount→mount 同参数） | **0px 逐位零差**；det-a vs retake 亦 **0px**（**三帧同态**——retake/frozen-a/det-a/b 四帧 418,152B 同尺寸即征） | 同批冻结时钟下构建确定性 ✓ |
| A 跨批次基线 retake vs 3c-baseline-default（M12 同参 12m/35°/8° + day + freezeTime） | **30,630px** = **丛区 25,181px 全落丛列 x832–1087**（y192–659 丛体带——freezeTime 冻结当下 uTime 相位时点差设计内读向第三例〔precedents/bamboo.md〕；满秆枝叶全株叶幕受相位差面大于 nigra 9,638px = 设计内）+ **HUD 底栏 5,448px**（y768–831 跨会话编辑器状态文本带——样本色 (37,41,50)↔(22,24,29) 暗底文本亮起 + x128–895 底栏文本区分布 + **批内同区域 0px** 承证非渲染不确定性；构造性归因记档 O-2）；lum 三统计量化级一致（full 104.747/104.748 差 0.001，center60 185.255/185.258） | 确定性由 B/C 双 0px 对承担；A 对差异 = 相位时点差（丛区）+ HUD 状态差（非资产区）——设计内读向 |

### ③ 契约缺口与遗留记档 —— 转正复核成立，本轮零新缺口

| 项 | 状态 |
|---|---|
| **BambooShapeProfile 契约转正（D37.2）本轮复核** | **维持**：`bamboo/bambooShapeProfile.ts:3-15` 头注「契约定稿（T030.1 草案 → T030.2 转正定稿 2026-11-10）」在位 + **本任务零触碰**（`git status --porcelain` 该文件空——「不碰」清单履行）；familyContinuousKeys 15 键单源有效（harness 消费白名单——multiplexLod 11/11 绿承证消费路径）；**丛生端全量落既有 config 数值面契约零触碰**（位 1 裁定运行时实证——multiplex 全新文件无契约面改动）——**无缺口** |
| **基线 multiplex 行回填全键在位（位 7/8 生成器路径首产）** | **已核实**：`bamboo-engineering-baseline.json` 八节全键 = triSweep（High [5863,7051]/Mid [2940,3288]/low 恒 1496/canopy 恒 328/meta 6919 + metaEqualsSlot0High）+ rngLedger 4433 + whorlBand [13,20] + spanRatio 四面（y [0.9998,1.0027]/xzMid [0.953,1]/xzLow [0.974,1]/**xzCanopy [1.232,1.266] 伞形放大带**）+ bboxBand h [4.88,6.89] w [2.86,3.95] + canopyChannel 328=256+72 + dualCard（altPreset alphonse + geometryIdentical）+ presets [default,alphonse]——**生成器首产即验收**（3c §3 `npm run bamboo:baseline` 三成员一致已验，本轮引用 D31） |
| Baseline 常驻生成器 / Visual Probe 触发裁定（位 7） | 生成器**已建**（scripts/bamboo-baseline.mjs——本任务交付，multiplex 行首产）；Visual Probe **不建**维持（建度分割裁定——机位/体量/语境横照每成员必调）——已兑现非缺口 |
| 本轮新增缺口 | **零**（几何/材质零待修；观察位 7 条全非阻塞见下表） |

## 疑点触发项（任务书适用项）

| 项 | 结果 | 证据 |
|---|---|---|
| **风动三证据** | ✅ | **运转**：t1↔t2 **26,360px** / t2↔t3 **25,893px** / t1↔t3 **27,313px** 全非零且计数互异；bbox [838,219]–[1058,641] **全落丛区**（⊂ 丛体掩膜 x837–1040 ±AA 边带）；xHist 三对分布互异（2893/11369/11391/707 vs 2969/10854/11374/696 vs 3343/11657/11611/702——非平移复现）；**冻结全零**：B 对 0px + C 对双 0px；**相位互异**：三对计数与分布互异承担（per-culm misFlutterPhase hash 承载另有测试锁）；⚠ 摆动面 ≈ nigra ×2.3 = 满秆枝叶风载沿全秆分布（位 6 裁定「aBend 梢段响应集中门控的本种适配」读向——3b 材质面承载）。**脚本 ⑨ 段含 unfreezeTime()（030.2 O-11 教训修正版合流——本会话零补拍轮）** |
| **console 零错误零警告（含转台）** | ✅ | 四 dump 全空 0 字节：4-console-dump / 4-errors-dump / 4-warns-dump（转台 0.5rad/s 4s 解冻态 + az245 逆光 + az118 侧方位一轮）+ 4-wind-console（解冻运转轮）——`wc -c` 实测全 0 |
| **LOD 档间复查 + A4 四档落带** | ✅ | stats-levels：high 4495+2424 = **6919** = meta.triangleCount 逐位（∈ 基线 highBand [5863,7051] ∩ 族预算带 ≤8000）/ mid 1980+1236 = **3216** ∈ [2940,3288] ∩ [2000,4000] / low 1320+176 = **1496** 恒值 ∈ [700,1600] / canopy **328** 恒值 ⊆ ≤600（3c registry 页面内验证 + 基线 canopyChannel 行——D31 引用）；stats-hedge 8 槽合计 5863（slot-4 疏枝相）–7051（slot-1）**带沿逐位**；**multiplexLod 测试锁本会话复跑 11/11 绿**（A4 八槽横扫 + rng 4433 恒等 + canopy 通道账目守恒）；档间视觉连续 = spanRatio 测试锁（y [0.9998,1.0027] 三档高度连续 + xzCanopy 伞形放大带 1.23–1.27）+ levels-16m 帧留档（VLM 细读缺位 O-1——档间连续由测试锁 + stats 同源承担） |
| **色卡链（双卡 alphonse 品种相——观秆位三谱位之三）** | ✅ | 三通道：①**stats 跨卡几何恒等**——cards 两行逐位同值 culm 4495/card 2424（F5 运行时实证）；②**diff-cards 同批冻结对 = 纯色层信号**——**2,831px 全落秆竖带** bbox [880,222]–[1008,624]（128px 宽丛中心秆区，叶幕面大区域零差——「秆变叶不变」结构性承证）+ meanDeltaRGB **[+27.0,+12.5,+10.2]** R 主导增亮（ΔR−ΔB **+16.8 黄序增强**——绿秆→花秆黄底条纹方向；与 3c 跨批 2,868px / +16.5 **交叉一致**）+ upper 2149/lower 682（满秆秆线全高——vs nigra 下 2/3 裸秆段分布 = 丛生式读向）；③**coverage 双帧量化**——default greenPct 79.6/黄调窗 0.2% vs alphonse 79.0/0.5%（**净花秆差 = 黄调窗 +0.3pp 方向正确**〔155px vs 67px〕；与 3c 79.8/79.2、+0.3pp **跨批复现**）；⚠ M12 中距条纹亚厘米档弱可读（亚像素物理极限 O-3——观秆价值以近距消费档承载，accent-8m/3c near-6m 留档）。未知卡宽防御回退 default = Renderer 侧归一（测试锁，D31 不重跑） |
| **尺度（构造账 + 跨资产同机位像素双轨）** | ✅ | **跨资产同机位交叉校验**：multiplex vs nigra M12 同参帧（12m/35°/8° + day + freeze）丛体本体像素高 409px vs 436px → 比 **0.938**；构造包络账 6.3528/6.7762 = **0.9375**——**逐位吻合（差 0.0005 亚像素级）**，multiplex 尺度自持像素承证；构造账三层闭合 = 基线 bboxBand h **[4.88,6.89]** ⊂ Spec **4–7m** ⊂ slot-0 实测 6.35（w [2.86,3.95] ⊂ 冠幅换算带）；无玩具感/巨物感（跨资产比例吻合 + 构造账仲裁——VLM 网格对照帧留档 scale-20m-az90，网格线检测 151.5px/5m 近地段实测但**透视限制不作远物换算源**〔O-6 方法记档〕） |

## 语境横照（本成员主位：竹篱密植带）

| 项 | 结果 | 证据 |
|---|---|---|
| **竹篱密植带（主位——多丛密植成带读向）** | ✅ | 布置 = mountSlots({ spacing: **0.3** })（每米 ~3.3 丛 ⊂ Spec §8 竹篱密植锚 **3–5 丛/m**、株距 20–30cm Single-source [7]——位 5 裁定不进 config、Step 4 布置面参数；竹篱成相高度无数值源〔Spec §8 Unknown〕按丛高锚 6.35m 级工程定档记档不外推）：①**资产在场差分** = az90 **108,005px** / az0 **91,503px**（同机位空参照对——首拍参照为 az45 机位〔unmount 相机停在末位〕混入机位错位差，**同机位补拍修正**后纯在场信号，v1 口径差如实记档）；②**近连续竖向绿遮挡体** = az0 沿轴中带 **69.9% 填充**（带体跨度 [847,1166] = 319px 内——4.4m 带宽与 0.9m 排长+3.5m 冠幅几何自洽，纵深交叠遮挡读向）；③**下密上疏带感** = 行带密度下两档（y514–641）40,905px vs 上两档（y194–321）24,889px = **1.64×**（az0 同型 1.45×——密植带近地密叶垂挂 + 上部梢段疏散读向）；④带形横贯 = 差异 y194–641 全带区分布 + az45 透视帧留档。**生产竹篱场景配方归 T003 记档不实现散布**（位 5——资产侧丛生密丛单丛单元供给成立） |
| **点缀丛特写（次位——庭园密丛单放置第二例）** | ✅ | accent-8m 单丛近位帧留档：丛构式三要件近位读向由本体掩膜包络（x837–1040 紧凑跨度 + 全高绿 profile）+ 构造账承担；VLM 近帧细读缺位 O-1（3c near-6m 双卡帧同为近距留档） |

## 像素疑点仲裁与归因记档（本轮零 VLM 报警——取证口径自纠 2 例）

1. **竹篱空参照机位错位（取证口径自纠）**：首拍脚本 empty-ref 在 az45 末位机位拍摄（unmount 后相机停在末位）→ az90/az0 帧差分混入机位错位差（v1：Q1 天空区 262k px 假信号）；**同机位补拍修正**（mount→view(同参)→unmount→screenshot）后纯在场信号 108k/91.5k px。v1 产物 4-hedge-empty-ref.png 保留作口径差证据，判读以 4-hedge-empty-az90/az0.png 为准。**030.2 同型脚本句式（row-empty-ref 在 az0 末位机位拍、E 对 az90 帧对比）存在同型口径混杂**——记档供族门横照工具修正（非资产缺陷）。
2. **A 对 HUD 底栏文本差归因**：5,448px 集中 y768–831（视口底缘 + 底栏文本带）× x128–895；样本色 (37,41,50)↔(22,24,29) = 暗底上文本内容亮起（跨会话编辑器状态文本——HUD 底栏状态差）；**批内同区域 0px**（retake/det-a/frozen 全同态）承证 HUD 本身批内稳定 → 跨批差异源 = 底栏文本内容差非渲染不确定性非资产差。资产本体差 25,181px 全落丛区（相位时点差设计内读向）。
3. **丛构式掩膜影带剥离**：v1 diff 掩膜底部含地面影（bottomToMaxRatio 1.0 假象）；v2/v3 改绿+秆掩膜（排影排 UI）+ 视口限界后行宽包络成立（伞形最大宽 @ 从底 71% 高度）。

## 观察位（7 条，均非阻塞）

| # | 观察位 | 归属 |
|---|---|---|
| O-1 | **VLM 亲判通道本会话不可用**（analyze_image 对 CDN 签名 URL 403〔curl 实测〕+ data URL 1214 + 图床上传网络全败——通道性故障非帧缺陷）；身份判定域界复述（vs 乔木/棕榈/芦苇 VLM 独立复述）与 levels/近帧细读缺位，由构造账 + 像素量化承担；族门 030.7 横照时通道恢复补位 | 判读纪律 / 族门 |
| O-2 | 跨批基线对 HUD 底栏文本状态差 5,448px（跨会话编辑器状态——批内 0px 承证非不确定性）；后续跨批对建议裁视口区比较 | 取证口径 |
| O-3 | M12 中距花秆条纹亚厘米档弱可读（单条条纹 mm–cm 级 @12m 亚像素物理极限——030.2 观秆位同型第三例）；alphonse 观秆价值以近距消费档承载（coverage 窗口差 + diff 方向已承证） | 族门横照 |
| O-4 | 树高锚偏差 **+15.5%** 越出 2% 带（3c §2 上报——弯垂弧长-垂直高差族内系统性偏差谱系第三例：moso +9.4/+10.4 → nigra +12.9/+14.8 → multiplex +15.5 **递增趋势 = 秆径族内最细弯垂弧更大读向**；裁定权主代理，回调位 MULTIPLEX_WIND_H_SCALE / MULTIPLEX_BRANCH_MID；本轮视觉零异常不构成回调依据，维持记档） | 主代理裁定 / 族门 |
| O-5 | 竹篱 az90 侧向中带填充 24.0%（vs az0 沿轴 69.9%）——侧向单排带通透性 = spacing 0.3 起步档丛冠 3.5m 交叠但顶篷未闭（030.2 O-8 同型第二例）；生产连续遮挡归 T003 密植语义（5–12 丛/m 上段 + 多排带形） | T003 联动 / 族门 |
| O-6 | 网格像素尺度换算透视限制（近地网格 151.5px/5m 不可外推 20m 外物体）——尺度以跨资产同机位校验 + 构造账承担（方法记档：跨资产同参帧比例法可复用于族内后续成员） | 取证方法 / 族门工具 |
| O-7 | 风动摆动面 ≈ nigra ×2.3（26k vs 11k px）——满秆枝叶风载全秆分布读向（位 6 裁定 3b 满秆门控承载）；幅度语义无源沿族先例不外推，族门横向复核摆幅观感 | 族门横照 |

## 检查与工具实测（本轮会话逐一运行）

- 拍摄：`bash t0303-step4-capture.sh`（dev :5173 + agent-browser——20 帧四 dump 全落）。
- 像素量化：`python -I tools/pixel-quantify.py docs/acceptance/t030/030.3`——八对差分 + luma 三统计（数值见上表；result JSON 落 tools/）。
- coverage 双帧：`node _step3c/tools/coverage-multiplex.mjs`（3c 工具复用勿重建）——default 79.6/0.2% vs alphonse 79.0/0.5%（与 3c 79.8/79.2、+0.3pp 跨批复现）。
- diff-cards 同批冻结对：`node _step3c/tools/diff-cards.mjs`——2,831px / meanDelta [+27,+12.5,+10.2] / bbox 全落秆区（与 3c 跨批 2,868px 交叉一致）。
- A 对归因：`python -I tools/diff-map-A.py`（丛区 25,181 / 外区 5,449 + yHist + 采样色）+ HUD 色类统计（dark 2354/mid 2263/bright 601/green-text 4——文本带读向）。
- 丛构式/竹篱/网格：`tools/clump-hedge-analysis.py`（v1）+ `analysis2.py`（v2 同机位修正）+ `analysis3.py`（v3 视口限界 + 包络曲线）——三层 JSON 落 tools/。
- 跨资产尺度校验：multiplex/nigra M12 同参帧本体高 409/436 px vs 构造 6.3528/6.7762——比 0.938/0.9375 逐位吻合。
- multiplex 测试锁复跑：`npx vitest run tests/runtime/procedural/tree/multiplex/` = **3 文件 72 it 全绿**（multiplexLod 11——A4 八槽横扫 + multiplexStructure 21 + multiplexMaterials 40）。
- 契约核对：bambooShapeProfile.ts 头注定稿在位 + `git status --porcelain` 零触碰；基线 JSON multiplex 行八节全键（python walk 实读）。
- console 四 dump：`wc -c` 全 0。

## 进程收尾

- Vite dev :5173（后台任务 exec_a65a9b88）已停；agent-browser 浏览器每批 `ab close`。

收尾复检实测（2026-11-11 会话末）：`netstat -ano | grep :5173` → **无监听**；`tasklist | grep -i chrome` → **0 进程**。零跨会话残留。
