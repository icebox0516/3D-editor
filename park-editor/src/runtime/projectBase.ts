import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { disposeMaterial, disposeObject3D } from './threeResources';

/**
 * 设计平面点（结构等价 domain/project.Vec2）：本模块被原样打入查看器 ZIP
 * 闭包（禁携带设计源 domain/project），故就地声明最小结构而不是 import。
 */
interface DesignPoint {
  x: number;
  y: number;
}

export interface ProjectBaseSettings {
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: 'maintained-lawn'; seed: number };
  /**
   * 水面区域地面洞轮廓（Task 4）：水面盆体下沉地面之下，整幅地面面片会遮挡
   * 盆体——这些轮廓处地面开洞，盆壁/坡带在洞缘与地面相接。调用方（Viewport）
   * 先经 `unionWaterOutlines` 做并集（重叠水面区域合并为单洞）；本模块被原样
   * 打入查看器 ZIP 闭包，故不引入 Clipper 依赖。缺省/空数组＝整面地面。
   */
  waterOutlines?: ReadonlyArray<ReadonlyArray<DesignPoint>>;
}
export interface ProjectBase {
  group: THREE.Group;
  update(settings: ProjectBaseSettings): void;
  dispose(): void;
}

function createLawnMaterial(seed: number): THREE.MeshStandardMaterial {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  let state = seed >>> 0;
  for (let i = 0; i < size * size; i++) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const n = (state / 4294967296 - 0.5) * 24;
    data[i * 4] = 76 + n;
    data[i * 4 + 1] = 105 + n;
    data[i * 4 + 2] = 62 + n * 0.5;
    data[i * 4 + 3] = 255;
  }
  const colorTexture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  const dataTexture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  for (const texture of [colorTexture, dataTexture]) {
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(12, 9);
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
  }
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  dataTexture.colorSpace = THREE.NoColorSpace;
  return new THREE.MeshStandardMaterial({
    map: colorTexture,
    roughnessMap: dataTexture,
    bumpMap: dataTexture,
    bumpScale: 0.025,
    roughness: 0.96,
  });
}

/** 场地矩形带洞地面（设计坐标绝对值；mesh 的 rotateX(-π/2) 负责映到世界）。 */
function buildGroundWithHoles(width: number, depth: number, holes: DesignPoint[][]): THREE.BufferGeometry {
  const shape = new THREE.Shape([
    new THREE.Vector2(-width / 2, -depth / 2),
    new THREE.Vector2(width / 2, -depth / 2),
    new THREE.Vector2(width / 2, depth / 2),
    new THREE.Vector2(-width / 2, depth / 2),
  ]);
  for (const hole of holes) {
    shape.holes.push(new THREE.Path(hole.map((point) => new THREE.Vector2(point.x, point.y))));
  }
  return new THREE.ShapeGeometry(shape);
}

/**
 * 草坪纹理周期对齐：PlaneGeometry 的 UV 是 0..1（repeat 12/9 → 周期＝场地/12）；
 * 带洞 ShapeGeometry 的 UV 是绝对米（repeat 换算 12/width、9/depth 得同一周期），
 * 两种地面形态的视觉密度一致。
 */
function applyLawnTiling(
  material: THREE.MeshStandardMaterial,
  width: number,
  depth: number,
  absoluteUv: boolean,
): void {
  const repeatX = absoluteUv ? 12 / width : 12;
  const repeatY = absoluteUv ? 9 / depth : 9;
  material.map?.repeat.set(repeatX, repeatY);
  material.roughnessMap?.repeat.set(repeatX, repeatY);
  material.bumpMap?.repeat.set(repeatX, repeatY);
}

