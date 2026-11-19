/**
 * tests/runtime/procedural/assets/assetTaxonomy.test.ts —— 程序化资产分类契约测试（T010.2，D22）。
 *
 * 覆盖：
 * - 枚举值域约束：全部收割 meta 的 taxonomy.category ∈ ASSET_TAXONOMY_CATEGORIES、
 *   family（如有）∈ ASSET_TAXONOMY_FAMILIES——锁「所有程序化资产 meta 满足新枚举约束」；
 * - 74 资产归类映射整表锁定：新资产不登记映射 = 测试红（配合 taxonomy 必填的编译
 *   约束，双闸——忘声明过不了 typecheck，声明了不登表过不了本测试）；
 * - family ↔ 大类配对约束（broadleaf/conifer/shrub → plant；三个设施细分 → facility）；
 * - proceduralProfile 数值纪律：min ≤ max、正数、有限；实测包围盒落带（细模档、
 *   跨形态槽，ε=0.01 容纳两位小数舍入差）——防几何演化后声明带静默失真；
 * - 跨资产程序键全局唯一（T020 阶段二收容断言）：全部声明 proceduralProfile 的注册
 *   资产 × 全部槽位 × high 档的 customProgramCacheKey（含 customDepthMaterial）逐资产
 *   去重后物种自键系零碰撞——替代原各树 Materials 测试的逐对碰撞 it（继承默认键与
 *   plant:/facility: 共享配方键 = 设计内 program 去重不参与；mid/low 收窄论证见
 *   「实测落带」it 内记档）。
 * 边界：分类为浏览语义，本文件只锁值域与映射，不测行为（D22：渲染/放置禁止按
 *      taxonomy 值 if-else）；与 meta.category（现行 UI 分组键）正交，本文件不断言 category。
 * 隔离：collectProceduralAssetMetas 只含插件文件收割清单（seam 注入不进清单，
 *      routes.test 已锁），本文件不注册任何临时路由 → 收割数恒 = 产品资产数。
 */
import { describe, expect, it } from 'vitest';
import {
  ASSET_TAXONOMY_CATEGORIES,
  ASSET_TAXONOMY_FAMILIES,
  morphSeedOf,
  type AssetTaxonomyCategory,
  type AssetTaxonomyFamily,
} from '../../../../src/domain/assets';
import { collectProceduralAssetMetas, getProceduralBuild } from '../../../../src/runtime/procedural/routes';
import { SPECIES_REGISTRY } from '../../../../src/runtime/procedural/tree/speciesRegistry';
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import * as THREE from 'three';

