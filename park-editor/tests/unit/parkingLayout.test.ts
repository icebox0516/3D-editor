import { describe, expect, it } from 'vitest';
import {
  PARKING_MARK_Y,
  PARKING_PARAM_DEFAULTS,
  PARKING_SURFACE_Y,
  buildParkingMarkings,
  buildParkingRegion,
  layoutParking,
  parkingParamsOf,
  type ParkingLayoutParams,
} from '../../src/generation/parkingLayout';
import { MATERIAL_ROLES } from '../../src/domain/generation';
import { pointInPolygon } from '../../src/domain/polygon';
import { createDefaultProject, type Region, type Vec2 } from '../../src/domain/project';
import { parseProject, serializeProject } from '../../src/persistence/projectFile';
import { ROAD_SURFACE_Y } from '../../src/generation/roadNetwork';
import {
  buildRegionArtifacts,
  generatableRegionCategories,
  isRegionBuildable,
} from '../../src/generation/regionCatalog';

/** 30×20 矩形场地（CCW）。 */
const RECT_30X20: Vec2[] = [
  { x: -15, y: -10 }, { x: 15, y: -10 }, { x: 15, y: 10 }, { x: -15, y: 10 },
];
/** L 形场地：30×20 挖去右下 10×10 角（缺失区 x∈[5,15]、y∈[−10,0]；CCW）。 */
const L_SHAPE: Vec2[] = [
  { x: -15, y: -10 }, { x: 5, y: -10 }, { x: 5, y: 0 }, { x: 15, y: 0 }, { x: 15, y: 10 },
  { x: -15, y: 10 },
];

function params(patch: Partial<ParkingLayoutParams> = {}): ParkingLayoutParams {
  return { ...PARKING_PARAM_DEFAULTS, ...patch };
}

/** 四角逐分量钉死（三角函数尘埃按 1e-9 容差，数值仍可手算核对）。 */
function expectCorners(stall: { corners: Vec2[] }, expected: ReadonlyArray<[number, number]>): void {
  expect(stall.corners).toHaveLength(expected.length);
  stall.corners.forEach((corner, i) => {
    expect(corner.x).toBeCloseTo(expected[i]![0], 9);
    expect(corner.y).toBeCloseTo(expected[i]![1], 9);
  });
}

function regionFixture(
  outline: Vec2[],
  patch: Partial<Region['params']> = {},
  seed = 101,
  preset: string | null = 'asphalt-marked',
): Region {
  return {
    id: 'parking-1',
    kind: 'region',
    name: '停车场',
    outline,
    category: 'parking',
    preset,
    params: { density: 1, height: 0.18, ...patch },
    seed,
    layerId: 'layer-regions',
  };
}

