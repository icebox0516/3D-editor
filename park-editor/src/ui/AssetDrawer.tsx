import { ASSET_CATALOG } from '../assets/catalog';
import { useEditorStore } from '../state/editorStore';

/** 资产抽屉（Task 7）：选择资产进入放置模式，抽屉保持展开。 */
export function AssetDrawer() {
  const tool = useEditorStore((state) => state.tool);
  const placingAssetId = useEditorStore((state) => state.placingAssetId);
  const beginPlaceAsset = useEditorStore((state) => state.beginPlaceAsset);

  return (
    <aside data-testid="asset-drawer" className="drawer asset-drawer" aria-label="资产库">
      <h2>资产库</h2>
      <ul className="asset-list">
        {ASSET_CATALOG.map((entry) => (
          <li key={entry.id}>
            <button
              type="button"
              className="asset-entry"
              data-testid={`asset-entry-${entry.id}`}
              aria-pressed={tool === 'place-asset' && placingAssetId === entry.id}
              onClick={() => beginPlaceAsset(entry.id)}
            >
              {entry.label}
            </button>
          </li>
        ))}
      </ul>
      <p className="asset-hint">选中后在支撑面单击放置；R 旋转预览；W/E/R 移动/旋转/缩放；F 聚焦；Q 选择；Delete 删除</p>
    </aside>
  );
}
