import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const root = process.cwd();
const inventory = JSON.parse(readFileSync(resolve(root, 'src/data/accountInventory.json'), 'utf8'));
const idsell = JSON.parse(readFileSync(resolve(root, 'src/data/idsell.json'), 'utf8'));
const videoFiles = new Set(
  readdirSync(resolve(root, 'Data/Video')).map(name => name.normalize('NFC')),
);

test('all storefront listings have unique 6-char IDs and existing cover files', () => {
  const seen = new Set();
  for (const item of [...inventory, ...idsell]) {
    assert.match(item.id, /^[a-z0-9]{6}$/);
    assert.equal(seen.has(item.id), false, `Duplicate ID: ${item.id}`);
    seen.add(item.id);
    assert.equal(typeof item.priceInr, 'number');
    assert.ok(item.priceInr > 0);
    const coverPath = resolve(root, 'public', item.cover.replace(/^\//, ''));
    assert.equal(existsSync(coverPath), true, `Missing cover image for ${item.id}: ${item.cover}`);
  }
});

test('all mapped account videos exist in Data/Video and match expected URL pattern', () => {
  for (const item of idsell) {
    if (!item.videoFile) continue;
    assert.equal(
      videoFiles.has(item.videoFile.normalize('NFC')),
      true,
      `Missing videoFile ${item.videoFile}`,
    );
    assert.equal(item.videoUrl, `/assets/store/account-videos/${item.id}.mp4`);
  }
});

test('dist/accounts.json exists after Vite build and omits private contact data', () => {
  const feedPath = resolve(root, 'dist/accounts.json');
  assert.equal(existsSync(feedPath), true, 'dist/accounts.json must exist');
  const feed = JSON.parse(readFileSync(feedPath, 'utf8'));
  assert.ok(Array.isArray(feed.accounts) && feed.accounts.length > 0);
  for (const entry of feed.accounts) {
    assert.equal('loginType' in entry, false);
    assert.equal('email' in entry, false);
    assert.equal('password' in entry, false);
  }
});
