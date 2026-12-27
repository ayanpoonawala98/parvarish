// First aid as tiles, one per thing that actually happens at home. The steps
// are the NHS first-aid steps, kept close to the source wording, with the
// source's own "get emergency help" list on each tile. This page exists to be
// read in the two minutes before an ambulance, so it stays short.

import Link from 'next/link';
import { firstAidSteps } from '../../content/firstAid';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'First aid: what to do in the first two minutes',
  description:
    'Choking, a burn, a swallowed poison, a fit with fever and a cut that bleeds: the NHS first-aid steps for each, with when to call an ambulance and when to get the child seen.',
};

const art: Record<string, ArtName> = {
  choking: 'spoon',
  burn: 'sun',
  poison: 'phone',
  fit: 'mind',
  cut: 'hand',
};

export default function FirstAidPage() {
  const entries: VEntry[] = firstAidSteps.map((f) => ({
    key: f.id,
    face: (
      <>
        <span className="v-art">
          <Art name={art[f.id] ?? 'shield'} size={28} />
        </span>
        <span className="v-label">
          <strong>{f.hi}</strong>
          <span className="v-en">{f.en}</span>
        </span>
        <span className="v-line">{f.looks}</span>
      </>
    ),
    body: (
      <>
        <ol className="v-list" style={{ margin: '0 0 0.6rem', paddingLeft: '1.1rem' }}>
          {f.steps.map((s) => (
            <li key={s} style={{ marginBottom: '0.45rem' }}>
              {s}
            </li>
          ))}
        </ol>
        <ul className="v-marks v-marks-no" style={{ margin: '0 0 0.6rem' }}>
          {f.donts.map((d) => (
            <li key={d}>
              <span className="m" aria-hidden="true">
                ✕
              </span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <div className="v-urgent">
          <p style={{ margin: 0, fontSize: '0.86rem' }}>
            <strong>Kab turant madad:</strong> {f.urgent}
          </p>
        </div>
        <SourceRefs ids={f.sources} heading="Sources" collapsed />
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Pehli madad</h1>
        <p className="v-sub">
          The five things that most often happen at home, and what to do in the first two minutes. The
          steps are the NHS first-aid steps, kept close to the source. This is not a substitute for a
          first-aid course, and it is not a substitute for calling an ambulance.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Turant, isi waqt
          <span className="v-h2en">Before you read anything else</span>
        </h2>
        <div className="v-urgent">
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>In an emergency, call 112.</strong> If a child is struggling to breathe, has a rash
            that does not fade under a glass, has a fit, is hard to wake, is blue around the lips, or has
            swallowed a button battery or a magnet, go now rather than waiting for advice.
          </p>
          <p style={{ margin: 0 }}>
            <Link href="/questions/when-hospital/">The full list of when to go straight to hospital</Link>{' '}
            · <Link href="/home-safety/">How to stop it happening: home safety, room by room</Link>
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Paanch cheezein
          <span className="v-h2en">
            Tap the one that is happening
          </span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It does not replace a first-aid course, and reading it once is not the same as practising the
            moves on a manikin. It covers the five commonest household emergencies, not everything. It
            cannot see your child. If you are unsure whether something is serious, that uncertainty is
            itself a reason to get the child seen.
          </p>
        </div>
      </section>

      <SourceRefs
        ids={['nhs-choking', 'nhs-burns', 'nhs-poisoning', 'nhs-febrile-seizure', 'nhs-cuts']}
        collapsed
      />
    </div>
  );
}
