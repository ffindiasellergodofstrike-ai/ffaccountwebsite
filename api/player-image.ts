import { sameOrigin, type ApiRequest, HttpError } from '../server/http.ts';
import type { ServerResponse } from 'node:http';
import { playerSession, readSigned } from '../server/session.ts';
import { privateGateway, gatewayHeaders, itemId } from '../server/player-profile.ts';

const MAX_IMAGE = 2_000_000;

export default async function handler(req: ApiRequest, res: ServerResponse) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  try {
    sameOrigin(req);
    if (req.method !== 'GET') throw new HttpError(405, 'Method not allowed.');
    const session = playerSession(req);
    const player = session?.player;
    const query = new URL(req.url || '/', 'https://localhost').searchParams;
    const id = itemId(query.get('id'));
    const receipt=readSigned<{id:string}>('receipt-avatar',query.get('receipt'));
    const sessionAllowed=Boolean(player&&(id===player.headPic||player.clothes?.includes(id??'')));
    if (!id || (!sessionAllowed && receipt?.id!==id)) throw new HttpError(404, 'Image not found.');
    const url = privateGateway();
    url.searchParams.set('img', id);
    const response = await fetch(url, { headers: gatewayHeaders('image/png, image/jpeg, image/webp'), redirect: 'error', signal: AbortSignal.timeout(6500) });
    const type = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    if (!response.ok || !['image/png','image/jpeg','image/webp'].includes(type) || !response.body ||
        Number(response.headers.get('content-length')) > MAX_IMAGE) throw new HttpError(404, 'Image not available.');
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_IMAGE) { await reader.cancel(); throw new HttpError(404, 'Image not available.'); }
        chunks.push(value);
      }
    } finally { reader.releaseLock(); }
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'private, max-age=300');
    res.end(Buffer.concat(chunks));
  } catch (error) {
    res.statusCode = error instanceof HttpError ? error.status : 502;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Image not available.');
  }
}
