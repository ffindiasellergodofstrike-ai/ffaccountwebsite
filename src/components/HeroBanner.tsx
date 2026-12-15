export function HeroBanner() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
      <div className="mx-auto grid max-w-[1320px] items-center gap-4 px-4 py-6 sm:px-6 md:grid-cols-12 md:py-0">
        <div className="relative z-10 py-2 md:col-span-7 md:py-10">
          <div className="mb-3 flex items-center gap-2.5">
            {/* Indian tricolor flag mark */}
            <svg viewBox="0 0 24 16" className="h-3.5 w-5 rounded-[2px] border border-slate-200" aria-hidden="true">
              <rect width="24" height="5.33" fill="#FF9933" />
              <rect y="5.33" width="24" height="5.33" fill="#FFFFFF" />
              <rect y="10.66" width="24" height="5.34" fill="#138808" />
              <circle cx="12" cy="8" r="1.8" fill="#000080" />
            </svg>
            <span className="text-[11px] font-bold tracking-[0.2em] text-slate-600 uppercase">
              India Server
            </span>
            <span className="h-px w-10 bg-rose-500/70" />
          </div>

          <h1 className="font-display-condensed text-4xl leading-[0.95] font-extrabold italic tracking-tight uppercase sm:text-5xl lg:text-6xl">
            <span className="text-slate-900">FREE FIRE </span>
            <span className="text-rose-600">ACCOUNTS</span>
          </h1>

          <p className="mt-3 max-w-lg text-sm text-slate-600 sm:text-base">
            Find your next account by level, price and inventory.
          </p>
        </div>

        <div className="relative hidden h-52 md:col-span-5 md:block lg:h-60">
          <img
            src="/assets/store/hero.jpg"
            alt="Free Fire India server tactical character artwork"
            className="h-full w-full object-cover object-right"
            loading="eager"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
        </div>
      </div>

      {/* Subtle right-side character peek on mobile matching docs/mobile.png */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-36 opacity-85 md:hidden">
        <img
          src="/assets/store/hero.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
      </div>
    </section>
  );
}
