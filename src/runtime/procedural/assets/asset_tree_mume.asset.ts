/**
 * runtime/procedural/assets/asset_tree_mume.asset —— 程序化植物资产：梅花
 * （*Armeniaca mume* Sieb. var. *mume*〔FRPS 38 原变种口径，现口径 *Prunus mume*
 * Sieb. et Zucc.〕，蔷薇科李（杏）属落叶小乔木，T013.4 阔叶家族**第十七实例**——
 * **花木族第四成员：白系回环第二点 + 单生朵卡布局第三式〔腋生节位列〕+ zigzag 强
 * 表达首例〔新骨架枝姿语言位〕+ 先花后叶满壳双卡（yedoensis 型）方法复制第三例 +
 * 树皮第 19 新语言〔灰绿平滑带〕**；方法复制自紫叶李 asset_tree_cerasifera（单生
 * 朵卡 + 双卡分源最近先例）+ 碧桃 asset_tree_persica（先花后叶满壳 default/foliage
 * 卡位语义 + 5.5m 树高档），公园单干中龄个体 ≈5.5m〔树高生产锚 4–10 m 三源承重，
 * NC 15–20ft 公园典型中值——**材质树高锚 5.5 预定（×0.18182）对账锚**〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等 69690——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控 +
 * default 壳带存活地板阈值〕+ **zigzag 折角全确定性零 rng**，mumeGeometry 模块头
 * 设计①②③），几何生成全部在 ./tree/mume/mumeGeometry（五级递归分枝 + 锥度枝干 +
 * **zigzag 末级枝**〔L4 八段/L5 六段方位角交替折角 25–40°——新语言位〕+ **腋生节位
 * 卡簇**〔L5 三节位列 + 贴节位朝外竖卡〕+ 冠内通透三规则 + 树皮近景微起伏〔第 19
 * 语言平滑缓变浅浮雕〕——家族方法整体复制）；梅花算法细节：**双卡分源**（default =
 * 花期白-淡粉单瓣满壳裸枝相〔花卡 0.95 近满布 + 零星叶 0.025 + 裸枝 0.025 + 壳带
 * 地板 0.98〕；foliage = 花后绿叶满冠〔叶卡 only〕——卡人口表 MUME_CARD_POPULATIONS
 * 键控、骨架/干/密度场共享）、**单生朵卡复制第二例 + 腋生节位列布局第三式**（1 卡
 * = 1 朵单生花〔稀同芽 2 朵并生——FRPS「花单生或有时2朵同生于1芽内」三源 Verified〕：
 * 竖直四边形 2 tri、宽 0.10–0.15 × **长/宽 = 1/0.85 冻结比例**〔材质-几何冻结接口，
 * **卡宽中值 0.125 = 合并对账项①**〕、法线水平**朝外**〔自簇心外向——腋生花面朝
 * 枝外；**合并对账项②：卡法线与 UP 非共线**〕、簇位 = 末级 zigzag 枝节位列〔L5
 * 外段三节 + L4 一节，节距 ≈ 4–8cm 与真实节间 2–5cm 带同量级〕、朵/瓣/蕊心/萼环/
 * 蕾渐变归 mumeMaterials SDF 层）、**zigzag 强表达首例**（末级 L4/L5 方位角交替
 * 折角——25°+逐枝散列×15°、段序奇偶交替、零 rng；大枝斜伸-开张宽缓弧走参数域〔FRPS
 * 「枝条直立或斜展」纲领〕；**花期裸枝态 zigzag 直接可见 = 与花壳同帧身份**）、
 * **圆头-椭圆开张冠**（46–62° 斜伸-开张中带 + upturn 低正→微负链 + 干向长度分级
 * ×1.08→×0.76 + 角度梯度 +10…12°→−5…−7°——koe/cerasifera 圆头开展档，无拱起
 * 漂移）、**体量档差异轴**（heightDomain 逐槽——slot-4 ≈4.7m〔NC 15ft 下沿〕/
 * slot-5 ≈6.4–6.5m〔FRPS 4–10m 上段〕）、**第 19 皮语言几何侧**（灰绿平滑带：
 * 0.011/{3,5}/drift 3 低谐波低游走缓变浅浮雕——vs 第 18 横纹系高游走短纹；基色
 * 灰绿/光泽/小枝 polished shiny green 归 3b 材质）、**果不建模**（三判据全否零果
 * 字段——Constraints 记档 profile 模块头）——全部数值依据 docs/research/
 * mume-reference.md Spec 1.0（主代理采样终审零修正 2026-10-02），逐字段注释见
 * ./tree/mume/mumeShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十七实例
 * （+ 资产侧 MumeShapeProfile 扩展：heightDomain 逐槽体量域）；build 内做
 * morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落
 * slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0 锚点
 * morphSeed（morphSeedOf('asset_tree_mume', 0)——与 ProceduralSourceCache 传入值
 * 逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈5.5m 高（树高生产锚 4–10 m 三源承重——
 * **材质树高锚 5.5 预定对账：slot-0 实测涌现 5.480/5.453（default/foliage）偏差
 * −0.4%/−0.9% ⊂ ±2% 一次锚准，零校准轮**——persica 先例教训吸收）；8 槽带
 * 4.61–6.52m 高 / 4.23–6.74m 宽（proceduralProfile 全槽实测带，2026-10-02 Step 3a
 * 探针五轮回调收口）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/mume/mumeMaterials——
 * **3b 已交付**，冻结接口对账完成〔对账项①卡宽中值 0.125 + 冻结比 0.85；对账项②
 * 花卡法线恒水平朝外〕）：createMumeBarkMaterial(level) / createMumeCanopy
 * Material(level, preset) / createMumeCanopyDepthMaterial(level)：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 25966 恒等口径）—— createMumeBark
 *        Material(level)：**第 19 皮语言灰绿平滑带**（基色 #8a8f83 灰绿带绿调 +
 *        平滑主态 roughness 0.63 + 小枝 polished shiny green 三带 + 干基暗化——
 *        FRPS「树皮浅灰色或带绿色，平滑」+ NC "light gray and smooth" Verified；
 *        **零皮孔横纹语**——vs 第 18 系横纹带场整段不进）；geometry 只管平滑缓变
 *        浅浮雕（实测环极差 1.34–2.61%）；uv = 环向 θ/2π × 弧长 ×0.5（≤≈1.43
 *        ——组 0 私有域）
 *      1 冠卡（花卡 + 叶卡——花卡入卡组：v 域自 v=0 起与皮管弧长域不可同材质共存，
 *        三先例同款组归属）—— createMumeCanopyMaterial(level, preset)：**按 uv
 *        v 域分流**——花域 v∈[0.0, 5.95] 花 SDF（1 朵单生稀 2 并生 + 近无梗贴节
 *        收窄带 + 花径 2–2.5cm 单瓣 5 圆瓣平开碟形〔免 atan 复数幂 cos5θ + 瓣端圆
 *        三项移除〕+ 蕊心淡黄可见 + 萼紫红褐近景子域 + 蕾粉端→开白-淡粉渐变
 *        ——横向坐标 dot(position, cross(UP, normal)) 方案 A 重建 /0.125 归一，
 *        vTreePos/vCardNrm 同名同值接线）/ 叶域 v∈[6.0, 6.97] 叶 SDF（卵-椭圆
 *        1.6–1.8:1 逐叶变奏 + 小锐锯齿单级载波 + 腺点近景弱表达——长宽比谱位由
 *        本表 proceduralProfile 侧几何 leafAspect 域承载）+ **preset 双路由**
 *        （default 全域〔花 + 零星叶〕/ foliage 叶域 only〔花域分支不编译〕）+
 *        风动（aSeed 整树缓摆 + aBend 快颤两档——花卡高频低幅最小档〔近无梗 2mm〕/
 *        叶卡中频中幅；树高锚 5.5 ×0.18182 与本表实测锚对账）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createMumeCanopyDepthMaterial(level)（档位匹配，分档语义在工厂内；
 *      SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；不随卡
 *      分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用）：aLeafRand（逐卡随机 ∈ [0,1)，同卡 6 顶点
 *      同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；两角色同契约；皮组
 *      恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，
 *      几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset 进
 *      sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；**两卡
 *      geometry 不同**（default 花期满壳卡人口 vs foliage 绿叶满冠卡人口——双卡分源
 *      几何），T013.1 3c 修复机制直接复用（第四消费者）：ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（三先例同款记档——非阻塞：default = 花期满壳身份正是散布背景主用例）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      蕊色弱表达档/萼环/蕾渐变/花梗收窄带（归材质 SDF）、小锐锯齿/卵-椭圆变奏/两面
 *      色差/透射/腺点（归材质 SDF）、小枝光泽绿/干基灰绿/老化剥落沟洼（归材质 3b）、
 *      果（零果字段——三判据）、芳香（三源确认不建模）、照水/龙游/杏梅/果梅/深红端/
 *      复瓣/绿萼洒金/野生变种（口径排除域外）——详见 mumeShapeProfile 模块头。
 * LOD（T013.4 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 mumeGeometry 模块头；Mid
 *      卡掩码 6 选 3〔j%2<1〕、Low 壳卡〔default 花壳 0.85 / foliage 绿叶壳 0.59——
 *      档间剪影按卡语言延续〕），材质档位变体与 customProgramCacheKey 档位唯一在
 *      mumeMaterials；levels 声明三档（D27 首版最小化 [{id}]——调度阈值归 Runtime
 *      常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——mumeGeometry 模块头引用此处）：锁定预算（三角形，
 *      皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——**家族行沿用**
 *      （docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6 锁定不重开；本任务
 *      不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-02 Step 3a 探针五轮回调
 *      收口——zigzag 八/六段拓扑终版 + 逐槽 heightDomain/cwr/簇间距回调记档见
 *      mumeShapeProfile 各槽注释）：High 总面 **30378–32350**（default 30378–32350 /
 *      foliage 30676–32150；default 卡 = 花卡 2407–3080 + 零星叶 55–112 不发射 +
 *      裸枝 ~60–130 不发射；皮恒 25966——结构性上限 39574〔皮 + 6804 候选 × 2，
 *      100% 存活最坏情形〕≤ 家族行 40000 的结构性保证见 profile 模块头算术摘要）；
 *      Mid 总面 **7996–9082**（卡掩码 6 选 3 + 皮 5826）；Low 总面 **2270–2862**
 *      （壳卡 = 保留簇 464–633 × 2 × 2 + 皮 330——归账随卡：default 恒花壳 /
 *      foliage 恒绿叶壳）；rng 消费 slot-0 三档 × 双卡恒等 **69690**（快照锁）、
 *      跨槽 69324–70212（随保留簇数浮动——通透 roll 计数机制，家族同款）；minY
 *      三档全 0；**zigzag 档间不变量**：三档折角账目逐位同源（全分辨率路径决策——
 *      Low 不发射末级管但 zigzag 照常施加，档间语言位一致）。
 * swatch 三处同源（**3b 已交付，本表 import 锚定**——派遣简报冻结接口）：本表
 *      presets ↔ mumeMaterials 导出常量（MUME_FLOWER_CARD_COLOR 0xf2e1e5 白-淡粉
 *      水红 / MUME_FLOWER_BUD_COLOR 0xeab2c4 蕾深粉 / MUME_LEAF_CARD_COLOR
 *      0x649a4c rich green 中值）↔ BROADLEAF_CANOPY_CROWN_PRESETS 白系花相冠行
 *      （3c 接线，归 3c 域——MUME_PRESET_COLOR_ANCHORS 导出供 3c 冠色行/审计对账
 *      消费）；冠变干不变：两卡干/骨架/皮相同渲（第 19 皮语言），远景 canopy 冠色
 *      随卡（default 白-淡粉花相冠 / foliage 绿冠）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildMumeGeometry } from '../tree/mume/mumeGeometry';
import { MUME_SHAPE_PROFILES } from '../tree/mume/mumeShapeProfile';
import type { MumePresetId } from '../tree/mume/mumeShapeProfile';
// 3b 已交付（mumeMaterials——park-shader-agent）：冻结接口签名 + 三色锚常量 import
// 锚定（三处同源锚点之二——派遣简报冻结接口：色锚所有权在材质文件）
import {
  createMumeBarkMaterial,
  createMumeCanopyDepthMaterial,
  createMumeCanopyMaterial,
  MUME_FLOWER_BUD_COLOR,
  MUME_FLOWER_CARD_COLOR,
  MUME_LEAF_CARD_COLOR,
} from '../tree/mume/mumeMaterials';

/** 色值 → CSS swatch 串（浏览器色点 UI 数据色——metadata-taxonomy 口径） */
const toSwatchHex = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

