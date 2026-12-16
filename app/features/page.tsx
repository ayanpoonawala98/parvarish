import Link from 'next/link';
import { featureList, featureGroups, featureCount } from '../../content/featureList';

export const metadata = {
  title: `${featureCount} features, all live`,
  description:
    'Every feature on this site, grouped and linked, with one line on what each does. Nothing is listed as planned.',
};

export default function FeaturesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>{featureCount} features, all live</h1>
        <p className="lead">
          Every line below opens something that works today. No roadmap, no &quot;coming soon&quot;, and no
          feature that quietly depends on a server this site does not have.
        </p>
      </section>

      {featureGroups.map((group) => {
        const items = featureList.filter((f) => f.group === group);
        return (
          <section key={group} style={{ marginTop: '2rem' }}>
            <div className="section-label">
              {group} <span className="muted small">({items.length})</span>
            </div>
            <div className="table-wrap">
              <table>
                <tbody>
                  {items.map((f) => (
                    <tr key={f.n}>
                      <td className="small muted" style={{ width: '2.5rem' }}>
                        {f.n}
                      </td>
                      <td>
                        <Link href={f.href}>
                          <strong>{f.name}</strong>
                        </Link>
                        <div className="small muted">{f.note}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}

      <div className="card" style={{ marginTop: '2rem' }}>
        <div className="section-label">The one honest exception</div>
        <p className="small mb0">
          The AI box needs a key, and the key is yours. The site holds none, so until you paste one the box
          says it is not live and the cited search answers instead. Everything else above works with no
          account, no key and no network beyond loading the page.
        </p>
      </div>
    </div>
  );
}
