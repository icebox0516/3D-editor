# 程序化资产元数据与分类契约

> T010.2 产出（2026-09-19）。适用范围：一切程序化资产（`*.asset.ts` 插件体系，D17）的 meta 分类声明；GLB 侧为映射策略预留（§6——原消费方 T016 资产管理器已取消〔2026-09-24 共识，浏览器一行大分类即终态〕，该段降为纯策略记档）。
> 姊妹规范：文件组织与三级职责边界（T010.1）→ `organization.md`；LOD 声明规范（010.3）→ `lod-spec.md`；Shadow 公共能力与视觉验收 SOP（010.4）→ `shadow-visual-sop.md`。
> 决策锚：D22（大类+family+asset 三级可寻址）、D20.6（植物语义不进公共协议）、D21（nature 预留依据）、D17（插件契约）、D23.4（category 暂不动，T010.2 一次定契约）。
> T022 记档（2026-09-28）：v1 四低模植物（flower/shrub/oak/pine）删除；taxonomy 口径修正——大类仍经 `meta.category` 约束浏览器分栏值域，family 降为纯元数据（消费者 = 契约测试 + 必填声明），无三级浏览消费者。

## 1. 契约总览：两个正交的分类维度

| 维度 | 字段 | 值域形态 | 消费者 | 现状 |
|---|---|---|---|---|
| 现行分组键 | `meta.category: string` | 自由字符串（GLB 目录 slug / 程序化显式声明） | 资产栏/浏览器分组（`ui/panels/browserModel`） | **不动**——UI 分组行为不变（D23.4）；大类值域仍约束程序化声明 |
| 分类契约 | `meta.taxonomy: AssetTaxonomy` | 大类 enum + 可选 family enum | 契约测试（值域 + family↔大类配对 + 归类映射整表锁）；原 T016 三级浏览消费者已取消，family 无运行时消费者（纯元数据） | 本规范落地，程序化资产**必填** |

判定口诀：**category 管「现在浏览器怎么分栏」，taxonomy 管「归类正确性可测试」（消费者 = 契约测试，不驱动任何浏览 UI）——互不替代、互不派生**。`meta.taxonomy.category` 与 `meta.category` 同名不同物，读代码时以访问路径分辨。

另一对易混概念：**`taxonomy.family` ≠ `shapeFamily`**。前者是浏览分类层级（本规范），后者是 D19 形态槽随机路由声明（`{ size }`，seed→槽）；一个资产有 8 个形态槽不影响它只属于一个族。

## 2. 类型契约（真相源：`src/domain/assets/`）

```ts
// taxonomy.ts —— 值域真相源（const 元组 + 派生联合，供契约测试运行时校验）
export const ASSET_TAXONOMY_CATEGORIES = ['plant','building','vehicle','character','facility','device','nature','dev'] as const;
export const ASSET_TAXONOMY_FAMILIES   = ['broadleaf','conifer','shrub','public-facility','road-facility','fire-safety'] as const;
export interface AssetTaxonomy { category: AssetTaxonomyCategory; family?: AssetTaxonomyFamily }

// AssetDescriptor.ts —— ProceduralAssetMeta 增量
taxonomy: AssetTaxonomy;                 // 必填（一次定契约，避免资产二次迁移，D22）
presets: readonly AssetColorPresetMeta[];  // 必填（T024 / D44 #2——typecheck 闸；空数组 = 显式无卡）
proceduralProfile?: {                    // 可选；只收通用维度语义（米）
  heightRange?: Range;                   // 总高带：minY=0 → maxY；跨形态槽取实测 min/max
  widthRange?: Range;                    // 水平展幅带：max(X 展幅, Z 展幅)；跨槽实测
};
// AssetColorPresetMeta（浏览语义三字段——色值配方归各树材质工厂私有域，D44 #2）
// { id: string; label: string; swatch: string }   // swatch = UI 色点数据色（CSS 色串）
// DEFAULT_COLOR_PRESET_ID = 'default'             // 默认卡 id 全资产统一单一真相源
```

设计理由（为什么是这形态）：

- **必填 taxonomy + 可选 family**：大类保证归类正确性可测试（值域 + 配对 + 映射三闸整表锁）；族归属可以诚实缺席（待各族落地再定值）——「无诚实族归属不占位」优于「投机占位」（T022 后 family 纯元数据，消费者 = 契约测试 + 必填声明）。
- **enum 用 const 元组而非纯联合**：契约测试（`tests/runtime/procedural/assets/assetTaxonomy.test.ts`）需运行时值域校验全部收割 meta；元组即类型即校验源，单一真相。
- **profile 是尺寸不是形态**：数值全部来自细模档源几何包围盒实测（跨槽取带），两位小数；只服务浏览筛选/排序，不参与任何生成算法。
- **presets 必填（T024 / D44 #2）**：色卡是材质基调变体的声明面（浏览语义三字段），必填落在类型层 = 新资产不声明编译不过（「出生即带 preset」——跟随本节 taxonomy 必填先例）；色值配方不进 meta（归各树材质工厂私有域，D20.2 先例），本层只有 `id / label / swatch`。

### 2.1 色卡预设字段（presets，T024 / D44）

**语义**：preset（色卡）= 材质基调变体——**冠变干不变**（只改叶/冠材质基调，不改几何结构、不改树皮、不改风动；D44 #1。远景 canopy 冠卡随卡、干柱色不变）。默认卡 id 全资产统一 `'default'`（`DEFAULT_COLOR_PRESET_ID` 单一真相源）= 现行材质基调。

**声明纪律**：

- **必填 + 空数组合法**：空数组 = 显式声明「本资产无色卡」（设施 / DEV 资产合法态）；乔木 / 植物族「非空且含 default 卡」的族级断言归各自 epic 族门定义（D30 不预防性泛化）。
- **卡 id 纪律**：资产内唯一；**跨树同相卡 id 同名**（便于散布配方书写）。**id 域（T024.2 定稿，T025.1/T025.2 增补）**：现役域 = `'default'`（全资产统一默认卡）+ `'autumn'`（秋相卡，跨树同名）+ `'yellow'`（设施色卡首例——T025.1 交通锥黄相副卡〔停车场语境，GB/T 24720 宜红为 default〕；后续设施色相卡跨资产同名复用）+ `'dark-green'`/`'wine-red'`（T025.2 遮阳伞伞面素色相副卡〔厂家标准三色聚簇——墨绿/酒红，Spec rest-static §3.5 四源；default = 米白园区外拍主流素色〕）——试点 ginkgo `'autumn'` 保持不改名；后续新相（春/新叶相等）由引入它的任务增补，须同步更新本节记档与整表锁 EXPECTED_PRESETS。**13 树卡集终态（T024.2 批一 + T024.3 批二收官，2026-09-28）**：11 树双卡 `default`+`autumn`——ginkgo（秋·金黄）/ platanus（秋·黄褐）/ koelreuteria（秋·金黄）/ sophora（秋·金黄）/ triadica（秋·绯红）/ fraxinus（秋·金黄，Spec 1.1 补证）/ salix（秋·黄绿，Spec 1.1 补证·弱秋色晚相变体）/ tree3a（秋·黄褐）/ celtis（秋·黄）/ zelkova（秋·橙-铜橙）/ bischofia（秋·红-红橙，Spec 1.1 补证·文献四源红相裁决——与 triadica 绯红的种间分离轴记档于材质表注释）；camphor / ligustrum **default 单卡终态**（常绿不建秋卡——camphor 秋相证据为「基调不变 + 斑驳叠加信号」非基调变体、整冠移黄 = 误表达；ligustrum 无秋色相〔冬季四样木满叶浓绿 = 正面否定证据〕；裁定记档于各 asset meta 注释）；**cedrus default 单卡终态（T012.1，2026-09-29——conifer 首例同 camphor/ligustrum 常绿口径：FRPS「终年常绿」+ NC evergreen 无秋色字段〔阴性〕+ 冬季三点照片直证）**；**metasequoia default+autumn 双卡终态（T012.2，2026-09-29——落叶杉类秋相卡：default = 9 月末亮黄绿〔s04 Observed 主语境锚〕+ autumn = 锈橙-红褐〔四源措辞中值偏红褐 + s10 Observed〕，Spec §5.2）**；**juniperus default 单卡终态（T012.3，2026-09-30——鳞叶首例同常绿口径：常绿无季相证据不建卡；swatch #4a5d47 深绿-灰蓝霜调三处同源）**。秋色谱系横向读向：triadica 绯红 ↔ bischofia 红-红橙 ↔ zelkova 橙-铜橙 ↔ metasequoia 锈橙红褐 ↔ celtis 黄 ↔ ginkgo/koelreuteria/sophora/fraxinus 金黄段 ↔ tree3a/platanus 黄褐 ↔ salix 黄绿。色值与证据锚归各树材质工厂私有域 + Reference Spec。
- **证据纪律（D44 #7 无证据不建卡）**：每树至少 default 卡（= 现行生产相，天然有据）；季相卡逐树按 Reference Spec 季相记录定，卡数不设统一硬指标；缺证相先经 asset-research 补 Spec 增量再建卡——色值参数注释逐卡引 Spec 条目（同资产数值注释纪律）。
- **swatch = 数据色**：CSS 色串，仅服务浏览器色点 UI（T024.4）；**缩略图不随卡重渲**。

