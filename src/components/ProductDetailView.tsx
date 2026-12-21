import { ArrowLeft, CirclePlay, ExternalLink, ShoppingBag } from 'lucide-react';
import { AccountPhotoGallery } from './AccountPhotoGallery';
import { price, SaveButton, Tier } from './HomeView';
import type { Account } from '../data/accountItems';

interface Props { item: Account; saved: boolean; toggle: (id: string) => void }

function cameFromHome() {
  try {
    const referrer = new URL(document.referrer);
    return referrer.origin === location.origin && referrer.pathname === '/';
  } catch {
    return false;
  }
}

export function ProductDetailView({item, saved, toggle}: Props) {
  return <main className="store-shell detail">
    <a className="checkout-back" href="/" onClick={e=>{
      if (!e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && cameFromHome() && history.length > 1) {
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
        {item.profileNote && <p>{item.profileNote}</p>}
        <div className="pair"><span>Listed price</span><b>{price(item.priceInr)}</b></div>
        <a className="action order" href={'/buy/' + item.id}><ShoppingBag size={19}/>Buy Now</a>
        <p>Send your purchase request on WhatsApp. Confirm the account and price before paying.</p>
      </section>
      <section className="panel inventory">
        <h2>{item.profiles ? 'Profiles in this lot' : 'Inventory Highlights'}</h2>
        {item.profiles && <>
          <p>Each row matches a gallery photo. Some UIDs appear more than once. These photos do not show clothing or bundle totals.</p>
          <div className="profile-scroll" tabIndex={0} role="region" aria-label="Stock lot profiles">
            <table>
              <thead><tr><th>Photo</th><th>UID</th><th>Level</th><th>Likes</th></tr></thead>
              <tbody>{item.profiles.map((profile, index) => <tr key={index}>
                <td><a href={item.imageGallery[index]} target="_blank" rel="noreferrer">#{index + 1}</a></td>
                <td>{profile.code ?? 'Unclear'}</td>
                <td>{profile.level}</td>
                <td>{profile.likes.toLocaleString('en-IN')}</td>
              </tr>)}</tbody>
            </table>
          </div>
        </>}
        {item.inventory.length > 0 && <dl className="metrics">
          {item.inventory.map(({label,value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>}
        {(item.profilePhoto || item.wardrobePhoto) && <div className="source-photos">
          {item.profilePhoto && <a href={item.profilePhoto} target="_blank" rel="noreferrer">Profile photo <ExternalLink size={14}/></a>}
          {item.wardrobePhoto && <a href={item.wardrobePhoto} target="_blank" rel="noreferrer">Wardrobe photo <ExternalLink size={14}/></a>}
        </div>}
        {item.highlights.length > 0 && <ul className="highlights">
          {item.highlights.map((value,i) => <li key={i}>{value}</li>)}
        </ul>}
        {!item.level ? <p>{item.description}</p> : <>
          {item.description !== item.highlights.join(' · ') && <details>
            <summary>More account details</summary><p>{item.description}</p>
          </details>}
          <p>Check the UID and all shown items at handover. If anything is missing, report it under our <a className="underline" href="/policy/account-guarantee">account guarantee</a>.</p>
        </>}
      </section>
    </div>
  </main>;
}
