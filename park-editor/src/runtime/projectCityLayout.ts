/**
 * 城市街区布点表（项目底座）：园区外围不再是草甸，而是贴边的人行道板与环路、每 170 m 一条的格网
 * 街道、街道围出的街区（低层大屋面 / 多层板楼 / 高层塔楼三种体量），铺到城市半径 R，再外是淡出
 * 的铺装带、郊野与远山。
 *
 * - 统一取值（常量）：后面各包——地形铺装、楼宇、底座接线、性能预算——都从这里取数，调参只调这里；
 * - 格网：环路四条边的中心线就是格网原点（离场地中心＝半宽＋10 / 半深＋10），向四方每 170 m 一条
 *   街道。街区矩形＝相邻街线各让半个街宽（4.5 m），贴环路一侧让到环路外沿（离边界 16 m）；场地
 *   正北 / 正南 / 正东 / 正西紧贴环路外沿各有一块夹在两侧环路中心线之间的第一圈街区；
 * - 中央带：夹在两侧环路中心线之间的那条带（x、z 各算）按 CITY_CENTRAL_CELL_MAX 切成 n 个子格，子格
 *   之间是横街（120×90 时 n＝1，不切）。切开（n≥2）时中央子格与另一向各圈都枚举街区，没切开时
 *   只取贴环路的那一圈；
 * - 街区：类型按 t＝r/R 的概率折线（r 取街区中心），贴环路的第一圈固定低 0.80 / 多 0.20，塔楼另设
 *   门槛（r ≥ 0.35R 且簇噪声 > 0.58，不满足时改判多层或低层）；
 * - 楼宇：按三种体量与每街区栋数布点，逐栋按留存率抽稀（0.8R 内全留，到 R 降到 0.25，到 R＋600
 *   消尽），高度按 r 设上限（0.35R 内 30 m，到 0.6R 放开到 120 m）；
 * - 行道树：街区的两条绿化带（多层街区另有庭院中线一行）每 CITY_TREE_PITCH m 一棵，离场地中心近的是带树干
 *   的全档、远的是只有树冠的简档，CITY_TREE_FAR 以外不留（地面上的树影与树冠另由地形着色器画）；
 * - 零依赖纯模块：不 import three，不含任何随时间或调用次序变化的量。随机数全部取自整数格点哈希
 *   （同格点同值）：同一场地尺寸的布点逐位相同。
 *
 * 街道垂距的公式（cityStreetField）后面由地形着色器照抄。本模块被原样打入查看器 ZIP 闭包。
 */

// ——— 半径与过渡带（m）———
/** 城市半径下限：R＝max(2000, 场地半对角线＋CITY_RADIUS_MARGIN)，自场地中心量起。 */
export const CITY_RADIUS_MIN = 2000;
/** 城市半径在场地半对角线之外的余量。 */
export const CITY_RADIUS_MARGIN = 500;
/** 地面铺装自 R 起淡出的宽度（到 R＋1000 淡尽）。 */
export const CITY_FADE = 1000;
/** 楼宇到 R＋600 消尽（留存率在同一距离降到 0）；地形平地带也铺到这里。 */
export const CITY_BUILD_FAR = 600;
/** 郊野缓坡自 R＋600 起升满的宽度（到 R＋2100）。 */
export const CITY_HILL_RISE = 1500;
/** 远山山脚线在 R＋800，再过 CITY_MOUNTAIN_RISE 升满。 */
export const CITY_MOUNTAIN_FLAT = 800;
export const CITY_MOUNTAIN_RISE = 3200;
/** 自然远林自 R＋250 渐多，到 R＋2000 铺满（第 1 轮修图：原 400 / 3000——两公里外看郊野只剩几块淡斑，读不出地貌；近一倍后地平线一带有成片的林）。 */
export const CITY_WOOD_NEAR = 250;
export const CITY_WOOD_FULL = 2000;
/** 场地尺寸非法（零长 / 负 / NaN / 无穷）时的退回场地（产品默认场地）：不让整幅布点算成 NaN。 */
export const CITY_DEFAULT_SITE: Readonly<{ width: number; depth: number }> = { width: 120, depth: 90 };

// ——— 场地人行道板（m）———
/** 板宽（含外侧路缘石）；顶面高出路面 CITY_SIDEWALK_RISE。 */
export const CITY_SIDEWALK_WIDTH = 4;
/** 路缘石宽（板的外侧 0.3 m）。 */
export const CITY_CURB_STONE_WIDTH = 0.3;
export const CITY_SIDEWALK_RISE = 0.15;
/** 路缘线圆角半径；超过场地半短边的一半时取半短边的一半（cityMetrics 里截）。 */
export const CITY_CURB_RADIUS = 6;
/** 内侧立面上沿相对场地边界内缩 0.1 m、下沉 0.03 m（垫进草坪下面）。 */
export const CITY_SIDEWALK_INNER_INSET = 0.1;
export const CITY_SIDEWALK_INNER_DROP = 0.03;

// ——— 环路（离场地边界的距离，m）———
/** 内沿＝人行道外沿。 */
export const CITY_RING_INNER = 4;
export const CITY_RING_WIDTH = 12;
/** 外沿：也是贴环路那一圈街区的内侧边线。 */
export const CITY_RING_OUTER = 16;
/** 中心虚线所在；格网原点到场地边界的距离也是它。 */
export const CITY_RING_CENTER = 10;
/** 两条实线边线：内沿到 6.5、13.5 到外沿是侧带，色乘 CITY_RING_BAND_TINT。 */
export const CITY_RING_LINE_INNER = 6.5;
export const CITY_RING_LINE_OUTER = 13.5;
export const CITY_RING_BAND_TINT = 0.94;

// ——— 格网街道（m）———
export const CITY_STREET_WIDTH = 9;
/** 街距（中心线到中心线）。 */
export const CITY_STREET_PITCH = 170;
/** 街区净宽＝街距−街宽。 */
export const CITY_BLOCK_NET = CITY_STREET_PITCH - CITY_STREET_WIDTH;
/** 中央带切开的目标子格净宽：子格数＝中央带净宽（该向场地边长＋11）除以它、向上取整，至少 1（不切）。 */
export const CITY_CENTRAL_CELL_MAX = 200;
/** 街道两侧的人行道带：自街线（让半个街宽）向外 3 m，外沿一条路缘暗线。 */
export const CITY_STREET_SIDEWALK_WIDTH = 3;
export const CITY_STREET_CURB_LINE_WIDTH = 0.15;

// ——— 铺装（m）———
/** 街区混凝土大板与分缝；CITY_WARM_PAVING_RATIO 的街区改暖色铺装、板 CITY_WARM_SLAB 见方。 */
export const CITY_BLOCK_SLAB = 6;
export const CITY_BLOCK_SLAB_JOINT = 0.04;
export const CITY_WARM_PAVING_RATIO = 0.2;
export const CITY_WARM_SLAB = 3;
/** 场地人行道板 2×2，缝 0.03。 */
export const CITY_SIDEWALK_SLAB = 2;
export const CITY_SIDEWALK_JOINT = 0.03;
/** 标线宽 0.15；中心虚线 4 m 亮、6 m 灭。 */
export const CITY_MARKING_WIDTH = 0.15;
export const CITY_DASH_ON = 4;
export const CITY_DASH_OFF = 6;
/** 按相机距离淡出的起止（m）：标线 150–450、地面分缝 80–300、人行道板缝 60–200。 */
export const CITY_MARKING_FADE: readonly [number, number] = [150, 450];
export const CITY_JOINT_FADE: readonly [number, number] = [80, 300];
export const CITY_SIDEWALK_JOINT_FADE: readonly [number, number] = [60, 200];
/** 铺装钩子返回的粗糙度：沥青 / 街区铺装与人行道 / 标线。 */
export const CITY_ASPHALT_ROUGHNESS = 0.92;
export const CITY_PAVING_ROUGHNESS = 0.88;
export const CITY_MARKING_ROUGHNESS = 0.7;
/**
 * 街区地面的逐板明暗 ±14%（混凝土大板与暖色铺装同式；像素足迹超过板宽的 1/5 起淡、到 1/2 回到平均值）。
 * 「默认场地、机位与铺装」改造时从 ±10% 加大：默认机位下近处街区的板与板要一眼看得出明暗差（±10% 时
 * 相邻板亮度差只有 ±9 级上下，得凑近才看得出）。收口时先到 ±18%，对照截图后收回 ±14%——±18% 在近处
 * 街区像棋盘格。
 */
export const CITY_SLAB_SHADE = 0.14;
/** 铺装的三层噪声（取 uTerrainNoise 的 .b / .r / .a 通道）：[周期 m, 振幅]。 */
export const CITY_PAVE_NOISE: ReadonlyArray<readonly [number, number]> = [[160, 0.06], [24, 0.05], [2.5, 0.03]];
/** 沥青的两层噪声（.r / .g 通道）：[周期 m, 振幅]。 */
export const CITY_ASPHALT_NOISE: ReadonlyArray<readonly [number, number]> = [[3, 0.05], [120, 0.04]];

