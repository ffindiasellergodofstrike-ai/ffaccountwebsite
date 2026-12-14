import { STORE_SUPPORT_EMAIL } from './policies';

export const FAQ_PATH = '/faq';
export const FAQ_TITLE = 'Free Fire India Shop FAQ';
export const FAQ_DESCRIPTION =
  'Answers about Free Fire India UID verification, Diamonds and Passes, Rare Bundles and Emotes, UPI payments, and Rare Account availability.';

type Faq = {
  id: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const FAQ_GROUPS: { title: string; questions: Faq[] }[] = [
  {
    title: 'Player UID and region',
    questions: [
      {
        id: 'find-uid',
        question: 'Where can I find my Free Fire Player UID?',
        answer: 'Open Free Fire, tap your profile avatar, and copy the numeric Player UID from your profile. Enter that number on the verification page and check the nickname before continuing.',
        link: { href: '/verify-uid', label: 'Verify your UID' },
      },
      {
        id: 'india-region',
        question: 'Which Free Fire server does Free Fire Account Market support?',
        answer: 'UID products are for Free Fire players on the India server. The store checks the player profile and region before checkout. If verification fails, check the number and try again.',
      },
      {
        id: 'wrong-uid',
        question: 'What if I entered the wrong UID?',
        answer: `Choose Use another UID on the verification result and enter the correct number. If you already paid, email ${STORE_SUPPORT_EMAIL} with your order number and the verified UID shown on the order so the store can review it.`,
        link: { href: '/policy/refund-policy', label: 'Refund and cancellation policy' },
      },
    ],
  },
  {
    title: 'Diamonds, Passes and cosmetics',
    questions: [
      {
        id: 'diamond-top-up',
        question: 'How do I top up Free Fire Diamonds in India?',
        answer: 'Open Diamonds, verify your India-server UID, and select a pack. Check the pack quantity, first-time bonus eligibility, nickname and UID before paying the exact amount shown on the UPI payment screen.',
        link: { href: '/shop/diamonds', label: 'Explore Diamond packs' },
      },
      {
        id: 'first-top-up-bonus',
        question: 'How does the first-time Diamond bonus work?',
        answer: 'The 2× offer combines base Diamonds with a bonus of the same size on an eligible first top-up. The pack shows the quantities separately. Confirm your eligibility with the store before paying if you are unsure.',
      },
      {
        id: 'free-fire-passes',
        question: 'Which Free Fire Passes can I find on the store?',
        answer: 'The Passes category lists Weekly Membership, Monthly Membership, Yearly Pass and Level Up Pass. Check the reward quantities and eligibility on the individual listing before buying.',
        link: { href: '/shop/passes', label: 'View Free Fire Passes' },
      },
      {
        id: 'rare-cosmetics',
        question: 'How do I find Rare Bundles and Free Fire Emotes?',
        answer: 'Open Rare Bundles or Emotes, verify your Player UID, and search for the exact item name. Check the artwork, variant and price before selecting an item. Fulfillment depends on availability and game-side eligibility.',
        link: { href: '/shop/rare-bundles', label: 'Browse Rare Bundles' },
      },
      {
        id: 'account-availability',
        question: 'How do I check whether a Rare Free Fire Account is available?',
        answer: 'Open Rare Accounts, choose View account, then use Check availability to email the store about that listing. Ask the store to confirm the account details and transfer terms in writing before paying.',
        link: { href: '/shop/rare-accounts', label: 'Browse Rare Accounts' },
      },
    ],
  },
  {
    title: 'Payments and order support',
    questions: [
      {
        id: 'upi-amount',
        question: 'Why is the UPI amount slightly different from the package price?',
        answer: 'The payment gateway can add a small adjustment of ₹0.01 to ₹0.99 to match a payment with its order. Pay the exact total shown on your checkout QR or UPI payment screen.',
      },
      {
        id: 'pending-payment',
        question: 'What should I do if my Free Fire order is pending after a UPI payment?',
        answer: `Keep your order number and UPI transaction reference. If your bank shows a debit, avoid paying again and email ${STORE_SUPPORT_EMAIL} with the order number, amount and reference so the store can check it.`,
        link: { href: '/policy/contact-support', label: 'Contact and order support' },
      },
      {
        id: 'delivery-status',
        question: 'Does a successful UPI payment mean my item has been delivered?',
        answer: 'Payment confirmation means the gateway verified the payment. Delivery follows the product and eligibility checks. If a confirmed order is delayed, email the store with your order number, verified UID and product name.',
        link: { href: '/policy/delivery-policy', label: 'Delivery and fulfillment policy' },
      },
      {
        id: 'payment-details',
        question: 'Should I send my Free Fire password, UPI PIN or OTP to support?',
        answer: 'Keep passwords, UPI PINs and OTPs private. For an order inquiry, share the order number, product name, verified UID if relevant, and a UPI transaction reference if one is available.',
      },
    ],
  },
];
