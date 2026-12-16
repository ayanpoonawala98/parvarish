import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';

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

export default function SleepPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Sleep, by age</h1>
        <p className="lead">
          Sleep is where growth, learning and behaviour are built. The ranges below come from three
          bodies, and they do not always agree, so the disagreements are shown rather than averaged.
        </p>
      </section>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Age</th>
              <th>How much</th>
              <th>What that means</th>
            </tr>
          </thead>
          <tbody>
            {sleepRows.map((r) => (
              <tr key={r.age}>
                <td>
                  <strong>{r.age}</strong>
                </td>
                <td>{r.hours}</td>
                <td className="small">{r.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SourceRefs ids={['nhs-sleep-patterns', 'nhs-healthy-sleep', 'aasm-sleep', 'iap-screen', 'aap-sleep']} />

      <section className="mt3 grid two">
        <div className="card">
          <h2>What the routine looks like</h2>
          <ul className="tick">
            <li>Same order every night: bath or wash, milk or water, book, bed.</li>
            <li>Same time every night, within about half an hour, including weekends.</li>
            <li>Lights low for the last 20 minutes, and screens off an hour before bed.</li>
            <li>One warning before bed, then two acceptable choices (which book, which toy in the cot).</li>
            <li>If the child gets up, return them calmly and silently, every time, the same way.</li>
          </ul>
        </div>
        <div className="card">
          <h2>When sleep needs a doctor</h2>
          <ul className="tick">
            <li>Loud snoring with pauses in breathing, or gasping in sleep.</li>
            <li>A child who is still sleepy during the day despite enough hours in bed.</li>
            <li>Night terrors that happen most nights, or sleep that is getting worse over months.</li>
            <li>Falling asleep suddenly during the day, at school or during meals.</li>
          </ul>
          <p className="small muted mb0">
            Sleep problems are also one of the first things to check when a child is struggling at
            school. <Link href="/questions/attention-class/">See the attention question</Link>.
          </p>
        </div>
      </section>

      <section className="mt3">
        <h2>Safe sleep, for the first year</h2>
        <ul className="tick">
          <li>On the back for every sleep.</li>
          <li>A firm, flat surface with a fitted sheet.</li>
          <li>Nothing soft in the sleep space: no pillow, no loose blanket, no bumper, no soft toy.</li>
          <li>In your room for the first 6 months, in their own cot, not in your bed.</li>
          <li>Stop swaddling as soon as your baby shows signs of rolling.</li>
        </ul>
        <SourceRefs ids={['aap-safesleep']} />
      </section>
    </div>
  );
}
