import Link from 'next/link';
import { AiBox } from '../../components/AiBox';
import { SearchPanel } from '../../components/SearchPanel';
import { allQuestions } from '../../content/questions';

export const metadata = {
  title: 'Ask',
  description:
    'Ask in your own words. Answers come from this site\'s own cited pages, with the source shown, and say so when the site does not cover the question.',
};

export default function AskPage() {
  const count = allQuestions.length;

  return (
    <div className="wrap">
      <section className="hero">
        <h1>Ask</h1>
        <p className="lead">
          Two ways to get an answer: search the written, cited answers, or ask the AI box. The AI box
          needs your own key, answers only from these pages, and shows the source under every answer.
        </p>
      </section>

      <AiBox />

      <div style={{ marginTop: '2rem' }}>
        <div className="section-label">Search the cited answers</div>
        <SearchPanel showConcernChips />
        <p className="small muted">
          Search runs entirely in your browser over {count} written answers. No key, no cost,
          works offline once the page has loaded.
        </p>
      </div>

      <p className="small muted">
        Looking for development instead of questions? Start at <Link href="/mind/">Mind</Link> or{' '}
        <Link href="/today/">Today</Link>.
      </p>
    </div>
  );
}
