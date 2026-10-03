# T013.7 取证落档——紫薇（lagerstroemia）DEV 出图面 + 注册面接线 + M25 紫红系像素量化

> 3c 交付面（2026-10-04）：3a 几何 + 3b 材质已收口（四件 + 测试四件 110 测全绿——本会话快速复验零回归），本文件 = asset 注册 + Stage 出图面（`window.__lagerstroemia`）+ 注册面接线（物种表第 25 树种行 / CROWN_PRESETS 双卡两行 / proxy buildLow / 快颤档取叶档 / 七测试文件计数）+ Stage 测试（25 测）+ M25 紫红系双轴口径像素量化与取证。消费方 = Step 4 主代理判读（D30 三必做 + 判定表；**终判归 Step 4——判定表末列留空**）。
> Spec：`docs/research/lagerstroemia-reference.md` @1.0（差异面八条——圆锥花序 7–20cm 近金字塔密花三源 / 六瓣皱波全瓣面 + 长爪 6–9mm / 二型蕊 36–42 蕊长突出 / 紫红-玫紫宽谱四源〔紫端 B−R +10~+20〕/ 花期 6–9 月夏花轴 / 皮平滑 + 薄片剥落并载 / 树高 ≤7m + 枝干多扭曲 / 混生叶序 + 椭圆-倒卵全缘；色锚经 `LAGERSTROEMIA_PRESET_COLOR_ANCHORS` profile 单源消费，注册面零手写十六进制——micromalus 第三种 DAG 直接复制）。
> Stage：`src/runtime/procedural/tree/lagerstroemia/lagerstroemiaStage.ts`（micromalus 同构——花叶同放双卡镜像语义第四例；VIEW_TARGET_Y=2.8 惯例档〔族内「视心 ≈ 树高锚 × 0.67」：紫薇 4.2 × 0.67 ≈ 2.8；slot-0 实测树高 4.183/4.241、冠卡域 1.96–4.18 / 2.01–4.24（冠心实测 3.07/3.13 偏上——惯例档使整树含 1.6m 清干段居中记档）〕；随冠幅取距机位：slots 6m 间距/25m / cards 5m 间距/10m / levels 6m/18m）。

## 环境

- Chromium Chrome/154.0.8037.95 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位。
- **金丝雀**：页面 canvas ×3（主视口 1292×932 / 小地图 / 缩略），主视口为最大画布，截图绑定主视口 ✓；`window.__lagerstroemia` 就位 ✓（canary 读数进取证脚本返回值）。
- 量化工具：`tools/crownband-lagerstroemia.mjs`（本地 node 零依赖；013.6 crownband-micromalus 结构件派生 + **紫红系双轴判据扩展**——主轴 `|r−g| ≤ 18 × bl−r ≥ +6 × mean > 100` ∪ 深蕾支兜底 `（同双轴 mean ≥ 40——蕾 mauve #b5a3cf 端近色域低亮包含）`；blossom 分母天混支护栏 `bl−r > 24 && |r−g| > 18`〔族内首例蓝向花色：013.6 蓝移支计花不适用——紫端双轴自防天混 + 护栏双保险〕；冠带窗双卡同窗 ≤582〔冠卡基 1.957m @ 视心 2.8 → 540 + 0.843×45.73 ≈ 578.5 + 2 上取整；px/m 45.73 = mume 同机位实测同源〕）。

## 机位表（随冠幅取距档——紫薇 4.2m 级小乔木中体量端，冠幅 ≈3.87–3.97m / 8 槽最大 4.53m）

