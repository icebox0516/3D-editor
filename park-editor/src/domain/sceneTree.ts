import { REFERENCE_LAYER_ID, type ParkProject } from './project';

/** 场景树节点类型：项目底座固定节点、图层分组、各分组下的设计对象与参考底图。 */
export type SceneTreeNodeKind =
  | 'project-base'
  | 'layer'
  | 'region'
  | 'path'
  | 'asset'
  | 'reference-image';

/** 项目底座固定节点 id（场地/地面/环境骨架，不在删除出口内）。 */
export const PROJECT_BASE_NODE_ID = 'project-base';
/** 参考底图单一节点 id：沿用既有 ReferenceImage 项目数据，不新增业务对象。 */
export const REFERENCE_IMAGE_NODE_ID = 'reference-image';

export interface SceneTreeNode {
  kind: SceneTreeNodeKind;
  id: string;
  name: string;
  layerId: string;
  /**
   * 有效显示状态：对象级不设独立显隐开关，一律由所属图层开关决定；
   * 参考底图再叠加自身 visible（reference.visible && 图层.visible）。
   */
  visible: boolean;
  children?: SceneTreeNode[];
}

/**
 * 场景树纯推导（计划 Task 1）：从设计源项目推导对象级场景树——
 * 项目底座（固定节点）＋五个图层分组，各分组下挂其区域/路径/独立资产/参考底图节点。
 * 同输入恒等输出，不持有任何状态。
 */
export function buildSceneTree(project: ParkProject): SceneTreeNode[] {
  const layerVisible = (layerId: string): boolean =>
    project.layers.find((layer) => layer.id === layerId)?.visible ?? false;

  const regionNodes = project.regions.map((region) => ({
    kind: 'region' as const,
    id: region.id,
    name: region.name,
    layerId: region.layerId,
    visible: layerVisible(region.layerId),
  }));

  // 路径节点按类别命名并按类别内序号计数（Task 7 起路径不再只有道路）。
  const pathCounters = new Map<string, number>();
  const pathNodes = project.paths.map((path) => {
    const label = path.category === 'wall' ? '围墙' : path.category === 'hedge' ? '绿篱' : '道路';
    const counter = (pathCounters.get(label) ?? 0) + 1;
    pathCounters.set(label, counter);
    return {
      kind: 'path' as const,
      id: path.id,
      name: `${label} ${counter}`,
      layerId: path.layerId,
      visible: layerVisible(path.layerId),
    };
  });

  const assetNodes = project.assets.map((asset) => ({
    kind: 'asset' as const,
    id: asset.id,
    name: asset.name,
    layerId: asset.layerId,
    visible: layerVisible(asset.layerId),
  }));

  const referenceNodes = project.referenceImage ? [{
    kind: 'reference-image' as const,
    id: REFERENCE_IMAGE_NODE_ID,
    name: project.referenceImage.name,
    // 图层 id 单源 domain/project（Task 13 收敛）：与快照图层过滤同一常量。
    layerId: REFERENCE_LAYER_ID,
    visible: project.referenceImage.visible && layerVisible(REFERENCE_LAYER_ID),
  }] : [];

  const nodesByLayer = (layerId: string, candidates: Array<{ layerId: string }>): SceneTreeNode[] =>
    candidates.filter((candidate) => candidate.layerId === layerId) as SceneTreeNode[];

  const layerChildren: Record<string, SceneTreeNode[]> = {
    'layer-ground': [],
    'layer-regions': nodesByLayer('layer-regions', regionNodes),
    'layer-paths': nodesByLayer('layer-paths', pathNodes),
    'layer-assets': nodesByLayer('layer-assets', assetNodes),
    [REFERENCE_LAYER_ID]: referenceNodes,
  };

  const root: SceneTreeNode[] = [{
    kind: 'project-base',
    id: PROJECT_BASE_NODE_ID,
    name: '项目底座',
    layerId: 'layer-ground',
    visible: layerVisible('layer-ground'),
  }];
  for (const layer of project.layers) {
    root.push({
      kind: 'layer',
      id: layer.id,
      name: layer.name,
      layerId: layer.id,
      visible: layer.visible,
      children: layerChildren[layer.id] ?? [],
    });
  }
  return root;
}
