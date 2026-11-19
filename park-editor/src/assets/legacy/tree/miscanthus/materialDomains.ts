export interface MiscanthusCardVDomains {
  fanLeaf: { vBase: number; vTip: number };
  scapeCard: { vBase: number; vTip: number };
  tube: { vBase: number; vTip: number };
  plume: { vBase: number; vTip: number };
}

export const MISCANTHUS_CARD_V_DOMAINS: MiscanthusCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  plume: { vBase: 7.0, vTip: 9.95 },
};
