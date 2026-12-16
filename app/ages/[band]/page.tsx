import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bands, bandIds, bandById } from '../../../content/bands';
import { reading } from '../../../content/reading';
import { learningByBand } from '../../../content/learning';
import { gamesByBand } from '../../../content/games';
import { productsByBand } from '../../../content/products';
import { milestonesByBand, schoolStageGoals } from '../../../content/milestones';
import { questionsForBand } from '../../../content/questions';
import { screenTimeLimits } from '../../../content/screenTime';
import { SourceRefs } from '../../../components/SourceRefs';
import { SearchPanel } from '../../../components/SearchPanel';

export function generateStaticParams() {
  return bandIds.map((band) => ({ band }));
}

export async function generateMetadata({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) return {};
  return {
    title: `${b.label}: reading, learning, games and products`,
    description: b.intro,
  };
}

export default async function BandPage({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) notFound();

  const guide = reading.find((r) => r.bandId === b.id)!;
  const learning = learningByBand(b.id);
  const games = gamesByBand(b.id);
  const products = productsByBand(b.id);
  const milestones = milestonesByBand(b.id);
  const school = schoolStageGoals.find((s) => s.bandId === b.id);
  const questions = questionsForBand(b.id);
  const idx = bandIds.indexOf(b.id);
  const prev = idx > 0 ? bandById(bandIds[idx - 1]) : null;
  const next = idx < bandIds.length - 1 ? bandById(bandIds[idx + 1]) : null;

  return (
    <div className="wrap">
      <section className="hero">
        <span className="kicker">{b.short}</span>
        <h1>{b.label}</h1>
        <p className="lead">{b.intro}</p>
        <SearchPanel initialBand={b.id} />
      </section>

      <section className="grid two">
        <div className="card">
          <h2>What is usually happening</h2>
          <ul className="tick">
            {b.whatsHappening.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <SourceRefs ids={b.sources} heading="Where this comes from" />
        </div>
        <div className="card">
          <h2>What to focus on</h2>
          <ul className="tick">
            {b.parentFocus.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt3">
        <h2>Reading at this age</h2>
        <div className="card">
          <h3>{guide.headline}</h3>
          <p>
            <strong>When to start:</strong> {guide.whenToStart}
          </p>
          <p>
            <strong>How much:</strong> {guide.howMuch}
          </p>
          <ul className="tick">
            {guide.howTo.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          <p className="mb0">
            <Link href="/reading/">Full reading guide</Link>
          </p>
          <SourceRefs ids={guide.sources} />
        </div>
      </section>

      <section className="mt3">
        <h2>Learning: what to expect, and what is still normal</h2>
        <div className="grid two">
          {learning.map((l) => (
            <div className="card" key={l.id}>
              <span className="tag green">{l.domain}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{l.skill}</h3>
              <p>{l.expectBy}</p>
              <p className="small muted">
                <strong>Reality check:</strong> {l.reality}
              </p>
              <p className="small mb0">
                <strong>What helps:</strong> {l.howToHelp}
              </p>
            </div>
          ))}
        </div>
        {school && (
          <div className="card mt2">
            <h3>{school.headline}</h3>
            <ul className="tick">
              {school.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <SourceRefs ids={school.sources} />
          </div>
        )}
      </section>

      <section className="mt3">
        <h2>Mind games for {b.short.toLowerCase()}</h2>
        <p className="muted">
          Each one lists what you need, how to play, and what it develops. {games.length} games for this
          band.
        </p>
        <div className="grid two">
          {games.map((g) => (
            <div className="card" key={g.id}>
              <h3>{g.title}</h3>
              <p className="small muted">
                {g.minutes} · {g.domains.join(', ')}
              </p>
              <p>{g.develops}</p>
              <p className="small mb0">
                <strong>Materials:</strong> {g.materials.join(', ')}
              </p>
            </div>
          ))}
        </div>
        <p className="mt2">
          <Link href="/games/">All games with full rules</Link>
        </p>
      </section>

      <section className="mt3">
        <h2>Products worth buying at this age</h2>
        <div className="grid two">
          {products.map((p) => (
            <div className="card" key={p.id}>
              <h3>{p.name}</h3>
              <p className="small muted">
                ₹{p.priceInr.toLocaleString('en-IN')} · {p.where} ·{' '}
                {p.priceBasis === 'verified' ? 'price checked' : 'market range'} {p.checkedOn}
              </p>
              <p>{p.why}</p>
              <p className="small mb0">
                <strong>Safety:</strong> {p.safety}
              </p>
            </div>
          ))}
        </div>
        <p className="mt2">
          <Link href="/products/">All products, and what not to buy</Link>
        </p>
      </section>

      <section className="mt3 grid two">
        <div className="card">
          <h2>Milestones</h2>
          {milestones.length ? (
            <ul className="clean">
              {milestones.map((m) => (
                <li key={m.checkpoint}>
                  <strong>{m.checkpoint}</strong> · {m.items.length} things most children can do
                </li>
              ))}
            </ul>
          ) : (
            <p>
              The CDC milestone lists stop at 5 years. For this age the checkpoints are school skills,
              shown above.
            </p>
          )}
          <p className="mb0">
            <Link href="/milestones/">Open the interactive checklist</Link>
          </p>
        </div>
        <div className="card">
          <h2>Screen and sleep</h2>
          <p>
            <strong>Screen:</strong>{' '}
            {screenTimeLimits.find((s) => s.age.includes(b.id === '0-12m' ? 'Under 2' : b.id === '1-2y' ? 'Under 2' : b.id === '2-4y' ? '2 to 4' : '5 to 10'))?.iap}
          </p>
          <p className="mb0">
            <Link href="/screen-time/">Full screen time guidance</Link> ·{' '}
            <Link href="/sleep/">Sleep by age</Link>
          </p>
        </div>
      </section>

      <section className="mt3">
        <h2>Questions at this age</h2>
        <ul className="clean">
          {questions.slice(0, 14).map((q) => (
            <li key={q.slug}>
              <Link href={`/questions/${q.slug}/`}>{q.question}</Link>
            </li>
          ))}
        </ul>
        <p className="mt2">
          <Link href={`/questions/?band=${b.id}`}>All {questions.length} questions for {b.label}</Link>
        </p>
      </section>

      <nav className="mt3" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        {prev ? <Link href={`/ages/${prev.id}/`}>← {prev.label}</Link> : <span />}
        {next ? <Link href={`/ages/${next.id}/`}>{next.label} →</Link> : <span />}
      </nav>
    </div>
  );
}
