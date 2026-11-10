# nigra Reference Spec

Spec Version: 1.0
Domain: plant
Asset: nigra（紫竹，竹族第二成员）
Updated: 2026-11-10

> 关键事实统一写法（各节内联、逐条标注；Source 填来源表编号）：
> Form ∈ {Value, Range, Relative, Qualitative}；Evidence Status ∈ {Verified, Inferred, Single-source, Unknown}。
> **族内第二成员差异面口径（D26）**：家族共性事实（独秆分节骨架 / 每节二分枝一粗一细枝盘 / 披针叶簇结构 / 地下茎单轴散生 / 秆箨早落裸秆常态 / 风动两尺度二分等）引用 `moso-reference.md` @1.0 对应锚，本 Spec 不重复调研不重抄；本文件正文 = 本资产差异面（秆色相 / 体型域 / 节部比例 / 叶簇参数 / 丛结构密度 / 消费场景 / 可选器官复核），差异均以毛竹为对照记档。
> 工程预算（面数/LOD 阈值/卡色值定档）不进本文件，归任务书。参考图本地副本 `screenshots/ref-tmp/ref-nigra-*.png|jpg`（不入 git、不进 Runtime）。
> 通道路由记档：WebSearch / webReader 配额耗尽（2026-12-04 重置，与 moso 会话同况），按 D32 降级 WebFetch + agent-browser（iplant JS 渲染页 + Bing 检索 + PMC 全文 + 本地 PDF 复用），结论不受影响。
> **终审：通过（2026-11-10 主代理采样终审，附 2 修正项已改写摘要区与正文——详见文末终审记录）。**

## 消费摘要（Step 1–4 默认只读本节）

**身份与识别特征（三要件式）**：紫竹 *Phyllostachys nigra* (Lodd. ex Lindl.) Munro（异名 *Bambusa nigra* / *P. nana* 等 [1][2]），禾本科竹亚科刚竹属**中型常绿散生竹**（单轴型地下茎——家族共性引用 moso §1/§4）。别名黑竹、墨竹、乌竹 [3]。与毛竹的差分识别三要件：**① 紫黑秆色相**——幼秆绿色密被细柔毛及白粉 → 一年生以后逐渐先出现紫斑 → 最后全部变为紫黑色、无毛（种加词 *nigra* 得名处 [1][2][3]）；**② 中型体型**——竿高 4–8m 稀可达 10m、直径可达 5cm、中部节间长 25–30cm（毛竹体量的约 1/2–1/3）[1][2]；**③ 竿环与箨环均隆起、且竿环高于箨环或两环等高**（毛竹为秆环不明显低于箨环——节部比例近景差分轴）[1][2]。**生产对象口径 = 原变种 var. nigra（紫黑秆）**；变种域边界：毛金竹 var. henonis「竿不为紫黑色，较高大，可达 7–18 米」（FOC 检索表「Culms remaining consistently green」）不混入 [1][2]。

- 秆高：典型 **4–8m、稀可达 10m**（FRPS/FOC 双源一致）；北京（北缘园林）参考高 2–3m [5] — Verified
- 秆径：**可达 5cm**（FRPS「直径可达 5 厘米」＝极值口径；FOC「to 5 cm or more」）；园林常态目测 1–2.5cm（照片判读）+ DB11 散生竹母竹规格径 1–3cm [5] — Verified（极值）/ Inferred（园林常态带）
- 节间长：**中部 25–30cm**、壁厚约 3mm [1][2]；节间曲线沿刚竹属通性基密–中长–梢密（引用 moso §2 同属曲线锚，nigra 无逐节实测来源） — Verified（中部值）/ Inferred（曲线形状）
- 枝下高比：**数值不承重——Unknown（数值）**。原照片判读 0.5–0.65 经终审双问复核不成立（两照片各自两轮独立判读不一致、四轮读数跨 0.33–0.65，低段与毛竹带 0.33–0.50 重叠，「裸秆段更长 vs 毛竹」方向性未稳定复现——照片不承重、不取中间结论）；可复现定性读向 = **裸秆段存在、叶幕集中上半段**（观秆竹读向）、园林去枝修枝成分无法排除 — Unknown（数值）/ Inferred（定性读向）；**生产取值归任务书工程定档（观秆裸秆读向定性输入，非现实数值锚）**；DB11「分枝较低」为栽植母竹选择标准非成株形态、口径分立记档 [5]
- 叶：**7–10 × 约 1.2cm、质薄**（与毛竹 4–11 × 0.5–1.2 长域重叠、宽度居其上带；长宽比 ≈5.8–8.3）；**末级小枝具 2 或 3 叶**（毛竹 2–4 通常 2–3——nigra 上限收紧） — Verified [1][2]
- **紫黑秆色相（观秆身份承重，材质参数主输入）**：
  - 转变时序：幼秆绿+白粉+柔毛（当年）→ 一年生后紫斑始现 → **2–3 年生全秆紫黑**（FRPS 定性 [1] + 学术分期实测：S1 绿〔当年 5 月〕→ S2 黄绿底稀疏点状紫黑斑〔当年 11 月〕→ S3 棕褐底密集暗斑〔次年 3 月〕→ S4 全秆均一紫黑〔次年 6 月〕[4] + 苗圃口径「6 个月–1 年转黑」[8]「二年生秆向阳转黑」[11]）— Verified（序列）/ Inferred（全黑时点带 1.5–3 年）
  - 色值域：色名谱 **紫黑 / 紫褐 / 黑紫 / 深褐黑**（FRPS「紫黑色」+ FOC「purple-brown … black」+ 百科「竹杆紫黑色，柔和发亮」+ 论文「purple black」[1][2][3][4]）— Verified；同光源照片采样带（PMC 图 S4 秆区）：基相 RGB≈(87,79,83)、暗部≈(54,46,50)、受光≈(128,125,139)（B≥G 通道序＝偏紫读向；机理佐证 = 主色素 petunidin/malvidin 花色苷）[4] — Inferred
  - 纵向分布：成熟秆（S4）**全秆基本均一**；节部/节环与节间存在**轻微深浅节律差**（弱对比）——方向证据分歧（网照两帧判读节部略浅带棕褐/浅色环带 [9][10] vs 论文图判读节环略深 [4]）— Qualitative（存在弱节律差 Verified 级多源）/ Unknown（深浅方向）
  - 光照读向：**受光面灰紫–灰褐暖调泛蜡光、背光面纯黑–黑紫**（照片双问 [10] + 采样带亮部 B≥R,G [4]）；表面质感 **蜡质/半哑光缎面微光，无镜面高光**（双照片 + 百科「柔和发亮」[3]）— Verified（定性谱）