describe('layoutParking 纯函数：矩形 90° 双排（可手算样例钉死）', () => {
  it('30×20、边距 1、90° 双排：2 排 × 11 位＝22 车位＋1 通道，几何逐位可手算', () => {
    // 手算：内缩后 x∈[-14,14]（28m）、y∈[-9,9]（18m）；双排模块＝5.5+6+5.5＝17m
    // → 1 个模块（余 1m）；每排 28/2.5＝11.2 → 11 位（居中余 0.5m，两侧各 0.25m）。
    const result = layoutParking(RECT_30X20, params({ parkingMargin: 1 }));
    expect(result.stats).toEqual({ stalls: 22, rows: 2, aisles: 1 });
    expect(result.stalls).toHaveLength(22);
    expect(result.aisles).toHaveLength(1);
    expect(result.degraded).toBe(false);
    expect(result.hint).toBeNull();

    // 通道面：模块中段，横贯内缩宽度。
    expect(result.aisles[0]!.rect.min.x).toBeCloseTo(-14, 9);
    expect(result.aisles[0]!.rect.max.x).toBeCloseTo(14, 9);
    expect(result.aisles[0]!.rect.min.y).toBeCloseTo(-3.5, 9);
    expect(result.aisles[0]!.rect.max.y).toBeCloseTo(2.5, 9);

    // 第一排第一位：x∈[-13.75,-11.25]，y∈[-9,-3.5]，闭端在模块底边（y=-9）。
    const first = result.stalls[0]!;
    expect(first.row).toBe(0);
    expect(first.index).toBe(0);
    expectCorners(first, [
      [-13.75, -3.5], [-13.75, -9], [-11.25, -9], [-11.25, -3.5],
    ]);
    expect(first.center.x).toBeCloseTo(-12.5, 9);
    expect(first.center.y).toBeCloseTo(-6.25, 9);
    expect(first.closedEnd.x).toBeCloseTo(-12.5, 9);
    expect(first.closedEnd.y).toBeCloseTo(-9, 9);
    expect(first.angleRad).toBeCloseTo(Math.PI / 2, 9);

    // 第二排最后一位：x∈[11.25,13.75]，y∈[2.5,8]，闭端在模块顶边（y=8，背靠背）。
    const last = result.stalls[21]!;
    expect(last.row).toBe(1);
    expect(last.index).toBe(10);
    expectCorners(last, [
      [11.25, 8], [11.25, 2.5], [13.75, 2.5], [13.75, 8],
    ]);
    expect(last.closedEnd.y).toBeCloseTo(8, 9);
  });

  it('车位矩形四角 CCW（鞋带面积为正）且同排相邻中心距＝车位宽——两方向均成立（评审处置①）', () => {
    // 90° 方向的轴交换是反射（det＝−1）：实现须反转角序保住设计坐标 CCW。
    for (const direction of [0, 90] as const) {
      const result = layoutParking(RECT_30X20, params({ parkingDirection: direction, parkingMargin: 1 }));
      for (const stall of result.stalls) {
        let shoelace = 0;
        for (let i = 0; i < 4; i += 1) {
          const a = stall.corners[i]!;
          const b = stall.corners[(i + 1) % 4]!;
          shoelace += a.x * b.y - b.x * a.y;
        }
        expect(shoelace, `direction=${direction} 车位四角应为 CCW`).toBeGreaterThan(0);
      }
    }
    const result = layoutParking(RECT_30X20, params({ parkingMargin: 1 }));
    const row0 = result.stalls.filter((stall) => stall.row === 0);
    for (let i = 1; i < row0.length; i += 1) {
      expect(Math.abs(row0[i]!.center.x - row0[i - 1]!.center.x)).toBeCloseTo(2.5, 9);
    }
  });
});

describe('layoutParking：45°/平行车位形状与通道关系', () => {
  it('45° 单排：车位长轴 45°、矩形边长 2.5×5.5、外接恰好填满条带，通道紧邻排上方', () => {
    // 手算：模块深度＝(2.5+5.5)/√2＝5.6568542…；模块＝5.6568542+6＝11.6568542…
    // 18/11.6568542 → 1 模块；间距 s＝5.6568542…；28/s＝4.9497 → 4 位。
    const result = layoutParking(RECT_30X20, params({ parkingAngle: 45, parkingRows: 1, parkingMargin: 1 }));
    expect(result.stats).toEqual({ stalls: 4, rows: 1, aisles: 1 });
    const stall = result.stalls[0]!;
    const [c0, c1, c2] = stall.corners;
    // 深度边长 5.5、所在直线方向 45°（c1→c0 方向）；宽度边（c1→c2）长 2.5。
    const depthEdge = { x: c0!.x - c1!.x, y: c0!.y - c1!.y };
    expect(Math.hypot(depthEdge.x, depthEdge.y)).toBeCloseTo(5.5, 9);
    expect(Math.atan2(depthEdge.y, depthEdge.x)).toBeCloseTo(Math.PI / 4, 9);
    expect(Math.hypot(c2!.x - c1!.x, c2!.y - c1!.y)).toBeCloseTo(2.5, 9);
    // 外接框：y 覆盖条带 [-9, -3.3431457…]（旋转矩形内切于槽位）。
    const ys = stall.corners.map((corner) => corner.y);
    expect(Math.min(...ys)).toBeCloseTo(-9, 9);
    expect(Math.max(...ys)).toBeCloseTo(-3.34314575050762, 9);
    // 通道紧邻排上方。
    expect(result.aisles[0]!.rect.min.y).toBeCloseTo(-3.34314575050762, 9);
    expect(result.aisles[0]!.rect.max.y).toBeCloseTo(2.65685424949238, 9);
  });

  it('平行（0°）双排：车位 5.5×2.5 横置、闭端朝模块外侧，模块 2.5+6+2.5＝11m', () => {
    const result = layoutParking(RECT_30X20, params({ parkingAngle: 0, parkingMargin: 1 }));
    expect(result.stats).toEqual({ stalls: 10, rows: 2, aisles: 1 });
    const first = result.stalls[0]!;
    expect(first.angleRad).toBeCloseTo(0, 9);
    expectCorners(first, [
      [-8.25, -6.5], [-13.75, -6.5], [-13.75, -9], [-8.25, -9],
    ]);
    // 闭端在模块底边（y=-9）；第二排闭端在 y=2（背靠背、闭端朝外）。
    expect(first.closedEnd.y).toBeCloseTo(-9, 9);
    expect(result.stalls[9]!.closedEnd.y).toBeCloseTo(2, 9);
    expect(result.aisles[0]!.rect.min.y).toBeCloseTo(-6.5, 9);
    expect(result.aisles[0]!.rect.max.y).toBeCloseTo(-0.5, 9);
  });

  it('平行单排：模块 2.5+6＝8.5m，18/8.5 → 2 排 2 通道', () => {
    const result = layoutParking(
      RECT_30X20, params({ parkingAngle: 0, parkingRows: 1, parkingMargin: 1 }),
    );
    expect(result.stats).toEqual({ stalls: 10, rows: 2, aisles: 2 });
  });
});

