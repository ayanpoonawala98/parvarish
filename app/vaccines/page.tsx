// The vaccination schedule as tiles, one per age, straight from the IAP-ACVIP
// 2025 timetable. This page exists so a parent knows what is due and what to
// ask about; the paediatrician still decides, and the schedule itself is one
// tap away.

import Link from 'next/link';
import { vaccineRows, vaccineRules } from '../../content/vaccines';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'The vaccination schedule, age by age (IAP 2025)',
  description:
    'The IAP-ACVIP 2025 immunisation timetable from birth to 18 years, one row per age, with the conditions that matter: the 24-hour hepatitis B window, the 6-10-14 week IPV spacing, and what a missed dose means.',
};

export default function VaccinesPage() {
  const entries: VEntry[] = vaccineRows.map((r) => ({
    key: r.id,
    face: (
      <>
        <span className="v-art">
          <Art name="shield" size={28} />
        </span>
        <span className="v-label">
          <strong>{r.hi}</strong>
          <span className="v-en">{r.age}</span>
        </span>
        <span className="v-line">{teaser(r.vaccines)}</span>
      </>
    ),
    body: (
      <dl className="v-rows">
        <div className="v-row">
          <dt>Kya</dt>
          <dd>{r.vaccines}</dd>
        </div>
        {r.note ? (
          <div className="v-row">
            <dt>Dhyan</dt>
            <dd>{r.note}</dd>
          </div>
        ) : null}
      </dl>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Tika</h1>
        <p className="v-sub">
          The Indian Academy of Pediatrics schedule for children 0 to 18 years, one row per age, as the
          academy published it for 2025. Your paediatrician follows this schedule and decides what your
          child gets. This page is so you know what is due and what to ask about.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Kaunsi tika, kab
          <span className="v-h2en">
            {vaccineRows.length} ages, birth to 18 years
          </span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Har dose par dhyan
          <span className="v-h2en">The conditions that sit around the schedule</span>
        </h2>
        <ul className="v-marks v-marks-yes">
          {vaccineRules.map((r) => (
            <li key={r}>
              <span className="m" aria-hidden="true">
                ✓
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Sarkari programme
          <span className="v-h2en">Free vaccines, and the optional ones on top</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            The academy&apos;s schedule includes vaccines that sit on top of the government&apos;s free
            Universal Immunisation Programme. The schedule itself tells paediatricians that where a
            combination vaccine is unaffordable, the infant should be sent to a government facility for
            primary immunisation under that programme. Ask at the government facility what is free, and
            ask your paediatrician what the optional ones add.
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
            It is not a prescription, and it is not a substitute for the immunisation card or for your
            paediatrician. Catch-up doses, combinations and the optional vaccines are decisions made with
            your doctor against your child&apos;s history. If a dose has been missed, the schedule&apos;s
            own rule is to give it at the next contact with a health facility rather than to restart.
            There are questions on this site about{' '}
            <Link href="/questions/vaccination-schedule/">which vaccines are due</Link> and about{' '}
            <Link href="/questions/vaccine-fever/">fever after a vaccine</Link>.
          </p>
        </div>
      </section>

      <SourceRefs ids={['acvip-2025']} collapsed />
    </div>
  );
}
