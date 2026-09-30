#!/usr/bin/env node
/**
 * scripts/conifer-baseline.mjs —— ConiferBaseline（针叶乔木族基线）双产物生成器 + Diff 生成器（零外部依赖）。
 *
 * 职责（T031 Step 2，D46 #5）：
 * - 内嵌族基线数据表（双源分离：现实基线 = 4 成员 Reference Spec 现实事实；工程基线 = 工程数值——
 *   tri 带 / 密度谱系 / 卡尺度终值带 / rng 账目 / uv 帧域 / Low 壳卡带等，每数值带来源锚）；
 * - `generate` 子命令生成三份产物到 docs/procedural-assets/baselines/（生成完全确定、无时间戳、产物可提交）：
 *     · conifer-reality-baseline.md        —— 现实基线（人读 MD：4 成员 × 形态/尺度/叶语言/树皮/果账目 + Spec 锚）
 *     · conifer-engineering-baseline.json  —— 工程基线（机读 JSON——schema 稳定性优先，供 Diff / Step 3 共享
 *                                             Harness / tree.md Step 2 先验句消费）
 *     · conifer-engineering-baseline.md    —— 工程基线说明（字段语义 + 来源锚体系 + Diff 用法）
 * - `diff` 子命令 = 新成员数据（同 schema 单成员 JSON）vs 族基线差异报告，逐维度三类判定：
 *     命中带内 / 超带 / 基线未覆盖（新维度）；支持 `--member <id>` 以既有成员数据自比（门内自测通道）。
 * 边界：数值零发明——只从事实源（4 Spec 消费摘要 / 4 任务书完成记录 / precedents/conifer.md /
 *      012.5 族门取证 / lod-spec §5.2）抄录；事实源冲突记 note 不取舍。零 src/** 依赖、纯 Node 直跑。
 *
 * 用法：
 *   npm run conifer:baseline                                # 生成三产物（默认 docs/procedural-assets/baselines/）
 *   node scripts/conifer-baseline.mjs generate [outDir]
 *   node scripts/conifer-baseline.mjs diff <member.json>    # 新成员数据 vs 族基线（MD 报告到 stdout）
 *   node scripts/conifer-baseline.mjs diff --member bungeana [--out <file.md>]
 * 测试：tests/scripts/conifer-baseline.test.mjs（schema 完整性 + 再生成一致性 + Diff 自比零差异）。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const GENERATOR = 'scripts/conifer-baseline.mjs';
const SCHEMA_VERSION = '1.0';
const BASELINE_VERSION = '1.0';
const DEFAULT_OUT_DIR = 'docs/procedural-assets/baselines';

const PRODUCT_REALITY_MD = 'conifer-reality-baseline.md';
const PRODUCT_ENG_JSON = 'conifer-engineering-baseline.json';
const PRODUCT_ENG_MD = 'conifer-engineering-baseline.md';
export { PRODUCT_REALITY_MD, PRODUCT_ENG_JSON, PRODUCT_ENG_MD };

// T012.6 Step 4（2026-10-01）#19 双分母采集后 kaizuka 升档入 members（canopyProxy 3c 实测 + densitySpectrum Step 4 采集两块补齐——note-kaizuka-dormant-rows）
const MEMBER_IDS = ['cedrus', 'metasequoia', 'juniperus', 'bungeana', 'kaizuka'];

// ═══════════════════════════════════════════════════════════════════
// 现实基线数据（源 = 4 成员 Reference Spec「消费摘要」区——现实事实，数值零发明）
// ═══════════════════════════════════════════════════════════════════

const REALITY = {
  family: 'conifer',
  familyLabel: '针叶乔木族',
  sourceNote:
    '现实基线 = 5 成员 Reference Spec 现实事实（形态/尺度/叶语言/树皮/果账目；kaizuka 为差异面 Spec，家族共性区段引用承接）——本表只从各 Spec「消费摘要」区抄录；' +
    '工程数值（tri 带/密度谱系等）在 conifer-engineering-baseline.json，两源分离（T031 待裁决位 3）。',
  dimensions: ['形态', '尺度', '叶语言', '树皮', '果账目'],
  members: {
    cedrus: {
      label: '雪松 Cedrus deodara（松科雪松属，常绿）',
      spec: 'docs/research/cedrus-reference.md @1.0 §消费摘要',
      形态:
        '层状平展枝姿（身份核心）：大枝平展/微斜展/微下垂、近轮生成层（12–20m 个体照片双问 6–8 清晰主层、终审第二读 8–10 含次级层）；' +
        '枝角分层——下部层近水平 60–90°（自垂直角）→ 上部层上举 30–60°；层板轮廓升扇/拱形、外缘先平后微垂下卷；' +
        '末级细枝下垂成垂帘缘 + 顶梢细尖下垂点头；幼树金字塔→成熟渐宽展（中龄尖塔-宽塔过渡、顶梢单头微垂）；' +
        '轮廓尖塔形——基部最宽、连续层叠外缘、上 1/4 渐尖收顶',
      尺度:
        '中龄公园个体生产锚树高 ≈15–18m（域 12–20m）；冠幅比 ≈0.35–0.5（成熟开阔老树 0.6–1.0）；' +
        '干高占比 ≈0.1–0.4；物种上限 50m/胸径 3m 为原生域不进生产域',
      叶语言:
        '针形坚硬 2.5–5cm × 1–1.5mm、常三棱形、上部较宽先端锐尖下部渐窄；长枝螺旋散生（辐射伸展）+ 短枝簇生 15–20 枚/年' +
        '（照片双问 15–25 针/簇、莲座放射）；叶色灰绿/蓝绿/银灰调——阳面银灰-蓝绿 vs 荫面深绿（受光色差，无两面色差）、' +
        '幼叶淡绿银灰白粉→老叶深绿',
      树皮:
        '深灰色裂成不规则鳞状块片（3–8cm 方-长方小块片、沟浅-中近黑、块顶浅灰褐、不剥落、幼树皮灰色光滑渐开裂）；' +
        '一年生小枝淡灰黄、密生短绒毛微白粉→二三年生转灰（工程语言位 = 第 14 鳞状方块片系，见工程基线）',
      果账目:
        '球果直立、顶生短枝成排向上如烛；卵圆/宽椭圆 7–12 × 5–9cm、第二年 10 月成熟、熟时红褐色；' +
        '生长季两类并存（上一年授粉将熟果绿转褐 + 当年幼果淡绿）+ 宿存中轴留枝；单枝 2–4 枚、中龄全冠数十枚量级（Inferred）；' +
        '雄球花秋末抽出早春开放——主视觉不消费',
    },
    metasequoia: {
      label: '水杉 Metasequoia glyptostroboides（柏科〔APG 口径〕，落叶）',
      spec: 'docs/research/metasequoia-reference.md @1.0 §消费摘要',
      形态:
        '干通直（excurrent 强领导干）；大枝不规则轮生 + 斜展上举；小枝对生/近对生、侧生小枝下垂；' +
        '冠形幼-中龄窄圆锥/尖塔形→老树阔圆锥',
      尺度:
        '树高 18–25m（栽培权威域 19–30m 中低段）；冠幅比 0.22–0.30（密林竞争冠可展至 0.5）；干高比 0.35–0.50；' +
        '干基膨大/板根状——中龄公园 ×1.5–2.0（公园老龄照片 ×2.2–3.3）；胸径上限 2.5m（原生巨树，超公园语境）',
      叶语言:
        '「叶」单位 = 脱落性侧生小枝系统（叶与小枝整枝脱落、冬季仅存骨架枝级）；侧生小枝对生、叶排成二列成羽状、' +
        '整体轮廓卵状椭圆 3–7 × 1.5–4cm；单叶条形扁平无柄 0.8–1.5cm × 1.2–2mm（老树；幼树叶更长）、对生 decussate ' +
        '基部扭转二列、沿轴 45–60° 着生间距 2–5mm、先端钝圆；两面色差温和（上面蓝绿/黄绿、下面明显较淡）；' +
        '落叶性——春浅绿→夏深绿→秋橙/狐红→红褐古铜（9 月末冠仍亮绿实证、11 月叶落尽）',
      树皮:
        '纵向长条片/纤维状剥落；幼树淡橙褐带深色剥落鳞片→老树暗红褐至灰褐、深纵裂；脊:沟 ≈2–3:1、深索状浮雕、' +
        '长纤维条边缘翘起（工程语言位 = 第 15 语言，见工程基线）',
      果账目:
        '雌球果单生去年生枝顶、果柄伸长成熟时下垂；近球形/略方形 1.4–2.5 × 1.6–2.3cm、当年 10–11 月成熟' +
        '（主语境 9–10 月 = 未熟绿色近成熟体）、冬季枝上仍挂少量宿存；雄球花卵形 2.5–5.5 × 2–3.8mm、' +
        '上年秋已形成花序穗下垂、次年春（2–3 月）落粉——主语境枯穗残留（工程双器官账目源）',
    },
    juniperus: {
      label: '圆柏 Juniperus chinensis（柏科刺柏属，常绿、雌雄异株）',
      spec: 'docs/research/juniperus-reference.md @1.1 §消费摘要',
      形态:
        '主干通直；大枝斜展上举（下部枝 40–50° 近平展、上部 30–40° 上举；天津型下枝近水平 70–85°）；' +
        '无层状轮生结构——高度域连续密实冠（族内第三骨架型）；幼树枝条斜上成尖塔→老树下部大枝平展成广圆；' +
        '中龄冠形域狭圆柱—卵圆—阔卵/广圆谱系（株间变幅大）；冠内密实 90–95% 实心观感',
      尺度:
        '树高 6–10m（中龄公园典型生产锚；物种上限 20–25m、胸径 3.5m）；冠幅比分型——狭圆柱 0.2–0.3 / 卵圆 0.4–0.6 / ' +
        '阔卵老树端 0.7–0.9；干高比（裸干）0.1–0.2（下枝低着生密冠贴地感）；干基 ≤1.3 常态（无显著板根）',
      叶语言:
        '二型叶（表达路径核心）——幼树全刺叶→壮龄/中龄鳞叶绝对主导 + 少量刺叶→老龄趋全鳞叶；' +
        '刺叶三叶交互轮生、披针形 6–12mm、上面两条白粉带；鳞叶紧密直伸近披针形 2.5–5mm（FoC 域 1.5–3mm）、' +
        '交互对生四列贴生；末级鳞叶小枝自成绳状 corded 聚合叶化单元（单鳞叶 mm 级不独立挂点）；' +
        '深绿/暗绿—蓝绿域带灰蓝霜调、无两面色差（终审口径）、阳面灰绿亮/阴面深绿暗；' +
        '龙柏注记：『Kaizuka』= 圆柏栽培变种（主枝斜展、小枝簇生、鳞叶鲜绿、雌株）——与圆柏共骨架基座',
      树皮:
        '深灰色，纵裂成条片开裂；灰-灰褐基调纵长条片剥落（vs 水杉红褐基调——同为条片轴、色相轴区分）；' +
        '枝皮灰长纤维条剥（工程语言位 = 第 16 语言，见工程基线）',
      果账目:
        '浆果状肉质球果、近圆球形径 6–8mm（FoC 域 4–9mm）、两年成熟、熟时暗褐色被白粉（或白粉脱落）、不开裂；' +
        '同树异年果并存（当年绿幼果 + 翌年蓝黑霜粉熟果）；着生枝腋/小枝节间散生或 2–4 枚小簇；' +
        '12 月枝上仍大量宿存（20+ 果/枝段——宿存量级中量-较多档）；雌雄异株——果实账目按雌株锚；' +
        '雄球花黄色椭圆 4–6 × 2–3mm、春季可见',
    },
    bungeana: {
      label: '白皮松 Pinus bungeana（松科松属，常绿、中国特有）',
      spec: 'docs/research/bungeana-reference.md @1.1 §消费摘要',
      形态:
        '主干明显或从树干近基部分成数干（单干/近基多干双态——公园常见多干、园林单干为修剪产物；真近基并立型生产不可承载，' +
        '工程侧以连续参数渐近承载 s08 型）；干通直至略弯（老树端 S 形扭曲）；大枝较细长、斜展、先端上翘；' +
        '无严格轮生成层（散生为主 4/6 问一致、弱层性趋势不承重）；冠形宽塔形→中龄开张卵圆→老树伞形平顶开阔' +
        '（中龄冠幅:冠高 ≈0.8–1.2、老树伞形端 >1.2 平截外抛）',
      尺度:
        '树高 9–15m（中龄公园典型生产锚；物种上限 30m/胸径 3m 野生极值；慢生三源一致）；' +
        '冠幅比 0.7–1.2（中龄 0.7–1.0 → 中老 0.8–1.2 → 老树伞形端 >1.2）；裸干比 0.25–0.4；干基膨大弱 ≤1.3 常态',
      叶语言:
        '针叶 3 针一束、粗硬、长 5–10cm × 径 1.5–2mm（横截面扇状三角→束外观近扇形放射）；束内 V 形-扇形开展中张角 15–45°、' +
        '束沿枝螺旋排列、束间距 ≈针长 1/3–1/2（≈2–5cm）；叶鞘早落（束基裸）、针叶存留 2–4 年、背腹两侧气孔线；' +
        '叶色深绿-中绿带黄绿/灰绿调、无显著两面色差（族内第 4 数据点）、阳面黄绿亮/阴面灰绿暗；' +
        '⚠ 照片判针数系统性不可靠（束截面+视角遮挡效应）——束针数由文字承重',
      树皮:
        '三段序列（FRPS 原句）：幼树皮光滑灰绿→成树不规则薄块片脱落露淡黄绿新皮→老树淡褐灰/灰白色裂成鳞状块片脱落、' +
        '脱落后近光滑露粉白色内皮、白褐相间成斑鳞状；中龄公园典型（成树段）斑块参数：乳白/灰白 40–65% + 灰褐/深灰褐 20–30% + ' +
        '近黑 5–10% + 淡黄绿新皮露斑；斑块地图状不规则大小混杂、边缘窄-中等过渡带（终审槽间分歧不取单一读向）、' +
        '薄片翘边在亮斑边缘、表面近光滑弱浮雕 + 浅纵细纹；株内梯度：干基老皮深→上部主干/大枝新皮平滑浅白' +
        '（越向梢部越白越光滑）（工程语言位 = 第 17 白基调多色斑驳系，见工程基线）',
      果账目:
        '球果通常单生、初直立后下垂（下垂态仅二年生成果）、两年熟（第二年 10–11 月成熟）、成熟前淡绿色熟时淡黄褐色；' +
        '卵圆/圆锥状卵圆 5–7 × 4–6cm、有短梗或几无梗；生长季主视觉 = 一年生小绿幼果（卵圆约 1–1.5cm、低-中量单生）；' +
        '种鳞近菱形有横脊（近景细节位）；雄球花卵圆/椭圆约 1cm、聚生新枝基部成穗状 5–10cm 橙黄色（4–5 月物候窗、默认不做维持）',
    },
    // T012.6 第五成员龙柏（轻轨试点首例）——差异面 Spec 抄录（家族共性区段引用承接 juniperus Spec @1.1，数值零发明）
    kaizuka: {
      label: "龙柏 Juniperus chinensis 'Kaizuca'（柏科刺柏属，圆柏栽培变种，常绿、雌株品系）",
      spec: 'docs/research/kaizuka-reference.md @1.1 §消费摘要',
      形态:
        '栽培变种差异面 identity（公园语境三判据链 vs 圆柏原变种）：①大枝向上直展贴干 + 「常有扭转上升之势」（拧转观感' +
        '权威原句——螺旋方位律名源「盘旋而上的巨龙」）+ 小枝密 + 枝端等长密簇（簇生端——Bean\'s clustered 同证）；' +
        '②冠形恒定狭圆柱/柱状塔形——幼中老无序列变化记述（vs 圆柏尖塔→柱/卵→广圆三段序列，无老树开张端）；' +
        '③成株全鳞叶 ≥90%（vs 圆柏壮龄二型兼刺）；单干通直（「树干挺直」）；螺旋角/贴干程度/上举角量化读向 Unknown——' +
        '生产从工程基线带起步（轻轨预设路径）；混淆面 = 塔柏 cv. Pyramidalis 柱状冠但叶多为刺形——叶型判据区分',
      尺度:
        '树高 6–9m（生产锚——NC State 域 4.6–9.1m + 圆柏族域 6–10m 重叠主体段）；冠幅比 0.2–0.35 狭圆柱主形' +
        '（族内最窄均值意义确证：谱系窄 + 无广圆端；中国列植语境更窄无独立量化源）；干高比 0.1–0.2 族带弱读承接；' +
        '生长速度 medium；口径排除 = 匍地龙柏/球形绿篱雕塑修剪态/斑叶型域外（准入 = 中龄公园典型单干乔木）',
      叶语言:
        '鳞叶成株 ≥90% 四列（NC State 原句）、排列紧密交互对生；幼态梢 awl 刺叶 minority（幼树分档，成株回到鳞叶——' +
        'vs 圆柏壮龄兼刺常态）；「vs 圆柏鳞叶更为扁平」弱承重单源（龙柏不扁平读向）；色 = 鲜绿/翠绿域' +
        '（FRPS「幼嫩时淡黄绿色，后呈翠绿色」+ vivid green/bluish-green 四源同向——vs 圆柏深绿蓝灰霜调，族内第 5 色相' +
        '数据点）；常绿无季相四季常青（default 单卡）；鳞叶微观机制家族共性承接 juniperus Spec',
      树皮:
        '圆柏同型深灰褐纵长条裂预期（第 16 语言种级同型——单色皮，无 y-ramp 年龄轴记述不编造；家族共性承接 ' +
        'juniperus Spec §5.3，差异面零重复调研）',
      果账目:
        '浆果状球果「蓝色，微被白粉」（FRPS 龙柏句原句——vs 圆柏「熟时暗褐色，被白粉」：熟果色相差承重）；' +
        '浆果机制（肉质不开裂/两年熟/异年并存/宿存/腋生小簇）家族共性承接 juniperus Spec；着生量级 vs 圆柏差异 ' +
        'Unknown（同机制同性消费——中量级）；雌株品系（Bean\'s Female）——雄球花不做（012.3/012.4 同判）',
    },
  },
};

// ═══════════════════════════════════════════════════════════════════
// 工程基线数据（源 = 4 任务书完成记录 / precedents/conifer.md / 012.5 族门取证 /
// lod-spec §5.2——每数值带来源锚，数值零发明；冲突记 notes 不取舍）
// ═══════════════════════════════════════════════════════════════════

// 密度谱系定量带四值（源 = precedents/conifer.md「校准终值带」节 + 012.5 ⑥ #19）
const DENSITY_FIXED_WINDOW = {
  cedrus: { value: 33.0, source: 'tasks/012.1-cedrus.md 完成记录 Step 4（14.7→33.0）' },
  metasequoia: { value: 34.3, source: 'tasks/012.2-metasequoia.md 完成记录 Step 4（1.4→34.3）' },
  juniperus: {
    value: 22.8,
    source: 'tasks/012.3-juniperus.md 完成记录 Step 4 材质轮（同窗 17.0→22.8）',
  },
  bungeana: { value: 45.2, source: 'tasks/012.4-bungeana.md 完成记录 Step 3c（M25 冠带绿 45.2%）' },
  // T012.6 Step 4（2026-10-01）：整页 1920×1080 历史口径补拍帧实测（族级探针 clip 帧不与历史口径逐位可比——口径对齐补拍）；
  // 33.0 起步 → 42.6 终值，Step 2 预记「6–9m 小树体量稀释 caveat」未触发（狭柱密实冠固定窗内高覆盖）
  kaizuka: { value: 42.6, source: 'tasks/012.6-kaizuka.md 完成记录 Step 4（33.0 起步 → 42.6 终值；M25 冠带绿 42.6% 整页口径补拍帧）' },
};

// Low 壳卡 slot-0 实测分布带源值（012.5 ④ 预算探针 slot-0 Low 列）
const LOW_SLOT0 = {
  cedrus: 2418,
  metasequoia: 2482,
  juniperus: 2442,
  bungeana: 2734,
  // T012.6 Step 3a 实测 / Step 4 升档并入——族参考带随五成员重锁 [2344, 2734]（见 note-kaizuka-low-band-relock）
  kaizuka: 2344,
};

/** 由成员值推导数值带（min–max，避免手抄错） */
function bandOf(values) {
  const nums = values.filter((v) => typeof v === 'number');
  return [Math.min(...nums), Math.max(...nums)];
}

