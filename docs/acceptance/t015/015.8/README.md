# T015.8 金鸡菊（coreopsis）单资产验收取证 — 判定表

> 会话：2026-10-28（3c DEV 出图面 + registry 行 + 六锁面收绿 + 像素量化）。
> 机位：**M3 第六消费成员**（全典型带 [0.40,0.70] 中值 0.55 ×~7 ≈ 3.85m / slot-0 default 涌现 0.532 ×~7 ≈ 3.7m——距 M3 近一档，iris/hosta/hyl/zeph「邻标准档取档」同法；slot-0 锚 0.532 @3m ≈ 5.6×，帧占位 ~17% ⊂ 先例带 7-21%；**M8 不开判定记档**——0.55-0.65 主体带 ×~7 ≈ 4-4.5m 距 M8 差 3.5m+，misc M8 = 1.5m 大体量序列第二点，本例 0.55m 中端带回落 M3）+ 近帧 **1m**（花径 4-6cm @1m ≈ 90-130px 大花端细读——头状双域卡三层细读〔舌轮 8 瓣 + 盘心点阵 48 + 总苞环 8 齿〕+ 蕾-开双态 + 盘心深于舌片双色读向 @1m ≈ 4.6-7.9px/头瓣端可辨；**<1m 不拍**〔zeph/hyl 同判协议执规〕）。
> 工具：`tools/t0158-capture-cli.sh`（帧采集——镜像 015.7）+ `tools/coverage-coreopsis.mjs`（**净黄花轴双正窗族内第七种信号窗**：r−g≥25 ∧ g−b≥80 双正 + luma≥160 舌片/＜160 盘心双子窗 + skyRef 空帧护栏 + default−foliage 双帧差分）。
> Stage 实测定档：VIEW_TARGET_Y **0.25**（slot-0 涌现中点 0.05 步进近取——任务书候选 ~0.30 未采纳，oph/zeph「候选非约束」同型记档不回调）。

## 身份判定表（VLM 双帧导航 + 像素/几何真值定案）

| # | 判定位 | 判据 | 证据 | 结论 |
|---|---|---|---|---|
| 1 | 株型：细葶多头高出 | Spec 葶高 40-65cm 高出叶丛 ~2× + fan 中端 30 卡 | VLM 基线/侧光/逆光三读一致「低矮开展绿丛 + 高出细茎顶花头两层」+ 高出比几何真值（葶顶 ≈2× 叶丛顶）+ slots 八槽 VLM「体量渐变同构身份一致」 | PASS |
| 2 | 叶：披针-匙形长柄叶 | Spec 叶全缘具柄 aspect 6-10——**族内叶形谱唯一空档填补** | 近帧 VLM「披针形长柄叶完整无破面」+ cards 1.2m VLM「匙形/披针两卡形态差异可辨」（柄叶二段轮廓）+ aspect 测试锁 | PASS |
| 3 | 叶色：中绿第九绿 | leaf #5c9e44 g−r 66 中绿均衡端（Spec 中绿三源） | greenMean (125.4,174.8,137.5) g−r **49.4-57.8** 双帧带内 + 同绿对教训锁与 herb 八绿逐位互异 | PASS |
| 4 | 花身份：头状花序族内首例（第十七式候选「头状双域卡」） | 舌轮 cos8θ 八瓣场 + 盘心点阵 48 深色层 + 总苞环 8 齿三域单卡；金黄舌片 flowerGold #f5c211 + 盘心 discBronze #a8751c 双色；蕾-开 posHash 0.25 人口门 | 近帧 VLM「放射状一轮约 8 瓣可辨」正向直证 + **净黄花轴差分 58px@M3 / 128px@1m**（双帧差分 default−foliage——ray 子窗 default 58/128 ∥ foliage **0/0** 干净零残）+ rayMean (234.6,203.6,56.5) r−g 31 / g−b 147.1 / **b−r −178.1 深负暖端**（014.10R 白短波吸收修不适用活体确认——3b 预判「高饱和黄端结构性免疫」实证）+ 蕾-开双态 VLM「绿色花苞球与金黄开放花头并存」直证（budGreen #6ebe52 0.25 人口）+ 三域 SDF/材质测试锁承重（3b 51/51） | PASS |
| 5 | 盘心深于舌片（S2 双问读向） | discBronze luma 122 vs flowerGold 194——黄窗内深端 | 近帧 VLM「花心深金-青铜色区可辨、对比偏弱」+ 渲染真值 rayLuma 196.1 vs lit-disc ~137.6 差 ~59；**盘心像素子窗 @M3/1m 不可分离记档**（disc 子窗 40-44px 双卡同值且全部位于帧底地面带 rows 1020-1079——地面暖色结构性污染非盘心信号，见记档 4）；主据 = 近帧视觉判读 + 材质层级 | PASS（记档 4） |
| 6 | 双卡互异（default 盛花 ∥ foliage 纯叶） | presetSplitsGeometry 总面互异型 **440 ∥ 60** + rng 恒等 397 | VLM 双问「default 金黄花头层 / foliage 完全无花头裸葶纯绿」+ coverage 差分同足迹 + cards 帧双卡并排可辨 + stats default 60 卡（fan 30 + 茎生叶 20 + 花卡 10）∥ foliage 30 卡（fan only）；对账不变量 default.卡面 60 = foliage.卡面 30 + 葶系统卡面 30 ✓；管面 320 ∥ 0（scapeClosesAtAlt 标准型——vs hyl 例外行恒 200 分置记档） | PASS |
| 7 | console / 渲染缺陷 | 零错误零警告含转台 + 无破面闪面悬浮穿地 | `tools/3c-console-dump.txt` + `3c-errors-dump.txt` **双 0 字节**全机位（M3 基线/双卡/levels/slots/近帧×3/逆光/侧光 + 旋转检视）+ 九帧 VLM 无缺陷读向 | PASS |

