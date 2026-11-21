import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { materialClock } from './assets/materialClock';
import { createProjectBase, type ProjectBase } from './runtime/projectBase';
import { disposeObject3D } from './runtime/threeResources';
import { loadSnapshot, type LoadedSnapshot, type RawManifest } from './snapshotLoader';

/**
 * 独立 Vanilla TS 查看器（计划 Task 12）：不使用 React、Worker 或编辑器 store。
 * - 相机 OrbitControls；图层 checkbox；复位视图按钮；错误显示；
 * - 快照缺失或版本不支持时显示错误，不渲染残缺场景；
 * - `?freezeTime=<秒>` 冻结风动 uTime（与编辑器取证同参数）。
 */

export interface ViewerHandle {
  dispose(): void;
}

const QUERY_FREEZE_TIME = 'freezeTime';

function showError(root: HTMLElement, message: string): void {
  const error = root.querySelector<HTMLElement>('#viewer-error');
  if (error) {
    error.textContent = message;
    error.hidden = false;
  }
  root.dataset.viewerReady = 'false';
}

/** 从当前 URL 读取 freezeTime 查询参数；不存在返回 null（跟随真实时钟）。 */
function frozenSecondsFromUrl(): number | null {
  const raw = new URLSearchParams(window.location.search).get(QUERY_FREEZE_TIME);
  if (raw === null) return null;
  const seconds = Number(raw);
  return Number.isFinite(seconds) ? seconds : null;
}

export function mountViewer(root: HTMLElement): ViewerHandle {
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2_000_000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root.prepend(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0);

  const resize = () => {
    const bounds = root.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  resize();

  let frame = 0;
  let disposed = false;
  const startedAt = performance.now();
  const frozen = frozenSecondsFromUrl();
  const emptyScene = new THREE.Scene();
  emptyScene.background = new THREE.Color('#171d19');
  let activeScene: THREE.Scene | null = null;
  let snapshot: LoadedSnapshot | null = null;
  let projectBase: ProjectBase | null = null;

  const render = () => {
    if (disposed) return;
    controls.update();
    materialClock.update((performance.now() - startedAt) / 1000);
    // Task 3 v2：分块 LOD 每帧驱动（按快照 lodStrategy 距离切档〔带滞后〕与块级裁剪）。
    snapshot?.chunkRuntime.update(camera);
    renderer.render(activeScene ?? emptyScene, camera);
    frame = requestAnimationFrame(render);
  };
  render();

  const applyCamera = (manifest: RawManifest) => {
    camera.position.fromArray(manifest.camera.position);
    controls.target.fromArray(manifest.camera.target);
    controls.update();
  };

  const mountSnapshot = (loaded: LoadedSnapshot) => {
    const { manifest } = loaded;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#171d19');
    projectBase = createProjectBase({
      site: manifest.site,
      environment: manifest.environment,
      ground: manifest.ground,
    });
    scene.add(projectBase.group);
    for (const group of loaded.layerGroups) scene.add(group);
    activeScene = scene;

    const title = root.querySelector<HTMLElement>('#viewer-title');
    if (title) title.textContent = `${manifest.name} · 园区查看器`;

    const layersHost = root.querySelector<HTMLElement>('#viewer-layers');
    if (layersHost) {
      layersHost.textContent = '';
      for (const layer of manifest.layers) {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = layer.visible;
        checkbox.dataset.layerId = layer.id;
        checkbox.addEventListener('change', () => {
          const group = loaded.layerGroups.find((entry) => entry.userData.layerId === layer.id);
          if (group) group.visible = checkbox.checked;
        });
        label.append(checkbox, document.createTextNode(layer.name));
        layersHost.appendChild(label);
      }
    }

    const resetButton = root.querySelector<HTMLElement>('#viewer-reset');
    if (resetButton) {
      resetButton.addEventListener('click', () => applyCamera(manifest));
    }

    applyCamera(manifest);
    snapshot = loaded;
    root.dataset.viewerReady = 'true';
  };

  const bootstrap = async () => {
    try {
      const loaded = await loadSnapshot(`${import.meta.env.BASE_URL}snapshot/`);
      if (disposed) {
        loaded.dispose();
        return;
      }
      mountSnapshot(loaded);
    } catch (cause) {
      showError(root, `查看器加载失败：${cause instanceof Error ? cause.message : String(cause)}`);
    }
  };
  void bootstrap();

  if (frozen !== null) materialClock.freeze(frozen);

  return {
    dispose: () => {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      snapshot?.dispose();
      projectBase?.dispose();
      if (activeScene) disposeObject3D(activeScene);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
