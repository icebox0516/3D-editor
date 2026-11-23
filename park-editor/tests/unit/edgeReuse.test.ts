import { describe, expect, it } from 'vitest';
import { createDefaultProject, type Region, type Vec2 } from '../../src/domain/project';
import {
  applyOpenings,
  buildEdgeReusePreview,
  chainEdges,
  nearestOutlineEdge,
  offsetChain,
  polylineArcLength,
  resolveEdgeChainForPreview,
} from '../../src/generation/edgeReuse';
import { useEditorStore } from '../../src/state/editorStore';

/**
 * 计划 Task 10 定向 unit：轮廓边线转路径快照（纯函数＋store 命令语义）。
 * - chainEdges：全外环＝闭合链；起止边＝连续边链（沿轮廓方向、支持环绕）；
 *   内环默认不选——Region.outline 为单一外环（无洞环），链只取该外环；
 * - offsetChain：内/外偏移方向与距离正确（闭合环走 Clipper 闭合多边形偏移，
 *   凹多边形不翻转；开放链走 miter 横向偏移，内侧由外环书序决定）；
 * - applyOpenings：开口段移除切分（闭合环开口＝1 段开放折线；多开口＝多段；
 *   环绕/合并/过宽边界正确）；
 * - buildEdgeReusePreview：链→偏移→开口三段合成（快照点集的单一推导）；
 * - store：预览态不进撤销栈；确认＝一条命令（多段一次可撤销）；源区域轮廓
 *   后续修改不联动快照；路径类别可后续切换（单命令）。
 */

const RECT: Vec2[] = [
  { x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 },
];

/** 凹 L 形（CCW，面积 20＝底臂 6×2＋左臂 2×4；reflex 顶点 (2,2)）。 */
const L_SHAPE: Vec2[] = [
  { x: 0, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 2 }, { x: 2, y: 2 }, { x: 2, y: 6 }, { x: 0, y: 6 },
];

function shoelaceArea(points: ReadonlyArray<Vec2>): number {
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % points.length]!;
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

/** 射线法点在多边形内（边界点视作在内——Clipper 整数坐标下偏移点不落边）。 */
function pointInPolygon(point: Vec2, polygon: ReadonlyArray<Vec2>): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const a = polygon[i]!;
    const b = polygon[j]!;
    if ((a.y > point.y) !== (b.y > point.y)
      && point.x < ((b.x - a.x) * (point.y - a.y)) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  return inside;
}

function expectPointsClose(actual: ReadonlyArray<Vec2>, expected: ReadonlyArray<Vec2>, precision = 6): void {
  expect(actual.length).toBe(expected.length);
  for (let i = 0; i < expected.length; i += 1) {
    expect(actual[i]!.x).toBeCloseTo(expected[i]!.x, precision);
    expect(actual[i]!.y).toBeCloseTo(expected[i]!.y, precision);
  }
}

/* ------------------------------ chainEdges ------------------------------ */

describe('chainEdges：外环与连续边链', () => {
  it('缺省起止边＝全外环闭合链（点序保持、边索引全集、取向标注）', () => {
    const chain = chainEdges(RECT);
    expect(chain.closed).toBe(true);
    expectPointsClose(chain.points, RECT);
    expect(chain.edgeIndices).toEqual([0, 1, 2, 3]);
    expect(chain.outlineCCW).toBe(true);
  });

  it('返回点为拷贝（改结果不影响源轮廓）', () => {
    const outline = RECT.map((p) => ({ ...p }));
    const chain = chainEdges(outline);
    chain.points[0]!.x = 999;
    expect(outline[0]!.x).toBe(0);
    expect(chain.points[0]).not.toBe(outline[0]);
  });

  it('起止边沿轮廓方向取连续边链（开放、含两端顶点）', () => {
    const chain = chainEdges(RECT, 1, 3);
    expect(chain.closed).toBe(false);
    expectPointsClose(chain.points, [
      { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }, { x: 0, y: 0 },
    ]);
    expect(chain.edgeIndices).toEqual([1, 2, 3]);
  });

  it('起止边支持环绕（末边→首边）', () => {
    const chain = chainEdges(RECT, 3, 1);
    expect(chain.closed).toBe(false);
    expectPointsClose(chain.points, [
      { x: 0, y: 10 }, { x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 },
    ]);
    expect(chain.edgeIndices).toEqual([3, 0, 1]);
  });

  it('起止同一边＝单边开放链', () => {
    const chain = chainEdges(RECT, 2, 2);
    expect(chain.closed).toBe(false);
    expectPointsClose(chain.points, [{ x: 10, y: 10 }, { x: 0, y: 10 }]);
    expect(chain.edgeIndices).toEqual([2]);
  });

  it('CW 外环照常成链（取向标注为 false，供偏移定向）', () => {
    const chain = chainEdges([...RECT].reverse());
    expect(chain.closed).toBe(true);
    expect(chain.outlineCCW).toBe(false);
  });

  it('非法边索引与不足三点轮廓显式报错', () => {
    expect(() => chainEdges(RECT, 0, 4)).toThrow();
    expect(() => chainEdges(RECT, -1, 2)).toThrow();
    expect(() => chainEdges(RECT, 0.5, 2)).toThrow();
    expect(() => chainEdges([{ x: 0, y: 0 }, { x: 1, y: 0 }])).toThrow();
  });
});