- 秆色龄相混置：庭园/林内常年**绿秆（幼）+ 转色期秆（黄绿底紫斑→棕褐底密斑）+ 紫黑秆（成熟）混生**（[4] 分期存在本身 + 照片 B 有转色期秆混置 [10] + 换秆逻辑同 moso 异龄混生）— Verified / Inferred（比例无来源）
- 丛结构（散生式第二例）：地下鞭联成一体、地上秆散布（家族共性引用 moso §4）；**园林点缀丛相为密集小丛**——照片 A 单丛 15–20 秆自基部密集发出 [9]；北京园林口径散生竹初植 5–7 株/m²、成林控制 5–8 株/m²（→ 折算秆间距 ≈0.35–0.45m）[5] — Verified（密度）/ Inferred（折算间距）
- 消费场景：**庭园点缀丛**（「宜种植于庭院山石之间或书斋、厅堂、小径、池水旁，也可栽于盆中」[3]）+ **沿建筑外侧条带状布置**（「绿叶、紫竿、白墙相映成趣」[3]）+ 屏障密植（英文苗圃列植 3–5 ft ≈0.9–1.5m 作 privacy screen [6]；英国苗圃作 evergreen hedging plant 出售 [7]）；**低矮修剪绿篱非典型消费**（无低绿篱证据；中国绿篱主力仍为丛生竹——引用 moso §8 竹篱锚）
- 生态幅：喜光稍耐阴、耐寒 −20℃ [3]；野生参照湖南南部海拔 1100–1200m 山坡林中 [2]、栽培广布南北各地（北京紫竹院公园即以其得名——DB11 起草单位 [5]）
- 可选器官账目复核（沿 moso 不建预判）：箨早落裸秆常态（属级，引用 moso §4 锚）——**复核成立不建**；箨耳紫黑色/箨舌紫色为幼秆期器官色（过渡相数周，不承重）[1][2]；花枝短穗状、笋期 4 月下旬 [1][2]——花果/笋均短窗口无常态消费面，**沿 moso 不建预判复核成立**

## Research Scope

本次生产（竹族第二成员差异面 + 观秆色卡承载位 + 庭园点缀丛/条带布置资产侧供给）真正依赖的现实事实：

- 身份与口径（原变种 var. nigra vs 毛金竹 var. henonis 边界——任务书口径疑问位）
- 紫黑秆色相全链：转变时序 / 色名谱域与采样色值带 / 纵向分布 / 光照与表面质感读向（观秆身份 + 材质参数承重）
- 体型域：秆高/秆径/节间长 vs 毛竹对照 + 枝下高比（体量谱定位与 LOD 档间分配依据）
- 叶与枝盘差异：叶尺寸 / 每小枝叶数 vs 毛竹
- 丛结构：散生第二例——园林点缀丛秆数/密度/间距
- 消费场景参数：点缀丛单丛尺度 / 条带列植间距 / 屏障（竹篱）适用性裁定
- 可选器官账目复核（箨/花果/笋沿 moso 预判复核）
- 叶色四季（常绿基相 + 换叶波动——叶幕 vs 紫黑秆对比读向输入）

## 1. 身份

