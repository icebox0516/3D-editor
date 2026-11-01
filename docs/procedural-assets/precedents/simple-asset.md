# Simple-Asset 方法先例索引（轻量简单资产批）

> 归属：simple-asset workflow（`.zcode/skills/asset-production/workflows/simple-asset.md`）同步落点（spine §7）；方法级索引（非家族级——本 workflow 服务跨 taxonomy 的轻量件）。首建：T025.1 批 A（2026-09-28）。
>
 > 用途（先例索引 = 方法摘要 + 导航，既非纯导航也非事实源——数值与细节回原任务书 / 原 Spec 核对，D40）：后续批次（T025 B/C/D、T027 等）经本索引检索同型先例，判定「可直接继承 / 按本资产改写 / Unknown」。

## 1. 资产入口（批 A 交通静态 2026-09-28；批 B 休憩四件 2026-09-29）

| 资产 | 入口 | 方法摘要（结构 × 配方 × 特别点） |
|---|---|---|
| 防撞柱 | `assets/asset_bollard.asset.ts` | 圆管 + 压扁半球顶帽 + 法兰螺栓基座（产品态）+ 反光带套筒；metal-brush-pole（RAL 7040）+ worn 法兰；反光件不注入 |
| 人行护栏段 | `assets/asset_pedestrian_barrier.asset.ts` | 横杆式段栏（立柱 ×2 + 横杆 ×3）；**单值材质形态**（mergeGeometries(parts,false) 无分组——单配方散布主力件合批省分组开销，seedstack 先例） |
| 道路隔离栏（京式） | `assets/asset_road_barrier.asset.ts` | 密竖杆 ×24 + U 弯头（半 torus + 回尾开管，接口包胶防共面闪烁）+ 上下横梁 + 铸铁底座；金属/反光块/底座三分层 |
| 停车挡车器 | `assets/asset_wheelstop.asset.ts` | **梯形棱柱手工 BufferGeometry**（逐面 4 顶点 + 平面法线 + 每面 uv 满 0–1）；rubber-mold 黑 + 顶棱反光条 |
| 交通锥 | `assets/asset_trafficcone.asset.ts` | **首个设施色卡消费**（build 读 params.preset 只改锥体底色——锥变环不变）；grain-fine 塑料 |
| 减速带 | `assets/asset_speedbump.asset.ts` | **圆弧拱段式手工构面**（三点定弧、弧端 y 钳 0 贴地、段间接口不封口）；4 段黄黑交替同配方双色共享 program |

### 批 B 休憩四件（2026-09-29）

| 资产 | 入口 | 方法摘要（结构 × 配方 × 特别点） |
|---|---|---|
| 花箱 | `assets/asset_planter.asset.ts` | 矩形箱体（隔离锚 80cm）+ 白内衬翻边 + 下沉土面（15% 箱高）；外板 paint-matte-fade / 内衬+土面纯底材不注入；**低仰角土面不可辨 = 与真实物一致**（高仰角补图取证） |
| 休闲桌 | `assets/asset_leisure_table.asset.ts` | 圆桌 Φ0.7×H0.72（三源锚）+ 四凳环绕扇段连体；**真实挤出开孔**（Φ50 伞孔，mergeVertices 焊接转索引保 merge 兼容）；桌凳面 paint-matte-fade + 框架 metal-brush-pole |
| 遮阳伞 | `assets/asset_parasol.asset.ts` | 中柱立伞 8 骨 + 波浪裙边（八片自建 uv：u 环绕 / v 顶→缘、接缝 u=0/1 重复顶点 = uv wrap 正确写法）；**设施第二色卡消费**（default 米白 + dark-green/wine-red——伞面 grain-fine + 卡底色，骨架/柱/底座结构面不变）；shapeFamily:{size:1} 声明位在 meta |
| 自行车架 | `assets/asset_bike_rack.asset.ts` | 卡位式高低交替弯管圈口（前低后高错位、卡位走廊净宽比 1:1.6 承重照片判读）+ 长条法兰底板；弯管 metal-brush-pole（304 原色）+ 底板 metal-brush-worn；停放姿态记 T026 联动 |

