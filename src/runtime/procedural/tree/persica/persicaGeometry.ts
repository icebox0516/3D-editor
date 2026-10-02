/**
 * runtime/procedural/tree/persica/persicaGeometry —— 碧桃（*Amygdalus persica* L.
 * var. *persica* f. *duplex* Rehd.〔FRPS 38:17 口径〕= *Prunus persica* 'Duplex'
 * 〔中文维基园艺名〕，蔷薇科落叶小乔木——**花木族第三成员·重瓣花语言首例 + 花色谱
 * 淡红系第三系 + 先花后叶满壳型（yedoensis 型）方法复制第二例**）CPU 几何生成器
 * （T013.3 Step 3a，阔叶家族第十六实例——方法复制自东京樱花 T013.1 通路 ../
 * yedoensis/yedoensisGeometry〔先花后叶满壳双卡型直接复制源——骨架/簇位/卡候选/
 * 通透三规则/树皮微起伏/LOD 三档同流派生管线整体复制〕+ 紫叶李 T013.2 圆头开展档
 * 姿态读向〔**无拱起漂移**——SCAFFOLD_ARCH 为 yedoensis 伞形专属语言，本资产平展
 * 圆头沿 cerasifera/koe 圆头开展档干向分级〕，契约字段语义不变；碧桃数值与算法
 * 差异点见下）。
 *
 * 职责：morphRng（mulberry32 流，消费顺序即契约——同 seed 逐位同结果）驱动的五级递归
 *      分枝拓扑 → 锥度管状枝干（平行传输标架）→ 枝梢驱动**双卡分源卡组**（default =
 *      重瓣花卡满壳 + 零星叶 + 裸枝；foliage = 绿叶满冠——卡人口见 persicaShapeProfile
 *      的 PERSICA_CARD_POPULATIONS），产出树皮/卡两层非索引几何；层间
 *      mergeGeometries(useGroups=true) 恰 2 组（D15 免组膨胀：皮 0 / 卡 1——**花卡入
 *      卡组（组 1）**：v 域分配冻结要求花卡域从 v=0 起〔见 uv 契约〕，与皮管弧长域
 *      v≤≈1.7 不可同材质共存——两先例同款组归属）。形态参数类型 = 阔叶家族契约
 *      ../broadleaf/broadleafShapeProfile（第十六实例），数值与槽组合见 ./
 *      persicaShapeProfile（Step 2 定稿冻结只读——全部数值依据 docs/research/
 *      persica-reference.md Spec 1.0，主代理采样终审通过零修正 2026-10-02）。
 *
 * ── 双卡 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——rng 恒等
 *    设计锁第三例，yedoensis/cerasifera 同法直接复制）──
 *   ① 骨架/干/簇位生成**不读 preset**——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的几何侧保证：default/foliage 两卡皮组 position 逐位相等——测试锁）；
 *   ② 每簇位卡候选 K = clusterLeavesL5/L4 = 10（槽间恒等**且卡间恒等**——K 不进双卡
 *      人口表 = 恒等的结构性保证），每候选固定消费 8 次（簇内位形 φ 1 + 球面抖动 2 +
 *      壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）——消费次数与
 *      preset / 角色映射无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：
 *      - 卡种角色（重瓣花卡/零星叶/裸枝 vs 绿叶卡）= 候选中心确定性散列 posHash + 卡
 *        人口配比阈值（koelreuteria 花果零 rng 账目法的双卡推广——两先例同法）；
 *      - 卡尺寸域按 (preset 无关, 角色) 键控映射——**同一尺寸抽样 u 的值域改写**：
 *        叶卡宽 = leafWidthMin + u×span、长 = 宽×(aspectMin + u'×aspectSpan)（profile
 *        契约域）；重瓣花卡宽 = PERSICA_FLOWER_CARD.cardWidthMin + u×span、长 =
 *        宽/cardWidthLengthRatio（0.85 冻结）——消费数不变（花卡不消费 aspectU 值但
 *        照常消费）；
 *      - default 壳带存活地板 0.98 = 密度场键控抬升（q ≥ crownShellStart 时存活阈值
 *        max(密度场值, shellSurvivalFloor)——**数据分支不回卷 rng**，roll 每候选无
 *        条件恰 1 次消费；**贴枝花卡朝向派生零 rng**〔簇切向水平投影 + 确定性回退
 *        散列——见下〕）。
 *      ⇒ 同槽 default/foliage 两卡 rng 消费次数逐位恒等（测试锁）；跨槽/跨 seed 随
 *      保留簇数浮动（通透 roll 计数 = 存活候选数——家族机制）。
 *
 * ── 重瓣花卡语言（重瓣花语言首例·语言定义——Step 1 裁定 2 的几何侧；重瓣朵级
 *    〔外轮五瓣场 cos5θ + 内轮瓣化填充层 + 皱波缘 cos25θ + 中心深化渐变〕归
 *    persicaMaterials SDF 层〔Step 3b 并行交付〕）──
 *    1 卡 = 1 朵单生重瓣花（稀 2 朵并生——FRPS「花单生」三源一致，cerasifera 同型；
 *    2 tri 竖卡）：卡面 = 竖直四边形（**宽轴〔根边〕= 簇切向〔挂点枝切向〕水平投影
 *    ——贴枝对齐**，法线水平 n = 宽轴×UP 且**朝外定向**〔候选位自簇心外向侧〕——
 *    平移不变 SDF 方案 A 的几何前提〔横向坐标 dot(position, cross(UP, normal)) 重建，
 *    011.6 修复轮先例〕；近铅垂切向的确定性回退 = posHash 散列方位〔零 rng——
 *    yedoensis 散列轴语法〕）；卡宽 0.10–0.15 × 长 = 宽/0.85（**冻结比例——材质-几何
 *    接口**，PERSICA_FLOWER_CARD；尺寸抖动仅缩放不改比例）；结构锚（花径 0.025–0.035
 *    m / 瓣数 10–30+ 统计域 / 蕾深粉→开淡红→中心深化色锚三常量——Spec §4/§5.1
 *    Verified）全部由材质 SDF 按卡域绘制，几何只出卡面与簇位账目。
 *
 * ── 贴枝花布局（**本资产 vs 两先例的核心几何差异**——挂点语义 vs 散点）──
 *    FRPS「花梗极短或几无梗」+ 冬芽「2-3 簇生两侧花芽」→ 花沿一年生枝列贴生（贴枝
 *    密布——profile「簇位即花位」）：①簇半径 0.11–0.17 ≈ 花卡宽量级（簇球壳候选
 *    离枝梢 0.06–0.17 m——卡贴枝梢网络，profile 承载）；②**花卡宽轴 = 簇切向水平
 *    投影**（卡根边沿枝列方向排布——花列沿枝读向；vs yedoensis 散列方位轴的簇状
 *    打散 / cerasifera 点阵悬垂）；③卡面法线朝外定向（花面朝冠外——贴枝侧生读向）；
 *    ④卡内朵位布点半径近零（几无梗——SDF 侧 3b 消费，pedicelLength 域 0.002–0.006 m
 *    为 SDF 换算锚）。卡位置本身仍走簇球壳候选流（**满壳覆盖的结构保证 + 双卡候选
 *    共用**——位置机制族共享，贴枝只改发射姿态与朝向，零新增 rng）。
 *
 * ── uv 契约（本资产冻结接口——沿 yedoensis 冻结契约镜像）──
 *    - 重瓣花卡与叶卡 **uv.u = 逐卡相位（候选 rand，卡内 6 顶点同值）——不得当横向
 *      空间坐标用**（011.6 缺陷根因）；横向重建归材质方案 A；
 *    - **v 域分配冻结：花卡域 v ∈ [0.0, 6.0)（卡根 0.0 → 卡尖 5.95，<6 守卫）/ 叶域
 *      v ∈ [6.0, 7.0)（卡根 6.0 → 卡尖 6.97，<7 守卫）**——default 零星叶与 foliage
 *      满冠叶同叶域；蕾/开瓣/中心深化的区分归材质 SDF 内子域非 v 分域；两域在卡组
 *      （组 1）内由材质按 v 分流（组归属：花卡域自 v=0 起，皮管弧长域 v≤≈1.7〔5.5m
 *      级最长枝弧 ×0.5〕侵入 [0,6)，故花卡必入卡组，皮组〔组 0〕回归纯拓扑面
 *      20782——两先例同款）；
 *    - 干/枝皮面 uv 沿家族先例（u = 环向 θ/2π、v = 累计弧长 × 0.5）。
 *
 * ── 材质接线（与 3b 并行交付的冻结命名——派遣简报冻结契约：vTreePos/vCardNrm
 *    同名同值接线，koe/yedoensis/cerasifera 先例同款）──
 *    深度材质 SDF alpha 与表面材质共享同一 GLSL 字符串（shadow-visual-sop §1.4）——
 *    几何侧提供材质所需 attribute：**树位通道 vTreePos = position（风前树位）、卡法线
 *    通道 vCardNrm = normal（原始卡面法线——卡面竖直 ⇒ 法线水平，与 UP 非共线为卡
 *    姿态前提〔方案 A 横向重建 + 贴枝朝外定向的花面朝向基础〕）**（3b 材质侧 varying
 *    命名与本约定一致）；aLeafRand/aBend 契约字段沿用（aSeed 实例相位归 Runtime/
 *    D20.4 几何零提供）：
 *    - aLeafRand：Float32 itemSize 1，逐卡 ∈ [0,1) 同卡 6 顶点同值（重瓣花卡与叶卡
 *      同规——组 1 全卡真实值；皮组恒 0）；
 *    - aBend：卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw，hw = 冠内高度权重）——
 *      **重瓣花卡随卡组消费 aBend 契约值**（贴枝短梗 → 颤幅档归 3b；花壳风动两层
 *      〔整树缓摆 + 卡快颤〕对花壳成立的顶点域基础；皮组恒 0）；
 *    - 材质工厂（3b 落地名——冻结契约签名，Step 3b 并行交付）：createPersica
 *      BarkMaterial(level) / createPersicaCanopyMaterial(level, preset) /
 *      createPersicaCanopyDepthMaterial(level)，归 persicaMaterials（按 v 域分流
 *      重瓣花/叶配方 + preset 双路由 + 深度不随卡分叉）。
 *
 * 碧桃算法细节差异点（vs yedoensis 模板，逐条 Spec 引用见 persicaShapeProfile 内联
 * 注释）：
 *   - 尺度锚：**树高生产锚 3–8 m（FRPS「高3-8米」+ NC State 15–25 ft + Bean's 20 ft
 *     三源合域），slot-0 目标 ≈5.5 m 域中值偏上**（比 cerasifera 6.0 矮半档、比
 *     yedoensis 9.26 矮两档）→ 形态参数域树高 5.3–5.7 m；**开心形低位分枝**（挂高段
 *     attachMin 0.40 + span 0.24 + 干长份额 0.48–0.54 的换算承载：挂点 0.40–0.64 ×
 *     干长 ≈ 树高 0.19–0.35 ≈ 首枝 1.05–1.91 m——公园观花桃低位大枝带，koe/cerasifera
 *     同款换算几何侧依赖，Step 3c 探针校准记档）；根径 0.15–0.19 m（DBH Unknown——
 *     工程设定，5.5 m 级小乔木瘦干读向，cerasifera 6 m 同档）。
 *   - 树形：**平展圆头开张冠（宽 ≥ 高倾向——冠幅比生产锚 1.0–1.2，族内平展最强档）**
 *     ——几何侧驱动链（T009.3 消费语义）：低挂高段 + **横展开张起角 50–66°**
 *     （profile 角域）+ **upturn 平展链 [0.07,0.04,0.01,−0.02,−0.04] 单调递减低正→
 *     微负尾**（大枝开张斜上弱 → 中级平伸 → 枝梢平展微垂——「宽广而平展」的梢端摊平
 *     读向；profile levels 承载，槽间恒等结构）+ **干向挂点高度分级**（圆头开展档
 *     ×1.08→×0.76：低枝长〔冠基放张平展〕/ 高枝短〔圆头收拢〕；角度梯度 +10…12°→
 *     −5…−7°——koe/triadica/cerasifera 圆头开展档，**无拱起漂移**〔SCAFFOLD_ARCH
 *     伞形专属——013.2 推算失效记档直承〕）+ 散布方位 + 领导中庸偏弱 0.44（平展顶
 *     由骨架链共构、领导不翻转树顶——T009.3 警示安全带内）。
 *   - **重瓣花卡贴枝布局**（见上「贴枝花布局」节——本资产核心差异）。
 *   - **叶卡挂点（族默认——黄金角互生螺旋 + 平展取向）**：簇内叶卡方位 φ_j = j×
 *     137.5° + 抖动 + 平展取向（PLANE_LIFT 0.10）+ 略前倾（FORWARD_TILT 0.24）+ 弱
 *     抖动（WOBBLE 0.15）；每簇 K=10 候选（双卡共用），通透过滤 + 角色映射后逐簇存活
 *     典型 6–10 枚；叶卡宽 0.04–0.07 × 长/宽 3.0–4.3（真叶 7–15 × 2–3.5 cm Verified
 *     × ≈2 单叶工程映射——profile 契约域；披针形/细粗锯齿/齿端腺 SDF 归材质层 3b）。
 *   - **果不建模**（Step 1 裁定 3——三判据全否，零果字段——Constraints 记档 profile
 *     模块头）。
 *   - 树皮近景微起伏：**第 18 皮语言第三变体几何侧**（光滑基底最浅档 0.012/{3,6}/
 *     drift 10——横纹皮孔带三例同型；暗红褐基色偏移/光泽/小枝绿转红/老化鳞片状由
 *     3b 材质消费，geometry 只管近于平基底 + 高游走短纹的谐波骨架〔drift 10 轴向
 *     去相关 ≈0.63 m——横纹 = 高频轴向断裂读向〕；机制不变：纯确定性零 rng、幅度 ∝
 *     局部半径〔0.012 下起径 <0.125 m 管平滑发射——仅主干有效起伏〕）。
 *   - 密度语言：yedoensis 校准终值带起步（canopyDensity 0.90 / 壳带 0.46 / 芯层地板
 *     0.10 / 空腔 2 + 0.26–0.44 小腔域 / clusterShellBias 0.44——任务书指定满壳密度
 *     先验）；**default 重瓣花壳密度档 = 壳带存活地板 0.98**（yedoensis 终值同值
 *     起步——更满读向由人口配比承载〔花 0.95 + 裸枝 0.025 + 零星叶 0.025，vs
 *     yedoensis 0.85/0.125/0.025〕，M25 淡红覆盖带 [0.75,0.90] 校准归 Step 3c）。
 * 不建模（Spec 有事实、几何不表达——记档见 persicaShapeProfile 模块头）：重瓣朵级
 *   三层结构/皱波缘/中心深化渐变/蕾色时间轴（归材质 SDF 3b）、披针形/细粗锯齿/
 *   齿端腺/叶柄腺点/叶两面（归材质 SDF）、小枝绿阳面红（归材质 3b）、树皮暗红褐基/
 *   鳞片状老化（归材质主体 3b）、果（零果字段——三判据）、冬芽 2–3 簇生（近景弱
 *   消费）、秋色（季相归材质/风格层）、寿星桃/绛桃/垂枝/塔型/紫叶/撒金/食用桃
 *   （口径排除域外）。
 * 结构计数：皮拓扑（枝数/环数/径向段）槽间恒定 → 皮面数恒等（High 20782：主干 406
 *   （14 段 ×14 + 底盖 14）+ L1 864（6 枝 ×9 段 ×8）+ L2 2016（18 ×8 段 ×7）+
 *   L3 3240（54 ×5 段 ×6）+ L4 6480（162 ×4 段 ×5）+ L5 7776（324 ×3 段 ×4）；
 *   枝数 [6,18,54,162,324]——5 骨架 + 1 领导；= 两先例同拓扑同数，族内低皮面档）；
 *   簇位数 810（L4 162×1 + L5 324×2）/ 每簇 K=10 卡候选为计数类（rng 消费次数恒定
 *   ——槽间卡间恒等），**卡角色映射零 rng**（确定性散列 + 配比阈值），保留簇数与
 *   实际卡数随 seed 由簇级距离抑制 + 通透规则 + 卡人口配比确定（同槽同 seed 恒等
 *   ——确定性不破）。High 总面结构性上限 = 皮 20782 + 卡候选 8100×2 = **36982 ≤
 *   家族行 40000**（100% 存活最坏情形——profile 模块头算术摘要，default 卡重瓣满壳
 *   档的预算结构性保证，不依赖实测）。
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数（每簇
 *   2 次 + 每候选 8 次），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选
 *   无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；**双卡
 *   同理：preset 只改消费后映射与密度阈值，不改消费次数**）。**探针闭包教训
 *   （011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测（每次调用即计数），不得事后
 *   重建流复算——消费次数以测试锁定快照为准。
 * LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/morphSeed/
 *   sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）：三档共用**同一条
 *   rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在「发射」阶段降密度/降
 *   段数——被省略发射的站点/卡候选照常决策（卡角色映射零 rng，决策 = 同一候选表 +
 *   同一散列 + 同一配比——逐位同源），枝路径/簇位/卡角色/冠形包络/通透过滤决策逐位
 *   同源：
 *   - High：全发射（缺省档；皮面数 20782）；树皮微起伏保留；卡组全量烘焙（重瓣花卡
 *     贴枝朝向 + 叶卡按角色映射）；
 *   - Mid：径向段数降（主干/五级 14/8/7/6/5/4 → 6/5/4/3/3/3——粗枝保圆度、细枝三边
 *     管）+ 轴向站点隔 1 抽 1 发射（站点全算·游走 rng 全消费）+ L5 末梢管不发射
 *     （末梢径亚厘米，Mid 观距亚像素；簇位/卡决策照常派生）+ 簇内卡掩码 j % 5 < 3
 *     （10 选 6〔60%〕——被弃候选足额消费 rng 后不进烘焙；通透过滤与角色映射对
 *     全候选照常执行 → Mid 存活卡 ⊂ High 存活卡逐位同位）+ 树皮微起伏保留；皮 3882；
 *   - Low：主干 + L1 骨架极简管（径向 6/4、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的壳层卡（每保留簇 2 张交叉竖卡，半幅 = 簇半径 + 0.10 m 余量
 *     （小卡尺度：花卡半长 0.059–0.088 / 叶卡半长 0.06–0.15——极值叶尖仍由 High
 *     决定冠包络）；宽轴比 = 卡语言比例（default 0.85 重瓣花比例 / foliage 0.28 叶
 *     比例中值〔1/aspect 域 0.233–0.333 的中带〕——**档间剪影语义按卡延续**）；
 *     v 域随 preset 走卡语言域（default 花域 / foliage 叶域——Low 壳卡颜色语义与
 *     High 卡组同卡同域）；壳卡宽轴主卡 = 簇切向水平投影（**贴枝朝向在 Low 壳卡
 *     主轴延续**——与 High 花卡宽轴同源，档间姿态连续）；皮 330。
 *   预算锁定账目（8 槽 × 3 档 × 双卡实测带 + 锁定依据）见 ../assets/
 *   asset_tree_persica.asset 模块头（预算制 D19.8，家族行沿用）。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随调用
 *      移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      persicaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值〔尤其
 *      冠幅比 w/h 越带 [1.0,1.2]〕如偏离 Spec 域记档回传，回调轮归主代理合并后裁定）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  PERSICA_CARD_POPULATIONS,
  PERSICA_FLOWER_CARD,
  PERSICA_SLOT0_PROFILE,
  type PersicaPresetId,
} from './persicaShapeProfile';
import type { BroadleafBarkRelief, BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';
import type { BroadleafClusterRecord } from '../broadleaf/broadleafClusterField';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 角色映射 → 两段式烘焙，冠内高度
 *  权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——重瓣花卡/
 *  叶卡的尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：同一 u 值域改写） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 叶卡长方向（根→尖；黄金角互生平展——族默认取向语言；重瓣花卡不消费此朝向
   *  〔贴枝竖卡另有派生〕但照常消费其 rng） */
  leafDir: THREE.Vector3;
  /** 叶卡宽方向（滚转随机） */
  leafSide: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：叶卡 → leafWidth 域 / 重瓣花卡 → cardWidth 域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（叶卡 aspect 域消费；重瓣花卡冻结比例不消费此值——消费数不变） */
  aspectU: number;
  /** aLeafRand + uv.u 逐卡相位（卡内 6 顶点同值——冻结契约：u 不当横向空间坐标用） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两角色合并记账；**贴枝朝向派生源**：烘焙
   *  重瓣花卡宽轴 = 本簇切向水平投影） */
  clusterIndex: number;
  /** 簇内候选序：Mid 发射掩码 j % 5 < 3 的选择位——候选生成/通透过滤/角色映射/rng
   *  消费对全候选照常，掩码只在烘焙阶段生效（Mid 存活卡 ⊂ High 逐位同位） */
  emitOrdinal: number;
}

