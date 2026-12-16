import { sources, sourceGaps } from '../../content/sources';
import { allQuestions } from '../../content/questions';

export const metadata = {
  title: 'Sources, and where the gaps are',
  description:
    'Every source used on this site, what it covers and what it is used for, plus the topics where no credible source was found.',
};

const groups: { label: string; kind: string }[] = [
  { label: 'Clinical guidelines and standards', kind: 'guideline' },
  { label: 'Milestone and development sources', kind: 'milestones' },
  { label: 'Health and parenting education', kind: 'education' },
  { label: 'Education policy and data (India)', kind: 'policy' },
  { label: 'Market and product data', kind: 'market' },
  { label: 'Sites studied for comparison', kind: 'competitor' },
];

function kindOf(kind: string) {
  if (['clinical-guideline', 'government-standard'].includes(kind)) return 'guideline';
  if (kind === 'development-milestones') return 'milestones';
  if (['health-education'].includes(kind)) return 'education';
  if (kind === 'education-policy') return 'policy';
  if (kind === 'market-catalogue') return 'market';
  return 'competitor';
}

export default function SourcesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Sources</h1>
        <p className="lead">
          {sources.length} sources, all opened and checked on 16 December 2026. Every answer, game,
          product and band page on this site cites at least one of them, or is labelled as a judgement
          call. {allQuestions.length} answers currently cite from this list.
        </p>
      </section>

      {groups.map((g) => {
        const list = sources.filter((s) => kindOf(s.kind) === g.kind);
        if (!list.length) return null;
        return (
          <section className="mt3" key={g.kind}>
            <h2>{g.label}</h2>
            <ul className="clean">
              {list.map((s) => (
                <li key={s.id}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <strong>{s.org}</strong>: {s.title}
                  </a>{' '}
                  <span className="small muted">({s.year})</span>
                  <div className="small">{s.covers}</div>
                  <div className="small muted">Used for: {s.usedFor.join('; ')}</div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="mt3">
        <h2>Gaps: topics where we could not find a credible source</h2>
        <p className="muted">
          These are published rather than filled with a guess. Where a topic like this appears on the
          site, it is labelled as our judgement.
        </p>
        <ul className="clean">
          {sourceGaps.map((g) => (
            <li key={g.topic}>
              <strong>{g.topic}</strong>
              <div className="small muted">{g.whatIsMissing}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
