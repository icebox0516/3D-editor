import { useState } from 'react';
import { ASSET_CATALOG } from '../assets/catalog';
import { REFERENCE_IMAGE_NODE_ID } from '../domain/sceneTree';
import { GROUND_PRESETS, GROUND_PRESET_LABELS } from '../domain/groundPreset';
import { REGION_PRESET_CATALOG, useEditorStore } from '../state/editorStore';
import { getEditorRuntime } from '../runtime/editorRuntime';
import {
  detachOwnerOf, detachSourceNameOf, enumerateDetachAssets, type DetachTarget,
} from '../generation/detachAssets';
import { ROAD_PRESET_CATALOG, roadPresetOf } from '../generation/roadPresets';
import { WALL_PRESET_CATALOG, isWallPreset, wallPresetOf } from '../generation/wallPath';
import { HEDGE_PRESET_CATALOG, isHedgePreset, hedgePresetOf } from '../generation/hedgePath';
import { generatableRegionCategories } from '../generation/regionCatalog';
import { roadNetworkIdOfPath } from '../generation/roadNetwork';
import { buildEdgeReusePreview, resolveEdgeChainForPreview } from '../generation/edgeReuse';
import { GRASS_UNDULATION_DEFAULTS } from '../generation/grassRegion';
import { WATER_DEPTH_DEFAULT } from '../generation/waterRegion';
import {
  layoutParking,
  parkingParamsOf,
  PARKING_PARAM_DEFAULTS,
  type ParkingResult,
} from '../generation/parkingLayout';
import {
  FORMAL_COLUMN_SPACING_DEFAULT,
  FORMAL_ROW_SPACING_DEFAULT,
} from '../generation/flowerbed';
import type { PathCategory, Region, RegionCategory, Vec2 } from '../domain/project';

interface NumberFieldProps {
  label: string;
  ariaLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** 提交前把越界值夹取到 [min, max]（默认拒绝越界输入）。 */
  clamp?: boolean;
  onCommit(value: number): void;
}

function NumberField({ label, ariaLabel, min, max, step, value, clamp, onCommit }: NumberFieldProps) {
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <label>
      {label}
      <input
        type="number"
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={step}
        value={draft ?? String(value)}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          const parsed = Number(raw);
          if (!Number.isFinite(parsed)) return;
          if (clamp) onCommit(Math.min(max, Math.max(min, parsed)));
          else if (parsed >= min && parsed <= max) onCommit(parsed);
        }}
        onBlur={() => setDraft(null)}
      />
    </label>
  );
}

/** 折线长度（米）：相邻设计点欧氏距离之和。 */
function polylineLength(points: ReadonlyArray<Vec2>): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i]!.x - points[i - 1]!.x, points[i]!.y - points[i - 1]!.y);
  }
  return total;
}

/** 正在绘制/放置上下文（计划 Task 1 Step 4）：只展示当前工具与预设。 */
function InteractionContext() {
  const tool = useEditorStore((state) => state.tool);
  const placingAssetId = useEditorStore((state) => state.placingAssetId);
  const draft = useEditorStore((state) => state.draft);
  const drawingPathCategory = useEditorStore((state) => state.drawingPathCategory);
  const drawingPathPreset = useEditorStore((state) => state.drawingPathPreset);
  const setDrawingPathCategory = useEditorStore((state) => state.setDrawingPathCategory);
  const setDrawingPathPreset = useEditorStore((state) => state.setDrawingPathPreset);
  const placingEntry = tool === 'place-asset' && placingAssetId
    ? ASSET_CATALOG.find((entry) => entry.id === placingAssetId)
    : undefined;
  const toolLabel = tool === 'draw-region' ? '绘制区域'
    : tool === 'draw-path'
      ? (drawingPathCategory === 'wall' ? '绘制围墙' : drawingPathCategory === 'hedge' ? '绘制绿篱' : '绘制道路')
      : '放置资产';
  // 绘制中可选类别＋预设（计划 Task 6 道路／Task 7 围墙／Task 8 绿篱）：draw-path
  // 携带当前类别＋预设完成（类别切换带出该类别默认预设）。
  const drawingWall = drawingPathCategory === 'wall';
  const drawingHedge = drawingPathCategory === 'hedge';
  // 预设 id 先按所属目录解析（类别切换会带出默认预设，三目录 id 域不相交）。
  const drawingWallRecipe = isWallPreset(drawingPathPreset) ? wallPresetOf(drawingPathPreset) : null;
  const drawingHedgeRecipe = drawingWallRecipe ? null
    : isHedgePreset(drawingPathPreset) ? hedgePresetOf(drawingPathPreset) : null;
  const drawingRoadRecipe = drawingWallRecipe || drawingHedgeRecipe ? null : roadPresetOf(drawingPathPreset);
  const drawingPresetCatalog = drawingWall
    ? WALL_PRESET_CATALOG
    : drawingHedge ? HEDGE_PRESET_CATALOG : ROAD_PRESET_CATALOG;
  const drawingPresetRecipe = drawingWallRecipe ?? drawingHedgeRecipe ?? drawingRoadRecipe;
  return (
    <div data-testid="interaction-fields" role="group" aria-label="绘制与放置">
      <h2>{toolLabel}</h2>
      {placingEntry && (
        <dl>
          <dt>资产</dt><dd>{placingEntry.label}</dd>
          <dt>预设</dt><dd>{placingEntry.presets[0] ?? '默认'}</dd>
        </dl>
      )}
      {tool === 'draw-path' && (
        <>
          <label>
            类别
            <select
              aria-label="绘制路径类别"
              value={drawingPathCategory}
              onChange={(event) => setDrawingPathCategory(event.target.value)}
            >
              <option value="road">道路</option>
              <option value="wall">围墙</option>
              <option value="hedge">绿篱</option>
            </select>
          </label>
          <label>
            预设
            <select
              aria-label={drawingWall ? '绘制围墙预设' : drawingHedge ? '绘制绿篱预设' : '绘制道路预设'}
              value={drawingPresetRecipe!.id}
              onChange={(event) => setDrawingPathPreset(event.target.value)}
            >
              {drawingPresetCatalog.map((preset) => (
                <option key={preset.id} value={preset.id}>{preset.label}</option>
              ))}
            </select>
          </label>
          <dl>
            {drawingWallRecipe && (
              <>
                <dt>默认高度</dt><dd>{drawingWallRecipe.defaultHeight.toFixed(2)} m</dd>
                <dt>默认厚度</dt><dd>{drawingWallRecipe.defaultThickness.toFixed(2)} m</dd>
                {drawingWallRecipe.defaultPostSpacing !== null && (
                  <>
                    <dt>默认柱距</dt><dd>{drawingWallRecipe.defaultPostSpacing.toFixed(1)} m</dd>
                  </>
                )}
              </>
            )}
            {drawingHedgeRecipe && (
              <>
                <dt>默认高度</dt><dd>{drawingHedgeRecipe.defaultHeight.toFixed(2)} m</dd>
                <dt>默认厚度</dt><dd>{drawingHedgeRecipe.defaultThickness.toFixed(2)} m</dd>
                <dt>默认密度</dt><dd>{drawingHedgeRecipe.defaultDensity.toFixed(1)}</dd>
              </>
            )}
            {drawingRoadRecipe && (
              <>
                <dt>默认宽度</dt><dd>{drawingRoadRecipe.defaultWidth.toFixed(1)} m</dd>
              </>
            )}
          </dl>
        </>
      )}
      {tool !== 'place-asset' && (
        <dl>
          <dt>已落点</dt><dd>{draft?.points.length ?? 0} 个</dd>
          {tool === 'draw-path' && draft && draft.points.length >= 2 && (
            <>
              <dt>长度</dt><dd>{polylineLength(draft.points).toFixed(2)} m</dd>
            </>
          )}
          {tool === 'draw-region' && draft && draft.points.length >= 3 && (
            <>
              <dt>面积</dt><dd>待闭合</dd>
            </>
          )}
        </dl>
      )}
      <p className="interaction-hint">
        {tool === 'place-asset'
          ? '在支撑面单击放置；R 旋转预览；Esc 取消回选择工具'
          : '视口内依次落点，双击或 Enter 闭合；Esc 取消'}
      </p>
    </div>
  );
}

