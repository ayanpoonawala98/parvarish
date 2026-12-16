import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bandIds, bandById } from '../../../content/bands';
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
  return { title: `${b.label}: reading, learning, games and products`, description: b.intro };
}

function Shelf({
  title,
  seeAllHref,
  seeAllLabel,
  children,
}: {
  title: string;
  seeAllHref?: string;
  seeAllLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt3">
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem' }}>
        <h2 style={{ margin: 0 }}>{title}</h2>
        {seeAllHref && (
          <Link className="small" href={seeAllHref}>
            {seeAllLabel ?? 'See all'}
          </Link>
        )}
      </div>
      <div className="grid two" style={{ marginTop: '0.8rem' }}>
        {children}
      </div>
    </section>
  );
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

  const thisMonth = [
    learning[0]?.expectBy,
    learning[1]?.howToHelp,
    games[0] ? `${games[0].title}: ${games[0].develops}` : undefined,
  ].filter(Boolean) as string[];

  const screen =
    b.id === '0-12m' || b.id === '1-2y'
      ? screenTimeLimits[0].iap
      : b.id === '2-4y'
        ? screenTimeLimits[1].iap
        : screenTimeLimits[2].iap;

  return (
    <div className="wrap">
      {/* Age rail: six bands, current one marked. */}
      <nav className="chip-row no-print" style={{ paddingTop: '1.2rem' }} aria-label="Age bands">
        {bandIds.map((id) => {
          const bb = bandById(id)!;
          return (
            <Link key={id} href={`/ages/${id}/`} className={`chip${id === b.id ? ' on' : ''}`}>
              {bb.label.replace(' years', 'y').replace(' months', 'm')}
            </Link>
          );
        })}
      </nav>

      <section style={{ paddingTop: '1.4rem' }}>
        <h1 style={{ marginBottom: '0.3rem' }}>{b.label}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {b.short} · {b.headline}
        </p>
        <p className="lead" style={{ maxWidth: '44rem' }}>
          {b.intro}
        </p>
      </section>

      <section className="card" style={{ background: 'var(--paper-2)' }}>
        <span className="tag green">This month</span>
        <ul className="tick" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
          {thisMonth.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <Shelf title="Read" seeAllHref="/reading/" seeAllLabel="All reading guides">
        <Link href="/reading/" className="card card-link">
          <span className="tag">Reading · {guide.howMuch.split(',')[0]}</span>
          <h3 style={{ marginTop: '0.5rem' }}>{guide.headline}</h3>
          <p className="small muted mb0">{guide.whenToStart}</p>
        </Link>
        {questions
          .filter((q) => q.concerns.includes('reading'))
          .slice(0, 1)
          .map((q) => (
            <Link key={q.slug} href={`/questions/${q.slug}/`} className="card card-link">
              <span className="tag">Answer</span>
              <h3 style={{ marginTop: '0.5rem' }}>{q.question}</h3>
              <p className="small muted mb0">{q.short}</p>
            </Link>
          ))}
      </Shelf>

      <Shelf title="Do" seeAllHref={`/questions/?band=${b.id}`} seeAllLabel={`All ${questions.length} answers`}>
        {learning.slice(0, 4).map((l) => (
          <div className="card" key={l.id}>
            <span className="tag">{l.domain}</span>
            <h3 style={{ marginTop: '0.5rem' }}>{l.skill}</h3>
            <p className="small mb0">{l.howToHelp}</p>
          </div>
        ))}
      </Shelf>

      <Shelf title="Play" seeAllHref="/games/" seeAllLabel="All games with rules">
        {games.slice(0, 4).map((g) => (
          <div className="card" key={g.id}>
            <span className="tag">
              {g.minutes.split(',')[0]} · {g.domains[0]}
            </span>
            <h3 style={{ marginTop: '0.5rem' }}>{g.title}</h3>
            <p className="small muted mb0">{g.develops}</p>
          </div>
        ))}
      </Shelf>

      <Shelf title="Buy" seeAllHref="/products/" seeAllLabel="All products">
        {products.slice(0, 2).map((p) => (
          <div className="card" key={p.id}>
            <span className="tag">
              ₹{p.priceInr.toLocaleString('en-IN')} · {p.where}
            </span>
            <h3 style={{ marginTop: '0.5rem' }}>{p.name}</h3>
            <p className="small muted mb0">{p.why}</p>
          </div>
        ))}
      </Shelf>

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
            <p>The CDC lists stop at 5 years. For this age the checkpoints are school skills.</p>
          )}
          {school && (
            <p className="small muted mb0">
              <strong>{school.headline}</strong>
            </p>
          )}
          <p style={{ marginTop: '0.8rem', marginBottom: 0 }}>
            <Link href="/milestones/">Open the interactive checklist</Link>
          </p>
        </div>
        <div className="card">
          <h2>Screen and sleep</h2>
          <p>
            <strong>Screen:</strong> {screen}
          </p>
          <p className="small muted">
            <Link href="/screen-time/">All screen time rules</Link> · <Link href="/sleep/">Sleep by age</Link>
          </p>
          <SourceRefs ids={b.sources} heading="Where this band comes from" />
        </div>
      </section>

      <section className="mt3">
        <h2>Ask about this age</h2>
        <SearchPanel initialBand={b.id} />
      </section>

      <nav
        className="mt3 no-print"
        style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}
      >
        {prev ? <Link href={`/ages/${prev.id}/`}>← {prev.label}</Link> : <span />}
        {next ? <Link href={`/ages/${next.id}/`}>{next.label} →</Link> : <span />}
      </nav>
    </div>
  );
}
