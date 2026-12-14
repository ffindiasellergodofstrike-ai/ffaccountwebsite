import type { CheckoutAccess, CheckoutOrder, FullPlayerProfile, VerifiedPlayer } from '../paymentTypes';

export async function shopApi<T>(route: 'player' | 'checkout', body?: object, method?: 'DELETE', signal?: AbortSignal): Promise<T> {
  const response = await fetch('/api/' + route, {
    method: method ?? (body ? 'POST' : 'GET'),
    headers: body ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: signal ?? AbortSignal.timeout(24_000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) throw new Error(data?.error || 'The store service is unavailable. Please try again.');
  return data as T;
}

export const clearPlayer = () => shopApi<{ player: null }>('player', undefined, 'DELETE');
export const getPlayer = () => shopApi<{ player: VerifiedPlayer | null }>('player', undefined, undefined, AbortSignal.timeout(4500));
export const verifyPlayer = (uid: string, signal: AbortSignal) =>
  shopApi<{ player: VerifiedPlayer }>('player', { uid }, undefined, AbortSignal.any([signal, AbortSignal.timeout(20_000)]));

export function saveCheckout(order: CheckoutAccess) {
  sessionStorage.setItem('kp-checkout:' + order.orderId, order.access);
}

export function paymentAccess(orderId: string) {
  try{return sessionStorage.getItem('kp-checkout:' + orderId);}catch{return null;}
}

export const fetchPayment = (access: string, qr: boolean, signal: AbortSignal) =>
  shopApi<CheckoutOrder>('checkout', { action: 'status', access, qr }, undefined, AbortSignal.any([signal, AbortSignal.timeout(14_000)]));

export const cancelPayment = (access: string) => shopApi<CheckoutOrder>('checkout', {action:'cancel', access}, undefined, AbortSignal.timeout(14_000));

export async function getFullPlayer(signal:AbortSignal):Promise<FullPlayerProfile>{const r=await fetch('/api/player?details=1',{headers:{Accept:'application/json'},cache:'no-store',signal:AbortSignal.any([signal,AbortSignal.timeout(20_000)])});const d=await r.json().catch(()=>null);if(!r.ok||!Array.isArray(d?.sections))throw new Error(d?.error||'Unable to load player details.');return d as FullPlayerProfile;}