/** 构建工程基线 payload（生成 JSON 与 Diff 消费的单一数据源） */
export function buildEngineeringBaseline() {
  const densityValues = MEMBER_IDS.map((id) => DENSITY_FIXED_WINDOW[id].value);
  const lowObservedBand = bandOf(MEMBER_IDS.map((id) => LOW_SLOT0[id]));

  return {
    schemaVersion: SCHEMA_VERSION,
    baselineVersion: BASELINE_VERSION,
    generator: GENERATOR,
    family: 'conifer',
    familyLabel: '针叶乔木族',
    scope:
      'T012 四成员（雪松/水杉/圆柏/白皮松）重轨全链收官工程数值；消费方 = 同族后续成员（第五成员龙柏起）轻轨初值先验' +
      '（D46 #5 / tree.md Step 2 先验句）、Baseline Diff 对账（Step 1 结构分析）、Step 3 共享 Harness。' +
      'T012.6 第五成员龙柏（轻轨试点首例）Step 3a–4 全链回填：triBands/presets/cardScale（3a）+ canopyProxy（3c）+ ' +
      'Step 4 升档入 members（#19 双分母采集完成——fixedWindow 42.6 整页口径 + crownProjection 五成员首采，见 notes）。' +
      '现实事实（形态/尺度/叶语言/树皮/果账目）在 conifer-reality-baseline.md——双源分离。',
    sources: {
      specs: {
        cedrus: 'docs/research/cedrus-reference.md @1.0',
        metasequoia: 'docs/research/metasequoia-reference.md @1.0',
        juniperus: 'docs/research/juniperus-reference.md @1.1',
        bungeana: 'docs/research/bungeana-reference.md @1.1',
        kaizuka: 'docs/research/kaizuka-reference.md @1.1',
      },
      taskRecords: {
        cedrus: 'tasks/012.1-cedrus.md 完成记录',
        metasequoia: 'tasks/012.2-metasequoia.md 完成记录',
        juniperus: 'tasks/012.3-juniperus.md 完成记录',
        bungeana: 'tasks/012.4-bungeana.md 完成记录',
        kaizuka: 'tasks/012.6-kaizuka.md 完成记录',
      },
      precedents: 'docs/procedural-assets/precedents/conifer.md',
      familyGate: 'docs/acceptance/t012/012.5/README.md（族门第二跑取证）',
      budgetSpec: 'docs/procedural-assets/lod-spec.md §5.2 conifer 行',
      decision: 'DECISIONS.md D46（轻轨规则——本基线的决策锚）',
    },
    members: [...MEMBER_IDS],

    // ── 家族预算行（源 = lod-spec §5.2 conifer 行）──
    budgetRow: {
      unit: '三角形实数（多材质组之和；High 锁单上限、Mid/Low 锁区间——下限防省面观感塌方）',
      high: { min: null, max: 40000 },
      mid: { min: 6000, max: 10000 },
      low: { min: 1500, max: 3000 },
      canopy: { min: null, max: 500 },
      locked: 'High/Mid/Low/Canopy 已锁定 2026-09-29（T012.1 候选带实测全落带内一次锁定；Step 4 密度校准后带内重锁）',
      source: 'docs/procedural-assets/lod-spec.md §5.2 conifer 行',
    },

    // ── tri 带：4 成员 × High/Mid/Low 实数 ──
    // band = 8 槽 × 3 档实测带（各任务书完成记录）；slot0 = 012.5 ④ 预算探针 slot-0 实数；meta = High 逐位一致 ×4（012.5 ④）
    triBands: {
      cedrus: {
        band: { high: [32224, 38382], mid: [6288, 9396], low: [1632, 2578] },
        slot0: { high: 37042, mid: 8698, low: 2418 },
        meta: 37042,
        metaEqualsHigh: true,
        notes: ['皮面恒 28142（皮面恒等约束）', 'slot-2 用满 96%'],
        source: 'tasks/012.1-cedrus.md 完成记录「预算锁定回写」+ 012.5 ④',
      },
      metasequoia: {
        band: { high: [27088, 35156], mid: [7090, 9654], low: [2076, 2838] },
        slot0: { high: 32172, mid: 8646, low: 2482 },
        meta: 32172,
        metaEqualsHigh: true,
        notes: ['High 用满 68–88%'],
        source: 'tasks/012.2-metasequoia.md 完成记录 Step 4 + 012.5 ④',
      },
      juniperus: {
        // band 三档 2026-09-30 以实测重锁（T031 Step 3 主代理裁定）：历史记档值 High [26438, 38892] /
        // Mid [6514, 9526] / Low [1884, 2802] 系 012.3 中间校准态数值，与下条「slot-2 用满 98.3%」注记
        // （= 39336/40000）自相矛盾属数据腐化——Baseline 是活产物反映当前真实，重锁实测 = 旧测试同口径
        // （同 seed / profile 路由 / 总量公式 bark+needle+berry）8 槽 × 3 档横扫；详见 notes note-juniperus-band-relock
        band: { high: [26366, 39336], mid: [6264, 9204], low: [1860, 2810] },
        slot0: { high: 34174, mid: 7962, low: 2442 },
        meta: 34174,
        metaEqualsHigh: true,
        notes: [
          '皮恒等 16918 全程不破',
          'slot-2 用满 98.3%（预算硬顶——用满非超限，012.5 #20 维持记档）',
          'band 三档 2026-09-30 T031 Step 3 实测重锁（旧记档 High [26438, 38892] 为中间校准态时差——见 note-juniperus-band-relock）',
        ],
        source: 'T031 Step 3 实测重锁（旧测试同口径）+ tasks/012.3-juniperus.md 完成记录 Step 4 ② + 012.5 ④',
      },
      bungeana: {
        band: { high: [31548, 37108], mid: [6544, 7846], low: [2592, 2758] },
        slot0: { high: 36752, mid: 7762, low: 2734 },
        meta: 36752,
        metaEqualsHigh: true,
        notes: ['皮面恒等 16996', '伞形端型树高涌现实测 8.59–13.55m ⊂ 锚 ±3.2%'],
        source: 'tasks/012.4-bungeana.md 完成记录 Step 3a + 012.5 ④',
      },
      // ── T012.6 第五成员龙柏（轻轨试点首例）3a 几何面回填（2026-09-30）/ Step 4 升档（2026-10-01）──
      // dormant → 成员行：canopyProxy（3c 实测）+ densitySpectrum（Step 4 #19 采集）两块补齐后
      // 入 MEMBER_IDS（note-kaizuka-dormant-rows）；Low 档 slot-0 2344 引发族参考带重锁（note-kaizuka-low-band-relock）。
      kaizuka: {
        band: { high: [27050, 36398], mid: [6888, 8536], low: [1830, 2740] },
        slot0: { high: 33092, mid: 7920, low: 2344 },
        meta: 33092,
        metaEqualsHigh: true,
        notes: [
          '皮面恒等 16918（同圆柏拓扑档）',
          'slot-0 High 33092 ≈ Step 1 设计值 33000（差 +0.3%）',
          'slot-0 Low 2344 低于旧族参考带下沿 2418（−3.1%）= Step 1 超带项实测确认（预算行内合法）；Step 4 升档后族参考带重锁 [2344, 2734]（note-kaizuka-low-band-relock）+ 混植 90m 剪影可辨证据在档（docs/acceptance/t012/012.6/mixed/——012.5 #11 口径）',
        ],
        source: 'tasks/012.6-kaizuka.md 完成记录 Step 3a（初版探针 8 槽 × 3 档横扫）+ Step 4（升档入 members）',
      },
    },

    // ── Canopy 表示（远景冠层代理）──
    canopyProxy: {
      constant: 487,
      // T012.6 龙柏 3c 实测回填（487 恒值：trunk 35 + cards 452；跨度 xz 2.314 / y 8.022 /
      // 形态比 y/xz 3.4663）+ Step 4 #19 采集后升档入 members（note-kaizuka-dormant-rows）
      members: { cedrus: 487, metasequoia: 487, juniperus: 487, bungeana: 487, kaizuka: 487 },
      note: '同一 BroadleafCanopyProxy 通道（cedrus 3c 接线起族内复用）；恒 487 = 阔叶同恒值；簇场入选 156 封顶、无退化槽（5 成员——kaizuka 3c 实测同恒值，Step 4 升档）',
      source: 'docs/procedural-assets/lod-spec.md §5.2 conifer 行 + tasks/012.1-cedrus.md 完成记录 Step 3c + tasks/012.6-kaizuka.md 完成记录 Step 3c/Step 4（kaizuka 实测锚 + 升档）',
    },

    // ── 密度谱系（双口径建模——012.5 ⑥ #19 落点：口径升级由本生成器承接）──
    densitySpectrum: {
      fixedWindowHistorical: {
        unit: '%M25 冠带绿（固定窗硬编码口径——历史值）',
        members: Object.fromEntries(MEMBER_IDS.map((id) => [id, DENSITY_FIXED_WINDOW[id].value])),
        band: bandOf(densityValues),
        attribution: {
          cedrus: '层板（层叠观感带）',
          metasequoia: '密羽（密连续锥）',
          juniperus: '小树稀释（8m 小树固定窗稀释 ~10pt+）',
          bungeana: '疏散半透光（11.5m 大树固定窗 +12pp 高于带——疏散冠 caveat 例外第一例，未触发方向）',
          kaizuka: '密实柱冠（狭柱小冠幅 + 绳卡密布——固定窗内高覆盖；Step 2 预记 6–9m 小树体量稀释 caveat 未触发：33.0 起步 → 42.6 终值）',
        },
        caveat:
          '固定窗对体量敏感为口径特性（差异归因 = 体量 + 叶语言结构差，非密度缺陷——各树身份判定均成立）；' +
          'Spec 承重半透光疏散结构时低于带不必然缺陷（疏散冠 caveat）；新成员密度类初值从本带起步、初版显著低于带即疑点信号',
        source: 'docs/procedural-assets/precedents/conifer.md「校准终值带」节 + 012.5 ⑥ #19（族门闭合：密度谱系定量带成立）',
      },
      crownProjection: {
        status: 'pilot-collected',
        unit: '%树冠投影带绿（树冠投影带口径——升级口径）',
        members: { cedrus: 0.3, metasequoia: 19.9, juniperus: 37.6, bungeana: 28.3, kaizuka: 52.4 },
        band: [19.9, 52.4],
        note:
          '口径升级首采（012.5 裁定 #19「固定窗 → 树冠投影带」——T012.6 龙柏试点五成员同机位同帧域一次采集，2026-10-01）：' +
          '采集口径 = 族级 Visual Probe 主视口 clip 1292×932 · M25（25m/az35°/el8° · day · freezeTime · Stage 面）· ' +
          '绿判据 g > r+8 && g > b+8（t0122 常数，勿改）；同帧固定窗双出（cedrus 0 / metasequoia 2.4 / juniperus 31.9 / ' +
          'bungeana 4.2 / kaizuka 42.6——与历史整页口径不逐位可比，帧域/机位敏感正是升级动机）；band [19.9, 52.4] 取' +
          '绿判据命中的四成员（cedrus 0.3 = 蓝绿/灰绿叶色判据局限非密度缺陷——探针 README 谱系局限记档，待对账口径声明）；' +
          'kaizuka 52.4 = 五成员最高（密实柱冠读向）；整页 1920×1080 历史口径交叉帧 52.2 与 clip 口径一致（±0.2pp）',
        source: 'docs/acceptance/t012/012.6/（crownband 双分母采集 2026-10-01）+ docs/procedural-assets/probes/conifer/README.md #19 采集位 + docs/acceptance/t012/012.5/README.md ⑥ #19',
      },
    },

    // ── 卡尺度终值带（中距浓密板三杠杆②）──
    cardScale: {
      unit: 'm（叶卡边长量级）',
      familyBand: [0.24, 0.32],
      familyBandSource: '012.5 ⑥ #12「卡尺度终值带三代收敛 0.24–0.32（012.2/012.3/012.4 复验）」',
      members: {
        cedrus: { value: '>=0.3（三杠杆②杠杆值，×3 放大后无上界记档）', source: 'tasks/012.1-cedrus.md 完成记录 Step 4' },
        metasequoia: { value: [0.18, 0.3], source: 'tasks/012.2-metasequoia.md 完成记录 Step 4（真实 3–7cm 聚合单元放大）' },
        juniperus: { value: [0.24, 0.32], source: 'tasks/012.3-juniperus.md 完成记录 Step 4 几何轮（0.18–0.30 起步→0.24–0.32）' },
        bungeana: { value: [0.26, 0.32], source: 'docs/procedural-assets/precedents/conifer.md 针叶表达节（0.26–0.32 ⊂ 终值带）' },
        // T012.6 龙柏 3a 回填 / Step 4 升档（原 dormant 行——见 triBands.kaizuka 注）
        kaizuka: {
          value: [0.24, 0.32],
          source: 'tasks/012.6-kaizuka.md Step 2（轻轨先验句族终值带直采——kaizukaShapeProfile rosetteCardMin/Span）+ Step 3a 探针（烘焙卡逐卡落域）',
        },
      },
      rule:
        '卡尺度 ≥0.3m 为中距「面」质量杠杆的工程经验值（亚像素卡 <0.2m 中距不可辨；聚合单元同判——012.2 证伪例外假设、杠杆普适族内各叶语言）；' +
        '新成员卡尺度从族带 0.24–0.32 起步',
      source: 'docs/procedural-assets/precedents/conifer.md「中距浓密板三杠杆」+「校准终值带」节',
    },

    // ── uv 帧域族级规范（012.5 ⑥ #2 族级规范落先例索引）──
    uvFrameDomains: {
      familyRule: '组内器官身份按 v 域连续分段、阈值从 1.0 起（1.0/2.0/…）——新成员帧域分配按本规范起步',
      familyRuleSource: 'docs/procedural-assets/precedents/conifer.md「uv 帧域族级规范」节 + 012.5 ⑥ #2（四例三比一）',
      historicalException: {
        member: 'cedrus',
        note: '散生 v∈[0,1) / 莲座 v∈[2,3)、材质判别阈值 1.5——首例历史值维持不回改（行为正确 + 零触碰纪律）',
        source: 'tasks/012.1-cedrus.md 完成记录 Step 3a/3b 并行合并对齐 ①',
      },
      members: {
        cedrus: {
          domains: ['散生针卡 v∈[0,1)（根→尖帧）', '莲座簇卡 v∈[2,3)（中心放射帧）'],
          thresholds: [1.5],
          status: 'historical-exception',
        },
        metasequoia: { domains: ['羽卡 [0,1)', '球果 [1,2)', '枯穗 [2,3)'], thresholds: [1.0, 2.0], status: 'family-rule' },
        juniperus: { domains: ['皮', '浆果', '刺卡'], thresholds: [1.0, 2.0], status: 'family-rule' },
        kaizuka: { domains: ['皮', '浆果', '刺卡'], thresholds: [1.0, 2.0], status: 'family-rule' }, // T012.6：绳卡/浆果/刺卡三帧同圆柏判别结构（叶 kzkUv.y < 1.0/<2.0 + 皮 vUv.y >= 1.0）
        bungeana: { domains: ['束卡', '果卡'], thresholds: [1.0], status: 'family-rule' },
      },
      memberSource: 'docs/procedural-assets/precedents/conifer.md「uv 帧域族级规范」节（成员帧域清单）',
    },

    // ── rng 账目约束 ──
    rngLedger: {
      constraint:
        'rng 流三档（High/Mid/Low）恒等——结构计数跨槽跨档恒等（档间不变量义务，lod-spec §2.3）；' +
        '器官账目零 rng（posHash 确定性布点、槽间恒等）；皮面恒等（皮面 tri 数跨档恒定）',
      members: {
        cedrus: { rngConstantAcrossLods: 37764, barkFaceConstant: 28142, source: 'tasks/012.1-cedrus.md 完成记录「预算锁定回写」' },
        metasequoia: {
          rngConstantAcrossLods: null,
          barkFaceConstant: null,
          note: '完成记录未记数值——恒等语义在（零 rng 双器官账目 + 密连续锥），数值零发明不补测',
          source: 'tasks/012.2-metasequoia.md 完成记录',
        },
        juniperus: { rngConstantAcrossLods: 61045, barkFaceConstant: 16918, source: 'tasks/012.3-juniperus.md 完成记录 Step 4 ①' },
        bungeana: { rngConstantAcrossLods: 51863, barkFaceConstant: 16996, source: 'tasks/012.4-bungeana.md 完成记录 Step 3a' },
        kaizuka: { rngConstantAcrossLods: 57666, barkFaceConstant: 16918, source: 'tasks/012.6-kaizuka.md 完成记录 Step 3a（rng 恒等 57666 + 皮面恒等 16918 跨 8 槽）' },
      },
      newMemberRule: '第五成员起 rng 恒等与器官零 rng 账目为必测不变量（Step 3 共享 Harness 消费本约束）',
      source: '5 份任务书完成记录（数值）+ docs/procedural-assets/lod-spec.md §2.3（约束语义）',
    },

    // ── Low 壳卡带（Low 壳卡隔簇抽取口径——012.5 #11 本门闭合）──
    lowShellBand: {
      unit: '三角形实数（slot-0 Low 档）',
      familyObservedBand: lowObservedBand,
      members: { ...LOW_SLOT0 },
      constraint:
        'Low 壳卡隔簇抽取口径（012.5 #11 本门闭合——横向证据：四树 Low slot-0 全落带 + 混植 90m 远景剪影可辨无坍缩无断层）；' +
        '本带为族内实测分布带（参考带），硬门为 budgetRow.low 1500–3000',
      source: 'docs/acceptance/t012/012.5/README.md ④ 预算表 + ⑥ #11',
    },

    // ── slot-0 工程锚（新成员初值先验的锚点带——tree.md Step 2 先验句消费）──
    slotAnchor: {
      cedrus: {
        totalHeight: 16.5, crownWidthRatio: 0.4, trunkHeightRatio: 0.25, tiers: '7 层 × 4 枝',
        source: 'tasks/012.1-cedrus.md 完成记录 Step 2（slot-0 锚 16.5m / 冠幅 0.40 / 干高 0.25 / 7 层 × 4 枝）',
      },
      metasequoia: {
        totalHeight: 20, crownWidthRatio: 0.25, trunkHeightRatio: 0.4, baseFlare: 1.6,
        source: 'tasks/012.2-metasequoia.md 完成记录 Step 2（slot-0 锚 20m/0.25/0.40/膨大 1.6）',
      },
      juniperus: {
        totalHeight: 8, crownForm: '狭圆柱锚',
        source: 'tasks/012.3-juniperus.md 完成记录 Step 1（slot-0 8m 狭圆柱锚）',
      },
      bungeana: {
        totalHeight: 11.5,
        source: 'tasks/012.4-bungeana.md 完成记录 Step 1（slot-0 11.5m 锚）',
      },
      kaizuka: {
        totalHeight: 7.5,
        source: 'tasks/012.6-kaizuka.md 完成记录 Step 2（slot-0 7.5m 标准中龄密柱锚——Spec 生产锚 6–9m 域中位；涌现树高实测 7.944）',
      },
      note: '体量谱系 7.5–20m+（012.5 #28：conifer 体量带宽于阔叶为 epic Constraints 现实同构，骨架树/庭荫树体量差接受）',
    },

    // ── 族级语言谱系索引（方法先例编号——生产工程事实，导航值 precedents/conifer.md）──
    familyLanguageIndex: {
      leafLanguages: {
        cedrus: '第 1 型：短枝莲座簇卡 + 长枝散生针卡（长短枝双挂点）',
        metasequoia: '第 2 型：羽状小枝卡（脱落性小枝系统、对生二列）',
        juniperus: '第 3 型：绳状鳞卡（鳞叶小枝聚合）+ 刺卡 minority（二型叶同株——族内首例双叶型并存）',
        bungeana: '第 4 型：三针束聚合卡（束生短枝单律 + 螺旋束位）',
        kaizuka: '第 3 型第二成员：绳状鳞卡族内重复消费（零新 SDF——轻轨试点正面考点）+ 刺卡收缩幼态梢 minority 1/1（vs 圆柏 2——成株 ≥90% 鳞叶）',
      },
      barkLanguages: {
        cedrus: '第 14 语言：鳞状方块片系',
        metasequoia: '第 15 语言：纵长条片-纤维剥落系（红褐基调）',
        juniperus: '第 16 语言：灰-灰褐基调纵长条片剥落系',
        bungeana: '第 17 语言：白基调多色斑驳薄片剥落系（族内首个非褐色系）',
        kaizuka: '第 16 语言种级同型（同种 *J. chinensis* 三调色直承——单色皮无 y-ramp 年龄轴，#26 不触发）',
      },
      skeletonTypes: {
        cedrus: '层状轮生（近轮生成层 + 层角梯度 + 层隙观感带）',
        metasequoia: '对生轮生密连续锥（decussate 方位律 + tierGapBand 0）',
        juniperus: '高度域连续散生（第三骨架型——层位契约字段退化消费，零契约修订）',
        bungeana: '高度域连续散生第二例直承（零契约修订）',
        kaizuka: '高度域连续散生第三例直承 + 螺旋方位律 identity（azimuth 沿高度零 rng 确定性缓转——几何参数非契约位）',
      },
      crownEnvelopes: {
        cedrus: '层叠尖塔冠（锥形收顶指数 + 基部最宽）',
        metasequoia: '密连续锥（同锥形收顶、无层隙）',
        juniperus: '柱/卵双型冠（第三极——狭圆柱 0.2–0.3 ↔ 卵圆 0.4–0.6）',
        bungeana: '开张卵圆→伞形平顶（第四型——exp<1 端型首用 + 解析冠顶适配）',
        kaizuka: '全柱带 0.22–0.35 恒定（柱体包络域收窄消费——零新包络型，无卵圆/开张端）',
      },
      fruitForms: {
        cedrus: '第 1 型：直立如烛账目（两类果并存 + 宿存中轴第三类）',
        metasequoia: '第 2 型：下垂绿果 + 雄序枯穗双器官账目',
        juniperus: '第 3 型：浆果双熟度白霜账目（posHash 零 rng）',
        bungeana: '第 4 型：双态两年熟松果账目（近景点彩级；Mid/Low 省略 vs 圆柏 Mid 全量——LOD 取舍差异 012.5 #25）',
        kaizuka: '第 3 型账目继承 + 熟果色相改写：霜蓝纯调 0x4f6a9e（B>2R 且 B>2G vs 圆柏暗蓝紫底）+ 霜量收 0.14–0.28（「微被白粉」FRPS 直证）',
      },
      windComponents: {
        cedrus: '三成分（整层低频慢摆 + 层缘/针簇高频颤 + 顶梢专路）',
        metasequoia: '两成分（顶梢不消费）',
        juniperus: '两成分（顶梢不消费）',
        bungeana: '两成分（顶梢不消费）',
        kaizuka: '两成分（顶梢不消费——第四例；密实柱冠无独立顶梢摆证据）',
      },
      source: 'docs/procedural-assets/precedents/conifer.md（资产总表 + 各维度节）',
    },

    // ── presets 声明（D44 承接——012.5 ⑥ presets 非空断言）──
    presets: {
      cedrus: ['default'],
      metasequoia: ['default', 'autumn'],
      juniperus: ['default'],
      bungeana: ['default'],
      // T012.6 龙柏 3a 回填 / Step 4 升档（原 dormant 行——见 triBanks.kaizuka 注）
      kaizuka: ['default'],
      note: '常绿三树单卡（无季相证据不建卡）；水杉 autumn = 落叶秋相唯一季相卡（s04 证据）；龙柏 = 常绿单卡（012.6 待裁决位 7——四源无秋色语句阴性 +「四季常青」Verified）',
      source: 'docs/acceptance/t012/012.5/README.md ⑥ presets 非空段 + tasks/012.6-kaizuka.md 待裁决位 7',
    },

    // ── 新成员生产裁定（D46 / 012.5 承接——第五成员起直接消费）──
    newMemberRulings: [
      {
        id: 'ruling-8-derived-anchors',
        title: '树高锚/冠基/皮频率同源推导',
        rule: '第五成员起三者（树高锚 / 冠基 / 皮频率）从同一推导源派生、禁各自独立硬编码（四树零漂移证据；扩位不抵触碰+回归成本——同源口径为族内新成员生产口径）',
        source: 'DECISIONS.md D46 第 8 条 + docs/procedural-assets/precedents/conifer.md 风动节',
      },
      {
        id: 'ruling-1-tier-axis',
        title: '层数/结构计数槽间展开——契约不扩位',
        rule: '层数展开轴仅雪松层状骨架真实消费、族内无横向需求；后续成员不重提（出现真实层状消费需求时按 D31.2 / D33.7 走）',
        source: 'DECISIONS.md D46 第 8 条 + precedents/conifer.md 层状骨架节（T012.5 #1 维持记档）',
      },
      {
        id: 'ruling-26-bark-age-axis',
        title: '树皮年龄轴连续位——不加契约槽位',
        rule: '株内皮色年龄梯度以 y-ramp 连续位替代承载成立（第 17 语言先例）；后续成员出现真实皮色年龄序列需求且 y-ramp 不承载时走 D33.7 族级增补或 D31.2 阻塞例外（龙柏单色皮不触发）',
        source: 'DECISIONS.md D46 第 8 条 + precedents/conifer.md 树皮语言谱系节（T012.5 #26 维持记档）',
      },
    ],

    // ── 事实源冲突记档（不取舍）──
    notes: [
      {
        id: 'note-metasequoia-density-34.2-vs-34.3',
        fact: '水杉 M25 冠带绿终值',
        conflict: '34.3（tasks/012.2 完成记录 Step 4 + precedents/conifer.md + 012.5 #19）vs 34.2（tasks/012.3 完成记录 Step 4 材质轮对照句「22.8 vs 水杉 34.2」）',
        resolution: '基线取 34.3（族门闭合值两源一致；012.3 句为对照引文、0.1pp 差记档不取舍）',
      },
      {
        id: 'note-card-scale-member-vs-family-band',
        fact: '卡尺度成员值 vs 族带',
        conflict: '族带 0.24–0.32（012.5 #12 三代收敛）vs 成员早代值（cedrus ≥0.3 无上界 / metasequoia 0.18–0.30）先于族带收敛',
        resolution: '两者并存记档——族带为新成员起步先验，成员值为各自完成记录终态（历史演进不回改）',
      },
      {
        id: 'note-metasequoia-rng-unrecorded',
        fact: '水杉 rng 三档恒等数值',
        conflict: '其余三成员完成记录均记恒等数值（37764/61045/51863），012.2 完成记录未记数值',
        resolution: '水杉 rng 恒等值记 null——数值零发明，恒等语义消费（Step 3 Harness 以测试断言承担，不回补测）',
      },
      {
        id: 'note-juniperus-band-relock',
        fact: '圆柏 tri 带三档带缘',
        conflict:
          '旧记档带缘（High [26438, 38892] / Mid [6514, 9526] / Low [1884, 2802]——012.3 中间校准态数值）vs ' +
          '2026-09-30 T031 Step 3 实测（旧测试同口径 8 槽 × 3 档横扫：High [26366, 39336] / Mid [6264, 9204] / Low [1860, 2810]）；' +
          '旧记档上沿 38892 与 triBands.juniperus 注记「slot-2 用满 98.3%」（= 39336/40000）自相矛盾',
        resolution:
          '主代理裁定以实测重锁（Baseline 是活产物反映当前真实，非历史记录——D31.1 不回改的是任务书/完成记录；' +
          'slot0/meta/皮面 16918/rng 61045 锚与实测逐位一致不受影响，仅带缘为中间校准态残留）',
      },
      {
        id: 'note-kaizuka-dormant-rows',
        fact: '第五成员龙柏（T012.6 轻轨试点首例）基线数据行 vs 成员资格',
        conflict:
          'Step 3a（2026-09-30）已实测回填 triBands/presets/cardScale 三块 kaizuka 数据行，但成员资格（members 数组）需要 ' +
          'canopyProxy.members.kaizuka（3c 物种表接线后可测）与 densitySpectrum.members.kaizuka（Step 4 #19 双分母采集）' +
          '两块数值——3a 阶段均不可测（数值零发明）',
        resolution:
          '数据先行、资格后并（dormant 行）：kaizuka 不入 MEMBER_IDS（schema 校验与 Harness 已知成员断言不消费 dormant 行——' +
          'coniferFamily.test.ts kaizuka 用例按「新成员」路径走家族预算行 + slot-0 自洽）；canopyProxy 块 kaizuka 行已随 3c ' +
          '物种表接线实测回填（487 恒值——2026-10-01），余 densitySpectrum.members.kaizuka（Step 4 #19 双分母采集）一块——' +
          '采集后 members 加入 kaizuka 即自动升档为已知成员带（Harness 断言面零扩充）；lowShellBand/rngLedger/uvFrameDomains 等' +
          '其余块随升档一并回填（3a 实测备查：slot-0 Low 2344 / rng 三档恒等 57666 / 皮面 16918 / 帧域阈值 [1.0, 2.0]）。' +
          '**已收口（2026-10-01 Step 4）**：#19 双分母采集完成（crownProjection 五成员首采 + fixedWindow 整页口径补拍 42.6）——' +
          'kaizuka 入 MEMBER_IDS，canopyProxy/rngLedger/uvFrameDomains/slotAnchor/语言谱系各块成员行一并升档回填，' +
          'coniferFamily.test kaizuka 用例收口入 PROBES 数组（材质 GLSL 阈值提取 + canopy 面全断言）',
      },
      {
        id: 'note-kaizuka-low-band-relock',
        fact: 'Low 壳卡族参考带带缘（012.5 ④ [2418, 2734]）vs 第五成员 kaizuka slot-0 Low 2344',
        conflict:
          'kaizuka Low 2344 低于旧参考带下沿 2418（−3.1%）——Step 1 Diff 超带项记档（预算行 1500–3000 内合法）；' +
          '归因 = 6–9m 小树簇量自然稀释（3981 vs 圆柏 4231）',
        resolution:
          '主代理裁定：kaizuka Step 4 升档入 members 后族参考带随五成员实测重锁 [2344, 2734]（先例 = note-juniperus-band-relock ' +
          '同型——Baseline 是活产物反映当前真实；硬门仍为 budgetRow.low 1500–3000 不动）；混植 90m 剪影可辨证据在档' +
          '（docs/acceptance/t012/012.6/mixed/mixed-planting-90m.png——012.5 #11 口径闭环）',
      },
    ],
  };
}