/* ------------------------------ offsetChain ------------------------------ */

describe('offsetChain：内/外偏移方向与距离', () => {
  it('闭合外环内缩：矩形 10×10 内缩 1 → 8×8、取向不变', () => {
    const chain = chainEdges(RECT);
    const inner = offsetChain(chain, 'inner', 1);
    expect(inner.length).toBe(4);
    const xs = inner.map((p) => p.x);
    const ys = inner.map((p) => p.y);
    expect(Math.min(...xs)).toBeCloseTo(1, 3);
    expect(Math.max(...xs)).toBeCloseTo(9, 3);
    expect(Math.min(...ys)).toBeCloseTo(1, 3);
    expect(Math.max(...ys)).toBeCloseTo(9, 3);
    expect(shoelaceArea(inner)).toBeCloseTo(64, 3);
    expect(shoelaceArea(inner)).toBeGreaterThan(0);
  });

  it('闭合外环外扩：矩形外扩 1 → 12×12、面积增加', () => {
    const outer = offsetChain(chainEdges(RECT), 'outer', 1);
    expect(Math.abs(shoelaceArea(outer))).toBeCloseTo(144, 3);
    const xs = outer.map((p) => p.x);
    expect(Math.min(...xs)).toBeCloseTo(-1, 3);
    expect(Math.max(...xs)).toBeCloseTo(11, 3);
  });

  it('凹多边形（L 形）内缩不翻转：全部点在原形内、reflex miter 点在位、面积收缩', () => {
    const inner = offsetChain(chainEdges(L_SHAPE), 'inner', 0.5);
    expect(inner.length).toBeGreaterThanOrEqual(3);
    for (const point of inner) {
      expect(pointInPolygon(point, L_SHAPE)).toBe(true);
    }
    // reflex 顶点 (2,2) 的 miter 内缩交点 (1.5,1.5) 必须在结果上（凹角向内收口）。
    expect(inner.some((p) => Math.abs(p.x - 1.5) < 1e-3 && Math.abs(p.y - 1.5) < 1e-3)).toBe(true);
    // 内缩 L：两臂各 5×1、重叠 1×1 → 面积 5＋5−1＝9。
    expect(shoelaceArea(inner)).toBeCloseTo(9, 3);
    expect(shoelaceArea(inner)).toBeGreaterThan(0);
    const xs = inner.map((p) => p.x);
    const ys = inner.map((p) => p.y);
    expect(Math.min(...xs)).toBeCloseTo(0.5, 3);
    expect(Math.max(...xs)).toBeCloseTo(5.5, 3);
    expect(Math.min(...ys)).toBeCloseTo(0.5, 3);
    expect(Math.max(...ys)).toBeCloseTo(5.5, 3);
  });

  it('凹多边形外扩：面积增加、包络外扩 0.5', () => {
    const outer = offsetChain(chainEdges(L_SHAPE), 'outer', 0.5);
    expect(shoelaceArea(outer)).toBeGreaterThan(20);
    const xs = outer.map((p) => p.x);
    const ys = outer.map((p) => p.y);
    expect(Math.min(...xs)).toBeCloseTo(-0.5, 3);
    expect(Math.max(...xs)).toBeCloseTo(6.5, 3);
    expect(Math.min(...ys)).toBeCloseTo(-0.5, 3);
    expect(Math.max(...ys)).toBeCloseTo(6.5, 3);
  });

  it('过度内缩（距离大于内切半径）返回空数组，不产出翻转几何', () => {
    expect(offsetChain(chainEdges(RECT), 'inner', 100)).toEqual([]);
  });

  it('距离 0 或负值＝原链点拷贝', () => {
    const chain = chainEdges(RECT);
    expectPointsClose(offsetChain(chain, 'inner', 0), RECT);
    expectPointsClose(offsetChain(chain, 'outer', -2), RECT);
  });

  it('开放直边链：内侧＝外环内侧法线方向、距离精确（CCW 矩形底边内侧向上）', () => {
    const chain = chainEdges(RECT, 0, 0);
    expectPointsClose(offsetChain(chain, 'inner', 2), [{ x: 0, y: 2 }, { x: 10, y: 2 }]);
    expectPointsClose(offsetChain(chain, 'outer', 2), [{ x: 0, y: -2 }, { x: 10, y: -2 }]);
  });

  it('开放折线链转角 miter：角点沿角平分向内缩（精确交点）', () => {
    // L 形边 1..3：v1(6,0)→v2(6,2)→v3(2,2)→v4(2,6)；内缩 0.5 的两角点均为
    // 顶点 + (−0.5,−0.5)（90° 角平分 × 1/cos45°×0.5 恰为 (−0.5,−0.5)）。
    const chain = chainEdges(L_SHAPE, 1, 3);
    expectPointsClose(offsetChain(chain, 'inner', 0.5), [
      { x: 5.5, y: 0 }, { x: 5.5, y: 1.5 }, { x: 1.5, y: 1.5 }, { x: 1.5, y: 6 },
    ]);
    expectPointsClose(offsetChain(chain, 'outer', 0.5), [
      { x: 6.5, y: 0 }, { x: 6.5, y: 2.5 }, { x: 2.5, y: 2.5 }, { x: 2.5, y: 6 },
    ]);
  });

  it('CW 外环的开放链内偏移方向随取向翻转（内侧仍指向多边形内部）', () => {
    const cw = [...RECT].reverse();
    // 反转后边 0＝顶边 (0,10)→(10,10)：CW 书序下内侧在行进右侧（y<10）。
    const chain = chainEdges(cw, 0, 0);
    expectPointsClose(offsetChain(chain, 'inner', 2), [{ x: 0, y: 8 }, { x: 10, y: 8 }]);
  });
});