/** 卡种角色（消费后映射——确定性散列 + 卡人口配比阈值，零 rng） */
type CardRole = 'flower' | 'leaf' | 'bare';

/** 叶簇记录：挂点 + 簇中心 + 簇方向（= 挂点枝切向）+ 半径（枝梢驱动叶簇——家族方法
 *  沿用；碧桃语义 = 末级枝簇空间 + 双卡共用候选布置球：default = 重瓣花卡满壳布点
 *  〔贴枝密布——簇位即花位〕+ 零星叶；foliage = 叶卡满冠；**簇切向 = 贴枝花卡宽轴
 *  派生源**） */
type ClusterRecord = BroadleafClusterRecord;

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——冠内通透规则①） */
interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
}

/** 局部空腔球（冠内通透规则③） */
interface CavitySphere {
  center: THREE.Vector3;
  radius: number;
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number; // 簇级距离抑制丢弃的簇位数（工程账目）
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  levelBranches: number[]; // L1–L5 枝数（L1 含领导枝）
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  maxY: number; // 全树枝干站点最高点（冠参考系上界）
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（测试与预算锁定消费） */
export interface PersicaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 重瓣花卡账目（组 1——v∈[0,6) 花域；2 tri/卡） */
    flowerCards: number;
    flowerTriangles: number;
    /** 叶卡账目（组 1——v∈[6,7) 叶域；2 tri/卡；default 零星叶与 foliage 满冠叶同域） */
    leafCards: number;
    leafTriangles: number;
    /** 角色映射 bare 账目（存活候选中划归裸枝的候选数——default 0.025 配比的实现读数） */
    bareCards: number;
    /** 消费 preset 回显（账目口径） */
    preset: PersicaPresetId;
    /** 通透账目：候选数与三条规则的剔卡数（按首个命中规则计——通道 > 空腔 > 密度） */
    cardCandidates: number;
    channelRejects: number;
    voidRejects: number;
    gradientRejects: number;
    /** 主次分级证据：各级枝数与平均起径（米；L1 含领导枝） */
    levelBranches: number[];
    levelMeanStartRadius: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——保留率随 q 递增
     *  即外密内疏的结构化证据 */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目：簇列表（挂簇枝级 / 挂点 / 簇中心 / 半径 / 簇方向 = 挂点枝切向单位向量；
     *  世界坐标 = 贴地平移前，与 channels 同口径——**簇方向 = 贴枝花卡宽轴派生源，
     *  贴枝对齐断言的消费面**）与簇级距离抑制丢弃数 */
    clusters: {
      level: number;
      attachX: number;
      attachY: number;
      attachZ: number;
      cx: number;
      cy: number;
      cz: number;
      radius: number;
      dirX: number;
      dirY: number;
      dirZ: number;
    }[];
    clustersCulled: number;
    /** 逐簇烘焙卡数（索引对齐 clusters——重瓣花卡 + 叶卡合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两角色合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
  };
}

/** 世界向上基向量（只读复用） */
const UP = new THREE.Vector3(0, 1, 0);

/** rng → [0,1) 均匀；对称抖动 ±span */
function jitter(rng: () => number, span: number): number {
  return (rng() - 0.5) * 2 * span;
}

/** rng → 单位球面随机方向（两次 rng 消费：z 平均分布 + 方位角均匀） */
function randUnit(rng: () => number): THREE.Vector3 {
  const z = rng() * 2 - 1;
  const az = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return new THREE.Vector3(r * Math.cos(az), z, r * Math.sin(az));
}

/** 点到线段距离平方（通道判定；p 在 [a,b] 参数域外取端点距离） */
function distToSegmentSq(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  const t = lenSq > 1e-12 ? Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / lenSq)) : 0;
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return dx * dx + dy * dy + dz * dz;
}

