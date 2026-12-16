import Link from 'next/link';
import { screenTimeLimits, iapRules, screenRules, whatToDoInstead } from '../../content/screenTime';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'Screen time: what WHO and the IAP actually recommend',
  description:
    'Screen limits for children 0 to 10 from the World Health Organization and the Indian Academy of Pediatrics, with the practical rules for each age.',
};

export default function ScreenTimePage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Screen time, without the argument</h1>
        <p className="lead">
          Two bodies set the limits for Indian families: the World Health Organization for children under
          5, and the Indian Academy of Pediatrics for 0 to 10. Here is what each actually says, and the
          practical rules that follow.
        </p>
      </section>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Age</th>
              <th>WHO</th>
              <th>Indian Academy of Pediatrics</th>
            </tr>
          </thead>
          <tbody>
            {screenTimeLimits.map((s) => (
              <tr key={s.age}>
                <td>
                  <strong>{s.age}</strong>
                </td>
                <td>{s.who}</td>
                <td>{s.iap}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <SourceRefs ids={['who-u5-activity', 'iap-screen', 'who-2020-activity']} />

      <section className="mt3">
        <h2>The IAP rules, age by age</h2>
        <div className="grid three">
          <div className="card">
            <h3>Under 2 years</h3>
            <ul className="tick">
              {iapRules.under2.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>2 to 4 years</h3>
            <ul className="tick">
              {iapRules.age2to4.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h3>5 to 10 years</h3>
            <ul className="tick">
              {iapRules.age5to10.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt3">
        <h2>House rules that follow from the guidance</h2>
        <ul className="clean">
          {screenRules.map((r) => (
            <li key={r.rule}>
              <strong>{r.rule}</strong>{' '}
              <span className={`tag ${r.basis === 'sourced' ? 'green' : 'amber'}`}>
                {r.basis === 'sourced' ? 'sourced' : 'our judgement'}
              </span>
              <div className="small muted">{r.note}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt3">
        <h2>What to do instead</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Instead of a screen</th>
                <th>Minutes</th>
                <th>Works for</th>
              </tr>
            </thead>
            <tbody>
              {whatToDoInstead.map((w) => (
                <tr key={w.activity}>
                  <td>{w.activity}</td>
                  <td>{w.minutes}</td>
                  <td className="small muted">{w.ages}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/games/">Every game has full rules and what it develops</Link>
        </p>
      </section>
    </div>
  );
}
