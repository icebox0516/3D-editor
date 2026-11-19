/**
 * runtime/procedural/materials/facilityMaterials —— 设施资产 shader 级程序化材质（T002.4 阶段二；
 * T025.1 批 A 增补 rubber-mold 橡胶模压面——挡车器黑体/减速带黄黑段同配方不同底色；
 * T027.1 石材质语言首证增补 rock-grain / rock-moss——自然小物域首消费（景观石三卡）；
 * T027.2 树皮/断面木质语言增补 stump-bark / stump-bark-decayed / stump-face——自然小物
 * 域木本衍生残体首消费（树桩皮卡两配方 + 断面恒色共享配方）；
 * T027.3 河磨卵石光滑面增补 pebble-smooth / pebble-moss——野石散布语境首消费
 * （圆/次圆槽水磨面 + 野外阴湿语境上部苔被带；rock-grain 竖向侵蚀槽与河磨光滑
 * 读向矛盾 ⇒ 磨圆谱位分基面，见配方注释）；
 * T027.4 枯倒木增补 deadwood-bark-decayed——自然物域「直复用 + 新键」首例
 * （stump-bark / stump-face 跨资产直复用承证 + 倒木苔覆 u 域周向重力梯度带
 * 新键——覆位语境链第三数据点，见配方注释）；
 * T027.5 汀步石增补 stepping-grain / stepping-moss——自然小物域功能踏面首消费
 *   （rock-grain 直复用否决：竖向侵蚀槽 u×34/v×2.4 在汀步极坐标顶面帧读作
 *   放射纹 + fan 极点星爆、矮侧面无竖直侵蚀语境 ⇒ 分基面新键〔027.3 pebble
 *   读向矛盾先例同构〕；苔覆 = 踩踏排除带——覆位语境链第四数据点）；
 * T027.6 假山叠石增补 rockery-grain / rockery-moss——叠山多石复合结构首消费
 *   （rock-grain 直复用否决：竖向侵蚀槽 vnoise(u×34, v×2.4) 的 u 是空间环绕
 *   坐标，本资产 u = 缝场语义场（seam 距离），u×34 高频各向异性读作等缝距
 *   轮廓环〔iso-σ contour rings〕与黄石块面节理读向不符 ⇒ 分基面新键〔读向
 *   失真帧域第三次检验：柱面帧成立 → 极坐标帧失真 027.5 → 语义距离场帧失真〕；
 *   苔覆 = 缝场主导复合富集带——覆位语境链第五数据点，见配方注释）；
 * T028.1 廊架增补 timber-planed——建筑件域（architecture）材质面首消费（防腐木
 *   刨面 + 木油罩面；wood-slats 直复用否决：盒式六面帧上木纹读向随构件轴向
 *   混向〔柱 v 轴 / 梁凳 u 轴 / 格栅双轴互斥〕⇒ 物体法线面族分闸新键，见配方注释）；
 * T028.2 岗亭消费谱系直复用三键——建筑件域第二成员**零新键零注入**（Step 2 三
 *   裁定：paint-matte-fade 围护板喷漆〔裙板/上楣檐顶两槽同配方异底材共享
 *   program——镀锌板氟碳/烤漆做法域与牌面喷涂同构，竖直面帧 v=高度轴褪色
 *   成立；檐顶 ±Y 面褪色沿进深向 ±0.035 幅度消费距不可辨记档〕+
 *   metal-brush-pole 框架〔沙光/镀锌型材拉丝——角柱/窗棂/门梃 9/13 部件 v=
 *   长轴竖纹成立，3 窗台压条 + 1 门横杆横长窄条拉丝沿短轴 = 5cm 带高内非
 *   显性错向已知取舍，身份面零伤害〕+ cast-iron 底架〔接地构造层深色金属，
 *   浇铸斑语义偏移在 0.09m 贴地带不可读〕；玻璃半透 = plain 材质域内首例
 *   透明混合新位，质感承重面全在 uniform〔opacity/roughness/tint〕——最小集
 *   纪律不建配方键，见 asset_guard_booth 模块头）；
 * T028.3 配电柜消费谱系直复用三键——建筑件域第三成员**零新键零注入**（Step 2 四
 *   裁定：paint-matte-fade 板面喷塑〔静电粉末喷涂桔纹 Spec §5 与喷涂漆做法域
 *   同构——028.2 围护板直复用先例承接，消费者序 标识牌→岗亭→配电柜；柜体/门扇
 *   竖直面帧 v=高度轴日晒褪色成立，檐板 ±Y 面沿进深向 ±0.035 于 1.90m+ 高带
 *   消费距不可辨——028.2 檐顶同取舍记档〕+ grain-fine ×2 槽〔百叶暗背板/叶片/
 *   黑边衬底深色哑光涂装面 + 混凝土基座 C25 细骨料面——同配方异底材共享
 *   program；全各向同性零方向槽，百叶条数节奏由几何横条承载；rock-grain 直
 *   复用否决——竖向侵蚀槽为风化立石语言，0.25m 贴地窄带读作密集竖纹且无
 *   混凝土语境〕+ metal-brush-pole 五金〔竖把手 0.32m Y 长轴四侧面 v=Y 拉丝
 *   竖纹成立，锁芯块 3–5cm 小件拉丝方向非显性——028.1 螺栓 O-1 消费距极限
 *   同则〕；警示黄/牌面白 plain 不注入〔GB 2894 安全色块纯色读向——注入颗粒
 *   伤害标准安全色辨识，最小集纪律不建键，028.2 玻璃 plain 同则〕，见
 *   asset_power_cabinet 模块头）；
 * T028.4 亭消费谱系两直复用 + 新键 tile-course——建筑件域第四成员**一新增两复用**
 *   （Step 2 三裁定：木构组 timber-planed 直复用〔028.1 廊架键——碳化木亭柱梁
 *   Spec §5 木主域深棕红棕 Verified，盒式六面帧轴向混向面族分闸承接：柱 Y 长轴
 *   四侧面 v 竖纹 / 檐檩圆柱侧面沿轴纤维 / 角梁近竖直高度基 ±Y 面沿长轴 / 坐凳
 *   ±Y 面沿长轴全成立；椽头 0.11m 小件方向非显性——028.1 螺栓 O-1 消费距极限
 *   同则记档〕+ 宝顶组 grain-fine 直复用〔无釉哑光陶质微颗粒 = Spec #25「粗糙
 *   陶土质感」域；0.28m 小件中距顶点收束读向无方向性需求，各向同性安全
 *   ——消费者序 灯壳→垃圾桶翻盖板→配电柜百叶/基座→亭宝顶〕；瓦面组 **新键
 *   tile-course**〔grain-fine 否决——全各向同性零方向槽〔028.3 消费注释定位
 *   「条数节奏由几何横条承载」〕而瓦垄几何已裁归材质面〔Step 1 模块头〕⇒
 *   第一身份面瓦垄读向零承载；rock-grain 否决——竖向侵蚀槽方向恰同型但噪声
 *   破碎沟脊不可数 + facRockSoil 埋土暗带画在檐口语义错误；wood-slats 否决
 *   ——年轮环带横向条纹垂直于垄向 ⇒ 分基面新键〔帧域检验链第五案例〕；角部
 *   扇形放射由面片局部走向承载〔Step 1 冻结 uv 帧 + 声明〕，见配方注释〕）；
 * T028.5 花架连廊消费谱系两直复用——建筑件域第五成员**零新键零注入**（Step 2
 *   两裁定：木面组 67 部件 timber-planed 直复用〔消费者序 廊架→亭木构→连廊
 *   ——Spec §5 防腐木主调沿承 Verified + 任务书身份①「廊架构件语言直线复用」
 *   的材质侧承证；盒式六面帧面族分闸在连廊构件上成立位与廊架同构：柱列竖纹
 *   〔10 柱 Y 长轴四侧面 along=v=Y——中距第一木面身份承重，柱截面 150² 同值〕
 *   + 纵梁顶/坐凳坐面 ±Y 面沿长轴 along=u=X〔近距承重面，纵梁 16m 归一纤维
 *   色区 ~2m 档跨件折衷记档——廊架 6.5m 梁同则〕；取舍位同型：格栅各面横纹
 *   细理〔±Y 面单部件双面族轴向互斥——028.1 分闸记档原文同则〕/ 梁凳侧面
 *   0.1–0.45m 低高度带竖纹细理 / 端面端理小件；**梁位谱位差新失真位记档**
 *   ——廊架主梁长轴 X 在 ±Y 面 u 位成立，连廊横梁（每柱线横向跨廊宽）长轴
 *   Z 落 v ⇒ 顶/底面木纹横过梁宽 0.07m 窄带：三道纵梁叠盖 + 格栅层上方遮挡
 *   （缝隙瞥见档）+ 消费距 ≥3m 物理视觉极限——028.1 螺栓 O-1 同则，不为
 *   小件面破坏跨成员共享 program 建新键；梁位语义位移（长轴通长↔每柱线
 *   横向）= 契约 Beam 组第五消费者读向的材质侧对应〕+ 金属组 metal-brush-pole
 *   廊架同值直复用〔#9aa0a6/0.85/0.4 逐位一致——螺栓轴向 X vs 廊架轴向 Z =
 *   沿轴拉丝语义同构位移位，Φ12mm 小件方向非显性 O-1 同则；消费者序
 *   路灯杆→标识牌柱→岗亭框架→配电柜五金→廊架螺栓→连廊螺栓〕，见
 *   asset_pergola_corridor 模块头）；
 * T028.6 景观桥消费谱系一新增一直复用——建筑件域第六成员**一新增两槽一直复用**
 *   （Step 2 两裁定：桥身石面组〔桥身 Extrude + 拱圈块石 ×17 部件〕**新键
 *   stone-course**〔rock-grain 否决：竖向侵蚀槽为风化立石语言〔028.3/028.5/
 *   028.6 假山三连否决先例〕+ 帧域双失真——ROCK 段设计帧「u 环绕/v 全高归一」
 *   vs 桥身 Extrude WorldUVGenerator 世界米尺度帧，u×34 在世界域 = 34 周期/m
 *   密集竖纹 + facRockSoil 基部暗带画在拱脚贴水位语义错误 ⇒ 分基面新键——帧域
 *   检验链第六案例〔世界尺度帧〕；tile-course 否决：构造周期律族内方向互异
 *   〔瓦垄沿 u 檐口向 ↔ 条石 bed joint 沿 v 水平行〕；grain-fine 否决〔组 0〕：
 *   零方向槽不能承载侧墙条石层理第一读向〕+ 石栏杆组〔64 部件〕**grain-fine
 *   直复用**〔细料石机切微颗粒——做法域中性键第五消费者：灯壳→翻盖板→配电柜
 *   百叶/基座→亭宝顶→桥石栏杆〕，见 asset_garden_bridge 模块头与配方注释）；
 * T028.7 景墙消费谱系直复用 grain-fine ×2 材质——建筑件域第七成员**零新键零
 *   注入**（Step 2 两裁定，2026-11-07：墙面组〔墙身 Extrude 贯通洞 + 漏窗外框
 *   ×4 + 直棂 ×5 = 10 部件 140 tri〕grain-fine 直复用〔白粉墙粉刷抹面 =
 *   石灰/纸筋灰细腻矿物基面——各向同性橘皮微起伏 + 白噪微点与抹面细麻点
 *   同构；做法域同构位 = 028.3 配电柜 C25 混凝土细骨料基座（同为细腻矿物
 *   基面）+ 028.4 亭宝顶/028.6 桥细料石栏杆（小件微颗粒）——消费者序第六
 *   资产：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙墙面；**帧域
 *   检验**——墙身 Extrude WorldUVGenerator 世界米帧（盖面 (x,y) 米尺度，90×
 *   vnoise ≈ 1.1cm 微起伏 = 抹面麻点档）与框/棂 Box 0–1 副域混合帧均帧安全
 *   （grain-fine 各向同性零方向槽 = 帧安全先例 028.3 百叶/基座——帧域检验
 *   链无失真位）；**stone-course 直复用否决**〔任务书裁决位 8 候选①〕——
 *   主卡白粉墙 = 抹灰盖缝做法（#26「M5 砂浆砌筑标砖 + 双面抹灰」——砌缝被
 *   面层覆盖无外露 bed joint 读向）+ 副卡芝麻灰 = 大板拼贴**密缝**干挂
 *   （[22]「尽量大板拼贴，密缝干挂石材」缝不显）⇒ 两卡皆无外露砌筑条纹
 *   语义 + 同组混合帧上 bed joint 行落在 Box 0–1 副域漏窗构件（P1 堆塑白
 *   粉刷构件）语义错误；**砖缝新键否决**〔任务书裁决位 8 候选②〕——砖域
 *   卡未建（Spec #31 第三色读向不建卡）+ 砖缝被抹灰覆盖无消费面；rock-grain
 *   否决——风化立石语言（三连否决先例）+ 世界米帧失真（u×34 = 34 周期/m，
 *   4m 墙面 130+ 条高频竖纹）；plain 否决——粉刷抹面微起伏是近距现实语义
 *   （非 028.3 警示黄 GB 2894 安全色纯色位特例）；芝麻灰贴面大板拼贴细缝
 *   不表达记档——密缝 1–2mm 消费距 ≥3m 不可辨（028.1 螺栓 O-1 同则）；白粉
 *   墙中低频陈旧斑（雨渍/风化）不表达记档——素面档「粉壁为纸」纯净画布
 *   语义（§7 面层轴素面端），陈旧化归变体轴〕+ 横带组〔勒脚基座 + 出挑
 *   压顶 24 tri〕grain-fine 同键异底材共享 program〔混凝土勒脚/压顶带 =
 *   C25 细骨料面 028.3 基座做法域先例；底色 #4d5052/0.85 vs 墙面 <色卡>/
 *   0.9 Step 1 冻结微差——028.6 桥 0.85/0.8 同型〕——墙变带不变 D44 #1
 *   建筑件第七例（preset 只改 0 组墙面底色，跨卡共享 program programs
 *   零增；028.3 板变框不变/028.4 瓦变木不变/028.5 木变栓不变/028.6 全石
 *   退化态后回归恒定横带态），见 asset_garden_wall 模块头）；
 * T028.8 入口门架消费谱系一换键一直复用一 plain——建筑件域第八成员**零
 *   新键**（Step 2 三裁定，2026-11-08：金属涂装组〔柱身 ×2 + 门楣横板
 *   36 tri〕paint-matte-fade 直复用〔氟碳喷涂铝单板 Spec §5 现代主调与
 *   喷涂漆/静电粉末喷涂做法域同构——028.2 围护板/028.3 板面先例链第四
 *   消费者：标识牌→岗亭→配电柜→门架；橘皮颗粒 + 轻日晒褪色承载氟碳三涂
 *   面；盒式六面帧 v=高度轴成立位——柱身四侧面/门楣 ±Z 大面（第一身份
 *   面）竖直褪色成立，楣 ±Y 顶底面沿进深向 ±0.035 于 4.0m+ 高带消费距
 *   不可辨（028.2 檐顶/028.3 檐板同取舍记档）；metal-brush-pole 否决——
 *   拉丝沿 v 长轴，柱身成立而门楣横板 ±Z 大面读作竖向拉丝与横楣轴向 X
 *   相反 + 氟碳喷涂非拉丝饰面做法域；grain-fine 占位否决——各向同性无
 *   褪色层，大面日晒褪色为喷涂漆谱系键第一身份层（028.3 板面同构位）〕+
 *   深色结构组〔柱础 ×2 + 楣顶收边 36 tri〕grain-fine 直复用保持〔深色
 *   哑光涂装微颗粒 028.3 百叶暗背板/黑边衬底做法域同构——柱础 0.25m 矮
 *   带 + 收边 0.06m 薄板小件面各向同性帧安全；消费者序第七资产：灯壳→
 *   翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆→景墙墙面/横带→门架深色
 *   结构〕+ 标识牌位组〔牌板 12 tri〕plain 不注入〔028.3 牌面白同则——
 *   标识面纯色读向，文字/LOGO 承载位色带纯色辨识承重，最小集纪律不占
 *   program 槽〕——柱楣变硷边不变 D44 #1 建筑件第八例（preset 只改 0 组
 *   涂装底色，跨卡共享 program），见 asset_entrance_gate 模块头）。
 *
 * 技术路线：纯 onBeforeCompile 注入（L2）——MeshStandardMaterial 不换血，保留
 *   InstancedMesh 合批（instanceMatrix）、instanceColor 变体乘算（three r186 通路：
 *   fragment 侧 instancingColor → define USE_COLOR → <color_fragment> 的 diffuse × vColor）、
 *   内建 PBR 光照/阴影/雾/色调映射。零纹理资源（无 DataTexture/map），材质 dispose
 *   无遗留可释放物；零 uniform（配方常量烘进 GLSL），渲染循环零额外开销。
 *
 * 注入结构（静态确定性：同 uv 同输出，无时间动画）：
 *   - material.defines.USE_UV 打开 three 内建 vUv 通路（无贴图材质默认不带该 define）；
 *   - 片元 <common> 后追加公共噪声库（facilityGlsl.ts，单一来源）；
 *   - 片元 <map_fragment> 后注入配方主体：计算三个调制量——facColorMul(vec3) /
 *     facRoughDelta(float) / facMetalDelta(float)，只做明度/细节调制，随即乘回
 *     diffuseColor.rgb。注入点位于 <color_fragment> 之前且绝不触碰该 chunk——
 *     vColor 变体乘算链完整，木纹/磨损等细节被色相变体按分量叠加（乘法交换）；
 *   - 片元 <roughnessmap_fragment> / <metalnessmap_fragment> 后把 delta 加回并 clamp；
 *   - 需要区分端面/侧面的配方（旋压件）额外顶点注入物体空间法线 varying vFacNormal
 *     （<beginnormal_vertex> 后取 objectNormal，实例矩阵不影响物体空间属性）。
 *
 * 纹理域契约：部件默认几何展开——Box 每面 uv 0–1（pz 面 v=1 在几何上方），
 *   圆柱 u=环绕一周、v=高度（v=1 在顶端）。配方统一按「v = 长度/高度轴」设计
 *   条纹方向；已知取舍：横长盒件的 ±Y 面条纹方向随 u 轴旋转（如长椅纵梁顶面，
 *   视线不可达，不做轴向检测）。
 *
 * 性能：每配方主体 ≤ 6× hash21 等效成本（≈2 次 vnoise + 若干 hash，无循环/分支/
 *   纹理采样）；customProgramCacheKey 按配方区分（默认键 = onBeforeCompile.toString()
 *   无法区分不同闭包烘进的常量，不写会串 program）——同配方跨资产/跨材质共享
 *   同一 program（底材 color/roughness/metalness 差异走材质 uniform，不占 program）。
 *
 * 边界：工厂每次调用 new 全部材质（所有权随调用移交调用方，ProceduralSourceCache
 *   会 dispose，禁止模块级共享）；注入点缺失即抛错（onBeforeCompile 首次渲染前
 *   暴雷，不留静默失效）；不替换/删除任何原生 chunk（原句保留后追加）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from './facilityGlsl';

/** 设施材质配方：一次 onBeforeCompile 注入的完整描述 */
interface FacilityPattern {
  /** program 缓存键（同配方同键 ⇒ 多材质共享一个编译 program） */
  readonly key: string;
  /** 配方主体：写 facColorMul / facRoughDelta / facMetalDelta（引擎负责声明与回收） */
  readonly body: string;
  /** true = 顶点注入物体空间法线 varying vFacNormal（端面/侧面区分） */
  readonly objectNormal?: boolean;
}

