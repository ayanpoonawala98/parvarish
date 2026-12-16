import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import { TextSizeToggle } from '../components/TextSizeToggle';

export const metadata: Metadata = {
  title: {
    default: 'Parvarish: answers for parents of children 0 to 10',
    template: '%s | Parvarish',
  },
  description:
    'Ask any question about a child from 0 months to 10 years and get a short, cited answer from WHO, CDC, NHS, UNICEF and the Indian Academy of Pediatrics. Reading, learning, games, products and safety, in one place.',
  openGraph: {
    title: 'Parvarish: answers for parents of children 0 to 10',
    description:
      'A question-first guide for Indian parents, grounded in WHO, CDC, NHS, UNICEF and IAP sources.',
    type: 'website',
  },
};

const nav = [
  { href: '/today/', label: 'Today' },
  { href: '/ages/0-12m/', label: 'Ages' },
  { href: '/questions/', label: 'Questions' },
  { href: '/milestones/', label: 'Milestones' },
  { href: '/games/', label: 'Games' },
  { href: '/products/', label: 'Products' },
  { href: '/languages/', label: 'Languages' },
  { href: '/home-safety/', label: 'Safety' },
  { href: '/saved/', label: 'Saved' },
  { href: '/sources/', label: 'Sources' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-head">
          <div className="wrap">
            <Link href="/" className="brand">
              Parvarish<span>.</span>
            </Link>
            <nav className="site-nav" aria-label="Main">
              {nav.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
            <TextSizeToggle />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <div className="foot-grid">
              <div>
                <strong style={{ color: 'var(--ink)' }}>Parvarish</strong>
                <p className="small">
                  Guidance for parents of children from 0 months to 10 years, built on published sources
                  from WHO, CDC, NHS, UNICEF and the Indian Academy of Pediatrics.
                </p>
              </div>
              <div>
                <strong style={{ color: 'var(--ink)' }}>Browse</strong>
                <p className="small">
                  <Link href="/ages/0-12m/">Age bands</Link> · <Link href="/questions/">All questions</Link>
                  <br />
                  <Link href="/screen-time/">Screen time</Link> · <Link href="/sleep/">Sleep</Link>
                  <br />
                  <Link href="/reading/">Reading</Link> · <Link href="/features/">100 features</Link>
                </p>
              </div>
              <div>
                <strong style={{ color: 'var(--ink)' }}>How this works</strong>
                <p className="small">
                  <Link href="/about/">Editorial policy</Link> · <Link href="/sources/">Sources</Link>
                  <br />
                  <Link href="/compare/">How this compares</Link>
                </p>
              </div>
            </div>
            <p className="small mt2" style={{ maxWidth: '46rem' }}>
              This site gives general information, not medical advice. It does not replace your
              paediatrician. If a child is struggling to breathe, hard to wake, has a rash that does not
              fade, or has a fit, get emergency help now.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
