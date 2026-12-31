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

      <section className="v-block">
        <h2>
          Kahin aur dekho
          <span className="v-h2en">Development instead of questions</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Start at <Link href="/mind/">Mind</Link> for what is forming at each age, or{' '}
            <Link href="/today/">Today</Link> for one thing to do with the child in front of you.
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
            It is not a doctor and not a search engine. Search looks only at the answers written on this
            site, so a question this site has not covered comes back empty rather than answered from
            somewhere else. The AI box runs on a key you supply and is told to answer only from these
            pages, but a language model can still be wrong, and when it is, the source line under its
            answer is what you should check. Nothing here can see your child, and nothing here replaces
            the person who can.
          </p>
        </div>
      </section>
    </div>
  );
}