### 批 C 设备三件（2026-09-29）

| 资产 | 入口 | 方法摘要（结构 × 配方 × 特别点） |
|---|---|---|
| 监控摄像头 | `assets/asset_cctv_camera.asset.ts` | 杆装枪机：锥形杆（顶 Φ80/底 Φ150，4.0m 带内裁量）+ 底方法兰 + 横臂（Φ60 净伸 0.40）+ 鸭嘴支架两段简化 + 白色枪机筒（半壳遮阳罩前伸 + 红外窗 6 点环阵）+ 顶装饰球；metal-brush-pole 杆系 + grain-fine 壳罩 + 纯底材深色视窗/不锈钢球；**taxonomy family 缺席先例**（设备域无诚实归属——裁定 2） |
| 交流充电桩 | `assets/asset_ev_charger.asset.ts` | 一体柜 340×151×1400 直用 + **大圆角正面拼合**（主 Box + 两侧贴板 + 1/4 圆角柱 ×2）+ 黑面板/急停钮/灯带点缀 + 侧挂枪（锥头+握把+嘴环）+ CatmullRom+Tube 黑缆弧线（4–5m 不按 1:1——余缆语义）；paint-matte-fade 柜体 + cast-iron 踢脚枪座 + grain-fine 枪头；family 缺席同上 |
| 井盖 | `assets/asset_manhole.asset.ts` | 宽边框环（Φ850/净开孔 Φ700）+ 内沉盖盘（十字网格 Box 条阵 + 字章环 + 抽象字样槽 ×2——不做文字）+ 浇筑**真凹孔** ×8；**整件单配方单值形态**（cast-iron，merge useGroups=false = 1 draw call）；**齐平贴地语义**（盖面 +0.005 / 框缘顶 +0.015 = maxY，埋深 80 不建露出） |

### 自然小物域（T027.1 景观石 2026-10-31 / T027.2 树桩 2026-11-01 / T027.3 野石 2026-11-01 / T027.4 枯倒木 2026-11-01——simple-asset 域第二个 taxonomy 大类消费者）

