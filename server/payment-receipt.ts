import type { ReceiptProduct, VerifiedPlayer } from '../src/paymentTypes.ts';
import type { ShopItem } from '../src/types.ts';

export interface ReceiptSnapshot {
  uid: string;
  nickname: string;
  level: number;
  region: string;
  headPic?: string;
}

export function receiptSnapshot(player: VerifiedPlayer): ReceiptSnapshot {
  return {
    uid: player.uid,
    nickname: player.nickname,
    level: player.level,
    region: player.region,
    ...(player.headPic ? { headPic: player.headPic } : {}),
  };
}

export function receiptProduct(item: ShopItem | undefined, fallbackName?: string): ReceiptProduct | undefined {
  if (!item && !fallbackName) return undefined;
  return {
    id: item?.id ?? 'legacy',
    name: item?.name ?? fallbackName ?? 'Store Item',
    ...(item ? { priceInr: item.priceInr } : {}),
  };
}

export function receiptPlayer(
  uid: string,
  snapshot?: ReceiptSnapshot,
  current?: VerifiedPlayer,
): VerifiedPlayer | undefined {
  if (current && current.uid === uid) return current;
  if (!snapshot || snapshot.uid !== uid) return undefined;
  return {
    uid: snapshot.uid,
    nickname: snapshot.nickname,
    level: snapshot.level,
    region: snapshot.region,
    profileVersion: 2,
    ...(snapshot.headPic ? { headPic: snapshot.headPic } : {}),
  };
}
