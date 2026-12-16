import Link from 'next/link';
import { products } from '../../content/products';
import { notToBuy } from '../../content/notToBuy';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Products worth buying, and what not to buy',
  description:
    'Real products sold in India with INR prices checked on 16 December 2026, a safety note on each, and a list of things to avoid.',
};

export default function ProductsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>What to buy, and what to skip</h1>
        <p className="lead">
          {products.length} products that are actually sold in India, with the price we read from the
          seller&apos;s own catalogue on 16 December 2026, what it is for, and the safety concern to check
          before you buy. No affiliate links, no commission, nothing sponsored.
        </p>
      </section>

      {bands.map((b) => {
        const list = products.filter((p) => p.bands.includes(b.id));
        if (!list.length) return null;
        return (
          <section className="mt3" key={b.id}>
            <h2>{b.label}</h2>
            <div className="grid two">
              {list.map((p) => (
                <div className="card" key={p.id}>
                  <span className="tag">{p.category}</span>
                  <h3 style={{ marginTop: '0.5rem' }}>{p.name}</h3>
                  <p className="small muted">
                    ₹{p.priceInr.toLocaleString('en-IN')} · {p.where} ·{' '}
                    {p.priceBasis === 'verified' ? 'price read from the catalogue' : 'market range'} on{' '}
                    {p.checkedOn}
                  </p>
                  <p className="small muted">{p.priceNote}</p>
                  <p>{p.why}</p>
                  <p className="small mb0">
                    <strong>Safety:</strong> {p.safety}
                  </p>
                  {p.url && (
                    <p className="small" style={{ marginTop: '0.5rem' }}>
                      <a href={p.url} target="_blank" rel="noopener noreferrer">
                        See it at {p.where}
                      </a>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <section className="mt3">
        <h2>What not to buy</h2>
        <p className="muted">
          Ten things parents are commonly sold that are unsafe or do not do what the packaging promises.
          Where a guideline supports the warning it says sourced; where it is our recommendation it says
          so.
        </p>
        <div className="grid two">
          {notToBuy.map((n) => (
            <div className="card" key={n.id}>
              <span className={`tag ${n.basis === 'sourced' ? 'green' : 'amber'}`}>{n.basis}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{n.item}</h3>
              <p>{n.why}</p>
              <p className="small mb0">
                <strong>Instead:</strong> {n.instead}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>How to check a toy is safe before you pay</h2>
        <ul className="tick">
          <li>
            Look for the ISI mark and a BIS licence number on the toy or the pack. Toys sold in India
            must be certified under IS 9873 and IS 15644.
          </li>
          <li>
            For a child under 3, test any removable part against a toilet roll tube. If it fits inside,
            it is small enough to choke on.
          </li>
          <li>Avoid soft PVC plastic that a baby will mouth, because of lead and cadmium exposure.</li>
          <li>Check that battery compartments are screwed shut, and never buy a toy with a loose button battery.</li>
          <li>Skip pull strings for a child under 18 months, and skip anything with a cord long enough to loop around a neck.</li>
        </ul>
        <p>
          <Link href="/questions/button-batteries/">Why button batteries are an emergency</Link>
        </p>
      </section>

      <SourceRefs ids={['iap-toys', 'bis-toys-qco', 'nhs-choking', 'aap-safesleep', 'skillotoys', 'skillmatics', 'amazon-in']} />
    </div>
  );
}