/** x → [0,1)（确定性散列分量） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——卡角色/贴枝回退方位/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 碧桃骨架姿态常量（结构常数：槽间恒等——连续形态方法常量，非槽差异维度）──

/** 黄金角（互生叶序螺旋步进——族默认簇内方位语言：φ_j = j×137.5° + 抖动） */
const GOLDEN_ANGLE = 2.39996;
/** 叶卡取向常量（互生平展语言——族默认沿承）：平展上举 0.10 + 前倾 0.24 + 弱抖动 0.15
 *  （两先例同值——叶卡取向非本资产差异维度） */
const ALT_FORWARD_TILT = 0.24;
const ALT_WOBBLE = 0.15;
const PLANE_LIFT = 0.1;

/** 干向挂点高度分级锥度（平展圆头剪影驱动：挂点低枝 ×1.08 → 高枝 ×0.76 的确定性线性
 *  分级，零 rng——低枝长〔冠基放张平展〕/ 高枝短〔圆头收拢〕；与 rank 环内势差正交。
 *  **圆头开展档**（koe/triadica/cerasifera 同款 ×1.08→×0.76——vs yedoensis 伞形加深
 *  [1.20, 0.68]：本资产平展圆头无伞形平顶加深；**无拱起漂移**——SCAFFOLD_ARCH
 *  [OUT/DROOP] 为 yedoensis 伞形专属语言，013.2 推算失效记档直承，本资产不采用）。
 *  幅度工程设定（Step 3c 探针回调记档） */
const SCAFFOLD_LENGTH_TAPER = [1.08, 0.76] as const;
/** 干向挂点高度角度梯度（圆头收拢第二驱动——低枝 +10…+12° 平展（冠基放张）× 高枝
 *  −5…−7° 收角（圆头顶部圆化收拢——cerasifera 圆头闭合档同值；vs yedoensis 伞顶
 *  收拢 −6…−8° 收深一档）。确定性零 rng（作用于 profile 角域两端，槽间角域差异
 *  保持）。幅度工程设定 */
const SCAFFOLD_ANGLE_TAPER = { minLow: 10, minHigh: -5, maxLow: 12, maxHigh: -7 } as const;

// ── 卡语言常量（冻结接口的几何实现位——数值真相源 = persicaShapeProfile 导出）──

/** 重瓣花卡宽/长比（**冻结 0.85**——PERSICA_FLOWER_CARD.cardWidthLengthRatio；
 *  材质-几何冻结接口：重瓣 SDF 按此比例设计，尺寸抖动仅缩放不改比例） */
const FLOWER_CARD_RATIO = PERSICA_FLOWER_CARD.cardWidthLengthRatio;

/** 花卡域 uv 常量（v 域分配冻结：花卡域 v ∈ [0.0, 6.0)）：卡根（下缘/贴枝列基）0.0 →
 *  卡尖（上缘）5.95（<6 守卫——与叶域 v ≥ 6.0 严格隔离）；u = 逐卡相位（候选 rand，
 *  卡内 6 顶点同值——材质相位/变奏通道，**不得当横向空间坐标用**〔011.6 根因〕） */
const FLOWER_UV_V_BASE = 0.0;
const FLOWER_UV_V_TOP = 5.95;
/** 叶域 uv 常量（v 域分配冻结：叶域 v ∈ [6.0, 7.0)）：卡根（叶基）6.0 → 卡尖（叶尖）
 *  6.97（<7 守卫）；u = 逐卡相位（同上契约——default 零星叶与 foliage 满冠叶同叶域） */
const LEAF_UV_V_BASE = 6.0;
const LEAF_UV_V_TIP = 6.97;

/** 卡角色判定盐（posHash 分通道——与贴枝回退方位盐错开） */
const ROLE_SALT = 31.7;
/** 贴枝回退方位盐（簇切向近铅垂时花卡宽轴的确定性散列方位——零 rng 回退位；
 *  yedoensis 散列轴语法在回退位的延续〔非主路径——主路径 = 簇切向投影〕） */
const FLOWER_AXIS_SALT = 7.1;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [主干, L1..L5]（High = profile 原值；Mid/Low 为降段阶梯——粗枝保圆度、
   *  细枝三边管） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站——
   *  站点全算·游走 rng 全消费，路径逐位同 High，发射管为同一曲线的弦近似） */
  stationStep: number[];
  /** L1..L5 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生；主干恒发射） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=10 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙；
   *  候选生成/通透过滤/角色映射/rng 消费对全候选照常——Mid 存活卡 ⊂ High 逐位同位；
   *  Mid 5/10 选 6〔60%〕= 两先例同档率——8 槽 × 双卡实测 Mid 总面落 6–10K 家族带） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/角色映射照常），逐保留簇发射交叉壳卡
   *  （v 域随 preset 走卡语言域——档间颜色语义与 High 卡组同卡同域） */
  shellCards: boolean;
}

/**
 * 档位 → 发射计划（结构依据见模块头 LOD 段；预算记账 = 8 槽 × 双卡实测口径，正式
 * 预算带锁定见 ../assets/asset_tree_persica.asset 模块头）：
 * - High 皮 20782（拓扑恒等不动：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 6480 +
 *   L5 7776）；Mid 皮 3882 = 主干 90 + L1 300 + L2 576 + L3 972 + L4 1944，L5 不发射；
 *   Low 皮 330 = 主干 90 + L1 240。
 * - Mid 卡 = High 存活卡 × 掩码率（10 选 6 = 60%）——两角色同掩码（角色映射在掩码前
 *   对全候选照常执行，档间卡身份逐位同源）。
 * - Low 卡 = 保留簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度团块读向）。
 */
