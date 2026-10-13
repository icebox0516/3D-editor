// 3a 密度修复轮诊断探针（临时——收尾删）：卡人口 y/r 分布 + 骨架外冠包络 + 簇/枝分级位置
import { mulberry32 } from '../../../src/core/random';
import { morphSeedOf } from '../../../src/domain/assets';
import { buildCamelliaGeometry } from '../../../src/runtime/procedural/tree/camellia/camelliaGeometry';
import { CAMELLIA_SHAPE_PROFILES } from '../../../src/runtime/procedural/tree/camellia/camelliaShapeProfile';

const r = buildCamelliaGeometry(mulberry32(morphSeedOf('asset_shrub_camellia', 0)), CAMELLIA_SHAPE_PROFILES[0]!, 'high', 'default');
const s = r.stats;
const g = r.geometry;
const pos = g.getAttribute('position');

// 卡中心 y/r 直方图（组 1 顶点 → 卡中心 = 四角均值）
const uv = g.getAttribute('uv');
const cardCenters = [];
for (let i = 0; i < pos.count; i++) {
  if (uv.getY(i) < 6.0 && uv.getY(i) >= 0.0) {
    // 每卡 6 顶点同卡心——按顶点粗采（6x 权重均匀，分布形状不变）
  }
}
// 用 stats.clusterLeaves 不够——直接扫 clusters + 逐簇卡由 geometry 重建太绕；改用几何顶点：
const leafY = [], leafR = [], flowY = [], flowR = [];
let v = 0;
const seen = new Set();
for (let i = 0; i < pos.count; i++) {
  const vv = uv.getY(i);
  if (vv < 6.0) {
    leafY.push(pos.getY(i)); leafR.push(Math.hypot(pos.getX(i), pos.getZ(i)));
  } else if (vv >= 3.0 && vv < 6.0) {
    flowY.push(pos.getY(i)); flowR.push(Math.hypot(pos.getX(i), pos.getZ(i)));
  }
}
const histo = (arr, lo, hi, n) => {
  const bins = new Array(n).fill(0);
  for (const x of arr) { const b = Math.min(n - 1, Math.max(0, Math.floor((x - lo) / (hi - lo) * n))); bins[b]++; }
  return bins;
};
const pct = (arr, p) => { const a = [...arr].sort((u, w) => u - w); return a[Math.floor(a.length * p)]; };

console.log('== slot-0 default High ==');
console.log('cards:', s.leafCards + s.flowerCards, 'leaf:', s.leafCards, 'flower:', s.flowerCards, 'candidates:', s.cardCandidates, 'chanRej:', s.channelRejects, 'gradRej:', s.gradientRejects);
console.log('topY(冠参考系):', s.crownCenterY, 'crownR:', s.crownRadius.toFixed(3), 'crownHalfH:', s.crownHalfHeight.toFixed(3));
console.log('clusters kept:', s.clusters.length, 'culled:', s.clustersCulled);
console.log('骨架 maxY(贴地前由 crownCenterY/0.52 反推):', (s.crownCenterY / 0.52).toFixed(2));
console.log('leaf 顶点 y p10/50/90:', pct(leafY, .1).toFixed(2), pct(leafY, .5).toFixed(2), pct(leafY, .9).toFixed(2));
console.log('leaf 顶点 r p10/50/90/max:', pct(leafR, .1).toFixed(2), pct(leafR, .5).toFixed(2), pct(leafR, .9).toFixed(2), Math.max(...leafR).toFixed(2));
console.log('leaf y 直方图 (0-2.6m, 0.2m 桶):', histo(leafY, 0, 2.6, 13).join(','));
console.log('leaf r 直方图 (0-1.4m, 0.1m 桶):', histo(leafR, 0, 1.4, 14).join(','));
console.log('flower r p50/max:', pct(flowR, .5).toFixed(2), Math.max(...flowR).toFixed(2));
console.log('flower y p10/50/90:', pct(flowY, .1).toFixed(2), pct(flowY, .5).toFixed(2), pct(flowY, .9).toFixed(2));
console.log('qCandidates:', s.qCandidates.join(','), ' qSurvived:', s.qSurvived.join(','));
// 簇位分布
const clY = s.clusters.map(c => c.cy), clR = s.clusters.map(c => Math.hypot(c.cx, c.cz));
console.log('cluster y 直方图:', histo(clY, 0, 2.6, 13).join(','));
console.log('cluster r p50/p90/max:', pct(clR, .5).toFixed(2), pct(clR, .9).toFixed(2), Math.max(...clR).toFixed(2));
console.log('cluster r 直方图:', histo(clR, 0, 1.4, 14).join(','));
console.log('cluster radius min/mean/max:', s.clusterLeafMin, s.clusterLeafMean.toFixed(1), s.clusterLeafMax);
console.log('L1 attach Ys:', s.l1AttachYs.map((y) => y.toFixed(2)).join(','));
console.log('stems lean/len/topY:', s.stems.map((st) => `${st.leanDeg.toFixed(0)}°/${st.length.toFixed(2)}/${st.topY.toFixed(2)}`).join(' '));
// 桌面校验：几何顶点 minY=0（贴地后）
console.log('bbox: x', Math.min(...Array.from({length: pos.count}, (_, i) => pos.getX(i))).toFixed(2), '→', Math.max(...Array.from({length: pos.count}, (_, i) => pos.getX(i))).toFixed(2));
