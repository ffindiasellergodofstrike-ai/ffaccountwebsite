import { useState } from 'react';
import { ArrowLeft, Clock, Mail, ShieldCheck } from 'lucide-react';
import { STORE_POLICIES, STORE_SUPPORT } from '../data/policies.ts';

interface PoliciesSupportPageProps {
  onNavigate: (path: string) => void;
}

export function PoliciesSupportPage({ onNavigate }: PoliciesSupportPageProps) {
  const [selectedId, setSelectedId] = useState<string>(STORE_POLICIES[0].id);
  const activePolicy = STORE_POLICIES.find(p => p.id === selectedId) ?? STORE_POLICIES[0];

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

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left sidebar matching public/assets/aistudio/image_369d9abe.png */}
        <aside className="space-y-5 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h1 className="font-heading text-lg font-bold text-slate-900">Store Policies</h1>
            <div className="mt-3 space-y-1 border-t border-slate-100 pt-3">
              {STORE_POLICIES.map(policy => {
                const isActive = policy.id === activePolicy.id;
                return (
                  <button
                    key={policy.id}
                    type="button"
                    onClick={() => setSelectedId(policy.id)}
                    className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-rose-600 font-semibold text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {policy.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 text-rose-600">
              <ShieldCheck className="h-4 w-4" />
              <h2 className="text-sm font-bold">Support & Verification Desk</h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Questions about account listings, UID checks, seller handover, or data privacy?
            </p>
            <div className="mt-3 space-y-2 text-xs">
              <a
                href={`mailto:${STORE_SUPPORT.email}`}
                className="flex items-center gap-2 font-semibold text-slate-900 hover:text-rose-600"
              >
                <Mail className="h-3.5 w-3.5 text-rose-600" />
                <span>{STORE_SUPPORT.email}</span>
              </a>
              <p className="flex items-center gap-2 text-slate-500">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                <span>{STORE_SUPPORT.hours}</span>
              </p>
            </div>
          </div>
        </aside>

        {/* Policy Detail */}
        <section className="lg:col-span-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <span className="text-xs font-bold tracking-wider text-rose-600 uppercase">
              Policy Details
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-slate-900">
              {activePolicy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{activePolicy.summary}</p>

            <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              {activePolicy.points.map(point => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
