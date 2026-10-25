/**
 * runtime/procedural/tree/zephyranthes/zephyranthesStage —— window.__zephyranthes
 * DEV 出图面（T015.5 Step 3c；hostaStage 同构复制——**地被/草本族第五成员
 * + 葱莲属首例〔葱莲 *Zephyranthes candida* (Lindl.) Herb.，石蒜科
 * Amaryllidaceae **四源一致**〔FRPS 16(1) = FOC Vol.24 = NC State = iNat
 * APG——项目内新科首个「志卷即现代科口径」成员，无 Liliaceae 分置注记〕
 * + 轻轨常轨第三例（D46——Baseline + herbFamilyHarness 就位消费）+
 * HerbShapeProfile 转正定稿后纯消费第三例（23 字段全锚点零缺口）+ 五谱位
 * 承重：**单葶单花着生谱族内新端**〔solitary 1 花/葶——iris 1-2 ∥ hem 总状
 * 7 ∥ hosta 总状多花 ∥ oph 果序 ∥ zeph 单花端〕+ 近等高-微高出葶高域
 * 〔0.78-1.00×h——iris 近等高带偏上端变体；葶顶与拱折叶顶共构包络上沿〕+
 * 裸葶 caulineLeafCount 0 谱位第三例 + 纯总状 branchCount 0 零值谱位第四例
 * + 细线形近圆柱叶 aspect 60-100 偏宽端〔oph 同谱位第二数据点——terete
 * 近圆柱截面差分〕+ 体量第二小端 0.15-0.30m〔与 oph 同带并列〕）+ **白花
 * 单生葶顶语言位**（观花资产 default 盛花身份卡——**白花第二例**〔hosta
 * 首例后〕：朵级真比例第十例 + 单朵卡心锚定修第十资产〔014.10R〕+ 全开式
 * 零承诺〔无 bloomOpenCount 二态门——单花持续 2-3 天无开合律，iris 同判〕）
 * + 褐红总苞卡（族内首个非绿苞片色锚——佛焰苞状管状鞘顶 2 裂）+ 卡序
 * default 盛花 ∥ foliage 纯叶（葶系统全链路由关闭型第五例；**半常绿——
 * foliage 卡全年有效**〔Zones 7-10 暖地带常绿，vs hosta 落叶冬枯；冷地起球
 * 域外记档〕）的出图语义**：方法零新面（先例同构复制），数值面换葱兰实数
 * + **herb family 第五例 Stage（registry 单源表第 43 行的 DEV 载体——表驱动
 * 装配零新增装配代码）+ M3 机位档消费不新开**（0.2m 主体 ×~7 ≈ 1.4m 密丛
 * 毯观感——**M3 草本档第四消费成员**〔iris 首定义 → oph 第二 → hosta 第三 →
 * 葱兰第四——vs 萱草体量大一档落 M8 的谱系对位〕；近帧 **1m 地被变体**
 * 〔oph 同判协议——白花开幅 4-5cm @1m ≈90px 大花端可辨，vs oph 果级
 * 7.5mm @1m ≈15px 的花径回摆〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 =
 * **fan 细线 terete 近圆柱叶卡**〔fanCount 5 × fanLeafCount 5 = 25 恒全——
 * 两卡同，密丛中端〕+ **葶系统全链**〔葶管 6 × 24 = 144 + 褐红总苞卡 6 +
 * **白花单生星状碟形卡 6**〔全花位恒开无人口门——开幅态零承诺 posHash/
 * bloomOpenCount 门类整类 absence〕〕；foliage = **葶系统全链路由关闭**
 * 〔fan 叶卡 25 恒全——半常绿暖地叶丛持存结构，营养株/幼丛/非花期叶毯；
 **全年有效**〕）、材质双卡尾参〔default 四域全配方 + '+fat'+'+warm' 白
 * 短波吸收修第二强制消费 / foliage fan 叶域 only 键控兜底——叶色两卡同源〕
 * ）→ Mesh 挂**独立 Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与
 * 拾取/大纲/撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 =
 * 自有 rAF 每帧转 group；view() 定距/方位/仰角取景（写主相机 +
 * controls.target——球坐标口径与家族 Stage 同款 = docs/procedural-assets/
 * shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，
 * 缺省 **3m/35°/8° = M3 机位档消费**（0.2m 级密丛毯主体；slot-0 default
 * 涌现 0.2244m @3m ≈ 13×）。**mountCards 双卡并排位**（Step 4 双卡验收载体
 * ——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字
 * 排开（A x=−0.5s default 左〔盛花白花葶点阵身份卡——秋花轴 8-10 月盛花
 * 单帧态：亮绿丝状密丛毯 + 近等高白花葶点阵 + 褐红总苞蕾点〕→ B x=+0.5s
 * foliage 右〔纯叶亮绿丝丛毯——无葶系统全年有效态〕——n=2 居中序
 * (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同骨架（双卡 rng 消费恒等
 * **214** 48 组合真流实测——fan 位/叶位/葶位/总苞位/花位候选生成全程不读
 * preset + 葶分配互素步进错位零 rng + 花位/总苞位零 rng 确定性直挂 +
 * 全开式无人口门卡内容路由零 rng 的结构性保证，zephyranthesShapeProfile
 * 模块头设计①②③④）；**总面互异型双卡**：default 卡面 37×2 = 74 + 管面
 * 144 = **218** ∥ foliage 卡面 25×2 = **50**（**葶系统全链路由关闭型第五例
 * **——对账不变量 default.卡面 = foliage.卡面 + 葶系统卡面 12×2〔总苞 6 +
 * 花 6〕；**冠变管不变**的两卡差分位 = 管组（default 144〔葶管 6——radial
 * 4 × segs 3 族内最简管拓扑〕∥ foliage 0——组空 count 0 D15 免组膨胀）+
 * 葶系统/花卡（几何互异位）。viewCards 排中心机位（目标 = 组位，视心高同
 * VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——build() 一次锚点源
 * （default 卡）→ InstancedMesh ×N 间距 0.5m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+
 * customDepthMaterial（build 产物自带 source.customDepthMaterial 同源消费
 * = SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createZephyranthesCanopyDepthMaterial，见边界段）+ castShadow；freezeTime/
 * unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。mountSlots 8 槽
 * 批量出图面（preset 可选缺省 default——散布背景主用例同相）4×2 行主序
 * 网格（间距缺省 0.5m——展开槽冠幅最大 ≈0.280m 防交叠余量 ≈0.22m
 * 〔proceduralProfile 实测带 w 0.122-0.280 双卡合读〕）；mountLevels 档位
 * 强制出图面（preset 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 /
 * low 右）；**Mid 非花卡奇偶位掩码 + 花卡 6 全量**（观花资产判例——
 * iris/hem/hosta「花卡不掩码」同构：白花层 = 观花身份 Mid 延续）+ **管拓扑
 * 不降 × 三档**（Mid 198 已结构性越 Mid 下界 400 ⇒ 降管无预算对价 + Low
 * full 站点 144——band 地板判定制〔隔站抽稀 128 < 族带下界 130 违约 + 最简
 * 拓扑剪影连续双否决，oph 同判第二例〕）；Mid default 198 **结构性越 Mid
 * 下界 400**（细卡构型 measured-only 记档——Step 1 裁定 7 预授权第三型）；
 * **Low = per fan 交叉双竖壳卡 + 花面壳全量 6 + 褐红总苞不烘焙**（蕾鞘
 * 绿件归葶区近读——hem/hosta 大苞同判；白花层远读 = 花面壳全量承载）——
 * default Low 176 与 foliage Low 20 互异（管组人口差 + 花面壳——观花资产
 * Low 双卡几何互异草本第五例）；转台旋转目标 = 当前挂载的主组（单丛 /
 * cards / slots / levels；风动排不转——平排观察语义不变）。deps.build 注入位
 * = 测试 seam（缺省 zephyranthes asset build，产品路径不变）。边界：DEV 专用
 * （组合根 bootstrap import.meta.env.DEV 守卫挂 window.__zephyranthes〔T032
 * 表驱动装配——speciesRegistry 行 stage 工厂派生〕，生产零痕迹）；资源所有
 * 权归本句柄——unmount/dispose 摘自己的 group 并 dispose source 资源
 * （geometry/material〔scape+canopy 双件〕/customDepthMaterial）与自建回退
 * 深度材质 /InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源，绝无
 * 缓存共享误拆——双卡两份 source 逐一释放；深度材质两路对账：源带的归
 * disposeSource、fake build 不带字段时回退自建的进自持数组释放）；rAF 成对
 * 取消、unmount/dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-26，经
 * asset 入口 build 全链〕**）：葱兰 slot-0 锚 ≈**0.2244m 高**（default ≈
 * foliage 0.2243 同值——**近等高带**：葶 0.78-1.00×h 与拱折叶顶 ≈0.95-
 * 1.0×h 共构包络上沿〔vs hem/hosta 高出型葶顶独占包络 ∥ oph 低出型叶顶
 * 独占包络的双邻谱位〕；对 profile slot-0 heightDomain [0.15,0.15] 域涌现
 * ⊂ 园艺整株带 [0.15,0.30] 主窗），冠幅 X ≈0.165 / Z ≈0.152 段（8 槽带
 * h 0.166-0.363 双卡合读 / w 0.122-0.280，w/h 0.594-0.924——**等径-偏窄
 * 主锚读向**：全槽 ⊂ 族带 [0.53,1.235] 带内不越界无需例外记档——slot-6
 * 密聚端 0.594 低沿 / slot-2 疏密上端 0.924 高沿；fanBaseRadius 0.28 密聚
 * 端主导物理结构涌现）；**密丛毯整丛剪影**（体量主体 = fan 细线 terete 叶
 * 密丛全带 + 近等高白花葶点阵竖线上探——葶顶与叶顶同段共构剪影上沿）→
 * 视心取 **0.10**（**整株包络中点口径**：slot-0 default 涌现 0.2244 中点
 * 0.1122——0.05 步进中点值近取 **0.10**〔iris 0.4458→中点 0.2229→0.20 /
 * hem 1.153→0.5766→0.60 / oph 0.2769→0.1385→0.15 / hosta 0.5872→0.2936→
 * 0.30 同档步进中点值近取法——族内最小视心第五点〕；vs oph 0.15 体量同带
 * 并列档的对位——葱兰锚点株涌现 −19% 的等径更矮端；**任务书/profile 预估
 * ≈0.15 域中值候选，实测步进中点值近取 0.10——按族内口径实测产出记档**
 * 〔oph「任务书预估 ≈0.1 域中值，实测 +50% 回报记档不回调」同型对位：预估
 * 是候选非约束，定档依据 = 实测涌现步进中点值近取法〕）；**材质树高锚
 * 0.225m 本地单源直读**（ZEP_WIND 十常数——profile slot-0 heightDomain
 * [0.15, 0.15] 域中值直读；涌现 0.2244 偏差 **−0.3% ⊂ 2% 带内不触发校准
 * 回调**〔hosta −0.5% 后谱系第二点带内——近等高带葶顶与叶顶共构包络 =
 * 域中值锚贴合记档；回调位 = ZEP_WIND position.y 行 + ZEPH_CANOPY_SHADE
 * 丛冠基行——3b 模块头既档，本文件零触碰 3b 交付〕）；stats 锚点实数 =
 * slot-0 High default 组合：管 6×24 = 144 / fan 叶卡 25×2 = 50 / 总苞卡
 * 6×2 = 12 / 白花卡 6×2 = 12（triangleCount **218**——meta 锁定账目同值）；
 * foliage 卡组 = fan 叶 25×2 = 50（总面 **50**）；Mid default 198（管 144
 * 不降 + fan 15 掩码 + 总苞 6 + **花卡 6 全量**——观花资产花身份 Mid 全量
 * 延续 + **结构性越 Mid 下界 400 measured-only**）∥ foliage 30；Low
 * default **176**（管 full 站点 144 + fan 叶壳 5×2×2 = 20 + 花面壳 6×2 =
 * 12——**褐红总苞不烘焙**〔蕾鞘归葶区近读〕）∥ foliage **20**（壳卡
 * only——Low 双卡互异草本第五例：管组人口差 + 花面壳）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 0.5（slot-0 冠幅 ≈0.165
 * 防交叠余量 ≈0.34m）/ viewCards 0.8（双卡横向总跨 = 0.5×1 + 0.17 ≈
 * 0.67m，0.8m 上取留边，「distance ≈ 实宽上取留边」口径——对照帧适配档，
 * 单丛基线恒 M3）/ SLOTS 0.5（展开槽冠幅最大 ≈0.280）/ viewSlots 2（4×2×
 * 0.5m 网格含冠幅实宽 ≈3×0.5+0.29 ≈ 1.79m——2m 留边全入画可辨）/ LEVELS
 * 0.5 / viewLevels 1.5（三丛跨 = 2×0.5+0.29 ≈ 1.29m——1.5m 上取留边）/
 * WIND_DEMO 0.5。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**朵级真比例判读
 * 位**——白花单生星状碟形卡（开幅 4.5cm 真比例近 1:1 直配方卡 0.054 +
 * billboard 余量，离生六瓣 cos6θ 场 + 近无管微环 + 披针片 pow 档 + 蕾外
 * 粉晕色层 + 橙药点环）@M3 3m 单朵 ≈ **30px 中距统计可辨**〔开幅端
 * @3m 的观花身份读向；远读经 crownBlossom 冠色行承载——白花点阵 × 亮绿
 * 丝丛混相 0x79c187 (121,193,135)〕；**1m 近帧 = 朵级细读位**（近帧协议
 * **1m**〔oph 同判地被更近变体——<1m 不拍（近剪面伪影协议执规）〕：开幅
 * 4-5cm @1m ≈ **90px 大花端细读可辨**〔vs oph 果级 15px 的花径回摆——
 * 观花身份近读主承载位〕：六瓣星状瓣形 + 近无管 + 外被粉晕 + 白瓣橙蕊
 * 花心对比 + **白短波吸收修（014.10R warm 层第二强制消费）活体验证位
 * ——day IBL 下花域 b−r 收敛读数**〔flowerWhite B−R = +3 微冷基色——修后
 * 暖端翻转预期，hosta 首例后的第二活体读数位〕）；**细线 terete 叶 SDF
 * 判读**——真比例细线近圆柱叶卡 0.17-0.26m @M3 ≈ 170-260px 长卡可辨档
 * （近等宽高原 + 圆润指数 dome 端头 + 亮绿第五绿——vs iris 剑形外弯 ∥
 * hem 强下弯拱垂 ∥ oph 扁平细线的姿差读向：近直立微弯拱偏强端）；**近等
 * 高白花葶点阵剪影判读**——近等高葶竖线 + 白花点阵 @M3 中距可辨（葶与
 * 叶丛近等高的身份位——vs hosta 高出比 1.5-2.5× 族内最极端端的近等对位）
 * ；**褐红总苞蕾点判读**——蕾鞘卡 0.020-0.028m @1m ≈ 40-56px 近帧可辨
 * 〔族内首个非绿苞片——褐红 × 纯白对比〕；远景 canopy 帧（表示过渡带外 +
 * distribution 探针佐证——012.3 教训：机位按包围球体量校验勿 cull；葱兰
 * 簇场 = fan 叶丛带〔簇位人口 = fanCount 5〕不含葶阵带——canopy 远读 =
 * 密丛毯圆丘 + 干柱线，白花层远读亚像素归并冠色混相〔nandina/hem 二段
 * 剪影同型结构性记档，形态比带覆写行见 broadleafCanopyProxy.test 行内
 * 注释〕）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_zephyranthes.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createZephyranthesCanopyDepthMaterial } from './zephyranthesMaterials';
import type { ZephyranthesMaterialPresetId } from './zephyranthesMaterials';
import { ZEPHYRANTHES_CARD_V_DOMAINS } from './zephyranthesGeometry';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface ZephyranthesStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = zephyranthes asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 卡三卡种分项（fan 细线 terete 近圆柱叶卡 / 褐红总苞蕾鞘卡〔裸葶零茎生叶
 *  卡——caulineLeafCount 0 谱位的账目面〕/ 白花单生星状碟形花卡——v 域分治：
 *  v ∈ [0.0,2.97] fan 叶域 / v ∈ [3.0,5.95] 葶系统卡域〔总苞单卡种〕/ v ∈
 *  [7.0,9.95] 花卡域〔花卡 u = 卡心横向锚 s_c signed——aLeafRand 同值双消费，
 *  014.10R 单朵卡心锚定第十资产〕；default = fan 叶 + 葶系统全链〔总苞 6 +
 *  花 6——**总面互异型**：default.卡面 = foliage.卡面 + 葶系统卡面〕/ foliage
 *  恒全 fan 叶卡 25〔葶系统全链路由关闭——分项恒 0 的结构性保证〕；Low 壳卡
 *  归账同口径〔default Low = per fan 交叉双竖壳卡 10 + 花面壳全量 6——褐红
 *  总苞不烘焙〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径） */
