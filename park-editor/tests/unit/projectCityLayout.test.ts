import { describe, expect, it } from 'vitest';
import {
  CITY_BLOCK_LOW,
  CITY_BLOCK_MID,
  CITY_BLOCK_NET,
  CITY_BLOCK_ODDS,
  CITY_BLOCK_TOWER,
  CITY_BUILD_FAR,
  CITY_BUILDING_GAP,
  CITY_BUILDING_INSET,
  CITY_CENTRAL_CELL_MAX,
  CITY_DEFAULT_SITE,
  CITY_FIRST_RING_ODDS,
  CITY_HEIGHT_CAP_NEAR,
  CITY_KEEP_FULL_T,
  CITY_KIND_MACHINE,
  CITY_KIND_PODIUM,
  CITY_LOW_DEPTH,
  CITY_LOW_HEIGHT,
  CITY_LOW_ROOF_UNITS,
  CITY_LOW_WIDTH,
  CITY_MID_DEPTH,
  CITY_MID_HEIGHT,
  CITY_MID_HEIGHT_FIRST_RING,
  CITY_MID_WIDTH,
  CITY_PODIUM_HEIGHT,
  CITY_RING_CENTER,
  CITY_RING_OUTER,
  CITY_ROOF_UNIT_DEPTH,
  CITY_ROOF_UNIT_HEIGHT,
  CITY_ROOF_UNIT_LENGTH,
  CITY_SLAB_SHADE,
  CITY_STREET_PITCH,
  CITY_STREET_WIDTH,
  CITY_TOWER_HEIGHT,
  CITY_TOWER_INSET,
  CITY_TOWER_MIN_T,
  CITY_TOWER_ROOF_HEIGHT,
  CITY_TOWER_ROOF_SCALE,
  CITY_TOWER_SIZE,
  cityMetrics,
  cityStreetField,
  planCityBlocks,
  planCityBuildings,
  roundedRectPoint,
  applySunShade,
  buildCityShadeIndex,
  cityCellIndex,
  planCityBlockMap,
  CITY_BLOCK_MAP_SIZE,
  CITY_SHADE_CELL,
  CITY_SHADE_PER_CELL,
  CITY_SHADE_REACH,
  CITY_BLOCK_MAP_HALF,
  CITY_BLOCK_PATH,
  CITY_BLOCK_PLAZA_RATIO,
  CITY_BLOCK_VERGE,
  CITY_MID_STRIP,
  CITY_TREE_FADE,
  CITY_TREE_FAR,
  CITY_TREE_NEAR,
  CITY_TREE_PITCH,
  CITY_TREE_RADIUS,
  planCityTrees,
  type CityBox,
  type CityTree,
} from '../../src/runtime/projectCityLayout';

/** 城市布点表（「城市街区环境」改造第 1 包）：统一取值的推导、街场、圆角矩形交点、街区与楼宇布点。 */

/** 方案点名的两种场地：产品默认场地（非正方形）与大正方形场地。 */
const SITES: ReadonlyArray<readonly [number, number]> = [[120, 90], [500, 500]];
/** 盒体的四角与中心。 */
const PROBES: ReadonlyArray<readonly [number, number]> = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]];

/** 落地的楼：低层、多层、塔楼（裙房与机房不参与间距与内缩的要求）。 */
const isMain = (box: CityBox): boolean => box.kind === CITY_BLOCK_LOW
  || box.kind === CITY_BLOCK_MID || box.kind === CITY_BLOCK_TOWER;

/** 两个轴对齐矩形的间距：有交叠（含相贴）时返回 ≤ 0，相离时返回最近两点的欧氏距离。 */
function boxGap(a: CityBox, b: CityBox): number {
  const gapX = Math.max(a.x - a.w / 2 - (b.x + b.w / 2), b.x - b.w / 2 - (a.x + a.w / 2));
  const gapZ = Math.max(a.z - a.d / 2 - (b.z + b.d / 2), b.z - b.d / 2 - (a.z + b.d / 2));
  if (gapX <= 0 && gapZ <= 0) return Math.max(gapX, gapZ);
  return Math.hypot(Math.max(gapX, 0), Math.max(gapZ, 0));
}

/** 值落在 [min, max] 内（两端各留 1e-9 的浮点余量）。 */
function within(value: number, range: readonly [number, number]): boolean {
  return value >= range[0] - 1e-9 && value <= range[1] + 1e-9;
}

/** 机房盒 room 是否坐在楼 host 的屋顶上：盒底标高＝楼顶，占地落在楼的屋面之内。 */
function sitsOn(room: CityBox, host: CityBox): boolean {
  return isMain(host)
    && Math.abs(room.y - (host.y + host.h)) <= 1e-9
    && room.x - room.w / 2 >= host.x - host.w / 2 - 1e-9
    && room.x + room.w / 2 <= host.x + host.w / 2 + 1e-9
    && room.z - room.d / 2 >= host.z - host.d / 2 - 1e-9
    && room.z + room.d / 2 <= host.z + host.d / 2 + 1e-9;
}

