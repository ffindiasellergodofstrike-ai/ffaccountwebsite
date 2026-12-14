import type { ShopItem } from '../types';
import imported from './idsell.json';
import inventory from './accountInventory.json';
import { ACCOUNT_PHOTO_FILES } from './accountPhotos';

// The production server caches static images as immutable for one year.
const photoVersion = '?v=2';

export type Account = ShopItem & { code: string | null; level: number | null; imageGallery: string[]; videoUrl?: string };

const original: Account[] = inventory.map((entry) => {
  const files = ACCOUNT_PHOTO_FILES[entry.id] ?? [];
  const photos = files.map((file) => `/assets/store/accounts/${entry.id}/${file}${photoVersion}`);
  const photoCount = photos.length;
  const name = entry.code ? `Free Fire Account ${entry.code}` : 'Free Fire Account Stock Lot';
  const description = entry.level
    ? photoCount > 0
      ? `Level ${entry.level} Free Fire account for the India server. Review all ${photoCount} listing photos for the account and inventory.`
      : `Level ${entry.level} Free Fire account for the India server. Contact the store to verify live inventory screenshots before ordering.`
    : photoCount > 0
      ? `Free Fire account stock lot for the India server. Review all ${photoCount} listing photos and confirm the included accounts with the store.`
      : 'Free Fire account stock lot for the India server. Contact the store to confirm the included accounts before ordering.';

  return {
    id: `free-fire-${entry.id}`,
    code: entry.code,
    level: entry.level,
    categoryId: 'rare-accounts',
    name,
    subtitle: entry.level ? `Level ${entry.level} · Facebook login · No email bound` : 'Facebook login · No email bound',
    priceInr: entry.priceInr,
    thumbnailUrl: photos.length ? `/assets/store/account-covers/${entry.id}.webp${photoVersion}` : undefined,
    imageUrl: photos[0],
    imageGallery: photos,
    deliveryType: 'Seller account handover',
    rarityLabel: entry.tier,
    region: 'India Server',
    requiresUid: false,
    description,
    highlights: entry.highlights,
    specs: [
      ...(entry.code ? [{ label: 'Account ID', value: entry.code }] : []),
      ...(entry.level ? [{ label: 'Account level', value: String(entry.level) }] : []),
      { label: 'Server', value: 'India' },
      { label: 'Login method', value: 'Facebook' },
      { label: 'Email binding', value: 'No email bound' },
    ],
  };
});

// Source profiles don't advertise login or binding details. Keep those fields
// out of the imported listings.
const additions: Account[] = imported.map(entry => {
  const photos = entry.images.map(file => `/assets/store/accounts/${entry.id}/${file}`);
  const label = entry.code || entry.id.toUpperCase();
  return {
    id: 'free-fire-' + entry.id,
    categoryId: 'rare-accounts',
    code: entry.code,
    level: entry.level,
    name: 'Free Fire Account ' + label,
    subtitle: `Level ${entry.level} · ${entry.tier} · ${entry.rank}`,
    priceInr: entry.priceInr,
    thumbnailUrl: photos.length ? `/assets/store/account-covers/${entry.id}.webp` : undefined,
    imageUrl: photos[0],
    imageGallery: photos,
    videoUrl: entry.videoUrl || undefined,
    rarityLabel: entry.tier,
    region: 'India Server',
    requiresUid: false,
    description: entry.description,
    highlights: entry.highlights,
    specs: [
      { label: entry.code ? 'Account ID' : 'Listing reference', value: label },
      { label: 'Account level', value: String(entry.level) },
      { label: 'Prime', value: entry.tier.slice(6) },
      { label: 'Rank', value: entry.rank },
      { label: 'Server', value: 'India' },
    ],
  };
});

export const ACCOUNT_ITEMS = [...additions, ...original];
