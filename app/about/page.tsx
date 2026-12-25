// The editorial policy as tiles: which sources are used, what each label means,
// what this site is not, and where it is incomplete. A parent should be able to
// check any claim here in under a minute, so the rules are shown rather than
// argued.

import Link from 'next/link';
import { sources, sourceGaps } from '../../content/sources';
import { allQuestions } from '../../content/questions';
import { featureSummary } from '../../content/features';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'How this works',
  description:
    'The editorial rules behind Parvarish: which sources are used, what a judgement label means, and what this site is not.',
};

const sourceTiles: { name: string; hi: string; en: string; role: string; art: ArtName }[] = [
  {
    name: 'WHO',
    hi: 'WHO',
    en: 'Feeding, activity, sleep, growth',
    role: 'WHO for feeding, activity, sleep and growth standards.',
    art: 'spoon',
  },
  {
    name: 'CDC',
    hi: 'CDC',
    en: 'Milestones, set at 75%',
    role: 'CDC for milestones, because their lists state what 75% of children can do by an age.',
    art: 'hand',
  },
  {
    name: 'NHS',
    hi: 'NHS',
    en: 'Health advice and first aid',
    role: 'NHS for practical health advice and first aid.',
    art: 'shield',
  },
  {
    name: 'UNICEF',
    hi: 'UNICEF',
    en: 'Early development, India material',
    role: 'UNICEF for early childhood development, especially the India material.',
    art: 'child',
  },
  {
    name: 'IAP',
    hi: 'IAP',
    en: 'Screens, toys, vaccines',
    role: 'The Indian Academy of Pediatrics for screen time, toys and play, growth charts and vaccines.',
    art: 'star',
  },
  {
    name: 'NIPUN Bharat',
    hi: 'NIPUN',
    en: 'School-age learning',
    role: "India's Ministry of Education (NIPUN Bharat) and ASER for school-age learning.",
    art: 'book',
  },
];

const labelTiles: { hi: string; en: string; gist: string; body: string; art: ArtName }[] = [
  {
    hi: 'Koi label nahi',
    en: 'No label',
    gist: 'Srot usi page par diya hai',
    body: 'The claim comes from a cited source on that page.',
    art: 'book',
  },
  {
    hi: 'Hamara faisla',
    en: 'Judgement call',
    gist: 'Jahan koi srot tay nahi karta',
    body: 'Our recommendation, where no source we could verify settles the question. The box says so on the page.',
    art: 'question',
  },
  {
    hi: 'Sourced ya hamara',
    en: 'Sourced or our judgement',
    gist: 'Screen time ke niyam',
    body: 'On the screen time rules: which of the household rules come straight from the IAP guideline and which are ours.',
    art: 'star',
  },
  {
    hi: 'Daam, ek tareekh par',
    en: 'Price checked on a date',
    gist: 'Us din ka catalogue daam',
    body: 'The price was read from the seller\u2019s catalogue on that day. Prices change; check before buying.',
    art: 'pencil',
  },
];

const notThis = [
  'It is not medical advice, and it does not replace your paediatrician.',
  'It does not diagnose anything, including autism or ADHD.',
  'It does not sell anything, and there are no affiliate links.',
  'It does not store anything about your child on a server. The milestone checklist saves on your own device.',
  'It does not use an AI service to generate answers, because an invented milestone is worse than no answer.',
];

export default function AboutPage() {
  const sourceEntries: VEntry[] = sourceTiles.map((s) => ({
    key: s.name,
    face: (
      <>
        <span className="v-art">
          <Art name={s.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{s.hi}</strong>
          <span className="v-en">{s.en}</span>
        </span>
      </>
    ),
    body: (
      <>
        <p className="v-body-text" style={{ margin: 0 }}>
          {s.role}
        </p>
        <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem' }}>
          <Link href="/sources/">Read it in the source list</Link>
        </p>
      </>
    ),
  }));

  const labelEntries: VEntry[] = labelTiles.map((l) => ({
    key: l.hi,
    face: (
      <>
        <span className="v-art">
          <Art name={l.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{l.hi}</strong>
          <span className="v-en">{l.en}</span>
        </span>
        <span className="v-line">{l.gist}</span>
      </>
    ),
    body: (
      <p className="v-body-text" style={{ margin: 0 }}>
        {l.body}
      </p>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Kaise kaam karta hai</h1>
        <p className="v-sub">
          A parent should be able to check any claim on this site in under a minute. That is the whole
          editorial policy.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kaunse srot
          <span className="v-h2en">
            Which sources are used · <Link href="/sources/">all {sources.length} sources</Link>
          </span>
        </h2>
        <VGroup entries={sourceEntries} />
      </section>

      <section className="v-block">
        <h2>
          Label ka matlab
          <span className="v-h2en">What the labels mean</span>
        </h2>
        <VGroup entries={labelEntries} />
      </section>

      <section className="v-block">
        <h2>
          Yeh site kya nahi hai
          <span className="v-h2en">What this site is not</span>
        </h2>
        <ul className="v-marks v-marks-no">
          {notThis.map((n) => (
            <li key={n}>
              <span className="m" aria-hidden="true">
                ✕
              </span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Kahan adhura hai
          <span className="v-h2en">Where it is incomplete</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: '0 0 0.5rem' }}>
            {sourceGaps.length} topics are published as gaps rather than filled with a guess, and{' '}
            {featureSummary.planned} features are listed as planned rather than described as if they
            exist. The Q&amp;A library covers {allQuestions.length} questions now; the aim is several
            hundred, and it is growing.
          </p>
          <p style={{ margin: 0 }}>
            <Link href="/features/">The full feature list, with status</Link>
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Kuch galat ho to
          <span className="v-h2en">If something here is wrong</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Every page shows its sources so a parent or a paediatrician can check it. If a source has
            been misread, the fix is to correct the page against the source, not to add an opinion. If a
            claim has no source, it should have been labelled as judgement, and that is a bug.
          </p>
        </div>
      </section>
    </div>
  );
}
