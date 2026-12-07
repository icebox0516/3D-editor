import { expect, test } from '@playwright/test';

type ShaderProbeResult = {
  webgl2: boolean;
  combinations: Array<{
    assetId: string;
    preset: string;
    triangles: number;
    mainGlError: number;
    depthGlError: number;
    cacheKeys: string[];
  }>;
};

test('migrated herb materials compile in WebGL2 for both species and presets', async ({ page }) => {
  const consoleErrors: string[] = [];
  const consoleWarnings: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
    if (message.type() === 'warning') consoleWarnings.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  const result = await page.evaluate(async () => {
    const threePath = '/node_modules/.vite/deps/three.js';
    const geometryRegistryPath = '/src/assets/geometryRegistry.ts';
    const geometryDataPath = '/src/assets/geometryData.ts';
    const materialRegistryPath = '/src/assets/materialRegistry.ts';
    const THREE = await import(/* @vite-ignore */ threePath) as typeof import('three');
    const { buildAssetGeometry } = await import(/* @vite-ignore */ geometryRegistryPath) as typeof import('../../src/assets/geometryRegistry');
    const { geometryDataToBuffer } = await import(/* @vite-ignore */ geometryDataPath) as typeof import('../../src/assets/geometryData');
    const { createArtifactMaterials } = await import(/* @vite-ignore */ materialRegistryPath) as typeof import('../../src/assets/materialRegistry');

    const canvas = document.createElement('canvas');
    canvas.width = 192;
    canvas.height = 128;
    Object.assign(canvas.style, { position: 'fixed', left: '8px', bottom: '8px', zIndex: '2000' });
    document.body.append(canvas);
    const gl = canvas.getContext('webgl2');
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(1);
    renderer.setSize(192, 128, false);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const combinations: ShaderProbeResult['combinations'] = [];
    const species = [
      'asset_herb_miscanthus',
      'asset_herb_zephyranthes',
    ] as const;

    try {
      for (const assetId of species) {
        for (const preset of ['default', 'foliage'] as const) {
          const artifact = buildAssetGeometry({ assetId, preset, level: 'mid', seed: 12345 });
          const geometry = geometryDataToBuffer(artifact.geometry);
          geometry.computeBoundingBox();
          const bounds = geometry.boundingBox!;
          const center = bounds.getCenter(new THREE.Vector3());
          const size = bounds.getSize(new THREE.Vector3());
          const radius = Math.max(size.x, size.y, size.z) * 0.5;

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(45, 192 / 128, 0.01, Math.max(10, radius * 20));
          camera.position.copy(center).add(new THREE.Vector3(radius * 2.2, radius * 1.7, radius * 2.4));
          camera.lookAt(center);

          const materials = createArtifactMaterials({
            id: artifact.id, role: 'plant', assetId, preset, level: 'mid',
          });
          const mesh = new THREE.Mesh(geometry, materials.materials);
          mesh.castShadow = true;
          mesh.customDepthMaterial = materials.depthMaterial;
          scene.add(mesh);
          scene.add(new THREE.HemisphereLight('#d9ecff', '#526044', 1.1));
          const sun = new THREE.DirectionalLight('#fff3db', 2.6);
          sun.position.copy(center).add(new THREE.Vector3(radius * 3, radius * 5, radius * 2));
          sun.target.position.copy(center);
          sun.castShadow = true;
          sun.shadow.mapSize.set(64, 64);
          sun.shadow.camera.near = 0.01;
          sun.shadow.camera.far = Math.max(20, radius * 12);
          sun.shadow.camera.left = -radius * 2;
          sun.shadow.camera.right = radius * 2;
          sun.shadow.camera.top = radius * 2;
          sun.shadow.camera.bottom = -radius * 2;
          scene.add(sun);
          scene.add(sun.target);

          renderer.render(scene, camera);
          const mainGlError = gl?.getError() ?? 0;
          renderer.render(scene, camera);
          const depthGlError = gl?.getError() ?? 0;
          const triangles = geometry.index
            ? geometry.index.count / 3
            : geometry.getAttribute('position').count / 3;
          combinations.push({
            assetId,
            preset,
            triangles,
            mainGlError,
            depthGlError,
            cacheKeys: [
              ...materials.materials.map((material) => material.customProgramCacheKey?.() ?? ''),
              materials.depthMaterial?.customProgramCacheKey?.() ?? '',
            ],
          });

          materials.dispose();
          geometry.dispose();
        }
      }
    } finally {
      renderer.dispose();
      canvas.remove();
    }

    return { webgl2: gl !== null, combinations };
  });

  const typed = result as ShaderProbeResult;
  expect(typed.webgl2).toBe(true);
  expect(typed.combinations).toHaveLength(4);
  for (const combination of typed.combinations) {
    expect(combination.assetId).toContain('asset_herb_');
    expect(combination.triangles).toBeGreaterThan(0);
    expect(combination.mainGlError).toBe(0);
    expect(combination.depthGlError).toBe(0);
    expect(new Set(combination.cacheKeys).size).toBe(combination.cacheKeys.length);
  }
  expect(consoleErrors).toEqual([]);
  expect(consoleWarnings.every((warning) => warning.includes('GPU stall due to ReadPixels'))).toBe(true);
  expect(pageErrors).toEqual([]);
});
