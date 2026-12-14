import { api, clientIp, HttpError, jsonBody } from '../server/http.ts';
import { playerSession, setPlayer } from '../server/session.ts';
import type { FullPlayerProfile, VerifiedPlayer } from '../src/paymentTypes.ts';
import { isPlayerUid, wrongUidMessage } from '../src/utils/playerUid.ts';
import { privateGateway, gatewayHeaders, normalizeProfile } from '../server/player-profile.ts';
import { buildPlayerDetails } from '../server/player-details.ts';
const detailedProfiles = new Map<string,{data:FullPlayerProfile;expires:number}>();

const recent = new Map<string, { count: number; expires: number }>();
const profiles = new Map<string, { player: VerifiedPlayer | null; expires: number }>();
const pendingProfiles = new Map<string, Promise<VerifiedPlayer>>();

function cacheProfile(uid: string, player: VerifiedPlayer | null) {
  if (profiles.size >= 500) {
    const oldest = profiles.keys().next().value;
    if (oldest) profiles.delete(oldest);
  }
  profiles.set(uid, { player, expires: Date.now() + (player ? 120_000 : 25_000) });
}

async function cachedLookup(uid: string) {
  const cached = profiles.get(uid);
  if (cached && cached.expires > Date.now()) {
    if (!cached.player) throw new HttpError(404, wrongUidMessage);
    return cached.player;
  }
  const pending = pendingProfiles.get(uid);
  if (pending) return pending;
  const request = lookupPlayer(uid).then(player => {
    cacheProfile(uid, player);
    return player;
  }).catch(error => {
    if (error instanceof HttpError && error.status === 404) cacheProfile(uid, null);
    throw error;
  }).finally(() => pendingProfiles.delete(uid));
  pendingProfiles.set(uid, request);
  return request;
}

function checkLimit(key: string) {
  const now = Date.now();
  for (const [ip, window] of recent) if (window.expires <= now) recent.delete(ip);
  const entry = recent.get(key) ?? { count: 0, expires: now + 60_000 };
  if (entry.count >= 15 || (!recent.has(key) && recent.size >= 2000)) {
    throw new HttpError(429, 'Please wait a minute before checking another UID.');
  }
  entry.count++;
  recent.set(key, entry);
}

export async function lookupPlayer(uid: string): Promise<VerifiedPlayer> {
  const target = privateGateway();
  target.searchParams.set('u', uid);
  target.searchParams.set('s', 'ind');
  const deadline = Date.now() + 14_500;
  for (let attempt = 0; attempt < 2; attempt++) {
    let response: Response;
    try {
      response = await fetch(target, { headers: gatewayHeaders(), redirect: 'error',
        signal: AbortSignal.timeout(Math.max(1, Math.min(deadline - Date.now(), attempt === 0 ? 9000 : 14500))) });
    } catch {
      if (attempt === 0 && Date.now() < deadline) continue;
      throw new HttpError(502, 'The UID service could not be reached. Please try again.');
    }
    if ([408, 500, 502, 503, 504].includes(response.status) && attempt === 0 && Date.now() < deadline) {
      await response.body?.cancel().catch(() => {});
      continue;
    }
    const data = await response.json().catch(() => null);
    if (response.status === 404 || data?.code === 'PLAYER_DATA_NOT_FOUND') throw new HttpError(404, wrongUidMessage);
    if (!response.ok) throw new HttpError(502, 'The UID service is temporarily unavailable.');
    const player=normalizeProfile(uid,data);
    if(detailedProfiles.size>=200){const oldest=detailedProfiles.keys().next().value;if(oldest)detailedProfiles.delete(oldest);}
    detailedProfiles.set(uid,{data:buildPlayerDetails(player,data),expires:Date.now()+120_000});
    return player;
  }
  throw new HttpError(502, 'The UID service is temporarily unavailable.');
}

export default api(async (req, res) => {
  if (req.method === 'GET') {
    const session = playerSession(req);
    const player = session?.player;
    if(new URL(req.url||'/','https://localhost').searchParams.get('details')==='1'){
      if(!session||!player||player.profileVersion!==2)throw new HttpError(401,'Verify your Player UID first.');
      checkLimit(clientIp(req) ?? 'unknown');
      let full=detailedProfiles.get(player.uid);
      if(!full||full.expires<=Date.now()){profiles.delete(player.uid);await cachedLookup(player.uid);full=detailedProfiles.get(player.uid);}
      if(!full)throw new HttpError(502,'Player details are temporarily unavailable.');
      return full.data;
    }
    return { player: player?.profileVersion === 2 ? player : null };
  }
  if (req.method === 'DELETE') {
    setPlayer(res);
    return { player: null };
  }
  if (req.method !== 'POST') throw new HttpError(405, 'Method not allowed.');
  const body = await jsonBody(req);
  const uid = typeof body.uid === 'string' ? body.uid.trim() : '';
  if (!isPlayerUid(uid)) throw new HttpError(400, wrongUidMessage);
  const active = playerSession(req)?.player;
  if (active?.uid === uid && active.profileVersion === 2) return { player: active };
  checkLimit(clientIp(req) ?? 'unknown');
  const player = await cachedLookup(uid);
  setPlayer(res, player);
  return { player };
});
