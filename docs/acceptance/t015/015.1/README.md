# T015.1 鸢尾（asset_herb_iris）取证目录

> 状态：**3c 取证落盘（2026-10-22）——帧清单 + 像素量化 + console 回读齐备；**视觉身份判读归 Step 4 主代理（本 README 判定表留骨架，判定列空待判读）**。地被/草本族首成员（herb family 首例）· 草本株型首证（叶扇丛+花葶——扇形放射叶序第四态 + HerbShapeProfile 第四参考系）+ 花卡跨域承接首证（T013 树冠花壳 → 花葶着花——朵级真比例花卡 10cm + 垂瓣/旗瓣双层异姿态新语言位）+ 鸢尾属/Iridaceae 族内首例〔第十三科〕+ **M3 草本机位档首定义**（0.4m 主体 ×~7 ≈ 3m）+ 蓝紫花冠色行族内首人口 + 真比例大卡构型 LOD 草本带首锁（High ≤2000 / Mid 400–600 / Low 130–300 / Canopy ≤200）。

## 环境

NVIDIA RTX 2080 Ti（ANGLE D3D11）/ Chromium（agent-browser CLI 通道）/ WebGL2 / three 0.186.0 / 1920×1080 视口（主视口 canvas 1292×712——金丝雀核验：大画布即主视口，88×88 小地图非错绑）/ day 预设固定灯光 + freezeTime 冻结风相位。复现脚本 `tools/t0151-capture-cli.sh`（须先起 dev server :5173）；量化工具 `tools/coverage-iris.mjs`（coverage-nerium.mjs 结构件派生——**蓝紫花轴口径换装**：iris 花色 B 通道主导 ⇒ 先例硬编码天空护栏会误剔蓝紫花，换空帧 skyRef 采样护栏；判据窗 bl−r≥30 且 bl>g——flowerViolet/flowerDeep/styleBlue 三锚全谱）。

## 帧清单（M3 草本档 3m/35°/8°〔irisStage VIEW_TARGET_Y 0.2 丛簇中点口径 / VIEW_DISTANCE 3 首定义实数〕+ day 固定灯光 + freezeTime）

| 帧 | 机位 | 说明 |
|---|---|---|
| 3c-empty.png | M3 | 空场（差分减数项 + skyRef 采样参照） |
| 3c-baseline.png = baseline.png | M3 | default 盛花身份卡基线（统一基线帧 + 像素量化帧） |
| 3c-baseline-foliage.png = baseline-foliage.png | M3 | foliage 纯叶对照（绿覆盖 + 净蓝紫轴差分减数项） |
| 3c-cards-1p6m.png | viewCards（1.6m） | 双卡并排 A default ∥ B foliage（同 seed 同骨架 rng 恒等 393 测试锁；**总面互异型** 502 ∥ 70） |
| 3c-slots-4m.png | viewSlots（4m/16°） | 8 槽全景（herb 首例 8 槽横读——形态差异 + 同种语言一致性） |
| 3c-levels-3m.png | viewLevels（3m/16°） | 三档一字排开（档间连续 + 三档键 GLSL 真实编译冒烟帧） |
| 3c-near-1p5m-default.png / 3c-near-1p5m-foliage.png | **1.5m 近帧** | **朵级细读主帧**（≥1.5m 超近帧协议满足：1.5 > near(1m)+丛半径(0.25m)=1.25——朵级三层花被 @1.5m ≈130px 可辨〔irisStage 判读位记档〕；<1.5m 不拍） |
| 3c-baseline-backlit.png / 3c-baseline-side.png | M3 az245 / az118 | 逆光 + 侧方位（console 回读序列附带——转台轮巡含内） |

## 像素量化读数（tools/coverage-iris.mjs——empty 差分掩膜 + 蓝紫花轴窗 + 空帧 skyRef 护栏）

