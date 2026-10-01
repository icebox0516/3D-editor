# T013.1 Step 3c 取证落档——东京樱花（yedoensis）DEV 出图面 + 像素量化交付

> 3c 交付面（Step 4 主代理判读的量化输入）。生产链：Step 3a 几何 ∥ 3b 材质已合并（对账零偏离），本档 = 3c threejs-runtime-agent 交付。
> Spec：`docs/research/yedoensis-reference.md` @1.0（消费摘要区花壳覆盖读数与色锚）。

## 环境

- Chromium Chrome/154.0.8037 headless（CDP 直驱 9333——沿 011.12 cdp.mjs）｜Vite dev localhost:5173｜1920×1080 DPR=1｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位｜连续渲染。
- 量化工具：`tools/crownband-white.mjs`（本地 node 零依赖；conifer-crownband 族先例手法派生 + 观花白判据扩展——库内首个观花资产无现成白覆盖工具，最小新建记档）。

## 判定表

| 项 | 证据 | 判定 |
|---|---|---|
| baseline.png（default 花相 M25 基线帧） | 本目录 `baseline.png`（M25 = 25m/az35/el8 + day + freezeTime；D30 统一基线帧） | ✓ 已落档 |
| baseline-foliage.png（foliage 叶相同参数） | `baseline-foliage.png` | ✓ 已落档 |
| **default 白覆盖量化（主对账口径）** | `coverage-default.json`：花像素/树剪影 = **87.9%** | ✓ **落 profile 带 YEDOENSIS_M25_WHITE_COVERAGE_BAND [0.75, 0.90]** |
| default 三分账目（Spec 花量级读向对账） | 花 87.9% / 绿 1.3% / 枝+深荫 10.8% | ✓ 三分全落 Spec 带（80–90 / 0–5 / 10–15） |
| foliage 绿覆盖量化（族对照口径） | `coverage-foliage.json`：严绿 45.6%；族参照 koe 同机位同判据 27.6%（`tools/koe-coverage-ref.json`） | ✓ 叶冠绿覆盖**反超族绿冠参照**（灰白化读数为族共性——koe 同机位弱绿+亮白合计更高，SDF 缝隙+AA+亮天空稀释） |
| 冠实体度（次级读数，不进对账带） | default 23.7% / foliage 21.4% vs koe 30.3%（树剪影/树包围盒） | 记档：花壳中距针孔感/冠缘参差偏通透——归 Step 4 判读（密度带内非阻塞） |
| 双卡并排载体（Step 4 预验） | `cards-24m.png`（mountCards 缺省 default 左 / foliage 右，viewCards 24m）：左白花相/右绿叶相、骨架一致（同 seed）、无交叠、无渲染异常 | ✓ 载体可用 |
| console 零错误零警告（含转台检视） | 取证脚本全程收集（挂载/双卡/转台 0.3rad/s × 2 段遍历）：`console: []` | ✓ 零错误零警告 |
| 树高锚核对（3b 材质 9m 占位） | slot-0 实测 default h=9.2584 / foliage 9.2143（3c 探针；冠域 2.655–9.258 → VIEW_TARGET_Y=6.0） | 记档：偏差 +2.9%（族内他树锚距 <0.5%）——材质侧回调归主代理裁定（见下） |
| 取证机位能力缺口评估 | 第 18 皮语言横纹带 = 干侧显纹连续衰减型（3.0–4.8m 连续 62% 衰减，非限带型）——冠心机位可拍全干身份 | 记档：Stage 低目标机位本轮不补（缺口 D 维持榉树单例，同 koe 011.6 口径，归族门 011.13） |

## 量化口径（crownband-white.mjs 头注释全文记档，要点）