// ═══════════════════════════════════════════════════════════════════
// 渲染：现实基线 MD（人读）
// ═══════════════════════════════════════════════════════════════════

export function renderRealityBaselineMarkdown() {
  const lines = [];
  lines.push('# Conifer 现实基线（针叶乔木族 · 5 成员现实事实）');
  lines.push('');
  lines.push(
    `> GENERATOR: ${GENERATOR}（生成产物——修改数据请改脚本后 \`npm run conifer:baseline\` 重新生成，勿手改）`,
  );
  lines.push(`> Baseline Version: ${BASELINE_VERSION} ｜ Family: conifer（T012 epic 四成员重轨 + T012.6 增补轮第五成员龙柏轻轨试点）`);
  lines.push(
    '> 定位：**现实基线** = 5 成员 Reference Spec 的现实事实（形态/尺度/叶语言/树皮/果账目；第五成员龙柏为差异面 Spec——' +
      '家族共性区段引用承接 juniperus Spec）——Step 1 结构分析消费（D46 #1：调研聚焦差异面 + Baseline Diff 对账）。' +
      '工程数值（tri 带/密度谱系等）在 ' +
      '[conifer-engineering-baseline.json](conifer-engineering-baseline.json)——**双源分离**（T031 待裁决位 3）。',
  );
  lines.push('');
  lines.push('## 来源锚体系');
  lines.push('');
  lines.push('- 每成员每维度行末带该成员 Reference Spec 锚（`docs/research/<asset>-reference.md §消费摘要`）；');
  lines.push('- 现实事实只从 Spec 消费摘要抄录，**数值零发明**；Spec 内证据分级（Verified/Inferred/Observed）随抄录保留语义、不在此重复展开；');
  lines.push('- 照片判读限制与 Spec Unknown 项以 ⚠ 或括注随行保留（如白皮松照片判针数系统性不可靠）。');
  lines.push('');

  const dimensionTitles = {
    形态: '骨架与冠形（形态）',
    尺度: '尺度锚（体量/冠幅/干高）',
    叶语言: '叶语言（表达路径核心）',
    树皮: '树皮语言',
    果账目: '果账目（器官账目）',
  };
  for (const dim of REALITY.dimensions) {
    lines.push(`## ${dimensionTitles[dim]}`);
    lines.push('');
    lines.push(`| 成员 | ${dim}事实 | Spec 锚 |`);
    lines.push('|---|---|---|');
    for (const id of MEMBER_IDS) {
      const m = REALITY.members[id];
      lines.push(`| **${id}**<br>${m.label} | ${m[dim].replace(/\n/g, ' ')} | ${m.spec} |`);
    }
    lines.push('');
  }
  lines.push('## 消费口径（同族后续成员）');
  lines.push('');
  lines.push('- Step 1 结构分析：与本表逐维度对账（Diff 语义同工程基线三类判定），差异面聚焦 = 新成员现实身份与族基线（五成员）的真实差分；');
  lines.push('- 本表为族内公共现实事实面——新成员特有现实事实（如龙柏主枝斜展/小枝簇生）经其自身 Spec 差异面调研补足（D26 修订：调研聚焦差异面、Spec 仍落盘）。');
  lines.push('');
  return lines.join('\n');
}

