/**
 * runtime/procedural/assets/asset_shrub_viburnum —— 程序化植物资产：珊瑚树
 * （*Viburnum odoratissimum* Ker-Gawl.〔FRPS 72:56 条目 35 正名珊瑚树/早禾树/极香
 * 荚蒾；科口径三源记档：FRPS 忍冬科 Caprifoliaceae ｜ FOC 五福花科 Adoxaceae ｜
 * 现行接受 荚蒾科 Viburnaceae——命名位〕，常绿灌木或小乔木），T014.3 灌木族**第三
 * 成员**——**ShrubShapeProfile 契约定稿后首个纯消费成员（51/51 第三例验证）+
 * 荚蒾属首例 + FRPS 点名城市绿篱种（族内唯一——「尤其适合于城市作绿篱或园景丛植」
 * awabuki 段用途直句）+ 防火绿篱语义（柳州政府直句 + FRPS 抗污染句——meta 记档
 * 不建视觉位，裁定 7）+ 体量偏高段宽幅首例（3–6m 典型带 × 宽 ≥ 高）+ 对生叶对列
 * 卡同语言第二成员 + 圆锥序卡跨族第二消费者**。方法复制自海桐 asset_shrub_
 * pittosporum（**主参照——同族最近先例**：入口契约组织 + preset 尾参路由 +
 * presetSplitsGeometry 卡内容分源 + LOD 三档 + 资产模块头账目口径），公园/绿篱
 * 消费态自然丛中龄个体 ≈4.5m〔NC State Dimensions 典型带 3–6m 中位 [6]——族内
 * 最高 slot-0 锚〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 **28439**
 * 〔slot-0 三档 × 双卡六组合真流实测——骨架/干/枝/簇位生成不读 preset，preset 只
 * 进「消费后映射」〔default 全存活卡 → 对列叶卡 ∥ blossom L4 末级满门圆锥序卡 +
 * 裸枝内浓外稀——viburnumGeometry 模块头设计①②③〕），几何生成全部在
 * ./tree/viburnum/viburnumGeometry（多干基盘丛发射骨架〔euonymus 方法整体复制〕
 * + 对生叶对列卡/圆锥序卡双卡语言 + 三域卡组 v 域 + 通透过滤 + minY 精确贴地）
 * ——**果不建模**（NC State「Non-showy」权威裁定 + 8×5–6mm @M25 亚像素 + 果期
 * 9–10 月 vs 身份季时窗——三判据全否，**果卡线第四数据点 = 不支持开线**记档归族
 * 门〔族内三成员投票位倾向不开线〕，零果字段）；全部数值依据 docs/research/
 * viburnum-reference.md Spec **@1.0**（主代理 D38 终审 2026-10-06 零修正：硬数值
 * 抽查 6/6 逐位一致 + P1 照片三问一致），逐字段注释见
 * ./tree/viburnum/viburnumShapeProfile（Step 2 交付——**该文件只读**）。
 * 形态参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后首个
 * 纯消费成员**——51/51 逐字段消费零字段增删/改名/类型变化，第三例定稿稳定性验证
 * 〔任务书待裁决位 10〕）；build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_viburnum', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：**自然态典型带 3–6m × 4.6–6m 宽幅**（NC State Dimensions
 * [6] Verified——宽 ≥ 高的族内首例宽幅成员；10(–15)m 小乔木化 = 老株语境域外记档
 * 〔裁定 4〕；消费绿篱带 1.2–2.5m = 修剪语境不进自然态域，clipped 不建〔裁定 5〕
 * ）；8 槽实测带（双卡合读，High 档，Step 3a 探针 2026-10-06 + 3c 裁定 A 回调轮
 * ）高 **3.51–5.89m** / 宽 **3.42–5.29m**（slot-4 小体量 ≈3.5 / slot-5 大体量
 * ≈5.6——体量序涌现面成立；w/h 全带 **0.755–1.17 ⊆ 族工程带 [0.74, 1.22]**——
 * slot-1 直立窄端 3a 涌现 0.67 越下界，经 **3c 裁定 A 物理轴回调**〔2026-10-06
 * 主代理委托：stemLean 3–14°→5–17° + curve 0.24→0.28 最小幅度——直立身份保持
 * ，pittosporum slot-2「回调旋钮不调带」同型先例〕收敛 0.755，slot-2 宽扁端
 * 1.17 带内宽端）；**M25 机位包围球核验通过**（slot-0 包围球
 * 半径 ≈3.2m——4.5m 级体量 @25m ≈ euonymus 1.1m @8m 的 2.3 倍体量视角比，012.3
 * culled 教训核验，裁定 8）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/viburnum/
 * viburnumMaterials——**3b 并行交付位〔冻结接口〕**：buildViburnumMaterials
 * (level, preset) 单入口三件套 { bark; canopy; canopyDepth } + 色锚单源
 * VIBURNUM_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结——3b/注册面 import
 * 消费，本表 swatch 与 3c CROWN_PRESETS 均自该导出，零手写十六进制〕；按 uv v
 * 域三域分流〔**族内三域卡组第三数据点**：叶域 v ∈ [0.0, 2.97]（u = 卡内横向
 * 0–1 空间坐标——014.1 修复轮族契约）/ 花序域 v ∈ [3.0, 5.95]（u = 逐卡相位——
 * 花木族花卡契约，横向空间坐标由方案 A 位置投影重建，**归一分母 = 几何侧冻结导出
 * FLOWER_CARD_W_MID = 0.0966**〔viburnumGeometry 单源——3b import 消费禁硬编码〕）
 * / 皮域 v ∈ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控**：当年生枝绿红
 * twigColor ↔ 老干灰褐 oldStemColor，FOC 三段谱系两端的 3b 消费面）；域阈值
 * 3.0 / 6.0〕）：
 *      0 树皮（4 基干 + 四级枝 + 底盖——纯拓扑 2296 恒等口径）—— bark 件：
 *        **皮语言不立号第三例维持**（裁定 6——多干灌木叶幕密生皮面近距可见度低；
 *        族内最强三段谱系由枝龄 v 域门控两端承载，瘤状皮孔微起伏 = 3b 可选档
 *        可见度不承诺；**bark 配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（对列叶卡 + 圆锥序卡〔blossom〕——三域卡组）—— canopy 件：对列叶
 *        SDF（**euonymus 对生叶对列卡同语言第二成员零新卡式**——差分位改写〔先端
 *        短尖渐尖钝头 + 矩圆轮廓 + 上部浅波状弱齿谱——SDF 内部归 3b〕）+ 圆锥序
 *        SDF（**lagerstroemia 圆锥序卡跨族第二消费者**：序级主轴列/侧枝列梳/宽尖
 *        塔锥形包络 + 朵级辐状 5 瓣 cos5θ 7mm 极小档 + 白→黄白同簇转色 age 场 +
 *        全孕性无装饰边花 + SDF 尺度归一 FLOWER_CARD_W_MID）+ 风动（aSeed 整丛缓摆
 *        灌木档 + aBend 卡级快颤两档 v 域路由——**blossom 花序卡快颤档**〔序轴硬
 *        无长梗放大——lagerstroemia 同语义〕）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回 buildViburnumMaterials 三件套的 canopyDepth 件
 *      （档位匹配；**不随卡分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一
 *      GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧
 *      只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；花序卡 uv.u 同值双消费；皮组
 *      恒 0）、aBend（风动摆幅权重，卡内根→尖非降——两卡种同公式，花序卡快颤档
 *      契约实值；皮组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零
 *      提供）；vTreePos/vCardNrm = 3b varying 接线（风前树位/花序横向重建——几何
 *      侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset
 *      进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；
 *      **default/blossom 两卡 geometry 不同**（default 全对列叶卡人口 vs blossom
 *      L4 末级满门圆锥序卡 + 裸枝丢弃的混布卡人口——卡内容分源；pittosporum 同例
 *      第二数据点），ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段
 *      （跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档——非阻塞
 *      ：default = 常绿深绿宽幅密丛正是散布背景主用例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 VIBURNUM_PRESET_COLOR_ANCHORS 消费〔单源在 profile——
 *      Step 2 冻结〕，色值零双写零手写十六进制）**：default = 长季·常绿深绿宽幅
 *      密丛（**#2e5e40** 深绿〔「上面深绿色有光泽」四源——G−R = 48 族内最深绿端
 *        ；光泽由 3b roughness 承载〕——**常绿身份卡**，绿墙/绿屏/Privacy 消费位
 *        的自然态读向）/ blossom = 花季·覆冠白花远读混相（**#6a8b74** = leaf×0.70
 *        + flowerWhite×0.30 **70:30 派生锚**——「completely covering the plant」
 *        覆冠句高花盖度先验端；CROWN_PRESETS blossom 行用〔3c 接线——裁定 9 双行
 *        ，冠色覆写 pittosporum 先例第二例〕；**冠变干不变**：两卡干/骨架/皮相同
 *        渲）。
 * **blossom 卡人口实测记档（Step 3a 探针 2026-10-06——先验配比 0.60–0.70 的对账
 *      输入）**：花序卡 0.48–0.55 / 成叶 0.44–0.52 / 裸枝 0.005–0.019（8 槽）。
 *      **花序配比低于先验 0.60–0.70 上段的成因 = L4 末级簇位结构性折损**（满门
 *      上限 = L4 位份额；簇级距离抑制实测 L4 位保留 122/256 = 48%——L4 内段簇位
 *      与 L3 外段簇位共位让位，L3 位 128/128 全保 → L4 存活份额 ≈ 0.49–0.55）。
 *      配比回调杠杆 = 簇位布局/簇抑制 profile 域（clusterMinSeparation/clustersL4
 *      ——主代理裁量，3c 像素量化对账后裁定；几何侧角色映射零 rng 恒等不破）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，
 *      缓存会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 *      不表达）：果（先红后黑四源——NC State「Non-showy」权威 + @M25 亚像素——
 *      果卡线第四数据点不支持开线，归族门）、10(–15)m 单干小乔木化老株（域外）、
 *      绿篱修剪态/clipped（盒形包络新契约位属 D31.2 域记档归族门——裁定 5）、
 *      'Variegatum' 变体（两轮园艺源查证不成立）、装饰边花（FOC「without large
 *      sterile radiant flowers」全孕性直句）、蕊/花药黄（弱表达不建账）、防火/
 *      滞尘语义（裁定 7 meta 记档不建视觉位）——详见 viburnumShapeProfile 模块头。
 * LOD（T014.3 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇位决策
 *      （档间不变量、发射计划见 viburnumGeometry 模块头；**Mid 卡不掩码**〔100%
 *      存活卡——带下限倒逼定档：50% 族标准掩码实测 1782–2800 撞 2500 下限，
 *      euonymus 首版同款先例；密度上修即回归掩码记档归主代理〕；Low 逐保留簇壳卡
 *      〔隔 2 簇实测 732–904 撞 800 下限 → 全簇壳，lagerstroemia 先例同法；blossom
 *      = 逐簇混布壳——花序壳/叶壳按簇内多数角色，覆冠白花远读身份在 Low 延续〕）；
 *      levels 声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进
 *      Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-06，规范种子 morphSeedOf——viburnumStructure/Lod 分件 48 组合全表
 *      锁）：**High 总面 4216–6170**（slot-0 default 皮 2296 + 叶卡 1546×2 =
 *      **5388** / blossom 皮 2296 + 叶 786×2 + 花序 747×2 = 5362——结构性上限
 *      8440〔皮 2296 + 卡候选 3072×2，100% 存活最坏情形〕≤ 20000 的结构性保证见
 *      profile 模块头算术摘要）；**Mid 总面 2760–4714 ⊂ 带**（皮 840 + 全存活卡
 *      ——不掩码定档见上）；**Low 总面 1132–1476 ⊂ 带**（皮 328 + 逐保留簇 × 2
 *      壳卡 × 2）；rng 消费 slot-0 三档 × 双卡六组合真流恒等 **28439**（快照锁——
 *      Structure/Lod 测试）；minY 三档全 0。
 * 涌现带校准记档（Step 3c/4 探针回调输入——先例正常回路）：slot-0 涌现 4.63/
 *      4.56（default/blossom——对 profile slot-0 heightDomain [4.25, 0.5] 域中值
 *      锚 4.5 偏差 +2.8%/+1.3% ⊂ ±10% 宽带；STEM_RISE_BOOST 0.74 直承
 *      pittosporum 校准终值；3b 材质树高锚同源直读 heightDomain 涌现值无独立锚值
 *      ——越带报回主代理不自行调带）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildViburnumGeometry } from '../tree/viburnum/viburnumGeometry';
import { VIBURNUM_SHAPE_PROFILES } from '../tree/viburnum/viburnumShapeProfile';
import { VIBURNUM_PRESET_COLOR_ANCHORS } from '../tree/viburnum/viburnumShapeProfile';
import type { ViburnumCardPresetId } from '../tree/viburnum/viburnumShapeProfile';
// 3b 交付（park-shader-agent 并行——冻结接口）：buildViburnumMaterials(level, preset)
// → { bark; canopy; canopyDepth } 单入口三件套；色锚单源 VIBURNUM_PRESET_COLOR_
// ANCHORS 在 profile（Step 2 冻结——本入口与 3c 注册面 import 消费）。
import { buildViburnumMaterials } from '../tree/viburnum/viburnumMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.leaf 常绿
 *  身份卡 / blossom = ANCHORS.crownBlossom 70:30 覆冠派生锚〔CROWN_PRESETS blossom
 *  行同源——3c 接线经同一导出〕） */