## 附加判定（疑点触发面）

| 判定位 | 证据 | 结论 |
|---|---|---|
| 统一基线帧 | `3c-baseline.png`（M3 3m + day 预设 + freezeTime） | 就位 |
| skyRef 空帧护栏 | `3c-empty.png` / `3c-near-1m-empty.png` + coverage skyRef (90,147,211) 双帧采样 | PASS |
| LOD 档间连续 | `3c-levels.png` VLM「三档剪影连续无跳变、Low 档仍可辨绿丛+高出金黄点」+ stats-levels **440/430/200**（Mid fan 奇偶位掩码 ordinal%6<5 保 25/30 + **花卡不掩码全量**〔观花资产判例第七例〕+ 茎生叶全量；管拓扑 320→320→160——Low 隔站 2 降档〔full 320+壳 40=360 越上界 300 的地板驱动必选，misc 同型第二例〕+ Low 金黄花面壳全量 20） | PASS |
| 8 槽形态互异 + 身份一致 | `3c-slots.png` VLM「体量/高度梯度差异 + 同构身份 + 无破面」+ stats-slots 8×60 卡/120 卡面/320 管逐槽恒等 ✓ | PASS |
| 行带剖面（花层 ⊂ 上部行带） | M3 default gold ray 58px 全部位于 rows 300-419（21+37——植株上部两行带）；rows 420-539 叶丛带 95%/79% 纯绿零金；近帧 ray 128px 全部 rows 300-359 ✓；foliage 植株带 420-479 95% 纯绿零金——**高出花茎层「叶丛为体、金黄为冠」读向行带验证** | PASS |
| 绿覆盖 | greenPct default 53.4%@M3 / 70.1%@1m ∥ foliage 44.6% / 63.4%（差分口径——default 含花头遮挡回落读向） | 记档 |
| 逆光/侧光机位 | `3c-baseline-backlit.png`（az245）VLM「剪影两层可辨、花头金色保留非纯黑」+ `3c-baseline-side.png`（az118）VLM「侧光立体感正常无全黑/过曝面」+ 双机位 console 0 | PASS |
| crownBlossom 远读承载 | 0xb8b425 (184,180,37) r−g 4 **< 25 不入黄窗**——远读混相冠色行（金黄花层 × 中绿叶丛 50/50 混相）非近帧窗内人口，设计内；crown 互异最近邻 hemerocallis 0x8c9340 三轴 44/33/27 分立 | 记档 |

## 裁定与记档（主代理输入）

