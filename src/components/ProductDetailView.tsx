import { StoreLink } from './StoreLink';
import { ArrowLeft, ArrowRight, CheckCircle2, Gem, Mail, Package } from 'lucide-react';
import type { CategoryId, ShopItem } from '../types';
import type { CheckoutAccess, VerifiedPlayer } from '../paymentTypes';
import { CATEGORIES } from '../data/catalog';
import { STORE_SUPPORT_EMAIL } from '../data/policies';
import { AccountPhotoGallery } from './AccountPhotoGallery';
import { CustomerCheckoutForm } from './CustomerCheckoutForm';
import { DiamondBreakdown } from './DiamondBreakdown';

interface Props {
  item: ShopItem;
  player: VerifiedPlayer | null;
  onBackToCategory?: (id: CategoryId) => void;
  onCheckout: (order: CheckoutAccess) => void;
}

export function ProductDetailView({ item, player, onBackToCategory, onCheckout }: Props) {
  const category = CATEGORIES.find(entry => entry.id === item.categoryId);
  const account = item.categoryId === 'rare-accounts';
  const rareBundle = item.categoryId === 'rare-bundles';
  const cleanPackage = item.requiresUid || item.categoryId === 'diamonds' || item.categoryId === 'passes';
  const passReward = item.categoryId === 'passes'
    ? item.specs.find(spec => ['Total Yield', 'Total Diamonds', 'Instant Diamonds'].includes(spec.label))
    : undefined;
  const price = '₹' + item.priceInr.toLocaleString('en-IN');
  const accountEmail = 'mailto:' + STORE_SUPPORT_EMAIL + '?subject=' + encodeURIComponent('Availability request: ' + item.name)
    + '&body=' + encodeURIComponent(`Hello Free Fire Account Market, please confirm availability for ${item.name} (${item.id}), listed at ${price}.`);

  return (
    <main id="main-content" className="store-shell max-w-screen-lg py-7 sm:py-11">
      <StoreLink className="checkout-back" href={`/shop/${item.categoryId}`}
        onNavigate={onBackToCategory && (() => onBackToCategory(item.categoryId))}>
        <ArrowLeft size={17} aria-hidden="true" /> {category?.shortLabel ?? 'Back to products'}
      </StoreLink>

      <header className="checkout-heading">
        <h1>{account ? item.name : 'Checkout'}</h1>
        <p>{account ? item.subtitle : 'Review your order and complete your payment.'}</p>
      </header>

      <div className="single-checkout-grid">
        <div className="min-w-0 space-y-4">
          {(!cleanPackage || rareBundle) && Boolean(item.imageGallery?.length || item.imageUrl) && (
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              {item.imageGallery?.length ? (
                <AccountPhotoGallery key={item.id} photos={item.imageGallery} name={item.name} labels={item.imageLabels} />
              ) : (
                <img src={item.imageUrl} alt={item.name} className="emote-art emote-detail-art" decoding="async" />
              )}
            </div>
          )}

          <section className="checkout-section checkout-package-summary" aria-label={account ? 'Account details' : 'Selected package'}>
            {account && <h2><Package size={19} aria-hidden="true" /> Account details</h2>}
            {item.requiresUid && <div className="checkout-package-head"><div className="checkout-package-art">{item.diamondPack || item.imageUrl ? <img src={item.diamondPack ? '/assets/store/diamond-package.webp' : item.imageUrl} alt=""/> : <Package size={28}/>}</div><div className="checkout-package-copy"><h3>{item.name}</h3><p>{item.subtitle}</p></div><strong>{price}</strong></div>}
            {item.diamondPack && <>
              <DiamondBreakdown pack={item.diamondPack} />
              <p className="mt-3 text-sm text-muted">The bonus applies to an eligible first top-up.</p>
            </>}
            {passReward && (
              <div className="checkout-reward">
                <Gem className="shrink-0 text-accent" size={23} aria-hidden="true" />
                <div><p>{passReward.value}</p><span>{passReward.label}</span></div>
              </div>
            )}
            {!item.diamondPack && !passReward && <p className="text-sm leading-relaxed text-muted">{item.description}</p>}
            {!item.diamondPack && item.specs.length > 0 && (
              <dl className="checkout-detail-list">
                {item.specs.filter(spec => spec !== passReward).map(spec => (
                  <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
                ))}
              </dl>
            )}
          </section>
          {player && item.requiresUid && <section className="checkout-section checkout-recipient" aria-label="Delivery account"><dl className="checkout-recipient-facts"><div><dt>Nickname</dt><dd>{player.nickname}</dd></div><div><dt>Player UID</dt><dd>{player.uid}</dd></div></dl><p className="checkout-recipient-note"><CheckCircle2 size={16}/><span>{item.categoryId==='diamonds'?'Diamonds will be transferred to this UID after successful payment.':item.categoryId==='passes'?'Your selected pass will be activated for this UID after successful payment, subject to eligibility.':'Your selected item will be fulfilled for this UID after successful payment, according to the package delivery method.'} Please confirm your UID before paying.</span></p></section>}
        </div>

        <section className="checkout-section checkout-purchase" aria-label={account ? 'Availability request' : 'Contact details and payment'}>
          <div className="checkout-price">
            <div>
              <p className="text-xs text-muted">1 × {item.name}</p>
              <p className="font-bold">{item.requiresUid ? "Package price" : "Total to pay"}</p>
            </div>
            <div className="text-right">
              <p className="checkout-price-value">{price}</p>
              {item.originalPriceInr && <p className="text-xs text-muted line-through">₹{item.originalPriceInr.toLocaleString('en-IN')}</p>}
            </div>
          </div>
          {item.requiresUid && player ? (
            <><p className="checkout-payable-notice">Final payable amount: ₹{(item.priceInr+0.01).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}–₹{(item.priceInr+0.99).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2})}. The exact total will appear on the payment screen.</p><CustomerCheckoutForm itemId={item.id} uid={player.uid} onCheckout={onCheckout} /></>
          ) : account && (
            <div className="space-y-3">
              <p className="text-sm text-muted">Confirm the availability of this account with the store by email.</p>
              <a className="store-button store-button-primary w-full" href={accountEmail}>
                <Mail size={17} aria-hidden="true" /> Check availability <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
