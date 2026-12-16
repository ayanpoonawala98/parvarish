import Link from 'next/link';
import { SearchPanel } from '../components/SearchPanel';
import { bands } from '../content/bands';
import { concerns, allQuestions } from '../content/questions';
import { featureSummary } from '../content/features';

const startHere = [
  'sleep-through-night',
  'not-walking-15m',
  'not-talking-25',
  'screen-2-4',
  'fever-when-to-worry',
  'tantrums-start',
  'reading-behind',
  'picky-eating',
];

export default function HomePage() {
  const starters = startHere
    .map((s) => allQuestions.find((q) => q.slug === s))
    .filter(Boolean);

  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">0 months to 10 years</span>
        <h1>Ask anything about your child.</h1>
        <p className="lead">
          One search, one short answer, and the source it came from. Every page here is built on
          published guidance from the World Health Organization, the US CDC, the NHS, UNICEF and the
          Indian Academy of Pediatrics. No filler, no ads, nothing to buy.
        </p>
        <SearchPanel />
        <div className="chip-row">
          {bands.map((b) => (
            <Link key={b.id} className="chip" href={`/ages/${b.id}/`}>
              {b.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt2">
        <h2>Questions parents actually ask</h2>
        <div className="grid two">
          {starters.map((q) => (
            <Link key={q!.slug} href={`/questions/${q!.slug}/`} className="card card-link">
              <h3>{q!.question}</h3>
              <p className="small muted mb0">{q!.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>Browse by age</h2>
        <p className="muted">Reading, learning, games, products and milestones, matched to the age.</p>
        <div className="grid three">
          {bands.map((b) => (
            <Link key={b.id} href={`/ages/${b.id}/`} className="card card-link band-card">
              <span className="short">{b.short}</span>
              <span className="age">{b.label}</span>
              <strong>{b.headline}</strong>
              <span className="small muted">{b.intro.slice(0, 110)}…</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt3">
        <h2>Browse by concern</h2>
        <div className="chip-row">
          {concerns.map((c) => (
            <Link key={c.id} className="chip" href={`/questions/?concern=${c.id}`}>
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mt3 grid two">
        <div className="card">
          <h3>Built on sources, not opinions</h3>
          <p>
            Every answer names the guideline behind it. Where two bodies disagree, both are shown. Where
            something is our judgement rather than a sourced fact, it is labelled.
          </p>
          <p className="mb0">
            <Link href="/sources/">See all sources</Link> · <Link href="/about/">How this works</Link>
          </p>
        </div>
        <div className="card">
          <h3>{allQuestions.length} answers, {featureSummary.built} features built</h3>
          <p>
            A question-first library across six age bands, plus screen time, sleep, safety, 15 languages
            for children and a published list of 100 features.
          </p>
          <p className="mb0">
            <Link href="/features/">Read the feature list</Link> ·{' '}
            <Link href="/compare/">How this compares to other sites</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
