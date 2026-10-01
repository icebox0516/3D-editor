/**
 * runtime/procedural/tree/yedoensis/yedoensisMaterials —— 东京樱花
 * （*Cerasus yedoensis* / *Prunus × yedoensis*，asset_tree_yedoensis）冠卡
 * （花簇 + 叶双域）/ 皮 / 冠卡影深度材质（T013.1 Step 3b，阔叶族第十五材质实例——
 * **花木族首成员·观花器官语言首证**）。
 *
 * 职责：复制十四先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按东京樱花自己的 Reference Spec 换装——
 * Spec docs/research/yedoensis-reference.md **1.0**（任务书锚点 1.0，开工前已校验
 * 一致；生产一律以「消费摘要」区为准，花色/皮相色锚下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；偏离清单 = 空）】
 *   - 三工厂签名（T024.2 尾参先例 + 家族第三工厂 = 深度材质）：createYedoensisCanopy
 *     Material(level, preset) / createYedoensisBarkMaterial(level) / createYedoensis
 *     CanopyDepthMaterial(level) => MeshStandardMaterial / MeshDepthMaterial；每次调用
 *     全部 new（D17）。**双卡双路由（几何侧按卡分源）**：default = 花期卡（花簇卡 +
 *     零星叶）/ foliage = 花后绿叶卡（无花簇卡）——canopy 工厂 preset 参路由
 *     （'foliage' → 叶域 only 配方；缺省/'default'/未知 id → default 全域配方）。
 *   - Step 2 产物（yedoensisShapeProfile 单一数据源）：本文件 import 消费仅
 *     YEDOENSIS_FLOWER_CLUSTER_CARD（cardWidthLengthRatio **0.85 冻结**——横向归一
 *     /0.20 = cardWidth 域中值、各向同性比 ASP = 1/0.85；数值同源非抄写）；
 *     YEDOENSIS_CARD_POPULATIONS / YEDOENSIS_M25_WHITE_COVERAGE_BAND / Yedoensis
 *     PresetId 分别归几何〔3a 卡人口〕/ 3c 像素量化 / 类型面消费，本文件零 import
 *     （消费边界注记——M25 白覆盖 75–90% 见 YEDOENSIS_M25_WHITE_COVERAGE_BAND）。
 *   - **uv 契约（koe 修复轮契约沿用）**：花簇卡 uv.u = 逐卡相位（序内同值，**不得当
 *     横向空间坐标用**——011.6 缺陷根因）；横向重建走平移不变方案 A：s = dot(风前
 *     position, normalize(cross(UP, 卡法线)))/0.20。**v 域分配冻结：花簇域
 *     v∈[0.0,6.0) / 叶域 v∈[6.0,7.0)**——材质域阈值 6.0；叶域归一 (v−6.0)/0.97
 *     （顶边 0.03 安全边，koe 果域同款）。蕾/开瓣区分 = 花簇域内 SDF 子域（朵格
 *     hash 子域，非 v 分域）。花簇域 v 采**原始域坐标平移不变场**消费（卡内任意
 *     v 窗口统计等价——对 3a 卡 v 基位/跨度实现稳健，合并对账项①）。
 *   - attribute 接线：树位 vTreePos（风前 position）/ 卡法线 vCardNrm（原始 normal
 *     attribute——花簇卡横向重建专用；**卡法线与 UP 非共线为几何侧卡姿态前提**，
 *     近水平法线卡横向重建退化——合并对账项②）；aSeed/aBend 契约字段沿用；
 *     树高锚 = 1/实测树高——slot-0 实测 **9.2584m**（×0.1080 = 1/h，default 卡；
 *     sophora 同步轮同款：3c Stage 实测同步回调已收口，foliage 9.2143 差 <0.5%
 *     单锚不分卡；冠基/枝高门控同批核对）。两卡同渲干皮故树高锚与 preset 无关。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【花簇卡 SDF——观花器官语言首证（首证三件之语言定义，koe 修复轮语言直接改写 +
 *   朵级新路径；限定文件内最小扩展）】
 *   结构 = **斜枝列梳 + 伞形团链 + 朵级五瓣场**三层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 yedFSpread：花卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.20（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.20 = 花簇卡宽域 0.16–0.24 中值归一——冻结接口单源消费；±号对 |s| 结构
 *      无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm =
 *      原始 normal）。
 *   ② 斜枝列梳（koe yedFStrand 改写）：间距 0.34–0.40 s 单位（≈6.8–8cm 物理——
 *      花枝列读向）+ 逐卡相干倾角 ±0.22（分枝斜展）+ 折算回竖直梳帧；枝列基底 v
 *      全域散布 fract(H·3.17)·(6−len) + 长度 3.0–5.2（**参差收边源**——枝列两端
 *      + 卡窗裁切双源参差）；细带连枝半宽 0.012–0.017（花梗/花轴网络）。
 *   ③ 伞形团链：团距 0.25–0.31 沿枝、团径 0.18–0.24（**伞形展幅锚**：花梗
 *      2–2.5cm + 花半径 1.5–1.75cm ⇒ 真簇展幅 7–8.5cm ≈ 团径/归一 ×2 映射口径，
 *      profile cardWidth 推导同源）、95% 团位有团（5% 缺席 = 团链断口——枝间团间
 *      真实裁穿）；各向同性比 ASP = 1/0.85 进团距度量（length(vec2(l, lv·ASP))）。
 *   ④ 朵级五瓣场（色层——不影响 alpha，**朵级真实裁切会破影 pass 亚像素稳定性**
 *      + 拉低 M25 白覆盖，koe floret 色层先例同判）：朵格 0.168 ≈ 花径 3–3.5cm/
 *      0.20（Spec §4 花径 Verified——格即朵距）；格中心链场门控（团内朵存在）+
 *      85% 格有朵（瓣间留白）；**五瓣极坐标免 atan**：z⁵ 实部/|z|⁵ = cos5θ（复数
 *      幂三次复乘——5 瓣角载波），瓣缘 r(θ) = Rb·(0.52 + 0.40·pow(0.5+0.5·cos5θ,
 *      0.55) − 0.055·pow(max(cos5θ,0), 9))——**瓣端下凹缺口弱表达**（−0.055 窄陷
 *      于瓣心，FRPS「先端下凹」Verified 近景弱表达档）；朵半径 0.072–0.086
 *      （花径直读）。JS 镜像锚：每团朵数中位 **3**（p10 2 / p90 4——伞形总状
 *      3–4 朵主锚〔域 3–6〕的统计实现）、卡窗填充率 **≈0.56**（满壳档 vs koe 花
 *      卡 0.305 点缀档——M25 白覆盖 75–90% 的卡内贡献面，层叠复合归 3c 像素量化）、
 *      团心实体满 / 缺席团位探针全裁穿 / 最长横向实心连段均值 0.38（非板读向）。
 *   ⑤ 蕾淡粉→开白渐变（花簇域 SDF 子域）：朵格 hash < budFrac → 蕾（0.9–1.5cm
 *      淡粉圆盘）；budFrac = 0.16 + 0.13·冠面带场（**白-粉晕色带**——冠位 ALU
 *      低频场调制蕾比 → 远冠粉晕带状起伏，中距可辨判据之二）；逐朵白-淡粉谱位
 *      乘子（谱位不越粉端，见色域对账）。花梗暗红细位：细带连枝域乘 (0.24,0.12,
 *      0.115)（Bean's "flower-stalks dull red"——近景弱表达档）。
 *
 * 【色域对账（Spec §5.1 花色锚——白主调–淡粉端，不入纯粉/深粉）】
 *   - 卡基色（构造色，sRGB）#f0e8ec 白粉晕（hue ≈330°、饱和 ≈11%、亮度 ≈232——
 *     「白带极淡粉晕」照片双问读向；三处同源之一：本文件 YEDOENSIS_FLOWER_CARD_
 *     COLOR ↔ BROADLEAF_CANOPY_CROWN_PRESETS default 行 ↔ meta presets swatch
 *     〔3a〕）；GLSL 端绝对赋值（线性空间字面量——两域并存的冠卡材质结构，花域
 *     不乘叶基色）。GLSL 内全部花色乘子复合后 sRGB 域校验：蕾端 ≈#eabecb（淡粉
 *     ——R−G ≤45 不入纯粉、饱和 ≤35%）、开瓣白端 ≈#f2ecee、蕊盘黄 ≈#f0d59c
 *     （黄蕊盘近景弱表达）、花梗 ≈#7d5857 暗红。
 *   - 叶基色 #6fa24a 亮绿（NC "Bright green leaves" + 花后新叶绿色域亮绿带——
 *     亮度链：银杏 #8ab45d > **东京樱花** > 国槐 #568a3e；三处同源之二：本文件
 *     YEDOENSIS_LEAF_CARD_COLOR ↔ CROWN_PRESETS foliage 行 ↔ meta swatch〔3a〕）。
 *
 * 【叶 SDF——尖锐重锯齿两级载波（zelkova 单频法扩展，资产侧新形）】
 *   - 包络：椭圆卵形↔倒卵形逐叶变奏（FRPS「椭圆卵形或倒卵形」Verified——指数
 *     0.88–1.22 逐叶 rand，峰 v 0.45–0.56 域内摆动）+ 变指数收口 mix(0.78→1.30)
 *     （基部圆形 0.78 / 先端渐尖-骤尾尖 1.30——vs zelkova 0.72→1.22 更强尾尖读向）。
 *   - **重锯齿两级载波**：主齿 9 齿/侧（2π·9 = 56.55，pow 2.3 尖锐）+ 副齿 21/侧
 *     （131.9，pow 2.6）**骑主齿缘**（ serr = T1·0.024 + T1·T2·0.013 − 0.0185——
 *     主齿峰被副齿再切 = 重锯齿读向；副齿相位错开 1.7 = 齿不对齐）；峰幅 0.0245
 *     ≈ 坡宽 0.04 的 61%（顶格纪律内）；齿布全缘端部渐隐（vs zelkova 同型 gate）。
 *     Mid = High 全形（含两级载波——重锯齿是 vs zelkova 单锯齿的辨识差）；Low =
 *     SDF_LOW 去载波（包络逐字同源——去细节不改形）。
 *   - 两面色差：上面深绿/下面淡绿（FRPS Verified）——背面 ×(1.13, 1.15, 1.05)
 *     R/G 主导提亮 B 微抬（**淡绿黄向、无粉感**——vs 樟 glaucous/栾灰绿/榉浅绿
 *     三型外第四型读向）；两面糙度差 +0.07（下面沿脉疏柔毛）。
 *   - 脉型（侧脉 7–10 对读向——中距档弱表达，High）：中脉亮带 0.45 + 侧脉对
 *     8.5 对（载波 53.41 ≈ 主齿频统计读向——脉端入齿属级读向）；纯 ALU。
 *   - 背光透射 0.33（家族值域链内取值记档：朴 0.30 < 栾 0.32 < 国槐 0.325 <
 *     **东京樱花 0.33** ≤ 乌桕 0.33 < 银杏 0.34——花后新叶薄软读向上取）+ 透射色
 *     (0.62,0.94,0.36) 亮黄绿；花域弱透射 0.18 暖白粉（花瓣薄透——工程设定，
 *     Spec §7 逆光读向）。
 *   - roughness 0.66（叶质未载——家族 0.62–0.72 中带，嫩叶微泽端记档）。
 *
 * 【树皮第 18 语言——灰–灰褐基 + 横向皮孔纹带 + 光泽（vs koe 第 7「浅色光滑 +
 *   皮孔麻点」差分 = 点状散布 → 横纹带状 + 光泽档 + 灰褐基）】
 *   - 灰–灰褐基 #88867f（FRPS「树皮灰色」+ NC 灰褐——亮度链：榉 #787c72 <
 *     **东京樱花** < 栾 #90928a；R−G=2 中性灰向）+ 单色调微变 ±5%（1× vnoise）。
 *   - **横向皮孔纹带**（身份核心，全 ALU 网格 hash）：18×64 格——u 向拉长 ×4.2
 *     + v 向压扁（横纹带 = 沿干周横伸短带，樱花类「prominent horizontal
 *     lenticels」NC Verified）+ 微斜错落（格内剪切 0.30）+ 58% 格有带 + 深色
 *     ×(0.76,0.75,0.73)；**干侧显纹**（横纹显于干——上部 62% 衰减门控，koe 细枝
 *     弱表达同型）。
 *   - **光泽档**：roughness 0.60（NC "Glossy bark" Verified——vs 家族光滑族
 *     0.87–0.93 显著低糙 = 第 18 语言的镜面读向；皮孔带 +0.04 微糙）。
 *   - 小枝两档（fraxinus 先例口径，FRPS 枝色双段 Verified）：高位 × 低弧长双门——
 *     小枝淡紫褐 ×(1.05,0.99,1.03)·0.55 / 嫩枝绿 ×(0.90,1.09,0.78)·0.45（结构
 *     剪影项三档保留；门控 3.8/5.6/7.4 经 9.2584m 实测核对定档——3c 建议三段值与
 *     原占位同值，语义核对通过：等比带 3.91/5.76/7.61 内偏差 ≤2.3% 树高 < 过渡宽 1.8m）。
 *   - 干基暗化（家族惯例低调项 ×0.6 档）；苔藓/地衣不做（不做不编造）；微起伏归
 *     几何层（barkRelief 0.012 族内最浅档配合）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.18Hz / 顶部 ~4.2cm（aSeed 相位，hash 常数 101.317/75.431 与十四
 *   先例相位流去相关）+ 卡级快颤 **两档**（uv.y ≥ 6.0 域开关）：**花簇卡 = 高频
 *   低幅颤档**（17–27 rad/s ≈ 2.7–4.3Hz × ≤4.5mm——花壳轻质读向，与叶档差异化）
 *   / 叶卡 = 中频中幅（12–18 rad/s × ≤7mm——单叶小卡）；aBend 权重（卡根≈0 尖
 *   大）。树高锚 9.2584m（×0.1080 实测锚定——3c Stage 实测同步回调）。风动三档两卡同源
 *   不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy default：High = 花域（梳+团+朵级五瓣场色层+蕊盘+花梗暗红）+ 叶域全
 *     形；Mid = 花域团级色（朵级格随档去——中距朵级亚像素，簇粒度团链 = 中距身份）
 *     + 叶域全形（重锯齿保留——辨识差）去叶脉/叶团（透射 High/Mid 保留——逆光
 *     花冠中距读向）；Low = 花域团级 + 叶
 *     SDF_LOW（去载波）+ 去透射，片元零噪声。
 *   - canopy foliage：同档配方 minus 花域整支（**foliage 卡无花簇卡——花域分支
 *     不编译**，program 更瘦；叶域 GLSL 与 default 逐字同源——叶身份跨卡恒定）。
 *   - bark：High/Mid = 纹带 + 色调 + 小枝两档（+High 干基暗化）；Low = 色调均值 +
 *     嫩枝绿档（远距剪影项），1×→0× 噪声。
 *   - depth：leaf SDF 档内同步（Mid = High 全形 / Low = SDF_LOW）+ 花域 SIMPLE 版
 *     （团级 alpha——影 texel ~16cm 下朵级不可辨，影 pass 不吃朵级账）+ 干皮实心
 *     守卫（aLeafRand ≡ 0 → step(0.0001) mix，platanus 先例）；**不随卡分叉**
 *     （v 域双分支恒在——Runtime 跨卡共享一份，koe「深度色无关」同款）。
 *   - customProgramCacheKey：'yedoensis:canopy'[:level][:foliage] / 'yedoensis:
 *     bark'[:level] / 'yedoensis:canopy-depth'[:level]（12 键全异；yedoensis 前缀
 *     不与十四先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy default High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     重锯齿 SDF ≈2.5× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **9×**；花路径 = 梳场
 *     ×2（片段 + 朵格中心）≈ 3× + 朵级五瓣场（复数幂 + hash）≈ 3× + 色合成
 *     ≈1.5× ≈ 7.5× → **9×**（vs 栾叶 High 11×——观花满壳的账持平单叶族上沿内）；
 *     Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 纹带格 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 梳场 SIMPLE + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花簇
 *     字符串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 花簇朵数/蕾比的逐卡相位统计近似（u 相位通道 + 朵格 hash——真实伞形朵数
 *      3–4 主锚为统计实现非逐簇精确；家族 aLeafRand 单属性统计近似同型缺口）；
 *   ② 朵级真实 alpha 裁切不做（影 pass 亚像素稳定性 + M25 覆盖取舍——瓣形以色层
 *      表达；近景瓣缘为阴影化边界非几何裁切，观花首证记档取舍）；
 *   ③ 冠基 2.2m 材质侧工程占位 + profile 侧无高度联动通道（树高锚/枝高门控已经
 *      3c 实测同步回调收口——0.1080 实测锚 + 门控 3.8/5.6/7.4 核对定档；冠基无
 *      实测值随批产出，家族同型缺口）；
 *   ④ 花簇卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；
 *      若 3a 采非 1 单位跨度需密度对账——合并对账项①）；
 *   ⑤ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，
 *      合并对账项②）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { YEDOENSIS_FLOWER_CLUSTER_CARD } from './yedoensisShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`yedoensis 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（yedoensisShapeProfile 单一数据源——数值同源非抄写）────────────

/** 花簇卡宽域中值（横向归一分母）：cardWidthMin + cardWidthSpan/2 = 0.16+0.04 = 0.20 */
const YED_CARD_W_MID =
  YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthMin + YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthSpan / 2;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85 */
