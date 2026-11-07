/**
 * runtime/procedural/assets/asset_garden_wall.asset —— 程序化建筑件资产：
 * 景墙（T028.7，建筑件域第七成员——竖向界面语义首证 + 镂空语言首证 + 契约
 * 第七消费者）。
 *
 * 职责：文化景墙〔漏窗镂空承载〕主形制（Spec @1.0 §3 形制谱定档建议采纳——
 *      漏窗七层证据链〔定义/构成/尺寸/图案/材料/位置/虚实比，§2 #10–#16〕
 *      以文化景墙为唯一承载位）的纯代码几何与参数化底材——三段做法墙体
 *      （砌筑勒脚基座 + 带贯通洞墙身 Extrude + 出挑压顶，#8 座/身/顶三段
 *      Verified + P2 双问压顶深色横带/勒脚灰黑横带直证）+ 方形漏窗（洞口
 *      几何挖洞〔Extrude holes 贯通〕+ 外框凸出墙面 + 直棂窗芯竖条阵列，
 *      #12 外框/内框/窗芯构成 + #14 直棂系谱位）；原点 = 基座底面中心
 *      （y=0 是贴地面；墙面法向 Z、墙长 X；GLB 放置 MODEL_BASE_HEIGHT 贴地
 *      语义对齐）。
 * 竖向界面语义（任务书 Goal ①——域内首例独立竖向界面构筑物）：非通行非入驻
 *      非值守的纯围合分隔界面（人从其侧通过/其前观赏——通行语义链「其下
 *      〔廊架/连廊〕↔ 其上〔桥〕↔ 其侧〔墙〕」第三位）；消费语境 = 园内
 *      分隔/障景/框景界面（§6 障景「遮挡景物营造曲径通幽」+ 框景「以墙上
 *      门窗作为画框」）；挡土一侧填土语境（地形线未立项）记档不建模，以
 *      墙身形制承证；墙体绿化/攀援联动位记档不建模（归植物族，028.1 同则）。
 * 镂空语言（任务书 Goal ②——装饰性负空间首证候选随主形制定档承载）：漏窗
 *      = **几何挖洞非贴图**（Extrude holes 贯通洞——透景直证 P1/P2「透过孔洞
 *      可见墙后树石/天空」，测试射线探针锁）；与 028.6 拱洞分立判据 = 装饰性
 *      负空间〔观眺透景〕↔ 结构功能负空间〔受力/通行〕；虚实比 0.80×0.80/
 *      (4.0×1.95) ≈ 8.2% 空漏——#13「实主空次，切忌虚实各半」单窗对景档。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      墙总高（wallHeight）2.40（#1 主带 2.0–2.5m + CAD 实例 2100 带内上段
 *      ——障景全遮语义〔人眼 1.6–1.7 全遮〕；#3 上限 2.5 含压顶内；#4 超
 *      2.2 压抑感为围墙居住挡窗语境〔[7] 小区/自建房〕，园内文化景墙障景
 *      语境不采该钳制——谱位差异记档）；墙厚（panelThickness）0.24（#6 谱
 *      120/240/300 取 240 = 一砖标准「24 砌筑法」[26 快照]）；墙长
 *      （wallLength）4.0（#7 单片 2.5–5m 带内中位偏上——独立式单片障景档；
 *      连续式排列 [3]「以一面墙为基本单位联系排列」= 多实例并置消费非单资产
 *      参数）；基座/勒脚高（baseHeight）0.30（工程定档——#8 三段下段 + P2
 *      灰黑横带判读，无独立数值锚量级档记档）；压顶高（capHeight）0.15
 *      （#9 150mm 实例直陈）+ 四周出挑（eaveOverhang）0.06（工程定档——P2
 *      压顶出檐观感判读）；漏窗洞口（windowSize）0.80 见方（#10 洞径主带
 *      0.7–1.2 下段——P2 比读 0.8–1.2 见方下沿）；下框离地
 *      （windowSillHeight）1.30（#11「漏窗高度多与人眼视线相平，下框离地面
 *      一般约在 1.3 米左右」Inferred 带直取——人眼视平位锚）；外框凸出墙面
 *      （frameProtrusion）0.06 + 框宽 0.08（工程定档——#12 外框构件位）；
 *      直棂条 0.05 方截面 @ 中距 0.16（slatWidth/slatHeight/slatSpacing——
 *      工程定档：#14 直棂系谱位〔「直棂、破子直棂、书条川、青条」〕+ #15
 *      砖瓦搭砌最简易做法量级，洞内均布 5 条：0.80/5 = 0.16 精确闭合）。
 *      高度链跨组闭合：baseHeight 0.30 + 墙身净高 1.95 + capHeight 0.15 =
 *      wallHeight 2.40（测试锁）；洞顶 2.10 → 压顶底 2.25 间隙 0.15、洞底
 *      1.30 → 基座顶 0.30 间隙 1.00（下框视平位双向上隙合理）。
 *      裁量记档：①主形制 = 文化景墙（Spec §3 定档建议采纳——挡墙〔挡土
 *      工程语义，排水孔 #17/变形缝 #18 工程件不建〕/影壁〔门户对位扇形 #23〕
 *      /云墙曲线/浮雕文化墙〔P3 横宽板族内读向〕/生态绿墙 = 变体读向记档
 *      不建）；②窗芯 = 直棂竖条单向阵列（#14 直棂系正宗谱位 + [16]「多在走
 *      廊上成排出现」书条窗语境；八角蜂窝格〔P2〕/万字/冰裂/海棠弧线 = 图案
 *      谱系变体轴不建——谱系记档归 Spec #14）；③洞口 = 方形（[15 快照]「窗框
 *      的形式有方、横长、直长」方主档；横长/直长/圆形 = 变体轴）；④内框/
 *      桶座/仔屉/贴脸构件分解不建模（#12 构成谱近距位——外框单层简化档，
 *      028.1 螺栓 O-1 同构）；⑤基础/地梁埋深不建模（#26 冻土线以下不可见
 *      ——基座底贴地就位语义）；⑥分段缝（#34 Unknown）不建；⑦slatHeight
 *      语义位移记档 = 竖直条无竖直截面维，位移为沿墙厚向进深维（方截面
 *      0.05² 两维相等零成本）；⑧浮雕/刻字/水墨衬景面层（§5 装饰轴）不建
 *      ——白粉墙素面「粉壁为纸」衬景语 [4] 由底材承载。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；分层划分与 groups
 *      结构 = Step 1 冻结面；底材值为 Step 1 冻结值；配方 = Step 2 裁定
 *      〔任务书待裁决位 8——**零新键零注入：grain-fine ×2 材质直复用**，
 *      2026-11-07：白粉墙粉刷抹面 = 石灰/纸筋灰细腻矿物基面，grain-fine
 *      各向同性橘皮微起伏 + 白噪微点与抹面细麻点同构（做法域同构位 =
 *      028.3 配电柜 C25 混凝土细骨料基座——同为细腻矿物基面；消费者序
 *      第六资产：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙）；
 *      **stone-course 否决**——主卡白粉墙 = 抹灰盖缝做法（#26「M5 砂浆
 *      砌筑标砖 + 双面抹灰」砌缝被面层覆盖）+ 副卡芝麻灰 = 大板拼贴**密缝**
 *      干挂（[22]「尽量大板拼贴，密缝干挂石材」缝不显）⇒ 两卡皆无外露
 *      砌筑条纹语义，且同组混合帧上 bed joint 行落在 Box 0–1 副域漏窗
 *      构件（P1 堆塑白粉刷构件）语义错误；**砖缝新键否决**——砖域卡未建
 *      （#31 第三色读向不建卡）+ 砖缝被抹灰覆盖无消费面；**rock-grain
 *      否决**——竖向侵蚀槽风化立石语言（028.3/028.5/028.6 三连否决先例）
 *      + 世界尺度帧失真（墙身 Extrude WorldUVGenerator 米域 u×34 = 34
 *      周期/m，4m 墙面 130+ 条高频竖纹）；**plain 否决**——粉刷抹面微
 *      起伏是近距现实语义（非 028.3 警示黄安全色纯色位特例）；芝麻灰贴面
 *      大板拼贴细缝不表达记档——密缝 1–2mm 消费距 ≥3m 不可辨（028.1 螺栓
 *      O-1 同则，最小集纪律不建键）；uv 域 = 墙身 Extrude 默认
 *      WorldUVGenerator〔盖面 = 墙面纵剖 (x,y) 世界米尺度、侧带按边向投影〕
 *      + 框/棂/基座/压顶 Box 默认 0–1 展开——grain-fine 各向同性零方向槽，
 *      世界米帧与 Box 0–1 帧混合域均帧安全〔帧域检验链无失真位——各向
 *      同性 = 帧安全先例 028.3 百叶/基座〕；白粉墙中低频陈旧斑（雨渍/风化）
 *      不表达记档——素面档「粉壁为纸」纯净画布语义（§7 面层轴素面端 +
 *      §8 远距亮色界面），陈旧化归变体轴不进首版〕：
 *      0 墙面组（墙身 Extrude + 漏窗外框 ×4 + 直棂 ×5 —— 同面部件预合并
 *                  单组，10 部件共享 1 draw call）
 *                  —— 白粉墙大面 + 漏窗构件同材（P1「白色石灰/纸筋灰粉刷
 *                  的塑形花窗」堆塑白判读——构件与墙面同基调）
 *                  ——grain-fine / <色卡>/0/0.9（粉刷哑光抹面）
 *                  ——**preset 消费面（唯一随卡变层）：只改墙面组底材 color，
 *                  分层划分与几何不变（跨卡几何恒等，跨卡共享 program）**
 *      1 横带组（勒脚基座 + 出挑压顶 —— 2 部件预合并单组）
 *                  —— 深色横带：grain-fine 同键异底材 #4d5052/0/0.85
 *                  （混凝土勒脚/压顶带 = 028.3 基座细骨料做法域先例；
 *                  P2 双问「顶部压顶〔深色横带〕+ 底部基座/勒脚〔灰黑
 *                  横带〕」判读——工程定档 D44 #7 色值；**跨卡恒定**=三段
 *                  结构色，墙变带不变——两组同键共享 1 program）
 *      两段合并记档：10 部件若逐件成组 = 10 groups/10 draw calls——同面预
 *      合并（mergeGeometries(useGroups=false) 后按材质面再组）= 2 groups 静
 *      态合批档（桥/连廊同则，大体量件 draw call 纪律）。
 * 色卡消费（Spec §5 色卡证据节 + #29/#30 承重锚——域 Verified / 色值
 *      Inferred 无标定源：按 D44 #7 建卡〔028.4 瓦色/028.6 桥石先例——域
 *      Verified 建卡 + 色值工程侧定档记档〕；任务书待裁决位 9）：build 消费
 *      params.preset，未知卡 id 宽容回退 default（读侧归一 resolveDeclaredPreset
 *      已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致）；只改 0
 *      组墙面底材 color（墙变带不变——D44 #1「冠变干不变」建筑件第七例：
 *      028.3 板变框不变/028.4 瓦变木不变/028.5 木变栓不变/028.6 全石退化态
 *      后回归恒定横带结构色态），1 组横带跨卡恒定。卡值私有域（Spec #29/#30
 *      + P1/P2 照片判读）：
 *      default     白粉墙 #e8e6de —— 江南主调白/浅灰白粉刷域（[P1][P2] 双问
 *                   判读 + [4] 苏博「粉壁为纸」古典语据；#29 域 Verified /
 *                   色值 Inferred）
 *      sesame-grey 芝麻灰 #8d908b —— 花岗石芝麻灰贴面现代档（#6 色名谱 +
 *                   [22] 大板密缝干挂案例簇；与 028.6 桥青灰卡同域同值——
 *                   [B28] 石材色域锚跨资产互证）
 *      砖域（#31 青砖灰/砖红）= 第三色读向不建卡（主材质端点白粉墙 ↔ 石材
 *      双卡已覆盖 §7 变体钳制「seed 形变不跨砖 ↔ 白粉墙主材质端点」的消费
 *      面；砖砌卡候选归后续增补）。
 * LOD 记档（architecture.md §3 + 任务书待裁决位 10）：缺省单档（不声明
 *      levels/representations = 单档 'high'）；漏窗棂条阵列/外框（9 部件）
 *      的降档策略 = **合并档语义记档**——未来多档需求出现时棂条阵列合并为
 *      通透格带（保留洞口轮廓与虚实对比，棂条细节是中近距消费面）、外框并
 *      入墙身轮廓，墙身/基座/压顶轮廓体各档保留；多档派生需求出现 = 复查
 *      路由信号（首版不实装）。
 * 面数账目（实测口径，工程记录——任务书待裁决位 10 单件 ≤1500 tri 单体线）：
 *      **164 三角面** / 顶点 492（非索引 merge——Extrude 非索引与 Box
 *      toNonIndexed 属性集对齐；两卡同几何——preset 不换面数）＝ 墙面组
 *      **140**（墙身 Extrude 32〔盖面 2×8 + 侧壁 16——外轮廓 4 段 + 洞口
 *      4 段 ×2〕+ 外框 4 Box ×12 + 直棂 5 Box ×12）+ 横带组 **24**（基座
 *      Box 12 + 压顶 Box 12）；包围盒 X 4.12（压顶出挑全长 = 墙长 4.0 +
 *      2×出挑 0.06）/ Z 0.36（压顶全厚 = 墙厚 0.24 + 2×出挑 0.06，外框同
 *      厚共界）/ 高 2.40（高度链 = 基座 0.30 + 墙身 1.95 + 压顶 0.15）；
 *      minY ≈ 0（基座底面贴地全底就位——float32 残差 −5.96e-9〔基座中心
 *      0.15 非二进精确，028.5 连廊同型〕，测试 6 位容差锁）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）不
 *      进 build；scaleJitter 0 显式声明 = **墙高/墙厚/漏窗模数/下框视平位是
 *      身份承重面不做缩放抖动**（工程产品簇形制统一语义，廊架/连廊/桥同型
 *      先例）——seed 变体护栏钳制带记档（Spec §7 六轴，首版静态直构无 seed
 *      形变）：墙高钳制 2.0–2.5 主带（围墙语境 1.8–2.4）｜墙厚 120/240/300
 *      系列｜洞径 0.7–1.2、下框 ~1.3 视平带、实主空次｜不跨白粉墙 ↔ 砖主
 *      材质端点、不跨文化景墙 ↔ 挡土墙端点；单槽形态族（无形态变体，变体 =
 *      色卡）——seed/preset 参数化构建路径声明闸门与批 A 锥同语义（shapeFamily
 *      缺声明 → 池键无卡段同桶 + build 收不到 preset，色卡静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilityFineGrainMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';
import type {
  ArchitectureEnclosureProfile,
  ArchitectureLatticeWindowProfile,
  ArchitectureLouverProfile,
  ArchitectureRooflineProfile,
  ArchitectureWallProfile,
} from '../architecture/pergolaShapeProfile';

/** 墙面基调色卡（preset 私有域——build 只改 0 组墙面底材〔墙变带不变〕；
 *  swatch 与此同源；Spec #29/#30 域 Verified / 色值 Inferred 工程定档 D44 #7） */
