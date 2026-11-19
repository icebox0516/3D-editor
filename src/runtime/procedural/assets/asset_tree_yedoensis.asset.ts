/**
 * runtime/procedural/assets/asset_tree_yedoensis.asset —— 程序化植物资产：东京樱花
 * （*Cerasus yedoensis* (Matsum.) Yü et Li〔FRPS 38:74 口径〕= *Prunus × yedoensis*
 * 〔iplant 现口径正名——「×」杂交起源记号，大岛樱 × 江户彼岸〕，蔷薇科樱属落叶乔木，
 * T013.1 阔叶家族**第十四实例**——**花木族首成员·花卡语言首证**：花先叶开放 +
 * 满树繁花 = 双卡分源几何〔default 花壳卡人口 / foliage 绿叶满冠——任务书待裁决位 4
 * 裁定，Step 1 确认〕；方法复制自栾树 asset_tree_koelreuteria（花卡/确定性账目法/
 * 双信号组结构先例）+ 国槐 sophora 宽冠档骨架读向，公园单干中龄个体 ≈9m〔树高生产
 * 锚 6–12 m 域中段校准——Spec §3 Inferred〕）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；
 * **双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数逐位恒等 76844——骨架/干/
 * 簇位生成不读 preset，preset 只进「消费后映射」〔卡角色散列配比 + 尺寸域键控 + 壳带
 * 存活地板阈值〕，yedoensisGeometry 模块头设计①②③），几何生成全部在 ./tree/
 * yedoensis/yedoensisGeometry（五级递归分枝 + 锥度枝干 + 末级枝**双卡分源卡组** +
 * 冠内通透三规则 + 树皮近景微起伏——家族方法整体复制）；东京樱花算法细节：
 * **双卡分源**（default = 花簇卡满壳〔花域 v∈[0,6)〕+ 零星叶〔叶域 v∈[6,7)〕+ 裸枝
 * 配比 0.85/0.025/0.125；foliage = 叶卡满冠——卡人口表 YEDOENSIS_CARD_POPULATIONS
 * 键控、骨架/干/密度场共享）、**花簇卡语言首证**（1 卡 = 1 伞形总状花序簇：竖直
 * 四边形 2 tri、宽 0.16–0.24 × **长/宽 = 1/0.85 冻结比例**、法线水平〔方案 A 平移
 * 不变 SDF 横向重建前提〕、朵/瓣/蕾渐变/缺口归 yedoensisMaterials SDF 层）、
 * **伞形开张杯状冠**（横展斜上 48–64° + 拱起外倾漂移 + upturn 负链 + 干向长度分级
 * ×1.20→×0.68 + 角度梯度 +10…12°→−6…−8°——回调后涌现 w/h 带 0.834–1.162 见下校准记档）、
 * **干短**（首枝 1/4–1/3 树高：挂高段 0.46–0.66 × 干长份额 0.52–0.58 的换算承载）、
 * **第 18 皮语言几何侧**（光滑基底最浅档 0.012/{3,6}/drift 10——横纹带/光泽/灰褐基
 * 主体在材质层）、**果不建模**（三判据裁定零果字段——Constraints 记档 profile 模块
 * 头）——全部数值依据 docs/research/yedoensis-reference.md Spec 1.0（主代理采样终审
 * 零修正 2026-10-01），逐字段注释见 ./tree/yedoensis/yedoensisShapeProfile。
 * 形态参数类型 = 阔叶家族契约 ./tree/broadleaf/broadleafShapeProfile 第十四实例；
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子
 * 回落 slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_tree_yedoensis', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点树）。
 * 尺度参照真实乔木：中龄公园个体锚 ≈9m 高（树高生产锚 6–12 m 域中段）；8 槽带
 * 7.96–9.45m 高 / 7.59–9.64m 宽（proceduralProfile 全槽实测带，2026-10-01 Step 3a
 * 终测）；槽间树高差由各槽领导比承载（弱领导槽 4/6 涌现树高读向偏矮——profile 各槽
 * 注释记档）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/yedoensis/
 * yedoensisMaterials——park-shader-agent 并行交付〔合并对账：3b 落地命名 =
 * createYedoensisCanopyMaterial「冠卡」——几何侧模块头原记 Leaf 命名，入口按
 * 落地名接线〕）：createYedoensisBarkMaterial /
 * createYedoensisCanopyMaterial(level?, preset?) / createYedoensisCanopyDepthMaterial，
 * 均 (level?) => 材质（冠卡工厂追加可选 preset 尾参——T024.2 先例）：
 *      0 树皮（主干+五级枝+底盖——纯拓扑 20782 恒等口径）—— createYedoensisBarkMaterial
 *        (level)：灰–灰褐基 + 横向皮孔纹带 + 光泽（第 18 皮语言——NC State "Glossy
 *        bark with prominent horizontal lenticels" Verified [3]；横纹带/光泽/灰褐基
 *        主体在材质层，geometry 只管光滑基底微起伏）+ 细枝淡紫褐/嫩枝绿双段（FRPS
 *        Verified [1]——近景身份点）；uv = 环向 θ/2π × 弧长 ×0.5（≤≈2.62——组 0
 *        私有域）
 *      1 冠卡（花簇卡 + 叶卡——**花簇卡入卡组**：v 域自 v=0 起与皮管弧长域不可同
 *        材质共存，vs koe 花卡入皮组的组归属差异记档）—— createYedoensisCanopyMaterial
 *        (level, preset)：**按 uv v 域分流**——花簇域 v∈[0.0, 5.95] 花簇 SDF（伞形
 *        总状 3–6 朵主锚 3–4 + 总梗极短贴轴 + 花梗 2–2.5cm + 花径 3–3.5cm 单瓣 5 枚
 *        平开 + 蕾淡粉→开白渐变 + 瓣端下凹缺口——横向坐标 dot(position, cross(UP,
 *        normal)) 方案 A 重建，vTreePos/vCardNrm 同名同值接线）/ 叶域 v∈[6.0, 6.97]
 *        叶 SDF（椭圆卵/倒卵 + 尖锐重锯齿两级载波——zelkova 单频法扩展；default
 *        零星叶与 foliage 满冠叶同域）；u = 逐卡相位（卡内 6 顶点同值——变奏通道，
 *        **不得当横向空间坐标用**）+ aLeafRand 逐卡变奏 + 风动（aSeed 整树缓摆 +
 *        aBend 快颤两档——**花簇卡与叶卡同 aBend 契约**〔卡组语义〕；树高锚 = 1/
 *        实测树高 sophora 同步轮先例——3b 消费）
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组膨胀）；
 *      卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 *      build 返回 createYedoensisCanopyDepthMaterial(level)（档位匹配，分档语义在工厂
 *      内；SDF alpha 与表面材质共享同一 GLSL 字符串——shadow-visual-sop §1.4；不随卡
 *      分叉——v 域双分支恒在，Runtime 跨卡共享一份深度材质）。
 * 卡顶点属性（几何固有，冻结契约沿用）：aLeafRand（逐卡随机 ∈ [0,1)，同卡 6 顶点
 *      同值；皮组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；**两角色同契约**；皮组
 *      恒 0）；aSeed = 实例级个体相位（InstancedMesh 实例属性——Runtime/D20.4 注入，
 *      几何零提供）。
 * **双卡缓存契约记档（D19.2/D44 结构级变体——本资产特有）**：preset 进 sourceKey
 *      分桶（sourceKeyOf(assetId, slot, preset)——树类池键原生支持）；**两卡 geometry
 *      不同**（default 花壳卡人口 vs foliage 叶幕卡人口——双卡分源几何），D44 #3 跨
 *      卡共享层（「无卡 sourceKey::level」共享 geometry/customDepthMaterial——「色不
 *      进几何」前提）**不适用于 (default, foliage) 对**。【契约缺口记档（已报主代理，
 *      归族门/主代理裁定）】：ProceduralSourceCache.adoptSharedResource 机械剥离
 *      preset 段共享 geometry——后到卡条目新建的几何被即时 dispose 改持先到卡几何，
 *      双卡分源几何在该机制下会被错配（同槽同档两卡并存时 foliage 得到 default 花壳
 *      几何）——修复归 Runtime 侧（threejs-runtime-agent 域：结构级变体资产共享层
 *      旁路/几何身份判据），本资产侧不改缓存；散布路径 provideSource 不携 preset →
 *      散布实例恒 default 卡（任务书待裁决位 4 已记档——非阻塞：default = 花期主视觉
 *      正是散布背景主用例）。
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不表达）：
 *      花瓣/瓣形/蕾渐变/雄蕊盘（归材质 SDF）、尖锐重锯齿/齿端腺体/叶两面色差/侧脉
 *      （归材质 SDF）、小枝两档（归材质）、树皮横纹带/光泽（归材质主体）、核果（零
 *      果字段——三判据）、秋色黄（季相归材质/风格层）、垂枝/粉色型/重瓣品系（口径
 *      排除域外）——详见 yedoensisShapeProfile 模块头。
 * LOD（T013.1 三档交付，家族方法逐位复制）：build 透传 params.level（缺省 'high'——
 *      旧无参路径逐位不变）到几何与皮/卡材质工厂；三档同 rng 流同骨架/簇位/卡角色
 *      决策（档间不变量、Mid ⊂ High 掩码口径与发射计划见 yedoensisGeometry 模块头；
 *      Mid 卡掩码 10 选 6——小卡密度档），材质档位变体与 customProgramCacheKey 档位
 *      唯一在 yedoensisMaterials；levels 声明三档（D27 首版最小化 [{id}]——调度阈值
 *      归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——yedoensisGeometry 模块头引用此处）：锁定预算
 *      （三角形，皮 + 卡 = 总面）High ≤ 40000 / Mid 6000–10000 / Low 1500–3000——
 *      **家族行沿用**（docs/procedural-assets/lod-spec.md §5.2 阔叶乔木行，T009.6
 *      锁定不重开；本任务不回写家族表）。8 槽 × 3 档 × 双卡实测带（2026-10-01 Step 3a
 *      终测，规范种子）：High 总面 24706–28302（default 24830–27342 / foliage
 *      24706–28302；卡 = 花簇卡 1958–3190 + 零星叶 66–90 × 2 / 叶卡 1962–3760 × 2；
 *      皮恒 20782——结构性上限 36982（皮 + 8100 候选 × 2，100% 存活最坏情形）≤ 家族
 *      行 40000 的结构性保证见 profile 模块头算术摘要）；Mid 总面 6222–8358（卡掩码
 *      10 选 6 + 皮 3882）；Low 总面 1610–2130（壳卡 = 保留簇 × 2 × 2 + 皮 330——
 *      归账随卡：default 花壳 / foliage 叶壳）；rng 消费 slot-0 三档 × 双卡恒等 76844
 *      （快照锁——2026-10-01 校准轮 76624→76854→76844 两段，见 profile 模块头回调记档）、
 *      跨槽随保留簇数浮动（通透 roll 计数机制，家族同款）；minY 三档
 *      全 0。
 * 涌现带校准记档（Step 3c/4 探针回调输入——profile 探针回调初值的已知偏差，先例
 *      正常回路）：涌现 w/h 0.74–1.34（Spec 冠幅比带 0.8–1.2）——slot-0/1 低于下带
 *      （0.74/0.76：crownWidthRatio 0.45 外泄系数 ≈×1.6 不足预期 ×2.0–2.2，主因 =
 *      本资产小卡尺度无 koe 复叶大卡 0.63–0.93 的冠幅延伸项）、slot-2 越上带（1.31：
 *      弱领导 0.40 压高 + 首枝 ×1.28）；回调杠杆 = profile crownWidthRatio /
 *      leaderLengthRatio（几何侧拱起漂移 0.36/0.14 与长度分级 [1.20, 0.68] 已按 koe
 *      同档加强一档——几何侧再调两槽跷跷板，参数面回调为正解）；涌现树高 7.92–9.45
 *      ⊂ 生产锚 6–12 m ✓。**回调收口（2026-10-01）**：slot-0 crownWidthRatio 0.45→0.58 / slot-1 0.37→0.41 / slot-2 0.52→0.48 + leaderLengthRatio 0.40→0.46 → 终测 8 槽 × 双卡 w/h **0.834–1.162 全带落 [0.8, 1.2]**（slot-0 锚点 0.941/0.973 落照片双问带 0.9–1.0 中、slot-1 0.834 贴下带 / slot-2 1.108–1.162 贴上带——谱带两端设计位；slot-2 领导抬高该槽树高 7.76→8.39，全槽树高带 7.96–9.45 仍 ⊂ 6–12 m）；连带密度场存活账微移：slot-0 High default 面数 26058→26514（triangleCount 已同步）、rng 消费快照 76624→76854（**双卡/三档恒等语义不变，仅快照数 stale——测试快照锁同步归主代理裁定**）；全档面数带不变（High 24830–28302 / Mid 6222–8358 / Low 1610–2130——极值槽均非回调槽）；回调全程记档见 yedoensisShapeProfile 模块头「参数面回调记档」。
 * **视觉校准轮 1（2026-10-01 Step 4，D30 校准护栏第 1 轮——M25 双问两项疑点：冠顶
 *      通透 + slot-0 领导枝突出）**：profile 四参数微调（shellSurvivalFloor 0.95→0.98 /
 *      crownCenterRatio 0.54→0.50 / leaderLengthRatio 0.46→0.42 / canopyDensity
 *      0.92→0.90——记档见 yedoensisShapeProfile 模块头校准轮记档）→ slot-0 涌现 w/h
 *      0.941/0.973→**0.976/1.002**（照片带 0.9–1.0 中部）、树高 9.258→8.925（⊂ 6–12
 *      m）；顶 1/3 透过率代理 0.222→0.161（像素侧顶带复拍复测见 docs/acceptance/
 *      t013/013.1）；8 槽 × 双卡 w/h 0.834–1.162 全带维持 [0.8, 1.2]（slot-1 foliage
 *      0.858→0.852 canopyDensity 继承效应，骨架零动）；slot-0 High default 面数
 *      26514→26680（triangleCount 已同步）、rng 消费 76854→**76844**（领导枝弱化 →
 *      保留簇 −1 → 候选 −10；双卡/三档恒等语义不变，快照锁同步）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildYedoensisGeometry } from '../tree/yedoensis/yedoensisGeometry';
import { YEDOENSIS_SHAPE_PROFILES } from '../tree/yedoensis/yedoensisShapeProfile';
import type { YedoensisPresetId } from '../tree/yedoensis/yedoensisShapeProfile';
import {
  createYedoensisBarkMaterial,
  createYedoensisCanopyDepthMaterial,
  createYedoensisCanopyMaterial,
  YEDOENSIS_FLOWER_CARD_COLOR,
  YEDOENSIS_LEAF_CARD_COLOR,
} from '../tree/yedoensis/yedoensisMaterials';

/** 色值 → CSS swatch 串（浏览器色点 UI 数据色——metadata-taxonomy 口径；mume 先例） */
const toSwatchHex = (c: number): string => `#${c.toString(16).padStart(6, '0')}`;

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_yedoensis',
  name: '东京樱花',
  category: 'plant',
  tags: ['植物', '树', '东京樱花', '染井吉野樱', '樱花', '观花', 'broadleaf'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T013.1 八槽形态向量全量交付）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内十三先例量级（D13 无新增依赖）
  triangleCount: 26680, // 实数 = slot-0 锚点 High 档 default 卡结构计数（皮 20782 恒定 + 花簇卡 2863×2 + 零星叶 86×2——2026-10-01 视觉校准轮 1 复测〔shellSurvivalFloor 0.98 + crownCenterRatio 0.50 + leaderLengthRatio 0.42 + canopyDensity 0.90，见 yedoensisShapeProfile 模块头校准轮记档〕；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：乔木 canopy 链 High → Mid → Canopy →
  // Culled（representation-runtime.md §三.2 有效链示例）；low 不进有效链——保留为构建
  // 档位（levels 三档声明与构建代码零触碰）；canopy 源由 CanopySourceCache 经
  // broadleafCanopyProxy 工厂提供（021.6，恒 487 面——yedoensis 物种表行 + 冠色覆写
  // 行随 3c 接线〔BROADLEAF_CANOPY_ASSET_IDS / CROWN_PRESETS 加行归 Step 3c〕）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'broadleaf' }, // 阔叶家族契约第十四实例（tree/broadleaf/，T010.1；蔷薇科樱属落叶乔木按家族形态域归 broadleaf——观花为语言轴非形态域分类轴（Step 1 裁定 1：伞形开张杯状冠 ⊂ 阔叶参数域 + 花卡 = 资产侧语言位，零契约级结构需求——不新增形态域行，记档见资产模块头）
  // 色卡（T013.1 双卡——任务书待裁决位 4：**卡 = 形态语义卡（几何分源）非纯色卡**：
  // default = 花期满树繁花相（白-淡粉晕 #f0e8ec——Spec §5.1 三源 + 照片双问 Verified）/
  // foliage = 花后绿叶相（亮绿 #6fa24a——NC "Bright green" + 嫩枝绿 FRPS，色相细分
  // Unknown 绿色域起步）；swatch **三处同源**（yedoensisMaterials
  // YEDOENSIS_FLOWER_CARD_COLOR 0xf0e8ec / YEDOENSIS_LEAF_CARD_COLOR 0x6fa24a ↔
  // BROADLEAF_CANOPY_CROWN_PRESETS 冠色行〔3b 已加行〕↔ 本表〔**import 锚定回填
  // 2026-11-17——质量审计 B2-F3**：swatch 经 toSwatchHex 消费常量禁手写字面量，
  // mume 先例对齐，漂移结构性免疫〕——T024 纪律）；冠变干不变推广：两卡干/骨架/皮相同渲（第 18 皮语言），远景 canopy
  // 冠色随卡（花相白粉晕冠 / 叶相亮绿冠）；物种表行〔风动/变奏/干柱色转录〕随 3c
  // 回填（metasequoia「3a 先锁色、物种表行落地回填」先例）
  presets: [
    { id: 'default', label: '花期·满树繁花', swatch: toSwatchHex(YEDOENSIS_FLOWER_CARD_COLOR) },
    { id: 'foliage', label: '花后·绿叶', swatch: toSwatchHex(YEDOENSIS_LEAF_CARD_COLOR) },
  ],
  // T013.1 双卡分源几何激活位（3c 缓存共享层缺口修复——主代理裁定 A 授权行，仅此一处）：
  // 两卡 geometry 不同（default 花壳 vs foliage 叶冠）——ProceduralSourceCache 读本字段
  // 令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（T013.1 Step 3a 终测 + w/h 回调轮复测 2026-10-01：h 7.96–9.45 / w
    // 7.59–9.64——双卡合读）。物种锚 slot-0 ≈9.3m 高 / 8.7m 冠幅（≈9m 中龄
    // 公园个体——树高生产锚 6–12 m 域中段校准 Spec §3 Inferred；与夏栎 ≈8/朴树
    // ≈8.5/香樟 ≈8.6/榉树 ≈8/银杏 ≈8.2/悬铃木 ≈12/栾树 ≈10 同语境混植的中量级）；
    // 槽间差异（slot-2 开张宽端 w/h 1.108–1.162 贴 Spec 冠幅比带 0.8–1.2 上沿〔
    // w/h 回调轮已收口——记档见模块头〕/ slot-1 挺拔窄端 w/h 0.834/0.858 贴下沿——校准
    // profile crownWidthRatio/leaderLengthRatio 探针回路（2026-10-01 收口））
    heightRange: { min: 7.9, max: 9.5 },
    widthRange: { min: 6.7, max: 10.2 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T013.1 八槽形态向量）：枚举 8 槽 morphSeedOf 逐位比对
 * 还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并
 * 回落 slot-0 标准组合（十三先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return YEDOENSIS_SHAPE_PROFILES[Math.min(slot, YEDOENSIS_SHAPE_PROFILES.length - 1)]!;
  }
  return YEDOENSIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 双卡卡位 id（T013.1 双卡分源——任务书待裁决位 4）：**进几何路由**
  // （default = 花壳卡人口 / foliage = 绿叶满冠——geometry 随卡分源，D19.2 结构级变体
  // 语义）+ 叶材质尾参（koe T024.2 先例）；未知卡 id 回退 default（值域校验归
  // Renderer resolvePoolKey 单一 choke point——工厂不做第二套校验，校验双写会漂移）
  const preset: YedoensisPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildYedoensisGeometry(rng, profileForSeed(seed), level, preset);
  const bark = createYedoensisBarkMaterial(level); // 组 0（契约序 [皮, 冠卡]——mergeGeometries 层序；花簇卡入卡组〔uv v 域身份标记〕，材质接口记档见模块头）
  const card = createYedoensisCanopyMaterial(level, preset); // 组 1（花簇域 v∈[0,6) + 叶域 v∈[6,7) 按域分流；foliage 卡花域分支不编译——3b 交付配方）
  // 影 pass 卡影裁切走 InstanceSource 契约通道——工厂每次 new（build 契约「每次调用 new
  // 全部资源」天然满足），档位随 level 匹配；归源所有（缓存 dispose）；**不随卡分叉**
  // （v 域双分支恒在——Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）
  return {
    geometry,
    material: [bark, card],
    customDepthMaterial: createYedoensisCanopyDepthMaterial(level),
  };
}
