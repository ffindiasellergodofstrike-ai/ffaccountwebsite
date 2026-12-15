export interface PolicySection {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

export const STORE_SUPPORT = {
  email: 'support@kpindiashop.games',
  hours: 'Daily, 8:00 AM – 11:30 PM IST',
  whatsappNumber: '919999999999',
  storeUrl: 'https://ffaccountwebsite.vercel.app',
  serverName: 'India Server',
};

export const STORE_POLICIES: PolicySection[] = [
  {
    id: 'disclaimer',
    title: 'Independent Seller Disclaimer',
    summary:
      'Free Fire Account Market operates as an independent listing storefront for pre-owned India-server game accounts.',
    points: [
      'This storefront is not affiliated with, endorsed by, or sponsored by Garena International or Free Fire.',
      'All game screenshots, inventory counts, and level badges reflect the account state captured at listing time.',
      'Prospective buyers should review publisher terms and all provided screenshots or clips before completing an enquiry.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    summary:
      'Browsing listings requires no account registration, and enquiry details are not stored on our servers.',
    points: [
      'Saved listings are kept locally in your browser using localStorage and can be cleared at any time.',
      'Details entered on the /buy/<listing-id> enquiry page are formatted locally into a WhatsApp message for your review.',
      'No personal contact form data is persisted in a storefront database.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    summary:
      'Listings are offered on a single-buyer, first-confirmed basis subject to live availability verification.',
    points: [
      'Submitting a WhatsApp enquiry does not lock an account until availability and handover terms are confirmed by the desk.',
      'Prices are listed in Indian Rupees (INR) and cover the documented account profile and inventory.',
      'Accounts are listed strictly for the India server unless explicitly stated otherwise on the listing page.',
    ],
  },
  {
    id: 'refund',
    title: 'Refund & Cancellation Policy',
    summary:
      'The storefront does not collect online payments directly; all terms are confirmed prior to handover.',
    points: [
      'Enquiries may be cancelled at no cost at any point before account credentials and recovery access are transferred.',
      'Once credentials, bind recovery, and full control have been handed over and verified by the buyer, transfers are final.',
      'Any discrepancy between the verified listing media and delivered account must be reported immediately via the Support Desk.',
    ],
  },
  {
    id: 'handover',
    title: 'Delivery & Account Handover Policy',
    summary:
      'Seller account handover is coordinated directly after confirming inventory details and bind type.',
    points: [
      'Account login method, bind status, and security recovery steps are shared during the guided WhatsApp handover.',
      'Buyers are advised to update passwords, recovery email/phone, and two-factor settings immediately during handover.',
      'For verification questions or urgent disputes, contact support@kpindiashop.games during support hours.',
    ],
  },
];
