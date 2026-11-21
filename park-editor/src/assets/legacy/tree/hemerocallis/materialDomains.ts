/**
 * 萱草（asset_herb_hemerocallis）冻结卡域常量单源（Task 5a 迁移第四文件，
 * 阶段 1 miscanthus/zephyranthes 同型）：旧区 hemerocallisGeometry 的冻结
 * 接口 1/2（花卡宽 HEMEROCALLIS_FLOWER_CARD_W_MID＝0.125＋四域卡组 v 域
 * HEMEROCALLIS_CARD_V_DOMAINS）下沉至此——几何与材质共同消费，主线程材质
 * 不再 import 几何模块；单源不双写（阶段 1 asset-migration.md 同款记档）。
 */
export interface HemerocallisCardVDomains {
  fanLeaf: { vBase: number; vTip: number };
  scapeCard: { vBase: number; vTip: number };
  tube: { vBase: number; vTip: number };
  flower: { vBase: number; vTip: number };
}

export const HEMEROCALLIS_CARD_V_DOMAINS: HemerocallisCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

export const HEMEROCALLIS_FLOWER_CARD_W_MID = 0.125;