/** 设施材质底材参数（阶段一参数化底材即接口，注入只在其上叠加细节） */
export interface FacilityBaseParams {
  color: THREE.ColorRepresentation;
  metalness: number;
  roughness: number;
}

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`facility 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 把配方注入 MeshStandardMaterial（defines + onBeforeCompile + program 缓存键） */
function injectFacilityPattern(material: THREE.MeshStandardMaterial, pattern: FacilityPattern): THREE.MeshStandardMaterial {
  material.defines = { USE_UV: '' }; // 无贴图材质默认无 USE_UV —— 程序化采样需显式打开 vUv 通路
  material.onBeforeCompile = (shader) => {
    const prefix = `// facility-pattern:${pattern.key}\n${pattern.objectNormal ? 'varying vec3 vFacNormal;\n' : ''}${FACILITY_GLSL_NOISE}`;
    shader.fragmentShader = replaceOnce(shader.fragmentShader, '#include <common>', `#include <common>\n${prefix}`);
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
// facility-pattern:${pattern.key} (luminance/detail modulation only; native color chunk untouched)
vec3 facColorMul = vec3(1.0);
float facRoughDelta = 0.0;
float facMetalDelta = 0.0;
{
${pattern.body}
}
diffuseColor.rgb *= facColorMul;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor + facRoughDelta, 0.05, 1.0);`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <metalnessmap_fragment>',
      `#include <metalnessmap_fragment>
metalnessFactor = clamp(metalnessFactor + facMetalDelta, 0.0, 1.0);`,
    );
    if (pattern.objectNormal) {
      shader.vertexShader = replaceOnce(shader.vertexShader, '#include <common>', '#include <common>\nvarying vec3 vFacNormal;');
      shader.vertexShader = replaceOnce(
        shader.vertexShader,
        '#include <beginnormal_vertex>',
        '#include <beginnormal_vertex>\nvFacNormal = objectNormal;',
      );
    }
  };
  material.customProgramCacheKey = () => `facility:${pattern.key}`; // 默认键无法区分闭包常量，必写防串 program
  return material;
}

// ── 配方（GLSL 域：vUv；物体法线配方另有 vFacNormal）──────────────

/** 木板条（长椅）：v 轴年轮环带（fbm 域扭曲）+ 沿 u 纤维细条 + 板间色差（板 uv 烘偏移错域） */
const PATTERN_WOOD: FacilityPattern = {
  key: 'wood-slats',
  body: /* glsl */ `
// growth rings across v (fbm-warped) + fiber streaks along u; per-slat tint via asset-baked uv shift
float facWoodWarp = facFbm2(vUv * vec2(2.1, 1.4)) * 1.4 + facVnoise(vec2(vUv.x * 2.4, 5.2)) * 1.1;
float facWoodRingTri = abs(fract(vUv.y * 9.0 + facWoodWarp) * 2.0 - 1.0);
float facWoodRing = 0.68 + 0.32 * facWoodRingTri * facWoodRingTri;
float facWoodFiber = facVnoise(vec2(vUv.x * 7.0, vUv.y * 96.0));
float facWoodTint = facVnoise(vUv * 0.8 + vec2(13.7, 4.1));
facColorMul = facWoodRing * (0.96 + 0.08 * facWoodFiber) * mix(vec3(0.90, 0.84, 0.78), vec3(1.10, 1.04, 0.94), facWoodTint);
facRoughDelta = (1.0 - facWoodRing) * 0.09 + (facWoodFiber - 0.5) * 0.07;`,
};

/** 杆件金属（路灯/标识牌）：沿长度（v）各向异性拉丝糙度条纹 + 微磨砂颗粒 */
const PATTERN_POLE_METAL: FacilityPattern = {
  key: 'metal-brush-pole',
  body: /* glsl */ `
// brushed metal: anisotropic roughness streaks along the length axis (v) + micro matte grain
float facBrushLine = facVnoise(vec2(vUv.x * 72.0, vUv.y * 2.2));
float facBrushMicro = facHash21(vUv * 613.0);
facColorMul = vec3(0.985 + 0.03 * (facBrushLine - 0.5) + 0.02 * (facBrushMicro - 0.5));
facRoughDelta = (facBrushLine - 0.5) * 0.16 + (facBrushMicro - 0.5) * 0.05;`,
};

/** 框架金属（长椅腿架）：拉丝 + 面缘窄带磨损（噪声破碎斑 → 微提亮降糙，棱线常被磨蹭） */
const PATTERN_FRAME_METAL_WORN: FacilityPattern = {
  key: 'metal-brush-worn',
  body: /* glsl */ `
// brushed frame metal + rubbed edges: uv-edge band gated by broken noise -> brighter, lower roughness
float facBrushLine = facVnoise(vec2(vUv.x * 72.0, vUv.y * 2.2));
float facBrushMicro = facHash21(vUv * 613.0);
float facWearEdgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
float facWear = (1.0 - smoothstep(0.015, 0.09, facWearEdgeDist)) * smoothstep(0.36, 0.74, facVnoise(vUv * vec2(23.0, 46.0)));
facColorMul = vec3(0.985 + 0.03 * (facBrushLine - 0.5) + 0.02 * (facBrushMicro - 0.5) + facWear * 0.14);
facRoughDelta = (facBrushLine - 0.5) * 0.14 + (facBrushMicro - 0.5) * 0.05 - facWear * 0.18;`,
};

/** 桶身金属漆（垃圾桶）：漆面斑驳 + 竖向使用划痕（露亮金属）+ v 缘接触暗带（竖棱/桶沿 AO 感） */
const PATTERN_BIN_SHELL: FacilityPattern = {
  key: 'paint-bin-shell',
  body: /* glsl */ `
// painted shell: mottled paint + vertical usage scratches (exposed bright metal) + contact dark band at v rims
float facPatch = facFbm2(vUv * vec2(3.2, 1.9));
float facScratch = smoothstep(0.66, 0.9, facVnoise(vec2(vUv.x * 46.0, vUv.y * 3.4)));
float facContact = (1.0 - smoothstep(0.0, 0.14, min(vUv.y, 1.0 - vUv.y))) * 0.2;
facColorMul = vec3((0.92 + 0.16 * facPatch + facScratch * 0.3) * (1.0 - facContact));
facRoughDelta = (facPatch - 0.5) * 0.16 - facScratch * 0.12 + facContact * 0.3;`,
};

/** 旋压盖件金属（垃圾桶盖）：侧面环向细纹；端面（|ny|≈1）径向同心环——车削纹理 */
const PATTERN_LID_LATHE: FacilityPattern = {
  key: 'metal-lathe-lid',
  objectNormal: true,
  body: /* glsl */ `
// lathe-turned lid: circumferential lines on the side; concentric rings on end caps (object-normal gated)
float facLatheSide = facVnoise(vec2(vUv.x * 2.6, vUv.y * 64.0));
float facLatheCap = facVnoise(vec2(length(vUv - 0.5) * 80.0, 3.7));
float facLathe = mix(facLatheSide, facLatheCap, step(0.8, abs(vFacNormal.y)));
float facLatheMicro = facHash21(vUv * 631.0);
facColorMul = vec3(0.99 + 0.06 * (facLathe - 0.5) + 0.02 * (facLatheMicro - 0.5));
facRoughDelta = (facLathe - 0.5) * 0.15 + (facLatheMicro - 0.5) * 0.05;`,
};

/** 细颗粒（灯壳塑料/投口翻盖板）：橘皮微起伏（中频）+ 白噪微点（高频） */
const PATTERN_FINE_SPECKLE: FacilityPattern = {
  key: 'grain-fine',
  body: /* glsl */ `
// fine grain: orange-peel micro relief (mid freq) + white-noise specks (high freq)
float facPeel = facVnoise(vUv * 90.0);
float facSpeck = facHash21(vUv * 640.0);
facColorMul = vec3(0.985 + 0.03 * (facPeel - 0.5) + 0.02 * (facSpeck - 0.5));
facRoughDelta = (facPeel - 0.5) * 0.1 + (facSpeck - 0.5) * 0.06;`,
};

/** 边缘磨损漆（消防栓红漆）：v 缘（凸筋端面/栓口端面）破碎磨损露暗金属底 + 漆面细颗粒。
 *  幅度域校准（T034 质量审计观感位 R-asset_hydrant-2，2026-11-17）：初版温和档
 *  经 A/B 同机位像素取证——差分 1,020px = 0.14% 全幅、幅度 ≤60/255、VLM「肉眼可辨
 *  但对比度偏弱/差异较微妙」⇒ 磨损暗化/金属度升/糙度降三幅度统一 +30%（0.45→
 *  0.58 / 0.28→0.36 / 0.10→0.13——timber-planed 028.1 幅度域校准同则）；分布位
 *  零变化（v 缘带 smoothstep(0.02,0.16) + 破碎门控 smoothstep(0.42,0.72) 原值
 *  保持）——03 逆光帧「无大面积剥落（范围控制合格）」验收读向不变，仅逐斑深度
 *  增强；结构/成本零变化。 */
const PATTERN_EDGE_WORN_PAINT: FacilityPattern = {
  key: 'paint-edge-worn',
  body: /* glsl */ `