- 学名与口径：**紫竹 *Phyllostachys nigra* (Lodd. ex Lindl.) Munro**（FRPS 第 9(1)卷 288 页，1996；FOC vol.22 (2006) 同名一致——无 moso 式双口径问题）；异名 *Bambusa nigra* Lodd. ex Lindl. / *P. nana* Rendle / *P. nigripes* Hayata / *P. puberula* var. *nigra* 等
  - Form: Value
  - Evidence Status: Verified
  - Source: [1][2]
- 中文名与别名：正名**紫竹**（李衎《竹谱详录》始录 [1]）；别名**黑竹、墨竹、乌竹、竹茄、水竹子** [3]（均得自紫黑秆色相）
  - Form: Value
  - Evidence Status: Verified
  - Source: [1][3]
- 分类位置与生长型：禾本科竹亚科刚竹属（刚竹组 Sect. *Phyllostachys* [1]）**中型常绿散生竹**；地下茎单轴型散生竹（百科 [3]；属级特征引用 moso §1 锚）。原产中国，南北各地多有栽培，湖南南部与广西交界处有野生紫竹林，印度、日本及欧美引种 [1]；FOC 野生生境 = 湖南南山坡/山谷林中海拔 1100–1200m [2]
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2][3]
- **变种域边界（任务书口径疑问位记档）**：FRPS 种下二变种——30a 紫竹（原变种）var. *nigra*：竿高 4–8m 稀 10m、径达 5cm、幼竿绿→**一年生后渐现紫斑→最后全部紫黑**；30b 毛金竹 var. *henonis*：「**与原变种的区别在于竿不为紫黑色**，较高大，可达 7–18 米，竿壁厚可达 5 毫米，箨鞘顶端极少有深褐色微小斑点」，产黄河流域以南，竿可代毛竹供建筑用（生物学观点应作正种、命名晚于 nigra 故作变种 [1]）；FOC 检索表同判：「Culms initially green, becoming purple-brown or brown-black in age → 30a var. nigra」vs「Culms remaining consistently green → 30b var. henonis」[2]。**生产对象 = var. nigra 原变种（紫黑秆）；绿秆高大个体属 var. henonis 域外，不混入**
  - Form: Qualitative + Range
  - Evidence Status: Verified
  - Source: [1][2]
- 近缘差分（族内差分轴——vs 毛竹 *P. edulis*，骨架语言同族不重查、三轴差异面）：
  1. **秆色相**：幼绿→紫黑龄相谱（毛竹绿→绿黄）——观秆第一识别轴
  2. **体型**：4–8m/径 5cm 级中型（毛竹 10–16m/8–12cm 大型）——中远距体量识别轴
  3. **节部比例**：竿环与箨环均隆起、竿环高于箨环或等高（毛竹秆环不明显、低于箨环）——近景节部差分轴 [1][2]
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2]（毛竹对照值引用 moso §2/§4 锚）

## 2. 主要尺度

- 秆高：**4–8m、稀可高达 10m**（FRPS 原句；FOC「4–8(–10) m」逐位一致双源）；北京地区（北缘园林）参考高 **2–3m**（DB11 附录 A 表 A.1 紫竹行——该地标起草单位即北京市紫竹院公园管理处，注「高度以北京地区竹子生长状况为参考指标」）——**生产典型域取 4–8m（物种口径），区域缩小相记档**
  - Form: Range
  - Evidence Status: Verified
  - Source: [1][2][5]
- 秆径：FRPS「直径可达 5 厘米」、FOC「to 5 cm or more in diam.」＝极值口径；园林照片秆径目测 1–2cm（丛照 [9]）/ 1.5–2.5cm（墙前照 [10]）；DB11 散生竹母竹规格「秆径 1cm～3cm」[5]——**极值 5cm Verified；园林常态带 1–3cm Inferred（照片+母竹规格侧证）**
  - Form: Range
  - Evidence Status: Verified / Inferred
  - Source: [1][2][5][9][10]
- 节间长度：**中部节间长 25–30cm、壁厚约 3mm**（FRPS/FOC 双源逐位一致）；基部/梢部节间曲线 nigra 无专项实测——沿刚竹属通性**基密–中长–梢密**（引用 moso §2 节间曲线锚同属外推）
  - Form: Range + Qualitative（曲线形状 Inferred）
  - Evidence Status: Verified（中部值）/ Inferred（曲线）
  - Source: [1][2]（曲线引用 moso 锚）
- 全秆节数/枝盘数：**无 nigra 实测来源**（FRPS/FOC 均未记）——枝盘数由节间长与枝下高工程推导归任务书；本字段 Unknown 不承重
  - Form: Unknown
  - Evidence Status: Unknown
- 叶片：**质薄，长 7–10cm、宽约 1.2cm**（FRPS/FOC 双源一致）；长宽比 ≈5.8–8.3（换算）。对照毛竹 4–11 × 0.5–1.2cm（长域重叠、nigra 宽度取上带）——叶形语言同族（披针簇生卡引用 moso §4 锚）
  - Form: Range
  - Evidence Status: Verified（尺寸）/ Inferred（长宽比换算）
  - Source: [1][2]（毛竹对照引用 moso §2 锚）

## 3. 轮廓与比例

