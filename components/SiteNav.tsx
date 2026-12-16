'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { TextSizeToggle } from './TextSizeToggle';

const primary = [
  { href: '/today/', label: 'Today' },
  { href: '/ages/0-12m/', label: 'Ages' },
  { href: '/mind/', label: 'Mind' },
  { href: '/play/', label: 'Play' },
  { href: '/learn/', label: 'Learn' },
  { href: '/questions/', label: 'Questions' },
];

const more = [
  { href: '/', label: 'Ask (search)' },
  { href: '/milestones/', label: 'Milestones' },
  { href: '/games/', label: 'Physical games' },
  { href: '/products/', label: 'Products' },
  { href: '/languages/', label: 'Languages' },
  { href: '/reading/', label: 'Reading' },
  { href: '/screen-time/', label: 'Screen time' },
  { href: '/sleep/', label: 'Sleep' },
  { href: '/home-safety/', label: 'Home safety' },
  { href: '/saved/', label: 'Saved' },
  { href: '/features/', label: '100 features' },
  { href: '/compare/', label: 'How this compares' },
  { href: '/about/', label: 'How this works' },
  { href: '/sources/', label: 'Sources' },
];

export function SiteNav() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);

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
              {n.label}
            </Link>
          ))}
        </nav>
        <TextSizeToggle />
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
            {[...primary, ...more].map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <TextSizeToggle />
        </div>
      )}
    </header>
  );
}
