import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allQuestions, relatedTo, questionBySlug, concerns } from '../../../content/questions';
import { bands } from '../../../content/bands';
import { SourceRefs } from '../../../components/SourceRefs';
import { SaveButton } from '../../../components/SaveButton';

export function generateStaticParams() {
  return allQuestions.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = questionBySlug(slug);
  if (!q) return {};
  return { title: q.question, description: q.short };
}

export default async function QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = questionBySlug(slug);
  if (!q) notFound();
  const related = relatedTo(q);
  const urgent = q.seeDoctor && q.seeDoctor.length > 0;

  return (
    <div className="wrap">
      <article>
        <div className="answer-head">
          <div className="pill-row no-print">
            {q.bands.map((b) => (
              <Link key={b} className="tag" href={`/ages/${b}/`}>
                {bands.find((x) => x.id === b)?.label}
              </Link>
            ))}
            {q.concerns.map((c) => (
              <Link key={c} className="tag green" href={`/questions/?concern=${c}`}>
                {concerns.find((x) => x.id === c)?.label}
              </Link>
            ))}
          </div>
          <h1>{q.question}</h1>
          <div style={{ marginBottom: '0.6rem' }}>
            <SaveButton slug={q.slug} />
          </div>
        </div>

        {/* Urgency first, when it applies. This block is never below the fold. */}
        {urgent && (
          <div className="redflags" style={{ marginTop: '0.4rem' }}>
            <h2>Get help now if</h2>
            <ul>
              {q.seeDoctor!.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="small mb0" style={{ marginTop: '0.7rem' }}>
              In India, call <strong>112</strong> for an ambulance, or go to the nearest hospital
              emergency. Do not wait for a clinic appointment.
            </p>
            <p className="small mb0" style={{ marginTop: '0.5rem' }}>
              On brown or black skin, paleness, jaundice and blue lips are easier to see in the palms,
              the soles, the lips and the inside of the eyelids than on the face.
            </p>
          </div>
        )}

        <p className="short-answer">{q.short}</p>

        <div className="prose">
          <h2>What this means</h2>
          <p>{q.answer}</p>
        </div>

        {q.judgment && (
          <div className="judgement">
            <strong>Judgement call.</strong> {q.judgment}
          </div>
        )}

        <SourceRefs ids={q.sources} />

        {related.length > 0 && (
          <section className="mt3">
            <h2>What parents ask next</h2>
            <ul className="clean">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/questions/${r.slug}/`} style={{ textDecoration: 'none' }}>
                    <strong style={{ color: 'var(--ink)' }}>{r.question}</strong>
                    <div className="small muted">{r.short}</div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
