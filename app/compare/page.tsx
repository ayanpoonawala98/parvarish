import { competitors, productMapping } from '../../content/compare';
import { SourceRefs } from '../../components/SourceRefs';

export const metadata = {
  title: 'How this compares to other parenting sites',
  description:
    'What FirstCry Parenting, Parentune, MomJunction, UNICEF, ZERO TO THREE, Pathways, NHS Start for Life, Kinedu and BabySparks each do well, where they fail a parent, and what this site does differently.',
};

export default function ComparePage() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>How this compares</h1>
        <p className="lead">
          Nine sites were studied before this one was built: four Indian, three international
          organisations, and two subscription apps. What each does well is copied where it works. What
          each does badly is the reason this site exists.
        </p>
      </section>

      {competitors.map((c) => (
        <section className="mt3" key={c.id}>
          <div className="card">
            <h2>
              {c.name}{' '}
              <a className="small" href={c.url} target="_blank" rel="noopener noreferrer">
                visit
              </a>
            </h2>
            <p>{c.what}</p>
            <div className="grid two">
              <div>
                <h4>What works</h4>
                <ul className="tick">
                  {c.works.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Where it fails a parent</h4>
                <ul className="clean">
                  {c.fails.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mb0">
              <strong>What we do instead:</strong> {c.weDo}
            </p>
          </div>
        </section>
      ))}

      <section className="mt3">
        <h2>How Indian retailers map products to age</h2>
        <p className="muted">
          The product advice on this site was checked against how these sellers label their own
          catalogues, and where the age mapping is sound and where it is marketing.
        </p>
        <div className="grid two">
          {productMapping.map((p) => (
            <div className="card" key={p.retailer}>
              <h3>
                {p.retailer}{' '}
                <a className="small" href={p.url} target="_blank" rel="noopener noreferrer">
                  visit
                </a>
              </h3>
              <p className="small">
                <strong>How it maps age:</strong> {p.mapping}
              </p>
              <p className="small">
                <strong>Where it is sound:</strong> {p.sound}
              </p>
              <p className="small mb0">
                <strong>Where it is marketing:</strong> {p.marketing}
              </p>
            </div>
          ))}
        </div>
      </section>

      <SourceRefs ids={['firstcry-parenting', 'parentune', 'momjunction', 'unicef-india-ecd', 'ztt-resources', 'pathways', 'nhs-start-for-life', 'kinedu', 'babysparks', 'parentshala']} />
    </div>
  );
}
