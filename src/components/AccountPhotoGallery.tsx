import { useEffect, useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, Maximize2 } from 'lucide-react';

interface AccountPhotoGalleryProps {
  photos: string[];
  name: string;
  labels?: string[];
}

export function AccountPhotoGallery({ photos, name, labels }: AccountPhotoGalleryProps) {
  const [index, setIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({});
  const touch = useRef<[number, number] | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const total = photos.length;
  const current = photos[index];
  const number = index + 1;
  const label = labels?.[index];
  const hasFailed = !current || Boolean(failedUrls[current]);

  const showPrev = () => {
    if (total <= 1) return;
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const showNext = () => {
    if (total <= 1) return;
    setIndex((prev) => (prev + 1) % total);
  };

  useEffect(() => {
    if (total <= 1) return;
    const connection = (navigator as Navigator & { connection?: {saveData?: boolean; effectiveType?: string} }).connection;
    const src = photos[(index + 1) % total];
    if (!src || failedUrls[src] || connection?.saveData || connection?.effectiveType?.includes('2g')) return;
    const timer = window.setTimeout(() => {
      const img = new Image();
      img.fetchPriority = 'low';
      img.referrerPolicy = 'no-referrer';
      img.src = src;
    }, 750);
    return () => window.clearTimeout(timer);
  }, [index, photos, total, failedUrls]);

  useEffect(() => {
    const row = strip.current;
    const button = row?.children[index] as HTMLElement | undefined;
    if (!row || !button) return;
    const offset = button.getBoundingClientRect().left - row.getBoundingClientRect().left;
    if (offset < 0 || offset + button.offsetWidth > row.clientWidth) {
      row.scrollLeft += offset - (row.clientWidth - button.offsetWidth) / 2;
    }
  }, [index]);

  return <>
    <section
      aria-label={labels ? `${name} artwork` : "Account photo gallery"}
      tabIndex={total > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          showPrev();
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          showNext();
        }
      }}
      onTouchStart={e => {
        const t = e.touches[0];
        touch.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
      }}
      onTouchEnd={e => {
        if (!touch.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touch.current[0], dy = t.clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > Math.max(48, Math.abs(dy)*1.5)) dx > 0 ? showPrev() : showNext();
      }}
      className="relative aspect-video w-full bg-black overflow-hidden rounded-2xl"
    >
      {hasFailed ? (
        <div className="h-full w-full flex flex-col items-center justify-center gap-2 px-4 text-center">
          <ImageOff size={32} className="text-accent" aria-hidden="true" />
          <p className="text-sm font-medium text-ink">Photo {number} unavailable</p>
          {total > 1 && (
            <p className="text-xs text-subtle">Use the arrows to view another photo.</p>
          )}
        </div>
      ) : (
        <a
          href={current}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open photo ${number} of ${name} in a new tab`}
          className="group block h-full w-full"
        >
          <img
            src={current}
            alt={label ?? `${name} — photo ${number}`}
            className="h-full w-full object-contain select-none"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            onError={() => setFailedUrls((prev) => ({ ...prev, [current]: true }))}
          />
          <span className="absolute bottom-3 right-3 rounded-lg border border-line bg-surface/95 px-2.5 py-2 text-ink shadow-xs group-hover:text-accent transition-colors">
            <Maximize2 size={16} aria-hidden="true" />
          </span>
        </a>
      )}

      {!label && <span className="absolute bottom-3 left-3 rounded-lg bg-black/75 text-white text-sm px-3 py-1.5" aria-live="polite">{number} / {total}</span>}
      {label && (
        <span className="absolute bottom-3 left-3 max-w-[calc(100%-5rem)] rounded-lg border border-line bg-surface/95 px-2.5 py-1.5 text-xs text-ink">
          {label} {total > 1 && `· ${number} / ${total}`}
        </span>
      )}

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-black/65 text-white border border-white/15 hover:bg-black/85 transition-colors cursor-pointer"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 rounded-full bg-black/65 text-white border border-white/15 hover:bg-black/85 transition-colors cursor-pointer"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}
    </section>
    {total > 1 && <div ref={strip} className="gallery-strip" role="group" aria-label="Photo thumbnails">
      {photos.map((src, i) => <button type="button" key={src} aria-label={'Show photo ' + (i + 1)}
        aria-current={i === index || undefined} onClick={() => setIndex(i)}>
        <img src={src} alt="" loading="lazy" decoding="async" fetchPriority="low"/>
      </button>)}
    </div>}
  </>;
}
