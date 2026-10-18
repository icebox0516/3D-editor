# T014.10 栀子（asset_shrub_gardenia）取证目录

> 状态：**修复线闭合终判翻 done（2026-10-18）——014.10R canopy 花卡族公共缺陷修复线三公共修〔单朵卡心锚定 + alphatest fwidth 对称阈补偿 + 白瓣短波吸收〕五资产铺开：白花身份轴四机位终判全过 + crownBlossom 远读复验通过 + camellia 红轴重拉成功。真根因 = v 单位语义错配 ~3.4×（朵压扁横带 × alphatest fwidth 距离侵蚀 × 白瓣环境谱敏感三层叠加——统一解释历轮全部证据链）**。历史四轮仲裁（修复轮 ×3 + 复验轮 ×2）保留见「缺陷记档·复验轮·修复轮 3」节；修复线全档见文末「修复线记档（014.10R）」节。

## 环境（SOP §4.1 同环境）

**复验轮 2（2026-10-16 下午）**：NVIDIA RTX 2080 Ti（ANGLE D3D11）/ Chromium（agent-browser 通道）/ WebGL2 / three r0.186.0 / 1920×1080 视口 / day 预设固定灯光（单一 DirectionalLight 白 2.4 高角度 (80,120,60) castShadow + __envProbe 天空 IBL）/ freezeTime 冻结相位会话内跨重挂载可复现（复现帧 vs 拍摄帧逐位 diff=0）。金丝雀通过（tools/canary-recapture.json——主视口 canvas 1292×712 同口径）。修复工作区（两轮修复未提交，git diff 在档）；清场核验过（产品 cache key `gardenia:canopy+dither`，零探针残留）。

**复验轮 1（2026-10-16 上午）**：同环境同口径；金丝雀 tools/canary-recapture.json（覆盖写）；修复 1 工作区（四守卫）。

**上轮（2026-10-15，Step 4 取证）**：同环境；金丝雀主视口 1292×712（tools/canary.json，三渲染器拓扑分离识别）。

## 帧清单（M8 档 7m/35°/8°〔gardeniaStage VIEW_DISTANCE 实数〕+ day 固定灯光 + freezeTime）

四机位帧组（empty/baseline(-foliage)/near-3m(-foliage,-empty)/near-2m(-foliage,-empty)/probe-topdown(-foliage,-empty)）为**复验轮 2 重拍覆盖**（2026-10-16 14:35–14:36，冻结相位口径与原始轮一致）；其余帧为历史在档。

