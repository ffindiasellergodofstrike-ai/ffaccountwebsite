import { Mail, Shield } from 'lucide-react';
import { STORE_SUPPORT } from '../data/policies.ts';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-14 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display-condensed text-lg font-extrabold italic tracking-tight uppercase">
            <span className="text-slate-900">FREE FIRE </span>
            <span className="text-rose-600">ACCOUNT MARKET</span>
          </p>
          <p className="mt-1 max-w-xl text-xs text-slate-500">
            Independent storefront for Free Fire India server account listings. Not affiliated with or endorsed by Garena. No online payments or customer form submissions are stored on this website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <a
            href="/how-to-buy"
            onClick={e => {
              e.preventDefault();
              onNavigate('/how-to-buy');
            }}
            className="hover:text-rose-600"
          >
            How to buy
          </a>
          <a
            href="/policies"
            onClick={e => {
              e.preventDefault();
              onNavigate('/policies');
            }}
            className="inline-flex items-center gap-1 hover:text-rose-600"
          >
            <Shield className="h-3.5 w-3.5 text-rose-600" />
            <span>Store Policies</span>
          </a>
          <a
            href={`mailto:${STORE_SUPPORT.email}`}
            className="inline-flex items-center gap-1 hover:text-rose-600"
          >
            <Mail className="h-3.5 w-3.5 text-rose-600" />
            <span>{STORE_SUPPORT.email}</span>
          </a>
          <a href="/accounts.json" className="text-slate-500 hover:text-slate-800">
            Public Feed
          </a>
        </div>
      </div>
    </footer>
  );
}
