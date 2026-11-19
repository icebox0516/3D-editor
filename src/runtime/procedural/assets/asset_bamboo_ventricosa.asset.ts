/**
 * runtime/procedural/assets/asset_bamboo_ventricosa —— 程序化植物资产：佛肚竹
 * （*Bambusa ventricosa* McClure〔异名 *Leleba ventricosa*；cv. Nana 已并入原种
 * FRPS 澄清；**生产对象 = 志书口径盆栽全株两段式畸形相**——「罗汉竹」名混用
 * 下的人面竹 *P. aurea*〔散生刚竹属〕/ 大佛肚竹 *B. vulgaris* cv. Wamin〔8–15m/
 * 5–9cm 大型〕/ 金丝佛肚竹〔商品名〕三域外不采 Spec §1/§6 域界专节〕），T030.5
 * **竹族第五成员 + 丛生式第二例 + 畸形节间秆几何差分主位 + 点缀特写/盆景消费
 * 语境承证位 + 基线生成器第三例消费**（轻轨 D46——BambooShapeProfile 契约
 * 转正定稿〔D37.2〕后纯消费第四例，零契约层）。入口契约组织方法复制自
 * asset_bamboo_multiplex（丛生式近基——组织对齐 organization.md §2：morphSeed
 * → slot → profile 路由 + preset 尾参路由 + LOD 三档透传 + customDepthMaterial
 * 通道 + 资产模块头账目口径），几何/结构语言见
 * ./tree/ventricosa/ventricosaGeometry 模块头（Step 3a 交付——multiplex 同族
 * 丛生式方法复制 + 畸形节间差异发射常数〔瓶状膨大半径剖面 / 畸形段卡丢弃律 /
 * 两段式节间曲线 profile 身份组〕）。消费造型档 = 盆景丛林式特写主位 + 庭院/
 * 假山点缀孤丛次位（Spec §7/§8 近景主消费档——布置参数归 Step 4 语境横照
 * 布置面 + T003 联动记档不进参数面）≈1.6m 主秆锚域中值〔slot-0 锚
 * heightDomain [1.2, 0.8]；config 域全槽 ⊆ [1.0, 2.0]——**族内最小体量第五
 * 数据点**〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部秆位（posHash 零 rng）/ 逐秆 7 draw / 挂点阵卡候选
 * 210/秆 × 3 draw（**rng 消费顺序即契约：四档恒等 4459/丛**〔Step 2 模块头
 * 设计①消费流逐字实现——8 槽 × 三档 × canopy 32 组合真流闭包实测记档，
 * Step 3a 探针 + 基线 ventricosa 行生成回填双承证〕，结构计数类跨槽恒等 ⇒
 * 面数恒等——Lod/Structure 分件锁），几何生成全部在
 * ./tree/ventricosa/ventricosaGeometry（丛单元 7 秆 posHash 散布 clumpRadius
 * 0.35 抱团圆域〔18.2 株/m² multiplex 抱团端同档——**丛生式第二例**：合轴
 * 丛生基部抱团 + 伞形外倾扇开 posHash 外向方位律 multiplex 同构复用〕+
 * 分节秆 nodeCount 35 × **两段式节间曲线**归一 Σ=涌现秆高〔A5——base 0.55
 * 畸形短缩锚 / peak 1.60 @0.70 上段正常主区 / tip 0.95；畸形段节间涌现
 * ≈2.3cm ⊂ 2–3cm FRPS=FOC 双源 Verified A6〕+ **瓶状膨大半径剖面**
 * ×(1+BULGE_GAIN×窗口)〔膨大处径 = 胸径 ×2 ≈3.2cm ⊂ 照片带 2.5–3.5cm
 * [8][10]——3a 半径剖面内插自由度，契约零触碰位 1〕+ 梢部弯垂 0.30–0.46
 * 偏挺主相 + 节环构件 nodeRidgeScale 0.7 肿胀缢缩强档 + 枝盘挂点阵〔簕竹属
 * 多枝簇生 3 枝/节 + 伞形 reach 剖面 + **畸形段丢弃律**——膨大窗口内仅 b0
 * 主枝（「畸形竿常单枝」[1][2]），rng 恒等不破〕+ 叶簇聚合卡〔线状披针垂挂
 * aspect 1.5–2.0——族内叶长域上限档归 3b SDF〕+ 四档派生 High/Mid/Low/Canopy
 * 〔independentCanopy 通道第五例 + 丛剪影合并 multiplex 同构第二例——外缘
 * 7 代表管 + 伞形整丛叶幕壳 296 恒值〕）；全部数值依据
 * docs/research/ventricosa-reference.md Spec **@1.1**（2026-11-12 落盘 @1.0 +
 * 终审修正 5 条回写 @1.1；开工校验一致——任务书头 @1.1 = 当前 Spec 1.1，
 * Step 1 已核验 PASS），逐字段注释见 ./tree/ventricosa/ventricosaShapeProfile
 * （Step 2 交付——**该文件只读**）。形态参数类型 = 竹族家族契约
 * ./tree/bamboo/bambooShapeProfile（**转正定稿后第四消费者**〔D37.2：两例
 * 转正 2026-11-10——32 字段全消费；若现字段缺口即停手报主代理走 D31.2，
 * 不静默改契约〕）。build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_bamboo_ventricosa', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点丛）。尺度参照真实佛肚竹：
 * **消费主窗 1.2–2.0m 盆栽全株 × 7 秆抱团小丛**（8 槽实测涌现带〔Step 3a
 * 探针 2026-11-12〕——基线 ventricosa 行 bboxBand；原点 = 丛底部中心 minY
 * 精确 0〔丛单元贴地语义〕）。
 *
 * **单卡缓存契约（D44——族内首例单卡成员，位 3 记档）**：presets =
 * ['default'] 单行（default = 盆栽全株两段式佛肚畸形相——下段膨大畸形 +
 * 上段正常细长续接照片双问 Verified [10]；per-culm ageT posHash 抖动承载
 * 弱-中龄相谱；**幼秆无白粉 = 族内唯一无粉位**——缺失位非特化相，不建
 * 白粉类色层路由；畸形段黄绿橄榄 + 白斑痕 + 节环深褐 = 3b 节位门控材质
 * 读向〔色锚 culmBulb/culumNodeRing 键〕）。**第二卡不建**：两态差 = 几何级
 * 被位 2 结构性排除（F5 几何函数零 preset 参 + harness dualCard 恒等断言）；
 * 龄相/品种级色层证据均不成立——multiplex「不建单卡亦不阻塞」先例承位。
 * preset 仅透传 createVentricosaMaterials 色层路由（单卡 default 唯一），
 * **presetSplitsGeometry 不声明**（缺省 = 色不进几何）；散布路径
 * provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档）。
 *
 * **色卡单卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 * import profile 侧 VENTRICOSA_PRESET_COLOR_ANCHORS 消费〔F1 单源在
 * profile——Step 2 冻结七键：秆龄相两端 + 畸形段色差两键 + 叶两面 + 冠
 * 单行〕，色值零双写零手写十六进制）**：default = 常态·佛肚两段式（**swatch
 * = ANCHORS.crown #4a7a4c**——混龄远读冠色：翠绿叶幕主导 + 深绿秆线 + 畸形
 * 段橄榄调）。无 autumn/winter 键（常绿竹四季常青——五成员同判）。
 *
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 * 会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 * 不表达）：箨/花果/笋（Step 1 三不建复核成立 + 本种特有候选——绢毛环/
 * 短气根 = 3b 近景节部色差读向候选非几何器官）、竹枝管（亚像素——挂点阵
 * 承载）、壁厚、竹蔸/地下系统、正常相地栽大丛（8–10m 域外位 2）、人面竹/
 * 大佛肚竹/金丝佛肚竹三域外、盆景布置参数（丛林式 5/7/9 株合栽 / 竹石图
 * 配置 [3] Single-source——位 7 不进 profile，Step 4 语境横照布置面 + T003
 * 联动记档）——详见 ventricosaShapeProfile 模块头 Unknown/不消费记档。
 *
 * LOD（T030.5 四档交付——**沿族带零新带**，位 5：§5.2 竹族行锁定值共享不为
 * 成员开带）：build 透传 params.level（缺省 'high'）到几何与材质工厂；
 * 四档同 rng 流同骨架（档间不变量——发射计划见 ventricosaGeometry 模块
 * 头）；levels 声明三构建档（D27 首版最小化 [{id}]）；**representations
 * ['high','mid','canopy']**（族先例链 High → Mid → Canopy → Culled——
 * 'low' 构建能力声明于 levels 不进运行链〔族先例同构〕；**canopy 内容 =
 * ventricosaGeometry buildVentricosaCanopyGeometry 独立工厂〔丛剪影合并：
 * 外缘 7 代表管 + 伞形整丛叶幕壳 = 296 恒值——independentCanopy 通道第五例
 * + 丛生式合并第二例，位 6；非 BroadleafCanopyProxy 通道〕，speciesRegistry
 * ventricosa 行 independentCanopy 行字段声明 + CanopySourceCache 分流接线归
 * 3c/合并轮——本文件不触共享注册表〕）。
 * LOD 预算实测记档（预算制 D19.8——沿 §5.2 竹族行〔2026-11-09 锁定〕不回写；
 *      Step 3a 探针 2026-11-12 实测，8 槽 × 4 档 32 组合〔结构计数类跨槽恒等
 *      ——盘数 31 恒定 = branchStart [0.09,0.11] × 35 节 ceil ⇒ 首盘第 4 节
 *      Verified 直句的结构性涌现〕，期望值单源 = bamboo-engineering-
 *      baseline.json ventricosa 行——harness 消费，生成器首产回填〔第三例
 *      消费〕〕）：
 *      **High 恒 6643 ⊆ ≤ 8000**（每秆 = 秆管 35×5×2 = 350 + 顶帽 5 + 节环
 *      10×盘 31 + 卡〔畸形段盘 4 + 正常盘 12〕= 949/秆 × 7——**branchStart
 *      全槽恒等 ⇒ 盘数 31 跨槽恒等 ⇒ High 跨槽恒值**〔vs multiplex 盘带涌现
 *      型——band [6643, 6643]〕；profile 初账 [7105, 7413] 为丢弃律前上界
 *      口径——畸形段丢弃律减 8×Σ窗口盘 77×8 = 616，实测 6643 承证）；**
 *      Mid 恒 2996 ⊂ [2000, 4000]**（radial 4 派生 + 节环并入轮廓 + 枝盘
 *      stride 2——284/秆 + 卡 144/秆）；**Low 恒 952 ⊂ [700, 1600]**（连续管
 *      segs 12×5×2 = 120 + 梢团卡 8×2 = 16 → 136/秆 × 7——culmCount 7 下移
 *      族 11 秆恒值 1496 位 5 记档）；**Canopy 恒 296 ≤ 600**（**丛剪影合并**
 *      ——外缘 7 代表管〔min(8, 7)〕× radial 4 × 4 段 = 224 + 伞形整丛叶幕壳
 *      2 带 × 9 方位 × 交叉双卡 = 72；multiplex 328 的 7 秆变体）；rng 四档
 *      恒等 4459、minY 四档恒 0。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildVentricosaGeometry } from '../tree/ventricosa/ventricosaGeometry';
import { VENTRICOSA_PRESET_COLOR_ANCHORS, VENTRICOSA_SHAPE_PROFILES } from '../tree/ventricosa/ventricosaShapeProfile';
import type { VentricosaCardPresetId } from '../tree/ventricosa/ventricosaShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：createVentricosaMaterials(profile,
// level, preset) 冻结签名 → { culm; canopy; canopyDepth } 三件套〔组序
// [秆, 卡] 对位，四前成员同构〕+ 色锚单源 VENTRICOSA_PRESET_COLOR_ANCHORS
// 在 profile（Step 2 冻结七键——本文件 swatch 同源消费）+ 双域 v 域常量
// VENTRICOSA_CARD_V_DOMAINS 与阈值 VENTRICOSA_UV_DOMAIN_THRESHOLD（**F2 冻结
// 接口：3a ventricosaGeometry 侧单源导出 → 3b 本地同值字面量 → 测试锁两侧
// 逐位相等**——合并对账位，单源方向 = 3a 几何侧）
import { createVentricosaMaterials } from '../tree/ventricosa/ventricosaMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 单卡 swatch 表（F1 单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crown 混龄远读冠色〔3c CROWN_PRESETS 单行同源——族内首例无双卡冠色行，
 *  位 3 记档〕） */