// ——— 楼宇体量（m）———
/** 楼离街区矩形边线的内缩（街线让了 4.5，故离车行道边 ≥ 8）；沿长边两端各留这么多。 */
export const CITY_BUILDING_INSET = 5;
/** 同街区盒体（裙房、机房除外）的最小间距。 */
export const CITY_BUILDING_GAP = 3;
/** 低层大屋面：n＝clamp(round(可用长 / 55), 2, 8) 栋沿长边一排；lot＝可用长 / n。 */
export const CITY_LOW_LOT = 55;
export const CITY_LOW_COUNT: readonly [number, number] = [2, 8];
/** 长＝clamp(0.68×lot, 24, 64)；深＝clamp(0.25×短边, 22, 36)；高 8–15。 */
export const CITY_LOW_WIDTH_RATIO = 0.68;
export const CITY_LOW_WIDTH: readonly [number, number] = [24, 64];
export const CITY_LOW_DEPTH_RATIO = 0.25;
export const CITY_LOW_DEPTH: readonly [number, number] = [22, 36];
export const CITY_LOW_HEIGHT: readonly [number, number] = [8, 15];
/** 每栋低层屋顶的机房盒：2 个，8–12 × 5–7，高 2.5–3.5。 */
export const CITY_LOW_ROOF_UNITS = 2;
export const CITY_ROOF_UNIT_LENGTH: readonly [number, number] = [8, 12];
export const CITY_ROOF_UNIT_DEPTH: readonly [number, number] = [5, 7];
export const CITY_ROOF_UNIT_HEIGHT: readonly [number, number] = [2.5, 3.5];
/** 多层板楼：n＝clamp(round(可用长 / 62), 2, 7)；lot＝可用长 / n。 */
export const CITY_MID_LOT = 62;
export const CITY_MID_COUNT: readonly [number, number] = [2, 7];
/** 长＝clamp(0.8×lot, 30, 72)；深 13–16；高 18–30，贴环路的第一圈 15–21。 */
export const CITY_MID_WIDTH_RATIO = 0.8;
export const CITY_MID_WIDTH: readonly [number, number] = [30, 72];
export const CITY_MID_DEPTH: readonly [number, number] = [13, 16];
export const CITY_MID_HEIGHT: readonly [number, number] = [18, 30];
export const CITY_MID_HEIGHT_FIRST_RING: readonly [number, number] = [15, 21];
/** 交错排两排，排中心在 ±短边 / 4.5。 */
export const CITY_MID_ROW_OFFSET = 4.5;
/** 高层塔楼：占地 26–34 见方，高 60–120（再按 r 截上限）。 */
export const CITY_TOWER_SIZE: readonly [number, number] = [26, 34];
export const CITY_TOWER_HEIGHT: readonly [number, number] = [60, 120];
/** 每群 4–6 栋，占 2 列 × 2–3 行的格位：列在 ±0.22×长边，行在 −0.27 / 0 / ＋0.27×短边，抖动 ±3。 */
export const CITY_TOWER_GROUP_COUNT: readonly [number, number] = [4, 6];
export const CITY_TOWER_COLUMN = 0.22;
export const CITY_TOWER_ROW = 0.27;
export const CITY_TOWER_JITTER = 3;
/** 塔楼离街区边线的内缩（裙房是群外包再放 6 m，故仍 ≥ 5）。 */
export const CITY_TOWER_INSET = 11;
/** 群下一层裙房：高 9，自塔楼群外包再放 6。 */
export const CITY_PODIUM_HEIGHT = 9;
export const CITY_PODIUM_MARGIN = 6;
/** 塔顶机房：0.6 倍占地见方，高 4–6。 */
export const CITY_TOWER_ROOF_SCALE = 0.6;
export const CITY_TOWER_ROOF_HEIGHT: readonly [number, number] = [4, 6];

// ——— 街区类型 ———
/** 概率表折点：[t, 低, 多, 塔]，t＝r/R；两端之外取端点行。 */
export const CITY_BLOCK_ODDS: ReadonlyArray<readonly [number, number, number, number]> = [
  [0.2, 0.7, 0.3, 0],
  [0.45, 0.4, 0.55, 0.05],
  [0.65, 0.3, 0.5, 0.2],
  [0.8, 0.25, 0.55, 0.2],
  [1, 0.3, 0.6, 0.1],
];
/** 贴环路的第一圈街区固定：[低, 多, 塔]。 */
export const CITY_FIRST_RING_ODDS: readonly [number, number, number] = [0.8, 0.2, 0];
/** 塔楼门槛：r ≥ 0.35R，且簇噪声（格距 500 m 的值噪声）> 0.58。 */
export const CITY_TOWER_MIN_T = 0.35;
export const CITY_CLUSTER_CELL = 500;
export const CITY_CLUSTER_THRESHOLD = 0.58;
/** 高度上限：r＜0.35R 为 30 m，到 0.6R 线性放开到塔楼高度上限。 */
export const CITY_HEIGHT_CAP_NEAR = 30;
export const CITY_HEIGHT_CAP_FULL_T = 0.6;
/** 留存率：r ≤ 0.8R 为 1，到 R 线性降到 0.25，到 R＋CITY_BUILD_FAR 降到 0。 */
export const CITY_KEEP_FULL_T = 0.8;
export const CITY_KEEP_AT_R = 0.25;

/** 街区类型：0 低层 / 1 多层 / 2 塔楼（与楼宇盒体种类的头三种同值）。 */
export const CITY_BLOCK_LOW = 0;
export const CITY_BLOCK_MID = 1;
export const CITY_BLOCK_TOWER = 2;
export type CityBlockType = typeof CITY_BLOCK_LOW | typeof CITY_BLOCK_MID | typeof CITY_BLOCK_TOWER;

/** 楼宇盒体种类：0 低层 / 1 多层 / 2 塔楼 / 3 裙房 / 4 机房。 */
export const CITY_KIND_PODIUM = 3;
export const CITY_KIND_MACHINE = 4;
export type CityBoxKind = CityBlockType | typeof CITY_KIND_PODIUM | typeof CITY_KIND_MACHINE;

// ——— 楼脚暗边环与立面 ———
/** 楼脚一圈正片叠底暗边：宽 1.5 m，顶点色自墙脚 0.55 渐到外沿 1.0。 */
export const CITY_AO_WIDTH = 1.5;
export const CITY_AO_INNER = 0.55;
export const CITY_AO_OUTER = 1;
/** 多层：层高 3.0、窗距 3.6、窗 2.1×1.5、窗台 0.9、每层阳台带 0.6 高。 */
export const CITY_MID_FLOOR_HEIGHT = 3;
export const CITY_MID_WINDOW_PITCH = 3.6;
export const CITY_MID_WINDOW: readonly [number, number] = [2.1, 1.5];
export const CITY_MID_SILL = 0.9;
export const CITY_MID_BALCONY = 0.6;
/** 塔楼幕墙：格 1.5×3.3、竖梃 0.12、每层实体带 0.9。 */
export const CITY_TOWER_CURTAIN_CELL: readonly [number, number] = [1.5, 3.3];
export const CITY_TOWER_MULLION = 0.12;
export const CITY_TOWER_SPANDREL = 0.9;
/** 低层：每层 4.5 高、带形窗离地 1.2–3.2、竖梃每 6 m；裙房的带形窗同低层首层。 */
export const CITY_LOW_FLOOR_HEIGHT = 4.5;
export const CITY_LOW_STRIP_WINDOW: readonly [number, number] = [1.2, 3.2];
export const CITY_LOW_MULLION_PITCH = 6;
/** 女儿墙 0.6 高（×0.85）、勒脚 0.4 高（×0.80）。 */
export const CITY_PARAPET_HEIGHT = 0.6;
export const CITY_PARAPET_TINT = 0.85;
export const CITY_PLINTH_HEIGHT = 0.4;
export const CITY_PLINTH_TINT = 0.8;
/** 立面底部 0–3.5 m 压暗到 0.78；逐楼明暗 ×0.93–1.07。 */
export const CITY_BASE_DARK_HEIGHT = 3.5;
export const CITY_BASE_DARK = 0.78;
export const CITY_BUILDING_SHADE: readonly [number, number] = [0.93, 1.07];
/** 窗格在相机 600–1800 m 间由细格换成 4 层一道 ±4% 的粗条带。 */
export const CITY_WINDOW_FADE: readonly [number, number] = [600, 1800];
export const CITY_COARSE_BAND_FLOORS = 4;
export const CITY_COARSE_BAND_AMPLITUDE = 0.04;
/**
 * 玻璃的反光（第 2 轮修图）：材质里没有环境反射可借（金属度 0，法向入射只有 4%），改按格画——逐格在
 * [下限, 上限] 间抽一份「映着天」的份额，再加 CITY_GLASS_GRAZING × 掠射度的平方；细格在远处换成粗条带时一并退出。
 */
export const CITY_GLASS_REFLECT: readonly [number, number] = [0.16, 0.6];
export const CITY_GLASS_GRAZING = 0.4;
/**
 * 墙面细节（第 2 轮修图）：每层楼板处一道 CITY_SLAB_LINE_HEIGHT m 高的暗线（× CITY_SLAB_LINE_TINT）；竖向
 * 拼缝低层沿竖梃、多层落在窗格交界，宽 CITY_WALL_JOINT_WIDTH m（× CITY_WALL_JOINT_TINT）；细颗粒是半米一格的
 * 白噪 ±CITY_WALL_GRAIN，像素足迹超过四分之一格就退出。
 */
export const CITY_SLAB_LINE_HEIGHT = 0.08;
export const CITY_SLAB_LINE_TINT = 0.88;
export const CITY_WALL_JOINT_WIDTH = 0.08;
export const CITY_WALL_JOINT_TINT = 0.92;
export const CITY_WALL_GRAIN = 0.03;
export const CITY_WALL_GRAIN_CELL = 0.5;
/** 墙粗糙度 0.9、玻璃 0.45，金属度都是 0。 */
export const CITY_WALL_ROUGHNESS = 0.9;
export const CITY_GLASS_ROUGHNESS = 0.45;
export const CITY_METALNESS = 0;
/** 低层屋面每 12 m 一道 ±5% 的条带。 */
export const CITY_ROOF_BAND_PITCH = 12;
export const CITY_ROOF_BAND_AMPLITUDE = 0.05;

