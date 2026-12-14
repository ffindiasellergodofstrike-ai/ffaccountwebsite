import { ArrowLeft, ChevronDown } from 'lucide-react';
import { FAQ_DESCRIPTION, FAQ_GROUPS, FAQ_TITLE } from '../data/faq';
import { STORE_SUPPORT_EMAIL } from '../data/policies';
import { StoreLink } from './StoreLink';

export function FaqPage({ onNavigate }: { onNavigate?: (path: string) => void }) {
  return (
    <main id="main-content" className="store-shell faq-page">
      <StoreLink href="/" onNavigate={onNavigate && (() => onNavigate('/'))} className="checkout-back">
        <ArrowLeft size={17} aria-hidden="true" /> Home
      </StoreLink>

      <header className="faq-heading">
        <h1>{FAQ_TITLE}</h1>
        <p>{FAQ_DESCRIPTION}</p>
      </header>

      {FAQ_GROUPS.map(group => (
        <section key={group.title} className="faq-group">
          <h2>{group.title}</h2>
          {group.questions.map(({ id, question, answer, link }) => (
            <details id={id} className="faq-question" key={id}>
              <summary>
                <span>{question}</span>
                <ChevronDown size={19} aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{answer}</p>
                {link && <StoreLink href={link.href} onNavigate={onNavigate && (() => onNavigate(link.href))}>{link.label}</StoreLink>}
              </div>
            </details>
          ))}
        </section>
      ))}

      <section className="faq-contact">
        <h2>Need help with an order?</h2>
        <a href={`mailto:${STORE_SUPPORT_EMAIL}`}>{STORE_SUPPORT_EMAIL}</a>
      </section>
    </main>
  );
}
