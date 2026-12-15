import { ArrowRight, Crown, Heart, Images, Play } from 'lucide-react';
import type { AccountListing } from '../types.ts';
import { formatInr, listingIdentifier } from '../data/catalog.ts';

interface AccountCardProps {
  listing: AccountListing;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (listing: AccountListing) => void;
}

function primeBadgeStyle(primeLevel: number): string {
  if (primeLevel >= 8) {
    return 'bg-amber-50 text-amber-700 border-amber-200/80';
  }
  if (primeLevel >= 7) {
    return 'bg-purple-50 text-purple-700 border-purple-200/80';
  }
  return 'bg-blue-50 text-blue-600 border-blue-200/80';
}

export function AccountCard({ listing, saved, onToggleSave, onSelect }: AccountCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div
        onClick={() => onSelect(listing)}
        className="relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-slate-950"
      >
        <img
          src={listing.cover}
          alt={`Free Fire ${listing.level ? `Level ${listing.level}` : 'Account'} ${listingIdentifier(listing)}`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={e => {
            e.stopPropagation();
            onToggleSave(listing.id);
          }}
          aria-label={saved ? 'Remove from saved listings' : 'Save listing'}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-700 shadow-sm transition hover:scale-105 hover:bg-white"
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-rose-600 text-rose-600' : 'text-slate-700'}`} />
        </button>

        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-slate-950/75 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs">
          <Images className="h-3 w-3" />
          <span>{listing.photos.length}</span>
        </div>

        {listing.videoUrl && (
          <a
            href={`/watch/${listing.id}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-rose-600/90 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-xs transition hover:bg-rose-600"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Video</span>
          </a>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-base font-bold text-slate-900 sm:text-lg">
              {listing.level !== undefined ? `Level ${listing.level}` : `Listing ${listing.id.toUpperCase()}`}
            </h3>
            <p className="text-xs font-medium text-slate-500 sm:text-[13px]">
              {listingIdentifier(listing)}
            </p>
          </div>

          {listing.primeLevel !== undefined && (
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${primeBadgeStyle(
                listing.primeLevel,
              )}`}
            >
              <Crown className="h-3 w-3" />
              <span>Prime {listing.primeLevel}</span>
            </span>
          )}
        </div>

        {listing.highlights.length > 0 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {listing.highlights.slice(0, 2).map((chip, idx) => (
              <span
                key={chip}
                className={`rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 ${
                  idx > 0 ? 'hidden sm:inline-flex' : 'inline-flex'
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3.5">
          <div className="flex flex-col gap-2.5 border-t border-slate-100 pt-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-heading text-lg font-extrabold tracking-tight text-slate-900 tabular-nums sm:text-xl">
              {formatInr(listing.priceInr)}
            </span>

            <button
              type="button"
              onClick={() => onSelect(listing)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700 sm:w-auto sm:text-[13px]"
            >
              <span>View details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