describe('cityMetrics', () => {
  it('格网原点、城市半径与各过渡带按统一取值推出', () => {
    const metrics = cityMetrics({ width: 120, depth: 90 });
    expect(metrics).toEqual({
      halfWidth: 60, halfDepth: 45, ringOut: 16, latticeX: 70, latticeZ: 55,
      centralCellsX: 1, centralCellsZ: 1, centralPitchX: 140, centralPitchZ: 110, curbRadius: 6,
      cityRadius: 2000, fadeEnd: 3000, buildFar: 2600, hillRise: 4100, mountainFlat: 2800,
      woodNear: 2250, woodFull: 4000,
    });
    // 大场地只要半对角线＋500 不超过 2000，半径不变，变的只是格网原点。
    expect(cityMetrics({ width: 500, depth: 500 })).toMatchObject({ latticeX: 260, latticeZ: 260, cityRadius: 2000 });
    // 再大随之放大。
    const large = cityMetrics({ width: 4000, depth: 2000 });
    expect(large.cityRadius).toBeCloseTo(Math.hypot(2000, 1000) + 500, 9);
    expect(large.buildFar).toBeCloseTo(large.cityRadius + CITY_BUILD_FAR, 9);
    expect(large.latticeX).toBe(2010);
    expect(large.latticeZ).toBe(1010);
  });

  it('中央带切格：净宽（边长＋11）不超过 200 不切，超过就 ceil(净宽/200) 格，子格净宽＝(净宽−9(格数−1))/格数、节距＝净宽＋9', () => {
    // 120×90：净宽 131 / 101，各 1 格（不切），节距就是 2×格网原点。
    const small = cityMetrics({ width: 120, depth: 90 });
    expect([small.centralCellsX, small.centralCellsZ, small.centralPitchX, small.centralPitchZ]).toEqual([1, 1, 140, 110]);
    // 500×500：净宽 511 → 3 格，子格净宽 164.33、节距 173.33，街心在 −260＋173.33 与 −260＋2×173.33，即 ±86.67。
    const large = cityMetrics({ width: 500, depth: 500 });
    expect([large.centralCellsX, large.centralCellsZ]).toEqual([3, 3]);
    expect(large.centralPitchX).toBeCloseTo((511 - 9 * 2) / 3 + 9, 9);
    expect(large.centralPitchZ).toBeCloseTo(173.333, 3);
    expect(-large.latticeX + large.centralPitchX).toBeCloseTo(-86.667, 3);
    expect(-large.latticeX + 2 * large.centralPitchX).toBeCloseTo(86.667, 3);
    // 两个方向各算各的：500×100 的 x 向切 3 格，z 向（净宽 111）不切。
    const wide = cityMetrics({ width: 500, depth: 100 });
    expect([wide.centralCellsX, wide.centralCellsZ, wide.centralPitchX, wide.centralPitchZ])
      .toEqual([3, 1, large.centralPitchX, 120]);
    // 方案点名的另外两种：400 切 3 格、街心 ±70；190 切 2 格、街心 0（正中一条横街）。
    const mid = cityMetrics({ width: 400, depth: 400 });
    expect(mid.centralCellsX).toBe(3);
    expect(-mid.latticeX + mid.centralPitchX).toBeCloseTo(-70, 9);
    expect(-mid.latticeX + 2 * mid.centralPitchX).toBeCloseTo(70, 9);
    const split = cityMetrics({ width: 190, depth: 190 });
    expect(split.centralCellsX).toBe(2);
    expect(-split.latticeX + split.centralPitchX).toBeCloseTo(0, 9);
    // 189 的净宽恰是 200：仍不切。切开后每个子格的净宽都不超过目标宽。
    expect(cityMetrics({ width: 189, depth: 189 }).centralCellsX).toBe(1);
    for (const side of [189, 190, 400, 500, 1000, 4000]) {
      const { centralCellsX: cells, centralPitchX: pitch } = cityMetrics({ width: side, depth: side });
      expect(cells).toBe(Math.max(1, Math.ceil((side + 11) / CITY_CENTRAL_CELL_MAX)));
      expect(pitch - CITY_STREET_WIDTH).toBeLessThanOrEqual(CITY_CENTRAL_CELL_MAX + 1e-9);
    }
  });

  it('路缘线圆角半径不超过场地半短边的一半', () => {
    // 半短边 5 → 圆角 2.5；半短边 6 → 3；半短边 ≥ 12 才用满 6。
    expect(cityMetrics({ width: 10, depth: 40 }).curbRadius).toBe(2.5);
    expect(cityMetrics({ width: 12, depth: 12 }).curbRadius).toBe(3);
    expect(cityMetrics({ width: 24, depth: 90 }).curbRadius).toBe(6);
  });

  it('尺寸非法（零长 / 负 / NaN / 无穷）退回 120×90', () => {
    const fallback = cityMetrics(CITY_DEFAULT_SITE);
    for (const site of [
      { width: 0, depth: 90 }, { width: -5, depth: 90 }, { width: Number.NaN, depth: 90 },
      { width: Number.POSITIVE_INFINITY, depth: 90 }, { width: 120, depth: Number.NaN },
    ]) {
      expect(cityMetrics(site)).toEqual(fallback);
    }
    expect(planCityBuildings({ width: 0, depth: 0 })).toEqual(planCityBuildings(CITY_DEFAULT_SITE));
  });
});

describe('cityStreetField', () => {
  const metrics = cityMetrics({ width: 120, depth: 90 });

  it('edge：场地内为 0，场地外是到场地矩形的距离', () => {
    expect(cityStreetField(0, 0, metrics).edge).toBe(0);
    expect(cityStreetField(60, 45, metrics).edge).toBe(0);
    expect(cityStreetField(73, 0, metrics).edge).toBe(13);
    expect(cityStreetField(63, 49, metrics).edge).toBe(5);
  });

  it('ring：到环路中心线的垂距＝|edge−10|', () => {
    expect(cityStreetField(70, 0, metrics).ring).toBe(0);
    expect(cityStreetField(76, 0, metrics).ring).toBeCloseTo(6, 12);
    expect(cityStreetField(0, 0, metrics).ring).toBe(10);
  });

  it('street：与逐条街中心线（含环路中心线）取最近的暴力值一致', () => {
    const nearest = (x: number, z: number): number => {
      let best = Number.POSITIVE_INFINITY;
      for (let k = 0; k < 30; k++) {
        for (const sign of [-1, 1]) {
          best = Math.min(
            best,
            Math.abs(x - sign * (metrics.latticeX + CITY_STREET_PITCH * k)),
            Math.abs(z - sign * (metrics.latticeZ + CITY_STREET_PITCH * k)),
          );
        }
      }
      return best;
    };
    for (let ix = -30; ix <= 30; ix++) {
      for (let iz = -30; iz <= 30; iz++) {
        const x = ix * 97.3 + 11;
        const z = iz * 61.7 - 5;
        expect(cityStreetField(x, z, metrics).street).toBeCloseTo(nearest(x, z), 9);
      }
    }
  });

  it('street 的几个定值：街中心线上为 0，街距中点为半格，场地内量到环路中心线', () => {
    expect(cityStreetField(70 + 170, 0, metrics).street).toBe(0);
    // 两向都落在街距中点的街区中心：两个垂距都是半格（85）。
    expect(cityStreetField(70 + 85, 55 + 170 + 85, metrics).street).toBe(85);
    expect(cityStreetField(-(70 + 170 * 3), 0, metrics).street).toBe(0);
    // 场地中心量到最近的环路中心线（半深＋10）。
    expect(cityStreetField(0, 0, metrics).street).toBe(55);
    // 自第一条 z 向街道中心线再往外 30 m：最近的街线仍是它（k＝0）。
    expect(cityStreetField(0, -(55 + 170) - 30, metrics).street).toBe(30);
    // 街区矩形边线（街线让半个街宽）上的垂距是半个街宽。
    expect(cityStreetField(70 + 170 + 4.5, 0, metrics).street).toBeCloseTo(CITY_STREET_WIDTH / 2, 12);
  });

  it('street（500×500，中央带切开）：横街与格网街道、环路中心线一并算，与逐条街中心线取最近的暴力值一致', () => {
    const metrics = cityMetrics({ width: 500, depth: 500 });
    // 每向的街中心线：自负侧环路中心线起每个子格节距一条（两端就是两条环路中心线，中间的是横街），
    // 再往外每街距一条。
    const lines = (lattice: number, cells: number, pitch: number): number[] => [
      ...Array.from({ length: cells + 1 }, (_, k) => -lattice + pitch * k),
      ...Array.from({ length: 30 }, (_, k) => (k + 1) * CITY_STREET_PITCH)
        .flatMap((step) => [lattice + step, -(lattice + step)]),
    ];
    const xs = lines(metrics.latticeX, metrics.centralCellsX, metrics.centralPitchX);
    const zs = lines(metrics.latticeZ, metrics.centralCellsZ, metrics.centralPitchZ);
    const nearest = (x: number, z: number): number => Math.min(
      ...xs.map((line) => Math.abs(x - line)), ...zs.map((line) => Math.abs(z - line)),
    );
    for (let ix = -16; ix <= 16; ix++) {
      for (let iz = -16; iz <= 16; iz++) {
        const x = ix * 37.3 + 11.5;
        const z = iz * 61.7 - 5;
        expect(cityStreetField(x, z, metrics).street).toBeCloseTo(nearest(x, z), 9);
      }
    }
    // 横街中心线（x＝±86.67）上垂距为 0；横街与环路之间的带子正中（x＝−173.33）到 x 向两边都是 86.67——比 z 向
    // 街距中点的 85 还远，街垂距取 z 向的 85；自那里朝横街挪 10 m，x 向 76.67 更近，街垂距就是它。
    expect(cityStreetField(86.67, 300, metrics).street).toBeLessThan(0.01);
    expect(cityStreetField(-260 + 2 * metrics.centralPitchX, 300, metrics).street).toBeCloseTo(0, 9);
    expect(cityStreetField(-260 + metrics.centralPitchX, 300, metrics).street).toBeCloseTo(0, 9);
    expect(cityStreetField(-173.33, 345, metrics).street).toBeCloseTo(85, 3);
    expect(cityStreetField(-183.33, 345, metrics).street).toBeCloseTo(76.67, 9);
    // 格网原点上两种量法接得上：都是 0。
    expect(cityStreetField(260, 300, metrics).street).toBeCloseTo(0, 9);
    expect(cityStreetField(-260, 300, metrics).street).toBeCloseTo(0, 9);
  });
});

