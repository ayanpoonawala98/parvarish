// The development hub, in the visual language: the six bands as a rail, the
// eight capacities as topic tiles, then each band's entries as tiles you open.
// The researched text is inside the tiles, with its sources folded underneath.

import Link from 'next/link';
import { mindStages, domainLabels } from '../../content/mind';
import { bands } from '../../content/bands';
import { mindTopics, evidenceGaps } from '../../content/mindPack';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import {
  bandArt,
  bandShort,
  domainArt,
  domainHindi,
  firstSentence,
  teaser,
  topicArt,
  topicHindi,
} from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'The development path: what is forming, by age',
  description:
    'Attention, memory, language, problem solving, curiosity and self-control, band by band: what is forming, what to do today, and what progress looks like.',
};

export default function MindPage() {
  return (
    <div className="wrap visual">
      <nav className="v-rail no-print" aria-label="Age">
        {bands.map((b) => (
          <Link key={b.id} href={`/ages/${b.id}/`} className="v-rail-item">
            <span className="v-rail-art">
              <Art name={bandArt[b.id] ?? 'child'} size={24} />
            </span>
            <span className="v-rail-label">{bandShort(b.label)}</span>
          </Link>
        ))}
      </nav>

      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="mind" size={52} />
        </span>
        <h1>Man kya ban raha hai</h1>
        <p className="v-sub">What is forming in the mind, and when. Pick a capacity, or go band by band.</p>
      </header>

      <section className="v-block">
        <h2>
          Aath kshamtayein
          <span className="v-h2en">Eight capacities, one page each</span>
        </h2>
        <div className="v-grid">
          {mindTopics.map((t) => (
            <Link key={t.id} href={`/mind/${t.id}/`} className="v-link">
              <span className="v-art">
                <Art name={topicArt[t.id] ?? 'mind'} size={30} />
              </span>
              <span className="v-label">
                <strong>{topicHindi[t.id] ?? t.title}</strong>
                <span className="v-en">{t.title}</span>
              </span>
              <span className="v-line">{teaser(t.short)}</span>
            </Link>
          ))}
        </div>
      </section>

      {mindStages.map((stage) => {
        const band = bands.find((b) => b.id === stage.bandId);
        const entries: VEntry[] = stage.entries.map((e, i) => {
          const short = [firstSentence(e.forming), firstSentence(e.doToday)].join(' ');
          const long = [e.forming, e.why, e.doToday, e.progress].filter(Boolean).join(' ');
          return {
            key: `${e.domain}-${i}`,
            face: (
              <>
                <span className="v-art">
                  <Art name={domainArt[e.domain] ?? 'mind'} size={32} />
                </span>
                <span className="v-label">
                  <strong>
                    {domainHindi[e.domain] ?? e.domain}
                    {e.tag ? ` · ${e.tag}` : ''}
                  </strong>
                  <span className="v-en">{domainLabels[e.domain]}</span>
                </span>
                <span className="v-line">{teaser(e.forming)}</span>
              </>
            ),
            body: (
              <>
                <dl className="v-rows">
                  <div className="v-row">
                    <dt>Dikhta hai</dt>
                    <dd>{firstSentence(e.forming)}</dd>
                  </div>
                  <div className="v-row">
                    <dt>Aaj</dt>
                    <dd>{firstSentence(e.doToday)}</dd>
                  </div>
                  <div className="v-row">
                    <dt>Sahi disha</dt>
                    <dd>{firstSentence(e.progress)}</dd>
                  </div>
                </dl>
                {long.length > short.length + 30 ? (
                  <details className="v-more">
                    <summary>Pura padho</summary>
                    <p>{e.forming}</p>
                    {e.why ? <p>{e.why}</p> : null}
                    <p>{e.doToday}</p>
                    <p>
                      {e.progress}
                      {e.basis === 'judgement' ? ' (our judgement)' : ''}
                    </p>
                  </details>
                ) : null}
                <SourceRefs ids={e.sources} heading="Sources" collapsed />
              </>
            ),
          };
        });

        return (
          <section className="v-block" key={stage.bandId} id={stage.bandId}>
            <h2>
              {band?.label}
              <span className="v-h2en">
                {stage.headline} ·{' '}
                <Link href={`/ages/${stage.bandId}/`}>everything for this age</Link>
              </span>
            </h2>
            <VGroup entries={entries} />
            <SourceRefs ids={stage.sources} heading={`Sources for ${band?.label}`} collapsed />
          </section>
        );
      })}

      <section className="v-block">
        <h2>
          Jo kaam nahi karta
          <span className="v-h2en">Sold but not supported</span>
        </h2>
        <Link href="/evidence/" className="v-link">
          <span className="v-art">
            <Art name="shield" size={30} />
          </span>
          <span className="v-label">
            <strong>Sold, but not supported</strong>
            <span className="v-en">{evidenceGaps.length} claims with a verdict</span>
          </span>
          <span className="v-line">Each claim, what the evidence says, and what to do instead.</span>
        </Link>
      </section>

      <SourceRefs
        ids={['unicef-india-ecd', 'nurturing-care', 'harvard-serve-return', 'cdc-milestones', 'aap-literacy', 'nipun-bharat']}
        collapsed
      />
    </div>
  );
}
