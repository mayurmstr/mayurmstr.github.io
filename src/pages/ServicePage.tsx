import { ArrowRight } from 'lucide-react';
import { WorkCard } from '../components/Cards';
import { CtaBand } from '../components/CtaBand';
import { Diagram } from '../components/Diagram';
import { FaqList } from '../components/FaqList';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import type { Page } from '../data/pages';
import { servicePages, servicePath, type ServicePage as Service } from '../data/servicePages';

export function ServicePage({ page, service }: { page: Page; service: Service }) {
  const related = servicePages.filter((p) => service.related.includes(p.slug));
  const hasEvidence = service.evidence.length > 0;
  return (
    <>
      <PageHero page={page} title={service.h1} intro={service.intro}>
        <div className="actions">
          <a className="button button-primary" href="/contact/">
            Discuss your project
          </a>
          <a className="button button-ghost" href={hasEvidence ? '#evidence' : '#approach'}>
            {hasEvidence ? 'See the work' : 'See our approach'}{' '}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      <section id="included" className="section" aria-labelledby="included-title">
        <div className="container">
          <SectionHead id="included" kicker="What you get" title="What is included." />
          <div className="card-grid two">
            {service.deliverables.map((d) => (
              <div key={d.title} className="card deliverable">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="section section-white" aria-labelledby="approach-title">
        <div className="container approach-grid">
          <div>
            <SectionHead id="approach" kicker="Our approach" title={service.approach.title} />
            <div className="approach-text">
              {service.approach.paragraphs.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="approach-side">
            <div className="card is-featured fit">
              <h3>{service.fit.title}</h3>
              <ul className="plain-list">
                {service.fit.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            {service.diagram && (
              <div className="agent-item">
                <Diagram spec={service.diagram} />
              </div>
            )}
          </div>
        </div>
      </section>

      {hasEvidence && (
        <section id="evidence" className="section" aria-labelledby="evidence-title">
          <div className="container">
            <SectionHead id="evidence" kicker="Proof" title="Public code you can check.">
              {service.evidenceNote && <p>{service.evidenceNote}</p>}
            </SectionHead>
            <div className="evidence-grid">
              {service.evidence.map((e) => (
                <WorkCard key={e.name} name={e.name} text={e.text} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="faq"
        className={hasEvidence ? 'section section-white' : 'section'}
        aria-labelledby="faq-title"
      >
        <div className="container narrow">
          <SectionHead id="faq" kicker="FAQ" title="Common questions." />
          <FaqList items={service.faqs} />
          <h3 className="small-heading">Related services</h3>
          <ul className="related">
            {related.map((r) => (
              <li key={r.slug}>
                <a href={servicePath(r.slug)}>
                  {r.name} <ArrowRight size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