**消费链（运行面条款锚点 `lod-spec.md` §2.3–§2.5）**：preset 进 sourceKey 缓存分桶（材质不同必须分桶，硬要求）；geometry / customDepthMaterial 跨卡共享引用计数（D44 #3，D17 build 契约窄化）；`AssetReference.preset?` 默认卡省略不落盘（旧场景零迁移）；读侧未知卡 id 宽容回退 default（`resolveDeclaredPreset` 单一 choke point）；Ghost 携卡所见即所得；散布 `ScatterAssetWeight.preset?` 为 schema 预留位（消费归散布任务，D44 #6）；Inspector 换卡（已放对象切卡）不在 T024 范围——增补位记档于 D44 #4。

**契约测试**：`tests/runtime/procedural/assets/assetColorPresets.test.ts`——存量 13 乔木卡清单整表锁 + 卡 id 唯一性 + 乔木族非空（assetTaxonomy 式先例；与 typecheck 必填闸双钩并用，D44 #2）。

## 3. 大类值域（9 值，每个值有消费者证据）

| 值 | 中文 | 现有消费者 | 证据来源 |
|---|---|---|---|
| `plant` | 植物 | 程序化 17（tree_3a + T011 十二树种阔叶 + T012.1 雪松/T012.2 水杉/T012.3 圆柏/T012.4 白皮松 conifer 四例；T022 删 v1 四低模后程序化 plant 面全为乔木）+ GLB 3（plant 目录） | 21→22 资产 meta + manifest.json |
| `building` | 建筑 | GLB 4（building 目录） | manifest.json |
| `vehicle` | 车辆 | GLB 1（car.glb）+ 程序化 5（asset_sedan——T026.1 车辆域首例：中型三厢轿车 + `automobile` family 首消费者；T026.3 车辆批二三件：asset_suv/asset_shuttle/asset_truck；T026.4 自行车：asset_bicycle——`bicycle` family 首消费者） | manifest.json + 资产 meta |
| `character` | 人物 | GLB 1（person.glb）+ 程序化 3（asset_people_standing/walking/worker——T026.2 人物域首例：people family 首消费者） | manifest.json + 资产 meta |
| `facility` | 公共设施 | 程序化 18（signpost/trashbin/streetlamp/parkbench/hydrant + T025.1 批 A 六件：bollard/pedestrian_barrier/road_barrier/wheelstop/trafficcone/speedbump + T025.2 批 B 四件：planter/leisure_table/parasol/bike_rack + T025.3 批 C 三件：cctv_camera/ev_charger/manhole）+ GLB 三目录归并（§6） | 32 资产 meta + manifest.json |
| `architecture` | 建筑件 | 程序化 4（asset_pergola——T028.1 廊架首例：`structure` family 首消费者〔**构件组合结构语言首证**——ArchitectureShapeProfile 契约草案〕；与 facility 域界三线 = 体量档〔人可通行/其下空间语义〕+ 多构件组合关系约束 + 家族契约层——首例定档记档 taxonomy.ts 值域注释 + facility-device-candidates.md 回写；asset_guard_booth——T028.2 岗亭：`structure` family 第二消费者〔契约草案第二消费点——围护四组新增 + **有人值守语义首证**；域界定三线核对不重裁 PASS〕；asset_power_cabinet——T028.3 配电柜：`structure` family 第三消费者〔契约草案第三消费点——**组交集 + 字段级部分消费首证** + LouverBand/Signage 两新组；**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**；**金属语言主调首证** + **设备大件域界对照成员**〔与 T025 批 C 设备小件同场对照〕〕；asset_garden_pavilion——T028.4 亭·四角攒尖：`structure` family 第四消费者〔契约草案第四消费点——组交集 + 字段级部分消费〔Frame/Column/Beam/Bench + Roofline eaveOverhang + PyramidRoof/Finial 两新组〕+ **屋顶语言首证**〔域内首例曲面屋顶：凹曲攒尖屋面 + 翼角起翘「冲三翘四」+ 宝顶〕+ **人可入驻游憩语义**〔亭下净高 2.40 开敞柱列四面临空——vs 岗亭封闭值守谱位同档不同语义〕〕） | 资产 meta + taxonomy.ts 值域注释 |
| `device` | 设备 | GLB 1（sensor.glb） | manifest.json |
| `nature` | 自然 | 程序化 6（asset_garden_rock——T027.1 自然小物首例：`natural-prop` family 首消费者〔置石单石 + size:6 多槽形态谱 + 首个埋深语义资产〕；asset_tree_stump——T027.2 树桩：木本衍生残体第二消费者；asset_field_rock——T027.3 野石/砾石：**散布消费主力**第三消费者〔粒径两段离散 + 磨圆四级谱 + 单值材质零分组〕；asset_deadwood——T027.4 枯倒木：木本衍生残体**躺卧轴**第四消费者〔形态类四型 size:6 + 长轴接触第四种 minY 语义 + 苔覆 u 域重力梯度带〕；asset_stepping_stone——T027.5 汀步石：**园路铺装功能轴**第五消费者〔人机工程锚全 Verified + 第五种 minY 语义「功能踏面」+ 苔覆位第四数据点踩踏排除带〕；asset_rockery——T027.6 假山叠石：**组景构筑轴**第六消费者〔**多石复合结构语言首例**——官方定义级域界（假山=构筑物 vs 置石=造景手法，浙江规程术语）+ 第六种 minY 语义「整体拉底」+ 苔覆位第五数据点石缝富集带〕） | 资产 meta（T027.1 起由预留值转现役——原扩展依据 D21 点名湖泊〔T016/T017〕仍有效，非本行证据） |
| `dev` | DEV | 程序化 1（asset_seedstack；浏览器产品栏按 category 'dev' 过滤） | 19 资产 meta + ui/panels/browserModel |

值域纪律：**新增大类必须有现实或近期能指出的消费者**（现存资产、GLB 目录、或决策/任务记录点名）——「将来可能有用」不构成依据。`nature` 曾为唯一零资产预留值（D21 决策点名），2026-10-31 T027.1 景观石转现役首消费者；T017 立项变更有变则随候修订。

## 4. family 值域与配对约束

