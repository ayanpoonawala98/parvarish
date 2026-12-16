import Link from 'next/link';

export const metadata = {
  title: 'Learning and coding, honestly',
  description:
    'Pre-coding activities with no screen, coding by age with what is realistic at each stage, reading and maths, and the free programmes worth using first.',
};

const sections = [
  {
    href: '/learning/precoding/',
    name: 'Pre-coding, no screen',
    line: '19 activities for 0 to 6 that build the ideas coding is made of: sequencing, patterns, sorting, directions, debugging, loops.',
  },
  {
    href: '/learning/coding/',
    name: 'Coding by age',
    line: 'What is realistic at each age, what is not yet, which tools fit, and what the national curriculum actually asks for.',
  },
  {
    href: '/learning/reading-maths/',
    name: 'Reading and maths',
    line: 'What to do now, why, and what to skip, band by band, with what is actually typical in India.',
  },
  {
    href: '/learning/programmes/',
    name: 'Programmes, free first',
    line: 'Eight free programmes worth using, six paid ones with honest cost notes, and twelve things to skip.',
  },
  {
    href: '/learning/plan/',
    name: 'Four-week starter plan',
    line: 'One page per band: what to read, what to do and what to say, for four weeks.',
  },
];

export default function LearningHub() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Learning and coding, without the hype</h1>
        <p className="lead">
          What is worth doing at each age, what the evidence supports, and what is marketing. Free
          resources come first, and every step says how much screen it needs.
        </p>
      </section>

      <div className="card">
        <div className="section-label">Three things this page will not do</div>
        <ul className="clean">
          <li>
            <strong>It will not pretend the curriculum asks for coding early.</strong> NEP 2020 puts
            computational-thinking activities in the foundational stage and introduces coding in the
            middle stage, Classes 6 to 8. Nothing in the national curriculum asks for coding before
            Class 6.
          </li>
          <li>
            <strong>It will not sell coding classes to the parents of a 3-year-old.</strong> There is no
            evidence for coding classes at 3 to 5. ScratchJr was designed for 5 to 7 and Scratch for 8
            to 16; nothing of this kind was built for 3 to 4.
          </li>
          <li>
            <strong>It will not promise that coding makes a child smarter.</strong> The transfer evidence
            is modest, and weakest for school achievement and literacy.
          </li>
        </ul>
      </div>

      <div className="grid two" style={{ marginTop: '1.4rem' }}>
        {sections.map((s) => (
          <Link key={s.href} href={s.href} className="card card-link">
            <h3>{s.name}</h3>
            <p className="small muted mb0">{s.line}</p>
          </Link>
        ))}
      </div>

      <p className="small muted">
        The older reading, numbers, logic and coding tracks are on <Link href="/learn/">Learn</Link>. This
        section is the researched version, with the evidence labelled on every item.
      </p>
    </div>
  );
}