/** 滑杆字段（计划 Task 10 偏移/开口实时预览）：值实时提交（预览态，不进撤销栈）。 */
interface RangeFieldProps {
  label: string;
  ariaLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  format(value: number): string;
  onCommit(value: number): void;
}

function RangeField({ label, ariaLabel, min, max, step, value, format, onCommit }: RangeFieldProps) {
  return (
    <label>
      {label}
      <input
        type="range"
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onCommit(Number(event.target.value))}
      />
      <span className="range-value">{format(value)}</span>
    </label>
  );
}

/**
 * 边线转路径上下文（计划 Task 10）：区域选中经入口按钮进入；点选起止边→
 * 偏移/开口滑杆实时预览→确认建独立路径快照。全部字段只写工作区预览态；
 * 确认（一条命令）才落设计源。
 */
function EdgeReuseContext() {
  const edgeReuse = useEditorStore((state) => state.edgeReuse);
  const project = useEditorStore((state) => state.project);
  const updateEdgeReuse = useEditorStore((state) => state.updateEdgeReuse);
  const confirmEdgeReuse = useEditorStore((state) => state.confirmEdgeReuse);
  const cancelEdgeReuse = useEditorStore((state) => state.cancelEdgeReuse);
  if (!edgeReuse) return null;
  const region = project.regions.find((entry) => entry.id === edgeReuse.regionId);
  if (!region) {
    return (
      <div data-testid="edge-reuse-fields" role="group" aria-label="边线转路径">
        <h2>边线转路径</h2>
        <p className="interaction-hint">源区域已不存在，请取消</p>
        <button type="button" data-testid="edge-reuse-cancel" onClick={() => cancelEdgeReuse()}>取消</button>
      </div>
    );
  }
  const chain = resolveEdgeChainForPreview(region.outline, edgeReuse.startEdge, edgeReuse.endEdge);
  const preview = buildEdgeReusePreview(region.outline, {
    startEdge: edgeReuse.startEdge, endEdge: edgeReuse.endEdge, side: edgeReuse.side,
    distance: edgeReuse.distance, openingAt: edgeReuse.openingAt, openingWidth: edgeReuse.openingWidth,
  });
  const status = chain.closed
    ? edgeReuse.startEdge !== null && edgeReuse.endEdge === null
      ? `已选边 ${edgeReuse.startEdge}（继续点选结束边）`
      : '全外环（闭合）'
    : `边 ${edgeReuse.startEdge} → 边 ${edgeReuse.endEdge}（开放，${chain.edgeIndices.length} 段）`;
  return (
    <div data-testid="edge-reuse-fields" role="group" aria-label="边线转路径">
      <h2>边线转{edgeReuse.category === 'hedge' ? '绿篱' : '围墙'}路径</h2>
      <p data-testid="edge-reuse-status">{status}</p>
      <p className="interaction-hint">
        依次点选起始边与结束边（第三次点选重启链）；Esc 取消
      </p>
      <button type="button" onClick={() => updateEdgeReuse({ startEdge: null, endEdge: null })}>
        重置全环
      </button>
      <label>
        偏移侧
        <select
          aria-label="偏移侧"
          value={edgeReuse.side}
          onChange={(event) => updateEdgeReuse({ side: event.target.value as 'inner' | 'outer' })}
        >
          <option value="inner">内侧</option>
          <option value="outer">外侧</option>
        </select>
      </label>
      <RangeField
        label="偏移距离" ariaLabel="偏移距离" min={0} max={3} step={0.1}
        value={edgeReuse.distance}
        format={(value) => `${value.toFixed(1)} m`}
        onCommit={(value) => updateEdgeReuse({ distance: value })}
      />
      <RangeField
        label="开口宽度" ariaLabel="开口宽度" min={0} max={10} step={0.5}
        value={edgeReuse.openingWidth}
        format={(value) => (value > 0 ? `${value.toFixed(1)} m` : '无开口')}
        onCommit={(value) => updateEdgeReuse({ openingWidth: value })}
      />
      {edgeReuse.openingWidth > 0 && (
        <RangeField
          label="开口位置" ariaLabel="开口位置" min={0} max={100} step={1}
          value={Math.round(edgeReuse.openingAt * 100)}
          format={(value) => `${value}%`}
          onCommit={(value) => updateEdgeReuse({ openingAt: value / 100 })}
        />
      )}
      <dl>
        <dt>预览段数</dt><dd>{preview.segments.length}{preview.closed ? '（闭合）' : ''}</dd>
      </dl>
      <button
        type="button"
        data-testid="edge-reuse-confirm"
        disabled={preview.segments.length === 0}
        onClick={() => confirmEdgeReuse()}
      >
        确认建路径
      </button>
      <button type="button" data-testid="edge-reuse-cancel" onClick={() => cancelEdgeReuse()}>取消</button>
    </div>
  );
}

