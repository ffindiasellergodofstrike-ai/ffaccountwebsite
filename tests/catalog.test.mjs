import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import additions from '../src/data/idsell.json' with { type: 'json' };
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
  const ids = [...additions, ...inventory].map(i => 'free-fire-'+i.id);
  const html = readFileSync('dist/index.html','utf8');
  const links = [...html.matchAll(/href="\/product\/([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(links, ids);
  assert.doesNotMatch(html, /href="\/(shop|checkout|profile|verify-uid)/);
  const feed = JSON.parse(readFileSync('dist/accounts.json','utf8'));
  assert.deepEqual(feed.map(i => i.id), ids);
  assert.deepEqual(feed.map(i => i.priceInr), [...additions, ...inventory].map(i => i.priceInr));
  assert.deepEqual(readdirSync('dist/product').sort(), [...ids].sort());
  assert.equal(existsSync('dist/shop'), false);
});

test('additional listings have unique IDs, valid media and no duplicate UIDs', () => {
  const all = [...additions, ...inventory];
  assert.equal(new Set(all.map(i=>i.id)).size, all.length);
  const known = all.map(i=>i.code).filter(Boolean);
  assert.equal(new Set(known).size, known.length);
  for (const entry of additions) {
    assert.match(entry.id, /^[a-z0-9]{6}$/);
    assert.ok(!entry.code || /^\d{6,14}$/.test(entry.code));
    assert.ok(entry.priceInr > 0 && entry.level > 0);
    assert.ok(entry.images.length || entry.videoUrl);
    if (entry.videoUrl) {
      assert.equal(entry.videoUrl, '/assets/store/account-videos/' + entry.id + '.mp4');
      assert.ok(entry.videoFile && !/[\\/]/.test(entry.videoFile));
      assert.ok(existsSync('Data/Video/' + entry.videoFile));
    }
    for (const file of entry.images) assert.match(file, /^\d+\.(?:jpg|png)$/);
  }
});

test('all imported photos are present in the repository', () => {
  for (const entry of additions) {
    if (!entry.images.length) continue;
    assert.ok(existsSync('public/assets/store/account-covers/'+entry.id+'.webp'));
    const folder = 'public/assets/store/accounts/'+entry.id;
    assert.deepEqual(readdirSync(folder).sort(), [...entry.images].sort(), entry.id);
  }
});

test('uploaded clips have unique sources and survive the build byte for byte', {skip: !existsSync('dist/index.html')}, () => {
  const videos = additions.filter(item => item.videoFile);
  assert.equal(new Set(videos.map(item => item.videoFile)).size, videos.length);
  const hash = path => createHash('sha256').update(readFileSync(path)).digest('hex');
  for (const entry of videos) {
    assert.equal(hash('Data/Video/' + entry.videoFile), hash('dist' + entry.videoUrl));
    const html = readFileSync('dist/product/free-fire-' + entry.id + '/index.html', 'utf8');
    assert.ok(html.includes('href="/watch.html?id=' + entry.id + '" target="_blank"'));
    assert.ok(!html.includes('youtu.be/'));
  }
});

test('individual listings show inventory and use Prime-based prices', () => {
  const listings = [...inventory, ...additions];
  const prices = listings.map(item => item.priceInr);
  assert.equal(Math.min(...prices), 2100);
  assert.equal(Math.max(...prices), 12000);
  for (const item of listings) {
    const files = item.images ?? ACCOUNT_PHOTO_FILES[item.id];
    for (const source of [item.profilePhoto, item.wardrobePhoto]) {
      if (source) assert.ok(files.includes(source), item.id + ' ' + source);
    }
    if (item.level) {
      assert.ok(item.profilePhoto || item.videoUrl || item.profileNote, item.id);
      assert.ok(item.wardrobePhoto || item.videoUrl, item.id);
    }
    assert.ok(Number.isInteger(item.priceInr), item.id);
    if (!item.level) {
      assert.equal(item.tier, 'Multiple profiles');
      continue;
    }
    assert.match(item.tier, /^Prime [1-8]$/);
    if (item.tier === 'Prime 8') assert.ok(item.priceInr >= 10000);
    else assert.ok(item.priceInr < 10000);
    for (const key of ['tops', 'pants', 'bundles']) assert.ok(Number.isInteger(item.stats[key]), item.id + ' ' + key);
  }
});

test('stock profiles match their gallery and known transcription errors stay fixed', () => {
  const stock = inventory.find(i => i.profiles);
  assert.equal(stock.profiles.length, ACCOUNT_PHOTO_FILES[stock.id].length);
  for (const {code, level, likes} of stock.profiles) {
    if (code !== null) assert.match(code, /^\d+$/);
    assert.ok(Number.isInteger(level) && level > 0);
    assert.match(String(likes), /^\d+k?$/);
  }
  assert.equal(inventory.find(i => i.id === '7df9bb').code, '1108599158');
  assert.equal(inventory.find(i => i.id === '3b4ea8').stats.tops, 807);
  assert.equal(additions.find(i => i.id === 'x6fpvx').stats.likes, 34234);
});

test('every listing has a dedicated purchase page and a separate video player', {skip: !existsSync('dist/index.html')}, () => {
  assert.doesNotMatch(readFileSync('dist/sitemap.xml', 'utf8'), /\/buy\//);
  const player = readFileSync('dist/watch.html', 'utf8');
  assert.match(player, /<video controls autoplay muted playsinline/);
  for (const item of [...inventory, ...additions]) {
    const html = readFileSync('dist/product/free-fire-' + item.id + '/index.html','utf8');
    assert.doesNotMatch(html, /<video|\.mp4|Check availability/i);
    assert.equal(html.includes('Watch Video'), !!item.videoUrl);
    if (item.profiles) {
      assert.match(html, /Profiles in this lot/);
      assert.equal(html.match(/<tr>/g).length, item.profiles.length + 1);
    } else {
      assert.match(html, /Inventory Highlights/);
      for (const [key, label] of [['tops','Tops / T-shirts'], ['pants','Pants'], ['bundles','Bundles'], ['likes','Likes']]) {
        const value = item.stats[key]?.toLocaleString('en-IN') ?? 'Not shown';
        assert.ok(html.includes('<dt>' + label + '</dt><dd>' + value + '</dd>'), item.id + ' ' + key);
      }
    }
    const id = 'free-fire-' + item.id;
    const buy = readFileSync('dist/buy/' + id + '/index.html', 'utf8');
    assert.ok(html.includes('href="/buy/' + id + '"'));
    assert.doesNotMatch(html, /<dialog|<form|Garena prohibits account trading/);
    assert.doesNotMatch(buy, /<dialog|security deposit|escrow|payment gateway|24-hour refund/i);
    assert.match(buy, /noindex, nofollow/);
    assert.match(buy, /Continue to WhatsApp/);
    assert.match(buy, /Separate refundable deposit.*Facebook ₹5,000 · Google ₹8,000/);
    assert.ok(buy.includes('href="/faq#risk"'));
    assert.ok(buy.includes('href="/policy/refund-policy"'));
    assert.match(buy, /after 7 days once the recovery change is complete/);
    assert.ok(buy.includes('href="/product/' + id + '"'));
    assert.equal(buy.match(/<input /g).length, 6);
    assert.match(html, /Buy Now/);
    assert.doesNotMatch(html, /security deposit|escrow|payment gateway|24-hour refund/i);
    assert.ok(html.includes('<b>₹' + item.priceInr.toLocaleString('en-IN') + '</b>'), item.id);
    for (const field of ['name','email','mobile','address','city','pin']) assert.ok(buy.includes('name="' + field + '"'));
  }
});

test('the four store policies are reachable and listed in the sitemap', {skip: !existsSync('dist/index.html')}, () => {
  const ids = ['delivery-policy', 'privacy-policy', 'refund-policy', 'terms-conditions'];
  assert.deepEqual(readdirSync('dist/policy').sort(), ids);
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  const home = readFileSync('dist/index.html', 'utf8');
  for (const id of ids) {
    const route = '/policy/' + id;
    const html = readFileSync('dist' + route + '/index.html', 'utf8');
    assert.ok(home.includes('href="' + route + '"'));
    assert.ok(sitemap.includes('<loc>https://www.freefirestores.shop' + route + '</loc>'));
    assert.ok(html.includes('href="https://wa.me/919793970031"'));
    assert.ok(html.includes('mailto:support@freefirestores.shop'));
    assert.ok(html.includes('mailto:grievance@freefirestores.shop'));
    assert.doesNotMatch(html, /\[Insert|automatically sent|Garena Official|liveness video/i);
    if (id !== 'privacy-policy') {
      assert.match(html, /Facebook ₹5,000 · Google ₹8,000/);
      assert.match(html, /we will refund the account price/);
    }
    if (id !== 'refund-policy') assert.match(html, /only when you tap Send/);
  }
});

test('direct support, buyer disclosures and complaint contacts remain available', {skip: !existsSync('dist/index.html')}, () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /Nirmal Chhetri/);
  assert.ok(html.includes('href="https://wa.me/919793970031"'));
  assert.ok(html.includes('href="mailto:support@freefirestores.shop"'));
  assert.ok(html.includes('href="mailto:grievance@freefirestores.shop?subject=Grievance"'));
  assert.doesNotMatch(html, /kpindiashop|ffaccountwebsite\.vercel\.app/i);
  const faq = readFileSync('dist/faq/index.html', 'utf8');
  assert.ok(faq.includes('id="risk"'));
  assert.match(faq, /Garena does not allow account transfers/);
  assert.match(faq, /Facebook ₹5,000 · Google ₹8,000/);
  assert.match(faq, /we refund the account price/);
  assert.match(faq, /Sharing, reselling/);
});
