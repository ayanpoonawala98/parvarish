import { features, featureSummary } from '../../content/features';
import { allQuestions } from '../../content/questions';

export const metadata = {
  title: 'The 100-feature list',
  description:
    'Every feature of Parvarish: what is built, what is planned and what was deliberately rejected, with the reason.',
};

export default function FeaturesPage() {
  const areas = Array.from(new Set(features.map((f) => f.area)));

  return (
    <div className="wrap">
      <section className="hero">
        <h1>100 features</h1>
        <p className="lead">
          {featureSummary.built} built and working, {featureSummary.planned} designed but not shipped,{' '}
          {featureSummary.rejected} considered and deliberately left out. Nothing on this list is marked
          built unless it works on the site today. {allQuestions.length} answers are live.
        </p>
        <div className="chip-row">
          <span className="chip on">{featureSummary.built} built</span>
          <span className="chip">{featureSummary.planned} planned</span>
          <span className="chip">{featureSummary.rejected} rejected</span>
        </div>
      </section>

      {areas.map((area) => {
        const list = features.filter((f) => f.area === area);
        return (
          <section className="mt3" key={area}>
            <h2>{area}</h2>
            <ul className="clean">
              {list.map((f) => (
                <li key={f.id}>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <span className="small muted">#{f.id}</span>
                    <strong>{f.name}</strong>
                    <span
                      className={`tag ${f.status === 'built' ? 'green' : f.status === 'planned' ? '' : 'amber'}`}
                    >
                      {f.status}
                    </span>
                  </div>
                  <div className="small muted">{f.note}</div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
