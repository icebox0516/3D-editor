/**
 * runtime/procedural/tree/hosta/hostaStage —— window.__hosta
 * DEV 出图面（T015.4 Step 3c；ophiopogonStage 同构复制——**地被/草本族第四成员
 * + 玉簪属首例〔天门冬科 Asparagaceae APG 口径 / 百合科 Liliaceae FRPS/FOC
 * 口径分置记档消费无影响——萱草/麦冬分置先例；基原异名 Hemerocallis
 * plantaginea Lam. 1789 基原在萱草属的跨属史实记档〕+ 轻轨常轨第二例（D46
 * ——Baseline + herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后
 * 纯消费第二例（23 字段全锚点零缺口）+ 四谱位承重：宽卵心形叶形谱第四端
 * 〔aspect 1.2-2.0 族内首个近等长宽宽叶端 + 柄叶二段族内首例 + spiral
 * 叶序〕+ 高出型葶高域第二数据点〔0.85-1.00×h 葶顶恒为包络顶〕+ 茎生叶
 * 回归 caulineLeafCount 2〔vs hem/oph 双零裸葶〕+ 纯总状 branchCount 0
 * 零值谱位第二例 + 体量轴第四点〔0.40-0.80 含葶——落 iris 0.30-0.45 与
 * hem 0.90-1.80 之间〕）+ **白花夜开盛花语言位**（herb 族白花首例——白花
 * 身份轴沿栀子 014.10 终判跨族承接：014.10R 白短波吸收修 herb 首个强制
 * 消费 + bloomOpenCount 夜开开/蕾二态人口门 20/40 高比端〔vs hem 6/42〕）
 * + 卡序 default 夜开盛花 ∥ foliage 纯叶（葶系统全链路由关闭型第四例；
 * 落叶宿根 foliage 卡非全年有效注记）的出图语义**：方法零新面（先例同构
 * 复制），数值面换玉簪实数 + **herb family 第四例 Stage（registry 单源表
 * 第 42 行的 DEV 载体——表驱动装配零新增装配代码）+ M3 机位档消费不新开
 * **（0.6m 主体 ×~7 ≈ 4.2m 近 M3 3m 端——朵级 10-13cm @M3 ≈65-70px iris
 * 同判中距可辨；M3 草本档第三消费成员——vs 萱草体量大一档落 M8 的谱系
 * 对位，麦冬体量最小端同判 M3）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 =
 * **fan 宽卵心形柄叶二段卡**〔fanCount 4 × fanLeafCount 4 = 16 恒全——两卡
 * 同，族内最疏端少叶大丛〕+ **葶系统全链**〔高出葶管 5 × 50 = 250 + 茎生叶
 * 苞片状小卡 10 + 大型绿苞外苞卡 40 + **夜开开/蕾二态白花卡 40**〔人口门
 * 20 开/40 位高比端——posHash 排序零 rng〕〕；foliage = **葶系统全链路由
 * 关闭**〔fan 叶卡 16 恒全——生长季叶丛持存结构，营养株/幼丛/花后态；
 * **落叶宿根非全年有效**〕）、材质双卡尾参〔default 四域全配方 + '+warm'
 * 白短波吸收修 / foliage fan 叶域 only 键控兜底——叶色两卡同源〕）→ Mesh
 * 挂**独立 Group 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/
 * 大纲/撤销栈，沿 T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 =
 * 自有 rAF 每帧转 group；view() 定距/方位/仰角取景（写主相机 +
 * controls.target——球坐标口径与家族 Stage 同款 = docs/procedural-assets/
 * shadow-visual-sop.md §3：主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，
 * 缺省 **3m/35°/8° = M3 机位档消费**（0.6m 级宽叶丛主体；slot-0 default
 * 涌现 0.5872m @3m ≈ 5.1×）。**mountCards 双卡并排位**（Step 4 双卡验收载体
 * ——同 seed 同骨架对照：default ∥ foliage）：同槽同 seed 两卡沿 X 一字
 * 排开（A x=−0.5s default 左〔夜开盛花白花高出层身份卡——秋花窗 8-10 月
 * 族内最晚统计态：亮绿莱姆宽卵心形叶基座 + 高出葶阵 + 白花长管骤扩钟
 * 20 开 + 蕾〕→ B x=+0.5s foliage 右〔纯叶亮绿宽叶丛——无葶系统生长季
 * 态〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位恒真）：同 seed 同骨架
 * （双卡 rng 消费恒等 **449** 48 组合真流实测——fan 位/叶位/葶位/苞节位/
 * 花位候选生成全程不读 preset + 葶分配互素步进错位零 rng + 花位/外苞位
 * 1:1 posHash 零 rng 派生 + 夜开人口门卡内容路由零 rng + 柄叶配比
 * aLeafRand 派生零 rng 的结构性保证，hostaShapeProfile 模块头设计①②③④）
 * ；**总面互异型双卡**：default 卡面 106×2 = 212 + 管面 250 = **462** ∥
 * foliage 卡面 16×2 = **32**（**葶系统全链路由关闭型第四例**——对账不变量
 * default.卡面 = foliage.卡面 + 葶系统卡面 90×2〔茎生叶 10 + 外苞 40 +
 * 花 40〕；**冠变管不变**的两卡差分位 = 管组（default 250〔葶管 5——radial
 * 5 × segs 5 高葶近景圆度档〕∥ foliage 0——组空 count 0 D15 免组膨胀）+
 * 葶系统/花卡（几何互异位）。viewCards 排中心机位（目标 = 组位，视心高同
 * VIEW_TARGET_Y）。mountWindDemo(count) 风动验收载体——build() 一次锚点源
 * （default 卡）→ InstancedMesh ×N 间距 1.1m 一排，桶几何挂 aSeed
 * InstancedBufferAttribute（值各异 → 同槽丛不同相位摆动，D19.7）+
 * customDepthMaterial（build 产物自带 source.customDepthMaterial 同源消费
 * = SOP §1.4「DEV 同源」；fake build 注入不带字段时才回退自建
 * createHostaCanopyDepthMaterial，见边界段）+ castShadow；freezeTime/
 * unfreezeTime 转调注入的 time deps（锚点取证冻结风相位）。mountSlots 8 槽
 * 批量出图面（preset 可选缺省 default——散布背景主用例同相）4×2 行主序
 * 网格（间距缺省 1.1m——展开槽冠幅最大 ≈0.871m 防交叠余量 ≈0.23m〔proceduralProfile
 * 实测带 w 0.411-0.871 双卡合读〕）；mountLevels 档位强制出图面（preset
 * 可选同缺省）——三档沿 X 一字排开（high 左 / mid 中 / low 右）；**Mid
 * 非花卡奇偶位掩码 + 花卡 40 全量**（观花资产判例——iris/hem「花卡不掩码
 * »第三例：白花层 = 观花身份 Mid 延续）+ **管拓扑不降 × Mid**（iris/oph
 * 同判——5 管非主导且 Mid 396 贴 400 下界）；Mid default 396 **结构性越
 * Mid 下界 400**（少叶构型 measured-only 记档——Step 1 裁定 7 预授权）；
 * **Low 管降档 radial 4 × 隔站 2 + 花面壳全量 40 + 大苞绿件不烘焙**（绿件
 * 归葶区近读——hem 同判；白花层远读 = 花面壳全量承载；**vs oph Low 全
 * 站点的玉簪差分**：5 高葶 250 管面占 High 462 的 54% 主导——降管省 130
 * tri 成量级比）——default Low 216 与 foliage Low 16 互异（管组人口差
 * ——观花资产 Low 双卡几何互异草本第四例）；转台旋转目标 = 当前挂载的
 * 主组（单丛 / cards / slots / levels；风动排不转——平排观察语义不变）。
 * deps.build 注入位 = 测试 seam（缺省 hosta asset build，产品路径不变）。
 * 边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂
 * window.__hosta〔T032 表驱动装配——speciesRegistry 行 stage 工厂派生〕，
 * 生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的 group 并
 * dispose source 资源（geometry/material〔scape+canopy 双件〕/
 * customDepthMaterial）与自建回退深度材质 /InstancedMesh 实例缓冲（build
 * 契约每次调用 new 全部资源，绝无缓存共享误拆——双卡两份 source 逐一释放
 * ；深度材质两路对账：源带的归 disposeSource、fake build 不带字段时回退
 * 自建的进自持数组释放）；rAF 成对取消、unmount/dispose 幂等；time deps
 * 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3c Stage 探针实测快照〔2026-10-25，经
 * asset 入口 build 全链〕**）：玉簪 slot-0 锚 ≈**0.5872m 高**（default——
 * 高出型下葶顶即包络顶：葶 0.85-1.00×h 恒为最高构件 + 上部花位外斜平展；
 * foliage 0.3839〔葶系统关闭降高——拱垂丛高折减 ≈0.65×h 端〕；对 profile
 * slot-0 heightDomain [0.50,0.18] 域涌现 ⊂ 园艺整株带 [0.40,0.80] 中位段〕
 * ，冠幅 X ≈0.473 / Z ≈0.582 段（8 槽带 h 0.309-0.776 双卡合读 / w
 * 0.411-0.871，w/h 0.819-1.983——default 0.819-1.154 ⊂ 族带 [0.53,1.235]
 * 全槽不越界 + foliage 1.115-1.983 纯叶丛宽>高相越族带上界——recorded-band
 * 记档〔baseline note-wh-hosta-recorded-band——Step 1 裁定 5 预授权，hem
 * foliage 先例同型第二例〕）；**高出葶阵白花层整丛剪影**（体量轴双段：
 * fan 宽卵叶丛 0.31-0.49m 体量基座 + 高出葶阵 0.50-0.78m 白花层竖线花层
 * 上探——葶恒为最高构件）→ 视心取 **0.30**（**整株包络中点口径**：
 * slot-0 default 涌现 0.5872 中点 0.2936——0.05 步进中点值近取 **0.30**
 * 〔iris 0.2229→0.20 / hemerocallis 0.5766→0.60 / ophiopogon 0.2769→
 * 0.15 同档步进取整法〕；vs iris 0.20 草本小丛档 / hem 0.60 大丛高出档
 * ——玉簪宽叶中丛的对位；任务书 Step 1 裁定 7 预估 ≈0.35 域中值口径，
 * 实测涌现 0.5872 中点 0.2936 按 0.05 步进取整记档）；**材质树高锚 0.59m
 * 本地单源直读**（hostaMaterials 模块头 HOS_WIND 十常数——profile
 * slot-0 heightDomain [0.50, 0.18] 域中值直读；涌现 0.5872 偏差 **−0.5%
 * ⊂ 2% 带内不触发校准回调**〔iris +14.3% / hem +7.3% / oph +23.1% 谱系
 * 中唯一带内第四点——葶顶包络与域中值锚的贴合记档；回调位 = HOS_WIND
 * position.y 行 + HOS_LEAF_SHADE 丛冠基行——3b 模块头既档，本文件零触碰
 * 3b 交付〕）；stats 锚点实数 = slot-0 High default 组合：管 5×50 = 250 /
 * fan 叶卡 16×2 = 32 / 葶系统卡〔茎生叶 10 + 外苞 40〕50×2 = 100 / 夜开
 * 白花卡 40×2 = 80（triangleCount **462**——meta 锁定账目同值）；foliage
 * 卡组 = fan 叶 16×2 = 32（总面 **32**）；Mid default 396（管 250 不降 +
 * fan 8 掩码 + 茎生叶 5 掩码 + 苞 20 掩码 + **花卡 40 全量**——观花资产
 * 花身份 Mid 全量延续 + **结构性越 Mid 下界 400 measured-only**）∥
 * foliage 16；Low default **216**（管降档 radial 4 × 隔站 2 = 120 + fan
 * 叶壳 4×2×2 = 16 + 花面壳 40×2 = 80——**大苞绿件不烘焙**〔绿件归葶区
 * 近读〕）∥ foliage **16**（壳卡 only——Low 双卡互异草本第四例：管组
 * 人口差）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 0.9（slot-0 冠幅 ≈0.582
 * 防交叠余量 ≈0.32m）/ viewCards 1.5（双卡横向总跨 = 0.9×1 + 0.58 ≈
 * 1.48m，「distance ≈ 实宽上取留边」口径——对照帧适配档，单丛基线恒
 * M3）/ SLOTS 1.1（展开槽冠幅最大 ≈0.871）/ viewSlots 4.5（4×2×1.1m
 * 网格含冠幅实宽 ≈3×1.1+0.87 ≈ 4.17m——4.5m 留边全入画可辨）/ LEVELS
 * 1.1 / viewLevels 3.5（三丛跨 = 2×1.1+0.87 ≈ 3.07m——3.5m 上取留边）/
 * WIND_DEMO 1.1。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**朵级真比例判读
 * 位**——夜开白花长管骤扩钟卡（花被全长 10-13cm 真比例近 1:1 方卡 0.135，
 * 下半窄管 + 上半骤扩钟 6 裂合生 + 开/蕾二态）@M3 3m 单朵 ≈ 65-70px
 * 〔iris 10cm 同判中距可辨——管段/钟段二段 + 开/蕾二态 @M3 可辨；观花
 * 身份远读经 crownBlossom 冠色行承载——白花 × 亮绿宽叶丛混相 0xbdd28a
 * (189,210,138)〕；**1.5m 近帧 = 朵级细读位**（近帧协议 **1.5m**〔iris
 * 同判大花端——> near + 丛半径 0.44m；<1.5m 帧不拍（近剪面伪影协议）〕：
 * 管基细收 + 钟口骤扩 + 口缘 3 峰波 + 蕾淡绿白份额 @1.5m ≈ 130px 朵级
 * 细读可辨；**白短波吸收修（014.10R warm 层）活体验证位——day IBL 下
 * 花域 b−r 收敛读数**〔冷白缺陷修的像素证据位——gardenia 判例口径〕）；
 * **宽卵心形叶 SDF 判读**——真比例柄叶二段大卡 0.33-0.65m @M3 ≈ 110-215px
 * 大卡可辨档（柄窄条 + 宽卵心形叶片两段 + 心形基内凹 + 近渐尖 + 弧形拱
 * 曲脉 + 亮绿莱姆光泽主调——vs iris 剑形外弯 ∥ hem 强下弯拱垂 ∥ oph 细
 * 线近直立的姿差读向：拱曲外弯放射中强档）；**高出葶阵白花层剪影判读**
 * ——高出葶竖线 + 白花层 @M3 中距可辨（葶显著高于叶的身份位——高出比
 * 1.5-2.5× 族内最极端端）；远景 canopy 帧（表示过渡带外 + distribution
 * 探针佐证——012.3 教训：机位按包围球体量校验勿 cull；玉簪簇场 = fan
 * 叶丛带〔簇位人口 = fanCount 4〕不含葶阵带——canopy 远读 = 宽叶丛圆丘
 * + 干柱线，葶阵白花层远读亚像素归并冠色混相〔nandina/hem 二段剪影同型
 * 结构性记档，形态比带覆写行见 broadleafCanopyProxy.test 行内注释〕）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_hosta.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createHostaCanopyDepthMaterial } from './hostaMaterials';
import type { HostaMaterialPresetId } from './hostaMaterials';
import { HOSTA_CARD_V_DOMAINS } from './hostaGeometry';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface HostaStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = hosta asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 卡三卡种分项（fan 宽卵心形柄叶二段卡 / 葶系统卡〔茎生叶苞片状小卡
 *  + 大型绿苞外苞卡**共域统一分项**——3a 冻结接口② scapeCard 域单域 +
 *  3b 卵状披针 SDF 域级统一的账目面：两卡种同形异幅，v 域不可分即合并
 *  记账〕/ 夜开开/蕾二态白花卡——v 域分治：v ∈ [0.0,2.97] fan 叶域 /
 *  v ∈ [3.0,5.95] 葶系统卡域 / v ∈ [7.0,9.95] 花卡域〔花卡 u = 卡心横向
 *  锚 s_c signed——aLeafRand 同值双消费，014.10R 单朵卡心锚定第九资产〕；
 *  default = fan 叶 + 葶系统全链〔茎生叶 10 + 外苞 40 + 花 40——**总面
 *  互异型**：default.卡面 = foliage.卡面 + 葶系统卡面〕/ foliage 恒全
 *  fan 叶卡 16〔葶系统全链路由关闭——分项恒 0 的结构性保证〕；Low 壳卡
 *  归账同口径〔default Low = per fan 交叉双竖壳卡 + 花面壳全量 40——大苞
 *  绿件不烘焙〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径） */
