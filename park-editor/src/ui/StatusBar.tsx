import { useEditorStore } from '../state/editorStore';
import { polygonArea } from '../domain/polygon';
import type { Vec2 } from '../domain/project';

function formatCoordinate(value: number): string {
  return (Number.isFinite(value) ? value : 0).toFixed(2);
}

/** 折线长度：相邻设计点欧氏距离之和（米）。 */
function polylineLength(points: ReadonlyArray<Vec2>): number {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += Math.hypot(points[i]!.x - points[i - 1]!.x, points[i]!.y - points[i - 1]!.y);
  }
  return total;
}

export function StatusBar() {
  const cursor = useEditorStore((state) => state.cursor);
  const selection = useEditorStore((state) => state.selection);
  const draft = useEditorStore((state) => state.draft);
  const tool = useEditorStore((state) => state.tool);
  const regions = useEditorStore((state) => state.project.regions);
  const paths = useEditorStore((state) => state.project.paths);
  const generation = useEditorStore((state) => state.generation);
  const fileStatus = useEditorStore((state) => state.fileStatus);
  const selectedRegion = selection?.kind === 'region'
    ? regions.find((region) => region.id === selection.id)
    : undefined;
  const selectedPath = selection?.kind === 'path'
    ? paths.find((path) => path.id === selection.id)
    : undefined;
  const areaPoints: ReadonlyArray<Vec2> | undefined = draft?.points.length
    ? draft.points
    : selectedRegion?.outline;
  const area = areaPoints && areaPoints.length >= 3 ? polygonArea(areaPoints) : null;
  // 道路草稿或选中道路时显示相邻设计点欧氏距离之和（计划 Task 6 Step 4）。
  const lengthPoints: ReadonlyArray<Vec2> | undefined
    = tool === 'draw-path' && draft?.points.length ? draft.points : selectedPath?.points;
  const length = lengthPoints && lengthPoints.length >= 2 ? polylineLength(lengthPoints) : null;
  const draftError = draft?.errors[0];
  const generationEntry = Object.entries(generation)
    .find(([, state]) => state.status !== 'ready');
  let generationStatus: string | null = null;
  if (generationEntry?.[1].status === 'pending') generationStatus = '生成中…';
  if (generationEntry?.[1].status === 'failed') {
    generationStatus = `生成失败，已保留上一次结果：${generationEntry[1].message ?? ''}`;
  }

  return (
    <footer className="status-bar">
      <span>米</span>
      <span data-testid="status-cursor">
        X {formatCoordinate(cursor?.x ?? 0)} Y {formatCoordinate(cursor?.y ?? 0)}
      </span>
      {area !== null && <span data-testid="status-area">面积 {area.toFixed(2)} m²</span>}
      {length !== null && <span data-testid="status-length">长度 {length.toFixed(2)} m</span>}
      {draftError && <span className="status-error" data-testid="status-draft-error">{draftError}</span>}
      {fileStatus && (
        <span
          className={fileStatus.kind === 'error' ? 'status-error' : 'status-file'}
          data-testid="file-status"
        >
          {fileStatus.text}
        </span>
      )}
      {generationStatus && (
        <span
          className={generationEntry![1].status === 'failed' ? 'status-error' : 'status-generation'}
          data-testid="generation-status"
        >
          {generationStatus}
        </span>
      )}
      <span className="selection-status" data-testid="status-selection">已选 {selection ? 1 : 0}</span>
    </footer>
  );
}
