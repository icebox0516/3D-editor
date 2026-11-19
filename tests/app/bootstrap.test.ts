/**
 * tests/app/bootstrap.test.ts —— 组合根 createEditor 装配测试。
 *
 * 覆盖（T6.9 v2 收口：ElementRegistry/StyleRegistry 已随旧契约类型面删除，注册表
 * 装配仅余资产/工具/命令/预设；默认图层翻转断言见 tests/app/defaultLayers.semantic.test.ts；
 * v1 拒读与对象类型 fail-fast 见 tests/io/SceneSerializer.test.ts）：
 * - createDefaultSceneData：version 2.0、默认环境「白天」(day)、11 个默认图层
 *   （十类语义 + 模型；layer_ 前缀 + order 递增）；
 * - ENVIRONMENT_PRESETS：白天/傍晚/夜景/科技 四预设表，默认 day；
 * - createEditor：注册表装配（资产 / 11 工具 / 命令工厂 / 预设注册表）、
 *   EditorFacade 结构齐全；环境预设可配置；eventBus 注入后
 *   可观察 tool:changed / history:changed；七形状绘制工具可激活；网格配置走环境通道
 *   （getGrid/setGrid ↔ environment.grid ↔ 绘制吸附步长共享对象）；
 * - 缺省 Port（无头且未注入）：工具可激活、放置在无地面投影时不落对象且不抛错；
 * - resolveLayerFor / importElements：metadata.layerName 优先 → 类型默认表（仅 model）→
 *   null；批量导入合并为一条历史；
 * - registerAssets：幂等（重复 id 跳过）；
 * - openScene：全量替换（对象/图层/环境/场景 id·name）、清历史与选中；saveScene 可被
 *   SceneSerializer 反解；
 * - dispose：幂等。
 */
import { describe, expect, it } from 'vitest';
import { EventBus } from '../../src/core/events/EventBus';
import { createId } from '../../src/core/id';
import type { ID } from '../../src/core/types';
import type { ModelAsset } from '../../src/domain/assets';
import type { SceneData } from '../../src/scene/SceneData';
import { coerceRenderMode } from '../../src/scene/SceneData';
import type { SceneObject } from '../../src/scene/SceneObject';
import type { Command } from '../../src/editor/commands/Command';
import { SceneSerializer } from '../../src/io/SceneSerializer';
// bootstrap 源码原文（vite ?raw）——T018.4 __sky window 装配/卸载守卫的结构断言口径
import bootstrapSource from '../../src/app/bootstrap.ts?raw';
import type { SkyAtmosphereParams } from '../../src/runtime/environment/skyCore';
import type { PmremStats } from '../../src/runtime/environment/pmremEnvironment';
import type { SkyTuningParams, SkyTuningPort } from '../../src/runtime/environment/skyTuning';
import {
  DEFAULT_ENVIRONMENT_PRESET,
  DEFAULT_LAYER_NAMES,
  ENVIRONMENT_PRESETS,
  createDefaultSceneData,
  createEditor,
  createSkyDevHandle,
  defaultLayerIdFor,
  importElements,
  registerAssets,
  resolveLayerFor,
} from '../../src/app/bootstrap';
import type { SkyDevHandle } from '../../src/app/bootstrap';

