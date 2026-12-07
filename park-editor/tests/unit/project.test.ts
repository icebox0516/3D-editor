import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  CAMERA_FIT_ASPECT, CAMERA_FOV_DEGREES, cameraFitsSite, computeSiteCameraPose, createDefaultProject,
  DEFAULT_GROUND_PRESET, DEFAULT_SITE, defaultGridSize, type CameraPose, siteScale,
} from '../../src/domain/project';
import { GROUND_PRESETS, isSitePavingPreset } from '../../src/domain/groundPreset';

const readSource = (relative: string): string =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('createDefaultProject', () => {
  it('creates an editable empty park with five product layers', () => {
    const project = createDefaultProject('park-test');
    expect(project).toMatchObject({
      format: 'park-project', version: 1, id: 'park-test', units: 'm',
      site: { width: 500, depth: 500 },
      regions: [], paths: [], assets: [],
      environment: { preset: 'sunny-morning' },
      // 网格尺寸原断言 5（写死的默认值）；默认场地换成 500×500 后网格跟着场地走，见 defaultGridSize。
      grid: { visible: true, size: 20 },
    });
    expect(project.layers).toEqual([
      { id: 'layer-ground', name: '地面', visible: true },
      { id: 'layer-regions', name: '区域', visible: true },
      { id: 'layer-paths', name: '道路', visible: true },
      { id: 'layer-assets', name: '资产', visible: true },
      { id: 'layer-reference', name: '参考底图', visible: false },
    ]);
    expect(project.referenceImage).toBeNull();
  });

  // 原先钉的是「默认场地 120×90、机位 (80, 27, 99)>(0, 9, 0)」，默认场地换成 500×500 后不再成立；
  // 120×90 的机位改在 computeSiteCameraPose 一组里钉。
  it('opens on the default 500×500 site with the pose computed for it', () => {
    expect(DEFAULT_SITE).toEqual({ width: 500, depth: 500 });
    const project = createDefaultProject('pose-test');
    expect(project.site).toEqual({ width: 500, depth: 500 });
    expectPoseClose(project.camera, [377.13, 127.28, 466.69], [0, 42.43, 0], 0.01);
    expect(project.camera).toEqual(computeSiteCameraPose({ width: 500, depth: 500 }));
    // 每个工程各有一份 site：改它不动 DEFAULT_SITE，也不串到下一个工程。
    project.site.width = 140;
    expect(DEFAULT_SITE).toEqual({ width: 500, depth: 500 });
    expect(createDefaultProject('pose-test').site).toEqual({ width: 500, depth: 500 });
  });

  it('opens with the default grid size for the default site', () => {
    expect(createDefaultProject('grid-test').grid).toEqual({ visible: true, size: 20 });
  });

  // 默认地面原是养护草坪（写死的 'maintained-lawn'）；第 8 包把选中的铺装设为默认，草坪仍可在属性面板切回。
  it('opens on the default ground preset, the concrete slab', () => {
    expect(DEFAULT_GROUND_PRESET).toBe('concrete-slab');
    expect(GROUND_PRESETS).toContain(DEFAULT_GROUND_PRESET);
    expect(isSitePavingPreset(DEFAULT_GROUND_PRESET)).toBe(true);
    expect(createDefaultProject('ground-test').ground).toEqual({ preset: 'concrete-slab', seed: 1001 });
  });
});

describe('DEFAULT_GROUND_PRESET 单源', () => {
  it('工程的设计源与视口运行时的初值都取这个常量，谁都不再私写草坪字面量当默认值', () => {
    for (const file of ['../../src/domain/project.ts', '../../src/runtime/viewportRuntime.ts']) {
      const source = readSource(file);
      expect(source, file).toMatch(/preset: DEFAULT_GROUND_PRESET/);
      // 两处原先各写了一份 `preset: 'maintained-lawn', seed: 1001`。
      expect(source, file).not.toContain("preset: 'maintained-lawn'");
    }
    // 常量只在设计源里定义一次；运行时不自己定义，从设计源导入。
    expect(readSource('../../src/domain/project.ts').match(/export const DEFAULT_GROUND_PRESET/g)).toHaveLength(1);
    expect(readSource('../../src/runtime/viewportRuntime.ts'))
      .toMatch(/import \{[^}]*\bDEFAULT_GROUND_PRESET\b[^}]*\} from '\.\.\/domain\/project';/);
    expect(readSource('../../src/runtime/viewportRuntime.ts')).not.toMatch(/\b(?:const|let)\s+DEFAULT_GROUND_PRESET\b/);
  });
});

