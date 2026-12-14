import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { STORE_DOMAIN, STORE_SUPPORT_EMAIL } from '../data/policies';
import { PolicyDocument } from '../types';
import { StoreLink } from './StoreLink';

interface PolicyPageViewProps {
  policy: PolicyDocument;
  onBackHome?: () => void;
}

export const PolicyPageView: React.FC<PolicyPageViewProps> = ({
  policy,
  onBackHome,
}) => {
  return (
    <main id="main-content" className="bg-canvas min-h-[75vh] pb-16">
      <div className="bg-surface border-b border-line">
        <div className="store-shell py-3.5 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-subtle">
          <StoreLink
            href="/"
            onNavigate={onBackHome}
            className="hover:text-accent transition-colors cursor-pointer"
          >
            Home
          </StoreLink>
          <span aria-hidden="true">/</span>
          <span>Store Policies</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink font-medium truncate max-w-[240px] sm:max-w-none">
            {policy.title}
          </span>
        </div>
      </div>

      <div className="store-shell pt-8 lg:pt-10">
        <article className="max-w-4xl mx-auto bg-surface border border-line rounded-2xl overflow-hidden">
          <header className="px-6 py-6 sm:px-8 sm:py-7 border-b border-line">
            <div className="flex flex-wrap items-center gap-2 text-xs text-accent font-medium mb-2">
              <span>{STORE_DOMAIN}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {policy.lastUpdated}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink text-balance">
              {policy.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-muted leading-relaxed bg-raised p-4 rounded-xl border border-line">
              {policy.summary}
            </p>
          </header>

          <div className="px-6 py-6 sm:px-8 sm:py-8 space-y-7">
            {policy.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="text-base sm:text-lg font-semibold text-ink">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">
                  {section.body}
                </p>
                {section.points && section.points.length > 0 && (
                  <ul className="pt-1.5 space-y-2">
                    {section.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-accent shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <footer className="px-6 py-4 sm:px-8 border-t border-line bg-raised flex flex-wrap items-center justify-between gap-3 text-xs text-subtle">
            <span>Independent Seller · {STORE_DOMAIN} · Not affiliated with Garena</span>
            <a
              href={`mailto:${STORE_SUPPORT_EMAIL}`}
              className="text-accent font-medium hover:underline"
            >
              {STORE_SUPPORT_EMAIL}
            </a>
          </footer>
        </article>
      </div>
    </main>
  );
};
