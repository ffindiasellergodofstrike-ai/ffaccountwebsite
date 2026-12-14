export const FAQ_PATH = '/faq';
export const FAQ_TITLE = 'How to buy';
export const FAQ_DESCRIPTION = 'Review a listing and contact the seller directly. Garena prohibits account trading and may ban traded accounts.';
interface Question { id: string; question: string; answer: string; link?: { href: string; label: string } }
export const FAQ_GROUPS: {title:string; questions: Question[]}[] = [
  { title: 'Finding an account', questions: [
    { id:'search', question:'How do I find an account?', answer:'Search by UID, level or inventory item. Use Filters to set a price limit, minimum level or tier. The heart saves a listing in your current browser.' },
    { id:'photos', question:'How can I see the inventory?', answer:'Open View details. Swipe the screenshots or use the arrows to browse them. Tap a photo to open the original in a new tab. Ask the seller for current proof of anything important to you.' }
  ]},
  { title: 'Contacting the seller', questions: [
    { id:'contact', question:'How do I check availability?', answer:'Select Check availability on the account page. Your email app opens a draft with the listing and price. Send it to the seller for confirmation. If your email app does not open, copy the support address and include the listing ID.' },
    { id:'payment', question:'Does sending an email reserve the account?', answer:'No. This site does not collect payment or reserve an account. Confirm the inventory, price, delivery and refund terms in writing. Never send your password, OTP or payment PIN.' },
    { id:'risk', question:'Can I lose access to a purchased account?', answer:'Yes. The original owner could recover it or Garena could suspend it. A screenshot cannot guarantee ownership or future access.', link:{href:'/policy/terms-conditions',label:'Read the terms'} }
  ]}
];
