/**
 * runtime/procedural/assets/asset_tree_spectabilis.asset —— 程序化植物资产：海棠花
 * （*Malus spectabilis* (Ait.) Borkh.〔FRPS 36:385 条目 10；FOC Vol.9 现口径同——
 * 蔷薇科苹果属落叶小乔木〕，T013.5 阔叶家族**第十八实例**——**花木族第五成员：
 * 苹果属首例 + 团簇卡方法复制第二消费者〔伞房聚簇 4–6 朵 + 长梗 2–3cm 斜展疏松〕+
 * 花叶同放混布双卡（cerasifera 型）第二例 + heightDomain 逐槽体量域机制复制第二例
 * 〔mume 首例〕+ 皮第 19 语言同系变体〔灰褐平滑——去绿偏〕**；方法复制自紫叶李
 * asset_tree_cerasifera（default/blossom 卡位语义 + 逐簇混布壳——花叶同放型镜像
 * 第二例）+ 梅花 asset_tree_mume（heightDomain 逐槽机制 + 骨架/皮面直接模板）+
 * 东京樱花 asset_tree_yedoensis（团簇卡结构复制源），公园单干中龄个体 ≈6.0m〔树高
 * 生产锚 5–8 m 三源承重，「高可达8米」上限内公园典型中值——**材质树高锚 6.0 预定
 * （×1/6.0 写死）对账锚**〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/blossom 同槽同 seed 消费次数逐位恒等 77728——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控〕，
 * spectabilisGeometry 模块头设计①②③），几何生成全部在 ./tree/spectabilis/
 * spectabilisGeometry（五级递归分枝 + 锥度枝干 + **顶生聚簇卡簇**〔L5 枝端一簇倒序
 * 优先 + 外段近端候选让位 + L4 近端一位——伞房花序顶生枝端语义〕+ 冠内通透三规则 +
 * 树皮近景微起伏〔第 19 语言同系变体平滑缓变浅浮雕〕——家族方法整体复制）；海棠花
 * 算法细节：**双卡分源**（default = 长季绿叶满冠〔叶卡 only 无地板——yedoensis/
 * cerasifera foliage 同型〕；blossom = 花季花叶同放混布〔花簇卡 0.60 + 幼叶卡 0.35 +
 * 裸枝 0.05、无壳带地板——混布相配比阈值承载〕——卡人口表 SPECTABILIS_CARD_
 * POPULATIONS 键控、骨架/干/密度场共享）、**团簇卡复制第二消费者 + 参数改写**（
 * 1 卡 = 1 个顶生伞房聚簇〔近伞形 **4–6 朵**——FRPS/FOC/Bean's 三源同构；竖直四边形
 * 2 tri、宽 0.20–0.26 大花档 × **长/宽 = 1/0.85 冻结比例**〔材质-几何冻结接口〕、
 * 法线水平〔散列方位轴——团簇卡结构复制位〕；**长梗斜展疏松聚簇**〔梗 2–3cm 等长
 * 基点辐射球冠面、簇内孔隙大——vs 樱密团；「下垂」不成立：halliana 专属反证——
 * 朵位布点/卵形带爪瓣/蕾粉→开白双色/蕊盘黄/萼宿存弱表达归 spectabilisMaterials
 * SDF 层〕）、**宽圆-开张冠 + 梢端略上翘**（44–60° 斜伸-开张中带 + upturn 全正低链
 * 〔vase-to-spreading 双问承重〕+ 干向长度分级 ×1.08→×0.76 + 角度梯度 +10…12°→
 * −5…−7°——koe/cerasifera/mume 圆头开展档，无拱起漂移）、**体量档差异轴**
 * （heightDomain 逐槽——slot-4 ≈5.0m / slot-5 ≈7.0–7.15m〔5–8m 域宽的槽内展开〕）、
 * **第 19 皮语言同系变体几何侧**（灰褐平滑带：0.011/{3,5}/drift 3 低谐波低游走
 * 缓变浅浮雕——mume 同款机制值；基色灰褐 0x8d8a85〔**去绿偏——本表 SPECTABILIS_
 * PRESET_COLOR_ANCHORS.bark**〕/ 小枝老时红褐-紫褐〔三源 Verified〕归 3b 材质）、
 * **果不建模**（三判据全否零果字段——Constraints 记档 profile 模块头）——全部数值
 * 依据 docs/research/spectabilis-reference.md Spec 1.0（主代理采样终审零修正
 * 2026-10-03），逐字段注释见 ./tree/spectabilis/spectabilisShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十八实例
 * （+ 资产侧 SpectabilisShapeProfile 扩展：heightDomain 逐槽体量域——mume 机制
 * 复制第二例）；build 内做 morphSeed → slot → profile 路由（profileForSeed O(8)
 * 纯查表，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf('asset_tree_spectabilis',
 * 0)——与 ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈6.0m 高（树高生产锚 5–8 m 三源承重——
 * **材质树高锚 6.0 预定对账：slot-0 实测涌现 5.901/6.086（default/blossom）偏差
 * −1.6%/+1.4% ⊂ ±2% 一次锚准，零校准轮**；两卡差 = 花簇卡 0.24–0.31 卡长 > 叶卡
 * 0.09–0.16 的卡尖上伸带——锚带对两卡各自成立）；8 槽带 5.02–7.15m 高 / 5.34–6.89m
 * 宽（proceduralProfile 全槽实测带，2026-10-03 Step 3a 探针回调收口）；原点 =
 * 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/spectabilis/
 * spectabilisMaterials——**3b 并行交付中（park-shader-agent），冻结接口对账归主
 * 代理合并时**；冻结签名〔合并对账 2026-10-03 主代理裁定修正：**(level, preset)**——
 * 族内 17 先例一致序（yedoensis/cerasifera/persica/mume 同 (level, preset)），中断前
 * 本注释误记 (preset, level)〕：createSpectabilisCanopyMaterial(level,
 * preset) / createSpectabilisBarkMaterial(level) / createSpectabilisCanopyDepth
 * Material(level)）：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 22402 恒等口径）—— createSpectabilis
 *        BarkMaterial(level)：**第 19 语言同系变体（灰褐平滑——去绿偏）**（基色
 *        #8d8a85 灰褐去绿偏 + 平滑主态 + 小枝老时红褐-紫褐三源 Verified + 干基暗化
 *        ——三志书零树皮句文字缺口 + 照片弱读不承重：弱证据不立第 20 语言号，
 *        第 19 平滑机制同型〔vs mume 灰绿 0x8a8f83——去绿偏差分〕；**零皮孔横纹语**
 *        ——vs 第 18 系横纹带场整段不进）；geometry 只管平滑缓变浅浮雕（实测环
 *        极差带见几何模块头）；uv = 环向 θ/2π × 弧长 ×0.5（≤≈1.64——组 0 私有域）
 *      1 冠卡（花簇卡 + 叶卡——花簇卡入卡组：v 域自 v=0 起与皮管弧长域不可同材质
 *        共存，四花木先例同款组归属）—— createSpectabilisCanopyMaterial(level,
 *        preset)：**按 uv v 域分流**——花簇域 v∈[0.0, 5.95] 花簇 SDF（**顶生伞房
 *        聚簇 4–6 朵 + 长梗 2–3cm 等长基点辐射球冠面斜展疏松〔朵位布点语义——
 *        「下垂」不成立记档〕+ 花径 4–5cm 族内大花端 + 朵级卵形带爪瓣〔vs 先例
 *        倒卵圆瓣〕+ 蕾深粉→开白双色时相〔蕾端 36 深粉 → 开白 8——族内独有强对比〕
 *        + 蕊盘黄 20–25 瓣半长 + 萼宿存三角卵形弱表达〔苹果属身份点——SDF 域层 +
 *        亚像素可见性预期记档〕——横向坐标 dot(position, cross(UP, normal)) 方案 A
 *        重建 /0.23〔卡宽中值〕归一，vTreePos/vCardNrm 同名同值接线）/ 叶域 v∈
 *        [6.0, 6.97] 叶 SDF（椭圆-长椭圆 2.3–2.6:1 逐叶变奏 + 紧贴细锯齿单级细
 *        载波 + 新叶纯绿〔否定性直承——无键控红端〕——长宽比谱位由本表
 *        proceduralProfile 侧几何 leafAspect 域承载）+ **preset 双路由**（blossom
 *        全域〔花簇 + 幼叶〕/ default 叶域 only〔花域分支不编译〕）+ 风动（aSeed
 *        整树缓摆 + aBend 快颤两档——**blossom 花簇卡长梗斜展摆幅放大档**〔梗
 *        2–3cm 摆幅放大语义〕/ default 叶卡常档；树高锚 6.0 ×1/6.0 与本表实测锚
 *        对账）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createSpectabilisCanopyDepthMaterial(level)（档位匹配，分档语义在
 *      工厂内；SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；
 *      不随卡分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用）：aLeafRand（逐卡随机 ∈ [0,1)，同卡 6 顶点
 *      同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；两角色同契约；皮组
 *      恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，
 *      几何零提供）；aCrownQ = 远景 canopy 代理卡属性（共享 BroadleafCanopyProxy
 *      ——3c 域，本树几何不涉及——mume 同构记档）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：preset 进
 *      sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；**两卡
 *      geometry 不同**（default 绿叶满冠卡人口 vs blossom 花叶混布卡人口——双卡分源
 *      几何），T013.1 3c 修复机制直接复用（第五消费者）：ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（四先例同款记档——非阻塞：default = 长季绿叶满冠正是散布背景主用例）。
 * **swatch 三处同源（冻结接口——派遣简报冻结色锚，本表为定义源）**：本表
 *      SPECTABILIS_PRESET_COLOR_ANCHORS（flower 0xf4eaed 开白主锚 / bud 0xe7abc0
 *      蕾深粉端 / leaf 0x6aa14d 嫩绿 rich green 带——blossom 幼叶与 default 成叶
 *      共用域 / bark 0x8d8a85 灰褐第 19 变体去绿偏）↔ spectabilisMaterials 配方
 *      （**3b 自本表 import 消费**——色锚所有权在本表：与 mume〔材质侧定义〕反向，
 *      并行交付的冻结分工；**TDZ 注意**：本表 import 材质工厂 → 3b 侧请在工厂函数
 *      体内消费本导出〔live binding〕，勿模块顶层求值）↔ BROADLEAF_CANOPY_CROWN_
 *      PRESETS 白系花相冠行（3c 接线，归 3c 域——经本导出锚定）；冠变干不变：两卡
 *      干/骨架/皮相同渲（第 19 同系变体），远景 canopy 冠色随卡（default 绿冠 /
 *      blossom 白粉花相冠）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      蕾-花双色/卵形带爪瓣/蕊盘黄/萼宿存/长梗斜展朵位（归材质 SDF）、紧贴细锯齿/
 *      椭圆-长椭圆变奏/两面色差/透射/幼叶疏生短柔毛（归材质 SDF）、小枝红褐-紫褐/
 *      干基暗化/光泽档（归材质 3b）、果（海棠果黄 2cm 宿存萼——三判据全否零字段）、
 *      芳香（无源）、新叶红褐（否定性——零字段）、重瓣 var. riversii·albiplena/
 *      垂丝/西府/北美品种群（口径排除域外）——详见 spectabilisShapeProfile 模块头。
 * LOD（T013.5 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径〔j%2<1——10 选 5〕与发射计划见
 *      spectabilisGeometry 模块头；Low 壳卡〔default 恒绿叶壳 0.41 / blossom 逐簇
 *      混布壳——簇内多数角色花 0.85 / 叶 0.41，cerasifera 同法〕），材质档位变体
 *      与 customProgramCacheKey 档位唯一在 spectabilisMaterials（3b）；levels 声明
 *      三档（D27 首版最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——spectabilisGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-03
 *      Step 3a 探针回调收口——逐槽 heightDomain/cwr/空腔实效回调记档见
 *      spectabilisShapeProfile 各槽注释）：High 总面 **27758–30248**（default
 *      28146–30248 / blossom 27758–29832；blossom 卡 = 花簇卡 1699–2402 + 幼叶卡
 *      980–1369 + 裸枝 145–208 不发射；皮恒 22402——结构性上限 38602〔皮 + 8100
 *      候选 × 2，100% 存活最坏情形〕≤ 家族行 40000 的结构性保证见 profile 模块头
 *      算术摘要）；Mid 总面 **7538–8786**（卡掩码 10 选 5 + 皮 4854）；Low 总面
 *      **1918–2190**（壳卡 = 保留簇 397–465 × 2 × 2 + 皮 330——归账随卡：default
 *      恒绿叶壳 / blossom 逐簇混布壳）；rng 消费 slot-0 三档 × 双卡恒等 **77728**
 *      （快照锁）、跨槽 77188–77868（随保留簇数浮动——通透 roll 计数机制，家族
 *      同款）；minY 三档全 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildSpectabilisGeometry } from '../tree/spectabilis/spectabilisGeometry';
import { SPECTABILIS_SHAPE_PROFILES } from '../tree/spectabilis/spectabilisShapeProfile';
import type { SpectabilisPresetId } from '../tree/spectabilis/spectabilisShapeProfile';
// 锚定（三处同源锚点之二——派遣简报冻结接口：色锚数值单源在材质文件；2026-10-03
// 合并对账主代理裁定 = mume 型 DAG：常量出 3b、本表 import 组装 ANCHORS——无循环
// import，替代中断前「本表手写四值 + 3b 反向消费」的临时双源方案）
import {
  createSpectabilisBarkMaterial,
  createSpectabilisCanopyDepthMaterial,
  createSpectabilisCanopyMaterial,
  SPECTABILIS_BARK_COLOR,
  SPECTABILIS_FLOWER_BUD_COLOR,
  SPECTABILIS_FLOWER_CARD_COLOR,
  SPECTABILIS_LEAF_CARD_COLOR,
} from '../tree/spectabilis/spectabilisMaterials';

/**
 * 三处同源色锚对账导出（**冻结接口——派遣简报冻结四色，不得单侧改值**；实测涌现
 * 需回调时报回主代理对账后改）：flower = 0xf4eaed（开白主锚 R−G=10 白系粉晕端——
 * FRPS「白色，在芽中呈粉红色」三源 + 照片双问「白-极淡粉」）/ bud = 0xe7abc0（蕾
 * 深粉端 R−G=54——「在芽中呈粉红色」蕾时相，族内独有蕾-花强对比）/ leaf = 0x6aa14d
 * （嫩绿 rich green 带——blossom 幼叶与 default 成叶共用域，照片三读纯绿〔新叶红褐
 * 否定性直承〕）/ bark = 0x8d8a85（灰褐——第 19 变体去绿偏，vs mume 灰绿 0x8a8f83）。
 * 三处同源 = 本表 ↔ spectabilisMaterials 常量（GLSL 字面量对账）↔ 3c BROADLEAF_
 * CANOPY_CROWN_PRESETS 冠色行（mume 同构 DAG——本表 swatch 消费 flower/leaf 两色）。
 */