- 树剪影 = 同机位空场帧差分掩膜（d ≥ 10）——**空场必须与挂树帧同机位**（先 mount→view→unmount 再拍；3c 首版在 view 前拍空场，相机位移污染差分已修正记档）；天空透缝不进分子分母。
- 花判据 = 亮支（r>165 && g>150 && bl>150）或蓝移支（bl−r>24 且均值>100，阴面花蓝移白与枝 bl−r≤21 分离）；绿判据沿 t0122-coverage 逐字（g>r+8 && g>bl+8）；三分同分母 = Spec「冠面 80–90% 花覆盖 / 绿叶 0–5% / 裸枝 10–15%」的像素对应。
- 差分阈值 24→10 + 蓝移支为 3c 第二轮修正（首轮 63.7% 漏计阴面花与亮地平线天空近色像素）。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npm run dev &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 双卡并排 + 转台 console）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.1/tools/t0131-visual.mjs   # 仓库根运行（输出路径相对根）
# 3) 覆盖量化
node docs/acceptance/t013/013.1/tools/crownband-white.mjs docs/acceptance/t013/013.1/empty.png docs/acceptance/t013/013.1/baseline.png
node docs/acceptance/t013/013.1/tools/crownband-white.mjs docs/acceptance/t013/013.1/empty.png docs/acceptance/t013/013.1/baseline-foliage.png
```

## 待主代理裁定 / 归 Step 4 判读（3c 回传项）

1. **树高锚同步轮（材质侧回调裁定）**：slot-0 实测 9.2584m vs 3b 材质 9m 工程占位（×0.1111）偏差 +2.9%——建议回调 `YED_WIND` heightScale 0.1111→0.1080 并同步 `YED_BARK_TWIG` 双段门控（3.8/5.6/7.4 同批）；材质文件 3c 冻结未动。canopy 物种表行随材质现值 drift-lock（材质改则 broadleafCanopyMaterials yedoensis 行 + drift-lock 测试同步，CI 拦截）。
2. **Step 4 判读点**：①default 花壳中距针孔感（冠实体度 23.7% vs koe 30.3%——主对账口径带内，观感偏通透）；②树形视觉两读矛盾（塔形 vs 1.3:1 宽冠）——几何实测 w/h=0.941 落 Spec 带 [0.8,1.2]/照片带 [0.9,1.0]，视觉复核归 Step 4；③foliage 叶冠灰白化 = 族共性非资产缺陷（严绿 45.6% > koe 27.6%）。
3. **契约缺口重申（归族门，非阻塞）**：散布 provideSource 不携 preset → 散布实例恒 default 花相白（canopy 物种表 crownColor = 0xf0e8ec 花相白兜底位同口径）。

## 校准轮 1 复拍记档（2026-10-01 Step 4，视觉校准轮 1——参数面轮；上方 3c 判定表数值为校准前历史记档，本节帧已覆盖同名文件）

- **触发**：主代理 Step 4 双问判读两项疑点——①冠顶通透（顶 1/3 针孔缝隙 ≈2.5–3× 冠中下带，Spec "dense cloudy mass" 连续花壳读向）；②slot-0 中轴领导枝突出 ~25–30% 树高、其上花密 70–80% 弱于主冠，vs「shortly trunked, usually wider than high」伞形开张身份。
- **变更（4 参数，全部 `yedoensisShapeProfile.ts`——试错回退项与逐杠杆探针证据见该文件模块头「视觉校准轮 1」记档）**：`shellSurvivalFloor` 0.95→0.98（default 卡壳带存活地板，种级键控）｜slot-0 `crownCenterRatio` 0.54→0.50（密度场参考系下移——冠顶候选 q 抬入壳带）｜slot-0 `leaderLengthRatio` 0.46→0.42（疑点②弱化一档）｜`canopyDensity` 0.92→0.90（总账补偿——裸枝预算向冠中下内衬集中）。
- **量化对照（校准前 → 后）**：
  - **白覆盖（主对账口径）87.9% → 88.0% ∈ [0.75, 0.90] 带内 ✓**（`coverage-default.json` 覆写；抬顶 + 补偿对冲总账近持平）；三分账 花 88.0（[80,90]✓）/ 绿 1.1（[0,5]✓）/ 枝+深荫 10.9（[10,15]✓）全带维持；冠实体度 23.7% → 24.3%（次级读数，方向正确）。
  - 顶带收敛（几何代理，卡正交投影三分带包络）：顶 1/3 透过 0.222 → **0.161**（−28% 相对）；中下 0.298 → 0.295（补偿对冲）。像素侧 raw 包络三分带：顶 17.4% → 16.1%（该口径含冠肩参差，非纯领导带）；视觉双问复判（同 prompt 同模型）：**领导带针孔 18–20% → ~10–14%、领导枝突出 25–30% → 16–20% 树高、领导带花密 20–30% → 25–35% of 主冠、「不再显突兀」（渐细收顶读向）**——顶/中下差收敛至 ~1.4–2.3×（中值 ~1.75×，"≤1.5× 量级"边缘达成，是否用第 2 轮归主代理）。
  - slot-0 w/h **0.941/0.973 → 0.976/1.002**（落目标带 0.96–1.05 / 照片带 0.9–1.0 中部）；树高 9.258 → 8.925 ⊂ 6–12 m；8 槽 × 双卡 w/h 0.834–1.162 全带维持 [0.8, 1.2]（slot-1 foliage 0.858→0.852 = canopyDensity 继承的卡密度效应，骨架零动）。
  - 机械账：triangleCount 26514 → **26680**（花簇卡 2785→2863 / 零星叶 81→86）；rng 快照 76854 → **76844**（领导枝弱化 → 保留簇 396→395 → 候选 −10；双卡/三档恒等语义不变，测试锁已同步）；console 复拍全程零错误零警告（`t0131-visual.mjs` 收集 `console: []`）。
- **复拍口径注意**：本节帧为校准轮 1 后复拍（empty/baseline/baseline-foliage/cards-24m 同批覆盖）；材质侧树高锚回调（YED_WIND heightScale）由并行代理执行——本批帧含材质侧当时工作区状态。
- **回传主代理裁定**：①voidRejects > 0 断言（yedoensisStructure「通透规则实际生效」it）在 SEED0 失败——领导枝弱化使规则③仅有的 4 张边缘命中消失（空腔球恒落无候选死区，voidRadius/voidCenterBias/channelRadius 多组合实测零效应，全部回退原值）；断言语义非本轮授权面（仅常量/注释同步），未擅改——裁定：授权断言同步（如移至仍命中的 seed / 放宽为 ≥0 + 注记）或接受现状。②第 2 轮是否使用：残差 ~10–14% 顶带针孔 vs 6–8% 中下（~1.75×）；探针已证参数域阈值类杠杆全部无效，剩余杠杆均越本轮授权（leader 再弱化 / 簇布点几何 / K 候选数结构计数）。