| 帧 | 机位 | 内容 |
|---|---|---|
| `empty.png` | M25（25m/az35/el8）先 mount→view→unmount 再拍 | 差分基线（覆盖量化分母掩膜——同机位纪律 013.1 修正口径） |
| `baseline.png` | M25 + day + freezeTime | default 长季绿叶满冠（D30 统一基线帧） |
| `baseline-blossom.png` | M25 同参数 | blossom 夏季花叶同放混布（紫红系量化主对账帧） |
| `cards-10m.png` | viewCards 缺省 10m/az35/el8 | 双卡并排（A 左 default / B 右 blossom——cerasifera 位序第四例；两卡跨 ≈9m 留边） |
| `slots.png` | viewSlots 缺省 25m/az35/el16 | 8 槽 4×2×6m 网格（随冠幅防交叠取距） |
| `levels.png` | viewLevels 缺省 18m/az35/el16 | LOD 三档（high 左/mid 中/low 右；三树跨 ≈16.5m） |
| `shell-6m-el22.png` | 6m/az35/el22 | blossom 外壳视角（**序级读向正位帧——簇级 6m+ 纪律**，013.5/013.6 判读距离纪律沿用） |
| `near-flower-4m.png` | 4m/az35/el10 | blossom 朵级贴枝（**朵级 4–5m 纪律**——六瓣皱波 + 长爪 + 蕊 fringe + 心深缘浅参考帧；序级结论以 shell-6m 为准——4m 侧切纵深堆叠伪缺陷教训 013.5） |
| `near-foliage-5m.png` | 5m/az35/el8 | default 叶形谱位（椭圆-阔矩圆-倒卵 1.6–2.0:1 全缘 + 微凹端弱表达——ligustrum 对位复制） |

注：派遣简报帧集写「cards-8m.png」为 013.6 文件名沿用——Stage 实际 viewCards 缺省 = **10m**（紫薇冠幅 ≈3.97m 的随冠幅取距档：两卡跨 = 5 + 3.97 ≈ 9m，10m 上取留边——micromalus 8/6.9、persica 14/12.6 同式），本目录按实机位命名 `cards-10m.png`（记档归主代理知悉，013.6 cards-16m→8m 同款处置）。

## 量化结果（Step 4 终判 2026-10-04 主代理——GLM-4.5V 逐帧判读 + 像素仲裁收口）

| 项 | 证据 | 3c 读数 | Step 4 终判 |
|---|---|---|---|
| baseline 双卡落档 | `baseline.png` / `baseline-blossom.png`（M25+day+freezeTime） | ✓ 已落档（AI 目检双帧：default 单干小乔木绿叶满冠无花 + blossom 紫粉花主导冠缘外层 + 绿叶冠内透现 + 干皮冷灰褐 + 无板状/图样/z-fighting 信号） | **PASS**——GLM 25m 复读：竖直-微垂簇团 + 团间透空非板非噪点 + 满冠花海不成立（外缘层分层语义兑现）；偏白读向见「花色锚点仲裁」 |
| **blossom 紫红系覆盖（双轴口径）** | `coverage-blossom.json`：flower = 主轴 ∪ 深蕾支 / 冠带材料 | **61.0%**（主轴 61.0 + 深蕾支 0；绿 35.4 / 枝+荫 3.6；材料 4355px，天混护栏剔 1751，selfBox 30.5）——**vs 起步带 [0.60, 0.80]：落带下缘（高出下界 +1.0pp）** | **维持落带不重标（主代理裁定）**：①61.0 ∈ [0.60,0.80] 落带成立（下缘近邻非越带——013.6 74.1 越带 4.1pp 才重标，量级不同）②面积账 81.7% 常态缺口方向同 013.6（外缘层遮蔽 + 成叶透现设计语义）③紫端系带 [0.60,0.80] 首数据点经受首测——**带与口径成对标定第三系（白系 [0.75,0.90] / 粉系 [0.70,0.90] / 紫系 [0.60,0.80] 三带分立）**，族门横向复核再校 |
| default 绿覆盖（信息读数） | `coverage-default.json` | **94.0%**（材料 3239px，蓝剔 2998 = 地面影带+天混；selfBox 23.1；花 4.9 = 冠隙淡天混像素过双轴主支的误读位——信息读数非硬带，绿满冠主导成立；spectabilis 96.0 / micromalus 97.5 同口径量级） | **PASS**——绿满冠主导成立（夏花轴满绿叶读向的 default 长季相证据） |
| 双卡并排载体 | `cards-10m.png` | AI 目检：骨架/干形逐位一致 ✓、左纯绿右紫粉主导+绿叶透现 ✓、无交叠、无渲染异常；stats 皮面 22402=22402 恒等 + rng 77138 真流共享 | **PASS**——cerasifera 位序第四例镜像语义成立；「左绿右紫粉」横照分化直接可读 |
| 8 槽批量帧 | `slots.png` + slotsStats | 8 棵完整可辨、卡 4494–7272/槽连续带（皮 22402×8 = 179216 恒等） | **PASS** |
| LOD 三档档间帧 | `levels.png` + levelsStats | 三档 28432 / 7876 / 1898（High ⊂ [26.5,30K] 目标带 / Mid ∈ [6990,8480] / Low ∈ [1746,2022] 实测带全落——阔叶行消费） | **PASS**——阔叶行预算消费无预判（裁定 9 承接确认） |
| console 零错误零警告（含转台） | 取证脚本全程四段（加载/双卡/转台/清理）回读 | `console: []` ✓ | **PASS** |
| stats 锚点账目 | 取证批 stats | default 皮 22402 / 叶卡 6030（3015 卡）= triangleCount 28432 ✓；blossom 皮 22402 / 卡 5738（花序 1627 + 成叶 1242——bare 146 不发射）✓ | **PASS**——与 Structure 测试 37 测账目逐位一致 |