export interface HostaCardSplit {
  /** fan 宽卵心形柄叶二段卡三角（组 1 fan 叶域分项——生长季叶丛 16 恒全〔两卡同，族内最疏端〕） */
  fanLeafTriangles: number;
  /** 葶系统卡三角（组 1 [3.0,5.95] 域分项——茎生叶苞片状小卡 + 外苞大型绿苞
   *  共域合并〔v 域不可分——3a/3b 共域统一裁定〕；foliage 恒 0；Low 恒 0
   *  〔大苞绿件不烘焙——绿件归葶区近读〕） */
  scapeCardTriangles: number;
  /** 白花卡三角（组 1 花卡域分项——1 卡 = 1 位夜开长管骤扩钟花〔开 20 全幅 +
   *  蕾 20 缩幅——posHash 人口门〕；Low = 花面壳全量 40 人口） */
  flowerTriangles: number;
  /** fan 叶卡数（= fanLeafTriangles / 2） */
  fanLeafCards: number;
  /** 葶系统卡数（= scapeCardTriangles / 2——茎生叶 + 外苞合并口径） */
  scapeCards: number;
  /** 花卡数（= flowerTriangles / 2） */
  flowerCards: number;
  /** 组 1 合计三角（= fan + 葶系统 + 花分项之和） */
  cardTriangles: number;
  /** 组 1 合计卡数（= fanLeafCards + scapeCards + flowerCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 葶管/三卡种分项——管拓扑跨槽恒等） */
export interface HostaSlotStats extends HostaCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 葶管/三卡种分项——档间可比的取证面） */
export interface HostaLevelStats extends HostaCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 葶管/三卡种分项——双卡人口对照的取证面） */
export interface HostaCardModeStats extends HostaCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__hosta 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface HostaHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 夜开盛花白花高出层身份卡——观花资产 default 即身份卡
   *  〔散布链恒 default 即盛花——秋花窗 8-10 月族内最晚统计态：亮绿莱姆宽卵心形叶
   *  基座 + 高出葶阵 + 白花长管骤扩钟 20 开 + 蕾〕；'foliage' 纯叶亮绿宽叶丛〔几何
   *  随卡分源——葶系统全链路由关闭，营养株/幼丛/花后态；落叶宿根非全年有效〕） */
  mount(opts?: { x?: number; z?: number; preset?: HostaMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 0.9m（slot-0 冠幅 ≈0.6m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly HostaMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 1.1m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体）
   *  ；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'hosta-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 0.9m（展开槽冠幅最大 ≈0.871m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——观花地被散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: HostaMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 0.9m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createHostaCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: HostaMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 3 = **M3 机位档消费**——0.6m 级宽叶丛主体；
   *  slot-0 default 涌现 ~0.6m @3m ≈ 5×）/ azimuthDeg 方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.30；
   *  缺省 distance 1.5 / azimuth 35 / elevation 8——双卡横向总跨 = 0.9×1 + 0.6 ≈
   *  1.5m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  3.5 / azimuth 35 / elevation 16——4×2×0.9m 网格含冠幅实宽 ≈3.57m，3.5m 级
   *  距离 35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.30）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.30；缺省 distance 3.5 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×1.1 + 0.87 ≈ 3.07m，3.5m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.30）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 葶管 + 组 1 卡**三卡种分项**——v 域分治扫描：fan 叶
   *  / 葶系统卡〔茎生叶+外苞共域合并〕/ 白花卡〔HOSTA_CARD_V_DOMAINS 冻结阈值
   *  单源消费〕；顶层恒「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛
   *  合计、levels 模式 = 三档合计；管 = 高出葶管拓扑跨槽跨卡源恒等 250〔High
   *  default 侧——5 管 × 50；Mid 不降 / Low 降档 120〕，卡 = 三卡种分源人口
   *  〔default fan 16 + 葶系统 50 + 花 40 / foliage 全 fan 16——**总面互异型**
   *  双卡（default 462 vs foliage 32）〕；cardTriangles/cardCount = 组 1 合计
   *  口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    fanLeafTriangles: number;
    scapeCardTriangles: number;
    flowerTriangles: number;
    fanLeafCards: number;
    scapeCards: number;
    flowerCards: number;
    /** 组 1 合计（= fan + 葶系统 + 花分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= fanLeafCards + scapeCards + flowerCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: HostaCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: HostaSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: HostaLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.582m 防交叠余量 ≈0.52m） */
const WIND_DEMO_SPACING = 1.1;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.871m（8 槽实测带 w 0.411-0.871 双卡
 *  合读——Step 3a 探针 2026-10-25 + 3c 复核 2026-10-25），1.1m 留 ≈0.23m 防交叠
 *  （宽叶中丛档随冠幅取距；网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 1.1;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.871m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×1.1 + 0.87 ≈ 3.07m，35° 斜视横向
 * 投影 ≈2.5m「distance ≈ 实宽投影」口径上取留边 */
const LEVELS_VIEW_DISTANCE = 3.5;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.582（High 实测 X/Z 段——双卡
 *  同骨架共享 + fan 场跨卡恒等），0.9m 留 ≈0.32m 防交叠（双卡同骨架不同人口/
 *  材质，对照判读清晰间隔——宽叶中丛档随冠幅取距） */
const CARDS_DEFAULT_SPACING = 0.9;
/** viewCards 缺省距离（米）——双卡横向总跨 = 0.9×1 + 0.58 ≈ 1.48m，1.5m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 1.5;
/** viewSlots 缺省距离（米）——4×2×1.1m 网格含冠幅实宽 = 3×1.1+0.87 ≈ 4.17m，4.5m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 4.5;
/** 取景视心高（米）——**整株包络中点口径**（高出葶阵白花层整丛剪影——体量轴双段：
 *  fan 宽卵叶丛 0.31-0.49m 体量基座 + 高出葶阵 0.50-0.78m 白花层竖线花层上探：
 *  slot-0 default 涌现 0.5872 中点 0.2936——0.05 步进中点值近取 **0.30**〔iris
 *  0.2229→0.20 / hemerocallis 0.5766→0.60 / ophiopogon 0.2769→0.15 同档步进
 *  取整法〕；vs iris 0.20 草本小丛档 / hem 0.60 大丛高出档——玉簪宽叶中丛对位，
 *  见模块头「丛高参考」） */
const VIEW_TARGET_Y = 0.3;
/** view 缺省距离（米）——**M3 机位档消费**（herb 族第三消费成员·宽叶中丛档）：
 *  0.6m 主体 ×~7 ≈ 4.2m 近 M3 3m 端（任务书 Step 1 裁定 7：M3 消费不新开——
 *  朵级 10-13cm @M3 ≈65-70px iris 同判中距可辨；iris M3 首定义的第三消费者，
 *  vs 萱草 M8 体量大一档的谱系对位） */
const VIEW_DISTANCE = 3;

/** 组 1 三卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 夜开白花卡 /
 *  v ∈ [3.0, 5.95] → 葶系统卡〔茎生叶+外苞共域合并〕/ 其余 → fan 宽卵心形
 *  柄叶二段卡——冻结 uv 契约②的消费面读数；卡 6 顶点同 v 域，首顶点判别即
 *  整卡判别；阈值单源 = HOSTA_CARD_V_DOMAINS（hostaGeometry 冻结导出——禁双写） */
const splitCards = (geometry: THREE.BufferGeometry): HostaCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { fanLeafTriangles: 0, scapeCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, scapeCards: 0, flowerCards: 0, cardTriangles: 0, cardCount: 0 };
  const scapeBase = HOSTA_CARD_V_DOMAINS.scapeCard.vBase; // 3.0（fan 叶域上界读法：v < 3.0 ⇔ fan）
  const flowerBase = HOSTA_CARD_V_DOMAINS.flower.vBase; // 7.0
  let fan = 0;
  let scape = 0;
  let flower = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= flowerBase) flower++;
    else if (v >= scapeBase) scape++;
    else fan++;
  }
  return { fanLeafTriangles: fan, scapeCardTriangles: scape, flowerTriangles: flower, fanLeafCards: fan / 2, scapeCards: scape / 2, flowerCards: flower / 2, cardTriangles: fan + scape + flower, cardCount: (fan + scape + flower) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createHostaHandle(deps: HostaStageDeps): HostaHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 hosta asset build 行为不变） */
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
      const depth = createHostaCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 夜开盛花白花高出层身份卡（观花身份资产 default 即身份卡——散布链恒 default 即盛花，视觉定调基准）
      group = new THREE.Group();
      group.name = 'hosta-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'hosta-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 449 48 组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：葶系统全链路由关闭）；A default / B foliage
      // （双卡并排位——结构级变体同框对照：夜开盛花白花高出层 ∥ 纯叶亮绿宽叶丛〔冠变
      // 管不变——两卡 fan 叶/骨架相同渲〕；**总面互异型**：default 462 ∥ foliage 32
      // 〔葶系统全链路由关闭的结构性差分——default.卡面 106 = foliage.卡面 16 + 葶系
      // 统卡面 90（茎生叶 10 + 外苞 40 + 花 40）的草本差分记档〕）
      const presets: HostaMaterialPresetId[] = opts.presets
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
        windCardDepth = createHostaCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'hosta-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'hosta-dev-slots';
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
        console.warn(`[hostaStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'hosta-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；**Mid 非花卡
        // 奇偶位掩码 + 花卡 40 全量**——观花资产判例〔iris/hem「花卡不掩码」第三例：
        // 白花层 = 观花身份 Mid 延续〕+ **管拓扑不降 × Mid**〔iris/oph 同判——5 管
        // 非主导且 Mid 396 贴 400 下界；Mid default 396 结构性越下界 measured-only 记档
        // 〕；**Low = per fan 交叉双竖壳卡 + 花面壳全量 40 + 管降档 radial 4 × 隔站 2
        // + 大苞绿件不烘焙**〔绿件归葶区近读——hem 同判；白花层远读 = 花面壳全量承载
        // 〕——default Low 216 ∥ foliage 16 双卡互异草本第四例〔管组人口差〕；
        // seed 口径同 mountSlots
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
      // 目标高 ≈ 整株包络中点视心档（slot-0 default 涌现 0.5872 中点 0.2936 → 0.05 步进近取 0.30，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[hostaStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[hostaStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (HostaCardSplit & { tubeTriangles: number })[]): HostaCardSplit & { tube: number } => {
        let tube = 0;
        let fan = 0;
        let scape = 0;
        let flower = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          fan += item.fanLeafTriangles;
          scape += item.scapeCardTriangles;
          flower += item.flowerTriangles;
        }
        return { tube, fanLeafTriangles: fan, scapeCardTriangles: scape, flowerTriangles: flower, fanLeafCards: fan / 2, scapeCards: scape / 2, flowerCards: flower / 2, cardTriangles: fan + scape + flower, cardCount: (fan + scape + flower) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: HostaLevelStats[] = levelsSources.map((clump, index) => {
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
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: HostaSlotStats[] = slotsSources.map((clump, slot) => {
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
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: HostaCardModeStats[] = cardsSources.map((clump, i) => {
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
          scapeCardTriangles: total.scapeCardTriangles,
          flowerTriangles: total.flowerTriangles,
          fanLeafCards: total.fanLeafCards,
          scapeCards: total.scapeCards,
          flowerCards: total.flowerCards,
          cardTriangles: total.fanLeafTriangles + total.scapeCardTriangles + total.flowerTriangles,
          cardCount: total.fanLeafCards + total.scapeCards + total.flowerCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { fanLeafTriangles: 0, scapeCardTriangles: 0, flowerTriangles: 0, fanLeafCards: 0, scapeCards: 0, flowerCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        fanLeafTriangles: split.fanLeafTriangles,
        scapeCardTriangles: split.scapeCardTriangles,
        flowerTriangles: split.flowerTriangles,
        fanLeafCards: split.fanLeafCards,
        scapeCards: split.scapeCards,
        flowerCards: split.flowerCards,
        cardTriangles: split.fanLeafTriangles + split.scapeCardTriangles + split.flowerTriangles,
        cardCount: split.fanLeafCards + split.scapeCards + split.flowerCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
