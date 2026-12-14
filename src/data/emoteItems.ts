import type { ShopItem } from '../types.ts';

// Item IDs and rarity tiers from the Free Fire Items Library.
const pricesByRarity = {
  Uncommon: 399,
  Rare: 499,
  Epic: 599,
  Mythic: 749,
  Artifact: 849,
};

const emotes: {
  importedId: number;
  name: string;
  rarity: keyof typeof pricesByRarity;
  id?: string;
}[] = [
  { importedId: 909000006, name: "Chicken", rarity: "Rare" },
  { importedId: 909000012, name: "Push-Up", rarity: "Rare" },
  { importedId: 909000011, name: "Mummy Dance", rarity: "Rare" },
  { importedId: 909000017, name: "Jaguar Dance", rarity: "Rare" },
  { importedId: 909000031, name: "Jig Dance", rarity: "Rare" },
  { importedId: 909000014, name: "FFWC Throne", rarity: "Mythic", id: "emo-throne" },
  { importedId: 909000034, name: "Pirate's Flag", rarity: "Mythic", id: "emo-pirate-flag" },
  { importedId: 909000010, name: "Flowers of Love", rarity: "Mythic", id: "emo-rose" },
  { importedId: 909000039, name: "Eat my dust", rarity: "Mythic" },
  { importedId: 909000036, name: "Top DJ", rarity: "Mythic" },
  { importedId: 909000055, name: "I'm Rich!", rarity: "Mythic" },
  { importedId: 909000056, name: "Make It Rain", rarity: "Mythic" },
  { importedId: 909000002, name: "LOL", rarity: "Uncommon", id: "emo-lol" },
  { importedId: 909000046, name: "Tea Time", rarity: "Mythic" },
  { importedId: 909000052, name: "Doggie", rarity: "Mythic" },
  { importedId: 909000009, name: "Baby Shark", rarity: "Rare" },
  { importedId: 909000019, name: "Shake With Me", rarity: "Rare" },
  { importedId: 909000016, name: "Dangerous Game", rarity: "Rare" },
  { importedId: 909000015, name: "Dragon Fist", rarity: "Rare" },
  { importedId: 909000133, name: "Fire Slam", rarity: "Epic" },
  { importedId: 909035006, name: "Flying Saucer", rarity: "Artifact" },
  { importedId: 909036006, name: "Sunbathing", rarity: "Mythic" },
  { importedId: 909036001, name: "Ghost Float", rarity: "Epic" },
  { importedId: 909000145, name: "Possessed Warrior", rarity: "Mythic" },
  { importedId: 909000020, name: "Devil's Move", rarity: "Rare" },
  { importedId: 909000060, name: "BOOYAH!", rarity: "Mythic" },
  { importedId: 909000066, name: "Sii!", rarity: "Rare" },
  { importedId: 909000061, name: "Bhangra", rarity: "Rare" },
  { importedId: 909000083, name: "Greetings (Namaste)", rarity: "Rare" },
  { importedId: 909000134, name: "Heartbroken", rarity: "Mythic" },
  { importedId: 909000004, name: "Applause", rarity: "Uncommon" },
  { importedId: 909045010, name: "A Flower Salute", rarity: "Mythic" },
  { importedId: 909000022, name: "Moon Flip", rarity: "Rare" },
  { importedId: 909000080, name: "FFWS 2021", rarity: "Mythic" },
  { importedId: 909000071, name: "Cobra Dance", rarity: "Artifact", id: "emo-cobra-rising" },
  { importedId: 909000086, name: "Mythos Four", rarity: "Mythic" },
  { importedId: 909000089, name: "Hadouken", rarity: "Mythic" },
  { importedId: 909000076, name: "One-Finger Pushup", rarity: "Rare" },
  { importedId: 909000023, name: "Wiggle walk", rarity: "Rare" },
  { importedId: 909000005, name: "Dab", rarity: "Uncommon" },
  { importedId: 909000003, name: "Provoke", rarity: "Uncommon" },
  { importedId: 909000018, name: "Threaten", rarity: "Rare" },
];

// Higher storefront tiers for collector demand documented in Free Fire coverage.
// https://www.sportskeeda.com/free-fire/5-best-free-fire-emotes-time
// https://www.sportskeeda.com/free-fire/top-5-popular-legendary-emotes-garena-free-fire
// https://sportskeeda.com/free-fire/7-best-garena-free-fire-emotes-players-world
// https://sportskeeda.com/free-fire/top-5-legendary-emotes-free-fire-ob32-update
// https://sportskeeda.com/free-fire/5-best-free-fire-emotes-special-effects-august-2021
// https://sportskeeda.com/free-fire/5-best-legendary-emotes-released-free-fire-max-far-july-2022
const collectorPrices: Partial<Record<number, number>> = {
  909000006: 749, // Chicken
  909000012: 699, // Push-up
  909000014: 899, // FFWC Throne
  909000034: 899, // Pirate's Flag
  909000010: 849, // Flowers of Love
  909000039: 799, // Eat my dust
  909000055: 849, // I'm Rich!
  909000046: 849, // Tea Time
  909000052: 849, // Doggie
  909000071: 899, // Cobra Dance
};

export const EMOTE_ITEMS: ShopItem[] = emotes.map(({ importedId, name, rarity, id }) => ({
  id: id ?? `emo-${importedId}`,
  categoryId: 'emotes',
  name,
  subtitle: 'Free Fire emote',
  priceInr: collectorPrices[importedId] ?? pricesByRarity[rarity],
  imageUrl: `/assets/store/emotes/${importedId}.webp`,
  deliveryType: 'Redeem Code / Gift',
  rarityLabel: rarity,
  region: 'India Server',
  requiresUid: true,
  description: `${name} is a ${rarity.toLowerCase()} emote for Free Fire. Confirm gift or redeem availability with the store before paying.`,
  highlights: ['Use your Free Fire Player UID to request this emote.'],
  specs: [
    { label: 'Game Item ID', value: String(importedId) },
    { label: 'Rarity', value: rarity },
    { label: 'Region', value: 'India (IND)' },
  ],
}));
