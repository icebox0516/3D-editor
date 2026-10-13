# T014.8 山茶（asset_shrub_camellia）取证目录

> 状态：**Step 3c + Step 4 收口（2026-10-14 恢复轮判读）**——正式取证 2026-10-13 19:22（R2 修复轮后重拍）+ 七位判读全 PASS + 限制记档两项 + 主代理仲裁记档（M14 朵级衰减 + VLM 全帧误判翻案）。

## 帧清单（1920×1080 纯画布——agent-browser CLI 通道；`arb-baseline-zoom.png` = M14 植株区 3× 放大〔恢复轮仲裁判读输入〕；`probe-*.png`/`control-*`/`crop-near3m` = 开发期校准探针帧，非终判依据）

| 帧 | 机位 | 说明 |
|---|---|---|
| empty.png | M14（14/35/8） | 空场基线（unmount 后） |
| baseline.png | M14 + freezeTime | **default 盛花身份卡基线**（像素量化帧） |
| baseline-foliage.png | M14 + freezeTime | foliage 无花绿叶卡（绿覆盖量化帧） |
| cards-7m.png | viewCards（7m） | 双卡并排 A default ∥ B foliage（同 seed 同骨架对照） |
| slots-16m.png | viewSlots（16m） | 8 槽 4×2 全景 |
| levels-10m.png | viewLevels（10m） | 三档 high/mid/low 一字排开 |
| near-3m.png | 3/35/8 | 近帧 default（簇级判读位） |
| near-foliage-3m.png | 3/35/8 | 近帧 foliage 对照 |
| near-2m.png | 2/35/4 | 超近帧（朵级单瓣/蕊环/苞萼/单叶锯齿/皮两段判读位） |

## Step 4 七位判读（VLM 纯画布判读 + 像素仲裁 + console——2026-10-14 恢复轮）

| 位 | 帧 | 判定 | 要点 |
|---|---|---|---|
| 身份 | baseline M14 + arb-zoom | **PASS** | 近球形密圆冠（zoom 判读 w/h ≈0.9–1.1）+ 深绿主体 + 革质光亮高光点 ✓——多干密丛常绿读向成立；**初轮 VLM 全帧判读「稀疏见枝无花」被 crop+像素仲裁推翻**（植株实体 y≈360–540 仅 ~290×180px——014.6 小目标漏检先例同款第三例，crop 纪律翻案第三例） |
| M14 朵级 | baseline 像素仲裁 | **限制记档（非缺陷）** | 植株体红轴 ≈0（全帧红 ~70px 集中于帧底状态栏文字条带——arb 行带剖面分离证实）；6–10cm 暗红大花 @M14 ≈6px + 深红×暗绿叶对比度低于可辨阈——**M14 中大档判读衰减第三数据点**（hibiscus 判读衰减先例同型——朵级判读由 3m/2m 近帧承载〔已执行 PASS〕+ 远读花身份 crownBlossom #8f4a44 冠色行承载〔远近分层第三例——osmanthus/hibiscus 后〕；归族门判读协议候选） |
| 朵级近帧 | near-2m | **PASS** | 单瓣碟形平展 6–7 瓣一轮 ✓ 蕊黄杯状环可辨 ✓ 苞萼弱表达 ✓ 革质光亮椭圆叶短渐尖 ✓ 细锯齿部分可辨 ✓ 枝两段（嫩淡褐→老暗褐）✓——裁定 1/4/6 特征全可辨 |
| 簇级近帧 | near-3m | **PASS** | 密实深绿叶幕（内部少通透）+ 中等偏疏红花分散冠外层 + 红约七成主（粉/玫红/白偶见）+ 单朵 1.5–2× 叶宽（族内最大花档读感）+ 贴枝不悬浮 |
| 双卡镜像 | cards-7m | **PASS** | 双株轮廓/体量镜像一致 + A 红花可辨 ∥ B 纯绿零花 + 零穿模/错位（rng 恒等 + 1:1 置换守恒 13172=13172 测试锁承重） |
| LOD | levels-10m | **PASS** | 三档细节递减连续无断崖 + low 档近球形剪影完整 + **low 档花面壳保留**（红点缀可辨——观花 Low 策略第四例：hibiscus/rosa/rhododendron 后） |
| 8 槽 | slots-16m | **PASS** | 零异常个体 + 高矮/宽窄/疏密差异可见 + 物种身份一致；VLM 红花 7/8 可辨 + 1 株偏弱观察项——**stats 花卡 89–185/槽全 >0 测试锁承重（8/8）** |
| console | tools 双 dump | **PASS** | console-dump.txt + errors-dump.txt 均零字节——**零错误零警告**（采集脚本含两卡 + cards/slots/levels + 转台五段 + dispose 全 GLSL 编译路径）；金丝雀：CLI 全画布 1920×1080 ✓ |

