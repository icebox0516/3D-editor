/**
 * tests/scripts/conifer-baseline.test.mjs —— ConiferBaseline 生成器 + Diff 生成器测试
 * （T031 Step 2；参照 scan-assets.test.mjs 真实行为验证风格；纯 Node 无 three）。
 *
 * 覆盖（T031 Step 2 交付契约）：
 * - schema 完整性：5 成员齐全（T012.6 Step 4 kaizuka 升档后） + 必填字段域非空（tri 带 / 密度谱系双口径 / 卡尺度 / uv 帧域 /
 *   rng 账目 / Low 壳卡带 / 预算行 / meta=High）；crownProjection 槽位预留语义锁（空值是设计态）；
 * - 再生成一致性：运行生成器到临时目录，与在盘产物逐位相等（产物可再生的机器证明）；
 * - Diff 生成器对成员自比输出零差异（bungeana 基线数据作输入 → 全命中报告）；
 * - Diff 判别力：超带值 / 违规范值 / 新维度键被正确捕获（防「恒命中」假绿）。
 * 边界：生成完全确定（无时间戳）；测后清理临时目录；不触 src/** 与 tests/runtime/**。
 */
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import {
  PRODUCT_ENG_JSON,
  PRODUCT_ENG_MD,
  PRODUCT_REALITY_MD,
  buildEngineeringBaseline,
  buildMemberInputFromBaseline,
  diffMember,
  generateBaseline,
} from '../../scripts/conifer-baseline.mjs';

const REPO_PRODUCTS_DIR = resolve(process.cwd(), 'docs/procedural-assets/baselines');

const MEMBER_IDS = ['cedrus', 'metasequoia', 'juniperus', 'bungeana', 'kaizuka']; // T012.6 Step 4 升档（2026-10-01）——与脚本内 MEMBER_IDS 同步维护
const tmpDirs = [];
afterAll(() => {
  for (const d of tmpDirs) rmSync(d, { recursive: true, force: true });
});

