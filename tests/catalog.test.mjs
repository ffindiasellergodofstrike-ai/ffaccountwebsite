import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import inventory from '../src/data/accountInventory.json' with { type: 'json' };
import { ACCOUNT_PHOTO_FILES } from '../src/data/accountPhotos.ts';

test('all listing IDs have covers and complete galleries', () => {
  const ids = inventory.map(i => i.id);
  assert.equal(new Set(ids).size, inventory.length);
  assert.deepEqual(Object.keys(ACCOUNT_PHOTO_FILES).sort(), ids.sort());
  for (const id of ids) {
    assert.ok(existsSync('public/assets/store/account-covers/'+id+'.webp'), id);
    const files = ACCOUNT_PHOTO_FILES[id];
    assert.ok(files.length, id);
    assert.deepEqual([...files].sort(), readdirSync('public/assets/store/accounts/'+id).sort(), id);
  }
});

test('the built homepage, product pages and feed contain only account listings', {skip: !existsSync('dist/index.html')}, () => {
  const ids = inventory.map(i => 'free-fire-'+i.id);
  const html = readFileSync('dist/index.html','utf8');
  const links = [...html.matchAll(/href="\/product\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(links, ids);
  assert.doesNotMatch(html, /href="\/(shop|checkout|profile|verify-uid)/);
  const feed = JSON.parse(readFileSync('dist/accounts.json','utf8'));
  assert.deepEqual(feed.map(i => i.id), ids);
  assert.deepEqual(readdirSync('dist/product').sort(), [...ids].sort());
  assert.equal(existsSync('dist/shop'), false);
});