function lodPlanFor(profile: BroadleafShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）——皮面数
    // 20782 / rng 消费快照（persicaLod 测试锁）延续
    return {
      radial: [profile.trunk.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1, 1, 1, 1],
      emitTube: [true, true, true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
    };
  }
  if (level === 'mid') {
    // 径向 14/8/7/6/5/4 → 6/5/4/3/3/3（骨架枝 5 边保中景圆度）+ 隔 1 抽 1 + L5 末梢
    // 不发射（亚厘米径亚像素）+ 卡掩码 j%5 < 3（10 选 6——小卡密度档：8 槽 × 双卡实测
    // Mid 总面落 6–10K 家族带）
    return {
      radial: [6, 5, 4, 3, 3, 3],
      stationStep: [2, 2, 2, 2, 2, 2],
      emitTube: [true, true, true, true, false],
      cardEmitEvery: 5,
      cardEmitKeep: 3,
      shellCards: false,
    };
  }
  // Low：主干 + L1 骨架极简管（径向 6/4——干身剪影保圆度、骨架枝 4 边够远距读向）；
  // L2–L5 不发射（递归照常走完消费 rng/派生簇位与卡候选）；冠层转壳卡模式
  return {
    radial: [6, 4, 3, 3, 3, 3],
    stationStep: [2, 2, 2, 2, 2, 2],
    emitTube: [true, false, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
  };
}

/** 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 + 恒保末站） */
function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  for (let i = 0; i < list.length; i += step) out.push(list[i]!);
  const last = list[list.length - 1]!;
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

/** Low 壳卡半幅余量（米）：High 卡自簇心的常态伸出 ≈ r̂×簇半径 + 半卡长（重瓣花卡
 *  半长 0.059–0.088 / 叶卡半长 0.06–0.15）——取 0.10（cerasifera 同档小卡缩档）使壳卡
 *  吞并簇半径 + 常态伸出域，极值叶尖仍由 High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.1;
/** Low 每保留簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比（档间剪影语义按卡语言延续）：default = 重瓣花卡冻结比例 0.85（淡红
 *  花壳剪影）/ foliage = 叶比例中值 0.28（1/aspect 域 [0.233, 0.333] 的中带——披针
 *  细长叶的窄剪影） */
const LOW_SHELL_RATIO_DEFAULT = FLOWER_CARD_RATIO;
const LOW_SHELL_RATIO_FOLIAGE = 0.28;

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

// ── 树皮近景微起伏：固定形态常数（方法层，家族沿用）——非槽差异维度，可调面
//    全在 shapeProfile.barkRelief 三字段（碧桃 0.012/{3,6}/10 见 persicaShapeProfile——
//    第 18 皮语言第三变体：横纹皮孔带三例同型的光滑基底浅浮雕；暗红褐基/光泽/小枝
//    色/老化鳞片状归 3b 材质层）──
/** 谐波权重基线（低次主导；按 harmonics 序循环取用后归一） */
const BARK_RELIEF_WEIGHT_BASE = [0.42, 0.33, 0.25];
/** 相位游走正弦项频率（rad/m）/幅度（rad）——沿轴缓变游走分量 */
const BARK_RELIEF_WANDER_FREQ = 1.6;
const BARK_RELIEF_WANDER_AMP = 0.5;
/** 脊深呼吸（权重沿轴调制）频率（rad/m）/幅度——起伏深浅沿干交错（光滑基底 + 高游走
 *  短纹的浅浮雕交错读向；幅度工程设定） */
const BARK_RELIEF_BREATHE_FREQ = 2.4;
const BARK_RELIEF_BREATHE_AMP = 0.3;
/** 亚视觉幅度地板（米，峰值）：管起径 × amplitudeRatio < 此值 → 该管整体跳过起伏
 *  （近景不可辨的亚毫米层，兼免低径向段细枝上高次谐波混叠成无意义计算——碧桃
 *  amplitudeRatio 0.012 下起径 < 0.125m 的管（L2 以下细枝典型域）平滑发射，仅主干
 *  有效起伏（横纹带显于干——皮语言主体在材质层） */
const BARK_RELIEF_MIN_EFFECTIVE = 0.0015;

/** 管起点确定性相位源：位置 + 起径的 sin 散列（零 rng；同位同相位——确定性不破，
 *  跨 seed 因起径/站位差异自然去克隆——主干起点虽恒原点，r0 随 seed 变化） */
function barkReliefPhaseSeed(px: number, py: number, pz: number, r0: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + r0 * 53.71) * 43758.5453);
}

/** 单谐波沿轴缓变函数的常量系数（由管起点散列派生） */
interface ReliefHarmonic {
  /** 环向谐波数（整数——θ 周期性的来源） */
  k: number;
  /** 相位原点 */
  psi: number;
  /** 轴向游走率（±drift 域内确定性取值——碧桃 drift 10：横向皮孔短纹带的轴向快速
   *  断裂（轴向去相关 ≈2π/10 ≈ 0.63m——横纹 = 高频轴向去相关，vs 纵脊族低游走
   *  2.6–3.2 的反向取向）。速率值 = profile.barkRelief.drift） */
  driftRate: number;
  /** 游走正弦相位 */
  chi: number;
  /** 呼吸正弦相位 */
  omega: number;
  /** 权重基线（归一） */
  baseW: number;
}

/** 单环起伏预算：径向各 θ 位的位移与解析导数（顶点位置/法线共用；cos/sin 一并预算） */
interface ReliefRing {
  d: Float64Array;
  dTheta: Float64Array;
  dS: Float64Array;
  cos: Float64Array;
  sin: Float64Array;
}

/** 逐站点谐波沿轴相位/权重状态（emitTube 单管私有 scratch，避免逐环分配） */
interface ReliefPhaseScratch {
  phi: Float64Array;
  dPhi: Float64Array;
  w: Float64Array;
  dW: Float64Array;
}

/** 管谐波状态：harmonics 序 → 权重基线（循环取 BARK_RELIEF_WEIGHT_BASE 后归一）+
 *  相位/游走/呼吸系数（管起点散列派生的确定性纯函数，零 rng） */
function buildReliefHarmonics(origin: THREE.Vector3, r0: number, relief: BroadleafBarkRelief): ReliefHarmonic[] {
  const seed = barkReliefPhaseSeed(origin.x, origin.y, origin.z, r0);
  const raw = relief.harmonics.map((_, m) => BARK_RELIEF_WEIGHT_BASE[m % BARK_RELIEF_WEIGHT_BASE.length]!);
  const wSum = raw.reduce((sum, w) => sum + w, 0);
  return relief.harmonics.map((k, m) => ({
    k,
    psi: Math.PI * 2 * fract01(seed * (7.31 + 2.93 * m)),
    driftRate: relief.drift * (2 * fract01(seed * (3.77 + 1.71 * m)) - 1),
    chi: Math.PI * 2 * fract01(seed * (5.13 + 2.37 * m)),
    omega: Math.PI * 2 * fract01(seed * (9.29 + 3.17 * m)),
    baseW: raw[m]! / wSum,
  }));
}

/**
 * 填充单环起伏预算：d(θ,s) = A·Σₘ wₘ(s)·cos(kₘθ + φₘ(s))，A = amplitudeRatio × 环基准
 * 半径；d_θ/d_s 为解析导数（法线修正源）。φₘ(s) = ψₘ + driftₘ·s + wander 正弦项（碧桃
 * driftₘ ±10 rad/m——高游走短纹带）、wₘ(s) = baseWₘ·(1 + breathe 正弦项)（浅浮雕
 * 深浅呼吸）——均弧长 s 的缓变函数。amplitudeRatio ≤ 0（亚视觉地板跳过路径）时三数组
 * 清零——环 cos/sin 仍预算（发射共享）。
 */
function computeReliefRing(
  out: ReliefRing,
  scratch: ReliefPhaseScratch,
  radial: number,
  s: number,
  rBase: number,
  harmonics: ReliefHarmonic[],
  amplitudeRatio: number,
): void {
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    out.cos[j] = Math.cos(th);
    out.sin[j] = Math.sin(th);
  }
  if (amplitudeRatio <= 0) {
    out.d.fill(0);
    out.dTheta.fill(0);
    out.dS.fill(0);
    return;
  }
  const M = harmonics.length;
  for (let m = 0; m < M; m++) {
    const h = harmonics[m]!;
    const wanderArg = BARK_RELIEF_WANDER_FREQ * s + h.chi;
    const breatheArg = BARK_RELIEF_BREATHE_FREQ * s + h.omega;
    scratch.phi[m] = h.psi + h.driftRate * s + BARK_RELIEF_WANDER_AMP * Math.sin(wanderArg);
    scratch.dPhi[m] = h.driftRate + BARK_RELIEF_WANDER_AMP * BARK_RELIEF_WANDER_FREQ * Math.cos(wanderArg);
    scratch.w[m] = h.baseW * (1 + BARK_RELIEF_BREATHE_AMP * Math.sin(breatheArg));
    scratch.dW[m] = h.baseW * BARK_RELIEF_BREATHE_AMP * BARK_RELIEF_BREATHE_FREQ * Math.cos(breatheArg);
  }
  const A = amplitudeRatio * rBase;
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    let d = 0;
    let dTheta = 0;
    let dS = 0;
    for (let m = 0; m < M; m++) {
      const h = harmonics[m]!;
      const arg = h.k * th + scratch.phi[m]!;
      const ca = Math.cos(arg);
      const sa = Math.sin(arg);
      const w = scratch.w[m]!;
      d += w * ca;
      dTheta -= w * h.k * sa;
      dS += scratch.dW[m]! * ca - w * scratch.dPhi[m]! * sa;
    }
    out.d[j] = A * d;
    out.dTheta[j] = A * dTheta;
    out.dS[j] = A * dS;
  }
}

/**
 * 发射单个起伏管顶点：位置 = p + R·(cosθ·N + sinθ·B)（R = r + d——位移沿环向外向）；
 * 法线 = 参数面 X(θ,s) = C(s) + R·e(θ) 导数的解析修正：n ∝ e − (d_θ/R)·ē − d_s·T
 * （ē = −sinθ·N + cosθ·B；量纲：θ 的米制弧长 = R·dθ → 环向坡度 = d_θ/R，s 已是米 →
 * 轴向坡度 = d_s 直接使用不除 R；锥度项沿现状约定忽略——起伏坡度倾斜进法线、平滑
 * 外向、禁平面着色化）；uv 透传不变。
 */