/**
 * 三处同源色锚对账导出（本表 swatch 消费 FLOWER/LEAF 两色；BUD 蕾端色锚经本导出
 * 锚定——3c 冠色行与审计对账消费，swatch 无蕾端字段；三处同源 = 本表 ↔
 * mumeMaterials 常量 ↔ 3c BROADLEAF_CANOPY_CROWN_PRESETS）。
 */
export const MUME_PRESET_COLOR_ANCHORS = {
  flower: MUME_FLOWER_CARD_COLOR,
  bud: MUME_FLOWER_BUD_COLOR,
  leaf: MUME_LEAF_CARD_COLOR,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_mume',
  name: '梅花',
  category: 'plant',
  tags: ['植物', '树', '梅花', '梅', '观花', '先花后叶', '白花', 'zigzag', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.4 八槽形态向量全量交付——体量档差异轴含逐槽 heightDomain）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十六先例量级（D13 无新增依赖）
  triangleCount: 31124, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 25966 恒定 + 花卡 2513×2 + 零星叶 66×2 = 31124——2026-10-02 Step 3a 探针五轮回调收口终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy →
  // Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**白系花相冠行 = 白系回环第二点**（BROADLEAF_CANOPY_CROWN_PRESETS
  // 加行 + CANOPY_SPECIES 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——三先例
  // 同款时序）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十七实例（tree/broadleaf/，T010.1；蔷薇科李（杏）属落叶小乔木按家族形态域归 broadleaf——观花/白系为语言轴非形态域分类轴（013.1 裁定同构：圆头-椭圆开张冠 ⊂ 阔叶参数域 + 花卡/zigzag = 资产侧语言位，零契约级结构需求——不新增形态域行）
  // 色卡（T013.4 双卡——yedoensis 型复制第三例：卡 = 形态语义卡（几何分源）非纯色
  // 卡）：default = 花期·白-淡粉单瓣满壳（**白系回环第二点**——#f2e1e5 白-淡粉水红
  // R−G = 17〔yedoensis 白主调 R−G = 8 的淡粉上探，与白主调可分；全族链 8 → 17 →
  // 20〔cerasifera 粉白〕→ 36〔persica 淡红〕——同色域花型谱系分化承担互斥〕＝
  // mumeMaterials MUME_FLOWER_CARD_COLOR 三处同源 import）/ foliage = 花后·绿叶
  // 满冠（#649a4c rich green 中值 = MUME_LEAF_CARD_COLOR 三处同源——Spec 灰绿〔FRPS〕
  // vs rich green〔NC〕张力取中值记档）。冠变干不变：两卡干/骨架/皮相同渲（第 19 皮
  // 语言），远景 canopy 冠色随卡（白-淡粉花相冠 / 绿冠）；物种表行〔风动/变奏/干柱
  // 色转录〕随 3c 回填（metasequoia「3a 先锁色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '花期·白花满枝', swatch: toSwatchHex(MUME_FLOWER_CARD_COLOR) },
    { id: 'foliage', label: '花后·绿叶满冠', swatch: toSwatchHex(MUME_LEAF_CARD_COLOR) },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第四消费者，仅此
  // 一处——T013.1 缓存共享层机制）：两卡 geometry 不同（default 花期满壳 vs foliage
  // 绿叶满冠）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.4 Step 3a 探针五轮回调收口 2026-10-02：
    // h 4.608–6.516 / w 4.225–6.737——双卡合读）。物种锚 slot-0 **5.480/5.453m 高**
    // （树高生产锚 4–10 m 三源承重，NC 15–20ft 公园典型中值 5.5 预定锚——**偏差
    // −0.4%/−0.9% ⊂ ±2% 材质锚带一次锚准，零校准轮**；比 cerasifera ≈6.0 矮半档、
    // 比 persica ≈4.9 高半档、比 yedoensis ≈9.3 矮两档）；体量差异轴 slot-4 ≈4.7 /
    // slot-5 ≈6.4–6.5（4–10m 域宽的槽内展开）；**w/h 涌现带 0.904–1.051：8 槽 ×
    // 双卡全带 ⊂ 生产锚 [0.9, 1.1]（宽≈高——NC「equally as wide」承重；五轮回调
    // 收口记档见 mumeShapeProfile 各槽注释）**
    heightRange: { min: 4.6, max: 6.6 },
    widthRange: { min: 4.2, max: 6.8 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.4 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十六先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return MUME_SHAPE_PROFILES[Math.min(slot, MUME_SHAPE_PROFILES.length - 1)]!;
  }
  return MUME_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.4 双卡分源——yedoensis 型第三例）：**进几何路由**
  // （default = 花期满壳裸枝卡人口 / foliage = 绿叶满冠卡人口——geometry 随卡分源，
  // D19.2 结构级变体语义）+ 冠卡材质尾参（koe T024.2 先例语法——foliage 花域分支
  // 不编译）；未知卡 id 回退 default（值域校验归 Renderer resolvePoolKey 单一
  // choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: MumePresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildMumeGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createMumeBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；花卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createMumeCanopyMaterial(level, preset); // 组 1（花域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；foliage 卡花域分支不编译——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe/yedoensis/cerasifera/persica
  // 「深度色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createMumeCanopyDepthMaterial(level),
  };
}
