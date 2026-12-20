import { sources, sourceGaps } from '../../content/sources';
import { allQuestions } from '../../content/questions';

export const metadata = {
  title: 'Sources, and where the gaps are',
  description:
    'Every source used on this site, what it covers and what it is used for, plus the topics where no credible source was found.',
};

const CHECKED = 'Dec 2026';

const groups: { key: string; label: string }[] = [
  { key: 'guideline', label: 'Clinical guidelines and standards' },
  { key: 'milestones', label: 'Milestones and development' },
  { key: 'education', label: 'Health and parenting education' },
  { key: 'policy', label: 'Education policy and data (India)' },
  { key: 'research', label: 'Peer-reviewed studies' },
  { key: 'market', label: 'Market and product data' },
  { key: 'competitor', label: 'Sites studied for comparison' },
];

function shortOrg(org: string) {
  // The eyebrow line carries the publisher only: no ISBNs, no long subtitles.
  const cut = org.replace(/\s*\(?ISBN[^)]*\)?/gi, '').split(/[,;]/)[0].trim();
  const first = cut.replace(/[·(]\s*$/, '').trim();
  return first.length > 90 ? `${first.slice(0, 88)}…` : first;
}

function kindOf(kind: string) {
  if (['clinical-guideline', 'government-standard'].includes(kind)) return 'guideline';
  if (kind === 'development-milestones') return 'milestones';
  if (kind === 'health-education') return 'education';
  if (kind === 'education-policy') return 'policy';
  if (kind === 'market-catalogue') return 'market';
  if (kind === 'peer-reviewed') return 'research';
  return 'competitor';
}

export default function SourcesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Sources</h1>
        <p className="lead">
          {sources.length} sources, each opened and checked in {CHECKED}. Every answer, game, product and
          band page cites at least one of them, or is labelled as a judgement call.
        </p>
      </section>

      <nav className="chip-row no-print" style={{ marginTop: 0 }} aria-label="Source categories">
        {groups.map((g) => (
          <a key={g.key} className="chip" href={`#${g.key}`}>
            {g.label}
          </a>
        ))}
        <a className="chip" href="#gaps">
          Gaps
        </a>
      </nav>

      {groups.map((g) => {
        const list = sources.filter((s) => kindOf(s.kind) === g.key);
        if (!list.length) return null;
        return (
          <details className="mt3" key={g.key} id={g.key} open={g.key === 'guideline'}>
            <summary style={{ cursor: 'pointer', minHeight: '44px', display: 'block', padding: '0.4rem 0' }}>
              <h2 style={{ margin: 0 }}>
                {g.label} <span className="muted small">({list.length})</span>
              </h2>
            </summary>
            <div className="grid two">
              {list.map((s) => {
                const shown = s.usedFor.slice(0, 2);
                const rest = s.usedFor.slice(2);
                return (
                  <div className="card source-card" key={s.id}>
                    <div className="source-org">
                      {shortOrg(s.org)} · {s.year.replace(/\s*\(?ISBN[^)]*\)?/i, '').trim()}
                    </div>
                    <a className="source-title" href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.title}
                    </a>
                    <p className="source-desc">{s.covers}</p>
                    <div className="chip-row" style={{ marginTop: 0 }}>
                      {shown.map((u) => (
                        <span key={u} className="tag">
                          {u}
                        </span>
                      ))}
                      {rest.length > 0 && (
                        <details>
                          <summary className="tag" style={{ cursor: 'pointer', listStyle: 'none' }}>
                            +{rest.length} more
                          </summary>
                          <div className="chip-row" style={{ marginTop: '0.4rem' }}>
                            {rest.map((u) => (
                              <span key={u} className="tag">
                                {u}
                              </span>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        );
      })}

      <section className="mt3" id="gaps">
        <h2>Gaps: topics where no credible source was found</h2>
        <p className="muted">
          Published rather than filled with a guess. Where a topic like this appears on the site, it is
          labelled as our judgement.
        </p>
        <ul className="clean">
          {sourceGaps.map((g) => (
            <li key={g.topic}>
              <div className="row">
                <strong>{g.topic}</strong>
                <div className="small muted">{g.whatIsMissing}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="small muted mt3">
        {allQuestions.length} answers currently cite from this list.
      </p>
    </div>
  );
}
