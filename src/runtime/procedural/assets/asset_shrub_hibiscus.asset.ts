/**
 * runtime/procedural/assets/asset_shrub_hibiscus —— 程序化植物资产：木槿
 * （*Hibiscus syriacus* L.〔FRPS 49(2):75 正名木槿——锦葵科 Malvaceae **s.l.**
 * 〔APG 广义——含原梧桐科/椴树科/木棉科合并单系〕木槿属 ~200 种中国 24 种；俗名
 * 链：**朝开暮落花**〔花相时效名称级直证——单朵仅开一日〕/ 喇叭花〔花冠钟状喇叭
 * 形〕/ 篱障花〔「主供园林观赏用，或作绿篱材料」FRPS 直句〕，**落叶直立灌木**），
 * T014.5 灌木族**第五成员**——**族内观花子域首例**（朵级腋生花卡〔单生枝端叶腋
 * 间 FRPS + Showy Morton 直句 + 7–10 月长窗身份季三判据全过——观花语言沿 T013
 * 谱系朵级大花档承接：5 瓣 cos5θ 正确链 + 中央蕊柱 + 瓣内面基部洋红径向双色
 * 〔f. amplissimus 锚〕+ 纸质瓣缘〕）+ **落叶灌木首例**（前四成员全常绿——季相
 * 结构差分；无 autumn/winter 卡：裸枝冬态与黄叶秋相均非身份级色征，裁定 6 记档
 * 归族门）+ **夏花轴灌木首例**（花期 7–10 月盛夏——乔木侧 lagerstroemia 同轴
 * 先例）+ **菱形裂叶族内新叶形**（菱形至三角状卵形、中部以上常 3 裂、不整齐齿
 * 缘、先端钝——对列卡语言的互生改写〔黄金角单侧螺旋序列——nandina 互生螺旋
 * 相位复用〕）。方法复制自 nandina asset_shrub_nandina（**主参照——同族最近先例
 * **：入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 + LOD
 * 三档 + 资产模块头账目口径），消费造型档密丛盛花中龄个体 ≈2.6m〔Spec 消费摘要
 * 体量域 2.4–4m〔8–12ft 五源 Verified〕中位段——中大灌木段；w/h 0.84 ⊂ 带
 * [0.75, 1.0]〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等 **36948**
 * 〔slot-0 三档 × 双卡六组合真流实测——骨架/干/枝/簇位/叶位/花位候选生成不读
 * preset，preset 只进「消费后映射」〔default L4 保留簇候选末位 j = K−1 → 朵级
 * 腋生花卡 ∥ foliage 恒全叶卡——花路由结构性关闭，hibiscusGeometry 模块头设计
 * ①②③〕），几何生成全部在 ./tree/hibiscus/hibiscusGeometry（多干基盘丛发射
 * 骨架〔6 干 4 级链 + 首过渡 ts 0.38 上中位——直立开张 vase 谱系中位〕+ 互生
 * 单叶列卡/朵级腋生花卡双卡语言 + 三域卡组 v 域 + 通透过滤 + minY 精确贴地）；
 * 全部数值依据 docs/research/hibiscus-reference.md Spec **@1.0**（主代理 D38
 * 终审 2026-10-07 零修正：承重锚三轮独立检索交叉 + 照片三槽环境受限未执行
 * 〔株型读向英文五源文本锚承重〕），逐字段注释见 ./tree/hibiscus/
 * hibiscusShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 = 灌木
 * 家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后第三纯消费成员**——
 * 51/51 逐字段消费零字段增删/改名/类型变化，稳定性第四轮续证〔014.2 定稿复核
 * + 014.3/014.4 纯消费两例 + 014.3 起本例续证——4 级链全默认 + 腋生花位挂点
 * 派生 + 互生单叶列卡全为契约内参数位，零 D31.2〕）；build 内做 morphSeed →
 * slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共
 * 签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_hibiscus', 0)——与 ProceduralSourceCache 传入值
 * 逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：**消费主档 2.4–4m × 直立开张**（8–12ft × 6–10ft 五源 +
 * multi-stemmed, upright spreading / vase-shaped [3][5][8]——w/h 0.75–1.0 带
 * 内不越带〔与 nandina 越带例对位——任务书裁定 7〕）；8 槽实测带（双卡合读，
 * High 档，Step 3a 探针 2026-10-07〔endR 倒挂修复轮复测〕）高 **2.69–3.93m** /
 * 宽 **2.09–3.81m**（体量序涌现面成立；slot-0 锚涌现 2.668 ⊂ 锚 2.6 ±10%
 * 宽带）；**涌现 w/h 0.68–1.02 记档带**（直立端 slot-1 0.72 / 偏丛端 slot-3
 * 0.68 下探与开张端 slot-2 1.02 上探为端点槽涌现，Step 4 像素判读取舍记档——
 * envelopeWidthRatio 仅密度场参考系，物理冠幅 = 干姿 + 枝级外拱 + 中卡外伸
 * 共构〔四先例同型〕）；**M14 机位档**（族内第五档位——2.6m 主体 @14m ≈ 5.4×
 * 族视角比，任务书裁定 7；VIEW_TARGET_Y 定档归 3c——丛心中点 1.3 落位）；原点
 * = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/hibiscus/
 * hibiscusMaterials——**3b 交付 + 合并对账收口 2026-10-07**：buildHibiscus
 * Materials(level, preset) 单入口三件套 { bark; canopy; canopyDepth } + 色锚
 * 单源 HIBISCUS_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结——3b/注册面
 * import 消费，本表 swatch 与 3c CROWN_PRESETS 均自该导出，零手写十六进制〕；
 * 按 uv v 域三域分流〔**族内三域卡组第五数据点**：叶域 v ∈ [0.0, 2.97]（u =
 * 卡内横向 0–1 空间坐标——014.1 修复轮族契约）/ 花域 v ∈ [3.0, 5.95]（u =
 * 逐卡相位——花木族花/果卡契约，横向空间坐标由方案 A 位置投影重建，**归一分
 * 母 = 几何侧冻结导出 HIBISCUS_FLOWER_CARD_W_MID = 0.065**〔hibiscusGeometry
 * 单源——3b import 消费禁硬编码，合并对账项①已收口〕）/ 皮域 v ∈ [6.0, 6.97]
 * （逐管归一弧长——**枝龄 v 域门控**：嫩枝灰黄绿 twigColor〔「嫩枝密被黄色
 * 星状绒毛」FRPS 直句〕↔ 老干灰褐 oldStemColor〔Spec Unknown 端工程设定〕，
 * import ANCHORS.twig/oldStem 单源禁手写）；域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3252 恒等口径）—— bark 件：
 *        **皮语言不立号第五例维持**（裁定 8——密丛皮面可见度中档：族内若开皮
 *        线本种非首位；两段谱系由枝龄 v 域门控两端承载，嫩枝毛面微糙归 3b 细
 *        节位；**bark 配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（互生单叶列卡 + 朵级腋生花卡〔default〕——三域卡组）—— canopy
 *        件：叶 SDF（**互生单叶列卡族内首例式**：黄金角互生螺旋单侧序列 + 菱形
 *        至三角状卵形包络〔中上部两缺刻三裂中档——裂深 0.05–0.34 逐叶变奏〕+
 *        不整齐齿缺缘载波 42.73〔**齿语第三档**——逐齿幅值变奏 vs euonymus 均
 *        一钝齿 / viburnum 均一浅波〕+ 掌状脉色层〔锦葵科菱形裂叶读向〕+ 两面
 *        色差零编造〔叶背 Unknown absence 锁〕+ 背光透射）+ 花 SDF（**族内观
 *        花子域首例**：朵位点阵 + 5 瓣 cos5θ 正确链〔z⁵〕+ 中央蕊柱乳黄 + 顶
 *        柱头 + 瓣内面基部洋红径向双色 + **四端点花色谱统计谱**〔白/淡粉红/淡
 *        紫/紫红——aLeafRand 宿主〕+ 纸质瓣缘微皱〔cos5θ 谐波恒等式导出〕+
 *        **真比例直绘**〔物理花径 ≈5.5–5.9cm ⊂ 5–8cm 带中段——族内首例真比例
 *        朵级卡〕）+ 风动（aSeed 整丛缓摆〔中大灌木档 0.024〕+ aBend 卡级两档
 *        v 域路由——**花卡高频低幅快颤档**〔纸质轻瓣〕）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；花卡 uv.u 与 aLeafRand 同
 *      值双消费〔相位 + 花色谱统计谱一源〕；皮组恒 0）、aBend（风动摆幅权重，
 *      卡内根→尖非降——两卡种同公式，**花卡面卡契约实值**；皮组恒 0）；aSeed
 *      = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；vTreePos/vCardNrm
 *      = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset
 *      进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；
 *      **default/foliage 两卡 geometry 不同**（default 叶 + 花混布人口 vs foliage
 *      全叶人口——卡内容分源；yedoensis/persica/mume 型 'foliage' id 域〔T024〕
 *      第三消费者〔乔木双例后灌木首例〕，pittosporum/viburnum/nandina 结构级
 *      分源第四数据点），ProceduralSourceCache 读 presetSplitsGeometry 令共享
 *      键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。
 *      散布路径 provideSource 不携 preset → 散布实例恒 default 卡（族先例同款
 *      记档——非阻塞：default = 盛花绿叶同放正是观花资产散布背景主用例〔观花
 *      身份资产 default 即身份卡——任务书裁定 2〕）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 HIBISCUS_PRESET_COLOR_ANCHORS 消费〔单源在 profile
 *      ——Step 2 冻结 + 合并对账项②收口：profile 数值集胜出〕，色值零双写零
 *      手写十六进制）**：default = 盛花·淡紫粉紫满丛（**#c9bdd1** = crownBlossom
 *      淡紫粉花 × 浓绿叶的远距混相端〔(201,189,209) B−R = +8 紫端——花色谱
 *      淡紫/粉紫主位的远读混相统计态；观花资产 default 即身份卡〕——**CROWN_
 *      PRESETS default 行同源**〔3c 接线——裁定 9 双行〕）/ foliage = 无花·
 *      浓绿叶丛（**#3a6344** = ANCHORS.leaf 盛夏浓绿〔「花叶同放」盛夏浓绿读向
 *      Spec §5.1——G−R = 41 深绿主锚；**同绿对教训锁：≠ euonymus 0x356844 /
 *      ≠ osmanthus 0x38683a / ≠ pittosporum 0x31623e / ≠ viburnum 0x2e5e40 /
 *      ≠ nandina 0x2c5a4c 逐位**〕——叶色两卡同源，foliage = 花后/非盛花读向
 *      的绿叶冠〔T024 'foliage' id 域第二消费者——乔木 yedoensis 型后灌木首例
 *      语义位〕；**冠变干不变**：两卡干/骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决裁定 4——蒴果 12mm 无 Showy 正句 + 观花长季主导
 *      + vs nandina 红浆果 Showy 档弱；**果卡线第六数据点：nandina 开线为个例
 *      非族规则三判据法一致性再证**）、变体卡（8 变型归族门变体线——裁定 5：
 *      default = 原种单瓣淡紫粉紫谱；重瓣变型为园艺谱系卡位候选记档）、
 *      winter 裸枝卡（落叶事实进 meta/Spec——非身份级色征裁定 6；季相卡位归
 *      族门/Style 线统一评估）、朝开暮落朵级时相（统计态表达零承诺——裁定 2：
 *      株级满树盛花统计态 + 朵级开谢时相零承诺）、蕊柱/副萼小苞片几何（朵级
 *      SDF 内部 3b——5 瓣 + 蕊柱 + 瓣基双色位；副萼 6–8 枚线形亚像素不建缺
 *      口候选⑤）、绿篱修剪态（clipped 消费语义归散布线——篱障花绿篱语义记
 *      档）、种锚 4m 上端老株（heightDomain 上限 ⊆ 消费主档）——详见
 *      hibiscusShapeProfile 模块头。
 * LOD（T014.5 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇
 *      位决策（档间不变量、发射计划见 hibiscusGeometry 模块头；**Mid 卡掩码
 *      j%2<1 = 9 选 5**〔K9 奇数取整档——花位序 j = 8 恒入选 = **花身份 Mid
 *      全量延续**的结构位，nandina 果卡 j=2 同判例复刻〕；**Low = 逐保留簇壳
 *      卡 + default 花面壳卡隔 1 取 1**〔观花资产花色冠混相无叶色承载位 ⇒
 *      花域壳卡 = 唯一承载——**Low 双卡几何互异**〔花面壳卡人口差〕vs nandina
 *      Low 双卡恒等的记档差分；竖向居中锚定不涨出 High bbox〕）；levels 声明
 *      三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-07〔endR 倒挂修复轮复测〕，规范种子 morphSeedOf——hibiscus
 *      Structure/Lod 分件 48 组合全表锁）：**High 总面 7550–9504 ≤ 20000**
 *      （slot-0 default 皮 3252 + 叶 2573×2 + 花 197×2 = **8792** / foliage
 *      皮 3252 + 叶 2770×2 = 8792——**双卡同值**：花卡 1:1 置换伴生叶 ⇒ 总面
 *      与 preset 无关的结构性保证〔对账不变量 foliage.leafCards 2770 =
 *      default.leaf 2573 + flower 197〕；结构性上限 11028〔皮 3252 + 卡候选
 *      3888×2，100% 存活最坏情形〕）；**Mid 3282–4378 ⊆ [2500,5000]** /
 *      **Low default 1374–1520 ∥ foliage 1172–1272 ⊆ [800,1600]**——**三档
 *      全落密丛预算带零越带**（预算带第五数据点归族门记档）；rng 消费 slot-0
 *      三档 × 双卡六组合真流恒等 **36948**（快照锁——Structure/Lod 测试）；
 *      minY 三档 × 双卡全 0。
 * 涌现带校准记档：slot-0 涌现 2.668（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 2.6 偏差 +2.6% ⊂ ±10% 宽带——**Step 3c 零校准回调**
 *      〔派遣简报任务书机位集定档即用〕）；3b 材质树高锚 2.6m 本地单源直读
 *      （合并对账项③——偏差 +2.6% ⊂ ±10% 宽带、越 ±2% 锚准带归校准轮记档
 *      hibiscusMaterials 模块头）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildHibiscusGeometry } from '../tree/hibiscus/hibiscusGeometry';
import {
  HIBISCUS_CARD_PRESETS,
  HIBISCUS_PRESET_COLOR_ANCHORS,
  HIBISCUS_SHAPE_PROFILES,
} from '../tree/hibiscus/hibiscusShapeProfile';
import type { HibiscusCardPresetId } from '../tree/hibiscus/hibiscusShapeProfile';
import { buildHibiscusMaterials } from '../tree/hibiscus/hibiscusMaterials';
// 3b 交付（park-shader-agent 并行）+ 合并对账收口（2026-10-07，3c 接线）：
// buildHibiscusMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口三件套
// + 色锚单源 HIBISCUS_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结 + 合并对账项②
// 收口：profile 数值集胜出——材质侧 petalBase→flowerEye + column/crownBlossom 增键
// 均经同一导出）+ 花卡宽几何派生导出 HIBISCUS_FLOWER_CARD_W_MID = 0.065（项①——
// 几何侧单源，材质 re-export 消费禁双写）——冻结命名逐位对上，本侧零偏离。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.crownBlossom
 *  盛花远距混相身份卡 / foliage = ANCHORS.leaf 无花绿叶态〔CROWN_PRESETS foliage
 *  行同源——3c 接线经同一导出〕） */