// ——— 色（sRGB）———
/** 地面：沥青 / 环路侧带 / 标线 / 街区混凝土 / 暖色铺装 / 街侧人行道带 / 路缘暗线。 */
/** 沥青（第 2 轮修图自 #4f5154 再降一档：两公里外高空看，路网是整片浅灰里唯一的暗线，深一点才穿得过雾霭）。 */
export const CITY_ASPHALT_COLOR = '#494b4e';
export const CITY_RING_BAND_COLOR = '#4a4c4f';
export const CITY_MARKING_COLOR = '#d9d7cf';
/** 街区混凝土与暖色铺装比初值各降约一成：从高处看整片浅灰再叠上雾霭，城市会读成灰白的一片。 */
export const CITY_BLOCK_COLOR = '#827e77';
export const CITY_WARM_PAVING_COLOR = '#898274';
export const CITY_STREET_SIDEWALK_COLOR = '#928e86';
export const CITY_CURB_LINE_COLOR = '#6e6b66';
/** 街区绿化带：草坪两色（按噪声混合）、停车场沥青与车位线、树冠两色（画在地上的树冠与立体树共用）。 */
export const CITY_LAWN_COLORS: readonly [string, string] = ['#61814a', '#6d8b50'];
export const CITY_PARKING_COLOR = '#4e5054';
export const CITY_PARKING_LINE_COLOR = '#c4c2ba';
export const CITY_TREE_COLORS: readonly [string, string] = ['#3a6231', '#4c7c3e'];
/** 场地人行道板 / 路缘石（顶面倒角）/ 内侧立面。 */
export const CITY_SIDEWALK_COLOR = '#a6a39c';
export const CITY_CURB_STONE_COLOR = '#8d8a84';
export const CITY_CURB_STONE_TOP_COLOR = '#b3b0a9';
export const CITY_SIDEWALK_INNER_COLOR = '#76736d';
/** 楼墙：低层与多层各四色（逐楼按种子取一），塔楼两色；裙房纯色。 */
export const CITY_LOW_WALL_COLORS: ReadonlyArray<string> = ['#c4bfb3', '#b9b3a6', '#c9c2b4', '#a9a398'];
export const CITY_MID_WALL_COLORS: ReadonlyArray<string> = ['#d2ccc0', '#c6bfb1', '#bdb5a6', '#d8d3c8'];
export const CITY_TOWER_WALL_COLORS: ReadonlyArray<string> = ['#c3c8cc', '#d6d3cc'];
export const CITY_PODIUM_COLOR = '#8f8b84';
/** 屋面 / 低层屋面 / 玻璃 / 塔楼玻璃；玻璃映着天的那份亮色（按 CITY_GLASS_REFLECT 掺进玻璃）。 */
export const CITY_ROOF_COLOR = '#9c9890';
export const CITY_LOW_ROOF_COLOR = '#a7a39b';
export const CITY_GLASS_COLOR = '#33404a';
export const CITY_TOWER_GLASS_COLOR = '#3a4854';
export const CITY_GLASS_SKY_COLOR = '#8fa3b4';
export const CITY_TOWER_GLASS_SKY_COLOR = '#8498a9';
/** 郊野灰绿两色（按低频噪声在 CITY_COUNTRY_BLEND 两端间 smoothstep 混合）、细斑驳 ±8%；远林沿用原 woodColor 式。 */
export const CITY_COUNTRY_COLORS: readonly [string, string] = ['#8c9272', '#6f7c58'];
export const CITY_COUNTRY_BLEND: readonly [number, number] = [-0.35, 0.35];
export const CITY_COUNTRY_MOTTLE = 0.08;
export const CITY_WOOD_COLOR = '#31572a';

// ——— 楼宇投影 ———
/**
 * 楼宇不进阴影 pass（阴影相机只盖场地周围），投影改在地面的片元里解析求交：自片元朝太阳方向的射线
 * 与楼盒求交，命中就压掉直射阳光（天空光不压）。楼盒按「投影够得着哪些格」登记进一张空间索引：
 * 格边长 CITY_SHADE_CELL m，每格最多 CITY_SHADE_PER_CELL 个楼盒；太阳方向变了就重建索引（只传两张小纹理）。
 */
export const CITY_SHADE_CELL = 16;
export const CITY_SHADE_PER_CELL = 8;
/** 投影离楼的最大长度（米，沿地面量）：最后 30% 淡出——太阳很低时投影不至于拖出一公里。 */
export const CITY_SHADE_REACH = 320;
/**
 * 投影边缘的柔和度（沿光线量的交叠长度，米）＝像素足迹（世界坐标三轴 fwidth 之和）×系数，夹在上下限
 * 之间，再除以太阳高度角正弦（下限 CITY_SHADE_SUN_MIN_SINE）：近处是抗锯齿的一线，远处随足迹放大、
 * 亚像素的投影摊成淡影而不闪。
 */
export const CITY_SHADE_SOFTNESS = 0.4;
export const CITY_SHADE_SOFT_MAX = 20;
export const CITY_SHADE_FOOTPRINT = 1;
export const CITY_SHADE_SUN_MIN_SINE = 0.25;
/** 太阳方向各分量的绝对值下限：求交要除以它，免除去零。 */
export const CITY_SHADE_SUN_MIN = 1e-3;
/** 索引槽与楼盒两张浮点纹理的宽（2 的幂）：片元里用位运算折行。 */
export const CITY_SHADE_TEXTURE_WIDTH = 2048;

// ——— 街区地面（画在街区地面上，不加几何）———
// 第 2 轮修图：街区以硬质为主（混凝土大板 / 暖色铺装），绿化的占比压到一成半到两成半——第 1 轮把小路以内
// 大半画成草坪，近处读成「公园草地上摆了几栋楼」。
/** 街区四周紧贴街侧人行道带的硬质小路宽（米）。 */
export const CITY_BLOCK_PATH = 4;
/** 路侧绿化带：小路以内、贴着街区两条长边的草坪带（米）；行道树落在带的中线上。 */
export const CITY_BLOCK_VERGE = 6;
/**
 * 低层街区里带停车场的比例（第 1 轮 0.6，当时只在一侧铺 17 m 宽的一块）：楼排两侧各一片，自楼排硬质带的外沿
 * 铺到绿化带前 CITY_BLOCK_PARKING_SETBACK m 处——两排车位夹一条通道，周而复始，画车位线。
 */
export const CITY_BLOCK_PARKING_RATIO = 0.7;
export const CITY_BLOCK_PARKING_SETBACK = 4;
/** 没有停车场的低层街区：楼排两侧各留一条这么宽的货场（大板地面压暗一成），免得整块街区只剩一片同色的硬质。 */
export const CITY_BLOCK_YARD_DEPTH = 12;
/** 车位：宽 2.6 m、深 5.2 m，两排车位之间留 6 m 通道。 */
export const CITY_PARKING_STALL = 2.6;
export const CITY_PARKING_STALL_DEPTH = 5.2;
export const CITY_PARKING_AISLE = 6;
/** 多层街区两排楼各带一条硬质带（楼深上限 16 加两侧各 2 m）；两排的硬质带之间到对面硬质带是草坪庭院。 */
export const CITY_MID_STRIP = 10;
/** 整块保持硬质的街区比例（广场／货场）：没有绿化带，也没有树。 */
export const CITY_BLOCK_PLAZA_RATIO = 0.15;

// ——— 行道树 ———
/**
 * 树的格点哈希 seed：沿带抖动、横向抖动、冠半径、取色、去留依次用 seed 到 seed＋4。地形着色器画树影与远处
 * 的树冠时用同一把、同一套键（planCityTrees），画在地上的树与立体的树才在同一个位置。
 */
export const CITY_TREE_SEED = 0x9e3779b9;
/**
 * 沿绿化带（与多层街区的庭院中线）每 CITY_TREE_PITCH m 一棵：沿带抖动 ±CITY_TREE_JITTER[0] m、横向
 * ±CITY_TREE_JITTER[1] m；树冠半径 [下限, 上限] m（立体树的缩放就是它，几何的冠半径是 1）。
 */
export const CITY_TREE_PITCH = 9;
export const CITY_TREE_JITTER: readonly [number, number] = [1, 0.8];
export const CITY_TREE_RADIUS: readonly [number, number] = [2.4, 3.3];
/**
 * 立体树（实例化，两档）：离场地中心 CITY_TREE_NEAR m 内是带树干的全档，之外是只有树冠的简档；自
 * CITY_TREE_FADE m 起逐棵抽稀，到 CITY_TREE_FAR m 消尽——再远的树在画面里不足十来个像素高，只留画在地面上的
 * 树冠（高处俯视时读成沿街的树列）。
 */
export const CITY_TREE_NEAR = 320;
export const CITY_TREE_FADE = 700;
export const CITY_TREE_FAR = 950;

// ——— 性能预算 ———
/** 新增绘制次数与三角形数的上限。 */
export const CITY_MAX_DRAW_CALLS = 20;
export const CITY_MAX_TRIANGLES = 200000;

/** 布点随机数的种子：布点与草坪 seed 无关（街区属于环境），每次都逐位相同。 */
const CITY_SEED = 0x3c6ef372;
/** 簇噪声的种子：自布点种子派生，免得与「街区序号 × 通道」的哈希下标撞键。 */
const CLUSTER_SEED = CITY_SEED ^ 0x5bd1e995;
/** 低层屋顶的机房盒离屋面边线的内缩。 */
const ROOF_UNIT_INSET = 2;
/** 塔楼 4 栋时三行里取两行的三种取法。 */
const TOWER_ROW_PAIRS: ReadonlyArray<readonly [number, number]> = [[-1, 0], [-1, 1], [0, 1]];

/** 场地尺寸（米）；非法时各函数按 CITY_DEFAULT_SITE 算。 */
export type CitySite = Readonly<{ width: number; depth: number }>;

export interface CityMetrics {
  /** 场地半宽 / 半深。 */
  halfWidth: number;
  halfDepth: number;
  /** 环路外沿离场地边界的距离。 */
  ringOut: number;
  /** 格网原点：环路中心线的 |x| / |z|（＝半宽＋10 / 半深＋10）。 */
  latticeX: number;
  latticeZ: number;
  /** 中央带的子格数（该向）：中央带净宽（场地边长＋11）除以 CITY_CENTRAL_CELL_MAX 向上取整，至少 1（＝不切）。 */
  centralCellsX: number;
  centralCellsZ: number;
  /** 中央带子格的节距（米）＝子格净宽＋街宽：第 j 个子格占 [−格网原点＋j·节距＋半街宽, −格网原点＋(j＋1)·节距−半街宽]。 */
  centralPitchX: number;
  centralPitchZ: number;
  /** 路缘线圆角半径（不超过场地半短边的一半）。 */
  curbRadius: number;
  /** 城市半径 R。 */
  cityRadius: number;
  /** 铺装淡尽：R＋1000。 */
  fadeEnd: number;
  /** 楼宇消尽、地形平地带外沿：R＋600。 */
  buildFar: number;
  /** 郊野缓坡升满：buildFar＋1500。 */
  hillRise: number;
  /** 远山山脚线：R＋800。 */
  mountainFlat: number;
  /** 自然远林渐多的起止：R＋400、R＋3000。 */
  woodNear: number;
  woodFull: number;
}

