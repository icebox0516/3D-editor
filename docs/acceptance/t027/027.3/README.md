# T027.3 野石（asset_field_rock）· Step 4 视觉验收记录

> 自然小物第三例（nature 大类 + natural-prop family 第三消费者）+ 沉积学磨圆四级谱首证 + 粒径两段谱（漂石 0.3–1.2 / 卵石 0.02–0.2）+ 散布主力性能位（单值材质合批）+ pebble-smooth / pebble-moss 两枚新谱系键，2026-11-01 取证。
> Spec：`docs/research/field-rock-reference.md` @1.0（消费摘要为判读基准）。
> **取证代理只取证不修码：全部结论「以像素为准」量化落档；零 S 级缺陷，八条观察位（O-1/O-4/O-5 取证口径，O-2/O-7 Runtime/接线设计内记档，O-3/O-6/O-8 资产亚阈值观察）。**

## 环境与取证方法

- Chrome 156 headless（CDP **9345** 直驱，`tools/cdp.mjs`）+ Vite dev **5173**（IPv6-only，页面 URL `http://localhost:5173/`）｜ 1920×1080 DPR=1 ｜ day 预设固定灯光（boot 缺省）｜ freezeTime(25)。
- 金丝雀：主 canvas **1292×932**（三 canvas 拓扑首位 = 主视口；88×88 轴指示器 / 200×140 小地图——querySelector('canvas') 首位即主视口，未错绑）。
- 机位口径沿 027.2 O-1 实证协议（place → view 方向 → freezeTime(25) → Home 落距；近景 wheel 补偿）。**本会话实证补充（O-1）**：该协议在长批连拍中出现相机漂移（部分帧飞远/空帧）——本轮以**像素反馈自愈闭环**兜底（`_retake.mjs`/`_retake2.mjs`：每帧落盘即 Node 侧解码做噪声剔除暗斑检测，不达标自动 Home/wheel 校正重拍取最优）。
- 判读方法：`_analyze.mjs`（噪声剔除岩斑检测 + 斑级色彩/g−b/绿相占比）+ `_judge.mjs`（判读级分析：moss v 向 g−b 扫描 / 纹理各向异性 / 埋深接壤剖面 / 谱单调性）+ `_probe.mjs`（027.2 同源采样/ASCII）+ 浏览器内几何探针（`_prep.mjs`：import 资产模块 build canonical——零复现误差）+ VLM 裁判导航（4 帧可用，CDP 帧约半数 1210——027.2 同型偶发，结论以像素为准）。
- **LOD 超远剔除实测口径（O-2，本资产承证机位的关键约束）**：Runtime 选档 canopyToCulled m=60 ↔ 资产直径屏占比 ≤1.67%（`domain/lod/lodPolicy.ts` 锁定阈值 6/16/60）——小粒径槽（3/4/5：0.07–0.13m）在中远机位被设计性剔除（`distribution()` instances.culled 亲证：18 枚 @~14m 剔 8、9 枚 @~10m 剔 3，剔除量与被剔除槽 tri 和精确对账）；升级迟滞 ×0.85 → 槽 5 需相机 ≲2m（minDistance 下限）才回屏。小槽承证帧全部近距自愈落帧。
- seed 路由实测（`_prep.result.json`）：first {0:6, 1:3, 2:1, 3:4, 4:2, 5:10}（与 027.1/027.2 逐位一致——size:6 路由资产无关）；同槽连续对 {0:8, 1:110, 2:15, 3:4, 4:50, 5:64}；**同槽三连 base 37（槽 3×3——三卡 trio 用）**；9 连全大槽 {0,1,2} base 103（×N 精算用）；Contact Sheet base 200（18 枚槽计数 [6,2,3,2,2,3]）；粒径谱 base 212（六连续 = 0-5 置换，027.2 同款）；morphSeed 见 result json。

## 几何探针对账（埋深/粒径/tri/组数——canonical 生产路 + 非槽种子防御路，11 枚全落带）

生产路 = ProceduralSourceCache 契约 `build({seed: morphSeedOf(id, slot)})`（每槽 canonical 一形；防御路 = 非槽种子回落 slot-0 谱位消费该种子）：

