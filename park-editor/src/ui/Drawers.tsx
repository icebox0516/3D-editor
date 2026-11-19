import { useEditorStore } from '../state/editorStore';
import { AssetDrawer } from './AssetDrawer';

export function Drawers() {
  const layers = useEditorStore((state) => state.project.layers);
  const sceneOpen = useEditorStore((state) => state.ui.sceneOpen);
  const assetsOpen = useEditorStore((state) => state.ui.assetsOpen);
  const toggleLayer = useEditorStore((state) => state.toggleLayer);

  return (
    <>
      {sceneOpen && (
        <aside data-testid="scene-drawer" className="drawer scene-drawer" aria-label="场景／图层">
          <h2>场景／图层</h2>
          <ul className="layer-list">
            {layers.map((layer) => (
              <li key={layer.id}>
                <span className="layer-visibility" data-visible={layer.visible} aria-hidden="true" />
                <span className="layer-name">{layer.name}</span>
                <button
                  type="button"
                  className="layer-toggle"
                  aria-label={`切换${layer.name}图层`}
                  aria-pressed={layer.visible}
                  data-testid={`layer-toggle-${layer.id}`}
                  onClick={() => toggleLayer(layer.id)}
                >
                  {layer.visible ? '隐藏' : '显示'}
                </button>
              </li>
            ))}
          </ul>
        </aside>
      )}
      {assetsOpen && <AssetDrawer />}
    </>
  );
}
