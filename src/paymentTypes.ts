export interface VerifiedPlayer {
  uid: string;
  region: 'IND';
  nickname: string;
  level: number;
  likes?: number;
  clan?: string;
  profileVersion?: 2;
  headPic?: string;
  signature?: string;
  clothes?: string[];
}

export interface ReceiptProduct {
  category: 'diamonds' | 'passes' | 'rare-bundles' | 'emotes';
  name: string;
  imageUrl?: string;
  subtitle?: string;
  baseDiamonds?: number;
  bonusDiamonds?: number;
}
export interface ReceiptPlayer { uid: string; nickname?: string; avatarUrl?: string }
export interface CheckoutOrder {
  orderId: string;
  total: string;
  itemId?: string;
  itemName?: string;
  status: 'pending' | 'confirmed' | 'expired' | 'review' | 'failed' | 'cancelled';
  expiresAt: number;
  serverTime: number;
  qr?: string;
  upiUri?: string;
  receiptProduct?: ReceiptProduct;
  receiptPlayer?: ReceiptPlayer;
  merchantName?: string;
}

export interface CheckoutAccess {
  orderId: string;
  access: string;
}

export interface PlayerDetailField { label: string; value: string }
export interface FullPlayerProfile { player: VerifiedPlayer; sections: {title:string;fields:PlayerDetailField[]}[]; retrievedAt:string }
