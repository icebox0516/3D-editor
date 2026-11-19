import { groupAssetCatalog, type AssetCategoryId } from '../assets/catalog';
import { useEditorStore } from '../state/editorStore';

/**
 * 已知类别（旧区 meta.category 值域）的中文展示名；未知类别回退类别 id 本身。
 * 仅作展示名映射，不参与分组逻辑（分组键始终是 category 原值）。
 */
const CATEGORY_LABELS: Record<AssetCategoryId, string> = {
  plant: '植物',
  building: '建筑',
  facility: '设施',
  nature: '自然',
  character: '人物',
  vehicle: '车辆',
  dev: '开发',
};

/**
 * 资产库（底部停靠面板，产品规格 §5.1/§5.5）：按 category 最小分组——
 * 分组标题 + 组内卡片平铺。首版边界（§5.5）：不做类别筛选/搜索/收藏/右键菜单。
 * 选择资产进入放置模式，面板保持展开（Task 7 既有行为）。
 */
export function AssetDrawer() {
  const tool = useEditorStore((state) => state.tool);
  const placingAssetId = useEditorStore((state) => state.placingAssetId);
  const beginPlaceAsset = useEditorStore((state) => state.beginPlaceAsset);

  return (
    <aside data-testid="asset-drawer" className="drawer asset-drawer" aria-label="资产库">
      <h2>资产库</h2>
      <div className="asset-groups">
        {groupAssetCatalog().map((group) => (
          <section
            key={group.category}
            className="asset-group"
            data-testid={`asset-group-${group.category}`}
            aria-label={CATEGORY_LABELS[group.category] ?? group.category}
          >
            <h3>{CATEGORY_LABELS[group.category] ?? group.category}</h3>
            <ul className="asset-list">
              {group.entries.map((entry) => (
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
          </section>
        ))}
      </div>
      <p className="asset-hint">选中后在支撑面单击放置；R 旋转预览；W/E/R 移动/旋转/缩放；F 聚焦；Q 选择；Delete 删除</p>
    </aside>
  );
}