const treeAsset: ModelAsset = {
  id: 'asset_tree',
  name: '树',
  category: 'plant',
  file: 'models/plant/tree.glb',
  tags: ['tree'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
};

/** 构造通用 SceneObject 夹具（type 可换；History/选中联动等通用路径消费） */
function makeObject(type = 'region', overrides: Partial<SceneObject> = {}): SceneObject {
  const obj: SceneObject = {
    id: createId('region'),
    type,
    name: '对象',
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
    ...overrides,
  };
  // v2（T6.9）：region 对象须 shape/semantic/style 三层齐备（SceneSerializer 反序列化
  // fail-fast 校验；serialize→deserialize 往返的用例依赖本夹具结构合法）
  if (type === 'region') {
    Object.assign(obj, {
      shape: {
        type: 'polygon',
        points: [
          { x: 0, y: 0 },
          { x: 4, y: 0 },
          { x: 4, y: 3 },
          { x: 0, y: 0 },
        ],
        baseHeight: 0,
        closed: true,
      },
      semantic: { type: 'unclassified', properties: {} },
      style: { presetId: 'default_solid', overrides: {} },
    });
  }
  return obj;
}

/** 构造非 region 类型对象夹具（归层规则的外部类型路径；T6.9：v1 Element 已删） */
function makeElement(type = 'external_import', layerId: ID | null = null): SceneObject {
  return {
    ...makeObject(type),
    id: createId('element'),
    layerId,
  };
}

describe('createDefaultSceneData', () => {
  it('version 2.0 + 默认环境 day + 11 个默认图层（十语义 + 模型；order 递增、layer_ 前缀）', () => {
    const data = createDefaultSceneData('测试场景');
    expect(data.version).toBe('2.0');
    expect(data.id).toMatch(/^scene_/);
    expect(data.name).toBe('测试场景');
    expect(data.environment).toEqual({ preset: 'day' });
    expect(data.objects).toEqual([]);
    expect(data.layers.map((l) => l.name)).toEqual([
      '未分类', '水面', '绿地', '广场', '停车场', '裸地', '道路', '建筑', 'POI', '自定义', '模型',
    ]);
    data.layers.forEach((layer, i) => {
      expect(layer.id).toMatch(/^layer_/);
      expect(layer.order).toBe(i);
      expect(layer.objectIds).toEqual([]);
      expect(layer).toMatchObject({ visible: true, locked: false, opacity: 1 });
    });
    expect(DEFAULT_LAYER_NAMES).toHaveLength(11);
  });

  it('每次调用生成全新 id（图层/场景不共享）', () => {
    const a = createDefaultSceneData();
    const b = createDefaultSceneData();
    expect(a.id).not.toBe(b.id);
    expect(a.layers[0].id).not.toBe(b.layers[0].id);
  });
});

describe('ENVIRONMENT_PRESETS', () => {
  it('白天/傍晚/夜景/科技 四预设，默认 day', () => {
    expect(ENVIRONMENT_PRESETS.map((p) => p.id)).toEqual(['day', 'dusk', 'night', 'tech']);
    expect(ENVIRONMENT_PRESETS.map((p) => p.label)).toEqual(['白天', '傍晚', '夜景', '科技']);
    expect(DEFAULT_ENVIRONMENT_PRESET).toBe('day');
  });
});

describe('createEditor（无头装配）', () => {
  it('EditorFacade 结构齐全，注册表装配（资产 + 工具 + 命令 + 预设；T6.9 删 elements/styles）', () => {
    const facade = createEditor(null, { assets: [treeAsset] });
    expect(facade.scene).toBeDefined();
    expect(facade.selection).toBeDefined();
    expect(facade.history).toBeDefined();
    expect(facade.tools).toBeDefined();
    expect(facade.registries.assets.get('asset_tree')).toEqual({ kind: 'file', asset: treeAsset });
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
    // 预设注册表：插件 meta eager 收割（22 套——T012.2 水杉并入）
    expect(facade.registries.presets.list().length).toBeGreaterThan(0);
    // 命令工厂：全部注册类型均可经 CommandRegistry 构造
    const created = facade.registries.commands.create('ChangePropertyCommand', {
      objectId: 'element_x',
      patch: { height: 1 },
    }) as Command;
    expect(created.name).toBe('ChangePropertyCommand');
    expect(typeof created.execute).toBe('function');
    for (const type of [
      'CreateObjectCommand', 'DeleteObjectCommand', 'TransformCommand', 'ChangePropertyCommand',
      'ChangeLayerCommand', 'BatchCommand', 'UpdateObjectCommand', 'UpdateLayerCommand',
      'ChangeShapeCommand', 'ChangeSemanticCommand', 'ChangePresetCommand',
    ]) {
      expect(() => facade.registries.commands.create(type, minimalCommandData(type))).not.toThrow();
    }
    // 未注册命令类型抛错（v1 两条 Element 语义命令已于 T6.7 退役——未注册即落入本规则）
    expect(() => facade.registries.commands.create('ChangeLegacyStyleCommand', {})).toThrow();
    facade.dispose();
  });

  it('环境预设可配置并随保存写出', () => {
    const facade = createEditor(null, { environment: { preset: 'night' } });
    const data = JSON.parse(facade.saveScene()) as SceneData;
    expect(data.environment.preset).toBe('night');
    facade.dispose();
  });

  it('注入 eventBus 后可观察 tool:changed 与 history:changed', () => {
    const eventBus = new EventBus();
    const facade = createEditor(null, { eventBus, assets: [treeAsset] });
    const toolEvents: Array<string | null> = [];
    const historyEvents: boolean[] = [];
    eventBus.on('tool:changed', (p) => toolEvents.push(p.toolId));
    eventBus.on('history:changed', (p) => historyEvents.push(p.canUndo));

    facade.tools.activate('select');
    facade.tools.deactivate();
    expect(toolEvents).toEqual(['select', null]);

    importElements(facade, [makeElement()]);
    expect(historyEvents).toEqual([true]);
    facade.dispose();
  });

  it('缺省 Port：工具可激活；放置在无地面投影处不落对象、不抛错', () => {
    const facade = createEditor(null, { assets: [treeAsset] });
    facade.tools.activate('placement', { assetId: 'asset_tree' });
    const tool = facade.tools.getActiveTool()!;
    expect(() => {
      tool.onPointerMove({ screenX: 1, screenY: 1, button: 'left', ctrlKey: false, shiftKey: false, altKey: false });
      tool.onPointerDown({ screenX: 1, screenY: 1, button: 'left', ctrlKey: false, shiftKey: false, altKey: false });
    }).not.toThrow();
    expect(facade.scene.getObjects()).toEqual([]);
    facade.tools.cancel();
    expect(facade.tools.getActiveTool()).toBeNull();
    facade.dispose();
  });
});

describe('归层规则 resolveLayerFor / importElements', () => {
  it('metadata.layerName 命中图层名优先；否则按类型默认表（仅 model）；未知类型 → null', () => {
    const facade = createEditor(null);
    const layers = facade.scene.getLayers();
    const byName = (name: string) => layers.find((l) => l.name === name)!.id;

    // metadata.layerName 命中：任意类型对象按名归层
    const named = makeElement('external_import');
    named.metadata = { layerName: '水面' };
    expect(resolveLayerFor(facade.scene, named)).toBe(byName('水面'));

    // 名称未命中 → 类型默认表回退：外部导入类型无表项 → null
    const miss = makeElement('external_import');
    miss.metadata = { layerName: '不存在的图层' };
    expect(resolveLayerFor(facade.scene, miss)).toBeNull();

    // 类型默认表直查（UI 激活放置工具时传入 PlacementParams.layerId）
    expect(defaultLayerIdFor(facade.scene, 'model')).toBe(byName('模型'));
    expect(defaultLayerIdFor(facade.scene, 'alien')).toBeNull();

    // 已有 layerId 的对象保持原图层
    const kept = makeElement('external_import', byName('建筑'));
    expect(resolveLayerFor(facade.scene, kept)).toBe(byName('建筑'));
    facade.dispose();
  });

  it('importElements：空数组返回 false；多对象合并为一条历史；对象按 metadata.layerName 归层入场景', () => {
    const facade = createEditor(null);
    expect(importElements(facade, [])).toBe(false);
    expect(facade.history.canUndo()).toBe(false);

    const els: SceneObject[] = [
      makeElement('external_import'),
      { ...makeElement('external_import'), metadata: { layerName: '建筑' } },
    ];
    expect(importElements(facade, els)).toBe(true);
    expect(facade.scene.getObjects()).toHaveLength(2);
    const layerNames = facade.scene
      .getObjects()
      .map((o) => (o.layerId === null ? '未分层' : facade.scene.getLayer(o.layerId)!.name))
      .sort();
    expect(layerNames).toEqual(['建筑', '未分层']); // codepoint 序（建筑 U+5EFA < 未 U+672A）

    expect(facade.history.undo()).toBe(true); // 一次撤销整批
    expect(facade.scene.getObjects()).toEqual([]);
    expect(facade.history.undo()).toBe(false);
    facade.dispose();
  });
});

describe('绘制工具接线（T3.3；T6.5 七形状 { shape } 参数）', () => {
  it('七形状工具经 ToolManager 可激活（params { shape }），完成即回选择（三步流钩子）', () => {
    const facade = createEditor(null);
    facade.tools.activate('draw-line', { shape: 'line' });
    expect(facade.tools.getActiveTool()!.id).toBe('draw-line');
    facade.tools.activate('draw-rectangle', { shape: 'rectangle' });
    expect(facade.tools.getActiveTool()!.id).toBe('draw-rectangle');
    for (const shape of ['polygon', 'rectangle', 'circle', 'ellipse', 'freehand', 'line'] as const) {
      const toolId = `draw-${shape === 'line' ? 'line' : shape}`;
      facade.tools.activate(toolId, { shape });
      expect(facade.tools.getActiveTool()!.id).toBe(toolId);
    }
    facade.dispose();
  });

  it('面/线工具完成提交后经钩子回选择工具（T6.5 三步流：创建 + 选中 + 回选择）', () => {
    // 注入可投影的 Fake viewport：三点击 + 双击闭合 → 场景 +1 RegionObject、
    // 自动选中、激活工具切回 select（组合根 setExitToSelect 钩子端到端）
    const points = new Map<string, { x: number; y: number; z: number }>([
      ['10,10', { x: 0, y: 0, z: 0 }],
      ['20,20', { x: 4, y: 0, z: 0 }],
      ['30,30', { x: 4, y: 0, z: 4 }],
    ]);
    const facade = createEditor(null, {
      ports: {
        viewport: {
          pickObject: () => null,
          groundPoint: (x: number, y: number) => points.get(`${x},${y}`) ?? null,
          surfacePoint: () => null,
        },
      },
    });
    facade.tools.activate('draw-polygon', { shape: 'polygon' });
    const info = (x: number, y: number) => ({
      screenX: x,
      screenY: y,
      button: 'left' as const,
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
    });
    const tool = facade.tools.getActiveTool()!;
    tool.onPointerDown(info(10, 10));
    tool.onPointerDown(info(20, 20));
    tool.onDoubleClick?.(info(30, 30));

    const regions = facade.scene.getObjects((o) => o.type === 'region');
    expect(regions).toHaveLength(1);
    expect(facade.selection.getSelectedIds()).toEqual([regions[0]!.id]);
    expect(facade.tools.getActiveTool()!.id).toBe('select'); // 完成即回选择工具
    facade.dispose();
  });
});

describe('网格配置（环境通道，T3.3 主代理裁定）', () => {
  it('getGrid 缺省：environment.grid 未写入时回退 { visible, size, spacing=吸附步长 }', () => {
    const facade = createEditor(null);
    expect(facade.getEnvironment().grid).toBeUndefined();
    expect(facade.getGrid()).toEqual({ visible: true, size: 2000, spacing: 5 });
    facade.dispose();
  });

  it('setGrid：写入 environment.grid（随场景保存）并同步绘制吸附步长', () => {
    const facade = createEditor(null);
    facade.setGrid({ visible: false, size: 1000, spacing: 5 });
    expect(facade.getGrid()).toEqual({ visible: false, size: 1000, spacing: 5 });
    expect(facade.getEnvironment().grid).toEqual({ visible: false, size: 1000, spacing: 5 });
    expect(facade.drawGrid.spacing).toBe(5);
    const saved = JSON.parse(facade.saveScene()) as SceneData;
    expect(saved.environment.grid).toEqual({ visible: false, size: 1000, spacing: 5 });
    facade.dispose();
  });

  it('setGrid 非法值钳制：spacing/size 非法回退安全范围，不抛错', () => {
    const facade = createEditor(null);
    expect(() => facade.setGrid({ visible: true, size: Number.NaN, spacing: -3 })).not.toThrow();
    const grid = facade.getGrid();
    expect(Number.isFinite(grid.size)).toBe(true);
    expect(grid.spacing).toBeGreaterThan(0);
    facade.dispose();
  });

  it('openScene 恢复网格配置并同步吸附步长；缺 grid 键回退默认', () => {
    const facade = createEditor(null);
    const incoming = createDefaultSceneData('带网格');
    incoming.environment = { preset: 'night', grid: { visible: true, size: 600, spacing: 2 } };
    facade.openScene(incoming);
    expect(facade.getGrid()).toEqual({ visible: true, size: 600, spacing: 2 });
    expect(facade.drawGrid.spacing).toBe(2);

    const bare = createDefaultSceneData('无网格键');
    facade.openScene(bare);
    expect(facade.getGrid()).toEqual({ visible: true, size: 2000, spacing: 5 });
    expect(facade.drawGrid.spacing).toBe(5);
    facade.dispose();
  });
});

describe('程序化资产收割接线（T002.1，D7/D17）', () => {
  it('createEditor 自动注册 *.asset.ts 冒烟资产（kind=procedural），与 manifest GLB 同库混排', () => {
    const facade = createEditor(null, { assets: [treeAsset] });
    const descriptor = facade.registries.assets.get('asset_trashbin');
    expect(descriptor?.kind).toBe('procedural');
    expect(descriptor?.asset).toMatchObject({
      id: 'asset_trashbin',
      name: '垃圾桶',
      category: 'facility',
      tags: ['设施', '垃圾桶', 'trashbin'],
      variants: { scaleJitter: 0.1, rotationJitter: 180, hueJitter: 6 }, // D17：最大偏离半宽语义，002.3 消费
    });
    // GLB 条目回归零变化：同库可查、kind 正确
    expect(facade.registries.assets.get('asset_tree')?.kind).toBe('file');
    facade.dispose();
  });
});

describe('registerAssets', () => {
  it('幂等：重复 id 跳过，返回新增数量', () => {
    const facade = createEditor(null, { assets: [treeAsset] });
    // 假 GLB id 须避开真实资产 id 命名空间（manifest 的 asset_bench 与程序化的 asset_parkbench 等；
    // 2026-11-06 T028.1 真实 asset_pergola 落地后原假 id 撞名第三次重演——改用 testmock 前缀永久避开）
    const other: ModelAsset = { ...treeAsset, id: 'asset_testmock_pavilion', name: '凉亭', category: 'public-facility' };
    expect(registerAssets(facade, [treeAsset, other])).toBe(1);
    // createEditor 内 manifest→procedural 收割先行（glob 按文件名序：asset_* 前缀 < 设施裸名 h/p/s/t；
    // T022 删 v1 四低模植物 flower/oak/pine/shrub——seedstack 后直接 tree_3a；T008.2 起各树按字典序
    // 追加：tree_3a < tree_bischofia < tree_bungeana（T012.4 conifer 第四例）< tree_camphor < tree_cedrus（T012.1 conifer 首例）< tree_celtis <
    // tree_fraxinus < tree_ginkgo < tree_juniperus（T012.3 conifer 第三例）< tree_kaizuka（T012.6 conifer 第五例）<
    // tree_koelreuteria < tree_ligustrum
    // < tree_metasequoia（T012.2 conifer 转正例）< tree_mume（T013.4 花木族第四成员·白系回环第二点 + zigzag 强表达首例）< tree_persica（T013.3 花木族第三成员·
    // 重瓣花语言首例）< tree_platanus < tree_salix < tree_sophora < tree_triadica <
    // tree_yedoensis（T013.1 花木族首成员）< tree_zelkova）；T013.2 紫叶李（花木族第二成员·
    // 彩叶 identity 首例）按字典序插入 tree_celtis < tree_cerasifera < tree_fraxinus；T025 设施六件按文件名字母序与树交错：bollard <
    // pedestrian_barrier < road_barrier < seedstack < speedbump < trafficcone < tree_* < wheelstop；
    // T025.2 批 B 四件同字母序插入：bike_rack < bollard 前、leisure_table 在 bollard 后、
    // parasol 在 pedestrian_barrier 前、planter 在 pedestrian_barrier 后）；T025.3 批 C 三件
    // 同字母序插入：cctv_camera 在 bollard 后、ev_charger 在 cctv_camera 后 leisure_table 前、
    // manhole 在 leisure_table 后 parasol 前）；T014.1 冬青卫矛（灌木族首成员——shrub family
    // 首例）按字典序插入 seedstack < shrub_euonymus < signpost；T014.2 海桐（灌木族第二成员——shrub
    // 第二例）同字典序插入 shrub_euonymus < shrub_pittosporum < signpost；T014.3 珊瑚树（灌木族
    // 第三成员——shrub 第三例）同字典序插入 shrub_pittosporum < shrub_viburnum < signpost；T014.4 南天竹（灌木族
    // 第四成员——shrub 第四例）同字典序插入 shrub_euonymus < shrub_nandina < shrub_pittosporum，追加注册在后；
    // T014.5 木槿（灌木族第五成员——shrub 第五例）同字典序插入 shrub_euonymus < shrub_hibiscus < shrub_nandina；
    // T014.6 月季（灌木族第六成员——shrub 第六例）同字典序插入 shrub_pittosporum < shrub_rosa < shrub_viburnum；
    // T014.7 杜鹃（灌木族第七成员——shrub 第七例）同字典序插入 shrub_rhododendron 在 shrub_pittosporum 后；
    // T014.8 山茶（灌木族第八成员——shrub 第八例）按字典序插入 seedstack < shrub_camellia < shrub_euonymus（c < e 灌木段首位）；
    // T014.9 紫荆（灌木族第九成员——shrub 第九例）按字典序插入 shrub_camellia < shrub_cercis < shrub_euonymus（c-e < e-u 灌木段第二位）；
    // T014.10 栀子（灌木族第十成员——shrub 第十例）按字典序插入 shrub_euonymus < shrub_gardenia < shrub_hibiscus（e-u < g-a < h-i 灌木段第三位）；
    // T015.1 鸢尾（地被/草本族首成员——herb family 首例·herb 前缀首现）按字典序插入 asset_ev_charger < asset_herb_iris < asset_leisure_table（herb_ 段独立于 shrub_/tree_ 段——h < l 设施段内）；
    // T015.2 萱草（草本族第二成员——herb 第二例）同字典序插入 asset_ev_charger < asset_herb_hemerocallis < asset_herb_iris（h-e < h-i herb 段内首二位）；T015.3 麦冬（草本族第三成员——herb 第三例·轻轨首例消费者 D46）同字典序插入 asset_herb_iris < asset_herb_ophiopogon < asset_leisure_table（h-i < o-p herb 段内第三位）；T015.4 玉簪（草本族第四成员——herb 第四例·轻轨常轨第二例）同字典序插入 asset_herb_hemerocallis < asset_herb_hosta < asset_herb_iris（h-e < h-o < h-i herb 段内第二位）；T015.5 葱兰（草本族第五成员——herb 第五例·轻轨常轨第三例）同字典序插入 asset_herb_ophiopogon < asset_herb_zephyranthes < asset_leisure_table（o-p < z-e herb 段内第五位段尾）；T015.6 八宝（草本族第六成员——herb 第六例·轻轨常轨第四例）同字典序插入 asset_herb_hosta < asset_herb_hylotelephium < asset_herb_iris（h-o < h-y < h-i——h 段第三位）；T015.7 芒草（草本族第七成员——herb 第七例·轻轨常轨第五例）同字典序插入 asset_herb_iris < asset_herb_miscanthus < asset_herb_ophiopogon（i-r < m-i < o-p——herb 段内第五位）；T015.8 金鸡菊（草本族第八成员——herb 第八例·轻轨常轨第六例）同字典序插入 asset_ev_charger < asset_herb_coreopsis < asset_herb_hemerocallis（c-o < h-e——herb 段内首位：coreopsis c 字头先于 hemerocallis/hosta/hylotelephium/iris/miscanthus/ophiopogon/zephyranthes 全段）；T015.9 波斯菊（草本族第九成员——herb 第九例·轻轨常轨第七例）同字典序插入 asset_herb_coreopsis < asset_herb_cosmos < asset_herb_hemerocallis（c-o-r < c-o-s < h-e——cosmos 第三位 s 字头后于 coreopsis r 字头：herb 段内第二位）；T026.1 轿车（车辆域首成员——automobile family 首例·vehicle 大类程序化首消费者：T026 人车 epic 首成员 + vehicle Workflow 首例消费者 + 「有卡无形态族」size:1 闸门第三消费者〔D50〕）按字典序插入 asset_road_barrier < asset_sedan < asset_seedstack（r-o < s-e-d < s-e-e——设施段与 DEV 段之间 vehicle 段首现）；T026.2 行人/工作人员（人物域首成员——people family 首例·character 大类程序化首消费者：三入口 standing/walking/worker + PeopleShapeProfile 契约草案 32 字段 + 服装色卡 size:1 闸门第四消费者〔D50〕+ people Workflow 首例〔2026-10-30 创建剖面〕）按字典序插入 asset_pedestrian_barrier < asset_people_standing/walking/worker < asset_planter（pe-d < pe-o < pl——p 段内 character 段首现）；T026.3 车辆批二（车辆域批二——automobile family 第二至四例·车身契约转正载体：SUV + 接驳车 + 货车〔4.2m 厢式轻卡〕+ VehicleShapeProfile 27 字段契约转正〔D37 六步第 6 步——两档分化标注 + 谱位注释零结构改动〕+ vehicleFamilyHarness 第二/三/四消费者〔D49 #2 轻轨基建消费首证〕+ vehicleLoft 共享 loft 工具 sedan 迁移消费 + 色卡 size:1 闸门第五/六/七消费者〔D50〕）按字典序插入 asset_shrub_viburnum < asset_shuttle < asset_speedbump（s-h-r < s-h-u < s-p——shrub 段后单厢接驳车）∥ asset_speedbump < asset_suv < asset_trafficcone（s-p < s-u < t——vehicle 段内 sedan/suv 两点）∥ asset_tree_zelkova < asset_truck < asset_wheelstop（t-r-e < t-r-u < w——tree 段后货车）；T026.4 自行车（契约定稿后首个纯消费新成员——family bicycle 首例·vehicle 大类零扩〔零契约层：不建 BicycleShapeProfile 不消费 VehicleShapeProfile〕+ 色卡 size:1 闸门第八消费者〔D50〕+ bike_rack 姿态联动尺寸兼容锁〔T025.2 在档——前轮组合宽 ≤ 走廊净宽 0.225 + 轮半径 ∈ 圈口带〕）按字典序插入 asset_tree < asset_bicycle < asset_bike_rack（bi-c < bi-k——b 段首位；asset_tree 为 DEV 段恒首除外）；T030.1 毛竹（竹族首成员——bamboo family 首例·竹形态轴首证：独秆分节 + 丛单元 5 秆散布 + 披针簇生卡 + 双卡 default 混龄 ∥ powder 白粉观秆 + LOD 四档〔Canopy 180——独立 canopy 通道首例〕）按字典序插入 asset_tree < asset_bamboo_moso < asset_bicycle（bam < bi）；T030.2 紫竹（**竹族第二成员——bamboo family 第二例·观秆色卡谱系首位承证**：紫黑秆 S1–S4 四点谱 ageT 分段插值 + 密集小丛 11 秆散布〔散生密集端第二例〕+ 双卡 default 混龄三色秆线 ∥ mature 成熟紫黑 ageT 重映射〔秆变叶不变零几何差分〕+ LOD 四档〔Canopy 396——独立 canopy 通道第二例〕+ BambooShapeProfile 契约转正定稿第二真实消费者 D37.2）按字典序插入 asset_bamboo_moso < asset_bamboo_nigra < asset_bicycle（bamboo_m < bamboo_n < bi）；T030.3 孝顺竹（**竹族第三成员——bamboo family 第三例·丛生式首证 + 竹篱消费场景承证位**：抱团密丛〔11 秆 clumpRadius 0.45 + 伞形外倾扇开——合轴丛生基部抱团 vs 散生两例第一骨架差异轴〕+ 满秆枝叶〔簕竹属多枝簇生 3 枝/节 + branchStart 低段〕+ 线形密簇卡〔5–9 叶/卡 ⊂ Spec 5–12 谱下中段〕+ 双卡 default 绿秆常态 ∥ alphonse 花秆品种相〔跨基因型卡谱位三立零几何差分〕+ LOD 四档〔Canopy 恒 328 = 256 + 72——独立 canopy 通道第三例 + **丛剪影合并首例**：外缘 8 代表管 + 伞形整丛叶幕壳非逐秆线列〕+ rng 4433/丛四档双卡恒等 + BambooShapeProfile 转正定稿后首个纯消费者 D37.2）按字典序插入 asset_bamboo_moso < asset_bamboo_multiplex < asset_bamboo_nigra（bamboo_mo < bamboo_mu < bamboo_n——bamboo 前缀段内 m-o < m-u < n）；T030.4 早园竹（**竹族第四成员——bamboo family 第四例·散生式第三例中位谱位承证 + 竹径/园区背景消费语境承证位**：中密散生丛〔11 秆 clumpRadius 1.1 ≈2.9 株/m² 散生谱系中位——「密集 ≠ 丛生」辨析链第三例 + 散布读向非抱团〕+ 刚竹属二分枝枝盘族锚回归〔branchesPerNode 2——multiplex 簕竹属 3 枝簇生例外不适用〕+ 披针大叶簇卡〔每卡 2–3 叶 + 单叶 7–16 × 1–2cm 族内最大叶〕+ 双卡 default 混龄三调相 ∥ powder 幼相白粉特化〔四卡谱位——幼相双特征组合族内唯一零几何差分〕+ LOD 四档〔High 7305–7485 / Mid 3836–3876 / Low 恒 1496 / Canopy 恒 396 = 352 + 44——独立 canopy 通道第四例·逐秆秆线管主位 nigra 同构：buildPropinquaCanopyGeometry〕+ rng 4565/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第二例 D37.2 + 基线生成器回填第二例消费）按字典序插入 asset_bamboo_nigra < asset_bamboo_propinqua < asset_bicycle（bamboo_n < bamboo_p < bic）；T030.6 菲白竹（**竹族第六成员——bamboo family 第六例·地被竹域界首证 + 观叶条纹差分主位 + 复轴混生式位族内首例 + 地被片植消费语境承证位**：密集圆丘小丛〔11 秆 posHash 散布 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端 + minY 恒 0〕+ 退化单枝枝盘〔branchesPerNode 1 族内第三种计数型——「不分枝或每节仅分 1 枝」FRPS=FOC〕+ 披针簇生卡 7 叶谱〔每小枝 4–7 叶族内叶数最多位〕+ 双卡〔default 常态白纹地被 ∥ striped 条纹强化——**族内首例观叶条纹差分主位的卡承载**「叶变秆弱变」零几何差分 F5；龄相特化第四型记档候选〕+ LOD 四档〔High band 5401–5457 涌现型 / Mid 恒 2420 / Low 恒 1496 / Canopy 恒 328 = 256 + 72——独立 canopy 通道第六例·丛剪影合并第三例 multiplex 同值同构：buildFortuneiCanopyGeometry〕+ rng 1529/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第四例 D37.2 + 基线生成器回填第四例消费）按字典序插入 asset_bamboo_fortunei < asset_bamboo_moso < asset_bamboo_multiplex（bamboo_f < bamboo_m——f 字头 bam 段内首位）
    expect(facade.registries.assets.list().map((d) => d.asset.id)).toEqual([
      'asset_tree',
      'asset_bamboo_fortunei', // T030.6 菲白竹（**竹族第六成员——bamboo family 第六例·地被竹域界首证 + 观叶条纹差分主位 + 复轴混生式位族内首例 + 地被片植消费语境承证位**：密集圆丘小丛〔11 秆 posHash 散布 clumpRadius 0.35 ≈28.6 株/m² 族内谱系新最高端——复轴混生近基簇生 + 水平扩展成片 §3 + minY 恒 0〕+ 退化单枝枝盘〔branchesPerNode 1 族内第三种计数型——「竿不分枝或每节仅分 1 枝」FRPS=FOC Verified；满秆叶幕遮蔽相 §3 照片双问〕+ 披针簇生卡 7 叶谱〔在场叶数 ∈ [5,7] ⊂ Spec 每小枝 4–7 叶族内最多位 + 单叶 aspect 5–12〕+ 双卡〔default 常态白纹地被 ∥ striped 条纹强化——**族内首例观叶条纹差分主位的卡承载**：白条纹 = 叶材质面色差读向几何级零差分 F5「叶变秆弱变」；龄相特化第四型记档候选——对位 powder 型同型第三例〕+ LOD 四档〔High band 5401–5457 涌现型 / Mid 恒 2420 / Low 恒 1496 / Canopy 恒 328 = 256 + 72——独立 canopy 通道第六例·丛剪影合并第三例 multiplex 同值同构：buildFortuneiCanopyGeometry 外缘 8 代表管 + 圆丘整丛叶幕壳〕+ rng 1529/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第四例〔D37.2 第六例——32 字段零触碰〕+ 基线生成器回填第四例消费 fortunei 行〔位 9〕）——字典序插入 asset_bamboo_fortunei < asset_bamboo_moso < asset_bamboo_multiplex（bamboo_f < bamboo_m——f 字头 bam 段内首位；asset_tree 为 DEV 段恒首除外）
      'asset_bamboo_moso', // T030.1 毛竹（**竹族首成员——plant 大类 bamboo family 首例值·竹形态轴首证**：独秆分节〔节间三段曲线 + 节环构件〕+ 丛单元〔5 秆 posHash 散布 + minY 恒 0〕+ 披针簇生聚合卡 SDF〔竹叶语言首证〕+ 双卡 default 混龄 ∥ powder 白粉观秆〔色层路由零几何差分〕+ LOD 四档〔High 7070 / Mid 3721–3769 / Low 800 / Canopy 180——独立 canopy 通道首例：buildMosoCanopyGeometry 秆线管 + 整丛叶幕壳非 proxy 簇场〕）——字典序插入 asset_tree < asset_bamboo_fortunei < asset_bamboo_moso < asset_bicycle（bam < bi——b 段 bamboo 前缀先于 bicycle；asset_tree 为 DEV 段恒首除外）
      'asset_bamboo_multiplex', // T030.3 孝顺竹（**竹族第三成员——bamboo family 第三例·丛生式首证 + 竹篱消费场景承证位**：抱团密丛〔11 秆 clumpRadius 0.45 posHash 散布 + 伞形外倾扇开 + minY 恒 0——合轴丛生基部抱团 vs moso/nigra 散生两例第一骨架差异轴〕+ 满秆枝叶〔branchStart 低段 0.09–0.18 + 簇竹属多枝簇生 3 枝/节——枝盘语言种级差异〕+ 线形密簇卡〔在场叶数 5–9 ⊂ Spec「末级小枝 5–12 叶」谱下中段——密簇端 2–4 倍档〕+ 双卡〔default 原变种绿秆常态 ∥ alphonse 花秆 Alphonse-Karr 品种相——跨基因型品种卡谱位三立，秆变叶不变零几何差分 F5〕+ LOD 四档〔High 5863–7051 / Mid 2940–3288 / Low 恒 1496 / Canopy 恒 328 = 256 + 72——独立 canopy 通道第三例 + 丛剪影合并首例：buildMultiplexCanopyGeometry 外缘 8 代表管 + 伞形整丛叶幕壳非逐秆线列〕+ rng 4433/丛四档双卡恒等 + BambooShapeProfile 契约转正定稿后首个纯消费者〔D37.2 第三例——32 字段零触碰〕+ Baseline 常驻生成器首产回填 multiplex 行〔位 7/8〕）——字典序插入 asset_bamboo_moso < asset_bamboo_multiplex < asset_bamboo_nigra（bamboo_mo < bamboo_mu < bamboo_n）
      'asset_bamboo_nigra', // T030.2 紫竹（**竹族第二成员——bamboo family 第二例·观秆色卡谱系首位承证**：独秆分节〔节环 collar 强档——竿环≥箨环 Verified〕+ 密集小丛〔11 秆 posHash 散布 + minY 恒 0——散生密集端第二例非丛生式〕+ 披针簇生卡 3 叶谱收紧〔vs moso 2–4 近缘差分④〕+ 双卡〔default 混龄三色秆线 ∥ mature 成熟紫黑 ageT 重映射——秆变叶不变零几何差分 F5〕+ LOD 四档〔High 6697–6841 / Mid 3828–3868 / Low 恒 1496 / Canopy 恒 396——独立 canopy 通道第二例：buildNigraCanopyGeometry 秆线管 + 整丛叶幕壳〕+ rng 4829/丛四档双卡恒等 + BambooShapeProfile 契约转正定稿第二真实消费者 D37.2）——字典序插入 asset_bamboo_moso < asset_bamboo_nigra < asset_bicycle（bamboo_m < bamboo_n < bi）
      'asset_bamboo_propinqua', // T030.4 早园竹（**竹族第四成员——bamboo family 第四例·散生式第三例中位谱位承证 + 竹径/园区背景消费语境承证位**：中密散生丛〔11 秆 posHash 散布 clumpRadius 1.1 + minY 恒 0 ≈2.9 株/m²——散生谱系中密端，散布读向非抱团「密集 ≠ 丛生」辨析链第三例〕+ 独秆分节〔节环两环近等高中位档 nodeRidgeScale 0.6 + 刚竹属二分枝枝盘族锚回归——multiplex 簕竹属 3 枝例外不适用〕+ 披针大叶簇卡〔每卡 2–3 叶 nigra 同谱收紧 + 单叶 7–16 × 1–2cm **族内最大叶**——近缘差分③〕+ 双卡〔default 常态混龄三调相 ∥ powder 幼相白粉特化——幼相双特征〔渐变厚白粉 + 基部暗紫带绿〕族内唯一，秆变叶不变零几何差分 F5；**四卡谱位**：powder 幼相特化第二例单特征弱档〕+ LOD 四档〔High 7305–7485 / Mid 3836–3876 / Low 恒 1496 / Canopy 恒 396 = 352 + 44——独立 canopy 通道第四例·逐秆秆线管主位 nigra 同构：buildPropinquaCanopyGeometry 秆线管 + 整丛叶幕壳〕+ rng 4565/丛四档双卡恒等 + BambooShapeProfile 转正定稿后纯消费第二例〔D37.2 第四例——32 字段零触碰〕+ Baseline 生成器回填第二例消费 propinqua 行〔位 7〕）——字典序插入 asset_bamboo_nigra < asset_bamboo_propinqua < asset_bicycle（bamboo_n < bamboo_p < bi）
      'asset_bamboo_ventricosa', // T030.5 佛肚竹（**竹族第五成员——bamboo family 第五例·丛生式第二例 + 畸形节间秆几何差分主位 + 点缀特写/盆景消费语境承证位**：抱团小丛〔7 秆 posHash 散布 clumpRadius 0.35 ≈18.2 株/m² multiplex 抱团端同档 + minY 恒 0——盆景丛林式 5/7/9 株口径工程定档非地载数十秆〕+ 畸形节间〔**族内首例畸形节间语言**：瓶状膨大半径剖面 3a 派生 + 两段式节间曲线〔下段膨大畸形 ↔ 上段正常细长续接照片双问 Verified〕+ 节间涌现 ≈2.3cm ⊂ 2–3cm FRPS=FOC〕+ **单卡**〔族内首例单卡成员——第二卡不建：两态差几何级被 F5 结构性排除 + 龄相/品种级色层证据均不成立，multiplex「不建单卡亦不阻塞」先例承位〕+ LOD 四档〔High 恒 6643 / Mid 恒 2996 / Low 恒 952 / Canopy 恒 296 = 224 + 72——独立 canopy 通道第五例·丛剪影合并第二例 multiplex 同构：buildVentricosaCanopyGeometry〕+ rng 4459/丛四档恒等 + BambooShapeProfile 转正定稿后纯消费第三例〔D37.2 第五例——32 字段零触碰〕+ 基线生成器回填第三例消费 ventricosa 行〔位 9〕）——字典序插入 asset_bamboo_propinqua < asset_bamboo_ventricosa < asset_bicycle（bamboo_v < bi——v 字头后于 p 的 bam 段内末位）
      'asset_bicycle', // T026.4 自行车（契约定稿后首个纯消费新成员——family bicycle 首例 + size:1 闸门第八消费者 + bike_rack 尺寸兼容联动）——字典序插入 asset_tree < asset_bicycle < asset_bike_rack（bi-c < bi-k）
      'asset_bike_rack',
      'asset_bollard',
      'asset_cctv_camera',
      'asset_deadwood', // T027.4 自然小物第四例——枯倒木（**natural-prop family 第四消费者〔零扩〕·散布消费候选**：躺卧残体轴与树桩姿态轴正交域界〔DB44 45° 倾斜界〕+ 形态类四型 × 径级 × 长径比 size:6 槽谱〔长木类 6.5–11 与短段类 2–3 参数域互不相交〕+ **第四种 minY 语义「长轴接触」**〔minY 沿全长 ≈0 + 微陷 5–15cm〕+ 双卡皮相〔default 新鲜 stump-bark 直复用 ∥ decayed deadwood-bark-decayed 新键——苔覆 u 域重力梯度带=覆位语境链第三数据点〕+ 断面 stump-face 两卡共享恒色）——字典序插入 asset_cctv_camera < asset_deadwood < asset_ev_charger（c < d < e）
      'asset_entrance_gate', // T028.8 入口门架·门架式〔现代横楣门架〕（**建筑件域第八例——structure family 第八消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第八消费点——组交集 + 字段级交集·纯交集零新组**〔Frame 字段级〔bays=1 单跨门洞退化档 + columnSpacing 门洞开口模数语义位移：净宽 = columnSpacing − columnWidth 跨组闭合 + **clearHeight 第八谱位记档**：廊架其下通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续↔桥跨下派生↔景墙不消费↔**门架车行门洞净高**〔独立定档强条锚——消防 ≥4.0 谱位；通行负空间两侧开放态「其间通过」与廊架「其下通过」/景墙「其侧通过」三分立〕；frameDepth 不消费——单排双柱无双排柱列距〕+ Column 全双〔门柱方柱 0.7²——#14 独立柱档 0.6–1.2 带内，柱高:宽 7.1:1 落 #18 7–9:1〕+ Beam 全三〔**门楣横梁语义位移**：主梁搁柱顶对架 ↔ 钢构横楣跨接双柱顶大跨加强档 + beamCantilever 楣端出挑语义同构直读〕+ Signage 全三〔**hasSignage=true 真分支第二例**：配电柜警示组合 ↔ 大门名称标识位语义位移「大门上应标有企业标识」[4]——牌板 = 名称标识承载体，文字/LOGO 不建模；signageCenterHeight 语义位移 = 基座顶起算 ↔ 离地起算（门架无箱体底）〕+ Enclosure 字段级〔baseHeight 柱础——**接地构造层谱位第五数据点**：钢龙骨底架↔混凝土基座↔砌筑勒脚↔柱础基座段；panelThickness 不消费——门架非围护界面「**零围护**」端点，与景墙「围护本体极致态」对偶〕+ Roofline 字段级〔eaveOverhang 楣顶收边出台——**檐口出挑第五数据点**：岗亭↔配电柜↔亭↔景墙↔门架 + capHeight 收边段高〕；**不消费十五组**〔**Door 不消费记档**——穿越口无启闭构件：「门」语义位 = 通行负空间非门扇构件，道闸/伸缩门门体 T025 冻结域 + T005 动画位记档不建模；Wall 不消费——门洞两侧短墙段归 028.7 景墙域多实例并置〕；**组库维持二十一组 66 字段——连廊后第二例零新增**〔**纯交集消费收敛证据 +1**：两次域外拓〔桥跨空结构域/墙竖向界面域〕后既有组库覆盖入口标识域无需域外拓〕〕+ **入口锚点语义首证**〔域内首例入口标识构筑物：边界宣告 + 导向锚点 + 形象标识复合语义——「大门入口是园林中的服务性建筑，是整个园林的起始点」[15]；通行谱位「**其间通过**」（人车从两柱之间、门楣之下穿越 [P1][P2][P3] 三照片一致）；**域界分立照片实证**（P2「门架仅作标志性标识，实际管控设在门架以内」——标识门架 ≠ 道闸〔T025 冻结域启闭阻拦设备〕≠ 岗亭〔旁侧值守容器〕≠ 景墙〔纯围合不可穿界面〕）；消费语境 = 园区主入口/车行入口/人行入口三谱位——车行档定档，人行档 1.8–2.4 记档不取〕+ **门洞语言定档承载**〔门洞 = **通行功能负空间**——两柱之间门楣之下的开放通行空间（**几何开放非挖洞**，测试射线探针锁），与 028.6 拱洞〔结构承重负空间〕/028.7 漏窗〔装饰观眺负空间〕负空间语义三分立；大门标识语言 = 门楣横楣承重面——牌匾位以**构件形制承证**（牌板宽 4.0 净宽半量级 + 中心离地 4.7 楣段上部带）文字不建模〕+ 门架式主形制〔Spec §3 形制谱定档建议采纳——现代园区/厂区大门工程主流照片与效果图聚簇；门楼式/牌坊式/垂花式/屋宇式古典四式 + 无横楣组合式 [P3] = 变体读向记档不建〕；尺寸定档：门洞净宽 8.0〔#9 车行工程主带 6–10m 中位；#4 消防 4.0 下限之上充裕〕/门楣净高 4.0〔**#4 消防车道净空 ≥4.0m 强条 + #5 施工现场钢制大门高度不宜低于 4m 双锚同值闭合**〕/柱中线距 8.7〔净宽 + 柱宽跨组闭合测试锁〕/楣段 1.0 = 楣板高 0.94 + 收边 0.06〔楣底/总高 80% 精确落 #17 带上沿〕/楣端出挑 0.5 = 0.71 倍柱宽〔#17 出挑 0.5–1 倍柱宽带内下段〕/柱础基座段 0.25〔#15 地下基础不可见不建〕/总高 5.0〔消费摘要三档谱位加强档 4–8m 中下段〕；高度链跨组闭合 4.0 + 0.94 + 0.06 = 5.0（测试锁）、X 9.76〔收边全长〕/Z 0.80〔柱础全深主导〕；**84 tri 三组分层合批档 ≤1500 线**〔金属涂装组 36 + 深色结构组 36 + 标识牌位组 12——6 部件按材质面预合并 3 groups〕+ 双卡〔default 银白 #c9cdd1 + dark-grey 深灰 #3f4347——#21 色名谱域 Verified 色值 Inferred 工程定档 D44 #7；**柱楣变硷边不变**（D44 #1 建筑件第八例——0 组涂装唯一随卡变层）+ 跨卡几何恒等（D44 #3）〕+ 谱系零新键一换键一直复用一 plain〔paint-matte-fade 涂装直复用〔氟碳喷涂做法域同构——先例链第四消费者：标识牌→岗亭→配电柜→门架〕+ grain-fine 深色结构直复用保持〔第七资产〕+ 牌位 plain 不注入〔028.3 牌面白同则〕；facilityMaterials 维持 25〕+ scaleJitter 0 显式〔门洞模数/净高强条/总高/楣段比例身份承重〕+ rotationJitter 180 全向摆放 + 缺省单档 + minY=0 柱础底面贴地〔float32 残差测试 6 位容差锁〕；Spec @1.0 终审 PASS 附 3 修正项）——字典序插入 asset_deadwood < asset_entrance_gate < asset_ev_charger（d < e-n < e-v）
      'asset_ev_charger',
      'asset_field_rock', // T027.3 自然小物第三例——野石/砾石（**natural-prop family 第三消费者〔零扩〕·散布消费主力**：粒径两段离散〔漂石端 0.3–1.2 + 卵石端 0.02–0.2——不复用置石带独立锚定；砾石端 ≤6cm 归表面配方线〕× 磨圆四级谱参数域钳制 + 埋深自然嵌土比值带 1/6–1/3 + **单值材质零分组**〔散布主力 1 draw call 档〕+ 三卡〔default/ochre 干石谱位分基面 rock-grain ∥ pebble-smooth + moss 野外语境上部苔带 pebble-moss〕）——字典序插入 asset_ev_charger < asset_field_rock < asset_garden_rock（e < f < g）
      'asset_garden_bridge', // T028.6 景观桥·单孔圆弧石拱桥（**建筑件域第六例——structure family 第六消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第六消费点——组交集 + 新三组**〔Column 全双〔**望柱语义位移**：结构承重柱 → 栏杆立柱——截面定档源位移 = 木结构规格谱 95²–150² ↔ 石栏杆厂家规格谱 15×15cm 直陈，**跨定档源复用同一截面位首例**〕+ **Arch/Bridge/Parapet 新三组全 10 字段**〔**拱曲线结构语言首证承载组**——拱轴为受压承重结构轴线、矢跨比受力形制承重面，与 028.4 PyramidRoof 覆盖轮廓曲线分立〕；**不消费十五组**——开敞桥面无头顶结构〔**clearHeight 第六谱位记档**：廊架通行↔岗亭值守↔配电柜不消费↔亭游憩入驻↔连廊长向连续通行↔桥跨下净空〔GB 6.3.2 通航/排洪语义——由 span/rise 拱矢几何联动派生非独立定档参数不占位——「人从其上通过」通行语义位移使头顶结构组全部失位〕〕；组库十六组 50 字段 → **十九组 60 字段**——零扩三连例〔三/四/五消费者〕后新组承载第四例〔岗亭四组/配电柜三组/亭两组/桥三组——跨空结构语义域外拓，候选期组库开放性记档〕〕+ **园桥语义首证**〔域内首例跨空通行构筑物：通行语义位移「其下通过」→「其上通过」+ 就位语义 = 桥台接地〔±4.75 端段贴地〕+ 跨段悬空〔拱洞——建筑件域首例非全底贴地就位〕；桥下净空 2.2 = 拱腹净矢高〔起拱线起算——不通船人行小桥谱位；水面/驳岸归水域场景线记档，以桥台端面衔接形制承证跨水语境〕〕+ **拱曲线结构语言首证**〔等截面圆弧拱圈 16 段楔形块石环〔「块石砌筑拱券」中距层理身份面〕+ 矢跨比 1/3.64 ∈ #8 传统陡拱 1/2–1/4 主消费带〔#5 主锚 1/2–1/6 内〕——陡拱配台阶化蹬道 Q3 直证谱位；平桥直梁/曲桥折线 = 平面线形变体读向记档不建〕+ 实腹式拱上建筑〔#13 Verified——侧墙 + 拱腹填料合并整体桥身体量〕+ 台阶化桥面〔级高 0.12/踏面 0.34 ×10 级——#5 强条 ≤150/≥300 双满足 + 桥面坡 1.2/3.4 ≈ 35.3% > GB 6.1.5 18% 梯道线 #4 + GB 6.3.6 桥头台阶阻车语义〕+ 望柱栏板石栏杆〔#17 五件套四件建模：望柱/栏板/寻杖/地袱 + 抱鼓端头近距位不建模——028.1 螺栓 O-1 同构〕+ 尺寸定档〔净跨 8.0〔#7 单孔 7–16m 实例簇主流偏低中位〕/净矢高 2.2/拱圈径向厚 0.40〔工程定档〕/桥宽 2.4〔#6 1.5–3m 常规带——净通行带 2.4−2×0.22=1.96 ≥ GB 6.1.7 梯道净宽 1.5〕/桥台顶高 1.55〔#19 抬高设栏谱位 + #12 嵌岸衔接〕/栏高 1.08〔#1 临空护栏 ≥1.05 强条 + #16 柱高 1–1.2 档——寻杖顶承证〕/望柱 0.15² + 栏板厚 0.08〔#16 厂家规格直陈〕〕+ 总高 3.87 高度链〔台顶 1.55 + 10×0.12 = 拱顶桥面 2.75 + 望柱身 1.06 + 柱头帽 0.06——拱顶平台柱最高；寻杖顶 3.83 略低 = 柱高于寻杖传统形制〕+ 1376 tri 两段合并 2 groups 合批档 ≤1500 线〔桥身石面组 464 = Extrude 272 + 拱圈块石 16 Box × 12 + 石栏杆组 912——连廊同则两段合并〕+ 双卡〔default 青灰 #8d908b 芝麻灰花岗岩/青石浅灰麻域 + marble-white 汉白玉 #dcd6c8 白/暖白域——Spec #24 双卡域 Verified/色值 Inferred 工程定档 D44 #7〔028.4 瓦色先例〕；**全石资产两组同变**（整桥换石材——D44 #1「冠变干不变」在单一材质资产上的退化态：全部可见面随卡变、无跨卡恒定材质组如实记档）+ 跨卡几何恒等（D44 #3）〕+ 谱系一新增一直复用〔桥身 **stone-course 新键**〔bed joint 水平层理行 0.32m 周期 + per-course 错缝竖缝——rock-grain 风化立石语言 + 世界尺度帧双失真/tile-course 族内方向互异/grain-fine 零方向槽三级否决 ⇒ 分基面新键，**帧域检验链第六案例**；facilityMaterials 24→25〕+ 石栏杆 grain-fine 直复用〔细料石机切微颗粒——做法域中性键第五消费者：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆〕〕+ scaleJitter 0 显式〔跨径/矢跨比/台阶模数/栏高身份承重——工程产品簇形制统一，廊架/连廊同型〕+ 缺省单档〔栏杆阵列/拱圈环合并档降档策略记模块头〕+ minY=0 桥台贴地 + 拱圈端段内缘贴地〔拱脚接地〕跨段悬空；Spec @1.0 终审 PASS 附 5 项修正）——字典序插入 asset_field_rock < asset_garden_bridge < asset_garden_pavilion（ga-b < ga-p）
      'asset_garden_pavilion', // T028.4 亭·四角攒尖（**建筑件域第四例——structure family 第四消费者〔零值域扩〕+ 契约草案第四消费点**〔组交集 + 字段级部分消费：Frame 全四〔clearHeight 语义回归通行位——四例谱位链第四数据点〕+ Column 全双〔柱径 = 柱高 ×1/10 首例比例锚定档〕+ Beam 全三〔额枋环箍语义位移〕+ Bench 全三〔廊架同组第二消费者〕+ Roofline 字段级 eaveOverhang + **PyramidRoof/Finial 两新组**〔**屋顶曲面语言首例承载组**〕；不消费九组——**Louver 不消费 = 实体攒尖屋面 ↔ 通透格栅顶域界定差分判据①结构承证**〕+ **屋顶语言首证**〔域内首例曲面屋顶：凹曲攒尖屋面〔檐坡 27.0° + 檐缓顶陡〕+ 翼角起翘「冲三翘四」C¹ 连续凹弧 + 宝顶收束〕+ 单檐四柱方亭〔面阔 3.0 比例三锚 + 总高 4.60 无台基〕+ 亭下净高 2.40 人可入驻游憩〔开敞柱列 vs 岗亭值守〕+ 1436 tri 三段合并 3 groups + 单卡〔default 青灰 #667079——**瓦变木不变** D44 #1 建筑件第四例；单卡首例〕+ 谱系一新增两复用〔**tile-course 新键** facilityMaterials 23→24/timber-planed/grain-fine〕）——字典序插入 asset_field_rock < asset_garden_pavilion < asset_garden_rock（ga-p < ga-r）
      'asset_garden_rock', // T027.1 自然小物首例——景观石（**nature 大类首个真实消费者〔值域 8 值之一预留 D21 点名〕+ natural-prop family 首例值**：size:6 多槽形态谱〔simple-asset 域首个非 DEV 多槽消费者——体量三档 × 姿态 × 圆棱谱位〕+ 首个埋深语义资产〔minY<0「山有脉石有根」〕+ 三卡石色〔default 灰青/ochre 黄褐/moss 苔面〕+ rock-grain/rock-moss 石材质语言首证〔facilityMaterials 10→12〕）——字典序插入 asset_ev_charger < asset_garden_rock < asset_herb_coreopsis（e < g < h）
      'asset_garden_wall', // T028.7 景墙·文化景墙〔漏窗〕（**建筑件域第七例——structure family 第七消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第七消费点——组交集 + 字段级交集 + 新两组**〔Enclosure/Roofline/Louver 三组字段级〔panelThickness 围护本体语义位移——围护谱位链第四数据点 + eaveOverhang 檐口出挑第四数据点 + 直棂三字段条板阵列语言三谱位链闭合：格栅漏光↔百叶散热↔直棂透景〕+ **Wall/LatticeWindow 新两组 6 字段**〔**竖向界面语义域外拓 + 装饰性负空间镂空语言首证承载组**——与 Arch 结构功能负空间分立判据〕；Frame 不消费 + clearHeight 第七谱位〔纯界面无人机净空——与配电柜检修面谱位分立〕；组库十九组 60 → 二十一组 66〔新组承载第五例——竖向界面域外拓〕〕+ **竖向界面语义首证**〔域内首例独立竖向界面构筑物：非通行非入驻非值守纯围合分隔界面——通行语义链「其下〔廊架/连廊〕↔ 其上〔桥〕↔ 其侧〔墙〕」第三位；园内分隔/障景/框景消费语境；挡土一侧填土语境地形线未立项记档不建模〕+ **镂空语言首证**〔漏窗 = Extrude holes 贯通几何挖洞非贴图（透景射线探针锁）+ 虚实比 8.2% 空漏实主空次单窗对景档〕+ 三段做法〔勒脚 0.30 + 带洞墙身 + 出挑压顶 0.15——#8 座/身/顶 Verified + P2 双问横带直证〕+ 方形漏窗〔0.80 见方 #10 + 下框 1.30 人眼视平位 #11 + 外框凸出 0.06 + 直棂 5 条 0.05²@0.16（0.80/5 精确闭合）#14/#15〕+ 墙高 2.40 #1 主带上段障景全遮/墙厚 0.24「24 砌筑法」#6/墙长 4.0 #7 单片带中位偏上 + 高度链 0.30+1.95+0.15=2.40、X 4.12/Z 0.36 + 164 tri 两段合并 2 groups ≤1500 线〔墙面 140 + 横带 24〕+ 双卡〔default 白粉墙 #e8e6de + sesame-grey 芝麻灰 #8d908b——#29/#30 域 Verified 色值 Inferred D44 #7；墙变带不变（D44 #1 第七例——028.6 全石退化态后回归恒定横带结构色态）+ 跨卡几何恒等〕+ 谱系零新键 grain-fine ×2 直复用〔第六消费者；stone-course/砖缝新键/rock-grain/plain 四否决；facilityMaterials 维持 25〕+ scaleJitter 0 + 缺省单档 + minY=0 基座底贴地；Spec @1.0 终审 PASS 零修正项——34 锚）——字典序插入 asset_garden_rock < asset_garden_wall < asset_guard_booth（ga-r < ga-w < gu）
      'asset_guard_booth', // T028.2 岗亭（**建筑件域第二例——structure family 第二消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第二消费点**〔按组交集消费：Frame 全四字段 + Column 双字段 + 围护四组新增（Enclosure/Glazing/Door/Roofline）——廊架特有四组〔檩/格栅/坐凳/连接件〕不消费，转正/文件名归并归收口〕+ **有人值守语义首证**〔门 0.85×2.0 可入 + 内空净高 2.30 ≥2.1 站姿下限——窗带-视域对位，玻璃半透低配「空亭暗腔」不作室内建模〕+ 平面 2.0×1.5 双人值守档 + 372 tri 五段合并 5 groups + 双卡〔default 门卫银白 #c9ced4/police 警务蓝白 #2b4a75——**板变框玻不变** D44 #1 建筑件第二例〕）——字典序插入 asset_garden_rock < asset_guard_booth < asset_herb_coreopsis（ga < gu < he）
      'asset_herb_coreopsis', // T015.8 金鸡菊（**草本族第八成员——herb family 第八例·轻轨常轨第六例（D46）**·taxonomy herb 7→8：菊科 Asteraceae 项目新科第八位〔金鸡菊属首例——种界判据链防「金鸡菊」混称域混入〕+ **头状花序形态语言族内首例**〔朵级真比例头状复合花卡——花型第十七式「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵 48 深色层 + 总苞环 8 齿背衬 + 蕾-开 posHash 门 0.25〕+ **细葶多头高出株型**〔fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2× S1 双问直证〕+ 披针-匙形长柄叶 SDF 第八位〔aspect 6-10 族内叶形谱唯一空档填补〕+ **黄花色轴 herb 首例第八位**〔flowerGold 金黄舌片 + discBronze 深金盘心双色——crownBlossom 金黄花冠键 herb 首例登账〕+ M3 机位档第六消费成员 + 近帧 1m 大花端〔双卡 default 盛花 ∥ foliage 纯叶——葶系统全链路由关闭标准型连续第二例 presetSplitsGeometry；落叶宿根非全年有效——冬枯相 Constraints 记档〕）
      'asset_herb_cosmos', // T015.9 波斯菊（**草本族第九成员——herb family 第九例·轻轨常轨第七例（D46）**·taxonomy herb 8→9：**菊科 Asteraceae 同科第二成员**〔coreopsis 开科后第二位，科清单零新增——秋英属首例；种界判据链防「波斯菊/格桑花」混称域混入〕+ **头状双域卡第十七式第二消费者**〔朵级真比例头状复合花卡——coreopsis 单卡三域整卡承接 + 三调 population / 端部平截钝齿 / 盘心黄亮三差分〕+ **茎生体第二成员**〔fanCount 0 零值谱位第二例 + **scapeClosesAtAlt false 例外行第二例**——双层管语义：主茎骨架管 160 恒 ∥ 分枝生殖管随花序层关〕+ **多茎分枝株型**〔分枝管第二消费——头数公式 4×(1+1)=8〕+ **二回羽裂梳齿透空叶族内裂叶首例**〔aspect 语义重构首例〕+ **粉白 population 色轴第九位** + 一年生冬枯宿存轴第九点新谱位 + M8 机位档第三消费成员 + 近帧 1m 大花端〔双卡 default 盛花粉白花层 ∥ foliage 纯茎叶——花序层关闭 + 主茎管保留例外行第二例 presetSplitsGeometry；一年生营养体相非全年有效——Annual 霜杀 Constraints 记档〕）——字典序插入 asset_herb_coreopsis < asset_herb_cosmos < asset_herb_hemerocallis（c-o-r < c-o-s < h-e——cosmos 第三位 s 字头后于 coreopsis r 字头：herb 段内第二位）
      'asset_herb_hemerocallis', // T015.2 萱草（草本族第二成员——herb family 第二例·taxonomy 1→2：族内观花子域首例〔萱草族喇叭状朵级花卡 + 花葶高出叶丛上位着花 + 单生花序日开日谢株级统计态〕+ 百合科/阿福花科草本首例〔族内新科〕+ 带状弧曲叶 arch语言 + 橙黄花色轴新语言位〔net orange axis default 盛花 ∥ foliage 纯叶 presetSplitsGeometry〕+ 花卡跨域承接第二例〔朵级真比例花卡〕）
      'asset_herb_hosta', // T015.4 玉簪（**草本族第四成员——herb family 第四例·轻轨常轨第二例（D46）**·taxonomy herb 3→4：宽卵心形叶形谱第四端〔aspect 1.2-2.0 族内首个近等长宽宽叶端 + 柄叶二段 + spiral 叶序〕+ 高出型葶高域第二数据点 + 茎生叶回归 caulineLeafCount 2 + 纯总状零值谱位第二例 + **白花夜开盛花 herb 首例**〔014.10R 白短波吸收修首个强制消费 + crownBlossom 白花键第二例 + bloomOpenCount 夜开人口门 20/40 高比端〕〔双卡 default 夜开盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第四例 presetSplitsGeometry〕）
      'asset_herb_hylotelephium', // T015.6 八宝（**草本族第六成员——herb family 第六例·轻轨常轨第四例（D46）**·taxonomy herb 5→6：**茎生体构型族内首例**〔fan 缺位 fanCount 0 + 葶广义化承体——体量主体 = 茎 + 茎生叶的反转 + caulineLeafCount 12 大值首例对生十字〕+ 长圆肉质叶 SDF 谱位第五位〔aspect 1.3-3.5——hosta 宽卵近邻互证〕+ 蓝绿蜡被第六绿〔族内首个 B 通道抬升叶绿端〕+ **冷粉花色轴族内首例第六位**〔crownBlossom 冷粉花键 herb 第五例 + 粉谱位 herb 首例〕+ **平顶聚伞密簇着生谱第六型**〔1 序/茎 × 40 花点统计卡——花型第十五式·花点版首例〕+ 景天科首例〔项目内新科〕+ **花序层关闭型双卡·scapeClosesAtAlt 例外行族首例**〔茎管保留管面恒 200——管即骨架；presetSplitsGeometry〕+ 落叶宿根第六点〔foliage 非全年有效〕）
      'asset_herb_iris', // T015.1 鸢尾（**地被/草本族首成员——herb family 首例**·taxonomy herb 0→1 首消费者：草本株型首证〔叶扇丛+花葶结构语言——HerbShapeProfile 第四参考系〕+ 花卡跨域承接首证〔朵级真比例花卡 10cm + 垂瓣/旗瓣双层异姿态新语言位〕+ M3 草本机位档首定义 + 真比例大卡构型 LOD 草本候选带〔双卡 default 盛花 ∥ foliage 纯叶 presetSplitsGeometry〕）
      'asset_herb_miscanthus', // T015.7 芒草（**草本族第七成员——herb family 第七例·轻轨常轨第五例（D46）**·taxonomy herb 6→7：禾本科 Poaceae 项目新科第七位〔芒属首例〕+ **穗轴形态语言族内首例**〔序级真比例穗面卡——花型谱系第十六式「圆锥穗系羽穗卡」：1 序/秆顶生 × 6 秆整序大卡 + 穗双色 posHash 门（银白 0.65/粉紫 0.35 转色中期混生谱）〕+ **禾草双层株型族内首次显式**〔fan 密丛 96 卡最密端新高叶丛层 + 秆穗高出层——两层高差 ≥0.603m〕+ 长带状禾草叶 SDF 谱位第七位〔aspect 30-55〕+ 第八绿〔中绿-灰绿带粉霜〕+ **银白穗色轴族内首例第七位** + 体量族内最大端新高〔1.2-1.8m——跨成员差至 12×〕+ **M8 机位档谱系第二点**〔hem 后体量大一档〕+ 花建账跨族第十四例 + 果不建模第二十三例 + 落叶宿根第七点〔冬态保留 Constraints 记档〕+ **scapeClosesAtAlt true 标准型回归**〔hyl 例外行后——管面 default 300 ∥ foliage 0；presetSplitsGeometry〕）
      'asset_herb_ophiopogon', // T015.3 麦冬（**草本族第三成员——herb family 第三例·轻轨首例消费者 D46**·taxonomy herb 2→3：HerbShapeProfile 转正定稿纯消费第一例〔低出型葶高域〔葶藏叶下〕+ 裸葶 + 纯总状零值谱位三谱位 + 体量最小端〕+ **观果资产花不建模**〔nandina 同判跨族第二例〕+ **herb 族果卡线首例 + 跨族果卡线第二例**〔葶顶总状轴位钴蓝果点统计卡层〕+ 真钴蓝冠色行首键〔双卡 default 盛果 ∥ foliage 纯叶——葶系统全链路由关闭型第三例 presetSplitsGeometry〕）
      'asset_herb_zephyranthes', // T015.5 葱兰（**草本族第五成员——herb family 第五例·轻轨常轨第三例（D46）**·taxonomy herb 4→5：细线叶 terete 近圆柱截面第二数据点〔aspect 60-100 偏宽端 + 肉质厚叶刚度——风动相对摆幅族内最低端〕+ **单葶单花着生谱族内新端**〔solitary 1 花/葶——葶拓扑三零值最简 + 褐红总苞族内首个非绿苞片色锚〕+ **白花第二例**〔014.10R 白短波吸收修第二强制消费 + crownBlossom 白花键第三例 + 花型谱系第十四式离生六瓣星状碟形 + 净白花轴第二数据点〕+ 石蒜科首例〔族内新科——四源一致现代口径〕+ 近等高-微高出葶高域〔双卡 default 盛花 ∥ foliage 纯叶——葶系统全链路由关闭型第五例 presetSplitsGeometry；半常绿 foliage 全年有效〕）
      'asset_leisure_table',
      'asset_manhole',
      'asset_parasol',
      'asset_pedestrian_barrier',
      'asset_people_standing', // T026.2 行人/工作人员（**人物域首成员——people family 首例·character 大类程序化首消费者**：便装站立〔男 P50 1.678 锚〕+ 便装六卡 default 深藏青）
      'asset_people_walking', // T026.2 便装行走瞬间帧（女 P50 1.570 锚 + 走姿静止帧可信度判据测试锁）
      'asset_people_worker', // T026.2 工作人员（制服四卡 default 荧光黄绿 GB 20653 + 反光条）
      'asset_pergola', // T028.1 廊架（**建筑件域首例——architecture 大类首消费者 + structure family 首例**：ArchitectureShapeProfile 契约草案 23 字段 + 构件组合结构语言首证 + 与 T025 域界三线定档 + 木色卡双卡）——字典序插入 asset_people_worker < asset_pergola < asset_planter（peo < per < pla）
      'asset_pergola_corridor', // T028.5 花架连廊（**建筑件域第五例——structure family 第五消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第五消费点——合并形整体消费首证**〔首例廊架后第二个全形消费者：七组 22 字段全消费 + **檩层条件位首例真分支**〔hasPurlinLayer=true——purlinSpacing/Width/Height 三条件位补齐真实消费点〕+ 零新增组/字段——连廊特有读向全由既有组语义位移承载，组库维持十六组 50 字段〔第三/四/五消费者连续三例零新增〕〕+ **廊架构件语言直线复用**〔柱/梁/格栅截面谱同带同源复用；梁位谱位差 = 廊架通长主梁 ↔ 连廊每柱线横梁 + 纵梁三道贯通；形制分界 4 开间 10 柱总长 16.15 vs 廊架双开间 6 柱 6.50 像素级可读〕+ **长向连续通行语义**〔通行净高 3.2 ∈ 大尺度长廊档 3.0–3.5 中位——五例谱位链第五数据点；净通行带 2.4−0.15−2×0.40=1.45 ∈ 廊道净宽 1.2–1.5〕+ 尺寸定档〔廊宽 2.4/柱距 4.0〔连廊语境上探 4–6 vs 廊架 3.0 谱位差〕/开间 4〔多开间 ≥3 分界之上总长 16.0；上界 = 面数线定档每开间增量 ≈308 tri、5 开间外推 1752 超线——更长 = 散布多实例并置 or 合并档策略〕/坐憩带 0.40×0.42/出挑 0.15 同值檐口平齐〕+ 总高 3.645 双层链四段〔净高 3.2+梁 0.195+纵梁 0.15+格栅 0.10〕+ 1444 tri 两段合并 2 groups 合批档 ≤1500 线〔木面组 804 = 67 Box×12 + 金属组 640 = 20 螺栓×32〕+ 双卡 028.1 沿承〔default 红棕 #8a5a3a/carbonized 碳化棕 #5e3a28——无新卡证据不建卡；**木变栓不变**（D44 #1 建筑件第五例）+ 跨卡几何恒等（D44 #3）〕+ 谱系零新键双直复用〔timber-planed 廊架键直复用 + metal-brush-pole 廊架同值直复用——facilityMaterials 维持 24〕+ scaleJitter 0 显式〔长向连续净高/柱距/开间模数身份承重〕+ 缺省单档〔格栅/坐凳阵列合并档降档策略记模块头〕+ minY=0 柱脚贴地）——字典序插入 asset_pergola < asset_pergola_corridor < asset_planter（pergola 为 pergola_corridor 前缀短串在先；pe < pl）
      'asset_planter',
      'asset_power_cabinet', // T028.3 配电柜·户外景观型（**建筑件域第三例——structure family 第三消费者〔零值域扩〕+ ArchitectureShapeProfile 契约草案第三消费点**〔**组交集 + 字段级部分消费首证**：Body 三轴 + Enclosure 两字段 + Door 全组 + Roofline 两字段 + Louver 三字段 + **LouverBand/Signage 两新组**〔第三消费者真实消费触发创建〕；七组不消费——**clearHeight 不消费 = 无通行/无入驻净空谱位分化承重**〔廊架通行 ↔ 岗亭值守 ↔ 配电柜检修操作面〕〕+ **金属语言主调首证**〔域内首例全金属基调面——廊架木主调/岗亭金属框架+玻璃围护之后〕+ **设备大件域界对照成员**〔与 T025 批 C 设备小件同场对照——三线判据核对落档不重裁〕+ 户外落地独立柜〔总高 1.96 = 基座 0.25〔GB 50054 室外 ≥0.2 强条〕+ 柜体 1.65 + 檐板 0.06；柜体 0.70×1.65×0.40〕+ 216 tri 六层合并 6 groups 合批档 + 双卡〔default 电气灰 #c5c7c4〔RAL 7035〕/teal-green 青绿 #2dbea5——**板变色带/框架/警示件不变** D44 #1〕+ 谱系直复用三键零新键〔paint-matte-fade/grain-fine ×2 槽/metal-brush-pole——警示黄/牌面白 plain 不注入〕+ scaleJitter 0 显式〔产品定型谱身份承重〕）——字典序插入 asset_planter < asset_power_cabinet < asset_road_barrier（pl < po < r）
      'asset_road_barrier',
      'asset_rockery', // T027.6 假山叠石（自然小物第六例——组景构筑轴·natural-prop family 第六消费者〔零契约层零扩〕：**多石复合结构语言域内首例**〔真几何分块叠压错缝 3–4 层 + 缝宽 1–6cm + 靠压真贯〕+ **第六种 minY 语义「整体拉底」**〔连续埋置基底——六例唯一多石共享〕+ 双新键 rockery-grain/rockery-moss〔rock-grain 直复用否决〔u 缝场语义帧等缝距轮廓环——帧域第三次检验〕+ **苔覆位第五数据点石缝富集带**〕+ 黄石单谱位〔湖石孔洞通透维持 027.1 太湖石条件位〕+ 手放置主景件零 yaw 契约）——字典序插入 asset_road_barrier < asset_rockery < asset_sedan（roa < roc < sed）
      'asset_sedan',
      'asset_seedstack',
      'asset_shrub_camellia', // T014.8 山茶（灌木族第八成员——shrub family 第八例·taxonomy 7→8：族内观花子域第四例〔卡序惯例纯消费第二例〕+ 山茶科灌木首例〔第八科〕+ 冬春花轴首例〔花期轴第四式〕+ 常绿朵级大花首例·族内最大花档〔6–10cm 真比例上端〕+ 贴枝近无梗挂点第三式 + 单瓣 6(±1) 瓣定档〔双卡 default 盛花 ∥ foliage 无花 presetSplitsGeometry〕）
      'asset_shrub_cercis', // T014.9 紫荆（灌木族第九成员——shrub family 第九例·taxonomy 8→9：族内观花子域第五例〔卡序惯例纯消费第三例〕+ 豆科灌木首例〔第九科〕+ 早春花轴首例〔花期轴第五式〕+ 干生花挂点首例〔挂点第五式〕+ 先花后叶时序首例〔减载型双卡 default 裸枝满花 ∥ foliage 无花 presetSplitsGeometry〕+ 心形全缘近圆叶轮廓 + 族内最小花档束级统计卡）
      'asset_shrub_euonymus', // T014.1 冬青卫矛（灌木族首成员——shrub family 首例·taxonomy 0→1 首消费者：多干丛生 + 近地面密生 + 修剪双形消费语义〔default 自然圆丛 ∥ clipped 修剪几何球 presetSplitsGeometry〕+ aurea/albo 材质级变体卡）
      'asset_shrub_gardenia', // T014.10 栀子（灌木族第十成员——shrub family 第十例·taxonomy 9→10：族内观花子域第六例〔卡序惯例第六例——常绿花叶同放〕+ 茜草科灌木首例〔第十科〕+ 观花子域白花首例 + 初夏花轴首例〔花期轴第六式 5–7 月〕+ 观花侧白→乳黄转色首例〔花卡人口层时序场〕+ 枝顶单生挂点首例〔挂点第六式·朵人恒 1〕+ 高脚碟 6 裂旋转花型新语言 + 对列卡第三例〔双卡 default 盛花 ∥ foliage 无花 presetSplitsGeometry——置换守恒型〕）
      'asset_shrub_hibiscus', // T014.5 木槿（灌木族第五成员——shrub family 第五例·taxonomy 4→5：族内观花子域首例〔朵级腋生花卡 5–8cm 真比例直绘〕+ 落叶灌木首例 + 夏花轴灌木首例 + 菱形 3 裂新叶形〔双卡 default 盛花 ∥ foliage 无花 presetSplitsGeometry〕）
      'asset_shrub_nandina', // T014.4 南天竹（灌木族第四成员——shrub family 第四例·taxonomy 3→4：cane 型直立窄幅丛生 + 复叶整叶卡族内首例 + autumn 红叶红果同窗卡〔presetSplitsGeometry〕+ 果卡线开线首例〔红果 Showy 经冬不落〕）
      'asset_shrub_nerium', // T014.12 夹竹桃（灌木族第十二成员——shrub 第十二例：族内观花子域第八例〔朵级真比例花卡第六例·带下端贴边档 3–3.8cm 近 1:1 + 漏斗长筒 + 副花冠喉部弱表达位——花型谱系第十式〕+ 夹竹桃科灌木首例〔族内第十二科——项目级新科〕+ 单种属 + 窄披针叶形首例〔族内最窄单叶 aspect 4.4–6.4〕+ 轮生叶序首例〔叶序三态族内首次集齐——对列卡语言轮生改写，hibiscus 互生改写同型第二种〕+ 连续花轴第二例〔「花期几乎全年，夏秋为最盛」株级统计态〕+ 常绿观花第二例〔山茶后〕+ 果不建模第十三例〔「栽培很少结果」物理缺席强否决〕）——字典序插入 shrub_nandina < shrub_nerium < shrub_pittosporum
      'asset_shrub_pittosporum', // T014.2 海桐（灌木族第二成员——shrub family 第二例·taxonomy 1→2：多干丛生 + 灌木族首例观花常绿灌木〔blossom 花位置换 presetSplitsGeometry〕+ variegata 银边材质级变体卡）
      'asset_shrub_rhododendron', // T014.7 杜鹃（灌木族第七成员——shrub family 第七例·taxonomy 6→7：族内观花子域第三例〔惯例首个纯消费验证〕+ 杜鹃花科首例 + 春花轴首例〔合瓣漏斗朵级花卡 3.5–6cm 真比例第三例 + 上瓣深红斑 + 蕊环 10 药点〕+ 花海承载语义〔远读 crownBlossom 冠色行〕+ 外冠壳路由 q≥0.72 校准〔双卡 default 盛花 ∥ foliage 无花 presetSplitsGeometry〕）
      'asset_shrub_rosa', // T014.6 月季（灌木族第六成员——shrub family 第六例·taxonomy 5→6：族内观花子域第二例〔朵级半重瓣花卡 4–5cm 真比例第二例 + 连续花期「月月红」〕+ 蔷薇科灌木首例 + 奇数羽状复叶族内第二例〔双卡 default 盛花 ∥ foliage 无花——卡序反转第二例 presetSplitsGeometry〕）
      'asset_shrub_syringa', // T014.11 紫丁香（灌木族第十一成员——shrub 第十一例：族内观花子域第七例〔圆锥序卡第三消费者——1 卡 = 1 序统计档 + cos4θ 4 裂瓣基数灌木族首例 + 蕾-开-末色变链序内 tl 蕾顶富集〕+ 木犀科灌木首例〔族内第十一科〕+ 紫花色谱位〔首蓝紫主导〕+ 侧芽大序挂点第七式 + 对列卡第四例〔sub-1.0 宽>长单叶卡〕+ 契约纯消费第九例）——字典序插入 shrub_rosa < shrub_syringa < shrub_viburnum
      'asset_shrub_viburnum', // T014.3 珊瑚树（灌木族第三成员——shrub family 第三例·taxonomy 2→3：多干丛生 + 荚蒾属首例 + 3–6m 大体量宽幅首例〔双卡 blossom = L4 满门圆锥序 + 裸枝内浓外稀 presetSplitsGeometry〕+ 对生大叶对列卡同语言第二成员 + 果不建模〔Non-showy 权威〕）
      'asset_shuttle', // T026.3 园区电动接驳车（**车辆批二·automobile family 第二例**：单厢构型〔机舱段退化 10% + 整圈透明侧窗带——窗带内米色座椅色块低模表达〕+ 高/轮径 ≈4.0 高顶锚 + 窄体 1.49 独立特征位 + 三卡〔白主 + 青绿/明黄〕1918 tri + vehicleFamilyHarness 第二消费者〔D49 #2〕）
      'asset_speedbump',
      'asset_stepping_stone', // T027.5 汀步石（自然小物第五例——园路铺装功能轴·natural-prop family 第五消费者〔零扩〕·散布消费最强候选：人机工程锚全 Verified〔中心距 45–70 常用 55–65/净缝 10–30/进深 30–50/厚 5–8/厚径 1:5–1:8〕+ 形态谱双形制 size:6〔自然劈裂块石 ∥ 规则方板/圆墩〕+ 第五种 minY 语义「功能踏面」〔maxY=出露高 + minY=−(厚−出露) + 水平度强条——MIN_Y_RATIO_OVERRIDES 例外首例〕+ 027.1「共骨架」预判复核否决〔真共享层=rock-grain 材质语言〕+ 双新键 stepping-grain/stepping-moss〔苔覆位第四数据点踩踏排除带〕）——字典序插入 asset_speedbump < asset_stepping_stone < asset_suv（s-p-e < s-t-e < s-u）
      'asset_suv', // T026.3 中型 SUV（**车辆批二·automobile family 第三例**：中型 SUV 带内取值 + 高/轮径 2.30 谱位上移段 + 两厢尾门三段比 21:62:17 + 下体黑色塑料包边身份辅锚 + 车顶行李架双轨 + 六卡〔白主 + 黑/灰/银/红/蓝〕2648 tri + vehicleFamilyHarness 第三消费者〔D49 #2〕）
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
      'asset_tree_osmanthus', // T013.8 桂花（花木族第八成员·§3 原批末位——木犀科首例 + 秋花轴首例 + 常绿花木首例 + 腋生簇布局第四式 + 香花视觉代理 + 谱系链第九点淡黄-金黄系首例）
      'asset_tree_persica',
      'asset_tree_platanus',
      'asset_tree_salix',
      'asset_tree_sophora',
      'asset_tree_spectabilis',
      'asset_tree_stump', // T027.2 自然小物第二例——树桩（**natural-prop family 第二消费者〔零扩〕**：size:6 多槽形态谱 + 径裂真几何 V 槽 ≤1/3 柱径锚 + 皮引用 broadleaf camphor 第 3 语言 + 双卡皮相〔default 新鲜/decayed 腐朽〕+ stump-bark/-decayed/-face 三新配方〔木质语言域〕+ 埋深沿 027.1 双域）——字典序插入 asset_tree_spectabilis < asset_tree_stump < asset_tree_triadica（s-p < s-t < t-r）
      'asset_tree_triadica',
      'asset_tree_yedoensis',
      'asset_tree_zelkova',
      'asset_truck', // T026.3 厢式轻卡（**车辆批二·automobile family 第四例**：两段剪影〔低驾驶室 loft + 高厢体矩形大面件肩线台阶〕+ 奥铃公告级锚直用互恰自洽〔长 5995/宽 2150/高 2900/轴距 3360〕+ 厢长/车长 69.5% 公告锚 + 后轴双胎加宽单轮表现 + 厢体恒白独立分层组不入卡 + 三卡〔白主 + 蓝/绿驾驶室〕1702 tri + vehicleFamilyHarness 第四消费者〔D49 #2〕）
      'asset_wheelstop',
      'asset_hydrant',
      'asset_parkbench',
      'asset_signpost',
      'asset_streetlamp',
      'asset_trashbin',
      'asset_testmock_pavilion',
    ]);
    facade.dispose();
  });
});

describe('openScene / saveScene', () => {
  it('openScene 全量替换：对象/图层/环境/场景 id·name；清历史与选中；再次保存一致', () => {
    const facade = createEditor(null);
    // 先制造脏状态
    const stray = makeObject('region');
    importElements(facade, [stray]);
    facade.selection.select(stray.id);
    expect(facade.history.canUndo()).toBe(true);

    // 构造外部场景文件
    const incoming = createDefaultSceneData('来自文件');
    incoming.environment = { preset: 'tech' };
    const obj = makeObject('region', { layerId: incoming.layers[0].id, name: '文件区域' });
    incoming.objects.push(obj);
    const json = new SceneSerializer().serialize(incoming);
    const parsed = new SceneSerializer().deserialize(json);

    facade.openScene(parsed);
    expect(facade.scene.getObjects().map((o) => o.name)).toEqual(['文件区域']);
    expect(facade.scene.getLayers().map((l) => l.id)).toEqual(incoming.layers.map((l) => l.id));
    expect(facade.scene.getLayer(incoming.layers[0].id)!.objectIds).toEqual([obj.id]);
    expect(facade.history.canUndo()).toBe(false);
    expect(facade.history.canRedo()).toBe(false);
    expect(facade.selection.getSelectedIds()).toEqual([]);

    const saved = JSON.parse(facade.saveScene()) as SceneData;
    expect(saved.id).toBe(incoming.id);
    expect(saved.name).toBe('来自文件');
    expect(saved.environment).toEqual({ preset: 'tech' });
    expect(saved.objects).toHaveLength(1);
    expect(new SceneSerializer().deserialize(facade.saveScene())).toEqual(saved);
    facade.dispose();
  });

  it('saveScene 产物与调用方数据不共享引用（后续修改不回写文件字符串）', () => {
    const facade = createEditor(null);
    const first = facade.saveScene();
    importElements(facade, [makeElement()]);
    expect(facade.saveScene()).not.toBe(first);
    expect(JSON.parse(first).objects).toEqual([]);
    facade.dispose();
  });

  it('诊断渲染档（T8.4 明确不做 #4）：会话级视口态不入场景文件——保存剥离 renderMode，重开回退 shaded；常规三态照旧往返', () => {
    const facade = createEditor(null);
    // 诊断三档：保存产物剥离 renderMode 键（JSON.stringify 自然丢弃 undefined）
    for (const mode of ['clay', 'normals', 'islands'] as const) {
      facade.setEnvironment({ ...facade.getEnvironment(), renderMode: mode });
      expect(facade.getEnvironment().renderMode).toBe(mode); // 会话态保留（视口当前诊断档）
      const saved = JSON.parse(facade.saveScene()) as SceneData;
      expect(saved.environment.renderMode).toBeUndefined();
      // 反序列化 → 归一回退 shaded
      const reopened = new SceneSerializer().deserialize(facade.saveScene());
      expect(coerceRenderMode(reopened.environment.renderMode)).toBe('shaded');
    }
    // 常规三态：照旧随场景文件往返
    for (const mode of ['shaded', 'wireframe', 'xray'] as const) {
      facade.setEnvironment({ ...facade.getEnvironment(), renderMode: mode });
      const reopened = new SceneSerializer().deserialize(facade.saveScene());
      expect(coerceRenderMode(reopened.environment.renderMode)).toBe(mode);
    }
    facade.dispose();
  });
});

describe('dispose（StrictMode 双挂载安全）', () => {
  it('dispose 幂等：重复调用不抛错', () => {
    const facade = createEditor(null);
    facade.dispose();
    expect(() => facade.dispose()).not.toThrow();
  });

  it('A→dispose(A)→B 序列（模拟 dev 下 StrictMode 双挂载）：B 完整可用，A 的销毁不殃及 B', () => {
    // 先建 A 并制造脏状态（有对象、有历史），随后彻底销毁
    const busA = new EventBus();
    const a = createEditor(null, { eventBus: busA });
    importElements(a, [makeElement()]);
    expect(a.scene.getObjects()).toHaveLength(1);
    a.dispose();
    a.dispose(); // 幂等

    // B 是全新装配：注册表/历史/选中/保存全部独立且功能完好
    const busB = new EventBus();
    const b = createEditor(null, { eventBus: busB });
    expect(b.scene.getObjects()).toHaveLength(0); // 不残留 A 的对象
    expect(b.history.canUndo()).toBe(false);

    const drawn = makeElement();
    expect(importElements(b, [drawn])).toBe(true);
    b.selection.select(drawn.id);
    expect(b.selection.getSelectedIds()).toEqual([drawn.id]);
    expect(JSON.parse(b.saveScene()).objects).toHaveLength(1);
    b.dispose();
  });
});

describe('对象消失清选中联动（T4.1 B2：组合根订阅 object:removed）', () => {
  /** 制造一个已入场景并选中的对象，返回其 id */
  function selectedObject(facade: ReturnType<typeof createEditor>): ID {
    const obj = makeObject('region');
    importElements(facade, [obj]);
    const id = facade.scene.getObjects()[0].id;
    facade.selection.select(id);
    expect(facade.selection.getSelectedIds()).toEqual([id]);
    return id;
  }

  it('裸 removeObject（非命令路径）→ 选中集同步清除 + 发 selection:changed（事件级断言）', () => {
    const eventBus = new EventBus();
    const facade = createEditor(null, { eventBus });
    const events: ID[][] = [];
    eventBus.on('selection:changed', (p) => events.push([...p.selectedIds]));

    const id = selectedObject(facade);
    facade.scene.removeObject(id); // 不经命令的移除路径（此前选中残留的缺口）

    expect(facade.selection.getSelectedIds()).toEqual([]);
    expect(events.at(-1)).toEqual([]); // store 桥据此回「未选中」
    facade.dispose();
  });

  it('撤销创建（history.undo → CreateObjectCommand.undo 移除对象）→ 选中集不含消失 id', () => {
    const facade = createEditor(null);
    selectedObject(facade);
    expect(facade.history.undo()).toBe(true);
    expect(facade.scene.getObjects()).toEqual([]);
    expect(facade.selection.getSelectedIds()).toEqual([]);
    facade.dispose();
  });

  it('多选时仅移除消失者，其余选中保留', () => {
    const facade = createEditor(null);
    const first = makeObject('region');
    const second = makeObject('model');
    importElements(facade, [first, second]);
    const ids = facade.scene.getObjects().map((o) => o.id);
    facade.selection.selectMany(ids);
    facade.scene.removeObject(ids[0]);
    expect(facade.selection.getSelectedIds()).toEqual([ids[1]]);
    facade.dispose();
  });

  it('未选中对象的移除 → 不发 selection:changed（无抖动）', () => {
    const eventBus = new EventBus();
    const facade = createEditor(null, { eventBus });
    let changed = 0;
    eventBus.on('selection:changed', () => {
      changed += 1;
    });
    importElements(facade, [makeObject('region')]);
    const id = facade.scene.getObjects()[0].id;
    facade.scene.removeObject(id); // 从未选中
    expect(changed).toBe(0);
    facade.dispose();
  });

  it('openScene 既有 selection.clear() 语义不回归（clear 不逐对象发事件，联动不干扰）', () => {
    const facade = createEditor(null);
    selectedObject(facade);
    facade.openScene(createDefaultSceneData('新场景'));
    expect(facade.selection.getSelectedIds()).toEqual([]);
    expect(facade.scene.getObjects()).toEqual([]);
    facade.dispose();
  });

  it('dispose 后订阅成对退订：裸移除不再清选中', () => {
    const facade = createEditor(null);
    const id = selectedObject(facade);
    facade.dispose();
    facade.scene.removeObject(id); // 订阅已随 dispose 移除
    expect(facade.selection.getSelectedIds()).toEqual([id]);
  });

  it('store 桥联动：object:removed → selection:changed → useEditorStore.selectedIds 回空（组件零改动）', async () => {
    const { useEditorStore } = await import('../../src/ui/store');
    const eventBus = new EventBus();
    const facade = createEditor(null, { eventBus });
    const detach = useEditorStore.getState().attach(facade, eventBus);

    const id = selectedObject(facade);
    expect(useEditorStore.getState().selectedIds).toEqual([id]);
    facade.scene.removeObject(id);
    expect(useEditorStore.getState().selectedIds).toEqual([]); // 属性面板数据源随之回「未选中」

    detach();
    facade.dispose();
  });
});

describe('无头 camera 空桩（T4.1 B3：NOOP Port 补 getMode）', () => {
  it('getMode 缺省返回 perspective；绘制工具激活/退出全程不抛错', () => {
    const facade = createEditor(null); // 无 Renderer 且未注入 ports → NOOP camera
    expect(facade.camera.getMode()).toBe('perspective');
    expect(() => {
      facade.tools.activate('draw-point', { shape: 'point' });
      facade.tools.deactivate();
    }).not.toThrow();
    facade.dispose();
  });
});

describe('无头 setMinimapVisible 空桩（T7.7：EditorHandle 超集小地图开关）', () => {
  it('无 Renderer 时安全 no-op 不抛错（浏览器形态接线归 GUI 验收 T7.8）', () => {
    const facade = createEditor(null);
    expect(typeof facade.setMinimapVisible).toBe('function');
    expect(() => facade.setMinimapVisible(false)).not.toThrow();
    expect(() => facade.setMinimapVisible(true)).not.toThrow();
    facade.dispose();
  });
});

// ── T018.4 __sky DEV 调参守卫 ──────────────────────────────

/** 调用记录型端口桩（结构代理测试：__sky 逻辑只做委托/守卫，不含渲染逻辑） */
function makeStubPort(): SkyTuningPort & { calls: string[] } {
  const calls: string[] = [];
  const atmosphere: SkyAtmosphereParams = {
    turbidity: 3,
    rayleigh: 1.2,
    mieCoefficient: 0.005,
    mieDirectionalG: 0.8,
    cloudCoverage: 0.35,
    cloudDensity: 0.4,
    cloudElevation: 0.5,
    cloudScale: 0.0002,
  };
  const params: SkyTuningParams = {
    atmosphere,
    sun: { elevationDeg: 50.2, azimuthDeg: 53.1 },
    displayIntensity: 1,
    iblIntensity: 1,
    preset: 'day',
  };
  const stats: PmremStats = { baked: 1, retired: 0, owned: 1, live: 1 };
  return {
    calls,
    patchAtmosphere: (patch) => {
      calls.push(`patch:${Object.keys(patch).join(',')}`);
    },
    setSunAngles: (elevationDeg, azimuthDeg) => {
      calls.push(`sun:${elevationDeg},${azimuthDeg}`);
    },
    setIblIntensity: (value) => {
      calls.push(`ibl:${value}`);
    },
    setDisplayIntensity: (value) => {
      calls.push(`display:${value}`);
    },
    rebake: () => {
      calls.push('rebake');
    },
    params: () => params,
    pmremStats: () => stats,
  };
}

describe('__sky DEV 调参守卫（T018.4：createSkyDevHandle 结构代理）', () => {
  it('sky 模式：mode 读数 sky + 全方法委托端口（读写转发零逻辑）', () => {
    const stub = makeStubPort();
    let current: SkyTuningPort | null = stub;
    const handle = createSkyDevHandle(() => current);
    expect(handle.mode).toBe('sky');
    handle.patchAtmosphere({ turbidity: 5, cloudCoverage: 0.6 });
    handle.setSunAngles(30, 200);
    handle.setIblIntensity(0.7);
    handle.setDisplayIntensity(0.4);
    handle.rebake();
    expect(stub.calls).toEqual(['patch:turbidity,cloudCoverage', 'sun:30,200', 'ibl:0.7', 'display:0.4', 'rebake']);
    expect(handle.params()).toBe(stub.params()); // 委托同端口（引用透传）
    expect(handle.pmremStats()).toEqual({ baked: 1, retired: 0, owned: 1, live: 1 });
  });

  it('legacy 模式（端口 null）：mode 读数 legacy + 写入口显式抛错（D29.5）+ 读口径返回 null', () => {
    const handle = createSkyDevHandle(() => null);
    expect(handle.mode).toBe('legacy'); // 如实报（fallback 态无 DEV 调参）
    expect(handle.params()).toBeNull();
    expect(handle.pmremStats()).toBeNull();
    for (const write of [
      () => handle.patchAtmosphere({ turbidity: 1 }),
      () => handle.setSunAngles(1, 1),
      () => handle.setIblIntensity(1),
      () => handle.setDisplayIntensity(1),
      () => handle.rebake(),
    ]) {
      expect(write).toThrow(/legacy\/fallback 环境无 DEV 调参端口/);
    }
  });

  it('mode live 读：端口随预设切换/事务降级换届时读数如实切换', () => {
    const stub = makeStubPort();
    let current: SkyTuningPort | null = stub;
    const handle = createSkyDevHandle(() => current);
    expect(handle.mode).toBe('sky');
    current = null; // 模拟 clearEnvironment / legacy 降级（Renderer.skyTuning 置 null）
    expect(handle.mode).toBe('legacy');
    current = makeStubPort(); // 模拟下次 applyEnvironment sky 模式（fallback 不粘死）
    expect(handle.mode).toBe('sky');
  });

  it('接口结构断言：键集恰为约定读后面且无 cloudSpeed（D29.11 动态云入口不暴露）', () => {
    const handle: SkyDevHandle = createSkyDevHandle(() => makeStubPort());
    const keys = Object.keys(handle);
    expect(keys).toEqual([
      'mode',
      'params',
      'pmremStats',
      'patchAtmosphere',
      'setSunAngles',
      'setIblIntensity',
      'setDisplayIntensity',
      'rebake',
    ]);
    expect(keys).not.toContain('cloudSpeed');
    expect('cloudSpeed' in handle).toBe(false);
  });
});

describe('__sky window 装配/卸载守卫（源码结构断言——无头测试无 Renderer 不挂）', () => {
  // 源码归一化（仓库文件为 CRLF——多行精确匹配前统一换行符）
  const source = bootstrapSource.replace(/\r\n/g, '\n');

  it('装配：import.meta.env.DEV + renderer 双守卫内挂 window.__sky（生产零痕迹）', () => {
    expect(source).toContain(
      'if (import.meta.env.DEV && renderer && typeof window !== \'undefined\') {\n' +
        '    skyDev = createSkyDevHandle(() => renderer.skyTuning);\n' +
        '    window.__sky = skyDev;\n' +
        '  }',
    );
  });

  it('卸载：dispose 成对 delete window.__sky（StrictMode 双挂载先卸不拆后挂）', () => {
    expect(source).toContain('window.__sky === skyDev');
    expect(source).toContain('delete window.__sky');
  });

  it('Window 槽类型声明 + 无头 createEditor 零 __sky 副作用', () => {
    expect(source).toContain('__sky?: SkyDevHandle;');
    const facade = createEditor(null); // 无 Renderer：守卫不挂（无头口径）
    expect(facade).toBeDefined();
    if (typeof window !== 'undefined') {
      expect(window.__sky).toBeUndefined(); // node 环境本断言 vacuous，浏览器/env 环境生效
    }
    facade.dispose();
  });
});

/** 各命令工厂的最小合法数据（仅用于构造可行性断言，不执行） */
function minimalCommandData(type: string): unknown {
  const obj = {
    id: 'region_1',
    type: 'region',
    name: 'r',
    parentId: null,
    layerId: null,
    visible: true,
    locked: false,
    transform: { position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 }, scale: { x: 1, y: 1, z: 1 } },
    properties: {},
  };
  const regionExtras = {
    shape: { type: 'point', points: [], baseHeight: 0, closed: false },
    semantic: { type: 'unclassified', properties: {} },
    style: { presetId: 'default_solid', overrides: {} },
  };
  const region = { ...obj, ...regionExtras };
  switch (type) {
    case 'CreateObjectCommand':
      return { object: region };
    case 'DeleteObjectCommand':
      return { objectId: 'region_1' };
    case 'TransformCommand':
      return { objectId: 'region_1', before: obj.transform, after: obj.transform };
    case 'ChangePropertyCommand':
      return { objectId: 'region_1', patch: {} };
    case 'ChangeLayerCommand':
      return { objectId: 'region_1', layerId: null };
    case 'BatchCommand':
      return { commands: [] };
    case 'UpdateObjectCommand':
      return { objectId: 'region_1', patch: {} };
    case 'UpdateLayerCommand':
      return { layerId: 'layer_1', patch: {} };
    case 'ChangeShapeCommand':
      return { objectId: 'region_1', shape: regionExtras.shape };
    case 'ChangeSemanticCommand':
      return { objectId: 'region_1', semantic: regionExtras.semantic };
    case 'ChangePresetCommand':
      return { objectId: 'region_1', style: regionExtras.style };
    default:
      return {};
  }
}
