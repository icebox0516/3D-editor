import { useMemo } from 'react';
import {
  buildSceneTree, type SceneTreeNode,
} from '../domain/sceneTree';
import { useEditorStore, type Selection } from '../state/editorStore';

/** 可点选的设计对象节点（底座/图层分组为结构行，不进选择）。 */
function isSelectableNode(node: SceneTreeNode): node is SceneTreeNode & {
  kind: Selection['kind'];
} {
  return node.kind === 'region' || node.kind === 'path'
    || node.kind === 'asset' || node.kind === 'reference-image';
}

/**
 * 场景树（计划 Task 1）：右栏上部停靠，对象级场景树＋图层入口。
 * - 图层显隐是唯一权威入口：分组行内嵌图层开关（沿用既有 toggleLayer 命令）；
 * - 对象节点点击设置既有语义选择（底图节点 → reference-image kind）；
 * - 项目底座为固定结构行（不可选、不可删）。
 */
export function SceneTree() {
  const project = useEditorStore((state) => state.project);
  const selection = useEditorStore((state) => state.selection);
  const collapsed = useEditorStore((state) => state.ui.layout.sceneTreeCollapsed);
  const toggleLayoutPanel = useEditorStore((state) => state.toggleLayoutPanel);
  const toggleLayer = useEditorStore((state) => state.toggleLayer);
  const setSelection = useEditorStore((state) => state.setSelection);
  const nodes = useMemo(() => buildSceneTree(project), [project]);

  return (
    <aside
      data-testid="scene-tree"
      className={collapsed ? 'scene-tree-pane collapsed' : 'scene-tree-pane'}
      aria-label="场景树"
    >
      <header className="pane-header">
        <h2>场景树</h2>
        <button
          type="button"
          aria-label={collapsed ? '展开场景树' : '收起场景树'}
          onClick={() => toggleLayoutPanel('sceneTreeCollapsed')}
        >
          {collapsed ? '展开' : '收起'}
        </button>
      </header>
      {!collapsed && (
        <div className="scene-tree-body">
          <ul className="tree-root" role="tree" aria-label="对象树">
            {nodes.map((node) => {
              if (node.kind === 'project-base') {
                return (
                  <li className="tree-structure-row" key={node.id}>
                    <span className="layer-visibility" data-visible={node.visible} aria-hidden="true" />
                    <span className="tree-node-name">{node.name}</span>
                  </li>
                );
              }
              return (
                <li key={node.id}>
                  <div className="tree-layer-row">
                    <span className="layer-visibility" data-visible={node.visible} aria-hidden="true" />
                    <span className="layer-name">{node.name}</span>
                    <button
                      type="button"
                      className="layer-toggle"
                      aria-label={`切换${node.name}图层`}
                      aria-pressed={node.visible}
                      data-testid={`layer-toggle-${node.id}`}
                      onClick={() => toggleLayer(node.id)}
                    >
                      {node.visible ? '隐藏' : '显示'}
                    </button>
                  </div>
                  {node.children && node.children.length > 0 && (
                    <ul className="tree-children">
                      {node.children.map((child) => {
                        const selected = isSelectableNode(child)
                          && selection?.kind === child.kind
                          && selection.id === child.id;
                        return (
                          <li key={child.id}>
                            <button
                              type="button"
                              className="tree-node"
                              data-testid={`tree-node-${child.id}`}
                              data-selected={selected ? 'true' : 'false'}
                              data-visible={child.visible ? 'true' : 'false'}
                              aria-pressed={selected}
                              onClick={() => {
                                if (isSelectableNode(child)) {
                                  setSelection({ kind: child.kind, id: child.id });
                                }
                              }}
                            >
                              {child.name}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </aside>
  );
}
