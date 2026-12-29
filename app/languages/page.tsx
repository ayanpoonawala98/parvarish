import Link from 'next/link';
import { languages, languageFraming, languageHowTo, languageNote } from '../../content/languages';
import { Speak } from '../../components/Speak';
import { SourceRefs } from '../../components/SourceRefs';
import { Art } from '../../components/art';
import '../../components/visual.css';

export const metadata = {
  title: '15 languages for children, with words and sounds',
  description:
    'Greetings, numbers and everyday words in eleven Indian languages plus Spanish, French, Mandarin and Arabic, with script, transliteration and speech playback.',
};

export default function LanguagesPage() {
  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="book" size={52} />
        </span>
        <h1>Bhashayein</h1>
        <p className="v-sub">
          {languageFraming.headline}. Pick a language and start with greetings, numbers and eight everyday
          words. Every word carries its own script, a roman spelling you can read aloud, and a play button
          that speaks it. Sources are cited, not a substitute for a speech therapist or your doctor.
        </p>
      </header>

      <nav className="chip-row no-print" aria-label="Jump to a language">
        {languages.map((l) => (
          <a key={l.id} className="chip" href={`#${l.id}`}>
            {l.name}
          </a>
        ))}
      </nav>

      {/* LANGUAGES_FIRST: the languages are the page, the guidance follows. */}
      {languages.map((l) => (
        <section className="mt3" key={l.id} id={l.id}>
          <div className="card lang-card">
            <h2>
              {l.name} <span className="lang-native">{l.nativeName}</span>
            </h2>
            <p className="small muted">
              {l.script} · spoken in: {l.where}
            </p>
            <p>{l.whyItMatters}</p>

            <h3>Greetings</h3>
            <div className="word-grid">
              {l.greetings.map((w) => (
                <div className="word" key={w.native + w.english}>
                  <span className="native">{w.native}</span>
                  <span className="roman">{w.roman}</span>
                  <span className="english">{w.english}</span>
                  <Speak text={w.native} lang={l.speechLang} />
                </div>
              ))}
            </div>

            <h3 style={{ marginTop: '1.2rem' }}>Numbers 1 to 10</h3>
            <div className="word-grid">
              {l.numbers.map((w) => (
                <div className="word" key={w.native + w.english}>
                  <span className="native">{w.native}</span>
                  <span className="roman">{w.roman}</span>
                  <span className="english">{w.english}</span>
                  <Speak text={w.native} lang={l.speechLang} />
                </div>
              ))}
            </div>

            <h3 style={{ marginTop: '1.2rem' }}>Everyday words</h3>
            <div className="word-grid">
              {l.words.map((w) => (
                <div className="word" key={w.native + w.english}>
                  <span className="native">{w.native}</span>
                  <span className="roman">{w.roman}</span>
                  <span className="english">{w.english}</span>
                  <Speak text={w.native} lang={l.speechLang} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <SourceRefs ids={['aap-bilingual', 'ztt-dual-language', 'asha-milestones', 'aap-literacy']} />
      <section className="v-block">
        <h2>
          Kyun kaam karta hai
          <span className="v-h2en">Why this is worth the effort</span>
        </h2>
        <ul className="v-marks v-marks-yes" style={{ margin: '0 0 0.8rem' }}>
          {languageFraming.points.map((p) => (
            <li key={p}>
              <span className="m" aria-hidden="true">
                ✓
              </span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <SourceRefs ids={languageFraming.sources} heading="Sources" collapsed />
      </section>

      <section className="v-block">
        <h2>
          Umar se shuru
          <span className="v-h2en">How to start, by age</span>
        </h2>
        <ul className="v-list" style={{ margin: '0 0 0.8rem', paddingLeft: 0, listStyle: 'none' }}>
          {languageHowTo.map((h) => (
            <li key={h.age} style={{ marginBottom: '0.7rem' }}>
              <strong style={{ fontSize: '0.92rem' }}>{h.age}</strong>
              <div className="v-muted" style={{ fontSize: '0.86rem', lineHeight: 1.45, marginTop: '0.15rem' }}>
                {h.advice}
              </div>
            </li>
          ))}
        </ul>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>{languageNote}</p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Yeh page kya nahi hai
          <span className="v-h2en">What this page is not</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            It is not a course, and finishing the words here will not make a child fluent. It cannot hear
            your child, so it cannot tell you whether their speech is on track: if you are worried about
            that, the <Link href="/milestones/">milestones page</Link> and your doctor are the right place, not a
            word list. The spoken
            buttons use the browser&apos;s own voice, which is close but not a native speaker, and it can
            be wrong on tone. And it does not rank languages against each other, because the evidence does
            not.
          </p>
        </div>
      </section>

    </div>
  );
}
