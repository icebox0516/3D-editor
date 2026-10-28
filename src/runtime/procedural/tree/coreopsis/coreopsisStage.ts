/**
 * runtime/procedural/tree/coreopsis/coreopsisStage —— window.__coreopsis
 * DEV 出图面（T015.8 Step 3c；miscanthusStage 同构复制——**地被/草本族第八成员
 * + 金鸡菊属首例〔剑叶金鸡菊 *Coreopsis lanceolata* L.，菊科 Asteraceae（=
 * Compositae 异名同科）——项目内新科第八位〕+ 轻轨常轨第六例（D46——Baseline +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第六例
 * （23 字段纯消费零结构改动）+ **头状花序形态语言族内首例**〔朵级真比例头状
 * 复合花卡——花型谱系第十七式候选「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心
 * 点阵 48 深色层 + 总苞环 8 齿背衬单卡三域——整数瓣场第四消费者〕+ **细葶
 * 多头高出株型**〔fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2×
 * S1 双问直证带〕+ 披针-匙形长柄叶 SDF 第八位〔aspect 6-10——族内叶形谱
 * 唯一空档填补〕+ **黄花色轴 herb 首例第八位**〔金黄舌片 flowerGold + 深金
 * 盘心 discBronze 双色——蕾-开 posHash 门 0.25〕+ 花建账跨族第十五例 +
 * 果不建模第二十四例 + 落叶宿根第八点（冬枯相 Constraints 记档）的出图
 * 语义**：方法零新面（先例同构复制），数值面换金鸡菊实数 + **herb family
 * 第八例 Stage（registry 单源表第 46 行的 DEV 载体——表驱动装配零新增装配
 * 代码）+ M3 机位档第六消费成员**（全典型带 [0.40,0.70] 中值 0.55 ×~7 ≈
 * 3.85m / slot-0 default 涌现 0.532 ×~7 ≈ 3.7m——**距 M3 差 0.7-0.85m 近
 * 一档**〔iris/hosta/hyl/zeph「邻标准档取档」同法——iris 2.7/hyl 3.5 邻
 * M3 先例带〕+ slot-0 锚 0.532 @3m ≈ 5.6× + **帧占位实测判定**：0.532 @M3
 * 3m 35° 斜视 8° 俯角 ≈ 17% 竖向占位 ⊂ 先例带〔hosta M3 21% 上沿 / hyl
 * M3 13% / zeph M3 ~7% / iris ~15%——7-21% 带内〕；**M8 不开判定记档**
 * （0.55-0.65 主体带 ×~7 ≈ 4-4.5m 距 M8 差 3.5m+ —— iris—misc 七先例
 * ×7 定档法距 M3 一档内不开自定档/远档；misc M8 = 1.5m 体量大一档序列
 * 的第二点，本例 0.55m 中端带回落 M3——**M3 消费成员第六例**：iris 后
 * hosta/hyl/zeph/coreopsis 五连）+ 近帧 **1m**〔花径 4-6cm @1m ≈ 90-130px
 * 大花端细读位（zeph 花径回摆同判——4.5cm @1.5m ≈ 92px 的更近端：头状
 * 双域卡三层细读〔舌轮 8 瓣 + 楔形宽差 + 端部缺刻 + 盘心点阵 48 + 总苞
 * 环 8 齿〕+ 蕾-开双态人口 + 盘心深于舌片双色读向 @1m ≈ 4.6-7.9px/头瓣
 * 端可辨；<1m 不拍〔<1m 近剪面伪影协议执规——zeph/hyl 同判〕〕）。
 *
 * 职责：slot-0 锚点丛的构建+挂载+转台+取景句柄工厂——build({ preset })（缺省
 * morphSeed 即锚点；**preset 双卡透传**——几何路由两卡源（default 卡内容 =
 * **fan 真比例披针-匙形长柄叶卡 30 + 茎生叶 20 + 头状复合花卡 10**〔盛花
 * 金黄花层身份卡——蕾 0.25 绿苞球 / 0.75 金黄舌轮 posHash 人口〕+ 葶管
 * 10×32 = 320 恒在〔default〕；foliage = **葶系统全链路由关闭 + fan 叶丛
 * 保留**〔纯叶开展中绿丛——**scapeClosesAtAlt = true 标准型**：花茎 =
 * 花器承体可关，管面恒 0 ≠ hyl 例外行茎管保留——金鸡菊 fan 基生叶丛即
 * 株型本体，葶花层 = 生殖高出层；**落叶宿根非全年有效**——冬枯相
 * Constraints 记档〕）、材质双卡尾参〔default 四域全配方 + '+fat'（014.10R
 * 花卡域 A2C 距离侵蚀补偿——朵级真比例第十一资产强制消费）+ 无 '+warm'
 * （014.10R 白短波吸收修不适用占位——高饱和黄端结构性免疫 iris/hem 先例
 * 沿承，活体判定归 3c/4：flowerGold b−r −228 / discBronze b−r −140 深负
 * 暖端读向锚）/ foliage fan 叶域 only 键控兜底〕）→ Mesh 挂**独立 Group
 * 直挂渲染 scene**（contentGroup 兄弟——天然不参与拾取/大纲/撤销栈，沿
 * T003.2 散布 root 的 D5 先例）；连续渲染模式下转台 = 自有 rAF 每帧转
 * group；view() 定距/方位/仰角取景（写主相机 + controls.target——球坐标
 * 口径与家族 Stage 同款 = docs/procedural-assets/shadow-visual-sop.md §3：
 * 主方位 az35 / 逆光 az215–275 / 侧方位 az110–125，缺省 **3m/35°/8° =
 * M3 机位档消费**（0.55m 级细葶多头高出主体；slot-0 default 涌现 0.532
 * @3m ≈ 5.6×——M3 消费成员第六例）。
 * **mountCards 双卡并排位**（Step 4 双卡验收载体——同 seed 同骨架对照：
 * default ∥ foliage）：同槽同 seed 两卡沿 X 一字排开（A x=−0.5s default
 * 左〔盛花金黄花层身份卡——夏花轴 5-7 月盛花单帧态：开展中绿 fan 叶丛 +
 * 10 细葶高出金黄花层〕→ B x=+0.5s foliage 右〔纯叶开展中绿丛——营养
 * 相；**落叶宿根非全年有效**〕——n=2 居中序 (i−(n−1)/2)·s，排中心 = 组位
 * 恒真）：同 seed 同骨架（双卡 rng 消费恒等 **397** 48 组合真流实测——
 * 骨架全程不读 preset + 葶位零 rng〔rank 错位 fan 绑定 + 两档 ladder〕+
 * 花卡位/头仰角/蕾-开门 posHash 零派生 + 葶系统候选足额生成后不进 buffer
 * 的结构性保证，coreopsisShapeProfile 模块头设计①②③④）；**总面互异型
 * 双卡**：default 卡面 60×2 = **120** + 管面 320 = **440** ∥ foliage 卡面
 * fan only **60** + 管面 **0**（标准型管随葶系统关——vs hyl 例外行管面
 * 恒 200 的分置记档）——对账不变量 default.卡面 60 = foliage.卡面（fan
 * 30）+ 葶系统卡面（茎生叶 20 + 花卡 10）；viewCards 排中心机位（目标 =
 * 组位，视心高同 VIEW_TARGET_Y）。
 * mountWindDemo(count) 风动验收载体——build() 一次锚点源（default 卡）
 * → InstancedMesh ×N 间距 0.6m 一排，桶几何挂 aSeed InstancedBuffer
 * Attribute（值各异 → 同槽丛不同相位摆动，D19.7）+ customDepthMaterial
 * （build 产物自带 source.customDepthMaterial 同源消费 = SOP §1.4「DEV
 * 同源」；fake build 注入不带字段时才回退自建 createCoreopsisCanopy
 * DepthMaterial，见边界段）+ castShadow；freezeTime/unfreezeTime 转调注入
 * 的 time deps（锚点取证冻结风相位）。mountSlots 8 槽批量出图面（preset
 * 可选缺省 default——散布背景主用例同相）4×2 行主序网格（间距缺省 0.8m
 * ——展开槽冠幅最大 ≈0.598m 防交叠余量 ≈0.2m〔proceduralProfile 实测带
 * w 0.215-0.598 双卡合读〕）；mountLevels 档位强制出图面（preset 可选同
 * 缺省）——三档沿 X 一字排开（high 左 / mid 中 / low 右）；**Mid fan 奇偶
 * 位掩码 ordinal%6<5 保 25/30 + 花卡全量**（观花资产花卡不掩码判例——
 * iris/hem/hosta/zeph/hyl/misc「花卡不掩码」同构第七例：金黄花层 = 观花
 * 身份 Mid 延续）+ 茎生叶全量 + **管拓扑 320→320→160**（Mid 430 ⊂
 * [400,600] 带内——降管无预算对价；**Low 管降档隔站 2 = 160 = band 上界
 * 地板驱动的降档必选**〔full 320 + 壳 40 = 360 越上界 300——misc 先例
 * 同型第二例；radial 4 = 族圆度下限已档 ⇒ 隔站为唯一降档杠杆〕）+ **Low
 * = fan 壳 5×2×2 = 20 + 金黄花面壳全量 20 + 管降档 160**（金黄花面壳 =
 * 真实头状花卡位姿全量零重派生——金黄花层远读承载观花资产判例）——
 * default Low 200 ∥ foliage Low 20 互异（花面壳差——观花资产 Low 双卡
 * 几何互异草本第八例）；转台旋转目标 = 当前挂载的主组（单丛 / cards /
 * slots / levels；风动排不转——平排观察语义不变）。
 * deps.build 注入位 = 测试 seam（缺省 coreopsis asset build，产品路径
 * 不变）。边界：DEV 专用（组合根 bootstrap import.meta.env.DEV 守卫挂
 * window.__coreopsis〔T032 表驱动装配——speciesRegistry 行 stage 工厂
 * 派生〕，生产零痕迹）；资源所有权归本句柄——unmount/dispose 摘自己的
 * group 并 dispose source 资源（geometry/material〔scape+canopy 双件〕/
 * customDepthMaterial）与自建回退深度材质 / InstancedMesh 实例缓冲
 * （build 契约每次调用 new 全部资源，绝无缓存共享误拆——双卡两份 source
 * 逐一释放；深度材质两路对账：源带的归 disposeSource、fake build 不带
 * 字段时回退自建的进自持数组释放）；rAF 成对取消、unmount/dispose 幂等；
 * time deps 未注入时 freeze/unfreeze 为 no-op。
 * 丛高参考（机位 target y 基准——**3a 探针实测带〔2026-10-28，经 asset
 * 入口 build 全链——asset 模块头账目〕+ 3c 复核**）：金鸡菊 slot-0 锚 ≈
 * **0.532m 高**（default High 葶顶即株顶整株涌现〔葶顶即包络顶 0.78-
 * 0.95×h + 头状花卡上抬〕；foliage 0.169-0.287 纯叶丛层带——**细葶多头
 * 高出株型双分置带**：叶丛层/整株 ≈ 0.31-0.54×h；对 profile slot-0
 * heightDomain [0.48, 0.62] 域涌现 ⊂ 工程收敛带），冠幅 X/Z ≈0.414m 段
 * （8 槽带 h 0.169-0.636 / w 0.215-0.598 双卡合读，default w/h 0.494-
 * 0.940 开展丛主锚——窄丛槽 1/6 微低族带下界 0.53 属疏密轴设计端记档；
 * foliage 1.108-2.510 纯叶丛宽>高相 recorded-band 例外记档〔misc/hem/
 * hosta 同型第四例〕；**高出比几何真值**：min 葶顶 / max 叶尖 = 1.46-
 * 2.92 全槽 ⊂ S1 双问「花层 ~2× 高出」直证带〔均值 ~1.98 贴齐〕）；
 * **细葶多头高出整丛剪影**（体量主体 = 基部 fan 开展叶丛 0.17-0.29m
 * 叶丛层 + 0.44-0.64m 葶花高出层〔葶顶金黄花冠盖层〕——两层连续竖读向
 * ⇒ 视心取 **0.25**（**整株包络中点口径**：slot-0 default 涌现 0.532
 * 中点 0.266——0.05 步进中点值近取 **0.25**〔iris 0.4458→0.20 / hem
 * 1.153→0.60 / oph 0.2769→0.15 / hosta 0.5872→0.30 / zeph 0.2244→0.10
 * / hyl 0.3715→0.20 / misc 1.573→0.80 同档步进中点值近取法〕；**任务书
 * 候选 ~0.30 未采纳——预估是候选非约束，实测步进中点值近取记档**〔zeph
 * 「任务书预估 ≈0.15 实测 0.10」/ hyl「候选 ≈0.25 实测 0.20」/ misc
 * 「候选 ≈0.55 实测 0.80」同型对位——按族内口径实测产出记档〕〕）；
 * **材质树高锚 0.55m 本地单源直读对账**（COR_WIND position.y 行 ×
 * 1.81818——profile slot-0 heightDomain [0.48, 0.14span] 域中值直读
 * 〔0.48 + 0.14/2 = 0.55——中端带锚〕；涌现 0.532 偏差 **−3.3% 越出 2%
 * 带记档上报——锚同步轮**〔域 span 0.14 中带 ⇒ 域中值与单槽涌现的带内
 * 下沿张力〔oph +23.1% / hyl −25.7% / misc +4.9% 域中值维持判例链后第
 * 四点〕；**不改代码不回调**——3b 模块头既档「3c 实测后偏差 >2% 归校准
 * 轮同步回调」的裁定权在主代理，本文件零触碰 3b 交付；回调位 = COR_WIND
 * position.y 行 + COR_CANOPY_SHADE 丛冠基行——记档归 Step 4 判读
 * 输入〕〕）；stats 锚点实数 = slot-0 High default 组合：fan 叶卡 30×2
 * = 60 / 茎生叶 20×2 = 40 / 头状花卡 10×2 = 20 / 葶管 10×32 = 320
 * （triangleCount **440**——meta 锁定账目同值）；foliage 卡组 = fan
 * 30×2 = **60** + 管 0；Mid default 430（fan 掩码 25×2 = 50 + 茎生叶
 * 40 + 花卡 20 全量 + 管 320 不降）∥ foliage 50；Low default **200**
 * （管降档 160 + fan 壳 5×2×2 = 20 + 金黄花面壳全量 20）∥ foliage
 * **20**（fan 壳 only——Low 双卡互异草本第八例：花面壳差）。
 * 排距/机位档（随冠幅取距——防交叠档）：CARDS 0.6（slot-0 冠幅 ≈0.414
 * 防交叠余量 ≈0.19m）/ viewCards 1.2（双卡横向总跨 = 0.6×1 + 0.41 ≈
 * 1.0m，1.2m 上取留边，「distance ≈ 实宽上取留边」口径——对照帧适配
 * 档，单丛基线恒 M3）/ SLOTS 0.8（展开槽冠幅最大 ≈0.598 防交叠余量
 * ≈0.2m）/ viewSlots 3.5（4×2×0.8m 网格含冠幅实宽 ≈3×0.8+0.60 ≈
 * 3.0m——3.5m 留边全入画可辨）/ LEVELS 0.8 / viewLevels 2.5（三丛跨 =
 * 2×0.8+0.60 ≈ 2.2m——2.5m 上取留边）/ WIND_DEMO 0.6。
 * 取证机位能力缺口评估（3c 记档，归 Step 4 判读输入）：**头状双域花卡
 * 判读位**——花径 4-6cm @M3 3m ≈ 76-114px 中卡可辨档（整头舌轮轮廓 +
 * 金黄/盘心双色远读——序级主读向；8 瓣瓣形 @M3 单瓣 ≈ 9-14px 弱可辨 /
 * 盘心点阵 48 点 @M3 单点 ≈ 1-2px 亚像素——纹理细读归近帧）；**1m 近帧
 * = 大花端细读位**（近帧协议 **1m**〔花径 4-6cm @1m ≈ 90-130px——zeph
 * 花径回摆同判（4.5cm @1.5m ≈ 92px）的更近端大花档：舌轮 8 瓣（单瓣
 * ≈ 11-16px 全形可辨）+ 楔形宽差 + 端部缺刻（≤9% Rb ≈ 8-12px 楔缺）+
 * 盘心点阵 48（单点 ≈ 1.5-2px 密度读向）+ 总苞环 8 齿 + 蕾-开双态人口
 * 〔0.25 绿苞球 / 0.75 金黄舌轮〕五层细读）；<1m 不拍〔<1m 近剪面伪影
 * 协议执规〕〕；**盘心深色层读向**（S2 双问「盘心深于舌片」——discBronze
 * 0xa8751c vs flowerGold 0xf5c211 的近帧盘-舌双色读向 + 盘心点阵深浅
 * 统计；@1m 盘径 ≈ 1.2-2.0cm ≈ 24-40px 可辨带）；**披针-匙形长柄叶 SDF
 * 判读**——真比例 fan 叶卡〔柄叶两段：柄 0.45-0.90 近等比〕@M3 ≈ 叶全
 * 长 0.16-0.30m ≈ 106-200px 中卡可辨 / 柄段分位 pf ≈ 0.31-0.47 可辨 /
 * 全缘 absence〔零缘载波〕+ 基部楔形 vs 顶端钝圆-渐尖两可域个体门（近
 * 帧 1m 端形差读向）；**细葶多头高出株型剪影判读**——fan 开展叶丛 +
 * 10 细葶高出金黄花层的两层剪影 @M3 可辨（高出比 ~2× 的身份位——vs
 * misc 禾草双层的 mm 级秆端对位：细葶 Ø1.8-3.1mm @M3 亚像素竖线读向
 * 承载）；**净黄花轴信号窗判读位**——**黄端双正窗 r−g ≥ 25 ∧ g−b ≥ 80
 * 双正**（族内第七种信号窗型〔黄端窗〕：黄 = R>G>B 阶梯双差——flowerGold
 * (245,194,17) r−g 51 / g−b 177 直配裕量；discBronze (168,117,28) r−g
 * 51 / g−b 89 同窗内深端；day 天空 B 主导物理排除〔bl−r > 20 且 bl ≥ g
 * ——B 通道主导与黄窗 G>B 阶梯互斥〕+ 绿叶 r−g 负值物理排除〔leaf (92,
 * 158,68) r−g −66——双正窗与绿轴互斥〕的双向护栏〕+ skyRef 空帧护栏
 * 沿族口径 + default−foliage 双帧差分净差主读数（花层仅 default 存在
 * ——差分天然消结构性人口），coverage-coreopsis.mjs 承载；**行带剖面**
 * （花层 ⊂ 上部行带集中——高出花层几何真值〔葶顶 0.78-0.95×h〕的行带
 * 验证：金黄花轴人口应集中于植株 bbox 上段行带，中下段行带零花轴〔fan
 * 叶丛层〕——细葶多头「叶丛为体、金黄为冠」读向；帧底状态栏文字污染带
 * 剔除同族先例〕；**逆光透射帧判读位**——舌片薄平中透 0.23（az215-275
 * 逆光位舌片暖金透观感——hyl 0.16 / zeph 0.26 之间的舌片薄组织带）∥
 * 叶域 0.26 ∥ 茎管 0.12（scape 材质独立注入第三例）；**014.10R 白短波
 * 吸收修活体判定位**——3b「不适用」预判交付（高饱和黄端结构性免疫
 * iris/hem 先例沿承）：coverage 黄窗 flowerGoldMean b−r 深负（期望
 * ≈ −228 量级——活体暖端确认位；若翻冷显著负值放大或 r−g 崩塌则校准
 * 轮改写，misc 时序）。
 * 远景 canopy 帧（表示过渡带外 + distribution 探针佐证——012.3 教训：
 * 机位按包围球体量校验勿 cull；金鸡菊簇场 = **细葶多头双层簇表**〔fan
 * 场 5 行 level 0 叶丛层 + 葶顶金黄花冠 10 行 level 1 高出冠层——
 * buildCoreopsisGeometry stats.clusters BroadleafClusterStatsRecord 同构，
 * 跨档/跨卡恒等〕含金黄花冠带〔葶顶即包络顶〕——canopy 远读 = 开展叶丛
 * 圆丘 + 高出金黄花冠层两段〔misc 双层簇表后第二例：10 行 level 1 花冠
 * 行数 > fan 行数的花冠主导端差分——形态比带覆写行判定见 broadleaf
 * CanopyProxy.test 行内注释〕）。
 */