// painted hydrant: broken wear at v rims (bevel/outlet ends -> dark bare metal, higher metalness) + paint grain
float facPaintEdge = 1.0 - smoothstep(0.02, 0.16, min(vUv.y, 1.0 - vUv.y));
float facPaintWear = facPaintEdge * smoothstep(0.42, 0.72, facFbm2(vUv * vec2(5.0, 11.0)));
float facPaintGrain = facHash21(vUv * 580.0);
facColorMul = vec3((0.93 + 0.07 * facPaintGrain) * (1.0 - facPaintWear * 0.58));
facRoughDelta = (facPaintGrain - 0.5) * 0.07 - facPaintWear * 0.13;
facMetalDelta = facPaintWear * 0.36;`,
};

/** 铸铁（消防栓底座）：粗砂高频颗粒（调糙为主）+ 低频浇铸色斑 */
const PATTERN_CAST_IRON: FacilityPattern = {
  key: 'cast-iron',
  body: /* glsl */ `
// cast iron: coarse sand-grain specks (roughness driven) + low-freq casting mottle
float facSand = facHash21(vUv * 340.0);
float facMottle = facVnoise(vUv * vec2(4.0, 2.6));
facColorMul = vec3(0.9 + 0.1 * facMottle + 0.08 * (facSand - 0.5));
facRoughDelta = (facSand - 0.5) * 0.22 + (facMottle - 0.5) * 0.1;`,
};

/** 哑光褪色漆（标识牌面）：橘皮颗粒 + 极轻日晒褪色（v 向梯度 + 低频褪色斑） */
const PATTERN_MATTE_PAINT: FacilityPattern = {
  key: 'paint-matte-fade',
  body: /* glsl */ `
// matte paint: orange-peel grain + faint sun-fade gradient along v + low-freq fade patches
float facFade = (vUv.y - 0.5) * 0.07 + (facVnoise(vUv * vec2(2.8, 1.6)) - 0.5) * 0.05;
float facPeel = facVnoise(vUv * vec2(70.0, 40.0));
float facSpeck = facHash21(vUv * 590.0);
facColorMul = (1.0 + facFade) * vec3(0.97 + 0.03 * facPeel + 0.02 * (facSpeck - 0.5));
facRoughDelta = (facPeel - 0.5) * 0.08 + (facSpeck - 0.5) * 0.05;`,
};

/** 橡胶模压件（挡车器黑体/减速带黄黑段）：中低频模压色斑（胶料不匀的柔和明度斑块）+ 细颗粒哑光
 *  起伏（散布件远观为主——颗粒幅度收小，近观成立、远观不噪）；成本 4× hash21 等效（1× vnoise + 1× hash） */
const PATTERN_RUBBER_MOLD: FacilityPattern = {
  key: 'rubber-mold',
  body: /* glsl */ `
// molded rubber: soft mid/low-freq compound mottle (luminance patches) + fine matte grain (roughness-led, distance-stable)
float facRubberMottle = facVnoise(vUv * vec2(2.4, 1.5));
float facRubberGrain = facHash21(vUv * 520.0);
facColorMul = vec3(0.94 + 0.09 * facRubberMottle + 0.025 * (facRubberGrain - 0.5));
facRoughDelta = (facRubberGrain - 0.5) * 0.07 + (facRubberMottle - 0.5) * 0.05;`,
};

/** 石面粗面公共段（rock-grain / rock-moss 共用主体——单源定义避免两配方间复制漂移）：
 *  中低频矿物色斑 + 竖向侵蚀槽（沿 v 高度轴的风化水流痕——u 高频/v 低频各向异性）+
 *  粗颗粒哑光起伏（糙度主导）+ 基部土接壤微暗带（v 低端接地变暗——埋深语义的材质侧呼应）。
 *  u 缝容忍（u=方位角环绕单缝——bollard 柱体圆柱 u 缝同则）；零法线调制——棱槽棱面感
 *  由几何 flatShading 承担，配方可叠粗面不叠棱面（Spec §4 基面光泽：哑光—蜡状谱）。 */
const ROCK_SURFACE_GLSL = /* glsl */ `
// shared stone surface: mid/low-freq mineral mottle + vertical erosion runnels along v + coarse matte grain + soil-contact base darkening
float facRockMottle = facVnoise(vUv * vec2(3.6, 2.4));
float facRockStreak = facVnoise(vec2(vUv.x * 34.0, vUv.y * 2.4));
float facRockLine = smoothstep(0.30, 0.62, facRockStreak); // runnel(0)/ridge(1) vertical striping
float facRockGrain = facHash21(vUv * 460.0);
float facRockSoil = 1.0 - 0.07 * (1.0 - smoothstep(0.04, 0.30, vUv.y)); // darkening toward the buried base end
float facRockLum = (0.90 + 0.15 * facRockMottle - 0.08 * (1.0 - facRockLine)) * (0.985 + 0.03 * (facRockGrain - 0.5));
float facRockRgh = (facRockGrain - 0.5) * 0.14 + (facRockMottle - 0.5) * 0.12 - (facRockLine - 0.5) * 0.10;`;

/** 石材粗面（T027.1 景观石 default/ochre 卡——石材质语言首证）：哑光—蜡状谱粗面
 *  （Spec §4 基面光泽），中性明度/糙度乘子——干石任意底色可承载（底色差异走材质
 *  uniform 不占 program，rubber-mold 双色同键同则）。
 *  差异化位（vs 谱系既有 10 配方）：cast-iron = 各向同性粗砂白噪+浇铸斑（无方向性）；
 *  rubber-mold = 柔和胶料色斑（无条痕、颗粒幅度更小）；wood-slats = v 轴年轮环带
 *  （环状闭合条纹非竖向水流槽）——本配方 = 矿物斑 × 竖向侵蚀槽 × 粗颗粒三层的
 *  石面语言（方向性条痕 + 基部暗带为谱系新维度）。
 *  成本 7× hash21 等效（2× vnoise + 1× hash）。 */
const PATTERN_ROCK: FacilityPattern = {
  key: 'rock-grain',
  body: /* glsl */ `${ROCK_SURFACE_GLSL}
// stone: neutral luminance/roughness modulation only (base color carried by material uniform per card)
facColorMul = vec3(facRockLum * facRockSoil);
facRoughDelta = facRockRgh;`,
};

/** 苔面石（T027.1 景观石 moss 卡）：石面粗面 + 下部苔被混合——v 域破碎边缘苔被带
 *  （地平线 v = 埋深/总高 ∈ [0.15,0.35]，苔带覆盖露出段下部 1/3–1/2 → 固定过渡带
 *  [0.34,0.58] ± 噪声破碎 ±0.11；Spec §4 苔覆相「以石面下部为主、上部露石本色」）。
 *  moss 卡底色语义（Step 2 终态裁定）：底色 = #7b8760 苔绿基底不变（swatch 同源保持），
 *  下部苔被由底色直接承载（乘子≈1），上部由配方按 #7b8760→#67707a 的**线性工作色域**
 *  逐通道比 ×(0.685,0.669,1.664) 还原灰青石本色（sRGB 目标色经 EOTF 换算——直接用
 *  sRGB 域比值 (0.837,0.830,1.271) 会被线性域削弱一半、上部读作橄榄绿非灰青——首证
 *  实测修正）；乘法交换使底色/糙度仍走 uniform，苔绿↔石色混合域全部烘进 GLSL 常量
 *  （零 uniform 纪律不破）。
 *  糙度：苔被 +0.05（更哑光，回收处 clamp 1.0）、还原石 −0.05（对齐 default 卡 0.90）。
 *  成本 10× hash21 等效（3× vnoise + 1× hash，wood-slats 15× 档内）。 */
const PATTERN_ROCK_MOSS: FacilityPattern = {
  key: 'rock-moss',
  body: /* glsl */ `${ROCK_SURFACE_GLSL}
// moss coat: broken-edge lower band in v domain (per-instance horizon at v 0.15-0.35; band spans lower 1/3-1/2 of the exposed face)
float facMossEdge = facVnoise(vUv * vec2(5.5, 3.2));
float facMossBand = 1.0 - smoothstep(0.34, 0.58, vUv.y + (facMossEdge - 0.5) * 0.22);
vec3 facMossStone = vec3(0.685, 0.669, 1.664) * (facRockLum * facRockSoil); // upper: grey-cyan stone restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #67707a)
float facMossCoat = (0.90 + 0.13 * facMossEdge) * (0.985 + 0.03 * (facRockGrain - 0.5)); // lower: moss-green base kept + moss patchiness on the same grain
facColorMul = mix(facMossStone, vec3(facMossCoat), facMossBand);
facRoughDelta = mix(facRockRgh - 0.05, facRockRgh + 0.05 + (facMossEdge - 0.5) * 0.06, facMossBand);`,
};

/** 卵石水磨光滑面公共段（pebble-smooth / pebble-moss 共用主体——单源定义，ROCK_SURFACE_GLSL 同构）：
 *  中低频矿物色斑（各向同性）+ 细颗粒缎面微起伏 + 基部土接壤微暗带（埋深语义材质侧呼应，
 *  facRockSoil 同则——野石埋入比 v∈[1/6,1/3] 与置石埋深带同域）。
 *  **零方向性侵蚀槽**（T027.3 Step 2 裁决承重点）：rock-grain 的 u×34/v×2.4 竖向侵蚀槽
 *  是风化立石语言（雨水沿世界竖直向下侵蚀——v=全高归一恒沿重力向）；河磨卵石现实面 =
 *  水磨浑圆 >95%、大弧面包裹、哑光-缎光（Spec §3/§4 + [P1] 双问）——水中翻滚研磨 =
 *  各向同性磨蚀，方向性条痕与河磨光滑读向矛盾（大水冲石 0.8–1.2m 中距即占屏可辨）⇒
 *  圆/次圆谱位独立基面。磨圆光泽读向走底色/roughness 参数面（任务书裁决位 4），颗粒
 *  幅度较 rock-grain 收敛（缎面微蚀：lum 0.02/rough 0.10 vs 粗面 0.03/0.14）。
 *  矿物斑幅度 0.13（vs rock-grain 0.15）：河卵石同床随机混色无分选色区（Spec §5 +
 *  [P1]）——斑层保留承载混色读向、略收敛。u 缝容忍（u=方位角环绕单缝同则）。
 *  成本 4× hash21 等效（1× vnoise + 1× hash——rubber-mold 同档）。 */
const PEBBLE_SURFACE_GLSL = /* glsl */ `
// shared water-worn pebble surface: isotropic mineral mottle + fine satin grain + soil-contact base darkening (zero directional runnels)
float facPebMottle = facVnoise(vUv * vec2(3.2, 2.2));
float facPebGrain = facHash21(vUv * 540.0);
float facPebSoil = 1.0 - 0.07 * (1.0 - smoothstep(0.04, 0.30, vUv.y)); // darkening toward the buried base end
float facPebLum = (0.91 + 0.13 * facPebMottle) * (0.99 + 0.02 * (facPebGrain - 0.5));
float facPebRgh = (facPebGrain - 0.5) * 0.10 + (facPebMottle - 0.5) * 0.08;`;

/** 卵石水磨光滑面（T027.3 野石 default/ochre 卡·圆/次圆槽）：哑光-缎光水磨面
 *  （Spec §4 水磨光泽相干态档），中性明度/糙度乘子——干石任意底色承载（跨卡底色
 *  差异走材质 uniform 共享 program，rock-grain 同则）。
 *  差异化位（vs 谱系既有配方）：rock-grain = 竖向侵蚀槽 × 矿物斑 × 粗颗粒（方向性
 *  条痕）；cast-iron = 各向同性粗砂白噪（颗粒更粗、糙度主导幅度更大）；rubber-mold =
 *  柔和胶料色斑（无颗粒起伏差）——本配方 = 矿物斑 × 细颗粒缎面微起伏的**零方向槽**
 *  光滑面语言。成本 4× hash21 等效。 */
const PATTERN_PEBBLE_SMOOTH: FacilityPattern = {
  key: 'pebble-smooth',
  body: /* glsl */ `${PEBBLE_SURFACE_GLSL}
// water-worn pebble: neutral modulation only (satin-matte gloss reading carried by base roughness uniform; zero directional runnels vs rock-grain)
facColorMul = vec3(facPebLum * facPebSoil);
facRoughDelta = facPebRgh;`,
};

/** 野石苔面（T027.3 野石 moss 卡——全槽共享键）：水磨面 + **上部+侧面苔被带**——
 *  野外阴湿语境苔覆位（溪流石上部+侧面 ~70% 暴露面积，Spec §4 苔覆相 [P5] 快筛 +
 *  [GR§4] 阴湿渐覆整面承接），与 rock-moss 观赏置石语境**下部带**（土面接触阴面）
 *  镜像 ⇒ 独立配方键（覆位语境相反，直复用记档否决）。
 *  带位推导（烘 GLSL 常量）：野石埋入比 ∈ [1/6,1/3] → 暴露段 v ∈ [0.17,1]~[0.33,1]；
 *  苔覆 ~70% 暴露面积 → 带下缘 b = 1−0.7×(1−埋入比) ∈ [0.42,0.53] → 过渡带
 *  [0.42,0.60] ± 噪声破碎 0.11（rock-moss 带破碎同幅；~70% 为照片级快筛证据，
 *  覆率无可靠全域数值——带位工程带取中值带记档）。
 *  moss 卡底色语义（沿 027.1 rock-moss 终态裁定同构）：底色 = #7b8760 苔绿基底
 *  （swatch 同源保持），上部苔被由底色直接承载（乘子≈1），下部由配方按 #7b8760→
 *  #727d85（**野石 default 卡**——跨资产苔绿同源、还原目标各归本资产 default）
 *  的**线性工作色域**通道比 ×(0.850, 0.846, 2.005) 还原灰青石本色（027.1 首证
 *  实测修正同则——sRGB 直除弱化一半）；苔绿↔石色混合域全烘进 GLSL 常量（零
 *  uniform 纪律不破）。
 *  糙度：苔被 +0.05（回收处 clamp 1.0）、还原石 −0.05（对齐 default 卡 0.90）。
 *  基面统一水磨面（moss 卡全槽共享键）：主消费语境 = 野外阴湿溪流（圆-次圆石
 *  [P5]——露石下部 = 水下/近水光滑段 [P1]）；棱角槽次要消费位（P3 边石苔为
 *  阴面/下部少量泥苔——非本卡上部带语义）光滑基近距差异弱、中距不可辨（§8）。
 *  成本 7× hash21 等效（2× vnoise + 1× hash——rock-grain 同档）。 */
const PATTERN_PEBBLE_MOSS: FacilityPattern = {
  key: 'pebble-moss',
  body: /* glsl */ `${PEBBLE_SURFACE_GLSL}
