import { describe, expect, it } from 'vitest';
import { createDefaultProject } from '../../src/domain/project';

describe('createDefaultProject', () => {
  it('creates an editable empty park with five product layers', () => {
    const project = createDefaultProject('park-test');
    expect(project).toMatchObject({
      format: 'park-project', version: 1, id: 'park-test', units: 'm',
      regions: [], paths: [], assets: [],
      environment: { preset: 'sunny-morning' },
      grid: { visible: true, size: 5 },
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
});
