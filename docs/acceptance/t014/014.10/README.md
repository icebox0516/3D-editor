# T014.10 栀子（asset_shrub_gardenia）取证目录

> 状态：**Step 4 取证收口（2026-10-15）——判读结论 ✗ 阻塞**：**朵级白花卡全机位零可见渲染**（观花身份轴 FAIL，见「缺陷记档」）；身份其余轴通过/记档，校准护栏不适用（非参数级问题——alpha 求值链结构性缺陷，按 spine §4 上收处理）。

## 环境（SOP §4.1 同环境）

NVIDIA RTX 2080 Ti（ANGLE D3D11 vs_5_0/ps_5_0）/ Chromium（agent-browser 0.27.0 通道）/ WebGL2 / 1920×1080 视口 / day 预设固定灯光（`__envProbe.setPreset('day')` 产品路径钉死）/ freezeTime 冻结风相位（冻结钟面会话内恒定——`TimeUniformService.freeze()` 后未解冻，双帧稳定性实测 crown 0 diff）。**金丝雀：主视口 canvas 1292×712 ≈ 主视口可信**（三渲染器拓扑最大 canvas = 主视口；小地图 200×140 / 轴指示器 88×88 已识别分离——tools/canary.json）。

## 帧清单（M8 档 7m/35°/8°〔gardeniaStage VIEW_DISTANCE 实数〕+ day 固定灯光 + freezeTime）

