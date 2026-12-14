import { api, clientIp, HttpError, jsonBody } from '../server/http.ts';
import { digest, playerSession, readSigned, sign } from '../server/session.ts';
import type { ShopItem } from '../src/types.ts';
import type { CheckoutOrder, VerifiedPlayer, ReceiptProduct } from '../src/paymentTypes.ts';
import { receiptPlayer, receiptProduct, receiptSnapshot, type ReceiptSnapshot } from '../server/payment-receipt.ts';

// This storefront lists accounts only. Keep the gateway available for legacy order status.
const uidProducts = new Map<string, ShopItem>();
const orderPattern = /^ORDNUM\d{20}$/;
const tokenPattern = /^[a-f0-9]{64}$/;
type OrderAccess = { orderId: string; gatewayToken: string; checkoutKey: string; amount: string; player?: ReceiptSnapshot; product?: ReceiptProduct };
type CustomerLocation = { latitude: number; longitude: number; accuracy: number };

export function customerLocation(value: unknown): CustomerLocation | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const location = value as Record<string, unknown>;
  const { latitude, longitude, accuracy } = location;
  if (typeof latitude !== 'number' || !Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
      typeof longitude !== 'number' || !Number.isFinite(longitude) || longitude < -180 || longitude > 180 ||
      typeof accuracy !== 'number' || !Number.isFinite(accuracy) || accuracy <= 0 || accuracy > 100_000) {
    return undefined;
  }
  return { latitude, longitude, accuracy };
}

function singleCheckoutItem(value: unknown) {
  if (!Array.isArray(value) || value.length !== 1 || value[0]?.quantity !== 1) {
    throw new HttpError(400, 'Buy one package at a time.');
  }
  const item = uidProducts.get(value[0].id);
  if (!item) throw new HttpError(400, 'This package is unavailable for UPI checkout.');
  return { id: item.id, quantity: 1, name: item.name, unitPaise: item.priceInr * 100 };
}

function contactDetails(body: Record<string, unknown>) {
  const string = (key: string) => typeof body[key] === 'string' ? body[key].trim() : '';
  const customerName = string('name');
  const customerEmail = string('email');
  const phone = string('phone').replace(/[ ()-]/g, '');
  if (!customerName || customerName.length > 100 || /[\u0000-\u001f\u007f]/.test(customerName)) {
    throw new HttpError(400, 'Enter the name for this order.');
  }
  if (customerEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    throw new HttpError(400, 'Enter a valid email address.');
  }
  if (!/^(?:\+91)?[6-9]\d{9}$/.test(phone)) throw new HttpError(400, 'Enter a valid Indian mobile number.');
  return { customerName, customerEmail, customerPhone: phone.startsWith('+91') ? phone : '+91' + phone };
}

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
    if (response.status === 409 && op === 'create') throw new HttpError(409, 'Payments are busy for this package. Please retry shortly.');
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
  const item = data.shopOrder.items?.length === 1 ? data.shopOrder.items[0] : undefined;
  const product = status==='confirmed' ? access.product ?? receiptProduct(uidProducts.get(item?.id),item?.name) : undefined;
  const player = status==='confirmed' ? receiptPlayer(data.shopOrder.uid,access.player,current) : undefined;
  return { orderId: access.orderId, total: data.payableAmount, status,
    ...(item && uidProducts.has(item.id) ? { itemId: item.id, itemName: item.name } : {}),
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
  if (body.action === 'create') {
    if (!uidProducts.size) throw new HttpError(410, 'This market accepts account enquiries by email only.');
    const session = playerSession(req);
    if (!session) throw new HttpError(401, 'Verify your Player UID before checking out.');
    if (body.uid !== session.player.uid) throw new HttpError(409, 'The verified Player UID changed. Check the player shown on this package before paying.');
    const item = singleCheckoutItem(body.items);
    const items = [item];
    const customer = contactDetails(body);
    const attempt = body.attempt;
    const startedAt = body.startedAt;
    if (typeof attempt !== 'string' || !/^[a-f0-9-]{36}$/.test(attempt) ||
        typeof startedAt !== 'number' || !Number.isSafeInteger(startedAt) ||
        startedAt > Date.now() + 120_000 || startedAt < Date.now() - 86_400_000) {
      throw new HttpError(400, 'Start a fresh checkout and retry.');
    }
    const cartKey = digest('checkout', JSON.stringify([session.nonce, attempt, startedAt, items, customer]));
    const idKey = digest('order-number', JSON.stringify([session.nonce, attempt, startedAt]));
    const date = new Date(startedAt + 330 * 60_000).toISOString().slice(0, 10).replaceAll('-', '');
    const digits = (BigInt('0x' + idKey.slice(0, 20)) % 1_000_000_000_000n).toString().padStart(12, '0');
    const orderId = 'ORDNUM' + date + digits;
    const paise = item.unitPaise;
    if (!Number.isSafeInteger(paise) || paise < 100 || paise > 10_000_000) throw new HttpError(400, 'The order total is outside the supported UPI range.');
    const amount = (paise / 100).toFixed(2);
    const locationConsent = body.locationConsent === true;
    const location = locationConsent ? customerLocation(body.customerLocation) : undefined;
    const data = await gateway('create', {}, { orderId, amount, ...customer, allowAdjustment: true,
      shopOrder: {
        checkoutKey: cartKey,
        uid: session.player.uid,
        items,
        customerIp: clientIp(req),
        customerLocationConsent: locationConsent,
        ...(location ? { customerLocation: location } : {}),
      } });
    const payable=typeof data.payableAmount==='string'&&/^\d{1,6}\.\d{2}$/.test(data.payableAmount)?Math.round(Number(data.payableAmount)*100):NaN;
    if (data.orderId !== orderId || data.baseAmount!==amount || !Number.isSafeInteger(payable)||payable<paise+1||payable>paise+99||
        data.shopOrder?.checkoutKey !== cartKey || !tokenPattern.test(data.paymentToken)) {
      throw new HttpError(502, 'The gateway could not create a matching checkout.');
    }
    const access = sign<OrderAccess>('payment', { orderId, gatewayToken: data.paymentToken, checkoutKey: cartKey, amount:data.payableAmount, player:receiptSnapshot(session.player), product:receiptProduct(uidProducts.get(item.id),item.name) }, 7 * 86_400);
    return { orderId, access };
  }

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
