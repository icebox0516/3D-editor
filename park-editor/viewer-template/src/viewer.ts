import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { materialClock } from './assets/materialClock';
import { chooseAtmosphereProfile } from './runtime/atmosphereProfile';
import { createProjectAtmosphere, detectSoftwareRenderer, type ProjectAtmosphere } from './runtime/projectAtmosphere';
import { createProjectBase, type ProjectBase } from './runtime/projectBase';
import { disposeObject3D } from './runtime/threeResources';
import { loadSnapshot, type LoadedSnapshot, type RawManifest } from './snapshotLoader';

/**
 * 独立 Vanilla TS 查看器（计划 Task 12）：不使用 React、Worker 或编辑器 store。
 * - 相机 OrbitControls；图层 checkbox；复位视图按钮；错误显示；
 * - 快照缺失或版本不支持时显示错误，不渲染残缺场景；
 * - `?freezeTime=<秒>` 冻结风动 uTime（与编辑器取证同参数）；
 * - 世界画面经项目大气实例出帧（天空、云、空气透视、远场收敛与色调映射都在它的合成器里做，
 *   rAF 循环始终连续）：大气就绪且首帧已出才置 data-viewer-ready；查找表不可用时显示错误、不置 ready。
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
  // 画布自身关抗锯齿：世界画面渲进大气实例的合成器，抗锯齿在那里做。色调映射与曝光也不设在
  // 渲染器上——渲进合成器缓冲后由末尾的色调映射效果统一做。
  const renderer = new THREE.WebGLRenderer({ antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root.prepend(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0);

  let atmosphere: ProjectAtmosphere | null = null;
  const resize = () => {
    const bounds = root.getBoundingClientRect();
    const width = Math.max(1, bounds.width);
    const height = Math.max(1, bounds.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    atmosphere?.setSize(width, height);
  };
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  // 尺寸要在建大气实例之前设好：它按 drawing buffer 的大小建合成器缓冲。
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
  let lastFrameAt: number | null = null;

  /** 活动场景出一帧：分块 LOD 先于渲染，再经大气实例出帧（它未就绪时不出帧）。 */
  const renderFrame = (instance: ProjectAtmosphere, now: number) => {
    // Task 3 v2：分块 LOD 每帧驱动（按快照 lodStrategy 距离切档〔带滞后〕与块级裁剪）。
    snapshot?.chunkRuntime.update(camera);
    // 帧间隔取相邻两次出帧请求之间的真实时间（大气实例内部封顶；确定性形态不用它）。
    const deltaSeconds = lastFrameAt == null ? 0 : (now - lastFrameAt) / 1000;
    lastFrameAt = now;
    instance.render(deltaSeconds);
  };

  const render = () => {
    if (disposed) return;
    const now = performance.now();
    controls.update();
    materialClock.update((now - startedAt) / 1000);
    if (atmosphere === null) {
      // 快照加载前照旧画空场景。
      renderer.render(emptyScene, camera);
    } else {
      // 活动场景只经大气实例出帧：直接 renderer.render 会绕过合成器，天空、云与色调映射都不在。
      renderFrame(atmosphere, now);
    }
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
    projectBase = createProjectBase({
      site: manifest.site,
      environment: manifest.environment,
      ground: manifest.ground,
    });
    scene.add(projectBase.group);
    for (const group of loaded.layerGroups) scene.add(group);
    activeScene = scene;

    // 大气实例（天空板、云、空气透视、远场收敛、色调映射）：天空由它画，场景不设背景色。形态按环境
    // 选——带 freezeTime 或软件渲染用确定性形态（云场冻结，同一机位逐帧相同），否则生产形态。
    const instance = createProjectAtmosphere({
      renderer,
      scene,
      camera,
      base: projectBase,
      profile: chooseAtmosphereProfile({
        renderMode: 'continuous',
        frozen: frozen !== null,
        software: detectSoftwareRenderer(renderer).software,
      }),
      renderMode: 'continuous',
    });
    atmosphere = instance;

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
    // 大气就绪：不等下一个 rAF，立刻出首帧，出过才置 ready。查找表不可用时显示错误、不置 ready；
    // 实例在加载期间被销毁时以 loading 结束，这里什么也不做。
    void instance.ready.then((state) => {
      if (disposed || state === 'loading') return;
      if (state === 'error') {
        showError(root, `查看器加载失败：${instance.getSnapshot().failure ?? '原因未知'}`);
        return;
      }
      renderFrame(instance, performance.now());
      root.dataset.viewerReady = 'true';
    });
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
      // 大气实例先释放：它自己摘掉天空板并释放合成器缓冲，场景里剩下的交给下面几行。
      atmosphere?.dispose();
      snapshot?.dispose();
      projectBase?.dispose();
      if (activeScene) disposeObject3D(activeScene);
      renderer.dispose();
      renderer.domElement.remove();
      // 主动丢上下文，这份 WebGL 资源不必等 GC 就归还。
      renderer.forceContextLoss();
    },
  };
}
