#!/usr/bin/env node
/**
 * scripts/bamboo-baseline.mjs —— BambooBaseline（竹族工程基线）常驻生成器 + 校验器
 * （T030.3 待裁决位⑦裁定——触发条件成立〔第三例立项〕→ 建生成器 / Visual Probe 不建）。
 *
 * 方法 = conifer 先例 scripts/conifer-baseline.mjs（常驻脚本 + npm script + 产物可提交）
 * + 竹族差异面：**从真实构建生成**——经 vite ssrLoadModule 加载 src 构建模块（零新增
 * 依赖：vite 为既有 devDependency），8 槽 × 四档 32 组合真实构建实测 → 基线行数值。
 * （vs conifer 内嵌数据表抄录——竹族数值面自构建派生，关闭「green 实测 → 手动誊写
 * JSON」人工双源面，030.1h harness 防双源漂移设计的补全。）
 *
 * 子命令（既有 moso/nigra 行冻结不重生成不覆写——数值行唯一生产 = 真实构建实测）：
 * - `generate [outDir]`（无 --member；= npm run bamboo:baseline）→ **校验模式**：
 *   在盘全部成员真实构建再生成 → 与基线 JSON 逐位对账（030.1h 双法收口先例——带沿
 *   精确锁面逐位 / 工程锁定带面带内）+ familyEnvelope 机械包络对账；一致打印 OK 不写盘；
 *   差异逐条列出 **exit 1**（缺陷信号上报非静默改写）。
 * - `generate --member <id> [outDir]` → **生产模式**：新成员行首产写盘（MEMBER_DEFS
 *   须有条目 + 几何模块就位——multiplex = T030.3 Step 3a 首产即验收）；成员已在盘 →
 *   转校验该成员并提示（冻结行不覆写）。
 * - `verify [outDir]` → generate 无 --member 的显式别名。
 *
 * 数值面派生规则（与 tests/support/procedural-tree/bambooFamilyHarness 断言语义同源）：
 * - triSweep：highBand/midBand = 8 槽实测 min/max（带沿精确锁）；low/canopy 跨槽恒值；
 *   metaTriangleCount = slot-0 High（与资产入口 meta.triangleCount 对账）。
 * - rngLedger：32 组合计数注入全组合恒等值（恒等破坏即拒绝产出）。
 * - whorlBand：8 槽 High 全秆盘数 min/max（specAnchor = 成员 Spec 事实自 MEMBER_DEFS
 *   内嵌，非构建派生——校验单源对账）。
 * - canopyChannel：slot-0 canopy 三值（total = culmLines + shellCards 守恒恒检）。
 * - bboxBand：8 槽 High bbox h/w 外沿取整（min floor2 / max ceil2——030.1/030.2 同则）。
 * - spanRatio：per-member 风格（'observed' = 实测带沿 floor6/ceil6〔030.2 nigra 先例〕；
 *   'engineered' = 工程锁定带〔030.1h moso 锁定值外沿留余量——校验走带内 ⑧ 语义非逐位〕）；
 *   familyEnvelope = 成员带 min–max 机械包络（生成器恒重算——spanRatio.rule 机械包络条款）。
 * - presets / dualCard：自资产入口 meta（presets 序 / presetSplitsGeometry 缺省）+
 *   入口 build 双卡 position 逐位恒等实测（观秆色卡 = 色层路由的构建侧承证）。
 *
 * 边界：数值零手写（全部自真实构建实测派生）；写盘仅新成员行插入 + familyEnvelope
 * 机械包络重算 + sources.taskRecords/notes 追记（既有行/预算行/记档面零触碰）；
 * 生成确定性（无时间戳）；vite dev server 进程用完即清（脚本内 close）。
 *
 * 用法：
 *   npm run bamboo:baseline                                        # 校验在盘成员（默认 docs/procedural-assets/baselines）
 *   node scripts/bamboo-baseline.mjs verify [outDir]               # 同上（显式别名）
 *   node scripts/bamboo-baseline.mjs generate --member multiplex   # 新成员行首产写盘
 *
 * 新成员接入（Step 3a 几何工程师）：在 MEMBER_DEFS 加一条（几何/入口模块路径 + 导出名
 * + taskRecord + spanRatioStyle + specAnchor 可选——multiplex 占位注释已留），随后
 * `npm run bamboo:baseline -- generate --member <id>`；行数值 = 生成器首产即验收
 * （T030.3 待裁决位 8「回填路径 = 生成回填」）。
 *
 * 测试：tests/scripts/bamboo-baseline.test.mjs（派生纯函数 + MEMBER_DEFS/在盘基线
 * 一致性 + 对账判别力——不跑真实构建；构建对账 = 本脚本校验模式本身）。
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const GENERATOR = 'scripts/bamboo-baseline.mjs';
const BASELINE_FILENAME = 'bamboo-engineering-baseline.json';
const DEFAULT_OUT_DIR = 'docs/procedural-assets/baselines';
const SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];
const TIERS = ['high', 'mid', 'low', 'canopy'];
/** bboxBand 外沿取整位数（030.1/030.2 同则：min 向下 / max 向上取整对账） */
const BBOX_DIGITS = 2;
/** spanRatio observed 风格带沿位数（030.2 nigra 先例：floor6/ceil6） */
const SPAN_DIGITS = 6;
/** bboxBand 容差（在盘两成员同值——工程常量） */
const BBOX_TOLERANCE = 0.005;
/** 四档面 span 比率键（y 三档共带 + xz 分档带——竹族四档面 vs herb 三档） */
const SPAN_ROW_KEYS = ['y', 'xzMid', 'xzLow', 'xzCanopy'];

export { BASELINE_FILENAME, BBOX_DIGITS, SPAN_DIGITS, BBOX_TOLERANCE, SLOTS };