const HIBISCUS_PRESET_SWATCH = {
  /** default 盛花淡紫粉紫满丛（= 锚 crownBlossom #c9bdd1——远距混相身份卡；
   *  profile 单源；观花资产 default 即身份卡〔散布链恒 default〕） */
  default: HIBISCUS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花浓绿叶丛（= 锚 leaf #3a6344——盛夏浓绿；profile 单源；
   *  叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS foliage 行同源） */
  foliage: HIBISCUS_PRESET_COLOR_ANCHORS.leaf,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_hibiscus',
  name: '木槿',
  category: 'plant',
  tags: ['植物', '灌木', '木槿', '木槿属', '观花', '落叶', '夏花', '菱形叶', '绿篱', '庭院', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.5 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，直立开张谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 8792, // 实数 = slot-0 锚点 High 档结构计数（皮 3252 恒定 + 叶卡 2573×2 + 花卡 197×2——Step 3a 探针 2026-10-07〔endR 倒挂修复轮复测〕；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第五例入链**——2.4–4m 直立开张密丛的远距剪影 + 盛花淡紫粉紫
  // 花色冠混相远读〔CROWN_PRESETS default 行 3c 接线——经 ANCHORS.crownBlossom
  // 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供
  // （物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第五消费者**（taxonomy 4→5 归 3c 注册面——定稿后第三纯消费成员：51/51 零字段增删的稳定性第四轮续证）
  // 色卡（T014.5 两卡——裁定 2/5/6：default 身份卡〔观花资产 default 即身份卡——
  // 散布链恒 default ⇒ 观花资产散布永不观花的反向锁定〕+ foliage 无花绿叶态〔T024
  // 'foliage' id 域——yedoensis/persica/mume 型后灌木首例语义位〕；无 autumn〔落叶
  // 灌木——裸枝冬态与黄叶秋相均非身份级色征，裁定 6 记档归族门季相线〕、无 clipped
  // 〔消费形制 = 「主供园林观赏用」自然丛——绿篱修剪态归散布线〕、无变体卡〔8 变型
  // 园艺谱归族门变体线——裁定 5〕；swatch 两处同源：default = ANCHORS.crownBlossom /
  // foliage = ANCHORS.leaf——零手写十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·淡紫粉花满丛', swatch: hexOf(HIBISCUS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·浓绿叶丛', swatch: hexOf(HIBISCUS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina 同例
  // 第五数据点，仅此一处）：default/foliage 两卡 geometry 不同（default 叶 + 花混布
  // 人口 vs foliage 全叶卡人口——卡内容分源；**Low 侧亦互异**：default 花面壳卡
  // 人口——观花资产花色冠混相无叶色承载位 ⇒ 花域壳卡唯一承载）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针 2026-10-07〔endR 倒挂修复轮复测〕：
    // h 2.69–3.93 / w 2.09–3.81**——双卡合读〔骨架 rng 恒等，花卡 1:1 置换守恒〕）。
    // 物种锚 slot-0 **2.668m 高**（消费主档中位段中龄个体锚 2.6 的 +2.6% ⊂ ±10%
    // 宽带）；体量差异轴 8 槽 ⊆ 消费主档 [2.4, 4.0]；**涌现 w/h 0.68–1.02 记档带**
    // （端点槽涌现〔直立端 0.72 / 偏丛端 0.68 / 开张端 1.02〕——Step 4 像素判读
    // 取舍记档；物理冠幅 = 干姿 + 枝级外拱 + 中卡外伸共构，envelopeWidthRatio 仅
    // 密度场参考系〔四先例同型〕）
    heightRange: { min: 2.69, max: 3.93 },
    widthRange: { min: 2.09, max: 3.81 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.5 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return HIBISCUS_SHAPE_PROFILES[Math.min(slot, HIBISCUS_SHAPE_PROFILES.length - 1)]!;
  }
  return HIBISCUS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.5 裁定 2/5/6）：几何路由 default/foliage 两卡源
  // （foliage = 卡内容分源〔结构级〕；卡位键域消费 HIBISCUS_CARD_PRESETS 表——冻结
  // 接口 2 的 import 消费位，未知卡 id 回退 default）
  const preset: HibiscusCardPresetId =
    params?.preset != null && params.preset in HIBISCUS_CARD_PRESETS
      ? (params.preset as HibiscusCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildHibiscusGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随两卡
  // 色域路由（default = 双域全配方〔朵级花 SDF + 互生列卡〕/ foliage = 叶域 only
  // 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡共享深度链——档位随
  // level 匹配）；customDepthMaterial 通道接线（T009.5 契约通道——合并对账收口态）
  const { bark, canopy, canopyDepth } = buildHibiscusMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
