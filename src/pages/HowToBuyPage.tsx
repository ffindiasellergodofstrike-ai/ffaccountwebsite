import { ArrowLeft, CheckCircle2, MessageCircle, Search, ShieldCheck } from 'lucide-react';

interface HowToBuyPageProps {
  onNavigate: (path: string) => void;
}

export function HowToBuyPage({ onNavigate }: HowToBuyPageProps) {
  const steps = [
    {
      step: '01',
      icon: Search,
      title: 'Browse & Compare Inventory',
      body: 'Filter India-server accounts by level, price, Prime tier, or Evo guns. Open any listing to inspect full screenshot galleries and video walkthroughs.',
    },
    {
      step: '02',
      icon: CheckCircle2,
      title: 'Verify Details & Save Favorites',
      body: 'Use the heart button to bookmark shortlisted accounts in your browser while comparing bundles, tops, and UIDs.',
    },
    {
      step: '03',
      icon: MessageCircle,
      title: 'Prepare Your WhatsApp Enquiry',
      body: 'Tap Buy Now to open the /buy/<listing-id> page. Fill in your contact details and tap Continue to WhatsApp to review the prepared message before sending.',
    },
    {
      step: '04',
      icon: ShieldCheck,
      title: 'Guided Seller Account Handover',
      body: 'Confirm live availability and bind type directly with the seller desk, then complete recovery email/password updates during handover.',
    },
  ];

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6">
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

      <div className="mt-5">
        <h1 className="font-display-condensed text-4xl font-extrabold italic tracking-tight uppercase text-slate-900">
          HOW TO BUY <span className="text-rose-600">AN ACCOUNT</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          This storefront does not store contact form submissions or collect online payments directly. Every purchase starts with a verified WhatsApp enquiry.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {steps.map(item => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display-condensed text-2xl font-extrabold italic text-slate-200">
                  {item.step}
                </span>
              </div>
              <h2 className="font-heading mt-4 text-lg font-bold text-slate-900">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <h3 className="font-heading text-lg font-bold text-slate-900">Ready to pick an account?</h3>
          <p className="text-sm text-slate-600">
            Browse all available India-server listings or review our store policies.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/policies')}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Store Policies
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
          >
            Browse Accounts
          </button>
        </div>
      </div>
    </main>
  );
}
