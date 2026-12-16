import Link from 'next/link';
import { precodingBands, precodingMeta } from '../../../content/learningPack';
import { SourceRefs } from '../../../components/SourceRefs';

export const metadata = {
  title: 'Pre-coding with no screen',
  description:
    'Nineteen activities for children 0 to 6 that build the ideas coding is made of: sequencing, patterns, sorting, directions, decomposition, debugging, loops.',
};


/** The pack stores some fields as a string and some as a list; normalise both. */
function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

interface Activity {
  id: string;
  title: string;
  concepts: string[] | string;
  minutes: number;
  people: string;
  materials: string[] | string;
  steps: string[] | string;
  teaches: string;
  evidence: string;
  sourceIds: string[];
  safety?: string;
}

interface PreBand {
  id: string;
  label: string;
  note: string;
  activities: Activity[];
}

export default function PrecodingPage() {
  const bands = precodingBands as unknown as PreBand[];
  const meta = precodingMeta as unknown as {
    title: string;
    purpose: string;
    rule: string;
    conceptOrder: { concept: string; what: string; firstAge: string; note: string }[];
  };

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Pre-coding, with no screen</h1>
        <p className="lead">{meta.purpose}</p>
        <p className="small muted">{meta.rule}</p>
      </section>

      <section>
        <div className="section-label">The ideas, in the order they come</div>
        <div className="grid two">
          {meta.conceptOrder.map((c) => (
            <div className="card" key={c.concept}>
              <strong style={{ textTransform: 'capitalize' }}>{c.concept}</strong>
              <p className="small mb0">{c.what}</p>
              <p className="small muted mb0">
                From {c.firstAge}. {c.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {bands.map((b) => (
        <section key={b.id} className="mt3">
          <div className="shelf-head">
            <h2>{b.label}</h2>
            <Link className="shelf-all" href={`/ages/${b.id}/`}>
              That age page
            </Link>
          </div>
          <p className="small muted">{b.note}</p>
          <div className="stack">
            {b.activities.map((a) => (
              <article className="card" key={a.id}>
                <div className="chip-row">
                  <span className="tag">{a.minutes} min</span>
                  <span className="tag">{a.people}</span>
                  <span className="tag">{a.evidence}</span>
                </div>
                <h3 style={{ marginTop: '0.5rem' }}>{a.title}</h3>
                <p className="small muted">
                  <strong>Builds:</strong> {asList(a.concepts).join(', ')}
                </p>
                {asList(a.materials).length ? (
                  <p className="small">
                    <strong>You need:</strong> {asList(a.materials).join(', ')}
                  </p>
                ) : null}
                <ol className="small">
                  {asList(a.steps).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p className="small mb0">{a.teaches}</p>
                {a.safety ? (
                  <p className="small" style={{ color: 'var(--accent)' }}>
                    <strong>Safety:</strong> {a.safety}
                  </p>
                ) : null}
                <SourceRefs ids={a.sourceIds} heading="Sources for this" />
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
