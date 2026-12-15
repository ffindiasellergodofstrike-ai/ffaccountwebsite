import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { allAccounts, getListingById } from './data/catalog.ts';
import { useSavedIds } from './hooks/useSavedIds.ts';
import { Header, type ActiveTab } from './components/Header.tsx';
import { HeroBanner } from './components/HeroBanner.tsx';
import { AccountCard } from './components/AccountCard.tsx';
import { AccountDetailModal } from './components/AccountDetailModal.tsx';
import { Footer } from './components/Footer.tsx';
import { BuyPage } from './pages/BuyPage.tsx';
import { WatchPage } from './pages/WatchPage.tsx';
import { HowToBuyPage } from './pages/HowToBuyPage.tsx';
import { PoliciesSupportPage } from './pages/PoliciesSupportPage.tsx';
import type { AccountListing } from './types.ts';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'level-desc';

function readPathname(): string {
  if (typeof window === 'undefined') return '/';
  return window.location.pathname || '/';
}

export function App() {
  const [pathname, setPathname] = useState<string>(() => readPathname());
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [minLevel, setMinLevel] = useState<number>(0);
  const [onlyVideo, setOnlyVideo] = useState(false);
  const [onlyEvo, setOnlyEvo] = useState(false);
  const [selectedListing, setSelectedListing] = useState<AccountListing | null>(null);

  const { savedIds, toggleSave, isSaved } = useSavedIds();

  useEffect(() => {
    const onPopState = () => {
      setPathname(readPathname());
      setSelectedListing(null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setPathname(path);
    setSelectedListing(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (pathname.startsWith('/buy/')) {
      const id = pathname.slice('/buy/'.length).split('/')[0];
      const item = getListingById(id);
      document.title = item
        ? `Buy ${item.level ? `Level ${item.level}` : item.id.toUpperCase()} | Free Fire Account Market`
        : 'Buy Account | Free Fire Account Market';
    } else if (pathname.startsWith('/watch/')) {
      document.title = 'Watch Account Video | Free Fire Account Market';
    } else if (pathname === '/saved') {
      document.title = 'Saved Accounts | Free Fire Account Market';
    } else if (pathname === '/how-to-buy') {
      document.title = 'How to Buy | Free Fire Account Market';
    } else if (pathname === '/support' || pathname === '/policies') {
      document.title = 'Support & Store Policies | Free Fire Account Market';
    } else {
      document.title = 'Free Fire Account Market | India Server Listings';
    }
  }, [pathname]);

  const activeTab: ActiveTab = useMemo(() => {
    if (pathname === '/saved') return 'saved';
    if (pathname === '/how-to-buy') return 'how-to-buy';
    if (pathname === '/support' || pathname === '/policies') return 'support';
    return 'accounts';
  }, [pathname]);

  const isSavedView = pathname === '/saved';

  const filteredAccounts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = isSavedView ? allAccounts.filter(item => savedIds.includes(item.id)) : [...allAccounts];

    if (query) {
      list = list.filter(item => {
        const haystack = [
          item.id,
          item.uid ?? '',
          item.reference ?? '',
          item.level !== undefined ? `level ${item.level} lv.${item.level} ${item.level}` : '',
          item.primeLevel !== undefined ? `prime ${item.primeLevel}` : '',
          ...item.highlights,
          ...item.tags,
          item.description ?? '',
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      });
    }

    if (maxPrice > 0) {
      list = list.filter(item => item.priceInr <= maxPrice);
    }
    if (minLevel > 0) {
      list = list.filter(item => (item.level ?? 0) >= minLevel);
    }
    if (onlyVideo) {
      list = list.filter(item => Boolean(item.videoUrl));
    }
    if (onlyEvo) {
      list = list.filter(item => (item.maxEvo ?? 0) > 0);
    }

    list.sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      if (sortBy === 'level-desc') return (b.level ?? 0) - (a.level ?? 0);
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });

    return list;
  }, [isSavedView, savedIds, searchQuery, maxPrice, minLevel, onlyVideo, onlyEvo, sortBy]);

  const activeFilterCount =
    (maxPrice > 0 ? 1 : 0) + (minLevel > 0 ? 1 : 0) + (onlyVideo ? 1 : 0) + (onlyEvo ? 1 : 0);

  const clearFilters = () => {
    setSearchQuery('');
    setMaxPrice(0);
    setMinLevel(0);
    setOnlyVideo(false);
    setOnlyEvo(false);
  };

  const renderPage = () => {
    if (pathname.startsWith('/buy/')) {
      const id = pathname.slice('/buy/'.length).split('/')[0];
      return <BuyPage listingId={id} onNavigate={navigate} />;
    }
    if (pathname.startsWith('/watch/')) {
      const id = pathname.slice('/watch/'.length).split('/')[0];
      return <WatchPage listingId={id} onNavigate={navigate} />;
    }
    if (pathname === '/how-to-buy') {
      return <HowToBuyPage onNavigate={navigate} />;
    }
    if (pathname === '/support' || pathname === '/policies') {
      return <PoliciesSupportPage onNavigate={navigate} />;
    }

    return (
      <>
        {!isSavedView && <HeroBanner />}

        <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8">
          {/* Toolbar matching docs/desktop.png and docs/mobile.png */}
          <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-5 w-1.5 -skew-x-12 rounded-xs bg-rose-600" aria-hidden="true" />
                <h2 className="font-display-condensed text-2xl font-extrabold italic tracking-tight uppercase text-slate-900 sm:text-3xl">
                  {isSavedView ? 'SAVED ACCOUNTS' : 'ALL ACCOUNTS'}
                </h2>
                <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600 tabular-nums">
                  {filteredAccounts.length}
                </span>
              </div>

              {/* Mobile compact Filter + Sort controls matching docs/mobile.png */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(prev => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                    filtersOpen || activeFilterCount > 0
                      ? 'border-rose-200 bg-rose-50 text-rose-600'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Filters</span>
                </button>
                <div className="relative">
                  <select
                    aria-label="Sort listings"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as SortOption)}
                    className="appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-7 pl-2.5 text-xs font-semibold text-slate-700 focus:border-rose-500 focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low-High</option>
                    <option value="price-desc">Price: High-Low</option>
                    <option value="level-desc">Level: High-Low</option>
                  </select>
                  <ArrowUpDown className="pointer-events-none absolute top-1/2 right-2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-72 lg:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search UID, level or item"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15 focus:outline-none"
                />
              </div>

              <div className="hidden items-center gap-2.5 lg:flex">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(prev => !prev)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold transition ${
                    filtersOpen || activeFilterCount > 0
                      ? 'border-rose-200 bg-rose-50 text-rose-600'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="rounded-full bg-rose-600 px-1.5 py-0.2 text-[11px] text-white">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <div className="relative">
                  <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <select
                    aria-label="Sort listings"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value as SortOption)}
                    className="rounded-xl border border-slate-200 bg-white py-2.5 pr-8 pl-9 text-sm font-semibold text-slate-700 focus:border-rose-500 focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="level-desc">Level: High to Low</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Filters Panel */}
          {filtersOpen && (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="filter-price" className="block text-xs font-semibold text-slate-600">
                    Max Budget (INR)
                  </label>
                  <select
                    id="filter-price"
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800"
                  >
                    <option value={0}>Any price</option>
                    <option value={1500}>Up to ₹1,500</option>
                    <option value={2500}>Up to ₹2,500</option>
                    <option value={4000}>Up to ₹4,000</option>
                    <option value={6000}>Up to ₹6,000</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-level" className="block text-xs font-semibold text-slate-600">
                    Minimum Account Level
                  </label>
                  <select
                    id="filter-level"
                    value={minLevel}
                    onChange={e => setMinLevel(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800"
                  >
                    <option value={0}>Any level</option>
                    <option value={60}>Level 60+</option>
                    <option value={70}>Level 70+</option>
                    <option value={80}>Level 80+</option>
                  </select>
                </div>

                <div className="flex items-end gap-4 sm:col-span-2 lg:justify-between">
                  <div className="flex flex-wrap items-center gap-4 py-1.5">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={onlyEvo}
                        onChange={e => setOnlyEvo(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                      />
                      <span>Max Evo guns only</span>
                    </label>

                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                      <input
                        type="checkbox"
                        checked={onlyVideo}
                        onChange={e => setOnlyVideo(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                      />
                      <span>With video tour</span>
                    </label>
                  </div>

                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Account Grid */}
          {filteredAccounts.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <Heart className="mx-auto h-8 w-8 text-slate-300" />
              <h3 className="font-heading mt-3 text-lg font-bold text-slate-900">
                {isSavedView ? 'No saved accounts yet' : 'No matching accounts found'}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {isSavedView
                  ? 'Tap the heart icon on any listing to save it in this browser.'
                  : 'Try clearing your search query or adjusting the level and price filters.'}
              </p>
              <button
                type="button"
                onClick={() => (isSavedView ? navigate('/') : clearFilters())}
                className="mt-5 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
              >
                {isSavedView ? 'Browse all accounts' : 'Reset filters'}
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {filteredAccounts.map(listing => (
                <AccountCard
                  key={listing.id}
                  listing={listing}
                  saved={isSaved(listing.id)}
                  onToggleSave={toggleSave}
                  onSelect={item => setSelectedListing(item)}
                />
              ))}
            </div>
          )}
        </main>
      </>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header activeTab={activeTab} savedCount={savedIds.length} onNavigate={navigate} />
      <div className="flex-1">{renderPage()}</div>
      <Footer onNavigate={navigate} />

      {selectedListing && (
        <AccountDetailModal
          listing={selectedListing}
          saved={isSaved(selectedListing.id)}
          onToggleSave={toggleSave}
          onClose={() => setSelectedListing(null)}
          onBuyNow={id => {
            setSelectedListing(null);
            navigate(`/buy/${id}`);
          }}
        />
      )}
    </div>
  );
}

export default App;
