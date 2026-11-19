/**
 * runtime/procedural/assets/asset_tree_persica.asset —— 程序化植物资产：碧桃
 * （*Amygdalus persica* L. var. *persica* f. *duplex* Rehd.〔FRPS 38:17 口径——桃之
 * 观赏变型「碧桃（群芳谱）f. duplex Rehd. 花重瓣，淡红色。」；现口径 *Prunus persica*
 * (L.) Batsch / 园艺名 'Duplex'〕，蔷薇科落叶小乔木，T013.3 阔叶家族**第十六实例**
 * ——**花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型
 * （yedoensis 型）方法复制第二例**：早春淡红重瓣花满树 + 花后绿叶 = 双卡分源几何
 * 〔default 花期满壳 / foliage 花后绿叶——任务书待裁决位 1，Step 1 裁定 yedoensis
 * 型直接复制第二例〕；方法复制自东京樱花 asset_tree_yedoensis（先花后叶满壳双卡型
 * 直接复制源）+ 紫叶李 asset_tree_cerasifera（圆头开展档姿态——无拱起漂移），公园
 * 单干中龄个体 ≈5.5m〔树高生产锚 3–8 m 域中值偏上——Spec §3 FRPS「高3-8米」三源
 * 合域〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等 76564——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控 + 壳带
 * 存活地板阈值〕，persicaGeometry 模块头设计①②③，rng 恒等设计锁第三例），几何生成
 * 全部在 ./tree/persica/persicaGeometry（五级递归分枝 + 锥度枝干 + 末级枝**双卡分源
 * 卡组** + 冠内通透三规则 + 树皮近景微起伏——家族方法整体复制）；碧桃算法细节：
 * **双卡分源**（default = 重瓣花卡满壳〔花域 v∈[0,6)〕+ 零星叶〔叶域 v∈[6,7)〕+
 * 裸枝配比 0.95/0.025/0.025 + 壳带地板 0.98——**比 yedoensis 花壳更满一档**〔裸枝
 * 0–5% vs 10–15%〕；foliage = 叶卡满冠——卡人口表 PERSICA_CARD_POPULATIONS 键控、
 * 骨架/干/密度场共享）、**重瓣花卡语言首例**（1 卡 = 1 朵单生重瓣花稀 2 并生：
 * **贴枝竖卡**——宽轴〔根边〕= 所属簇切向水平投影〔花沿一年生枝列贴生——挂点语义
 * vs cerasifera 点阵悬垂〕、法线水平朝外、宽 0.10–0.15 × **长/宽 = 1/0.85 冻结比例**；
 * 重瓣朵级〔外轮五瓣场 + 内轮瓣化填充层 + 皱波缘 + 中心深化渐变 + 蕾深粉→开淡红〕
 * 归 persicaMaterials SDF 层）、**平展圆头开张冠**（开张横展 50–66° + upturn 平展链
 * 低正→微负尾 + 干向长度分级 ×1.08→×0.76 + 角度梯度 +10…12°→−5…−7°——圆头开展
 * 档，**无拱起漂移**〔伞形专属〕——宽 ≥ 高平展最强档〔冠幅比生产锚 1.0–1.2〕）、
 * **开心形低位分枝**（挂高段 0.40–0.64 × 干长份额 0.48–0.54 ≈ 首枝 1.05–1.91m）、
 * **第 18 皮语言第三变体几何侧**（光滑基底最浅档 0.012/{3,6}/drift 10——暗红褐基
 * 偏移/光泽/小枝绿转红/老化鳞片状由 3b 材质消费）、**果不建模**（三判据全否零果
 * 字段——Constraints 记档 profile 模块头）——全部数值依据 docs/research/
 * persica-reference.md Spec 1.0（主代理采样终审通过零修正 2026-10-02），逐字段注释
 * 见 ./tree/persica/persicaShapeProfile（Step 2 定稿冻结只读）。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十六实例；
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子
 * 回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_tree_persica', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：公园单干中龄个体锚 ≈5.5m 高（树高生产锚 3–8 m 域中值偏上
 * ——比 cerasifera ≈6.0 矮半档、比 yedoensis ≈9.3 矮两档）；8 槽带 4.91–5.62m 高 /
 * 5.05–6.63m 宽（proceduralProfile 全槽实测带，2026-10-02 Step 3a 终测 + 校准护栏
 * 一轮收冠后终值——见下「涌现值记档」）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/persica/
 * persicaMaterials——park-shader-agent **并行交付中，冻结契约签名先行接线**（派遣
 * 简报冻结：createPersicaCanopyMaterial(level, preset) / createPersicaBarkMaterial
 * (level) / createPersicaCanopyDepthMaterial(level)；合并对账点：命名/签名/uv 域/
 * preset 键——见 persicaGeometry 模块头「材质接线」））：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 20782 恒等口径）—— createPersica
 *        BarkMaterial(level)：暗红褐-灰褐基（FRPS「树皮暗红褐色」vs NC State gray
 *        两源张力——主锚中间偏红褐端，3b 定档）+ 横向皮孔纹带（NC State
 *        "horizontal lenticels" + FRPS「大量小皮孔」Verified——第 18 皮语言第三
 *        变体：机制同系横纹带 + 基色偏移 + 老化路径分化〔鳞片状 vs 先例纵裂——中龄
 *        公园准入不进老干态〕主体在材质层，geometry 只管光滑基底微起伏）+ 小枝绿色
 *        向阳转红有光泽（FRPS——近景身份点，3b）；uv = 环向 θ/2π × 弧长 ×0.5
 *        （≤≈1.31 实测——组 0 私有域）
 *      1 冠卡（重瓣花卡 + 叶卡——重瓣花卡入卡组：v 域自 v=0 起与皮管弧长域不可同
 *        材质共存，两先例同款组归属）—— createPersicaCanopyMaterial(level,
 *        preset)：**按 uv v 域分流**——花域 v∈[0.0, 5.95] 重瓣花 SDF（**重瓣三层
 *        结构**：外轮五瓣场 cos5θ + 内轮瓣化填充层〔心部密集短瓣——蕊不可见双问
 *        承重〕+ 皱波缘载波 cos25θ + 中心深化色渐变〔蕾深粉→开淡红玫瑰粉三常量 =
 *        profile 色锚组单一数据源〕+ 花单生稀 2 并生 + 花径 0.025–0.035 + 贴枝近零
 *        朵位布点〔pedicelLength 域 0.002–0.006——几何侧贴枝布局的 SDF 侧对应〕
 *        ——横向坐标 dot(position, cross(UP, normal)) 方案 A 重建，vTreePos/
 *        vCardNrm 同名同值接线）/ 叶域 v∈[6.0, 6.97] 叶 SDF（披针形 3–4.3:1 +
 *        细粗锯齿齿端腺 + 叶柄腺点近景弱表达——归 3b；default 零星叶与 foliage
 *        满冠叶同域）；u = 逐卡相位（卡内 6 顶点同值——变奏通道，**不得当横向空间
 *        坐标用**）+ aLeafRand 逐卡变奏 + 风动（aSeed 整树缓摆 + aBend 快颤两档
 *        ——重瓣花卡与叶卡同 aBend 契约〔卡组语义〕；贴枝短梗 → 花卡颤幅收小档
 *        读向〔Step 1 风动记档〕；树高锚 = 1/实测树高 ≈ 1/5.5 sophora 同步轮先例
 *        ——3b 消费）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createPersicaCanopyDepthMaterial(level)（档位匹配，分档语义在工厂
 *      内；SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；不随卡
 *      分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用）：aLeafRand（逐卡随机 ∈ [0,1)，同卡 6 顶点
 *      同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；两角色同契约；皮组
 *      恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，
 *      几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true，第三消费者）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生
 *      支持）；**两卡 geometry 不同**（default 重瓣花壳卡人口 vs foliage 叶幕卡人口
 *      ——双卡分源几何），T013.1 3c 修复机制直接复用：ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey
 *      池键本含卡段无需消费。散布路径 provideSource 不携 preset → 散布实例恒
 *      default 卡（两先例同款记档——非阻塞：default = 花期淡红重瓣满壳正是散布
 *      背景主用例）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      重瓣朵级三层结构/皱波缘/中心深化/蕾色时间轴（归材质 SDF 3b）、披针形/细粗
 *      锯齿/齿端腺/叶柄腺点/叶两面（归材质 SDF）、小枝绿阳面红（归材质 3b）、树皮
 *      暗红褐基/光泽/鳞片状老化（归材质主体 3b）、果（零果字段——三判据）、冬芽
 *      2–3 簇生（近景弱消费）、秋色（季相归材质/风格层）、寿星桃/绛桃/垂枝/塔型/
 *      紫叶/撒金/半重瓣他档/食用桃（口径排除域外）——详见 persicaShapeProfile
 *      模块头。
 * LOD（T013.3 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 persicaGeometry 模块头；
 *      Mid 卡掩码 10 选 6、Low 壳卡〔default 淡红花壳 / foliage 叶壳——壳卡宽轴主卡
 *      = 簇切向水平投影，贴枝朝向在 Low 主轴延续〕），材质档位变体与
 *      customProgramCacheKey 档位唯一在 persicaMaterials；levels 声明三档（D27 首版
 *      最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——persicaGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-02
 *      Step 3a 终测 + 校准护栏一轮收冠后复测，规范种子）：High 总面 **25324–27798**
 *      （default 26158–27782 / foliage 25324–27798；default 卡 = 重瓣花卡 2637–3405
 *      + 零星叶 51–95 × 2；皮恒 20782——结构性上限 36982〔皮 + 8100 候选 × 2，100%
 *      存活最坏情形〕≤ 家族行 40000 的结构性保证见 profile 模块头算术摘要）；Mid
 *      总面 **6596–8102**（卡掩码 10 选 6 + 皮 3882）；Low 总面 **1682–2078**（壳卡
 *      = 保留簇 338–437 × 2 × 2 + 皮 330——归账随卡：default 淡红花壳 / foliage
 *      叶壳）；rng 消费 slot-0 三档 × 双卡恒等 **76564**（快照锁）、跨槽 76274–
 *      77264（随保留簇数浮动——通透 roll 计数机制，家族同款；校准一轮全槽复测带，
 *      slot-2/3 收冠后 76654/76614 带内浮动——槽内跨档跨卡恒等不变）；minY 三档
 *      全 0。
 * 涌现值记档（Step 3a 探针实测 vs Spec 域 + **校准护栏一轮收冠后终值**〔3c 探针
 *      实测越带 → 主代理裁定参数面回调，2026-10-02——正常回路，tree.md §Step 2
 *      「涌现值与 Spec 域不符时回调参数面并记档」；cerasifera 同款回调轮先例〕）：
 *      **回调 = profile crownWidthRatio slot-2 0.70 → 0.55 / slot-3 0.52 → 0.47**
 *      （仅此两槽连续形态参数——结构计数类字段/rng 消费顺序零触碰、slot-0 与其余
 *      槽零改动，记档 persicaShapeProfile 模块头「校准护栏一轮回调记档」）；回调
 *      依据 = 3c 探针实测 slot-2 w/h 1.460/1.538、slot-3 1.250/1.287 越生产锚
 *      [1.0, 1.2] 上带（实测原型系数 ≈2.09/2.20 与 ≈2.40/2.48 > 推算 ≈1.7 与
 *      ≈2.0——平展姿态差不确定度，profile 预记档命中）。**回调后 8 槽 × 双卡 w/h
 *      全带 1.002–1.181 ⊂ 生产锚 [1.0, 1.2] ✓（宽 ≥ 高身份全带保持）**——slot-0
 *      1.081/1.123（带中锚点，不动）、slot-1 1.134/1.181、slot-2 **1.130/1.179**、
 *      slot-3 **1.137/1.176**（回调槽——带上段平展最强档读向保持）、slot-4
 *      1.002/1.071、slot-5 1.100/1.143、slot-6 1.079/1.113、slot-7 1.070/1.116；
 *      8 槽带高 4.91–5.62（回调零变化）/ 宽 5.05–6.63（slot-2 foliage 7.86 → 6.12
 *      收窄；带锁回归断言 persicaStructure.test.ts）。涌现树高 4.91–5.62
 *      ⊂ 生产锚 3–8 m ✓（slot-0 ≈4.9–5.0 比 5.5 目标锚低 ≈0.5m——领导/骨架链复利
 *      缩水的预期量级〔cerasifera s0 6.01 vs 6.0 目标同款偏差 <1% 不成立，本资产
 *      偏差 ≈10%——树高锚 3–8 m 域内宽松，**材质树高锚 3b 消费 1/5.5 起步记档，
 *      3c 探针再校**〕）。
 * swatch 三处同源（3b 落盘后对账完成——校准护栏一轮 2026-10-02 对齐收口；**import
 *      锚定回填 2026-11-17——质量审计 B2-F3 清账**：swatch 经 toSwatchHex 消费常量
 *      禁手写字面量〔mume 先例对齐，漂移结构性免疫〕，3a 工程起步值 '#6fa24a' 同轮
 *      换值的对账待办随锚定落位闭环）：
 *      本表 ↔ persicaMaterials 常量（PERSICA_FLOWER_CARD_COLOR 0xf0ccd8 冻结于
 *      profile 色锚组——default 卡直接同源；foliage 叶色 = PERSICA_LEAF_CARD_COLOR
 *      **0x5f9247 标准绿**）↔ BROADLEAF_CANOPY_CROWN_PRESETS
 *      淡红花相冠色行（3c 接线，随 3c 域）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildPersicaGeometry } from '../tree/persica/persicaGeometry';
import { PERSICA_FLOWER_CARD_COLOR, PERSICA_SHAPE_PROFILES } from '../tree/persica/persicaShapeProfile';
import type { PersicaPresetId } from '../tree/persica/persicaShapeProfile';
// 3b 并行交付中（persicaMaterials——park-shader-agent）：冻结契约签名先行接线（派遣
// 简报冻结契约：createPersicaCanopyMaterial(level, preset) / createPersicaBarkMaterial
// (level) / createPersicaCanopyDepthMaterial(level)——yedoensis/cerasifera 同款 import
// 形态预写，合并轮 typecheck 收口）
import {
  createPersicaBarkMaterial,
  createPersicaCanopyDepthMaterial,
  createPersicaCanopyMaterial,
  PERSICA_LEAF_CARD_COLOR,
} from '../tree/persica/persicaMaterials';

/** 色值 → CSS swatch 串（浏览器色点 UI 数据色——metadata-taxonomy 口径；mume 先例） */
const toSwatchHex = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_persica',
  name: '碧桃',
  category: 'plant',
  tags: ['植物', '树', '碧桃', '花桃', '重瓣', '观花', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.3 八槽形态向量全量交付——Step 2 定稿）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十五先例量级（D13 无新增依赖）
  triangleCount: 27062, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 20782 恒定 + 重瓣花卡 3067×2 + 零星叶 73×2——2026-10-02 Step 3a 终测；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy →
  // Culled；canopy 源由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（021.6，恒
  // 487 面）——**淡红花相冠色行 = 花色谱第三系首例**（BROADLEAF_CANOPY_CROWN_PRESETS
  // 加行 + CANOPY_SPECIES 物种表行 + drift-lock 随 Step 3c 接线，归 3c 域——两先例同款时序）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十六实例（tree/broadleaf/，T010.1；蔷薇科桃属落叶小乔木按家族形态域归 broadleaf——观花/重瓣为语言轴非形态域分类轴（013.1 裁定同构：平展圆头开张冠 ⊂ 阔叶参数域 + 花卡 = 资产侧语言位，零契约级结构需求——不新增形态域行）
  // 色卡（T013.3 双卡——yedoensis 型直接复制第二例：卡 = 形态语义卡（几何分源）非纯
  // 色卡）：default = 花期·淡红重瓣满壳（淡红 #f0ccd8——FRPS f. duplex「淡红色」主锚
  // + 双问淡粉-玫瑰粉带中值；profile 色锚 PERSICA_FLOWER_CARD_COLOR 单一数据源——
  // **花色谱第三系身份锚**：R−G = 36，比 cerasifera 粉白 20 深一档、比 yedoensis 白
  // 8 深两档）/ foliage = 花后·绿叶满冠（标准绿 #5f9247 = persicaMaterials
  // PERSICA_LEAF_CARD_COLOR 0x5f9247 三处同源——校准护栏一轮 2026-10-02 对账完成，
  // 见模块头 swatch 三处同源记档）。冠变干不变：
  // 两卡干/骨架/皮相同渲（第 18 皮语言第三变体），远景 canopy 冠色随卡（花相淡红
  // 冠 / 叶相绿冠）；物种表行〔风动/变奏/干柱色转录〕随 3c 回填（metasequoia
  // 「3a 先锁色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '花期·淡红重瓣满壳', swatch: toSwatchHex(PERSICA_FLOWER_CARD_COLOR) },
    { id: 'foliage', label: '花后·绿叶', swatch: toSwatchHex(PERSICA_LEAF_CARD_COLOR) },
  ],
  // 双卡分源几何激活位（T013.1 3c 缓存共享层机制直接复用，本资产第三消费者，仅此
  // 一处——T013.1 缓存共享层机制）：两卡 geometry 不同（default 重瓣花壳 vs foliage
  // 叶冠）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.3 Step 3a 终测 + 校准护栏一轮收冠后终值
    // 2026-10-02：h 4.91–5.62（回调零变化）/ w 5.05–6.63——双卡合读）。物种锚
    // slot-0 ≈4.9–5.0m 高 / 5.3–5.6m 冠幅（树高生产锚 3–8 m 域中值偏上 5.5 预定
    // ——实测涌现 ≈4.9 比目标锚低 ≈0.5m，域内宽松记档见模块头「涌现值记档」；
    // 比 cerasifera ≈6.0 矮半档、比 yedoensis ≈9.3 矮两档
    // ——与朴树以下、灌木以上的小乔木量级）；**w/h 涌现带 1.002–1.181：8 槽 ×
    // 双卡全带 ⊂ 生产锚 [1.0, 1.2]（slot-2/3 收冠回调后收口——记档见模块头
    // 「涌现值记档」）**
    heightRange: { min: 4.9, max: 5.7 },
    widthRange: { min: 5.0, max: 6.7 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.3 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十五先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return PERSICA_SHAPE_PROFILES[Math.min(slot, PERSICA_SHAPE_PROFILES.length - 1)]!;
  }
  return PERSICA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.3 双卡分源——yedoensis 型第二例）：**进几何路由**
  // （default = 重瓣花壳卡人口 / foliage = 绿叶满冠卡人口——geometry 随卡分源，D19.2
  // 结构级变体语义）+ 冠卡材质尾参（koe T024.2 先例语法）；未知卡 id 回退 default
  // （值域校验归 Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，
  // 校验双写会漂移）
  const preset: PersicaPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildPersicaGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createPersicaBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；重瓣花卡入卡组〔uv v 域身份标记〕，材质接口记档见几何模块头）
  const card = createPersicaCanopyMaterial(level, preset); // 组 1（花域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；foliage 卡花域分支不编译——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe/yedoensis/cerasifera「深度
  // 色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createPersicaCanopyDepthMaterial(level),
  };
}