- 枝下高比（枝下高/秆高）：**无可靠数值锚——Unknown（数值）**。原照片判读 0.5–0.65 经终审双问复核撤除：两照片各自两轮独立判读不一致（丛照 [9] 一轮读 0.33–0.5、二轮读 0.5–0.65；墙前照 [10] 一轮读 0.33–0.5、二轮读 0.55–0.65），四轮读数跨 0.33–0.65 且低段与毛竹带 0.33–0.50 完全重叠——按 photo-verification 规程「两次结果不一致 → 该照片不承重，不得取中间结论」，数值主张失去照片证据；「裸秆段占比更大 vs 毛竹」的方向性同样未稳定复现、不承重。保留四轮判读一致确认的定性读向：**裸秆段存在、叶幕集中上半段**（观秆竹读向：紫黑裸秆本身即观赏面）；园林观秆养护常修下部枝叶露秆，照片读向无法区分自然/修剪。口径分立记档：DB11 散生竹母竹选择「分枝较低」[5] 为**栽植材料规格**（2–4m 幼竹便于成活），非成株形态描述。**生产取值归任务书工程定档（观秆裸秆读向定性输入，非现实数值锚）**
  - Form: Unknown（数值）/ Qualitative（定性读向）
  - Evidence Status: Unknown（数值）/ Inferred（定性读向——双问可复现部分）
  - Source: [9][10]（不承重数值、仅承重定性读向；毛竹 0.33–0.50 对照引用 moso §3 锚；[5] 口径注记）
- 冠层轮廓：枝叶集中上半段、枝叶向下弯垂成伞状冠盖（丛照判读 [9]）——竹族侧向层叠披挂叶幕语言的紧凑型（引用 moso §3 冠层锚）
  - Form: Qualitative
  - Evidence Status: Inferred（照片单源判读）
  - Source: [9]
- 体型谱定位（族内对照）：秆高 4–8m ≈ 毛竹 10–16m 的 0.4–0.5 倍、秆径极值 5cm ≈ 毛竹 8–12cm 的 0.4–0.5 倍——**中型档，族内体量第二谱位**（影响 LOD 档间分配与丛单元尺度，归任务书）
  - Form: Relative
  - Evidence Status: Inferred（Verified 值的换算）
  - Source: [1][2]（毛竹值引用 moso §2 锚）

## 4. 结构层级（差异面）

部件树与家族共性同构（地下鞭→秆〔节+节间〕→枝盘〔每节 2 枝一粗一细〕→小枝→叶簇——引用 moso §4 锚）。差异面：

- 节部两环读向：**竿环与箨环均隆起，且竿环高于箨环或两环等高**（FRPS 原句；FOC「nodal ridge slightly more prominent than or equaling sheath scar」一致）——毛竹为「秆环不明显、低于箨环」；箨环幼时有毛、老时无毛（幼竿「箨环有毛」→ 转色后「无毛」[1]）。**节环读向强度高于毛竹**（两环均隆起）——近景 High 档节部几何输入
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2]（毛竹对照引用 moso §4 锚）
- 叶簇密度：**末级小枝具 2 或 3 叶**（FRPS/FOC 双源一致「Leaves 2 or 3 per ultimate branch」）——毛竹 2–4（通常 2–3）：nigra 叶簇上限收紧为 3、无 4 叶档
  - Form: Value
  - Evidence Status: Verified
  - Source: [1][2]（毛竹对照引用 moso §4 锚）
- 幼秆箨（可选器官账目复核）：箨鞘背面红褐或带绿、被微量白粉及淡褐色刺毛；**箨耳长圆形至镰形、紫黑色**，繸毛紫黑色；箨舌紫色；箨片绿色但脉为紫色、舟状 [1][2]。箨早落（属级——引用 moso §4 锚）→ 成竹裸秆常态；幼秆带箨为 4 月下旬笋期后数周过渡相 [1][2]。**复核结论：箨不建（沿 moso 预判成立——过渡窗口短 + 无常态消费面）；幼秆期「紫耳/紫舌/紫脉」侧证紫色调在幼秆器官已存在（色相谱旁证，不承重）**
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2]
- 花果：花枝短穗状 3.5–5cm、佛焰苞 4–6、小穗 1.5–2cm 具 2–3 小花 [1][2]；FOC 记 fl. May [2]。竹类数十年一开 + 无消费面——**沿 moso 花果不建预判复核成立（引用 moso §4 锚）**
  - Form: Qualitative
  - Evidence Status: Verified（形态）/ Inferred（不建裁定沿族先例）
  - Source: [1][2]
- 笋：笋期 4 月下旬（FRPS）/ New shoots late Apr（FOC）——物候窗口短，**沿 moso 笋不建预判复核成立**（归后续变体线 D33.7）
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2]

## 5. 材质与表面（紫黑秆色相全节——观秆身份承重）

