/**
 * runtime/procedural/tree/ophiopogon/ophiopogonStage —— window.__ophiopogon
 * DEV 出图面（T015.3 Step 3c；hemerocallisStage 同构复制——**地被/草本族第三成员
 * + 沿阶草属首例〔天门冬科 Asparagaceae APG 口径〕+ 轻轨首例消费者 D46（族级基建
 * 就位后纯消费——HerbShapeProfile 转正定稿 23 字段零缺口消费 + 三谱位承重：低出型
 * 葶高域〔葶藏叶下 0.30-0.80×h，整株包络顶恒为叶丛顶〕+ 裸葶 caulineLeafCount 0
 * 谱位第二例 + 纯总状 branchCount 0 零值谱位第三例 + 微弯 fanArch 0.10-0.25 族内
 * 弯垂谱最小端 + 极窄线形叶 aspect 100-120 族内最细端 + 体量最小端〔族内三成员
 * 体量轴 0.39 ∥ 1.15 ∥ 0.28m 跨度 4×〕）+ **观果资产语言位（观花→观果反转首例
 * ——花不建模〔nandina「花不很 showy」同判跨族第二例〕）+ herb 族果卡线首例 +
 * 跨族果卡线第二例〔nandina 014.4 开线后首消费者〕（葶顶总状轴位钴蓝果点统计卡
 * 层——果 40 位 × 7.5mm 藏叶下低垂不高于叶面）+ 卡序 default 盛果 ∥ foliage 纯叶
 * （葶系统全链路由关闭型第三例；常绿双卡——foliage 卡全年有效 vs 萱草冬枯）的出图
 * 语义**：方法零新面（hemerocallis 同构复制），数值面换麦冬实数 + **herb family
 * 第三例 Stage（registry 第 41 消费者的 DEV 载体）+ M3 机位档消费不新开**（体量
 * 0.2m ×~7 ≈ 1.4m < M3 3m 现有草本档——密丛毯观感；iris M3 首定义的地被最小端
 * 消费，vs 萱草体量大一档落 M8 的谱系对位）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 = **fan
 * 细线叶卡**〔fanCount 8 × fanLeafCount 10 = 80 恒全——两卡同〕+ **葶系统全链**
 * 〔低出葶管 5 × 24 = 120 + 苞片卡 20 + **钴蓝果点统计卡 40**〔全果位恒挂——果序
 * 无人口门，盛果单帧态承诺〕〕；foliage = **葶系统全链路由关闭**〔fan 叶卡 80
 * 恒全——常绿叶丛持存结构，卡全年有效〕）、材质双卡尾参〔default 三卡域全配方 /
 * foliage fan 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh 挂**独立 Group 直挂渲染
 * scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿 T003.2 散布 root
 * 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转 group；view() 定距/方位/仰角
 * 取景（写主相机 + controls.target——球坐标口径与家族 Stage 同款 = docs/
 * procedural-assets/shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 / 侧方
 * 位 az110–125，缺省 **3m/35°/8° = M3 机位档消费**（0.2m 级密丛主体；slot-0
 * default 涌现 0.2769m @3m ≈ 10.8×）。**mountCards 双卡并排位**（Step 4 双卡验收
 * 载体——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字排开
 * （A x=−0.5s default 左〔盛果钴蓝密丛身份卡——果期 8-9 月主窗统计态：深绿细线
 * 叶密丛 + 低出葶阵 + 藏叶下钴蓝果点层〕→ B x=+0.5s foliage 右〔纯叶深绿毯——
 * 无葶系统常绿态〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同
 * 骨架（双卡 rng 消费恒等 **581** 六组合真流实测——fan 位/叶位/葶位/苞片位/果位
 * 候选生成全程不读 preset + 葶分配 rank 错位零 rng + 果位 posHash 零 rng 派生的
 * 结构性保证，ophiopogonShapeProfile 模块头设计①②③④）；**总面互异型双卡**：
 * default 卡面 140×2 = 280 + 管面 120 = **400** ∥ foliage 卡面 80×2 = **160**
 * （**葶系统全链路由关闭型第三例**——对账不变量 default.卡面 = foliage.卡面 +
 * 葶系统卡面 60×2〔苞片 20 + 果 40〕；**冠变管不变**的两卡差分位 = 管组（default
 * 120〔葶管 5〕∥ foliage 0——组空 count 0 D15 免组膨胀）+ 苞片/果卡（几何互异
 * 位）。viewCards 排中心机位（目标 = 组位，视心高同 VIEW_TARGET_Y）。mountWindDemo
 * (count) 风动验收载体——build() 一次锚点源（default 卡）→ InstancedMesh ×N 间距
 * 0.6m 一排，桶几何挂 aSeed InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动
 * ，D19.7）+ customDepthMaterial（build 产物自带 source.customDepthMaterial 同源
 * 消费 = SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createOphiopogonCanopyDepthMaterial，见边界段）+ castShadow；freezeTime/
 * unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。mountSlots 8 槽批量
 * 出图面（preset 可选缺省 default——散布背景主用例同相）4×2 行主序网格（间距缺省
 * 0.6m——展开槽冠幅最大 ≈0.3397m 防交叠余量 ≈0.26m〔proceduralProfile 实测带 w
 * 0.119–0.340 双卡合读〕）；mountLevels 档位强制出图面（preset 可选同缺省）——三档
 * 沿 X 一字排开（high 左 / mid 中 / low 右）；**Mid 非果卡奇偶位掩码 + 果卡 40
 * 全量**（观果资产判例——iris/hem「花卡不掩码」的果侧同构：蓝果点层 = 观果身份
 * Mid 延续）+ 管拓扑不降 × 三档（iris 同判 + Low 全站点——5 短管最简拓扑抽稀省面
 * 40 ≪ 剪影损失）；**Low 果面壳不烘焙**（亚像素判定制——7.5mm 果点 @Low 视距零
 * 承诺，观果远读身份归 crownBlossom 冠色行承载）；default Low = 管 120 + 叶壳
 * 32 = 152 与 foliage Low = 32 仍互异（管组人口差——葶管 only 的 Low 侧身份轴
 * ）；转台旋转目标 = 当前挂载的主组（单丛 / cards / slots / levels；风动排不转
 * ——平排观察语义不变）。deps.build 注入位 = 测试 seam（缺省 ophiopogon asset
 * build，产品路径不变）。边界：DEV 专用（组合根 bootstrap import.meta.env.DEV
 * 守卫挂 window.__ophiopogon〔T032 表驱动装配——speciesRegistry 行 stage 工厂
 * 派生〕，生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并
 * dispose source 资源（geometry/material〔scape+canopy 双件〕/customDepthMaterial
 * ）与自建回退深度材质 /InstancedMesh 实例缓冲（build 契约每次调用 new 全部资源
 * ，绝无缓存共享误拆——双卡两份 source 逐一释放；深度材质两路对账：源带的归
 * disposeSource、fake build 不带字段时回退自建的进自持数组释放）；rAF 成对取消、
 * unmount/dispose 幂等；time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-25，经 asset
 * 入口 build 全链〕**）：麦冬 slot-0 锚 ≈**0.2769m 高**（default = foliage 同值
 * ——低出型葶藏叶下，整株包络顶恒为叶丛顶〔葶 0.30-0.80×h 至多及叶半腰-近叶尖
 * 〕；叶顶 ≈1.12-1.22×株高的近直立微弯涌现〔stats.totalHeight 域涌现 0.2307 的
 * 叶尖上探〕；对 profile slot-0 heightDomain 域涌现 0.2307，园艺带 [0.15,0.30]
 * ⊂ 消费主窗），冠幅 X ≈0.213 / Z ≈0.200 段（8 槽带 h 0.2027–0.3195 双卡合读 /
 * w 0.1187–0.3397，w/h 0.585–1.180——等径回归主锚：slot-0 锚 0.77 ⊂ 族带
 * [0.53,1.235] 带内无需重锁）；**密丛毯整丛剪影**（体量主体 = fan 细线叶密丛
 * 0–0.28m 全带——葶/果层藏叶下不进剪影）→ 视心取 **0.15**（**丛簇中点口径**：
 * slot-0 default 涌现 0.2769 中点 0.1385——0.05 步进中点值近取 **0.15**〔iris
 * 0.2229→0.20 / hemerocallis 0.5766→0.60 同档步进取整法〕；vs iris 0.20 草本
 * 小丛档——麦冬体量最小端的对位；任务书预估 ≈0.1m 域中值，实测涌现 +50% > 2%
 * 偏差**回报记档不回调**〔hemerocallis「体量主体带」例外口径参照——涌现高=
 * 叶尖上探端非锚漂移〕）；**材质树高锚 0.225m 本地单源直读**（ophiopogonMaterials
 * 模块头 OPH_WIND 十常数——profile slot-0 heightDomain [0.15, 0.15] 域中值直读；
 * 涌现 0.2769 偏差 +23.1% > 2% 为**叶顶近直立上探包络**〔stats.totalHeight 域
 * 涌现 0.2307 × 叶尖 1.2 带上探——体量主体 fan 密丛带域〕，与 iris +14.3% /
 * hemerocallis +7.3% 同判谱系：锚维持域中值口径**回报记档归主代理裁定**（回调位
 * = OPH_WIND position.y 行 + OPH_LEAF_SHADE 丛冠基行——3b 模块头既档，本文件
 * 零触碰 3b 交付））；stats 锚点实数 = slot-0 High default 组合：管 5×24 = 120 /
 * fan 叶卡 80×2 = 160 / 苞片卡 20×2 = 40 / 果卡 40×2 = 80（triangleCount
 * **400**——meta 锁定账目同值）；foliage 卡组 = fan 叶 80×2 = 160（总面 **160**
 * ）；Mid default 300（管 120 + fan 40 掩码 + 苞片 10 掩码 + **果卡 40 全量**——
 * 观果资产果身份 Mid 延续）∥ foliage 80；Low default **152**（管 full 站点 120 +
 * 叶壳 16×2 = 32——**果面壳不烘焙**〔亚像素判定制〕）∥ foliage **32**（壳卡
 * only——Low 双卡互异草本第三例：管组人口差）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 0.6（slot-0 冠幅 ≈0.213 防交叠
 * 余量 ≈0.39m）/ viewCards 1（双卡横向总跨 = 0.6×1 + 0.213 ≈ 0.81m，「distance
 * ≈ 实宽上取留边」口径——对照帧适配档，单丛基线恒 M3）/ SLOTS 0.6（展开槽冠幅
 * 最大 ≈0.3397）/ viewSlots 2.5（4×2×0.6m 网格含冠幅实宽 ≈3×0.6+0.34 ≈ 2.14m
 * ——2.5m 留边全入画可辨）/ LEVELS 0.6 / viewLevels 1.8（三丛跨 = 2×0.6+0.34 ≈
 * 1.54m——1.8m 上取留边）/ WIND_DEMO 0.6。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**果级判读位**——钴蓝果
 * 点统计卡 7.5mm @M3 3m ≈ **7px 亚像素统计混相**（远读钴蓝点层身份经 crownBlossom
 * 冠色行 #2e5342 承载——观果资产远读身份位）；**1m 近帧 = 果级判读位**（近帧
 * 协议 **1m**〔<1m 不拍——iris 1.5m 协议的地被更近变体：体量最小端 + 果级
 * 7.5mm @1m ≈15px 可辨〕：果盘卡球形统计盘 + 盘心亮缘暗金属光泽色层 + 同果深浅
 * 双谱 @1m ≈15px 果级可辨——观果身份近读位）；**细线叶 SDF 判读**——真比例细线
 * 叶卡 0.19-0.32m @M3 ≈ 190-320px 长卡可辨档（细线近等宽高原 + apex acute 细尖
 * 端 + 深绿-墨绿主调——vs iris 剑形外弯 ∥ hemerocallis 强下弯拱垂的姿差读向：
 * 近直立微弯最小端）；**密丛毯剪影判读**——0.2m 等径密丛 @M3 低视角贴地毯相
 * （fan 8 × 10 叶 = 80 细线叶密丛——走茎成垫地被读向）；远景 canopy 帧（表示
 * 过渡带外 + distribution 探针佐证——012.3 教训：机位按包围球体量校验勿 cull；
 * 麦冬簇场 = fan 叶丛带〔cy 0.128-0.139 / 8 簇 fan 即结构〕不含葶/果层——canopy
 * 远读 = 密丛毯圆丘 + 干柱线，葶果层远读亚像素归并冠色混相〔nandina/hemerocallis
 * 二段剪影同型结构性记档，形态比带覆写行见 broadleafCanopyProxy.test 行内注释〕
 * ）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_ophiopogon.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createOphiopogonCanopyDepthMaterial } from './ophiopogonMaterials';
import type { OphiopogonMaterialPresetId } from './ophiopogonMaterials';
import { OPHIOPOGON_CARD_V_DOMAINS } from './ophiopogonGeometry';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface OphiopogonStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = ophiopogon asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 卡三卡种分项（fan 细线叶卡 / 苞片绿小苞卡〔裸葶零茎生叶卡〕/ 钴蓝果点
 *  统计卡——v 域分治：v ∈ [0.0,2.97] fan 叶域 / v ∈ [3.0,5.95] 苞片卡域 / v ∈
 *  [7.0,9.95] 果卡域〔全卡种 u = 卡内横向 0-1 空间坐标——观果统计卡零 s_c 锚〕；
 *  default = fan 叶 + 葶系统全链〔苞片 20 + 果 40——**总面互异型**：default.卡面
 *  = foliage.卡面 + 葶系统卡面〕/ foliage 恒全 fan 叶卡 80〔葶系统全链路由关闭
 *  ——分项恒 0 的结构性保证〕；Low 壳卡归账同口径〔default Low = per fan 交叉
 *  双竖壳卡 16 + 果面壳不烘焙〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1
 *  合计口径） */
