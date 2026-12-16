import Link from 'next/link';
import { allQuestions, concerns, questionsForBand } from '../../content/questions';
import { bands } from '../../content/bands';
import { SearchPanel } from '../../components/SearchPanel';

export const metadata = {
  title: 'All questions',
  description: 'Every question on Parvarish, grouped by age band and by concern.',
};

export default function QuestionsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>All questions</h1>
        <p className="lead">
          {allQuestions.length} answers, each with the source it came from. Search, or work down by age.
        </p>
        <SearchPanel />
        <div className="chip-row">
          {concerns.map((c) => (
            <span key={c.id} className="chip">
              {c.label}
            </span>
          ))}
        </div>
      </section>

      {bands.map((b) => {
        const qs = questionsForBand(b.id);
        return (
          <section className="mt3" key={b.id}>
            <h2>
              <Link href={`/ages/${b.id}/`}>{b.label}</Link>{' '}
              <span className="small muted">({qs.length})</span>
            </h2>
            <ul className="clean">
              {qs.map((q) => (
                <li key={q.slug}>
                  <Link href={`/questions/${q.slug}/`}>{q.question}</Link>
                  <div className="small muted">{q.short}</div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section className="mt3">
        <h2>Health and safety, any age</h2>
        <ul className="clean">
          {allQuestions
            .filter((q) => q.concerns.includes('health') || q.concerns.includes('safety'))
            .filter((q) => q.bands.length > 2)
            .map((q) => (
              <li key={q.slug}>
                <Link href={`/questions/${q.slug}/`}>{q.question}</Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