const WALL_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0xe8e6de, // 白粉墙（默认卡）：江南主调白/浅灰白粉刷域（[P1][P2] 双问 + [4]「粉壁为纸」）
  'sesame-grey': 0x8d908b, // 芝麻灰：花岗石贴面现代档（#6 色名谱 + [22] 干挂案例簇；028.6 桥同域同值互证）
};

/** 深色横带底色（跨卡恒定层——P2 压顶深色横带/勒脚灰黑横带双问判读，工程定档） */
const BAND_COLOR = 0x4d5052;

/** 墙体资产私有结构常量（非契约位——构造细节/出台量级为工程定档档） */
const PLINTH_SETOUT = 0.03; // 勒脚基座两侧出台（#8 三段下段出台观感——工程定档）
const FRAME_WIDTH = 0.08; // 漏窗外框宽（#12 外框构件位截面——工程定档，凸厚 = frameProtrusion 契约位）

/**
 * 景墙形态定档（ArchitectureShapeProfile 契约第七消费者——**组交集 +
 * 字段级交集 + 新两组消费**：Enclosure 字段级〔baseHeight 勒脚 + panelThickness
 * 墙厚——围护本体语义位移〕+ Roofline 字段级〔eaveOverhang 压顶出挑 +
 * capHeight 压顶高〕+ Louver 字段级〔slatWidth/slatHeight/slatSpacing 直棂
 * 竖条——条板阵列语言三谱位链闭合〕+ Wall/LatticeWindow 新两组全 6 字段
 * 〔竖向界面域外拓 + 装饰性负空间镂空语言首证承载组〕；契约只定参数位，
 * 全部数值依据与本注释为资产私有——推导链见模块头「尺寸定档」段，Spec @1.0
 * §2 承重锚 → 字段映射逐值引注；对账记档见契约文件头第七消费者节）。
 */
