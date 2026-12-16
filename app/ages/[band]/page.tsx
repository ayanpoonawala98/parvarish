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
import { mindForBand, domainLabels } from '../../../content/mind';
import { stepsForBand } from '../../../content/learningPath';
import { playGames } from '../../../content/playGames';
import { SourceRefs } from '../../../components/SourceRefs';
import { bandDevelopment, dailyInputs, inputKeys, inputLabels } from '../../../content/mindPack';
import { SearchPanel } from '../../../components/SearchPanel';

export function generateStaticParams() {
  return bandIds.map((band) => ({ band }));
}

export async function generateMetadata({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) return {};
  return { title: `${b.label}: what is forming, and what to do`, description: b.intro };
}

export default async function BandPage({ params }: { params: Promise<{ band: string }> }) {
  const { band } = await params;
  const b = bandById(band);
  if (!b) notFound();

  const stage = mindForBand(b.id);
  const dev = bandDevelopment[b.id];
  const inputs = dailyInputs[b.id];
  const guide = reading.find((r) => r.bandId === b.id)!;
  const activities = learningByBand(b.id);
  const physical = gamesByBand(b.id);
  const playable = playGames.filter((g) => g.bands.includes(b.id));
  const skills = stepsForBand(b.id);
  const products = productsByBand(b.id);
  const milestones = milestonesByBand(b.id);
  const school = schoolStageGoals.find((s) => s.bandId === b.id);
  const questions = questionsForBand(b.id);
  const idx = bandIds.indexOf(b.id);
  const prev = idx > 0 ? bandById(bandIds[idx - 1]) : null;
  const next = idx < bandIds.length - 1 ? bandById(bandIds[idx + 1]) : null;

  const screen =
    b.id === '0-12m' || b.id === '1-2y'
      ? screenTimeLimits[0].iap
      : b.id === '2-4y'
        ? screenTimeLimits[1].iap
        : screenTimeLimits[2].iap;

  return (
    <div className="wrap">
      <nav className="chip-row no-print" style={{ paddingTop: '1.1rem', marginTop: 0 }} aria-label="Age bands">
        {bandIds.map((id) => {
          const bb = bandById(id)!;
          return (
            <Link key={id} href={`/ages/${id}/`} className={`chip${id === b.id ? ' on' : ''}`}>
              {bb.label}
            </Link>
          );
        })}
      </nav>

      <section style={{ paddingTop: '1.2rem' }}>
        <h1 style={{ marginBottom: '0.3rem' }}>{b.label}</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          {b.short} · {stage?.headline ?? b.headline}
        </p>
        <p className="lead" style={{ maxWidth: '42rem' }}>
          {stage?.intro ?? b.intro}
        </p>
      </section>

      {stage && (
        <section className="card" style={{ background: 'var(--paper-2)' }}>
          <span className="tag green">This month</span>
          <ul className="tick" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
            {stage.entries.slice(0, 3).map((e) => (
              <li key={e.domain}>
                <strong>{domainLabels[e.domain]}:</strong> {e.doToday}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* The development pack: what is forming, what matters most, and the daily inputs */}
      {dev ? (
        <>
          <section className="mt3">
            <div className="shelf-head">
              <h2>What is forming</h2>
              <Link className="shelf-all" href="/mind/">
                Every stage
              </Link>
            </div>
            <p className="small muted">{dev.headline}</p>
            <ul className="tick">
              {dev.forming.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="mt3">
            <h2>Three things that matter most</h2>
            <div className="grid two">
              {dev.topThree.map((t) => (
                <div className="card" key={t.title}>
                  <strong>{t.title}</strong>
                  <p className="small muted mb0">{t.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt3">
            <h2>What good progress looks like</h2>
            <p className="small muted">Patterns, not a checklist. Children reach these in their own order.</p>
            <ul className="tick">
              {dev.goodProgress.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </section>

          <section className="mt3">
            <h2>Not worth worrying about</h2>
            <ul className="clean">
              {dev.notWorthWorrying.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </section>

          {inputs ? (
            <section className="mt3">
              <h2>Seven daily inputs</h2>
              <p className="small muted">
                What to do today, and why it matters at this age. Each one cites its guidance.
              </p>
              <div className="grid two">
                {inputKeys.map((k) => {
                  const input = inputs[k];
                  if (!input) return null;
                  return (
                    <div className="card" key={k}>
                      <div className="section-label">{inputLabels[k]}</div>
                      <strong>{input.title}</strong>
                      <ul className="clean small">
                        {input.today.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <p className="small muted mb0">{input.why}</p>
                      <SourceRefs ids={input.sources} heading="Sources for this" />
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}

          <SourceRefs ids={dev.sources} heading="Sources for this stage" />
        </>
      ) : null}

      {/* Track 1: development and mind */}
      {stage && (
        <section className="mt3" id="mind">
          <div className="shelf-head">
            <h2>Development and mind</h2>
            <Link className="shelf-all" href="/mind/">
              Full path
            </Link>
          </div>
          <p className="muted" style={{ marginTop: '0.3rem' }}>
            What is forming in the mind at this age, what to do about it today, and how you will know it
            is working.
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
          <SourceRefs ids={stage.sources} heading="Where this comes from" />
        </section>
      )}

      {/* Track 2: activities */}
      <section className="mt3" id="activities">
        <div className="shelf-head">
          <h2>Activities to do together</h2>
          <Link className="shelf-all" href="/mind/">
            How they fit
          </Link>
        </div>
        <p className="muted" style={{ marginTop: '0.3rem' }}>
          Parent-led, mostly with what is already in the house.
        </p>
        <div className="grid two">
          {activities.slice(0, 4).map((l) => (
            <div className="card" key={l.id}>
              <span className="tag">{l.domain}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{l.skill}</h3>
              <p className="small mb0">{l.howToHelp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Track 3: games */}
      <section className="mt3" id="games">
        <div className="shelf-head">
          <h2>Games to play</h2>
          <Link className="shelf-all" href="/play/">
            All playable games
          </Link>
        </div>
        <div className="grid two">
          {playable.map((g) => (
            <Link key={g.id} href={`/play/${g.id}/`} className="card card-link">
              <span className="tag green">Playable now · {g.minutes}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{g.title}</h3>
              <p className="small muted mb0">{g.develops}</p>
            </Link>
          ))}
          {physical.slice(0, 3).map((g) => (
            <Link key={g.id} href={`/games/${g.id}/`} className="card card-link">
              <span className="tag">
                {g.minutes.split(',')[0]} · {g.domains[0]}
              </span>
              <h3 style={{ marginTop: '0.5rem' }}>{g.title}</h3>
              <p className="small muted mb0">{g.develops}</p>
            </Link>
          ))}
        </div>
        {playable.length === 0 && (
          <p className="small muted">
            No screen games for this age: the guidance this site cites does not support screens below 2,
            so the games here are parent-led physical play. <Link href="/play/">Why</Link>
          </p>
        )}
      </section>

      {/* Track 4: skills and learning */}
      <section className="mt3" id="skills">
        <div className="shelf-head">
          <h2>Skills and learning</h2>
          <Link className="shelf-all" href="/learn/">
            All tracks
          </Link>
        </div>
        <p className="muted" style={{ marginTop: '0.3rem' }}>
          Reading, numbers, logic and coding. Free first, paid second.
        </p>
        <div className="grid two">
          {skills.map((s) => (
            <div className="card" key={s.id}>
              <span className="tag">{s.track}</span>
              <h3 style={{ marginTop: '0.5rem' }}>{s.title}</h3>
              <p className="small">{s.what}</p>
              <p className="small">
                <strong>Free:</strong> {s.free}
              </p>
              <p className="small muted mb0">
                <strong>Screen:</strong> {s.screen}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reading */}
      <section className="mt3" id="reading">
        <div className="shelf-head">
          <h2>Reading at this age</h2>
          <Link className="shelf-all" href="/reading/">
            Full guide
          </Link>
        </div>
        <div className="card">
          <h3>{guide.headline}</h3>
          <p className="small">
            <strong>How much:</strong> {guide.howMuch}
          </p>
          <ul className="tick">
            {guide.howTo.slice(0, 3).map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Buy */}
      <section className="mt3" id="buy">
        <div className="shelf-head">
          <h2>Buy</h2>
          <Link className="shelf-all" href="/products/">
            All products
          </Link>
        </div>
        <div className="grid two">
          {products.slice(0, 2).map((p) => (
            <div className="card" key={p.id}>
              <span className="tag">
                ₹{p.priceInr.toLocaleString('en-IN')} · {p.where}
              </span>
              <h3 style={{ marginTop: '0.5rem' }}>{p.name}</h3>
              <p className="small muted mb0">{p.why}</p>
            </div>
          ))}
        </div>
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
            <p>The CDC lists stop at 5 years. For this age the checkpoints are school skills.</p>
          )}
          {school && <p className="small muted mb0">{school.headline}</p>}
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
        <div className="shelf-head">
          <h2>Questions about this age</h2>
          <Link className="shelf-all" href={`/questions/`}>
            All {questions.length}
          </Link>
        </div>
        <SearchPanel initialBand={b.id} />
      </section>

      <nav className="mt3 no-print" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        {prev ? <Link href={`/ages/${prev.id}/`}>← {prev.label}</Link> : <span />}
        {next ? <Link href={`/ages/${next.id}/`}>{next.label} →</Link> : <span />}
      </nav>
    </div>
  );
}
