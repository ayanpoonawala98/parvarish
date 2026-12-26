import { allQuestions } from '../../content/questions';
import { QuestionsBrowser } from '../../components/QuestionsBrowser';
import { Art } from '../../components/art';
import '../../components/visual.css';

export const metadata = {
  title: 'All questions',
  description: 'Every question on Parvarish, filterable by age and concern.',
};

export default function QuestionsPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="question" size={52} />
        </span>
        <h1>Sawaal</h1>
        <p className="v-sub">
          {allQuestions.length} answers, each written against a named source. Pick an age, a concern, or
          type a word. Nothing is listed until you do.
        </p>
      </header>
      <QuestionsBrowser questions={allQuestions} />
    </div>
  );
}
