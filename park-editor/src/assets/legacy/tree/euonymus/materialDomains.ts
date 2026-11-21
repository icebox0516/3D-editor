/**
 * 冬青卫矛（asset_shrub_euonymus）冻结卡域常量单源（Task 8a 迁移第四文件，
 * 阶段 1 miscanthus/zephyranthes、Task 5a hemerocallis/ophiopogon 同型）：
 * 旧区 euonymusGeometry 的叶域 uv 常量（LEAF_UV_V_BASE/TIP＝叶卡域 v 分配）
 * 与皮组枝龄编码域基（v = 6.0 + ageNorm·0.97——域路由阈值与枝龄门控消费）
 * 下沉至此——几何与材质共同消费，主线程材质不 import 几何模块；单源不双写
 * （docs/acceptance/stage2/asset-migration.md 同款记档）。
 */
export interface EuonymusCardVDomains {
  /** 叶簇卡域（卡根〔叶基〕0.0 → 卡尖〔叶尖〕5.95——<6 守卫与皮域严格隔离）。 */
  leafCard: { vBase: number; vTip: number };
  /** 皮组枝龄编码域（v = vBase + ageNorm·0.97，老 0 → 嫩 1；vBase＝深度/表面域路由阈值）。 */
  bark: { vBase: number; vTip: number };
}

export const EUONYMUS_CARD_V_DOMAINS: EuonymusCardVDomains = {
  leafCard: { vBase: 0.0, vTip: 5.95 },
  bark: { vBase: 6.0, vTip: 6.97 },
};