// ═══════════════════════════════════════════════════════════════════
// 成员定义表（生成器单源——新成员接入 = 在此加一条 + generate --member <id>）
// ═══════════════════════════════════════════════════════════════════
// spanRatioStyle：
//   'observed'   = 成员行 = 实测带沿 floor6/ceil6（030.2 nigra 先例——校验逐位；
//                  generate 新成员唯一可产风格）
//   'engineered' = 成员行 = 工程锁定带（030.1h moso 锁定值外沿留余量——校验带内，
//                  bambooFamilyHarness ⑧ 语义；锁定带重锁 = 族级动作报主代理，
//                  生成器不产 engineered 行）
// specAnchor：whorlBand Spec 锚带（成员 Reference Spec 事实——非构建派生；null = 无
//   锚不写键〔nigra 先例——Spec Unknown 工程推导值不冒充现实锚〕）
const MEMBER_DEFS = {
  moso: {
    assetId: 'asset_bamboo_moso',
    geometryModule: '/src/runtime/procedural/tree/moso/mosoGeometry.ts',
    buildTierFn: 'buildMosoGeometry',
    buildCanopyFn: 'buildMosoCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/moso/mosoShapeProfile.ts',
    profilesKey: 'MOSO_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_moso.asset.ts',
    taskRecord: 'tasks/030.1-moso.md 完成记录',
    spanRatioStyle: 'engineered',
    specAnchor: [21, 43], // moso-reference.md §3 冠部枝盘差值域（Spec 终审锚带）
  },
  nigra: {
    assetId: 'asset_bamboo_nigra',
    geometryModule: '/src/runtime/procedural/tree/nigra/nigraGeometry.ts',
    buildTierFn: 'buildNigraGeometry',
    buildCanopyFn: 'buildNigraCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/nigra/nigraShapeProfile.ts',
    profilesKey: 'NIGRA_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_nigra.asset.ts',
    taskRecord: 'tasks/030.2-nigra.md 完成记录',
    spanRatioStyle: 'observed',
    specAnchor: null, // nigra-reference.md §2 Unknown——工程推导值不冒充现实锚（030.2 先例）
  },
  // ── T030.3 Step 3a 接入（2026-11-11——multiplex 生成回填首产，待裁决位⑦/⑧）──
  // 导出名已核对：buildMultiplexGeometry / buildMultiplexCanopyGeometry /
  // MULTIPLEX_SHAPE_PROFILES（multiplexGeometry.ts / multiplexShapeProfile.ts 实际导出）
  multiplex: {
    assetId: 'asset_bamboo_multiplex',
    geometryModule: '/src/runtime/procedural/tree/multiplex/multiplexGeometry.ts',
    buildTierFn: 'buildMultiplexGeometry',
    buildCanopyFn: 'buildMultiplexCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/multiplex/multiplexShapeProfile.ts',
    profilesKey: 'MULTIPLEX_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_multiplex.asset.ts',
    taskRecord: 'tasks/030.3-multiplex.md 完成记录',
    spanRatioStyle: 'observed', // 沿 030.2 nigra 实测带沿先例（待裁决位 3/8——伞形轮廓带异于散生两例）
    specAnchor: null, // multiplex-reference 消费摘要无枝盘数值直句（满秆枝叶低首盘文字锚——工程推导带 13–20 不冒充现实锚，nigra 无锚先例同判）
  },
  // ── T030.5 Step 3a 接入（2026-11-12——ventricosa 生成回填首产〔生成器第三例
  //    消费〕，Step 1 待裁决位 9：specAnchor = null——自然枝盘数 Unknown
  //    〔满秆低首盘文字锚工程推导 31 恒定不冒充现实锚〕，nigra 先例同判；
  //    **族内首例单卡成员**〔位 3——presets = ['default'] 单行：dualCard 行
  //    altPreset = null schema 适配，基线 dualCard.members 行单卡记档〕）──
  // 导出名已核对：buildVentricosaGeometry / buildVentricosaCanopyGeometry /
  // VENTRICOSA_SHAPE_PROFILES（ventricosaGeometry.ts / ventricosaShapeProfile.ts 实际导出）
  ventricosa: {
    assetId: 'asset_bamboo_ventricosa',
    geometryModule: '/src/runtime/procedural/tree/ventricosa/ventricosaGeometry.ts',
    buildTierFn: 'buildVentricosaGeometry',
    buildCanopyFn: 'buildVentricosaCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile.ts',
    profilesKey: 'VENTRICOSA_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_ventricosa.asset.ts',
    taskRecord: 'tasks/030.5-ventricosa.md 完成记录',
    spanRatioStyle: 'observed', // 沿 nigra/multiplex/propinqua 实测带沿先例（生成新成员唯一可产风格 :77-78）
    specAnchor: null, // ventricosa-reference §2 自然枝盘数 Unknown——涌现 31 恒定为工程推导值不冒充现实锚（nigra :107 先例同判，位 9）
  },
  // ── T030.4 Step 3a 接入（2026-11-12——propinqua 生成回填首产〔生成器第二例消费〕，
  //    待裁决位 7：specAnchor = null——全秆自然枝盘数 Spec §2 Unknown〔钩梢留枝
  //    10–12 档为管理保留下限口径 Single-source 不承重〕，nigra 先例同判）──
  // 导出名已核对：buildPropinquaGeometry / buildPropinquaCanopyGeometry /
  // PROPINQUA_SHAPE_PROFILES（propinquaGeometry.ts / propinquaShapeProfile.ts 实际导出）
  propinqua: {
    assetId: 'asset_bamboo_propinqua',
    geometryModule: '/src/runtime/procedural/tree/propinqua/propinquaGeometry.ts',
    buildTierFn: 'buildPropinquaGeometry',
    buildCanopyFn: 'buildPropinquaCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/propinqua/propinquaShapeProfile.ts',
    profilesKey: 'PROPINQUA_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_propinqua.asset.ts',
    taskRecord: 'tasks/030.4-propinqua.md 完成记录',
    spanRatioStyle: 'observed', // 沿 nigra/multiplex 实测带沿先例（生成新成员唯一可产风格 :77-78）
    specAnchor: null, // propinqua-reference §2 全秆节数 Unknown——涌现带 17–20 为工程推导值不冒充现实锚（nigra :107 先例同判，位 7）
  },
  // ── T030.6 Step 3a 接入（2026-11-13——fortunei 生成回填首产〔生成器第四例
  //    消费〕，Step 1 待裁决位 9：specAnchor = null——自然枝盘数 Unknown
  //    〔满秆叶幕低首盘 §3 照片双问文字锚工程推导 19–20 不冒充现实锚〕，
  //    nigra/multiplex/ventricosa/propinqua 先例同判；**双卡回归行**
  //    〔ventricosa 单卡后回归——presets = ['default', 'striped'] 观叶条纹
  //    色层路由卡，dualCard 行 altPreset 非 null〕〕──
  // 导出名已核对：buildFortuneiGeometry / buildFortuneiCanopyGeometry /
  // FORTUNEI_SHAPE_PROFILES（fortuneiGeometry.ts / fortuneiShapeProfile.ts 实际导出）
  fortunei: {
    assetId: 'asset_bamboo_fortunei',
    geometryModule: '/src/runtime/procedural/tree/fortunei/fortuneiGeometry.ts',
    buildTierFn: 'buildFortuneiGeometry',
    buildCanopyFn: 'buildFortuneiCanopyGeometry',
    profileModule: '/src/runtime/procedural/tree/fortunei/fortuneiShapeProfile.ts',
    profilesKey: 'FORTUNEI_SHAPE_PROFILES',
    entryModule: '/src/runtime/procedural/assets/asset_bamboo_fortunei.asset.ts',
    taskRecord: 'tasks/030.6-fortunei.md 完成记录',
    spanRatioStyle: 'observed', // 沿 nigra/multiplex/propinqua/ventricosa 实测带沿先例（生成新成员唯一可产风格）
    specAnchor: null, // fortunei-reference §2 节间数值 Unknown + 自然枝盘数 Unknown——涌现带 19–20 为工程推导值不冒充现实锚（nigra 先例同判，位 9）
  },
};
export { MEMBER_DEFS };

