import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { disposeMaterial, disposeObject3D } from './threeResources';

export interface ProjectBaseSettings {
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: 'maintained-lawn'; seed: number };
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

export function createProjectBase(settings: ProjectBaseSettings): ProjectBase {
  const group = new THREE.Group();
  group.name = 'project-base';

  const sky = new Sky();
  sky.scale.setScalar(450000);
  const skyUniforms = sky.material.uniforms;
  skyUniforms.turbidity.value = 6;
  skyUniforms.rayleigh.value = 1.6;
  skyUniforms.mieCoefficient.value = 0.004;
  skyUniforms.mieDirectionalG.value = 0.7;
  group.add(sky);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), createLawnMaterial(settings.ground.seed));
  ground.name = 'project-ground';
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.userData.layerId = 'layer-ground';
  group.add(ground);

  const hemisphere = new THREE.HemisphereLight('#d9ecff', '#526044', 1.25);
  group.add(hemisphere);
  const sun = new THREE.DirectionalLight('#fff3db', 3.0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 260;
  group.add(sun);
  group.add(sun.target);

  let groundSeed = settings.ground.seed;
  const update = (next: ProjectBaseSettings) => {
    ground.scale.set(next.site.width, next.site.depth, 1);
    if (groundSeed !== next.ground.seed) {
      const previous = ground.material;
      ground.material = createLawnMaterial(next.ground.seed);
      disposeMaterial(previous);
      groundSeed = next.ground.seed;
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