describe('layoutParking：窄场地降级（减排不减半截）', () => {
  it('30×8 内缩 6m 深放不下任何完整模块：不出半截车位，提示不生成（进深原因文案）', () => {
    const outline: Vec2[] = [
      { x: -15, y: -4 }, { x: 15, y: -4 }, { x: 15, y: 4 }, { x: -15, y: 4 },
    ];
    const result = layoutParking(outline, params({ parkingRows: 1, parkingMargin: 1 }));
    expect(result.stalls).toEqual([]);
    expect(result.aisles).toEqual([]);
    expect(result.stats).toEqual({ stalls: 0, rows: 0, aisles: 0 });
    expect(result.degraded).toBe(true);
    // 进深不足分支：提示带进深数字（评审处置⑤——原因与数字一致）。
    expect(result.hint).toMatch(/场地过小.*进深/);
  });

  it('沿排宽度不足（2m 宽＜车位距 2.5m）：提示说宽度不说进深（评审处置⑤）', () => {
    const outline: Vec2[] = [
      { x: -1, y: -10 }, { x: 1, y: -10 }, { x: 1, y: 10 }, { x: -1, y: 10 },
    ];
    const result = layoutParking(outline, params({ parkingMargin: 0.5 }));
    expect(result.stats).toEqual({ stalls: 0, rows: 0, aisles: 0 });
    expect(result.degraded).toBe(true);
    expect(result.hint).toMatch(/场地过窄.*沿排宽度/);
    expect(result.hint).not.toMatch(/进深/);
  });

  it('30×13 内缩 11m＜单排模块 11.5m：同样零车位（不硬塞半截排）', () => {
    const outline: Vec2[] = [
      { x: -15, y: -6.5 }, { x: 15, y: -6.5 }, { x: 15, y: 6.5 }, { x: -15, y: 6.5 },
    ];
    const result = layoutParking(outline, params({ parkingRows: 1, parkingMargin: 1 }));
    expect(result.stats.stalls).toBe(0);
  });

  it('30×14 刚好 1 个模块：11 位完整生成、不算降级', () => {
    const outline: Vec2[] = [
      { x: -15, y: -7 }, { x: 15, y: -7 }, { x: 15, y: 7 }, { x: -15, y: 7 },
    ];
    const result = layoutParking(outline, params({ parkingRows: 1, parkingMargin: 1 }));
    expect(result.stats).toEqual({ stalls: 11, rows: 1, aisles: 1 });
    expect(result.degraded).toBe(false);
  });
});

