import { api, HttpError, jsonBody } from '../server/http.ts';
import { playerSession, readSigned } from '../server/session.ts';
import type { CheckoutOrder, ReceiptProduct, VerifiedPlayer } from '../src/paymentTypes.ts';
import { receiptPlayer, type ReceiptSnapshot } from '../server/payment-receipt.ts';

// This storefront lists accounts only. Keep the gateway available for legacy order status.
const orderPattern = /^ORDNUM\d{20}$/;
const tokenPattern = /^[a-f0-9]{64}$/;
type OrderAccess = { orderId: string; gatewayToken: string; checkoutKey: string; amount: string; player?: ReceiptSnapshot; product?: ReceiptProduct };

async function gateway(op: string, params: Record<string, string> = {}, body?: object) {
  let url: URL;
  try {
    url = new URL('/api/gateway', process.env.UPI_GATEWAY_ORIGIN);
    if (url.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && url.hostname === '127.0.0.1')) throw new Error();
    if (url.username || url.password) throw new Error();
  } catch {
    throw new HttpError(503, 'UPI checkout is temporarily unavailable.');
  }
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (op !== 'status') {
    const key = process.env.SHOP_MERCHANT_API_KEY;
    if (!key || key.length < 32) throw new HttpError(503, 'UPI checkout is temporarily unavailable.');
    headers.Authorization = 'Bearer ' + key;
  }
  if (body) headers['Content-Type'] = 'application/json';
  url.search = new URLSearchParams({ op, ...params }).toString();
  let response: Response;
  try {
    response = await fetch(url, { method: body ? 'POST' : 'GET', headers, body: body ? JSON.stringify(body) : undefined,
      redirect: 'error', signal: AbortSignal.timeout(12_000) });
  } catch {
    throw new HttpError(502, 'The UPI gateway could not be reached. Please retry.');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    if (response.status === 409 && op === 'shop-cancel') throw new HttpError(409, 'A payment may already be in progress. Do not pay again. Contact support if you have already paid.');
    if (response.status === 429) throw new HttpError(429, 'Too many requests. Please retry shortly.');
    throw new HttpError(502, 'The UPI gateway could not complete this request. Please retry.');
  }
  return data;
}

function validatedOrder(access: OrderAccess, data: any, current?: VerifiedPlayer): CheckoutOrder {
  if (data.orderId !== access.orderId || data.payableAmount !== access.amount ||
      data.shopOrder?.checkoutKey !== access.checkoutKey || !Number.isSafeInteger(data.expiresAt)) {
    throw new HttpError(502, 'The payment details did not match this order. Contact support.');
  }
  const status = data.status === 'notification_matched' || (data.status === 'pending' && data.creditPendingAt) ? 'review' : data.status;
  if (!['pending', 'confirmed', 'expired', 'review', 'failed', 'cancelled'].includes(status)) {
    throw new HttpError(502, 'The gateway returned an unknown payment status.');
  }
  if (status === 'confirmed' && (!data.bankReference || !['iphone_sms','iphone_vyapar_sms','bank_feed','manual_bank_review'].includes(data.confirmationSource))) {
    throw new HttpError(502, 'Payment confirmation is awaiting bank verification.');
  }
  const product = status==='confirmed' ? access.product : undefined;
  const player = status==='confirmed' ? receiptPlayer(data.shopOrder.uid,access.player,current) : undefined;
  return { orderId: access.orderId, total: data.payableAmount, status,
    expiresAt: data.expiresAt, serverTime: Number.isSafeInteger(data.serverTime) ? data.serverTime : Date.now(),
    ...(product ? {receiptProduct:product} : {}), ...(player ? {receiptPlayer:player} : {}) };
}
async function currentOrder(access: OrderAccess, withQr: boolean, current?: VerifiedPlayer): Promise<CheckoutOrder> {
  const data=await gateway('merchant-status',{orderId:access.orderId});
  const order=validatedOrder(access,data,current);
  if (withQr && order.status === 'pending' && order.expiresAt>order.serverTime) {
    const qr = await gateway('status', { token: access.gatewayToken, qr: '1' });
    if (qr.orderId !== order.orderId || qr.payableAmount !== order.total) {
      throw new HttpError(502, 'The QR did not match your order.');
    }
    if (qr.status !== 'pending' || order.expiresAt<=Date.now()) return currentOrder(access, false,current);
    if (typeof qr.qr !== 'string' || !/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(qr.qr) ||
        typeof qr.upiUri !== 'string' || !qr.upiUri.startsWith('upi://pay?')) {
      throw new HttpError(502, 'The gateway did not return a valid UPI QR.');
    }
    const uri = new URL(qr.upiUri);
    if (uri.searchParams.get('tn') !== order.orderId || uri.searchParams.get('am') !== order.total ||
        uri.searchParams.get('cu') !== 'INR' || !uri.searchParams.get('pa')) {
      throw new HttpError(502, 'The QR reference or amount did not match your order.');
    }
    return {...order, qr:qr.qr, upiUri:qr.upiUri, merchantName:qr.merchantName};
  }
  return order;
}

export default api(async req => {
  if (req.method !== 'POST') throw new HttpError(405, 'Method not allowed.');
  const body = await jsonBody(req);
  if (body.action === 'create') throw new HttpError(410, 'Use the purchase page to send an account enquiry on WhatsApp.');
  if (body.action !== 'status' && body.action !== 'cancel') throw new HttpError(400, 'Unknown checkout action.');
  const stored = readSigned<OrderAccess>('payment', body.access);
  if (!stored || !orderPattern.test(stored.orderId) || !tokenPattern.test(stored.gatewayToken)) {
    throw new HttpError(404, 'This checkout link is unavailable in this browser.');
  }
  if (body.action === 'status') return currentOrder(stored, body.qr === true,playerSession(req)?.player);
  // Cancellation's authenticated response is authoritative; avoid a second round trip.
  const data=await gateway('shop-cancel',{}, {orderId:stored.orderId,checkoutKey:stored.checkoutKey});
  return validatedOrder(stored,data,playerSession(req)?.player);
});
