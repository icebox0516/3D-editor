/**
 * runtime/procedural/assets/asset_pergola.asset —— 程序化建筑件资产：廊架（T028.1，建筑件域首例）。
 *
 * 职责：园林木质廊架（花架/棚架同义族）的纯代码几何与参数化底材——双柱
 *      （双排柱）廊列 + 柱→主梁→顶层单向格栅（单层做法）+ 柱间坐凳联动件 +
 *      梁柱节点螺栓头；原点 = 底面中心（y=0 是贴地面，长轴 X = 行走方向、
 *      架深 Z = 柱排方向；GLB 放置 MODEL_BASE_HEIGHT 贴地语义对齐）。
 * 形制（主代理裁定 4 = Spec §3 主形制锚 + §3 尾术语映射注记：「双柱单臂」=
 *      双柱 + 单层单向格栅出挑）：双排柱列 2 开间（每排 3 柱——柱列多开间
 *      韵律 = 中距身份面）+ 主梁沿长轴搁柱顶对架、两端外伸 + 格栅条垂直主梁
 *      单向平行排列、端部出挑（通透格栅顶条状漏光 = 第一身份面）。
 * 尺寸定档（Spec @1.0 §2 承重锚带内取值，逐值推导——数值依据全在本资产
 *      config，契约层零数值）：
 *      净高（主梁底）2.5（#1 下限 2.2 / #2 常用带 2.3–2.8 内中上位 + [4]
 *      「柱高宜 2.5 m 左右」直合）；柱距 3.0（#5 工程主档 3–4 下限——照片
 *      P3 单开间 3–3.5 聚簇）；架深 3.0（#7 双柱 300 模数带 2.4–3.5 的
 *      2.7/3.0/3.3 常用档中值）；柱 150×150（#8 常用带 100²–150² 上沿 +
 *      [4]「柱径宜 0.15 m 左右」直陈）；主梁 70×195（#9 截面谱 45×95–70×195
 *      的结构主梁档——大跨 3m 柱距 + 梁高 195 ≥ 柱宽 150 搁置搭接语义
 *      〔Spec §4 层级 2〕）；格栅条 50×100 立放（#10 截面谱 30×100–50×150
 *      + P1 实读条宽 5–6cm）；格栅中心距 0.35（#11 带内宜带 0.3–0.4 中值
 *      ——[7] 光影语义主锚）；坐凳 45 宽 × 45 坐面高（#13 联动件双锚直用：
 *      宽 45 + 高带 40–50 中值）。
 *      裁量记档：①开间数 2（P1/P3 双排四柱单开间产品档 vs 沿路多开间长廊
 *      档之间取 2 开间 6 柱——柱列节奏 ≥3 柱可读 + 单资产体量克制）；
 *      ②主梁端出挑 0.25 / 格栅端出挑 0.20（P1/P3 端部外伸读向——出挑量
 *      无文本锚，按柱宽/条高量级工程定档）；③螺栓 M12 量级 Φ12×12 头
 *      （§7 连接件 = 承口螺栓/不锈钢螺栓语义——节点小件尺寸无锚，量级
 *      定档）；④柱高:柱径 = 2500/150 = 16.7:1（#14 比读带 13–15:1 略超——
 *      规格谱 Verified〔100²–150²〕+ 工程直陈〔0.15m〕优先于照片比读
 *      Inferred 级，偏差记档）；⑤檩层候选位不生成（P3 单层做法主锚——
 *      双层檩 0.6–0.9m 为第二消费者候选读向，契约开关位保留）；⑥攀援植物
 *      联动记档不建模（Spec §10 生态位尺寸预留 = 格栅 0.2–0.45 间距带 +
 *      柱/主梁承重档已满足，紫藤/凌霄建模归 T013/T014）。
 * 材质分层表（materialIndex → 部件分区 → 材质面语义；**Step 2 材质接线已收口**
 *      ——facilityMaterials 配方〔0 组 timber-planed 新键 / 1 组 metal-brush-pole
 *      直复用〕，分层划分与 groups 结构 = Step 1 冻结面未动；uv 域 = Box 默认
 *      每面 0–1——木纹沿构件轴向经物体法线面族分闸承载，帧域裁决见配方注释）：
 *      0 木面组（柱 ×6 + 主梁 ×2 + 格栅条 ×19 + 坐凳段 ×4 —— 同面部件
 *                          预合并单组，31 部件共享 1 draw call）
 *                          —— 防腐木刨面：底材 <色卡>/0/0.55 + timber-planed
 *                          注入（Spec §5 防腐木主调「木纹显著 + 两遍木油罩面」
 *                          ——木纹沿轴向 + 生长带 + 木油缎面）
 *                          ——**preset 消费面（唯一随卡变组；跨卡共享 program）**
 *      1 连接件金属组（梁柱节点螺栓头 ×12 预合并单组）
 *                          —— 不锈钢连接件面：底材 #9aa0a6/0.85/0.4 +
 *                          metal-brush-pole 注入（Spec §7 连接件锚；跨卡恒定）
 *      两段合并记档：43 部件若逐件成组 = 43 groups/43 draw calls——同面
 *      预合并（mergeGeometries(useGroups=false) 后按材质面再组）= 2 groups
 *      静态合批档（大体量件 draw call 纪律）。
 * 色卡消费（简报裁定 2——presets 首版 = default + 木色卡，防腐木棕域变体
 *      2 张；金属灰卡不进首版〔Spec 证据 Inferred 级不承重〕）：build 消费
 *      params.preset，未知卡 id 宽容回退 default（读侧 resolveDeclaredPreset
 *      已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致）；只改
 *      木面基调组（0 组底材 color），连接件金属面与分层划分不变——D44 #1
 *      「冠变干不变」建筑件移植同则（**木变栓不变**）。卡值私有域（hex 落
 *      Spec §9 色卡证据节 Verified 级双相——P1 实拍红棕 / P3 产品深红棕；
 *      卡名「碳化」取木油改色域参考）：
 *      default    红棕 #8a5a3a —— 主域卡（P1 实拍菠萝格/上油暖红褐调 + [14]
 *                          防腐木金黄→棕域）
 *      carbonized 碳化棕 #5e3a28 —— 深红棕（P3 产品照深红棕；木油改色域
 *                          〔碳化〕卡名参考）
 *      读法记档：简报「变体 2 张：主域红棕/深红棕」读为棕域色相谱 2 张
 *      （default 主域红棕 + 深红棕副卡）——Verified 色相证据仅两相，第三张
 *      无据不造（D44 #7）。
 * 域界定档（任务书待裁决位 1——建筑件域 vs T025 设施小件域三线判据，本资产
 *      为判据首例定档锚，architecture.md §1）：
 *      ①体量档：人可通行/其下空间语义成立（通行净高 2.5 ≥ 2.2 官方下限——
 *        与 026.2 行人同场「人从其下通过」横照语义可验证）；
 *      ②构件复杂度：多构件组合（柱/梁/格栅/坐凳/螺栓 43 部件阵列）+ 构件间
 *        关系约束（净高/柱距/架深/格栅间距四域承重）——非单体/段式组合；
 *      ③家族契约层需求：ArchitectureShapeProfile 契约草案（七组构件参数位
 *        + 关系约束位，D37 六步第 3 步）——simple-asset 定位明文无契约层。
 *      三线全成立 → architecture 域（taxonomy 新大类 + structure family，
 *      与 T025 facility 域正交分界——设施小件无①③）。
 * LOD 记档（简报裁定 5 + architecture.md §3 构件阵列降档语义）：缺省单档
 *      （不声明 levels/representations = 单档 'high'）；格栅阵列密集件的降档
 *      策略 = **合并档语义记档**——未来多档需求出现时格栅 19 条阵列降档为
 *      合并简化条带/整体面板（构件细节是中近距消费面），柱/梁/坐凳轮廓件
 *      各档保留；多档派生需求出现 = 复查路由信号（首版不实装）。
 * 面数账目（实测，工程记录口径——本任务书未定单件数值线，按 Spec §9 远近
 *      景优先级 + 既有设施件量级自裁线 ≤1500）：756 三角面 / 1176 顶点
 *      （木面组 372 = 31 Box ×12 + 金属组 384 = 12 螺栓 ×32；两卡同几何——
 *      preset 不换面数）；包围盒 X 6.50（主梁含出挑）/ Z 3.40（格栅条含
 *      出挑）/ 高 2.795（高度链 净高 2.5 + 梁 0.195 + 格栅 0.10）；minY = 0
 *      （柱脚贴地——基础埋置按 Spec §4 层级 0 记档不建模：混凝土基础 +
 *      预埋件不可见为常态）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）
 *      不进 build；scaleJitter 0 显式声明 = **通行净高/柱距模数是身份承重
 *      面，同架不做缩放抖动**（工程产品簇同架形制统一语义，sedan 同型先例）
 *      ——seed 变体护栏钳制带记档（Spec §8，首版静态直构无 seed 形变）：
 *      净高 ≥2.2 ｜格栅中心距 0.2–0.45 带内 ｜同列柱距均匀（误差 ≤2cm）｜
 *      不跨平顶↔拱顶、木↔金属主材质端点；单槽形态族（无形态变体，变体 =
 *      色卡）——seed/preset 参数化构建路径声明闸门与批 A 锥同语义（批 A
 *      教训：shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到 preset）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import type { ArchitectureShapeProfile } from '../architecture/pergolaShapeProfile';
import {
  createFacilityPlanedTimberMaterial,
  createFacilityPoleMetalMaterial,
} from '../materials/facilityMaterials';

/** 木面基调色卡（preset 私有域——build 只改木面组底材 color；swatch 与此同源） */
const WOOD_PRESETS: Record<string, number> = {
  [DEFAULT_COLOR_PRESET_ID]: 0x8a5a3a, // 红棕（默认卡）：P1 实拍上油暖红褐 + [14] 棕域（Spec §9）
  carbonized: 0x5e3a28, // 碳化棕：P3 产品深红棕 + 木油改色域卡名参考（Spec §9）
};