describe('layoutParking：L 形降级（减车位保通道）', () => {
  it('右下缺角 10×10：越界车位整位剔除（22→18），通道保留、统计一致', () => {
    const result = layoutParking(L_SHAPE, params({ parkingMargin: 1 }));
    expect(result.stats.stalls).toBe(18);
    expect(result.stats.rows).toBe(2);
    expect(result.stats.aisles).toBe(1);
    expect(result.droppedStalls).toBe(4);
    expect(result.degraded).toBe(true);
    expect(result.hint).toContain('4');
    // 保通道：通道面完整保留（横贯内缩宽度）。
    expect(result.aisles[0]!.rect.min.x).toBeCloseTo(-14, 9);
    expect(result.aisles[0]!.rect.max.x).toBeCloseTo(14, 9);
    // 保留车位全部完整落在轮廓内（四角内测试）。
    for (const stall of result.stalls) {
      for (const corner of stall.corners) {
        expect(pointInPolygon(corner, L_SHAPE)).toBe(true);
      }
    }
  });
});

describe('layoutParking：参数敏感与统计一致性', () => {
  it('主排列方向 90°：排转向 Y 轴，30×20 场地变为 7×2＝14 位（与 0° 的 22 位不同）', () => {
    const along = layoutParking(RECT_30X20, params({ parkingMargin: 1 }));
    const across = layoutParking(
      RECT_30X20, params({ parkingDirection: 90, parkingMargin: 1 }),
    );
    expect(across.stats.stalls).toBe(14);
    expect(across.stats.rows).toBe(2);
    // 车位长轴随排向转成沿 X（angleRad＝0）。
    expect(across.stalls[0]!.angleRad).toBeCloseTo(0, 9);
    expect(across.stats.stalls).not.toBe(along.stats.stalls);
  });

  it('角度敏感：90° 双排 22 位 / 45° 双排 8 位 / 60° 双排放不下（18m＜18.03m 模块）＝0 位', () => {
    expect(layoutParking(RECT_30X20, params({ parkingMargin: 1 })).stats.stalls).toBe(22);
    expect(layoutParking(
      RECT_30X20, params({ parkingAngle: 45, parkingMargin: 1 }),
    ).stats.stalls).toBe(8);
    expect(layoutParking(
      RECT_30X20, params({ parkingAngle: 60, parkingMargin: 1 }),
    ).stats.stalls).toBe(0);
    // 60° 单排可布：5 位。
    expect(layoutParking(
      RECT_30X20, params({ parkingAngle: 60, parkingRows: 1, parkingMargin: 1 }),
    ).stats.stalls).toBe(5);
  });

  it('边距敏感：边距 2 内缩 16m＜17m 模块 → 0 位（边距 1 为 22 位）', () => {
    expect(layoutParking(RECT_30X20, params({ parkingMargin: 2 })).stats.stalls).toBe(0);
    expect(layoutParking(RECT_30X20, params({ parkingMargin: 1 })).stats.stalls).toBe(22);
  });

  it('车位尺寸/通道宽参数敏感：通道 7.5m 时双排模块 18.5m＞18m 放不下', () => {
    expect(layoutParking(
      RECT_30X20, params({ aisleWidth: 7.5, parkingMargin: 1 }),
    ).stats.stalls).toBe(0);
  });

  it('统计数字与列表一致（多参数组）', () => {
    const configs: ParkingLayoutParams[] = [
      params({ parkingMargin: 1 }),
      params({ parkingMargin: 1, parkingRows: 1 }),
      params({ parkingAngle: 45, parkingRows: 1, parkingMargin: 1 }),
      params({ parkingAngle: 60, parkingRows: 1, parkingMargin: 1 }),
      params({ parkingAngle: 0, parkingRows: 1, parkingMargin: 1 }),
      params({ parkingDirection: 90, parkingMargin: 1 }),
      params({ stallWidth: 3, stallDepth: 6, aisleWidth: 7, parkingMargin: 0.5 }),
    ];
    for (const config of configs) {
      const result = layoutParking(RECT_30X20, config);
      expect(result.stats.stalls).toBe(result.stalls.length);
      expect(result.stats.aisles).toBe(result.aisles.length);
      expect(result.stats.rows).toBe(new Set(result.stalls.map((stall) => stall.row)).size);
    }
  });

  it('无效参数显式报错：角度 30°/排数 3/方向 45°/非正尺寸/退化轮廓', () => {
    expect(() => layoutParking(RECT_30X20, params({ parkingAngle: 30 }))).toThrow(/角度/);
    expect(() => layoutParking(RECT_30X20, params({ parkingRows: 3 }))).toThrow(/排/);
    expect(() => layoutParking(RECT_30X20, params({ parkingDirection: 45 }))).toThrow(/方向/);
    expect(() => layoutParking(RECT_30X20, params({ stallWidth: 0 }))).toThrow(/车位/);
    expect(() => layoutParking(RECT_30X20, params({ aisleWidth: -1 }))).toThrow(/通道/);
    expect(() => layoutParking([{ x: 0, y: 0 }, { x: 1, y: 0 }], params())).toThrow(/轮廓/);
  });
});

