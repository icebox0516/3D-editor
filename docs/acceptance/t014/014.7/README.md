# T014.7 杜鹃（asset_shrub_rhododendron）取证目录

> 状态：**Step 3c + Step 4 收口（2026-10-13）**——校准轮后正式重拍（2026-10-13 04:17）+ 六位判读全 PASS + 主代理裁定记档（花覆盖带失效发现）。

## 帧清单（`crops-*.png` = 1292×712 纯画布 crop——VLM 判读输入须纯画布 crop 纪律〔014.6 先例〕；全帧原片同名无前缀 1920×1080）

| 帧 | 机位 | 说明 |
|---|---|---|
| empty.png / crops-empty.png | M8（8/35/8） | 空场基线（unmount 后） |
| baseline.png / crops-baseline.png | M8 + freezeTime | **default 盛花身份卡基线**（像素量化帧） |
| baseline-foliage.png / crops-baseline-foliage.png | M8 + freezeTime | foliage 无花绿叶卡（绿覆盖量化帧） |
| cards-5m.png / crops-cards-5m.png | viewCards（5/35/8） | 双卡并排 A default ∥ B foliage（同 seed 同骨架对照） |
| slots-12m.png / crops-slots-12m.png | viewSlots（12/35/16） | 8 槽 4×2 全景 |
| levels-9m.png / crops-levels-9m.png | viewLevels（9/35/16） | 三档 high/mid/low 一字排开 |
| near-3m.png / crops-near-3m.png | 3/35/8 | 近帧双卡·default（簇级判读位） |
| near-foliage-3m.png / crops-near-foliage-3m.png | 3/35/8 | 近帧 foliage 对照 |
| near-2m.png / crops-near-2m.png | 2/35/4 | 超近帧（朵级漏斗/上瓣斑/蕊环/单叶/皮两段判读位） |

## Step 4 六位判读（VLM 纯画布 crop 判读 + console/金丝雀——2026-10-13）

| 位 | 帧 | 判定 | 要点 |
|---|---|---|---|
| 身份 | baseline M8 | **PASS** | 近球形密丛 + 绿主体 + 枝顶红点缀的杜鹃读向成立；VLM 红占比估读 8–12%（像素实测红支 2.3%——VLM 估读偏高方向一致） |
| 朵级近帧 | near-2m | **PASS** | 漏斗花冠（口径≫管、5 裂展开）✓ 上瓣深红斑 ✓ 蕊环小点外伸 ✓ 互生单叶椭圆/集生枝端/哑光 ✓ 枝两段（嫩棕褐毛端→老灰黄）✓——裁定 1/4/6 特征全可辨 |
| 簇级近帧 | near-3m | **PASS** | 枝顶簇生 2–6 朵簇块 ✓ 花叶共存 ✓（中断前校准现场判读延续，同代码） |
| 双卡镜像 | cards-5m | **PASS** | 双株轮廓一致 + 左 A 红花点缀 ∥ 右 B 纯绿零花 + 架构对应 + 零穿模/错位 |
| LOD | levels-9m | **PASS** | 三档细节递减轮廓保持 + 低档近球形剪影完整 + 零跳变 + **低档花面壳保留**（rosa/hibiscus 先例第三例——lowFlower 45 壳卡） |
| 8 槽 | slots-12m | **PASS** | 形态差异（高矮/宽窄/疏密）+ 物种身份一致 + 零异常个体 + 红花 8/8 连续（default 恒盛花） |
| console | tools 双 dump | **PASS** | console-dump.txt + errors-dump.txt 均零字节——**零错误零警告**（含三档 + 影 pass 编译路径）；金丝雀主画布 1292×712 ✓ |

## 像素量化读数（tools/coverage-rhododendron.mjs——014.6 coverage-rosa.mjs 派生 + 护栏物种适配〔见工具头〕；纯画布 crop 口径，M8 8/35/8 freezeTime，2026-10-13 重拍）

