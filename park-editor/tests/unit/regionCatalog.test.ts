import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, expectTypeOf, it } from 'vitest';
import * as THREE from 'three';
import {
  buildRegionArtifacts,
  generatableRegionCategories,
  isRegionBuildable,
} from '../../src/generation/regionCatalog';
import { MATERIAL_ROLES, MATERIAL_ROLE_NAMES, type MaterialRole } from '../../src/domain/generation';
import { REGION_PRESET_CATALOG } from '../../src/state/editorStore';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import type { GeometryEntry } from '../../src/snapshot/manifest';
import { createDefaultProject, type ParkProject, type Region } from '../../src/domain/project';
import { GenerationController, type GenerationTransport } from '../../src/generation/generationController';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { SceneReconciler } from '../../src/runtime/sceneReconciler';
import type { GenerationState } from '../../src/state/editorStore';

function regionFixture(category: Region['category'], preset: string | null): Region {
  return {
    id: 'region-1',
    kind: 'region',
    name: '区域',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category,
    preset,
    params: { density: 1, height: 0.18 },
    seed: 12345,
    layerId: 'layer-regions',
  };
}

const readSource = (relative: string): string =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

describe('regionCatalog 类别生成注册表（渐进点亮）', () => {
  it('已注册类别（花坛/草地/水面/广场〔Task 5〕＋停车场〔Task 11〕——五类全量）进入可生成列表；目录数据保持全量五类', () => {
    expect(new Set(generatableRegionCategories())).toEqual(
      new Set(['flowerbed', 'grass', 'water', 'plaza', 'parking']),
    );
    // 类别目录数据不随注册裁剪。
    expect(REGION_PRESET_CATALOG.map((entry) => entry.id)).toEqual(
      ['grass', 'flowerbed', 'water', 'plaza', 'parking'],
    );
    expect(isRegionBuildable('grass')).toBe(true);
    expect(isRegionBuildable('flowerbed')).toBe(true);
    expect(isRegionBuildable('water')).toBe(true);
    expect(isRegionBuildable('plaza')).toBe(true);
    expect(isRegionBuildable('parking')).toBe(true);
  });

  it('类别或预设缺失不可生成：isRegionBuildable 为假，buildRegionArtifacts 显式报错（中性轮廓守卫）', () => {
    expect(isRegionBuildable(null)).toBe(false);
    // 类别或预设缺失同样不可生成（中性轮廓守卫）。
    expect(() => buildRegionArtifacts(regionFixture('grass', null))).toThrow();
    expect(() => buildRegionArtifacts({ ...regionFixture(null, null) })).toThrow();
  });

  it('注册表派发：Worker 侧 buildRegionArtifacts 按类别路由到对应 builder', () => {
    const grass = buildRegionArtifacts(regionFixture('grass', 'maintained-lawn'));
    expect(grass).toHaveLength(1);
    expect(grass[0]!.role).toBe('grass');
    expect(grass[0]!.preset).toBe('maintained-lawn');

    const water = buildRegionArtifacts(regionFixture('water', 'natural-shoreline'));
    expect(water.map((artifact) => artifact.role)).toEqual(['waterShore', 'water']);

    const flowerbed = buildRegionArtifacts(regionFixture('flowerbed', 'natural-mixed'));
    expect(flowerbed.some((artifact) => artifact.role === 'soil')).toBe(true);
    expect(flowerbed.some((artifact) => artifact.role === 'border')).toBe(true);
    expect(flowerbed.some((artifact) => artifact.role === 'plant')).toBe(true);
  });

  it('中性轮廓守卫：未注册类别的区域不提交 Worker（generationController 注册表派发）', async () => {
    const requests: unknown[] = [];
    const ledger = new TaskLedger();
    const transport: GenerationTransport = (request) => {
      requests.push(request);
      return Promise.resolve({
        type: 'error', taskId: request.taskId, owner: request.owner,
        sourceRevision: request.sourceRevision, message: '不应提交',
      });
    };
    const states = new Map<string, GenerationState | null>();
    const controller = new GenerationController({
      ledger,
      cache: new ArtifactCache(ledger),
      reconciler: new SceneReconciler(() => new THREE.Group()),
      transport,
      setState: (owner, state) => states.set(`${owner.kind}:${owner.id}`, state),
      clearState: (owner) => states.set(`${owner.kind}:${owner.id}`, null),
    });
    const project: ParkProject = createDefaultProject('project-1');
    project.regions = [
      regionFixture(null, null),
      regionFixture('water', null),
    ];
    controller.reconcileProject(project);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(requests).toHaveLength(0);
    for (const region of project.regions) {
      expect(states.get(`region:${region.id}`)).toBeNull();
    }

    // 已注册类别照常派发（请求类型＝注册表通用 region 操作）。
    project.regions = [regionFixture('grass', 'maintained-lawn')];
    controller.reconcileProject(project);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(requests).toHaveLength(1);
    expect((requests[0] as { operation: string }).operation).toBe('region');
    controller.dispose();
  });
});

