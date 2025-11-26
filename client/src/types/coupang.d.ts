interface PartnersCoupang {
  G: (config: {
    id: number;
    trackingCode: string;
    subId: null | string;
    template: string;
    width: string;
    height: string;
  }) => void;
}

declare global {
  interface Window {
    PartnersCoupang?: PartnersCoupang;
  }
}

export {};