| 帧 | 机位 | 说明 |
|---|---|---|
| empty.png / baseline.png / baseline-foliage.png | M8（7/35/8） | 空场基线 + default 盛花身份卡基线 ∥ foliage 纯叶卡（像素量化帧） |
| cards-5m.png | viewCards（5m） | 双卡并排 A default ∥ B foliage（同 seed 同骨架）〔历史帧〕 |
| slots-11m.png / levels-8m.png | viewSlots（11m/16°）/ viewLevels（8m/16°） | 8 槽全景 / 三档一字排开〔历史帧〕 |
| near-3m.png / near-foliage-3m.png / near-3m-empty.png | 3m 近帧 | 朵级判读主帧（任务书位 8）双卡 + 同机位空场 |
| near-2m.png / near-2m-foliage.png / near-2m-empty.png | 2m 超近帧（2/35/4） | 花构型判读位双卡 + 空场 |
| probe-high-el.png（+empty） | 3m/35°/**40°** | 疑点帧：高仰角俯视〔历史帧〕 |
| probe-topdown.png（+empty/foliage） | 2.5m/35°/**80°** | 疑点帧：近顶视（花面投影最大化位） |
| probe-hug-flower-recapture.png | 「18cm」正对花卡 | 复验轮 1 贴脸仲裁帧〔勘误：实为 minDistance 2.0 钳位正法线 2m 视角——见缺陷记档·复验轮〕 |
| probe-hug-card14-18cm.png / probe-hug-card2-18cm.png | **真 18cm** 正对（minDistance 临时降 0.05，拍后恢复） | 复验轮 2 开朵正对仲裁主帧：卡 14（N·L 0.91）与卡 2（N·L 0.74 · cov 70.8% 开朵） |
| probe-hug-noshadow.png / probe-hug-foliage-recapture2.png / probe-hug-flower-recapture2.png | 正对位 | 复验轮 2 仲裁帧：castShadow 关断 / 同位叶对照 / 2.0m 钳位帧（协议勘误标记） |
| probe-camellia.png（+empty） | camellia M14（14/35/8） | 先例对照帧：同构花卡机制在本构建正常渲染的证伪对照〔历史帧〕 |
| probe-magenta.png / probe-allforce.png / probe-noa2c.png / probe-nofade.png + probe-petviz-*.png / probe-a1keep.png / probe-a2coff.png / probe-a2cviz.png / sp-*.png | 3m 近帧 | 原始轮/复验轮 1 仲裁帧（注入载荷归 tools/flower-probes/；petviz/a1keep 等 6 载荷 + 读数 petviz-read.json） |
| arb-r3-*.png ×25 | 各机位 + env-off + lightviz/uvraw/reflower/const 探针位 | 修复轮 3 范围仲裁与机制定位帧（env-off 对照 / 花域属性掩膜 / 光照链逐因子 / camellia 对照——读数 arb-r3-arbitration.json） |

## Step 4 判读（像素量化为准、VLM 仅导航；校准 0 轮——缺陷非参数级不适用）

| 位 | 帧 | 判定 | 要点 |
|---|---|---|---|
| 身份·白花（观花子域白花首例） | 全机位 + 卡间差分 + 修复线四机位终判 | **PASS（2026-10-18 修复线终判翻案）** | 三公共修后：顶视净白差 **439px**（修复前 36px——12.2× 达数百级物理预期）+ 白轴均值暖白 r−bl +45.2；3m/2m cardsdiff warm **120/183px 成片**（修复前 7/11px）+ warmMean r−b +44~45 空间聚类与 14 花卡投影带吻合；18cm 真贴脸帧（near 协议修复后）VLM「暖白清晰可辨 + 黄色盘状柱头」；3m 主判读帧 VLM「12–15 朵乳白浅奶油非冷白、花色接近真实栀子花」（朵数与几何账吻合）。〔历史四轮阻塞与仲裁链保留于下文缺陷记档——最终定性 v 单位错配公共缺陷，修复线闭合〕 |
| 身份·绿叶幕 | baseline 双卡 | **PASS（上轮在档未复跑）** | 常绿叶幕两卡同绿 53.0% ∥ 52.7%，greenMean g−r 42.5/42.6 ↔ 叶锚 49 方向一致；本轮信息读数同构（52.8% ∥ 53.0%，g−r 42.3/42.4——量化顺带产出，非复验轴） |
| 身份·时序（双卡惯例） | cards-5m | **PASS（上轮在档未复跑）** | 1:1 置换守恒在档；本轮信息读数：卡位置换带总量三轮同构（902→944 / 1905→1828 / 2686→2648 / 4251→4318）——修复 2 理论零视觉差于叶幕成立 |
| 身份·株型 | baseline + VLM 双读 | **疑点记档（维持，归族门）** | M8 VLM「细干疏朗丛」vs 3m VLM「dense leafy mound」分歧；判读输入保留族门复核（朵级缺陷主导修复后一并复验） |
| 身份·皮两段 | 近帧 + 量化 | **记档未深验（维持）** | 枝龄两段门控几何/材质面在位；近帧无可辨读向——非阻塞记档 |
| M8 朵级读数 | baseline 像素量化 | **解除（2026-10-18 修复线）** | 原「净差 12px 远低于物理预期 = 渲染缺陷」已由修复线闭合；修复后 default 侧白轴 89–98px ≈ 理论 112px 的 80%+（遮挡后合理）；M8 coverage 净差口径受 foliage 侧高光残值跨会话漂移污染（±50px）——族门以 cardsdiff warm/cool 支为主读数记档 |
| 白花远读 crownBlossom | 远帧 | **PASS（2026-10-18 修复线复验——遗留观察项③关闭）** | 冠区（bbox 上 2/3）白轴净差 33px 6.5:1 暖白（default 39px mean r−bl +36.4 ∥ foliage 6px 冷白）+ 净差全落冠区与 14 花卡外冠壳位几何账一致 + 冠区 3× 放大 8–10 暖白圆点 vs foliage 对照缺失（真实花朵非高光伪影）+ 混相位移方向与 crownFoliage→crownBlossom 锚一致；人眼级 @7m 白雾不可辨 = 14 朵疏布物理天花板（归族门记档非缺陷——远近分层语义与五先例一致） |
| LOD | levels-8m | **PASS（上轮在档未复跑）** | 三档递减连续 + Mid 花位恒入选 + Low 花面壳卡（D31 不重跑） |
| 8 槽 | slots-11m | **PASS（stats 口径，上轮在档未复跑）** | 零异常个体；花卡逐槽全 >0（计 135）；本轮 stats-default-recapture 与锁逐位一致（皮 3,180 / 卡 1,905：花 14 + 叶 1,891） |
| console | tools 双 dump | **PASS（资产基线，复验轮 2 复跑）** | console-dump-final.txt + errors-dump-final.txt **均 0 字节**（覆盖五段转台 GLSL 冒烟 + 影 pass 深度链，本轮零注入）——上轮 -final 内 a1keep 自误报错为取证工具 v1 产物，已随本轮覆盖清除 |

## 像素量化读数（tools/coverage-gardenia.mjs——empty 差分掩膜 d≥10 + 蓝主导护栏；白轴 = 高亮低饱双阈信号窗 mean≥185 ∧ spread≤75，位 9 白花口径）

| 口径 | 复验轮 2（2026-10-16 下午） | 复验轮 1（FAIL 时点） | 原始轮（Step 4） |
|---|---|---|---|
| M8 净白差（default−foliage） | 79−67 = **12px** | 5px | 3px |
| 3m 净白差 | 494−453 = **41px** | 19px | 6px |
| 2m 净白差 | 561−487 = **74px** | 1px | 4px |
| 顶视 80° 净白差 | 98−62 = **36px** | 19px | 1px |
| 3m 白均值（default） | (187.2, 216.9, 211.8)——仍青相 bl−r 24.6 | (184, 215, 210) | (184, 216, 211) |
| 卡间差分 warmWhite 支 | M8 0 / 3m 7 / 2m 11 / 顶视 6px（3m 均值 (220,227,211)——仅存的暖读向样本） | 0 / 0 / 3 / 2px | 0–4px（同构） |
| 卡间差分 coolWhite 支 | 530 / 789 / 772 / 2050px（花位仍冷白/透空主导） | 519 / 840 / 770 / 2100px | 51–58% 透空 |
| M8 绿支 | default 52.8% ∥ foliage 53.0%（g−r 42.3/42.4 ↔ 锚 49 ✓） | 53.1% ∥ 53.1% | 53.0% ∥ 52.7% |
| 开朵正对仲裁（真 18cm） | 卡 2（开朵 cov 70.8% · N·L 0.74）：warm 0 / cool 5211px mean (150,176,177)；卡 14（N·L 0.91）：warm 0 / cool 104px mean (151,173,177) | —（「贴脸」帧实为 2m 钳位：中心 60×60 cool 315 green 2490） | 18cm 帧 1 暖像素（同钳位口径） |
| 对照预期 | JS 移植 SDF 均值 45.9% 覆盖（数学锚不变）；暖白锚 #f6f3ea (246,243,234) mean 241 | 同左 | 同左 |

## stats 快照（tools/stats-*.json——与测试锁逐位一致；复验轮 2 复跑 default 一致）

default：皮 3,180 tri + 卡 1,905（**花 14 / 伴生叶 1,891** → 3,810 tri；总 6,990 = meta 锁定账目）；foliage：皮 3,180 + 全叶 1,905（1:1 置换守恒 ✓）；双卡并排：皮 6,360 + 卡 7,620；8 槽：皮 25,440 + 卡 16,027（花 135 / 叶 15,892）；三档：high 1,905 卡（花 14）/ mid 1,076（花 14）/ low 321（花 9）。

## 缺陷记档（✗ 阻塞——上收 park-shader-agent 回炉）：朵级白花卡冷灰蓝（直射光零贡献）

**现象**：default 卡 14 朵花卡在任何机位不产可见**暖白**像素；花卡白系人口恒为冷灰蓝（原始轮「透空天空」读向为冷白与天空混淆所致——复验轮 1 a1keep 已证花瓣实际在渲染，唯冷）。

**隔离链**（全部本会话实测，载荷归 tools/flower-probes/；第 4/5/6 条已由复验轮 1 勘误——增补标注，历史保留）：

1. **几何 ✓**：live 网格直读——14 卡、宽 5.7–7.8cm、外冠壳位、仰角 32–55°、uv 花域 ✓（probe2/3 号载荷）。
2. **材质路由 ✓**：编译着色器源 dump 验证花域分支与 vCardNrm 接线在位；强制 `diffuseColor.a = 1.0` 后花卡全四边形渲染（probe-magenta 447+ 紫像素）。
3. **SDF 数学 ✓（JS 侧）**：JS 移植均值 45.9% α≥0.5 覆盖；camellia 同构建渲染正常（资产特有缺陷）。
4. **逐项排除**〔**复验轮 1 勘误**：本条「allforce 全输入强制应整卡 α=1 而 0 白像素 ⇒ GPU 求值背离」的推断不成立——petviz 活体八模式直读证明 SDF 求值链全环健康（siw 0.955 / pet 波全域 / pow 端到端 0.271 ≈ 理论 / **alpha 覆盖 44.8% ≈ JS 锚 45.9%**），allforce 0 白像素为强制载荷自身的折叠伪影而非 SDF 求值问题〕：fade dither 门 0px / alphaToCoverage 排除仍无花 / 存在位强制无花 / 行移位三强制 19px / s 常量无花 / d=0.2 13px / allforce 0px。
5. **唯一使花卡渲染的干预 = 绕过 SDF α 直接强制 diffuseColor.a；输入级强制全无效 ⇒ GPU 对 gardFlowerAlpha 的编译求值与源码数学背离（疑似 NaN 传播）**〔**复验轮 1 勘误**：此结论被推翻——SDF α 求值链活体健康（见第 4 条勘误），「透空」实为冷灰蓝被检测窗并入天空读向〕。
6. **佐证 X4008 浮点除零 warning ×3**〔**复验轮 1 勘误**：X4008 为诊断注入程序自身的编译产物，产品程序（含四守卫后）零 X4008；除零-NaN 假设与冷相无因果〕。
7. **修复方向**（原始轮供 3b 执行者——已执行两轮，见复验轮小节）。

### 复验轮（两轮反转与终判）

**复验轮 1（2026-10-16 上午，修复 1 = 材质四守卫后）——判 FAIL + 根因再定位**：

- **SDF 链活体健康**：petviz 八模式（siw/d/c6raw/pet/pow/rad/alpha）运行时覆写式直读（末段直写 gl_FragColor 绕过光照，零字面量折叠）——siw 0.9546 / pet 逐卡 min 0 max 1 med 0.45–0.58 与 JS 锚吻合 / pow 均值 0.571 ≈ 理论 / **alpha 覆盖 44.8% ∈ JS 锚带 [40,55]**；全环无 NaN 无塌零（读数 petviz-read.json）。**上轮隔离链第 4/5 条 allforce 推断作废（折叠伪影）**。
- **四守卫在位且无害**：活体产品程序 HLSL dump 四守卫全编译在位、pow 与位点阵零改写、零 X4008（petviz-hlsl-diff.json）；四机位净白差 5/19/1/19px ≈ 0——数学恒等零视觉差，判保留为求值链 total 化硬化。
- **allforce 折叠伪影勘误**：见上。
- **绕向根因定位**：活体几何直读——**花卡三角 winding·normal = −1 ×4/4**（叶卡 +1 正确）⇒ 几何前面 = 法线反侧 ⇒ DoubleSide 着色法线取反 ⇒ 直射 N·L<0 仅蓝天 IBL ⇒ 冷灰蓝。
- **a1keep 冷灰蓝样本**：仅强制 α=1 保色路——花卡位 2412px 差分冷白 916（样本 (188,208,222)/(122,145,145)/(153,209,225)）+ 绿 1178 + 暖 4——**色路暖锚正确（gardFCol = flowerWhiteLinear）而渲染端冷 ⇒ 光照端直射缺失**（此证据实为终判关键，当时归因于法线翻转）。
- **「18cm 日照面仍冷灰蓝」**：贴脸帧中心 60×60 cool 315 / green 2490〔**复验轮 2 协议勘误**：hug.js 未降 OrbitControls minDistance（2.0），0.18m 设位被钳回 2.0m 正法线视角——距离标签勘误，冷灰蓝结论不变〕。
- **A2C 次因在档**：a2cviz 变换复刻——fwidth 平滑后 α≥0.99 覆盖 24.4%（变换前 44.9%），侵蚀约半数为**次因**（不阻塞，遗留观察项）。

**修复链**：①四守卫（无害硬化保留）；②terminalFlowerOf 右手基——`w` 镜像为 facing 右旋位 + `l = axis×w`（l 方向逐位不变，v 根→尖语义保持，SDF s 由位置×法线重建统计语义不变）。

**复验轮 2（2026-10-16 下午，修复 2 后）——终判 FAIL + 根因再反转**（读数全档 tools/reverify2-pixels.json）：

- **修复 2 活体已证**：花卡 winding·normal = **+1 ×8/8**（修复前 −1 ×4/4）；清场核验零探针残留；四机位帧冻结相位逐位可复现（diff=0）。
- **净白差/warmWhite 未恢复**：净白差 12/41/74/36px（高于噪声底但 2m/3m 未达数百级）；卡间差分 warmWhite 0–11px；3m 白均值仍青相 (187.2,216.9,211.8)。
- **开朵正对仲裁（真 18cm，minDistance 临时降 0.05 拍后恢复）**：卡 2（JS 移植判开朵 cov 70.8% · N·L 0.74）500×500 中心 **warm 0 / cool 5211px mean (150,176,177)**——开朵 limb 冷灰蓝；卡 14（N·L 0.91 全场最强日照位）同判（warm 0 / cool 104px (151,173,177)，盘面绿主导团块 = 蕾相/萼罩位）。
- **跨修复不变性**：同协议 hug 中心 60×60 冷均值修复前 (195,210,233) → 修复后 (196,211,233)——**花色与绕向翻转完全无关**。
- **阴影链排除**：castShadow 关断仲裁帧仍冷 (205,219,240) warm 0（拍后已恢复）。
- **投影采样**：2m 帧 14 花卡中心投影逐盘采样合计 ~17k px——warm = 0。
- **终判根因**：**直射日光对花卡片元的贡献系统性为零，与绕向/阴影/SDF 均无关**。工作假设（供下轮一步仲裁）：canopy 网格整体（叶+花）或均未收到直射光——白瓣暖锚 × 仅蓝天 IBL ⇒ 冷灰蓝；叶绿 × 冷环境 ⇒ 仍绿（缺陷被叶色掩盖）。上轮 a1keep 冷白样本与此完全一致。**修复方向：排查 canopy 材质直射光响应链（注入后 lights_fragment_begin 消费的法线/几何链实效，或花域/卡域对直射项的系统性置零）；一步仲裁建议：临时关 __envProbe 仅留 DirectionalLight 观察白瓣是否转暖/全黑。勿再停留在绕向/阴影/SDF 层。**〔**修复轮 3 勘误**：本终判被推翻——直射光链逐因子读回全健康，「直射零」读数为线性空间直读 + sRGB 阈值分类伪影（叶 albedo 线性 0.05–0.15 直射后 8bit 均值 <30 归 black 类）+ hug 定位 ~51px 投影偏差 + 静态投影未含风位移致取样混入背景；真实机制见修复轮 3 小节〕

### 修复轮 3（2026-10-16 晚，park-shader-agent）——仲裁终判 B：公共面，停修上收（读数全档 tools/arb-r3-arbitration.json + arb-r3-*.png ×25 + lightviz 探针）

- **范围仲裁（env-off 只留 DirectionalLight + 花域属性掩膜逐像素读）**：gardenia 2m 产品帧 44,512 花域属性象素（uvraw 探针 B=step(3,attrV) 掩膜 + 空场差分）中 44,165（99.2%）冷相 b−r +36~+60，色值带 (129,154,189)→(202,216,238) ≈ **天空族色（天空本征 b−r≈+41）——花卡象素 = 天空幽灵**；**camellia 3m 产品帧同判**（50,070 花域象素 99% 冷相、仅 138 红象素；VLM 目检红花呈 "faint pinkish specks, washed-out semi-transparent" 幽灵态）。**「camellia 渲染正常」历史先例证伪**：历轮整帧红类 (143,93,50)×16k px 与探针帧逐位相同 = 地面/园路贴面（非 canopy 象素），非红花。
- **直射光链逐因子验证（lightviz 运行时覆写探针，零折叠）**：光色 R=directionalLights[0].color.r/2.4→1.0 ✓ / 方向 |direction|≈1.0 ✓ / **N·L（geometryNormal 实效）0.94–0.98** ✓（修复 2 绕向实效正确）/ manual 逐式复算与 directDiffuse 读回一致 ✓ / castShadow 关断（379,705px 差异证生效）花卡区读数不变 ⇒ 非阴影链 / camellia 同构探针同健康。
- **花卡管线四层健康复核**：几何（14 卡 84 花域顶点 uv v∈[3,5.95] JS 直读+投影双验 ✓）/ 域路由（uvraw：花域分支确实执行 ✓）/ 色公式（编译常量暖白 vec3(0.92158,0.89627,0.82279) + reflower 末段逐式重算一致 ✓）/ 无片元后选择性蓝化通道（整 canopy 强制暖白 const 探针无异常 ✓）。
- **真实机制**：花卡在产品视距下**有效渲染覆盖率近零，可见输出由背景天空（+微弱蓝天 IBL envIntensity 0.15）主导**——白瓣暖锚 × 透空 = 冷灰蓝、红瓣暖锚 × 透空 = 淡粉幽灵（两资产同判）。
- **剩余两候选机制（修复面不同，均公共面——camellia 同构建同消费）**：① **site 横向重建错位**——gardFSpread(vTreePos, vCardNrm)（方案 A 平移不变 lattice）与几何实际挂点位错位 ⇒ 卡窗落在 lattice 空位 ⇒ 整卡 α≈0；与 petviz「覆盖 44.8% 健康」自洽（JS 移植锚用同 spread——锚与 GPU 同错；blob 掩膜循环论证；平移不变统计）——复验协议三件套（blob 掩膜/平移不变统计/同源移植锚）对此盲。② **A2C fwidth 距离侵蚀**——alphatest_fragment 的 smoothstep(0.5, 0.5+fwidth(a), a) 对软 SDF 场的远距侵蚀（hug 满覆盖 24.4% vs 原始 44.9%；M8 净白差 12px 与近全蚀一致；本轮 a1keep 复测因 mount 重建材质探针丢失无效，未终证）。
- **处置**：两候选均超出本会话 gardenia 资产面授权 ⇒ 依决策树 B 停修上收主代理。**上收建议**：缺陷重定性 canopy 花卡族公共缺陷（至少 gardenia+camellia，历史 camellia 验收读数需重审）；下轮一步仲裁 = site 重建对齐读数（几何挂点位 vs gardFSpread 输出逐卡对照）先于 A2C 侵蚀实验；复验协议补盲（禁 blob 掩膜单独定论）；现场已还原（envIntensity 0.15 / minDistance 2.0 / castShadow true / 材质缓存键产品态 / console·errors dump 0 字节）。

### 次因记档（遗留观察项，不阻塞）

- **A2C fwidth 侵蚀**：α≥0.99 满覆盖 24.4% vs 变换前 44.9%（a2cviz）——主缺陷修复后 M8 档放大读数可能仍低于理论值；归族门/后续可选跟进。
- hug 协议勘误（minDistance 钳位）已在帧清单与复验轮 1 小节标注；历轮「18cm」读数距离标签以 2.0m 正法线口径理解。

## 工具（tools/）

- `coverage-gardenia.mjs`——白花口径双帧覆盖量化（高亮低饱双阈信号窗 + 行带剖面护栏；用法见文件头）
- `arb-cards-diff.mjs`——卡间差分花位仲裁（default ∥ foliage 同机位逐像素）
- `arb-bright-clusters.mjs` / `arb-zoom-crop.mjs`——亮团簇扫描 / 植株区放大裁剪（014.9 派生）
- `t01410-capture-cli.sh`——出图驱动（agent-browser CLI 通道；须先起 dev server :5173，用后即停）
- `t01410-recapture.sh`——复验轮出图驱动（四机位帧组 + 清场核验 + console 冒烟；复验轮 2 复用）
- `flower-probes/*.js`——隔离链/定位链注入载荷（petviz/a1keep/a2coff/a2cviz/same-phase/hlsl-capture 等；复验轮 2 **零注入**——根因仲裁全部经活体只读 + 相机位 + 像素读完成）
- `petviz-analyze.mjs`——petviz 帧读回 + JS 移植 SDF 锚（复验轮 2 复用其 site/flower 移植判定逐卡蕾/开朵相位与覆盖）
- `stats-*.json` / `coverage-*.json` / `cardsdiff-*.json` / `canary(-recapture).json` / console·errors dump ×4 / `localization-recapture.json`（复验轮 1）/ `reverify2-pixels.json`（复验轮 2）/ `arb-r3-arbitration.json` + `arb-r3-{canary,console-dump,errors-dump}`（修复轮 3）——量化原始读数

## 收口门禁

本 ask = Step 4 取证 + 复验轮 ×2 + 修复轮 ×3 + **修复线 014.10R（2026-10-17/18——Step 1 一步仲裁 + Step 2–3b 三公共修五资产铺开 + Step 4 终判补拍）**；三门槛归收口 commit 主代理执行（全量 7535 基线 + 负载敏感超时单跑复核既例）；dev server :5173 与浏览器用后即停。**修复线终判（2026-10-18）：白花身份轴四机位全过 + crownBlossom 复验通过——014.10 翻 done（视觉门证据齐）。**

## 修复线记档（014.10R · 2026-10-17/18——canopy 花卡族公共缺陷闭合全档）

**环境**：同 SOP §4.1（RTX 2080 Ti / Chromium agent-browser / WebGL2 / three r0.186 / 1920×1080 / day 固定灯光 / freezeTime）；金丝雀各轮通过（step2/3b1/3b2/step4-canary.json）；console/errors dump 各轮 0 字节。**[1308] 配额中断 ×2（Step 3a 静态推演后 / Step 3b-2 src 铺开后）零证据丢失，定时续派收口。**

| Step | 结论 | 关键读数 |
|---|---|---|
| Step 1 一步仲裁（site 重建对齐——几何真值锚） | **site 排除 + 真根因发现**：14/14 卡位点在窗内、cov05 0.26–0.60 与 GPU/JS 三方一致、五资产无数值域分异 ⇒ 「卡窗落 lattice 空位」不成立；四疑点核验 = **v 单位错配 ~3.4×**（SDF 假设 1 v ≈ 0.85 卡宽 vs 近方卡实 0.34 ⇒ 朵压扁横带 5.9×1.8cm + 每卡 ~3 位点）+ 修复轮 2 右手基未横向铺开（rosa/camellia dot=−1） | tools/arb-siter-*.json（gardenia/rosa/camellia 逐卡） |
| Step 2 单朵卡心锚定（gardenia） | 锚定生效：朵心偏移 0 / 每卡 1 朵 / cov05 0.5726 / 各向同性 [0.818,1.19]；卡间差分 513/1478/2518px（恢复 100–200×）但 warm 未恢复 ⇒ 残余 A = alphatest fwidth 侵蚀（2m 存活率 15.4%——α=1 平区被 discard）+ 残余 B = 白瓣冷相（day IBL 蓝谱） | step2-anchor-gardenia.json / step2-summary.json |
| Step 3a fat 对称阈补偿 | 静态三案对比（symclamp 最优）→ 实施生效：alphaTest=0 对照被压制像素 ~85%→694px、A2C off 不变（本体排除——侵蚀在 alphatest 平滑行）；18cm 瓣缘平滑无锯齿；瓶颈转移至冷相 | step3a-static.json / step3a-summary.json |
| Step 3b-1 warm 白瓣短波吸收 | 花域白端间接光 vec3(1.8,0.7,0.16)（蜡质短波散射吸收物理叙事）：b−r 38.4→16.4、warm 支 2m 183/3m 120px、白轴 mean 210 不降、foliage 侧不动（域限定负对照）；**拍摄协议缺陷修复：camera.near=1m 吞 18cm 帧——历史「18cm」帧全为 ≥1m 弹回帧（near 临时降 0.05 拍后恢复）** | step3b1-summary.json / step3b1-recapture.sh（near 协议） |
| Step 3b-2 四资产横铺 | rosa/杜鹃/木槿/山茶全套（锚定+右手基+fat+abs 守卫 + rosa 白端 warm）；CPU 验证 701 卡全过；camellia 红轴重拉成功（真花像素空间聚类 vs 历史地面伪影双重对照）；rosa 红 338px/杜鹃 250px/木槿 83px 恢复、gardenia 不劣化；全量 7533+/7535（负载敏感超时单跑绿） | step3b2-anchor-*.json / step3b2-summary.json |
| Step 4 终判补拍 | 顶视净白差 439px（12.2×）+ 3m VLM「12–15 朵乳白浅奶油非冷白」+ 18cm VLM「暖白 + 黄柱头」+ crownBlossom 复验通过（冠区暖白 6.5:1 + 放大白点实证）；VLM 通道两步法恢复（Read 上传 CDN） | step4-summary.json / step4-crowndiff.mjs |

**遗留归族门**：①观花覆盖带五资产修复后数值重估（历史红轴读数为压扁形态所读）②M8 coverage 净差口径 foliage 漂移污染（cardsdiff 主读数）③ASP2 名义公差（瓣尖贴边 <0.6% + rho 单卡 92 最坏况）④day 预设 IBL 蓝谱全局平衡（独立观察项——白系资产 warm 层为资产面处置）。**取证协议三盲教训落 precedents/shrub.md 判读纪律行**（blob 掩膜/平移不变统计/同源移植锚不能单独定论——须几何真值对照）。