describe('roundedRectPoint', () => {
  const out = new Float64Array(2);
  const point = (angle: number, halfWidth: number, halfDepth: number, radius: number): readonly [number, number] => {
    roundedRectPoint(angle, halfWidth, halfDepth, radius, out, 0);
    return [out[0], out[1]];
  };
  /** 点到「内缩 radius 的矩形」的距离：圆角矩形的轮廓上恰为 radius。 */
  const distanceToInner = (
    x: number, z: number, halfWidth: number, halfDepth: number, radius: number,
  ): number => Math.hypot(
    Math.max(Math.abs(x) - (halfWidth - radius), 0),
    Math.max(Math.abs(z) - (halfDepth - radius), 0),
  );

  it('交点在射线上，且落在圆角矩形的轮廓上——直边段与圆弧段都取到', () => {
    let onArc = 0;
    let onEdge = 0;
    for (let step = 0; step < 720; step++) {
      const angle = (step / 720) * Math.PI * 2;
      for (const [halfWidth, halfDepth, radius] of [
        [70, 60, 6], [60, 45, 0], [49, 49, 20], [5, 3, 3],
      ] as const) {
        const [x, z] = point(angle, halfWidth, halfDepth, radius);
        // 在射线上：与方位角的正弦／余弦只差一个正的比例。
        expect(x * Math.sin(angle) - z * Math.cos(angle)).toBeCloseTo(0, 9);
        expect(x * Math.cos(angle) + z * Math.sin(angle)).toBeGreaterThan(0);
        expect(distanceToInner(x, z, halfWidth, halfDepth, radius)).toBeCloseTo(radius, 9);
        if (Math.abs(x) < halfWidth - 1e-9 && Math.abs(z) < halfDepth - 1e-9) onArc++;
        else onEdge++;
      }
    }
    expect(onArc).toBeGreaterThan(0);
    expect(onEdge).toBeGreaterThan(0);
  });

  it('手算点：正东、正北、正方形对角线、半径为零时穿过角点', () => {
    const [eastX, eastZ] = point(0, 70, 60, 6);
    expect(eastX).toBe(70);
    expect(eastZ).toBe(0);
    const [northX, northZ] = point(Math.PI / 2, 70, 60, 6);
    expect(northX).toBeCloseTo(0, 9);
    expect(northZ).toBe(60);
    // 正方形、45°：打在圆心 (44, 44)、半径 6 的角部圆弧上。
    const [diagonalX, diagonalZ] = point(Math.PI / 4, 50, 50, 6);
    expect(diagonalX).toBeCloseTo(44 + 6 / Math.SQRT2, 9);
    expect(diagonalZ).toBeCloseTo(44 + 6 / Math.SQRT2, 9);
    // 半径为零退化成直角矩形：穿过角点的射线交在角点上。
    const [cornerX, cornerZ] = point(Math.atan2(60, 70), 70, 60, 0);
    expect(cornerX).toBeCloseTo(70, 9);
    expect(cornerZ).toBeCloseTo(60, 9);
    // 半径超过半短边时截到半短边：不出现 NaN。
    const [clampedX, clampedZ] = point(1, 70, 60, 500);
    expect(Number.isFinite(clampedX + clampedZ)).toBe(true);
    expect(distanceToInner(clampedX, clampedZ, 70, 60, 60)).toBeCloseTo(60, 9);
  });

  it('按 index 写入，不动数组的其余位置', () => {
    const buffer = new Float64Array([7, 7, 7, 7]);
    roundedRectPoint(0, 70, 60, 6, buffer, 2);
    expect(buffer[0]).toBe(7);
    expect(buffer[1]).toBe(7);
    expect(buffer[2]).toBe(70);
    expect(buffer[3]).toBe(0);
  });
});

