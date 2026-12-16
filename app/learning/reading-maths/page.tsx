import Link from 'next/link';
import { readingBands, readingMeta } from '../../../content/learningPack';
import { SourceRefs } from '../../../components/SourceRefs';

export const metadata = {
  title: 'Reading and maths, band by band',
  description:
    'What to do now for reading, numbers and problem solving at each age, why it matters, and what to skip.',
};


/** The pack stores some fields as a string and some as a list; normalise both. */
function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

interface Strand {
  now: string[] | string;
  why: string;
  skip: string[] | string;
  sourceIds: string[];
}

interface ReadingBand {
  id: string;
  label: string;
  reading: Strand;
  numbers: Strand;
  problemSolving: Strand;
}

export default function ReadingMathsPage() {
  const bands = readingBands as unknown as ReadingBand[];
  const meta = readingMeta as unknown as { title: string; frame: string; indiaReality: string; sourceIds: string[] };

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Reading and maths, band by band</h1>
        <p className="lead">{meta.frame}</p>
      </section>

      <div className="card">
        <div className="section-label">What is actually typical in India</div>
        <p className="mb0">{meta.indiaReality}</p>
        <SourceRefs ids={meta.sourceIds} heading="Sources for this" />
      </div>

      {bands.map((b) => (
        <section key={b.id} className="mt3">
          <div className="shelf-head">
            <h2>{b.label}</h2>
            <Link className="shelf-all" href={`/ages/${b.id}/`}>
              That age page
            </Link>
          </div>
          <div className="stack">
            {(
              [
                ['Reading', b.reading],
                ['Numbers', b.numbers],
                ['Problem solving', b.problemSolving],
              ] as [string, Strand][]
            ).map(([name, s]) => (
              <div className="card" key={name}>
                <div className="section-label">{name}</div>
                <ul className="tick small">
                  {asList(s.now).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                <p className="small mb0">{s.why}</p>
                {asList(s.skip).length ? (
                  <p className="small muted mb0">
                    <strong>Skip:</strong> {asList(s.skip).join(' ')}
                  </p>
                ) : null}
                <SourceRefs ids={s.sourceIds} heading="Sources for this" />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
