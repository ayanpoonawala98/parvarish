// Skills and learning as tiles: one per skill step, band by band. Free first,
// paid second with its cost note, and what the child actually learns inside the
// tile. The honest position on coding stays on the surface, because it is the
// reason the page exists.

import Link from 'next/link';
import { skillSteps } from '../../content/learningPath';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { bandArt, bandShort, firstSentence, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Skills and learning: reading, numbers, logic and coding',
  description:
    'Free resources first and marked free, paid programmes second with honest cost notes, what the child actually learns, and what a parent has to do. Including when coding makes sense and when it does not.',
};

const trackHindi: Record<string, string> = {
  reading: 'Padhna',
  numbers: 'Ginti',
  logic: 'Tark',
  coding: 'Koding',
  programme: 'Programme',
};

const trackEnglish: Record<string, string> = {
  reading: 'Reading',
  numbers: 'Numbers',
  logic: 'Logic and sequencing',
  coding: 'Coding',
  programme: 'Paid programmes',
};

const trackArt: Record<string, 'book' | 'dice' | 'pencil' | 'blocks' | 'star'> = {
  reading: 'book',
  numbers: 'dice',
  logic: 'blocks',
  coding: 'pencil',
  programme: 'star',
};

export default function LearnPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="pencil" size={52} />
        </span>
        <h1>Seekhna</h1>
        <p className="v-sub">
          Free resources first, marked free. Paid programmes second, with what they cost in practice said
          plainly.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Coding par sach
          <span className="v-h2en">The honest position on coding</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: '0 0 0.5rem' }}>
            Coding for young children has a lot of hype around it. What the free tools actually build is
            sequencing, debugging and persistence: you make a plan, it fails, you fix it. That is worth
            having, and it is not the same as making a child smarter.
          </p>
          <details className="v-more">
            <summary>Pura padho</summary>
            <p style={{ margin: '0.2rem 0 0' }}>
              Before about 4, the same skills are built with hands and objects, and the guidance this site
              cites does not support screens below 2 at all. ScratchJr is designed for ages 5 to 7 and
              Scratch for older children; both are free. Paid coding classes for a 5 year old mostly do
              what the free app does. You can skip all of it until 5 and lose nothing.
            </p>
          </details>
        </div>
      </section>

      {bands.map((b) => {
        const steps = skillSteps.filter((s) => s.bandId === b.id);
        if (!steps.length) return null;
        const entries: VEntry[] = steps.map((s) => ({
          key: s.id,
          face: (
            <>
              <span className="v-art">
                <Art name={trackArt[s.track] ?? 'pencil'} size={28} />
              </span>
              <span className="v-label">
                <strong>{s.title}</strong>
                <span className="v-en">
                  {trackHindi[s.track] ?? s.track} · {trackEnglish[s.track] ?? s.track}
                </span>
              </span>
              <span className="v-line">{teaser(s.what)}</span>
            </>
          ),
          body: (
            <>
              <dl className="v-rows">
                <div className="v-row">
                  <dt>Free</dt>
                  <dd>{s.free}</dd>
                </div>
                {s.paid ? (
                  <div className="v-row">
                    <dt>Paid</dt>
                    <dd>{s.paid}</dd>
                  </div>
                ) : null}
                {s.costNote ? (
                  <div className="v-row">
                    <dt>Kimath</dt>
                    <dd>{s.costNote}</dd>
                  </div>
                ) : null}
                <div className="v-row">
                  <dt>Screen</dt>
                  <dd>{s.screen}</dd>
                </div>
                <div className="v-row">
                  <dt>Sikhta hai</dt>
                  <dd>{s.learns}</dd>
                </div>
                <div className="v-row">
                  <dt>Aapka kaam</dt>
                  <dd>
                    {s.parentRole}
                    {s.basis === 'judgement' ? ' (our judgement)' : ''}
                  </dd>
                </div>
              </dl>
              {s.what.trim() !== firstSentence(s.what) ? (
                <details className="v-more">
                  <summary>Pura padho</summary>
                  <p>{s.what}</p>
                </details>
              ) : null}
              <SourceRefs ids={s.sources} heading="Sources" collapsed />
            </>
          ),
        }));

        return (
          <section className="v-block" key={b.id} id={b.id}>
            <h2>
              {bandShort(b.label)}
              <span className="v-h2en">
                {b.label} · <Link href={`/ages/${b.id}/`}>everything for this age</Link>
              </span>
            </h2>
            <VGroup entries={entries} />
          </section>
        );
      })}

      <p className="small muted" style={{ marginTop: '1.2rem' }}>
        Prices for paid programmes change constantly and vary by city. Where we could not check a current
        price we say so rather than quoting one. See the <Link href="/sources/">published gaps</Link>.
      </p>

      <SourceRefs
        ids={['scratchjr', 'scratch', 'aap-literacy', 'nipun-bharat', 'aser-2024', 'iap-screen', 'cdc-milestones']}
        collapsed
      />
    </div>
  );
}
