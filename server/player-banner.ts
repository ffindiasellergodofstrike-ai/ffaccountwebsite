import { sign, readSigned, type PlayerSession } from './session.ts';
import { itemId } from './player-profile.ts';

type BannerGrant = { uid: string; nonce: string; id: string };
const scope = 'player-banner';

export function bannerUrl(session: PlayerSession, value: unknown) {
  const id = itemId(value);
  if (!id) return undefined;
  const ticket = sign<BannerGrant>(scope,{uid:session.player.uid,nonce:session.nonce,id},600);
  return '/api/player-image?id='+encodeURIComponent(id)+'&banner='+encodeURIComponent(ticket);
}

export function canReadBanner(session: PlayerSession, id: string, ticket: unknown) {
  const grant=readSigned<BannerGrant>(scope,ticket);
  return Boolean(grant && grant.uid===session.player.uid && grant.nonce===session.nonce && grant.id===id);
}
