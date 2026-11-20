import { describe, expect, it } from 'vitest';
import { buildSceneTree, PROJECT_BASE_NODE_ID, REFERENCE_IMAGE_NODE_ID } from '../../src/domain/sceneTree';
import { createDefaultProject, type ParkProject, type ReferenceImage } from '../../src/domain/project';

function baseReference(): ReferenceImage {
  return {
    dataUrl: 'data:image/png;base64,fixture', name: 'site.png', aspectRatio: 4 / 3,
    position: [0, 0], rotation: 0, scale: 1, opacity: 0.55, visible: true, locked: true,
  };
}

function sampleProject(): ParkProject {
  const project = createDefaultProject('scene-tree-test');
  project.regions.push({
    id: 'region-1', kind: 'region', name: '入口花境',
    outline: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 3 }],
    category: 'flowerbed', preset: 'natural-mixed',
    params: { density: 1, height: 0.3 }, seed: 7, layerId: 'layer-regions',
  });
  project.paths.push({
    id: 'path-1', kind: 'path', points: [{ x: 0, y: 0 }, { x: 10, y: 0 }],
    category: 'road', preset: 'permeable-brick', params: { width: 3 }, seed: 8, layerId: 'layer-paths',
  });
  project.assets.push({
    id: 'asset-1', kind: 'asset', assetId: 'camphor', name: '香樟', preset: 'default',
    seed: 9, layerId: 'layer-assets', position: [1, 0, 2], rotationY: 0, scale: 1,
  });
  project.referenceImage = baseReference();
  return project;
}

describe('buildSceneTree', () => {
  it('空项目只含项目底座与五个图层分组，图层分组无子节点', () => {
    const nodes = buildSceneTree(createDefaultProject('empty'));
    expect(nodes.map((node) => node.kind)).toEqual([
      'project-base', 'layer', 'layer', 'layer', 'layer', 'layer',
    ]);
    const layerGroups = nodes.filter((node) => node.kind === 'layer');
    expect(layerGroups.map((node) => node.id)).toEqual([
      'layer-ground', 'layer-regions', 'layer-paths', 'layer-assets', 'layer-reference',
    ]);
    for (const group of layerGroups) {
      expect(group.children).toEqual([]);
    }
  });

  it('项目底座为固定节点，随地面图层反映有效显示状态', () => {
    const project = createDefaultProject('base');
    const base = buildSceneTree(project).find((node) => node.id === PROJECT_BASE_NODE_ID);
    expect(base).toMatchObject({
      kind: 'project-base', id: PROJECT_BASE_NODE_ID, name: '项目底座',
      layerId: 'layer-ground', visible: true,
    });
    const groundIndex = project.layers.findIndex((layer) => layer.id === 'layer-ground');
    project.layers[groundIndex]!.visible = false;
    expect(buildSceneTree(project).find((node) => node.id === PROJECT_BASE_NODE_ID)?.visible)
      .toBe(false);
  });

  it('区域/路径/独立资产分别归入所属图层分组且节点带 kind/id/name/layerId/visible', () => {
    const nodes = buildSceneTree(sampleProject());
    const byId = new Map(nodes.map((node) => [node.id, node]));
    expect(byId.get('layer-regions')?.children).toEqual([{
      kind: 'region', id: 'region-1', name: '入口花境', layerId: 'layer-regions', visible: true,
    }]);
    const pathNode = byId.get('layer-paths')?.children?.[0];
    expect(pathNode).toMatchObject({ kind: 'path', id: 'path-1', layerId: 'layer-paths', visible: true });
    expect(typeof pathNode?.name).toBe('string');
    expect(byId.get('layer-assets')?.children).toEqual([{
      kind: 'asset', id: 'asset-1', name: '香樟', layerId: 'layer-assets', visible: true,
    }]);
  });

  it('图层隐藏时分组节点与其下对象节点一律不可见（显隐唯一权威入口为图层开关）', () => {
    const project = sampleProject();
    const regionsIndex = project.layers.findIndex((layer) => layer.id === 'layer-regions');
    project.layers[regionsIndex]!.visible = false;
    const group = buildSceneTree(project).find((node) => node.id === 'layer-regions');
    expect(group?.visible).toBe(false);
    expect(group?.children?.[0]?.visible).toBe(false);
  });

  it('参考底图为参考图层下单一节点，visible 反映 reference.visible && 图层有效态', () => {
    const project = sampleProject();
    const referenceLayerIndex = project.layers.findIndex((layer) => layer.id === 'layer-reference');
    project.layers[referenceLayerIndex]!.visible = true;
    const referenceNode = () => buildSceneTree(project)
      .find((node) => node.id === 'layer-reference')?.children ?? [];
    expect(referenceNode()).toEqual([{
      kind: 'reference-image', id: REFERENCE_IMAGE_NODE_ID, name: 'site.png',
      layerId: 'layer-reference', visible: true,
    }]);

    project.referenceImage!.visible = false;
    expect(referenceNode()[0]).toMatchObject({ visible: false });

    project.referenceImage!.visible = true;
    expect(referenceNode()[0]).toMatchObject({ visible: true });
    project.layers[referenceLayerIndex]!.visible = false;
    expect(referenceNode()[0]).toMatchObject({ visible: false });
  });

  it('未导入底图时参考图层分组下无底图节点', () => {
    const project = sampleProject();
    project.referenceImage = null;
    const group = buildSceneTree(project).find((node) => node.id === 'layer-reference');
    expect(group?.children).toEqual([]);
  });

  it('同输入恒等输出（纯推导）', () => {
    const project = sampleProject();
    expect(buildSceneTree(project)).toEqual(buildSceneTree(project));
  });
});
