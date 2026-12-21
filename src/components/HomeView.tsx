/// <reference types="vite/client" />
import { useEffect, useState, useRef } from 'react';
import { ArrowRight, ArrowUpDown, CirclePlay, ChevronDown, Heart, Images, Search, SlidersHorizontal, X, Crown, Boxes, ThumbsUp } from 'lucide-react';
import { ACCOUNT_ITEMS, type Account } from '../data/accountItems';

// Vite emits the media as separate assets and resolves their production URLs.
const proofFiles = import.meta.glob<string>('/proof/*.{jpg,jpeg,png,webp,mp4}', {
  eager: true, query: '?url', import: 'default',
});
const paths = Object.keys(proofFiles).sort();
function FeedbackVideo({ src, label }: { src?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const player = ref.current;
    if (!player || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);
  return <video ref={ref} className="aspect-[9/16] max-h-[78dvh] w-full object-contain"
    aria-label={label} controls playsInline preload={nearby ? 'metadata' : 'none'}
    src={src && src + '#t=0.1'}/>;
}

export function ProofGallery({ standalone = false }: { standalone?: boolean }) {
  // The prerender server resolves assets differently from the production client.
  const [ready, setReady] = useState(false);
  useEffect(() => { if (standalone) setReady(true); }, [standalone]);
  if (!paths.length) return null;

  if (!standalone) return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4">
      <h2 className="font-bold">Our Previous Buyer Feedback</h2>
      <a className="action" href="/proof">Check Proof <ArrowRight size={18}/></a>
    </div>
  );

  return (
    <main className="mx-auto max-w-xl px-4 py-6">
      <h1 className="text-2xl font-bold">Our Previous Buyer Feedback</h1>
      <p className="mb-5 mt-1 font-bold text-accent">Check Proof</p>
      <div className="grid gap-5">
        {paths.map((path, i) => {
          const src = ready ? proofFiles[path] : undefined;
          const label = 'Buyer feedback ' + (i + 1);
          return (
            <div key={path} className="overflow-hidden rounded-xl border border-line bg-black shadow-sm">
              {path.endsWith('.mp4') ? (
                <FeedbackVideo src={src} label={label}/>
              ) : (
                <a href={src} target="_blank" rel="noopener noreferrer">
                  <img className="aspect-[9/16] max-h-[78dvh] w-full object-contain"
                    src={src} loading={i === 0 ? 'eager' : 'lazy'} alt={label}/>
                </a>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}

type Props = { saved: string[]; savedOnly: boolean; toggle: (id: string) => void; search: string };
const tiers = Array.from(new Set(ACCOUNT_ITEMS.map(i => i.rarityLabel))).sort().reverse();
const prices = Array.from(new Set(ACCOUNT_ITEMS.map(i => i.priceInr))).sort((a,b) => a-b);
export const price = (n: number) => '₹' + n.toLocaleString('en-IN');

export function SaveButton({ item, active, toggle }: { item: Account; active: boolean; toggle: Props['toggle'] }) {
  return <button type="button" className="save" aria-pressed={active}
    aria-label={'Save ' + item.name} onClick={() => toggle(item.id)}>
    <Heart size={18} fill={active ? 'currentColor' : 'none'}/>
  </button>;
}

export function Tier({ name }: { name: string }) {
  const Icon = name.startsWith('Prime ') ? Crown : Boxes;
  return <span className="tier" data-tier={name}><Icon size={14}/>{name}</span>;
}

function Card({item, active, toggle, eager}: {item: Account; active: boolean; toggle: Props['toggle']; eager: boolean}) {
  const { tops, bundles, pants, likes } = item.stats;
  return <article className="listing">
    <a href={'/product/' + item.id} aria-label={'View ' + item.name + ', ' + price(item.priceInr)}>
      <div className="cover">
        {item.imageGallery.length ? <><img referrerPolicy="no-referrer" width="360" height="203" decoding="async" loading={eager ? 'eager' : 'lazy'} alt={item.name} src={item.thumbnailUrl || item.imageUrl}/>
        <span>{item.videoUrl && <CirclePlay size={14}/>}<Images size={14}/>{item.imageGallery.length}</span></> :
          <div className="grid h-full place-content-center justify-items-center gap-2 font-bold text-white"><CirclePlay size={40}/>Account video</div>}
      </div>
      <div className="listing-body">
        <div className="pair">
          <h3>{item.level ? 'Level ' + item.level : 'Stock lot'}</h3>
          {item.level && <Tier name={item.rarityLabel}/>}
        </div>
        <div className="uid pair">
          <span>{item.code ? 'UID ' + item.code : 'Ref ' + item.reference.toUpperCase()}</span>
          {likes !== undefined && <span className="likes"><ThumbsUp size={13}/>{likes.toLocaleString('en-IN')}</span>}
        </div>
        {item.profiles ? <p className="lot-note">{item.profiles.length} photos · Multiple UIDs</p> :
          <dl className="card-stats">
            <div><dt>Bundles</dt><dd>{bundles}</dd></div>
            <div><dt>Tops</dt><dd>{tops}</dd></div>
            <div><dt>Pants</dt><dd>{pants}</dd></div>
          </dl>}
        <div className="pair listing-bottom">
          <b>{price(item.priceInr)}</b>
          <span className="action">View details <ArrowRight size={16}/></span>
        </div>
      </div>
    </a>
    <SaveButton item={item} active={active} toggle={toggle}/>
  </article>;
}

export function HomeView({ saved, savedOnly, toggle, search }: Props) {
  const [params, setParams] = useState(() => new URLSearchParams(search));
  const filters = useRef<HTMLDialogElement>(null);
  const get = (key: string) => params.get(key) || '';
  function update(values: Record<string, string>) {
    const next = new URLSearchParams(params);
    for (const [k,v] of Object.entries(values)) v ? next.set(k,v) : next.delete(k);
    setParams(next);
    history.replaceState(null, '', '/' + (next.size ? '?' + next : ''));
  }
  const query = get('q').trim().toLowerCase();
  const tier = get('tier'), max = get('max'), level = get('level');
  const maxPrice = max && Number.isFinite(Number(max)) ? Number(max) : null;
  const minLevel = level && Number.isFinite(Number(level)) ? Number(level) : null;
  const count = [tier, maxPrice, minLevel].filter(Boolean).length;
  const clear = { tier: '', max: '', level: '' };
  const items = ACCOUNT_ITEMS.filter(item =>
    (!savedOnly || saved.includes(item.id)) &&
    (!tier || item.rarityLabel === tier) &&
    (maxPrice === null || item.priceInr <= maxPrice) &&
    (minLevel === null || (item.level ?? 0) >= minLevel || item.profiles?.some(p => p.level >= minLevel)) &&
    (!query || item.profiles?.some(p => p.code?.includes(query)) || [item.id, item.name, item.subtitle, item.rarityLabel, item.description, ...item.highlights, ...item.inventory.map(metric => metric.value + " " + metric.label)].some(
      value => value.toLowerCase().includes(query)
    )));
  switch (get('sort')) {
    case 'asc': items.sort((a,b) => a.priceInr - b.priceInr); break;
    case 'desc': items.sort((a,b) => b.priceInr - a.priceInr); break;
    case 'level': items.sort((a,b) => (b.level ?? 0) - (a.level ?? 0)); break;
  }
  return <main>
    {!savedOnly && <section className="banner">
      <div className="store-shell">
        <div className="country"><img src="/assets/store/flag-in.png" alt=""/>India server</div>
        <h1>Free Fire <em>Accounts</em></h1>
        <p>Find your next account by level, price and inventory.</p>
      </div>
    </section>}
    <section className="store-shell catalog" aria-label="Account listings">
      {!savedOnly && <ProofGallery/>}
      <div className="toolbar">
        <div className="section-heading">
          {savedOnly ? <h1>Saved accounts</h1> : <h2>All accounts</h2>}
          <span aria-live="polite">{items.length}</span>
        </div>
        <label className="field search">
          <Search size={18}/>
          <input type="search" value={get('q')} placeholder="Search UID, level or item" aria-label="Search UID, level or item" onChange={e => update({q:e.target.value})}/>
        </label>
        <button className="field" type="button" onClick={() => { filters.current?.querySelector("form")?.reset(); filters.current?.showModal(); }}>
          <SlidersHorizontal size={17}/>Filters{count > 0 && ' (' + count + ')'}
        </button>
        <label className="field sort" data-sorted={!!get('sort')}>
          <ArrowUpDown size={16}/>
          <select aria-label="Sort accounts" value={get('sort')} onChange={e => update({sort:e.target.value})}>
            <option value="">Featured</option><option value="asc">Price low to high</option>
            <option value="desc">Price high to low</option><option value="level">Highest level</option>
          </select>
          <ChevronDown size={16}/>
        </label>
      </div>
      <dialog ref={filters} className="filters" aria-labelledby="filter-title">
        <form key={params.toString()} onSubmit={e => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          update({tier:String(data.get('tier')), level:String(data.get('level')), max:String(data.get('max'))});
          filters.current?.close();
        }}>
          <div className="pair"><h2 id="filter-title">Filter accounts</h2><button aria-label="Close filters" type="button" onClick={()=>filters.current?.close()}><X/></button></div>
          <label>Maximum price<select name="max" defaultValue={max}><option value="">Any price</option>{prices.map(p => <option key={p} value={p}>{price(p)}</option>)}</select></label>
          <label>Minimum level<select name="level" defaultValue={level}><option value="">Any level</option>{[50,60,70,75,80,85].map(l => <option key={l} value={l}>{l}+</option>)}</select></label>
          <label>Prime level<select name="tier" defaultValue={tier}><option value="">All profiles</option>{tiers.map(t => <option key={t}>{t}</option>)}</select></label>
          <div className="pair"><button type="reset" onClick={()=>{update(clear);filters.current?.close()}}>Clear filters</button><button className="action">Apply filters</button></div>
        </form>
      </dialog>
      {count > 0 && <button className="applied" onClick={()=>update(clear)}>{[tier, maxPrice !== null && 'Up to '+price(maxPrice), minLevel !== null && 'Level '+minLevel+'+'].filter(Boolean).join(' · ')} <X size={15}/></button>}
      <div className="listings">
        {items.map((item,i) => <Card key={item.id} item={item} active={saved.includes(item.id)} toggle={toggle} eager={i<4}/>)}
      </div>
      {!items.length && <div className="empty">
        {savedOnly && !saved.length ? <><Heart/><h2>No saved accounts yet</h2><p>Tap the heart on an account to save it on this device.</p><a className="action" href="/">All accounts</a></>
          : <><Search/><h2>No matching accounts</h2><button className="action" onClick={() => update({...clear,q:''})}>Clear search and filters</button></>}
      </div>}
    </section>
  </main>;
}
