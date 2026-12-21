/// <reference types="vite/client" />
import { useEffect, useState, useRef } from 'react';
import { ArrowRight, ArrowUpDown, CirclePlay, ChevronDown, Heart, Images, Search, SlidersHorizontal, X, Crown, Boxes, ThumbsUp } from 'lucide-react';
import { ACCOUNT_ITEMS, type Account } from '../data/accountItems';

// Vite emits the media as separate assets and resolves their production URLs.
const proofFiles = import.meta.glob<string>('/proof/*.{jpg,jpeg,png,webp,mp4}', {
  eager: true, query: '?url', import: 'default',
});
const paths = Object.keys(proofFiles).sort();
const photos = paths.filter(path => !path.endsWith('.mp4'));
const videos = paths.filter(path => path.endsWith('.mp4'));

export function ProofGallery({ standalone = false }: { standalone?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState<string | null>(null);
  useEffect(() => {
    if (standalone) select(paths[0] ?? null);
  }, [standalone]);
  if (!paths.length) return null;
  const video = selected?.endsWith('.mp4');
  const group = video ? videos : photos;
  const index = selected ? group.indexOf(selected) : 0;
  const label = (video ? 'Video ' : 'Photo ') + (index + 1) + ' of ' + group.length;

  const viewer = <>
      <div className="pair mb-3">
        <div className="flex gap-2">
          {photos.length > 0 && <button className="field aria-pressed:text-accent" aria-pressed={!video} onClick={() => select(photos[0])}><Images size={16}/>Photos</button>}
          {videos.length > 0 && <button className="field aria-pressed:text-accent" aria-pressed={!!video} onClick={() => select(videos[0])}><CirclePlay size={16}/>Videos</button>}
        </div>
        {standalone ? <a href="/" aria-label="Back to accounts"><X/></a> : <button aria-label="Close proofs" className="p-2" onClick={() => dialog.current?.close()}><X/></button>}
      </div>
      {selected && <>
        <div className="overflow-hidden rounded-lg bg-black">
          {video
            ? <video key={selected} className="h-[58dvh] w-full object-contain" aria-label={label} src={proofFiles[selected]} controls playsInline preload="metadata"/>
            : <a href={proofFiles[selected]} target="_blank" rel="noopener noreferrer"><img className="h-[58dvh] w-full object-contain" src={proofFiles[selected]} alt={'Customer proof · ' + label}/></a>}
        </div>
        <div className="pair mt-3 text-sm font-bold">
          <button className="p-2 text-accent" onClick={() => select(group[(index + group.length - 1) % group.length])}>Previous</button>
          <span aria-live="polite">{label}</span>
          <button className="p-2 text-accent" onClick={() => select(group[(index + 1) % group.length])}>Next</button>
        </div>
      </>}
  </>;
  if (standalone) return <main className="mx-auto max-w-2xl p-4">
    <h1 className="mb-4 text-2xl font-bold">Customer proofs</h1>
    {viewer}
  </main>;

  return <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface p-3">
    <div>
      <h2 className="font-bold">Customer proofs</h2>
      <p className="text-sm text-muted">{photos.length} photos · {videos.length} videos</p>
    </div>
    <button className="action" onClick={() => {
      select(paths[0]);
      dialog.current?.showModal();
    }}><Images size={18}/>View proofs</button>
    <dialog ref={dialog} aria-label="Customer proofs" onClose={() => select(null)}
      className="m-auto w-[94vw] max-w-2xl rounded-2xl bg-surface p-4 text-ink backdrop:bg-black/75">
      {viewer}
    </dialog>
  </div>;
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
