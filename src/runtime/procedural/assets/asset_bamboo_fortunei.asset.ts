/**
 * runtime/procedural/assets/asset_bamboo_fortunei —— 程序化植物资产：菲白竹
 * （*Pleioblastus fortunei* (Van Houtte ex Munro) Nakai〔FOC vol.22 接受名；
 * FRPS 旧口径 *Sasa*〔669 页处理为翠竹 var. *pygmaea* 异名组合〕记档 Spec §1；
 * **「翠竹」名实纠缠近缘〔原变种叶 4–7cm 无条纹〕/ 菲黄竹 / 铺地竹 / 无毛
 * 翠竹 var. *disticha* 四域外不采 Spec §1/§6 域界专节**），T030.6 **竹族第六
 * 成员 + 地被竹域界首证**〔草本尺度档体量域——族内唯一常态 dm 级；与 T015
 * 草本域互引导航记档不重复立项〕**+ 观叶条纹差分主位**〔族内首例叶面材质
 * 差分身份位——白条纹 = 3b 叶材质面色差读向几何级零差分〕**+ 复轴混生式位
 * 族内首例**〔三式集齐：单轴散生三例 ↔ 合轴丛生二例 ↔ 复轴混生首例〕+
 * 地被片植/林下覆盖/镶边消费语境承证位 + 基线生成器第四例消费（轻轨 D46
 * ——BambooShapeProfile 契约转正定稿〔D37.2〕后纯消费第五例，零契约层）。
 * 入口契约组织方法复制自 asset_bamboo_ventricosa / asset_bamboo_multiplex
 * （丛生式近基——组织对齐 organization.md §2：morphSeed → slot → profile
 * 路由 + preset 尾参路由 + LOD 三档透传 + customDepthMaterial 通道 + 资产
 * 模块头账目口径），几何/结构语言见 ./tree/fortunei/fortuneiGeometry 模块头
 * （Step 3a 交付——multiplex/ventricosa 同族丛生式方法复制 + 地被矮竹差异
 * 发射常数〔退化单枝枝盘 branchesPerNode 1 / 圆丘平展 reach 剖面 / 近水平
 * 下垂卡姿 / 圆丘丛剪影 canopy 壳〕）。消费造型档 = 地被片植/林下覆盖主位 +
 * 镶边/花坛色块次位（Spec §7 五式直读 + DB11/T 1128 地被竹专行 10–12 丛/m²
 * Verified——布置参数归 Step 4 语境横照布置面 + T003 联动记档不进参数面）
 * ≈0.40m 主秆锚域中值〔slot-0 锚 heightDomain [0.30, 0.20]；config 域全槽
 * ⊆ [0.25, 0.60]——**族内最小体量第六数据点**〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 44/秆 × 3 draw（**rng 消费顺序即契约：四档恒等 1529/丛**〔Step 2 模块头
 * 设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测记档，
 * Step 3a 探针 + 基线 fortunei 行生成回填双承证〕，结构计数类跨槽恒等 ⇒
 * 面数恒等——Lod/Structure 分件锁），几何生成全部在
 * ./tree/fortunei/fortuneiGeometry（丛单元 11 秆 posHash 散布 clumpRadius
 * 0.35 密集圆丘域〔28.6 株/m² 族内谱系新最高端——复轴混生近基簇生 + 水平
 * 扩展成片 §3；谱系第六数据点记档归族门 030.7 复核〕+ 分节秆 nodeCount 22 ×
 * 族值通性节间曲线归一 Σ=涌现秆高〔A5——涌现中部节间 ≈3.18cm 草本档短节
 * 工程带，A6 锁 [3.0, 3.4]cm 不设现实锚断言（节间数值 Unknown——propinqua
 * 偏差记档型同型）〕+ 梢部弯垂 0.35–0.55 细软中档 + 节环构件 nodeRidgeScale
 * 0.4 竿环族内最平位 + 枝盘挂点阵〔**退化单枝 branchesPerNode 1 族内第三种
 * 计数型**——「竿不分枝或每节仅分 1 枝」FRPS=FOC Verified；「不分枝」极端
 * 相 = 退化单枝本体承载（独立 per-culm 丢弃律不建——Mid 恒 2,420 跨槽恒值
 * 锁〔A4〕+ Low 梢团卡源冲突记档，3a 模块头①〕+ **圆丘平展 reach 剖面**
 * 〔FLAT_REACH_BASE 1.0 恒幅——multiplex 伞形上宽下窄的平展改写〕+ 叶簇
 * 聚合卡〔**域界首例偏离族卡宽带记档**：0.16–0.24m = 真簇幅 0.10–0.15 ×
 * 工程 ~1.6×——族带 0.30–0.40 为 m 级丛校准不可沿用，归族门 030.7 复核；
 * 每小枝 4–7 叶族内叶数最多位归 3b SDF〕+ 四档派生 High/Mid/Low/Canopy
 * 〔independentCanopy 通道第六例 + **丛剪影合并 multiplex/ventricosa 同构
 * 第三例**——外缘 8 代表管 + 圆丘整丛叶幕壳 328 恒值 multiplex 同值〕）；
 * 全部数值依据 docs/research/fortunei-reference.md Spec **@1.0**（2026-11-13
 * 落盘；**开工校验偏差记档**：任务书头部 spec 锚 @TBD vs 当前 Spec @1.0
 * 且 Spec 终审行「待 D38 终审」——Step 1 已如实上报主代理〔锚回填与 D38
 * 终审留痕归主代理收口〕，几何侧以在盘 @1.0 消费摘要区为消费输入不阻塞），
 * 逐字段注释见 ./tree/fortunei/fortuneiShapeProfile（Step 2 交付——该文件
 * 只读）。形态参数类型 = 竹族家族契约 ./tree/bamboo/bambooShapeProfile
 * （**转正定稿后第五消费者**〔D37.2：两例转正 2026-11-10——32 字段全消费；
 * 若现字段缺口即停手报主代理走 D31.2，不静默改契约〕）。build 内做
 * morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落
 * slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_bamboo_fortunei', 0)——与
 * ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点丛）。
 * 尺度参照真实菲白竹：**消费主窗 0.25–0.60m 地被矮丛 × 11 秆密集圆丘小丛**
 * （8 槽实测涌现带〔Step 3a 探针 2026-11-13〕——基线 fortunei 行 bboxBand；
 * 原点 = 丛底部中心 minY 精确 0〔丛单元贴地语义〕）。
 *
 * **双卡缓存契约（D44——观叶色卡 = 色层路由零几何差分，位 2/位 3 裁定）**：
 * presets = ['default', 'striped'] 双卡（ventricosa 单卡后回归双卡行——基线
 * dualCard/presets 行记档位 9）：default = 常态混龄地被相（白/浅黄纵条纹 +
 * 新强老弱龄相梯度内嵌——per-leaf hash 相位/覆盖抖动 20–80% §4 + per-culm
 * ageT posHash 谱宽散布）∥ striped = **条纹强化相**（新叶/上段条纹增强重
 * 映射——部分叶近半白 §4 承证；**龄相特化第四型记档候选**：powder 幼相
 * 〔moso/propinqua〕∥ mature 成熟相〔nigra〕∥ alphonse 品种相〔multiplex〕∥
 * 条纹强化相〔本种〕——龄相档差非品种差，对位 powder 型同型第三例；preset
 * id 命名 Step 3a 入口冻结 = striped〔profile 类型面提案——variegata 候选
 * 记档不采〕；菲黄竹黄端+季相转绿种级域外 §6 不入卡谱）。preset 仅透传
 * createFortuneiMaterials 色层路由（**F5 冻结签名 (profile, level, preset) →
 * { culm; canopy; canopyDepth } 三件套**——组序 [秆, 卡] 对位，五前成员
 * 同构；几何函数零 preset 参 = 双卡几何恒等的结构性保证），**presetSplitsGeometry
 * 不声明**（缺省 = 色不进几何：跨卡共享 geometry/customDepthMaterial 单份、
 * 主 material 按条目私有〔D44 #3〕）；散布路径 provideSource 不携 preset →
 * 散布实例恒 default 卡（族先例同款记档）。
 *
 * **色锚单源（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 * import profile 侧 FORTUNEI_PRESET_COLOR_ANCHORS 消费〔F1 单源在 profile
 * ——Step 2 冻结八键：秆龄相两端 + 叶色三键〔绿底/叶背密毛灰绿/条纹白端〕+
 * 条纹黄端变体一键〔族内首例观叶条纹键对〕+ 冠双卡两行〕，色值零双写零手写
 * 十六进制）**：default swatch = ANCHORS.crown（绿底叶幕 + 白条统计混调偏绿
 * 端）/ striped swatch = ANCHORS.crownStriped（条纹增强后白比例上抬花叶
 * 混调偏白端）。无 autumn/winter 键（常绿竹四季常青——六成员同判）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 * 会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 * 不表达）：箨〔宿存族内例外位——近景节部色差读向候选归 3b 材质面〕/
 * 花果〔志书无花部记载——propinqua「志书零记载」型族内第二例〕/ 笋〔笋期
 * 4–6 月 Single-source 短窗口〕三不建复核成立（Step 1 可选器官判定段）、
 * 竹枝管（亚像素——挂点阵承载）、竹鞭/地下系统、壁厚、叶微观（单叶 6–15cm
 * × 8–14mm Verified / 每小枝 4–7 叶 / 叶背密毛——全归 3b SDF）、菲绿竹
 * *viridisulis* 学术论文级不建卡、市场商品名「白纹×/金丝×」通名不承名、
 * 菲黄竹/铺地竹/翠竹原变种/无毛翠竹 var. *disticha* 四域外（§1/§6）、
 * 地被片植/镶边/林下覆盖布置锚（10–12 丛/m² DB11/T 1128 Verified——归
 * Step 4 语境横照布置面 + T003 联动记档不进参数面）——详见
 * fortuneiShapeProfile 模块头 Unknown/不消费记档。
 *
 * LOD（T030.6 四档交付——**沿族带零新带**，位 5：§5.2 竹族行锁定值共享不为
 * 成员开带）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 * 四档同 rng 流同骨架（档间不变量——发射计划见 fortuneiGeometry 模块头）；
 * levels 声明三构建档（D27 首版最小化 [{id}]）；**representations
 * ['high','mid','canopy']**（族先例链 High → Mid → Canopy → Culled——
 * 'low' 构建能力声明于 levels 不进运行链〔族先例同构〕；**canopy 内容 =
 * fortuneiGeometry buildFortuneiCanopyGeometry 独立工厂〔丛剪影合并：
 * 外缘 8 代表管 + 圆丘整丛叶幕壳 = 328 恒值 multiplex 同值同构——
 * independentCanopy 通道第六例 + 丛剪影合并第三例，位 6；非
 * BroadleafCanopyProxy 通道〕，speciesRegistry fortunei 行 independentCanopy
 * 行字段声明 + CanopySourceCache 分流接线归 3c/合并轮——本文件不触共享
 * 注册表〕）。
 * LOD 预算实测记档（预算制 D19.8——沿 §5.2 竹族行〔2026-11-09 锁定〕不回写；
 *      Step 3a 探针 2026-11-13 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽
 *      恒等——Mid/Low/Canopy 跨槽恒值 + High band 涌现型：盘数 19–20 =
 *      branchStart [0.08,0.12] × 22 节 ceil ⇒ 首盘第 2–3 节满秆低段结构性
 *      涌现〕，期望值单源 = bamboo-engineering-baseline.json fortunei 行
 *      ——harness 消费，生成器首产回填〔第四例消费〕〕）：
 *      **High band [5401, 5457] ⊆ ≤ 8000**（每秆 = 秆管 22×5×2 = 220 +
 *      顶帽 5 + 节环 10×盘 + 卡〔退化单枝 1 枝 × 2 卡 × 2 tri = 4×盘〕
 *      = 225 + 14×盘，盘 19–20 ⇒ 491–505/秆 × 11——profile 初账
 *      [5,401, 5,555] 带内下段承证〔实测带沿 = 涌现盘分布〕；带内 ~68%
 *      位）；**Mid 恒 2,420 ⊂ [2000, 4000]**（radial 4 派生 + 节环并入轮廓
 *      + 枝盘 stride 2——每秆 176+4+卡 10 组×4 = 220；盘 19/20 的 ⌈/2⌉ = 10
 *      恒 ⇒ 跨槽恒值〔ventricosa 2,996 恒值先例同型——位 5 Mid 下限补面
 *      初账解除记档〕）；**Low 恒 1,496 ⊂ [700, 1600]**（连续管 segs 12×
 *      radial 5 = 120 + 梢团卡 8×2 = 16 → 136/秆 × 11——nigra/multiplex/
 *      propinqua 11 秆同构恒值带同值；地被近地面小物散布 Low 实际消费弱
 *      恒值锁沿族位 5）；**Canopy 恒 328 ≤ 600**（**丛剪影合并**——外缘
 *      8 代表管〔min(8, 11)〕× radial 4 × 4 段 = 256 + 圆丘整丛叶幕壳
 *      2 带 × 9 方位 × 交叉双卡 = 72；**multiplex 328 同值同构**）；rng
 *      四档恒等 1,529、minY 四档恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildFortuneiGeometry } from '../tree/fortunei/fortuneiGeometry';
import { FORTUNEI_PRESET_COLOR_ANCHORS, FORTUNEI_SHAPE_PROFILES } from '../tree/fortunei/fortuneiShapeProfile';
import type { FortuneiCardPresetId } from '../tree/fortunei/fortuneiShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createFortuneiMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，五前成员同构〕+ 色锚单源 FORTUNEI_PRESET_COLOR_ANCHORS
// 在 profile（Step 2 冻结八键——本文件 swatch 同源消费）+ 双域 v 域常量
// FORTUNEI_CARD_V_DOMAINS 与阈值 FORTUNEI_UV_DOMAIN_THRESHOLD（**F2 冻结
// 接口：3a fortuneiGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧
// 逐位相等**——合并对账位，单源方向 = 3a 几何侧）
import { createFortuneiMaterials } from '../tree/fortunei/fortuneiMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 双卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色 / striped = ANCHORS.crownStriped 条纹强化远读冠色
 *  〔双卡双行冠色——ventricosa 单卡单行后回归，3c CROWN_PRESETS 双行同源〕） */
