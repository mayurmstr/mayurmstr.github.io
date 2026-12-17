import { processSteps } from '../data/process';

export function ProcessSteps() {
  return (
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
  );
}