describe('planCityBlocks', () => {
  /** 一条轴的中央带：第 cell 个子格的两沿（世界坐标）。 */
  const centralRange = (lattice: number, pitch: number, cell: number): readonly [number, number] => [
    -lattice + pitch * cell + CITY_STREET_WIDTH / 2,
    -lattice + pitch * (cell + 1) - CITY_STREET_WIDTH / 2,
  ];

  /** 中央带街区在该轴上占的是第几个子格（按内沿反推）。 */
  const centralCell = (lo: number, lattice: number, pitch: number): number =>
    Math.round((lo + lattice - CITY_STREET_WIDTH / 2) / pitch);

  for (const [width, depth] of SITES) {
    it(`${width}×${depth}：常规街区的净长宽都是 161、中央子格切开时净宽 164，第一圈贴环路让到 16，中心不出 R＋600`, () => {
      const site = { width, depth };
      const metrics = cityMetrics(site);
      const blocks = planCityBlocks(site);
      const seen = new Set<number>();
      let firstRing = 0;
      let inner = 0;
      let towers = 0;
      for (const block of blocks) {
        const label = `${width}×${depth} 街区 ${block.index}`;
        expect(block.x0).toBeLessThan(block.x1);
        expect(block.z0).toBeLessThan(block.z1);
        expect(block.x).toBe((block.x0 + block.x1) / 2);
        expect(block.z).toBe((block.z0 + block.z1) / 2);
        expect(block.r).toBeCloseTo(Math.hypot(block.x, block.z), 9);
        expect(block.r).toBeLessThanOrEqual(metrics.buildFar);
        expect(block.facing).toBe(block.x1 - block.x0 >= block.z1 - block.z0 ? 0 : 1);
        expect(block.index).toBe(seen.size);
        seen.add(block.index);
        // 街区矩形＝相邻街线各让半个街宽；贴环路的一侧让到环路外沿（离边界 16）。
        // 中央带（圈数 −1）夹在两侧环路中心线之间：没切开是整条一条，切开（第 4 包）是 n 个子格，第 j 个占
        // [−原点＋j·节距＋半街宽, −原点＋(j＋1)·节距−半街宽]，子格之间是横街。原先钉的是「中央带整条：
        // ±(原点−半街宽)」，只在子格数＝1 时成立。
        for (const [lo, hi, ring, lattice, cells, pitch] of [
          [block.x0, block.x1, block.ringX, metrics.latticeX, metrics.centralCellsX, metrics.centralPitchX],
          [block.z0, block.z1, block.ringZ, metrics.latticeZ, metrics.centralCellsZ, metrics.centralPitchZ],
        ] as const) {
          if (ring < 0) {
            const cell = centralCell(lo, lattice, pitch);
            expect(cell, label).toBeGreaterThanOrEqual(0);
            expect(cell, label).toBeLessThan(cells);
            expect(lo, label).toBeCloseTo(centralRange(lattice, pitch, cell)[0], 9);
            expect(hi, label).toBeCloseTo(centralRange(lattice, pitch, cell)[1], 9);
          } else {
            expect(Math.min(Math.abs(lo), Math.abs(hi)) - lattice).toBeCloseTo(ring === 0
              ? CITY_RING_OUTER - CITY_RING_CENTER
              : CITY_STREET_PITCH * ring + CITY_STREET_WIDTH / 2, 9);
            expect(Math.max(Math.abs(lo), Math.abs(hi)) - lattice).toBeCloseTo(
              CITY_STREET_PITCH * (ring + 1) - CITY_STREET_WIDTH / 2, 9);
          }
        }
        // 中央带 × 中央带（场地与环路本身）不枚举。没切开的中央带（120×90）只取贴环路的那一圈：另一向的圈数
        // 必为 0；切开的（500×500）与另一向各圈都枚举。原先钉的是两种场地都只取第 0 圈。
        expect(block.ringX < 0 && block.ringZ < 0, label).toBe(false);
        if (metrics.centralCellsX < 2 && block.ringX < 0) expect(block.ringZ, label).toBe(0);
        if (metrics.centralCellsZ < 2 && block.ringZ < 0) expect(block.ringX, label).toBe(0);
        if (block.ringX === 0 || block.ringZ === 0) {
          firstRing++;
          // 第一圈固定低 0.80 / 多 0.20：没有塔楼。
          expect(block.type).not.toBe(CITY_BLOCK_TOWER);
        } else {
          inner++;
          for (const side of [block.x1 - block.x0, block.z1 - block.z0]) {
            expect(side, label).toBeGreaterThanOrEqual(150);
            expect(side, label).toBeLessThanOrEqual(200);
          }
        }
        // 常规街区（圈数 ≥ 1）的边净宽 161；切开中央带的边净宽＝节距−街宽，落在 161–165（没切开的中央带
        // 是「场地边长＋11」，贴环路那一侧的边是 159.5，都不在这里钉）。
        for (const [side, ring, cells, pitch] of [
          [block.x1 - block.x0, block.ringX, metrics.centralCellsX, metrics.centralPitchX],
          [block.z1 - block.z0, block.ringZ, metrics.centralCellsZ, metrics.centralPitchZ],
        ] as const) {
          if (ring < 0 && cells >= 2) {
            expect(side, label).toBeCloseTo(pitch - CITY_STREET_WIDTH, 9);
            expect(side, label).toBeGreaterThanOrEqual(161);
            expect(side, label).toBeLessThanOrEqual(165);
          } else if (ring > 0) {
            expect(side, label).toBeCloseTo(CITY_BLOCK_NET, 9);
          }
        }
        if (block.type === CITY_BLOCK_TOWER) {
          towers++;
          expect(block.r).toBeGreaterThanOrEqual(CITY_TOWER_MIN_T * metrics.cityRadius);
        }
      }
      expect(firstRing).toBeGreaterThan(0);
      expect(inner).toBeGreaterThan(firstRing);
      expect(towers).toBeGreaterThan(0);
      // 场地正北 / 正南 / 正东 / 正西各有一条夹在两侧环路中心线之间、内沿就是环路外沿的第一圈街区带：没切开时
      // 每侧一整块（共 4 块），切开时每侧 n 个子格（共 2(nX＋nZ) 块，500×500 是 12 块）。原先钉的是两种场地
      // 都是 4 块。
      const central = blocks.filter((block) => (block.ringX < 0 || block.ringZ < 0) && (block.ringX === 0 || block.ringZ === 0));
      expect(central).toHaveLength(2 * (metrics.centralCellsX + metrics.centralCellsZ));
      for (const side of [-1, 1]) {
        // 正北（side＝1）/ 正南（side＝−1）：x 向是中央带、z 向贴环路，沿 x 有 nX 个子格；正东 / 正西反过来。
        const northSouth = central.filter((block) => block.ringX < 0 && Math.sign(block.z) === side);
        const eastWest = central.filter((block) => block.ringZ < 0 && Math.sign(block.x) === side);
        expect(northSouth).toHaveLength(metrics.centralCellsX);
        expect(eastWest).toHaveLength(metrics.centralCellsZ);
        expect(new Set(northSouth.map((block) => centralCell(block.x0, metrics.latticeX, metrics.centralPitchX))).size)
          .toBe(metrics.centralCellsX);
        expect(new Set(eastWest.map((block) => centralCell(block.z0, metrics.latticeZ, metrics.centralPitchZ))).size)
          .toBe(metrics.centralCellsZ);
      }
      for (const block of central) {
        const inset = block.ringX < 0
          ? (block.z > 0 ? block.z0 : -block.z1) - metrics.halfDepth
          : (block.x > 0 ? block.x0 : -block.x1) - metrics.halfWidth;
        expect(inset).toBeCloseTo(CITY_RING_OUTER, 9);
      }
      // 切开的中央带与另一向各圈都枚举（500×500 上有 168 块带中央子格的街区，其中 12 块贴环路）；没切开时
      // 除了贴环路的那一圈再没有带中央带的街区。
      const beyond = blocks.filter((block) => (block.ringX < 0 || block.ringZ < 0) && block.ringX !== 0 && block.ringZ !== 0);
      if (metrics.centralCellsX < 2 && metrics.centralCellsZ < 2) expect(beyond).toHaveLength(0);
      else expect(beyond.length).toBeGreaterThan(0);
    });
  }

  it('布点数：120×90 是 692 / 2271 / 1958（上一轮记档值——中央带没切开，一格没动）；500×500 的街区数是 724', () => {
    expect(planCityBlocks({ width: 120, depth: 90 })).toHaveLength(692);
    expect(planCityBuildings({ width: 120, depth: 90 })).toHaveLength(2271);
    expect(planCityTrees({ width: 120, depth: 90 })).toHaveLength(1958);
    // 第 4 包的算术复刻值（原先 560：中央带只枚举贴环路的那一圈 4 块）。
    expect(planCityBlocks({ width: 500, depth: 500 })).toHaveLength(724);
    expect(planCityBuildings({ width: 500, depth: 500 })).toHaveLength(2265);
    expect(planCityTrees({ width: 500, depth: 500 })).toHaveLength(2137);
  });

  it('两次调用结果 deep-equal', () => {
    const site = { width: 120, depth: 90 };
    expect(planCityBlocks(site)).toEqual(planCityBlocks(site));
  });

  it('概率表：折点递增、每行三种类型之和为 1；第一圈无塔楼', () => {
    for (const [t, low, mid, tower] of CITY_BLOCK_ODDS) {
      expect(t).toBeGreaterThan(0);
      expect(low + mid + tower).toBeCloseTo(1, 12);
    }
    for (let i = 1; i < CITY_BLOCK_ODDS.length; i++) {
      expect(CITY_BLOCK_ODDS[i][0]).toBeGreaterThan(CITY_BLOCK_ODDS[i - 1][0]);
    }
    expect(CITY_FIRST_RING_ODDS[0] + CITY_FIRST_RING_ODDS[1] + CITY_FIRST_RING_ODDS[2]).toBeCloseTo(1, 12);
    expect(CITY_FIRST_RING_ODDS[2]).toBe(0);
  });
});