export const GARDEN_WALL_PROFILE: Pick<ArchitectureEnclosureProfile, 'baseHeight' | 'panelThickness'> &
  Pick<ArchitectureRooflineProfile, 'eaveOverhang' | 'capHeight'> &
  Pick<ArchitectureLouverProfile, 'slatWidth' | 'slatHeight' | 'slatSpacing'> &
  ArchitectureWallProfile &
  ArchitectureLatticeWindowProfile = {
  // ── 围护分段（Enclosure 组字段级——围护本体语义位移：板厚 ↔ 墙厚；sillHeight/
  //    bandHeight 不消费：墙身一整段无竖向分段，漏窗归 LatticeWindow 组）──
  baseHeight: 0.3, // 勒脚基座高（#8 三段下段 + P2 灰黑横带判读；工程定档量级档）
  panelThickness: 0.24, // 墙厚（#6 谱 120/240/300 取 240 = 一砖标准「24 砌筑法」）
  // ── 檐顶线（Roofline 组字段级——压顶出挑/段高；roofSpaceHeight 不消费：
  //    无吊顶构造段，高度链跨组闭合归 Wall 组）──
  eaveOverhang: 0.06, // 压顶四周出挑（P2 压顶出檐观感判读；工程定档）
  capHeight: 0.15, // 压顶高（#9「含压顶 150mm」实例直陈）
  // ── 直棂窗芯（Louver 组字段级——条板阵列语言第三谱位立面透景档；slatOverhang
  //    不消费：格条两端嵌洞口框无出挑）──
  slatWidth: 0.05, // 直棂条宽（#14 直棂系 + #15 砖瓦搭砌量级；工程定档）
  slatHeight: 0.05, // 直棂条进深维（语义位移：竖直条无竖直截面维 → 沿墙厚向；方截面 0.05²）
  slatSpacing: 0.16, // 棂条中距（洞内均布 5 条 0.80/5 精确闭合；工程定档）
  // ── 墙体主体（Wall 组——竖向界面域外拓承载组）──
  wallLength: 4.0, // 单片墙长（#7 带 2.5–5 中位偏上——独立式单片障景档；连续式 = 多实例并置）
  wallHeight: 2.4, // 墙总高含压顶（#1 主带 2.0–2.5 上段——障景全遮语义；#3 上限 2.5 内）
  // ── 漏窗（LatticeWindow 组——装饰性负空间镂空语言首证承载组）──
  hasLatticeWindow: true, // 漏窗开关（#13 实主空次单窗对景档；实墙端点 = false 变体档）
  windowSize: 0.8, // 洞口边长方形主档（#10 主带 0.7–1.2 下段——P2 比读 0.8–1.2 见方下沿）
  windowSillHeight: 1.3, // 下框离地（#11「约在 1.3 米左右」人眼视平位 Inferred 直取）
  frameProtrusion: 0.06, // 外框凸出墙面厚（#12 外框构件位；工程定档）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_garden_wall',
  name: '景墙',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏（廊架/岗亭/配电柜/亭/连廊/桥同栏）
  tags: ['建筑', '景墙', '漏窗', '文化墙', 'garden wall'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放；scaleJitter 0 显式声明 = 墙高/墙厚/漏窗模数/下框视平位是身份承重面
  // 不做缩放抖动（廊架/连廊/桥同型先例）；粉刷/石材色相不漂（双卡域固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域第七消费者（T028.7——既有值零新增：廊架/岗亭/配电柜/亭/连廊/桥同值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '白粉墙', swatch: '#e8e6de' }, // swatch 与墙面默认卡底色同源（WALL_PRESETS default 行）
    { id: 'sesame-grey', label: '芝麻灰', swatch: '#8d908b' }, // 花岗石贴面副卡（Spec #30 石材域 + [B28] 互证）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 2.4, max: 2.4 }, widthRange: { min: 4.12, max: 4.12 } }, // 细模包围盒实测（高 2.40 高度链顶 / 宽 = X 4.12 压顶出挑全长）
  triangleCount: 164, // 实数 = 单档结构计数（墙面组 140 + 横带组 24，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——只改 0 组
  // 墙面底材 color 墙变带不变；params.seed 不消费——静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const wallColor = WALL_PRESETS[card] ?? WALL_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = GARDEN_WALL_PROFILE;

  // ── 派生几何参数（高度链跨组闭合：基座 + 墙身净高 + 压顶 = 墙总高）──
  const halfLen = p.wallLength / 2; // 墙长半长（±2.0）
  const bodyBottom = p.baseHeight; // 墙身底 = 基座顶（0.30）
  const bodyTop = p.wallHeight - p.capHeight; // 墙身顶 = 压顶底（2.25）
  const halfWin = p.windowSize / 2; // 洞口半宽（±0.40）
  const windowBottom = p.windowSillHeight; // 洞口下框（1.30）
  const windowTop = p.windowSillHeight + p.windowSize; // 洞口上框（2.10）

  const faceParts: THREE.BufferGeometry[] = []; // 墙面组（墙身 + 漏窗构件——preset 消费面）
  const bandParts: THREE.BufferGeometry[] = []; // 横带组（基座 + 压顶——跨卡恒定层）

  // ── 墙身（纵剖矩形 Extrude，depth = 墙厚；漏窗 = Extrude holes 贯通洞）──
  //    hasLatticeWindow 开关位真实消费点：false = 实墙变体档（无洞无框无棂）
  const shape = new THREE.Shape();
  shape.moveTo(-halfLen, bodyBottom);
  shape.lineTo(halfLen, bodyBottom);
  shape.lineTo(halfLen, bodyTop);
  shape.lineTo(-halfLen, bodyTop);
  shape.closePath();
  if (p.hasLatticeWindow) {
    const hole = new THREE.Path();
    hole.moveTo(-halfWin, windowBottom);
    hole.lineTo(halfWin, windowBottom);
    hole.lineTo(halfWin, windowTop);
    hole.lineTo(-halfWin, windowTop);
    hole.closePath();
    shape.holes.push(hole); // 贯通洞（几何挖洞非贴图——透景身份承重面）
  }
  const body = new THREE.ExtrudeGeometry(shape, { depth: p.panelThickness, bevelEnabled: false });
  body.translate(0, 0, -p.panelThickness / 2); // 墙厚居中 Z
  faceParts.push(body);

  if (p.hasLatticeWindow) {
    // ── 漏窗外框（洞口四周凸出墙面两侧——#12 外框构件位，内框分解不建裁量④）──
    const frameDepth = p.panelThickness + 2 * p.frameProtrusion; // 框全厚（0.36——凸出两侧各 0.06）
    const winMidY = windowBottom + p.windowSize / 2; // 洞口竖直中位（1.70）
    const frameTop = new THREE.BoxGeometry(p.windowSize + 2 * FRAME_WIDTH, FRAME_WIDTH, frameDepth);
    frameTop.translate(0, windowTop + FRAME_WIDTH / 2, 0);
    faceParts.push(frameTop.toNonIndexed()); // 与 Extrude（非索引）属性集对齐
    const frameBottom = new THREE.BoxGeometry(p.windowSize + 2 * FRAME_WIDTH, FRAME_WIDTH, frameDepth);
    frameBottom.translate(0, windowBottom - FRAME_WIDTH / 2, 0);
    faceParts.push(frameBottom.toNonIndexed());
    const frameLeft = new THREE.BoxGeometry(FRAME_WIDTH, p.windowSize, frameDepth);
    frameLeft.translate(-halfWin - FRAME_WIDTH / 2, winMidY, 0);
    faceParts.push(frameLeft.toNonIndexed());
    const frameRight = new THREE.BoxGeometry(FRAME_WIDTH, p.windowSize, frameDepth);
    frameRight.translate(halfWin + FRAME_WIDTH / 2, winMidY, 0);
    faceParts.push(frameRight.toNonIndexed());

    // ── 直棂窗芯（竖条单向阵列——#14 直棂系谱位；均布条数 = 洞宽/中距取整，
    //    条两端贯通洞口全高嵌上下框——嵌框端头语义 slatOverhang 不消费）──
    const barCount = Math.max(1, Math.round(p.windowSize / p.slatSpacing)); // 5 条（0.80/0.16 精确）
    for (let k = 0; k < barCount; k++) {
      const x = -halfWin + ((k + 0.5) * p.windowSize) / barCount; // 均布棂位 ±0.32/±0.16/0
      const bar = new THREE.BoxGeometry(p.slatWidth, p.windowSize, p.slatHeight);
      bar.translate(x, winMidY, 0);
      faceParts.push(bar.toNonIndexed());
    }
  }

  // ── 勒脚基座（三段下段——两侧出台观感，工程定档出台量）──
  const plinth = new THREE.BoxGeometry(p.wallLength + 2 * PLINTH_SETOUT, p.baseHeight, p.panelThickness + 2 * PLINTH_SETOUT);
  plinth.translate(0, p.baseHeight / 2, 0); // 底面贴地 y=0
  bandParts.push(plinth.toNonIndexed());

  // ── 出挑压顶（三段上段——#9 高 150mm + 四周出挑 = eaveOverhang 契约位）──
  const cap = new THREE.BoxGeometry(p.wallLength + 2 * p.eaveOverhang, p.capHeight, p.panelThickness + 2 * p.eaveOverhang);
  cap.translate(0, bodyTop + p.capHeight / 2, 0); // 顶 = wallHeight（高度链顶）
  bandParts.push(cap.toNonIndexed());

  // ── 两段合并（同面部件预合并 → 材质面再组 = 2 groups 静态合批档）──
  //    框/棂/基座/压顶 Box 均转非索引（组内属性集一致）；墙身组 Extrude 本非索引
  const faceGroup = mergeGeometries(faceParts, false);
  const bandGroup = mergeGeometries(bandParts, false);
  for (const part of faceParts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  for (const part of bandParts) part.dispose();
  if (!faceGroup || !bandGroup) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Extrude/Box 非索引属性集应一致）`);
  const merged = mergeGeometries([faceGroup, bandGroup], true); // groups 顺序 = 输入顺序（0 墙面 / 1 横带）
  faceGroup.dispose();
  bandGroup.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质底材（Step 1 冻结值 × grain-fine 直复用注入——Step 2 裁定零新键，见模块头
  // 材质分层表注记：白粉墙粉刷抹面/混凝土勒脚压顶带 = 细腻矿物基面各向同性微颗粒）
  const wallFace = createFacilityFineGrainMaterial({ color: wallColor, metalness: 0, roughness: 0.9 }); // 墙面 + 漏窗构件（preset 消费面——粉刷哑光抹面细颗粒）
  const band = createFacilityFineGrainMaterial({ color: BAND_COLOR, metalness: 0, roughness: 0.85 }); // 深色横带（跨卡恒定——三段结构色；同键异底材共享 program）
  return {
    geometry: merged,
    material: [wallFace, band], // 0 墙面组 / 1 横带组
  };
}
