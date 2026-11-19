/**
 * tests/app/phase1.acceptance.test.ts —— 全链路验收流程的可执行版（T6.7 重写为阶段 6 形态）。
 *
 * 流程（形状驱动三步流 + 资产链路）：
 *   新建场景 → 绘制多边形生成未分类区域 → 赋类型（building：自动迁入「建筑」图层 +
 *   默认预设 + 默认参数）→ 改业务参数（height）→ 撤销/重做
 *   → 资产库选树 → PlacementTool 连续放置 3 棵 → ESC 退出（T5.8 唯一退出手势）
 *   → 移动/旋转/缩放（数值 → TransformCommand）→ 保存 → 重新打开 → 完整恢复
 *
 * 数据流标注（每个环节）：
 *   [1] createEditor(null, {ports, assets})      app/bootstrap 组合根 → EditorFacade（默认环境 + 11 图层）
 *   [2] tools.activate('draw-polygon', {shape})  editor → DrawToolBase 三步流：完成创建 RegionObject
 *       （未分类 + default_solid）+ 自动选中 + 回选择工具（T6.5）
 *   [3] ChangeSemanticCommand(id, {type, properties})
 *                                               editor → semantic 替换 + 自动归层（按语义 defaultLayerName）
 *                                               + 默认预设（T6.1：一条历史整体回退）
 *   [4] ChangePropertyCommand / ChangeSemanticCommand ②  业务参数变更（height）
 *   [5] history.undo()/redo()                     editor → 命令 before/after 回放 → history:changed
 *   [6] tools.activate('placement', {assetId})   editor → PreviewPort(Ghost) / ViewportPort(groundPoint) → CreateObjectCommand
 *       tools.cancel()                            ESC → Ghost 清理，已放置对象保留，零 Command
 *   [7] TransformCommand(id, before, after)       属性面板数值输入 → transform 替换
 *   [8] facade.saveScene() → SceneSerializer.deserialize → facade.openScene(data)   io ⇄ scene 全量恢复
 *
 * 核心校验点：全程零 THREE（本文件不导入 three）；一切修改经 Command 可撤销；
 *            重开后语义/样式/参数/位置完全一致。
 * 运行环境：node（FakePort 代替 WebGL；浏览器视觉验证属 T1.9/T6.10）。
 * T6.7 注记：原「导入 JSON 生成建筑」链路依赖已删除的 v1 要素注册表——外部 JSON 导入
 *            在 T6.9 重设计前为预期过渡态（注册表空表 → parse 抛「未注册的要素类型」），
 *            映射语义回归由 tests/io/JsonImporter.test.ts 以测试内联假定义覆盖。
 */
import { beforeEach, describe, expect, it } from 'vitest';
import type { ID, Transform, Vec3 } from '../../src/core/types';
import { deepClone } from '../../src/core/utils';
import type { ModelAsset, ModelObject } from '../../src/domain/assets';
import { MODEL_BASE_HEIGHT } from '../../src/domain/assets';
import type { RegionObject } from '../../src/domain/regions';
import type { SceneData } from '../../src/scene/SceneData';
import { ChangePropertyCommand } from '../../src/editor/commands/ChangePropertyCommand';
import { ChangeSemanticCommand } from '../../src/editor/commands/ChangeSemanticCommand';
import { CreateObjectCommand } from '../../src/editor/commands/CreateObjectCommand';
import { TransformCommand } from '../../src/editor/commands/TransformCommand';
import type {
  CameraPort,
  DrawPreviewState,
  PointerEventInfo,
  PreviewPort,
  ViewportPort,
} from '../../src/editor/services/ports';
import type { EditorFacade } from '../../src/editor/EditorFacade';
import { SceneSerializer } from '../../src/io/SceneSerializer';
import {
  DEFAULT_LAYER_NAMES,
  createEditor,
  defaultLayerIdFor,
} from '../../src/app/bootstrap';
import manifestJson from '../../assets/manifest.json';

// ── Fake Port（runtime 缺席；结构化实现 editor/services/ports 契约）──────────

class FakeViewport implements ViewportPort {

  /** 测量拾取（T10.1 ViewportPort 增补）：本工具测试不消费，恒 null */
  surfacePoint(): null {
    return null;
  }
  private readonly groundAt = new Map<string, Vec3>();
  setGround(x: number, y: number, p: Vec3): void {
    this.groundAt.set(`${x},${y}`, p);
  }
  pickObject(): ID | null {
    return null;
  }
  groundPoint(x: number, y: number): Vec3 | null {
    return this.groundAt.get(`${x},${y}`) ?? { x, y: 0, z: y };
  }
}

class FakeCamera implements CameraPort {
  getMode(): 'perspective' | 'top' | 'front' | 'side' {
    return 'perspective';
  }
  setMode(): void {}
  setOrthoLock(): void {}
  focusObjects(): void {}
  focusAll(): void {}
}

class FakePreview implements PreviewPort {
  visible = false;
  shownAssetIds: ID[] = [];
  hideCount = 0;
  showGhost(assetId: ID, _t: Transform): void {
    this.visible = true;
    this.shownAssetIds.push(assetId);
  }
  updateGhost(_t: Transform): void {
    if (!this.visible) throw new Error('updateGhost 在未 showGhost 时调用');
  }
  hideGhost(): void {
    this.visible = false;
    this.hideCount += 1;
  }
  updateDrawPreview(_state: DrawPreviewState): void {}
  clear(): void {
    this.visible = false;
  }
}

const left = (x: number, y: number): PointerEventInfo => ({
  screenX: x,
  screenY: y,
  button: 'left',
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
});

const manifestAssets = manifestJson.assets as ModelAsset[];

/** 可比对的对象快照（排除派生/无关字段，保留验收关心的全部业务字段） */
function snapshot(facade: EditorFacade): Record<ID, unknown> {
  const out: Record<ID, unknown> = {};
  for (const obj of facade.scene.getObjects()) out[obj.id] = deepClone(obj);
  return out;
}

