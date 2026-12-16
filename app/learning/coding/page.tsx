import Link from 'next/link';
import { codingBands, codingMeta, codingTransition, nepNote } from '../../../content/learningPack';
import { SourceRefs } from '../../../components/SourceRefs';

export const metadata = {
  title: 'Coding by age, honestly',
  description:
    'What coding is realistic at each age from 3 to 10, what is not yet, which tools fit and what the national curriculum actually asks for.',
};


/** The pack stores some fields as a string and some as a list; normalise both. */
function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

interface Tool {
  name: string;
  cost: string;
  ages: string;
  why: string;
}

interface CodingBand {
  id: string;
  label: string;
  realistic: string;
  canDo: string[] | string;
  notYet: string[] | string;
  tools: Tool[];
  weeklyPlan: Record<string, string>;
  parentRole: string;
  sourceIds: string[];
}

export default function CodingPage() {
  const bands = codingBands as unknown as CodingBand[];
  const meta = codingMeta as unknown as {
    title: string;
    headline: string;
    honestLine: string;
    evidenceSummary: { claim: string; whatEvidenceSays: string; sourceIds: string[] }[];
  };
  const nep = nepNote as unknown as { text: string; whatItMeans: string; sourceIds: string[] };
  const trans = codingTransition as unknown as { question: string; answer: string; sourceIds: string[] };

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Coding by age, honestly</h1>
        <p className="lead">{meta.headline}</p>
        <p className="small muted">{meta.honestLine}</p>
      </section>

      <div className="card">
        <div className="section-label">What the curriculum actually says</div>
        <p className="mb0">{nep.text}</p>
        <p className="small mb0">{nep.whatItMeans}</p>
        <SourceRefs ids={nep.sourceIds} heading="Sources for this" />
      </div>

      {bands.map((b) => (
        <section key={b.id} className="mt3">
          <div className="shelf-head">
            <h2>{b.label}</h2>
            <Link className="shelf-all" href={`/ages/${b.id}/`}>
              That age page
            </Link>
          </div>
          <p>{b.realistic}</p>
          <div className="grid two">
            <div className="card">
              <div className="section-label">What they can do</div>
              <ul className="tick small">
                {asList(b.canDo).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <div className="section-label">Not yet, and that is fine</div>
              <ul className="clean small">
                {asList(b.notYet).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          {b.tools.length ? (
            <div className="stack mt2">
              {b.tools.map((t) => (
                <div className="card" key={t.name}>
                  <strong>{t.name}</strong>{' '}
                  <span className="small muted">
                    {t.ages} · {t.cost}
                  </span>
                  <p className="small mb0">{t.why}</p>
                </div>
              ))}
            </div>
          ) : null}

          <p className="small">
            <strong>Your role:</strong> {b.parentRole}
          </p>
          <SourceRefs ids={b.sourceIds} heading="Sources for this age" />
        </section>
      ))}

      <section className="mt3">
        <h2>{trans.question}</h2>
        <p>{trans.answer}</p>
        <SourceRefs ids={trans.sourceIds} heading="Sources for this" />
      </section>

      {Array.isArray(meta.evidenceSummary) ? (
        <section className="mt3">
          <h2>What the evidence actually shows</h2>
          <div className="stack">
            {meta.evidenceSummary.map((e) => (
              <div className="card" key={e.claim}>
                <strong>{e.claim}</strong>
                <p className="small mb0">{e.whatEvidenceSays}</p>
                <SourceRefs ids={e.sourceIds} heading="Sources for this" />
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
