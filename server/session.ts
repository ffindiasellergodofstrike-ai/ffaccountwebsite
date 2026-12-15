import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { ServerResponse } from 'node:http';
import type { ApiRequest } from './http.ts';
import { HttpError } from './http.ts';
import type { VerifiedPlayer } from '../src/paymentTypes.ts';

const cookieName = 'kp-player';
const lifetime = 8 * 60 * 60;

export function digest(scope: string, value: string) {
  const secret = process.env.SHOP_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new HttpError(503, 'Store verification is temporarily unavailable.');
  return createHmac('sha256', secret).update(scope + ':' + value).digest('hex');
}

export function sign<T extends object>(scope: string, data: T, seconds: number) {
  const payload = Buffer.from(JSON.stringify({ data, expires: Date.now() + seconds * 1000 })).toString('base64url');
  return payload + '.' + digest(scope, payload);
}

export function readSigned<T>(scope: string, token: unknown): T | null {
  if (typeof token !== 'string' || token.length > 2200) return null;
  const match = /^([A-Za-z0-9_-]+)\.([a-f0-9]{64})$/.exec(token);
  if (!match) return null;
  const [, payload, signature] = match;
  if (!timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(digest(scope, payload), 'hex'))) return null;
  try {
    const value = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Number.isFinite(value.expires) && Date.now() < value.expires ? value.data as T : null;
  } catch {
    return null;
  }
}

export type PlayerSession = { player: VerifiedPlayer; nonce: string };

export function playerSession(req: ApiRequest) {
  const cookie = req.headers.cookie?.split(';').map(part => part.trim()).find(part => part.startsWith(cookieName + '='));
  return readSigned<PlayerSession>('player', cookie?.slice(cookieName.length + 1));
}

export function setPlayer(res: ServerResponse, player?: VerifiedPlayer) {
  const token = player ? sign<PlayerSession>('player', { player, nonce: randomBytes(18).toString('hex') }, lifetime) : '';
  const secure = process.env.NODE_ENV === 'production' || process.env.VERCEL ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${cookieName}=${token}; Max-Age=${player ? lifetime : 0}; Path=/api; HttpOnly; SameSite=Lax${secure}`);
}
