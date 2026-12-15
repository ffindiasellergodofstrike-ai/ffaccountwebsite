import { ArrowLeft, CirclePlay, ExternalLink, ShieldAlert } from 'lucide-react';
import { AccountPhotoGallery } from './AccountPhotoGallery';
import { price, SaveButton, Tier } from './HomeView';
import type { Account } from '../data/accountItems';
import { DEPOSIT_TERMS } from '../data/policies';
import { BuyForm } from './BuyForm';

interface Props { item: Account; saved: boolean; toggle: (id: string) => void }

export function ProductDetailView({item, saved, toggle}: Props) {
  return <main className="store-shell detail">
    <a className="checkout-back" href="/" onClick={e=>{
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && document.referrer && new URL(document.referrer).origin === location.origin && new URL(document.referrer).pathname === '/' && history.length > 1) {
        e.preventDefault();
        history.back();
      }
    }}><ArrowLeft size={17}/>Back to accounts</a>
    <div className="detail-grid">
      <div className="min-w-0">
        {item.imageGallery.length > 0 && <AccountPhotoGallery key={item.id} photos={item.imageGallery} name={item.name}/>}
        {item.videoUrl && <a className={'watch' + (item.imageGallery.length ? '' : ' video-only')}
          href={'/watch.html?id='+item.reference} target="_blank" rel="noopener noreferrer">
          <CirclePlay size={22}/>Watch Video<ExternalLink size={16}/>
        </a>}
      </div>
      <section className="panel purchase">
        <div className="pair">
          <Tier name={item.rarityLabel}/>
          <SaveButton item={item} active={saved} toggle={toggle}/>
        </div>
        <h1>{item.level ? 'Level '+item.level+' account' : 'Account stock lot'}</h1>
        <dl>
          {item.specs.map(({label,value})=><div key={label} className="pair"><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        <div className="pair"><span>Listed price</span><b>{price(item.priceInr)}</b></div>
        <p>{DEPOSIT_TERMS} <a className="underline" href="/policy/refund-policy">Escrow and 24-hour refund policy</a></p>
        <BuyForm item={item}/>
        <p>Confirm the account, price and escrow terms before paying.</p>
        <p className="notice"><ShieldAlert size={18}/>Garena prohibits account trading. You could lose access to the account or face a ban.</p>
      </section>
      <section className="panel inventory">
        <h2>Inventory Highlights</h2>
        {item.inventory.length > 0 && <dl className="metrics">
          {item.inventory.map(({label,value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}
        {item.highlights.length > 0 && <ul className="highlights">
          {item.highlights.map((value,i) => <li key={i}>{value}</li>)}
        </ul>}
        {!item.level ? <p>{item.description}</p> : <>
          {item.description !== item.highlights.join(' · ') && <details>
            <summary>More account details</summary><p>{item.description}</p>
          </details>}
          <p>Figures reflect the listing photos and video where available. Balances and inventory can change.</p>
        </>}
      </section>
    </div>
  </main>;
}
