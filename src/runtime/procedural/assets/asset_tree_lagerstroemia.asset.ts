/**
 * runtime/procedural/assets/asset_tree_lagerstroemia.asset —— 程序化植物资产：紫薇
 * （*Lagerstroemia indica* Linn.〔FRPS 52(2):94 条目 1「紫薇（唐书·百官志）」——别名行
 * 含「百日红（海南圃史）」「无皮树（灌囿草木识）」；FOC Vol.13 Lythraceae 条目 7；
 * **千屈菜科紫薇属落叶灌木或小乔木——族内首个非蔷薇科成员〔跨科首例〕**；乔木单干
 * 口径 = 任务书准入裁定〔公园中龄单干观花乔木〕，灌木多干态域外记档〕，T013.7
 * 阔叶家族**第二十实例**——**花木族第七成员：千屈菜科首例〔族内首个非蔷薇科〕+
 * 夏花轴首例〔花期 6–9 月四源 vs 春花五成员——花期轴族内首次分化〕+ 圆锥序卡
 * 花型谱系第四式〔D36 分裂判据过——序轴长 7–20cm 近金字塔多级密花 vs 短轴聚簇
 * 三式〕+ 六瓣皱波首变〔瓣数 5→6 + 全瓣面皱缩 + 长爪域 1/3–1/2 + 蕊显性建账 +
 * 心深缘浅径向双色〔方向与 micromalus 相反——径向渐变第二例翻转〕+ 皮第 4 语言
 * 同系变体冷灰域〔平滑 + 薄片剥落斑驳——不立第 20 新号〕**；方法复制自西府海棠
 * asset_tree_micromalus（**同构参数面直接模板**——色锚单源 profile 新先例直接复制
 * 〔LAGERSTROEMIA_PRESET_COLOR_ANCHORS 冻结导出〕+ 双卡人口组语法 + 顶生聚簇拓扑
 * + heightDomain 逐槽机制 + presetSplitsGeometry + rng 恒等设计〕+ 海棠花
 * asset_tree_spectabilis + 梅花 asset_tree_mume（heightDomain 逐槽机制首例）+ 紫叶李
 * asset_tree_cerasifera（卡位语义），公园单干中龄个体 ≈4.2m〔树高生产锚 ≤7m 双源
 * 承重——FRPS「高可达7米」＝ FOC "to 7 m tall"；**材质树高锚 4.2 预定（×0.23810
 * 写死）对账锚**〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 77138〔真流实测
 * ——通透 roll 存活计数随流值浮动，Structure 测试快照锁〕——骨架/干/簇位生成不读
 * preset，preset 只进「消费后映射」〔卡角色散列配比 + 径向分层阈值 + 尺寸域键控〕，
 * lagerstroemiaGeometry 模块头设计①②③），几何生成全部在 ./tree/lagerstroemia/
 * lagerstroemiaGeometry（五级递归分枝 + 锥度枝干 + **顶生聚簇卡簇**〔L5 枝端一簇
 * 倒序优先 + 外段近端候选让位 + L4 近端一位——**顶生序卡挂点**：圆锥花序顶生当年
 * 生枝端 Bean's 直句〕+ 冠内通透三规则 + 树皮近景微起伏〔第 4 语言同系变体冷灰域
 * ——平滑缓变浅浮雕基 + 剥落斑块弱起伏补层〕+ **干 twist 轴**〔「枝干多扭曲」FRPS
 * 原句直证——零 rng 连续参数域〕——家族方法整体复制）；紫薇算法细节：**双卡分源**
 * （default = 长季绿叶满冠〔叶卡 only 无地板——族 foliage 同型〕；blossom = 夏季
 * 花叶同放混布〔**圆锥序卡 0.55 花外缘层分层 + 成叶卡 0.40 + 裸枝 0.05**、无壳带
 * 地板——混布相配比阈值承载；成叶同域零键控〔夏花无幼叶相——vs micromalus 幼叶卡
 * 语义差异记档〕——卡人口表 LAGERSTROEMIA_CARD_POPULATIONS 键控、骨架/干/密度场
 * 共享）、**圆锥序卡新卡式**（1 卡 = 1 个顶生圆锥花序：序长域 0.10–0.19 × 宽/长
 * 0.55–0.70 锥形包络 + 25–40 朵/序 + 花径 3–4cm 四源档；竖直四边形 2 tri、法线
 * 水平〔方案 A 平移不变前提〕、方位轴确定性散列零 rng；序内主轴列/侧枝列梳/沿列
 * 团链/锥形包络/朵级六瓣 cos6θ 皱波全归 lagerstroemiaMaterials SDF 层）、**体量档
 * 差异轴**（heightDomain 逐槽第四例——slot-4 ≈3.6 / slot-5 ≈4.9〔≤7m 生产锚域宽
 * 的槽内展开〕）、**皮第 4 语言同系变体冷灰域**（平滑缓变浅浮雕基 0.011/{3,5}/
 * drift 3 + 剥落斑块弱起伏补层；基色冷灰 #908d86 + 剥落双色斑 exfoliateLight/
 * exfoliateDark 归 3b 材质）、**果不建模第七例**（三判据全否——蒴果 1–1.3cm 亚像素
 * + 花果同窗张力记档归任务书；零果字段）——全部数值依据
 * docs/research/lagerstroemia-reference.md Spec 1.0（主代理 D38 采样终审通过
 * 2026-10-03 零修正），逐字段注释见 ./tree/lagerstroemia/lagerstroemiaShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第二十实例
 * （+ 资产侧 LagerstroemiaShapeProfile 扩展：heightDomain 逐槽体量域——mume/
 * spectabilis/micromalus 机制链第四例）；build 内做 morphSeed → slot → profile
 * 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_tree_lagerstroemia', 0)——与 ProceduralSourceCache 传入值逐位一致：无参
 * 路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈4.2m 高（树高生产锚 ≤7m 双源承重——
 * **材质树高锚 4.2 预定对账：slot-0 实测涌现 4.183/4.241（default/blossom）偏差
 * −0.4%/+1.0% ⊂ ±2% 一次锚准，零校准轮**；两卡差 = 花序卡 0.10–0.19 序长 > 叶卡
 * 竖向分量的卡尖上伸带——双卡锚带窗 0.058m ≤ 0.15 硬约束由序卡长上界 0.19 收档
 * 承载）；8 槽带 3.667–4.961m 高 / 3.604–4.533m 宽（proceduralProfile 全槽实测
 * 带，双卡合读，2026-10-04 Step 3c 探针）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/lagerstroemia/
 * lagerstroemiaMaterials——3b 已收口〔合并对账①② 2026-10-04〕；冻结签名
 * 〔冻结接口⑤——spectabilis/micromalus 同构 (level, preset) 序〕：
 * createLagerstroemiaCanopyMaterial(level, preset) / createLagerstroemiaBarkMaterial
 * (level) / createLagerstroemiaCanopyDepthMaterial(level)）：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 22402 恒等口径）—— createLagerstroemia
 *        BarkMaterial(level)：**第 4 语言同系变体冷灰域（不立第 20 新号）**（基色
 *        #908d86 灰褐〔**LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bark——profile 单源
 *        import，冻结接口①〕+ 平滑主态零纹带零皮孔 + 剥落斑灰白 #b5b2aa × 内皮褐
 *        #7a7268 双色域〔NC State 剥落并载句 + 「无皮树」民俗名侧证〕+ 斑块密度随
 *        干径门控中龄弱档 ×0.62 + 斑缘缝暗 + 小枝绿转微红两档——geometry 只管平滑
 *        缓变 + 斑块微高差弱浮雕；uv = 环向 θ/2π × 弧长 ×0.5〔组 0 私有域〕）
 *      1 冠卡（圆锥序卡 + 成叶卡——圆锥序卡入卡组：v 域自 v=0 起与皮管弧长域不可同
 *        材质共存，族先例同款组归属）—— createLagerstroemiaCanopyMaterial(level,
 *        preset)：**按 uv v 域分流**——花序卡域 v∈[0.0,6.0) 圆锥序 SDF（**主轴列 +
 *        侧枝列梳 + 沿列团链 + 锥形包络**〔花型谱系第四式三层结构〕+ 朵级六瓣
 *        cos6θ + 全瓣面皱缩双载波 + 长爪域两段 + 蕊显性域层 18θ 药点 fringe +
 *        **心深缘浅朵内径向双色**〔rdl 0 = 朵心 #c8bedc 深 → 1 = 瓣缘 #e1deeb 浅
 *        ——方向与 micromalus 相反记档〕+ 蕾深 mauve #b5a3cf 绝对混合 + 序轴绿褐
 *        细位——横向重建方案 A s = dot(风前 position, 卡水平轴)/0.090625〔序卡宽
 *        域中值 = LAGERSTROEMIA_PANICLE_CARD 单源派生，合并对账②收口〕；vTreePos/
 *        vCardNrm 同名同值接线；**无新顶点属性**〔rdl 纯 SDF 派生——vs micromalus
 *        aPetalRadial 顶点属性先例〕）/ 叶卡域 v∈[6.0,7.0) 叶 SDF（ligustrum 对位
 *        复制 + 倒卵端变幅 + **零载波全缘三档同串**〔档位坍缩先例〕+ 微凹端弱表达
 *        ~38% 门控 + 成叶中绿 #55924d——default 成叶与 blossom 成叶共用域零键控
 *        〔夏花无幼叶相〕）+ **preset 双路由**（blossom 全域〔圆锥序 + 成叶〕/
 *        default 叶域 only〔花域分支不编译——program 更瘦〕）+ 风动（aSeed 整树
 *        缓摆 + aBend 快颤两档 uv.y 域路由——**花序卡快颤中档**〔序轴硬无长梗：
 *        16–24 rad/s × ≤5mm，vs micromalus 花簇卡长梗摆幅放大档〕/ 叶卡中频中幅
 *        常档；树高锚 4.2 ×0.23810 与本表实测锚对账——**3c 探针复核 −0.4%/+1.0%
 *        ⊂ ±2% 一次锚准带零校准轮**）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createLagerstroemiaCanopyDepthMaterial(level)（档位匹配；**三档
 *      GLSL 恒等档位坍缩 void level**——叶 SDF 单串 + 花域 SIMPLE 三档同体，影
 *      texel ~16cm 下朵级不可辨；SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；不随卡分叉——v 域双分支恒在，Runtime 跨卡共享一份
 *      深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1)，同卡 6 顶点同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；
 *      皮组恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4
 *      注入，几何零提供）；aCrownQ = 远景 canopy 代理卡属性（共享
 *      BroadleafCanopyProxy——3c 域，本树几何不涉及——族先例同构记档）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true，第七消费者）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生
 *      支持）；**两卡 geometry 不同**（default 绿叶满冠卡人口 vs blossom 花叶混布
 *      卡人口——双卡分源几何），T013.1 3c 修复机制直接复用：ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（族先例同款记档——非阻塞：default = 长季绿叶满冠正是散布背景主用例）。
 * **色锚八值三处同源（冻结接口①——派遣简报冻结八值 + 命名；单源在 profile
 *      lagerstroemiaShapeProfile.LAGERSTROEMIA_PRESET_COLOR_ANCHORS——micromalus
 *      第三种 DAG 直接复制：纯数据 profile 单源，无循环 import 风险）↔
 *      lagerstroemiaMaterials 配方（3b 自 profile import 消费——测试锁双源恒等）↔
 *      3c BROADLEAF_CANOPY_CROWN_PRESETS 紫端花相冠行（经本导出锚定——crownBlossom
 *      #cbbfd4）；冠变干不变：两卡干/骨架/皮相同渲（第 4 语言冷灰变体），远景
 *      canopy 冠色随卡（default 绿冠 #55924d / blossom 紫粉混相冠 #cbbfd4——**谱系
 *      链第八点紫端首例：族内首个蓝通道主导花色 B−R ≥ +6**）。**注册面零手写
 *      十六进制**：本表 swatch 自色锚导出派生（hexOf 工具——八值色锚不双写）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      六瓣 cos6θ/全瓣面皱缩/长爪/蕊显性/心深缘浅/蕾开时相/序轴绿褐（归材质 SDF）、
 *      倒卵端变幅/微凹端/零载波全缘/透射/两面色差（归材质 SDF）、剥落斑双色/门控/
 *      小枝绿红端（归材质 3b）、小枝四棱翅状（近景亚像素弱表达位记档不承重——横
 *      截面属性归几何侧缺口候选⑤）、果（蒴果 1–1.3cm 紫黑室背开裂 9–12 月——三判据
 *      不建模第七例 + **花果同窗张力记档〔族内首见：果相 ≠ 秋相第三卡而是「盛夏并
 *      季卡」新语义——果卡线族门候选清单关键输入〕**）、秋相红叶（双源弱——辅位
 *      记档）、芳香（无源）、银薇 f. alba 白花变型/园艺品种群色域/大花紫薇
 *      L. speciosa〔后续扩充池成员〕/美国杂交品种群/灌木多干修剪态（口径排除域外
 *      或记档）——详见 lagerstroemiaShapeProfile 模块头。
 * LOD（T013.7 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 lagerstroemiaGeometry
 *      模块头；Low 壳卡〔default 恒绿叶壳 / blossom 逐簇混布壳——族先例同法〕），
 *      材质档位变体与 customProgramCacheKey 档位唯一在 lagerstroemiaMaterials（3b）；
 *      levels 声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——lagerstroemiaGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-04
 *      Step 3c 探针——逐槽 heightDomain/cwr 回调记档见 lagerstroemiaShapeProfile
 *      各槽注释）：High 总面 **26670–29674**（default 26670–29674 / blossom
 *      26857–29262；slot-0 default 皮 22402 + 叶卡 3015×2 = **28432** / blossom
 *      皮 22402 + 花序卡 1627×2 + 成叶卡 1242×2 = **28140**〔bare 146 不发射〕；
 *      皮恒 22402——结构性上限 38602〔皮 + 8100 候选 × 2，100% 存活最坏情形〕≤
 *      家族行 40000 的结构性保证见 profile 模块头算术摘要）；Mid 总面 **6990–8480**
 *      （slot-0 皮 4854 + 卡 3022/2868）；Low 总面 **1746–2022**（slot-0 皮 330 +
 *      壳卡 1568——归账随卡：default 恒绿叶壳 / blossom 逐簇混布壳）；rng 消费
 *      slot-0 三档 × 双卡真流恒等 **77138**（快照锁——Structure 测试；通透 roll
 *      计数随流值浮动，跨槽随保留簇数浮动〔家族机制〕）；minY 三档全 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildLagerstroemiaGeometry } from '../tree/lagerstroemia/lagerstroemiaGeometry';
import { LAGERSTROEMIA_SHAPE_PROFILES, LAGERSTROEMIA_PRESET_COLOR_ANCHORS } from '../tree/lagerstroemia/lagerstroemiaShapeProfile';
import type { LagerstroemiaPresetId } from '../tree/lagerstroemia/lagerstroemiaShapeProfile';
import {
  createLagerstroemiaBarkMaterial,
  createLagerstroemiaCanopyDepthMaterial,
  createLagerstroemiaCanopyMaterial,
} from '../tree/lagerstroemia/lagerstroemiaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面零手写十六进制——冻结接口①的单源纪律：
 *  本表 swatch / 3b 配方 / 3c CROWN_PRESETS 全部经 LAGERSTROEMIA_PRESET_COLOR_ANCHORS
 *  消费，八值不双写——micromalus 第三种 DAG 直接复制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_lagerstroemia',
  name: '紫薇',
  category: 'plant',
  tags: ['植物', '树', '紫薇', '观花', '夏花', '千屈菜科', '圆锥花序', '六瓣', '紫花', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.7 八槽形态向量全量交付——体量档差异轴含逐槽 heightDomain）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十九先例量级（D13 无新增依赖）
  triangleCount: 28432, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 22402 恒定 + 叶卡 3015×2 = 28432——2026-10-04 Step 3c 探针终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy
  // → Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**紫端花相冠行**（BROADLEAF_CANOPY_CROWN_PRESETS 加行 + CANOPY_SPECIES
  // 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——族先例同款时序；crownBlossom
  // #cbbfd4 经 LAGERSTROEMIA_PRESET_COLOR_ANCHORS 锚定——冻结接口①）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第二十实例（tree/broadleaf/，T010.1；千屈菜科紫薇属落叶小乔木按家族形态域归 broadleaf——观花/圆锥序卡/夏花轴为语言轴非形态域分类轴（013.1 裁定同构：卵圆-圆头冠 ⊂ 阔叶参数域 + 圆锥序卡/heightDomain = 资产侧语言位，零契约级结构需求——族内首个非蔷薇科成员同判不另立形态域行）
  // 色卡（T013.7 双卡——花叶同放型 cerasifera 型第四例：卡 = 形态语义卡（几何分源）非纯
  // 色卡）：default = 长季·绿叶满冠（#55924d 成叶中绿 = LAGERSTROEMIA_PRESET_COLOR_
  // ANCHORS.leaf 单源派生【工程档——三志书成叶色文字缺口中绿定档 + 全仓冠色零碰撞】；
  // blossom 成叶与 default 共用域——夏花无幼叶相零键控）/ blossom = 花季·花叶同放
  // （#cbbfd4 远距混相紫粉端 = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom 单源
  // 派生——**谱系链第八点紫端首例：族内首个蓝通道主导花色 B−R +9**；圆锥序紫红花
  // 外缘层 + 绿叶冠内透现读向；近景开瓣三端锚 petalEdge #e1deeb / petalCore #c8bedc /
  // bud #b5a3cf 归 3b SDF 域）。冠变干不变：两卡干/骨架/皮相同渲（第 4 语言冷灰变体
  // #908d86），远景 canopy 冠色随卡（绿冠 / 紫粉混相冠 #cbbfd4）；物种表行〔风动/
  // 变奏/干柱色转录〕随 3c 回填（metasequoia「3a 先锁色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '长季·绿叶满冠', swatch: hexOf(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf) },
    { id: 'blossom', label: '花季·花叶同放', swatch: hexOf(LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom) },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第七消费者，仅此
  // 一处）：两卡 geometry 不同（default 绿叶满冠 vs blossom 花叶混布）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.7 Step 3c 探针 2026-10-04：
    // h 3.667–4.961 / w 3.604–4.533——双卡合读）。物种锚 slot-0 **4.183/4.241m 高**
    // （树高生产锚 ≤7m 双源承重——公园单干中龄典型带 3–5m 中值偏上 4.2 预定锚——
    // **偏差 −0.4%/+1.0% ⊂ ±2% 材质锚带一次锚准，零校准轮**；两卡差 = 花序卡
    // 0.10–0.19 序长 > 叶卡竖向分量的卡尖上伸带——双卡锚带窗 0.058m ≤ 0.15 硬约束；
    // 族内对照 micromalus 3.8 / persica 4.9 / mume 5.5 / spectabilis 6.0——紫薇
    // 4.2m 级小乔木中体量端）；体量差异轴 slot-4 ≈3.67 / slot-5 ≈4.96（≤7m 生产锚
    // 域宽的槽内展开——heightDomain 机制第四例）；w/h 涌现带 ⊂ 工程档 [0.85, 1.05]
    // （卵圆-圆头——冠形 Unknown 工程定档，ShapeSlots 测试锁）
    heightRange: { min: 3.6, max: 5.0 },
    widthRange: { min: 3.6, max: 4.6 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.7 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十九先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return LAGERSTROEMIA_SHAPE_PROFILES[Math.min(slot, LAGERSTROEMIA_SHAPE_PROFILES.length - 1)]!;
  }
  return LAGERSTROEMIA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.7 双卡分源——花叶同放型 cerasifera 型第四例）：
  // **进几何路由**（default = 绿叶满冠卡人口 / blossom = 夏花花叶同放混布卡人口——
  // geometry 随卡分源，D19.2 结构级变体语义）+ 冠卡材质次参（冻结签名 (level,
  // preset)——族内一致序；default 花域分支不编译）；未知卡 id 回退 default（值域校验
  // 归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: LagerstroemiaPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildLagerstroemiaGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createLagerstroemiaBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；圆锥序卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createLagerstroemiaCanopyMaterial(level, preset); // 组 1（花序卡域 v∈[0,6) + 成叶域 v∈[6,7) 按域分流；default 卡花域分支不编译——3b 已收口配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，族内先例同款；三档 GLSL 恒等
  // 档位坍缩 void level，键仍分档）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createLagerstroemiaCanopyDepthMaterial(level),
  };
}
