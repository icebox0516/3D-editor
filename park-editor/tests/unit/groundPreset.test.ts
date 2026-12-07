import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, expectTypeOf, it } from 'vitest';
import { createDefaultProject, type ParkProject } from '../../src/domain/project';
import {
  GROUND_PRESET_LABELS,
  GROUND_PRESETS,
  isGroundPreset,
  isSitePavingPreset,
  type GroundPreset,
  type SitePavingPreset,
} from '../../src/domain/groundPreset';
import { parseProject, serializeProject } from '../../src/persistence/projectFile';
import { createProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';
import { parseManifest, type ViewerManifest } from '../../src/snapshot/manifest';
import { buildSnapshot } from '../../src/snapshot/snapshotBuilder';

/**
 * 场地地面预设取值单源（「默认场地、机位与铺装」改造第 6 包）：取值表、五处消费面同源、
 * 保存与打开链路（工程文件、快照清单、底座构造）。
 */

const readSource = (relative: string): string =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

const PAVING_PRESETS: readonly SitePavingPreset[] = ['concrete-slab', 'granite-paver', 'permeable-brick', 'asphalt'];

const projectWithGround = (preset: GroundPreset): ParkProject => {
  const project = createDefaultProject('ground-preset-project');
  project.ground = { preset, seed: 1001 };
  return project;
};

/**
 * 底稿＝现场构建的一份快照清单：换掉 ground.preset 后交给 parseManifest。原来读验收目录里的示例清单——那是
 * tests/unit/snapshot.test.ts 写出来的测试产物；隔离副本里 docs/acceptance 只镜像目录骨架，要等那条用例先跑完
 * 才有得读，2026-12-04 机器忙时读写顺序颠倒，在隔离副本里报了 ENOENT。用例自己建底稿，不依赖别的用例和磁盘状态。
 */
const manifestWithPreset = (preset: unknown): unknown => {
  const { manifest: manifestText } = buildSnapshot(projectWithGround('maintained-lawn'), { entries: () => [] });
  const manifest = JSON.parse(manifestText) as {
    ground: { preset: unknown };
  };
  manifest.ground.preset = preset;
  return manifest;
};

describe('groundPreset 取值表', () => {
  it('GROUND_PRESETS 五项、顺序固定：草坪在前，四种铺装在后', () => {
    expect(GROUND_PRESETS).toEqual([
      'maintained-lawn', 'concrete-slab', 'granite-paver', 'permeable-brick', 'asphalt',
    ]);
  });

  it('isGroundPreset 只认表内取值；isSitePavingPreset 另去掉草坪', () => {
    for (const preset of GROUND_PRESETS) expect(isGroundPreset(preset), preset).toBe(true);
    for (const preset of PAVING_PRESETS) expect(isSitePavingPreset(preset), preset).toBe(true);
    expect(isSitePavingPreset('maintained-lawn')).toBe(false);
    // 表外取值与非字符串：含两个形近的别的词汇（草地区域预设、道路预设）。
    for (const value of ['gold', 'natural-meadow', 'permeable-paver', '', undefined, null, 1, {}]) {
      expect(isGroundPreset(value), String(value)).toBe(false);
      expect(isSitePavingPreset(value), String(value)).toBe(false);
    }
  });

  it('GROUND_PRESET_LABELS 的键与取值表逐一对应，中文名固定', () => {
    expect(Object.keys(GROUND_PRESET_LABELS)).toEqual([...GROUND_PRESETS]);
    expect(GROUND_PRESET_LABELS).toEqual({
      'maintained-lawn': '养护草坪',
      'concrete-slab': '混凝土大板',
      'granite-paver': '花岗岩小方砖',
      'permeable-brick': '透水砖',
      'asphalt': '沥青',
    });
  });

  it('类型：GroundPreset 是五项联合，SitePavingPreset 去掉草坪；设计源、清单、底座设置的 preset 同源', () => {
    expectTypeOf<GroundPreset>().toEqualTypeOf<
      'maintained-lawn' | 'concrete-slab' | 'granite-paver' | 'permeable-brick' | 'asphalt'>();
    expectTypeOf<SitePavingPreset>().toEqualTypeOf<
      'concrete-slab' | 'granite-paver' | 'permeable-brick' | 'asphalt'>();
    expectTypeOf<ParkProject['ground']['preset']>().toEqualTypeOf<GroundPreset>();
    expectTypeOf<ViewerManifest['ground']['preset']>().toEqualTypeOf<GroundPreset>();
    expectTypeOf<ProjectBaseSettings['ground']['preset']>().toEqualTypeOf<GroundPreset>();
  });

  it('单源零依赖；五处消费面都从单源取，三个校验器不再写死草坪', () => {
    expect(readSource('../../src/domain/groundPreset.ts')).not.toMatch(/^\s*import\b/m);
    for (const file of [
      '../../src/domain/project.ts',
      '../../src/persistence/projectFile.ts',
      '../../src/snapshot/manifest.ts',
      '../../src/runtime/projectBase.ts',
      '../../viewer-template/src/snapshotLoader.ts',
    ]) {
      expect(readSource(file), file).toMatch(/from '[^']*groundPreset'/);
    }
    // 校验器私写取值就会拒掉表内的新取值（少改一处，存了新取值的工程下次就打不开）。
    for (const file of [
      '../../src/persistence/projectFile.ts',
      '../../src/snapshot/manifest.ts',
      '../../viewer-template/src/snapshotLoader.ts',
    ]) {
      expect(readSource(file), file).not.toContain("'maintained-lawn'");
    }
  });
});

describe('地面预设的保存与打开链路', () => {
  it('五种取值经 serializeProject → parseProject 往返逐位相等', () => {
    for (const preset of GROUND_PRESETS) {
      expect(parseProject(serializeProject(projectWithGround(preset))), preset).toEqual(projectWithGround(preset));
    }
  });

  it("取值表外的 'gold' 被工程文件校验拒绝", () => {
    const text = serializeProject(projectWithGround('maintained-lawn')).replace(
      '"preset": "maintained-lawn"',
      '"preset": "gold"',
    );
    // 文本确实被改了（没有匹配到时会原样通过校验）。
    expect(text).toContain('"preset": "gold"');
    expect(text).not.toContain('"maintained-lawn"');
    expect(() => parseProject(text)).toThrow('项目字段不完整');
  });

  it('快照清单带出五种取值：buildSnapshot 原样写入，parseManifest 通过', () => {
    for (const preset of GROUND_PRESETS) {
      const { manifest } = buildSnapshot(projectWithGround(preset), { entries: () => [] });
      expect(parseManifest(JSON.parse(manifest)).ground, preset).toEqual({ preset, seed: 1001 });
    }
  });

  it("parseManifest 对四种铺装通过，对 'gold' 报「不支持的地面预设」（底稿：现场构建的快照清单）", () => {
    for (const preset of PAVING_PRESETS) {
      expect(parseManifest(manifestWithPreset(preset)).ground.preset, preset).toBe(preset);
    }
    expect(() => parseManifest(manifestWithPreset('gold'))).toThrow('不支持的地面预设：gold');
  });

  it('底座在 Node 里按五种取值都能构造（铺装取值暂时同样按草坪画）', () => {
    for (const preset of GROUND_PRESETS) {
      const base = createProjectBase({
        site: { width: 20, depth: 20 },
        environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
        ground: { preset, seed: 1001 },
      });
      expect(base.group.getObjectByName('project-ground'), preset).toBeDefined();
      base.dispose();
    }
  });
});