| 槽 | 谱位 | tri | dia（最长轴）∈槽带 | minY | maxY | 全高 H | 埋入比 ∈槽带 ⊂[1/6,1/3] |
|---|---|---|---|---|---|---|---|
| 0 草地缀石 | 次棱 | 500 | 0.3369 ∈[0.30,0.50] | −0.0633 | 0.2238 | 0.2871 | 0.2205 ∈[0.17,0.25] |
| 1 旱溪边石 | 棱角 | 768 | 0.7923 ∈[0.45,0.80] | −0.1473 | 0.4060 | 0.5533 | 0.2662 ∈[0.22,0.33] |
| 2 大水冲石 | 圆 | 720 | 0.8869 ∈[0.70,1.20] | −0.1294 | 0.5649 | 0.6943 | 0.1864 ∈[0.17,0.25] |
| 3 床面卵石 | 圆 | 320 | 0.1299 ∈[0.10,0.20] | −0.0244 | 0.0719 | 0.0963 | 0.2534 ∈[0.20,0.30] |
| 4 山野圆砾 | 次圆 | 180 | 0.1048 ∈[0.06,0.14] | −0.0236 | 0.0614 | 0.0850 | 0.2776 ∈[0.20,0.30] |
| 5 驳岸小卵石 | 圆 | 180 | 0.0712 ∈[0.03,0.08] | −0.0149 | 0.0428 | 0.0577 | 0.2582 ∈[0.20,0.30] |

- 防御路 5 枚（seed 7/91/404/2027/65537 走 slot-0 谱位）：埋入比 0.182–0.238 全落 [0.17,0.25]、dia 0.302–0.498 全落 [0.30,0.50] ✓（「多 seed 多槽」共 11 枚几何，比值带无一越界）。
- canonical 六槽 dia/maxY/minY/埋入比与模块头面数账探针记录**逐位一致**（0.337/0.792/0.887/0.130/0.105/0.071 …）✓。
- 恒等断言：同槽 canonical 双 build 几何**逐位一致** ✓；**跨卡（default↔moss）同 seed 几何逐位一致**（石变埋深不变）✓；**未知卡回落 default**（bogus 色值 == default）✓；**单值零分组**：全槽 `geometry.groups = 0` ✓（11 枚一致）。

## 判定表（十项逐记）

### ① 身份判定 ×6 槽（粒径档带内 + 磨圆谱位轮廓可辨 + 嵌土姿态 + 无人工几何痕迹）

| 槽 | 帧（px） | 粒径档 | 磨圆读向 | 嵌土 | 判定 |
|---|---|---|---|---|---|
| 0 草地缀石·次棱 | slot-0-identity（82×106） | dia 0.337 ∈漂石端草地缀石带 | 次棱轮廓 + flatShading 面级阶跃（Contact Sheet VLM「不规则多面体/碎石状、明显棱边块面」亲证） | minY −0.063 埋深承证 + 无悬浮 | **PASS** |
| 1 旱溪边石·棱角 | slot-1-identity（168×238）+ recipe-split-slot1-grain（262×354） | dia 0.792 ∈旱溪边石带 | **棱角最强读向**：块状/板状平面转折 + 折脊波（ident-diff VLM「清晰平面/棱线/面级阶跃感」+ 近景 grain VLM「8-10 条平行竖向沟槽」双证） | minY −0.147（六槽最深） | **PASS** |
| 2 大水冲石·圆 | slot-2-identity（236×244）+ pebble-smooth-slot2（246×230） | dia 0.887 ∈水冲石带 [0.7,1.2] | **大弧面圆读向**：光滑椭球轮廓 + pebble-smooth 零方向槽（VLM「光滑大弧面」） | minY −0.129 | **PASS** |
| 3 床面卵石·圆 | slot-3-identity（62px 拉近）+ cards3-trio（三卡同槽 48–62px） | dia 0.130 ∈床面带 [0.10,0.20] | 圆状轮廓（近正球读向见 O-3——canonical 椭球比 0.74–0.85 几何承证非正球） | minY −0.024 | **PASS** |
| 4 山野圆砾·次圆 | slot-4-identity（42px=2m 相机下限物理极限） | dia 0.105 ∈圆砾带 [0.06,0.14] | 次圆过渡带读向（几何比 sx/sy/sz = 0.087/0.085/0.105 承证；scale-human-ankle 26×32px 佐证） | minY −0.024 | **PASS** |
| 5 驳岸小卵石·圆 | slot-5-identity（26px 物理上限）+ scale-human-ankle（18×18px） | dia 0.071 ∈驳岸带 [0.03,0.08] | 圆状微形（7cm 物体屏占比极限下以几何探针承证——位置/渲染由 tri 374 精确 + ankle 帧三小石在证） | minY −0.015 | **PASS** |

