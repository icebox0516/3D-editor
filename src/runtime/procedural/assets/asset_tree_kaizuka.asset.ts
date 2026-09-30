/**
 * runtime/procedural/assets/asset_tree_kaizuka.asset —— 程序化植物资产：龙柏
 * （*Juniperus chinensis* 'Kaizuca'，柏科 Cupressaceae 刺柏属常绿乔木、**雌株
 * 品系**栽培变种，T012.6 针叶家族 conifer **第五实例——契约定稿态增量消费 +
 * 轻轨试点首例〔D46 / tree.md §1.1〕**：高度域连续散生骨架〔层位退化消费直承
 * 012.3 散生第三例〕+ **螺旋方位律**〔identity 承重——「常有扭转上升之势」的
 * 确定性方位缓转，零 rng〕+ 恒上举域枝角〔「枝条向上直展」〕+ 全柱带冠包络
 * 〔「树冠圆柱状或柱状塔形」恒定——vs 圆柏柱/卵双型〕+ 绳状鳞卡第 3 语言族内
 * 首个同语言第二成员〔零新 SDF〕+ 刺叶卡残留端〔成株 ≥90% 鳞叶〕+ 浆果双熟度
 * 账目〔熟果色相改写霜蓝——FRPS「球果蓝色，微被白粉」〕——方法复制自雪松/
 * 水杉/圆柏/白皮松四先例，挂点语言按龙柏改写）。公园中龄个体 ≈7.5m（Spec §
 * 尺度锚生产锚 6–9m 域中位——与圆柏 8m 同体量级的中小量级层，北方庭园列植
 * 主力位）。FRPS 7:362「长江流域及华北各大城市庭园有栽培」——公园语境常见
 * 度强档（列植对称种植为公园常见用法——Spec §3 元数据级）。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32(params.seed)
 * 驱动全部分枝/簇位随机量（**rng 消费顺序即契约**：同 seed 逐位同结果，slot-0
 * 三档恒等 57666；**浆果账目零 rng**——posHash 确定性布点；**螺旋方位律零 rng**
 * ——确定性常数，拧转不改变 rng 消费次数），几何生成全部在 ./tree/kaizuka/
 * kaizukaGeometry（高度域连续散生层位退化挂点〔层间随机旋 rng 方位散布 + 大抖动
 * 破层 + 零端层隙〕+ 螺旋方位律确定性缓转〔KAIZUKA_TWIST_STRENGTH_BY_SLOT ×
 * KAIZUKA_SPIRAL_MAX_TURNS_DEG——槽路由即拧转路由〕+ 恒上举域层角梯度 + 柱带
 * 冠轮廓 + 绳簇散生端聚挂点 + 交叉双卡 + 刺叶卡残留端 + 浆果双熟度账目 + LOD
 * 三档同流派生——机制映射与结构计数见该文件模块头）。形态参数类型 = 针叶家族
 * 契约 ./tree/conifer/coniferShapeProfile（定稿 80 位——012.2 转正；龙柏 =
 * 第五实例定稿态增量消费例——全消费 64 / 退化 4 / 零值 4 / 不适用 8，消费差异
 * 记档见 ./tree/kaizuka/kaizukaShapeProfile 模块头）；数值与槽组合见
 * ./tree/kaizuka/kaizukaShapeProfile（全部数值依据
 * docs/research/kaizuka-reference.md Spec **@1.1** 含终审记档）；build 内做
 * morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落
 * slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_tree_kaizuka', 0)——与
 * ProceduralSourceCache 传入值逐位一致）。原点 = 底部中心 minY 精确 0。
 *
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/kaizuka/
 * kaizukaMaterials——**冻结接口（3b 并行交付，合并阶段对账）**：bundle 聚合工厂
 * `createKaizukaTreeMaterials(level, preset) => KaizukaMaterialSet { needle,
 * bark, depth }`〔bungeana 冻结接口⑥先例组织；preset = 色卡 id（D44）——常绿
 * 单卡资产忽略此参〕；分立工厂（createKaizukaNeedleMaterial /
 * createKaizukaBarkMaterial / createKaizukaNeedleDepthMaterial）一并具名导出
 * ——测试与直接消费面〕：
 * 0 树皮（主干+五级枝+底盖+**浆果卡**）—— createKaizukaBarkMaterial(level)：
 *   **第 16 树皮语言种级同型直承**（判定 7：同种 *J. chinensis* 树皮——灰-灰褐
 *   基调纵长条片剥落，kaizuka Spec §5.3 承接 juniperus @1.1 §5.3；**单色皮——
 *   #26 不触发**维持预判）；按 uv v 域二分支（皮条片 v<1.0 逐管归一域 / 浆果
 *   [1.0,1.95]——**u 色档域双熟度编码**：u ≥ 0.5 翌年**霜蓝**熟果 0x4f6a9e +
 *   白粉 / u < 0.5 当年绿幼果 0x567143——判定 6 唯一改写点〔FRPS「球果蓝色，
 *   微被白粉」vs 圆柏暗褐〕，kaizukaMaterials 与 kaizukaGeometry 冻结同码）；
 *   深度材质皮组 aLeafRand=0 实心守卫覆盖果影
 * 1 叶卡（绳状鳞卡 L4/L5+顶梢 + 刺叶卡残留端 + Low 壳卡）——
 *   createKaizukaNeedleMaterial(level)：**第 3 叶语言族内首个同语言第二成员
 *   ——零新 SDF**（绳单元 24/14/8 High/Mid/Low 冻结）+ 刺卡帧 v∈[2,3) 同材质
 *   minority〔残留端 1/1〕+ 无两面色差（鳞叶四列贴枝）+ **鲜绿/翠绿受光色差
 *   ramp**（Spec §5.1 四源同向——vs 圆柏深绿蓝灰霜调：饱和绿主导、灰霜调弱
 *   0.06）+ 新梢淡黄绿（FRPS 原句直证梯度 0.26）+ 风动**两成分**（aSeed 整冠
 *   低频小幅**主成分** + aBend 末级细幅微颤——密实质量体判定 8；树高锚 = #8
 *   同源推导源 windAnchorHeight = profile.totalHeight 7.5 同源〔kaizukaMaterials
 *   侧 KAIZUKA_WIND_ANCHOR_HEIGHT import KAIZUKA_ANCHOR_SCALE——禁另设锚常数
 *   红线〕；顶梢成分不消费〔windLeader* 零占位第四例〕）
 * 注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 叶卡 1，D15 免组膨胀）；
 * **浆果卡入皮组（组 0）**——kaizukaGeometry 模块头记档的冻结接口（uv v 域身份
 * 标记 + aLeafRand/aBend 随组恒 0——浆果刚性，摆动语义归材质层/缺口候选）；叶影
 * 裁切深度材质走 InstanceSource 契约通道 customDepthMaterial（T009.5 立契）：
 * build 返回 createKaizukaTreeMaterials(level, preset).depth（档位匹配，分档
 * 语义在工厂内）。params.preset 透传工厂（常绿单卡资产——工厂侧忽略此参的
 * 占位期行为；cedrus/juniperus/bungeana 同款，D44）。
 *
 * 色卡（D44）：**default 单卡终态**（012.6 待裁决位 7 + Spec §5.1——常绿无季相
 * 证据不建卡：FRPS/Bean's/NC State/广西大四源无秋色语句〔阴性〕+「四季常青」
 * [4] Verified、新梢淡黄绿→翠绿 = 域内变体非季相〔D44 #1/#7 不投机建卡〕）。
 * swatch = **needleColorSun/Shade 严格中点**（cedrus/juniperus/bungeana 常绿
 * 构造中点式第四例）——**色值零内嵌（冻结接口⑤沿例）**：入口 constructDefaultSwatch
 * 自 profile 针色组按族先例公式推导（3b 绳卡构造色同式同值 **#406d46**——合并
 * 对账一致）；CROWN_PRESETS 行（Step 3a 先锁色 0x406d46——broadleafCanopyMaterials
 * 侧，沿 cedrus/juniperus/bungeana inert 锚先例）与 meta swatch / 3b 构造色
 * **三处同源**（T024 纪律）。
 *
 * LOD（T012.6 Step 3a 三档交付，家族方法复制）：build 透传 params.level（缺省
 * 'high'——旧无参路径逐位不变）到几何与材质工厂；三档同 rng 流同骨架/簇位/
 * 器官决策（**螺旋方位律确定性常数三档同值**；档间不变量、Mid 站点掩码 %5 保
 * 交叉双卡与发射计划见 kaizukaGeometry 模块头），材质档位变体与
 * customProgramCacheKey 档位唯一在 kaizukaMaterials；levels 声明三档（D27 首版
 * 最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 *
 * LOD 预算锁定账目（预算制 D19.8；conifer 行已锁——T012.1，非候选带流程：实测
 * 落带记档 = **Step 3a 初版探针 2026-09-30**，8 槽 × 3 档〔Step 4 密度校准回路
 * 开放——出带调簇密度或抑制〕）：**High ≤ 40000 / Mid 6000–10000 / Low
 * 1500–3000 / Canopy ≤ 500**。实测带：**High 27050–36398**（皮恒 16918〔配置
 * 基数 16808 + 顶梢管 98 + 底盖 12；主干 288 + L1 2058〔21 管 = 20 层枝 + 顶梢〕
 * + L2–L5 2400/3200/3840/5120〕+ 绳卡/刺卡 4326–9106 张 ×2 + 浆果 264–370 枚
 * ×4；slot-7 疏松柱 0.85 密度 + 0.04 抑制最低 / slot-6 丰满密柱 0.008 近零抑制
 * 最高——用满 68–91%；**Step 1 设计值 33000 vs slot-0 实测 33092 差 +0.3%**）；
 * **Mid 6888–8536**（皮恒 2838 + 存活簇位 %5 × 交叉双卡 + 刺卡全局序 /5 +
 * 浆果全量〔身份信号——双熟度并存，圆柏同判〕）；**Low 1830–2740**（皮恒 750 +
 * 壳卡 = ⌈保留簇/5⌉ × 2、浆果省略〔远距亚像素 6–8mm〕）；rng 消费 slot-0 三档
 * 恒等 **57666**（快照锁——螺旋方位律零 rng + 浆果账目零 rng）、minY 三档恒 0；
 * slot-0 High 总面 **33092** = 皮 16918 + 绳卡 7024×2 + 刺卡 429×2 + 浆果 317×4
 * （meta triangleCount 实数）；**Low 超带项结论**：slot-0 Low 2344 vs 族参考带
 * [2418, 2734] 低 3.1%（Step 1 预测「设计 2300 超带」的实测确认——6–9m 小树
 * 簇量自然稀释，预算行 1500–3000 内合法；90m 剪影证据按 012.5 #11 口径归
 * Step 4）。
 *
 * 边界：每次调用 new 全部 geometry/material/深度材质（所有权随调用移交调用方，
 * 缓存会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 * 几何不表达）：雄球花（**雌株品系** Bean's "Female" Verified——012.3/012.4 同
 * 判维持，待裁决位 8 反证检查通过）、鳞叶背面腺体/微观尺寸（家族共性承接——
 * SDF 内部纹理归 3b）、匍地龙柏 cv. 'Kaizuca Procumbens' 与球形/绿篱/雕塑修剪
 * 品系（口径排除——准入 = 中龄公园典型单干乔木）、斑叶型（Bean's Welch 反证
 * ——美国 'Kaizuka Variegated' 实为 'Japonica'）、塔柏 cv. Pyramidalis（柱形
 * 混淆面——叶以刺形为主，判据链区分不入典型锚）、刺叶/鳞叶比例的年龄轴分化
 * （longShootCards 计数类恒等 1/1 残留端——比例轴缺口记档归增补后族级复核，
 * 见 kaizukaShapeProfile 模块头）、拧转强度谱系（twistedBranchIdentity 新维度
 * ——资产侧参数承载，是否立族级带归 D33.7 增补裁定）——详见该文件 Unknown/
 * 不消费记档。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildKaizukaGeometry } from '../tree/kaizuka/kaizukaGeometry';
import { KAIZUKA_SHAPE_PROFILES, KAIZUKA_SLOT0_PROFILE } from '../tree/kaizuka/kaizukaShapeProfile';
// 冻结接口（3b 并行交付——bundle 聚合工厂 { needle, bark, depth } 成套）：入口只引
// Materials 工厂产物；**色值零内嵌（冻结接口⑤沿例）**——swatch 由 profile 针色组
// 按常绿构造中点式推导（cedrus/juniperus/bungeana 先例第四例；3b 绳卡构造色同式
// 同值 #406d46，CROWN_PRESETS 行已同值先锁——三处同源）
import { createKaizukaTreeMaterials } from '../tree/kaizuka/kaizukaMaterials';

/**
 * 常绿构造中点式 swatch 推导（冻结接口⑤——色值零内嵌：入口不含任何 hex 色值
 * 字面量，由 profile 针色组按族先例公式构造；3b 绳卡构造色同式同值〔#406d46〕，
 * CROWN_PRESETS 行同值——三处同源，T024 纪律）。
 */