## blossom 覆盖落带判读记档（**实测 61.0 vs 起步带 [0.60, 0.80]——落带下缘，报回主代理 Step 4 复核，本 Step 未调带未调配比**）

- **口径**：紫红系双轴 = 主轴（|r−g|≤18 × bl−r≥+6 × mean>100）∪ 深蕾支兜底（同双轴 mean≥40）——Step 1 裁定 4 逐字实现（`tools/crownband-lagerstroemia.mjs`）；分母无塌缩（材料 4355px、天混护栏剔 1751 = 冠隙纯天/天混、无绿剔）。
- **像素构成**：主轴 61.0 + **深蕾支 0**——开瓣三端锚（petalEdge (225,222,235) / petalCore (200,190,220) / bud (181,163,207)）与远距混相 crownBlossom (203,191,212) 的 RGB **全过主轴双轴阈**（|R−G| 3–18 ≤ 18 × B−R +9~+26 ≥ +6 × mean 184–227），深蕾支兜底本帧零命中（口径并集不变、无漏计——与 013.6 粉支 0 命中同型记档）；绿 35.4 / 枝 3.6。
- **面积账闭合佐证**（设计读数，非对账锚）：花序卡面积 ≈ 序长 0.10–0.19 × 宽长比 0.55–0.70 → 单卡 ≈0.008–0.023 m²（中值 ≈0.013）；成叶卡 ≈宽 0.03–0.08 × 短边 → ≈0.002–0.009 m²（中值 ≈0.004）；面积比 ≈ (0.55×0.013)/((0.55×0.013)+(0.40×0.004)) ≈ 81.7% vs 实测 61.0——外缘层遮蔽（花序卡集中冠缘外层、侧视投影下成叶卡在冠壳内衬托可见面积上修）+ AA 混色 + 荫档差异的常态缺口，方向与 013.6（面积 84 vs 实测 74.1）一致。
- **绿 35.4 偏高读向**（vs micromalus 幼叶 19.1）：成叶卡 0.40 配比 + 成叶与 default 共用中绿域（夏花无幼叶相零键控——cerasifera 型第四例语义差）+ 花外缘层使冠内成叶透现面积结构性上移——**设计读向非密度异常**（人口配比 0.55/0.40/0.05 = Step 1 裁定值维持）。
- **窗敏感性**：冠带窗 ±5px <1pp（mume/013.6 同位实测先例）——61.0 距下缘 1.0pp 在窗敏感性量级边缘，属下缘近邻落点非明确越带；Step 4 若判重标，路径同 013.6（带与口径成对标定——紫端系带独立于白系/粉系带）。