// ═══════════════════════════════════════════════════════════════════
// 数值派生纯函数（供 tests/scripts/bamboo-baseline.test.mjs 单测；零构建依赖）
// ═══════════════════════════════════════════════════════════════════

/** 向下取整到指定位数（外沿取整锁——min 侧） */
export function floorTo(x, digits) {
  return Math.floor(x * 10 ** digits) / 10 ** digits;
}

/** 向上取整到指定位数（外沿取整锁——max 侧） */
export function ceilTo(x, digits) {
  return Math.ceil(x * 10 ** digits) / 10 ** digits;
}

/** 由成员值推导数值带（min–max 机械派生——conifer bandOf 同则） */
export function bandOf(values) {
  const nums = values.filter((v) => typeof v === 'number');
  if (nums.length === 0) throw new Error('[bamboo-baseline] bandOf 空数值集');
  return [Math.min(...nums), Math.max(...nums)];
}

/** 跨槽恒等断言（Low/Canopy 恒值 / rng 全组合恒等——违约即拒绝产出） */
export function assertAllEqual(values, what) {
  const first = values[0];
  if (!values.every((v) => v === first)) {
    throw new Error(`[bamboo-baseline] ${what} 应恒等（实测 ${values.join(', ')}——结构计数派生恒值破坏，拒绝产出基线行）`);
  }
  return first;
}

/**
 * 实测数据形态（measureMember 产出——构建宿主层与派生纯函数的接口）：
 * - totals：8 键（'0'..'7'）× { high, mid, low, canopy }（stats.totalTriangles）
 * - rngCalls：32 键（`${slot}/${tier}`）计数注入实测
 * - whorlCounts：8 槽 High 全秆盘数展平
 * - ratios：8 键 × { yMid, yLow, yCanopy, xzMid, xzLow, xzCanopy }（各档 span / High span）
 * - bboxHigh：8 键 × { h, w }（High 档包围盒）
 * - canopy：slot-0 canopy 三值（total/culumLines/shellCards）
 * - entry：入口 meta（triangleCount / presets 对象序 / presetSplitsGeometry）
 * - dualCard：{ positionsIdentical }（入口 build 双卡 position 逐位对比）
 */

/** triSweep 行派生（恒值断言 + meta = slot-0 High 对账） */
export function deriveTriRow(measured) {
  const highs = SLOTS.map((s) => measured.totals[String(s)].high);
  const mids = SLOTS.map((s) => measured.totals[String(s)].mid);
  const lowConstant = assertAllEqual(SLOTS.map((s) => measured.totals[String(s)].low), 'Low 总面跨槽');
  const canopyConstant = assertAllEqual(SLOTS.map((s) => measured.totals[String(s)].canopy), 'Canopy 总面跨槽');
  const slot0High = measured.totals['0'].high;
  if (measured.entry.triangleCount !== slot0High) {
    throw new Error(`[bamboo-baseline] 入口 meta.triangleCount ${measured.entry.triangleCount} ≠ slot-0 High 实测 ${slot0High}（多档起声明面取细模档——lod-spec §7；入口声明与构建失配拒绝产出）`);
  }
  return {
    highBand: bandOf(highs),
    midBand: bandOf(mids),
    lowConstant,
    canopyConstant,
    metaTriangleCount: measured.entry.triangleCount,
    metaEqualsSlot0High: true,
  };
}

