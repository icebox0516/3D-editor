import { describe, expect, it } from 'vitest';
import {
  pointInPolygon,
  polygonArea,
  segmentsIntersect,
  validatePolygon,
} from '../../src/domain/polygon';
import type { Vec2 } from '../../src/domain/project';

const square: Vec2[] = [
  { x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 },
];
const bowtie: Vec2[] = [
  { x: 0, y: 0 }, { x: 2, y: 2 }, { x: 2, y: 0 }, { x: 0, y: 2 },
];

describe('validatePolygon', () => {
  it('rejects fewer than three vertices', () => {
    expect(validatePolygon([{ x: 0, y: 0 }, { x: 1, y: 0 }])).toContain('至少需要 3 个顶点');
    expect(validatePolygon([])).toContain('至少需要 3 个顶点');
  });

  it('rejects collinear outlines with zero area', () => {
    expect(validatePolygon([{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }]))
      .toContain('轮廓面积必须大于 0');
  });

  it('rejects self-intersecting outlines', () => {
    expect(validatePolygon(bowtie)).toContain('轮廓不能自交');
  });

  it('accepts a valid square with no messages', () => {
    expect(validatePolygon(square)).toEqual([]);
  });

  it('rejects duplicated neighbouring vertices including the closing pair', () => {
    expect(validatePolygon([
      { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 },
    ])).toContain('相邻顶点不能重复');
    expect(validatePolygon([
      { x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 }, { x: 0, y: 0 },
    ])).toContain('相邻顶点不能重复');
  });

  it('rejects non-finite coordinates', () => {
    expect(validatePolygon([
      { x: Number.NaN, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 4 }, { x: 0, y: 4 },
    ])).toContain('顶点坐标必须是有限数');
    expect(validatePolygon([
      { x: 0, y: 0 }, { x: 4, y: Number.POSITIVE_INFINITY }, { x: 4, y: 4 }, { x: 0, y: 4 },
    ])).toContain('顶点坐标必须是有限数');
  });

  it('reports vertex-count problems before geometric ones', () => {
    const messages = validatePolygon([{ x: Number.NaN, y: Number.NaN }]);
    expect(messages[0]).toBe('至少需要 3 个顶点');
  });
});

describe('polygonArea', () => {
  it('computes the shoelace area for a square', () => {
    expect(polygonArea(square)).toBeCloseTo(16, 10);
  });

  it('returns the absolute area regardless of winding', () => {
    expect(polygonArea([...square].reverse())).toBeCloseTo(16, 10);
  });

  it('returns zero for collinear points', () => {
    expect(polygonArea([{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 2 }])).toBe(0);
  });

  it('computes a non-convex area', () => {
    const lShape: Vec2[] = [
      { x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 1 }, { x: 1, y: 1 },
      { x: 1, y: 2 }, { x: 0, y: 2 },
    ];
    expect(polygonArea(lShape)).toBeCloseTo(3, 10);
  });
});

describe('segmentsIntersect', () => {
  it('detects a proper crossing', () => {
    expect(segmentsIntersect({ x: 0, y: 0 }, { x: 2, y: 2 }, { x: 0, y: 2 }, { x: 2, y: 0 }))
      .toBe(true);
  });

  it('does not flag clearly separate segments', () => {
    expect(segmentsIntersect({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 2 }, { x: 2, y: 2 }))
      .toBe(false);
  });

  it('flags a shared endpoint between non-adjacent segments', () => {
    expect(segmentsIntersect({ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }))
      .toBe(true);
  });

  it('flags collinear overlap', () => {
    expect(segmentsIntersect({ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 2, y: 0 }, { x: 6, y: 0 }))
      .toBe(true);
  });
});

describe('pointInPolygon', () => {
  it('contains interior points and excludes exterior points', () => {
    expect(pointInPolygon({ x: 2, y: 2 }, square)).toBe(true);
    expect(pointInPolygon({ x: 1, y: 3.5 }, square)).toBe(true);
    expect(pointInPolygon({ x: 5, y: 2 }, square)).toBe(false);
    expect(pointInPolygon({ x: -0.5, y: -0.5 }, square)).toBe(false);
  });

  it('works for a concave polygon', () => {
    const lShape: Vec2[] = [
      { x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 1 }, { x: 1, y: 1 },
      { x: 1, y: 2 }, { x: 0, y: 2 },
    ];
    expect(pointInPolygon({ x: 1.5, y: 0.5 }, lShape)).toBe(true);
    expect(pointInPolygon({ x: 1.5, y: 1.5 }, lShape)).toBe(false);
  });

  it('treats points below a downward edge consistently via even-odd ray casting', () => {
    const triangle: Vec2[] = [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 2, y: 3 }];
    expect(pointInPolygon({ x: 2, y: 1 }, triangle)).toBe(true);
    expect(pointInPolygon({ x: 2, y: -1 }, triangle)).toBe(false);
  });
});