1. **VIEW_TARGET_Y 0.25 vs 任务书候选 ~0.30（−17%）**：实测 slot-0 涌现主导，0.05 步进近取法（zeph 0.10/oph 0.15 同型第六点）——「候选非约束」记档不回调。维持 0.25。
2. **树高锚 0.55 vs 涌现 0.532 = −3.3% 超 2% 带**：heightDomain slot-0 [0.48,0.62] 域中值锚 0.55（wind heightScale 1.81818 = 1/0.55）vs 实测涌现 0.532——超 hosta −0.5% 先例带，**记档上报主代理裁定**（回调位 COR_WIND position.y + COR_CANOPY_SHADE；3c 不动源）。
3. **M8 不开判定**：0.55-0.65 主体带 ×~7 ≈ 4-4.5m 距 M8 差 3.5m+——iris—misc 七先例 ×7 定档法距 M3 一档内不开自定档/远档（M3 消费成员第六例：iris 后 hosta/hyl/zeph/coreopsis 序）。
4. **盘心像素子窗 @M3/1m 不可分离**：disc 子窗（luma<160）读数 40px@default / 44px@foliage 双卡同值且 100% 位于帧底地面带 rows 1020-1079（植株 bbox maxY 539 之下——地面暖色经差分掩膜入窗的结构性污染，非盘心信号）；盘心深于舌片读向承重 = 近帧 VLM 视觉判读（可辨偏弱）+ 材质层级（discBronze luma 122 vs flowerGold 194，渲染 rayLuma 196.1 vs lit-disc 137.6）。真盘心像素窗待族门探针（花径 4-6cm 盘心 ~1.5-2cm @1m ≈ 30-40px 直径的可分窗口候选）。
5. **014.10R 白短波吸收修不适用活体确认**：rayMean b−r **−178.1**（M3）/ −179.6（1m）深负暖端稳定读数——3b「高饱和黄端结构性免疫」预判的 coverage 活体实证位（iris/hem 先例沿承）。
6. **canopy proxy 例外行（herb 同源第十一例）**：ASPECT_BAND_OVERRIDES `asset_herb_coreopsis: 0.65`（实测 canopy aspect 0.788 vs Mid 1.421 差 0.633——细葶多头簇场含花冠层上探〔canopy Y 0.601 超 Mid Y 0.532 +0.070，misc 穗冠同型第二例〕+ Mid XZ 0.374 被固定余量加宽至 0.763〔+104% hosta +103% 同档〕双向挤扁；**Mid XZ 带压线内 0.389 ≤ 0.7 无需覆写**——hosta/zeph 后第三个不越线者）+ 序对排除 19 翻转对（celtis/zelkova/bischofia/koelreuteria/ligustrum/salix/sophora/triadica/bungeana/yedoensis/cerasifera/persica/mume/spectabilis/lagerstroemia/osmanthus/euonymus/pittosporum/viburnum——中段 Mid 谱 1.0-1.15 密集段的挤扁方向差分，misc 19 对同型面）+ FACE_EXPECT { total 95, two 15, one 0, selected 15 }（15 簇 = fan 5 + 葶顶花冠 10 × 2 卡 × 2 面 + 干柱 35）+ 互异 46/46（0.788 中段回填点）——结构性非 proxy 缺陷，margin 比例化候选归 D33.7 族级复核。
7. **stats 逐位对账（vs 3a 实测带）**：default High **440**（管 320 + fan 60 + 茎生叶 40 + 花卡 20）/ Mid **430**（管 320 + fan 50 + 茎生叶 40 + 花卡 20）/ Low **200**（管 160 + fan 壳 20 + 花面壳 20）∥ foliage **60/50/20**（fan only + 管 0）——16 键 LOD 表 [440,430,200] ∥ [60,50,20] 逐位全中 ✓；cards 双卡 90 卡总（60∥30）✓；slots 8 槽 × 60 恒等 ✓。

## 契约缺口记档（归族级验收门）

- 黄花轴量级带：净 ray 差分 58px@M3 / 128px@1m 与 hem 橙轴/hosta 白轴的体量归一横照候选（占 materialPixels 比例口径）。
- 盘心像素可分窗口：花径 4-6cm @更近档（≥1m 协议内 1m 已试——盘心窗仍不可分；族门探针候选位）。
- canopy proxy margin 比例化：herb 十一例同源记档归 D33.7 增补后族级复核。
- 树高锚 −3.3% 出带：回调裁定归主代理（回调位已记档）。

## 帧与数据清单

- 帧 ×11：`3c-baseline.png`（统一基线帧）/ `-foliage` / `-side`（az118）/ `-backlit`（az245）/ `3c-empty.png`（skyRef）/ `3c-near-1m-default.png` / `-foliage` / `3c-near-1m-empty.png` / `3c-slots.png` / `3c-levels.png` / `3c-cards-1p2m.png`
- coverage ×4：default（gold 98px=ray 58+disc 40 · green 53.4% · rayMean r−g 31/g−b 147.1/b−r −178.1/luma 196.1）/ foliage（ray **0** · green 44.6%）/ near-default（ray 128 · green 70.1% · rayMean (236,205,56.4)）/ near-foliage（ray **0** · green 63.4%）——**净 ray 差分 58px@M3 / 128px@1m**
- stats ×5：default 440（管 320+fan 60+茎生叶 40+花卡 20）✓ / foliage 60（fan 60+管 0）✓ / levels 440/430/200 ✓ / slots 8×60 恒等 ✓ / cards 60∥30 + 不变量 60=30+30 ✓
- console 双 dump：0 字节 ✓（全机位含旋转检视）
