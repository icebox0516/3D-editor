import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { groupAssetCatalog, type AssetCatalogEntry, type AssetCategoryId } from '../assets/catalog';
import { getAssetThumbnail } from '../assets/thumbnails';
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

/** 缩略位进入视口前后的预取余量：临近卡片提前一屏内开始按需渲染。 */
const THUMB_ROOT_MARGIN_PX = 96;

interface AssetCardProps {
  entry: AssetCatalogEntry;
  thumb: string | undefined;
  preset: string;
  placing: boolean;
  onPlace(assetId: string, preset: string): void;
  onPresetChange(assetId: string, preset: string): void;
  observe(element: HTMLElement | null): void;
}

/** 单张资产卡：缩略图预览＋卡上预设选择（多卡资产才有选择器）。 */
const AssetCard = memo(function AssetCard({
  entry, thumb, preset, placing, onPlace, onPresetChange, observe,
}: AssetCardProps) {
  return (
    <li className="asset-card" ref={observe} data-thumb-asset={entry.id}>
      <button
        type="button"
        className="asset-entry"
        data-testid={`asset-entry-${entry.id}`}
        aria-pressed={placing}
        onClick={() => onPlace(entry.id, preset)}
      >
        <span className="asset-thumb">
          {thumb
            ? <img data-testid={`asset-thumb-${entry.id}`} src={thumb} alt="" />
            : <span data-testid={`asset-thumb-placeholder-${entry.id}`} className="asset-thumb-placeholder" />}
        </span>
        <span className="asset-label">{entry.label}</span>
      </button>
      {entry.presets.length >= 2 && (
        <select
          className="asset-preset"
          data-testid={`asset-preset-${entry.id}`}
          aria-label={`${entry.label}预设`}
          value={preset}
          onChange={(event) => onPresetChange(entry.id, event.target.value)}
        >
          {entry.presets.map((candidate) => (
            <option key={candidate} value={candidate}>{candidate}</option>
          ))}
        </select>
      )}
    </li>
  );
});

/**
 * 资产库内容（产品规格 §5.1/§5.5＋计划 Task 2 Step 5）：底部停靠面板渲染
 * 资产卡片＝缩略图预览＋卡上预设选择；缩略图按需生成（2026-11-20 二轮裁定）
 * ——卡片进入展示区（IntersectionObserver）才经 getAssetThumbnail 离屏渲染，
 * 内存缓存命中不重渲；先占位后填充、空闲分帧（thumbnails.ts 队列）；启动时
 * 不做全量渲染。点卡片进入放置工具（携带所选预设），选择资产后库保持展开
 * （折叠态归停靠容器，不因选择改变）。首版边界（§5.5）：不做类别筛选/搜索/
 * 收藏/右键菜单/拖拽。
 */
export function AssetLibrary() {
  const tool = useEditorStore((state) => state.tool);
  const placingAssetId = useEditorStore((state) => state.placingAssetId);
  const beginPlaceAsset = useEditorStore((state) => state.beginPlaceAsset);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [presets, setPresets] = useState<Record<string, string>>({});
  const scrollHost = useRef<HTMLDivElement | null>(null);

  // 按需缩略图：观察滚动容器内的卡片，进入展示区才请求（缓存命中零渲染）。
  useEffect(() => {
    const host = scrollHost.current;
    if (!host) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const assetId = (entry.target as HTMLElement).dataset.thumbAsset;
        if (!assetId) continue;
        void getAssetThumbnail(assetId).then((dataUrl) => {
          setThumbs((current) => (current[assetId] === dataUrl ? current : { ...current, [assetId]: dataUrl }));
        }).catch(() => {
          // 单卡渲染失败保持占位，不阻塞其余卡片（无重试——下次重新展示会再请求）。
        });
      }
    }, { root: host, rootMargin: `${THUMB_ROOT_MARGIN_PX}px 0px` });
    for (const element of host.querySelectorAll<HTMLElement>('[data-thumb-asset]')) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  const onPlace = useCallback((assetId: string, preset: string) => {
    beginPlaceAsset(assetId, preset);
  }, [beginPlaceAsset]);
  const onPresetChange = useCallback((assetId: string, preset: string) => {
    setPresets((current) => ({ ...current, [assetId]: preset }));
  }, []);
  const observe = useCallback((element: HTMLElement | null) => {
    // 卡片为静态清单（挂载即齐），观察器在 mount effect 统一注册；此 ref 仅保形。
    void element;
  }, []);
  const groups = groupAssetCatalog();

  return (
    <div className="asset-drawer-body" ref={scrollHost}>
      <div className="asset-groups">
        {groups.map((group) => (
          <section
            key={group.category}
            className="asset-group"
            data-testid={`asset-group-${group.category}`}
            aria-label={CATEGORY_LABELS[group.category] ?? group.category}
          >
            <h3>{CATEGORY_LABELS[group.category] ?? group.category}</h3>
            <ul className="asset-list">
              {group.entries.map((entry) => (
                <AssetCard
                  key={entry.id}
                  entry={entry}
                  thumb={thumbs[entry.id]}
                  preset={presets[entry.id] ?? entry.presets[0] ?? 'default'}
                  placing={tool === 'place-asset' && placingAssetId === entry.id}
                  onPlace={onPlace}
                  onPresetChange={onPresetChange}
                  observe={observe}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="asset-hint">选中后在支撑面单击放置；R 旋转预览；W/E/R 移动/旋转/缩放；F 聚焦；Q 选择；Delete 删除</p>
    </div>
  );
}
