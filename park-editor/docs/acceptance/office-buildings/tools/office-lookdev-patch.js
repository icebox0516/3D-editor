// 临时（收尾删除）：写字楼幕墙材质运行时原型——在 building-probe 页内替换各材质的
// onBeforeCompile，供主代理看图调参；产品源码不动，定稿后交 builder 移植进
// officeMaterials.ts。用法：window.__officeLookdevInstall(override)
(function () {
  // ── 共享 vertex 注入：对象空间分格坐标 + 世界空间位置/法线 ──
  const VERT_COMMON = `#include <common>
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;
  const VERT_BEGIN = `#include <begin_vertex>
vOfPos = position;
vOfNormal = normal;
vec4 ofLocal = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  ofLocal = instanceMatrix * ofLocal;
  vOfWorldNormal = mat3(modelMatrix) * (mat3(instanceMatrix) * normal);
#else
  vOfWorldNormal = mat3(modelMatrix) * normal;
#endif
vOfWorldPos = (modelMatrix * ofLocal).xyz;`;

  // ── 共享片元函数：哈希 / 程序化昼间环境 / 显示色→场景辐射 ──
  const FRAG_FUNCS = `
float ofHash21(vec2 id) {
  uvec2 p = uvec2(ivec2(id));
  uint v = p.x * 1597334677u ^ p.y * 3812015801u ^ 1013904223u;
  v = (v ^ (v >> 16u)) * 2246822519u;
  return float(v ^ (v >> 13u)) * (1.0 / 4294967296.0);
}
float ofHash11(float p) {
  vec3 p3 = fract(vec3(p) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
// 程序化昼间环境（世界方向 R）：天空渐变 + 远近两层城市剪影（带窗格）+ 地面 + 地平雾霭带。
vec3 ofEnv(vec3 R) {
  float y = R.y;
  vec3 col = mix(uEnvHorizon, uEnvZenith, pow(clamp(y, 0.0, 1.0), uEnvZenithPow));
  float az = atan(R.z, R.x);
  for (int k = 1; k >= 0; k--) {
    float fk = float(k);
    float fcol = az * (30.0 - 11.0 * fk) + 5.7 * fk;
    float id = floor(fcol);
    float h = ofHash11(id * 1.31 + 7.7 * fk);
    float roof = -(0.03 + 0.11 * h) * (1.0 + 1.5 * fk);
    if (y < roof) {
      vec2 facade = vec2(fract(fcol) * (5.0 + floor(h * 4.0)), y * 64.0);
      vec2 cell = fract(facade);
      float win = smoothstep(0.10, 0.19, cell.x) * (1.0 - smoothstep(0.81, 0.90, cell.x))
                * smoothstep(0.20, 0.30, cell.y) * (1.0 - smoothstep(0.70, 0.80, cell.y));
      vec3 wall = mix(uEnvWallA, uEnvWallB, ofHash11(id * 3.7 + 0.5 * fk));
      float ref = step(0.5, ofHash11(id * 9.1 + floor(facade.x) * 0.37 + floor(facade.y) * 0.11));
      vec3 winCol = mix(uEnvWindow, mix(uEnvHorizon, uEnvZenith, 0.35), ref);
      col = mix(mix(wall, winCol, win), uEnvHorizon, mix(0.18, 0.5, fk));
    }
  }
  col = mix(col, uEnvGround, smoothstep(-0.28, -0.62, y));
  col = mix(col, uEnvHorizon, 0.55 * exp(-abs(y) * 22.0));
  return col;
}
vec3 ofFit(vec3 v) {
  return (v * (v + 0.0245786) - 0.000090537) / (v * (0.983729 * v + 0.432951) + 0.238081);
}
vec3 ofFitInv(vec3 y) {
  const float a = 0.0245786;
  const float b = 0.983729;
  const float c = 0.432951;
  const float d = 0.238081;
  vec3 A = max(1.0 - y * b, vec3(1e-4));
  vec3 yc = y * c - a;
  return max((yc + sqrt(max(yc * yc + 4.0 * A * y * d, 0.0))) / (2.0 * A), 0.0);
}
const mat3 OF_ACES_IN = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
const mat3 OF_ACES_OUT = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
// 显示线性色 → 场景辐射：按本管线曝光反解 ACES（逐通道闭式解 + 两轮正向乘性修正）。
vec3 ofToScene(vec3 d) {
#ifdef TONE_MAPPING
  float ofExposure = toneMappingExposure;
#else
  float ofExposure = uExposure;
#endif
  vec3 target = clamp(d, 0.0, 0.995);
  vec3 r = ofFitInv(target) * (0.6 / ofExposure);
  for (int i = 0; i < 2; i++) {
    vec3 f = clamp(OF_ACES_OUT * ofFit(OF_ACES_IN * r * (ofExposure / 0.6)), 0.0, 1.0);
    r *= clamp((target + 1e-4) / (f + 1e-4), 0.25, 4.0);
  }
  return r;
}`;

  const ENV_UNIFORMS = `
uniform vec3 uEnvZenith;
uniform vec3 uEnvHorizon;
uniform vec3 uEnvWallA;
uniform vec3 uEnvWallB;
uniform vec3 uEnvWindow;
uniform vec3 uEnvGround;
uniform float uEnvZenithPow;
uniform float uExposure;`;

  // ── 幕墙材质片元 ──
  const FACADE_UNIFORMS = `
uniform vec2 uPanel;
uniform float uGlassLo;
uniform float uGlassHi;
uniform float uLobbyHeight;
uniform float uDetail;
uniform float uF0;
uniform vec3 uCoatTint;
uniform vec3 uInterior;
uniform vec3 uBlindColor;
uniform float uBlindRate;
uniform vec3 uLitColor;
uniform float uLitRate;
uniform float uLitBoost;
uniform vec3 uBacking;
uniform float uSpandrelGlass;
uniform vec3 uSpandrelAlbedo;
uniform float uSpandrelRough;
uniform vec3 uSealColor;
uniform vec3 uCapColor;
uniform vec2 uSealHalf;
uniform vec2 uCapHalf;
uniform float uCorner;
uniform float uHalfA;
uniform float uHalfB;
uniform float uTiltAmp;
uniform float uPanelVar;
uniform float uLobbyGlow;
uniform float uLobbyF;
uniform float uBackingReflect;
uniform float uGlassRough;
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;

  const FACADE_MAIN = `#include <color_fragment>
vec3 ofEmiss = vec3(0.0);
vec3 ofNormalW = vec3(0.0, 1.0, 0.0);
float ofRough = -1.0;
float ofMetal = -1.0;
{
  vec3 nObj = vOfNormal;
  float horizontal = step(0.5, abs(nObj.y));
  float vert = 1.0 - horizontal;
  vec2 uvM = mix(
    mix(vec2(vOfPos.x, vOfPos.y), vec2(vOfPos.z, vOfPos.y), step(0.5, abs(nObj.x))),
    vOfPos.xz, horizontal);
  vec2 grad = max(fwidth(uvM), vec2(1e-6));
  float minPx = min(uPanel.x / grad.x, uPanel.y / grad.y);
  vec2 cellUv = uvM / uPanel;
  vec2 cellIdx = floor(cellUv);
  vec2 uvp = fract(cellUv);
  float seed = ofHash21(cellIdx);
  float seed2 = ofHash21(cellIdx + 71.0);
  float yFloor = mod(uvM.y, uPanel.y);
  // 区带（屏幕导数抗锯齿）：视窗 / 层间带 / 大堂。
  float lo = smoothstep(uGlassLo - grad.y, uGlassLo + grad.y, yFloor);
  float hi = smoothstep(uGlassHi - grad.y, uGlassHi + grad.y, yFloor);
  float inGlass = lo * (1.0 - hi) * vert;
  float hasLobby = step(0.5, uLobbyHeight);
  float lobby = vert * hasLobby * (1.0 - smoothstep(uLobbyHeight - grad.y, uLobbyHeight + grad.y, uvM.y));
  inGlass = max(inGlass, lobby);
  float tz = clamp((yFloor - uGlassLo) / max(uGlassHi - uGlassLo, 1e-3), 0.0, 1.0);
  float varFade = step(0.5, uDetail) * smoothstep(2.0, 6.0, minPx);
  // ── 室内：暗底（近窗顶吊顶略亮）+ 遮帘（自顶降下）+ 点亮吊顶灯带 ──
  vec3 interiorBase = uInterior * (0.75 + 0.6 * smoothstep(0.55, 0.95, tz));
  float lit = step(seed, uLitRate);
  float litBand = exp(-pow((tz - 0.78) / 0.12, 2.0));
  float blindOn = step(seed2, uBlindRate) * (1.0 - lit);
  float blindDepth = mix(0.12, 0.85, fract(seed2 * 13.7));
  float blind = blindOn * step(tz, 1.0 - blindDepth);
  vec3 interiorVar = mix(interiorBase, uBlindColor, blind);
  interiorVar = mix(interiorVar, uLitColor * uLitBoost * (0.3 + 0.7 * litBand), lit * (1.0 - blind));
  vec3 interior = mix(interiorBase, interiorVar, varFade);
  // 大堂：通高玻璃——更暗的进深 + 吊顶暖光带。
  float lobbyCeil = exp(-pow((uvM.y - (uLobbyHeight - 0.8)) / 0.45, 2.0));
  vec3 lobbyIn = uInterior * 0.3 + vec3(0.012, 0.008, 0.005) + uLitColor * uLobbyGlow * (0.12 + 0.88 * lobbyCeil);
  interior = mix(interior, lobbyIn, lobby);
  // 朝下的水平面（雨棚底面等）= 不透明深色 soffit，不参与玻璃反射。
  float soffit = step(nObj.y, -0.5);
  inGlass *= 1.0 - soffit;
  // ── 反射：逐板倾斜（远距淡出）→ 程序化环境 × 镀膜色 × Fresnel ──
  vec3 N = normalize(vOfWorldNormal);
  vec3 V = normalize(cameraPosition - vOfWorldPos);
  vec3 tU;
  vec3 tV;
  if (horizontal > 0.5) {
    tU = vec3(1.0, 0.0, 0.0);
    tV = vec3(0.0, 0.0, 1.0);
  } else {
    tU = normalize(cross(vec3(0.0, 1.0, 0.0), N));
    tV = vec3(0.0, 1.0, 0.0);
  }
  float detailFade = step(0.5, uDetail) * smoothstep(4.0, 10.0, minPx);
  vec2 tilt = (vec2(seed, seed2) - 0.5) * uTiltAmp * detailFade * (1.0 - lobby);
  vec3 Np = normalize(N + tU * tilt.x + tV * tilt.y);
  vec3 R = reflect(-V, Np);
  float cosT = clamp(dot(Np, V), 0.0, 1.0);
  float F = uF0 + (1.0 - uF0) * pow(1.0 - cosT, 5.0);
  vec3 refl = ofEnv(R) * uCoatTint * (1.0 + (seed - 0.5) * uPanelVar * detailFade);
  float Fl = mix(F, uLobbyF, lobby);
  vec3 glassCol = mix(interior, refl, Fl);
  // ── 层间带：玻璃衬底（反射式，与视窗同反射）或不透明板材（受光 + 弱反光）──
  vec3 spandGlass = mix(uBacking, refl * uBackingReflect, F);
  // 权重：视窗玻璃 / 玻璃层间带 / 不透明板材 / soffit。
  float wGlass = inGlass;
  float wSG = (1.0 - inGlass) * uSpandrelGlass * (1.0 - soffit);
  float wSM = (1.0 - inGlass) * (1.0 - uSpandrelGlass) * (1.0 - soffit);
  float wSoffit = soffit;
  vec3 selfCol = glassCol * wGlass + spandGlass * wSG + refl * 0.08 * wSM + uSealColor * wSoffit;
  vec3 litAlbedo = mix(uCoatTint * uF0, uSpandrelAlbedo, max(wSM, wSoffit));
  float litMetal = 1.0 - max(wSM, wSoffit);
  float rough = mix(uGlassRough, uSpandrelRough, max(wSM, wSoffit));
  // ── 框料缝：密封胶缝（外）+ 金属饰面（内）+ 视窗上沿横梃 + 转角收边 ──
  if (uDetail > 0.5) {
    vec2 edgeM = min(uvp, 1.0 - uvp) * uPanel;
    vec2 w = grad * mix(1.0, 0.3, smoothstep(5.0, 12.0, minPx));
    vec2 sealHalf = uSealHalf + lobby * 0.03;
    vec2 capHalf = uCapHalf + lobby * 0.03;
    vec2 seal = 1.0 - smoothstep(sealHalf - w, sealHalf + w, edgeM);
    vec2 cap = 1.0 - smoothstep(capHalf - w, capHalf + w, edgeM);
    float sealM = max(seal.x, seal.y);
    float capM = max(cap.x, cap.y);
    float transom = (1.0 - smoothstep(capHalf.y - w.y, capHalf.y + w.y, abs(yFloor - uGlassLo))) * vert * (1.0 - lobby);
    capM = max(capM, transom);
    float halfSpan = mix(uHalfA, uHalfB, step(0.5, abs(nObj.x)));
    float trim = 1.0 - smoothstep(uCorner - w.x, uCorner + w.x, halfSpan - abs(uvM.x));
    trim *= vert * step(0.001, uCorner);
    float lineM = max(max(sealM, capM), trim) * (1.0 - soffit);
    vec3 lineCol = mix(mix(uSealColor, uCapColor, capM), uCapColor, trim);
    selfCol = mix(selfCol, lineCol, lineM);
    litAlbedo = mix(litAlbedo, lineCol, lineM);
    litMetal = mix(litMetal, 1.0, lineM);
    rough = mix(rough, 0.35, lineM);
  }
  ofEmiss = ofToScene(selfCol);
  diffuseColor.rgb = litAlbedo;
  ofRough = rough;
  ofMetal = litMetal;
  ofNormalW = Np;
}`;

  const FACADE_TAIL = [`
#include <roughnessmap_fragment>
if (ofRough >= 0.0) roughnessFactor = ofRough;`, `
#include <metalnessmap_fragment>
if (ofMetal >= 0.0) metalnessFactor = ofMetal;`, `
#include <normal_fragment_begin>
normal = normalize((viewMatrix * vec4(ofNormalW, 0.0)).xyz);`, `
#include <emissivemap_fragment>
totalEmissiveRadiance += ofEmiss;`];

  // ── solid 伴材片元：竖直面 = 金属（程序化环境反射 + 真实日光高光）；水平面 = 屋面（受光 + 砖格）──
  const SOLID_UNIFORMS = `
uniform vec3 uSolidF0;
uniform float uSolidSpecRough;
uniform float uSolidEnvRough;
uniform vec3 uRoofAlbedo;
uniform float uRoofCell;
varying vec3 vOfPos;
varying vec3 vOfNormal;
varying vec3 vOfWorldPos;
varying vec3 vOfWorldNormal;`;

  const SOLID_MAIN = `#include <color_fragment>
vec3 ofEmiss = vec3(0.0);
float ofRough = -1.0;
float ofMetal = -1.0;
{
  vec3 nObj = vOfNormal;
  float horizontal = step(0.5, abs(nObj.y));
  if (horizontal > 0.5) {
    vec2 p = vOfPos.xz;
    vec2 g = max(fwidth(p), vec2(1e-6));
    vec2 cell = floor(p / uRoofCell);
    vec2 f = fract(p / uRoofCell);
    vec2 dj = min(f, 1.0 - f) * uRoofCell;
    float jx = 1.0 - smoothstep(0.012 - g.x, 0.012 + g.x, dj.x);
    float jy = 1.0 - smoothstep(0.012 - g.y, 0.012 + g.y, dj.y);
    float shade = 0.88 + 0.24 * ofHash21(cell);
    diffuseColor.rgb = uRoofAlbedo * shade * (1.0 - 0.3 * max(jx, jy));
    ofRough = 0.85;
    ofMetal = 0.0;
  } else {
    vec3 N = normalize(vOfWorldNormal);
    vec3 V = normalize(cameraPosition - vOfWorldPos);
    vec3 R = reflect(-V, N);
    vec3 hemi = mix(uEnvGround, mix(uEnvHorizon, uEnvZenith, 0.4), clamp(N.y * 0.5 + 0.5, 0.0, 1.0));
    vec3 rad = mix(ofEnv(R), hemi, uSolidEnvRough);
    ofEmiss = ofToScene(rad * uSolidF0);
    diffuseColor.rgb = uSolidF0;
    ofRough = uSolidSpecRough;
    ofMetal = 1.0;
  }
}`;

  // ── 默认设计参数（全部显示域 sRGB；调参改这里）──
  const ENV = {
    zenith: 0x3a6fc4, horizon: 0xb9cbe0, wallA: 0x8f9bab, wallB: 0xb4bdc8,
    window: 0x4f5f73, ground: 0x7d7f7a, zenithPow: 0.55,
  };
  const COMMON = {
    exposure: 5,
    sealHalf: [0.045, 0.05], capHalf: [0.026, 0.03], seal: 0x14171a, cap: 0x2b3036,
    tiltAmp: 0.07, panelVar: 0.2, lobbyGlow: 0.6, lobbyF: 0.12, backingReflect: 0.82, glassRough: 0.06,
    blind: 0xa8a49c, blindRate: 0.3, lit: 0xffe2b0, litRate: 0.05, litBoost: 1.0,
    interior: 0x2a3138, f0: 0.40, spandrelGlass: 1, backing: 0x15181c,
    roof: 0x9a9a96, roofCell: 1.2, solidSpecRough: 0.45, solidEnvRough: 0.5,
  };
  // 逐卡：coat = 镀膜反射色；solid = 金属件 F0；spandrelAlbedo = 不透明层间带反照率。
  const CARDS = {
    'asset_office_glass_tower:default': { coat: 0xe6eef8, solid: 0x565b62 },
    'asset_office_glass_tower:smoke': { coat: 0xb2b6bc, f0: 0.34, cap: 0x1c1f22, backing: 0x101215, blind: 0x8c8a86, solid: 0x4a4e54 },
    'asset_office_glass_tower:dusk': { coat: 0xdce6f2, solid: 0x565b62, litRate: 0.55, litBoost: 2.2, lit: 0xffd08a, blindRate: 0.12, lobbyGlow: 1.6, lobbyF: 0.22 },
    'asset_office_ribbed_tower:default': { coat: 0xeef2f6, cap: 0xb9c0c7, seal: 0x3a3f45, solid: 0xd4d8dc },
    'asset_office_ribbed_tower:champagne': { coat: 0xe4ecf2, cap: 0xc9b07a, seal: 0x3d3628, solid: 0xd3b274 },
    'asset_office_band_block:default': { coat: 0xdfe8ee, spandrelGlass: 0, spandrelAlbedo: 0xb9b2a6, cap: 0x8d9297, seal: 0x3a3e42, solid: 0x8d8a84, litRate: 0.06 },
    'asset_office_band_block:white': { coat: 0xe4edf2, spandrelGlass: 0, spandrelAlbedo: 0xe2e2dd, cap: 0xa9aeb2, seal: 0x55595d, solid: 0xb5b3ad, litRate: 0.06 },
    'asset_office_podium_complex:default': { coat: 0xe6eef8, solid: 0x55595e, litRate: 0.06 },
    'asset_office_podium_complex:grey': { coat: 0xd2d8dd, f0: 0.37, cap: 0x2a2d31, backing: 0x202327, solid: 0x4c5055, litRate: 0.06 },
  };
  // 裙楼综合体裙楼段（1 号材质）：石材层间带 + 玻璃带。
  const PODIUM = {
    default: { spandrelGlass: 0, spandrelAlbedo: 0xd2c2a2, cap: 0x5c5148, seal: 0x3a332c, blindRate: 0.2, litRate: 0.08 },
    grey: { spandrelGlass: 0, spandrelAlbedo: 0xa8aeb3, cap: 0x60666c, seal: 0x3a3e42, blindRate: 0.2, litRate: 0.08 },
  };

  function install(override) {
    const D = window.__probeDebug;
    if (!D) throw new Error('需要 buildingProbe 的 __probeDebug 钩子');
    const THREE = D.THREE;
    const o = override || {};
    const env = Object.assign({}, ENV, o.env || {});
    const common = Object.assign({}, COMMON, o.common || {});
    const cards = Object.assign({}, CARDS, o.cards || {});
    const podium = Object.assign({}, PODIUM, o.podium || {});
    const C = (hex) => new THREE.Color(hex);
    const V2 = (pair) => new THREE.Vector2(pair[0], pair[1]);

    const envUniforms = {
      uEnvZenith: { value: C(env.zenith) },
      uEnvHorizon: { value: C(env.horizon) },
      uEnvWallA: { value: C(env.wallA) },
      uEnvWallB: { value: C(env.wallB) },
      uEnvWindow: { value: C(env.window) },
      uEnvGround: { value: C(env.ground) },
      uEnvZenithPow: { value: env.zenithPow },
      uExposure: { value: common.exposure },
    };

    const patch = (material, uniforms, isFacade, key) => {
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
        shader.vertexShader = shader.vertexShader.replace('#include <common>', VERT_COMMON);
        shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', VERT_BEGIN);
        const uniformsBlock = isFacade ? FACADE_UNIFORMS : SOLID_UNIFORMS;
        const main = isFacade ? FACADE_MAIN : SOLID_MAIN;
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <common>',
          `#include <common>\n${uniformsBlock}\n${ENV_UNIFORMS}\n${FRAG_FUNCS}`,
        );
        shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', main);
        shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', FACADE_TAIL[0]);
        shader.fragmentShader = shader.fragmentShader.replace('#include <metalnessmap_fragment>', FACADE_TAIL[1]);
        // solid 伴材不扰动法线（无 ofNormalW）——只幕墙材质替换光照法线。
        if (isFacade) {
          shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', FACADE_TAIL[2]);
        }
        shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', FACADE_TAIL[3]);
      };
      material.customProgramCacheKey = () => `office-lookdev:${key}`;
      material.needsUpdate = true;
    };

    for (const mesh of D.meshes) {
      const [assetId, preset] = mesh.name.split(':');
      const cardBase = Object.assign({}, common, cards[mesh.name] || {});
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material, index) => {
        const existing = material.userData.officeFacade;
        if (!existing) {
          // solid 伴材
          patch(material, Object.assign({}, envUniforms, {
            uSolidF0: { value: C(cardBase.solid) },
            uSolidSpecRough: { value: cardBase.solidSpecRough },
            uSolidEnvRough: { value: cardBase.solidEnvRough },
            uRoofAlbedo: { value: C(cardBase.roof) },
            uRoofCell: { value: cardBase.roofCell },
          }), false, `solid:${mesh.name}`);
          return;
        }
        const isPodium = assetId === 'asset_office_podium_complex' && index === 1;
        const card = isPodium ? Object.assign({}, cardBase, podium[preset] || {}) : cardBase;
        patch(material, Object.assign({}, envUniforms, {
          uPanel: existing.uPanel, uGlassLo: existing.uGlassLo, uGlassHi: existing.uGlassHi,
          uLobbyHeight: existing.uLobbyHeight, uHalfA: existing.uHalfA, uHalfB: existing.uHalfB,
          uDetail: { value: 1 },
          uF0: { value: card.f0 }, uCoatTint: { value: C(card.coat) },
          uInterior: { value: C(card.interior) }, uBlindColor: { value: C(card.blind) }, uBlindRate: { value: card.blindRate },
          uLitColor: { value: C(card.lit) }, uLitRate: { value: card.litRate }, uLitBoost: { value: card.litBoost },
          uBacking: { value: C(card.backing) }, uSpandrelGlass: { value: card.spandrelGlass },
          uSpandrelAlbedo: { value: C(card.spandrelAlbedo === undefined ? card.backing : card.spandrelAlbedo) },
          uSpandrelRough: { value: 0.5 },
          uSealColor: { value: C(card.seal) }, uCapColor: { value: C(card.cap) },
          uSealHalf: { value: V2(card.sealHalf) }, uCapHalf: { value: V2(card.capHalf) },
          uCorner: { value: 0.3 },
          uTiltAmp: { value: card.tiltAmp }, uPanelVar: { value: card.panelVar },
          uLobbyGlow: { value: card.lobbyGlow }, uGlassRough: { value: card.glassRough },
          uLobbyF: { value: card.lobbyF }, uBackingReflect: { value: card.backingReflect },
        }), true, `facade:${mesh.name}:${index}`);
      });
    }
    return { patched: D.meshes.length };
  }

  // 缩略图管线取证（thumbnails.ts 同款：ACES 曝光 0.9、固定三灯、透明底、东南 35° 机位）。
  window.__officeLookdevThumbs = function (names) {
    const D = window.__probeDebug;
    const THREE = D.THREE;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(384, 288, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const hemisphere = new THREE.HemisphereLight(0xe8f0f2, 0x3d4536, 0.85);
    const key = new THREE.DirectionalLight(0xfff2dc, 2.2);
    key.position.set(2.6, 4.2, 1.8).normalize().multiplyScalar(10);
    const fill = new THREE.DirectionalLight(0xcfe0ef, 0.7);
    fill.position.set(-2.4, 1.6, -2.2).normalize().multiplyScalar(10);
    scene.add(hemisphere, key, fill);
    const camera = new THREE.PerspectiveCamera(30, 384 / 288, 0.01, 10000);
    const out = [];
    for (const name of names) {
      const mesh = D.meshes.find((m) => m.name === name);
      if (!mesh) { out.push({ name, error: 'not found' }); continue; }
      const holder = new THREE.Mesh(mesh.geometry, mesh.material);
      scene.add(holder);
      mesh.geometry.computeBoundingBox();
      const box = mesh.geometry.boundingBox;
      const center = box.getCenter(new THREE.Vector3());
      const radius = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 1e-3);
      const halfFov = THREE.MathUtils.degToRad(30) / 2;
      const distance = (radius / Math.sin(halfFov)) * 1.12;
      camera.position.copy(new THREE.Vector3(1, 0.42, 0.82).normalize()).multiplyScalar(distance).add(center);
      camera.near = Math.max(distance / 100, 1e-4);
      camera.far = distance * 100;
      camera.lookAt(center);
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      out.push({ name, dataUrl: renderer.domElement.toDataURL('image/png') });
      scene.remove(holder);
    }
    renderer.dispose();
    return out;
  };
  window.__officeLookdevInstall = install;
})();
