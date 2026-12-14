import { PolicyDocument } from '../types';

export const STORE_DOMAIN = "ffaccountwebsite.vercel.app";
export const STORE_URL = 'https://ffaccountwebsite.vercel.app';
export const STORE_SUPPORT_EMAIL = 'support@kpindiashop.games';

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'independent-disclaimer',
    title: 'Independent Seller Disclaimer',
    summary:
      'Who operates Free Fire Account Market, how game names and marks are used, and what buyers should know about third-party game services and account transfers.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Independent storefront',
        body: 'Free Fire Account Market is an independent digital storefront. It is not owned, operated, sponsored, approved, or endorsed by Garena International, Free Fire, or their affiliates. A listing or reference to a game or item does not mean that the publisher is involved in the sale.',
      },
      {
        heading: '2. Names, marks and artwork',
        body: 'Game titles, character names, item names, currencies, logos, and other third-party marks belong to their respective owners. They are used on this storefront only to identify or describe the products being discussed. No ownership of those marks is claimed by Free Fire Account Market.',
      },
      {
        heading: '3. Third-party services and game rules',
        body: 'Purchases and delivery may depend on the game publisher, game servers, payment providers, redemption systems, or other third-party services. Their availability and decisions are outside the storefront’s control. Buyers are responsible for reviewing the applicable game rules before buying digital items or attempting to transfer an account.',
      },
      {
        heading: '4. Account and item risks',
        body: 'Digital items may be subject to account, region, eligibility, or redemption restrictions. A game publisher may change, restrict, or remove features under its own rules. Account sales or transfers may be restricted by a publisher’s terms and can carry a risk of loss of access. Free Fire Account Market does not guarantee that a publisher will approve a transfer or maintain a particular item or feature.',
      },
      {
        heading: '5. Store support',
        body: 'Questions about a Free Fire Account Market listing, payment, or order must be sent to support@kpindiashop.games. The game publisher cannot verify or resolve a payment made to this independent storefront.',
      },
    ],
  },
  {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    summary:
      'A detailed explanation of the player, contact, order, and browser information used to verify a UID, create checkout, provide support, and improve transaction safety.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Scope and who is responsible',
        body: 'This policy describes information handled when you browse Free Fire Account Market, verify a player UID, create a UPI checkout, or contact the store. For privacy questions or requests, email support@kpindiashop.games. This notice does not replace any rights you have under applicable data-protection or consumer law.',
      },
      {
        heading: '2. Information you provide',
        body: 'Depending on the feature you use, the storefront may process:',
        points: [
          'Checkout contact details: name, email address, and mobile number entered to create a UID-product checkout.',
          'Player and order details: the numeric UID you verify, profile information returned by the player service, selected product, order number, amount, and order status.',
          'Support information: the contents of your email and any order or payment reference you choose to provide.',
        ],
      },
      {
        heading: '3. Information handled by checkout and verification',
        body: 'When you request UID verification, the UID is sent to the configured player-profile service so the site can check the profile and India-region eligibility. When you create a checkout, the payment gateway receives the order details, the name, email, and mobile number you submitted, and the IP address available to the store server. Order details, including the IP address, are forwarded for the store’s private merchant Telegram order alert. Precise device location is optional and is sent only if you choose “Allow location & continue” and your browser grants the location request.',
        points: [
          'The site does not ask for or process your game-account password, UPI PIN, card PIN, or one-time banking password.',
          'If you opt in and your browser provides it, the location data includes latitude, longitude, and the device-reported accuracy. Location may be imprecise and is used for order support and security, not as proof of identity or eligibility.',
          'If you deny the browser request or choose “Continue without location”, no precise coordinates are included and checkout remains available. The IP address is still processed for the order and included in the private merchant alert.',
          'Do not send passwords, UPI PINs, full card details, or one-time codes to the store by email.',
          'Payment processing and bank settlement are handled by the relevant payment and banking providers under their own privacy and security terms.',
        ],
      },
      {
        heading: '4. Why information is used',
        body: 'Information is used only as needed to operate the storefront and handle requests, including to:',
        points: [
          'verify the player profile and show the verified UID and relevant profile details;',
          'create and identify a checkout, display its status, and prevent accidental duplicate payment attempts;',
          'confirm a payment, investigate an unmatched or duplicate transfer, and arrange or verify fulfillment;',
          'use the order IP address and any location you explicitly share to help review order security or investigate a support request;',
          'reply to customer-support, privacy, security, or payment questions; and',
          'protect the service, detect misuse, comply with legal obligations, and establish or respond to a claim.',
        ],
      },
      {
        heading: '5. Browser storage and cookies',
        body: 'The site uses browser storage to support its features. A player-verification cookie is HttpOnly and scoped to the API; in production it is marked Secure and it expires after eight hours. A checkout access reference and checkout status are kept in session storage in your browser. Clearing browser data, using another browser/device, or closing a browsing session may make saved information unavailable. Do not use shared devices for sensitive checkout activity.',
      },
      {
        heading: '6. Service providers, retention and security',
        body: 'Information may be processed by the storefront’s hosting provider, the configured player-profile gateway, the payment gateway, email providers, the messaging service used for private merchant Telegram order alerts, and authorized support personnel when needed to provide the service. These providers may process information under their own terms. The site keeps browser checkout access only in session storage; signed checkout access expires after seven days, and the player session expires after eight hours. Other order, support, IP, location, or provider records may be retained by the store or its providers for as long as needed for fulfillment, accounting, fraud prevention, legal obligations, and dispute resolution. No online transmission or storage method can be guaranteed completely secure.',
      },
      {
        heading: '7. Sharing and disclosures',
        body: 'The store does not sell personal information. Checkout details and the IP address are shared with the configured payment gateway and included in private merchant order-alert data. Precise location is included only when you opt in through the location prompt and your browser supplies coordinates. Information may also be shared with service providers involved in verification, support, messaging, or hosting, with authorized personnel who need it, or when disclosure is reasonably necessary to comply with law, protect users or the service, investigate suspected fraud, or resolve a payment dispute.',
      },
      {
        heading: '8. Your choices and requests',
        body: 'You may stop using the site, clear browser storage, or ask the store to access, correct, or delete information it can identify. Email support@kpindiashop.games from the address associated with the request and include an order number if relevant. The store may need to verify your identity and may retain records that are required for legal, accounting, security, or dispute purposes. Removing browser data does not delete records held by a payment provider or bank.',
      },
      {
        heading: '9. Children and changes to this notice',
        body: 'The storefront is not designed to collect children’s information deliberately. If you believe a child has submitted personal information, contact support so the request can be reviewed. This policy may be updated when site features or legal requirements change; the date above identifies the current published version.',
      },
    ],
  },
  {
    id: 'terms-conditions',
    title: 'Terms & Conditions',
    summary:
      'Detailed terms for browsing, UID verification, UPI checkout, product eligibility, account listings, fulfillment, cancellations, and customer responsibilities.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Agreement and use of the site',
        body: 'By browsing Free Fire Account Market or using a store feature, you agree to these Terms and the applicable Privacy, Refund, Delivery, and Support policies. If you do not agree, do not use the relevant feature. These terms apply to the relationship with Free Fire Account Market and do not change the terms imposed by a bank, payment provider, game publisher, or other third party.',
      },
      {
        heading: '2. Eligibility and authority',
        body: 'You must be legally able to make the transaction in your location. If you are not old enough to make it independently, use the site only with permission and supervision from a parent or legal guardian. You must provide accurate contact and order information and use a payment method you are authorized to use.',
      },
      {
        heading: '3. Products, listings and availability',
        body: 'The catalog describes digital products such as Diamonds, Passes, Rare Bundles, and Emotes. Product details, included quantities, delivery method, region, and eligibility are shown on the relevant product page and may differ by item. A displayed price or product page is not confirmation that stock or third-party services will remain available.',
        points: [
          'Rare Account availability links open an email inquiry. Sending an inquiry is not a completed purchase, does not reserve an account, and does not authorize a payment.',
          'Rare Account listings created through the site are stored only in the browser that created them. They are not shared inventory, a verified offer, or evidence that an account is available for sale.',
          'The store may correct an obvious listing, availability, or technical error before accepting or fulfilling an order. If payment has already been confirmed, the Refund Policy applies.',
        ],
      },
      {
        heading: '4. UID verification and region',
        body: 'UID products require a player UID that the configured profile service can verify for the India region. Check the displayed nickname and UID yourself before paying. Verification confirms the profile information returned by that service at that time; it does not guarantee a product’s eligibility, bonus, delivery, or future availability.',
      },
      {
        heading: '5. Checkout, price and payment status',
        body: 'The current online checkout accepts one eligible UID product per order. The product page shows its listed price. The checkout screen shows the exact payable amount, which may include a disclosed ₹0.01–₹0.99 adjustment. Pay only the exact amount shown, using the payment method presented. A generated order or QR is not proof of payment. An order is treated as paid only when the payment status is confirmed by the payment gateway; a review or pending status is not confirmation.',
        points: [
          'The QR is time-limited (up to five minutes). Do not pay using an expired QR or pay again while an earlier payment is pending, under review, or not yet matched.',
          'Before the order is created, you may choose to share your device-provided precise location. Your browser will request permission. If you deny that request or choose to continue without location, checkout still proceeds and no coordinates are sent. The IP address available to the server is included in order metadata and the private merchant Telegram alert whether or not you share location.',
          'Keep the order number and bank/UPI reference for support. Never give the store your UPI PIN, account password, or one-time banking code.',
          'The store may pause fulfillment while a payment, duplicate transfer, or security concern is reviewed.',
        ],
      },
      {
        heading: '6. Buyer responsibility and digital-product limitations',
        body: 'You are responsible for checking the selected product, displayed price, verified UID, nickname, region, and any eligibility requirements before payment. Digital items, passes, redeem codes, or account features may be restricted by game rules, region, account status, or third-party service availability. The store cannot promise a publisher will maintain a feature, accept a code, or permit an account transfer.',
      },
      {
        heading: '7. Account transfers and publisher terms',
        body: 'The storefront is independent and cannot change or waive a game publisher’s terms. Account transfers may be prohibited or restricted by those terms and may result in loss of access or other publisher action. Review the applicable rules and ask questions before making any separate account-purchase arrangement. Never provide login credentials through this website’s UID checkout.',
      },
      {
        heading: '8. Acceptable use',
        body: 'Do not use the site to submit false contact or UID information, attempt unauthorized payments, interfere with service operation, misuse another person’s personal information, or knowingly submit fabricated payment evidence. The store may restrict access or preserve relevant records when reasonably necessary to protect users, investigate abuse, or comply with law. This does not limit either party’s legal rights.',
      },
      {
        heading: '9. Third-party services and service interruptions',
        body: 'The site relies on hosting, profile, payment, banking, email, and game services operated by others. Those services may be delayed or unavailable. The store will make reasonable efforts to address an affected order, but cannot control third-party systems or guarantee uninterrupted access.',
      },
      {
        heading: '10. Changes, law and contact',
        body: 'These terms may be updated when the service or applicable requirements change. The version published when you place an order will generally apply to that order, except where a change is required by law or agreed with you. Applicable law governs these terms, subject to mandatory consumer rights and the jurisdiction of competent courts. Contact support@kpindiashop.games with questions or concerns.',
      },
    ],
  },
  {
    id: 'refund-policy',
    title: 'Refund & Cancellation Policy',
    summary:
      'How to stop an unpaid checkout, report a payment issue, request a correction, and seek a refund when an order is not fulfilled or a payment was duplicated.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Before you pay',
        body: 'Review the product, exact payable amount, verified UID, and displayed nickname before paying. You can leave an unpaid checkout without sending payment; the QR expires after up to five minutes. If you do not want to continue, do not scan or pay the QR. An unpaid QR expiring does not itself create a refund because no payment has been received.',
      },
      {
        heading: '2. Payment pending, under review, or QR expired',
        body: 'A pending or under-review order is not a failed payment and is not confirmation that the store received funds. Do not pay a second time while the first transfer is being checked. If your bank shows a debit but the store checkout does not show confirmed, contact support@kpindiashop.games with the order number and transaction reference. Do not send a UPI PIN, password, or one-time code.',
      },
      {
        heading: '3. When to request a cancellation',
        body: 'If payment has not been made, simply do not pay the QR. If you have paid and want to stop an order, contact support immediately with the order number and explain the situation. The store will check payment and fulfillment status. A cancellation can be completed only if the payment and fulfillment state allow it; once a digital product has been successfully delivered or redeemed, it may not be possible to reverse it.',
      },
      {
        heading: '4. Cases reviewed for refund or other remedy',
        body: 'Contact the store promptly if any of the following occurs. The store will verify the payment and order records and explain the available remedy, which may include fulfillment, correction where possible, cancellation, or refund as required by applicable law:',
        points: [
          'A payment is confirmed but the store cannot provide the purchased product.',
          'The delivered product materially differs from the order or a fulfillment failure is attributable to the store.',
          'The same order was charged more than once and the duplicate payment is verified.',
          'The payment is debited by your bank but the order remains unconfirmed or cannot be matched.',
        ],
      },
      {
        heading: '5. UID mistakes and successful digital delivery',
        body: 'Contact support immediately if you notice a UID or product mistake, especially before fulfillment begins. A correction may not be possible after the order is submitted to a game or third-party service. If a product was successfully delivered to the verified UID you selected, or a code was already redeemed, it generally cannot be recalled or transferred simply because the UID was entered incorrectly or you changed your mind. If the store sent the product to a different UID or delivered the wrong item, report it so the store can investigate. This section does not remove any non-waivable rights under applicable law.',
      },
      {
        heading: '6. Rare Account inquiries and arrangements',
        body: 'The Rare Account “Buy Now” link on this site opens an availability email; the site does not take payment for that inquiry or reserve the listing. Do not pay based only on a browser-created listing or an unconfirmed email. If the store separately confirms availability and offers a payment arrangement, request the item details, total price, delivery process, and cancellation/refund terms in writing before paying. A refund request for such an arrangement will be assessed against the written offer, payment evidence, fulfillment status, and applicable law.',
      },
      {
        heading: '7. How to submit a claim',
        body: 'Email support@kpindiashop.games with the subject “Refund / Payment issue” and include the order number, product, amount, payment date, transaction reference (UTR/RRN if available), and a short description of the issue. Include only information needed to identify the transaction. Never include your UPI PIN, full card number, password, or one-time code. If the payment was unauthorized, contact your bank or payment provider immediately as well.',
      },
      {
        heading: '8. Review and refund processing',
        body: 'The store may ask for reasonable evidence to verify an order or payment and will use the gateway and bank records where available. If a refund is approved, it will normally be sent to the original payment source where the provider supports that route. The time for funds to appear depends on the payment provider and bank; support will communicate the applicable status or next step. No fixed processing or bank-settlement time is promised by this policy.',
      },
      {
        heading: '9. Disputes and legal rights',
        body: 'The store will review genuine payment disputes using available order and fulfillment records. Please contact the store if you believe an order is incorrect so the issue can be investigated. Nothing in this policy limits rights or remedies that cannot legally be excluded.',
      },
    ],
  },
  {
    id: 'delivery-policy',
    title: 'Delivery & Order Fulfillment Policy',
    summary:
      'What happens after checkout, how UID products and other listings are fulfilled, and what to do if a confirmed order is delayed or cannot be completed.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. When fulfillment begins',
        body: 'The payment screen confirms payment status, not delivery completion. Fulfillment can begin only after the payment gateway confirms the order and the required product, UID, and eligibility checks are complete. A pending, expired, failed, or under-review order must not be treated as paid or delivered.',
      },
      {
        heading: '2. UID products: Diamonds and Passes',
        body: 'Eligible UID products are intended for the India-region player profile verified during checkout. Check the UID and nickname shown on the product page before paying. Diamonds, membership passes, and Level Up products may have separate game-side eligibility, account, or activation requirements. Any delivery estimate shown on a product or category page is an estimate, not a guaranteed completion time.',
      },
      {
        heading: '3. Rare Bundles and Emotes',
        body: 'The listing describes the intended delivery method, such as a redeem code or game gift. Actual fulfillment depends on product availability, the applicable game feature, region, and third-party service operation. Read the listing and any written order confirmation before paying. Contact support if a confirmed order has not been fulfilled or the provided code or item does not work as described.',
      },
      {
        heading: '4. Rare Account listings',
        body: 'Open a Rare Account listing and use Check availability to email the store about that account. Do not send money or login credentials until the seller has confirmed availability and provided the terms in writing. Account transfers may be restricted by game-publisher rules and carry a risk of loss of access.',
      },
      {
        heading: '5. Delays, outages and unsuccessful fulfillment',
        body: 'Player-profile, payment, banking, game, redemption, or hosting services may be delayed or unavailable. The store may pause an order while it checks payment, UID eligibility, a duplicate transfer, or a third-party service issue. If the store cannot fulfill a confirmed order, contact support; the store will investigate and apply the Refund & Cancellation Policy and any applicable legal requirements.',
      },
      {
        heading: '6. Checking your order and contacting support',
        body: 'Keep your order number and check the checkout status before retrying payment. For a confirmed payment with no delivery, email support@kpindiashop.games with the order number, verified UID where relevant, product name, and transaction reference. Do not send account passwords, UPI PINs, or one-time banking codes.',
      },
      {
        heading: '7. Delivery completion',
        body: 'A digital order is considered fulfilled when the ordered item has been successfully credited, activated, dispatched, or otherwise made available through the method stated for that product, subject to any product-specific written confirmation. A successful payment receipt alone means only that payment was confirmed; it does not by itself prove fulfillment.',
      },
    ],
  },
  {
    id: 'contact-support',
    title: 'Customer Support & Complaints',
    summary:
      'Official contact details, what to include with a support request, how payment and privacy complaints are handled, and how to keep your account and payment information safe.',
    lastUpdated: 'December 2026',
    sections: [
      {
        heading: '1. Official support channel',
        body: 'For questions about Free Fire Account Market, an order, a payment, a listing, privacy, or a security concern, email support@kpindiashop.games. Treat this as the official store support address. Verify the sender before replying to any message that claims to represent the store.',
      },
      {
        heading: '2. Details that help us investigate',
        body: 'Use a clear subject such as “Order status”, “Refund / Payment issue”, “UID correction”, “Privacy request”, or “Complaint / Grievance”. Include the order number if one exists, the product name, the email used at checkout, the relevant UID (for UID products), payment date and amount, and the UPI/bank transaction reference if applicable. Share only information needed to investigate the request.',
      },
      {
        heading: '3. Information never to share',
        body: 'Free Fire Account Market does not need your UPI PIN, bank password, card PIN, one-time banking code, or game-account password to find an order. Do not email these details or send them to anyone claiming they are required for a refund or delivery. If you have disclosed them, contact your bank or game-account provider immediately.',
      },
      {
        heading: '4. Complaints and escalation',
        body: 'If you are dissatisfied with a response, reply to the same email thread with “Complaint / Grievance” in the subject and explain what outcome you are requesting. The support team will review the order, payment, and relevant correspondence and respond as soon as reasonably practicable. Response and resolution times may depend on banks, gateways, or other third parties; no fixed response-time guarantee is made here.',
      },
      {
        heading: '5. Unauthorized payment, fraud, or privacy concern',
        body: 'For a payment you do not recognize, contact your bank or payment provider immediately and then email support@kpindiashop.games with the order reference if available. For a privacy or account-security concern, use the subject “Security / Privacy”. Do not include passwords, PINs, or one-time codes in the message.',
      },
    ],
  },
];
