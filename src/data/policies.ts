import type { PolicyDocument } from '../types';

export const STORE_DOMAIN = 'www.freefirestores.shop';
export const STORE_URL = 'https://' + STORE_DOMAIN;
export const STORE_OWNER = 'Nirmal Chhetri';
export const STORE_SUPPORT_PHONE = '+91 97939 70031';
export const STORE_WHATSAPP = 'https://wa.me/' + STORE_SUPPORT_PHONE.replace(/\D/g, '');
export const STORE_SUPPORT_EMAIL = 'support@freefirestores.shop';
export const STORE_GRIEVANCE_EMAIL = 'grievance@freefirestores.shop';
export const GRIEVANCE_LINK = 'mailto:' + STORE_GRIEVANCE_EMAIL + '?subject=Grievance';
export const DEPOSIT_INR = 5000;

const lastUpdated = 'December 2026';
const risks = {
  heading: 'Account trading carries a risk',
  body: 'Garena prohibits buying, selling and transferring accounts. Garena may suspend an account, and a former user may recover access. You could lose both the account and your money. Our store cannot reverse a ban or guarantee uninterrupted access.',
};
const listing = {
  heading: 'What we promise at handover',
  body: 'We commit to delivering a genuine account with the UID and all items shown for that account, with no Gmail address bound to it. Compare the live inventory with the listing. If anything differs, pause the handover and contact us.',
};
const deposit = {
  heading: 'Separate refundable deposit',
  body: 'We manage escrow ourselves at no charge. A refundable ₹' + DEPOSIT_INR.toLocaleString('en-IN') + ' security deposit is due only after you receive the account ID and password. It is separate from the listed price. The store handles the funds directly, without an independent escrow agent.',
};
const depositReturn = {
  heading: 'How we return the deposit',
  body: 'Once the sale is final, we automatically initiate a full refund of the deposit through the payment gateway to your original payment method. Your bank and the gateway determine when it appears. Never pay a release fee or provide a PIN or OTP to receive a refund.',
};
const finalSale = {
  heading: 'When a sale is final',
  body: 'A WhatsApp message is an enquiry. Before paying, agree in writing on the price, delivery and when the sale becomes final. Once final, a sale cannot be cancelled or refunded for a change of mind. You can still report non-delivery, missing items, payment errors or loss of access.',
};
const initial = {
  heading: 'First 24 hours',
  body: 'For the first 24 hours after the sale becomes final, we guarantee help with sign-in, checking the listed items and securing the account. Report any problem as soon as you notice it. This period does not give an automatic refund or set a deadline for lifetime claims.',
};
const lifetime = {
  heading: 'Lifetime account guarantee',
  body: 'For the lifetime of the account, we take responsibility for investigating and addressing problems while you keep access private. This includes recovery by a former user, unexpected access loss and missing items at delivery. If access cannot be restored, we will review the case and give you a written resolution. We do not promise an automatic replacement or refund.',
};
const sharing = {
  heading: 'When sharing ends coverage',
  body: 'If our review establishes that you shared the account or password with someone else after handover, our voluntary guarantee ends. An unauthorized login alone does not prove that you shared access. You may challenge the finding through our grievance email.',
};
const rights = {
  heading: 'Consumer rights',
  body: 'These terms do not limit any rights or remedies you have under applicable consumer law. We honour the terms agreed when you bought the account.',
};
const handover = {
  heading: 'Change your sign-in details',
  body: 'We help you update the phone number, password and email or Gmail settings where the provider allows it. Ask for a video call if you need guidance, or make the changes yourself. Enter passwords and verification codes privately on your own device. Keep them off camera and out of chat.',
};
const safety = {
  heading: 'Watch for recovery scams',
  body: 'Avoid an account tied to someone else’s Gmail. Whoever controls that address may be able to take the account back. Check all linked sign-in methods and recovery contacts. Even without a Gmail link, an account can still be recovered or suspended.',
};
const claim = {
  heading: 'Report a problem',
  body: 'Message us on WhatsApp at ' + STORE_SUPPORT_PHONE + '. If the reply is slow, email ' + STORE_SUPPORT_EMAIL + '. Include the following details so we can check the order.',
  points: [
    'Listing ID or UID, purchase date and transaction reference, if available.',
    'What happened, when you noticed it and what you need us to resolve.',
    'Relevant screenshots or a receipt with personal and banking details hidden. Never send passwords, OTPs, recovery codes or payment PINs.',
  ],
};
const grievance = {
  heading: 'File a grievance',
  body: 'Email ' + STORE_GRIEVANCE_EMAIL + ' with the subject “Grievance” and your order or enquiry reference. Include any earlier support correspondence and the outcome you are requesting. We will review the complaint and reply in writing.',
};
export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'independent-disclaimer', title: 'Disclaimer', lastUpdated,
    summary: 'Free Fire Account Market is an independent store owned by ' + STORE_OWNER + '.',
    sections: [
      {heading: 'Who operates the store', body: STORE_OWNER + ' operates ' + STORE_DOMAIN + '. The store is independent of Garena. Any guarantee on this site comes from the store. Game names, images and trademarks belong to their respective owners.'},
      risks, safety,
      {heading: 'Buyer feedback', body: 'Previous feedback describes individual experiences. Check the current UID, inventory and recovery settings for your specific listing before paying.'},
    ],
  },
  {
    id: 'terms-conditions', title: 'Terms & conditions', lastUpdated,
    summary: 'Check the account, total amount and delivery terms before paying. Completed sales are final for changes of mind.',
    sections: [
      risks, listing,
      {heading: 'Before you pay', body: 'Confirm availability, the seller’s payment details and the handover time in writing. For a stock lot, confirm every included UID. Sending the form opens WhatsApp and neither reserves an account nor takes payment.'},
      deposit, depositReturn, finalSale, initial, lifetime, sharing, rights,
    ],
  },
  {
    id: 'account-guarantee', title: 'Account guarantee', lastUpdated,
    summary: 'The first 24 hours cover setup and checks. Lifetime coverage continues after that while you keep the account private.',
    sections: [listing, initial, lifetime, sharing, claim, grievance, risks, rights],
  },
  {
    id: 'refund-policy', title: 'Refunds & cancellations', lastUpdated,
    summary: 'The account price and the refundable ₹5,000 deposit are separate. A final sale does not cancel the return of your deposit.',
    sections: [
      finalSale, initial, deposit, depositReturn,
      {heading: 'Payment disputes', body: 'Depending on the transaction, we may use Cashfree Payments, Razorpay or Pine Labs. If a return is missing, a charge is duplicated or delivery fails, contact us with a redacted receipt. Do not pay twice. Report unauthorized charges to your bank or payment provider immediately.'},
      claim, grievance, rights,
    ],
  },
  {
    id: 'delivery-policy', title: 'Delivery & setup', lastUpdated,
    summary: 'We agree on digital handover and timing with you on WhatsApp. You can request a video call or complete setup yourself.',
    sections: [
      {heading: 'Confirm your order', body: 'Agree on a delivery time and method with us before paying. Keep the written confirmation. If the handover is late, reply in the original conversation with your order reference. Do not make another payment.'},
      listing, safety, handover, deposit, depositReturn, initial, claim,
    ],
  },
  {
    id: 'privacy-policy', title: 'Privacy', lastUpdated,
    summary: 'You can browse without registering. Contact us to ask about your data or request removal of feedback that identifies you.',
    sections: [
      {heading: 'Browsing and saved listings', body: 'Saved listing IDs stay in your browser until you remove them or clear site data. Filters and searches appear in the URL and may remain in browser history and hosting logs. Our host processes request data such as your IP address to deliver pages.'},
      {heading: 'Purchase enquiries', body: 'The form puts your name, email, phone, address, city, PIN code and listing details in a WhatsApp link. WhatsApp processes that link and it may remain in your history. We receive the message when you send it. The storefront does not save the form or collect payment.'},
      {heading: 'Orders and support', body: 'We use your messages, contact information and transaction references to arrange delivery, return deposits, review claims and respond to complaints. WhatsApp, email services and payment providers process information under their own privacy policies.'},
      {heading: 'Video calls and buyer feedback', body: 'Keep passwords, security codes and unrelated personal information off screen during calls. Feedback on the proof page is public. If a photo or video identifies you, send its link or position on the page to request review or removal.'},
      {heading: 'Access, correction and deletion', body: 'Email ' + STORE_SUPPORT_EMAIL + ' to request access, correction or deletion. Some records may need to be retained to resolve disputes or meet legal obligations.'},
      grievance,
    ],
  },
  {
    id: 'contact-support', title: 'Support & grievances', lastUpdated,
    summary: 'Contact us on WhatsApp first. If you are waiting for a reply, email ' + STORE_SUPPORT_EMAIL + '.',
    sections: [
      claim, grievance,
      {heading: 'Store owner', body: STORE_OWNER + ' owns and operates ' + STORE_DOMAIN + '. Use the contacts below for order, privacy and guarantee questions.'},
      {heading: 'Avoid impersonators', body: 'Check the number and domain before sharing order details. If anyone asks for a password, OTP, payment PIN or a fee to release a refund, stop and contact us directly.'},
    ],
  },
];
