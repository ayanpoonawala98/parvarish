// Screen time as tiles: the limits by age, the IAP rules age by age, the house
// rules that follow, and what to do instead. Every line that was in the table or
// the lists is still here, one tap down, with its source.

import Link from 'next/link';
import { screenTimeLimits, iapRules, screenRules, whatToDoInstead } from '../../content/screenTime';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { firstSentence, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Screen time: what WHO and the IAP actually recommend',
  description:
    'Screen limits for children 0 to 10 from the World Health Organization and the Indian Academy of Pediatrics, with the practical rules for each age.',
};

export default function ScreenTimePage() {
  const limits: VEntry[] = screenTimeLimits.map((s) => ({
    key: s.age,
    face: (
      <>
        <span className="v-art">
          <Art name="phone" size={30} />
        </span>
        <span className="v-label">
          <strong>{s.age}</strong>
          <span className="v-en">IAP</span>
        </span>
        <span className="v-line">{teaser(s.iap)}</span>
      </>
    ),
    body: (
      <>
        <dl className="v-rows">
          <div className="v-row">
            <dt>WHO</dt>
            <dd>{s.who}</dd>
          </div>
          <div className="v-row">
            <dt>IAP</dt>
            <dd>{s.iap}</dd>
          </div>
        </dl>
        <SourceRefs ids={s.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  const rules: VEntry[] = [
    { key: 'under2', hi: '2 se kam', en: 'Under 2 years', list: iapRules.under2 },
    { key: '2to4', hi: '2 se 4', en: '2 to 4 years', list: iapRules.age2to4 },
    { key: '5to10', hi: '5 se 10', en: '5 to 10 years', list: iapRules.age5to10 },
  ].map((g) => ({
    key: g.key,
    face: (
      <>
        <span className="v-art">
          <Art name="phone" size={30} />
        </span>
        <span className="v-label">
          <strong>{g.hi}</strong>
          <span className="v-en">{g.en}</span>
        </span>
        <span className="v-line">{g.list.length} rules · {teaser(g.list[0])}</span>
      </>
    ),
    body: (
      <ul className="v-marks v-marks-yes">
        {g.list.map((r) => (
          <li key={r}>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    ),
  }));

  const houseRules: VEntry[] = screenRules.map((r) => ({
    key: r.rule,
    face: (
      <>
        <span className="v-art">
          <Art name={r.basis === 'sourced' ? 'shield' : 'hand'} size={28} />
        </span>
        <span className="v-label">
          <strong>{r.rule}</strong>
          <span className="v-en">{r.basis === 'sourced' ? 'Sourced' : 'Our judgement'}</span>
        </span>
        <span className="v-line">{teaser(r.note)}</span>
      </>
    ),
    body: <p>{r.note}</p>,
  }));

  const instead: VEntry[] = whatToDoInstead.map((w) => ({
    key: w.activity,
    face: (
      <>
        <span className="v-art">
          <Art name="ball" size={28} />
        </span>
        <span className="v-label">
          <strong>{w.activity}</strong>
          <span className="v-en">
            {w.minutes} · {w.ages}
          </span>
        </span>
      </>
    ),
    body: (
      <dl className="v-rows">
        <div className="v-row">
          <dt>Kitna</dt>
          <dd>{w.minutes}</dd>
        </div>
        <div className="v-row">
          <dt>Kis umar</dt>
          <dd>{w.ages}</dd>
        </div>
      </dl>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="phone" size={52} />
        </span>
        <h1>Screen</h1>
        <p className="v-sub">
          WHO sets the limit under 5, the Indian Academy of Pediatrics from 0 to 10. What each actually
          says, and the rules that follow.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Umar ke hisaab se
          <span className="v-h2en">The limit, by age</span>
        </h2>
        <VGroup entries={limits} />
        <SourceRefs ids={['who-u5-activity', 'iap-screen', 'who-2020-activity']} collapsed />
      </section>

      <section className="v-block">
        <h2>
          IAP ke niyam
          <span className="v-h2en">The IAP rules, age by age</span>
        </h2>
        <VGroup entries={rules} />
      </section>

      <section className="v-block">
        <h2>
          Ghar ke niyam
          <span className="v-h2en">House rules that follow from the guidance</span>
        </h2>
        <VGroup entries={houseRules} />
      </section>

      <section className="v-block">
        <h2>
          Screen ki jagah
          <span className="v-h2en">What to do instead</span>
        </h2>
        <VGroup entries={instead} />
        <p className="small" style={{ marginTop: '0.6rem' }}>
          <Link href="/games/">Every game has full rules and what it develops</Link>
        </p>
      </section>
    </div>
  );
}
