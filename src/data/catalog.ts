import inventoryRaw from './accountInventory.json';
import idsellRaw from './idsell.json';
import { accountPhotos } from './accountPhotos.ts';
import type { AccountListing, IdsellEntry } from '../types.ts';

interface RawInventoryItem {
  id: string;
  uid?: string;
  reference?: string;
  title?: string;
  level?: number;
  primeLevel?: number;
  priceInr: number;
  bundles?: number;
  tops?: number;
  maxEvo?: number;
  evoGuns?: number;
  emotes?: number;
  likes?: number;
  featured?: boolean;
  inStock: boolean;
  server?: string;
  loginType?: string;
  cover: string;
  highlights?: string[];
  tags?: string[];
  description?: string;
}

function normalizeListing(
  raw: RawInventoryItem | IdsellEntry,
  source: 'inventory' | 'idsell',
): AccountListing {
  const photos = accountPhotos[raw.id] ?? (raw.cover ? [raw.cover] : []);
  const cover = raw.cover || photos[0] || `/assets/store/account-covers/${raw.id}.webp`;
  const highlights = raw.highlights?.length
    ? raw.highlights
    : [
        ...(raw.maxEvo ? [`${raw.maxEvo} max Evo`] : raw.bundles ? [`${raw.bundles} bundles`] : []),
        ...(raw.tops ? [`${raw.tops} tops`] : []),
      ];

  return {
    id: raw.id,
    ...(raw.uid ? { uid: raw.uid } : {}),
    ...(raw.reference ? { reference: raw.reference } : {}),
    ...('title' in raw && raw.title ? { title: raw.title } : {}),
    ...(raw.level !== undefined ? { level: raw.level } : {}),
    ...(raw.primeLevel !== undefined ? { primeLevel: raw.primeLevel } : {}),
    priceInr: raw.priceInr,
    ...(raw.bundles !== undefined ? { bundles: raw.bundles } : {}),
    ...(raw.tops !== undefined ? { tops: raw.tops } : {}),
    ...(raw.maxEvo !== undefined ? { maxEvo: raw.maxEvo } : {}),
    ...('evoGuns' in raw && raw.evoGuns !== undefined ? { evoGuns: raw.evoGuns } : {}),
    ...('emotes' in raw && raw.emotes !== undefined ? { emotes: raw.emotes } : {}),
    ...(raw.likes !== undefined ? { likes: raw.likes } : {}),
    featured: 'featured' in raw ? Boolean(raw.featured) : false,
    inStock: Boolean(raw.inStock),
    server: 'server' in raw && raw.server ? raw.server : 'India',
    ...('loginType' in raw && raw.loginType ? { loginType: raw.loginType } : {}),
    cover,
    photos: photos.length > 0 ? photos : [cover],
    ...('videoFile' in raw && raw.videoFile ? { videoFile: raw.videoFile } : {}),
    ...('videoUrl' in raw && raw.videoUrl ? { videoUrl: raw.videoUrl } : {}),
    highlights,
    tags: raw.tags ?? ['India Server'],
    ...(raw.description ? { description: raw.description } : {}),
    source,
  };
}

const inventoryItems = (inventoryRaw as RawInventoryItem[]).map(item =>
  normalizeListing(item, 'inventory'),
);
const idsellItems = (idsellRaw as IdsellEntry[]).map(item =>
  normalizeListing(item, 'idsell'),
);

export const allAccounts: AccountListing[] = [...inventoryItems, ...idsellItems].filter(
  item => item.inStock,
);

export function getListingById(id: string): AccountListing | undefined {
  return allAccounts.find(item => item.id === id);
}

export function formatInr(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

export function listingIdentifier(item: AccountListing): string {
  if (item.uid) return `UID ${item.uid}`;
  if (item.reference) return `Ref ${item.reference}`;
  return `ID ${item.id.toUpperCase()}`;
}
