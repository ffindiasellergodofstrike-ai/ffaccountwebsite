import { ArrowLeft, ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import { DEPOSIT_INR, STORE_WHATSAPP } from '../data/policies';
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
          <p className="mt-3 text-sm leading-relaxed text-muted">Separate refundable deposit · <strong>{price(DEPOSIT_INR)}</strong><br/>Due only after you receive the account ID and password. We start the return when the sale is final.</p>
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
            pattern="(?:\+91[ ]?|0)?[6-9](?:[ ]?[0-9]){9}" title="Enter an Indian mobile number with 10 digits, optionally starting with +91"/></label>
        </div>
        <label>Address<input name="address" autoComplete="street-address" required maxLength={180} pattern=".*\S.*" placeholder="House, street and area"/></label>
        <div className="contacts">
          <label>City / locality<input name="city" autoComplete="address-level2" required maxLength={70} pattern=".*\S.*"/></label>
          <label>PIN code<input name="pin" inputMode="numeric" autoComplete="postal-code" required maxLength={6} pattern="[1-9][0-9]{5}" title="Enter a six-digit Indian PIN code"/></label>
        </div>
        <p>Review the message in WhatsApp and tap Send to share your details with the seller. No payment is taken here.</p>
        <p>Transferring an account can lead to permanent loss of access. Review the <a className="underline" href="/policy/terms-conditions" target="_blank" rel="noopener">transfer terms</a>, <a className="underline" href="/policy/refund-policy" target="_blank" rel="noopener">payment and refund terms</a> and <a className="underline" href="/policy/account-guarantee" target="_blank" rel="noopener">account guarantee</a> before paying. Sales are final for changes of mind.</p>
        <button type="submit" className="action order"><MessageCircle size={19}/>Continue to WhatsApp <ArrowRight size={16}/></button>
      </form>
    </div>
  </main>;
}
