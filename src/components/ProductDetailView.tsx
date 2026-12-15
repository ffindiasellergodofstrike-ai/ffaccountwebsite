import { ArrowLeft, CirclePlay, Mail, ShieldAlert } from 'lucide-react';
import { AccountPhotoGallery } from './AccountPhotoGallery';
import { price, SaveButton, Tier } from './HomeView';
import type { Account } from '../data/accountItems';
import { STORE_SUPPORT_EMAIL } from '../data/policies';

interface Props { item: Account; saved: boolean; toggle: (id: string) => void }

export function ProductDetailView({item, saved, toggle}: Props) {
  const link = 'mailto:' + STORE_SUPPORT_EMAIL + '?subject=' + encodeURIComponent('Availability request for ' + item.name)
    + '&body=' + encodeURIComponent(`Hello Free Fire Account Market, is ${item.name} (${item.id}) still available at ${price(item.priceInr)}? Please confirm the inventory and terms.`);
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
        {item.videoUrl?.startsWith('/assets/store/account-videos/') ? (
          <video
            controls playsInline preload="metadata"
            aria-label={'Account video for ' + item.name}
            className={'aspect-video w-full rounded-2xl bg-black' + (item.imageGallery.length ? ' mt-4' : '')}
            src={item.videoUrl}
          >
            <a href={item.videoUrl}>Open account video</a>
          </video>
        ) : item.videoUrl && <a href={item.videoUrl} target="_blank" rel="noreferrer"
          className={item.imageGallery.length ? 'checkout-back mt-4' : 'flex aspect-video flex-col items-center justify-center gap-3 rounded-2xl bg-ink text-white font-bold'}>
          <CirclePlay size={item.imageGallery.length ? 20 : 50}/>Watch account video
        </a>}
        <section className="panel mt-5">
          <h2>Inventory highlights</h2>
          {item.highlights.length ? <ul className="highlights">
            {item.highlights.map((value,i) => <li key={i}>{value}</li>)}
          </ul> : <p>Confirm which accounts are included with the seller.</p>}
          <p>{item.description}</p>
        </section>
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
        <a className="action" href={link}><Mail size={18}/>Check availability</a>
        <p>This opens an email to <a href={'mailto:'+STORE_SUPPORT_EMAIL}>{STORE_SUPPORT_EMAIL}</a>. Confirm the details with the seller before paying.</p>
        <p className="notice"><ShieldAlert size={18}/>Garena prohibits account trading. You could lose access to the account or face a ban.</p>
      </section>
    </div>
  </main>;
}
