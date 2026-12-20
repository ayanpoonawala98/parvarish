// The evidence page as verdict cards: a colour and a word for the state, the
// claim in a line, the source small underneath, and the detail one tap down.

import Link from 'next/link';
import { evidenceGaps } from '../../content/mindPack';
import { SourceRefs } from '../../components/SourceRefs';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'Sold, but not supported',
  description:
    'Sixteen things parents are sold for a child\'s mind, and what the evidence actually says about each one.',
};

const verdictLabel: Record<string, string> = {
  'not-supported': 'Support nahi',
  overstated: 'Badha-chadha kar becha',
  mixed: 'Milaa-julaa',
};

const verdictEn: Record<string, string> = {
  'not-supported': 'Not supported by the evidence',
  overstated: 'True, but sold as more than it is',
  mixed: 'Mixed: some benefit, some hype',
};

const verdictDot: Record<string, string> = {
  'not-supported': 'v-dot-bad',
  overstated: 'v-dot-mid',
  mixed: 'v-dot-ok',
};

function firstSentence(s: string) {
  const t = (s || '').trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : t).trim();
}

export default function EvidencePage() {
  const counts = {
    'not-supported': evidenceGaps.filter((g) => g.verdict === 'not-supported').length,
    overstated: evidenceGaps.filter((g) => g.verdict === 'overstated').length,
    mixed: evidenceGaps.filter((g) => g.verdict === 'mixed').length,
  };

  const entries: VEntry[] = evidenceGaps.map((g) => ({
    key: g.id,
    face: (
      <>
        <span className={`v-dot ${verdictDot[g.verdict] ?? 'v-dot-mid'}`} aria-hidden="true" />
        <span className="v-label">
          <strong>{g.claim}</strong>
          <span className="v-en">{verdictLabel[g.verdict] ?? g.verdict}</span>
        </span>
      </>
    ),
    body: (
      <>
        <dl className="v-rows">
          <div className="v-row">
            <dt>Evidence</dt>
            <dd>{firstSentence(g.whatEvidenceSays)}</dd>
          </div>
          <div className="v-row">
            <dt>Beche kaise</dt>
            <dd>{firstSentence(g.soldAs)}</dd>
          </div>
          <div className="v-row">
            <dt>Isko karo</dt>
            <dd>{firstSentence(g.instead)}</dd>
          </div>
        </dl>
        <details className="v-more">
          <summary>Pura padho</summary>
          <p>{g.siteLine}</p>
          <p>
            <strong>What the evidence says:</strong> {g.whatEvidenceSays}
          </p>
          <p>
            <strong>Sold as:</strong> {g.soldAs}
          </p>
          <p>
            <strong>Do this instead:</strong> {g.instead}
          </p>
        </details>
        {g.bands.length ? (
          <p className="small" style={{ margin: '0.2rem 0 0' }}>
            Ages:{' '}
            {g.bands.map((b, i) => (
              <span key={b}>
                {i > 0 ? ' · ' : ''}
                <Link href={`/ages/${b}/`}>{b}</Link>
              </span>
            ))}
          </p>
        ) : null}
        <SourceRefs ids={g.sources} heading="Sources for this" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <section className="hero">
        <h1>Sold, but not supported</h1>
        <p className="lead">
          {evidenceGaps.length} claims parents are sold for a child&apos;s mind:{' '}
          {counts['not-supported']} not supported by the evidence and {counts.overstated} true but sold as
          more than they are. Each card carries what the evidence actually says and what to do instead.
        </p>
        <div className="v-counts">
          {counts['not-supported'] > 0 ? (
            <div>
              <b>{counts['not-supported']}</b>
              <span className="v-state">
                <span className="v-dot v-dot-bad" aria-hidden="true" />
                Support nahi
              </span>
            </div>
          ) : null}
          {counts.overstated > 0 ? (
            <div>
              <b>{counts.overstated}</b>
              <span className="v-state">
                <span className="v-dot v-dot-mid" aria-hidden="true" />
                Badha-chadha
              </span>
            </div>
          ) : null}
          {counts.mixed > 0 ? (
            <div>
              <b>{counts.mixed}</b>
              <span className="v-state">
                <span className="v-dot v-dot-ok" aria-hidden="true" />
                Milaa-julaa
              </span>
            </div>
          ) : null}
        </div>
      </section>

      <section className="v-block">
        <h2>
          Solah dawe
          <span className="v-h2en">Sixteen claims, tap one for the detail</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <p className="small muted">
        More on how this site decides what counts as evidence is on{' '}
        <Link href="/about/">How this works</Link>, and the whole registry is on{' '}
        <Link href="/sources/">Sources</Link>.
      </p>
    </div>
  );
}
