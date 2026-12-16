import Link from 'next/link';
import { SearchPanel } from '../components/SearchPanel';
import { bands } from '../content/bands';
import { mindForBand } from '../content/mind';
import { allQuestions } from '../content/questions';
import { featureSummary } from '../content/features';

export default function HomePage() {
  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">0 months to 10 years</span>
        <h1>What is forming in your child&apos;s mind now?</h1>
        <p className="lead">
          Attention, language, memory, curiosity, self-control. Pick your child&apos;s age and see what is
          being built, what to do about it today, and what progress looks like.
        </p>
      </section>

      <section aria-label="Choose an age">
        <div className="chip-row" style={{ marginTop: 0 }}>
          {bands.map((b) => (
            <Link key={b.id} href={`/ages/${b.id}/`} className="chip">
              {b.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt3">
        <div className="results-head">
          <h2 style={{ margin: 0 }}>By age</h2>
          <Link className="shelf-all" href="/mind/">
            The full development path
          </Link>
        </div>
        <div className="grid two">
          {bands.map((b) => {
            const stage = mindForBand(b.id);
            return (
              <Link key={b.id} href={`/ages/${b.id}/`} className="card card-link">
                <span className="tag">{b.label}</span>
                <h3 style={{ marginTop: '0.5rem' }}>{stage?.headline ?? b.headline}</h3>
                <p className="small muted mb0">{b.intro.split('.')[0]}.</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt3">
        <h2>Four tracks, for every age</h2>
        <div className="grid two">
          <Link href="/mind/" className="card card-link">
            <span className="tag green">Development</span>
            <h3 style={{ marginTop: '0.5rem' }}>What is forming, and what to do today</h3>
            <p className="small muted mb0">
              Attention, memory, language, problem solving, curiosity and self-control, by band, with
              what progress looks like.
            </p>
          </Link>
          <Link href="/ages/2-4y/" className="card card-link">
            <span className="tag green">Activities</span>
            <h3 style={{ marginTop: '0.5rem' }}>Things you do with your child</h3>
            <p className="small muted mb0">
              Parent-led, mostly with what is already in the house, each with steps and what it builds.
            </p>
          </Link>
          <Link href="/play/" className="card card-link">
            <span className="tag green">Games</span>
            <h3 style={{ marginTop: '0.5rem' }}>Things your child plays</h3>
            <p className="small muted mb0">
              Seven playable games from age 2, plus 34 physical games with rules. No timers, no accounts.
            </p>
          </Link>
          <Link href="/learn/" className="card card-link">
            <span className="tag green">Skills and learning</span>
            <h3 style={{ marginTop: '0.5rem' }}>Reading, numbers, logic and coding</h3>
            <p className="small muted mb0">
              Free first, paid second, with what the child learns and what you have to do.
            </p>
          </Link>
        </div>
      </section>

      <section className="mt3">
        <div className="results-head">
          <h2 style={{ margin: 0 }}>Have a specific question?</h2>
        </div>
        <p className="muted" style={{ marginTop: '-0.2rem' }}>
          {allQuestions.length} answers, each with the source it came from. This is the supporting library,
          not the front door.
        </p>
        <SearchPanel />
      </section>

      <section className="mt3 grid two">
        <div className="card">
          <h3>Built on sources, not opinions</h3>
          <p>
            Every claim names the guideline behind it. Where two bodies disagree, both are shown. Where
            something is our judgement, it is labelled.
          </p>
          <p className="mb0">
            <Link href="/sources/">See all sources</Link> · <Link href="/about/">How this works</Link>
          </p>
        </div>
        <div className="card">
          <h3>{featureSummary.built} features built</h3>
          <p>
            Six age bands, four tracks, 15 languages for children, screen time, sleep and safety, with a
            published list of 100 features and what was deliberately left out.
          </p>
          <p className="mb0">
            <Link href="/features/">Read the feature list</Link> ·{' '}
            <Link href="/compare/">How this compares</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