/* ------------------------------ applyOpenings ------------------------------ */

describe('applyOpenings：开口段移除切分', () => {
  it('闭合环单开口＝1 段开放折线（长度=周长−口宽、端点为插值点）', () => {
    const segments = applyOpenings(RECT, true, [{ at: 5, width: 2 }]);
    expect(segments.length).toBe(1);
    expect(segments[0]!.length).toBe(6);
    expectPointsClose(segments[0]!, [
      { x: 6, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }, { x: 0, y: 10 }, { x: 0, y: 0 }, { x: 4, y: 0 },
    ]);
    expect(polylineArcLength(segments[0]!, false)).toBeCloseTo(38, 6);
  });

  it('闭合环双开口＝2 段（各段长度=周长−两口宽）', () => {
    const segments = applyOpenings(RECT, true, [
      { at: 5, width: 2 }, { at: 25, width: 2 },
    ]);
    expect(segments.length).toBe(2);
    expect(polylineArcLength(segments[0]!, false)).toBeCloseTo(18, 6);
    expect(polylineArcLength(segments[1]!, false)).toBeCloseTo(18, 6);
  });

  it('开口跨接缝（at 近 0）环绕处理：仍为 1 段、长度=周长−口宽', () => {
    const segments = applyOpenings(RECT, true, [{ at: 0.5, width: 2 }]);
    expect(segments.length).toBe(1);
    expect(polylineArcLength(segments[0]!, false)).toBeCloseTo(38, 6);
    expectPointsClose([segments[0]![0]!, segments[0]![segments[0]!.length - 1]!], [
      { x: 1.5, y: 0 }, { x: 0, y: 0.5 },
    ]);
  });

  it('重叠开口合并为一段移除', () => {
    const segments = applyOpenings(RECT, true, [
      { at: 5, width: 4 }, { at: 7, width: 4 },
    ]);
    expect(segments.length).toBe(1);
    // 两口并集 [3,9]＝移除 6m → 保留 34m。
    expect(polylineArcLength(segments[0]!, false)).toBeCloseTo(34, 6);
  });

  it('开放折线单开口＝2 段、跨顶点开口插值正确', () => {
    const open: Vec2[] = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }];
    const segments = applyOpenings(open, false, [{ at: 10, width: 2 }]);
    expect(segments.length).toBe(2);
    expectPointsClose(segments[0]!, [{ x: 0, y: 0 }, { x: 9, y: 0 }]);
    expectPointsClose(segments[1]!, [{ x: 10, y: 1 }, { x: 10, y: 10 }]);
  });

  it('无开口或零宽＝原折线单段拷贝', () => {
    expect(applyOpenings(RECT, true, [])).toEqual([RECT]);
    expect(applyOpenings(RECT, true, [{ at: 5, width: 0 }])).toEqual([RECT]);
    const segments = applyOpenings(RECT, true, []);
    expect(segments[0]![0]).not.toBe(RECT[0]);
  });

  it('口宽不小于折线长＝空结果（不产生退化段）', () => {
    const open: Vec2[] = [{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }];
    expect(applyOpenings(open, false, [{ at: 10, width: 21 }])).toEqual([]);
    expect(applyOpenings(RECT, true, [{ at: 5, width: 40 }])).toEqual([]);
  });
});