/**
 * 中央带切格（x、z 各算）：格网原点 lattice＝S/2＋10 时中央带净宽 Bc＝2·lattice−9（＝S＋11），格数
 * n＝max(1, ceil(Bc/CITY_CENTRAL_CELL_MAX))，子格净宽 c＝(Bc−9(n−1))/n，节距 p＝c＋9。返回 [n, p]；
 * n＝1 时不切，节距就是 2·lattice。
 */
function centralSplit(lattice: number): readonly [number, number] {
  const net = 2 * lattice - CITY_STREET_WIDTH;
  const cells = Math.max(1, Math.ceil(net / CITY_CENTRAL_CELL_MAX));
  return [cells, (net - CITY_STREET_WIDTH * (cells - 1)) / cells + CITY_STREET_WIDTH];
}

/** 场地各项半径与格网原点；尺寸非法（零长 / 负 / NaN / 无穷）时按 120×90 算。 */
export function cityMetrics(site: CitySite): CityMetrics {
  const width = Number.isFinite(site.width) && site.width > 0 ? site.width : CITY_DEFAULT_SITE.width;
  const depth = Number.isFinite(site.depth) && site.depth > 0 ? site.depth : CITY_DEFAULT_SITE.depth;
  const halfWidth = width / 2;
  const halfDepth = depth / 2;
  const cityRadius = Math.max(CITY_RADIUS_MIN, Math.hypot(halfWidth, halfDepth) + CITY_RADIUS_MARGIN);
  const buildFar = cityRadius + CITY_BUILD_FAR;
  const latticeX = halfWidth + CITY_RING_CENTER;
  const latticeZ = halfDepth + CITY_RING_CENTER;
  const [centralCellsX, centralPitchX] = centralSplit(latticeX);
  const [centralCellsZ, centralPitchZ] = centralSplit(latticeZ);
  return {
    halfWidth,
    halfDepth,
    ringOut: CITY_RING_OUTER,
    latticeX,
    latticeZ,
    centralCellsX,
    centralCellsZ,
    centralPitchX,
    centralPitchZ,
    curbRadius: Math.min(CITY_CURB_RADIUS, Math.min(halfWidth, halfDepth) / 2),
    cityRadius,
    fadeEnd: cityRadius + CITY_FADE,
    buildFar,
    hillRise: buildFar + CITY_HILL_RISE,
    mountainFlat: cityRadius + CITY_MOUNTAIN_FLAT,
    woodNear: cityRadius + CITY_WOOD_NEAR,
    woodFull: cityRadius + CITY_WOOD_FULL,
  };
}

export interface CityStreetField {
  /** 到场地矩形的距离（场地内为 0）。 */
  edge: number;
  /** 到最近一条街中心线的垂距：格网街道、环路中心线与切开中央带的横街一并算，街区内最长到街距（中央带里是子格节距）的一半。 */
  street: number;
  /** 到环路中心线的垂距（场地内按 edge＝0 算）。 */
  ring: number;
}

/** 一条轴：格网原点、中央带子格数、子格节距（取自 CityMetrics 的该向三个量）。 */
interface CityAxis {
  lattice: number;
  cells: number;
  pitch: number;
}

const axisX = (metrics: CityMetrics): CityAxis => ({ lattice: metrics.latticeX, cells: metrics.centralCellsX, pitch: metrics.centralPitchX });
const axisZ = (metrics: CityMetrics): CityAxis => ({ lattice: metrics.latticeZ, cells: metrics.centralCellsZ, pitch: metrics.centralPitchZ });

/** 中央带切开（子格数 ≥ 2）才有横街、中央子格才与另一向各圈枚举街区；没切开时仍是整条一条带。 */
const isCut = (axis: CityAxis): boolean => axis.cells >= 2;

/**
 * 一条轴上的街垂距（米，带符号；绝对值＝到该向最近一条街中心线的距离），地形着色器的 cityStreetOffset 照抄。
 * 格网原点以外：t＝|v|−lattice，k＝max(floor(t/街距＋0.5), 0)，垂距＝t−街距·k（k＝0 就是环路中心线）。格网
 * 原点以内：没切开时同式（k＝0，量到环路中心线）；切开时改以 q＝v＋lattice 量，垂距＝q−节距·floor(q/节距＋0.5)
 * ——k＝0 与 k＝子格数 是两侧环路中心线，中间的 k 是横街。两种量法在环路中心线上都是 0。
 */
function axisStreetOffset(value: number, axis: CityAxis): number {
  const t = Math.abs(value) - axis.lattice;
  if (t >= 0 || !isCut(axis)) {
    return t - CITY_STREET_PITCH * Math.max(Math.floor(t / CITY_STREET_PITCH + 0.5), 0);
  }
  const q = value + axis.lattice;
  return q - axis.pitch * Math.floor(q / axis.pitch + 0.5);
}

/**
 * 世界点 (x, z) 处的三个距离（米）。street 的公式后面地形着色器照抄（见 axisStreetOffset）：每向各取到最近
 * 一条街中心线的垂距——格网街道、环路中心线、切开中央带的横街一并算——两向取小。
 */
export function cityStreetField(x: number, z: number, metrics: CityMetrics): CityStreetField {
  const edge = Math.hypot(
    Math.max(Math.abs(x) - metrics.halfWidth, 0),
    Math.max(Math.abs(z) - metrics.halfDepth, 0),
  );
  const street = Math.min(Math.abs(axisStreetOffset(x, axisX(metrics))), Math.abs(axisStreetOffset(z, axisZ(metrics))));
  return { edge, street, ring: Math.abs(edge - CITY_RING_CENTER) };
}

/**
 * 自原点出发、方位角 angle（x＝cos、z＝sin）的射线与「半宽 halfWidth、半深 halfDepth、圆角半径
 * radius」的圆角矩形的交点，写入 out[index]（x）、out[index + 1]（z）。圆角矩形＝内缩 radius 的矩形
 * 向外等距 radius 的轮廓，所以直边只到 |z| ≤ halfDepth − radius，其余方位打在角部圆弧上——
 * projectTerrain.ts 的 contourPoint 是它 offset 固定等于圆角半径的特例。
 */
export function roundedRectPoint(
  angle: number, halfWidth: number, halfDepth: number, radius: number, out: Float64Array, index: number,
): void {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const alongX = Math.abs(cosine);
  const alongZ = Math.abs(sine);
  const corner = Math.min(Math.max(radius, 0), Math.min(halfWidth, halfDepth));
  const innerX = halfWidth - corner;
  const innerZ = halfDepth - corner;
  // 候选一：|x| = halfWidth 的直边；候选二：|z| = halfDepth 的直边；都落不进直段，射线打在角部
  // 圆弧上——解一元二次取外侧重根。
  const reachX = alongX > 0 ? halfWidth / alongX : Infinity;
  const reachZ = alongZ > 0 ? halfDepth / alongZ : Infinity;
  let x: number;
  let z: number;
  if (reachX * alongZ <= innerZ) {
    x = Math.sign(cosine) * halfWidth;
    z = x * (sine / cosine);
  } else if (reachZ * alongX <= innerX) {
    z = Math.sign(sine) * halfDepth;
    x = z * (cosine / sine);
  } else {
    const projection = innerX * alongX + innerZ * alongZ;
    const reach = projection + Math.sqrt(Math.max(
      projection * projection - (innerX * innerX + innerZ * innerZ - corner * corner), 0,
    ));
    x = reach * cosine;
    z = reach * sine;
  }
  out[index] = x;
  out[index + 1] = z;
}

export interface CityBlock {
  /** 街区矩形（世界 xz，米）：x0 < x1、z0 < z1。 */
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  /** 矩形中心，及其到场地中心的距离 r（类型按它判）。 */
  x: number;
  z: number;
  r: number;
  /**
   * 该向的圈数：≥ 0＝原点以外隔着的格网街道条数（0＝该侧贴环路）；−1＝跨场地中轴的中央带（夹在两侧环路
   * 中心线之间；切开时是其中任一个子格，子格不另编号，按街区矩形的位置分）。没切开的中央带只出现在另一向
   * 贴环路的那一圈；切开的与另一向各圈都枚举。两向有一个为 0 就是第一圈。
   */
  ringX: number;
  ringZ: number;
  /** 长边朝向：0 长边沿 x、1 长边沿 z（正方形取 0）。 */
  facing: 0 | 1;
  type: CityBlockType;
  /** 枚举序号（0 起，按「x 向带 → z 向带」的固定顺序）：同一场地尺寸下与街区一一对应。 */
  index: number;
}

export interface CityBox {
  /** 盒底中心（世界 xz，米）与盒底标高：落地盒体 0、塔楼立在裙房顶（9）、机房坐在所在楼的屋顶。 */
  x: number;
  z: number;
  y: number;
  /** 占地（米）：w 沿 x、d 沿 z；哪条是长边见 facing。 */
  w: number;
  d: number;
  /** 高（米）。 */
  h: number;
  /** 种类：0 低层 / 1 多层 / 2 塔楼 / 3 裙房 / 4 机房。 */
  kind: CityBoxKind;
  /** 朝向：0 长边沿 x、1 长边沿 z。 */
  facing: 0 | 1;
  /** 种子（0–1）：立面逐楼取色与明暗的随机量。 */
  seed: number;
  /** 所在街区在 planCityBlocks 结果里的下标。 */
  block: number;
}