/** 66 资产归类映射表（整表锁——值域依据与 GLB 侧映射见 docs/procedural-assets/metadata-taxonomy.md；T022 删 v1 四低模植物 flower/shrub/oak/pine 后 23→19；T012.1 雪松 conifer 首例 19→20；T012.2 水杉 conifer 转正例 20→21；T012.3 圆柏 conifer 第三例 21→22〔conifer 计数 2→3，main 线〕；T012.4 白皮松 conifer 第四例 22→23〔conifer 计数 3→4，main 线〕；T025.1 批 A 交通静态六件 20→26、T025.2 批 B 休憩四件 26→30、T025.3 批 C 设备三件 30→33〔设施批，批次线自雪松分叉〕；两线合并 23∪33 = 36；T012.6 龙柏 conifer 第五例 36→37〔conifer 计数 4→5，main 线〕；T013.1 东京樱花 broadleaf 第十四例 37→38〔broadleaf 计数 13→14，main 线〕；T013.2 紫叶李 broadleaf 第十五例 38→39〔broadleaf 计数 14→15，main 线——花木族第二成员·彩叶 identity 首例 + 花卡语言首个复制消费者〕；T013.3 碧桃 broadleaf 第十六例 39→40〔broadleaf 计数 15→16，main 线——花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型第二例〕；T013.4 梅花 broadleaf 第十七例 40→41〔broadleaf 计数 16→17，main 线——花木族第四成员·白系回环第二点 + 单生朵卡腋生列第三式 + zigzag 强表达首例 + 先花后叶满壳型第三例〕；T013.5 海棠花 broadleaf 第十八例 41→42〔broadleaf 计数 17→18，main 线——花木族第五成员·苹果属首例 + 团簇卡方法复制第二消费者 + 花叶同放双卡 cerasifera 型第二例〕；T013.6 西府海棠 broadleaf 第十九例 42→43〔broadleaf 计数 18→19，main 线——花木族第六成员·苹果属第二例〔spectabilis 同构参数面首消费〕+ 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵〕+ 粉系主花色首例〔蕾 carmine→开粉瓣内径向双色〕+ 花叶同放双卡 cerasifera 型第三例 + heightDomain 逐槽体量域机制复制第三例〔窄冠直立族内最矮端 2.5–5m〕〕；表头计数 013.4 轮漏更 41 一并补正；T013.7 紫薇 broadleaf 第二十例 43→44〔broadleaf 计数 19→20，main 线——花木族第七成员·千屈菜科首例〔族内首个非蔷薇科〕+ 夏花轴首例 + 圆锥序卡第四式 + 六瓣皱波首变 + 花叶同放双卡 cerasifera 型第四例〕；T013.8 桂花 broadleaf 第二十一例 44→45〔broadleaf 计数 20→21，main 线——花木族第八成员·§3 原批末位：木犀科首例〔族内第三科〕+ 秋花轴首例 + 常绿花木首例 + 腋生簇布局语言第四式 + 香花身份视觉代理 + 花叶同放双卡 cerasifera 型第五例〕；T014.1 冬青卫矛 shrub 首例 45→46〔shrub 计数 0→1，main 线——T022 预留值首消费者〕；T014.2 海桐 shrub 第二例 46→47〔shrub 计数 1→2，main 线——灌木族第二成员·ShrubShapeProfile 契约转正例 + 灌木族首例观花常绿灌木〕；T014.3 珊瑚树 shrub 第三例 47→48〔shrub 计数 2→3，main 线——灌木族第三成员·契约定稿后首个纯消费成员〔51/51 第三例验证〕+ 荚蒾属首例 + FRPS 点名城市绿篱种（族内唯一）+ 3–6m 大体量宽幅首例 + 对生大叶对列卡同语言第二成员 + 圆锥序卡跨族第二消费者〕；T014.4 南天竹 shrub 第四例 48→49〔shrub 计数 3→4，main 线——灌木族第四成员·定稿后第二纯消费成员〔51/51 第四例验证〕+ 南天竹属首例〔单种属——属即种身份锚〕+ 复叶语言族内首例〔三回羽状 1 卡 = 1 整叶〕+ 观叶首例〔绿→秋冬红季相〕+ 果卡线开线首例〔红果 Showy 经冬不落三判据全过——Non-showy 否定句先例的反转首例〕+ cane 型疏朗丛〔志书级丛生直句——上部叶冠 + 下部裸茎二段剪影〕+ 石景配植/庭院造型消费位〔昆明局政府源〕〕；T014.5 木槿 shrub 第五例 49→50〔shrub 计数 4→5，main 线——灌木族第五成员·定稿后第三纯消费成员〔51/51 第五例验证〕+ 族内观花子域首例〔朵级腋生花卡〕+ 落叶灌木首例〔族内首例落叶〕+ 夏花轴灌木首例〔7–10 月〕+ 菱形 3 裂新叶形 + M14 中大灌木机位档〕；T014.6 月季 shrub 第六例 50→51〔shrub 计数 5→6，main 线——灌木族第六成员·定稿后第四纯消费成员〔51/51 第五轮验证〕+ 族内观花子域第二例〔朵级半重瓣花卡 4–5cm 真比例第二例〕+ 蔷薇科灌木首例〔跨族同科对位〕+ 连续花期轴语义第二式「月月红」+ 奇数羽状复叶族内第二例 + 皮刺不建模〔密度全域无典型档——皮刺线归族门候选〕+ 果不建模第七例 + M8 小中体量机位档回归第五例〕；T014.7 杜鹃 shrub 第七例 51→52〔shrub 计数 6→7，main 线——灌木族第七成员·定稿后第五纯消费成员〔51/51 第六轮验证〕+ 族内观花子域第三例〔惯例首个纯消费验证〕+ 杜鹃花科首例〔第七科〕+ 春花轴首例〔花期轴三式收齐〕+ 漏斗花冠构型族内首例 + M8 小丛档回归第六例；表头计数 T014.7 轮漏更 52 一并补正〕；T014.8 山茶 shrub 第八例 52→53〔shrub 计数 7→8，main 线——灌木族第八成员·定稿后第六纯消费成员〔51/51 第七轮验证——契约纯消费第六例达成零 D31.2〕+ 族内观花子域第四例〔卡序惯例纯消费第二例〕+ 山茶科灌木首例〔第八科〕+ 冬春花轴首例〔花期轴第四式〕+ 常绿朵级大花首例·族内最大花档〔6–10cm 真比例上端〕+ 贴枝近无梗挂点第三式 + 单瓣 6(±1) 瓣定档 + M14 中大档第二例观花〕；T014.9 紫荆 shrub 第九例 53→54〔shrub 计数 8→9，main 线——灌木族第九成员·定稿后第七纯消费成员〔51/51 第八轮验证〕+ 族内观花子域第五例〔卡序惯例纯消费第三例〕+ 豆科灌木首例〔第九科〕+ 早春花轴首例〔花期轴第五式〕+ **干生花挂点首例〔挂点第五式〕** + 先花后叶时序首例〔减载型双卡〕+ 心形全缘近圆叶轮廓〔族内叶轮廓新语言〕+ 族内最小花档 + M14 中大档第三例观花〕；T014.10 栀子 shrub 第十例 54→55〔shrub 计数 9→10，main 线——灌木族第十成员·定稿后第八纯消费成员〔51/51 第九轮验证〕+ 族内观花子域第六例〔卡序惯例第六例〕+ 茜草科灌木首例〔第十科〕+ 观花子域白花首例 + 初夏花轴首例〔花期轴第六式〕+ 观花侧白→乳黄转色首例 + 枝顶单生挂点首例〔挂点第六式〕+ 高脚碟 6 裂旋转花型新语言 + M8 小档观花第三例〕）；T015.1 鸢尾 herb 首例 +1〔taxonomy herb 值域首消费者——地被/草本族首成员·叶扇丛+花葶草本株型首证〕；T015.2 萱草 herb 第二例 +1〔草本族第二成员——herb 计数 1→2·族内观花子域首例〔萱草族喇叭状朵级花卡 + 花葶高出叶丛上位着花〕+ 阿福花科草本首例 + 橙黄花色轴新语言位；物种行自单源表派生零手维——仅计数注释回填〕；T015.3 麦冬 herb 第三例 +1〔草本族第三成员——herb 计数 2→3·轻轨首例消费者 D46：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域/裸葶/纯总状三谱位 + 体量最小端〕+ 观果资产花不建模 + herb 族果卡线首例〔钴蓝果点统计卡——观花→观果反转首例〕+ 真钴蓝冠色行首键；物种行自单源表派生零手维——仅计数注释回填〕；T015.4 玉簪 herb 第四例 +1〔草本族第四成员——herb 计数 3→4·轻轨常轨第二例（D46）：宽卵心形叶形谱第四端 + 高出型葶高域第二数据点 + 茎生叶回归 + 纯总状第二例 + **白花夜开盛花 herb 首例**〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例〕；物种行自单源表派生零手维——仅计数注释回填〕；T015.5 葱兰 herb 第五例 +1〔草本族第五成员·轻轨常轨第三例：细线叶 terete 第二数据点 + 单葶单花着生谱新端 + 白花第二例——仅计数注释回填〕；T015.6 八宝 herb 第六例 +1〔草本族第六成员·轻轨常轨第四例：茎生体构型族内首例 + 景天科项目新科 + 冷粉花色轴族内首例第六位——仅计数注释回填〕；T015.7 芒草 herb 第七例 +1〔草本族第七成员·轻轨常轨第五例（D46）：禾本科 Poaceae 项目新科第七位〔芒属首例〕+ **穗轴形态语言族内首例**〔序级真比例穗面卡——花型第十六式「圆锥穗系羽穗卡」+ 穗双色 posHash 门〕+ **禾草双层株型族内首次显式**〔fan 密丛 96 卡叶丛层 + 秆穗高出层〕+ 体量族内最大端新高〔1.2-1.8m〕+ 银白穗色轴族内首例第七位 + M8 机位档谱系第二点 + **scapeClosesAtAlt true 标准型回归**〔hyl 例外行后〕——物种行自单源表派生零手维，仅计数注释回填（表头计数 60 为 T015.4 轮值，T015.5–T015.7 三轮漏更 61/62/63 一并补正为 64）〕；T015.8 金鸡菊 herb 第八例 +1〔草本族第八成员——herb 计数 7→8·轻轨常轨第六例（D46）：菊科 Asteraceae 项目新科第八位〔金鸡菊属首例〕+ **头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」〕+ **细葶多头高出株型**〔fan 30 卡叶丛层 + 10 细葶单头高出层〕+ **黄花色轴 herb 首例第八位**——物种行自单源表派生零手维，仅计数注释回填（64→65）〕；T015.9 波斯菊 herb 第九例 +1〔草本族第九成员——herb 计数 8→9·轻轨常轨第七例（D46）·秋英属首例〔**菊科同科第二成员**——coreopsis 开科后第二位，科清单零新增；种界判据链防「波斯菊/格桑花」混称域混入〕+ **头状双域卡第十七式第二消费者**〔三调 population / 端部平截钝齿 / 盘心黄亮三差分〕+ **茎生体第二成员**〔fanCount 0 零值谱位第二例 + scapeClosesAtAlt false 例外行第二例——双层管语义：主茎骨架管 160 恒 ∥ 分枝生殖管随花序层关〕+ 多茎分枝株型〔分枝管第二消费〕+ **二回羽裂梳齿透空叶族内裂叶首例** + **粉白 population 色轴第九位** + 一年生冬枯宿存轴第九点新谱位——物种行自单源表派生零手维，仅计数注释回填（65→66）〕；T026.1 轿车 automobile 首例 66→67〔车辆域首例——vehicle 大类 family 首行，与车身契约层 vehicle/vehicleShapeProfile 草案同界〕；T026.2 行人/工作人员 people 首例 67→70〔人物域首例组——character 大类 family 首行（standing/walking/worker 三入口），与人物契约层 people/peopleShapeProfile 草案同界〕；T026.3 车辆批二三件 automobile 第二批 70→73〔SUV/接驳车/货车——车身契约 VehicleShapeProfile 四消费者转正（27 字段全【家族共性】零结构改动，T026.3 Step 1）+ size:1 卡链第五/六/七消费者〕；T026.4 自行车 bicycle 首例 73→74〔契约定稿后首个纯消费新成员——bicycle family 首例值（非机动车聚簇，与 automobile 不同界：零契约层不消费 vehicleShapeProfile）+ size:1 卡链第八消费者〔D50〕+ bike_rack 尺寸兼容联动〕；T030.1 毛竹 bamboo 首例 88→89〔**竹族首成员——plant 大类 bamboo family 首例值·竹形态轴首证**（独秆分节 + 丛单元组装场 + 披针簇生卡五轴首证；BambooShapeProfile 契约草案首例消费者 D37.2 + **独立 canopy 通道首例**——buildMosoCanopyGeometry 非代理簇场）——物种行自单源表派生零手维，仅计数注释回填（FAMILY_MAJOR 最小配对行 Step 3a 入口面已加）〕；T030.2 紫竹 bamboo 第二例 89→90〔**竹族第二成员——观秆色卡谱系首位承证**（紫黑秆 S1–S4 四点谱 ageT 分段插值——观秆身份承重）+ 散生密集端第二例（11 秆密集小丛——散布半径/间距 config 密集端非丛生式辨析位 6）+ **independentCanopy 通道第二例**（buildNigraCanopyGeometry 秆线管 + 整丛叶幕壳 396 恒值——registry nigra 行字段 Step 3c 接线）+ 观秆双卡 default 常态混龄 ∥ mature 成熟紫黑（ageT 分布重映射色层路由零几何差分——观秆变体建卡 D44 #7 证据成立档）+ BambooShapeProfile 契约转正定稿第二真实消费者（D37.2 Step 2 转正）——物种行自单源表派生零手维，仅计数注释回填〕；T030.3 孝顺竹 bamboo 第三例 90→91〔**竹族第三成员——丛生式首证 + 竹篱消费场景承证位**（合轴丛生基部抱团密丛 11 秆 clumpRadius 0.45 + 伞形外倾扇开 + 满秆枝叶簕竹属多枝簇生 3 枝/节 + 线形密簇卡 5–9 叶——vs 散生两例第一骨架差异轴）+ **independentCanopy 通道第三例 + 丛剪影合并首例**（buildMultiplexCanopyGeometry 外缘 8 代表管 256 + 伞形整丛叶幕壳 72 = 328 恒值——registry multiplex 行字段 Step 3c 接线）+ 观秆品种双卡 default 绿秆常态 ∥ alphonse 花秆 Alphonse-Karr（跨基因型品种卡谱位三立——三卡谱位记档 powder 幼相 ∥ mature 成熟相 ∥ alphonse 品种相；色层路由零几何差分 D44 #7 证据成立档）+ BambooShapeProfile 契约转正定稿后首个纯消费者（D37.2 第三例——32 字段零触碰）+ Baseline 常驻生成器首产回填（scripts/bamboo-baseline.mjs 位 7/8）——物种行自单源表派生零手维，仅计数注释回填〕；T030.4 早园竹 bamboo 第四例 91→92〔**竹族第四成员——散生式第三例中位谱位承证 + 竹径/园区背景消费语境承证位**（中密散生丛 11 秆 clumpRadius 1.1 ≈2.9 株/m² 散生谱系中位——「密集 ≠ 丛生」辨析链第三例 + 刚竹属二分枝枝盘族锚回归 + 披针大叶簇卡 2–3 叶/卡·族内最大叶 7–16 × 1–2cm + 观秆幼相双卡 default 混龄三调 ∥ powder 白粉特化〔幼相双特征组合族内唯一——四卡谱位 powder 幼相特化第二例〕）+ **independentCanopy 通道第四例·逐秆秆线管主位（nigra 同构）**（buildPropinquaCanopyGeometry 秆线管 352 + 整丛叶幕壳 44 = 396 恒值——registry propinqua 行字段 Step 3c 接线）+ BambooShapeProfile 转正定稿后纯消费第二例（D37.2 第四例）+ 基线生成器回填第二例消费 propinqua 行〔位 7〕——物种行自单源表派生零手维，仅计数注释回填〕；T030.5 佛肚竹 bamboo 第五例 92→93〔**竹族第五成员——丛生式第二例 + 畸形节间秆几何差分主位（族内首例畸形节间语言：瓶状膨大半径剖面 3a 派生零契约扩 + 两段式节间曲线下段膨大 ↔ 上段正常续接）+ 点缀特写/盆景消费语境承证位**（抱团小丛 7 秆 clumpRadius 0.35 multiplex 抱团端同档 + **族内首例单卡成员**——第二卡不建〔两态差几何级被 F5 结构性排除 + 色层证据均不成立〕）+ **independentCanopy 通道第五例·丛剪影合并第二例 multiplex 同构**（buildVentricosaCanopyGeometry 代表管 224 + 伞形叶幕壳 72 = 296 恒值——registry ventricosa 行字段 Step 3c 接线）+ BambooShapeProfile 转正定稿后纯消费第三例（D37.2 第五例）+ 基线生成器回填第三例消费 ventricosa 行〔位 9〕——物种行自单源表派生零手维，仅计数注释回填〕；T030.6 菲白竹 bamboo 第六例 93→94〔**竹族第六成员——地被竹域界首证（草本尺度档体量域族内唯一常态 dm 级 + T015 草本域互引导航记档不重复立项）+ 观叶条纹差分主位（族内首例叶面材质差分身份位——白条纹 = 3b 叶材质面色差读向几何级零差分）+ 复轴混生式位族内首例（三式集齐：单轴散生三例 ↔ 合轴丛生二例 ↔ 复轴混生首例）+ 地被片植/林下覆盖/镶边消费语境承证位**（密集圆丘小丛 11 秆 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端 + 退化单枝 branchesPerNode 1 族内第三种计数型 + 每小枝 4–7 叶族内叶数最多位 + 观叶双卡 default 常态白纹地被 ∥ striped 条纹强化〔**龄相特化第四型记档候选**——对位 powder 型同型第三例；条纹黄端为谱内变体键非独立卡〕零几何差分 D44 #3）+ **independentCanopy 通道第六例·丛剪影合并第三例 multiplex 同值同构**（buildFortuneiCanopyGeometry 外缘 8 代表管 256 + 圆丘整丛叶幕壳 72 = 328 恒值——registry fortunei 行字段 Step 3c 接线）+ BambooShapeProfile 转正定稿后纯消费第四例（D37.2 第六例——32 字段零触碰）+ 基线生成器回填第四例消费 fortunei 行〔位 9〕——物种行自单源表派生零手维，仅计数注释回填〕 */
const EXPECTED_TAXONOMY: Record<string, { category: AssetTaxonomyCategory; family?: AssetTaxonomyFamily }> = {
  // 乔木/灌木物种行：自单源物种表派生（T032 阶段三——行内身份注释随行迁至 speciesRegistry；
  // 锁面 = 注册表 family ↔ *.asset.ts meta.taxonomy 双向独立成面对账，判别力不减）
  ...Object.fromEntries(
    Object.values(SPECIES_REGISTRY).map((row) => [row.assetId, { category: 'plant' as const, family: row.family }]),
  ),
  // 设施 / DEV 资产手维行（非物种——设施新增仍在此登表；category 'facility'/'dev' 与 family 值域锁不変）
  asset_signpost: { category: 'facility', family: 'road-facility' },
  asset_trashbin: { category: 'facility', family: 'public-facility' },
  asset_streetlamp: { category: 'facility', family: 'road-facility' },
  asset_parkbench: { category: 'facility', family: 'public-facility' },
  asset_hydrant: { category: 'facility', family: 'fire-safety' },
  asset_bollard: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：防撞柱——沪官方 φ114/RAL 7040 锚
  asset_pedestrian_barrier: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：人行护栏段——横杆式（GB 50688 1.10m 锚）
  asset_road_barrier: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：道路隔离栏（京式密竖杆，GA/T 1567 1.1m/3m 段锚）
  asset_wheelstop: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：停车挡车器（橡胶梯形，550×150×100 聚簇）
  asset_trafficcone: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：交通锥（GB/T 24720 锚；首个设施色卡资产——红/黄双卡）
  asset_speedbump: { category: 'facility', family: 'road-facility' }, // T025.1 批 A：减速带（黄黑段式，350×40-50 聚簇）
  asset_planter: { category: 'facility', family: 'public-facility' }, // T025.2 批 B：花箱（矩形主形态，隔离高 80cm 锚）
  asset_leisure_table: { category: 'facility', family: 'public-facility' }, // T025.2 批 B：休闲桌（桌+凳组合位单体，桌高 720mm 锚）
  asset_parasol: { category: 'facility', family: 'public-facility' }, // T025.2 批 B：遮阳伞（中柱立伞；设施色卡资产——default 米白 + 墨绿/酒红双副卡）
  asset_bike_rack: { category: 'facility', family: 'public-facility' }, // T025.2 批 B：自行车架（卡位式段 1.2m 锚；停放姿态记 T026 联动）
  asset_cctv_camera: { category: 'facility' }, // T025.3 批 C：监控摄像头——设备域无诚实 family 归属，缺席合法（任务书裁定 2；GLB device 目录「同名大类无 family」§6 同粒度；设备 family 值归 T028 聚簇扩展）
  asset_ev_charger: { category: 'facility' }, // T025.3 批 C：交流充电桩——family 缺席（同 cctv_camera 裁定 2）；一体柜 340×151×1400 承重锚
  asset_manhole: { category: 'facility', family: 'road-facility' }, // T025.3 批 C：井盖——路面附属语义（候选文档 §2.A 原文 road-facility；§7「GLB 三目录哪个会收它」）
  asset_sedan: { category: 'vehicle', family: 'automobile' }, // T026.1 车辆域首例——轿车（机动车聚簇；与车身契约层 vehicle/vehicleShapeProfile 同界 + size:1 色卡链首证〔同车多色〕）
  asset_people_standing: { category: 'character', family: 'people' }, // T026.2 人物域首例组——便装行人·站立（男 P50 锚；people family 首例值 + 人物契约层 people/peopleShapeProfile 草案同界 + 便装 size:1 服装卡）
  asset_people_walking: { category: 'character', family: 'people' }, // T026.2 人物域首例组——便装行人·行走帧（女 P50 锚——女/男比 0.936 入口间覆盖；姿态/身份 = 多资产 id 双轴首证）
  asset_people_worker: { category: 'character', family: 'people' }, // T026.2 人物域首例组——工作人员（制服四卡 + 反光条身份件；几何 = standing 同构 + 环带增量）
  asset_suv: { category: 'vehicle', family: 'automobile' }, // T026.3 车辆批二——SUV（契约转正批第二消费者；中型 SUV 承重带 + 行李架/黑色包边身份辅锚）
  asset_shuttle: { category: 'vehicle', family: 'automobile' }, // T026.3 车辆批二——接驳车（单样本不另立 bus family——任务书待裁决位 2；单厢构型首证 + 窄体小轮独立特征位）
  asset_truck: { category: 'vehicle', family: 'automobile' }, // T026.3 车辆批二——厢式货车（两段剪影首证；悬置公告锚直用——契约四消费者转正收口）
  asset_bicycle: { category: 'vehicle', family: 'bicycle' }, // T026.4 契约定稿后首个纯消费新成员——自行车（**bicycle family 首例值**：非机动车聚簇，与 automobile 不同界〔零契约层——不消费 vehicleShapeProfile〕；与设施件 asset_bike_rack 跨 kind 并存；size:1 卡链第八消费者〔D50〕+ bike_rack 尺寸兼容联动承重）
  asset_garden_rock: { category: 'nature', family: 'natural-prop' }, // T027.1 自然小物首例——景观石（**nature 大类首个真实消费者**〔值域 8 值之一预留 D21 点名，零 enum 扩展〕+ **natural-prop family 首例值**：T027 六成员规划〔景观石/树桩/岩石组/枯倒木/汀步石/假山叠石〕同域聚簇——树桩枯倒木非石类，family 名取域语义；size:6 多槽形态谱〔simple-asset 域首个非 DEV 多槽消费者〕+ 三卡石色链 + 首个埋深语义资产〔minY<0「山有脉石有根」——实测落带 minY 断言升级见该 it〕）
  asset_tree_stump: { category: 'nature', family: 'natural-prop' }, // T027.2 自然小物第二例——树桩（natural-prop family 第二消费者〔零契约层零扩〕：木本衍生残体——皮语言引用 broadleaf camphor 第 3 语言非复制 + 断面年轮恒色共享键 stump-face；size:6 多槽〔坐凳桩/大径宽桩/矮桩留蔸/中桩遗留/高桩撕裂断/萌蘖桩——体量域 Spec §2 锚 + 萌蘖 P4 语素〕+ 径裂真几何 V 槽 ≤1/3 柱径锚 + 埋深沿 027.1 双域断言 + 双卡皮相〔default 新鲜/decayed 腐朽——断面恒色不入卡〕）
  asset_field_rock: { category: 'nature', family: 'natural-prop' }, // T027.3 自然小物第三例——野石/砾石（natural-prop family 第三消费者〔零契约层零扩〕：**散布消费主力**——自然散布语义与置石观赏语义域界正交〔无观赏面/无三不等/姿态随机——族门横向差异预埋〕；size:6 槽谱〔粒径两段离散：漂石端 0.3–1.2 + 卵石端 0.02–0.2——不复用置石带独立锚定；砾石端 ≤6cm 归表面配方线记档〕× 磨圆四级谱〔棱角/次棱/次圆/圆——沉积学锚 + 参数域钳制护栏〕；埋深语义第三例〔自然嵌土比值带 1/6–1/3——较置石 ≥10cm 绝对强条改比值带语义〕+ **单值材质零分组形态**〔散布主力 1 draw call 合批档〕+ 三卡〔default 灰青/ochre 黄褐——rock-grain 风化粗面 ∥ pebble-smooth 河磨光滑面按谱位分基面 + moss 苔面 pebble-moss 野外语境上部覆位〕）
  asset_deadwood: { category: 'nature', family: 'natural-prop' }, // T027.4 自然小物第四例——枯倒木（natural-prop family 第四消费者〔零契约层零扩〕：木本衍生残体躺卧轴——与树桩姿态轴正交域界〔DB44 45° 倾斜界权威断言：竖桩 ≤45° 高 <1m ↔ 倒木 >45° 长 ≥1m——族门横向预埋〕；size:6 槽谱〔形态类四型 × 径级 × 长径比：折倒/风倒带根盘/纵裂两半/伐倒截段 ×2/腐朽碎段——长木类 L/D 6.5–11 与短段类 2–3 参数域互不相交护栏〕+ **第四种 minY 语义「长轴接触」**〔minY 沿全长 ≈0 + 微陷 5–15cm——置石座埋/野石球嵌/树桩根盘接地三先例之后〕+ 双卡皮相〔default 新鲜 Ⅰ–Ⅱ stump-bark 直复用 / decayed 腐朽 Ⅲ–Ⅴ **deadwood-bark-decayed 新键**——苔覆 u 域重力梯度带=覆位语境链第三数据点；断面 stump-face 两卡共享恒色〕+ 散布消费候选〔有机散布件——与野石同轴互补〕）
  asset_stepping_stone: { category: 'nature', family: 'natural-prop' }, // T027.5 自然小物第五例——汀步石（natural-prop family 第五消费者〔零契约层零扩〕：**园路铺装功能轴**——功能踏面 vs 置石观赏面 vs 野石随机散布三轴域界〔族门横向预埋——体量带与点石带重叠但第一尺寸轴不同：汀步以进深〔行走方向〕/置石以高〕；人机工程锚全 Verified〔中心距 45–70 常用 55–65 五源聚簇 + 净缝 10–30 + 踏面进深 30–50 + 厚 5–8 + 厚:进深 1:5–1:8〕；size:6 槽谱〔形态谱双形制：自然劈裂·水汀步大石/自然劈裂·土面步石/自然劈裂·长板大块端/规则方板/规则长条板/规则圆墩 Φ500——形制护栏 毛边↔切边参数域钳制互不相交〕+ **第五种 minY 语义「功能踏面」**〔maxY=踏面出露高〔水 6–10/土 2–6〕+ minY=−(厚−出露) 座置埋入——五接触候选唯一水平度强条；MIN_Y_RATIO_OVERRIDES 逐资产例外首例〕+ **027.1「共骨架」预判复核否决记档**〔非契约层成立 ∥ 共享几何工具函数不成立——汀步 2D 轮廓挤出+fan 径向场 vs 景观石 3D 径向噪声团块，真共享层=rock-grain 材质语言已在 facilityMaterials〕+ 三卡〔default/ochre stepping-grain 新键〔rock-grain 直复用否决——极坐标顶面帧放射纹读向矛盾〕∥ moss stepping-moss 新键〔**苔覆位第四数据点踩踏排除带**——踏面中央排除+边缘富集+侧面水线带〕〕+ 散布消费最强候选〔成链步距节奏 T003 联动记档〕）
  asset_rockery: { category: 'nature', family: 'natural-prop' }, // T027.6 自然小物第六例——假山叠石（natural-prop family 第六消费者〔零契约层零扩〕：**组景构筑轴——多石复合结构语言域内首例**〔官方定义级域界：假山=构筑物 vs 置石=造景手法〔浙江规程术语 2.0.18/2.0.19〕——结构/体量/语义三轴族门预埋；027.1 石组裁定分立复核：石组=散置成组成立 ∥ 假山=叠合为一座不可拆〕；真几何分块叠合 size:6〔峰型构图 独峰/主宾三峰/群峰环抱 × 体量档 庭院 2–5m 主消费带+小品端 × 收顶 峰/峦/平 × 起脚 点/连/块面——**分层叠压 3–4 层 + 错缝不贯通 zig-zag + 缝宽 1–6cm 横竖斜三向 + 靠压真贯叠压 [0.16,0.28] + 悬挑受限 + 块数谱 5–11「宜整不宜碎」+ 块度级配拉底最大**〕+ **第六种 minY 语义「整体拉底」**〔连续埋置基底 H 分数 [0.053,0.087] ≈ 0.2–0.3m 带比例化 + 拉底露出比 [0.38,0.52]「大部分埋下小部分露出」——六例唯一**多石共享连续埋置基底**；maxY=主峰收顶石「合凑收压」〕+ 主宾构图强条〔主/次 ≥1.47 + 次峰高比 [0.52,0.68] + 主峰心距 [0.30,0.48]R 忌居中〕+ 黄石单谱位〔主代理裁定：湖石孔洞通透身份级维持 027.1 太湖石条件位〕+ 三卡〔default 土黄/weathered 灰褐 rockery-grain 新键〔**rock-grain 直复用否决**——u=缝场语义帧上 vnoise(u×34,v×2.4) 读作等缝距轮廓环，帧域第三次检验：柱面帧成立→极坐标帧失真→语义距离场帧失真〕∥ moss rockery-moss 新键〔**苔覆位第五数据点石缝富集带**——主导因子第五异「结构缝隙」〕〕+ 手放置主景件〔rotationJitter 0 零 yaw 契约〕）
  asset_seedstack: { category: 'dev' }, // DEV 管线验证资产：无族可归，不填 family / proceduralProfile
  asset_pergola: { category: 'architecture', family: 'structure' }, // T028.1 建筑件域首例——廊架（**architecture 大类首消费者 + structure family 首例值**〔园林构筑物聚簇——廊架/亭/连廊等 T028 成员；family 取域实质语义「构筑物」非大类名重复，vehicle/people 同型〕：**构件组合结构语言首证**——柱/梁/±檩层/格栅参数化阵列 + 净高/柱距/架深/格栅间距四域关系约束〔ArchitectureShapeProfile 契约草案 23 字段全【家族共性候选】——D37 六步第 3 步，岗亭/亭/连廊为转正候选〕；与 T025 facility 域界三线定档〔体量档人可通行净高 2.5 ≥ 2.2 + 多构件组合关系约束 vs 单体段式 + 家族契约层——判据回写记档 facility-device-candidates.md〕；人机工程尺度锚消费〔通行净高 2.2 下限/2.3–2.8 常用带——天津导则 A.5.3 官方锚 + 人可通行横照验证位〕；Spec @1.0 终审 PASS）
  asset_guard_booth: { category: 'architecture', family: 'structure' }, // T028.2 建筑件域第二例——岗亭（**structure family 第二消费者〔零值域扩——taxonomy=廊架同值：岗亭=全围护箱式构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第二消费点**〔按组交集消费：Frame 全四字段 + Column 双字段 + 围护四组新增〔Enclosure/Glazing/Door/Roofline——第二消费者真实消费触发创建〕；廊架特有四组〔檩/格栅/坐凳/连接件〕不消费——转正/撤标与文件名归并归收口裁定，任务书待裁决位 1〕；**有人值守语义首证**〔门 0.85×2.0 可入 + 内空净高 2.30 ≥ 2.1 站姿下限——窗带-视域对位：坐姿眼高 0.74–0.79 仰视/站姿眼高带 1.454–1.568 整带落窗洞带；不作室内建模，玻璃半透低配「空亭暗腔」读向〕；平面 2.0×1.5 双人值守档 + 总高 2.80 高度链〔底架 0.09 + 净高 2.30 + 设备段 0.16 + 檐顶 0.25；窗顶=门顶齐平锚〕；31 部件五段合并 5 groups 合批档 372 tri ≤1500 线；双卡〔default 门卫银白 #c9ced4 / police 警务蓝白 #2b4a75——**板变框玻不变**（D44 #1 建筑件第二例）〕；谱系直复用三键零新键〔paint-matte-fade/metal-brush-pole/cast-iron + 玻璃半透 plain 域内首例〕；scaleJitter 0 显式〔净高/门高/窗台人机工程锚身份承重，028.1 同型〕；Spec @1.0）
  asset_power_cabinet: { category: 'architecture', family: 'structure' }, // T028.3 建筑件域第三例——配电柜·户外景观型（**structure family 第三消费者〔零值域扩——taxonomy=廊架/岗亭同值：落地设备壳体 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第三消费点**〔**组交集 + 字段级部分消费首证**：Body 三轴 + Enclosure 两字段〔baseHeight/panelThickness〕+ Door 全组 + Roofline 两字段〔eaveOverhang/capHeight〕+ Louver 三字段 + **LouverBand/Signage 两新组**〔第三消费者真实消费触发创建〕；Frame/Column/Beam/Purlin/Bench/Fastener/Glazing 七组不消费——**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**〔廊架通行净高 ↔ 岗亭值守内空 ↔ 配电柜检修操作面三谱位——人机界面归柜前通道 0.8–1.5 + 表位读数高带 1.5–1.8 记档输入非几何件〕〕；**金属语言主调首证**〔域内首例全金属基调面——廊架木主调/岗亭金属框架+玻璃围护之后的金属谱系承重面〕；**设备大件域界对照成员**〔与 T025 批 C 设备小件 cctv/ev_charger/manhole 同场对照——三线判据核对落档不重裁〕；户外落地独立柜主形制：总高 1.96 高度链〔基座 0.25〔GB 50054 室外 ≥0.2 强条〕+ 柜体 1.65 + 檐板 0.06〕+ 柜体 0.70×1.65×0.40〔高宽比 2.36 ∈ [2.0,2.4]〕+ 整面门扇〔宽 94.3%/高 97% 通高〕+ 百叶散热带 8 叶 + 警示组合〔GB 2894 黄底黑边+白文字牌〕+ 竖把手锁芯；216 tri 六层合并 6 groups 合批档 ≤1500 线；双卡〔default 电气灰 #c5c7c4〔RAL 7035〕/ teal-green 青绿 #2dbea5——**板变色带/框架/警示件不变**（D44 #1 建筑件第三例）〕；谱系直复用三键零新键〔paint-matte-fade 板面喷塑 + grain-fine ×2 槽 + metal-brush-pole 五金——警示黄/牌面白 plain 不注入〕；scaleJitter 0 显式〔产品定型谱身份承重，域内 sedan/pergola 同型〕；缺省单档〔百叶合并档降档策略记模块头〕；Spec @1.0）
  asset_garden_pavilion: { category: 'architecture', family: 'structure' }, // T028.4 建筑件域第四例——亭·四角攒尖（**structure family 第四消费者〔零值域扩——taxonomy=廊架/岗亭/配电柜同值：园林游憩构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第四消费点**〔组交集 + 字段级部分消费：Frame 全四〔bays=1 点式单跨正方柱网 + **clearHeight 语义回归通行位**——四例谱位链 廊架通行↔岗亭值守↔配电柜不消费↔亭通行入驻 第四数据点〕+ Column 全双〔**首例比例锚定档消费**：柱径 = 柱高 ×1/10 传统形制比例锚——截面由比例锚而非规格谱独立定档〕+ Beam 全三〔额枋环箍语义位移 + beamCantilever=0 环箍连续零值消费〕+ Bench 全三〔坐凳楣子——廊架同组第二消费者，坐憩联动件跨成员复用首证〕+ Roofline 字段级 eaveOverhang + **PyramidRoof/Finial 两新组 7 字段**〔第四消费者真实消费触发创建——**屋顶曲面语言首例承载组**〕；不消费九组〔Purlin/Louver/Fastener/Enclosure/Glazing/Door/Body/LouverBand/Signage——**Louver 不消费 = 实体攒尖屋面 ↔ 通透格栅顶域内正交谱位 = 域界定差分判据①的结构承证**〕〕+ **园林建筑标志形制 + 屋顶语言首证**〔域内首例曲面屋顶——此前三消费者皆直构件平顶/格栅顶语言：凹曲攒尖屋面〔檐口坡 27.0° ∈ 25–30° 带 + 五段弦坡角 28.8°→40.9° 严格递增檐缓顶陡——清式举架工程近似〕+ 翼角起翘「冲三翘四」〔翘高 0.30/出翘 0.24 + C¹ 连续凹弧渐变段 0.29〕+ 四垂脊汇于宝顶〔方座+收分锥+顶珠〕——错曲线即错身份〕+ **人可入驻游憩语义**〔亭下净高 2.40 ∈ GB 51192 建筑类 ≥2.2 下限 + 设计带 2.4–3.0 下沿——开敞柱列四面临空 vs 岗亭封闭值守谱位同档不同语义〕+ 单檐四柱方亭主形制〔面阔 3.0 正方柱网 + 柱高 2.40 = 面阔 ×8/10 + 柱径 0.24 = 柱高 ×1/10 比例三锚 + 出檐 0.60 = 柱高 30% + 宝顶 0.28 = 柱高 11.7% + 总高 4.60〔屋顶段占通高 40.2% ∈ 35–45% 照片比读带〕；无台基形制 #21〕；1436 tri 三段合并 3 groups 合批档 ≤1500 线〔瓦面 432 + 木构 896 + 宝顶 108〕；单卡〔default 青灰 #667079——**瓦面色卡单卡首例**（D44 #7：琉璃绿黄组合/树脂墨黑/绿灰 Inferred/快筛不建卡）；**瓦变木不变**（D44 #1 建筑件第四例）+ 跨卡几何恒等（D44 #3）〕；谱系一新增两复用〔瓦面 **tile-course 新键**〔瓦垄 u 向构造周期条纹——grain-fine 零方向槽/rock-grain 噪声破碎/wood-slats 年轮环带三否决，帧域检验链第五案例；facilityMaterials 23→24〕+ 木构 timber-planed 直复用〔028.1 廊架键承接〕+ 宝顶 grain-fine 直复用〔无釉陶质微颗粒——与配电柜百叶/基座共享 program〕〕；scaleJitter 0 显式〔攒尖对称/比例三锚形制定型谱身份承重，域内同型〕；缺省单档〔椽头/额枋阵列/屋面网格合并档降档策略记模块头〕；minY=0 柱脚贴地；Spec @1.0 终审 PASS 附 1 项修正）
  asset_pergola_corridor: { category: 'architecture', family: 'structure' }, // T028.5 建筑件域第五例——花架连廊·直线多开间连续长廊（**structure family 第五消费者〔零值域扩——taxonomy=廊架/岗亭/配电柜/亭同值：园林构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第五消费点——合并形整体消费首证**〔首例廊架之后第二个全形消费者：七组 22 字段全消费〔Frame 全四〔bays=4 多开间连续谱位首证——≥3 开间 = 连廊 vs 廊架双开间工程分界语义；clearHeight 通行位五例谱位链第五数据点：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行〕/Column 全双〔150×150 规格谱带上沿与廊架同档跨成员同源〕/Beam 全三〔梁位谱位差 = 廊架沿长轴通长主梁 ↔ 连廊每柱线横梁跨廊宽——轴向 90° 语义位移记档〕/Purlin 全四〔**条件消费位首例真分支**：hasPurlinLayer=true——廊架为开关 false 消费，purlinSpacing/Width/Height 三条件位此前零真实消费本例补齐；檩层语义位移 = 均布次梁阵列 ↔ 纵向连系梁沿廊贯通三道〕/Louver 全四/Bench 全三〔Bench 组第三消费者——坐憩联动件跨成员复用第二证〕/Fastener 全双〕+ **零新增组/字段**——连廊特有读向〔多开间延展/纵向连系梁/连续坐憩带/长向连续通行〕全由既有组语义位移承载，组库维持十六组 50 字段〔第三/四/五消费者连续三例零新增——候选组集合收敛〕；转正评估留痕四点见契约头注第五消费者节〕；**廊架构件语言直线复用最强同构消费者**〔同语言不同形制：柱 150×150/主梁 70×195/格栅 50×100 截面谱同带同源复用；形制分界 = 4 开间 10 柱总长 16.15 vs 廊架双开间 6 柱 6.50——开间数与总长比像素级可读差分判据〕+ **长向连续通行语义**〔通行净高 3.2 ∈ #6 大尺度长廊档 3.0–3.5 Verified 三载体带内中位——连廊跨数多长向连续现实谱位偏大尺度档；净通行带 2.4−0.15−2×0.40=1.45 ∈ 廊道净宽 1.2–1.5 双坐憩带读向跨组一致闭合〕；尺寸定档：廊宽 2.4〔#1 2.4–3.0 下沿 + 300 模数——走廊式窄而长极位〕/柱距 4.0〔#3 ≥3.0 双源带内 + 连廊语境上探档 4–6 vs 廊架 3.0 谱位差〕/开间 4〔#7 多开间 ≥3 分界之上总长 16.0；上界 = 面数线定档：每开间增量 ≈308 tri、5 开间外推 1752 超线，更长 = 散布多实例并置 or 合并档策略〕/坐憩带 0.40×0.42〔#14 凳面高 40–45 带内中位 vs 廊架 45/45 谱位差〕/出挑 0.15 同值檐口平齐；总高 3.645 双层链四段〔净高 3.2+梁 0.195+纵梁 0.15+格栅 0.10——vs 廊架单层三段差分〕、X 16.15/Z 2.70；1444 tri 两段合并 2 groups 合批档 ≤1500 线〔木面组 804 = 67 Box×12 + 金属组 640 = 20 螺栓×32——廊架同则两段合并〕；双卡 028.1 沿承〔default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——Spec §5 色卡节「无新卡证据即不建卡」Inferred 不建卡纪律；**木变栓不变**（D44 #1 建筑件第五例）+ 跨卡几何恒等（D44 #3）〕；谱系零新键双直复用〔timber-planed 廊架键直复用 + metal-brush-pole 廊架同值直复用——帧域检验记档见 facilityMaterials 模块头 T028.5 段，facilityMaterials 维持 24〕；scaleJitter 0 显式〔长向连续净高/柱距/开间模数身份承重——工程产品簇形制统一语义，廊架/sedan 同型〕；缺省单档〔格栅/坐凳阵列合并档降档策略记模块头〕；minY=0 柱脚贴地〔基础埋置不建模裁量⑦〕；Spec @1.0 终审 PASS 附 6 项修正）
  asset_garden_bridge: { category: 'architecture', family: 'structure' }, // T028.6 建筑件域第六例——景观桥·单孔圆弧石拱桥（**structure family 第六消费者〔零值域扩——taxonomy=廊架/岗亭/配电柜/亭/连廊同值：园桥跨水构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第六消费点——组交集 + 新三组**〔Column 全双〔**望柱语义位移**：结构承重柱 → 栏杆立柱；截面定档源位移 = 木结构规格谱 95²–150² ↔ 石栏杆厂家规格谱 15×15cm 直陈——跨定档源复用同一截面位首例〕+ **Arch/Bridge/Parapet 新三组全 10 字段**〔**拱曲线结构语言首证承载组**——拱轴为受压承重结构轴线、矢跨比受力形制承重面，与 028.4 PyramidRoof 覆盖轮廓曲线分立；桥面桥台位 + 石栏杆临空防护位〕；**不消费十五组**——开敞桥面无头顶结构〔**clearHeight 第六谱位记档**：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行↔桥跨下净空〔GB 6.3.2 通航/排洪语义——由 span/rise 拱矢几何联动派生非独立定档参数不占位——「人从其上通过」通行语义位移使头顶结构组全部失位〕〕；组库十六组 50 字段 → **十九组 60 字段**——零扩三连例〔三/四/五消费者〕后新组承载第四例〔岗亭四组/配电柜三组/亭两组/桥三组——跨空结构语义域外拓，候选期组库开放性记档〕〕；**园桥语义首证**〔域内首例跨空通行构筑物：通行语义位移「其下通过」→「其上通过」+ 就位语义 = 桥台接地〔±4.75 端段贴地〕+ 跨段悬空〔拱洞——建筑件域首例非全底贴地就位〕；桥下净空 2.2 = 拱腹净矢高〔起拱线起算——不通船人行小桥谱位；水面/驳岸归水域场景线记档，以桥台端面衔接形制承证跨水语境〕〕+ **拱曲线结构语言首证**〔等截面圆弧拱圈 16 段楔形块石环〔「块石砌筑拱券」中距层理身份面〕+ 矢跨比 1/3.64 ∈ #8 传统陡拱 1/2–1/4 主消费带〔#5 主锚 1/2–1/6 内〕——陡拱配台阶化蹬道 Q3 直证谱位；平桥直梁/曲桥折线 = 平面线形变体读向记档不建〕+ 实腹式拱上建筑〔#13 Verified——侧墙 + 拱腹填料合并整体桥身体量〕+ 台阶化桥面〔级高 0.12/踏面 0.34 ×10 级——#5 强条 ≤150/≥300 双满足 + 桥面坡 1.2/3.4 ≈ 35.3% > GB 6.1.5 18% 梯道线 #4 + GB 6.3.6 桥头台阶阻车语义〕+ 望柱栏板石栏杆〔#17 五件套四件建模：望柱/栏板/寻杖/地袱 + 抱鼓端头近距位不建模——028.1 螺栓 O-1 同构〕；尺寸定档：净跨 8.0〔#7 单孔 7–16m 实例簇主流偏低中位〕/净矢高 2.2/拱圈径向厚 0.40〔工程定档〕/桥宽 2.4〔#6 1.5–3m 常规带——净通行带 2.4−2×0.22=1.96 ≥ GB 6.1.7 梯道净宽 1.5〕/桥台顶高 1.55〔#19 抬高设栏谱位 + #12 嵌岸衔接〕/栏高 1.08〔#1 临空护栏 ≥1.05 强条 + #16 柱高 1–1.2 档——寻杖顶承证〕/望柱 0.15² + 栏板厚 0.08〔#16 厂家规格直陈〕；总高 3.87 高度链〔台顶 1.55 + 10×0.12 = 拱顶桥面 2.75 + 望柱身 1.06 + 柱头帽 0.06——拱顶平台柱最高；寻杖顶 3.83 略低 = 柱高于寻杖传统形制〕、X 9.50/Z 2.40；1376 tri 两段合并 2 groups 合批档 ≤1500 线〔桥身石面组 464 = Extrude 272 + 拱圈块石 16 Box × 12 + 石栏杆组 912——连廊同则两段合并〕；双卡〔default 青灰 #8d908b 芝麻灰花岗岩/青石浅灰麻域 + marble-white 汉白玉 #dcd6c8 白/暖白域——Spec #24 双卡域 Verified/色值 Inferred 工程定档 D44 #7〔028.4 瓦色先例〕；**全石资产两组同变**（整桥换石材——D44 #1「冠变干不变」在单一材质资产上的退化态：全部可见面随卡变、无跨卡恒定材质组如实记档）+ 跨卡几何恒等（D44 #3）〕；谱系一新增一直复用〔桥身 **stone-course 新键**〔bed joint 水平层理行 0.32m 周期 + per-course 错缝竖缝 + 块间色差 + 拱脚湿暗带——rock-grain 风化立石语言 + 世界尺度帧双失真/tile-course 族内方向互异/grain-fine 零方向槽三级否决 ⇒ 分基面新键，**帧域检验链第六案例**；facilityMaterials 24→25〕+ 石栏杆 grain-fine 直复用〔细料石机切微颗粒——做法域中性键第五消费者：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆〕〕；scaleJitter 0 显式〔跨径/矢跨比/台阶模数/栏高身份承重——工程产品簇形制统一，廊架/连廊同型〕；缺省单档〔栏杆阵列/拱圈环合并档降档策略记模块头〕；minY=0 桥台贴地 + 拱圈端段内缘贴地〔拱脚接地〕跨段悬空；Spec @1.0 终审 PASS 附 5 项修正）
  asset_garden_wall: { category: 'architecture', family: 'structure' }, // T028.7 建筑件域第七例——景墙·文化景墙〔漏窗镂空承载〕（**structure family 第七消费者〔零值域扩——taxonomy=廊架/岗亭/配电柜/亭/连廊/桥同值：园林竖向界面构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第七消费点——组交集 + 字段级交集 + 新两组**〔Enclosure 字段级〔baseHeight 勒脚 + panelThickness 墙厚——**围护本体语义位移承证**：围护板可视厚度 ↔ 砌筑墙厚，围护谱位链 岗亭全组↔配电柜字段级↔亭零组↔景墙字段级〔纯围护界面极致态〕第四数据点〕+ Roofline 字段级〔eaveOverhang 压顶出挑——檐口出挑语义同构直读第四数据点 + capHeight 压顶高〕+ Louver 字段级〔slatWidth/slatHeight/slatSpacing 直棂竖条——**条板阵列语言三谱位链闭合**：廊架顶层格栅漏光〔顶面〕↔ 配电柜立面百叶散热〔立面分隔〕↔ 景墙立面漏窗直棂透景〔立面透景〕〕+ **Wall/LatticeWindow 新两组全 6 字段**〔**竖向界面语义域外拓承载组**——墙长水平延展主轴 + 墙高围合感/视线遮挡谱位承重 + **装饰性负空间镂空语言首证承载组**——与 Arch 组结构功能负空间分立判据（拱洞 = 受力/通行功能洞 ↔ 漏窗 = 观眺装饰性透景洞；镂空 = 几何挖洞非贴图，透景为身份承重面）〕；**不消费十六组**——**Frame 全组不消费 + clearHeight 第七谱位记档**〔纯界面无人机净空语义——与配电柜同为不消费但谱位分立：设备检修操作面 ↔ 无任何人机净空，墙前后均为观赏面〕；Glazing 不消费谱位分立〔围护开窗分格棂件 ↔ 漏窗装饰性负空间——双谱位不并〕+ Body 不消费裁定〔墙体主体三轴由 Wall 新组承载，避免跨设备域语义位移稀释组语义〕；**组库十九组 60 字段 → 二十一组 66 字段**——新组承载第五例〔岗亭四组/配电柜三组/亭两组/桥三组/墙两组——竖向界面域外拓，跨空 + 竖向界面两次域外拓候选期组库开放性记档第二证据〕〕；**竖向界面语义首证**〔域内首例独立竖向界面构筑物：非通行非入驻非值守的纯围合分隔界面——通行语义链「其下〔廊架/连廊〕↔ 其上〔桥〕↔ 其侧〔墙〕」第三位；消费语境 = 园内分隔/障景/框景（§6「遮挡景物营造曲径通幽」+「以墙上门窗作为画框」）；挡土一侧填土语境〔地形线未立项〕记档不建模以墙身形制承证；墙体绿化/攀援联动位记档不建模归植物族 028.1 同则〕+ **镂空语言首证**〔漏窗 = Extrude holes 贯通几何挖洞非贴图——透景直证 P1/P2「透过孔洞可见墙后树石/天空」测试射线探针锁；虚实比 0.80×0.80/(4.0×1.95) ≈ 8.2% 空漏——#13「实主空次，切忌虚实各半」单窗对景档〕+ 文化景墙主形制〔Spec §3 形制谱定档建议采纳——漏窗七层证据链〔定义/构成/尺寸/图案/材料/位置/虚实比〕以文化景墙为唯一承载位；挡墙/影壁/云墙/浮雕文化墙/生态绿墙 = 变体读向记档不建〕+ 三段做法墙体〔砌筑勒脚基座 + 带贯通洞墙身 Extrude + 出挑压顶——#8 座/身/顶三段 Verified + P2 双问压顶深色横带/勒脚灰黑横带直证〕+ 方形漏窗〔洞口 0.80 见方 #10 洞径主带 0.7–1.2 下段 + 下框离地 1.30 #11「与人眼视线相平约在 1.3 米」人眼视平位锚 + 外框凸出墙面 0.06 + 直棂窗芯竖条阵列 5 条 0.05 方截面 @中距 0.16（0.80/5 精确闭合——#14 直棂系谱位 + #15 砖瓦搭砌量级）〕；尺寸定档：墙高 2.40〔#1 主带 2.0–2.5 上段——障景全遮语义〔人眼 1.6–1.7 全遮〕〕/墙厚 0.24〔#6 谱 120/240/300 取 240 = 一砖标准「24 砌筑法」〕/墙长 4.0〔#7 单片 2.5–5 中位偏上——独立式单片障景档；连续式排列 = 多实例并置消费〕；高度链跨组闭合 0.30 + 1.95 + 0.15 = 2.40（测试锁）、X 4.12〔压顶出挑全长〕/Z 0.36〔压顶全厚〕；164 tri 两段合并 2 groups 合批档 ≤1500 线〔墙面组 140 = 墙身 Extrude 32 + 外框 4 Box×12 + 直棂 5 Box×12 + 横带组 24 = 基座 + 压顶——同面部件预合并桥/连廊同则〕；双卡〔default 白粉墙 #e8e6de 江南主调白/浅灰白粉刷域〔[P1][P2] 双问 + [4]「粉壁为纸」〕+ sesame-grey 芝麻灰 #8d908b 花岗石贴面现代档〔#6 色名谱 + [22] 大板密缝干挂；与 028.6 桥青灰卡同域同值——[B28] 石材色域锚跨资产互证〕——Spec #29/#30 域 Verified 色值 Inferred 工程定档 D44 #7〔028.4 瓦色/028.6 桥石先例〕；**墙变带不变**（D44 #1 建筑件第七例——028.6 全石退化态后回归恒定横带结构色态：换卡只改 0 组墙面底材 color，1 组横带〔勒脚/压顶深色 #4d5052〕跨卡恒定两组同键共享 program）+ 跨卡几何恒等（D44 #3）〕；谱系零新键双直复用〔grain-fine ×2 同键异底材〔白粉墙粉刷抹面细腻矿物基面 = 028.3 配电柜 C25 混凝土做法域同构先例 + 深色横带混凝土勒脚/压顶 028.3 基座同则——做法域中性键第六消费者：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙〕；**stone-course 否决**——白粉墙抹灰盖缝（#26 砌缝被面层覆盖）+ 芝麻灰大板密缝干挂（[22] 缝不显）两卡皆无外露砌筑条纹 + 同组混合帧 bed joint 行落 Box 副域漏窗构件语义错误；**砖缝新键否决**——砖域卡未建（#31 第三色读向）+ 砖缝被抹灰覆盖无消费面；rock-grain 否决〔028.3/028.5/028.6 三连否决先例 + 世界尺度帧失真：4m 墙面 130+ 条高频竖纹〕；plain 否决〔粉刷抹面微起伏是近距现实语义〕；facilityMaterials 维持 25〕；scaleJitter 0 显式〔墙高/墙厚/漏窗模数/下框视平位身份承重——工程产品簇形制统一，廊架/连廊/桥同型〕；缺省单档〔棂条阵列/外框合并档降档策略记模块头〕；minY=0 基座底贴地〔全底就位——float32 残差 −5.96e-9 测试 6 位容差锁〕；Spec @1.0 终审 PASS 零修正项——34 锚）
  asset_entrance_gate: { category: 'architecture', family: 'structure' }, // T028.8 建筑件域第八例——入口门架·门架式〔现代横楣门架〕（**structure family 第八消费者〔零值域扩——taxonomy=廊架/岗亭/配电柜/亭/连廊/桥/墙同值：园区入口标识构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第八消费点——组交集 + 字段级交集·纯交集零新组**〔Frame 字段级〔bays=1 单跨门洞退化档 + columnSpacing 门洞开口模数语义位移：净宽 = columnSpacing − columnWidth 跨组闭合 + **clearHeight 第八谱位记档**：廊架其下通行↔岗亭值守内空↔配电柜不消费↔亭游憩入驻↔连廊长向连续↔桥跨下派生↔景墙不消费↔**门架车行门洞净高**〔独立定档强条锚——消防 ≥4.0 谱位；通行负空间两侧开放态「其间通过」与廊架「其下通过」/景墙「其侧通过」三分立〕；frameDepth 不消费——单排双柱无双排柱列距〕+ Column 全双〔门柱方柱 0.7²——#14 独立柱档 0.6–1.2 带内，柱高:宽 7.1:1 落 #18 7–9:1〕+ Beam 全三〔**门楣横梁语义位移**：主梁搁柱顶对架 ↔ 钢构横楣跨接双柱顶大跨加强档 + beamCantilever 楣端出挑语义同构直读〕+ Signage 全三〔**hasSignage=true 真分支第二例**：配电柜警示组合 ↔ 大门名称标识位语义位移「大门上应标有企业标识」[4]——牌板 = 名称标识承载体，文字/LOGO 不建模；signageCenterHeight 语义位移 = 基座顶起算 ↔ 离地起算（门架无箱体底）〕+ Enclosure 字段级〔baseHeight 柱础——**接地构造层谱位第五数据点**：钢龙骨底架↔混凝土基座↔砌筑勒脚↔柱础基座段；panelThickness 不消费——门架非围护界面「**零围护**」端点，与景墙「围护本体极致态」对偶〕+ Roofline 字段级〔eaveOverhang 楣顶收边出台——**檐口出挑第五数据点**：岗亭↔配电柜↔亭↔景墙↔门架 + capHeight 收边段高；roofSpaceHeight 不消费——无吊顶层高度链跨组闭合归测试〕；**不消费十五组**〔**Door 不消费记档**——穿越口无启闭构件：「门」语义位 = 通行负空间非门扇构件，道闸/伸缩门门体 T025 冻结域 + T005 动画位记档不建模；Wall 不消费——门洞两侧短墙段归 028.7 景墙域多实例并置；攒尖/宝顶/拱/桥面/栏杆/漏窗谱位非屋顶非桥非墙体语言〕；**组库维持二十一组 66 字段——连廊后第二例零新增**〔**纯交集消费收敛证据 +1**：两次域外拓〔桥跨空结构域/墙竖向界面域〕后既有组库覆盖入口标识域无需域外拓〕〕；**入口锚点语义首证**〔域内首例入口标识构筑物：边界宣告 + 导向锚点 + 形象标识复合语义——「大门入口是园林中的服务性建筑，是整个园林的起始点」[15]；通行谱位「**其间通过**」（人车从两柱之间、门楣之下穿越 [P1][P2][P3] 三照片一致——与廊架/连廊「其下」/景墙「其侧」三分立）；**域界分立照片实证**（P2「门架仅作标志性标识，实际管控设在门架以内」——标识门架 ≠ 道闸〔T025 冻结域启闭阻拦设备〕≠ 岗亭〔旁侧值守容器〕≠ 景墙〔纯围合不可穿界面〕）；消费语境 = 园区主入口/车行入口/人行入口三谱位——车行档定档，人行档 1.8–2.4 记档不取〕+ **门洞语言定档承载**〔门洞 = **通行功能负空间**——两柱之间门楣之下的开放通行空间（**几何开放非挖洞**，测试射线探针锁），与 028.6 拱洞〔结构承重负空间〕/028.7 漏窗〔装饰观眺负空间〕负空间语义三分立；大门标识语言 = 门楣横楣承重面——牌匾位以**构件形制承证**（牌板宽 4.0 净宽半量级 + 中心离地 4.7 楣段上部带「位于门楣上部最高段附近」[P1]）文字不建模〕+ 门架式主形制〔Spec §3 形制谱定档建议采纳——现代园区/厂区大门工程主流照片与效果图聚簇；门楼式/牌坊式/垂花式/屋宇式古典四式 + 无横楣组合式 [P3] = 变体读向记档不建〕；尺寸定档：门洞净宽 8.0〔#9 车行工程主带 6–10m 中位——#1 公园单人行 ≥1.8 为人行档锚不采；#4 消防 4.0 下限之上充裕〕/门楣净高 4.0〔**#4 消防车道净空 ≥4.0m 强条 + #5 施工现场钢制大门高度不宜低于 4m 双锚同值闭合**〕/柱中线距 8.7〔净宽 + 柱宽跨组闭合测试锁〕/楣段 1.0 = 楣板高 0.94 + 收边 0.06〔楣底/总高 80% 精确落 #17 门楣底面 ≈ 柱总高 75–80% 带上沿〕/楣端出挑 0.5 = 0.71 倍柱宽〔#17 出挑 0.5–1 倍柱宽带内下段〕/楣厚 0.7 = 柱深平接/柱础基座段 0.25〔#15 地下基础不可见不建〕/收边出台 0.03 + 段高 0.06〔[P1] 顶面深色收边线判读〕/总高 5.0〔消费摘要三档谱位加强档 4–8m 中下段——2.8–4 常规 ↔ 4–8 加强 ↔ 8–20 形象档，形象档上界记档不取〕；高度链跨组闭合 4.0 + 0.94 + 0.06 = 5.0（测试锁）、X 9.76〔收边全长 = 柱中线距 8.7 + 2×出挑 0.5 + 2×出台 0.03〕/Z 0.80〔柱础全深主导 = 柱 0.7 + 2×出台 0.05〕；**84 tri 三组分层合批档 ≤1500 线**〔金属涂装组 36 = 柱身 ×2 + 门楣横板 / 深色结构组 36 = 柱础 ×2 + 楣顶收边板 / 标识牌位组 12 = 牌板 ×1——6 部件按材质面预合并 3 groups 同面合并档 028.7 同则〕；双卡〔default 银白 #c9cdd1 氟碳铝单板银白/闪银域〔#21 色名谱 + [P1] 白柱白楣主调判读〕+ dark-grey 深灰 #3f4347 灰/黑涂装域〔#21 色名谱 + [P1] 深色收边现代深色门架档〕——#21 域 Verified 色值 Inferred 工程定档 D44 #7〔028.4 瓦色/028.6 桥石/028.7 墙石先例〕；**柱楣变硷边不变**（D44 #1 建筑件第八例——0 组涂装唯一随卡变层：换卡只改涂装底材 color，1 组深色结构 #3a3d41/2 组牌位 #34383b 跨卡恒定）+ 跨卡几何恒等（D44 #3）；红色/金色标识字 = 点缀位不建卡（Spec §10「标识字牌红/金色为点缀位」——字色随文字建模归后续）〕；谱系零新键一换键一直复用一 plain〔0 组涂装 **paint-matte-fade 直复用**〔氟碳喷涂铝单板 Spec §5 现代主调与喷涂漆/静电粉末喷涂做法域同构——先例链第四消费者：标识牌→岗亭→配电柜→门架；metal-brush-pole 否决——拉丝沿 v 长轴柱身成立而门楣 ±Z 大面读作竖向拉丝与横楣轴向 X 相反 + 氟碳喷涂非拉丝饰面；grain-fine 占位否决——大面日晒褪色为喷涂漆谱系键第一身份层〕+ 1 组深色结构 **grain-fine 直复用保持**〔深色哑光涂装微颗粒 = 028.3 百叶暗背板/黑边衬底做法域同构——做法域中性键第七资产：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙墙面/横带→门架深色结构〕+ 2 组牌位 **plain 不注入**〔028.3 牌面白同则：标识面纯色读向，注入颗粒伤害标识辨识 + 最小集纪律 12 tri 小面不占 program 槽〕；facilityMaterials 维持 25〕；scaleJitter 0 显式〔门洞模数/净高强条/总高/楣段比例身份承重——工程产品簇形制统一，廊架/连廊/桥/墙同型〕+ rotationJitter 180 全向摆放〔门洞朝向由场景摆位定〕；缺省单档〔楣面分缝/收边线细节归材质面已无几何细节可降——合并档语义记模块头〕；minY=0 柱础底面贴地〔全底就位——float32 残差（柱础中心 0.125 非二进精确，028.5/028.7 同型）测试 6 位容差锁〕；Spec @1.0 终审 PASS 附 3 修正项）
};

