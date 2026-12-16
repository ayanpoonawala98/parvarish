import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mindTopics, mindTopicById, bandDevelopment } from '../../../content/mindPack';
import { SourceRefs } from '../../../components/SourceRefs';

export function generateStaticParams() {
  return mindTopics.map((t) => ({ topic: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = mindTopicById(topic);
  return {
    title: t ? t.title : 'Mind',
    description: t ? t.short : undefined,
  };
}

export default async function MindTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = mindTopicById(topic);
  if (!t) notFound();

  // Object first: the thing a parent can do this month, then the prose.
  const firstBand = t.bands[0];
  const dev = firstBand ? bandDevelopment[firstBand] : undefined;
  const three = dev ? dev.topThree.slice(0, 3) : [];
  const bandLabel = dev ? dev.label : firstBand ?? '';

  return (
    <div className="wrap">
      <nav className="chip-row no-print" style={{ paddingTop: '1.1rem' }} aria-label="Mind topics">
        <Link className="chip" href="/mind/">
          ← All mind topics
        </Link>
      </nav>

      <section className="hero">
        <h1>{t.title}</h1>
        <p className="lead">{t.short}</p>
      </section>

      {three.length ? (
        <section className="mt2">
          <div className="section-label">This month, for a child of {bandLabel.toLowerCase()}</div>
          <div className="grid two">
            {three.map((item) => (
              <div className="card" key={item.title}>
                <strong>{item.title}</strong>
                <p className="small muted mb0">{item.text}</p>
              </div>
            ))}
          </div>
          {firstBand ? (
            <p className="small muted">
              The full stage, with the daily inputs and the red flags, is on the{' '}
              <Link href={`/ages/${firstBand}/`}>{bandLabel} page</Link>.
            </p>
          ) : null}
        </section>
      ) : null}

      <p className="mt2">{t.whatItIs}</p>

      <section className="mt3">
        <h2>How it develops</h2>
        <ul className="tick">
          {t.howItDevelops.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <div className="grid two mt3">
        <section className="card">
          <div className="section-label">What helps</div>
          <ul className="tick">
            {t.whatHelps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="card">
          <div className="section-label">What does not help</div>
          <ul className="clean">
            {t.whatDoesNot.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>

      {t.evidenceNote ? (
        <section className="card mt3">
          <div className="section-label">Where the evidence is thin</div>
          <p className="mb0">{t.evidenceNote}</p>
        </section>
      ) : null}

      {t.whatToIgnore.length ? (
        <section className="mt3">
          <h2>Fine to ignore</h2>
          <ul className="clean">
            {t.whatToIgnore.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt3">
        <h2>Where to go next</h2>
        <div className="chip-row">
          {t.bands.map((b) => (
            <Link key={b} className="chip" href={`/ages/${b}/`}>
              {b}
            </Link>
          ))}
          <Link className="chip" href="/evidence/">
            Sold but not supported
          </Link>
        </div>
      </section>

      <SourceRefs ids={t.sources} heading="Sources for this" />
    </div>
  );
}
