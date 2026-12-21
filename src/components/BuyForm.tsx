import { ArrowLeft, ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { DEPOSIT_SUMMARY, DEPOSIT_TIMING, STORE_WHATSAPP } from '../data/policies';
import type { Account } from '../data/accountItems';
import { price, Tier } from './HomeView';

export function BuyForm({item}: {item: Account}) {
  const ref = item.code ? 'UID ' + item.code : 'Ref ' + item.reference.toUpperCase();
  const productPath = '/product/' + item.id;

  return <main className="store-shell detail buy-page">
    <a className="checkout-back" href={productPath}><ArrowLeft size={17}/>Back to account</a>
    <h1>Purchase request</h1>
    <div className="buy-grid">
      <section className="panel order-review" aria-label="Selected account">
        {item.thumbnailUrl && <img src={item.thumbnailUrl} alt="" width="360" height="203"/>}
        <div className="review-body">
          <div className="pair">
            <span className="review-label"><ShoppingBag size={16}/>Your selection</span>
            <Tier name={item.rarityLabel}/>
          </div>
          <h2>{item.level ? 'Level ' + item.level + ' account' : 'Account stock lot'}</h2>
          <p>{ref} · {item.region}</p>
          <div className="pair review-price"><span>Listed price</span><b>{price(item.priceInr)}</b></div>
          <p><strong>Separate refundable deposit</strong> · {DEPOSIT_SUMMARY}</p>
          <p>This deposit is required only after you receive the ID and password. {DEPOSIT_TIMING}</p>
          <p><a href="/faq#risk">Account transfer risks</a> · <a href="/policy/refund-policy">Refund policy</a></p>
          <p className="mt-2 text-sm">✅ Lifetime guarantee on every account — if it is banned, suspended or hacked while kept private on your own device, we recover it or refund the price.</p>
        </div>
      </section>
      <form className="panel buyer" method="post" onSubmit={event => {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = new FormData(form);
        const get = (key: string) => String(fields.get(key) ?? '').trim();
        const text = [
          'Hello sir, I want to purchase this account.',
          [ref, item.subtitle, price(item.priceInr)].join(' · '),
          new URL(productPath, window.location.origin).href,
          '', 'Here are my details.',
          'Name: ' + get('name'), 'Email: ' + get('email'), 'Mobile: ' + get('mobile'),
          'Address: ' + get('address'), 'City / locality: ' + get('city'),
          'PIN code: ' + get('pin'), '', 'I am ready for payment.',
        ].join('\n');
        const url = new URL(STORE_WHATSAPP);
        url.searchParams.set('text', text);
        window.location.assign(url.href);
      }}>
        <h2>Your details</h2>
        <label>Full name<input name="name" autoComplete="name" required maxLength={80} pattern=".*\S.*"/></label>
        <div className="contacts contact-fields">
          <label>Email address<input name="email" type="email" autoComplete="email" maxLength={120} required/></label>
          <label>Mobile number<input name="mobile" type="tel" autoComplete="tel" inputMode="tel" required
            pattern="(?:\+91[ ]?|0)?[6-9](?:[ ]?[9-9]){9}" title="Enter an Indian mobile number with 10 digits, optionally starting with +91"/></label>
        </div>
        <label>Address<input name="address" autoComplete="street-address" required maxLength={180} pattern=".*\S.*" placeholder="House, street and area"/></label>
        <div className="contacts">
          <label>City / locality<input name="city" autoComplete="address-level2" required maxLength={70} pattern=".*\S.*"/></label>
          <label>PIN code<input name="pin" inputMode="numeric" autoComplete="postal-code" required maxLength={6} pattern="[1-9][0-9]{5}" title="Enter a six-digit Indian PIN code"/></label>
        </div>
        <button type="submit" className="action order"><MessageCircle size={19}/>Continue to WhatsApp <ArrowRight size={16}/></button>
      </form>
    </div>
  </main>;
}