// field moss coat: upper+side broken band in v domain (wild humid context ~70% of exposed area; mirror of rock-moss lower band)
float facMossEdge = facVnoise(vUv * vec2(5.5, 3.2));
float facMossBand = smoothstep(0.42, 0.60, vUv.y + (facMossEdge - 0.5) * 0.22);
vec3 facMossStone = vec3(0.850, 0.846, 2.005) * (facPebLum * facPebSoil); // lower: grey-cyan stone restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #727d85)
float facMossCoat = (0.90 + 0.13 * facMossEdge) * (0.99 + 0.02 * (facPebGrain - 0.5)); // upper: moss-green base kept + moss patchiness on the same grain
facColorMul = mix(facMossStone, vec3(facMossCoat), facMossBand);
facRoughDelta = mix(facPebRgh - 0.05, facPebRgh + 0.05 + (facMossEdge - 0.5) * 0.06, facMossBand);`,
};

/** 树桩皮面公共段（stump-bark / stump-bark-decayed 共用主体——单源定义，ROCK_SURFACE_GLSL 同构）：
 *  camphor 香樟纵裂规整皮（broadleaf 皮语言谱系第 3 语言——引用非复制，Spec §5 选型裁定
 *  首选；城市截干最常见树种实证）：竖向沟纹 = u 环向高频 × v 高度低频各向异性（沟暗脊亮，
 *  「纵裂规整」中距条理读向）+ 低频皮色明度斑 + 高频皮颗粒 + 基部土接壤微暗带（wall
 *  v=0 = 埋土端 minY=−B——rock 基部暗带同构）。
 *  沟纹密度 = 固定 u 频率 50（桩周长带 0.5–1.8m → 沟距 ≈1.0–3.6cm，径级两端均落
 *  camphor cm 级沟距读向内——径级缩放不建创建期 uniform，零 uniform 纪律，027.2 Step 2
 *  裁定记档）；u 缝容忍（u=θ 环绕单缝——bollard/rock 圆柱 u 缝同则）。
 *  出口：facBarkBase（无沟亮度基）/ facBarkGroove（沟脊乘子）分立——decayed 剥落斑内需
 *  去沟重建（露木面无皮沟），default 直接乘积消费。成本 7× hash21 等效（2× vnoise + 1× hash）。 */
const STUMP_BARK_SURFACE_GLSL = /* glsl */ `
// shared stump bark (camphor): regular vertical fissures (u-high/v-low anisotropic) + tone mottle + fine grain + soil-contact base band
float facBarkGrooveN = facVnoise(vec2(vUv.x * 50.0, vUv.y * 2.6));
float facBarkGroove = 0.78 + 0.22 * smoothstep(0.30, 0.72, facBarkGrooveN); // furrow(0.78)/ridge(1.0) striping
float facBarkMottle = facVnoise(vUv * vec2(2.4, 1.7));
float facBarkGrain = facHash21(vUv * 480.0);
float facBarkSoil = 1.0 - 0.08 * (1.0 - smoothstep(0.05, 0.32, vUv.y)); // darkening toward the buried base end
float facBarkBase = (0.93 + 0.10 * facBarkMottle) * facBarkSoil * (0.985 + 0.03 * (facBarkGrain - 0.5)); // groove-free luminance base
float facBarkRgh = (facBarkGroove - 0.89) * 0.35 + (facBarkMottle - 0.5) * 0.06;`;

/** 树桩皮·新鲜卡（T027.2 asset_tree_stump default）：完整 camphor 纵裂皮（P4 老干灰褐
 *  纵裂——新鲜/半新鲜相皮完整无剥落无苔）；底色/糙度 = BARK_PRESETS default 走材质
 *  uniform。成本 7×（rock-grain 同档）。 */
const PATTERN_STUMP_BARK: FacilityPattern = {
  key: 'stump-bark',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// fresh bark: full camphor fissure reading (card base color via material uniform)
facColorMul = vec3(facBarkBase * facBarkGroove);
facRoughDelta = facBarkRgh;`,
};

/** 树桩皮·腐朽卡（T027.2 asset_tree_stump decayed）：公共纵裂段 + 剥落谱 + 苔覆带。
 *  剥落谱（Spec §4 皮剥落相 P1/P3「大部分缺失露灰白风化木」）：中频噪声阈值斑，斑内
 *  沟脊乘子回归 1（露木面无皮沟）+ 冷调提亮（灰白风化木）。
 *  苔覆带（Spec §4 苔覆相 P3 侧面 40–60% + 需求面「wall v 中下部」）：v 域破碎边缘带
 *  [0.30,0.62]±0.13——地平线 v = B/(maxY+B) ∈ [0.07,0.17]，带体覆盖露出段中下部 ≈40–70%
 *  面积；带内按**线性工作色域**通道比 ×(2.078, 2.873, 1.664) 从皮底 #57524b 还原苔绿
 *  #7b8760（027.1 rock-moss 首证实测修正同则——sRGB 直除弱化一半，苔色与 rock-moss
 *  苔绿同源=同园区苔语义跨资产一致）；带内 mix 盖掉沟/剥落谱（苔覆盖语义）+ 苔糙 +0.05。
 *  方向与 rock-moss 镜像（rock = 苔绿底·带外还原石色；stump = 皮底·带内变苔绿——皮底
 *  是 preset/swatch 同源锚不可改向）⇒ 独立配方键。成本 13× hash21 等效（4× vnoise + 1× hash）。 */