function constructDefaultSwatch(): string {
  const sun = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorSun;
  const shade = KAIZUKA_SLOT0_PROFILE.needleMaterial.needleColorShade;
  const ch = (x: number): number => (x >> 16) & 0xff;
  const cs = (x: number): number => (x >> 8) & 0xff;
  const cb = (x: number): number => x & 0xff;
  const r = Math.round((ch(sun) + ch(shade)) / 2);
  const g = Math.round((cs(sun) + cs(shade)) / 2);
  const b = Math.round((cb(sun) + cb(shade)) / 2);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_tree_kaizuka',
  name: '龙柏',
  category: 'plant',
  tags: ['植物', '树', '龙柏', 'conifer', '常绿', "Juniperus chinensis 'Kaizuca'", '螺旋枝', '柱冠'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T012.6 八槽形态向量——树高 6.0–9.0 ⊂ Spec 生产锚 6–9 × **冠幅比 0.22–0.35 全柱带恒定**〔判定 2：无卵圆/开张端——Spec 无记述零发明〕× **拧转强度弱/中/强三档**〔资产侧主轴 KAIZUKA_TWIST_STRENGTH_BY_SLOT——slot-4 强拧转柱 0.85 identity 满档 ↔ slot-5 劲直窄柱 0.15 近零对照端〕× 裸干 0.10–0.19 ⊂ 族带 × 疏密轴 0.85–1.00 密柱带 × 幼态柱状塔形相 slot-1〔FRPS「圆柱状或柱状塔形」双相消费〕；层数 10 密层轴结构计数恒等不进槽〔散生退化消费——记缺口候选归增补后族级复核，沿四先例同位第五例〕；幼态梢刺叶残留/果量两轴计数·叶身份恒等不进槽差异〔沿圆柏同位记档〕）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照雪松/水杉/圆柏/白皮松量级（D13 无新增依赖）
  triangleCount: 33092, // 实数 = slot-0 锚点 High 档（Step 3a 探针 2026-09-30：皮 16918 恒定 + 绳卡 7024×2 + 刺卡 429×2 + 浆果 317×4；多档起声明面取细模档；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（D41 §三.2）：乔木 canopy 链 High → Mid → Canopy → Culled
  //（012.6 待裁决位 4：出生即声明 canopy——密实狭柱冠的远景代理链；conifer canopy
  // 经 BroadleafCanopyProxy 统一实现派生、冠色进 CROWN_PRESETS 同源——**proxy/
  // 物种表 kaizuka 行随 3c 合并阶段落地回填**〔沿 cedrus/metasequoia/juniperus/
  // bungeana 3c 接线先例；CROWN_PRESETS 龙柏行已先行〕；狭圆柱 0.22–0.35 ⊆ 圆柏
  // 柱型 canopy 参数域——待裁决位 4「预期零改动」）；low 不进有效链——保留为
  // 构建档位
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'conifer' }, // 针叶家族契约第五实例/定稿态增量消费例（tree/conifer/ 定稿 80 位——柏科刺柏属常绿裸子乔木栽培变种按家族形态域归 conifer，taxonomy 归类表 conifer 4→5）
  presets: [
    // 色卡终态（012.6 待裁决位 7 + Spec §5.1）：default 单卡——常绿无季相证据
    // 不建卡（四源无秋色语句阴性 + 「四季常青」Verified；新梢淡黄绿→翠绿 /
    // 雌株果相 = 域内变体非季相）。swatch = needleColorSun/Shade 严格中点
    //（cedrus/juniperus/bungeana 常绿构造中点式第四例）——**色值零内嵌**，
    // constructDefaultSwatch 自 profile 针色组推导（3b 绳卡构造色同式同值
    // #406d46）；三处同源：meta ↔ kaizukaMaterials 构造色 ↔ CROWN_PRESETS 行
    //（Step 3a 先锁色）
    { id: 'default', label: '默认', swatch: constructDefaultSwatch() },
  ],
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（Step 3a 探针 2026-09-30：h 6.38–9.58 / w 1.41–2.62
    //——绳卡 0.24–0.32 + 刺卡 0.12–0.20 外伸涌现）。物种锚 slot-0 = 7.94m 高
    //（Spec 生产锚 7.5〔6–9m 域中位〕×1.059 涌现——冠顶形成位预留 + 顶梢/卡外伸
    // 残余，族先例带 ×1.02–1.11 内）/ 2.17m 冠幅（crownWidthRatio 0.28 × 卡外伸
    // 涌现——密实狭柱的中距体量；与圆柏 8m 同体量级的中小量级层——北方庭园列植
    // 主力位）；槽间差异（slot-1 幼态柱 6.38 高 1.41 宽 / slot-2 高柱 9.58 高
    // 2.29 宽 / slot-3 宽柱端 2.62 宽——任务主轴树高 × 全柱带两端涌现）如实入带
    heightRange: { min: 6.2, max: 9.7 },
    widthRange: { min: 1.3, max: 2.8 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T012.6 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（雪松/水杉/圆柏/白皮松/阔叶 13 树前后行为
 * 兼容同构）。**不扩展 ProceduralBuild 公共签名**。拧转强度路由在几何侧
 * （kaizukaGeometry 按 profile 身份解析 KAIZUKA_TWIST_STRENGTH_BY_SLOT——槽路由
 * 即拧转路由，本入口零额外传参）。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return KAIZUKA_SHAPE_PROFILES[Math.min(slot, KAIZUKA_SHAPE_PROFILES.length - 1)]!;
  }
  return KAIZUKA_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 色卡 id（D44）：透传材质工厂（常绿单卡资产——工厂侧忽略此参
  // 的占位期行为，cedrus/juniperus/bungeana 同款；default 卡 = 现行材质行为）
  const rng = mulberry32(seed);
  const { geometry } = buildKaizukaGeometry(rng, profileForSeed(seed), level);
  // 组 0 皮（干+枝+底盖+浆果卡，uv v 域二分支配方）/ 组 1 叶卡（绳卡+刺卡+Low 壳卡）
  // ——契约序 [皮, 叶卡] = mergeGeometries 层序（kaizukaGeometry 冻结接口）
  const materials = createKaizukaTreeMaterials(level, params?.preset);
  // 影 pass 叶卡裁切走 InstanceSource 契约通道——bundle 工厂每次 new 三件套（build
  // 契约「每次调用 new 全部资源」天然满足），档位随 level 匹配；归源所有（缓存
  // dispose）
  return {
    geometry,
    material: [materials.bark, materials.needle],
    customDepthMaterial: materials.depth,
  };
}
