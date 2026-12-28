// Home safety as tiles, one per place in the house. The rows are the same
// checklist as before, but each line now says on its face whether a guideline
// supports it or whether it is our judgement - the honest distinction this page
// was built around - and the whole thing stays tappable at 320.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'Home safety, room by room',
  description:
    'The hazards that actually hurt children, room by room, with the guideline behind each one and a plain tag where the step is our judgement rather than a cited line.',
};

type Row = { item: string; why: string; sources: string[]; basis?: 'judgement' };

const rooms: {
  id: string;
  room: string;
  hi: string;
  art: ArtName;
  line: string;
  rows: Row[];
}[] = [
  {
    id: 'sleep',
    room: 'Where the baby sleeps',
    hi: 'Sone ki jagah',
    art: 'moon',
    line: 'On the back, on a firm flat mattress, nothing soft in the cot.',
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
    id: 'kitchen',
    room: 'Kitchen and eating',
    hi: 'Rasoi aur khana',
    art: 'spoon',
    line: 'Round, firm food is cut small before it reaches the plate.',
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
    id: 'bathroom',
    room: 'Bathroom and water',
    hi: 'Bathroom aur paani',
    art: 'hand',
    line: 'Water is emptied the moment it is finished with.',
    rows: [
      {
        item: 'Buckets and drums emptied straight after use; bathroom door shut',
        why: 'A toddler can drown in a bucket in seconds, and silently. Judgement call: standard water safety practice.',
        sources: ['nhs-choking'],
        basis: 'judgement',
      },
      {
        item: 'Never leave a child alone in the bath, even for a moment',
        why: "Supervision within arm's reach is what protects a young child near water; lessons do not.",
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
    id: 'living',
    room: 'Living room and toys',
    hi: 'Drawing room aur khilone',
    art: 'blocks',
    line: 'Furniture that can tip over is fixed to the wall.',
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
    id: 'outside',
    room: 'Stairs, balconies and outside',
    hi: 'Seedhi, balcony, bahar',
    art: 'shield',
    line: 'The gate goes up before the child can crawl.',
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
  const allRows = rooms.flatMap((r) => r.rows);
  const totalRows = allRows.length;
  const totalJudged = allRows.filter((row) => row.basis === 'judgement').length;

  const entries: VEntry[] = rooms.map((r) => {
    const ids = Array.from(new Set(r.rows.flatMap((row) => row.sources)));
    const judged = r.rows.filter((row) => row.basis === 'judgement').length;
    return {
      key: r.id,
      face: (
        <>
          <span className="v-art">
            <Art name={r.art} size={28} />
          </span>
          <span className="v-label">
            <strong>{r.hi}</strong>
            <span className="v-en">{r.room}</span>
          </span>
          <span className="v-line">{r.line}</span>
        </>
      ),
      body: (
        <>
          <ul className="v-list" style={{ margin: '0 0 0.7rem', paddingLeft: 0, listStyle: 'none' }}>
            {r.rows.map((row) => (
              <li key={row.item} style={{ marginBottom: '0.7rem' }}>
                <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.92rem' }}>{row.item}</strong>
                  {row.basis === 'judgement' && <span className="tag amber">judgement</span>}
                </div>
                <div className="v-muted" style={{ fontSize: '0.85rem', lineHeight: 1.45, marginTop: '0.2rem' }}>
                  {row.why}
                </div>
              </li>
            ))}
          </ul>
          <p className="v-muted" style={{ margin: '0 0 0.5rem', fontSize: '0.82rem' }}>
            {r.rows.length} lines, {judged} of them our judgement rather than a cited guideline.
          </p>
          <SourceRefs ids={ids} heading="Sources" collapsed />
        </>
      ),
    };
  });

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Ghar ki suraksha</h1>
        <p className="v-sub">
          The hazards that actually hurt children, in the order you meet them in a day. Each line says
          whether a guideline supports it or whether it is our judgement, and the whole page prints on two
          sheets. This is not a substitute for your doctor, and it is not a substitute for watching the
          child.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Turant, isi waqt
          <span className="v-h2en">Go to hospital now if</span>
        </h2>
        <div className="v-urgent">
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.1rem', lineHeight: 1.5 }}>
            <li>A child swallows a button battery or a magnet.</li>
            <li>A child swallows medicine, kerosene, phenyl, a pesticide or a cosmetic.</li>
            <li>A burn is bigger than the child&apos;s palm, or on the face, hands, feet or genitals.</li>
            <li>A child is choking and cannot cough, cry or breathe.</li>
            <li>A child falls from a height, or is drowsy, vomiting or confused after a head injury.</li>
          </ul>
          <p style={{ margin: 0, fontSize: '0.86rem' }}>
            In India, call <strong>112</strong>.{' '}
            <Link href="/questions/choking-first-aid/">Choking first aid</Link> ·{' '}
            <Link href="/questions/poisoning/">Swallowed something</Link> ·{' '}
            <Link href="/first-aid/">What to do in the first two minutes</Link>
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Paanch jagah
          <span className="v-h2en">Tap the room you are standing in</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Guideline ya judgement
          <span className="v-h2en">How to read the tags</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            A line without a tag comes from a published guideline, and the source is under the tile. A line
            tagged <span className="tag amber">judgement</span> is a step we think is right but could not
            find a guideline for, so you can weigh it yourself instead of taking it on our word. Of the{' '}
            {totalRows} lines here, {totalJudged} are judgement. Nothing on this page was checked by a
            doctor.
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
            It is not a complete list of everything in a house that can hurt a child, and it does not know
            your home: a Delhi flat with a balcony and a village house with a borewell have different
            risks, and only you can see yours. It is not baby-proofing done for you, and it is not a
            substitute for your doctor or for first aid in the moment. If something has already happened,
            go to the first-aid page rather than reading this one.
          </p>
        </div>
      </section>

      <SourceRefs
        ids={['aap-safesleep', 'nhs-choking', 'cdc-choking', 'iap-toys', 'bis-toys-qco', 'iap-screen', 'cdc-milestones']}
        collapsed
      />
    </div>
  );
}