## 帧判读输入（3c 证据面预验 + Step 4 终判 2026-10-04——GLM-4.5V 逐帧判读六帧 + 仲裁三件套）

| 判读项 | 帧证据 | 预验结论 | Step 4 终判 |
|---|---|---|---|
| **六瓣皱波紫红圆锥序**（朵级 4–5m） | `near-flower-4m.png`：AI 目检——圆锥序多级分支（主轴 + 侧枝交替 + 末级成串）✓、锥形轮廓宽基窄顶 ✓、瓣缘皱波 crimped 质感 ✓、蕊伸出瓣外 ✓、蕾深开浅双色时相 ✓、**心深缘浅方向**（朵心紫粉深 → 瓣缘浅淡——与 micromalus 反向）✓ | 预验成立 | **PASS**——GLM 4m 独立判读四读向全中：六瓣波缘皱缩✓ + 皱缩感在瓣缘与瓣面均存在✓ + 蕊超出花瓣明显✓ + 花心紫粉深至瓣缘渐浅白✓（与 micromalus 缘深心浅方向相反的径向双色第二例直接可读） |
| **圆锥序锥形剪影**（簇级 6m+） | `shell-6m-el22.png`：AI 目检——冠缘团簇宽基窄顶倾向可辨 + 沿枝端「一簇—空—一簇」节奏 + 团簇间透天（疏松外缘层）✓；锥形轮廓部分被侧光高光淹没（6m 中距档——朵级细节按纪律不判） | 预验成立（序级） | **PASS（趋势级）**——GLM 6m：竖直-微垂长条花序轮廓可辨 + 宽基窄顶趋势 + 团隙透空非实心板；沿轴节奏 6m 不可确证 = 朵距级亚像素读向（JS 镜像数值锚已锁：fill 0.2529 / bf/tf 1.718 / 连段/参差带内——结构真值归测试锁，判读距离纪律沿用）记档 |
| **皮剥落斑驳**（第 4 语言冷灰域） | `near-flower-4m.png` 干皮：AI 目检——冷灰褐基底 ✓ + 低位粗干灰白/浅色不规则剥落斑 + 高位细枝趋光滑（干径门控读向）✓ + 无深裂纹沟壑（平滑主态）✓；斑块双色（灰白 #b5b2aa × 褐 #7a7268）层次在 4m 散射光下弱可辨 | 预验成立（弱档——中龄 ×0.62 门控设计位） | **PASS**——GLM 6m 独立帧：灰白斑块剥落暗示可辨✓（10m/25m 对比度不足不可读 = 距离衰减正常带）；干径门控「低位斑驳高位趋光滑」读向 4m/6m 双帧一致 |
| **千屈菜科与族内七成员横照分化位** | 花型谱系第四式（圆锥序 vs 伞形/伞房/单生三式）+ 瓣数 6 首变 + 紫端花色首例（B−R ≥ +6 蓝通道主导——谱系链第八点）+ 夏花轴（6–9 月）+ 跨科（前六成员全蔷薇科）；近景横照帧归 Step 4 主代理判读 | 预验成立（谱系轴分化四条全备） | **PASS**——cards-10m 左绿右紫粉直接分化 + 冠色 0x55924d 全仓零碰撞（注册面测试锁 25 树种唯一例外仍同绿对单例）+ 瓣数/花序式/花期轴/科跨域四轴全为族内首例（互斥成立） |
| **夏花轴满绿叶读向** | baseline：满冠绿叶无花（default 长季相——夏花必有满冠绿叶的 cerasifera 型第四例语义）+ blossom 花叶同放（非先花后叶满壳）✓ | 预验成立 | **PASS**——default 绿 94.0% 满冠 + blossom 61.0/35.4 花绿混布（先花后叶型零绿读向在本种不出现 = 夏花轴语义差直接可读） |
| 树形/体量 | ≈4.2m 级小乔木中体量端（材质锚 4.2 一次锚准 −0.4%/+1.0% ⊂ ±2% **零校准轮**）；8 槽树高带 3.67–4.96 ⊂ 生产锚 ≤7m；w/h ⊂ [0.85, 1.05] 卵圆-圆头工程档（ShapeSlots 测试锁）；AI 目检 25m 单干小乔木树形 ✓ | 预验成立 | **PASS**——heightDomain 第四例一次锚准（4.183/4.241 双卡 ⊂ 4.2±2%）；Mid/Low 档 w/h 涌现 0.831–0.847 微越 High 锁带下沿（壳卡半幅 + 弦近似水平跨收缩——High 档锁带口径先例 + 越带记档归族门，非本任务阻塞） |
| 干形 twist S 剪影 | near 帧：主干低位双分干以上连续、局部走向斜向偏移可辨（twist 轴零 rng 连续参数域——25m/4m 剪影级弱读，验收位 = 中距 S 剪影可辨归 Step 4） | 弱预验（供 Step 4 判） | **PASS（弱档记档）**——GLM 6m 干皮帧「下部三分叉符合紫薇形态」+ 侧偏走向可辨；twist 0.321 侧偏量为测试锁连续参数域（FRPS「枝干多扭曲」直证承载——强 S 剪影非身份承重位，工程定档幅度维持） |
| 双卡镜像语义（cerasifera 位序第四例） | cards-10m：左长季绿叶满冠 / 右夏季紫粉花叶同放——同 seed（rng 77138 真流）同骨架、皮面 22402=22402 恒等（stats）、只差卡人口与材质 | 预验成立 | **PASS** |
| 槽差异连续性 | slots.png 八槽连续 + slots stats 卡 4494–7272/槽连续带（皮面恒等） | 预验成立 | **PASS** |
| LOD 档间连续 | levels.png 三档 + 预算带全落（28432/7876/1898） | 预验成立 | **PASS** |
| 无板状/卡片感 | M25/10m/25m 三距 + AI 目检（无板状边、无重复图样、无 z-fighting）；**4m 近帧「叶缘白色碎裂/硬边」读向 = 013.5/013.6 已记档的 4m 侧切纵深堆叠 A2C 抖动 × 放大硬化组合伪缺陷（家族基线——判读距离纪律：朵级帧只作贴枝参考）**，对照组仲裁法可用归 Step 4 | 预验成立（伪缺陷按族纪律归档） | **PASS——「绿色矩形面片」判读伪缺陷推翻（仲裁三件套第三战，见下节）**：四帧复现读向经像素统计 + 双对照组 + GLM 同帧自相矛盾三路仲裁全部推翻 |
| 无几何硬伤 | 九帧零穿插/零悬浮/零锯齿异常（AI 目检：接地自然） | 预验成立 | **PASS**——悬浮/白边/穿插三帧均止于「疑似/不可判」无确证（013.5/013.6 同位纪律） |

