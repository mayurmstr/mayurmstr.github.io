import { ServiceGroups } from '../components/Cards';
import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { ProcessSteps } from '../components/ProcessSteps';
import { SectionHead } from '../components/SectionHead';
import type { Page } from '../data/pages';
import { engagements } from '../data/services';

export function ServicesPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero
        page={page}
        title="Build it, test it, and keep it trustworthy."
        intro="Choose one service or combine several. Many projects start with a single problem, such as slow releases or an AI prototype nobody trusts yet."
      />
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead id="services" kicker="Services" title="Everything we offer." />
          <ServiceGroups />
        </div>
      </section>
      <section className="section section-white" aria-labelledby="engage-title">
        <div className="container engagements">
          <SectionHead id="engage" kicker="Working together" title="Two ways to engage." />
          <dl>
            {engagements.map((e) => (
              <div key={e.title}>
                <dt>{e.title}</dt>
                <dd>{e.text}</dd>
              </div>
            ))}
          </dl>
          <h3 className="small-heading">How a project runs</h3>
          <ProcessSteps />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