/* ------------------------------ buildEdgeReusePreview ------------------------------ */

describe('buildEdgeReusePreview：链→偏移→开口合成', () => {
  it('半选态（已点起始边、未点结束边）归一为全外环预览，不抛错', () => {
    // 交互中间态：首点已定、终点未定——链未定义，预览/状态/确认统一回落全环。
    const chain = resolveEdgeChainForPreview(RECT, 2, null);
    expect(chain.closed).toBe(true);
    expectPointsClose(chain.points, RECT);
    const preview = buildEdgeReusePreview(RECT, {
      startEdge: 2, endEdge: null, side: 'inner', distance: 0, openingAt: 0.5, openingWidth: 0,
    });
    expect(preview.closed).toBe(true);
    expect(preview.segments.length).toBe(1);
  });

  it('全外环零偏移无开口＝闭合快照（segments 单段、closed=true）', () => {    const preview = buildEdgeReusePreview(RECT, {
      startEdge: null, endEdge: null, side: 'inner', distance: 0, openingAt: 0.5, openingWidth: 0,
    });
    expect(preview.closed).toBe(true);
    expect(preview.segments.length).toBe(1);
    expectPointsClose(preview.segments[0]!, RECT);
  });

  it('全外环＋开口＝单段开放快照（closed=false）', () => {
    const preview = buildEdgeReusePreview(RECT, {
      startEdge: null, endEdge: null, side: 'inner', distance: 0, openingAt: 0.125, openingWidth: 2,
    });
    expect(preview.closed).toBe(false);
    expect(preview.segments.length).toBe(1);
    expect(polylineArcLength(preview.segments[0]!, false)).toBeCloseTo(38, 3);
  });

  it('局部边链＋开口＝2 段开放快照', () => {
    const preview = buildEdgeReusePreview(RECT, {
      startEdge: 1, endEdge: 2, side: 'outer', distance: 1, openingAt: 0.5, openingWidth: 2,
    });
    expect(preview.closed).toBe(false);
    expect(preview.segments.length).toBe(2);
  });

  it('过度内缩＝空 segments（确认入口应禁用）', () => {
    const preview = buildEdgeReusePreview(RECT, {
      startEdge: null, endEdge: null, side: 'inner', distance: 100, openingAt: 0.5, openingWidth: 0,
    });
    expect(preview.segments).toEqual([]);
  });
});