import * as THREE from 'three';
import { build, meta } from '../../assets/asset_herb_coreopsis.asset';
import { morphSeedOf } from '../../../../domain/assets';
import type { ProceduralLevel } from '../../../../domain/assets';
import type { ProceduralBuild } from '../../types';
import { createCoreopsisCanopyDepthMaterial } from './coreopsisMaterials';
import type { CoreopsisMaterialPresetId } from './coreopsisMaterials';
import { COREOPSIS_CARD_V_DOMAINS } from './coreopsisMaterials';
import type { InstanceSource } from '../../../instancing/InstancedAssetPool';

/** 取景依赖：主相机 + 轨道控制目标（结构类型——bootstrap 注入 renderer 实件，测试可注桩） */
export interface CoreopsisStageDeps {
  /** 挂载目标（渲染 scene；scene 兄弟组不参与拾取——D5） */
  scene: THREE.Object3D;
  camera?: { position: THREE.Vector3 };
  controls?: { target: THREE.Vector3; update(): void };
  /** uTime 时钟控制（结构类型——bootstrap 注入 Renderer.uTime；锚点取证冻结风相位） */
  time?: { freeze(): void; unfreeze(): void };
  /** 构建函数注入位（缺省 = coreopsis asset build；测试注桩 fake build——preset/
   *  level 透传断言不依赖真实路由落地时序；产品路径 bootstrap 不传，行为不变） */
  build?: ProceduralBuild;
}

