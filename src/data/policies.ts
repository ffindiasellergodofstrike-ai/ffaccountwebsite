import type { PolicyDocument } from '../types';

export const STORE_DOMAIN = 'ffaccountwebsite.vercel.app';
export const STORE_URL = 'https://' + STORE_DOMAIN;
export const STORE_LEGAL_NAME = 'Free Fire Account Selling Department';
export const STORE_ADDRESS = 'Annaswamy Mudaliar Rd, Hermit Colony, Sivanchetti Gardens, Bengaluru, Karnataka 560042, India';
export const STORE_GSTIN = '22AEAGYR2486E1ZD';
export const STORE_SUPPORT_EMAIL = 'contactgarenaffmax@gmail.com';
export const STORE_SUPPORT_PHONE = '+91 97939 70031';

const DEPOSIT_TERMS = 'We manage escrow ourselves at no charge. A refundable ₹5,000 security deposit is due only after you receive the account ID and password. It is separate from the listed price.';
const DEPOSIT_RETURN = 'Once the sale is final, we automatically initiate a full refund of the deposit through the payment gateway. The money goes back to your original payment method. Processing time depends on the gateway and your bank.';
const REFUND_WINDOW = 'You can request a refund of the account price within 24 hours after the sale becomes final. After 24 hours, the account price is non-refundable unless required by law.';
const escrowTerms = {
  heading: 'Escrow and security deposit',
  body: DEPOSIT_TERMS + ' ' + DEPOSIT_RETURN,
};
const refundTerms = {
  heading: 'Account price refunds',
  body: REFUND_WINDOW + ' This deadline does not apply to the return of your deposit.',
};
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
      {heading: 'Buy Now', body: 'Submitting the form opens a WhatsApp link containing your name, email, mobile number, address, city, PIN code and the listing details. WhatsApp processes the link and it may appear in your browser history. The seller receives the message when you tap Send. This site does not save the form or process payments.'},
      {heading: 'Email enquiries', body: 'If you send an email, the seller receives your address, listing details and any information you include. This information helps the seller respond to your request and handle disputes. Do not send passwords, security codes or banking credentials.'},
      {heading: 'Your information', body: 'Contact '+STORE_SUPPORT_EMAIL+' to request access, correction or deletion of your information. Legal obligations may require retention of some records.'}
    ],
  },
  {
    id: 'terms-conditions', title: 'Terms & conditions', lastUpdated,
    summary: 'Review our free escrow service, deposit, refund deadline and account risks before paying.',
    sections: [
      {heading:'Account restrictions', body:'Garena prohibits trading accounts. An account may be banned or recovered by another person. This marketplace cannot guarantee continued access or override game rules.'},
      {heading:'Listings', body:'Screenshots and descriptions reflect the information provided for the listing. Confirm the current account ID, inventory, price and availability with the seller. A stock lot may include multiple accounts.'},
      escrowTerms,
      refundTerms,
      {heading:'Enquiries', body:'A WhatsApp or email enquiry does not create an order or take payment. Confirm any terms in writing. Do not impersonate another person or share private login information.'},
      {heading:'Consumer rights', body:'These terms do not limit rights that apply under consumer protection law.'}
    ],
  },
  {
    id: 'refund-policy', title: 'Refunds', lastUpdated,
    summary: 'The 24-hour refund deadline applies to the account price only. Your ₹5,000 security deposit is returned separately.',
    sections: [
      escrowTerms,
      {heading:'Payment gateways', body:'Depending on the transaction, we may use a payment gateway such as Cashfree Payments, Razorpay or Pine Labs. The gateway processes payments and refunds. We are responsible for managing escrow.'},
      {heading:'Before paying', body:'This website opens WhatsApp for enquiries and does not process payments. Verify the payment recipient and confirm the deposit terms and when the sale becomes final in writing. Never pay a fee or share a PIN or OTP to receive a refund.'},
      refundTerms,
      {heading:'Cancellations and refund requests', body:'To cancel an enquiry, request a refund or report a missing deposit return, contact the seller on WhatsApp or email '+STORE_SUPPORT_EMAIL+' with the listing ID and transaction date.'},
      {heading:'Payment disputes', body:'For missing delivery, duplicate payments or a listing mismatch, email '+STORE_SUPPORT_EMAIL+' with the listing ID, date, amount and a redacted receipt. Contact your payment provider promptly about unauthorized charges. Applicable consumer protections still apply.'}
    ],
  },
  {
    id: 'delivery-policy', title: 'Delivery', lastUpdated,
    summary: 'Account enquiries go directly to the seller.',
    sections: [
      {heading:'Confirm details', body:'Ask the seller to confirm availability, the included inventory and the proposed delivery method and timing. This website cannot transfer accounts or guarantee delivery.'},
      {heading:'Security deposit', body:DEPOSIT_TERMS},
      {heading:'Delays', body:'If you are waiting for a reply or delivery, follow up on the original message with the listing reference. Do not make duplicate payments.'}
    ],
  },
  {
    id: 'contact-support', title: 'Support', lastUpdated,
    summary: 'Email '+STORE_SUPPORT_EMAIL+' or call '+STORE_SUPPORT_PHONE+' for listing questions, complaints or privacy requests.',
    sections: [
      {heading:'Seller details', body:STORE_LEGAL_NAME+', '+STORE_ADDRESS+'. GSTIN '+STORE_GSTIN+'. Email '+STORE_SUPPORT_EMAIL+'. Phone and WhatsApp '+STORE_SUPPORT_PHONE+'.'},
      {heading:'Account enquiries', body:'Open a listing and choose Buy Now to enter your details and open WhatsApp. Review the message and tap Send to contact the seller. You can also send the account ID or page link directly to the address below.'},
      {heading:'Protect your information', body:'Never send passwords, one-time codes, payment PINs or full card numbers. Remove private details from any screenshots you send.'}
    ],
  },
];