/** family → 唯一合法大类（配对约束表；Record 完整性 = 新增 family 值必须同步本表，编译期强制） */
const FAMILY_MAJOR: Record<AssetTaxonomyFamily, AssetTaxonomyCategory> = {
  broadleaf: 'plant',
  conifer: 'plant',
  shrub: 'plant',
  herb: 'plant', // T015.1 鸢尾首消费者（地被/草本族——taxonomy 值域 herb 新增的最小配对行，3a 补缺轮加）
  bamboo: 'plant', // T030.1 毛竹首消费者（竹族首成员——taxonomy 值域 bamboo 新增的最小配对行 = 编译期强制同步〔Record 完整性〕，Step 3a 入口面加；EXPECTED_TAXONOMY 登表行归合并/接线轮，沿 natural-prop 先例）
  automobile: 'vehicle', // T026.1 轿车首消费者（机动车聚簇——family 层首例配对；大类 vehicle 已有值）
  bicycle: 'vehicle', // T026.4 自行车首消费者（非机动车聚簇——family 层首例配对，沿 automobile 同型；大类 vehicle 已有值）
  people: 'character', // T026.2 行人/工作人员首消费者（人物族——人物域首例；大类 character 已有值〔GLB manifest 目录证据〕，family 层首例配对，沿 automobile 同型）
  'natural-prop': 'nature', // T027.1 景观石首消费者（自然小物域首例——nature 大类首个真实消费者；最小配对行 = 编译期强制同步，EXPECTED_TAXONOMY 登表行归 Step 3 接线）
  structure: 'architecture', // T028.1 廊架首消费者（建筑件域首例——architecture 大类本轮 T028.1 新增、structure family 首例值；最小配对行 = 编译期强制同步，EXPECTED_TAXONOMY 登表行归 Step 3 接线，沿 natural-prop 先例）
  'public-facility': 'facility',
  'road-facility': 'facility',
  'fire-safety': 'facility',
};