// ═══════════════════════════════════════════════════════════════════
// 渲染：工程基线 MD（字段语义 + 来源体系 + Diff 用法）
// ═══════════════════════════════════════════════════════════════════

export function renderEngineeringBaselineMarkdown() {
  const lines = [];
  lines.push('# Conifer 工程基线（针叶乔木族 · 工程数值）');
  lines.push('');
  lines.push(`> GENERATOR: ${GENERATOR}（生成产物——修改数据请改脚本后 \`npm run conifer:baseline\` 重新生成，勿手改）`);
  lines.push(`> Schema Version: ${SCHEMA_VERSION} ｜ Baseline Version: ${BASELINE_VERSION} ｜ 机读主体：[conifer-engineering-baseline.json](conifer-engineering-baseline.json)`);
  lines.push(
    '> 定位：**工程基线** = T012 四成员重轨收官 + T012.6 增补轮第五成员龙柏（轻轨试点）升档后的工程数值——后续成员 Step 2 参数化初值先验' +
    '（D46 #5 / tree.md Step 2 先验句：**Baseline 工程基线带优先、先例索引终值带兜底**）、Step 1 Baseline Diff 对账、' +
    'Step 3 共享 Harness 消费。T012.6 龙柏（第五成员）Step 3a–4 全链回填并升档入 members（triBands/presets/cardScale〔3a〕+ canopyProxy〔3c〕+ 密度双分母〔Step 4 #19——fixedWindow 42.6 + crownProjection 五成员首采〕；dormant 机制与升档记档见 notes）。现实事实在 [conifer-reality-baseline.md](conifer-reality-baseline.md)——双源分离。',
  );
  lines.push('');
  lines.push('## 字段语义（schema 字段表）');
  lines.push('');
  lines.push('| 字段 | 语义 | 来源体系 | 覆盖成员数 |');
  lines.push('|---|---|---|---|');
  lines.push('| `budgetRow` | 家族预算行（High 单上限 / Mid、Low 区间 / Canopy 上限，三角形实数） | lod-spec §5.2 conifer 行 | 族级（5 成员全落带） |');
  lines.push('| `triBands.<id>.band` | 8 槽 × 3 档实测带（High/Mid/Low 各 [min,max]） | 各任务书完成记录（juniperus band 2026-09-30 T031 Step 3 实测重锁；kaizuka Step 3a 探针 + Step 4 升档——见 notes） | 5 |');
  lines.push('| `triBands.<id>.slot0` / `.meta` | slot-0 三档实数 + meta triangleCount（= High 逐位一致 ×5） | 012.5 ④ 预算探针 + T012.6 Step 3a | 5 |');
  lines.push('| `canopyProxy` | 远景冠层代理表示（同一 BroadleafCanopyProxy 通道，恒 487） | lod-spec §5.2 + 012.1 Step 3c（kaizuka = T012.6 Step 3c 实测 + Step 4 升档） | 5 |');
  lines.push('| `densitySpectrum.fixedWindowHistorical` | 密度谱系定量带——固定窗历史口径（%M25 冠带绿）×5 值 + min–max 带 + 归因 + caveat | precedents/conifer.md「校准终值带」+ 012.5 ⑥ #19（kaizuka 42.6 = T012.6 Step 4 整页口径补拍） | 5 |');
  lines.push('| `densitySpectrum.crownProjection` | **树冠投影带口径（升级口径）五成员首采**（012.5 #19 口径升级落点：T012.6 龙柏试点同机位同帧域一次采集——cedrus 绿判据局限注记在 note） | 012.5 ⑥ #19 + T012.6 Step 4 采集 | 5 |');
  lines.push('| `cardScale` | 卡尺度终值带（族带 [0.24,0.32] + 成员值 + 三杠杆②规则） | 012.5 ⑥ #12 + precedents 三杠杆节（kaizuka Step 4 升档） | 5 |');
  lines.push('| `uvFrameDomains` | uv 帧域族级规范（「从 1.0 起连续分域」+ 雪松 1.5 历史例外注 + 成员帧域清单） | precedents「uv 帧域族级规范」+ 012.5 ⑥ #2（kaizuka Step 4 升档——三帧同圆柏判别结构） | 5 |');
  lines.push('| `rngLedger` | rng 账目约束（三档恒等 + 器官零 rng + 皮面恒等；成员恒等数值——水杉 null 记档） | 5 任务书完成记录 + lod-spec §2.3 | 5（数值 4） |');
  lines.push('| `lowShellBand` | Low 壳卡带（slot-0 Low 实测分布带 [2344,2734]——参考带；硬门为 budgetRow.low；五成员重锁见 notes） | 012.5 ④ + ⑥ #11 + T012.6 Step 4 | 5 |');
  lines.push('| `slotAnchor` | slot-0 工程锚（树高/冠幅比/干高比/层数/膨大——初值先验锚点带） | 各任务书完成记录 Step 1/2 | 5 |');
  lines.push('| `familyLanguageIndex` | 族级语言谱系索引（叶语言 4 型/树皮第 14–17/骨架型/冠包络 4 型/果形态 4 型/风动成分——方法先例编号） | precedents/conifer.md 各维度节（kaizuka 同语言第二成员注记） | 5 |');
  lines.push('| `presets` | presets 声明（D44 承接：常绿四树单卡 + 水杉双卡） | 012.5 ⑥ presets 非空段（kaizuka Step 4 升档） | 5 |');
  lines.push('| `newMemberRulings` | 新成员生产裁定（#1 层数轴不扩位 / #8 树高锚同源推导 / #26 皮年龄轴 y-ramp 承载） | DECISIONS D46 第 8 条 + precedents 记档句 | 族级 |');
  lines.push('| `notes` | 事实源冲突记档（不取舍——如水杉密度 34.3 vs 34.2） | 本生成器编写期对账 | — |');
  lines.push('');
  lines.push('## 来源锚体系');
  lines.push('');
  lines.push('工程数值五类源（JSON 内每个数值块带 `source` 字段）：');
  lines.push('');
  lines.push('1. **任务书完成记录**（`tasks/012.{1-4}-*.md`）——tri 带 / rng 恒等 / 皮面恒等 / slot 锚 / 密度校准过程值；');
  lines.push('2. **先例索引**（`docs/procedural-assets/precedents/conifer.md`）——密度谱系定量带 / 卡尺度终值带 / uv 帧域规范 / 语言谱系；');
  lines.push('3. **族门取证**（`docs/acceptance/t012/012.5/README.md`）——slot-0 预算实数 / meta=High / Low 壳卡带 / 裁定表（#2/#11/#12/#19/#25）；');
  lines.push('4. **预算规范**（`docs/procedural-assets/lod-spec.md` §5.2）——家族预算行 + §2.3 档间不变量义务；');
  lines.push('5. **决策锚**（`DECISIONS.md` D46）——轻轨规则与新成员裁定。');
  lines.push('');
  lines.push('规则：**数值零发明**（只抄录不推导，带由成员值 min–max 机械派生）；事实源冲突记 `notes` 不取舍；Spec（现实源）不进本基线。');
  lines.push('');
  lines.push('## 密度谱系双口径说明');
  lines.push('');
  lines.push(
    '- `fixedWindowHistorical`：4 成员校准终值（33.0 层板 / 34.3 密羽 / 22.8 小树稀释 / 45.2 疏散半透光）——固定窗对体量敏感为口径特性，' +
      '族门已闭合「差异归因 = 体量 + 叶语言结构差，非密度缺陷」；',
  );
  lines.push(
    '- `crownProjection`：树冠投影带口径（012.5 #19 裁定的口径升级）——**旧值不重测**，数值留给第五成员（龙柏）试点采集后回填；' +
      '新成员密度先验仍从固定窗带起步、双口径并行判读直至投影带积累成谱。',
  );
  lines.push('');
  lines.push('## Diff 生成器用法');
  lines.push('');
  lines.push('```bash');
  lines.push('# 新成员数据 vs 族基线（MD 报告到 stdout）');
  lines.push('node scripts/conifer-baseline.mjs diff path/to/new-member.json');
  lines.push('# 以既有成员数据自比（门内自测通道）');
  lines.push('node scripts/conifer-baseline.mjs diff --member bungeana');
  lines.push('# 报告落盘');
  lines.push('node scripts/conifer-baseline.mjs diff path/to/new-member.json --out report.md');
  lines.push('```');
  lines.push('');
  lines.push('输入模板（单成员 JSON——字段全部可选，缺省维度不判定）：');
  lines.push('');
  lines.push('```json');
  lines.push(JSON.stringify(buildMemberInputTemplate(), null, 2));
  lines.push('```');
  lines.push('');
  lines.push('判定三类：**命中带内**（值 ∈ 族带/满足族规则）/ **超带**（带外或违规则——密度超带自动附体量口径 caveat）/ **基线未覆盖（新维度）**（输入含基线维度注册表之外的顶层键——新成员新增语义面信号，非缺陷判定）。');
  lines.push('');
  lines.push('## 再生成');
  lines.push('');
  lines.push('```bash');
  lines.push('npm run conifer:baseline   # = node scripts/conifer-baseline.mjs generate docs/procedural-assets/baselines');
  lines.push('```');
  lines.push('');
  lines.push('生成完全确定（无时间戳）：同数据再生成逐位一致（tests/scripts/conifer-baseline.test.mjs 锁）。');
  lines.push('');
  return lines.join('\n');
}

