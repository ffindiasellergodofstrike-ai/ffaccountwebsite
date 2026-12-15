export interface VerifiedPlayer {
  uid: string;
  nickname: string;
  level: number;
  region: string;
  profileVersion: number;
  headPic?: string;
  clothes?: string[];
  clanName?: string;
  likes?: number;
}

export interface FullPlayerProfile {
  player: VerifiedPlayer;
  accountInfo: {
    uid: string;
    nickname: string;
    level: number;
    region: string;
    likes?: number;
    clanName?: string;
    rankScore?: number;
    csRankPoints?: number;
    signature?: string;
  };
  equippedItems: string[];
}

export interface ReceiptProduct {
  id: string;
  name: string;
  priceInr?: number;
}

export interface CheckoutOrder {
  orderId: string;
  total: string;
  status: 'pending' | 'confirmed' | 'expired' | 'review' | 'failed' | 'cancelled';
  itemId?: string;
  itemName?: string;
  expiresAt: number;
  serverTime: number;
  receiptProduct?: ReceiptProduct;
  receiptPlayer?: VerifiedPlayer;
  qr?: string;
  upiUri?: string;
  merchantName?: string;
}