const PATTERN_STUMP_BARK_DECAYED: FacilityPattern = {
  key: 'stump-bark-decayed',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// decayed: exfoliation patches (grooves flattened inside -> bare grey weathered wood, cool-brightened)
float facPeelN = facVnoise(vUv * vec2(4.4, 2.8));
float facPeel = smoothstep(0.48, 0.64, facPeelN);
vec3 facBarkCol = facBarkBase * mix(facBarkGroove, 1.0, facPeel) * mix(vec3(1.0), vec3(1.32, 1.36, 1.42), facPeel);
// moss coat: lower-wall broken band; linear-space channel ratio restores moss green from decayed bark base
float facMossEdgeN = facVnoise(vUv * vec2(5.0, 3.0));
float facMossBand = 1.0 - smoothstep(0.30, 0.62, vUv.y + (facMossEdgeN - 0.5) * 0.26);
vec3 facMossCol = vec3(2.078, 2.873, 1.664) * (0.92 + 0.10 * facMossEdgeN) * (0.985 + 0.03 * (facBarkGrain - 0.5));
facColorMul = mix(facBarkCol, facMossCol, facMossBand);
facRoughDelta = mix(facBarkRgh - facPeel * 0.04, facBarkRgh + 0.05 + (facMossEdgeN - 0.5) * 0.06, facMossBand);`,
};

/** 树桩顶断面（T027.2 asset_tree_stump 组 1——两卡共享键：断面恒色 #c8b892 不入卡，
 *  待裁决位 5 维持恒色，卡差异不占 program）：极坐标 uv（u=θ 环绕单缝、v=ρ 0=髓心
 *  → 1=rim）。同心年轮环带 = v 域 fract 交替 × fbm 扭曲（生长偏心非正圆——wood-slats
 *  环带机制承证重参数化，断面拓扑下环带读作同心环）+ 心材中心暗带（暖红褐偏移，v 低域
 *  单调剖面——P1/P3「中心深色/边缘环带色浅」断面第一身份读向；髓区微暗并入；全槽成立
 *  = 心材色深现实语义，心腐槽（1/3）漏斗自阴影叠上读作腐朽加深——几何/材质分工）+
 *  放射纤维（u 高频 × v 低频 = 极坐标下沿 ρ 拉长的放射细纹——径裂方向语义；幅度向心
 *  衰减防极坐标收缩噪爆，批 B 伞顶亚阈值先例同防）+ rim 边缘轻暗化（皮接壤带/风化缘
 *  ——需求面 3 可选项轻档采纳，增强 rim 区径裂读向）。
 *  成本 15× hash21 等效（fbm 6 + 3× vnoise——wood-slats 同档顶格）。 */
const PATTERN_STUMP_FACE: FacilityPattern = {
  key: 'stump-face',
  body: /* glsl */ `
// cut face (polar uv: u=theta, v=rho 0=pith -> 1=rim): concentric rings across v warped by fbm
// + dark heartwood core (pith merged, warm shift) + faint radial fibers (center-damped) + rim-edge darkening
float facFaceWarp = facFbm2(vUv * vec2(2.3, 1.6)) * 1.3 + facVnoise(vec2(vUv.x * 2.6, 4.9)) * 0.9;
float facFaceRingTri = abs(fract(vUv.y * 10.0 + facFaceWarp) * 2.0 - 1.0);
float facFaceRing = 0.74 + 0.26 * facFaceRingTri * facFaceRingTri; // earlywood light / latewood dark
float facFaceHeartK = smoothstep(0.08, 0.52, vUv.y + (facVnoise(vUv * vec2(3.1, 3.1)) - 0.5) * 0.12);
vec3 facFaceHeart = mix(vec3(0.58, 0.53, 0.48), vec3(1.0), facFaceHeartK); // heartwood dark + reddish-warm channel shift
float facFaceFiber = facVnoise(vec2(vUv.x * 88.0, vUv.y * 5.0)) * (0.35 + 0.65 * vUv.y); // radial fibers, damp toward pith
float facFaceRim = 1.0 - 0.10 * smoothstep(0.70, 1.0, vUv.y);
facColorMul = facFaceHeart * facFaceRing * facFaceRim * (0.97 + 0.06 * facFaceFiber);
facRoughDelta = (1.0 - facFaceRing) * 0.05 + (facFaceFiber - 0.5) * 0.05 + (1.0 - facFaceHeartK) * 0.06;`,
};

/** 倒木腐朽皮（T027.4 asset_deadwood decayed 卡）：stump-bark-decayed 的腐朽语言承接
 *  + **苔覆带语境反转新表达**——覆位语境链第三数据点（027.3 覆位语境反转先例判据：
 *  语境不同即新键 ⇒ 独立配方键，直复用记档否决）。
 *  承接面（与 stump-bark-decayed 同 GLSL 段零改动）：STUMP_BARK_SURFACE_GLSL camphor
 *  纵裂公共段（皮沟沿干轴走向恒真——u 周向 × v 沿轴的沟槽方向语义在躺卧干身不变；
 *  基部暗带 v=0 = 大头端——Spec §5 端部沉陷 P1「大头端半陷腐殖土」语义恰对位）+
 *  剥落谱（Ⅲ 皮脱落部分存在 → Ⅳ 皮完全脱落——斑内去沟 + 冷调提亮灰白风化木，同
 *  DB44 判据链共语言）。
 *  反转面（新表达核心）：**苔覆 = u 域周向重力梯度带**（Spec §6 P1/P4 双问一致：
 *  上面〔天空面〕70–90% → 侧面 20–50% 向下递减 → 底面〔接地侧〕0–5%）——树桩苔覆
 *  是 v 高度域位置带（地平线中下部带），倒木是 u 周向重力梯度（几何侧契约：u=0.5
 *  恒重力上面、缝 u=0/1 落底母线——固定 u 带逐实例正确，无需 per-instance 通道；
 *  rotationJitter 为 yaw 旋不滚轴 ⇒ 帧对跨实例保持）。实现 = 覆率剖面 × 噪声阈值
 *  模型：cov(d)（d=|u−0.5|×2 周向距顶距离）按 cos 剖面烘 0.90/0.39/0.04 三锚
 *  （照片带中值），破碎噪声低于剖面处成苔 ⇒ 破碎斑覆率逐带跟踪剖面——顶面近满苔、
 *  侧翼破碎递减、底面近零。苔绿还原通道比 ×(2.078, 2.873, 1.664) 与 stump-bark-
 *  decayed 同源同值（皮底 #57524b → 苔绿 #7b8760，线性工作色域换算——027.1 首证
 *  同则，同园区苔语义跨资产一致）；风倒槽根盘（组 0）同消费本配方——u=0.5 恒盘缘
 *  重力上侧 ⇒ 盘上缘苔带（P2 新鲜/后期苔覆读向兼容，模块头记档）。
 *  u 缝容忍（缝落底母线 + 该处覆率近零双避让——野石先例同则）。
 *  成本 13× hash21 等效（4× vnoise + 1× hash——stump-bark-decayed 同档顶格）。 */
const PATTERN_DEADWOOD_BARK_DECAYED: FacilityPattern = {
  key: 'deadwood-bark-decayed',
  body: /* glsl */ `${STUMP_BARK_SURFACE_GLSL}
// decayed deadwood bark: exfoliation patches carried over from stump-bark-decayed (same Ⅲ-Ⅴ decay language)
float facDwPeelN = facVnoise(vUv * vec2(4.4, 2.8));
float facDwPeel = smoothstep(0.48, 0.64, facDwPeelN);
vec3 facDwBarkCol = facBarkBase * mix(facBarkGroove, 1.0, facDwPeel) * mix(vec3(1.0), vec3(1.32, 1.36, 1.42), facDwPeel);
// moss coat: circumferential gravity gradient in u domain (u=0.5 gravity top, seam u=0/1 bottom generatrix)
float facDwMossD = abs(vUv.x - 0.5) * 2.0; // 0 at sky face, 1 at ground-side seam
float facDwMossCov = 0.04 + 0.86 * pow(0.5 + 0.5 * cos(3.14159 * facDwMossD), 1.3); // coverage profile: top 70-90% -> side 20-50% -> bottom 0-5%
float facDwMossEdge = facVnoise(vUv * vec2(5.0, 3.0));
float facDwMoss = smoothstep(facDwMossEdge - 0.12, facDwMossEdge + 0.12, facDwMossCov); // threshold model: patchy coverage tracks profile
vec3 facDwMossCol = vec3(2.078, 2.873, 1.664) * (0.92 + 0.10 * facDwMossEdge) * (0.985 + 0.03 * (facBarkGrain - 0.5));
facColorMul = mix(facDwBarkCol, facDwMossCol, facDwMoss);
facRoughDelta = mix(facBarkRgh - facDwPeel * 0.04, facBarkRgh + 0.05 + (facDwMossEdge - 0.5) * 0.06, facDwMoss);`,
};

/** 汀步石面公共段（stepping-grain / stepping-moss 共用主体——单源定义，ROCK/
 *  PEBBLE_SURFACE_GLSL 同构）：**v 域二分区顶/侧处理分离**（Step 1 冻结 uv 契约：
 *  顶面〔踏面〕v ∈ [0.5,1] 且 v = 0.5+0.5·ρ 极坐标径向场；侧面+底面 v ∈ [0,0.5)
 *  且 v = 0.499·(y−minY)/全高线性 y 场；u = θ 环绕单缝——几何保证分支三角形单侧
 *  落 v 域，warp 内零发散）。
 *  顶面（踏面——第一身份面，功能糙面防滑 Spec §5 Inferred：剁斧麻面/火烧麻点/
 *  劈裂面三谱位共同读向 = **各向同性麻点**）：极坐标转**平面参照**采样（x,z =
 *  ρ·cosθ/sinθ——缝连续 ±π 同值 + 极点安全 ρ=0 恒单点）——从根上消灭放射纹
 *  与 fan 极点星爆（rock-grain u×34 环向 × v×2.4 径向在极坐标帧的读向失真，
 *  027.3 pebble「读向矛盾分基面」先例同构否决直复用）；矿物斑与剁斧/火烧麻点
 *  **全部层都在平面参照域采样**（首帧实测教训：uv 域 hash 麻点 560 环向格线在
 *  fan 极点收敛成星爆——与 rock-grain 失真同机理，已改 plane 域同源采样修复）。
 *  平行层理条带（板岩劈裂顶面读向）无位置坐标 varying 不可表达——几何
 *  crownWaves 层理起伏条带已承载该读向，材质侧记档不重复。
 *  侧面（机切/劈裂**平整**面 Spec §5 处理分离 + 全高仅 6–15cm 矮环带）：弱幅
 *  劈裂竖纹（u 环向 40 周期 × v 低频——劈裂侧理弱读向；机切段近无纹取弱幅折中）
 *  + 低频矿物斑 + **下部湿度暗带**（v 带中心 0.24 = 0.499×B/T 中位 0.48——B/T
 *  跨槽 [0.35,0.63] → 水线 v ∈ [0.176,0.314] 全值域覆盖；水汀步浸水/水线藻膜
 *  〔P1〕+ 草地近土阴湿〔P6〕+ 座埋暗带三语义合一，湿色衰减 [GR§4 湿润相] 同构
 *  −0.16 明度 + 湿面糙度微降；per-instance 水线漂移 = 零 uniform 纪律下的宽带
 *  覆盖取舍记档）。
 *  顶糙侧平幅度分离（Spec §5「同一石板两面异处理」——石板级物理处理非苔覆卡
 *  语义 ⇒ 进基面三卡同分）：顶面麻点糙度 0.16 主导 vs 侧面 0.08 收半 + 竖纹 0.05。
 *  成本 10× hash21 等效（3× vnoise + 1× hash——分支互斥实际每片元 4–7×，按
 *  全式记档；rock-moss 同档）。 */
const STEPPING_SURFACE_GLSL = /* glsl */ `
// shared stepping-stone surface: v-split tread/side treatment (frozen uv contract from asset Step 1)
float facStepKick = 0.0; // micro speck, per-face domain: tread plane-referenced (pole-safe) / side linear uv
float facStepWet = 1.0; // lower moisture band factor (waterline/submerged/soil-contact merged); tread keeps 1.0
float facStepLum = 1.0;
float facStepRgh = 0.0;
if (vUv.y >= 0.5) {
  // tread (polar u=theta, v=0.5+0.5*rho): plane-referenced isotropic mottle + anti-slip speckle (roughness-led)
  float facStepRho = (vUv.y - 0.5) * 2.0;
  float facStepTheta = (vUv.x - 0.5) * 6.28318;
  vec2 facStepPlane = vec2(cos(facStepTheta), sin(facStepTheta)) * facStepRho; // seam-continuous at +-pi, pole-safe at rho=0
  float facStepTreadMottle = facVnoise(facStepPlane * 3.0 + vec2(7.7, 3.1));
  facStepKick = facHash21(facStepPlane * 130.0 + vec2(11.9, 5.3)); // speck in the SAME plane domain -- uv-domain hash would converge into a 560-lobe starburst at the fan pole (first browser pass measured, fixed)
  facStepLum = 0.90 + 0.13 * facStepTreadMottle + 0.03 * (facStepKick - 0.5);
  facStepRgh = (facStepKick - 0.5) * 0.16 + (facStepTreadMottle - 0.5) * 0.10; // rough chopped/burned anti-slip face
} else {
  // side (linear y field v = 0.499*(y-minY)/T): plain machine-cut/split face (weak vertical parting) + lower moisture band
  facStepKick = facHash21(vUv * 560.0); // side domain has no convergence point (u spreads around, v linear in y)
  float facStepSideMottle = facVnoise(vUv * vec2(3.0, 1.4));
  float facStepParting = facVnoise(vec2(vUv.x * 40.0, vUv.y * 1.2)); // vertical split parting, weak amp (plain-side semantic)
  float facStepWetBand = 1.0 - smoothstep(0.10, 0.34, vUv.y); // waterline band: covers per-instance waterline v in [0.176,0.314]
  facStepWet = 1.0 - 0.16 * facStepWetBand;
  facStepLum = (0.92 + 0.12 * facStepSideMottle - 0.05 * (1.0 - facStepParting)) * facStepWet;
  facStepRgh = (facStepKick - 0.5) * 0.08 + (facStepSideMottle - 0.5) * 0.08 + (facStepParting - 0.5) * 0.05 - 0.04 * facStepWetBand;
}`;

/** 汀步石面（T027.5 汀步石 default/ochre 卡）：功能踏面基面——中性明度/糙度乘子
 *  （干石任意底色承载，跨卡底色差异走材质 uniform 共享 program，rock-grain 跨卡
 *  同则）。
 *  **rock-grain 直复用否决记档（本任务核心裁决位之一，027.4 承接评估范式）**：
 *  ①顶面（极坐标 uθ/vρ 帧）——ROCK_SURFACE_GLSL 竖向侵蚀槽 vnoise(u×34, v×2.4)
 *  在顶面域（v ∈ [0.5,1]，噪声 y 输入 [1.2,2.4] 仅 1.2 周期）读作 **34 条放射长
 *  纹 + fan 极点星爆**（u 环向 34 周期向 ρ→0 收敛汇聚）——汀步四个表面谱位（劈裂
 *  层理平行纹/剁斧麻点/火烧麻点/机切平整，Spec §3/§5）无一支持放射读向；极点
 *  星爆为极坐标采样 artifact（stump-face 放射纤维向心衰减先例防御）；②侵蚀槽
 *  语言根基 = 雨水沿世界竖直向下侵蚀的风化立石（ROCK 段注释原文 + 027.3 裁决
 *  引语），汀步 = 水平踏面板（厚径 1:5–1:8 + 顶面平，Spec §3）无竖直侵蚀语境，
 *  侧面全高仅 6–15cm 矮环带为机切/劈裂**平整**面（Spec §5 处理分离）；③顶面 =
 *  汀步第一身份面（功能踏面、俯视最大投影面、主消费视距 1–2m）——读向失真直接
 *  伤害身份判定；④共享 program 约束——ROCK 段正服务 garden_rock 消费中，配方键
 *  不变不能为汀步单方改共享段 ⇒ 失真唯一最小修复形态 = 分基面新键（pebble-smooth
 *  先例同构）。**直复用成立条件（若撤销否决）**：顶面为风化立石式竖直侵蚀语义
 *  （无踏面身份）且侧面高耸侵蚀竖纹可读——汀步两者皆不满足。
 *  差异化位（vs 谱系既有配方）：rock-grain = 竖向侵蚀槽 × 矿物斑 × 粗颗粒（方向
 *  条痕）；pebble-smooth = 零方向槽缎面微蚀（颗粒幅度收敛）；本配方 = **顶/侧
 *  处理分离**（踏面各向同性麻点糙面 × 侧面弱竖纹平整面 × 下部湿度暗带）——
 *  v 二分区双面异处理为谱系新维度。成本 10× hash21 等效。 */
const PATTERN_STEPPING: FacilityPattern = {
  key: 'stepping-grain',
  body: /* glsl */ `${STEPPING_SURFACE_GLSL}
// stepping stone: neutral luminance/roughness modulation only (tread/side split carried by the shared section)
facColorMul = vec3(facStepLum);
facRoughDelta = facStepRgh;`,
};

/** 汀步苔面石（T027.5 汀步石 moss 卡）：踏面基面 + **踩踏排除带苔覆**——覆位语境
 *  链第四数据点（Spec §6 #14 承重锚：踏面中央排除〔低覆/光秃——踩踏频率依赖非
 *  绝对零〕+ 顶面边缘/石缝富集 + 侧面/水线苔藻带；水汀步富集位 = 侧面/水线 ∥
 *  草地步石富集位 = 顶面边缘——同排除带不同富集位，moss 单卡取统一表达：顶面
 *  边缘富集带 + 侧面湿度梯度带双承载）。
 *  **既有苔键直复用否决记档（027.3 覆位语境判据：语境不同即新键 + 027.4 先例）**：
 *  rock-moss 下部带（1−smoothstep(0.34,0.58,v)）在汀步 uv 帧下画在 v<0.5 侧壁
 *  下部 = 座埋段/近地面苔——覆位语义错误；pebble-moss 上部带（smoothstep(0.42,
 *  0.60,v)）画在 v>0.5 顶面全域 = **踏面满苔**——与踩踏排除带语义正相反（苔 =
 *  打滑 = 清除对象，Spec §6 功能语义反证 Verified——踏面中央必须光秃可踏）⇒
 *  覆位主导因子第四异（置石观赏受光/重力 ∥ 野石阴湿 ∥ 倒木重力梯度 ∥ **汀步
 *  功能踩踏排除**）⇒ 独立配方键。
 *  覆率剖面（烘 GLSL 常量，deadwood 阈值破碎模型同构）：顶面排除带 cov 下限
 *  0.06 + 破碎点缀斑 +0.10（踏面中央低覆**非零有点**——踩踏频率依赖动态边界，
 *  「苔痕点点」点缀级）→ 边缘富集带 0.88（低-中覆非满覆）；侧面湿度梯度带
 *  0.38（水线藻苔）→ 出露上缘 0.10（近顶面边缘富集延续弱化）；破碎噪声 ±0.09
 *  带位破碎 + 苔斑明度复用（单 vnoise 双用）。
 *  moss 卡底色语义（沿 027.1 rock-moss 终态裁定同构）：底色 = #7b8760 苔绿基底
 *  （swatch 同源保持），苔被由底色直接承载（乘子≈1 × 湿度带），排除带/低覆位
 *  按通道比 ×(0.685, 0.669, 1.664) 还原灰青石本色（汀步 default 卡 #67707a 与
 *  garden_rock default 同色值 ⇒ 与 rock-moss **同源同值**——线性工作色域换算
 *  已回验逐位一致）；苔绿↔石色混合域全烘进 GLSL 常量（零 uniform 纪律不破）。
 *  糙度：苔被 +0.05（回收处 clamp 1.0）、还原石 −0.05（对齐 default 卡 0.90）。
 *  成本 13× hash21 等效（4× vnoise + 1× hash——stump-bark-decayed/deadwood
 *  同档顶格；分支互斥实际每片元 7–10×）。 */
const PATTERN_STEPPING_MOSS: FacilityPattern = {
  key: 'stepping-moss',
  body: /* glsl */ `${STEPPING_SURFACE_GLSL}
// trampled-exclusion moss coat (context-chain 4th data point): tread center excluded -> tread rim enriched; side moisture-gradient algae band
float facStepMossN = facVnoise(vUv * vec2(6.0, 3.5)); // single broken noise: band-edge breakup + moss patchiness
float facStepMossV = vUv.y + (facStepMossN - 0.5) * 0.18;
float facStepCovTread = 0.06 + 0.14 * smoothstep(0.60, 0.74, facStepMossN) + 0.68 * smoothstep(0.62, 0.90, facStepMossV); // exclusion floor 0.06 + dotted low patches up to 0.20 (trample-dependent, not zero; bare-dominant) -> rim enrichment 0.88 (dotted moss, not full)
float facStepCovSide = 0.38 - 0.28 * smoothstep(0.28, 0.48, facStepMossV); // waterline algae band -> exposed upper rim weak
float facStepCov = mix(facStepCovSide, facStepCovTread, step(0.5, vUv.y));
vec3 facStepMossStone = vec3(0.685, 0.669, 1.664) * facStepLum; // bare: grey-cyan stone restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #67707a, rock-moss same-source same-value)
float facStepMossCoat = (0.90 + 0.13 * facStepMossN) * (0.985 + 0.03 * (facStepKick - 0.5)) * facStepWet; // moss: base hue kept + patchiness; waterline darkening carried through the coat (algae film)
facColorMul = mix(facStepMossStone, vec3(facStepMossCoat), facStepCov);
facRoughDelta = mix(facStepRgh - 0.05, facStepRgh + 0.05 + (facStepMossN - 0.5) * 0.06, facStepCov);`,
};

/** 假山黄石面公共段（rockery-grain / rockery-moss 共用主体——单源定义，ROCK/PEBBLE/
 *  STEPPING_SURFACE_GLSL 同构）：**u = 缝场 σ / v = 全局高度归一**（Step 1 冻结 uv 帧
 *  ——多石复合结构独有缝场通道：u 0 块面深处 → 1 缝壁/叠压面全域；v 0 连续拉底底
 *  → 1 主峰收顶，地平线 v = burial/全高 ∈ [0.049,0.081]）。
 *  **缝带带位实测校准（首轮浏览器像素取证，2026-11-04）**：contactσ 候选判据 = 块
 *  级垂直区间相交 + 顶点水平 AABB 距——下层块 AABB 常覆盖上层块整面（d=0）⇒ 可见
 *  表面 89% 像素 σ ≥ 0.8（[0.9,1] 52% + [0.8,0.9) 36%，槽 0 正视探针 43257px），
 *  contactσ d=0 饱和值恒为 0.90；缝带 ramp 若骑 0.5–0.9 会把整个叠压体涂满（缝/
 *  面对比度塌缩——苔覆键同理）。**带位上移骑 rim 线**：ramp(0.90, 0.985)——
 *  ①块缘 rim 线（rimσ→1.0，e₂ < 0.045·最短边 ≈ 1–6cm 现实缝宽量级）+ 面内 rimσ
 *  插值梯度 ⇒ 深色带沿块缘走线（「缝色深暗」[P1][P2] 的边线形态）；②AABB 覆盖
 *  渗漏面（恰 0.90）落 ramp 起点之下不涂——面保持本色；③姐妹缝壁中段（contactσ
 *  0.24–0.86 随缝宽）与悬挑凹面 σ 中带归 moss 中档带（缝壁若不上苔会读作「绿边
 *  环绕亮缝」的反转），基面卡缝带单档 rim 线不动（中带 36% 像素含渗漏面，涂则
 *  整体变暗）。
 *  黄石叠山基面（Spec §5/摘要 #8）：各向同性矿物色斑（低频——u 为语义场非空间
 *  坐标，任何 u 向高频各向异性读作等缝距轮廓环 ⇒ 零方向槽；块面节理读向由几何侧
 *  承载〔块长轴沿层向 course 横直斜交错 + flatShading 棱面——帧契约 c 款等价方案〕）
 *  + 细颗粒哑光起伏 + **缝带勾缝深色**（u 顶端带：中性明度衰减保持石相 = 黄石掺色
 *  仿缝 [10]；横缝〔层界叠压〕/竖缝〔姐妹块隙〕/斜缝〔斜置块边棱〕三向皆经 rim 线
 *  收口——已知取舍：帧内无水平向坐标 varying，水平缝沿线方向不可破碎记档）+
 *  山脚埋土过渡（v 低带——地平线落 ramp [0.04,0.30] 内，facRockSoil/facPebSoil 同则）。
 *  成本 7× hash21 等效（2× vnoise + 1× hash——rock-grain 同档）。 */
const ROCKERY_SURFACE_GLSL = /* glsl */ `
// shared rockery yellowstone surface (u = seam field sigma, v = global height norm): isotropic mineral mottle + fine matte grain + rim-line mortar darkening (u top band, above the 0.90 contact-field saturation) + foot-burial transition (v low); zero directional runnels (u is a semantic field, not a spatial coordinate)
float facRkMottle = facVnoise(vUv * vec2(3.6, 2.4));
float facRkGrain = facHash21(vUv * 460.0);
float facRkSeamEdge = facVnoise(vUv * vec2(4.2, 2.6));
float facRkSeam = smoothstep(0.90, 0.985, vUv.x + (facRkSeamEdge - 0.5) * 0.12); // rim-line mortar band: block rims + contact slivers + overhang undersides; AABB-bleed faces (exactly 0.90) stay below the ramp start
float facRkSoil = 1.0 - 0.08 * (1.0 - smoothstep(0.04, 0.30, vUv.y)); // foot-burial darkening (terrain horizon v in [0.049,0.081] inside ramp)
float facRkLum = (0.90 + 0.15 * facRkMottle) * (0.985 + 0.03 * (facRkGrain - 0.5)) * (1.0 - 0.20 * facRkSeam);
float facRkRgh = (facRkGrain - 0.5) * 0.13 + (facRkMottle - 0.5) * 0.10 + facRkSeam * 0.06; // mortar seams read slightly rougher matte`;

/** 假山黄石面（T027.6 假山叠石 default 土黄 / weathered 灰褐卡）：叠山块面基面——
 *  中性明度/糙度乘子（干石任意底色承载，跨卡底色差异走材质 uniform 共享 program，
 *  rock-grain 跨卡同则）。
 *  **rock-grain 直复用否决记档（本任务核心裁决位之一，027.5 三问范式）**：
 *  ①语言域——rock-grain 竖向侵蚀槽 = 风化立石语言（雨水沿世界竖直侵蚀单石暴露面，
 *  ROCK 段注释原文）；黄石叠山 = 棱角块面「宜整不宜碎」[5 耦园] + 横直斜交错节理
 *  [5]——节理读向由几何侧承载（帧契约 c 款），材质侧方向条带无对应现实位；
 *  ②**uv 帧读向（承重否决位）**——rock-grain 侵蚀槽 vnoise(u×34, v×2.4) 的 u 是
 *  空间环绕坐标（garden_rock 柱面方位角）；本资产 u = **缝场语义场**（seam 距离
 *  σ），u×34 高频各向异性沿 σ 梯度 34 周期 → 读作**等缝距轮廓环**（iso-σ contour
 *  rings——块面内平行于块缘/叠压线的同心环带），与黄石块面节理读向完全不符
 *  （027.5 极坐标帧放射纹失真同构——帧域维度第三次检验：柱面帧〔027.1 同帧直复用
 *  成立〕→ 极坐标帧〔027.5 失真否决〕→ 语义距离场帧〔本例失真否决〕）；
 *  ③覆位语境独立评估（rockery-moss 键，非本键范围）。
 *  共享 program 约束：ROCK 段正服务 garden_rock 消费中，配方键不变不能为假山单方
 *  改共享段 ⇒ 最小修复形态 = 分基面新键（pebble-smooth/stepping-grain 先例同构）。
 *  **直复用成立条件（若撤销否决）**：u 为空间坐标帧且黄石叠山面有竖直侵蚀竖纹
 *  可读——u 语义已由几何侧冻结为缝场（苔覆键核心依赖），两条件皆不满足。
 *  差异化位（vs 谱系既有配方）：rock-grain = 矿物斑 × 竖向侵蚀槽 × 粗颗粒（方向性
 *  条痕）；pebble-smooth = 零方向槽缎面微蚀；stepping-grain = 顶/侧处理分离踏面——
 *  本配方 = 矿物斑 × 细颗粒 × **缝带勾缝深色**（u 高带语义场调制）× 山脚埋土过渡
 *  的叠山块面语言（缝场调制为谱系新维度——多石复合结构独有）。成本 7× hash21 等效。 */
const PATTERN_ROCKERY: FacilityPattern = {
  key: 'rockery-grain',
  body: /* glsl */ `${ROCKERY_SURFACE_GLSL}
// rockery stone: neutral luminance/roughness modulation only (mortar seam band + foot transition carried by the shared section)
facColorMul = vec3(facRkLum * facRkSoil);
facRoughDelta = facRkRgh;`,
};

/** 假山苔面（T027.6 假山叠石 moss 卡）：叠山块面基面 + **缝场主导复合富集苔被带**
 *  ——覆位语境链第五数据点（Spec §6 承重锚：石缝富集 + 阴面/背光凹面 + 下部/近水
 *  带，顶部受光凸面排除——「山阴深谷有，向阳突山无」[6 直拉] + 狮子林石缝古树 [8]
 *  + 四照片判读一致 [P1][P2][Q1]）。
 *  **既有苔键直复用否决记档（027.3 覆位语境判据：语境不同即新键）**：rock-moss
 *  下部带 / pebble-moss 上部带 / deadwood-bark-decayed u 周向重力梯度 / stepping-moss
 *  踩踏排除带——四键无一以**缝场**为主导因子（覆位主导因子第五异：观赏受光 ∥ 野外
 *  阴湿 ∥ 倒木重力 ∥ 汀步功能踩踏 ∥ **叠山结构缝隙**——多石复合体独有的缝隙水土
 *  微生境，苔覆不沿上下简单分布而沿缝隙网络 + 背光凹面 + 湿度位分布）⇒ 独立配方键。
 *  覆率剖面（烘 GLSL 常量，deadwood 阈值破碎模型同构；**掩码合成次序按几何侧声明
 *  「顶部受光排除 > 缝富集 > 下部/近水带」**；带位按 σ 实测分布校准——见公共段注释）：
 *  块面基线 0.10 点缀（「石面次之」——AABB 渗漏面与低 σ 面全域）→ **两级缝带**：
 *  缝壁中档 0.40（ramp(0.55, 0.88)——姐妹缝壁/悬挑凹面中带，低于 rim 档防「绿边
 *  环绕亮缝」反转）+ 块缘/接触高档 0.88（ramp(0.90, 0.985)——rim 线「缝中最浓」）
 *  + 下部湿带 +0.34（v < 0.42 衰减——「下密上疏」[P1]，地平线带满值）→ 顶部排除
 *  ×0.05（v > 0.78 收顶干带——「向阳突山无」[6]，乘法压制实现最高优先序）；
 *  单 vnoise 双用（带位破碎 + 苔斑明度复用）。
 *  **阴面因子裁定（裁决位 3）：不表达——三因子已足**：①「背光凹面」读向部分由
 *  moss 缝壁中档带承接（悬挑凹面/缝壁 σ 中带 ≥ 块面基线）；②四照片承重主张（缝/
 *  凹最浓、下密上疏、顶部排除）三因子全覆盖，山体侧向不对称为中距次级读向；
 *  ③表达面成本/风险不对称——物体空间固定方位带在用户显式旋转下错误（零 yaw 契约
 *  禁的是 jitter、不禁用户旋转），世界空间法线带需 instanceMatrix 感知 varying 跨
 *  出注入契约（objectNormal 通路为物体空间）；记档升级路径：uv 帧 d 款已预留正交
 *  叠加空间（vNormal varying 可后续按真实渲染证据增补）。
 *  moss 卡底色语义（沿 027.1 rock-moss 终态裁定同构）：底色 = #7b8760 苔绿基底
 *  （swatch 同源保持），苔被由底色直接承载（乘子≈1），露石位按**线性工作色域**
 *  通道比 ×(2.192, 1.049, 0.668) 还原黄石土黄本色（sRGB 目标 #b08a4f——**假山
 *  default 卡暖石色**，与 rock-moss 冷灰青比 (0.685,0.669,1.664) 互异——各归本
 *  资产 default；027.1 首证 EOTF 换算同则逐位回验，sRGB 直除 (1.431,1.022,0.823)
 *  会把暖端削弱三分之一、露石位读作橄榄绿非土黄）；苔绿↔石色混合域全烘进 GLSL
 *  常量（零 uniform 纪律不破）。
 *  糙度：苔被 +0.05（回收处 clamp 1.0）、还原石 −0.05（0.90 ≈ default 卡 0.88——
 *  ±0.05 谱系约定档）。成本 10× hash21 等效（3× vnoise + 1× hash——rock-moss 同档）。 */
const PATTERN_ROCKERY_MOSS: FacilityPattern = {
  key: 'rockery-moss',
  body: /* glsl */ `${ROCKERY_SURFACE_GLSL}
// rockery moss (context-chain 5th data point): seam-network enrichment (u-dominant) + lower/near-water moisture band, under summit sunlit-cap exclusion -- composition order frozen by asset Step 1 (top exclusion > seam > lower)
float facRkMossN = facVnoise(vUv * vec2(5.0, 3.0)); // single broken noise: band-edge breakup + moss patchiness
float facRkCovSeam = 0.10 + 0.30 * smoothstep(0.55, 0.88, vUv.x + (facRkMossN - 0.5) * 0.10) + 0.48 * smoothstep(0.90, 0.985, vUv.x + (facRkMossN - 0.5) * 0.12); // face dotted floor -> gap-wall/concave mid tier 0.40 -> rim-line/contact top tier 0.88 (fissure micro-habitat dominant; tiers follow the measured sigma distribution)
float facRkCovMoist = 0.34 * (1.0 - smoothstep(0.14, 0.42, vUv.y + (facRkMossN - 0.5) * 0.18)); // lower/near-water boost (terrain horizon v in [0.049,0.081] at full value)
float facRkCovTop = 1.0 - 0.95 * smoothstep(0.78, 1.0, vUv.y + (facRkMossN - 0.5) * 0.10); // summit sunlit-cap exclusion (multiplied = highest precedence)
float facRkCov = clamp((facRkCovSeam + facRkCovMoist) * facRkCovTop, 0.0, 1.0);
float facRkMoss = smoothstep(facRkMossN - 0.12, facRkMossN + 0.12, facRkCov); // threshold model (deadwood precedent): patchy coverage tracks profile
vec3 facRkMossStone = vec3(2.192, 1.049, 0.668) * (facRkLum * facRkSoil); // bare: yellowstone ochre restored from moss-green base (linear working-space channel ratio, sRGB #7b8760 -> #b08a4f -- rockery default card, warm ratio distinct from rock-moss cool ratio)
float facRkMossCoat = (0.90 + 0.13 * facRkMossN) * (0.985 + 0.03 * (facRkGrain - 0.5)); // moss: base hue kept + patchiness on the same grain
facColorMul = mix(facRkMossStone, vec3(facRkMossCoat), facRkMoss);
facRoughDelta = mix(facRkRgh - 0.05, facRkRgh + 0.05 + (facRkMossN - 0.5) * 0.06, facRkMoss);`,
};

/** 防腐木刨面（T028.1 廊架木面组——建筑件域材质面首消费）：加工木材 + 木油罩面的
 *  刨光木面——「木纹沿构件轴向」为第一读向（Spec §5 防腐木主调「表面木纹显著 +
 *  两遍户外防腐木油/清漆罩面」+ §9 近距保留「木纹与色域」）。
 *  **wood-slats 直复用否决记档（本任务核心裁决位，027 承接评估三问范式）**：
 *  ①语义域——wood-slats = 长椅板条（单板板间色差依赖资产侧板条 uv 烘偏移错域；
 *  本资产 Step 1 几何冻结为 Box 默认 0–1 uv，无错域可依赖，板间色差位失义）；
 *  ②**帧域检验（承重否决位——盒式六面帧，027.5/027.6 帧域检验链第四次：柱面 →
 *  极坐标 → 语义距离场 → 盒式六面）**——wood-slats 纤维沿 u（facVnoise(u×7, v×96)
 *  沿 u 拉长），而本资产构件轴向在六面 uv 帧上**混向**：柱（Y 长轴）四侧面 v=Y
 *  ⇒ 纤维应沿 v〔wood-slats 读作水平横纹——柱为 2.5m 竖向身份面，横纹即失真〕；
 *  梁/坐凳（X 长轴）±Z 侧面与 ±Y 面 u=X ⇒ 纤维应沿 u〔wood-slats 此面成立〕；
 *  格栅条（Z 长轴）±X 面 u=Z 但 ±Y 面 v=Z ⇒ 单部件内双面族轴向互斥——任何
 *  单轴配方在盒式六面帧上必有身份面失真 ⇒ 独立新键 + **物体法线面族分闸**
 *  （metal-lathe-lid objectNormal 通路既有先例）：侧面族（|ny|<0.8）纹沿 v
 *  （柱列竖纹成立——中距第一木面身份承重）/ ±Y 面族（|ny|≥0.8）纹沿 u（坐凳
 *  坐面/梁顶沿长轴成立——近距承重面）。已记档取舍：梁/坐凳 ±Z 侧面与格栅各面
 *  落入横向细纹（低高度带 0.1–0.45m + 幅度收敛 ⇒ 读作细木理非显性错向；长椅
 *  纵梁 ±Y 面取舍同则先例）；端面年轮不表达（端帽小件 0.05–0.45m，v 纹近似
 *  读作端理细纹——stump-face 极坐标环带在 Box 线性 uv 帧不成立，不为小件面
 *  破坏面族分闸简洁性）。
 *  结构 = fbm 扭曲生长带（across 8 周期 × warp——15cm 柱面 ≈8 道平坦锯纹弧带
 *  在现实带内；6.5m 梁面同一频率读作 ~80cm 长木理色区——归一化 uv 跨件尺度
 *  折衷记档）+ 沿轴纤维细条（across 高频弱幅）+ 逐面底色微变（低频 vUv 采样——
 *  面↔面平锯/四锯纹色差近似）。木油光泽档：底材 roughness 0.55（缎面）由
 *  资产侧注入，配方只做带位/纤维微调（晚材带微亮 = −0.08）。
 *  **首轮实测校准（2026-11-06 浏览器像素取证，027.5 同型先例）**：初版带对比
 *  0.82+0.18·tri²（±9%）经色调映射后中/近距读平（柱面竖纹方向已实证正确——
 *  超近距探针 fine elongated vertical grain 确认，仅对比度 moderate-to-faint）⇒
 *  幅度域校准：带 0.74+0.26·tri²（wood-slats 量级稍温和）、纤维 0.96+0.08→
 *  0.93+0.14 + across 频率 120→90（1.25mm→1.7mm 间距，3m 内纤维级存活）、
 *  糙度调制 ±0.08→±0.12 / 带位 −0.05→−0.08、底材 0.62→0.55——结构/方向/
 *  成本零变化。
 *  差异化位（vs 谱系既有配方）：wood-slats = 板条年轮环带 + 板间色差（uv 错域
 *  依赖）；stump-face = 极坐标断面同心环（帧域互斥）——本配方 = **轴向纤维 ×
 *  面族分闸**的建筑构件刨面语言（objectNormal 分闸为木面首例）。跨卡底色
 *  （红棕/碳化棕）走材质 uniform 共享 program（rock-grain 跨卡同则）。
 *  成本 15× hash21 等效（fbm 6 + 3× vnoise 9——wood-slats 同档顶格）。 */
const PATTERN_TIMBER_PLANED: FacilityPattern = {
  key: 'timber-planed',
  objectNormal: true,
  body: /* glsl */ `
// planed pressure-treated timber + oil finish: grain follows the member axis (box six-face uv frame, axis mixed per part)
// -> face-family gate by object normal: side faces grain along v (column-true vertical), +-Y faces grain along u (bench seat / beam top along X)
float facTimberTop = step(0.8, abs(vFacNormal.y));
vec2 facTimberUv = mix(vUv.yx, vUv.xy, facTimberTop); // (along, across) per face family
float facTimberWarp = facFbm2(facTimberUv * vec2(2.1, 1.4)) * 1.3 + facVnoise(vec2(facTimberUv.x * 2.4, 5.1)) * 0.9;
float facTimberArcTri = abs(fract(facTimberUv.y * 8.0 + facTimberWarp) * 2.0 - 1.0); // warped growth bands across the member (flatsawn arcs)
float facTimberArc = 0.74 + 0.26 * facTimberArcTri * facTimberArcTri;
float facTimberFiber = facVnoise(vec2(facTimberUv.x * 4.0, facTimberUv.y * 90.0)); // fine fiber streaks along the member axis
float facTimberTone = facVnoise(vUv * 0.9 + vec2(21.3, 8.7)); // per-face board tone (flatsawn/quartersawn face variety)
facColorMul = facTimberArc * (0.93 + 0.14 * facTimberFiber) * mix(vec3(0.92, 0.88, 0.84), vec3(1.08, 1.04, 0.98), facTimberTone);
facRoughDelta = (facTimberFiber - 0.5) * 0.12 - (1.0 - facTimberArc) * 0.08; // oiled satin: latewood bands glossier`,
};

/** 亭瓦瓦垄面（T028.4 asset_garden_pavilion 瓦面组——屋顶语言首证的材质承重面）：
 *  小青瓦/筒瓦垄构造排布——「瓦垄顺坡向平行、角部放射」为屋面层第一身份面
 *  读向（Spec §1 #9 / §4 层级 6「远中近全档〔第一身份面〕」/ §9 近距；[P1][P4]
 *  瓦垄清晰可数 + 角部扇形放射双槽双问）。
 *  **grain-fine（Step 1 基线）直复用否决记档**：grain-fine = 全各向同性橘皮
 *  微起伏 + 白噪微点（028.3 消费注释定位原文「条数节奏由几何横条承载」）——
 *  零方向槽 ⇒ 瓦垄条纹读向零承载；而瓦垄几何已被 Step 1 裁定不做（26 垄 ×4 面
 *  波形将破 1500 tri 域内单体线——资产模块头「瓦垄归 Step 2 材质面 uv 帧候选」）
 *  ⇒ 直复用 = 第一身份面中近距瓦垄可数读向丢失。
 *  **rock-grain 直复用否决记档（方向巧合同型的语义否决）**：rock-grain 竖向
 *  侵蚀槽 vnoise(u×34, v×2.4) 帧域形态恰为「v 长条 × u 重复」——与瓦垄同型；
 *  但 ①语义——侵蚀槽 = 风化立石语言（ROCK 段注释原文），瓦垄 = 陶瓦构造搭接
 *  排布（铺设规则等距、[P1][P4] 中近距可数），smoothstep(0.30,0.62) 噪声阈值
 *  沟脊宽窄随机读作风化破碎不可数；②附带层——facRockSoil 基部埋土暗带（v 低
 *  端接地变暗）画在檐口 = 埋深语义错误 + 矿物斑 0.15 幅度为岩面语感 vs 陶瓦
 *  均匀底色；③共享 program 约束——ROCK 段正服务 garden_rock 消费中，键不变
 *  不能为亭瓦单方改共享段 ⇒ 分基面新键（pebble-smooth/stepping-grain/rockery-
 *  grain 先例同构——帧域检验链第五案例：柱面→极坐标→语义距离场→盒式六面→
 *  本例「构造排布条纹需构造周期律而非噪声」）。**直复用成立条件（若撤销
 *  否决）**：瓦面为风化侵蚀语义或垄可数性不承重——Spec #9 两者皆反。
 *  wood-slats 顺带否决：年轮环带 fract(v×9) 为横向闭合条纹（垂直于垄向）读向
 *  直接错误。
 *  结构（uv 帧 = Step 1 冻结：u 沿檐口 0–1 / v 檐口→顶点 0–1，每面独立 [0,1]；
 *  四面网格角部外扩/起翘 ⇒ 等距 u 条纹随面片局部走向扇开 = 角部放射近似承载
 *  ——分层表冻结声明）：瓦垄 = fract(u×26) 三角波平方（垄亮/沟暗圆润陶弧；
 *  26 周期/坡 × 檐口全长 2×2.39=4.78m ≈ 0.18m 垄距——小青瓦垄距常识带工程
 *  定档，Spec 无垄距硬锚记档）+ 轻微铺设不齐（vnoise 垄位扰动 ±0.15 周期——
 *  手工铺设微错位，可数性保持，vs rock-grain 风化破碎）+ 横向搭接缝行
 *  （fract(v×12) 窄暗线 ~3cm——小青瓦上下搭接露长档近距细节）+ 垂脊暗带
 *  （u 两端 smoothstep 窄带 −12%——四面交界角线 = 4 垂脊深色线汇于宝顶
 *  #23 承重锚的材质侧呼应，现实垂脊脊筒/灰浆色深于瓦面 [P1]；屋面平滑法线下
 *  交线折角阴影弱，暗带补偿攒尖轮廓剪影）+ 无釉陶面微颗粒（hash 高频弱幅
 *  ——grain-fine 陶质微起伏收缩版）。
 *  糙度：垄凸微光 −0.05（水流受光面）/ 沟谷微糙 +0.05（积尘）/ 缝行 +0.04
 *  ——底材 0.85 哑光域保持（Spec #25 无釉哑光）。DoubleSide 檐下仰视底面渲
 *  同一配方：垄条纹在望板底面读作沿坡向拼板缝、垂脊带读作角部枋影——檐下
 *  仰视主读向由椽头带几何承载，轻微语义位移记档（parasol 伞面 DoubleSide
 *  双面同纹同则）。
 *  差异化位（vs 谱系既有配方）：wood-slats = 板条年轮环带（横向闭合条纹）；
 *  rock-grain = 噪声破碎侵蚀槽（风化不可数）；stump-bark = 纵裂皮沟（皮语言）
 *  ——本配方 = **构造等距可数排布条纹**（fract 周期律 + 轻扰动）的瓦垄语言
 *  （构造周期律为谱系新维度）。跨卡底色（青灰 default / 树脂深灰黑候选域）走
 *  材质 uniform 共享 program（rock-grain 跨卡同则）。
 *  成本 4× hash21 等效（1× vnoise + 1× hash——rubber-mold 同档）。 */
const PATTERN_TILE_COURSE: FacilityPattern = {
  key: 'tile-course',
  body: /* glsl */ `
// tiled roof face (u along the eave / v eave->apex, per-face frame frozen by asset Step 1; corner fan-out carried by the per-face mesh walk):
// countable construct-laid courses (ridge/valley striping running down-slope, 26 per face at ~0.18m real pitch, gentle hand-laid misalignment keeps them countable)
// + cross-lap seam rows + hip-line darkening at the u seams (four hips converge on the finial) + unglazed ceramic micro grain
float facTileWarp = facVnoise(vec2(vUv.x * 26.0, vUv.y * 1.3)); // hand-laid course misalignment (gentle -- countability kept, vs rock-grain weathering breakup)
float facTilePos = vUv.x * 26.0 + (facTileWarp - 0.5) * 0.30;
float facTileTri = abs(fract(facTilePos) * 2.0 - 1.0); // 1 = ridge crest / 0 = valley
float facTileCourse = 0.84 + 0.16 * facTileTri * facTileTri; // shallow unglazed ceramic relief, mid-range countable
float facTileLapF = fract(vUv.y * 12.0 + (facTileWarp - 0.5) * 0.25);
float facTileLapSeam = 1.0 - smoothstep(0.0, 0.06, min(facTileLapF, 1.0 - facTileLapF)); // 1 at each lap edge -> ~3cm dark seam line
float facTileHip = 1.0 - 0.12 * (1.0 - smoothstep(0.0, 0.04, min(vUv.x, 1.0 - vUv.x))); // hip-ridge darkening at face seams (4 hips -> finial, #23)
float facTileGrain = facHash21(vUv * 620.0);
facColorMul = vec3(facTileCourse * (1.0 - 0.07 * facTileLapSeam) * facTileHip * (0.985 + 0.03 * (facTileGrain - 0.5)));
facRoughDelta = (0.5 - facTileTri) * 0.10 + (facTileGrain - 0.5) * 0.05 + 0.04 * facTileLapSeam;`, // ridge crests slightly glossier (water-run faces), valleys dustier
};

/** 石桥条石砌筑面（T028.6 asset_garden_bridge 桥身石面组——园桥语义首证 + 拱曲线
 *  结构语言首证的材质承重面）：石拱桥砌筑做法 = 「拱券块石 + 侧墙条石」（Spec @1.0
 *  §5 石桥主调 Verified 行原文 + §8 近距「侧墙条石砌缝、拱券镶边石层理」）——
 *  「水平 bed joint 行 + per-course 错缝竖缝」为桥身侧面（桥纵剖大面——第一身份面）
 *  的主读向。
 *  **rock-grain 直复用否决记档（本任务核心裁决位之一，027 承接评估三问范式）**：
 *  ①语义域——rock-grain 竖向侵蚀槽 = 风化立石语言（雨水沿世界竖直侵蚀单石暴露
 *  面，ROCK 段注释原文；028.3 配电柜混凝土 / 028.5 汀步 / 028.6 假山三连否决
 *  先例）；石拱桥桥身 = 人工砌筑构造体（条石层理构造排布律——bed joint 水平缝 +
 *  错缝竖缝），无竖直侵蚀竖纹语境；②**帧域双失真（承重否决位——世界尺度帧，
 *  帧域检验链第六案例：柱面〔027.1〕→ 极坐标〔027.5〕→ 语义距离场〔027.6〕→
 *  盒式六面〔028.1〕→ 构造排布〔028.4〕→ 本例世界尺度帧）**——rock-grain 设计帧
 *  为「u 环绕/v 全高归一」（garden_rock 柱面 0–1 归一域），本资产桥身 Extrude
 *  WorldUVGenerator 为**世界米尺度帧**（盖面〔桥纵剖大面〕u=x∈±4.75/v=y∈0..2.75、
 *  侧带 v=1−z，1 uv 单位 = 1m）：u×34 侵蚀槽在世界域 = 34 周期/m 竖纹——9.5m
 *  桥身侧面 320+ 条高频噪声条纹（风化竖纹尺度失真 ~10×）+ facRockSoil 基部暗带
 *  smoothstep(0.04,0.30,v) 画在 v=y 米域 = 拱脚 8.7cm 窄暗带（归一域 30% 高度
 *  意图几何尺度缩 9×）且埋土语义画在拱脚贴水位（Spec P1「拱脚贴水」）语义错误；
 *  ③共享 program 约束——ROCK 段正服务 garden_rock 消费中，配方键不变不能为桥身
 *  单方改共享段 ⇒ 分基面新键（pebble-smooth/stepping-grain/rockery-grain 先例
 *  同构）。**直复用成立条件（若撤销否决）**：桥身为风化立石语义且归一化 uv 帧
 *  ——石砌语义与世界米帧两条件皆不满足。
 *  tile-course 否决（构造周期律族内）：瓦垄条纹沿 u（檐口向）+ 搭接缝行/垂脊暗带
 *  为陶瓦构造层；条石层理 = 沿桥长水平 bed joint 行（v 向行条纹）——方向相反 +
 *  构造层语义互斥（瓦垄搭接 ↔ 石砌灰缝）⇒ 族内独立键。grain-fine 否决〔组 0〕：
 *  全各向同性零方向槽，侧墙条石层理第一读向零承载（028.4 瓦面否决同型——
 *  「构造排布条纹需构造周期律而非噪声」）。
 *  结构（uv 帧 = Step 1 冻结：桥身 Extrude 世界米域主帧 + 拱圈块石 Box 0–1 副域
 *  ——同组混合尺度域为本资产独有帧位，参数按世界域主设计、Box 副域自然密度
 *  演绎）：bed joint 水平行 = fract(v/0.32) 三角波平方（0.32m 层高工程定档——
 *  Spec 无条石层高硬锚记档，028.4 垄距 0.18m 工程定档同则；桥高 2.75 ≈ 8.6 层）
 *  + 行位扰动（per-course vnoise ±0.22 周期——手工砌筑行线微错位，行可数性保持，
 *  vs rock-grain 风化破碎）+ 错缝竖缝（fract(u/0.52 + per-course hash 相位)——
 *  running bond 错缝，0.52m 条石长工程定档；head joint 幅度 −9% 弱于 bed joint
 *  −14%〔主缝/次缝层级〕）+ 块间色差/矿物斑（低频 vnoise vUv×0.8：世界域
 *  ~1.2m 石材矿物斑/风化斑〔§8 近距〕+ Box 0–1 域每拱圈块整体色调——同参数
 *  双域双重合理：大幅面矿物斑 + 块石间色差）+ 细凿颗粒（hash 480×）+ 拱脚
 *  湿暗带（v<0.55 渐变 −8%——拱脚贴水 P1/水线渍痕语义；世界域 v=y 成立，
 *  Box 域拱圈块下部同构）。
 *  Box 副域已知取舍记档：①拱圈块石各面 0–1——±Y 拱腹/拱背大面（1.06×2.4）上
 *  ~3 行/面读作拱腹镶边层理（Spec P1「拱券层理」/§4 层级 1「拱边镶边石层叠收分」
 *  现实读向兼容）；②竖直边侧带 u=y 错域——竖缝画成端面水平线（2.75/0.52 ≈ 5
 *  条）与层理行（v=1−z 水平线）两组不同间距水平纹叠加，端面次级面近距读作
 *  不规则层理记档；③拱腹弧带边向混合——纹向随边摆动读作弧面砌缝（拱腹砌缝
 *  随拱轴走向）兼容。
 *  糙度：缝行微糙 +0.05（灰浆积尘）、颗粒 ±0.08、斑 ±0.06——底材 0.85 哑光域
 *  保持（Step 1 冻结值）。
 *  差异化位（vs 谱系既有配方）：rock-grain = 矿物斑 × 竖向侵蚀槽 × 粗颗粒（风化
 *  方向条痕）；tile-course = 构造等距可数排布条纹（u 向垄 + 陶瓦搭接层）；
 *  rockery-grain = 缝场 rim 线勾缝（u 语义场调制）——本配方 = **水平层理行 ×
 *  per-course 错缝竖缝**（世界米尺度帧上的双向构造排布律 + 层内错缝相位 + 拱脚
 *  湿带）的石砌体语言（世界尺度帧 + per-course 错缝相位为谱系新维度）。跨卡底色
 *  （青灰/汉白玉——整桥换石材，两组同值同变）走材质 uniform 共享 program
 *  （rock-grain 跨卡同则）。
 *  成本 9× hash21 等效（2× vnoise + 3× hash——stepping-grain 10× 同档内）。 */
const PATTERN_STONE_COURSE: FacilityPattern = {
  key: 'stone-course',
  body: /* glsl */ `
// ashlar stone masonry on the extruded bridge body (world-scale uv: elevation faces u=x/v=y in meters, extrusion band v=1-z;
// arch voussoir boxes join with 0-1 uv -- dual density domains by design, see pattern doc):
// horizontal bed joints (~0.32m construct-laid courses) with per-course hand-laid row-line breakup
// + running-bond head joints (per-course hash phase offset) + block-tone mineral mottle + fine chiseled grain + spring-line water darkening
float facStoneRow = vUv.y / 0.32; // course coordinate in the meter domain
float facStoneCourseId = floor(facStoneRow);
float facStoneWarp = facVnoise(vec2(vUv.x * 0.9, facStoneCourseId * 0.61)) * 0.22; // per-course misalignment (rows stay countable, vs rock-grain weathering breakup)
float facStoneBed = abs(fract(facStoneRow + facStoneWarp) * 2.0 - 1.0); // 1 mid-course / 0 bed joint
float facStonePhase = facHash21(vec2(facStoneCourseId, 7.31)); // per-course bond offset (running bond)
float facStoneHead = abs(fract(vUv.x / 0.52 + facStonePhase) * 2.0 - 1.0); // 1 mid-block / 0 head joint
float facStoneJoint = (0.86 + 0.14 * facStoneBed * facStoneBed) * (0.91 + 0.09 * facStoneHead * facStoneHead); // bed joint primary / head joint secondary
float facStoneTone = facVnoise(vUv * 0.8 + vec2(3.7, 9.1)); // world domain ~1.2m mineral/weathering patches / 0-1 voussoir faces read as per-block tone
float facStoneGrain = facHash21(vUv * 480.0);
float facStoneWet = 1.0 - 0.08 * (1.0 - smoothstep(0.0, 0.55, vUv.y)); // arch-spring waterline staining (v = world y on elevations; voussoir lower half analog)
facColorMul = vec3((0.90 + 0.10 * facStoneTone) * facStoneJoint * facStoneWet * (0.985 + 0.03 * (facStoneGrain - 0.5)));
facRoughDelta = (facStoneGrain - 0.5) * 0.08 + (facStoneTone - 0.5) * 0.06 + (1.0 - facStoneJoint) * 0.05; // mortar joints read slightly rougher (dust-holding)`,
};

// ── 材质工厂（每次调用 new 材质 + 独立注入闭包；配方 key 不变则共享 program）──

/** 长椅木条：底材暖褐 + 木纹配方（板间差异依赖资产侧板条 uv 烘偏移） */
export function createFacilityWoodMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_WOOD);
}

