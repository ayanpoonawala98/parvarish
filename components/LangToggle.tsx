'use client';

import { useEffect, useState } from 'react';
import { LANG_KEY, langNames, type Lang } from '../lib/i18n';

export function LangToggle() {
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const saved = (localStorage.getItem(LANG_KEY) as Lang | null) ?? 'en';
    setLang(saved);
    document.documentElement.lang = saved === 'hi' ? 'hi' : 'en';
  }, []);

  function apply(next: Lang) {
    setLang(next);
    document.documentElement.lang = next === 'hi' ? 'hi' : 'en';
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('parvarish:lang', { detail: next }));
  }

  return (
    <div className="no-print" style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
      {(['en', 'hi'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          className={`chip${lang === l ? ' on' : ''}`}
          style={{ padding: '0.15rem 0.5rem', fontSize: '0.8rem' }}
          onClick={() => apply(l)}
          aria-pressed={lang === l}
          title={l === 'en' ? 'English interface' : 'हिंदी इंटरफ़ेस'}
        >
          {l === 'en' ? 'EN' : 'हिं'}
        </button>
      ))}
      <span className="sr-only">{langNames[lang]}</span>
    </div>
  );
}