| 口径 | default | foliage | 差分 |
|---|---|---|---|
| 丛带绿覆盖（M3） | **34.4%** | **41.3%** | −6.9pp（花位置换净绿差） |
| greenMean | (125.3, 166.5, 115.0) g−r **+41.2** | (127.3, 167.7, 117.0) g−r +40.4 | ↔ leaf 锚 #7a9a48 g−r +32 / crownFoliage #8baf54 g−r +36 ✓ 方向一致 |
| 蓝紫花轴覆盖（M3） | **52.3%**（5165px） | 42.8%（3328px **结构性残值**） | **净蓝紫轴 9.5pp（1837px）** |
| violetMean | (156.7, 173.0, 210.5) bl−r **+53.8** | — | ↔ flowerViolet #8679c4 bl−r +62 ✓ 方向一致（光照/AA 衰减同族先例型） |
| 行带剖面 | 净蓝紫差集：rows 360–419 **净 +1389px**（default 1389 / foliage 0——葶顶花簇上段带）+ rows 420–479 净 +457px（3365/2908——丛中部残值对冲后余量） | 420–479 带 foliage 残值 2908 = AA 边带主位 | 花信号集中于丛上段 ✓（底带 1020–1079 双帧同值差 −9px = 地面接触/影带不入花读数） |
| diffMask | materialPixels 9879 / selfBoxPct 4.9 / skyExcluded 0 | materialPixels 7769 | 草本小体量 @M3 物理读向（0.39m 丛簇 @3m ≈ 6.7× 观距） |

**残值口径记档（Step 4 判读输入）**：foliage 帧（无花）蓝紫轴残值 3328px = **剑叶卡天空 AA 边带结构性人口**（0.39m 丛簇 @3m 叶宽 ≈10–15px，边缘混天空 bl 主导入窗——叶×天空 40:60 混 (102,149,164) bl−r 62 谱位在窗内且距 skyRef (90,147,211) 61 > 30 护栏外）；**净蓝紫轴（双帧差分）= 真花信号主读数**（山茶红轴 / cercis 紫红轴 2.8% / syringa 净紫轴 2.4pp 同机制先例）。violetMean 偏亮同源（violet × 天空 AA 混）。herb 族观花覆盖带无先验带（014.7 带 [0.25,0.55] 已判失效归族门——herb 带归族门 T015.x 裁定）。

## Runtime 账目对账（tools/stats-*.json——帧内实挂 stats 与测试锁逐位吻合）

| 模式 | 实测 | 对账 |
|---|---|---|
| default | 总面 502（管 360 + fan 70 + 葶系统 36 + 花 36） | = triangleCount 502 / irisLod 测试锁 ✓ |
| foliage | 总面 70（管 0 组空 + fan 70） | 总面互异型（葶系统全链路由关闭）✓ |
| cards | default 502 ∥ foliage 70 | 对账不变量 default.卡面 142 = foliage 70 + 葶系统 72 ✓ |
| levels | high 502（花 18）/ mid 454（花 18 全量）/ low 188（花面壳卡 12） | = irisLod 三档锁值 ✓（Mid 花卡全量 + Low 双卡几何互异） |
| slots | 8 槽合计 4016（各槽管 360 跨槽恒等） | 管拓扑跨槽恒等 ✓ |

## console 回读（3b GLSL 活体验证收口）

`tools/3c-console-dump.txt` / `tools/3c-errors-dump.txt` **均 0 字节**（覆盖 mount/baseline 双卡/cards/slots/levels 三档键/近帧双卡/转台/逆光 az245/侧方位 az118 全序列 + 收尾后二次直读复核同空）——**console 零错误零警告 PASS**（四域分流 GLSL〔fan/葶系统/葶管/花〕+ 三档嵌套 mix 风动 + 双卡材质 + 深度材质全链真实编译冒烟闭环）。

## Step 4 判读表（主代理判定 2026-10-23——VLM 导航 + 本地像素/几何真值定案）