/** 杆件金属（路灯杆/标识牌柱与基座）：底材 + 竖向拉丝配方 */
export function createFacilityPoleMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_POLE_METAL);
}

/** 框架金属（长椅腿架）：底材 + 拉丝带面缘磨损配方 */
export function createFacilityWornFrameMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_FRAME_METAL_WORN);
}

/** 桶身金属漆（垃圾桶身/竖棱）：底材 + 斑驳/划痕/接触暗带配方 */
export function createFacilityBinShellPaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_BIN_SHELL);
}

/** 旋压盖件金属（垃圾桶盖沿/凸顶）：底材 + 车削环纹配方（端面/侧面区分） */
export function createFacilityLatheMetalMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_LID_LATHE);
}

/** 细颗粒面（灯壳塑料/投口翻盖板）：底材 + 橘皮微颗粒配方 */
export function createFacilityFineGrainMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_FINE_SPECKLE);
}

/** 边缘磨损漆（消防栓红漆件）：底材 + 凸缘磨损露金属底配方 */
export function createFacilityEdgeWornPaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_EDGE_WORN_PAINT);
}

/** 铸铁（消防栓底座）：底材 + 粗砂颗粒配方 */
export function createFacilityCastIronMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_CAST_IRON);
}

/** 哑光褪色漆（标识牌面/指路带）：底材 + 漆颗粒与轻褪色配方 */
export function createFacilityMattePaintMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_MATTE_PAINT);
}

