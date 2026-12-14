import type { ShopItem } from '../types.ts';

type BundleListing = {
  slug: string;
  name: string;
  subtitle: string;
  priceInr: number;
  description: string;
  art: readonly (readonly [file: string, label: string])[];
};

// FF Items Library item IDs identify the original artwork for each outfit or piece.
const listings: BundleListing[] = [
  {
    slug: "red-criminal",
    name: "Red Criminal Bundle",
    subtitle: "Top Criminal (Red)",
    priceInr: 1499,
    description: "Crimson jumpsuit from the classic Top Criminal collection.",
    art: [
      ["203000348.webp", "Top Criminal (Red)"],
    ],
  },
  {
    slug: "green-criminal",
    name: "Green Criminal Bundle",
    subtitle: "Top Criminal (Green)",
    priceInr: 1699,
    description: "Green edition of the classic Top Criminal jumpsuit.",
    art: [
      ["203000351.webp", "Top Criminal (Green)"],
    ],
  },
  {
    slug: "purple-criminal",
    name: "Purple Criminal Bundle",
    subtitle: "Top Criminal (Purple)",
    priceInr: 1399,
    description: "Purple edition of the classic Top Criminal jumpsuit.",
    art: [
      ["203000349.webp", "Top Criminal (Purple)"],
    ],
  },
  {
    slug: "yellow-criminal",
    name: "Yellow Criminal Bundle",
    subtitle: "Top Criminal (Yellow)",
    priceInr: 1299,
    description: "Yellow edition of the classic Top Criminal jumpsuit.",
    art: [
      ["203000352.webp", "Top Criminal (Yellow)"],
    ],
  },
  {
    slug: "blue-criminal",
    name: "Blue Criminal Bundle",
    subtitle: "Top Criminal (Blue)",
    priceInr: 1299,
    description: "Blue edition of the classic Top Criminal jumpsuit.",
    art: [
      ["203000350.webp", "Top Criminal (Blue)"],
    ],
  },
  {
    slug: "criminal-ghost",
    name: "Top Criminal (Ghost)",
    subtitle: "Ghost variant",
    priceInr: 1599,
    description: "Ghost-edition Top Criminal jumpsuit with its matching Ghost mask.",
    art: [
      ["203042013.webp", "Top Criminal (Ghost)"],
      ["211042038.webp", "Top Criminal Mask (Ghost)"],
    ],
  },
  {
    slug: "criminal-neon",
    name: "Top Criminal (Neon)",
    subtitle: "Neon variant",
    priceInr: 1499,
    description: "Neon-accented take on the original Top Criminal jumpsuit.",
    art: [
      ["203035056.webp", "Top Criminal (Neon)"],
    ],
  },
  {
    slug: "criminal-golden",
    name: "Top Criminal (Golden)",
    subtitle: "Golden variant",
    priceInr: 1699,
    description: "The gold edition of the signature Top Criminal outfit.",
    art: [
      ["710049005.webp", "Top Criminal (Golden) Bundle"],
    ],
  },
  {
    slug: "bunny-warrior",
    name: "Bunny Warrior Bundle",
    subtitle: "Rabbit-themed outfit",
    priceInr: 899,
    description: "Rabbit-headed warrior outfit with blue tactical gear.",
    art: [
      ["710000274.webp", "Bunny Warrior Bundle"],
    ],
  },
  {
    slug: "breakdancer",
    name: "Breakdancer Bundle",
    subtitle: "Street dance outfit",
    priceInr: 899,
    description: "Classic breakdance-inspired Free Fire streetwear.",
    art: [
      ["710000049.webp", "Breakdancer Bundle"],
    ],
  },
  {
    slug: "arctic-blue",
    name: "Arctic Blue Bundle",
    subtitle: "Arctic outfit",
    priceInr: 999,
    description: "A blue-and-white outfit with spiked hair, a long coat, and coordinated accessories.",
    art: [
      ["710000244.webp", "Arctic Blue Bundle"],
    ],
  },
  {
    slug: "night-clown",
    name: "Night Clown Bundle",
    subtitle: "Also called Joker",
    priceInr: 999,
    description: "The original Night Clown outfit with a theatrical clown mask and striped costume.",
    art: [
      ["710000068.webp", "Night Clown Bundle"],
    ],
  },
  {
    slug: "zombie-samurai",
    name: "Zombie Samurai Bundle",
    subtitle: "Zombified Samurai Bundle",
    priceInr: 899,
    description: "An undead samurai outfit listed in the item library as Zombified Samurai Bundle.",
    art: [
      ["710000128.webp", "Zombified Samurai Bundle"],
    ],
  },
  {
    slug: "saitama-pajamas",
    name: "Saitama's Pajamas Bundle",
    subtitle: "One-Punch Man crossover",
    priceInr: 1099,
    description: "Saitama's casual pajama outfit from the One-Punch Man crossover.",
    art: [
      ["710000830.webp", "Saitama's Pajamas Bundle"],
    ],
  },
  {
    slug: "shadow-striker",
    name: "Shadow Striker Bundle",
    subtitle: "Artto outfit",
    priceInr: 699,
    description: "The Shadow Striker outfit as listed in the Free Fire item library.",
    art: [
      ["720029018.webp", "Shadow Striker Bundle"],
    ],
  },
  {
    slug: "sakura",
    name: "Way of the Bushido Bundle",
    subtitle: "Elite Pass S1 · Kitsune",
    priceInr: 1699,
    description: "The male Kitsune set with Oni Mask, Way of the Bushido, Bushido Bottom and Bushido Footwear.",
    art: [
      ["710037061.webp", "Way of the Bushido Bundle"],
      ["211000016.webp", "Oni Mask"],
      ["203000156.webp", "Way of the Bushido"],
      ["204000092.webp", "Bushido Bottom"],
      ["205000068.webp", "Bushido Footwear"],
    ],
  },
  {
    slug: "wafuku",
    name: "Wafuku Bundle",
    subtitle: "Elite Pass S1 · Kitsune",
    priceInr: 1299,
    description: "The female Kitsune set from the first Elite Pass.",
    art: [
      ["710000037.webp", "Wafuku Bundle"],
    ],
  },
  {
    slug: "hip-hop",
    name: "The Streets Bundle",
    subtitle: "Elite Pass S2 · Hip Hop",
    priceInr: 1599,
    description: "The male Hip Hop set with a cap, jacket, pants and shoes. The item library labels the jacket and pants as The Streets (Jacket) and The Streets (Pants).",
    art: [
      ["710000046.webp", "The Streets Bundle"],
      ["211000028.webp", "The Streets (Head)"],
      ["203000182.webp", "The Streets (Jacket)"],
      ["204000111.webp", "The Streets (Pants)"],
      ["205000097.webp", "The Streets (Shoes)"],
    ],
  },
  {
    slug: "streetwear",
    name: "Streetwear Bundle",
    subtitle: "Elite Pass S2 · Hip Hop",
    priceInr: 1199,
    description: "The female Hip Hop outfit, listed in the item library as Pink Love Bundle.",
    art: [
      ["710000050.webp", "Pink Love Bundle"],
      ["211000029.webp", "Pink Love (Head)"],
      ["203000183.webp", "Pink Love (Jacket)"],
      ["204000112.webp", "Pink Love (Shorts)"],
      ["205000098.webp", "Pink Love (Shoes)"],
    ],
  },
  {
    slug: "harbinger",
    name: "Harbinger Bundle",
    subtitle: "Elite Pass S3 · Doomsday Madness",
    priceInr: 1099,
    description: "Male post-apocalyptic outfit from the Doomsday Madness Elite Pass.",
    art: [
      ["710000061.webp", "Harbinger Bundle"],
    ],
  },
  {
    slug: "miss-doombringer",
    name: "Miss Doombringer Bundle",
    subtitle: "Elite Pass S3 · Doomsday Madness",
    priceInr: 999,
    description: "Female post-apocalyptic outfit from the Doomsday Madness Elite Pass.",
    art: [
      ["710000062.webp", "Miss Doombringer Bundle"],
    ],
  },
  {
    slug: "royal-ceremony",
    name: "Royal Ceremony Bundle",
    subtitle: "Elite Pass S4 · Royal Revelry",
    priceInr: 999,
    description: "The male Royal Revelry outfit. The photo shows the original Royal Ceremony top.",
    art: [
      ["203000245.webp", "Royal Ceremony"],
    ],
  },
  {
    slug: "trigger-happy",
    name: "Trigger Happy Bundle",
    subtitle: "Elite Pass S4 · Royal Revelry",
    priceInr: 899,
    description: "The female Royal Revelry outfit. The photo shows the original Trigger Happy top.",
    art: [
      ["203000246.webp", "Trigger Happy"],
    ],
  },
  {
    slug: "captains-order",
    name: "Captain's Order Bundle",
    subtitle: "Elite Pass S5 · Pirates Legend",
    priceInr: 999,
    description: "The male pirate-captain outfit from the Pirates Legend Elite Pass.",
    art: [
      ["710000066.webp", "Captain's Order Bundle"],
    ],
  },
  {
    slug: "pirates-fantasy",
    name: "Pirate's Fantasy Bundle",
    subtitle: "Elite Pass S5 · Pirates Legend",
    priceInr: 899,
    description: "The female pirate outfit from the Pirates Legend Elite Pass.",
    art: [
      ["710000067.webp", "Pirate's Fantasy Bundle"],
    ],
  },
  {
    slug: "arcade-mayhem",
    name: "Arcade Mayhem Bundle",
    subtitle: "Elite Pass S6 · 8 Bit Bundle",
    priceInr: 799,
    description: "The male 8 Bit outfit from the arcade-themed Season 6 Elite Pass.",
    art: [
      ["710000114.webp", "8 Bit Bundle"],
    ],
  },
  {
    slug: "steampunk-revolution",
    name: "Steampunk Revolution Bundle",
    subtitle: "Elite Pass S7 · Steampunk Bundle",
    priceInr: 799,
    description: "The male Steampunk outfit from the Victorian machinery-themed Season 7 Elite Pass.",
    art: [
      ["710000120.webp", "Steampunk Bundle"],
    ],
  },
  {
    slug: "impulsive-shock",
    name: "Impulsive Shock Bundle",
    subtitle: "Elite Pass S8 · Mercenary Bundle",
    priceInr: 799,
    description: "The male Mercenary outfit from the Season 8 Elite Pass.",
    art: [
      ["710000172.webp", "Mercenary Bundle"],
    ],
  },
  {
    slug: "bomb-squad",
    name: "Bomb Squad Bundle",
    subtitle: "Elite Pass S9 · Bomb Squad",
    priceInr: 699,
    description: "The male tactical Bomb Squad outfit from the Season 9 Elite Pass.",
    art: [
      ["710000236.webp", "Bomb Squad Bundle"],
    ],
  },
  {
    slug: "anubis-legends",
    name: "Anubis Legends Bundle",
    subtitle: "Elite Pass S10 · Gaze of the Ancient",
    priceInr: 899,
    description: "The Egyptian-themed male Gaze of the Ancient outfit from the Season 10 Elite Pass.",
    art: [
      ["710000234.webp", "Gaze of the Ancient Bundle"],
    ],
  },
  {
    slug: "doomsday-raider",
    name: "Doomsday Raider Bundle",
    subtitle: "Elite Pass S22 · Wasteland Survivors",
    priceInr: 599,
    description: "The male Doomsday Raider outfit from the Wasteland Survivors Elite Pass.",
    art: [
      ["710000578.webp", "Doomsday Raider Bundle"],
    ],
  },
  {
    slug: "sashimi-slasher",
    name: "Sashimi Slasher Bundle",
    subtitle: "Elite Pass S27 · Sushi Menace",
    priceInr: 599,
    description: "The male outfit from the Sushi Menace Elite Pass.",
    art: [
      ["710000672.webp", "Sashimi Slasher Bundle"],
    ],
  },
  {
    slug: "ramen-slayer",
    name: "Ramen Slayer Bundle",
    subtitle: "Elite Pass S27 · Sushi Menace",
    priceInr: 399,
    description: "The female outfit from the Sushi Menace Elite Pass.",
    art: [
      ["710000673.webp", "Ramen Slayer Bundle"],
    ],
  },
  {
    slug: "cobra-rage",
    name: "Cobra Rage Bundle",
    subtitle: "Cobra outfit",
    priceInr: 1499,
    description: "The red Cobra Rage outfit from the Cobra collection.",
    art: [
      ["710026009.webp", "Cobra Rage Bundle"],
    ],
  },
  {
    slug: "alpha-flameborn",
    name: "Alpha Flameborn Bundle",
    subtitle: "Booyah Day 2021 · Evo outfit",
    priceInr: 1599,
    description: "The yellow Alpha Flameborn Evo outfit from Booyah Day 2021.",
    art: [
      ["710030026.webp", "Alpha Flameborn Bundle"],
    ],
  },
  {
    slug: "scorpio-shatter",
    name: "Scorpio Shatter (M1014)",
    subtitle: "Evo weapon skin",
    priceInr: 1599,
    description: "M1014 Evo weapon skin from the Scorpio Shatter collection. The photos show three visual stages.",
    art: [
      ["907194101.webp", "Appearance 1"],
      ["907194103.webp", "Appearance 2"],
      ["907194106.webp", "Appearance 3"],
    ],
  },
  {
    slug: "mars-warclasher",
    name: "Mars Warclasher Bundle",
    subtitle: "Rampage United · Evo outfit",
    priceInr: 1499,
    description: "The fire-themed Mars Warclasher Evo outfit from Rampage United.",
    art: [
      ["710034040.webp", "Mars Warclasher Bundle"],
    ],
  },
  {
    slug: "paradox",
    name: "Paradox Bundle",
    subtitle: "Golden Paradox Bundle",
    priceInr: 1599,
    description: "The gold outfit from the Paradox collection, listed in game as Golden Paradox Bundle.",
    art: [
      ["710044005.webp", "Golden Paradox Bundle"],
    ],
  },
  {
    slug: "drachen-fist",
    name: "Drachen Fist",
    subtitle: "Evo fist skin",
    priceInr: 1199,
    description: "The Fist - Drachen cosmetic. The photos show three visual stages.",
    art: [
      ["907193701.webp", "Appearance 1"],
      ["907193702.webp", "Appearance 2"],
      ["907193705.webp", "Appearance 3"],
    ],
  },
  {
    slug: "blue-flame-draco",
    name: "Blue Flame Draco (AK47)",
    subtitle: "Evo weapon skin",
    priceInr: 1699,
    description: "The blue-dragon AK47 Evo weapon skin. The photos show three visual stages.",
    art: [
      ["907192401.webp", "Appearance 1"],
      ["907192403.webp", "Appearance 2"],
      ["907192406.webp", "Appearance 3"],
    ],
  },
  {
    slug: "golden-shade",
    name: "Golden Shade Bundle",
    subtitle: "Golden outfit",
    priceInr: 1199,
    description: "The gold edition of the Yin-Yang-themed outfit.",
    art: [
      ["710000410.webp", "Golden Shade Bundle"],
    ],
  },
  {
    slug: "iron-blade",
    name: "Iron Blade Bundle",
    subtitle: "Urban Nomad outfit",
    priceInr: 899,
    description: "The male Iron Blade outfit from the Urban Nomad collection.",
    art: [
      ["710000238.webp", "Iron Blade Bundle"],
    ],
  },
  {
    slug: "hiphop-angel",
    name: "Hiphop Angel Bundle",
    subtitle: "Female Angel outfit",
    priceInr: 1399,
    description: "The female streetwear outfit from the Angel collection.",
    art: [
      ["710026045.webp", "Hiphop Angel Bundle"],
    ],
  },
  {
    slug: "rapper-angel",
    name: "Rapper Angel Bundle",
    subtitle: "Male Angel outfit",
    priceInr: 1399,
    description: "The male streetwear outfit from the Angel collection.",
    art: [
      ["710026044.webp", "Rapper Angel Bundle"],
    ],
  },
  {
    slug: "genos-suit",
    name: "Genos Suit Bundle",
    subtitle: "One-Punch Man crossover",
    priceInr: 1199,
    description: "Genos's cyborg outfit from the One-Punch Man crossover.",
    art: [
      ["710000831.webp", "Genos Suit Bundle"],
    ],
  },
  {
    slug: "one-punch-man-suit",
    name: "One Punch Man Suit",
    subtitle: "One-Punch Man crossover",
    priceInr: 1299,
    description: "Saitama's hero costume with his signature yellow suit and cape.",
    art: [
      ["710000829.webp", "One Punch Man Suit Bundle"],
    ],
  },
  {
    slug: "armored-titan",
    name: "Armored Titan Bundle",
    subtitle: "Attack on Titan crossover",
    priceInr: 1399,
    description: "The Armored Titan outfit from the Attack on Titan crossover.",
    art: [
      ["710026029.webp", "Armored Titan Bundle"],
    ],
  },
];

export const RARE_BUNDLE_ITEMS: ShopItem[] = listings.map(({ slug, art, ...listing }) => {
  const imageGallery = art.map(([file]) => `/assets/store/bundles/hd/${file}`);
  const imageLabels = art.map(([, label]) => label);
  const type = listing.subtitle.endsWith('skin') ? listing.subtitle : 'Outfit';

  return {
    ...listing,
    id: `bun-${slug}`,
    categoryId: 'rare-bundles',
    imageUrl: imageGallery[0],
    thumbnailUrl: `/assets/store/bundles/cards/${art[0][0]}`,
    imageGallery,
    imageLabels,
    rarityLabel: type,
    region: 'India Server',
    requiresUid: true,
    highlights: [],
    specs: [{ label: 'Item type', value: type }],
  };
});