const VENTRICOSA_PRESET_SWATCH = {
  default: VENTRICOSA_PRESET_COLOR_ANCHORS.crown,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_bamboo_ventricosa',
  name: '佛肚竹',
  category: 'plant',
  tags: ['植物', '竹', '佛肚竹', '簕竹属', '禾本科', '竹亚科', '丛生竹', '常绿', '盆景', '庭院点缀', '畸形节间', '佛肚', '丛单元', '分节秆', 'bamboo', 'ventricosa', 'Bambusa ventricosa'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T030.5 八槽形态向量——体量 × 姿态〔弯垂 + 披散〕 × 龄相混置差异轴展开，四前成员同构；**branchStart 域全槽恒等**〔multiplex slot-4 疏枝变体槽不设——畸形相无园林疏枝双层口径，位 4〕；结构计数/身份类跨槽恒等不进槽）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖——四前成员同值）
  triangleCount: 6643, // 实数 = slot-0 High 档结构计数（7 秆 × [管 350 + 顶帽 5 + 节环 10×盘 31 + 卡 284]，Σ盘 217 = 7×31 恒定——Step 3a 探针 2026-11-12 实测；多档起声明面取细模档；恒值 6643 ⊆ ≤8000，期望值单源 = 基线 ventricosa 行〔生成器首产回填〕）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三构建档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（族先例链 High → Mid → Canopy → Culled——'low' 构建
  // 能力不进运行链）；canopy 内容 = ventricosaGeometry
  // buildVentricosaCanopyGeometry 独立工厂（**丛剪影合并**：外缘 7 代表管 +
  // 伞形整丛叶幕壳 296 恒值——independentCanopy 通道第五例 + 丛生式合并
  // 第二例，位 6；非 BroadleafCanopyProxy 通道）；speciesRegistry ventricosa
  // 行 independentCanopy 行字段 + CanopySourceCache 分流接线归 3c/合并轮
  // （本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'bamboo' }, // 竹族第五成员——taxonomy bamboo family 既有值（零新增。EXPECTED_TAXONOMY/EXPECTED_PRESETS 登表行 + phase1/bootstrap 幂等清单插行归 3c 接线轮——接线前入口测试不含注册面断言〔028.x 预期红先例〕）
  // 色卡（T030.5 **单卡——族内首例**，Step 1 位 3 裁定：default = 盆栽全株
  // 两段式佛肚畸形相身份卡〔散布链恒 default〕；第二卡不建——两态差几何级
  // 被结构性排除〔F5 零 preset 参 + dualCard 恒等断言〕+ 龄相/品种级色层证据
  // 均不成立〔幼秆无粉 = 缺失位非特化相 / 老秆色分歧撤承重 / cv. Nana 并入 /
  // 金丝商品名域外〕——multiplex「不建单卡亦不阻塞」先例承位；无
  // autumn/winter〔常绿四季常青〕、无品种卡〔三域外 Spec §1/§6〕；swatch
  // 单源：default = ANCHORS.crown——零手写十六进制）
  presets: [
    { id: 'default', label: '常态·佛肚两段式', swatch: hexOf(VENTRICOSA_PRESET_SWATCH.default) },
  ],
  // 单卡 geometry 恒等（F5——preset 仅透传材质工厂〔单卡 default 唯一〕，
  // 几何零差分）⇒ 不声明 presetSplitsGeometry（缺省 = 色不进几何：跨卡共享
  // geometry/深度链，D44 #3）
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-11-12：h 1.3752–1.9635 /
    // w 2.4719–2.7883——8 槽 High 横扫；外沿取整对账：min 向下 / max 向上
    // ——1.3752→1.37 / 1.9635→1.97 / 2.4719→2.47 / 2.7883→2.79。
    // heightDomain 全槽 ⊆ [1.0, 2.0] 生产定域〔族内最小体量第五数据点——
    // 涌现高 1.38–1.96 ⊂ 定域 1.2–2.0 + 弯垂弧长-垂直高差内含〕；物理展幅 =
    // clumpRadius 0.35 抱团散布圆域 + branchReach 0.32–0.68 伞形冠沿双侧 +
    // 卡外伸共构〔**族内最大相对冠档——矮丛伞形冠/株高比大 ⇒ 展幅/体量比
    // ≈1.4 族内最大**：w 2.47–2.79 vs h 1.38–1.96〕；与基线 bboxBand
    // ventricosa 行同数对账——生成器首产回填）
    heightRange: { min: 1.37, max: 1.97 },
    widthRange: { min: 2.47, max: 2.79 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T030.5 八槽形态向量——四前成员
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return VENTRICOSA_SHAPE_PROFILES[Math.min(slot, VENTRICOSA_SHAPE_PROFILES.length - 1)]!;
  }
  return VENTRICOSA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 卡位 id（**单卡成员——default 唯一**，位 3）：仅透传材质
  // 工厂色层路由——几何零差分（F5：几何函数零 preset 参 = 单卡几何恒等的
  // 结构性保证；VentricosaCardPresetId 单值卡位——未知卡 id 一律回退 default）
  const preset: VentricosaCardPresetId = 'default';
  const rng = mulberry32(seed);
  const profile = profileForSeed(seed);
  const { geometry } = buildVentricosaGeometry(rng, profile, level);
  // 三件套（3b 返回型 { culm; canopy; canopyDepth }——组序 [秆, 卡] 对位，
  // 四前成员同构）：culm = 秆组材质（弱-中龄相谱两端 lerp + 畸形段节位门控
  // 色差——管组 aLeafRand = ageT / aBend = 弧长² 悬臂）/ canopy = 卡组材质
  // （线状披针叶簇 SDF + 高频细颤）/ canopyDepth 不随卡分叉（单卡共享深度链
  // ——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { culm, canopy, canopyDepth } = createVentricosaMaterials(profile, level, preset);
  return {
    geometry,
    material: [culm, canopy],
    customDepthMaterial: canopyDepth,
  };
}