describe('planCityBuildings', () => {
  /** 一处场地的布点及其按街区的分组。 */
  function layout(width: number, depth: number) {
    const site = { width, depth };
    const metrics = cityMetrics(site);
    const blocks = planCityBlocks(site);
    const boxes = planCityBuildings(site);
    const byBlock = new Map<number, CityBox[]>();
    for (const box of boxes) {
      const list = byBlock.get(box.block);
      if (list === undefined) byBlock.set(box.block, [box]);
      else list.push(box);
    }
    return { metrics, blocks, boxes, byBlock };
  }

  /** 每个盒体的四角与中心都在环路外、离街线有余量；盒体中心不出 R＋600。 */
  function expectClearOfRoads(width: number, depth: number): void {
    const { metrics, blocks, boxes } = layout(width, depth);
    expect(boxes.length, `${width}×${depth}`).toBeGreaterThan(0);
    for (const box of boxes) {
      const label = `${width}×${depth} 街区 ${box.block} 种类 ${box.kind}`;
      expect(blocks[box.block], label).toBeDefined();
      expect(box.w, label).toBeGreaterThan(0);
      expect(box.d, label).toBeGreaterThan(0);
      expect(box.h, label).toBeGreaterThan(0);
      expect(box.seed, label).toBeGreaterThanOrEqual(0);
      expect(box.seed, label).toBeLessThan(1);
      expect([0, 1], label).toContain(box.facing);
      for (const [dx, dz] of PROBES) {
        const field = cityStreetField(box.x + dx * box.w / 2, box.z + dz * box.d / 2, metrics);
        expect(field.edge, label).toBeGreaterThanOrEqual(16);
        expect(field.street, label).toBeGreaterThanOrEqual(9);
      }
      expect(Math.hypot(box.x, box.z), label).toBeLessThanOrEqual(metrics.buildFar);
    }
  }

  /** 高度规矩：r＜0.35R 内没有高于 32 m 的盒子，高于 60 m 的盒子都在 r ≥ 0.35R。 */
  function expectHeightRule(width: number, depth: number, requireTall = false): void {
    const { metrics, boxes } = layout(width, depth);
    const near = CITY_TOWER_MIN_T * metrics.cityRadius;
    let tall = 0;
    for (const box of boxes) {
      const r = Math.hypot(box.x, box.z);
      const label = `${width}×${depth} 街区 ${box.block} 种类 ${box.kind}`;
      if (r < near) expect(box.h, label).toBeLessThanOrEqual(32);
      if (box.h > 60) {
        tall++;
        expect(r, label).toBeGreaterThanOrEqual(near);
      }
    }
    // 方案点名的两种场地上确实有塔楼立起来；极大的场地（城市带只剩薄薄一圈）不作此要求。
    if (requireTall) expect(tall, `${width}×${depth} 高于 60 m 的盒体数`).toBeGreaterThan(0);
  }

  /**
   * 街区内部的规矩：同街区落地的楼互不相交、间距 ≥ 3，离街区边线 ≥ 5（塔楼 ≥ 11、裙房 ≥ 5）；
   * 裙房只在群内至少留下一栋塔楼时输出，且包住群内全部塔楼；机房坐在所在楼的屋顶上。
   */
  function expectBlockRules(width: number, depth: number): void {
    const { blocks, byBlock } = layout(width, depth);
    const insetOf = (box: CityBox): number => {
      const block = blocks[box.block];
      return Math.min(
        box.x - box.w / 2 - block.x0, block.x1 - box.x - box.w / 2,
        box.z - box.d / 2 - block.z0, block.z1 - box.z - box.d / 2,
      );
    };
    for (const [index, list] of byBlock) {
      const label = `${width}×${depth} 街区 ${index}`;
      const main = list.filter(isMain);
      const towers = main.filter((box) => box.kind === CITY_BLOCK_TOWER);
      const podiums = list.filter((box) => box.kind === CITY_KIND_PODIUM);
      for (const box of main) {
        expect(insetOf(box), label).toBeGreaterThanOrEqual(CITY_BUILDING_INSET - 1e-9);
        expect(box.y, label).toBe(box.kind === CITY_BLOCK_TOWER ? CITY_PODIUM_HEIGHT : 0);
      }
      for (const tower of towers) {
        expect(insetOf(tower), label).toBeGreaterThanOrEqual(CITY_TOWER_INSET - 1e-9);
      }
      for (const podium of podiums) {
        expect(insetOf(podium), label).toBeGreaterThanOrEqual(CITY_BUILDING_INSET - 1e-9);
        expect(podium.y, label).toBe(0);
        expect(podium.h, label).toBe(CITY_PODIUM_HEIGHT);
      }
      for (let i = 0; i < main.length; i++) {
        for (let j = i + 1; j < main.length; j++) {
          expect(boxGap(main[i], main[j]), `${label}：盒体 ${i} 与 ${j}`)
            .toBeGreaterThanOrEqual(CITY_BUILDING_GAP - 1e-9);
        }
      }
      expect(podiums.length, label).toBe(towers.length > 0 ? 1 : 0);
      for (const podium of podiums) {
        for (const tower of towers) {
          expect(tower.x - tower.w / 2, label).toBeGreaterThanOrEqual(podium.x - podium.w / 2 - 1e-9);
          expect(tower.x + tower.w / 2, label).toBeLessThanOrEqual(podium.x + podium.w / 2 + 1e-9);
          expect(tower.z - tower.d / 2, label).toBeGreaterThanOrEqual(podium.z - podium.d / 2 - 1e-9);
          expect(tower.z + tower.d / 2, label).toBeLessThanOrEqual(podium.z + podium.d / 2 + 1e-9);
        }
      }
      // 低层屋顶恰 2 个机房盒，塔顶恰 1 个，多层没有。
      for (const host of main) {
        const rooms = list.filter((box) => box.kind === CITY_KIND_MACHINE && sitsOn(box, host));
        const expected = host.kind === CITY_BLOCK_LOW ? CITY_LOW_ROOF_UNITS : host.kind === CITY_BLOCK_TOWER ? 1 : 0;
        expect(rooms.length, `${label} 种类 ${host.kind}`).toBe(expected);
      }
    }
  }

  for (const [width, depth] of SITES) {
    it(`${width}×${depth}：每个盒体的四角与中心 edge ≥ 16、street ≥ 9，盒体中心最远不超过 R＋600`, () => {
      expectClearOfRoads(width, depth);
    });

    it(`${width}×${depth}：r＜0.35R 内没有高于 32 m 的盒子，高于 60 m 的盒子都在 r ≥ 0.35R`, () => {
      expectHeightRule(width, depth, true);
    });

    it(`${width}×${depth}：同街区盒体互不相交、间距 ≥ 3；楼离街区边线 ≥ 5，塔楼 ≥ 11、裙房 ≥ 5`, () => {
      expectBlockRules(width, depth);
    });

    it(`${width}×${depth}：三种体量按统一取值，机房坐在所在楼的屋顶上`, () => {
      const { blocks, boxes, byBlock } = layout(width, depth);
      for (const box of boxes) {
        const block = blocks[box.block];
        const firstRing = block.ringX === 0 || block.ringZ === 0;
        // w 恒沿 x、d 恒沿 z；哪条是长边看朝向。
        const long = box.facing === 0 ? box.w : box.d;
        const short = box.facing === 0 ? box.d : box.w;
        const label = `${width}×${depth} 街区 ${box.block} 种类 ${box.kind}`;
        if (box.kind === CITY_BLOCK_LOW) {
          expect(within(box.h, CITY_LOW_HEIGHT), label).toBe(true);
          expect(within(long, CITY_LOW_WIDTH), label).toBe(true);
          expect(within(short, CITY_LOW_DEPTH), label).toBe(true);
        } else if (box.kind === CITY_BLOCK_MID) {
          expect(within(box.h, firstRing ? CITY_MID_HEIGHT_FIRST_RING : CITY_MID_HEIGHT), label).toBe(true);
          expect(within(long, CITY_MID_WIDTH), label).toBe(true);
          expect(within(short, CITY_MID_DEPTH), label).toBe(true);
        } else if (box.kind === CITY_BLOCK_TOWER) {
          expect(box.w, label).toBeCloseTo(box.d, 9);
          expect(within(box.w, CITY_TOWER_SIZE), label).toBe(true);
          expect(box.h, label).toBeGreaterThanOrEqual(CITY_HEIGHT_CAP_NEAR);
          expect(box.h, label).toBeLessThanOrEqual(CITY_TOWER_HEIGHT[1]);
        } else if (box.kind === CITY_KIND_MACHINE) {
          const hosts = (byBlock.get(box.block) ?? []).filter((host) => sitsOn(box, host));
          expect(hosts.length, label).toBeGreaterThan(0);
          const onLowRise = within(box.h, CITY_ROOF_UNIT_HEIGHT)
            && within(long, CITY_ROOF_UNIT_LENGTH) && within(short, CITY_ROOF_UNIT_DEPTH);
          const onTower = within(box.h, CITY_TOWER_ROOF_HEIGHT) && box.w === box.d
            && hosts.some((host) => host.kind === CITY_BLOCK_TOWER
              && Math.abs(box.w - CITY_TOWER_ROOF_SCALE * host.w) <= 1e-9);
          expect(onLowRise || onTower, label).toBe(true);
        }
      }
    });
  }

  it('10×10 与 4000×2000：窄到放不下时收窄进深，离环路、街线、街区边线的规矩不破', () => {
    // 10 m 场地正东、正西的两块中央带街区只有 21 m 宽：低层与多层的进深收到 11 m。
    for (const [width, depth] of [[10, 10], [4000, 2000]] as const) {
      expectClearOfRoads(width, depth);
      expectHeightRule(width, depth);
      expectBlockRules(width, depth);
    }
    // 这些街区里的楼短边＝21−2×5＝11 m（低于低层 22、多层 13 的下限）。
    const shortSide = (box: CityBox): number => Math.min(box.w, box.d);
    const narrow = planCityBuildings({ width: 10, depth: 10 }).filter((box) => isMain(box) && shortSide(box) < 13);
    expect(narrow.length).toBeGreaterThan(0);
    expect(narrow.every((box) => shortSide(box) <= 21 - 2 * CITY_BUILDING_INSET + 1e-9)).toBe(true);
  });

  it('两次调用结果 deep-equal（可 JSON 往返的纯数据）', () => {
    const first = planCityBuildings({ width: 120, depth: 90 });
    expect(planCityBuildings({ width: 120, depth: 90 })).toEqual(first);
    expect(JSON.parse(JSON.stringify(first))).toEqual(first);
  });

  it('120×90 的盒体总数落在 1500–4000（范围放宽，给整体收口调参留余地）', () => {
    const count = planCityBuildings({ width: 120, depth: 90 }).length;
    expect(count).toBeGreaterThanOrEqual(1500);
    expect(count).toBeLessThanOrEqual(4000);
  });

  it('留存率：0.8R 内每个街区都有盒体，再往外逐栋抽稀', () => {
    const { metrics, blocks, boxes } = layout(120, 90);
    const full = CITY_KEEP_FULL_T * metrics.cityRadius;
    let nearBlocks = 0;
    let nearBoxes = 0;
    let farBlocks = 0;
    let farBoxes = 0;
    for (const block of blocks) {
      if (block.r <= full) {
        nearBlocks++;
        expect(boxes.some((box) => box.block === block.index), `街区 ${block.index}`).toBe(true);
      } else {
        farBlocks++;
      }
    }
    for (const box of boxes) {
      if (Math.hypot(box.x, box.z) <= full) nearBoxes++;
      else farBoxes++;
    }
    // 0.8R 外留存率单调降到 0：每街区平均盒体数不到 0.8R 内的一半。
    expect(farBlocks).toBeGreaterThan(0);
    expect(farBoxes / farBlocks).toBeLessThan(nearBoxes / nearBlocks / 2);
  });
});

