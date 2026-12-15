import type { ReceiptPlayer, ReceiptProduct, VerifiedPlayer } from '../src/paymentTypes.ts';
import type { ShopItem } from '../src/types.ts';
import { itemId } from './player-profile.ts';
import { sign } from './session.ts';
import { isPlayerUid } from '../src/utils/playerUid.ts';

export type ReceiptSnapshot = { uid: string; nickname: string; headPic?: string };
export function receiptSnapshot(player: VerifiedPlayer): ReceiptSnapshot {
  const headPic=itemId(player.headPic);
  return {uid:player.uid,nickname:player.nickname,...(headPic?{headPic}:{})};
}
export function receiptPlayer(uid: unknown, snapshot?: ReceiptSnapshot, current?: VerifiedPlayer): ReceiptPlayer | undefined {
  if(typeof uid!=='string'||!isPlayerUid(uid))return undefined;
  const matching=snapshot?.uid===uid?snapshot:current?.uid===uid?current:undefined;
  const id=itemId(matching?.headPic);
  const avatarUrl=id?'/api/player-image?id='+encodeURIComponent(id)+'&receipt='+encodeURIComponent(sign('receipt-avatar',{id},600)):undefined;
  return {uid,...(matching?.nickname?{nickname:matching.nickname}:{}),...(avatarUrl?{avatarUrl}:{})};
}
export function receiptProduct(item: ShopItem | undefined, orderName: unknown): ReceiptProduct | undefined {
  if(!item?.requiresUid||item.categoryId==='rare-accounts')return undefined;
  const name=typeof orderName==='string'&&orderName.trim()?orderName:item.name;
  const url=item.diamondPack?'/assets/store/diamond-package.webp':item.thumbnailUrl??item.imageUrl;
  const imageUrl=typeof url==='string'&&/^\/assets\/[A-Za-z0-9_./-]+$/.test(url)&&!url.includes('..')?url:undefined;
  return {category:item.categoryId,name,...(imageUrl?{imageUrl}:{}),...(item.diamondPack?{baseDiamonds:item.diamondPack.baseDiamonds,bonusDiamonds:item.diamondPack.firstTimeBonus}:{subtitle:item.subtitle})};
}
