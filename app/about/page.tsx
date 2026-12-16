import Link from 'next/link';
import { sources, sourceGaps } from '../../content/sources';
import { allQuestions } from '../../content/questions';
import { featureSummary } from '../../content/features';

export const metadata = {
  title: 'How this works',
  description:
    'The editorial rules behind Parvarish: which sources are used, what a judgement label means, and what this site is not.',
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>How this works</h1>
        <p className="lead">
          A parent should be able to check any claim on this site in under a minute. That is the whole
          editorial policy.
        </p>
      </section>

      <div className="grid two">
        <div className="card">
          <h2>Which sources are used</h2>
          <ul className="tick">
            <li>WHO for feeding, activity, sleep and growth standards.</li>
            <li>CDC for milestones, because their lists state what 75% of children can do by an age.</li>
            <li>NHS for practical health advice and first aid.</li>
            <li>UNICEF for early childhood development, especially the India material.</li>
            <li>The Indian Academy of Pediatrics for screen time, toys and play, growth charts and vaccines.</li>
            <li>India&apos;s Ministry of Education (NIPUN Bharat) and ASER for school-age learning.</li>
          </ul>
          <p className="mb0">
            <Link href="/sources/">All {sources.length} sources</Link>
          </p>
        </div>

        <div className="card">
          <h2>What the labels mean</h2>
          <ul className="clean">
            <li>
              <strong>No label:</strong> the claim comes from a cited source on that page.
            </li>
            <li>
              <strong>Judgement call:</strong> our recommendation, where no source we could verify
              settles the question. The box says so on the page.
            </li>
            <li>
              <strong>Sourced / our judgement</strong> on the screen time rules: which of the household
              rules come straight from the IAP guideline and which are ours.
            </li>
            <li>
              <strong>Price checked on a date:</strong> the price was read from the seller&apos;s
              catalogue on that day. Prices change; check before buying.
            </li>
          </ul>
        </div>
      </div>

      <section className="mt3 grid two">
        <div className="card">
          <h2>What this site is not</h2>
          <ul className="clean">
            <li>It is not medical advice, and it does not replace your paediatrician.</li>
            <li>It does not diagnose anything, including autism or ADHD.</li>
            <li>It does not sell anything, and there are no affiliate links.</li>
            <li>It does not store anything about your child on a server. The milestone checklist saves on your own device.</li>
            <li>It does not use an AI service to generate answers, because an invented milestone is worse than no answer.</li>
          </ul>
        </div>
        <div className="card">
          <h2>Where it is incomplete</h2>
          <p>
            {sourceGaps.length} topics are published as gaps rather than filled with a guess, and{' '}
            {featureSummary.planned} features are listed as planned rather than described as if they
            exist. The Q&amp;A library covers {allQuestions.length} questions now; the aim is several
            hundred, and it is growing.
          </p>
          <p className="mb0">
            <Link href="/features/">The full feature list, with status</Link>
          </p>
        </div>
      </section>

      <section className="mt3">
        <h2>If something here is wrong</h2>
        <p>
          Every page shows its sources so a parent or a paediatrician can check it. If a source has been
          misread, the fix is to correct the page against the source, not to add an opinion. If a claim
          has no source, it should have been labelled as judgement, and that is a bug.
        </p>
      </section>
    </div>
  );
}
