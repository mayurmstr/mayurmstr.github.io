import { SectionHead } from '../components/SectionHead';
import { faqs } from '../data/faq';

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="container narrow">
        <SectionHead id="faq" kicker="FAQ" title="Frequently asked questions." />
        <div className="faq">
          {faqs.map((f, i) => (
            <details key={f.q} open={i < 2}>
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
