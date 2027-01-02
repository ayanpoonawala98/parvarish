'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TextSizeToggle } from './TextSizeToggle';
import { LangToggle } from './LangToggle';
import { LANG_KEY, type Lang } from '../lib/i18n';

// The menu labels in Hindi. These are menu labels only: the pages themselves
// stay in English, and the page language stays en so screen readers do not
// read English prose as Hindi.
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
  Vaccines: 'टीका',
  'First aid': 'पहली मदद',
  Growth: 'वज़न और लंबाई',
  Products: 'उत्पाद',
  Languages: 'भाषाएँ',
  Reading: 'पढ़ना',
  'Screen time': 'स्क्रीन समय',
  Sleep: 'नींद',
  'Home safety': 'घर की सुरक्षा',
  Features: 'फ़ीचर',
  'Sold but not supported': 'बिकता है, सही नहीं',
  'Learning, honestly': 'सीखना, सच के साथ',
  'How this compares': 'तुलना',
  'How this works': 'यह कैसे काम करता है',
  Sources: 'स्रोत',
  Privacy: 'निजता',
  'Physical games': 'शारीरिक खेल',
  Lessons: 'पाठ',
  More: 'और',
  Close: 'बंद करें',
  Reading_: 'पढ़ने का आकार',
  'Start here': 'यहाँ से शुरू करें',
  'Mind and play': 'मन और खेल',
  'Questions and tools': 'सवाल और औज़ार',
  'Reference': 'संदर्भ',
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

// The same items as before, in four labelled groups instead of one long column.
const menuGroups: { label: string; items: { href: string; label: string }[] }[] = [
  {
    label: 'Start here',
    items: [
      { href: '/today/', label: 'Today' },
      { href: '/ages/0-12m/', label: 'Ages' },
      { href: '/saved/', label: 'Saved' },
    ],
  },
  {
    label: 'Mind and play',
    items: [
      { href: '/mind/', label: 'Mind' },
      { href: '/play/', label: 'Play' },
      { href: '/cartoons/', label: 'Lessons' },
      { href: '/learn/', label: 'Learn' },
      { href: '/learning/', label: 'Learning, honestly' },
      { href: '/games/', label: 'Physical games' },
      { href: '/reading/', label: 'Reading' },
      { href: '/languages/', label: 'Languages' },
      { href: '/screen-time/', label: 'Screen time' },
      { href: '/sleep/', label: 'Sleep' },
    ],
  },
  {
    label: 'Questions and tools',
    items: [
      { href: '/questions/', label: 'Questions' },
      { href: '/ask/', label: 'Ask' },
      { href: '/tools/', label: 'Tools' },
      { href: '/milestones/', label: 'Milestones' },
      { href: '/vaccines/', label: 'Vaccines' },
      { href: '/first-aid/', label: 'First aid' },
      { href: '/growth/', label: 'Growth' },
      { href: '/first-foods/', label: 'First foods' },
      { href: '/diarrhoea/', label: 'Loose motions' },
      { href: '/fever/', label: 'Fever' },
      { href: '/home-safety/', label: 'Home safety' },
      { href: '/products/', label: 'Products' },
    ],
  },
  {
    label: 'Reference',
    items: [
      { href: '/evidence/', label: 'Sold but not supported' },
      { href: '/features/', label: 'Features' },
      { href: '/compare/', label: 'How this compares' },
      { href: '/about/', label: 'How this works' },
      { href: '/sources/', label: 'Sources' },
      { href: '/privacy/', label: 'Privacy' },
    ],
  },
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

  const menuLang = lang === 'hi' ? 'hi' : undefined;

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
          {open ? label('Close') : label('More')}
        </button>
      </div>
      {open && (
        <div className="menu-sheet" id="menu-sheet">
          {menuGroups.map((group) => (
            <div key={group.label} lang={menuLang} className="menu-group">
              <div className="section-label">{label(group.label)}</div>
              <ul>
                {group.items.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
                      {label(n.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="sheet-tools" lang={menuLang}>
            <span className="section-label">{label('Reading_')}</span>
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
