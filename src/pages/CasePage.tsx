import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { Diagram } from '../components/Diagram';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import { workItem, type CaseStudy } from '../data/caseStudies';
import type { Page } from '../data/pages';
import { servicePages, servicePath } from '../data/servicePages';

export function CasePage({ page, study }: { page: Page; study: CaseStudy }) {
  const w = workItem(study.name);
  const service = servicePages.find((s) => s.slug === study.service);
  return (
    <>
      <PageHero page={page} title={study.headline} intro={w.summary}>
        <div className="actions">
          <a className="button button-primary" href={w.repo}>
            View source code <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          {w.report && (
            <a className="button button-ghost" href={w.report.url}>
              {w.report.label} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
        <dl className="facts">
          {study.results.map((r) => (
            <div key={r.label}>
              <dt>{r.value}</dt>
              <dd>{r.label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="section" aria-labelledby="problem-title">
        <div className="container case-grid">
          <div>
            <SectionHead id="problem" kicker="The problem" title="Why we built it." />
            <div className="approach-text">
              {study.problem.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="project-media">
            <img
              src={w.image.src}
              alt={w.image.alt}
              width={w.image.width}
              height={w.image.height}
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="solution-title">
        <div className="container">
          <div className={study.diagram ? 'approach-grid' : undefined}>
            <div>
              <SectionHead id="solution" kicker="The solution" title="What we built." />
              <div className="approach-text">
                {study.solution.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </div>
            {study.diagram && (
              <div className="agent-item">
                <Diagram spec={study.diagram} />
              </div>
            )}
          </div>
          <div className="card-grid two case-features">
            {study.features.map((f) => (
              <div key={f.title} className="card deliverable">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="details-title">
        <div className="container">
          <SectionHead id="details" kicker="The details" title="Results, read honestly." />
          <div className="details-grid">
            <div>
              <h3>About the numbers</h3>
              <p>{study.resultsNote}</p>
            </div>
            <div>
              <h3>Known limits</h3>
              <ul className="plain-list">
                {study.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Built with</h3>
              <ul className="chips">
                {w.stack.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {service && (
                <p className="links">
                  <a href={servicePath(service.slug)}>
                    Our service: {service.name} <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Need something similar?" />
    </>
  );
}
