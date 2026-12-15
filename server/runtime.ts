import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import checkoutHandler from '../api/checkout.ts';
import playerHandler from '../api/player.ts';
import playerImageHandler from '../api/player-image.ts';

const DIST_DIR = resolve(process.cwd(), 'dist');
const PORT = Number(process.env.PORT || 8080);

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

function serveFile(res: ServerResponse, filePath: string, reqMethod = 'GET') {
  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const stat = statSync(filePath);
  res.statusCode = 200;
  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Length', String(stat.size));
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (filePath.includes('/assets/')) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=300');
  }
  if (reqMethod === 'HEAD') {
    res.end();
    return;
  }
  res.end(readFileSync(filePath));
}

async function handleRequest(req: IncomingMessage, res: ServerResponse) {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/player') {
    await playerHandler(req, res);
    return;
  }
  if (urlPath === '/api/player-image') {
    await playerImageHandler(req, res);
    return;
  }
  if (urlPath === '/api/checkout') {
    await checkoutHandler(req, res);
    return;
  }

  const safeRelative = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.(\/|\\|$))+/, '');
  const candidate = join(DIST_DIR, safeRelative === '/' ? 'index.html' : safeRelative);

  if (candidate.startsWith(DIST_DIR) && existsSync(candidate) && statSync(candidate).isFile()) {
    serveFile(res, candidate, req.method);
    return;
  }

  const indexCandidate = join(candidate, 'index.html');
  if (candidate.startsWith(DIST_DIR) && existsSync(indexCandidate) && statSync(indexCandidate).isFile()) {
    serveFile(res, indexCandidate, req.method);
    return;
  }

  const fallback = join(DIST_DIR, 'index.html');
  if (existsSync(fallback)) {
    serveFile(res, fallback, req.method);
    return;
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('Not found. Run npm run build first.');
}

const server = createServer((req, res) => {
  void handleRequest(req, res).catch(err => {
    console.error('Unhandled request error:', err);
    if (!res.writableEnded) {
      res.statusCode = 500;
      res.end('Internal server error.');
    }
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Free Fire Account Market listening on http://0.0.0.0:${PORT}`);
});