/**
 * 停车场属性面（计划 Task 11）：布局参数（角度/单双排/主排列方向/边距/车位
 * 尺寸/通道宽）＋车位统计面板。统计由纯函数 `layoutParking` 在主线程按当前
 * 设计源即时推导（与 Worker 生成共用同一纯函数——两侧数字恒一致）；降级时
 * 展示提示（减车位保通道／放不下不生成）。
 */
function ParkingFields({ region }: { region: Region }) {
  const setRegionParam = useEditorStore((state) => state.setRegionParam);
  // 预览中的轮廓/参数异常不让属性面崩树：统计回落为不可用提示。
  let layout: ParkingResult | null = null;
  let layoutError: string | null = null;
  try {
    layout = layoutParking(region.outline, parkingParamsOf(region));
  } catch (cause) {
    layoutError = cause instanceof Error ? cause.message : String(cause);
  }
  const parkingParams = region.params;
  return (
    <div className="parking-fields" data-testid="parking-fields" role="group" aria-label="停车场布局">
      <label>
        停车角度
        <select
          aria-label="停车角度"
          value={String(parkingParams.parkingAngle ?? PARKING_PARAM_DEFAULTS.parkingAngle)}
          onChange={(event) => setRegionParam(region.id, 'parkingAngle', Number(event.target.value))}
        >
          <option value="90">90°（垂直）</option>
          <option value="60">60°</option>
          <option value="45">45°</option>
          <option value="0">平行</option>
        </select>
      </label>
      <label>
        停车排布
        <select
          aria-label="停车排布"
          value={String(parkingParams.parkingRows ?? PARKING_PARAM_DEFAULTS.parkingRows)}
          onChange={(event) => setRegionParam(region.id, 'parkingRows', Number(event.target.value))}
        >
          <option value="1">单排</option>
          <option value="2">双排</option>
        </select>
      </label>
      <label>
        排列方向
        <select
          aria-label="排列方向"
          value={String(parkingParams.parkingDirection ?? PARKING_PARAM_DEFAULTS.parkingDirection)}
          onChange={(event) => setRegionParam(region.id, 'parkingDirection', Number(event.target.value))}
        >
          <option value="0">横向（沿 X）</option>
          <option value="90">纵向（沿 Y）</option>
        </select>
      </label>
      <NumberField
        label="边距（m）" ariaLabel="停车边距" min={0} max={5} step={0.1} clamp
        value={parkingParams.parkingMargin ?? PARKING_PARAM_DEFAULTS.parkingMargin}
        onCommit={(value) => setRegionParam(region.id, 'parkingMargin', value)}
      />
      <NumberField
        label="车位宽（m）" ariaLabel="车位宽" min={2} max={4} step={0.1} clamp
        value={parkingParams.stallWidth ?? PARKING_PARAM_DEFAULTS.stallWidth}
        onCommit={(value) => setRegionParam(region.id, 'stallWidth', value)}
      />
      <NumberField
        label="车位深（m）" ariaLabel="车位深" min={4.5} max={7} step={0.1} clamp
        value={parkingParams.stallDepth ?? PARKING_PARAM_DEFAULTS.stallDepth}
        onCommit={(value) => setRegionParam(region.id, 'stallDepth', value)}
      />
      <NumberField
        label="通道宽（m）" ariaLabel="通道宽" min={4} max={10} step={0.5} clamp
        value={parkingParams.aisleWidth ?? PARKING_PARAM_DEFAULTS.aisleWidth}
        onCommit={(value) => setRegionParam(region.id, 'aisleWidth', value)}
      />
      {layout ? (
        <dl data-testid="parking-stats" aria-label="车位统计">
          <dt>车位</dt><dd data-testid="parking-stats-stalls">{layout.stats.stalls}</dd>
          <dt>排数</dt><dd data-testid="parking-stats-rows">{layout.stats.rows}</dd>
          <dt>通道</dt><dd data-testid="parking-stats-aisles">{layout.stats.aisles}</dd>
        </dl>
      ) : (
        <p className="interaction-hint" data-testid="parking-stats-error">
          布局统计暂不可用：{layoutError}
        </p>
      )}
      {layout?.hint && (
        <p className="interaction-hint" data-testid="parking-stats-hint">{layout.hint}</p>
      )}
    </div>
  );
}

