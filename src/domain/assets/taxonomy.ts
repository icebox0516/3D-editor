/**
 * domain/assets/taxonomy —— 资产分类契约：大类 + family 两级浏览语义枚举（T010.2，D22）。
 *
 * 职责：T016 资产管理器「大类 → 小类/族 → 具体资产」三级可寻址浏览的前两级值域真相源。
 *      大类 = 粗粒度浏览分组（植物/建筑/…），family = 可选族层级（broadleaf/conifer/…，
 *      与 GLB models 目录的设施细分粒度对齐）。值域只收「有现实或近期能指出的消费者」的
 *      值（D22 + T010.2 约束——不投机扩值），扩展流程见
 *      docs/procedural-assets/metadata-taxonomy.md。
 * 边界：零 THREE、纯数据（const 元组 + 派生联合类型，供契约测试运行时校验）；
 *      **浏览语义不承载行为分支**——渲染/放置代码禁止按 taxonomy 值 if-else（D22）；
 *      与 meta.category（现行 UI 分组键，自由字符串）正交，不互相替代；
 *      与 meta.shapeFamily（D19 形态槽路由）完全无关——同名「族」不同物：
 *      taxonomy.family = 浏览分类层级，shapeFamily = seed→槽 随机路由声明。
 * 值域依据（消费者证据，详表见 metadata-taxonomy.md）：
 *      - plant/building/vehicle/character/device：程序化 5 植物 + GLB manifest 8 目录分类
 *        中 6 个非设施分类（assets/manifest.json，scripts/scan-assets.mjs CATEGORY_LABELS）；
 *      - facility：程序化 5 设施资产（category 'facility'）+ GLB 三个设施细分目录
 *        （public-facility / road-facility / fire-safety）在大类层归并（family 保住细分粒度）；
 *      - nature：预留值——D21 明确点名近期消费者（固定尺寸湖泊，T016/T017 引入）；
 *        T027.1 景观石（natural-prop）为大类首例真实消费者；
 *      - architecture：建筑件域（构件组合构筑物）——T028.1 廊架首消费者
 *        （structure family 同界）；与 facility 域界判据三线 = 体量档〔人可
 *        通行/其下空间语义〕+ 多构件组合与关系约束 + 家族契约层需求
 *        （ArchitectureShapeProfile 草案）——判据定档留痕 T028.1 模块头；
 *      - dev：DEV 管线验证资产（asset_seedstack；浏览器产品栏按 category 'dev' 过滤）。
 */

/** 大类枚举值（浏览语义；新增值须过扩展流程——值域证据见模块头与契约文档） */
export const ASSET_TAXONOMY_CATEGORIES = [
  'plant',
  'building',
  'vehicle',
  'character',
  'facility',
  'architecture', // 建筑件域（T028.1 廊架首消费者——值域依据见模块头）
  'device',
  'nature',
  'dev',
] as const;

/** 大类类型（= ASSET_TAXONOMY_CATEGORIES 值域；运行时校验用常量本体） */
export type AssetTaxonomyCategory = (typeof ASSET_TAXONOMY_CATEGORIES)[number];

/**
 * family 枚举值（族层级 = T016 三级浏览的中间层；可选声明）。
 * 配对约束：broadleaf/conifer/shrub 仅配 plant；public-facility/road-facility/
 * fire-safety 仅配 facility（配对表锁在契约测试，不另设运行时结构）。
 */
