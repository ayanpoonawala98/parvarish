import Link from 'next/link';
import { reading } from '../../content/reading';
import { bands } from '../../content/bands';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Reading with children, from birth to 10',
  description:
    'What to read, how long, and how to do it at each age, from board books with a newborn to keeping a nine year old reading.',
};

export default function ReadingPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Reading, age by age</h1>
        <p className="lead">
          The American Academy of Pediatrics recommends reading with children from infancy, because
          shared reading builds language long before a child can read. What changes with age is the book,
          the length and what you do while you read.
        </p>
      </section>

      {reading.map((r) => {
        const band = bands.find((b) => b.id === r.bandId);
        return (
          <section className="mt3" key={r.bandId} id={r.bandId}>
            <h2>
              <Link href={`/ages/${r.bandId}/`}>{band?.label}</Link>
            </h2>
            <div className="card">
              <h3>{r.headline}</h3>
              <p>
                <strong>When to start:</strong> {r.whenToStart}
              </p>
              <p>
                <strong>How much:</strong> {r.howMuch}
              </p>
              <div className="grid two">
                <div>
                  <h4>How to do it</h4>
                  <ul className="tick">
                    {r.howTo.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>What to read</h4>
                  <ul className="clean">
                    {r.whatToRead.map((w) => (
                      <li key={w.title}>
                        <strong>{w.title}</strong>
                        <div className="small muted">{w.why}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <h4>What to avoid</h4>
              <ul className="clean">
                {r.pitfalls.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <SourceRefs ids={r.sources} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
