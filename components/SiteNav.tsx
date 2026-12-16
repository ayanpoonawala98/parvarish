'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TextSizeToggle } from './TextSizeToggle';
import { LangToggle } from './LangToggle';
import { LANG_KEY, type Lang } from '../lib/i18n';

const hiLabels: Record<string, string> = {
  Today: 'आज',
  Ages: 'उम्र',
  Mind: 'मन',
  Play: 'खेल',
  Learn: 'सीखना',
  Questions: 'सवाल',
  Ask: 'पूछें',
  Tools: 'औज़ार',
  Saved: 'सहेजा',
  Milestones: 'माइलस्टोन',
  Products: 'उत्पाद',
  Languages: 'भाषाएँ',
  Reading: 'पढ़ना',
  'Screen time': 'स्क्रीन समय',
  Sleep: 'नींद',
  'Home safety': 'घर की सुरक्षा',
  '100 features': '100 फ़ीचर',
  'Sold but not supported': 'बिकता है, सही नहीं',
  'Learning, honestly': 'सीखना, सच के साथ',
  'How this compares': 'तुलना',
  'How this works': 'यह कैसे काम करता है',
  Sources: 'स्रोत',
  'Physical games': 'शारीरिक खेल',
  'Ask (search)': 'खोज',
  'More': 'और',
};

const primary = [
  { href: '/today/', label: 'Today' },
  { href: '/ages/0-12m/', label: 'Ages' },
  { href: '/mind/', label: 'Mind' },
  { href: '/play/', label: 'Play' },
  { href: '/learn/', label: 'Learn' },
  { href: '/questions/', label: 'Questions' },
  { href: '/ask/', label: 'Ask' },
  { href: '/tools/', label: 'Tools' },
];

const more = [
  { href: '/milestones/', label: 'Milestones' },
  { href: '/games/', label: 'Physical games' },
  { href: '/products/', label: 'Products' },
  { href: '/languages/', label: 'Languages' },
  { href: '/reading/', label: 'Reading' },
  { href: '/screen-time/', label: 'Screen time' },
  { href: '/sleep/', label: 'Sleep' },
  { href: '/home-safety/', label: 'Home safety' },
  { href: '/saved/', label: 'Saved' },
  { href: '/learning/', label: 'Learning, honestly' },
  { href: '/evidence/', label: 'Sold but not supported' },
  { href: '/features/', label: '100 features' },
  { href: '/compare/', label: 'How this compares' },
  { href: '/about/', label: 'How this works' },
  { href: '/sources/', label: 'Sources' },
];

export function SiteNav() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const read = () => {
      try {
        setLang(((localStorage.getItem(LANG_KEY) as Lang) || 'en'));
      } catch {
        setLang('en');
      }
    };
    read();
    window.addEventListener('parvarish:lang', read);
    return () => window.removeEventListener('parvarish:lang', read);
  }, []);

  const label = (en: string) => (lang === 'hi' && hiLabels[en] ? hiLabels[en] : en);

  // Close the sheet whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [path]);

  const isCurrent = (href: string) =>
    href === '/' ? path === '/' : path === href || path.startsWith(href);

  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="brand">
          Parvarish<span>.</span>
        </Link>
        <nav className="site-nav" aria-label="Main">
          {primary.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
              {label(n.label)}
            </Link>
          ))}
        </nav>
        <div className="head-tools">
          <LangToggle />
          <TextSizeToggle />
        </div>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'More'}
        </button>
      </div>
      {open && (
        <div className="menu-sheet" id="menu-sheet">
          <ul>
            {[...primary, ...more].filter((n, i, all) => all.findIndex((x) => x.href === n.href) === i).map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
                  {label(n.label)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="sheet-tools">
            <span className="section-label">Reading</span>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <LangToggle />
              <TextSizeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