/** Diff 输入模板（写进产物说明 + `diff --template` 输出） */
export function buildMemberInputTemplate() {
  return {
    member: '<新成员 id（如 kaizuka）>',
    tri: { slot0: { high: 0, mid: 0, low: 0 } },
    density: { fixedWindowM25: 0.0 },
    cardScale: [0.24, 0.32],
    uvFrameThresholds: [1.0, 2.0],
    rngConstantAcrossLods: 0,
    _新维度示例_可选: { note: '顶层键不在基线维度注册表 → 判「基线未覆盖（新维度）」' },
  };
}

/** 从工程基线抽取单成员 Diff 输入（自测通道：`diff --member <id>`） */
export function buildMemberInputFromBaseline(memberId) {
  const eng = buildEngineeringBaseline();
  const tri = eng.triBands[memberId];
  if (!tri) throw new Error(`未知成员 id: ${memberId}（可用：${MEMBER_IDS.join(', ')}）`);
  const rng = eng.rngLedger.members[memberId].rngConstantAcrossLods;
  const card = eng.cardScale.members[memberId].value;
  const input = {
    member: memberId,
    tri: { slot0: { ...tri.slot0 } },
    density: { fixedWindowM25: eng.densitySpectrum.fixedWindowHistorical.members[memberId] },
    uvFrameThresholds: [...eng.uvFrameDomains.members[memberId].thresholds],
  };
  if (Array.isArray(card)) input.cardScale = [...card];
  if (typeof rng === 'number') input.rngConstantAcrossLods = rng;
  return input;
}