- **转变时序（ageT 谱输入）**：
  - FRPS 定性序列：幼竿绿色、密被细柔毛及白粉 → 「**一年生以后的竿逐渐先出现紫斑，最后全部变为紫黑色，无毛**」[1]；FOC「internodes green or gradually developing purple-brown to black spots or turning uniform purple-brown or black」[2]；百科「竿色随竹龄而呈现翠绿，绿底紫斑、紫黑等多种色彩」[3]
  - 学术分期实测（2021-05→2022-06 动态监测，四期表型）：**S1 绿秆期（当年 5 月，均一绿+节环箨痕褐环带）→ S2 初斑期（当年 11 月，黄绿底+稀疏点状紫黑小斑随机散布于节间）→ S3 密斑期（次年 3 月，棕褐底+密集暗斑融合趋势）→ S4 紫黑期（次年 6 月，全秆均一紫黑）** [4]
  - 苗圃口径：转黑 6 个月–1 年 [8]；「二年生秆向阳转黑（Second-year culms blacken in sun）」[11]
  - **综合时序带：紫斑始现于当年生秆秋冬–次年（0.5–1 年）；全秆紫黑见于 1.5–3 年生**（[4] 样本序列 ≈13 个月达 S4；[1]「一年生以后…最后全部」下限口径；[8][11] 苗圃带）
  - Form: Qualitative + Range（时点带）
  - Evidence Status: Verified（序列三源同向）/ Inferred（全黑时点带）
  - Source: [1][2][3][4][8][11]
- **色值域**：
  - 色名谱域：**紫黑色**（FRPS/百科 [1][3]）、**purple-brown … black / purple black**（FOC/论文 [2][4]）、**黑紫/紫褐/深褐黑**（照片判读 [9][10]）——中国谱名另有墨竹/乌竹别名同向 [3]
  - 同光源采样带（PMC Figure 1a 四期秆区，同场同光源序列内部自洽）：S4 全体中位 RGB≈**(87,79,83)**、暗部≈**(54,46,50)**、受光亮部≈**(128,125,139)**——B≥G≥关系成立（偏紫通道序）；对照 S1 绿 (107,119,76) / S2 黄绿 (114,113,82) / S3 棕褐 (97,81,65) 构成 ageT lerp 四点谱 [4]
  - 网照两帧仅方向佐证（白平衡/叶影污染不入带：墙前照受光呈暖褐灰调、丛照秆区混叶影）
  - 色素机理佐证：紫黑相主色素 = **petunidin 3-O-glucoside 与 malvidin O-hexoside 花色苷**（着色期增至 9.36/13.23 倍），色素沉积于**表皮下 1–4 层细胞**（表面色非体色）[4]——飞燕草素族花色苷＝紫蓝色调化学依据
  - Form: Range（采样带）+ Qualitative（谱域）
  - Evidence Status: Verified（色名谱域）/ Inferred（RGB 采样带＝学术图照片采样，非色度计测值；工程定档归任务书）
  - Source: [1][2][3][4][9][10]
- **纵向分布（节部 vs 节间）**：成熟秆（S4）**全秆基本均一**；节部/节环与节间存在**轻微深浅节律差**（丛照「节间中上部略深、节部稍浅带棕褐调，轻微节律感但对比不强烈」[9]；墙前照「节部略浅、常有浅色或灰白环带〔箨环/秆环残留〕，节间更深更饱和」[10]；论文图判读反向「节环/节部略深于节间、黑褐环带」[4]）——**存在弱节律差＝多源；深浅方向证据分歧＝Unknown**（生产取「节环弱读向差」幅度假定，方向不定记档）
  - Form: Qualitative
  - Evidence Status: Verified（存在性）/ Unknown（方向）
  - Source: [4][9][10]
- **光照与表面质感**：受光面**灰紫–灰褐暖调泛蜡光**、背光/阴影面**纯黑–黑紫**（墙前照：光右上来，受光灰褐暖调+灰紫反光，背光纯黑紫 [10]；采样带亮部 B≥R,G 同向 [4]）；表面**蜡质/半哑光缎面微光，无镜面高光**（双照片一致 [9][10] + 百科「竹杆紫黑色，**柔和发亮**」[3]）；日照有利秆色发育（「向阳转黑」[11]；花色苷光诱导机理为二手引述未核原文献，仅作方向注记）
  - Form: Qualitative
  - Evidence Status: Verified（读向谱）/ Single-source（日照有利 [11]）
  - Source: [3][4][9][10][11]
- 叶色（对比读向输入）：**叶翠绿–中绿**（双照片 [9][10] + 百科「绿叶、紫竿」[3]）；常绿基相（evergreen hedging plant [7] + 竹亚科常绿通性）；**换叶期波动无 nigra 专项来源**——按竹类通性预期存在弱黄绿窗口（引用 moso §5 换叶锚属级外推，弱承证）；叶幕翠绿 × 秆紫黑的**高对比并置是本资产第一视觉特征**（「绿叶、紫竿、白墙相映成趣」[3]、「紫黑的秆与紫绿的叶相交映」[3]）
  - Form: Qualitative
  - Evidence Status: Verified（基相与对比）/ Inferred（换叶窗口）
  - Source: [3][7][9][10]

## 6. 变体范围

