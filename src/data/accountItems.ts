import type { ShopItem } from '../types';
import inventory from './accountInventory.json';
import { ACCOUNT_PHOTO_FILES } from './accountPhotos';

const mappedAccounts: ShopItem[] = inventory.map((entry) => {
  const files = ACCOUNT_PHOTO_FILES[entry.id] ?? [];
  const photos = files.map((file) => `/assets/store/accounts/${entry.id}/${file}`);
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
    categoryId: 'rare-accounts',
    name,
    subtitle: entry.level ? `Level ${entry.level} · Facebook login · No email bound` : 'Facebook login · No email bound',
    priceInr: entry.priceInr,
    thumbnailUrl: photos.length ? `/assets/store/account-covers/${entry.id}.webp` : undefined,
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

// Prioritize accounts with verified on-disk screenshot galleries first
export const ACCOUNT_ITEMS: ShopItem[] = [
  ...mappedAccounts.filter((item) => (item.imageGallery?.length ?? 0) > 0),
  ...mappedAccounts.filter((item) => (item.imageGallery?.length ?? 0) === 0),
];
