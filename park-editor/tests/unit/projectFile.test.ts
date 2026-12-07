import { describe, expect, it } from 'vitest';
import { createDefaultProject, type ParkProject } from '../../src/domain/project';
import {
  parkFileName,
  parseProject,
  serializeProject,
} from '../../src/persistence/projectFile';

/** 完整设计源 fixture：区域/道路/资产/底图/相机全部在位。 */
function projectFixture(): ParkProject {
  const project = createDefaultProject('park-fixture');
  project.name = '示例园区';
  project.camera = { position: [10, 20, 30], target: [1, 2, 3] };
  project.referenceImage = {
    dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
    name: 'reference.png',
    aspectRatio: 200 / 150,
    position: [1, -2],
    rotation: 0.5,
    scale: 2,
    opacity: 0.4,
    visible: true,
    locked: false,
  };
  project.regions = [{
    id: 'region-1', kind: 'region', name: '自然混植花坛',
    outline: [{ x: 0, y: 0 }, { x: 8, y: 0 }, { x: 8, y: 6 }, { x: 0, y: 6 }],
    category: 'flowerbed', preset: 'natural-mixed',
    params: { density: 1.4, height: 0.45 }, seed: 42, layerId: 'layer-regions',
  }];
  project.paths = [{
    id: 'path-1', kind: 'path',
    points: [{ x: -10, y: 0 }, { x: 0, y: 0 }, { x: 10, y: 0 }],
    category: 'road', preset: 'permeable-paver',
    params: { width: 2.5 }, seed: 7, layerId: 'layer-paths',
  }];
  project.assets = [{
    id: 'asset-1', kind: 'asset', assetId: 'asset_tree_camphor', name: '香樟',
    preset: 'default', seed: 3, layerId: 'layer-assets',
    position: [4, 0, -3], rotationY: 0.7, scale: 1.4,
  }];
  return project;
}