describe('buildCityShadeIndex（楼宇投影的索引）', () => {
  /** 默认机位的太阳：方位角 135°、仰角 42°（世界坐标）。 */
  const elevation = (Math.PI * 42) / 180;
  const SUN = {
    x: Math.cos(elevation) * Math.SQRT1_2, y: Math.sin(elevation), z: -Math.cos(elevation) * Math.SQRT1_2,
  };
  /** 格 (cx, cz) 的槽数组。 */
  const slotsOfCell = (index: ReturnType<typeof buildCityShadeIndex>, cx: number, cz: number): number[] =>
    Array.from(index.slots.subarray((cx * index.cells + cz) * CITY_SHADE_PER_CELL, (cx * index.cells + cz + 1) * CITY_SHADE_PER_CELL));
  /** 第 i 个楼盒的 [中心 x, 中心 z, 盒底 y, 半宽, 半深, 高]。 */
  const boxOf = (index: ReturnType<typeof buildCityShadeIndex>, i: number): number[] =>
    Array.from(index.boxes.subarray(i * 8, i * 8 + 6));

  it('两次调用逐位相同；索引正方形盖到楼宇消尽处；槽数＝格数²×每格槽数；布点表的盒体（含机房）全在', () => {
    const first = buildCityShadeIndex(CITY_DEFAULT_SITE, SUN);
    expect(buildCityShadeIndex(CITY_DEFAULT_SITE, SUN)).toEqual(first);
    for (const [width, depth] of SITES) {
      const index = buildCityShadeIndex({ width, depth }, SUN);
      expect(index.cells * CITY_SHADE_CELL / 2).toBeGreaterThanOrEqual(cityMetrics({ width, depth }).buildFar);
      expect(index.slots.length).toBe(index.cells * index.cells * CITY_SHADE_PER_CELL);
      expect(index.boxCount).toBe(planCityBuildings({ width, depth }).length);
    }
  });

  it('每个盒体落到地面的影子尖端所在的格登记着它（溢出的格除外，不少于九成五）', () => {
    const index = buildCityShadeIndex(CITY_DEFAULT_SITE, SUN);
    const boxes = planCityBuildings(CITY_DEFAULT_SITE);
    const half = index.cells * CITY_SHADE_CELL / 2;
    let found = 0;
    for (let i = 0; i < boxes.length; i += 1) {
      const box = boxes[i]!;
      // 影子尖端＝盒顶中心沿日光落到地面：从那里朝太阳看正好穿过盒顶中心，必被这个盒遮住。
      const tipX = box.x - (SUN.x / SUN.y) * (box.y + box.h);
      const tipZ = box.z - (SUN.z / SUN.y) * (box.y + box.h);
      const cx = Math.min(Math.max(Math.floor((tipX + half) / CITY_SHADE_CELL), 0), index.cells - 1);
      const cz = Math.min(Math.max(Math.floor((tipZ + half) / CITY_SHADE_CELL), 0), index.cells - 1);
      if (slotsOfCell(index, cx, cz).includes(i + 1)) found += 1;
    }
    expect(found / boxes.length).toBeGreaterThan(0.95);
    // 楼盒数据：第 i 个盒的八个数＝中心 x、z，盒底 y，半宽、半深、高、0、0。
    const box = boxes[10]!;
    // 楼盒数据存成单精度：五位小数内对得上。
    [box.x, box.z, box.y, box.w / 2, box.d / 2, box.h].forEach((value, axis) => {
      expect(boxOf(index, 10)[axis]).toBeCloseTo(value, 5);
    });
    expect(index.boxes[87]).toBe(0);
  });

  // 建索引后逐格逐盒算投影包围盒：机器安静时 2.8 秒，别的会话在跑重活时会超过 Vitest 默认的 5 秒；只放时限，断言不变。
  it('每格的空槽都在末尾；登记进格的盒体，它的投影包围盒（平移截到 CITY_SHADE_REACH）确实盖到那一格；索引四个角上没有楼、格是空的', () => {
    const index = buildCityShadeIndex(CITY_DEFAULT_SITE, SUN);
    const half = index.cells * CITY_SHADE_CELL / 2;
    let listed = 0;
    for (let cell = 0; cell < index.cells * index.cells; cell += 1) {
      const cx = Math.floor(cell / index.cells);
      const cz = cell % index.cells;
      const list = slotsOfCell(index, cx, cz);
      const firstEmpty = list.indexOf(0);
      if (firstEmpty >= 0) expect(list.slice(firstEmpty).every((value) => value === 0)).toBe(true);
      listed += list.filter((value) => value > 0).length;
      for (const pick of list) {
        if (pick === 0) continue;
        const [x, z, y, halfWidth, halfDepth, height] = boxOf(index, pick - 1) as [number, number, number, number, number, number];
        const top = y + height;
        const shift = Math.hypot(SUN.x, SUN.z) / SUN.y * top;
        const reach = shift > CITY_SHADE_REACH ? CITY_SHADE_REACH / shift : 1;
        const moveX = -(SUN.x / SUN.y) * top * reach;
        const moveZ = -(SUN.z / SUN.y) * top * reach;
        // 格与包围盒在两轴上都有交叠。
        expect(Math.max(x + halfWidth, x + halfWidth + moveX)).toBeGreaterThanOrEqual(cx * CITY_SHADE_CELL - half);
        expect(Math.min(x - halfWidth, x - halfWidth + moveX)).toBeLessThanOrEqual((cx + 1) * CITY_SHADE_CELL - half);
        expect(Math.max(z + halfDepth, z + halfDepth + moveZ)).toBeGreaterThanOrEqual(cz * CITY_SHADE_CELL - half);
        expect(Math.min(z - halfDepth, z - halfDepth + moveZ)).toBeLessThanOrEqual((cz + 1) * CITY_SHADE_CELL - half);
      }
    }
    expect(listed).toBeGreaterThan(index.boxCount);
    for (const [cx, cz] of [[0, 0], [index.cells - 1, 0], [0, index.cells - 1], [index.cells - 1, index.cells - 1]] as const) {
      expect(slotsOfCell(index, cx, cz)).toEqual(Array(CITY_SHADE_PER_CELL).fill(0));
    }
  }, 30_000);

  it('太阳在地平线以下时索引为空（楼盒数据仍留一个纹素的位置）', () => {
    const index = buildCityShadeIndex(CITY_DEFAULT_SITE, { x: 0.5, y: 0, z: -0.5 });
    expect(index.boxCount).toBe(0);
    expect(Array.from(index.slots).every((value) => value === 0)).toBe(true);
    expect(index.boxes.length).toBe(8);
  });
});

