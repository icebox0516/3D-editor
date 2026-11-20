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
 * 资产库内容（产品规格 §5.1/§5.5）：自阶段 1 沿用的最小分组卡片雏形——
 * 分组标题 + 组内条目平铺；外壳（停靠容器与折叠行为）由 App 的
 * asset-library-dock 承载（计划 Task 1）。选择资产进入放置模式，面板保持展开。
 * 首版边界（§5.5）：不做类别筛选/搜索/收藏/右键菜单。
 */
export function AssetDrawer() {
  const tool = useEditorStore((state) => state.tool);
  const placingAssetId = useEditorStore((state) => state.placingAssetId);
  const beginPlaceAsset = useEditorStore((state) => state.beginPlaceAsset);

  return (
    <div className="asset-drawer-body">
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
    </div>
  );
}