/* ------------------------------ nearestOutlineEdge ------------------------------ */

describe('nearestOutlineEdge：边拾取', () => {
  it('边中点拾取到该边；超出容差返回 null', () => {
    expect(nearestOutlineEdge(RECT, { x: 5, y: 0 }, 0.9)).toBe(0);
    expect(nearestOutlineEdge(RECT, { x: 10, y: 5 }, 0.9)).toBe(1);
    expect(nearestOutlineEdge(RECT, { x: -5, y: 0 }, 0.9)).toBeNull();
    expect(nearestOutlineEdge(RECT, { x: 5, y: 5 }, 0.9)).toBeNull();
  });

  it('顶点附近取更近的边', () => {
    expect(nearestOutlineEdge(RECT, { x: 9.8, y: 0.1 }, 0.9)).toBe(0);
  });
});

/* ------------------------------ store 命令语义 ------------------------------ */

function regionFixture(outline: Vec2[], id = 'reg-1'): Region {
  return {
    id, kind: 'region', name: '测试区域', layerId: 'layer-regions',
    category: null, preset: null, outline,
    params: { density: 1, height: 0.18 }, seed: 7,
  };
}

function resetStoreWithRegion(outline: Vec2[]): void {
  useEditorStore.getState().reset({
    ...createDefaultProject(),
    regions: [regionFixture(outline)],
  });
  useEditorStore.setState({ undoStack: [], redoStack: [], revision: 0 });
}