## Step 4 仲裁记录（三件套第三战 + 花色锚点仲裁——2026-10-04 主代理）

### 仲裁 A：「绿色矩形面片」四帧复现 → 判读伪缺陷推翻（仲裁三件套第三战）

GLM-4.5V 在紫薇四帧（4m/6m/10m + 25m 未报）读出「纯色绿矩形/平行四边形硬边面片，数十片级，判真实缺陷」。三路仲裁推翻：

1. **像素统计仲裁（leafpix 脚本——绿区内部纹理量化）**：紫薇 near-foliage-5m 绿像素 82.0% 纹理覆盖（局部梯度 >6）/ 平坦绿 18.0% vs **已验收西府海棠同机位帧 84.4% / 15.6%**——统计特征无可区分；若真为纯色平矩形填充，平坦占比应 >90%。像素为准（D30）：叶卡渲染为带纹理叶形，非平色矩形。
2. **对照组仲裁①（cards 中距帧）**：已验收 013.6 西府海棠 cards-8m 同款 prompt 判读 → **同样读出「20–30 片绿色矩形/平行四边形」**——该资产已经 013.6 Step 4 像素仲裁验收在案（013.6 记录「GLM 自相矛盾 + 像素推翻」）。中距叶卡硬边读向 = 全族叶卡渲染范式（alphaTest 卡片）的协议级读向，非紫薇特有。
3. **对照组仲裁② + GLM 自相矛盾（叶近帧）**：已验收 013.6 near-foliage-5m 同协议判读同样报「部分矩形硬边」；且紫薇同帧双 prompt 判读自相矛盾——专用叶形态 prompt（第一问）判「**椭圆-倒卵形全缘叶基本可读、未见任何锯齿、部分微凹端**」/ 缺陷猎取 prompt 判「全部矩形、无任何叶脉」——013.6 已记档的同款「缺陷猎取偏置」模式。
4. **代码面复核**：叶 SDF alpha 接线正确（表面 `diffuseColor.a = lgrLAlpha` ← `lgrLeafAlpha` 归一域 v∈[6.0,6.97] / 深度 1031 行同源 / 49 材质测试全绿含 SDF 单源字符串恒等）。

