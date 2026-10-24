# T015.3 麦冬（*Ophiopogon japonicus*）3c 取证包

Step 3c（2026-10-25 会话——中断恢复「重验+补缺」链 3c 补缺轮）。
出图驱动 = `tools/t0153-capture-cli.sh`（agent-browser CLI 通道，t0152-capture-cli.sh
镜像派生：`__ophiopogon` + **M3 机位档消费实数**〔view 3 / viewCards 1 / viewSlots
2.5 / viewLevels 1.8——Stage 常量缺省即档；015.2 M8 档的地被最小端对位〕）；像素
量化 = `tools/coverage-ophiopogon.mjs`（coverage-hemerocallis.mjs 派生：skyRef
空帧采样护栏**沿 iris 蓝紫轴教训第二例**——day 天空同 B 主导，蓝果轴与天空同谱位
⇒ 差分掩膜 + skyRef 兜底为本轴主承重位〕+ **净蓝果轴换装**——信号窗
`b−r≥30 ∧ b−g≥30`，fruit #3d63cd b−r 144 / b−g 106 主锚入窗）。

## 帧清单（1920×1080，canvas 视口区 ≈ x∈[308,1600]）

| 文件 | 内容 | stats |
| --- | --- | --- |
| 3c-empty.png | 空场参照（M3 方位先定再卸——差分对天空/地面参照帧） | — |
| 3c-baseline.png | M3 3m 基线 default（day 预设 + freezeTime 冻风相位） | stats-default.json |
| 3c-baseline-foliage.png | M3 3m baseline foliage（双帧差分减数项） | stats-foliage.json |
| 3c-cards-1m.png | 双卡并排 1m（A default 盛果钴蓝密丛 ∥ B foliage 纯叶深绿毯——总面互异型 400 ∥ 160；**cards 帧距离按体量收缩记档**：1m〔015.2 2m〕——双卡总跨 0.81m 上取留边） | stats-cards.json |
| 3c-slots-2p5m.png | 8 槽全景 2.5m（4×2 网格——herb 第三例 8 槽横读〔015.2 4.5m 的体量收缩档〕） | stats-slots.json |
| 3c-levels-1p8m.png | 档位三连 1.8m（high 左 / mid 中 / low 右） | stats-levels.json |
| 3c-near-1m-default/foliage.png | 果级判读近帧 1m（**近帧协议 1m 地被变体**——果级 7.5mm @1m ≈15px 可辨〔iris 1.5m 协议的体量最小端收缩〕；<1m 不拍） | — |
| 3c-baseline-backlit/side.png | 逆光 az245 / 侧位 az118 多机位（3m） | — |

**console 双 dump 轮巡 = 全清零**（0 error / 0 warning / 0 log——含 M3 基线、
双卡、8 槽、档位三连、近帧 1m、转台、逆光、侧位全机位；回读链路经注入
log/warn 对照验证非空管道——**3b GLSL 活体验证收口**，015.2 三参 max 缺陷
教训位零复发）。记档：脚本内 `ab console` 步在 CLI 管道下挂起（帧与 stats
不受影响），双 dump 为会话尾手动补采（内容 = 全轮巡累计）。

stats 账目（default：管 120 + 卡 280〔fan 160 + 苞片 40 + **果 80**〕= **400**；
foliage：fan 160、管 0 = **160**——葶系统全链关闭；levels 三档合计 852 =
400 + 300 + 152〔**Mid 果卡 40 全量**——观果资产判例 + **Low 果面壳不烘焙**——
亚像素判定制〕；slots 8 丛 = 3200 = 400×8 跨槽恒等）与基线 JSON
（herb-engineering-baseline.json ophiopogon 成员行 [400,300,152]∥[160,80,32]）
**逐位一致**。

## 像素量化（净蓝果轴差分口径——2026-10-25）

coverage-default.json / coverage-foliage.json（M3 3m 双帧差分）+
coverage-near-default/foliage.json（1m 近帧对）。**植株带口径**（剔除帧底
状态栏污染带 y ≥ 1020，015.2 同款底带护栏——UI 蓝字为全帧蓝轴主污染源）：

| 读数 | default | foliage | 差分 |
| --- | --- | --- | --- |
| 植株带 diff px | 774 | 632 | 果/葶层 +142（default 独有卡面） |
| **净蓝果轴（植株带）** | **17 px** | **0 px** | **17 px——观果覆盖主读数** |
| 净蓝果轴（1m 近帧对） | 44 px | 0 px | **44 px——果级判读位实证**（7.5mm 果盘 @1m 可辨） |
| 绿支（植株带） | ~12 px（1.6%） | ~0 px | 信息读数（见下记档） |

- **果藏叶下下行带约束 ✓**：蓝轴行带人口 y420-460 ⊂ clump 带 y402-460 的
  下 2/3 段（M3 基线）——果位下垂侧 + 俯垂 60° 的几何真值（果层不高于叶面）
  在像素层落位；不现高于叶尖的上行带。
