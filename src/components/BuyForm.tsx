import { useRef } from 'react';
import { ArrowRight, MessageCircle, ShoppingBag, X } from 'lucide-react';
import type { Account } from '../data/accountItems';
import { DEPOSIT_TERMS } from '../data/policies';
import { price } from './HomeView';

export function BuyForm({item}: {item: Account}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ref = item.code ? 'UID ' + item.code : 'Ref ' + item.reference.toUpperCase();
  return <>
    <button className="action order" type="button" aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}><ShoppingBag size={19}/>Buy Now</button>
    <dialog className="filters buyer" ref={dialog} aria-labelledby="buyer-title">
      <form method="dialog" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = new FormData(form);
        const get = (key: string) => String(fields.get(key) ?? '').trim();
        const text = [
          'Hello sir, I want to purchase this account.',
          [ref, item.subtitle, price(item.priceInr)].join(' · '),
          new URL('/product/' + item.id, window.location.origin).href,
          '', 'Here are my details.',
          'Name: ' + get('name'), 'Email: ' + get('email'), 'Mobile: ' + get('mobile'),
          'Address: ' + get('address'), 'City / locality: ' + get('city'),
          'PIN code: ' + get('pin'), '', 'Please confirm the escrow provider, deposit return and refund terms in writing.',
        ].join('\n');
        const url = new URL('https://wa.me/919793970031');
        url.searchParams.set('text', text);
        window.location.assign(url.href);
      }}>
        <div className="pair">
          <h2 id="buyer-title">Your details</h2>
          <button type="button" aria-label="Close form" onClick={() => dialog.current?.close()}><X/></button>
        </div>
        <div className="pair summary"><span>{ref}</span><b>{price(item.priceInr)}</b></div>
        <p>{DEPOSIT_TERMS} <a className="underline" href="/policy/refund-policy" target="_blank" rel="noopener noreferrer">Escrow and 24-hour refund policy (opens in a new tab)</a></p>
        <label>Full name<input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*"/></label>
        <div className="contacts contact-fields">
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength={120} required/></label>
          <label>Mobile number<input name="mobile" type="tel" autoComplete="tel" inputMode="tel" required
            pattern="(?:\+91[ ]?|0)?[6-9](?:[ ]?[0-9]){9}" title="Enter an Indian mobile number with 10 digits, optionally starting with +91"/></label>
        </div>
        <label>Address<input name="address" autoComplete="street-address" required maxLength={180} pattern=".*\S.*" placeholder="House, street and area"/></label>
        <div className="contacts">
          <label>City / locality<input name="city" autoComplete="address-level2" required maxLength={70} pattern=".*\S.*"/></label>
          <label>PIN code<input name="pin" inputMode="numeric" autoComplete="postal-code" required maxLength={6} pattern="[1-9][0-9]{5}" title="Enter a six-digit Indian PIN code"/></label>
        </div>
        <p>Buy Now opens WhatsApp with these details. Review the message and tap Send to share it with the seller. No payment is taken here.</p>
        <button type="submit" className="action order"><MessageCircle size={19}/>Buy Now <ArrowRight size={16}/></button>
      </form>
    </dialog>
  </>;
}
