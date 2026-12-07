import * as THREE from 'three';
import { SkyLightProbe, SunDirectionalLight } from '@takram/three-atmosphere';
import { Ellipsoid, Geodetic } from '@takram/three-geospatial';
import { SKY_PROBE_INTENSITY, SUN_INTENSITY, WORLD_ORIGIN_GEODETIC } from './atmosphereProfile';
import { createGroundMaterial } from './groundMaterial';
import { createSitePaving } from './groundPaving';
import {
  acquireGroundNoiseTexture, acquireLawnTextures, LAWN_TILE_METERS, type LawnTextureSet,
} from './groundTextures';
import { createProjectTerrain } from './projectTerrain';
import { createProjectCity } from './projectCity';
// 地面预设取值单源（零依赖叶子，与 domain/materialRole 同例）：本模块取类型与「是不是铺装」的校验函数——
// 它不是设计源 domain/project，不破坏下面「禁携带设计源」的边界。
import { isSitePavingPreset, type GroundPreset, type SitePavingPreset } from '../domain/groundPreset';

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
  /**
   * 场地地面预设（取值单源见 domain/groundPreset.ts）：草坪，或四种场地铺装之一（画法见 groundPaving.ts）。
   * 类型外的字符串按草坪画。seed 只管草坪贴图集与宏观噪声图。
   */
  ground: { preset: GroundPreset; seed: number };
  /**
   * 水面区域地面洞轮廓（Task 4）：水面盆体下沉地面之下，整幅地面面片会遮挡
   * 盆体——这些轮廓处地面开洞，盆壁/坡带在洞缘与地面相接。调用方（Viewport）
   * 先经 `unionWaterOutlines` 做并集（重叠水面区域合并为单洞）；本模块被原样
   * 打入查看器 ZIP 闭包，故不引入 Clipper 依赖。缺省/空数组＝整面地面。
   */
  waterOutlines?: ReadonlyArray<ReadonlyArray<DesignPoint>>;
  /**
   * 场地地面图层可见性（编辑器「地面」图层开关；缺省 true）：false 时隐藏场地
   * 地面并露出场地矩形的下垫面——否则地面隐藏后会透出下方的天空。查看器不切换
   * 地面图层，无需传入。
   */
  groundVisible?: boolean;
}
export interface ProjectBase {
  group: THREE.Group;
  update(settings: ProjectBaseSettings): void;
  /**
   * 场地地面图层可见性（语义同 `ProjectBaseSettings.groundVisible`）：隐藏场地草坪并露出
   * 场地矩形下的下垫面。图层开关须经由此处——直接改地面网格的 visible 会让洞里透出天空。
   */
  setGroundVisible(visible: boolean): void;
  /**
   * 世界 → ECEF：局部平地坐标系（+X＝北、+Y＝上、+Z＝东，单位米）的「北—上—东」标架，原点取
   * atmosphereProfile.ts 的 WORLD_ORIGIN_GEODETIC。矩阵终身不变；大气模块把它抄到天空、云与
   * 空气透视。
   */
  readonly worldToECEF: THREE.Matrix4;
  /** 指向太阳的单位方向（ECEF）：update 按太阳方位角 / 仰角改写，对象引用终身不变。 */
  readonly sunDirectionECEF: THREE.Vector3;
  /** 太阳灯（库的 SunDirectionalLight）：场景里唯一带阴影贴图的平行光，位置由 update 按太阳方向定。 */
  readonly sun: SunDirectionalLight;
  /** 天空光探针（库的 SkyLightProbe）：场景的环境光，辐照表经 setAtmosphereTextures 交来。 */
  readonly skyProbe: SkyLightProbe;
  /**
   * 交来大气的两张查找表（借用引用，释放归大气模块的页面级缓存）：太阳灯按透射表取日光色，
   * 探针按辐照表取天空光；交来即按当前的太阳方向重算两盏灯。
   */
  setAtmosphereTextures(textures: { transmittanceTexture: THREE.Texture; irradianceTexture: THREE.Texture }): void;
  dispose(): void;
}

/** 草坪切线法线强度（贴图内法线已按 0.15 倍坡度入图，此处定最终观感）。 */
const LAWN_NORMAL_SCALE = 0.55;

/** 某个预设要画的场地铺装：四种铺装原样返回；草坪与类型外的字符串（运行时可能混入）都按草坪画，返回 null。 */
const pavingOf = (preset: GroundPreset): SitePavingPreset | null => (isSitePavingPreset(preset) ? preset : null);