describe('applySunShade（把投影接进 <lights_fragment_begin>）', () => {
  const chunk = [
    'for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {', '\t\tdirectionalLight = directionalLights[ i ];',
    '\t\tgetDirectionalLightInfo( directionalLight, directLight );', '\t\tRE_Direct( directLight );', '\t}',
  ].join('\n');

  it('取光的那一行后面跟着压平行光的光色；份额按给定的世界坐标表达式求一次', () => {
    const output = applySunShade('void main() {\n#include <lights_fragment_begin>\n}', chunk, 'vGroundWorldPosition');
    expect(output).toContain('float sunShadeAmount = sunShade(vGroundWorldPosition);\nfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {');
    expect(output).toContain('getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= 1.0 - sunShadeAmount;');
    expect(output).not.toContain('#include <lights_fragment_begin>');
    // 太阳灯那段（three 的 SunLight）也在时一并压。
    const both = `${chunk}\ngetSunLightInfo( sunLight, directLight );`;
    expect(applySunShade('#include <lights_fragment_begin>', both, 'p').match(/directLight\.color \*= 1\.0 - sunShadeAmount;/g))
      .toHaveLength(2);
  });

  it('three 的那段原文里找不到取光的行就抛错', () => {
    expect(() => applySunShade('#include <lights_fragment_begin>', 'void nothing() {}', 'p')).toThrow(/lights_fragment_begin/);
  });
});

describe('CITY_SLAB_SHADE', () => {
  // 「默认场地、机位与铺装」改造收口（第 10 包）：主会话要求默认机位下近处街区的逐板明暗一眼看得出，±10% 不够，
  // 把 CITY_SLAB_SHADE 调到 0.18；主会话对照截图后收回 0.14（0.18 在近处街区像棋盘格）——钉值跟着改。
  it('街区地面逐板明暗 ±14%（混凝土大板与暖色铺装同式；远处按像素足迹淡出的那一半写在 projectTerrain 的铺装钩子里）', () => {
    expect(CITY_SLAB_SHADE).toBe(0.14);
  });
});

describe('planCityBlockMap（街区类型表）与 cityCellIndex', () => {
  /** 街区类型表按格下标取纹素。 */
  const texelOf = (data: Float32Array): ((ix: number, iz: number) => number[]) => {
    const texel = (ix: number, iz: number): number[] => {
      const offset = ((iz + CITY_BLOCK_MAP_HALF) * CITY_BLOCK_MAP_SIZE + ix + CITY_BLOCK_MAP_HALF) * 4;
      return Array.from(data.subarray(offset, offset + 4));
    };
    return texel;
  };

  it('默认场地：每个街区中心所在格的纹素 r＝类型、后三个分量在 [0, 1)；没有街区的格与场地自己都是 −1；每格至多一个街区', () => {
    const site = CITY_DEFAULT_SITE;
    const metrics = cityMetrics(site);
    const data = planCityBlockMap(site);
    expect(data.length).toBe(CITY_BLOCK_MAP_SIZE * CITY_BLOCK_MAP_SIZE * 4);
    const texel = texelOf(data);
    expect(texel(0, 0)).toEqual([-1, -1, -1, -1]);
    // 格下标：子格数＝1 时与旧式逐位相同——中央带 0、原点以外第 k 圈 ±k（原先的调用签名是 (值, 格网原点)，
    // 第 4 包改成 (值, metrics, 轴)，中央带切开后的下标要由它算）。
    expect(cityCellIndex(0, metrics, 'x')).toBe(0);
    expect(cityCellIndex(metrics.latticeX + 85, metrics, 'x')).toBe(1);
    expect(cityCellIndex(-(metrics.latticeX + 85), metrics, 'x')).toBe(-1);
    expect(cityCellIndex(metrics.latticeX + 255, metrics, 'x')).toBe(2);
    const seen = new Set<string>();
    for (const block of planCityBlocks(site)) {
      const ix = cityCellIndex(block.x, metrics, 'x');
      const iz = cityCellIndex(block.z, metrics, 'z');
      expect(seen.has(`${ix},${iz}`)).toBe(false);
      seen.add(`${ix},${iz}`);
      const [type, ...picks] = texel(ix, iz);
      expect(type).toBe(block.type);
      for (const pick of picks) {
        expect(pick).toBeGreaterThanOrEqual(0);
        expect(pick).toBeLessThan(1);
      }
    }
    // 离场地最远的角上（格 (15, 15) 的中心 r≈3.6 km，超出 R＋600）没有街区。
    expect(texel(15, 15)).toEqual([-1, -1, -1, -1]);
  });

  it('500×500（中央带切开）：格下标 −177.8→−2、−4.5→−1、168.8→0、345.75→1、−345.75→−3；724 块街区各占一格、都在表内，场地自己的 9 格是 −1', () => {
    const site = { width: 500, depth: 500 };
    const metrics = cityMetrics(site);
    // 中央带的三个子格是 −2、−1、0（街心 ±86.67 是分界），正侧自 1 起，负侧自 −子格数＝−3 起。
    for (const axis of ['x', 'z'] as const) {
      expect(cityCellIndex(-177.8, metrics, axis)).toBe(-2);
      expect(cityCellIndex(-4.5, metrics, axis)).toBe(-1);
      expect(cityCellIndex(168.8, metrics, axis)).toBe(0);
      expect(cityCellIndex(345.75, metrics, axis)).toBe(1);
      expect(cityCellIndex(-345.75, metrics, axis)).toBe(-3);
      // 两沿：负侧环路中心线归常规格 −3、正侧归 1；横街两侧 86.67 的±0.01 各归相邻的子格。
      expect(cityCellIndex(-260, metrics, axis)).toBe(-3);
      expect(cityCellIndex(260, metrics, axis)).toBe(1);
      expect(cityCellIndex(-86.68, metrics, axis)).toBe(-2);
      expect(cityCellIndex(-86.66, metrics, axis)).toBe(-1);
      expect(cityCellIndex(86.66, metrics, axis)).toBe(-1);
      expect(cityCellIndex(86.68, metrics, axis)).toBe(0);
    }
    const data = planCityBlockMap(site);
    const texel = texelOf(data);
    const blocks = planCityBlocks(site);
    const seen = new Set<string>();
    for (const block of blocks) {
      const ix = cityCellIndex(block.x, metrics, 'x');
      const iz = cityCellIndex(block.z, metrics, 'z');
      // 格下标连同偏移 16 都落在 32 格的表里（负侧下标自 −3 起，最远一圈是 −16）。
      expect(ix + CITY_BLOCK_MAP_HALF).toBeGreaterThanOrEqual(0);
      expect(ix + CITY_BLOCK_MAP_HALF).toBeLessThan(CITY_BLOCK_MAP_SIZE);
      expect(iz + CITY_BLOCK_MAP_HALF).toBeGreaterThanOrEqual(0);
      expect(iz + CITY_BLOCK_MAP_HALF).toBeLessThan(CITY_BLOCK_MAP_SIZE);
      expect(seen.has(`${ix},${iz}`)).toBe(false);
      seen.add(`${ix},${iz}`);
      expect(texel(ix, iz)[0]).toBe(block.type);
    }
    expect(seen.size).toBe(724);
    // 场地自己：三个中央子格 × 三个中央子格的 9 格都没有街区。
    for (let ix = -2; ix <= 0; ix++) {
      for (let iz = -2; iz <= 0; iz++) expect(texel(ix, iz)).toEqual([-1, -1, -1, -1]);
    }
  });
});

