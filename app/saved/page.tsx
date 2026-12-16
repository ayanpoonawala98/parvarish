import { SavedList } from '../../components/SaveButton';
import { allQuestions } from '../../content/questions';

export const metadata = {
  title: 'Saved answers',
  description: 'The answers you saved, kept on your own device.',
};

export default function SavedPage() {
  const items = allQuestions.map((q) => ({ slug: q.slug, question: q.question, short: q.short }));
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Saved answers</h1>
        <p className="lead">
          Answers you starred, kept in this browser. Nothing is sent anywhere, and clearing your browser
          data clears this list.
        </p>
      </section>
      <SavedList items={items} />
    </div>
  );
}
