import { languages, languageFraming, languageHowTo, languageNote } from '../../content/languages';
import { Speak } from '../../components/Speak';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: '15 languages for children, with words and sounds',
  description:
    'Greetings, numbers and everyday words in eleven Indian languages plus Spanish, French, Mandarin and Arabic, with script, transliteration and speech playback.',
};

export default function LanguagesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>15 languages for children</h1>
        <p className="lead">{languageFraming.headline}. Pick a language and start with greetings, numbers and eight everyday words.</p>
      </section>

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
      <section className="card">
        <ul className="tick">
          {languageFraming.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <SourceRefs ids={languageFraming.sources} />
      </section>

      <section className="mt3">
        <h2>How to start, by age</h2>
        <ul className="clean">
          {languageHowTo.map((h) => (
            <li key={h.age}>
              <strong>{h.age}</strong>
              <div className="small muted">{h.advice}</div>
            </li>
          ))}
        </ul>
      </section>

      <p className="small muted mt2">{languageNote}</p>

    </div>
  );
}
