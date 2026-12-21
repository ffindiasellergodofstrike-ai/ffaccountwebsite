import { PolicyDocument } from '../types';

export const STORE_DOMAIN = 'www.freefirestores.shop';
export const STORE_URL = 'https://' + STORE_DOMAIN;
export const STORE_OWNER = 'Nirmal Chhetri';
export const STORE_SUPPORT_PHONE = '+91 97939 70031';
export const STORE_WHATSAPP = 'https://wa.me/' + STORE_SUPPORT_PHONE.replace(/\D/g, '');
export const STORE_SUPPORT_EMAIL = 'support@freefirestores.shop';
export const STORE_GRIEVANCE_EMAIL = 'grievance@freefirestores.shop';
export const GRIEVANCE_LINK = 'mailto:' + STORE_GRIEVANCE_EMAIL + '?subject=Grievance';

const lastUpdated = '21 December 2025';
const about = {
  heading: 'About us',
  body: STORE_OWNER + ' works in the ID selling department of Garena Official. Every account listed on this website is sold personally by ' + STORE_OWNER + ', and every deal is completed on WhatsApp.',
};
const office = {
  heading: 'Office visits by appointment',
  body: 'Our office is at 436d, Near Raj Raj Complex, Ashok Nagar A, Bangalore, Karnataka 560001, India. Hand-to-hand deals are possible at the office, but you must tell us your preferred date and the account you want at least 30 days in advance and pay a minimum 50% advance to book the account. We take this advance for legal and technical reasons and to protect buyers and ourselves from scammers. Once the advance is paid and the account is booked, we can meet you legally at our office. We do not meet anyone at the office without advance booking and payment. Confirm the appointment and booking conditions in writing before travelling.',
};
export const DEPOSIT_SUMMARY = 'Facebook ₹5,000 · Google ₹8,000';
export const DEPOSIT_TIMING = 'Facebook deposits are refundable immediately after successful login. Google deposits are refundable after 7 days once the recovery change is complete.';
const deposit = {
  heading: 'Refundable deposit by account type',
  body: 'The mandatory deposit is separate from the account price and is due only after you receive the ID and password. Confirm the account type and total amount in writing before paying.',
  points: [
    DEPOSIT_SUMMARY,
    DEPOSIT_TIMING,
    'The deposit exists only for security and official banking record purposes: it records your purchase and your successful login. It is always returned.',
    'We return the deposit to the original payment source by default. If you request a different destination, manual processing can take up to 24 hours.',
  ],
};
const guarantee = {
  heading: 'Lifetime guarantee',
  body: 'Every account we sell carries a lifetime guarantee. The guarantee covers a ban, suspension or hack while you keep the account private and use it only on your own device. We will first try to recover the account. If we cannot recover it, we will refund the account price.',
  points: [
    'Sharing the account or password, reselling it or signing in on another person’s device ends this guarantee.',
    'Report a problem on WhatsApp at ' + STORE_SUPPORT_PHONE + ' with the listing ID, purchase date and transaction reference. Keep your password, OTP and recovery codes private.',
  ],
};
const sale = {
  heading: 'Final sales and exchanges',
  body: 'Once you buy an account, the purchase is final. A completed sale is not refunded if you change your mind, choose the wrong account, want an exchange or dislike features shown before purchase. A refund of the account price is possible only when there is a problem with the account itself, as covered by the lifetime guarantee. This does not affect the return of your deposit or your rights under applicable law.',
};
const reseller = {
  heading: 'Reseller and bulk accounts',
  body: 'Bulk purchases are available, and you can also work with us as a reseller. The one-time fee is ₹12,000, under which you receive ten accounts to sell. To register you must provide your Aadhar card, PAN card, bank passbook, three passport-size photographs, one live photo and a five-second video in which your eyes are clearly blinking. After we verify your details, you receive access to your reseller portal, from where you can sell your accounts. If any mistake or wrongdoing is found on your part, your portal will be suspended and legal action will be taken against you.',
};
const followUp = {
  heading: 'Support and complaints',
  body: 'Contact us on WhatsApp at ' + STORE_SUPPORT_PHONE + ' or email ' + STORE_SUPPORT_EMAIL + '. For a complaint, write to ' + STORE_GRIEVANCE_EMAIL + ' with your order reference, the issue and any earlier correspondence. Hide private details in screenshots.',
};
const request = {
  heading: 'What happens when you select Buy Now',
  body: 'Buy Now opens a form for your full name, email address, mobile number, street address, city or locality and PIN code. Continue to WhatsApp opens a draft with these details, the account UID or reference, listing details, price and page link. We receive your message only when you tap Send in WhatsApp.',
};
const payment = {
  heading: 'Payment and handover',
  body: 'The website does not take payments. All deals are completed on WhatsApp only. Payment of the account price comes before delivery. Once payment is confirmed, we send the account ID and password through WhatsApp. Check the number against the contact below and verify the recipient before sending money.',
};
export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'terms-conditions', title: 'Terms and Conditions', lastUpdated,
    summary: 'Nirmal Chhetri works in the ID selling department of Garena Official and personally sells every account listed on freefirestores.shop. Review these terms before using the website or agreeing to a purchase.',
    sections: [
      about, request, payment, guarantee, deposit, sale, reseller, office,
      {heading: 'Changes to these terms', body: 'We may update these terms. Check the date above and keep the terms and written confirmation for your purchase.'},
      followUp,
    ],
  },
  {
    id: 'privacy-policy', title: 'Privacy Policy', lastUpdated,
    summary: 'This policy explains what information you share with freefirestores.shop, how we use it and how to contact us about your data.',
    sections: [
      request,
      {heading: 'WhatsApp links and saved listings', body: 'WhatsApp receives the details in the link when you open it. The link can stay in your browser history. The storefront does not save the completed form. Saved listing IDs stay in your browser until you remove them or clear site data.'},
      {heading: 'How we use your information', body: 'We use your messages to respond to enquiries, confirm orders, deliver account details, record purchases and login confirmations, process deposit returns, verify reseller KYC documents, prevent fraud and review complaints.'},
      {heading: 'Payments and sharing', body: 'The website does not collect card or banking details. We do not sell or rent your data. We share information as needed for delivery, payment and refunds, reseller verification, fraud investigations or legal obligations. WhatsApp and payment providers handle data under their own privacy policies.'},
      {heading: 'Access and retention', body: 'Access to customer records is limited to ' + STORE_OWNER + ' and authorized staff. Contact us to request access, correction or deletion of your information. We may need to keep records required for purchase, banking or legal purposes.'},
      followUp,
    ],
  },
  {
    id: 'refund-policy', title: 'Refund Policy', lastUpdated,
    summary: 'The account price and the refundable deposit are separate. The rules for a final sale apply to the account price only.',
    sections: [
      sale, guarantee, deposit,
      {heading: 'If a refund is missing', body: 'Send the transaction reference, date and amount to support. If you include a receipt, hide your banking details. Never share an OTP or payment PIN or pay an extra fee to release a refund.'},
      followUp,
    ],
  },
  {
    id: 'delivery-policy', title: 'Shipping and Delivery Policy', lastUpdated,
    summary: 'Delivery means digital handover through WhatsApp. We do not ship physical products or charge shipping fees.',
    sections: [
      request, payment,
      {heading: 'When to expect delivery', body: 'Delivery typically takes a few minutes to a few hours after payment confirmation. Stay reachable on the agreed WhatsApp number. If we cannot reach you, delivery waits until you respond. If delivery is late, follow up in the same conversation with your order reference.'},
      {heading: 'Check your account', body: 'Sign in on your own device, confirm the UID and listed items and check all recovery settings. Report any difference immediately. Keep your personal passwords and verification codes private.'},
      deposit, guarantee, office, followUp,
    ],
  },
];
