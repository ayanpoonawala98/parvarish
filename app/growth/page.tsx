// Reading a growth chart, without pretending to plot one. The centile rules,
// the "when to raise it" thresholds and the weighing frequency are the NHS
// guidance word for word; the standards themselves are WHO and the IAP charts
// the paediatrician actually uses.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Weight, height and growth charts: what the line is telling you',
  description:
    'What a centile line means, why boys and girls have separate charts, when crossing a line matters, how often a baby should be weighed, and what to do about a weight that has stalled.',
};

const reading: { hi: string; en: string; body: string; art: ArtName }[] = [
  {
    hi: 'Centile kya hai',
    en: 'What a centile line means',
    body: 'The curved lines on a growth chart are centile lines. They show the average weight and height gain for babies of different ages, and together the chart shows the pattern of growth that healthy children usually follow, whether they are breastfed, formula fed or both.',
    art: 'pencil',
  },
  {
    hi: 'Ladke, ladkiyan',
    en: 'Boys and girls have separate charts',
    body: 'Boys tend to be a little heavier and taller, and their growth pattern is slightly different, so the charts are separate. A boy is not plotted on the girls\u2019 chart or the other way round.',
    art: 'child',
  },
  {
    hi: 'Wazan aur lambai',
    en: 'Weight and length can sit on different lines',
    body: 'It is normal for a baby to be on different centiles for weight and for length, though the two are usually fairly similar. One number in isolation is not the picture; the line over months is.',
    art: 'baby',
  },
  {
    hi: 'Pehle 6 mahine',
    en: 'The fastest gain is in the first 6 months',
    body: 'Weight is gained most rapidly in the first 6 months. The rate of growth gradually slows as the child becomes a toddler and moves more.',
    art: 'sun',
  },
];

const raiseIt: string[] = [
  'A measurement may move up or down by one centile line. Crossing two centile lines is less common, and that is the point to talk to your doctor rather than wait for the next visit.',
  'Babies normally lose some weight in the first few days after birth. They are weighed during the first 2 weeks to check they are regaining their birthweight, and most are at or above it by 3 weeks.',
  'A large weight loss, or a baby who has not regained birthweight by 3 weeks, needs feeding support and a look at the baby\u2019s health, not just another weighing.',
  'Illness can slow weight gain for a while. It usually returns to normal within 2 to 3 weeks; if it does not, that is worth raising.',
];

const weighing: string[] = [
  'Up to 6 months: no more than once a month.',
  'From 6 to 12 months: no more than once every 2 months.',
  'Over 1 year: no more than once every 3 months.',
  'More often than that only if you ask for it, or if there is a concern about the child\u2019s health or growth.',
];

export default function GrowthPage() {
  const entries: VEntry[] = reading.map((r) => ({
    key: r.hi,
    face: (
      <>
        <span className="v-art">
          <Art name={r.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{r.hi}</strong>
          <span className="v-en">{r.en}</span>
        </span>
        <span className="v-line">{teaser(r.body)}</span>
      </>
    ),
    body: (
      <p className="v-body-text" style={{ margin: 0 }}>
        {r.body}
      </p>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="child" size={52} />
        </span>
        <h1>Wazan aur lambai</h1>
        <p className="v-sub">
          What a growth chart is actually telling you, when a line crossing matters, and how often to
          weigh. The centile rules here are the health guidance behind the chart in your child&apos;s
          record; the standards are WHO for the early years and the IAP charts for Indian children.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Chart kaise padhein
          <span className="v-h2en">How to read the lines</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Kab baat karni chahiye
          <span className="v-h2en">When it is worth raising</span>
        </h2>
        <ul className="v-marks v-marks-no">
          {raiseIt.map((r) => (
            <li key={r}>
              <span className="m" aria-hidden="true">
                !
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Kitni baar tolna
          <span className="v-h2en">How often to weigh</span>
        </h2>
        <ul className="v-marks v-marks-yes">
          {weighing.map((w) => (
            <li key={w}>
              <span className="m" aria-hidden="true">
                ✓
              </span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Apna record
          <span className="v-h2en">Keep the numbers in one place</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            <Link href="/tools/log/">The growth log</Link> keeps weight, height and sleep entries on your
            own device, so you can see the line rather than remember one number. It does not plot a
            medical chart and it does not compare your child to a standard; that is what the chart in the
            record is for. There is also a short answer on{' '}
            <Link href="/questions/percentile-meaning/">what a percentile actually means</Link>.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It does not plot your child on a chart, and it cannot tell you whether a measurement is fine.
            The chart that matters is the one in your child&apos;s health record, plotted by your
            paediatrician against the WHO standards or the IAP charts, and read as a line over months. A
            single weight, taken on a different scale at a different time of day, is not evidence of
            anything.
          </p>
        </div>
      </section>

      <SourceRefs ids={['nhs-baby-weight', 'who-growth', 'iap-growth-charts']} collapsed />
    </div>
  );
}
