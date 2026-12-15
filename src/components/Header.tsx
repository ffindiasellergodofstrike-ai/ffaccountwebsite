import { Headphones, Heart, HelpCircle, LayoutGrid } from 'lucide-react';

export type ActiveTab = 'accounts' | 'saved' | 'how-to-buy' | 'support';

interface HeaderProps {
  activeTab: ActiveTab;
  savedCount: number;
  onNavigate: (path: string) => void;
}

export function Header({ activeTab, savedCount, onNavigate }: HeaderProps) {
  const navItems: { id: ActiveTab; label: string; path: string; icon: typeof LayoutGrid; badge?: number }[] = [
    { id: 'accounts', label: 'Accounts', path: '/', icon: LayoutGrid },
    { id: 'saved', label: 'Saved', path: '/saved', icon: Heart, badge: savedCount > 0 ? savedCount : undefined },
    { id: 'how-to-buy', label: 'How to buy', path: '/how-to-buy', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="/"
          onClick={e => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="flex items-center gap-2.5 select-none"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-rose-600 shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="currentColor" aria-hidden="true">
              <path d="M7 4h11l-1.3 3.6H10.5l-.8 2.8h5.7l-1.1 3.5H8.6L6.9 20H3.2L7 4Z" />
            </svg>
          </span>
          <span className="font-display-condensed text-xl font-extrabold italic tracking-tight uppercase sm:text-2xl">
            <span className="text-slate-900">FREE FIRE </span>
            <span className="text-rose-600">ACCOUNT MARKET</span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-6">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={e => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`relative inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-rose-600' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="ml-0.5 rounded-full bg-rose-50 px-1.5 py-0.5 text-[11px] font-semibold text-rose-600">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute right-0 -bottom-[13px] left-0 h-0.5 rounded-full bg-rose-600" />
                  )}
                </a>
              );
            })}
          </nav>

          <a
            href="/support"
            onClick={e => {
              e.preventDefault();
              onNavigate('/support');
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            <Headphones className="h-4 w-4" />
            <span>Support</span>
          </a>
        </div>
      </div>

      {/* Mobile bottom-row navigation matching docs/mobile.png */}
      <nav
        className="grid grid-cols-3 border-t border-slate-100 bg-white md:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.path}
              onClick={e => {
                e.preventDefault();
                onNavigate(item.path);
              }}
              className={`relative flex items-center justify-center gap-1.5 py-2.5 text-xs font-medium ${
                isActive ? 'text-rose-600' : 'text-slate-600'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-rose-50 px-1.5 py-0.2 text-[10px] font-semibold text-rose-600">
                  {item.badge}
                </span>
              )}
              {isActive && (
                <span className="absolute right-3 bottom-0 left-3 h-0.5 rounded-full bg-rose-600" />
              )}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