describe('MATERIAL_ROLES 单源（2026-11-20 裁定）', () => {
  it('单源含 grass/water/waterShore（Task 4）、wall（Task 7）、hedge（Task 8）与 parkingMark（Task 11 扩展），全链路消费点类型与单源一致', () => {
    expect(Object.values(MATERIAL_ROLES)).toEqual([
      'soil', 'border', 'paving', 'curb', 'plant', 'grass', 'water', 'waterShore', 'wall', 'hedge', 'parkingMark',
    ]);
    // GeneratedArtifact.role ←→ MaterialRole（domain 单源）。
    expectTypeOf<import('../../src/domain/generation').GeneratedArtifact['role']>().toEqualTypeOf<MaterialRole>();
    // materialRegistry 描述符 ←→ MaterialRole。
    expectTypeOf<import('../../src/assets/materialRegistry').ArtifactMaterialDescriptor['role']>()
      .toEqualTypeOf<MaterialRole>();
    // manifest v2 几何/材质 role 自裸 string 类型化为 MaterialRole。
    expectTypeOf<GeometryEntry['role']>().toEqualTypeOf<MaterialRole>();
    expectTypeOf<import('../../src/snapshot/manifest').BatchMaterial['role']>().toEqualTypeOf<MaterialRole>();
  });

  it('非 plant 角色全部可由 materialRegistry 构造（新 role 链路可渲染）', () => {
    for (const role of MATERIAL_ROLE_NAMES.filter((entry) => entry !== 'plant')) {
      const bundle = createArtifactMaterials({
        id: `single-source:${role}`,
        role,
        preset: role === 'grass'
          ? 'maintained-lawn'
          : role === 'water' ? 'natural-shoreline' : role === 'waterShore' ? 'hard-shoreline' : undefined,
      });
      expect(bundle.materials.length, `role ${role} 应产出材质`).toBeGreaterThan(0);
      bundle.dispose();
    }
  });

  it('生成器与消费面无本地角色字面量声明（role 只能取自单源）', () => {
    // 生成器与 artifact 消费面（序列化/分块/缩略图）：不允许 role: '<literal>'
    // 或本地 role 联合类型声明——全部经 MATERIAL_ROLES 成员引用。
    const consumerSources = [
      '../../src/generation/flowerbed.ts',
      '../../src/generation/roadNetwork.ts',
      '../../src/generation/grassRegion.ts',
      '../../src/generation/waterRegion.ts',
      '../../src/generation/wallPath.ts',
      '../../src/generation/plazaRegion.ts',
      '../../src/generation/hedgePath.ts',
      '../../src/generation/parkingLayout.ts',
      '../../src/assets/geometryRegistry.ts',
      '../../src/assets/thumbnails.ts',
      '../../src/snapshot/snapshotBuilder.ts',
      '../../src/snapshot/viewerChunks.ts',
      '../../src/instancing/instancedPool.ts',
    ].map(readSource);
    for (const source of consumerSources) {
      expect(source, '消费面不得用字面量声明 role').not.toMatch(/role:\s*'/);
      expect(source, '消费面不得声明本地 role 联合类型').not.toMatch(/role[^=]*=\s*'soil'\s*\|/);
    }
    // materialRegistry 与查看器加载器：描述符不得再声明裸 role 联合/裸 string。
    const materialRegistrySource = readSource('../../src/assets/materialRegistry.ts');
    expect(materialRegistrySource).not.toMatch(/role:\s*'soil'\s*\|/);
    expect(materialRegistrySource).not.toMatch(/role:\s*string;/);
    const snapshotLoaderSource = readSource('../../viewer-template/src/snapshotLoader.ts');
    expect(snapshotLoaderSource).not.toMatch(/as\s+'soil'\s*\|/);
    expect(snapshotLoaderSource).not.toMatch(/role:\s*string;/);
  });
});