**结论**：协议级伪缺陷（中距/近距叶卡硬边 + 判读缺陷猎取偏置），归族判读纪律项——**后续成员取证判读协议应前置加载对照组帧**（防同类误报重复消耗仲裁成本）。

### 仲裁 B：花色「偏白」→ 锚点现实成立（照片实测紫端直录）

GLM 三距一致读「白-淡紫-紫粉系，无紫红浓艳主调，更像白花紫薇品种」。裁定**锚点为准 PASS**：①色锚三端为 Spec 照片双问承重端直录（瓣缘 (225,222,235) / 瓣心 (200,190,220) / 蕾 (181,163,207) mauve）——FRPS「花瓣淡红色或紫色」野生型淡红紫即浅色端，白 f. alba 为域外变体不承重；②M25 双轴口径（|R−G|≤18 × B−R≥+6 × mean>100）61.0% 主轴全过阈 = 紫端判据的自洽实证；③GLM 10m 自注「偏白天空背景 + Shaded 渲染压低饱和度」——环境读向修正。蕾/花深浅对比 6m 不可辨 = 朵级亚像素弱表达位（mume 蕊 0.002% 同位纪律记档，SDF 域存在性归材质测试锁）。

### 校准轮判定：零轮

树高锚一次锚准（4.183/4.241 ⊂ ±2%）+ 全数值锚带内（fill 0.2529 / bf/tf 1.718 / median 23 ∈ [22,36] / M25 61.0 落带）+ 身份读向 PASS + 两仲裁收敛——无校准触发条件。**每序朵数 median 23 维持**（照片带 25–40 下沿的工程权衡：与锥形比 bf/tf>1.5 三目标冲突——锥形身份锚〔FOC subpyramidal 直证〕优先；4m 帧「密集碎粒堆积」密度观感成立）记档归族门密度项。

## console 四段验证（取证脚本全程回读——零错误零警告）

- **段 1 加载**：`navigate → __lagerstroemia 就位（金丝雀 canary ✓）`——`console: []`。
- **段 2 静态取证**：mount(default)/mount(blossom)/mountCards/mountSlots/mountLevels 五模式 + freezeTime + view 系——零错误零警告。
- **段 3 转台**：五模式各 turntable(0.3) ≥2s 旋转段（单树/双卡/转台重挂收集）——零错误零警告。
- **段 4 卸载**：五模式 unmount + dispose 成对拆除——零错误零警告。
- 全程回读 `window.__t0137log`（console.error/warn 拦截）= `[]` ✓（证据：`/tmp/t0137-visual-result.json` 的 `console: []` 字段——取证脚本返回值原样落档）。

## 注册面接线（3c 代码面——asset + Stage + 七件增行 + Stage 测试收口）

