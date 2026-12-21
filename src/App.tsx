import { useEffect, useState } from 'react';
import { Headset, Heart, LayoutGrid, CircleHelp } from 'lucide-react';
import { HomeView, ProofGallery } from './components/HomeView';
import { BuyForm } from './components/BuyForm';
import { ProductDetailView } from './components/ProductDetailView';
import { PolicyPageView } from './components/PolicyPageView';
import { FaqPage } from './components/FaqPage';
import { ACCOUNT_ITEMS } from './data/accountItems';
import { POLICY_DOCUMENTS, STORE_SUPPORT_EMAIL, STORE_WHATSAPP, STORE_OWNER, STORE_GRIEVANCE_EMAIL, GRIEVANCE_LINK } from './data/policies';
import { FAQ_PATH } from './data/faq';
import { syncRouteSeo } from './utils/seo';

const key = 'ffam:saved';
function readSaved(): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? ACCOUNT_ITEMS.filter(item => data.includes(item.id)).map(item => item.id) : [];
  } catch { return []; }
}

export default function App({ pathname, search = '' }: { pathname: string; search?: string }) {
  const product = ACCOUNT_ITEMS.find(item => pathname === '/product/' + item.id);
  const purchase = ACCOUNT_ITEMS.find(item => pathname === '/buy/' + item.id);
  const policy = POLICY_DOCUMENTS.find(item => pathname === '/policy/' + item.id);
  const faq = pathname === FAQ_PATH;
  const home = pathname === '/';
  const savedOnly = home && new URLSearchParams(search).has('saved');
  const [saved, setSaved] = useState<string[]>([]);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    const load = () => setSaved(readSaved());
    load();
    window.addEventListener('pageshow', load);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener('pageshow', load);
      window.removeEventListener('storage', load);
    };
  }, []);
  useEffect(() => {
    syncRouteSeo({ pathname, product, purchase, policy });
    if (savedOnly) document.title = 'Saved accounts | Free Fire Account Market';
  }, [pathname, product, purchase, policy, savedOnly]);

  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(value => value !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { setStorageError(true); }
  }

  return (
    <>
      <header className="topbar">
        <div className="store-shell top-inner">
          <a className="wordmark" href="/">
            <img src="/favicon.svg" width="45" height="45" alt=""/>
            <span>Free Fire <b>Account Market</b></span>
          </a>
          <nav aria-label="Main">
            <a href="/" aria-current={home && !savedOnly ? 'page' : undefined}><LayoutGrid/>Accounts</a>
            <a href="/?saved=1" aria-current={savedOnly ? 'page' : undefined}><Heart/>Saved{saved.length > 0 && <small>{saved.length}</small>}</a>
            <a href={FAQ_PATH} aria-current={faq ? 'page' : undefined}><CircleHelp/>How to buy</a>
          </nav>
          <a className="action" href={STORE_WHATSAPP}><Headset size={18}/>Support</a>
        </div>
      </header>
      {storageError && <p role="alert" className="p-3 text-center">Browser storage is disabled. Saved accounts will reset when you leave this page.</p>}
      {home ? <HomeView saved={saved} savedOnly={savedOnly} toggle={toggle} search={search}/>
        : product ? <ProductDetailView item={product} saved={saved.includes(product.id)} toggle={toggle}/>
        : purchase ? <BuyForm item={purchase}/>
        : policy ? <PolicyPageView policy={policy}/>
        : pathname === '/proof' ? <ProofGallery standalone/>
        : faq ? <FaqPage/>
        : <main className="empty"><h1>Listing not found</h1><a className="action" href="/">All accounts</a></main>}
      <footer className="bottom">
        <div className="store-shell">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href="/proof">Customer proofs</a>
            {POLICY_DOCUMENTS.map(p => <a key={p.id} href={'/policy/' + p.id}>{p.title}</a>)}
            <a href={'mailto:' + STORE_SUPPORT_EMAIL}>{STORE_SUPPORT_EMAIL}</a>
            <a href={GRIEVANCE_LINK}>{STORE_GRIEVANCE_EMAIL}</a>
          </div>
          <p>© {new Date().getFullYear()} Free Fire Account Market · {STORE_OWNER} · Independent marketplace.</p>
        </div>
      </footer>
    </>
  );
}