export const ASSET_TAXONOMY_FAMILIES = [
  // 植物（T011/T012/T014 各族落地时增量扩充；草本/地被 T015 落地时新增值）
  'broadleaf',
  'conifer',
  'shrub',
  // 草本（T015.1 鸢尾首消费者——地被/草本族首成员 taxonomy.family = 'herb'；
  // 配对约束同植物族：仅配 plant）
  'herb',
  // 竹类（T030.1 毛竹首消费者——竹族首成员 taxonomy.family = 'bamboo' 首例值
  // （待裁决位 8：归 Step 3a 入口面——mosoShapeProfile 模块头「taxonomy
  // bamboo family 首例值 / EXPECTED 注册扩充归 Step 3a 入口面」；禾本科竹亚科
  // 乔木状散生/丛生竹聚簇，与草本族同科大分生境〔独秆分节骨架 + 环状枝盘 +
  // 丛单元组装场参考系，bambooShapeProfile 契约草案同界定界〕；配对约束同
  // 植物族：仅配 plant——最小枚举行 = 编译期强制同步，EXPECTED_TAXONOMY 登表
  // 行归合并/接线轮，沿 iris/natural-prop 先例）
  'bamboo',
  // 机动车聚簇（T026.1 轿车首消费者——车辆域首例；与车身契约层
  // vehicle/vehicleShapeProfile 同界〔轿车/SUV/接驳车/货车 T026 成员〕；
  // 配对约束：仅配 vehicle——大类 vehicle 已有值，本值为 family 层首例）
  'automobile',
  // 非机动车聚簇（T026.4 自行车首消费者——城市通勤自行车；与 automobile
  // 不同界：无机动车车身契约消费（零契约层纯消费成员，任务书立项选型
  // 裁定）；与设施件 asset_bike_rack 跨 kind 并存〔bike_rack = facility
  // public-facility，停放联动 = 尺寸兼容带非同族〕；配对约束：仅配
  // vehicle——大类 vehicle 已有值，本值为 family 层首例，沿 automobile
  // 同型先例）
  'bicycle',
  // 人物（T026.2 行人/工作人员首消费者——人物域首例；与人物契约层
  // people/peopleShapeProfile 草案同界〔行人/工作人员/后续人物成员〕；
  // 配对约束：仅配 character——大类 character 已有值〔GLB manifest 目录
  // 证据在案〕，本值为 family 层首例，沿 automobile 大类同型先例）
  'people',
  // 自然小物（T027.1 景观石首消费者——自然小物域首例；类型学档位 = 抽象岩石
  // 骨架 + 石种特征变体读向；T027 规划成员 = 景观石/树桩/岩石组/枯倒木/汀步石/
  // 假山叠石同域聚簇（树桩/枯倒木非石类但同域——family 值名取 natural-prop
  // 非 rock，任务书 2026-10-31 开工预裁定 + Spec @1.0 定档）；零家族契约层
  // （单资产先行，不投机建层，D20.3）；配对约束：仅配 nature——大类 nature
  // 为预留值（D21 点名），本值为 family 层首例，沿 automobile/bicycle/people
  // 同型先例）
  'natural-prop',
  // 构筑物（T028.1 廊架首消费者——建筑件域首例；园林构筑物聚簇〔廊架/亭/
  // 连廊等 T028 构件组合构筑物〕；与构件契约层 architecture/pergolaShapeProfile
  // 草案同界；family 名取域实质语义「构筑物」非大类名重复〔vehicle/people 域
  // 先例：automobile/people 非 vehicle/character 重复〕——GB 51192 将棚架列
  // 游憩设施〔非建筑类〕vs 浙江规程将花架并列建（构）筑物的管理归类双口径
  // 记档，工程语义 = 人可通行通透格架构筑物；配对约束：仅配 architecture
  // ——大类为本轮 T028.1 新增值，本值为 family 层首例，沿 automobile/bicycle/
  // people/natural-prop 同型先例）
  'structure',
  // 设施（细分粒度 = GLB models 目录既有三目录，大类归并 family 保留）
  'public-facility',
  'road-facility',
  'fire-safety',
] as const;

/** family 类型（= ASSET_TAXONOMY_FAMILIES 值域） */
export type AssetTaxonomyFamily = (typeof ASSET_TAXONOMY_FAMILIES)[number];

/**
 * 分类声明（ProceduralAssetMeta.taxonomy 的形态）：大类必填 + 可选 family。
 * 程序化资产一次定契约（D22——避免资产二次迁移）；GLB 侧由 manifest 目录
 * 分类映射派生（T016 消费，策略见 metadata-taxonomy.md，不动 manifest 现状）。
 */
export interface AssetTaxonomy {
  /** 大类（浏览分组；值域 AssetTaxonomyCategory） */
  category: AssetTaxonomyCategory;
  /** 族（可选；值域 AssetTaxonomyFamily。无诚实族归属的资产不填——不投机占位） */
  family?: AssetTaxonomyFamily;
}
