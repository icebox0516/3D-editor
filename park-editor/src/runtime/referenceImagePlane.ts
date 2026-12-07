import * as THREE from 'three';
import { REFERENCE_DEFAULT_OPACITY, type ReferenceImage } from '../domain/project';
import { markViewportOverlay } from './viewportOverlay';

/** 底图文件大小上限（计划 Task 8：10MB）。 */
export const REFERENCE_MAX_BYTES = 10 * 1024 * 1024;
/** 初始平面宽 20m，高按 width / aspectRatio。 */
export const REFERENCE_PLANE_WIDTH = 20;
/** 水平放置高度：高于地面、低于区域中性轮廓，避免 z-fighting。 */
export const REFERENCE_PLANE_Y = 0.01;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('读取底图文件失败'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('底图解码失败'));
    image.src = src;
  });
}

/**
 * 导入边界（计划 Task 8 Step 2）：只接受 PNG/JPEG、上限 10MB；
 * FileReader.readAsDataURL + Image 解码失败抛错且不修改项目。
 * 返回阶段 0 定义的完整 ReferenceImage 初值（20m 宽、0.55 透明度、未锁定）。
 */
export async function importReferenceImage(file: File): Promise<ReferenceImage> {
  if (!['image/png', 'image/jpeg'].includes(file.type)) {
    throw new Error('仅支持 PNG 或 JPEG 底图');
  }
  if (file.size > REFERENCE_MAX_BYTES) throw new Error('底图不能超过 10MB');
  const dataUrl = await readFileAsDataUrl(file);
  const image = await loadImage(dataUrl);
  if (!Number.isFinite(image.naturalWidth) || image.naturalWidth <= 0
    || !Number.isFinite(image.naturalHeight) || image.naturalHeight <= 0) {
    throw new Error('底图解码失败');
  }
  return {
    dataUrl, name: file.name, aspectRatio: image.naturalWidth / image.naturalHeight,
    position: [0, 0], rotation: 0, scale: 1,
    opacity: REFERENCE_DEFAULT_OPACITY, visible: true, locked: false,
  };
}

export interface ReferenceImagePlane {
  /** 挂到 layer-reference 图层组的编辑器专用平面（不进 ArtifactCache/快照）。 */
  group: THREE.Group;
  /** 按设计源投影更新平面；最终可见性取 reference.visible && 参考图层.visible。 */
  update(reference: ReferenceImage | null, layerVisible: boolean): void;
  /** 诊断读取：世界空间尺寸/位置/旋转/透明度（DEV e2e 用）。 */
  getPlaneState(): {
    visible: boolean; width: number; depth: number;
    positionX: number; positionZ: number; rotationY: number; opacity: number;
  } | null;
  dispose(): void;
}

/**
 * 编辑器专用底图平面（计划 Task 8 Step 3）：PlaneGeometry(20, 20/aspectRatio)
 * 水平放置于 y=0.01，MeshBasicMaterial transparent/depthWrite=false/toneMapped=false，
 * 纹理 colorSpace 为 sRGB；mesh 标记 userData.referenceImage=true 供绘制射线排除。
 * 整组是界面叠加物（three 的 1 号图层，世界画面之后按显示色直接画，见 viewportOverlay.ts）：
 * 它本来就不做色调映射，颜色原样。
 */
export function createReferenceImagePlane(): ReferenceImagePlane {
  const group = new THREE.Group();
  group.name = 'reference-image-plane';
  const pivot = new THREE.Group();
  pivot.name = 'reference-image-pivot';
  const material = new THREE.MeshBasicMaterial({
    transparent: true, depthWrite: false, toneMapped: false, opacity: REFERENCE_DEFAULT_OPACITY,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.userData.referenceImage = true;
  pivot.add(mesh);
  group.add(pivot);
  group.visible = false;
  markViewportOverlay(group);

  const loader = new THREE.TextureLoader();
  let currentDataUrl: string | null = null;
  let currentScale = 1;
  let currentAspect = 1;
  let active = false;

  const update = (reference: ReferenceImage | null, layerVisible: boolean): void => {
    if (!reference) {
      active = false;
      group.visible = false;
      return;
    }
    active = true;
    if (currentDataUrl !== reference.dataUrl) {
      const previous = material.map;
      const texture = loader.load(reference.dataUrl);
      texture.colorSpace = THREE.SRGBColorSpace;
      material.map = texture;
      material.needsUpdate = true;
      previous?.dispose();
      currentDataUrl = reference.dataUrl;
    }
    // 位置 [x, z] 与资产 UI 的世界坐标一致；旋转绕世界 Y 轴。
    pivot.position.set(reference.position[0], 0, reference.position[1]);
    pivot.rotation.y = reference.rotation;
    currentScale = reference.scale;
    currentAspect = reference.aspectRatio;
    // PlaneGeometry(1,1)：宽 20m×scale，高 20/aspectRatio×scale。
    const height = REFERENCE_PLANE_WIDTH / reference.aspectRatio;
    mesh.scale.set(REFERENCE_PLANE_WIDTH * reference.scale, height * reference.scale, 1);
    material.opacity = reference.opacity;
    group.visible = reference.visible && layerVisible;
    mesh.position.y = REFERENCE_PLANE_Y;
  };

  return {
    group,
    update,
    getPlaneState: () => {
      if (!active) return null;
      const height = REFERENCE_PLANE_WIDTH / currentAspect;
      return {
        visible: group.visible,
        width: REFERENCE_PLANE_WIDTH * currentScale,
        depth: height * currentScale,
        positionX: pivot.position.x,
        positionZ: pivot.position.z,
        rotationY: pivot.rotation.y,
        opacity: material.opacity,
      };
    },
    dispose: () => {
      material.map?.dispose();
      material.dispose();
      mesh.geometry.dispose();
      group.clear();
      group.visible = false;
      currentDataUrl = null;
      active = false;
    },
  };
}
