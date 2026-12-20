import type { Metadata, Viewport } from 'next';
import './globals.css';
import './motion.css';
import Link from 'next/link';
import localFont from 'next/font/local';
import { SiteNav } from '../components/SiteNav';
import { Pwa } from '../components/Pwa';
import { Reveal } from '../components/Reveal';
import { Art } from '../components/art';
import '../components/visual.css';

// Self-hosted, so there is no third-party request and no layout shift: one
// variable serif for headings, Noto Sans Devanagari for the Hindi interface.
const serif = localFont({
  src: './fonts/serif-latin.woff2',
  variable: '--font-serif',
  display: 'swap',
  weight: '400 700',
  fallback: ['Iowan Old Style', 'Palatino Linotype', 'Palatino', 'Georgia', 'serif'],
});

const deva = localFont({
  src: './fonts/noto-devanagari.woff2',
  variable: '--font-deva',
  display: 'swap',
  weight: '400 700',
  fallback: ['Noto Sans Devanagari', 'Nirmala UI', 'Mangal', 'sans-serif'],
});

// Every static asset path needs the base path, or the manifest and icons 404
// on GitHub Pages and the install prompt never works.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata: Metadata = {
  metadataBase: new URL('https://ayanpoonawala98.github.io'),
  title: {
    default: 'Parvarish: answers for parents of children 0 to 10',
    template: '%s | Parvarish',
  },
  description:
    'Short, cited answers for parents of children from 0 months to 10 years. Reading, learning, games, products and safety, built on WHO, CDC, NHS, UNICEF and Indian Academy of Pediatrics guidance.',
  icons: { icon: `${basePath}/icon.svg`, apple: `${basePath}/icon.svg` },
  manifest: `${basePath}/manifest.webmanifest`,
  openGraph: {
    title: 'Parvarish: answers for parents of children 0 to 10',
    description: 'Short, cited answers for Indian parents, from 0 months to 10 years.',
    type: 'website',
    images: [`${basePath}/og.png`],
  },
  twitter: { card: 'summary_large_image', images: [`${basePath}/og.png`] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbf7f0' },
    { media: '(prefers-color-scheme: dark)', color: '#17140f' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${deva.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Pwa />
        <Reveal />
        <SiteNav />
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <ul className="v-foot-grid">
              <li>
                <Link href="/questions/">
                  <Art name="question" size={22} />
                  <span>Sawaal</span>
                </Link>
              </li>
              <li>
                <Link href="/ages/0-12m/">
                  <Art name="baby" size={22} />
                  <span>Umar</span>
                </Link>
              </li>
              <li>
                <Link href="/screen-time/">
                  <Art name="phone" size={22} />
                  <span>Screen</span>
                </Link>
              </li>
              <li>
                <Link href="/sleep/">
                  <Art name="moon" size={22} />
                  <span>Neend</span>
                </Link>
              </li>
              <li>
                <Link href="/reading/">
                  <Art name="book" size={22} />
                  <span>Padhna</span>
                </Link>
              </li>
              <li>
                <Link href="/play/">
                  <Art name="dice" size={22} />
                  <span>Khel</span>
                </Link>
              </li>
              <li>
                <Link href="/tools/">
                  <Art name="pencil" size={22} />
                  <span>Tools</span>
                </Link>
              </li>
              <li>
                <Link href="/ask/">
                  <Art name="hand" size={22} />
                  <span>Poochho</span>
                </Link>
              </li>
              <li>
                <Link href="/features/">
                  <Art name="star" size={22} />
                  <span>Features</span>
                </Link>
              </li>
              <li>
                <Link href="/sources/">
                  <Art name="shield" size={22} />
                  <span>Sources</span>
                </Link>
              </li>
              <li>
                <Link href="/about/">
                  <Art name="mind" size={22} />
                  <span>Kaise</span>
                </Link>
              </li>
              <li>
                <Link href="/compare/">
                  <Art name="blocks" size={22} />
                  <span>Tulna</span>
                </Link>
              </li>
            </ul>
            <p className="small">
              Sources cited on every answer. Not a substitute for your doctor, and nobody has reviewed
              this content clinically.
            </p>
            <p className="small emergency mb0">
              <strong>In an emergency, call 112.</strong> If a child is struggling to breathe, hard to
              wake, has a rash that does not fade under a glass, or has a fit, get help now.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