describe('buildParkingRegion：artifact 与标线', () => {
  it('沥青划线预设：铺装面（role paving、顶面同道路）＋标线（role parkingMark）', () => {
    const artifacts = buildParkingRegion(regionFixture(RECT_30X20, { parkingMargin: 1 }), 'asphalt-marked');
    expect(artifacts.map((artifact) => artifact.role)).toEqual([MATERIAL_ROLES.paving, MATERIAL_ROLES.parkingMark]);
    const surface = artifacts[0]!;
    expect(surface.id).toBe('parking:parking-1:surface');
    expect(surface.preset).toBe('asphalt-marked');
    expect(surface.geometry).toBeDefined();
    // 顶面高度＝道路路面单源（停车接道路无台阶）。
    expect(PARKING_SURFACE_Y).toBe(ROAD_SURFACE_Y);
    // 标线在铺装面之上、落在场地范围内。
    const markings = artifacts[1]!;
    expect(markings.id).toBe('parking:parking-1:markings');
    expect(markings.geometry!.bounds.min[0]).toBeGreaterThanOrEqual(-15);
    expect(markings.geometry!.bounds.max[0]).toBeLessThanOrEqual(15);
    expect(markings.geometry!.bounds.min[2]).toBeGreaterThanOrEqual(-10);
    expect(markings.geometry!.bounds.max[2]).toBeLessThanOrEqual(10);
    expect(markings.geometry!.bounds.max[1]).toBeGreaterThan(PARKING_SURFACE_Y);
    expect(markings.geometry!.bounds.min[1]).toBeGreaterThan(PARKING_SURFACE_Y);
    expect(PARKING_MARK_Y).toBeGreaterThan(PARKING_SURFACE_Y);
  });

  it('仅铺装预设可关闭标线：只产出铺装面', () => {
    const artifacts = buildParkingRegion(regionFixture(RECT_30X20), 'paving-only');
    expect(artifacts).toHaveLength(1);
    expect(artifacts[0]!.role).toBe(MATERIAL_ROLES.paving);
    expect(artifacts[0]!.preset).toBe('paving-only');
  });

  it('未知预设显式报错', () => {
    expect(() => buildParkingRegion(regionFixture(RECT_30X20), 'gravel')).toThrow(/未知停车/);
  });

  it('相邻车位共享侧线去重（评审处置④）：22 位＝每排 12 条侧线×2 排＋4 臂×22 位＝112 条漆条', () => {
    // 手算：每排 11 位有 12 条槽位边界线（相邻位共享线只画一次）；角位每位
    // 2 角×2 臂。BoxGeometry 每条 24 顶点（索引式）——去重失效（44 条侧线）
    // 时顶点数会多出 20×24。
    const layout = layoutParking(RECT_30X20, params({ parkingMargin: 1 }));
    const geometry = buildParkingMarkings(layout, 101);
    expect(geometry).not.toBeNull();
    expect(geometry!.attributes.position.count).toBe(112 * 24);
  });

  it('场地过小零车位：asphalt-marked 也只产出铺装面（标线空集路径，评审处置④）', () => {
    const outline: Vec2[] = [
      { x: -15, y: -4 }, { x: 15, y: -4 }, { x: 15, y: 4 }, { x: -15, y: 4 },
    ];
    const artifacts = buildParkingRegion(
      regionFixture(outline, { parkingRows: 1, parkingMargin: 1 }),
      'asphalt-marked',
    );
    expect(artifacts).toHaveLength(1);
    expect(artifacts[0]!.role).toBe(MATERIAL_ROLES.paving);
  });

  it('seed 只影响标线噪声不影响布局：两种 seed 车位逐位恒等、标线几何互异', () => {
    const regionA = regionFixture(RECT_30X20, { parkingMargin: 1 }, 101);
    const regionB = regionFixture(RECT_30X20, { parkingMargin: 1 }, 202);
    const seedA = buildParkingRegion(regionA, 'asphalt-marked');
    const seedB = buildParkingRegion(regionB, 'asphalt-marked');
    const layoutA = layoutParking(RECT_30X20, parkingParamsOf(regionA));
    const layoutB = layoutParking(RECT_30X20, parkingParamsOf(regionB));
    // 布局与 seed 无关：车位列表（含中心/四角/闭端）逐位相等。
    expect(layoutA.stalls).toEqual(layoutB.stalls);
    expect(layoutA.stats).toEqual(layoutB.stats);
    // 标线噪声随 seed 变化：位置数组互异；同 seed 重复构建恒等（确定性）。
    const positionsA = seedA[1]!.geometry!.attributes.position!.array;
    const positionsB = seedB[1]!.geometry!.attributes.position!.array;
    expect(positionsA.byteLength).toBe(positionsB.byteLength);
    expect(Array.from(positionsA)).not.toEqual(Array.from(positionsB));
    const seedA2 = buildParkingRegion(regionFixture(RECT_30X20, { parkingMargin: 1 }, 101), 'asphalt-marked');
    expect(Array.from(seedA2[1]!.geometry!.attributes.position!.array))
      .toEqual(Array.from(positionsA));
  });

  it('regionCatalog 渐进点亮：parking 注册进可生成列表且可派发', () => {
    expect(isRegionBuildable('parking')).toBe(true);
    expect(new Set(generatableRegionCategories())).toContain('parking');
    expect(buildRegionArtifacts(regionFixture(RECT_30X20, { parkingMargin: 1 })))
      .toHaveLength(2);
  });
});

