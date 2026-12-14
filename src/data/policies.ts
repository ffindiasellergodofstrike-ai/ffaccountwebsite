import type { PolicyDocument } from '../types';

export const STORE_DOMAIN = 'ffaccountwebsite.vercel.app';
export const STORE_URL = 'https://' + STORE_DOMAIN;
export const STORE_SUPPORT_EMAIL = 'support@kpindiashop.games';

const lastUpdated = 'December 2026';
export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'independent-disclaimer', title: 'Disclaimer', lastUpdated,
    summary: 'Free Fire Account Market operates independently of Garena.',
    sections: [
      {heading: 'Ownership', body: 'Garena does not operate, approve or sponsor this marketplace. Game names, screenshots and marks belong to their respective owners.'},
      {heading: 'Account trading', body: 'Garena prohibits buying, selling and transferring accounts. You risk suspension, loss of funds or loss of access. A listing does not establish ownership.'}
    ],
  },
  {
    id: 'privacy-policy', title: 'Privacy', lastUpdated,
    summary: 'You can browse the listings without registering or providing login details.',
    sections: [
      {heading: 'Browsing and saved accounts', body: 'Saved listing IDs stay in your browser until you remove them or clear site data. Searches and filters appear in the page URL and may appear in browser history and hosting logs. Our hosting provider may process your IP address and request information to serve the website.'},
      {heading: 'Email enquiries', body: 'If you send an email, the seller receives your address, listing details and any information you include. This information helps the seller respond to your request and handle disputes. Do not send passwords, security codes or banking credentials.'},
      {heading: 'Your information', body: 'Contact '+STORE_SUPPORT_EMAIL+' to request access, correction or deletion of your information. Legal obligations may require retention of some records.'}
    ],
  },
  {
    id: 'terms-conditions', title: 'Terms & conditions', lastUpdated,
    summary: 'Review the risks and listing details before contacting the seller.',
    sections: [
      {heading:'Account restrictions', body:'Garena prohibits trading accounts. An account may be banned or recovered by another person. This marketplace cannot guarantee continued access or override game rules.'},
      {heading:'Listings', body:'Screenshots and descriptions reflect the information provided for the listing. Confirm the current account ID, inventory, price and availability with the seller. A stock lot may include multiple accounts.'},
      {heading:'Enquiries', body:'An email enquiry does not create an order or take payment. Confirm any terms in writing. Do not impersonate another person or share private login information.'},
      {heading:'Consumer rights', body:'These terms do not limit rights that apply under consumer protection law.'}
    ],
  },
  {
    id: 'refund-policy', title: 'Refunds', lastUpdated,
    summary: 'The account catalog does not collect payments.',
    sections: [
      {heading:'Cancellation', body:'An availability request is free. To withdraw a request, reply to the seller by email. Check the seller’s cancellation and refund terms before making any payment.'},
      {heading:'Payment disputes', body:'For missing delivery, duplicate payments or a listing mismatch, email '+STORE_SUPPORT_EMAIL+' with the listing ID, date, amount and a redacted receipt. Contact your payment provider promptly about unauthorized charges. Applicable consumer protections still apply.'}
    ],
  },
  {
    id: 'delivery-policy', title: 'Delivery', lastUpdated,
    summary: 'Account enquiries go directly to the seller.',
    sections: [
      {heading:'Confirm details', body:'Ask the seller to confirm availability, the included inventory and the proposed delivery method and timing. This website cannot transfer accounts or guarantee delivery.'},
      {heading:'Delays', body:'If you are waiting for a reply or delivery, follow up on the original email with the listing reference. Do not make duplicate payments.'}
    ],
  },
  {
    id: 'contact-support', title: 'Support', lastUpdated,
    summary: 'Email '+STORE_SUPPORT_EMAIL+' for listing questions, complaints or privacy requests.',
    sections: [
      {heading:'Account enquiries', body:'Open a listing and choose Check availability to start an email with the account details. You can also send the account ID or page link directly to the address below.'},
      {heading:'Protect your information', body:'Never send passwords, one-time codes, payment PINs or full card numbers. Remove private details from any screenshots you send.'}
    ],
  },
];
