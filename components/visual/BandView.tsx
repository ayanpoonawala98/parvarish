// The band page, built to be taken in by looking: an age rail, icon tiles with
// Hindi labels and a two-line teaser, and the researched text one tap down
// inside the same tile. Nothing is deleted - every paragraph that used to be
// body text is still here, behind the tile it belongs to, with its sources.

import Link from 'next/link';
import { bandIds, bandById } from '../../content/bands';
import { reading } from '../../content/reading';
import { learningByBand } from '../../content/learning';
import { gamesByBand } from '../../content/games';
import { productsByBand } from '../../content/products';
import { milestonesByBand, schoolStageGoals } from '../../content/milestones';
import { screenTimeLimits } from '../../content/screenTime';
import { mindForBand, domainLabels } from '../../content/mind';
import { stepsForBand } from '../../content/learningPath';
import { playGames } from '../../content/playGames';
import { bandDevelopment, dailyInputs, inputKeys, inputLabels } from '../../content/mindPack';
import { SourceRefs } from '../SourceRefs';
import { SearchPanel } from '../SearchPanel';
import { Art, type ArtName } from '../art';
import { VGroup, type VEntry } from './VGroup';
import '../visual.css';

const bandArt: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'blocks',
  '4-6y': 'ball',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

const domainArt: Record<string, ArtName> = {
  attention: 'mind',
  memory: 'blocks',
  language: 'book',
  thinking: 'dice',
  curiosity: 'star',
  regulation: 'hand',
  play: 'ball',
  sleep: 'moon',
  nutrition: 'spoon',
  school: 'pencil',
};

const domainHindi: Record<string, string> = {
  attention: 'Dhyaan',
  memory: 'Yaad',
  language: 'Bhasha',
  thinking: 'Sochna',
  curiosity: 'Jigyasa',
  regulation: 'Bhavna',
  play: 'Khel',
  sleep: 'Neend',
  nutrition: 'Khana',
  school: 'School',
};

const inputArt: Record<string, ArtName> = {
  sleep: 'moon',
  play: 'ball',
  talk: 'book',
  movement: 'shoe',
  screens: 'phone',
  nutrition: 'spoon',
  coregulation: 'hand',
};

const inputHindi: Record<string, string> = {
  sleep: 'Neend',
  play: 'Khel',
  talk: 'Baat',
  movement: 'Hilna',
  screens: 'Screen',
  nutrition: 'Khana',
  coregulation: 'Saath',
};

/** The first full sentence, so a line always ends on a real word. */
function firstSentence(s: string) {
  const t = (s || '').trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : t).trim();
}

/** A teaser that ends on a real word: the first sentence, cut at a word
    boundary if it is too long for two lines on a phone. No ellipsis. */
function teaser(s: string, max = 78) {
  const first = firstSentence(s);
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  const stop = cut.lastIndexOf(' ');
  return (stop > 40 ? cut.slice(0, stop) : cut).replace(/[,;:]$/, '');
}

