// Sleep as tiles: the range for each age with the detail behind a tap, then the
// routine, the warning signs, and safe sleep for the first year.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { firstSentence, teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Sleep by age, and how much is enough',
  description:
    'Sleep ranges from the NHS, the Indian Academy of Pediatrics and the American Academy of Sleep Medicine, and the routine that protects them.',
};

const sleepRows = [
  {
    age: 'Newborn to 3 months',
    hours: 'Around 8 to 18 hours in 24 hours',
    detail:
      'The NHS puts the normal range at around 8 hours a day for some babies to around 18 for others, in short or long bursts, and says either is normal. Newborns rarely sleep through the night because they need feeds.',
    sources: ['nhs-sleep-patterns'],
  },
  {
    age: '3 to 6 months',
    hours: 'Fewer night feeds, longer stretches',
    detail:
      'By this stage your baby needs fewer night feeds and may sleep for longer. Some babies sleep 8 hours or more at night, but not all do.',
    sources: ['nhs-sleep-patterns'],
  },
  {
    age: '6 to 12 months',
    hours: 'Up to 12 hours at night, 12 to 16 hours in total',
    detail:
      'The NHS notes many babies sleep up to 12 hours at night by around 6 months, though teething and hunger still disturb sleep. The American Academy of Sleep Medicine recommends 12 to 16 hours per 24 hours including naps for 4 to 12 months.',
    sources: ['nhs-sleep-patterns', 'aasm-sleep'],
  },
  {
    age: '1 to 2 years',
    hours: '11 to 15 hours in total',
    detail:
      'The NHS gives 12 to 15 hours in total after the first birthday. The AASM recommends 11 to 14 hours per 24 hours including naps.',
    sources: ['nhs-sleep-patterns', 'aasm-sleep'],
  },
  {
    age: '2 to 3 years',
    hours: '12 to 14 hours in total',
    detail: 'The NHS gives about 12 to 14 hours in total, including a daytime nap.',
    sources: ['nhs-sleep-patterns'],
  },
  {
    age: '3 to 5 years',
    hours: '10 to 13 hours',
    detail:
      'The NHS gives around 12 hours for 3 to 5 year olds, some with a nap. The AASM recommends 10 to 13 hours, and the IAP guidance for 2 to 5 years is 10 to 14 hours.',
    sources: ['nhs-healthy-sleep', 'aasm-sleep', 'iap-screen'],
  },
  {
    age: '6 to 12 years',
    hours: '9 to 12 hours',
    detail:
      'The AASM recommends 9 to 12 hours per 24 hours for 6 to 12 year olds. The AAP endorses these recommendations, and screens off an hour before bed is part of the IAP guidance.',
    sources: ['aasm-sleep', 'iap-screen'],
  },
];

const routine = [
  'Same order every night: bath or wash, milk or water, book, bed.',
  'Same time every night, within about half an hour, including weekends.',
  'Lights low for the last 20 minutes, and screens off an hour before bed.',
  'One warning before bed, then two acceptable choices (which book, which toy in the cot).',
  'If the child gets up, return them calmly and silently, every time, the same way.',
];

const seeDoctor = [
  'Loud snoring with pauses in breathing, or gasping in sleep.',
  'A child who is still sleepy during the day despite enough hours in bed.',
  'Night terrors that happen most nights, or sleep that is getting worse over months.',
  'Falling asleep suddenly during the day, at school or during meals.',
];

const safeSleep = [
  'On the back for every sleep.',
  'A firm, flat surface with a fitted sheet.',
  'Nothing soft in the sleep space: no pillow, no loose blanket, no bumper, no soft toy.',
  'In your room for the first 6 months, in their own cot, not in your bed.',
  'Stop swaddling as soon as your baby shows signs of rolling.',
];

function MarkList({ items, mark, tone }: { items: string[]; mark: string; tone: string }) {
  return (
    <ul className={`v-marks ${tone}`}>
      {items.map((x) => (
        <li key={x}>
          <span className="m" aria-hidden="true">
            {mark}
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SleepPage() {
  const rows: VEntry[] = sleepRows.map((r) => ({
    key: r.age,
    face: (
      <>
        <span className="v-art">
          <Art name="moon" size={30} />
        </span>
        <span className="v-label">
          <strong>{r.age}</strong>
          <span className="v-en">{r.hours}</span>
        </span>
        <span className="v-line">{teaser(r.detail)}</span>
      </>
    ),
    body: (
      <>
        <p>{r.detail}</p>
        <SourceRefs ids={r.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="moon" size={52} />
        </span>
        <h1>Neend</h1>
        <p className="v-sub">
          Sleep by age. The ranges come from three bodies and they do not always agree, so the
          disagreements are shown rather than averaged.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kitni neend
          <span className="v-h2en">How much sleep, by age</span>
        </h2>
        <VGroup entries={rows} />
        <SourceRefs
          ids={['nhs-sleep-patterns', 'nhs-healthy-sleep', 'aasm-sleep', 'iap-screen', 'aap-sleep']}
          collapsed
        />
      </section>

      <section className="v-block">
        <h2>
          Routine
          <span className="v-h2en">What the routine looks like</span>
        </h2>
        <MarkList items={routine} mark="✓" tone="v-marks-yes" />
      </section>

      <section className="v-block">
        <h2>
          Doctor kab
          <span className="v-h2en">When sleep needs a doctor</span>
        </h2>
        <MarkList items={seeDoctor} mark="!" tone="v-marks-no" />
        <p className="small muted" style={{ marginTop: '0.6rem' }}>
          Sleep problems are also one of the first things to check when a child is struggling at school.{' '}
          <Link href="/questions/attention-class/">See the attention question</Link>.
        </p>
      </section>

      <section className="v-block">
        <h2>
          Safe sleep
          <span className="v-h2en">Safe sleep, for the first year</span>
        </h2>
        <MarkList items={safeSleep} mark="✓" tone="v-marks-yes" />
        <SourceRefs ids={['aap-safesleep']} collapsed />
      </section>
    </div>
  );
}