// ═══════════════════════════════════════════════════════════════════
// Diff 生成器：新成员（或既有成员自比）vs 族基线
// ═══════════════════════════════════════════════════════════════════

const IN_BAND = '命中带内';
const OUT_OF_BAND = '超带';
const UNCOVERED = '基线未覆盖（新维度）';

/** 维度注册表：key = 输入顶层键路径；judge 返回 { verdict, detail } */
function buildDimensionRegistry(eng) {
  const dims = [];

  dims.push({
    label: 'tri 带 · High（slot-0 实数 vs 家族预算行）',
    consumes: ['tri'],
    read: (m) => m?.tri?.slot0?.high,
    baselineDesc: () => '≤ 40000（三角形实数，家族预算行 High）',
    judge: (v) =>
      v <= eng.budgetRow.high.max && (eng.budgetRow.high.min === null || v >= eng.budgetRow.high.min)
        ? { verdict: IN_BAND, detail: '≤ 上限 40000' }
        : { verdict: OUT_OF_BAND, detail: '超家族预算行 High ≤40000（lod-spec §5.2）' },
  });
  dims.push({
    label: 'tri 带 · Mid（slot-0 实数 vs 家族预算行）',
    consumes: ['tri'],
    read: (m) => m?.tri?.slot0?.mid,
    baselineDesc: () => '6000–10000（家族预算行 Mid——下限防省面观感塌方）',
    judge: (v) =>
      v >= eng.budgetRow.mid.min && v <= eng.budgetRow.mid.max
        ? { verdict: IN_BAND, detail: '∈ 区间 6000–10000' }
        : { verdict: OUT_OF_BAND, detail: '超家族预算行 Mid 6000–10000（下限防省面观感塌方）' },
  });
  dims.push({
    label: 'tri 带 · Low（slot-0 实数 vs 家族预算行）',
    consumes: ['tri'],
    read: (m) => m?.tri?.slot0?.low,
    baselineDesc: () => '1500–3000（家族预算行 Low）',
    judge: (v) =>
      v >= eng.budgetRow.low.min && v <= eng.budgetRow.low.max
        ? { verdict: IN_BAND, detail: '∈ 区间 1500–3000' }
        : { verdict: OUT_OF_BAND, detail: '超家族预算行 Low 1500–3000' },
  });
  dims.push({
    label: 'Low 壳卡带（slot-0 Low vs 族内实测分布带——参考带）',
    consumes: ['tri'],
    read: (m) => m?.tri?.slot0?.low,
    baselineDesc: () => `[${eng.lowShellBand.familyObservedBand[0]}, ${eng.lowShellBand.familyObservedBand[1]}]（slot-0 Low 实测分布带，非硬门）`,
    judge: (v) => {
      const [lo, hi] = eng.lowShellBand.familyObservedBand;
      return v >= lo && v <= hi
        ? { verdict: IN_BAND, detail: '∈ 四树实测分布带（012.5 #11 闭合证据带）' }
        : {
            verdict: OUT_OF_BAND,
            detail:
              '在族内实测分布带外（参考带非硬门——预算行内即合法；带外值建议附 90m 远景剪影可辨证据，012.5 #11 口径）',
          };
    },
  });
  dims.push({
    label: '密度谱系 · 固定窗 M25 冠带绿',
    consumes: ['density'],
    read: (m) => m?.density?.fixedWindowM25,
    baselineDesc: () => {
      const b = eng.densitySpectrum.fixedWindowHistorical.band;
      return `[${b[0]}, ${b[1]}]%（固定窗历史口径四值带——33.0/34.3/22.8/45.2）`;
    },
    judge: (v) => {
      const [lo, hi] = eng.densitySpectrum.fixedWindowHistorical.band;
      return v >= lo && v <= hi
        ? { verdict: IN_BAND, detail: '∈ 族谱系带（体量 + 叶语言结构差归因口径内）' }
        : {
            verdict: OUT_OF_BAND,
            detail:
              '在族谱系带外——固定窗对体量敏感（口径特性）：小树体量预期稀释 ~10pt+、大树反向偏高；' +
              'Spec 承重半透光疏散结构时低于带不必然缺陷（疏散冠 caveat）；建议按体量归因记档或走树冠投影带口径（槽位预留）',
          };
    },
  });
  dims.push({
    label: '卡尺度（vs 族终值带）',
    consumes: ['cardScale'],
    read: (m) => m?.cardScale,
    baselineDesc: () => `[${eng.cardScale.familyBand[0]}, ${eng.cardScale.familyBand[1]}] m（012.5 #12 三代收敛族带）`,
    judge: (v) => {
      const [lo, hi] = eng.cardScale.familyBand;
      const [a, b] = Array.isArray(v) ? v : [v, v];
      return a >= lo && b <= hi
        ? { verdict: IN_BAND, detail: '成员带 ⊆ 族终值带（中距「面」质量杠杆②满足）' }
        : { verdict: OUT_OF_BAND, detail: '超出族终值带 0.24–0.32（亚像素 <0.2 中距不可辨——杠杆普适族内各叶语言）' };
    },
  });
  dims.push({
    label: 'uv 帧域（vs 族级规范「从 1.0 起连续分域」）',
    consumes: ['uvFrameThresholds'],
    read: (m) => m?.uvFrameThresholds,
    format: (v) => `[${v.map((t) => Number(t).toFixed(1)).join(', ')}]`,
    baselineDesc: () => '阈值从 1.0 起、连续 1.0 步进（1.0/2.0/…；雪松 1.5 为首例历史例外不复制）',
    judge: (v) => {
      const okFrom1 = Array.isArray(v) && v.length > 0 && v[0] === 1.0;
      const okStep =
        Array.isArray(v) && v.every((t, i) => i === 0 || Math.abs(t - v[i - 1] - 1.0) < 1e-9);
      return okFrom1 && okStep
        ? { verdict: IN_BAND, detail: '符合族级规范（012.5 #2：四例三比一成立）' }
        : { verdict: OUT_OF_BAND, detail: '违族级规范「从 1.0 起连续分域」——新成员帧域分配按规范起步（1.5 仅雪松历史例外）' };
    },
  });
  dims.push({
    label: 'rng 账目（恒等约束——族级无统一数值带）',
    consumes: ['rngConstantAcrossLods'],
    read: (m) => m?.rngConstantAcrossLods,
    baselineDesc: () => '约束语义：rng 流三档恒等 + 器官账目零 rng + 皮面恒等（成员恒等值为成员特异，无族级带）',
    judge: () => ({
      verdict: IN_BAND,
      detail: '族基线对本维度只覆盖约束语义（恒等性由测试断言承担——Step 3 共享 Harness 消费 rngLedger）',
    }),
  });
  return dims;
}

