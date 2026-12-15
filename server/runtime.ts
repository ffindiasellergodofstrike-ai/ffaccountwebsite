import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import checkoutHandler from '../api/checkout.ts';
import playerHandler from '../api/player.ts';
import playerImageHandler from '../api/player-image.ts';

const port = Number(process.env.PORT ?? 8080);
const host = '0.0.0.0';
const distDirectory = resolve(process.cwd(), 'dist');
const contentTypes: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mp4': 'video/mp4',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function headers(res: ServerResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "img-src 'self' data:");
}

function sendNotFound(res: ServerResponse) {
  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: 'Not found.' }));
}

async function serveFile(pathname: string, req: IncomingMessage, res: ServerResponse) {
  const file = resolve(distDirectory, '.' + pathname);
  if (!file.startsWith(distDirectory + sep)) {
    sendNotFound(res);
    return;
  }

  let info;
  try {
    info = await stat(file);
  } catch {
    sendNotFound(res);
    return;
  }
  if (!info.isFile()) {
    sendNotFound(res);
    return;
  }

  const type = contentTypes[extname(file).toLowerCase()];
  if (type) res.setHeader('Content-Type', type);
  let segment: { start: number; end: number } | undefined;
  if (type === 'video/mp4') {
    res.setHeader('Accept-Ranges', 'bytes');
    const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? '');
    if (req.method === 'GET' && match && (match[1] || match[2])) {
      const size = info.size;
      const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
      const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
      if (start > end || start >= size || !Number.isSafeInteger(start)) {
        res.writeHead(416, { 'Content-Range': 'bytes */' + size });
        res.end();
        return;
      }
      segment = { start, end };
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
    }
  }
  res.setHeader('Content-Length', segment ? segment.end - segment.start + 1 : info.size);
  res.setHeader(
    'Cache-Control',
    pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  );
  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  createReadStream(file, segment).on('error', () => {
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  }).pipe(res);
}

const server = createServer(async (req, res) => {
  headers(res);
  const method = req.method ?? 'GET';
  if (method !== 'GET' && method !== 'HEAD' && !(req.url ?? '').startsWith('/api/')) {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.end();
    return;
  }

  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    sendNotFound(res);
    return;
  }

  if (pathname === '/api/checkout') {
    await checkoutHandler(req, res);
    return;
  }
  if (pathname === '/api/player') {
    await playerHandler(req, res);
    return;
  }
  if (pathname === '/api/player-image') {
    await playerImageHandler(req, res);
    return;
  }
  if (pathname.startsWith('/api/')) {
    sendNotFound(res);
    return;
  }

  if (pathname.replace(/\/+$/, '') === '/shop/rare-accounts') {
    res.writeHead(308, { Location: '/' });
    res.end();
    return;
  }
  const requestedFile = resolve(distDirectory, '.' + pathname);
  try {
    const info = await stat(requestedFile);
    if (info.isFile() && requestedFile.startsWith(distDirectory + sep)) {
      await serveFile(pathname, req, res);
      return;
    }
    if (info.isDirectory() && (requestedFile === distDirectory || requestedFile.startsWith(distDirectory + sep))) {
      await serveFile(pathname.replace(/\/+$/, '') + '/index.html', req, res);
      return;
    }
  } catch {
    // The requested page was not generated.
  }
  sendNotFound(res);
});

server.listen(port, host, () => {
  console.log(`Free Fire Account Market listening on ${host}:${port}`);
});