| 值 | 中文 | 唯一合法大类 | 现有消费者 | 近期消费者 |
|---|---|---|---|---|
| `broadleaf` | 阔叶乔木 | plant | tree_3a（家族契约第一实例，`tree/broadleaf/`）+ T011 十二树种 | —（T022 后家族现役 13 实例） |
| `conifer` | 针叶 | plant | tree_cedrus（T012.1 雪松——**conifer 家族契约第一实例** `tree/conifer/`，D37.2 草案首证；层状轮生骨架 + 长短枝双挂点 + 常绿 default 单卡）+ tree_metasequoia（T012.2 水杉——**契约转正例**，族 1→2：对生轮生挂点 + 羽状小枝卡 + 密连续锥 + 双器官账目 + 落叶 default/autumn 双卡） | T012 针叶族（后续树种） |
| `shrub` | 灌木 | plant | shrub_euonymus（T014.1 冬青卫矛——**shrub 家族契约第一实例** `tree/shrub/`，D37.2 草案首证；多干基盘丛发射骨架 + 近地面密生地板 + default 自然圆丛∥clipped 修剪几何球双形〔presetSplitsGeometry〕） | T014 灌木族（规划 12 成员） |
| `herb` | 草本 | plant | herb_iris（T015.1 鸢尾——**herb 家族契约第一实例** `tree/iris/`，HerbShapeProfile 草案首证〔草本株型第四参考系：叶扇丛 fan 即结构 + 直立花葶单轴——无木质骨架/无分枝递归/葶轴 sequential 着花/体量中心在基部四轴差异〕+ 花卡跨域承接首证〔T013 树冠花壳 → 花葶着花——朵级真比例花卡 10cm + 垂瓣/旗瓣双层异姿态新语言位〕+ 双卡 default 盛花蓝紫 ∥ foliage 纯叶〔presetSplitsGeometry〕；Workflow = tree+herb 列——tree.md §1 Family 参数位第三次同型加列〔conifer→shrub→herb〕不立新剖面） | T015 地被/草本族（成员清单在 epic 维护） |
| `public-facility` | 公共设施 | facility | parkbench、trashbin、T025.2 批 B 四件（planter/leisure_table/parasol/bike_rack） | GLB public-facility 目录（bench） |
| `road-facility` | 道路设施 | facility | streetlamp、signpost、T025.1 批 A 六件（bollard/pedestrian_barrier/road_barrier/wheelstop/trafficcone/speedbump） | GLB road-facility 目录（streetlight） |
| `fire-safety` | 消防设施 | facility | hydrant | GLB fire-safety 目录（extinguisher） |
| `automobile` | 机动车 | vehicle | asset_sedan（T026.1 轿车——**automobile 家族契约第一实例** `vehicle/vehicleShapeProfile`，D37.2 草案首证）+ T026.3 车辆批二三件（asset_suv 中型 SUV / asset_shuttle 园区电动接驳车 / asset_truck 厢式轻卡——**契约转正批**：27/27 字段全【家族共性】两档分化定稿〔D37 六步第 6 步〕，四消费者同语义消费、谱位差异记字段注释，零结构改动零增档；「有卡无形态族」size:1 单槽闸门第五/六/七消费者〔D50〕；vehicleFamilyHarness 第二/三/四消费者〔D49 #2〕） | —（契约定稿收口，暂无新 automobile 成员规划） |
| `bicycle` | 自行车 | vehicle | asset_bicycle（T026.4 自行车——**契约定稿后首个纯消费新成员：零契约层**〔不建 BicycleShapeProfile、不消费 VehicleShapeProfile——epic 必答 3 车身契约 scoped 至汽车四型；非机动车聚簇与 automobile 不同界〕；700C 平把城市车主锚〔Spec @1.0〕+ 车架色卡 = size:1 单槽闸门第八消费者〔D50〕+ bike_rack 尺寸兼容联动〔T025.2 在档〕） | 后续非机动车成员（电动自行车等——立项时评估契约层需求） |
| `people` | 人物 | character | asset_people_standing/walking/worker（T026.2 行人/工作人员——**people 家族契约第一实例** `people/peopleShapeProfile`，D37.2 草案首证；人物契约层 = 人体比例位/分件尺寸位/姿态关节角位 32 字段全【家族共性候选】+ 双轴变体〔姿态/身份 = 多资产 id ∥ 服装色 = preset 卡链〕；服装色卡 = size:1 闸门第四消费者；面部留白人像边界记档） | T003 人群散布（恢复后）/ 026.4 骑行姿态候选 / T005 行走动画位声明 |
| `natural-prop` | 自然小物 | nature | asset_garden_rock（T027.1 景观石——**natural-prop family 首例值**：**零契约层**〔不建 RockShapeProfile——汀步石「与景观石共骨架」预判 = 共享几何工具函数〔vehicleLoft 先例型〕非参数语义共享，026.4 零契约层同型〕；size:6 多槽形态谱〔simple-asset 域首个非 DEV 多槽消费者〕+ 首个埋深语义资产〔minY<0——「山有脉石有根」≥10cm 强条，实测落带 minY 断言升双域〕+ 三卡石色链〔default 灰青/ochre 黄褐/moss 苔面〕+ 石材质语言首证〔rock-grain/rock-moss——库内首个无机自然材质面〕；family 名取域语义〔树桩/枯倒木非石类〕）+ asset_tree_stump（T027.2 树桩——**第二消费者：木本衍生残体**〔零契约层零扩〕；size:6 多槽〔体量域 Spec §2 四锚全双源〕+ 径裂真几何 V 槽 ≤1/3 柱径锚 + 皮语言引用 broadleaf camphor 第 3 语言〔引用非复制〕+ 断面年轮恒色 stump-face 共享键 + 双卡皮相〔default 新鲜/decayed 腐朽〕+ 三新配方〔stump-bark/-decayed/-face 木质语言域〕）+ asset_field_rock（T027.3 野石/砾石——**第三消费者：散布消费主力**〔零契约层零扩〕；粒径两段离散 size:6〔漂石端 0.3–1.2 + 卵石端 0.02–0.2 独立锚定——**不复用置石带，域界正交**〔散布 vs 观赏〕；砾石端 ≤6cm 连续覆盖归表面配方线记档〕+ 磨圆四级谱〔棱角/次棱/次圆/圆——沉积学锚〕参数域钳制 + 埋深自然嵌土**比值带** 1/6–1/3〔较置石 ≥10cm 绝对强条改比值带语义〕+ **单值材质零分组**〔散布主力 1 draw call 合批档〕+ 三卡〔干石谱位分基面 rock-grain ∥ pebble-smooth + moss 野外语境 pebble-moss 上部覆位〕）+ asset_deadwood（T027.4 枯倒木——**第四消费者：木本衍生残体躺卧轴·散布消费候选**〔零契约层零扩〕；与树桩姿态轴正交域界〔DB44/T 2347-2021 45° 倾斜界权威断言：竖桩 ≤45° ↔ 倒木 >45°——族门横向预埋〕；形态类四型 size:6〔折倒整倒木/风倒带根盘〔盘径 4–8×D〕/腐朽纵裂两半/伐倒截段 ×2/腐朽碎段——长木类 L/D [6.5,11] 与短段类 [2,3] 参数域互不相交护栏〕+ **第四种 minY 语义「长轴接触」**〔minY 沿全长 ≈0 + 微陷 5–15cm——置石座埋/野石球嵌/树桩根盘接地之后〕+ 双卡皮相〔default 新鲜 Ⅰ–Ⅱ stump-bark **直复用** ∥ decayed 腐朽 Ⅲ–Ⅴ deadwood-bark-decayed **新键**——苔覆 u 域重力梯度带 = 覆位语境链第三数据点〕+ 断面 stump-face 两卡共享恒色〔弦面 uv 折叠处置〕） + asset_stepping_stone（T027.5 汀步石——**第五消费者：园路铺装功能轴·散布消费最强候选**〔零契约层零扩〕；与置石/野石三轴域界〔功能踏面 vs 观赏面 vs 随机散布——族门横向预埋；体量带与点石带重叠但第一尺寸轴不同：汀步以进深/置石以高〕；人机工程锚全 Verified〔中心距 45–70 常用 55–65 + 净缝 10–30 + 进深 30–50 + 厚 5–8 + 厚径 1:5–1:8〕；形态谱双形制 size:6〔自然劈裂块石 ∥ 规则方板/圆墩——毛边↔切边护栏钳制〕+ **第五种 minY 语义「功能踏面」**〔maxY=出露高 + minY=−(厚−出露) + 水平度强条——MIN_Y_RATIO_OVERRIDES 例外表首例〕+ **027.1「共骨架」预判复核否决**〔真共享层 = rock-grain 材质语言已在 facilityMaterials〕+ 双新键 stepping-grain/stepping-moss〔rock-grain 直复用否决——极坐标顶面帧放射纹读向矛盾；苔覆位第四数据点踩踏排除带〕） + asset_rockery（T027.6 假山叠石——**第六消费者：组景构筑轴·手放置组景主景件〔非散布〕**〔零契约层零扩〕；官方定义级域界〔假山=**构筑物** vs 置石=造景手法——浙江规程术语 2.0.18/2.0.19；结构/体量/语义三轴族门预埋〕；**多石复合结构语言首例**：真几何分块叠合 size:6〔峰型构图 独峰/主宾三峰/群峰环抱 × 体量档 庭院 2–5m 主消费带+小品端 × 收顶 峰/峦/平 × 起脚三法——分层叠压 3–4 层 + 错缝 zig-zag 不贯通 + 缝宽 1–6cm 横竖斜三向 + 靠压真贯叠压 + 块数谱 5–11「宜整不宜碎」〕+ **第六种 minY 语义「整体拉底」**〔连续埋置基底 ≈0.2–0.3m 带比例化 + 露出比 [0.38,0.52]——六例唯一多石共享连续埋置基底；maxY=主峰收顶石〕+ 主宾构图强条〔主/次 ≥1.47 + 主峰忌居中〕+ 黄石单谱位〔湖石孔洞通透维持 027.1 太湖石条件位〕+ uv 帧 **u=缝场 σ/v=全局高度**（多石复合独有通道——缝富集苔覆承载）+ 双新键 rockery-grain/rockery-moss〔rock-grain 直复用否决——u 缝场语义帧上竖向侵蚀槽读作**等缝距轮廓环**〔帧域第三次检验〕；**苔覆位第五数据点石缝富集带**——主导因子第五异「结构缝隙」〕+ 零 yaw 契约〔手放置主景件 rotationJitter 0〕） | T027.7 族门（epic 末环——六成员族级集体验收） |
| `structure` | 构筑物 | architecture | asset_pergola（T028.1 廊架——**structure family 首例值**：**architecture 域契约层第一实例** `architecture/pergolaShapeProfile`，D37.2 草案首证〔框架/柱/梁/檩/格栅/坐凳/连接件七组 23 字段全【家族共性候选】——岗亭/亭/连廊为转正候选〕+ **构件组合结构语言首证**〔柱/梁/±檩层/格栅参数化阵列 + 净高/柱距/架深/格栅间距四域关系约束〕+ 人机工程尺度锚消费〔通行净高 2.2 下限——天津导则 A.5.3 官方锚 + 人可通行横照验证位〕+ 木色卡双卡〔default 红棕/carbonized 碳化棕——木变栓不变〕+ timber-planed 新键〔objectNormal 面族分闸——帧域检验第四案例盒式六面帧〕）+ asset_guard_booth（T028.2 岗亭——**第二消费者：契约草案第二消费点**〔按组交集消费：Frame 全四字段 + Column 双字段 + **围护四组新增**〔Enclosure/Glazing/Door/Roofline——第二消费者真实消费触发创建，全【家族共性候选】〕；廊架特有四组〔檩/格栅/坐凳/连接件〕不消费——草案期不随第二消费者扩并，转正/撤标与文件名归并归收口裁定〕+ **有人值守语义首证**〔门 0.85×2.0 可入 + 内空净高 2.30 ≥2.1 站姿下限——窗带-视域对位：站姿眼高带 1.454–1.568〔GB 10000 P50〕整带落窗洞带；不作室内建模，玻璃半透低配「空亭暗腔」〕+ 全围护封闭箱体身份面〔「下实上玻」双段立面 + 出挑檐口线——区别于廊架开敞〕+ 双卡〔default 门卫银白 #c9ced4/police 警务蓝白 #2b4a75——**板变框玻不变** D44 #1 建筑件第二例〕+ 谱系直复用三键零新键〔paint-matte-fade/metal-brush-pole/cast-iron；玻璃半透 plain 材质域内首例透明混合新位不建配方键〕）+ asset_power_cabinet（T028.3 配电柜·户外景观型——**第三消费者：契约草案第三消费点〔组交集 + 字段级部分消费首证〕**〔消费 Body 三轴 + Enclosure 两字段〔baseHeight/panelThickness〕+ Door 全组 + Roofline 两字段〔eaveOverhang/capHeight〕+ Louver 三字段〔slatOverhang 不消费〕+ **LouverBand/Signage 两新组**〔第三消费者真实消费触发创建，全【家族共性候选〕——设备壳体箱体/百叶带位/警示标识位为设备类建筑件共享结构语言位候选〕；Frame/Column/Beam/Purlin/Bench/Fastener/Glazing 七组不消费——**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**〔廊架通行净高 ↔ 岗亭值守内空 ↔ 配电柜检修操作面三谱位；第三消费证据面为合并形定稿提供第三数据点，对账记档见 pergolaShapeProfile 头注第三消费者节〕〕+ **金属语言主调首证**〔域内首例全金属基调面〕+ **设备大件域界对照成员**〔与 T025 批 C 设备小件 cctv/ev_charger/manhole 同场对照——三线判据核对落档不重裁〕+ 户外落地独立柜〔总高 1.96 = 基座 0.25〔GB 50054 室外 ≥0.2 强条〕+ 柜体 1.65 + 檐板 0.06〕+ 216 tri 六层合并 6 groups + 双卡〔default 电气灰 #c5c7c4〔RAL 7035〕/teal-green 青绿 #2dbea5——**板变色带/框架/警示件不变** D44 #1 建筑件第三例〕+ 谱系直复用三键零新键〔paint-matte-fade/grain-fine ×2 槽/metal-brush-pole；警示黄/牌面白 plain 不注入——028.2 玻璃 plain 同则〕）+ asset_garden_pavilion（T028.4 亭·四角攒尖——**第四消费者：契约草案第四消费点〔组交集 + 字段级部分消费〕**〔消费 Frame 全四字段〔bays=1 点式单跨正方柱网 + **clearHeight 语义回归通行位**——四例谱位链 廊架通行↔岗亭值守↔配电柜不消费↔亭通行入驻 第四数据点〕+ Column 全双字段〔**首例比例锚定档消费**：柱径 = 柱高 ×1/10 传统形制比例锚——截面由比例锚而非规格谱独立定档〕+ Beam 全三字段〔**语义位移记档**：廊架主梁对架搁置柱顶 ↔ 亭额枋环箍柱顶；beamCantilever=0 环箍连续闭合零值消费；第二道下枋为资产私有不占组位〕+ Bench 全三字段〔坐凳楣子——廊架同组同语义第二消费者，坐憩联动件跨成员复用首证〕+ Roofline 字段级 eaveOverhang〔檐口出挑语义同构直读：平顶檐板四周出挑 ↔ 攒尖屋面出檐；roofSpaceHeight/capHeight 不消费——攒尖顶点收束归 Finial 组承载〕+ **PyramidRoof/Finial 两新组 7 字段**〔第四消费者真实消费触发创建，全【家族共性候选】——**屋顶曲面语言首例承载组**：攒尖屋面曲面位〔举高/翘/冲/渐变段〕与宝顶收束件位为四角/六角/八角/圆攒尖、重檐上檐等攒尖类建筑件共享结构语言位候选〕；不消费九组〔Purlin 檩环箍单道语义正交 / Louver **实体攒尖屋面 ↔ 通透格栅顶域内正交谱位 = 域界定差分判据①的结构承证** / Fastener 榫卯语境 / Enclosure·Glazing·Door 开敞柱列无围护无门〔围护谱位四分化：岗亭全组 ↔ 配电柜字段级 ↔ 廊架/亭零组〕/ Body·LouverBand·Signage 非设备壳体〕〕+ **园林建筑标志形制 + 屋顶语言首证**〔域内首例曲面屋顶——此前三消费者皆直构件平顶/格栅顶语言：凹曲攒尖屋面〔檐口坡 27.0° ∈ 25–30° 带 + 五段弦坡角 28.8°→40.9° 严格递增檐缓顶陡〕+ 翼角起翘「冲三翘四」C¹ 连续凹弧 + 四垂脊汇于宝顶，错曲线即错身份〕+ **人可入驻游憩语义**〔亭下净高 2.40〔GB 51192 建筑类 ≥2.2 + 设计带 2.4–3.0 下沿〕开敞柱列四面临空〕+ 单檐四柱方亭〔面阔 3.0 + 柱高 2.40 = 面阔 ×8/10 + 柱径 0.24 = 柱高 ×1/10 比例三锚 + 总高 4.60〕+ 1436 tri 三段合并 3 groups + 单卡〔default 青灰 #667079——**瓦变木不变** D44 #1 建筑件第四例；瓦面色卡单卡首例〕+ 谱系一新增两复用〔**tile-course 新键**——瓦垄 u 向构造周期条纹〔facilityMaterials 23→24；帧域检验链第五案例〕/ timber-planed 直复用〔028.1 承接〕/ 宝顶 grain-fine 直复用〕） | T028 后续成员（花架连廊 028.5——契约第五消费者候选；第四消费者已落地〔028.4 亭——转正定稿/文件名归并/合并形定稿四数据点集齐归主代理转正窗〕） |