/** 核心 Diff：input（单成员 JSON 对象）vs 族基线 → { report, summary, rows } */
export function diffMember(input) {
  const eng = buildEngineeringBaseline();
  const dims = buildDimensionRegistry(eng);
  const memberId = typeof input?.member === 'string' && input.member ? input.member : '<未命名成员>';
  const rows = [];
  const coveredKeys = new Set(['member', ...dims.flatMap((d) => d.consumes)]);

  for (const dim of dims) {
    const value = dim.read(input);
    if (value === undefined || value === null) continue; // 缺省维度不判定
    const { verdict, detail } = dim.judge(value);
    const display = dim.format ? dim.format(value) : value;
    rows.push({ dimension: dim.label, value: display, baseline: dim.baselineDesc(), verdict, detail });
  }

  // 基线未覆盖（新维度）：输入顶层键不在维度注册表消费集内
  for (const key of Object.keys(input ?? {})) {
    if (coveredKeys.has(key)) continue;
    rows.push({
      dimension: `新维度键 \`${key}\``,
      value: JSON.stringify(input[key]).slice(0, 80),
      baseline: '（族基线无对应维度）',
      verdict: UNCOVERED,
      detail: '基线未覆盖——新成员新增语义面信号（非缺陷判定；是否立族级带由 D33.7 增补裁定）',
    });
  }

  const provided = new Set(
    dims.filter((d) => {
      const v = d.read(input);
      return v !== undefined && v !== null;
    }).map((d) => d.label),
  );
  const missingInfo = dims.filter((d) => !provided.has(d.label)).map((d) => d.label);

  const summary = {
    member: memberId,
    checked: rows.length,
    inBand: rows.filter((r) => r.verdict === IN_BAND).length,
    outOfBand: rows.filter((r) => r.verdict === OUT_OF_BAND).length,
    uncovered: rows.filter((r) => r.verdict === UNCOVERED).length,
  };

  const lines = [];
  lines.push(`# ConiferBaseline Diff —— ${memberId} vs 族基线`);
  lines.push('');
  lines.push(`> 基线：conifer-engineering-baseline.json @schema ${SCHEMA_VERSION}（baseline ${BASELINE_VERSION}，T012 四成员 + T012.6 第五成员龙柏）`);
  lines.push(`> 判定三类：${IN_BAND} / ${OUT_OF_BAND} / ${UNCOVERED}`);
  lines.push('');
  lines.push('## 判定总表');
  lines.push('');
  lines.push('| 维度 | 输入值 | 基线带 / 规则 | 判定 | 说明 |');
  lines.push('|---|---|---|---|---|');
  for (const r of rows) {
    const valueText = Array.isArray(r.value) ? `[${r.value.join(', ')}]` : String(r.value);
    lines.push(`| ${r.dimension} | ${valueText} | ${r.baseline} | **${r.verdict}** | ${r.detail} |`);
  }
  lines.push('');
  lines.push('## 汇总');
  lines.push('');
  lines.push(
    `- 命中带内 **${summary.inBand}** ｜ 超带 **${summary.outOfBand}** ｜ 基线未覆盖（新维度）**${summary.uncovered}**（共判定 ${summary.checked} 项）`,
  );
  if (summary.outOfBand === 0 && summary.uncovered === 0 && summary.checked > 0) {
    lines.push('- **全命中**：与族基线零冲突（对账通过）。');
  } else if (summary.checked > 0) {
    lines.push('- 存在带外/未覆盖项：见上表说明列（超带项须归因记档或校准；新维度项走 D33.7 增补判定）。');
  }
  if (missingInfo.length > 0) {
    lines.push(`- 信息性（不判定）：输入未提供维度 ${missingInfo.map((l) => `「${l}」`).join('、')}。`);
  }
  lines.push('');
  return { report: lines.join('\n'), summary, rows };
}

