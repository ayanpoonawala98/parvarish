// The competitive study as tiles: one per site studied, opening into what it
// does well, where it fails a parent, and what this site does instead. The
// retailer block does the same for how sellers label products by age.

import Link from 'next/link';
import { competitors, productMapping } from '../../content/compare';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'How this compares to other parenting sites',
  description:
    'What FirstCry Parenting, Parentune, MomJunction, UNICEF, ZERO TO THREE, Pathways, NHS Start for Life, Kinedu and BabySparks each do well, where they fail a parent, and what this site does differently.',
};

const kindOf: Record<string, { en: string; art: ArtName }> = {
  'firstcry-parenting': { en: "Indian retailer's content site", art: 'child' },
  parentune: { en: 'Indian community site', art: 'question' },
  momjunction: { en: 'Indian article site', art: 'book' },
  'unicef-india': { en: 'International organisation', art: 'shield' },
  'zero-to-three': { en: 'International organisation', art: 'shield' },
  pathways: { en: 'International organisation', art: 'shield' },
  'nhs-start-for-life': { en: 'National health service', art: 'shield' },
  kinedu: { en: 'Subscription app', art: 'phone' },
  babysparks: { en: 'Subscription app', art: 'phone' },
};

export default function ComparePage() {
  const siteEntries: VEntry[] = competitors.map((c) => {
    const kind = kindOf[c.id] ?? { en: 'Parenting site', art: 'star' as ArtName };
    return {
      key: c.id,
      face: (
        <>
          <span className="v-art">
            <Art name={kind.art} size={28} />
          </span>
          <span className="v-label">
            <strong>{c.name}</strong>
            <span className="v-en">{kind.en}</span>
          </span>
          <span className="v-line">{teaser(c.weDo)}</span>
        </>
      ),
      body: (
        <>
          <dl className="v-rows">
            <div className="v-row">
              <dt>Kya hai</dt>
              <dd>{c.what}</dd>
            </div>
            <div className="v-row">
              <dt>Kaam karta hai</dt>
              <dd>
                <ul className="v-marks v-marks-yes" style={{ margin: 0 }}>
                  {c.works.map((w) => (
                    <li key={w}>
                      <span className="m" aria-hidden="true">
                        ✓
                      </span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="v-row">
              <dt>Dikkat</dt>
              <dd>
                <ul className="v-marks v-marks-no" style={{ margin: 0 }}>
                  {c.fails.map((w) => (
                    <li key={w}>
                      <span className="m" aria-hidden="true">
                        ✕
                      </span>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="v-row">
              <dt>Hum kya karte hain</dt>
              <dd>{c.weDo}</dd>
            </div>
          </dl>
          <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
            <a href={c.url} target="_blank" rel="noopener noreferrer">
              Visit {c.name}
            </a>
          </p>
          <SourceRefs ids={c.sources} heading="Sources" collapsed />
        </>
      ),
    };
  });

  const retailerEntries: VEntry[] = productMapping.map((p) => ({
    key: p.retailer,
    face: (
      <>
        <span className="v-art">
          <Art name="blocks" size={28} />
        </span>
        <span className="v-label">
          <strong>{p.retailer}</strong>
          <span className="v-en">How it labels age</span>
        </span>
        <span className="v-line">{teaser(p.mapping)}</span>
      </>
    ),
    body: (
      <>
        <dl className="v-rows">
          <div className="v-row">
            <dt>Kaise</dt>
            <dd>{p.mapping}</dd>
          </div>
          <div className="v-row">
            <dt>Sahi kahan</dt>
            <dd>{p.sound}</dd>
          </div>
          <div className="v-row">
            <dt>Marketing</dt>
            <dd>{p.marketing}</dd>
          </div>
        </dl>
        <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
          <a href={p.url} target="_blank" rel="noopener noreferrer">
            Visit {p.retailer}
          </a>
        </p>
        <SourceRefs ids={p.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="star" size={52} />
        </span>
        <h1>Tulna</h1>
        <p className="v-sub">
          {competitors.length} sites were studied before this one was built: four Indian, three
          international organisations, and two subscription apps. What each does well is copied where it
          works. What each does badly is the reason this site exists.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kya-kya dekha
          <span className="v-h2en">Every site studied, and what we took from it</span>
        </h2>
        <VGroup entries={siteEntries} />
      </section>

      <section className="v-block">
        <h2>
          Retailer ka age label
          <span className="v-h2en">
            How Indian retailers map products to age ·{' '}
            <Link href="/products/">what we recommend instead</Link>
          </span>
        </h2>
        <div className="v-quiet" style={{ marginBottom: '0.8rem' }}>
          <p style={{ margin: 0 }}>
            The product advice on this site was checked against how these sellers label their own
            catalogues: where the age mapping is sound, and where it is marketing.
          </p>
        </div>
        <VGroup entries={retailerEntries} />
      </section>

      <SourceRefs
        ids={[
          'firstcry-parenting',
          'parentune',
          'momjunction',
          'unicef-india-ecd',
          'ztt-resources',
          'pathways',
          'nhs-start-for-life',
          'kinedu',
          'babysparks',
          'parentshala',
        ]}
        collapsed
      />
    </div>
  );
}
