import { HttpError } from './http.ts';
import type { VerifiedPlayer } from '../src/paymentTypes.ts';
import { wrongUidMessage } from '../src/utils/playerUid.ts';

export function privateGateway() {
  try {
    const url = new URL((process.env.PRIVATE_GATEWAY_URL || '').trim());
    if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash ||
        (process.env.GATEWAY_SHARED_SECRET || '').length < 16) throw new Error();
    if (url.pathname === '/') url.pathname = '/gateway';
    return url;
  } catch {
    throw new HttpError(503, 'UID verification is temporarily unavailable.');
  }
}

export function gatewayHeaders(accept = 'application/json') {
  return { Accept: accept, 'X-Gateway-Secret': process.env.GATEWAY_SHARED_SECRET || '' };
}

function boundedText(value: unknown, bytes: number) {
  if (typeof value !== 'string') return '';
  let result = '';
  for (const c of value.trim()) {
    if (Buffer.byteLength(result + c, 'utf8') > bytes) break;
    result += c;
  }
  return result;
}
export function itemId(value: unknown): string | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined;
  const id = String(value);
  return /^\d{6,12}$/.test(id) ? id : undefined;
}

export function normalizeProfile(uid: string, data: any): VerifiedPlayer {
  const info = data?.basicInfo;
  if (info?.region && String(info.region).toUpperCase() !== 'IND') throw new HttpError(404, wrongUidMessage);
  const nickname = boundedText(info?.nickname, 160);
  if (String(info?.accountId) !== uid || !nickname || info.level == null ||
      !Number.isSafeInteger(Number(info.level)) || Number(info.level) < 1) {
    throw new HttpError(502, 'The UID service did not return a matching India player profile.');
  }
  const headPic = itemId(info.headPic);
  const signature = boundedText(data?.socialInfo?.signature, 240);
  const clan = boundedText(data?.clanBasicInfo?.clanName, 120);
  const clothes = Array.isArray(data?.profileInfo?.clothes)
    ? [...new Set<string>(data.profileInfo.clothes.map(itemId).filter((id: string | undefined): id is string => Boolean(id)))].slice(0, 16) : [];
  const likes = info.liked == null ? undefined : Number(info.liked);
  return {
    uid, region: 'IND', nickname, level: Number(info.level), profileVersion: 2,
    ...(likes !== undefined && Number.isSafeInteger(likes) && likes >= 0 ? { likes } : {}),
    ...(clan ? { clan } : {}), ...(signature ? { signature } : {}),
    ...(headPic ? { headPic } : {}), clothes,
  };
}