/** 整数格点 → [0, 1)：同格点同值（写法同 projectTerrain.ts 的 lattice）。 */
function lattice(seed: number, x: number, y: number): number {
  let hash = Math.imul(x, 0x27d4eb2d) ^ Math.imul(y, 0x165667b1) ^ seed;
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

const smooth01 = (value: number): number => (value <= 0 ? 0 : value >= 1 ? 1 : value * value * (3 - 2 * value));

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

/** 哈希值 u（0–1）映到 [min, max]。 */
const between = (u: number, range: readonly [number, number]): number => range[0] + (range[1] - range[0]) * u;

/** 哈希值 u（0–1）等概率映到区间里的一个整数下标（0 起）。 */
const pickIndex = (u: number, count: number): number => Math.min(Math.floor(u * count), count - 1);

/**
 * 布点随机数（0–1）：第 index 个街区、第 building 栋（0＝街区自身的量）的第 channel 个量。
 * 每栋 32 个通道，同下标同值。
 */
function draw(index: number, building: number, channel: number): number {
  return lattice(CITY_SEED, index, building * 32 + channel);
}

/** 值噪声（格距 cell 米，取值 0–1）：四个格点哈希按平滑权重双线性插值。 */
function valueNoise(x: number, z: number, cell: number): number {
  const gridX = Math.floor(x / cell);
  const gridZ = Math.floor(z / cell);
  const weightX = smooth01(x / cell - gridX);
  const weightZ = smooth01(z / cell - gridZ);
  const nearLeft = lattice(CLUSTER_SEED, gridX, gridZ);
  const nearRight = lattice(CLUSTER_SEED, gridX + 1, gridZ);
  const farLeft = lattice(CLUSTER_SEED, gridX, gridZ + 1);
  const farRight = lattice(CLUSTER_SEED, gridX + 1, gridZ + 1);
  const near = nearLeft + (nearRight - nearLeft) * weightX;
  const far = farLeft + (farRight - farLeft) * weightX;
  return near + (far - near) * weightZ;
}

/** 街区类型概率 [低, 多, 塔]：按 t＝r/R 在概率表的折点间线性插值，两端取端点行。 */
function blockOdds(t: number): readonly [number, number, number] {
  const table = CITY_BLOCK_ODDS;
  const first = table[0];
  if (t <= first[0]) return [first[1], first[2], first[3]];
  for (let i = 1; i < table.length; i++) {
    if (t > table[i][0]) continue;
    const from = table[i - 1];
    const to = table[i];
    const blend = (t - from[0]) / (to[0] - from[0]);
    return [
      from[1] + (to[1] - from[1]) * blend,
      from[2] + (to[2] - from[2]) * blend,
      from[3] + (to[3] - from[3]) * blend,
    ];
  }
  const last = table[table.length - 1];
  return [last[1], last[2], last[3]];
}

/** 留存率（逐栋）：r ≤ 0.8R 为 1，到 R 线性降到 0.25，到 R＋600 降到 0。 */
function keepRate(r: number, metrics: CityMetrics): number {
  const radius = metrics.cityRadius;
  if (r <= CITY_KEEP_FULL_T * radius) return 1;
  if (r <= radius) {
    return 1 - (1 - CITY_KEEP_AT_R) * ((r - CITY_KEEP_FULL_T * radius) / ((1 - CITY_KEEP_FULL_T) * radius));
  }
  if (r < metrics.buildFar) return CITY_KEEP_AT_R * (1 - (r - radius) / CITY_BUILD_FAR);
  return 0;
}

/** 高度上限（逐栋）：r＜0.35R 为 30 m，到 0.6R 线性放开到塔楼高度上限。 */
function heightCap(r: number, metrics: CityMetrics): number {
  const t = r / metrics.cityRadius;
  if (t <= CITY_TOWER_MIN_T) return CITY_HEIGHT_CAP_NEAR;
  const full = CITY_TOWER_HEIGHT[1];
  if (t >= CITY_HEIGHT_CAP_FULL_T) return full;
  const blend = (t - CITY_TOWER_MIN_T) / (CITY_HEIGHT_CAP_FULL_T - CITY_TOWER_MIN_T);
  return CITY_HEIGHT_CAP_NEAR + (full - CITY_HEIGHT_CAP_NEAR) * blend;
}

/**
 * 第 ring 圈街区（ring＝0 贴环路）在一条轴上、原点以外一侧的取值范围 [内沿, 外沿]：内侧＝环路
 * 外沿或街线让半个街宽，外侧＝下一条街线让半个街宽。origin 是该轴的格网原点（环路中心线）。
 */
function cellRange(origin: number, ring: number): readonly [number, number] {
  const inner = origin + (ring === 0
    ? CITY_RING_OUTER - CITY_RING_CENTER
    : CITY_STREET_PITCH * ring + CITY_STREET_WIDTH / 2);
  const outer = origin + CITY_STREET_PITCH * (ring + 1) - CITY_STREET_WIDTH / 2;
  return [inner, outer];
}

/** 一条轴上的一个街区带：range 是世界坐标的 [lo, hi]；ring 的含义同 CityBlock.ringX。 */
interface CityBand {
  range: readonly [number, number];
  ring: number;
}

/**
 * 一条轴上 buildFar 以内的全部街区带，顺序固定：原点一侧的第 0 圈、对侧的第 0 圈、原点一侧的
 * 第 1 圈……最后是跨场地中轴的中央带（夹在两侧环路中心线之间）：按 centralSplit 切成 cells 个子格（没切开
 * 就是整条一条），自原点负向一侧起挨个排，各让半个街宽——切开时子格与子格之间就是横街。
 */
function axisBands(axis: CityAxis, far: number): CityBand[] {
  const bands: CityBand[] = [];
  for (let ring = 0; ; ring++) {
    const [inner, outer] = cellRange(axis.lattice, ring);
    // 这一圈的内沿已在 buildFar 之外：再往外的街区中心 r 只会更远。
    if (inner > far) break;
    bands.push({ range: [inner, outer], ring }, { range: [-outer, -inner], ring });
  }
  for (let cell = 0; cell < axis.cells; cell++) {
    const inner = -axis.lattice + axis.pitch * cell + CITY_STREET_WIDTH / 2;
    const outer = -axis.lattice + axis.pitch * (cell + 1) - CITY_STREET_WIDTH / 2;
    bands.push({ range: [inner, outer], ring: -1 });
  }
  return bands;
}

function planBlocks(metrics: CityMetrics): CityBlock[] {
  const blocks: CityBlock[] = [];
  const cutX = isCut(axisX(metrics));
  const cutZ = isCut(axisZ(metrics));
  for (const bandX of axisBands(axisX(metrics), metrics.buildFar)) {
    for (const bandZ of axisBands(axisZ(metrics), metrics.buildFar)) {
      // 中央带 × 中央带是场地与环路本身，不枚举。没切开的中央带只取贴环路的那一圈——场地正北 / 正南 /
      // 正东 / 正西各一块，内沿就是环路外沿；再往外不枚举：那种格子的净宽只有「场地边长＋11」（120×90
      // 时是 131 与 101），不是 161 的街区，留给地面着色。切开的中央带（500×500 时三个子格、净宽 164）
      // 子格与另一向各圈都枚举。
      if (bandX.ring < 0 && bandZ.ring < 0) continue;
      if (bandX.ring < 0 && !cutX && bandZ.ring !== 0) continue;
      if (bandZ.ring < 0 && !cutZ && bandX.ring !== 0) continue;
      const x0 = bandX.range[0];
      const x1 = bandX.range[1];
      const z0 = bandZ.range[0];
      const z1 = bandZ.range[1];
      const x = (x0 + x1) / 2;
      const z = (z0 + z1) / 2;
      const r = Math.hypot(x, z);
      // 街区中心 r ≤ R＋600 才枚举。
      if (r > metrics.buildFar) continue;
      const index = blocks.length;
      const t = r / metrics.cityRadius;
      const odds = bandX.ring === 0 || bandZ.ring === 0 ? CITY_FIRST_RING_ODDS : blockOdds(t);
      const pick = draw(index, 0, 0);
      let type: CityBlockType = pick < odds[0]
        ? CITY_BLOCK_LOW
        : pick < odds[0] + odds[1] ? CITY_BLOCK_MID : CITY_BLOCK_TOWER;
      // 抽到塔楼但不满足门槛（r ≥ 0.35R 且簇噪声 > 0.58）：另抽一次，一半多层、一半低层。
      if (type === CITY_BLOCK_TOWER
        && !(t >= CITY_TOWER_MIN_T && valueNoise(x, z, CITY_CLUSTER_CELL) > CITY_CLUSTER_THRESHOLD)) {
        type = draw(index, 0, 1) < 0.5 ? CITY_BLOCK_MID : CITY_BLOCK_LOW;
      }
      blocks.push({
        x0, x1, z0, z1, x, z, r, ringX: bandX.ring, ringZ: bandZ.ring,
        facing: x1 - x0 >= z1 - z0 ? 0 : 1,
        type,
        index,
      });
    }
  }
  return blocks;
}

/** 全部街区（中心 r ≤ R＋600），按枚举顺序；尺寸非法时按 120×90 算。 */
export function planCityBlocks(site: CitySite): CityBlock[] {
  return planBlocks(cityMetrics(site));
}

/** 街区局部坐标（u 沿长边、v 沿短边，原点在街区中心）→ 世界 x、z。 */
function toWorld(block: CityBlock, u: number, v: number): readonly [number, number] {
  return block.facing === 0 ? [block.x + u, block.z + v] : [block.x + v, block.z + u];
}

/** 街区的长边 / 短边长度。 */
function blockSides(block: CityBlock): readonly [number, number] {
  const width = block.x1 - block.x0;
  const depth = block.z1 - block.z0;
  return block.facing === 0 ? [width, depth] : [depth, width];
}

/**
 * 造一个盒体。(u, v) 是街区局部坐标；long / short 是盒体沿自身长边 / 短边方向的占地，朝向决定
 * 长边沿哪条轴——输出里 w 恒沿 x、d 恒沿 z。
 */
function makeBox(
  block: CityBlock, kind: CityBoxKind, u: number, v: number,
  long: number, short: number, facing: 0 | 1, h: number, y: number, seed: number,
): CityBox {
  const [x, z] = toWorld(block, u, v);
  return {
    x, z, y,
    w: facing === 0 ? long : short,
    d: facing === 0 ? short : long,
    h, kind, facing, seed, block: block.index,
  };
}

/** 沿长边的可用长（＝长边−10，两端各留 5 m 内缩）与 clamp 后的栋数。 */
function usableLength(along: number, lotSize: number, count: readonly [number, number]): readonly [number, number] {
  const usable = along - 2 * CITY_BUILDING_INSET;
  return [usable, clamp(Math.round(usable / lotSize), count[0], count[1])];
}

/** 低层大屋面：沿长边一排，每栋屋顶 2 个机房盒。 */
function planLowRise(block: CityBlock, metrics: CityMetrics, boxes: CityBox[]): void {
  const [along, across] = blockSides(block);
  const [usable, count] = usableLength(along, CITY_LOW_LOT, CITY_LOW_COUNT);
  const lot = usable / count;
  // 末尾的 min 只在 lot 被调到比 24 还短时起作用：保证相邻两栋的间距 ≥ 3。
  const length = Math.min(clamp(CITY_LOW_WIDTH_RATIO * lot, CITY_LOW_WIDTH[0], CITY_LOW_WIDTH[1]), lot - CITY_BUILDING_GAP);
  // 街区窄到放不下 22 m 进深时（例如 10 m 场地正东、正西那两块只有 21 m 宽的中央带街区）收窄进深。
  const depth = Math.min(
    clamp(CITY_LOW_DEPTH_RATIO * across, CITY_LOW_DEPTH[0], CITY_LOW_DEPTH[1]), across - 2 * CITY_BUILDING_INSET,
  );
  const index = block.index;
  for (let k = 1; k <= count; k++) {
    const u = -usable / 2 + (k - 0.5) * lot;
    const [x, z] = toWorld(block, u, 0);
    const r = Math.hypot(x, z);
    if (draw(index, k, 0) >= keepRate(r, metrics)) continue;
    const h = Math.min(between(draw(index, k, 1), CITY_LOW_HEIGHT), heightCap(r, metrics));
    boxes.push(makeBox(block, CITY_BLOCK_LOW, u, 0, length, depth, block.facing, h, 0, draw(index, k, 2)));
    // 两个机房盒分占屋面沿长边的两半，各自离屋面边线留 ROOF_UNIT_INSET。
    const roomAlong = length / 2 - ROOF_UNIT_INSET;
    const roomAcross = depth / 2 - ROOF_UNIT_INSET;
    for (let unit = 0; unit < CITY_LOW_ROOF_UNITS; unit++) {
      const channel = 3 + unit * 7;
      const unitLength = between(draw(index, k, channel), CITY_ROOF_UNIT_LENGTH);
      const unitDepth = between(draw(index, k, channel + 1), CITY_ROOF_UNIT_DEPTH);
      // 横放＝机房盒的长边顺着楼的短边：楼窄到横着放不下就顺着楼的长边放，竖着也放不下就不放。
      const sideways = draw(index, k, channel + 2) < 0.5 && unitLength / 2 <= roomAcross;
      if (unitDepth / 2 > roomAcross) continue;
      const alongHost = sideways ? unitDepth : unitLength;
      const acrossHost = sideways ? unitLength : unitDepth;
      const facing: 0 | 1 = sideways ? (block.facing === 0 ? 1 : 0) : block.facing;
      const du = (unit === 0 ? -1 : 1)
        * Math.max(roomAlong - alongHost / 2, 0) * (0.6 + 0.4 * draw(index, k, channel + 3));
      const dv = (2 * draw(index, k, channel + 4) - 1) * Math.max(roomAcross - acrossHost / 2, 0);
      boxes.push(makeBox(
        block, CITY_KIND_MACHINE, u + du, dv, unitLength, unitDepth, facing,
        between(draw(index, k, channel + 5), CITY_ROOF_UNIT_HEIGHT), h, draw(index, k, channel + 6),
      ));
    }
  }
}

/** 多层板楼：交错排两排，排中心在 ±短边 / 4.5；贴环路的第一圈矮一档。 */
function planMidRise(block: CityBlock, metrics: CityMetrics, boxes: CityBox[]): void {
  const [along, across] = blockSides(block);
  const [usable, count] = usableLength(along, CITY_MID_LOT, CITY_MID_COUNT);
  const lot = usable / count;
  // 同一排里相邻两栋隔一个 lot；末尾的 min 同样只在 lot 很短时起作用。
  const length = Math.min(clamp(CITY_MID_WIDTH_RATIO * lot, CITY_MID_WIDTH[0], CITY_MID_WIDTH[1]), 2 * lot - CITY_BUILDING_GAP);
  const heights = block.ringX === 0 || block.ringZ === 0 ? CITY_MID_HEIGHT_FIRST_RING : CITY_MID_HEIGHT;
  const index = block.index;
  for (let k = 1; k <= count; k++) {
    // 进深在街区窄到放不下时收窄，保住离边线 5 m 的内缩。
    const depth = Math.min(between(draw(index, k, 1), CITY_MID_DEPTH), across - 2 * CITY_BUILDING_INSET);
    const u = -usable / 2 + (k - 0.5) * lot;
    // 排中心名义上在 ±短边 / 4.5；街区很窄时向里收到中线为止。
    const v = (k % 2 === 1 ? -1 : 1)
      * Math.max(Math.min(across / CITY_MID_ROW_OFFSET, across / 2 - CITY_BUILDING_INSET - depth / 2), 0);
    const [x, z] = toWorld(block, u, v);
    const r = Math.hypot(x, z);
    if (draw(index, k, 0) >= keepRate(r, metrics)) continue;
    const h = Math.min(between(draw(index, k, 2), heights), heightCap(r, metrics));
    boxes.push(makeBox(block, CITY_BLOCK_MID, u, v, length, depth, block.facing, h, 0, draw(index, k, 3)));
  }
}

/** 高层塔楼：每群 4–6 栋占 2 列 × 2–3 行的格位，群下一层裙房，塔顶机房。 */
function planTowers(block: CityBlock, metrics: CityMetrics, boxes: CityBox[]): void {
  const [along, across] = blockSides(block);
  const index = block.index;
  const [least, most] = CITY_TOWER_GROUP_COUNT;
  const count = least + pickIndex(draw(index, 0, 2), most - least + 1);
  // 行（短边向）：4 栋取三行里的两行，5 栋取三行去掉一个格位，6 栋占满。
  const rows: ReadonlyArray<number> = count === 4 ? TOWER_ROW_PAIRS[pickIndex(draw(index, 0, 3), 3)] : [-1, 0, 1];
  const skip = count === 5 ? pickIndex(draw(index, 0, 4), 6) : -1;
  // 抖动最多 ±3，且不让相邻两列 / 两行的最窄间距破到 3 以下。
  const jitterAlong = Math.min(CITY_TOWER_JITTER, Math.max(0, (
    2 * CITY_TOWER_COLUMN * along - CITY_TOWER_SIZE[1] - CITY_BUILDING_GAP
  ) / 2));
  const jitterAcross = Math.min(CITY_TOWER_JITTER, Math.max(0, (
    CITY_TOWER_ROW * across - CITY_TOWER_SIZE[1] - CITY_BUILDING_GAP
  ) / 2));
  const towers: CityBox[] = [];
  let cell = -1;
  for (const row of rows) {
    for (const column of [-1, 1]) {
      cell++;
      if (cell === skip) continue;
      // 栋号从 1 起（0 留给街区自身的量）。
      const k = cell + 1;
      const size = between(draw(index, k, 1), CITY_TOWER_SIZE);
      // 格位 ± 抖动，再截到离街区边线 ≥ 11 m 之内。
      const limit = (half: number): number => Math.max(half - CITY_TOWER_INSET - size / 2, 0);
      const u = clamp(
        column * CITY_TOWER_COLUMN * along + (2 * draw(index, k, 3) - 1) * jitterAlong,
        -limit(along / 2), limit(along / 2),
      );
      const v = clamp(
        row * CITY_TOWER_ROW * across + (2 * draw(index, k, 4) - 1) * jitterAcross,
        -limit(across / 2), limit(across / 2),
      );
      const [x, z] = toWorld(block, u, v);
      const r = Math.hypot(x, z);
      if (draw(index, k, 0) >= keepRate(r, metrics)) continue;
      const h = Math.min(between(draw(index, k, 2), CITY_TOWER_HEIGHT), heightCap(r, metrics));
      towers.push(makeBox(
        block, CITY_BLOCK_TOWER, u, v, size, size, block.facing, h, CITY_PODIUM_HEIGHT, draw(index, k, 5),
      ));
      const roof = CITY_TOWER_ROOF_SCALE * size;
      towers.push(makeBox(
        block, CITY_KIND_MACHINE, u, v, roof, roof, 0,
        between(draw(index, k, 6), CITY_TOWER_ROOF_HEIGHT), CITY_PODIUM_HEIGHT + h, draw(index, k, 7),
      ));
    }
  }
  // 裙房只在群内至少留下一栋塔楼时输出：留存塔楼的外包再放 6 m。
  const podium = towers.find((box) => box.kind === CITY_BLOCK_TOWER);
  if (podium === undefined) return;
  let x0 = podium.x - podium.w / 2;
  let x1 = podium.x + podium.w / 2;
  let z0 = podium.z - podium.d / 2;
  let z1 = podium.z + podium.d / 2;
  for (const tower of towers) {
    if (tower.kind !== CITY_BLOCK_TOWER) continue;
    x0 = Math.min(x0, tower.x - tower.w / 2);
    x1 = Math.max(x1, tower.x + tower.w / 2);
    z0 = Math.min(z0, tower.z - tower.d / 2);
    z1 = Math.max(z1, tower.z + tower.d / 2);
  }
  boxes.push({
    x: (x0 + x1) / 2,
    z: (z0 + z1) / 2,
    y: 0,
    w: x1 - x0 + 2 * CITY_PODIUM_MARGIN,
    d: z1 - z0 + 2 * CITY_PODIUM_MARGIN,
    h: CITY_PODIUM_HEIGHT,
    kind: CITY_KIND_PODIUM,
    facing: block.facing,
    seed: draw(index, 0, 5),
    block: index,
  });
  boxes.push(...towers);
}

/**
 * 全部楼宇盒体（按街区的枚举顺序；塔楼街区里裙房在前）。逐栋按留存率抽稀，裙房只在群内至少留下
 * 一栋塔楼时输出；尺寸非法时按 120×90 算。
 */
export function planCityBuildings(site: CitySite): CityBox[] {
  const metrics = cityMetrics(site);
  const boxes: CityBox[] = [];
  for (const block of planBlocks(metrics)) {
    if (block.type === CITY_BLOCK_LOW) planLowRise(block, metrics, boxes);
    else if (block.type === CITY_BLOCK_MID) planMidRise(block, metrics, boxes);
    else planTowers(block, metrics, boxes);
  }
  return boxes;
}

// ——— 楼宇投影的索引 ———

/** 指向太阳的单位方向（世界坐标：+X 北、+Y 上、+Z 东）。 */
export interface CitySun {
  x: number;
  y: number;
  z: number;
}

export interface CityShadeIndex {
  /** 索引正方形（以场地中心为中心、盖到 R＋600）一向的格数；半边长＝格数 × 格边长 / 2。 */
  cells: number;
  /** 槽：下标＝格下标（x 向在前）× 每格槽数＋槽下标；值＝楼盒下标＋1，0＝空。空槽都在每格末尾。 */
  slots: Float32Array;
  /** 楼盒：每个 8 个数——中心 x、z，盒底 y、半宽、半深、高、0、0。 */
  boxes: Float32Array;
  boxCount: number;
}

/**
 * 按太阳方向建投影索引。每个盒体（含机房——它往屋面上落影）在地面上的投影是占地与「占地沿日光方向平移
 * 盒顶高 × 水平／竖直」的并集，平移超过 CITY_SHADE_REACH 的部分截掉（片元里那一段淡出）；投影盖到的每个格都
 * 登记这个盒体。格里的盒体多于每格槽数时只留盒顶最高的几个（投影大、更显眼）。太阳在地平线以下时索引为空。
 * 画面逐帧确定：同一场地、同一太阳方向逐位相同。
 */
export function buildCityShadeIndex(site: CitySite, sun: CitySun): CityShadeIndex {
  const metrics = cityMetrics(site);
  // 索引正方形盖到楼宇消尽处（R＋600）：再外没有楼。格数按格边长向上取整，正方形以场地中心为中心。
  const cells = Math.ceil((2 * (metrics.buildFar + CITY_SHADE_CELL)) / CITY_SHADE_CELL);
  const listed = sun.y > 0 ? planCityBuildings(site) : [];
  const boxCount = listed.length;
  // 太阳在地平线以下时没有一个楼盒：纹理至少留一个纹素的位置（空数据传不进 WebGL）。
  const boxes = new Float32Array(Math.max(boxCount, 1) * 8);
  // 每个盒体投影盖到的格范围 [x0, x1] × [z0, z1]（含两端），与盒顶高（溢出时按它取舍）。
  const rangeX = new Int32Array(boxCount * 2);
  const rangeZ = new Int32Array(boxCount * 2);
  const tops = new Float32Array(boxCount);
  const shiftX = -sun.x / sun.y;
  const shiftZ = -sun.z / sun.y;
  const shiftLength = Math.hypot(shiftX, shiftZ);
  const origin = -cells * CITY_SHADE_CELL / 2;
  const cellOf = (value: number): number =>
    Math.min(Math.max(Math.floor((value - origin) / CITY_SHADE_CELL), 0), cells - 1);
  for (let i = 0; i < boxCount; i += 1) {
    const box = listed[i]!;
    boxes.set([box.x, box.z, box.y, box.w / 2, box.d / 2, box.h, 0, 0], i * 8);
    const top = box.y + box.h;
    tops[i] = top;
    // 平移按地面上的长度截到 CITY_SHADE_REACH：截掉的那段在片元里正好是淡出的那一段。
    const scale = shiftLength * top > CITY_SHADE_REACH ? CITY_SHADE_REACH / (shiftLength * top) : 1;
    const moveX = shiftX * top * scale;
    const moveZ = shiftZ * top * scale;
    rangeX[i * 2] = cellOf(Math.min(box.x - box.w / 2, box.x - box.w / 2 + moveX));
    rangeX[i * 2 + 1] = cellOf(Math.max(box.x + box.w / 2, box.x + box.w / 2 + moveX));
    rangeZ[i * 2] = cellOf(Math.min(box.z - box.d / 2, box.z - box.d / 2 + moveZ));
    rangeZ[i * 2 + 1] = cellOf(Math.max(box.z + box.d / 2, box.z + box.d / 2 + moveZ));
  }
  // 两遍装入：先数每格几个，再按前缀和落位。
  const counts = new Uint32Array(cells * cells + 1);
  for (let i = 0; i < boxCount; i += 1) {
    for (let cx = rangeX[i * 2]!; cx <= rangeX[i * 2 + 1]!; cx += 1) {
      for (let cz = rangeZ[i * 2]!; cz <= rangeZ[i * 2 + 1]!; cz += 1) counts[cx * cells + cz + 1] += 1;
    }
  }
  for (let c = 0; c < cells * cells; c += 1) counts[c + 1] += counts[c]!;
  const packed = new Int32Array(counts[cells * cells]!);
  const cursor = counts.slice(0, cells * cells);
  for (let i = 0; i < boxCount; i += 1) {
    for (let cx = rangeX[i * 2]!; cx <= rangeX[i * 2 + 1]!; cx += 1) {
      for (let cz = rangeZ[i * 2]!; cz <= rangeZ[i * 2 + 1]!; cz += 1) {
        const cell = cx * cells + cz;
        packed[cursor[cell]!] = i;
        cursor[cell] = cursor[cell]! + 1;
      }
    }
  }
  const slots = new Float32Array(cells * cells * CITY_SHADE_PER_CELL);
  for (let c = 0; c < cells * cells; c += 1) {
    const begin = counts[c]!;
    const end = counts[c + 1]!;
    const keep = Math.min(end - begin, CITY_SHADE_PER_CELL);
    // 要取舍时按盒顶高取前几名（选择排序：每格最多十几个）。
    for (let k = 0; k < keep; k += 1) {
      let best = begin + k;
      for (let j = begin + k + 1; j < end; j += 1) {
        if (tops[packed[j]!]! > tops[packed[best]!]!) best = j;
      }
      const swap = packed[begin + k]!;
      packed[begin + k] = packed[best]!;
      packed[best] = swap;
    }
    for (let k = 0; k < keep; k += 1) slots[c * CITY_SHADE_PER_CELL + k] = packed[begin + k]! + 1;
  }
  return { cells, slots, boxes, boxCount };
}

/** 索引槽与楼盒两张纹理里第 texel 个纹素的坐标：按宽折行（宽是 2 的幂，用位运算）。 */
const shadeTexel = (texel: string): string =>
  `ivec2(${texel} & ${CITY_SHADE_TEXTURE_WIDTH - 1}, ${texel} >> ${Math.log2(CITY_SHADE_TEXTURE_WIDTH).toFixed(0)})`;

/**
 * 楼宇投影那段 GLSL（外围地形、场地人行道板、场地草坪与楼宇四处材质共用）：`sunShade(世界点)` 返回被楼群遮掉
 * 的直射阳光份额 0–1。查询点取片元沿日光方向落到地面上的位置——高处的点（墙面、屋面）与它脚下地面上的点被
 * 同一批楼盒遮着，索引只需按地面投影建。逐格最多 CITY_SHADE_PER_CELL 次求交，遇到空槽即止。依赖 three 提供
 * 的 fwidth；uniform 由 projectCity 建索引时一并给出。
 */
export const CITY_SHADE_GLSL = /* glsl */ `
uniform sampler2D uCityShadeSlots;
uniform sampler2D uCityShadeBoxes;
// 索引正方形的格数与格边长。
uniform vec4 uCityShadeGrid;
// 指向太阳的单位方向（世界坐标），各分量绝对值不小于 ${CITY_SHADE_SUN_MIN}；太阳在地平线以下时整向量置零。
uniform vec3 uCityShadeSun;

float sunShade(vec3 worldPosition) {
  // 太阳在地平线以下（整向量置零）或查询点在索引正方形以外：不被任何楼遮住。只有一处 return——FXC 对
  // 「多个提前 return」会误报未初始化变量（projectCity.ts 的 cityWindows 撞到过）。
  float shade = 0.0;
  vec3 sun = uCityShadeSun;
  // 查询点：沿日光方向落到地面。高处的点（墙面、屋面）与它脚下地面上的点被同一批楼盒遮着。
  vec2 grid = (worldPosition.xz - sun.xz / max(sun.y, ${CITY_SHADE_SUN_MIN}) * worldPosition.y)
    / uCityShadeGrid.w + 0.5 * uCityShadeGrid.z;
  if (sun.y > 0.0 && !any(lessThan(grid, vec2(0.0))) && !any(greaterThanEqual(grid, uCityShadeGrid.zz))) {
    ivec2 cell = ivec2(grid);
    int base = (cell.x * int(uCityShadeGrid.z) + cell.y) * ${CITY_SHADE_PER_CELL};
    // 柔和度：像素足迹（世界坐标）换算到沿光线的长度，除以太阳高度角的正弦（下限 ${CITY_SHADE_SUN_MIN_SINE}）。
    vec3 footprint = fwidth(worldPosition);
    float soft = clamp(${CITY_SHADE_FOOTPRINT.toFixed(2)} * (footprint.x + footprint.y + footprint.z),
      ${CITY_SHADE_SOFTNESS.toFixed(2)}, ${CITY_SHADE_SOFT_MAX.toFixed(1)}) / max(sun.y, ${CITY_SHADE_SUN_MIN_SINE.toFixed(2)});
    vec3 inverseSun = 1.0 / sun;
    float reach = ${CITY_SHADE_REACH.toFixed(1)};
    for (int k = 0; k < ${CITY_SHADE_PER_CELL}; k++) {
      int slot = base + k;
      float pick = texelFetch(uCityShadeSlots, ${shadeTexel('slot')}, 0).r;
      // 空槽都在每格末尾：遇到即止。
      if (pick < 0.5) break;
      int first = int(pick) * 2 - 2;
      vec4 nearBox = texelFetch(uCityShadeBoxes, ${shadeTexel('first')}, 0);
      vec4 farBox = texelFetch(uCityShadeBoxes, ${shadeTexel('(first + 1)')}, 0);
      vec3 low = vec3(nearBox.x - nearBox.w, nearBox.z, nearBox.y - farBox.x);
      vec3 high = vec3(nearBox.x + nearBox.w, nearBox.z + farBox.y, nearBox.y + farBox.x);
      // 射线与轴对齐盒的 slab 求交：进入参数取各轴的最大、离开参数取各轴的最小。
      vec3 toLow = (low - worldPosition) * inverseSun;
      vec3 toHigh = (high - worldPosition) * inverseSun;
      vec3 enter3 = min(toLow, toHigh);
      vec3 leave3 = max(toLow, toHigh);
      float enter = max(max(enter3.x, enter3.z), enter3.y);
      float leave = min(min(leave3.x, leave3.z), leave3.y);
      // 射线在盒内的一段长 leave − enter：贴着盒边掠过时它趋于 0，按柔和度过渡就是投影边缘的抗锯齿与远处的
      // 亚像素淡影。射线没进盒（leave ≤ 0）不算；离楼的地面距离超过 reach 的七成起淡出。
      float cover = (leave > 0.0 ? smoothstep(0.0, soft, leave - enter) : 0.0)
        * (1.0 - smoothstep(0.7 * reach, reach, leave * length(sun.xz)));
      shade = max(shade, cover);
    }
  }
  return shade;
}
`;

/**
 * 把「直射阳光按 sunShade 压暗」接进片元的 <lights_fragment_begin>：lightsChunk 是 three 解析后的那一段原文
 * （ShaderChunk.lights_fragment_begin），positionExpression 是交给 sunShade 的世界坐标表达式（调用方须已把
 * CITY_SHADE_GLSL 接在 <common> 之后并并入它的 uniform）。太阳灯与平行光取完光色后各乘 (1 − 份额)——项目里
 * 的太阳灯是平行光；探针给的天空光不压，投影里留下的是天光。原文里找不到取光的那一行就抛错：three 升级后
 * 悄悄失效比报错更糟。
 */
export function applySunShade(fragmentShader: string, lightsChunk: string, positionExpression: string): string {
  const calls = ['getSunLightInfo( sunLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );'];
  let patched = lightsChunk;
  let hits = 0;
  for (const call of calls) {
    if (!patched.includes(call)) continue;
    patched = patched.split(call).join(`${call}\n\t\tdirectLight.color *= 1.0 - sunShadeAmount;`);
    hits += 1;
  }
  if (hits === 0) {
    throw new Error('three 的 lights_fragment_begin 里找不到太阳灯 / 平行光取光的那一行，楼宇投影接不进去');
  }
  return fragmentShader.replace(
    '#include <lights_fragment_begin>',
    `float sunShadeAmount = sunShade(${positionExpression});\n${patched}`,
  );
}

// ——— 街区类型表 ———

/** 街区类型表的边长（格）：纹素 (ix＋CITY_BLOCK_MAP_HALF, iz＋CITY_BLOCK_MAP_HALF) 对应格下标 (ix, iz)。 */
export const CITY_BLOCK_MAP_SIZE = 32;
export const CITY_BLOCK_MAP_HALF = 16;

/**
 * 世界坐标 value 所在的格下标（带符号；x、z 各算，地形着色器里的 cityCell 同式）。原点以外（|value| ≥ 格网原点）：
 * 正向 floor((|value|−原点)/街距)＋1、负向 −(floor((|value|−原点)/街距)＋子格数)，即正侧第 k 圈是 k、负侧第 k 圈
 * 是 −(k＋子格数)；原点以内是中央带的子格 j＝clamp(floor((value＋原点)/节距), 0, 子格数−1)，下标 j−(子格数−1)，
 * 即 −(子格数−1)…0。子格数＝1 时与旧式逐位相同（中央带 0、两侧 ±k）。
 */
export function cityCellIndex(value: number, metrics: CityMetrics, axis: 'x' | 'z'): number {
  const { lattice, cells, pitch } = axis === 'x' ? axisX(metrics) : axisZ(metrics);
  const t = Math.abs(value) - lattice;
  if (t >= 0) {
    const ring = Math.floor(t / CITY_STREET_PITCH);
    return value > 0 ? ring + 1 : -(ring + cells);
  }
  return clamp(Math.floor((value + lattice) / pitch), 0, cells - 1) - (cells - 1);
}

/**
 * 街区类型表（给地形着色器画街区绿化用）：32×32 的 RGBA 浮点，纹素 (ix＋16, iz＋16)＝格下标 (ix, iz) 的街区——
 * r＝类型（0 低 / 1 多 / 2 塔），g、b、a＝街区自身的三个随机量（0–1）；没有街区的格四个分量都是 −1。
 */
export function planCityBlockMap(site: CitySite): Float32Array {
  const metrics = cityMetrics(site);
  const data = new Float32Array(CITY_BLOCK_MAP_SIZE * CITY_BLOCK_MAP_SIZE * 4).fill(-1);
  for (const block of planBlocks(metrics)) {
    const ix = cityCellIndex(block.x, metrics, 'x') + CITY_BLOCK_MAP_HALF;
    const iz = cityCellIndex(block.z, metrics, 'z') + CITY_BLOCK_MAP_HALF;
    if (ix < 0 || ix >= CITY_BLOCK_MAP_SIZE || iz < 0 || iz >= CITY_BLOCK_MAP_SIZE) continue;
    data.set(
      [block.type, draw(block.index, 0, 6), draw(block.index, 0, 7), draw(block.index, 0, 8)],
      (iz * CITY_BLOCK_MAP_SIZE + ix) * 4,
    );
  }
  return data;
}

// ——— 行道树 ———

/** 一棵立体树。 */
export interface CityTree {
  /** 树冠中心（世界 xz，米）。 */
  x: number;
  z: number;
  /** 树冠半径（米）；立体树的缩放就是它（几何的冠半径是 1）。 */
  radius: number;
  /** 取色（0–1）：在 CITY_TREE_COLORS 两色之间。 */
  tint: number;
  /** 档：0 全档（带树干，CITY_TREE_NEAR 以内）／1 简档（只有树冠）。 */
  level: 0 | 1;
}

/** 立体树的留存率（逐棵）：r ≤ CITY_TREE_FADE 为 1，到 CITY_TREE_FAR 降到 0。 */
function treeKeepRate(r: number): number {
  return 1 - smooth01((r - CITY_TREE_FADE) / (CITY_TREE_FAR - CITY_TREE_FADE));
}

/**
 * 全部立体树，按「街区 → 行 → 沿带」的固定顺序。不是整块硬质的街区，两条长边一侧的绿化带各一行，多层街区
 * 另在庭院中线加一行。位置、半径、取色、去留都是格点哈希，键＝(格下标 z×4＋行号, 格下标 x×64＋序号)，行号
 * 0 / 1＝v 负 / 正一侧的绿化带、2＝庭院中线——projectTerrain 的铺装着色器画树影与树冠时照抄这套键，画在地上的
 * 树与立体的树才在同一个位置。离场地中心 CITY_TREE_FAR 以外的树不留；尺寸非法时按 120×90 算。
 */
export function planCityTrees(site: CitySite): CityTree[] {
  const metrics = cityMetrics(site);
  const trees: CityTree[] = [];
  for (const block of planBlocks(metrics)) {
    // 街区最近的一角到场地中心都已有 CITY_TREE_FAR：一棵都留不下。
    if (block.r - Math.hypot(block.x1 - block.x0, block.z1 - block.z0) / 2 >= CITY_TREE_FAR) continue;
    // 整块硬质的街区（广场）没有绿化带：与街区类型表的 a 分量、地形着色器里同一个比较。
    if (draw(block.index, 0, 8) < CITY_BLOCK_PLAZA_RATIO) continue;
    const [along, across] = blockSides(block);
    const cellX = cityCellIndex(block.x, metrics, 'x');
    const cellZ = cityCellIndex(block.z, metrics, 'z');
    // 行与地形着色器里绿化带、庭院的同判：街区窄到放不下小路加两侧绿化带时没有绿化带，多层街区两排楼之间
    // 剩不下 2 m 庭院时没有庭院。
    const rows = [
      ...(across >= 2 * (CITY_BLOCK_PATH + CITY_BLOCK_VERGE) ? [0, 1] : []),
      ...(block.type === CITY_BLOCK_MID && Math.min(across / 4.5, across / 2 - 13) >= CITY_MID_STRIP + 2 ? [2] : []),
    ];
    const count = Math.max(Math.floor((along - 2 * CITY_BLOCK_PATH) / CITY_TREE_PITCH), 1);
    for (const row of rows) {
      const strip = row < 2 ? (row === 0 ? -1 : 1) * (across / 2 - CITY_BLOCK_PATH - CITY_BLOCK_VERGE / 2) : 0;
      for (let index = 0; index < count; index += 1) {
        const keyX = cellZ * 4 + row;
        const keyY = cellX * 64 + index;
        const u = -along / 2 + CITY_BLOCK_PATH + (index + 0.5) * CITY_TREE_PITCH
          + (lattice(CITY_TREE_SEED + 1, keyX, keyY) - 0.5) * 2 * CITY_TREE_JITTER[0];
        const v = strip + (lattice(CITY_TREE_SEED + 2, keyX, keyY) - 0.5) * 2 * CITY_TREE_JITTER[1];
        const [x, z] = toWorld(block, u, v);
        const r = Math.hypot(x, z);
        if (r >= CITY_TREE_FAR || lattice(CITY_TREE_SEED + 5, keyX, keyY) > treeKeepRate(r)) continue;
        trees.push({
          x,
          z,
          radius: between(lattice(CITY_TREE_SEED + 3, keyX, keyY), CITY_TREE_RADIUS),
          tint: lattice(CITY_TREE_SEED + 4, keyX, keyY),
          level: r < CITY_TREE_NEAR ? 0 : 1,
        });
      }
    }
  }
  return trees;
}
