/**
 * runtime/procedural/assets/asset_shrub_nandina —— 程序化植物资产：南天竹
 * （*Nandina domestica* Thunb.〔FRPS 29:52 条目 1 正名南天竹/蓝田竹/红天竺——小檗科
 * Berberidaceae 南天竹属，**单种属**〔FRPS「仅有1种」+ FOC「One species」双志书
 * 直证——属即种身份锚〕，常绿小灌木），T014.4 灌木族**第四成员**——**复叶语言
 * 族内首例**（三回羽状复叶 1 卡 = 1 整叶——koe 跨族先例承接第三消费者）+ **观叶
 * 首例**（绿→秋冬红季相——族内首例观叶造型灌木）+ **果卡线开线首例**（红果 Showy
 * 经冬不落三判据全过——NC State 权威）+ **cane 型疏朗丛**（「茎常丛生而少分枝」
 * 族内唯一志书级丛生直句——「上部叶冠 + 下部裸茎」二段剪影）+ 石景配植/庭院造型
 * 消费位（昆明局政府源）。方法复制自 viburnum asset_shrub_viburnum（**主参照——
 * 同族最近先例**：入口契约组织 + preset 尾参路由 + presetSplitsGeometry 卡内容
 * 分源 + LOD 三档 + 资产模块头账目口径），消费造型档自然丛中龄个体 ≈1.4m〔P4
 * 昆明 1–1.5m + P1 杭州/P3 厦门合域中位承重——Spec §2 照片消费态带；NC State
 * 0.9–2.4m 带内〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params
 * .seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同
 * 结果；**双卡 rng 恒等**：default/autumn 同槽同 seed 消费次数逐位恒等 **4356**
 * 〔slot-0 三档 × 双卡六组合真流实测——骨架/干/枝/簇位生成不读 preset，preset 只
 * 进「消费后映射」〔default 全存活卡 → 复叶卡 ∥ autumn 末级顶位簇候选末位 →
 * 顶生拱垂果序卡——nandinaGeometry 模块头设计①②③〕），几何生成全部在
 * ./tree/nandina/nandinaGeometry（cane 型多干基盘丛发射骨架〔两级短链 + 首过渡
 * ts 0.42 高位〕+ 复叶卡/果序卡双卡语言 + 三域卡组 v 域 + 通透过滤 + minY 精确
 * 贴地）；全部数值依据 docs/research/nandina-reference.md Spec **@1.0**（主代理
 * D38 终审 2026-10-06 零修正：硬数值抽查 7/7 逐位一致 + P1/P3 三问一致），逐字段
 * 注释见 ./tree/nandina/nandinaShapeProfile（Step 2 交付——**该文件只读**）。
 * 形态参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile（**定稿后第二
 * 纯消费成员**——51/51 逐字段消费零字段增删/改名/类型变化，稳定性第三轮续证
 * 〔014.2 定稿复核 + 014.3 纯消费第一例后本例续证〕）；build 内做 morphSeed →
 * slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共
 * 签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_nandina', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。
 * 尺度参照真实灌木：**消费主档 1–2m × 直立窄幅**（NC State Dimensions 0.9–2.4 高
 * × 0.6–1.5 宽高>宽 + Habit Erect 单值 [5]——**w/h 工程带族普适性首证伪点**：
 * slot-1 直立窄端 0.62 越族带下界 0.74 记档归族门重估〔裁定 5〕；种锚 1–3m 上端
 * 2m+ 老株语境域外记档）；8 槽实测带（双卡合读，High 档，Step 3a 探针 2026-10-06）
 * 高 **1.13–2.06m** / 宽 **1.34–1.90m**（slot-4 小体量 ≈1.13 / slot-3 偏丛主干
 * ≈2.06——体量序涌现面成立；slot-0 锚涌现 1.32 ⊂ 锚 1.4 ±10% 宽带）；**涌现
 * w/h 0.92–1.34 记档**（大卡外伸主导的物理轴张力——卡宽 0.30–0.45 族先例 4×
 * ⇒ 物理冠幅 = 干姿位移 + 大卡外伸共构；envelopeWidthRatio 仅密度场参考系
 * 〔pittosporum slot-2 惯性零先例第三例放大〕；几何侧两轮收档〔伞面外拱拱垂 +
 * 侧枝水平分量中位 0.62〕后按校准护栏封顶，物理轴收敛杠杆 = stemLean/stemCurve
 * 归 3c 像素量化后主代理裁定——nandinaGeometry 模块头涌现宽物理轴记档）；
 * **M8 机位档回归第四例**（1–2m @8m ≈ euonymus 同档——任务书裁定 8；VIEW_
 * TARGET_Y 定档归 3c）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/nandina/
 * nandinaMaterials——**3b 并行交付位〔冻结接口〕**：buildNandinaMaterials(level,
 * preset) 单入口三件套 { bark; canopy; canopyDepth } + 色锚单源
 * NANDINA_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结——3b/注册面 import
 * 消费，本表 swatch 与 3c CROWN_PRESETS 均自该导出，零手写十六进制〕；按 uv v
 * 域三域分流〔**族内三域卡组第四数据点**：叶域 v ∈ [0.0, 2.97]（u = 卡内横向
 * 0–1 空间坐标——014.1 修复轮族契约）/ 果序域 v ∈ [3.0, 5.95]（u = 逐卡相位
 * ——花木族花/果卡契约，横向空间坐标由方案 A 位置投影重建，**归一分母 = 几何侧
 * 冻结导出 FRUIT_PANICLE_CARD_W_MID = 0.18625**〔nandinaGeometry 单源——3b
 * import 消费禁硬编码〕）/ 皮域 v ∈ [6.0, 6.97]（逐管归一弧长——**枝龄 v 域门控**
 * ：幼枝红 twigColor ↔ 老干灰 oldStemColor，FRPS 两段谱系两端的 3b 消费面，
 * import ANCHORS.twig/oldStem 单源禁手写）；域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 两级枝 + 底盖——纯拓扑 1116 恒等口径）—— bark 件：
 *        **皮语言不立号第四例维持 + 前提反转记档**（裁定 7——cane 型疏朗丛皮面
 *        可见度高：「叶幕密生皮面可见度低」的不立号前提本种反转，族内若开皮线
 *        本种与 viburnum 并列首位候选记档；两段谱系由枝龄 v 域门控两端承载，
 *        cane 光滑质感〔光滑无毛 + unarmed + cane-like〕归 3b 细节位；**bark
 *        配方不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（复叶卡 + 果序卡〔autumn〕——三域卡组）—— canopy 件：复叶 SDF
 *        （**族内首例复叶卡式**：三回羽轴分区分档〔三级羽轴 SDF——koe 二回羽片
 *        带语言深化〕+ 小叶椭圆-披针 2–10 × 0.5–2cm 全缘渐尖近无柄谱 + 平展伞形
 *        卡比例〔宽>长 sub-1.0〕+ 两面色差 + 背光透射 + **autumn 红叶键控场**〔绿
 *        →红紫域 3b〕）+ 果序 SDF（**果卡线开线首例**：红浆果 5–8mm 序级统计谱
 *        〔多熟度绿黄→红橙 + 稀橙红/紫红端〕+ 锥形轮廓 + SDF 尺度归一
 *        FRUIT_PANICLE_CARD_W_MID；朵/果级亚像素零承诺）+ 风动（aSeed 整丛缓摆
 *        + aBend 卡级两档 v 域路由——**果序卡硬轴档**）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 *      **【3a ∥ 3b 并行期占位】**：nandinaMaterials.ts 归 park-shader-agent 3b
 *      并行交付（文件集不相交纪律——本入口不 import 尚不存在的模块，typecheck
 *      须绿）；并行期 build 用本文件私有占位三件套（Standard 材质 + ANCHORS
 *      单源色，customDepthMaterial 缺省不挂——影走实心几何），**3a∥3b 合并对账
 *      时替换为 buildNandinaMaterials(level, preset) import**（冻结命名——派遣
 *      简报冻结接口 4；euonymus「冻结命名 + 合并对账校正 import」同款接线纪律）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；果序卡 uv.u 同值双消费；皮组
 *      恒 0）、aBend（风动摆幅权重，卡内根→尖非降——两卡种同公式，果序卡硬轴档
 *      契约实值；皮组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零
 *      提供）；vTreePos/vCardNrm = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset
 *      进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；
 *      **default/autumn 两卡 geometry 不同**（default 全复叶卡人口 vs autumn 复叶
 *      + 顶生果序卡混布人口——卡内容分源；pittosporum/viburnum 同例第三数据点），
 *      ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；
 *      Renderer resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default = 常绿
 *      深绿疏朗丛正是散布背景主用例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 NANDINA_PRESET_COLOR_ANCHORS 消费〔单源在 profile——
 *      Step 2 冻结〕，色值零双写零手写十六进制）**：default = 长季·常绿深绿疏朗
 *      丛（**#2c5a4c** 深绿〔「上面深绿色」FRPS 主锚志书级 + bluish-green 张力端
 *      分置记档——蓝绿调 undertone 归 3b 键控〕——**常绿身份卡**，石景配植/庭院
 *      墙角廊边的自然态读向）/ autumn = 秋冬·红叶红果同窗（**#7b3a41** = autumn
 *      ×0.65 + leaf×0.25 + fruit×0.10 **65:25:10 派生锚**——P3「约半树红橙铜调叶
 *      + 红果同窗」的远读混相〔红叶主导 + 绿叶保留 + 红果点彩〕；CROWN_PRESETS
 *      autumn 行用〔3c 接线——裁定 9 双行〕；**冠变干不变**：两卡干/骨架/皮相同
 *      渲）。
 * **autumn 果序卡人口实测记档（3c 裁定 A 两轮校准后复测 2026-10-06）**：8 槽
 *      **4–18 株⁻¹**
 *      （slot-0 = 4——末级顶位簇〔茎顶终止位〕簇内候选末位 j=2 的存活映射：顶位
 *      L2 簇保留 13 × 末位候选存活率；伴生复叶零减载——autumn 叶冠即红叶身份的
 *      满叶语义；校准干姿收紧令簇位互杀加剧 → 人口带下移〔原 5–21〕）。人口回调
 *      杠杆 = profile 簇位布局/簇抑制域（主代理裁量，3c 像素
 *      量化对账后裁定；几何侧果位路由零 rng 恒等不破）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：花（三判据否决裁定 4——圆锥序 20–35cm 大白序可辨但花身份从属观叶
 *      观果主语境 + 白花谱位同类 + 主语境覆盖否；**果序拱垂姿态已由 autumn 果卡
 *      承同位器官身份**）、宿存花柱（小檗科果型弱档——裁定 2 不建）、下部落叶叶基
 *      （Bean's 近景细节档）、变体卡（'Nana'/'Fire Power' 不育矮型组「几乎无果 +
 *      复叶退化」与原种身份反向——裁定 6 记档归族门变体线）、朵/果级（5–8mm
 *      @M8 亚像素——序级统计表达零朵级承诺）、入侵性/毒性语义（美国语境 meta
 *      记档——域外负面不承中国消费位）——详见 nandinaShapeProfile 模块头。
 * LOD（T014.4 三档交付，家族方法复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流同骨架/簇位决策
 *      （档间不变量、发射计划见 nandinaGeometry 模块头；**Mid 卡掩码 j%2<1 = 3
 *      选 2**〔K3 奇数的族掩码语义取整档——果序末位 j=2 保持入选 = autumn 果身份
 *      Mid 延续〕；**Low 逐保留簇壳卡**〔stride 1 全簇壳——总量结构性低位下保
 *      剪影连续；竖向居中锚定不涨出 High bbox；**两卡同 default ⇒ Low 双卡几何
 *      逐位恒等**——果序 @Low 亚像素 + autumn 远读红冠身份由 3b 叶色键控承载，
 *      pittosporum blossom 同款先例〕）；levels 声明三档（D27 首版最小化 [{id}]
 *      ——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-06，规范种子 morphSeedOf——nandinaStructure/Lod 分件 48 组合全表
 *      锁，**3c 裁定 A 两轮校准后复测**）：**High 总面 1206–1368 ≤ 20000**（slot-0
 *      default 皮 1116 + 复叶卡
 *      79×2 = **1274** / autumn 皮 1116 + 复叶 75×2 + 果序 4×2 = 1274——**双卡
 *      同值**：果序置换复叶 1:1 守恒 ⇒ 总面与 preset 无关的结构性保证；结构性
 *      上限 1980〔皮 1116 + 卡候选 432×2，100% 存活最坏情形〕）；**Mid 552–668**
 *      / **Low 600–704**——**全档结构性低于族带 Mid/Low 下段**（少大卡构型：
 *      卡面积 ≈ 族先例 5–14× ⇒ 三角形计数与叶面积覆盖在卡尺度跳档时不可同带平移
 *      ——面积等效密度对账记档见 nandinaGeometry 模块头；**主代理已裁定 2026-
 *      10-06 不硬断族带下限**——测试锁实测值 + 预算带第四数据点 + 族带重估归族门
 *      〔任务书裁定 9〕）；rng 消费 slot-0 三档 × 双卡六组合真流恒等 **4356**
 *      （快照锁——Structure/Lod 测试）；minY 三档全 0。
 * 涌现带校准记档（**3c 裁定 A 已执行——两轮封顶**）：slot-0 涌现 1.34
 *      （default/autumn 同值——骨架同源；对 profile slot-0 heightDomain [1.32,
 *      0.16] 域中值锚 1.4 偏差 −4.3% ⊂ ±10% 宽带；STEM_RISE_BOOST 0.80 两级短链
 *      链高补偿档）；3b 材质树高锚同源直读 heightDomain 涌现值无独立锚值——越带
 *      报回主代理不自行调带。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildNandinaGeometry } from '../tree/nandina/nandinaGeometry';
import {
  NANDINA_CARD_PRESETS,
  NANDINA_PRESET_COLOR_ANCHORS,
  NANDINA_SHAPE_PROFILES,
} from '../tree/nandina/nandinaShapeProfile';
import type { NandinaCardPresetId } from '../tree/nandina/nandinaShapeProfile';
import { buildNandinaMaterials } from '../tree/nandina/nandinaMaterials';
// 3b 交付（park-shader-agent 并行——冻结接口 4）：buildNandinaMaterials(level,
// preset) → { bark; canopy; canopyDepth } 单入口三件套 + 色锚单源
// NANDINA_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结）。**3a∥3b 合并对账收口
// （2026-10-06，3c 接线）**：占位三件套整函数删除、替换为下方真实 import——冻结
// 命名逐位对上（buildNandinaMaterials(level, preset) 三件套 { bark; canopy;
// canopyDepth }；FRUIT_PANICLE_CARD_W_MID 0.18625 落 3b 预期带〔合并对账项①〕/
// 果卡 ASP 1/0.65 按几何真相源校正〔项②〕——两端已由 3b 侧记档收口，本侧零偏
// 离裁定）。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.leaf 常绿
 *  身份卡 / autumn = ANCHORS.crownAutumn 65:25:10 红叶红果同窗派生锚〔CROWN_PRESETS
 *  autumn 行同源——3c 接线经同一导出〕） */