/** 组 1 三卡种分项（fan 真比例披针-匙形长柄叶卡 / 茎生叶卡〔无柄线形缩小版〕/
 *  头状复合花卡——v 域分治：v ∈ [0,3.0) fan 叶域 / v ∈ [7.0,9.95] 头状花卡域
 *  〔整头器官大卡位点阵语义零 s_c 锚——归一域器官卡 DAG〕；葶管域 [6.0,6.97]
 *  归组 0 管组非卡组；**葶系统卡域 [3.0,5.95] = 茎生叶卡实占域**（caulineLeaf
 *  Count 2 × 10 葶 = 20 卡 default 恒占——vs misc 同域空置死区的分置差分）；
 *  default = fan + 茎生叶 + 花卡全链〔**总面互异型**：default.卡面 60 =
 *  foliage.卡面（fan 30）+ 葶系统卡面（茎生叶 20 + 花卡 10）〕/ foliage
 *  恒全 fan 叶卡 30〔葶系统全链关闭——茎生叶/花卡分项恒 0 的结构性保证〕；
 *  Low 壳卡归账同口径〔default Low = fan 壳 10 + 金黄花面壳 10——真实头状
 *  花卡位姿全量〕；2 tri/卡守恒；cardTriangles/cardCount = 组 1 合计口径 */
