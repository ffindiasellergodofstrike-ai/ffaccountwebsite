import type { ShopItem } from '../types';
import imported from './idsell.json';
import inventory from './accountInventory.json';
import { ACCOUNT_PHOTO_FILES } from './accountPhotos';

const statLabels = {
  likes: 'Likes', primePoints: 'Prime points', diamonds: 'Diamonds',
  tops: 'Tops / T-shirts', pants: 'Pants', bundles: 'Bundles', emotes: 'Emotes',
  weaponSkins: 'Weapon skins', artifacts: 'Artifacts', evoBundles: 'Evo bundles', maxEvo: 'Max Evo guns',
};
type Stats = Partial<Record<keyof typeof statLabels, number | string>>;
type Listing = {
  id: string; code: string | null; level: number | null; priceInr: number;
  tier: string; stats?: Stats; highlights: string[]; images?: string[];
  videoUrl?: string | null; description?: string; rank?: string;
};
export type Account = ShopItem & {
  code: string | null; level: number | null; imageGallery: string[]; videoUrl?: string;
  reference: string; stats: Stats; inventory: ShopItem['specs'];
};

function account(entry: Listing): Account {
  const files = entry.images ?? ACCOUNT_PHOTO_FILES[entry.id] ?? [];
  const version = entry.images ? '' : '?v=2';
  const photos = files.map(file => `/assets/store/accounts/${entry.id}/${file}${version}`);
  const label = entry.code || entry.id.toUpperCase();
  const stats = entry.stats ?? {};
  const metrics = (Object.keys(statLabels) as (keyof Stats)[]).flatMap(key => {
    const value = stats[key];
    if (value === undefined) return [];
    return [{ label: statLabels[key], value: typeof value === 'number' ? value.toLocaleString('en-IN') : value }];
  });
  const subtitle = entry.level ? `Level ${entry.level} · ${entry.tier} · India` : 'Multiple profiles · India';
  return {
    id: 'free-fire-' + entry.id,
    reference: entry.id,
    categoryId: 'rare-accounts',
    code: entry.code,
    level: entry.level,
    name: entry.level ? 'Free Fire Account ' + label : 'Free Fire Account Stock Lot',
    subtitle,
    priceInr: entry.priceInr,
    thumbnailUrl: photos.length ? `/assets/store/account-covers/${entry.id}.webp${version}` : undefined,
    imageUrl: photos[0],
    imageGallery: photos,
    videoUrl: entry.videoUrl || undefined,
    rarityLabel: entry.tier,
    region: 'India Server',
    deliveryType: 'Seller account handover',
    requiresUid: false,
    description: entry.description || (entry.level ? entry.highlights.join(' · ') : 'These photos show different accounts. Confirm the specific UID and price with the seller before paying.'),
    highlights: entry.highlights,
    stats,
    inventory: metrics,
    specs: [
      { label: entry.code ? 'UID' : 'Listing reference', value: label },
      { label: 'Server', value: 'India' },
      ...(entry.rank ? [{ label: 'Rank', value: entry.rank }] : []),
      ...(!entry.images ? [{ label: 'Login method', value: 'Facebook' }, { label: 'Email binding', value: 'No email bound' }] : []),
    ],
  };
}
export const ACCOUNT_ITEMS = [...imported, ...inventory].map(account);