| # | 文件 | 增量 |
|---|---|---|
| 1 | `src/runtime/procedural/assets/asset_tree_lagerstroemia.asset.ts` | **新建**（双 preset + LOD 三档 + presetSplitsGeometry 第七消费者 + tri 28432 = 皮 22402 + 叶卡 3015×2 + proceduralProfile h 3.6–5.0 / w 3.6–4.6 实测带 + swatch 经 ANCHORS import 零手写十六进制） |
| 2 | `src/runtime/procedural/tree/lagerstroemia/lagerstroemiaStage.ts` | **新建**（micromalus 同构 586 行级——mount/mountCards/mountWindDemo/mountSlots/mountLevels/view 系 + VIEW_TARGET_Y 2.8 惯例档） |
| 3 | `src/app/bootstrap.ts` | `__lagerstroemia` 注册 + DEV 挂载 + dispose（+34 行） |
| 4 | `src/runtime/procedural/tree/broadleafCanopyMaterials.ts` | CANOPY_SPECIES 第 25 树种行（风动 10 常数自 LGR_WIND 转写：hash 115.917/6.7 + 86.711/8.1 去相关 + 高度锚 0.23810=1/4.2；变奏/透射自 LGR_LEAF_HEAD/DEFAULT_TRANSLUCENCY 直录 hueK 5.831/luma 0.91+0.13/trans 0.55+0.45×(7.413+0.49)/透射 0.32×(0.55,0.9,0.35)——**卡间透射首次随卡分叉记档：blossom 花域 0.12 弱档 vs 叶域 0.32，canopy 单式取 default 叶档**）+ CROWN_PRESETS 双卡两行（default→`ANCHORS.leaf` / blossom→`ANCHORS.crownBlossom`——紫端首例行）+ 表头 24→25 |
| 5 | `src/runtime/procedural/tree/broadleafCanopyProxy.ts` | CANOPY_SPECIES 第 25 行（profiles + buildLow，preset 固定 'default'；`as LagerstroemiaShapeProfile` 收窄同先例行；表头 23→25 连带补正 013.6 漏更） |
| 6 | 快颤档 | default 零花卡 → canopy 单式取叶档混频第二参（FLUTTER_TIER = 1，任务书裁定 1——cerasifera 镜像第四例；花序卡快颤中档幅值同 5mm 序轴硬无放大、频率差 ≤2 rad/s 不可辨记档） |
| 7–9 | Stage 测试新件 + 七注册测试计数 + 取证目录 | `lagerstroemiaStage.test.ts`（25 测）/ 计数七文件 / 本目录 |

测试计数七文件 +1/+2 行：broadleafCanopyMaterials 24→25（keys 72→**75**〔25 树种 × 3 角色〕/ **冠色唯一 24——25 树种仍唯一例外同绿对（spectabilis↔micromalus 0x6aa14d；紫薇 0x55924d 全仓零碰撞核验通过、无第三撞值**）/ CROWN 锁 22→23 + 新增花木族第七例色锚 it）；broadleafCanopyProxy 24→25（SPECIES_BUILDERS 同步增行 + canopy 形态比互异 25）；treeCanopyChain 24→25；assetTaxonomy 43→44（broadleaf 19→20 main 线）；assetColorPresets 43→44 + CROWN 锁 22→23 + broadleaf 19→20；bootstrap 资产清单 + 'asset_tree_lagerstroemia'（字母序 koelreuteria↔ligustrum 间）；phase1 +43→+44 + procedural 清单增行。