describe('全链路验收流程（可执行版 · 阶段 6 形态）', () => {
  let viewport: FakeViewport;
  let preview: FakePreview;
  let facade: EditorFacade;

  beforeEach(() => {
    viewport = new FakeViewport();
    preview = new FakePreview();
    // [1] 组合根装配：无头（canvas=null）+ 注入 Fake Port + 真实 manifest 资产
    facade = createEditor(null, {
      ports: { viewport, camera: new FakeCamera(), preview },
      assets: manifestAssets,
    });
  });

  it('[1] 新建场景：默认环境预设「白天」+ 11 个默认图层（十语义 + 模型）+ 空对象集', () => {
    const data = JSON.parse(facade.saveScene()) as SceneData;
    expect(data.version).toBe('2.0');
    expect(data.environment.preset).toBe('day');
    expect(data.layers.map((l) => l.name)).toEqual([...DEFAULT_LAYER_NAMES]);
    expect(data.layers).toHaveLength(11);
    expect(data.objects).toEqual([]);
    for (const layer of data.layers) {
      expect(layer.id).toMatch(/^layer_/);
      expect(layer.visible).toBe(true);
      expect(layer.locked).toBe(false);
      expect(layer.opacity).toBe(1);
    }
    // 注册表就位（T6.9：ElementRegistry/StyleRegistry 已随旧契约类型面删除）、
    // manifest 全量资产、12 个工具（T6.8 增 vertex-edit；T7.6 增 road-split）、22 套预设
    expect(facade.registries.assets.list()).toHaveLength(manifestAssets.length + 94); // T030.6 菲白竹 +1（**竹族第六成员——bamboo family 第六例值·地被竹域界首证〔草本尺度档体量域族内唯一常态 dm 级 + T015 草本域互引导航记档不重复立项〕+ 观叶条纹差分主位〔族内首例叶面材质差分身份位——白条纹 = 3b 叶材质面色差读向几何级零差分〕+ 复轴混生式位族内首例〔三式集齐：单轴散生三例 ↔ 合轴丛生二例 ↔ 复轴混生首例〕+ 地被片植/林下覆盖/镶边消费语境承证位**〔密集圆丘小丛 11 秆 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端 + 退化单枝 branchesPerNode 1 族内第三种计数型 + 每小枝 4–7 叶族内叶数最多位 + **族内最小体量第六数据点 ≈0.49m 级 + 展幅/体量比 ≈4.9 族内最大**〕+ 观叶双卡 default 常态白纹地被 #5f8a55 ∥ striped 条纹强化 #8fae7f（**族内首例观叶条纹冠色键对**——龄相特化第四型记档候选对位 powder 型同型第三例；叶变秆弱变零几何差分 D44 #3；色锚单源 FORTUNEI_PRESET_COLOR_ANCHORS 八键双卡成员）+ **独立 canopy 通道第六例——丛剪影合并第三例 multiplex 同值同构**（buildFortuneiCanopyGeometry 外缘 8 代表管 256 + 圆丘整丛叶幕壳 72 = 328 恒值 ≤ 600——speciesRegistry fortunei 行 independentCanopy 声明 Step 3c 接线 + CanopySourceCache 分流零每物种算法）+ LOD 四档〔High band 5401–5457 ⊂ ≤8000 / Mid 恒 2420 ⊂ 2000–4000 / Low 恒 1496 ⊂ 700–1600 / Canopy 恒 328 ≤ 600——沿族带零新带位 5 + 基线 fortunei 行生成器回填第四例消费 + 位 9〕+ BambooShapeProfile 契约转正定稿后纯消费第四例〔D37.2 第六例——32 字段零触碰〕+ taxonomy bamboo 既有值零新增 + EXPECTED_TAXONOMY/PRESETS 计数注释回填 + window.__fortunei Stage 表驱动挂载〔fortuneiStage——地被近地面特写机位档 3m/35°/8°：0.49m 级地被矮丛 × 展幅口径 ×~2.7（包围球 ≈1.12m——族体量同构带外特写档第二例 ventricosa ×2.13 后），012.3 教训机位按包围球体量校验；VIEW_TARGET_Y 0.25 = 实测包络 0.4866 中点步进〕+ 8 槽体量 × 姿态 × 龄相差异轴 + rng 1529/丛四档双卡恒等）；T030.5 佛肚竹 +1（**竹族第五成员——bamboo family 第五例值·丛生式第二例 + 畸形节间秆几何差分主位 + 点缀特写/盆景消费语境承证位**〔抱团小丛 7 秆 clumpRadius 0.35 ≈18.2 株/m² multiplex 抱团端同档——盆景丛林式 5/7/9 株口径工程定档 + **族内首例畸形节间语言**（瓶状膨大半径剖面 3a 派生零契约扩——契约零触碰位 1 + 两段式节间曲线下段膨大 ↔ 上段正常续接 + 畸形段节间涌现 ≈2.3cm ⊂ 2–3cm 双源 Verified）+ **族内首例单卡成员**（第二卡不建——两态差几何级被 F5 结构性排除 + 龄相/品种级色层证据均不成立；default 单卡 #4a7a4c 混龄远读冠色，色锚单源 VENTRICOSA_PRESET_COLOR_ANCHORS 七键——族内最少键数）+ **独立 canopy 通道第五例——丛剪影合并第二例 multiplex 同构**（buildVentricosaCanopyGeometry 代表管 224 + 伞形叶幕壳 72 = 296 恒值 ≤ 600——speciesRegistry ventricosa 行 independentCanopy 声明 Step 3c 接线 + CanopySourceCache 分流零每物种算法）+ LOD 四档〔High 恒 6643 ⊂ ≤8000 / Mid 恒 2996 ⊂ 2000–4000 / Low 恒 952 ⊂ 700–1600 / Canopy 恒 296 ≤ 600——沿族带零新带位 5 + 基线 ventricosa 行生成器回填第三例消费 + 位 9〕+ BambooShapeProfile 契约转正定稿后纯消费第三例〔D37.2 第五例——32 字段零触碰〕+ taxonomy bamboo 既有值零新增 + EXPECTED_TAXONOMY/PRESETS 计数注释回填 + window.__ventricosa Stage 表驱动挂载〔ventricosaStage——特写机位档 4m/35°/8°：1.88m 级盆栽小丛 ×~2.13 特写放大档（族体量同构带外——族内最小体量的近景主消费读向），012.3 教训机位按包围球体量校验；VIEW_TARGET_Y 0.95 = 实测包络 1.8828 中点步进〕+ 8 槽体量 × 姿态 × 龄相差异轴 + rng 4459/丛四档恒等；Spec @1.1 终审 PASS 附 5 修正项）；T030.4 早园竹 +1（**竹族第四成员——bamboo family 第四例值·散生式第三例中位谱位承证 + 竹径/园区背景消费语境承证位**〔中密散生丛 11 秆 clumpRadius 1.1 ≈2.9 株/m² 族内中位——moso 疏散 0.33 ↔ 本种中密 ↔ nigra 密集 5.5 ↔ multiplex 抱团 17.3 株/m²；「密集 ≠ 丛生」辨析链第三例承证位 + 散布读向非抱团〕+ 观秆幼相双卡 default 常态混龄三调相 #557d4e ∥ powder 幼相白粉特化 #96ab8d（**四卡谱位**：moso powder 幼相特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相 ∥ propinqua powder 幼相特化第二例〔单特征弱档——强度低于 moso，位 2 ③〕——幼相双特征组合〔渐变厚白粉 + 基部暗紫带绿〕族内唯一，均归 ageT 低段 × 节位低段双门控；秆变叶不变零几何差分 D44 #3；色锚单源 PROPINQUA_PRESET_COLOR_ANCHORS 八键〕+ **独立 canopy 通道第四例——逐秆秆线管主位（nigra 同构散生式）**〔buildPropinquaCanopyGeometry 秆线管 32/秆 × 11 + 整丛叶幕壳 4/秆 × 11 = 396 恒值 = 352 + 44 ⊆ ≤600 竹族行——nigra 同构命中；speciesRegistry propinqua 行 independentCanopy 声明 Step 3c 接线 + CanopySourceCache 分流零每物种算法；DB11 成林 16–36 秆外推 512–1152 撞带由丛秆数工程定档 11 规避位 3〕+ LOD 四档〔High 7305–7485 ⊂ ≤8000 / Mid 3836–3876 ⊂ 2000–4000 / Low 恒 1496 ⊂ 700–1600 / Canopy 恒 396 ≤ 600——沿族带零新带位 3 + 基线 propinqua 行生成器回填第二例消费 D49 #4 + 位 7〕+ BambooShapeProfile 契约转正定稿后纯消费第二例〔D37.2 第三例后第四例——32 字段零触碰〕+ taxonomy bamboo 既有值零新增 + EXPECTED_TAXONOMY/PRESETS 计数注释回填 + window.__propinqua Stage 表驱动挂载〔propinquaStage——M12 机位档 12m/35°/8°：7.93m 级中型散生丛 ×~1.51 体量同构带内档，012.3 教训机位按包围球体量校验；VIEW_TARGET_Y 3.95 = 实测包络 7.9258 中点步进〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 4565/丛四档双卡恒等；Spec @1.0 终审 PASS 附 2 修正项）；T030.3 孝顺竹 +1（**竹族第三成员——bamboo family 第三例值·丛生式首证 + 竹篱消费场景承证位**〔抱团密丛 11 秆 clumpRadius 0.45 + 伞形外倾扇开 posHash 外向方位律——合轴丛生基部抱团 vs moso/nigra 散生两例第一骨架差异轴；满秆枝叶 branchStart 低段 0.09–0.18 + 簕竹属多枝簇生 3 枝/节种级差异 + 线形密簇卡 5–9 叶/卡 ⊂ Spec「末级小枝 5–12 叶」谱下中段〕+ 观秆品种双卡 default 原变种绿秆常态 #4d7a4d ∥ alphonse 花秆 Alphonse-Karr #8a9a5e（**跨基因型品种卡谱位三立**：moso powder 幼相特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相——条纹全龄稳定非龄相；秆变叶不变零几何差分 D44 #3；色锚单源 MULTIPLEX_PRESET_COLOR_ANCHORS 十键〕+ **独立 canopy 通道第三例 + 丛剪影合并首例**〔buildMultiplexCanopyGeometry 外缘 8 代表管 256 + 伞形整丛叶幕壳 72 = 328 恒值 ⊆ ≤600 竹族行——speciesRegistry multiplex 行 independentCanopy 声明 Step 3c 接线 + CanopySourceCache 分流零每物种算法；成年丛 40–100 秆逐秆外推 1280+ ≫600 由丛剪影合并构型规避位 3 裁定②〕+ LOD 四档〔High 5863–7051 ⊂ ≤8000 / Mid 2940–3288 ⊂ 2000–4000 / Low 恒 1496 ⊂ 700–1600 / Canopy 恒 328 ≤ 600——沿族带零新带位 3 + 基线 multiplex 行生成器首产回填 D49 #4 + 位 7/8〕+ BambooShapeProfile 契约转正定稿后首个纯消费者〔D37.2 第三例——32 字段零触碰〕+ taxonomy bamboo 既有值零新增 + EXPECTED_TAXONOMY/PRESETS 计数注释回填 + window.__multiplex Stage 表驱动挂载〔multiplexStage——M12 机位档 12m/35°/8°：6.35m 级密丛 ×~1.89 体量同构档，012.3 教训机位按包围球体量校验；VIEW_TARGET_Y 3.20 = 实测包络 6.3528 中点步进〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + branchStart 域首次入槽差异〔满秆常态 ↔ slot-4 园林疏枝双层口径〕+ rng 4433/丛四档双卡恒等 + Baseline 常驻生成器首产〔scripts/bamboo-baseline.mjs 位 7——Visual Probe 不建建度分割〕；Spec @1.0 终审 PASS 附 3 修正项）；T030.2 紫竹 +1（**竹族第二成员——bamboo family 第二例值·观秆色卡谱系首位承证**〔紫黑秆 S1–S4 四点谱 ageT 分段插值——观秆身份承重 + 观秆双卡 default 常态混龄 #53754c ∥ mature 成熟紫黑 #465048（ageT 分布重映射色层路由零几何差分——观秆变体建卡 D44 #7 证据成立档；**卡方向差异记档**：moso powder 幼相特化 ∥ nigra mature 成熟相特化）+ 色锚单源 NIGRA_PRESET_COLOR_ANCHORS 八键〕+ 散生密集端第二例〔11 秆密集小丛——散布半径/间距 config 密集端非丛生式辨析位 6〕+ **独立 canopy 通道第二例**〔buildNigraCanopyGeometry 秆线管 + 整丛叶幕壳 396 恒值 = 352 + 44 ⊆ ≤600 竹族行——speciesRegistry nigra 行 independentCanopy 声明 Step 3c 接线 + CanopySourceCache 分流零每物种算法；密集小丛 11 秆定档规避位 4 预警 15–20 秆外推 480–640 撞带〕+ LOD 四档〔High 6697–6841 ⊂ ≤8000 / Mid 3828–3868 ⊂ 2000–4000 / Low 恒 1496 ⊂ 700–1600 / Canopy 恒 396 ≤ 600——沿族带零新带位 4 + 基线 nigra 行 D49 #4 回填〕+ BambooShapeProfile 契约转正定稿第二真实消费者〔D37.2 Step 2 转正——32 字段全消费锚点〕+ taxonomy bamboo 既有值零新增 + EXPECTED_TAXONOMY/PRESETS 计数注释回填 + window.__nigra Stage 表驱动挂载〔nigraStage——M12 机位档 12m/35°/8°：6.8m 级中型丛 ×~1.77 缩放档，012.3 教训机位按包围球体量校验〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 4829/丛四档双卡恒等；Spec @1.0 终审 PASS 附 2 修正项）；T030.1 毛竹 +1（**竹族首成员——plant 大类 bamboo family 首例值·竹形态轴首证**〔独秆中空有节 + 节间定长曲线 + 梢部二分枝枝盘 + 披针叶簇 + 丛单元组装场五轴首证；BambooShapeProfile 契约草案首例消费者 D37.2〕+ **独立 canopy 通道首例**〔buildMosoCanopyGeometry 秆线管 + 整丛叶幕壳 180 恒值 ⊂ ≤600 竹族预算行——非 proxy 簇场通道：speciesRegistry 行 independentCanopy 声明 + CanopySourceCache 分流〕+ 双卡〔default 常态混龄竹林相 #5f7f56 ∥ powder 新竹白粉观秆 #9db398——D44 #7 建卡 + 色锚单源 MOSO_PRESET_COLOR_ANCHORS 七键；跨卡几何恒等 F5 ⇒ presetSplitsGeometry 不声明〕+ LOD 四档〔High 7070 ⊂ ≤8000 / Mid 3721–3769 ⊂ 2000–4000 / Low 恒 800 ⊂ 700–1600 / Canopy 恒 180 ≤ 600——竹族预算行首锁，lod-spec §5.2 回写候选〕+ taxonomy bamboo 首例值 + EXPECTED_TAXONOMY/PRESETS 登表 + window.__moso Stage 表驱动挂载〔mosoStage——M25 机位档 25m/35°/8°〕；Spec @1.0 终审 PASS 附 3 修正项）；T028.8 入口门架 +1（**建筑件域第八例——structure family 第八消费者〔零值域扩，taxonomy=廊架/岗亭/配电柜/亭/连廊/桥/墙同值：园区入口标识构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第八消费点——组交集 + 字段级交集·纯交集零新组**〔Frame 字段级〔bays=1 单跨门洞退化档 + columnSpacing 门洞开口模数语义位移 + clearHeight 第八谱位 = 门架车行门洞净高〔消防 ≥4.0 强条——通行负空间两侧开放态「其间通过」与廊架「其下」/景墙「其侧」三分立〕；frameDepth 不消费〕+ Column 全双〔门柱方柱 0.7² 独立柱档〕+ Beam 全三〔门楣横梁语义位移 + beamCantilever 楣端出挑〕+ Signage 全三〔hasSignage=true 真分支第二例——警示组合 ↔ 大门名称标识位语义位移；signageCenterHeight 语义位移离地起算〕+ Enclosure 字段级〔baseHeight 接地构造层第五数据点；panelThickness 不消费「零围护」端点〕+ Roofline 字段级〔eaveOverhang 楣顶收边出台第五数据点 + capHeight〕；不消费十五组〔Door 不消费记档——「门」语义位 = 通行负空间非门扇构件；Wall 不消费——门洞两侧短墙段归 028.7 景墙域〕；组库维持二十一组 66 字段——连廊后第二例零新增〔纯交集消费收敛证据 +1：两次域外拓后既有组库覆盖入口标识域〕〕+ **入口锚点语义首证**〔域内首例入口标识构筑物：边界宣告 + 导向锚点 + 形象标识复合语义——通行谱位「其间通过」（人车从两柱之间门楣之下穿越 [P1][P2][P3] 三照片一致）；域界分立照片实证（P2「实际管控设在门架以内」——标识门架 ≠ 道闸〔T025 冻结域〕≠ 岗亭〔旁侧值守〕≠ 景墙〔纯围合不可穿〕）〕+ **门洞语言定档承载**〔门洞 = 通行功能负空间——几何开放非挖洞（测试射线探针锁），与 028.6 拱洞〔结构承重〕/028.7 漏窗〔装饰观眺〕负空间三分立；牌匾位以构件形制承证（牌板宽 4.0 + 中心离地 4.7 楣段上部带）文字不建模〕+ 门架式主形制〔Spec §3 定档建议采纳——现代园区/厂区大门工程主流；古典四式 + 无横楣组合式 = 变体读向记档不建〕+ 尺寸定档〔门洞净宽 8.0〔#9 车行工程主带 6–10m 中位〕/门楣净高 4.0〔#4 消防净空 ≥4.0 强条 + #5 施工钢门 4m 下限双锚同值闭合〕/柱中线距 8.7〔净宽跨组闭合测试锁〕/楣段 1.0 = 0.94 + 0.06〔楣底/总高 80% 落 #17 带上沿〕/出挑 0.5 = 0.71 倍柱宽〔#17 出挑带内下段〕/总高 5.0〔三档谱位加强档 4–8m 中下段〕+ 高度链跨组闭合 4.0+0.94+0.06=5.0、X 9.76〔收边全长〕/Z 0.80〔柱础全深主导〕〕+ 84 tri 三组分层合批档 ≤1500 线〔涂装 36 + 深色结构 36 + 牌位 12——6 部件按材质面预合并 3 groups〕+ 双卡〔default 银白 #c9cdd1 + dark-grey 深灰 #3f4347——#21 色名谱域 Verified 色值 Inferred 工程定档 D44 #7；**柱楣变硷边不变**（D44 #1 建筑件第八例——0 组涂装唯一随卡变层，1 组深色结构 #3a3d41/2 组牌位 #34383b 跨卡恒定）+ 跨卡几何恒等（D44 #3）〕+ 谱系零新键一换键一直复用一 plain〔paint-matte-fade 涂装直复用〔氟碳喷涂做法域同构——先例链第四消费者：标识牌→岗亭→配电柜→门架；metal-brush-pole/grain-fine 占位否决〕+ grain-fine 深色结构直复用保持〔第七资产〕+ 牌位 plain 不注入〔028.3 牌面白同则〕；facilityMaterials 维持 25〕+ scaleJitter 0 显式〔门洞模数/净高强条/总高/楣段比例身份承重〕+ rotationJitter 180 全向摆放 + 缺省单档 + minY=0 柱础底面贴地〔float32 残差测试 6 位容差锁〕；Spec @1.0 终审 PASS 附 3 修正项）；T028.7 景墙 +1（**建筑件域第七例——structure family 第七消费者〔零值域扩，taxonomy=廊架/岗亭/配电柜/亭/连廊/桥同值：园林竖向界面构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第七消费点——组交集 + 字段级交集 + 新两组**〔Enclosure/Roofline/Louver 三组字段级〔panelThickness 围护本体语义位移——围护谱位链第四数据点 + eaveOverhang 檐口出挑第四数据点 + 直棂三字段条板阵列语言三谱位链闭合：格栅漏光〔顶面〕↔百叶散热〔立面分隔〕↔直棂透景〔立面透景〕〕+ Wall/LatticeWindow 新两组 6 字段〔竖向界面域外拓承载组 + 装饰性负空间镂空语言首证承载组——与 Arch 结构功能负空间分立〕；Frame 不消费 + clearHeight 第七谱位〔纯界面无人机净空——与配电柜检修面谱位分立〕；组库十九组 60 → 二十一组 66〔新组承载第五例——竖向界面域外拓〕〕+ **竖向界面语义首证**〔域内首例独立竖向界面构筑物：非通行非入驻非值守纯围合分隔界面——通行语义链「其下〔廊架/连廊〕↔ 其上〔桥〕↔ 其侧〔墙〕」第三位；园内分隔/障景/框景消费语境〕+ **镂空语言首证**〔漏窗 Extrude holes 贯通几何挖洞非贴图（透景测试射线探针锁）+ 虚实比 8.2% 空漏实主空次单窗对景档——与 028.6 拱洞装饰性/结构性负空间分立判据〕+ 文化景墙主形制〔Spec §3 定档建议采纳；挡墙/影壁/云墙/生态墙 = 变体读向记档不建〕+ 三段做法〔勒脚 0.30 + 带洞墙身 + 出挑压顶 0.15——#8 座/身/顶三段 Verified + P2 双问横带直证〕+ 方形漏窗〔0.80 见方 #10 洞径主带下段 + 下框离地 1.30 #11 人眼视平位 + 外框凸出 0.06 + 直棂 5 条 0.05²@0.16（0.80/5 精确闭合）#14/#15〕+ 墙高 2.40〔#1 主带 2.0–2.5 上段障景全遮〕/墙厚 0.24〔#6「24 砌筑法」〕/墙长 4.0〔#7 单片带中位偏上〕+ 高度链 0.30+1.95+0.15=2.40、X 4.12/Z 0.36 + 164 tri 两段合并 2 groups ≤1500 线〔墙面组 140 + 横带组 24〕+ 双卡〔default 白粉墙 #e8e6de + sesame-grey 芝麻灰 #8d908b（与 028.6 桥青灰同域同值互证）——#29/#30 域 Verified 色值 Inferred 工程定档 D44 #7；**墙变带不变**（D44 #1 建筑件第七例——028.6 全石退化态后回归恒定横带结构色态：1 组勒脚/压顶深色 #4d5052 跨卡恒定）+ 跨卡几何恒等（D44 #3）〕+ 谱系零新键双直复用〔grain-fine ×2 同键异底材第六消费者；stone-course 否决两卡皆无外露砌筑条纹 + 砖缝新键否决 + rock-grain 三连否决先例 + plain 否决；facilityMaterials 维持 25〕+ scaleJitter 0 显式〔墙高/墙厚/漏窗模数/下框视平位身份承重〕+ 缺省单档〔棂条阵列/外框合并档降档策略记模块头〕+ minY=0 基座底贴地；Spec @1.0 终审 PASS 零修正项——34 锚）；T028.6 景观桥 +1（**建筑件域第六例——structure family 第六消费者〔零值域扩，taxonomy=廊架/岗亭/配电柜/亭/连廊同值：园桥跨水构筑物 ∈ 构筑物聚簇〕+ ArchitectureShapeProfile 契约草案第六消费点——组交集 + 新三组**〔Column 全双〔**望柱语义位移**：结构承重柱 → 栏杆立柱；截面定档源位移 = 木结构规格谱 95²–150² ↔ 石栏杆厂家规格谱 15×15cm 直陈——跨定档源复用同一截面位首例〕+ **Arch/Bridge/Parapet 新三组全 10 字段**〔**拱曲线结构语言首证承载组**——拱轴为受压承重结构轴线、矢跨比受力形制承重面，与 028.4 PyramidRoof 覆盖轮廓曲线分立〕；**不消费十五组**——开敞桥面无头顶结构〔**clearHeight 第六谱位记档**：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行↔桥跨下净空〔GB 6.3.2 通航/排洪语义——由 span/rise 拱矢几何联动派生非独立定档参数不占位——「人从其上通过」通行语义位移使头顶结构组全部失位〕〕；组库十六组 50 字段 → **十九组 60 字段**——零扩三连例〔三/四/五消费者〕后新组承载第四例〔岗亭四组/配电柜三组/亭两组/桥三组——跨空结构语义域外拓，候选期组库开放性记档〕〕+ **园桥语义首证**〔域内首例跨空通行构筑物：通行语义位移「其下通过」→「其上通过」+ 就位语义 = 桥台接地〔±4.75 端段贴地〕+ 跨段悬空〔拱洞——建筑件域首例非全底贴地就位〕；桥下净空 2.2 = 拱腹净矢高〔起拱线起算——不通船人行小桥谱位；水面/驳岸归水域场景线记档，以桥台端面衔接形制承证跨水语境〕〕+ **拱曲线结构语言首证**〔等截面圆弧拱圈 16 段楔形块石环〔「块石砌筑拱券」中距层理身份面〕+ 矢跨比 1/3.64 ∈ #8 传统陡拱 1/2–1/4 主消费带〔#5 主锚 1/2–1/6 内〕——陡拱配台阶化蹬道 Q3 直证谱位；平桥直梁/曲桥折线 = 变体读向记档不建〕+ 实腹式拱上建筑〔#13 Verified——侧墙 + 拱腹填料合并整体桥身〕+ 台阶化桥面〔级高 0.12/踏面 0.34 ×10 级——#5 强条双满足 + 桥面坡 ≈35.3% > 18% 梯道线 #4 + GB 6.3.6 桥头台阶阻车〕+ 望柱栏板石栏杆〔#17 五件套四件建模：望柱/栏板/寻杖/地袱 + 抱鼓近距位不建模——028.1 螺栓 O-1 同构〕+ 尺寸定档〔净跨 8.0〔#7 单孔 7–16m 簇主流偏低中位〕/净矢高 2.2/拱圈厚 0.40/桥宽 2.4〔净通行带 2.4−2×0.22=1.96 ≥ 梯道净宽 1.5〕/桥台顶高 1.55〔#19 抬高设栏〕/栏高 1.08〔#1 临空 ≥1.05 强条——寻杖顶承证〕/望柱 0.15² + 栏板厚 0.08〔#16 直陈〕〕+ 总高 3.87 高度链〔台顶 1.55 + 10×0.12 = 拱顶桥面 2.75 + 望柱 1.06 + 柱头帽 0.06——柱高于寻杖传统形制〕+ 1376 tri 两段合并 2 groups ≤1500 线〔桥身石面组 464 + 石栏杆组 912〕+ 双卡〔default 青灰 #8d908b/marble-white 汉白玉 #dcd6c8——#24 双卡域 Verified 色值 Inferred 工程定档 D44 #7〔028.4 瓦色先例〕；**全石资产两组同变**（D44 #1 建筑件第六例退化态——整桥换石材、无跨卡恒定材质组如实记档）+ 跨卡几何恒等（D44 #3）〕+ 谱系一新增一直复用〔桥身 **stone-course 新键**〔三级否决分基面——**帧域检验链第六案例**；facilityMaterials 24→25〕+ 石栏杆 grain-fine 直复用〔做法域中性键第五消费者〕〕+ scaleJitter 0 显式〔跨径/矢跨比/台阶模数/栏高身份承重〕+ 缺省单档〔栏杆阵列/拱圈环合并档降档策略记模块头〕+ minY=0 桥台贴地 + 拱圈端段内缘贴地跨段悬空；Spec @1.0 终审 PASS 附 5 项修正）；T028.5 花架连廊 +1（**建筑件域第五例——structure family 第五消费者〔零值域扩，taxonomy=廊架/岗亭/配电柜/亭同值〕+ ArchitectureShapeProfile 契约草案第五消费点——合并形整体消费首证**〔首例廊架之后第二个全形消费者：七组 22 字段全消费 + **檩层条件位首例真分支**〔hasPurlinLayer=true——廊架为开关 false 消费，purlinSpacing/Width/Height 三条件位此前零真实消费本例补齐；檩层语义位移 = 均布次梁阵列 ↔ 纵向连系梁沿廊贯通三道〕+ **零新增组/字段**——连廊特有读向〔多开间延展/纵向连系梁/连续坐憩带/长向连续通行〕全由既有组语义位移承载，组库维持十六组 50 字段〔第三/四/五消费者连续三例零新增——候选组集合收敛；转正评估留痕四点见契约头注第五消费者节〕〕+ **廊架构件语言直线复用最强同构消费者**〔同语言不同形制：柱 150×150/主梁 70×195/格栅 50×100 截面谱同带同源复用；梁位谱位差 = 廊架沿长轴通长主梁 ↔ 连廊每柱线横梁跨廊宽 + 纵梁三道贯通；形制分界 = 4 开间 10 柱总长 16.15 vs 廊架双开间 6 柱 6.50——开间数与总长比像素级可读〕+ **长向连续通行语义**〔通行净高 3.2 ∈ 大尺度长廊档 3.0–3.5 Verified 三载体中位——五例谱位链第五数据点：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行；净通行带 2.4−0.15−2×0.40=1.45 ∈ 廊道净宽 1.2–1.5 双坐憩带读向跨组一致闭合〕+ 尺寸定档〔廊宽 2.4〔#1 2.4–3.0 下沿 + 300 模数——走廊式窄而长极位〕/柱距 4.0〔#3 ≥3.0 双源带内 + 连廊语境上探档 4–6 vs 廊架 3.0 谱位差〕/开间 4〔#7 多开间 ≥3 分界之上总长 16.0；上界 = 面数线定档：每开间增量 ≈308 tri、5 开间外推 1752 超线，更长 = 散布多实例并置 or 合并档策略〕/坐憩带 0.40×0.42〔#14 凳面高 40–45 带内中位〕/出挑 0.15 同值檐口平齐〕+ 总高 3.645 双层链四段〔净高 3.2+梁 0.195+纵梁 0.15+格栅 0.10——vs 廊架单层三段差分〕+ 1444 tri 两段合并 2 groups 合批档 ≤1500 线〔木面组 804 = 67 Box×12 + 金属组 640 = 20 螺栓×32——廊架同则两段合并〕+ 双卡 028.1 沿承〔default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——Spec §5 无新卡证据即不建卡 Inferred 不建卡纪律；**木变栓不变**（D44 #1 建筑件第五例）+ 跨卡几何恒等（D44 #3）〕+ 谱系零新键双直复用〔timber-planed 廊架键直复用 + metal-brush-pole 廊架同值直复用——帧域检验记档见 facilityMaterials 模块头 T028.5 段，facilityMaterials 维持 24〕+ scaleJitter 0 显式〔长向连续净高/柱距/开间模数身份承重——工程产品簇形制统一，廊架/sedan 同型〕+ 缺省单档〔格栅/坐凳阵列合并档降档策略记模块头〕+ minY=0 柱脚贴地〔基础埋置不建模裁量⑦〕；Spec @1.0 终审 PASS 附 6 项修正）；T028.4 亭 +1（**建筑件域第四例——structure family 第四消费者〔零值域扩，taxonomy=廊架/岗亭/配电柜同值〕+ ArchitectureShapeProfile 契约草案第四消费点**〔组交集 + 字段级部分消费：Frame 全四〔bays=1 点式单跨正方柱网 + **clearHeight 语义回归通行位**——四例谱位链 廊架通行↔岗亭值守↔配电柜不消费↔亭通行入驻 第四数据点〕+ Column 全双〔**首例比例锚定档消费**：柱径 = 柱高 ×1/10 传统形制比例锚〕+ Beam 全三〔额枋环箍语义位移 + beamCantilever=0 环箍连续〕+ Bench 全三〔坐凳楣子——廊架同组第二消费者〕+ Roofline 字段级 eaveOverhang + **PyramidRoof/Finial 两新组 7 字段**〔第四消费者真实消费触发创建，全【家族共性候选】——**屋顶曲面语言首例承载组**：攒尖曲面位 + 宝顶收束位〕；不消费九组——**Louver 不消费 = 实体攒尖屋面 ↔ 通透格栅顶域内正交谱位 = 域界定差分判据①的结构承证**；转正定稿/文件名归并/合并形定稿裁定归主代理转正窗——第四消费证据面落地〕+ **园林建筑标志形制 + 屋顶语言首证**〔域内首例曲面屋顶——此前三消费者皆直构件平顶/格栅顶语言：凹曲攒尖屋面〔每坡自建参数网格 N=12×M=5 + 凹曲轮廓 g(u)=a·u+(1−a)·u²——檐口坡 27.0° ∈ 25–30° 带 + 五段弦坡角 28.8°→40.9° 严格递增檐缓顶陡（清式举架工程近似）〕+ 翼角起翘「冲三翘四」〔翘高 0.30/出翘 0.24——C¹ 连续凹弧 (1−cos)/2 双向渐变 + 渐变段 0.29 + 角梁对角斜挑承翘〕+ 四垂脊汇于宝顶〔方座+收分锥+顶珠——垂脊 = 四面网格交线对称账目承证〕——错曲线即错身份〕+ 单檐四柱方亭主形制〔面阔 3.0 正方柱网 + 柱高 2.40 = 面阔 ×8/10 + 柱径 0.24 = 柱高 ×1/10 比例三锚 + 出檐 0.60 = 柱高 30% + 宝顶 0.28 = 柱高 11.7% + 坐凳 45×45 廊架同锚 + 总高 4.60〔高度链 柱 2.40→下枋 2.60→上枋 2.84→檐檩心 2.93/檐口 2.75→攒尖顶点 4.32→宝顶顶 4.60；屋顶段占通高 40.2% ∈ 35–45% 照片比读带〕；无台基形制 Spec #21〕+ **亭下净高 2.40 人可入驻游憩**〔GB 51192 建筑类 ≥2.2 下限 + 设计带 2.4–3.0 下沿——开敞柱列四面临空 vs 岗亭封闭值守谱位同档不同语义〕+ 1436 tri 三段合并 3 groups 合批档 ≤1500 线〔瓦面 432 + 木构 896 + 宝顶 108——028.1 两段合并同构扩展〕+ 单卡〔default 青灰 #667079——**瓦面色卡单卡首例**（D44 #7：琉璃绿黄/树脂墨黑/绿灰 Inferred/快筛不建卡）；**瓦变木不变**（D44 #1 建筑件第四例）+ 跨卡几何恒等（D44 #3）〕+ 谱系一新增两复用〔瓦面 **tile-course 新键**〔瓦垄 u 向构造周期条纹 fract(u×26) ≈ 0.18m 垄距——grain-fine 零方向槽/rock-grain 噪声破碎/wood-slats 年轮环带三否决，帧域检验链第五案例；facilityMaterials 23→24〕+ 木构 timber-planed 直复用〔028.1 廊架键承接〕+ 宝顶 grain-fine 直复用〔无釉陶质微颗粒——与配电柜百叶/基座跨资产共享 program〕〕+ scaleJitter 0 显式〔攒尖对称/比例三锚形制定型谱身份承重，域内同型〕+ 缺省单档〔椽头/额枋阵列/屋面网格合并档降档策略记模块头〕+ minY=0 柱脚贴地；Spec @1.0 终审 PASS 附 1 项修正）；T028.3 配电柜 +1（**建筑件域第三例——structure family 第三消费者〔零值域扩，taxonomy=廊架/岗亭同值〕+ ArchitectureShapeProfile 契约草案第三消费点**〔**组交集 + 字段级部分消费首证**：Body 三轴 + Enclosure 两字段〔baseHeight/panelThickness〕+ Door 全组 + Roofline 两字段〔eaveOverhang/capHeight〕+ Louver 三字段〔slatOverhang 不消费〕+ **LouverBand/Signage 两新组**〔第三消费者真实消费触发创建，全【家族共性候选】〕；Frame/Column/Beam/Purlin/Bench/Fastener/Glazing 七组不消费——**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**〔廊架通行净高 ↔ 岗亭值守内空 ↔ 配电柜检修操作面三谱位分化——人机界面归柜前通道 0.8–1.5 + 表位读数高带 1.5–1.8 记档输入非几何件，Spec §6〕；转正定稿/文件名归并/合并形定稿裁定归主代理转正窗——第三消费证据面为合并形定稿提供第三数据点〕+ **金属语言主调首证**〔域内首例全金属基调面——廊架木主调/岗亭金属框架+玻璃围护之后的金属谱系承重面〕+ **设备大件域界对照成员**〔与 T025 批 C 设备小件 cctv/ev_charger/manhole 同场对照——三线判据核对落档不重裁（域界定档已回写候选文档 §4）〕+ 户外落地独立柜主形制〔竖长方体钢制箱体 + 正面整面门扇 + 平顶檐板四周出挑 + 立面中下段百叶散热带 + 门面警示组合 + 混凝土基座出露；总高 1.96 高度链 = 基座 0.25〔GB 50054-2011 4.2.1 室外 ≥0.2 国标强条 + 0.2–0.3 主带〕+ 柜体 1.65 + 檐板 0.06；柜体 0.70×1.65×0.40 高宽比 2.36 ∈ [2.0,2.4] Verified；门宽 0.66=正面 94.3%/门高 1.60=通高 97%；百叶带底 0.43 + 带高 0.50〔柜体高 26%–56% 中下段〕8 叶平放；警示组合宽 0.18=门宽 27.3% GB 2894 黄底黑边 + 白文字牌；竖把手 0.32 + 锁芯块；JP 柜 1350 宽横例/箱变 3.0 大件端为变体轴不建〕+ 216 tri 六层合并 6 groups 合批档 ≤1500 线〔板面 36 + 深色构件 120 + 五金 24 + 基座 12 + 警示黄 12 + 标识白 12——028.1 两段合并同构扩展〕+ 双卡〔default 电气灰 #c5c7c4〔RAL 7035 配电箱标配色〕/teal-green 青绿 #2dbea5——**板变色带/框架/警示件不变**（D44 #1 建筑件第三例）+ 跨卡几何恒等（D44 #3）〕+ 谱系直复用三键零新键〔paint-matte-fade 板面喷塑〔静电粉末喷涂桔纹做法域同构——消费者序 标识牌→岗亭→配电柜〕/grain-fine ×2 槽〔深色构件 + 混凝土基座同配方异底材共享 program〕/metal-brush-pole 五金；警示黄/牌面白 plain 不注入——GB 2894 安全色块纯色读向，028.2 玻璃 plain 同则；facilityMaterials 保持 23〕+ scaleJitter 0 显式〔产品定型谱尺度身份承重，域内 sedan/pergola 同型〕+ 单槽形态族 size:1〔无形态变体〕+ 缺省单档〔百叶阵列合并档降档策略记模块头〕+ minY=0 基座贴地；Spec @1.0 终审 PASS 附 3 项修正）；T028.2 岗亭 +1（**建筑件域第二例——structure family 第二消费者〔零值域扩，taxonomy=廊架同值〕+ ArchitectureShapeProfile 契约草案第二消费点**〔按组交集消费：Frame 全四字段 + Column 双字段 + 围护四组新增〔Enclosure/Glazing/Door/Roofline——第二消费者真实消费触发创建〕；廊架特有四组不消费——转正/文件名归并归收口裁定〕+ **有人值守语义首证**〔门 0.85×2.0 可入 + 内空净高 2.30 ≥2.1 站姿下限——窗带-视域对位：坐姿眼高 0.74–0.79 仰视/站姿眼高带 1.454–1.568 整带落窗洞带；不作室内建模，玻璃半透低配「空亭暗腔」读向〕+ 平面 2.0×1.5 双人值守档 + 总高 2.80 高度链〔0.09 底架+2.30 净高+0.16 设备段+0.25 檐顶；窗顶=门顶齐平锚〕+ 31 部件五段合并 5 groups 合批档 372 tri ≤1500 线 + 双卡〔default 门卫银白 #c9ced4/police 警务蓝白 #2b4a75——**板变框玻不变**（D44 #1 建筑件第二例）+ 跨卡几何恒等〕+ 谱系直复用三键零新键〔paint-matte-fade/metal-brush-pole/cast-iron + 玻璃半透 plain 材质域内首例透明混合新位不建配方键〕+ scaleJitter 0 显式〔净高/门高/窗台人机工程锚身份承重，028.1 同型〕+ Spec @1.0）；T028.1 廊架 +1（**建筑件域首例——architecture 大类首消费者 + structure family 首例值**：**构件组合结构语言首证**〔柱/梁/±檩层/格栅参数化阵列 + 净高/柱距/架深/格栅间距四域关系约束——ArchitectureShapeProfile 契约草案 23 字段全【家族共性候选】D37；岗亭/亭/连廊为转正候选〕+ 与 T025 facility 域界三线定档首例锚〔体量档人可通行〔净高 2.5 ≥ 2.2 天津导则 A.5.3 官方锚〕+ 多构件组合关系约束 vs 单体段式 + 家族契约层〕+ architecture Workflow 首例消费者〔2026-11-06 创建剖面——simple-asset 分裂反查命中：契约层需求 + 构件阵列降档位，vehicle/people 域剖面同构〕+ 人机工程尺度锚〔通行净高 2.2 下限/2.3–2.8 常用带 + 人可通行横照验证位——026.2 行人同场〕+ 木色卡双卡〔default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——木变栓不变 D44 #1 同则；跨卡几何恒等〕+ 756 tri（木面组 372 + 金属栓组 384）≤1500 自裁线 + 缺省单档〔格栅合并档降档策略记档〕+ Spec @1.0 终审 PASS〔四路独立重拉逐位一致 + P1/P3 视觉亲判〕）；T027.6 假山叠石 +1（**自然小物第六例——组景构筑轴 · natural-prop family 第六消费者〔零契约层零扩〕·手放置组景主景件〔非散布〕**：官方定义级域界〔假山=构筑物 vs 置石=造景手法——浙江规程术语 2.0.18/2.0.19；结构/体量/语义三轴族门预埋〕+ 真几何分块叠合 size:6〔峰型构图 独峰/主宾三峰/群峰环抱 × 体量档 庭院 2–5m 主消费带 + 小品端 × 收顶 峰/峦/平 × 起脚三法——分层叠压 3–4 层 + 错缝 zig-zag 不贯通 + 缝宽 1–6cm 横竖斜三向 + 靠压真贯叠压 + 块数谱 5–11「宜整不宜碎」〕+ **第六种 minY 语义「整体拉底」**〔连续埋置基底 ≈0.2–0.3m 带比例化 + 露出比 [0.38,0.52]——六例唯一多石共享连续埋置基底；maxY=主峰收顶石〕+ 主宾构图强条〔主/次 ≥1.47 + 主峰忌居中〕+ 黄石单谱位〔湖石孔洞通透身份级维持 027.1 太湖石条件位——主代理裁定〕+ 双新键 rockery-grain/rockery-moss〔**rock-grain 直复用否决**——u=缝场语义帧上竖向侵蚀槽读作等缝距轮廓环〔帧域第三次检验：柱面→极坐标→语义距离场〕；**苔覆位第五数据点石缝富集带**〔主导因子第五异「结构缝隙」——覆位语境链：置石下部带∥野石上部带∥倒木梯度带∥汀步踩踏排除带∥叠山石缝富集带〕；facilityMaterials 20→22〕+ 三卡〔default 土黄/weathered 灰褐 rockery-grain ∥ moss 苔面 rockery-moss〕+ 零 yaw 契约〔rotationJitter 0〕；Spec @1.0 终审 PASS〔四源独立重拉逐位一致：浙江规程 PDF 五锚/教材拉底锚/狮子林官网/专利灰土分级〕）；T027.5 汀步石 +1（**自然小物第五例——园路铺装功能轴 · natural-prop family 第五消费者〔零契约层零扩〕·散布消费最强候选〔成链步距节奏——T003 联动语义记档〕**：人机工程锚全 Verified〔中心距 45–70 常用 55–65 五源聚簇 + 净缝 10–30 + 踏面进深 30–50 + 厚 5–8 + 厚:进深 1:5–1:8 扁平板状五照片双问聚簇〕+ 形态谱双形制 size:6〔自然劈裂扁平块石古典正宗 ∥ 规则方板/圆墩现代主流——形制护栏参数域钳制 毛边↔切边互不相交〕+ **第五种 minY 语义「功能踏面」**〔maxY=踏面出露高〔水语境 6–10/土面 2–6 双带〕+ minY=−(厚−出露) 座置埋入段——五接触候选唯一水平度强条；assetTaxonomy 逐资产例外表 MIN_Y_RATIO_OVERRIDES 0.55 首例〕+ **027.1「共骨架」预判复核否决记档**〔汀步 2D 轮廓挤出+fan 径向场 vs 景观石 3D 径向噪声团块管线——读向域差异显著，真共享层 = rock-grain 材质语言已在 facilityMaterials〕+ 双新键 stepping-grain/stepping-moss〔**rock-grain 直复用否决**——竖向侵蚀槽在极坐标顶面帧读作放射纹+极点星爆〔Step 2 首版实测反证〕；**苔覆位第四数据点踩踏排除带**〔踏面中央排除+边缘富集+侧面水线带——覆位语境链：置石下部带∥野石上部带∥倒木梯度带∥汀步踩踏排除带〕；facilityMaterials 18→20〕+ 三卡〔default 灰青/ochre 黄褐 stepping-grain ∥ moss 苔面 stepping-moss「苔痕点点」低-中覆点缀级〕；Spec @1.0 终审 PASS〔baike+zhidao 两路直拉独立重拉逐位一致〕）；T027.4 枯倒木 +1（**自然小物第四例——木本衍生残体躺卧轴 · natural-prop family 第四消费者〔零契约层零扩〕·散布消费候选〔有机散布件——与野石同轴互补〕**：与树桩姿态轴正交域界〔DB44/T 2347-2021 45° 倾斜界权威断言：竖桩 ≤45° 高 <1m ↔ 倒木 >45° 长 ≥1m——族门横向预埋〕+ 形态类四型 size:6 槽谱〔折倒整倒木/风倒带根盘〔盘径 4–8×D 三源夹逼〕/腐朽纵裂两半/伐倒截段 ×2/腐朽碎段——长木类 L/D 6.5–11 与短段类 2–3 参数域互不相交护栏〕+ **第四种 minY 语义「长轴接触」**〔minY 沿全长 ≈0 + 微陷 5–15cm——置石座埋/野石球嵌/树桩根盘接地三先例后第四种断言〕+ 双卡皮相〔default 新鲜 Ⅰ–Ⅱ **stump-bark 直复用** ∥ decayed 腐朽 Ⅲ–Ⅴ **deadwood-bark-decayed 新键**——苔覆 u 域重力梯度带〔上面 70–90% → 侧面 20–50% 递减 → 底面 0–5% = 覆位语境链第三数据点：树桩侧面带 ∥ 野石均匀带 ∥ 倒木上面梯度带〕facilityMaterials 17→18〕+ 断面 stump-face 两卡共享恒色〔「皮变断面不变」+ 弦面 uv 折叠 v=2|弦位−0.5| 处置〕；Spec @1.0 终审 PASS〔DB44 双镜像 + 滨江/长白山四路独立重拉 + P1/P2 照片亲判〕）；T027.3 野石 +1（**自然小物第三例——散布消费主力 · natural-prop family 第三消费者〔零契约层零扩〕**：粒径两段离散 size:6 槽谱〔漂石端 0.3–1.2 + 卵石端 0.02–0.2——不复用置石带独立锚定 Spec @1.0 终审 PASS；砾石端 ≤6cm 连续覆盖归表面配方线记档〕× 磨圆四级谱〔棱角/次棱/次圆/圆——沉积学锚〕参数域钳制护栏 + 埋深自然嵌土**比值带** 1/6–1/3〔较置石 ≥10cm 绝对强条改比值带语义——第三例〕+ **单值材质零分组形态**〔散布主力 1 draw call 合批档——非 merge 单值先例的更简形态：单基元单材质无 groups〕+ 三卡〔default 灰青/ochre 黄褐 干石谱位分基面：棱角槽 rock-grain 直复用 ∥ 圆槽 pebble-smooth 河磨光滑新键 + moss 苔面 pebble-moss 野外语境上部覆位新键——facilityMaterials 15→17〕）；T027.2 树桩 +1（**自然小物第二例——木本衍生残体 · natural-prop family 第二消费者〔零契约层零扩〕**：size:6 多槽〔坐凳桩/大径宽桩/矮桩留蔸/中桩遗留/高桩撕裂断〔唯一斜断槽〕/萌蘖桩 P4 顶缘环状萌条 14 根〕——体量域四锚全双源 Spec §2；**径裂 = 真几何 V 槽**〔≤1/3 柱径锚 #8 + rim 缺口连续〕+ 心腐漏斗 + 断面两读向参数域钳制〔水平 ≤0.058R < 撕裂 ≥0.22R〕；皮引用 broadleaf camphor 第 3 语言纵裂规整〔引用非复制〕+ 埋深沿 027.1 双域〔≥5cm 根盘浅埋〕；双卡皮相〔default 新鲜/decayed 腐朽——断面年轮恒色 stump-face 两卡共享键不入卡〕+ 三新配方〔stump-bark/stump-bark-decayed/stump-face 木质语言：同心环 v=ρ ×10 + 纵裂 + 剥落 + 苔覆带〕；Spec @1.0 终审 PASS〔交叉构成审查——通道受限快照锚既例口径〕）；T027.1 景观石 +1（**自然小物域首例——nature 大类首个真实消费者〔值域 8 值之一预留 D21 点名，零 enum 扩展〕+ natural-prop family 首例值**〔T027 六成员规划同域聚簇——树桩/枯倒木非石类故 family 取域语义〕：置石单石 + **size:6 多槽形态谱**〔simple-asset 域首个非 DEV 多槽消费者——槽差异轴 = 体量三档〔主景 1.5–5.5/腰石 0.5–1.5/点石 0.2–0.45m 全 Verified Spec §2〕× 姿态〔立/卧/斜倚〕× 圆棱谱位；护栏 = 参数域钳制不跨石种读向端点〕+ **首个埋深语义资产**〔minY<0「山有脉石有根」≥10cm 强条——实测落带 minY 断言升双域〕+ 三卡石色链〔default 灰青/ochre 黄褐/moss 苔面〕+ 石材质语言首证〔facilityMaterials +2：rock-grain/rock-moss——新语言域首例 + 配方烘入通道比常量按线性工作色域换算先例〕+ Spec @1.0 终审 PASS）；T026.4 自行车 +1（**契约定稿后首个纯消费新成员——family `bicycle` 首例·vehicle 大类零扩**〔与 automobile 不同界：零契约层——不建 BicycleShapeProfile 不消费 VehicleShapeProfile，任务书立项选型裁定〕：700C 平把城市车主锚〔捷安特 Escape 官方几何 M 档带内取值——Spec @1.0 终审 PASS 13 承重锚独立重拉一致〕1892 tri ≤2500 线 + 脚撑自立 10° 倾角停放〔minY=0 严格〕+ 主三角/平把/挡泥板/前车筐/脚撑构型 + 六卡车架色〔「有卡无形态族」shapeFamily size:1 闸门第八消费者——D50 零扩展续证；车变轮不变〕+ bike_rack 尺寸兼容锁〔前轮组合宽 0.124 ≤ 走廊净宽 0.225 + 轮半径 0.35 ∈ 圈口带 0.24–0.36——T025.2 姿态联动消费〕+ 材质零新配方〔metal-brush-pole + rubber-mold 复用——串行合并第四例〕）；T026.3 车辆批二 +3（**车辆域批二——automobile family 第二至四例·车身契约转正载体**：SUV〔六卡 2648 tri——中型 SUV 带内取值 + 高/轮径 2.30 谱位上移段 + 两厢尾门三段比 21:62:17 + 下体黑色塑料包边 SUV 身份辅锚〕+ 接驳车〔三卡 1918 tri——**单厢构型**：机舱段退化 10% + 整圈透明侧窗带〔窗带内米色座椅色块可见——低模表达〕+ 高/轮径 ≈4.0 高顶锚 + 窄体 1.49 场内独立特征位〕+ 货车〔三卡 1702 tri——**两段剪影**：低驾驶室 loft + 高厢体矩形大面件肩线台阶 + 奥铃公告级锚直用〔长 5995/宽 2150/高 2900/轴距 3360 互恰自洽〕+ 厢长/车长 69.5% 公告锚 + 后轴双胎加宽单轮表现 + 厢体恒白独立分层组不入卡〕+ VehicleShapeProfile 27 字段契约转正〔D37 六步第 6 步——两档分化标注 + 谱位注释零结构改动期望路径兑现〕+ vehicleFamilyHarness 第二/三/四消费者〔D49 #2 族级基建消费首证——批二立项前置门解除〕+ vehicleLoft 共享 loft 工具 sedan 迁移消费 + 色卡〔「有卡无形态族」shapeFamily size:1 单槽闸门第五/六/七消费者——D50 零扩展续证〕）；T026.2 行人/工作人员 +3（**人物域首成员——people family 首例·character 大类程序化首消费者**〔GLB manifest character 目录大类证据在案——大类零扩，沿 vehicle 同型〕：双身份三入口 standing/walking/worker + PeopleShapeProfile 契约草案 32 字段〔D37 六步第 3 步——T003 人群散布/026.4 骑行姿态/T005 动画位为转正候选〕+ 服装色卡〔「有卡无形态族」shapeFamily size:1 单槽闸门第四消费者——D50 零扩展消费〕+ people Workflow 首例消费者〔2026-10-30 创建剖面〕+ 人 = 园区全场景尺度锚 + 面部留白人像边界记档）；T026.1 轿车 +1（车辆域首成员——automobile family 首例·vehicle 大类程序化首消费者：T026 人车 epic 首成员 + 车身契约草案 27 字段〔VehicleShapeProfile——D37 六步第 3 步，批二 SUV/接驳车/货车为转正候选〕+ 六卡车身色〔「有卡无形态族」size:1 单槽闸门第三消费者——D50 零扩展裁定〕+ vehicle Workflow 首例消费者〔2026-10-29 创建剖面〕）；T015.9 波斯菊 +1（草本族第九成员——herb family 第九例·轻轨常轨第七例：菊科同科第二成员〔coreopsis 后〕+ 头状双域卡第二消费者 + 茎生体第二成员〔scapeClosesAtAlt false 例外行第二例——双层管语义〕+ 二回羽裂叶族内裂叶首例 + 粉白 population 色轴第九位）；T002.4 设施 5 种 + T008.1 DEV 种子塔 + T008.2 夏栎 + T011.1 朴树 + T011.2 香樟 + T011.3 榉树 + T011.4 银杏 + T011.5 悬铃木 + T011.6 栾树 + T011.7 乌桕 + T011.8 重阳木 + T011.9 国槐 + T011.10 白蜡 + T011.11 女贞 + T011.12 垂柳 + T012.1 雪松 conifer 首例 + T012.2 水杉 conifer 转正例 + T012.3 圆柏 conifer 第三例 + T012.4 白皮松 conifer 第四例 + T012.6 龙柏 conifer 第五例（轻轨试点首例）（同库混排；T022 删 T003.4 v1 四低模植物）+ T013.1 东京樱花（花木族首成员·双卡几何分源首例）+ T013.2 紫叶李（花木族第二成员·彩叶 identity 首例 + 花卡语言首个复制消费者——双卡镜像语义）+ T013.3 碧桃（花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系——先花后叶满壳型第二例）+ T013.4 梅花（花木族第四成员·白系回环第二点 + 单生朵卡腋生列第三式 + zigzag 强表达首例——先花后叶满壳型第三例）+ T013.5 海棠花（花木族第五成员·苹果属首例 + 团簇卡方法复制第二消费者 + 花叶同放双卡 cerasifera 型第二例）+ T013.6 西府海棠（花木族第六成员·苹果属第二例〔spectabilis 同构参数面首消费〕+ 团簇卡方法复制第三消费者〔伞形聚簇 4–7 朵〕+ 粉系主花色首例〔蕾 carmine→开粉瓣内径向双色——族内首个开瓣自身双色〕+ 花叶同放双卡 cerasifera 型第三例）+ T013.7 紫薇（花木族第七成员·千屈菜科首例〔族内首个非蔷薇科〕+ 夏花轴首例〔6–9 月〕+ 圆锥序卡花型谱系第四式 + 六瓣皱波首变〔瓣数 5→6 + 全瓣面皱缩 + 心深缘浅径向双色方向翻转〕+ 花叶同放双卡 cerasifera 型第四例 + 紫端花色首例〔族内首个蓝通道主导花色 B−R ≥ +6〕+ 皮第 4 语言同系变体冷灰域〔平滑 + 薄片剥落斑驳——不立第 20 新号〕+ heightDomain 逐槽机制第四例 slot-0 ≈4.2m）+ T013.8 桂花（花木族第八成员·§3 原批末位——木犀科首例〔族内第三科〕+ 秋花轴首例〔9–10 月三轴集齐〕+ 常绿花木首例〔default 常绿身份卡 + 成叶同域零键控第二例〕+ 腋生簇布局第四式〔团簇卡第四消费者 + mume 腋生拓扑复用〕+ 花冠 4 裂第三值 cos4θ〔3–4mm 族内最严亚像素档〕+ 香花视觉代理〔满冠白点层 on 深绿冠〕+ 谱系链第九点淡黄-金黄系首例〔M25 亮支白点层口径 38.6% ⊂ [0.30,0.55]——黄序色征物理不可达记档〕+ 对生科征全档〔fraxinus 同档第二消费者〕+ 皮 19 跨属第三例 + heightDomain 第五例 slot-0 5.0m）+ T025.1 批 A 交通静态六件（防撞柱/人行护栏段/道路隔离栏/停车挡车器/交通锥/减速带）+ T025.2 批 B 休憩四件（花箱/休闲桌/遮阳伞/自行车架）+ T025.3 批 C 设备三件（监控摄像头/交流充电桩/井盖）+ T014.1 冬青卫矛（**灌木族首成员——shrub family 首例**·taxonomy shrub 0→1 首消费者：多干丛生 + 近地面密生 + 修剪双形消费语义〔default 自然圆丛 ∥ clipped 修剪几何球 = presetSplitsGeometry 结构级分源〕+ aurea/albo 材质级变体卡〔金边/银边——几何与 default 共享〕+ 卫矛科首例 + 对生叶序跨科第四例）+ T014.2 海桐（**灌木族第二成员——shrub family 第二例**·taxonomy shrub 1→2：多干丛生 + **灌木族首例观花常绿灌木**〔blossom 花位置换 + 伴生减载 = presetSplitsGeometry 结构级分源——白花簇 + 白→乳黄同簇转色〕+ variegata 银边材质级变体卡〔几何与 default 共享〕+ 海桐科首例 + 轮盘簇卡挂点律差分承重）+ T014.3 珊瑚树（**灌木族第三成员——shrub family 第三例**·taxonomy shrub 2→3：多干丛生 + 荚蒾属首例 + 3–6m 大体量宽幅首例 + 双卡 blossom = L4 满门圆锥序 + 裸枝内浓外稀 presetSplitsGeometry + 对生大叶对列卡同语言第二成员 + 圆锥序卡跨族第二消费者 + 果不建模〔Non-showy 权威〕+ FRPS 点名城市绿篱种〔族内唯一〕）+ T014.4 南天竹（**灌木族第四成员——shrub family 第四例**·taxonomy shrub 3→4：cane 型疏朗丛〔志书级丛生直句——上部叶冠 + 下部裸茎二段剪影〕+ 复叶整叶卡族内首例〔三回羽状 1 卡 = 1 整叶〕+ 果卡线开线首例〔红果 Showy 经冬不落三判据全过——autumn 顶生果序卡新增人口〕+ 观叶季相首例〔default 绿 ∥ autumn 红叶红果同窗——族内首例 autumn id 卡〕+ 单种属〔南天竹属——属即种身份锚〕+ 石景配植/庭院造型消费位〔昆明局政府源〕）+ T014.5 木槿（**灌木族第五成员——shrub family 第五例**·taxonomy shrub 4→5：**族内观花子域首例**〔朵级腋生花卡——单生枝端叶腋间 FRPS + Showy Morton 直句 + 7–10 月长窗身份季三判据全过；5–8cm 族内最大花档真比例直绘 + 花色谱白/淡粉红/淡紫/紫红四端点统计谱 + 瓣内面基部洋红径向双色 f. amplissimus 锚〕+ **落叶灌木首例**〔前四全常绿——无 autumn/winter 卡季相记档归族门〕+ **夏花轴灌木首例**〔7–10 月——乔木侧 lagerstroemia 同轴先例〕+ 菱形 3 裂新叶形〔互生单叶列卡——黄金角螺旋单侧序列〕+ 契约纯消费第三例〔51/51 稳定性第四轮续证〕）+ T014.6 月季（**灌木族第六成员——shrub family 第六例**·taxonomy shrub 5→6：**族内观花子域第二例**〔朵级半重瓣花卡——花几朵集生枝梢 FRPS + 连续花期 4–9 月「月月红」六个月长窗身份季 + 同茎逐茬时序语义族内独有三判据全过；花径 4–5cm 真比例第二例直绘 + 外轮 5 瓣 + 内轮错半相位半重瓣定档 + 红/粉/白稀/紫四端点统计谱〕+ **蔷薇科灌木首例**〔与花木族蔷薇科乔木六成员跨族同科对位〕+ **连续花期轴语义第二式**〔连续盛花统计态 vs 木槿朝开暮落逐日更替〕+ **奇数羽状复叶族内第二例**〔一回 3–5 小叶粗档——互生复叶列卡〕+ 皮刺不建模〔密度全域无典型档——皮刺线归族门候选〕+ 果不建模第七例 + **卡序反转第二例**〔default 盛花 ∥ foliage 无花〕+ 契约纯消费第四例〔51/51 稳定性第五轮续证〕）+ T014.7 杜鹃（**灌木族第七成员——shrub family 第七例**·taxonomy shrub 6→7：**族内观花子域第三例——惯例首个纯消费验证**〔合瓣漏斗朵级花卡 3.5–6cm 真比例第三例 + 上瓣深红斑 + 蕊环 10 药点可辨中档 + 顶生簇 2–3(–6) 朵〕+ **杜鹃花科灌木首例**〔族内第七科〕+ **春花轴首例**〔花期轴三式收齐〕+ **花海承载语义首例**〔远读 crownBlossom 冠色行 + 外冠壳路由 q≥0.72 校准〕+ 互生单叶小卡〔先端短渐尖谱系第四位 + 糙伏毛哑光〕+ 果不建模第八例 + 契约纯消费第五例〔51/51 稳定性第六轮续证〕）+ T014.8 山茶（**灌木族第八成员——shrub family 第八例**·taxonomy shrub 7→8：**族内观花子域第四例——卡序惯例纯消费第二例**〔贴枝近无梗朵级大花卡 6–10cm 族内最大花档真比例上端 + 单瓣 6(±1) 瓣 cos6θ + 蕊环连杯 12 药点 + 苞萼两轮弱表达族内首例〕+ **山茶科灌木首例**〔族内第八科〕+ **冬春花轴首例**〔花期轴第四式——FOC "Fl. Jan-Mar"〕+ **常绿朵级大花首例** + 互生单叶中大卡〔细锯齿齿语第四档〕+ 果不建模第九例 + 契约纯消费第六例〔51/51 稳定性第七轮续证〕） + T014.9 紫荆（**灌木族第九成员——shrub family 第九例**·taxonomy shrub 8→9：**族内观花子域第五例——卡序惯例纯消费第三例**〔干生束卡——束级统计花卡族内最小花档 1–1.3cm + 假蝶形色点统计档〕+ **豆科灌木首例**〔族内第九科〕+ **早春花轴首例**〔花期轴第五式——FOC "Fl. Mar-Apr"〕+ **干生花挂点首例**〔挂点第五式——花束生于老枝/主干皮面 + 干密枝稀反向梯度〕+ **先花后叶时序首例**〔减载型双卡：default 裸枝满花 ∥ foliage 无花〕+ 心形全缘近圆叶轮廓〔族内叶轮廓新语言〕+ 果不建模第十例 + 契约纯消费第七例〔51/51 稳定性第八轮续证〕） + T014.10 栀子（**灌木族第十成员——shrub family 第十例**·taxonomy shrub 9→10：**族内观花子域第六例——卡序惯例第六例**〔枝顶单生朵级花卡——真比例第五例中位 5–8cm + 高脚碟 6 裂旋转 convolute 花型谱系新语言 + 白主谱乳黄转色人口层时序场〕+ **茜草科灌木首例**〔族内第十科〕+ **观花子域白花首例** + **初夏花轴首例**〔花期轴第六式 5–7 月〕+ **观花侧白→黄转色首例** + **枝顶单生挂点首例**〔挂点第六式·朵人恒 1〕+ 对列卡第三例〔置换守恒型双卡 default 盛花 ∥ foliage 无花〕+ 果不建模第十一例 + 契约纯消费第八例〔51/51 稳定性第九轮续证〕） + T014.11 紫丁香（**灌木族第十一成员——shrub family 第十一例**·taxonomy shrub 10→11：**族内观花子域第七例——卡序惯例第七例·落叶花叶同放**〔圆锥序卡第三消费者——1 卡 = 1 序统计档 + cos4θ 4 裂瓣基数灌木族首例 + 蕾-开-末三时点色变链梯度源序内 tl 蕾顶富集〕+ **木犀科灌木首例**〔族内第十一科〕+ **紫花色谱位**〔族内首蓝紫主导 B−R≥+6〕+ 春花轴第二例〔杜鹃 4–5 同式〕+ **侧芽大序挂点首例**〔挂点第七式——双志书「由侧芽抽生」+ 外冠壳路由门第四例〕+ 对列卡第四例〔Oleaceae 首消费者——sub-1.0 宽>长单叶卡第二例〕+ 果不建模第十二例 + 契约纯消费第九例〔51/51 稳定性第十轮续证〕） + T014.12 夹竹桃（**灌木族第十二成员——shrub family 第十二例**·taxonomy shrub 11→12：**族内观花子域第八例——轻轨常轨第六例**〔朵级真比例花卡第六例·带下端贴边档——花径 3–3.8cm 近 1:1 + 漏斗长筒构型 + 副花冠喉部弱表达位——花型谱系第十式〕+ **夹竹桃科灌木首例**〔族内第十二科——项目级新科〕+ 单种属 + **窄披针叶形首例**〔族内最窄单叶 aspect 4.4–6.4〕+ **轮生叶序首例**〔叶序三态族内首次集齐：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生——对列卡语言轮生改写，hibiscus 互生改写同型第二种〕+ 连续花轴第二例〔「花期几乎全年，夏秋为最盛」株级统计态〕+ 常绿观花第二例〔山茶后〕+ 果不建模第十三例〔「栽培很少结果」物理缺席强否决〕+ 契约纯消费第十例〔51/51 零 D31.2〕）+ T015.1 鸢尾（**地被/草本族首成员——herb family 首例**·taxonomy herb 0→1 首消费者：草本株型首证〔叶扇丛+花葶结构语言——扇形放射叶序第四态 + HerbShapeProfile 第四参考系〕+ 花卡跨域承接首证〔树冠花壳 → 花葶着花——朵级真比例花卡 10cm + 垂瓣/旗瓣双层异姿态新语言位〕+ 蓝紫花冠色行族内首人口 + M3 草本机位档首定义 + 真比例大卡构型 LOD 草本带〔双卡 default 盛花 ∥ foliage 纯叶 presetSplitsGeometry——卡序反转惯例消费〕）+ T015.2 萱草（**草本族第二成员——herb family 第二例**·taxonomy herb 1→2：族内观花子域首例〔萱草族喇叭状朵级花卡 + 花葶高出叶丛上位着花 + 单生花序日开日谢株级统计态〕+ 阿福花科草本首例〔族内新科〕+ 带状弧曲叶 arch 语言 + 橙黄花色轴新语言位〔双卡 default 盛花 ∥ foliage 纯叶 presetSplitsGeometry——卡序反转惯例消费第二例〕）+ T015.3 麦冬（**草本族第三成员——herb family 第三例·轻轨首例消费者 D46**·taxonomy herb 2→3：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域〔葶藏叶下〕+ 裸葶 + 纯总状零值谱位三谱位 + 体量最小端〕+ **观果资产花不建模**〔观花→观果反转首例——nandina 同判跨族第二例〕+ **herb 族果卡线首例 + 跨族果卡线第二例**〔葶顶总状轴位钴蓝果点统计卡层 + 低出葶系统最简拓扑〕+ 真钴蓝冠色行首键〔双卡 default 盛果 ∥ foliage 纯叶——葶系统全链路由关闭型第三例 presetSplitsGeometry；常绿双卡 foliage 全年有效〕） + T015.4 玉簪（**草本族第四成员——herb family 第四例·轻轨常轨第二例（D46）**·taxonomy herb 3→4：宽卵心形叶形谱第四端〔柄叶二段 + spiral 叶序 + 族内最疏端少叶大丛 16 卡〕+ 高出型葶高域第二数据点 + 茎生叶回归 + 纯总状第二例 + **白花夜开盛花 herb 首例**〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例 + 夜开人口门 20/40 高比端〕+ M3 机位档第三消费成员〔双卡 default 夜开盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第四例 presetSplitsGeometry；落叶宿根 foliage 非全年有效〕） + T015.5 葱兰（**草本族第五成员——herb family 第五例·轻轨常轨第三例（D46）**·taxonomy herb 4→5：细线叶 terete 近圆柱截面第二数据点〔aspect 60-100 偏宽端 + 肉质厚叶刚度〕+ **单葶单花着生谱族内新端**〔solitary 1 花/葶——葶拓扑三零值最简 + 褐红总苞族内首个非绿苞片色锚〕+ **白花第二例**〔014.10R 白短波吸收修第二强制消费 + crownBlossom 白花键第三例 + 花型谱系第十四式离生六瓣星状碟形 + 净白花轴第二数据点〕+ 石蒜科首例〔族内新科〕+ 近等高-微高出葶高域〔双卡 default 盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第五例 presetSplitsGeometry；半常绿 foliage 全年有效〕）+ T015.7 芒草（**草本族第七成员——herb family 第七例·轻轨常轨第五例（D46）**·taxonomy herb 6→7：禾本科 Poaceae 项目新科第七位〔芒属首例——种界判据链防「芒草」混称域混入〕+ **穗轴形态语言族内首例**〔序级真比例穗面卡——花型谱系第十六式「圆锥穗系羽穗卡」：1 序/秆顶生 × 6 秆整序大卡 + 穗双色 posHash 门〕+ **禾草双层株型族内首次显式**〔fan 密丛 96 卡最密端新高叶丛层 + 秆穗高出层〕+ 体量族内最大端新高〔1.2-1.8m〕+ M8 机位档谱系第二点〔双卡 default 盛穗 ∥ foliage 纯叶——葶系统全链路由关闭标准型回归第七例 presetSplitsGeometry；落叶宿根 foliage 非全年有效——冬态保留 Constraints 记档〕）+ T015.8 金鸡菊（**草本族第八成员——herb family 第八例·轻轨常轨第六例（D46）**·taxonomy herb 7→8：菊科 Asteraceae 项目新科第八位〔金鸡菊属首例——种界判据链防「金鸡菊」混称域混入〕+ **头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵 48 + 总苞环 8 齿背衬 + 蕾-开 posHash 门 0.25〕+ **细葶多头高出株型**〔fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2×〕+ 披针-匙形长柄叶 SDF 第八位〔aspect 6-10 族内叶形谱唯一空档填补〕+ **黄花色轴 herb 首例第八位**〔crownBlossom 金黄花冠键 herb 首例登账——flowerGold 金黄舌片 + discBronze 深金盘心双色〕+ M3 机位档第六消费成员〔双卡 default 盛花 ∥ foliage 纯叶——葶系统全链路由关闭标准型连续第二例 presetSplitsGeometry；落叶宿根 foliage 非全年有效——冬枯相 Constraints 记档〕））
    expect(facade.registries.assets.findByKind('procedural').map((d) => d.asset.id)).toEqual([
      'asset_bamboo_fortunei', // T030.6 菲白竹（**竹族第六成员——bamboo family 第六例·地被竹域界首证 + 观叶条纹差分主位 + 复轴混生式位族内首例 + 地被片植消费语境承证位**：密集圆丘小丛〔11 秆 posHash 散布 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端 + minY 恒 0——复轴混生近基簇生 + 水平扩展成片 §3〕+ 退化单枝枝盘〔branchesPerNode 1 族内第三种计数型「竿不分枝或每节仅分 1 枝」FRPS=FOC + 满秆叶幕遮蔽相 §3 照片双问〕+ 披针簇生卡 7 叶谱〔在场叶数 ∈ [5,7] ⊂ 每小枝 4–7 叶族内最多位 + 单叶 aspect 5–12〕+ 双卡〔default 常态白纹地被 ∥ striped 条纹强化——**族内首例观叶条纹差分主位的卡承载**：白条纹 = 叶材质面色差读向几何级零差分 F5「叶变秆弱变」；龄相特化第四型记档候选——对位 powder 型同型第三例〕+ LOD 四档〔High band 5401–5457 涌现型 / Mid 恒 2420 / Low 恒 1496 / Canopy 恒 328 = 256 + 72——独立 canopy 通道第六例·丛剪影合并第三例 multiplex 同值同构：buildFortuneiCanopyGeometry〕+ rng 1529/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第四例〔D37.2 第六例——32 字段零触碰〕+ 基线生成器回填第四例消费 fortunei 行〔位 9〕）——字典序插入 asset_bamboo_fortunei < asset_bamboo_moso < asset_bamboo_multiplex（bamboo_f < bamboo_m——f 字头 bam 段内首位）
      'asset_bamboo_moso', // T030.1 毛竹（**竹族首成员——plant 大类 bamboo family 首例值·竹形态轴首证**：独秆分节〔节间三段曲线 A5 + 节环构件〕+ 丛单元〔5 秆 posHash 散布 clumpRadius 2.2 + minY 恒 0 贴地〕+ 披针簇生聚合卡 SDF〔竹叶语言首证——2–4 叶并集 + 亚像素退化门中距簇团收敛〕+ 双卡〔default 混龄 ∥ powder 白粉观秆——色层路由零几何差分 F5〕+ LOD 四档〔High 7070 / Mid 3721–3769 / Low 800 / Canopy 180——独立 canopy 通道首例：buildMosoCanopyGeometry 秆线管 + 整丛叶幕壳非 proxy 簇场〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 3635/丛四档双卡恒等）——字典序插入清单首位 asset_bamboo_moso < asset_bicycle（bam < bic）
      'asset_bamboo_multiplex', // T030.3 孝顺竹（**竹族第三成员——bamboo family 第三例·丛生式首证 + 竹篱消费场景承证位**：抱团密丛〔11 秆 clumpRadius 0.45 posHash 散布 + 伞形外倾扇开 + minY 恒 0——合轴丛生基部抱团 vs moso/nigra 散生两例第一骨架差异轴〕+ 满秆枝叶〔branchStart 低段 0.09–0.18 + 簕竹属多枝簇生 3 枝/节种级差异——枝盘语言首证非二分枝〕+ 线形密簇卡〔在场叶数 5–9 ⊂ Spec「末级小枝 5–12 叶」谱下中段——密簇端 2–4 倍档 + branchStart 域首次入槽差异〕+ 双卡〔default 原变种绿秆常态 ∥ alphonse 花秆 Alphonse-Karr 品种相——跨基因型品种卡谱位三立，秆变叶不变零几何差分 F5〕+ LOD 四档〔High 5863–7051 / Mid 2940–3288 / Low 恒 1496 / Canopy 恒 328 = 256 + 72——独立 canopy 通道第三例 + 丛剪影合并首例：buildMultiplexCanopyGeometry 外缘 8 代表管 + 伞形整丛叶幕壳非逐秆线列〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 4433/丛四档双卡恒等 + BambooShapeProfile 契约转正定稿后首个纯消费者 D37.2 + Baseline 常驻生成器首产回填 multiplex 行〔位 7/8〕）——字典序插入 asset_bamboo_moso < asset_bamboo_multiplex < asset_bamboo_nigra（bamboo_mo < bamboo_mu < bamboo_n）
      'asset_bamboo_nigra', // T030.2 紫竹（**竹族第二成员——bamboo family 第二例·观秆色卡谱系首位承证**：独秆分节〔节间三段曲线 A5 + 节环 collar 强档 nodeRidgeScale 0.7——竿环≥箨环 Verified〕+ 密集小丛〔11 秆 posHash 散布 clumpRadius 0.8 + minY 恒 0——散生密集端第二例非丛生式〕+ 披针簇生卡 3 叶谱收紧〔vs moso 2–4——近缘差分④〕+ 双卡〔default 混龄三色秆线 ∥ mature 成熟紫黑 ageT 重映射——秆变叶不变零几何差分 F5〕+ LOD 四档〔High 6697–6841 / Mid 3828–3868 / Low 恒 1496 / Canopy 恒 396——独立 canopy 通道第二例：buildNigraCanopyGeometry 秆线管 + 整丛叶幕壳〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 4829/丛四档双卡恒等 + BambooShapeProfile 契约转正定稿第二真实消费者 D37.2〕——字典序插入 asset_bamboo_moso < asset_bamboo_nigra < asset_bicycle（bamboo_m < bamboo_n < bic）
      'asset_bamboo_propinqua', // T030.4 早园竹（**竹族第四成员——bamboo family 第四例·散生式第三例中位谱位承证 + 竹径/园区背景消费语境承证位**：中密散生丛〔11 秆 posHash 散布 clumpRadius 1.1 + minY 恒 0 ≈2.9 株/m²——散生谱系中密端，散布读向非抱团「密集 ≠ 丛生」辨析链第三例〕+ 独秆分节〔节间三段曲线 A5 + 节环两环近等高中位档 nodeRidgeScale 0.6 + 刚竹属二分枝枝盘族锚回归——multiplex 簕竹属 3 枝例外不适用〕+ 披针大叶簇卡〔每卡 2–3 叶 nigra 同谱收紧 + 单叶 7–16 × 1–2cm **族内最大叶**〕+ 双卡〔default 常态混龄三调相 ∥ powder 幼相白粉特化——幼相双特征〔白粉带状 + 基部暗紫〕族内唯一，秆变叶不变零几何差分 F5〕+ LOD 四档〔High 7305–7485 / Mid 3836–3876 / Low 恒 1496 / Canopy 恒 396 = 352 + 44——独立 canopy 通道第四例·逐秆秆线管主位 nigra 同构：buildPropinquaCanopyGeometry〕+ 8 槽体量 × 姿态 × 龄相三差异轴 + rng 4565/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第二例 D37.2 + 基线生成器回填第二例消费〔位 7——propinqua 行首产〕〕——字典序插入 asset_bamboo_nigra < asset_bamboo_propinqua < asset_bicycle（bamboo_n < bamboo_p < bic——p 字头后于 n 先于 bicycle b-i 的 bam 段内）
      'asset_bamboo_ventricosa', // T030.5 佛肚竹（**竹族第五成员——bamboo family 第五例·丛生式第二例 + 畸形节间秆几何差分主位 + 点缀特写/盆景消费语境承证位**：抱团小丛〔7 秆 posHash 散布 clumpRadius 0.35 ≈18.2 株/m² multiplex 抱团端同档——盆景丛林式 5/7/9 株口径工程定档〕+ 畸形节间〔**族内首例畸形节间语言**：瓶状膨大半径剖面 3a 派生〔契约 culmTaper 注释明文半径剖面归 3a——零新字段零 D31.2〕+ 两段式节间曲线〔下段膨大畸形 ↔ 上段正常细长续接〕+ 畸形段节间涌现 ≈2.3cm ⊂ 2–3cm 双源 Verified〕+ **单卡**〔族内首例单卡成员——第二卡不建：两态差几何级被 F5 结构性排除 + 龄相/品种级色层证据均不成立〕+ LOD 四档〔High 恒 6643 / Mid 恒 2996 / Low 恒 952 / Canopy 恒 296 = 224 + 72——独立 canopy 通道第五例·丛剪影合并第二例：buildVentricosaCanopyGeometry〕+ 8 槽体量 × 姿态 × 龄相差异轴 + rng 4459/丛四档恒等 + BambooShapeProfile 转正定稿后纯消费第三例 D37.2 + 基线生成器回填第三例消费 ventricosa 行〔位 9〕〕——字典序插入 asset_bamboo_propinqua < asset_bamboo_ventricosa < asset_bicycle（bamboo_v < bic——v 字头 bam 段内末位先于 bicycle b-i）
      'asset_bicycle', // T026.4 自行车（**契约定稿后首个纯消费新成员——family bicycle 首例〔vehicle 大类零扩；零契约层：不建契约不消费 VehicleShapeProfile〕**：700C 平把城市车〔Escape 官方几何带内〕2228 tri〔S-2 环面开管胎修复 1892→2228〕+ 六卡车架色〔size:1 闸门第八消费者 D50——车变轮不变〕+ 脚撑 10° 倾角自立〔minY=0〕+ bike_rack 尺寸兼容锁〔T025.2 联动〕）——字典序插入 asset_bamboo_moso < asset_bicycle < asset_bike_rack（bam < bi-c < bi-k）
      'asset_bike_rack',
      'asset_bollard',
      'asset_cctv_camera',
      'asset_deadwood', // T027.4 自然小物第四例——枯倒木（natural-prop family 第四消费者〔零扩〕·散布消费候选：躺卧残体轴 DB44 45° 域界 + 形态类四型 size:6〔长木/短段 L/D 参数域互不相交〕+ 第四种 minY 语义「长轴接触」〔沿全长 ≈0 + 微陷 5–15cm〕+ 双卡皮相〔default stump-bark 直复用 ∥ decayed deadwood-bark-decayed 新键——苔覆 u 域重力梯度带=覆位语境链第三数据点〕+ 断面 stump-face 共享恒色）——字典序插入 asset_cctv_camera < asset_deadwood < asset_ev_charger（c < d < e）
      'asset_entrance_gate', // T028.8 入口门架·门架式〔现代横楣门架〕（**建筑件域第八例——structure family 第八消费者〔零值域扩〕+ 契约草案第八消费点——组交集 + 字段级交集·纯交集零新组**〔Frame 字段级〔bays=1 单跨门洞 + columnSpacing 门洞开口模数 + **clearHeight 第八谱位** = 门架车行门洞净高〔消防 ≥4.0 强条——「其间通过」与廊架「其下」/景墙「其侧」三分立〕〕+ Column 全双〔门柱方柱 0.7²〕+ Beam 全三〔门楣横梁语义位移〕+ Signage 全三〔**hasSignage=true 真分支第二例**——警示组合 ↔ 大门名称标识位〕+ Enclosure 字段级 baseHeight〔接地构造层第五数据点〕+ Roofline 字段级〔eaveOverhang 收边出台第五数据点 + capHeight〕；Door 不消费记档〔「门」语义位 = 通行负空间非门扇构件〕；**组库维持二十一组 66 字段——连廊后第二例零新增**〔纯交集消费收敛证据 +1〕〕+ **入口锚点语义首证**〔域内首例入口标识构筑物：边界宣告 + 导向锚点 + 形象标识复合——通行谱位「其间通过」[P1][P2][P3]；域界分立照片实证（标识门架 ≠ 道闸 T025 ≠ 岗亭 ≠ 景墙）〕+ **门洞语言定档承载**〔门洞 = 通行功能负空间——几何开放非挖洞（射线探针锁），与 028.6 拱洞〔结构承重〕/028.7 漏窗〔装饰观眺〕三分立；牌匾位构件形制承证文字不建模〕+ 门架式主形制〔Spec §3 定档建议采纳；古典四式 + 无横楣组合式变体记档不建〕+ 尺寸定档〔净宽 8.0〔#9 车行主带 6–10 中位〕/净高 4.0〔#4 消防 + #5 施工钢门双锚同值闭合〕/柱中线距 8.7 跨组闭合/楣段 1.0〔80% 落 #17 带上沿〕/总高 5.0〔加强档 4–8 中下段〕+ 高度链 4.0+0.94+0.06=5.0、X 9.76/Z 0.80〕+ 84 tri 三组分层 ≤1500 线〔涂装 36 + 深色结构 36 + 牌位 12 = 3 groups〕+ 双卡〔default 银白 #c9cdd1 + dark-grey 深灰 #3f4347——#21 域 Verified 色值 Inferred D44 #7；**柱楣变硷边不变**（D44 #1 第八例）+ 跨卡几何恒等〕+ 谱系零新键〔paint-matte-fade 直复用〔第四消费者〕+ grain-fine 直复用保持〔第七资产〕+ 牌位 plain 不注入〔028.3 牌面白同则〕；facilityMaterials 维持 25〕+ scaleJitter 0 + rotationJitter 180 + 缺省单档 + minY=0 柱础底面贴地；Spec @1.0 终审 PASS 附 3 修正项）——字典序插入 asset_deadwood < asset_entrance_gate < asset_ev_charger（d < e-n < e-v）
      'asset_ev_charger',
      'asset_field_rock', // T027.3 自然小物第三例——野石/砾石（natural-prop family 第三消费者〔零扩〕·散布消费主力：粒径两段离散 size:6〔漂石端 0.3–1.2 + 卵石端 0.02–0.2 独立锚定——砾石端 ≤6cm 归表面配方线〕× 磨圆四级谱参数域钳制 + 埋深自然嵌土比值带 1/6–1/3 + 单值材质零分组〔散布主力 1 draw call〕+ 三卡〔干石谱位分基面 rock-grain ∥ pebble-smooth + moss 野外语境 pebble-moss〕）——字典序插入 asset_ev_charger < asset_field_rock < asset_garden_rock（e < f < g）
      'asset_garden_bridge', // T028.6 景观桥·单孔圆弧石拱桥（**建筑件域第六例——structure family 第六消费者〔零值域扩〕+ 契约草案第六消费点——组交集 + 新三组**〔Column 全双〔**望柱语义位移**：结构承重柱 → 栏杆立柱——截面定档源位移 木规格谱 95²–150² ↔ 石栏杆厂家规格 15×15cm 直陈，跨定档源复用同一截面位首例〕+ **Arch/Bridge/Parapet 新三组 10 字段**〔**拱曲线结构语言首证承载组**——拱轴受压承重结构轴线与 028.4 PyramidRoof 覆盖轮廓曲线分立〕；不消费十五组——**clearHeight 第六谱位**：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行↔桥跨下净空〔span/rise 拱矢联动派生不占位——「人从其上通过」通行位移使头顶结构组全部失位〕；组库十六组 50 → 十九组 60 字段——零扩三连例后新组承载第四例〔跨空结构语义域外拓〕〕+ **园桥语义首证**〔域内首例跨空通行构筑物：「其下通过」→「其上通过」+ 桥台接地〔±4.75 端段贴地〕+ 跨段悬空〔拱洞——域首例非全底贴地就位〕+ 桥下净空 2.2 拱腹净矢高〔人行小桥不通船档〕〕+ **拱曲线结构语言首证**〔等截面圆弧拱圈 16 段楔形块石环 + 矢跨比 1/3.64 ∈ 传统陡拱 1/2–1/4 主消费带；平桥直梁/曲桥 = 变体读向记档不建〕+ 实腹式拱上建筑〔侧墙 + 拱腹填料合并桥身〕+ 台阶化桥面〔0.12/0.34 ×10 级强条双满足 + 桥面坡 ≈35.3% > 18% 梯道线 + 桥头台阶阻车〕+ 望柱栏板石栏杆〔五件套四件建模——望柱/栏板/寻杖/地袱，抱鼓近距位不建模 028.1 螺栓 O-1 同构〕+ 尺寸定档〔净跨 8.0〔单孔 7–16m 簇偏低中位〕/矢高 2.2/拱圈厚 0.40/桥宽 2.4〔净通行带 1.96 ≥ 梯道净宽 1.5〕/台顶 1.55 抬高设栏/栏高 1.08 ≥1.05 临空强条/望柱 0.15² + 栏板厚 0.08 厂家直陈〕+ 总高 3.87 高度链〔1.55+10×0.12=拱顶桥面 2.75+望柱 1.06+帽 0.06——柱高于寻杖传统形制〕+ 1376 tri 两段合并 2 groups ≤1500 线〔桥身石面 464 + 石栏杆 912〕+ 双卡〔default 青灰 #8d908b/marble-white 汉白玉 #dcd6c8——双卡域 Verified 色值 Inferred 工程定档 D44 #7；**全石资产两组同变**（D44 #1 建筑件第六例退化态——整桥换石材无跨卡恒定材质组）+ 跨卡几何恒等（D44 #3）〕+ 谱系一新增一直复用〔**stone-course 新键**——三级否决分基面帧域检验链第六案例，facilityMaterials 24→25 + grain-fine 石栏杆直复用〔做法域中性键第五消费者〕〕+ scaleJitter 0 显式〔跨径/矢跨比/台阶模数/栏高身份承重〕+ 缺省单档〔栏杆阵列/拱圈环合并档降档策略记模块头〕+ minY=0 桥台贴地 + 拱圈端段内缘贴地跨段悬空）——字典序插入 asset_field_rock < asset_garden_bridge < asset_garden_pavilion（ga-b < ga-p）
      'asset_garden_pavilion', // T028.4 亭·四角攒尖（**建筑件域第四例——structure family 第四消费者〔零值域扩〕+ 契约草案第四消费点**〔组交集 + 字段级部分消费：Frame 全四〔clearHeight 语义回归通行位——四例谱位链第四数据点〕+ Column 全双〔柱径 = 柱高 ×1/10 首例比例锚定档〕+ Beam 全三〔额枋环箍语义位移〕+ Bench 全三〔廊架同组第二消费者〕+ Roofline 字段级 eaveOverhang + **PyramidRoof/Finial 两新组**〔**屋顶曲面语言首例承载组**〕；不消费九组——**Louver 不消费 = 实体攒尖屋面 ↔ 通透格栅顶域界定差分判据①结构承证**〕+ **屋顶语言首证**〔域内首例曲面屋顶：凹曲攒尖屋面〔檐坡 27.0° + 檐缓顶陡五段弦坡严格递增〕+ 翼角起翘「冲三翘四」C¹ 连续凹弧 + 四垂脊汇于宝顶〕+ **人可入驻游憩**〔亭下净高 2.40——开敞柱列四面临空 vs 岗亭封闭值守〕+ 单檐四柱方亭〔面阔 3.0 + 比例三锚 + 总高 4.60 无台基〕+ 1436 tri 三段合并 3 groups + 单卡〔default 青灰 #667079——**瓦变木不变** D44 #1 建筑件第四例；单卡首例〕+ 谱系一新增两复用〔**tile-course 新键**——facilityMaterials 23→24/timber-planed〔028.1 承接〕/grain-fine 宝顶〔与配电柜共享 program〕〕）——字典序插入 asset_field_rock < asset_garden_pavilion < asset_garden_rock（ga-p < ga-r）
      'asset_garden_rock', // T027.1 自然小物首例——景观石（nature 大类首个真实消费者 + natural-prop family 首例值：size:6 多槽形态谱〔simple-asset 域首个非 DEV 多槽〕+ 埋深语义首例 + 三卡石色 + rock-grain/rock-moss 石材质语言首证）——字典序插入 asset_ev_charger < asset_garden_rock < asset_herb_coreopsis（e < g < h）
      'asset_garden_wall', // T028.7 景墙·文化景墙〔漏窗〕（**建筑件域第七例——structure family 第七消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第七消费点——组交集 + 字段级交集 + 新两组**〔Enclosure/Roofline/Louver 三组字段级〔panelThickness 围护本体语义位移——围护谱位链第四数据点 + eaveOverhang 檐口出挑第四数据点 + 直棂三字段条板阵列语言三谱位链闭合：格栅漏光↔百叶散热↔直棂透景〕+ **Wall/LatticeWindow 新两组 6 字段**〔**竖向界面语义域外拓 + 装饰性负空间镂空语言首证承载组**——与 Arch 结构功能负空间分立判据〕；Frame 不消费 + clearHeight 第七谱位〔纯界面无人机净空——与配电柜检修面谱位分立〕；组库十九组 60 → 二十一组 66〔新组承载第五例——竖向界面域外拓〕〕+ **竖向界面语义首证**〔域内首例独立竖向界面构筑物：非通行非入驻非值守纯围合分隔界面——通行语义链「其下〔廊架/连廊〕↔ 其上〔桥〕↔ 其侧〔墙〕」第三位；园内分隔/障景/框景消费语境；挡土一侧填土语境地形线未立项记档不建模〕+ **镂空语言首证**〔漏窗 = Extrude holes 贯通几何挖洞非贴图（透景射线探针锁）+ 虚实比 8.2% 空漏实主空次单窗对景档〕+ 三段做法〔勒脚 0.30 + 带洞墙身 + 出挑压顶 0.15——#8 座/身/顶 Verified + P2 双问横带直证〕+ 方形漏窗〔0.80 见方 #10 + 下框 1.30 人眼视平位 #11 + 外框凸出 0.06 + 直棂 5 条 0.05²@0.16（0.80/5 精确闭合）#14/#15〕+ 墙高 2.40 #1 主带上段障景全遮/墙厚 0.24「24 砌筑法」#6/墙长 4.0 #7 单片带中位偏上 + 高度链 0.30+1.95+0.15=2.40、X 4.12/Z 0.36 + 164 tri 两段合并 2 groups ≤1500 线〔墙面 140 + 横带 24〕+ 双卡〔default 白粉墙 #e8e6de + sesame-grey 芝麻灰 #8d908b——#29/#30 域 Verified 色值 Inferred D44 #7；墙变带不变（D44 #1 第七例——028.6 全石退化态后回归恒定横带结构色态）+ 跨卡几何恒等〕+ 谱系零新键 grain-fine ×2 直复用〔第六消费者；stone-course/砖缝新键/rock-grain/plain 四否决；facilityMaterials 维持 25〕+ scaleJitter 0 + 缺省单档 + minY=0 基座底贴地；Spec @1.0 终审 PASS 零修正项——34 锚）——字典序插入 asset_garden_rock < asset_garden_wall < asset_guard_booth（ga-r < ga-w < gu）
      'asset_guard_booth', // T028.2 岗亭（**建筑件域第二例——structure family 第二消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第二消费点**〔按组交集消费：Frame/Column + 围护四组新增（Enclosure/Glazing/Door/Roofline）——廊架特有四组不消费，转正/文件名归并归收口〕+ **有人值守语义首证**〔门 0.85×2.0 可入 + 净高 2.30 ≥2.1 站姿下限——窗带-视域对位，玻璃半透低配「空亭暗腔」不作室内建模〕+ 平面 2.0×1.5 双人值守档 + 372 tri 五段合并 5 groups + 双卡〔default 门卫银白/police 警务蓝白——板变框玻不变 D44 #1 建筑件第二例〕）——字典序插入 asset_garden_rock < asset_guard_booth < asset_herb_coreopsis（ga < gu < he）
      'asset_herb_coreopsis', // T015.8 金鸡菊（**草本族第八成员——herb family 第八例·轻轨常轨第六例（D46）**·taxonomy herb 7→8：菊科 Asteraceae 项目新科第八位〔金鸡菊属首例〕+ **头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵 48 深色层 + 总苞环背衬 + 蕾-开 posHash 门 0.25〕+ **细葶多头高出株型**〔fan 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2×〕+ 披针-匙形长柄叶 SDF 第八位〔aspect 6-10 族内叶形谱唯一空档填补〕+ **黄花色轴 herb 首例第八位**〔crownBlossom 金黄花冠键 herb 首例登账〕+ M3 机位档第六消费成员〔双卡 default 盛花 ∥ foliage 纯叶——标准型管随葶系统关连续第二例 presetSplitsGeometry；落叶宿根非全年有效〕）——字典序插入 asset_ev_charger < asset_herb_coreopsis < asset_herb_hemerocallis（c-o < h-e——herb 段内首位）
      'asset_herb_cosmos', // T015.9 波斯菊（**草本族第九成员——herb family 第九例·轻轨常轨第七例（D46）**·taxonomy herb 8→9：**菊科同科第二成员**〔coreopsis 后——秋英属〕+ **头状双域卡第二消费者** + **茎生体第二成员〔scapeClosesAtAlt false 例外行第二例——双层管语义〕** + 二回羽裂叶族内裂叶首例 + 粉白 population 色轴第九位 + M8 机位档〔双卡 default 盛花粉白花层 ∥ foliage 纯茎叶——例外行第二例 presetSplitsGeometry；一年生营养体相非全年有效〕）——字典序插入 asset_herb_coreopsis < asset_herb_cosmos < asset_herb_hemerocallis（c-o-r < c-o-s——herb 段内第二位）
      'asset_herb_hemerocallis', // T015.2 萱草（**草本族第二成员——herb family 第二例**·taxonomy herb 1→2：族内观花子域首例〔萱草族喇叭状朵级花卡 + 花葶高出叶丛上位着花 + 单生花序日开日谢株级统计态〕+ 阿福花科草本首例〔族内新科〕+ 带状弧曲叶 arch 语言 + 橙黄花色轴新语言位〔default 盛花 ∥ foliage 纯叶 presetSplitsGeometry——卡序反转惯例消费第二例〕）
      'asset_herb_hosta', // T015.4 玉簪（**草本族第四成员——herb family 第四例·轻轨常轨第二例（D46）**：宽卵心形叶形谱第四端〔柄叶二段 + spiral 叶序 + 少叶大丛 16 卡〕+ 高出型葶高域第二数据点 + 茎生叶回归 + 纯总状第二例 + **白花夜开盛花 herb 首例**〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例〕〔default 夜开盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第四例〕）
      'asset_herb_hylotelephium', // T015.6 八宝（**草本族第六成员——herb family 第六例·轻轨常轨第四例（D46）**：茎生体构型族内首例〔fan 缺位 + 葶广义化承体 + 对生十字茎生叶 12/茎大值首例〕+ 长圆肉质叶 SDF 谱位第五位 + 蓝绿蜡被第六绿 + **冷粉花色轴族内首例第六位**〔crownBlossom 冷粉花键 herb 第五例〕+ 平顶聚伞密簇着生谱第六型〔1 序/茎 × 40 花点统计卡——花型第十五式〕+ 景天科首例〔项目内新科〕+ 花序层关闭型双卡例外行〔茎管保留管面恒 200——presetSplitsGeometry；落叶宿根 foliage 非全年有效〕）
      'asset_herb_iris', // T015.1 鸢尾（**地被/草本族首成员——herb family 首例**：草本株型首证〔叶扇丛+花葶〕+ 花卡跨域承接首证〔垂瓣/旗瓣双层 10cm 朵级花卡〕+ M3 草本机位档首定义 + default 盛花 ∥ foliage 纯叶双卡——卡序反转惯例消费）
      'asset_herb_miscanthus', // T015.7 芒草（**草本族第七成员——herb family 第七例·轻轨常轨第五例（D46）**：禾本科项目新科第七位 + 穗轴形态语言族内首例〔序级真比例穗面卡——花型第十六式「圆锥穗系羽穗卡」+ 穗双色 posHash 门〕+ 禾草双层株型族内首次显式〔fan 密丛 96 卡 + 秆穗高出层〕+ 体量族内最大端新高〔1.2-1.8m〕+ 银白穗色轴族内首例 + M8 机位档谱系第二点〔双卡 default 盛穗 ∥ foliage 纯叶——标准型管随葶系统关 presetSplitsGeometry；落叶宿根非全年有效〕）
      'asset_herb_ophiopogon', // T015.3 麦冬（**草本族第三成员——herb family 第三例·轻轨首例消费者 D46**：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域/裸葶/纯总状三谱位 + 体量最小端〕+ 观果资产花不建模 + herb 族果卡线首例〔钴蓝果点统计卡〕+ 真钴蓝冠色行首键〔default 盛果 ∥ foliage 纯叶双卡——葶系统全链路由关闭型第三例〕）
      'asset_herb_zephyranthes', // T015.5 葱兰（**草本族第五成员——herb family 第五例·轻轨常轨第三例（D46）**：细线叶 terete 截面第二数据点 + 单葶单花着生谱族内新端〔solitary 1 花/葶〕+ **白花第二例**〔014.10R 白短波吸收修第二强制消费 + crownBlossom 白花键第三例 + 花型谱系第十四式离生六瓣星状碟形〕+ 石蒜科首例〔双卡 default 盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第五例；半常绿全年有效〕）
      'asset_leisure_table',
      'asset_manhole',
      'asset_parasol',
      'asset_pedestrian_barrier',
      'asset_people_standing', // T026.2 行人/工作人员（**人物域首成员——people family 首例·character 大类程序化首消费者**：便装行人·站立静止帧〔男 P50 1.678m 身高锚〕+ 便装六卡〔default 深藏青 + 黑/白/中灰/卡其米/低饱和蓝——中性主导证据〕+ 面部留白〔写实低模风格档真值——人像边界：不做个体人像/人脸识别语义〕）
      'asset_people_walking', // T026.2 便装行人·行走瞬间静止帧（女 P50 1.570m 锚——女/男身高比 0.93 入口间覆盖 + 走姿静止帧可信度判据全项测试锁〔支撑腿近伸直/摆动腿膝屈 30-60°/对侧臂腿协调/步长 0.4421H ∈ 0.30-0.45H〕）
      'asset_people_worker', // T026.2 工作人员·站立（男 P50 1.678m 锚 + 制服四卡：default 荧光黄绿〔GB 20653 高可视语义〕+ 环卫橘红/保安深蓝/保洁灰 + 反光条银灰高光）——字典序插入 asset_pedestrian_barrier < asset_people_standing/walking/worker < asset_planter（pe-d < pe-o < pl——p 段内 character 段首现）
      'asset_pergola', // T028.1 廊架（**建筑件域首例——architecture 大类首消费者 + structure family 首例**：构件组合结构语言首证〔ArchitectureShapeProfile 契约草案 23 字段——柱/梁/±檩/格栅参数位 + 四域关系约束〕+ 与 T025 域界三线定档〔人可通行体量 + 多构件组合 + 契约层〕+ 木色卡双卡〔木变栓不变〕）——字典序插入 asset_people_worker < asset_pergola < asset_planter（peo < per < pla）
      'asset_pergola_corridor', // T028.5 花架连廊·多开间连续长廊（**建筑件域第五例——structure family 第五消费者〔零值域扩〕+ 契约草案第五消费点——合并形整体消费首证**〔首例廊架后第二个全形消费者：七组 22 字段全消费 + **檩层条件位首例真分支**〔hasPurlinLayer=true——三条件位补齐真实消费点〕；零新增组/字段——连廊特有读向全由既有组语义位移承载，组库维持十六组 50 字段〔第三/四/五消费者连续三例零新增〕〕+ **廊架构件语言直线复用**〔柱 150×150/主梁 70×195/格栅 50×100 截面谱同带同源；梁位谱位差 = 廊架通长主梁 ↔ 连廊每柱线横梁 + 纵梁三道贯通；形制分界 4 开间 10 柱总长 16.15 vs 廊架双开间 6 柱 6.50 像素级可读〕+ **长向连续通行**〔净高 3.2 大尺度长廊档 3.0–3.5 中位——五例谱位链第五数据点 + 净通行带 1.45 ∈ 廊道净宽 1.2–1.5〕+ 1444 tri 两段合并 2 groups ≤1500 线〔木面 804 + 金属 640〕+ 双卡 028.1 沿承〔default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——**木变栓不变** D44 #1 建筑件第五例〕+ 谱系零新键双直复用〔timber-planed 廊架键 + metal-brush-pole 同值直复用——facilityMaterials 维持 24〕）——字典序插入 asset_pergola < asset_pergola_corridor < asset_planter（pergola 为 pergola_corridor 前缀短串在先；pe < pl）
      'asset_planter',
      'asset_power_cabinet', // T028.3 配电柜·户外景观型（**建筑件域第三例——structure family 第三消费者〔零值域扩〕+ 契约草案第三消费点**〔**组交集 + 字段级部分消费首证**：Body 三轴 + Enclosure/Door/Roofline/Louver 字段级 + LouverBand/Signage 两新组；**clearHeight 不消费 = 无通行/无入驻净空谱位分化**——廊架通行 ↔ 岗亭值守 ↔ 检修操作面〕+ **金属语言主调首证**〔域内首例全金属基调面〕+ **设备大件域界对照成员**〔与 T025 批 C 设备小件同场对照〕+ 户外落地独立柜总高 1.96〔基座 0.25 GB 50054 强条 + 柜体 1.65 + 檐板 0.06〕+ 216 tri 六层合并 6 groups + 双卡〔default 电气灰 #c5c7c4/teal-green 青绿 #2dbea5——**板变色带/框架/警示件不变** D44 #1〕+ 谱系直复用三键零新键〔paint-matte-fade/grain-fine ×2 槽/metal-brush-pole〕）——字典序插入 asset_planter < asset_power_cabinet < asset_road_barrier（pl < po < r）
      'asset_road_barrier',
      'asset_rockery', // T027.6 假山叠石（自然小物第六例——组景构筑轴·natural-prop family 第六消费者：多石复合结构首例〔真几何分块叠压错缝〕+ 第六种 minY「整体拉底」+ 双新键 rockery-grain/rockery-moss〔苔覆位第五数据点石缝富集带〕）——字典序插入 asset_road_barrier < asset_rockery < asset_sedan（roa < roc < sed）
      'asset_sedan', // T026.1 轿车（**车辆域首成员——automobile family 首例**·vehicle 大类程序化首消费者：中型三厢 B 级带 + 车身契约草案 VehicleShapeProfile 27 字段〔D37 六步第 3 步〕+ 六卡车身色〔「有卡无形态族」shapeFamily size:1 单槽闸门第三消费者——D50 零扩展裁定〕+ scaleJitter 0 比例身份承重）——字典序插入 asset_road_barrier < asset_sedan < asset_seedstack（r-o < s-e-d < s-e-e——设施段与 DEV 段之间 vehicle 段首现）
      'asset_seedstack',
      'asset_shrub_camellia', // T014.8 山茶（灌木族第八成员——shrub 第八例：族内观花子域第四例〔卡序惯例纯消费第二例〕+ 山茶科首例〔第八科〕+ 冬春花轴首例 + 常绿朵级大花首例·族内最大花档〔贴枝近无梗挂点第三式 + 单瓣 6 瓣〕+ default 盛花 ∥ foliage 双卡）
      'asset_shrub_cercis', // T014.9 紫荆（灌木族第九成员——shrub 第九例：族内观花子域第五例〔卡序惯例纯消费第三例〕+ 豆科首例〔第九科〕+ 早春花轴首例 + 干生花挂点首例〔挂点第五式〕+ 先花后叶减载型双卡 + 心形全缘叶 + 族内最小花档束级统计卡）
      'asset_shrub_euonymus', // T014.1 冬青卫矛（灌木族首成员——shrub family 首例：多干丛生 + 近地面密生 + 修剪双形 + aurea/albo 材质级变体）
      'asset_shrub_gardenia', // T014.10 栀子（灌木族第十成员——shrub 第十例：族内观花子域第六例〔卡序惯例第六例〕+ 茜草科首例〔第十科〕+ 观花白花首例 + 初夏花轴首例〔第六式〕+ 白→乳黄转色首例 + 枝顶单生挂点首例〔挂点第六式〕+ 高脚碟 6 裂花型新语言 + default 盛花 ∥ foliage 双卡——置换守恒型）
      'asset_shrub_hibiscus', // T014.5 木槿（灌木族第五成员——shrub 第五例：族内观花子域首例 + 落叶灌木首例 + 夏花轴首例 + 菱形裂叶 + default 盛花 ∥ foliage 双卡）
      'asset_shrub_nandina', // T014.4 南天竹（灌木族第四成员——shrub 第四例：cane 型疏朗丛 + 复叶整叶卡 + 果卡线开线首例 + autumn 观叶双卡）
      'asset_shrub_nerium', // T014.12 夹竹桃（灌木族第十二成员——shrub 第十二例：族内观花子域第八例〔朵级真比例花卡第六例 3–3.8cm 近 1:1 + 漏斗长筒 + 副花冠弱表达位〕+ 夹竹桃科灌木首例〔族内第十二科〕+ 单种属 + 窄披针叶首例〔族内最窄〕+ 轮生叶序首例〔叶序三态集齐〕+ 连续花轴第二例 + 常绿观花第二例 + 果不建模第十三例）
      'asset_shrub_pittosporum', // T014.2 海桐（灌木族第二成员——shrub 第二例：灌木族首例观花常绿灌木 + variegata 银边材质级变体）
      'asset_shrub_rhododendron', // T014.7 杜鹃（灌木族第七成员——shrub 第七例：族内观花子域第三例〔惯例纯消费验证〕+ 杜鹃花科首例 + 春花轴首例 + 合瓣漏斗花卡 + 花海承载〔crownBlossom 远读〕+ default 盛花 ∥ foliage 双卡）
      'asset_shrub_rosa', // T014.6 月季（灌木族第六成员——shrub 第六例：族内观花子域第二例 + 蔷薇科灌木首例 + 连续花期「月月红」+ 复叶第二例 + default 盛花 ∥ foliage 双卡——卡序反转第二例）
      'asset_shrub_syringa', // T014.11 紫丁香（灌木族第十一成员——shrub 第十一例：族内观花子域第七例〔圆锥序卡第三消费者 + cos4θ 4 裂首例 + 蕾顶富集序内 tl 色变链〕+ 木犀科灌木首例〔族内第十一科〕+ 紫花色谱位〔首蓝紫主导〕+ 侧芽大序挂点第七式 + 对列卡第四例 + 契约纯消费第九例）
      'asset_shrub_viburnum', // T014.3 珊瑚树（灌木族第三成员——shrub 第三例：荚蒾属首例 + 大体量宽幅首例 + blossom 花季混布双卡 + 果不建模）
      'asset_shuttle', // T026.3 园区电动接驳车（**车辆批二·automobile 第二例**：单厢构型——机舱段退化 10% + 整圈透明侧窗带〔窗带内米色座椅色块〕+ 高/轮径 ≈4.0 高顶锚 + 窄体 1.49 独立特征位 + 三卡〔白主 + 青绿/明黄〕1918 tri + vehicleFamilyHarness 第二消费者〔D49 #2〕）
      'asset_speedbump',
      'asset_stepping_stone', // T027.5 自然小物第五例——汀步石（natural-prop family 第五消费者〔零扩〕·散布消费最强候选：园路铺装功能轴——人机工程锚全 Verified〔中心距 45–70 常用 55–65/净缝 10–30/进深 30–50/厚 5–8/厚径 1:5–1:8〕+ 形态谱双形制 size:6〔自然劈裂块石 ∥ 规则方板/圆墩——毛边↔切边护栏钳制〕+ 第五种 minY 语义「功能踏面」〔maxY=出露高 水 6–10/土 2–6 + minY=−(厚−出露)——MIN_Y_RATIO_OVERRIDES 0.55 首例〕+ 027.1「共骨架」预判复核否决〔真共享层=rock-grain 材质语言已在 facilityMaterials〕+ 双新键 stepping-grain/stepping-moss〔苔覆位第四数据点踩踏排除带〕）——字典序插入 asset_speedbump < asset_stepping_stone < asset_suv（s-p-e < s-t-e < s-u）
      'asset_suv', // T026.3 中型 SUV（**车辆批二·automobile 第三例**：中型 SUV 带内取值 + 高/轮径 2.30 谱位上移段〔vs 轿车 2.16–2.34〕+ 两厢尾门三段比 21:62:17 + 下体黑色塑料包边身份辅锚 + 车顶行李架双轨 + 六卡〔白主 + 黑/灰/银/红/蓝〕2648 tri + vehicleFamilyHarness 第三消费者〔D49 #2〕）——字典序插入 asset_speedbump < asset_suv < asset_trafficcone（s-p < s-u < t——vehicle 段内 sedan/suv 第二位）
      'asset_trafficcone',
      'asset_tree_3a',
      'asset_tree_bischofia',
      'asset_tree_bungeana',
      'asset_tree_camphor',
      'asset_tree_cedrus',
      'asset_tree_celtis',
      'asset_tree_cerasifera',
      'asset_tree_fraxinus',
      'asset_tree_ginkgo',
      'asset_tree_juniperus',
      'asset_tree_kaizuka',
      'asset_tree_koelreuteria',
      'asset_tree_lagerstroemia',
      'asset_tree_ligustrum',
      'asset_tree_metasequoia',
      'asset_tree_micromalus',
      'asset_tree_mume',
      'asset_tree_osmanthus',
      'asset_tree_persica',
      'asset_tree_platanus',
      'asset_tree_salix',
      'asset_tree_sophora',
      'asset_tree_spectabilis',
      'asset_tree_stump', // T027.2 自然小物第二例——树桩（natural-prop 第二消费者：size:6 多槽 + 径裂真几何 + 皮引用 camphor + 双卡皮相 + 三新配方木质语言）——字典序插入 asset_tree_spectabilis < asset_tree_stump < asset_tree_triadica（s-p < s-t < t-r）
      'asset_tree_triadica',
      'asset_tree_yedoensis',
      'asset_tree_zelkova',
      'asset_truck', // T026.3 厢式轻卡（**车辆批二·automobile 第四例**：两段剪影——低驾驶室 loft + 高厢体矩形大面件肩线台阶 + 奥铃公告级锚直用互恰自洽〔长 5995/宽 2150/高 2900/轴距 3360〕+ 厢长/车长 69.5% 公告锚 + 后轴双胎加宽单轮表现 + 厢体恒白不入卡 + 三卡〔白主 + 蓝/绿驾驶室〕1702 tri + vehicleFamilyHarness 第四消费者〔D49 #2〕）——字典序插入 asset_tree_zelkova < asset_truck < asset_wheelstop（t-r-e < t-r-u < w）
      'asset_wheelstop',
      'asset_hydrant',
      'asset_parkbench',
      'asset_signpost',
      'asset_streetlamp',
      'asset_trashbin',
    ]);
    expect(facade.registries.presets.list().length).toBeGreaterThanOrEqual(22);
    expect(facade.registries.tools.list().map((t) => t.id).sort()).toEqual([
      'draw-circle',
      'draw-ellipse',
      'draw-freehand',
      'draw-line',
      'draw-point',
      'draw-polygon',
      'draw-rectangle',
      'measure.angle',
      'measure.area',
      'measure.distance',
      'measure.height',
      'placement',
      'road-split',
      'select',
      'transform',
      'vertex-edit',
    ]);
  });

  it('全链路：绘制区域 → 赋类型（自动归层+默认预设）→ 改参数 → 撤销重做 → 放置 3 棵树 → ESC 退出 → 数值变换 → 保存重开一致', () => {
    // ── [2] 绘制多边形：三点击 + 双击闭合 → 未分类 RegionObject + 自动选中 + 回选择 ──
    const ground = new Map<string, Vec3>([
      ['10,10', { x: 0, y: 0, z: 0 }],
      ['20,20', { x: 4, y: 0, z: 0 }],
      ['30,30', { x: 4, y: 0, z: 4 }],
    ]);
    for (const [key, p] of ground) viewport.setGround(Number(key.split(',')[0]), Number(key.split(',')[1]), p);
    facade.tools.activate('draw-polygon', { shape: 'polygon' });
    const draw = facade.tools.getActiveTool()!;
    draw.onPointerDown(left(10, 10));
    draw.onPointerDown(left(20, 20));
    draw.onDoubleClick?.(left(30, 30));

    const regions = facade.scene.getObjects((o) => o.type === 'region') as RegionObject[];
    expect(regions).toHaveLength(1);
    const region = regions[0]!;
    expect(region.id).toMatch(/^region_/);
    expect(region.semantic.type).toBe('unclassified'); // 三步流 ②：初始态未分类
    expect(region.style.presetId).toBe('default_solid');
    expect(region.shape.type).toBe('polygon');
    expect(region.shape.points).toHaveLength(3);
    // T6.7 裁定：绘制完成自动归入「未分类」语义默认层（DrawToolBase 按语义 defaultLayerName
    // 归层，与 11 层默认场景一致）——非 null；赋类型撤销后回退到该层
    const unclassifiedLayer = facade.scene.getLayers().find((l) => l.name === '未分类')!;
    expect(unclassifiedLayer).toBeDefined();
    expect(region.layerId).toBe(unclassifiedLayer.id);
    expect(facade.selection.getSelectedIds()).toEqual([region.id]);
    expect(facade.tools.getActiveTool()!.id).toBe('select');
    expect(facade.history.canUndo()).toBe(true); // 绘制创建可撤销

    // ── [3] 赋类型 building：ChangeSemanticCommand 自动迁入「建筑」图层 + 默认预设 + 默认参数 ──
    expect(
      facade.history.execute(new ChangeSemanticCommand(region.id, { type: 'building', properties: { height: 10 } })),
    ).toBe(true);
    const building = facade.scene.getObject(region.id) as RegionObject;
    const buildingLayer = facade.scene.getLayers().find((l) => l.name === '建筑')!;
    expect(buildingLayer).toBeDefined();
    expect(building.layerId).toBe(buildingLayer.id); // 语义默认图层（一条历史内完成）
    expect(building.semantic.type).toBe('building');
    expect(building.semantic.properties).toEqual({ height: 10 });
    expect(building.style).toEqual({ presetId: 'building.default', overrides: {} });
    expect(buildingLayer.objectIds).toContain(building.id);

    // ── [4] 修改业务参数：ChangeSemanticCommand ② 路径（类型不变仅 properties）──
    expect(
      facade.history.execute(new ChangeSemanticCommand(region.id, { type: 'building', properties: { height: 60 } })),
    ).toBe(true);
    expect((facade.scene.getObject(region.id) as RegionObject).semantic.properties.height).toBe(60);

    // ChangePropertyCommand（属性面板通用键路径）写 SceneObject.properties 通用属性袋
    // （region 业务参数在 semantic.properties，面板语义参数走 ChangeSemanticCommand ②）
    expect(facade.history.execute(new ChangePropertyCommand(region.id, { height: 66 }))).toBe(true);
    expect((facade.scene.getObject(region.id) as RegionObject).properties.height).toBe(66);

    // ── [5] 撤销 / 重做（Ctrl+Z / Ctrl+Shift+Z 经 app/input 路由到同一 API）──
    expect(facade.history.undo()).toBe(true); // 撤销 ChangeProperty
    expect((facade.scene.getObject(region.id) as RegionObject).semantic.properties.height).toBe(60);
    expect(facade.history.undo()).toBe(true); // 撤销 height 60
    expect((facade.scene.getObject(region.id) as RegionObject).semantic.properties.height).toBe(10);
    expect(facade.history.undo()).toBe(true); // 撤销赋类型：语义/图层/预设整体回退
    const reverted = facade.scene.getObject(region.id) as RegionObject;
    expect(reverted.semantic.type).toBe('unclassified');
    expect(reverted.layerId).toBe(unclassifiedLayer.id); // 回退到绘制创建时的「未分类」层（T6.7 裁定）
    expect(reverted.style.presetId).toBe('default_solid');
    expect(facade.history.redo()).toBe(true); // 重做赋类型
    expect((facade.scene.getObject(region.id) as RegionObject).semantic.type).toBe('building');

    // ── [6] 模型放置：AssetRegistry 取树 → PlacementTool 连续放 3 棵 → ESC 退出 ──
    const tree = facade.registries.assets.findByCategory('plant')[0];
    expect(tree).toBeDefined();
    expect(tree.asset.id).toBe('asset_tree');

    // 资产面板点击 → app 层按类型默认表决定归属（model → 「模型」层）→ 激活放置工具
    facade.tools.activate('placement', { assetId: tree.asset.id, layerId: defaultLayerIdFor(facade.scene, 'model') });
    expect(facade.tools.getActiveTool()?.id).toBe('placement');
    const tool = facade.tools.getActiveTool()!;

    const spots: Vec3[] = [
      { x: 10, y: 0, z: 40 },
      { x: 20, y: 0, z: 40 },
      { x: 30, y: 0, z: 40 },
    ];
    spots.forEach((p, i) => viewport.setGround(100 + i, 200, p));

    const objectCountBefore = facade.scene.getObjects().length;
    spots.forEach((_, i) => {
      tool.onPointerMove(left(100 + i, 200));
      expect(preview.visible).toBe(true); // Ghost 只经 PreviewPort，不进场景
      expect(facade.scene.getObjects().length).toBe(objectCountBefore + i);
      tool.onPointerDown(left(100 + i, 200));
      tool.onPointerUp(left(100 + i, 200));
    });
    expect(preview.shownAssetIds.every((id) => id === tree.asset.id)).toBe(true);

    const trees = facade.scene.getObjects((o) => o.type === 'model') as ModelObject[];
    expect(trees).toHaveLength(3);
    trees.forEach((t, i) => {
      expect(t.id).toMatch(/^model_/);
      expect(t.asset.assetId).toBe(tree.asset.id);
      // 落点 = 地面 XZ + 贴地抬升 y（T9.2：消平面模型与地面共面 z-fighting）
      expect(t.transform.position).toEqual({
        x: spots[i].x,
        y: MODEL_BASE_HEIGHT,
        z: spots[i].z,
      });
      expect(t.transform.scale).toEqual(tree.asset.defaultScale);
    });
    // 放置对象归入「模型」层（app 归层规则：type→默认图层表，经 PlacementParams.layerId 随命令落地）
    const modelsLayer = facade.scene.getLayers().find((l) => l.name === '模型')!;
    for (const t of trees) expect(t.layerId).toBe(modelsLayer.id);
    expect(modelsLayer.objectIds).toEqual(trees.map((t) => t.id));

    // ESC 退出（T5.8 唯一退出手势）：Ghost 清理、工具退出、已放置对象保留、零新 Command
    const undoDepthBefore = countUndoDepth(facade);
    facade.tools.cancel();
    expect(facade.tools.getActiveTool()).toBeNull();
    expect(preview.visible).toBe(false);
    expect(facade.scene.getObjects((o) => o.type === 'model')).toHaveLength(3);
    expect(countUndoDepth(facade)).toBe(undoDepthBefore);

    // ── [7] 选中树移动 / 旋转 / 缩放：属性面板数值输入 → TransformCommand ──
    const firstTree = trees[0];
    facade.selection.select(firstTree.id);
    const before = deepClone(firstTree.transform);
    const after: Transform = {
      position: { x: 12.5, y: 0, z: 42 },
      rotation: { x: 0, y: Math.PI / 4, z: 0 },
      scale: { x: 1.5, y: 1.5, z: 1.5 },
    };
    expect(facade.history.execute(new TransformCommand(firstTree.id, before, after))).toBe(true);
    expect(facade.scene.getObject(firstTree.id)!.transform).toEqual(after);
    expect(facade.history.undo()).toBe(true);
    expect(facade.scene.getObject(firstTree.id)!.transform).toEqual(before);
    expect(facade.history.redo()).toBe(true);
    expect(facade.scene.getObject(firstTree.id)!.transform).toEqual(after);

    // ── [8] 保存 → 重新打开 → 完整恢复 ──
    const beforeSave = snapshot(facade);
    const layersBefore = deepClone(facade.scene.getLayers());
    const json = facade.saveScene();
    const data = new SceneSerializer().deserialize(json);
    expect(data.objects).toHaveLength(4); // 1 区域 + 3 树
    expect(data.layers).toHaveLength(11);
    expect(data.environment.preset).toBe('day');

    // 场景文件只存数据定义与引用：对象内只有 presetId / assetId 引用，无样式/模型本体、无渲染字段
    for (const obj of data.objects) {
      expect(obj).not.toHaveProperty('material');
      expect(obj).not.toHaveProperty('isMesh');
      expect(obj).not.toHaveProperty('position'); // transform.position 才是业务字段
    }

    facade.openScene(data);
    expect(facade.history.canUndo()).toBe(false); // 重开清空历史
    expect(facade.selection.getSelectedIds()).toEqual([]);
    expect(snapshot(facade)).toEqual(beforeSave);
    expect(facade.scene.getLayers()).toEqual(layersBefore);

    // 二次保存与首次保存字节级一致（往返稳定）
    expect(facade.saveScene()).toBe(json);

    // 重开后的对象仍可继续经命令编辑（同一数据结构、同一命令链）
    const reopened = facade.scene.getObject(region.id) as RegionObject;
    expect(reopened.semantic.type).toBe('building');
    expect(reopened.semantic.properties.height).toBe(10);
    expect(facade.history.execute(new ChangePropertyCommand(region.id, { height: 66 }))).toBe(true);
    expect((facade.scene.getObject(region.id) as RegionObject).properties.height).toBe(66);
  });

  it('核心校验：全部可见修改均有命令记录且可撤销到初始空场景', () => {
    // 1 绘制创建（经工具内部 CreateObjectCommand）
    const ground = new Map<string, Vec3>([
      ['10,10', { x: 0, y: 0, z: 0 }],
      ['20,20', { x: 4, y: 0, z: 0 }],
      ['30,30', { x: 4, y: 0, z: 4 }],
    ]);
    for (const [key, p] of ground) viewport.setGround(Number(key.split(',')[0]), Number(key.split(',')[1]), p);
    facade.tools.activate('draw-polygon', { shape: 'polygon' });
    const draw = facade.tools.getActiveTool()!;
    draw.onPointerDown(left(10, 10));
    draw.onPointerDown(left(20, 20));
    draw.onDoubleClick?.(left(30, 30));
    const regionId = facade.scene.getObjects()[0]!.id;
    facade.history.execute(new ChangeSemanticCommand(regionId, { type: 'water', properties: {} })); // 2
    facade.history.execute(new ChangePropertyCommand(regionId, { height: 99 })); // 3
    facade.tools.activate('placement', { assetId: 'asset_tree' });
    const tool = facade.tools.getActiveTool()!;
    tool.onPointerMove(left(1, 1));
    tool.onPointerDown(left(1, 1)); // 4
    facade.tools.cancel();
    const manual: RegionObject = {
      id: 'region_manual_1',
      type: 'region',
      name: '手绘区域',
      parentId: null,
      layerId: null,
      visible: true,
      locked: false,
      transform: {
        position: { x: 0, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0 },
        scale: { x: 1, y: 1, z: 1 },
      },
      properties: {},
      shape: { type: 'point', points: [], baseHeight: 0, closed: false },
      semantic: { type: 'unclassified', properties: {} },
      style: { presetId: 'default_solid', overrides: {} },
    };
    facade.history.execute(new CreateObjectCommand(manual)); // 5（手绘路径：同一 CreateObjectCommand）

    let steps = 0;
    while (facade.history.undo()) steps += 1;
    expect(steps).toBe(5);
    expect(facade.scene.getObjects()).toEqual([]);
    expect(facade.scene.getLayers()).toHaveLength(11); // 图层为场景结构，不随对象命令撤销

    let redone = 0;
    while (facade.history.redo()) redone += 1;
    expect(redone).toBe(5);
    expect(facade.scene.getObjects()).toHaveLength(3); // 1 绘制区域 + 1 树 + 1 手绘区域
  });

  it('dispose 幂等且退出激活工具', () => {
    facade.tools.activate('select');
    facade.dispose();
    expect(facade.tools.getActiveTool()).toBeNull();
    expect(() => facade.dispose()).not.toThrow();
  });
});

/** 经 undo/redo 往返测量撤销栈深度（HistoryManager 无 size API，验收测试自行度量） */
function countUndoDepth(facade: EditorFacade): number {
  let depth = 0;
  while (facade.history.undo()) depth += 1;
  for (let i = 0; i < depth; i++) facade.history.redo();
  return depth;
}