/** rngLedger 行派生（32 组合全恒等后取值） */
export function deriveRngRow(measured) {
  const entries = Object.entries(measured.rngCalls);
  if (entries.length === 0) throw new Error('[bamboo-baseline] rng 计数表应非空');
  return { rngConstantAcrossCombos: assertAllEqual(entries.map(([, v]) => v), 'rng 消费计数全组合（32 组合）') };
}

/** whorlBand 行派生（band = min/max；specAnchor 由 MEMBER_DEFS 承载不在此） */
export function deriveWhorlRow(measured) {
  if (measured.whorlCounts.length === 0) throw new Error('[bamboo-baseline] 枝盘数列表应非空');
  for (const n of measured.whorlCounts) {
    if (!Number.isInteger(n) || n < 0) throw new Error(`[bamboo-baseline] 枝盘数 ${n} 应为非负整数（结构性涌现破坏）`);
  }
  return { band: bandOf(measured.whorlCounts) };
}

/** canopyChannel 行派生（守恒恒检） */
export function deriveCanopyRow(measured) {
  const { total, culmLines, shellCards } = measured.canopy;
  if (total !== culmLines + shellCards) {
    throw new Error(`[bamboo-baseline] canopy 通道账目不守恒：total ${total} ≠ culmLines ${culmLines} + shellCards ${shellCards}（拒绝产出）`);
  }
  return { total, culmLines, shellCards };
}

/** bboxBand 行派生（外沿取整锁：min floor2 / max ceil2——与入口 proceduralProfile 同数对账） */
export function deriveBboxRow(measured) {
  const hs = SLOTS.map((s) => measured.bboxHigh[String(s)].h);
  const ws = SLOTS.map((s) => measured.bboxHigh[String(s)].w);
  return {
    heightBand: [floorTo(Math.min(...hs), BBOX_DIGITS), ceilTo(Math.max(...hs), BBOX_DIGITS)],
    widthBand: [floorTo(Math.min(...ws), BBOX_DIGITS), ceilTo(Math.max(...ws), BBOX_DIGITS)],
    tolerance: BBOX_TOLERANCE,
  };
}

/** 展平实测比率为四带数值集（y 三档共带 24 值 + xz 分档带 8 值 each） */
function flattenRatios(measured) {
  const ys = [];
  const byKey = { xzMid: [], xzLow: [], xzCanopy: [] };
  for (const s of SLOTS) {
    const r = measured.ratios[String(s)];
    ys.push(r.yMid, r.yLow, r.yCanopy);
    byKey.xzMid.push(r.xzMid);
    byKey.xzLow.push(r.xzLow);
    byKey.xzCanopy.push(r.xzCanopy);
  }
  return { ys, byKey };
}

/**
 * spanRatio observed 风格行派生（实测带沿 floor6/ceil6——030.2 nigra 先例）：
 * y 比 = mid/low/canopy 三档共带；xz 比分档带。
 */
export function deriveSpanRowObserved(measured) {
  const { ys, byKey } = flattenRatios(measured);
  const row = {
    y: [floorTo(Math.min(...ys), SPAN_DIGITS), ceilTo(Math.max(...ys), SPAN_DIGITS)],
  };
  for (const key of ['xzMid', 'xzLow', 'xzCanopy']) {
    const vals = byKey[key];
    row[key] = [floorTo(Math.min(...vals), SPAN_DIGITS), ceilTo(Math.max(...vals), SPAN_DIGITS)];
  }
  return row;
}

/** familyEnvelope 机械包络（成员带 min–max——spanRatio.rule 机械包络条款） */
export function envelopeOf(memberSpanRows) {
  const rows = Object.values(memberSpanRows);
  if (rows.length === 0) throw new Error('[bamboo-baseline] 包络成员行应非空');
  const envelope = {};
  for (const key of SPAN_ROW_KEYS) {
    envelope[key] = [Math.min(...rows.map((r) => r[key][0])), Math.max(...rows.map((r) => r[key][1]))];
  }
  return envelope;
}

/** presets 行派生（id 序 + default 居首断言） */
export function derivePresetsRow(measured) {
  const ids = measured.entry.presets.map((p) => p.id);
  if (ids.length === 0 || ids[0] !== 'default') {
    throw new Error(`[bamboo-baseline] presets 声明 [${ids.join(', ')}] 应非空且 default 居首（D44——拒绝产出）`);
  }
  return ids;
}

/** dualCard 行派生（观秆色卡结构性保证——双卡几何恒等违约即拒绝产出；
 *  **单卡成员适配（T030.5 ventricosa 首例——Step 1 位 3/位 9 schema 记档）**：
 *  presets 单行〔仅 default〕⇒ altPreset = null + 恒等面由「preset 维零
 *  profile 字段 + 几何函数零 preset 参」结构性承担，不做双卡构建对比） */
export function deriveDualRow(measured) {
  if (measured.entry.presetSplitsGeometry !== undefined) {
    throw new Error('[bamboo-baseline] 入口 meta.presetSplitsGeometry 应不声明（缺省 = 色不进几何——D44 #3；观秆色卡声明即违约）');
  }
  const alt = measured.entry.presets[1];
  if (!alt) {
    // 单卡成员（族内首例 ventricosa）：无第二卡——双卡恒等面不适用，
    // positionsIdentical 由 measureMember 单卡路径恒置 true（几何零 preset 参）
    if (!measured.dualCard.positionsIdentical) {
      throw new Error('[bamboo-baseline] 单卡成员 positionsIdentical 应恒 true（几何零 preset 参——内部不变量破坏）');
    }
    return {
      altPreset: null,
      geometryIdenticalAcrossPresets: true,
      presetSplitsGeometryUndeclared: true,
    };
  }
  if (!measured.dualCard.positionsIdentical) {
    throw new Error('[bamboo-baseline] 入口双卡 position 应逐位恒等（观秆色卡 = 色层路由——几何差分即伪色层路由，拒绝产出）');
  }
  return {
    altPreset: alt.id,
    geometryIdenticalAcrossPresets: true,
    presetSplitsGeometryUndeclared: true,
  };
}