const NANDINA_PRESET_SWATCH = {
  /** default 深绿（= 锚 leaf #2c5a4c——常绿身份卡；profile 单源） */
  default: NANDINA_PRESET_COLOR_ANCHORS.leaf,
  /** autumn 红叶红果同窗远读混相（= 锚 crownAutumn #7b3a41——autumn×0.65 +
   *  leaf×0.25 + fruit×0.10 派生锚，profile 单源；CROWN_PRESETS autumn 行同源） */
  autumn: NANDINA_PRESET_COLOR_ANCHORS.crownAutumn,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_nandina',
  name: '南天竹',
  category: 'plant',
  tags: ['植物', '灌木', '南天竹', '南天竹属', '单种属', '常绿', '观叶', '观果', '复叶', '石景配植', '庭院造型', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.4 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，直立窄幅首证伪带）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 1274, // 实数 = slot-0 锚点 High 档结构计数（皮 1116 恒定 + 复叶卡 79×2——**3c 裁定 A 两轮校准后复测 2026-10-06**；多档起声明面取细模档；双卡同值——果序 1:1 置换守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第四例入链**——1–2m 直立窄幅疏朗丛的远距剪影 + autumn 红冠远读
  // 〔CROWN_PRESETS autumn 行 3c 接线——经 ANCHORS.leaf / crownAutumn 与本表
  // swatch 同源〕）；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供
  // （物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第四消费者**（taxonomy 3→4 归 3c 注册面——定稿后第二纯消费成员：51/51 零字段增删的稳定性第三轮续证）
  // 色卡（T014.4 两卡——裁定 3/6：default 身份卡 + autumn 结构级变体卡〔卡内容分源
  // ——红叶键控 + 顶生果序卡新增人口〕；无 clipped〔本种消费形制 = 色带列植/石景
  // 配植自然丛——昆明局政府源消费位全景无修剪几何语义〕、无变体卡〔'Nana'/
  // 'Fire Power' 不育矮型组与原种身份反向——记档归族门〕；swatch 两处同源：
  // default = ANCHORS.leaf / autumn = ANCHORS.crownAutumn——零手写十六进制；
  // **冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '长季·常绿深绿疏朗丛', swatch: hexOf(NANDINA_PRESET_SWATCH.default) },
    { id: 'autumn', label: '秋冬·红叶红果同窗', swatch: hexOf(NANDINA_PRESET_SWATCH.autumn) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum 同例第三数据
  // 点，仅此一处）：default/autumn 两卡 geometry 不同（default 全复叶卡人口 vs
  // autumn 复叶 + 顶生果序卡混布人口——卡内容分源）——ProceduralSourceCache 读本
  // 字段令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**3c 裁定 A 两轮校准后复测 2026-10-06：h 1.135–
    // 2.125 / w 1.217–1.646**——双卡合读〔骨架 rng 恒等，果序 1:1 置换守恒〕）。
    // 物种锚 slot-0 **1.34m 高**
    // （P4 昆明 1–1.5m + P1/P3 1.5–2m 合域中位锚 1.4 的 −4.3% ⊂ ±10% 宽带）；体量
    // 差异轴 slot-4 ≈1.14〔消费主档下段〕/ slot-3 偏丛主干 ≈2.13〔rank×1.50——种锚
    // 1–3m 域内、域上端个体读向〕/ slot-5 ≈1.95〔大体量端〕；**涌现 w/h 0.76–1.11
    // 两轮校准终值带**（原 0.92–1.34：卡上倾内收 + 大卡外伸 cap 0.11 + 干姿收紧
    // 共构；slot-0 锚 0.98 仍越 ≤0.85 目标——差距记档归 Step 4 主代理裁定〔校准
    // 护栏两轮封顶〕，nandinaGeometry 模块头涌现宽物理轴记档）
    heightRange: { min: 1.13, max: 2.13 },
    widthRange: { min: 1.21, max: 1.65 },
  },
};

/**
 * **3a∥3b 并行期占位三件套〔已删除——合并对账收口 2026-10-06（3c 接线）〕**：
 * 占位函数 buildNandinaMaterialsPlaceholder 整体移除，build 内消费 3b 真实
 * buildNandinaMaterials(level, preset) 三件套（含 canopyDepth 深度链接线——
 * 占位期「customDepthMaterial 缺省不挂」的过渡态终结；冻结接口 4 命名逐位对上，
 * 见文件头合并对账注）。
 */
/**
 * morphSeed → shapeProfile 路由（T014.4 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return NANDINA_SHAPE_PROFILES[Math.min(slot, NANDINA_SHAPE_PROFILES.length - 1)]!;
  }
  return NANDINA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.4 裁定 3/6）：几何路由 default/autumn 两卡源
  // （autumn = 卡内容分源〔结构级〕；卡位键域消费 NANDINA_CARD_PRESETS 表——冻结
  // 接口 2 的 import 消费位，未知卡 id 回退 default）
  const preset: NandinaCardPresetId =
    params?.preset != null && params.preset in NANDINA_CARD_PRESETS
      ? (params.preset as NandinaCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildNandinaGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随两卡
  // 色域路由（autumn = 红叶键控 + 果序统计谱）/ canopyDepth 不随卡分叉（两卡共享
  // 深度链——档位随 level 匹配）；**customDepthMaterial 通道接线（合并对账收口
  // 2026-10-06——占位期缺省不挂的过渡态终结，T009.5 契约通道）**
  const { bark, canopy, canopyDepth } = buildNandinaMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
