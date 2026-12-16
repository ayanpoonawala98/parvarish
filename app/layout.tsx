import type { Metadata, Viewport } from 'next';
import './globals.css';
import Link from 'next/link';
import { SiteNav } from '../components/SiteNav';
import { Pwa } from '../components/Pwa';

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
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Pwa />
        <SiteNav />
        <main id="main">{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <ul className="foot-links">
              <li>
                <Link href="/questions/">All questions</Link>
              </li>
              <li>
                <Link href="/ages/0-12m/">Age bands</Link>
              </li>
              <li>
                <Link href="/screen-time/">Screen time</Link>
              </li>
              <li>
                <Link href="/sleep/">Sleep</Link>
              </li>
              <li>
                <Link href="/reading/">Reading</Link>
              </li>
              <li>
                <Link href="/tools/">Tools</Link>
              </li>
              <li>
                <Link href="/ask/">Ask</Link>
              </li>
              <li>
                <Link href="/features/">100 features</Link>
              </li>
              <li>
                <Link href="/about/">How this works</Link>
              </li>
              <li>
                <Link href="/compare/">How this compares</Link>
              </li>
              <li>
                <Link href="/sources/">Sources</Link>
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
