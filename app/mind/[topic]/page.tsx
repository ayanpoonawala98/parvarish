// A mind topic, built to be looked at: a topic rail, this month's three moves as
// tiles, the path of how it develops drawn as stops on a line, and two short
// lists for what helps and what does not. The full text is one tap down.

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mindTopics, mindTopicById, bandDevelopment } from '../../../content/mindPack';
import { bands } from '../../../content/bands';
import { SourceRefs } from '../../../components/SourceRefs';
import { Art, type ArtName } from '../../../components/art';
import { VGroup, type VEntry } from '../../../components/visual/VGroup';
import '../../../components/visual.css';

const topicArt: Record<string, ArtName> = {
  attention: 'sun',
  memory: 'blocks',
  language: 'book',
  'problem-solving': 'dice',
  curiosity: 'star',
  'self-control': 'hand',
  play: 'ball',
  sleep: 'moon',
};

const topicHindi: Record<string, string> = {
  attention: 'Dhyaan',
  memory: 'Yaad',
  language: 'Bhasha',
  'problem-solving': 'Sochna',
  curiosity: 'Jigyasa',
  'self-control': 'Sanyam',
  play: 'Khel',
  sleep: 'Neend',
};

const bandArt: Record<string, ArtName> = {
  '0-12m': 'baby',
  '1-2y': 'toddler',
  '2-4y': 'blocks',
  '4-6y': 'ball',
  '6-8y': 'book',
  '8-10y': 'pencil',
};

function firstSentence(s: string) {
  const t = (s || '').trim();
  const m = t.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : t).trim();
}

/** A teaser that ends on a real word: the first sentence, cut at a word
    boundary if it is too long for two lines on a phone. No ellipsis. */
function teaser(s: string, max = 78) {
  const first = firstSentence(s);
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  const stop = cut.lastIndexOf(' ');
  return (stop > 40 ? cut.slice(0, stop) : cut).replace(/[,;:]$/, '');
}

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

  const firstBand = t.bands[0];
  const dev = firstBand ? bandDevelopment[firstBand] : undefined;
  const bandLabel = dev ? dev.label : firstBand ?? '';

  const moves: VEntry[] =
    dev?.topThree.slice(0, 3).map((item, i) => ({
      key: item.title,
      face: (
        <>
          <span className="v-num" aria-hidden="true">
            {i + 1}
          </span>
          <span className="v-label">
            <strong>{item.title}</strong>
          </span>
          <span className="v-line">{teaser(item.text)}</span>
        </>
      ),
      body: (
        <>
          <dl className="v-rows">
            <div className="v-row">
              <dt>Kaise</dt>
              <dd>{firstSentence(item.text)}</dd>
            </div>
          </dl>
          {item.text.trim() !== firstSentence(item.text) ? (
            <details className="v-more">
              <summary>Pura padho</summary>
              <p>{item.text}</p>
            </details>
          ) : null}
        </>
      ),
    })) ?? [];

  return (
    <div className="wrap visual">
      <nav className="v-rail no-print" aria-label="Mind topics">
        {mindTopics.map((x) => (
          <Link
            key={x.id}
            href={`/mind/${x.id}/`}
            className={`v-rail-item${x.id === t.id ? ' on' : ''}`}
            aria-current={x.id === t.id ? 'page' : undefined}
          >
            <span className="v-rail-art">
              <Art name={topicArt[x.id] ?? 'mind'} size={24} />
            </span>
            <span className="v-rail-label">{topicHindi[x.id] ?? x.title}</span>
          </Link>
        ))}
      </nav>

      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name={topicArt[t.id] ?? 'mind'} size={52} />
        </span>
        <h1>{t.title}</h1>
        <p className="v-sub">{t.short}</p>
      </header>

      {moves.length ? (
        <section className="v-block">
          <h2>
            Is mahine
            <span className="v-h2en">Three moves for a child of {bandLabel.toLowerCase()}</span>
          </h2>
          <VGroup entries={moves} />
          {firstBand ? (
            <p className="small" style={{ marginTop: '0.6rem' }}>
              <Link href={`/ages/${firstBand}/`}>Full {bandLabel.toLowerCase()} stage</Link>
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="v-block">
        <h2>
          Kaise badhta hai
          <span className="v-h2en">How it develops, in order</span>
        </h2>
        <ul className="v-path">
          {t.howItDevelops.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Kya madad karta hai
          <span className="v-h2en">What helps</span>
        </h2>
        <ul className="v-marks v-marks-yes">
          {t.whatHelps.map((x) => (
            <li key={x}>
              <span className="m" aria-hidden="true">
                ✓
              </span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Kya madad nahi karta
          <span className="v-h2en">What does not help</span>
        </h2>
        <ul className="v-marks v-marks-no">
          {t.whatDoesNot.map((x) => (
            <li key={x}>
              <span className="m" aria-hidden="true">
                ✕
              </span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </section>

      {t.evidenceNote ? (
        <section className="v-block">
          <h2>
            Jahan evidence patla hai
            <span className="v-h2en">Where the evidence is thin</span>
          </h2>
          <p className="v-quiet">{t.evidenceNote}</p>
        </section>
      ) : null}

      {t.whatToIgnore.length ? (
        <section className="v-block">
          <h2>
            Ignore kar sakte hain
            <span className="v-h2en">Fine to ignore</span>
          </h2>
          <ul className="v-marks v-marks-dot">
            {t.whatToIgnore.map((x) => (
              <li key={x}>
                <span className="m" aria-hidden="true">
                  ·
                </span>
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="v-block">
        <h2>
          Is umar ke liye
          <span className="v-h2en">Open the age it starts</span>
        </h2>
        <nav className="v-tracks" aria-label="Age bands">
          {t.bands.map((b) => {
            const bb = bands.find((x) => x.id === b);
            return (
              <Link key={b} href={`/ages/${b}/`}>
                <Art name={bandArt[b] ?? 'child'} size={24} />
                <span>{(bb?.label ?? b).replace(' years', 'y').replace(' months', 'm').replace(' to ', '–')}</span>
              </Link>
            );
          })}
        </nav>
        <p className="small" style={{ marginTop: '0.6rem' }}>
          <Link href="/evidence/">Sold but not supported</Link> · <Link href="/mind/">All mind topics</Link>
        </p>
      </section>

      <SourceRefs ids={t.sources} heading="Sources for this" collapsed />
    </div>
  );
}
