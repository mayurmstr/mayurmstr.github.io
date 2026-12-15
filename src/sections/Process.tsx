import { SectionHead } from '../components/SectionHead';
import { principles, processSteps } from '../data/process';

export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHead
          id="process"
          kicker="How I work"
          title="From first call to handover, in four clear steps."
        />
        <ol className="card-grid steps">
          {processSteps.map((s, i) => (
            <li key={s.title} className={i === 0 ? 'card is-featured' : 'card'}>
              <span className="card-number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <h3 className="small-heading">Principles behind every project</h3>
        <dl className="principles">
          {principles.map((p) => (
            <div key={p.title}>
              <dt>{p.title}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
