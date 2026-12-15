import { ArrowUpRight } from 'lucide-react';
import { SectionHead } from '../components/SectionHead';
import { engagements, services } from '../data/services';

export function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container">
        <SectionHead
          id="services"
          kicker="Services"
          title="One partner from first commit to production."
        >
          <p>
            Four ways to work together, from a single integration to a complete product with its
            test suite. Each one is backed by public, working code.
          </p>
        </SectionHead>
        <div className="card-grid service-grid">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={i === 0 ? 'card service is-featured' : 'card service'}
              aria-labelledby={`${s.id}-title`}
            >
              <p className="card-number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 id={`${s.id}-title`}>{s.title}</h3>
              <p>{s.summary}</p>
              <ul className="plain-list">
                {s.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="proof">
                <span>Example:</span>
                {s.proof.map((p) => (
                  <a key={p.url} href={p.url}>
                    {p.label}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>
        <div className="engagements">
          <h3 className="small-heading">Two ways to engage</h3>
          <dl>
            {engagements.map((e) => (
              <div key={e.title}>
                <dt>{e.title}</dt>
                <dd>{e.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