/**
 * 脱离资产层入口（计划 Task 12，spec §4.7）：整体把该设计源当前派生资产实例
 * 表转为独立资产——带确认提示（株数＋后果）；实例表经运行时缓存只读视图读取，
 * 生成未就绪或已脱离时禁用。仅对有派生资产层的设计源显示（花坛区域/有机绿篱带）。
 */
function DetachAssetLayerButton({ target, sourceName }: { target: DetachTarget; sourceName: string | null }) {
  const detachAssetLayer = useEditorStore((state) => state.detachAssetLayer);
  const detached = useEditorStore((state) => (target.kind === 'region'
    ? state.project.regions.find((region) => region.id === target.id)?.assetsDetached
    : state.project.paths.find((path) => path.id === target.id)?.assetsDetached));
  const ready = useEditorStore((state) => {
    const project = state.project;
    const owner = detachOwnerOf(project, target);
    return owner ? state.generation[`${owner.kind}:${owner.id}`]?.status === 'ready' : false;
  });
  const disabled = detached === true || !ready;
  const title = detached === true
    ? '资产层已脱离：独立资产在资产图层逐株编辑；撤销脱离（Ctrl+Z）可恢复派生态'
    : !ready
      ? '等待该对象生成完成后可脱离资产层'
      : '把该对象的全部派生植物转为独立资产（此后预设/参数修改不再重算这些植物）';
  const run = () => {
    const state = useEditorStore.getState();
    const owner = detachOwnerOf(state.project, target);
    const cache = getEditorRuntime()?.cache;
    if (!owner || !cache || !sourceName) return;
    const count = enumerateDetachAssets(cache.get(owner), sourceName).length;
    if (count === 0) return;
    const sourceLabel = target.kind === 'region' ? '区域' : '路径';
    const confirmed = window.confirm(
      `脱离资产层：将把${sourceLabel}「${sourceName}」的 ${count} 株派生植物转为独立资产。`
      + '此后预设/参数修改只重算表面构造、不再重算这些植物（表面构造仍随源管理）；'
      + '脱离可撤销恢复派生态，保存后独立资产长期保留。确定脱离？',
    );
    if (!confirmed) return;
    detachAssetLayer(target, cache);
  };
  return (
    <div className="detach-entry" role="group" aria-label="脱离资产层">
      <button
        type="button"
        data-testid="detach-asset-layer"
        disabled={disabled}
        title={title}
        onClick={run}
      >
        脱离资产层
      </button>
    </div>
  );
}