describe('scripts/conifer-baseline.mjs：schema 完整性', () => {
  const eng = buildEngineeringBaseline();

  it('5 成员齐全：triBands / 密度谱系 / Low 壳卡 / uv 帧域 / presets / 语言谱系逐块覆盖（kaizuka Step 4 升档入 members）', () => {
    expect(eng.members).toEqual(MEMBER_IDS);
    for (const block of [
      eng.triBands,
      eng.densitySpectrum.fixedWindowHistorical.members,
      eng.lowShellBand.members,
      eng.uvFrameDomains.members,
      eng.presets,
      eng.rngLedger.members,
      eng.cardScale.members,
      eng.slotAnchor,
      eng.familyLanguageIndex.leafLanguages,
      eng.familyLanguageIndex.barkLanguages,
    ]) {
      // 成员键齐全（块可另带 note/source 等元字段——只锁成员覆盖）
      const memberKeys = Object.keys(block).filter((k) => MEMBER_IDS.includes(k));
      expect(memberKeys.sort()).toEqual([...MEMBER_IDS].sort());
    }
  });

  it('tri 带：三档 band 均为二元数值区间且非退化，slot0 实数在 band 内，meta=High 逐位一致 ×5', () => {
    for (const id of MEMBER_IDS) {
      const t = eng.triBands[id];
      for (const tier of ['high', 'mid', 'low']) {
        const [lo, hi] = t.band[tier];
        expect(lo, `${id}.${tier}.band 下界`).toBeTypeOf('number');
        expect(hi, `${id}.${tier}.band 上界`).toBeTypeOf('number');
        expect(lo).toBeLessThanOrEqual(hi);
      }
      for (const tier of ['high', 'mid', 'low']) {
        const [lo, hi] = t.band[tier];
        expect(t.slot0[tier], `${id}.${tier} slot-0 实数应落 8 槽带内`).toBeGreaterThanOrEqual(lo);
        expect(t.slot0[tier]).toBeLessThanOrEqual(hi);
      }
      expect(t.meta).toBe(t.slot0.high); // meta = High 逐位一致（012.5 ④）
      expect(t.metaEqualsHigh).toBe(true);
      expect(t.source, `${id} tri 带来源锚`).toMatch(/tasks\/012\.\d|012\.5/);
    }
  });

  it('预算行 = lod-spec §5.2 conifer 行锁值', () => {
    expect(eng.budgetRow.high).toEqual({ min: null, max: 40000 });
    expect(eng.budgetRow.mid).toEqual({ min: 6000, max: 10000 });
    expect(eng.budgetRow.low).toEqual({ min: 1500, max: 3000 });
    expect(eng.budgetRow.canopy).toEqual({ min: null, max: 500 });
    expect(eng.budgetRow.source).toMatch(/lod-spec\.md/);
  });

  it('密度谱系双口径：固定窗五值带 22.8–45.2 且含全部成员（kaizuka 42.6）；树冠投影带五成员首采（T012.6 Step 4 #19——band [19.9, 52.4] 取绿判据命中四成员）', () => {
    const fixed = eng.densitySpectrum.fixedWindowHistorical;
    expect(fixed.members).toEqual({ cedrus: 33.0, metasequoia: 34.3, juniperus: 22.8, bungeana: 45.2, kaizuka: 42.6 });
    expect(fixed.band).toEqual([22.8, 45.2]);
    expect(fixed.caveat).toMatch(/体量/);

    const proj = eng.densitySpectrum.crownProjection;
    expect(proj.status).toBe('pilot-collected'); // T012.6 Step 4 龙柏试点五成员首采（012.5 #19 口径升级落点）
    expect(proj.members).toEqual({ cedrus: 0.3, metasequoia: 19.9, juniperus: 37.6, bungeana: 28.3, kaizuka: 52.4 });
    expect(proj.band).toEqual([19.9, 52.4]); // 绿判据命中四成员（cedrus 0.3 = 判据局限——note 记档）
    expect(proj.source).toMatch(/012\.6/);
  });

  it('卡尺度族带 + uv 帧域族规范 + 雪松 1.5 历史例外注 + rng 账目（水杉 null 记档）', () => {
    expect(eng.cardScale.familyBand).toEqual([0.24, 0.32]);
    expect(eng.uvFrameDomains.familyRule).toMatch(/从 1\.0 起/);
    expect(eng.uvFrameDomains.historicalException.member).toBe('cedrus');
    expect(eng.uvFrameDomains.historicalException.thresholds ?? eng.uvFrameDomains.members.cedrus.thresholds).toEqual([1.5]);
    // 其余三成员按族规范起步
    for (const id of ['metasequoia', 'juniperus', 'bungeana', 'kaizuka']) {
      expect(eng.uvFrameDomains.members[id].thresholds[0]).toBe(1.0);
    }
    expect(eng.rngLedger.members.cedrus.rngConstantAcrossLods).toBe(37764);
    expect(eng.rngLedger.members.juniperus.rngConstantAcrossLods).toBe(61045);
    expect(eng.rngLedger.members.bungeana.rngConstantAcrossLods).toBe(51863);
    expect(eng.rngLedger.members.metasequoia.rngConstantAcrossLods).toBeNull(); // 数值零发明——未记档不补测
    expect(eng.rngLedger.members.kaizuka.rngConstantAcrossLods).toBe(57666); // T012.6 Step 3a 实测（Step 4 升档入 members）
    expect(eng.rngLedger.members.kaizuka.barkFaceConstant).toBe(16918);
  });

  it('Low 壳卡带 = 五树 slot-0 Low 实测分布带 [2344, 2734]（012.5 #11 + T012.6 Step 4 五成员重锁——note-kaizuka-low-band-relock）', () => {
    expect(eng.lowShellBand.familyObservedBand).toEqual([2344, 2734]);
    expect(eng.lowShellBand.members).toEqual({ cedrus: 2418, metasequoia: 2482, juniperus: 2442, bungeana: 2734, kaizuka: 2344 });
  });

  it('canopy 恒 487 ×5；presets 声明与 012.5 ⑥ 一致（+ kaizuka 常绿单卡）', () => {
    expect(eng.canopyProxy.constant).toBe(487);
    expect(eng.canopyProxy.members).toEqual({ cedrus: 487, metasequoia: 487, juniperus: 487, bungeana: 487, kaizuka: 487 });
    expect(eng.presets.metasequoia).toEqual(['default', 'autumn']);
    for (const id of ['cedrus', 'juniperus', 'bungeana', 'kaizuka']) expect(eng.presets[id]).toEqual(['default']);
  });

  it('新成员裁定三条落位（#1 层数轴 / #8 同源推导 / #26 皮年龄轴）+ 冲突记档非空', () => {
    expect(eng.newMemberRulings).toHaveLength(3);
    expect(eng.newMemberRulings.map((r) => r.id).sort()).toEqual([
      'ruling-1-tier-axis',
      'ruling-26-bark-age-axis',
      'ruling-8-derived-anchors',
    ]);
    expect(eng.notes.length).toBeGreaterThanOrEqual(3);
    const ids = eng.notes.map((n) => n.id);
    expect(ids).toContain('note-metasequoia-density-34.2-vs-34.3');
  });

  it('第五成员龙柏（T012.6 轻轨试点首例）Step 4 升档后成员自洽：入 members（#19 双分母采集完成——canopyProxy 3c 实测 + densitySpectrum Step 4）+ triBands.kaizuka slot0 落 band 内 + meta = High + presets default 单卡 + cardScale ⊆ 族带 + Low 带重锁记档', () => {
    expect(eng.members).toContain('kaizuka'); // Step 4 升档（2026-10-01）——dormant 机制记档见 note-kaizuka-dormant-rows
    expect(eng.notes.map((n) => n.id)).toContain('note-kaizuka-dormant-rows');
    expect(eng.notes.map((n) => n.id)).toContain('note-kaizuka-low-band-relock');
    const t = eng.triBands.kaizuka;
    for (const tier of ['high', 'mid', 'low']) {
      const [lo, hi] = t.band[tier];
      expect(t.slot0[tier], `kaizuka.${tier} slot-0 实数应落 8 槽带内`).toBeGreaterThanOrEqual(lo);
      expect(t.slot0[tier]).toBeLessThanOrEqual(hi);
    }
    expect(t.meta).toBe(t.slot0.high); // meta = High 逐位一致（Step 3a 探针）
    expect(t.metaEqualsHigh).toBe(true);
    expect(t.source).toMatch(/012\.6/);
    expect(eng.presets.kaizuka).toEqual(['default']); // 常绿单卡（待裁决位 7）
    const card = eng.cardScale.members.kaizuka.value;
    expect(card[0]).toBeGreaterThanOrEqual(eng.cardScale.familyBand[0]);
    expect(card[1]).toBeLessThanOrEqual(eng.cardScale.familyBand[1]); // 族终值带直采起步
  });
});

