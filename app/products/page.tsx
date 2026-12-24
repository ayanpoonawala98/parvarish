// Products as tiles: one per thing actually sold in India, band by band, with
// the price we read and the safety check that matters inside the tile. What not
// to buy is the same shape, marked sourced or our judgement, so a parent can
// see which is which without reading a paragraph.

import Link from 'next/link';
import { products } from '../../content/products';
import { notToBuy } from '../../content/notToBuy';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { bandShort, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Products worth buying, and what not to buy',
  description:
    'Real products sold in India with INR prices checked on 16 December 2026, a safety note on each, and a list of things to avoid.',
};

const categoryArt: Record<string, ArtName> = {
  'Sensory toy': 'ball',
  Books: 'book',
  'Early literacy': 'book',
  'Early maths': 'dice',
  Puzzle: 'blocks',
  'Building toy': 'blocks',
  'Building game': 'blocks',
  'Combinatorial toy': 'dice',
  'Mind game': 'mind',
  'Strategy game': 'mind',
  'Pretend play': 'child',
  'Play bundle': 'star',
  'Art kit': 'pencil',
};

const rupee = (n: number) => `₹${n.toLocaleString('en-IN')}`;

// The catalogue date as a parent reads it, not an ISO stamp.
const prettyDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function ProductsPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="ball" size={52} />
        </span>
        <h1>Kya khareedein</h1>
        <p className="v-sub">
          {products.length} things actually sold in India, with the price we read from the seller&apos;s
          own catalogue on 16 December 2026. No affiliate links, no commission, nothing sponsored.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kimath par sach
          <span className="v-h2en">About these prices</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: '0 0 0.5rem' }}>
            A price is a snapshot of one day, not a promise. Where we read a single listing it says
            &ldquo;price read from the catalogue&rdquo;; where the same thing sells at many prices it says
            &ldquo;market range&rdquo; and gives the spread we saw.
          </p>
          <details className="v-more">
            <summary>Pura padho</summary>
            <p style={{ margin: '0.2rem 0 0' }}>
              Nothing on this page is paid for. There are no affiliate links and we earn nothing if you
              buy. Prices in India move with sales and with the seller, so check the current price before
              you pay. Safety notes follow the Indian Academy of Pediatrics toy guidance, the BIS mandatory
              certification for toys (IS 9873 and IS 15644) and safe sleep guidance; where a note is our
              own judgement rather than a guideline, it says so.
            </p>
          </details>
        </div>
      </section>

      {bands.map((b) => {
        const list = products.filter((p) => p.bands.includes(b.id));
        if (!list.length) return null;
        const entries: VEntry[] = list.map((p) => ({
          key: p.id,
          face: (
            <>
              <span className="v-art">
                <Art name={categoryArt[p.category] ?? 'star'} size={28} />
              </span>
              <span className="v-label">
                <strong>{p.name}</strong>
                <span className="v-en">
                  {rupee(p.priceInr)} · {p.where}
                </span>
              </span>
              <span className="v-line">{teaser(p.why)}</span>
            </>
          ),
          body: (
            <>
              <dl className="v-rows">
                <div className="v-row">
                  <dt>Daam</dt>
                  <dd>
                    {rupee(p.priceInr)} ·{' '}
                    {p.priceBasis === 'verified' ? 'read from the catalogue' : 'market range'} on{' '}
                    {prettyDate(p.checkedOn)}
                    <span className="v-muted" style={{ display: 'block', marginTop: '0.25rem' }}>
                      {p.priceNote}
                    </span>
                  </dd>
                </div>
                <div className="v-row">
                  <dt>Kahan</dt>
                  <dd>
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        {p.where}
                      </a>
                    ) : (
                      p.where
                    )}
                  </dd>
                </div>
                <div className="v-row">
                  <dt>Kyun</dt>
                  <dd>{p.why}</dd>
                </div>
                <div className="v-row">
                  <dt>Dhyaan</dt>
                  <dd>{p.safety}</dd>
                </div>
              </dl>
              <SourceRefs ids={p.sources} heading="Sources" collapsed />
            </>
          ),
        }));

        return (
          <section className="v-block" key={b.id} id={b.id}>
            <h2>
              {bandShort(b.label)}
              <span className="v-h2en">
                {b.label} · <Link href={`/ages/${b.id}/`}>everything for this age</Link>
              </span>
            </h2>
            <VGroup entries={entries} />
          </section>
        );
      })}

      <section className="v-block">
        <h2>
          Kya na khareedein
          <span className="v-h2en">What not to buy</span>
        </h2>
        <VGroup
          entries={notToBuy.map((n) => ({
            key: n.id,
            face: (
              <>
                <span className="v-art">
                  <Art name={n.basis === 'sourced' ? 'shield' : 'question'} size={28} />
                </span>
                <span className="v-label">
                  <strong>{n.item}</strong>
                  <span className="v-en">
                    {n.basis === 'sourced' ? 'Guideline-backed' : 'Our judgement'}
                  </span>
                </span>
                <span className="v-line">{teaser(n.why)}</span>
              </>
            ),
            body: (
              <>
                <dl className="v-rows">
                  <div className="v-row">
                    <dt>Kyun</dt>
                    <dd>{n.why}</dd>
                  </div>
                  <div className="v-row">
                    <dt>Iske bajaye</dt>
                    <dd>{n.instead}</dd>
                  </div>
                </dl>
                <SourceRefs ids={n.sources} heading="Sources" collapsed />
              </>
            ),
          }))}
        />
      </section>

      <section className="v-block">
        <h2>
          Kharidne se pehle
          <span className="v-h2en">How to check a toy is safe before you pay</span>
        </h2>
        <div className="v-quiet">
          <ul className="v-list" style={{ margin: 0 }}>
            <li>
              Look for the ISI mark and a BIS licence number on the toy or the pack. Toys sold in India
              must be certified under IS 9873 and IS 15644.
            </li>
            <li>
              For a child under 3, test any removable part against a toilet roll tube. If it fits inside,
              it is small enough to choke on.
            </li>
            <li>Avoid soft PVC plastic that a baby will mouth, because of lead and cadmium exposure.</li>
            <li>
              Check that battery compartments are screwed shut, and never buy a toy with a loose button
              battery.
            </li>
            <li>
              Skip pull strings for a child under 18 months, and skip anything with a cord long enough to
              loop around a neck.
            </li>
          </ul>
          <p style={{ margin: '0.6rem 0 0' }}>
            <Link href="/questions/button-batteries/">Why button batteries are an emergency</Link>
          </p>
        </div>
      </section>

      <SourceRefs
        ids={['iap-toys', 'bis-toys-qco', 'nhs-choking', 'aap-safesleep', 'skillotoys', 'skillmatics', 'amazon-in']}
        collapsed
      />
    </div>
  );
}
