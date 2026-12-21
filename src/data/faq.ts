import { DEPOSIT_SUMMARY, DEPOSIT_TIMING } from './policies';

export const FAQ_PATH = '/faq';
export const FAQ_TITLE = 'How to buy';
export const FAQ_DESCRIPTION = 'Check the listing, delivery terms and guarantee before you pay.';
interface Question { id: string; question: string; answer: string; link?: { href: string; label: string } }
export const FAQ_GROUPS: {title:string; questions: Question[]}[] = [
  { title: 'Finding an account', questions: [
    { id:'search', question:'How do I find an account?', answer:'Search by UID, level or inventory item. Use Filters to set a price limit, minimum level or Prime level. The heart saves a listing in your current browser.' },
    { id:'photos', question:'How can I see the inventory?', answer:'Open View details. Swipe the screenshots or use the arrows to browse them. Tap a photo to open the original in a new tab. Choose Watch Video where available to play the clip in a new tab. Ask the seller for current proof of anything important to you.' }
  ]},
  { title: 'Contacting the seller', questions: [
    { id:'contact', question:'How do I contact the seller?', answer:'Tap Buy Now to open the purchase page. Fill in your name, email, mobile number, address, city and PIN code. Tap Continue to WhatsApp. WhatsApp receives these details in a link that may stay in your browser history. Review the message and tap Send to share it with the seller.' },
    { id:'payment', question:'Does sending a message reserve the account?', answer:'No. This site does not collect payment or reserve an account. Confirm the inventory, price, delivery and refund terms in writing. Never send your password, OTP or payment PIN.' },
    { id:'risk', question:'Can I lose access after an account transfer?', answer:'Yes. Garena does not allow account transfers and can close transferred accounts. A previous holder may regain access through recovery settings. You could lose the account and your payment. Contact support with your listing ID if you need help.' }
  ]},
  { title: 'Delivery and buyer protection', questions: [
    { id:'setup', question:'Can I get help setting up the account?', answer:'Yes. Ask for a video call or update your phone number, password and email yourself where supported. We hand over accounts with no Gmail address linked. Check every recovery method and keep passwords and codes private.' },
    { id:'sale', question:'Can I change my mind after a sale?', answer:'A completed sale is final for a change of mind. Your legal rights still apply.' },
    { id:'deposit', question:'How much is the refundable deposit?', answer:DEPOSIT_SUMMARY + '. It is separate from the account price and due only after you receive the account ID and password. ' + DEPOSIT_TIMING, link:{ href:'/policy/refund-policy', label:'Refund Policy' } },
    { id:'coverage', question:'What happens after the first 24 hours?', answer:'The first 24 hours cover sign-in, setup and inventory checks. Our lifetime guarantee covers bans, suspensions and hacks while you use the account privately on your own device. If we cannot recover a covered account, we refund the account price. Sharing, reselling or signing in on someone else’s device ends coverage.' },
    { id:'complaints', question:'What if I am still waiting for help?', answer:'Follow up by email with the listing ID and the date of your message. Use the grievance email at the bottom of this page for complaints.' }
  ]}
];