## 像素量化读数（tools/coverage-camellia.mjs——014.7 派生 + 红主读向口径承接；M14 14/35/8 freezeTime，2026-10-13 拍）

| 口径 | 值 | 对照 |
|---|---|---|
| default 红支（r−g≥30 且 mean>80——主读数）@M14 | **3.1%** | **仲裁注**：行带剖面分离后植株体红轴 ≈0——3.1% 主体为帧底状态栏文字（红字落红轴）+ 冠缘 AA；真读数记 ~0（M14 朵级衰减见上——观花子域覆盖带归族门重估的第三点佐证：远距红轴读数非普适主读数） |
| default 花支宽口径（并集白端） | 17.7%（brightWhite 14.6） | 白端 = 革质叶面高光 + 冠隙天 AA + 白稀端（统计谱 1.5%）——信息读数非花人口（014.7 白端伪影裁定口径） |
| default 绿支 @M14 | 17.6% + 深色余项 64.6% | greenMean g−r 40.8 ↔ 叶锚 #27523d 方向一致 ✓；余项主导 = 密叶幕暗部远读「深色实体」读向（密圆冠构型性） |
| foliage 红支 @M14 | 3.0%（vs default 3.1） | 差分同源（帧底文字条带两帧同在）——**花路由结构性关闭由 stats 承重**：flowerCards **0** / flowerTriangles **0** |
| 双卡同 bbox | (750,355)-(1038,1073) ∥ (750,356)-(1037,1073)（差 ≤1px AA 缘） | 花卡 1:1 置换不改包络 ✓ |

## 仲裁工具记档（tools/arb-*.mjs——2026-10-14 恢复轮新增）

- `arb-baseline-density.mjs`——M14 基线帧行带剖面仲裁：diff 像素按 60px 行带分类（绿/红轴/亮白/余项），分离植株剪影带（y 360–540）与帧底状态栏文字条带（y 1020–1079）——红轴读数污染源定位 + 植株实体度量化；**族门 coverage 护栏候选：红轴读数须行带分离状态栏文字**（014.5 记档「状态栏文字」污染的机制化分离法）。
- `arb-zoom-crop.mjs`——植株区最近邻 3× 放大裁剪（VLM 小目标判读输入——crop 纪律件）。

## stats 快照（tools/stats-*.json——与锁定面逐位一致）

slot-0 High default：皮 4572 / 单叶 4197 卡（8394 tri）/ 花 103 卡（206 tri）/ 总 **13172** = meta.triangleCount ✓；foliage 单叶 4300 卡（8600 tri）/ 花 **0** 总 13172（双卡同值——1:1 置换守恒：花 103 卡 206 tri ⇄ 叶 +103 卡 +206 tri）✓。

## 工具（tools/）

- `coverage-camellia.mjs`——双卡花/绿覆盖量化（014.7 派生 + 红主口径；用法见文件头）
- `t0148-capture-cli.sh`——出图驱动（agent-browser CLI 通道；须先起 dev server :5173）
- `probe-*.mjs`（7 件）——开发期校准探针（花 SDF/花斑/枝/冠带/密度/rho 对照/差分——R2 修复轮输入）
- 判读裁剪 `arb-zoom-crop.mjs`（本目录）＋全窗裁剪复用 `../014.6/tools/crop-canvas.mjs`