const FORTUNEI_PRESET_SWATCH = {
  default: FORTUNEI_PRESET_COLOR_ANCHORS.crown,
  striped: FORTUNEI_PRESET_COLOR_ANCHORS.crownStriped,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_fortunei',
  name: '菲白竹',
  category: 'plant',
  tags: ['植物', '竹', '菲白竹', '苦竹属', '禾本科', '竹亚科', '地被竹', '复轴混生', '常绿', '地被', '片植', '林下覆盖', '镶边', '白条纹', '观叶', '丛单元', '分节秆', 'bamboo', 'fortunei', 'Pleioblastus fortunei'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.6 八槽形态向量——体量 × 姿态〔弯垂 + 披散〕 × 龄相混置差异轴展开，五前成员同构；**branchStart 域全槽恒等**〔multiplex slot-4 疏枝变体槽不设——地被相无园林疏枝双层口径，位 4〕；结构计数/身份类跨槽恒等不进槽）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖——五前成员同值）
  triangleCount: 5401, // 实数 = slot-0 High 档结构计数（11 秆 × [管 220 + 顶帽 5 + 节环 10×盘 + 卡 4×盘]，Σ盘 209 = 11×19 涌现——Step 3a 探针 2026-11-13 实测；多档起声明面取细模档；band [5401, 5457] ⊆ ≤8000，期望值单源 = 基线 fortunei 行〔生成器首产回填〕）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（族先例链 High → Mid → Canopy → Culled——'low' 构建
  // 能力不进运行链）；canopy 内容 = fortuneiGeometry
  // buildFortuneiCanopyGeometry 独立工厂（**丛剪影合并**：外缘 8 代表管 +
  // 圆丘整丛叶幕壳 328 恒值——independentCanopy 通道第六例 + 丛剪影合并
  // 第三例，位 6；非 BroadleafCanopyProxy 通道）；speciesRegistry fortunei
  // 行 independentCanopy 行字段 + CanopySourceCache 分流接线归 3c/合并轮
  // （本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族第六成员——taxonomy bamboo family 既有值（零新增。EXPECTED_TAXONOMY/EXPECTED_PRESETS 登表行 + phase1/bootstrap 幂等清单插行归 3c 接线轮——接线前入口测试不含注册面断言〔028.x 预期红先例〕）
  // 色卡（T030.6 **双卡**，Step 1 位 2/位 3 裁定：default = 常态混龄地被相
  // 〔散布链恒 default〕∥ striped = 条纹强化相〔**族内首例观叶条纹差分主位
  // 的卡承载**——新叶/上段条纹增强重映射，部分叶近半白 §4 承证；龄相特化
  // 第四型记档候选——对位 powder 型同型第三例〕；两卡 = 色层路由零几何差分
  // 〔F5 几何零 preset 参 + dualCard 恒等断言〕；无 autumn/winter〔常绿四季
  // 常青〕；swatch 单源：default = ANCHORS.crown / striped = ANCHORS.
  // crownStriped——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·白纹地被', swatch: hexOf(FORTUNEI_PRESET_SWATCH.default) },
    { id: 'striped', label: '条纹强化·花叶相', swatch: hexOf(FORTUNEI_PRESET_SWATCH.striped) },
  ],
  // 双卡 geometry 恒等（F5——preset 仅透传材质工厂，几何零差分）⇒ 不声明
  // presetSplitsGeometry（缺省 = 色不进几何：跨卡共享 geometry/深度链，
  // D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-13：h 0.4024–0.5958 /
    // w 2.1141–2.2987——8 槽 High 横扫；外沿取整对账：min 向下 / max 向上
    // ——0.4024→0.40 / 0.5958→0.60 / 2.1141→2.11 / 2.2987→2.30。
    // heightDomain 全槽 ⊆ [0.25, 0.60] 生产定域〔**族内最小体量第六数据点
    // ——地被竹域界首证**：涌现高 0.40–0.60 ⊂ 定域 + 弯垂弧长-垂直高差
    // 内含；与 T015 草本域量级重叠——互引导航记档不重复立项〕；物理展幅 =
    // clumpRadius 0.35 密集圆丘散布圆域 + branchReach 0.24–0.50 圆丘平展
    // 冠沿双侧 + 卡外伸共构〔**族内最大相对冠档——锚秆高 75–113%**：地被
    // 矮丛叶幕全覆盖/株高比极大 ⇒ 展幅/体量比 ≈4.9 族内最大（vs ventricosa
    // 1.4 前最大值——草本档域界首例）〕；与基线 bboxBand fortunei 行同数
    // 对账——生成器首产回填）
    heightRange: { min: 0.4, max: 0.6 },
    widthRange: { min: 2.11, max: 2.3 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.6 八槽形态向量——五前成员
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return FORTUNEI_SHAPE_PROFILES[Math.min(slot, FORTUNEI_SHAPE_PROFILES.length - 1)]!;
  }
  return FORTUNEI_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 卡位 id（**双卡成员**，位 2/位 3）：仅透传材质工厂色层路由
  // ——几何零差分（F5：几何函数零 preset 参 = 双卡几何恒等的结构性保证；
  // 未知卡 id 一律回退 default——观叶色卡恒色层路由）
  const preset: FortuneiCardPresetId =
    params?.preset === 'striped' ? 'striped' : 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildFortuneiGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // 五前成员同构）：culm = 秆组材质（弱谱秆色两端 lerp——管组 aLeafRand =
  // ageT / aBend = 弧长² 悬臂〔矮化域悬臂弱化归 3b 位 8〕）/ canopy = 卡组
  // 材质（披针叶簇 SDF + **叶面条纹载波**〔uv 长轴条带 + per-leaf hash
  // 相位/覆盖抖动 + 新强老弱龄相重映射 + 档位递减——striped 卡增强重映射〕
  // + 高频细颤〔矮丛再平衡位 8〕）/ canopyDepth 不随卡分叉（双卡共享深度链
  // ——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createFortuneiMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
