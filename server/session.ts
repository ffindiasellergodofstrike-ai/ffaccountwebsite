import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { ServerResponse } from 'node:http';
import type { ApiRequest } from './http.ts';
import type { VerifiedPlayer } from '../src/paymentTypes.ts';

const COOKIE_NAME = 'ff_player_session';
const fallbackSecret = randomBytes(32).toString('hex');

function secretKey(): string {
  const configured = process.env.SHOP_SESSION_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : fallbackSecret;
}

export function digest(purpose: string, payload: string): string {
  return createHmac('sha256', secretKey())
    .update(purpose + ':' + payload)
    .digest('hex');
}

interface SignedEnvelope<T> {
  p: string;
  e: number;
  d: T;
}

export function sign<T>(purpose: string, payload: T, ttlSeconds: number): string {
  const envelope: SignedEnvelope<T> = {
    p: purpose,
    e: Math.floor(Date.now() / 1000) + ttlSeconds,
    d: payload,
  };
  const encoded = Buffer.from(JSON.stringify(envelope), 'utf8').toString('base64url');
  const sig = createHmac('sha256', secretKey()).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function readSigned<T>(purpose: string, token: unknown): T | null {
  if (typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;
  const expected = createHmac('sha256', secretKey()).update(encoded).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SignedEnvelope<T>;
    if (parsed.p !== purpose || !Number.isFinite(parsed.e) || parsed.e < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed.d;
  } catch {
    return null;
  }
}

interface PlayerCookieData {
  nonce: string;
  player: VerifiedPlayer;
}

function parseCookies(header: string | undefined): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!header) return cookies;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

export function playerSession(req: ApiRequest): PlayerCookieData | null {
  const cookies = parseCookies(req.headers.cookie);
  return readSigned<PlayerCookieData>('player-session', cookies[COOKIE_NAME]);
}

export function setPlayer(res: ServerResponse, player?: VerifiedPlayer): void {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  if (!player) {
    res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
    return;
  }
  const token = sign<PlayerCookieData>(
    'player-session',
    { nonce: randomBytes(16).toString('hex'), player },
    7 * 86_400,
  );
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 86_400}${secure}`,
  );
}