describe('editorStore 边线转路径：预览态/确认/撤销/不联动', () => {
  it('begin/update/pick 只写预览态，不进撤销栈、不改设计源', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    let state = useEditorStore.getState();
    expect(state.edgeReuse).toEqual({
      regionId: 'reg-1', category: 'wall', startEdge: null, endEdge: null,
      side: 'inner', distance: 0, openingAt: 0.5, openingWidth: 0,
    });
    state.updateEdgeReuse({ distance: 1, side: 'outer' });
    state.pickEdgeReuseEdge(2);
    state.pickEdgeReuseEdge(3);
    state = useEditorStore.getState();
    expect(state.edgeReuse!.distance).toBe(1);
    expect(state.edgeReuse!.startEdge).toBe(2);
    expect(state.edgeReuse!.endEdge).toBe(3);
    expect(state.undoStack).toHaveLength(0);
    expect(state.project.paths).toHaveLength(0);
    expect(state.project.regions).toHaveLength(1);
    // 第三次点选重启链（新起点、清终点）。
    state.pickEdgeReuseEdge(1);
    expect(useEditorStore.getState().edgeReuse).toMatchObject({ startEdge: 1, endEdge: null });
  });

  it('全外环确认＝1 条闭合围墙路径（首尾相接）、一条命令可撤销/重做', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    store.updateEdgeReuse({ distance: 1 });
    store.confirmEdgeReuse();
    let state = useEditorStore.getState();
    expect(state.edgeReuse).toBeNull();
    expect(state.project.paths).toHaveLength(1);
    expect(state.undoStack).toHaveLength(1);
    const path = state.project.paths[0]!;
    expect(path.category).toBe('wall');
    expect(path.preset).toBe('solid-wall');
    expect(path.params.width).toBeCloseTo(0.24, 5);
    expect(path.params.height).toBeCloseTo(2.2, 5);
    expect(path.layerId).toBe('layer-paths');
    // 闭合快照：首点复写到末尾（围墙沿环闭合）。
    expect(path.points.length).toBe(5);
    const first = path.points[0]!;
    const last = path.points[4]!;
    expect([last.x, last.y]).toEqual([first.x, first.y]);
    const xs = path.points.map((p) => p.x);
    const ys = path.points.map((p) => p.y);
    expect(Math.min(...xs)).toBeCloseTo(1, 3);
    expect(Math.max(...xs)).toBeCloseTo(9, 3);
    expect(Math.min(...ys)).toBeCloseTo(1, 3);
    expect(Math.max(...ys)).toBeCloseTo(9, 3);
    expect(state.selection).toEqual({ kind: 'path', id: path.id });

    useEditorStore.getState().undo();
    state = useEditorStore.getState();
    expect(state.project.paths).toHaveLength(0);
    expect(state.project.regions).toHaveLength(1);
    useEditorStore.getState().redo();
    expect(useEditorStore.getState().project.paths).toHaveLength(1);
  });

  it('局部边链＋开口确认＝2 条绿篱路径同一条命令（一次撤销全撤）', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'hedge');
    store.pickEdgeReuseEdge(1);
    store.pickEdgeReuseEdge(2);
    store.updateEdgeReuse({ side: 'outer', distance: 0.5, openingWidth: 2, openingAt: 0.5 });
    store.confirmEdgeReuse();
    let state = useEditorStore.getState();
    expect(state.project.paths).toHaveLength(2);
    expect(state.undoStack).toHaveLength(1);
    for (const path of state.project.paths) {
      expect(path.category).toBe('hedge');
      expect(path.preset).toBe('formal-hedge');
      expect(path.params.width).toBeCloseTo(0.5, 5);
      expect(path.params.height).toBeCloseTo(0.9, 5);
      // 开放快照不首尾复写。
      const first = path.points[0]!;
      const last = path.points[path.points.length - 1]!;
      expect([last.x, last.y]).not.toEqual([first.x, first.y]);
    }
    useEditorStore.getState().undo();
    state = useEditorStore.getState();
    expect(state.project.paths).toHaveLength(0);
    expect(state.project.regions).toHaveLength(1);
  });

  it('预览态不产路径；取消清态无命令', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    store.updateEdgeReuse({ distance: 2, openingWidth: 3 });
    store.cancelEdgeReuse();
    const state = useEditorStore.getState();
    expect(state.edgeReuse).toBeNull();
    expect(state.undoStack).toHaveLength(0);
    expect(state.project.paths).toHaveLength(0);
  });

  it('源轮廓后续修改不联动快照（路径点保持确认时拷贝）', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    store.confirmEdgeReuse();
    const snapshot = JSON.stringify(useEditorStore.getState().project.paths[0]!.points);
    // 模拟顶点拖动命令：区域轮廓顶点 0 改位。
    useEditorStore.getState().execute({
      id: crypto.randomUUID(), label: '调整区域顶点', scope: { kind: 'region', id: 'reg-1' },
      patches: [{ path: ['regions', 0, 'outline', 0], before: RECT[0], after: { x: -4, y: -4 } }],
    });
    const state = useEditorStore.getState();
    expect(JSON.stringify(state.project.paths[0]!.points)).toBe(snapshot);
    expect(state.project.regions[0]!.outline[0]).toEqual({ x: -4, y: -4 });
  });

  it('区域消失时确认安全清态不产路径', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    useEditorStore.setState({
      project: { ...useEditorStore.getState().project, regions: [] },
    });
    store.confirmEdgeReuse();
    const state = useEditorStore.getState();
    expect(state.edgeReuse).toBeNull();
    expect(state.project.paths).toHaveLength(0);
  });

  it('路径类别可后续切换：单命令同改类别＋预设＋配方默认参数', () => {
    resetStoreWithRegion(RECT);
    const store = useEditorStore.getState();
    store.beginEdgeReuse('reg-1', 'wall');
    store.confirmEdgeReuse();
    const pathId = useEditorStore.getState().project.paths[0]!.id;
    useEditorStore.getState().setPathCategory(pathId, 'hedge');
    let path = useEditorStore.getState().project.paths[0]!;
    expect(path.category).toBe('hedge');
    expect(path.preset).toBe('formal-hedge');
    expect(path.params.width).toBeCloseTo(0.5, 5);
    expect(path.params.height).toBeCloseTo(0.9, 5);
    expect(path.params.density).toBeCloseTo(1, 5);
    expect(useEditorStore.getState().undoStack).toHaveLength(2);
    useEditorStore.getState().undo();
    path = useEditorStore.getState().project.paths[0]!;
    expect(path.category).toBe('wall');
    expect(path.preset).toBe('solid-wall');
    // 相同类别切换不产生命令。
    const before = useEditorStore.getState().undoStack.length;
    useEditorStore.getState().setPathCategory(pathId, 'wall');
    expect(useEditorStore.getState().undoStack).toHaveLength(before);
  });
});
