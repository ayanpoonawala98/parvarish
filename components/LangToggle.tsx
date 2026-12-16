'use client';

import { useEffect, useState } from 'react';
import { LANG_KEY, type Lang } from '../lib/i18n';

/**
 * The menu language control. It says what it does: it switches the menu labels
 * to Hindi. The pages themselves are English, so the document language stays
 * en and the Hindi labels are marked lang="hi" where they are rendered.
 */
export function LangToggle() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = (localStorage.getItem(LANG_KEY) as Lang | null) ?? 'en';
    setLang(saved);
  }, []);

  function apply(next: Lang) {
    setLang(next);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('parvarish:lang', { detail: next }));
  }

  return (
    <div className="no-print" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
      <button
        type="button"
        className={`chip${lang === 'en' ? ' on' : ''}`}
        style={{ padding: '0.15rem 0.5rem', fontSize: '0.8rem', minHeight: '44px' }}
        onClick={() => apply('en')}
        aria-pressed={lang === 'en'}
        aria-label="Menu labels in English"
        title="Menu labels in English"
      >
        EN
      </button>
      <button
        type="button"
        className={`chip${lang === 'hi' ? ' on' : ''}`}
        style={{ padding: '0.15rem 0.5rem', fontSize: '0.8rem', minHeight: '44px' }}
        onClick={() => apply('hi')}
        aria-pressed={lang === 'hi'}
        aria-label="Menu labels in Hindi"
        title="Menu labels in Hindi"
        lang="hi"
      >
        हिं मेन्यू
      </button>
    </div>
  );
}