- **秆色龄相混置（常态视觉）**：绿秆（当年生）+ 转色期秆（黄绿底紫斑→棕褐底密斑）+ 紫黑秆（成熟）常年同丛混生（[4] 四期共存机制 + 墙前照实见转色期深褐偏灰秆与成熟黑秆混置 [10]）——**观秆色卡两态证据成立**：常态混龄相（三色共存）与成熟紫黑相（以紫黑为主）；比例无来源
  - Form: Qualitative
  - Evidence Status: Verified（混置存在）/ Inferred（比例）
  - Source: [4][10]
- 区域体量变体：南方典型 4–8m ↔ 北京北缘园林 2–3m（[1][2] vs [5]）——区域谱记档
  - Form: Range
  - Evidence Status: Verified
  - Source: [1][2][5]
- 秆径个体域：同丛粗细秆共存（照片秆径 1–2.5cm 域 [9][10]）——尺度混置常态（同 moso §6 锚语义）
  - Form: Range + Qualitative
  - Evidence Status: Inferred（照片判读）
  - Source: [9][10]
- 毛金竹 var. henonis（绿秆高大变种）：变种域边界外（§1）——**不建不混入，差分记档**
  - Form: Qualitative
  - Evidence Status: Verified
  - Source: [1][2]
- 姿态变体：秆直立、上部枝叶弯垂（丛照 [9]）；倾斜/弯垂幅度无专项来源（引用 moso §6 姿态锚语义，值不外推）
  - Form: Qualitative
  - Evidence Status: Inferred
  - Source: [9]

## 7. 远近景保留优先级

- 远景（庭园背景/屏障条带）：**秆色深暗线列节奏 + 翠绿叶幕的二段对比**（暗秆绿冠高对比剪影）——单秆节间/斑相细节不可辨
  - Form: Qualitative
  - Evidence Status: Inferred（读向判读，密度数值支撑 [5]）
  - Source: [5][9]
- 中景（点缀丛/列植）：**紫黑秆色相 + 节间分段感 + 叶簇披针形可辨 + 龄相三色混置**（绿/转色/紫黑同框）——本资产主消费档（庭院山石间/小径/池水旁 [3]）
  - Form: Qualitative
  - Evidence Status: Verified（消费语境 [3]）/ Inferred（读向）
  - Source: [3][4][9]
- 近景（观秆特写）：**紫黑蜡质光泽 + 节部两环均隆起（竿环≥箨环）+ 转变期斑块纹理（绿底紫斑→棕褐底密斑）**——观秆身份承重档
  - Form: Qualitative
  - Evidence Status: Verified（文献特征）/ Inferred（显著性判读）
  - Source: [1][2][4]

## 8. 消费场景参数（点缀丛 / 条带列植 / 屏障裁定）

- **庭园点缀丛（单丛尺度锚）**：单丛密集相——丛照 15–20 秆自基部密集发出、上部散开成伞盖 [9]；北京园林散生竹口径**初植 5–7 株/m²、成林控制 5–8 株/m²** [5]（DB11 附录 A 紫竹在列——口径直接适用）→ 折算**成丛秆间距 ≈0.35–0.45m**（均匀假设换算）；点缀丛语义 =「庭院山石之间或书斋、厅堂、小径、池水旁」散点布置 + 盆栽档 [3]
  - Form: Range + Qualitative
  - Evidence Status: Verified（密度）/ Inferred（折算间距；丛秆数由照片单源判读）
  - Source: [3][5][9]
- **条带/列植间距**：中文口径 =「沿建筑外侧作条带状布置」（百科定性，无间距数 [3]）；英文苗圃屏障列植 **3–5 ft（≈0.9–1.5m）**（「If planting for a privacy screen, space plants about 3–5 feet apart for dense growth」[6]）；成带后按密度锚自然加密（散生竹鞭发自增殖——引用 moso §8 散生语义锚）——**列植锚取 0.9–1.5m（起步屏障档，Single-source）+ 成带密植 5–8 株/m²（成相档）**
  - Form: Range
  - Evidence Status: Single-source（间距数 [6]）/ Verified（密度 [5]）
  - Source: [3][5][6]
- **竹篱/屏障裁定**：紫竹在英文园艺语境作 **evergreen hedging plant / privacy screen**（英国苗圃以篱墙植物出售 [7]；多源 privacy screen 用法 [6]）——**屏障式条带密植适用成立**；但**低矮修剪绿篱（0.5–1m 矮篱档）非典型**（4–8m 体量 + 无矮篱证据；中国口径绿篱主力仍为孝顺竹等丛生竹——引用 moso §8 竹篱锚）。裁定表述：**紫竹 = 屏障/条带密植适用竹（与毛竹「非竹篱用竹」不同档），矮篱档不适用**
  - Form: Qualitative
  - Evidence Status: Verified（屏障适用 [6][7]）/ Inferred（矮篱不适用＝无证据+体量推断）
  - Source: [6][7]（毛竹对照引用 moso §8 锚）
