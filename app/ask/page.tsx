// Ask, in the visual language: two doors as tiles, the AI box and the cited
// search underneath. The words that explain the limits stay, small, under the
// door they belong to.

import Link from 'next/link';
import { AiBox } from '../../components/AiBox';
import { SearchPanel } from '../../components/SearchPanel';
import { allQuestions } from '../../content/questions';
import { Art } from '../../components/art';
import '../../components/visual.css';

export const metadata = {
  title: 'Ask',
  description:
    'Ask in your own words. Answers come from this site\'s own cited pages, with the source shown, and say so when the site does not cover the question.',
};

export default function AskPage() {
  const count = allQuestions.length;

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="hand" size={52} />
        </span>
        <h1>Poochho</h1>
        <p className="v-sub">Two ways to an answer: search the cited answers, or ask the AI box.</p>
      </header>

      <nav className="v-grid" aria-label="Two ways to ask" style={{ marginTop: '0.4rem' }}>
        <a href="#search" className="v-link">
          <span className="v-art">
            <Art name="question" size={30} />
          </span>
          <span className="v-label">
            <strong>Sawaal dhoondo</strong>
            <span className="v-en">Search {count} cited answers</span>
          </span>
          <span className="v-line">In your browser, no key, works offline once loaded.</span>
        </a>
        <a href="#ai" className="v-link">
          <span className="v-art">
            <Art name="mind" size={30} />
          </span>
          <span className="v-label">
            <strong>AI se poochho</strong>
            <span className="v-en">The AI box, with your own key</span>
          </span>
          <span className="v-line">Answers only from these pages, source shown under every answer.</span>
        </a>
      </nav>

      <section className="v-block" id="ai">
        <h2>
          AI box
          <span className="v-h2en">Needs your own key, answers only from these pages</span>
        </h2>
        <AiBox />
      </section>

      <section className="v-block" id="search">
        <h2>
          Sawaal dhoondo
          <span className="v-h2en">Search the cited answers</span>
        </h2>
        <SearchPanel showConcernChips />
        <p className="small muted" style={{ marginTop: '0.6rem' }}>
          Search runs entirely in your browser over {count} written answers. No key, no cost, works
          offline once the page has loaded.
        </p>
      </section>

      <p className="small muted">
        Looking for development instead of questions? Start at <Link href="/mind/">Mind</Link> or{' '}
        <Link href="/today/">Today</Link>.
      </p>
    </div>
  );
}
