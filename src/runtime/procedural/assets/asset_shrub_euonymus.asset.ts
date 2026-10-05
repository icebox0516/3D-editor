/**
 * runtime/procedural/assets/asset_shrub_euonymus.asset —— 程序化植物资产：冬青卫矛
 * （*Euonymus japonicus* Thunb.〔FRPS 45(3):14 条目 15 正名冬青卫矛、苗木通名
 * 大叶黄杨——**非黄杨科，口径钉死本种**〕，卫矛科卫矛属常绿灌木），T014.1 灌木族
 * **首成员**——**shrub family 值首消费者（taxonomy 0→1）+ 多干丛生骨架身份轴首证
 * + 修剪双形消费语义（default 自然圆丛 ∥ clipped 修剪几何球——D19.2 结构级 preset
 * 变体，presetSplitsGeometry 第九消费者）+ 卫矛科首例 + 对生叶序跨科第四例**
 * （Oleaceae〔fraxinus/ligustrum/osmanthus〕→ Celastraceae）。方法复制自桂花
 * asset_tree_osmanthus（**主参照——最近先例**：双卡分源 + rng 恒等设计 + LOD 三档
 * + 入口契约组织）+ 东京樱花 asset_tree_yedoensis（presetSplitsGeometry 首例 +
 * preset 尾参路由）+ 梅花 asset_tree_mume（heightDomain 逐槽机制链），公园消费态
 * 圆丛中龄个体 ≈1.1m〔照片双读圆丛/球 1–1.2m 中位承重——Spec §2 球径档 Inferred〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双包络 rng 恒等**：default/clipped 同槽同 seed 消费次数逐位恒等 **56554**〔slot-0
 *   三档 × 双包络六组合真流实测——骨架/干/枝/簇位生成不读 preset，preset 只进「消费
 * 后映射」〔natural 丛发射椭球密度场 + 近地面密生地板 ∥ clipped 几何球面约束——
 * 簇位投影 + sheared 表面带〕，euonymusGeometry 模块头设计①②③〕；**aurea/albo =
 * 材质级变体卡**：几何与 default 共享〔入口路由归一 'default' 包络——四卡同槽同
 *   rng 流的结构性保证〕），几何生成全部在 ./tree/euonymus/euonymusGeometry
 * （**多干基盘丛发射骨架**〔7 干 basalOriginRadius 基盘圆域 → erect-leaning 干姿
 * → 近地面首分枝 ts 0.18 → L1–L4 四级链 → 末两级簇位 504 → K12 = 6 decussate
 * 对生对〕+ 双形包络消费后映射 + 冠内通透〔基干通道收窄带 + 密度场/球面带〕+
 * **皮语言不立号**〔微起伏零表达——多干灌木叶幕密生皮面近距可见度低 + 干皮谱系
 * Unknown；小枝绿微棱 = 3b 细节〕——家族管线整体复制、骨架语言按 Step 1 裁定 3
 * 改写为多干丛发射场）；**花果双不建模**（花 5–7mm 白绿 Insignificant [5] 权威句
 * ——远中距不可辨零花字段；果粉红蒴果 6–9mm + 橙红假种皮 Showy [5] 但 @25m 亚
 * 像素/@4m 边缘 + 常绿长季主语境 vs 果窗 9–10 两月——**灌木族果卡线候选首位**记档
 * 归族门，零果字段）——全部数值依据 docs/research/euonymus-reference.md Spec
 * **@1.0**（主代理 D38 终审 2026-10-04：13 锚零修正 + 1 项降级），逐字段注释见
 * ./tree/euonymus/euonymusShapeProfile（Step 2 交付）。
 * 形态参数类型 = 灌木家族契约草案 ./tree/shrub/shrubShapeProfile（**第一真实消费
 * 者**，D37.2——第二例真实消费后转正定稿）；build 内做 morphSeed → slot → profile
 * 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_euonymus', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：公园消费态圆丛锚 ≈1.1m 高（照片双读 1–1.2m 中位 [P1/P3 承重]；
 * 消费态带：中篱 50–120cm [8] + 球径档 0.8–1.5m Inferred + 自然态种锚 ≤3m [1][2]
 * 下段——**3m+ 放任态与 7.6–7.9m 老株极值域外记档**）；8 槽实测带（双包络合读，
 * High 档，**3a 修复轮 2026-10-05 复测**）高 **0.64–1.85m** / 宽 **0.77–1.88m**
 * （slot-4 小体量 ≈0.7〔中篱下段〕/ slot-5 大体量 ≈1.9〔高篱上段 + 自然态下段
 * 合域——clipped 贴面球域 1.75〕——体量序涌现面成立；w/h 全带
 * 0.76–1.21〔slot-3 偏丛压窄端 / slot-2 宽扁压宽端 = 槽设计位的谱带两端读向——
 * **灌木族工程带首定义 = 实测带**〔2026-10-05 主代理裁定：乔木圆丘带 [0.85, 1.15]
 * 不约束灌木冠形差异轴；后续成员默认 ⊂ [0.74, 1.22]，设计位超出须槽级记档〕〕）；
 * 原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/euonymus/
 * euonymusMaterials——**3b 并行交付中**〔冻结命名 = createEuonymus* 系三工厂，
 * 派遣简报冻结；若 3b 落地名不同则合并对账校正本 import——yedoensis 先例同款
 * 接线纪律〕；按 uv v 域分流〔**冻结接口①修复轮口径：v 域 [0,6) 叶卡 / [6,7)
 * 皮**——叶卡域 v ∈ [0.0, 5.95]（零花卡，族内花簇域让渡叶卡独占）/ 皮域
 * v ∈ [6.0, 6.97]（逐管归一弧长——枝龄梯度 twigColor↔oldStemColor 的消费面）；
 * 域阈值 6.0；**uv.u = 卡内横向 0–1 空间坐标**〔osmanthus 叶卡同契约——修复轮
 * 冻结改写〕、**逐卡相位/变奏宿主 = aLeafRand**〕）：
 *      0 树皮（7 基干 + 四级枝 + 底盖——纯拓扑 3710 恒等口径）—— bark 件：
 *        **皮语言不立号**（第 0 例——多干灌木叶幕密生皮面近距可见度低 + 干皮谱系
 *        Unknown〔osmanthus 同型缺口承接〕；小枝绿 0x6e8c5a ↔ 老干灰绿褐 0x8a8478
 *        按枝龄梯度插值〔profile stemMaterial 两色——3b 消费〕+ 小枝微四棱 [1]
 *        归 3b 细节；**bark 配方不读 preset**〔皮面跨包络恒等的材质面保证〕）
 *      1 冠卡（叶卡 only——零花卡零果卡）—— canopy 件：叶 SDF（**倒卵-椭圆 +
 *        钝圆先端**〔FRPS「先端圆阔或急尖」钝圆主读——与乔木族渐尖谱的身份差分
 *        特征〕+ 上半部浅细钝齿弱载波〔crenulate distally [2] 位段句——亚像素弱
 *        表达档〕+ 上面深绿蜡质光泽〔四源——waxy, lustrous, dark green〕+ 叶背较
 *        淡〔单源 Inferred〕+ 背光透射 + **preset 四卡路由**（default/clipped/
 *        aurea/albo——clipped 几何态卡〔深绿同域 + 修剪面读向〕/ aurea 金边〔叶缘
 *        金黄 on 深绿——FRPS var. aurea-marginatus 正列〕/ albo 银边〔狭银白边带
 *        on 深绿——var. albo-marginatus 正列〕；**深度材质不随 preset 分叉**——同
 *        GLSL 源 v 域双分支恒在，Runtime 跨卡共享一份）+ 风动（aSeed 整树缓摆 +
 *        aBend 两档——**叶卡入卡组两档快颤**；树高锚 = heightDomain 涌现值同源
 *        〔≈1.13m slot-0——3b 锚同步轮消费〕）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回 createEuonymusCanopyDepthMaterial(level) 件
 *      （档位匹配；**不随卡分叉**——Runtime 跨卡共享一份，族先例同款；SDF alpha
 *      与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1)，同卡 6 顶点同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降
 *      ——叶卡两档快颤的顶点契约实值；皮组恒 0）；aSeed = 实例级个体相位
 *      （InstancedMesh 实例属性——Runtime/D20.4 注入，几何零提供）；vTreePos =
 *      3b varying 对 position 的同名同值接线（风前树位——叶团噪声/丛内自遮蔽消费
 *      面；几何侧零额外属性）；vCardNrm 已随修复轮横向域回归卡内坐标（uv.u = 横
 *      0–1 空间坐标）由 3b 删除——横向重建链无消费面。aCrownQ = 远景 canopy 代理卡属性（共享 BroadleafCanopyProxy
 *      ——3c 域，本株几何不涉及）。
 * **双包络缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true，第九
 *      消费者）**：preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——
 *      树类池键原生支持）；**两卡 geometry 不同**（default 自然圆丛卡人口 vs
 *      clipped 球面带贴面卡人口——双包络分源几何；aurea/albo 与 default 共享
 *      geometry），yedoensis 3c 修复机制直接复用：ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒
 *      default 卡（族先例同款记档——非阻塞：default = 自然圆丛正是散布背景主用例）。
 * **色卡四卡（D44——**三处同源已对账 2026-10-04**：3a 先锁色 #3d6b45 与 3b 锚
 *      leaf #356844 分叉，主代理裁定 **3b 锚胜出**〔kaizuka/metasequoia「3a 先锁色、
 *      构造色落地后对账」先例；同绿对教训独立取值 #356844〕——本表 swatch 与
 *      CROWN_PRESETS 冠色行均 import EUONYMUS_PRESET_COLOR_ANCHORS 消费，色值零双写〕）：
 *      default = 长季·常绿深绿满丛（**#356844** 深绿蜡亮〔四源 dark polished/waxy
 *      lustrous green——osmanthus #38683a 深绿谱位对位独立取值，B 通道 +10 蜡质冷蓝绿
 *      差分；全仓冠色零碰撞复核 2026-10-04〕——**常绿身份卡**）/ clipped = 修剪·几何球
 *      （**深绿同值 + 几何态注记**——结构级变体卡，冠色不变〔修剪不改叶色〕）/ aurea =
 *      金边·金黄混相（#7d9a4a——深绿底 × 叶缘金黄 var. aurea-marginatus 的远读混相
 *      〔FRPS 正列 + 色域三源；缘带原色锚 #e6c235 不直接用作卡面色——远读混相依据见
 *      EUONYMUS_PRESET_SWATCH 注〕）/ albo = 银边·银白混相（#a9b6a2——深绿底 × 狭
 *      银白边带 var. albo-marginatus 的远读混相）。**冠变干不变**：四卡干/骨架/
 *      皮相同渲（枝龄梯度两色），远景 canopy 冠色随卡（default/clipped 两行 =
 *      BROADLEAF_CANOPY_CROWN_PRESETS 灌木首两行——经 ANCHORS.leaf/clippedLeaf 同源；
 *      aurea/albo 远景读向 = 深绿冠微偏差不建行〔500 面级 canopy 观距变体边带不可辨
 *      ——物种表 default 兜底〕）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：花（5–7mm 白绿 4 数聚伞 Insignificant——零花字段）、果（粉红蒴果 +
 *      橙红假种皮 Showy——**灌木族果卡线候选首位**归族门）、朵级/叶微观细节（钝齿
 *      载波/侧脉 6–8 对/革质光泽/叶背较淡——归材质 3b）、小枝微棱（归 3b）、
 *      >7.6cm 大叶端（'Macrophyllus' 域外）、单干小乔木化（北海道黄杨品种语境
 *      域外）、杆式造型球/绿篱带复合资产（归散布线记档）、金边×clipped 组合卡
 *      （超单维 preset 语义——组合维度缺口记档归族门，koe 先例无组合卡）——详见
 *      euonymusShapeProfile 模块头。
 * LOD（T014.1 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'
 *      ——旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位
 *      决策（档间不变量、发射计划见 euonymusGeometry 模块头；**Mid 卡掩码
 *      j%2<1 = 12 选 6**——密度修复轮回归族内乔木 Mid 子集语义〔首版「不掩码」
 *      系稀疏态被 Mid 带下限 2500 倒逼的产物，存活上修 ~3 倍后作废〕——档间差异
 *      = 皮拓扑 3710→1386 + L4 省略 + 站点弦近似 + 卡 50% 掩码），材质档位变体与
 *      customProgramCacheKey 档位唯一在 euonymusMaterials（3b）；levels 声明三档
 *      （D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——**灌木候选带立项实测锁定**：High ≤ 20000 /
 *      Mid 2500–5000 / Low 800–1600〔T014 立项候选带——体量 ≈ 乔木 1/5–1/8 ×
 *      近距消费密生观感的卡数比例缩档；lod-spec §5.3 流程，§5.2 灌木行回写归任务
 *      收口〕）。8 槽 × 3 档 × 双包络实测带（**3a 修复轮 2026-10-05 复测**，规范
 *      种子）：**High 总面 7304–10760**（slot-0 default 皮 3710 + 叶卡 3330×2 =
 *      **10370** / clipped 皮 3710 + 叶卡 3045×2 = 9800——结构性上限 15806〔皮 +
 *      6048 候选 × 2，100% 存活最坏情形〕≤ 20000 的结构性保证见 profile 模块头
 *      算术摘要）；**Mid 总面 3188–4906**（皮 1386 + 存活卡 50% 掩码子集）；**
 *      Low 总面 1166–1434**（皮 490 + 隔 2 簇壳卡 = 入选簇 × 4）；rng 消费 slot-0
 *      三档 × 双包络六组合真流恒等 **56554**（快照锁——Structure/Lod 测试）；
 *      minY 三档全 0。
 * 涌现带校准记档（Step 3c/4 探针回调输入——先例正常回路）：slot-0 涌现 1.130/
 *      1.063（default/clipped——clipped 贴面球压低读向：下半球贴地上举修复后回归；
 *      3b 材质树高锚对账归锚同步轮）；w/h 全带
 *      0.76–1.21 两端越乔木圆丘带 [0.85, 1.15]（slot-3 偏丛 0.76 / slot-2 宽扁
 *      1.21——槽设计位的谱带两端读向；**主代理裁定 2026-10-05 = 灌木族工程带首
 *      定义取实测带，不回调**——冠形差异轴保留）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildEuonymusGeometry } from '../tree/euonymus/euonymusGeometry';
import { EUONYMUS_SHAPE_PROFILES } from '../tree/euonymus/euonymusShapeProfile';
import type { EuonymusEnvelopePresetId } from '../tree/euonymus/euonymusShapeProfile';
// 3b 交付（park-shader-agent）——冻结命名 createEuonymus* 系三工厂已按冻结接口落地，
// 且冻结导出 EUONYMUS_PRESET_COLOR_ANCHORS（色锚单源）；**合并对账已收口（2026-10-04
// 主代理裁定：3a 先锁色 #3d6b45 与 3b 锚 leaf #356844 分叉——3b 锚胜出，kaizuka/
// metasequoia「3a 先锁色、构造色落地后对账」先例）**：本表 swatch default/clipped
// 改 import 锚消费（下方 EUONYMUS_PRESET_SWATCH）。
import {
  createEuonymusBarkMaterial,
  createEuonymusCanopyDepthMaterial,
  createEuonymusCanopyMaterial,
} from '../tree/euonymus/euonymusMaterials';
import { EUONYMUS_PRESET_COLOR_ANCHORS } from '../tree/euonymus/euonymusMaterials';

/**
 * 四卡 swatch 表（**已对账 2026-10-04**——合并对账裁定：3b 锚
 * EUONYMUS_PRESET_COLOR_ANCHORS 胜出）：default/clipped import 锚消费（零手写
 * 十六进制零双写——色值以 3b 材质侧冻结锚表为单一真相源）；aurea/albo = 深绿底 ×
 * 缘带的「远读混相」非缘带原色（锚表无远读混相键——维持 3a 视觉预锁混相值并记依据：
 * 金/银缘带为高亮窄带，远读中缘带亮度主导而非面积加权〔aurea broad 带阈值 0.58–0.70
 * + 0.24 / albo 窄带 0.74–0.80 + 0.14，euonymusMaterials 缘带 GLSL〕——面积加权混色
 * 会把卡面 swatch 压得与 default 深绿几乎不可辨，故混相权重取远读亮度读向的非线性档；
 * 缘带原色锚 aureaMargin #e6c235 / alboMargin #e9eef0 不直接用作卡面色）。
 */