/** 全行派生（一成员一次产出——measured 见上方形态注） */
export function deriveRows(measured) {
  return {
    triSweep: deriveTriRow(measured),
    rngLedger: deriveRngRow(measured),
    whorlBand: deriveWhorlRow(measured),
    canopyChannel: deriveCanopyRow(measured),
    bboxBand: deriveBboxRow(measured),
    spanRatioObserved: deriveSpanRowObserved(measured),
    presets: derivePresetsRow(measured),
    dualCard: deriveDualRow(measured),
  };
}

// ═══════════════════════════════════════════════════════════════════
// 校验对账（派生行 vs 在盘基线——逐位面 / 带内面 / 单源面）
// ═══════════════════════════════════════════════════════════════════

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

/**
 * 单成员对账（kind：'exact' = 逐位对账〔带沿精确锁/恒值/声明面〕；'in-band' = 带内
 * 校验〔工程锁定带——harness ⑧ 语义〕；'single-source' = 内嵌单源对账〔Spec 锚〕）。
 * memberId = 基线成员 id；返回差异描述数组（空 = 全一致）。
 */
export function collectMemberDiffs(def, memberId, measured, rows, onDisk) {
  const diffs = [];
  const push = (field, kind, onDiskValue, measuredValue, note = '') => {
    if (kind === 'in-band') {
      const [lo, hi] = onDiskValue;
      const ok = measuredValue.every((v) => v >= lo && v <= hi);
      if (!ok) diffs.push({ field, kind, onDisk: onDiskValue, measured: bandOf(measuredValue), note });
    } else if (!sameJson(onDiskValue, measuredValue)) {
      diffs.push({ field, kind, onDisk: onDiskValue, measured: measuredValue, note });
    }
  };

  const tri = onDisk.triSweep.members[memberId];
  push('triSweep.highBand', 'exact', tri.highBand, rows.triSweep.highBand, '带沿精确锁（min/max 逐位）');
  push('triSweep.midBand', 'exact', tri.midBand, rows.triSweep.midBand, '带沿精确锁');
  push('triSweep.lowConstant', 'exact', tri.lowConstant, rows.triSweep.lowConstant, '跨槽恒值');
  push('triSweep.canopyConstant', 'exact', tri.canopyConstant, rows.triSweep.canopyConstant, '跨槽恒值');
  push('triSweep.metaTriangleCount', 'exact', tri.metaTriangleCount, rows.triSweep.metaTriangleCount, '= slot-0 High（lod-spec §7）');
  if (tri.metaEqualsSlot0High !== rows.triSweep.metaEqualsSlot0High) {
    diffs.push({ field: 'triSweep.metaEqualsSlot0High', kind: 'exact', onDisk: tri.metaEqualsSlot0High, measured: rows.triSweep.metaEqualsSlot0High });
  }
  push('rngLedger.rngConstantAcrossCombos', 'exact', onDisk.rngLedger.members[memberId].rngConstantAcrossCombos, rows.rngLedger.rngConstantAcrossCombos, '全组合恒等值');

  const whorl = onDisk.whorlBand.members[memberId];
  push('whorlBand.band', 'exact', whorl.band, rows.whorlBand.band, '涌现带 = 实测 min/max');
  if (def.specAnchor === null) {
    if (whorl.specAnchor !== undefined) {
      diffs.push({ field: 'whorlBand.specAnchor', kind: 'single-source', onDisk: whorl.specAnchor, measured: null, note: 'MEMBER_DEFS 声明无锚但基线有键' });
    }
  } else if (!sameJson(whorl.specAnchor ?? null, def.specAnchor)) {
    diffs.push({ field: 'whorlBand.specAnchor', kind: 'single-source', onDisk: whorl.specAnchor ?? null, measured: def.specAnchor, note: 'MEMBER_DEFS 内嵌 Spec 锚与基线失配' });
  }

  push('canopyChannel', 'exact', onDisk.canopyChannel.members[memberId], rows.canopyChannel, '三值锁（total/culumLines/shellCards）');
  const bbox = onDisk.bboxBand.members[memberId];
  push('bboxBand.heightBand', 'exact', bbox.heightBand, rows.bboxBand.heightBand, '外沿取整锁（floor2/ceil2）');
  push('bboxBand.widthBand', 'exact', bbox.widthBand, rows.bboxBand.widthBand, '外沿取整锁');
  if (bbox.tolerance !== BBOX_TOLERANCE) {
    diffs.push({ field: 'bboxBand.tolerance', kind: 'exact', onDisk: bbox.tolerance, measured: BBOX_TOLERANCE, note: '工程常量' });
  }

  const span = onDisk.spanRatio.members[memberId];
  if (def.spanRatioStyle === 'observed') {
    push('spanRatio.y', 'exact', span.y, rows.spanRatioObserved.y, '实测带沿 floor6/ceil6（observed 风格）');
    push('spanRatio.xzMid', 'exact', span.xzMid, rows.spanRatioObserved.xzMid, 'observed');
    push('spanRatio.xzLow', 'exact', span.xzLow, rows.spanRatioObserved.xzLow, 'observed');
    push('spanRatio.xzCanopy', 'exact', span.xzCanopy, rows.spanRatioObserved.xzCanopy, 'observed');
  } else {
    // engineered 风格：成员行 = 工程锁定带（外沿留余量非实测沿）→ 实测比率全集带内校验
    const { ys, byKey } = flattenRatios(measured);
    push('spanRatio.y', 'in-band', span.y, ys, '工程锁定带带内校验（engineered 风格——harness ⑧ 语义）');
    push('spanRatio.xzMid', 'in-band', span.xzMid, byKey.xzMid, 'engineered');
    push('spanRatio.xzLow', 'in-band', span.xzLow, byKey.xzLow, 'engineered');
    push('spanRatio.xzCanopy', 'in-band', span.xzCanopy, byKey.xzCanopy, 'engineered');
  }

  push('presets', 'exact', onDisk.presets.members[memberId], rows.presets, '入口 meta.presets id 序');
  push('dualCard', 'exact', onDisk.dualCard.members[memberId], rows.dualCard, 'altPreset/几何恒等/不声明三字段');
  return diffs;
}