定向自跑（本会话）：Stage 25 测 + 既有紫薇四件 110 测零回归 + 注册面 96 测 = **全绿** + `npm run typecheck` 零错 + `npm run check:layers` 767 文件过（全量 npm test 归主代理三门槛）。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npx vite --port 5173 --strictPort &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 并排 + 8 槽 + 三档 + 转台 console + 金丝雀）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.7/tools/t0137-visual.mjs
# 3) 近帧对 + 外壳帧
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.7/tools/near-frames.mjs
# 4) 覆盖量化（双模式——紫红系双轴口径）
node docs/acceptance/t013/013.7/tools/crownband-lagerstroemia.mjs docs/acceptance/t013/013.7/empty.png docs/acceptance/t013/013.7/baseline-blossom.png blossom
node docs/acceptance/t013/013.7/tools/crownband-lagerstroemia.mjs docs/acceptance/t013/013.7/empty.png docs/acceptance/t013/013.7/baseline.png default
```

注：`t0137-visual.mjs` 等待循环修正 013.6 同位缺陷（`!evalJs('typeof …')` 对字符串 "undefined" 恒假不等待——改为 `!== 'object'` 实等待；冷编译首跑曾因此 TypeError，vite 热后 013.6 版可偶通——本工具修正记档，013.6 工具文件不动归主代理知悉）。

## 取证机位能力缺口评估（3c 记档，归族门——Stage 模块头同源记档）

- 第 4 语言冷灰变体 = 平滑基 + 剥落斑**色块**系统（斑域噪声 + 双色，非横纹带场）→ 无「干侧显纹需低机位」能力缺口（缺口 D 维持榉树单例；mume/spectabilis/micromalus 同判——剥落斑为中距可辨色块档较横纹更近可读）。
- 小枝绿转微红门控带 1.96–2.94 / 2.94–3.92m（LGR twig 域，4.2m 锚等比）在视心 2.8 取景域内可拍。
- 圆锥序卡序级（锥形剪影 + 主轴列）与朵级（六瓣皱波/长爪/蕊 fringe/心深缘浅）在 M25 主方位中距直接可辨——Stage 低目标机位能力本轮不补（同 013.1–013.6 口径，归族门 011.13 收口）。

## 契约缺口记档（归族门/主代理，非阻塞——Step 4 终态）

- **紫端系带首数据点**：blossom 61.0 vs [0.60, 0.80] 落带下缘近邻——**Step 4 裁定维持带与配比**（落带成立 + 面积账缺口方向同 013.6 + 外缘层设计语义）；**紫系带与白系 [0.75,0.90] / 粉系 [0.70,0.90] 三带分立**——族门横向复核项（带与口径成对标定第四实例证）。
- **每序朵数 median 23**（3b 遗留权衡）：**Step 4 裁定维持**——照片带 25–40 下沿的工程权衡（锥形比 bf/tf>1.5 优先——FOC subpyramidal 直证身份锚），4m 密度观感成立；记档归族门密度项。
- **卡间透射首次随卡分叉**（blossom 花域 0.12 vs 叶域/default 0.32）：canopy 单式取 default 叶档（快颤取叶档同判——观距不可辨档差记档取舍）；若族门后续资产普遍分叉，canopy variation 表或需 per-preset 透射位（结构性候选，非本任务阻塞）。
- **判读协议纪律项（Step 4 新增）**：「中距叶卡硬边/绿色矩形」读向四帧复现 + 双对照组同读向——伪缺陷三度复现（013.5/013.6/013.7），**后续成员 Step 4 判读协议应前置加载对照组帧**（同类误报免重复仲裁）；像素统计工具 leafpix（绿区纹理量化）可复用归 013.1 tools。
- **Mid/Low 档 w/h 涌现 0.831–0.847 微越 High 锁带 [0.85,1.05] 下沿**（3a 记档）：High 档锁带口径先例维持 + Low 壳卡半幅/Mid 弦近似水平跨收缩成因记档——族门档间剪影一致性项。
- 既有族级缺口重申适用：散布 provideSource 不携 preset → 散布实例恒 default 绿叶相（物种表 crownColor 0x55924d 兜底）；花叶同放型覆盖带与口径成对标定（013.5 引出族门复核项——本资产紫端带为新增第四实例证）。
- 无其他新增契约缺口：presetSplitsGeometry（第七消费者）/ preset 池键 / CROWN_PRESETS 双卡两行 / mount* 句柄面均先例直接消费。
