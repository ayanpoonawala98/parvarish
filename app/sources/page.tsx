// The source registry as tiles: every source grouped by kind, its publisher and
// what it covers on the face, the exact title, link and where the site uses it
// inside. The gaps stay a block of their own, because publishing them is the
// point.

import Link from 'next/link';
import { sources, sourceGaps } from '../../content/sources';
import { allQuestions } from '../../content/questions';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Sources, and where the gaps are',
  description:
    'Every source used on this site, what it covers and what it is used for, plus the topics where no credible source was found.',
};

const CHECKED = 'Dec 2026';

const groups: { key: string; hi: string; label: string; art: ArtName }[] = [
  { key: 'guideline', hi: 'Disha-nirdesh', label: 'Clinical guidelines and standards', art: 'shield' },
  { key: 'milestones', hi: 'Milestones', label: 'Milestones and development', art: 'hand' },
  { key: 'education', hi: 'Sehat ki jaankari', label: 'Health and parenting education', art: 'book' },
  { key: 'policy', hi: 'Niti aur data', label: 'Education policy and data (India)', art: 'star' },
  { key: 'research', hi: 'Research', label: 'Peer-reviewed studies', art: 'pencil' },
  { key: 'market', hi: 'Bazaar ka data', label: 'Market and product data', art: 'blocks' },
  { key: 'competitor', hi: 'Tulna', label: 'Sites studied for comparison', art: 'child' },
];

function shortOrg(org: string) {
  // The tile carries the publisher only: no ISBNs, no long subtitles.
  const cut = org.replace(/\s*\(?ISBN[^)]*\)?/gi, '').split(/[,;]/)[0].trim();
  const first = cut.replace(/[·(]\s*$/, '').trim();
  return first.length > 90 ? `${first.slice(0, 88)}…` : first;
}

function cleanYear(year: string) {
  return year.replace(/\s*\(?ISBN[^)]*\)?/i, '').trim();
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
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="book" size={52} />
        </span>
        <h1>Srot</h1>
        <p className="v-sub">
          {sources.length} sources, each opened and checked in {CHECKED}. Every answer, game, product and
          band page cites at least one of them, or is labelled as a judgement call.
        </p>
      </header>

      {groups.map((g) => {
        const list = sources.filter((s) => kindOf(s.kind) === g.key);
        if (!list.length) return null;
        const entries: VEntry[] = list.map((s) => ({
          key: s.id,
          face: (
            <>
              <span className="v-art">
                <Art name={g.art} size={28} />
              </span>
              <span className="v-label">
                <strong>{shortOrg(s.org)}</strong>
                <span className="v-en">{s.usedFor[0] ?? cleanYear(s.year)}</span>
              </span>
              <span className="v-line">{teaser(s.covers)}</span>
            </>
          ),
          body: (
            <>
              <p className="v-body-text" style={{ margin: '0 0 0.4rem' }}>
                {s.covers}
              </p>
              <p style={{ margin: '0 0 0.4rem', fontSize: '0.85rem' }}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>{' '}
                <span className="muted">({cleanYear(s.year)})</span>
              </p>
              <ul className="v-list" style={{ margin: 0 }}>
                {s.usedFor.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </>
          ),
        }));

        return (
          <section className="v-block" key={g.key} id={g.key}>
            <h2>
              {g.hi}
              <span className="v-h2en">
                {g.label} · {list.length}
              </span>
            </h2>
            <VGroup entries={entries} />
          </section>
        );
      })}

      <section className="v-block" id="gaps">
        <h2>
          Gaps
          <span className="v-h2en">
            {sourceGaps.length} topics where no credible source was found
          </span>
        </h2>
        <div className="v-quiet" style={{ marginBottom: '0.8rem' }}>
          <p style={{ margin: 0 }}>
            Published rather than filled with a guess. Where a topic like this appears on the site, it is
            labelled as our judgement.
          </p>
        </div>
        <VGroup
          entries={sourceGaps.map((g) => ({
            key: g.topic,
            face: (
              <>
                <span className="v-art">
                  <Art name="question" size={28} />
                </span>
                <span className="v-label">
                  <strong>{g.topic}</strong>
                  <span className="v-en">Our judgement</span>
                </span>
                <span className="v-line">{teaser(g.whatIsMissing)}</span>
              </>
            ),
            body: (
              <p className="v-body-text" style={{ margin: 0 }}>
                {g.whatIsMissing}
              </p>
            ),
          }))}
        />
      </section>

      <p className="small muted" style={{ marginTop: '1.2rem' }}>
        {allQuestions.length} answers currently cite from this list. The{' '}
        <Link href="/about/">editorial rules</Link> explain what each label means.
      </p>
    </div>
  );
}
