import Link from 'next/link';
import { mindStages, domainLabels } from '../../content/mind';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { mindTopics, evidenceGaps } from '../../content/mindPack';

export const metadata = {
  title: 'The development path: what is forming, by age',
  description:
    'Attention, memory, language, problem solving, curiosity and self-control, band by band: what is forming, what to do today, and what progress looks like.',
};

export default function MindPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">The spine of this site</span>
        <h1>What is forming in the mind, and when</h1>
        <p className="lead">
          Six bands, and for each one the parts of the mind that are being built, what a parent can do
          about it today, and what progress actually looks like. Every entry names its source, or says
          it is our judgement.
        </p>
        <div className="chip-row" style={{ marginTop: '0.4rem' }}>
          {bands.map((b) => (
            <a key={b.id} className="chip" href={`#${b.id}`}>
              {b.label}
            </a>
          ))}
        </div>
      </section>

      {mindStages.map((stage) => {
        const band = bands.find((b) => b.id === stage.bandId);
        return (
          <section className="mt3" key={stage.bandId} id={stage.bandId}>
            <div className="shelf-head">
              <h2>
                <Link href={`/ages/${stage.bandId}/`}>{band?.label}</Link>
              </h2>
              <Link className="shelf-all" href={`/ages/${stage.bandId}/`}>
                Everything for this age
              </Link>
            </div>
            <p className="muted" style={{ marginTop: '0.2rem' }}>
              {stage.headline}
            </p>
            <p className="small" style={{ maxWidth: '42rem' }}>
              {stage.intro}
            </p>
            <div className="grid two">
              {stage.entries.map((e) => (
                <div className="card" key={e.domain}>
                  <span className="tag">{domainLabels[e.domain]}</span>
                  <h3 style={{ marginTop: '0.5rem' }}>{e.forming}</h3>
                  <p className="small">{e.why}</p>
                  <p className="small">
                    <strong>Do today:</strong> {e.doToday}
                  </p>
                  <p className="small muted mb0">
                    <strong>Progress:</strong> {e.progress}
                    {e.basis === 'judgement' ? ' · our judgement' : ''}
                  </p>
                </div>
              ))}
            </div>
            <SourceRefs ids={stage.sources} heading={`Sources for ${band?.label}`} />
          </section>
        );
      })}

      <section className="mt3">
        <h2>Where the four tracks fit</h2>
        <ul className="tick">
          <li>
            <strong>Development and mind</strong> is this page: what is forming, and what to do today.
          </li>
          <li>
            <strong>Activities</strong> are things a parent does with the child, mostly with what is at
            home. They sit on each <Link href="/ages/0-12m/">age page</Link>.
          </li>
          <li>
            <strong>Games</strong> are things the child plays: <Link href="/play/">sixteen playable now</Link>{' '}
            from age 2, and 34 physical games with rules.
          </li>
          <li>
            <strong>Skills and learning</strong> is reading, numbers, logic and coding, free first:{' '}
            <Link href="/learn/">see the tracks</Link>.
          </li>
        </ul>
      </section>


      <section className="mt3">
        <div className="shelf-head">
          <h2>One capacity at a time</h2>
          <Link className="shelf-all" href="/evidence/">
            Sold but not supported
          </Link>
        </div>
        <p className="small muted">
          Eight parts of the mind, each with what helps, what does not, and where the evidence is thin.
        </p>
        <div className="grid two">
          {mindTopics.map((t) => (
            <Link key={t.id} href={`/mind/${t.id}/`} className="card card-link">
              <h3>{t.title}</h3>
              <p className="small muted mb0">{t.short}</p>
            </Link>
          ))}
        </div>
        <p className="small muted">
          {evidenceGaps.length} things parents are sold for a child&apos;s mind that the evidence does not
          support: <Link href="/evidence/">read the list with verdicts</Link>.
        </p>
      </section>

      <SourceRefs ids={['unicef-india-ecd', 'nurturing-care', 'harvard-serve-return', 'cdc-milestones', 'aap-literacy', 'nipun-bharat']} />
    </div>
  );
}