- 净蓝 17px 量级对照预期：40 果位 × 7.5mm 藏叶下（可见度 ~5-10%）@M3 3m
  ≈ 果径 1.4px 的统计混相端——与 iris 净蓝紫轴 1837 px @M3 3m〔18 朵 × 10cm
  大花高盖度〕/ 萱草净橙红轴 253 px @M8 7m 的**观果低位盖度读向**一致
  （远读钴蓝身份主承载 = crownBlossom 冠色行 #2e5342——净蓝轴为近读果层实证位）。
- **绿支低读数记档（信息读数）**：细线叶宽 1.35-3.24mm @M3 3m / @1m 均
  亚像素-1-2px 级——密丛毯剪影经线质量混合读出（裁剪放大目检：深绿细线
  密丛 + 钴蓝点 2-4 颗中下部 ✓ 剪影近等径低丛 ✓ 无渲染异常），greenPct 与
  iris/hem 宽叶带（28.9%/29.4%）不同量纲不可直接对照——归族门观果带重定
  （nandina 红果轴蓝轴对位一并）。
- 差分护栏实证：原始帧 y400-1020 有 ~1453 蓝底噪（背景恒定人口——天空下沿/
  UI），双帧差分天然相消 + skyRef 兜底——iris 蓝紫轴教训的护栏设计验证。

## 3c 实测定档记档（Stage 派遣位）

- **VIEW_TARGET_Y = 0.15**（丛簇中点口径：slot-0 default 涌现 **0.2769m**〔探针
  经 asset 入口 build 全链〕中点 0.1385 → 0.05 步进近取 0.15——iris 0.20 / hem
  0.60 同法；任务书预估 ≈0.1m，**实测偏差 +50% > 2% 回报记档**：涌现高 =
  叶顶近直立上探端〔stats.totalHeight 域涌现 0.2307 × 1.2〕非中点漂移）。
- **材质树高锚偏差回报（>2% 门槛命中——归主代理裁定）**：3b 锚 0.225m（域中值）
  vs 涌现 0.2769 = **+23.1%**（叶顶近直立上探包络——体量主体 fan 密丛带；
  iris +14.3% / hem +7.3% 同判谱系第三点）；回调位 = OPH_WIND position.y 行 +
  OPH_LEAF_SHADE 丛冠基行（3b 模块头既档）——本 Step 零触碰 3b 交付，锚维持
  域中值口径记档。
- 8 槽带复核（3c 探针 2026-10-25）：h 0.2027-0.3195 / wMax 0.3397 ⊂
  proceduralProfile [0.20,0.32]×[0.11,0.34] 带内（proceduralProfile 落带 it 绿）。
- 排距/机位：CARDS/SLOTS/LEVELS/WIND 0.6m（冠幅最大 0.34 防交叠余量 ≈0.26m）
  / viewCards 1 / viewSlots 2.5 / viewLevels 1.8 / 近帧协议 **1m**（<1m 不拍）。
- canopy proxy 例外行（broadleafCanopyProxy.test）：**67 面**（干柱 35 + 16 卡
  32——fan 即结构 8 簇全双卡，少大卡构型第六例）；ASPECT 单行带 0.89
  （canopy 0.459 vs Mid 1.341——0.20m 密丛毯 Mid XZ 0.202 → canopy 0.890
  〔+340% 固定余量比例放大——iris +175%/hem +124% 的体量最小端极端例〕；
  序对排除〔密丛毯扁毯 vs 近直立整丛剪影结构差分〕；**XZ 跨度带 |0.688| ≤ 0.7
  全过免覆写**——iris/hem 均需 MID_XZ 覆写而麦冬免——记档）。

## 交付对账（3c 会话）

- `src/runtime/procedural/tree/ophiopogon/ophiopogonStage.ts`（新——M3 档 +
  双卡/八槽/三档/风动/转台全能力 + import.meta.env.DEV 守卫经 bootstrap 表驱动
  挂 window.__ophiopogon）
- `speciesRegistry.ts` ophiopogon 行（canopy/canopyMaterial〔OPH_WIND 十常数 +
  变奏 + 透射 0.28 转录〕/crownPresets 双行/stage/materials）——BROADLEAF_
  CANOPY_CROWN_PRESETS 与 EXPECTED_PRESETS/EXPECTED_TAXONOMY registry 派生
  自动 +1 行/+2 键。
- 五锁表：bootstrap 数组 +1 行（60→61）｜ phase1 +59→+60（总数 72→73）+ id 行 ｜
  assetColorPresets it 标题 59→60 + canopy 键 **61→63**（双卡两键）+ 两处注释链 ｜
  assetTaxonomy 表头 **59→60** + herb 链注 ｜ broadleafCanopyMaterials
  **40→41 ×3 it + 键 120→123** + 冠色互异 39→40 + ophiopogon 变奏分支 it（第十五）
  + 冠色对账分支 ｜ broadleafCanopyProxy **40→41** + FACE_EXPECT 67 面例外行 +
  ASPECT 带 0.89 + 序对排除 + 形态比互异 41。
