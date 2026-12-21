export const FAQ_PATH = '/faq';
export const FAQ_TITLE = 'How to buy';
export const FAQ_DESCRIPTION = 'Check the listing, delivery terms and guarantee before you pay. Garena prohibits account trading and may ban traded accounts.';
interface Question { id: string; question: string; answer: string; link?: { href: string; label: string } }
export const FAQ_GROUPS: {title:string; questions: Question[]}[] = [
  { title: 'Finding an account', questions: [
    { id:'search', question:'How do I find an account?', answer:'Search by UID, level or inventory item. Use Filters to set a price limit, minimum level or Prime level. The heart saves a listing in your current browser.' },
    { id:'photos', question:'How can I see the inventory?', answer:'Open View details. Swipe the screenshots or use the arrows to browse them. Tap a photo to open the original in a new tab. Choose Watch Video where available to play the clip in a new tab. Ask the seller for current proof of anything important to you.' }
  ]},
  { title: 'Contacting the seller', questions: [
    { id:'contact', question:'How do I contact the seller?', answer:'Tap Buy Now to open the purchase page. Fill in your name, email, mobile number, address, city and PIN code. Tap Continue to WhatsApp. Review your details, the account reference and price, then tap Send.' },
    { id:'payment', question:'Does sending a message reserve the account?', answer:'No. This site does not collect payment or reserve an account. Confirm the inventory, price, delivery and refund terms in writing. Never send your password, OTP or payment PIN.' },
    { id:'risk', question:'Can I lose access to a purchased account?', answer:'Yes. The original owner could recover it or Garena could suspend it. A screenshot cannot guarantee ownership or future access.', link:{href:'/policy/terms-conditions',label:'Read the terms'} }
  ]},
  { title: 'Delivery and buyer protection', questions: [
    { id:'setup', question:'Can I get help setting up the account?', answer:'Yes. Ask for a video call or update your phone number, password and email yourself where supported. We hand over accounts with no Gmail address linked. Check every recovery method and keep passwords and codes private.', link:{href:'/policy/delivery-policy',label:'Delivery and setup'} },
    { id:'sale', question:'Can I change my mind after a sale?', answer:'A completed sale is final for a change of mind. The separate ₹5,000 refundable deposit is due only after you receive the account ID and password. We start its return when the sale is final. Your legal rights still apply.', link:{href:'/policy/refund-policy',label:'Refunds and cancellations'} },
    { id:'coverage', question:'What happens after the first 24 hours?', answer:'The first 24 hours cover sign-in, setup and inventory checks. Our lifetime guarantee continues while you keep access private. If we establish that you shared the account or password, that guarantee ends. If access cannot be restored, we review your case and give you a written resolution.', link:{href:'/policy/account-guarantee',label:'Read the guarantee'} },
    { id:'complaints', question:'What if I am still waiting for help?', answer:'Follow up by email with the listing ID and the date of your message. You can also file a formal grievance with the store.', link:{href:'/policy/contact-support',label:'Support and grievance contacts'} }
  ]}
];
