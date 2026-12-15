import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { formatInr, getListingById, listingIdentifier } from '../data/catalog.ts';

interface WatchPageProps {
  listingId: string;
  onNavigate: (path: string) => void;
}

export function WatchPage({ listingId, onNavigate }: WatchPageProps) {
  const listing = getListingById(listingId);

  if (!listing || !listing.videoUrl) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <a
          href="/"
          onClick={e => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Store</span>
        </a>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="font-heading text-2xl font-bold text-slate-900">Video unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            No local video clip is attached to this listing.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href="/"
          onClick={e => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Store</span>
        </a>

        <button
          type="button"
          onClick={() => onNavigate(`/buy/${listing.id}`)}
          className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
        >
          <ShoppingBag className="h-4 w-4" />
          <span>Buy Now — {formatInr(listing.priceInr)}</span>
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-lg">
        <video
          src={listing.videoUrl}
          poster={listing.cover}
          autoPlay
          muted
          loop
          playsInline
          controls
          className="aspect-video w-full bg-black object-contain"
        />
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
        <h1 className="font-heading text-lg font-bold text-slate-900">
          {listing.level !== undefined
            ? `Level ${listing.level} Showcase`
            : `Listing ${listing.id.toUpperCase()} Showcase`}
        </h1>
        <p className="text-sm text-slate-500">
          {listingIdentifier(listing)} · {formatInr(listing.priceInr)} · Muted autoplay preview
        </p>
      </div>
    </main>
  );
}