function Rows({ rows }: { rows: { k: string; v: string }[] }) {
  return (
    <dl className="v-rows">
      {rows.map((r, i) => (
        <div className="v-row" key={`${r.k}-${i}`}>
          <dt>{r.k}</dt>
          <dd>{r.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function H2({ hi, en }: { hi: string; en: string }) {
  return (
    <h2>
      {hi}
      <span className="v-h2en">{en}</span>
    </h2>
  );
}

export function BandView({ bandId }: { bandId: string }) {
  const b = bandById(bandId)!;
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
  const idx = bandIds.indexOf(b.id);
  const prev = idx > 0 ? bandById(bandIds[idx - 1]) : null;
  const next = idx < bandIds.length - 1 ? bandById(bandIds[idx + 1]) : null;

  const screen =
    b.id === '0-12m' || b.id === '1-2y'
      ? screenTimeLimits[0].iap
      : b.id === '2-4y'
        ? screenTimeLimits[1].iap
        : screenTimeLimits[2].iap;

  const mindEntries: VEntry[] =
    stage?.entries.map((e) => {
      const short = [firstSentence(e.forming), firstSentence(e.doToday), firstSentence(e.progress)].join(' ');
      const long = [e.forming, e.why, e.doToday, e.progress].filter(Boolean).join(' ');
      return {
        key: e.domain,
        face: (
          <>
            <span className="v-art">
              <Art name={domainArt[e.domain] ?? 'mind'} size={34} />
            </span>
            <span className="v-label">
              <strong>
                {domainHindi[e.domain] ?? e.domain}
                {e.tag ? ` · ${e.tag}` : ''}
              </strong>
              <span className="v-en">{domainLabels[e.domain]}</span>
            </span>
            <span className="v-line">{teaser(e.forming)}</span>
          </>
        ),
        body: (
          <>
            <Rows
              rows={[
                { k: 'Dikhta hai', v: firstSentence(e.forming) },
                { k: 'Aaj', v: firstSentence(e.doToday) },
                { k: 'Sahi disha', v: firstSentence(e.progress) },
              ]}
            />
            {long.length > short.length + 30 ? (
              <details className="v-more">
                <summary>Pura padho</summary>
                <p>{e.forming}</p>
                {e.why ? <p>{e.why}</p> : null}
                <p>{e.doToday}</p>
                <p>
                  {e.progress}
                  {e.basis === 'judgement' ? ' (our judgement)' : ''}
                </p>
              </details>
            ) : null}
            <SourceRefs ids={e.sources} heading="Sources" collapsed />
          </>
        ),
      };
    }) ?? [];

  const topThree: VEntry[] =
    dev?.topThree.map((t, i) => ({
      key: t.title,
      face: (
        <>
          <span className="v-num" aria-hidden="true">
            {i + 1}
          </span>
          <span className="v-label">
            <strong>{t.title}</strong>
          </span>
          <span className="v-line">{teaser(t.text)}</span>
        </>
      ),
      body: (
        <>
          <Rows rows={[{ k: 'Kaise', v: firstSentence(t.text) }]} />
          {t.text.trim() !== firstSentence(t.text) ? (
            <details className="v-more">
              <summary>Pura padho</summary>
              <p>{t.text}</p>
            </details>
          ) : null}
        </>
      ),
    })) ?? [];

  const inputEntries: VEntry[] = inputs
    ? inputKeys
        .map((k) => {
          const input = inputs[k as keyof typeof inputs];
          if (!input) return null;
          return {
            key: k,
            face: (
              <>
                <span className="v-art">
                  <Art name={inputArt[k] ?? 'sun'} size={30} />
                </span>
                <span className="v-label">
                  <strong>{inputHindi[k] ?? inputLabels[k]}</strong>
                  <span className="v-en">{inputLabels[k]}</span>
                </span>
              </>
            ),
            body: (
              <>
                <Rows
                  rows={[
                    ...input.today.map((t, i) => ({ k: i === 0 ? 'Aaj' : '', v: t })),
                    { k: 'Kyun', v: firstSentence(input.why) },
                  ]}
                />
                {input.why.trim() !== firstSentence(input.why) ? (
                  <details className="v-more">
                    <summary>Pura padho</summary>
                    <p>{input.why}</p>
                  </details>
                ) : null}
                <SourceRefs ids={input.sources} heading="Sources" collapsed />
              </>
            ),
          } as VEntry;
        })
        .filter(Boolean) as VEntry[]
    : [];

  const activityEntries: VEntry[] = activities.slice(0, 4).map((l) => ({
    key: l.id,
    face: (
      <>
        <span className="v-art">
          <Art name="hand" size={32} />
        </span>
        <span className="v-label">
          <strong>{l.skill}</strong>
          <span className="v-en">{l.domain}</span>
        </span>
        <span className="v-line">{teaser(l.howToHelp)}</span>
      </>
    ),
    body: (
      <>
        <Rows rows={[{ k: 'Kaise', v: firstSentence(l.howToHelp) }]} />
        {l.howToHelp.trim() !== firstSentence(l.howToHelp) ? (
          <details className="v-more">
            <summary>Pura padho</summary>
            <p>{l.howToHelp}</p>
          </details>
        ) : null}
      </>
    ),
  }));

  const skillEntries: VEntry[] = skills.map((s) => ({
    key: s.id,
    face: (
      <>
        <span className="v-art">
          <Art name="pencil" size={32} />
        </span>
        <span className="v-label">
          <strong>{s.title}</strong>
          <span className="v-en">{s.track}</span>
        </span>
        <span className="v-line">{teaser(s.what)}</span>
      </>
    ),
    body: (
      <>
        <Rows
          rows={[
            { k: 'Free', v: s.free },
            { k: 'Screen', v: s.screen },
          ]}
        />
        <details className="v-more">
          <summary>Pura padho</summary>
          <p>{s.what}</p>
        </details>
      </>
    ),
  }));

  const productEntries: VEntry[] = products.slice(0, 2).map((p) => ({
    key: p.id,
    face: (
      <>
        <span className="v-art">
          <Art name="blocks" size={32} />
        </span>
        <span className="v-label">
          <strong>{p.name}</strong>
          <span className="v-en">
            ₹{p.priceInr.toLocaleString('en-IN')} · {p.where}
          </span>
        </span>
        <span className="v-line">{teaser(p.why)}</span>
      </>
    ),
    body: (
      <>
        <Rows rows={[{ k: 'Kyun', v: firstSentence(p.why) }]} />
        {p.why.trim() !== firstSentence(p.why) ? (
          <details className="v-more">
            <summary>Pura padho</summary>
            <p>{p.why}</p>
          </details>
        ) : null}
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <nav className="v-rail no-print" aria-label="Age">
        {bandIds.map((id) => {
          const bb = bandById(id)!;
          return (
            <Link
              key={id}
              href={`/ages/${id}/`}
              className={`v-rail-item${id === b.id ? ' on' : ''}`}
              aria-current={id === b.id ? 'page' : undefined}
            >
              <span className="v-rail-art">
                <Art name={bandArt[id] ?? 'child'} size={26} />
              </span>
              <span className="v-rail-label">
                {bb.label.replace(' years', 'y').replace(' months', 'm').replace(' to ', '–')}
              </span>
            </Link>
          );
        })}
      </nav>

      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name={bandArt[b.id] ?? 'child'} size={56} />
        </span>
        <h1>{b.label}</h1>
        {dev ? <p className="v-sub">{dev.headline}</p> : null}
      </header>

      <nav className="v-tracks no-print" aria-label="The four tracks for this age">
        <a href="#mind">
          <Art name="mind" size={24} />
          <strong>Vikas</strong>
          <span className="v-en">Development</span>
        </a>
        <a href="#activities">
          <Art name="hand" size={24} />
          <strong>Gatividhi</strong>
          <span className="v-en">Activities</span>
        </a>
        <a href="#games">
          <Art name="ball" size={24} />
          <strong>Khel</strong>
          <span className="v-en">Games</span>
        </a>
        <a href="#skills">
          <Art name="pencil" size={24} />
          <strong>Kaushal</strong>
          <span className="v-en">Skills</span>
        </a>
      </nav>

      {stage ? (
        <section className="v-block" id="mind">
          <H2 hi="Kya ban raha hai" en="What is forming" />
          <VGroup entries={mindEntries} />
          {dev?.forming?.length ? (
            <details className="v-more" style={{ marginTop: '0.7rem' }}>
              <summary>Aur kya dikhta hai</summary>
              <ul className="v-list">
                {dev.forming.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </details>
          ) : null}
          <SourceRefs ids={stage.sources} heading="Where this comes from" collapsed />
        </section>
      ) : null}

      {dev ? (
        <>
          <section className="v-block">
            <H2 hi="Teen zaroori" en="Three things that matter most" />
            <VGroup entries={topThree} className="v-grid-three" />
          </section>

          {inputs ? (
            <section className="v-block">
              <H2 hi="Aaj ka din" en="Seven daily inputs" />
              <VGroup entries={inputEntries} className="v-grid-seven" />
            </section>
          ) : null}

          <section className="v-block">
            <H2 hi="Sahi disha" en="What good progress looks like" />
            <ul className="v-checks">
              {dev.goodProgress.map((g) => (
                <li key={g}>
                  <span className="v-tick" aria-hidden="true">
                    ✓
                  </span>
                  <details>
                    <summary>{firstSentence(g)}</summary>
                    {g.trim() !== firstSentence(g) ? <p className="v-body-text">{g}</p> : null}
                  </details>
                </li>
              ))}
            </ul>
          </section>

          <section className="v-block">
            <H2 hi="Fikar ki baat nahi" en="Not worth worrying about" />
            <ul className="v-checks v-checks-quiet">
              {dev.notWorthWorrying.map((g) => (
                <li key={g}>
                  <span className="v-tick" aria-hidden="true">
                    ·
                  </span>
                  <details>
                    <summary>{firstSentence(g)}</summary>
                    {g.trim() !== firstSentence(g) ? <p className="v-body-text">{g}</p> : null}
                  </details>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}

      <section className="v-block" id="activities">
        <H2 hi="Karne ke liye" en="Activities to do together" />
        <VGroup entries={activityEntries} />
      </section>

      <section className="v-block" id="games">
        <H2 hi="Khel" en="Games to play" />
        <div className="v-grid">
          {playable.map((g) => (
            <Link key={g.id} href={`/play/${g.id}/`} className="v-link">
              <span className="v-art">
                <Art name="dice" size={30} />
              </span>
              <span className="v-label">
                <strong>{g.title}</strong>
                <span className="v-en">Playable now · {g.minutes}</span>
              </span>
              <span className="v-line">{teaser(g.develops)}</span>
            </Link>
          ))}
          {physical.slice(0, 3).map((g) => (
            <Link key={g.id} href={`/games/${g.id}/`} className="v-link">
              <span className="v-art">
                <Art name="ball" size={30} />
              </span>
              <span className="v-label">
                <strong>{g.title}</strong>
                <span className="v-en">
                  {g.minutes.split(',')[0]} · {g.domains[0]}
                </span>
              </span>
              <span className="v-line">{teaser(g.develops)}</span>
            </Link>
          ))}
        </div>
        {playable.length === 0 ? (
          <p className="small muted" style={{ marginTop: '0.7rem' }}>
            No screen games for this age: the guidance this site cites does not support screens below 2,
            so the games here are parent-led physical play. <Link href="/play/">Why</Link>
          </p>
        ) : null}
      </section>

      <section className="v-block" id="skills">
        <H2 hi="Seekhna" en="Skills and learning" />
        <VGroup entries={skillEntries} />
      </section>

      <section className="v-block">
        <H2 hi="Padhna" en="Reading at this age" />
        <div className="v-card">
          <div className="v-face" style={{ cursor: 'default' }}>
            <span className="v-art">
              <Art name="book" size={32} />
            </span>
            <span className="v-label">
              <strong>{guide.headline}</strong>
              <span className="v-en">Kitna · {guide.howMuch}</span>
            </span>
            <span className="v-line">{teaser(guide.howTo[0] ?? '')}</span>
          </div>
          <details className="v-more" style={{ marginTop: '0.5rem' }}>
            <summary>Pura padho</summary>
            <ul className="v-list">
              {guide.howTo.slice(0, 3).map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="small muted">
              <Link href="/reading/">Full reading guide</Link>
            </p>
          </details>
        </div>
      </section>

      {products.length ? (
        <section className="v-block">
          <H2 hi="Kharidna" en="Buy for this age" />
          <VGroup entries={productEntries} />
          <p className="small muted" style={{ marginTop: '0.6rem' }}>
            <Link href="/products/">All products</Link>
          </p>
        </section>
      ) : null}

      <section className="v-block">
        <H2 hi="Milestones" en="What most children can do" />
        <div className="v-card">
          <div className="v-face" style={{ cursor: 'default' }}>
            <span className="v-art">
              <Art name="star" size={32} />
            </span>
            <span className="v-label">
              <strong>
                {milestones.length ? `${milestones.length} checkpoints` : 'School skills'}
              </strong>
              <span className="v-en">
                {milestones.length ? milestones[0].checkpoint : 'CDC lists stop at 5 years'}
              </span>
            </span>
            <span className="v-line">
              {milestones.length
                ? `${milestones[0].items.length} things most children can do at this checkpoint`
                : 'For this age the checkpoints are school skills.'}
            </span>
          </div>
          <details className="v-more" style={{ marginTop: '0.5rem' }}>
            <summary>Pura padho</summary>
            {milestones.length ? (
              <ul className="v-list">
                {milestones.map((m) => (
                  <li key={m.checkpoint}>
                    <strong>{m.checkpoint}</strong> · {m.items.length} things most children can do
                  </li>
                ))}
              </ul>
            ) : (
              <p>The CDC lists stop at 5 years. For this age the checkpoints are school skills.</p>
            )}
            {school ? <p className="small muted">{school.headline}</p> : null}
            <p className="small">
              <Link href="/milestones/">Open the interactive checklist</Link>
            </p>
          </details>
        </div>
      </section>

      <section className="v-block">
        <H2 hi="Screen aur neend" en="Screen and sleep" />
        <div className="v-card">
          <div className="v-face" style={{ cursor: 'default' }}>
            <span className="v-art">
              <Art name="phone" size={32} />
            </span>
            <span className="v-label">
              <strong>Screen</strong>
              <span className="v-en">IAP limit for this age</span>
            </span>
            <span className="v-line">{teaser(screen)}</span>
          </div>
          <details className="v-more" style={{ marginTop: '0.5rem' }}>
            <summary>Pura padho</summary>
            <p>{screen}</p>
            <p className="small">
              <Link href="/screen-time/">All screen time rules</Link> · <Link href="/sleep/">Sleep by age</Link>
            </p>
          </details>
          <SourceRefs ids={b.sources} heading="Where this band comes from" collapsed />
        </div>
      </section>

      <section className="v-block">
        <H2 hi="Sawaal" en="Questions about this age" />
        <SearchPanel initialBand={b.id} />
      </section>

      <nav
        className="mt3 no-print"
        style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}
        aria-label="Neighbouring age bands"
      >
        {prev ? <Link href={`/ages/${prev.id}/`}>← {prev.label}</Link> : <span />}
        {next ? <Link href={`/ages/${next.id}/`}>{next.label} →</Link> : <span />}
      </nav>
    </div>
  );
}