function emitReliefVertex(
  sink: BarkSink,
  ring: ReliefRing,
  j: number,
  p: THREE.Vector3,
  n: THREE.Vector3,
  b: THREE.Vector3,
  t: THREE.Vector3,
  rBase: number,
  u: number,
  vT: number,
): void {
  const c = ring.cos[j]!;
  const s = ring.sin[j]!;
  const R = rBase + ring.d[j]!;
  const g = ring.dTheta[j]! / R; // 环向坡度（θ 米制弧长 = R·dθ → 除 R）
  const h = ring.dS[j]!; // 轴向坡度（s 已是米——不除 R）
  const nx = c + g * s;
  const ny = s - g * c;
  const nz = -h;
  const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
  sink.pos.push(p.x + (n.x * c + b.x * s) * R, p.y + (n.y * c + b.y * s) * R, p.z + (n.z * c + b.z * s) * R);
  sink.nrm.push(
    (nx * n.x + ny * b.x + nz * t.x) * inv,
    (nx * n.y + ny * b.y + nz * t.y) * inv,
    (nx * n.z + ny * b.z + nz * t.z) * inv,
  );
  sink.uv.push(u, vT);
}

/**
 * 锥度管发射：沿站点序列（points/radii 等长）平行传输标架，逐段发射外向绕制四边形
 * （三角形 (a0,b1,b0)/(a0,a1,b1)——右手系 (N,B,T) 下外向），uv = 环向 θ/2π × 累计弧长
 * （族先例：皮面 v = 弧长 × 0.5 ≤ ≈1.7（5.5m 级最长枝弧实测预期——组 0 皮材质私有域）。
 * 树皮近景微起伏：每环预算 ReliefRing（位移 + 导数 + cos/sin）后发射——同一环顶点跨
 * 相邻四边形复用同一预算值，wrap 位（j=radial−1 的 th1）直接取 j=0 的预算值，
 * 环向浮点级无缝（顶点位置差恰为 0）；拓扑/绕序/uv 与无起伏路径完全一致。
 */
function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
  vScale: number,
  relief: BroadleafBarkRelief,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));

  // 起伏预算流：逐管谐波状态（起点散列派生）+ 双环 ping-pong（环 A 沿段间传递复用）。
  // 亚视觉地板：起径 × 幅度比 < 1.5mm 的管（碧桃 0.012 幅度下 L2 以下细枝典型域）
  // 整体按 0 起伏发射——仅主干有效起伏（横纹带显于干，皮语言主体在材质层）
  const effectiveAmplitude =
    relief.amplitudeRatio * radii[0]! >= BARK_RELIEF_MIN_EFFECTIVE ? relief.amplitudeRatio : 0;
  const harmonics = buildReliefHarmonics(points[0]!, radii[0]!, relief);
  const scratch: ReliefPhaseScratch = {
    phi: new Float64Array(harmonics.length),
    dPhi: new Float64Array(harmonics.length),
    w: new Float64Array(harmonics.length),
    dW: new Float64Array(harmonics.length),
  };
  const makeRing = (): ReliefRing => ({
    d: new Float64Array(radial),
    dTheta: new Float64Array(radial),
    dS: new Float64Array(radial),
    cos: new Float64Array(radial),
    sin: new Float64Array(radial),
  });
  let ringA = makeRing();
  let ringB = makeRing();
  computeReliefRing(ringA, scratch, radial, arcs[0]!, radii[0]!, harmonics, effectiveAmplitude);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = arcs[i]! * vScale;
    const vB = arcs[i + 1]! * vScale;
    computeReliefRing(ringB, scratch, radial, arcs[i + 1]!, rB, harmonics, effectiveAmplitude);
    for (let j = 0; j < radial; j++) {
      const j1 = (j + 1) % radial; // wrap 位取 j=0 预算值——θ=2π ≡ 0 浮点级一致
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制——绕序与起伏无关，保持不变）
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringA, j1, pA, nA, bA, tA, rA, u1, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringB, j, pB, nB, bB, tB, rB, u0, vB);
    }
    const swap = ringA;
    ringA = ringB;
    ringB = swap;
  }
}

/** 主干底盖：封住从上方斜看进空心干身的可见洞；扇面 (c, V_j, V_{j+1})，法线 +Y。
 *  保持无起伏（近地视角不可见——树基 minY=0 贴地，盖沿与管壁首环的 ≤ 5mm 环形错位
 *  由地面遮挡；封洞功能不受影响）。 */
function emitBaseCapTri(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0); // 主干首站切向恒近 +Y（lean 幅度 ≤2.9°）
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, 0.5],
      [v0, 0.5 + 0.5 * Math.cos(th0), 0.5 + 0.5 * Math.sin(th0)],
      [v1, 0.5 + 0.5 * Math.cos(th1), 0.5 + 0.5 * Math.sin(th1)],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(tangent.x, tangent.y, tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

/** 卡角色判定（消费后映射——双卡 rng 恒等设计③；零 rng）：候选中心确定性散列 h 与
 *  preset 卡人口配比阈值比较——重瓣花卡（h < flowerFraction）/ 叶卡（h < flowerFraction
 *  + leafFraction）/ 裸枝（其余——default 冠缘参差读向；foliage 配比 0/1/0 恒叶卡） */
function roleOf(center: THREE.Vector3, flowerFraction: number, leafFraction: number): CardRole {
  const h = posHash(center.x, center.y, center.z, ROLE_SALT);
  if (h < flowerFraction) return 'flower';
  if (h < flowerFraction + leafFraction) return 'leaf';
  return 'bare';
}

// ── 卡发射（组 1——重瓣花卡 v∈[0,5.95] / 叶卡 v∈[6.0,6.97]；u = 逐卡相位恒值）──

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口）：**u = 逐卡相位
 * （candidate.rand，卡内 6 顶点同值——材质相位/变奏通道，不得当横向空间坐标用）**、
 * v = 沿卡长轴根 → 尖（花卡域 [0.0, 5.95] / 叶域 [6.0, 6.97]）。aLeafRand = rand；
 * aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——**重瓣花卡与叶卡同契约**〔卡组
 *  语义：花壳风动两层成立——贴枝短梗的颤幅档归 3b〕）。
 */
function emitCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  phase: number,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（贴枝列基端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；树顶卡 > 树底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, phase, vBase, bendRoot],
    [r1, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [r0, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [t0, phase, vTip, bendTip],
  ];
  for (const [v, u, vv, b] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(phase);
    bend.push(b);
  }
}

/**
 * Low 壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅（**卡
 * 语言比例在 Low 壳卡延续**——default 0.85 重瓣花 / foliage 0.28 披针叶中值）、高轴
 * UP × 半幅；六顶点卡 / uv u = 壳卡身份散列（逐卡恒值）/ v 域随 preset 走卡语言域
 * （default 花域 [0, 5.95] / foliage 叶域 [6.0, 6.97]——档间颜色语义与 High 卡组
 * 同卡同域）/ aLeafRand / aBend 契约与 High 卡同构（同公式同常数——档间风相位/摆幅
 * 语义一致）；卡面法线 = w × UP（水平——竖卡双面读向）。
 */
function emitShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  hw: number,
  vBase: number,
  vTip: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, vBase, vTip, hw);
}

/**
 * 贴枝花卡宽轴派生（**本资产核心差异——挂点语义 vs 散点，零 rng**）：
 * 宽轴（根边方向）= 所属簇切向（挂点枝切向 = 花列沿枝方向）的水平投影 h；近铅垂切向
 * （|h| < 1e-6）确定性回退 = posHash 散列方位（yedoensis 散列轴语法在回退位的延续）；
 * 法线 n = h × UP（水平），**朝外定向**（候选位自簇心外向侧 dot ≥ 0——花面朝冠外的
 * 贴枝侧生读向；vCardNrm 方案 A 重建的花面朝向基础）。
 */
