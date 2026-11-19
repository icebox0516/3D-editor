export interface ZephyranthesCardVDomains {
  fanLeaf: { vBase: number; vTip: number };
  scapeCard: { vBase: number; vTip: number };
  tube: { vBase: number; vTip: number };
  flower: { vBase: number; vTip: number };
}

export const ZEPHYRANTHES_CARD_V_DOMAINS: ZephyranthesCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

export const ZEPHYRANTHES_FLOWER_CARD_W_MID = 0.054;