/** 太阳阴影相机按场地算出的一档参数（见 shadowFrustumFor）。 */
export interface ShadowFrustum {
  /** 正交阴影相机的半宽：left / right / top / bottom 取 ±half。 */
  half: number;
  /** 太阳灯到目标（原点）的距离：灯必须落在包围球外，否则正交相机的 near 得取负值。 */
  distance: number;
  near: number;
  far: number;
}

/**
 * 太阳阴影相机的定档（纯函数，本文件随查看器 ZIP 原样打包，查看器同用此档）：按场地尺寸算
 * 正交阴影相机的半宽、灯距与远平面，场地放大后视锥跟着放大，四角不再漏出阴影视锥。
 *
 * 为什么按包围球取：场地长方体（高按 40 m 计）离目标最远的点是角点，距离恰为外接球半径
 * R；灯的视线轴又过目标点，盒内任何点到轴线的距离不超过它到目标的距离，所以 half ≥ R、
 * far ≥ distance + R、灯距 ≥ R 就把整个盒子（角上的资产）都罩进视锥。R 那一支只留 +2：
 * 角点贴包围球时 2 m 是给浮点误差与灯定位舍入的余量，不相切；旧式那一支（max(w,d)×0.62+12）
 * 的 +12 是 120×90 时代留下的定档值，保持原样不动——120×90 时 R+2 ≈ 79.6 < 86.4，四个
 * 返回值与旧常量逐位相同，旧尺寸的画面一分不变。贴图仍是 2048：性能基线余量很小、负载
 * 集中在整场阴影 pass，不随视锥放大升分辨率。
 */
export function shadowFrustumFor(site: { width: number; depth: number }): ShadowFrustum {
  const radius = 0.5 * Math.sqrt(site.width ** 2 + site.depth ** 2 + 40 ** 2);
  const half = Math.max(Math.max(site.width, site.depth) * 0.62 + 12, radius + 2);
  const distance = Math.max(90, radius + 12);
  const near = 1;
  const far = Math.max(260, distance + radius + 12);
  return { half, distance, near, far };
}

/**
 * 地面几何按世界米制写 UV：贴图 repeat 恒为 1——纹理集按 seed 跨实例共享，
 * 不改其变换。PlaneGeometry 的 UV 是 0..1（乘场地尺寸），带洞 ShapeGeometry
 * 的 UV 是绝对米（乘 1/周期），两种地面形态的纹理密度一致。
 */