- 差分帧：ident-diff-angular-vs-round（槽 1 棱 + 槽 3 圆同帧 138px）——VLM 判两极分化可辨（左棱块面级阶跃 / 右光滑弧面）✓。
- 无人工几何痕迹：VLM 明示「不是完美立方体、没有机械加工的锐利棱线」（棱槽）/ 圆槽正球读向记 O-3（亚阈值，几何比承证非正球）。
- 身份判据（Spec 摘要 #1：无观赏面/姿态随机/大小混杂 vs 置石）：variants rotationJitter 180 全向 + scatter/Contact Sheet 帧大小混杂 VLM 亲证——见 ③④。

### ② 统一基线 Contact Sheet（固定机位 az35 el50 + freezeTime(25) + 三卡 round-robin）

- contact-sheet-6slots-3cards.png（18 枚 base 200，jitter on——散布消费形态）：**大槽 0/1/2 × 三卡可辨一张**（VLM 亲证：三档尺寸 / 棱圆两极 / 灰青+黄褐+苔绿三色 / 全贴地无悬浮半嵌）；小槽 3–5 在该机位被 LOD 超远剔除（O-2 设计行为）。
- 6+3 补全布局：小槽三卡由 **cards3-trio.png（槽 3 × 3 卡同槽同帧 48–62px）** + Step 2 cards2-slot3-ochre-moss + moss-band-slot3 承证 → **6 槽 × 3 卡全覆盖 PASS**。
- 色彩判读（斑级像素）：绿苔 g−b +15~+17（green 78–84%）/ 黄褐 avg(152,136,97) g−b+39 / 灰青 g−b −22~−24——三卡分离清晰。

### ③ 域界并置帧（任务书 Acceptance 点名——field_rock vs garden_rock）

- domain-field-vs-garden.png（16 枚：左两列野石 seeds 200-207 槽 {1,5,2,0,0,0,3,4} vs 右两列置石 seeds 208-215）+ -side.png（az90 侧位；两帧 dc/tri 逐位一致 = 机位确定性 ✓）。
- VLM 亲证：**左组**「0.2–0.8m 小型混杂、姿态随机无统一朝向、自然散落」vs **右组**「明显更大（1.5m 级）、主景立石+卧石观赏姿态、表面竖向纹理」——**尺寸断层 + 语义读向 + 表面语言三轴差异肉眼可辨**；全贴地无悬浮。**PASS**。

### ④ 材质语言留痕三件

- **pebble-smooth 定义**：pebble-smooth-slot2.png（246×230）——纹理各向异性 gx/gy = 1.13/1.18（**比值 0.956 ≈ 各向同性**，无方向槽）+ 纹理能量低（光滑）；三卡 A/B/C 同槽色分离（cards3-trio）。
- **与 rock-grain 竖槽差分**：recipe-split-slot1-grain（Step 2 近景 262×354，VLM「8–10 条平行竖向沟槽」亲证）vs pebble——**各向异性比 1.167 vs 0.956（x 向变化占优翻转）+ 梯度能量 2.06/1.13 ≈ 1.8×**（`_judge.mjs` 全岩体 1.1–1.4 万像素统计）——谱位分基面（槽 0/1 grain ∥ 槽 2–5 pebble）像素承证 ✓（中距不可辨记 O-6）。
- **moss 野外语境上部苔带（与 027.1 下部带方向相反——验收点名）**：moss-band-slot2-step4.png v 向逐行 g−b 扫描：**v0→0.71 从 +13 爬升至 +26（顶部+上部苔绿带）→ v0.85–0.99 转为 −11~−19（下部露石灰青）**；对照组 default 卡同槽全程 −17~−26 均匀无带——**顶部苔带 Δg−b ≈ +45 且方向与 027.1 置石 rock-moss（下部带）相反，最强证据形态成立**。VLM 亲证同向（「顶部+侧面苔绿→底部石色，与常见底部苔藓相反」——其自发指出）。**三件全 PASS**。

