# T015.5 葱兰（zephyranthes）单资产验收取证 — 判定表

> 会话：2026-10-26 恢复轮（前会话 01:25 [1308] 回传丢失型中断于 3c 派遣前——「重验+补缺」收口）。
> 机位：M3 草本档第四消费成员（0.2244m 主体 ×~13 ≈ 3m）+ 近帧 1m 地被变体（白花开幅 4-5cm @1m ≈90px 大花端——vs oph 果级 15px 的花径回摆）。
> 工具：`tools/t0155-capture-cli.sh`（帧采集——镜像 015.4）+ `tools/coverage-zephyranthes.mjs`（净白花轴第二数据点口径：高亮低饱双阈 + skyRef 空帧护栏主承重 + default−foliage 双帧差分——gardenia→hosta 承接第三例）。
> Stage 实测定档：VIEW_TARGET_Y **0.10**（slot-0 default 涌现 0.2244 / foliage 0.2243 近等高共构包络 → 0.05 步进中点值近取——任务书候选 ≈0.15 域中值未采纳，oph「预估 0.1 实测 0.15」同型对位记档不回调）；风动高度锚 0.225 vs 涌现 0.2244 = **−0.3% ⊂ 2% 带内**不触发校准回调（hosta −0.5% 后谱系第二点带内）。

## 身份判定表（VLM 双帧导航 + 像素/几何真值定案）

| # | 判定位 | 判据 | 证据 | 结论 |
|---|---|---|---|---|
| 1 | 株型：低矮等径密丛 | NC State H=W 15-30cm 等径 + heightDomain 0.15-0.30 | VLM「低矮密丛近等径」双帧一致 + w/h 实测 0.594–0.924 双卡合读 ⊂ 族带 [0.53,1.235] 不越界（等径-偏窄主锚——fanBaseRadius 0.28 密聚端鳞茎分生丛涌现） | PASS |
| 2 | 叶：细线形直立-外弯 | 狭线形 20-30cm × 2-4mm + P3 丝状直读 | VLM「细线形直立/弧形散开」两读一致 + aspect 60-100 偏宽端 + **terete 近圆柱截面**（扁叶两面微色差 absence 测试锁——vs oph 扁平两面色差分） | PASS |
| 3 | 叶色：亮绿第五绿 | FRPS 亮绿/FOC bright green/NC State 三源 | VLM「亮绿至中绿」+ 绿像素 g−r **54.9** 鲜端（greenMean (126.6,181.5,157.4)）+ 同绿对教训锁与 iris/hem/oph/hosta 四绿逐位互异（第五绿 0x45ab58） | PASS |
| 4 | 葶：近等高-微高出带 | Spec Inferred 0.8-1.5 → 工程带 0.78-1.00 收敛 | 几何真值：default 涌现 0.2244 ∥ foliage 0.2243 近等高（葶顶与拱折叶顶共构包络）+ 白轴行带 ⊂ 葶顶段（M3 rows 360-419 上段行带）+ 葶拓扑三零值最简测试锁（branchCount 0 / caulineLeafCount 0 / 苞片 1 枚）；VLM「明显高出」弱读记档不承重（hosta 花朝向同判——几何+测试锁承重） | PASS |
| 5 | 花身份：白花单生星状碟形 | 白花第二例：Showy + 白色 crocus-like + 6 离生披针片几无管 + 单葶单花 solitary 四方直证 | 近帧 VLM「2-3 白色小花各自单生葶顶不成簇」正向直证 + 净白花轴差分 **47px@M3**（95−48）/ **86px@1m**（1186−1100）+ **014.10R 白短波吸收修第二强制消费活体**：whiteMean b−r **−16.5 暖端翻转**（vs 基色 +3 微冷/未修 +38——b 强衰减生效；VLM「淡黄/米白」暖白远读直证）+ luma 223.8 / spread 16.5 高亮低饱入窗；六瓣数/黄橙药/蕾外粉晕/褐红总苞 = 亚像素弱读记档——cos6θ 六瓣场 JS 镜像 + 粉晕色层/橙药点环/褐红总苞 SDF 测试锁承重（56 材质 it 全绿） | PASS |
| 6 | 双卡互异（default 盛花 ∥ foliage 纯叶） | presetSplitsGeometry 总面互异型 218∥50 + rng 恒等 214 | VLM 双问「default 带白点层泛白混相 / foliage 纯绿零花」+ coverage 双帧差分同足迹（diffMask bbox 同带 757-1031 × 396-1073）+ cards 帧冠色可辨（crownBlossom 0x79c187 白混相 ∥ crownFoliage 0x63c47c 纯绿）+ stats default-only 花卡 6/总苞 6 | PASS |
| 7 | console / 渲染缺陷 | 零错误零警告含转台 + 无破面闪面悬浮穿地 | `tools/3c-console-dump.txt` + `3c-errors-dump.txt` **双 0 字节**全机位 + 六帧 VLM 无缺陷读向（baseline/side/backlit/slots/levels/cards） | PASS |

