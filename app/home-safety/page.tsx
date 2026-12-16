import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Home safety, room by room',
  description:
    'A printable checklist of the hazards that actually hurt children, room by room, with the guideline behind each one.',
};

type Row = { item: string; why: string; sources: string[]; basis?: 'judgement' };

const rooms: { room: string; rows: Row[] }[] = [
  {
    room: 'Where the baby sleeps',
    rows: [
      {
        item: 'Firm, flat mattress with a fitted sheet, baby on the back',
        why: 'Every sleep, on the back, on a firm surface. This is the single most protective thing for a baby under 1.',
        sources: ['aap-safesleep'],
      },
      {
        item: 'Nothing soft in the cot: no pillow, quilt, bumper, soft toy or loose blanket',
        why: 'Soft bedding is a suffocation risk for a baby who cannot roll or push it away.',
        sources: ['aap-safesleep'],
      },
      {
        item: 'Cot in your room, not your bed, for the first 6 months',
        why: 'Room-sharing is recommended; bed-sharing raises the risk, especially on a sofa or with soft bedding.',
        sources: ['aap-safesleep'],
      },
      {
        item: 'No cord, mobile string or curtain cord within reach of the cot',
        why: 'Strangulation risk. Judgement call: no guideline in our list names this specifically, but it follows the same principle as pull strings on toys.',
        sources: ['iap-toys'],
        basis: 'judgement',
      },
    ],
  },
  {
    room: 'Kitchen and eating',
    rows: [
      {
        item: 'Saucepan handles turned inwards, and no child under 5 near a hot stove',
        why: 'Scalds are a leading cause of burns in small children. Judgement call: the practical step, not a cited line.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
      {
        item: 'Grapes, cherry tomatoes and nuts cut small; no whole nuts under 4',
        why: 'Round, firm foods are the classic choking shapes. Cut lengthways into quarters, and mash or grate harder foods.',
        sources: ['cdc-choking', 'nhs-choking'],
      },
      {
        item: 'Nothing small enough to fit inside a toilet roll tube within reach under 3',
        why: 'If it fits, it is small enough to block an airway. This is the standard test for a choking hazard.',
        sources: ['iap-toys', 'nhs-choking'],
      },
      {
        item: 'No screen at the table, and an adult sitting with the child while they eat',
        why: 'Choking is silent, and the IAP guidance also names mealtimes as screen-free.',
        sources: ['iap-screen', 'nhs-choking'],
      },
    ],
  },
  {
    room: 'Bathroom and water',
    rows: [
      {
        item: 'Buckets and drums emptied straight after use; bathroom door shut',
        why: 'A toddler can drown in a bucket in seconds, and silently. Judgement call: standard water safety practice.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
      {
        item: 'Never leave a child alone in the bath, even for a moment',
        why: 'Supervision within arm\'s reach is what protects a young child near water; lessons do not.',
        sources: ['nhs-choking'],
      },
      {
        item: 'Medicines, phenyl, acids and cosmetics in a locked or high cupboard',
        why: 'Poisoning is a common household injury in this age group. Judgement call: the storage rule.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
      {
        item: 'Hot water tap marked, and water tested before a child gets in',
        why: 'Judgement call: a scald prevention step rather than a cited guideline.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
    ],
  },
  {
    room: 'Living room and toys',
    rows: [
      {
        item: 'Television, shelves and drawers anchored to the wall',
        why: 'Climbing is normal at this age, and furniture that tips is a serious injury. Judgement call: the anchoring step.',
        sources: ['cdc-milestones'],
        basis: 'judgement',
      },
      {
        item: 'Battery compartments screwed shut, and no loose button batteries anywhere',
        why: 'A swallowed button battery can burn through tissue within hours. This is an emergency, not a wait-and-see.',
        sources: ['nhs-choking'],
      },
      {
        item: 'Toys carry the ISI mark and a BIS licence number',
        why: 'Toys sold in India must be certified under IS 9873 and IS 15644.',
        sources: ['bis-toys-qco'],
      },
      {
        item: 'No soft PVC plastic that a baby mouths',
        why: 'The IAP warns that PVC toys can expose a child to lead and cadmium, especially when mouthed.',
        sources: ['iap-toys'],
      },
      {
        item: 'No pull string on a toy for a child under 18 months',
        why: 'Strangulation risk. Judgement call: our recommendation, following the IAP warning about toy hazards.',
        sources: ['iap-toys'],
        basis: 'judgement',
      },
    ],
  },
  {
    room: 'Stairs, balconies and outside',
    rows: [
      {
        item: 'Stair gate at the top and bottom while a child is crawling or new to walking',
        why: 'Falls down stairs are common once a child can move. Judgement call: the gate, not a cited line.',
        sources: ['cdc-milestones'],
        basis: 'judgement',
      },
      {
        item: 'Balcony railings and window openings checked, with nothing climbable next to them',
        why: 'Judgement call: falls from height prevention.',
        sources: ['cdc-milestones'],
        basis: 'judgement',
      },
      {
        item: 'A child under 10 always crosses a road with an adult, holding hands',
        why: 'Judgement call: road safety practice for Indian streets.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
      {
        item: 'A helmet on every two-wheeler ride, from the first ride',
        why: 'Judgement call: no verified Indian guideline in our list covers this, but it is standard practice.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
    ],
  },
];

export default function HomeSafetyPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Home safety, room by room</h1>
        <p className="lead">
          The hazards that actually hurt children, in the order you will meet them in a day. Each line
          says whether a guideline supports it or whether it is our judgement, and the whole page prints
          on two sheets.
        </p>
      </section>

      {rooms.map((r) => (
        <section className="mt3" key={r.room}>
          <h2>{r.room}</h2>
          <div className="card">
            <ul className="clean">
              {r.rows.map((row) => (
                <li key={row.item}>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <strong>{row.item}</strong>
                    {row.basis === 'judgement' && <span className="tag amber">judgement</span>}
                  </div>
                  <div className="small muted">{row.why}</div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <div className="redflags mt3">
        <h2>Go to hospital now if</h2>
        <ul>
          <li>A child swallows a button battery or a magnet.</li>
          <li>A child swallows medicine, kerosene, phenyl, a pesticide or a cosmetic.</li>
          <li>A burn is bigger than the child&apos;s palm, or on the face, hands, feet or genitals.</li>
          <li>A child is choking and cannot cough, cry or breathe.</li>
          <li>A child falls from a height, or is drowsy, vomiting or confused after a head injury.</li>
        </ul>
        <p className="small mb0" style={{ marginTop: '0.6rem' }}>
          In India, call <strong>112</strong>. <Link href="/questions/choking-first-aid/">Choking first aid</Link> ·{' '}
          <Link href="/questions/poisoning/">Swallowed something</Link>
        </p>
      </div>

      <SourceRefs ids={['aap-safesleep', 'nhs-choking', 'cdc-choking', 'iap-toys', 'bis-toys-qco', 'iap-screen', 'cdc-milestones']} />
    </div>
  );
}
