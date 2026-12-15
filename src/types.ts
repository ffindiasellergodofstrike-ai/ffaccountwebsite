export interface ShopItem {
  id: string;
  name: string;
  priceInr: number;
  description?: string;
}

export interface AccountListing {
  id: string;
  uid?: string;
  reference?: string;
  title?: string;
  level?: number;
  primeLevel?: number;
  priceInr: number;
  bundles?: number;
  tops?: number;
  maxEvo?: number;
  evoGuns?: number;
  emotes?: number;
  likes?: number;
  featured?: boolean;
  inStock: boolean;
  server: string;
  loginType?: string;
  cover: string;
  photos: string[];
  videoFile?: string;
  videoUrl?: string;
  highlights: string[];
  tags: string[];
  description?: string;
  source?: 'inventory' | 'idsell';
}

export interface IdsellEntry {
  id: string;
  uid?: string;
  reference?: string;
  level?: number;
  primeLevel?: number;
  priceInr: number;
  bundles?: number;
  tops?: number;
  maxEvo?: number;
  evoGuns?: number;
  likes?: number;
  inStock: boolean;
  cover?: string;
  photos?: string[];
  videoFile?: string;
  videoUrl?: string;
  highlights?: string[];
  tags?: string[];
  description?: string;
}
