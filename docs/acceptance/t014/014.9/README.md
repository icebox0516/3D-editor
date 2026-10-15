# T014.9 紫荆（asset_shrub_cercis）取证目录

> 状态：**Step 3c + Step 4 收口（2026-10-15，dynamic-workflow 编排试点·全自决模式）**——判读校准 **0 轮**，身份六项全落位，无身份冲突项。本 README 为收口后补录（编排脚本 ask 漏列该交付，审核轮发现后按 014.8 同构格式补齐——数据全部取自运行期像素量化与判读记录）。

## 帧清单（M14 档 17m/35°/8° + day 预设固定灯光 + freezeTime；crop-* 为判读裁剪，-3x 系前中断轮旧帧派生〔确定性等价〕、-2x 系本轮新帧派生）

| 帧 | 机位 | 说明 |
|---|---|---|
| empty.png | M14（17/35/8） | 空场基线（unmount 后） |
| baseline.png | M14 + freezeTime | **default 裸枝盛花身份卡基线**（像素量化帧） |
| baseline-foliage.png | M14 + freezeTime | foliage 无花绿叶卡（绿覆盖量化帧） |
| cards-10m.png | viewCards（10m） | 双卡并排 A default ∥ B foliage（同 seed 同骨架对照） |
| slots-20m.png | viewSlots（20m） | 8 槽全景（排距 5m） |
| levels-12m.png | viewLevels（12m） | 三档 high/mid/low 一字排开 |
| near-3m.png | 3m 近帧 | default（束级判读位） |
| near-foliage-3m.png | 3m 近帧 | foliage 对照 |
| near-2m.png | 2m 超近帧 | **干生花/两段皮/反向梯度判读位**（朵级 @M14 亚像素衰减的承载帧） |

## Step 4 判读（像素量化为准、VLM 仅导航；校准 0 轮）

| 位 | 帧 | 判定 | 要点 |
|---|---|---|---|
| 身份·株型 | baseline + VLM 双读 | **PASS** | 多干 V 形开张丛生——bbox 288×730 纵向开张 + selfBoxPct 1.2 透空扇形 + 双 VLM 一致「5–7 干自基部扇形」（Spec:12） |
| 身份·时序 | 双卡差分 | **PASS** | 先花后叶裸枝盛花相——default 绿支绝对 419px vs foliage 2,274px = **5.4× 减载** + branchPct 51.3% 裸枝主导（Spec:21/裁定 2） |
| 身份·干生花 | near-2m | **PASS** | 花簇贴老枝/主干皮面 + 主干密幼梢稀反向梯度，双 VLM 一致；实现面 511 束卡皮面站位零 rng（Spec:14 FRPS 直句） |
| 身份·两段皮 | near-2m + 量化 | **PASS** | 老干灰白-灰褐亮端（brightWhite 28.7%≈700px = oldStem #8b8578 结构人口）+ 嫩枝红褐暗端（twig #7d4030）（Spec:25） |
| 身份·色谱 | 量化 | **PASS** | 紫红轴主读数 2.8% 全落花谱三端点 + crownBlossom（裁定 9 无白端——f. alba 域外）；叶绿方向锚一致（greenMean g−r 40.8/44.3 ↔ 叶锚 48） |
| M14 朵级 | baseline 像素仲裁 | **限制记档（非缺陷）** | 朵级 @M14 ≈0.7–1.2px 零可辨 + 束级 ≈2px 亚像素——族内最小花档物理天花板；判读由 2m 超近帧承载（已执行 PASS）+ 远读花雾归 crownBlossom #9c5a72 冠色行（裁定 8 分层，camellia/rhododendron 同位口径第四例） |
| 双卡镜像 | cards-10m | **PASS** | 双卡骨架一致 + Mid=High 视觉逐位同（身份集不掩码设计）+ 双卡红轴净差 +1.2pp = 花人口读向 |
| LOD | levels-12m | **PASS** | 三档递减连续 + Low 壳档花雾承载 ✓ |
| 8 槽 | slots-20m | **PASS** | 零异常个体 + stats 花卡 4,237/8 槽全 >0 |
| console | tools 双 dump | **PASS** | console-dump.txt + errors-dump.txt 均 0 字节——零错误零警告（覆盖四段转台 GLSL 冒烟 + 影 pass 深度链）；金丝雀：主视口 canvas 1292×712 可信 |

## 像素量化读数（tools/coverage-cercis.mjs，empty 差分掩膜 d≥10；多干整丛剪影 = 全帧差分即冠带语义·族内无冠带窗）

| 口径 | 值 | 对照 |
|---|---|---|
| default 紫红轴主读数 @M14 | **2.8%**（≈68px = 511 束卡 ×≈2px 亚像素 × 遮挡） | 物理天花板内自洽；帧外红轴 **0**（零帧底污染，vs camellia 3.1% 帧底污染主导）；同数量级 rhododendron 2.3% / rosa 真红 4.7% |
| default 绿支 @M14 | 17.2%（≈419px 残叶 + 帧底阴影带混入） | 先花后叶裸枝相残叶读向；**疑点①记档**：近帧 VLM 判「绿叶明显」vs 裁定 2「叶卡近零」——判读输入保留，归族门复核 |
| default 枝余项 | 51.6%（裸枝主导）+ brightWhite 28.7%（老干信息位，不入花主读数） | selfBoxPct 1.2 = V 形透空相 |
| foliage 绿覆盖 @M14 | **50.7%**（≈2,274px） | greenMean g−r +44.3 ↔ 叶锚 48 方向一致 ✓ |
| foliage 红轴残值 | 1.5%（≈67px 嫩红褐枝端结构性人口） | 与 default 68px 同量级 ⇒ M14 净花差 ≈1.3%，远读花身份由 crownBlossom 承载（裁定 8 既定分层） |

## stats 快照（tools/stats-*.json——与测试锁逐位一致）

default：皮 4,644 tri + 卡 792（束卡 511/残叶 281 → 1,584 tri）；foliage：皮 4,644 + 全叶卡 3,924（双卡几何互异·presetSplitsGeometry）；双卡并排：皮 9,288 + 卡 4,716；8 槽：皮 37,152 + 卡 6,341（花 4,237/叶 2,104，逐槽 679–889）；三档：high 792 卡 / mid 792 卡（皮 1,188）/ low 311 卡（皮 612）。

## 工具（tools/）

- `coverage-cercis.mjs`——双卡绿/紫红轴覆盖量化（用法见文件头）
- `arb-baseline-density.mjs` / `arb-zoom-crop.mjs`——行带剖面仲裁 + 植株区 3× 放大裁剪（014.8 派生）
- `t0149-capture-cli.sh`——出图驱动（agent-browser CLI 通道；须先起 dev server :5173，用后即停）
- `stats-*.json` / `coverage-*.json`——量化原始读数

## 收口门禁（3c 代理自跑 + 脚本三门槛复核，退出码全 0）

npm test 399 文件 / 7,369 例全绿 ｜ typecheck 0 错 ｜ check:layers 882 通过 ｜ check:tasks 135 份 warning 61 持平。commit：c528c85（D48 message 唯一源）。