// ═══════════════════════════════════════════════════════════════════
// 生成入口
// ═══════════════════════════════════════════════════════════════════

export function generateBaseline(outDir) {
  mkdirSync(outDir, { recursive: true });
  const files = {
    [PRODUCT_REALITY_MD]: renderRealityBaselineMarkdown(),
    [PRODUCT_ENG_JSON]: `${JSON.stringify(buildEngineeringBaseline(), null, 2)}\n`,
    [PRODUCT_ENG_MD]: renderEngineeringBaselineMarkdown(),
  };
  for (const [name, content] of Object.entries(files)) {
    writeFileSync(join(outDir, name), content);
  }
  return Object.keys(files).map((name) => join(outDir, name));
}

// ── CLI ────────────────────────────────────────────────────
const isMain = process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const [cmd, ...rest] = process.argv.slice(2);

  if (cmd === 'generate' || cmd === undefined) {
    const outDir = rest[0] ? resolve(rest[0]) : join(root, DEFAULT_OUT_DIR);
    const files = generateBaseline(outDir);
    for (const f of files) console.log(`  已生成 ${f}`);
    console.log(`[conifer-baseline] OK：双源三产物 → ${outDir}`);
  } else if (cmd === 'diff') {
    const args = rest;
    const memberFlag = args.findIndex((a) => a === '--member');
    const outFlag = args.findIndex((a) => a === '--out');
    let input;
    let inputDesc;
    if (memberFlag !== -1) {
      const id = args[memberFlag + 1];
      input = buildMemberInputFromBaseline(id);
      inputDesc = `--member ${id}（自比通道——输入由族基线抽取）`;
    } else {
      const file = args.find((a) => !a.startsWith('--'));
      if (!file) {
        console.error('用法：node scripts/conifer-baseline.mjs diff <member.json> [--out report.md] | diff --member <id>');
        process.exit(1);
      }
      input = JSON.parse(readFileSync(resolve(file), 'utf8'));
      inputDesc = resolve(file);
    }
    const { report, summary } = diffMember(input);
    const outFile = outFlag !== -1 ? resolve(args[outFlag + 1]) : null;
    if (outFile) {
      writeFileSync(outFile, report);
      console.log(`[conifer-baseline] diff 报告 → ${outFile}`);
    } else {
      console.log(report);
    }
    console.error(
      `[conifer-baseline] diff 汇总：输入 ${inputDesc} ｜ 命中 ${summary.inBand} / 超带 ${summary.outOfBand} / 未覆盖 ${summary.uncovered}`,
    );
  } else {
    console.error(
      '用法：\n' +
        '  node scripts/conifer-baseline.mjs generate [outDir]   # 生成双源三产物（默认 docs/procedural-assets/baselines）\n' +
        '  node scripts/conifer-baseline.mjs diff <member.json> | --member <id> [--out <file.md>]',
    );
    process.exit(1);
  }
}