/** familyEnvelope 对账（机械包络重算 vs 在盘——逐位） */
export function collectEnvelopeDiff(onDisk) {
  const recomputed = envelopeOf(onDisk.spanRatio.members);
  return sameJson(recomputed, onDisk.spanRatio.familyEnvelope)
    ? []
    : [{ field: 'spanRatio.familyEnvelope', kind: 'exact', onDisk: onDisk.spanRatio.familyEnvelope, measured: recomputed, note: '成员带机械包络（spanRatio.rule 条款）' }];
}

// ═══════════════════════════════════════════════════════════════════
// 构建宿主（vite ssrLoadModule——零新增依赖，dev server 用完即清）
// ═══════════════════════════════════════════════════════════════════

async function createBuildHost(root) {
  const { createServer } = await import('vite');
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    server: { middlewareMode: true },
    optimizeDeps: { noDiscovery: true },
  });
  return server;
}

/**
 * 单成员真实构建实测（8 槽 × 四档 32 组合 + rng 计数注入 + 入口 meta/双卡）：
 * 构建缓存 32 组合单次复用（totals/bbox/ratios/whorl/canopy 共用——mosoLod tierBuild
 * 同则）；结束统一 dispose。
 */
async function measureMember(server, memberId) {
  const def = MEMBER_DEFS[memberId];
  if (!def) {
    throw new Error(`[bamboo-baseline] 未知成员 id: ${memberId}（可用：${Object.keys(MEMBER_DEFS).join(', ')}——新成员接入见 MEMBER_DEFS 注释位）`);
  }
  for (const p of [def.geometryModule, def.profileModule, def.entryModule]) {
    if (!existsSync(join(server.config.root, p))) {
      throw new Error(`[bamboo-baseline] 成员 ${memberId} 模块未就位：${p}（几何/入口交付后重试——接入步骤见 MEMBER_DEFS 注释位）`);
    }
  }
  const randomMod = await server.ssrLoadModule('/src/core/random.ts');
  const domainMod = await server.ssrLoadModule('/src/domain/assets/index.ts');
  const geomMod = await server.ssrLoadModule(def.geometryModule);
  const profileMod = await server.ssrLoadModule(def.profileModule);
  const entryMod = await server.ssrLoadModule(def.entryModule);
  const mulberry32 = randomMod.mulberry32;
  const morphSeedOf = domainMod.morphSeedOf;
  const buildTier = geomMod[def.buildTierFn];
  const buildCanopy = geomMod[def.buildCanopyFn];
  const profiles = profileMod[def.profilesKey];
  const profilesFor = (slot) => profiles[Math.min(slot, profiles.length - 1)];

  const built = [];
  const cache = new Map();
  const tierBuild = (slot, tier) => {
    const key = `${slot}/${tier}`;
    let r = cache.get(key);
    if (!r) {
      const profile = profilesFor(slot);
      r = tier === 'canopy'
        ? buildCanopy(mulberry32(morphSeedOf(def.assetId, slot)), profile)
        : buildTier(mulberry32(morphSeedOf(def.assetId, slot)), profile, tier);
      cache.set(key, r);
      built.push(r);
    }
    return r;
  };

  try {
    // ── totals + bbox/ratios（32 组合缓存复用）──
    const totals = {};
    const ratios = {};
    const bboxHigh = {};
    const whorlCounts = [];
    for (const slot of SLOTS) {
      const spans = {};
      for (const tier of TIERS) {
        const r = tierBuild(slot, tier);
        r.geometry.computeBoundingBox();
        const box = r.geometry.boundingBox;
        spans[tier] = { y: box.max.y - box.min.y, xz: Math.max(box.max.x - box.min.x, box.max.z - box.min.z) };
      }
      const row = {};
      for (const tier of TIERS) row[tier] = tierBuild(slot, tier).stats.totalTriangles;
      totals[String(slot)] = row;
      ratios[String(slot)] = {
        yMid: spans.mid.y / spans.high.y,
        yLow: spans.low.y / spans.high.y,
        yCanopy: spans.canopy.y / spans.high.y,
        xzMid: spans.mid.xz / spans.high.xz,
        xzLow: spans.low.xz / spans.high.xz,
        xzCanopy: spans.canopy.xz / spans.high.xz,
      };
      const high = tierBuild(slot, 'high');
      high.geometry.computeBoundingBox();
      const hb = high.geometry.boundingBox;
      bboxHigh[String(slot)] = { h: hb.max.y - hb.min.y, w: Math.max(hb.max.x - hb.min.x, hb.max.z - hb.min.z) };
      for (const culm of high.stats.culms) whorlCounts.push(culm.whorlCount);
    }

    // ── rng 32 组合计数注入（独立流——mosoLod countingRng 同则）──
    const rngCalls = {};
    for (const slot of SLOTS) {
      for (const tier of TIERS) {
        const stream = mulberry32(morphSeedOf(def.assetId, slot));
        let n = 0;
        const rng = () => (n++, stream());
        const profile = profilesFor(slot);
        if (tier === 'canopy') buildCanopy(rng, profile);
        else buildTier(rng, profile, tier);
        rngCalls[`${slot}/${tier}`] = n;
      }
    }

    // ── canopy 通道三值（slot-0 canopy——跨槽恒值由 deriveTriRow.canopyConstant 承证）──
    const slot0Canopy = tierBuild(0, 'canopy').stats;
    const canopy = { total: slot0Canopy.totalTriangles, culmLines: slot0Canopy.culmTriangles, shellCards: slot0Canopy.cardTriangles };

    // ── 入口 meta + 双卡几何恒等实测（入口 build 双 preset position 逐位对比）──
    const entry = {
      triangleCount: entryMod.meta.triangleCount,
      presets: entryMod.meta.presets,
      presetSplitsGeometry: entryMod.meta.presetSplitsGeometry,
    };
    const altPreset = entry.presets[1]?.id;
    // 单卡成员（T030.5 ventricosa 首例——presets 单行）：不做双卡构建对比，
    // positionsIdentical 恒 true（几何函数零 preset 参的结构性承担）
    let positionsIdentical = true;
    const sources = [];
    if (altPreset) {
      const srcA = entryMod.build({ preset: 'default' });
      const srcB = entryMod.build({ preset: altPreset });
      sources.push(srcA, srcB);
      const posA = srcA.geometry.getAttribute('position').array;
      const posB = srcB.geometry.getAttribute('position').array;
      positionsIdentical = posA.length === posB.length;
      if (positionsIdentical) {
        for (let i = 0; i < posA.length; i++) {
          if (posA[i] !== posB[i]) {
            positionsIdentical = false;
            break;
          }
        }
      }
    } else {
      sources.push(entryMod.build({ preset: 'default' }));
    }
    for (const src of sources) {
      src.geometry.dispose();
      for (const m of src.material) m.dispose();
      src.customDepthMaterial.dispose();
    }

    return { totals, rngCalls, whorlCounts, ratios, bboxHigh, canopy, entry, dualCard: { positionsIdentical } };
  } finally {
    for (const { geometry } of built.splice(0)) geometry.dispose();
  }
}

