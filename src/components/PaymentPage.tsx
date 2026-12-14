import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, Clock3, Copy, LoaderCircle, ShieldCheck } from 'lucide-react';
import type { CheckoutOrder } from '../paymentTypes';
import { STORE_SUPPORT_EMAIL } from '../data/policies';
import { fetchPayment, paymentAccess } from '../utils/paymentApi';
import { UpiApps } from './UpiApps';
import { PaymentReceipt } from './PaymentReceipt';
import {mergeOrder,readOrderStatus,isClosed,blocksPayableQr} from '../utils/checkoutLifecycle';

interface Props {
  orderId: string;
  onBack: (itemId?: string) => void;
  onCancelled: (id:string,itemId?: string) => void;
  cancelling: boolean;
  externalOrder?: CheckoutOrder;
  onRetry: (itemId?: string) => void;
  onStatus: (id:string,status: CheckoutOrder['status']) => void;
}

export function PaymentPage({ orderId, onBack, onRetry, onStatus, onCancelled, cancelling, externalOrder }: Props) {
  const access = paymentAccess(orderId);
  const [order, setOrder] = useState<CheckoutOrder>();
  const latest=useRef<CheckoutOrder|undefined>(undefined);
  const [qrReady,setQrReady]=useState(false);
  const storedStatus=readOrderStatus(sessionStorage,orderId);
  function accept(current:CheckoutOrder){
    if(current.orderId!==orderId)return;
    if(current.status==='pending'&&blocksPayableQr(readOrderStatus(sessionStorage,orderId))){setQrReady(false);return;}
    const next=mergeOrder(latest.current,current);latest.current=next;
    onStatus(orderId,next.status);setOrder(next);
    setQrReady(next.status==='pending'&&Boolean(next.qr&&next.upiUri));
  }
  const [now, setNow] = useState(Date.now());
  const [clockOffset, setClockOffset] = useState(0);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const cancelled = order?.status === 'cancelled';
  useEffect(()=>{if(order?.status==='cancelled')onCancelled(orderId,order.itemId);},[order?.status,order?.itemId,onCancelled]);
  useEffect(()=>{if(externalOrder?.orderId===orderId)accept(externalOrder);},[externalOrder,orderId]);
  const confirmed = order?.status === 'confirmed';
  const remaining = order ? Math.max(0, Math.min(300, Math.ceil((order.expiresAt - now - clockOffset) / 1000))) : 0;
  const expired = order?.status === 'expired' || (order?.status === 'pending' && remaining === 0);

  useEffect(() => {
    if (!access || cancelling || latest.current?.status==='confirmed'||latest.current?.status==='cancelled') return;
    const controller = new AbortController();
    let busy = false;
    let settled = false;
    // The server's QR action already checks authenticated order status first.
    // Known terminal/review orders must use status-only requests.
    let withQr = storedStatus==='pending'&&!latest.current?.qr;
    let nextPollAt = 0;
    let errors = 0;

    async function check(force = false) {
      if (controller.signal.aborted || busy || settled || (!force && Date.now() < nextPollAt)) return;
      busy = true;
      const startedAt = Date.now();
      try {
        let current = await fetchPayment(access!, withQr, controller.signal);
        if(!controller.signal.aborted&&current.status==='pending'&&!withQr&&!latest.current?.qr&&!isClosed(storedStatus)&&storedStatus!=='review'){
          current=await fetchPayment(access!,true,controller.signal);
        }
        if (controller.signal.aborted) return;
        errors = 0;
        setError('');
        setClockOffset(current.serverTime - Date.now());
        // Never reopen a terminal order, even if an older response arrives late.
        if(current.status==='pending'&&blocksPayableQr(readOrderStatus(sessionStorage,orderId))){
          setError('Unable to confirm this order status. Please contact support.');setQrReady(false);settled=true;window.clearInterval(polling);window.clearInterval(clock);return;
        }
        accept(current);
        const next=latest.current!;
        settled=next.status==='confirmed'||next.status==='failed'||next.status==='cancelled';
        if(settled){window.clearInterval(polling);window.clearInterval(clock);return;}
        withQr=next.status==='pending'&&!next.qr;
        nextPollAt=next.status==='pending'?0:startedAt+12000;
      } catch (cause) {
        if (controller.signal.aborted) return;
        setQrReady(false);
        setError(cause instanceof Error ? cause.message : 'Payment status is unavailable.');
        nextPollAt = startedAt + Math.min(12000, 3000 * ++errors);
      } finally {
        busy = false;
      }
    }

    const polling = window.setInterval(() => { void check(); }, 3000);
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    const onVisible = () => { if (document.visibilityState === 'visible'&&!settled){setQrReady(false);void check(true);} };
    const onPageShow=(event:PageTransitionEvent)=>{if(event.persisted&&!settled){setQrReady(false);void check(true);}};
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow',onPageShow);
    void check();
    return () => {
      controller.abort();
      window.clearInterval(polling);
      window.clearInterval(clock);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('pageshow',onPageShow);
    };
  }, [access,cancelling]);

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(orderId);
      setFeedback('Order number copied.');
    } catch {
      setFeedback('Select and copy the order number shown above.');
    }
  }

  const failed = !access || order?.status === 'failed' || (!order && Boolean(error));
  const title = confirmed ? 'Payment successful' : expired ? 'QR expired' : failed ? 'Payment status unavailable' : order?.status === 'review' ? 'Payment under review' : 'Payment';
  const Icon = confirmed ? CheckCircle2 : expired ? Clock3 : AlertCircle;
  const showHeader=confirmed||expired||failed;
  if(cancelled)return null;

  return (
    <main id="main-content" className="store-shell py-8 sm:py-12">
      <div className="mx-auto max-w-lg">
        <button type="button" onClick={()=>onBack(order?.itemId)} className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-muted">
          <ArrowLeft size={17} aria-hidden="true" /> Back to shop
        </button>
        <section className={confirmed?"payment-card payment-receipt-card":"payment-card"} aria-labelledby="payment-title">
          {showHeader ? <header className="payment-card-header">
            <span className="payment-mark" data-success={confirmed || undefined}><Icon size={25} aria-hidden="true" /></span>
            <div>
              <h1 id="payment-title" className={confirmed?"receipt-heading":"text-3xl leading-tight font-extrabold"}>{title}</h1>
              {!confirmed&&<p className="text-sm text-muted">Free Fire Account Market secure checkout</p>}
            </div>
          </header> : <h1 id="payment-title" className="sr-only">Payment</h1>}

          <div className="payment-content space-y-4 px-5 py-6 sm:px-7">
            {confirmed ? (
              order&&<PaymentReceipt order={order} onCopy={()=>void copyOrder()}/>
            ) : expired ? (
              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-muted">The payment window has ended. If you already paid, contact support before starting a new payment.</p>
                <button type="button" className="store-button store-button-primary" onClick={() => onRetry(order?.itemId)}>Buy Now</button>
              </div>
            ) : failed ? (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
                {access ? error || 'The gateway reported a failed payment.' : 'This browser does not have the checkout reference. Contact support with your order number.'}
              </p>
            ) : order?.status === 'review' ? (
              <p className="text-sm text-muted">Your payment is being checked. Please do not pay again.</p>
            ) : !cancelling && qrReady && !error && order?.status==='pending' && order.qr && order.upiUri ? (
              <div className="space-y-4 text-center">
                <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-sm font-bold text-accent-soft">
                  <Clock3 size={16} aria-hidden="true" /> {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')} remaining
                </p>
                <div className="payment-qr">
                  <img src={order.qr} alt="Scan to pay the exact order amount" width={280} height={280} />
                </div>
                <p className="payment-recipient-copy">Scan with any UPI{order.merchantName ? ` and confirm the recipient is ${order.merchantName}` : ' and verify the recipient in your payment app'}.</p>
                <UpiApps uri={order.upiUri}/>
                <p className="payment-exact-total">Pay exactly ₹{Number(order.total).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}</p>
                <p className="text-xs text-muted" role="status">Waiting for payment confirmation…</p>
              </div>
            ) : (
              <p className="flex items-center gap-2 text-sm text-muted" role="status">
                <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> {cancelling?'Closing payment…':'Checking payment status…'}
              </p>
            )}

            {!confirmed&&<dl className="payment-summary">
              <div>
                <dt>Order number</dt>
                <dd className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono">{orderId}</span>
                  <button type="button" onClick={copyOrder} className="rounded p-1.5 text-accent" aria-label="Copy order number"><Copy size={15} /></button>
                </dd>
              </div>
              {order?.itemName && <div><dt>Package</dt><dd>{order.itemName}</dd></div>}
              {order && <div><dt>{confirmed ? 'Amount paid' : 'Amount'}</dt><dd className="text-xl">₹{Number(order.total).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</dd></div>}
            </dl>}

            {feedback && <p className="text-sm text-muted" role="status">{feedback}</p>}
            {error && order && !confirmed && !failed && <p className="text-sm text-accent-soft" role="status">{error}</p>}

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs text-muted">
              <a className="font-semibold text-accent" href={`mailto:${STORE_SUPPORT_EMAIL}?subject=${encodeURIComponent(orderId)}`}>Contact support</a>
              <span className="inline-flex items-center gap-1"><ShieldCheck size={14} aria-hidden="true" /> {confirmed ? 'Bank-verified payment' : 'UPI checkout'}</span>
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}