/** 逐分量比对机位与期望取值（差值须小于 tolerance）。 */
const expectPoseClose = (
  pose: CameraPose, position: [number, number, number], target: [number, number, number], tolerance: number,
) => {
  pose.position.forEach((value, axis) => expect(Math.abs(value - position[axis])).toBeLessThan(tolerance));
  pose.target.forEach((value, axis) => expect(Math.abs(value - target[axis])).toBeLessThan(tolerance));
};

/** 机位计算里的非法尺寸：非有限或 ≤0。 */
const BAD_DIMENSIONS = [Number.NaN, Number.POSITIVE_INFINITY, 0, -5];

describe('computeSiteCameraPose', () => {
  it('gives the 120×90 site the pose the editor used to open with', () => {
    expectPoseClose(computeSiteCameraPose({ width: 120, depth: 90 }), [80, 27, 99], [0, 9, 0], 0.5);
  });

  it('backs the pose off in proportion to the site diagonal', () => {
    // 方案「统一取值」里的三组数（保留两位小数）。
    expectPoseClose(computeSiteCameraPose({ width: 500, depth: 500 }), [377.13, 127.28, 466.69], [0, 42.43, 0], 0.01);
    expectPoseClose(computeSiteCameraPose({ width: 500, depth: 100 }), [271.95, 91.78, 336.54], [0, 30.59, 0], 0.01);
    expectPoseClose(computeSiteCameraPose({ width: 150, depth: 90 }), [93.30, 31.49, 115.45], [0, 10.50, 0], 0.01);
  });

  it('falls back to 120 / 90 for a dimension that is not a finite positive number', () => {
    for (const bad of BAD_DIMENSIONS) {
      expect(computeSiteCameraPose({ width: bad, depth: 90 }))
        .toEqual(computeSiteCameraPose({ width: 120, depth: 90 }));
      expect(computeSiteCameraPose({ width: 120, depth: bad }))
        .toEqual(computeSiteCameraPose({ width: 120, depth: 90 }));
    }
  });
});

describe('siteScale', () => {
  // 默认机位与块级距离裁剪半径（instancing 的 siteCullDistance）共用这一个倍率——两处各写一份时，
  // 机位退了而裁剪半径没跟上，500×500 的场地在默认机位下整块植物被 400 m 裁掉。
  it('is exactly 1 for the 120×90 site, whose diagonal is exactly 150', () => {
    expect(Math.hypot(120, 90)).toBe(150);
    expect(siteScale({ width: 120, depth: 90 })).toBe(1);
  });

  it('is the site diagonal ÷ 150', () => {
    expect(siteScale({ width: 240, depth: 180 })).toBe(2);
    expect(siteScale({ width: 500, depth: 500 })).toBeCloseTo((500 * Math.SQRT2) / 150, 12);
    expect(siteScale({ width: 500, depth: 100 })).toBeCloseTo(Math.hypot(500, 100) / 150, 12);
  });

  it('is the multiplier the camera pose backs off by', () => {
    for (const site of [
      { width: 120, depth: 90 }, { width: 500, depth: 500 }, { width: 500, depth: 100 }, { width: 1000, depth: 1000 },
    ]) {
      const k = siteScale(site);
      const pose = computeSiteCameraPose(site);
      expect(pose.position[0] / 80).toBeCloseTo(k, 12);
      expect(pose.position[1] / 27).toBeCloseTo(k, 12);
      expect(pose.position[2] / 99).toBeCloseTo(k, 12);
      expect(pose.target[1] / 9).toBeCloseTo(k, 12);
    }
  });

  it('falls back to 120 / 90 for a dimension that is not a finite positive number', () => {
    for (const bad of BAD_DIMENSIONS) {
      expect(siteScale({ width: bad, depth: 90 })).toBe(1);
      expect(siteScale({ width: 120, depth: bad })).toBe(1);
    }
  });
});