function withLawnUv(geometry: THREE.BufferGeometry, scaleU: number, scaleV: number): THREE.BufferGeometry {
  const uv = geometry.getAttribute('uv') as THREE.BufferAttribute;
  for (let index = 0; index < uv.count; index += 1) {
    uv.setXY(index, uv.getX(index) * scaleU, uv.getY(index) * scaleV);
  }
  return geometry;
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

export function createProjectBase(settings: ProjectBaseSettings): ProjectBase {
  const group = new THREE.Group();
  group.name = 'project-base';

  // 世界 → ECEF：原点是 WGS84 椭球面上的一点（经纬度按度给出，库的 Geodetic 用弧度）。
  const worldToECEF = Ellipsoid.WGS84.getNorthUpEastFrame(
    new Geodetic(
      THREE.MathUtils.degToRad(WORLD_ORIGIN_GEODETIC.longitude),
      THREE.MathUtils.degToRad(WORLD_ORIGIN_GEODETIC.latitude),
      WORLD_ORIGIN_GEODETIC.height,
    ).toECEF(new THREE.Vector3()),
  );
  const sunDirectionECEF = new THREE.Vector3();

  // 草坪纹理集与宏观噪声图：按 seed 引用计数共享（释放见 dispose）；地面 seed 变化时一起换。
  let lawn: LawnTextureSet = acquireLawnTextures(settings.ground.seed);
  let noise = acquireGroundNoiseTexture(settings.ground.seed);
  // 城市街区先建：楼宇投影的索引与 uniform 归它，场地草坪与外围地面的材质都要借（group 仍加在地形之后）。
  const city = createProjectCity({ site: settings.site });
  // 场地草坪是养护草坪：带修剪条纹（外围的草甸没有——场地的范围不靠网格也读得出来）；太阳很低时贴环路
  // 那一圈楼的影子会落到场地边上，草坪同外围地面一样按楼宇投影压直射阳光。
  const createLawnMaterial = (textures: LawnTextureSet): THREE.MeshStandardMaterial =>
    createGroundMaterial({
      textures, noise: noise.texture, normalScale: LAWN_NORMAL_SCALE, macroTint: true, stripes: true,
      shade: city.shade,
    }).material;
  // 场地地面的材质按预设取。铺装走地面材质的 pave 钩子：整幅是铺装——不吃草坪贴图、条纹与宏观色斑，同草坪
  // 一样按楼宇投影压直射阳光；四种铺装共用一个程序，换铺装只改一个 uniform（见 groundPaving.ts）。
  const createGroundMaterialFor = (preset: GroundPreset, textures: LawnTextureSet): THREE.MeshStandardMaterial => {
    const paving = pavingOf(preset);
    return paving === null
      ? createLawnMaterial(textures)
      : createGroundMaterial({
        textures, noise: noise.texture, normalScale: LAWN_NORMAL_SCALE, macroTint: false,
        pave: createSitePaving(paving), shade: city.shade,
      }).material;
  };
  // 地面几何两形态（PlaneGeometry ↔ 带洞 ShapeGeometry）运行时互切，按基类型声明。
  const ground = new THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>(
    new THREE.PlaneGeometry(1, 1),
    createGroundMaterialFor(settings.ground.preset, lawn),
  );
  ground.name = 'project-ground';
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.userData.layerId = 'layer-ground';
  group.add(ground);

  // 场地外围：人行道与环路贴边、格网街道、楼宇铺到约 2 km，再外是郊野与远山。环路、格网街道与
  // 郊野是地形表面上的着色；人行道板、楼宇与楼脚暗边环是 city 自有的网格。地形的草坪纹理集与
  // 宏观噪声图同场地地面是同一份引用；地形自有固定的高度与地貌 seed，不随草坪 seed 变——地形
  // 属于环境。楼宇不进阴影 pass，投影由 city 按太阳方向建索引、地形表面在片元里解析求交。
  const terrain = createProjectTerrain({
    textures: lawn, noise: noise.texture, site: settings.site, shade: city.shade,
  });
  group.add(terrain.group);
  group.add(city.group);

  /**
   * 两盏灯走大气库的光源模式（见 projectAtmosphere.ts 文件头）：场景里只有这一盏带阴影贴图的
   * 平行光和这一个探针——项目资产全是 MeshStandardMaterial，旧区材质还大量直接读
   * directionalLights[0]（没有读 hemisphereLights 的），阴影贴图与它们都只认这盏平行光。颜色
   * 不由这里定：太阳灯按透射表取日光色、探针按辐照表取天空光的三阶球谐，查找表经
   * setAtmosphereTextures 交来，到位前 update 只给太阳灯定位（探针直接返回），场景里没有环境光。
   * intensity 是标定倍率，与配用的曝光一起取 atmosphereProfile.ts / projectColor.ts，须在产品
   * 条件下复核。
   */
  const sun = new SunDirectionalLight();
  sun.intensity = SUN_INTENSITY;
  sun.castShadow = true;
  // 阴影定档按场地算（shadowFrustumFor，update 里按当前场地刷新）：贴图固定 2048（性能基线
  // 余量很小、负载集中在整场阴影 pass，不升分辨率）；半宽 / 灯距 / near / far 随场地包围球走，
  // 120×90 时四个值与旧常量逐位相同（half 86.4、灯距 90、near 1、far 260）；偏差保持 0
  // （基线帧观察无自阴影条纹、无脱离伪影）。下面的初值只是 update 前的占位。
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 260;
  sun.distance = 90;
  const skyProbe = new SkyLightProbe();
  skyProbe.intensity = SKY_PROBE_INTENSITY;
  for (const light of [sun, skyProbe]) light.worldToECEFMatrix.copy(worldToECEF);
  group.add(sun, sun.target, skyProbe);

  let groundSeed = settings.ground.seed;
  // 地面材质当前画的铺装（null＝草坪）：换预设时只换材质、几何不动。
  let groundPaving = pavingOf(settings.ground.preset);
  let groundVisible = true;
  const setGroundVisible = (visible: boolean) => {
    groundVisible = visible;
    ground.visible = visible;
    terrain.setGroundVisible(visible);
  };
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
      ground.geometry = withLawnUv(
        new THREE.PlaneGeometry(1, 1),
        next.site.width / LAWN_TILE_METERS,
        next.site.depth / LAWN_TILE_METERS,
      );
      ground.scale.set(next.site.width, next.site.depth, 1);
    } else {
      // 调用方已并集（见 ProjectBaseSettings.waterOutlines 注释）——洞轮廓直接使用。
      ground.geometry = withLawnUv(
        buildGroundWithHoles(next.site.width, next.site.depth, outlines as DesignPoint[][]),
        1 / LAWN_TILE_METERS,
        1 / LAWN_TILE_METERS,
      );
      ground.scale.set(1, 1, 1);
    }
    previousGeometry.dispose();
  };

  const update = (next: ProjectBaseSettings) => {
    applyGroundShape(next);
    // 非法尺寸（输入中途的空值 / 负数）时地形与城市街区保持上一次的合法尺寸，与地面网格各画
    // 各的直到尺寸合法。
    if (Number.isFinite(next.site.width) && next.site.width > 0
      && Number.isFinite(next.site.depth) && next.site.depth > 0) {
      terrain.setSite(next.site);
      city.setSite(next.site);
    }
    if (next.groundVisible !== undefined && next.groundVisible !== groundVisible) {
      setGroundVisible(next.groundVisible);
    }
    if (groundSeed !== next.ground.seed || groundPaving !== pavingOf(next.ground.preset)) {
      const previous = ground.material;
      // 只销毁旧材质——纹理集按 seed 缓存共享，经引用计数释放。
      previous.dispose();
      if (groundSeed !== next.ground.seed) {
        lawn.release();
        lawn = acquireLawnTextures(next.ground.seed);
        // 宏观噪声图同样按地面 seed 取：只换贴图不换噪声图，换 seed 后的色斑仍是旧的分布。
        noise.release();
        noise = acquireGroundNoiseTexture(next.ground.seed);
        // 外围地形跟着换皮：郊野的底色仍取自草坪平均色。
        terrain.setTextures(lawn, noise.texture);
        groundSeed = next.ground.seed;
      }
      // 铺装图案按片元世界坐标画，不占 UV——换预设不碰几何。seed 与预设同一帧都变时材质只建这一次。
      ground.material = createGroundMaterialFor(next.ground.preset, lawn);
      groundPaving = pavingOf(next.ground.preset);
    }

    // 阴影相机随场地缩放（见 shadowFrustumFor）：半宽取 ±half，near / far 与灯距一起按返回值
    // 设；投影矩阵最后统一重算一次，near / far 的变化一并生效。
    const frustum = shadowFrustumFor(next.site);
    sun.shadow.camera.left = -frustum.half;
    sun.shadow.camera.right = frustum.half;
    sun.shadow.camera.top = frustum.half;
    sun.shadow.camera.bottom = -frustum.half;
    sun.shadow.camera.near = frustum.near;
    sun.shadow.camera.far = frustum.far;
    sun.distance = frustum.distance;
    sun.shadow.camera.updateProjectionMatrix();

    // 太阳方位角 / 仰角 → 世界坐标里指向太阳的单位方向，再转到 ECEF：库的两盏灯与天空、云、
    // 空气透视都在 ECEF 里取太阳方向。
    sunDirectionECEF.setFromSphericalCoords(
      1,
      THREE.MathUtils.degToRad(90 - next.environment.sunElevation),
      THREE.MathUtils.degToRad(next.environment.sunAzimuth),
    );
    // 楼宇投影的索引按世界坐标里的太阳方向建（方向没变时 city 自己不重建）；同一向量再转到 ECEF 给灯。
    city.setSun(sunDirectionECEF);
    sunDirectionECEF.transformDirection(worldToECEF);
    sun.sunDirection.copy(sunDirectionECEF);
    skyProbe.sunDirection.copy(sunDirectionECEF);
    // 定位到目标（原点）上方 sun.distance 处（按场地由 shadowFrustumFor 定，灯须在包围球外）；
    // 查找表到位后各自再按表取色。
    sun.update();
    skyProbe.update();
  };
  update(settings);

  const setAtmosphereTextures: ProjectBase['setAtmosphereTextures'] = (textures) => {
    // transmittanceTexture 必须当属性赋值：库的构造参数把它读成了 irradianceTexture。
    sun.transmittanceTexture = textures.transmittanceTexture;
    skyProbe.irradianceTexture = textures.irradianceTexture;
    sun.update();
    skyProbe.update();
  };

  return {
    group,
    update,
    setGroundVisible,
    worldToECEF,
    sunDirectionECEF,
    sun,
    skyProbe,
    setAtmosphereTextures,
    dispose: () => {
      sun.shadow.dispose();
      // 地形自有的资源经它自己的 dispose 释放（纹理是借用的，不在那里释放）。
      terrain.dispose();
      // 城市街区同理：人行道板、楼宇与暗边环的几何与材质都归它自己释放，并把自己从 group 摘走。
      city.dispose();
      // 只销毁几何与材质；地面纹理集按 seed 缓存共享，不经 disposeObject3D 逐材质
      // 释放纹理（会误释放其他持有者仍在用的同一纹理），统一经引用计数释放。
      group.traverse((object) => {
        const mesh = object as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (!material) return;
        for (const item of Array.isArray(material) ? material : [material]) item.dispose();
      });
      group.clear();
      lawn.release();
      noise.release();
    },
  };
}
