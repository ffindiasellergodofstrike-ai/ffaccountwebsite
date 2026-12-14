import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Gamepad2, Search, ShieldUser } from 'lucide-react';
import { CATEGORIES, CATALOG_ITEMS } from '../data/catalog';
import { CategoryId, ShopItem } from '../types';
import { DiamondPackageCard } from './DiamondPackageCard';
import { StoreLink } from './StoreLink';

interface CategoryDetailViewProps {
  categoryId: CategoryId;
  onSelectItem?: (item: ShopItem) => void;
  onBackHome?: () => void;
}

export const CategoryDetailView: React.FC<CategoryDetailViewProps> = ({
  categoryId,
  onSelectItem,
  onBackHome,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

  const isDiamonds = categoryId === 'diamonds';
  const isPasses = categoryId === 'passes';
  const isAccounts = categoryId === 'rare-accounts';
  const isEmotes = categoryId === 'emotes';
  const isRareBundles = categoryId === 'rare-bundles';
  const category = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];

  const items = useMemo(() => {
    const catalogItems = CATALOG_ITEMS.filter((item) => item.categoryId === categoryId);

    const query = searchQuery.trim().toLowerCase();
    const numericQuery = query.replaceAll(',', '');
    const filtered = catalogItems.filter((item) => {
      if (!query) return true;
      const matchesTotal = numericQuery !== '' && item.diamondPack?.totalDiamonds.toString().includes(numericQuery);
      return (
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.rarityLabel.toLowerCase().includes(query) ||
        (isAccounts && item.highlights.some((highlight) => highlight.toLowerCase().includes(query))) ||
        matchesTotal
      );
    });

    if (sortOrder === 'price-asc') {
      return [...filtered].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortOrder === 'price-desc') {
      return [...filtered].sort((a, b) => b.priceInr - a.priceInr);
    }
    return filtered;
  }, [categoryId, isAccounts, searchQuery, sortOrder]);

  return (
    <main id="main-content" className={`bg-canvas min-h-[75vh] ${isDiamonds ? 'diamond-shop' : ''}`}>
      {!isDiamonds && (
        <section className="catalog-intro">
          <div className="store-shell">
            <StoreLink className="checkout-back catalog-back" href="/" onNavigate={onBackHome}>
              <ArrowLeft size={17} aria-hidden="true" /> All categories
            </StoreLink>
            <header className="catalog-heading">
              <h1>{category.name}</h1>
              <p>{category.description}</p>
            </header>
            {!isPasses && (
              <div className="catalog-toolbar flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 max-w-sm">
                  <Search
                    className="w-4 h-4 text-accent absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${category.shortLabel.toLowerCase()}...`}
                    aria-label={`Search ${category.name}`}
                    className="w-full pl-10 pr-4 py-2 text-sm bg-canvas border border-line rounded-lg text-ink placeholder:text-subtle focus:outline-none focus:border-accent"
                  />
                </div>

                <div className="flex max-w-full flex-wrap items-center gap-1 p-1 bg-raised border border-line rounded-lg">
                  <button
                    type="button"
                    onClick={() => setSortOrder('default')}
                    aria-pressed={sortOrder === 'default'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortOrder === 'default'
                        ? 'bg-surface text-accent shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Featured
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortOrder('price-asc')}
                    aria-pressed={sortOrder === 'price-asc'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortOrder === 'price-asc'
                        ? 'bg-surface text-accent shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Price: Low to High
                  </button>
                  <button
                    type="button"
                    onClick={() => setSortOrder('price-desc')}
                    aria-pressed={sortOrder === 'price-desc'}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      sortOrder === 'price-desc'
                        ? 'bg-surface text-accent shadow-xs'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    Price: High to Low
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Items Grid */}
      <section className={isDiamonds ? 'pb-12 pt-5' : 'pb-12 pt-7'}>
        <div className="store-shell">
          {isDiamonds && (
            <>
              <StoreLink className="checkout-back catalog-back" href="/" onNavigate={onBackHome}>
                <ArrowLeft size={17} aria-hidden="true" /> All categories
              </StoreLink>
              <div className="diamond-shop-heading">
                <img className="diamond-shop-mark diamond-shop-logo" src="/assets/store/diamond-package.webp" alt="" width={44} height={44} decoding="async" />
                <div>
                  <h1>Choose your Diamonds</h1>
                  <p>Get double Diamonds on your first eligible top-up.</p>
                </div>
              </div>
            </>
          )}
          {items.length === 0 && !searchQuery ? (
            <div className="bg-surface border border-line rounded-2xl p-8 text-center max-w-lg mx-auto">
              <h2 className="font-display text-lg font-semibold text-ink">No items available right now</h2>
              <StoreLink className="store-button mt-4" href="/" onNavigate={onBackHome}>All categories</StoreLink>
            </div>
          ) : items.length === 0 ? (
            <div className="bg-surface border border-line rounded-2xl p-10 text-center max-w-lg mx-auto">
              <h2 className="font-display text-lg font-semibold text-ink">
                No matching items found
              </h2>
              <p className="text-sm text-muted mt-1">
                Try clearing your search filter to view all items in {category.name}.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 text-sm font-medium text-white bg-action rounded-lg hover:bg-action-hover transition-colors cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className={isDiamonds ? 'diamond-package-grid' : isEmotes ? 'emote-grid' : `${isRareBundles ? 'rare-bundle-grid ' : ''}grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}>
              {items.map((item) => item.diamondPack ? (
                <DiamondPackageCard key={item.id} item={item} pack={item.diamondPack} onSelect={() => onSelectItem?.(item)} />
              ) : (
                <div
                  key={item.id}
                  className="group bg-surface border border-line rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-accent flex flex-col"
                >
                  <StoreLink
                    href={`/product/${item.id}`}
                    onNavigate={onSelectItem && (() => onSelectItem(item))}
                    className={`border-b border-line cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${isPasses ? 'text-center' : 'text-left item-card-top'}`}
                  >
                    {(item.thumbnailUrl ?? item.imageUrl) && !failedImages[item.thumbnailUrl ?? item.imageUrl ?? ''] ? (
                      <img
                        src={item.thumbnailUrl ?? item.imageUrl}
                        alt={`${item.name} preview`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => {
                          const image = item.thumbnailUrl ?? item.imageUrl;
                          if (image) setFailedImages(prev => ({ ...prev, [image]: true }));
                        }}
                        className={isEmotes ? 'emote-art' : isRareBundles ? 'bundle-card-artwork' : 'block w-full aspect-video bg-surface object-contain'}
                      />
                    ) : isAccounts ? (
                      <div className="w-full aspect-video bg-raised border-b border-line flex flex-col items-center justify-center gap-2 px-4 text-center">
                        <ShieldUser className="w-9 h-9 text-accent" strokeWidth={1.5} aria-hidden="true" />
                        <span className="font-mono text-xs text-subtle">
                          {item.specs[0]?.value ? `Account ID ${item.specs[0].value}` : item.rarityLabel}
                        </span>
                      </div>
                    ) : (
                      <div className={`${isEmotes ? 'emote-art' : 'w-full aspect-video bg-raised'} grid place-items-center`}>
                        <Gamepad2 className="w-9 h-9 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      </div>
                    )}
                    <div className={isPasses ? 'px-4 pb-4' : isAccounts ? 'px-5 py-4' : isEmotes ? 'emote-card-copy' : isRareBundles ? 'p-5 rare-bundle-card-copy' : 'p-5'}>
                      {!isPasses && (
                        <div className={`flex min-h-6 items-center justify-between gap-2 text-xs text-accent-soft ${isAccounts ? 'mb-1.5' : 'mb-2.5'}`}>
                          <span>{item.rarityLabel}</span>
                          <span className="text-right font-mono text-subtle">{item.region}</span>
                        </div>
                      )}
                      <h2 className={`font-bold text-ink group-hover:text-accent-soft transition-colors ${isPasses ? 'font-sans text-lg' : 'font-display text-2xl'}`}>
                        {item.name}
                      </h2>
                      {!isEmotes && <p className="text-xs text-subtle mt-1">{item.subtitle}</p>}
                    </div>
                  </StoreLink>

                  {/* Card Body */}
                  <div className={`flex flex-col flex-1 justify-between ${isPasses ? 'px-4 py-3' : isAccounts ? 'px-5 py-4' : isEmotes ? 'emote-card-buy' : isRareBundles ? 'p-5 rare-bundle-card-buy' : 'p-5'}`}>
                    {!isPasses && !isEmotes && (
                      <div className={isAccounts ? undefined : 'space-y-2.5'}>
                        <p className="text-sm text-muted leading-relaxed line-clamp-2">{item.description}</p>
                        {!isAccounts && item.deliveryType && <div className="text-xs text-subtle">{item.deliveryType}</div>}
                      </div>
                    )}

                    <div className={`flex flex-wrap items-center justify-between gap-3 ${isPasses || isEmotes ? '' : isAccounts ? 'mt-3.5 pt-3 border-t border-line' : 'mt-5 pt-4 border-t border-line'}`}>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-2xl font-bold text-ink tabular-nums">
                          ₹{item.priceInr.toLocaleString('en-IN')}
                        </span>
                        {item.originalPriceInr && (
                          <span className="text-xs text-subtle line-through tabular-nums">
                            ₹{item.originalPriceInr.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>

                      <StoreLink
                        href={`/product/${item.id}`}
                        onNavigate={onSelectItem && (() => onSelectItem(item))}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-action rounded-lg hover:bg-action-hover transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{isAccounts ? 'View account' : 'Buy Now'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </StoreLink>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

    </main>
  );
};
