import type { DiamondPack, ShopItem } from '../types.ts';
import { EMOTE_ITEMS } from './emoteItems.ts';
import { RARE_BUNDLE_ITEMS } from './rareBundleItems.ts';

const diamondPacks: (DiamondPack & {
  id: number;
  name: string;
  priceInr: number;
  tag: string;
})[] = [
  {
    id: 1,
    name: 'Starter Pack',
    baseDiamonds: 320,
    firstTimeBonus: 320,
    totalDiamonds: 640,
    priceInr: 180,
    tag: 'Best for Beginners',
    isPopular: false,
  },
  {
    id: 2,
    name: 'Basic Pack',
    baseDiamonds: 540,
    firstTimeBonus: 540,
    totalDiamonds: 1080,
    priceInr: 299,
    tag: 'Trending',
    isPopular: false,
  },
  {
    id: 3,
    name: 'Elite Pack',
    baseDiamonds: 920,
    firstTimeBonus: 920,
    totalDiamonds: 1840,
    priceInr: 499,
    tag: 'Booyah Pass Pack',
    isPopular: true,
  },
  {
    id: 4,
    name: 'Pro Pack',
    baseDiamonds: 1400,
    firstTimeBonus: 1400,
    totalDiamonds: 2800,
    priceInr: 749,
    tag: 'Popular',
    isPopular: false,
  },
  {
    id: 5,
    name: 'Super Value Pack',
    baseDiamonds: 1900,
    firstTimeBonus: 1900,
    totalDiamonds: 3800,
    priceInr: 999,
    tag: 'Most Bought',
    isPopular: true,
  },
  {
    id: 6,
    name: 'Master Pack',
    baseDiamonds: 2900,
    firstTimeBonus: 2900,
    totalDiamonds: 5800,
    priceInr: 1499,
    tag: 'Extra Value',
    isPopular: false,
  },
  {
    id: 7,
    name: 'Heroic Pack',
    baseDiamonds: 4000,
    firstTimeBonus: 4000,
    totalDiamonds: 8000,
    priceInr: 1999,
    tag: 'Best Seller',
    isPopular: true,
  },
];

const diamondItems = diamondPacks.map<ShopItem>(({ id, name, priceInr, tag, ...diamondPack }) => ({
  id: `dia-${id}`,
  categoryId: 'diamonds',
  name,
  subtitle: `${diamondPack.totalDiamonds.toLocaleString('en-IN')} Diamonds with first-time bonus`,
  priceInr,
  diamondPack,
  deliveryType: 'UID Top-Up',
  rarityLabel: tag,
  region: 'India Server',
  requiresUid: true,
  description: 'Free Fire Diamond top-up for India server players, delivered to your Player UID.',
  highlights: [
    'The bonus applies to an eligible first top-up.',
    'The seller can confirm your Player UID’s bonus eligibility before payment.',
  ],
  specs: [
    { label: 'Server Compatibility', value: 'India (IND)' },
    { label: 'Delivery Method', value: 'Player UID' },
  ],
}));

export const UID_ITEMS: ShopItem[] = [
  ...diamondItems,

  // 02. Passes
  {
    id: 'pass-weekly',
    categoryId: 'passes',
    imageUrl: '/assets/store/passes/weekly.webp',
    name: 'Weekly Membership',
    subtitle: '450 Total Diamonds · 7 Days',
    priceInr: 155,
    originalPriceInr: 170,
    deliveryType: 'Instant UID Pass',
    rarityLabel: '7-Day Membership',
    region: 'India Server',
    requiresUid: true,
    description:
      'Classic 7-day Weekly Membership granting 100 instant diamonds plus 50 diamonds daily and VIP store perks.',
    highlights: [
      '450 total diamonds value over 7 days',
      'Includes Discount Store & Second Chance perks',
      'Instant UID activation',
    ],
    specs: [
      { label: 'Duration', value: '7 Days' },
      { label: 'Total Yield', value: '450 Diamonds' },
      { label: 'Instant Diamonds', value: '100 Diamonds' },
      { label: 'Daily Diamonds', value: '50 Diamonds' },
      { label: 'Activation', value: 'UID Direct' },
    ],
  },
  {
    id: 'pass-monthly',
    categoryId: 'passes',
    imageUrl: '/assets/store/passes/monthly.webp',
    name: 'Monthly Membership',
    subtitle: '1,000 total Diamonds · 30 days',
    priceInr: 760,
    originalPriceInr: 820,
    deliveryType: 'Instant UID Pass',
    rarityLabel: '30-Day Membership',
    region: 'India Server',
    requiresUid: true,
    description:
      '30-day Monthly Membership for the India server with a listed total of 1,000 Diamonds and VIP store privileges.',
    highlights: [
      '1,000 listed Diamonds over 30 days',
      'Includes Evo Gun Skin Trial & Discount Store access',
    ],
    specs: [
      { label: 'Duration', value: '30 Days' },
      { label: 'Total Diamonds', value: '1,000 Diamonds' },
      { label: 'Activation', value: 'UID Direct' },
    ],
  },
  {
    id: 'pass-yearly',
    categoryId: 'passes',
    imageUrl: '/assets/store/passes/yearly.webp',
    name: 'Yearly Pass',
    subtitle: '25,000 Instant Diamonds · 100 Diamonds Daily',
    priceInr: 859,
    deliveryType: 'UID Pass Activation',
    rarityLabel: 'Yearly Membership',
    region: 'India Server',
    requiresUid: true,
    description:
      'A one-year membership for the India server with 25,000 Diamonds on activation and 100 Diamonds each day.',
    highlights: [
      '25,000 Diamonds on activation',
      '100 Diamonds daily for one year',
    ],
    specs: [
      { label: 'Duration', value: '1 Year' },
      { label: 'Instant Diamonds', value: '25,000 Diamonds' },
      { label: 'Daily Diamonds', value: '100 Diamonds' },
      { label: 'Activation', value: 'Player UID' },
    ],
  },
  {
    id: 'pass-level-up',
    categoryId: 'passes',
    imageUrl: '/assets/store/passes/level-up.webp',
    name: 'Level Up Pass',
    subtitle: 'Up to 800 Diamonds Milestone Pass',
    priceInr: 185,
    deliveryType: 'UID Pass Activation',
    rarityLabel: 'One-Time Milestone',
    region: 'India Server',
    requiresUid: true,
    description:
      'High-value account progression pass unlocking cumulative diamond rewards from Level 2 through Level 30.',
    highlights: [
      '800 total diamonds upon reaching Level 30',
      'Ideal for new or secondary progression IDs',
      'One-time activation per eligible account',
    ],
    specs: [
      { label: 'Requirement', value: 'Eligible account, Level 2–30 milestones' },
      { label: 'Total Yield', value: 'Up to 800 Diamonds' },
      { label: 'Activation', value: 'UID Direct' },
    ],
  },

  ...RARE_BUNDLE_ITEMS,
  ...EMOTE_ITEMS,
];