// ═══════════════════════════════════════════════════════════════════
// 模式实现（校验 / 生产）
// ═══════════════════════════════════════════════════════════════════

function loadOnDiskBaseline(outDir) {
  const path = join(outDir, BASELINE_FILENAME);
  if (!existsSync(path)) throw new Error(`[bamboo-baseline] 在盘基线缺失：${path}`);
  return JSON.parse(readFileSync(path, 'utf8'));
}

function formatDiff(d) {
  return `  ✗ ${d.field}（${d.kind}）：在盘 ${JSON.stringify(d.onDisk)} ↔ 实测 ${JSON.stringify(d.measured)}${d.note ? `——${d.note}` : ''}`;
}

/** 校验模式：真实构建在盘成员 → 逐位/带内对账（不写盘；差异 exit 1 上报） */
async function verifyBaseline(server, outDir, onlyMember = null) {
  const onDisk = loadOnDiskBaseline(outDir);
  const targets = onlyMember ? [onlyMember] : onDisk.members;
  let allDiffs = [];
  for (const memberId of targets) {
    const def = MEMBER_DEFS[memberId];
    if (!def) {
      const diff = { field: `MEMBER_DEFS.${memberId}`, kind: 'single-source', onDisk: '（在盘成员）', measured: '（生成器无条目）', note: '生成器成员定义表缺条目——新成员接入见 MEMBER_DEFS 注释位' };
      console.error(formatDiff(diff));
      allDiffs.push(diff);
      continue;
    }
    const measured = await measureMember(server, memberId);
    const rows = deriveRows(measured);
    const diffs = collectMemberDiffs(def, memberId, measured, rows, onDisk);
    const face = def.spanRatioStyle === 'observed' ? '全字段逐位（observed）' : '逐位 + spanRatio 带内（engineered 锁定带）';
    console.log(`[bamboo-baseline] ${memberId}：${diffs.length === 0 ? `✓ 一致（${face}）` : `✗ ${diffs.length} 项差异`}`);
    for (const d of diffs) console.error(formatDiff(d));
    allDiffs = allDiffs.concat(diffs);
  }
  if (!onlyMember) {
    for (const d of collectEnvelopeDiff(onDisk)) {
      console.error(formatDiff(d));
      allDiffs.push(d);
    }
  }
  if (allDiffs.length > 0) {
    console.error(`[bamboo-baseline] 校验失败：${allDiffs.length} 项差异（缺陷信号上报非静默改写——既有行冻结；差异归因 = 代码漂移或基线腐化，报主代理裁定）`);
    process.exitCode = 1;
  } else {
    console.log(`[bamboo-baseline] OK：${targets.join(', ')} 真实构建再生成 ↔ 在盘基线数值一致（030.1h 双法收口先例——校验不写盘）`);
  }
}