const EUONYMUS_PRESET_SWATCH = {
  /** default 深绿蜡亮（= 锚 leaf #356844——常绿身份卡；3b 构造色对账后单源） */
  default: EUONYMUS_PRESET_COLOR_ANCHORS.leaf,
  /** clipped 深绿同值（= 锚 clippedLeaf——修剪几何态结构级变体卡，冠色不变） */
  clipped: EUONYMUS_PRESET_COLOR_ANCHORS.clippedLeaf,
  /** aurea 金边远读混相（深绿底 × 金缘 var. aurea-marginatus——3a 预锁混相维持，依据见上） */
  aurea: 0x7d9a4a,
  /** albo 银边远读混相（深绿底 × 狭银白边带 var. albo-marginatus——同上） */
  albo: 0xa9b6a2,
} as const;

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_euonymus',
  name: '冬青卫矛',
  category: 'plant',
  tags: ['植物', '灌木', '冬青卫矛', '大叶黄杨', '卫矛科', '常绿', '绿篱', '对生叶', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.1 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 10370, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 3710 恒定 + 叶卡 3330×2——3a 修复轮 2026-10-05 密度修复后复测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木首例入链**——低矮常绿圆丘/绿篱剪影 = 远距第一读向）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（恒 487 面——euonymus 行随
  // 本 Step 接入 CANOPY_SPECIES；冠色覆写行 = BROADLEAF_CANOPY_CROWN_PRESETS
  // default/clipped 两行〔灌木远冠代理首行——经 EUONYMUS_PRESET_COLOR_ANCHORS 与本表
  // swatch 同源（已对账 2026-10-04：3b 锚 #356844 胜出）〕；物种
  // 材质表行〔风动/变奏/干柱色转录〕随 3c 合并阶段回填——metasequoia「3a 先锁
  // 色、物种表行落地回填」先例）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 值首消费者**（T022 后预留值——014.1 待裁决位 8：值域/配对/FAMILY_MAJOR 均已就位，零代码扩展；多干丛生 + 近地面密生 + 低矮体量域的木本生活型 = 灌木形态域〔014.1 Step 1 裁定 2/3——ShrubShapeProfile 草案第一实例〕）
  // 色卡（T014.1 四卡——待裁决位 7：default 身份卡 + clipped 结构级变体卡〔几何分源〕
  // + aurea/albo 材质级变体卡〔几何与 default 共享〕；swatch **已对账 2026-10-04**：
  // default/clipped = EUONYMUS_PRESET_COLOR_ANCHORS import 单源〔3b 锚胜出，见模块头
  // 色卡节〕、aurea/albo = 远读混相维持值〔依据见 EUONYMUS_PRESET_SWATCH 注〕；
  // **冠变干不变**：四卡干/皮相同渲）
  presets: [
    { id: 'default', label: '长季·常绿深绿满丛', swatch: hexOf(EUONYMUS_PRESET_SWATCH.default) },
    { id: 'clipped', label: '修剪·几何球', swatch: hexOf(EUONYMUS_PRESET_SWATCH.clipped) },
    { id: 'aurea', label: '金边·金黄混相', swatch: hexOf(EUONYMUS_PRESET_SWATCH.aurea) },
    { id: 'albo', label: '银边·银白混相', swatch: hexOf(EUONYMUS_PRESET_SWATCH.albo) },
  ],
  // 双包络分源几何激活位（D19.2/D44 结构级变体——yedoensis 机制复制，仅此一处）：
  // 两包络 geometry 不同（default 自然圆丛卡人口 vs clipped 球面带贴面卡人口——
  // 簇位投影 + sheared 表面带的消费后映射）——ProceduralSourceCache 读本字段令共享
  // 键含卡段（跨卡零共享）；aurea/albo 与 default 共享几何（材质级变体）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**3a 修复轮 2026-10-05 复测**：h 0.64–1.85 / w
    // 0.77–1.88——双包络合读；clipped 贴面球域收紧树高〔球 Ø = 树高〕——下界
    // slot-4 clipped 0.64）。物种锚 slot-0 **1.130m 高**（default / clipped 1.063——照片
    // 双读 1–1.2m 中位承重 [P1/P3] + 消费态带中位：中篱 50–120cm [8] 上段 +
    // 球径档 0.8–1.5m 中位 + 自然态种锚 ≤3m [1][2] 下段）；体量差异轴
    // slot-4 ≈0.74〔中篱下段——矮化端开口 [2]〕/ slot-5 ≈1.9〔高篱上段 + 自然态
    // 下段合域——clipped 贴面球域 1.75〕——⊂ 灌木域 [0.6, 2.2]（3m+ 放任态域外记档）；
    // w/h 全带 0.76–1.21（slot-3 偏丛压窄 / slot-2 宽扁压宽 = 谱带两端设计位——
    // 工程带回调候选记档归主代理）
    heightRange: { min: 0.6, max: 2.0 },
    widthRange: { min: 0.75, max: 1.9 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.1 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位
 * 比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与
 * 未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return EUONYMUS_SHAPE_PROFILES[Math.min(slot, EUONYMUS_SHAPE_PROFILES.length - 1)]!;
  }
  return EUONYMUS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 四卡卡位 id（T014.1 待裁决位 7 裁定）：**几何路由只分两包络**
  // （clipped = 修剪几何球〔结构级分源〕；default/aurea/albo → 'default' 自然圆丛
  // 〔aurea/albo 材质级变体——几何与 default 共享，四卡同槽同 rng 流〕）+ 冠卡材质
  // 全四卡尾参（yedoensis 先例）；未知卡 id 回退 default（值域校验归 Renderer
  // resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: EuonymusEnvelopePresetId = params?.preset === 'clipped' ? 'clipped' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildEuonymusGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createEuonymusBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序）
  const card = createEuonymusCanopyMaterial(level, presetForMaterials(params?.preset)); // 组 1（叶域 v∈[0,6) SDF + 四卡色路由——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用
  // new 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡
  // 分叉**（同 GLSL 源 v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe/osmanthus
  // 「深度色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createEuonymusCanopyDepthMaterial(level),
  };
}

/** 材质侧卡位路由（全四卡——aurea/albo 材质级变体与 clipped 结构级变体都改冠卡
 *  配方；未知/缺省回 default，与几何路由同一 choke point 纪律） */
function presetForMaterials(preset: string | undefined): 'default' | 'clipped' | 'aurea' | 'albo' {
  if (preset === 'clipped' || preset === 'aurea' || preset === 'albo') return preset;
  return 'default';
}
