// Privacy, written from what the code actually does rather than from a
// template: no server, no analytics, no cookies, everything saved in the
// browser, and one honest exception - the optional AI box, stated on the
// surface rather than buried.

import Link from 'next/link';
import { Art, type ArtName } from '../../components/art';
import { VGroup, type VEntry } from '../../components/visual/VGroup';
import { teaser } from '../../components/visual/labels';
import '../../components/visual.css';

export const metadata = {
  title: 'Privacy: nothing is collected, and one thing leaves your device',
  description:
    'This site has no server, no account, no analytics and no cookies. What stays in your browser, what the backup code contains, and the one place data leaves your device: the optional AI box.',
};

const never: string[] = [
  'No account and no login. There is nothing to sign up for and nothing to sign in to.',
  'No analytics, no tag manager, no advertising pixel and no third-party script of any kind.',
  'No cookies. The site sets none, first-party or otherwise.',
  'No ads, and no affiliate links that would tell anyone what you looked at.',
  'No email address collected, because there is no form and no newsletter.',
  'No server of our own. The site is static files hosted on GitHub Pages.',
];

const storedTiles: { hi: string; en: string; body: string; art: ArtName }[] = [
  {
    hi: 'Bachche',
    en: 'Children you add',
    body: 'A name you type (you can leave it blank), a birth date if you give one, and the age band. The birth date is used only to work out the band.',
    art: 'baby',
  },
  {
    hi: 'Sawaal saheje',
    en: 'Answers you save',
    body: 'The answers you star. They appear under Saved, on this device only.',
    art: 'star',
  },
  {
    hi: 'Milestone ticks',
    en: 'Milestone ticks',
    body: 'Which checkpoints you have ticked, so the count survives a reload.',
    art: 'hand',
  },
  {
    hi: 'Growth log',
    en: 'Growth entries',
    body: 'Any height or weight entries you type in. They stay here; this site does not plot a medical growth chart.',
    art: 'pencil',
  },
  {
    hi: 'Settings',
    en: 'Text size and language',
    body: 'Your text size and your language choice, so the site opens the way you left it.',
    art: 'book',
  },
  {
    hi: 'Aaj ka plan',
    en: "Today's picks",
    body: 'Which of today\u2019s three things you marked done, and the age band the device is set to.',
    art: 'sun',
  },
];

export default function PrivacyPage() {
  const storedEntries: VEntry[] = storedTiles.map((s) => ({
    key: s.hi,
    face: (
      <>
        <span className="v-art">
          <Art name={s.art} size={28} />
        </span>
        <span className="v-label">
          <strong>{s.hi}</strong>
          <span className="v-en">{s.en}</span>
        </span>
        <span className="v-line">{teaser(s.body)}</span>
      </>
    ),
    body: (
      <p className="v-body-text" style={{ margin: 0 }}>
        {s.body}
      </p>
    ),
  }));

  return (
    <div className="wrap visual">
      <header className="v-head">
        <span className="v-head-art" aria-hidden="true">
          <Art name="shield" size={52} />
        </span>
        <h1>Privacy</h1>
        <p className="v-sub">
          No server, no account, no analytics, no cookies. Everything this site remembers stays in your
          own browser, on your own device. There is exactly one place where anything leaves the device,
          the optional AI box, and it is stated in full below rather than buried.
        </p>
      </header>

      <section className="v-block">
        <h2>
          Jo kabhi nahi hota
          <span className="v-h2en">What never happens</span>
        </h2>
        <ul className="v-marks v-marks-no">
          {never.map((n) => (
            <li key={n}>
              <span className="m" aria-hidden="true">
                ✕
              </span>
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="v-block">
        <h2>
          Device par kya rehta hai
          <span className="v-h2en">What stays in your browser</span>
        </h2>
        <div className="v-quiet" style={{ marginBottom: '0.8rem' }}>
          <p style={{ margin: 0 }}>
            All of it lives in your browser&apos;s local storage for this site, under keys that begin
            &ldquo;parvarish.&rdquo;. It is not uploaded, not synced and not readable by anyone else. The
            Saved page lists every key the site has written on your device.
          </p>
        </div>
        <VGroup entries={storedEntries} />
      </section>

      <section className="v-block">
        <h2>
          Doosre phone par
          <span className="v-h2en">The backup code, and why it exists</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Because nothing is uploaded, there is no account to log back into on a new phone. Instead the
            Saved page can build a backup: a file, or a code you copy. You carry it yourself. Treat it
            like a diary page, because <strong>it holds your child&apos;s details in plain text</strong>.
            Nothing about that backup is ever sent anywhere by this site.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          AI box
          <span className="v-h2en">The one place anything leaves your device</span>
        </h2>
        <div className="v-urgent">
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>Say it plainly:</strong> if you add your own API key and use the AI box, your question
            text and short excerpts from this site&apos;s own pages are sent to the AI provider whose key
            it is. You choose that provider: Google, or any OpenAI-compatible endpoint you name. The key
            is stored on your device and sent only to that provider.
          </p>
          <p style={{ margin: '0 0 0.5rem' }}>
            What is <em>not</em> sent: no child&apos;s name, no age history, no growth log, no saved answer
            and no milestone tick. Nothing from your browser&apos;s storage goes with the request.
          </p>
          <p style={{ margin: 0 }}>
            If you never add a key, nothing leaves the device at all. Search, answers, games, milestones
            and the growth log all work without one.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Offline copy
          <span className="v-h2en">The cache on your phone</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Once you have opened a page, the site keeps a copy of it in your browser so it still opens
            with no signal. That copy sits in the browser&apos;s cache on your device, not on a server, and
            clearing site data removes it.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Sab mitana
          <span className="v-h2en">How to delete everything</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            Clear this site&apos;s data in your browser (in Chrome: Settings, Site settings, Storage; in
            Safari: Settings, Safari, Advanced website data). Because there is no copy anywhere else, that
            is the whole deletion: once cleared, it is gone.
          </p>
        </div>
      </section>

      <section className="v-block">
        <h2>
          Kaun chalta hai
          <span className="v-h2en">Who runs this, and what the host sees</span>
        </h2>
        <div className="v-quiet">
          <p style={{ margin: 0 }}>
            The site is a set of static files published through GitHub Pages. Like any web host, GitHub
            records the requests that reach it, which includes your IP address; that record is
            GitHub&apos;s, under GitHub&apos;s own privacy statement, and this site has no access to it and
            adds nothing to it. There is no contact form and no place to submit anything.
          </p>
        </div>
      </section>

      <p className="small muted" style={{ marginTop: '1.2rem' }}>
        This page describes the site&apos;s own code, so there is no guideline to cite for it; the{' '}
        <Link href="/about/">editorial rules</Link> explain how every other claim on the site is sourced.
        If anything here stops being true, that is a bug, and the <Link href="/features/">feature list</Link>{' '}
        is where the change would show up.
      </p>
    </div>
  );
}