export interface OphiopogonCardSplit {
  /** fan 细线叶卡三角（组 1 fan 叶域分项——常绿密丛 80 恒全〔两卡同〕） */
  fanLeafTriangles: number;
  /** 苞片卡三角（组 1 [3.0,5.95] 域分项——裸葶单卡种〔caulineLeafCount 0 零值谱位
   *  ⇒ 茎生叶分项不存在的账目面〕；foliage 恒 0） */
  bractCardTriangles: number;
  /** 果卡三角（组 1 果卡域分项——1 卡 = 1 果位钴蓝统计盘〔全果位恒挂——果序无
   *  人口门，盛果单帧态承诺〕；Low 恒 0〔亚像素判定制——果面壳不烘焙〕） */
  fruitTriangles: number;
  /** fan 叶卡数（= fanLeafTriangles / 2） */
  fanLeafCards: number;
  /** 苞片卡数（= bractCardTriangles / 2） */
  bractCards: number;
  /** 果卡数（= fruitTriangles / 2） */
  fruitCards: number;
  /** 组 1 合计三角（= fan + 苞片 + 果分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= fanLeafCards + bractCards + fruitCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 葶管/三卡种分项——管拓扑跨槽恒等） */
export interface OphiopogonSlotStats extends OphiopogonCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 葶管/三卡种分项——档间可比的取证面） */
export interface OphiopogonLevelStats extends OphiopogonCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 葶管/三卡种分项——双卡人口对照的取证面） */
export interface OphiopogonCardModeStats extends OphiopogonCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__ophiopogon 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface OphiopogonHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛果钴蓝密丛身份卡——观果资产 default 即身份卡〔散布
   *  链恒 default 即盛果——果期 8-9 月主窗统计态：深绿细线叶密丛 + 低出葶阵 + 藏叶
   *  下钴蓝果点层〕；'foliage' 纯叶深绿毯〔几何随卡分源——葶系统全链路由关闭，常绿
   *  卡全年有效〕） */
  mount(opts?: { x?: number; z?: number; preset?: OphiopogonMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 0.6m（slot-0 冠幅 ≈0.213m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly OphiopogonMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 0.6m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'ophiopogon-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 0.6m（展开槽冠幅最大 ≈0.3397m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——观果地被散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: OphiopogonMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 0.6m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createOphiopogonCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: OphiopogonMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 3 = **M3 机位档消费**——0.2m 级密丛主体；slot-0
   *  default 涌现 0.2769m @3m ≈ 10.8×）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.15；
   *  缺省 distance 1 / azimuth 35 / elevation 8——双卡横向总跨 = 0.6×1 + 0.213 ≈
   *  0.81m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  2.5 / azimuth 35 / elevation 16——4×2×0.6m 网格含冠幅实宽 ≈2.14m，2.5m 距离
   *  35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.15）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.15；缺省 distance 1.8 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×0.6 + 0.34 ≈ 1.54m，1.8m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.15）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 葶管 + 组 1 卡**三卡种分项**——v 域分治扫描：fan 叶
   *  / 苞片卡 / 果卡〔OPHIOPOGON_CARD_V_DOMAINS 冻结阈值单源消费〕；顶层恒
   *  「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 =
   *  三档合计；管 = 低出葶管拓扑跨槽跨卡源恒等 120〔High default 侧——5 管 × 24；
   *  三档不降〕，卡 = 三卡种分源人口〔default fan 80 + 苞片 20 + 果 40 / foliage
   *  全 fan 80——**总面互异型**双卡（default 400 vs foliage 160）〕；
   *  cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    fanLeafTriangles: number;
    bractCardTriangles: number;
    fruitTriangles: number;
    fanLeafCards: number;
    bractCards: number;
    fruitCards: number;
    /** 组 1 合计（= fan + 苞片 + 果分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= fanLeafCards + bractCards + fruitCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: OphiopogonCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: OphiopogonSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: OphiopogonLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.213m 防交叠余量 ≈0.39m） */
const WIND_DEMO_SPACING = 0.6;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.3397m（8 槽实测带 w 0.1187–0.3397 双卡
 *  合读——Step 3a 探针 2026-10-24 + 3c 复核 2026-10-25），0.6m 留 ≈0.26m 防交叠
 *  （地被最小端随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 0.6;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.3397m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×0.6 + 0.34 ≈ 1.54m，35° 斜视横向
 * 投影 ≈1.3m「distance ≈ 实宽投影」口径上取留边 */
const LEVELS_VIEW_DISTANCE = 1.8;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.213（High 实测 X/Z 段——双卡
 *  同骨架共享 + fan 场跨卡恒等），0.6m 留 ≈0.39m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——地被最小端随冠幅取距） */
const CARDS_DEFAULT_SPACING = 0.6;
/** viewCards 缺省距离（米）——双卡横向总跨 = 0.6×1 + 0.213 ≈ 0.81m，1m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 1;
/** viewSlots 缺省距离（米）——4×2×0.6m 网格含冠幅实宽 = 3×0.6+0.34 ≈ 2.14m，2.5m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 2.5;
/** 取景视心高（米）——**丛簇中点口径**（密丛毯整丛剪影——体量主体 = fan 细线叶密丛
 *  0–0.28m 全带，葶/果层藏叶下不进剪影：slot-0 default 涌现 0.2769 中点 0.1385
 *  ——0.05 步进中点值近取 **0.15**〔iris 0.2229→0.20 / hemerocallis 0.5766→0.60
 *  同档步进取整法〕；vs iris 0.20 草本小丛档——麦冬体量最小端对位；任务书预估
 *  ≈0.1m 域中值，实测 +50% > 2% 偏差回报记档，见模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.15;
/** view 缺省距离（米）——**M3 机位档消费**（herb 族第三例·体量最小端）：0.2m 级密丛
 *  主体 ×~7 ≈ 1.4m < M3 3m 现有草本档——密丛毯观感（任务书 Step 1 裁定 5：M3 消费
 *  不新开；iris M3 首定义的第三消费者，vs 萱草 M8 体量大一档的谱系对位） */
const VIEW_DISTANCE = 3;

/** 组 1 三卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 钴蓝果点统计卡 /
 *  v ∈ [3.0, 5.95] → 苞片卡〔裸葶单卡种〕/ 其余 → fan 细线叶卡——冻结 uv 契约②的
 *  消费面读数；卡 6 顶点同 v 域，首顶点判别即整卡判别；阈值单源 =
 *  OPHIOPOGON_CARD_V_DOMAINS（ophiopogonGeometry 冻结导出——禁双写） */
const splitCards = (geometry: THREE.BufferGeometry): OphiopogonCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { fanLeafTriangles: 0, bractCardTriangles: 0, fruitTriangles: 0, fanLeafCards: 0, bractCards: 0, fruitCards: 0, cardTriangles: 0, cardCount: 0 };
  const bractBase = OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vBase; // 3.0（fan 叶域上界读法：v < 3.0 ⇔ fan）
  const fruitBase = OPHIOPOGON_CARD_V_DOMAINS.fruit.vBase; // 7.0
  let fan = 0;
  let bract = 0;
  let fruit = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= fruitBase) fruit++;
    else if (v >= bractBase) bract++;
    else fan++;
  }
  return { fanLeafTriangles: fan, bractCardTriangles: bract, fruitTriangles: fruit, fanLeafCards: fan / 2, bractCards: bract / 2, fruitCards: fruit / 2, cardTriangles: fan + bract + fruit, cardCount: (fan + bract + fruit) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createOphiopogonHandle(deps: OphiopogonStageDeps): OphiopogonHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 ophiopogon asset build 行为不变） */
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
      const depth = createOphiopogonCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛果钴蓝密丛身份卡（观果身份资产 default 即身份卡——散布链恒 default 即盛果，视觉定调基准）
      group = new THREE.Group();
      group.name = 'ophiopogon-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'ophiopogon-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 581 六组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：葶系统全链路由关闭）；A default / B foliage
      // （双卡并排位——结构级变体同框对照：盛果钴蓝密丛 ∥ 纯叶深绿毯〔冠变管不变——
      // 两卡 fan 叶/骨架相同渲〕；**总面互异型**：default 400 ∥ foliage 160〔葶系统
      // 全链路由关闭的结构性差分——default.卡面 140 = foliage.卡面 80 + 葶系统卡面
      // 60（苞片 20 + 果 40）的草本差分记档〕）
      const presets: OphiopogonMaterialPresetId[] = opts.presets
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
        windCardDepth = createOphiopogonCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'ophiopogon-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'ophiopogon-dev-slots';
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
        console.warn(`[ophiopogonStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'ophiopogon-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；**Mid 非果卡
        // 奇偶位掩码 + 果卡 40 全量**——观果资产判例〔iris/hem「花卡不掩码」的果侧
        // 同构：蓝果点层 = 观果身份 Mid 延续〕+ 管拓扑不降 × 三档〔iris 同判 + Low
        // 全站点〕；**Low = per fan 交叉双竖壳卡 + 管全站点 + 果面壳不烘焙**〔亚像素
        // 判定制——观果远读身份归 crownBlossom 冠色行承载〕——default Low 152 ∥
        // foliage 32 双卡互异草本第三例〔管组人口差〕；seed 口径同 mountSlots）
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
      // 目标高 ≈ 丛簇中点视心档（slot-0 default 涌现 0.2769 中点 0.1385 → 0.05 步进中点值近取 0.15，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[ophiopogonStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[ophiopogonStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (OphiopogonCardSplit & { tubeTriangles: number })[]): OphiopogonCardSplit & { tube: number } => {
        let tube = 0;
        let fan = 0;
        let bract = 0;
        let fruit = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          fan += item.fanLeafTriangles;
          bract += item.bractCardTriangles;
          fruit += item.fruitTriangles;
        }
        return { tube, fanLeafTriangles: fan, bractCardTriangles: bract, fruitTriangles: fruit, fanLeafCards: fan / 2, bractCards: bract / 2, fruitCards: fruit / 2, cardTriangles: fan + bract + fruit, cardCount: (fan + bract + fruit) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: OphiopogonLevelStats[] = levelsSources.map((clump, index) => {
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
          bractCardTriangles: total.bractCardTriangles,
          fruitTriangles: total.fruitTriangles,
          fanLeafCards: total.fanLeafCards,
          bractCards: total.bractCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.fanLeafTriangles + total.bractCardTriangles + total.fruitTriangles,
          cardCount: total.fanLeafCards + total.bractCards + total.fruitCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: OphiopogonSlotStats[] = slotsSources.map((clump, slot) => {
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
          bractCardTriangles: total.bractCardTriangles,
          fruitTriangles: total.fruitTriangles,
          fanLeafCards: total.fanLeafCards,
          bractCards: total.bractCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.fanLeafTriangles + total.bractCardTriangles + total.fruitTriangles,
          cardCount: total.fanLeafCards + total.bractCards + total.fruitCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: OphiopogonCardModeStats[] = cardsSources.map((clump, i) => {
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
          bractCardTriangles: total.bractCardTriangles,
          fruitTriangles: total.fruitTriangles,
          fanLeafCards: total.fanLeafCards,
          bractCards: total.bractCards,
          fruitCards: total.fruitCards,
          cardTriangles: total.fanLeafTriangles + total.bractCardTriangles + total.fruitTriangles,
          cardCount: total.fanLeafCards + total.bractCards + total.fruitCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { fanLeafTriangles: 0, bractCardTriangles: 0, fruitTriangles: 0, fanLeafCards: 0, bractCards: 0, fruitCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        fanLeafTriangles: split.fanLeafTriangles,
        bractCardTriangles: split.bractCardTriangles,
        fruitTriangles: split.fruitTriangles,
        fanLeafCards: split.fanLeafCards,
        bractCards: split.bractCards,
        fruitCards: split.fruitCards,
        cardTriangles: split.fanLeafTriangles + split.bractCardTriangles + split.fruitTriangles,
        cardCount: split.fanLeafCards + split.bractCards + split.fruitCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
