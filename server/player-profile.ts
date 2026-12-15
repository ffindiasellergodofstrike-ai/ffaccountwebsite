import { HttpError } from './http.ts';
import type { VerifiedPlayer } from '../src/paymentTypes.ts';

export function privateGateway(): URL {
  const raw = process.env.PRIVATE_GATEWAY_URL?.trim();
  if (!raw) {
    throw new HttpError(503, 'The UID verification service is not configured.');
  }
  try {
    return new URL(raw);
  } catch {
    throw new HttpError(503, 'The UID verification service configuration is invalid.');
  }
}

export function gatewayHeaders(accept = 'application/json'): Record<string, string> {
  const headers: Record<string, string> = { Accept: accept };
  const secret = process.env.GATEWAY_SHARED_SECRET?.trim();
  if (secret) {
    headers['X-Gateway-Secret'] = secret;
  }
  return headers;
}

export function itemId(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return /^[A-Za-z0-9_-]{1,64}$/.test(trimmed) ? trimmed : null;
}

export function normalizeProfile(uid: string, raw: unknown): VerifiedPlayer {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const basic = (obj.basicInfo && typeof obj.basicInfo === 'object' ? obj.basicInfo : obj) as Record<string, unknown>;
  const profile = (obj.profileInfo && typeof obj.profileInfo === 'object' ? obj.profileInfo : {}) as Record<string, unknown>;
  const clan = (obj.clanBasicInfo && typeof obj.clanBasicInfo === 'object' ? obj.clanBasicInfo : {}) as Record<string, unknown>;

  const nickname =
    typeof basic.nickname === 'string' && basic.nickname.trim()
      ? basic.nickname.trim()
      : `Player ${uid}`;
  const level = typeof basic.level === 'number' && Number.isFinite(basic.level) ? basic.level : 1;
  const region = typeof basic.region === 'string' && basic.region.trim() ? basic.region.trim() : 'IND';
  const likes = typeof basic.liked === 'number' && Number.isFinite(basic.liked) ? basic.liked : undefined;
  const headPic = basic.headPic != null ? String(basic.headPic) : undefined;
  const clothes = Array.isArray(profile.clothes) ? profile.clothes.map(String) : undefined;
  const clanName = typeof clan.clanName === 'string' && clan.clanName.trim() ? clan.clanName.trim() : undefined;

  return {
    uid,
    nickname,
    level,
    region,
    profileVersion: 2,
    ...(headPic ? { headPic } : {}),
    ...(clothes ? { clothes } : {}),
    ...(clanName ? { clanName } : {}),
    ...(likes !== undefined ? { likes } : {}),
  };
}