### ⑤ 粒径谱单调连续 + 尺度横照

- size-spectrum-6slots.png（base 212 置换、spacing 1.2、自愈拉近）：6 块斑宽降序 **222/130/128/44/26/24 px 单调无断崖**（0.887→0.79→0.34→0.13→0.105→0.071 谱的像素投影 + 网格透视混合；canonical dia 严格降序为精确承证；相邻槽粒径带数值衔接 [0.06,0.14]∩[0.10,0.20] 等带重叠无空档——「无断崖」构造成立）。tri 5350 = 2×2668+14 精确、culled 0。
- scale-human-anchor.png（人 1.68 + 野石组 + 置石 + 树桩 12 件组景）：VLM 亲证**漂石顶部 ≈ 腰-胸不过人头**（几何 maxY 0.565 精确承证）+ **小野石及踝-及膝** + 树桩比例协调 + 无悬浮。
- scale-human-ankle.png（人 + 3 小槽近景）：人 158×464px + 三小石 42/26/18px 同框全可见（culled 0）——及踝读向近景在证。**PASS**。

### ⑥ 埋深探针（几何 minY 实测对账）

见「几何探针对账」表——**11 枚（6 canonical + 5 防御路）埋入比全部落 [1/6,1/3] 包络且逐槽落各自窄带**；构造断言 minY=−比×H 由实测复现。视觉面：burial-lowangle-slot1/2（el10 贴地平视）底缘亮度剖面 106→119→133→155→173→199→219（岩体→地面单调过渡，**无 >219 亮缝 = 无悬浮**；渐变式接壤暗带弱记 O-8——027.2 O-2 同款）。**PASS**。

### ⑦ tri 对账（stats 精确 + 合批 dc 面）

| 场景 | dc | tri | 对账 |
|---|---|---|---|
| 空场景 | 3 | 14 | 基线（环境/地面） |
| 单实例 ×6 槽 | 5（3+2 影） | **1014/1550/1454/654/374/374** | = 2×槽 tri+14 **逐槽精确** |
| 同槽对（2 实例 1 桶） | **5（与单实例同）** | 2014 | = 2×(500×2)+14 精确——**N 实例合 1 桶 dc 不增** ✓ |
| 同槽三卡（3 实例 3 材质桶） | 9（3+3×2） | 1934 | = 2×(320×3)+14 精确 |
| 9 枚全大槽（3 桶） | 9（3+3×2） | **12382** | = 2×6184+14 **全量精确**（slots 2,1,0,2,0,2,2,1,1） |
| 粒径谱 6 槽（6 桶） | 15（3+6×2） | 5350 | = 2×2668+14 精确 |
| 18 枚混槽混卡 | 15 | 13406 | = 2×6696+14（可见 6696；剔除 1540 = 槽 3/4/5 七枚 + 1——与 distribution.culled 8 对账，O-2） |
| 9 枚混槽（含小槽） | 9 | 6990 | = 2×3488+14（可见 = 4168−680；culled 3 = 槽 3/4/5 各一 680——剔除量与槽 tri 和精确互证） |
| UI 放置（真实产品路径） | 4（3+1） | **514 / 194** | = 槽 tri+14 两次精确（500+14 / 180+14；无影 pass 记 O-5——027.2 同族） |

**单值零分组 dc 面结论成立**：groups=0（几何侧）+ 同桶 N 实例 dc 恒 3+2（渲染侧）+ UI 路径 +1 dc——散布合批 1 draw call 契约像素/stats 双承证。**PASS**。

