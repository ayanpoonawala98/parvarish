// Fever, in the visual language. Every line is the NHS page on high temperature
// in children, fetched rather than remembered: what counts, how to take it, what
// not to do, and the two lists that decide whether it is a wait or a hospital.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'Fever in a child: what counts, and when to stop waiting',
  description:
    'A high temperature is 38C or more. How to take it in the armpit with a digital thermometer, what to do at home, what not to do, and the ages and signs that mean a doctor now.',
};

const tiles: {
  id: string;
  hi: string;
  en: string;
  art: ArtName;
  line: string;
  rows: string[];
}[] = [
  {
    id: 'home',
    hi: 'Ghar par',
    en: 'What to do at home',
    art: 'moon',
    line: 'Most fevers are looked after at home and settle in one to four days.',
    rows: [
      'Give plenty of fluids. If the baby is breastfed, carry on breastfeeding as normal.',
      'Watch for signs of dehydration: nappies that are not very wet, sunken eyes, no tears when crying.',
      'Give food if the child wants it. Do not force it, and do not stop fluids.',
      'Check on the child regularly, including during the night.',
      'Keep them at home.',
      'Paracetamol or ibuprofen if the child is distressed or uncomfortable, with the packaging checked for that age, and medical advice if you are worried or the medicine is not helping.',
    ],
  },
  {
    id: 'not',
    hi: 'Kya nahi',
    en: 'What not to do',
    art: 'hand',
    line: 'Do not undress the child or sponge them down to cool them.',
    rows: [
      'A high temperature is a natural and healthy response to infection, so cooling the child from outside is not the goal.',
      'Do not undress them or sponge them down, and do not cover them in too many clothes or bedclothes either.',
      'Do not give aspirin to a child under 16.',
      'Do not alternate ibuprofen and paracetamol unless a doctor or nurse tells you to.',
    ],
  },
  {
    id: 'limits',
    hi: 'Dawa ki hadd',
    en: 'Who should not get which medicine',
    art: 'phone',
    line: 'No paracetamol under two months, and no ibuprofen under three.',
    rows: [
      'Do not give paracetamol to a child under 2 months.',
      'Do not give ibuprofen to a child under 3 months, or who weighs under 5kg.',
      'Do not give ibuprofen to a child who has chickenpox or is dehydrated.',
      'Do not give ibuprofen to a child with asthma unless a doctor has recommended it.',
    ],
  },
  {
    id: 'when',
    hi: 'Kab doctor',
    en: 'When to stop waiting',
    art: 'question',
    line: 'Any fever in a baby under three months is a call to a doctor.',
    rows: [
      'Under 3 months old with a temperature of 38C or higher, or you think they have a high temperature: get medical advice now.',
      '3 to 6 months old with 39C or higher, or you think they have a high temperature: get medical advice.',
      'A rash with the fever, a fever lasting 5 days or more, not wanting to eat, or not being themselves: get medical advice.',
      'Signs of dehydration with the fever: get medical advice.',
    ],
  },
];

export default function FeverPage() {
  const entries: VEntry[] = tiles.map((t) => ({
    key: t.id,
    face: (
      <>
        <span className="v-art">
          <Art name={t.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{t.hi}</strong>
          <span className="v-en">{t.en}</span>
        </span>
        <span className="v-line">{t.line}</span>
      </>
    ),
    body: (
      <>
        <ul className="v-list" style={{ margin: '0 0 0.7rem', paddingLeft: '1.1rem' }}>
          {t.rows.map((r) => (
            <li key={r} style={{ marginBottom: '0.45rem' }}>
              {r}
            </li>
          ))}
        </ul>
        <SourceRefs ids={['nhs-fever']} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="sun" size={52} />
        </span>
        <h1>Bukhar</h1>
        <p className="v-sub">
          A high temperature is 38C or more, it is very common in young children, and it usually returns to
          normal within 1 to 4 days. What a parent actually has to get right is smaller than it feels: how
          to take it, what to do at home, what not to do, and the ages and signs that mean a doctor now.
          Every line is the NHS guidance, cited. It is not a substitute for your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Turant, isi waqt
          <span className="v-h2en">Hospital now, not tomorrow</span>
        </h2>
        <div className="v-urgent">
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>In India, call 112.</strong> Go now if a child has a stiff neck, a rash that does not
            fade when you press a glass against it, is bothered by light, has a fit for the first time,
            has unusually cold hands and feet, has blue, grey, pale or blotchy skin or lips (harder to see
            on brown or black skin), is drowsy and hard to wake, is extremely agitated or confused, is
            breathing hard or grunting, or is not responding as usual.
          </p>
          <p style={{ margin: 0, fontSize: '0.86rem' }}>
            <Link href="/questions/when-hospital/">The full list of when to go straight to hospital</Link> ·{' '}
            <Link href="/first-aid/">A fit: what to do in the first two minutes</Link>
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Naapna
          <span className="v-h2en">What counts, and how to take it</span>
        </h2>
        <ul className="v-marks v-marks-yes" style={{ margin: '0 0 0.8rem' }}>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>38C or more is a high temperature.</strong> Normal varies a little from child to
              child.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Use a digital thermometer in the armpit:</strong> place it inside the top of the
              armpit, close the arm over it and keep it pressed to the side, leave it as long as the leaflet
              says (many beep when ready), then read it.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>Just after a bath or a blanket,</strong> the temperature can read higher for a short
              time. Wait a few minutes and take it again.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✓
            </span>
            <span>
              <strong>A fever can come with a fit</strong> (a febrile seizure). If that happens, the
              first-aid page is the one to open, not this one.
            </span>
          </li>
        </ul>
        <SourceRefs ids={['nhs-fever']} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Chaar cheezein
          <span className="v-h2en">Tap the one you need</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Bukhar kya hai
          <span className="v-h2en">Why it happens, and how long</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            A high temperature is the body&apos;s natural response to fighting an infection, usually a
            cough or a cold, and sometimes something with a name like chickenpox or tonsillitis, or a
            vaccination. The temperature usually returns to normal within 1 to 4 days. It is a sign, not
            the illness itself, which is why the medicine is for the child&apos;s discomfort and not for
            the number on the thermometer.
          </p>
        </div>
        <SourceRefs ids={['nhs-fever']} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a diagnosis: a fever is a sign of an infection, and which infection is for a doctor
            to say. It gives no doses, because paracetamol and ibuprofen are dosed by weight and age and
            that belongs on the packet and with the person prescribing it. The urgent and emergency lists
            are the NHS lists, written for the UK: in India the number is 112 and the nearest hospital is
            where to go. A baby under 3 months with a fever is already in the urgent list above, and that
            is a call to a doctor, not a page to read.
          </p>
        </div>
      </section>
    </div>
  );
}