/** 声明带舍入容差（声明值两位小数 = 实测值四舍五入，ε 覆盖半位舍入差） */
const RANGE_EPSILON = 0.01;

/** 释放一次 build 产物的全部资源（含 tree_3a 的 customDepthMaterial，T009.5 契约通道） */
function disposeSource(source: InstanceSource): void {
  source.geometry.dispose();
  if (Array.isArray(source.material)) {
    for (const material of source.material) material.dispose();
  } else {
    source.material.dispose();
  }
  (source as { customDepthMaterial?: { dispose(): void } }).customDepthMaterial?.dispose();
}

describe('大类 / family 枚举契约（全部程序化资产 meta）', () => {
  it('每个收割 meta 声明合法 taxonomy：category / family 均在枚举值域内', () => {
    const metas = collectProceduralAssetMetas();
    expect(metas.length).toBeGreaterThan(0);
    for (const meta of metas) {
      expect(meta.taxonomy, `${meta.id} 缺 taxonomy 声明`).toBeDefined();
      expect(ASSET_TAXONOMY_CATEGORIES).toContain(meta.taxonomy.category);
      if (meta.taxonomy.family !== undefined) {
        expect(ASSET_TAXONOMY_FAMILIES, `${meta.id} family 不在值域`).toContain(meta.taxonomy.family);
      }
    }
  });

  it('归类映射整表锁定：收割清单与 EXPECTED_TAXONOMY 逐资产一致（新资产必须登表）', () => {
    const metas = collectProceduralAssetMetas();
    expect(metas.map((m) => m.id).sort()).toEqual(Object.keys(EXPECTED_TAXONOMY).sort());
    for (const meta of metas) {
      expect(meta.taxonomy, `${meta.id} taxonomy 与映射表不一致`).toEqual(EXPECTED_TAXONOMY[meta.id]);
    }
  });

  it('family ↔ 大类配对约束：family 值只配其唯一合法大类', () => {
    for (const meta of collectProceduralAssetMetas()) {
      const family = meta.taxonomy.family;
      if (family === undefined) continue;
      expect(meta.taxonomy.category, `${meta.id} family '${family}' 配错大类`).toBe(FAMILY_MAJOR[family]);
    }
  });
});