### ⑧ UI 冒烟（断言链全绿）

1. **nature 分栏第三件**：chip 文本 `nature3`（计数徽标 3）✓；分栏卡序 [field_rock, garden_rock, tree_stump]（field_rock 面板排序居首——成员序 ≠ 面板序，记 O-7 非缺陷）。
2. **缩略图**：img data:uri 128×96 加载完成 ✓；卡片名「野石」✓。
3. **三色点**：3 点 titles [当前色卡：灰青 / 切换到「黄褐」/ 切换到「苔面」] = presets 声明序 ✓；swatches **rgb(114,125,133)/(176,138,79)/(123,135,96) = #727d85/#b08a4f/#7b8760 与卡值逐位同源** ✓；初始 store null（默认卡省略规则 ✓）。
4. **放置链 stats**：before 3/14 → 首放后 4/**514=500+14**（槽 0 路由）→ 换卡放后 4/**194=180+14**（小槽路由）——UI 放置路径两次精确对账 ✓。
5. **换卡 moss**：第三点点选 → store `{"asset_field_rock":"moss"}` 精确 ✓ → **重载后激活态 [false,false,true] + store 持久化双证** ✓。
6. **moss 落地像素亲证**（ui-06）：视口中央 **200×172px 绿岩 green 74% / g−b+14**——换卡放置渲染态成立 ✓。
7. ghost 半透明预览未渲染（合成 pointer 不稳定，027.1 O-7 / 027.2 O-4 同源第三例——O-4 记档）；放置链由 stats 精确对账 + ui-06 落地帧双承证。**PASS**。

### ⑨ console 判读

**七批全 `[]` 零 error 零 warning**：批 A（17 场景 view+Home 轮）/ 补拍 F·F2·F3 / 自愈 R·R2（含多轮 Home/wheel 校正动作）/ UI 冒烟全链（连 setPointerCapture 伪影都未触发）。result json：visual-batch / _retake / _retake2 / ui-smoke。**PASS**。

### ⑩ 本 README + tools 落档

tools/ 18 脚本 + 6 result json（见文末清单）；帧 41 张全非零、md5 全异。**PASS**。

## 帧清单（frames/，41 张 1920×1080）

**Step 4 交付 27**：slot-0..5-identity（6，小槽拉近版）｜ ident-diff-angular-vs-round ｜ contact-sheet-6slots-3cards ｜ domain-field-vs-garden / -side ｜ pebble-smooth-slot2 ｜ moss-band-slot2-step4 ｜ burial-lowangle-slot1 / -slot2 ｜ size-spectrum-6slots ｜ scale-human-anchor / -ankle ｜ cards3-trio ｜ batch-same-slot-pair ｜ tri-batch-9-bigslots ｜ tri-batch-9 ｜ ui-01..ui-06（6）
**Step 2 遗留续用 14**：slot-0..5-default（6）｜ recipe-split-slot1-grain / -slot3-pebble ｜ moss-band-slot2 / -slot3 ｜ moss-slot1-flatvariant ｜ cards2-slot2-default-moss / cards2-slot3-ochre-moss ｜ scatter-3cards-9

tools/：cdp.mjs（CDP 9345）｜ _prep.mjs/.result.json（金丝雀+路由+几何埋深探针）｜ visual-batch.mjs/.result.json（批 A）｜ _fixup.mjs/_fixup2.mjs/.result.json/_fixup3.mjs（tri 对账补拍链 + 剔除定位）｜ _statsprobe.mjs / _cullprobe.mjs（LOD 剔除稳态/边界探针）｜ _speciter.mjs（机位迭代取证）｜ _retake.mjs / _retake2.mjs / .result.json（**像素反馈自愈补拍**）｜ _analyze.mjs（噪声剔除岩斑+色彩）｜ _judge.mjs（判读级像素分析）｜ _probe.mjs（027.2 同源）｜ ui-smoke.mjs/.result.json ｜ _slotprobe.mjs / step2-verify.mjs（Step 2 遗留）

## 观察位（零 S 级）

- **O-1 view+Home 机位漂移（取证工具链口径）**：027.2 实证协议在本会话长批中出现部分帧飞远/空帧（focusBox 瞬时公式 `max(半径/sin(fov/2),2)×1.4` 本身确定，疑 place() 自动对焦与 view() 写入竞态）；本轮以像素反馈自愈闭环兜底（每帧落盘即解码检测、不达标自动校正重拍）。回传主代理：后续长批取证建议内置该闭环。
- **O-2 LOD 超远剔除对小粒径槽的机位约束（Runtime 设计行为，非缺陷）**：canopyToCulled m=60 ↔ 屏占比 ≤1.67%——槽 3/4/5（0.07–0.13m）在 ≳10m 机位整槽剔除（contact/tri-batch 帧实测，剔除 tri 与槽和精确对账）；升级迟滞 ×0.85 致槽 5 需 ≲2m 回屏（controls.minDistance=2 下限）。**族级验收与散布消费（T003）时留意：远景野石群中小粒径段会自然消失——符合「远距牺牲项」设计语义，但混排远帧的小槽承证须近距**。
- **O-3 圆槽中距近正球读向（亚阈值资产观察）**：ident-diff VLM 判槽 3「更像光滑球体、圆得过头」——canonical 几何比 sx/sy/sz = 0.115/0.096/0.130（椭球比 0.85/0.74，非正球）+ 微起伏 amp [0.025,0.055] 在中距不可辨。家族观察组候选（圆槽椭球比/微起伏的近距可辨性）。
- **O-4 ghost 半透明预览未渲染（取证口径，第三例）**：027.1 O-7 / 027.2 O-4 同源；放置链由 stats 精确对账 + 落地帧双承证。
- **O-5 UI 放置帧无影 pass（取证口径）**：UI 放置 tri = 槽 tri+14（单 pass），027.2 同族现象（放置点在影相机域外或时序）。
- **O-6 竖向侵蚀槽中距不可辨（资产面观察）**：grain 竖槽在近景 VLM 亲证（8–10 条平行沟）+ 像素各向异性 1.167 承证，但中距（ident-diff）VLM 判「未见明显沟槽」——0.3–0.8m 石面槽纹的尺度属性；与 027.1 观赏大石（1.5m 级竖槽远可辨）表达力差异归族级横向一致性时留意。
- **O-7 nature 分栏卡序 field_rock 居首（接线面记档）**：面板排序非成员插入序（027.2 时 [garden_rock, tree_stump] → 现 [field_rock, garden_rock, tree_stump]）；计数徽标 3 正确，非缺陷。
- **O-8 埋土接壤暗带弱（资产面观察，027.2 O-2 同款）**：低角帧底缘为渐变过渡（106→219 单调）非深色接触带——无悬浮亮缝 ✓（埋深由几何 minY 承证）；「生根」暗带弱于理想读向，家族观察组候选。

## 结论

**asset_field_rock 视觉验收整体 PASS**：三必做成立（身份 ×6 槽全立——粒径两段档带内 + 磨圆四级谱棱/圆两极差分 VLM+像素双证 + 嵌土姿态 + 无人工几何痕迹；统一基线 Contact Sheet 大槽×三卡一张 + 小槽三卡 trio 补全 6+3；契约缺口零 S 级、八观察位记档）；任务书特有验收位全立（**域界并置帧：野石随机散布 vs 置石观赏姿态尺寸断层可辨 VLM 亲证** + **pebble-smooth 零方向槽各向同性 0.956 vs grain 1.167 + 能量 1.8× 差分** + **moss 上部苔带 v 向 g−b +26→−19 与 027.1 下部带方向相反的最强证据形态** + 粒径谱单调无断崖 + 人锚漂石不过人头/小石及踝 + 埋深 11 枚几何全落 [1/6,1/3]）；tri 契约逐槽精确（**同槽 N 实例合 1 桶 dc 不增——单值材质合批散布主力位承证**）；UI 冒烟断言链全绿（nature3/三色点色值逐位同源/store 持久化/放置路径 tri 两次精确/moss 落地绿岩 200×172px 亲证）；console 七批全 `[]`。回传主代理知悉，本轮零代码修改。