describe('停车参数持久化', () => {
  it('parking 参数经 serialize → parse 往返保留（含 Task 5 遗漏的 rowSpacing/columnSpacing 补全）', () => {
    const project = createDefaultProject('parking-roundtrip');
    project.regions = [regionFixture(RECT_30X20, {
      parkingAngle: 60, parkingRows: 1, parkingDirection: 90, parkingMargin: 0.8,
      stallWidth: 2.6, stallDepth: 5.0, aisleWidth: 5.5, rowSpacing: 0.6, columnSpacing: 0.4,
    })];
    const parsed = parseProject(serializeProject(project));
    expect(parsed.regions[0]!.params.parkingAngle).toBeCloseTo(60, 10);
    expect(parsed.regions[0]!.params.parkingRows).toBeCloseTo(1, 10);
    expect(parsed.regions[0]!.params.parkingDirection).toBeCloseTo(90, 10);
    expect(parsed.regions[0]!.params.parkingMargin).toBeCloseTo(0.8, 10);
    expect(parsed.regions[0]!.params.stallWidth).toBeCloseTo(2.6, 10);
    expect(parsed.regions[0]!.params.stallDepth).toBeCloseTo(5, 10);
    expect(parsed.regions[0]!.params.aisleWidth).toBeCloseTo(5.5, 10);
    expect(parsed.regions[0]!.params.rowSpacing).toBeCloseTo(0.6, 10);
    expect(parsed.regions[0]!.params.columnSpacing).toBeCloseTo(0.4, 10);
  });
});