describe('proceduralProfile 尺寸声明（数值纪律 + 实测落带）', () => {
  it('数值纪律：声明的 Range 均 min ≤ max、正数、有限', () => {
    for (const meta of collectProceduralAssetMetas()) {
      const ranges = [
        ['heightRange', meta.proceduralProfile?.heightRange],
        ['widthRange', meta.proceduralProfile?.widthRange],
      ] as const;
      for (const [label, range] of ranges) {
        if (range === undefined) continue;
        expect(Number.isFinite(range.min) && Number.isFinite(range.max), `${meta.id} ${label} 含非有限值`).toBe(true);
        expect(range.min, `${meta.id} ${label} min ≤ max`).toBeLessThanOrEqual(range.max);
        expect(range.min, `${meta.id} ${label} 为正`).toBeGreaterThan(0);
      }
    }
  });

  it('实测落带 + 跨资产程序键全局唯一：细模档包围盒落在声明带内（跨形态槽全枚举； minY = 0 贴地 ∥ 有界埋深负域——T027.1 景观石首开埋深语义）；全部程序键零碰撞', () => {
    // 跨资产程序键收容断言（T020 阶段二第 10 条，替代原 11 个 Materials 测试的逐对「零碰撞」it）：
    // 一次遍历收集全部声明 proceduralProfile 的注册资产 × 全部槽位 × high 档的全部
    // customProgramCacheKey（materialsOf 数组/单值两形态逐材质 + customDepthMaterial 若有），
    // 逐资产 Set 去重后跨资产比对——任一物种键系资产对碰撞在此一次暴露（O(n²) 逐对收窄
    // 为 O(n) 单遍）。口径记档：
    // - 槽位维度先逐资产去重（键不含 seed——同资产跨槽重开材质 = 同配方重实例，非碰撞）；
    // - 继承默认键的材质不收集（无注入标准材质，键 = onBeforeCompile 源码自证身份，
    //   同键 ⟺ 同码——如 streetlamp 发光板 / trashbin 参数化底座共享默认 program 属正确行为）；
    // - plant:/facility: 前缀 = 共享配方注册表键（recipe ↔ key 单射，「配方 key 不变则共享
    //   program」——跨资产共享是设计内去重，如 facility:metal-brush-pole 见 signpost 与
    //   streetlamp），不参与唯一性断言；物种自键系（<species>:* / tree3a:*）须全局唯一；
    // - 档位口径：键 = 前缀 + ':mid'/':low' 后缀保序拼接 ⟹ 带后缀碰撞 ⟺ 前缀碰撞 ⟹
    //   high 档已暴露；各资产 Materials 测试内「3 工厂 × 3 档 = 9 键互异」继续覆盖档间
    //   互异——mid/low 跨资产碰撞由二者共同等价覆盖，零覆盖损失。
    const hasCustomKey = (material: THREE.Material): boolean =>
      material.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey;
    const programKeysByAsset = new Map<string, Set<string>>();
    for (const meta of collectProceduralAssetMetas()) {
      const profile = meta.proceduralProfile;
      if (profile === undefined) continue; // 可选字段：无声明不校验（seedstack 等无浏览语义需求）
      const build = getProceduralBuild(meta.id)!;
      expect(build, `${meta.id} 路由缺失`).toBeDefined();
      const slots = meta.shapeFamily?.size ?? 1;
      const keys = programKeysByAsset.get(meta.id) ?? new Set<string>();
      programKeysByAsset.set(meta.id, keys);
      for (let slot = 0; slot < slots; slot++) {
        // 有形态族 → 逐槽 morphSeed（声明带 = 跨槽实测带）；无 → 无参缺省路径
        const source = meta.shapeFamily ? build({ seed: morphSeedOf(meta.id, slot), level: 'high' }) : build();
        try {
          // 程序键收集在 dispose 前完成（字符串取出后不受 finally 释放影响）
          for (const material of Array.isArray(source.material) ? source.material : [source.material]) {
            if (hasCustomKey(material)) keys.add(material.customProgramCacheKey());
          }
          if (source.customDepthMaterial !== undefined && hasCustomKey(source.customDepthMaterial)) {
            keys.add(source.customDepthMaterial.customProgramCacheKey());
          }
          source.geometry.computeBoundingBox();
          const bb = source.geometry.boundingBox!;
          const h = profile.heightRange;
          // 高度定义前提：原点 = 底面中心；底面纵向位置两态——贴地（minY = 0，全库常态）
          // 或埋深（minY ∈ 有界负域：下端埋土语义资产——T027.1 景观石首例「山有脉石有根」
          // Spec §2 #4 锚 ≥10cm；埋深上界 = 声明高带的 30%（实测最大 0.496/2.77 ≈ 18%，容差带）。
          // 逐资产例外（T027.5 汀步石第五种 minY 语义「功能踏面」）：扁平铺装件全厚即高带 +
          // 水汀步「石体大部分浸于水中、露水面稍许」Verified（stepping-stone Spec §4——埋置段
          // 与出露段同量级），埋置/高带比天然 ~0.3–0.55，30% 启发式按高形置石标定不适用——
          // 声明带已含埋置段（heightRange = 全厚口径），意图（防声明漏报埋深）不破。仅表内
          // 资产放宽，其余资产默认 0.3 零变化。
          const MIN_Y_RATIO_OVERRIDES: Readonly<Record<string, number>> = {
            asset_stepping_stone: 0.55,
          };
          const minYBound = -(h?.max ?? 0) * (MIN_Y_RATIO_OVERRIDES[meta.id] ?? 0.3);
          expect(bb.min.y, `${meta.id} slot-${slot} minY 应为 0（贴地）或 ≥ ${minYBound.toFixed(3)}（埋深语义）`).toBeGreaterThanOrEqual(minYBound - RANGE_EPSILON);
          expect(bb.min.y, `${meta.id} slot-${slot} minY 不应高于地面（>0 = 悬浮）`).toBeLessThanOrEqual(RANGE_EPSILON);
          const height = bb.max.y - bb.min.y;
          const width = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
          if (h !== undefined) {
            expect(height, `${meta.id} slot-${slot} 实测高 ${height.toFixed(4)} 越出声明带 [${h.min}, ${h.max}]`).toBeGreaterThanOrEqual(h.min - RANGE_EPSILON);
            expect(height).toBeLessThanOrEqual(h.max + RANGE_EPSILON);
          }
          const w = profile.widthRange;
          if (w !== undefined) {
            expect(width, `${meta.id} slot-${slot} 实测宽 ${width.toFixed(4)} 越出声明带 [${w.min}, ${w.max}]`).toBeGreaterThanOrEqual(w.min - RANGE_EPSILON);
            expect(width).toBeLessThanOrEqual(w.max + RANGE_EPSILON);
          }
        } finally {
          disposeSource(source);
        }
      }
    }
    // 跨资产唯一性：物种自键系键全局零碰撞（plant:/facility: 共享配方键除外——键 = 配方
    // 身份，同键必然同注入 GLSL，跨资产共享是设计内 program 去重而非混缓存）
    const ownerOfKey = new Map<string, string>();
    const collisions: string[] = [];
    for (const [assetId, keys] of programKeysByAsset) {
      for (const key of keys) {
        if (key.startsWith('plant:') || key.startsWith('facility:')) continue;
        const owner = ownerOfKey.get(key);
        if (owner !== undefined) collisions.push(`${key}（${owner} ↔ ${assetId}）`);
        else ownerOfKey.set(key, assetId);
      }
    }
    expect(collisions, '跨资产程序键应全局唯一（碰撞 = 混缓存风险；plant:/facility: 共享配方键设计内共享除外）').toEqual([]);
  }, 240000); // T011.2：香樟加入（8 槽 × High 实测构建）后越 5s 默认超时，提至 30s——断言语义零变化（celtis 测试同款先例）；2026-09-22：十树后全量满核并行下 30s 再饿超（隔离 12s 全绿——负载敏感非回归，011.10 机械加固先例同型），提至 60s；2026-10-16：四十资产全量满核并行下 60s 再饿超（隔离 28.9s 全绿——同型负载敏感非回归），提至 120s；2026-10-25：六十一资产（T015.3 麦冬入册 herb 第三例）满核并行下 120s 再饿超（隔离单文件全绿——同型负载敏感非回归，ophiopogon 八槽细卡构型 build 微增量越过阈值），提至 240s
});
