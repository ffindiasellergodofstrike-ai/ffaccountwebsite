export type CategoryId =
  | 'diamonds'
  | 'passes'
  | 'rare-bundles'
  | 'emotes'
  | 'rare-accounts';

export interface DiamondPack {
  baseDiamonds: number;
  firstTimeBonus: number;
  totalDiamonds: number;
  isPopular: boolean;
}

export interface ShopItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  subtitle: string;
  priceInr: number;
  originalPriceInr?: number;
  diamondPack?: DiamondPack;
  imageUrl?: string;
  imageGallery?: string[];
  imageLabels?: string[];
  thumbnailUrl?: string;
  deliveryType?: string;
  rarityLabel: string;
  region: string;
  requiresUid: boolean;
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
}

export interface CategoryMeta {
  id: CategoryId;
  index: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  deliverySummary?: string;
  imageUrl?: string;
  imageAlt: string;
  visualType: 'image' | 'emotes-art' | 'accounts-art';
}

export interface PolicyDocument {
  id: string;
  title: string;
  summary: string;
  lastUpdated: string;
  sections: {
    heading: string;
    body: string;
    points?: string[];
  }[];
}
