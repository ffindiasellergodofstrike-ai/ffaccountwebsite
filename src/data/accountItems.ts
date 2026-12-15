import type { ShopItem } from '../types';
import imported from './idsell.json';
import inventory from './accountInventory.json';
import { ACCOUNT_PHOTO_FILES } from './accountPhotos';

const statLabels = {
  bundles: 'Bundles', tops: 'Tops / T-shirts', pants: 'Pants',
  emotes: 'Emotes', primePoints: 'Prime points', diamonds: 'Diamonds', likes: 'Likes',
  weaponSkins: 'Weapon skins', artifacts: 'Artifacts', evoBundles: 'Evo bundles', maxEvo: 'Max Evo guns',
};
type Stats = Partial<Record<keyof typeof statLabels, number | string>>;
type StockProfile = { code: string | null; level: number; likes: number | string };
type PhotoSources = { profilePhoto?: string; wardrobePhoto?: string; profileNote?: string };
type Listing = PhotoSources & {
  profiles?: StockProfile[];
  id: string; code: string | null; level: number | null; priceInr: number;
  tier: string; stats?: Stats; highlights: string[]; images?: string[];
  videoUrl?: string | null; description?: string; rank?: string;
};
export type Account = ShopItem & PhotoSources & {
  code: string | null; level: number | null; imageGallery: string[]; videoUrl?: string;
  profiles?: StockProfile[];
  reference: string; stats: Stats; inventory: ShopItem['specs'];
};

function account(entry: Listing): Account {
  const files = entry.images ?? ACCOUNT_PHOTO_FILES[entry.id] ?? [];
  const version = entry.images ? '' : '?v=2';
  const photoUrl = (file: string) => `/assets/store/accounts/${entry.id}/${file}${version}`;
  const photos = files.map(photoUrl);
  const label = entry.code || entry.id.toUpperCase();
  const stats = entry.stats ?? {};
  const metrics = (Object.keys(statLabels) as (keyof Stats)[]).flatMap(key => {
    if (key === 'likes') return [];
    const value = stats[key];
    if (value === undefined) return [];
    return [{ label: statLabels[key], value: typeof value === 'number' ? value.toLocaleString('en-IN') : value }];
  });
  const subtitle = entry.level ? `Level ${entry.level} · ${entry.tier} · India` : 'Multiple profiles · India';
  return {
    id: 'free-fire-' + entry.id,
    reference: entry.id,
    profiles: entry.profiles,
    profilePhoto: entry.profilePhoto && photoUrl(entry.profilePhoto),
    wardrobePhoto: entry.wardrobePhoto && photoUrl(entry.wardrobePhoto),
    profileNote: entry.profileNote,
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
    description: entry.description || (entry.level ? entry.highlights.join(' · ') || subtitle : 'These photos show different accounts. Confirm the specific UID and price with the seller before paying.'),
    highlights: entry.highlights,
    stats,
    inventory: metrics,
    specs: [
      ...(entry.level ? [
        { label: 'UID', value: entry.code ?? 'Not shown' },
        { label: 'Likes', value: stats.likes?.toLocaleString('en-IN') ?? 'Not shown' },
      ] : []),
      ...(!entry.code ? [{ label: 'Listing reference', value: label }] : []),
      { label: 'Server', value: 'India' },
      ...(entry.rank ? [{ label: 'Rank', value: entry.rank }] : []),
    ],
  };
}
export const ACCOUNT_ITEMS = [...imported, ...inventory].map(account);