/**
 * 廊架形态定档（ArchitectureShapeProfile 草案契约的第一实例消费点——契约
 * 只定参数位，全部数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段；
 * Spec @1.0 §2 承重锚 → 字段映射逐值引注）。
 */
export const PERGOLA_PROFILE: ArchitectureShapeProfile = {
  // ── 框架布局（关系约束位：净高/柱距/架深三域承重）──
  bays: 2, // 开间数（裁量①：柱列节奏 ≥3 柱可读 + 体量克制）
  columnSpacing: 3.0, // 柱距（§2 #5 工程主档 3–4 下限；P3 单开间 3–3.5）
  frameDepth: 3.0, // 架深（§2 #7 双柱 300 模数 2.7/3.0/3.3 常用档中值）
  clearHeight: 2.5, // 通行净高 = 主梁底（§2 #1 下限 2.2 / #2 常用 2.3–2.8 + [4] 柱高宜 2.5）
  // ── 立柱（柱脚贴地 minY=0 就位语义）──
  columnWidth: 0.15, // §2 #8 常用带上沿 + [4]「柱径宜 0.15 m 左右」直陈
  columnDepth: 0.15, // 方柱主流（圆柱 = 两截面相等退化，变体轴记档）
  // ── 主梁（搁置柱顶对架）──
  beamWidth: 0.07, // §2 #9 截面谱 70×195 结构主梁档（宽向）
  beamHeight: 0.195, // 同档（高向；195 ≥ 柱宽 150 搁置搭接语义 Spec §4 层级 2）
  beamCantilever: 0.25, // 端部出挑（裁量②：P1/P3 端部外伸读向，量级定档）
  // ── 檩层（首例单层不生成——P3 主锚；候选开关位）──
  hasPurlinLayer: false, // 单层做法（P3 单层单向主锚；P1 双层为现实并存谱位）
  purlinSpacing: 0.75, // 候选位带内值（§2 #12 紫藤承重语境 0.6–0.9 中值——开关 false 不消费）
  purlinWidth: 0.045, // 候选位（§2 #9 主梁档下沿 45 宽量级——次梁细档）
  purlinHeight: 0.095, // 候选位（同上次梁高度量级）
  // ── 顶层格栅（单向平行阵列——光影语义承重面）──
  slatWidth: 0.05, // §2 #10 截面谱 50×100 + P1 实读条宽 5–6cm
  slatHeight: 0.1, // 同档立放（高 100 竖直）
  slatSpacing: 0.35, // 中心距（§2 #11 带 0.2–0.45 的宜带 0.3–0.4 中值——[7] 主锚）
  slatOverhang: 0.2, // 端部出挑（裁量②：条端外伸主梁外，量级定档）
  // ── 坐凳联动件 ──
  hasBench: true, // 柱间常设坐凳（P1/P3 实证 + §2 #13 联动件锚）
  benchWidth: 0.45, // §2 #13 座椅宽 45 锚直用
  benchSeatHeight: 0.45, // §2 #13 坐面高 40–50 中值
  // ── 连接件 ──
  hasBolts: true, // 梁柱节点螺栓头小件（Spec §7 连接件语义；近景构造读向）
  boltDiameter: 0.012, // M12 量级（裁量③：无文本锚量级定档）
};