describe('serializeProject / parseProject', () => {
  it('完整项目经 serialize → parse 往返逐位相等', () => {
    const text = serializeProject(projectFixture());
    expect(parseProject(text)).toEqual(projectFixture());
  });

  it('路径 params.density（Task 8 绿篱）经 serialize → parse 往返保留', () => {
    const project = projectFixture();
    project.paths = [{
      id: 'hedge-1', kind: 'path',
      points: [{ x: -6, y: 0 }, { x: 6, y: 0 }],
      category: 'hedge', preset: 'organic-band',
      params: { width: 0.8, height: 1.1, density: 1.2 }, seed: 21, layerId: 'layer-paths',
    }];
    const parsed = parseProject(serializeProject(project));
    expect(parsed.paths[0]!.params.density).toBeCloseTo(1.2, 10);
    expect(parsed.paths[0]!.params.height).toBeCloseTo(1.1, 10);
    expect(parsed.paths).toEqual(project.paths);
  });

  it('旧项目路径无 density 键照常打开（可选字段向后兼容，生成器按预设缺省）', () => {
    const project = projectFixture();
    const text = serializeProject(project);
    // 剥离 density 键模拟 Task 8 前保存的旧项目（fixture 道路路径本无 density，
    // 再显式断言剥离后的围墙式路径形态）。
    const legacy = JSON.parse(text);
    legacy.paths[0].params = { width: 2.5 };
    const parsed = parseProject(JSON.stringify(legacy));
    expect(parsed.paths[0]!.params.density).toBeUndefined();
    expect(parsed.paths[0]!.params.width).toBeCloseTo(2.5, 10);
  });

  it('serialize 输出两空格缩进的可读 JSON', () => {
    expect(serializeProject(projectFixture())).toContain('\n  "format"');
  });

  it('不是有效 JSON 时报「项目文件不是有效 JSON」', () => {
    expect(() => parseProject('{')).toThrow('项目文件不是有效 JSON');
  });

  it('version 不是 1 时报「不支持的项目格式版本」', () => {
    expect(() => parseProject(JSON.stringify({ ...projectFixture(), version: 99 })))
      .toThrow('不支持的项目格式版本');
  });

  it('字段不完整时报「项目字段不完整」', () => {
    expect(() => parseProject(JSON.stringify({ ...projectFixture(), regions: [{ id: 'broken' }] })))
      .toThrow('项目字段不完整');
  });

  it('schema 不包含资产库版本（未知顶层字段被拒绝）', () => {
    expect('assetLibraryVersion' in projectFixture()).toBe(false);
    expect(() => parseProject(JSON.stringify({ ...projectFixture(), assetLibraryVersion: 'v3' })))
      .toThrow('项目字段不完整');
  });

  it('重复对象 ID 被拒绝', () => {
    const duplicated = projectFixture();
    duplicated.assets.push({ ...duplicated.assets[0]!, name: '重复香樟' });
    expect(() => parseProject(serializeProject(duplicated))).toThrow('重复');
  });

  it('非有限数（1e999 → Infinity）被拒绝', () => {
    // 夹具建在默认工程上，场地宽跟着默认值走（原写死 120，默认场地换成 500×500 后就替换不到了）：从夹具取。
    const siteWidth = projectFixture().site.width;
    const text = serializeProject(projectFixture()).replace(`"width": ${siteWidth}`, '"width": 1e999');
    expect(text).not.toBe(serializeProject(projectFixture()));
    expect(() => parseProject(text)).toThrow('项目字段不完整');
  });

  it('无效多边形（少于 3 个顶点）被拒绝', () => {
    const broken = projectFixture();
    broken.regions[0]!.outline = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
    expect(() => parseProject(serializeProject(broken))).toThrow('项目字段不完整');
  });

  it('自交多边形被拒绝', () => {
    const broken = projectFixture();
    broken.regions[0]!.outline = [
      { x: 0, y: 0 }, { x: 8, y: 6 }, { x: 8, y: 0 }, { x: 0, y: 6 },
    ];
    expect(() => parseProject(serializeProject(broken))).toThrow('项目字段不完整');
  });

  it('未知资产 ID 被拒绝', () => {
    const broken = projectFixture();
    broken.assets[0]!.assetId = 'asset_unknown_thing';
    expect(() => parseProject(serializeProject(broken))).toThrow('项目字段不完整');
  });

  it('非 PNG/JPEG Data URL 被拒绝', () => {
    const broken = projectFixture();
    broken.referenceImage!.dataUrl = 'data:image/webp;base64,AAAA';
    expect(() => parseProject(serializeProject(broken))).toThrow('项目字段不完整');
  });

  it('空字符串与空对象报字段不完整，而不是 JSON 错误', () => {
    expect(() => parseProject('')).toThrow('项目文件不是有效 JSON');
    expect(() => parseProject('{}')).toThrow('项目字段不完整');
  });
});

describe('parkFileName', () => {
  it('清理路径分隔符、控制字符与首尾空白并保证 .park.json 后缀', () => {
    expect(parkFileName(' 验收园区 ')).toBe('验收园区.park.json');
    expect(parkFileName('我的/园区')).toBe('我的园区.park.json');
    expect(parkFileName('我的\\园区')).toBe('我的园区.park.json');
    expect(parkFileName('a\u0000b\u001fc\u007f')).toBe('abc.park.json');
  });

  it('已带 .park.json 后缀时不重复追加', () => {
    expect(parkFileName('园区.park.json')).toBe('园区.park.json');
    // 大写后缀剥除后统一为小写 .park.json，避免双后缀。
    expect(parkFileName('园区.PARK.JSON')).toBe('园区.park.json');
  });

  it('清理后为空时回退默认名', () => {
    expect(parkFileName('')).toBe('未命名园区.park.json');
    expect(parkFileName('   ')).toBe('未命名园区.park.json');
    expect(parkFileName('///')).toBe('未命名园区.park.json');
  });
});
