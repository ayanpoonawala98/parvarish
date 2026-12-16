import Link from 'next/link';
import { planBands, planMeta } from '../../../content/learningPack';

export const metadata = {
  title: 'A four-week starter plan',
  description:
    'Four weeks per age band: what to read, what to do and what to say, built from the pre-coding activities.',
};


/** The pack stores some fields as a string and some as a list; normalise both. */
function asList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((v) => String(v));
  if (value === null || value === undefined || value === '') return [];
  return [String(value)];
}

interface Week {
  week: number;
  read: string;
  do: string;
  say: string;
}

interface PlanBand {
  id: string;
  weeks: Week[];
}

export default function PlanPage() {
  const bands = planBands as unknown as PlanBand[];
  const meta = planMeta as unknown as { title: string; howToUse: string; rules: string[] };

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Four weeks, one band at a time</h1>
        <p className="lead">{meta.howToUse}</p>
      </section>

      <div className="card">
        <div className="section-label">Before you start</div>
        <ul className="clean small mb0">
          {asList(meta.rules).map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      {bands.map((b) => (
        <section key={b.id} className="mt3">
          <div className="shelf-head">
            <h2>{b.id}</h2>
            <Link className="shelf-all" href={`/ages/${b.id}/`}>
              That age page
            </Link>
          </div>
          <div className="stack">
            {b.weeks.map((w) => (
              <div className="card" key={w.week}>
                <div className="section-label">Week {w.week}</div>
                <p className="small mb0">
                  <strong>Read:</strong> {w.read}
                </p>
                <p className="small mb0">
                  <strong>Do:</strong> {w.do}
                </p>
                <p className="small muted mb0">
                  <strong>Say:</strong> {w.say}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