describe('scripts/conifer-baseline.mjs：再生成一致性（产物可再生机器证明）', () => {
  it('临时目录再生成与在盘产物逐位相等（三产物）', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'conifer-baseline-'));
    tmpDirs.push(tmp);
    const files = generateBaseline(tmp);
    expect(files).toHaveLength(3);
    for (const name of [PRODUCT_REALITY_MD, PRODUCT_ENG_JSON, PRODUCT_ENG_MD]) {
      const inRepo = readFileSync(join(REPO_PRODUCTS_DIR, name), 'utf8');
      const regenerated = readFileSync(join(tmp, name), 'utf8');
      expect(regenerated, `${name} 再生成应与在盘产物逐位相等`).toBe(inRepo);
    }
  });

  it('同输入连续两次生成字节一致（确定性——无时间戳）', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'conifer-baseline-det-'));
    tmpDirs.push(tmp);
    generateBaseline(tmp);
    const first = readFileSync(join(tmp, PRODUCT_ENG_JSON), 'utf8');
    generateBaseline(tmp);
    expect(readFileSync(join(tmp, PRODUCT_ENG_JSON), 'utf8')).toBe(first);
  });
});

describe('scripts/conifer-baseline.mjs：Diff 生成器', () => {
  it('成员自比（bungeana 基线数据作输入）输出零差异——全命中报告', () => {
    const input = buildMemberInputFromBaseline('bungeana');
    expect(input.tri.slot0).toEqual({ high: 36752, mid: 7762, low: 2734 });
    const { report, summary } = diffMember(input);
    expect(summary.member).toBe('bungeana');
    expect(summary.checked).toBe(8);
    expect(summary.inBand).toBe(8);
    expect(summary.outOfBand).toBe(0);
    expect(summary.uncovered).toBe(0);
    expect(report).toContain('**全命中**：与族基线零冲突');
    expect(report).not.toContain('| **超带**');
  });

  it('五成员逐一自比：超带项 ⊆ 基线记档的历史例外（族基线自洽——无未记档冲突；kaizuka Step 4 升档后 Low 参考带 [2344,2734] 含其 slot-0——自比全命中）', () => {
    // 历史例外映射（与工程基线 notes / uvFrameDomains.historicalException 对应）：
    // cedrus uv 1.5（首例历史值维持不回改）/ metasequoia 卡尺度 0.18–0.30（早于族带 0.24–0.32 收敛）
    const expectedFindings = {
      cedrus: ['uv 帧域'],
      metasequoia: ['卡尺度'],
      juniperus: [],
      bungeana: [],
      kaizuka: [], // T012.6：零历史例外（帧域/卡尺度/密度/tri 全按族规范起步——轻轨正面考点）
    };
    for (const id of MEMBER_IDS) {
      const { summary, rows } = diffMember(buildMemberInputFromBaseline(id));
      expect(summary.uncovered, `${id} 自比不应有未覆盖维度`).toBe(0);
      const outDims = rows.filter((r) => r.verdict === '超带').map((r) => r.dimension);
      const allowed = expectedFindings[id];
      expect(outDims.length, `${id} 自比超带项 = ${JSON.stringify(outDims)}`).toBe(allowed.length);
      for (const dim of outDims) {
        expect(allowed.some((a) => dim.includes(a)), `${id} 超带项「${dim}」不在记档例外集`).toBe(true);
      }
    }
  });

  it('判别力：超带值 / 违规范值 / 新维度键均被捕获（防恒命中假绿）', () => {
    const { summary, rows } = diffMember({
      member: 'mutant-probe',
      tri: { slot0: { high: 45000, mid: 5500, low: 2734 } }, // High/Mid 超带、Low 命中
      density: { fixedWindowM25: 10.0 }, // 低于族谱系带
      cardScale: [0.15, 0.2], // 低于族终值带
      uvFrameThresholds: [1.5], // 违「从 1.0 起」规范
      barkMottleRatio: 0.5, // 新维度键
    });
    expect(summary.outOfBand).toBe(5);
    expect(summary.uncovered).toBe(1);
    expect(rows.find((r) => r.verdict === '基线未覆盖（新维度）').dimension).toContain('barkMottleRatio');
    // 密度超带须附体量口径 caveat（固定窗口径特性）
    expect(rows.find((r) => r.dimension.includes('密度谱系')).detail).toMatch(/体量/);
  });

  it('缺省维度不判定（字段全可选——新成员早期对账可用）', () => {
    const { summary } = diffMember({ member: 'early-stage', density: { fixedWindowM25: 30.0 } });
    expect(summary.checked).toBe(1);
    expect(summary.inBand).toBe(1);
  });
});
