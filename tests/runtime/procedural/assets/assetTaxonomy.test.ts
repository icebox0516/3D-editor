/**
 * tests/runtime/procedural/assets/assetTaxonomy.test.ts —— 程序化资产分类契约测试（T010.2，D22）。
 *
 * 覆盖：
 * - 枚举值域约束：全部收割 meta 的 taxonomy.category ∈ ASSET_TAXONOMY_CATEGORIES、
 *   family（如有）∈ ASSET_TAXONOMY_FAMILIES——锁「所有程序化资产 meta 满足新枚举约束」；
 * - 51 资产归类映射整表锁定：新资产不登记映射 = 测试红（配合 taxonomy 必填的编译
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
import type { InstanceSource } from '../../../../src/runtime/instancing/InstancedAssetPool';
import * as THREE from 'three';

/** 51 资产归类映射表（整表锁——值域依据与 GLB 侧映射见 docs/procedural-assets/metadata-taxonomy.md；T022 删 v1 四低模植物 flower/shrub/oak/pine 后 23→19；T012.1 雪松 conifer 首例 19→20；T012.2 水杉 conifer 转正例 20→21；T012.3 圆柏 conifer 第三例 21→22〔conifer 计数 2→3，main 线〕；T012.4 白皮松 conifer 第四例 22→23〔conifer 计数 3→4，main 线〕；T025.1 批 A 交通静态六件 20→26、T025.2 批 B 休憩四件 26→30、T025.3 批 C 设备三件 30→33〔设施批，批次线自雪松分叉〕；两线合并 23∪33 = 36；T012.6 龙柏 conifer 第五例 36→37〔conifer 计数 4→5，main 线〕；T013.1 东京樱花 broadleaf 第十四例 37→38〔broadleaf 计数 13→14，main 线〕；T013.2 紫叶李 broadleaf 第十五例 38→39〔broadleaf 计数 14→15，main 线——花木族第二成员·彩叶 identity 首例 + 花卡语言首个复制消费者〕；T013.3 碧桃 broadleaf 第十六例 39→40〔broadleaf 计数 15→16，main 线——花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型第二例〕；T013.4 梅花 broadleaf 第十七例 40→41〔broadleaf 计数 16→17，main 线——花木族第四成员·白系回环第二点 + 单生朵卡腋生列第三式 + zigzag 强表达首例 + 先花后叶满壳型第三例〕；T013.5 海棠花 broadleaf 第十八例 41→42〔broadleaf 计数 17→18，main 线——花木族第五成员·苹果属首例 + 团簇卡方法复制第二消费者 + 花叶同放双卡 cerasifera 型第二例〕；T013.6 西府海棠 broadleaf 第十九例 42→43〔broadleaf 计数 18→19，main 线——花木族第六成员·苹果属第二例〔spectabilis 同构参数面首消费〕+ 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵〕+ 粉系主花色首例〔蕾 carmine→开粉瓣内径向双色〕+ 花叶同放双卡 cerasifera 型第三例 + heightDomain 逐槽体量域机制复制第三例〔窄冠直立族内最矮端 2.5–5m〕〕；表头计数 013.4 轮漏更 41 一并补正；T013.7 紫薇 broadleaf 第二十例 43→44〔broadleaf 计数 19→20，main 线——花木族第七成员·千屈菜科首例〔族内首个非蔷薇科〕+ 夏花轴首例 + 圆锥序卡第四式 + 六瓣皱波首变 + 花叶同放双卡 cerasifera 型第四例〕；T013.8 桂花 broadleaf 第二十一例 44→45〔broadleaf 计数 20→21，main 线——花木族第八成员·§3 原批末位：木犀科首例〔族内第三科〕+ 秋花轴首例 + 常绿花木首例 + 腋生簇布局语言第四式 + 香花身份视觉代理 + 花叶同放双卡 cerasifera 型第五例〕；T014.1 冬青卫矛 shrub 首例 45→46〔shrub 计数 0→1，main 线——T022 预留值首消费者〕；T014.2 海桐 shrub 第二例 46→47〔shrub 计数 1→2，main 线——灌木族第二成员·ShrubShapeProfile 契约转正例 + 灌木族首例观花常绿灌木〕；T014.3 珊瑚树 shrub 第三例 47→48〔shrub 计数 2→3，main 线——灌木族第三成员·契约定稿后首个纯消费成员〔51/51 第三例验证〕+ 荚蒾属首例 + FRPS 点名城市绿篱种（族内唯一）+ 3–6m 大体量宽幅首例 + 对生大叶对列卡同语言第二成员 + 圆锥序卡跨族第二消费者〕；T014.4 南天竹 shrub 第四例 48→49〔shrub 计数 3→4，main 线——灌木族第四成员·定稿后第二纯消费成员〔51/51 第四例验证〕+ 南天竹属首例〔单种属——属即种身份锚〕+ 复叶语言族内首例〔三回羽状 1 卡 = 1 整叶〕+ 观叶首例〔绿→秋冬红季相〕+ 果卡线开线首例〔红果 Showy 经冬不落三判据全过——Non-showy 否定句先例的反转首例〕+ cane 型疏朗丛〔志书级丛生直句——上部叶冠 + 下部裸茎二段剪影〕+ 石景配植/庭院造型消费位〔昆明局政府源〕〕；T014.5 木槿 shrub 第五例 49→50〔shrub 计数 4→5，main 线——灌木族第五成员·定稿后第三纯消费成员〔51/51 第五例验证〕+ 族内观花子域首例〔朵级腋生花卡〕+ 落叶灌木首例〔族内首例落叶〕+ 夏花轴灌木首例〔7–10 月〕+ 菱形 3 裂新叶形 + M14 中大灌木机位档〕；T014.6 月季 shrub 第六例 50→51〔shrub 计数 5→6，main 线——灌木族第六成员·定稿后第四纯消费成员〔51/51 第五轮验证〕+ 族内观花子域第二例〔朵级半重瓣花卡 4–5cm 真比例第二例〕+ 蔷薇科灌木首例〔跨族同科对位〕+ 连续花期轴语义第二式「月月红」+ 奇数羽状复叶族内第二例 + 皮刺不建模〔密度全域无典型档——皮刺线归族门候选〕+ 果不建模第七例 + M8 小中体量机位档回归第五例〕） */
const EXPECTED_TAXONOMY: Record<string, { category: AssetTaxonomyCategory; family?: AssetTaxonomyFamily }> = {
  asset_tree_3a: { category: 'plant', family: 'broadleaf' },
  asset_tree_celtis: { category: 'plant', family: 'broadleaf' }, // T011.1 朴树——阔叶家族第二实例
  asset_tree_camphor: { category: 'plant', family: 'broadleaf' }, // T011.2 香樟——阔叶家族第三实例（常绿阔叶首个）
  asset_tree_zelkova: { category: 'plant', family: 'broadleaf' }, // T011.3 榉树——阔叶家族第四实例（落叶阔叶第二实例）
  asset_tree_ginkgo: { category: 'plant', family: 'broadleaf' }, // T011.4 银杏——阔叶家族第五实例（裸子植物按家族形态域归 broadleaf，记档见资产模块头）
  asset_tree_platanus: { category: 'plant', family: 'broadleaf' }, // T011.5 悬铃木——阔叶家族第六实例（落叶阔叶第三例，公园自然冠单干中龄个体）
  asset_tree_koelreuteria: { category: 'plant', family: 'broadleaf' }, // T011.6 栾树——阔叶家族第七实例（无患子科落叶阔叶第四例、复叶首例）
  asset_tree_triadica: { category: 'plant', family: 'broadleaf' }, // T011.7 乌桕——阔叶家族第八实例（大戟科落叶阔叶第五例、菱形叶首例——Triadica sebifera FOC 现口径，旧口径 Sapium sebiferum 记档见 Spec §1）
  asset_tree_bischofia: { category: 'plant', family: 'broadleaf' }, // T011.8 重阳木——阔叶家族第九实例（大戟科落叶阔叶第六例、复叶第二型（三出放射对称）——Bischofia polycarpa，无花果资产记档见资产模块头）
  asset_tree_sophora: { category: 'plant', family: 'broadleaf' }, // T011.9 国槐——阔叶家族第十实例（豆科落叶阔叶第七例、复叶第三型（一回奇数羽叶窗列单级化）——Styphnolobium japonicum 现用名口径（FRPS/FOC 传统口径 Sophora japonica 同实体），无花资产 + 念珠荚果串记档见资产模块头）
  asset_tree_fraxinus: { category: 'plant', family: 'broadleaf' }, // T011.10 白蜡——阔叶家族第十一实例（木犀科落叶阔叶第八例、复叶第四型（一回奇数羽叶**对生系首例**——Fraxinus chinensis subsp. chinensis 原亚种本尊，三重对生 + 匙形翅果帘幕簇记档见资产模块头）
  asset_tree_ligustrum: { category: 'plant', family: 'broadleaf' }, // T011.11 女贞——阔叶家族第十二实例（木犀科常绿阔叶第二例（香樟后）、家族首例**对生单叶挂点语言**——Ligustrum lucidum f. lucidum 原变型本尊，常绿密冠 + 肾形核果满冠下垂密簇记档见资产模块头）
  asset_tree_salix: { category: 'plant', family: 'broadleaf' }, // T011.12 垂柳——阔叶家族第十三实例（杨柳科落叶阔叶第九例、家族首例**垂枝冠**（契约应力位①档实证——upturn 强负链域内表达）——Salix babylonica，喷泉状垂帘冠 + 狭披针细叶互生沿索簇记档见资产模块头）
  asset_tree_cedrus: { category: 'plant', family: 'conifer' }, // T012.1 雪松——**针叶家族 conifer 第一实例/首例**（tree/conifer/ 契约草案 D37.2 首证；松科裸子常绿乔木按家族形态域归 conifer——层状轮生骨架 + 长短枝双挂点，vs 银杏裸子归 broadleaf 的记档见资产模块头）
  asset_tree_metasequoia: { category: 'plant', family: 'conifer' }, // T012.2 水杉——**针叶家族第二实例/契约转正例**（族 1→2：柏科水杉属落叶裸子乔木按家族形态域归 conifer——对生轮生挂点 + 羽状小枝卡 + 密连续锥 + 双器官账目，契约草案经第二例真实消费转正定稿）
  asset_tree_juniperus: { category: 'plant', family: 'conifer' }, // T012.3 圆柏——**针叶家族第三实例/定稿态增量消费例 + 鳞叶首例**（族 2→3：柏科刺柏属常绿裸子乔木按家族形态域归 conifer——高度域连续散生挂点〔层位退化消费〕+ 绳状鳞卡第 3 叶语言 + 刺叶 minority 双叶型并存〔族内首例〕+ 柱/卵双冠轮廓 + 浆果双熟度账目，契约定稿态 80 位增量消费）
  asset_tree_bungeana: { category: 'plant', family: 'conifer' }, // T012.4 白皮松——**针叶家族第四实例/松属针束首例（定稿态增量消费第二例）**（族 3→4：松科松属常绿裸子乔木按家族形态域归 conifer——高度域连续散生挂点〔层位退化消费直承 012.3〕+ 三针束聚合卡第 4 叶语言〔束生短枝单律〕+ 开张卵圆→伞形平顶冠谱系〔exp<1 新端型首用〕+ 双态两年熟低量果账目 + 第 17 树皮语言白基调多色斑驳皮〔identity 级〕，契约定稿态 80 位增量消费）
  asset_tree_kaizuka: { category: 'plant', family: 'conifer' }, // T012.6 龙柏——**针叶家族第五实例/轻轨试点首例（定稿态增量消费第三例 + 螺旋方位律 identity 首例）**（族 4→5：柏科刺柏属常绿裸子乔木栽培变种按家族形态域归 conifer——高度域连续散生挂点〔散生第三例直承〕+ 螺旋方位律确定性缓转〔「常有扭转上升之势」零 rng〕+ 恒上举域枝角 + 全柱带冠包络恒定 + 绳状鳞卡第 3 语言首个同语言第二成员〔零新 SDF〕+ 刺叶卡残留端〔成株 ≥90% 鳞叶〕+ 浆果双熟度霜蓝账目，契约定稿态 80 位增量消费）
  asset_tree_yedoensis: { category: 'plant', family: 'broadleaf' }, // T013.1 东京樱花——阔叶家族**第十四实例（花木族首成员·花卡语言首证）**（蔷薇科樱属落叶乔木按家族形态域归 broadleaf——观花为语言轴非形态域分类轴：Step 1 裁定 1 伞形开张杯状冠 ⊂ 阔叶参数域 + 花卡双卡分源 = 资产侧语言位，零契约级结构需求不另立形态域行；花先叶开放 + 满树繁花双形态卡 = D19.2/D44 结构级变体首例，记档见资产模块头）
  asset_tree_cerasifera: { category: 'plant', family: 'broadleaf' }, // T013.2 紫叶李——阔叶家族**第十五实例（花木族第二成员·彩叶 identity 首例 + 花卡语言首个复制消费者）**（蔷薇科李属落叶小乔木按家族形态域归 broadleaf——圆头-卵圆冠 ⊂ 阔叶参数域 + 花卡双卡分源 = 资产侧语言位〔013.1 裁定同构〕；紫叶长季满冠 + 花季花叶同放双形态卡 = yedoensis 镜像语义——**花叶同放类首例**，记档见资产模块头）
  asset_tree_persica: { category: 'plant', family: 'broadleaf' }, // T013.3 碧桃——阔叶家族**第十六实例（花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型第二例）**（蔷薇科桃属落叶小乔木按家族形态域归 broadleaf——平展圆头开张冠 ⊂ 阔叶参数域 + 重瓣花卡双卡分源 = 资产侧语言位〔013.1 裁定同构第三例〕；花期淡红重瓣满壳 + 花后绿叶双形态卡 = yedoensis 型直接复制第二例——**卡位语义两型各第二例，推广性闭环**，记档见资产模块头）
  asset_tree_mume: { category: 'plant', family: 'broadleaf' }, // T013.4 梅花——阔叶家族**第十七实例（花木族第四成员·白系回环第二点 + 单生朵卡布局第三式〔腋生节位列〕+ zigzag 强表达首例〔新骨架枝姿语言位〕+ 先花后叶满壳型第三例 + 树皮第 19 新语言〔灰绿平滑带〕）**（蔷薇科李（杏）属落叶小乔木按家族形态域归 broadleaf——圆头-椭圆开张冠 ⊂ 阔叶参数域 + 单生朵卡/zigzag 枝姿 = 资产侧语言位〔013.1 裁定同构第四例，零契约级结构需求〕；花期白-淡粉单瓣满壳裸枝 + 花后绿叶双形态卡 = yedoensis 型直接复制第三例，记档见资产模块头）
  asset_tree_spectabilis: { category: 'plant', family: 'broadleaf' }, // T013.5 海棠花——阔叶家族**第十八实例（花木族第五成员·苹果属首例 + 团簇卡方法复制第二消费者〔伞房聚簇 4–6 朵 + 长梗斜展疏松〕+ 蕾粉开白双色时相 + 花叶同放双卡 cerasifera 型第二例 + heightDomain 逐槽体量域机制复制第二例 + 树皮第 19 语言同系变体〔灰褐平滑——去绿偏〕）**（蔷薇科苹果属落叶小乔木按家族形态域归 broadleaf——宽圆开张冠 ⊂ 阔叶参数域 + 团簇卡/heightDomain = 资产侧语言位〔013.1 裁定同构第五例，零契约级结构需求〕；长季绿叶满冠 + 花季花叶同放混布双形态卡 = cerasifera 镜像语义第二例，记档见资产模块头）
  asset_tree_micromalus: { category: 'plant', family: 'broadleaf' }, // T013.6 西府海棠——阔叶家族**第十九实例（花木族第六成员·苹果属第二例〔spectabilis 同构参数面首消费〕+ 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵 + 近圆瓣短爪——朵级 SDF 改写位〕+ 粉系主花色首例〔蕾 carmine→开浅粉外深内浅瓣内径向双色——族内首个开瓣自身双色〕+ 花叶同放双卡 cerasifera 型第三例 + heightDomain 逐槽体量域机制复制第三例〔窄冠直立 w/h 0.7–0.9 族内最矮端 2.5–5m〕+ 树皮第 19 语言 spectabilis 变体直接复制〔灰褐平滑——不立新号〕）**（蔷薇科苹果属落叶小乔木〔杂交种〕按家族形态域归 broadleaf——直立椭圆窄冠 ⊂ 阔叶参数域〔连续参数域承载不立新语言位〕+ 团簇卡/heightDomain = 资产侧语言位〔013.1 裁定同构第六例，零契约级结构需求〕；长季绿叶满冠 + 花季花叶同放混布双形态卡 = cerasifera 镜像语义第三例，记档见资产模块头）
  asset_tree_lagerstroemia: { category: 'plant', family: 'broadleaf' }, // T013.7 紫薇——阔叶家族**第二十实例（花木族第七成员·千屈菜科首例〔族内首个非蔷薇科成员——跨科首例〕+ 夏花轴首例〔花期 6–9 月四源 vs 春花五成员——花期轴族内首次分化〕+ 圆锥序卡花型谱系第四式〔D36 分裂判据过——序轴 7–20cm 近金字塔多级密花 vs 短轴聚簇三式〕+ 六瓣皱波首变〔瓣数 5→6 + 全瓣面皱缩 + 长爪域 1/3–1/2 + 蕊显性建账 + 心深缘浅径向双色——方向翻转第二例〕+ 花叶同放双卡 cerasifera 型第四例〔花外缘层语义〕+ 紫端花色首例〔谱系链第八点——族内首个蓝通道主导花色 B−R ≥ +6〕+ 皮第 4 语言同系变体冷灰域〔平滑 + 薄片剥落斑驳——不立第 20 新号〕+ 干 twist 轴连续参数域 + heightDomain 逐槽体量域机制复制第四例〔≤7m 域宽 slot-0 ≈4.2m〕）**（千屈菜科紫薇属落叶小乔木按家族形态域归 broadleaf——卵圆-圆头工程档 ⊂ 阔叶参数域〔连续参数域承载不立新语言位〕+ 圆锥序卡/heightDomain = 资产侧语言位〔013.1 裁定同构第七例，零契约级结构需求〕；长季绿叶满冠 + 夏季花叶同放混布双形态卡 = cerasifera 镜像语义第四例，记档见资产模块头）
  asset_tree_osmanthus: { category: 'plant', family: 'broadleaf' }, // T013.8 桂花——阔叶家族**第二十一实例（花木族第八成员·§3 原批末位：木犀科首例〔族内第三科——蔷薇科六 + 千屈菜科一 + 木犀科一；与库内女贞 ligustrum 同科异属跨族对位〕+ 秋花轴首例〔花期 9–10 月六源 vs 春花五成员 + 夏花紫薇——花期轴族内第三点集齐春秋夏〕+ 常绿花木首例〔前七成员全落叶——常绿 + 秋花 ⇒ 花期满冠成叶必然，双卡语义新输入〕+ 花冠 4 裂第三值〔5/6 后〕+ 腋生簇布局语言第四式〔挂点侧——叶腋位簇，vs 顶生圆锥/枝端聚簇/点阵悬垂/贴枝竖卡/腋生列单生〕+ 花极小亚像素档〔花冠 3–4mm 族内最小端——朵级统计承载〕+ 香花身份视觉代理〔香味 = 非视觉介质，代理上移簇级/冠级记档〕+ 谱系链第九点淡黄-金黄系首例〔族内首黄端——白/粉/紫三带外新带〕+ 皮第 19 语言同系变体跨属第三例 + 对生叶序全档科征〔Oleaceae——fraxinus/ligustrum 同科同档〕+ heightDomain 逐槽体量域机制复制第五例〔3–5(–10)m 域宽 slot-0 ≈5.0m〕）**（木犀科木犀属常绿乔木或灌木〔公园单干口径 = 任务书准入裁定，灌木多干态域外记档〕按家族形态域归 broadleaf——圆头-浓密工程档 ⊂ 阔叶参数域〔连续参数域承载不立新语言位〕+ 腋生花簇卡/heightDomain = 资产侧语言位〔013.1 裁定同构第八例，零契约级结构需求〕；长季常绿深绿满冠〔常绿身份卡〕+ 秋季花叶同放混布双形态卡 = cerasifera 镜像语义第五例，记档见资产模块头）
  asset_shrub_euonymus: { category: 'plant', family: 'shrub' }, // T014.1 冬青卫矛——**灌木家族第一实例/首例（shrub family 计数 0→1——T022 预留值首消费者，014.1 待裁决位 8）**（卫矛科卫矛属常绿灌木〔FRPS 45(3):14 正名冬青卫矛、苗木通名大叶黄杨——非黄杨科口径钉死本种〕按家族形态域归 **shrub**——多干丛生 + 近地面密生 + 低矮体量域 [0.6, 2.2]m 的木本生活型 = 灌木形态域〔014.1 Step 1 裁定 2/3：ShrubShapeProfile 草案第一实例 D37.2 + 多干基盘丛发射骨架 = 新结构语言身份轴首证——vs 阔叶单干 leader 椭球密度场三处正交〕；修剪双形消费语义〔default 自然圆丛 ∥ clipped 修剪几何球 = presetSplitsGeometry 结构级变体〕+ aurea/albo 材质级变体卡〔金边/银边 FRPS 两变型正列〕+ 卫矛科首例 + 对生叶序跨科第四例〔Oleaceae→Celastraceae〕+ 花果双不建模〔花 Insignificant/果 Showy 但亚像素——灌木族果卡线候选首位归族门〕+ 皮语言不立号〔首例——多干灌木皮面可见度低 + 谱系 Unknown〕，记档见资产模块头）
  asset_shrub_pittosporum: { category: 'plant', family: 'shrub' }, // T014.2 海桐——**灌木家族第二实例（shrub family 计数 1→2——第二消费者，014.2 契约转正例）**（海桐科海桐属常绿灌木或小乔木〔FRPS 35(2):6 条目 3 正名海桐——历史异名 *Evonymus tobira* 与 014.1 冬青卫矛无实质亲缘记档防混〕按家族形态域归 **shrub**——多干丛生 + 近地面密生 + 低矮体量域的木本生活型 = 灌木形态域〔ShrubShapeProfile **契约定稿态**〔D37.2 六步——51/51 全消费零字段增删 + 两 doc 泛化，草案→定稿 2026-10-05〕增量消费例：多干基盘丛发射骨架 euonymus 整体复制 + 轮盘簇卡〔挂点律差分承重——枝顶假轮盘聚顶四源 + sympodial 合轴机理〕〕；**灌木族首例观花常绿灌木**〔blossom 双卡 cerasifera 型第六例花叶同放——Showy 白花 + 白→乳黄转色双色场族内新读向〕+ variegata 银边材质级变体卡〔'Variegatum'/'Variegata' 双源〕+ 海桐科首例 + **南北绿篱语义互补**〔euonymus 北方/全国主力 ↔ pittosporum 南方/滨海主力〕+ 果不建模〔蒴果红籽亚像素——灌木族果卡线候选第三数据点归族门〕+ 香零代理〔花簇即芳香视觉载体——裁定 6〕+ 皮语言不立号第二例维持〔枝龄 v 域门控色分置 euonymus 首例法第二消费者〕，记档见资产模块头）
  asset_shrub_viburnum: { category: 'plant', family: 'shrub' }, // T014.3 珊瑚树——**灌木家族第三实例（shrub family 计数 2→3——第三消费者，契约定稿后首个纯消费成员：51/51 零字段增删的第三例验证〔任务书待裁决位 10〕）**（荚蒾科荚蒾属常绿灌木或小乔木〔FRPS 72:56 条目 35 正名珊瑚树/早禾树；科口径三源记档 FRPS Caprifoliaceae ｜ FOC Adoxaceae ｜ 现行接受 Viburnaceae——命名位〕按家族形态域归 **shrub**——多干丛生 + 近地面密生 + 木本生活型 = 灌木形态域〔ShrubShapeProfile 定稿态**纯消费第三例**——零字段增删/改名/类型变化〕；**族内唯一 FRPS 点名城市绿篱种**〔「尤其适合于城市作绿篱或园景丛植」awabuki 段用途直句〕+ **荚蒾属首例 + 3–6m 大体量宽幅首例**〔NC State 宽 ≥ 高——envelopeWidthRatio ≥1 族内首例宽幅 slot-0 锚 4.5m 族内最高〕+ 防火绿篱语义〔柳州政府直句 + FRPS 抗污染句——meta 记档不建视觉位，裁定 7〕+ 对生大叶对列卡**同语言第二成员**〔euonymus 挂点律同族同类——恒对生整枝连续四源；K12→K8 大叶负调档〕+ 圆锥序卡**跨族第二消费者**〔lagerstroemia 同型——宽尖塔锥形比改写〕+ 白→黄白同簇转色 age 场〔pittosporum 先例对位第二例〕+ blossom 双卡〔花叶同放混布——L4 末级满门 + 裸枝内浓外稀〕+ 果不建模〔NC State「Non-showy」权威——果卡线第四数据点不支持开线归族门〕+ 皮语言不立号第三例维持〔枝龄 v 域门控第三消费者——FOC 三段谱系两端twig绿红/oldStem灰褐〕，记档见资产模块头）
  asset_shrub_nandina: { category: 'plant', family: 'shrub' }, // T014.4 南天竹——**灌木家族第四实例（shrub family 计数 3→4——第四消费者，定稿后第二纯消费成员：51/51 零字段增删的第四例验证〔任务书待裁决位 10〕）**（小檗科南天竹属常绿小灌木〔FRPS 29:52 条目 1 正名南天竹/蓝田竹/红天竺——**单种属**〔FRPS 属级「仅有1种」+ FOC「One species」双志书直证——属即种身份锚〕；科口径 Berberidaceae 六端点现行一致〔APG 未拆科记档〕〕按家族形态域归 **shrub**——多干丛生 + 木本生活型 + 体量域 [0.9, 2.4]m 的灌木形态域〔ShrubShapeProfile 定稿态**纯消费第二例**——零字段增删/改名/类型变化〕；**族内唯一志书级丛生直句**〔「茎常丛生而少分枝」FRPS——cane 型疏朗丛 + levels 短链 2 级 + 首过渡 0.42 高位「上部叶冠 + 下部裸茎」二段剪影〕+ **复叶语言族内首例**〔三回羽状复叶 1 卡 = 1 整叶——koe 跨族先例承接第三消费者〕+ **观叶首例**〔绿→秋冬红季相——族内首例观叶造型灌木，autumn id 卡 T024 域承接〕+ **果卡线开线首例**〔红果 Showy + 经冬不落 + 秋冬果期三判据全过——NC State「Non-showy」型否定句先例的反转首例〕+ 石景配植/庭院造型/色带消费位〔昆明局政府源〕+ 皮语言不立号第四例维持〔前提反转记档——cane 疏朗丛皮面可见度高〕，记档见资产模块头）
  asset_shrub_hibiscus: { category: 'plant', family: 'shrub' }, // T014.5 木槿——**灌木家族第五实例（shrub family 计数 4→5——第五消费者，定稿后第三纯消费成员：51/51 零字段增删的第五例验证〔任务书待裁决位 10〕）**（锦葵科 **Malvaceae s.l.**〔APG 广义——含原梧桐科/椴树科/木棉科合并单系〕木槿属落叶直立灌木〔FRPS 49(2):75 正名木槿——俗名链「朝开暮落花/喇叭花/篱障花」多锚身份〕按家族形态域归 **shrub**——多干直立开张 + 木本生活型 + 体量域 [2.4, 4.0]m 中大灌木段的灌木形态域〔ShrubShapeProfile 定稿态**纯消费第三例**——零字段增删/改名/类型变化〕；**族内观花子域首例**〔朵级腋生花卡三判据全过：Showy Morton 直句 + 7–10 月长窗身份季 + 族内首例观花/T013 谱系朵级大花档 5–8cm 真比例直绘——观花资产 default 即身份卡〕+ **落叶灌木首例**〔前四全常绿——季相结构差分；无 autumn/winter 卡记档归族门〕+ **夏花轴灌木首例**〔乔木侧 lagerstroemia 同轴先例〕+ **菱形 3 裂族内新叶形**〔互生单叶列卡——对列卡语言的互生改写〕+ 果不建模〔蒴果 12mm 无 Showy 正句——果卡线第六数据点：三判据法一致性再证〕+ 皮语言不立号第五例维持〔枝龄 v 域门控第五消费者——嫩枝灰黄绿 ↔ 老枝 Unknown 端〕，记档见资产模块头）
  asset_shrub_rosa: { category: 'plant', family: 'shrub' }, // T014.6 月季——**灌木家族第六实例（shrub family 计数 5→6——第六消费者，定稿后第四纯消费成员：51/51 零字段增删的第五轮验证〔任务书待裁决位 10〕）**（蔷薇科 Rosaceae 蔷薇属落叶直立灌木〔FRPS 37:422 正名月季花——俗名链「月月红/月月花」连续开花名称级直证；异名 R. sinica/nankinensis/indica auct.；种下三变种——原变种半重瓣至重瓣红粉白为身份主锚〕按家族形态域归 **shrub**——多干直立圆整 + 木本生活型 + 体量域 [1.0, 2.0]m 中小灌木段的灌木形态域〔ShrubShapeProfile 定稿态**纯消费第四例**——零字段增删/改名/类型变化〕；**族内观花子域第二例**〔朵级半重瓣花卡三判据全过：花即身份中国十大名花主代理裁定 + 连续花期 4–9 月六个月长窗身份季 + 「同茎逐茬连续开花」时序语义族内独有——花径 4–5cm 真比例第二例直绘；观花资产 default 即身份卡〕+ **蔷薇科灌木首例**〔与 T013 花木族蔷薇科乔木六成员跨族同科对位〕+ **连续花期轴语义第二式**〔「月月红」连续盛花统计态 vs 木槿朝开暮落逐日更替〕+ **奇数羽状复叶族内第二例**〔nandina 三回羽状后的一回 3–5 小叶粗档〕+ 皮刺不建模〔密度种内全域无典型档——皮刺线归族门候选记档〕+ 果不建模〔蔷薇果 1–2cm 无 Showy 字段——果卡线第七数据点维持不建链〕+ 皮语言不立号第六例维持〔枝龄三段 v 域门控第六式——红紫嫩端族内首例三段谱〕，记档见资产模块头）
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
  asset_seedstack: { category: 'dev' }, // DEV 管线验证资产：无族可归，不填 family / proceduralProfile
};

/** family → 唯一合法大类（配对约束表；Record 完整性 = 新增 family 值必须同步本表，编译期强制） */
const FAMILY_MAJOR: Record<AssetTaxonomyFamily, AssetTaxonomyCategory> = {
  broadleaf: 'plant',
  conifer: 'plant',
  shrub: 'plant',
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

  it('实测落带 + 跨资产程序键全局唯一：细模档包围盒落在声明带内（跨形态槽全枚举； minY = 0 贴地前提）；全部程序键零碰撞', () => {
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
          // 高度定义前提：原点 = 底面中心（minY = 0）
          expect(bb.min.y, `${meta.id} slot-${slot} minY 应为 0（贴地语义）`).toBeCloseTo(0, 5);
          const height = bb.max.y - bb.min.y;
          const width = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z);
          const h = profile.heightRange;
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
  }, 60000); // T011.2：香樟加入（8 槽 × High 实测构建）后越 5s 默认超时，提至 30s——断言语义零变化（celtis 测试同款先例）；2026-09-22：十树后全量满核并行下 30s 再饿超（隔离 12s 全绿——负载敏感非回归，011.10 机械加固先例同型），提至 60s
});