/** 橡胶模压件（挡车器黑体/减速带黄黑段——同配方不同底色，底色差异走材质 uniform 不占 program）：底材 + 模压色斑与细颗粒配方 */
export function createFacilityRubberMoldMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_RUBBER_MOLD);
}

/** 石材粗面（T027.1 景观石 default/ochre 卡）：底材 + 石面矿物斑/竖向侵蚀槽/粗颗粒配方
 *  （中性乘子——干石任意底色承载，跨卡底色差异走 uniform 共享 program） */
export function createFacilityRockMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCK);
}

/** 苔面石（T027.1 景观石 moss 卡）：底材 + 石面粗面 + 下部苔被混合配方
 *  （苔绿基底承载下部苔被、上部按通道比还原灰青石本色） */
export function createFacilityRockMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCK_MOSS);
}

/** 卵石水磨光滑面（T027.3 野石 default/ochre 卡·圆/次圆槽）：底材 + 矿物斑/细颗粒
 *  缎面零方向槽配方（中性乘子——干石任意底色承载，跨卡底色差异走 uniform 共享 program） */
export function createFacilityPebbleSmoothMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_PEBBLE_SMOOTH);
}

/** 野石苔面（T027.3 野石 moss 卡——全槽）：底材 + 水磨面 + 上部+侧面苔被带配方
 *  （苔绿基底承载上部苔被、下部按通道比还原野石灰青石本色） */
