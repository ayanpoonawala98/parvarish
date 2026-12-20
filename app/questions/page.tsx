import { allQuestions } from '../../content/questions';
import { QuestionsBrowser } from '../../components/QuestionsBrowser';

export const metadata = {
  title: 'All questions',
  description: 'Every question on Parvarish, filterable by age and concern.',
};

export default function QuestionsPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Answers</h1>
      </section>
      <QuestionsBrowser questions={allQuestions} />
    </div>
  );
}