- 丛单元（资产单元）语义：散生竹无固定丛秆数恒量（引用 moso §8 锚）；nigra 点缀丛工程丛径/秆数为造型参数，现实依据 = 密集小丛相（15–20 秆照片 [9]）+ 密度锚 5–8 株/m² [5] + 龄相三色混置（§6）——**较 moso 丛（3–7 秆散布、间距 1.5–2m）小型化加密为差异面**（丛径 ≈1.5–2m 折算自密度，工程定档归任务书）
  - Form: Qualitative
  - Evidence Status: Inferred（Verified 依据的综合）
  - Source: [5][9]（moso 丛锚对照）
- 园林养护口径（语境注记）：栽植深度散生竹 30–35cm、初植后控密 5–8 株/m²、隔根板/膜 50–60cm（多竹种配置控鞭）、6 年生及以上立竹去除（龄相更新节奏）[5]
  - Form: Value
  - Evidence Status: Verified
  - Source: [5]

## 9. 来源证据

| # | 来源 | 类型 | URL/文献 | 检索日期 | 覆盖面 |
|---|------|------|----------|----------|--------|
| 1 | 《中国植物志》第 9(1)卷 (1996) 288 页·紫竹条目（iplant 植物志镜像，agent-browser JS 渲染拉取） | 权威志书 | https://www.iplant.cn/info/Phyllostachys%20nigra?t=z | 2026-11-10 | 秆高/径/节间/壁厚/两环比例/幼秆色与转变/箨/叶/花果/笋期/分布/用途/毛金竹变种 |
| 2 | Flora of China vol.22 (2006)·*P. nigra*（iplant FOC 镜像，agent-browser 拉取） | 权威志书 | https://www.iplant.cn/info/Phyllostachys%20nigra?t=foc | 2026-11-10 | 英文口径交叉 + 秆色变黑描述 + 变种检索表 + 海拔生境 + New shoots late Apr, fl. May |
| 3 | 百度百科「紫竹」词条（agent-browser 拉取全文） | 百科 | https://baike.baidu.com/item/紫竹 | 2026-11-10 | 观竿竹类定位/林植成景/沿建筑条带布置/庭院山石书斋池水/盆栽/别名/生态幅/秆色三态 |
| 4 | Ou Cai, Zhang H, et al. *Integrated Transcriptome and Metabolome Analyses Reveal Bamboo Culm Color Formation Mechanisms Involved in Anthocyanin Biosynthetic in Phyllostachys nigra*. Int J Mol Sci. 2024 Feb 1;25(3):1738（PMC 全文 + Figure 1 图像本地副本） | 学术论文（开放获取） | https://pmc.ncbi.nlm.nih.gov/articles/PMC10855043/（doi:10.3390/ijms25031738） | 2026-11-10 | S1–S4 秆色四期分期与采样时序（2021-05→2022-06）/ 色素层位（表皮下 1–4 层）/ 主色素 petunidin+malvidin 花色苷 / 四期表型图 |
| 5 | 北京市地方标准 DB11/T 1128—2014《竹子栽培养护技术规程》（本地 PDF 副本 ref-moso-src-db11-1128.pdf——moso 会话来源复用；起草单位 = 北京市紫竹院公园管理处） | 官方标准 | https://yllhj.beijing.gov.cn/sdlh/ylkj/bzgf/201911/t20191130_2606511.shtml | 2026-11-10（原下载 2026-11-09） | 散生竹初植 5–7 株/m²、成林 5–8 株/m²、母竹规格（径 1–3cm 高 2–4m 分枝较低）/ 栽植深度 / 隔根 50–60cm / 竹龄 6 年去 / 附录 A 紫竹行（散生竹、北京高 2–3m） |
| 6 | nationwideplants.com「Black Bamboo」产品页（Bing 摘要） | 苗圃园艺 | https://nationwideplants.com/products/black-bamboo | 2026-11-10 | 屏障列植间距 3–5 ft（0.9–1.5m）/ running bamboo 语义 |
| 7 | best4hedging.co.uk「Black Bamboo – Phyllostachys Nigra」（Bing 摘要） | 苗圃园艺（英国） | https://www.best4hedging.co.uk/hedge-plants/ | 2026-11-10 | evergreen hedging plant / decorative screen 定位 |
| 8 | MidAtlantic Bamboo「Phyllostachys nigra 'Black Bamboo'」2016（Bing 摘要） | 苗圃园艺 | http://www.midatlanticbamboo.com/bamboo-frames | 2026-11-10 | 转黑时点口径「6 个月–1 年」（dark green → jet black） |
| 9 | 紫竹园林丛照（image-search 检索 OSS 中转；原源标注 YardMate） | 照片（本通道已内容验证） | https://image-search-mcp-cn-beijing.oss-cn-beijing.aliyuncs.com/image-search-mcp/images-ppt/3f2a1f9aff0d.png | 2026-11-10 | 成熟紫黑丛相/15–20 秆密集群/裸秆段存在·叶幕集中上半段（定性读向）/节部浅环带弱读向/蜡质半哑光/叶 8–12cm 翠绿 |
| 10 | 紫竹墙前秆叶照（image-search 检索 OSS 中转；原源标注抖音百科-互动百科——与 moso 承重横照同源族） | 照片（本通道已内容验证） | https://image-search-mcp-cn-beijing.oss-cn-beijing.aliyuncs.com/image-search-mcp/images-ppt/79ac5d5630de.jpg | 2026-11-10 | 受光灰褐暖调/背光黑紫双色读向/节部浅色环带/转色期秆混置/叶披针 5–8:1 |
| 11 | fourscape.com「Black bamboo | Four Leaf」2026（Bing 摘要） | 苗圃园艺 | https://fourscape.com/imported-exotic-trees/phyllostachys-nigra | 2026-11-10 | 「Second-year culms blacken in sun」向阳转黑口径 |