| 口径 | 值 | 对照 |
|---|---|---|
| default 红支（r−g≥30 且 mean>80）@8m | **2.3%** | 见下方带失效裁定——真红花读向实测 |
| default 花支宽口径（并集白端） | 19.8%（白端 17.5） | 白端为影灰/冠隙残余（flowerMean r−g 2.2 非红）——不可作花读数（工具头口径注） |
| default 绿覆盖 @8m | 48.5%（greenMean g−r ≈42 ↔ 叶锚 #335c46 方向一致 ✓） | 信息读数 |
| foliage 绿覆盖 @8m | 57.2%；红支 **0**（花路由结构性关闭 ✓） | 结构性保证读数 |
| 双卡同 bbox | (591,286)-(750,427) 两卡逐位同 | 花卡 1:1 置换不改包络 ✓ |

## 校准轮记档（D30 护栏一轮——2026-10-12 晚～10-13 收口，会话中断恢复）

**初版落带外**：仅顶位簇路由 160 朵 @M8 红支 0.4%（观花带 [0.25,0.55] 外 60+ 倍——多数顶位簇在近球形密丛冠内层被外层叶卡遮挡，M8 视线射线探针 54/162 仅上穹顶可见）。

**校准回调（三处共构，rhododendronGeometry 校准注释单源）**：①冠壳层路由门 q≥0.72（末级 L4 壳外带簇位皆可挂花——subg. Tsutsusi 每根末级枝顶皆可成花；冠内深位簇恒叶）②花位 = **实际叶幕包络投影**（逐高度桶×方位扇幸存卡极值线性插值 + 净空 1.2cm——解析壳投影不足：中带实际叶幕超壳 +17cm）③花面仰角外向化 +30°–+55°。路由为消费后映射——**rng 六组合恒等 36684 不破**、双卡守恒 2072+212=2284、总面 7748 不变。

**终态**：212 朵/株（8 槽 93–293）@M8 红支 **0.4%→2.3%**；近帧 VLM「初花→自然散生多点」读向；护栏一轮封顶。

## 主代理裁定：观花覆盖带 [0.25,0.55] 判失效（2026-10-13，归族门重估）

对 rosa 014.6 取证 coverage JSON 复核发现先例带第二实测点为**测量伪影**：

- rosa default flowerPct 35.6 = 红支 **4.7** + **白端 30.9**；其 foliage 无花卡同占白端 20.3——白端非花人口；
- rosa 白端像素均值 (163.8,156.3,162.4)/luma 160.8 近中性灰——阴影半影/洗白残余（rosa 帧 selfBoxPct 1.0%——差分 bbox 被地面阴影污染，mask 含大量阴影边缘灰像素）；
- 即 **rosa 真红轴仅 4.7%**，35.6% 主体为白端伪影；带 [0.25,0.55]（hibiscus/rosa 两点）作为红轴花读向闸门失效；
- 杜鹃校准后红支 2.3% vs rosa 真红 4.7%——**同数量级**，朵级真比例花卡（3.5–6cm ⊂ 卡宽近 1:1，裁定 1 锁）在 M8 观距的物理天花板内自洽；
- **处置**：014.7 按真红轴读向 PASS 收口；观花子域覆盖带归族门（014.13）重估——建议红轴主读数 + 白端伪影护栏（阴影剔除强化/selfBox 实体度下限）后以 hibiscus/rosa/杜鹃三点真红值重定带；**跨资产发现记 precedents/shrub.md 判读节**；
- 花海/「花覆外冠六至七成」远读身份（hab2）由 **crownBlossom 冠色行承载**（crown 0xa45748 鲜红花被覆×暗绿叶混相——散布远距 canopy proxy 消费位，架构既定）；M8 实卡档身份 = 绿密丛 + 枝顶红点缀（映山红读向成立）。

## stats 快照（tools/stats-*.json——与锁定面逐位一致）

slot-0 High default：皮 3180 / 单叶 2072 卡（4144 tri）/ 花 212 卡（424 tri）/ 总 **7748** = meta.triangleCount ✓；foliage 单叶 2284 卡（4568 tri）总 7748（双卡同值——1:1 置换守恒）✓。

## 工具（tools/）

- `coverage-rhododendron.mjs`——双卡花/绿覆盖量化（014.6 派生 + 护栏适配；用法见文件头）
- `t0147-capture-cli.sh`——出图驱动（agent-browser CLI 通道；须先起 dev server :5173；**重拍后须另行 crop——本目录 crop 由 ../014.6/tools/crop-canvas.mjs 生成**）
- 判读裁剪复用 `../014.6/tools/crop-canvas.mjs`（参数化通用件，未复制）
