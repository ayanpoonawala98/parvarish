import Link from 'next/link';
import { notFound } from 'next/navigation';
import { lessons, lessonById } from '../../../content/lessons';
import { LessonPlayer } from '../../../components/LessonPlayer';
import { SourceRefs } from '../../../components/SourceRefs';

export function generateStaticParams() {
  return lessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = lessonById(id);
  if (!lesson) return {};
  return { title: `${lesson.titleHi} / ${lesson.title}`, description: lesson.idea };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = lessonById(id);
  if (!lesson) notFound();

  const others = lessons.filter((l) => l.id !== lesson.id).slice(0, 3);

  return (
    <div className="wrap">
      <nav className="chip-row no-print" style={{ paddingTop: '1rem' }} aria-label="Lessons">
        <Link className="chip" href="/cartoons/">
          ← All lessons
        </Link>
      </nav>

      <header className="play-game-head">
        <h1>
          {lesson.titleHi}
          <span className="play-title-en">{lesson.title}</span>
        </h1>
        <p className="small muted">
          {lesson.bandLabel} · {lesson.seconds} seconds · captions on
        </p>
      </header>

      <LessonPlayer lesson={lesson} />

      <section className="mt3">
        <h2>What this teaches</h2>
        <p className="mb0">{lesson.takeaway}</p>
        <p className="small muted">
          <strong>Straight after:</strong> {lesson.after}
        </p>
      </section>

      <section className="mt3">
        <h2>More</h2>
        <div className="chip-row">
          {others.map((o) => (
            <Link key={o.id} className="chip" href={`/cartoons/${o.id}/`}>
              {o.titleHi}
            </Link>
          ))}
          <Link className="chip" href={`/ages/${lesson.band}/`}>
            {lesson.bandLabel} page
          </Link>
        </div>
      </section>

      <SourceRefs ids={lesson.sources} heading="Sources for this idea" />
    </div>
  );
}
