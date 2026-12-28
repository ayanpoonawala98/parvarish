// The learning hub, as tiles. Each face is a finished thought, and the three
// promises at the top stay in their own block because they are the reason the
// section exists: no coding hype. Sources are cited on the claim they support,
// and the closing block says what the page does not do.

import Link from 'next/link';
import { SourceRefs } from '../../components/SourceRefs';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import '../../components/visual.css';

export const metadata = {
  title: 'Learning and coding, honestly',
  description:
    'Pre-coding activities with no screen, coding by age with what is realistic at each stage, reading and maths, and the free programmes worth using first.',
};

const parts: {
  href: string;
  hi: string;
  en: string;
  art: ArtName;
  line: string;
  face: string;
}[] = [
  {
    href: '/learning/precoding/',
    hi: 'Bina screen',
    en: 'Pre-coding, no screen',
    art: 'blocks',
    face: 'Sequencing, patterns and sorting, none of it on a screen.',
    line: '19 activities for 0 to 6 that build the ideas coding is made of: sequencing, patterns, sorting, directions, debugging, loops.',
  },
  {
    href: '/learning/coding/',
    hi: 'Coding, umar se',
    en: 'Coding by age',
    art: 'dice',
    face: 'Coding fits from about Class 6, not from three.',
    line: 'What is realistic at each age, what is not yet, which tools fit, and what the national curriculum actually asks for.',
  },
  {
    href: '/learning/reading-maths/',
    hi: 'Padhna aur ganit',
    en: 'Reading and maths',
    art: 'book',
    face: 'What is actually typical in India, band by band.',
    line: 'What to do now, why, and what to skip, band by band, with what is actually typical in India.',
  },
  {
    href: '/learning/programmes/',
    hi: 'Programme',
    en: 'Free first, then paid',
    art: 'star',
    face: 'Free ones first, and the paid ones with the cost written down.',
    line: 'Eight free programmes worth using, six paid ones with honest cost notes, and twelve things to skip.',
  },
  {
    href: '/learning/plan/',
    hi: 'Chaar hafte',
    en: 'Four-week starter plan',
    art: 'pencil',
    face: 'Four weeks, one page per age band.',
    line: 'One page per band: what to read, what to do and what to say, for four weeks.',
  },
];

export default function LearningHub() {
  const entries: VEntry[] = parts.map((p) => ({
    key: p.href,
    face: (
      <>
        <span className="v-art">
          <Art name={p.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{p.hi}</strong>
          <span className="v-en">{p.en}</span>
        </span>
        <span className="v-line">{p.face}</span>
      </>
    ),
    body: (
      <>
        <p style={{ margin: '0 0 0.7rem', fontSize: '0.9rem', lineHeight: 1.5 }}>{p.line}</p>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          <Link href={p.href}>Open this part</Link>
        </p>
      </>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="pencil" size={52} />
        </span>
        <h1>Seekhna, imaandari se</h1>
        <p className="v-sub">
          What is worth doing at each age, what the evidence supports, and what is marketing. Free
          resources come first, and every step says how much screen it needs. Sources are cited, not a
          substitute for your child&apos;s teacher or your doctor.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Teen wade
          <span className="v-h2en">Three things this page will not do</span>
        </h2>
        <ul className="v-marks v-marks-no" style={{ margin: '0 0 0.8rem' }}>
          <li>
            <span className="m" aria-hidden="true">
              ✕
            </span>
            <span>
              <strong>It will not pretend the curriculum asks for coding early.</strong> NEP 2020 puts
              computational-thinking activities in the foundational stage and introduces coding in the
              middle stage, Classes 6 to 8. Nothing in the national curriculum asks for coding before
              Class 6.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✕
            </span>
            <span>
              <strong>It will not sell coding classes to the parents of a 3-year-old.</strong> There is no
              evidence for coding classes at 3 to 5. ScratchJr was designed for 5 to 7 and Scratch for 8
              to 16; nothing of this kind was built for 3 to 4.
            </span>
          </li>
          <li>
            <span className="m" aria-hidden="true">
              ✕
            </span>
            <span>
              <strong>It will not promise that coding makes a child smarter.</strong> The transfer
              evidence is modest, and weakest for school achievement and literacy.
            </span>
          </li>
        </ul>
        <SourceRefs ids={['nep2020', 'scratchjr', 'scherer2019']} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Paanch hisse
          <span className="v-h2en">Tap the part you need</span>
        </h2>
        <VGroup entries={entries} />
      </section>

      <section className="v-block">
        <h2>
          Purana material
          <span className="v-h2en">Where the older tracks live</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            The older reading, numbers, logic and coding tracks are on{' '}
            <Link href="/learn/">Learn</Link>. This section is the researched version, with the evidence
            labelled on every item.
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
            It is not a syllabus, and it does not know your child&apos;s school or what their teacher is
            doing this term. It does not promise an outcome from any activity here, because no activity of
            this kind has been shown to produce one on its own. It cannot tell you whether a paid
            programme is worth the money for your child; it can only say what is known about the claims.
            And it is not a substitute for talking to your child&apos;s teacher if school is where the
            worry is.
          </p>
        </div>
      </section>
    </div>
  );
}
