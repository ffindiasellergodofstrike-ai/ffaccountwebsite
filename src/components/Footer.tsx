import { Gamepad2 } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { POLICY_DOCUMENTS, STORE_SUPPORT_EMAIL } from '../data/policies';
import { StoreLink } from './StoreLink';
import { FAQ_PATH } from '../data/faq';

export function Footer({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <footer id="policies" className="store-footer">
      <div className="store-shell">
        <div className="footer-grid">
          <div className="footer-about">
            <div className="brand footer-brand">
              <span className="brand-mark"><Gamepad2 size={22} aria-hidden="true" /></span>
              <span>Free Fire <span className="brand-accent">Account Market</span></span>
            </div>
            <p>Independent Free Fire digital store for India server players.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <ul>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <StoreLink href={`/shop/${category.id}`} onNavigate={onNavigate && (() => onNavigate(`/shop/${category.id}`))}>
                    {category.shortLabel}
                  </StoreLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Store policies</h2>
            <ul>
              {POLICY_DOCUMENTS.map((policy) => (
                <li key={policy.id}>
                  <StoreLink href={`/policy/${policy.id}`} onNavigate={onNavigate && (() => onNavigate(`/policy/${policy.id}`))}>
                    {policy.title}
                  </StoreLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-support">
            <h2>India support</h2>
            <ul className="mb-2">
              <li><StoreLink href={FAQ_PATH} onNavigate={onNavigate && (() => onNavigate(FAQ_PATH))}>Frequently asked questions</StoreLink></li>
            </ul>
            <address>
              <a className="text-accent" href={`mailto:${STORE_SUPPORT_EMAIL}`}>{STORE_SUPPORT_EMAIL}</a>
              <p>Daily, 8:00 AM – 11:30 PM IST</p>
            </address>
          </div>
        </div>
        <p className="footer-note">
          © {new Date().getFullYear()} Free Fire Account Market. Free Fire and Garena are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