| 位 | 帧 | 判定 | 要点（判读输入索引） |
|---|---|---|---|
| 身份·蓝紫花（观花身份轴——族内蓝紫花冠色行首人口） | near-1p5m-default + baseline | **PASS** | M3 基线 VLM 判读：蓝紫大花 5-6 朵清晰可辨（朵级 ≈65-70px 可辨档兑现）+ 净蓝紫轴 9.5pp（1837px）行带集中丛上段 rows 360-479 ✓；朵级三层细读近帧 VLM 通道 CDN 编码故障未判——由材质测试数值断言兜底（花卡三层域 6 it + 冠饰环带实测 [0.078,0.327]——425 断言全绿），族门 015.10 复核项记档 |
| 身份·叶扇丛（草本株型首证——扇形放射第四态） | near-1p5m + baseline + cards | **PASS** | M3 + cards 双帧 VLM 一致：剑叶基生放射丛、外弯拱 fountain 形、**黄绿调**（yellowish-green 直接读出）+ 高≈宽等径丛簇 ✓；greenMean g−r +41.2 ↔ leaf 锚 +32 方向一致；双卡帧「same seed geometry 足迹重合」VLM 确认 = rng 恒等 393 测试锁的视觉对账 |
| 身份·葶系统（直立花葶单轴 + 苞片鞘） | baseline + cards 差分 | **PASS** | 花葶竖线 + 葶顶花簇行带净差 +1389px 集中 rows 360-419（葶上位）✓；foliage 帧葶系统全关差分位成立（default−foliage 结构性 −432 卡面/−360 管面）；VLM 双卡判读「右株无花纯叶丛」✓ |
| 双卡（default 盛花 ∥ foliage 纯叶） | baseline 对 + cards-1p6m | **PASS** | 同 seed 同骨架足迹重合（VLM + 393 rng 恒等锁）；default 6-8 朵花近等高 ✓（VLM「at or just above leaf tips」= Spec 近等高判读正中）；foliage 略密观感 = 花位置换密度语义正确 |
| LOD 档间连续 | levels-3m | **PASS（几何级）+ 观感记档** | 几何级：irisLod span 比测试锁（mid h ⊆[0.98,1.00]/w ⊆[0.82,1.00]；low h 1.03–1.10）+ 三档 stats 全渲染对账（502/454/188）+ Mid 花卡 18 全量 ✓；**VLM「右侧株大数倍圆丘」仲裁** = az35° 斜视透视不均（近侧 Low 放大）+ Low 交叉双竖壳面块密实观感的合成读向，像素核查左右区为天空（远侧株被斜视压缩）——**非几何缺陷**；Low 壳观感 + levels 帧斜视机位不适用三株体量比对 → 记档归族门观感线（015.10——与 014.13 place mid 档观感记档同线） |
| M3 丛带绿覆盖 | baseline 像素量化 | **信息读数 PASS** | default 34.4% ∥ foliage 41.3%（herb 无先验带——观花覆盖带历史带已退役；净蓝紫轴 9.5pp 为真花主读数，与 syringa 净紫轴 2.4pp 同机制——草本大花高人口读向）；crownBlossom RGB 近衡混相落绿支 =「herb canopy 读丛簇绿」像素侧印证 |
| console | tools 双 dump | **PASS** | 零错误零警告（全机位轮巡 + 3b GLSL 活体验证收口） |

**Step 4 主代理裁定（三件）**：①**w/h herb 族带首定义 = [0.756, 1.235]**（实测外沿——等径主锚 1.0 ± 疏密轴；slot-7 1.234 = 丰满端自然上沿非越带，不套灌木带）；②**LOD 草本带 = 真比例大卡构型带**（502/454/188 全落带；foliage 70/40/20 结构性越下记档 = 葶系统关闭的结构性结果——已回写 lod-spec §5.2）；③**levels 帧斜视机位记档**（档间体量比对须正交机位——族门探针工具候选）。

## 契约缺口记档（Step 4 / 族门裁定输入）

1. **herb 族观花覆盖带无先验带**：014.7 带 [0.25,0.55] 已判失效归族门；herb 首例读数 = 净蓝紫轴 9.5pp（1837px）——带归 T015.x 族门横向裁定。
2. **剑叶天空 AA 边带的蓝紫轴残值**（foliage 42.8% 结构性人口）：草本小体量 @M3 叶宽亚 15px 的边缘混天空物理读向——净差口径消化；herb 族门若需绝对口径可评估叶宽分带护栏（候选记档）。
3. **proxy 固定余量小体量比例放大**（broadleafCanopyProxy 测试单行带 0.85/0.56 处置记档——margin 比例化候选归 D33.7 族级复核）。
