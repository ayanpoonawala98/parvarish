// Diarrhoea, in the visual language. The page exists for one reason: ORS and
// zinc are the treatment, they are cheap and they are usually handed over with
// no explanation. Every rule is WHO or NHS, fetched rather than remembered.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'Loose motions: ORS, zinc, and when to stop waiting',
  description:
    'What to do when a child has diarrhoea: oral rehydration solution as the treatment, a 10 to 14 day zinc course, what not to give, and the signs that mean hospital now.',
};

const tiles: {
  id: string;
  hi: string;
  en: string;
  art: ArtName;
  line: string;
  rows: string[];
  sources: string[];
}[] = [
  {
    id: 'ors',
    hi: 'ORS',
    en: 'The sachet, mixed right',
    art: 'spoon',
    line: 'ORS is the treatment, and the sachet is mixed exactly as it says.',
    rows: [
      'Diarrhoea takes water and salts out of the body, and oral rehydration solution is what replaces them: a solution of clean water, sugar and salt.',
      'Mix the sachet exactly as the packet says, in clean water. A sachet made weaker or stronger than the packet says is not a safer version.',
      'Carry on breast or bottle feeding. If the child is being sick, give smaller feeds more often instead of stopping.',
      'A baby on formula or solids can have small sips of water between feeds. Do not make the formula weaker: use it at its usual strength.',
      'No fruit juice and no fizzy drinks: they can make diarrhoea worse.',
    ],
    sources: ['who-diarrhoea', 'nhs-diarrhoea'],
  },
  {
    id: 'zinc',
    hi: 'Zinc',
    en: 'Zinc, for 10 to 14 days',
    art: 'star',
    line: 'Zinc runs 10 to 14 days, not just until the stools stop.',
    rows: [
      'A 10 to 14 day course of dispersible zinc tablets shortens how long diarrhoea lasts and improves the outcome. That is the WHO position, and it is why the course is a fixed number of days rather than a few doses.',
      'It is given alongside ORS, not instead of it. The fluids replace what is being lost; the zinc shortens the illness.',
      'Finish the course even if the child looks well before the last day.',
    ],
    sources: ['who-diarrhoea'],
  },
  {
    id: 'not',
    hi: 'Kya nahi',
    en: 'What not to give',
    art: 'hand',
    line: 'Nothing to stop the diarrhoea for a child under twelve.',
    rows: [
      'Do not give children under 12 medicine to stop diarrhoea. The stool is not the illness; stopping it keeps the infection in.',
      'Do not give aspirin to a child under 16.',
      'Do not water down formula, and do not stop feeding: food and milk are part of the treatment, and eating when the child is able is what the guidance says. Fatty and spicy food is the part worth avoiding.',
      'Paracetamol for discomfort is fine, but read the leaflet before giving it to a child.',
    ],
    sources: ['nhs-diarrhoea'],
  },
  {
    id: 'when',
    hi: 'Kab doctor',
    en: 'When to stop waiting',
    art: 'phone',
    line: 'A baby under one with diarrhoea is a call, not a wait.',
    rows: [
      'Get medical advice if you are worried about a baby under 12 months, or if a child stops breast or bottle feeding while ill.',
      'Signs of dehydration in a child under 5, such as fewer wet nappies, mean the child needs to be seen.',
      'So does a child who is still dehydrated after using oral rehydration sachets, or who keeps being sick and cannot keep fluid down.',
      'Bloody diarrhoea or bleeding from the bottom needs to be seen. So does diarrhoea lasting more than 7 days, or vomiting more than 2 days.',
    ],
    sources: ['nhs-diarrhoea'],
  },
];

export default function DiarrhoeaPage() {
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
        <SourceRefs ids={t.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Dast</h1>
        <p className="v-sub">
          Loose stools are common, treatable and, in India, still one of the things that kills small
          children. The treatment is a sachet and a tablet, and most parents are handed both without being
          told what they do. Every line here is WHO or the NHS, cited under the block. It is not a
          substitute for your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Turant, isi waqt
          <span className="v-h2en">Hospital now, not tomorrow</span>
        </h2>
        <div className="v-urgent">
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>In India, call 112.</strong> Go now if a child vomits blood or something that looks like
            ground coffee, has yellow-green or green vomit, has a stiff neck with pain in bright light, has
            a sudden severe tummy ache or headache, has blue, grey, pale or blotchy skin, lips or tongue, is
            breathing hard and fast, or is confused or not responding as usual. On brown or black skin,
            colour changes are easier to see on the palms and soles.
          </p>
          <p style={{ margin: 0, fontSize: '0.86rem' }}>
            <Link href="/questions/when-hospital/">The full list of when to go straight to hospital</Link> ·{' '}
            <Link href="/first-aid/">What to do in the first two minutes</Link>
          </p>
        </div>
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
          Kitne din
          <span className="v-h2en">How long, and how it spreads</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Diarrhoea means three or more loose or liquid stools a day, or more than is normal for that
            child. Frequent formed stools are not diarrhoea, and neither are the loose, pasty stools of a
            breastfed baby. Diarrhoea usually stops within 5 to 7 days, and vomiting within 1 or 2. Keep the child off
            school until they have not been sick and have not had diarrhoea for at least 2 days. Wash hands
            with soap and water often, wash anything with poo or vomit on it separately on a hot wash, and
            clean the toilet seat, flush handle, taps and door handles every day.
          </p>
        </div>
        <SourceRefs ids={['nhs-diarrhoea']} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a diagnosis: diarrhoea is a symptom, and what causes it in your child is for a doctor
            to say. It gives no doses, because zinc and ORS are dosed by age and weight and that belongs on
            the packet and with the person prescribing it. The urgent and emergency lists on this page are
            the NHS lists, written for the UK; in India the number is 112 and the nearest hospital is the
            one to go to. And it does not cover newborns: a baby under a month with diarrhoea needs to be
            seen, not read about.
          </p>
        </div>
      </section>
    </div>
  );
}