export const SPECTABILIS_PRESET_COLOR_ANCHORS = {
  flower: SPECTABILIS_FLOWER_CARD_COLOR,
  bud: SPECTABILIS_FLOWER_BUD_COLOR,
  leaf: SPECTABILIS_LEAF_CARD_COLOR,
  bark: SPECTABILIS_BARK_COLOR,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_spectabilis',
  name: '海棠花',
  category: 'plant',
  tags: ['植物', '树', '海棠花', '海棠', '观花', '花叶同放', '白花', '苹果属', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.5 八槽形态向量全量交付——体量档差异轴含逐槽 heightDomain）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十七先例量级（D13 无新增依赖）
  triangleCount: 29790, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 22402 恒定 + 叶卡 3694×2 = 29790——2026-10-03 Step 3a 探针回调收口终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy
  // → Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**白系花相冠行**（BROADLEAF_CANOPY_CROWN_PRESETS 加行 + CANOPY_SPECIES
  // 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——四先例同款时序）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十八实例（tree/broadleaf/，T010.1；蔷薇科苹果属落叶小乔木按家族形态域归 broadleaf——观花/白系为语言轴非形态域分类轴（013.1 裁定同构：宽圆开张冠 ⊂ 阔叶参数域 + 花簇卡/heightDomain = 资产侧语言位，零契约级结构需求——不新增形态域行）
  // 色卡（T013.5 双卡——花叶同放型 cerasifera 型第二例：卡 = 形态语义卡（几何分源）非纯
  // 色卡）：default = 长季·绿叶满冠（#6aa14d 嫩绿 rich green 带 = SPECTABILIS_PRESET_
  // COLOR_ANCHORS.leaf 三处同源——blossom 幼叶与 default 成叶共用域）/ blossom = 花季·
  // 花叶同放混布（#f4eaed 开白主锚 = SPECTABILIS_PRESET_COLOR_ANCHORS.flower 三处同源
  // ——蕾深粉→开白双色时相族内独有读向；白系第三点）。冠变干不变：两卡干/骨架/皮相同
  // 渲（第 19 同系变体灰褐），远景 canopy 冠色随卡（绿冠 / 白粉花相冠）；物种表行〔风
  // 动/变奏/干柱色转录〕随 3c 回填（metasequoia「3a 先锁色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '长季·绿叶满冠', swatch: '#6aa14d' },
    { id: 'blossom', label: '花季·花叶同放', swatch: '#f4eaed' },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第五消费者，仅此
  // 一处——T013.1 缓存共享层机制）：两卡 geometry 不同（default 绿叶满冠 vs blossom
  // 花叶混布）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.5 Step 3a 探针回调收口 2026-10-03：
    // h 5.015–7.146 / w 5.34–6.89——双卡合读）。物种锚 slot-0 **5.901/6.086m 高**
    // （树高生产锚 5–8 m 三源承重，「高可达8米」上限内公园典型中值 6.0 预定锚——
    // **偏差 −1.6%/+1.4% ⊂ ±2% 材质锚带一次锚准，零校准轮**；两卡差 = 花簇卡
    // 0.24–0.31 卡长 > 叶卡 0.09–0.16 的卡尖上伸带——锚带对两卡各自成立；与
    // cerasifera ≈6.0 同档、比 mume ≈5.5 高半档、比 yedoensis ≈9.3 矮两档）；体量
    // 差异轴 slot-4 ≈5.0 / slot-5 ≈7.0–7.15（5–8m 域宽的槽内展开）；**w/h 涌现带
    // 0.932–1.078：8 槽 × 双卡全带 ⊂ 生产锚 [0.9, 1.1]（宽≈高——照片双问承重；
    // 探针回调收口记档见 spectabilisShapeProfile 各槽注释）**
    heightRange: { min: 5.0, max: 7.2 },
    widthRange: { min: 5.3, max: 6.9 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.5 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十七先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return SPECTABILIS_SHAPE_PROFILES[Math.min(slot, SPECTABILIS_SHAPE_PROFILES.length - 1)]!;
  }
  return SPECTABILIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.5 双卡分源——花叶同放型 cerasifera 型第二例）：
  // **进几何路由**（default = 绿叶满冠卡人口 / blossom = 花叶同放混布卡人口——geometry
  // 随卡分源，D19.2 结构级变体语义）+ 冠卡材质第二参（冻结签名 (level, preset)——
  // 族内 17 先例一致序，见模块头冻结签名注；default 花域分支不编译）；未知卡 id 回退 default（值域校验归
  // Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: SpectabilisPresetId = params?.preset === 'blossom' ? 'blossom' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildSpectabilisGeometry(rng, profileForSeed(seed), level, preset);
  // 3b 并行交付中（spectabilisMaterials——park-shader-agent）：冻结接口签名 import 锚定
  // （派遣简报冻结声明）；typecheck 由主代理 3a∥3b 合并对账时统跑
  const bark = createSpectabilisBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；花簇卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createSpectabilisCanopyMaterial(level, preset); // 组 1（花簇域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；default 卡花域分支不编译——3b 交付配方；合并对账 2026-10-03：调用序修正为族内一致 (level, preset)，见模块头冻结签名注）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe/yedoensis/cerasifera/persica/
  // mume「深度色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createSpectabilisCanopyDepthMaterial(level),
  };
}
