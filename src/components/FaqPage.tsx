import { useEffect } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { FAQ_DESCRIPTION, FAQ_GROUPS, FAQ_TITLE } from '../data/faq';
import { STORE_SUPPORT_EMAIL, STORE_SUPPORT_PHONE, STORE_WHATSAPP } from '../data/policies';

export function FaqPage() {
  useEffect(() => {
    const openQuestion = () => {
      const target = document.getElementById(location.hash.slice(1));
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.scrollIntoView({ block: 'center' });
      }
    };
    openQuestion();
    window.addEventListener('hashchange', openQuestion);
    return () => window.removeEventListener('hashchange', openQuestion);
  }, []);

  return (
    <main id="main-content" className="store-shell faq-page">
      <a href="/" className="checkout-back">
        <ArrowLeft size={17} aria-hidden="true" /> Home
      </a>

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
                {link && <a href={link.href}>{link.label}</a>}
              </div>
            </details>
          ))}
        </section>
      ))}

      <section className="faq-contact">
        <h2>Need help with an order?</h2>
        <a href={`mailto:${STORE_SUPPORT_EMAIL}`}>{STORE_SUPPORT_EMAIL}</a>
        <a href={STORE_WHATSAPP}>WhatsApp {STORE_SUPPORT_PHONE}</a>
      </section>
    </main>
  );
}