const YED_CARD_ASP = 1 / YEDOENSIS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

// ── 卡基色（三处同源：本文件 ↔ CROWN_PRESETS 行 ↔ meta presets swatch〔3a〕）──────

/** 花期卡基色：白粉晕 #f0e8ec（hue≈330°、饱和≈11%——白主调-淡粉端，不入纯粉/深粉） */
export const YEDOENSIS_FLOWER_CARD_COLOR = 0xf0e8ec;
/** 叶卡基色：亮绿 #6fa24a（NC "Bright green"——亮度链 银杏 > 东京樱花 > 国槐） */
export const YEDOENSIS_LEAF_CARD_COLOR = 0x6fa24a;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerLinear = new THREE.Color(YEDOENSIS_FLOWER_CARD_COLOR);
const leafLinear = new THREE.Color(YEDOENSIS_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花簇卡
 * 高频低幅颤档 / 叶卡中频中幅；花壳轻质读向与叶档差异化记档）。公式方法沿先例
 * 验收配方（频率/幅度/风标为逐树工程调参非物种事实）；数值记档：hash 常数
 * 101.317/75.431（与十四先例相位流去相关）+ 树高锚 9.2584m（×0.1080 = 1/h
 * 实测锚定——slot-0 default 卡 3c 实测同步回调，foliage 9.2143 差 <0.5% 单锚不分卡）。
 */
const YED_WIND = /* glsl */ `
// yedoensis wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float yedWindPhase = fract(sin(aSeed * 101.317 + 6.1) * 43758.5453);
float yedWindH = clamp(position.y * 0.1080, 0.0, 1.0); // /9.2584m 实测锚（= 1/slot-0 default 卡实测树高——3c Stage 实测同步回调；foliage 9.2143 差 <0.5% 单锚不分卡）
float yedSway = yedWindH * yedWindH * 0.042 * sin(uTime * 1.15 + yedWindPhase * 6.28318 + yedWindH * 1.4);
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花簇卡高频低幅（17–27 rad/s × ≤4.5mm——花壳轻质）/ 叶卡中频中幅（12–18 × ≤7mm）
float yedCardTier = step(6.0, uv.y); // 0 = 花簇卡 / 1 = 叶卡
float yedFlutterPhase = fract(sin((aSeed + aLeafRand) * 75.431 + 8.2) * 43758.5453);
float yedFlutterAmp = mix(0.0045, 0.007, yedCardTier);
float yedFlutterW = mix(17.0 + 10.0 * yedFlutterPhase, 12.0 + 6.0 * yedFlutterPhase, yedCardTier);
float yedFlutter = aBend * yedFlutterAmp * sin(uTime * yedFlutterW + yedFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (yedSway + yedFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(yedSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * yedFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const YED_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 东京樱花单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 1.7–2.2 归几何侧，SDF 只管包络）：椭圆卵形↔倒卵形逐叶变奏包络 + 基部圆
 * 形收口 + 先端渐尖-骤尾尖 + **尖锐重锯齿两级载波**（主齿 9/侧 + 副齿 21/侧骑主
 * 齿缘——zelkova 单频法扩展；副齿相位错开 = 齿不对齐）；**零 facVnoise 引用是
 * 深度材质不挂噪声库的前提（引入即深度编译暴雷——保护性约束）**；返回近似符号
 * 距离的覆盖率坡（edge/0.04——单叶卡家族坡宽口径）。
 */
const YED_LEAF_SDF = /* glsl */ `
float yedLeafAlpha(vec2 yedLUv, float yedLRand) {
  vec2 yedLP = vec2(yedLUv.x - 0.5, yedLUv.y);
  float yedLPow = mix(0.88, 1.22, fract(yedLRand * 3.713 + 0.44)); // 卵形↔倒卵形逐叶变奏（峰 v 0.45–0.56——「椭圆卵形或倒卵形」Verified）
  float yedLEnvSin = sin(3.14159 * pow(clamp(yedLP.y, 0.001, 0.999), yedLPow));
  float yedLEnv = 0.5 * pow(yedLEnvSin, mix(0.78, 1.30, smoothstep(0.30, 0.94, yedLP.y))); // 基部圆形 0.78 → 先端渐尖/骤尾尖 1.30（强于榉 1.22——骤尾尖读向）
  // 尖锐重锯齿两级载波：主齿 2π·9 pow2.3 + 副齿 2π·21 pow2.6 骑主齿缘（T1·T2 项——主齿峰被副齿再切 = 「重」锯齿；副齿相位错开 1.7 = 齿不对齐）
  float yedLM = pow(0.5 + 0.5 * cos(yedLP.y * 56.55 - yedLRand * 6.28), 2.3);
  float yedLS = pow(0.5 + 0.5 * cos(yedLP.y * 131.9 - yedLRand * 9.42 + 1.7), 2.6);
  float yedLGate = smoothstep(0.02, 0.10, yedLP.y) * (1.0 - smoothstep(0.88, 0.96, yedLP.y)); // 齿布全缘端部渐隐（沿 FRPS「边有尖锐重锯齿」全域）
  float yedLSerr = (yedLM * 0.024 + yedLM * yedLS * 0.013 - 0.0185) * yedLGate; // 峰幅 0.0245 ≈ 坡宽 61%（顶格纪律内）
  float yedLEdge = yedLEnv + yedLSerr - abs(yedLP.x);
  return clamp(yedLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去两级载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const YED_LEAF_SDF_LOW = /* glsl */ `
float yedLeafAlpha(vec2 yedLUv, float yedLRand) {
  vec2 yedLP = vec2(yedLUv.x - 0.5, yedLUv.y);
  float yedLPow = mix(0.88, 1.22, fract(yedLRand * 3.713 + 0.44)); // （与 High 逐字同源）
  float yedLEnvSin = sin(3.14159 * pow(clamp(yedLP.y, 0.001, 0.999), yedLPow));
  float yedLEnv = 0.5 * pow(yedLEnvSin, mix(0.78, 1.30, smoothstep(0.30, 0.94, yedLP.y)));
  float yedLEdge = yedLEnv - abs(yedLP.x); // 去两级载波（yedLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(yedLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花簇 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花簇卡结构核心（方案 A 平移不变——koe 修复轮语言改写 + 伞形团链 + 各向同性比）：
 * yedFSpread = 横向坐标重建；yedFStrand = 斜枝列梳 + 伞形团链（单返回 packed
 * vec4 = (合成 edge, 距枝轴 l, 距团心 lv, 枝列活动 act)——单返回零 out 参，011.6 ⑨
 * FXC X4000 规避纪律）；**零 facVnoise**（inline sin-hash ALU——深度同源红线）。
 * v 采原始域坐标（平移不变场——卡内任意 v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const YED_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float yedFSpread(vec3 yedFWPos, vec3 yedFWNrm) {
  return dot(yedFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), yedFWNrm))) / ${fmt(YED_CARD_W_MID)};
}
// 斜枝列梳 + 伞形团链（koe yedFStrand 语言改写——东京樱花密度档：枝列间距 0.34–0.40 /
// 长 3.0–5.2 全域散布基底 / 团距 0.25–0.31 / 团径 0.18–0.24 伞形展幅锚 / 95% 团位有团）
vec4 yedFStrand(float yedFS, float yedFT, float yedFPh) {
  float yedFSig = 0.34 + 0.06 * fract(yedFPh * 9.7 + 0.31); // 枝列间距（≈6.8–8cm 物理量级）
  float yedFLean = (fract(yedFPh * 4.7 + 0.13) - 0.5) * 0.44; // 逐卡相干倾角 ±0.22（分枝斜展读向；间距/倾角/错位三相位去相关）
  float yedFU = yedFS - yedFPh * 0.61 - yedFLean * yedFT; // 沿倾角折算回竖直梳帧
  float yedFTc = yedFU / yedFSig;
  float yedFK = floor(yedFTc + 0.5);
  float yedFL = (yedFTc - yedFK) * yedFSig; // 距最近枝轴有符号距离
  float yedFH = fract(sin(yedFK * 311.7 + 17.31 + yedFPh * 9.7) * 43758.5453); // 逐枝 hash（u 相位通道）
  float yedFLen = 3.0 + 2.2 * fract(yedFH * 5.31); // 枝列长度 3.0–5.2（参差收边源）
  float yedFV0 = fract(yedFH * 3.17) * (6.0 - yedFLen); // 枝列基底全域散布（域内均匀覆盖——任意卡窗统计等价）
  float yedFTv = yedFT - yedFV0;
  float yedFAct = smoothstep(0.0, 0.05, yedFTv) * smoothstep(0.0, 0.05, yedFLen - yedFTv);
  float yedFRb = mix(-1.0, 0.012 + 0.005 * fract(yedFH * 7.31) - abs(yedFL), yedFAct); // 细带连枝（半宽 0.012–0.017——花梗/花轴网络；mix 负向 = 门控区真裁穿）
  float yedFBsp = 0.25 + 0.06 * fract(yedFH * 9.13); // 团距（伞形簇沿枝链距）
  float yedFBt = yedFTv / yedFBsp;
  float yedFKb = floor(yedFBt + 0.5);
  float yedFLv = (yedFBt - yedFKb) * yedFBsp; // 距最近团心（沿枝）
  float yedFHb = fract(sin((yedFK * 7.0 + yedFKb) * 311.7 + 17.31 + yedFPh * 9.7) * 43758.5453); // 逐团 hash
  float yedFRt = 0.18 + 0.06 * fract(yedFHb * 5.31); // 团径 0.18–0.24（伞形展幅锚：花梗 2–2.5 + 朵半径读向）
  float yedFPresent = step(0.05, fract(yedFHb * 7.3)); // 95% 团位有团（缺席 = 团链断口——枝间团间真实裁穿）
  float yedFBlob = mix(-1.0, yedFRt - length(vec2(yedFL, yedFLv * ${fmt(YED_CARD_ASP)})), yedFAct * yedFPresent); // 各向同性比 ASP = 1/0.85 冻结接口
  return vec4(max(yedFRb, yedFBlob), yedFL, yedFLv, yedFAct);
}
`;

/**
 * 花簇覆盖率（High 全形）：alpha = 梳 + 团（单一来源核心 yedFStrand）；朵级五瓣场
 * 为**色层**（cen 蕊盘 / bud 蕾罩 / var 逐朵白-粉谱位 / tint 瓣谷微暗——不影响
 * alpha：朵级真实裁切破影 pass 亚像素稳定 + 拉低 M25 白覆盖，koe floret 色层先例
 * 同判）。五瓣极坐标免 atan：z⁵ 实部/|z|⁵ = cos5θ（复数幂三次复乘）；瓣端下凹
 * 缺口弱表达（−0.055 窄陷于瓣心）。out 参四通道无条件覆写（X4000 口径——koe
 * koeFlowerAlpha 先例；深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const YED_FLOWER_ALPHA = /* glsl */ `
float yedFlowerAlpha(vec2 yedFUv, float yedFS, float yedFBudFrac, out float yedFCen, out float yedFBud, out float yedFVar, out float yedFTint) {
  yedFCen = 0.0; yedFBud = 0.0; yedFVar = 0.0; yedFTint = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float yedFT = yedFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float yedFPh = yedFUv.x; // 逐卡相位（几何冻结契约）
  vec4 yedFCh = yedFStrand(yedFS, yedFT, yedFPh);
  // 朵级格（色层）：格距 ≈ 花径 3–3.5cm/卡宽 0.20；格中心链场门控（团内朵存在）
  float yedFBs = 0.168;
  float yedFBx = floor(yedFS / yedFBs + 0.5) * yedFBs;
  float yedFBy = floor(yedFT / yedFBs + 0.5) * yedFBs;
  vec4 yedFChc = yedFStrand(yedFBx, yedFBy, yedFPh);
  vec2 yedFBp = vec2(yedFS - yedFBx, (yedFT - yedFBy) * ${fmt(YED_CARD_ASP)}); // 朵内坐标（各向同性折算）
  float yedFD = length(yedFBp);
  float yedFBh = fract(sin((yedFBx * 127.1 + yedFBy * 311.7) + yedFPh * 9.7) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡花簇排布差异）
  float yedFIn = step(0.0, yedFChc.x) * step(0.15, fract(yedFBh * 3.17)); // 团内且 ~85% 格有朵（瓣间留白）
  float yedFBudOn = step(fract(yedFBh * 5.31), yedFBudFrac); // 蕾子域（冠面白-粉晕带驱动蕾比——SDF 子域非 v 分域）
  // 单瓣 5 枚平开朵形（复数幂五瓣极坐标——免 atan）：z⁵ 实部/|z|⁵ = cos5θ
  float yedFRot = fract(yedFBh * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float yedFCR = cos(yedFRot);
  float yedFSR = sin(yedFRot);
  vec2 yedFZ = vec2(yedFBp.x * yedFCR + yedFBp.y * yedFSR, yedFBp.y * yedFCR - yedFBp.x * yedFSR); // 朵内旋转
  vec2 yedFZ2 = vec2(yedFZ.x * yedFZ.x - yedFZ.y * yedFZ.y, 2.0 * yedFZ.x * yedFZ.y);
  vec2 yedFZ4 = vec2(yedFZ2.x * yedFZ2.x - yedFZ2.y * yedFZ2.y, 2.0 * yedFZ2.x * yedFZ2.y);
  float yedFRe5 = yedFZ4.x * yedFZ.x - yedFZ4.y * yedFZ.y; // Re(z⁵)
  float yedFR2 = max(dot(yedFBp, yedFBp), 0.000001);
  float yedFC5 = yedFRe5 / (yedFR2 * yedFR2 * sqrt(yedFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float yedFPet = 0.5 + 0.5 * yedFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float yedFRb = 0.072 + 0.014 * fract(yedFBh * 7.13); // 朵半径 0.072–0.086（花径 3–3.5cm 直读）
  float yedFRad = yedFRb * (0.52 + 0.40 * pow(yedFPet, 0.55) - 0.055 * pow(max(yedFC5, 0.0), 9.0)); // 瓣缘半径场（瓣端下凹缺口弱表达——窄陷于瓣心，FRPS「先端下凹」）
  // 色通道：蕊盘中心 / 蕾罩（0.9–1.5cm 淡粉圆盘）/ 逐朵白-粉谱位 / 瓣谷微暗 + 瓣外留白深一档（朵间隙读向）
  yedFCen = (1.0 - smoothstep(0.012, 0.030, yedFD)) * yedFIn * (1.0 - yedFBudOn); // 蕊盘黄（开朵中心——蕾不带）
  float yedFBudR = 0.028 + 0.012 * fract(yedFBh * 9.13);
  yedFBud = (1.0 - smoothstep(yedFBudR, yedFBudR + 0.014, yedFD)) * yedFIn * yedFBudOn; // 蕾盘（淡粉）
  yedFVar = yedFIn * fract(yedFBh * 4.71); // 逐朵白-淡粉谱位（0 = 白端 / 1 = 淡粉端）
  yedFTint = (mix(0.80, 1.0, pow(yedFPet, 0.55)) - 0.08 * step(yedFRad, yedFD)) * yedFIn + (1.0 - yedFIn); // 瓣谷微暗 + 瓣缘外深一档（结构外中性白 1.0）
  return clamp(yedFCh.x / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（团缘级——koe 花卡同档）
}
`;

/**
 * 花簇覆盖率（Mid/Low 简版）：alpha 核心（梳 + 团）与 High 逐字同源；朵级格随档
 * 去（中距朵级亚像素——簇粒度团链 = 中距身份），色通道降为团级统计（var = 团内
 * 白-粉谱位 / bud = 团级蕾染弱层）。深度材质按档取用本版（影 texel ~16cm 下朵级
 * 不可辨——影 pass 不吃朵级账）。
 */
const YED_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float yedFlowerAlpha(vec2 yedFUv, float yedFS, float yedFBudFrac, out float yedFCen, out float yedFBud, out float yedFVar, out float yedFTint) {
  yedFCen = 0.0; yedFBud = 0.0; yedFVar = 0.0; yedFTint = 1.0;
  float yedFT = yedFUv.y;
  float yedFPh = yedFUv.x;
  vec4 yedFCh = yedFStrand(yedFS, yedFT, yedFPh);
  // 团级色通道（朵级格随档去——中距身份 = 簇粒度团链 + 白-粉晕色带）
  float yedFHb2 = fract(yedFT * 12.9 + yedFS * 7.1 + yedFPh * 9.7); // 团位近似 hash（轻量——色统计不承形）
  float yedFIn2 = step(0.0, yedFCh.x);
  yedFVar = yedFIn2 * fract(yedFHb2 * 4.71); // 团内白-粉谱位
  yedFBud = yedFIn2 * step(fract(yedFHb2 * 5.31), yedFBudFrac * 0.7); // 团级蕾染（弱层）
  return clamp(yedFCh.x / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 簇卡 alpha（SIMPLE 版——影 pass 不吃朵级账）。**不随卡分叉**（v 域双分支恒在
 * ——Runtime 跨卡共享一份深度材质，koe「深度色无关」先例）。单返回形态 + 声明处
 * 初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。
 */
const YED_DEPTH_ALPHA = /* glsl */ `
float yedDepthAlpha(vec2 yedUv, float yedRand) {
  float yedD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (yedUv.y >= 6.0) {
    yedD = mix(1.0, yedLeafAlpha(vec2(yedUv.x, clamp((yedUv.y - 6.0) / 0.97, 0.001, 0.999)), yedRand), step(0.0001, yedRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float yedDCen = 0.0; float yedDBud = 0.0; float yedDVar = 0.0; float yedDTint = 1.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    yedD = mix(1.0, yedFlowerAlpha(vec2(yedUv.x, yedUv.y), yedFSpread(vTreePos, vCardNrm), 0.2, yedDCen, yedDBud, yedDVar, yedDTint), step(0.0001, yedRand)); // 花簇卡裁切（色通道哑元）
  }
  return yedD;
}
`;

// ── 叶域体（default/foliage 两卡共享段——叶身份跨卡恒定）──────────────────────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const YED_LEAF_HEAD = /* glsl */ `
// yedoensis:leaf —— 重锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float yedLAlpha = yedLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = yedLAlpha;
yedCardAlpha = yedLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 亮绿基（绝对赋值——花/叶两域并存的冠卡材质结构）
// 逐叶身份（aLeafRand）：色相两端（冷亮绿 ↔ 暖黄绿——新叶绿色域亮绿带读向；通道摆幅 ≤15% 纪律）+ 明度 ±8%（去相关取样）
vec3 yedLHue = mix(vec3(0.95, 1.00, 1.04), vec3(1.06, 1.04, 0.90), fract(vLeafRand * 6.713 + 0.23));
float yedLLuma = 0.92 + 0.16 * fract(vLeafRand * 4.317 + 0.47);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样） */
const YED_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.85m ≈ 团块 1/8–1/15 冠幅——新叶层叠复合质感；采样偏移与先例去相关）
yedClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.69, vTreePos.y - vTreePos.z * 0.59) * 1.14 + vec2(27.3, 41.9));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 2.2m 工程占位锚） */
const YED_LEAF_SHADE = /* glsl */ `
float yedLShade = clamp((vTreePos.y - 2.2) / 2.5, 0.0, 1.0); // 冠基 ≈2.2m 工程占位（slot-0 未实测——3c Stage 同步轮记档）；带宽 2.5 家族量级
`;

/** High 专属：脉型（中脉亮带 + 侧脉 8.5 对——「侧脉 7–10 对」读向，中距档弱表达）。
 *  坐标段与 SDF 同源折算（同名单不同作用域——koe 装饰层同款纪律）。 */
const YED_LEAF_VEIN = /* glsl */ `
// 叶脉（FRPS「侧脉 7–10 对」Verified——弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉对（载波 53.41 ≈ 2π·8.5 对——与主齿频统计读向同源：脉端入齿属级读向）；纯 ALU
vec2 yedLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float yedLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(yedLVP.x)); // 中脉带（平顶加宽——家族口径）
float yedLVeinLat = pow(max(0.0, sin(yedLVP.y * 53.41 - abs(yedLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - yedLVeinMid)
  * smoothstep(0.035, 0.10, yedLVP.y) * (1.0 - smoothstep(0.84, 0.94, yedLVP.y)); // 侧脉斜伸（纤细不达缘）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.45/0.30） */
const YED_LEAF_MUL_HIGH = /* glsl */ `
vec3 yedLMul = yedLHue * yedLLuma * (0.80 + 0.20 * yedLShade) * (0.94 + 0.12 * yedClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
yedLMul = mix(yedLMul, yedLMul * vec3(1.55, 1.38, 1.02), yedLVeinMid * 0.45 + yedLVeinLat * 0.30); // 中脉身份层 + 侧脉弱层
diffuseColor.rgb *= yedLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const YED_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 yedLMul = yedLHue * yedLLuma * (0.80 + 0.20 * yedLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= yedLMul;
`;

/** 叶背淡绿（三档共用，纯 ALU 零采样零分支——「上面深绿色，下面淡绿色」Verified） */
const YED_LEAF_BACK = /* glsl */ `
// 叶背淡绿（R/G 主导提亮 B 微抬 = 淡绿黄向无粉感——vs 樟 glaucous / 栾灰绿 / 榉浅绿三型外
// 第四型读向）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，只调固有色）；
// 两面糙度差 +0.07（下面沿脉疏柔毛——见 roughnessmap 注入）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.13, 1.15, 1.05), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面白-粉晕带场 + 基色；High/Mid/Low 同体——档差在 flowerAlpha 变体） */
const YED_FLOWER_HEAD = /* glsl */ `
// yedoensis:flower —— 花簇卡 SDF 裁切（方案 A 平移不变——v<6.0 花簇域，冻结 v 契约消费）
float yedFBudFrac = 0.16 + 0.13 * (0.5 + 0.5 * sin(vTreePos.x * 0.9 + vTreePos.z * 0.6) * sin(vTreePos.y * 0.7 - vTreePos.x * 0.4 + 1.7)); // 冠面白-粉晕带（ALU 低频场调制蕾比——远冠粉晕带状起伏）
float yedFCen; float yedFBud; float yedFVar; float yedFTint;
float yedFAlpha = yedFlowerAlpha(vUv, yedFSpread(vTreePos, vCardNrm), yedFBudFrac, yedFCen, yedFBud, yedFVar, yedFTint);
diffuseColor.a = yedFAlpha;
yedCardAlpha = yedFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（白主调–淡粉端谱位 + 蕊盘黄 + 蕾淡粉 + 花梗暗红——三档同体） */
const YED_FLOWER_COLOR = /* glsl */ `
// 白主调–淡粉端（不越粉端）：开白 × 逐朵淡粉谱 + 瓣谷微暗 + 蕾淡粉 + 蕊盘黄（近景弱表达）
vec3 yedFCol = ${v3(flowerLinear)} * mix(vec3(1.0), vec3(1.0, 0.962, 0.972), yedFVar); // 逐朵白-淡粉谱位
yedFCol *= vec3(yedFTint); // 瓣谷微暗（朵级五瓣场角载波——High；Mid/Low 恒 1.0 中性）
yedFCol = mix(yedFCol, yedFCol * vec3(0.97, 0.85, 0.885), yedFBud); // 蕾淡粉（蕾子域）
yedFCol = mix(yedFCol, yedFCol * vec3(1.00, 0.87, 0.44), yedFCen * 0.85); // 蕊盘黄（约 32 雄蕊黄色读向——近景弱表达档）
vec4 yedFPedCh = yedFStrand(yedFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗暗红细位（细带连枝域——第二次场求值取 l/act 通道）
float yedFPed = yedFPedCh.w * (1.0 - smoothstep(0.010, 0.020, abs(yedFPedCh.y))); // 细带罩（半宽内）
yedFCol = mix(yedFCol, yedFCol * vec3(0.24, 0.12, 0.115), yedFPed * 0.85); // 花梗/花轴暗红（Bean's "dull red"——近景弱表达档）
diffuseColor.rgb = yedFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.33 家族值域链内取（新叶薄软上取）+ 亮黄绿透射色；花域：0.18 暖白粉
 *  弱透（花瓣薄透——工程设定，Spec §7 逆光读向）。 */
const YED_CANOPY_TRANSLUCENCY = /* glsl */ `
// yedoensis:canopy —— 背光透射（v 域双分支）：叶 0.33（朴 0.30 < 栾 0.32 < 国槐 0.325 < 东京樱花 ≤ 乌桕 0.33 < 银杏 0.34——新叶薄软上取）/ 花 0.18 暖白粉（花瓣薄透）
#if NUM_DIR_LIGHTS > 0
  float yedBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float yedTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.813 + 0.51); // 逐叶透光强度变奏
    outgoingLight += vec3(0.62, 0.94, 0.36) * directionalLights[0].color * pow(yedBackF, 3.0) * yedTransVar * yedCardAlpha * 0.33;
  } else {
    outgoingLight += vec3(1.00, 0.93, 0.90) * directionalLights[0].color * pow(yedBackF, 3.0) * yedCardAlpha * 0.18; // 花瓣薄透（暖白粉——逆光花冠读向）
  }
#endif
`;

/** foliage 卡透射（叶域 only——花域分支不编译） */
const YED_FOLIAGE_TRANSLUCENCY = /* glsl */ `
// yedoensis:canopy:foliage —— 背光透射（叶域 only——foliage 卡无花簇卡）
#if NUM_DIR_LIGHTS > 0
  float yedBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float yedTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.813 + 0.51);
  outgoingLight += vec3(0.62, 0.94, 0.36) * directionalLights[0].color * pow(yedBackF, 3.0) * yedTransVar * yedCardAlpha * 0.33;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/** 皮域：灰–灰褐单色调微变（三档共用——Low 保留面的唯一采样） */
const YED_BARK_TONE = /* glsl */ `
float yedTone = facVnoise(vec2(vUv.x * 2.4, vUv.y * 2.0) + vec2(37.9, 23.3)); // 单色调微变 ±5%（「树皮灰色」单色系无剥落无三色带）`;

/** 横向皮孔纹带场（High/Mid 共用——第 18 语言身份核心，全 ALU 网格 hash） */
const YED_BARK_BAND = /* glsl */ `
// 皮孔横纹带（NC "Glossy bark with prominent horizontal lenticels" Verified + FRPS「树皮灰色」推广）：
// 18×64 格 hash 抖动；u 向拉长 ×4.2 + v 向压扁（横纹带 = 沿干周横伸短带——vs 栾皮孔圆点/短条的点状散布）
// + 格内剪切 0.30 微斜错落；58% 格有带；深色 ×(0.76,0.75,0.73)；干侧显纹（横纹显于干——上部 62% 衰减）
vec2 yedBc = vec2(vUv.x * 18.0, vUv.y * 64.0);
vec2 yedBId = floor(yedBc);
float yedBR = fract(sin(dot(yedBId, vec2(127.1, 311.7)) + 23.7) * 43758.5453);
vec2 yedBF = fract(yedBc) - 0.5 - (vec2(fract(yedBR * 7.31), fract(yedBR * 3.17)) - 0.5) * 0.42;
float yedBD = length(vec2(yedBF.x * 0.60, yedBF.y * 2.55 + yedBF.x * 0.30)); // 横向短纹带（u 长扁 + 微斜）
yedBand = (1.0 - smoothstep(0.18, 0.34, yedBD)) * step(0.42, yedBR); // 赋值域变量（跨 include 供 roughness 消费）
yedBand *= 1.0 - 0.62 * smoothstep(3.0, 4.8, vTreePos.y); // 干侧显纹门控（横纹显于干——细枝弱表达）
`;

/** 小枝两档门控（三档共用——结构剪影项；fraxinus 先例口径，FRPS 枝色双段 Verified；
 *  门控 3.8/5.6/7.4 = 9.2584m 实测核对定档——3c 同步轮建议三段值与原占位同值，语义
 *  核对通过：等比带 3.91/5.76/7.61 内偏差 ≤2.3% 树高，远低于 1.8m smoothstep 过渡宽） */
const YED_BARK_TWIG = /* glsl */ `
// 小枝两档（FRPS「小枝淡紫褐色，无毛」「嫩枝绿色，被疏柔毛」Verified）：高位 × 低弧长双门（皮管 v = 累计弧长契约注记——细枝管 v 小）
float yedTwigHi = smoothstep(3.8, 5.6, vTreePos.y) * (1.0 - smoothstep(0.45, 0.95, vUv.y)); // 淡紫褐域（9.2584m 实测核对定档——3c 建议值保持）
float yedTwigGr = smoothstep(5.6, 7.4, vTreePos.y) * (1.0 - smoothstep(0.40, 0.90, vUv.y)); // 嫩枝绿域（门控核对记档见块注释）
`;

/** High：合成（纹带 + 干基暗化 + 小枝两档） */
const YED_BARK_MUL = /* glsl */ `
vec3 yedBarkMul = vec3(0.95 + 0.10 * yedTone); // 灰–灰褐基底（单色调微变）
yedBarkMul *= mix(vec3(1.0), vec3(0.76, 0.75, 0.73), yedBand * 0.9); // 皮孔横纹带（深色 prominence）
yedBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.4, 2.0, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项）
yedBarkMul = mix(yedBarkMul, yedBarkMul * vec3(1.05, 0.99, 1.03), yedTwigHi * 0.55); // 小枝淡紫褐（近景身份点）
yedBarkMul = mix(yedBarkMul, yedBarkMul * vec3(0.90, 1.09, 0.78), yedTwigGr * 0.45); // 嫩枝绿
diffuseColor.rgb *= yedBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；纹带/小枝两档保留——中距身份 + 冠缘绿细枝读向） */
const YED_BARK_MUL_MID = /* glsl */ `
vec3 yedBarkMul = vec3(0.95 + 0.10 * yedTone);
yedBarkMul *= mix(vec3(1.0), vec3(0.76, 0.75, 0.73), yedBand * 0.9); // 皮孔横纹带保留（中距「横纹灰褐干」身份）
yedBarkMul = mix(yedBarkMul, yedBarkMul * vec3(1.05, 0.99, 1.03), yedTwigHi * 0.55);
yedBarkMul = mix(yedBarkMul, yedBarkMul * vec3(0.90, 1.09, 0.78), yedTwigGr * 0.45);
diffuseColor.rgb *= yedBarkMul;
`;

/** Low：合成（色调均值化常量 + 嫩枝绿档保留——远距剪影项；零噪声采样） */
const YED_BARK_MUL_LOW = /* glsl */ `
vec3 yedBarkMul = vec3(1.0); // 色调均值化（±5% 微变远距不可辨）
yedBarkMul = mix(yedBarkMul, yedBarkMul * vec3(0.90, 1.09, 0.78), yedTwigGr * 0.45); // 嫩枝绿档（结构剪影项三档保留）
diffuseColor.rgb *= yedBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（花簇 + 叶双域 v 路由——**观花器官语言首证**）。preset 双路由（几何侧按
 * 卡分源）：缺省/'default'/未知 id = default 花期卡配方（v<6.0 花簇域〔梳+团+朵级
 * 色层〕+ v≥6.0 叶域全形——default 卡 = 花壳满布 + 零星叶）；'foliage' = 花后绿叶
 * 卡配方（叶域 only——**花域分支不编译**，program 更瘦；叶域 GLSL 与 default 逐字
 * 同源 = 叶身份跨卡恒定）。level 分档（缺省 'high'）：Mid 去叶脉/叶团（透射
 * High/Mid 保留——逆光花冠中距读向） +
 * 花域朵级格随档去（团级色——中距身份 = 簇粒度团链）；Low 再换叶 SDF_LOW（去重锯
 * 齿载波）+ 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份
 * 一致；花卡高频低幅颤档经 uv.y 域开关与叶档差异化）。
 * 底参：default 基色 #f0e8ec 白粉晕 / foliage #6fa24a 亮绿（三处同源——CROWN_
 * PRESETS 行 ↔ meta swatch〔3a〕）/ m 0 / r 0.66（叶质未载家族中带——嫩叶微泽端；
 * 花域 0.74 经 roughness 注入域覆写）/ DoubleSide（卡面双面可见）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 两域绝对赋值——花/叶基色不共
 * 享 uniform 通道）。
 */
export function createYedoensisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isFoliage = preset === 'foliage';
  const material = new THREE.MeshStandardMaterial({
    color: isFoliage ? YEDOENSIS_LEAF_CARD_COLOR : YEDOENSIS_FLOWER_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值）
    metalness: 0,
    roughness: 0.66, // 叶域底参（花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? YED_LEAF_SDF_LOW : YED_LEAF_SDF; // Mid 表面 SDF = High 全形（含重锯齿——辨识差）
  const flowerAlpha = level === 'high' ? YED_FLOWER_ALPHA : YED_FLOWER_ALPHA_SIMPLE; // 朵级格只在近景 High
  const leafBody = level === 'high'
    ? YED_LEAF_HEAD + YED_LEAF_CLUMP + YED_LEAF_SHADE + YED_LEAF_VEIN + YED_LEAF_MUL_HIGH + YED_LEAF_BACK
    : YED_LEAF_HEAD + YED_LEAF_SHADE + YED_LEAF_MUL_SIMPLE + YED_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float yedCardAlpha = 1.0; float yedClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isFoliage
    ? /* glsl */ `
// yedoensis:canopy:foliage —— 叶域 only（foliage 卡无花簇卡——花域分支不编译；叶域与 default 逐字同源）
${domainVars}${leafBody}`
    : /* glsl */ `
// yedoensis:canopy —— 冠卡双域 v 路由（花簇域 v∈[0,6) / 叶域 v∈[6,7)——冻结 v 契约消费）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${YED_FLOWER_HEAD}${YED_FLOWER_COLOR}
}`;
  const transl = isFoliage ? YED_FOLIAGE_TRANSLUCENCY : YED_CANOPY_TRANSLUCENCY;
  const roughness = isFoliage
    ? (level === 'high'
      ? 'roughnessFactor = clamp(0.66 + (yedClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（下面沿脉疏柔毛）'
      : 'roughnessFactor = clamp(0.66 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // Mid/Low：叶团项随段去（两面糙度差保留）')
    : (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.66 + (yedClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.66 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // Mid/Low 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`);
  // 顶点/片元声明段预拼装（isFoliage 分支——花域 varying/函数不进 foliage 程序）
  const vCardNrmDecl = isFoliage ? '' : 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n';
  const vCardNrmAssign = isFoliage ? '' : 'vCardNrm = normal;\n';
  const flowerFuncs = isFoliage ? '' : `${YED_FLOWER_STRAND}\n${flowerAlpha}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${YED_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${YED_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${leafSdf}
${flowerFuncs}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${roughness}`,
    );
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `yedoensis:canopy${levelKeySuffix(level)}${isFoliage ? ':foliage' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 18 树皮语言「灰–灰褐基 + 横向皮孔纹带 + 光泽」**（vs 栾第 7
 * 「浅色光滑 + 皮孔麻点」差分 = 点状散布 → 横纹带状 + 光泽档 + 灰褐基）。level 分档
 * （缺省 'high'）：Mid 去干基暗化（低调项；纹带/小枝两档保留——中距「横纹灰褐干 +
 * 冠缘绿细枝」身份）；Low 色调均值化 + 嫩枝绿档保留（远距剪影项），零噪声采样。
 * 风动 = 整树缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**干变不随卡**
 * （两卡同渲——preset 无参）。
 * 底参：灰–灰褐主调 #88867f（FRPS「树皮灰色」+ NC 灰褐交叉；亮度链 榉 #787c72 <
 * 东京樱花 < 栾 #90928a；R−G=2 中性灰向）/ m 0 / r 0.60（**光泽档**——NC "Glossy
 * bark" Verified，vs 家族光滑族 0.87–0.93 显著低糙 = 第 18 语言镜面读向）/ FrontSide
 * （皮管闭合实体——无裁切无 alphaTest）。
 */
export function createYedoensisBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x88867f, // 灰–灰褐（工程设定：FRPS「树皮灰色」+ NC 灰褐——亮度链 榉 < 东京樱花 < 栾）
    metalness: 0,
    roughness: 0.60, // 光泽档（NC "Glossy bark" Verified——第 18 语言镜面读向；vs 光滑族 0.87–0.93）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? YED_BARK_TWIG + YED_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 嫩枝绿档）
    : level === 'mid'
      ? YED_BARK_TONE + YED_BARK_BAND + YED_BARK_TWIG + YED_BARK_MUL_MID
      : YED_BARK_TONE + YED_BARK_BAND + YED_BARK_TWIG + YED_BARK_MUL;
  // 跨 include 域变量预声明（map 块内赋值 / roughness 注入消费；Low 无纹带为零值）
  const domainVars = level === 'low'
    ? ''
    : 'float yedBand = 0.0; // 纹带域变量（roughness 注入消费——块内赋值不重声明）\n';
  const body = `${domainVars}${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.60 + yedBand * 0.04 - (1.0 - smoothstep(0.4, 2.0, vTreePos.y)) * 0.02, 0.05, 1.0); // 纹带微糙（断续表面）+ 干基微糙'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.60 + yedBand * 0.04, 0.05, 1.0); // Mid：纹带微糙保留'
      : 'roughnessFactor = 0.60; // Low：光泽基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${YED_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${YED_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${barkRoughness}`,
    );
  };
  material.customProgramCacheKey = () => `yedoensis:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：yedDepthAlpha 双分支（花簇卡
 * SIMPLE alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档
 * 内同步——Mid = High 全形含重锯齿 / Low = SDF_LOW；花域 SIMPLE 三档同体——影
 * texel ~16cm 下朵级不可辨，影 pass 不吃朵级账）。**深度片元不挂噪声库**——SDF/
 * 花簇字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性
 * 约束）。花域横向坐标重建与表面同式同名（vTreePos = position（depth 无风动）/
 * vCardNrm = 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand
 * 恒 0）→ step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createYedoensisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? YED_LEAF_SDF_LOW : YED_LEAF_SDF; // Mid 深度 = High SDF（同源全形含重锯齿）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花簇 SDF 单一来源前提）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position;
vCardNrm = normal;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
varying vec3 vCardNrm;
${leafSdf}
${YED_FLOWER_STRAND}
${YED_FLOWER_ALPHA_SIMPLE}
${YED_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = yedDepthAlpha(vUv, vLeafRand); // 双分支：花簇 SIMPLE alpha / 叶 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `yedoensis:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