export function createProjectBase(settings: ProjectBaseSettings): ProjectBase {  const group = new THREE.Group();
  group.name = 'project-base';

  const sky = new Sky();
  sky.scale.setScalar(450000);
  const skyUniforms = sky.material.uniforms;
  skyUniforms.turbidity.value = 6;
  skyUniforms.rayleigh.value = 1.6;
  skyUniforms.mieCoefficient.value = 0.004;
  skyUniforms.mieDirectionalG.value = 0.7;
  group.add(sky);

  // 地面几何两形态（PlaneGeometry ↔ 带洞 ShapeGeometry）运行时互切，按基类型声明。
  const ground = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>(
    new THREE.PlaneGeometry(1, 1),
    createLawnMaterial(settings.ground.seed),
  );
  ground.name = 'project-ground';
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.userData.layerId = 'layer-ground';
  group.add(ground);

  // 接触阴影定档（Task 13 项 5，N025「优先保证近景接触感」）：阶段 1 观察记录
  // （stage1/task-7.md）树基接触阴影「存在但偏弱」，成因＝整场 PCF 2048 texel
  // ≈8cm 的软影＋半球补光对阴影区的填充；性能基线（perf-smoke 100k 档仅 +6.7fps
  // 余量且负载集中于整场阴影 pass）不允许升分辨率/扩 pass。定档取补光项：半球
  // 强度 1.25→1.00（阴影区近似只受半球照明的暗化幅度大于受光面，接触带与投影
  // 读向增强；阳光主照与阴影 pass 成本不变）。阴影偏差（bias/normalBias）经
  // 基线帧观察无自阴影条纹/脱离伪影，保持 0 不为改而改。
  const hemisphere = new THREE.HemisphereLight('#d9ecff', '#526044', 1.0);
  group.add(hemisphere);
  const sun = new THREE.DirectionalLight('#fff3db', 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 260;
  group.add(sun);
  group.add(sun.target);

  let groundSeed = settings.ground.seed;
  // 地面形态键（Task 4 开洞）：场地尺寸＋水面轮廓任一变化才重建几何。
  let groundShapeKey = '';

  /**
   * 地面几何两形态：
   * - 无水面轮廓：PlaneGeometry(1,1)＋mesh scale＝场地尺寸（既有路径零变化）；
   * - 有水面轮廓：场地矩形带洞 ShapeGeometry（设计坐标绝对值，mesh scale＝1；
   *   重叠轮廓先经 Clipper 并集，洞缘即盆壁/坡带外缘，与盆体在 y=0 相接）。
   * 两种形态的草坪纹理周期保持一致（UV 0..1 vs 绝对米制按尺寸换算 repeat）。
   */
  const applyGroundShape = (next: ProjectBaseSettings) => {
    const outlines = next.waterOutlines ?? [];
    const nextKey = `${next.site.width}x${next.site.depth}|${JSON.stringify(outlines)}`;
    if (nextKey === groundShapeKey) return;
    groundShapeKey = nextKey;
    const previousGeometry = ground.geometry;
    if (outlines.length === 0) {
      ground.geometry = new THREE.PlaneGeometry(1, 1);
      ground.scale.set(next.site.width, next.site.depth, 1);
      applyLawnTiling(ground.material as THREE.MeshStandardMaterial, next.site.width, next.site.depth, false);
    } else {
      // 调用方已并集（见 ProjectBaseSettings.waterOutlines 注释）——洞轮廓直接使用。
      ground.geometry = buildGroundWithHoles(next.site.width, next.site.depth, outlines as DesignPoint[][]);
      ground.scale.set(1, 1, 1);
      applyLawnTiling(ground.material as THREE.MeshStandardMaterial, next.site.width, next.site.depth, true);
    }
    previousGeometry.dispose();
  };

  const update = (next: ProjectBaseSettings) => {
    applyGroundShape(next);
    if (groundSeed !== next.ground.seed) {
      const previous = ground.material;
      ground.material = createLawnMaterial(next.ground.seed);
      disposeMaterial(previous);
      groundSeed = next.ground.seed;
      // 新材质 repeat 回出厂值：按当前地面形态重贴周期。
      applyLawnTiling(
        ground.material as THREE.MeshStandardMaterial,
        next.site.width,
        next.site.depth,
        (next.waterOutlines ?? []).length > 0,
      );
    }

    const shadowHalf = Math.max(next.site.width, next.site.depth) * 0.62 + 12;
    sun.shadow.camera.left = -shadowHalf;
    sun.shadow.camera.right = shadowHalf;
    sun.shadow.camera.top = shadowHalf;
    sun.shadow.camera.bottom = -shadowHalf;
    sun.shadow.camera.updateProjectionMatrix();

    const sunPosition = new THREE.Vector3().setFromSphericalCoords(
      1,
      THREE.MathUtils.degToRad(90 - next.environment.sunElevation),
      THREE.MathUtils.degToRad(next.environment.sunAzimuth),
    );
    skyUniforms.sunPosition.value.copy(sunPosition);
    sun.position.copy(sunPosition).multiplyScalar(90);
    sun.target.position.set(0, 0, 0);
  };
  update(settings);

  return {
    group,
    update,
    dispose: () => {
      sun.shadow.dispose();
      disposeObject3D(group);
      group.clear();
    },
  };
}