- treeCanopyChain registry 派生免改 ✓（43/43 绿——42→43 随行数派生）；herbFamily.mutation 28 绿
  （baseline 派生自动纳入 ophiopogon——briefing 预期兑现）。
- assetTaxonomy 实测落带 it 超时提档 120s→240s（六十一资产满核并行饿超——隔离单文件
  全绿、负载敏感非回归，30s→60s→120s→240s 历次同型机械加固先例链沿承，行内记档）。
- 三门槛终态：typecheck 零错 ✓ ｜ check:layers 948 过 ✓ ｜ **npm test 全量
  8146/8146 绿 ✓**（含全部定向件：ophiopogon 四件 + 入口 7 it + 五锁表 +
  canopy 双件 + herbFamily.mutation 28）。

## Step 4 身份判定（主代理，2026-10-25——三必做）

**结论：三必做全 PASS——①身份判定七位全过（VLM 导航三帧 + 像素/几何真值定案；
两处 VLM 弱读向经像素仲裁否证、一处归族门）②统一基线帧 3c-baseline.png（M3 + day
+ freezeTime）③契约缺口无阻塞（HerbShapeProfile 转正后纯消费 + D31.2 文档级谱位
补记——零字段结构改动）。**

| 判定位 | 读数 | 判据链 |
| --- | --- | --- |
| 低矮等径密丛株型 | PASS | VLM @M3「~30-50cm 级疏散直立小丛」+ @1m 丛幅近等径；几何真值 8 槽 h 0.2027-0.3195 / wMax 0.3397 ⊂ Spec 丛高丛幅 15-30cm 带内（proceduralProfile 落带 it 绿） |
| 细线叶直立微弯（弯垂最小端） | PASS | VLM @M3/@1m 双帧「细线形、直立略外倾、无明显下垂」——vs 萱草强下弯 / 鸢尾外弯拱的族内第三姿态位；fanArch 域低端实现 + Structure 测试锁 |
| **叶色深绿荫生调** | **像素仲裁 PASS** | VLM 双帧读「亮草绿/中绿（无深墨绿感）」→ **像素真值否证**：近帧植株带绿像素中位 **RGB(28,51,39)**（g−r 23 深绿 G 主导暗调）与色锚 leaf 0x2c5132(44,81,50) 同谱——VLM 亮度校准伪读（day 阳面高光叶影响），Spec「dark green + shade-grown dark green leaves」承重成立 |
| 低出葶（藏叶下） | PASS（几何真值主链） | 葶系统 v < 3 域无高于叶面构件——果行带 y420-460 ⊂ clump 带 y402-460 下 2/3（像素层落位）；VLM @M3/@cards 未见高出叶丛直立花茎 = 低出直证（读向正向利用） |
| 蓝果点层（盛果 default 独有） | PASS（三源承证） | 像素：净蓝果轴差分 M3 **17px** / 1m 近帧 **44px**（default−foliage 双帧差分，foliage 恒 0）+ stats 果 80 tri default-only + VLM @近帧「少量蓝紫小果点状散布叶丛内、不高于叶面」；@M3/@cards VLM 不可辨 = 分辨率限读向（iris 朵级近帧同判谱系）——像素差分定案 |
| 双卡互异 ∥ 同足迹 | PASS | cards-1m VLM：叶丛形态一致 + B 纯叶 + 足迹同量级；rng 恒等 harness 锁 + 双卡互异守恒断言（400 ∥ 160 总面互异型第三例） |
| console 全机位 | PASS | 0/0/0（双 dump 轮巡含转台/逆光/侧位——GLSL 活体零缺陷，015.2 三参 max 教训位零复发） |

**主代理裁定三项（3c 回报承接）**：①**材质树高锚 +23.1% 维持域中值口径不回调**——
涌现 0.2769 ⊂ Spec 丛域 [0.15,0.30] 上段；锚语义 = heightDomain 域中值（确定性）非
涌现包络（rng 依赖）；iris +14.3% / hem +7.3%「体量主体带例外」判例链第三点记档，
0.28m 体量上绝对差 0.05m 对风相位归一无实效影响。②**greenPct 1.6% 低读数归族门
015.10 观果带重定**——细线叶 1.35-3.24mm 亚像素宽为构型物理现实非密度缺陷，与
iris/hem 宽叶带（28.9/29.4%）不同量纲（nandina 红果轴对位一并）。③**assetTaxonomy
超时 120s→240s 确认机械加固**——61 资产满核饿超，历次同型先例链沿承非回归。

**遗留归族门（015.10）汇总**：①丛簇密度/毯观感横照（VLM @1m「丛心不密实透见地面」
读向——真比例大卡单株丛簇单元的结构位必然 vs 走茎成垫密植观感〔散布混植面〕；
hemerocallis 丛簇疏朗读向同型第二例 + FRPS「体态变化较大叶丛密疏」主轴记档）
②观果覆盖带口径（净蓝果轴量级带 + greenPct 量纲——nandina 红轴蓝轴对位横向裁定）
③levels 正交机位探针（族既有候选——斜视读向第三例沿承）④绿支量纲失读（细线叶
构型绿覆盖口径族门重定）。
