export const FAQ_PATH = '/faq';
export const FAQ_TITLE = 'How to buy';
export const FAQ_DESCRIPTION = 'Review a listing and contact the seller directly. Garena prohibits account trading and may ban traded accounts.';
interface Question { id: string; question: string; answer: string; link?: { href: string; label: string } }
export const FAQ_GROUPS: {title:string; questions: Question[]}[] = [
  { title: 'Finding an account', questions: [
    { id:'search', question:'How do I find an account?', answer:'Search by UID, level or inventory item. Use Filters to set a price limit, minimum level or Prime level. The heart saves a listing in your current browser.' },
    { id:'photos', question:'How can I see the inventory?', answer:'Open View details. Swipe the screenshots or use the arrows to browse them. Tap a photo to open the original in a new tab. Choose Watch Video where available to play the clip in a new tab. Ask the seller for current proof of anything important to you.' }
  ]},
  { title: 'Contacting the seller', questions: [
    { id:'contact', question:'How do I contact the seller?', answer:'Tap Buy Now on the account page. Fill in your name, email, mobile number, address, city and PIN code. Tap Buy Now again to open WhatsApp. Review your details, the account reference and price, then tap Send.' },
    { id:'payment', question:'Does sending a message reserve the account?', answer:'No. This site does not collect payment or reserve an account. Confirm the inventory, price, delivery and refund terms in writing. Never send your password, OTP or payment PIN.' },
    { id:'risk', question:'Can I lose access to a purchased account?', answer:'Yes. The original owner could recover it or Garena could suspend it. A screenshot cannot guarantee ownership or future access.', link:{href:'/policy/terms-conditions',label:'Read the terms'} }
  ]}
];