export interface ZephyranthesCardSplit {
  /** fan 细线 terete 近圆柱叶卡三角（组 1 fan 叶域分项——半常绿密丛 25 恒全〔两卡同，密丛中端〕） */
  fanLeafTriangles: number;
  /** 褐红总苞蕾鞘卡三角（组 1 [3.0,5.95] 域分项——佛焰苞状管状鞘 + 顶 2 裂
   *  〔族内首个非绿苞片色锚〕；foliage 恒 0；Low 恒 0〔蕾鞘绿件归葶区近读
   *  ——不烘焙〕） */
  involucrumCardTriangles: number;
  /** 白花单生星状碟形花卡三角（组 1 花卡域分项——1 卡 = 1 花位 solitary
   *  〔全花位恒开——开幅态零承诺无人口门，盛花单帧态〕；Low = 花面壳全量
   *  6 人口） */
  flowerTriangles: number;
  /** fan 叶卡数（= fanLeafTriangles / 2） */
  fanLeafCards: number;
  /** 总苞卡数（= involucrumCardTriangles / 2） */
  involucrumCards: number;
  /** 花卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= fan + 总苞 + 花分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= fanLeafCards + involucrumCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 葶管/三卡种分项——管拓扑跨槽恒等） */
export interface ZephyranthesSlotStats extends ZephyranthesCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 葶管/三卡种分项——档间可比的取证面） */
export interface ZephyranthesLevelStats extends ZephyranthesCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 葶管/三卡种分项——双卡人口对照的取证面） */
export interface ZephyranthesCardModeStats extends ZephyranthesCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__zephyranthes 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface ZephyranthesHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花白花葶点阵身份卡——观花资产 default 即身份卡
   *  〔散布链恒 default 即盛花——秋花轴 8-10 月盛花单帧态：亮绿丝状密丛毯 +
   *  近等高白花葶点阵 + 褐红总苞蕾点〕；'foliage' 纯叶亮绿丝丛毯〔几何随卡分源
   *  ——葶系统全链路由关闭，营养株/幼丛/非花期叶毯；**半常绿全年有效**〕） */
  mount(opts?: { x?: number; z?: number; preset?: ZephyranthesMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 0.5m（slot-0 冠幅 ≈0.17m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly ZephyranthesMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 0.5m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'zephyranthes-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 0.5m（展开槽冠幅最大 ≈0.280m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——观花地被散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: ZephyranthesMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 0.5m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createZephyranthesCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: ZephyranthesMaterialPresetId }): void;
  /** 摘除并释放本句柄自建的全部资源（单丛 + 双卡 + 风动演示 + 8 槽批量 + 档位三连
   *  ——source 资源含其 customDepthMaterial 随 disposeSource 释放、自建回退深度材质
   *  随自持数组释放；幂等） */
  unmount(): void;
  /** 冻结 uTime 时钟（deps.time 未注入 no-op）——锚点取证固定风相位（slots/cards 模式同生效） */
  freezeTime(): void;
  /** 解冻 uTime 时钟（deps.time 未注入 no-op） */
  unfreezeTime(): void;
  /** 转台：speed rad/s（缺省 0.3；0 或负 = 停）；自有 rAF 每帧转当前挂载的主组（单丛 / cards / slots / levels） */
  turntable(speed?: number): void;
  /** 固定机位取景：distance 米（缺省 3 = **M3 机位档消费**——0.2m 级密丛毯主体
   *  第四消费成员；slot-0 default 涌现 ~0.22m @3m ≈ 13×）/ azimuthDeg 方位（缺省 35）/
   *  elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.10；
   *  缺省 distance 0.8 / azimuth 35 / elevation 8——双卡横向总跨 = 0.5×1 + 0.17 ≈
   *  0.67m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  2 / azimuth 35 / elevation 16——4×2×0.5m 网格含冠幅实宽 ≈1.79m，2m 级
   *  距离 35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.10）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.10；缺省 distance 1.5 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×0.5 + 0.29 ≈ 1.29m，1.5m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.10）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 葶管 + 组 1 卡**三卡种分项**——v 域分治扫描：fan 叶
   *  / 总苞卡〔ZEPHYRANTHES_CARD_V_DOMAINS 冻结阈值单源消费〕/ 白花卡；顶层恒
   *  「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；管 = 葶管拓扑跨槽跨卡源恒等 144〔High/Mid/Low default 侧——
   *  6 管 × 24 三档不降 band 地板判定制〕，卡 = 三卡种分源人口〔default fan 25
   *  + 总苞 6 + 花 6 / foliage 全 fan 25——**总面互异型**双卡（default 218 vs
   *  foliage 50）〕；cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    fanLeafTriangles: number;
    involucrumCardTriangles: number;
    flowerTriangles: number;
    fanLeafCards: number;
    involucrumCards: number;
    flowerCards: number;
    /** 组 1 合计（= fan + 总苞 + 花分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= fanLeafCards + involucrumCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: ZephyranthesCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: ZephyranthesSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: ZephyranthesLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.165m 防交叠余量 ≈0.34m） */
const WIND_DEMO_SPACING = 0.5;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.280m（8 槽实测带 w 0.122-0.280 双卡
 *  合读——Step 3a 探针 2026-10-26 + 3c 复核 2026-10-26），0.5m 留 ≈0.22m 防交叠
 *  （细线小丛档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 0.5;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.280m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×0.5 + 0.29 ≈ 1.29m，35° 斜视横向
 *  投影 ≈1.06m「distance ≈ 实宽投影」口径上取 1.5m 留边 */
const LEVELS_VIEW_DISTANCE = 1.5;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.165（High 实测 X/Z 段——双卡
 *  同骨架共享 + fan 场跨卡恒等），0.5m 留 ≈0.34m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——细线小丛档随冠幅取距） */
const CARDS_DEFAULT_SPACING = 0.5;
/** viewCards 缺省距离（米）——双卡横向总跨 = 0.5×1 + 0.17 ≈ 0.67m，0.8m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 0.8;
/** viewSlots 缺省距离（米）——4×2×0.5m 网格含冠幅实宽 = 3×0.5+0.29 ≈ 1.79m，2m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 2;
/** 取景视心高（米）——**整株包络中点口径**（密丛毯整丛剪影——体量主体 = fan 细线
 *  terete 叶密丛全带 + 近等高白花葶点阵竖线上探〔葶 0.78-1.00×h 与拱折叶顶
 *  共构包络上沿〕：slot-0 default 涌现 0.2244 中点 0.1122——0.05 步进中点值近取
 *  **0.10**〔iris 0.4458→0.2229→0.20 / hem 1.153→0.5766→0.60 / oph 0.2769→
 *  0.1385→0.15 / hosta 0.5872→0.2936→0.30 同档步进中点值近取法——族内最小
 *  视心第五点〕；vs oph 0.15 体量同带并列档——葱兰锚点株涌现 −19% 的等径更矮端
 *  ；任务书/profile 预估 ≈0.15 域中值候选，实测步进中点值近取 0.10 记档，见
 *  模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.1;
/** view 缺省距离（米）——**M3 机位档消费**（herb 族第四消费成员·细线密丛毯档）：
 *  0.2m 主体 ×~7 ≈ 1.4m < M3 3m 现有档（任务书 Step 1 裁定 7：M3 消费不新开
 *  ——密丛毯观感 oph 同判；白花开幅 4-5cm @M3 ≈30px 中距统计可辨，朵级细读
 *  归 1m 近帧地被变体协议〔开幅 @1m ≈90px 大花端〕） */
const VIEW_DISTANCE = 3;

/** 组 1 三卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 白花单生卡 /
 *  v ∈ [3.0, 5.95] → 褐红总苞蕾鞘卡〔总苞单卡种——裸葶无茎生叶〕/ 其余 →
 *  fan 细线 terete 叶卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点
 *  判别即整卡判别；阈值单源 = ZEPHYRANTHES_CARD_V_DOMAINS（zephyranthesGeometry
 *  冻结导出——禁双写） */
const splitCards = (geometry: THREE.BufferGeometry): ZephyranthesCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { fanLeafTriangles: 0, involucrumCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, involucrumCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  const involucrumBase = ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vBase; // 3.0（fan 叶域上界读法：v < 3.0 ⇔ fan）
  const flowerBase = ZEPHYRANTHES_CARD_V_DOMAINS.flower.vBase; // 7.0
  let fan = 0;
  let involucrum = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= flowerBase) flower++;
    else if (v >= involucrumBase) involucrum++;
    else fan++;
  }
  return { fanLeafTriangles: fan, involucrumCardTriangles: involucrum, flowerTriangles: flower, fanLeafCards: fan / 2, involucrumCards: involucrum / 2, flowerCards: flower / 2, cardTriangles: fan + involucrum + flower, cardCount: (fan + involucrum + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createZephyranthesHandle(deps: ZephyranthesStageDeps): ZephyranthesHandle {
  let group: THREE.Group | null = null;
  let source: InstanceSource | null = null;
  /** mount() 单丛的回退深度材质（fake build 不带字段时自建；unmount dispose） */
  let mountDepths: THREE.MeshDepthMaterial[] = [];
  /** 双卡并排组与两份资源（mountCards 自建；unmount 逐一 dispose——2 份 source + 2 份深度材质） */
  let cardsGroup: THREE.Group | null = null;
  let cardsSources: InstanceSource[] = [];
  let cardsPresets: string[] = [];
  let cardsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前双卡排间距（viewCards 机位复算用；unmount 归位缺省） */
  let cardsSpacing = CARDS_DEFAULT_SPACING;
  /** 风动演示组与源（mountWindDemo 自建；unmount dispose 含 aSeed 桶几何与实例缓冲） */
  let windGroup: THREE.Group | null = null;
  let windSource: InstanceSource | null = null;
  let windCardDepth: THREE.MeshDepthMaterial | null = null;
  /** 8 槽批量组与逐槽资源（mountSlots 自建；unmount 逐一 dispose——8 份 source + 8 份深度材质） */
  let slotsGroup: THREE.Group | null = null;
  let slotsSources: InstanceSource[] = [];
  let slotsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 slots 网格间距（viewSlots/viewSlot 机位复算用；unmount 归位缺省） */
  let slotsSpacing = SLOTS_DEFAULT_SPACING;
  /** 档位三连组与逐档资源（mountLevels 自建；unmount 逐一 dispose——3 份 source + 3 份深度材质） */
  let levelsGroup: THREE.Group | null = null;
  let levelsSources: InstanceSource[] = [];
  let levelsDepths: THREE.MeshDepthMaterial[] = [];
  /** 当前 levels 排布间距（viewLevels/viewLevel 机位复算用；unmount 归位缺省） */
  let levelsSpacing = LEVELS_DEFAULT_SPACING;
  /** 构建函数（deps.build 注入位——测试 seam；缺省 zephyranthes asset build 行为不变） */
  const buildAsset = deps.build ?? build;
  let rafId = 0;
  let speed = 0;
  let lastT = 0;

  const stopTurntable = (): void => {
    if (rafId !== 0 && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
    rafId = 0;
    lastT = 0;
  };

  const spin = (t: number): void => {
    // 转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels 互斥至多其一；风动排不转——平排观察语义）
    const target = group ?? cardsGroup ?? slotsGroup ?? levelsGroup;
    if (speed <= 0 || !target) {
      rafId = 0;
      return;
    }
    if (lastT !== 0) target.rotation.y += speed * ((t - lastT) / 1000);
    lastT = t;
    rafId = requestAnimationFrame(spin);
  };

  /** InstanceSource 资源释放（build 契约 new 全部——本句柄自建，无共享误拆；
   *  含 source.customDepthMaterial——源带深度材质的释放归此处） */
  const disposeSource = (target: InstanceSource | null): void => {
    if (!target) return;
    target.geometry.dispose();
    const material = target.material;
    if (Array.isArray(material)) for (const m of material) m.dispose();
    else material.dispose();
    target.customDepthMaterial?.dispose();
  };

  /** 槽 i 网格落点（行主序 4×2：col=i%4 定 x 等距、row=floor(i/4) 定 z——前排 0 / 后排 +spacing） */
  const slotOffsetX = (slot: number): number => ((slot % SLOT_COLUMNS) - (SLOT_COLUMNS - 1) / 2) * slotsSpacing;
  const slotOffsetZ = (slot: number): number => Math.floor(slot / SLOT_COLUMNS) * slotsSpacing;
  /** 档位 i（LEVEL_ORDER 下标）X 向落点——high(0) −s / mid(1) 0 / low(2) +s 一字排开 */
  const levelOffsetX = (index: number): number => (index - (LEVEL_ORDER.length - 1) / 2) * levelsSpacing;

  /** 球坐标取景落位（view/viewCards/viewSlots/viewSlot/viewLevels/viewLevel 共用语义，与家族
   *  Stage 度→弧度换算同款）：绕 (tx, targetY, tz) 以方位/仰角定距放相机 */
  const placeCamera = (
    tx: number,
    tz: number,
    targetY: number,
    distance: number,
    azimuthDeg: number,
    elevationDeg: number,
  ): void => {
    const az = (azimuthDeg * Math.PI) / 180;
    const el = (elevationDeg * Math.PI) / 180;
    const cosEl = Math.cos(el);
    if (deps.camera) {
      deps.camera.position.set(
        tx + distance * cosEl * Math.cos(az),
        targetY + distance * Math.sin(el),
        tz + distance * cosEl * Math.sin(az),
      );
    }
    if (deps.controls) {
      deps.controls.target.set(tx, targetY, tz);
      deps.controls.update();
    }
  };

  /** 单丛 Mesh 装配（mount/mountCards 共用待遇）：castShadow + 卡影 SDF 裁切（同源单一
   *  真相，SOP §1.4「DEV 同源」）——源带深度材质直接消费（归 disposeSource 释放）；
   *  仅 fake build 注入不带字段时回退自建（depths 自持数组释放，level 随档） */
  const makeClumpMesh = (
    clump: InstanceSource,
    depths: THREE.MeshDepthMaterial[],
    level: ProceduralLevel = 'high',
  ): THREE.Mesh => {
    const mesh = new THREE.Mesh(clump.geometry, clump.material);
    mesh.castShadow = true; // 锚点取证含丛影（地面 receiveShadow 已开）
    const sourceDepth = clump.customDepthMaterial;
    if (sourceDepth) {
      mesh.customDepthMaterial = sourceDepth;
    } else {
      const depth = createZephyranthesCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花白花葶点阵身份卡（观花身份资产 default 即身份卡——散布链恒 default 即盛花，视觉定调基准）
      group = new THREE.Group();
      group.name = 'zephyranthes-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'zephyranthes-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 214 48 组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：葶系统全链路由关闭）；A default / B foliage
      // （双卡并排位——结构级变体同框对照：盛花白花葶点阵 ∥ 纯叶亮绿丝丛毯〔冠变
      // 管不变——两卡 fan 叶/骨架相同渲〕；**总面互异型**：default 218 ∥ foliage 50
      // 〔葶系统全链路由关闭的结构性差分——default.卡面 37 = foliage.卡面 25 + 葶系
      // 统卡面 12（总苞 6 + 花 6）的草本差分记档〕）
      const presets: ZephyranthesMaterialPresetId[] = opts.presets
        ? [...opts.presets]
        : ['default', 'foliage'];
      cardsPresets = presets;
      for (let i = 0; i < presets.length; i++) {
        const clump = buildAsset({ preset: presets[i]! });
        cardsSources.push(clump);
        const mesh = makeClumpMesh(clump, cardsDepths);
        mesh.position.x = (i - (presets.length - 1) / 2) * cardsSpacing; // A −0.5s / B +0.5s（居中双卡序——排中心 = 组位）
        cardsGroup.add(mesh);
      }
      deps.scene.add(cardsGroup);
    },
    mountWindDemo(count = 3) {
      this.unmount();
      windSource = buildAsset({ preset: 'default' }); // 一次锚点源（default 卡）——同槽丛，形态逐位相同（相位差只在 aSeed）
      const geometry = windSource.geometry;
      const total = Math.max(1, Math.floor(count));
      const mesh = new THREE.InstancedMesh(geometry, windSource.material, total);
      const seeds = new Float32Array(total);
      const matrix = new THREE.Matrix4();
      for (let i = 0; i < total; i++) {
        matrix.makeTranslation((i - (total - 1) / 2) * WIND_DEMO_SPACING, 0, 0); // 一排等距
        mesh.setMatrixAt(i, matrix);
        // 前 3 固定种子（验收口径）；超出黄金角序列续接（任意 count 互异）
        seeds[i] = i < WIND_DEMO_SEEDS.length ? WIND_DEMO_SEEDS[i]! : (0.13 + i * 0.6180339887) % 1;
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere(); // 覆盖全实例（几何球不含实例位移，不补则整排误剔除——丛体量排尤须）
      geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1)); // 逐实例风相位（InstancedAssetPool 同款绑定方式）
      mesh.castShadow = true;
      // 卡影 SDF 裁切（同源单一真相）：源带消费之（归 disposeSource），fake build 不带
      // 字段才回退自建（进 windCardDepth 自持释放）
      const windSourceDepth = windSource.customDepthMaterial;
      if (windSourceDepth) {
        mesh.customDepthMaterial = windSourceDepth;
      } else {
        windCardDepth = createZephyranthesCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'zephyranthes-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'zephyranthes-dev-slots';
      const preset = opts.preset ?? 'default';
      for (let slot = 0; slot < SLOT_COUNT; slot++) {
        // 槽形态路由全在 build 内（morphSeed → slot → profile）；本模块不感知槽内容
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), preset });
        slotsSources.push(clump);
        const mesh = makeClumpMesh(clump, slotsDepths); // 跨槽几何各异——独立 Mesh
        mesh.position.set(slotOffsetX(slot), 0, slotOffsetZ(slot));
        slotsGroup.add(mesh);
      }
      deps.scene.add(slotsGroup);
    },
    mountLevels(opts = {}) {
      const slot = opts.slot ?? 0;
      if (slot < 0 || slot >= SLOT_COUNT) {
        // 越界 no-op 不动既有挂载（同 viewSlot 语义——坏输入不拆好现场）
        console.warn(`[zephyranthesStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'zephyranthes-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；**Mid 非花卡
        // 奇偶位掩码 + 花卡 6 全量**——观花资产判例〔iris/hem/hosta「花卡不掩码」同构：
        // 白花层 = 观花身份 Mid 延续〕+ **管拓扑不降 × 三档**〔Mid 198 结构性越 Mid
        // 下界 400 measured-only 记档 + Low full 站点——band 地板判定制：隔站抽稀 128
        // < 族带下界 130 违约 + 最简拓扑剪影连续双否决，oph 同判第二例〕；**Low =
        // per fan 交叉双竖壳卡 + 花面壳全量 6 + 褐红总苞不烘焙**〔蕾鞘绿件归葶区近读
        // ——hem/hosta 大苞同判；白花层远读 = 花面壳全量承载〕——default Low 176 ∥
        // foliage 20 双卡互异草本第五例〔管组人口差 + 花面壳〕；seed 口径同 mountSlots
        const clump = buildAsset({ seed: morphSeedOf(meta.id, slot), level, preset });
        levelsSources.push(clump);
        const mesh = makeClumpMesh(clump, levelsDepths, level); // 档间几何各异——独立 Mesh；深度材质随档匹配
        mesh.position.set(levelOffsetX(index), 0, 0);
        levelsGroup.add(mesh);
      }
      deps.scene.add(levelsGroup);
    },
    unmount() {
      stopTurntable();
      speed = 0;
      if (group) deps.scene.remove(group);
      group = null;
      disposeSource(source);
      source = null;
      for (const depth of mountDepths) depth.dispose();
      mountDepths = [];
      if (cardsGroup) deps.scene.remove(cardsGroup);
      cardsGroup = null;
      for (const clump of cardsSources) disposeSource(clump); // 2 份 source（几何+双材质）逐一释放
      cardsSources = [];
      cardsPresets = [];
      for (const depth of cardsDepths) depth.dispose();
      cardsDepths = [];
      cardsSpacing = CARDS_DEFAULT_SPACING;
      if (windGroup) deps.scene.remove(windGroup);
      windGroup = null;
      disposeSource(windSource); // 含桶几何上的 aSeed 实例缓冲（随几何释放）
      windSource = null;
      if (windCardDepth) windCardDepth.dispose();
      windCardDepth = null;
      if (slotsGroup) deps.scene.remove(slotsGroup);
      slotsGroup = null;
      for (const clump of slotsSources) disposeSource(clump); // 8 份 source（几何+双材质）逐一释放
      slotsSources = [];
      for (const depth of slotsDepths) depth.dispose();
      slotsDepths = [];
      slotsSpacing = SLOTS_DEFAULT_SPACING;
      if (levelsGroup) deps.scene.remove(levelsGroup);
      levelsGroup = null;
      for (const clump of levelsSources) disposeSource(clump); // 3 份 source（几何+双材质）逐一释放
      levelsSources = [];
      for (const depth of levelsDepths) depth.dispose();
      levelsDepths = [];
      levelsSpacing = LEVELS_DEFAULT_SPACING;
    },
    freezeTime() {
      deps.time?.freeze();
    },
    unfreezeTime() {
      deps.time?.unfreeze();
    },
    turntable(fast = 0.3) {
      speed = fast;
      if (speed <= 0) {
        stopTurntable();
        return;
      }
      if (rafId === 0 && typeof requestAnimationFrame === 'function') rafId = requestAnimationFrame(spin);
    },
    view(opts = {}) {
      // 目标高 ≈ 整株包络中点视心档（slot-0 default 涌现 0.2244 中点 0.1122 → 0.05 步进近取 0.10，见模块头「丛高参考」；丛未挂时回退原点）
      placeCamera(group?.position.x ?? 0, group?.position.z ?? 0, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewCards(opts = {}) {
      // 目标 = 排中心：双卡 −0.5s/+0.5s 的几何中心即组位（未挂时按原点回退）
      const gx = cardsGroup?.position.x ?? 0;
      const gz = cardsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? CARDS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewSlots(opts = {}) {
      // 目标 = 网格中心：组位 + 后排偏移一半（4×2 网格 z 向重心在 spacing/2；未挂时按缺省间距落位）
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx, gz + slotsSpacing / 2, VIEW_TARGET_Y, opts.distance ?? SLOTS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewSlot(slot, opts = {}) {
      if (slot < 0 || slot >= SLOT_COUNT) {
        console.warn(`[zephyranthesStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      const gx = slotsGroup?.position.x ?? 0;
      const gz = slotsGroup?.position.z ?? 0;
      placeCamera(gx + slotOffsetX(slot), gz + slotOffsetZ(slot), VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    viewLevels(opts = {}) {
      // 目标 = 排中心：三丛 −s/0/+s 的几何中心即组位（未挂时按原点回退）
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx, gz, VIEW_TARGET_Y, opts.distance ?? LEVELS_VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 16);
    },
    viewLevel(level, opts = {}) {
      const index = LEVEL_ORDER.indexOf(level);
      if (index < 0) {
        console.warn(`[zephyranthesStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (ZephyranthesCardSplit & { tubeTriangles: number })[]): ZephyranthesCardSplit & { tube: number } => {
        let tube = 0;
        let fan = 0;
        let involucrum = 0;
        let flower = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          fan += item.fanLeafTriangles;
          involucrum += item.involucrumCardTriangles;
          flower += item.flowerTriangles;
        }
        return { tube, fanLeafTriangles: fan, involucrumCardTriangles: involucrum, flowerTriangles: flower, fanLeafCards: fan / 2, involucrumCards: involucrum / 2, flowerCards: flower / 2, cardTriangles: fan + involucrum + flower, cardCount: (fan + involucrum + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: ZephyranthesLevelStats[] = levelsSources.map((clump, index) => {
          const levelTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { level: LEVEL_ORDER[index]!, tubeTriangles: levelTube / 3, ...split };
        });
        // 顶层保持「总量」语义（三档合计）；不锁真实档位面数（LOD 数值归资产侧测试）
        const total = sumSplit(levels);
        return {
          mounted: levelsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          involucrumCardTriangles: total.involucrumCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          involucrumCards: total.involucrumCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.involucrumCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.involucrumCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: ZephyranthesSlotStats[] = slotsSources.map((clump, slot) => {
          const slotTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { slot, tubeTriangles: slotTube / 3, ...split };
        });
        // 顶层保持「总量」语义（8 丛合计）
        const total = sumSplit(slots);
        return {
          mounted: slotsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          involucrumCardTriangles: total.involucrumCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          involucrumCards: total.involucrumCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.involucrumCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.involucrumCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: ZephyranthesCardModeStats[] = cardsSources.map((clump, i) => {
          const cardTube = clump.geometry.groups[0]?.count ?? 0;
          const split = splitCards(clump.geometry);
          return { preset: cardsPresets[i] ?? String(i), tubeTriangles: cardTube / 3, ...split };
        });
        // 顶层保持「总量」语义（双卡合计）；preset 位 = 挂载序 A/B 的真实卡 id（default/foliage）
        const total = sumSplit(cardStats);
        return {
          mounted: cardsGroup !== null,
          tubeTriangles: total.tube,
          fanLeafTriangles: total.fanLeafTriangles,
          involucrumCardTriangles: total.involucrumCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          involucrumCards: total.involucrumCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.involucrumCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.involucrumCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { fanLeafTriangles: 0, involucrumCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, involucrumCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        fanLeafTriangles: split.fanLeafTriangles,
        involucrumCardTriangles: split.involucrumCardTriangles,
        flowerTriangles: split.flowerTriangles,
        fanLeafCards: split.fanLeafCards,
        involucrumCards: split.involucrumCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.fanLeafTriangles + split.involucrumCardTriangles + split.flowerTriangles,
        cardCount: split.fanLeafCards + split.involucrumCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
