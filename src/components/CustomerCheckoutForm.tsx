import { useState, useRef, useEffect, type FormEvent } from 'react';
import { ArrowRight, LoaderCircle, MapPin } from 'lucide-react';
import type { CheckoutAccess } from '../paymentTypes';
import { cancelPayment, shopApi } from '../utils/paymentApi';

interface Props { itemId: string; uid: string; onCheckout: (order: CheckoutAccess) => void; }

interface CheckoutSubmission {
  fields: {
    name: string;
    email: string;
    phone: string;
    uid: string;
    items: { id: string; quantity: number }[];
  };
  attempt: string;
  startedAt: number;
}

interface CustomerLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}

function LocationConsentDialog({
  requestingLocation,
  onAllow,
  onContinueWithoutLocation,
}: {
  requestingLocation: boolean;
  onAllow: () => void;
  onContinueWithoutLocation: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="uid-dialog store-dialog"
      aria-labelledby="location-consent-title"
      onCancel={event => {
        event.preventDefault();
        onContinueWithoutLocation();
      }}
    >
      <div className="uid-dialog-inner">
        <header className="uid-header">
          <span className="uid-header-icon"><MapPin size={21} aria-hidden="true" /></span>
          <div>
            <h2 id="location-consent-title">Optional location sharing</h2>
            <p>Your choice is optional</p>
          </div>
          <span aria-hidden="true" />
        </header>
        <div className="space-y-3">
          <p className="text-sm leading-relaxed text-muted">
            If you choose “Allow location”, your browser will ask to share your device’s precise location for this order.
            If allowed, the coordinates and accuracy provided by your device will be included with the order details sent
            to our payment gateway and private Telegram order alert. You can deny the browser request or continue
            without sharing location; checkout will still proceed.
          </p>
          <p className="text-sm leading-relaxed text-muted">
            To create and protect your order, our hosting and payment services process your IP address. It will also be
            included in the order details sent to the private merchant alert, even if you continue without location.
            See our <a className="text-accent underline" href="/policy/privacy-policy">Privacy Policy</a>.
          </p>
          <button className="store-button store-button-primary w-full" type="button" onClick={onAllow} disabled={requestingLocation}>
            {requestingLocation ? 'Waiting for browser permission…' : 'Allow location & continue'}
          </button>
          <button className="store-button w-full" type="button" onClick={onContinueWithoutLocation} autoFocus>
            Continue without location
          </button>
        </div>
      </div>
    </dialog>
  );
}

export function CustomerCheckoutForm({ itemId, uid, onCheckout }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pendingCheckout, setPendingCheckout] = useState<CheckoutSubmission | null>(null);
  const [requestingLocation, setRequestingLocation] = useState(false);
  const mounted=useRef(true);
  const submitting=useRef(false);
  const locationRequest=useRef(0);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;locationRequest.current++;};},[]);
  const previous = useRef<{ key: string; attempt: string; startedAt: number } | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current || pendingCheckout) return;
    const form = new FormData(event.currentTarget);
    const items = [{ id: itemId, quantity: 1 }];
    const fields = { name: String(form.get('name')).trim(), email: String(form.get('email')).trim(), phone: String(form.get('phone')).trim(), uid, items };
    const key = JSON.stringify(fields);
    if (!previous.current || previous.current.key !== key) previous.current = { key, attempt: crypto.randomUUID(), startedAt: Date.now() };
    const { attempt, startedAt } = previous.current;
    setPendingCheckout({ fields, attempt, startedAt });
    setError('');
  }

  async function createCheckout(submission: CheckoutSubmission, location?: CustomerLocation) {
    if (submitting.current) return;
    submitting.current=true;
    locationRequest.current++;
    setRequestingLocation(false);
    setPendingCheckout(null);
    setLoading(true);
    setError('');
    try {
      const result = await shopApi<CheckoutAccess>('checkout', {
        action: 'create',
        ...submission.fields,
        attempt: submission.attempt,
        startedAt: submission.startedAt,
        locationConsent: Boolean(location),
        ...(location ? { customerLocation: location } : {}),
      });
      if(mounted.current)onCheckout(result);
      else void cancelPayment(result.access).catch(()=>{});
    } catch (cause) {
      if(mounted.current)setError(cause instanceof Error ? cause.message : 'Checkout could not be created.');
    } finally {
      submitting.current=false;
      if(mounted.current)setLoading(false);
    }
  }

  function allowLocationAndContinue() {
    if (!pendingCheckout || requestingLocation) return;
    const submission = pendingCheckout;
    if (!navigator.geolocation) {
      void createCheckout(submission);
      return;
    }

    const requestId = ++locationRequest.current;
    setRequestingLocation(true);
    try {
      navigator.geolocation.getCurrentPosition(
        position => {
          if (locationRequest.current !== requestId) return;
          void createCheckout(submission, {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
          });
        },
        () => {
          if (locationRequest.current !== requestId) return;
          void createCheckout(submission);
        },
        { enableHighAccuracy: true, timeout: 10_000, maximumAge: 0 },
      );
    } catch {
      void createCheckout(submission);
    }
  }

  function continueWithoutLocation() {
    if (pendingCheckout) void createCheckout(pendingCheckout);
  }

  return (
    <>
      <form className="space-y-3" onSubmit={submit}>
        <h2 className="text-lg font-bold">Contact details</h2>
        <label className="block text-xs font-semibold">
          Full name <input className="checkout-input mt-1" name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label className="block text-xs font-semibold">
          Mobile number <input className="checkout-input mt-1" name="phone" inputMode="tel" type="tel" autoComplete="tel" maxLength={20} placeholder="+91 98765 43210" required />
        </label>
        <label className="block text-xs font-semibold">
          Email address <input className="checkout-input mt-1" name="email" type="email" autoComplete="email" maxLength={254} required />
        </label>
        <p className="text-xs leading-relaxed text-muted">Your contact details are used for payment, order fulfilment and private merchant order notifications.</p>
        {error && <p className="rounded-lg bg-red-50 p-2.5 text-xs text-red-800" role="alert">{error}</p>}
        <button className="store-button store-button-primary w-full" type="submit" disabled={loading || Boolean(pendingCheckout)}>
          {loading ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
          {loading ? 'Preparing your payment…' : 'Proceed to payment'}
        </button>
      </form>
      {pendingCheckout && (
        <LocationConsentDialog
          requestingLocation={requestingLocation}
          onAllow={allowLocationAndContinue}
          onContinueWithoutLocation={continueWithoutLocation}
        />
      )}
    </>
  );
}