export interface CoreopsisCardSplit {
  /** fan 真比例披针-匙形长柄叶卡三角（组 1 fan 域分项——5 fan × 6 叶 = 30 两卡
   *  同保留〔开展叶丛即株型本体的恒在项〕；Mid 掩码 ordinal%6<5 保 25；Low =
   *  fan 壳 5×2×2 = 20 tri 归账本域） */
  fanLeafTriangles: number;
  /** 茎生叶卡三角（组 1 葶系统卡域 [3.0,5.95] 分项——对生 1 对无柄线形缩小版
   *  × 10 葶 = 20 卡〔default〕；foliage 恒 0；Mid 全量 40 tri 不掩码；Low
   *  恒 0〔茎生叶随葶系统关〕） */
  caulineLeafTriangles: number;
  /** 头状复合花卡三角（组 1 花卡域 [7.0,9.95] 分项——1 卡 = 1 头/葶顶生单位
   *  〔1 头 × 10 葶 = 10——葶顶 t 1.0 确定性直挂零 rng；蕾-开 posHash 门为色层
   *  路由非几何二态〕；foliage 恒 0；Mid 全量 20 tri 不掩码〔观花资产花卡
   *  不掩码判例〕；Low = 金黄花面壳全量 20 tri〔真实位姿零重派生〕） */
  headTriangles: number;
  /** fan 叶卡数（= fanLeafTriangles / 2） */
  fanLeafCards: number;
  /** 茎生叶卡数（= caulineLeafTriangles / 2） */
  caulineLeafCards: number;
  /** 头状花卡数（= headTriangles / 2） */
  headCards: number;
  /** 组 1 合计三角（= fan 叶 + 茎生叶 + 花卡分项之和；组 1 内 v ∈ [6.0,7.0)
   *  管域零卡死区——合计 ⊂ 组 1 总量，死区非零即几何契约违约的读数信号） */
  cardTriangles: number;
  /** 组 1 合计卡数（= fanLeafCards + caulineLeafCards + headCards） */
  cardCount: number;
}

/** mountSlots 模式逐槽账目（slot 序号 + 该槽组 0 葶管/三卡种分项——管拓扑跨槽恒等） */
export interface CoreopsisSlotStats extends CoreopsisCardSplit {
  slot: number;
  tubeTriangles: number;
}