/** 生产模式：新成员行首产写盘（members 追加 + 各表插行 + familyEnvelope 重算 + 记档追记） */
async function generateMemberRow(server, outDir, memberId) {
  const onDisk = loadOnDiskBaseline(outDir);
  if (onDisk.members.includes(memberId)) {
    console.log(`[bamboo-baseline] 成员 ${memberId} 已在盘——冻结不覆写（待裁决位⑦），转校验模式：`);
    return verifyBaseline(server, outDir, memberId);
  }
  const def = MEMBER_DEFS[memberId];
  if (!def) {
    throw new Error(`[bamboo-baseline] 新成员 ${memberId} 无 MEMBER_DEFS 条目——接入步骤：①几何四件式 + 资产入口交付（Step 3a）②MEMBER_DEFS 加条目（multiplex 占位注释已留，导出名以实际为准）③npm run bamboo:baseline -- generate --member ${memberId}`);
  }
  if (def.spanRatioStyle !== 'observed') {
    throw new Error(`[bamboo-baseline] 成员 ${memberId} spanRatioStyle = '${def.spanRatioStyle}'：工程锁定带须主代理裁定锁值（族级动作），生成器仅产 observed 实测带沿行`);
  }
  const measured = await measureMember(server, memberId);
  const rows = deriveRows(measured);

  const next = JSON.parse(JSON.stringify(onDisk));
  next.members.push(memberId);
  next.triSweep.members[memberId] = rows.triSweep;
  next.rngLedger.members[memberId] = rows.rngLedger;
  next.whorlBand.members[memberId] = { band: rows.whorlBand.band };
  if (def.specAnchor !== null) next.whorlBand.members[memberId].specAnchor = [...def.specAnchor];
  next.canopyChannel.members[memberId] = rows.canopyChannel;
  next.bboxBand.members[memberId] = rows.bboxBand;
  next.spanRatio.members[memberId] = rows.spanRatioObserved;
  next.dualCard.members[memberId] = rows.dualCard;
  next.presets.members[memberId] = rows.presets;
  // familyEnvelope 机械包络重算（含新成员带——spanRatio.rule 条款）
  next.spanRatio.familyEnvelope = envelopeOf(next.spanRatio.members);
  // 记档追记（数值行生产路径 + 任务书锚——无时间戳确定性）
  next.sources.taskRecords[memberId] = def.taskRecord;
  next.notes.push({
    id: `note-${memberId}-row-generator-backfill`,
    fact: `${memberId} 成员行生成回填（常驻生成器首产）`,
    detail: `scripts/bamboo-baseline.mjs generate --member ${memberId}——8 槽 × 四档 32 组合真实构建实测派生（vite ssrLoadModule 宿主零新增依赖）；关闭「green 实测 → 手动誊写 JSON」人工双源面（T030.3 待裁决位⑦）；既有行冻结不覆写，校验模式对账差异 = 缺陷信号上报；spanRatio 行 = 实测带沿 floor6/ceil6（observed 风格沿 030.2 nigra 先例）；familyEnvelope 随成员带机械包络重算`,
  });

  const outPath = join(outDir, BASELINE_FILENAME);
  writeFileSync(outPath, `${JSON.stringify(next, null, 2)}\n`);
  // 写盘回读对账（写盘行 === 派生行——序列化自证）
  const reread = JSON.parse(readFileSync(outPath, 'utf8'));
  const checks = {
    triSweep: rows.triSweep,
    rngLedger: rows.rngLedger,
    canopyChannel: rows.canopyChannel,
    bboxBand: rows.bboxBand,
    spanRatio: rows.spanRatioObserved,
    dualCard: rows.dualCard,
  };
  for (const [block, row] of Object.entries(checks)) {
    if (!sameJson(reread[block].members[memberId], row)) {
      throw new Error(`[bamboo-baseline] 写盘回读对账失败：${block}.members.${memberId}`);
    }
  }
  if (!sameJson(reread.presets.members[memberId], rows.presets) || !sameJson(reread.whorlBand.members[memberId].band, rows.whorlBand.band)) {
    throw new Error(`[bamboo-baseline] 写盘回读对账失败：presets/whorlBand.members.${memberId}`);
  }
  console.log(`[bamboo-baseline] OK：${memberId} 行首产写盘 → ${outPath}`);
  console.log(`  triSweep High ${rows.triSweep.highBand.join('–')} / Mid ${rows.triSweep.midBand.join('–')} / Low 恒 ${rows.triSweep.lowConstant} / Canopy 恒 ${rows.triSweep.canopyConstant}（meta = ${rows.triSweep.metaTriangleCount}）`);
  console.log(`  rng ${rows.rngLedger.rngConstantAcrossCombos} ｜ 枝盘带 ${rows.whorlBand.band.join('–')} ｜ bbox h ${rows.bboxBand.heightBand.join('–')} / w ${rows.bboxBand.widthBand.join('–')} ｜ presets [${rows.presets.join(', ')}]`);
  console.log('  → 建议随收：npm run bamboo:baseline（全成员校验）+ 全量 npm test（harness 断言面）');
}

/** CLI 参数解析（纯函数——供单测） */
export function resolveAction(argv) {
  const args = [...argv];
  let cmd = args.shift();
  if (cmd !== undefined && cmd.startsWith('--')) {
    // flag 前置（如 `--member x` 直跑生产模式）——子命令缺省 generate
    args.unshift(cmd);
    cmd = undefined;
  }
  if (cmd !== undefined && cmd !== 'generate' && cmd !== 'verify') {
    throw new Error(`[bamboo-baseline] 未知子命令：${cmd}`);
  }
  let member = null;
  const positional = [];
  while (args.length > 0) {
    const a = args.shift();
    if (a === '--member') member = args.shift();
    else positional.push(a);
  }
  // generate --member <id> = 生产模式；generate（无 --member）/ verify = 校验模式
  const mode = cmd !== 'verify' && member ? 'generate' : 'verify';
  return { mode, member, outDir: positional[0] ?? null };
}

// ── CLI ────────────────────────────────────────────────────
const isMain = process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const { mode, member, outDir } = resolveAction(process.argv.slice(2));
  const targetDir = resolve(root, outDir ?? DEFAULT_OUT_DIR);
  const server = await createBuildHost(root);
  try {
    if (mode === 'generate') {
      await generateMemberRow(server, targetDir, member);
    } else {
      await verifyBaseline(server, targetDir);
    }
  } catch (err) {
    console.error(`[bamboo-baseline] 失败：${err instanceof Error ? err.message : String(err)}`);
    process.exitCode = 1;
  } finally {
    await server.close();
  }
}