function flowerCardAxis(
  center: THREE.Vector3,
  cluster: ClusterRecord,
): { h: THREE.Vector3; n: THREE.Vector3; fallback: boolean } {
  const h = new THREE.Vector3(cluster.dir.x, 0, cluster.dir.z);
  let fallback = false;
  if (h.lengthSq() < 1e-6) {
    // 近铅垂切向回退：posHash 散列方位（零 rng——确定性同 seed 同回退）
    const az = posHash(center.x, center.y, center.z, FLOWER_AXIS_SALT) * Math.PI * 2;
    h.set(Math.cos(az), 0, Math.sin(az));
    fallback = true;
  }
  h.normalize();
  const n = h.clone().cross(UP).normalize(); // 水平法线——竖卡双面读向 + 方案 A 重建前提
  const outward = new THREE.Vector3(center.x - cluster.center.x, 0, center.z - cluster.center.z);
  if (outward.lengthSq() > 1e-8 && n.dot(outward) < 0) n.negate(); // 朝外定向
  return { h, n, fallback };
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：主干（含根部 flare）→ 5 骨架枝 + 1 领导枝（L1）→ 逐级递归（L2×3 / L3×3 / L4×3 /
 * L5×2 末梢）；枝角/长度/粗度/曲率 rng 驱动（骨架枝起角 50–66° 对铅垂开张横展〔profile
 * 角域〕+ 干向挂点高度分级〔长度 ×1.08→×0.76 / 角度 +10…12°→−5…−7°——圆头开展档，
 * 平展圆头的冠基放张/顶部圆化〕+ **无拱起漂移**〔伞形专属语言不采用〕——平展圆头
 * 开张冠的结构成因，Spec §3「树冠宽广而平展」；领导枝 0.44 中庸偏弱续顶——平展顶由
 * 骨架链共构）。卡挂点：末两级枝梢簇空间（黄金角互生螺旋 K=10 候选）+ 通透过滤 +
 * **卡人口配比角色映射**（default = 重瓣花卡 0.95 / 零星叶 0.025 / 裸枝 0.025 +
 * 壳带地板 0.98；foliage = 叶卡满冠——PERSICA_CARD_POPULATIONS）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（花期淡红重瓣满壳相——**preset
 * 只进消费后映射与密度阈值，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildPersicaGeometry(
  rng: () => number,
  profile: BroadleafShapeProfile = PERSICA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: PersicaPresetId = 'default',
): PersicaGeometryResult {
  const lod = lodPlanFor(profile, level);
  const population = PERSICA_CARD_POPULATIONS[preset];
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全树形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = 5.3 + rng() * 0.4; // 形态参数域 5.3–5.7m（树高生产锚 3–8 m 域中值偏上 ≈5.5——FRPS「高3-8米」+ NC 15–25 ft + Bean's 20 ft 三源合域，slot-0 目标 ≈5.5 m；领导/骨架链复利外伸后涌现带见 asset 模块头实测；**Step 3c 探针回调记档**——profile 模块头「涌现校准预期记档」）
  const crownRadius = (totalHeight * profile.crownWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 冠幅半径 = 冠幅比驱动（含 ±6% 抖动）——预期涌现 w/h ≈ 1.0–1.2（cerasifera 近严格 ∝ 模型：cwr × 原型系数 1.25–2.0——profile crownWidthRatio 注释）
  const trunkBaseR = 0.15 + rng() * 0.04; // 根径 0.15–0.19m（DBH Unknown——工程设定，5.5m 级小乔木瘦干读向；cerasifera 6m 级同档 0.15–0.19）
  const trunkH = totalHeight * (0.48 + rng() * 0.06); // 干长份额 0.48–0.54（**开心形低位分枝首枝高换算的几何侧承载**：挂高段 0.40–0.64 × 本份额 ≈ 树高 0.19–0.35 ≈ 首枝 1.05–1.91m——公园观花桃低位大枝带；koe/cerasifera 同款换算，Step 3c 探针校准）
  const lean = randUnit(rng).multiplyScalar(jitter(rng, 0.05)); // 主干倾轴（≤2.9°——单干主导；垂枝碧桃域外）

  // ── 主干：14 环段锥度曲线（根部 flare 1.18×指数衰减 × 0.42 顶径锥度——家族常量）──
  const trunkPts: THREE.Vector3[] = [];
  const trunkRadii: number[] = [];
  const trunkTopR = trunkBaseR * 0.42;
  let dir = new THREE.Vector3(0, 1, 0).add(lean).normalize();
  let p = new THREE.Vector3(0, 0, 0);
  for (let i = 0; i <= profile.trunk.segs; i++) {
    const t = i / profile.trunk.segs;
    trunkPts.push(p.clone());
    const taper = trunkBaseR + (trunkTopR - trunkBaseR) * Math.pow(t, 0.85);
    const flare = 1 + 0.18 * Math.exp(-t * 7); // 根部张拉（轻度——家族常量）
    trunkRadii.push(Math.max(taper * flare, 0.01));
    if (i < profile.trunk.segs) {
      dir.add(randUnit(rng).multiplyScalar(profile.trunk.wander)).add(UP.clone().multiplyScalar(profile.trunk.upturn * 0.1)).normalize();
      p = p.clone().addScaledVector(dir, trunkH / profile.trunk.segs);
    }
  }
  emitTube(
    bark,
    thinStations(trunkPts, lod.stationStep[0]!),
    thinStations(trunkRadii, lod.stationStep[0]!),
    lod.radial[0]!,
    0.5,
    profile.barkRelief,
  );
  emitBaseCapTri(bark, trunkPts[0]!, trunkRadii[0]!, lod.radial[0]!);
  ctx.maxY = Math.max(ctx.maxY, trunkPts[trunkPts.length - 1]!.y);

  /** 主干半径插值（挂点处子枝起径连续源） */
  const trunkRadiusAt = (t: number): number => {
    const idx = t * profile.trunk.segs;
    const i = Math.min(profile.trunk.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(trunkRadii[i]!, trunkRadii[i + 1]!, idx - i);
  };
  const trunkPointAt = (t: number): THREE.Vector3 => {
    const idx = t * profile.trunk.segs;
    const i = Math.min(profile.trunk.segs - 1, Math.floor(idx));
    return trunkPts[i]!.clone().lerp(trunkPts[i + 1]!, idx - i);
  };

  // ── L1 骨架枝 ×5（起角 50–66° 对铅垂开张横展〔profile 角域〕+ 方位均分 + asymmetry
  //    散布抖动（散布互生——骨架排列 Unknown，Spec §6 域扩展记档）；挂高 0.40–0.64 干
  //    高段 span 0.24（开心形低位分枝）；rank 乘子承担环内势差 + 干向挂点高度分级
  //    SCAFFOLD_LENGTH_TAPER ×1.08→×0.76 + 角度梯度低枝 +10…12° 平展 / 高枝 −5…−7°
  //    圆头收拢——**无拱起漂移**〔SCAFFOLD_ARCH 伞形专属，平展圆头不采用〕）──
  const scaffoldCount = profile.scaffoldCount;
  const phase0 = rng() * Math.PI * 2;
  for (let i = 0; i < scaffoldCount; i++) {
    const rank = Math.min(i, profile.scaffoldRankLength.length - 1);
    const az = phase0 + (i / scaffoldCount) * Math.PI * 2 + jitter(rng, profile.asymmetry * 0.88); // 方位抖动 ±25°·(asymmetry/0.5)——互生散布
    const attachT = profile.scaffoldAttachMin + (i / scaffoldCount) * profile.scaffoldAttachSpan + jitter(rng, 0.06);
    // 干向挂点高度分级（平展圆头剪影）：挂点在挂高段内归一位置——低枝长且平展（冠基
    // 放张）/ 高枝短且收角（圆头收拢），确定性随 attachNorm 插值
    const attachNorm = THREE.MathUtils.clamp(
      (attachT - profile.scaffoldAttachMin) / Math.max(profile.scaffoldAttachSpan, 1e-4),
      0,
      1,
    );
    // 起角（对铅垂）→ 方向分量：水平 sin / 铅垂 cos；角度梯度：挂点低端平展
    // （+10…+12°——冠基放张）/ 高端收角（−5…−7°——圆头圆化收拢），确定性随 attachNorm 插值
    const tiltMin =
      profile.scaffoldAngleMin +
      THREE.MathUtils.lerp(SCAFFOLD_ANGLE_TAPER.minLow, SCAFFOLD_ANGLE_TAPER.minHigh, attachNorm);
    const tiltMax = Math.max(
      tiltMin + 2,
      profile.scaffoldAngleMax +
        THREE.MathUtils.lerp(SCAFFOLD_ANGLE_TAPER.maxLow, SCAFFOLD_ANGLE_TAPER.maxHigh, attachNorm),
    );
    const tilt = THREE.MathUtils.degToRad(tiltMin + rng() * (tiltMax - tiltMin));
    const conicalGrade = THREE.MathUtils.lerp(SCAFFOLD_LENGTH_TAPER[0], SCAFFOLD_LENGTH_TAPER[1], attachNorm);
    const length = crownRadius * profile.scaffoldRankLength[rank]! * (0.94 + rng() * 0.12) * conicalGrade;
    const attach = trunkPointAt(attachT);
    const dirH = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    const bDir = dirH.clone().multiplyScalar(Math.sin(tilt)).add(UP.clone().multiplyScalar(Math.cos(tilt))).normalize();
    const startR = trunkRadiusAt(attachT) * profile.scaffoldThickness * profile.scaffoldRankRadius[rank]!;
    growBranch(ctx, rng, profile, lod, 0, attach, bDir, length, startR, az);
    // 枝干通道②：骨架枝基段保护带（初方向直线近似——主干大枝进冠不被封死）
    ctx.channels.push(
      segOf(attach, attach.clone().addScaledVector(bDir, length * profile.channelLengthRatio), profile.channelRadius * profile.channelBranchScale),
    );
  }
  // ── L1 领导枝 ×1（中庸偏弱 0.44 续顶——平展顶由骨架链共构、领导不翻转树顶（T009.3
  //    警示安全带内）；leaderLengthRatio 表达强度，直立系数 0.92 为家族方法常量）──
  const leaderAz = rng() * Math.PI * 2;
  const leaderDir = new THREE.Vector3(Math.cos(leaderAz) * 0.4, 0.92, Math.sin(leaderAz) * 0.4).normalize();
  const leaderLen = (totalHeight - trunkH) * (profile.leaderLengthRatio + rng() * 0.08);
  const leaderAttach = trunkPointAt(0.98);
  const leaderProtectEnd = leaderAttach.clone().addScaledVector(leaderDir, leaderLen * profile.channelLengthRatio);
  growBranch(
    ctx,
    rng,
    profile,
    lod,
    0,
    leaderAttach,
    leaderDir,
    leaderLen,
    trunkRadiusAt(0.98) * 0.62,
    leaderAz,
  );
  // 枝干通道①：主干→领导枝保护段终点 = 连续中轴保护带（主干近直立 + 领导枝 0.92 直立，
  // 近共线直线近似）——主干大枝进冠不被封死；骨架枝基段保护带见上
  ctx.channels.push(segOf(new THREE.Vector3(0, 0, 0), leaderProtectEnd, profile.channelRadius));
  ctx.channels.push(segOf(leaderAttach, leaderProtectEnd, profile.channelRadius * profile.channelBranchScale));

  // ── 冠参考系（密度场判定基准）：中心/半高按 profile 比例 × 全树实际高，半径 = 冠幅生成参数 ──
  const treeTopY = ctx.maxY;
  const crownCenterY = treeTopY * profile.crownCenterRatio;
  const crownHalfH = treeTopY * profile.crownHeightRatio * 0.5;
  const crownR = crownRadius * 1.06; // 叶位径向外扩余量

  // ── 局部空腔（规则③）：rng 固定消费（每腔 4 次）——同 seed 同空腔 ──
  const voids: CavitySphere[] = [];
  for (let i = 0; i < profile.voidCount; i++) {
    const d = randUnit(rng); // 2 次
    const rr = profile.voidCenterBias * (0.25 + 0.75 * Math.sqrt(rng())); // 偏内分布
    const center = new THREE.Vector3(
      d.x * rr * crownR,
      crownCenterY + d.y * rr * crownHalfH * 0.8, // 垂直向压扁（冠形）
      d.z * rr * crownR,
    );
    voids.push({ center, radius: profile.voidRadiusMin + rng() * (profile.voidRadiusMax - profile.voidRadiusMin) });
  }

  // ── 冠内通透过滤：通道（硬）→ 空腔（硬）→ 密度场（rng 概率；每卡无条件消费 1 次——
  //    确定性；**default 壳带存活地板 = 密度场键控抬升**（q ≥ crownShellStart 时阈值
  //    max(密度场值, shellSurvivalFloor)——重瓣花壳近满布实现位；数据分支不回卷 rng：
  //    roll 每候选无条件恰 1 次消费，preset 只改阈值比较，消费次数与 preset 无关）──
  const survivors: CardCandidate[] = [];
  let channelRejects = 0;
  let voidRejects = 0;
  let gradientRejects = 0;
  const qCandidates = [0, 0, 0, 0, 0];
  const qSurvived = [0, 0, 0, 0, 0];
  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3） */
  const qOf = (c: THREE.Vector3): number => {
    const dy = (c.y - crownCenterY) / crownHalfH;
    const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
    const rShell = Math.max(shellFactor, 0.3) * crownR;
    return Math.hypot(c.x, c.z) / rShell;
  };
  for (const card of ctx.candidates) {
    const c = card.center;
    const qBucket = Math.min(4, Math.floor(qOf(c) / 0.2));
    qCandidates[qBucket]!++;
    const roll = rng(); // 无条件消费（消费次数与数据分支/preset 无关）
    let keep = true;
    if (keep) {
      for (const ch of ctx.channels) {
        if (distToSegmentSq(c.x, c.y, c.z, ch.ax, ch.ay, ch.az, ch.bx, ch.by, ch.bz) < ch.r2) {
          keep = false;
          channelRejects++;
          break;
        }
      }
    }
    if (keep) {
      for (const v of voids) {
        if (c.distanceToSquared(v.center) < v.radius * v.radius) {
          keep = false;
          voidRejects++;
          break;
        }
      }
    }
    if (keep) {
      // 内层密度衰减（规则②）：q = 冠内归一化径向深度（与 qOf 同口径）
      const q = qOf(c);
      let density: number;
      if (q >= profile.crownShellStart) density = 1;
      else if (q <= profile.crownCoreStart) density = profile.coreDensityFloor;
      else {
        density =
          profile.coreDensityFloor +
          (1 - profile.coreDensityFloor) *
            ((q - profile.crownCoreStart) / (profile.crownShellStart - profile.crownCoreStart));
      }
      const heightBias = 1 + profile.crownTopBias * ((c.y / treeTopY) * 2 - 1); // 冠顶偏置
      let threshold = profile.canopyDensity * density * heightBias;
      // default 壳带存活地板（重瓣花壳密度档——PERSICA_CARD_POPULATIONS 键控；foliage
      // floor 0 = 不抬升，家族密度场原值直行）
      if (population.shellSurvivalFloor > 0 && q >= profile.crownShellStart) {
        threshold = Math.max(threshold, population.shellSurvivalFloor);
      }
      if (roll >= Math.min(1, Math.max(0, threshold))) {
        keep = false;
        gradientRejects++;
      }
    }
    if (keep) {
      survivors.push(card);
      qSurvived[qBucket]!++;
    }
  }

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % every < keep——
  //    10 候选 6 张；通透过滤与角色映射对全候选照常执行 → Mid 存活卡 ⊂ High 存活卡
  //    逐位同位）；Low 壳卡模式不烘焙簇内卡（候选生成/通透过滤/角色映射已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 卡角色映射（消费后——确定性散列 + 配比阈值，零 rng；档间/卡间决策逐位同源）：
  //    重瓣花卡（v∈[0,5.95] 花域）+ 叶卡（v∈[6.0,6.97] 叶域）+ 裸枝（不发射——default
  //    冠缘参差读向）──
  let flowerCards = 0;
  let leafCards = 0;
  let bareCards = 0;
  for (const card of survivors) {
    const role = roleOf(card.center, population.flowerFraction, population.leafFraction);
    if (role === 'bare') bareCards++;
    else if (role === 'flower') flowerCards++;
    else leafCards++;
  }
  /** 烘焙过滤（Mid 掩码 × 角色 bare 剔除——bare 候选不进烘焙；两角色同掩码） */
  const bakedFlower: CardCandidate[] = [];
  const bakedLeaf: CardCandidate[] = [];
  for (const card of bakedCards) {
    const role = roleOf(card.center, population.flowerFraction, population.leafFraction);
    if (role === 'flower') bakedFlower.push(card);
    else if (role === 'leaf') bakedLeaf.push(card);
  }
  const bakedFlowerCards = bakedFlower.length;
  const bakedLeafCards = bakedLeaf.length;
  /** Low 壳卡账目归卡（preset 键控：default = 重瓣花壳（淡红满树远观）/ foliage = 叶壳
   *  （绿冠）——档间颜色语义与 High 卡组同卡同域；stats 归账与组 1 三角守恒一致） */
  const shellCardsCount = lod.shellCards ? ctx.clusters.length * LOW_SHELL_CARDS_PER_CLUSTER : 0;
  const statsFlowerCards = lod.shellCards ? (preset === 'foliage' ? 0 : shellCardsCount) : bakedFlowerCards;
  const statsLeafCards = lod.shellCards ? (preset === 'foliage' ? shellCardsCount : 0) : bakedLeafCards;

  // ── 簇账目：逐簇烘焙卡数（两角色合并）+ 逐烘焙卡簇内归一化半径（烘焙序对齐；Low 壳
  //    卡无簇内径向分布语义——r̂ 记壳面恒 1.0，账目长度与烘焙卡数的既有不变量延续）──
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  if (lod.shellCards) {
    clusterLeaves.fill(LOW_SHELL_CARDS_PER_CLUSTER);
  } else {
    for (const card of bakedCards) {
      if (roleOf(card.center, population.flowerFraction, population.leafFraction) === 'bare') continue; // bare 不入簇账
      clusterLeaves[card.clusterIndex]!++;
      cardRhat.push(card.rhat);
    }
  }

  // ── 卡烘焙（两段式：Y 域 → 冠内高度权重 aBend；Mid 的 Y 域取全存活集——与 High
  //    逐位同源，两档公共卡 aBend 恒等；Low 的 Y 域取簇心域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  if (lod.shellCards) {
    for (const cluster of ctx.clusters) {
      crownMinY = Math.min(crownMinY, cluster.center.y);
      crownMaxY = Math.max(crownMaxY, cluster.center.y);
    }
  } else {
    for (const card of survivors) {
      crownMinY = Math.min(crownMinY, card.center.y);
      crownMaxY = Math.max(crownMaxY, card.center.y);
    }
  }
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：逐保留簇交叉双竖卡——宽轴 = 簇切向水平投影 / 其水平垂直（任意
    //    水平方位至少一卡正面可读——确定性几何非 billboard）；**宽轴主卡 = 簇切向
    //    水平投影（贴枝朝向在 Low 主轴延续——与 High 重瓣花卡宽轴同源，档间姿态
    //    连续）**；簇位/簇半径与 High 同源，半幅吞并簇半径（LOW_SHELL_MARGIN）；
    //    比例与 v 域随 preset 走卡语言域（档间剪影/颜色语义按卡延续）──
    const ratio = preset === 'foliage' ? LOW_SHELL_RATIO_FOLIAGE : LOW_SHELL_RATIO_DEFAULT;
    const vBase = preset === 'foliage' ? LEAF_UV_V_BASE : FLOWER_UV_V_BASE;
    const vTip = preset === 'foliage' ? LEAF_UV_V_TIP : FLOWER_UV_V_TOP;
    for (const cluster of ctx.clusters) {
      const half = cluster.radius + LOW_SHELL_MARGIN;
      let h = cluster.dir.clone();
      h.y = 0; // 簇切向（挂点枝切向）水平投影
      if (h.lengthSq() < 1e-6) h.set(1, 0, 0); // 近铅垂切向的确定性回退
      h.normalize();
      const perp = new THREE.Vector3(-h.z, 0, h.x); // h × UP（水平垂直）
      const hw = THREE.MathUtils.clamp(
        (cluster.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
        0,
        1,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, h, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw, vBase, vTip,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, perp, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw, vBase, vTip,
      );
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
    }
  } else {
    // ── 重瓣花卡烘焙（v∈[0.0,5.95] 花域——**贴枝竖卡**：宽轴〔根边〕= 所属簇切向水平
    //    投影（花列沿枝贴生——挂点语义）、法线水平朝外（flowerCardAxis——方案 A 重建
    //    前提 + 花面朝冠外）、根边过候选中心、卡沿 UP 向上伸 height（竖直卡——满壳
    //    花墙覆盖效率沿用 yedoensis 先例）；卡宽 0.10–0.15 × 长 = 宽/0.85 冻结比例
    //    ——尺寸域 = PERSICA_FLOWER_CARD 消费后映射）──
    for (const card of bakedFlower) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width =
        PERSICA_FLOWER_CARD.cardWidthMin + card.widthU * PERSICA_FLOWER_CARD.cardWidthSpan;
      const height = width / FLOWER_CARD_RATIO; // 冻结比例 0.85（尺寸抖动仅缩放不改比例）
      const cluster = ctx.clusters[card.clusterIndex]!;
      const { h, n } = flowerCardAxis(card.center, cluster); // 贴枝宽轴 + 朝外法线（零 rng）
      const halfW = width / 2;
      // 根边（下缘）沿枝列过候选中心、卡向上伸 height——根边中点 = 通透过滤判定点
      // （候选中心——与叶卡「根边含中心」口径对齐；花贴枝列沿枝向上覆盖读向）
      const r0 = card.center.clone().addScaledVector(h, -halfW);
      const r1 = card.center.clone().addScaledVector(h, halfW);
      const t1 = r1.clone().addScaledVector(UP, height);
      const t0 = r0.clone().addScaledVector(UP, height);
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, FLOWER_UV_V_BASE, FLOWER_UV_V_TOP, hw);
    }
    // ── 叶卡烘焙（v∈[6.0,6.97] 叶域——族默认取向〔黄金角互生 + 平展 + 滚转〕；卡宽
    //    0.04–0.07 × 长/宽 3.0–4.3 = profile 契约域消费后映射（披针形——族内最长
    //    窄端；SDF 归材质层）；default 零星叶与 foliage 满冠叶同域同取向）──
    for (const card of bakedLeaf) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
      const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
      const half = width / 2;
      const r0 = card.center.clone().addScaledVector(card.leafSide, -half);
      const r1 = card.center.clone().addScaledVector(card.leafSide, half);
      const t0 = r0.clone().addScaledVector(card.leafDir, height);
      const t1 = r1.clone().addScaledVector(card.leafDir, height);
      const n = card.leafSide.clone().cross(card.leafDir).normalize();
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
    }
  }

  // ── minY 精确贴地：全树（皮+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < bark.pos.length; i += 3) minY = Math.min(minY, bark.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < bark.pos.length; i += 3) bark.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装：树皮（aLeafRand/aBend 恒 0——mergeGeometries 属性集一致）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const barkGeo = new THREE.BufferGeometry();
  barkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bark.pos), 3));
  barkGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bark.nrm), 3));
  barkGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bark.uv), 2));
  barkGeo.setAttribute('aLeafRand', mkAttr(new Array(bark.pos.length / 3).fill(0)));
  barkGeo.setAttribute('aBend', mkAttr(new Array(bark.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1——重瓣花卡入卡组）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_tree_persica 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      flowerCards: statsFlowerCards,
      flowerTriangles: statsFlowerCards * 2,
      leafCards: statsLeafCards,
      leafTriangles: statsLeafCards * 2,
      bareCards,
      preset,
      cardCandidates: ctx.candidates.length,
      channelRejects,
      voidRejects,
      gradientRejects,
      levelBranches: ctx.levelBranches,
      levelMeanStartRadius: ctx.levelBranches.map((n, i) => (n > 0 ? ctx.levelRadiusSum[i]! / n : 0)),
      crownCenterY,
      crownRadius: crownR,
      crownHalfHeight: crownHalfH,
      qCandidates,
      qSurvived,
      channels: ctx.channels.map((ch) => ({
        ax: ch.ax,
        ay: ch.ay,
        az: ch.az,
        bx: ch.bx,
        by: ch.by,
        bz: ch.bz,
        r: Math.sqrt(ch.r2),
      })),
      clusters: ctx.clusters.map((c) => ({
        level: c.level,
        attachX: c.attach.x,
        attachY: c.attach.y,
        attachZ: c.attach.z,
        cx: c.center.x,
        cy: c.center.y,
        cz: c.center.z,
        radius: c.radius,
        dirX: c.dir.x,
        dirY: c.dir.y,
        dirZ: c.dir.z,
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（20782 恒等——重瓣花卡入卡组后回归）、组 1 = 卡组
  // （三角 = 花 + 叶卡 × 2——守恒断言消费几何 groups，两先例同款口径）
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–4（L1–L5）；路径 = 起点方向 + 每步游走 + 上举/下垂偏置（碧桃
 * upturn 平展链 [0.07,0.04,0.01,−0.02,−0.04]——**单调递减低正→微负尾**：大枝开张
 * 斜上弱（L1–L2 低正）→ 中级平伸（L3 近零）→ 枝梢平展微垂（L4/L5 微负——「宽广而
 * 平展」的梢端摊平读向，Spec §3；**无拱起漂移**——伞形专属语言不采用）；起径 =
 * 父径 × profile.radiusRatio[level]、末径 = 起径 × profile.endRatio[level]；子枝挂点
 * 内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞——树皮微起伏幅度 ≈ 1.2% 局部半径，
 * ≪ 内埋余量，接缝安全不变）；末两级 = **双卡共用候选布置位**（簇空间 + K=10 候选
 * ——重瓣花卡/叶卡角色映射见主生成段）；通透过滤在收冠后统一执行，内层稀疏由密度
 * 场接管。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀（径向降段 + 站点隔 1 抽 1 + 未发射级跳过 emitTube）；簇决策/簇内候选生成/
 * 卡角色映射与档位、preset 均无关（角色映射零 rng、候选表驱动——发射省略不省略消费）。
 */
function growBranch(
  ctx: BuildCtx,
  rng: () => number,
  profile: BroadleafShapeProfile,
  lod: LodEmissionPlan,
  level: number,
  start: THREE.Vector3,
  dirIn: THREE.Vector3,
  length: number,
  startR: number,
  phase: number,
): void {
  const spec = profile.levels[level]!;
  const endR = Math.max(startR * profile.endRatio[level]!, 0.004);
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  let d = dirIn.clone().normalize();
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.015));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 上举/下垂偏置随 t 增强（upturn 平展链——L4/L5 微负 = 枝梢平展微垂；
      // 平展圆头无拱起漂移〔伞形专属〕——姿态由 upturn 链 + 游走 + 干向分级承载）
      d.add(UP.clone().multiplyScalar(spec.upturn * t * 0.5)).normalize();
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // 管发射按档位计划：未发射级（Mid L5 / Low L2–L5）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[level]) {
    emitTube(
      ctx.bark,
      thinStations(pts, lod.stationStep[1 + level]!),
      thinStations(radii, lod.stationStep[1 + level]!),
      lod.radial[1 + level]!,
      0.5,
      profile.barkRelief,
    );
  }
  ctx.levelBranches[level]!++;
  ctx.levelRadiusSum[level]! += startR;
  ctx.maxY = Math.max(ctx.maxY, pts[pts.length - 1]!.y);

  const radiusAt = (t: number): number => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
  };
  const pointAt = (t: number): THREE.Vector3 => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
  };

  // ── 双卡共用候选布置位（末两级 L4/L5）──
  // 簇空间（家族「枝梢驱动叶簇」的碧桃语义）：枝梢 → 簇空间（⊥ 枝切向平面）→
  // 黄金角互生螺旋 K=10 候选（花芽沿一年生枝密布〔Spec §4——冬芽两侧花芽的贴枝密布
  // 机制基础〕的簇位候选账——双卡共用同一候选流，角色与配比由 PERSICA_CARD_
  // POPULATIONS 键控）；**簇位即花位**（贴枝密布——簇半径 ≈ 花卡宽量级，profile）；
  // L4 外段 1 簇 / L5 沿途外段 + 枝端共 2 簇；簇间间隙 = 「簇只挂枝梢离散位 + 间距
  // 抑制」（拓扑相关处的父子/兄弟共位由簇级距离抑制保险，见下）
  const clusterCount = level === 3 ? profile.clustersL4 : level === 4 ? profile.clustersL5 : 0;
  if (clusterCount > 0) {
    const isL5 = level === 4;
    const inner = isL5 ? profile.clusterInnerStartL5 : profile.clusterInnerStartL4;
    const candidatesPerCluster = isL5 ? profile.clusterLeavesL5 : profile.clusterLeavesL4;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1），其余在外段均匀散布（+抖动）；单簇枝落外段中后部。
      //  生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（簇-枝梢生长关系；t 端点自动退化为单侧差分；
      //  **簇切向 = 贴枝花卡宽轴派生源**——见 flowerCardAxis）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 挂簇枝长比例上限 cap（rng 先消费再 cap——消费次数恒定；
      //  短枝梢簇随之缩小：簇尺度随枝条活力，且同枝两簇中心距 > 半径和——簇间间隙成立）
      const radius = Math.min(
        (profile.clusterRadiusMinL5 + rng() * profile.clusterRadiusSpanL5) *
          (isL5 ? 1 : profile.clusterRadiusScaleL4),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点沿簇方向前移（极近——簇坐枝梢稍前方，叶量越枝端）
      const center = attach.clone().addScaledVector(tangent, radius * profile.clusterForwardOffset);
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（父子/
      // 兄弟枝梢拓扑共位——后生成者让位）；簇位与候选 rng 仍无条件消费，消费次数与
      // 数据分支无关（确定性纪律）
      let kept = true;
      for (const k of ctx.clusters) {
        if (center.distanceTo(k.center) < profile.clusterMinSeparation * (radius + k.radius)) {
          kept = false;
          break;
        }
      }
      const clusterIndex = ctx.clusters.length;
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone() });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——互生平展摊开的簇平面，族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 互生螺旋方位：黄金角步进 + 抖动（「叶互生」族默认的簇内方位语言——φ_j =
        //  j×137.5° + 抖动）1 次
        const phi = j * GOLDEN_ANGLE + jitter(rng, 0.45);
        const wobble = randUnit(rng); // 2 次（互生自然不齐的弱球面抖动）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——卡位宽域平摊分布（簇心 = 枝梢位；
        // 壳位 = 重瓣花卡主布区〔花布满冠壳一年生枝 Spec §4〕与叶卡外密内疏的共用值）1 次
        const rhat =
          1 - profile.clusterShellBias + profile.clusterShellBias * Math.pow(rng(), profile.clusterShellGamma);
        // 互生偏移方向：簇平面辐射 + 沿枝向前倾（FORWARD_TILT）+ 弱抖动
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
          .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
          .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 叶卡尖方向：辐射外向 + 平展上举（族默认平展——PLANE_LIFT 0.10）
        const cardDir = offsetDir.clone().add(UP.clone().multiplyScalar(PLANE_LIFT)).normalize();
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = rng() * Math.PI; // 卡面滚转（取向随机——打散规则感；族默认沿用）1 次
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自枝梢节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关，调
        // clusterMinSeparation 等参数时候选随机流不重排——确定性纪律）；**存 u 值不落
        // 域**——重瓣花卡/叶卡尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：
        // 同一 u 值域改写，消费数与角色/preset 无关）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次（重瓣花卡冻结比例不消费此值——消费数不变）
        const rand = rng(); // 1 次（aLeafRand + uv.u 逐卡相位）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            leafDir: cardDir,
            leafSide: side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位——见 CardCandidate.emitOrdinal 注释）
          });
        }
      }
    }
  }

  // 子级递归（L5 末级无子）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level]!;
    for (let i = 0; i < plan.ts.length; i++) {
      const t = Math.min(1, plan.ts[i]! + jitter(rng, 0.05));
      const attach = pointAt(t);
      const attachR = radiusAt(t);
      const isTip = plan.ts[i] === 1.0;
      // 挂点父向（局部切向——侧枝混合用）
      const tTan = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = phase;
      if (isTip) {
        // 延伸枝：延续父向 + 轻微上扬与游走
        childDir = tTan.clone().add(UP.clone().multiplyScalar(0.18)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角均分展开（冠向四周填充 + 抖动；二级枝对一级枝张角——
        // branch_angle 度数 Unknown（「开张平展」定性 Verified，读向由 upturn 平展链 +
        // 干向分级承担），家族方法常量承载
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
          .add(UP.clone().multiplyScalar(0.2 + rng() * 0.35))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = profile.lengthRatioBase + rng() * profile.lengthRatioSpan + (level + 1) * 0.03; // 逐级长度衰减
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        level + 1,
        attach,
        childDir,
        length * lenRatio,
        attachR * profile.radiusRatio[level]!,
        childPhase,
      );
    }
  }
}
