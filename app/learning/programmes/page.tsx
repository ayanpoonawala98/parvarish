import { doNotBother, freeProgrammes, paidProgrammes, programmesMeta } from '../../../content/learningPack';
import { SourceRefs } from '../../../components/SourceRefs';

export const metadata = {
  title: 'Programmes: free first, paid honestly',
  description:
    'Eight free learning programmes worth using, six paid ones with honest cost notes, and twelve things to skip.',
};


/** The pack stores some fields as a string and some as a list; normalise both. */
function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

interface Free {
  id: string;
  name: string;
  who: string;
  cost: string;
  ages: string;
  url: string;
  good: string;
  watch: string;
  evidence: string;
  sourceIds: string[];
}

interface Paid {
  id: string;
  name: string;
  what: string;
  costNote: string;
  honest: string;
  worthItIf: string;
  skipIf: string;
  evidence: string;
  sourceIds: string[];
}

interface Skip {
  id: string;
  name: string;
  why: string;
  sourceIds: string[];
}

export default function ProgrammesPage() {
  const meta = programmesMeta as unknown as { title: string; rule: string; howToJudge: string[]; sourceIds: string[] };
  const free = freeProgrammes as unknown as Free[];
  const paid = paidProgrammes as unknown as Paid[];
  const skip = doNotBother as unknown as Skip[];

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Programmes: free first</h1>
        <p className="lead">{meta.rule}</p>
      </section>

      <section>
        <h2>Free, and worth your time</h2>
        <div className="stack">
          {free.map((p) => (
            <article className="card" key={p.id}>
              <div className="chip-row">
                <span className="tag green">Free</span>
                <span className="tag">{p.ages}</span>
                <span className="tag">{p.evidence}</span>
              </div>
              <h3 style={{ marginTop: '0.5rem' }}>
                <a href={p.url} target="_blank" rel="noreferrer noopener">
                  {p.name}
                </a>
              </h3>
              <p className="small muted">
                <strong>Who it is for:</strong> {p.who}
              </p>
              <p className="small mb0">{p.good}</p>
              <p className="small muted mb0">
                <strong>Watch out:</strong> {p.watch}
              </p>
              <SourceRefs ids={p.sourceIds} heading="Sources for this" />
            </article>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>Paid, with the cost note we could actually verify</h2>
        <p className="small muted">
          Prices are quoted on enquiry for some providers. Where that is the case, this page says so
          rather than inventing a number.
        </p>
        <div className="stack">
          {paid.map((p) => (
            <article className="card" key={p.id}>
              <div className="chip-row">
                <span className="tag">{p.evidence}</span>
              </div>
              <h3 style={{ marginTop: '0.5rem' }}>{p.name}</h3>
              <p className="small">{p.what}</p>
              <p className="small">
                <strong>Cost:</strong> {p.costNote}
              </p>
              <p className="small">{p.honest}</p>
              <p className="small mb0">
                <strong>Worth it if:</strong> {p.worthItIf} <strong>Skip if:</strong> {p.skipIf}
              </p>
              <SourceRefs ids={p.sourceIds} heading="Sources for this" />
            </article>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>Do not bother</h2>
        <ul className="clean">
          {skip.map((s) => (
            <li key={s.id}>
              <strong>{s.name}</strong>
              <div className="small muted">{s.why}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt3">
        <h2>Five questions to ask any provider</h2>
        <ol className="small">
          {asList(meta.howToJudge).map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
        <SourceRefs ids={meta.sourceIds} heading="Sources for this" />
      </section>
    </div>
  );
}
