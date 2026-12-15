import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Crown,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { formatInr, getListingById, listingIdentifier } from '../data/catalog.ts';
import { STORE_SUPPORT } from '../data/policies.ts';

interface BuyPageProps {
  listingId: string;
  onNavigate: (path: string) => void;
}

export function BuyPage({ listingId, onNavigate }: BuyPageProps) {
  const listing = getListingById(listingId);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!listing) {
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
          <h1 className="font-heading text-2xl font-bold text-slate-900">Listing not found</h1>
          <p className="mt-2 text-sm text-slate-600">
            This account listing may have been sold or removed from stock.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="mt-5 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Browse available accounts
          </button>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello, I am interested in buying this Free Fire India server account:`,
      `• Listing ID: ${listing.id.toUpperCase()}`,
      `• Account: ${listing.level !== undefined ? `Level ${listing.level}` : 'Listed Account'} (${listingIdentifier(listing)})`,
      `• Listed Price: ${formatInr(listing.priceInr)}`,
      `• Buyer Name: ${name.trim()}`,
      `• Mobile / WhatsApp: ${phone.trim()}`,
      ...(email.trim() ? [`• Email: ${email.trim()}`] : []),
      ...(notes.trim() ? [`• Note: ${notes.trim()}`] : []),
      `Please confirm current availability and seller handover steps.`,
    ];
    setPreparedMessage(lines.join('\n'));
    setCopied(false);
  };

  const whatsappHref = preparedMessage
    ? `https://wa.me/${STORE_SUPPORT.whatsappNumber}?text=${encodeURIComponent(preparedMessage)}`
    : '#';

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <main className="mx-auto max-w-[1120px] px-4 py-8 sm:px-6">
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

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* Account Summary */}
        <section className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="aspect-[16/9] bg-slate-950">
              <img
                src={listing.cover}
                alt={listingIdentifier(listing)}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="font-heading text-xl font-bold text-slate-900">
                    {listing.level !== undefined
                      ? `Level ${listing.level} Account`
                      : `Listing ${listing.id.toUpperCase()}`}
                  </h1>
                  <p className="text-sm text-slate-500">{listingIdentifier(listing)}</p>
                </div>
                {listing.primeLevel !== undefined && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">
                    <Crown className="h-3 w-3" />
                    Prime {listing.primeLevel}
                  </span>
                )}
              </div>

              {listing.highlights.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {listing.highlights.map(chip => (
                    <span
                      key={chip}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-medium text-slate-600">Listed Price</span>
                <span className="font-heading text-2xl font-extrabold text-rose-600 tabular-nums">
                  {formatInr(listing.priceInr)}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div>
                  <p className="font-semibold text-slate-800">Seller account handover</p>
                  <p className="mt-0.5">
                    This storefront does not store form data or process online payments. Reviewing and sending the prepared message opens WhatsApp directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & WhatsApp Enquiry Form */}
        <section className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Buy Enquiry — {listing.id.toUpperCase()}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Enter your details below to prepare a pre-filled WhatsApp message. You will review the message before tapping Send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="buyer-name" className="block text-sm font-medium text-slate-700">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15 focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="buyer-phone" className="block text-sm font-medium text-slate-700">
                    WhatsApp / Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="buyer-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="buyer-email" className="block text-sm font-medium text-slate-700">
                    Email (optional)
                  </label>
                  <input
                    id="buyer-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="buyer-notes" className="block text-sm font-medium text-slate-700">
                  Questions or handover preference (optional)
                </label>
                <textarea
                  id="buyer-notes"
                  rows={3}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Confirm bind type or request live lobby check"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Continue to WhatsApp</span>
              </button>
            </form>

            {preparedMessage && (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-emerald-950">
                    Prepared WhatsApp Message (Review before sending)
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-xs font-medium text-emerald-900 hover:bg-emerald-50"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <pre className="mt-2.5 whitespace-pre-wrap rounded-lg border border-emerald-200/80 bg-white p-3 font-sans text-xs leading-relaxed text-slate-700">
                  {preparedMessage}
                </pre>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <span className="text-xs text-slate-600">
                    Or email {STORE_SUPPORT.email} with listing ID {listing.id.toUpperCase()}.
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