## 附加判定（疑点触发面）

| 判定位 | 证据 | 结论 |
|---|---|---|
| 统一基线帧 | `3c-baseline.png`（M3 + day 预设 + freezeTime） | 就位 |
| skyRef 空帧护栏 | `3c-empty.png` + coverage skyRef (90,147,211) 帧级采样 | PASS |
| LOD 档间连续 | `3c-levels-1p5m.png` VLM「轮廓体量高度一致无断崖」+ stats-levels（High 218 / Mid 198 / Low 176 ∥ spanRatio 带 mid [0.94,1.001] / lowH [1.03,1.1] / lowW [0.99,1.26]）+ Low 褐红总苞不烘焙（蕾鞘归葶区近读——hem/hosta 大苞同判）+ 管拓扑 144 三档恒（band 地板判定制：隔站抽稀 96 ⇒ Low 128 < 族带下界 130 双否决） | PASS |
| 8 槽形态互异 + 身份一致 | `3c-slots-2m.png` VLM「体量/丛径/疏密渐变互异 + 无跨物种漂移」+ w/h 全槽 ⊂ 族带 + 8×218 恒等 | PASS |
| 风动（疑点面记录） | 相对摆幅 4.9% 族内最低端（肉质 fleshy 厚叶刚度——裁定 1 兑现）+ 频率 1.8 谱系最高端（体量最小端轻质量）；console 全机位零输出 | 记档 |
| M3 帧 branchPct 69.7% | 0.2m 主体 @3m ≈85px 的 AA 边带 + 地面接触影结构性占比（vs hosta 20.2% 大体量对照）——小体量远距帧口径读数非异常；净白轴差分不受影响（UI 白字污染带双帧同相消） | 记档（oph 同判续例） |

## 裁定与记档（主代理）

1. **VIEW_TARGET_Y 0.10 vs 任务书候选 0.15（−33%）**：实测涌现 0.2244 主导，0.05 步进中点值近取法第五点；oph 先例「预估是候选非约束——回报记档不回调」同型。维持 0.10。
2. **VLM「花葶明显高出」弱读**：几何真值近等高（0.2244∥0.2243）+ 白轴行带 ⊂ 葶顶段 + 葶高域测试锁承重；弱读归 VLM 小体量远距感知放大，记档不承重。
3. **近帧花细节亚像素**：六瓣数/药色/粉晕/褐苞 @1m 不可辨为物理预期（单花 4-5cm @1m ≈90px——瓣级 <15px）；身份承重移至材质测试锁（JS 镜像形位断言全绿）+ 单生拓扑 VLM 正向直证。

## 契约缺口记档（归族级验收门 015.10）

- 净白花轴量级带：hosta 528px@M3 / zephyranthes 47px@M3 两点跨量级（体量差 ~3×）——族门观花带白花端按「占 materialPixels 比例」归一重定候选（hosta 41% / zeph 7.4%）。
- 密丛毯密度横照：zeph 10 卡 / oph 16 卡 / iris 10 卡三密度点已集——族门横向观感对照。
- levels 正交机位第四例：沿族门探针（herb 族 Visual Probe 归族门前置）。
- 「风雨兰」混称域 + 韭莲粉花端 + 属内品种系谱：域外变体线记档（判例链第六例）。
- 半常绿谱位：宿存轴第五点（常绿/常绿/落叶/落叶/半常绿）——族门季相横照候选。

## 帧与数据清单

- 帧 ×10：`3c-baseline.png`（统一基线帧）/ `-foliage` / `-side` / `-backlit` / `3c-empty.png`（skyRef）/ `3c-near-1m-default.png` / `-foliage` / `3c-slots-2m.png` / `3c-levels-1p5m.png` / `3c-cards-0p8m.png`
- coverage ×4：default（whiteAxis 95px/7.4% · green 22.9% · branch 69.7% · g−r 54.9）/ foliage（48px/4.2% · 20.4% · 75.4%）/ near-default（1186px/6.0%）/ near-foliage（1100px）
- stats ×5：default（卡面 37×2〔fan 25 + 总苞 6 + 花 6〕+ 管 144 = 218 ✓）/ foliage（fan 25×2 + 管 0 = 50 ✓）/ levels（218/198/176 + 总苞 Mid 12 全量 Low 0 ✓）/ slots（8×218 ✓）/ cards（218∥50 ✓）——与 herb-engineering-baseline zephyranthes 行逐位一致
- console 双 dump：0 字节 ✓