/** mountLevels 模式逐档账目（LOD 档位 + 该档组 0 葶管/三卡种分项——档间可比的取证面） */
export interface CoreopsisLevelStats extends CoreopsisCardSplit {
  level: ProceduralLevel;
  tubeTriangles: number;
}

/** mountCards 模式逐卡账目（卡位 + 该卡组 0 葶管/三卡种分项——双卡人口对照的取证面） */
export interface CoreopsisCardModeStats extends CoreopsisCardSplit {
  preset: string;
  tubeTriangles: number;
}

/** window.__coreopsis 句柄（类型在 runtime，bootstrap 经表驱动 Record 槽挂载） */
export interface CoreopsisHandle {
  /** 构建锚点丛并挂载（已挂则先摘再建——同位重建）；x/z 为落点（缺省原点）；preset =
   *  双卡卡位（缺省 'default' 盛花金黄花层身份卡——观花资产 default 即身份卡
   *  〔散布链恒 default 即盛花——夏花轴 5-7 月盛花单帧态：开展中绿 fan 叶丛 +
   *  10 细葶高出金黄花层（蕾 0.25 绿苞球 / 0.75 金黄舌轮 posHash 人口）〕；
   *  'foliage' 纯叶开展中绿丛〔几何随卡分源——葶系统全链关闭〔标准型：管面恒
   *  0〕；**落叶宿根非全年有效**——冬枯相 Constraints 记档〕） */
  mount(opts?: { x?: number; z?: number; preset?: CoreopsisMaterialPresetId }): void;
  /** 双卡并排挂载（Step 4 双卡验收载体）：同槽同 seed 双卡沿 X 一字排开（i−0.5×
   *  spacing——A 左 default / B 右 foliage）；spacing 缺省 0.6m（slot-0 冠幅 ≈0.414m
   *  防交叠）；presets 可选覆写卡序（缺省双卡序）；与 mount/mountWindDemo/
   *  mountSlots 互斥（先 unmount 再建）；每 Mesh castShadow +
   *  customDepthMaterial（与 mount 单丛同待遇） */
  mountCards(opts?: { spacing?: number; presets?: readonly CoreopsisMaterialPresetId[] }): void;
  /** 风动演示：build() 一次锚点源（default 卡）→ InstancedMesh ×N（缺省 3）间距 0.6m
   *  一排挂 scene 兄弟组；桶几何挂 aSeed 各异（≥2 棵同槽丛不同相位摆动的验收载体
   *  ——整丛缓摆 0.028/1.6Hz 中体量档 + 卡级快颤三档域路由〔fan 叶 6-10 rad/s ×
   *  ≤26mm 中端档 ∥ 茎生叶 5-8 × ≤5mm 贴葶微摆 ∥ 花头 8-13 × ≤9mm 细葶大花
   *  头摇曳档；葶管 aBend 恒 0〕）；已挂先摘再建 */
  mountWindDemo(count?: number): void;
  /** 8 槽批量挂载（批量出图面）：slot i ∈ 0..7 各 build({seed: morphSeedOf(id,i), preset})
   *  独立 Mesh（跨槽几何各异——InstancedMesh 不适用）挂一个 'coreopsis-dev-slots'
   *  组直挂 scene 兄弟层；4×2 行主序网格（slot 0–3 前排 z=0、slot 4–7 后排 z=+spacing
   *  ；x=(i%4−1.5)×spacing）；spacing 缺省 0.8m（展开槽冠幅最大 ≈0.598m 防交叠）；
   *  preset 缺省 'default'（散布背景主用例同相——观花地被散布恒 default）；
   *  与 mount/mountCards/mountWindDemo 互斥（先 unmount 再建） */
  mountSlots(opts?: { spacing?: number; preset?: CoreopsisMaterialPresetId }): void;
  /** 档位强制挂载（档间取证面）：指定槽（缺省 0；越界 warn + no-op）三档实例沿 X
   *  一字排开——high 左（−spacing）/ mid 中（0）/ low 右（+spacing），spacing 缺省 0.8m；
   *  每档 build({seed: morphSeedOf(id, slot), level, preset}) 独立 Mesh（castShadow）+
   *  逐档深度材质同源消费 source.customDepthMaterial（level 已档位匹配；fake build
   *  不带字段回退自建 createCoreopsisCanopyDepthMaterial(level)）；preset 缺省
   *  'default'；与 mount/mountCards/mountWindDemo/mountSlots 互斥（先 unmount 再建） */
  mountLevels(opts?: { slot?: number; spacing?: number; preset?: CoreopsisMaterialPresetId }): void;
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
  /** 固定机位取景：distance 米（缺省 3 = **M3 机位档消费**——0.55m 级细葶多头高出
   *  主体〔M3 消费成员第六例：iris/hosta/hyl/zeph 后第五连〕；slot-0 锚 0.532 @3m
   *  ≈ 5.6×；主体带中值 0.55 ×~7 ≈ 3.85m 最近标准档——M8 不开记档）/ azimuthDeg
   *  方位（缺省 35）/ elevationDeg 仰角（缺省 8，水平为 0） */
  view(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 双卡排中心机位：目标 = 组位（双卡 −0.5s/+0.5s 的几何中心即组位）视心高 ≈0.25；
   *  缺省 distance 1.2 / azimuth 35 / elevation 8——双卡横向总跨 = 0.6×1 + 0.41 ≈
   *  1.0m（「distance ≈ 实宽上取留边」族内定档法——对照帧适配档，单丛基线恒
   *  M3 同距比不复用） */
  viewCards(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 8 槽全景固定机位：目标 = 网格中心（组位 + (0, 0, spacing/2)）；缺省 distance
   *  3.5 / azimuth 35 / elevation 16——4×2×0.8m 网格含冠幅实宽 ≈3.0m，3.5m
   *  距离 35° 斜视 16° 俯角下 8 丛全入画可辨留边 */
  viewSlots(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单槽特写机位：球坐标绕该槽丛位（复用 view 公式，目标 = 该槽 x/z、视心高 ≈0.25）；
   *  缺省 distance 3 / azimuth 35 / elevation 8（同 view = M3 档）；slot 越界（<0
   *  或 >7）warn + no-op */
  viewSlot(slot: number, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 三丛全景固定机位：目标 = 排中心（组位，三丛 −s/0/+s 几何中心即组位）视心高
   *  ≈0.25；缺省 distance 2.5 / azimuth 35 / elevation 16——三丛一字排横向总跨 =
   *  2×0.8 + 0.60 ≈ 2.2m，2.5m 上取留边 */
  viewLevels(opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 单档特写机位（viewSlot 的档位版）：球坐标绕该档丛位（复用 view 公式，目标 = 该档
   *  x/z、视心高 ≈0.25）；缺省 distance 3 / azimuth 35 / elevation 8（M3 档）；
   *  level 非 high|mid|low 时 warn + no-op */
  viewLevel(level: ProceduralLevel, opts?: { distance?: number; azimuthDeg?: number; elevationDeg?: number }): void;
  /** 账目：挂载态 + 面数（组 0 葶管 + 组 1 卡**三卡种分项**——v 域分治扫描：fan 叶卡
   *  ∥ 茎生叶卡 ∥ 头状花卡〔COREOPSIS_CARD_V_DOMAINS 冻结阈值单源消费〕；顶层恒
   *  「总量」语义，cards 模式 = 双卡合计、slots 模式 = 8 丛合计、levels 模式 = 三档
   *  合计；管 = 葶管拓扑**default 三档 320→320→160**〔Mid 不降 + Low band 上界地板
   *  降档〕× **foliage 恒 0**〔scapeClosesAtAlt 标准型——管随葶系统关，vs hyl 例外
   *  行两卡恒 200 的分置〕，卡 = 三卡种分源人口〔default fan 30 + 茎生叶 20 + 花卡
   *  10 / foliage 全 fan 30——**总面互异型**双卡（default 440 vs foliage 60——标准
   *  型管面随葶系统关〕〕；cardTriangles/cardCount = 组 1 合计口径〔分项之和〕） */
  stats(): {
    mounted: boolean;
    tubeTriangles: number;
    fanLeafTriangles: number;
    caulineLeafTriangles: number;
    headTriangles: number;
    fanLeafCards: number;
    caulineLeafCards: number;
    headCards: number;
    /** 组 1 合计（= fan 叶 + 茎生叶 + 花卡分项之和） */
    cardTriangles: number;
    /** 组 1 合计卡数（= fanLeafCards + caulineLeafCards + headCards） */
    cardCount: number;
    /** mountCards 模式逐卡账目（2 项序 A/B；其余模式 = undefined） */
    cards?: CoreopsisCardModeStats[];
    /** mountSlots 模式逐槽账目（8 项；其余模式 = undefined） */
    slots?: CoreopsisSlotStats[];
    /** mountLevels 模式逐档账目（3 项序 high/mid/low；其余模式 = undefined——不锁真实
     *  档位面数，档间数值由 LOD 代理侧测试覆盖） */
    levels?: CoreopsisLevelStats[];
  };
  /** 终结：unmount + 停转台（幂等；window 槽摘除由组合根负责） */
  dispose(): void;
}

/** 风动演示 aSeed 值（前 3 实例固定各异；超出走黄金角序列续接，任意 count 互异） */
const WIND_DEMO_SEEDS = [0.13, 0.41, 0.87];
/** 风动演示实例间距（米）——同槽丛一排摆动差异的观察距离（slot-0 冠幅 ≈0.414m 防交叠余量 ≈0.19m） */
const WIND_DEMO_SPACING = 0.6;
/** 形态族槽位数（meta.shapeFamily.size = 8——常量镜像，避免仅取整数为 import 整个 meta 类型面） */
const SLOT_COUNT = 8;
/** slots 网格列数（4×2 行主序：slot 0–3 前排、slot 4–7 后排） */
const SLOT_COLUMNS = 4;
/** slots 缺省间距（米）——展开槽冠幅最大 ≈0.598m（8 槽实测带 w 0.215-0.598 双卡
 *  合读——Step 3a 探针 2026-10-28），0.8m 留 ≈0.2m 防交叠（体量中端随冠幅取距；
 *  网格机位与网格几何绑定） */
const SLOTS_DEFAULT_SPACING = 0.8;
/** LOD 三档排布与账目序（mountLevels：high 左 / mid 中 / low 右） */
const LEVEL_ORDER: ProceduralLevel[] = ['high', 'mid', 'low'];
/** levels 缺省间距（米）——沿用 SLOTS_DEFAULT_SPACING 防交叠依据（展开槽冠幅最大 ≈0.598m） */
const LEVELS_DEFAULT_SPACING = SLOTS_DEFAULT_SPACING;
/** viewLevels 缺省距离（米）——三丛横向总跨 = 2×0.8 + 0.60 ≈ 2.2m，35° 斜视横向
 *  投影 ≈1.8m「distance ≈ 实宽投影」口径上取 2.5m 留边 */
const LEVELS_VIEW_DISTANCE = 2.5;
/** 双卡排缺省间距（米）——双卡并排对照：slot-0 冠幅 ≈0.414（High 实测 w/h 0.778
 *  × h 0.532——双卡同骨架共享 + fan/葶场跨卡恒等），0.6m 留 ≈0.19m 防交叠
 *  （双卡同骨架不同人口/材质，对照判读清晰间隔——体量中端随冠幅取距） */
const CARDS_DEFAULT_SPACING = 0.6;
/** viewCards 缺省距离（米）——双卡横向总跨 = 0.6×1 + 0.41 ≈ 1.0m，1.2m 上取留边（对照
 *  帧适配档「distance ≈ 实宽」族内定档法——单丛基线恒 M3 不复用） */
const CARDS_VIEW_DISTANCE = 1.2;
/** viewSlots 缺省距离（米）——4×2×0.8m 网格含冠幅实宽 = 3×0.8+0.60 ≈ 3.0m，3.5m
 *  留边全入画可辨（随冠幅取距档） */
const SLOTS_VIEW_DISTANCE = 3.5;
/** 取景视心高（米）——**整株包络中点口径**（细葶多头高出整丛剪影——体量主体 =
 *  基部 fan 开展叶丛 0.17-0.29m 叶丛层 + 0.44-0.64m 葶花高出层〔葶顶金黄
 *  花冠盖层〕——葶顶即包络顶的两层连续竖读向）：slot-0 default 涌现 0.532
 *  中点 0.266——0.05 步进中点值近取 **0.25**（iris 0.4458→0.20 / hem
 *  1.153→0.60 / oph 0.2769→0.15 / hosta 0.5872→0.30 / zeph 0.2244→0.10 /
 *  hyl 0.3715→0.20 / misc 1.573→0.80 同档步进中点值近取法）；任务书候选
 *  ≈0.30 未采纳，实测步进中点值近取 0.25 记档，见模块头「丛高参考」 */
const VIEW_TARGET_Y = 0.25;
/** view 缺省距离（米）——**M3 机位档消费**（herb 族体量中端带·M3 消费成员
 *  第六例）：主体带读向定档（任务书 Step 1 裁定 7 候选 0.55-0.65m ×~7 ≈
 *  4-4.5m 的最近标准档 3c 实测收口）：全典型带 [0.40,0.70] 中值 0.55 ×~7
 *  ≈ 3.85m / slot-0 锚 0.532 ×~7 ≈ 3.7m ⇒ **最近标准档 = M3**〔iris/hyl
 *  「邻标准档取档」同法——hyl 3.5m 邻 M3 差 0.5m 取 M3 不开自定档先例；
 *  本例 3.7-3.85m 距 M3 差 0.7-0.85m（M3 一档内——iris 2.7/hyl 3.5/
 *  hosta ~4.1/zeph ~1.6 消费带内）〕+ slot-0 锚 0.532 @3m ≈ 5.6× + 帧占位
 *  ≈17% ⊂ 先例带（hosta M3 21% 上沿 / hyl M3 13%——7-21% 带内）；**M8 不开
 *  记档**（4-4.5m 距 M8 差 3.5m+——×7 定档法距 M3 一档内不开远档；misc
 *  M8 = 1.5m 体量大一档序列第二点，本例 0.55m 中端带回落 M3）；**近帧协议
 *  1m**（花径 4-6cm @1m ≈ 90-130px 大花端细读——zeph 花径回摆同判；<1m
 *  不拍〔<1m 近剪面伪影协议执规〕） */
const VIEW_DISTANCE = 3;

/** 组 1 三卡种分项（v 域分治扫描：三角形首顶点 v ∈ [7.0, 9.95] → 头状复合花卡 /
 *  v ∈ [3.0, 6.0) → 茎生叶卡〔葶系统卡域实占——caulineLeafCount 2 × 10 葶〕/
 *  v ∈ [0, 3.0) → fan 叶卡〔v ∈ [6.0, 7.0) 葶管域归组 0——组 1 内出现即
 *  几何契约违约，不归账任一卡种（合计 < 组 1 总量即违约读数信号）〕；卡 6
 *  顶点同 v 域，首顶点判别即整卡判别；阈值单源 = COREOPSIS_CARD_V_DOMAINS
 *  （coreopsisMaterials re-export 自 coreopsisGeometry 冻结导出——禁双写） */
const splitCards = (geometry: THREE.BufferGeometry): CoreopsisCardSplit => {
  const group = geometry.groups[1];
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute | undefined;
  if (!group || !uv) return { fanLeafTriangles: 0, caulineLeafTriangles: 0, headTriangles: 0, fanLeafCards: 0, caulineLeafCards: 0, headCards: 0, cardTriangles: 0, cardCount: 0 };
  const headBase = COREOPSIS_CARD_V_DOMAINS.head.vBase; // 7.0
  const scapeCardBase = COREOPSIS_CARD_V_DOMAINS.scapeCard.vBase; // 3.0（fan 域上界读法）
  const tubeBase = COREOPSIS_CARD_V_DOMAINS.tube.vBase; // 6.0（葶系统卡域上界——茎生叶卡域 [3.0, 6.0)）
  let fan = 0;
  let cauline = 0;
  let head = 0;
  for (let i = group.start; i < group.start + group.count; i += 3) {
    const v = uv.getY(i);
    if (v >= headBase) head++;
    else if (v >= scapeCardBase && v < tubeBase) cauline++;
    else if (v < scapeCardBase) fan++;
    // else：v ∈ [6.0, 7.0) 葶管域零卡死区（组 0 位）——非零由合计 < 组 1 总量暴露
  }
  return { fanLeafTriangles: fan, caulineLeafTriangles: cauline, headTriangles: head, fanLeafCards: fan / 2, caulineLeafCards: cauline / 2, headCards: head / 2, cardTriangles: fan + cauline + head, cardCount: (fan + cauline + head) / 2 };
};

/** 句柄工厂：资源全封闭于闭包，句柄间零共享 */
export function createCoreopsisHandle(deps: CoreopsisStageDeps): CoreopsisHandle {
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
  /** 构建函数（deps.build 注入位——测试 seam；缺省 coreopsis asset build 行为不变） */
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
      const depth = createCoreopsisCanopyDepthMaterial(level);
      depths.push(depth);
      mesh.customDepthMaterial = depth;
    }
    return mesh;
  };

  return {
    mount(opts = {}) {
      this.unmount();
      source = buildAsset({ preset: opts.preset ?? 'default' }); // 缺省 = slot-0 锚点 morphSeed + default 盛花金黄花层身份卡（观花身份资产 default 即身份卡——散布链恒 default 即盛花，视觉定调基准）
      group = new THREE.Group();
      group.name = 'coreopsis-dev-stage';
      group.position.set(opts.x ?? 0, 0, opts.z ?? 0);
      group.add(makeClumpMesh(source, mountDepths));
      deps.scene.add(group);
    },
    mountCards(opts = {}) {
      this.unmount();
      cardsSpacing = opts.spacing ?? CARDS_DEFAULT_SPACING;
      cardsGroup = new THREE.Group();
      cardsGroup.name = 'coreopsis-dev-cards';
      // 双卡同 seed 同骨架（卡间骨架一致性判读前提——双卡 rng 恒等 397 48 组合真流实测）：
      // 只差卡人口与材质（foliage 几何分源：葶系统全链关闭 + fan 叶丛保留）；A default /
      // B foliage（双卡并排位——结构级变体同框对照：盛花金黄花层 ∥ 纯叶开展中绿丛
      // 〔**冠变管也变的标准型**：管/花层整体关闭——管面 default 320 ∥ foliage 0 的
      // 分置记档；**总面互异型**：default 440 ∥ foliage 60〔葶系统关闭的结构性差分
      // ——default.卡面 60 = foliage.卡面（fan 30）+ 葶系统卡面（茎生叶 20 + 花卡 10）
      // 的草本差分记档〕）
      const presets: CoreopsisMaterialPresetId[] = opts.presets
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
        windCardDepth = createCoreopsisCanopyDepthMaterial();
        mesh.customDepthMaterial = windCardDepth;
      }
      windGroup = new THREE.Group();
      windGroup.name = 'coreopsis-dev-wind';
      windGroup.add(mesh);
      deps.scene.add(windGroup);
    },
    mountSlots(opts = {}) {
      this.unmount();
      slotsSpacing = opts.spacing ?? SLOTS_DEFAULT_SPACING;
      slotsGroup = new THREE.Group();
      slotsGroup.name = 'coreopsis-dev-slots';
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
        console.warn(`[coreopsisStage] mountLevels: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
        return;
      }
      this.unmount();
      levelsSpacing = opts.spacing ?? LEVELS_DEFAULT_SPACING;
      levelsGroup = new THREE.Group();
      levelsGroup.name = 'coreopsis-dev-levels';
      const preset = opts.preset ?? 'default';
      for (let index = 0; index < LEVEL_ORDER.length; index++) {
        const level = LEVEL_ORDER[index]!;
        // 同槽同 seed 三档：档位是唯一变量（档间色/形连续可比的取证前提；**Mid fan
        // 奇偶位掩码 ordinal%6<5 保 25/30 + 花卡全量**——观花资产判例〔iris/hem/
        // hosta/zeph/hyl/misc「花卡不掩码」同构第七例：金黄花层 = 观花身份 Mid
        // 延续〕+ **管拓扑 320→320→160**〔Mid 不降〔Mid 430 ⊂ [400,600] 带内
        // ——降管无预算对价〕+ **Low 管降档隔站 2 = 160 band 上界地板驱动的降档
        // 必选**〔full 320 + 壳 40 = 360 越上界 300——misc 先例同型第二例；radial
        // 4 = 族圆度下限 ⇒ 隔站为唯一降档杠杆〕〕；**Low = fan 壳 5×2×2 = 20 +
        // 金黄花面壳全量 20 + 管降档 160**（金黄花面壳 = 真实头状花卡位姿全量
        // 零重派生——金黄花层远读承载观花资产判例）——default Low 200 ∥
        // foliage 20 双卡互异草本第八例〔花面壳差〕；seed 口径同 mountSlots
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
      // 目标高 ≈ 整株包络中点视心档（slot-0 default 涌现 0.532 中点 0.266 → 0.05 步进近取 0.25，见模块头「丛高参考」；丛未挂时回退原点）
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
        console.warn(`[coreopsisStage] viewSlot: slot ${slot} 越界（0..${SLOT_COUNT - 1}）——no-op`);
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
        console.warn(`[coreopsisStage] viewLevel: 未知档位 ${String(level)}（high|mid|low）——no-op`);
        return;
      }
      const gx = levelsGroup?.position.x ?? 0;
      const gz = levelsGroup?.position.z ?? 0;
      placeCamera(gx + levelOffsetX(index), gz, VIEW_TARGET_Y, opts.distance ?? VIEW_DISTANCE, opts.azimuthDeg ?? 35, opts.elevationDeg ?? 8);
    },
    stats() {
      const sumSplit = (list: (CoreopsisCardSplit & { tubeTriangles: number })[]): CoreopsisCardSplit & { tube: number } => {
        let tube = 0;
        let fan = 0;
        let cauline = 0;
        let head = 0;
        for (const item of list) {
          tube += item.tubeTriangles;
          fan += item.fanLeafTriangles;
          cauline += item.caulineLeafTriangles;
          head += item.headTriangles;
        }
        return { tube, fanLeafTriangles: fan, caulineLeafTriangles: cauline, headTriangles: head, fanLeafCards: fan / 2, caulineLeafCards: cauline / 2, headCards: head / 2, cardTriangles: fan + cauline + head, cardCount: (fan + cauline + head) / 2 };
      };
      if (levelsSources.length > 0) {
        const levels: CoreopsisLevelStats[] = levelsSources.map((clump, index) => {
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
          caulineLeafTriangles: total.caulineLeafTriangles,
          headTriangles: total.headTriangles,
          fanLeafCards: total.fanLeafCards,
          caulineLeafCards: total.caulineLeafCards,
          headCards: total.headCards,
          cardTriangles: total.fanLeafTriangles + total.caulineLeafTriangles + total.headTriangles,
          cardCount: total.fanLeafCards + total.caulineLeafCards + total.headCards,
          levels,
        };
      }
      if (slotsSources.length > 0) {
        const slots: CoreopsisSlotStats[] = slotsSources.map((clump, slot) => {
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
          caulineLeafTriangles: total.caulineLeafTriangles,
          headTriangles: total.headTriangles,
          fanLeafCards: total.fanLeafCards,
          caulineLeafCards: total.caulineLeafCards,
          headCards: total.headCards,
          cardTriangles: total.fanLeafTriangles + total.caulineLeafTriangles + total.headTriangles,
          cardCount: total.fanLeafCards + total.caulineLeafCards + total.headCards,
          slots,
        };
      }
      if (cardsSources.length > 0) {
        const cardStats: CoreopsisCardModeStats[] = cardsSources.map((clump, i) => {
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
          caulineLeafTriangles: total.caulineLeafTriangles,
          headTriangles: total.headTriangles,
          fanLeafCards: total.fanLeafCards,
          caulineLeafCards: total.caulineLeafCards,
          headCards: total.headCards,
          cardTriangles: total.fanLeafTriangles + total.caulineLeafTriangles + total.headTriangles,
          cardCount: total.fanLeafCards + total.caulineLeafCards + total.headCards,
          cards: cardStats,
        };
      }
      const geometry = source?.geometry ?? windSource?.geometry;
      const tube = (geometry?.groups[0]?.count ?? 0) / 3;
      const split = geometry ? splitCards(geometry) : { fanLeafTriangles: 0, caulineLeafTriangles: 0, headTriangles: 0, fanLeafCards: 0, caulineLeafCards: 0, headCards: 0 };
      return {
        mounted: (group ?? windGroup) !== null,
        tubeTriangles: tube,
        fanLeafTriangles: split.fanLeafTriangles,
        caulineLeafTriangles: split.caulineLeafTriangles,
        headTriangles: split.headTriangles,
        fanLeafCards: split.fanLeafCards,
        caulineLeafCards: split.caulineLeafCards,
        headCards: split.headCards,
        cardTriangles: split.fanLeafTriangles + split.caulineLeafTriangles + split.headTriangles,
        cardCount: split.fanLeafCards + split.caulineLeafCards + split.headCards,
      };
    },
    dispose() {
      this.unmount();
    },
  };
}
