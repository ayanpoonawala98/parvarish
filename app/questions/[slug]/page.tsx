import Link from 'next/link';
import { notFound } from 'next/navigation';
import { allQuestions, relatedTo, questionBySlug, concerns } from '../../../content/questions';
import { bands } from '../../../content/bands';
import { SourceRefs } from '../../../components/SourceRefs';
import { SaveButton } from '../../../components/SaveButton';
import { ShareBar } from '../../../components/ShareBar';
import { UrgencyBlock } from '../../../components/UrgencyBlock';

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
  const signs = q.seeDoctor || [];
  const manyBands = q.bands.length >= 4;

  // The first sign becomes the rule line; the rest stay as the list.
  const firstFragment = signs.length ? signs[0].split(/[,.]/)[0].trim() : '';
  const rule = firstFragment ? `${firstFragment}.` : '';
  const listSigns = signs.length > 1 ? signs : signs;

  return (
    <div className="wrap">
      <article>
        <div className="answer-head">
          <div className="pill-row">
            {manyBands ? (
              <span className="tag">Applies to all ages, 0 to 10</span>
            ) : (
              q.bands.map((b) => (
                <Link key={b} className="tag" href={`/ages/${b}/`}>
                  {bands.find((x) => x.id === b)?.label}
                </Link>
              ))
            )}
            {q.concerns.slice(0, 1).map((c) => (
              <Link key={c} className="tag green" href={`/questions/?concern=${c}`}>
                {concerns.find((x) => x.id === c)?.label}
              </Link>
            ))}
          </div>
          <h1>{q.question}</h1>
        </div>

        {signs.length > 0 && <UrgencyBlock rule={rule} signs={listSigns} />}

        <p className="short-answer">{q.short}</p>

        <div className="prose">
          <h2>What this means</h2>
          <p>{q.answer}</p>
        </div>

        <div className="no-print" style={{ margin: '0.4rem 0 0' }}>
          <SaveButton slug={q.slug} />
          <ShareBar title={q.question} />
        </div>

        {q.judgment && (
          <div className="judgement">
            <strong>Judgement call.</strong> {q.judgment}
          </div>
        )}

        <SourceRefs ids={q.sources} />

        {manyBands && (
          <p className="small muted">
            Applies to:{' '}
            {q.bands.map((b, i) => (
              <span key={b}>
                {i > 0 ? ', ' : ''}
                <Link href={`/ages/${b}/`}>{bands.find((x) => x.id === b)?.label}</Link>
              </span>
            ))}
          </p>
        )}

        {related.length > 0 && (
          <section className="mt3">
            <h2>What parents ask next</h2>
            <ul className="clean">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/questions/${r.slug}/`}>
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
