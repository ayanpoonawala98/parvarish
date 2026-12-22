// Reading as tiles, one per age band: the headline on the surface, then when to
// start, how much, how to do it, what to read and what to avoid inside the tile.

import Link from 'next/link';
import { reading } from '../../content/reading';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { bandArt, bandShort, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Reading with children, from birth to 10',
  description:
    'What to read, how long, and how to do it at each age, from board books with a newborn to keeping a nine year old reading.',
};

export default function ReadingPage() {
  const entries: VEntry[] = reading.map((r) => {
    const band = bands.find((b) => b.id === r.bandId);
    return {
      key: r.bandId,
      face: (
        <>
          <span className="v-art">
            <Art name={bandArt[r.bandId] ?? 'book'} size={30} />
          </span>
          <span className="v-label">
            <strong>{bandShort(band?.label ?? r.bandId)}</strong>
            <span className="v-en">{r.headline}</span>
          </span>
          <span className="v-line">{teaser(r.howMuch)}</span>
        </>
      ),
      body: (
        <>
          <dl className="v-rows">
            <div className="v-row">
              <dt>Kab shuru</dt>
              <dd>{r.whenToStart}</dd>
            </div>
            <div className="v-row">
              <dt>Kitna</dt>
              <dd>{r.howMuch}</dd>
            </div>
          </dl>

          <details className="v-more" open>
            <summary>Kaise padhein</summary>
            <ul className="v-marks v-marks-yes">
              {r.howTo.map((h) => (
                <li key={h}>
                  <span className="m" aria-hidden="true">
                    ✓
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </details>

          <details className="v-more">
            <summary>Kya padhein</summary>
            <ul className="v-list">
              {r.whatToRead.map((w) => (
                <li key={w.title}>
                  <strong>{w.title}</strong>
                  <div className="small muted">{w.why}</div>
                </li>
              ))}
            </ul>
          </details>

          <details className="v-more">
            <summary>Kya na karein</summary>
            <ul className="v-marks v-marks-no">
              {r.pitfalls.map((p) => (
                <li key={p}>
                  <span className="m" aria-hidden="true">
                    ✕
                  </span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </details>

          <p className="small" style={{ margin: '0.3rem 0' }}>
            <Link href={`/ages/${r.bandId}/`}>Everything for this age</Link>
          </p>
          <SourceRefs ids={r.sources} heading="Sources" collapsed />
        </>
      ),
    };
  });

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="book" size={52} />
        </span>
        <h1>Padhna</h1>
        <p className="v-sub">
          The AAP recommends reading with children from infancy. What changes with age is the book, the
          length, and what you do while you read.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Umar ke hisaab se
          <span className="v-h2en">Reading, band by band</span>
        </h2>
        <VGroup entries={entries} />
      </section>
    </div>
  );
}
