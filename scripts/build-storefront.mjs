import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const inventoryPath = resolve(root, 'src/data/accountInventory.json');
const idsellPath = resolve(root, 'src/data/idsell.json');

const inventory = JSON.parse(readFileSync(inventoryPath, 'utf8'));
const idsell = JSON.parse(readFileSync(idsellPath, 'utf8'));

// Build the read-only public feed at /accounts.json (credentials & contact info omitted).
const publicFeed = [...inventory, ...idsell]
  .filter(item => item && item.inStock !== false)
  .map(item => ({
    id: item.id,
    ...(item.uid ? { uid: item.uid } : {}),
    ...(item.reference ? { reference: item.reference } : {}),
    ...(item.level !== undefined ? { level: item.level } : {}),
    ...(item.primeLevel !== undefined ? { primeLevel: item.primeLevel } : {}),
    priceInr: item.priceInr,
    server: item.server ?? 'India',
    cover: item.cover,
    ...(item.videoUrl ? { videoUrl: item.videoUrl } : {}),
    highlights: item.highlights ?? [],
  }));

if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true });
}

writeFileSync(join(distDir, 'accounts.json'), JSON.stringify({ count: publicFeed.length, accounts: publicFeed }, null, 2) + '\n');

const urls = [
  'https://ffaccountwebsite.vercel.app/',
  'https://ffaccountwebsite.vercel.app/how-to-buy',
  'https://ffaccountwebsite.vercel.app/policies',
  ...publicFeed.map(item => `https://ffaccountwebsite.vercel.app/buy/${item.id}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map(url => `  <url><loc>${url}</loc></url>`)
  .join('\n')}\n</urlset>\n`;

writeFileSync(join(distDir, 'sitemap.xml'), sitemap);

console.log(`Built storefront artifacts: ${publicFeed.length} public accounts in dist/accounts.json`);
