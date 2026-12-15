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
    if (item.images?.length === 0) {
      assert.ok(item.videoFile && item.videoUrl, 'Missing media for ' + item.id);
      continue;
    }
    const coverPath = resolve(root, 'public/assets/store/account-covers', item.id + '.webp');
    assert.ok(existsSync(coverPath), 'Missing cover image for ' + item.id);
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

test('dist/accounts.json exists after Vite build and omits private contact data', {skip: !existsSync('dist/index.html')}, () => {
  const feedPath = resolve(root, 'dist/accounts.json');
  assert.equal(existsSync(feedPath), true, 'dist/accounts.json must exist');
  const feed = JSON.parse(readFileSync(feedPath, 'utf8'));
  assert.ok(Array.isArray(feed));
  assert.equal(feed.length, inventory.length + idsell.length);
  for (const entry of feed) {
    assert.equal('loginType' in entry, false);
    assert.equal('email' in entry, false);
    assert.equal('password' in entry, false);
  }
});

test('the video-only listing keeps its own clip and remains purchasable', () => {
  const item = idsell.find(entry => entry.id === 'rclucz');
  assert.ok(item);
  assert.deepEqual(item.images, []);
  assert.equal(item.videoFile, '20 - 1000.mp4');
  assert.equal(item.videoUrl, '/assets/store/account-videos/rclucz.mp4');
  if (existsSync('dist/index.html')) {
    const page = readFileSync('dist/product/free-fire-rclucz/index.html', 'utf8');
    assert.ok(page.includes('href="/buy/free-fire-rclucz"'));
    assert.ok(page.includes('href="/watch.html?id=rclucz"'));
  }
});
