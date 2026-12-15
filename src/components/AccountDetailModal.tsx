import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Crown,
  Heart,
  Play,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import type { AccountListing } from '../types.ts';
import { formatInr, listingIdentifier } from '../data/catalog.ts';

interface AccountDetailModalProps {
  listing: AccountListing;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onBuyNow: (id: string) => void;
}

export function AccountDetailModal({
  listing,
  saved,
  onToggleSave,
  onClose,
  onBuyNow,
}: AccountDetailModalProps) {
  const photos = listing.photos.length > 0 ? listing.photos : [listing.cover];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [listing.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIndex(prev => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setIndex(prev => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, photos.length]);

  const currentPhoto = photos[index] ?? listing.cover;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-2 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Details for ${listingIdentifier(listing)}`}
      onClick={onClose}
    >
      <div
        className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Accounts</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave(listing.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                saved
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${saved ? 'fill-rose-600 text-rose-600' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        <div className="grid flex-1 gap-6 overflow-y-auto p-4 sm:p-6 lg:grid-cols-12">
          {/* Gallery */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
              <img
                src={currentPhoto}
                alt={`${listingIdentifier(listing)} screenshot ${index + 1}`}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Photo 1 of N selector matching public/assets/aistudio/image_a4bf1b48.png */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIndex(prev => (prev - 1 + photos.length) % photos.length)}
                disabled={photos.length <= 1}
                aria-label="Previous photo"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <select
                aria-label="Select photo"
                value={index}
                onChange={e => setIndex(Number(e.target.value))}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 focus:border-rose-500 focus:outline-none"
              >
                {photos.map((_, idx) => (
                  <option key={idx} value={idx}>
                    Photo {idx + 1} of {photos.length}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setIndex(prev => (prev + 1) % photos.length)}
                disabled={photos.length <= 1}
                aria-label="Next photo"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {photos.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {photos.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      idx === index ? 'border-rose-600' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                    {listing.server} Server
                  </span>
                  {listing.primeLevel !== undefined && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                      <Crown className="h-3 w-3" />
                      Prime {listing.primeLevel}
                    </span>
                  )}
                </div>

                <h2 className="font-heading mt-2 text-2xl font-bold text-slate-900">
                  {listing.level !== undefined
                    ? `Level ${listing.level} Account`
                    : `Account ${listing.id.toUpperCase()}`}
                </h2>
                <p className="text-sm font-medium text-slate-500">{listingIdentifier(listing)}</p>
              </div>

              <div className="text-right">
                <p className="text-xs font-medium text-slate-500">Listing Price</p>
                <p className="font-heading text-2xl font-extrabold text-rose-600 tabular-nums">
                  {formatInr(listing.priceInr)}
                </p>
              </div>
            </div>

            {listing.description && (
              <p className="text-sm leading-relaxed text-slate-600">{listing.description}</p>
            )}

            <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-sm">
              {listing.level !== undefined && (
                <div>
                  <span className="block text-xs text-slate-500">Account Level</span>
                  <span className="font-semibold text-slate-900">Lv. {listing.level}</span>
                </div>
              )}
              {listing.bundles !== undefined && (
                <div>
                  <span className="block text-xs text-slate-500">Bundles</span>
                  <span className="font-semibold text-slate-900">{listing.bundles}</span>
                </div>
              )}
              {listing.tops !== undefined && (
                <div>
                  <span className="block text-xs text-slate-500">Tops</span>
                  <span className="font-semibold text-slate-900">{listing.tops}</span>
                </div>
              )}
              {listing.maxEvo !== undefined && listing.maxEvo > 0 && (
                <div>
                  <span className="block text-xs text-slate-500">Max Evo Guns</span>
                  <span className="font-semibold text-slate-900">{listing.maxEvo}</span>
                </div>
              )}
              {listing.likes !== undefined && (
                <div>
                  <span className="block text-xs text-slate-500">Profile Likes</span>
                  <span className="font-semibold text-slate-900">
                    {listing.likes.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
              {listing.loginType && (
                <div>
                  <span className="block text-xs text-slate-500">Bind Type</span>
                  <span className="font-semibold text-slate-900">{listing.loginType}</span>
                </div>
              )}
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3 text-xs text-slate-600">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-semibold text-slate-800">Seller account handover</p>
                <p className="mt-0.5">
                  No online payment is taken on this site. Continue to prepare a WhatsApp enquiry with this listing ID and inspect full handover details before confirming.
                </p>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-2.5 pt-2 sm:flex-row">
              {listing.videoUrl && (
                <a
                  href={`/watch/${listing.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <Play className="h-4 w-4 text-rose-600" />
                  <span>Watch Video</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onBuyNow(listing.id)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Buy Now — {formatInr(listing.priceInr)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