> 引用族共性事实的锚位（moso-reference.md @1.0）：独秆分节骨架/二分枝枝盘/箨早落 §4；地下茎单轴散生 §1/§4；节间曲线基密-中长-梢密 §2；异龄混生语义 §5/§6；散生丛单元语义/竹篱主力丛生竹 §8；风动两尺度二分 §9；竹鞭深度等 §2。

### 照片来源明细（一行化）

| 槽位 | 文件/URL | 来源/许可 | 承重结论（一行） | 分歧记档 |
|------|----------|-----------|------------------|----------|
| 秆色四期序列（S1–S4） | PMC Figure 1a（本地 ref-nigra-pmc-fig1.jpg） | [4] IJMS 2024 开放获取（MDPI CC BY） | S1 均一绿→S2 黄绿底稀疏点斑→S3 棕褐底密斑→S4 全秆均一紫黑；S4 秆区采样 RGB (87,79,83)/暗 (54,46,50)/亮 (128,125,139) | VLM 双问通过（四期表型逐期命中文献分期文字）；学术图非色度计测值——采样带标 Inferred |
| 园林丛全株 | image-search OSS 3f2a1f9aff0d.png（原源 YardMate） | 检索中转 URL，许可未标 | 成熟紫黑秆丛相、15–20 秆密集群、裸秆段存在·叶幕集中上半段（定性读向）、蜡质半哑光缎面微光、节部浅环带弱节律 | VLM 双问通过（身份=紫竹：紫黑秆+翠绿披针叶+中小径）；**枝下高比数值终审双问分歧不承重（两轮读 0.33–0.5 / 0.5–0.65 不一致，2026-11-10 撤除）**；秆区 RGB 采样受叶影污染不入带 |
| 墙前秆叶对比 | image-search OSS 79ac5d5630de.jpg（原源抖音百科-互动百科） | 检索中转 URL，许可未标 | 受光面灰褐暖调泛灰紫蜡光/背光面纯黑紫、节部浅色环带、转色期秆（深褐偏灰）与成熟黑秆混置、叶披针 5–8:1 | VLM 双问通过；叶面黄斑判读为日灼/病害非常态相不入叶色锚；秆区采样白平衡偏暖不入带；**枝下高比数值终审双问分歧不承重（两轮读 0.33–0.5 / 0.55–0.65 不一致，2026-11-10 撤除）** |

> 照片均不进产品运行时与代码契约，仅定调。PPBC 未再尝试（moso 会话已证 tu 页大图防盗链不可得——族内先例，相关主张由志书文字双源承重）。

## 终审记录（一行）

终审：**通过（2026-11-10 主代理采样终审，附 2 修正项已改写正文，版本维持 @1.0）**——①**枝下高比锚照片承重撤除**：原「≈0.5–0.65（双照片判读）」经终审对两照片各两轮独立判读均不一致（四轮读数跨 0.33–0.65，低段与毛竹带 0.33–0.50 重叠，「裸秆段更长」方向性未稳定复现）——按 photo-verification 规程不取中间结论，数值降为 **Unknown（数值）**，保留双问可复现的定性读向（裸秆段存在、叶幕集中上半段、观秆读向、修枝成分无法排除），生产取值改记归任务书工程定档；消费摘要、§3、来源表 [9]、照片明细 [9][10] 行同步改写。②**DB11 计量用字错字改正（修正属实）**：终审指令指「栆/m²」应为原文「株/m²」——码点倾印核实落盘文本确含近形错字「栆」（U+6806，从朿）共 7 处：成林/成带/控密「5–8」六处密度引用行（消费摘要丛结构行 / §8 三条 / 来源表 [5] 覆盖面）+ 本终审句引用 1 处；初植「5–7」三处均正确（「株」U+682A，从朱）。本轮已逐处改正（替换 7 处，复检 U+6806 余 0、「株/m²」全文共 12 处；数值 5–7/5–8 与 PDF 原文逐位一致未动）。记档：调研员首轮 grep 肉眼复核不可靠——近形字终端渲染不可辨 + pattern 同源混淆 + 凭记忆记错码位两次致 Python 计数全零假象，码点倾印为本轮定谳手段。｜2026-11-10 落盘 @1.0；2026-11-10 终审通过回填。
