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

// No policy pages are currently published.
export const POLICY_DOCUMENTS: PolicyDocument[] = [];
