// 五轮 E7：ofToScene 往返残差实测（数学逐式自 officeMaterials.ts FRAG_FUNCS 搬迁）。
// 管线：显示域线性色 d → ofToScene（按曝光反解 ACES）→ 场景辐射 → three ACESFilmicToneMapping
// 正向（含曝光）→ 显示线性 → sRGB 编码 0–255。残差 = 往返后 8bit 出图 − 原显示色。
// 暴露 5 = OFFICE_DISPLAY_EXPOSURE（探针/编辑器主链——lookdev 出图链）。

const OF_ACES_IN = [
  [0.59719, 0.07600, 0.02840],
  [0.35458, 0.90834, 0.13383],
  [0.04823, 0.01566, 0.83777],
];
const OF_ACES_OUT = [
  [1.60475, -0.10208, -0.00327],
  [-0.53108, 1.10813, -0.07276],
  [-0.07367, -0.00605, 1.07602],
];

// GLSL mat3 列主序：M * v = col0*v.x + col1*v.y + col2*v.z。
const mulMat3 = (m, v) => [
  m[0][0] * v[0] + m[1][0] * v[1] + m[2][0] * v[2],
  m[0][1] * v[0] + m[1][1] * v[1] + m[2][1] * v[2],
  m[0][2] * v[0] + m[1][2] * v[1] + m[2][2] * v[2],
];

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const hadamard = (a, b) => [a[0] * b[0], a[1] * b[1], a[2] * b[2]];

// RRTAndODTFit（three ACESFilmicToneMapping 内体）= 产品 ofFit 逐式。
const ofFit = (v) => [
  (v[0] * (v[0] + 0.0245786) - 0.000090537) / (v[0] * (0.983729 * v[0] + 0.432951) + 0.238081),
  (v[1] * (v[1] + 0.0245786) - 0.000090537) / (v[1] * (0.983729 * v[1] + 0.432951) + 0.238081),
  (v[2] * (v[2] + 0.0245786) - 0.000090537) / (v[2] * (0.983729 * v[2] + 0.432951) + 0.238081),
];

// ofFitInv（ofToScene 的闭式反解段，逐式）。
const ofFitInv = (y) => {
  const a = 0.0245786;
  const b = 0.983729;
  const c = 0.432951;
  const d = 0.238081;
  return y.map((channel) => {
    const A = Math.max(1 - channel * b, 1e-4);
    const yc = channel * c - a;
    return Math.max((yc + Math.sqrt(Math.max(yc * yc + 4 * A * channel * d, 0))) / (2 * A), 0);
  });
};

// ofToScene（FRAG_FUNCS 逐式，迭代 2 轮乘性修正）。
const ofToScene = (d, exposure) => {
  const target = d.map((channel) => Math.min(0.995, Math.max(0, channel)));
  let r = hadamard(ofFitInv(target), [0.6 / exposure, 0.6 / exposure, 0.6 / exposure]);
  for (let i = 0; i < 2; i += 1) {
    const f = mulMat3(OF_ACES_OUT, ofFit(hadamard(mulMat3(OF_ACES_IN, r), [exposure / 0.6, exposure / 0.6, exposure / 0.6]))).map(clamp01);
    r = hadamard(r, f.map((channel, index) => Math.min(4, Math.max(0.25, (target[index] + 1e-4) / (channel + 1e-4)))));
  }
  return r;
};

// three ACESFilmicToneMapping 正向（含曝光，clamp 前 saturate 同式）。
const forwardAces = (color, exposure) => {
  const scaled = hadamard(color, [exposure / 0.6, exposure / 0.6, exposure / 0.6]);
  const inputMat = mulMat3(OF_ACES_IN, scaled);
  const fit = ofFit(inputMat);
  const outputMat = mulMat3(OF_ACES_OUT, fit);
  return outputMat.map(clamp01);
};

const srgbToLinear = (x) => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
const linearToSrgb = (x) => (x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055);

const hexTo255 = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
const hexToLinear = (hex) => hexTo255(hex).map((v) => srgbToLinear(v / 255));
const linTo255 = (lin) => lin.map((v) => linearToSrgb(v) * 255);

const EXPOSURE = 5;

// 参数表实际值（officeMaterials.ts CARDS / COMMON）：
//   default 点亮格 = COMMON.lit 0xffe2b0（glass_tower default 无覆盖）；
//   dusk 点亮格 = glass_tower:dusk lit 0xffd08a；
//   dusk 大堂暖光 = FACADE_MAIN lobbyIn 在吊顶暖光带峰值（lobbyCeil=1）的合成
//   显示线性色：uInterior*0.3 + (0.012,0.008,0.005) + uLitColor*uLobbyGlow*1.0
//   （uInterior = COMMON.interior 0x2a3138，uLobbyGlow dusk = 1.6）。
const interiorLin = hexToLinear(0x2a3138);
const litDuskLin = hexToLinear(0xffd08a);
const lobbyInDuskLin = [
  interiorLin[0] * 0.3 + 0.012 + litDuskLin[0] * 1.6,
  interiorLin[1] * 0.3 + 0.008 + litDuskLin[1] * 1.6,
  interiorLin[2] * 0.3 + 0.005 + litDuskLin[2] * 1.6,
];
// 肩部（lobbyCeil=0）：同一合成式、权重 0.12——留在显示量程内，残差不含钳制。
const lobbyInDuskShoulderLin = [
  interiorLin[0] * 0.3 + 0.012 + litDuskLin[0] * 1.6 * 0.12,
  interiorLin[1] * 0.3 + 0.008 + litDuskLin[1] * 1.6 * 0.12,
  interiorLin[2] * 0.3 + 0.005 + litDuskLin[2] * 1.6 * 0.12,
];

const cases = [
  { label: 'default 点亮格 uLitColor（COMMON.lit 0xffe2b0）', displayLin: hexToLinear(0xffe2b0), input255: hexTo255(0xffe2b0) },
  { label: 'dusk 点亮格 uLitColor（glass_tower:dusk lit 0xffd08a）', displayLin: litDuskLin, input255: hexTo255(0xffd08a) },
  { label: 'dusk 大堂暖光 lobbyIn 肩部 lobbyCeil=0（量程内——串扰残差不受钳制污染）', displayLin: lobbyInDuskShoulderLin, input255: linTo255(lobbyInDuskShoulderLin) },
  { label: 'dusk 大堂暖光 lobbyIn 峰值 lobbyCeil=1（线性值超 1，残差含 0.995 目标钳制）', displayLin: lobbyInDuskLin, input255: linTo255(lobbyInDuskLin) },
];

console.log(`曝光 = ${EXPOSURE}（OFFICE_DISPLAY_EXPOSURE，探针/编辑器主链）`);
for (const { label, displayLin, input255 } of cases) {
  const radiance = ofToScene(displayLin, EXPOSURE);
  const displayLinBack = forwardAces(radiance, EXPOSURE);
  const output255 = linTo255(displayLinBack).map((v) => Math.round(v * 100) / 100);
  const residual = output255.map((v, index) => Math.round((v - input255[index]) * 100) / 100);
  console.log(`\n${label}`);
  console.log(`  显示入 0–255 : [${input255.map((v) => v.toFixed(1)).join(', ')}]`);
  console.log(`  往返出 0–255 : [${output255.map((v) => v.toFixed(2)).join(', ')}]`);
  console.log(`  残差 (级)    : [${residual.map((v) => (v > 0 ? `+${v.toFixed(2)}` : v.toFixed(2))).join(', ')}]`);
}
