import { isIP } from 'node:net';
import type { IncomingMessage, ServerResponse } from 'node:http';

export type ApiRequest = IncomingMessage & { body?: unknown };

export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function clientIp(req: ApiRequest) {
  const vercelAddress = req.headers['x-vercel-forwarded-for'];
  if (typeof vercelAddress === 'string') {
    const address = vercelAddress.split(',')[0].trim();
    if (isIP(address)) return address;
  }

  if (process.env.K_SERVICE) {
    const cloudRunAddress = req.headers['x-forwarded-for'];
    if (typeof cloudRunAddress === 'string') {
      const address = cloudRunAddress.split(',')[0].trim();
      if (isIP(address)) return address;
    }
  }

  const remoteAddress = req.socket.remoteAddress;
  return remoteAddress && isIP(remoteAddress) ? remoteAddress : undefined;
}

export async function jsonBody(req: ApiRequest): Promise<Record<string, unknown>> {
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] ?? '')) {
    throw new HttpError(415, 'Use a JSON request.');
  }
  let value = req.body;
  try {
    if (value === undefined || typeof value === 'string' || Buffer.isBuffer(value)) {
      let raw = value === undefined ? '' : String(value);
      if (value === undefined) {
        for await (const chunk of req) {
          raw += chunk.toString();
          if (Buffer.byteLength(raw) > 8192) throw new HttpError(413, 'Request is too large.');
        }
      }
      value = JSON.parse(raw);
    }
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(400, 'Invalid JSON request.');
  }
  if (!value || typeof value !== 'object' || Array.isArray(value) || Buffer.byteLength(JSON.stringify(value)) > 8192) {
    throw new HttpError(400, 'Invalid request body.');
  }
  return value as Record<string, unknown>;
}

export function sameOrigin(req: ApiRequest) {
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (req.headers['sec-fetch-site'] === 'cross-site' ||
      (origin && origin !== `https://${host}` && !(process.env.NODE_ENV === 'development' && origin === `http://${host}`))) {
    throw new HttpError(403, 'Open checkout from Free Fire Account Market.');
  }
}

export function api(handler: (req: ApiRequest, res: ServerResponse) => Promise<unknown>) {
  return async (req: ApiRequest, res: ServerResponse) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      sameOrigin(req);
      const result = await handler(req, res);
      res.end(JSON.stringify(result));
    } catch (error) {
      if (!(error instanceof HttpError)) console.error('Store API request failed', error instanceof Error ? error.name : 'UnknownError');
      res.statusCode = error instanceof HttpError ? error.status : 500;
      res.end(JSON.stringify({ error: error instanceof HttpError ? error.message : 'The store service could not complete this request.' }));
    }
  };
}