/** 空闲上下文＝园区全局属性（计划 Task 1 Step 4）。 */
function GlobalContext() {
  const project = useEditorStore((state) => state.project);
  const renameProject = useEditorStore((state) => state.renameProject);
  const setSiteDimension = useEditorStore((state) => state.setSiteDimension);
  const setSunAngle = useEditorStore((state) => state.setSunAngle);
  const setGridSize = useEditorStore((state) => state.setGridSize);
  const setGroundPreset = useEditorStore((state) => state.setGroundPreset);
  const setSelection = useEditorStore((state) => state.setSelection);
  return (
    <div className="property-content" data-testid="global-fields" role="group" aria-label="园区属性">
      <h2>园区属性</h2>
      <p className="property-project-name">{project.name}</p>
      <label>
        项目名称
        <input
          aria-label="项目名称"
          value={project.name}
          onChange={(event) => renameProject(event.target.value)}
        />
      </label>
      <dl>
        <dt>单位</dt><dd>米</dd>
        <dt>环境</dt><dd>晴天上午</dd>
      </dl>
      <div className="base-fields">
        <NumberField
          label="场地宽度" ariaLabel="场地宽度" min={10} max={500} step={1}
          value={project.site.width}
          onCommit={(value) => setSiteDimension('width', value)}
        />
        <NumberField
          label="场地深度" ariaLabel="场地深度" min={10} max={500} step={1}
          value={project.site.depth}
          onCommit={(value) => setSiteDimension('depth', value)}
        />
        <NumberField
          label="太阳方位角" ariaLabel="太阳方位角" min={0} max={360} step={1}
          value={project.environment.sunAzimuth}
          onCommit={(value) => setSunAngle('sunAzimuth', value)}
        />
        <NumberField
          label="太阳高度角" ariaLabel="太阳高度角" min={5} max={85} step={1}
          value={project.environment.sunElevation}
          onCommit={(value) => setSunAngle('sunElevation', value)}
        />
        <NumberField
          label="网格尺寸" ariaLabel="网格尺寸" min={1} max={50} step={0.5}
          value={project.grid.size}
          onCommit={setGridSize}
        />
        <label>
          地面
          <select
            aria-label="地面"
            value={project.ground.preset}
            onChange={(event) => setGroundPreset(event.target.value)}
          >
            {GROUND_PRESETS.map((preset) => (
              <option key={preset} value={preset}>{GROUND_PRESET_LABELS[preset]}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="reference-entry" role="group" aria-label="参考底图入口">
        <h3>参考底图</h3>
        {project.referenceImage ? (
          <>
            <p className="property-reference-name">{project.referenceImage.name}</p>
            <button
              type="button"
              data-testid="select-reference-image"
              onClick={() => setSelection({ kind: 'reference-image', id: REFERENCE_IMAGE_NODE_ID })}
            >
              选中底图
            </button>
          </>
        ) : (
          <p className="interaction-hint">未导入参考底图（文件菜单 → 导入参考底图）</p>
        )}
      </div>
    </div>
  );
}

/**
 * 单一上下文属性面（计划 Task 1 Step 4）：同一区域一次只显示一种内容——
 * 正在绘制/放置 → 选中对象（区域/道路/资产/参考底图）→ 空闲＝园区全局属性。
 * 不随选择自动开合：折叠态完全由用户控制。
 */
export function ContextPanel() {
  const project = useEditorStore((state) => state.project);
  const collapsed = useEditorStore((state) => state.ui.layout.contextCollapsed);
  const selection = useEditorStore((state) => state.selection);
  const tool = useEditorStore((state) => state.tool);
  const draft = useEditorStore((state) => state.draft);
  const generation = useEditorStore((state) => state.generation);
  const toggleLayoutPanel = useEditorStore((state) => state.toggleLayoutPanel);
  const toggleLayer = useEditorStore((state) => state.toggleLayer);
  const setRegionCategory = useEditorStore((state) => state.setRegionCategory);
  const setRegionPreset = useEditorStore((state) => state.setRegionPreset);
  const setRegionParam = useEditorStore((state) => state.setRegionParam);
  const setPathParam = useEditorStore((state) => state.setPathParam);
  const setPathPreset = useEditorStore((state) => state.setPathPreset);
  const updateAssetTransform = useEditorStore((state) => state.updateAssetTransform);
  const updateReferenceImage = useEditorStore((state) => state.updateReferenceImage);
  const resetReferenceImage = useEditorStore((state) => state.resetReferenceImage);
  const beginEdgeReuse = useEditorStore((state) => state.beginEdgeReuse);
  const setPathCategory = useEditorStore((state) => state.setPathCategory);
  const edgeReuse = useEditorStore((state) => state.edgeReuse);

  const selectedRegion = selection?.kind === 'region'
    ? project.regions.find((region) => region.id === selection.id) ?? null
    : null;
  const selectedPath = selection?.kind === 'path'
    ? project.paths.find((path) => path.id === selection.id) ?? null
    : null;
  const selectedAsset = selection?.kind === 'asset'
    ? project.assets.find((asset) => asset.id === selection.id) ?? null
    : null;
  // 底图选择：Selection 扩展 reference-image kind；底图被撤销移除时回落空闲面。
  const selectedReference = selection?.kind === 'reference-image'
    ? project.referenceImage
    : null;
  // 三态优先级：边线转路径预览（计划 Task 10）→ 正在落点草稿 → 选中对象 →
  // 放置武装态（无选中）→ 空闲全局。绘制提交后选择即新对象：立即可设类别/
  // 预设（黄金路径不破）。
  const hasSelection = Boolean(
    selectedRegion || selectedPath || selectedAsset || selectedReference,
  );
  const interacting = draft !== null || (tool === 'place-asset' && !hasSelection);
  const referenceLayerVisible = project.layers
    .find((layer) => layer.id === 'layer-reference')?.visible ?? false;

  const categoryOption = selectedRegion?.category
    ? REGION_PRESET_CATALOG.find((entry) => entry.id === selectedRegion.category)
    : undefined;
  // 可生成类别列表＝已注册 builder 派生（Task 4 渐进点亮：花坛/草地/水面）；
  // 目录数据保持全量五类，未注册类别（广场/停车场）在下拉中不可见不可触发。
  const generatableCategories = new Set(generatableRegionCategories());
  const generatableCategoryOptions = REGION_PRESET_CATALOG.filter(
    (entry) => generatableCategories.has(entry.id),
  );
  // 生成状态键随 owner（Task 7/8/9）：道路＝所属连通分量 owner（成员 ID 排序
  // 确定性推导）；围墙/绿篱＝逐条独立 owner。
  const roadNetworkId = selectedPath?.category === 'road'
    ? roadNetworkIdOfPath(project.paths, selectedPath.id)
    : null;
  const generationState = selectedRegion
    ? generation[`region:${selectedRegion.id}`]
    : selectedPath
      ? generation[selectedPath.category === 'wall'
        ? `path-network:wall:${selectedPath.id}`
        : selectedPath.category === 'hedge'
          ? `path-network:hedge:${selectedPath.id}`
          : roadNetworkId !== null ? `path-network:${roadNetworkId}` : '']
      : undefined;
  let generationLabel: string | null = null;
  if (generationState?.status === 'pending') generationLabel = '生成中…';
  if (generationState?.status === 'ready') generationLabel = `已生成 ${Math.round(generationState.elapsedMs ?? 0)} ms`;
  if (generationState?.status === 'failed') {
    generationLabel = `生成失败，已保留上一次结果：${generationState.message ?? ''}`;
  }

  return (
    <aside
      data-testid="context-panel"
      className={collapsed ? 'context-panel collapsed' : 'context-panel'}
      aria-label="上下文属性"
    >
      <header className="pane-header">
        <h2>上下文属性</h2>
        <button
          type="button"
          aria-label={collapsed ? '展开上下文属性' : '收起上下文属性'}
          onClick={() => toggleLayoutPanel('contextCollapsed')}
        >
          {collapsed ? '展开' : '收起'}
        </button>
      </header>
      {!collapsed && (
        <div className="context-body">
          {edgeReuse ? (
            <EdgeReuseContext />
          ) : interacting ? (
            <InteractionContext />
          ) : hasSelection ? (
            <>
              {selectedRegion && (
                <div className="region-fields" data-testid="region-fields" role="group" aria-label="区域属性">
                  <h2>区域属性</h2>
                  <p className="property-region-name">{selectedRegion.name}</p>
                  {generationLabel && (
                    <p
                      className={generationState?.status === 'failed'
                        ? 'generation-status failed'
                        : 'generation-status'}
                      data-testid="region-generation-status"
                    >
                      {generationLabel}
                    </p>
                  )}
                  <label>
                    类别
                    <select
                      aria-label="区域类别"
                      value={selectedRegion.category ?? ''}
                      onChange={(event) => {
                        const value = event.target.value;
                        setRegionCategory(selectedRegion.id, (value === '' ? null : value) as RegionCategory | null);
                      }}
                    >
                      <option value="">未分类</option>
                      {generatableCategoryOptions.map((entry) => (
                        <option key={entry.id} value={entry.id}>{entry.label}</option>
                      ))}
                    </select>
                  </label>
                  {categoryOption && (
                    <label>
                      预设
                      <select
                        aria-label="区域预设"
                        value={selectedRegion.preset ?? ''}
                        onChange={(event) => setRegionPreset(selectedRegion.id, event.target.value || null)}
                      >
                        {categoryOption.presets.map((preset) => (
                          <option key={preset.id} value={preset.id}>{preset.label}</option>
                        ))}
                      </select>
                    </label>
                  )}
                  {selectedRegion.category === 'flowerbed' && (
                    <>
                      {selectedRegion.preset !== 'formal-bed' && (
                        <NumberField
                          label="密度" ariaLabel="区域密度" min={0.1} max={3} step={0.1}
                          value={selectedRegion.params.density}
                          onCommit={(value) => setRegionParam(selectedRegion.id, 'density', value)}
                        />
                      )}
                      {selectedRegion.preset === 'formal-bed' && (
                        <>
                          <NumberField
                            label="行距（m）" ariaLabel="花坛行距" min={0.3} max={1.5} step={0.05} clamp
                            value={selectedRegion.params.rowSpacing ?? FORMAL_ROW_SPACING_DEFAULT}
                            onCommit={(value) => setRegionParam(selectedRegion.id, 'rowSpacing', value)}
                          />
                          <NumberField
                            label="列距（m）" ariaLabel="花坛列距" min={0.3} max={1.5} step={0.05} clamp
                            value={selectedRegion.params.columnSpacing ?? FORMAL_COLUMN_SPACING_DEFAULT}
                            onCommit={(value) => setRegionParam(selectedRegion.id, 'columnSpacing', value)}
                          />
                        </>
                      )}
                      <NumberField
                        label="高度" ariaLabel="区域高度" min={0.05} max={0.6} step={0.01}
                        value={selectedRegion.params.height}
                        onCommit={(value) => setRegionParam(selectedRegion.id, 'height', value)}
                      />
                    </>
                  )}
                  {selectedRegion.category === 'grass' && (
                    <NumberField
                      label="起伏（m）" ariaLabel="草地起伏" min={0.01} max={0.05} step={0.005} clamp
                      value={selectedRegion.params.undulation
                        ?? GRASS_UNDULATION_DEFAULTS[(selectedRegion.preset === 'natural-meadow'
                          ? 'natural-meadow'
                          : 'maintained-lawn')]}
                      onCommit={(value) => setRegionParam(selectedRegion.id, 'undulation', value)}
                    />
                  )}
                  {selectedRegion.category === 'water' && (
                    <NumberField
                      label="下沉深度（m）" ariaLabel="水面下沉深度" min={0.1} max={1} step={0.05} clamp
                      value={selectedRegion.params.depth ?? WATER_DEPTH_DEFAULT}
                      onCommit={(value) => setRegionParam(selectedRegion.id, 'depth', value)}
                    />
                  )}
                  {selectedRegion.category === 'parking' && (
                    <ParkingFields region={selectedRegion} />
                  )}
                  {selectedRegion.category === 'flowerbed' && (
                    <DetachAssetLayerButton
                      target={{ kind: 'region', id: selectedRegion.id }}
                      sourceName={selectedRegion.name}
                    />
                  )}
                  {/* 边线转路径入口（计划 Task 10）：入口按钮决定默认类别（围墙/
                      绿篱）；进入点选起止边＋滑杆实时预览，确认才建快照。 */}
                  <div className="edge-reuse-entry" role="group" aria-label="边线转路径">
                    <button
                      type="button"
                      data-testid="edge-reuse-wall"
                      onClick={() => beginEdgeReuse(selectedRegion.id, 'wall')}
                    >
                      边线转围墙
                    </button>
                    <button
                      type="button"
                      data-testid="edge-reuse-hedge"
                      onClick={() => beginEdgeReuse(selectedRegion.id, 'hedge')}
                    >
                      边线转绿篱
                    </button>
                  </div>
                </div>
              )}
              {selectedPath && (
                <div className="path-category-fields" data-testid="path-category-fields">
                  {/* 路径类别后续选择（计划 Task 10）：快照路径与绘制路径一致可改；
                      单命令同改类别＋默认预设＋配方默认参数。 */}
                  <label>
                    类别
                    <select
                      aria-label="路径类别"
                      value={selectedPath.category}
                      onChange={(event) => setPathCategory(
                        selectedPath.id,
                        event.target.value as PathCategory,
                      )}
                    >
                      <option value="road">道路</option>
                      <option value="wall">围墙</option>
                      <option value="hedge">绿篱</option>
                    </select>
                  </label>
                </div>
              )}
              {selectedPath && selectedPath.category === 'wall' && (
                <div className="path-fields" data-testid="path-fields" role="group" aria-label="围墙属性">
                  <h2>围墙属性</h2>
                  {generationLabel && (
                    <p
                      className={generationState?.status === 'failed'
                        ? 'generation-status failed'
                        : 'generation-status'}
                      data-testid="path-generation-status"
                    >
                      {generationLabel}
                    </p>
                  )}
                  <dl>
                    <dt>类别</dt><dd>围墙</dd>
                    <dt>长度</dt><dd>{polylineLength(selectedPath.points).toFixed(2)} m</dd>
                  </dl>
                  {/* 围墙预设下拉（计划 Task 7）：切换＝单命令同改预设与配方默认
                      （厚度/高度/柱距，撤销/重做一次覆盖）。 */}
                  <label>
                    预设
                    <select
                      aria-label="围墙预设"
                      value={selectedPath.preset}
                      onChange={(event) => setPathPreset(selectedPath.id, event.target.value)}
                    >
                      {WALL_PRESET_CATALOG.map((preset) => (
                        <option key={preset.id} value={preset.id}>{preset.label}</option>
                      ))}
                    </select>
                  </label>
                  <NumberField
                    label="高度（m）" ariaLabel="围墙高度" min={0.5} max={4} step={0.1} clamp
                    value={selectedPath.params.height ?? wallPresetOf(selectedPath.preset).defaultHeight}
                    onCommit={(value) => setPathParam(selectedPath.id, 'height', value)}
                  />
                  <NumberField
                    label="厚度（m）" ariaLabel="围墙厚度" min={0.08} max={1} step={0.02} clamp
                    value={selectedPath.params.width}
                    onCommit={(value) => setPathParam(selectedPath.id, 'width', value)}
                  />
                  {selectedPath.preset === 'iron-fence' && (
                    <NumberField
                      label="柱距（m）" ariaLabel="围墙柱距" min={1} max={6} step={0.1} clamp
                      value={selectedPath.params.postSpacing
                        ?? wallPresetOf(selectedPath.preset).defaultPostSpacing
                        ?? 2.5}
                      onCommit={(value) => setPathParam(selectedPath.id, 'postSpacing', value)}
                    />
                  )}
                </div>
              )}
              {selectedPath && selectedPath.category === 'hedge' && (
                <div className="path-fields" data-testid="path-fields" role="group" aria-label="绿篱属性">
                  <h2>绿篱属性</h2>
                  {generationLabel && (
                    <p
                      className={generationState?.status === 'failed'
                        ? 'generation-status failed'
                        : 'generation-status'}
                      data-testid="path-generation-status"
                    >
                      {generationLabel}
                    </p>
                  )}
                  <dl>
                    <dt>类别</dt><dd>绿篱</dd>
                    <dt>长度</dt><dd>{polylineLength(selectedPath.points).toFixed(2)} m</dd>
                  </dl>
                  {/* 绿篱预设下拉（计划 Task 8）：切换＝单命令同改预设与配方默认
                      （厚度/高度/密度，撤销/重做一次覆盖；两预设同 owner 原位重算）。 */}
                  <label>
                    预设
                    <select
                      aria-label="绿篱预设"
                      value={selectedPath.preset}
                      onChange={(event) => setPathPreset(selectedPath.id, event.target.value)}
                    >
                      {HEDGE_PRESET_CATALOG.map((preset) => (
                        <option key={preset.id} value={preset.id}>{preset.label}</option>
                      ))}
                    </select>
                  </label>
                  <NumberField
                    label="高度（m）" ariaLabel="绿篱高度" min={0.3} max={2} step={0.05} clamp
                    value={selectedPath.params.height ?? hedgePresetOf(selectedPath.preset).defaultHeight}
                    onCommit={(value) => setPathParam(selectedPath.id, 'height', value)}
                  />
                  <NumberField
                    label="厚度（m）" ariaLabel="绿篱厚度" min={0.2} max={2} step={0.05} clamp
                    value={selectedPath.params.width}
                    onCommit={(value) => setPathParam(selectedPath.id, 'width', value)}
                  />
                  <NumberField
                    label="密度" ariaLabel="绿篱密度" min={0.2} max={4} step={0.1} clamp
                    value={selectedPath.params.density ?? hedgePresetOf(selectedPath.preset).defaultDensity}
                    onCommit={(value) => setPathParam(selectedPath.id, 'density', value)}
                  />
                  {/* 有机绿篱带＝散布资产层（Task 12 脱离入口；修剪绿篱体是构造，无脱离）。 */}
                  {selectedPath.preset === 'organic-band' && (
                    <DetachAssetLayerButton
                      target={{ kind: 'path', id: selectedPath.id }}
                      sourceName={detachSourceNameOf(project, { kind: 'path', id: selectedPath.id })}
                    />
                  )}
                </div>
              )}
              {selectedPath && selectedPath.category === 'road' && (
                <div className="path-fields" data-testid="path-fields" role="group" aria-label="道路属性">
                  <h2>道路属性</h2>
                  {generationLabel && (
                    <p
                      className={generationState?.status === 'failed'
                        ? 'generation-status failed'
                        : 'generation-status'}
                      data-testid="path-generation-status"
                    >
                      {generationLabel}
                    </p>
                  )}
                  <dl>
                    <dt>类别</dt><dd>道路</dd>
                    <dt>长度</dt><dd>{polylineLength(selectedPath.points).toFixed(2)} m</dd>
                  </dl>
                  {/* 道路预设下拉激活（计划 Task 6）：替换静态文本；切换＝单命令同改
                      预设与默认宽度（撤销/重做一次覆盖）。 */}
                  <label>
                    预设
                    <select
                      aria-label="道路预设"
                      value={selectedPath.preset}
                      onChange={(event) => setPathPreset(selectedPath.id, event.target.value)}
                    >
                      {ROAD_PRESET_CATALOG.map((preset) => (
                        <option key={preset.id} value={preset.id}>{preset.label}</option>
                      ))}
                    </select>
                  </label>
                  <NumberField
                    label="宽度" ariaLabel="道路宽度" min={0.5} max={8} step={0.1}
                    value={selectedPath.params.width}
                    onCommit={(value) => setPathParam(selectedPath.id, 'width', value)}
                  />
                </div>
              )}
              {selectedAsset && (
                <div className="asset-fields" data-testid="asset-fields" role="group" aria-label="资产属性">
                  <h2>资产属性</h2>
                  <p className="property-asset-name">{selectedAsset.name}</p>
                  <dl>
                    <dt>支撑高度</dt>
                    <dd data-testid="asset-support-y">{selectedAsset.position[1].toFixed(2)} m</dd>
                  </dl>
                  <NumberField
                    label="位置 X" ariaLabel="资产位置 X" min={-500} max={500} step={0.1}
                    value={selectedAsset.position[0]}
                    onCommit={(value) => updateAssetTransform(selectedAsset.id, {
                      position: [value, selectedAsset.position[1], selectedAsset.position[2]],
                    }, { label: '移动资产', coalesceKey: `asset:${selectedAsset.id}:position` })}
                  />
                  <NumberField
                    label="位置 Z" ariaLabel="资产位置 Z" min={-500} max={500} step={0.1}
                    value={selectedAsset.position[2]}
                    onCommit={(value) => updateAssetTransform(selectedAsset.id, {
                      position: [selectedAsset.position[0], selectedAsset.position[1], value],
                    }, { label: '移动资产', coalesceKey: `asset:${selectedAsset.id}:position` })}
                  />
                  <NumberField
                    label="旋转（°）" ariaLabel="资产旋转" min={-360} max={360} step={1}
                    value={Math.round((selectedAsset.rotationY * 180) / Math.PI)}
                    onCommit={(value) => updateAssetTransform(selectedAsset.id, {
                      rotationY: (value * Math.PI) / 180,
                    }, { label: '旋转资产', coalesceKey: `asset:${selectedAsset.id}:rotationY` })}
                  />
                  <NumberField
                    label="缩放" ariaLabel="资产缩放" min={0.1} max={10} step={0.1} clamp
                    value={selectedAsset.scale}
                    onCommit={(value) => updateAssetTransform(selectedAsset.id, {
                      scale: value,
                    }, { label: '缩放资产', coalesceKey: `asset:${selectedAsset.id}:scale` })}
                  />
                </div>
              )}
              {selectedReference && (
                <div className="reference-fields" data-testid="reference-fields" role="group" aria-label="参考底图属性">
                  <h2>参考底图</h2>
                  <p className="property-reference-name">{selectedReference.name}</p>
                  <dl>
                    <dt>宽高比</dt><dd>{selectedReference.aspectRatio.toFixed(3)}</dd>
                  </dl>
                  <NumberField
                    label="位置 X" ariaLabel="底图位置 X" min={-500} max={500} step={0.1}
                    value={selectedReference.position[0]}
                    onCommit={(value) => updateReferenceImage({
                      position: [value, selectedReference.position[1]],
                    }, { label: '移动底图', coalesceKey: 'reference:position' })}
                  />
                  <NumberField
                    label="位置 Z" ariaLabel="底图位置 Z" min={-500} max={500} step={0.1}
                    value={selectedReference.position[1]}
                    onCommit={(value) => updateReferenceImage({
                      position: [selectedReference.position[0], value],
                    }, { label: '移动底图', coalesceKey: 'reference:position' })}
                  />
                  <NumberField
                    label="旋转（°）" ariaLabel="底图旋转" min={-360} max={360} step={1}
                    value={Math.round((selectedReference.rotation * 180) / Math.PI)}
                    onCommit={(value) => updateReferenceImage({
                      rotation: (value * Math.PI) / 180,
                    }, { label: '旋转底图', coalesceKey: 'reference:rotation' })}
                  />
                  <NumberField
                    label="缩放" ariaLabel="底图缩放" min={0.1} max={10} step={0.1} clamp
                    value={selectedReference.scale}
                    onCommit={(value) => updateReferenceImage({
                      scale: value,
                    }, { label: '缩放底图', coalesceKey: 'reference:scale' })}
                  />
                  <NumberField
                    label="透明度" ariaLabel="底图透明度" min={0} max={1} step={0.05}
                    value={selectedReference.opacity}
                    onCommit={(value) => updateReferenceImage({
                      opacity: value,
                    }, { label: '调整底图透明度', coalesceKey: 'reference:opacity' })}
                  />
                  <label>
                    <input
                      type="checkbox"
                      aria-label="显示参考底图"
                      checked={referenceLayerVisible}
                      onChange={() => toggleLayer('layer-reference')}
                    />
                    显示参考底图（随参考图层）
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      aria-label="锁定底图"
                      checked={selectedReference.locked}
                      onChange={(event) => updateReferenceImage({
                        locked: event.target.checked,
                      }, { label: event.target.checked ? '锁定底图' : '解锁底图' })}
                    />
                    锁定底图
                  </label>
                  <button type="button" onClick={() => resetReferenceImage()}>复位底图</button>
                </div>
              )}
            </>
          ) : (
            <GlobalContext />
          )}
        </div>
      )}
    </aside>
  );
}