const VIBURNUM_PRESET_SWATCH = {
  /** default 深绿光亮（= 锚 leaf #2e5e40——常绿身份卡；profile 单源） */
  default: VIBURNUM_PRESET_COLOR_ANCHORS.leaf,
  /** blossom 覆冠白花远读混相（= 锚 crownBlossom #6a8b74——leaf×0.70 + flowerWhite
   *  ×0.30 派生锚，profile 单源；CROWN_PRESETS blossom 行同源） */
  blossom: VIBURNUM_PRESET_COLOR_ANCHORS.crownBlossom,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_viburnum',
  name: '珊瑚树',
  category: 'plant',
  tags: ['植物', '灌木', '珊瑚树', '荚蒾属', '常绿', '绿篱', '绿墙', '防火树种', '观花', '芳香', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.3 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，宽幅首例）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 5388, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 2296 恒定 + 对列叶卡 1546×2——Step 3a 探针 2026-10-06；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第三例入链**——3–6m 宽幅密丛/高绿篱墙的远距圆丘剪影 + blossom
  // 覆冠白花远读〔CROWN_PRESETS blossom 行 3c 接线——经 ANCHORS.leaf /
  // crownBlossom 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache 经
  // broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS 增行归 3c 注册面——本文件
  // 不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第三消费者**（taxonomy 2→3 归 3c 注册面——契约定稿后首个纯消费成员：51/51 零字段增删的第三例验证）
  // 色卡（T014.3 两卡——裁定 5：default 身份卡 + blossom 结构级变体卡〔卡内容分源
  // ——L4 末级满门圆锥序 + 裸枝内浓外稀〕；无 clipped〔高绿篱墙/绿墙形制与修剪几何
  // 「球」机制不匹配——盒形包络新契约位记档归族门〕、无变体卡〔'Variegatum' 查证
  // 不成立〕；swatch 两处同源：default = ANCHORS.leaf / blossom = ANCHORS.
  // crownBlossom——零手写十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '长季·常绿深绿宽幅密丛', swatch: hexOf(VIBURNUM_PRESET_SWATCH.default) },
    { id: 'blossom', label: '花季·覆冠白花远读混相', swatch: hexOf(VIBURNUM_PRESET_SWATCH.blossom) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum 同例第二数据点，仅此
  // 一处）：default/blossom 两卡 geometry 不同（default 全对列叶卡人口 vs blossom
  // 圆锥序 + 成叶混布人口——卡内容分源）——ProceduralSourceCache 读本字段令共享键
  // 含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-10-06 + 3c 裁定 A 回调轮：h
    // 3.51–5.89 / w 3.42–5.29——双卡合读〔default/blossom 簇位表 rng 恒等，卡内容
    // 分源的卡域外伸差异 ⊂ 舍入位〕）。物种锚 slot-0 **4.63m 高**（default /
    // blossom 4.56——NC State 典型带 3–6m 中位锚 4.5 +2.8% ⊂ ±10% 宽带）；体量
    // 差异轴 slot-4 ≈3.5〔典型带下段〕/ slot-5 ≈5.6〔典型带上段逼近——上限 6.0
    // 硬界内，10–15m 老株域外记档〕——⊂ 灌木域声明带工程外沿（大体量首例）；w/h
    // 全带 **0.755–1.17 ⊆ 族工程带 [0.74, 1.22]**（slot-1 直立窄端 3a 涌现 0.67
    // 越下界经 3c 裁定 A 物理轴回调收敛 0.755——stemLean 5–17° + curve 0.28，
    // 直立身份保持〔lean 均值 11° < slot-0 12.5°〕；slot-2 宽扁端 1.17 带内宽端）
    heightRange: { min: 3.5, max: 5.9 },
    widthRange: { min: 3.15, max: 5.35 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.3 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return VIBURNUM_SHAPE_PROFILES[Math.min(slot, VIBURNUM_SHAPE_PROFILES.length - 1)]!;
  }
  return VIBURNUM_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.3 裁定 5）：几何路由 default/blossom 两卡源
  // （blossom = 卡内容分源〔结构级〕；未知卡 id 回退 default——值域校验归 Renderer
  // resolvePoolKey 单一 choke point，工厂不做第二套校验，校验双写会漂移）
  const preset: ViburnumCardPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildViburnumGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随两卡
  // 色域路由（blossom = 白→黄白同簇转色 age 场）/ canopyDepth 不随卡分叉（两卡共享
  // 深度链——影 pass 卡影裁切，koe「深度色无关」先例同款；档位随 level 匹配）
  const { bark, canopy, canopyDepth } = buildViburnumMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