describe('cameraFitsSite', () => {
  it('pins the fit constants', () => {
    expect(CAMERA_FOV_DEGREES).toBe(45);
    expect(CAMERA_FIT_ASPECT).toBe(16 / 9);
  });

  it('reports every pose computed for a site as fitting that site', () => {
    for (const site of [
      { width: 120, depth: 90 }, { width: 500, depth: 500 }, { width: 500, depth: 100 }, { width: 10, depth: 10 },
    ]) {
      expect(cameraFitsSite(computeSiteCameraPose(site), site)).toBe(true);
    }
  });

  it('judges the default 120×90 pose against wider and deeper sites', () => {
    const defaultPose = computeSiteCameraPose({ width: 120, depth: 90 });
    expect(cameraFitsSite(defaultPose, { width: 140, depth: 90 })).toBe(true);
    expect(cameraFitsSite(defaultPose, { width: 150, depth: 90 })).toBe(false);
    expect(cameraFitsSite(defaultPose, { width: 120, depth: 110 })).toBe(true);
    expect(cameraFitsSite(defaultPose, { width: 120, depth: 120 })).toBe(false);
  });

  it('rejects a site whose corners fall behind the camera', () => {
    // 凑近看局部的机位：近侧两角在相机背后。
    expect(cameraFitsSite({ position: [12, 9, 16], target: [1, 2, 3] }, { width: 120, depth: 90 })).toBe(false);
  });

  it('takes (1,0,0) as the right direction when looking straight down', () => {
    // 正上方俯视：视线与上方向平行。高 10 m 时地面上一半高 4.14 m、一半宽 7.37 m。
    const topDown: CameraPose = { position: [0, 10, 0], target: [0, 0, 0] };
    expect(cameraFitsSite(topDown, { width: 14, depth: 8 })).toBe(true);
    expect(cameraFitsSite(topDown, { width: 8, depth: 14 })).toBe(false);
  });

  it('returns false for a pose without a finite sight line', () => {
    expect(cameraFitsSite({ position: [0, 0, 0], target: [0, 0, 0] }, { width: 10, depth: 10 })).toBe(false);
    expect(cameraFitsSite({ position: [Number.NaN, 1, 1], target: [0, 0, 0] }, { width: 10, depth: 10 })).toBe(false);
  });

  it('falls back to 120 / 90 for a dimension that is not a finite positive number', () => {
    const defaultPose = computeSiteCameraPose({ width: 120, depth: 90 });
    for (const bad of BAD_DIMENSIONS) {
      expect(cameraFitsSite(defaultPose, { width: bad, depth: 90 }))
        .toBe(cameraFitsSite(defaultPose, { width: 120, depth: 90 }));
      expect(cameraFitsSite(defaultPose, { width: 120, depth: bad }))
        .toBe(cameraFitsSite(defaultPose, { width: 120, depth: 90 }));
    }
  });
});

describe('defaultGridSize', () => {
  it('picks the largest step not exceeding the site diagonal ÷ 30', () => {
    expect(defaultGridSize({ width: 120, depth: 90 })).toBe(5);
    expect(defaultGridSize({ width: 500, depth: 500 })).toBe(20);
    expect(defaultGridSize({ width: 500, depth: 100 })).toBe(10);
  });

  it('takes the step the diagonal ÷ 30 lands on and never rounds up to the next one', () => {
    // 180×240 的对角线 300，÷30 正是 10；1800×2400 的对角线 3000，正是 100。
    expect(defaultGridSize({ width: 180, depth: 240 })).toBe(10);
    expect(defaultGridSize({ width: 1800, depth: 2400 })).toBe(100);
    // 500×500 的对角线÷30 是 23.57：取 20，不取 25。
    expect(defaultGridSize({ width: 500, depth: 500 })).not.toBe(25);
    // 对角线÷30 连最小的一档都不到时取 1。
    expect(defaultGridSize({ width: 10, depth: 10 })).toBe(1);
  });

  it('falls back to 120 / 90 for a dimension that is not a finite positive number', () => {
    for (const bad of BAD_DIMENSIONS) {
      expect(defaultGridSize({ width: bad, depth: 90 })).toBe(5);
      expect(defaultGridSize({ width: 120, depth: bad })).toBe(5);
    }
  });
});