describe('planCityTrees（行道树）', () => {
  /** 点 (x, z) 所在的街区。 */
  const blockAt = (blocks: ReturnType<typeof planCityBlocks>, x: number, z: number) =>
    blocks.find((block) => x >= block.x0 && x <= block.x1 && z >= block.z0 && z <= block.z1);

  /** 树冠（圆）是否压上落地的楼盒（占地矩形）。 */
  const hitsBox = (tree: CityTree, box: CityBox): boolean => {
    const gapX = Math.max(box.x - box.w / 2 - tree.x, tree.x - box.x - box.w / 2, 0);
    const gapZ = Math.max(box.z - box.d / 2 - tree.z, tree.z - box.z - box.d / 2, 0);
    return Math.hypot(gapX, gapZ) < tree.radius;
  };

  /** 街区几行树（两条长边一侧的绿化带各一行，多层街区另有庭院中线一行）、每行几棵：与着色器里绿化带、庭院的同判。 */
  const rowsOf = (block: ReturnType<typeof planCityBlocks>[number]): number => {
    const across = Math.min(block.x1 - block.x0, block.z1 - block.z0);
    return (across >= 2 * (CITY_BLOCK_PATH + CITY_BLOCK_VERGE) ? 2 : 0)
      + (block.type === CITY_BLOCK_MID && across / 4.5 >= CITY_MID_STRIP + 2 ? 1 : 0);
  };

  for (const [width, depth] of SITES) {
    const site = { width, depth };
    it(`${width}×${depth}：两次结果逐位相同；每棵树在小路以内、冠不压楼、档按离场地中心的距离；广场街区与太远的街区没有树`, () => {
      const trees = planCityTrees(site);
      expect(trees.length).toBeGreaterThan(0);
      expect(planCityTrees(site)).toEqual(trees);
      const blocks = planCityBlocks(site);
      const metrics = cityMetrics(site);
      const map = planCityBlockMap(site);
      const boxes = planCityBuildings(site);
      const counts = new Map<number, number>();
      for (const tree of trees) {
        const block = blockAt(blocks, tree.x, tree.z);
        expect(block).toBeDefined();
        const r = Math.hypot(tree.x, tree.z);
        expect(r).toBeLessThan(CITY_TREE_FAR);
        expect(within(tree.radius, CITY_TREE_RADIUS)).toBe(true);
        expect(within(tree.tint, [0, 1])).toBe(true);
        expect(tree.level).toBe(r < CITY_TREE_NEAR ? 0 : 1);
        // 树冠中心离街区四条边线都不小于小路宽。
        for (const gap of [tree.x - block!.x0, block!.x1 - tree.x, tree.z - block!.z0, block!.z1 - tree.z]) {
          expect(gap).toBeGreaterThanOrEqual(CITY_BLOCK_PATH - 1e-6);
        }
        for (const box of boxes) {
          if (box.y !== 0 || box.block !== block!.index) continue;
          expect(hitsBox(tree, box)).toBe(false);
        }
        counts.set(block!.index, (counts.get(block!.index) ?? 0) + 1);
      }
      let near = 0;
      let far = 0;
      for (const block of blocks) {
        const count = counts.get(block.index) ?? 0;
        // 街区类型表的 a 分量＝这个街区自己的第三个随机量：小于比例就是整块硬质的广场，没有绿化带也没有树。
        const ix = cityCellIndex(block.x, metrics, 'x') + CITY_BLOCK_MAP_HALF;
        const iz = cityCellIndex(block.z, metrics, 'z') + CITY_BLOCK_MAP_HALF;
        const plazaRandom = map[(iz * CITY_BLOCK_MAP_SIZE + ix) * 4 + 3]!;
        if (plazaRandom < CITY_BLOCK_PLAZA_RATIO) {
          expect(count).toBe(0);
          continue;
        }
        const along = Math.max(block.x1 - block.x0, block.z1 - block.z0);
        const halfDiagonal = Math.hypot(block.x1 - block.x0, block.z1 - block.z0) / 2;
        const full = rowsOf(block) * Math.max(Math.floor((along - 2 * CITY_BLOCK_PATH) / CITY_TREE_PITCH), 1);
        if (block.r - halfDiagonal >= CITY_TREE_FAR) {
          // 街区最近的一角都已到了消尽距离：一棵不留。
          expect(count).toBe(0);
        } else if (block.r + halfDiagonal <= CITY_TREE_FADE) {
          // 整个街区都在抽稀起点以内：每行每格都留。
          expect(count).toBe(full);
          near += count;
        } else {
          expect(count).toBeLessThanOrEqual(full);
          far += count;
        }
      }
      // 两种场地都是近处留满、远处抽稀，两段都有树（否则画面里某一圈会凭空断掉）。
      expect(near).toBeGreaterThan(0);
      expect(far).toBeGreaterThan(0);
    });
  }

  it('默认场地 120×90：近档（320 m 内）与简档都有树，总棵数在几百到两千之间（给三角形预算留余量）', () => {
    const trees = planCityTrees(CITY_DEFAULT_SITE);
    const near = trees.filter((tree) => tree.level === 0).length;
    expect(near).toBeGreaterThan(100);
    expect(near).toBeLessThan(800);
    expect(trees.length - near).toBeGreaterThan(500);
    expect(trees.length).toBeLessThan(3000);
  });
});
