import type { CategoryId, CategoryMeta, ShopItem } from '../types';
import { ACCOUNT_ITEMS } from './accountItems';
import { UID_ITEMS } from './uidItems';

const UID_CATEGORY_IDS = new Set<CategoryId>(['diamonds', 'passes', 'rare-bundles', 'emotes']);

export function isUidCategory(category: CategoryId) {
  return UID_CATEGORY_IDS.has(category);
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'diamonds',
    index: '01',
    name: 'Diamonds',
    shortLabel: 'Diamonds',
    tagline: '2× Diamonds on your first eligible top-up',
    description:
      'Get a first-time bonus equal to the base Diamonds on an eligible India server top-up. Choose a pack and confirm eligibility with the seller before payment.',
    deliverySummary: 'Instant UID Top-Up',
    imageUrl: '/assets/store/diamond-category.webp',
    imageAlt: 'Free Fire Diamond Top-Up banner',
    visualType: 'image',
  },
  {
    id: 'passes',
    index: '02',
    name: 'Passes',
    shortLabel: 'Passes',
    tagline: 'Weekly, Monthly, Yearly & Level Up',
    description:
      'Memberships and Level Up rewards for the Free Fire India server.',
    deliverySummary: '1–5 Min Activation',
    imageUrl: '/assets/store/passes/monthly.webp',
    imageAlt: 'Gold membership pass with a chest of blue Diamonds',
    visualType: 'image',
  },
  {
    id: 'rare-bundles',
    index: '03',
    name: 'Rare Bundles',
    shortLabel: 'Rare Bundles',
    tagline: 'Classic Outfits & Evo Cosmetics',
    description:
      'Browse Top Criminal variants, original Elite Pass outfits, crossover costumes, and Evo skins.',
    imageUrl: '/assets/store/rare-bundles.webp',
    imageAlt: 'Free Fire Rare Bundles collector character showcase',
    visualType: 'image',
  },
  {
    id: 'emotes',
    index: '04',
    name: 'Emotes',
    shortLabel: 'Emotes',
    tagline: 'Victory, lobby & collector animations',
    description:
      'Find Free Fire emotes by name and rarity, with original item artwork.',
    deliverySummary: 'Redeem Code / Gift Dispatch',
    imageUrl: '/assets/store/emotes.webp',
    imageAlt: 'Free Fire Rare Emotes silhouette card',
    visualType: 'image',
  },
  {
    id: 'rare-accounts',
    index: '05',
    name: 'Rare Free Fire Accounts',
    shortLabel: 'Rare Accounts',
    tagline: 'Rare accounts and collector inventories',
    description:
      'Browse Free Fire accounts for the India server. Each listing includes account photos, collection highlights, and handover details.',
    deliverySummary: 'Direct Seller Handover',
    imageUrl: '/assets/aistudio/account-sale_7c7e7f66.webp',
    imageAlt: 'Free Fire Account Sale poster with five gaming avatars',
    visualType: 'image',
  },
];

export const CATALOG_ITEMS: ShopItem[] = [...UID_ITEMS, ...ACCOUNT_ITEMS];