export function createFacilityPebbleMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_PEBBLE_MOSS);
}

/** 树桩皮·新鲜卡（T027.2 asset_tree_stump default）：底材 + camphor 纵裂竖沟配方
 *  （完整皮——沟纹/皮色斑/基部暗带；卡底色走材质 uniform） */
export function createFacilityStumpBarkMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_BARK);
}

/** 树桩皮·腐朽卡（T027.2 asset_tree_stump decayed）：底材 + 纵裂公共段 + 剥落谱 +
 *  下部苔覆带配方（苔绿通道比烘进 GLSL 常量 ⇒ 与新鲜卡独立配方键） */
export function createFacilityStumpBarkDecayedMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_BARK_DECAYED);
}

/** 树桩顶断面（T027.2 asset_tree_stump 组 1——两卡共享键）：底材（恒色 #c8b892 不入卡
 *  待裁决位 5）+ 同心年轮环带/心材中心暗带/放射纤维/rim 暗化配方（中性乘子——极坐标
 *  uv v=ρ 承载同心环读向） */
export function createFacilityStumpFaceMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STUMP_FACE);
}

/** 倒木腐朽皮（T027.4 asset_deadwood decayed 卡）：底材 + camphor 纵裂公共段 + 剥落谱
 *  + **u 域周向重力梯度苔覆带**配方（苔覆覆位语境反转 ⇒ 与 stump-bark-decayed 独立
 *  配方键；default 卡直复用 createFacilityStumpBarkMaterial——本资产双卡异键分置） */
export function createFacilityDeadwoodBarkDecayedMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_DEADWOOD_BARK_DECAYED);
}

/** 汀步石面（T027.5 汀步石 default/ochre 卡）：底材 + 顶/侧处理分离踏面基面配方
 *  （踏面各向同性麻点糙面 + 侧面弱竖纹平整面 + 下部湿度暗带——中性乘子，跨卡
 *  底色差异走材质 uniform 共享 program；rock-grain 直复用否决 ⇒ 分基面新键） */
export function createFacilitySteppingStoneMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STEPPING);
}

/** 汀步苔面石（T027.5 汀步石 moss 卡）：底材 + 踏面基面 + 踩踏排除带苔覆配方
 *  （踏面中央排除/边缘富集 + 侧面水线苔藻带——苔绿基底承载苔被、排除带按
 *  通道比还原灰青石本色；与既有苔键覆位语境互异 ⇒ 独立配方键） */
export function createFacilitySteppingMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STEPPING_MOSS);
}

/** 假山黄石面（T027.6 假山叠石 default 土黄 / weathered 灰褐卡）：底材 + 矿物斑/
 *  细颗粒/缝带勾缝深色/山脚埋土过渡配方（中性乘子——干石任意底色承载，跨卡底色
 *  差异走材质 uniform 共享 program；rock-grain 直复用否决 ⇒ 分基面新键） */
export function createFacilityRockeryStoneMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCKERY);
}

/** 假山苔面（T027.6 假山叠石 moss 卡）：底材 + 叠山块面基面 + 缝场主导复合富集苔被
 *  配方（缝带富集 + 下部湿带 + 收顶排除，合成次序按几何侧冻结声明；苔绿基底承载
 *  苔被、露石位按通道比还原黄石土黄本色——与既有苔键覆位语境互异 ⇒ 独立配方键） */
export function createFacilityRockeryMossMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_ROCKERY_MOSS);
}

/** 防腐木刨面（T028.1 廊架木面组——两卡共享键）：底材（色卡基调色走材质 uniform
 *  + 木油缎面 roughness）+ 木纹沿构件轴向（物体法线面族分闸）/生长带/纤维/逐面
 *  底色微变配方（wood-slats 直复用否决 ⇒ 独立配方键，见配方注释） */
export function createFacilityPlanedTimberMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_TIMBER_PLANED);
}

/** 亭瓦瓦垄面（T028.4 asset_garden_pavilion 瓦面组——preset 消费面，跨卡共享键）：底材
 *  （青灰陶瓦卡色 + 无釉哑光糙度）+ 构造等距瓦垄/搭接缝行/垂脊暗带/陶面微颗粒
 *  配方（grain-fine 零方向槽与 rock-grain 噪声破碎侵蚀槽皆否决 ⇒ 独立配方键，
 *  见配方注释） */
export function createFacilityTileCourseMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_TILE_COURSE);
}

/** 石桥条石砌筑面（T028.6 asset_garden_bridge 桥身石面组——preset 消费面，跨卡共享键）：
 *  底材（石桥卡色 + 哑光糙度）+ 水平 bed joint 层理行/per-course 错缝竖缝/块间色差
 *  矿物斑/拱脚湿暗带配方（rock-grain 风化立石语言 + 世界尺度帧双失真 / tile-course
 *  构造周期族内方向互异 / grain-fine 零方向槽三级否决 ⇒ 独立配方键，见配方注释） */
export function createFacilityStoneCourseMaterial(params: FacilityBaseParams): THREE.MeshStandardMaterial {
  return injectFacilityPattern(new THREE.MeshStandardMaterial(params), PATTERN_STONE_COURSE);
}