export const meta: ProceduralAssetMeta = {
  id: 'asset_pergola',
  name: '廊架',
  category: 'building', // UI 分栏（现行分组键 D23.4）：进既有 building 栏与 GLB 建筑同栏；与 taxonomy.category（归类契约）正交
  tags: ['建筑', '廊架', '花架', '棚架', 'pergola'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 全向摆放；scaleJitter 0 显式声明 = 净高/柱距模数是身份承重面不做缩放抖动
  //（sedan 同型先例）；木色相不漂（防腐木色域固定）省略 hueJitter
  variants: { scaleJitter: 0, rotationJitter: 180 },
  taxonomy: { category: 'architecture', family: 'structure' }, // 建筑件域首例（T028.1——architecture 大类 + structure family 双值首消费者；域界定档见模块头）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '红棕', swatch: '#8a5a3a' }, // swatch 与木面默认卡底色同源（WOOD_PRESETS default 行）
    { id: 'carbonized', label: '碳化棕', swatch: '#5e3a28' }, // 深红棕副卡（P3 产品照 + 木油改色域卡名参考）
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明
  // 闸门：resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset
  // 声明面（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默
  // 失效；批 A 交通锥教训）。presets 声明必须伴随本声明。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 2.80, max: 2.80 }, widthRange: { min: 6.50, max: 6.50 } }, // 细模包围盒实测（高 2.795 / 宽 = max(X 6.50, Z 3.40)）
  triangleCount: 756, // 实数 = 单档结构计数（木面组 372 + 金属组 384，见模块头面数账目）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 色卡 id：未知卡一律默认卡（缺省路径逐位一致——木变栓不变，
  // 只改 0 组木面底材 color；params.seed 不消费——静态构筑物确定性直构）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const woodColor = WOOD_PRESETS[card] ?? WOOD_PRESETS[DEFAULT_COLOR_PRESET_ID];
  const p = PERGOLA_PROFILE;

  const woodParts: THREE.BufferGeometry[] = [];
  const metalParts: THREE.BufferGeometry[] = [];

  const columnCount = p.bays + 1; // 每排柱数
  const columnHalfSpan = (p.bays * p.columnSpacing) / 2; // 柱列半长（中线口径）
  const beamLength = p.bays * p.columnSpacing + 2 * p.beamCantilever; // 主梁全长（含端部出挑）
  const benchYZ = p.frameDepth / 2 - p.columnDepth / 2 - p.benchWidth / 2; // 坐凳中心 Z（贴柱内缘）

  // ── 柱列 + 主梁 + 坐凳 + 螺栓（双排，z = ±架深/2）──────────
  for (const side of [-1, 1]) {
    const columnZ = (side * p.frameDepth) / 2;

    // 立柱 ×3/排：柱脚贴地（y 0 → 净高），截面 columnWidth × columnDepth
    for (let i = 0; i < columnCount; i++) {
      const columnX = -columnHalfSpan + i * p.columnSpacing; // 同列柱距均匀（间距误差 0 ≤ 2cm 锚）
      const column = new THREE.BoxGeometry(p.columnWidth, p.clearHeight, p.columnDepth);
      column.translate(columnX, p.clearHeight / 2, columnZ);
      woodParts.push(column);
    }

    // 主梁：沿长轴搁柱顶（梁底 = 净高），两端出挑
    const beam = new THREE.BoxGeometry(beamLength, p.beamHeight, p.beamWidth);
    beam.translate(0, p.clearHeight + p.beamHeight / 2, columnZ);
    woodParts.push(beam);

    // 坐凳段 ×2/排：柱间净跨通长箱体（外缘贴柱内缘、坐面高锚）
    if (p.hasBench) {
      for (let i = 0; i < p.bays; i++) {
        const spanX0 = -columnHalfSpan + i * p.columnSpacing + p.columnWidth / 2;
        const spanX1 = -columnHalfSpan + (i + 1) * p.columnSpacing - p.columnWidth / 2;
        const bench = new THREE.BoxGeometry(spanX1 - spanX0, p.benchSeatHeight, p.benchWidth);
        bench.translate((spanX0 + spanX1) / 2, p.benchSeatHeight / 2, side * benchYZ);
        woodParts.push(bench);
      }
    }

    // 梁柱节点螺栓头 ×6/排（每柱位内外双侧对穿读向，近景构造语义；金属面组）
    if (p.hasBolts) {
      for (let i = 0; i < columnCount; i++) {
        const boltX = -columnHalfSpan + i * p.columnSpacing;
        for (const boltSide of [-1, 1]) {
          const bolt = new THREE.CylinderGeometry(p.boltDiameter / 2, p.boltDiameter / 2, 0.012, 8);
          bolt.rotateX(Math.PI / 2); // 轴向转 Z（垂直梁侧面）
          bolt.translate(
            boltX,
            p.clearHeight + p.beamHeight / 2,
            side * (p.frameDepth / 2 + boltSide * (p.beamWidth / 2 + 0.006)),
          );
          metalParts.push(bolt);
        }
      }
    }
  }

  // ── 顶层格栅（单向平行阵列——垂直其直接支承件）──────────────
  // 双层做法（hasPurlinLayer）：主梁上均布 Z 向檩条（紫藤承重带）+ 格栅转向
  // 平行主梁（X 向条 / Z 向均布）；单层做法（首例）：格栅垂直主梁（Z 向条 /
  // X 向均布）。格栅层搁置面高度链随檩层开关上移。
  const beamTopY = p.clearHeight + p.beamHeight;
  const slatBaseY = p.hasPurlinLayer ? beamTopY + p.purlinHeight : beamTopY;
  const slatSpanLength = p.frameDepth + 2 * p.slatOverhang; // 单层条长（架深向含出挑）
  const slatParallelLength = beamLength; // 双层条长（长轴向全梁长）
  if (p.hasPurlinLayer) {
    // 檩层（Z 向次梁，X 向均布——候选分支，首例不触发）
    const purlinCount = Math.floor(beamLength / p.purlinSpacing) + 1;
    for (let i = 0; i < purlinCount; i++) {
      const purlinX = -((purlinCount - 1) / 2) * p.purlinSpacing + i * p.purlinSpacing;
      const purlin = new THREE.BoxGeometry(p.purlinWidth, p.purlinHeight, slatSpanLength);
      purlin.translate(purlinX, beamTopY + p.purlinHeight / 2, 0);
      woodParts.push(purlin);
    }
    // 格栅（X 向条板，Z 向均布）
    const slatCountZ = Math.floor(p.frameDepth / p.slatSpacing) + 1;
    for (let i = 0; i < slatCountZ; i++) {
      const slatZ = -((slatCountZ - 1) / 2) * p.slatSpacing + i * p.slatSpacing;
      const slat = new THREE.BoxGeometry(slatParallelLength, p.slatHeight, p.slatWidth);
      slat.translate(0, slatBaseY + p.slatHeight / 2, slatZ);
      woodParts.push(slat);
    }
  } else {
    // 格栅（Z 向条板，X 向均布——覆盖主梁全长，端条对称收边）
    const slatCount = Math.floor(beamLength / p.slatSpacing) + 1;
    for (let i = 0; i < slatCount; i++) {
      const slatX = -((slatCount - 1) / 2) * p.slatSpacing + i * p.slatSpacing;
      const slat = new THREE.BoxGeometry(p.slatWidth, p.slatHeight, slatSpanLength);
      slat.translate(slatX, slatBaseY + p.slatHeight / 2, 0);
      woodParts.push(slat);
    }
  }

  // ── 两段合并（同面部件预合并 → 材质面再组 = 2 groups 静态合批档）──
  const woodGroup = mergeGeometries(woodParts, false);
  const metalGroup = mergeGeometries(metalParts, false);
  for (const part of woodParts) part.dispose(); // 合并拷贝数据，部件中间体即弃
  for (const part of metalParts) part.dispose();
  if (!woodGroup || !metalGroup) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries([woodGroup, metalGroup], true); // groups 顺序 = 输入顺序（0 木面 / 1 金属）
  woodGroup.dispose();
  metalGroup.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 材质面合并不兼容`);

  // 材质接线（Step 2）：木面 = timber-planed 新键（木纹沿轴向面族分闸 + 木油缎面
  // 0.55〔首轮实测校准 0.62→0.55〕——色卡基调色走材质 uniform，两卡共享 program）；金属 = metal-brush-pole
  // 直复用（螺栓小件拉丝语义与 streetlamp/parasol 杆件共享 program，跨卡恒定）
  const wood = createFacilityPlanedTimberMaterial({ color: woodColor, metalness: 0, roughness: 0.55 }); // 防腐木刨面（preset 消费面——唯一随卡变组）
  const steel = createFacilityPoleMetalMaterial({ color: 0x9aa0a6, metalness: 0.85, roughness: 0.4 }); // 不锈钢连接件面（跨卡恒定）
  return {
    geometry: merged,
    material: [wood, steel], // 0 木面组 / 1 连接件金属组
  };
}