| 资产 | 入口 | 方法摘要（结构 × 配方 × 特别点） |
|---|---|---|
| 景观石 | `assets/asset_garden_rock.asset.ts` | 置石单石：**size:6 多槽形态谱**（simple-asset 域首个非 DEV 多槽消费者——槽差异轴 = 体量三档〔主景/腰石/点石 Spec §2 全 Verified〕× 姿态〔立/卧/斜倚〕× 圆棱谱位；槽内 morphSeed→mulberry32 确定性形变〔seedstack 同型〕）；**首个埋深语义资产**（minY<0「山有脉石有根」≥10cm 强条按档比例化——贴地纪律让位于埋深语义，assetTaxonomy minY 断言升双域）；Ico/Box 细分 + 确定性噪声位移 + 参数域钳制护栏（幅度带圆 [0.04,0.08]<中 [0.10,0.15]<棱 [0.17,0.24] 互不相交——变体不跨石种读向端点）；rock-grain（default/ochre）+ rock-moss（moss 卡 v 域苔被带）；三卡石色链 = 多槽 × 卡正交首例；heightRange 全高口径（含埋深段——实测落带统一，露出高带记模块头） |
| 树桩 | `assets/asset_tree_stump.asset.ts` | 木本衍生残体：size:6 多槽〔坐凳桩/大径宽桩/矮桩留蔸/中桩遗留/**高桩撕裂断**〔唯一斜断槽〕/**萌蘖桩**〔P4 顶缘环状萌条 14 根〕——体量域四锚全双源〕；**径裂 = 真几何 V 槽**（深度 ≤1/3 柱径锚——顶面与顶缘同函数下陷 = rim 缺口连续，非贴图放射线〔crack 方位 per-seed 无 per-instance 通道〕）+ 心腐漏斗 (1−ρ/rH)² 剖面；断面倾角两读向 = 参数域钳制（水平微倾缘噪 ≤0.058R < 撕裂坡降 ≥0.22R 量化 3 台阶）；**皮语言引用 broadleaf camphor 第 3 语言**（纵裂规整——引用非复制，参数面按桩径缩放）；stump-bark（default 新鲜）+ stump-bark-decayed（腐朽剥落 + 苔覆带 v∈[0.30,0.62]±0.13）+ **stump-face 断面恒色两卡共享键**（同心环 v=ρ ×10 环 + 心腐深色块——**断面不入卡**：preset 只改皮相）；埋深沿 027.1 双域（全槽 ≥5cm 根盘浅埋）；极坐标断面 uv（v=ρ u=θ 环绕单缝） |
| 野石 | `assets/asset_field_rock.asset.ts` | 自然散布轴·**散布消费主力**：size:6 槽谱〔**粒径两段离散**：漂石端 0.30–1.20 三槽 + 卵石端 0.03–0.20 三槽——**不复用置石带独立锚定**（工程粒组分级 GB 双标准 Verified），槽间 0.2–0.3 间隙测试锁 = 域界操作化；**同语境粒径-形状分工**（旱溪床小卵石圆 ↔ 边缘大点景石棱角——P3 双问）为槽谱结构性依据〕× **磨圆四级谱**（沉积学锚 棱角/次棱/次圆/圆——参数域钳制互不相交 + ridged 折脊/flatShading 双轴表达）；埋深语义第三例 = **自然嵌土比值带** [1/6,1/3]（构造即断言 minY=−比×H——较置石 ≥10cm 绝对强条改比值带语义）；**单基元单材质零分组**（非 merge 单值先例的更简形态——天然 1 draw call 散布合批档）；干石卡**磨圆谱位分基面**（棱角/次棱槽 rock-grain 直复用 ∥ 圆/次圆槽 pebble-smooth 河磨光滑新键）+ moss 卡 pebble-moss 野外语境上部覆位 |
| 枯倒木 | `assets/asset_deadwood.asset.ts` | 木本衍生残体**躺卧轴**·散布消费候选（与野石同轴互补：石无机聚簇级配 ∥ 木有机单株随机朝向）：size:6 槽谱〔**形态类四型** × 径级 × 长径比：折倒整倒木/风倒带根盘〔盘径 4–8×D 三源夹逼 + 门式抬起端〕/腐朽纵裂两半〔D 形半壳弦面朝上〕/伐倒截段 ×2〔锯切面 vs 撕裂面断口读向带互不相交〕/腐朽碎段——长木类 L/D [6.5,11] 与短段类 [2,3] **参数域互不相交**〕；**第四种 minY 语义「长轴接触」**（minY 沿全长 ≈0 + 微陷 5–15cm 端沉/整体沉降——非单点座埋非整体下陷，底母线构造恒贴）；**重力朝向 uv 帧**（u=0.5 恒重力上面/缝落底母线/rotationJitter 限 yaw 不滚轴——苔覆重力函数可固定 u 带表达零 per-instance 通道）；DB44 45° 倾斜界 = 与树桩姿态轴域界权威断言（X 展幅 ≥1.4×Y 测试锁）；材质 = **域内首次跨资产承接评估**（stump-bark/stump-face 直复用 + deadwood-bark-decayed 新键——苔覆 u 域重力梯度带）；断面 stump-face 共享恒色 + 弦面 uv 折叠 v=2\|弦位−0.5\| |

## 2. 配方谱系（facilityMaterials，18 配方）

| 配方 | 语义 | 消费者 |
|---|---|---|
| wood-slats | 年轮+纤维+板间色差 | parkbench（木条） |
| metal-brush-pole | 竖向拉丝糙度 | streetlamp/signpost 杆件、**bollard 柱体** |
| metal-brush-worn | 拉丝+缘磨损 | parkbench 腿架、**pedestrian_barrier/road_barrier 白漆钢管** |
| paint-bin-shell | 漆斑驳+竖划痕 | trashbin 桶身 |
| metal-lathe-lid | 车削环纹 | trashbin 端面 |
| grain-fine | 橘皮微起伏+白噪 | streetlamp 灯壳、trashbin 翻盖板、**trafficcone 锥体+底座** |
| paint-edge-worn | 缘磨损露底 | hydrant 红漆 |
| cast-iron | 粗砂颗粒 | hydrant 底座、**road_barrier 底座** |
| paint-matte-fade | 哑光日晒褪色 | signpost 牌面 |
| **rubber-mold**（T025.1 新增） | 橡胶模压：中低频胶料色斑（vnoise）+ 细颗粒（高频白噪，幅度收小） | **wheelstop 本体、speedbump 黄段/黑段**（双色同键共享 program） |
| **rock-grain**（T027.1 新增） | 岩石粗面：中低频矿物色斑（vnoise）+ **竖向侵蚀槽**（u×34/v×2.4 各向异性，槽暗脊亮）+ 粗颗粒（糙度主导）+ 基部土接壤微暗带；零法线调制（棱面感归 flatShading） | **garden_rock default 灰青 + ochre 黄褐**（跨底色同键共享 program——rubber-mold 同则） |
| **rock-moss**（T027.1 新增） | 同石面粗面（`ROCK_SURFACE_GLSL` 单源公共段内嵌零复制）+ **v 域破碎边缘苔被带**（过渡带 [0.34,0.58]±噪声 0.11；苔糙 +0.05/石 −0.05；通道比常量按**线性工作色域**换算——sRGB 直除弱化一半） | **garden_rock moss 苔面卡**（独立键——苔被带烘进 GLSL 常量，零 uniform 纪律不破） |
| **stump-bark**（T027.2 新增） | 树皮纵裂规整（camphor 引用）：竖沟 u 高频 × v 低频交替 + 沟缘糙度差 + 中低频皮色斑（`STUMP_BARK_GLSL` 公共段与 decayed 键单源共享） | **tree_stump default 新鲜卡**（皮组 0——preset 消费面） |
| **stump-bark-decayed**（T027.2 新增） | 同纵裂基 + **剥落谱**（斑内去沟 + 灰白提亮 + 斑缘暗接）+ 苔覆带 v∈[0.30,0.62]±0.13 破碎边缘（rock-moss 苔带同构——底色语义树皮↔苔绿） | **tree_stump decayed 腐朽卡**（皮组 0） |
| **stump-face**（T027.2 新增） | 断面木质：**同心年轮环带 v=ρ fract 交替 ×10 环**（春材浅/秋材深——中距不逐环可辨读整体环纹理）+ 中心髓区 v<0.05 微暗 + 心腐 v<heartR 深褐黑叠色 + rim v>0.70 轻暗化（径裂边缘配合几何 V 槽自阴影） | **tree_stump 断面组 1 两卡恒色共享键**（**断面不入卡**——preset 只改皮相〔D44「冠变干不变」同则移植：皮变断面不变〕） |
| **pebble-smooth**（T027.3 新增） | 河磨卵石光滑面：各向同性矿物色斑（vnoise）+ 细颗粒缎面微起伏 + 基部土接壤暗带，**零方向槽**（水中翻滚研磨 = 各向同性磨蚀——与 rock-grain 竖向侵蚀槽〔风化立石语言〕读向正交；光泽读向走底色/roughness 参数面）；成本 4× hash21 等效（rubber-mold 同档） | **field_rock 圆/次圆槽干石卡**（default/ochre 跨底色同键共享 program）——**磨圆谱位分基面**：同资产干石双基面按槽谱位路由（棱角/次棱 rock-grain ∥ 圆/次圆 pebble-smooth），与 flatShading 分流同轴 ⇒ program 数持平 |
| **pebble-moss**（T027.3 新增） | 同 pebble 光滑基面（`PEBBLE_SURFACE_GLSL` 单源公共段）+ **上部苔被带** smoothstep(0.42,0.60) ± 破碎 0.11（带位推导 = 埋入比 [1/6,1/3] × 70% 暴露面积；与 rock-moss 下部带 [0.34,0.58] 镜像）+ 下部线性色域通道比 ×(0.850,0.846,2.005 还原 default 底色（027.1 线性换算先例内建——先回验 rock-moss 档逐位一致）；苔糙 +0.05/石 −0.05；成本 7×（rock-grain 同档） | **field_rock moss 苔面卡全槽单键**（野外语境覆位：溪流石上部+侧面 ~70% [P5] vs rock-moss 观赏语境下部带——**覆位语境相反不直复用**；棱角槽露石段为光滑基记档次要位） |
| **deadwood-bark-decayed**（T027.4 新增） | 同 stump-bark-decayed 剥落/灰白/纵裂基（`STUMP_BARK_GLSL` 公共段单源共享——**语言承接零改动**）+ **苔覆 u 域重力梯度带**：覆率剖面 × 噪声阈值模型（d=\|u−0.5\|×2 → cov = 0.04+0.86·pow(0.5+0.5·cos(πd),1.3)——三锚 0.90 顶/0.39 侧/0.04 底 = Spec §6 照片带中值 → smoothstep 破碎斑覆率跟踪，非固定带边）；苔绿通道比 vec3(2.078,2.873,1.664)（线性色域换算独立回验）；成本 13×（stump-bark-decayed 同档） | **deadwood decayed 腐朽卡皮组 0**（倒木上面主导梯度带：上面 70–90% → 侧面递减 → 底面 0–5% vs 树桩侧面 v 位置带——**覆位语境链第三数据点：语境不同即新键**；default 卡无苔覆 = DB44 Ⅰ–Ⅱ 级无苔生物学设计取舍记档） |

> 批 B（T025.2）**零新配方**：全部复用谱系（paint-matte-fade / metal-brush-pole / metal-brush-worn / grain-fine / cast-iron）+ 纯底材不注入件（花箱内衬白/土面深褐）——「复用零新配方」为轻量批最省形态先例；双径柱同配方异底材（骨架 vs 柱底色差走 uniform）= 同键 program 共享的参数化消费面先例。
>
> 批 C（T025.3）**零新配方连例**：复用 metal-brush-pole / grain-fine / paint-matte-fade / cast-iron 四配方 + 纯底材不注入件 ×7（视窗深色/装饰球/黑面板/急停红/灯带 emissive/黑缆）——「零新配方」两批连例成立，轻量批配方谱系自洽的默认形态。
>
> T027.4 枯倒木**域内首次跨资产承接评估**：stump-bark / stump-face 两键直复用（皮/断面语言同域跨资产共享 program 首例）+ deadwood-bark-decayed 一新键（苔覆 u 域梯度带语境不同）——自然物域「全承接候选」判据化先例：皮/断面/腐朽语言承接评估独立于苔覆覆位评估，后者按 027.3 语境判据单独裁决。

## 3. 结构先例（可复用模式）

- **单值材质形态**：全部件同配方时 mergeGeometries(parts, false) 不生成分组——单 draw call（散布主力件性能位）；测试断言面为「数组=分组对齐 / 单值=无分组」双形态（facilityAssets.test 先例）。
- **手工构面纪律**：非基元截面（梯形/弧拱）手写 BufferGeometry——逐面 4 顶点、平面解析法线、每面 uv 满 0–1 域（配方按 Box 型 0–1 域设计的前提）、绕序交叉积复核、setIndex 索引化与基元 merge 兼容。
- **反光件处理**：纯底材不注入（亮色 + roughness 0.3–0.4 + emissive 同色 0.25——弱于灯板 1.5 的「暗处可读」档）；色值注释引证据域。
- **段式件标准段长**：D19.2 契约不扩（无长度 build 参数）——护栏/隔离栏/减速带按 Spec 锚定标准段长定一档几何，多段拼接归放置/散布。
- **色卡设施移植**：锥 preset = 只改基调面材质底色（几何/分层/结构面不变）；未知卡防御归默认；swatch 与底色同源。
- **挤出开孔（批 B）**：面内真实开孔（休闲桌 Φ50 伞孔）= Shape + holes 挤出 → `mergeVertices` 焊接转索引（保与基元 mergeGeometries 兼容）；孔阵语义在面数预算内可减配（冲孔阵不建模）。
- **曲面自建 uv（批 B）**：极坐标扇形面（伞面八片）u 环绕 / v 径向，接缝 u=0/1 重复顶点 = uv wrap 正确写法（Torus/Cylinder 基元 uv 恒 [0,1]² 同理满域）；极坐标 uv 上各向同性噪声配方有半径收缩条纹集中风险（批 B 伞顶亚阈值记档）。
- **低仰角不可辨语义（批 B）**：顶部开口类件（花箱土面）在标准低机位被近壁遮挡 = 与真实物一致非缺陷——高仰角补图（view elevationDeg 50–55）取证，不因此改几何。
- **贴地微凸安装语义（批 C）**：产品**埋深 ≠ 视觉露出高**——齐平安装类件（井盖）建露出语义（盖面 +齐平带中值、框缘微凸顶 = maxY、盖面低于框缘内沉读向），产品深度数字不消费为几何高度；Speedbump/Wheelstop「建视觉露出高」先例的判定式表达。埋深类部件（沉井筒壁/沉腔）以镜像法线内壁表达。
- **真凹孔环带分段（批 C）**：平面环带上开凹孔 = Ring 弧段按孔位让位（切线角 asin 闭合）+ 沉孔筒 `scale(-1,1,1)` 镜像法线内壁 + 沉腔托板封底——孔不凸出、maxY 恒 = 环带顶（浇筑孔/泄水孔通用）。
- **单值材质合批第二例（批 C）**：manhole 整件单配方 merge useGroups=false（批 A pedestrian_barrier 后第二例）——单相材质件（铸铁原色）1 draw call。
- **设备件 family 缺席先例（批 C）**：taxonomy = `{category:'facility'}` 不填 family（无诚实归属——§8 不投机；GLB device 目录「同名大类无 family」同粒度）——EXPECTED_TAXONOMY 无 family 行第三例（seedstack 先例后），family 值扩展留消费者聚簇后（T028）。
- **size:N 多槽轻量消费先例（T027.1）**：shapeFamily 声明是 D19 通用架构机制——simple-asset 的「形态槽随机路由」分裂信号指**树族式家族形态向量体系**（族级 Baseline 对账/形态筛选门/契约层），轻量 size:N 声明 + 本资产私有槽谱（差异轴记模块头）不触发分裂；与 size:1 色卡闸门（D50）正交组合 = 多槽 × 卡首例（槽谱位跨卡几何共享）。
- **埋深语义资产先例（T027.1）**：下端埋土类资产（「山有脉石有根」）几何 minY<0 为正确形态——贴地纪律让位于现实语义；公共落带断言升级双域（贴地 =0 ∥ 埋深 ≥ −30%×声明高带上界）；meta.heightRange 报**全高带**（max−min 与断言口径统一），露出高带记模块头。
- **配方烘入通道比的线性色域换算（T027.1 首证实测）**：GLSL 内烘入的通道比常量必须按**线性工作色域**换算（three r186 默认色彩管理）——sRGB 域直除比值会被线性化削弱约一半（首版 (0.837,0.830,1.271) → 修正 (0.685,0.669,1.664)）；后续色相域配方首查项。
- **径裂真几何先例（T027.2）**：放射状裂缝类语义（树桩径裂/石缝）在 per-seed 方位、无 per-instance 通道的语境下 = **真实几何 V 槽**（顶面与顶缘同函数下陷 = rim 缺口连续）非材质 u 域放射线——贴图放射线会跨实例错位。
- **断面/基调分区恒色共享键（T027.2）**：多部件资产中非变体面（树桩断面年轮）与 preset 面（皮）分区——恒色部件用**两卡共享配方键**（stump-face）+ preset 面换键或换底色；「皮变断面不变」= D44「冠变干不变」在分区恒色面的移植。
- **树族皮语言跨域引用先例（T027.2）**：natural-prop 等非 plant 域资产引用树族皮语言（broadleaf.md 谱系）= **参数面私有实现 + 头注引用记档**（「引用非复制」）——plant: 物种自键系程序键不可跨域消费（assetTaxonomy 键唯一性约束），facility: 域配方须新建或纯底材。
- **单基元单材质零分组先例（T027.3）**：单材质面散布主力件的最简合批形态 = 单基元（无部件 merge）+ clearGroups + 单材质返回——较 pedestrian_barrier/manhole 的 `mergeGeometries(parts,false)` 单值先例更简（零合并开销、组数恒 1 不随卡变）；presets 换卡只换单一材质实例的配方/底色。
- **磨圆谱位分基面先例（T027.3）**：同资产干石卡按形态谱位路由双基面配方（棱角/次棱槽 rock-grain ∥ 圆/次圆槽 pebble-smooth）——形态语义与材质语言读向对齐（风化侵蚀槽 = 静止立石语言 ∥ 河磨光滑 = 搬运磨蚀语言）；谱位分流与 flatShading 分流同轴时 program 数不增。
- **苔覆覆位语境反转记档（T027.3）**：苔面配方复用评估先问覆位语境——观赏置石（下部/阴面带）vs 野外溪流石（上部+侧面高覆率）覆位相反，直复用会把苔画在埋土段（语义错误）；语境不同即新键（带位烘 GLSL 常量，零 uniform 纪律不破），跨资产苔绿底色同源保持族语义一致。
- **粒径两段离散域界操作化（T027.3）**：同族相邻资产的数值带域界（置石带 vs 野石带重叠段语义正交）以**槽带间隙测试锁**操作化（漂石槽带下界 ≥0.3 ∥ 卵石槽带上界 ≤0.2 ∥ 无槽跨 0.2–0.3 间隙）——族门横向差异在单资产测试面预埋，不等族门才发现同质化。
- **躺卧长轴接触 minY 语义（T027.4）**：躺倒类资产（倒木/倒杆）= 第四种接触断言——**长轴接触**：minY 沿全长 ≈0（底母线构造恒贴）+ 微陷带端沉/整体沉降（非单点座埋、非整体下陷）；风倒型根盘抬起端 = 长轴微斜整体躺卧双断言；接触语义谱系四例并置（置石座埋 ∥ 野石球嵌 ∥ 树桩根盘接地 ∥ 倒木长轴接触），后续躺卧件按此谱定位言。
- **重力朝向 uv 帧先例（T027.4）**：覆着/苔覆类**重力函数材质**（覆位 = 相对重力朝向非沿轴位置）的前提 = 周向 u 帧锚定重力——u=0.5 恒重力上面、缝 u=0/1 落底母线（缝处覆率近零双避让）、seed 形变不移帧、meta.variants rotationJitter 限 yaw 不滚轴；固定 u 带即可逐实例正确，零 per-instance 通道（重力函数配方的几何接口契约）。
- **标准域界断言先例（T027.4）**：同族相邻资产的姿态域界有权威标准形式化断言时（DB44 45° 倾斜界：竖桩 ≤45° 高 <1m ↔ 倒木 >45° 长 ≥1m）直接引用为域界证据 + 测试锁操作化（X 展幅 ≥1.4×Y 展幅）——域界记模块头 + 横向并置帧归族门。
- **跨资产材质承接评估范式（T027.4）**：同域跨资产材质语言承接评估逐键独立裁（皮 stump-bark / 断面 stump-face 直复用 = 语言域相同跨资产共享 program 首例 ∥ 苔覆键语境不同即新键 deadwood-bark-decayed）——**「全承接候选」不等于「全承接成立」**：语言承接与覆位语境两判据分离评估，结论判据化记档（覆位语境链三数据点：树桩侧面带 ∥ 野石均匀带 ∥ 倒木上面梯度带）。
- **共享键子面 uv 折叠先例（T027.4）**：恒色共享键（stump-face v=ρ 环带）消费非极坐标子面（纵裂弦面木纹沿长轴）时以 **uv 折叠**对齐共享读向（v=2\|弦位−0.5\|——弦中近髓 v=0/劈缘 v=1，劈裂环迹沿长轴且关于髓线镜像）——零新键代价接入共享配方。

## 4. 导航

- 批 A Spec：`docs/research/traffic-static-reference.md` @1.0（终审通过 2026-09-28）
- 任务书与完成记录：`tasks/025.1-traffic-static.md`
- 取证：`docs/acceptance/T025/025.1/`
- 批 B Spec：`docs/research/rest-static-reference.md` @1.0（终审通过 2026-09-29——四路硬数值独立重拉；检索通道受限重拉经搜狗 + xwboo 替代通道）
- 批 B 任务书与完成记录：`tasks/025.2-rest-static.md`
- 批 B 取证：`docs/acceptance/T025/025.2/`
- 批 C Spec：`docs/research/device-p1-reference.md` @1.0（终审通过 2026-09-29——三路硬数值独立重拉逐字一致；政府公文源 yixing.gov.cn 直拉为最强锚）
- 批 C 任务书与完成记录：`tasks/025.3-device-p1.md`
- 批 C 取证：`docs/acceptance/T025/025.3/`
- T027.1 Spec：`docs/research/garden-rock-reference.md` @1.0（终审通过 2026-10-31——承重锚独立重拉逐位一致：埋深 10cm/H-L 公式/坐凳 40–45cm/三不等/一立一平一卧）
- T027.1 任务书与完成记录：`tasks/027.1-garden-rock.md`
- T027.1 取证：`docs/acceptance/t027/027.1/`
- T027.2 Spec：`docs/research/tree-stump-reference.md` @1.0（终审通过 2026-11-01——交叉构成审查：体量域四锚全双源/通道受限快照锚既例口径）
- T027.2 任务书与完成记录：`tasks/027.2-tree-stump.md`
- T027.2 取证：`docs/acceptance/t027/027.2/`
- T027.3 Spec：`docs/research/field-rock-reference.md` @1.0（终审通过 2026-11-01——承重锚独立重拉：GB 粒组分级定名表三阈值 + 旱溪主锚 + 漂石端单源交叉构成审查；砾石端归表面配方线裁定）
- T027.3 任务书与完成记录：`tasks/027.3-field-rock.md`
- T027.3 取证：`docs/acceptance/t027/027.3/`
- T027.4 Spec：`docs/research/deadwood-reference.md` @1.0（终审通过 2026-11-01——DB44 双镜像 + 滨江/长白山四路独立重拉 + P1/P2 照片亲判；两保守记档：P2 翻起角参考系分歧不进硬约束 ∥ 附录 A 详表单源分级维持）
- T027.4 任务书与完成记录：`tasks/027.4-deadwood.md`
- T027.4 取证：`docs/acceptance/t027/027.4/`
