import Link from 'next/link';
import { evidenceGaps } from '../../content/mindPack';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Sold, but not supported',
  description:
    'Sixteen things parents are sold for a child\'s mind, and what the evidence actually says about each one.',
};

const verdictLabel: Record<string, string> = {
  'not-supported': 'Not supported by the evidence',
  overstated: 'True, but sold as more than it is',
  mixed: 'Mixed: some benefit, some hype',
};

export default function EvidencePage() {
  const counts = {
    'not-supported': evidenceGaps.filter((g) => g.verdict === 'not-supported').length,
    overstated: evidenceGaps.filter((g) => g.verdict === 'overstated').length,
    mixed: evidenceGaps.filter((g) => g.verdict === 'mixed').length,
  };

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Sold, but not supported</h1>
        <p className="lead">
          {evidenceGaps.length} things marketed to parents for a child&apos;s mind, each with the verdict and
          what to do instead. Where the evidence is mixed we say so rather than round it to a yes or a no.
        </p>
        <p className="small muted">
          {counts['not-supported']} not supported · {counts.overstated} overstated · {counts.mixed} mixed
        </p>
      </section>

      <div className="stack">
        {evidenceGaps.map((g) => (
          <article className="card" key={g.id} id={g.id}>
            <div className="chip-row">
              <span className="tag">{verdictLabel[g.verdict] ?? g.verdict}</span>
              {g.bands.map((b) => (
                <Link key={b} className="chip" href={`/ages/${b}/`}>
                  {b}
                </Link>
              ))}
            </div>
            <h2 style={{ fontSize: '1.15rem', marginTop: '0.6rem' }}>{g.claim}</h2>
            <p className="mb0">{g.siteLine}</p>
            <p className="small">
              <strong>What the evidence says:</strong> {g.whatEvidenceSays}
            </p>
            <p className="small">
              <strong>Sold as:</strong> {g.soldAs}
            </p>
            <p className="small">
              <strong>Do this instead:</strong> {g.instead}
            </p>
            <SourceRefs ids={g.sources} heading="Sources for this" />
          </article>
        ))}
      </div>

      <p className="small muted">
        More on how this site decides what counts as evidence is on{' '}
        <Link href="/about/">How this works</Link>, and the whole registry is on{' '}
        <Link href="/sources/">Sources</Link>.
      </p>
    </div>
  );
}