- 设施三 family 的粒度 = GLB models 目录既有粒度（`scripts/scan-assets.mjs` CATEGORY_LABELS 同源）：大类层归并为 `facility`，family 层保住细分（原 T016 三级浏览依据；T016 取消后为纯元数据粒度）。
- 配对约束锁在契约测试 `FAMILY_MAJOR` 表（`Record<AssetTaxonomyFamily, AssetTaxonomyCategory>` 完整性 = 新增 family 不同步配对即编译红）。
- 植物族值与家族契约层目录名对齐（`broadleaf` ↔ `tree/broadleaf/`）；T013 花木族未新增 family 值（花木 = broadleaf 乔木谱内子域）；**T015 地被/草本族已落地 `herb` 值（T015.1 鸢尾首消费者——目录 `tree/iris/`〔生产方法组织 D22，Family 参数位承载 herb 列〕）**。

## 5. 程序化资产归类映射（含实测尺寸声明）

> T010.2 实测快照表。T011 十二树种归类全为 `plant`/`broadleaf`（逐资产映射与实测带的真相源 = 契约测试 `EXPECTED_TAXONOMY` 及各资产文件 `proceduralProfile`，不入本表）；T022 删 v1 四低模植物（flower/shrub/oak/pine）四行移除。

| 资产 id | 大类 | family | heightRange | widthRange | 备注 |
|---|---|---|---|---|---|
| asset_tree_3a | plant | broadleaf | 7.39–9.12 | 4.44–9.80 | 跨 8 槽实测带；模块头 7.4–8.5/5.4–6.6 为 slot-0 锚点描述（T008.2 口径），slot-3 展开型宽 9.80 如实入带 |
| asset_herb_iris | plant | herb | 0.32–0.47 | 0.26–0.53 | T015.1 鸢尾——**herb family 首例**（地被/草本族首成员：叶丛高 15–50cm × 花葶高 20–40cm 双口径近等高的园艺整株带 0.3–0.45m ≈ 宽等径丛簇〔Spec @1.0 差异面①〕）；跨槽实测带〔slot-0 High 实测 0.45 高/0.47 宽——叶扇丛+葶顶花位上探整株包络〕；单株资产 = 丛簇单元〔多 fan 3–6 + 花葶 2–4〕 |
| asset_signpost | facility | road-facility | 2.04 | 0.60 | 宽 = 牌面 |
| asset_trashbin | facility | public-facility | 0.90 | 0.68 | 宽含投口翻盖前伸 |
| asset_streetlamp | facility | road-facility | 4.21 | 0.89 | 宽含悬臂外伸与灯头 |
| asset_parkbench | facility | public-facility | 0.81 | 1.70 | 宽 = 座长向 |
| asset_hydrant | facility | fire-safety | 0.73 | 0.38 | 宽含两侧横伸栓口 |
| asset_bollard | facility | road-facility | 0.80 | 0.20 | T025.1；宽 = 法兰直径向（沪官方 φ114/露出 80cm 锚） |
| asset_pedestrian_barrier | facility | road-facility | 1.10 | 2.05 | T025.1；宽含基座板外凸（立柱外缘 2.00，GB 50688 净高锚） |
| asset_road_barrier | facility | road-facility | 1.10 | 3.12 | T025.1；宽含底座外缘（标称段长 3.0，GA/T 1567 中央档锚） |
| asset_wheelstop | facility | road-facility | 0.11 | 0.55 | T025.1；高含反光条（本体 0.10，聚簇 550×150×100） |
| asset_trafficcone | facility | road-facility | 0.70 | 0.38 | T025.1；**首个设施色卡资产**（default 红 + yellow 黄双卡）；宽 = 底座向 |
| asset_speedbump | facility | road-facility | 0.05 | 2.00 | T025.1；宽 = 4 段总长（段 0.5 黄黑交替，拱高 0.045 舍入） |
| asset_planter | facility | public-facility | 0.81 | 1.00 | T025.2；高含内衬翻边顶（隔离锚 80cm），宽 = 箱长向（1000×500×800） |
| asset_leisure_table | facility | public-facility | 0.72 | 1.12 | T025.2；桌高 720 三源锚，宽 = 凳缘径（桌 Φ0.70 + 四凳环绕连体） |
| asset_parasol | facility | public-facility | 2.43 | 2.43 | T025.2；**色卡资产**（default 米白 + dark-green/wine-red 双副卡，Spec §3.5）；宽 = 骨端微露向（伞径 2.4 主流档） |
| asset_bike_rack | facility | public-facility | 0.36 | 1.20 | T025.2；宽 = 段长向（卡位式 1.2×0.53×0.36 三源聚簇；停放姿态记 T026 联动） |
| asset_cctv_camera | facility | — | 4.02 | 0.76 | T025.3；**family 缺席**（设备域无诚实归属——裁定 2；GLB device 目录「同名大类无 family」§6 同粒度；设备 family 值归 T028 按家族立项聚簇扩展）；宽含横臂外伸与法兰对边 |
| asset_ev_charger | facility | — | 1.40 | 0.47 | T025.3；**family 缺席**（同 cctv_camera 裁定 2）；高 = 一体柜 1400 承重锚，宽含侧挂枪缆外扬（柜体本体 0.34） |
| asset_manhole | facility | road-facility | 0.02 | 0.85 | T025.3；高 = 框缘顶 0.015 舍入（齐平安装微凸剪影——80 产品埋深不消费为露出高，Spec §3.2 齐平 ±3–5mm 承重）；宽 = 框外径 Φ850（净开孔 Φ700 主流档） |
| asset_sedan | vehicle | automobile | 1.47 | 4.96 | T026.1；**vehicle 大类程序化首例 + automobile family 首例**（中型三厢轿车 B 级带：长 4.88–5.01/宽 1.83–1.87/高 1.44–1.49 锚——Spec @1.0）；宽 = 水平展幅口径（长 4.960 > 宽 1.850，后视镜收在包络内）；2556 tri 单档；六卡车身色（default 白/黑/灰/银/红/蓝——中国色占比证据） |
| asset_suv | vehicle | automobile | 1.73 | 4.82 | T026.3 车辆批二；中型 SUV（带内取值：长 4.59–4.97/宽 1.84–1.93/高 1.66–1.75/轴距 2.70–2.85——Spec @1.0 §SUV）；高/轮径 2.30 谱位上移段（vs 轿车）+ 两厢尾门三段比 21:62:17 + 下体黑色塑料包边身份辅锚 + 车顶行李架双轨（顶高 1.732 含架）；宽 = 水平展幅口径；2648 tri 单档；六卡车身色（default 白/黑/灰/银/红/蓝——中国私家车流分布映射） |
| asset_shuttle | vehicle | automobile | 2.04 | 4.84 | T026.3 车辆批二；园区电动接驳车（**单厢构型**：机舱段退化 10% + 整圈透明侧窗带〔窗带内米色座椅色块低模表达〕；四厂商聚簇带 长 4270–5020/宽 1445–1513/高 1950–2080——Spec @1.0 §接驳车）；高/轮径 ≈4.0 高顶锚 + 窄体 1.49 场内独立特征位 + 小轮 0.512（165/55R13）；1918 tri 单档；三卡（default 工业素色白 + 青绿/明黄——园区语境；hex 候选区间非实测锚标档） |
| asset_truck | vehicle | automobile | 2.90 | 6.02 | T026.3 车辆批二；4.2m 厢式轻卡（**两段剪影**：低驾驶室 loft + 高厢体矩形大面件肩线台阶；奥铃 BJ5049V8BEA-FA 公告值直用 长 5995/宽 2150/高 2900/轴距 3360/悬置 1095+1540 互恰自洽——Spec @1.0 §货车）；厢长/车长 69.5% 公告算术锚 + 后轴双胎加宽单轮表现 + 厢体恒白独立分层组不入卡（单 varying 层纪律）；1702 tri 单档；三卡（default 白 + 蓝/绿驾驶室漆——厢体跨卡恒白） |
| asset_bicycle | vehicle | bicycle | 0.95 | 1.79 | T026.4；**契约定稿后首个纯消费新成员——bicycle family 首例（零契约层）**（700C 平把城市车：Escape 官方几何 M 档带内——轮径 0.70/轴距 1.075/全长 1.775 推导/把宽 0.60——Spec @1.0）；脚撑自立 10° 倾角（minY=0 严格——近侧胎缘 + 脚撑端共面触地）；宽 = max 口径（把宽 0.60 + 倾角顶偏，轿车同型 w 语义）；2228 tri 单档（S-2 环面胎修复后——轮内圈辐镂空可见）；六卡车架色（default 炭黑/银灰/深灰/蓝/青绿/白——厂商色板中性主导 + 共享色系点缀；hex 候选带非实测锚标档）+ bike_rack 尺寸兼容锁（前轮组合宽 ≤ 走廊净宽 0.225 + 轮半径 ∈ 圈口带 0.24–0.36） |
| asset_people_standing | character | people | 1.68 | 0.43 | T026.2；**character 大类程序化首例 + people family 首例**（便装行人·站立静止帧：男 P50 1.678m 身高锚——卫健委 2020 均值 + GB 10000-88 比例链组合〔Spec @1.0〕+ 7.5 头身 + 肩宽 0.257H 锚几何级命中）；976 tri 单档；便装六卡（default 深藏青 + 黑/白/中灰/卡其米/低饱和蓝——中性主导证据）；人 = 园区全场景尺度锚 |
| asset_people_walking | character | people | 1.49 | 0.97 | T026.2；便装行人·行走瞬间静止帧（女 P50 1.570m 锚——女/男身高比 0.93 入口间覆盖；bbox 高 0.952H 步态降高为姿态几何事实非失真 + 宽 = max(X,Z) 口径步幅纵深主导〔X 肩宽读向 0.43〕）；976 tri；走姿静止帧可信度判据全项测试锁（支撑腿近伸直/摆动腿膝屈 30–60°/对侧臂腿协调/步长 0.4421H） |
| asset_people_worker | character | people | 1.68 | 0.43 | T026.2；工作人员·站立（男 P50 1.678m 锚 + 制服四卡：default 荧光黄绿〔GB 20653 高可视语义〕+ 环卫橘红/保安深蓝/保洁灰 + 反光条银灰高光）；1040 tri（standing + 反光条环带 64）；服装色卡 = shapeFamily size:1 闸门第四消费者（D50） |
| asset_garden_rock | nature | natural-prop | 2.77 | 2.99 | T027.1；**nature 大类程序化首例（预留值转现役）+ natural-prop family 首例（零契约层）+ 首个埋深语义资产**（高 = 全高口径 max−min 含埋深段〔assetTaxonomy 实测落带统一口径〕，露出高带 0.22–2.27 记账于模块头；体量三档全 Verified Spec §2：主景 1.5–5.5/腰石 0.5–1.5/点石 0.2–0.45m 露出高）；size:6 多槽形态谱〔simple-asset 域首个非 DEV 多槽——体量三档 × 立卧斜倚 × 圆棱谱位，护栏 = 参数域钳制不跨石种端点〕；埋深 minY<0（「山有脉石有根」≥10cm 强条按档比例化 0.10–0.50）；180–720 tri/槽（上界实数 720）；三卡石色〔default 灰青/ochre 黄褐/moss 苔面——rock-moss v 域苔被带〕 |
| asset_tree_stump | nature | natural-prop | 1.10 | 0.65 | T027.2；**natural-prop family 第二消费者（零契约层零扩）——木本衍生残体**（体量域四锚全双源 Spec §2：坐凳桩簇 D26–40×H38–40/大径重端 45–60/矮桩留蔸 20+萌芽带 5–30/遗留 ≈半米——高 = 全高含埋深段口径同 027.1）；size:6 多槽〔坐凳/大径宽桩/矮桩留蔸/中桩遗留/高桩撕裂断〔唯一斜断槽——参数域钳制 水平 ≤0.058R < 撕裂 ≥0.22R〕/萌蘖桩 P4 顶缘环状萌条 14 根〕；**径裂 = 真几何 V 槽**（深度 ≤1/3 柱径锚 #8 + rim 缺口连续）+ 心腐漏斗剖面；皮语言引用 broadleaf camphor 第 3 语言纵裂规整（引用非复制）；埋深沿 027.1 双域（全槽 ≥5cm 根盘浅埋 ≤30% 上界）；768–1048 tri/槽（上界实数 1048）；双卡皮相〔default 新鲜 #6e6357 / decayed 腐朽 #57524b——**断面年轮恒色 #c8b892 不入卡**（stump-face 两卡共享键——同心环 v=ρ ×10 环 + 心腐叠色）〕 |
| asset_field_rock | nature | natural-prop | 0.058 | 0.694 | T027.3；**natural-prop family 第三消费者（零契约层零扩）——散布消费主力**（粒径谱 Spec @1.0：工程粒组分级 Verified——漂石 >200mm/卵石 60–200 园林实用带 20–200/砾粒 2–60；高 = 全高含埋深段口径同 027.1，露出高带 0.043–0.565 记模块头）；size:6 槽谱〔粒径两段离散：漂石端 0.30–0.50 草地缀石/0.45–0.80 旱溪边石/0.70–1.20 大水冲石 + 卵石端 0.10–0.20 床面/0.06–0.14 山野圆砾/0.03–0.08 驳岸——**不复用置石带独立锚定**，同语境粒径-形状分工（小圆大棱）结构性依据；磨圆四级谱 棱角/次棱/次圆/圆 全采样，护栏 = 参数域钳制互不相交〕；埋深自然嵌土**比值带** |minY|/全高 ∈ [1/6, 1/3]（构造即断言——较置石 ≥10cm 绝对强条改比值带语义，第三例）；**单值材质零分组**（单基元单材质无 groups——散布主力 1 draw call 合批档，较 merge 单值先例更简）；180–768 tri/槽（上界实数 768 ≤1200 线 ≤800 目标带）；三卡〔default 灰青 #727d85/ochre 黄褐 #b08a4f——干石按谱位分基面（棱角/次棱槽 rock-grain 直复用 ∥ 圆/次圆槽 **pebble-smooth** 河磨光滑零方向槽新键）+ moss 苔面 #7b8760（**pebble-moss 野外语境上部+侧面覆位新键**——rock-moss 下部带语境相反不直复用）〕 |
| asset_deadwood | nature | natural-prop | 0.11–0.53 | 0.44–2.49 | T027.4；**natural-prop family 第四消费者（零契约层零扩）——木本衍生残体躺卧轴·散布消费候选**（DB44/T 2347-2021 倒木定义 Spec @1.0：大头径 ≥5cm/长 ≥1m/**偏离垂直 >45°**——与树桩 ≤45° 构成姿态轴正交域界〔族门横向预埋〕；高 = 全高含微陷段口径——**第四种 minY 语义「长轴接触」**：minY 沿全长 ≈0 + 微陷 5–15cm 端沉/整体沉降，风倒槽根盘门式抬起端 = 长轴微斜整体躺卧；宽 = 长轴 X 展幅〔躺卧件水平主展幅向〕）；size:6 槽谱〔形态类四型 × 径级 × 长径比：折倒整倒木·中径/风倒带根盘·大径〔盘径 4–8×D 三源夹逼〕/腐朽纵裂两半/伐倒截段 ×2/腐朽碎段——长木类 L/D [6.5,11] 与短段类 [2,3] **参数域互不相交护栏** + 断口读向带 锯切总变幅 ≤0.04×D < 撕裂坡降 ≥0.25×D〕；324–788 tri/槽（上界实数 788 ≤1500 线）；双卡皮相〔default 新鲜 Ⅰ–Ⅱ **stump-bark 直复用** ∥ decayed 腐朽 Ⅲ–Ⅴ **deadwood-bark-decayed 新键**——苔覆 u 域重力梯度带〔上面 70–90% → 侧面 20–50% 递减 → 底面 0–5% = 覆位语境链第三数据点：树桩侧面带 ∥ 野石均匀带 ∥ 倒木上面梯度带〕；**断面年轮恒色 #c8b892 不入卡**（stump-face 两卡共享键——弦面 uv 折叠 v=2\|弦位−0.5\| 处置）〕 |
| asset_stepping_stone | nature | natural-prop | 0.061–0.127 | 0.429–1.342 | T027.5；**natural-prop family 第五消费者（零契约层零扩）——园路铺装功能轴·散布消费最强候选**（人机工程锚全 Verified Spec @1.0：中心距 45–70 常用 55–65 五源聚簇 + 净缝 10–30 + 踏面进深 30–50 + 厚 5–8 + **厚:进深 1:5–1:8 扁平板状**五照片双问聚簇；高 = 全高含座置埋入段口径——**第五种 minY 语义「功能踏面」**：maxY = 踏面出露高〔水语境 6–10/土面 2–6 双带〕+ minY = −(厚−出露) 座置埋入〔垫层构造语义非置石「生根」强条〕+ **水平度强条**〔五接触候选唯一〕——assetTaxonomy **MIN_Y_RATIO_OVERRIDES 逐资产例外表首例 0.55**〔埋置/全高天然 0.3–0.55，30% 启发式按高形置石标定不适用〕；宽 = 长边 X 展幅）；size:6 槽谱〔形态谱双形制：自然劈裂·水汀步大石〔进深 0.55–0.75〕/自然劈裂·土面步石/自然劈裂·长板大块端/规则方板/规则长条板/规则圆墩 Φ500——**形制护栏 = 毛边↔切边参数域钳制互不相交**〕；256–432 tri/槽（上界实数 432 ≤1200 线 ≤800 目标带）；**027.1「共骨架」预判复核否决记档**（非契约层成立 ∥ 共享几何工具函数不成立——2D 轮廓挤出+fan 径向场 vs 3D 径向噪声团块，真共享层 = 材质语言）；极坐标顶面 uv 帧（顶面 v = 0.5+0.5·ρ + 侧面 v = y-线性——踩踏排除带中央/边缘场承载，Step 2 冻结契约）；三卡〔default 灰青 #67707a / ochre 黄褐 #b08a4f——**stepping-grain 新键**〔rock-grain 直复用否决：竖向侵蚀槽在极坐标顶面帧读作放射纹+极点星爆——首版实测反证；顶糙/侧糙幅度分离三卡同分〕+ moss 苔面 #7b8760 **stepping-moss 新键**〔**苔覆位第四数据点踩踏排除带**：踏面中央排除 + 边缘富集 + 侧面水线带——覆位语境链：置石下部带 ∥ 野石上部带 ∥ 倒木梯度带 ∥ 汀步踩踏排除带；「苔痕点点」低-中覆点缀级〕——facilityMaterials 18→20〕 |
| asset_rockery | nature | natural-prop | 1.305–3.956 | 1.768–4.045 | T027.6；**natural-prop family 第六消费者（零契约层零扩）——组景构筑轴·手放置组景主景件〔非散布〕**（Spec @1.0 终审 PASS：浙江规程官方定义级域界〔假山=**构筑物** vs 置石=造景手法——术语 2.0.18/2.0.19〕+ 拉底三路 Verified；高 = 全高含连续拉底埋置段口径——**第六种 minY 语义「整体拉底」**：minY = 连续拉底基底底〔H 分数 [0.053,0.087] ≈ 0.2–0.3m 基础埋深带比例化〕+ 拉底露出比 [0.38,0.52]「大部分埋下小部分露出」——**六例唯一多石共享连续埋置基底**〔承重结构语义非置石「生根」观赏语义〕；maxY = 主峰收顶石「合凑收压」；宽 = 水平展幅包围盒 max(x,z) 边〔群峰槽横展读向〕）；**多石复合结构语言首例**：真几何分块叠合 size:6〔峰型构图 独峰/主宾三峰/群峰环抱 × 体量档 庭院 2–5m 主消费带〔槽 0–3 覆盖 1.8–4.6〕+ 小品端 ≤2m × 收顶 峰/峦/平三式 × 起脚 点/连/块面三法——**分层叠压 3–4 层 + 错缝 zig-zag 不贯通〔层心交替咬合〕+ 缝宽 1–6cm 横竖斜三向 + 靠压真贯叠压 [0.16,0.28]·块高 + 悬挑受限 ≤0.26·span + 块数谱 5–11「宜整不宜碎」+ 块度级配拉底最大**〕；主宾构图强条〔主/次 ≥1.47 + 次峰高比 [0.52,0.68] + 主峰心距 [0.30,0.48]R 忌居中〕；1368–3072 tri/槽（上界实数 3072 ≤3500 线——任务书多石复合放宽档）；黄石单谱位〔湖石孔洞通透身份级维持 027.1 太湖石条件位——主代理裁定〕；**uv 帧 u=缝场 σ/v=全局高度归一**（多石复合独有通道——缝富集苔覆 + 勾缝色承载，Step 2 冻结契约）；三卡〔default 土黄 #b08a4f / weathered 灰褐 #8a7a66——**rockery-grain 新键**〔rock-grain 直复用否决：竖向侵蚀槽 u×34 在缝场语义帧读作**等缝距轮廓环**——帧域第三次检验（柱面→极坐标→语义距离场）；σ 场饱和校准 rim 线带位 ramp(0.90,0.985)〕+ moss 苔面 #7b8760 **rockery-moss 新键**〔**苔覆位第五数据点石缝富集带**：缝壁/块缘 rim 线最浓 + 下部/近水带叠加 + 顶部受光排除〔掩码合成次序 几何侧冻结〕——覆位语境链：置石下部带 ∥ 野石上部带 ∥ 倒木梯度带 ∥ 汀步踩踏排除带 ∥ 叠山石缝富集带；主导因子第五异「结构缝隙」〕——facilityMaterials 20→22〕；零 yaw 契约〔rotationJitter 0——手放置主景件 + 覆位帧方位恒定〕 |
| asset_pergola | architecture | structure | 2.80 | 6.50 | T028.1；**architecture 大类首例（大类值域 8→9）+ structure family 首例 + 构件组合结构语言首证**（Spec @1.0 终审 PASS：四路独立重拉逐位一致——天津导则 A.5.3 净高官方锚/格栅间距/架深模数/截面谱 + P1/P3 视觉亲判；高 = 总高含格栅层〔maxY=格条顶〕，柱高 2.5 + 梁格栅叠置 2.795 实测；宽 = 柱列延展向 X 展幅〔2 开间 ×3.0 + 端部出挑——架深 3.0 记模块头〕）；ArchitectureShapeProfile 契约草案 23 字段全【家族共性候选】（柱/梁/±檩层/格栅/坐凳/连接件 + 净高/柱距/架深/格栅间距四域关系约束——D37 六步第 3 步）；**与 T025 facility 域界三线定档首例锚**（体量档人可通行净高 2.5≥2.2 + 多构件组合关系约束 vs 单体段式 + 家族契约层——判据回写 facility-device-candidates.md）；单形 size:1；756 tri（木面组 372 + 金属栓组 384 ≤1500 自裁线）；双卡〔default 红棕 #8a5a3a / carbonized 碳化棕 #5e3a28——**木变栓不变**（D44 #1 同则）+ 跨卡几何恒等（D44 #3）〕——**timber-planed 新键**〔wood-slats 直复用否决：盒式六面帧上构件轴向混向（柱 Y/梁 X/格栅 Z + 部件内双面族互斥）⇒ 物体法线面族分闸 objectNormal: true〔metal-lathe-lid 通路第二消费者〕；帧域检验链第四案例：柱面→极坐标→语义距离场→盒式六面〕+ 螺栓 metal-brush-pole 直复用；缺省单档〔格栅合并档降档策略记档〕 |
| asset_guard_booth | architecture | structure | 2.80 | 2.40 | T028.2；**structure family 第二消费者 + ArchitectureShapeProfile 契约草案第二消费点 + 有人值守语义首证**（Spec @1.0：高 = 总高高度链 0.09 底架 + 2.30 内空净高 + 0.16 设备段 + 0.25 檐顶组合〔#7 总高带 2.8–3.3 下限 = 双人档厂家直陈总高直合〕；宽 = 水平展幅 max 口径〔X 2.40 檐顶含出挑 2.0+2×0.20 主导 > Z 1.90〕）；平面 2.0×1.5 双人值守档〔面积 3㎡ ∈ 小型 2–8㎡〕+ 门 0.85×2.0/窗台 0.95/窗带 1.05 齐平锚〔窗顶=门顶——跨组一致性约束〕；31 部件五段合并 5 groups 合批档（裙板 60 + 楣顶 72 + 框架 156 + 玻璃 72 + 底架 12 = 372 tri ≤1500 线）；按组交集消费契约〔Frame 全四字段 + Column 双字段 + 围护四组新增——转正/文件名归并归收口裁定〕；双卡〔default 门卫银白 #c9ced4 / police 警务蓝白 #2b4a75〔下段警察蓝/上段 #e8eaec 白——**板变框玻不变**（D44 #1 建筑件第二例）+ 跨卡几何恒等（D44 #3）〕；谱系直复用三键零新键〔paint-matte-fade 围护板/metal-brush-pole 框架/cast-iron 底架——玻璃半透 plain 材质域内首例透明混合新位不建配方键〕；单槽形态族 size:1〔变体=色卡〕；scaleJitter 0 显式〔净高/门高/窗台人机工程锚身份承重〕；缺省单档〔窗棂/围护合并档降档策略记模块头〕 |
| asset_power_cabinet | architecture | structure | 1.96 | 0.90 | T028.3；**structure family 第三消费者 + ArchitectureShapeProfile 契约草案第三消费点（组交集 + 字段级部分消费首证）+ 金属语言主调首证 + 设备大件域界对照成员**（Spec @1.0 终审 PASS 附 3 项修正：高 = 总高高度链 基座 0.25〔GB 50054-2011 4.2.1 室外 ≥0.2 国标强条 + 主形制带 0.2–0.3；箱变/环网柜 0.6 档为变体端不建〕+ 柜体 1.65 + 檐板 0.06；宽 = 檐板 X 展幅口径〔0.70 + 2×0.10 出挑 = 0.90 主导 > Z 展幅 0.60〕）；户外落地独立柜主形制：柜体 0.70×1.65×0.40〔高宽比 2.36 ∈ [2.0,2.4] Verified；JP 柜 1350 宽横例/箱变大件端为变体轴不建〕+ 整面门扇〔门宽 0.66 = 正面 94.3% / 门高 1.60 = 通高 97%〕+ 百叶散热带〔带底 0.43 + 带高 0.50 = 柜体高 26%–56% 中下段；叶片 0.035×0.022 平放 + 中心距 0.062 → 8 叶 + 暗背板〕+ 警示组合〔宽 0.18 = 门宽 27.3% ∈ 25–30%；GB 2894 黄底黑边三角 + 白文字牌 0.075×0.10〕+ 竖把手 0.32 + 锁芯块 + 混凝土基座出露〔C25 基础相〕；**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**（廊架通行 ↔ 岗亭值守 ↔ 配电柜检修操作面——人机界面归柜前通道 0.8–1.5 + 表位读数高带 1.5–1.8 记档输入非几何件，Spec §6）；契约消费 Body 三轴 + Enclosure 两字段 + Door 全组 + Roofline 两字段 + Louver 三字段 + LouverBand/Signage 两新组〔第三消费者真实消费触发创建——对账记档见 pergolaShapeProfile 头注第三消费者节〕；216 tri 六层合并 6 groups 合批档 ≤1500 线（板面 36 + 深色构件 120 + 五金 24 + 基座 12 + 警示黄 12 + 标识白 12）；双卡〔default 电气灰 #c5c7c4〔RAL 7035 配电箱/高低压开关柜标配色〕/ teal-green 青绿 #2dbea5〔绿色域卡——P3 双问 ↔ 终审亲判同色域取终审值〕——**板变色带/框架/警示件不变**（D44 #1 建筑件第三例）+ 跨卡几何恒等（D44 #3）〕；谱系直复用三键零新键〔paint-matte-fade 板面喷塑 + grain-fine ×2 槽（深色构件/混凝土基座同配方异底材）+ metal-brush-pole 五金；警示黄/牌面白 plain 不注入——安全色纯色读向，028.2 玻璃 plain 同则〕；单槽形态族 size:1〔无形态变体〕；scaleJitter 0 显式〔产品定型谱尺度身份承重，域内 sedan/pergola 同型〕；缺省单档〔百叶阵列合并档降档策略记模块头〕；minY=0 基座贴地 |
| asset_garden_pavilion | architecture | structure | 4.60 | 4.83 | T028.4；**structure family 第四消费者 + ArchitectureShapeProfile 契约草案第四消费点（组交集 + 字段级部分消费）+ 园林建筑标志形制 + 屋顶语言首证**（Spec @1.0 终审 PASS 附 1 项修正：高 = 总高高度链 柱 0→2.40〔= 通行净高，额枋底 = 柱顶〕→ 下枋 2.60 → 上枋 2.84 → 檐檩心 2.93/正身檐口 2.75 → 攒尖顶点 4.32 → 宝顶顶 4.60〔屋顶段占通高 40.2% ∈ #9 35–45% 照片比读带〕；宽 = X = Z = 4.832 角梁端头断面出头主导〔屋面角端展幅 2×2.39 = 4.78 + 端头出头 ≈0.026/侧——老角梁端头出头读向；X = Z 配对称逐位相等〕）；单檐四柱方亭主形制〔面阔 3.0 正方柱网 + 比例三锚：柱高 2.40 = 面阔 ×8/10〔#3〕+ 柱径 0.24 = 柱高 ×1/10〔#4 首例比例锚定档〕+ 出檐 0.60 = 柱高 30%〔#18〕；宝顶 0.28 = 柱高 11.7%〔#17〕+ 坐凳 45×45 廊架同锚〔#19〕；无台基形制 #21〕；**亭下净高 2.40**〔GB 51192 建筑类 ≥2.2 下限 + 设计带 2.4–3.0 下沿——人可入驻游憩开敞柱列 vs 岗亭封闭值守谱位同档不同语义〕；**凹曲攒尖屋面**〔檐口坡 27.0° ∈ #10 25–30° 带 + 五段弦坡角 28.8°→40.9° 严格递增檐缓顶陡——清式举架工程近似〕+ 翼角起翘「冲三翘四」〔翘高 0.30/出翘 0.24〔#12 + P4〕——C¹ 连续凹弧渐变段 0.29〔#15〕+ 角梁对角斜挑承翘〕；契约消费 Frame 全四 + Column 全双 + Beam 全三〔额枋环箍语义位移〕+ Bench 全三 + Roofline eaveOverhang + **PyramidRoof/Finial 两新组 7 字段**〔屋顶曲面语言首例承载组〕，九组不消费〔Louver 不消费 = 实体攒尖屋面 ↔ 通透格栅顶域界定差分判据①〕——对账记档见 pergolaShapeProfile 头注第四消费者节；1436 tri 三段合并 3 groups 合批档 ≤1500 线（瓦面 432 + 木构 896 + 宝顶 108）；单卡〔default 青灰 #667079——**瓦面色卡单卡首例**（D44 #7 琉璃绿黄组合色值 Inferred 不建卡）；**瓦变木不变**（D44 #1 建筑件第四例）+ 跨卡几何恒等（D44 #3）〕；谱系一新增两复用〔**tile-course 新键**〔瓦垄 u 向构造周期条纹 fract(u×26) ≈ 0.18m 垄距——grain-fine/rock-grain/wood-slats 三否决，帧域检验链第五案例；facilityMaterials 23→24〕+ timber-planed 直复用〔028.1 承接——碳化木亭柱梁〕+ 宝顶 grain-fine 直复用〔无釉陶质微颗粒——与配电柜百叶/基座跨资产共享 program〕〕；单槽形态族 size:1〔变体=色卡〕；scaleJitter 0 显式〔攒尖对称/比例三锚形制定型谱身份承重〕；缺省单档〔椽头/额枋阵列/屋面网格合并档降档策略记模块头〕；minY=0 柱脚贴地 |
| asset_seedstack | dev | — | — | — | DEV 资产不进产品浏览，不声明 profile（不投机造数） |

数值纪律：全部为细模档（level 'high'）源几何包围盒实测（T010.2 探针，2026-09-19，逐资产跨槽取证），两位小数舍入；单形态资产 min=max。契约测试以 ε=0.01 容差锁「实测落带」——几何演化导致越带即测试红，逼声明同步。

## 6. GLB 侧映射策略（原 T016 消费预留——T016 已取消，降为策略记档）

> T016 资产管理器已取消（2026-09-24 共识，T022 记档）：本段无已立项实装消费者，保留为 GLB 侧若引入 taxonomy 派生时的策略依据。

GLB 文件资产不声明 taxonomy——由 manifest 目录分类（一级目录 slug）映射派生，manifest.json 与 `scripts/scan-assets.mjs` 现状不动。映射表（目录 slug → taxonomy）：

| GLB 目录 slug | taxonomy |
|---|---|
| plant / building / vehicle / character / device | 同名大类，无 family |
| public-facility / road-facility / fire-safety | `{ category: 'facility', family: <slug> }` |
| 未知目录 | 若实装时裁定：可映射进现有值域则映射（登记 §3 证据），否则走 §7 扩展流程新增大类 |

实现口径建议（§6 若引入时参考，当前无已立项消费者）：映射发生在 bootstrap 灌注 AssetRegistry 前（或 registry 查询侧派生），`ModelAsset` 增可选 taxonomy 字段或查询函数——**不改 GLB 文件与扫描脚本**，保持「目录即分类」的既有事实源。

## 7. 扩展流程（新增大类 / family / 资产归类）

新增一个值的固定动作（漏一步即三门槛或契约测试红）：

1. **依据先行**：值必须有消费者证据（现存资产 / GLB 目录 / 决策或任务记录点名）——写进本文档对应表的证据列。
2. **值域落型**：`src/domain/assets/taxonomy.ts` 元组加值（派生联合自动跟上）。
3. **配对登记**（family）：契约测试 `FAMILY_MAJOR` 加配对（漏加编译红）；本文档 §4 表同步。
4. **映射登表**（资产）：契约测试 `EXPECTED_TAXONOMY` 登记新资产；本文档 §5 表同步。
5. **三门槛全绿**：`npm test` / `npm run check:layers` / `npm run typecheck`。

新资产归类速查：植物按族（阔叶→broadleaf / 针叶→conifer / 灌木→shrub，族未落地不填）；园区设施按细分（道路附属→road-facility / 大众休憩与环卫→public-facility / 消防→fire-safety，拿不准先问「GLB 三目录哪个会收它」）；管线验证资产→dev。

## 8. 禁则（评审即拦）

- **分类不承载行为**：渲染、放置、LOD、Shadow 代码禁止按 taxonomy 值 if-else（D22）——分类只回答「这是什么」，不回答「怎么画/怎么摆」。
- **植物术语不进公共协议**：crownWidth（冠幅）等植物专属语义禁止成为 `AssetCommonMeta` / `AssetDescriptor` 公共字段（D20.6——消防车/建筑/路灯不应被迫回答冠幅）；冠幅语义归家族契约层（`tree/broadleaf` 契约已有 crown* 字段），浏览侧一律换 `widthRange` 通用语。
- **不投机**：大类/family 值、profile 数值，没有消费者证据或实测依据就不落——必填的只有大类，其余全部可缺席。
- **不迁移 category**：现行 UI 分组键与浏览器行为维持现状；category→taxonomy 的归并消费无已立项消费者（T016 已取消），不是资产 meta 的活。
