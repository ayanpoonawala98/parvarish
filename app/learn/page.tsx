import Link from 'next/link';
import { skillSteps } from '../../content/learningPath';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Skills and learning: reading, numbers, logic and coding',
  description:
    'Free resources first and marked free, paid programmes second with honest cost notes, what the child actually learns, and what a parent has to do. Including when coding makes sense and when it does not.',
};

const trackLabels: Record<string, string> = {
  reading: 'Reading',
  numbers: 'Numbers',
  logic: 'Logic and sequencing',
  coding: 'Coding',
  programme: 'Paid programmes',
};

export default function LearnPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">Skills and learning</span>
        <h1>Reading, numbers, logic and coding</h1>
        <p className="lead">
          Free resources come first and are marked free. Paid programmes come second, with what they
          cost in practice stated honestly. For every item: what the child actually learns, what you have
          to do, and what the screen-time guidance says about it.
        </p>
        <div className="chip-row" style={{ marginTop: '0.4rem' }}>
          {bands.map((b) => (
            <a key={b.id} className="chip" href={`#${b.id}`}>
              {b.label}
            </a>
          ))}
        </div>
      </section>

      <div className="card" style={{ borderColor: 'var(--accent)', background: 'var(--accent-soft)' }}>
        <h2 style={{ fontSize: '1.1rem' }}>The honest position on coding</h2>
        <p>
          Coding for young children has a lot of hype around it. What the free tools actually build is
          sequencing, debugging and persistence: you make a plan, it fails, you fix it. That is worth
          having, and it is not the same as making a child smarter.
        </p>
        <p className="mb0">
          Before about 4, the same skills are built with hands and objects, and the guidance this site
          cites does not support screens below 2 at all. ScratchJr is designed for ages 5 to 7 and Scratch
          for older children; both are free. Paid coding classes for a 5 year old mostly do what the free
          app does. You can skip all of it until 5 and lose nothing.
        </p>
      </div>

      {bands.map((b) => {
        const steps = skillSteps.filter((s) => s.bandId === b.id);
        if (!steps.length) return null;
        return (
          <section className="mt3" key={b.id} id={b.id}>
            <div className="shelf-head">
              <h2>
                <Link href={`/ages/${b.id}/`}>{b.label}</Link>
              </h2>
              <Link className="shelf-all" href={`/ages/${b.id}/`}>
                Everything for this age
              </Link>
            </div>
            <div className="grid two">
              {steps.map((s) => (
                <div className="card" key={s.id}>
                  <span className="tag">{trackLabels[s.track] ?? s.track}</span>
                  <h3 style={{ marginTop: '0.5rem' }}>{s.title}</h3>
                  <p className="small">{s.what}</p>
                  <p className="small">
                    <strong>Free:</strong> {s.free}
                  </p>
                  {s.paid && (
                    <p className="small">
                      <strong>Paid:</strong> {s.paid}
                    </p>
                  )}
                  <p className="small">
                    <strong>Screen:</strong> {s.screen}
                  </p>
                  <p className="small">
                    <strong>What the child learns:</strong> {s.learns}
                  </p>
                  <p className="small muted mb0">
                    <strong>Your job:</strong> {s.parentRole}
                    {s.basis === 'judgement' ? ' · our judgement' : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>
        );
      })}

      <p className="small muted mt3">
        Prices for paid programmes change constantly and vary by city. Where we could not check a current
        price we say so rather than quoting one. See the{' '}
        <Link href="/sources/">published gaps</Link>.
      </p>

      <SourceRefs ids={['scratchjr', 'scratch', 'aap-literacy', 'nipun-bharat', 'aser-2024', 'iap-screen', 'cdc-milestones']} />
    </div>
  );
}