| 帧 | 机位 | 说明 |
|---|---|---|
| empty.png | M8（7/35/8） | 空场基线（unmount 后） |
| baseline.png | M8 + freezeTime | **default 盛花身份卡基线**（像素量化帧） |
| baseline-foliage.png | M8 + freezeTime | foliage 纯叶卡（绿覆盖/白轴差分帧） |
| cards-5m.png | viewCards（5m） | 双卡并排 A default ∥ B foliage（同 seed 同骨架） |
| slots-11m.png | viewSlots（11m/16°） | 8 槽全景（4×2 网格 spacing 3m） |
| levels-8m.png | viewLevels（8m/16°） | 三档 high/mid/low 一字排开 |
| near-3m.png / near-foliage-3m.png / near-3m-empty.png | 3m 近帧 | 朵级判读主帧（任务书位 8）双卡 + 同机位空场 |
| near-2m.png / near-2m-foliage.png / near-2m-empty.png | 2m 超近帧（2/35/4） | 花构型判读位（六裂旋转/冠管/黄柱头）双卡 + 空场 |
| probe-high-el.png（+empty） | 3m/35°/**40°** | 疑点帧：高仰角俯视（外向仰面卡的正面位） |
| probe-topdown.png（+empty/foliage） | 2.5m/35°/**80°** | 疑点帧：近顶视（花面投影最大化位） |
| probe-hug-flower.png | 距花卡 18cm 正对其法线 | 疑点帧：单卡贴脸仲裁 |
| probe-camellia.png（+empty） | camellia M14（14/35/8） | 先例对照帧：同构花卡机制在本构建正常渲染的证伪对照 |
| probe-magenta.png / probe-allforce.png / probe-noa2c.png / probe-nofade.png | 3m 近帧 | 仲裁帧：SDF α 强制 / 全输入强制 / A2C 排除 / fade 排除（注入载荷归 tools/flower-probes/） |

## Step 4 判读（像素量化为准、VLM 仅导航；校准 0 轮——缺陷非参数级不适用）

| 位 | 帧 | 判定 | 要点 |
|---|---|---|---|
| 身份·白花（观花子域白花首例） | 全机位 + 卡间差分 | **✗ 阻塞** | **朵级白花卡零可见渲染**：净白轴 M8 ≈3px / 3m ≈6px / 2m ≈4px / 顶视 ≈1px；卡间差分（default−foliage 同机位同骨架）花卡位置 51–58% 呈**透空天空**、34% 绿（白花应占 ≈46% 卡面积——JS 移植 SDF 数学实时卡数据 45.9% 均值覆盖）；18cm 贴脸正对花卡仍 1 暖像素。缺陷隔离链见「缺陷记档」 |
| 身份·绿叶幕 | baseline 双卡 | **PASS** | 常绿叶幕两卡同绿：绿支 53.0% ∥ 52.7%（≈3,648/3,651px），greenMean g−r 42.5/42.6 ↔ 叶锚 #41723a g−r **49** 方向一致（「上面亮绿」FRPS 端） |
| 身份·时序（双卡惯例） | cards-5m | **PASS** | default 盛花 ∥ foliage 纯叶 1:1 置换守恒（1891 叶+14 花 = 1905 叶，双卡几何互异·presetSplitsGeometry）；卡间差分仅 912–4,196px（花位置换带），骨架逐位同源 |
| 身份·株型 | baseline + VLM 双读 | **疑点记档** | M8 VLM 读「细干疏朗丛」vs 3m VLM 读「dense leafy mound」——小目标 VLM 读向分歧（014.8 先例同款风险）；crown 带实体度低（selfBox 3.3 含底影带，冠带行 360–479 实体 ≈17%）。判读输入保留归族门复核，不作本轮阻塞（朵级缺陷主导修复后一并复验） |
| 身份·皮两段 | 近帧 + 量化 | **记档未深验** | 枝龄两段门控（嫩绿 ↔ 老灰）几何/材质面在位（余项 46% 含枝干透现），近帧 VLM 未给出可辨读向——非阻塞记档 |
| M8 朵级读数 | baseline 像素量化 | **限制记档（缺陷性）** | vs cercis「族内最小花档物理天花板」限制记档——本资产 5–8cm 花径 @M8 物理投影 ≈8px/朵 ×14 朵应有数百白像素，实测 ≈0：**非物理天花板，为渲染缺陷**（见阻塞项） |
| 白花远读 crownBlossom | 远帧 | **记档待复验** | 冠色行承载位（裁定 8/9 分层）因朵级缺陷未验证——修复后复验 |
| LOD | levels-8m | **PASS** | 三档递减连续（high 1905 / mid 1076 / low 321 卡）；Mid 花位恒入选（14 = 14）✓；Low 花面壳卡保留（9）✓ 双卡几何互异第六例 |
| 8 槽 | slots-11m | **PASS（stats 口径）** | 零异常个体；花卡逐槽 8/23/10/21/26/15/18/14 全 >0（计 135） |
| console | tools 双 dump | **PASS（资产基线）** | 资产基线程序 console-dump.txt + errors-dump.txt **均 0 字节**（覆盖五段转台 GLSL 冒烟 + 影 pass 深度链）——零错误零警告；探针注入程序另见 X4008 warning ×3（**诊断注入产物非资产缺陷**，分开记档） |

## 像素量化读数（tools/coverage-gardenia.mjs——empty 差分掩膜 d≥10 + 蓝主导护栏；白轴 = 高亮低饱双阈信号窗 mean≥185 ∧ spread≤75，位 9 白花口径）

| 口径 | 值 | 对照 |
|---|---|---|
| M8 default 白轴 | **1.0%**（66px——冠带仅 7px + 底带 59px 地面高光〔行带护栏分离〕） | **净白差（default−foliage）= 66−63 = 3px ≈ 0**——白轴信号窗与行带剖面双护栏下花人口为零 |
| M8 foliage 白轴 | 0.9%（63px 同底带位） | 高光/帧底结构性人口（双帧抵消项） |
| M8 绿支 | default **53.0%** ∥ foliage 52.7% | greenMean g−r +42.5/+42.6 ↔ 叶锚 +49 方向一致 ✓ |
| 3m 白轴 | default 1.2%（469px）∥ foliage 1.2%（463px） | 白均值青相 (184,216,211) = **透空天空人口**；净差 6px ≈ 0 |
| 卡间差分花位着色 | M8 912px / 3m 1,886px / 2m 2,666px / 顶视 4,196px | default 帧花位 **coolWhite 51–58% + green 33–43% + warmWhite 0–4px**——花卡不产白像素（arb-cards-diff.mjs） |
| 对照预期 | JS 移植 SDF（实时卡 uv/相位/s 数据）：均值 **45.9%** 覆盖（逐卡 22.8–58.8%） | 数学正确性锚——GPU 求值与源码数学背离（见缺陷记档） |

## stats 快照（tools/stats-*.json——与测试锁逐位一致）

default：皮 3,180 tri + 卡 1,905（**花 14 / 伴生叶 1,891** → 3,810 tri；总 6,990 = meta 锁定账目）；foliage：皮 3,180 + 全叶 1,905（1:1 置换守恒 ✓）；双卡并排：皮 6,360 + 卡 7,620；8 槽：皮 25,440 + 卡 16,027（花 135 / 叶 15,892，逐槽 679–889）；三档：high 1,905 卡（花 14）/ mid 1,076（花 14——Mid 花位恒入选）/ low 321（花 9——花面壳卡）。

## 缺陷记档（✗ 阻塞——上收 park-shader-agent）：朵级白花卡零可见渲染

**现象**：default 卡 14 朵花卡在任何机位（M8/3m/2m/40°/80°/18cm 贴脸）不产可见白像素；花卡屏幕位置呈透空（天空/叶后景）。

**隔离链**（全部本会话实测，载荷归 tools/flower-probes/）：

1. **几何 ✓**：live 网格直读——14 卡、宽 5.7–7.8cm（花径工程主域 5–8cm ✓）、外冠壳位（y 0.88–1.15m 冠周）、仰角 32–55°（外向仰面 ✓）、uv v∈[3.0,5.95] 花域 ✓ u=逐卡相位 ✓（probe2/3 号载荷）。
2. **材质路由 ✓**：编译着色器源 dump 验证花域分支（`vUv.y >= 3.0`）与 vCardNrm/vTreePos 接线在位（dumpSDF/probeVS 号）；**强制 `diffuseColor.a = 1.0` 后花卡全四边形渲染**（probe-magenta：447+ 紫像素 = 卡面积量级正确）——分支执行、卡可渲染。
3. **SDF 数学 ✓（JS 侧）**：gardFlowerAlpha/gardFSite 逐式移植 + 实时卡数据 → 均值 45.9% α≥0.5 覆盖；同构机制（位点阵 + s 重建 + cos6θ）在 **camellia 同构建同会话渲染正常**（probe-camellia：红轴 2.5% @M14）——资产特有缺陷。
4. **逐项排除**（每项独立注入探针，差分 vs 未修改 3m 帧）：fade dither 门（probe-nofade：0px 变化——vFadeOut=0 恒不触发）/ alphaToCoverage（probe-noa2c：仍无花）/ 存在位 gardFPresent=1（probe-present：无花）/ 行移位 gardFRh=0.5+present+bud 三强制（probe-bundle：19px）/ 横向重建 s=−4.48 常量（sfix2：无花）/ 点距 d=0.2（probe-dforce：13px）/ **全输入常量强制 t=4.5+ph=0.25+s=−4.48+rh=0.5+present=1+bud=0（probe-allforce：0 白像素）——按源码数学该强制组应整卡 α=1**。
5. **唯一使花卡渲染的干预 = 绕过 SDF α 直接强制 diffuseColor.a**；全部输入级强制无效 ⇒ **GPU 对 gardFlowerAlpha 的编译求值与源码数学背离**（疑似求值链 NaN 传播 → alphaToCoverage 零覆盖灭片）。
6. **佐证**：探针注入程序编译期出现 HLSL `warning X4008: floating point division by zero`（console-dump-post-probes.txt，3 次）——与除法下溢产 inf/NaN 假设一致（基线程序编译干净，该 warning 为诊断注入程序产物）。
7. **修复方向**（供 3b 执行者）：重写/简化花 SDF 求值链——嫌疑点：复数幂链 z²/z³ 的 `(r²)³` 归一（1e-6 下限在 float32 FTZ 下 1e-18 下溢为零除）、`pow(gardFPet, 0.72)` 对 inf/负底行为、`gardFRr = gardFD / gardFRb` 无下限守卫；修复后以本目录 tools 复验白轴读数（预期 M8 净白升至数百像素量级）。

## 工具（tools/）

- `coverage-gardenia.mjs`——白花口径双帧覆盖量化（高亮低饱双阈信号窗 + 行带剖面护栏；用法见文件头）
- `arb-cards-diff.mjs`——卡间差分花位仲裁（default ∥ foliage 同机位逐像素）
- `arb-bright-clusters.mjs`——亮团簇扫描（连通域定位）
- `arb-zoom-crop.mjs`——植株区放大裁剪（014.9 派生）
- `t01410-capture-cli.sh`——出图驱动（agent-browser CLI 通道；须先起 dev server :5173，用后即停）
- `flower-probes/*.js`——缺陷隔离链的 22 个注入载荷（经 `agent-browser eval` 注入；sfix/C/nrmviz/uvviz/alphaviz/rawalpha/binalpha/final 八个早期帧已裁——结论由保留四帧 + 载荷可复现）
- `stats-*.json` / `coverage-*.json` / `cardsdiff-*.json` / `canary.json` / console·errors dump ×4——量化原始读数

## 收口门禁

本 ask = Step 4 取证（未执行三门槛——归任务收口轮）；dev server :5173 与浏览器用后即停。阻塞缺陷上收主代理派 park-shader-agent 修复后复验本表。
