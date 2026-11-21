/**
 * 麦冬（asset_herb_ophiopogon）冻结卡域常量单源（Task 5a 迁移第四文件，
 * 阶段 1 miscanthus 同型）：旧区 ophiopogonGeometry 的冻结接口 2（四域卡组
 * v 域 OPHIOPOGON_CARD_V_DOMAINS，第四域＝果卡域）下沉至此——几何与材质共同
 * 消费，主线程材质不再 import 几何模块；单源不双写（阶段 1
 * asset-migration.md 同款记档）。
 */
export interface OphiopogonCardVDomains {
  fanLeaf: { vBase: number; vTip: number };
  scapeCard: { vBase: number; vTip: number };
  tube: { vBase: number; vTip: number };
  fruit: { vBase: number; vTip: number };
}

export const OPHIOPOGON_CARD_V_DOMAINS: OphiopogonCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  fruit: { vBase: 7.0, vTip: 9.95 },
};
